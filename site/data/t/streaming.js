// Term cards, primary topic Batch and streaming. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "batch-vs-streaming",
    "term": "Bounded and unbounded data",
    "full": "",
    "topic": "streaming",
    "match": [
      "bounded data",
      "unbounded data",
      "bounded and unbounded",
      "batch versus streaming",
      "batch vs streaming"
    ],
    "short": "Bounded data has an end and suits batch processing; unbounded data keeps arriving and needs streaming.",
    "more": "In Flink a job is bounded if all its sources are bounded. Batch mode can only run bounded jobs, while streaming mode runs both. Streaming is Flink's default, so you choose BATCH, or AUTOMATIC, which picks from whether the sources are bounded. Batch is usually cheaper and simpler when the result is needed hourly or daily.",
    "ex": "A day of S3 logs is bounded. A Kafka topic of live clicks is unbounded.",
    "vs": "Micro-batch streaming (Spark default) runs small batch jobs on an unbounded source; it is still streaming because it never ends on its own.",
    "test": "Say when batch is the right answer: when the latency need is hours, a scheduled batch or Available-now run costs less than an always-on stream.",
    "see": [
      "streaming-trigger",
      "structured-streaming",
      "flink-window"
    ],
    "topics": [
      "streaming",
      "design"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "from": [
      "data-ai-prep:batch-vs-streaming"
    ]
  },
  {
    "id": "spark-lazy-evaluation",
    "term": "Lazy evaluation",
    "full": "",
    "topic": "streaming",
    "match": [
      "lazy evaluation",
      "lazily evaluated",
      "transformations are lazy",
      "Spark action",
      "Spark actions"
    ],
    "short": "Spark transformations only record a plan; work runs when an action needs a result.",
    "more": "`filter`, `select`, `join`, and `withColumn` are transformations. `count`, `collect`, `show`, and `write` are actions. Each action runs a job over the whole plan, so without caching a second action may recompute from the source. Spark keeps some shuffle output on its own, but persist what you reuse.",
    "ex": "`clean = df.filter(...)` reads nothing. `clean.count()` reads the files.",
    "vs": "Caching is also lazy: `cache()` only marks the data; the first action fills the cache.",
    "test": "Explain why a job read its source twice: two actions, no cache.",
    "see": [
      "spark-cache",
      "driver-vs-executor",
      "spark-stage"
    ],
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-lazy-evaluation"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "spark-shuffle",
    "term": "Shuffle",
    "full": "Spark",
    "topic": "streaming",
    "match": [
      "Spark shuffle",
      "shuffle read",
      "wide transformation",
      "wide transformations",
      "narrow transformation",
      "narrow transformations",
      "shuffle"
    ],
    "short": "A shuffle redistributes rows across partitions so that rows with the same key end up together.",
    "more": "Joins, `groupBy` aggregations, and `repartition` cause shuffles. The shuffle is expensive because it involves disk I/O, data serialization, and network I/O. Operations that need a shuffle are commonly called wide transformations; operations that work inside one partition, like `filter`, are called narrow.",
    "ex": "`df.groupBy(\"campaign_id\").count()` shuffles so each campaign's rows meet in one task.",
    "vs": "`coalesce` to fewer partitions usually avoids a full shuffle; `repartition` always shuffles all data.",
    "test": "Point to the shuffle as the costly step and name ways to avoid it, such as a broadcast join.",
    "see": [
      "spark-stage",
      "spark-shuffle-partitions",
      "spark-broadcast-join",
      "spark-partition",
      "spark-data-skew",
      "spark-groupbykey"
    ],
    "topics": [
      "streaming",
      "bigdata",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-shuffle",
      "aws-support-prep:spark-shuffle"
    ],
    "local": true,
    "also": [
      {
        "from": "aws-support-prep:spark-shuffle",
        "term": "Shuffle",
        "short": "The step where Spark moves data between executors so that all rows with the same key end up in the same partition.",
        "more": "Wide transformations, such as `groupByKey`, `join`, and `repartition`, need a shuffle. Narrow ones, such as `map` and `filter`, work inside each partition. Each shuffle ends a stage and sends data over the network, so it is often the costliest part of a job.",
        "ex": "A `groupBy('customer_id')` over 1 TB sends rows across the network to the executor that owns each key. A slow stage right after it points to the shuffle or to skew.",
        "test": "Shuffles are where skew shows: after a shuffle, all rows for one key land in one partition. Fewer and smaller shuffles make faster jobs."
      }
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "spark-stage",
    "term": "Spark job, stage, and task",
    "full": "",
    "topic": "streaming",
    "match": [
      "Spark stage",
      "Spark stages",
      "Spark task",
      "Spark tasks",
      "Spark job"
    ],
    "short": "An action creates a job, the job splits into stages, and each stage runs one task per partition.",
    "more": "A task is a unit of work sent to one executor. Stages depend on each other, like the map and reduce steps of MapReduce, with shuffles between them. The Spark UI stage page shows per-task duration and shuffle read size, which is where skew shows up.",
    "ex": "200 shuffle partitions give a stage of 200 tasks.",
    "vs": "A job is per action; a stage is a set of tasks; a task is per partition.",
    "test": "Read a stage summary: one task far slower with far more shuffle read means skew.",
    "see": [
      "spark-shuffle",
      "spark-data-skew",
      "driver-vs-executor"
    ],
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-stage"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "spark-shuffle-partitions",
    "term": "spark.sql.shuffle.partitions",
    "full": "",
    "topic": "streaming",
    "match": [
      "spark.sql.shuffle.partitions",
      "shuffle partitions"
    ],
    "short": "The number of partitions Spark SQL uses when shuffling for joins or aggregations; the default is 200.",
    "more": "200 is a fixed number regardless of data size. AQE can coalesce small post-shuffle partitions toward an advisory size of 64 MB. Too few partitions make large tasks that can run out of memory; too many make many tiny tasks.",
    "ex": "`spark.conf.set(\"spark.sql.shuffle.partitions\", 800)`",
    "vs": "`spark.sql.files.maxPartitionBytes` (128 MB) controls read partitions, not shuffle partitions.",
    "test": "Know the default (200) and that it has no effect on a job with no shuffle.",
    "see": [
      "spark-shuffle",
      "adaptive-query-execution",
      "spark-data-skew"
    ],
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-shuffle-partitions"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "adaptive-query-execution",
    "term": "Adaptive query execution",
    "full": "AQE",
    "topic": "streaming",
    "match": [
      "adaptive query execution",
      "AQE",
      "spark.sql.adaptive.enabled"
    ],
    "short": "Spark SQL re-optimizes the plan during a run using real runtime statistics; on by default since Spark 3.2.0.",
    "more": "AQE coalesces small shuffle partitions, converts a sort-merge join to a broadcast join when one side turns out small, and splits skewed partitions in sort-merge joins. A partition is skewed when it is over 5 times the median and over 256 MB.",
    "ex": "A 2 GB partition with a 100 MB median is split into several tasks.",
    "vs": "Join hints are decided before the run; AQE decides from statistics gathered during the run.",
    "test": "State that AQE is on by default in Spark 3.2 and later, and name its three features.",
    "see": [
      "spark-data-skew",
      "spark-broadcast-join",
      "spark-shuffle-partitions",
      "salting",
      "spark-shuffle"
    ],
    "topics": [
      "streaming",
      "bigdata",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:adaptive-query-execution",
      "aws-support-prep:adaptive-query-execution"
    ],
    "also": [
      {
        "from": "aws-support-prep:adaptive-query-execution",
        "term": "Adaptive query execution",
        "short": "A Spark SQL feature that re-plans a query while it runs, using real data sizes, for example to merge small partitions or split skewed ones.",
        "more": "It is on by default in current Spark versions. Its skew join handling splits oversized partitions in sort-merge joins into several smaller tasks.",
        "ex": "With AQE on, a join where one customer holds 30 percent of the rows runs as several tasks instead of one task that takes an hour.",
        "test": "Skewed joins in Spark SQL: check that AQE and its skew join setting are on before rewriting the job."
      }
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "spark-broadcast-join",
    "term": "Broadcast join",
    "full": "Spark",
    "topic": "streaming",
    "match": [
      "broadcast join",
      "broadcast joins",
      "broadcast hash join",
      "autoBroadcastJoinThreshold",
      "BROADCAST hint"
    ],
    "short": "A join that sends a full copy of the small table to every executor so the large table is not shuffled.",
    "more": "Spark broadcasts a table automatically when its estimated size is under `spark.sql.autoBroadcastJoinThreshold`, 10 MB by default. A `BROADCAST` hint makes Spark prefer it even above the threshold. Setting the threshold to -1 turns automatic broadcasting off.",
    "ex": "`SELECT /*+ BROADCAST(c) */ * FROM events e JOIN campaigns c ON e.campaign_id = c.id`",
    "vs": "A sort-merge join shuffles and sorts both sides; it scales to two large tables but costs a shuffle.",
    "test": "Give the 10 MB default and use a broadcast for a small dimension table.",
    "see": [
      "spark-shuffle",
      "adaptive-query-execution",
      "spark-data-skew",
      "spark-driver"
    ],
    "topics": [
      "streaming",
      "bigdata",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-broadcast-join",
      "aws-support-prep:broadcast-join"
    ],
    "also": [
      {
        "from": "aws-support-prep:broadcast-join",
        "term": "Broadcast join",
        "short": "A Spark join that copies a small table to every executor, so the large table is joined where it sits without shuffling it.",
        "more": "Spark SQL does this automatically when a table is smaller than a size threshold (`spark.sql.autoBroadcastJoinThreshold`), or when a `BROADCAST` hint asks for it.",
        "ex": "Joining 2 TB of orders with a 5 MB country table: broadcasting the country table avoids shuffling the orders and the skew from a few very common countries.",
        "test": "Large table joined to a small one, with skew or a slow shuffle: broadcast the small side. Broadcasting a large table can run the driver or executors out of memory."
      }
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "spark-cache",
    "term": "cache and persist",
    "full": "Spark",
    "topic": "streaming",
    "match": [
      "cache()",
      "persist()",
      "Spark cache",
      "storage level",
      "MEMORY_ONLY"
    ],
    "short": "Marks a dataset to be kept after it is first computed so later actions reuse it.",
    "more": "For RDDs, `cache()` uses `MEMORY_ONLY`. Spark SQL caches tables in an in-memory columnar format. Cached partitions that do not fit are recomputed, and Spark evicts old partitions in least-recently-used order. Call `unpersist()` when done.",
    "ex": "`clean.cache(); clean.write...; clean.count()` reads the source once.",
    "vs": "A checkpoint in Structured Streaming stores offsets and state for recovery; a cache is only a speed-up.",
    "test": "Cache when a dataset feeds two or more actions, and only then.",
    "see": [
      "spark-lazy-evaluation",
      "driver-vs-executor",
      "dai-spark-coalesce",
      "spark-executor",
      "spark-action"
    ],
    "topics": [
      "streaming",
      "bigdata",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:spark-cache",
      "aws-support-prep:spark-cache"
    ],
    "local": true,
    "also": [
      {
        "from": "aws-support-prep:spark-cache",
        "term": "cache()",
        "short": "A Spark call that keeps a data set in executor memory, or on disk, after it is first computed, so later actions reuse it instead of recomputing it.",
        "ex": "A cleaned DataFrame feeds five reports. `df.cache()` computes it once; without it, each report rereads and recleans the source.",
        "test": "`cache()` saves recomputation. It does not change the number of partitions, and it uses executor memory, so cache only what is reused."
      }
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-spark-coalesce",
    "term": "repartition and coalesce",
    "full": "",
    "topic": "streaming",
    "match": [
      "coalesce()",
      "repartition()",
      "repartition and coalesce"
    ],
    "short": "`repartition` reshuffles data into a new number of partitions; `coalesce` lowers the number of partitions.",
    "more": "`repartition` always shuffles all data over the network and balances partitions. `coalesce` decreases the partition count and is meant for use after filtering a large dataset down. Each output partition becomes at least one file on write.",
    "ex": "After filtering 3 TB to 2 GB, `coalesce(16)` before the write gives about 16 files.",
    "vs": "`repartition` can raise or lower the count; `coalesce` is for lowering it.",
    "test": "Fix many tiny output files with `coalesce`, and know why it is cheaper than `repartition`.",
    "see": [
      "spark-shuffle",
      "spark-shuffle-partitions",
      "spark-cache"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:spark-coalesce"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pandas-udf",
    "term": "Pandas UDF",
    "full": "pandas user-defined function",
    "topic": "streaming",
    "match": [
      "pandas UDF",
      "pandas UDFs",
      "pandas_udf",
      "vectorized UDF",
      "Python UDF",
      "Python UDFs",
      "Apache Arrow"
    ],
    "short": "A PySpark UDF that receives and returns pandas Series or DataFrames, with data moved by Apache Arrow in blocks.",
    "more": "A plain Python UDF calls your function once per row, which is a bottleneck on large data. Older Spark versions also pickled every row between the JVM and Python; since Spark 4.2, plain Python UDFs move data with Arrow by default (checked 2026-12-23 in the Spark 4.3.0 docs). Pandas UDFs run block by block, so the code can be vectorized.",
    "ex": "`@pandas_udf(\"double\")\\ndef to_usd(a: pd.Series, r: pd.Series) -> pd.Series: return a * r`",
    "vs": "An Arrow-optimized Python UDF (the default since Spark 4.2, or `useArrow=True` before that) speeds the transfer but still calls the function once per row.",
    "test": "Explain where Python UDF time goes: the call per row in the Python worker, plus moving data across the JVM and Python boundary.",
    "see": [
      "driver-vs-executor",
      "spark-stage",
      "spark-lazy-evaluation"
    ],
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:pandas-udf"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "structured-streaming",
    "term": "Structured Streaming",
    "full": "",
    "topic": "streaming",
    "match": [
      "Structured Streaming",
      "unbounded table",
      "input table",
      "micro-batch",
      "micro-batches",
      "micro-batch processing"
    ],
    "short": "Spark's stream engine, which treats a live stream as a table that keeps getting new rows.",
    "more": "You write a normal DataFrame query, and Spark runs it incrementally. By default it runs as a series of small batch jobs (micro-batches) with end-to-end latency as low as 100 ms and exactly-once guarantees. Each source tracks offsets so progress can be checkpointed.",
    "ex": "`spark.readStream.format(\"kafka\")...groupBy(window(...)).count().writeStream`",
    "vs": "Flink processes record at a time; Spark's default is micro-batch.",
    "test": "Describe the unbounded table model and the three parts: source offsets, checkpoint, idempotent sink.",
    "see": [
      "streaming-trigger",
      "streaming-output-mode",
      "streaming-checkpoint"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:structured-streaming"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "streaming-trigger",
    "term": "Streaming trigger",
    "full": "",
    "topic": "streaming",
    "match": [
      "streaming trigger",
      "trigger interval",
      "Available-now",
      "AvailableNow",
      "processingTime trigger",
      "continuous processing"
    ],
    "short": "Sets when Structured Streaming starts the next micro-batch.",
    "more": "With no trigger, the next micro-batch starts as soon as the previous one ends. A fixed interval starts batches on a schedule. Available-now processes all data available at start, possibly in several batches, then stops. The one-time trigger is deprecated. Continuous mode is experimental and now legacy, with latency of about 1 ms and at-least-once guarantees. Since Spark 4.1, Real-time mode gives millisecond latency with exactly-once processing for a subset of queries, and the docs recommend it over Continuous (checked 2026-12-23).",
    "ex": "`.trigger(availableNow=True)` run hourly from a scheduler.",
    "vs": "Available-now and one-time both stop when done; Available-now splits the work into multiple batches and advances the watermark per batch.",
    "test": "Pick Available-now on a schedule when hourly results are enough and always-on cost is wasted.",
    "see": [
      "structured-streaming",
      "streaming-checkpoint",
      "batch-vs-streaming"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:streaming-trigger"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "streaming-output-mode",
    "term": "Output mode",
    "full": "",
    "topic": "streaming",
    "match": [
      "output mode",
      "output modes",
      "append mode",
      "update mode",
      "complete mode"
    ],
    "short": "Which rows of the result table Structured Streaming writes after each trigger: append, update, or complete.",
    "more": "Append writes only new rows that will never change. Update writes rows that changed since the last trigger. Complete writes the whole result table every time, so it cannot drop aggregation state. A windowed aggregation in append mode emits each window once, after the watermark passes its end.",
    "ex": "`.outputMode(\"update\")` for a running count per campaign.",
    "vs": "Complete mode keeps all state; append and update can use a watermark to drop old state.",
    "test": "Explain why append output is delayed by the watermark delay.",
    "see": [
      "stream-watermark",
      "structured-streaming",
      "streaming-checkpoint"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:streaming-output-mode"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "stream-watermark",
    "term": "Watermark",
    "full": "",
    "topic": "streaming",
    "match": [
      "watermark",
      "watermarks",
      "withWatermark",
      "watermarking"
    ],
    "short": "A moving event-time threshold that tells the engine how late data can be, so it can finalize windows and drop old state.",
    "more": "In Spark, the watermark is the largest event time seen minus the delay you set. Data later than the delay may or may not be aggregated. In Flink, `Watermark(t)` declares that event time has reached `t`, and an operator with several inputs uses the minimum of their watermarks.",
    "ex": "`df.withWatermark(\"event_time\", \"10 minutes\")`",
    "vs": "Allowed lateness in Flink is extra time after the watermark passes a window end.",
    "test": "Compute the watermark from max event time and delay, and say what happens to a record behind it.",
    "see": [
      "event-time",
      "streaming-output-mode",
      "flink-window"
    ],
    "topics": [
      "streaming",
      "spark",
      "design"
    ],
    "roles": [
      "data-ai",
      "support",
      "solutions"
    ],
    "from": [
      "data-ai-prep:stream-watermark"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "streaming-checkpoint",
    "term": "Streaming checkpoint",
    "full": "",
    "topic": "streaming",
    "match": [
      "checkpoint location",
      "checkpointLocation",
      "checkpointing",
      "Flink checkpoint",
      "Flink checkpoints"
    ],
    "short": "Saved progress (offsets processed) and state of a stream job, used to resume after a failure.",
    "more": "In Spark, the checkpoint location must be on an HDFS-compatible fault-tolerant file system, and it stores offset ranges and running aggregates. Some query changes between restarts are not allowed, such as changing grouping keys of a stateful aggregation. In Flink, checkpoints are taken by Flink with barriers that flow in line with records.",
    "ex": "`.option(\"checkpointLocation\", \"s3://bucket/chk/clicks/\")`",
    "vs": "A Flink savepoint is user-owned and meant for planned upgrades; a checkpoint is Flink-owned and meant for failure recovery.",
    "test": "Know that a new checkpoint path means starting over, and that state changes can make an old checkpoint unusable.",
    "see": [
      "exactly-once-semantics",
      "flink-savepoint",
      "structured-streaming"
    ],
    "topics": [
      "streaming",
      "spark"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:streaming-checkpoint"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "exactly-once-semantics",
    "term": "Exactly-once semantics",
    "full": "",
    "topic": "streaming",
    "match": [
      "exactly-once",
      "exactly once",
      "at-least-once",
      "at-most-once",
      "delivery semantics"
    ],
    "short": "Each input record affects the final output once, even after failures.",
    "more": "Spark Structured Streaming gets end-to-end exactly-once from a replayable source, checkpointed offsets, and an idempotent sink. A Kafka consumer that commits after processing gets at-least-once; one that commits before gets at-most-once. Kafka transactions with `read_committed` readers give exactly-once between Kafka topics.",
    "ex": "Commit offsets after an upsert keyed on event id: a replay overwrites the same rows.",
    "vs": "At-least-once can duplicate; at-most-once can lose data.",
    "test": "Name the three conditions for end-to-end exactly-once, and say where duplicates come from in at-least-once.",
    "see": [
      "kafka-offset-commit",
      "kafka-transactions",
      "streaming-checkpoint"
    ],
    "topics": [
      "streaming",
      "design"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "from": [
      "data-ai-prep:exactly-once-semantics"
    ]
  },
  {
    "id": "kafka-partition",
    "term": "Kafka partition",
    "full": "",
    "topic": "streaming",
    "match": [
      "Kafka partition",
      "Kafka partitions",
      "topic partition",
      "topic-partition",
      "partitioner",
      "record key"
    ],
    "short": "An ordered log that is one shard of a Kafka topic; order is guaranteed only within a partition.",
    "more": "Records with the same key go to the same partition, because the producer picks the partition from a hash of the key. With no key, the producer uses a sticky partition. Consumers of a partition read its records in the order they were written.",
    "ex": "Keying order events by `order_id` keeps each order's events in order.",
    "vs": "There is no ordering across partitions of the same topic.",
    "test": "Fix out-of-order events by keying on the entity whose order matters.",
    "see": [
      "kafka-consumer-group",
      "kafka-offset-commit",
      "kafka-log-compaction"
    ],
    "topics": [
      "streaming",
      "hadoop"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:kafka-partition"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "kafka-offset-commit",
    "term": "Kafka offset and commit",
    "full": "",
    "topic": "streaming",
    "match": [
      "Kafka offset",
      "Kafka offsets",
      "committed offset",
      "offset commit",
      "commitSync",
      "enable.auto.commit",
      "auto.offset.reset"
    ],
    "short": "An offset is a record's position in a partition; a commit stores how far a consumer group has processed.",
    "more": "After a restart or rebalance, a group resumes from the last committed offset. `enable.auto.commit` is true by default and commits every 5 seconds. `auto.offset.reset` (default `latest`) applies only when no committed offset exists.",
    "ex": "`commitSync()` after a successful insert gives at-least-once delivery.",
    "vs": "The position is the next offset to read; the committed offset is the last one stored safely.",
    "test": "Explain duplicates after a restart: the crash came between processing and commit.",
    "see": [
      "exactly-once-semantics",
      "kafka-consumer-group",
      "kafka-consumer-lag"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kafka-offset-commit"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "kafka-consumer-group",
    "term": "Consumer group",
    "full": "",
    "topic": "streaming",
    "match": [
      "consumer group",
      "consumer groups",
      "group rebalance",
      "rebalancing"
    ],
    "short": "A set of consumers that share a topic's partitions; each partition goes to exactly one consumer in the group.",
    "more": "When a consumer joins, leaves, or misses `max.poll.interval.ms` (5 minutes), the group rebalances and moves partitions. Consumers beyond the partition count get no partitions. Different groups read the same topic independently. Since Kafka 4.0 a consumer can opt in to the new rebalance protocol, run by the brokers, with `group.protocol=consumer`; the default is still `classic` (as of Kafka 4.4, December 2026).",
    "ex": "8 partitions and 12 consumers: 4 consumers sit idle.",
    "vs": "A share group, production ready since Kafka 4.2, lets several consumers take records from the same partition, so unlike a consumer group it can have more consumers than partitions (as of Kafka 4.4, December 2026).",
    "test": "Know that partition count caps a group's parallelism.",
    "see": [
      "kafka-partition",
      "kafka-consumer-lag",
      "kafka-offset-commit"
    ],
    "topics": [
      "streaming",
      "hadoop"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:kafka-consumer-group"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "kafka-consumer-lag",
    "term": "Consumer lag",
    "full": "",
    "topic": "streaming",
    "match": [
      "consumer lag",
      "records-lag-max",
      "records lag"
    ],
    "short": "How many records a consumer is behind the end of a partition.",
    "more": "The client metric `records-lag-max` reports the largest lag for any partition, based on the current position, not the committed offset. Rising lag with a flat input rate means the consumer slowed down.",
    "ex": "Lag climbs from 0 to 2 million after a deploy that added a slow lookup.",
    "vs": "Kinesis reports the same idea as iterator age, in milliseconds.",
    "test": "Check input rate first: flat input with rising lag is a consumer problem.",
    "see": [
      "kafka-consumer-group",
      "iterator-age",
      "kafka-offset-commit"
    ],
    "topics": [
      "streaming",
      "hadoop"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "from": [
      "data-ai-prep:kafka-consumer-lag"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "kafka-acks",
    "term": "acks and min.insync.replicas",
    "full": "",
    "topic": "streaming",
    "match": [
      "acks=all",
      "min.insync.replicas",
      "in-sync replicas",
      "NotEnoughReplicas"
    ],
    "short": "`acks` sets how many replicas must confirm a write; `min.insync.replicas` sets the smallest in-sync set allowed to accept an `acks=all` write.",
    "more": "The producer default is `acks=all`, and the topic default for `min.insync.replicas` is 1. With replication factor 3, `min.insync.replicas=2`, and `acks=all`, a write needs two replicas, and the producer gets `NotEnoughReplicas` when fewer are in sync.",
    "ex": "RF 3, min ISR 2: one broker down, writes succeed; two down, writes fail.",
    "vs": "`acks=all` alone waits for the current in-sync set, which can shrink to just the leader.",
    "test": "Explain the durability versus availability trade of raising `min.insync.replicas`.",
    "see": [
      "idempotent-producer",
      "kafka-partition",
      "kafka-transactions"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kafka-acks"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "idempotent-producer",
    "term": "Idempotent producer",
    "full": "",
    "topic": "streaming",
    "match": [
      "idempotent producer",
      "enable.idempotence"
    ],
    "short": "A Kafka producer mode that stops retries from writing duplicate records to the log.",
    "more": "`enable.idempotence` defaults to true if no conflicting setting is present. It needs `max.in.flight.requests.per.connection` of 5 or less and keeps ordering with retries. Setting a `transactional.id` implies idempotence.",
    "ex": "A network timeout causes a resend, and the broker keeps only one copy.",
    "vs": "It removes producer-side duplicates only; consumer reprocessing after a crash still repeats records.",
    "test": "Do not offer it as the fix for duplicates caused by consumer commits.",
    "see": [
      "kafka-transactions",
      "kafka-acks",
      "exactly-once-semantics"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:idempotent-producer"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "kafka-transactions",
    "term": "Kafka transactions",
    "full": "",
    "topic": "streaming",
    "match": [
      "Kafka transactions",
      "transactional.id",
      "read_committed",
      "isolation.level"
    ],
    "short": "Atomic writes across partitions, used for exactly-once processing between Kafka topics.",
    "more": "A producer needs a `transactional.id`. Consumers must set `isolation.level=read_committed` to see only committed transactional records; the default is `read_uncommitted`. Exactly-once read-process-write also needs `enable.auto.commit=false`.",
    "ex": "A producer with `transactional.id` set writes to two topics; a `read_committed` consumer sees both writes or neither.",
    "vs": "The idempotent producer removes retry duplicates for one producer session; transactions make a group of writes all-or-nothing.",
    "test": "Say what `read_committed` does and what it does not do (it does not stop a consumer from reprocessing).",
    "see": [
      "idempotent-producer",
      "exactly-once-semantics",
      "kafka-offset-commit"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kafka-transactions"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "kafka-log-compaction",
    "term": "Log compaction",
    "full": "",
    "topic": "streaming",
    "match": [
      "log compaction",
      "compacted topic",
      "cleanup.policy",
      "tombstone",
      "retention.ms"
    ],
    "short": "A Kafka cleanup policy that keeps at least the latest value for each key instead of deleting by age.",
    "more": "The default `cleanup.policy` is `delete`, with `retention.ms` of 7 days and no size limit. With `compact`, the topic can rebuild full current state. A record with a key and a null value is a tombstone that deletes the key. Compaction never reorders records.",
    "ex": "A `customer_profile` topic keyed by `customer_id` with `cleanup.policy=compact`.",
    "vs": "Time retention drops old data no matter the key; compaction drops only older values of the same key.",
    "test": "Choose compaction for changelog or lookup topics that new services bootstrap from.",
    "see": [
      "kafka-partition",
      "kafka-offset-commit",
      "kraft"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kafka-log-compaction"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "kraft",
    "term": "KRaft",
    "full": "Kafka Raft",
    "topic": "streaming",
    "match": [
      "KRaft",
      "KRaft mode",
      "ZooKeeper mode"
    ],
    "short": "Kafka's built-in metadata quorum that replaced ZooKeeper.",
    "more": "Apache Kafka 4.0 supports only KRaft mode; ZooKeeper mode was removed. Clusters in ZooKeeper mode must migrate to KRaft before upgrading to 4.0.",
    "ex": "A Kafka 4.x cluster runs controllers in KRaft mode with no ZooKeeper ensemble.",
    "vs": "Older guides describe ZooKeeper for cluster metadata; that is pre-4.0.",
    "test": "Know that current Kafka (4.4, as of December 2026) has no ZooKeeper.",
    "see": [
      "kafka-partition",
      "kafka-acks",
      "kafka-log-compaction"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kraft"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "event-time",
    "term": "Event time and processing time",
    "full": "",
    "topic": "streaming",
    "match": [
      "event time",
      "event-time",
      "processing time",
      "processing-time"
    ],
    "short": "Event time is when the event happened, stored in the record; processing time is the clock of the machine handling it.",
    "more": "Processing time needs no coordination and has the lowest latency, but results depend on arrival speed, so replays differ. Event time gives consistent results when all data arrives, at the cost of waiting for late data, which watermarks manage.",
    "ex": "A click at 12:01 that arrives at 12:04 belongs to the 12:00 window in event time.",
    "vs": "Event time drives windows by when things happened; processing time drives them by when the job saw them.",
    "test": "Pick event time when results must match a later batch recount.",
    "see": [
      "stream-watermark",
      "flink-window",
      "batch-vs-streaming"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:event-time"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "flink-window",
    "term": "Tumbling, sliding, and session windows",
    "full": "",
    "topic": "streaming",
    "match": [
      "tumbling window",
      "tumbling windows",
      "sliding window",
      "sliding windows",
      "session window",
      "session windows",
      "allowed lateness",
      "allowedLateness"
    ],
    "short": "Ways to group a stream by time: fixed and non-overlapping, fixed and overlapping, or by gaps in activity.",
    "more": "Tumbling windows have a fixed size and do not overlap. Sliding windows overlap when the slide is shorter than the size, so one event can be in several windows. Session windows have no fixed start or end. In Flink, allowed lateness defaults to 0 and late data can go to `sideOutputLateData`.",
    "ex": "Size 10 minutes, slide 5 minutes: each event is in two windows.",
    "vs": "`windowAll` on a non-keyed stream runs in a single task; keyed windows run in parallel.",
    "test": "Explain why late events vanish with default lateness, and how to keep them.",
    "see": [
      "stream-watermark",
      "event-time",
      "flink-savepoint"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:flink-window"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "flink-savepoint",
    "term": "Savepoint",
    "full": "",
    "topic": "streaming",
    "match": [
      "savepoint",
      "savepoints",
      "keyed state",
      "Flink state"
    ],
    "short": "A user-triggered snapshot of a Flink job's state, used for planned operations.",
    "more": "Users create, own, and delete savepoints, for example for a Flink version upgrade or a job graph change. Checkpoints are created, owned, and released by Flink for recovery from unexpected failures. Both carry keyed state: per-key state available after `keyBy`, which Flink redistributes in key groups.",
    "ex": "Take a savepoint, stop the job, deploy the new version, start it from the savepoint.",
    "vs": "Checkpoint: automatic and lightweight, for failures. Savepoint: manual, for upgrades.",
    "test": "Choose a savepoint for an upgrade that must keep state.",
    "see": [
      "streaming-checkpoint",
      "flink-window",
      "batch-vs-streaming"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:flink-savepoint"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "kinesis-shard",
    "term": "Kinesis shard",
    "full": "",
    "topic": "streaming",
    "match": [
      "Kinesis shard",
      "Kinesis shards",
      "Kinesis partition key",
      "hot shards"
    ],
    "short": "A unit of capacity in a Kinesis data stream; the partition key decides which shard gets each record.",
    "more": "A shard takes up to 1 MB/s or 1,000 records/s of writes and serves up to 2 MB/s and 5 read transactions per second. The partition key is hashed with MD5 to pick the shard. Provisioned mode needs a shard count; on-demand mode scales shards for you but does not isolate a single hot key.",
    "ex": "`advertiser_id` as the key sends one large advertiser to one hot shard.",
    "vs": "A Kafka partition plays the same role; Kinesis capacity is fixed per shard.",
    "test": "Fix a hot shard with a higher-cardinality key, not by adding read consumers.",
    "see": [
      "iterator-age",
      "kafka-partition",
      "kafka-consumer-lag"
    ],
    "topics": [
      "streaming"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:kinesis-shard"
    ],
    "imp": {
      "data-ai": "less"
    }
  }
]);
