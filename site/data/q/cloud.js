// Quiz questions, primary topic Cloud data platforms. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cloud-01",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A Snowflake Medium warehouse serves a BI tool. Each query is small and finishes in about 2 seconds. At 9:00 every morning, 40 analysts open their dashboards and queries sit in the queue for up to a minute. What change targets this problem?",
    "o": [
      "Resize the warehouse to X-Large so each query runs faster",
      "Turn off auto-suspend so the warehouse is always warm",
      "Make it a multi-cluster warehouse so Snowflake adds clusters when queries queue",
      "Rely on the result cache, since the dashboards repeat the same queries"
    ],
    "a": [
      2
    ],
    "e": "Snowflake separates two problems. Many concurrent queries that queue is a concurrency problem, and Snowflake recommends multi-cluster warehouses for automated scaling for concurrency. Resizing is mainly meant to make individual queries faster and gives only limited help with queuing. Small queries that already run in 2 seconds gain little from a bigger size.",
    "w": [
      "A larger size speeds up heavy single queries and doubles credit use per step, but it is not the recommended fix for queuing.",
      "Auto-suspend only affects idle time; the queue forms while the warehouse is running.",
      "",
      "The result cache only helps when query text matches exactly and the data has not changed, and reuse is not guaranteed, so it does not fix morning queuing."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/warehouses-overview",
    "from": [
      "data-ai-prep:cloud-01"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "cloud-02",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Your Snowflake compute bill for one warehouse doubled this month. Query history shows the same number of queries and the same total running hours as last month. The warehouse is single-cluster. What is the most likely cause?",
    "x": "ALTER WAREHOUSE bi_wh SET WAREHOUSE_SIZE = 'LARGE';\n-- run on the 1st of the month; the size was MEDIUM before",
    "o": [
      "The resize from Medium to Large, because each size step doubles credits per hour",
      "The result cache expired after 24 hours, so every query was charged twice",
      "Snowflake switched the warehouse from per-second to per-hour billing",
      "Fail-safe storage for the warehouse was added to the compute bill"
    ],
    "a": [
      0
    ],
    "e": "Snowflake warehouse credit usage doubles with each step up in size: X-Small uses 1 credit per hour and each larger size uses twice the one below. Same running hours on a size one step larger means about twice the credits. Check whether the larger size made queries finish faster; if not, size back down.",
    "w": [
      "",
      "The result cache saves compute when a result is reused; an expired result is simply recomputed once, not charged twice.",
      "Warehouses use per-second billing with a 60-second minimum each time they start; the billing model did not change.",
      "Fail-safe is storage, not warehouse compute, and has nothing to do with the warehouse size."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/warehouses-overview",
    "from": [
      "data-ai-prep:cloud-02"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "cloud-03",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "On a Snowflake Enterprise account with default settings, someone dropped the table `sales.orders` one hour ago. Since then, a teammate created a new empty table with the same name. You need the old data back. What do you do?",
    "o": [
      "Open a support case so Snowflake restores it from Fail-safe",
      "Run `UNDROP TABLE orders` now; it replaces the new empty table",
      "Nothing can be done, because Standard retention is already used up",
      "Rename the new empty table, then run `UNDROP TABLE orders`"
    ],
    "a": [
      3
    ],
    "e": "Time Travel keeps a dropped table recoverable for its retention period, which is 1 day by default and starts at the drop. UNDROP restores the object to its state just before the DROP. UNDROP fails if an object with the same name already exists, so rename or drop the new table first. Fail-safe starts only after Time Travel ends, and only Snowflake can recover data from it.",
    "w": [
      "The table is still in Time Travel, so Fail-safe is not involved yet; Fail-safe is only for after the retention period ends.",
      "UNDROP fails when an object with the same name exists; it does not overwrite it.",
      "The default retention is 1 day, and the drop was 1 hour ago, so the table is still recoverable.",
      ""
    ],
    "s": "https://docs.snowflake.com/en/user-guide/data-time-travel",
    "from": [
      "data-ai-prep:cloud-03"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "cloud-04",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A dashboard queries a 30 TB Snowflake table of events with `WHERE event_date = CURRENT_DATE - 1`. The query profile shows partitions scanned equal to partitions total. Most queries on this table filter by `event_date`, and the table is loaded in large daily batches. What is the best fix?",
    "o": [
      "Resize the warehouse two sizes larger",
      "Define a clustering key on `event_date`",
      "Define a clustering key on the Boolean column `is_test`",
      "Define a clustering key on the unique `event_id` column"
    ],
    "a": [
      1
    ],
    "e": "Snowflake skips micro-partitions using their metadata, but only when rows for a given filter value sit in few micro-partitions. A clustering key fits a multi-terabyte table whose queries are selective and share the same filter column, such as a date. Reclustering uses credits and adds storage, so it pays off most on tables that are queried often and changed in large, infrequent loads.",
    "w": [
      "A bigger warehouse scans the same partitions faster at higher cost; it does not add pruning.",
      "",
      "A very low-cardinality column such as a Boolean gives only minimal pruning, and the dashboard does not filter on it.",
      "A very high-cardinality key can make Snowflake rewrite the data several times, and the dashboard filters on date, not event ID."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/tables-clustering-keys",
    "from": [
      "data-ai-prep:cloud-04"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "cloud-05",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Snowflake stream `orders_stream` on table `orders` has 500 change rows. You run the steps below and no new changes reach `orders` in between. How many rows does step 4 return?",
    "x": "1. SELECT COUNT(*) FROM orders_stream;   -- returns 500\n2. SELECT COUNT(*) FROM orders_stream;   -- run again\n3. INSERT INTO orders_hist\n     SELECT order_id, amount FROM orders_stream;\n4. SELECT COUNT(*) FROM orders_stream;",
    "o": [
      "500, because a stream keeps every change until the retention period ends",
      "500, because only a task can advance a stream offset",
      "0, because the INSERT consumed the stream in a DML transaction",
      "0 after step 2, because each SELECT advances the offset"
    ],
    "a": [
      2
    ],
    "e": "A stream stores only an offset and reads changes from the source table's version history. The offset advances only when the stream is used in a DML transaction, such as `INSERT ... SELECT FROM stream`. A plain SELECT does not advance it, even inside an explicit transaction. Streams are often consumed by a scheduled task, but any DML that reads the stream advances it.",
    "w": [
      "The offset advanced at the INSERT; retention only matters for staleness when the stream is not consumed.",
      "Any DML statement that reads the stream advances it, not only a task.",
      "",
      "Querying a stream alone never advances its offset, so step 2 still returns 500."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/streams-intro",
    "from": [
      "data-ai-prep:cloud-05"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "cloud-06",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "On Sunday a job ran `VACUUM sales` with default settings on a Delta table. On Monday this query fails, although `DESCRIBE HISTORY sales` still lists version 40, written 12 days ago. Why?",
    "x": "SELECT * FROM sales VERSION AS OF 40;",
    "o": [
      "VACUUM also deletes `_delta_log`, so version 40 is gone from the log",
      "VACUUM removed the data files that version 40 needs; the log keeps history for 30 days but files only for 7",
      "Time travel only works with TIMESTAMP AS OF, not VERSION AS OF",
      "Version 40 was written by OPTIMIZE, which cannot be time traveled"
    ],
    "a": [
      1
    ],
    "e": "Time travel needs both the log entry and the data files of a version. `delta.logRetentionDuration` keeps table history for 30 days by default, while VACUUM deletes unreferenced data files older than `delta.deletedFileRetentionDuration`, 7 days by default. So history can list a version whose files are gone. In Databricks Runtime 18.0 and above, and on Unity Catalog managed tables from Databricks Runtime 12.2 LTS, time travel to versions older than the deleted file retention is blocked.",
    "w": [
      "VACUUM skips directories that begin with an underscore, including `_delta_log`; that is why history still shows version 40.",
      "",
      "Both VERSION AS OF and TIMESTAMP AS OF are valid time travel syntax.",
      "Any committed version can be time traveled while its data files still exist; the operation type does not matter."
    ],
    "s": "https://docs.databricks.com/aws/en/delta/history",
    "from": [
      "data-ai-prep:cloud-06"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-07",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Delta table fed by a streaming job every minute now has 200,000 small data files, and reads are slow. Analysts must keep querying during the fix. What do you run?",
    "o": [
      "`VACUUM` on the table, to merge small files",
      "Repartition the stream to write more files per batch",
      "Add `hour` and `minute` as partition columns",
      "`OPTIMIZE` on the table, which rewrites small files into larger ones"
    ],
    "a": [
      3
    ],
    "e": "OPTIMIZE rewrites data files to improve layout, which compacts many small files into fewer large ones. Readers are not interrupted, and a read before and after OPTIMIZE returns the same results. Bin-packing is idempotent, so a second run on the same data has no effect. Databricks recommends predictive optimization, which runs OPTIMIZE automatically on Unity Catalog managed tables.",
    "w": [
      "VACUUM deletes files that the table no longer references; it does not merge files.",
      "Writing more files per batch makes the small-file problem worse.",
      "More partition columns split the data further and create even more small files.",
      ""
    ],
    "s": "https://docs.databricks.com/aws/en/delta/optimize",
    "from": [
      "data-ai-prep:cloud-07"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-08",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "You are creating a new Delta table on Databricks. Queries filter by `event_date` and by the high-cardinality `customer_id`, and the filter pattern may change next year. A teammate proposes partitioning by `event_date` and Z-ordering by `customer_id`. What do the current Databricks docs recommend?",
    "o": [
      "Liquid clustering with `CLUSTER BY`, or automatic liquid clustering, instead of partitioning and Z-order",
      "Partition by `event_date` and add liquid clustering on `customer_id`",
      "Partition by `customer_id` so each customer has its own folder",
      "Z-order by both columns and skip OPTIMIZE, since Z-order runs on write"
    ],
    "a": [
      0
    ],
    "e": "Databricks recommends liquid clustering for all new tables. It replaces partitioning and ZORDER, and you can change clustering keys without rewriting existing data. Automatic liquid clustering picks keys from the query workload and needs predictive optimization. Clustering is applied incrementally by OPTIMIZE.",
    "w": [
      "",
      "Liquid clustering is not compatible with partitioning or ZORDER on the same table.",
      "Partitioning on a high-cardinality column creates a huge number of tiny partitions and files.",
      "ZORDER BY is a clause of OPTIMIZE, so it only takes effect when OPTIMIZE runs."
    ],
    "s": "https://docs.databricks.com/aws/en/delta/clustering",
    "from": [
      "data-ai-prep:cloud-08"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-09",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A daily job upserts the day's customer updates into a Delta table with `MERGE INTO customers USING updates ON customers.id = updates.id`. Today it failed. The `updates` batch contains two rows for `id = 42` with different addresses. What is the right fix?",
    "o": [
      "Switch to `INSERT INTO`, which handles duplicate keys",
      "Add `WHEN NOT MATCHED BY SOURCE THEN DELETE`",
      "Deduplicate `updates` to one row per `id`, such as the latest, before the merge",
      "Run OPTIMIZE on `customers` before the merge"
    ],
    "a": [
      2
    ],
    "e": "In a merge, only one source row can match a given target row. When several source rows match and try to update the same target row, the merge can fail. Deduplicate the source within itself first, for example keep the newest row per key. MERGE matches new data against the table, but it does not remove duplicates inside the new data.",
    "w": [
      "INSERT INTO appends both rows and creates duplicates instead of updating the existing customer.",
      "That clause updates or deletes target rows that have no source match; it does not resolve two source rows matching one target.",
      "",
      "OPTIMIZE changes file layout only and does not change which rows match."
    ],
    "s": "https://docs.databricks.com/aws/en/delta/merge",
    "from": [
      "data-ai-prep:cloud-09"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-10",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A pipeline appends a DataFrame to the Delta table `sales.orders`. Today the source added a new column `coupon_code` and the write fails because the column does not exist in the table. The business wants the new column kept. What do you change?",
    "x": "df.write.mode(\"append\").saveAsTable(\"main.sales.orders\")",
    "o": [
      "Cast `coupon_code` to STRING before writing",
      "Add `.option(\"mergeSchema\", \"true\")` to the write, or use `WITH SCHEMA EVOLUTION` in SQL",
      "Write the batch as CSV files, which do not enforce a schema",
      "Drop the table and recreate it from today's batch"
    ],
    "a": [
      1
    ],
    "e": "Delta schema enforcement requires every inserted column to exist in the target table and every type to match or be safely castable. To add new columns on write, enable schema evolution with the `mergeSchema` option or the `WITH SCHEMA EVOLUTION` clause. In Databricks Runtime 18.1 and above, SQL supports `INSERT WITH SCHEMA EVOLUTION INTO`.",
    "w": [
      "The type is not the problem; the column does not exist in the table at all.",
      "",
      "Schema enforcement does not apply to CSV, but writing CSV gives up the Delta table and its guarantees.",
      "Recreating the table loses all earlier data and history."
    ],
    "s": "https://docs.databricks.com/aws/en/delta/schema-validation",
    "from": [
      "data-ai-prep:cloud-10"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-11",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "Kafka events arrive as Avro and land in a bronze area as Avro files. Analysts run monthly aggregates that read 4 of the 80 fields over a year of data, and the queries are slow. What is the best change for the analytics side?",
    "o": [
      "Raise the Avro compression level so files are smaller",
      "Convert the bronze files to JSON for easier parsing",
      "Stop using Avro on the Kafka topic and send CSV instead",
      "Write the cleaned data to a Parquet-based table, such as Delta, for analytics"
    ],
    "a": [
      3
    ],
    "e": "Avro is a row-based serialization format that works well with message buses such as Kafka, and it was the original default format of Confluent Schema Registry. Parquet's columnar layout gives more efficient query performance for analytic reads, because a query can read only the columns it needs. A common pattern keeps Avro for transport and ingestion and writes Parquet-based tables, such as Delta, for analysis.",
    "w": [
      "Better compression shrinks files, but a row-based reader still reads every field of every row.",
      "JSON is also row-oriented text and is usually larger, so the scan gets slower.",
      "Changing the wire format does not fix the analytic layout and drops Avro's schema benefits for streaming.",
      ""
    ],
    "s": "https://docs.databricks.com/aws/en/query/formats/avro",
    "from": [
      "data-ai-prep:cloud-11"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-12",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "An Athena table on S3 is partitioned by `year/month/day/hour/device_id`. Most queries look at whole days. Each partition holds a few tiny Parquet files, and queries are slow. What change do the Athena docs point to?",
    "o": [
      "Add a `minute` partition key so hourly queries prune better",
      "Use partition projection; it also merges the small files",
      "Lower the Parquet row group size below 128 MB so files split better",
      "Partition by day only, and keep records sorted by timestamp in larger files"
    ],
    "a": [
      3
    ],
    "e": "Too many partition keys fragment a dataset into many small files, and many small files hurt Athena because each file adds listing and request overhead. Optimize for the common queries: if queries span days, do not partition by hour. Keep records sorted by timestamp in a columnar format, so file min and max metadata lets Athena skip data for the rare narrow queries.",
    "w": [
      "More partition keys create even more tiny files.",
      "Partition projection speeds up partition lookup during planning; it does not change file sizes.",
      "The docs say decreasing row group size below the 128 MB default is not recommended.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    "from": [
      "data-ai-prep:cloud-12"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-13",
    "t": "cloud",
    "topics": [
      "cloud",
      "analytics"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "An Athena table holds 1.2 TB of gzip-compressed CSV logs in one S3 prefix with no partitions. Nearly every query filters on the last 7 days and reads 4 of 60 columns. Which two changes cut the bytes Athena scans? (Select two.)",
    "o": [
      "Partition the data by date and filter on the partition column",
      "Store the CSV uncompressed so Athena can split the files",
      "Convert the data to Parquet with CTAS or an AWS Glue job",
      "Split the data into many 1 MB files for more parallelism"
    ],
    "a": [
      0,
      2
    ],
    "e": "Athena bills for bytes scanned, measured before decompression. A filter on a partition key reads only the matching partitions. Parquet stores data by column, so Athena loads only the columns a query needs and can use min and max metadata to skip blocks. Together these cut both cost and run time.",
    "w": [
      "",
      "You pay for bytes scanned before decompression, so uncompressed files raise the bytes billed.",
      "",
      "Many small files add listing and request overhead and can hit S3 request limits; they do not reduce bytes scanned."
    ],
    "s": "https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    "from": [
      "data-ai-prep:cloud-13",
      "aws-support-prep:an-10"
    ]
  },
  {
    "id": "cloud-14",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "An AWS Glue crawler has one Include path, `s3://bucket01/folder1/`. Under it are `table1/` and `table2/`, two datasets with similar schemas. After the crawl, Athena shows one table with an extra partition column whose values are `table1` and `table2`. How do you get two tables?",
    "o": [
      "Add a custom classifier that recognizes JSON",
      "Run `MSCK REPAIR TABLE` after the crawl",
      "Define the crawler with two data stores, one Include path per table root folder",
      "Turn off partition detection in Athena"
    ],
    "a": [
      2
    ],
    "e": "When most schemas at a folder level are similar, a crawler treats those folders as partitions of one table, not as separate tables. To get separate tables, add each table's root folder as its own data store with its own Include path. The crawler writes only metadata, such as table definitions and partitions, to the Data Catalog; the data stays in S3.",
    "w": [
      "Classifiers infer format and schema; the schemas are already similar, which is why the folders were grouped.",
      "MSCK REPAIR TABLE only adds partitions to an existing table; it does not split one table into two.",
      "",
      "Athena has no setting that changes how the crawler grouped the folders into one table."
    ],
    "s": "https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html",
    "from": [
      "data-ai-prep:cloud-14"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-15",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "On BigQuery on-demand pricing, an analyst runs the query below to peek at a 2 TB table that is not clustered. The job bills about 2 TB. What explains it, and what should the analyst use instead?",
    "x": "SELECT * FROM analytics.events LIMIT 10;",
    "o": [
      "The table was not cached; run it twice and the second run is free",
      "LIMIT does not reduce the bytes read here; use the free table preview",
      "BigQuery bills by rows returned; LIMIT 10 should have billed almost nothing",
      "SELECT * bills double; list all columns by name instead"
    ],
    "a": [
      1
    ],
    "e": "On-demand pricing bills by bytes read. On a non-clustered table, a LIMIT clause does not change how much data is read, so SELECT * reads every byte of every column. To look at data, use table preview options such as the console Preview tab or `bq head`, which have no charge. For real queries, select only the needed columns and filter on partitions; a dry run reports an upper bound of bytes.",
    "w": [
      "The stem asks about the bytes billed by this query; caching does not explain why a LIMIT 10 read the full table.",
      "",
      "On-demand billing counts bytes read, not rows returned.",
      "There is no double charge; the cost comes from reading every column in full."
    ],
    "s": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs",
    "from": [
      "data-ai-prep:cloud-15"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "cloud-16",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Spark job on Azure writes output to a temporary folder, then renames the folder at the end. On a storage account with a flat namespace, the final rename takes longer than the job itself. What change addresses this, and what must you know first?",
    "o": [
      "Add more compute to the Spark cluster so the rename finishes sooner",
      "Split the output into more, smaller files so the rename runs in parallel",
      "Keep the flat namespace and raise the job timeout",
      "Use a hierarchical namespace (ADLS Gen2), and know it cannot be reverted to a flat namespace"
    ],
    "a": [
      3
    ],
    "e": "In a flat object store, a folder is only a name prefix, so a rename must process every blob under it. A hierarchical namespace makes moves, renames, and deletes of a directory a single update to the parent entry, which helps Hive and Spark jobs that rename output at the end. Once enabled on an account, it cannot be reverted to a flat namespace.",
    "w": [
      "The rename cost comes from processing every blob under the prefix, not from a lack of compute.",
      "More files means more blobs to rename, which makes the flat-namespace rename slower.",
      "A longer timeout lets the slow rename finish but does not make it faster.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace",
    "from": [
      "data-ai-prep:cloud-16"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "ae-cloud-01",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "One row is one session and one fee type, and no session is in both tables. Where does this slow query do work it does not need?",
    "x": "SELECT session_id, fee_type, fee FROM fees_oct\nUNION\nSELECT session_id, fee_type, fee FROM fees_nov;",
    "o": [
      "`UNION` removes repeats, and there cannot be any here",
      "It should use `SELECT *`, so that the database can choose the columns",
      "It needs an `ORDER BY` at the end",
      "The two halves should be run by two people"
    ],
    "a": [
      0
    ],
    "e": "No row can appear twice here, but `UNION` still compares them all to look for repeats. `UNION ALL` just puts them together. Snowflake's guide to the query profile names this as a common problem.",
    "w": [
      "",
      "Reading every column is more work, not less.",
      "Sorting adds work.",
      "That does not reduce the work."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/ui-snowsight-activity",
    "from": [
      "bi-ae:ae-cloud-01"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-cloud-02",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A BigQuery table of 2 TiB is split into one partition per day. It is not clustered. Which change cuts the cost of a query the most?",
    "o": [
      "Add `LIMIT 100`",
      "Filter to the last 7 days, and name only the columns you need",
      "Run it at night",
      "Save the result as a CSV file, so that nobody has to run it again"
    ],
    "a": [
      1
    ],
    "e": "On demand, you pay for the data a query reads. A date filter skips whole days, and naming columns skips the rest. The dry run shows the size before you pay for it.",
    "w": [
      "On a table that is not clustered, BigQuery still reads everything that the query asks for.",
      "",
      "The price depends on the data read, not on the hour.",
      "That helps next time. This run has already read the data."
    ],
    "s": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs",
    "from": [
      "bi-ae:ae-cloud-02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-cloud-03",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The warehouse bill doubled last month. What do you do first?",
    "o": [
      "Move every job to a smaller warehouse, which costs half as much per hour",
      "Ask everyone to run fewer queries",
      "Change to another vendor",
      "Sort last month's queries by cost, and see what is new"
    ],
    "a": [
      3
    ],
    "e": "It is usually a few jobs, not everything: a model that rebuilds in full every hour, a dashboard that refreshes every few minutes, or a warehouse that never pauses. Fix the largest one, then measure again.",
    "w": [
      "Some would then run longer and cost the same.",
      "You would be guessing at the cause, and slowing everyone down.",
      "That takes months, and the same jobs would come along.",
      ""
    ],
    "s": "https://docs.snowflake.com/en/user-guide/ui-snowsight-activity",
    "from": [
      "bi-ae:ae-cloud-03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-01",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A nightly Snowflake job runs the MERGE below. Tonight the staging table holds two rows for `id = 7`, with different emails, and the target already has a row for id 7. With default settings, what happens?",
    "x": "MERGE INTO dim_customer t\nUSING stg_customer s\n  ON t.id = s.id\nWHEN MATCHED THEN UPDATE SET email = s.email\nWHEN NOT MATCHED THEN INSERT (id, email) VALUES (s.id, s.email);",
    "o": [
      "The statement fails with an error, because two source rows meet one target row and `ERROR_ON_NONDETERMINISTIC_MERGE` is TRUE by default",
      "Snowflake updates the row twice, and the email from the later staging row wins",
      "Snowflake skips id 7 and merges the other rows",
      "Snowflake inserts a second row for id 7"
    ],
    "a": [
      0
    ],
    "e": "Snowflake calls a MERGE nondeterministic when several source rows match one target row for an update or a delete. The `ERROR_ON_NONDETERMINISTIC_MERGE` parameter is TRUE by default, so the statement returns an error. Set to FALSE, Snowflake uses one of the source rows, and its documentation says which one is not defined. Fix the source instead: keep one row per key first, for example with `QUALIFY ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded_at DESC) = 1`, or with `GROUP BY`.",
    "w": [
      "",
      "MERGE follows no order of the staging rows, and with the default setting the statement does not finish at all.",
      "MERGE does not skip a key. The whole statement fails.",
      "The row for id 7 already exists, so both staging rows match it. Extra rows are inserted only for keys that are missing from the target."
    ],
    "s": "https://docs.snowflake.com/en/sql-reference/sql/merge",
    "from": [
      "bi-ae:snow-01"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-02",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A daily job runs `COPY INTO raw_orders FROM @orders_stage`. Yesterday it loaded `orders_1201.csv`. Today someone reruns yesterday's job by mistake, and the file is still in the stage, unchanged. A teammate then suggests adding `FORCE = TRUE`, so that a rerun never misses a file. What happens on the rerun, and what would FORCE change?",
    "o": [
      "The rerun skips the file, because the table's load metadata shows it was loaded. With `FORCE = TRUE`, it would load again and the rows would be duplicated",
      "The rerun loads the rows again, because COPY does not track files. FORCE only changes the error handling",
      "The rerun fails with an error. FORCE makes it skip the file",
      "Both load the file again, but Snowflake removes the duplicate rows on its own"
    ],
    "a": [
      0
    ],
    "e": "COPY INTO keeps load metadata for each table: which files it loaded, with a checksum of each. By default it skips a file that it already loaded, so a rerun is safe. `FORCE = TRUE` loads every file again, and Snowflake's page warns that this can duplicate data. The metadata expires after 64 days. After that, a file's load status is unknown, and COPY skips it unless you set `LOAD_UNCERTAIN_FILES = TRUE`. A file that was changed and staged again has a new checksum, so COPY loads it again.",
    "w": [
      "",
      "COPY does track files: it keeps load metadata for each table. FORCE turns that check off, which is what duplicates the rows.",
      "A file that was already loaded is skipped quietly. It is not reported as an error.",
      "Snowflake does not remove duplicate rows for you."
    ],
    "s": "https://docs.snowflake.com/en/sql-reference/sql/copy-into-table",
    "from": [
      "bi-ae:snow-02"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-03",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Table `orders` has a VARIANT column `doc` that holds JSON with an array `items`. Order 3 has an empty array. The query below returns rows for orders 1 and 2, but none for order 3. The report must list every order, with NULL item fields when there are no items. What do you change?",
    "x": "SELECT o.order_id, i.value:sku::string AS sku\nFROM orders o,\n     LATERAL FLATTEN(INPUT => o.doc:items) i;",
    "o": [
      "Add `OUTER => TRUE` to FLATTEN",
      "Add `RECURSIVE => TRUE` to FLATTEN",
      "Write `TABLE(FLATTEN(...))` in place of `LATERAL FLATTEN(...)`",
      "Add `MODE => 'ARRAY'` to FLATTEN"
    ],
    "a": [
      0
    ],
    "e": "FLATTEN turns each element of an array into a row. With the default `OUTER => FALSE`, an input that cannot be expanded, such as an empty array or a missing path, gives no row, so the order drops out of the result. With `OUTER => TRUE`, FLATTEN returns exactly one row for it, with NULL in KEY, INDEX and VALUE, much like a left join. VARIANT is Snowflake's data type for semi-structured data such as JSON.",
    "w": [
      "",
      "RECURSIVE also expands the elements nested inside each element. It does nothing for an array with no elements.",
      "That is another way to call the same function, with the same default of `OUTER => FALSE`.",
      "MODE says whether to flatten objects, arrays or both. An empty array still gives no rows."
    ],
    "s": "https://docs.snowflake.com/en/sql-reference/functions/flatten",
    "from": [
      "bi-ae:snow-03"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-04",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A standard stream `cust_stream` tracks the table `customers`. Since the stream was last consumed, one row changed: the email of customer 42 was updated. A job counts the rows in the stream to report how many customers changed, and it reports 2. What explains the 2?",
    "o": [
      "A standard stream shows an update as a DELETE row and an INSERT row, both with `METADATA$ISUPDATE` = TRUE",
      "The stream recorded the change once for each column of the table",
      "The update ran inside a transaction, which Snowflake records twice",
      "The stream is stale and repeats old changes"
    ],
    "a": [
      0
    ],
    "e": "A stream returns the changed rows with extra metadata columns. `METADATA$ACTION` is INSERT or DELETE, and an update appears as a pair: a DELETE row with the old values and an INSERT row with the new values, both with `METADATA$ISUPDATE` = TRUE. To count changed customers, count distinct keys. A standard stream also nets out changes between two offsets: a row that was inserted and then deleted before the stream was read does not appear at all.",
    "w": [
      "",
      "A stream records changed rows, not changed columns. One updated row gives one pair of rows, however many columns changed.",
      "A transaction does not double the change rows. The pair comes from the way a stream shows an update.",
      "A stale stream has lost its unread changes, and you have to create it again. It does not repeat changes."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/streams-intro",
    "from": [
      "bi-ae:snow-04"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "skip"
    }
  },
  {
    "id": "snow-05",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A stream on `orders` fed a task that was suspended during a long change freeze. Two months later someone resumes the task, and it fails because the stream is stale. The table has the default data retention of 1 day. What happened, and what is the fix?",
    "o": [
      "Nothing read the stream within the table's retention period, which Snowflake extends for a stream by up to 14 days by default. The unread changes are gone, so create the stream again and rebuild what was missed from the table",
      "Streams expire after exactly 30 days. Resume the task twice to bring the stream back",
      "Suspending a task deletes its stream. Resume the task with a new schedule",
      "The stream is only paused. A SELECT on it moves the offset forward and clears the error"
    ],
    "a": [
      0
    ],
    "e": "A stream stores only an offset, a point in the table's change history. If nothing consumes the stream within the table's data retention period, the offset falls outside that history and the stream becomes stale. To prevent this, Snowflake extends the retention for an unconsumed stream, up to `MAX_DATA_EXTENSION_TIME_IN_DAYS`, which is 14 days by default. The `STALE_AFTER` column of `SHOW STREAMS` says when a stream will go stale. A stale stream cannot be repaired: create it again with CREATE STREAM, and find the missed changes another way, for example by comparing the table with the target.",
    "w": [
      "",
      "Staleness depends on the retention period and its extension, not on a fixed expiry, and a stale stream cannot be brought back.",
      "Suspending a task leaves its stream in place. The stream went stale because nothing read it.",
      "A SELECT never moves a stream's offset. Only a DML statement that reads the stream does, and a stale stream has lost its changes anyway."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/streams-intro",
    "from": [
      "bi-ae:snow-05"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "skip"
    }
  },
  {
    "id": "snow-06",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An X-Small Snowflake warehouse uses 1 credit per hour. A job resumes it 30 times a day, runs one 10-second query each time, and suspends it again at once. About how many credits does the warehouse use per day?",
    "o": [
      "About 0.5, because each resume is billed for at least 60 seconds",
      "About 0.08, because billing is per second",
      "30, because each resume is billed as a full hour",
      "About 0.25, because the first minute is billed at half rate"
    ],
    "a": [
      0
    ],
    "e": "Snowflake bills a warehouse per second, with a 60-second minimum each time it starts or resumes. 30 resumes of 60 billed seconds are 30 minutes, which is 0.5 credits on an X-Small. Per-second billing alone would give 300 seconds, about 0.08 credits. Snowflake's cost page also warns that suspending and resuming within the first minute leads to several charges, because the 1-minute minimum starts over at each resume. Run the queries in fewer batches, or keep the warehouse up for a short auto-suspend time.",
    "w": [
      "",
      "Per-second billing starts only after the first 60 seconds of each resume.",
      "Warehouses are billed per second after the first minute, not per hour.",
      "There is no half rate. The first minute is billed in full."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/cost-understanding-compute",
    "from": [
      "bi-ae:snow-06"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-07",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Last month an admin ran the grant below. Analysts with role `analyst_ro` still get \"does not exist or not authorized\", both on the old tables and on `fct_returns`, which a dbt run created yesterday. Which grants fix both problems?",
    "x": "GRANT SELECT ON ALL TABLES IN SCHEMA sales.mart TO ROLE analyst_ro;",
    "o": [
      "USAGE on database `sales` and on schema `sales.mart`, plus `GRANT SELECT ON FUTURE TABLES IN SCHEMA sales.mart`",
      "OWNERSHIP of every table in the schema",
      "The same `ON ALL TABLES` grant again, because it covers new tables from then on",
      "The role ACCOUNTADMIN for the analysts"
    ],
    "a": [
      0
    ],
    "e": "To query a table, a role needs SELECT on the table and USAGE on its database and schema. That is why the old tables fail too. `ON ALL TABLES` affects only the tables that exist when you run it, so `fct_returns` was never granted. `ON FUTURE TABLES` gives the privilege on tables created later. If both the database and the schema have future grants, the schema's grants win. In dbt, the `grants` config can give the same access each time a model is built.",
    "w": [
      "",
      "Ownership is far more than read access, and it takes control of the tables away from the team that builds them.",
      "`ON ALL TABLES` covers only the tables that exist at that moment, every time you run it.",
      "ACCOUNTADMIN is the most powerful role. Give read access with the smallest grants that work."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/security-access-control-overview",
    "from": [
      "bi-ae:snow-07"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snow-08",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A vendor fixes a bad file and uploads it again under the same name, `sales_0412.csv`, to the stage that a Snowpipe with auto-ingest loads from. The fixed rows never appear in the table. Why?",
    "o": [
      "Snowpipe skips a file whose path and name match one in its load history, even when the content changed",
      "Snowpipe loads only once a day, so the file waits for the next daily run",
      "A pipe with auto-ingest cannot load CSV files",
      "Snowpipe loaded the file, but into a hidden staging table"
    ],
    "a": [
      0
    ],
    "e": "Snowpipe keeps a load history for each pipe and ignores any staged file whose path and name match a file in it, even if the file was changed. Upload the fix under a new name. Snowpipe's history lasts 14 days, while the load metadata of bulk COPY INTO lasts 64 days on the table. Snowpipe runs on compute that Snowflake manages, while COPY INTO runs on your warehouse. Auto-ingest starts a load from a cloud storage event, and the other way is a call to the Snowpipe REST API. Snowpipe does not promise to load files in the order they arrived.",
    "w": [
      "",
      "Snowpipe loads files soon after they arrive, not on a daily schedule.",
      "Snowpipe loads CSV files. The file format is not the problem.",
      "There is no hidden table. Snowpipe skipped the file."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro",
    "from": [
      "bi-ae:snow-08"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "skip"
    }
  },
  {
    "id": "snow-09",
    "t": "cloud",
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "You create the task below to move new rows from a stream every 5 minutes. A day later nothing has run, and the task has no run history. What did you most likely forget?",
    "x": "CREATE TASK load_orders\n  WAREHOUSE = etl_wh\n  SCHEDULE = '5 MINUTES'\n  WHEN SYSTEM$STREAM_HAS_DATA('orders_stream')\nAS\n  INSERT INTO orders_hist\n  SELECT order_id, amount FROM orders_stream;",
    "o": [
      "`ALTER TASK load_orders RESUME`, because a new task starts suspended",
      "A COMMIT after the INSERT",
      "A CRON expression, because SCHEDULE does not take minutes",
      "A grant of SELECT on the stream to the task itself"
    ],
    "a": [
      0
    ],
    "e": "Snowflake creates every task suspended, so it runs only after `ALTER TASK ... RESUME`. The WHEN condition skips a run while the stream is empty. Snowflake's CREATE TASK page says that checking it needs no compute resources, so the warehouse stays off. If a run is still going when the next one is due, Snowflake skips that next run, because only one run of a scheduled task goes at a time. A task can use a warehouse that you name, as here, or serverless compute that Snowflake manages.",
    "w": [
      "",
      "The INSERT commits on its own. The task never started.",
      "`SCHEDULE = '5 MINUTES'` is a valid schedule. CRON is another option, not a requirement.",
      "A task runs with the privileges of its owner's role. And this one never got as far as reading the stream."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/tasks-intro",
    "from": [
      "bi-ae:snow-09"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "skip"
    }
  }
]);
