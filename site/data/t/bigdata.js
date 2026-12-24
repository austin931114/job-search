// Term cards, primary topic Big data. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "emr",
    "term": "Amazon EMR",
    "topic": "bigdata",
    "match": [
      "Amazon EMR",
      "EMR"
    ],
    "short": "An AWS service that runs open-source big data frameworks, such as Spark, Hive, and Hadoop, on a managed cluster of EC2 instances.",
    "more": "A cluster has a primary node, core nodes, and optional task nodes. Work runs as steps or from notebooks. Data that must last belongs in S3, because cluster storage ends with the cluster.",
    "ex": "A nightly cluster starts, runs a Spark step that turns raw S3 logs into Parquet, writes the result back to S3, and terminates.",
    "test": "Node roles decide the risk: losing the primary node ends the cluster, losing core nodes can lose HDFS data, and losing task nodes only interrupts running tasks.",
    "see": [
      "emr-node-types",
      "spark",
      "hdfs",
      "emr-step"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr"
    ]
  },
  {
    "id": "emr-node-types",
    "term": "Primary, core, and task nodes",
    "full": "Amazon EMR",
    "topic": "bigdata",
    "local": true,
    "match": [
      "primary node",
      "core node",
      "task node"
    ],
    "short": "The three roles of instances in an EMR cluster: the primary node manages the cluster, core nodes do the main work, and optional task nodes add processing power.",
    "more": "The primary node runs the YARN ResourceManager and the HDFS NameNode. Core nodes run tasks and the HDFS DataNode, so they store data. Task nodes store no HDFS data, so they suit Spot Instances.",
    "ex": "A big job needs more power for a few hours. Adding task nodes on Spot adds compute cheaply, and if AWS reclaims them, no stored data is lost.",
    "test": "Primary node lost: the cluster ends, unless it was launched with three primary nodes for high availability. Core nodes lost: HDFS data can be lost. Task nodes lost: only their running work restarts.",
    "see": [
      "emr",
      "hdfs",
      "emr-spot-instance",
      "yarn"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr-node-types"
    ]
  },
  {
    "id": "emr-spot-instance",
    "term": "Spot Instance",
    "full": "Amazon EC2, as used by EMR",
    "topic": "bigdata",
    "local": true,
    "match": [
      "Spot Instance",
      "Spot capacity",
      "Spot interruption"
    ],
    "short": "Spare EC2 capacity sold at a steep discount that AWS can take back when it needs the capacity.",
    "more": "On EMR, task nodes suit Spot because they hold no HDFS data. A primary node on Spot ends the whole cluster when it is reclaimed, and core nodes on Spot risk HDFS data loss.",
    "ex": "A cluster with its primary node on Spot terminates overnight. The cluster's state change reason shows that the primary instance was lost.",
    "test": "Unexpected EMR termination with Spot in use: check whether the primary node or the core nodes ran on Spot. Use On-Demand for them when data or completion matters.",
    "see": [
      "emr-node-types",
      "emr-auto-termination",
      "ec2"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr-spot-instance"
    ]
  },
  {
    "id": "hdfs",
    "term": "HDFS",
    "full": "Hadoop Distributed File System",
    "topic": "bigdata",
    "match": [
      "HDFS",
      "dfs.blocksize"
    ],
    "short": "Hadoop Distributed File System: a file system spread over a cluster's disks that stores files as large blocks, each copied to several nodes.",
    "more": "Files are split into large blocks (`dfs.blocksize`) spread over the DataNodes. On EMR, HDFS uses the core nodes' disks and is lost when the cluster terminates, so it suits temporary and intermediate data.",
    "ex": "A Spark job writes intermediate results to `hdfs:///tmp/stage1/` for speed and writes the final output to S3, because HDFS ends with the cluster.",
    "test": "Data that must survive the cluster belongs in S3. Removing core nodes, or running them on Spot, risks losing HDFS blocks.",
    "see": [
      "hdfs-namenode",
      "hdfs-replication-factor",
      "emrfs",
      "emr-node-types"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hdfs"
    ]
  },
  {
    "id": "hdfs-namenode",
    "term": "NameNode and DataNode",
    "full": "HDFS",
    "topic": "bigdata",
    "match": [
      "NameNode",
      "DataNode"
    ],
    "short": "The two HDFS roles: the NameNode keeps the metadata, meaning the directory tree and where each block is, and DataNodes store the blocks.",
    "more": "On EMR the NameNode runs on the primary node and a DataNode runs on each core node. Clients ask the NameNode where blocks are, then read them from the DataNodes.",
    "ex": "A core node fails. Its blocks still exist as copies on other DataNodes, and the NameNode schedules new copies to restore the replication factor.",
    "test": "Metadata lives on the NameNode; data lives on the DataNodes. Losing more DataNodes than a block has copies loses that block.",
    "see": [
      "hdfs",
      "hdfs-replication-factor",
      "emr-node-types"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hdfs-namenode"
    ]
  },
  {
    "id": "hdfs-replication-factor",
    "term": "Replication factor",
    "full": "HDFS",
    "topic": "bigdata",
    "local": true,
    "match": [
      "replication factor",
      "dfs.replication"
    ],
    "short": "The number of copies HDFS keeps of each block, set by `dfs.replication`.",
    "more": "Apache Hadoop's default is 3, but EMR lowers it on small clusters: one copy below four core nodes, two below ten. EMR does not scale core nodes below the replication factor.",
    "ex": "A cluster with three core nodes keeps one copy of each block. When one core node fails, every block it held is lost.",
    "vs": "Database replication copies data to another server for failover or reads. HDFS replication copies blocks within one cluster.",
    "test": "Small EMR clusters keep only one copy of HDFS data, so one node failure can lose data. Keep important data in S3, and use at least four core nodes for production HDFS.",
    "see": [
      "hdfs",
      "hdfs-namenode",
      "replication"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hdfs-replication-factor"
    ]
  },
  {
    "id": "emrfs",
    "term": "EMRFS and S3A",
    "full": "EMR connectors for Amazon S3",
    "topic": "bigdata",
    "match": [
      "EMRFS",
      "S3A"
    ],
    "short": "Connectors that let Hadoop and Spark on EMR read and write Amazon S3 like a file system, through `s3://` paths.",
    "more": "EMRFS was the EMR connector for `s3://` paths. From EMR 7.10.0 the open-source S3A connector handles them by default, and AWS Glue 6.0 has only S3A. Either way the data lives in S3 and outlives the cluster.",
    "ex": "`spark.read.parquet('s3://amzn-s3-demo-bucket/sales/')` reads straight from S3, so the cluster can terminate after the job and the data stays.",
    "vs": "HDFS stores data on the cluster's own disks: fast, but lost when the cluster ends.",
    "test": "Durable data on EMR: S3 through EMRFS or S3A. Temporary data: HDFS. Access errors on `s3://` paths usually come from the cluster's EC2 instance profile or the bucket policy.",
    "see": [
      "hdfs",
      "s3",
      "emr"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emrfs"
    ]
  },
  {
    "id": "hadoop",
    "term": "Apache Hadoop",
    "topic": "bigdata",
    "match": [
      "Apache Hadoop",
      "Hadoop"
    ],
    "short": "An open-source framework for storing and processing large data sets on a cluster: HDFS stores data, YARN manages resources, and MapReduce processes data.",
    "ex": "On an EMR cluster, a Spark job asks YARN for containers, reads input from S3 or HDFS, and writes its output back.",
    "test": "Hadoop is the platform: HDFS for storage, YARN for resources. Spark is a processing engine that usually runs on top of it.",
    "see": [
      "hdfs",
      "yarn",
      "spark"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hadoop"
    ]
  },
  {
    "id": "yarn",
    "term": "YARN",
    "full": "Yet Another Resource Negotiator",
    "topic": "bigdata",
    "match": [
      "YARN",
      "ResourceManager",
      "NodeManager",
      "YARN container"
    ],
    "short": "Hadoop's resource manager: it decides which application gets how much memory and CPU on which node, in units called containers.",
    "more": "The ResourceManager on the primary node allocates resources across the cluster. A NodeManager on each node launches containers and watches their resource use. Spark executors run inside YARN containers.",
    "ex": "A Spark job asks for 20 executors of 8 GB each. YARN grants only 12 because the cluster lacks free memory, so the job runs slower than expected.",
    "test": "A container killed for memory went over its YARN limit. Jobs that wait a long time to start mean YARN has no free resources.",
    "see": [
      "container-killed-by-yarn",
      "spark-executor",
      "hadoop"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:yarn"
    ]
  },
  {
    "id": "container-killed-by-yarn",
    "term": "Container killed by YARN",
    "full": "Spark on YARN error",
    "topic": "bigdata",
    "match": [
      "Container killed by YARN for exceeding memory limits",
      "Container killed by YARN"
    ],
    "short": "A Spark on YARN error: a container, usually an executor, used more memory than its limit, so YARN stopped it.",
    "more": "The limit covers the executor heap (`spark.executor.memory`) plus off-heap overhead (`spark.executor.memoryOverhead`). Large or skewed partitions are a common cause.",
    "ex": "The log shows `Container killed by YARN for exceeding memory limits. 5.5 GB of 5.5 GB physical memory used.` Raising `spark.executor.memoryOverhead`, or using more partitions, fixes it.",
    "test": "Fix with more executor memory or overhead, fewer cores per executor, or more and smaller partitions. HDFS replication and log settings have nothing to do with it.",
    "see": [
      "yarn",
      "spark-executor",
      "container-exit-137",
      "spark-partition"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:container-killed-by-yarn"
    ]
  },
  {
    "id": "container-exit-137",
    "term": "Exit code 137",
    "full": "killed container",
    "topic": "bigdata",
    "local": true,
    "match": [
      "Container killed on request",
      "Exit code is 137",
      "exit code 137"
    ],
    "short": "The exit status reported for a process that was killed outright with SIGKILL (128 + 9), rather than one that ended on its own.",
    "more": "For a Spark container it usually means memory: YARN, or the Linux OOM killer when the whole node runs short, killed a container that used more memory than it was given.",
    "ex": "Executors of a Spark job on EMR fail with `Container killed on request. Exit code is 137`. More executor memory overhead and more partitions let the job finish.",
    "vs": "Exit code 143 (128 + 15) is SIGTERM, a request to stop. An exception in the code fails a task with a stack trace instead.",
    "test": "Exit code 137 on a Spark container: think memory first. Give executors more memory or overhead, use fewer cores per executor, or use more partitions.",
    "see": [
      "container-killed-by-yarn",
      "spark-executor",
      "exit-status",
      "sigkill",
      "sigterm",
      "oom-killer"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:container-exit-137"
    ]
  },
  {
    "id": "spark",
    "term": "Apache Spark",
    "topic": "bigdata",
    "match": [
      "Apache Spark",
      "Spark"
    ],
    "short": "An open-source engine that processes large data sets in parallel across a cluster, keeping data in memory where it can.",
    "more": "A driver plans the work, and executors on the worker nodes run it as tasks, one task per partition. Spark runs on EMR and inside AWS Glue jobs.",
    "ex": "A Spark job reads a day of JSON logs from S3, keeps the errors, counts them per service, and writes Parquet. Each step runs on many executors at once.",
    "test": "Spark failures usually come down to memory: the driver (collecting too much, too many files) or executors (partitions too big, skew). Read the driver log and the YARN container logs.",
    "see": [
      "spark-driver",
      "spark-executor",
      "spark-partition",
      "spark-transformation"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark"
    ]
  },
  {
    "id": "spark-driver",
    "term": "Driver",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "Spark driver",
      "driver",
      "SparkContext"
    ],
    "short": "The Spark process that runs the application's main program, turns the code into stages and tasks, and sends the tasks to executors.",
    "more": "It holds the `SparkContext` and receives any results that actions return. In a Glue job the driver also lists the input files, so millions of files can exhaust its memory.",
    "ex": "`df.collect()` on a 200 GB DataFrame sends every row to the driver, which runs out of memory while the executors are fine.",
    "test": "Driver out of memory: `collect()` on large data, a huge table broadcast, or too many small input files. Fix the code or the files before adding driver memory.",
    "see": [
      "spark-executor",
      "spark-action",
      "small-files-problem",
      "spark"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-driver"
    ]
  },
  {
    "id": "spark-executor",
    "term": "Executor",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "executor",
      "spark.executor.memory",
      "spark.executor.memoryOverhead",
      "memory overhead"
    ],
    "short": "A Spark worker process that runs tasks on a cluster node and keeps cached data, for one application.",
    "more": "Each executor runs several tasks at once, one per core. Its memory is `spark.executor.memory` for the heap plus `spark.executor.memoryOverhead` for off-heap use. On YARN, each executor runs in a container.",
    "ex": "An executor processing one huge skewed partition goes over its container limit, and YARN kills it. Spark retries the task elsewhere, and it fails the same way.",
    "test": "Executor memory errors, such as a container killed by YARN or exit code 137: give each task less data (more partitions, fix skew), or give each executor more memory or overhead, or fewer cores.",
    "see": [
      "spark-driver",
      "container-killed-by-yarn",
      "container-exit-137",
      "spark-partition",
      "yarn"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-executor"
    ]
  },
  {
    "id": "spark-transformation",
    "term": "Transformation",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "transformation"
    ],
    "short": "A Spark operation such as `map`, `filter`, or `join` that describes a new data set from an existing one. Spark records it and runs nothing yet.",
    "more": "Spark is lazy: it builds a plan from transformations and computes only when an action, such as `count` or a write, needs a result. Errors in a transformation therefore show up when the action runs.",
    "ex": "`df.filter(df.status == 500)` returns at once and reads nothing. Calling `.count()` on the result makes Spark read the files and run the filter, so a bad input file fails at that point.",
    "test": "A job that fails at the count or at the write can have its bug in any earlier transformation, because nothing ran until the action.",
    "see": [
      "spark-action",
      "spark-shuffle",
      "dataframe"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-transformation"
    ]
  },
  {
    "id": "spark-action",
    "term": "Action",
    "full": "Spark",
    "topic": "bigdata",
    "code": true,
    "local": true,
    "match": [
      "collect",
      "count",
      "take",
      "show",
      "saveAsTextFile"
    ],
    "short": "A Spark operation that runs the planned transformations and returns a result to the driver, such as `count` or `collect()`, or writes it out.",
    "more": "`collect()` brings every row to the driver, while `take(n)` and `show()` return only a few. By default Spark aborts a job when the collected results exceed `spark.driver.maxResultSize` (1g).",
    "ex": "`df.collect()` on a 200 GB DataFrame fails the application. `df.take(20)` shows a sample, and `df.write.parquet(path)` saves the full result without passing it through the driver.",
    "test": "`collect()` on large data is the classic driver out-of-memory cause. To look at data, use `take` or `show`. To keep it, write it to storage.",
    "see": [
      "spark-transformation",
      "spark-driver"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-action"
    ]
  },
  {
    "id": "spark-data-skew",
    "term": "Data skew",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "data skew",
      "skew",
      "skewed",
      "skewed partition",
      "skewed partitions",
      "skewed key",
      "skew join"
    ],
    "short": "Uneven data across partitions: a few key values hold a large share of the rows, so a few partitions are much bigger than the rest.",
    "more": "After a shuffle, all rows with the same key land in one partition. The stage then waits for that one long task, and the executor running it may run out of memory.",
    "ex": "199 tasks finish in a minute and one runs for an hour, because 40 percent of the orders share one `customer_id`.",
    "vs": "Too few executors slow every task evenly. Skew slows one task while the others finish fast.",
    "test": "One task far slower than the rest: skew. Salt the key, broadcast the small side of a join, or let adaptive query execution split the partition. More executors do not help.",
    "see": [
      "salting",
      "spark-broadcast-join",
      "adaptive-query-execution",
      "spark-shuffle",
      "spark-partition",
      "spark-stage"
    ],
    "topics": [
      "bigdata",
      "streaming"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:spark-data-skew",
      "data-ai-prep:data-skew"
    ],
    "also": [
      {
        "from": "data-ai-prep:data-skew",
        "term": "Data skew",
        "short": "Uneven data across partitions, usually because one key holds a large share of rows.",
        "more": "One task gets far more data than the rest, so the stage waits on it. Symptoms are a few tasks running far longer, with much higher shuffle read, and sometimes executor OOM. AQE skew join handling splits skewed partitions in sort-merge joins.",
        "ex": "199 tasks take seconds and one takes 40 minutes with 31 GB of shuffle read.",
        "vs": "Too few shuffle partitions makes all tasks big; skew makes one task big.",
        "test": "Diagnose from the task distribution, then pick a fix: AQE skew join or a broadcast join."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "spark-partition",
    "term": "Partition",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "partition"
    ],
    "short": "A chunk of a Spark data set that one task processes. The number of partitions sets how many tasks can run in parallel.",
    "more": "Too few partitions leave cores idle and give each task a lot of data, which can exceed executor memory. Too many tiny ones add overhead. In Hive and Athena, a partition is instead a folder of a table.",
    "ex": "A 100 GB data set in 50 partitions gives each task 2 GB, and executors run out of memory. Repartitioning to 800 gives each task about 125 MB, and the job succeeds.",
    "test": "One task much slower than the rest: one partition is much bigger (skew). Containers killed for memory: partitions too large. Many tiny output files: too many partitions at write time.",
    "see": [
      "spark-shuffle",
      "spark-coalesce",
      "spark-repartition",
      "hive-table-partitioning"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-partition"
    ]
  },
  {
    "id": "spark-coalesce",
    "term": "coalesce",
    "full": "Spark",
    "topic": "bigdata",
    "code": true,
    "local": true,
    "match": [
      "coalesce"
    ],
    "short": "A Spark call that lowers the number of partitions by merging existing ones, without a full shuffle.",
    "more": "Going from 1,000 to 100 partitions, each new partition takes over 10 old ones and no data is reshuffled. It cannot raise the count. A drastic coalesce, for example to 1, can push all the work onto one executor.",
    "ex": "`df.coalesce(100).write.parquet(path)` turns 2,000 small output files into 100 larger ones with little extra work.",
    "vs": "`repartition` always does a full shuffle. It can raise or lower the count and gives evenly sized partitions.",
    "test": "Fewer partitions, cheaply: `coalesce`. More partitions, or evenly sized ones: `repartition`.",
    "see": [
      "spark-repartition",
      "spark-partition",
      "spark-shuffle"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-coalesce"
    ]
  },
  {
    "id": "spark-repartition",
    "term": "repartition",
    "full": "Spark",
    "topic": "bigdata",
    "match": [
      "repartition"
    ],
    "short": "A Spark call that redistributes data into a chosen number of partitions, with a full shuffle.",
    "more": "It can raise or lower the partition count and produces evenly sized partitions, at the cost of moving all the data across the network.",
    "ex": "A job reads 10 large gzip files into 10 partitions and leaves most of a 200-core cluster idle. `df.repartition(400)` spreads the work over all cores.",
    "test": "Need more parallelism or even partitions: `repartition`. Just fewer partitions before a write: `coalesce`.",
    "see": [
      "spark-coalesce",
      "spark-partition",
      "spark-shuffle"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-repartition"
    ]
  },
  {
    "id": "spark-groupbykey",
    "term": "groupByKey",
    "full": "Spark",
    "topic": "bigdata",
    "match": [
      "groupByKey",
      "reduceByKey"
    ],
    "short": "A Spark operation that gathers all values for each key into one place, shuffling every value across the network.",
    "more": "For sums, counts, or averages per key, `reduceByKey` performs much better, because each partition combines its values first and only the partial results move.",
    "ex": "Counting clicks per user with `groupByKey` moves every click. `reduceByKey` moves one partial count per user from each partition.",
    "test": "`groupByKey` causes a shuffle and can run out of memory on a very common key. Prefer `reduceByKey` for aggregations.",
    "see": [
      "spark-shuffle",
      "spark-data-skew"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:spark-groupbykey"
    ]
  },
  {
    "id": "salting",
    "term": "Salting",
    "full": "Spark skew fix",
    "topic": "bigdata",
    "local": true,
    "match": [
      "salting"
    ],
    "short": "A fix for data skew: add a random number to a very common key so its rows spread over several partitions, then combine the partial results.",
    "ex": "Key `customer_42` holds half the rows. Adding a random suffix from 0 to 9 splits it into ten keys that aggregate in ten tasks, and a second step adds the ten results together.",
    "test": "Salting is a manual fix for skew. Try a broadcast join or AQE skew handling first when they apply.",
    "see": [
      "spark-data-skew",
      "spark-broadcast-join",
      "adaptive-query-execution"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:salting"
    ]
  },
  {
    "id": "speculative-execution",
    "term": "Speculative execution",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "speculative execution"
    ],
    "short": "A Spark setting that starts a second copy of a slow task on another executor and uses whichever copy finishes first.",
    "more": "It is off by default (`spark.speculation`). It helps when a node is slow, not when the task itself has too much data.",
    "ex": "One task is slow because its partition holds 40 percent of the data. A speculative copy processes the same data and is just as slow.",
    "test": "Speculation does not fix skew or memory errors. Fix the data distribution or the memory settings instead.",
    "see": [
      "spark-data-skew",
      "spark-executor"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:speculative-execution"
    ]
  },
  {
    "id": "dataframe",
    "term": "DataFrame",
    "full": "Spark",
    "topic": "bigdata",
    "local": true,
    "match": [
      "DataFrame"
    ],
    "short": "A Spark data set organized into named columns, like a table, which Spark SQL can optimize.",
    "ex": "`df = spark.read.parquet('s3://amzn-s3-demo-bucket/sales/')` defines a DataFrame. The rows are processed only when an action such as `df.count()` runs.",
    "test": "DataFrame operations are transformations until an action runs. `df.collect()` on a large DataFrame brings every row to the driver.",
    "see": [
      "spark-transformation",
      "spark-action"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:dataframe"
    ]
  },
  {
    "id": "hive",
    "term": "Apache Hive",
    "topic": "bigdata",
    "match": [
      "Apache Hive",
      "Hive"
    ],
    "short": "A data warehouse layer for Hadoop that runs SQL over files in HDFS or S3, using table definitions kept in a metastore.",
    "more": "Hive tables can be partitioned into folders by column value and bucketed into a fixed number of files. Athena and the Glue Data Catalog use the same table and partition model, and EMR can use the Glue Data Catalog as Hive's metastore.",
    "ex": "On EMR, `SELECT count(*) FROM logs WHERE dt='2026-12-14'` in Hive reads only the `dt=2026-12-14` folder of the table.",
    "test": "Hive partitions are folders by column value. Hive buckets are a fixed number of files by hash.",
    "see": [
      "hive-bucketing",
      "hive-table-partitioning",
      "hive-metastore",
      "emr"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive"
    ]
  },
  {
    "id": "hive-table-partitioning",
    "term": "Partitioning",
    "full": "Hive tables",
    "topic": "bigdata",
    "local": true,
    "match": [
      "partitioning"
    ],
    "short": "Splitting a Hive table into one directory per value of a column, such as `dt=2026-12-14`, so a query that filters on that column reads only the matching directories.",
    "more": "The partition value comes from the directory name. Partition by a column with few values that most queries filter on, such as a date; a column with millions of values makes millions of tiny directories.",
    "ex": "A `logs` table partitioned by `dt` holds a year of data. `WHERE dt = '2026-12-14'` reads one directory instead of 365.",
    "vs": "Bucketing hashes a column into a fixed number of files instead of one directory per value. A Spark partition is a chunk of data that one task processes.",
    "test": "Filters on a column with few values: partition by it. Joins or lookups on a column with many values: bucket by it.",
    "see": [
      "hive-bucketing",
      "hive",
      "hive-metastore",
      "spark-partition"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive-table-partitioning"
    ]
  },
  {
    "id": "hive-metastore",
    "term": "Hive metastore",
    "topic": "bigdata",
    "local": true,
    "match": [
      "Hive metastore",
      "metastore"
    ],
    "short": "The store of table definitions that Hive and Spark SQL read: column names and types, file formats, data locations, and partitions.",
    "more": "It describes the data but holds none of it. On EMR it is by default a MySQL database on the primary node, lost when the cluster ends; the AWS Glue Data Catalog or an RDS database keeps it outside.",
    "ex": "A team replaces an EMR cluster, and every Hive table is gone, although the files in S3 are still there. The old metastore lived on the old primary node.",
    "vs": "The HDFS NameNode tracks files and blocks. The metastore tracks tables and points to where their files are.",
    "test": "Tables missing after a cluster was replaced: the metastore lived on the old cluster. Keep it in the Glue Data Catalog or an external database.",
    "see": [
      "hive",
      "glue-data-catalog",
      "hdfs-namenode"
    ],
    "topics": [
      "bigdata",
      "hadoop",
      "analytics",
      "spark"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive-metastore"
    ]
  },
  {
    "id": "hive-bucketing",
    "term": "Bucketing",
    "full": "Hive",
    "topic": "bigdata",
    "local": true,
    "match": [
      "bucketing"
    ],
    "short": "Splitting a table's data into a fixed number of files by a hash of one column, declared with `CLUSTERED BY (col) INTO n BUCKETS`.",
    "more": "Rows with the same value always land in the same bucket. Bucketing allows efficient sampling and can speed up joins and lookups on that column. It suits columns with many distinct values, where partitioning would create too many folders.",
    "ex": "`CLUSTERED BY (user_id) INTO 256 BUCKETS` puts each user's rows in one of 256 files, so queries and joins on `user_id` can go to one bucket.",
    "test": "Partition by low-cardinality filter columns such as date. Bucket by high-cardinality join or lookup columns such as user ID.",
    "see": [
      "hive",
      "hive-table-partitioning",
      "cardinality"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive-bucketing"
    ]
  },
  {
    "id": "emr-step",
    "term": "EMR step",
    "full": "Amazon EMR",
    "topic": "bigdata",
    "local": true,
    "match": [
      "EMR step",
      "step log",
      "action on failure"
    ],
    "short": "A unit of work submitted to an EMR cluster, such as a Spark application or a Hive script, that runs in order with the cluster's other steps.",
    "more": "Step logs (`controller`, `stderr`, `stdout`, `syslog`) are on the primary node under `/mnt/var/log/hadoop/steps/`, and in the S3 log location when logging is on.",
    "ex": "A Spark step fails. Its `stderr` log shows the driver's error and stack trace. For an executor error, the YARN container logs in the S3 log folder show the cause.",
    "test": "Step failed: read the step's `stderr` first, then the YARN container logs. A cluster that ended right after one failed step probably had its failure action set to terminate the cluster.",
    "see": [
      "emr",
      "stdout-stderr",
      "yarn",
      "emr-auto-termination",
      "emr-termination-protection"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr-step"
    ]
  },
  {
    "id": "emr-auto-termination",
    "term": "Auto-termination",
    "full": "Amazon EMR",
    "topic": "bigdata",
    "local": true,
    "match": [
      "auto-termination"
    ],
    "short": "An EMR policy that terminates a cluster after it has been idle for a set time, so unused clusters stop costing money.",
    "more": "Idle means no running YARN applications, low HDFS use, and no notebook connections. The default idle timeout is one hour. New clusters created in the console have it turned on.",
    "ex": "A cluster used only to run shell scripts over SSH terminates after an hour while a script runs. Scripts do not count as activity; touching `/emr/metricscollector/isbusy` tells EMR the cluster is busy.",
    "test": "Cluster ended unexpectedly: check auto-termination, termination after the last step, a step set to terminate the cluster on failure, and Spot reclaims. The cluster's state change reason says which.",
    "see": [
      "emr",
      "emr-step",
      "emr-spot-instance"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr-auto-termination"
    ]
  },
  {
    "id": "emr-termination-protection",
    "term": "Termination protection",
    "full": "Amazon EMR",
    "topic": "bigdata",
    "local": true,
    "match": [
      "termination protection"
    ],
    "short": "An EMR cluster setting that makes terminate requests from the console, CLI, or API fail until someone turns it off, to prevent accidental shutdown.",
    "more": "It does not stop a Spot Instance from being reclaimed, and a cluster set to end after its last step still ends. HDFS data can still be lost, so keep important output in S3.",
    "ex": "A cleanup script runs `terminate-clusters` on every cluster. The call fails for the protected long-running cluster, which keeps running.",
    "test": "Termination protection never ends a cluster. A cluster that ended by itself was set to end after its steps or when idle, failed a step with the terminate action, or lost its primary node. With protection on, a step that fails with the terminate action ends the cluster only if the cluster is also set to end after its steps.",
    "see": [
      "emr-auto-termination",
      "emr-step",
      "emr-spot-instance"
    ],
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:emr-termination-protection"
    ]
  }
]);
