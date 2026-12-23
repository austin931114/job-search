# How well the study site covers the data engineering question bank

Checked 2026-12-23 against [data-engineering.md](data-engineering.md) (DE-001 to DE-074) and the site data in `site/data/` (q, scen, t, guide and interview). Read only: no site file was changed.

## How the rows were scored

- **Covered:** an item, or a small set of items, teaches the same skill with the same twist at the depth asked, including the follow-ups the report gives.
- **Shallow:** the topic is on the site, but not at that depth or without the twist.
- **Missing:** no item teaches even the base skill.
- Where a row reports no follow-ups, the row is judged on its own question plus the next step of the bank's usual chain (for example "define, then when to pick which, then build" for warehouse and lake rows). Where the follow-ups are a prep vendor's own list (the bank says so), they are noted but not required.
- Content was judged, not role tags. The last column names the role whose tag is missing on the best item: data-ai for data engineer titles, bi-ae for BI and analytics engineer titles.
- Ids: quiz items and scenarios by their id (mod-12, dai-des-s01). Study guide sections as guide id plus section title, for example dai-mod (Slowly changing dimensions). Interview guide topics as guide#topic (bi#star, design#datamodel), their practice questions as guide#question id (bi#q-case-1), and db guide practice items by the number the page shows (db#p14; a review on 2026-12-23 renumbered them from the inventory's count, which starts at 0). Term cards as "term" plus id.
- Not counted (3 rows): DE-040 and DE-041 are employer topic lists, not questions. DE-063 gives only a take-home's length and format, with no topic.

## 1. Row by row

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| DE-001 | new:de-product-sense | bi#case, bi#q-case-1, ae-rk-01, ana-case, bi#q-quality-2, dai-mod | Shallow | The metric drop case is taught (clarify, rule out bad data, split, test causes), and ae-rk-01 has the "warn people, show the last good number" step. Missing: "should the metric stay on the dashboard" as its own answer, and the step from the case to modeling that product and querying the model. | data-ai (all case items are bi-ae or analyst) |
| DE-002 | de-modeling-product | dai-mod (Four steps, grain first), dai-des-s01, ae-des-01, design#datamodel, bi#star | Shallow | The method (grain, facts, dimensions, keys) is taught on card transactions and a theater. No worked model for a photo sharing, ride sharing or e-commerce product, and no "now write SQL on the model you drew" step. | none |
| DE-003 | de-warehouse-vs-lake | term medallion-architecture, dai-cloud (Lakehouse building blocks), design#pipeline, ae-des-06 | Shallow | The layers are defined, and ae-des-06 places cleanup steps in layers. No item builds a medallion model for a domain: which retail tables sit in bronze, silver and gold, where deduplication and history happen, and what the gold star or aggregates look like. | none |
| DE-004 | de-scd | bi#saas, ae-saas, mod-05, mod-14, dai-mod (Slowly changing dimensions), ae-sql-s02 | Shallow | No item maintains a cumulative table: yesterday's state full outer joined with today's rows, totals carried forward, one partition per day, and a rebuild when an old day arrives late. bi#saas uses the same join only to label monthly MRR changes. | data-ai (bi#saas and ae-saas are bi-ae only) |
| DE-005 | de-system-design | snow-04, snow-05, snow-08, snow-09, cloud-05, dai-cloud (Snowflake recovery, cloning, and change tracking), dai-des-s03 | Shallow | Snowpipe, streams, tasks and dynamic tables are taught one at a time. No design joins them: real-time sales landing (Snowpipe Streaming or the Kafka connector), MERGE into history on the transaction id, late corrections, and one view over fresh and historical rows. | none |
| DE-006 | de-snowflake | bi#speed, bi#s-55, cloud-04, dai-cloud (Snowflake compute and storage) | Covered | Nothing at the depth asked. Query profile, partitions scanned against total, lost pruning, spilling, a clustering key and when a bigger warehouse helps are all taught. Search optimization is not mentioned. | data-ai (the diagnosis walk-throughs bi#speed and bi#s-55 are bi-ae only; cloud-04 is data-ai) |
| DE-007 | de-warehouse-vs-lake | dai-cloud (Lakehouse building blocks; Delta Lake on Databricks), terms delta-lake, apache-iceberg, medallion-architecture, an-19 | Shallow | Each piece is defined. No item compares a lakehouse with a warehouse or says when to pick each. | none |
| DE-008 | de-pipeline-design | dai-llm (RAG on Foundry IQ), design#rag, dai-des-s05, dai-dbg-s05, design#s-solar, design-29 | Shallow | Chunking, embedding and incremental indexing are taught for RAG, and design#s-solar reads PDFs from owners. No end to end document pipeline: raw store with a content hash, parse and OCR steps that record failures, a metadata table, reprocessing only changed documents, and a rerun after a parser change. | none |
| DE-009 | de-modeling-product | design#datamodel, dai-mod, ae-des-01, dai-des-s01 | Shallow | No fitness app model (users, devices, workouts, daily activity) and no step from entities to facts and metrics. Possibly the same report as DE-042. | data-ai (design#datamodel is solutions only) |
| DE-010 | de-warehouse-vs-lake | term medallion-architecture, dai-cloud (Lakehouse building blocks), design#pipeline | Shallow | The definition is taught (bronze raw, silver cleaned, gold modeled, why keep raw). The next step of the usual chain, when the pattern is worth it, is not, and nothing builds one (see DE-003, DE-007). All tagged Less important. | none |
| DE-011 | de-file-formats | dai-cloud (Delta Lake on Databricks), term delta-lake, cloud-06, cloud-07, cloud-08, cloud-09, cloud-10 | Covered | Nothing at the depth asked (transaction log, ACID, time travel, VACUUM, OPTIMIZE, liquid clustering, MERGE, schema evolution). | none |
| DE-012 | de-orchestration-airflow | dai-pipe (Tasks, sensors, and trigger rules; Scheduling: data interval, timetables, catchup), pipe-05, pipe-06 | Shallow | Sensors and trigger rules are taught; Assets are only named in a table. No item answers the dependency question: one DAG when one team owns both jobs, an Asset schedule across DAGs, a sensor in reschedule mode with a timeout, and waiting on the data rather than the task status. The section is tagged Can skip. | none |
| DE-013 | de-monitoring | dai-pipe (Diagnosing a bad run), pipe-01, dai-dbg-s01, db#some-deadlock, design#retries | Shallow | db#some-deadlock has the twist (fails now and then, a rerun works) but only for one known cause. Missing: comparing failed and good runs (error, time, input size, upstream timing) to find the cause, retries with backoff only for transient errors, and tracking the failure rate. | data-ai (db#some-deadlock is support only, design#retries solutions only) |
| DE-014 | de-spark | had-14, had-13, bd-09, dai-strm (How Spark runs a job) | Shallow | had-14 explains how Spark differs from MapReduce. No item answers "when would you still pick Hadoop". | data-ai (the Hadoop items are support only) |
| DE-015 | de-warehouse-vs-lake | terms oltp, olap, db-33, db#dbtypes, db#p14, db#keys | Covered | Nothing at the depth asked (both workloads, column storage, when reports move to a warehouse, normalize or denormalize). | data-ai (all are support only) |
| DE-016 | de-modeling-product | mod-01, mod-02, mod-05, mod-07, dai-mod (Keys and special dimensions) | Shallow | Grain, allocation and accumulating snapshots are taught. No supply chain model: one fact per stage (purchase order, receipt, inventory snapshot, order line, shipment line), keys that carry across stages, and one order shipped from several warehouses. | none |
| DE-017 | de-scd | dai-mod (Slowly changing dimensions), dai-des-s01, mod-12, mod-14, bi#scd, ae-dbg-02, ae-mod-03 | Covered | Nothing at the depth asked (type 2 build, facts on surrogate keys, late facts looked up by event date, late dimensions with a placeholder). Not taught, but only on the vendor's list: a backdated change that splits an existing history row, and indexes. | none |
| DE-018 | de-cloud-aws | design#numbers, strm-18, cloud-11, cloud-12, cloud-13, cloud-14, dai-cloud (AWS, Azure, and Google Cloud) | Shallow | The throughput sum is taught only in the design guide, and AWS services only one at a time. No AWS data pipeline that turns a peak rate into shards or partitions, S3 layout and file sizes, Glue or EMR, Athena or Redshift, and cost as volume grows. | data-ai (design#numbers is solutions only) |
| DE-019 | de-pipeline-design | dai-des-s03, dai-des-s04, dai-strm (Batch or streaming; Spark tuning defaults), dai-pipe | Covered | Nothing at the depth asked (flow, high volume, failure handling, batch or streaming). | none |
| DE-020 | de-modeling-product | design#datamodel, db#keys, mod-07, dai-mod (Star, snowflake, and normalization) | Shallow | Keys, links, indexes and normal forms are taught on a tool library. No ride sharing schema: rider and driver as roles of one user, vehicles that change over time, ride requests matched to drivers, a many to many link table, and the normalization choice defended. | data-ai (design#datamodel is solutions only, db#keys support only) |
| DE-021 | de-modeling-product | dai-des-s02, dai-sql-10, dai-sql-s06, dai-des-s03, dai-cloud (File formats and lake layout) | Shallow | Sessions with a gap rule and partitioning by event date are taught. No model of events from several device types: a device dimension, linking anonymous device ids to a user, a sessions table built from events, and partition plus clustering choices at high volume. | none |
| DE-022 | de-modeling-product | design#datamodel, db#keys, dai-mod, mod-07 | Shallow | No worked riders, drivers, vehicles, trips and payments schema with its foreign keys, and none of the next steps (partitioning at scale, history, SQL on the model). | data-ai (design#datamodel is solutions only) |
| DE-023 | de-system-design | dai-des-s03, cloud-07, cloud-11, cloud-12, cloud-13, dai-cloud (File formats and lake layout), design#numbers | Shallow | Ingestion at volume and Parquet layout are taught. Missing: sizing two years of storage, Kafka retention against lake retention, cheaper storage tiers, compaction, and daily rollups so that most queries skip the raw data. | none |
| DE-024 | de-pipeline-design | design#s-solar, design#s-file, design#files, cloud-10, dai-pipe (Idempotent and incremental loads), bi#q-incremental-3 | Covered | Nothing at the depth asked (daily files from many providers, a map per provider, an alert when a file is missing, keeping yesterday's data, a column check when the format changes). The forecast-ready output table is not discussed, but it was not asked. | data-ai (the file designs are solutions only) |
| DE-025 | de-kafka-streaming | strm-08, strm-17, dai-des-s03, design#batch, term batch-vs-streaming | Shallow | Windows and watermarks are taught. No top N per city over a sliding window, no store to serve it from, and no choice between raw counts and growth over a baseline. | none |
| DE-026 | de-system-design | strm-08, dai-sql (Window functions and frames), mod-01, dai-des-s02 | Shallow | Ranking per group and stream windows are taught. Missing: turning playback progress into a qualified view (80 percent watched), one row per qualified view, precomputed counts per title and window, and rewatches and late events. | none |
| DE-027 | de-spark | strm-01, strm-02, strm-07, dai-dbg-s03, dai-strm (Spark tuning defaults that explain symptoms), term spark-data-skew, spk-12 | Covered | Nothing at the depth asked (skew, AQE thresholds, salting, partition counts, out of memory fixes). | none |
| DE-028 | de-spark | strm-03, spk-13, bd-09, spk-02, term spark-shuffle, dai-strm (How Spark runs a job) | Covered | Nothing at the depth asked (broadcast join with threshold and hint; narrow and wide transformations and the shuffle at the stage boundary). | data-ai for narrow and wide (the quiz items bd-09 and spk-02 are support only; data-ai sees it only in the spark-shuffle term card) |
| DE-029 | de-modeling-star | bi#saas, ae-saas, dai-mod, dai-sql (Window functions and frames), sql-16 | Shallow | A customer by month revenue table and its SQL are taught. No subscription star: an event fact (start, change, cancel), a monthly snapshot fact, plan and subscriber dimensions, and window SQL on that star. | data-ai (bi#saas and ae-saas are bi-ae only) |
| DE-030 | de-modeling-star | bi#saas, ae-saas, dai-mod, dai-sql (Window functions and frames) | Shallow | Same as DE-029. | data-ai |
| DE-031 | de-modeling-product | design#datamodel, mod-01, dai-sql (Window functions and frames) | Shallow | The small schema method is taught. No event schema with entry and exit times per crossing, and no query on it (time per crossing, then the fastest today). | data-ai (design#datamodel is solutions only) |
| DE-032 | de-modeling-product | dai-mod, dai-des-s01, design#datamodel, mod-11 | Shallow | Keys, history and "copy the price into the order" are taught. No bookings model (listing, host, guest, booking, nightly price, review), no normalize or denormalize choice, no partitioning for scale, no price history with SQL on it. | none |
| DE-033 | de-modeling-product | dai-mod, dai-cloud (File formats and lake layout), bd-13, design#datamodel | Shallow | Partitioning by date and partitioning against bucketing are taught in separate places. No item takes one design from tables to partitions to scale and then to SQL on it. | data-ai for bd-13 (support only) |
| DE-034 | de-takehome | snow-03, pd-06, dai-py (Files, formats, and dates) | Shallow | Flattening is taught for Snowflake FLATTEN and pandas explode. No PySpark item: reading JSON with a schema, selecting nested fields, explode against explode_outer, and checking row counts after flattening. | none |
| DE-035 | de-incremental-cdc | design#sync, design-06, design-07, design-09, design-10, design-11, design#reconcile, design#s-solar, term pipe-cdc, dai-pipe (Idempotent and incremental loads), ae-sql-s02 | Covered | Nothing at the depth asked (CDC, which system wins a conflict, deletes, loops, mapping each source to one schema, proving that both agree). | data-ai (the sync design items are solutions only) |
| DE-036 | de-modeling-product | bd-13, spk-14, dai-cloud (File formats and lake layout) | Shallow | bd-13 says what partitioning and bucketing are. No item defends them for a ride sharing table past 1 TB: date partitions, bucketing or hashing on the join key, the bucket count, and the trouble with a high-cardinality partition key. | data-ai (bd-13 and spk-14 are support only) |
| DE-037 | de-kafka-streaming | strm-08, dai-strm (Structured Streaming: watermarks, state, recovery), dai-des-s03, strm-13 | Covered | Nothing at the depth asked (tumbling windows on event time, a watermark, late rows, delivery guarantees). Tagged Less important. | none |
| DE-038 | new:de-product-sense | bi#q-case-2, bi#semantic, ana-case, ae-met-02 | Shallow | Choosing and defining a metric is taught. Missing: how you would move the KPI (levers, an experiment), and the follow-on ride hailing model with pseudocode. | data-ai |
| DE-039 | new:de-product-sense | bi#semantic, ae-met-02, ae-des-02, bi#q-reconcile-3 | Shallow | Metric definitions are taught on "active drivers". No feed engagement metric: numerator and denominator, distinct users counted from detail rows, and a guardrail. | data-ai |
| DE-040 | de-pipeline-design | none | Not counted | Employer's topic list, not a question. | n/a |
| DE-041 | de-warehouse-vs-lake | none | Not counted | Employer's topic list, not a question. | n/a |
| DE-042 | de-modeling-product | dai-mod, design#datamodel, design#clarify, bi#dashboard, dai-sql (Window functions and frames) | Shallow | No fitness model with workout and daily activity facts, and no trend chart built on it (for example a 7 day rolling average). Asking for constraints first is taught in design#clarify. Possibly the same report as DE-009. | data-ai (design#datamodel and design#clarify are solutions only, bi#dashboard bi-ae only) |
| DE-043 | de-grain | bi#semantic, bi#q-semantic-2, ae-met-02, ae-des-02, mod-01, ae-mod-01 | Covered | Nothing at the depth asked (settle and write down the definition, then state each table's grain). | data-ai (all but mod-01 are bi-ae only) |
| DE-044 | de-system-design | design#productize, design#s-solar, bi#semantic, dai-pipe | Shallow | Settings instead of copied code, and one reader with a map per source, are taught; so is a semantic layer. No design of a config-driven ingestion platform: a config schema per source, checking the config, generated DAGs, adding a new source, and a semantic layer on the gold tables. | data-ai (design topics are solutions only, bi#semantic bi-ae only) |
| DE-045 | de-system-design | dai-des-s02, design#datamodel | Shallow | Click events at two grains are taught for ads. No URL shortener data model: links, a click fact with time, referrer and device, daily rollups per link, unique visitors, bot filtering. | none |
| DE-046 | de-idempotency-backfill | db#ddl, db#half-backfill, dai-pipe | Covered | Nothing at the depth asked (add the column without a rewrite, fill in batches, resume a stopped fill, build the index without blocking, make it required only at zero empty rows). The warehouse version (Delta or Snowflake, fill by partition) is not taught. | data-ai (the db guide is support only) |
| DE-047 | de-system-design | bi#semantic, ae-met-02, dai-des-s03, dai-pipe (Idempotent and incremental loads) | Shallow | bi#semantic says distinct counts cannot be added across periods. No pipeline design: a user by hour activity table loaded each hour, DAU and WAU counted from it, a lookback for late events, and mergeable approximate counts (HyperLogLog). | data-ai (bi#semantic and ae-met-02 are bi-ae only) |
| DE-048 | de-spark | strm-03, spk-13, spk-14, dai-strm (How Spark runs a job), dai-sql (Window functions and frames) | Shallow | Broadcast hash and sort merge joins are taught. Missing: shuffle hash join and broadcast nested loop join and when Spark picks each, and GROUP BY against window functions in Spark. The follow-ups (SCD, star, idempotency, CDC) are covered under DE-049 and DE-050. | data-ai for spk-13 and spk-14 (support only) |
| DE-049 | de-scd | dai-mod (Slowly changing dimensions; Star, snowflake, and normalization), bi#scd, mod-10, mod-11 | Covered | Nothing at the depth asked. | none |
| DE-050 | de-idempotency-backfill | pipe-01, dai-pipe (Idempotent and incremental loads), dai-des-s04, dai-dbg-s01, term pipe-cdc, ae-sql-s02, sql-16 | Covered | Nothing at the depth asked, including the consecutive login SQL (sql-16). | none |
| DE-051 | de-kafka-streaming | dai-des-s03, dai-strm (Kafka: ordering, groups, and delivery), dai-cloud (File formats and lake layout), pipe-14, snow-08 | Shallow | Exactly once and quarantine are taught. Missing: schema handling with a registry and a compatibility rule, checks on each micro-batch (Great Expectations is named only once, in the db guide), and how Snowflake reads the stream. | none |
| DE-052 | de-orchestration-airflow | dai-pipe (Alerting and lineage), pipe-01, design#retries | Shallow | Callbacks are listed and retry rules are taught in the design guide. No item says where each part lives in Airflow: task retries with a delay and exponential backoff for timeouts, 429 and 5xx, no retry on other 4xx, the alert from on_failure_callback after the last retry, and an idempotent write. | data-ai (design#retries is solutions only) |
| DE-053 | de-pipeline-design | dai-des-s03, dai-des-s04, dai-cloud (Snowflake compute and storage; recovery, cloning, and change tracking), snow-08, cloud-05 | Shallow | A streaming design exists for a lakehouse, and a batch Airflow design exists. No design with several streaming sources into Snowflake: landing each source, deduplicating across sources, MERGE run by a stream and task, and what Airflow still runs. | none |
| DE-054 | de-dbt | dai-dbg-s02, dbt-01, dbt-02, dbt-03, dai-cloud (AWS, Azure, and Google Cloud), bi#walkthrough | Shallow | dbt and Snowflake pitfalls are taught one by one, and Data Factory gets one table row. No frame for a "problems I hit" story across the three tools (cause, fix, the check that now catches it). The story itself has to be the owner's own. | none |
| DE-055 | de-snowflake | snow-04, snow-05, snow-09, cloud-03, cloud-05, dai-cloud (Snowflake recovery, cloning, and change tracking) | Shallow | Each feature is taught. No item writes the combined SQL, and the Time Travel AT and BEFORE syntax appears nowhere on the site. | none |
| DE-056 | de-dbt | dbt-01, dbt-02, dbt-03, dbt-04, pipe-10, dai-dbt (Incremental models), bi#incremental, dai-dbg-s02 | Covered | Nothing at the depth asked. | none |
| DE-057 | de-dbt | dbt-01, dbt-02, dbt-03, bi#incremental, bi#q-incremental-1, bi#q-incremental-2, dai-dbg-s02 | Covered | Nothing at the depth asked. The experience itself has to be the owner's own. | none |
| DE-058 | de-modeling-star | dai-mod (Star, snowflake, and normalization), bi#star, bi#q-star-2, terms oltp, olap, db#p14 | Covered | Nothing at the depth asked. | bi-ae for the OLTP and OLAP part (term cards and db items are support only) |
| DE-059 | de-takehome | dai-py (Files, formats, and dates; Errors, logging, and tests), pd-06, design-53, bi#takehome | Shallow | Reading and cleaning files are taught. Missing: the load into a database (table with types, parameterized inserts or an upsert in one transaction, a rerun that does not duplicate) and a check on counts after the load. | none |
| DE-060 | de-takehome | bi#takehome, bi#q-takehome-1, bi#q-takehome-2, ae-des-04, ae-rk-02, strm-01 to strm-07 | Shallow | Presenting and changing a take-home live is taught. No PySpark pipeline practice: a small job with read, transform functions, partitioned write, and a test with a local SparkSession. | data-ai (bi#takehome, ae-des-04 and ae-rk-02 are bi-ae only) |
| DE-061 | de-takehome | bi#takehome, design-53, dai-py (Errors, logging, and tests), bi#q-code-2 | Shallow | README and tests are taught. Missing: project layout, config instead of hard-coded paths, logging, and a formatter and linter run before handing in; formatting appears nowhere on the site. | data-ai (bi#takehome and bi#q-code-2 are bi-ae only) |
| DE-062 | de-takehome | bi#takehome, design#pipeline, bi#q-takehome-1 | Shallow | The "100 times bigger" follow-up gets a one-line answer. Missing: what to build in so a reviewer sees it can grow (chunked or parallel reads, incremental loads, partitioned output, idempotent reruns) and a README section on scale. | data-ai |
| DE-063 | de-takehome | none | Not counted | Format only (about a week, a requirements document), no topic. | n/a |
| DE-064 | de-modeling-product | dai-mod (Four steps, grain first), ae-mod-01, ae-des-01, bi#star, bi#s-inuse | Shallow | "State the grain first" is taught well. No delivery marketplace model: orders, deliveries, couriers, merchants, one order with several deliveries, and delivery status times. | none |
| DE-065 | de-pipeline-design | design#pipeline, dai-des-s02, dai-sql-s06, bi#semantic, bi#dashboard, dai-pipe | Covered | Nothing at the depth asked (one row, three layers, tests, late data, scale, then dashboards). | data-ai (design#pipeline is solutions only; dai-des-s02 is data-ai) |
| DE-066 | de-modeling-star | dai-mod, dai-des-s01, design#datamodel, mod-04 | Shallow | Missing: a retail sales star (store, product, date) with the price paid on the fact line, a list price history (type 2, or a price fact by product, store and day), and reporting "by price" through price bands. | none |
| DE-067 | new:de-product-sense | bi#q-case-2, bi#semantic, bi#dashboard, ae-des-03, dai-mod | Shallow | Metrics, definitions and dashboard critique are taught. No item chains success metrics to the model behind them and then to the charts. | data-ai |
| DE-068 | de-modeling-star | dai-des-s01, dai-des-s03, dai-cloud (Snowflake recovery, cloning, and change tracking), dai-mod | Shallow | Inferred members and streaming ingest are taught separately. No near real time star: micro-batch fact loads, dimension lookups at load time, which attributes can wait for a batch, and a stated refresh lag for aggregates. | none |
| DE-069 | de-monitoring | dai-pipe (Data quality checks and gates; Alerting and lineage), pipe-11, pipe-12, pipe-13, design-42, bi#quality | Shallow | Freshness, volume, severity and "never started" alerts are taught. Great Expectations (suites, checkpoints, stored results), the reported follow-up, is named only once, in the db guide. | none |
| DE-070 | de-late-data | dai-des-s02, dai-des-s03, dai-strm (Batch or streaming), design#batch, design#idempotency | Covered | Nothing at the depth asked. | none |
| DE-071 | de-late-data | dai-mod (Slowly changing dimensions), dai-des-s01, term late-arriving-fact, bi#star, dai-sql (Window functions and frames) | Covered | Nothing at the depth asked (placeholder or inferred member row, updated when the dimension arrives; running totals in the SQL guide). | none |
| DE-072 | de-snowflake | cloud-04, dai-cloud (Snowflake compute and storage), bi#speed, bi#s-55 | Covered | Nothing at the depth asked (clustering, pruning, and why "add an index" is the wrong first idea in Snowflake). Search optimization is not mentioned. | data-ai for the speed and index part (bi#speed and bi#s-55 are bi-ae only) |
| DE-073 | de-snowflake | dai-cloud (Snowflake compute and storage; recovery, cloning, and change tracking), cloud-01, cloud-02, cloud-03, cloud-05, snow-02, snow-04, snow-08, snow-09 | Shallow | Everything in the round is taught except data sharing (shares, a consumer database, reader accounts), which appears nowhere on the site. | none |
| DE-074 | de-modeling-product | design#datamodel, db#keys, dai-mod, mod-07 | Shallow | Same as DE-022. | data-ai (design#datamodel is solutions only) |

## 2. Counts

71 rows counted (74 less DE-040, DE-041 and DE-063).

| | Covered | Shallow | Missing |
|---|---|---|---|
| All rows | 21 | 50 | 0 |

| Topic tag | Rows counted | Covered | Shallow | Missing |
|---|---|---|---|---|
| de-modeling-product | 13 | 0 | 13 | 0 |
| de-system-design | 6 | 0 | 6 | 0 |
| de-pipeline-design | 5 | 3 | 2 | 0 |
| de-takehome | 5 | 0 | 5 | 0 |
| de-modeling-star | 5 | 1 | 4 | 0 |
| de-warehouse-vs-lake | 4 | 1 | 3 | 0 |
| new:de-product-sense | 4 | 0 | 4 | 0 |
| de-snowflake | 4 | 2 | 2 | 0 |
| de-spark | 4 | 2 | 2 | 0 |
| de-scd | 3 | 2 | 1 | 0 |
| de-kafka-streaming | 3 | 1 | 2 | 0 |
| de-dbt | 3 | 2 | 1 | 0 |
| de-orchestration-airflow | 2 | 0 | 2 | 0 |
| de-monitoring | 2 | 0 | 2 | 0 |
| de-idempotency-backfill | 2 | 2 | 0 | 0 |
| de-late-data | 2 | 2 | 0 | 0 |
| de-file-formats | 1 | 1 | 0 | 0 |
| de-cloud-aws | 1 | 0 | 1 | 0 |
| de-incremental-cdc | 1 | 1 | 0 | 0 |
| de-grain | 1 | 1 | 0 | 0 |

Notes on the counts:
- No row is Missing: every counted row has at least a partial item. The gaps are in depth and in worked cases, not in topics.
- Role tags: on 35 of the 71 rows, the best item lacks the row's role tag. 10 of the 21 Covered rows (DE-006, 015, 024, 028, 035, 043, 046, 058, 065, 072) are covered only through items tagged support, solutions or bi-ae. Someone studying only the data-ai role sees 11 of the 71 rows Covered.
- The off-role items that matter most: design#datamodel, design#pipeline, design#sync, design#numbers and design#retries (solutions only); bi#case, bi#semantic, bi#saas, bi#speed and bi#takehome (bi-ae only); the oltp and olap term cards, db#ddl, bd-13, bd-09 and had-14 (support only).

## 3. Gaps, ranked by Missing plus Shallow rows

Ties are ordered by the number of rows in the tag. "Reported" follow-ups come from the bank rows; where the reports give none, the bank's usual chain is used and marked as such. Subject ids are written group/subject, as in the SUB lines (the page is subject.html?id= the part after the slash).

### 1. de-modeling-product (13 Shallow)

- **Opening:** "Design the data model for a ride sharing app" (also photo sharing, e-commerce, bookings, fitness, delivery marketplace). **Answer:** Ask which questions the business needs answered, name the processes (request, trip, payment, rating), state each fact's grain ("one row per completed trip"), then the dimensions (rider, driver, vehicle, city, date) with surrogate keys.
- **Follow-up 1, keys and cardinality (reported, DE-020, DE-016):** "One driver to many trips, many to many riders and requests; one order shipped from several warehouses." **Answer:** A driver has many trips through a foreign key on the trip. A many to many link (riders sharing a trip, order lines split across shipments) gets its own table at that grain, such as one row per shipment line with the order line key and the quantity shipped.
- **Follow-up 2, scale (reported, DE-036, DE-032, DE-033):** "Defend bucketing and hash partitioning once tables pass 1 TB." **Answer:** Partition the big facts by event date so that date filters skip files, and bucket (or hash or cluster) on the join key such as driver_id so that joins and per-driver queries read less and shuffle less. Keep the bucket count fixed and sized for files of a few hundred MB, and never partition on a column with millions of values.
- **Follow-up 3, history and SQL (reported, DE-032, DE-002, DE-031):** "SCD for prices, then write SQL on your own model." **Answer:** Copy the price paid into the booking or order fact, and keep the list price as type 2 history (price, valid_from, valid_to) for "price as of" questions. Then write the query the business asked, such as the top 3 drivers per city last week with ROW_NUMBER; if the query is awkward, the grain is wrong.
- **Where:** No data-ai item walks a product schema end to end. Add a new scenario to `site/data/scen/design.js` (next to dai-des-s01) for ride sharing, with cardinality, partitioning and a SQL step. Add data-ai quiz items on partitioning against bucketing to `site/data/q/modeling.js`, or add the data-ai role to bd-13. design#datamodel (interview/design-topics-4.js) already teaches keys, links and indexes; tagging it for data-ai would close the role gap on five rows. **Subject:** data/model.

### 2. de-system-design (6 Shallow)

- **Opening:** "Design a pipeline that serves hourly, daily and weekly active users, refreshed every hour" (DE-047), or "600 million Kafka events a day, kept two years" (DE-023). **Answer:** Keep one deduplicated row per user per hour of activity, loaded each hour. Count DAU and WAU from those rows, because distinct users cannot be summed from smaller periods.
- **Follow-up 1, volume and cost (usual chain; cost reported inside DE-023 and DE-047):** **Answer:** 600 million a day is about 7,000 events a second on average, with peaks several times that. At an assumed 1 KB per event that is about 600 GB a day raw, so keep Kafka retention short, land compressed Parquet by date in object storage, compact small files, move old partitions to cheaper storage, and serve most queries from daily rollups.
- **Follow-up 2, exact or approximate (usual chain):** **Answer:** For weekly counts at this size, store a HyperLogLog sketch per hour and combine sketches for any window. Snowflake documents an average error of about 1.6 percent for its HyperLogLog functions; say that error out loud and keep exact counts where money depends on them.
- **Follow-up 3, late data and the semantic layer (usual chain; semantic layer reported in DE-044):** **Answer:** Recompute the last few hours on every run, keyed on event time, so late events land in the right hour. Define each metric once in a semantic layer over the gold tables, so every dashboard gets the same number; the per-source config only drives ingestion.
- **Where:** Deepen dai-des-s03 (`site/data/scen/design.js`) with a retention and cost step. Add a new active-users scenario to the same file. Add the data-ai role to bi#semantic's distinct count point (`site/data/interview/bi-topics-1.js`), or repeat it in dai-pipe (`site/data/guide/data-ai.js`). **Subject:** data/pipes, with data/metrics for the counting part.

### 3. de-takehome (5 Shallow)

- **Opening:** "Build a small pipeline: read CSV or nested JSON, clean it, load it, answer questions" (DE-034, DE-059, DE-060). **Answer:** Split it into extract, transform and load functions, read with an explicit schema, and load with a parameterized upsert inside one transaction so a rerun does not duplicate. In PySpark, select nested fields by path and use explode_outer on arrays, because explode drops rows whose array is empty or null.
- **Follow-up 1, present and change it live (reported, DE-060):** **Answer:** Lead with the answer and why you trust it, then the grain of each table. Before typing a change, say which outputs it affects; change one function, rerun the tests, and show the counts before and after.
- **Follow-up 2, "it would not scale" (reported, DE-062):** **Answer:** Show that growth was planned: read in chunks or in parallel instead of all at once, load only new data, write partitioned output, and make reruns safe. Add a README section on what changes at 100 times the volume.
- **Follow-up 3, done like real work (reported, DE-061):** **Answer:** A README that runs from a fresh copy and lists assumptions with their effect; unit tests on the transform functions with small fixture data (pytest, and a local SparkSession for PySpark); config instead of hard-coded paths; logging; a formatter and linter run before handing in.
- **Where:** bi#takehome (`site/data/interview/bi-topics-4.js`) holds the presenting advice but is bi-ae only. Add a data-ai practice take-home scenario to `site/data/scen/design.js` or `site/data/scen/code.js`, and a PySpark nested JSON item to `site/data/q/spark.js` with the data-ai role. Deepen dai-py (Errors, logging, and tests) with project layout and linting. **Subject:** talk/takehome, with code/code-data for the code part.

### 4. de-modeling-star (4 Shallow)

- **Opening:** "Design a star schema for subscriptions, then query it" (DE-029, DE-030). **Answer:** Two facts: a subscription event fact (one row per start, plan change, pause or cancel) and a monthly snapshot fact (one row per subscriber per month with plan and recurring revenue). Dimensions: subscriber, plan, date and channel.
- **Follow-up 1, the SQL part uses window functions (reported, DE-029):** **Answer:** LAG over each subscriber's months labels new, upgrade, downgrade and churn; a SUM over a rolling frame gives trailing three month revenue; ROW_NUMBER finds each subscriber's first plan.
- **Follow-up 2, prices (DE-066, no follow-ups reported; usual chain):** **Answer:** The price paid is a fact on the sales line. List prices change, so keep them as type 2 history or as a price fact by product, store and day, and join on the date range for "price as of" reports.
- **Follow-up 3, near real time (DE-068, usual chain):** **Answer:** Append facts in small batches by event time. When a fact arrives before its dimension row, insert an inferred member and fill it in later; refresh the aggregates with a dynamic table or materialized view and state the lag.
- **Where:** bi#saas and ae-saas teach the customer by month table for bi-ae only. Add a subscription star with its SQL as a scenario in `site/data/scen/design.js`, or as quiz items in `site/data/q/modeling.js`. Extend dai-des-s01 with a near real time step. **Subject:** data/model.

### 5. new:de-product-sense (4 Shallow)

- **Opening:** "A dashboard metric dropped for a photo sharing app: how do you find out why?" (DE-001). **Answer:** Clarify the metric and the comparison, and rule out a data problem first (late load, logging change, app release). Then split by platform, app version, country and new against existing users to find where the drop lives, and test two or three causes, cheapest first.
- **Follow-up 1, keep it on the dashboard? (reported, DE-001):** **Answer:** If the number is right, keep it and add a note on what you know. If the data is wrong, mark it as under investigation or show the last good value with its date, so nobody decides on a broken number.
- **Follow-up 2, engagement (DE-039):** **Answer:** Give a numerator and a denominator, such as likes per daily active user or the share of daily users who like or comment at least once. Count distinct users from detail rows, and watch a guardrail such as reports or time spent.
- **Follow-up 3, model the product, then SQL (reported, DE-001, DE-038):** **Answer:** For a photo app: users, posts, a follows table linking user to user, likes and comments as event facts at one row per action, and a daily user activity table for DAU. Then write the metric's SQL on that model.
- **Where:** bi#case, ae-rk-01 and ana-case cover the case for bi-ae and analyst only. Add the data-ai role to bi#case, or add a data-ai scenario to `site/data/scen/design.js` that chains case, model and SQL. **Subject:** data/bizcase, with data/metrics and data/model.

### 6. de-warehouse-vs-lake (3 Shallow)

- **Opening:** "Explain the medallion architecture" (DE-010). **Answer:** Bronze keeps the data as it arrived, append only, so you can rebuild. Silver is typed, deduplicated and conformed; gold is modeled for use, as star schemas or aggregates.
- **Follow-up 1, when to pick a lakehouse or a warehouse (usual chain; DE-007):** **Answer:** A warehouse keeps data in its own managed storage and is simplest when the work is SQL and BI. A lakehouse keeps open table formats (Delta, Iceberg) on object storage so Spark, SQL engines and ML read one copy, which pays off with large raw or semi-structured data, streaming and ML; the line is blurring, since Snowflake reads Iceberg tables and Databricks runs SQL warehouses.
- **Follow-up 2, build one for retail (usual chain; DE-003):** **Answer:** Bronze: raw point of sale files, online orders as JSON, the product feed. Silver: order lines deduplicated on order id and line number, products with type 2 history, stores. Gold: a sales fact at order line grain with product, store and date dimensions, plus daily store and product rollups, with a test at each step that totals still match bronze.
- **Where:** The medallion term card and dai-cloud (Lakehouse building blocks) in `site/data/guide/data-ai.js` are both Less important; deepen the guide section with the comparison. Add a retail medallion scenario to `site/data/scen/design.js` and a lakehouse against warehouse item to `site/data/q/cloud.js`. **Subject:** data/warehouse.

### 7. de-pipeline-design (2 Shallow)

- **Opening:** "Design a pipeline for streaming customer transactions from several sources, with Snowflake, Airflow and Python" (DE-053; no follow-ups reported, usual chain). **Answer:** Land each source raw (Snowpipe Streaming or the Kafka connector for streams, files to a stage for batch), then MERGE into a typed table on the transaction id in a task that a stream drives. Airflow runs the batch sources and the checks; Python parses and validates.
- **Follow-up 1, failure cases (usual chain):** **Answer:** Quarantine bad rows instead of failing the load, alert on a missing source through a freshness check, and keep every step idempotent with MERGE on a key.
- **Follow-up 2, schema drift (usual chain):** **Answer:** Keep raw records as VARIANT or JSON in bronze, map fields explicitly in silver, and alert on a new field instead of breaking the load.
- **Follow-up 3, documents (DE-008, usual chain):** **Answer:** Store each document once with a content hash and metadata, extract text (OCR when needed) in a step that records failures and can retry, then chunk and index if search needs it. Reprocess only changed hashes, and record the parser version so an improved parser can rerun the old documents.
- **Where:** Add a Snowflake streaming scenario to `site/data/scen/design.js` beside dai-des-s03. For documents, deepen dai-llm (RAG on Foundry IQ) in `site/data/guide/data-ai.js` with the ingestion half, or dai-des-s05. **Subject:** data/pipes, and ai/rag for DE-008.

### 8. de-snowflake (2 Shallow)

- **Opening:** "Write a Snowflake query that uses Time Travel, a stream and a task" (DE-055). **Answer:** `CREATE STREAM orders_s ON TABLE orders;` then `CREATE TASK merge_orders WAREHOUSE = wh SCHEDULE = '5 MINUTES' WHEN SYSTEM$STREAM_HAS_DATA('orders_s') AS MERGE INTO orders_clean USING orders_s ...;` and `ALTER TASK merge_orders RESUME;`. The MERGE reads the stream, and its commit moves the stream's offset.
- **Follow-up 1, Time Travel (part of the same prompt):** **Answer:** `SELECT ... FROM orders AT(OFFSET => -3600)` reads the table an hour ago, and `BEFORE(STATEMENT => '<query id>')` reads it just before a bad load. `CREATE TABLE orders_fix CLONE orders BEFORE(STATEMENT => '<query id>')` restores it without copying the data.
- **Follow-up 2, data sharing (reported in the features round, DE-073):** **Answer:** The provider creates a share and grants it a database, schemas and tables; the consumer creates a database from the share and reads live data with no copy. The provider pays for storage and the consumer for its own queries; a reader account serves someone without a Snowflake account, and then the provider pays for the queries too.
- **Where:** Deepen dai-cloud (Snowflake recovery, cloning, and change tracking) in `site/data/guide/data-ai.js` with the combined SQL, and add a data sharing item to `site/data/q/cloud.js`. **Subject:** data/warehouse.

### 9. de-spark (2 Shallow)

- **Opening:** "Which join strategies does Spark use, and when does it pick each?" (DE-048). **Answer:** Broadcast hash join when one side is under `spark.sql.autoBroadcastJoinThreshold` (10 MB by default) or has a hint; sort merge join for two large tables on an equality key; shuffle hash join when a hint asks for it, or sort merge is not preferred and one side's partitions fit in memory. For a join with no equality condition (such as BETWEEN), Spark uses a broadcast nested loop join, or a cartesian product when neither side can be broadcast; both compare every row with every row, so add an equality key if you can.
- **Follow-up 1, GROUP BY against window functions (reported, DE-048):** **Answer:** Both shuffle rows by key. GROUP BY returns one row per group; a window function keeps every row and adds the result, such as a rank or running total. A window with no PARTITION BY sends every row to one task, a common cause of slow jobs and out of memory errors.
- **Follow-up 2, Hadoop instead of PySpark (DE-014):** **Answer:** Spark is the usual choice for batch work today. MapReduce still fits when you maintain existing Hive or MapReduce jobs, or for very large batch work on a cluster with little memory where writing to disk between steps is acceptable; HDFS and YARN often run under Spark anyway.
- **Where:** Deepen dai-strm (How Spark runs a job) in `site/data/guide/data-ai.js` with the join table and the window point. Add data-ai items to `site/data/q/streaming.js` (where strm-01 to strm-07 live), or add the data-ai role to spk-14 and had-14. **Subject:** data/stream.

### 10. de-kafka-streaming (2 Shallow)

- **Opening:** "Talk through a real-time pipeline you built with Kafka and Spark Streaming" (DE-051), or "near real time trending dishes by city" (DE-025). **Answer:** For trending, count orders per dish and city in sliding windows (for example one hour, sliding every five minutes) with a watermark, keep the top N per city in a fast store such as a key-value store, and agree whether "trending" means raw count or growth over a normal level.
- **Follow-up 1, schema handling (reported, DE-051):** **Answer:** Producers write Avro or Protobuf through a schema registry with a compatibility rule (Confluent's default is backward), so consumers can read old and new versions. Records that fail to parse go to a dead letter topic, not into the table.
- **Follow-up 2, validation with Great Expectations (reported, DE-051):** **Answer:** Run an expectation suite (not null, unique id, value ranges, row counts) on each micro-batch inside foreachBatch, or on the landed table through a checkpoint. Quarantine or fail on critical checks and alert on warnings; dbt tests or Lakeflow expectations do the same job.
- **Follow-up 3, Snowflake downstream (reported, DE-051):** **Answer:** The Snowflake Kafka connector, using Snowpipe Streaming, lands rows in a raw table, and a stream with a task, or a dynamic table, builds the clean tables. Another path: Spark writes Parquet or Iceberg to object storage, and Snowpipe or an external or Iceberg table reads it.
- **Where:** Deepen dai-des-s03 (`site/data/scen/design.js`) with schema and validation steps, and add a trending top N scenario to the same file. Deepen dai-strm (Kafka: ordering, groups, and delivery). **Subject:** data/stream.

### 11. de-monitoring (2 Shallow)

- **Opening:** "How would you set up monitoring and alerting for the pipeline?" (DE-069). **Answer:** Watch run state (failed, late, never started), the freshness of each output, row counts against their usual range, and a few business totals. Send each alert with an owner and a runbook, and use severity so that warnings do not page anyone.
- **Follow-up 1, Great Expectations (reported, DE-069):** **Answer:** An expectation suite is a set of checks on a table or batch, and a checkpoint runs it in the pipeline and then acts, for example by sending a notification. Fail the task on critical checks, and keep the results (Data Docs) for audits.
- **Follow-up 2, a task that fails in 10% of runs (DE-013, no follow-ups):** **Answer:** Compare failed and good runs: same error, same time of day, bigger input, late upstream? That separates a bug from a transient error. Fix the cause (memory, a race, a sensor for the late upstream), retry only transient errors with backoff, keep the task idempotent so retries are safe, and track the failure rate.
- **Where:** Deepen dai-pipe (Data quality checks and gates) in `site/data/guide/data-ai.js` with a Great Expectations paragraph, and add a flaky task item to `site/data/q/pipelines.js`. db#some-deadlock (`site/data/interview/db-patterns.js`) is the closest twist but support only. **Subject:** data/quality.

### 12. de-orchestration-airflow (2 Shallow)

- **Opening:** "Two nightly jobs depend on each other: how do you manage the dependency?" (DE-012). **Answer:** If one team owns both, put them in one DAG with a task dependency. Across DAGs, schedule the second DAG on the first one's Asset (`from airflow.sdk import Asset`), or use a sensor in reschedule mode with a timeout; waiting on the data (the partition exists, the row count is sane) is safer than waiting on a task status.
- **Follow-up 1, external API failures (DE-052):** **Answer:** Retry what can recover (timeouts, 429, 5xx) with `retries`, `retry_delay` and `retry_exponential_backoff`, or inside the client with a cap; do not retry other 4xx errors, which will fail the same way. Make the write idempotent so that a retry cannot duplicate rows.
- **Follow-up 2, where the alert comes from (reported, DE-052):** **Answer:** `on_failure_callback` fires after the last retry and sends the page or message; `on_retry_callback` is for logging. A Deadline Alert or a freshness check catches the run that never started or ran too long.
- **Where:** dai-pipe (Tasks, sensors, and trigger rules) in `site/data/guide/data-ai.js` is tagged Can skip; deepen it with the dependency answer. Add retry and callback items to `site/data/q/pipelines.js`. design#retries holds the retry rules for solutions only. **Subject:** data/pipes.

### 13. de-dbt (1 Shallow)

- **Opening:** "Tell me about problems you hit while using Azure Data Factory, Snowflake and dbt" (DE-054; no follow-ups). **Answer:** One real problem told as cause, fix and prevention, for example an incremental model that missed late rows, fixed with a lookback and a unique_key, now caught by a row count test against the source.
- **Follow-up (usual chain for experience questions):** "What would you do differently?" **Answer:** Name the check or design choice that would have caught it earlier, and what it costs.
- **Where:** The story must be the owner's own. A frame and a list of common failure points (dbt incremental gaps, warehouse cost of a full refresh, a copy activity breaking on a schema change) fit bi#walkthrough (`site/data/interview/bi-topics-4.js`) or a new item in `site/data/q/dbt.js`. **Subject:** data/dbt, with talk/project for the story.

### 14. de-scd (1 Shallow)

- **Opening:** "Maintain a cumulative history table that also takes in the current day's sales" (DE-004; no follow-ups). **Answer:** Each day, full outer join yesterday's cumulative table with today's totals on the key, COALESCE the keys, add today's amounts to the running totals, and write today's snapshot as its own partition. Rewriting only today's partition from yesterday's makes reruns safe.
- **Follow-up (usual chain: late rows):** "Sales for an earlier day arrive late." **Answer:** Rebuild from that day forward, which is why the daily facts stay the source of truth and the cumulative table is derived from them.
- **Where:** Add a quiz item or a short scenario to `site/data/q/modeling.js` or `site/data/scen/design.js`. bi#saas already shows the full outer join of two months for bi-ae. **Subject:** data/model.

### 15. de-cloud-aws (1 Shallow)

- **Opening:** "Design a pipeline on AWS that keeps up as data volume grows" (DE-018). **Answer:** Start from the peak rate and the event size, then pick the stream: a Kinesis shard takes up to 1 MB or 1,000 records a second of writes, so shards (or MSK partitions) follow from the rate. Land Parquet in S3 by date (Firehose can convert the format), transform with Glue or EMR, and query with Athena or Redshift.
- **Follow-up (reported: a throughput estimate is expected):** **Answer:** Do the sum out loud, for example 50,000 events a second at 1 KB is about 50 MB a second, so at least 50 shards before headroom, and then say what grows next (file count, scan cost) and how you control it.
- **Where:** design#numbers (`site/data/interview/design-topics-1.js`) has the sums for solutions only. Add an AWS pipeline scenario to `site/data/scen/design.js`, and deepen dai-cloud (AWS, Azure, and Google Cloud) in `site/data/guide/data-ai.js`. **Subject:** data/pipes.

## 4. Site items that are wrong or outdated

No item read in this pass states a wrong fact. The numbers spot-checked were all right: AQE skew thresholds (5 times the median and 256 MB) and the 10 MB broadcast threshold (strm-02, strm-03); the Kinesis write limit per shard (strm-18); COPY load metadata kept 64 days and Snowpipe history 14 days (snow-02, snow-08); stream staleness and the 14 day extension (snow-05); Time Travel's 1 day default (cloud-03); Delta's 7 day file retention and 30 day log retention (cloud-06); `acks=all` with `min.insync.replicas` (strm-14). They were checked against the vendor docs as known to the checker (Spark SQL performance tuning, Amazon Kinesis quotas, Snowflake's Snowpipe, COPY and streams pages, Delta Lake utility commands, Kafka producer configs), not reopened in this pass. strm-06 and dai-strm now agree that plain Python UDFs use Arrow by default since Spark 4.2 (both say checked 2026-12-23). Three version claims made after mid 2026 were not checked here: the dbt v2.0 release date in dai-dbt, Kafka 4.2 share groups in dai-strm, and the Spark 4.2 Arrow default.

What the evidence does put in doubt is some importance tags. Source for each: the bank rows named.

- **Spark is tagged too low for data-ai.** dai-strm (How Spark runs a job) and (Spark tuning defaults that explain symptoms) are Less important, and strm-01 to strm-07 are Less important for data-ai. Spark concept questions were reported at L4 phone screens and early rounds (DE-027, DE-028) and in a 2026 ETL round (DE-048). Suggest More important.
- **Streaming windows are tagged too low.** strm-08 and dai-strm (Structured Streaming: watermarks, state, recovery) are Less important, but windowed counts were asked at L5 (DE-037), and streaming or real time appears in 13 of 74 rows. Suggest More important.
- **Airflow dependencies are tagged Can skip.** dai-pipe (Tasks, sensors, and trigger rules) is Can skip, yet a dependency between two nightly jobs was asked (DE-012). Suggest Less important.
- **Lakehouse basics are tagged too low.** The medallion-architecture and delta-lake term cards and dai-cloud (Delta Lake on Databricks) and (Lakehouse building blocks) are Less important, but the four rows DE-003, DE-007, DE-010 and DE-011 ask them, at Databricks and at Amazon at Staff level. Suggest More important for jobs on Databricks or a lakehouse.
- **dbt incremental quiz items are tagged too low.** dbt-01, dbt-02 and dbt-03 and bi#incremental are Less important, while incremental models are the only dbt topic reported at question level (DE-056, DE-057). The guide section dai-dbt (Incremental models) is already More important; the quiz items and the bi topic should match it.
- **Role tags, not facts:** design#datamodel and design#pipeline are tagged for solutions only, at Less important, yet they hold the site's only app schema and events-to-dashboards walk-throughs that data engineer rows need (DE-009, 020, 022, 031, 065, 074). The oltp and olap term cards are support only, while DE-015 and DE-058 ask them of data engineer and BI titles.

## 5. After the new guides (2026-12-23)

Second pass, the same day, after two new interview guides went up: `dataeng` (site/data/interview/dataeng-*.js, 33 topics in five groups plus 46 drills, roles data-ai and bi-ae) and `coding` (coding-*.js; its pydata group covers Python ETL; roles analyst, bi-ae and data-ai). Every row scored Shallow above was checked again against the full new topics (q, a, more, breaks and next) and drills, with the same strict rules. Covered rows stayed Covered, because none of their items was removed. Drills were first cited as dataeng#p0 to dataeng#p45, as in inventory-after.txt. Drills added later moved most numbers, so a review on 2026-12-23 changed the drill numbers in this section and in section 6 to the list of 54 drills it then had, numbered as the page shows them (dataeng#p1 to dataeng#p54). The same review added p55 and p56 later, so there are 56 now. Still read only: no site file was changed.

One added rule, used the same way on every row: a design row is Covered when its mechanics are taught at depth somewhere and some item says how they fit this case, even briefly. If the mechanics themselves are missing, or no item puts them together for this case, the row stays Shallow.

### Rows whose score changed

| Q-ID | Before | After | Items |
|---|---|---|---|
| DE-001 | Shallow | Covered | dataeng#method (next: keep the metric on the dashboard, why it dropped, what comes after the model), dataeng#sqlmodel, the coding guide for the Python part |
| DE-002 | Shallow | Covered | dataeng#method, dataeng#rides, dataeng#supply, dataeng#sqlmodel, dataeng#p1, dataeng#p2 |
| DE-003 | Shallow | Covered | dataeng#lakehouse (retail layers table; next: where the checks go), dataeng#supply (next: bronze, silver and gold), dataeng#p12 |
| DE-004 | Shallow | Covered | dataeng#cumulative, dataeng#p41 |
| DE-005 | Shallow | Covered | dataeng#sfchange (stream, task and MERGE code; next: merge live point of sale sales with history), dataeng#answer |
| DE-007 | Shallow | Covered | dataeng#lakehouse (warehouse against lakehouse table, when to pick each) |
| DE-009 | Shallow | Covered | dataeng#fitness, dataeng#method |
| DE-010 | Shallow | Covered | dataeng#lakehouse (next: why keep bronze), dataeng#p12, dataeng#p31 |
| DE-012 | Shallow | Covered | dataeng#airflow (one DAG, an Asset schedule, ExternalTaskSensor in reschedule mode with a timeout), dataeng#p13, dataeng#p23 |
| DE-013 | Shallow | Covered | dataeng#flaky |
| DE-016 | Shallow | Covered | dataeng#supply (a fact per stage, keys across stages, one line shipped from two warehouses, accumulating snapshot) |
| DE-018 | Shallow | Covered | dataeng#answer (the numbers, Kinesis or Kafka, S3 by date, Glue or Spark, ten times the volume), dataeng#p32 |
| DE-020 | Shallow | Covered | dataeng#rides (requests and trips, trip_rider, type 2 vehicle; next: indexes), dataeng#bridge, dataeng#bookings (next: normalize or denormalize) |
| DE-021 | Shallow | Covered | dataeng#clicks (event row with device and user ids, sessions; next: cross-device stitching, partitioning) |
| DE-022 | Shallow | Covered | dataeng#rides |
| DE-023 | Shallow | Covered | dataeng#retention |
| DE-025 | Shallow | Covered | dataeng#trending (next: trending dishes by city, where the app reads the top 10) |
| DE-026 | Shallow | Covered | dataeng#trending, dataeng#p49 |
| DE-029 | Shallow | Covered | dataeng#subs, dataeng#p39 |
| DE-030 | Shallow | Covered | dataeng#subs |
| DE-031 | Shallow | Covered | dataeng#sqlmodel |
| DE-032 | Shallow | Covered | dataeng#bookings, dataeng#p18 |
| DE-033 | Shallow | Covered | dataeng#scale, dataeng#sqlmodel |
| DE-036 | Shallow | Covered | dataeng#scale (partition, bucket, cluster, hash partitioning), dataeng#p48 |
| DE-039 | Shallow | Covered | dataeng#method (likes per post, share of posts with a comment), dataeng#p5 |
| DE-042 | Shallow | Covered | dataeng#fitness (seven day trend, the missing day trap; next: week over week), dataeng#method |
| DE-044 | Shallow | Covered | dataeng#platform |
| DE-045 | Shallow | Covered | dataeng#clicks (the URL shortener paragraph, and the clickstream pipeline around it) |
| DE-047 | Shallow | Covered | dataeng#active, dataeng#p47 |
| DE-048 | Shallow | Covered | dataeng#spark (join selection table, joins with no equality condition, GROUP BY against a window) |
| DE-051 | Shallow | Covered | dataeng#kafka, dataeng#contracts, dataeng#monitor (next: Great Expectations), dataeng#sfchange (the Kafka connector), dataeng#p30 |
| DE-052 | Shallow | Covered | dataeng#airflow (next: where retry logic lives, how alerts are raised), coding#api, dataeng#p24 |
| DE-053 | Shallow | Covered | dataeng#answer, dataeng#sfchange, dataeng#clicks, dataeng#airflow, dataeng#cdc (next: two systems into one schema) |
| DE-055 | Shallow | Covered | dataeng#sfchange (stream, task, MERGE, AT and BEFORE), dataeng#p9, dataeng#p44 |
| DE-059 | Shallow | Covered | dataeng#thload, dataeng#thlayout |
| DE-061 | Shallow | Covered | dataeng#thlayout (layout, Ruff, README, tests) |
| DE-062 | Shallow | Covered | dataeng#threview, dataeng#p50 |
| DE-064 | Shallow | Covered | dataeng#method, the dataeng quick review (Say the grain before any column), dataeng#supply, dataeng#rides |
| DE-066 | Shallow | Covered | dataeng#supply (next: prices for reports by store), dataeng#bookings (price history against price paid) |
| DE-067 | Shallow | Covered | dataeng#method (metrics, then the model, then a check query), bi#dashboard for the charts |
| DE-069 | Shallow | Covered | dataeng#monitor, dataeng#p25, dataeng#p52 |
| DE-073 | Shallow | Covered | dataeng#sfchange (sharing, who pays, Snowpipe, clones), dataeng#snowflake |
| DE-074 | Shallow | Covered | dataeng#rides |

43 rows moved from Shallow to Covered. No row moved down.

These 7 rows stay Shallow:
- **DE-008.** The document pipeline is a two-sentence follow-up in dataeng#answer. The document steps themselves (parsing and OCR failures, the metadata table, sizing) are still not taught.
- **DE-014.** dataeng-topics-3.js leaves MapReduce out on purpose. had-14 is still the only item, and it is support only.
- **DE-034.** dataeng#thload teaches explode against explode_outer and the counts check. No PySpark code reads JSON with a schema or selects nested fields.
- **DE-038.** The ride hailing model is covered now. How to move a KPI (levers, a test, a guardrail) is not.
- **DE-054.** dataeng#dbtinc (next: what problems have you hit) gives the frame for dbt and Snowflake. Azure Data Factory has no content beyond a table row and the topic's evidence note.
- **DE-060.** Presenting and changing the work live is now covered for data-ai (dataeng#threview). No item has the PySpark pipeline itself.
- **DE-068.** dataeng#scd2 (early facts) and dataeng#sfchange (stream and task, dynamic tables) hold the pieces. No item says how a star stays fresh in near real time. dataeng#answer cites DE-068 in its evidence note but does not answer it.

### Counts after

| | Covered | Shallow | Missing |
|---|---|---|---|
| Before (sections 1 and 2) | 21 | 50 | 0 |
| After | 64 | 7 | 0 |

| Topic tag | Rows counted | Covered | Shallow | Missing |
|---|---|---|---|---|
| de-modeling-product | 13 | 13 | 0 | 0 |
| de-system-design | 6 | 6 | 0 | 0 |
| de-pipeline-design | 5 | 4 | 1 | 0 |
| de-takehome | 5 | 3 | 2 | 0 |
| de-modeling-star | 5 | 4 | 1 | 0 |
| de-warehouse-vs-lake | 4 | 4 | 0 | 0 |
| new:de-product-sense | 4 | 3 | 1 | 0 |
| de-snowflake | 4 | 4 | 0 | 0 |
| de-spark | 4 | 3 | 1 | 0 |
| de-scd | 3 | 3 | 0 | 0 |
| de-kafka-streaming | 3 | 3 | 0 | 0 |
| de-dbt | 3 | 2 | 1 | 0 |
| de-orchestration-airflow | 2 | 2 | 0 | 0 |
| de-monitoring | 2 | 2 | 0 | 0 |
| de-idempotency-backfill | 2 | 2 | 0 | 0 |
| de-late-data | 2 | 2 | 0 | 0 |
| de-file-formats | 1 | 1 | 0 | 0 |
| de-cloud-aws | 1 | 1 | 0 | 0 |
| de-incremental-cdc | 1 | 1 | 0 | 0 |
| de-grain | 1 | 1 | 0 | 0 |

### The role tag gap

Mostly closed. Before, the best item on 35 rows lacked the row's role tag. Now the best item on 31 of them is a dataeng topic, tagged data-ai and bi-ae. That includes the 9 Covered rows that leaned on support, solutions or bi-ae items before (DE-006, 015, 024, 028, 035, 046, 058, 065, 072), and the bi-ae gap on DE-058's OLTP and OLAP part (dataeng#lakehouse explains both). 4 rows still lean on items tagged for another role:
- DE-014: had-14 is support only.
- DE-038: improving a KPI is taught only in bi-ae and analyst items.
- DE-043 (partly): dataeng#method gives data-ai the order (start from the metric, then the grain). The full checklist for defining a metric is still only in bi#semantic and ae-des-02 (bi-ae).
- DE-067 (partly): dashboard charts are still only in bi#dashboard and ae-des-03 (bi-ae).

### Gaps that remain, ranked

1. **de-takehome (2 Shallow: DE-034, DE-060). PySpark code.** **Opening:** "Read nested JSON with PySpark, flatten it, and write the result." **Answer:** Read with an explicit schema (`spark.read.schema(s).json(path)`), select nested fields by path (`col("order.customer.id")`), use `explode_outer` on arrays so orders with no items stay, and write Parquet partitioned by date. Then check the counts: orders before the flatten equal distinct orders after it. Test the transform functions with a local SparkSession and a few rows. **Where:** add a PySpark version beside the plain Python one in dataeng#thload (site/data/interview/dataeng-topics-4.js). **Subject:** talk/takehome.
2. **de-pipeline-design (1: DE-008). Documents end to end.** **Answer:** Each file lands once, with an id and a content hash. Text and fields are extracted in their own step (OCR for scans); failures go to a review queue with the reason. Results are stored by document id with the extractor's version, so a better extractor reruns only what it changes. Size it by documents a day and pages per document. **Where:** turn the dataeng#answer follow-up into a short topic in dataeng-topics-4.js, linked from dai-llm (RAG on Foundry IQ). **Subject:** data/pipes, with ai/rag.
3. **de-modeling-star (1: DE-068). A star in near real time.** **Answer:** Facts append in small batches by event time. Each fact looks up the current surrogate key at load time, or gets an inferred member when the dimension row has not arrived yet. Attributes that change rarely can be type 1 and are fixed in the nightly batch. Aggregates refresh through a dynamic table or materialized view with a stated lag. **Where:** a follow-up in dataeng#scd2 or dataeng#sfchange (dataeng-topics-1.js or dataeng-topics-3.js). **Subject:** data/model.
4. **new:de-product-sense (1: DE-038). Improve a KPI.** **Answer:** Split the KPI into the parts that make it up, pick the lever with the most room to grow, and propose one change with a test, a success number and a guardrail. Then say which tables you need to measure it. **Where:** a follow-up in dataeng#method (dataeng-topics-1.js), so data-ai gets it too. **Subject:** data/bizcase.
5. **de-spark (1: DE-014). Hadoop instead of PySpark.** **Answer:** Spark is the default for batch work today. MapReduce fits mainly when you maintain existing Hive or MapReduce jobs, or when very large batch work runs on a cluster with little memory. HDFS and YARN often still run under Spark. **Where:** add the data-ai role to had-14 (site/data/q/hadoop.js), or add one follow-up in dataeng#spark. **Subject:** data/stream.
6. **de-dbt (1: DE-054). Azure Data Factory.** **Answer:** A story about a real problem, told as cause, fix and the check that now catches it. Common Data Factory examples are a copy activity breaking on a schema change, parameters passed wrong between pipelines, and retries that load a file twice. The story has to be the owner's own. **Where:** one follow-up in dataeng#dbtinc, or a Data Factory row in dai-cloud (AWS, Azure, and Google Cloud). **Subject:** data/dbt, with talk/project.

The new topics were spot-checked against the vendor docs as known to the checker, not reopened. All of these were right: Snowflake micro-partition size, Fail-safe, Time Travel limits, the HyperLogLog error, Kafka consumer defaults and retention, the Spark join choice order and hint priority, the Databricks partitioning advice, Schema Registry's default, and the volume sums (600 million a day is about 7,000 a second, and about 440 TB raw over two years at 1 KB). None was found wrong.

## 6. Final, after the second pass (2026-12-23)

Third pass, the same day. The dataeng guide then had 34 topics and 53 drills (54 since a later drill was added). The 7 rows that section 5 left Shallow were scored again against the files as they are now, with the same rules (including the design rule in section 5). Still read only: no site file was changed.

| Q-ID | Before | After | Items |
|---|---|---|---|
| DE-008 | Shallow | Covered | dataeng#docs (content hash, a metadata table, OCR only for scanned pages, retry or review queue, extractor version, sizing in worker hours; next: duplicates and corrected copies, what to rerun, checking extraction quality) |
| DE-014 | Shallow | Covered | dataeng#spark (next: when to still pick Hadoop MapReduce: existing Hive or MapReduce jobs, memory against writing to storage between steps, Spark on HDFS and YARN) |
| DE-034 | Shallow | Covered | dataeng#thload (PySpark: declared schema with a corrupt record column, nested fields by path, explode_outer, Parquet partitioned by date with dynamic overwrite, a count check; a local SparkSession test with assertDataFrameEqual) |
| DE-038 | Shallow | Covered | dataeng#rides (next: pick a KPI and improve it: split it into parts, find the lever, one change, a success number and a guardrail, test by city and hour, what the model must store) |
| DE-054 | Shallow | Covered | dataeng#dbtinc (next: problems with Data Factory, Snowflake and dbt, told as cause, fix and check; Data Factory's terms and how they map to Airflow) |
| DE-060 | Shallow | Covered | dataeng#thload (the PySpark pipeline and its test), dataeng#threview (the tour, live changes) |
| DE-068 | Shallow | Covered | dataeng#scd2 (near real time: a task graph with dimensions before facts, placeholders filled in place, type 1 for slow attributes, a dynamic table with a target lag), dataeng#p53, dataeng#p54 |

### Counts, final

| | Covered | Shallow | Missing |
|---|---|---|---|
| First pass (sections 1 and 2) | 21 | 50 | 0 |
| After the new guides (section 5) | 64 | 7 | 0 |
| Final | 71 | 0 | 0 |

Every topic tag is now fully Covered.

### Rows still not Covered

None of the 71 counted rows. DE-040, DE-041 and DE-063 stay not counted (employer topic lists, and a take-home format with no topic).

Two partial role tag gaps remain on Covered rows, and the second pass did not change them:
- **DE-043:** the full checklist for defining a vague metric is still only in bi#semantic and ae-des-02 (bi-ae). dataeng#method gives data-ai only the order: start from the metric, then the grain.
- **DE-067:** dashboard charts are still only in bi#dashboard and ae-des-03 (bi-ae).

Every other row now rests on an item tagged for its role.
