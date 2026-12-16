// Quiz questions, primary topic Databases. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "db-01",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "What is the main purpose of an RDS Multi-AZ DB instance deployment?",
    "o": [
      "To scale read traffic",
      "High availability: a synchronously replicated standby in another Availability Zone takes over on failure",
      "To reduce storage cost",
      "To serve users in another Region with low latency"
    ],
    "a": [
      1
    ],
    "e": "Multi-AZ keeps a synchronously replicated standby in another Availability Zone, and RDS fails over to it automatically when the primary or its Availability Zone fails. In a Multi-AZ DB instance deployment the standby serves no reads, so it adds availability, not read capacity.",
    "w": [
      "Read replicas scale reads; the standby of a Multi-AZ DB instance serves none, unlike the two readers of a Multi-AZ DB cluster.",
      "",
      "The standby is a second full instance with its own storage, so Multi-AZ raises the cost.",
      "The standby sits in another Availability Zone of the same Region, so it does nothing for far-away users; a cross-Region read replica can."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html",
    "from": [
      "aws-support-prep:db-01"
    ]
  },
  {
    "id": "db-02",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "How does an RDS read replica receive changes from its source?",
    "o": [
      "Synchronous replication",
      "Asynchronous replication, so the replica can lag behind",
      "Nightly snapshot restore",
      "S3 export"
    ],
    "a": [
      1
    ],
    "e": "Read replicas use the engine's asynchronous replication: the source confirms each write without waiting for the replica. A replica can therefore lag, so a read right after a write may return old data.",
    "w": [
      "Synchronous replication is what a Multi-AZ standby gets, while a read replica's source confirms writes without waiting for the replica.",
      "",
      "Snapshots are backups that restore to new instances, while a read replica keeps applying changes as they happen.",
      "Exporting snapshot data to S3 is for analysis with tools such as Athena and does not keep a running replica current."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html",
    "from": [
      "aws-support-prep:db-02"
    ]
  },
  {
    "id": "db-03",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An application on EC2 cannot connect to a new RDS for PostgreSQL instance in the same VPC. The client reports `Connection timed out` on port 5432. What should you check first?",
    "o": [
      "The database password",
      "The security group inbound rule for port 5432 from the application, then the network ACLs",
      "The `max_connections` parameter",
      "Whether the endpoint answers ping"
    ],
    "a": [
      1
    ],
    "e": "A timeout means no reply came back: something dropped the packets, most often a security group without an inbound rule for the database port (5432 for PostgreSQL, 3306 for MySQL, 1433 for SQL Server). Password and connection-limit errors come from the database itself, so they prove the network path works.",
    "w": [
      "A wrong password returns an authentication error from the database, which proves the network path works, while a timeout means no reply at all.",
      "",
      "At its connection limit PostgreSQL answers with `too many clients already`, so the server replies, unlike in a timeout.",
      "RDS does not answer ping at all, so test the port itself instead, for example with `nc -zv`."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.Troubleshooting.html",
    "from": [
      "aws-support-prep:db-03"
    ]
  },
  {
    "id": "db-04",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A MySQL application on RDS logs error 1040, `Too many connections`. Which actions address it? (Select 2)",
    "o": [
      "Use connection pooling, for example RDS Proxy, and close idle connections",
      "Raise `max_connections` or move to a larger instance class with more memory",
      "Turn on Multi-AZ",
      "Shorten the backup window"
    ],
    "a": [
      0,
      1
    ],
    "e": "The instance reached `max_connections`, whose RDS default grows with the memory of the instance class. Pool and reuse connections and close idle or leaked ones first, then raise the limit or the instance size if the load is real.",
    "w": [
      "",
      "",
      "The Multi-AZ standby accepts no connections, so the limit on the primary stays the same.",
      "The backup window only sets when the daily backup runs and does not change the connection limit."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html#USER_ConnectToInstance.max_connections",
    "from": [
      "aws-support-prep:db-04"
    ]
  },
  {
    "id": "db-34",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An app on RDS for MySQL fails with `Too many connections` a few hours after every restart. `DatabaseConnections` climbs steadily, even while traffic falls, and drops only when the app servers restart. What is the likely cause?",
    "o": [
      "The application opens connections and never closes them (a connection leak)",
      "The instance class is too small for the traffic",
      "A security group rule blocks new connections",
      "Replica lag on a read replica"
    ],
    "a": [
      0
    ],
    "e": "`DatabaseConnections` counts client connections to the instance. A count that rises while traffic falls, and drops back only when the app restarts, means connections are opened and never closed or returned to a pool. Fix the code, and let the server close idle connections sooner, for example with a lower `wait_timeout`.",
    "w": [
      "",
      "Traffic falls while connections keep rising, so load does not explain it, and a bigger class with a higher limit only delays the errors.",
      "A blocking rule would make new connections time out, so the count could not keep rising.",
      "Replica lag measures how far a replica is behind and does not add client connections to the primary."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-metrics.html",
    "from": [
      "aws-support-prep:db-34"
    ]
  },
  {
    "id": "db-25",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A customer must be able to undo mistakes from the last two weeks on an RDS for MySQL database, and auditors require a monthly backup kept for seven years. What should they set up?",
    "o": [
      "Automated backups with a 14-day retention period, plus manual snapshots or AWS Backup for the seven-year copies",
      "Automated backups with a seven-year retention period",
      "A read replica in another Region as the seven-year copy",
      "Multi-AZ, because the standby keeps a second copy of the data"
    ],
    "a": [
      0
    ],
    "e": "Automated backups give point-in-time recovery within their retention period, which can be at most 35 days. Long-term copies need snapshots, which stay until you delete them, or AWS Backup, which keeps them as long as its backup plan says. Replicas and standbys copy every change, mistakes included, so they are not backups.",
    "w": [
      "",
      "Automated backup retention can be at most 35 days, so it cannot hold seven years of backups.",
      "A read replica copies every change, including a bad `DELETE`, so it cannot bring old data back.",
      "The standby receives every write, mistakes included, and cannot be restored from; Multi-AZ protects against instance or Availability Zone failure."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html",
    "from": [
      "aws-support-prep:db-25"
    ]
  },
  {
    "id": "db-06",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A customer ran a bad `DELETE` at 14:05 and wants the data as it was at 14:00. What does RDS point-in-time recovery do?",
    "o": [
      "Rewinds the existing instance in place",
      "Creates a new DB instance restored to the chosen time",
      "Restores only the affected table into the same instance",
      "Replays the delete in reverse"
    ],
    "a": [
      1
    ],
    "e": "Point-in-time recovery builds a new DB instance from the automated backups and transaction logs, and the original keeps running unchanged. The customer then copies the lost rows back or points the application at the new instance.",
    "w": [
      "Point-in-time recovery never rewinds the existing instance; every restore, from a backup or a snapshot, creates a new instance.",
      "",
      "RDS restores whole DB instances, not single tables, so to recover one table you restore a new instance and copy the table back.",
      "RDS has no undo for a committed `DELETE`; recovery comes from backups and logs taken before it."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html",
    "from": [
      "aws-support-prep:db-06"
    ]
  },
  {
    "id": "db-07",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An RDS instance is in the `storage-full` state. What should the customer do, and how can they prevent it?",
    "o": [
      "Reboot the instance. Prevent it with Multi-AZ",
      "Increase allocated storage. Prevent it with storage autoscaling and a CloudWatch alarm on FreeStorageSpace",
      "Delete the parameter group. Prevent it with read replicas",
      "Change the master password. Prevent it with IAM authentication"
    ],
    "a": [
      1
    ],
    "e": "An instance that runs out of storage might no longer be available until it gets more allocated storage. Storage autoscaling grows storage before it runs out, up to a maximum you set, and a CloudWatch alarm on FreeStorageSpace warns early.",
    "w": [
      "A reboot frees no space, and the Multi-AZ standby holds the same data, so it is just as full.",
      "",
      "A parameter group holds engine settings, not data, and a read replica copies the data, so neither frees space.",
      "Passwords and IAM authentication control who can sign in and have nothing to do with disk space."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html#CHAP_Troubleshooting.Storage",
    "from": [
      "aws-support-prep:db-07"
    ]
  },
  {
    "id": "db-08",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A customer changed a static parameter in a DB parameter group. The new value is not in effect. Why?",
    "o": [
      "Static parameters need a reboot of the DB instance to apply",
      "Parameter groups apply only to new instances",
      "Static parameters cannot be changed",
      "The change needs a Multi-AZ failover test"
    ],
    "a": [
      0
    ],
    "e": "Dynamic parameters apply at once, but static parameters apply only after the DB instance reboots, and RDS does not reboot it for you, not even in the maintenance window. Until then the instance shows its parameter group as `pending-reboot`.",
    "w": [
      "",
      "A parameter group applies to the instances already using it, and dynamic changes reach them at once.",
      "You can change static parameters in a custom parameter group; only the default parameter groups cannot be modified.",
      "No failover test is needed, because a plain reboot applies the change, and with Multi-AZ you can reboot without failing over."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/parameter-groups-overview.html",
    "from": [
      "aws-support-prep:db-08"
    ]
  },
  {
    "id": "db-09",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "Replica lag keeps growing on an RDS MySQL read replica. Which cause is common?",
    "o": [
      "The replica is in the same Availability Zone",
      "Heavy or long-running writes on the source, or a replica that is smaller or busier than the source",
      "Deletion protection is on for the source",
      "The source uses gp3 storage"
    ],
    "a": [
      1
    ],
    "e": "MySQL replication is asynchronous, so the replica falls behind whenever the source writes faster than the replica can apply the changes, for example during heavy or long transactions, or on a replica smaller than its source. Watch the `ReplicaLag` metric.",
    "w": [
      "Replicas can be in any Availability Zone, and lag comes from how fast changes are applied, not from where the replica sits.",
      "",
      "Deletion protection only blocks deleting the instance and has no effect on replication.",
      "gp3 is an ordinary storage type for source and replica alike and does not by itself make lag grow."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html#CHAP_Troubleshooting.MySQL.ReplicaLag",
    "from": [
      "aws-support-prep:db-09"
    ]
  },
  {
    "id": "db-26",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An Aurora MySQL cluster has a single DB instance, the writer. When its host failed, no data was lost, but the database stayed unavailable until the instance recovered. What shortens such outages?",
    "o": [
      "Add an Aurora Replica in another Availability Zone, so Aurora can promote it",
      "Nothing: the cluster volume already keeps six copies of the data across three Availability Zones",
      "Connect the application through the reader endpoint",
      "Increase the backup retention period"
    ],
    "a": [
      0
    ],
    "e": "The cluster volume keeps six copies of the data across three Availability Zones, which protects the data but not the single writer instance. With an Aurora Replica, Aurora fails over by promoting it, which is much faster than recreating the writer.",
    "w": [
      "",
      "The six copies protect the data, not the instance, so with no replica the cluster is unavailable until the writer recovers.",
      "With no Aurora Replicas, the reader endpoint connects to the writer, so it fails along with it.",
      "Backups restore data after loss or mistakes but do not keep an instance ready to take over."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html",
    "from": [
      "aws-support-prep:db-26"
    ]
  },
  {
    "id": "db-11",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "Which Aurora endpoint should an application use for writes, so it keeps working after a failover?",
    "o": [
      "The instance endpoint of the current writer",
      "The cluster (writer) endpoint",
      "The reader endpoint",
      "The S3 endpoint"
    ],
    "a": [
      1
    ],
    "e": "The cluster endpoint always points to the current writer, so after a failover it leads to the newly promoted instance. The reader endpoint balances connections across Aurora Replicas, and an instance endpoint stays with one instance even after it stops being the writer.",
    "w": [
      "An instance endpoint stays with one instance, which after a failover may be a read-only replica, so writes to it fail.",
      "",
      "The reader endpoint spreads connections across read-only Aurora Replicas, so writes through it fail.",
      "An S3 endpoint lets a VPC reach Amazon S3 privately and has nothing to do with the database."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html",
    "from": [
      "aws-support-prep:db-11"
    ]
  },
  {
    "id": "db-32",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A mobile game stores each player's profile and progress and always reads and writes them by `player_id`. Players may grow from thousands to millions, and the game never joins tables. Which database fits best?",
    "o": [
      "A key-value NoSQL database such as DynamoDB",
      "A relational database such as RDS for MySQL",
      "A data warehouse such as Amazon Redshift"
    ],
    "a": [
      0
    ],
    "e": "Lookups by one key, growth to huge scale and no joins are the signs of a key-value workload, which DynamoDB serves with steady, fast responses by spreading data across partitions. Relational databases fit joins, ad hoc queries and transactions across tables, and warehouses fit analytics.",
    "w": [
      "",
      "Its strengths, joins and ad hoc queries, are not needed here, and its single primary scales mainly by moving to bigger hardware.",
      "A warehouse answers large analytical queries in seconds or minutes, not millions of small, fast reads and writes."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SQLtoNoSQL.WhyDynamoDB.html",
    "from": [
      "aws-support-prep:db-32"
    ]
  },
  {
    "id": "db-12",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A DynamoDB table uses provisioned capacity. How many read capacity units does one strongly consistent read per second of an 8 KB item need?",
    "o": [
      "1",
      "2",
      "4",
      "8"
    ],
    "a": [
      1
    ],
    "e": "One RCU covers one strongly consistent read per second of up to 4 KB, and item size rounds up to the next 4 KB, so an 8 KB item needs 2 RCUs. An eventually consistent read costs half, and a transactional read twice as much.",
    "w": [
      "One RCU covers only 4 KB of strongly consistent reading per second, and this item is 8 KB.",
      "",
      "Four is what a transactional read of this item would cost, because transactional reads cost twice as much.",
      "Eight counts 1 KB units, which is how writes are measured, not reads."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html",
    "from": [
      "aws-support-prep:db-12"
    ]
  },
  {
    "id": "db-27",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "Writes to a DynamoDB table in provisioned mode throttle, although the table uses well under its provisioned write capacity and the writes spread evenly over many partition key values. The table has a global secondary index with much less write capacity than the table. What is the likely cause?",
    "o": [
      "The index cannot keep up with the updates, so DynamoDB throttles the table writes (GSI back pressure)",
      "A hot partition in the table",
      "The table needs more provisioned write capacity",
      "Some items are larger than 400 KB"
    ],
    "a": [
      0
    ],
    "e": "Every table write that changes indexed attributes also writes to the GSI and uses the index's own write capacity. When the index runs short, DynamoDB throttles the writes to the table, and the exception names the index. Give each GSI at least the table's write capacity.",
    "w": [
      "",
      "Writes spread evenly over many partition key values, so no table partition is overloaded.",
      "The table uses well under its provisioned capacity, so adding more to the table changes nothing.",
      "An item over 400 KB is rejected outright, not throttled, and only that one write fails."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html",
    "from": [
      "aws-support-prep:db-27"
    ]
  },
  {
    "id": "db-14",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "Reads on a DynamoDB table throttle with the reason `TableReadKeyRangeThroughputExceeded`, although total consumed capacity is far below provisioned capacity. What is the likely cause?",
    "o": [
      "The provisioned read capacity of the table is too low",
      "A hot partition: most requests hit a few partition key values",
      "The table uses eventually consistent reads",
      "The items are smaller than 1 KB"
    ],
    "a": [
      1
    ],
    "e": "A key range throttling reason means one partition passed its own throughput limit while the table as a whole has capacity to spare. That happens when a few partition key values get most of the traffic, so spread the load with a higher-cardinality key or cache the hot items.",
    "w": [
      "Consumed capacity is far below provisioned, so the table total is not the limit; one partition is.",
      "",
      "Eventually consistent reads cost half as much as strongly consistent ones, so they lower the load rather than cause throttling.",
      "Small items use the fewest capacity units, and item size does not concentrate traffic on one partition."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/troubleshooting-throttling-diagnostics.html",
    "from": [
      "aws-support-prep:db-14"
    ]
  },
  {
    "id": "db-28",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A DynamoDB table `Orders` with partition key `order_id` is already in production. The app now needs all orders of one customer by `customer_id`, quickly and often. What should the team add?",
    "o": [
      "A global secondary index with partition key `customer_id`",
      "A local secondary index on `customer_id`",
      "A `Scan` with a filter on `customer_id`",
      "Strongly consistent reads"
    ],
    "a": [
      0
    ],
    "e": "A global secondary index can use a different partition key from the table and can be added to an existing table, so a `Query` on the index reads just that customer's orders. Reads from a GSI are eventually consistent.",
    "w": [
      "",
      "A local secondary index keeps the table's partition key, `order_id`, with a different sort key, and must be created with the table.",
      "A `Scan` reads every item and filters afterwards, so it gets slower and costlier as the table grows and suits only rare jobs.",
      "Consistency decides how fresh a read is; looking items up by another attribute needs a secondary index."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html",
    "from": [
      "aws-support-prep:db-28"
    ]
  },
  {
    "id": "db-17",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "Which DynamoDB capacity mode fits a new application with unknown, spiky traffic?",
    "o": [
      "Provisioned with no auto scaling",
      "On-demand",
      "Reserved capacity",
      "Standard-IA table class"
    ],
    "a": [
      1
    ],
    "e": "On-demand mode bills per request and adapts to traffic without capacity planning, which suits unknown or spiky loads. Provisioned mode with auto scaling fits steady, predictable traffic and usually costs less there.",
    "w": [
      "Fixed capacity throttles the spikes and is paid for even when traffic is quiet.",
      "",
      "Reserved capacity is a discount for committing to steady provisioned capacity, the opposite of unknown traffic.",
      "A table class trades storage cost against request cost for rarely read data and does not change how traffic is handled."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html",
    "from": [
      "aws-support-prep:db-17"
    ]
  },
  {
    "id": "db-33",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A retailer runs its order system on RDS for PostgreSQL. Analysts want reports that scan and aggregate five years of sales, and running them on the order database slows checkout. Which kind of database is built for these reports?",
    "o": [
      "A data warehouse such as Amazon Redshift, loaded from the order database",
      "A key-value NoSQL database such as DynamoDB",
      "The standby of a Multi-AZ DB instance"
    ],
    "a": [
      0
    ],
    "e": "Checkout is OLTP: many small, fast transactions. The reports are OLAP: few large queries over years of data, which a warehouse runs fast by storing data by column and spreading each query across nodes, away from the order database.",
    "w": [
      "",
      "DynamoDB serves fast reads and writes of single items by key and is not built for joins and aggregations over years of data.",
      "The standby of a Multi-AZ DB instance serves no queries at all; it only takes over when the primary fails."
    ],
    "s": "https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/",
    "from": [
      "aws-support-prep:db-33"
    ]
  },
  {
    "id": "db-20",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "A query that filters on `customer_id` is slow. `EXPLAIN` shows a sequential scan of 50 million rows. What is the usual first fix?",
    "o": [
      "Add an index on `customer_id`",
      "Turn on Multi-AZ",
      "Increase the backup retention period",
      "Add a read replica"
    ],
    "a": [
      0
    ],
    "e": "A sequential scan reads every row, which is slow when the filter matches only a few of them. An index on the filter column lets the engine go straight to the matching rows, and `EXPLAIN` shows which plan it chose.",
    "w": [
      "",
      "Multi-AZ adds a standby for failover, and the same full scan would run on whichever instance is primary.",
      "Backup retention decides how long backups are kept and does not change how a query reads data.",
      "A replica would run the same full scan on another instance, which moves the load but does not speed up the query."
    ],
    "s": "https://www.postgresql.org/docs/current/using-explain.html",
    "from": [
      "aws-support-prep:db-20"
    ]
  },
  {
    "id": "db-30",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An order service on RDS for MySQL sometimes fails with error 1213, `Deadlock found when trying to get lock; try restarting transaction`. What happened, and what should the application do?",
    "o": [
      "Two transactions waited for each other's locks and MySQL rolled one back. Retry it, and take locks in the same order everywhere",
      "The instance reached `max_connections`. Raise the limit",
      "The read replica fell behind. Wait until replica lag is 0",
      "The instance is short of CPU. Move to a larger instance class"
    ],
    "a": [
      0
    ],
    "e": "A deadlock is a cycle of lock waits. InnoDB detects it and rolls back one transaction, the victim, so the other can finish. The fix is in the application: retry the rolled-back transaction, keep transactions short, and take locks in a consistent order.",
    "w": [
      "",
      "The connection limit gives error 1040, `Too many connections`, when a client connects, while error 1213 comes from two running transactions.",
      "Replica lag delays reads on a replica and does not cause lock conflicts on the source, where the orders are written.",
      "A deadlock is a lock cycle, not a capacity problem, so more CPU or memory does not break it."
    ],
    "s": "https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks.html",
    "from": [
      "aws-support-prep:db-30"
    ]
  },
  {
    "id": "db-22",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "What does RDS Proxy do?",
    "o": [
      "Encrypts snapshots",
      "Pools and shares database connections, which helps applications that open many short connections such as Lambda functions",
      "Converts SQL to NoSQL",
      "Replicates data across Regions"
    ],
    "a": [
      1
    ],
    "e": "RDS Proxy keeps a pool of database connections and shares them among many clients, so bursts of short connections, such as from Lambda functions, do not exhaust `max_connections`. It also keeps client connections open during a failover, which shortens the outage.",
    "w": [
      "Snapshots of an encrypted instance are encrypted with its KMS key, and RDS Proxy has nothing to do with snapshots.",
      "",
      "No service converts SQL to NoSQL; moving data to DynamoDB is a migration, for example with AWS DMS.",
      "Cross-Region copies come from cross-Region read replicas or Aurora global databases, not from a proxy."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html",
    "from": [
      "aws-support-prep:db-22"
    ]
  },
  {
    "id": "db-31",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "An AWS DMS task copies RDS for MySQL to Aurora MySQL with a full load and then ongoing replication. The full load succeeds, but ongoing replication fails because the binary log it needs is not available. What should the customer fix on the source?",
    "o": [
      "Binary logging: turn on automated backups, set `binlog_format` to `ROW`, and keep binary logs long enough for DMS to read them",
      "Turn on Multi-AZ for the target",
      "Create a read replica of the source",
      "Open the source security group to the replication instance"
    ],
    "a": [
      0
    ],
    "e": "Ongoing replication is change data capture: DMS reads committed changes from the source's binary log and applies them to the target. On RDS for MySQL, automated backups turn binary logging on, and RDS purges the logs quickly unless you raise `binlog retention hours`.",
    "w": [
      "",
      "Multi-AZ on the target protects the target's availability and has nothing to do with reading the source's log.",
      "DMS needs no read replica, because it reads the binary log of the instance it connects to.",
      "The full load already read every table from the source, so the network path and security group work."
    ],
    "s": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html",
    "from": [
      "aws-support-prep:db-31"
    ]
  },
  {
    "id": "db-24",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "q": "CPU on an RDS PostgreSQL instance is at 100%. Which tool shows the SQL statements that cause the load?",
    "o": [
      "AWS CloudTrail",
      "Amazon CloudWatch Database Insights (database load by SQL and wait event), the successor to Performance Insights",
      "AWS Config",
      "Enhanced Monitoring"
    ],
    "a": [
      1
    ],
    "e": "Database Insights charts database load and breaks it down by SQL statement, wait event, host and user, so it shows which statements use the CPU. It replaced the Performance Insights dashboard, which reached end of life on July 31, 2026.",
    "w": [
      "CloudTrail records AWS API calls, such as who modified the instance, not the SQL running inside it.",
      "",
      "AWS Config records how resource configurations change over time and shows nothing about queries.",
      "Enhanced Monitoring shows operating system metrics and processes, so it shows that the engine uses the CPU, not which SQL does."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DatabaseInsights.html",
    "from": [
      "aws-support-prep:db-24"
    ]
  }
]);
