// Scenario items of type design. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "dai-des-s01",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "modeling"
    ],
    "title": "Card transactions star schema with history-tracked customers",
    "area": "Data modeling",
    "scenario": "Design the warehouse model for card transactions at a fintech. Volume: about 40 million settled transactions per day, 6 million customers, 300,000 merchants. Customers change address, income band, and risk tier. Analysts ask two kinds of questions: spend by the customer risk tier at the time of the transaction, and spend by the customer current risk tier. Refunds and chargebacks exist. Walk through grain, tables, keys, and how you would test it.",
    "minutes": 20,
    "checks": [
      "Declares the grain first and in one sentence: one row per settled card transaction.",
      "Names the fact table columns: foreign keys to date, customer, card, merchant, and channel dimensions, a degenerate transaction id, and additive amounts.",
      "Makes the customer dimension type 2: a new row with a new surrogate key per change, plus effective date, expiration date, and current row flag.",
      "Answers both question types: the fact joins to the surrogate key for as-at-transaction, and a durable customer id joins to the current row for as-of-today.",
      "Models refunds and chargebacks as their own rows (negative amounts or a transaction type), not as updates to the original row.",
      "Says which attributes are type 2 (risk tier, income band) and which can be type 1 (typo fixes), with a reason.",
      "Lists tests: unique transaction id, exactly one current row per customer, no overlapping effective ranges, every fact key found in its dimension.",
      "Mentions how to handle a transaction that arrives before its customer row (late-arriving dimension), for example an inferred member row."
    ],
    "model": "Questions first:\n- What is a transaction here: authorization, settlement, or both? I assume settled transactions are the source of truth for spend.\n- Which customer attributes must be reported as they were at the time? I assume risk tier and income band.\n- How late can a transaction or a customer change arrive?\n\nGrain: one row per settled card transaction. This is the atomic grain, and the grain is a contract every column must fit.\n\nfact_card_transaction\n- date_key, customer_sk, card_sk, merchant_sk, channel_sk\n- transaction_id (degenerate dimension), transaction_type (purchase, refund, chargeback)\n- amount_usd, fee_usd, interchange_usd (additive)\n\ndim_customer (type 2)\n- customer_sk (surrogate key, new value per version)\n- customer_id (durable business key)\n- risk_tier, income_band, state (type 2 attributes)\n- row_effective_date, row_expiration_date, is_current\n\ndim_merchant, dim_card, dim_date, dim_channel: mostly type 1.\n\nHow the two questions work\n- Spend by tier at the time: join fact.customer_sk to dim_customer and group by risk_tier. The fact row points to the version that was current when the transaction posted.\n- Spend by current tier: join fact to dim_customer on customer_sk to get customer_id, then join to the dim_customer row where is_current is true. Or publish a current-customer view with customer_id as the key.\n\nLoading\n- Customer changes: compare incoming attributes to the current row. If a type 2 attribute changed, expire the current row (set the expiration date and is_current false) and insert a new row with a new surrogate key. A dbt snapshot can do this.\n- Facts: look up the surrogate key whose effective range contains the transaction time. If the customer is not there yet, insert an inferred member row and update its attributes when the real row arrives.\n- Refunds and chargebacks are new rows with their own transaction_type and negative amounts. History stays append-only.\n\nTrade-offs\n- Type 2 grows the dimension. At 6 million customers with a few changes a year this is fine.\n- A daily snapshot of customers is simpler but much larger and does not give exact change times.\n\nTests\n- transaction_id unique in the fact.\n- One is_current row per customer_id, and effective ranges do not overlap.\n- Every fact foreign key exists in its dimension; inferred members are counted and alerted.\n- Daily amount totals reconcile with the source settlement file.",
    "src": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/",
    "from": [
      "data-ai-prep:des-s01"
    ]
  },
  {
    "id": "dai-des-s02",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "modeling"
    ],
    "title": "Ad impressions and clicks at two grains",
    "area": "Data modeling",
    "scenario": "An ad server logs about 2 billion impressions and 20 million clicks per day. Each click carries the impression_id it came from. Dashboards need click-through rate (CTR) by campaign, creative, and day, loading in under 2 seconds. Analysts also need to study individual impressions, for example clicks by device for one campaign last Tuesday. Design the tables and explain how CTR is stored and computed.",
    "minutes": 20,
    "checks": [
      "Keeps atomic facts: one impression fact at one row per impression and one click fact at one row per click, because they are different business events.",
      "Links click to impression with impression_id, and says what happens to a click whose impression is missing or late.",
      "Adds an aggregate fact at campaign x creative x day with impression_count and click_count, built from the atomic facts.",
      "Stores CTR components (clicks and impressions) and computes CTR as sum of clicks divided by sum of impressions, never by averaging stored ratios.",
      "Uses conformed dimensions (date, campaign, creative, device) shared by all three facts so results agree.",
      "Partitions the large facts by event date and explains how late events re-aggregate the affected days.",
      "Lists reconciliation tests: aggregate totals equal atomic totals per day, and click count is never above impression count by campaign."
    ],
    "model": "Questions first:\n- How late can impressions and clicks arrive, and can clicks be invalidated later (fraud filtering)?\n- Is CTR click-based or unique-user based? I assume clicks divided by impressions.\n- How long must atomic data be kept?\n\nDeclare the grain for each table before choosing columns.\n\n1. fact_impression: one row per served impression.\n   impression_id, date_key, hour, campaign_sk, creative_sk, placement_sk, device_sk, geo_sk, cost_micros.\n2. fact_click: one row per click.\n   click_id, impression_id, date_key, campaign_sk, creative_sk, device_sk, is_valid.\n   Clicks are a separate event with their own time, so they get their own transaction fact. Copy the campaign and creative keys from the impression during load so most queries need no join between the two big facts.\n3. agg_campaign_creative_day: one row per campaign, creative, and day.\n   impression_count, click_count, valid_click_count, cost_micros.\n\nWhy two grains\nThe atomic facts answer the unplanned questions (device for one campaign on one day). The aggregate is a numeric rollup that exists only for speed; it is far smaller than 2 billion rows a day, so dashboards stay fast. The BI tool should point at the aggregate for dashboard tiles and at the atomic facts for drill-down.\n\nCTR\nCTR is a ratio, so it is non-additive. Store its additive parts (click_count and impression_count) and compute CTR as SUM(click_count) / SUM(impression_count) at query time, at whatever level the user groups by. Averaging daily CTR values across days gives the wrong number because days have different volumes.\n\nLate and changed data\n- Partition both atomic facts by event date. A late click lands in its event-date partition.\n- Rebuild agg rows for every date touched by the batch, not only today.\n- Click invalidation updates is_valid on the click row and triggers the same date rebuild.\n- A click with no matching impression goes in with an unknown-member key and is counted in a data quality metric.\n\nTests\n- For each day, SUM of agg impression_count equals COUNT of fact_impression rows; same for clicks.\n- click_count is not above impression_count for any campaign and day, beyond a small agreed tolerance for timing.\n- Dimension keys in all three facts exist in the conformed dimensions.",
    "src": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
    "from": [
      "data-ai-prep:des-s02"
    ]
  },
  {
    "id": "dai-des-s03",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "pipelines"
    ],
    "title": "Kafka events into an hourly lakehouse table",
    "area": "Pipeline design",
    "scenario": "Ad events flow into a Kafka topic with 24 partitions at up to 50,000 events per second. Each event has an event_id and an event_time. Some events arrive up to 6 hours late, and producers sometimes resend the same event. Build ingestion into a lakehouse table partitioned by event date and hour, so that downstream hourly jobs see each event exactly once. A rerun after a crash must not create duplicates.",
    "minutes": 25,
    "checks": [
      "States that Kafka delivers at least once by default, so duplicates must be handled in the sink, not assumed away.",
      "Uses Spark Structured Streaming (or similar) with a checkpoint location on durable storage so restarts resume from saved offsets.",
      "Makes the write idempotent: MERGE on event_id inside foreachBatch, or Delta txnAppId and txnVersion set from the batch id.",
      "Partitions by event time, not arrival time, so late events land in the hour they belong to.",
      "Explains watermarking: it bounds state for streaming dedup or aggregation, and events later than the threshold can be dropped, so the threshold must exceed the 6-hour lateness or late rows need a side path.",
      "Tells downstream hourly jobs how to find hours changed by late data (for example, a table of touched partitions) and to reprocess them.",
      "Names the metrics to watch: consumer lag per partition, batch duration, late-event count, duplicate count."
    ],
    "model": "Questions first:\n- What does exactly once mean to the consumer: each event_id appears once in the table? I assume yes.\n- What should happen to an event later than 6 hours: drop, or load and flag?\n- Freshness target: is a few minutes behind real time fine?\n\nDesign\n1. Source: Spark Structured Streaming reads the topic. Kafka keeps order within a partition and gives at-least-once delivery by default, so the sink must absorb duplicates from producer resends and from replays after a crash.\n2. Trigger: micro-batches every 1 to 5 minutes. checkpointLocation on durable storage holds the processed offsets, so a restart continues where it stopped.\n3. Parse and validate: bad records go to a quarantine table with the raw payload and the Kafka partition and offset.\n4. Write with foreachBatch:\n   - Deduplicate inside the batch on event_id.\n   - MERGE into the target on event_id (insert when not matched). A replayed batch then changes nothing.\n   - Alternative for append-only writes: pass Delta txnAppId (a fixed id for this query) and txnVersion (the batch id). Delta ignores a write it has already seen for that pair.\n   foreachBatch alone is at-least-once; the batch id is the documented way to make it exactly once.\n5. Partitioning: event_date and event_hour from event_time, not arrival time. A 5-hour-late event lands in its correct hour.\n6. Late data signal: each batch writes the set of (event_date, event_hour) values it touched to a small control table. Downstream hourly jobs read it and rebuild those hours.\n\nWatermark\nIf I use streaming dropDuplicates instead of MERGE, I need withWatermark on event_time to bound state. The engine keeps state for data within the threshold and may drop data later than that. I would set it above 6 hours, for example 8 hours, and accept the state size. MERGE against the table avoids long-lived streaming state, at the cost of a lookup per batch; partition pruning on event_date keeps that lookup small.\n\nFailure handling\n- Crash mid-batch: the batch reruns with the same batch id; MERGE or txnVersion makes the second write a no-op.\n- Schema change: quarantine and alert, do not drop silently.\n- Small files: schedule compaction for closed hours.\n\nTesting\n- Replay the same offsets twice into a test table; the row count must not change.\n- Inject an event 5 hours late; it must appear in the right hour and in the touched-partitions table.\n- Metrics: consumer lag per partition, batch duration against trigger interval, duplicate rate, late-event rate.",
    "src": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html",
    "from": [
      "data-ai-prep:des-s03"
    ]
  },
  {
    "id": "dai-des-s04",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "pipelines"
    ],
    "title": "Nightly batch load that is idempotent and backfillable",
    "area": "Pipeline design",
    "scenario": "Each night, load the previous day of payment rows (about 30 million) from an operational PostgreSQL database into the warehouse table fact_payment with Airflow. Requirements: any run can be rerun without duplicates, a failed task can be retried, and after a logic fix you must reprocess the last 90 days without blocking tonight's run. Describe the DAG, the SQL pattern, and how you would run the backfill.",
    "minutes": 20,
    "checks": [
      "Scopes every run to its data interval (data_interval_start to data_interval_end) instead of now() or the latest data.",
      "Writes one partition per run with replace semantics: delete then insert in one transaction, MERGE or upsert, or a partition overwrite. Never a plain INSERT.",
      "Extracts by an updated_at or change column with a half-open range, and states how late updates to old days are caught.",
      "Keeps catchup off for normal scheduling and uses a backfill for the 90 days, with a limit on concurrent runs to protect the source database.",
      "Adds data quality checks between staging and publish (row counts against source, unique payment_id, null checks) and fails the run before publishing bad data.",
      "Sets retries with delay on extract and load tasks, and explains why retries are safe only because the tasks are idempotent.",
      "Separates extract to staging from publish, so a failed publish can rerun without hitting the source again."
    ],
    "model": "Questions first:\n- Can old payment rows change (status updates, reversals)? If yes, how far back?\n- Is the source a primary or a read replica? Load windows matter.\n- What does the warehouse support: MERGE, transactions, partition overwrite?\n\nPrinciple: treat each task like a database transaction. Each run must give the same result every time it runs.\n\nDAG (one run per day, schedule daily)\n1. extract_to_stage: SELECT payments WHERE updated_at >= data_interval_start AND updated_at < data_interval_end. Write to stage.payment_{{ ds_nodash }}. Use the run interval, never now(), so a rerun next week reads the same window.\n2. check_stage: row count compared with a source count for the same window, payment_id unique, required columns not null, amounts in range. Fail the run if a check fails.\n3. publish: in one transaction, MERGE stage into fact_payment on payment_id (update when matched, insert when not). A plain INSERT would duplicate rows on every rerun; the Airflow docs name this exact risk.\n4. post_check: totals in fact_payment for the touched dates match stage.\n5. cleanup: drop the stage table.\n\nWhy extract by updated_at: a payment created last week and reversed today shows up in today's window, and the MERGE updates the old row. If the source has no reliable updated_at, reload a trailing window (for example 3 days) by date partition with delete-then-insert.\n\nRetries: extract and publish get retries with a delay. Retries are safe only because both steps are idempotent.\n\nBackfill after a logic fix\n- Keep catchup off on the DAG. In current Airflow, missed intervals are not backfilled by default (scheduler.catchup_by_default is False).\n- Run a backfill for the 90-day range with a low max active runs value (for example 3) so the source and warehouse are not overloaded. Each backfill run uses its own data interval, so it touches only its own day.\n- Because publish is a MERGE scoped to one window, backfill runs and tonight's scheduled run do not conflict on the same rows.\n- If the fix changes history for rows not covered by updated_at windows, run the backfill by date partition with delete-then-insert instead.\n\nTesting\n- Run the same interval twice in a test environment; the target row count must not change.\n- Kill the publish task mid-run; a retry must finish with correct totals.\n- Compare a backfilled day against a fresh full extract of that day.",
    "src": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "from": [
      "data-ai-prep:des-s04"
    ]
  },
  {
    "id": "dai-des-s05",
    "type": "design",
    "roles": [
      "data-ai"
    ],
    "topics": [
      "llm"
    ],
    "title": "Member-help RAG chatbot for a credit union on Azure",
    "area": "LLM design",
    "scenario": "Design a member-help chatbot for a credit union on Azure. Content: about 4,000 public help articles and rate sheets updated weekly, plus internal procedure documents that only staff may see. Members ask about fees, card disputes, and loan rates. Target: answer with citations within 5 seconds at p95. The bot must not invent fees, must not reveal internal-only content to members, and must hand off to a human agent when needed. Cover data sources, chunking, retrieval, security trimming, evaluation, guardrails, handoff, and logging.",
    "minutes": 30,
    "checks": [
      "Starts with scope questions: which intents are in scope, which are always handed off (disputes in progress, account-specific questions), and what languages.",
      "Chunks documents by structure (headings) at a stated size with overlap, keeps title and effective date on every chunk, and stays under the embedding model input limit.",
      "Uses hybrid search (keyword plus vector, merged with RRF) and semantic ranking, and explains that keyword search helps exact terms like fee codes and product names.",
      "Applies security trimming on every query: a filterable group field with a search.in filter, or native document-level permissions with the user token, so members never retrieve staff-only chunks.",
      "Filters to current document versions by effective date so old rate sheets are not cited.",
      "Grounds the prompt in retrieved chunks only, requires citations, and refuses or hands off when retrieval returns nothing relevant.",
      "Evaluates offline before launch with a labeled question set (groundedness, relevance, retrieval quality, response completeness) and online with sampled production evaluation and alerts.",
      "Lists guardrails (Prompt Shields for user prompt and document attacks, content filters) and what to log versus redact: log ids, scores, latency, and tokens; never log account numbers or full member PII."
    ],
    "model": "Questions first\n- In scope: general fees, rates, how-to. Out of scope: anything about a specific account, active disputes, complaints. Those go to a human.\n- Who uses it: members (public content only) and staff (public plus internal).\n- Languages and channels; peak traffic.\n\nData and indexing\n- Sources: help articles, rate sheets, internal procedures. Each document carries an audience tag (member or staff), an effective date, and a version.\n- Chunking: split by headings, then to about 512 tokens with about 25 percent overlap, a starting point Azure AI Search guidance suggests. Prepend the article title to each chunk. Rate tables stay whole so a fee row is never split from its header.\n- Fields: chunk text, title, url, effective_date, is_current, audience_groups (Collection(Edm.String), filterable, not retrievable), and a vector field.\n- Weekly refresh: indexer or push job; old versions get is_current false.\n\nRetrieval\n- Hybrid query: full-text and vector run in parallel and are merged with Reciprocal Rank Fusion, then semantic ranking. Keyword matching matters for fee codes and product names that embeddings blur.\n- Filters on every query: is_current eq true and audience_groups/any(g: search.in(g, 'member')) for members. Staff requests add their groups. For content from SharePoint or ADLS, native document-level permissions with the user token are an option.\n- Send the top 5 chunks to the model.\n\nGeneration\n- System prompt: answer only from the provided chunks, cite each claim, say you do not know when the chunks do not answer, never give account-specific advice.\n- If the top retrieval score is low, or the intent is out of scope, offer handoff instead of answering.\n\nGuardrails\n- Prompt Shields on user input. Turn on document attack detection for retrieved content, because it is off by default.\n- Content filters on input and output.\n- Detect and mask account numbers in user input before it reaches the model or the logs.\n\nHuman handoff\n- Triggers: out-of-scope intent, two failed answers, member asks for a person, negative sentiment on a dispute.\n- Pass the agent a short summary and the cited documents, not the raw transcript with PII.\n\nEvaluation\n- Before launch: 300 to 500 labeled questions with expected answers and source documents. Measure groundedness (no content outside the context), relevance, retrieval quality against labeled documents, and response completeness against the expected answer. Gate releases on these scores.\n- After launch: continuous evaluation on sampled traffic, alerts on groundedness drops, weekly review of handoff reasons.\n\nLogging\n- Log: request id, intent, retrieved chunk ids and scores, evaluator scores, latency per step, token counts, handoff flag.\n- Do not log: account numbers, full names with account details, or raw prompts before redaction. Set retention limits on conversation text.",
    "src": "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview",
    "from": [
      "data-ai-prep:des-s05"
    ]
  }
]);
