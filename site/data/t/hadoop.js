// Term cards, primary topic Hadoop, YARN, Hive and HBase. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "hdfs-block",
    "term": "HDFS block",
    "topic": "hadoop",
    "match": [
      "HDFS block",
      "block size"
    ],
    "short": "The piece that HDFS cuts files into, 128 MB by default. Each block is stored on several machines.",
    "more": "A smaller file or the last block of a file uses only the space it needs.",
    "ex": "A 300 MB file is stored as blocks of 128, 128 and 44 MB, each with 3 copies by default.",
    "vs": "A Spark partition is a piece of data in a running job. A block is a piece of a stored file.",
    "test": "The NameNode keeps a record of every block, so many small files use up its memory, not the disks.",
    "see": [
      "hdfs",
      "hdfs-namenode",
      "hdfs-replication-factor"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:hdfs-block"
    ]
  },
  {
    "id": "hdfs-secondary-namenode",
    "term": "Secondary NameNode",
    "topic": "hadoop",
    "match": [
      "Secondary NameNode"
    ],
    "short": "A helper that merges the NameNode's edit log into its saved image. It is not a backup server.",
    "more": "The merge is called a checkpoint. It keeps the log short, so that a restart is quick.",
    "ex": "The NameNode fails, and the cluster stays down although a Secondary NameNode is running.",
    "vs": "A Standby NameNode follows the active one and can take over.",
    "test": "Asked about failover? The answer is Active and Standby NameNodes with JournalNodes, never the Secondary.",
    "see": [
      "hdfs-namenode",
      "hdfs-standby-namenode"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:hdfs-secondary-namenode"
    ]
  },
  {
    "id": "hdfs-standby-namenode",
    "term": "Standby NameNode",
    "topic": "hadoop",
    "match": [
      "Standby NameNode",
      "JournalNode",
      "JournalNodes"
    ],
    "short": "A second NameNode that follows every change of the active one, so that it can take over.",
    "more": "The active NameNode writes each change to a majority of the JournalNodes (at least 3), and the standby reads them there. Automatic failover also needs ZooKeeper.",
    "ex": "The active NameNode's machine fails. ZooKeeper notices, and the standby becomes active.",
    "vs": "The Secondary NameNode only makes checkpoints. You do not run one together with a standby.",
    "test": "High availability means Active, Standby, JournalNodes, and ZooKeeper for automatic failover.",
    "see": [
      "hdfs-secondary-namenode",
      "hdfs-namenode"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:hdfs-standby-namenode"
    ]
  },
  {
    "id": "hdfs-safe-mode",
    "term": "Safe mode",
    "topic": "hadoop",
    "match": [
      "safe mode",
      "safemode"
    ],
    "short": "A read-only state in which the NameNode waits at startup until the DataNodes have reported their blocks.",
    "more": "It ends by itself after 99.9% of blocks have been reported, plus about 30 seconds.",
    "ex": "After a restart, writes fail with \"Name node is in safe mode\", because 3 of 10 DataNodes did not start.",
    "vs": "A permission problem gives a different error. A nearly full disk on the NameNode itself can also cause safe mode, and the message then says that resources are low.",
    "test": "Stuck in safe mode: count the live DataNodes with `hdfs dfsadmin -report`. Forcing it out does not bring blocks back.",
    "see": [
      "hdfs-namenode",
      "hdfs-block"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:hdfs-safe-mode"
    ]
  },
  {
    "id": "yarn-applicationmaster",
    "term": "ApplicationMaster",
    "topic": "hadoop",
    "match": [
      "ApplicationMaster",
      "application master"
    ],
    "short": "The process that asks YARN for containers for one application and follows its tasks.",
    "more": "Each application has its own. For Spark in cluster mode, the driver runs inside it.",
    "ex": "A Spot node with the application master is reclaimed, and the whole Spark application has to start again.",
    "vs": "The ResourceManager serves the whole cluster. A NodeManager serves one machine.",
    "test": "New applications stuck while memory is free: application masters may have reached their share of the queue, 10% by default.",
    "see": [
      "yarn",
      "yarn-accepted-state",
      "spark-deploy-mode"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:yarn-applicationmaster"
    ]
  },
  {
    "id": "yarn-accepted-state",
    "term": "ACCEPTED state",
    "topic": "hadoop",
    "match": [
      "ACCEPTED state"
    ],
    "short": "The YARN state of an application that the scheduler has taken but that is not running yet.",
    "more": "Usual causes: no free memory or vCPUs, a full queue, the limit for application masters, or unhealthy nodes.",
    "ex": "25 small jobs run and new ones wait, although 40% of the memory is free. The application masters have reached their limit.",
    "vs": "A rejected application fails when it is submitted. It does not wait.",
    "test": "Look at the queue and the nodes first, not at the code. The application master has not registered with YARN yet. Look at the queue and the nodes.",
    "see": [
      "yarn",
      "yarn-applicationmaster"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:yarn-accepted-state"
    ]
  },
  {
    "id": "hive-managed-external-table",
    "term": "Managed and external tables",
    "topic": "hadoop",
    "match": [
      "managed table",
      "external table",
      "external tables",
      "managed tables"
    ],
    "short": "Hive owns the files of a managed table and deletes them on a drop. For an external table, a drop removes only the definition.",
    "more": "A plain `CREATE TABLE` traditionally makes a managed table. Hive 4 can store it as an external table that is deleted on drop instead. From Hive 4.0.0, an external table with `external.table.purge=true` also loses its files.",
    "ex": "A team drops a table to create it again with a new column, and the data is gone. It was a managed table.",
    "vs": "Partitioned or bucketed describes how the files are laid out, not who owns them.",
    "test": "Data that other tools share should be in external tables.",
    "see": [
      "hive",
      "hive-metastore"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:hive-managed-external-table"
    ]
  },
  {
    "id": "mapreduce",
    "term": "MapReduce",
    "topic": "hadoop",
    "match": [
      "MapReduce"
    ],
    "short": "Hadoop's original way to process data: a map step, a shuffle that sorts by key, and a reduce step.",
    "more": "A query with several reduce steps becomes several jobs, and each writes its result to HDFS for the next one.",
    "ex": "Counting words: map gives each word a 1, the shuffle brings equal words together, and reduce adds them up.",
    "vs": "Spark plans many steps as one graph and can keep data in memory. It still shuffles through local disk.",
    "test": "\"Spark never writes to disk\" is false. That is a common trap.",
    "see": [
      "spark-shuffle",
      "hadoop",
      "tez"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:mapreduce"
    ]
  },
  {
    "id": "tez",
    "term": "Apache Tez",
    "topic": "hadoop",
    "match": [
      "Tez",
      "Apache Tez"
    ],
    "short": "An engine that runs a Hive query as one graph of steps instead of a chain of MapReduce jobs.",
    "more": "It avoids writing temporary results to HDFS between jobs. It runs on YARN.",
    "ex": "A report with three joins takes 40 minutes on MapReduce and much less on Tez.",
    "vs": "Spark is a separate engine with its own API. Tez mostly runs under Hive.",
    "test": "Know why it is faster. The default engine depends on the Hive version, so do not state one.",
    "see": [
      "hive",
      "mapreduce",
      "yarn"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:tez"
    ]
  },
  {
    "id": "hbase",
    "term": "Apache HBase",
    "topic": "hadoop",
    "match": [
      "HBase",
      "Apache HBase",
      "RegionServer"
    ],
    "short": "A database on top of HDFS that reads and writes single rows quickly by key, for very large tables.",
    "more": "Rows are sorted by key and divided into regions, which RegionServers serve. A write goes to a log first and then to memory.",
    "ex": "A site looks up one user profile by id among 3 billion rows.",
    "vs": "Hive answers large questions over many rows. HBase answers small questions about one row.",
    "test": "It has no secondary indexes and no full SQL. The design of the row key decides whether it is fast.",
    "see": [
      "hbase-hot-spotting",
      "hdfs",
      "hive"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:hbase"
    ]
  },
  {
    "id": "hbase-hot-spotting",
    "term": "Hot-spotting",
    "topic": "hadoop",
    "match": [
      "hot-spotting",
      "hotspotting",
      "hot spotting"
    ],
    "short": "When most reads or writes go to one server, because neighboring keys are stored together.",
    "more": "Row keys that start with a time or a counter always write to the last region.",
    "ex": "All sensor data goes to one RegionServer at 100%, while nine are idle.",
    "vs": "Skew in Spark is a hot partition in one job. This is a hot region in a stored table.",
    "test": "Put a hash, a salt or another field first in the row key. Reading in time order then becomes harder.",
    "see": [
      "hbase",
      "spark-salting"
    ],
    "topics": [
      "hadoop"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:hbase-hot-spotting"
    ]
  }
]);
