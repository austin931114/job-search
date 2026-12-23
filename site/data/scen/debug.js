// Scenario items of type debug. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "dai-dbg-s01",
    "type": "debug",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "pipelines"
    ],
    "title": "Cleared Airflow task doubled a day of payments",
    "area": "Airflow",
    "scenario": "The load_payments task for 2026-11-30 failed on a network error after its SQL had committed. An engineer cleared the task and it succeeded on the rerun. The next morning, the finance dashboard shows exactly double the payment total for 2026-11-30. Other days are correct.",
    "exhibit": "-- load_payments, templated SQL\nINSERT INTO fact_payment (payment_id, amount, created_at)\nSELECT payment_id, amount, created_at\nFROM stage_payment\nWHERE created_at >= '{{ data_interval_start }}'\n  AND created_at <  '{{ data_interval_end }}';\n\nSELECT COUNT(*), COUNT(DISTINCT payment_id)\nFROM fact_payment WHERE created_at::date = '2026-11-30';\n-- 412880 | 206440",
    "options": [
      {
        "t": "The data interval was wrong on the rerun, so the task read two days of data.",
        "why": "Wrong. Clearing reruns the task for the same scheduled run, and the distinct count shows the same 206,440 payments loaded twice, not a second day."
      },
      {
        "t": "The task is not idempotent. The plain INSERT appended the same rows again on the rerun. Replace it with a MERGE on payment_id or a delete-then-insert of the interval in one transaction, then fix the duplicated day.",
        "why": "Right. Airflow expects tasks to give the same outcome on every rerun, and its docs warn that INSERT on a rerun can duplicate rows and suggest an upsert."
      },
      {
        "t": "The DAG has catchup turned on, so the scheduler created a second run for the same day.",
        "why": "Wrong. Catchup creates runs for missed intervals, and the symptom here followed a manual clear of one task, which reruns the same task instance."
      },
      {
        "t": "The source table stage_payment contains duplicates, so add DISTINCT to the SELECT.",
        "why": "Wrong. The double count appeared only after the rerun and matches exactly two loads. DISTINCT would not stop the second INSERT from appending rows already in the target."
      }
    ],
    "a": 1,
    "src": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "from": [
      "data-ai-prep:dbg-s01"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "dai-dbg-s02",
    "type": "debug",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "dbt"
    ],
    "title": "dbt incremental model misses late events",
    "area": "dbt",
    "scenario": "A dbt incremental model builds fct_app_events every hour. A mobile SDK queues events offline and uploads them hours later. Analysts find that the raw table has 3 percent more events per day than the model. A full refresh makes the counts match, but the gap returns over the next days.",
    "exhibit": "-- models/fct_app_events.sql\n{{ config(materialized='incremental', unique_key='event_id') }}\nselect event_id, user_id, event_time, loaded_at, event_name\nfrom {{ ref('stg_app_events') }}\n{% if is_incremental() %}\nwhere event_time > (select max(event_time) from {{ this }})\n{% endif %}",
    "options": [
      {
        "t": "The unique_key makes dbt drop late rows as duplicates. Remove unique_key.",
        "why": "Wrong. unique_key updates matching rows and inserts new keys; a late event has a new event_id, so it would be inserted if the filter selected it."
      },
      {
        "t": "is_incremental() returns false on hourly runs, so the filter never applies.",
        "why": "Wrong. If the filter never applied, every run would reprocess all rows and nothing would be missed. The filter is applying, and it is the problem."
      },
      {
        "t": "The filter on event_time skips events that arrive late. Use loaded_at.",
        "why": "Right. The incremental filter decides which source rows each run sees. Rows whose event_time is already behind the target max are skipped forever; a load-time column or a lookback window with unique_key catches them without duplicates."
      },
      {
        "t": "The model needs on_schema_change set to sync_all_columns.",
        "why": "Wrong. on_schema_change handles new or removed columns. Nothing in the symptom involves a schema change, and the rows are missing, not columns."
      }
    ],
    "a": 2,
    "src": "https://docs.getdbt.com/docs/build/incremental-models",
    "from": [
      "data-ai-prep:dbg-s02"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-dbg-s03",
    "type": "debug",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "streaming"
    ],
    "title": "One Spark task runs 38 minutes in a join stage",
    "area": "Spark",
    "scenario": "A daily Spark job joins impressions to clicks on advertiser_id. Both inputs are large. The job used to take 15 minutes and now takes 50. In the Spark UI, one stage has 400 tasks. Most finish in about 40 seconds, but one task runs 38 minutes. A new large advertiser launched last week. The job config was copied from an old job.",
    "exhibit": "Stage 14 (SortMergeJoin), 400 tasks\n            shuffle read   duration\nmin         96 MB          31 s\nmedian      120 MB         40 s\nmax         9.8 GB         38 min\n\nspark-submit conf:\n  spark.sql.adaptive.enabled=false\n  spark.sql.shuffle.partitions=400",
    "options": [
      {
        "t": "Add more executors so the slow task gets more memory and CPU.",
        "why": "Wrong. One task processes one partition on one core. More executors do not split the 9.8 GB partition, so that task stays slow."
      },
      {
        "t": "Raise spark.sql.shuffle.partitions to 2000 so each partition is smaller.",
        "why": "Wrong. All rows for one advertiser_id hash to the same partition, so the hot key still lands in one task no matter how many partitions exist."
      },
      {
        "t": "Broadcast the impressions side of the join to remove the shuffle.",
        "why": "Wrong. A broadcast copies one side to every executor and suits a small table. Both inputs here are large."
      },
      {
        "t": "The join key is skewed. Re-enable adaptive query execution with skew join handling, which splits skewed sort-merge join partitions, or salt the hot key.",
        "why": "Right. With spark.sql.adaptive.enabled and spark.sql.adaptive.skewJoin.enabled on, Spark splits a partition larger than 5 times the median and above 256MB by default. The copied config turned AQE off."
      }
    ],
    "a": 3,
    "src": "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    "from": [
      "data-ai-prep:dbg-s03"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "dai-dbg-s04",
    "type": "debug",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "streaming"
    ],
    "title": "Kafka consumer lag climbs while input is flat",
    "area": "Kafka",
    "scenario": "A fraud-feature consumer group reads a 12-partition topic with 12 consumer instances. Producer throughput is flat at about 2,000 messages per second. After a deploy, consumer lag climbs all day, and the logs show repeated rebalances. The deploy added a per-record call to a scoring service, whose p50 latency is now 900 ms. Consumer config is default.",
    "exhibit": "metric                      before deploy   after deploy\nproducer msgs/s             2,000           2,000\nconsumer lag (total)        1,200           2,400,000 and rising\nrebalances per hour         0               14\nscoring call p50            5 ms            900 ms\n\napp log (simplified):\n  poll loop exceeded max.poll.interval.ms, member left group\n  partitions revoked ... partitions assigned",
    "options": [
      {
        "t": "Processing is too slow for the poll limit. With up to 500 records per poll at about 0.9 s each, the loop exceeds the 300,000 ms max.poll.interval.ms, the consumer is considered failed, and the group rebalances. Cut max.poll.records and batch or parallelize the scoring calls.",
        "why": "Right. The defaults are max.poll.records 500 and max.poll.interval.ms 300000 (5 minutes). Missing that interval removes the consumer from the group, which triggers rebalance and replay, so lag grows even with flat input."
      },
      {
        "t": "Add 12 more consumer instances to the group.",
        "why": "Wrong. Each partition is consumed by exactly one consumer in a group, so with 12 partitions the extra 12 consumers sit idle."
      },
      {
        "t": "Reset the group offsets to latest to clear the lag.",
        "why": "Wrong. This skips 2.4 million unprocessed messages, which loses fraud features, and the rebalance loop returns as soon as processing resumes."
      },
      {
        "t": "The producers are sending duplicate messages, which inflates lag.",
        "why": "Wrong. Producer throughput is flat at 2,000 messages per second before and after the deploy. The change is on the consumer side."
      }
    ],
    "a": 0,
    "src": "https://kafka.apache.org/41/configuration/consumer-configs/",
    "from": [
      "data-ai-prep:dbg-s04"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "dai-dbg-s05",
    "type": "debug",
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    },
    "topics": [
      "llm",
      "design"
    ],
    "title": "RAG bot quotes an old wire fee with confidence",
    "area": "LLM / RAG",
    "scenario": "A member asks the help bot: What is the fee for wire code WT-INTL-02? The bot answers 35 dollars and cites the 2024 fee schedule. The current 2026 fee schedule, which says 30 dollars, is in the index. Retrieval uses vector search only, top 5. The groundedness evaluator passes this answer.",
    "exhibit": "query: fee for wire code WT-INTL-02\nmode: vector only, k=5\n\nrank  doc                         effective   score\n1     fee-schedule-2024 #chunk 7  2024-01-01  0.86\n2     wire-transfers-faq #chunk 2 2025-03-10  0.84\n3     fee-schedule-2023 #chunk 7  2023-01-01  0.83\n4     intl-wires-howto #chunk 1   2025-06-01  0.81\n5     fee-schedule-2025 #chunk 6  2025-01-01  0.80\n(fee-schedule-2026 #chunk 7 is rank 11)",
    "options": [
      {
        "t": "Raise the model temperature so it considers more possible answers.",
        "why": "Wrong. The model answered faithfully from what it was given. Temperature changes sampling, not which chunks are retrieved."
      },
      {
        "t": "Switch to a larger chat model, since the small one cannot reason about fee codes.",
        "why": "Wrong. The right chunk never reached the model. A larger model given the same 5 chunks would cite the same old schedule."
      },
      {
        "t": "Retrieval is the failure. Use hybrid search so the exact code WT-INTL-02 matches by keyword, filter to current versions by effective date, and add a retrieval evaluation with labeled documents.",
        "why": "Right. Keyword search finds exact matches such as product codes that vectors blur, and hybrid merges both with RRF. Groundedness passed because the answer matched its context; only a retrieval metric exposes that the context was wrong."
      },
      {
        "t": "Increase chunk overlap to 50 percent so the fee row appears in more chunks.",
        "why": "Wrong. The 2026 chunk exists and ranks 11th. More overlap adds near-duplicate chunks but does not fix ranking or the missing version filter."
      }
    ],
    "a": 2,
    "src": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview",
    "from": [
      "data-ai-prep:dbg-s05"
    ]
  },
  {
    "id": "dai-dbg-s06",
    "type": "debug",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "llm"
    ],
    "title": "429 errors below the deployment token quota",
    "area": "Azure OpenAI",
    "scenario": "A nightly job classifies member messages with an Azure OpenAI standard deployment assigned 60,000 tokens per minute (TPM). At the start of each minute the job fires 300 requests within about 5 seconds, then waits. Many calls fail with HTTP 429. Azure Monitor shows token usage at about 40 percent of the TPM. The response header x-ratelimit-limit-tokens equals the configured 60,000.",
    "exhibit": "deployment: classify-std   type: Standard   TPM: 60,000\nwindow   requests_sent   ok    429\n00:00    300             95    205\n00:01    300             98    202\n\n429 body: Rate limit is exceeded. Try again in 2 seconds.\nheaders: retry-after-ms: 2000\n         x-ratelimit-limit-tokens: 60000",
    "options": [
      {
        "t": "The service principal lacks a role assignment on the resource. Assign a data-plane role and wait 10 minutes.",
        "why": "Wrong. A missing role assignment produces an authorization error such as 401 Unauthorized or AuthorizationFailed, not a 429. Some calls succeed, so access works."
      },
      {
        "t": "The burst breaks the requests-per-minute limit. RPM is enforced over short windows of 1 or 10 seconds, so 300 requests in 5 seconds is throttled even if the minute total fits. Spread requests evenly and retry after retry-after-ms with backoff.",
        "why": "Right. RPM is set in proportion to TPM and expects even traffic through the minute. Token metrics show billed tokens, so they can look low while the request rate trips the limit."
      },
      {
        "t": "The max_tokens setting reserves tokens against TPM. Lower max_tokens on each call.",
        "why": "Wrong. Token rate limits use actual input and generated tokens, and a higher output-token limit does not reserve tokens against TPM."
      },
      {
        "t": "The service applied a temporary rate limit reduction. Request a quota increase in another region.",
        "why": "Wrong. A temporary adjustment shows as x-ratelimit-limit-tokens below the configured TPM. Here it equals 60,000, so the limit was not reduced."
      }
    ],
    "a": 1,
    "src": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota",
    "from": [
      "data-ai-prep:dbg-s06"
    ],
    "imp": {
      "data-ai": "less"
    }
  }
]);
