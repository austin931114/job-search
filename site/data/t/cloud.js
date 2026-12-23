// Term cards, primary topic Cloud data platforms. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "snowflake-virtual-warehouse",
    "term": "Virtual warehouse (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "virtual warehouse",
      "virtual warehouses",
      "Snowflake warehouse"
    ],
    "short": "An independent compute cluster in Snowflake that runs queries and loads, separate from storage.",
    "more": "Each warehouse is its own cluster and shares no compute with other warehouses. Credit use doubles with each size step, from 1 credit per hour at X-Small. Billing is per second with a 60-second minimum each time it starts, and auto-suspend and auto-resume are on by default.",
    "ex": "Moving `bi_wh` from MEDIUM to LARGE doubles its credits per running hour.",
    "vs": "A multi-cluster warehouse adds clusters of the same size for concurrency; resizing changes the size of the cluster for query speed.",
    "test": "Say that storage and compute are separate, so a busy ETL warehouse does not slow a BI warehouse.",
    "see": [
      "snowflake-multi-cluster-warehouse",
      "snowflake-result-cache",
      "snowflake-micro-partition"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snowflake-virtual-warehouse"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-multi-cluster-warehouse",
    "term": "Multi-cluster warehouse",
    "full": "",
    "topic": "cloud",
    "match": [
      "multi-cluster warehouse",
      "multi-cluster warehouses"
    ],
    "short": "A Snowflake warehouse that adds and removes clusters to handle many concurrent queries.",
    "more": "Snowflake recommends multi-cluster warehouses for fully automated scaling for concurrency. Resizing is mainly for making individual queries faster and gives only limited help with queuing.",
    "ex": "40 analysts open dashboards at 9:00 and short queries queue; extra clusters start and the queue clears.",
    "vs": "Resizing (a larger size) helps one heavy query; multi-cluster helps many small concurrent queries.",
    "test": "Match the symptom: queued queries point to multi-cluster, one slow heavy query points to a larger size.",
    "see": [
      "snowflake-virtual-warehouse",
      "snowflake-result-cache"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-multi-cluster-warehouse"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-micro-partition",
    "term": "Micro-partition",
    "full": "",
    "topic": "cloud",
    "match": [
      "micro-partition",
      "micro-partitions",
      "partition pruning in Snowflake"
    ],
    "short": "Snowflake's unit of storage: a block of 50 MB to 500 MB of uncompressed data, stored by column.",
    "more": "Snowflake keeps metadata about the rows in each micro-partition. Query pruning uses that metadata to skip micro-partitions that cannot match a filter. Clustering depth measures how much micro-partitions overlap for given columns; smaller is better.",
    "ex": "A query profile that shows partitions scanned equal to partitions total means no pruning happened.",
    "vs": "Unlike Hive-style partitions, micro-partitions are created automatically; you do not define them.",
    "test": "Explain pruning with metadata, and read partitions scanned against partitions total in the query profile.",
    "see": [
      "snowflake-clustering-key",
      "snowflake-virtual-warehouse"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snowflake-micro-partition"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-clustering-key",
    "term": "Clustering key (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "clustering key",
      "clustering keys",
      "automatic clustering"
    ],
    "short": "Columns or expressions Snowflake uses to co-locate similar rows in the same micro-partitions.",
    "more": "Use it on multi-terabyte tables whose queries are selective or sort the data, and share the same filter columns. Snowflake recommends at most 3 or 4 columns, ordered from lowest to highest cardinality. Reclustering consumes credits and adds storage.",
    "ex": "`ALTER TABLE events CLUSTER BY (event_date);` for a 30 TB table filtered by date.",
    "vs": "BigQuery clustering and Databricks liquid clustering solve the same problem on other platforms.",
    "test": "Say when not to use it: small tables, or a key with very low cardinality (a Boolean) or very high cardinality.",
    "see": [
      "snowflake-micro-partition",
      "bigquery-clustered-table",
      "liquid-clustering"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snowflake-clustering-key"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-time-travel",
    "term": "Time Travel (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "Time Travel",
      "UNDROP",
      "Fail-safe"
    ],
    "short": "Access to data as it was at an earlier point within a retention period, including dropped objects.",
    "more": "Retention is 1 day by default. Standard edition allows up to 1 day; Enterprise and higher allow up to 90 days for permanent objects. Use AT or BEFORE to query or clone past states, and UNDROP to restore a dropped object. When Time Travel ends, data moves to Fail-safe for 7 days, and only Snowflake can recover it.",
    "ex": "`UNDROP TABLE orders;` fails if a table named `orders` already exists, so rename that one first.",
    "vs": "Fail-safe follows Time Travel, lasts 7 days, and only Snowflake can recover from it.",
    "test": "Know the default (1 day), the Enterprise maximum (90 days), and the UNDROP name conflict.",
    "see": [
      "snowflake-zero-copy-clone",
      "snowflake-micro-partition"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-time-travel"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-zero-copy-clone",
    "term": "Zero-copy clone",
    "full": "",
    "topic": "cloud",
    "match": [
      "zero-copy clone",
      "zero-copy cloning",
      "CREATE TABLE ... CLONE"
    ],
    "short": "A Snowflake copy of a table, schema, or database that shares the source's micro-partitions at creation.",
    "more": "A new clone uses no extra data storage. Each later change to the clone or the source writes new micro-partitions owned only by that table. Combine with AT or BEFORE to clone a past state.",
    "ex": "`CREATE TABLE orders_dev CLONE orders;` then update 1% of rows: only the new micro-partitions add storage.",
    "vs": "A CTAS copy writes all data again and pays full storage at once.",
    "test": "Explain why a clone is instant and cheap, and that grants are not copied for most objects.",
    "see": [
      "snowflake-time-travel",
      "snowflake-micro-partition"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-zero-copy-clone"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "snowflake-result-cache",
    "term": "Result cache (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "result cache",
      "persisted query results"
    ],
    "short": "Snowflake keeps query results for 24 hours and can return them again without recomputing.",
    "more": "Each reuse resets the 24-hour period, up to 31 days. Reuse needs the exact same query text, unchanged underlying data, no non-reusable functions such as RANDOM, and the right privileges. Meeting all conditions still does not guarantee reuse. `USE_CACHED_RESULT` controls it.",
    "ex": "A dashboard re-running the identical query an hour later, with no new data, can reuse the result.",
    "vs": "It is not a fix for queuing of different queries; that needs more clusters.",
    "test": "List the reuse conditions, especially exact text match and unchanged data.",
    "see": [
      "snowflake-virtual-warehouse",
      "snowflake-multi-cluster-warehouse"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snowflake-result-cache"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "snowflake-stream",
    "term": "Stream (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "Snowflake stream",
      "Snowflake streams",
      "METADATA$ACTION"
    ],
    "short": "An object that records DML changes to a table as change data capture, by storing an offset.",
    "more": "Rows carry METADATA$ACTION (INSERT or DELETE) and METADATA$ISUPDATE. The offset advances only when the stream is used in a DML transaction; a plain SELECT does not advance it. A stream goes stale if its offset falls outside the source table's retention, and is commonly consumed by a scheduled task.",
    "ex": "`INSERT INTO hist SELECT * FROM orders_stream;` consumes the changes; the next SELECT returns 0 rows if nothing new arrived.",
    "vs": "A dynamic table keeps a query result fresh by target lag without you writing the consume step.",
    "test": "Say which statement advances the offset, and that an UPDATE shows as a DELETE and INSERT pair.",
    "see": [
      "snowflake-dynamic-table",
      "snowpipe"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-stream"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "snowflake-dynamic-table",
    "term": "Dynamic table",
    "full": "",
    "topic": "cloud",
    "match": [
      "dynamic table",
      "dynamic tables",
      "target lag"
    ],
    "short": "A Snowflake table that materializes a SELECT query and keeps the result up to date.",
    "more": "Target lag sets how fresh the data must be, for example 10 minutes behind the base tables. Refresh mode can be AUTO (the default), INCREMENTAL, FULL, or ADAPTIVE, and Snowflake infers the dependency graph of a chain of dynamic tables.",
    "ex": "`TARGET_LAG = '10 minutes'` keeps a daily revenue table at most about 10 minutes behind.",
    "vs": "Streams and tasks need you to write the change processing and schedule; dynamic tables are declarative.",
    "test": "Explain target lag, and that actual lag can exceed it when refreshes run long.",
    "see": [
      "snowflake-stream",
      "lakeflow-pipelines"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-dynamic-table"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "snowpipe",
    "term": "Snowpipe",
    "full": "",
    "topic": "cloud",
    "match": [
      "Snowpipe",
      "COPY INTO"
    ],
    "short": "Snowflake's continuous loading service that loads files soon after they land in a stage.",
    "more": "Snowpipe uses Snowflake-provided compute, while bulk COPY INTO runs on a warehouse you size. It is triggered by cloud event notifications (`AUTO_INGEST = TRUE`) or the REST API. Load metadata is kept 14 days for Snowpipe and 64 days for bulk loads.",
    "ex": "Aim for compressed files of about 100 to 250 MB; very small files do not guarantee lower latency.",
    "vs": "COPY INTO runs each statement in a single transaction; Snowpipe groups files into transactions itself.",
    "test": "Pick Snowpipe for steady arrival of files and COPY INTO for scheduled bulk loads.",
    "see": [
      "snowflake-stream",
      "snowflake-virtual-warehouse"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowpipe"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "snowflake-flatten",
    "term": "FLATTEN and VARIANT",
    "full": "",
    "topic": "cloud",
    "match": [
      "FLATTEN",
      "LATERAL FLATTEN",
      "VARIANT"
    ],
    "short": "FLATTEN is a Snowflake table function that explodes a VARIANT, OBJECT, or ARRAY into rows.",
    "more": "Output columns include SEQ, KEY, PATH, INDEX, VALUE, and THIS. OUTER defaults to FALSE, so rows with an empty array produce no output rows. Use LATERAL when a later FLATTEN must reference an earlier one.",
    "ex": "`SELECT o.id, f.value:sku FROM orders o, LATERAL FLATTEN(input => o.items) f;`",
    "vs": "An inner join drops unmatched rows the same way OUTER => FALSE drops empty arrays.",
    "test": "Explain why orders with an empty items array vanish, and fix it with `OUTER => TRUE`.",
    "see": [
      "snowflake-stream",
      "parquet"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:snowflake-flatten"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "delta-lake",
    "term": "Delta Lake",
    "full": "",
    "topic": "cloud",
    "match": [
      "Delta Lake",
      "Delta table",
      "Delta tables"
    ],
    "short": "An open source storage layer that adds a transaction log to Parquet files for ACID tables on a data lake.",
    "more": "It is the default table format on Databricks. It gives ACID transactions, time travel, schema enforcement, and unified batch and streaming on S3, ADLS, GCS, or HDFS.",
    "ex": "`SELECT * FROM sales VERSION AS OF 40;`",
    "vs": "Apache Iceberg is another open table format with similar goals.",
    "test": "Say what the transaction log adds on top of plain Parquet.",
    "see": [
      "delta-transaction-log",
      "apache-iceberg",
      "parquet"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-lake"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "delta-transaction-log",
    "term": "Delta transaction log",
    "full": "",
    "topic": "cloud",
    "match": [
      "_delta_log"
    ],
    "short": "The file-based log in `_delta_log` that records every commit to a Delta table.",
    "more": "It has an open protocol any system can read, and it gives ACID guarantees. Time travel needs both a version's log entry and its data files. `delta.logRetentionDuration` keeps history 30 days by default.",
    "ex": "`DESCRIBE HISTORY sales` lists operations, user, and timestamp, newest first.",
    "vs": "VACUUM removes data files, not log files; it skips directories that begin with an underscore.",
    "test": "Explain why history can list a version that time travel cannot read.",
    "see": [
      "delta-vacuum",
      "delta-lake"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-transaction-log"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "delta-vacuum",
    "term": "VACUUM (Delta)",
    "full": "",
    "topic": "cloud",
    "match": [],
    "short": "Deletes data files no longer referenced by a Delta table and older than a retention threshold.",
    "more": "The default threshold is 7 days (`delta.deletedFileRetentionDuration`). After VACUUM you cannot time travel to versions older than the retention. A safety check blocks shorter retention unless you disable it, and DRY RUN lists files that would be deleted. In Databricks Runtime 18.0 and above, and on Unity Catalog managed tables from Databricks Runtime 12.2 LTS, time travel beyond the deleted file retention is blocked.",
    "ex": "`VACUUM sales DRY RUN;`",
    "vs": "OPTIMIZE compacts files; VACUUM only deletes old unreferenced ones.",
    "test": "Link VACUUM to failed time travel queries, and warn against short retention.",
    "see": [
      "delta-transaction-log",
      "delta-optimize"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-vacuum"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "delta-optimize",
    "term": "OPTIMIZE (Delta)",
    "full": "",
    "topic": "cloud",
    "match": [
      "OPTIMIZE"
    ],
    "short": "Rewrites a Delta table's data files to improve layout, such as compacting small files.",
    "more": "Readers are not interrupted, and results are the same before and after. Bin-packing is idempotent. With liquid clustering it groups data by clustering keys; without it, it can take a ZORDER BY clause. Predictive optimization runs it automatically on Unity Catalog managed tables.",
    "ex": "`OPTIMIZE events;` on a table with 200,000 small files.",
    "vs": "VACUUM deletes old files; OPTIMIZE writes new compacted ones.",
    "test": "Name it as the fix for many small files from frequent streaming writes.",
    "see": [
      "delta-vacuum",
      "liquid-clustering"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-optimize"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "delta-merge",
    "term": "MERGE INTO (Delta)",
    "full": "",
    "topic": "cloud",
    "match": [
      "MERGE INTO",
      "upsert"
    ],
    "short": "Upserts a source into a Delta table: matched rows are updated, unmatched rows are inserted.",
    "more": "Only one source row may match a given target row; several matching source rows can make the merge fail. `WHEN NOT MATCHED BY SOURCE` updates or deletes target rows with no source match. Deduplicate the source first.",
    "ex": "`MERGE INTO customers c USING updates u ON c.id = u.id WHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN INSERT *`",
    "vs": "INSERT INTO only appends, so reruns create duplicates.",
    "test": "Mention deduplicating the source and keeping the merge idempotent for reruns.",
    "see": [
      "delta-lake",
      "delta-schema-evolution"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-merge"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "delta-schema-evolution",
    "term": "Schema enforcement and evolution (Delta)",
    "full": "",
    "topic": "cloud",
    "match": [
      "schema enforcement",
      "mergeSchema"
    ],
    "short": "Delta rejects writes whose columns do not exist or whose types do not fit, unless you enable evolution.",
    "more": "All inserted columns must exist in the target, and types must match or be safely castable. Enable evolution with the `mergeSchema` option or the `WITH SCHEMA EVOLUTION` clause. Enforcement does not apply to non-Delta formats such as CSV.",
    "ex": "`df.write.option(\"mergeSchema\", \"true\").mode(\"append\").saveAsTable(\"main.sales.orders\")`",
    "vs": "Enforcement blocks bad writes; evolution deliberately allows new columns.",
    "test": "Say you turn on evolution per write, on purpose, not by default.",
    "see": [
      "delta-lake",
      "delta-merge",
      "medallion-architecture"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:delta-schema-evolution"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "liquid-clustering",
    "term": "Liquid clustering",
    "full": "",
    "topic": "cloud",
    "match": [
      "liquid clustering",
      "CLUSTER BY",
      "Z-order",
      "ZORDER"
    ],
    "short": "A Databricks data layout method that replaces partitioning and ZORDER by clustering on keys you can change.",
    "more": "Databricks recommends it for all new tables. It is not compatible with partitioning or ZORDER on the same table. OPTIMIZE clusters data incrementally, and automatic liquid clustering chooses keys from the workload when predictive optimization is on.",
    "ex": "`CREATE TABLE events (...) CLUSTER BY (event_date, customer_id);`",
    "vs": "Z-order is the older approach, applied by `OPTIMIZE ... ZORDER BY` on tables without liquid clustering, and it only takes effect when OPTIMIZE runs.",
    "test": "Say the current recommendation is liquid clustering, not partitioning plus Z-order.",
    "see": [
      "delta-optimize",
      "snowflake-clustering-key"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:liquid-clustering"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "medallion-architecture",
    "term": "Medallion architecture",
    "full": "",
    "topic": "cloud",
    "match": [
      "medallion architecture",
      "bronze layer",
      "silver layer",
      "gold layer"
    ],
    "short": "A layered lakehouse design: bronze for raw data, silver for cleaned data, gold for business-ready data.",
    "more": "Bronze keeps the raw state of the source in its original formats and allows reprocessing. Silver is validated, cleaned, deduplicated, and enriched. Gold is aggregated and modeled for dashboards. Databricks calls it a best practice, not a requirement.",
    "ex": "Kafka events land in bronze as VARIANT or string, are parsed into silver, and summarized into gold daily revenue.",
    "vs": "It is a design pattern, not a product feature.",
    "test": "Say why bronze keeps raw data: you can rebuild silver and gold after a bug.",
    "see": [
      "delta-lake",
      "auto-loader",
      "lakeflow-pipelines"
    ],
    "topics": [
      "cloud",
      "design"
    ],
    "roles": [
      "data-ai",
      "bi-ae",
      "solutions"
    ],
    "from": [
      "data-ai-prep:medallion-architecture"
    ],
    "imp": {
      "bi-ae": "less",
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "unity-catalog",
    "term": "Unity Catalog",
    "full": "",
    "topic": "cloud",
    "match": [
      "Unity Catalog"
    ],
    "short": "Databricks governance layer for data and AI assets, with a three-level namespace `catalog.schema.object`.",
    "more": "It enforces access control, tracks lineage, and logs activity for auditing. For managed tables it governs and manages the file storage lifecycle; for external tables it governs only.",
    "ex": "`SELECT * FROM main.sales.orders;`",
    "vs": "The AWS Glue Data Catalog stores table metadata for AWS engines; Unity Catalog also governs access and lineage on Databricks.",
    "test": "Name the three levels and the managed against external difference.",
    "see": [
      "delta-lake",
      "glue-crawler"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:unity-catalog"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "auto-loader",
    "term": "Auto Loader",
    "full": "",
    "topic": "cloud",
    "match": [
      "Auto Loader",
      "cloudFiles"
    ],
    "short": "A Databricks Structured Streaming source, `cloudFiles`, that incrementally processes new files in cloud storage.",
    "more": "It records discovered files in RocksDB in the checkpoint, so each file is processed exactly once. Directory listing mode is the default; Databricks recommends file notification mode with file events for most workloads. It can infer and evolve schema and rescue unexpected data.",
    "ex": "`spark.readStream.format(\"cloudFiles\").option(\"cloudFiles.format\", \"json\").load(path)`",
    "vs": "Snowpipe is the Snowflake service for continuous file loading.",
    "test": "Explain how it avoids reprocessing files after a restart: the checkpoint.",
    "see": [
      "medallion-architecture",
      "snowpipe",
      "lakeflow-pipelines"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:auto-loader"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "lakeflow-pipelines",
    "term": "Lakeflow pipelines",
    "full": "",
    "topic": "cloud",
    "match": [
      "Lakeflow pipelines",
      "Delta Live Tables",
      "Spark Declarative Pipelines"
    ],
    "short": "Databricks declarative framework for batch and streaming pipelines, formerly Delta Live Tables (DLT).",
    "more": "It is built on Apache Spark Declarative Pipelines and uses streaming tables, materialized views, and flows. Expectations check data quality: warn by default, `ON VIOLATION DROP ROW`, or `ON VIOLATION FAIL UPDATE`. The Python module is now `from pyspark import pipelines as dp`.",
    "ex": "`CONSTRAINT valid_id EXPECT (id IS NOT NULL) ON VIOLATION DROP ROW`",
    "vs": "Snowflake dynamic tables are a similar declarative idea inside Snowflake.",
    "test": "Recognize the old name DLT and the three expectation actions.",
    "see": [
      "auto-loader",
      "medallion-architecture",
      "snowflake-dynamic-table"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:lakeflow-pipelines"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "apache-iceberg",
    "term": "Apache Iceberg",
    "full": "",
    "topic": "cloud",
    "match": [
      "Apache Iceberg",
      "Iceberg"
    ],
    "short": "An open table format for huge analytic datasets, readable by many engines.",
    "more": "It supports schema evolution (add, drop, update, rename), hidden partitioning, partition layout evolution, and time travel to a table snapshot. Engines include Spark, Flink, Trino, Snowflake, BigQuery, and Athena.",
    "ex": "Change a table's partition layout from daily to hourly without rewriting old data.",
    "vs": "Delta Lake is the default table format on Databricks; both add table features on top of data files.",
    "test": "Recognize it as an open table format, not a file format like Parquet.",
    "see": [
      "delta-lake",
      "parquet"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:apache-iceberg"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "avro",
    "term": "Apache Avro",
    "full": "",
    "topic": "cloud",
    "match": [
      "Avro"
    ],
    "short": "A row-based data serialization format with a compact binary encoding and a self-describing schema.",
    "more": "It works well with message buses such as Kafka, and it was the original default format of Confluent Schema Registry, which also supports Protobuf and JSON Schema. BigQuery calls Avro the preferred format for loading, because blocks can be read in parallel even when compressed.",
    "ex": "Kafka producers write Avro records; a job converts them to a Parquet-based table for analytics.",
    "vs": "Parquet's columnar layout gives more efficient analytic queries than Avro's row-based storage.",
    "test": "Pick Avro for transport and ingestion, Parquet for analytic scans.",
    "see": [
      "parquet",
      "auto-loader"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:avro"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "adls-hierarchical-namespace",
    "term": "ADLS Gen2 hierarchical namespace",
    "full": "Azure Data Lake Storage Gen2",
    "topic": "cloud",
    "match": [
      "hierarchical namespace",
      "ADLS Gen2",
      "Azure Data Lake Storage"
    ],
    "short": "A storage account setting that gives Azure blob data real directories with atomic directory operations.",
    "more": "Moving, renaming, or deleting a directory updates a single parent entry instead of every blob under a prefix. This speeds up Hive and Spark jobs that rename output at the end. Once enabled, it cannot be reverted to a flat namespace.",
    "ex": "A job's final rename of `/tmp/run42` to `/out/2026-12-15` becomes one metadata update.",
    "vs": "A flat namespace only fakes folders with slashes in blob names.",
    "test": "Mention the one-way switch before recommending it.",
    "see": [
      "microsoft-fabric",
      "parquet"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:adls-hierarchical-namespace"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "microsoft-fabric",
    "term": "Microsoft Fabric",
    "full": "",
    "topic": "cloud",
    "match": [
      "Microsoft Fabric",
      "OneLake",
      "Azure Data Factory",
      "Azure Synapse"
    ],
    "short": "A SaaS analytics platform with workloads such as Data Factory, Data Engineering, Data Warehouse, and Power BI over one lake, OneLake.",
    "more": "OneLake is built on ADLS Gen2, and Fabric Data Warehouse stores data in Delta Lake format. Microsoft calls Data Factory in Fabric the next generation of Azure Data Factory, the managed ETL and ELT service built from pipelines, activities, linked services, and integration runtimes. Azure Synapse Analytics contains the same data integration engine as Azure Data Factory.",
    "ex": "Ingest with a Fabric Data Factory pipeline, transform in a Spark notebook, report in Power BI, all reading OneLake.",
    "vs": "Azure Data Factory and Synapse are separate Azure services; Fabric is one SaaS platform.",
    "test": "Say what each is at a recognition level, and that new integration work is steered to Fabric Data Factory.",
    "see": [
      "adls-hierarchical-namespace",
      "delta-lake"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:microsoft-fabric"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "bigquery-partitioned-table",
    "term": "BigQuery partitioned table",
    "full": "",
    "topic": "cloud",
    "match": [
      "partitioned table",
      "partitioned tables",
      "_PARTITIONTIME"
    ],
    "short": "A BigQuery table split by a time-unit column, ingestion time, or integer range, so filters skip partitions.",
    "more": "A filter on the partition column lets BigQuery scan only matching partitions, which cuts bytes billed. The limit is 10,000 partitions per table. Prefer clustering when partitions would hold less than about 10 GB each.",
    "ex": "`WHERE event_date BETWEEN '2026-12-01' AND '2026-12-07'` reads 7 daily partitions.",
    "vs": "Clustering sorts blocks inside a table or partition and does not give an exact cost estimate before the query runs.",
    "test": "Say that on-demand pricing bills bytes read, and that LIMIT does not reduce them on a non-clustered table.",
    "see": [
      "bigquery-clustered-table",
      "athena"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:bigquery-partitioned-table"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "bigquery-clustered-table",
    "term": "BigQuery clustered table",
    "full": "",
    "topic": "cloud",
    "match": [
      "clustered table",
      "clustered tables",
      "clustering columns"
    ],
    "short": "A BigQuery table whose storage blocks are sorted by up to four clustering columns.",
    "more": "Filters on clustering columns prune blocks. Column order matters: queries that filter on the first column benefit most. You do not get an accurate cost estimate before the query runs. On a clustered table, LIMIT can reduce bytes scanned.",
    "ex": "Partition `events` by `event_date` and cluster by `customer_id`.",
    "vs": "Partitioning gives a strict cost estimate before execution and fits partitions of 10 GB or more.",
    "test": "Know the four-column limit and when to use clustering first.",
    "see": [
      "bigquery-partitioned-table",
      "snowflake-clustering-key"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:bigquery-clustered-table"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "query-profile",
    "term": "Query profile",
    "full": "",
    "topic": "cloud",
    "match": [
      "query profile",
      "query plan"
    ],
    "local": true,
    "short": "The page that shows what a query did, step by step: rows read, time, and memory.",
    "more": "Look for four things: nearly every partition read, far more rows after a join, data written to disk, and a removal of repeats nobody needed.",
    "ex": "The scan reads 1,460 of 1,460 partitions, so the date filter is not being used.",
    "vs": "The query text says what you asked. The profile says what the database did.",
    "test": "Compare a fast run with a slow one.",
    "see": [
      "snowflake-micro-partition",
      "explain"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-query-profile"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "cost-dry-run",
    "term": "Dry run (cost)",
    "full": "",
    "topic": "cloud",
    "match": [
      "dry run"
    ],
    "local": true,
    "short": "Asking BigQuery how much data a query would read, without running it.",
    "more": "You can also set a limit on what a query may bill.",
    "ex": "\"This query will process 34 GB when run.\"",
    "vs": "`LIMIT 100` does not cut the cost of a table that is not clustered.",
    "test": "Say that you check the size before you run a query on a large table.",
    "see": [
      "bigquery-partitioned-table"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-cost-dry-run"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "snowflake-nondeterministic-merge",
    "term": "Nondeterministic MERGE (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "nondeterministic MERGE",
      "ERROR_ON_NONDETERMINISTIC_MERGE"
    ],
    "short": "A MERGE in which two or more source rows match the same target row for an update or a delete, so the result would depend on which row wins.",
    "more": "Snowflake stops such a MERGE with an error by default, because the parameter `ERROR_ON_NONDETERMINISTIC_MERGE` is TRUE. Set to FALSE, it uses one of the rows, and which one is not defined. Source rows that match no target row are all inserted, so a repeated new key gives repeated rows.",
    "ex": "Two staging rows for `id = 7`, with different emails, meet one row in `dim_customer`.",
    "vs": "A deterministic MERGE has at most one source row for each target row.",
    "test": "Keep one row per key in the source first, for example with `QUALIFY ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded_at DESC) = 1`.",
    "see": [
      "delta-merge",
      "row-number"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-snowflake-nondeterministic-merge"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snowflake-load-metadata",
    "term": "Load metadata (COPY INTO)",
    "full": "",
    "topic": "cloud",
    "match": [
      "load metadata",
      "LOAD_UNCERTAIN_FILES"
    ],
    "short": "Snowflake's record, kept for each table, of which files COPY INTO has already loaded, so that a rerun skips them.",
    "more": "COPY INTO skips a staged file that the load metadata lists, unless the file was changed and staged again, which gives it a new checksum. `FORCE = TRUE` loads every file again and can duplicate rows. The metadata expires after 64 days. After that a file's load status is unknown, and COPY skips it unless `LOAD_UNCERTAIN_FILES = TRUE`.",
    "ex": "Rerunning yesterday's `COPY INTO raw_orders FROM @orders_stage` loads nothing new.",
    "vs": "Snowpipe keeps its own load history for each pipe, for 14 days.",
    "test": "Run a load twice and check that the row count did not change.",
    "see": [
      "snowpipe",
      "pipe-idempotency"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-snowflake-load-metadata"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snowflake-task",
    "term": "Task (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "Snowflake task",
      "Snowflake tasks",
      "ALTER TASK",
      "SYSTEM$STREAM_HAS_DATA"
    ],
    "short": "A SQL statement or stored procedure that Snowflake runs on a schedule, often to read a stream.",
    "more": "A new task starts suspended, so run `ALTER TASK ... RESUME` to start it. A condition such as `WHEN SYSTEM$STREAM_HAS_DATA('orders_stream')` skips runs while the stream is empty. Only one run of a scheduled task goes at a time, and a run that would overlap is skipped. A task uses a warehouse that you name or serverless compute, and tasks can be chained into a task graph.",
    "ex": "`CREATE TASK load_orders WAREHOUSE = etl_wh SCHEDULE = '5 MINUTES' AS INSERT INTO orders_hist SELECT order_id, amount FROM orders_stream;`",
    "vs": "An Airflow DAG schedules work from outside the warehouse. A task runs inside Snowflake.",
    "test": "Say why a new task has no run history: it was never resumed.",
    "see": [
      "snowflake-stream",
      "airflow-dag"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-snowflake-task"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "skip"
    }
  },
  {
    "id": "snowflake-future-grant",
    "term": "Future grant (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "future grant",
      "future grants",
      "ON FUTURE TABLES"
    ],
    "short": "A grant that gives a role a privilege on objects that will be created later in a schema or database.",
    "more": "`GRANT SELECT ON FUTURE TABLES IN SCHEMA db.s TO ROLE r` covers tables created after the grant. `ON ALL TABLES` covers only the tables that exist when you run it. If both the database and the schema have future grants, the schema's grants win. The role also needs USAGE on the database and the schema.",
    "ex": "dbt creates `fct_returns`, and analysts can read it without a new grant.",
    "vs": "A grant `ON ALL TABLES` is a one-time grant on what exists now.",
    "test": "Create a test table, then query it with the reader role.",
    "see": [
      "snowflake-access-control"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-snowflake-future-grant"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "snowflake-access-control",
    "term": "Access control (Snowflake)",
    "full": "",
    "topic": "cloud",
    "match": [
      "Snowflake RBAC",
      "SECURITYADMIN",
      "SYSADMIN",
      "USERADMIN",
      "ACCOUNTADMIN"
    ],
    "short": "Snowflake gives privileges to roles, and roles to users and to other roles.",
    "more": "A role above another in the hierarchy gets all of that role's privileges. Among the system roles, ACCOUNTADMIN holds SYSADMIN and SECURITYADMIN, SECURITYADMIN manages grants, USERADMIN creates users and roles, SYSADMIN creates warehouses and databases, and PUBLIC is given to everyone. Snowflake advises granting the top role of your own hierarchy to SYSADMIN. To read a table, a role needs SELECT on it and USAGE on its database and schema.",
    "ex": "`GRANT ROLE analyst_ro TO ROLE reporting_admin;` gives reporting_admin everything that analyst_ro can do.",
    "vs": "A privilege allows one action on one object. A role collects privileges, so you grant one role instead of many privileges.",
    "test": "Explain why an analyst sees \"does not exist or not authorized\" when only SELECT was granted.",
    "see": [
      "snowflake-future-grant"
    ],
    "topics": [
      "cloud"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-snowflake-access-control"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  }
]);
