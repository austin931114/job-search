// Quiz questions, primary topic Hadoop, YARN, Hive and HBase. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "had-01",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A client writes a file to HDFS with 3 copies of each block. How does the data travel?",
    "o": [
      "To one DataNode, which passes it on to the next one",
      "To the NameNode, which copies each block to three DataNodes",
      "To three DataNodes at the same time, straight from the client",
      "To one DataNode, and a nightly job makes the other copies"
    ],
    "a": [
      0
    ],
    "e": "The NameNode gives the client a list of DataNodes for each block. The client sends the data to the first one, and each DataNode passes it on while it is still receiving. That is why the NameNode does not become a bottleneck for file data, and why a slow DataNode in the chain can slow down a write.",
    "w": [
      "",
      "File data never passes through the NameNode. It only tells the client which DataNodes to use.",
      "The client sends the data to the first DataNode only. The DataNodes pass it on.",
      "The copies are made while the data is being written."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html#Replication_Pipelining",
    "from": [
      "support-interview:had-01"
    ]
  },
  {
    "id": "had-02",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An HDFS cluster holds 200 million files of about 1 MB each. The disks are only 30% full, but the NameNode is short of memory. Why?",
    "o": [
      "The NameNode keeps a record of every file and block in memory",
      "Each 1 MB file takes up a full 128 MB block on disk",
      "The NameNode keeps a copy of the newest files in memory",
      "The DataNodes send their free disk space to the NameNode as swap"
    ],
    "a": [
      0
    ],
    "e": "Metadata grows with the number of files and blocks, not with the amount of data. Combine small files into larger ones, for example with a job that writes files near the block size, and fix the job that creates the small files. Small files also hurt Spark and MapReduce, because the job must open and plan for each one.",
    "w": [
      "",
      "A small file uses only the space it needs. The disks are 30% full, which also rules this out.",
      "It holds metadata only, never the content of files.",
      "Nothing like this exists in HDFS."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html#The_Persistence_of_File_System_Metadata",
    "from": [
      "support-interview:had-02"
    ]
  },
  {
    "id": "had-03",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A cluster has one NameNode and one Secondary NameNode. The NameNode's machine fails. What does the Secondary NameNode do?",
    "o": [
      "It does not take over. It only merges the edit log into the file system image.",
      "It becomes the active NameNode within a few seconds",
      "It serves reads, but it rejects writes until the NameNode is back",
      "It rebuilds the lost blocks from the other DataNodes"
    ],
    "a": [
      0
    ],
    "e": "The name is misleading. The Secondary NameNode regularly applies the edit log to the saved image (`fsimage`), so that the log stays small and restarts are quick. For failover you need an Active and a Standby NameNode that share edits through JournalNodes. With that setup, you do not run a Secondary NameNode.",
    "w": [
      "",
      "That is the job of a Standby NameNode in a high availability setup.",
      "It serves no client requests at all.",
      "Copying blocks is directed by the NameNode, and it needs a working one."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html#Secondary_NameNode",
    "from": [
      "support-interview:had-03"
    ]
  },
  {
    "id": "had-04",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "After a cluster restart, jobs fail with \"Name node is in safe mode\". It is still there 20 minutes later. What do you check first?",
    "o": [
      "Whether enough DataNodes are running and have reported their blocks",
      "Whether the disk of the NameNode has bad sectors that need a repair",
      "Whether a job holds a lock on the root folder of the file system",
      "Whether the users have write permission on their home folders"
    ],
    "a": [
      0
    ],
    "e": "At startup, the NameNode is read-only until DataNodes have reported 99.9% of the blocks (the default). Then it leaves safe mode by itself after about 30 seconds. If it stays there, the usual cause is missing block reports, often because some DataNodes did not start. Low disk space on the NameNode is another cause, and the message then says that resources are low. `hdfs dfsadmin -report` lists the live and dead ones. Forcing it out with `-safemode leave` does not bring missing blocks back.",
    "w": [
      "",
      "After a restart, safe mode normally means that the NameNode is waiting for block reports. Bad sectors are not the usual cause.",
      "Safe mode does not come from locks that jobs hold.",
      "A permission problem gives \"Permission denied\", not safe mode."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html#Safemode",
    "from": [
      "support-interview:had-04"
    ]
  },
  {
    "id": "had-05",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "One of 20 DataNodes loses power. Files have 3 copies. What does HDFS do?",
    "o": [
      "After more than 10 minutes without a heartbeat, it copies the affected blocks to other nodes",
      "At the first missed heartbeat, it copies the affected blocks to other nodes",
      "It stops all writes until the node comes back",
      "It waits for an administrator to run `hdfs fsck`, which makes new copies"
    ],
    "a": [
      0
    ],
    "e": "Readers use the other two copies in the meantime. When the NameNode marks the node as dead, it finds blocks with fewer copies than they should have and has them copied. A short restart of one DataNode therefore usually causes no copying.",
    "w": [
      "",
      "Heartbeats come every 3 seconds, but HDFS waits over 10 minutes so that a short outage does not start a large copy.",
      "The cluster keeps working with the other copies.",
      "`fsck` reports problems. The NameNode starts the copying by itself."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html",
    "from": [
      "support-interview:had-05"
    ]
  },
  {
    "id": "had-06",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "With 3 copies and rack awareness set up, where does HDFS put the copies of a block?",
    "o": [
      "On 2 racks: one copy on the first rack, and two on a second rack",
      "On 3 racks: one copy on each",
      "On 1 rack: all three copies, on different machines",
      "On 1 machine: three different disks"
    ],
    "a": [
      0
    ],
    "e": "The first copy goes on the writer's machine if it is a DataNode. The second goes to a node on another rack, and the third to a different node on that same second rack. The block survives the loss of a whole rack, and only one copy crosses between racks during the write.",
    "w": [
      "",
      "This is the common guess. The default uses only 2 racks, to cut traffic between racks.",
      "Losing that rack would lose the block.",
      "Losing that machine would lose the block."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html",
    "from": [
      "support-interview:had-06"
    ]
  },
  {
    "id": "had-07",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On a YARN cluster with the Capacity Scheduler, 25 small applications are running and new ones stay in `ACCEPTED`. The cluster still has 40% of its memory free. What is a likely cause?",
    "o": [
      "Application masters have reached their share of the queue, so no new one can start",
      "The new applications have a code error, so they cannot start",
      "The NameNode is in safe mode, so YARN has stopped all scheduling",
      "The queue is full, so YARN has rejected the new applications"
    ],
    "a": [
      0
    ],
    "e": "Every application needs an application master first. By default, the Capacity Scheduler lets application masters use at most 10% of resources, so many small applications can reach that limit while memory is free. Raise `yarn.scheduler.capacity.maximum-am-resource-percent`, or run fewer applications at once. Other causes of a long `ACCEPTED` state: no free memory or vCPUs, a full queue, and unhealthy nodes.",
    "w": [
      "",
      "A code error normally makes an application fail. It does not leave many applications waiting in `ACCEPTED` while others run.",
      "YARN and HDFS are separate. The running applications would also show HDFS errors.",
      "A rejected application fails when it is submitted. It does not stay in `ACCEPTED`."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html",
    "from": [
      "support-interview:had-07"
    ]
  },
  {
    "id": "had-08",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "In YARN, which part asks for containers for one application and follows its tasks?",
    "o": [
      "The ApplicationMaster, one for each application",
      "The ResourceManager, one for the cluster",
      "The NodeManager, one on each machine",
      "The NameNode, one for the file system"
    ],
    "a": [
      0
    ],
    "e": "The ResourceManager decides who gets resources. A NodeManager on each machine runs the containers. The ApplicationMaster belongs to one application and asks for what it needs. For Spark in cluster mode, the driver runs inside the ApplicationMaster, so losing that container means losing the driver.",
    "w": [
      "",
      "It shares out resources between all applications. It does not follow the tasks of one application.",
      "It starts containers on its own machine and reports how much they use.",
      "That is part of HDFS. It tracks files, not applications."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html",
    "from": [
      "support-interview:had-08"
    ]
  },
  {
    "id": "had-09",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Several EMR core nodes turn `UNHEALTHY` in YARN while a large job runs. Executors on them are lost with exit status -100. What do you check on the nodes?",
    "o": [
      "Disk use, because a node whose disks are over 90% full gets no new containers",
      "CPU use, because YARN marks a node unhealthy at 100% CPU",
      "The size of the S3 output, because it counts against the node's quota",
      "The Java version, because a mismatch shows only under load"
    ],
    "a": [
      0
    ],
    "e": "YARN checks the disks of each node. A disk that is more than 90% full is marked as bad. When too few good disks are left (by default, fewer than 25% of them), the node is marked unhealthy and its containers are released. Shuffle files, HDFS data and logs are the usual causes. Free up space, add EBS storage or nodes, and reduce the shuffle. If all core nodes become unhealthy, EMR can end the cluster.",
    "w": [
      "",
      "YARN has no CPU limit for node health. Very high CPU for a long time can make a node stop responding, but YARN then lists it as `LOST`, not `UNHEALTHY`.",
      "Data in S3 does not use the node's disks.",
      "A mismatch would fail at the start, not in the middle of a job on several nodes."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-cluster-NO_SLAVE_LEFT-FAILED_BY_MASTER.html",
    "from": [
      "support-interview:had-09"
    ]
  },
  {
    "id": "had-10",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Spark application on a Hadoop cluster has finished, and log aggregation is on. Which command prints the logs of its containers?",
    "o": [
      "`yarn logs -applicationId <application id>`",
      "`hdfs fsck / -files -blocks`",
      "`yarn node -list -all`",
      "`yarn application -status <application id>`"
    ],
    "a": [
      0
    ],
    "e": "With log aggregation on, container logs are copied to HDFS after the application ends, and `yarn logs` reads them. In plain Hadoop it is off by default, and then the logs stay on each node. On Amazon EMR, look for archived logs in the cluster's S3 log folder, under `containers`. `yarn logs` does not read that archive.",
    "w": [
      "",
      "This reports on the health of files and blocks in HDFS.",
      "This lists nodes and their state, not application logs.",
      "This shows the state and the tracking address, but not the log text."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YarnCommands.html#logs",
    "from": [
      "support-interview:had-10"
    ]
  },
  {
    "id": "had-11",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A user drops a Hive table, and its files in storage are gone too. How should the table have been created to keep the files?",
    "o": [
      "As an external table, so that a drop removes only the table definition",
      "As a bucketed table, so that a drop removes one bucket at a time",
      "As a partitioned table, so that a drop removes only the newest partition",
      "As a managed table, so that Hive protects the files"
    ],
    "a": [
      0
    ],
    "e": "Hive owns a managed table, which is what a plain `CREATE TABLE` traditionally makes, so dropping it deletes both the definition and the data. For an external table, Hive normally deletes only the definition. One exception: from Hive 4.0.0, an external table with `external.table.purge=true` also loses its data.",
    "w": [
      "",
      "Buckets only decide how rows are divided into files.",
      "Dropping the table removes all of its partitions.",
      "This is what happened. Hive owns the files of a managed table and deletes them."
    ],
    "s": "https://hive.apache.org/docs/latest/language/managed-vs--external-tables/",
    "from": [
      "support-interview:had-11"
    ]
  },
  {
    "id": "had-12",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Someone deleted old partition folders straight from storage. A plain `MSCK REPAIR TABLE` runs without an error, but Hive still lists the old partitions. Why?",
    "o": [
      "By default the command only adds partitions. It does not remove missing ones.",
      "The command works only on bucketed tables",
      "The command updates storage, and the metastore follows a day later",
      "The command needs the NameNode to be in safe mode"
    ],
    "a": [
      0
    ],
    "e": "The metastore keeps its own list of partitions, so changing folders by hand puts the two out of step. In Hive 3 and later, use `MSCK REPAIR TABLE t DROP PARTITIONS` or `SYNC PARTITIONS`. In any version, you can drop each one with `ALTER TABLE ... DROP PARTITION`. In Athena, `MSCK REPAIR TABLE` only adds, so use `ALTER TABLE ... DROP PARTITION`.",
    "w": [
      "",
      "It works on partitioned tables. Buckets have nothing to do with it.",
      "It updates the metastore from what is in storage, and there is no delay.",
      "Safe mode would block changes to HDFS. It is not needed here."
    ],
    "s": "https://hive.apache.org/docs/latest/language/languagemanual-ddl/#recover-partitions-msck-repair-table",
    "from": [
      "support-interview:had-12"
    ]
  },
  {
    "id": "had-13",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Hive query with several joins and groupings runs much faster on Tez than on MapReduce. What does Tez avoid?",
    "o": [
      "Writing temporary results to HDFS between a chain of separate jobs",
      "Reading the metastore, because Tez keeps its own table definitions",
      "Shuffling data, because Tez keeps each key on one node from the start",
      "Using YARN, because Tez starts its own cluster of servers"
    ],
    "a": [
      0
    ],
    "e": "With MapReduce, a query with several reduce steps becomes several jobs. Each one writes its output to HDFS, and the next one reads it back. Tez describes the whole query as one graph of steps and passes the data along.",
    "w": [
      "",
      "Hive still uses the metastore with either engine.",
      "Joins and groupings still need a shuffle.",
      "Tez runs on YARN."
    ],
    "s": "https://hive.apache.org/development/designdocs/hive-on-tez/",
    "from": [
      "support-interview:had-13"
    ]
  },
  {
    "id": "had-14",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A colleague says that Spark is faster than MapReduce \"because Spark never writes to disk\". What is the accurate version?",
    "o": [
      "Spark can keep data in memory between steps, but it still writes shuffle files to disk",
      "Spark never writes to disk, but it needs enough memory for the whole dataset",
      "Spark writes to disk as often as MapReduce, but it uses faster disks",
      "Spark writes only to HDFS, and MapReduce writes only to local disk"
    ],
    "a": [
      0
    ],
    "e": "A chain of MapReduce jobs writes to HDFS after each job. Spark plans many steps as one graph and can cache data that is used again. Shuffles still use disk and network in both. So the usual limits of a large Spark job, such as shuffle size, local disk and skew, are close to those of MapReduce.",
    "w": [
      "",
      "Data does not have to fit in memory. Spark can spill to disk or compute partitions again.",
      "The gain comes from planning the steps together and reusing data in memory, not from the disks.",
      "MapReduce jobs usually write their output to HDFS, and Spark's shuffle uses local disk."
    ],
    "s": "https://spark.apache.org/docs/latest/rdd-programming-guide.html#performance-impact",
    "from": [
      "support-interview:had-14"
    ]
  },
  {
    "id": "had-15",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "In MapReduce, what does a combiner do?",
    "o": [
      "It aggregates map output on the same machine",
      "It merges the final files of all reducers into one file",
      "It joins two input tables before the map step starts",
      "It decides which reducer gets each key in the map output"
    ],
    "a": [
      0
    ],
    "e": "The combiner is an optional local reduce step after the map. It makes the data that is sent to the reducers smaller. Spark's `reduceByKey` uses the same idea. Knowing the idea is enough here.",
    "w": [
      "",
      "The combiner works on map output, before the reducers run.",
      "Joining inputs is done in map or reduce code.",
      "That is the partitioner."
    ],
    "s": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html#Mapper",
    "from": [
      "support-interview:had-15"
    ]
  },
  {
    "id": "had-16",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An HBase table uses the event time as the start of its row key. All new writes hit one RegionServer, while the others are idle. Why?",
    "o": [
      "Rows are sorted by key, so new ones go to one region",
      "HBase sends all new rows to the HMaster's machine first",
      "The table has too few columns besides the key, so it cannot be split",
      "The write-ahead log can exist on only one server at a time"
    ],
    "a": [
      0
    ],
    "e": "HBase keeps rows sorted by key and splits them into regions by key range. Keys that only increase, such as times or counters, all go to the last range. This is called hot-spotting. The usual fixes put something else first in the key: a hash, a salt (a small prefix that spreads the rows) or another field. The cost is that reading rows in time order becomes harder.",
    "w": [
      "",
      "Clients write to the RegionServer that holds the region, not to the HMaster.",
      "Regions split by rows, not by columns.",
      "Each RegionServer has its own log."
    ],
    "s": "https://hbase.apache.org/docs/regionserver-sizing/#hotspotting",
    "from": [
      "support-interview:had-16"
    ]
  },
  {
    "id": "had-17",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An application must read and update one customer profile at a time, by id, within milliseconds, in a table with billions of rows. Which part of the Hadoop family fits?",
    "o": [
      "HBase, which looks up and updates single rows by key",
      "Hive, which runs SQL over files",
      "Plain HDFS files, read with a script",
      "YARN, which finds the row through the ResourceManager"
    ],
    "a": [
      0
    ],
    "e": "HBase runs on top of HDFS and adds fast access by row key. It has no secondary indexes and no full SQL, so it fits when you know the key. Hive fits when one query reads many rows. For a few million rows, a normal relational database is often the better choice.",
    "w": [
      "",
      "Hive is made for large reports, not for quick single-row reads and updates.",
      "HDFS is built for reading large files from start to end. It has no quick lookup of one record.",
      "YARN shares out CPU and memory. It does not store data."
    ],
    "s": "https://hbase.apache.org/docs/architecture/overview/",
    "from": [
      "support-interview:had-17"
    ]
  },
  {
    "id": "had-18",
    "t": "hadoop",
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "On EMR 7.x, Spark jobs run in cluster mode, and task nodes are Spot Instances. Sometimes a whole application fails, or starts again from the beginning, when a single task node is reclaimed. Most of the time, only a few tasks are repeated. What explains the difference?",
    "o": [
      "Sometimes the lost node ran the application master and the driver",
      "Sometimes the lost node held the only HDFS copy of the application's input",
      "Sometimes the lost node was the primary node of the cluster",
      "Sometimes the lost node had the only network path to S3 and its files"
    ],
    "a": [
      0
    ],
    "e": "In cluster mode on YARN, the driver runs inside the application master. From EMR 6.x on, node labels are off by default, so an application master can run on core or task nodes, including Spot. In EMR 7.x you can use node labels to keep it on On-Demand or core nodes. Losing an executor only repeats some work. Losing the driver loses the application attempt.",
    "w": [
      "",
      "Task nodes store no HDFS data.",
      "The primary node is not a task node.",
      "Every node connects to S3 by itself."
    ],
    "s": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html",
    "from": [
      "support-interview:had-18"
    ]
  }
]);
