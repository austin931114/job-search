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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "What is the main purpose of an RDS Multi-AZ DB instance deployment?",
    "o": [
      "Read scaling, with a standby in another Availability Zone that answers part of the queries",
      "High availability, with a standby in another Availability Zone that takes over on failure",
      "Lower storage cost, with one volume that both instances share",
      "Low latency, with a second copy close to users in another Region"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "How does an RDS read replica receive changes from its source?",
    "o": [
      "Synchronous replication, so each write waits for the replica",
      "Asynchronous replication, so the replica can lag behind",
      "A nightly restore of the source's latest snapshot",
      "An hourly export of changed rows through Amazon S3"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An application on EC2 cannot connect to a new RDS for PostgreSQL instance in the same VPC. The client reports `Connection timed out` on port 5432. What should you check first?",
    "o": [
      "The user name and password in the application's settings",
      "The inbound rules of the database's security group",
      "The `max_connections` value in the instance's parameter group",
      "The endpoint's answer to a ping from the application server"
    ],
    "a": [
      1
    ],
    "e": "A timeout means no reply came back: something dropped the packets, most often a security group without an inbound rule for the database port (5432 for PostgreSQL, 3306 for MySQL, 1433 for SQL Server). The rule must allow that port from the application. If it does, check the network ACLs next. Password and connection-limit errors come from the database itself, so they prove the network path works.",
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A MySQL application on RDS logs error 1040, `Too many connections`. Which actions address it? (Select 2)",
    "o": [
      "Add connection pooling, for example with RDS Proxy",
      "Raise `max_connections`, or use a larger instance class",
      "Turn on Multi-AZ, so that the standby takes half of them",
      "Shorten the backup window, which holds connections open"
    ],
    "a": [
      0,
      1
    ],
    "e": "The instance reached `max_connections`, whose RDS default grows with the memory of the instance class. Pool and reuse connections and close idle or leaked ones first, then raise the limit or the instance size if the load is real.",
    "w": [
      "",
      "",
      "The standby of a Multi-AZ DB instance accepts no connections, so the limit on the primary stays the same. Only a Multi-AZ DB cluster has standbys that serve reads.",
      "The backup window only sets when the daily backup runs. It holds no connections open and does not change the connection limit."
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An app on RDS for MySQL fails with `Too many connections` a few hours after every restart. `DatabaseConnections` climbs steadily, even while traffic falls, and drops only when the app servers restart. What is the likely cause?",
    "o": [
      "The app does not close the connections it opens",
      "The instance class is too small for the number of users",
      "A security group rule blocks new connections to the database",
      "A read replica is lagging, so connections pile up on the primary"
    ],
    "a": [
      0
    ],
    "e": "`DatabaseConnections` counts client connections to the instance. A count that rises while traffic falls, and drops back only when the app restarts, means a connection leak: connections are opened and never closed or returned to a pool. Fix the code, and let the server close idle connections sooner, for example with a lower `wait_timeout`.",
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A customer must be able to undo mistakes from the last two weeks on an RDS for MySQL database, and auditors require a monthly backup kept for seven years. What should they set up?",
    "o": [
      "Automated backups kept for 14 days, plus monthly manual snapshots kept for seven years",
      "Automated backups with a seven-year retention period, which covers mistakes and audits alike",
      "A read replica in another Region that serves as the seven-year copy",
      "Multi-AZ, because the standby in another zone keeps a second copy of the data"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An RDS instance is in the `storage-full` state. What should the customer do, and how can they prevent it?",
    "o": [
      "Reboot the instance to clear its storage. Prevent it with Multi-AZ",
      "Increase the allocated storage. Prevent it with storage autoscaling",
      "Delete old automated backups to free storage. Prevent it with a shorter retention period",
      "Move to a larger instance class. Prevent it with a CPU alarm"
    ],
    "a": [
      1
    ],
    "e": "An instance that runs out of storage might no longer be available until it gets more allocated storage. Storage autoscaling grows storage before it runs out, up to a maximum you set, and a CloudWatch alarm on FreeStorageSpace warns early.",
    "w": [
      "RDS reboots only an instance that is `available`, and a reboot adds no storage. The Multi-AZ standby holds the same data, so it is just as full.",
      "",
      "RDS keeps automated backups in Amazon S3, so deleting them frees no space on the instance's own storage.",
      "The instance class sets CPU and memory. Allocated storage is a separate setting, so the instance stays just as full."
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A customer changed a static parameter in a DB parameter group. The new value is not in effect. Why?",
    "o": [
      "Static parameters need a reboot of the DB instance to apply",
      "A changed parameter group applies only to instances created afterwards",
      "Static parameters are read-only, so RDS ignored the change",
      "The change needs a Multi-AZ failover test to take effect"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "Replica lag keeps growing on an RDS MySQL read replica. Which cause is common?",
    "o": [
      "The replica is in the same Availability Zone as the source",
      "The replica is too small for the source's write load",
      "Deletion protection is on for the source, which slows replication",
      "The source and the replica both use gp3 storage volumes"
    ],
    "a": [
      1
    ],
    "e": "MySQL replication is asynchronous, so the replica falls behind whenever the source writes faster than the replica can apply the changes, for example during heavy or long transactions, or on a replica that is smaller or busier than its source. Watch the `ReplicaLag` metric.",
    "w": [
      "A replica can be in any Availability Zone, and sharing the source's zone does not slow it down. Location matters only across Regions, where the longer network path adds lag.",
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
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
    "imp": {
      "support": "less"
    },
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
    "imp": {
      "support": "skip"
    },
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
    "imp": {
      "support": "less"
    },
    "q": "Writes to a DynamoDB table in provisioned mode throttle, although the table uses well under its provisioned write capacity and the writes spread evenly over many partition key values. The table has a global secondary index with much less write capacity than the table. What is the likely cause?",
    "o": [
      "The index is short of write capacity, so DynamoDB throttles the table's writes",
      "A hot partition in the table gets most of the writes",
      "The table needs more provisioned write capacity, because each write also updates the index",
      "Some items are larger than 400 KB, so DynamoDB throttles them"
    ],
    "a": [
      0
    ],
    "e": "Every table write that changes indexed attributes also writes to the GSI and uses the index's own write capacity. When the index runs short, DynamoDB throttles the writes to the table, and the exception names the index. This is called GSI back pressure. Give each GSI at least the table's write capacity.",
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
    "imp": {
      "support": "less"
    },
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
    "imp": {
      "support": "less"
    },
    "q": "A DynamoDB table `Orders` with partition key `order_id` is already in production. The app now needs all orders of one customer by `customer_id`, quickly and often. What should the team add?",
    "o": [
      "A global secondary index with partition key `customer_id`",
      "A local secondary index with sort key `customer_id`",
      "A parallel `Scan` of the table with a filter on `customer_id`",
      "Strongly consistent reads for queries on `customer_id`"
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
    "imp": {
      "support": "less"
    },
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
    "imp": {
      "support": "less"
    },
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An order service on RDS for MySQL sometimes fails with error 1213, `Deadlock found when trying to get lock; try restarting transaction`. What happened, and what should the application do?",
    "o": [
      "Two transactions waited for each other's locks. Retry the failed one",
      "The transaction found no free connection. Raise `max_connections` in the parameter group",
      "The read replica held a lock because it fell behind. Wait until replica lag is 0",
      "The instance is short of CPU, so transactions time out. Move to a larger instance class"
    ],
    "a": [
      0
    ],
    "e": "A deadlock is a cycle of lock waits. InnoDB detects it and rolls back one transaction, the victim, so the other can finish. The fix is in the application: retry the rolled-back transaction, keep transactions short, and take locks in a consistent order.",
    "w": [
      "",
      "The connection limit gives error 1040, `Too many connections`, when a client connects, while error 1213 comes from two running transactions.",
      "Replica lag means that a replica returns older data. It does not cause lock conflicts on the source, where the orders are written.",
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "What does RDS Proxy do?",
    "o": [
      "Encrypts snapshots with a customer managed KMS key",
      "Pools and shares database connections among many clients",
      "Caches the results of frequent queries in memory",
      "Replicates data to a second Region and sends reads to the closest copy"
    ],
    "a": [
      1
    ],
    "e": "RDS Proxy keeps a pool of database connections and shares them among many clients, so bursts of short connections, such as from Lambda functions, do not exhaust `max_connections`. It also keeps client connections open during a failover, which shortens the outage.",
    "w": [
      "Snapshots of an encrypted instance are encrypted with its KMS key, and RDS Proxy has nothing to do with snapshots.",
      "",
      "RDS Proxy passes each query on to the database and keeps no results. Caching is a job for a service such as ElastiCache.",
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
    "imp": {
      "support": "less"
    },
    "q": "An AWS DMS task copies RDS for MySQL to Aurora MySQL with a full load and then ongoing replication. The full load succeeds, but ongoing replication fails because the binary log it needs is not available. What should the customer fix on the source?",
    "o": [
      "Turn on automated backups and keep the binary logs long enough for DMS",
      "Turn on Multi-AZ, so that a standby keeps a copy of the binary log",
      "Create a read replica of the source in the same Region",
      "Open the source's security group so that the replication instance can read the binary log"
    ],
    "a": [
      0
    ],
    "e": "Ongoing replication is change data capture: DMS reads committed changes from the source's binary log and applies them to the target. On RDS for MySQL, automated backups turn binary logging on, and RDS purges the logs quickly unless you raise `binlog retention hours`. DMS also needs `binlog_format` set to `ROW`.",
    "w": [
      "",
      "Multi-AZ adds a standby for failover. On RDS for MySQL, automated backups turn binary logging on, and a retention setting decides how long the logs stay.",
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "CPU on an RDS PostgreSQL instance is at 100%. Which tool shows the SQL statements that cause the load?",
    "o": [
      "CloudTrail event history",
      "CloudWatch Database Insights",
      "AWS Config advanced queries",
      "Amazon RDS Enhanced Monitoring"
    ],
    "a": [
      1
    ],
    "e": "Database Insights charts database load and breaks it down by SQL statement, wait event, host and user, so it shows which statements use the CPU. It replaced the Performance Insights dashboard in mid-2026. The Performance Insights API still works (as of December 2026).",
    "w": [
      "CloudTrail records AWS API calls, such as who modified the instance, not the SQL running inside it.",
      "",
      "AWS Config records how resource configurations change over time. Its advanced queries search the current configurations, not the SQL that a database runs.",
      "Enhanced Monitoring shows operating system metrics and processes, so it shows that the engine uses the CPU, not which SQL does."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DatabaseInsights.html",
    "from": [
      "aws-support-prep:db-24"
    ]
  },
  {
    "id": "db-40",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "The app hangs for everyone, and CPU is at 3%. Which session started it?",
    "x": " pid  | state               | waiting_for | open_for | query\n 4412 | idle in transaction | {}          | 00:24:10 | UPDATE customers SET ...\n 4530 | active              | {4412}      | 00:19:02 | ALTER TABLE customers ...\n 4541 | active              | {4530}      | 00:18:55 | SELECT * FROM customers ...\n 4542 | active              | {4530}      | 00:18:51 | SELECT * FROM customers ...",
    "o": [
      "4412, the one with the `UPDATE`",
      "4530, the one with the `ALTER TABLE`",
      "4541, the `SELECT` that has waited longest",
      "None of them, because the CPU is not busy"
    ],
    "a": [
      0
    ],
    "e": "Follow the line to its head: 4541 and 4542 wait for 4530, and 4530 waits for 4412. 4412 waits for nobody. It is `idle in transaction`: its update is done, but it never committed, so it keeps its locks. Find its owner first. Low CPU fits, because waiting sessions do no work.",
    "w": [
      "",
      "It blocks the others only because it is blocked itself. Cancelling it can be good first aid, but the line started with 4412.",
      "It is a victim at the end of the line. Ending it changes nothing for the others.",
      "Low CPU with many stuck users is the typical sign of a lock."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-info.html",
    "from": [
      "support-db:db-40"
    ]
  },
  {
    "id": "db-41",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A report got slow after last night's load. What do you try first?",
    "x": "Nested Loop  (cost=0.43..8.46 rows=1 width=12) (actual time=0.03..41250.7 rows=200000 loops=1)\n  ->  Index Scan using events_day_idx on events  (rows=1) (actual rows=200000 loops=1)\n  ->  Index Scan using users_pkey on users  (rows=1) (actual rows=1 loops=200000)",
    "o": [
      "Run `ANALYZE events`, and look at the plan again",
      "Add an index on `users`, so that the lookup gets faster",
      "Move the database to a server with more memory",
      "Rewrite the join as a subquery in the `WHERE`"
    ],
    "a": [
      0
    ],
    "e": "The database expected 1 row and got 200,000, so its statistics do not know about last night's rows. For one row, a lookup per row is a good plan. For 200,000 it is not. `ANALYZE` refreshes the statistics, blocks no reads or writes, and usually takes seconds. Then make it the last step of the load.",
    "w": [
      "",
      "The lookup in `users` already uses an index. The problem is that it runs 200,000 times.",
      "The bad plan would stay, only on a more expensive server.",
      "The planner would still guess one row, so it would likely choose the same way."
    ],
    "s": "https://www.postgresql.org/docs/current/planner-stats.html",
    "from": [
      "support-db:db-41"
    ]
  },
  {
    "id": "db-42",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "How much time did this step take in total?",
    "x": "->  Index Scan using prices_pkey on prices  (cost=0.42..0.45 rows=1 width=8) (actual time=0.004..0.040 rows=1 loops=250000)",
    "o": [
      "About 10 seconds",
      "0.04 milliseconds",
      "About 1 second",
      "You cannot tell without the cost"
    ],
    "a": [
      0
    ],
    "e": "The time in a plan is the average for one loop. 0.040 ms times 250,000 loops is 10,000 ms, so 10 seconds. A step that looks tiny can be the most expensive one. Ask why it ran so often.",
    "w": [
      "",
      "That is one loop. The step ran 250,000 times.",
      "That would be 0.004 ms per loop. The first number is the time until the first row, the second one the time until the last row.",
      "Cost is the planner's own unit. The real time comes from `actual time` and `loops`."
    ],
    "s": "https://www.postgresql.org/docs/current/using-explain.html",
    "from": [
      "support-db:db-42"
    ]
  },
  {
    "id": "db-43",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "One customer's page is slow, everyone else's is fast. The query is `WHERE account_id = 500 ORDER BY created_at DESC LIMIT 20`. What helps most?",
    "x": "Limit  (actual time=912.4..912.4 rows=20 loops=1)\n  ->  Index Scan Backward using tickets_created_idx on tickets  (actual rows=20 loops=1)\n        Filter: (account_id = 500)\n        Rows Removed by Filter: 1979980",
    "o": [
      "An index on `(account_id, created_at)`",
      "An index on `(created_at, account_id)`",
      "A smaller `LIMIT`, such as 10 and not 20",
      "`VACUUM FULL`, to make the table smaller"
    ],
    "a": [
      0
    ],
    "e": "The database walks from the newest ticket back and throws away 1,979,980 rows of other accounts until it has 20 for this one. With the account first in the index, it goes straight to this account, and the rows are already in order of time.",
    "w": [
      "",
      "It helps a little. The time still comes first, so it walks through everyone's entries again, only inside the index.",
      "It would stop a little earlier, but it still has to pass the tickets of all others first.",
      "It gives back empty space. The rows it reads here are real rows of other accounts."
    ],
    "s": "https://www.postgresql.org/docs/current/indexes-multicolumn.html",
    "from": [
      "support-db:db-43"
    ]
  },
  {
    "id": "db-44",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An index covers `(customer_id, created_at)`. Which two queries can use it well? (Select 2)",
    "o": [
      "`WHERE customer_id = 500`",
      "`WHERE customer_id = 500 AND created_at > '2026-12-01'`",
      "`WHERE created_at > '2026-12-01'`",
      "`WHERE customer_id::text = '500'`"
    ],
    "a": [
      0,
      1
    ],
    "e": "An index on several columns is sorted by the first one, then by the second. It works best when the query fixes the first column. A phone book sorted by last name does not help if you only know the first name. From version 18 on, PostgreSQL can skip through such an index, but only if the first column has few different values.",
    "w": [
      "",
      "",
      "The first column is missing. The database has to look through most of the index, or it scans the table.",
      "The index holds `customer_id` as a number, not as text. A conversion or a function around the column hides it, unless there is an index on that expression."
    ],
    "s": "https://www.postgresql.org/docs/current/indexes-multicolumn.html",
    "from": [
      "support-db:db-44"
    ]
  },
  {
    "id": "db-45",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "The database runs at 95% CPU on 8 cores. Which query do you work on first?",
    "x": " calls per hour | mean time | query\n      9,000,000 |      3 ms | SELECT price FROM prices WHERE sku = $1\n            200 |    800 ms | SELECT ... FROM orders JOIN ...\n              1 | 40,000 ms | hourly report\n         60,000 |     10 ms | SELECT ... FROM carts WHERE user_id = $1",
    "o": [
      "The price lookup",
      "The hourly report",
      "The join on `orders`",
      "The cart query"
    ],
    "a": [
      0
    ],
    "e": "Multiply calls by time. The price lookup needs 27,000 seconds of work per hour, and 8 cores have 28,800. The report needs 40 seconds, the join 160, the cart query 600. A fast query that runs all the time can cost the most. Ask what changed: often a cache is gone.",
    "w": [
      "",
      "It is the slowest single query, but it costs only 40 seconds an hour.",
      "200 times 0.8 seconds is 160 seconds an hour.",
      "60,000 times 10 ms is 600 seconds an hour."
    ],
    "s": "https://www.postgresql.org/docs/current/pgstatstatements.html",
    "from": [
      "support-db:db-45"
    ]
  },
  {
    "id": "db-46",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "You run `SELECT pg_cancel_backend(4412);` on the session that blocks everyone. It returns true, but everyone still waits. Why?",
    "o": [
      "The session was idle in a transaction and ran no statement",
      "The function only marks the session, and it ends after a minute",
      "You need to run `VACUUM` before the lock is released",
      "The function works only on a replica, not on the primary"
    ],
    "a": [
      0
    ],
    "e": "`pg_cancel_backend` stops a running statement. A session that is `idle in transaction` runs none, so it keeps its transaction and its locks. `pg_terminate_backend` ends the session and undoes its open changes. Ask the owner first, because that work is lost.",
    "w": [
      "",
      "There is no such delay. The signal is sent at once.",
      "`VACUUM` removes dead rows. It has nothing to do with locks of an open transaction.",
      "It works on the server you are connected to, primary or replica."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-admin.html",
    "from": [
      "support-db:db-46"
    ]
  },
  {
    "id": "db-47",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A shop needs a new index on its largest PostgreSQL table, on a weekday. Orders must keep coming in. What do you suggest?",
    "o": [
      "`CREATE INDEX CONCURRENTLY`, then check the result",
      "`CREATE INDEX`, because it only reads the table",
      "Copy the table, add the index, and swap the names",
      "`REINDEX TABLE` at lunch, when fewer orders come in"
    ],
    "a": [
      0
    ],
    "e": "A normal `CREATE INDEX` lets people read, but blocks every insert, update and delete until it is done. With `CONCURRENTLY` they keep working, but it takes longer. If it fails, it leaves an invalid index behind. Drop it or rebuild it.",
    "w": [
      "",
      "It reads the table, but it also blocks all writes while it does.",
      "Orders that arrive during the copy would be missing.",
      "It rebuilds existing indexes and blocks writes as well."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-createindex.html",
    "from": [
      "support-db:db-47"
    ]
  },
  {
    "id": "db-48",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An app runs in 10 containers with 4 worker processes each. Each process has its own pool: size 5, overflow 10. PostgreSQL allows 500 connections. What can happen at a peak?",
    "o": [
      "It needs up to 600 connections, so some are refused",
      "It needs up to 150 connections, so there is enough room",
      "It needs up to 200 connections, so there is enough room",
      "It needs up to 600, but overflow does not count for the limit"
    ],
    "a": [
      0
    ],
    "e": "10 containers times 4 processes times 15 connections is 600. Each process has its own pool, and people often forget to multiply by it. Lower the pool size, or put a shared pool such as PgBouncer or RDS Proxy in between.",
    "w": [
      "",
      "That leaves out the 4 processes per container.",
      "That counts only the pool size of 5 and leaves out the overflow.",
      "For the database, an overflow connection is a normal connection."
    ],
    "s": "https://docs.sqlalchemy.org/en/21/core/pooling.html",
    "from": [
      "support-db:db-48"
    ]
  },
  {
    "id": "db-49",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "Users see errors. The app's log says this, and the database is almost idle. What do you check first?",
    "x": "TimeoutError: QueuePool limit of size 5 overflow 10 reached, connection timed out, timeout 30.00",
    "o": [
      "What the app does while it holds a connection",
      "The security group between the app and the database",
      "Whether `max_connections` of the database is too low",
      "The user and the password in the app's settings"
    ],
    "a": [
      0
    ],
    "e": "The message comes from the app's own pool. All 15 connections were in use, and this request got none within 30 seconds. An idle database means that they are not used for queries. Look for a slow call between two queries, for example to another service, or for a place that never closes its session.",
    "w": [
      "",
      "The app does have connections. A blocked port gives a timeout when it connects.",
      "The database did not refuse anything. Its limit gives another message, such as `too many clients already`.",
      "A wrong password gives a login error at once."
    ],
    "s": "https://docs.sqlalchemy.org/en/21/errors.html",
    "from": [
      "support-db:db-49"
    ]
  },
  {
    "id": "db-50",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A dashboard reads from a replica and is 40 minutes behind. What does this row from the primary tell you?",
    "x": " application_name | state     | current_lsn | sent_lsn    | flush_lsn   | replay_lsn\n replica1         | streaming | 9F/C4000000 | 9F/C4000000 | 9F/C4000000 | 9F/02000000",
    "o": [
      "The changes arrive, but the replica is slow to apply them",
      "The network between the two is too slow for the changes",
      "The primary waits before it sends the changes",
      "Replication has stopped, and the replica must be built again"
    ],
    "a": [
      0
    ],
    "e": "Current, sent and flushed are equal, so all changes arrived and are on the replica's disk. Only replay is behind. On the replica, look for a long query that is in the way, a big transaction, or a disk or CPU at its limit.",
    "w": [
      "",
      "Then `sent_lsn` would be behind `current_lsn`.",
      "`sent_lsn` equals `current_lsn`, so it has sent everything.",
      "The state says `streaming`, and the replica is catching up from its own disk."
    ],
    "s": "https://www.postgresql.org/docs/current/monitoring-stats.html",
    "from": [
      "support-db:db-50"
    ]
  },
  {
    "id": "db-51",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A long report on a PostgreSQL replica stops with this error. What is the reason?",
    "x": "ERROR:  canceling statement due to conflict with recovery\nDETAIL:  User query might have needed to see row versions that must be removed.",
    "o": [
      "The replica had to remove old rows that the report still needed",
      "The replica lost its connection to the primary, so it stopped all queries",
      "The report ran longer than `statement_timeout` allows",
      "Two long reports on the replica blocked each other in a deadlock"
    ],
    "a": [
      0
    ],
    "e": "A replica has to repeat everything the primary does, cleanup too. If a query still needs the old rows, the replica waits up to 30 seconds by default, then cancels the query. Give long reports their own replica with a longer wait, or let that replica tell the primary what it still needs.",
    "w": [
      "",
      "Then the data gets old, but queries keep working.",
      "That error says `canceling statement due to statement timeout`.",
      "A deadlock has its own message, and two reports that only read do not lock each other out."
    ],
    "s": "https://www.postgresql.org/docs/current/hot-standby.html",
    "from": [
      "support-db:db-51"
    ]
  },
  {
    "id": "db-52",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A company takes one full backup every night at 1:00 and nothing else. The server is lost at 17:00. How much data can they lose?",
    "o": [
      "Up to 16 hours: everything since the backup at 1:00",
      "Nothing, because a full backup contains all data",
      "About 5 minutes, because the change log is always kept",
      "It depends on how fast the restore is"
    ],
    "a": [
      0
    ],
    "e": "They can go back only to the last backup. That is their recovery point, whatever they promised. To lose less, they also have to save the change log all the time. How long the restore takes is the other number, the recovery time.",
    "w": [
      "",
      "It contains all data up to 1:00.",
      "Only if someone sets up log archiving, or a service such as RDS does it. Here there is nothing else.",
      "That decides how long they are down, not how much is gone."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html",
    "from": [
      "support-db:db-52"
    ]
  },
  {
    "id": "db-53",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A shop moved to a new PostgreSQL server with logical replication. All rows are there. The first new order fails with this error. What is missing?",
    "x": "ERROR:  duplicate key value violates unique constraint \"orders_pkey\"\nDETAIL:  Key (id)=(1) already exists.",
    "o": [
      "The current value of the sequence for the IDs",
      "The primary key on the new `orders` table",
      "The last few orders, which are still on the old server",
      "The right to insert rows into `orders`"
    ],
    "a": [
      0
    ],
    "e": "Logical replication copies the rows but does not keep the sequence up to date, so the new server starts at 1, and that number is taken. Set it above the highest ID, for example `SELECT setval('orders_id_seq', (SELECT max(id) FROM orders));`. Do it for every table before users come in.",
    "w": [
      "",
      "It is there. It is what refuses the second number 1.",
      "All rows were counted. The number is taken, because the old rows arrived.",
      "Then the message would be `permission denied`."
    ],
    "s": "https://www.postgresql.org/docs/current/logical-replication-restrictions.html",
    "from": [
      "support-db:db-53"
    ]
  },
  {
    "id": "db-54",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An AWS DMS task finished its full load. Now it is hours behind: `CDCLatencySource` is 5 seconds, `CDCLatencyTarget` is 4 hours. Where do you look?",
    "o": [
      "At the new database, which writes too slowly",
      "At the old database, for a long transaction",
      "At the network between the old database and DMS",
      "At how long the old server keeps its binary log"
    ],
    "a": [
      0
    ],
    "e": "DMS reads the changes almost at once, so the source side is fine. Writing them is slow. Look for tables without a primary or unique key first, because then DMS reads the whole table for each update. Missing indexes, triggers and a busy server slow it down too.",
    "w": [
      "",
      "Then `CDCLatencySource` would be high too.",
      "A slow network there would also show up as source latency.",
      "If the log were deleted too early, the task would fail. It would not be slow on one side."
    ],
    "s": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting.html",
    "from": [
      "support-db:db-54"
    ]
  },
  {
    "id": "db-55",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Which two things does AWS DMS leave for you to create on the new database? (Select 2)",
    "o": [
      "Secondary indexes",
      "Foreign keys",
      "The tables themselves",
      "Primary keys"
    ],
    "a": [
      0,
      1
    ],
    "e": "DMS does a basic conversion: tables with their primary keys. Other indexes, foreign keys, user accounts, stored procedures and similar things have to come from a schema conversion or from your own scripts. Put them on the list for the move.",
    "w": [
      "",
      "",
      "DMS can create them, if they do not exist yet.",
      "DMS creates them together with the tables."
    ],
    "s": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html",
    "from": [
      "support-db:db-55"
    ]
  },
  {
    "id": "db-56",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer upgraded RDS for PostgreSQL from 14 to 17 last night. Everything works, but almost every query is slow. CPU is high. What do you do first?",
    "o": [
      "Run `ANALYZE` on the database",
      "Go back to version 14",
      "Add indexes for the slowest queries",
      "Reboot the instance"
    ],
    "a": [
      0
    ],
    "e": "An upgrade to version 17 or lower does not carry the planner's statistics over. The database plans without knowing how much data there is, and many plans are bad at once. `ANALYZE` fixes that in minutes. If one query stays slow, compare its plan and the settings.",
    "w": [
      "",
      "RDS has no way to downgrade. You would restore a snapshot and lose the orders since then.",
      "The indexes are still there. The planner does not know when to use them.",
      "It does not create statistics, and it empties the memory."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.MajorVersion.Process.html",
    "from": [
      "support-db:db-56"
    ]
  },
  {
    "id": "db-57",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A PostgreSQL server has 200 GB of data, but its 1 TB disk is full. What does this output tell you?",
    "x": " slot_name | active | kept_log\n cdc_trial | f      | 760 GB\n replica1  | t      | 16 MB",
    "o": [
      "An unused slot makes the server keep 760 GB of change log",
      "The replica `replica1` is 760 GB behind the primary",
      "The tables are full of dead rows and need `VACUUM FULL`",
      "The backups are stored on the same disk as the data"
    ],
    "a": [
      0
    ],
    "e": "A replication slot promises: I keep every change until you have read it. `cdc_trial` is not active, so nobody reads, and the log grows. Ask who used it, then drop it. Later, set `max_slot_wal_keep_size` and alert on inactive slots.",
    "w": [
      "",
      "The replica is active and only 16 MB behind.",
      "The tables are only 200 GB. The space is in the change log.",
      "Nothing here is about backups, and the slot explains the 760 GB."
    ],
    "s": "https://www.postgresql.org/docs/current/view-pg-replication-slots.html",
    "from": [
      "support-db:db-57"
    ]
  },
  {
    "id": "db-58",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Two requests use credits at the same moment: 30 and 50, from a balance of 100. The balance ends at 50. How do you prevent it?",
    "x": "-- what the app does\nSELECT credits FROM wallet WHERE id = 1;      -- both read 100\n-- the app subtracts\nUPDATE wallet SET credits = 50 WHERE id = 1;  -- the other one wrote 70",
    "o": [
      "Let one `UPDATE` subtract: `credits = credits - 50`",
      "Run the `SELECT` a second time, just before the `UPDATE`",
      "Put the `SELECT` and the `UPDATE` into one transaction",
      "Add an index on `wallet.id`, so that each step is faster"
    ],
    "a": [
      0
    ],
    "e": "Both read the old balance, and the second write replaced the first one. This is called a lost update. If the database does the subtraction in one statement, it waits for the first one and uses the new balance: `UPDATE wallet SET credits = credits - 50 WHERE id = 1 AND credits >= 50;`. If no row changes, there was not enough credit. `SELECT ... FOR UPDATE` works too.",
    "w": [
      "",
      "It makes the gap smaller, but another request can still come in between.",
      "With the default settings, both transactions can still read 100 first, and the later write wins.",
      "It makes the statements faster. The two can still overlap."
    ],
    "s": "https://www.postgresql.org/docs/current/transaction-iso.html",
    "from": [
      "support-db:db-58"
    ]
  },
  {
    "id": "db-59",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "A PostgreSQL table with 200 million old log rows fills the disk. Nobody needs any of them, but the app still writes to the table. The customer runs `DELETE FROM logs;`. It takes hours, and afterwards the disk is just as full. What fits better?",
    "o": [
      "`TRUNCATE logs;`",
      "`DROP TABLE logs;`",
      "`DELETE` in small steps",
      "`ANALYZE logs;` after the `DELETE`"
    ],
    "a": [
      0
    ],
    "e": "`TRUNCATE` does not visit each row, and it frees the disk space at once. Three warnings: it removes every row, it needs the table alone for a moment, and it refuses if another table has a foreign key to this one. If they want to keep the newest rows, split the table by month, so that an old month can be dropped.",
    "w": [
      "",
      "The next insert fails, unless somebody creates the table again, with its indexes and rights.",
      "Small steps are kinder to other users. But a deleted row leaves its space inside the table file, so the disk stays full.",
      "`ANALYZE` only refreshes the statistics. `VACUUM` makes the space free for new rows, but it usually does not give it back to the disk."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-truncate.html",
    "from": [
      "support-db:db-59"
    ]
  },
  {
    "id": "db-60",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A PostgreSQL table gets bigger and slower every day. Autovacuum ran two minutes ago. What is the likely reason?",
    "x": " relname | n_live_tup | n_dead_tup | last_autovacuum\n orders  |  2,000,000 | 11,400,000 | 2 minutes ago\n\n application_name | state               | open_for     | backend_xid\n notebook         | idle in transaction | 3 days 02:14 | 918277",
    "o": [
      "The old open transaction holds back the cleanup",
      "Autovacuum is turned off for this table",
      "The table needs more indexes for its queries",
      "The disk is so slow that vacuum never ends"
    ],
    "a": [
      0
    ],
    "e": "PostgreSQL keeps old versions of a row as long as an open transaction could still need them. The notebook changed something three days ago and never committed (it has a `backend_xid`), so it holds back cleanup for the whole database. Ask its owner, end it, and the next vacuum can remove the rows.",
    "w": [
      "",
      "It ran two minutes ago.",
      "Indexes do not remove dead rows. They make each write more expensive.",
      "It did finish. It was not allowed to remove the rows."
    ],
    "s": "https://www.postgresql.org/docs/current/routine-vacuuming.html",
    "from": [
      "support-db:db-60"
    ]
  },
  {
    "id": "db-61",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An app gets this error. What do you know for sure?",
    "x": "FATAL:  no pg_hba.conf entry for host \"10.0.4.17\", user \"app\", database \"shop\", no encryption",
    "o": [
      "PostgreSQL itself refused the connection",
      "A firewall between the two drops the packets",
      "The password of the user `app` is wrong",
      "The database `shop` does not exist on this server"
    ],
    "a": [
      0
    ],
    "e": "The answer comes from PostgreSQL, so DNS, routes and security groups are fine. No rule allows this user, this database and this address without encryption. The last words are the hint: turn on encryption in the app, or change the rule.",
    "w": [
      "",
      "Then you would get a timeout and no message from the database.",
      "The password was not checked yet. A wrong one gives `password authentication failed`.",
      "It could be missing too. PostgreSQL checks these rules first, so you cannot tell yet."
    ],
    "s": "https://www.postgresql.org/docs/current/client-authentication-problems.html",
    "from": [
      "support-db:db-61"
    ]
  },
  {
    "id": "db-62",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A project page takes 3 seconds for a customer with 1,200 projects. No query takes longer than 0.1 ms. The way to the database and back takes 2.4 ms. What is going on?",
    "o": [
      "The page runs one query for each project",
      "The database needs more CPU for this page",
      "An index is missing on the project ID",
      "All connections of the pool are in use"
    ],
    "a": [
      0
    ],
    "e": "1,201 queries times 2.4 ms is about 2.9 seconds, almost all of it on the network. This is called an N+1 problem: 1 query for the list, then N more. Load the details of all projects with one or a few queries.",
    "w": [
      "",
      "Each query is done in 0.1 ms. The database hardly works.",
      "A missing index makes single queries slow. These are fast.",
      "Then the time would be spent waiting for a connection, for small customers too."
    ],
    "s": "https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html",
    "from": [
      "support-db:db-62"
    ]
  },
  {
    "id": "db-63",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A migration has three `ALTER TABLE` steps in one transaction. Step 3 fails. What is left of steps 1 and 2?",
    "o": [
      "PostgreSQL: nothing. MySQL: both stay",
      "MySQL: nothing. PostgreSQL: both stay",
      "PostgreSQL and MySQL: nothing is left",
      "PostgreSQL and MySQL: both stay"
    ],
    "a": [
      0
    ],
    "e": "MySQL commits before and after each `ALTER TABLE`, so there is no way back with a rollback. PostgreSQL can undo most schema changes together with the transaction. So after a failed migration on MySQL, compare the real tables with the script before you run it again.",
    "w": [
      "",
      "It is the other way round.",
      "MySQL has already committed the first two.",
      "PostgreSQL undoes them with the transaction."
    ],
    "s": "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/implicit-commit.html",
    "from": [
      "support-db:db-63"
    ]
  },
  {
    "id": "db-64",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "SQL Server refuses all writes with error 9002. What is the fix?",
    "x": " name | recovery_model_desc | log_reuse_wait_desc\n shop | FULL                | LOG_BACKUP",
    "o": [
      "Take a log backup now, and then regularly",
      "Take a full backup now, and every night",
      "Restart SQL Server to empty the log",
      "Stop SQL Server and delete the log file"
    ],
    "a": [
      0
    ],
    "e": "The log is full, and the last column says what it waits for: a log backup. In the full recovery model, only that lets SQL Server reuse the space. If the business does not need to go back to a moment in time, the simple model is another way, but that is its decision.",
    "w": [
      "",
      "A full backup does not free the log in this model.",
      "The log is still full after the restart.",
      "The database needs it to start and to stay correct. You could lose data."
    ],
    "s": "https://learn.microsoft.com/en-us/sql/relational-databases/logs/troubleshoot-a-full-transaction-log-sql-server-error-9002?view=sql-server-ver16",
    "from": [
      "support-db:db-64"
    ]
  },
  {
    "id": "db-65",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Two servers do the same number of writes. Which one has a problem, and where?",
    "x": "server A   w/s 820   w_await  1.1   aqu-sz   0.9   %util 71\nserver B   w/s 810   w_await 41.0   aqu-sz  33.2   %util 99",
    "o": [
      "Server B: its disk cannot keep up with the writes",
      "Server A: it is at 71% although its queue is short",
      "Both: a disk above 70% is always overloaded",
      "Neither: both do about 800 writes per second"
    ],
    "a": [
      0
    ],
    "e": "The work is the same, but on B each write takes 41 ms and not 1. About 33 requests wait or are in progress at any time. So the disk of B cannot keep up. On a cloud volume, compare the numbers with its limit for operations and throughput.",
    "w": [
      "",
      "It answers each write in about a millisecond. That is healthy.",
      "For SSDs and cloud volumes, `%util` says little, because they do many things at once.",
      "The number is the same, but the time per write is not."
    ],
    "s": "https://man7.org/linux/man-pages/man1/iostat.1.html",
    "from": [
      "support-db:db-65"
    ]
  },
  {
    "id": "db-66",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A SQL Server query took 30 seconds. Its CPU time was 0.2 seconds. What does that mean?",
    "o": [
      "It waited for something almost the whole time",
      "Its plan reads far more rows than it returns",
      "The server has too few CPU cores for it",
      "The statistics are old, so the plan is bad"
    ],
    "a": [
      0
    ],
    "e": "Compare the total time with the CPU time. If they are close, the query works too much. If CPU time is much lower, it waits: for a lock, for the disk, or for the client. While it runs, `sys.dm_exec_requests` shows the wait type and the session that blocks it. Afterwards, look in Query Store.",
    "w": [
      "",
      "Reading many rows costs CPU. Here there was almost none.",
      "It hardly used the ones it has.",
      "Old statistics lead to a bad plan, and that would show up as CPU time or many reads."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/troubleshoot-slow-running-queries",
    "from": [
      "support-db:db-66"
    ]
  },
  {
    "id": "db-67",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A MongoDB query is slow. What do these numbers from `explain(\"executionStats\")` say?",
    "x": "stage: COLLSCAN\nnReturned: 20\ntotalKeysExamined: 0\ntotalDocsExamined: 1900000\nexecutionTimeMillis: 1450",
    "o": [
      "It read the whole collection to find 20 documents",
      "It used an index, but the index is too big",
      "It returned 1.9 million documents to the app",
      "It waited 1,450 milliseconds for a lock"
    ],
    "a": [
      0
    ],
    "e": "`COLLSCAN` means that it read the whole collection. 1.9 million documents for 20 results is the same sign as a big \"Rows Removed by Filter\" in PostgreSQL. An index for the filter and the sort order brings the two numbers close together.",
    "w": [
      "",
      "An index would show as `IXSCAN`, and `totalKeysExamined` would not be 0.",
      "`nReturned` is what came back: 20.",
      "These numbers show work, not waiting."
    ],
    "s": "https://www.mongodb.com/docs/manual/tutorial/analyze-query-plan/",
    "from": [
      "support-db:db-67"
    ]
  },
  {
    "id": "db-68",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "PostgreSQL reports `invalid page in block 0` for one table. The other tables work. What do you do first?",
    "o": [
      "Take a copy or a snapshot of what is there",
      "Run a repair that deletes the bad page",
      "Restore last night's backup over the live database",
      "Run `VACUUM FULL` to write the table again"
    ],
    "a": [
      0
    ],
    "e": "First keep what is there, because every attempt to repair can make it worse. Then check which tables and indexes are damaged. An index can be built again. For a table, look for a clean copy: a replica, because it gets changes and not files, or the last good backup.",
    "w": [
      "",
      "It throws rows away. That is the last resort, not the first step.",
      "You would lose everything since the backup, also from the healthy tables.",
      "It has to read the damaged page too, and it fails there or loses the evidence."
    ],
    "s": "https://wiki.postgresql.org/wiki/Corruption",
    "from": [
      "support-db:db-68"
    ]
  },
  {
    "id": "db-69",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A user's request ended with \"504 Gateway Timeout\" after 60 seconds. They try again and again. The database gets slower each time. Why?",
    "o": [
      "The old queries may still run in the database",
      "Each error adds a row to the error table",
      "The database locks the user after five errors",
      "A 504 restarts the database, and its memory is empty"
    ],
    "a": [
      0
    ],
    "e": "The timeout belongs to the web server in front. The query behind it often runs on. Each retry adds one more copy, and they take the resources from each other. Look for old copies of the same query, end them, and give the app's own queries a shorter limit than the web server.",
    "w": [
      "",
      "That would cost almost nothing.",
      "PostgreSQL and MySQL do not count web errors.",
      "The web server sends that answer. It does not touch the database."
    ],
    "s": "https://www.postgresql.org/docs/current/runtime-config-client.html",
    "from": [
      "support-db:db-69"
    ]
  },
  {
    "id": "db-70",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Redis server uses only AOF persistence with `appendfsync everysec`, the default. The machine loses power. About how much data can be lost?",
    "o": [
      "About the last second of writes",
      "Everything since the last snapshot, which can be minutes",
      "Nothing, because every write is flushed to disk first",
      "All data, because Redis keeps everything in memory"
    ],
    "a": [
      0
    ],
    "e": "The AOF logs every write and is replayed at start. With `everysec`, Redis flushes the log to disk once a second, so a crash loses about one second. `always` flushes on every write and is the slowest; `no` leaves it to the operating system.",
    "w": [
      "",
      "That is what RDB snapshots alone can lose.",
      "That would be `appendfsync always`.",
      "The AOF on disk brings the data back at restart."
    ],
    "s": "https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/",
    "from": [
      "infra-bank-2026-12-23:db-70"
    ]
  },
  {
    "id": "db-71",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "In Redis Cluster, a command that reads `user:123:profile` and `user:123:cart` together fails, though each key works alone. What fixes it?",
    "o": [
      "Name the keys with a hash tag, such as `user:{123}:profile` and `user:{123}:cart`, so they land in the same hash slot",
      "Add more primaries to the cluster",
      "Turn on AOF persistence",
      "Use `redis-cli` without the `-c` option"
    ],
    "a": [
      0
    ],
    "e": "Redis Cluster splits keys into 16,384 hash slots, and a command on several keys works only if they are all in the same slot. With a hash tag, only the part in braces is hashed, so related keys share a slot.",
    "w": [
      "",
      "More primaries spread the slots further; the keys would still be in different slots.",
      "Persistence has nothing to do with where keys live.",
      "`-c` makes redis-cli follow redirects; leaving it out helps nothing."
    ],
    "s": "https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/",
    "from": [
      "infra-bank-2026-12-23:db-71"
    ]
  },
  {
    "id": "db-72",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Why does Redis advise at least three Sentinels, on separate machines?",
    "o": [
      "A majority of Sentinels must agree before a failover, so the system survives one failed Sentinel or machine",
      "Each Sentinel stores a third of the data",
      "Three Sentinels make replication synchronous",
      "Redis refuses to start with fewer than three"
    ],
    "a": [
      0
    ],
    "e": "Sentinels watch the primary, and a majority of them must authorize a failover. With three on independent machines, one can fail and the other two are still a majority. Replication stays asynchronous, so confirmed writes can still be lost in a failover.",
    "w": [
      "",
      "Sentinels hold no data; they watch the servers.",
      "Replication stays asynchronous whatever the number of Sentinels.",
      "Redis starts without any Sentinel."
    ],
    "s": "https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/",
    "from": [
      "infra-bank-2026-12-23:db-72"
    ]
  },
  {
    "id": "db-73",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A new app server can't connect to a MongoDB Atlas cluster; the old servers can. The connection string is the same. What do you check first?",
    "o": [
      "Whether the new server's address is on the project's IP access list",
      "Whether the cluster needs a new primary",
      "Whether the collection has an index",
      "Whether the shard key is right"
    ],
    "a": [
      0
    ],
    "e": "Atlas accepts connections only from addresses or CIDR ranges on the project's IP access list. A new server with a new address is the classic case. Temporary entries can also expire.",
    "w": [
      "",
      "An election would affect the old servers too.",
      "Indexes make queries fast; they don't block connections.",
      "The shard key decides where data lives, not who may connect."
    ],
    "s": "https://www.mongodb.com/docs/atlas/security/ip-access-list/",
    "from": [
      "infra-bank-2026-12-23:db-73"
    ]
  },
  {
    "id": "db-74",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A sharded MongoDB collection uses `created_at` as its shard key. Inserts are slow, and one shard does almost all the work. Why?",
    "o": [
      "A key that only grows sends every new document to the last range, on one shard; a hashed key would spread them",
      "The collection has too many indexes",
      "The replica set is electing a new primary",
      "MongoDB can't shard by a date field"
    ],
    "a": [
      0
    ],
    "e": "MongoDB advises a shard key with many values, no very common value, and no steady growth. With a growing key such as a time, every insert goes to the chunk with the highest values, on one shard. Hashed sharding spreads such inserts; since 5.0, `reshardCollection` can change the key.",
    "w": [
      "",
      "Indexes slow writes a little everywhere; they don't pick one shard.",
      "An election stops writes briefly; it doesn't put them all on one shard.",
      "Dates can be shard keys; the problem is that they only grow."
    ],
    "s": "https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/",
    "from": [
      "infra-bank-2026-12-23:db-74"
    ]
  },
  {
    "id": "db-75",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Snowflake query profile shows many gigabytes \"spilled to remote storage\". What does it mean, and what helps?",
    "o": [
      "The warehouse ran out of memory and local disk for a step; use a larger warehouse or process the data in smaller batches",
      "The result was too big for the result cache; turn the cache off",
      "The query waited in the queue; add a cluster",
      "The table has no clustering key; add a primary key"
    ],
    "a": [
      0
    ],
    "e": "Spilling means the warehouse lacked memory for a step and wrote to local disk, then to remote storage, which is much slower. A larger warehouse has more memory; smaller batches need less. The `bytes_spilled` columns in `account_usage.query_history` find such queries.",
    "w": [
      "",
      "Spilling happens while the query runs, not in the result cache.",
      "Waiting in the queue is a different problem, which happens before the query runs: Query History shows such a query as queued.",
      "Spilling is about the memory a step needs, not about keys."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/performance-query-warehouse-memory",
    "from": [
      "infra-bank-2026-12-23:db-75"
    ]
  },
  {
    "id": "db-76",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A PostgreSQL table has row level security enabled and no policies. A normal user who has been granted SELECT on it, and does not own it, runs `select * from orders`. What happens?",
    "o": [
      "The query returns zero rows, with no error",
      "The query fails with \"permission denied for table orders\"",
      "The query returns every row, because there is no policy",
      "The table is locked until a policy is added"
    ],
    "a": [
      0
    ],
    "e": "With row level security on and no policy, the default is deny: no rows are visible or can be changed, and the query simply returns nothing. \"Permission denied\" comes from missing grants instead. Superusers and roles with `BYPASSRLS` always skip row security, and the table's owner skips it too unless `force row level security` is set.",
    "w": [
      "",
      "That error comes from grants, not from row security.",
      "No policy means no access, not full access.",
      "Row security doesn't lock the table."
    ],
    "s": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    "from": [
      "infra-bank-2026-12-23:db-76"
    ]
  },
  {
    "id": "db-77",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A cache places keys with `hash(key) % number_of_servers`. Why is adding a fifth server to four painful, and what avoids it?",
    "o": [
      "Nearly every key maps to a new server, so almost all data moves; consistent hashing moves only a small share",
      "The fifth server gets no keys at all until a restart",
      "Hashes can't be computed for five servers",
      "Only the keys of the first server move"
    ],
    "a": [
      0
    ],
    "e": "With modulo hashing, changing the number of servers changes the result for almost every key. Consistent hashing puts servers and keys on a ring, so a new server takes over only the keys next to it, and virtual nodes keep the load even.",
    "w": [
      "",
      "With modulo hashing it gets keys at once, which is exactly what moves the others.",
      "Any number of servers works with a modulo.",
      "Most keys move, not just one server's."
    ],
    "s": "https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html",
    "from": [
      "infra-bank-2026-12-23:db-77"
    ]
  },
  {
    "id": "db-78",
    "t": "databases",
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Data is stored in 3 copies. Which write and read settings make every read see the latest acknowledged write?",
    "o": [
      "Write to 2 copies and read from 2, because 2 + 2 is more than 3",
      "Write to 1 copy and read from 1",
      "Write to 1 copy and read from 2",
      "Any setting, because copies are always the same"
    ],
    "a": [
      0
    ],
    "e": "If a write waits for W copies and a read asks R copies, and W + R is more than the number of copies, at least one copy the read asks has the write. With three copies, QUORUM (2) for both gives that; ONE and ONE is faster but may return an old value.",
    "w": [
      "",
      "1 + 1 is less than 3, so the read may ask a copy that hasn't got the write.",
      "1 + 2 is 3, not more than 3, so the two sets may not overlap.",
      "Copies are updated one after another and can differ for a moment."
    ],
    "s": "https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html",
    "from": [
      "infra-bank-2026-12-23:db-78"
    ]
  }
]);
