// Quiz questions, primary topic Batch and streaming. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "strm-01",
    "t": "streaming",
    "topics": [
      "streaming",
      "bigdata",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A nightly Spark job joins ad events to campaigns on `advertiser_id`. In the Spark UI, 199 tasks of the join stage finish in seconds and one task runs for 40 minutes. What is the most likely cause?",
    "x": "Stage 14 (sort-merge join on advertiser_id), 200 tasks\n               min      median    max\nDuration       2 s      4 s       40 min\nShuffle read   90 MB    150 MB    31 GB",
    "o": [
      "The cluster has too few executors, so the slow task has to wait for CPU time.",
      "One join key holds a large share of the rows, so one partition is huge.",
      "`spark.sql.shuffle.partitions` is too low, so each join task has to read too much data.",
      "The executor that ran the slow task has a slow local disk."
    ],
    "a": [
      1
    ],
    "e": "A shuffle sends every row with the same key to the same partition, and one task processes one partition. When one key dominates, that partition is huge (31 GB against a 150 MB median) and its task runs long while the others finish. This is data skew. AQE skew join handling, or broadcasting the smaller side when it is small, removes the shuffle hot spot.",
    "w": [
      "One task runs on one executor core, so adding executors does not split the 31 GB partition.",
      "",
      "Too few shuffle partitions would make every task large, not one task 200 times bigger than the median.",
      "Hardware would slow a task a little, but the 31 GB shuffle read shows the task simply has far more data."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#optimizing-skew-join",
    "from": [
      "data-ai-prep:strm-01",
      "aws-support-prep:bd-08"
    ],
    "imp": {
      "data-ai": "less",
      "support": "more"
    }
  },
  {
    "id": "strm-02",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A Spark 4.x job runs a sort-merge join with default settings. After the shuffle, the median partition is 100 MB. Partition A is 2 GB and partition B is 450 MB. Which partitions does adaptive query execution (AQE) treat as skewed and split?",
    "o": [
      "Neither, because AQE is off unless you enable it.",
      "Both, because each is larger than 256 MB.",
      "Only A, because it is over 5 times the median and over 256 MB.",
      "Neither, because skew handling applies only to broadcast joins."
    ],
    "a": [
      2
    ],
    "e": "AQE is on by default since Spark 3.2.0, and skew join handling is on by default inside it. A partition counts as skewed only when it is larger than `skewedPartitionFactor` (5.0) times the median and also larger than `skewedPartitionThresholdInBytes` (256 MB). Partition A passes both tests. Partition B is only 4.5 times the median, so it is left alone.",
    "w": [
      "`spark.sql.adaptive.enabled` defaults to true since Spark 3.2.0.",
      "Both conditions must hold, and B is only 4.5 times the 100 MB median.",
      "",
      "AQE skew handling splits skewed partitions in sort-merge joins, not broadcast joins."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#optimizing-skew-join",
    "from": [
      "data-ai-prep:strm-02"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    }
  },
  {
    "id": "strm-03",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A 2 TB fact table joins a campaign table that statistics put at 40 MB. The physical plan shows a sort-merge join that shuffles both sides. What is the best first change?",
    "o": [
      "Raise `spark.sql.shuffle.partitions` to 2000.",
      "Call `repartition(\"campaign_id\")` on the fact table before the join.",
      "Cache the fact table before the join.",
      "Add a `BROADCAST` hint on the campaign table."
    ],
    "a": [
      3
    ],
    "e": "`spark.sql.autoBroadcastJoinThreshold` defaults to 10 MB, so a 40 MB table is not broadcast automatically. A `BROADCAST` hint makes Spark prefer a broadcast join with that table as the build side even above the threshold. Each executor then gets a full copy of the small table and the 2 TB side is not shuffled. Raising the threshold above 40 MB is the config-based alternative.",
    "w": [
      "More shuffle partitions still shuffle all 2 TB; they only cut it into smaller pieces.",
      "Repartitioning the fact table is itself a full shuffle of 2 TB.",
      "Caching does not change the join strategy, and 2 TB will not fit in memory.",
      ""
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#join-strategy-hints",
    "from": [
      "data-ai-prep:strm-03"
    ],
    "imp": {
      "data-ai": "less",
      "support": "more"
    }
  },
  {
    "id": "strm-04",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "This PySpark job reads the source data twice. Why, and what is the fix?",
    "x": "events = spark.read.parquet(\"s3://bucket/events/\")\nclean = events.filter(col('country') == 'US').withColumn(...)\nclean.write.parquet(\"s3://bucket/out/us/\")\nprint(clean.count())",
    "o": [
      "Each action recomputes `clean` from the source. Call `clean.cache()` before the write.",
      "Spark caches every DataFrame by default, but this one was evicted. Add executor memory.",
      "`filter` is an action, so it read the source when defined. Put it after `withColumn`.",
      "The write cannot use a later count. Move `count()` before the write."
    ],
    "a": [
      0
    ],
    "e": "Transformations such as `filter` and `withColumn` only record a plan. Work runs when an action such as `write` or `count` needs a result, and each action runs its own job from the source. Persisting with `cache()` or `persist()` keeps the computed partitions so the second action reuses them. The cache fills on the first action and shows in the Storage tab only after that.",
    "w": [
      "",
      "Spark caches only what you mark with `cache()` or `persist()`.",
      "`filter` is a transformation and is lazy.",
      "The order of actions does not matter; each action still recomputes the plan without a cache."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-persistence",
    "from": [
      "data-ai-prep:strm-04"
    ],
    "imp": {
      "data-ai": "less",
      "support": "more"
    }
  },
  {
    "id": "strm-06",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A plain Python UDF converts amounts to US dollars on 2 billion rows and dominates the run time. The logic is simple arithmetic on two columns. Which change targets the cost of the UDF?",
    "x": "@udf(\"double\")\ndef to_usd(amount, rate):\n    return amount * rate\n\ndf.select(to_usd(\"amount\", \"rate\"))",
    "o": [
      "Rewrite it as a `pandas_udf` that takes and returns `pd.Series`.",
      "Raise `spark.sql.shuffle.partitions`.",
      "Cache `df` before calling the UDF.",
      "Collect the rows to the driver and loop over them in Python."
    ],
    "a": [
      0
    ],
    "e": "A plain Python UDF calls your function once per row, which is a known bottleneck on large inputs. A pandas UDF uses Apache Arrow and runs on whole blocks as pandas Series, so the math is vectorized. Since Spark 4.2, plain Python UDFs also move their data with Arrow by default (the PySpark migration guide, checked 2026-12-23), but the call per row remains.",
    "w": [
      "",
      "There is no shuffle here, and the cost is the Python call per row, not the partition count.",
      "Cached data still goes to the Python worker and through the function one row at a time.",
      "This pulls 2 billion rows into one process and removes all parallelism."
    ],
    "s": "https://spark.apache.org/docs/latest/api/python/user_guide/udfandudtf.html",
    "from": [
      "data-ai-prep:strm-06"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    }
  },
  {
    "id": "strm-07",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A `groupByKey` stage fails with `OutOfMemoryError` on executors. The input is not cached and each partition is large. What is the simplest fix the Spark tuning guide gives?",
    "o": [
      "Increase driver memory.",
      "Coalesce to fewer partitions to cut per-task overhead.",
      "Increase the number of partitions so each task's input is smaller.",
      "Persist the input with `MEMORY_ONLY` before the grouping."
    ],
    "a": [
      2
    ],
    "e": "Shuffle operations such as `groupByKey`, `reduceByKey`, and `join` build a hash table inside each task. If one task's working set is too large, the executor runs out of memory even when the dataset as a whole fits. More partitions give each task less input. You can raise parallelism with `spark.sql.shuffle.partitions`, `spark.default.parallelism`, or the partition argument of the operation.",
    "w": [
      "The error is in executor tasks, not the driver.",
      "Fewer partitions make each task's hash table bigger.",
      "",
      "Caching uses more executor memory and does not shrink the per-task working set."
    ],
    "s": "https://spark.apache.org/docs/latest/tuning.html#memory-usage-of-reduce-tasks",
    "from": [
      "data-ai-prep:strm-07"
    ],
    "imp": {
      "data-ai": "less",
      "support": "more"
    }
  },
  {
    "id": "strm-08",
    "t": "streaming",
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A Structured Streaming query counts clicks per 5-minute window in append mode. The largest event time seen so far is 12:40. A record with event time 12:20 now arrives. Which statement is correct?",
    "x": "clicks.withWatermark(\"event_time\", \"10 minutes\") \\\n    .groupBy(window(\"event_time\", \"5 minutes\"), \"campaign_id\") \\\n    .count() \\\n    .writeStream.outputMode(\"append\")",
    "o": [
      "It is guaranteed to be counted, because append mode never drops late data.",
      "It is guaranteed to be dropped, because the watermark is a strict cutoff.",
      "It is counted, and the 12:20 window is emitted again as a corrected row.",
      "It may or may not be counted. Only data less than 10 minutes late is guaranteed."
    ],
    "a": [
      3
    ],
    "e": "The watermark is the max event time seen minus the delay: 12:40 minus 10 minutes is 12:30. The 12:20 to 12:25 window ends before 12:30, so the engine may already have dropped its state. Spark guarantees it never drops data less late than the delay, but data later than that may or may not be aggregated. In append mode each window is written once, after the watermark passes its end.",
    "w": [
      "Append mode uses the watermark to drop old state, so very late data can be lost.",
      "The docs say data past the threshold is not guaranteed to be dropped.",
      "Append mode writes each finalized window only once and never updates it.",
      ""
    ],
    "s": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#handling-late-data-and-watermarking",
    "from": [
      "data-ai-prep:strm-08"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    }
  },
  {
    "id": "strm-09",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A streaming inner join matches ad impressions to clicks on `ad_id`. Neither stream has a watermark. The state store grows every hour until executors run short of memory. Which two changes let Spark clean up old join state? (Select two.)",
    "o": [
      "Add `withWatermark` on both the impressions and the clicks streams.",
      "Add an event-time range condition, for example click time within 1 hour after impression time.",
      "Change the output mode to complete.",
      "Use a shorter trigger interval."
    ],
    "a": [
      0,
      1
    ],
    "e": "In a stream-stream join, any future row may match any past row, so Spark keeps all past input as state unless told otherwise. A watermark on each input tells Spark how late data can be. An event-time constraint tells Spark how far apart matching rows can be. Together they let Spark drop rows that can no longer match. For outer joins both are mandatory.",
    "w": [
      "",
      "",
      "Complete mode keeps all results and does not bound join state.",
      "Running batches more often does not remove any stored rows."
    ],
    "s": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#inner-joins-with-optional-watermarking",
    "from": [
      "data-ai-prep:strm-09"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-10",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Structured Streaming query reads Kafka with the default trigger and feeds an hourly report. The cluster runs all day and sits mostly idle. The business needs results within 1 hour. What lowers cost while keeping incremental progress?",
    "o": [
      "Switch to the continuous trigger.",
      "Use a fixed-interval trigger of 1 hour.",
      "Run the query each hour from a scheduler with the Available-now trigger and the same checkpoint location.",
      "Run the one-time trigger each hour with a new checkpoint location for each run."
    ],
    "a": [
      2
    ],
    "e": "Available-now processes all data available at start, possibly in several micro-batches, then stops. Run on a schedule with the same checkpoint, each run resumes from the last committed offsets, so you pay for compute only while it runs. This is the batch-or-streaming trade: when the latency need is an hour, always-on streaming buys freshness nobody uses.",
    "w": [
      "Continuous processing targets millisecond latency, runs all the time, and gives at-least-once guarantees. It is experimental, and the Spark docs now call it legacy (checked 2026-12-23).",
      "The query still runs and holds the cluster between hourly batches.",
      "",
      "The one-time trigger is deprecated, and a new checkpoint loses the stored offsets and state."
    ],
    "s": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#triggers",
    "from": [
      "data-ai-prep:strm-10"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-11",
    "t": "streaming",
    "topics": [
      "streaming",
      "hadoop"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A producer sends order events to a 12-partition Kafka topic with no record key. Consumers sometimes see \"shipped\" before \"created\" for the same order. What fixes it?",
    "o": [
      "Send each event with `order_id` as the record key.",
      "Set `acks=all` on the producer.",
      "Use a single consumer for all 12 partitions.",
      "Set `cleanup.policy=compact` on the topic."
    ],
    "a": [
      0
    ],
    "e": "Kafka keeps order only within a partition. With no key, the default partitioner picks a sticky partition, so events for one order can land in different partitions and be read in any relative order. With a key, the partition comes from a hash of the key, so every event for one order goes to one partition and is read in write order.",
    "w": [
      "",
      "`acks` controls durability of a write, not which partition it lands in.",
      "One consumer still reads 12 partitions with no ordering between them.",
      "Compaction keeps the latest value per key and does not reorder or route records."
    ],
    "s": "https://kafka.apache.org/44/getting-started/introduction/#main-concepts-and-terminology",
    "from": [
      "data-ai-prep:strm-11"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    }
  },
  {
    "id": "strm-12",
    "t": "streaming",
    "topics": [
      "streaming",
      "hadoop"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "q": "A consumer group of 8 consumers reads a topic with 8 partitions. After a deploy made enrichment slower, the input rate is flat but `records-lag-max` keeps rising. The team scales to 12 consumers and the lag does not change. Why?",
    "o": [
      "The 4 new consumers start at the latest offset, so they skip the backlog.",
      "Lag is measured from committed offsets, so it shows no gain until the next auto-commit.",
      "The producer is now writing faster than before.",
      "Each partition goes to only one consumer in a group, so the 4 extra consumers sit idle."
    ],
    "a": [
      3
    ],
    "e": "Kafka assigns each partition to exactly one consumer in a consumer group, so a group can use at most as many consumers as there are partitions. (Share groups, production-ready since Kafka 4.2, can give one partition to several consumers, but this is a classic consumer group.) Rising lag with a flat input rate points at slower processing. Fix the processing cost, or add partitions and then consumers.",
    "w": [
      "`auto.offset.reset` applies only when the group has no committed offset, and this group has one.",
      "The client metric `records-lag-max` is based on the current position, not the committed offset.",
      "The stem says the input rate is flat.",
      ""
    ],
    "s": "https://kafka.apache.org/44/design/design/#the-consumer",
    "from": [
      "data-ai-prep:strm-12"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    }
  },
  {
    "id": "strm-13",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A consumer runs the loop below. It was killed during a deploy, and afterward some rows appear twice in the warehouse. What explains this, and what is the fix?",
    "x": "enable.auto.commit=false\n\nwhile True:\n    records = consumer.poll(...)\n    insert_into_warehouse(records)\n    consumer.commitSync()",
    "o": [
      "Call `commitSync()` before the insert so a restart never repeats a record.",
      "This is at-least-once delivery. Make the insert idempotent, for example an upsert on a unique event id.",
      "Set `isolation.level=read_committed` on the consumer.",
      "Set `enable.idempotence=true` so Kafka removes the duplicates."
    ],
    "a": [
      1
    ],
    "e": "The process can fail after the insert and before the commit. On restart the group resumes from the last committed offset, so those records are processed again. Committing after processing gives at-least-once delivery, and committing before gives at-most-once. To get no duplicates in the sink, make the write idempotent so a repeat has no effect.",
    "w": [
      "Committing first gives at-most-once: a crash after the commit loses records.",
      "",
      "This setting only hides uncommitted transactional writes from producers; it does not stop reprocessing.",
      "The idempotent producer prevents duplicates from producer retries, not from consumer reprocessing."
    ],
    "s": "https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html",
    "from": [
      "data-ai-prep:strm-13"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-14",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A topic has replication factor 3 and `min.insync.replicas=2`. The producer uses `acks=all`. Two of the three replicas of a partition go offline, so the in-sync replica set has one member. What happens to new writes to that partition?",
    "o": [
      "They succeed, because `acks=all` waits only for the current in-sync replicas.",
      "They succeed on the leader and are copied when the other brokers return.",
      "The producer falls back to `acks=1` until the replicas recover.",
      "They fail with `NotEnoughReplicas` (or `NotEnoughReplicasAfterAppend`) until two replicas are in sync."
    ],
    "a": [
      3
    ],
    "e": "With `acks=all`, the leader waits for all current in-sync replicas. `min.insync.replicas` sets the smallest in-sync set that may accept such a write. Below it, the producer gets an exception instead of a weak acknowledgment. Replication factor 3 with `min.insync.replicas=2` and `acks=all` is the documented pattern that favors durability over availability.",
    "w": [
      "That is the trap: without the minimum, one replica could acknowledge, but the minimum of 2 blocks it.",
      "Kafka rejects the write; it does not accept it and promise later replication.",
      "The producer has no automatic fallback to a weaker `acks` setting.",
      ""
    ],
    "s": "https://kafka.apache.org/44/configuration/topic-configs/#topicconfigs_min.insync.replicas",
    "from": [
      "data-ai-prep:strm-14"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-15",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A topic keyed by `customer_id` carries profile updates with default topic settings. A new service rebuilds its full customer table by reading the topic from the beginning. Customers not updated in the last 7 days are missing. What fixes this?",
    "o": [
      "Add more partitions to the topic.",
      "Set `cleanup.policy=compact` on the topic.",
      "Set `retention.bytes=-1` on the topic.",
      "Set `auto.offset.reset=earliest` on the new consumer."
    ],
    "a": [
      1
    ],
    "e": "The default `cleanup.policy` is `delete` with `retention.ms` of 7 days, so older segments are removed whatever their keys. Log compaction keeps at least the last value for each key, so the topic can rebuild full current state. A record with a key and a null value is a tombstone that deletes that key.",
    "w": [
      "Partition count does not change how long data is kept.",
      "",
      "`-1` is already the default; the 7-day time limit still deletes old segments.",
      "The consumer already starts at the earliest offset still on disk, and the old records are gone."
    ],
    "s": "https://kafka.apache.org/44/design/design/#log-compaction",
    "from": [
      "data-ai-prep:strm-15"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-16",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Flink job keeps per-user counters in keyed state. You must deploy a new job version with a changed job graph and upgrade Flink at the same time, without losing the counters. What do you do?",
    "o": [
      "Cancel the job and start the new version from the latest checkpoint, since checkpoints are kept for this purpose.",
      "Start the new version fresh and replay the Kafka topic from the earliest offset.",
      "Take a savepoint, stop the job, and start the new version from that savepoint.",
      "Switch the job to BATCH execution mode for the upgrade."
    ],
    "a": [
      2
    ],
    "e": "Checkpoints are created, owned, and released by Flink, and their main purpose is recovery from unexpected failures. Savepoints are created, owned, and deleted by the user for planned operations such as a Flink version update or a job graph change. Restoring from a savepoint carries keyed state into the new version.",
    "w": [
      "Checkpoints are managed by Flink for failure recovery; planned upgrades are what savepoints are for.",
      "This rebuilds state only if all history is still retained, and it reprocesses everything.",
      "",
      "BATCH mode is for bounded jobs and does not support checkpointing."
    ],
    "s": "https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/state/checkpoints_vs_savepoints/#overview",
    "from": [
      "data-ai-prep:strm-16"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-17",
    "t": "streaming",
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Flink job counts events per campaign in 1-minute event-time tumbling windows. The watermark trails the largest event time by 5 seconds. Some mobile events arrive up to 2 minutes late. Counts are lower than a batch recount, and there are no errors. What explains it and what fixes it?",
    "o": [
      "Late events are dropped by default. Set `allowedLateness` to 2 minutes and send later data to `sideOutputLateData`.",
      "Event time is the problem. Switch to processing-time windows so no event is late.",
      "Use `windowAll` so one task sees every event.",
      "Raise the job parallelism so windows close later."
    ],
    "a": [
      0
    ],
    "e": "Allowed lateness defaults to 0, so an element is dropped when the watermark has passed the end of its window. `allowedLateness` keeps window state longer and updates results for late elements. `sideOutputLateData` gives you a stream of whatever is still discarded, so nothing disappears silently.",
    "w": [
      "",
      "Processing time assigns events by arrival, so results change with delays and replays and no longer match the batch recount.",
      "`windowAll` runs all windowing in a single task and does not change lateness handling.",
      "Parallelism does not change when the watermark passes a window end."
    ],
    "s": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/#allowed-lateness",
    "from": [
      "data-ai-prep:strm-17"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "strm-18",
    "t": "streaming",
    "topics": [
      "streaming",
      "analytics"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "imp": {
      "data-ai": "less",
      "support": "more"
    },
    "q": "A provisioned Kinesis data stream has 10 shards and uses `advertiser_id` as the partition key. One advertiser sends about 3 MB/s. `WriteProvisionedThroughputExceeded` is high on one shard while the other shards are nearly idle. What fixes it?",
    "o": [
      "Switch the stream to on-demand mode, so that it scales for that advertiser's key.",
      "Register an enhanced fan-out consumer for the shard that is being throttled.",
      "Use a higher-cardinality partition key for that advertiser's records.",
      "Increase the retention period of the stream to seven days."
    ],
    "a": [
      2
    ],
    "e": "Kinesis maps each partition key through an MD5 hash to one shard, and a shard accepts up to 1 MB/s or 1,000 records/s of writes. All of one key's records go to one shard, so splitting shards cannot help a single key over that limit. Adding a suffix to the key spreads the load. The cost is that order is kept only per new key. A slow consumer is something else: it raises the age of the records and does not throttle writes.",
    "w": [
      "On-demand mode does not isolate a hot hash key, and one key over 1 MB/s still gets throttled.",
      "Enhanced fan-out adds read throughput; this is a write limit.",
      "",
      "Retention controls how long records stay, not how fast a shard accepts writes."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html#hotshards",
    "from": [
      "data-ai-prep:strm-18",
      "aws-support-prep:an-15",
      "support-interview:an-32"
    ]
  }
]);
