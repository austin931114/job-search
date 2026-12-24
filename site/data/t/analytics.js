// Term cards, primary topic Analytics. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "redshift",
    "term": "Amazon Redshift",
    "full": "AWS data warehouse",
    "topic": "analytics",
    "match": [
      "Amazon Redshift",
      "Redshift",
      "provisioned cluster"
    ],
    "short": "The AWS data warehouse: a SQL database built for analytic queries over large tables, storing data by column and spreading the work across many nodes.",
    "more": "It runs as a provisioned cluster of nodes you choose, or as Redshift Serverless. A leader node plans each query and compute nodes run it in parallel.",
    "ex": "A dashboard sums two years of sales by region. Redshift reads only the columns it needs, runs the scan on every compute node at once, and merges the partial sums.",
    "vs": "RDS and Aurora serve many small reads and writes of single rows (OLTP). Redshift serves fewer, large queries that scan and aggregate many rows (OLAP).",
    "test": "Slow Redshift queries usually trace to table design (distribution and sort keys), stale statistics, unvacuumed deletes, or queueing in WLM. A failed load is explained in `SYS_LOAD_ERROR_DETAIL`.",
    "see": [
      "leader-node",
      "redshift-distribution-style",
      "redshift-serverless",
      "redshift-wlm"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift"
    ]
  },
  {
    "id": "leader-node",
    "term": "Leader node",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "leader node"
    ],
    "short": "The Redshift node that receives client queries, parses them, builds the execution plan, and sends the steps to the compute nodes.",
    "more": "Clients connect only to the leader node. It also merges the intermediate results that compute nodes send back and returns the final result. A provisioned cluster with two or more compute nodes has a separate leader node.",
    "ex": "A SQL client connects to the cluster endpoint and sends a `GROUP BY` query. The leader plans it, every compute node aggregates its own rows, and the leader combines the partial results.",
    "test": "Leader plans and coordinates; compute nodes store data and run the steps. If the question is who builds the plan or talks to the client, the answer is the leader node.",
    "see": [
      "compute-node",
      "redshift-query-plan",
      "redshift"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:leader-node"
    ]
  },
  {
    "id": "compute-node",
    "term": "Compute node",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "compute node"
    ],
    "short": "A Redshift node that stores part of each table and runs the query steps that the leader node sends it.",
    "more": "Each compute node is divided into slices. Each slice gets part of the node's memory and disk and works on its own share of the rows, in parallel with the others.",
    "ex": "A cluster with four compute nodes of two slices each runs a scan as eight parallel pieces. If one slice holds most of the rows, the whole query waits for that slice.",
    "test": "A query is only as fast as its busiest slice. Data spread unevenly across nodes (skew) makes one node do most of the work and can fill its disk first.",
    "see": [
      "leader-node",
      "redshift-slice",
      "data-skew"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:compute-node"
    ]
  },
  {
    "id": "redshift-slice",
    "term": "Slice",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "slice"
    ],
    "short": "A share of a Redshift compute node's memory and disk that processes its own part of the data, in parallel with the other slices.",
    "more": "When a table is loaded, Redshift assigns each row to a slice according to the table's distribution style. The number of slices per node depends on the node size.",
    "ex": "With KEY distribution on `customer_id`, every row for customer 42 lands on the same slice, so a join on `customer_id` finds matching rows without moving data.",
    "test": "Distribution decides which slice gets a row. Good distribution keeps slices evenly loaded and puts rows that join together on the same slice.",
    "see": [
      "compute-node",
      "redshift-distribution-style"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-slice"
    ]
  },
  {
    "id": "redshift-distribution-style",
    "term": "Distribution style",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "distribution style",
      "distribution key",
      "KEY distribution",
      "ALL distribution",
      "EVEN distribution",
      "round-robin",
      "DISTSTYLE"
    ],
    "short": "The rule that decides which slice stores each row of a Redshift table: KEY, ALL, EVEN, or AUTO.",
    "more": "KEY puts rows with the same key value on the same slice. ALL copies the whole table to every node. EVEN deals rows out round-robin. AUTO, the default, lets Redshift choose and change the style.",
    "ex": "Two large tables joined on `customer_id`: distribute both with KEY on `customer_id`, and matching rows already sit together. A small lookup table that rarely changes can use ALL.",
    "vs": "The sort key sets the order of rows on disk within each slice. The distribution style decides which slice gets each row.",
    "test": "Large tables that join often: KEY on the join column for both. ALL multiplies storage and suits slow-changing tables. A key with few distinct values, or one very common value, skews data onto a few slices.",
    "see": [
      "redshift-slice",
      "redshift-sort-key",
      "data-skew",
      "cardinality",
      "athena",
      "bigquery-partitioned-table"
    ],
    "topics": [
      "analytics",
      "cloud"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:redshift-distribution-style",
      "data-ai-prep:redshift-distribution-style"
    ],
    "also": [
      {
        "from": "data-ai-prep:redshift-distribution-style",
        "term": "Redshift distribution style",
        "short": "How Amazon Redshift spreads a table's rows across node slices: AUTO, EVEN, KEY, or ALL.",
        "more": "AUTO is the default and changes style as the table grows. KEY places matching values on the same slice, so tables distributed on the join key are collocated. ALL copies the table to every node and suits slow-moving tables; EVEN spreads rows round-robin.",
        "ex": "Distribute `orders` and `order_items` on `order_id` to avoid moving rows during the join.",
        "vs": "Partitioning in a lake decides which files to read; distribution decides where rows live for joins.",
        "test": "Explain choosing KEY on the join column for two large joined tables."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "redshift-sort-key",
    "term": "Sort key",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "sort key",
      "sort order"
    ],
    "short": "One or more columns that set the order in which Redshift stores a table's rows on disk.",
    "more": "Redshift keeps each disk block's minimum and maximum value, so a filter on the sort key, such as a date range, skips blocks that cannot match. AWS recommends `SORTKEY AUTO`.",
    "ex": "A table holds five years of events sorted by `event_date`. A query for one month reads only that month's blocks instead of the whole table.",
    "vs": "In DynamoDB, the sort key orders items under one partition key and is part of the primary key. In Redshift, it only sets the storage order for faster scans.",
    "test": "Range filters that still scan the whole table: check the sort key and how much of the table is unsorted. Updates and new loads leave rows unsorted until automatic sorting or VACUUM runs.",
    "see": [
      "redshift-vacuum",
      "redshift-distribution-style",
      "ddb-sort-key"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-sort-key"
    ]
  },
  {
    "id": "redshift-vacuum",
    "term": "VACUUM",
    "full": "Redshift command",
    "topic": "analytics",
    "local": true,
    "match": [
      "VACUUM"
    ],
    "short": "The Redshift command that reclaims the space of deleted rows and re-sorts a table by its sort key.",
    "more": "A DELETE or UPDATE only marks old rows as deleted, so they keep using disk until a vacuum removes them. Redshift runs VACUUM DELETE and sorting automatically in the background, but a manual VACUUM helps after very large deletes or loads.",
    "ex": "A nightly job deletes 40 percent of a table, and disk use stays high while scans slow down. `VACUUM FULL sales;` reclaims the space and restores sort order.",
    "vs": "ANALYZE refreshes statistics for the planner and changes no data. PostgreSQL also has a VACUUM command, but it works differently.",
    "test": "Slow queries and high disk use after many deletes or updates: VACUUM, then ANALYZE. VACUUM cannot run inside a transaction block.",
    "see": [
      "redshift-analyze",
      "redshift-sort-key",
      "redshift-disk-full"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-vacuum"
    ]
  },
  {
    "id": "redshift-analyze",
    "term": "ANALYZE",
    "full": "Redshift command",
    "topic": "analytics",
    "local": true,
    "match": [
      "ANALYZE"
    ],
    "short": "The Redshift command that refreshes table statistics, such as row counts and value ranges, which the query planner uses to choose a plan.",
    "more": "Stale statistics can lead the planner to a slow plan, such as a poor join order. Redshift runs automatic analyze in the background, and `COPY` analyzes a table automatically when it loads into an empty one.",
    "ex": "After a load doubles the `orders` table, a join slows down. `ANALYZE orders;` updates the statistics, and the next run gets a better plan.",
    "vs": "VACUUM reclaims deleted rows and re-sorts the table. ANALYZE changes no data, only the statistics.",
    "test": "Plan looks wrong, or a query slowed right after a big load: ANALYZE. Space held by deleted rows or unsorted data: VACUUM. After heavy changes, run VACUUM first, then ANALYZE.",
    "see": [
      "redshift-vacuum",
      "redshift-query-plan",
      "redshift-copy"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-analyze"
    ]
  },
  {
    "id": "redshift-query-plan",
    "term": "Query plan",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "query plan",
      "execution plan",
      "planner"
    ],
    "short": "The step-by-step recipe the planner builds for a SQL query: which tables to scan, the join order and method, and how data moves between nodes.",
    "more": "The planner chooses the plan from table statistics and the table design. `EXPLAIN` shows the plan without running the query.",
    "ex": "A query slowed down after a large load. `EXPLAIN` shows the planner expects a few thousand rows from a table that now holds 50 million. Running ANALYZE fixes the estimate and the plan.",
    "test": "Bad plans usually come from stale statistics (run ANALYZE) or a table design that forces data to move between nodes at query time (check the distribution keys).",
    "see": [
      "redshift-analyze",
      "leader-node",
      "redshift-distribution-style"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-query-plan"
    ]
  },
  {
    "id": "redshift-copy",
    "term": "COPY",
    "full": "Redshift command",
    "topic": "analytics",
    "local": true,
    "match": [
      "COPY"
    ],
    "short": "The Redshift command that loads data into a table in parallel from files in Amazon S3, or from sources such as DynamoDB and EMR.",
    "more": "COPY loads large amounts of data far faster than INSERT statements, because the slices load files at the same time. It needs an IAM role that can read the source. Rejected rows are recorded in the load error views.",
    "ex": "A `COPY` from S3 fails with a load error. `SYS_LOAD_ERROR_DETAIL` shows the file, line, column, and reason, for example text in an integer column.",
    "vs": "UNLOAD does the opposite: it writes query results from Redshift to files in S3.",
    "test": "A failed load is explained in `SYS_LOAD_ERROR_DETAIL` (everywhere) or `STL_LOAD_ERRORS` (provisioned clusters only), not in CloudTrail, S3 access logs, or flow logs.",
    "see": [
      "stl-load-errors",
      "redshift-unload",
      "iam-role",
      "s3"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-copy"
    ]
  },
  {
    "id": "redshift-unload",
    "term": "UNLOAD",
    "full": "Redshift command",
    "topic": "analytics",
    "match": [
      "UNLOAD"
    ],
    "short": "The Redshift command that writes the result of a query to files in Amazon S3, as text, CSV, JSON, or Parquet.",
    "more": "By default it writes in parallel, one or more files per slice, and encrypts them with S3 server-side encryption. It needs an IAM role that can write to the bucket.",
    "ex": "`UNLOAD ('select * from sales') TO 's3://amzn-s3-demo-bucket/sales_' IAM_ROLE default FORMAT AS PARQUET;` exports a table that Athena or Redshift Spectrum can then query in place.",
    "vs": "COPY loads files from S3 into a Redshift table. UNLOAD exports from Redshift to S3.",
    "test": "COPY and UNLOAD move data in and out. They are not maintenance commands and do not fix slow queries.",
    "see": [
      "redshift-copy",
      "parquet",
      "s3"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-unload"
    ]
  },
  {
    "id": "stl-load-errors",
    "term": "STL_LOAD_ERRORS",
    "full": "Redshift system table",
    "topic": "analytics",
    "match": [
      "STL_LOAD_ERRORS",
      "SYS_LOAD_ERROR_DETAIL"
    ],
    "short": "The Redshift system table that records why rows failed to load with COPY: the file, line number, column, raw value, and error reason.",
    "more": "It holds data only for main provisioned clusters, not for Redshift Serverless or concurrency scaling clusters. AWS recommends the view `SYS_LOAD_ERROR_DETAIL`, which works everywhere.",
    "ex": "After a failed `COPY`, `SYS_LOAD_ERROR_DETAIL` shows that line 1,204 of one file has a date in the wrong format. The customer fixes the file or sets the date format in the COPY command.",
    "test": "Where to read why a COPY failed: `SYS_LOAD_ERROR_DETAIL` (also on Serverless) or `STL_LOAD_ERRORS` (provisioned only). CloudTrail records API calls, not rejected rows.",
    "see": [
      "redshift-copy",
      "redshift-serverless",
      "cloudtrail"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:stl-load-errors"
    ]
  },
  {
    "id": "redshift-serverless",
    "term": "Redshift Serverless",
    "topic": "analytics",
    "match": [
      "Redshift Serverless"
    ],
    "short": "Amazon Redshift without a cluster to manage: AWS provides and scales the compute, and you pay for the capacity used while queries run.",
    "more": "Compute is measured in Redshift Processing Units (RPUs) and billed for the time it runs. An open transaction keeps using RPUs. The `STL_` system tables have no Serverless data; use the `SYS_` views.",
    "ex": "A Serverless bill stays high overnight with no reports running. The application's connection pool sends `SELECT 1` health checks all night, and each one is billed compute.",
    "vs": "A provisioned cluster has a fixed set of nodes that you choose and resize, and you pay for them while the cluster runs.",
    "test": "On Serverless, monitor with `SYS_` views, not `STL_` tables. Unexpected cost points to open transactions, idle sessions, or frequent health-check queries.",
    "see": [
      "redshift",
      "stl-load-errors",
      "connection-pooling",
      "transaction"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-serverless"
    ]
  },
  {
    "id": "concurrency-scaling",
    "term": "Concurrency scaling",
    "full": "Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "concurrency scaling"
    ],
    "short": "A Redshift feature that adds temporary cluster capacity when many queries queue at once, and removes it when the burst ends.",
    "more": "You turn it on per WLM queue. When the main cluster is busy, eligible queries from that queue run on a concurrency scaling cluster. You pay only while those clusters run queries.",
    "ex": "Every Monday at 9:00, hundreds of users open dashboards and queries wait in the queue. With concurrency scaling, the burst runs on extra capacity and wait times drop without a resize.",
    "test": "Queries wait in the queue during bursts but run fast once started: concurrency scaling or WLM settings. A single query is slow on an idle cluster: look at the table design and the query plan.",
    "see": [
      "redshift-wlm",
      "redshift"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:concurrency-scaling"
    ]
  },
  {
    "id": "redshift-wlm",
    "term": "WLM",
    "full": "Workload management, Amazon Redshift",
    "topic": "analytics",
    "local": true,
    "match": [
      "WLM",
      "workload management"
    ],
    "short": "Workload management: how Redshift queues queries and shares memory and concurrency among them.",
    "more": "Automatic WLM, which AWS recommends, decides how many queries run at once and how much memory each gets, and supports query priorities. Manual WLM uses queues you define with fixed memory shares. Query monitoring rules can log or stop runaway queries.",
    "ex": "Short dashboard queries wait behind long ETL jobs. Giving dashboards a higher priority in automatic WLM, or their own queue, stops the waiting.",
    "test": "Queries spend their time waiting, not running: a WLM queue or concurrency problem. WLM does not control storage, encryption, Availability Zones, or DNS.",
    "see": [
      "concurrency-scaling",
      "redshift"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-wlm"
    ]
  },
  {
    "id": "redshift-disk-full",
    "term": "Disk Full",
    "full": "Redshift error",
    "topic": "analytics",
    "local": true,
    "match": [
      "Disk Full",
      "spill",
      "intermediate result"
    ],
    "short": "A Redshift query failure when the cluster runs out of disk space, often because of temporary data that a running query writes.",
    "more": "Joins, sorts, and aggregations that do not fit in memory spill their intermediate results to disk. A cross join or a huge sort can fill it. Deleted rows that were never vacuumed also hold space, and skewed distribution fills one node first.",
    "ex": "Disk use jumps from 60 to 100 percent while one report runs, then drops when it fails. The report joins two large tables without a join condition, so its intermediate result spills to disk.",
    "test": "Common causes: large intermediate results (cross joins, big sorts and hashes), unvacuumed deletes, and skew. Snapshots are stored in S3, so snapshot retention does not fill cluster disks.",
    "see": [
      "cross-join",
      "redshift-vacuum",
      "data-skew",
      "redshift-wlm"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-disk-full"
    ]
  },
  {
    "id": "cross-join",
    "term": "Cross join",
    "full": "SQL",
    "topic": "analytics",
    "match": [
      "CROSS JOIN"
    ],
    "short": "A join that pairs every row of one table with every row of the other, often by mistake when the join condition is missing.",
    "more": "Two tables of a million rows each produce a trillion rows. The result is huge and slow, and in Redshift it can fill the disk.",
    "ex": "`SELECT * FROM orders, customers` with nothing linking the two tables is a cross join. Adding `WHERE orders.customer_id = customers.id` returns only matching pairs.",
    "test": "A query that processes vastly more rows than its tables hold: look for a missing or wrong join condition.",
    "see": [
      "sql-join",
      "redshift-disk-full"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cross-join"
    ]
  },
  {
    "id": "redshift-spectrum",
    "term": "Redshift Spectrum",
    "topic": "analytics",
    "local": true,
    "match": [
      "Redshift Spectrum",
      "Spectrum"
    ],
    "short": "A Redshift feature that queries files in Amazon S3 through external tables, without loading the data into Redshift.",
    "more": "The external tables live in an external schema that points to a catalog such as the Glue Data Catalog. One query can join S3 data with local Redshift tables. You cannot UPDATE or DELETE rows of an external table.",
    "ex": "Recent sales are stored in Redshift and ten years of history stay in S3 as Parquet. One query joins the local `sales` table with the external `sales_history` table.",
    "vs": "Athena queries the same S3 files and catalog without any Redshift cluster. Spectrum runs as part of a Redshift cluster or Serverless workgroup.",
    "test": "Spectrum reads table definitions and partitions from the catalog, so new partitions must be registered there first, as with Athena. Redshift's IAM role needs access to the files and the catalog.",
    "see": [
      "external-table",
      "glue-data-catalog",
      "athena",
      "hive-partition"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:redshift-spectrum"
    ]
  },
  {
    "id": "external-table",
    "term": "External table",
    "topic": "analytics",
    "match": [
      "external table"
    ],
    "short": "A table definition that points to data files stored outside the database, usually in Amazon S3, which are read at query time.",
    "more": "The columns, file format, and S3 location are stored in a catalog such as the Glue Data Catalog. Dropping an external table removes only the definition, not the files.",
    "ex": "A Glue crawler creates table `clicks` pointing at `s3://amzn-s3-demo-bucket/clicks/`. Athena and Redshift Spectrum can both query it, and neither copies the data.",
    "test": "External tables are read in place, so speed and cost depend on the files: format, size, compression, and partitions. Fix the data layout, not the table definition.",
    "see": [
      "redshift-spectrum",
      "glue-data-catalog",
      "athena"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:external-table"
    ]
  },
  {
    "id": "athena",
    "term": "Amazon Athena",
    "topic": "analytics",
    "match": [
      "Amazon Athena",
      "Athena"
    ],
    "short": "A serverless service that runs SQL directly on files in Amazon S3, using table definitions from the Glue Data Catalog.",
    "more": "There is no cluster to start, size, or restart. On the default engine you pay for the data each query scans. Results go to a query result location in S3.",
    "ex": "A customer queries CloudTrail logs stored in S3 with `SELECT eventname, count(*) FROM cloudtrail_logs GROUP BY eventname`. Athena reads the files where they are; nothing is loaded first.",
    "vs": "Redshift loads data into its own managed storage. Athena stores nothing and reads S3 on every query. Redshift Spectrum is Redshift's way to read S3.",
    "test": "High cost or slow queries: reduce data scanned with partitions, Parquet, and compression. No rows for new data: partitions are not registered. Access Denied: check S3 read, result location write, and KMS.",
    "see": [
      "athena-data-scanned",
      "hive-partition",
      "athena-access-denied",
      "glue-data-catalog",
      "glue-crawler",
      "parquet"
    ],
    "topics": [
      "analytics",
      "cloud"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:athena",
      "data-ai-prep:amazon-athena"
    ],
    "also": [
      {
        "from": "data-ai-prep:amazon-athena",
        "term": "Amazon Athena",
        "short": "A serverless AWS SQL engine over data in S3 that bills by bytes scanned.",
        "more": "You pay for bytes scanned before decompression. Partition filters, columnar formats, and compression cut bytes and cost. Too many partition keys and many small files slow queries; partition projection speeds up lookup of many partitions.",
        "ex": "Partition by date and convert to Parquet so a 7-day, 4-column query scans a small fraction of the data.",
        "vs": "BigQuery on-demand pricing also bills by bytes read.",
        "test": "Name the three levers: partitions, columnar format, compression."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "athena-data-scanned",
    "term": "Data scanned",
    "full": "Athena billing",
    "topic": "analytics",
    "match": [
      "data scanned"
    ],
    "short": "The bytes Athena reads from S3 to answer a query. On the default engine, this is what each query is billed for.",
    "more": "Compressed files count at their compressed size, so compression lowers cost. DDL statements such as `CREATE TABLE` and failed queries are free. A canceled query is billed for what it scanned before it stopped.",
    "ex": "A query for yesterday's rows scans two years of CSV files because the table has no partitions. Its history entry shows hundreds of GB scanned. Partitioning by date and converting to Parquet cuts that to a few GB.",
    "test": "Higher Athena bill: compare data scanned per query in the query history. Fixes: partitions and filters on the partition column, Parquet or ORC, compression, and selecting only needed columns.",
    "see": [
      "athena",
      "hive-partition",
      "parquet",
      "data-compression"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-data-scanned"
    ]
  },
  {
    "id": "athena-engine-version",
    "term": "Default engine",
    "full": "Athena engine version 3",
    "topic": "analytics",
    "local": true,
    "match": [
      "engine version",
      "default engine"
    ],
    "short": "The query engine that runs an Athena workgroup's queries. A workgroup uses the default engine unless it is set to another one, such as the DuckDB preview engine.",
    "more": "The default is engine version 3, and workgroups upgrade automatically by default. On the default engine, queries are billed by the data they scan. Athena never moves a workgroup to DuckDB on its own.",
    "ex": "A customer's bill switched from per-TB charges to compute charges. Someone set their workgroup's engine to DuckDB or assigned the workgroup to a Capacity Reservation, which changes the billing model.",
    "test": "Default Athena billing means engine version 3 and per data scanned. A different bill points to a workgroup setting: the DuckDB engine or a Capacity Reservation.",
    "see": [
      "athena-workgroup",
      "athena-duckdb",
      "athena-capacity-reservation",
      "athena-data-scanned"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-engine-version"
    ]
  },
  {
    "id": "athena-capacity-reservation",
    "term": "Capacity Reservation",
    "full": "Amazon Athena",
    "topic": "analytics",
    "local": true,
    "match": [
      "Capacity Reservation",
      "DPU-hour"
    ],
    "short": "Dedicated Athena compute that you reserve and assign to workgroups, so their queries run on capacity set aside for them.",
    "more": "Capacity is counted in DPUs (data processing units) and billed per DPU-hour, not per data scanned.",
    "ex": "A team runs thousands of queries an hour and wants a predictable bill and steady concurrency. They reserve capacity and assign their workgroup to it, so cost no longer depends on bytes scanned.",
    "test": "Queries in a workgroup assigned to a reservation are billed for reserved DPU time, not per TB scanned. It suits steady, heavy use.",
    "see": [
      "athena-workgroup",
      "athena-data-scanned",
      "athena-engine-version"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-capacity-reservation"
    ]
  },
  {
    "id": "athena-duckdb",
    "term": "DuckDB engine",
    "full": "Amazon Athena, preview",
    "topic": "analytics",
    "local": true,
    "match": [
      "DuckDB"
    ],
    "short": "A preview Athena engine based on DuckDB, an open-source analytical database. A workgroup must choose it, and it is billed for compute time, not data scanned.",
    "more": "As a preview it runs in a few Regions and does not support every Athena feature. Its workgroups manage query results by default, so no S3 result location is required.",
    "ex": "A team creates a new workgroup for dashboards with the DuckDB engine. Its queries run without an S3 result location, and the bill shows compute time instead of data scanned.",
    "test": "Athena never switches a workgroup to DuckDB by itself; someone chose it. Its billing follows compute time, not bytes scanned.",
    "see": [
      "athena-engine-version",
      "athena-workgroup"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-duckdb"
    ]
  },
  {
    "id": "athena-workgroup",
    "term": "Workgroup",
    "full": "Amazon Athena",
    "topic": "analytics",
    "local": true,
    "match": [
      "workgroup"
    ],
    "short": "A named group of Athena settings and queries: the engine, the query result location, encryption, and data usage limits for the users and apps that use it.",
    "more": "Every account has a `primary` workgroup. A workgroup can override client-side settings, so all its queries write results to one place. Data usage limits can cancel a query that scans too much, or alert when the whole workgroup passes a threshold.",
    "ex": "One team's large queries all fail at the same size. Their workgroup has a per-query data usage limit, so Athena cancels any query that scans more than that.",
    "test": "When one team's Athena queries behave differently, check their workgroup first: result location, encryption, engine, and scan limits are set there and can override the client.",
    "see": [
      "athena",
      "athena-query-result-location",
      "athena-engine-version",
      "iam-policy"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-workgroup"
    ]
  },
  {
    "id": "athena-query-result-location",
    "term": "Query result location",
    "full": "Amazon Athena",
    "topic": "analytics",
    "match": [
      "query result location",
      "result location"
    ],
    "short": "The S3 path where Athena writes each query's results and metadata files. The caller needs permission to write there.",
    "more": "It is set in the workgroup or by the client. Athena no longer creates a default results bucket. The bucket must be in the same Region as the queries.",
    "ex": "A new user's queries fail before they start because no output location is set. The admin sets the workgroup's result location to `s3://amzn-s3-demo-bucket/athena-results/` and grants write access to it.",
    "test": "Access Denied in Athena while the data is readable: check write access to the result location, and the KMS key if results are encrypted.",
    "see": [
      "athena-workgroup",
      "athena-access-denied",
      "kms"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-query-result-location"
    ]
  },
  {
    "id": "hive-partition",
    "term": "Partition",
    "full": "Hive-style, in Athena and Glue",
    "topic": "analytics",
    "local": true,
    "match": [
      "Hive-style partition",
      "partition"
    ],
    "short": "A folder of a table's data for one value of a column, such as `dt=2026-12-14/`. Queries that filter on that column read only the matching folders.",
    "more": "The folder name holds the column name and value. Partitions must be registered in the Data Catalog before Athena sees them. Partition by the columns most queries filter on, such as date, but avoid many tiny partitions.",
    "ex": "A table partitioned by `dt` holds a year of logs. `WHERE dt = '2026-12-14'` reads one folder instead of 365.",
    "vs": "A Spark partition is a chunk of data that one task processes. A DynamoDB partition is a storage unit chosen by hashing the partition key.",
    "test": "New folders in S3 but no rows in Athena: register the partitions (`MSCK REPAIR TABLE`, `ALTER TABLE ADD PARTITION`, or a crawler) or use partition projection. Restarting or retrying does not help.",
    "see": [
      "msck-repair-table",
      "partition-projection",
      "glue-data-catalog",
      "spark-partition",
      "hive-table-partitioning"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive-partition"
    ]
  },
  {
    "id": "msck-repair-table",
    "term": "MSCK REPAIR TABLE",
    "full": "Athena and Hive command",
    "topic": "analytics",
    "match": [
      "MSCK REPAIR TABLE"
    ],
    "short": "The command that scans a table's S3 location for Hive-style partition folders and adds the missing ones to the catalog.",
    "more": "It only adds partitions and never removes them. It finds only folders named `column=value`. On tables with very many partitions it is slow and can time out, so AWS advises against it for routine updates.",
    "ex": "A pipeline writes `s3://amzn-s3-demo-bucket/logs/dt=2026-12-15/`. After `MSCK REPAIR TABLE logs`, queries for that date return rows.",
    "vs": "`ALTER TABLE ADD PARTITION` registers named partitions directly and works for any folder layout. Partition projection removes the need to register at all.",
    "test": "Folders not in `column=value` form, or partitions deleted from S3 but still listed: MSCK REPAIR TABLE does not help. Use `ALTER TABLE ADD PARTITION` or `ALTER TABLE DROP PARTITION`.",
    "see": [
      "hive-partition",
      "alter-table-add-partition",
      "partition-projection"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:msck-repair-table"
    ]
  },
  {
    "id": "alter-table-add-partition",
    "term": "ALTER TABLE ADD PARTITION",
    "full": "Athena and Hive command",
    "topic": "analytics",
    "match": [
      "ALTER TABLE ADD PARTITION"
    ],
    "short": "The SQL command that registers one or more named partitions, each with its S3 location, in a table's catalog entry.",
    "more": "It works for any folder layout, including paths without `column=value`, and it is fast because it does not scan S3. `IF NOT EXISTS` keeps a repeated run from failing.",
    "ex": "`ALTER TABLE logs ADD IF NOT EXISTS PARTITION (dt='2026-12-15') LOCATION 's3://amzn-s3-demo-bucket/logs/2026/12/15/'` maps a date folder that has no `dt=` in its name.",
    "test": "Best when the pipeline knows exactly which partition it just wrote, or when folders are not Hive-style. Run it right after each load.",
    "see": [
      "hive-partition",
      "msck-repair-table"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:alter-table-add-partition"
    ]
  },
  {
    "id": "partition-projection",
    "term": "Partition projection",
    "full": "Amazon Athena",
    "topic": "analytics",
    "match": [
      "partition projection"
    ],
    "short": "An Athena table setting that computes partition values and S3 paths from rules in the table properties, so partitions never need registering.",
    "more": "You describe each partition column, such as a date range or a list of values, plus a path template. Athena then ignores partitions stored in the catalog for that table. Only Athena uses projection; Redshift Spectrum and EMR still read the catalog partitions.",
    "ex": "A table projects `dt` as a date range from 2024 to now. Today's folder is found at query time with no crawler, `MSCK REPAIR TABLE`, or `ALTER TABLE` run.",
    "test": "With projection on, adding partitions to the catalog changes nothing in Athena, and a projected date with no data returns zero rows, not an error. Other services still need catalog partitions.",
    "see": [
      "hive-partition",
      "msck-repair-table",
      "athena"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:partition-projection"
    ]
  },
  {
    "id": "hive-partition-schema-mismatch",
    "term": "HIVE_PARTITION_SCHEMA_MISMATCH",
    "full": "Athena error",
    "topic": "analytics",
    "match": [
      "HIVE_PARTITION_SCHEMA_MISMATCH"
    ],
    "short": "An Athena error meaning a partition's stored schema has a column type that differs from the table's schema.",
    "more": "The catalog keeps one schema for the table and one for each partition. A crawler sets each partition's schema from the files it samples, so a change in the data, such as a number column that became text, creates a mismatch.",
    "ex": "From 1 December a producer writes `price` as text. The crawler records the new partitions with `price` as string while the table says double, and queries over those dates fail.",
    "test": "Fix the partition metadata: drop the mismatched partitions and re-add them with the table's schema, for example with `MSCK REPAIR TABLE`, or set the crawler to update partitions from the table. Then fix the type at the source.",
    "see": [
      "hive-partition",
      "glue-crawler",
      "table-schema"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hive-partition-schema-mismatch"
    ]
  },
  {
    "id": "athena-access-denied",
    "term": "Access Denied",
    "full": "S3 error, as seen in Athena",
    "topic": "analytics",
    "local": true,
    "match": [
      "Access Denied"
    ],
    "short": "The error (HTTP 403) S3 returns when the caller may not use a bucket, an object, or the KMS key that encrypts it.",
    "more": "For an Athena query, the caller needs read access to the table's data, write access to the query result location, and use of the KMS key if either is encrypted. An explicit deny in a bucket policy overrides any allow.",
    "ex": "An analyst can list tables, but every query fails with Access Denied. Their IAM policy allows reading the data bucket but nothing on the results bucket.",
    "vs": "An error that starts with \"Insufficient Lake Formation permission(s)\" comes from a missing Lake Formation grant, not from IAM or the bucket policy.",
    "test": "Athena Access Denied: check three things: read on the data location, write on the result location, and the KMS key. Athena permissions alone are not enough.",
    "see": [
      "athena-query-result-location",
      "lake-formation",
      "kms",
      "explicit-deny"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:athena-access-denied"
    ]
  },
  {
    "id": "lake-formation",
    "term": "AWS Lake Formation",
    "topic": "analytics",
    "match": [
      "Lake Formation"
    ],
    "short": "An AWS service that manages fine-grained access to Data Catalog databases, tables, columns, and rows for Athena, Redshift Spectrum, EMR, and Glue.",
    "more": "When Lake Formation governs a table, a query needs both the IAM permission and a Lake Formation grant. Admins grant access to tables or columns instead of writing S3 bucket policies.",
    "ex": "A user's Athena query fails with \"Insufficient Lake Formation permission(s)\" although their IAM policy allows S3 and Glue. An admin grants SELECT on the table in Lake Formation.",
    "test": "IAM looks right but access to cataloged data still fails: check Lake Formation grants, including data location permissions.",
    "see": [
      "glue-data-catalog",
      "athena-access-denied",
      "iam-policy"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:lake-formation"
    ]
  },
  {
    "id": "parquet",
    "term": "Parquet",
    "full": "Apache Parquet, a columnar file format",
    "topic": "analytics",
    "match": [
      "Parquet",
      "columnar format",
      "columnar",
      "predicate pushdown",
      "column pruning"
    ],
    "short": "A columnar file format: it stores each column's values together, compressed, with statistics that let readers skip data they do not need.",
    "more": "A query that needs 3 of 50 columns reads only those 3. Minimum and maximum values per block let engines skip blocks that cannot match a filter. ORC is a similar columnar format.",
    "ex": "Converting a large CSV table to Parquet with a Glue job, or with an Athena `CREATE TABLE AS SELECT`, often cuts the data each query scans many times over.",
    "vs": "CSV and JSON are row formats: a reader must read whole rows to get one column, and they compress less well.",
    "test": "Lower Athena cost and faster scans: Parquet or ORC, plus partitions, plus compression. Large Parquet files are good; millions of tiny files are the problem.",
    "see": [
      "csv-format",
      "data-compression",
      "athena-data-scanned",
      "small-files-problem",
      "avro",
      "athena",
      "delta-lake"
    ],
    "topics": [
      "analytics",
      "cloud"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:parquet",
      "data-ai-prep:parquet"
    ],
    "also": [
      {
        "from": "data-ai-prep:parquet",
        "term": "Apache Parquet",
        "short": "A column-oriented file format designed for efficient storage and retrieval.",
        "more": "A file holds row groups; each row group holds a column chunk per column; each chunk holds pages. Engines read only the needed columns (column pruning) and use min and max statistics to skip blocks that cannot match a filter (predicate pushdown). Sorting by the filter column narrows those ranges. Athena notes a default row group size of 128 MB.",
        "ex": "A query reading 4 of 80 columns reads only those 4 column chunks.",
        "vs": "Avro is row-based and suits streaming and write-heavy transport.",
        "test": "Explain column pruning and predicate pushdown, and why tiny Parquet files lose the benefit."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "data-compression",
    "term": "Compression",
    "full": "Data files",
    "topic": "analytics",
    "local": true,
    "match": [
      "compression",
      "Snappy"
    ],
    "short": "Encoding data files so they take fewer bytes: less to store, less to read from S3, and lower Athena cost.",
    "more": "Snappy is a fast codec often used inside Parquet files. A text file compressed as one gzip file cannot be split, so a single task must read all of it.",
    "ex": "A 10 GB gzip CSV file is read by one task from start to end. The same data as Snappy-compressed Parquet splits into many parts that are read in parallel.",
    "test": "Compression helps cost and speed, and Snappy is not a problem. One huge unsplittable gzip file, or millions of tiny files, are.",
    "see": [
      "parquet",
      "athena-data-scanned",
      "small-files-problem"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-compression"
    ]
  },
  {
    "id": "csv-format",
    "term": "CSV",
    "full": "Comma-separated values",
    "topic": "analytics",
    "match": [
      "CSV"
    ],
    "short": "Comma-separated values: a plain text format with one row per line and fields separated by commas.",
    "more": "Easy to produce and read, but a query must read whole rows, and the file has no column types or statistics. Values that contain commas or line breaks need quoting.",
    "ex": "An Athena table over CSV logs scans every byte even for `SELECT status`. The same data in Parquet reads only the `status` column.",
    "vs": "Parquet stores data by column, with types and statistics, so engines read only the columns they need.",
    "test": "CSV is fine for small files and data exchange. For large tables queried often, convert to a columnar format and partition.",
    "see": [
      "parquet",
      "athena-data-scanned"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:csv-format"
    ]
  },
  {
    "id": "small-files-problem",
    "term": "Small files problem",
    "topic": "analytics",
    "local": true,
    "match": [
      "small file"
    ],
    "short": "Slow or failing jobs caused by data split into very many tiny files, because each file has a fixed cost to list, open, and track.",
    "more": "Spark, Glue, and Athena spend time listing and opening every file, and a Glue or Spark driver tracks each one, which can exhaust its memory. On Linux, each file also uses an inode, so millions of tiny files can run out of inodes while disk space remains.",
    "ex": "A stream writes a 10 KB file every second, 86,400 files a day. A Glue job over a month of them spends most of its time listing S3, then the driver runs out of memory.",
    "test": "Fix by combining files into larger ones: Glue can group small files when reading, Firehose can buffer longer, and a scheduled job can compact old data. Large Parquet files are the goal.",
    "see": [
      "java-heap-oom",
      "firehose-buffering",
      "parquet",
      "inode"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:small-files-problem"
    ]
  },
  {
    "id": "glue",
    "term": "AWS Glue",
    "topic": "analytics",
    "cased": true,
    "match": [
      "AWS Glue",
      "Glue"
    ],
    "short": "A serverless AWS data integration service: crawlers discover data, the Data Catalog stores table definitions, and ETL jobs transform data with Spark or Python.",
    "more": "Glue jobs run on workers that you choose by type and number, and you pay for DPU time. Athena, Redshift Spectrum, and EMR can all use the Glue Data Catalog.",
    "ex": "A nightly Glue ETL job reads new JSON files from a raw S3 folder, converts them to partitioned Parquet, and writes them to a curated folder that Athena queries.",
    "test": "Glue Spark job fails on memory: usually many small files or data pulled to the driver. Job reprocesses old data on every run: job bookmarks are off or misconfigured.",
    "see": [
      "glue-data-catalog",
      "glue-crawler",
      "glue-job-bookmark",
      "etl"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:glue"
    ]
  },
  {
    "id": "glue-data-catalog",
    "term": "Data Catalog",
    "full": "AWS Glue",
    "topic": "analytics",
    "match": [
      "Glue Data Catalog",
      "Data Catalog"
    ],
    "short": "The AWS Glue metadata store: databases and tables with their columns, file formats, S3 locations, and partitions.",
    "more": "It holds no data, only descriptions of it. Athena, Redshift Spectrum, EMR, and Glue jobs all read table definitions from it, and it works as an Apache Hive metastore.",
    "ex": "Queries return nothing because table `orders` still points at an old S3 path. Updating the location in the Data Catalog fixes Athena and Spectrum at once.",
    "test": "Unless partition projection is on, Athena learns about partitions from the catalog, not by browsing S3. Wrong schema, wrong location, or missing partitions in the catalog explain most empty results and type errors.",
    "see": [
      "glue-crawler",
      "hive-partition",
      "external-table",
      "lake-formation"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:glue-data-catalog"
    ]
  },
  {
    "id": "glue-crawler",
    "term": "Crawler",
    "full": "AWS Glue",
    "topic": "analytics",
    "local": true,
    "match": [
      "Glue crawler",
      "crawler",
      "Glue Data Catalog"
    ],
    "short": "A Glue component that reads a data store such as an S3 path, infers the schema and partitions, and creates or updates tables in the Data Catalog.",
    "more": "It samples files to guess the format and column types. Run it on a schedule or after loads. If files under one path have different layouts, it may create several tables or change column types.",
    "ex": "A crawler runs every night over `s3://amzn-s3-demo-bucket/sales/` and adds the new `dt=` folders as partitions, so Athena sees the new day.",
    "vs": "A Glue ETL job reads and writes data. A crawler only writes metadata to the catalog.",
    "test": "Crawlers change metadata, not data. A schema change in the source can make the crawler record partition schemas that no longer match the table.",
    "see": [
      "glue-data-catalog",
      "hive-partition",
      "hive-partition-schema-mismatch",
      "athena",
      "unity-catalog"
    ],
    "topics": [
      "analytics",
      "cloud"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:glue-crawler",
      "data-ai-prep:glue-crawler"
    ],
    "also": [
      {
        "from": "data-ai-prep:glue-crawler",
        "term": "AWS Glue crawler and Data Catalog",
        "short": "A crawler infers schema from a data store and writes table and partition metadata to the Glue Data Catalog.",
        "more": "Classifiers infer format and schema; the first one that matches wins. When most schemas at a folder level are similar, the crawler makes partitions of one table, not separate tables. Athena and Glue ETL jobs read the catalog tables.",
        "ex": "`s3://sales/year=2019/month=Jan/day=1` becomes one table with partition keys year, month, day.",
        "vs": "The catalog holds metadata only; the data stays in S3.",
        "test": "Fix wrongly merged tables with one Include path per table root."
      }
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "glue-job-bookmark",
    "term": "Job bookmark",
    "full": "AWS Glue",
    "topic": "analytics",
    "match": [
      "job bookmark"
    ],
    "short": "A Glue job setting that saves what the job already processed, so the next run reads only new data.",
    "more": "For S3 sources, Glue tracks the files it has seen by their last modified time. The script must call `job.init` and `job.commit`, and each source needs a `transformation_ctx`. Bookmarks are disabled by default.",
    "ex": "A daily job reprocesses every old file. Bookmarks are enabled, but the script never calls `job.commit`, so no state is saved. Adding the call makes the next run read only new files.",
    "test": "Job reprocesses old data: bookmarks disabled, `job.commit` missing, or no `transformation_ctx`. To reprocess on purpose, reset with `aws glue reset-job-bookmark`.",
    "see": [
      "glue",
      "etl"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:glue-job-bookmark"
    ]
  },
  {
    "id": "etl",
    "term": "ETL",
    "full": "Extract, transform, load",
    "topic": "analytics",
    "match": [
      "ETL"
    ],
    "short": "Extract, transform, load: a job that reads data from a source, cleans or reshapes it, and writes it to a target for analysis.",
    "more": "On AWS this is often a Glue job that reads raw files from S3, fixes types, removes duplicates, and writes partitioned Parquet back to S3 or loads it into Redshift.",
    "ex": "A Glue ETL job reads yesterday's JSON orders, converts amounts to decimals, and writes Parquet partitioned by date.",
    "test": "An ETL job that reprocesses everything on each run is slow and costly. Make it incremental, for example with Glue job bookmarks.",
    "see": [
      "glue",
      "glue-job-bookmark",
      "parquet"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:etl"
    ]
  },
  {
    "id": "java-heap-oom",
    "term": "java.lang.OutOfMemoryError",
    "full": "Java error",
    "topic": "analytics",
    "match": [
      "java.lang.OutOfMemoryError"
    ],
    "short": "The error a Java process, such as a Spark or Glue driver or executor, throws when it needs more heap memory than it was given.",
    "more": "`Java heap space` in the message means the heap filled up. A driver error usually means the driver held too much: too many small files to track, or results pulled to it with `collect()`.",
    "ex": "A Glue job over millions of small files fails, and the driver log shows `java.lang.OutOfMemoryError: Java heap space`. Grouping the input files fixes it without a larger worker.",
    "vs": "The Linux OOM killer ends processes when the whole host runs out of memory. This error comes from inside one Java process whose heap is full.",
    "test": "Driver out of memory: too many files or `collect()`. Executor out of memory: partitions too large or skewed. A larger worker is the last fix, not the first.",
    "see": [
      "small-files-problem",
      "driver-vs-executor",
      "spark-action",
      "oom-killer"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:java-heap-oom"
    ]
  },
  {
    "id": "driver-vs-executor",
    "term": "Driver and executors",
    "full": "Spark, also in AWS Glue",
    "topic": "analytics",
    "local": true,
    "match": [
      "Spark driver",
      "driver program",
      "Spark executor",
      "Spark executors",
      "executors"
    ],
    "short": "The two kinds of process in a Spark job: the driver plans the job and hands out tasks, and the executors run the tasks on the data in parallel.",
    "more": "The driver also tracks every input file and receives whatever the code collects. Each process has its own memory limit.",
    "ex": "A Glue job over two million small files fails with `java.lang.OutOfMemoryError` in the driver log while the executors sit idle: the driver ran out of memory tracking the files.",
    "vs": "Driver out of memory points to too many files or a large `collect()`. Executor out of memory, or a container killed for memory, points to too much data per task.",
    "test": "Read which process failed: the driver (too many files or collected rows) or an executor (too much data per task).",
    "see": [
      "java-heap-oom",
      "small-files-problem",
      "spark-driver",
      "spark-executor",
      "spark-stage",
      "spark-lazy-evaluation",
      "spark-cache"
    ],
    "topics": [
      "analytics",
      "streaming"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:driver-vs-executor",
      "data-ai-prep:spark-driver"
    ],
    "also": [
      {
        "from": "data-ai-prep:spark-driver",
        "term": "Spark driver and executors",
        "short": "The driver runs your main program and plans the work; executors are processes on worker nodes that run tasks and hold cached data.",
        "more": "The driver creates the SparkContext, turns each action into a job, and sends tasks to executors. Each application has its own executors, which keep data in memory or on disk across tasks. Actions return their results to the driver program.",
        "ex": "`df.count()` runs on executors in parallel; only the final number returns to the driver.",
        "vs": "An OutOfMemoryError in a task is an executor problem; more driver memory does not fix it.",
        "test": "Know where an OutOfMemoryError happened, driver or executor, before you pick a fix."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "table-schema",
    "term": "Schema",
    "full": "Table structure",
    "topic": "analytics",
    "local": true,
    "match": [
      "schema"
    ],
    "short": "The structure of a table: its column names, their data types, and their order.",
    "more": "In a data lake the schema lives in the catalog, apart from the files. When the files change and the catalog does not, queries return wrong values or fail.",
    "ex": "A crawler inferred `user_id` as bigint. New files hold IDs such as `u-123`, so queries over those files fail or return empty values for that column.",
    "test": "Type or column errors in Athena or Glue usually mean the data changed and the catalog schema did not, or a partition's schema differs from the table's.",
    "see": [
      "glue-data-catalog",
      "hive-partition-schema-mismatch",
      "glue-crawler"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:table-schema"
    ]
  },
  {
    "id": "data-lake",
    "term": "Data lake",
    "topic": "analytics",
    "match": [
      "data lake"
    ],
    "short": "A central store, usually Amazon S3, that keeps raw and processed data as files in open formats, which many services query in place.",
    "more": "Storage and compute are separate: S3 holds the files, the Glue Data Catalog describes them, and Athena, Redshift Spectrum, EMR, or Glue read them.",
    "ex": "Click events arrive through Firehose in `s3://lake/raw/clicks/`. A Glue job writes cleaned Parquet to `s3://lake/curated/`, and analysts query it with Athena.",
    "vs": "A data warehouse such as Redshift loads data into its own managed storage. A data lake leaves the files in S3.",
    "test": "Most data lake problems are about the files (format, size, partitions) or the catalog (schema, partitions, permissions), not the query engine.",
    "see": [
      "s3",
      "glue-data-catalog",
      "athena",
      "parquet"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-lake"
    ]
  },
  {
    "id": "kinesis-data-streams",
    "term": "Kinesis Data Streams",
    "full": "Amazon Kinesis",
    "topic": "analytics",
    "match": [
      "Kinesis data stream",
      "Kinesis stream",
      "Kinesis"
    ],
    "short": "An AWS service that stores a stream of records, such as clicks or logs, for a set retention period so that several applications can read them in order.",
    "more": "Producers write records with a partition key, which decides the shard. Consumers read each shard in order, and records stay until the retention period ends, read or not. In on-demand mode AWS scales the shards; in provisioned mode you set the shard count.",
    "ex": "A mobile app sends events to a Kinesis data stream. A Lambda function and a Firehose stream each read every record independently, one for alerts and one for archiving to S3.",
    "test": "Write throttling on one shard: skewed partition key. Rising iterator age with steady input: slow consumer. Data lost after an outage: the consumer fell behind past the retention period.",
    "see": [
      "shard",
      "iterator-age",
      "kinesis-partition-key",
      "firehose"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kinesis-data-streams"
    ]
  },
  {
    "id": "kinesis-partition-key",
    "term": "Partition key",
    "full": "Kinesis Data Streams",
    "topic": "analytics",
    "local": true,
    "match": [
      "partition key"
    ],
    "short": "A value the producer attaches to each record. Kinesis hashes it to choose the shard, so records with the same key go to the same shard, in order.",
    "more": "Records that share a key keep their order within their shard. A key with many distinct values, such as a device ID, spreads writes over all shards.",
    "ex": "Using the country code as the partition key sends most records to the shard of the busiest country. Using the device ID spreads them over every shard.",
    "vs": "A DynamoDB partition key also places data by hash, but it is part of the table key and picks a storage partition, not a stream shard.",
    "test": "One shard throttles while the others idle: the key has too few distinct values or one very busy value. Every shard throttles: the stream has too few shards.",
    "see": [
      "shard",
      "hot-shard",
      "cardinality",
      "partition-key"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kinesis-partition-key"
    ]
  },
  {
    "id": "kinesis-capacity-mode",
    "term": "Capacity mode",
    "full": "Kinesis Data Streams",
    "topic": "analytics",
    "local": true,
    "match": [
      "on-demand capacity mode",
      "capacity mode"
    ],
    "short": "How a Kinesis data stream gets its throughput: in on-demand mode Kinesis manages the shards for you, and in provisioned mode you set the number of shards.",
    "more": "A provisioned stream's capacity is the sum of its shards, so it grows only when you add shards. An on-demand stream adds capacity by itself as write traffic reaches new peaks.",
    "ex": "Traffic doubles after a product launch and every shard of a provisioned stream throttles. Adding shards, or switching the stream to on-demand mode, gives it the capacity it needs.",
    "vs": "DynamoDB also has on-demand and provisioned capacity modes, but for table reads and writes rather than stream shards.",
    "test": "Every shard of a provisioned stream throttles: add shards or switch to on-demand mode. One shard throttles: fix the partition key, since one hot key overloads its shard in either mode.",
    "see": [
      "shard",
      "kinesis-data-streams",
      "kinesis-partition-key"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kinesis-capacity-mode"
    ]
  },
  {
    "id": "shard",
    "term": "Shard",
    "full": "Kinesis and OpenSearch",
    "topic": "analytics",
    "local": true,
    "match": [
      "shard",
      "primary shard",
      "replica shard"
    ],
    "short": "A unit that holds part of the data. In Kinesis, a shard is one ordered lane of a stream. In OpenSearch, a shard is one piece of an index.",
    "more": "A provisioned Kinesis shard takes up to 1 MB or 1,000 records per second of writes and serves up to 2 MB per second of reads (as of December 2026), and the partition key's hash picks it. An OpenSearch index has primary shards and replica copies spread over the nodes.",
    "ex": "A Kinesis stream with 4 shards can take at most 4 MB per second of writes in total, and only if the partition keys spread records evenly.",
    "test": "Kinesis throttling on one shard while others are idle: hot key. All shards busy: add shards or use on-demand mode. OpenSearch red: a primary shard is unassigned. Yellow: only replicas are.",
    "see": [
      "kinesis-data-streams",
      "hot-shard",
      "opensearch-cluster-health",
      "kinesis-partition-key"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:shard"
    ]
  },
  {
    "id": "hot-shard",
    "term": "Hot shard",
    "full": "Kinesis",
    "topic": "analytics",
    "local": true,
    "match": [
      "hot shard"
    ],
    "short": "A Kinesis shard that receives far more writes than the others, because many records share a few partition key values.",
    "more": "Kinesis hashes the partition key to choose the shard, so every record with the same key lands on the same shard. That shard hits its write limit while the stream as a whole has spare capacity.",
    "ex": "A producer uses the country code as partition key, and most traffic comes from one country. Writes to one shard throttle. A key such as the device ID spreads the load.",
    "test": "Throttling on one shard while others are quiet: fix the partition key so it has many distinct values. Adding shards alone does not help, because the busy key still maps to one shard.",
    "see": [
      "shard",
      "kinesis-partition-key",
      "hot-partition",
      "kinesis-throughput-exceeded"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hot-shard"
    ]
  },
  {
    "id": "kinesis-throughput-exceeded",
    "term": "ProvisionedThroughputExceededException",
    "full": "Kinesis error",
    "topic": "analytics",
    "local": true,
    "match": [
      "ProvisionedThroughputExceededException"
    ],
    "short": "The Kinesis error returned when writes or reads exceed a shard's limits: the request rate is too high or the data too large.",
    "more": "`PutRecords` can return success while some records failed: check `FailedRecordCount` and retry only the failed records, with backoff. The CloudWatch metrics `WriteProvisionedThroughputExceeded` and `ReadProvisionedThroughputExceeded` show which side is throttled.",
    "ex": "A producer logs `Rate exceeded for shard shardId-000000000001` for one shard only, while others are quiet. The partition key is skewed; a key with more distinct values fixes it.",
    "vs": "DynamoDB uses an exception with the same name when requests exceed a table's or partition's throughput.",
    "test": "One shard throttled: hot partition key. All shards throttled: add shards or use on-demand mode. Always retry with exponential backoff, and handle partial failures in `PutRecords`.",
    "see": [
      "hot-shard",
      "shard",
      "throttling",
      "exponential-backoff"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kinesis-throughput-exceeded"
    ]
  },
  {
    "id": "iterator-age",
    "term": "Iterator age",
    "full": "Kinesis metric",
    "topic": "analytics",
    "match": [
      "GetRecords.IteratorAgeMilliseconds",
      "IteratorAgeMilliseconds",
      "iterator age"
    ],
    "short": "A Kinesis consumer metric: the time between now and when the last record a consumer read was written to the stream.",
    "more": "Zero means the consumer is caught up. A steady rise means it reads more slowly than data arrives. Once the age passes about half the retention period, records risk expiring before they are read.",
    "ex": "Iterator age climbs from 12:00 while incoming records stay flat. The consumer's Lambda function started timing out at 12:00, and fixing it brings the age back to zero.",
    "vs": "Write throttling (`WriteProvisionedThroughputExceeded`) is a producer problem. A rising iterator age is a consumer problem.",
    "test": "Rising iterator age with steady input: the consumer is slow or failing, so look at the consumer. Raising retention buys time but fixes nothing.",
    "see": [
      "stream-producer-consumer",
      "kinesis-retention",
      "kcl-checkpoint",
      "kinesis-data-streams",
      "kinesis-shard",
      "kafka-consumer-lag",
      "kafka-consumer-group"
    ],
    "topics": [
      "analytics",
      "streaming"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:iterator-age",
      "data-ai-prep:kinesis-iterator-age"
    ],
    "also": [
      {
        "from": "data-ai-prep:kinesis-iterator-age",
        "term": "Iterator age",
        "short": "The Kinesis metric for how far behind a consumer is, in milliseconds.",
        "more": "It is the time between now and when the last record a `GetRecords` call returned was written. Zero means the consumer is caught up. AWS warns that when it passes half the retention period, records risk expiring before they are read.",
        "ex": "Iterator age climbs from 0 to 6 hours on a stream with 24-hour retention.",
        "vs": "Kafka reports lag in records; Kinesis iterator age reports it in time.",
        "test": "Alarm on the Maximum statistic of iterator age."
      }
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "kinesis-retention",
    "term": "Retention period",
    "full": "Kinesis Data Streams",
    "topic": "analytics",
    "local": true,
    "match": [
      "stream retention period",
      "default retention period",
      "Default retention"
    ],
    "short": "How long a Kinesis data stream keeps each record before the record expires and can no longer be read.",
    "more": "The default is 24 hours, and you can raise it. Records expire at the end of the period whether or not anyone read them. Longer retention costs more and lets consumers replay older data.",
    "ex": "A consumer was down for 30 hours on a stream with the default retention. The first 6 hours of records it missed expired before it came back.",
    "vs": "RDS backup retention is how long automated database backups are kept. Same words, different service and meaning.",
    "test": "Retention decides how long a consumer can fall behind before data is lost. When iterator age approaches it, raise retention as a stopgap and fix the consumer.",
    "see": [
      "iterator-age",
      "kinesis-data-streams"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kinesis-retention"
    ]
  },
  {
    "id": "enhanced-fan-out",
    "term": "Enhanced fan-out",
    "full": "Kinesis",
    "topic": "analytics",
    "match": [
      "enhanced fan-out"
    ],
    "short": "A Kinesis option that gives each registered consumer its own read throughput from every shard, pushed to it over HTTP/2, instead of a share of it.",
    "more": "Without it, all consumers of a shard share its 2 MB per second (as of December 2026) and poll with `GetRecords`. Enhanced fan-out costs extra and lowers delivery delay.",
    "ex": "Five applications read one stream and keep hitting read throttling. Registering them as enhanced fan-out consumers gives each its own read throughput.",
    "test": "Several consumers on one stream and read throttling: enhanced fan-out. Write throttling is a producer problem that it does not fix.",
    "see": [
      "stream-producer-consumer",
      "shard",
      "kinesis-data-streams"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:enhanced-fan-out"
    ]
  },
  {
    "id": "stream-producer-consumer",
    "term": "Producer and consumer",
    "full": "Streaming",
    "topic": "analytics",
    "local": true,
    "match": [
      "producer",
      "consumer"
    ],
    "short": "In streaming, the producer is the application that writes records and the consumer is the application that reads and processes them.",
    "more": "In Kinesis, producers call `PutRecord` or `PutRecords` with a partition key. Consumers read each shard, for example with the Kinesis Client Library, a Lambda function, or Firehose.",
    "ex": "In a clickstream, the web servers are producers, and a Lambda function that counts clicks per minute is a consumer.",
    "test": "Write errors and throttling point to the producer side. Growing delay with steady input points to the consumer.",
    "see": [
      "kinesis-data-streams",
      "iterator-age",
      "partition-key"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:stream-producer-consumer"
    ]
  },
  {
    "id": "kcl-checkpoint",
    "term": "Checkpoint",
    "full": "Kinesis consumer",
    "topic": "analytics",
    "local": true,
    "match": [
      "checkpoint"
    ],
    "short": "A saved marker of how far a consumer has read in each shard, so that after a restart it continues where it stopped.",
    "more": "The Kinesis Client Library keeps its checkpoints in a DynamoDB table. A checkpoint records the position only: the records stay in the stream until the retention period ends.",
    "ex": "A consumer application crashes and restarts. It resumes from its last checkpoint instead of reading the whole stream again.",
    "test": "Checkpoints decide where a consumer resumes, never which records the stream keeps. Records leave a stream only when the retention period expires.",
    "see": [
      "stream-producer-consumer",
      "kinesis-retention",
      "iterator-age"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:kcl-checkpoint"
    ]
  },
  {
    "id": "cardinality",
    "term": "Cardinality",
    "topic": "analytics",
    "local": true,
    "match": [
      "low-cardinality",
      "cardinality",
      "distinct values"
    ],
    "short": "The number of distinct values in a column or key. Low cardinality means few distinct values, such as country or status.",
    "more": "Keys that decide where data goes, such as a Kinesis or DynamoDB partition key or a Redshift distribution key, need many distinct values spread evenly, or a few shards or slices get most of the data.",
    "ex": "Using `status`, with 3 values, as the partition key sends all records to at most 3 shards. Using `order_id` spreads them over every shard.",
    "test": "Throttling or skew traced to a key: check how many distinct values it has and whether one value dominates.",
    "see": [
      "kinesis-partition-key",
      "data-skew",
      "hot-shard",
      "high-cardinality"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cardinality"
    ]
  },
  {
    "id": "data-skew",
    "term": "Data skew",
    "topic": "analytics",
    "local": true,
    "match": [
      "data skew",
      "skew",
      "skewed"
    ],
    "short": "Uneven spread of data or work: a few shards, slices, or partitions get most of the rows and become the bottleneck.",
    "more": "It comes from a key with few distinct values or one very common value. In Redshift, one node fills up and does most of the work. In Kinesis, one shard throttles. In Spark, one task runs far longer than the rest.",
    "ex": "In a Spark stage, 199 tasks finish in a minute and one runs for an hour, because 40 percent of the rows share one `customer_id`.",
    "test": "One unit far busier than the rest while total capacity is fine: suspect skew, and fix the key or the distribution rather than adding capacity.",
    "see": [
      "cardinality",
      "hot-shard",
      "redshift-distribution-style",
      "spark-data-skew"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-skew"
    ]
  },
  {
    "id": "firehose",
    "term": "Amazon Data Firehose",
    "topic": "analytics",
    "match": [
      "Amazon Data Firehose",
      "Data Firehose",
      "Firehose"
    ],
    "short": "A managed AWS service that collects streaming data and delivers it in batches to destinations such as S3, Redshift, OpenSearch, or Splunk.",
    "more": "There are no shards to manage and no consumer code. Firehose buffers, can compress or convert JSON to Parquet, and retries failed deliveries. Delivery to Redshift goes through S3 and a COPY.",
    "ex": "An app sends logs to Firehose, which writes a compressed object to S3 every 5 minutes or every 5 MB, whichever comes first. Athena then queries the files.",
    "vs": "Kinesis Data Streams stores records so your own consumers can read and replay them. Firehose only delivers.",
    "test": "Data that arrives minutes late is often just buffering, not a fault. Many tiny files in S3 mean the buffers are set too small.",
    "see": [
      "firehose-buffering",
      "kinesis-data-streams",
      "s3"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:firehose"
    ]
  },
  {
    "id": "firehose-buffering",
    "term": "Buffering",
    "full": "Amazon Data Firehose",
    "topic": "analytics",
    "local": true,
    "match": [
      "buffer size",
      "buffer interval",
      "buffer"
    ],
    "short": "How Firehose batches data: it holds incoming records until the buffer reaches a size or a time limit, whichever comes first, then delivers them together.",
    "more": "Smaller settings deliver sooner but create more, smaller files. Larger settings mean fewer, bigger files and more delay.",
    "ex": "At low traffic, data shows up in S3 about 5 minutes after it was sent. The 5 MB size is never reached, so the 300-second interval triggers each delivery.",
    "test": "Late data from Firehose at low volume: the buffer interval. Too many tiny files: raise the buffer size and interval.",
    "see": [
      "firehose",
      "small-files-problem"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:firehose-buffering"
    ]
  },
  {
    "id": "opensearch",
    "term": "Amazon OpenSearch Service",
    "topic": "analytics",
    "match": [
      "Amazon OpenSearch Service",
      "OpenSearch Service",
      "OpenSearch"
    ],
    "short": "A managed AWS service for OpenSearch, a search and log analytics engine that stores JSON documents in indexes split into shards.",
    "more": "A domain is a cluster of nodes. Common uses are log analytics with dashboards and full-text search. Cluster health, free storage, and JVM memory pressure are the first metrics to check.",
    "ex": "Writes to a domain start failing with `ClusterBlockException`. Free storage or JVM memory ran too low, so OpenSearch Service blocked writes to protect the cluster.",
    "test": "Red: a primary shard is unassigned and some data cannot be searched. Yellow: only replicas are unassigned. Write blocks: low free storage or high JVM memory pressure.",
    "see": [
      "opensearch-cluster-health",
      "shard"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:opensearch"
    ]
  },
  {
    "id": "opensearch-cluster-health",
    "term": "Cluster health",
    "full": "OpenSearch",
    "topic": "analytics",
    "local": true,
    "match": [
      "cluster health"
    ],
    "short": "The green, yellow, or red status of an OpenSearch domain, based on whether its primary and replica shards are assigned to nodes.",
    "more": "Green: all shards assigned. Yellow: all primaries assigned, at least one replica not. Red: at least one primary shard unassigned, so part of the data is unavailable. `GET _cluster/allocation/explain` says why a shard is unassigned.",
    "ex": "A single-node domain stays yellow while its indexes ask for replicas, because a replica can't sit on the same node as its primary. Adding a node, or setting replicas to 0, turns it green.",
    "test": "Red is urgent: data is missing and automated snapshots fail. Yellow means less redundancy, but all data is searchable. Common causes: failed nodes, low disk space, high JVM memory pressure.",
    "see": [
      "opensearch",
      "shard"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:opensearch-cluster-health"
    ]
  },
  {
    "id": "analytics-snapshot",
    "term": "Snapshot",
    "full": "Redshift and OpenSearch",
    "topic": "analytics",
    "local": true,
    "match": [
      "snapshot"
    ],
    "short": "A point-in-time backup of a Redshift cluster or an OpenSearch domain, used to restore the data or to build a copy elsewhere.",
    "more": "AWS takes automated snapshots on a schedule and keeps them in Amazon S3, apart from the cluster disks, and you can take manual ones too. Restoring a Redshift snapshot creates a new cluster.",
    "ex": "After a bad data load, a team restores last night's Redshift snapshot to a new cluster and copies the correct rows back.",
    "vs": "An RDS DB snapshot backs up a database instance, and an EBS snapshot backs up one volume.",
    "test": "Snapshots live in S3, so they take no space on the cluster disks. While an OpenSearch domain is red, its automated snapshots fail.",
    "see": [
      "redshift",
      "opensearch-cluster-health",
      "db-snapshot",
      "ebs-snapshot"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:analytics-snapshot"
    ]
  },
  {
    "id": "glacier-storage-class",
    "term": "S3 Glacier storage classes",
    "topic": "analytics",
    "local": true,
    "match": [
      "S3 Glacier Deep Archive",
      "S3 Glacier"
    ],
    "short": "Low-cost Amazon S3 storage classes for archives. Objects in Glacier Flexible Retrieval and Deep Archive must be restored before anything can read them.",
    "more": "A restore takes minutes to hours and makes a temporary readable copy. Storage is cheap, but reading is slow and costs extra.",
    "ex": "A team moves old logs to S3 Glacier Deep Archive to save money. Athena queries then skip those objects and return fewer rows, because Athena does not read archived objects.",
    "test": "Archiving cuts storage cost, not query cost, and makes data unreadable until restored. To cut Athena cost, change the format and partitions instead.",
    "see": [
      "s3",
      "athena"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:glacier-storage-class"
    ]
  },
  {
    "id": "s3-lifecycle-rule",
    "term": "Lifecycle rule",
    "full": "Amazon S3",
    "topic": "analytics",
    "match": [
      "Lifecycle rule"
    ],
    "short": "An S3 bucket rule that moves objects to another storage class or deletes them after a set time.",
    "ex": "A rule moves objects under `logs/` to S3 Glacier Flexible Retrieval after 90 days and deletes them after two years.",
    "test": "Lifecycle rules manage storage cost and cleanup. They do not decide which data a job has already processed; Glue job bookmarks do.",
    "see": [
      "s3",
      "glacier-storage-class",
      "glue-job-bookmark"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-lifecycle-rule"
    ]
  },
  {
    "id": "s3-consistency",
    "term": "Eventual and strong consistency",
    "full": "Consistency model",
    "topic": "analytics",
    "local": true,
    "match": [
      "eventually consistent",
      "strongly consistent"
    ],
    "short": "Two ways storage can answer a read right after a write: an eventually consistent read may briefly return old data, a strongly consistent read always returns the latest write.",
    "more": "DynamoDB reads are eventually consistent unless you ask for a strongly consistent read, and global secondary indexes are always eventually consistent. Amazon S3 is strongly consistent for object reads, writes, deletes, and listings in all Regions.",
    "ex": "A job writes a file to S3 and immediately lists the folder. The new file is always in the list, so a missing file means the write failed or went to another path.",
    "test": "S3 is no longer eventually consistent for objects, so it does not explain delays or missing data. Look for buffering, failed writes, or wrong paths instead.",
    "see": [
      "s3",
      "read-after-write-consistency",
      "eventually-consistent-read",
      "strongly-consistent-read"
    ],
    "topics": [
      "analytics"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:s3-consistency"
    ]
  }
]);
