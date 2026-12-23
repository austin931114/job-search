// Quiz questions, primary topic Big data. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "bd-17",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer wants extra capacity on a long-running EMR cluster for a nightly peak, using cheaper Spot Instances, without risking HDFS data when Spot capacity is reclaimed. Where should the Spot Instances go?",
    "o": [
      "Add them as task nodes",
      "Add them as core nodes",
      "Move the primary node to Spot",
      "Add them as core nodes and lower the HDFS replication factor"
    ],
    "a": [
      0
    ],
    "e": "The primary node coordinates the cluster, core nodes run tasks and store HDFS blocks, and task nodes only run tasks. Because task nodes hold no HDFS data, losing them to a Spot interruption stops their running tasks but loses no stored data, so AWS suggests On-Demand primary and core nodes with Spot task nodes for peaks.",
    "w": [
      "",
      "Core nodes store HDFS blocks, so reclaimed core nodes can take data with them.",
      "If the Spot Instance of the primary node is reclaimed, the whole cluster ends.",
      "Fewer copies make data loss more likely when nodes disappear, not less."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html#emr-plan-spot-instances",
    "from": [
      "aws-support-prep:bd-17"
    ]
  },
  {
    "id": "bd-02",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Why is it risky to remove core nodes from a running EMR cluster, compared with task nodes?",
    "o": [
      "Core nodes hold HDFS data that can be lost, and task nodes hold none",
      "Core nodes cost more than task nodes of the same size",
      "Core nodes run the primary services, such as the YARN ResourceManager",
      "There is no difference, as both node types hold HDFS data"
    ],
    "a": [
      0
    ],
    "e": "Core nodes run the HDFS DataNode, so removing them can lose blocks that have no copy elsewhere. Task nodes only run processing, such as Spark executors, and store no HDFS data, which makes them the safe node type to scale in and out or to run on Spot.",
    "w": [
      "",
      "Price depends on the instance type and purchase option, not on the node role.",
      "The primary node runs the primary services, such as the YARN ResourceManager and the HDFS NameNode.",
      "Only core nodes store HDFS data, so removing them carries a data risk that task nodes do not."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html",
    "from": [
      "aws-support-prep:bd-02"
    ]
  },
  {
    "id": "bd-03",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "What is the difference between HDFS and EMRFS on an EMR cluster?",
    "o": [
      "HDFS uses the cluster's own disks. EMRFS uses Amazon S3",
      "HDFS is only for cluster logs. EMRFS is for the input and output of jobs",
      "HDFS is the older, slower one. EMRFS is faster for every workload",
      "HDFS and EMRFS are two names for the same file system on the core nodes"
    ],
    "a": [
      0
    ],
    "e": "HDFS spreads blocks across the disks of the core nodes, so it is fast for temporary data but disappears with the cluster. EMRFS, or S3A on recent releases, lets Hadoop and Spark read and write S3 directly, so data outlives the cluster and storage scales apart from compute.",
    "w": [
      "",
      "HDFS stores any data, including job input and output. Logs are only one use.",
      "HDFS on local disks is often faster for repeated reads of temporary data. S3 wins on durability and cost.",
      "They are different storage layers: HDFS lives on the cluster, and EMRFS points at S3."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-file-systems.html",
    "from": [
      "aws-support-prep:bd-03"
    ]
  },
  {
    "id": "bd-04",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Spark job on EMR fails with \"Container killed by YARN for exceeding memory limits\". Which change usually helps?",
    "o": [
      "Raise executor memory or memory overhead",
      "Lower the HDFS replication factor to free memory on the nodes",
      "Turn off speculative execution, so tasks do not run twice",
      "Delete old cluster logs to free space on the nodes"
    ],
    "a": [
      0
    ],
    "e": "YARN gives each container a memory limit, the executor heap plus its overhead, and kills the container when its process goes over it. Give executors more memory or overhead (`spark.executor.memory`, `spark.executor.memoryOverhead`), use fewer cores per executor, or split the work into more partitions so each task holds less data.",
    "w": [
      "",
      "Replication sets how many copies HDFS keeps on disk. It does not change executor memory.",
      "Speculation reruns slow tasks. The rerun needs the same memory and is killed the same way.",
      "Logs sit on disk and in S3. Deleting them frees no executor memory and removes the evidence."
    ],
    "s": "https://repost.aws/knowledge-center/emr-spark-yarn-memory-limit",
    "from": [
      "aws-support-prep:bd-04"
    ]
  },
  {
    "id": "bd-19",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Spark job on Amazon EMR fails, and the logs show \"Container killed on request. Exit code is 137\" for several executors. What is the likely cause?",
    "o": [
      "The executors ran out of memory, and their containers were killed",
      "The executors were asked to shut down gracefully",
      "The application code threw an exception",
      "The job role lacks permission to read the input in S3"
    ],
    "a": [
      0
    ],
    "e": "Exit code 137 means the process was killed outright with SIGKILL (128 + 9). For Spark containers that usually means memory: YARN or the operating system killed an executor that went over its limit. Give executors more memory or overhead, use fewer cores per executor, or use more partitions so each task holds less data.",
    "w": [
      "",
      "A graceful shutdown request is SIGTERM, which gives exit code 143. Code 137 means the process was killed outright.",
      "An exception fails the task with a stack trace in the logs, not with a killed container.",
      "Missing S3 permissions show as Access Denied (403) errors, not as killed containers."
    ],
    "s": "https://repost.aws/knowledge-center/container-killed-on-request-137-emr",
    "from": [
      "aws-support-prep:bd-19"
    ]
  },
  {
    "id": "bd-05",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A notebook cell with `filter` and `map` on 1 TB of data finishes in a second, but the next cell, `count()`, runs for ten minutes. Which difference between a Spark transformation and an action explains this?",
    "o": [
      "Transformations are lazy and build a plan. Actions run it",
      "Transformations run at once. Actions are lazy",
      "Transformations run on the driver. Actions run on the executors",
      "Actions shuffle data over the network. Transformations do not"
    ],
    "a": [
      0
    ],
    "e": "Transformations such as `map`, `filter`, and `join` only add steps to a plan, so they return at once. An action such as `count`, `collect`, or a write makes Spark run the whole plan, so all the reading and computing happens in that cell.",
    "w": [
      "",
      "It is the reverse: the `filter` and `map` cell returned at once because transformations are lazy.",
      "Both kinds of work run on the executors once a job starts. The driver only plans and schedules it.",
      "Shuffles come from wide transformations such as `groupByKey` or `join`, not from actions themselves."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
    "from": [
      "aws-support-prep:bd-05"
    ]
  },
  {
    "id": "bd-06",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "What is the role of the Spark driver?",
    "o": [
      "It stores the HDFS blocks that the tasks read",
      "It runs the main program and schedules tasks on the executors",
      "It runs the tasks on each partition and keeps the cached data in memory",
      "It grants containers to applications across the cluster"
    ],
    "a": [
      1
    ],
    "e": "The driver is the coordinator of the application: it holds the SparkContext, turns the code into stages and tasks, and sends the tasks to executors, which do the work and keep cached data. If the driver dies the application stops, while tasks from a lost executor are rerun elsewhere.",
    "w": [
      "HDFS blocks live on DataNodes. The driver stores no file system data.",
      "",
      "That is the executors: they run tasks on partitions and keep cached data.",
      "That is the YARN ResourceManager. The driver asks it for containers to run executors in."
    ],
    "s": "https://spark.apache.org/docs/latest/cluster-overview.html",
    "from": [
      "aws-support-prep:bd-06"
    ]
  },
  {
    "id": "bd-07",
    "t": "bigdata",
    "topics": [
      "bigdata",
      "streaming"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "A job must reduce 2,000 partitions to 100 before writing, with the least extra work. Which call fits?",
    "o": [
      "`repartition(100)`, which skips the shuffle and keeps sizes even",
      "`coalesce(100)`, which avoids a full shuffle",
      "`collect()`, which gathers the rows in one place",
      "`cache()`, which keeps the data in memory"
    ],
    "a": [
      1
    ],
    "e": "`coalesce` lowers the partition count by merging existing partitions, so it avoids a full shuffle. `repartition` always shuffles every row, which costs more but gives evenly sized partitions and can also raise the count.",
    "w": [
      "`repartition` always does a full shuffle. That is its cost, not something it avoids.",
      "",
      "`collect()` pulls every row to the driver. It does not change partitions and can run the driver out of memory.",
      "`cache()` keeps data in memory for reuse. The partition count stays the same."
    ],
    "s": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.coalesce.html",
    "from": [
      "aws-support-prep:bd-07",
      "data-ai-prep:strm-05"
    ]
  },
  {
    "id": "bd-09",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which Spark operation causes a shuffle?",
    "o": [
      "`filter` that drops most of the rows",
      "`map` with a function on each row",
      "`groupByKey` on a pair RDD",
      "`select` of one column in a wide table"
    ],
    "a": [
      2
    ],
    "e": "A shuffle moves rows between partitions, across the network, so that all rows with the same key meet. Wide transformations such as `groupByKey`, `reduceByKey`, `join`, and `repartition` need one, while narrow ones such as `map`, `filter`, and `select` work inside each partition. A `join` can skip it when both sides are already partitioned by the join key in the same way.",
    "w": [
      "`filter` keeps or drops rows inside each partition, so no data moves.",
      "`map` changes each row where it is, so no data moves.",
      "",
      "Selecting a column trims each row in place. No rows move between partitions."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
    "from": [
      "aws-support-prep:bd-09"
    ]
  },
  {
    "id": "bd-18",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EMR cluster with three core nodes keeps intermediate tables in HDFS. One core node fails, and some HDFS files now report missing blocks. Why was data lost?",
    "o": [
      "With fewer than four core nodes, EMR keeps one copy of each HDFS block by default",
      "The NameNode stores the data blocks, and it ran on the failed node",
      "YARN deletes the HDFS blocks of a node when it kills a container",
      "Task nodes held the second copy of each block, and they were removed"
    ],
    "a": [
      0
    ],
    "e": "HDFS survives a node failure only when other nodes hold copies of the lost blocks. EMR sets the replication factor from the number of core nodes, and with fewer than four it keeps a single copy, so one failed node loses data. Keep data that must survive in S3, and use at least four core nodes for production HDFS.",
    "w": [
      "",
      "The NameNode stores only metadata, and on EMR it runs on the primary node, not on a core node.",
      "YARN manages compute containers. Killing one ends a task but leaves HDFS blocks alone.",
      "Task nodes store no HDFS data. Only core nodes run DataNodes."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html",
    "from": [
      "aws-support-prep:bd-18"
    ]
  },
  {
    "id": "bd-11",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "In HDFS, what does the NameNode store?",
    "o": [
      "The data blocks of the files, on its local disks",
      "The directory tree and the block locations",
      "The logs of the YARN applications on the cluster",
      "The Hive table definitions and their partitions"
    ],
    "a": [
      1
    ],
    "e": "The NameNode keeps the HDFS namespace: the directory tree, the file names, and which DataNodes hold each block. This is the metadata of the file system. DataNodes store the blocks themselves, so while the NameNode is down the data is still on disk but no client can find it.",
    "w": [
      "DataNodes store the blocks. The NameNode only records where they are.",
      "",
      "YARN keeps container logs on the nodes and can collect them into storage. The NameNode stores no application logs.",
      "Hive table definitions live in the Hive metastore or the Glue Data Catalog, not in the NameNode."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html",
    "from": [
      "aws-support-prep:bd-11"
    ]
  },
  {
    "id": "bd-12",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "What does YARN do in a Hadoop cluster?",
    "o": [
      "Stores the metadata of the Hive tables",
      "Manages cluster resources and schedules containers",
      "Splits files into blocks and replicates them between nodes",
      "Runs SQL queries directly on the files in the cluster"
    ],
    "a": [
      1
    ],
    "e": "YARN is the resource manager of Hadoop: the ResourceManager decides which application gets how much memory and CPU, and a NodeManager on each node launches and watches the containers. Spark on EMR runs its executors in YARN containers, which is why its memory errors mention YARN.",
    "w": [
      "Table metadata lives in the Hive metastore or the Glue Data Catalog.",
      "",
      "HDFS copies blocks between DataNodes. YARN does not handle storage.",
      "SQL engines such as Hive or Spark SQL run the queries. YARN only gives them containers to run in."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html",
    "from": [
      "aws-support-prep:bd-12"
    ]
  },
  {
    "id": "bd-13",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "In Hive, what is the difference between partitioning and bucketing?",
    "o": [
      "Partitioning makes a directory per value. Bucketing hashes rows into files",
      "Partitioning hashes rows into a fixed number of files. Bucketing makes a directory per value",
      "Partitioning makes a directory for each row. Bucketing makes a file for each row",
      "Partitioning works on managed tables. Bucketing applies only to external tables"
    ],
    "a": [
      0
    ],
    "e": "Partitioning makes one directory per value of a column, so a filter on that column skips whole directories, which suits columns with few values such as a date. Bucketing hashes a column into a fixed number of files, which suits columns with many values and speeds joins and sampling on that column.",
    "w": [
      "",
      "It is the reverse: partitions are directories by value, and buckets are files chosen by a hash.",
      "Both group many rows into each directory or file. One file per row would be unusable.",
      "Bucketing works on managed and external tables alike."
    ],
    "s": "https://hive.apache.org/docs/latest/language/languagemanual-ddl-bucketedtables/",
    "from": [
      "aws-support-prep:bd-13"
    ]
  },
  {
    "id": "bd-14",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EMR step failed. Where do you look first for the reason?",
    "o": [
      "The step's `stderr` and `stdout` logs, in the console or S3",
      "The VPC Flow Logs for the time in which the step was running",
      "The cluster's CloudWatch metrics, such as `HDFSUtilization`",
      "The CloudTrail event history, filtered by `AddJobFlowSteps`"
    ],
    "a": [
      0
    ],
    "e": "Each step writes its own logs (`controller`, `syslog`, `stderr`, `stdout`) on the primary node, and EMR copies them to the S3 log location of the cluster when logging is on. The step `stderr` usually names the failing exception, and for Spark the YARN container logs show what failed on the executors.",
    "w": [
      "",
      "Flow logs record network traffic, so they cannot show why an application step failed.",
      "CloudWatch metrics are numbers, such as the share of HDFS in use. They do not hold the error message of a step.",
      "CloudTrail records the API call that added the step, not the application error inside it."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-view-web-log-files.html",
    "from": [
      "aws-support-prep:bd-14"
    ]
  },
  {
    "id": "bd-15",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An EMR cluster terminated without anyone asking. Which causes are common? (Select 2)",
    "o": [
      "Auto-termination after the last step or an idle period",
      "The primary node ran on a Spot Instance that was reclaimed",
      "Termination protection was turned on for the cluster",
      "A step failed while its action on failure was set to continue"
    ],
    "a": [
      0,
      1
    ],
    "e": "A cluster ends on its own when it is set to terminate after its last step or after idle time, when a failed step has the terminate-cluster action on failure, or when its only primary node is lost, for example to a Spot interruption. The state change reason of the cluster, in the console or `describe-cluster`, says which.",
    "w": [
      "",
      "",
      "Termination protection guards against accidental termination. It never ends a cluster.",
      "With the continue action the cluster moves on to the next step. Only the terminate-cluster action shuts it down."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html",
    "from": [
      "aws-support-prep:bd-15"
    ]
  },
  {
    "id": "bd-16",
    "t": "bigdata",
    "topics": [
      "bigdata"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Spark code calls `df.collect()` on a 200 GB DataFrame and the application fails. Why?",
    "o": [
      "`collect` pulls every row into the driver's memory",
      "`collect` copies the rows to each executor, which fills its memory",
      "`collect` needs HDFS and fails on data in S3",
      "`collect` is a transformation, so it waits for an action to start it"
    ],
    "a": [
      0
    ],
    "e": "`collect()` copies every row of the result into the driver, a single process, so a large DataFrame overflows its memory. With default settings Spark aborts first, because the result is larger than `spark.driver.maxResultSize` (1g). Look at a sample with `take` or `show`, or write the full result to storage.",
    "w": [
      "",
      "Sending the same data to each executor is what a broadcast does. `collect` sends the rows to the driver.",
      "`collect` works with any source, such as S3 or HDFS.",
      "`collect` is an action, so it does run the whole plan. That is why it moves all the data."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
    "from": [
      "aws-support-prep:bd-16"
    ]
  }
]);
