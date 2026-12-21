// Term cards, primary topic Spark. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "spark-lineage",
    "term": "Lineage",
    "topic": "spark",
    "match": [
      "lineage"
    ],
    "short": "The recorded chain of steps that built a dataset, which Spark can run again to rebuild a lost part.",
    "more": "Spark protects data in memory by remembering how it was made, not by keeping copies. Only storage levels with `_2` in the name keep a second copy.",
    "ex": "An executor with cached partitions is lost. Spark runs the steps for those partitions again, and the job goes on.",
    "vs": "HDFS replication keeps extra copies of each block. Lineage keeps the recipe.",
    "test": "Lost executor: Spark computes the lost partitions again. A checkpoint cuts the lineage and relies on saved files instead.",
    "see": [
      "spark-cache",
      "spark-executor",
      "hdfs-replication-factor"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-lineage"
    ]
  },
  {
    "id": "spark-deploy-mode",
    "term": "Deploy mode",
    "topic": "spark",
    "match": [
      "deploy mode",
      "client mode",
      "cluster mode"
    ],
    "short": "The setting that decides where the Spark driver runs: with the person who submits the job, or inside the cluster.",
    "more": "`client` is the default: the driver runs in the `spark-submit` process. In `cluster` mode on YARN, it runs inside the application master.",
    "ex": "A laptop goes to sleep and the application fails, because it was submitted in client mode.",
    "vs": "The master setting, such as `yarn`, chooses the cluster manager. Deploy mode only places the driver.",
    "test": "In client mode, `spark.driver.memory` cannot be set from the code, because the driver is already running. Use `--driver-memory`.",
    "see": [
      "spark-driver",
      "yarn-applicationmaster",
      "yarn"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-deploy-mode"
    ]
  },
  {
    "id": "spark-sort-merge-join",
    "term": "Sort merge join",
    "topic": "spark",
    "match": [
      "sort merge join",
      "sort-merge join",
      "SortMergeJoin"
    ],
    "short": "A join that shuffles both tables by key, sorts them, and walks through them together. It is the usual choice for two large tables.",
    "more": "In a plan it shows as `SortMergeJoin`, with an `Exchange` and a `Sort` below it for each table.",
    "ex": "A 600 GB table joined to a 450 GB table: both are shuffled, so the join uses a lot of network and local disk.",
    "vs": "A broadcast join copies one small table to every executor and does not shuffle the large one.",
    "test": "See `SortMergeJoin` with one small table? Check whether a broadcast fits: the automatic limit is 10 MB.",
    "see": [
      "spark-broadcast-join",
      "spark-shuffle",
      "spark-data-skew"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-sort-merge-join"
    ]
  },
  {
    "id": "spark-memory-overhead",
    "term": "Memory overhead",
    "topic": "spark",
    "match": [
      "memory overhead",
      "memoryOverhead",
      "spark.executor.memoryOverhead"
    ],
    "short": "Memory in an executor's container that is outside the JVM heap, for example for Python workers.",
    "more": "The default in open source Spark is 10% of executor memory, with a minimum of 384 MiB. Amazon EMR uses 18.75%. YARN limits heap and overhead together.",
    "ex": "A PySpark job with heavy Python functions is killed by YARN while its heap is half empty. The overhead was full.",
    "vs": "The heap (`spark.executor.memory`) holds Spark's data, the cache and your own JVM objects.",
    "test": "\"Killed by YARN for exceeding memory limits\": raise the overhead first, then use fewer cores per executor, then more partitions.",
    "see": [
      "container-killed-by-yarn",
      "spark-executor",
      "yarn"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-memory-overhead"
    ]
  },
  {
    "id": "spark-spill",
    "term": "Spill",
    "topic": "spark",
    "match": [
      "spill",
      "spills",
      "spill to disk"
    ],
    "short": "Writing part of a task's working data to local disk because it does not fit in memory.",
    "more": "The stage page shows two numbers for the same data: its size in memory, and its smaller size on disk.",
    "ex": "Every task in a stage spills 6 GB. More partitions give each task less data, and the spill ends.",
    "vs": "The cache is data you chose to keep. Spill comes from shuffles, sorts and joins.",
    "test": "Spill on all tasks: partitions are too large. Spill on one task: skew.",
    "see": [
      "spark-shuffle",
      "spark-shuffle-partitions",
      "spark-data-skew"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-spill"
    ]
  },
  {
    "id": "spark-ui",
    "term": "Spark UI",
    "topic": "spark",
    "match": [
      "Spark UI"
    ],
    "short": "The web pages that show an application's jobs, stages, tasks, executors, storage and SQL plans.",
    "more": "The driver serves it while the application runs, usually on port 4040.",
    "ex": "Open the slow stage and compare the median task with the slowest one, first by time and then by data read.",
    "vs": "The history server shows the same pages after the application has ended.",
    "test": "Start at the slow stage. Slowest task read far more data: skew. Same data: slow node. All tasks slow: too few partitions or too few cores.",
    "see": [
      "spark-history-server",
      "spark-stage",
      "spark-data-skew"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-ui"
    ]
  },
  {
    "id": "spark-history-server",
    "term": "Spark history server",
    "topic": "spark",
    "match": [
      "history server",
      "Spark history server"
    ],
    "short": "A server that rebuilds the Spark UI of finished applications from their event logs.",
    "more": "It needs `spark.eventLog.enabled`, which is off by default in open source Spark. Amazon EMR also offers a persistent one outside the cluster for 30 days.",
    "ex": "A job failed last night. Port 4040 is gone with the driver, so you open the history server.",
    "vs": "The live UI on port 4040 ends with the application.",
    "test": "Failed job, no UI: ask whether event logging was on.",
    "see": [
      "spark-ui",
      "spark-driver",
      "emr"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:spark-history-server"
    ]
  },
  {
    "id": "spark-salting",
    "term": "Salting",
    "topic": "spark",
    "match": [
      "salting",
      "salted key"
    ],
    "short": "Adding a random part to a busy key, so that its rows spread over several partitions.",
    "more": "In a join, the matching rows of the other table are copied once for each random value, so that the join still works.",
    "ex": "Customer 0 has 40% of the rows. The key becomes `0_1` to `0_10`, and up to ten tasks share the work.",
    "vs": "More shuffle partitions do not split one key. Salting does.",
    "test": "Try adaptive query execution and a broadcast join first. Salt when they do not solve the skew.",
    "see": [
      "spark-data-skew",
      "adaptive-query-execution",
      "hbase-hot-spotting"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:spark-salting"
    ]
  },
  {
    "id": "spark-dynamic-allocation",
    "term": "Dynamic allocation",
    "topic": "spark",
    "match": [
      "dynamic allocation"
    ],
    "short": "A feature that adds executors when tasks wait and removes them when they are idle.",
    "more": "It is off by default in open source Spark and on by default on Amazon EMR. An idle executor is removed after 60 seconds, but one with cached data is kept by default.",
    "ex": "A notebook holds 60 idle executors all day, because it cached tables in the morning.",
    "vs": "EMR managed scaling adds and removes nodes. Dynamic allocation adds and removes executors on them.",
    "test": "Executors not released: look for cached data, and call `unpersist()`.",
    "see": [
      "spark-executor",
      "spark-cache",
      "emr"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:spark-dynamic-allocation"
    ]
  },
  {
    "id": "spark-speculation",
    "term": "Speculative execution",
    "topic": "spark",
    "match": [
      "speculation",
      "speculative execution",
      "spark.speculation"
    ],
    "short": "Starting a second copy of a slow task and using whichever copy finishes first.",
    "more": "It is off by default.",
    "ex": "One node has a failing disk. Copies of its tasks on other nodes finish first.",
    "vs": "It does not fix skew, because the copy has the same large partition to process.",
    "test": "Slow node: speculation can help. Large partition: fix the skew.",
    "see": [
      "spark-data-skew",
      "spark-stage"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:spark-speculation"
    ]
  },
  {
    "id": "spark-fetch-failed",
    "term": "FetchFailedException",
    "topic": "spark",
    "match": [
      "FetchFailed",
      "FetchFailedException",
      "fetch failure"
    ],
    "short": "An error that says a task could not get shuffle data from another executor.",
    "more": "It is usually a symptom. The executor or node that held the data is gone, and Spark must run the earlier stage again. With the external shuffle service, shuffle files outlive the executor, so it points to the node.",
    "ex": "The log shows a fetch failure from host A. One minute earlier, host A was lost because its disk was full.",
    "vs": "An input error is about files in S3 or HDFS. This one is about data between executors.",
    "test": "Look back in the log for why the executor was lost: memory, a full disk, or a reclaimed Spot instance.",
    "see": [
      "spark-shuffle",
      "spark-memory-overhead",
      "spark-executor"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:spark-fetch-failed"
    ]
  },
  {
    "id": "predicate-pushdown",
    "term": "Predicate pushdown",
    "topic": "spark",
    "match": [
      "predicate pushdown",
      "partition pruning"
    ],
    "short": "Using a query's filter while reading, so that data that cannot match is skipped.",
    "more": "Parquet stores min and max values for each block, so whole blocks can be skipped. Partition pruning is the same idea for folders: folders of other days are never opened.",
    "ex": "`WHERE day = '2026-12-01' AND amount > 900`: the first filter skips folders, and the second skips blocks inside files.",
    "vs": "Column pruning skips columns. Predicate pushdown skips rows, in blocks.",
    "test": "Slow query on a partitioned table: check first that it filters on the partition column.",
    "see": [
      "parquet",
      "hive-table-partitioning"
    ],
    "topics": [
      "spark"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:predicate-pushdown"
    ]
  }
]);
