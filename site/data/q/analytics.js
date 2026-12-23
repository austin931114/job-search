// Quiz questions, primary topic Analytics. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "an-01",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "In a provisioned Amazon Redshift cluster, what does the leader node do?",
    "o": [
      "Stores the table data in slices and runs the query steps on them",
      "Receives client queries, builds the query plan, and coordinates the compute nodes",
      "Adds temporary cluster capacity when many queries wait in the queue",
      "Holds the automated snapshots of the cluster"
    ],
    "a": [
      1
    ],
    "e": "The leader node is the planner and coordinator: it parses each query, builds the execution plan, and hands the steps to the compute nodes. The compute nodes store the data in slices and do the scanning and joining in parallel.",
    "w": [
      "That is the compute nodes: they hold the data in slices and run the steps the leader node sends them.",
      "",
      "That is concurrency scaling, which adds capacity for queued queries. The leader node plans and coordinates every query.",
      "Redshift stores snapshots in Amazon S3, not on a node of the cluster."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/c_high_level_system_architecture.html",
    "from": [
      "aws-support-prep:an-01"
    ]
  },
  {
    "id": "an-02",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Two large Redshift tables are joined on `customer_id` very often. Which distribution choice collocates the joining rows without storing a full copy of each table on every node?",
    "o": [
      "EVEN distribution for both tables",
      "KEY distribution on `customer_id` for both tables",
      "ALL distribution for both tables, sorted on `customer_id`",
      "A compound sort key on `customer_id` for both tables"
    ],
    "a": [
      1
    ],
    "e": "KEY distribution sends rows with the same key value to the same slice, so when both tables use the join column as their distribution key, matching rows are already together and the join moves no data. ALL also avoids moving data, but only by copying a whole table to every node, which multiplies storage and load time.",
    "w": [
      "EVEN spreads rows round-robin, so matching `customer_id` rows land on different slices and must be moved for every join.",
      "",
      "ALL copies each whole table to every node, which the question rules out. For two large tables it multiplies storage and load time.",
      "A sort key orders rows within each slice. It does not bring matching rows of two tables onto the same slice."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html",
    "from": [
      "aws-support-prep:an-02"
    ]
  },
  {
    "id": "an-03",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Queries on a Redshift table got slower after months of deletes and updates. Which maintenance commands address this?",
    "o": [
      "VACUUM and ANALYZE on that table",
      "COPY and UNLOAD on that table",
      "EXPLAIN and CANCEL on the slow queries",
      "BEGIN and COMMIT around each update"
    ],
    "a": [
      0
    ],
    "e": "A delete or update only marks the old rows as deleted, so scans keep reading them until VACUUM reclaims the space and restores the sort order. ANALYZE refreshes the statistics the planner uses to choose how to scan and join. Redshift runs both automatically, but it pauses the background vacuum under heavy load, so busy tables can fall behind.",
    "w": [
      "",
      "COPY loads data and UNLOAD exports it. Neither removes the deleted rows that scans still read.",
      "EXPLAIN shows the plan of a query and CANCEL stops a running one. Neither changes how the table is stored.",
      "BEGIN and COMMIT mark the edges of a transaction. They do not clean up deleted rows."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/query-performance-improvement-opportunities.html",
    "from": [
      "aws-support-prep:an-03"
    ]
  },
  {
    "id": "an-04",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Redshift `COPY` from S3 fails with a load error. Where do you find the row and the reason?",
    "o": [
      "The CloudTrail event history, in the event for the failed `COPY`",
      "The `STL_LOAD_ERRORS` table or `SYS_LOAD_ERROR_DETAIL` view",
      "The S3 server access log of the bucket with the source files",
      "The VPC Flow Logs of the subnet that the Redshift cluster uses"
    ],
    "a": [
      1
    ],
    "e": "COPY records each rejected row in a system table with the file, line, column, and reason: `SYS_LOAD_ERROR_DETAIL` on provisioned clusters and Redshift Serverless, and `STL_LOAD_ERRORS` on provisioned clusters only. The other logs record API calls, bucket requests, or network traffic, so they can show that a load ran but not why a row failed.",
    "w": [
      "CloudTrail records AWS API calls, such as changes to the cluster. It has no row-level reason for a data error.",
      "",
      "S3 server access logs show the requests Redshift made to read the files, not why a row failed to load.",
      "VPC Flow Logs record network traffic. A data format error never shows there."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/r_STL_LOAD_ERRORS.html",
    "from": [
      "aws-support-prep:an-04"
    ]
  },
  {
    "id": "an-05",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Redshift cluster shows disk usage near 100% and queries fail with \"Disk Full\". Which causes are common? (Select 2)",
    "o": [
      "Joins that spill huge intermediate results to disk",
      "Tables that were never vacuumed after large deletes",
      "Too many IAM roles that are attached to the cluster",
      "A long retention period for the cluster's snapshots"
    ],
    "a": [
      0,
      1
    ],
    "e": "A query that runs short of memory writes its intermediate results to disk, and a join with no join condition (a CROSS JOIN) multiplies rows into a huge intermediate result. Deleted rows also keep their disk space until a vacuum reclaims it, and the automatic vacuum pauses while the cluster is busy.",
    "w": [
      "",
      "",
      "IAM roles only grant the cluster permissions, for example to read S3 during COPY. They use no disk space.",
      "Redshift keeps snapshots in Amazon S3, not on the cluster disks, so their retention does not change disk usage."
    ],
    "s": "https://repost.aws/knowledge-center/redshift-high-disk-usage",
    "from": [
      "aws-support-prep:an-05"
    ]
  },
  {
    "id": "an-06",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Short dashboard queries on a Redshift cluster wait behind long ETL queries every morning. What does Redshift workload management (WLM) control that helps here?",
    "o": [
      "How rows are spread across the nodes, so queries move less data",
      "How queries are queued and share memory and concurrency",
      "When deleted rows are reclaimed and tables are sorted again",
      "How files are loaded from S3 in parallel"
    ],
    "a": [
      1
    ],
    "e": "WLM routes queries into queues and decides how many run at once and how much memory each gets. With automatic WLM, query priorities and short query acceleration let short queries run ahead of long ones, and concurrency scaling can add capacity when a queue fills.",
    "w": [
      "That is the distribution style. It decides how much data moves during joins, not which query waits.",
      "",
      "That is VACUUM. It keeps tables fast to scan but does not decide which queries run first.",
      "That is COPY. It loads data and has no say in how running queries share the cluster."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/cm-c-implementing-workload-management.html",
    "from": [
      "aws-support-prep:an-06"
    ]
  },
  {
    "id": "an-23",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Two Athena queries on the same table return the same 20 rows, but one costs far more than the other. Both run on Athena engine version 3, without a Capacity Reservation. What explains the difference?",
    "o": [
      "The costly query scanned far more data, for example every partition",
      "The costly query ran longer, and Athena bills each query by its run time",
      "The costly query ran in a workgroup with a higher price per query",
      "The costly query ran on a larger Athena cluster with more nodes"
    ],
    "a": [
      0
    ],
    "e": "On Athena engine version 3 without a Capacity Reservation, Athena bills each query by the bytes it scans in S3, not by run time or rows returned. A filter on a partition column, a columnar format such as Parquet that reads only the needed columns, and compression all cut the data scanned, so the same answer costs less.",
    "w": [
      "",
      "Capacity Reservations and the DuckDB engine (preview) bill by time. Engine version 3 without a reservation counts bytes scanned, however long the query runs.",
      "Workgroups separate users, settings and cost tracking. Without a Capacity Reservation, engine version 3 charges them all the same rate per byte scanned.",
      "Athena is serverless: there is no cluster to size or pay for by the hour, unlike provisioned Redshift or EMR."
    ],
    "s": "https://aws.amazon.com/athena/pricing/",
    "from": [
      "aws-support-prep:an-23"
    ]
  },
  {
    "id": "an-08",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "New Hive-style partition folders (`dt=2026-12-14/`) were added in S3. An Athena query returns no rows for that date. What fixes it?",
    "o": [
      "Run `MSCK REPAIR TABLE` or `ALTER TABLE ADD PARTITION`",
      "Wait for S3 to become consistent, then run the query again",
      "Grant the user `s3:GetObject` on the new partition",
      "Raise the DML query timeout in Service Quotas"
    ],
    "a": [
      0
    ],
    "e": "Athena finds the data of a partitioned table through the partition list in the Data Catalog, so a new folder stays invisible until it is registered. `MSCK REPAIR TABLE`, `ALTER TABLE ADD PARTITION`, or a crawler registers it. Partition projection computes the partitions from table properties, so nothing needs registering. The new DuckDB engine (preview) has no `MSCK REPAIR TABLE`: there you call `glue_repair_table`. It also cannot read tables that use partition projection.",
    "w": [
      "",
      "S3 is strongly consistent for new objects and listings, so the files are visible at once. The catalog just does not list the partition yet.",
      "A missing permission makes the query fail with Access Denied. It does not return an empty result.",
      "A timeout makes a query fail. This query finished and found no registered partition for that date."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html",
    "from": [
      "aws-support-prep:an-08"
    ]
  },
  {
    "id": "an-09",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Athena query fails with `HIVE_PARTITION_SCHEMA_MISMATCH`. What does it mean?",
    "o": [
      "The partition's S3 bucket is in another Region than the table",
      "A partition and the table disagree on a column type",
      "The query scanned more than 1 TB of data in one partition",
      "The workgroup has no query result location"
    ],
    "a": [
      1
    ],
    "e": "Each partition keeps its own schema in the Data Catalog, and Athena checks it against the table schema. When newer files changed a column type, for example from `int` to `string`, the two no longer match. Make the types consistent, have the crawler update partitions from the table schema, or drop and re-add the partition.",
    "w": [
      "The bucket Region does not change column types. This error compares a partition schema with the table schema.",
      "",
      "Scan size drives cost. This error is about a column type that differs between a partition and the table.",
      "A missing result location gives an output location error, not a schema mismatch."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html",
    "from": [
      "aws-support-prep:an-09"
    ]
  },
  {
    "id": "an-24",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Glue crawler created the table that Athena uses for CSV files in S3. New files now carry an extra column, but the table does not show it. What brings the new column into the table?",
    "o": [
      "Run the crawler again, so it updates the table",
      "Run `MSCK REPAIR TABLE` in Athena to add the new files",
      "Turn on job bookmarks, so the crawler notices the new files",
      "Turn on partition projection in the table properties"
    ],
    "a": [
      0
    ],
    "e": "A crawler reads the data, infers the schema and partitions, and writes the table definitions to the Glue Data Catalog that Athena, Redshift Spectrum, and EMR all use. By default a new run updates the table to match the data, so it adds the new column. Its settings can instead add new columns only or ignore changes. Run it on a schedule or after new data lands.",
    "w": [
      "",
      "`MSCK REPAIR TABLE` only adds partitions it finds in S3. It never changes the columns of the table.",
      "Job bookmarks let a Glue ETL job skip data it already processed. They do nothing for a crawler and do not touch table definitions.",
      "Partition projection computes partition locations from table properties. It does not detect new columns."
    ],
    "s": "https://docs.aws.amazon.com/glue/latest/dg/crawler-schema-changes-prevent.html",
    "from": [
      "aws-support-prep:an-24"
    ]
  },
  {
    "id": "an-12",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A daily Glue ETL job reprocesses all old files on each run. Which feature makes it process only new data?",
    "o": [
      "Job bookmarks",
      "A crawler run before each job",
      "An S3 Lifecycle rule on the source bucket",
      "An Athena workgroup"
    ],
    "a": [
      0
    ],
    "e": "A job bookmark saves what the job has already processed, so the next run reads only new data. The script must call `job.init` and `job.commit`, and each source needs a `transformation_ctx`, or the bookmark is not saved or not used.",
    "w": [
      "",
      "A crawler updates table definitions in the Data Catalog. The job still reads every file unless a bookmark tracks what it processed.",
      "A Lifecycle rule moves or deletes objects by age. It removes data rather than tracking what the job processed.",
      "Workgroups group Athena queries and settings. They have no effect on Glue jobs."
    ],
    "s": "https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html",
    "from": [
      "aws-support-prep:an-12"
    ]
  },
  {
    "id": "an-13",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Glue Spark job fails with \"java.lang.OutOfMemoryError: Java heap space\" on the driver. Which cause is common?",
    "o": [
      "The job reads a very large number of small files",
      "The executors have too little memory for one oversized task",
      "The job role lacks `s3:ListBucket` on the source bucket",
      "The source bucket has S3 Versioning on, so old versions are read too"
    ],
    "a": [
      0
    ],
    "e": "The driver plans the job, tracks every input file, and receives whatever the code collects, so millions of small files or a `collect()` of large data fill its heap. Group the small files, avoid collecting large results to the driver, or use a larger worker type.",
    "w": [
      "",
      "Executor memory problems fail on the executors, often as containers killed for exceeding memory. This error is on the driver.",
      "A missing permission fails with Access Denied, not with an out-of-memory error.",
      "Versioning keeps old object versions. The job still lists and reads only the current objects."
    ],
    "s": "https://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-oom-abnormalities.html",
    "from": [
      "aws-support-prep:an-13"
    ]
  },
  {
    "id": "an-25",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Producers write to a provisioned Kinesis data stream with a well-spread partition key. Traffic doubled this week, and now every shard returns `ProvisionedThroughputExceededException`. What fixes it?",
    "o": [
      "Add shards or switch the stream to on-demand mode",
      "Use a partition key with more distinct values, such as a UUID",
      "Register the consumers for enhanced fan-out",
      "Raise the retention period of the stream"
    ],
    "a": [
      0
    ],
    "e": "Each shard accepts a fixed amount of writes, and the stream capacity is the sum of its shards. When every shard throttles while the key spreads records evenly, the stream as a whole is too small: add shards, or let on-demand mode scale them. When only one shard throttles, the key is the problem.",
    "w": [
      "",
      "The key already spreads records evenly. A better key fixes one hot shard, not a stream that is too small overall.",
      "Enhanced fan-out gives each consumer its own read throughput. The producers are throttled on writes.",
      "Retention sets how long records stay in the stream. It does not change how fast they can be written."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html",
    "from": [
      "aws-support-prep:an-25"
    ]
  },
  {
    "id": "an-16",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "The `GetRecords.IteratorAgeMilliseconds` metric of a Kinesis stream keeps rising. What does this mean?",
    "o": [
      "Producers send data more slowly than consumers read it",
      "Consumers fall behind, so records wait longer",
      "A hot shard is throttling the producers",
      "The retention period was raised, so old records stay longer"
    ],
    "a": [
      1
    ],
    "e": "Iterator age is how old the last record a consumer read was, so it measures how far consumers lag behind the newest data. A steady rise means they process more slowly than producers write. If the age reaches the retention period, unread records expire and are lost.",
    "w": [
      "Slow producers give consumers less to read, so the iterator age would stay low.",
      "",
      "Producer throttling shows as write errors such as `ProvisionedThroughputExceededException`. Iterator age measures the consumer side.",
      "Longer retention keeps records longer. It does not slow consumers down."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html#record-processing-falls-behind",
    "from": [
      "aws-support-prep:an-16"
    ]
  },
  {
    "id": "an-26",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Kinesis consumer application was down from Friday evening until Monday morning. When it restarts, the oldest record left in the stream is from Sunday morning. What happened to the earlier records?",
    "o": [
      "They passed the stream retention period and expired",
      "Another consumer read them first, which removed them from the stream",
      "The consumer lost its checkpoints, which deleted the records it had not read",
      "They are kept, but only enhanced fan-out consumers can read records that old"
    ],
    "a": [
      0
    ],
    "e": "A data stream keeps every record for its retention period, 24 hours unless raised, whether or not anyone read it, and then the record expires. If consumers can be down longer than that, raise the retention period, and alarm on iterator age so a stalled consumer is noticed before data expires.",
    "w": [
      "",
      "Reading does not remove records: several consumers can read the same stream on their own. Records leave only when they expire.",
      "Checkpoints only record how far a consumer has read. Losing them changes where it starts, not what the stream keeps.",
      "Enhanced fan-out adds read throughput for a consumer. No consumer can read records that have expired."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html",
    "from": [
      "aws-support-prep:an-26"
    ]
  },
  {
    "id": "an-18",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Data sent to Amazon Data Firehose appears in S3 only after a delay. What explains the delay?",
    "o": [
      "Firehose buffers records by size and by time",
      "S3 is eventually consistent, so new objects show up late",
      "Firehose waits for a consumer to poll it",
      "The data is replicated to another Region first"
    ],
    "a": [
      0
    ],
    "e": "Firehose collects incoming records in a buffer and writes one object when the buffer size or the buffer interval is reached, whichever comes first. Smaller buffers deliver sooner but create more, smaller files, which slow later queries.",
    "w": [
      "",
      "S3 is strongly consistent: an object is readable as soon as Firehose writes it. The wait happens before delivery.",
      "Firehose delivers to its destination on its own. Consumers that poll for records belong to Kinesis Data Streams.",
      "Firehose delivers straight to the destination you set. It does not copy data to another Region first."
    ],
    "s": "https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html#buffering-hints",
    "from": [
      "aws-support-prep:an-18"
    ]
  },
  {
    "id": "an-19",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "What does Redshift Spectrum let a customer do?",
    "o": [
      "Query data in S3 through external tables, without loading it into Redshift",
      "Load S3 files into Redshift tables in parallel",
      "Export query results to S3 as Parquet files",
      "Update and delete rows in plain CSV or Parquet files in S3 through external tables"
    ],
    "a": [
      0
    ],
    "e": "Spectrum runs SQL on files that stay in S3, through external tables defined in a catalog such as the Glue Data Catalog, and can join them with tables stored in the cluster. That lets a warehouse query data lake files, such as older history, without loading them. Plain external tables over files such as CSV or Parquet do not accept UPDATE or DELETE. Only Apache Iceberg tables accept them. Iceberg is an open table format that keeps a record of which files make up the table.",
    "w": [
      "",
      "That is `COPY`, which loads the data into the cluster. Spectrum queries the files where they are.",
      "That is `UNLOAD`, which writes query results out to S3.",
      "Redshift cannot run UPDATE or DELETE on plain external tables. The files in S3 must be rewritten instead. Only Apache Iceberg tables accept these writes."
    ],
    "s": "https://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html",
    "from": [
      "aws-support-prep:an-19"
    ]
  },
  {
    "id": "an-20",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "After a data node failed, an Amazon OpenSearch Service domain shows cluster health \"red\". What does red mean?",
    "o": [
      "All shards are assigned, but the cluster has one node fewer",
      "At least one primary shard is not assigned to a node",
      "Every primary is assigned, but at least one replica is not",
      "The domain is being upgraded, so searches fail for a while"
    ],
    "a": [
      1
    ],
    "e": "Cluster health describes shard assignment. Green means all primary and replica shards are assigned, yellow means every primary is assigned but some replica is not, and red means at least one primary shard is unassigned, so part of the data cannot be searched. While the cluster is red, automated snapshots fail.",
    "w": [
      "All shards assigned is green.",
      "",
      "Unassigned replicas with every primary assigned is yellow, and all data can still be searched.",
      "The health colors describe shard assignment, not upgrades. Red means a primary shard has no node."
    ],
    "s": "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html",
    "from": [
      "aws-support-prep:an-20"
    ]
  },
  {
    "id": "an-21",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Athena query fails with \"Access Denied\" on S3. The user has Athena permissions. Which S3 permissions should you check? (Select 2)",
    "o": [
      "Read access to the S3 location of the table data",
      "Write access to the query result location",
      "Write access to the S3 location of the table data",
      "Permission to delete tables in the Data Catalog"
    ],
    "a": [
      0,
      1
    ],
    "e": "Athena reads and writes S3 with the permissions of the caller, so the caller must be able to read the table data and write the results to the query result location. If the data or the results use a KMS key, the caller also needs that key, and Lake Formation permissions can apply too.",
    "w": [
      "",
      "",
      "A `SELECT` only reads the table data. Athena writes the results to the result location.",
      "Running a query needs read access to table metadata, never permission to delete it."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html#troubleshooting-athena-access-denied-error-when-querying-amazon-s3",
    "from": [
      "aws-support-prep:an-21"
    ]
  },
  {
    "id": "an-22",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which file format and layout problem most often makes Spark, Glue, and Athena jobs slow on S3?",
    "o": [
      "A few large Parquet files",
      "Millions of very small files",
      "Snappy compression",
      "Partitioning by date"
    ],
    "a": [
      1
    ],
    "e": "Each file adds listing and request overhead, and the driver of a Spark or Glue job tracks every file, so millions of tiny files slow queries and can exhaust driver memory. Write larger files in the first place, for example by buffering longer, or combine the small files with a Glue or Spark job.",
    "w": [
      "Large Parquet files are what these engines read best: few requests, and only the needed columns are read.",
      "",
      "Snappy is a fast, light compression and the usual default for Parquet. It is not what slows a job.",
      "Partitioning by date lets queries skip folders. Only partitioning so finely that each folder holds a few tiny files hurts."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    "from": [
      "aws-support-prep:an-22"
    ]
  },
  {
    "id": "an-31",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer turned on job bookmarks for a Glue ETL script, but every run still processes all files. Which two gaps in the script cause this? (Select 2)",
    "o": [
      "The script never calls `job.commit()`",
      "The read step has no `transformation_ctx`",
      "The script writes Parquet instead of CSV",
      "The script reads from S3 instead of a JDBC source"
    ],
    "a": [
      0,
      1
    ],
    "e": "A bookmark is saved by `job.commit()` at the end of the script. Glue uses the `transformation_ctx` name of each source to know which progress belongs to it. If either is missing, the job starts from the beginning. Also check that the maximum concurrency of the job is 1.",
    "w": [
      "",
      "",
      "The output format has no effect on bookmarks.",
      "Bookmarks work with both S3 and JDBC sources."
    ],
    "s": "https://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html#error-job-bookmarks-reprocess-data",
    "from": [
      "support-interview:an-31"
    ]
  },
  {
    "id": "an-32",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Kinesis stream has 20 shards and uses 7% of its total write capacity, but writers still get `ProvisionedThroughputExceededException`. Most records use the same partition key. What is happening?",
    "o": [
      "That key sends its records to one shard, and that shard is over its limit",
      "The stream has too few shards for the total amount of data",
      "The consumers read too slowly, so the shards have filled up",
      "The retention period is too short, so writes are blocked"
    ],
    "a": [
      0
    ],
    "e": "A hash of the partition key picks the shard, so equal keys always go to the same one. A shard accepts 1 MB or 1,000 records per second (as of December 2026). Use a key with many different values, or add a suffix to the busy key if order across those records does not matter. On-demand mode does not solve this either if a single key goes over the limit of one shard.",
    "w": [
      "",
      "The stream uses only 7% of its total. Adding shards does not divide one key.",
      "A slow consumer raises the iterator age. It does not cause write throttling.",
      "Retention decides how long records are kept. It does not limit writes."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html#partition-key",
    "from": [
      "support-interview:an-32"
    ]
  },
  {
    "id": "an-33",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An Athena table uses partition projection with a date range that ends on 2026-11-30. A query for 2026-12-05 returns no rows and no error, although the files are in S3. Why?",
    "o": [
      "The date is outside the projected range, so Athena skips it",
      "The partition for that date is not in the Glue Data Catalog yet",
      "The query was charged the 10 MB minimum, so it stopped early",
      "The files are Parquet, which partition projection cannot read"
    ],
    "a": [
      0
    ],
    "e": "With partition projection, Athena works out the partitions from table properties. A value outside the range simply gives zero rows. Extend the range, or use `NOW` as its end. `MSCK REPAIR TABLE` does not help here, because the catalog's partitions are ignored.",
    "w": [
      "",
      "With partition projection, Athena does not use the partitions in the catalog.",
      "The minimum charge does not stop a query.",
      "Projection works with any file format that Athena reads."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html",
    "from": [
      "support-interview:an-33"
    ]
  },
  {
    "id": "an-34",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A user gets \"Access Denied\" in Athena on a table in a data lake that Lake Formation manages. Their IAM policy allows Athena, Glue and S3 reads. What else must be true?",
    "o": [
      "Lake Formation must also grant the user access to the table",
      "The user must be the owner of the S3 objects",
      "The table must be copied to a Redshift cluster first",
      "The S3 bucket must be open to the public"
    ],
    "a": [
      0
    ],
    "e": "With Lake Formation, a request must pass two checks: IAM and Lake Formation. A correct IAM policy is not enough if the table permission is missing. The user also needs the IAM action `lakeformation:GetDataAccess`, so that the service can get temporary credentials for the data.",
    "w": [
      "",
      "Owning the objects is not needed. Lake Formation gives temporary access to registered locations.",
      "Athena reads the table straight from S3.",
      "It should never be open to the public, and Lake Formation does not need that."
    ],
    "s": "https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-overview.html",
    "from": [
      "support-interview:an-34"
    ]
  },
  {
    "id": "an-35",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An Athena query fails with `HIVE_BAD_DATA: Error parsing field value 'N/A' for field 4`. What does it mean?",
    "o": [
      "A value in the file does not match the column type in the table",
      "The file was deleted while the query was running",
      "The user is not allowed to read column 4",
      "The partition has a different schema than the table"
    ],
    "a": [
      0
    ],
    "e": "Athena applies the table's schema when it reads the file. Here a number column holds the text `N/A`. Declare the column as `string` and convert it in the query with `try_cast`, or clean the data in an ETL step.",
    "w": [
      "",
      "That gives an error such as `HIVE_CANNOT_OPEN_SPLIT`.",
      "A permission problem gives \"Access Denied\" or a missing column, not a parsing error.",
      "That error is `HIVE_PARTITION_SCHEMA_MISMATCH`."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html",
    "from": [
      "support-interview:an-35"
    ]
  },
  {
    "id": "an-36",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An Athena `CREATE TABLE AS SELECT` that partitions its output by day fails with `HIVE_TOO_MANY_OPEN_PARTITIONS` for one year of data. What is the way around it?",
    "o": [
      "Create the table with up to 100 partitions, and then add the rest with `INSERT INTO`",
      "Raise the memory of the Athena workgroup, and then run it again",
      "Run `MSCK REPAIR TABLE` first, so that the partitions already exist",
      "Write CSV instead of Parquet, because CSV has no partition limit"
    ],
    "a": [
      0
    ],
    "e": "One `CREATE TABLE AS SELECT` or `INSERT INTO` statement can write at most 100 partitions. Split the year into several statements, or partition by month if daily partitions would be small.",
    "w": [
      "",
      "Athena SQL has no such memory setting. The limit is the number of partitions.",
      "The limit applies to writing, whether or not the partitions exist.",
      "The limit is the same for every format."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/ctas-insert-into.html",
    "from": [
      "support-interview:an-36"
    ]
  },
  {
    "id": "an-37",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Three separate applications must each read all events of a stream, and one of them must be able to read yesterday's events again. Which service fits, and why?",
    "o": [
      "Kinesis Data Streams, because it stores records for several independent readers",
      "Amazon Data Firehose, because it stores records for several independent readers",
      "Amazon Data Firehose, because it can call three applications in turn",
      "Kinesis Data Streams, because it loads the data into S3 without any code"
    ],
    "a": [
      0
    ],
    "e": "A data stream keeps records for 24 hours by default and for up to 365 days, and each consumer keeps its own position. Yesterday's events may already be older than 24 hours, so extend the retention. Firehose is the simple choice if you only need to load data into S3, Redshift or OpenSearch.",
    "w": [
      "",
      "Firehose delivers records to a destination. Applications do not read from it or replay it.",
      "It delivers to a configured destination, such as S3 or an HTTP endpoint. It has no replay.",
      "Loading into S3 is not what these applications need. They need to read the events themselves, and to read old ones again."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html",
    "from": [
      "support-interview:an-37"
    ]
  },
  {
    "id": "an-38",
    "t": "analytics",
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Five consumer applications read the same Kinesis stream with `GetRecords`. All of them fall behind with read throttling, while writes are fine. Which change gives each application its own read capacity?",
    "o": [
      "Enhanced fan-out with registered consumers",
      "A longer retention period, so slow applications can catch up",
      "A partition key with more distinct values",
      "Record compression with GZIP in each application"
    ],
    "a": [
      0
    ],
    "e": "Ordinary consumers share 2 MB per second for each shard (as of December 2026), so five applications divide it. With enhanced fan-out, each registered consumer gets its own 2 MB per second per shard.",
    "w": [
      "",
      "This gives slow readers more time, but no more capacity.",
      "This spreads writes. All five still share the read limit of each shard.",
      "Consumers receive the records as they were written. This does not add capacity."
    ],
    "s": "https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html",
    "from": [
      "support-interview:an-38"
    ]
  }
]);
