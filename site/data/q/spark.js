// Quiz questions, primary topic Spark. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "spk-01",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A stage reads a DataFrame that has 320 partitions. The application has 10 executors with 4 cores each, and `spark.task.cpus` is at its default of 1. How many tasks does the stage have, and how many can run at once?",
    "o": [
      "320 tasks, with up to 40 running at once",
      "40 tasks, all running at once",
      "320 tasks, with up to 10 running at once",
      "10 tasks, one for each executor"
    ],
    "a": [
      0
    ],
    "e": "A stage runs one task for each partition: 320. The number that run together is executor cores divided by `spark.task.cpus`, so 4 per executor and 40 in total. The stage therefore needs at least 8 rounds of tasks. This sum is the first step in judging whether a stage is slow because of its data or because it has too few cores.",
    "w": [
      "",
      "Cores set how many tasks run together, not how many exist. A stage has one task per partition, so it has 320.",
      "That would be one task per executor. An executor runs one task per core here, so 4 at a time.",
      "Spark creates one task per partition, not one per executor."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html",
    "from": [
      "support-interview:spk-01"
    ]
  },
  {
    "id": "spk-02",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "The Spark UI shows that one job ran as three stages. What marks the boundary between one stage and the next?",
    "o": [
      "A shuffle, where rows must move between partitions",
      "Each transformation in the code, such as `filter` or `select`",
      "Every 200 tasks, the default limit for one stage",
      "A change from one executor to another"
    ],
    "a": [
      0
    ],
    "e": "Spark runs an action as a set of stages separated by shuffles. Work that stays inside a partition, such as `filter` and `map`, is chained together in one stage. A `join` or `groupBy` usually needs rows with the same key in the same place, so it ends the stage and starts another. A shuffle stage that is slow points you to the join or grouping in the code.",
    "w": [
      "",
      "Narrow transformations run one after another inside the same stage. They do not start a new one.",
      "200 is the default number of partitions after a DataFrame shuffle. It is not a limit on the size of a stage.",
      "A stage normally runs on many executors at the same time."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#broadcast-variables",
    "from": [
      "support-interview:spk-02"
    ]
  },
  {
    "id": "spk-03",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer sends this plan from `df.explain()` and asks which part shuffles rows between executors. What do you point to?",
    "x": "AdaptiveSparkPlan isFinalPlan=false\n+- SortMergeJoin [customer_id], [customer_id], Inner\n   :- Sort [customer_id ASC]\n   :  +- Exchange hashpartitioning(customer_id, 200)\n   :     +- FileScan parquet orders\n   +- Sort [customer_id ASC]\n      +- Exchange hashpartitioning(customer_id, 200)\n         +- FileScan parquet customers",
    "o": [
      "The two `Exchange hashpartitioning` lines, one for each table",
      "The `SortMergeJoin` line, because the join sends the rows",
      "The two `FileScan` lines, because they send files to the driver",
      "The `AdaptiveSparkPlan` line, because it plans the shuffle"
    ],
    "a": [
      0
    ],
    "e": "`Exchange` is the name of a shuffle in a physical plan. `hashpartitioning(customer_id, 200)` means the rows are sent to 200 partitions by the hash of `customer_id`. Both tables have one, so both are shuffled. If one table were small enough to broadcast, you would see `BroadcastExchange` for that table and no `Exchange` for the large one.",
    "w": [
      "",
      "The join runs after the rows have arrived. The movement is in the `Exchange` lines below it.",
      "`FileScan` reads files on the executors. It does not send them to the driver.",
      "That line only says adaptive query execution may change the plan while the query runs."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#storage-partition-join",
    "from": [
      "support-interview:spk-03"
    ]
  },
  {
    "id": "spk-04",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An RDD job adds up sales per store with `groupByKey` and then a sum. Why does `reduceByKey` usually run faster for the same result?",
    "o": [
      "It adds up values inside each map task first, so less data is shuffled",
      "It avoids the shuffle, because the rows are already sorted by key",
      "It is an action, so it runs at once instead of waiting",
      "It does the adding on the driver, where there is no network cost"
    ],
    "a": [
      0
    ],
    "e": "`reduceByKey` merges values for each key on the map side before the shuffle, like a combiner in MapReduce. `groupByKey` sends every single value over the network and then holds all values of a key together. For a sum or an average, `reduceByKey` or `aggregateByKey` moves less data and uses less memory.",
    "w": [
      "",
      "It still shuffles. It only sends fewer records.",
      "`reduceByKey` is a transformation and is lazy. `reduce` is the action, which makes the names easy to mix up.",
      "The work stays on the executors. Only results of an action go to the driver."
    ],
    "s": "https://spark.apache.org/docs/latest/api/python/reference/api/pyspark.RDD.groupByKey.html",
    "from": [
      "support-interview:spk-04"
    ]
  },
  {
    "id": "spk-05",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A PySpark job fails on the line `result.count()`. The error comes from a Python function that the code passed to `rdd.map()` 20 lines earlier. Why does it show up only at `count()`?",
    "o": [
      "`map` is lazy, so the function first runs when an action needs the result",
      "`count()` runs every function a second time to check the result",
      "The driver holds back errors until the end of the script",
      "`map` ran on the driver, and `count()` moved it to the executors"
    ],
    "a": [
      0
    ],
    "e": "Transformations such as `map` and `filter` only record a plan. An action such as `count`, `collect` or a write makes Spark run it. So the line in the error is often not the line with the mistake. Read the executor error for the name of the function that failed.",
    "w": [
      "",
      "There is no checking pass. The function had not run at all before the action.",
      "Errors are not saved up. The failing code had not run yet.",
      "The function runs on the executors. `map` only recorded that it should be applied."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-operations",
    "from": [
      "support-interview:spk-05"
    ]
  },
  {
    "id": "spk-06",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An RDD is cached with the default storage level. One executor is lost, and some cached partitions go with it. What does Spark do?",
    "o": [
      "It rebuilds only the lost partitions from the steps that created them",
      "It reads the second copy that every cached partition has on another node",
      "It fails the application, because cached data cannot be recovered",
      "It restarts the whole job from the first stage on every executor"
    ],
    "a": [
      0
    ],
    "e": "An RDD remembers its lineage: the chain of transformations that built it. If a partition is lost, Spark runs those steps again for that partition. This is different from HDFS, which protects data by keeping copies. It also explains why a job can slow down after it loses an executor but still finish.",
    "w": [
      "",
      "The default level keeps one copy. Only levels with `_2` in the name, such as `MEMORY_ONLY_2`, keep a second one.",
      "A lost partition is not fatal. Spark knows how it was made.",
      "Only the missing partitions have to be computed again."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-persistence",
    "from": [
      "support-interview:spk-06"
    ]
  },
  {
    "id": "spk-07",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An engineer runs `spark-submit --master yarn job.py` from a laptop, with default settings. When the laptop goes to sleep, the application fails. Why, and what fixes it?",
    "o": [
      "The driver runs on the laptop in client mode. Submit with `--deploy-mode cluster`.",
      "The executors run on the laptop. Raise `--num-executors` to add more.",
      "YARN stops jobs when their user logs out. Submit as a service user.",
      "The laptop holds the shuffle files. Turn on the external shuffle service."
    ],
    "a": [
      0
    ],
    "e": "Deploy mode answers one question: where does the driver run? `client` is the default, and it keeps the driver inside the `spark-submit` process. In `cluster` mode on YARN, the driver runs inside the application master on the cluster, so the client can go away after it submits.",
    "w": [
      "",
      "With YARN as the master, executors run in containers on the cluster's nodes, not on the laptop.",
      "YARN has no such rule. What went away was the driver process.",
      "Shuffle files are written on the executors' nodes."
    ],
    "s": "https://spark.apache.org/docs/latest/submitting-applications.html#launching-applications-with-spark-submit",
    "from": [
      "support-interview:spk-07"
    ]
  },
  {
    "id": "spk-08",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A job is started with `spark-submit` in client mode. The code sets `spark.driver.memory` to `8g` on its `SparkConf`. The Environment tab shows `8g`, but the driver still runs out of memory at its old, smaller size. Why?",
    "o": [
      "The driver's JVM had already started. Pass `--driver-memory 8g` instead.",
      "The setting applies only to executors. Use `spark.executor.memory`.",
      "The value must be in bytes. Write `8589934592` instead of `8g`.",
      "YARN ignores memory settings. Change the node's instance type."
    ],
    "a": [
      0
    ],
    "e": "In client mode, the driver is the process that is already running your code. Its heap size was fixed when the JVM started, so application code cannot change it. Set it on the command line with `--driver-memory`, or in the default properties file. The Environment tab lists the value you asked for. It does not prove that the running JVM got it.",
    "w": [
      "",
      "`spark.driver.memory` is a driver setting. It was only set too late.",
      "Sizes with a unit such as `8g` are accepted.",
      "YARN does size containers from Spark's settings. The problem is when this one was set."
    ],
    "s": "https://spark.apache.org/docs/latest/configuration.html#application-properties",
    "from": [
      "support-interview:spk-08"
    ]
  },
  {
    "id": "spk-09",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job on Spark 3.5 aggregates 1 TB of shuffled data with adaptive query execution turned off. All 200 tasks after the shuffle run for a long time, each handles about 5 GB, and all of them spill to disk. Which change fits?",
    "o": [
      "Raise `spark.sql.shuffle.partitions`, so that each task gets less data",
      "Raise `spark.sql.files.maxPartitionBytes`, so that each task reads more",
      "Call `coalesce(50)` after the aggregation, so that there are fewer tasks",
      "Raise `spark.driver.memory`, so that the driver can hold the result"
    ],
    "a": [
      0
    ],
    "e": "`spark.sql.shuffle.partitions` defaults to 200, whatever the size of the data. 1 TB over 200 partitions is about 5 GB per task. Several thousand partitions would bring each task down to a few hundred MB. The clue is that all tasks are equally heavy. If only one were heavy, it would be skew, and more partitions might not help. As of December 2026, Spark 3.5 still gets fixes (3.5.10, November 2026) and is the engine of Glue 5.x.",
    "w": [
      "",
      "That setting controls how input files are split. It does not change the partitions after a shuffle.",
      "Fewer partitions would make each one bigger and the spill worse.",
      "The spill is on the executors. Nothing here says that the driver is short of memory."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#tuning-partitions",
    "from": [
      "support-interview:spk-09"
    ]
  },
  {
    "id": "spk-10",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On Spark 3.5 with default settings, the stage after a `groupBy` ran only 12 tasks. The customer expected 200 and asks whether data was lost. What do you tell them?",
    "o": [
      "No data was lost. Spark merged small shuffle partitions while the query ran.",
      "Some data was lost. 188 tasks failed and were skipped without an error.",
      "No data was lost. Spark skips the shuffle when a `groupBy` has few keys.",
      "Some data was lost. `groupBy` keeps only the partitions that have a key."
    ],
    "a": [
      0
    ],
    "e": "Adaptive query execution (AQE) is on by default since Spark 3.2.0. After a shuffle, it looks at the real sizes and merges small neighboring partitions, so you often see fewer than 200 tasks. The final plan in the SQL tab shows the change. As of December 2026, Spark 3.5 still gets fixes (3.5.10, November 2026) and is the engine of Glue 5.x.",
    "w": [
      "",
      "Spark does not drop failed tasks. It retries them, and then fails the job if a task keeps failing.",
      "The shuffle still happens. Spark only merges the small partitions that come out of it.",
      "No rows are dropped. Partitions were merged, not removed."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#coalescing-post-shuffle-partitions",
    "from": [
      "support-interview:spk-10"
    ]
  },
  {
    "id": "spk-11",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "One task of 480 in a stage takes 31 minutes. The stage page shows this summary. What should you check next?",
    "x": "Metric | Min | 25th percentile | Median | 75th percentile | Max\nDuration | 48 s | 55 s | 1.0 min | 1.1 min | 31 min\nShuffle read size | 118 MB | 121 MB | 124 MB | 127 MB | 130 MB",
    "o": [
      "The host that ran the slow task, because it handled a normal amount of data",
      "The join key, because one task got most of the rows",
      "The number of shuffle partitions, because every task has too much data",
      "The driver's memory, because it schedules the tasks too slowly"
    ],
    "a": [
      0
    ],
    "e": "First compare time with data. If the slow task also read far more data than the others, it is skew. If it read the same amount, look at where it ran: a node with a failing or busy disk, long garbage collection, or slow fetches. The Executors tab and the task's host tell you whether other slow tasks ran on the same machine.",
    "w": [
      "",
      "That is skew, and it would show in the shuffle read row. Here the largest value is close to the median.",
      "The other tasks finish in about a minute, so the size per task is fine.",
      "Slow scheduling would delay many tasks. It would not make one task run for 31 minutes."
    ],
    "s": "https://spark.apache.org/docs/latest/web-ui.html#stage-detail",
    "from": [
      "support-interview:spk-11"
    ]
  },
  {
    "id": "spk-12",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "With adaptive query execution off, a join has one task that runs far longer than the rest, because one customer id holds 40% of the rows. The team raises `spark.sql.shuffle.partitions` from 200 to 2,000. The slow task is just as slow. Why?",
    "o": [
      "All rows with the same key still go to the same partition",
      "The new value applies only to the next cluster, not to this session",
      "2,000 is above the highest value that Spark accepts",
      "The slow task is reading its input, so shuffle settings do not matter"
    ],
    "a": [
      0
    ],
    "e": "A shuffle sends each row to a partition by the hash of its key. More partitions spread out the other keys, but one hot key still lands in one place. Fixes that work: turn on adaptive query execution, which can split a skewed partition in a join; broadcast the other table if it is small; or add a random part to the key (salting) and copy the matching rows on the other side.",
    "w": [
      "",
      "It can be set per session, and it did change the partition count here.",
      "There is no such limit at 2,000.",
      "The problem is after the shuffle, where one key's rows meet."
    ],
    "s": "https://aws.amazon.com/blogs/big-data/detect-and-handle-data-skew-on-aws-glue/",
    "from": [
      "support-interview:spk-12"
    ]
  },
  {
    "id": "spk-13",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "To stop broadcast timeouts, a customer sets `spark.sql.autoBroadcastJoinThreshold` to `-1`. The plan still shows a `BroadcastHashJoin` for the same join. What do you look for in their code?",
    "o": [
      "A `BROADCAST` hint, which applies whatever the threshold is",
      "A `cache()` call, which forces every later join to broadcast",
      "A `repartition()` call, which resets the threshold to 10 MB",
      "A `collect()` call, which sends the table to every executor"
    ],
    "a": [
      0
    ],
    "e": "Setting the threshold to -1 turns off automatic broadcasting only. A hint such as `broadcast(df)` in the code, or `/*+ BROADCAST(t) */` in SQL, asks for a broadcast even when the table is above the threshold. If a table has grown since someone added the hint, remove the hint.",
    "w": [
      "",
      "Caching stores the data. It does not choose how a join runs.",
      "`repartition` changes partitions. It does not change settings.",
      "`collect` brings rows back to the driver. It is not a join method."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-hints.html#join-hints-types",
    "from": [
      "support-interview:spk-13"
    ]
  },
  {
    "id": "spk-14",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Two tables of 600 GB and 450 GB are joined on `order_id`. Neither is bucketed. Which join method would you expect, and what does it cost?",
    "o": [
      "Sort merge join: both tables are shuffled by key and sorted",
      "Broadcast hash join: the smaller table is copied to every executor",
      "Sort merge join: only the smaller table is shuffled",
      "Broadcast hash join: both tables stay where they are"
    ],
    "a": [
      0
    ],
    "e": "For two large tables, Spark normally uses a sort merge join. It shuffles both sides so that equal keys meet, sorts them, and then walks through them together. To make it cheaper: filter rows and drop columns before the join, or use tables that are already bucketed on the join key.",
    "w": [
      "",
      "450 GB is far too big to copy to each executor. Broadcasting suits small tables. The automatic limit is 10 MB.",
      "Matching keys must meet in the same partition, so both sides are shuffled.",
      "A broadcast join copies one whole table over the network, and it does not fit here."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/optimize-shuffles.html",
    "from": [
      "support-interview:spk-14"
    ]
  },
  {
    "id": "spk-15",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An RDD that is larger than the total cache memory is stored with `rdd.cache()`. What happens to the partitions that do not fit?",
    "o": [
      "They are not cached, and Spark computes them again each time they are needed",
      "They are written to local disk and read from there each time",
      "They cause an out of memory error on the executor, and the job stops",
      "They are sent to the driver, which keeps them for the executors"
    ],
    "a": [
      0
    ],
    "e": "The default depends on the type. `RDD.cache()` means memory only, so whatever does not fit is computed again. `DataFrame.cache()` uses memory and disk, so whatever does not fit goes to local disk. In the UI, the first shows as repeated work, and the second shows as disk use in the Storage tab.",
    "w": [
      "",
      "That is `MEMORY_AND_DISK`. The default for an RDD is memory only.",
      "A cache that is too small does not fail the job. The extra partitions are only left out.",
      "The driver does not store cached partitions for executors."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-persistence",
    "from": [
      "support-interview:spk-15"
    ]
  },
  {
    "id": "spk-16",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer calls `df.cache()` in a notebook and opens the Storage tab right away. It is empty. What is the reason?",
    "o": [
      "Caching is lazy. The data is stored when an action first computes it.",
      "The Storage tab lists only RDDs. DataFrames are in the SQL tab.",
      "Caching a DataFrame needs `CACHE TABLE`. `df.cache()` does nothing.",
      "The Storage tab is filled only after the application has ended."
    ],
    "a": [
      0
    ],
    "e": "`cache()` marks the DataFrame to be kept. Nothing is stored until an action such as `count()` runs. The SQL command `CACHE TABLE` is different: it stores the table at once, unless you add `LAZY`.",
    "w": [
      "",
      "Cached DataFrames are listed in the Storage tab too.",
      "`df.cache()` works. It waits for an action.",
      "It shows live data while the application runs."
    ],
    "s": "https://spark.apache.org/docs/latest/web-ui.html#storage-tab",
    "from": [
      "support-interview:spk-16"
    ]
  },
  {
    "id": "spk-17",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A PySpark job with heavy pandas code in its UDFs fails with \"Container killed by YARN for exceeding memory limits\". The Executors tab shows that the JVM heap is mostly free. Which setting should you raise first?",
    "o": [
      "`spark.executor.memoryOverhead`, the space outside the JVM heap",
      "`spark.memory.fraction`, the share of the heap for execution and cache",
      "`spark.executor.cores`, the number of tasks that run at once",
      "`spark.driver.memory`, the heap of the driver process"
    ],
    "a": [
      0
    ],
    "e": "YARN limits the whole container: the heap plus everything outside it. Python workers run outside the JVM heap and use the overhead part unless `spark.executor.pyspark.memory` is set. In open source Spark the default overhead is 10% of executor memory, with a minimum of 384 MiB. Amazon EMR sets a larger share. AWS suggests this order: raise the overhead, use fewer cores per executor, use more partitions, then raise executor memory.",
    "w": [
      "",
      "This only divides the heap in a new way. The heap is not what is full.",
      "More tasks at once means more Python workers in the same container, which makes it worse.",
      "The containers that were killed are executors, not the driver."
    ],
    "s": "https://spark.apache.org/docs/latest/configuration.html#application-properties",
    "from": [
      "support-interview:spk-17"
    ]
  },
  {
    "id": "spk-18",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "On open source Spark with YARN, an executor has `spark.executor.memory=2g`, and the overhead setting is left at its default. About how much memory does Spark request for that container?",
    "o": [
      "About 2.4 GiB: the 2 GiB heap plus the minimum overhead of 384 MiB",
      "Exactly 2 GiB, because the overhead is taken from inside the heap",
      "About 2.2 GiB: the 2 GiB heap plus 10% overhead",
      "About 1.2 GiB, because Spark uses only 60% of the heap"
    ],
    "a": [
      0
    ],
    "e": "The container holds executor memory plus overhead. The overhead is the larger of 10% of executor memory and 384 MiB. So small executors pay a larger share: 2 GiB asks for about 2.4 GiB, while 20 GiB asks for 22 GiB. Amazon EMR uses 18.75% instead of 10%. YARN may round the request up to its own step size.",
    "w": [
      "",
      "The overhead is added on top of the heap.",
      "10% of 2 GiB is about 205 MiB, which is below the minimum of 384 MiB. The minimum is used.",
      "The 60% figure divides memory inside the heap. The full heap is still requested."
    ],
    "s": "https://spark.apache.org/docs/latest/configuration.html#application-properties",
    "from": [
      "support-interview:spk-18"
    ]
  },
  {
    "id": "spk-19",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An application has filled Spark's shared memory region with cached data. Then a large join needs memory for sorting. What happens?",
    "o": [
      "Spark removes some cached blocks to make room, down to a protected amount",
      "The join waits until the application calls `unpersist()`",
      "The join fails at once, because the cache has priority",
      "The cache and the join each keep a fixed half that cannot change"
    ],
    "a": [
      0
    ],
    "e": "Execution memory (shuffles, joins, sorts and aggregations) and storage memory (the cache) share one region. Execution can push out cached blocks until storage is down to a protected level. Storage cannot push out execution. So a large cache can quietly shrink during a heavy join, and later steps then compute that data again or read it from disk.",
    "w": [
      "",
      "Spark frees the memory itself. No call is needed.",
      "It is the other way around. Execution can take memory from the cache.",
      "The region is shared. Each side can use space that the other does not need."
    ],
    "s": "https://spark.apache.org/docs/latest/tuning.html#memory-management-overview",
    "from": [
      "support-interview:spk-19"
    ]
  },
  {
    "id": "spk-20",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job stops with \"Total size of serialized results of 4800 tasks (1025.3 MiB) is bigger than spark.driver.maxResultSize\". What is the best first step?",
    "o": [
      "Find the action that returns so much data, and write that result to storage instead",
      "Raise `spark.executor.memory`, because the tasks ran out of room",
      "Raise `spark.sql.shuffle.partitions`, so that each result is smaller",
      "Cache the DataFrame, so that the results stay on the executors"
    ],
    "a": [
      0
    ],
    "e": "`spark.driver.maxResultSize` is 1 GB by default. It protects the driver from results that would use up its memory. Look for `collect()` or `toPandas()` on a large DataFrame. Write the result to S3 or HDFS, aggregate first, or use `take(n)`. Raise the limit only if the driver has the memory for it.",
    "w": [
      "",
      "The tasks finished. The limit is on what they send back to the driver.",
      "The limit is on the total size. More tasks do not make the total smaller.",
      "Caching does not stop the action from returning the rows to the driver."
    ],
    "s": "https://spark.apache.org/docs/latest/configuration.html#application-properties",
    "from": [
      "support-interview:spk-20"
    ]
  },
  {
    "id": "spk-21",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job reads one 40 GB CSV file that is compressed with gzip. The first stage has a single task, although 100 cores are free. What is the cause, and what is the lasting fix?",
    "o": [
      "Gzip files cannot be split. Store the data as Parquet or as many smaller files.",
      "The file is over the 128 MB limit. Raise `spark.sql.files.maxPartitionBytes`.",
      "Spark reads all CSV files with one task. Set `inferSchema` to false.",
      "The executors are too small. Raise `spark.executor.memory` to 40 GB."
    ],
    "a": [
      0
    ],
    "e": "To read part of a file, Spark must be able to start in the middle of it. A plain gzip file has to be read from the beginning, so one task reads all 40 GB. Parquet files stay splittable even when the blocks inside them are compressed. As a quick fix, `repartition` after the read spreads out the later steps, but the read itself still uses one task.",
    "w": [
      "",
      "That value is the target size of a split, not a limit on files. It cannot split a gzip file.",
      "Plain CSV can be split. `inferSchema` adds an extra pass, but it is not the reason for one task.",
      "Memory does not change the number of tasks."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html",
    "from": [
      "support-interview:spk-21"
    ]
  },
  {
    "id": "spk-22",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Spark job runs on YARN without the external shuffle service. A stage fails with `FetchFailedException: Failed to connect to ip-10-0-3-41`. One minute earlier, the driver log says that the executor on that host was \"killed by YARN for exceeding memory limits\". What is the root cause?",
    "o": [
      "An executor with shuffle files used too much memory",
      "The security group blocks shuffle traffic between the executors",
      "The S3 bucket with the input data is throttling requests",
      "The driver ran out of memory and closed its connections"
    ],
    "a": [
      0
    ],
    "e": "Without the external shuffle service, tasks fetch shuffle data from the executors that wrote it. If one of them is gone, the fetch fails, and Spark must run the earlier stage again for the missing data. So a fetch failure is often a symptom. Look back in the log for why the executor or node was lost: memory, a full disk, or a reclaimed Spot instance. With the external shuffle service, which EMR sets up by default, the files outlive the executor, so suspect the whole node.",
    "w": [
      "",
      "The log shows that the executor on that host was killed one minute earlier, which explains the failed connection.",
      "A fetch failure is about shuffle data from another executor, not about input files in S3.",
      "The application is still running and logging. It is an executor that was killed."
    ],
    "s": "https://spark.apache.org/docs/latest/api/java/org/apache/spark/FetchFailed.html",
    "from": [
      "support-interview:spk-22"
    ]
  },
  {
    "id": "spk-23",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Spark job on EMR reads and writes only S3. During a large join it fails with \"No space left on device\". Which space is full?",
    "o": [
      "The nodes' local disks, which hold shuffle files",
      "The output bucket in S3, which has reached its storage quota",
      "The NameNode's memory, which holds the list of S3 objects",
      "The driver's heap, which holds the rows of the join"
    ],
    "a": [
      0
    ],
    "e": "A shuffle writes its data to the local disks of the core and task nodes, even if the input and output are in S3. Memory that overflows (spill) goes there too. Fixes: add EBS storage or larger nodes, use more partitions, fix skew that fills one node, and shuffle less data by filtering early.",
    "w": [
      "",
      "S3 has no fixed bucket size that fills up like this.",
      "The NameNode tracks HDFS files, not S3 objects, and this is a disk error.",
      "A full heap gives an `OutOfMemoryError`, not a disk error."
    ],
    "s": "https://repost.aws/knowledge-center/no-space-left-on-device-emr-spark",
    "from": [
      "support-interview:spk-23"
    ]
  },
  {
    "id": "spk-24",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "On the stage page, every task shows about 6 GB of \"Spill (memory)\" and 1 GB of \"Spill (disk)\". What do the two numbers mean?",
    "o": [
      "The same data measured twice: its size in memory, and its smaller size on disk",
      "Two separate amounts: 6 GB stayed in memory, and 1 GB went to disk",
      "6 GB was cached by the user, and 1 GB of it was removed later",
      "6 GB is the limit for a task, and 1 GB is the amount above it"
    ],
    "a": [
      0
    ],
    "e": "Spilled data is written to disk in a compact, serialized form, so the disk number is usually smaller. Spill on every task means that the partitions are too large for the memory each task gets. Use more partitions, or fewer cores per executor. Spill on only one task suggests skew.",
    "w": [
      "",
      "Both numbers describe the data that was spilled. Do not add them together.",
      "Spill comes from shuffles, sorts and joins. The user's cache is on the Storage tab.",
      "Neither number is a limit."
    ],
    "s": "https://spark.apache.org/docs/latest/web-ui.html#stage-detail",
    "from": [
      "support-interview:spk-24"
    ]
  },
  {
    "id": "spk-25",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer wants to look at a job that failed last night. They open port 4040 on the driver host, and nothing answers. What do you tell them?",
    "o": [
      "That page ends with the application. Use the history server, which reads the event logs.",
      "The driver host has a firewall problem. Open port 4040 in the security group.",
      "The page needs a running job. Submit the same job again, and then open it.",
      "The details of a failed job are never kept. Read only the output files."
    ],
    "a": [
      0
    ],
    "e": "The live Spark UI is served by the driver, usually on port 4040, so it goes away when the application ends. The history server rebuilds the same pages from event logs. In open source Spark, event logging is off by default. Amazon EMR also has a persistent history server outside the cluster that keeps logs for 30 days after the application ends.",
    "w": [
      "",
      "The page would not be there even with the port open, because the driver process has ended.",
      "A new run shows the new application, not last night's failure.",
      "They are kept if event logging was on."
    ],
    "s": "https://spark.apache.org/docs/latest/monitoring.html#viewing-after-the-fact",
    "from": [
      "support-interview:spk-25"
    ]
  },
  {
    "id": "spk-26",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job ends with \"Job aborted due to stage failure: Task 17 in stage 4.0 failed 4 times\". Where is the real cause?",
    "o": [
      "In the \"most recent failure\" text that follows, and in that executor's `stderr` log",
      "In the number 4: raise `spark.task.maxFailures` until the job succeeds",
      "In stage 3, because a stage fails only when the one before it was wrong",
      "In the driver's garbage collection, because the driver counts the failures"
    ],
    "a": [
      0
    ],
    "e": "Spark gives each task 4 attempts by default. When one task has used them all, the job stops with this message. The message only says that a task kept failing. The reason, such as out of memory, a bad record or a missing file, is in the text after \"most recent failure\" and in the log of the executor that ran it. If the same task number fails on different hosts, suspect its data.",
    "w": [
      "",
      "Four attempts is the default. More attempts repeat the same error if the cause is still there.",
      "Stage 4 failed because one of its own tasks failed again and again.",
      "The driver only reports the count. The error happened in the task."
    ],
    "s": "https://repost.aws/knowledge-center/stage-failures-spark-emr",
    "from": [
      "support-interview:spk-26"
    ]
  },
  {
    "id": "spk-27",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "One task in a stage has 50 times more data than the others. The team turns on `spark.speculation` to speed it up. What happens?",
    "o": [
      "Little changes, because the second copy must process the same large partition",
      "The task is split in two, and each copy processes half of the data",
      "The task moves to the driver, which has more memory",
      "The task is stopped, and its partition is left out of the result"
    ],
    "a": [
      0
    ],
    "e": "Speculation starts another copy of a task that is much slower than the median, and it takes the result of whichever copy finishes first. That helps when the machine is slow. With skew, both copies have the same work to do. Match the fix to the cause: speculation for a slow node, and skew handling for a large partition.",
    "w": [
      "",
      "Speculation starts a full second copy. It does not split the data.",
      "Tasks run on executors, not on the driver.",
      "Spark does not leave data out of a result."
    ],
    "s": "https://spark.apache.org/docs/latest/configuration.html#scheduling",
    "from": [
      "support-interview:spk-27"
    ]
  },
  {
    "id": "spk-28",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Dynamic allocation is on, but a notebook that has been idle for hours still holds 60 executors. The user cached several large DataFrames in the morning. Why are the executors not released?",
    "o": [
      "By default, executors that hold cached data are not removed when idle",
      "Dynamic allocation can only add executors, never remove them",
      "Executors are released only when the driver runs out of memory",
      "Idle executors are kept until the next shuffle has finished"
    ],
    "a": [
      0
    ],
    "e": "An idle executor without cached data is released after 60 seconds by default. For executors with cached data, `spark.dynamicAllocation.cachedExecutorIdleTimeout` applies, and its default is infinity. Call `unpersist()` when the data is no longer needed, set that timeout, or stop the notebook session.",
    "w": [
      "",
      "It removes idle executors too, after 60 seconds by default.",
      "The driver's memory plays no part in this.",
      "There is no such rule. Here it is the cached data that keeps them."
    ],
    "s": "https://spark.apache.org/docs/latest/job-scheduling.html#resource-allocation-policy",
    "from": [
      "support-interview:spk-28"
    ]
  },
  {
    "id": "spk-29",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Parquet table is stored in folders by `day`. A query selects 3 of its 200 columns, with `WHERE day = '2026-12-01' AND amount > 900`. How does Spark avoid reading data it does not need?",
    "o": [
      "The `day` filter skips whole folders, and the `amount` filter can skip blocks inside files",
      "Both filters skip whole folders, because every filter works on folders",
      "Neither filter skips anything, because Parquet must be read in full",
      "The `amount` filter skips folders, and the `day` filter skips blocks inside files"
    ],
    "a": [
      0
    ],
    "e": "Three things save reading here. Partition pruning skips the folders of other days before any file is opened. Predicate pushdown uses the min and max values inside each file to skip blocks that cannot hold `amount > 900`. Column pruning reads only the 3 columns, plus `amount` if it is not one of them. If a query on a partitioned table is slow, check first that it filters on the partition column.",
    "w": [
      "",
      "Only columns that make up the folder names can do that. `amount` is inside the files.",
      "Parquet stores min and max values for each block, so blocks that cannot match are skipped.",
      "It is the other way around. The table is stored in folders by `day`."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/reduce-data-scan.html",
    "from": [
      "support-interview:spk-29"
    ]
  },
  {
    "id": "spk-30",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job runs `df.repartition(200).write.partitionBy(\"day\").parquet(path)` on 30 days of data and creates almost 6,000 small files. Why?",
    "o": [
      "Each of the 200 tasks writes its own file for every day it holds",
      "Parquet limits each file to 1 MB, so the data was cut into pieces",
      "`partitionBy` writes one file per row group and never combines them",
      "Failed tasks left partial files behind, and Spark kept all of them"
    ],
    "a": [
      0
    ],
    "e": "`repartition(200)` spreads rows at random, so each task holds rows for all 30 days. Each task then writes one file per day: 200 x 30 = 6,000. With `df.repartition(\"day\")`, the rows of one day are together before the write, which gives far fewer files. The catch is that a very large day then becomes one large task. The two names are easy to mix up: `partitionBy` makes folders on disk, and `repartition` changes partitions in memory.",
    "w": [
      "",
      "Parquet has no such limit.",
      "The number of files comes from tasks and days here, not from row groups.",
      "Normal retries do not explain a number so close to 200 times 30."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html",
    "from": [
      "support-interview:spk-30"
    ]
  },
  {
    "id": "spk-31",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "To get a single output file, a job calls `coalesce(1)` just before the write. The heavy transformations before it now run on one core as well. Why?",
    "o": [
      "`coalesce` does not shuffle, so the steps before it also run in that single task",
      "`coalesce` collects all rows to the driver, which has one core",
      "`coalesce` lowers the number of executors to 1 for the rest of the job",
      "`coalesce` turns off lazy evaluation, so each step runs one by one"
    ],
    "a": [
      0
    ],
    "e": "DataFrame `coalesce` merges partitions without a shuffle. With no shuffle there is no stage boundary, so all steps since the last shuffle are squeezed into the same single task. `repartition(1)` adds a shuffle: the heavy steps still run in parallel, and only the final write uses one task.",
    "w": [
      "",
      "The rows stay on an executor. `collect` is the call that uses the driver.",
      "It changes the number of partitions. The executors are still there, but idle.",
      "Lazy evaluation is not affected."
    ],
    "s": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.coalesce.html",
    "from": [
      "support-interview:spk-31"
    ]
  },
  {
    "id": "spk-32",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A job counts bad records with an accumulator inside `rdd.map()`. After some executors are lost and tasks run again, the count is higher than the real number. Why?",
    "o": [
      "Updates made inside a transformation can be applied again when a task reruns",
      "Accumulators are only estimates, and they get less exact with more data",
      "Each executor adds its total to the driver's value every time it reports",
      "The driver read the value too early, before all tasks had finished"
    ],
    "a": [
      0
    ],
    "e": "Spark promises that an update is counted once per task only when it is made inside an action, such as `foreach`. In a transformation such as `map`, a rerun of the task or stage can add it again. Use accumulators in `map` for rough debugging only. For a number you report, count the rows with a query.",
    "w": [
      "",
      "They are exact if you update them inside an action.",
      "Spark does not add an executor's whole total again with each report.",
      "Reading too early would give a number that is too low."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#accumulators",
    "from": [
      "support-interview:spk-32"
    ]
  },
  {
    "id": "spk-33",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job moves from Glue 5.0 (Spark 3.5) to Glue 6.0 (Spark 4.1). A cast of the text `n/a` to an integer used to give null. Now it stops the job with an error. What changed?",
    "o": [
      "ANSI mode is on by default since Spark 4.0, so invalid casts raise an error",
      "Spark 4 reads all text columns as binary, so no cast works any more",
      "Glue 6.0 checks the Data Catalog and rejects tables that contain nulls",
      "Adaptive query execution is on by default since 4.0 and reorders casts"
    ],
    "a": [
      0
    ],
    "e": "With ANSI mode on, Spark follows the SQL standard more strictly. Overflow and invalid casts raise errors instead of returning null without a warning. The best fix is to clean the data, or to use `try_cast`, which returns null for bad values. Setting `spark.sql.ansi.enabled` to `false` brings back the old behavior. Glue 6.0 came out in August 2026.",
    "w": [
      "",
      "Text columns are still read as text, and valid casts still work.",
      "Null values are allowed. The error comes from the cast.",
      "It has been on since Spark 3.2.0, and it does not decide how casts behave."
    ],
    "s": "https://spark.apache.org/docs/latest/sql-migration-guide.html#upgrading-from-spark-sql-35-to-40",
    "from": [
      "support-interview:spk-33"
    ]
  },
  {
    "id": "spk-34",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Structured Streaming job counts events per customer per hour, for millions of customers. Its memory use grows every day until it fails. The input rate is steady. What is the most likely gap in the code?",
    "o": [
      "There is no watermark, so Spark keeps the counts of old hours forever",
      "There is no checkpoint, so Spark keeps all input events in memory",
      "There is no trigger, so Spark never starts to process the events",
      "There is no partition column, so Spark writes every event twice"
    ],
    "a": [
      0
    ],
    "e": "To update a count for a past hour, Spark must keep it as state. A watermark says how late data may arrive, which lets Spark drop windows that are older than that. It cleans up only in Append or Update mode. Complete mode keeps all state.",
    "w": [
      "",
      "A checkpoint is for restarts. It does not decide when old state is dropped.",
      "Without a trigger, the next small batch starts as soon as the last one ends.",
      "A partition column affects the output layout, not the state in memory."
    ],
    "s": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#conditions-for-watermarking-to-clean-aggregation-state",
    "from": [
      "support-interview:spk-34"
    ]
  },
  {
    "id": "spk-35",
    "t": "spark",
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "An executor has a 4 GiB heap and default memory settings. About how large is the memory region that execution and the cache share?",
    "o": [
      "About 2.2 GiB: 60% of the heap after 300 MiB is set aside",
      "About 4 GiB: the whole heap is shared",
      "About 2.4 GiB: 60% of the whole heap",
      "About 1.1 GiB: half of the heap after 300 MiB is set aside, then 60%"
    ],
    "a": [
      0
    ],
    "e": "`spark.memory.fraction` is 0.6 and applies to the heap minus 300 MiB: (4096 - 300) x 0.6 is about 2,278 MiB. Half of that, about 1,139 MiB, is the part of the cache that execution cannot push out. You rarely need this sum. It is more useful to know that execution and the cache share memory.",
    "w": [
      "",
      "300 MiB is set aside, and 40% of the rest is kept for user data and Spark's own records.",
      "Close, but the 300 MiB is taken off before the 60% is worked out.",
      "That is about the part of the cache that is protected, not the whole shared region."
    ],
    "s": "https://spark.apache.org/docs/latest/tuning.html#memory-management-overview",
    "from": [
      "support-interview:spk-35"
    ]
  }
]);
