# Data engineering languages, engines and platforms: what changed from January 2025 to December 2026, and a check of the study site

Checked on 2026-12-23. Part A comes from official release notes and project pages where I could open them. Part B is a read-only check of `site/data/` and two research notes; I changed no site or repo file.

How sure this is: most dates and defaults below come from pages I opened (Python devguide, pandas, Spark, Airflow, Kafka, Flink, Hadoop, Hive, HBase, PostgreSQL, MySQL, Snowflake, Databricks, dbt, PyPI). Where a fact comes only from a search summary or a secondary site, the row says so. The shared web search budget ran out partway through, and docs.getdbt.com and docs.snowflake.com refused some fetches for a while, so a few items are listed under "Not verified" at the end.

## Changes 2025-2026

### Python and packaging

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Python 3.13 released: optional free-threaded build (experimental), new interactive shell, experimental JIT. Released before the window; features from the 3.13 What's New, not reopened in this pass. | 2024-10-07 | https://devguide.python.org/versions/ and https://docs.python.org/3/whatsnew/3.13.html | Less important |
| Python 3.14 released. PEP 779 "Free-threaded Python is officially supported" (still a separate build), PEP 750 template strings (t-strings), PEP 649/749 deferred evaluation of annotations, PEP 734 multiple interpreters in the standard library, PEP 784 `compression.zstd`, PEP 758 `except` without brackets, PEP 765 control flow in `finally`, PEP 768 safe external debugger interface. Windows and macOS binaries include the experimental JIT. PEP 761: PGP signatures discontinued. | 2025-10-07 | https://docs.python.org/3/whatsnew/3.14.html | More important (free threading, t-strings); Less important (the rest) |
| Python 3.14 default change: on Unix other than macOS, `forkserver` replaces `fork` as the default start method for `multiprocessing` and `ProcessPoolExecutor`. | 2025-10-07 | https://docs.python.org/3/whatsnew/3.14.html | Less important |
| Python 3.14.5 reverted the incremental garbage collector to the generational GC of 3.13 (3.14.0 to 3.14.4 had the incremental one). Exact date of 3.14.5 not confirmed. | 2026 | https://docs.python.org/3/whatsnew/3.14.html | Less important |
| Python 3.9 reached end of life. | 2025-10-31 | https://devguide.python.org/versions/ | Less important |
| Python 3.10 reached end of life. | 2026-10-01 | https://devguide.python.org/versions/ | More important (many data tools now need 3.11 or newer, see rows below) |
| Python 3.15 released ("was released on 9 October 2026"). PEP 810 explicit lazy imports (`lazy import json`), PEP 686 UTF-8 is the default encoding, PEP 799 new `profiling` package with the Tachyon sampling profiler (`profile` module deprecated), PEP 814 `frozendict`, PEP 661 `sentinel`, PEP 798 unpacking in comprehensions, PEP 803 stable ABI for free-threaded builds (`abi3t`), PEP 831 frame pointers on by default. macOS installers now include free-threading support by default. Patch releases have followed (the docs carry notes up to 3.15.4). | 2026-10-09 | https://docs.python.org/3.15/whatsnew/3.15.html | More important (lazy imports, UTF-8 default); Less important (the rest) |
| pip 26.0: `--requirements-from-script` installs the dependencies declared inside a script (PEP 723 inline metadata). Date and summary from the search summary of the PyPA announcement. | 2026-01-30 | https://discuss.python.org/t/announcement-pip-26-0-release/105947 | Less important |
| pip 26.1: lock file and dependency cooldown features, drops Python 3.9. pip 26.2 (2026-07-29) declares Python 3.15 support; pip 26.3 (2026-11-02). Dates from search summaries of the PyPA announcements. | 2026-04-26 | https://discuss.python.org/t/announcement-pip-26-1-release/107108 | Less important |
| OpenAI announced it will acquire Astral, the company behind uv, Ruff and ty. The announcement says closing needs regulatory approval; I found no report that it has closed. | 2026-03-19 | https://openai.com/index/openai-to-acquire-astral | Less important |

### pandas, Polars, DuckDB, NumPy

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| pandas 2.3.0 (2025-06-04) to 2.3.3 (2025-09-29); 2.3.3 is the last 2.x release listed. The pandas 3.0 notes advise upgrading to 2.3 and clearing warnings first. | 2025-06-04 to 2025-09-29 | https://pandas.pydata.org/docs/whatsnew/index.html | Less important |
| pandas 3.0.0: text is inferred as the new `str` dtype ("backed by PyArrow under the hood, if installed, otherwise falling back to being backed by NumPy object-dtype"), and its missing value is always `NaN`. | 2026-01-21 | https://pandas.pydata.org/docs/whatsnew/v3.0.0.html | More important |
| pandas 3.0.0: Copy-on-Write is the default and only mode. Chained assignment "will stop working"; `SettingWithCopyWarning` is removed; setting `mode.copy_on_write` "no longer has any impact" and the option will be removed in pandas 4.0. A chained assignment raises the `ChainedAssignmentError` warning. | 2026-01-21 | https://pandas.pydata.org/docs/whatsnew/v3.0.0.html and https://pandas.pydata.org/docs/reference/api/pandas.errors.ChainedAssignmentError.html | More important |
| pandas 3.0.0: date strings parse at microsecond resolution by default (nanoseconds only when the string needs it), so casting datetimes to integers gives numbers 1000 times smaller. New `pd.col()` expressions in `assign`, `loc` and `[]`. Needs Python 3.11+ and NumPy 1.26+; PyArrow optional; pytz no longer required. Offset aliases renamed (`M` to `ME`, `Q` to `QE`, `Y` to `YE`). | 2026-01-21 | https://pandas.pydata.org/docs/whatsnew/v3.0.0.html | Less important |
| pandas 3.1.0 (2026-10-22); newest is 3.1.2 (2026-11-30). The 3.0 notes say integer-input datetime defaults changed again in 3.1.0 (details not read). | 2026-10-22 | https://pandas.pydata.org/docs/whatsnew/index.html | Less important |
| Polars 2.0.0: all `LazyFrame` queries run on the streaming engine by default; the streaming engine "doesn't guarantee row-order by default for certain operations" (use `maintain_order=True` or set the engine affinity to in-memory); stricter errors; removed deprecations (`melt` removed for `unpivot`, `join_nulls` renamed `nulls_equal`). RC announced 2026-09-02. Last 1.x was 1.44.2 (2026-09-09); newest is 2.2.0 (2026-11-24). | 2026-10-06 | https://pypi.org/project/polars/#history and https://polars.io/posts/announcing-polars-2/ | Less important (the site does not cover Polars) |
| DuckDB 1.4.0 LTS (2025-09-16), 1.5.0 (2026-03-09), 2.0.0 LTS "Cinnamon Teal" (2026-10-21: asynchronous I/O, first-class VARIANT, triggers, extensible SQL parser), 2.0.1 (2026-11-20). Summaries from search results that quote duckdb.org. | 2026-10-21 | https://duckdb.org/2026/10/21/announcing-duckdb-200 | Less important |
| NumPy 2.4.0 removed `numpy.in1d` (use `isin`) and other 2.0-era deprecations (release date not confirmed). NumPy 2.5.0 (June 2026) supports Python 3.12 to 3.14 only and removes distutils. Newest is 2.5.5 (2026-11-15). | June 2026 | https://numpy.org/doc/2.5/release/2.5.0-notes.html and https://pypi.org/project/numpy/ | Less important |

### Spark, Glue, Hadoop, Hive, HBase

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Spark 4.0.0: "Use ANSI SQL mode by default" (SPARK-44444); VARIANT type; SQL pipe syntax (`\|>`); lightweight `pyspark-client` for Spark Connect (1.5 MB); Python Data Source API; SQL UDFs; session variables; string collations; structured logging; `transformWithState` (state API v2). "Drop JDK 8/11 and make JDK 17 the default", Java 21 supported, "Drop Scala 2.12 and make Scala 2.13 the default", Python 3.8 dropped, pandas 2.x. | 2025-05-23 | https://spark.apache.org/releases/spark-release-4-0-0.html and https://spark.apache.org/news/index.html | More important (ANSI default); Less important (the rest) |
| Spark 4.1.0: Spark Declarative Pipelines (SDP); Structured Streaming Real-Time Mode (Scala, stateless); SQL scripting GA and on by default; recursive CTEs; VARIANT GA with shredding; Arrow-native Python UDF and UDTF decorators; minimum Python 3.10; "Use Magic Committer for all S3 buckets by default"; ANSI mode on by default for pandas API on Spark. | 2025-12-16 | https://spark.apache.org/releases/spark-release-4.1.0.html | More important (SDP, Real-Time Mode) |
| Spark 4.2.0: "Enable Arrow-optimized Python UDFs and Arrow-based PySpark IPC by default" (SPARK-54555); `QUALIFY` (SPARK-31561); GEOMETRY and GEOGRAPHY types; `CHANGES` clause for change data capture; Auto CDC (SCD type 1) in SDP; metric views; PySpark Real-Time Mode; Java 25; Hadoop 3.5.0. | 2026-07-14 | https://spark.apache.org/releases/spark-release-4-2-0.html | More important (QUALIFY, Arrow UDF default) |
| Spark 4.3.0: stateful Real-Time Mode (aggregation, `dropDuplicates`, `transformWithState`), Real-Time Mode no longer marked experimental; SCD type 2 in Auto CDC; `JSON_TABLE`; ANSI `UNNEST`; opt-in `ASOF JOIN`; nanosecond timestamps (preview); Python 3.10 dropped; GraphX deprecated; "start of a quarterly feature-release cadence". | 2026-10-30 | https://spark.apache.org/releases/spark-release-4-3-0.html | Less important |
| Spark docs now call Continuous Processing "Legacy; use Real-time Mode instead". Real-Time Mode: update output mode only, Kafka source, exactly-once processing like micro-batch (the Kafka sink itself is at-least-once). | 2026 (Spark 4.3.0 docs) | https://spark.apache.org/docs/latest/streaming/real-time-mode.html | Less important |
| Spark 3.5 still gets maintenance releases: 3.5.8 (2026-01-15), 3.5.9 (2026-07-16), 3.5.10 (2026-11-22). | 2026-11-22 | https://spark.apache.org/news/index.html | Less important |
| AWS Glue 6.0 GA: AWS build of Spark 4.1.1, Python 3.13, Scala 2.13, 30% lower price per DPU-hour than Glue 5.1, full Iceberg v3 support. Migration notes: ANSI mode on by default, S3A is the only S3 filesystem. (Details from the search summary of the AWS pages; confirmed on 2026-12-23 on both pages, which also say Java 17, Scala 2.12 JARs must be rebuilt for 2.13.17, and Iceberg v3 tables written by Glue 6.0 can't be read by Athena SQL.) | 2026-08-21 | https://aws.amazon.com/about-aws/whats-new/2026/08/aws-glue-6-0-price-reduction-iceberg-v3/ and https://docs.aws.amazon.com/glue/latest/dg/migrating-version-60.html | More important (AWS support, Analytics and Big Data) |
| AWS Glue 6.1: Spark 4.1.3, Python 3.14. A regional AWS page dates it 2026-12-06 (secondary, not opened). | December 2026 | https://docs.aws.amazon.com/glue/latest/dg/migrating-version-61.html | Less important |
| Hive: 4.1.0 (2025-07-31), 4.2.0 (2025-11-23), 4.2.1 (2026-08-24). Hive 3.x end of life voted 2024-10-08, Hive 2.x on 2024-05-20; the page says every line except 4.2.x is end of life. | 2025-07-31 to 2026-08-24 | https://hive.apache.org/general/downloads/ | Less important |
| Hadoop 3.4.3 (2026-02-24) and 3.5.0 (2026-04-02). 3.5.0 is the "first Hadoop release with full support for Java 17", needs Java 17 on servers (clients 17 or 21), removed the deprecated WASB connector (use ABFS), added a Google Cloud Storage FileSystem. | 2026-04-02 | https://hadoop.apache.org/releases.html and https://hadoop.apache.org/docs/r3.5.0/index.html | Less important |
| HBase 3.0.0 (2026-08-05). 2.6.7 and 2.5.16 (both 2026-10-01); only 2.5.16 is labeled "stable release". | 2026-08-05 | https://hbase.apache.org/downloads.html | Less important |

### Airflow and orchestration

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Airflow 3.0.0: DAG versioning, Task SDK and Task Execution Interface, new React UI, datasets became assets, event-driven scheduling (AWS SQS), backfills run by the scheduler, Edge Executor. | 2025-04-22 | https://airflow.apache.org/blog/airflow-three-point-oh-is-here/ | More important |
| Airflow 3 breaking changes: SubDAGs removed (use TaskGroups, assets); SLAs removed (replaced by Deadline Alerts); context keys removed: `execution_date`, `next_ds`, `prev_ds`, `tomorrow_ds`, `yesterday_ds`, `next_execution_date`, `prev_execution_date` and their `_nodash` forms; `catchup_by_default` is now False; `create_cron_data_intervals` is now False (a bare cron string uses `CronTriggerTimetable`); direct metadata database access from task code is restricted; the webserver became a generic API server; REST API `/api/v1` replaced by `/api/v2`; upgrade from 2.7 or later. `Dataset` imports move to `airflow.sdk.Asset`. | 2025-04-22 | https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html | More important |
| Airflow 3.1.0: Deadline Alerts, documented as "new in Airflow 3.1 and should be considered experimental". Reference points: `DAGRUN_QUEUED_AT`, `DAGRUN_LOGICAL_DATE`, `FIXED_DATETIME`, `AVERAGE_RUNTIME`. Still experimental in the 3.4.1 docs. | 2025-09-25 | https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html and https://airflow.apache.org/docs/apache-airflow/stable/howto/deadline-alerts.html | Less important |
| Airflow 2: limited maintenance from 2025-10-22, end of life 2026-04-22 (last 2.11.2). | 2026-04-22 | https://airflow.apache.org/docs/apache-airflow/stable/installation/supported-versions.html | More important |
| Airflow 3.2.0: asset partitions (run on a partition update, `CronPartitionTimetable`, partitioned backfills, multi-asset partitions), multi-team support, Deadline Alerts still experimental, native async in the Python operator. Amazon MWAA added 3.2 (a search summary dates the AWS post May 19, 2026; its URL sits under 2026/04). | 2026-04-07 | https://airflow.apache.org/blog/airflow-3.2.0/ and https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-mwaa-now-supports-apache-airflow-3-2/ | Less important |
| Airflow 3.3.0: task and asset state store (AIP-103), tasks in Java and Go (AIP-108), more asset partition mappers and wait policies, pluggable retry policies, Dag results; OpenTelemetry timers became histograms. | 2026-07-06 | https://airflow.apache.org/blog/airflow-3.3.0/ | Less important |
| Airflow 3.4.0: Task Loops (`.loop()`, required `max_iterations`), Dags written in TypeScript, Java, Go or YAML through the Dag Importer (experimental), `common.ai` provider GA, psycopg3 as the default Postgres driver, asset-triggered Dags now create one run per event by default, Python 3.10 support removed (3.11+ required). Newest is 3.4.1 (2026-12-11). | 2026-11-06 | https://airflow.apache.org/blog/airflow-3.4.0/ and https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html | Less important |

### Kafka, Flink and streaming

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Kafka 4.0.0: "the first major release to operate entirely without Apache ZooKeeper" (KRaft only); new consumer rebalance protocol KIP-848 GA (server side on by default, consumers set `group.protocol=consumer`); Queues for Kafka KIP-932 early access; brokers, Connect and tools need Java 17, clients and Streams need Java 11; message formats v0 and v1 removed; old protocol API versions removed (Java clients should be 2.1+ before brokers go to 4.0). | 2025-03-18 | https://kafka.apache.org/blog/2025/03/18/apache-kafka-4.0.0-release-announcement/ | More important |
| Kafka 4.1.0 (feature list not checked in this pass). | 2025-09-02 | https://kafka.apache.org/community/downloads/ | Less important |
| Kafka 4.2.0: Queues for Kafka (share groups) is production-ready. Clusters with fewer than 3 brokers must lower two share coordinator settings first. 4.2.1 fixed a critical share group deadlock (KAFKA-20505). | 2026-02-17 | https://kafka.apache.org/blog/2026/02/17/apache-kafka-4.2.0-release-announcement/ and https://kafka.apache.org/43/getting-started/upgrade/ | More important |
| Kafka 4.3.0 (2026-05-22); 4.3.1 fixed a Kafka Streams RocksDB memory leak; 4.3.2 (2026-10-23) fixed two tiered storage data-loss bugs. | 2026-05-22 | https://kafka.apache.org/community/downloads/ | Less important |
| Kafka 4.4.0: dead-letter queues for share groups (KIP-1191), transactional state stores for Streams (KIP-892, off by default), controller unregistration, `broker.id` deprecated. Supported lines: 4.4, 4.3, 4.2. | 2026-10-22 | https://kafka.apache.org/blog/2026/10/22/apache-kafka-4.4.0-release-announcement/ | Less important |
| Flink 2.0.0: disaggregated state (ForSt), materialized tables, DataSet API removed, Scala APIs removed, SourceFunction, SinkFunction and Sink V1 removed, Java 17 default, `flink-conf.yaml` no longer supported (use `config.yaml`). | 2025-03-24 | https://flink.apache.org/2025/03/24/apache-flink-2.0.0-a-new-era-of-real-time-data-processing/ | Less important (More important for streaming-heavy roles) |
| Flink 2.3.0 (2026-06-25), 2.4.0 (2026-12-22, "the latest stable release"); 1.20 is the LTS line (1.20.6, 2026-12-05). | 2026-12-22 | https://flink.apache.org/downloads/ | Less important |

### Table formats and catalogs

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Iceberg 1.10.0, described as the first release with full v3 support: deletion vectors, row lineage (`_row_id`, `_last_updated_sequence_number`), variant, geospatial types; Spark 4.0 and Flink 2.0 support. (Google Open Source blog, a contributor, not the Iceberg project.) | September 2025 | https://opensource.googleblog.com/2025/09/apache-iceberg-110-maturing-the-v3-spec-the-rest-api-and-google-contributions.html | More important |
| Iceberg spec now says "Versions 1, 2 and 3 of the Iceberg spec are complete and adopted by the community." v3 adds nanosecond timestamps, `unknown`, `variant`, `geometry`, `geography`, column default values, multi-argument transforms, row lineage, binary deletion vectors, table encryption keys. "Version 4 is under active development and has not been formally adopted." | as of 2026-12-23 | https://iceberg.apache.org/spec/ | More important |
| Iceberg Java 1.11.0 and 1.12.0 exist (1.12.0 labeled latest). 1.12.0 dropped Spark 3.4 and Flink 2.0 support and does not ship v4 tables; its date (2026-09-30) comes only from a vendor blog. (On 2026-12-23 the Iceberg releases page itself said 1.12.0 was released on September 29, 2026.) | 2026-09-29 | https://iceberg.apache.org/releases/ and https://www.dremio.com/blog/apache-iceberg-1-12-0-whats-new-breaking-changes-and-upgrade-guide | Less important |
| Delta Lake 4.0 final: built on Spark 4.0, VARIANT type, Delta Connect (Delta operations over the Spark Connect protocol). Coordinated commits were a preview in the 4.0 preview; I could not confirm their status in the final release. Corrected on 2026-12-23: the release is from June 2025 (GitHub release v4.0.0 dated 2025-06-09, PyPI 2025-06-06); the blog post is only dated 2025-09-25. | 2025-06-09 | https://github.com/delta-io/delta/releases/tag/v4.0.0 and https://delta.io/blog/2025-09-25-delta-lake-40/ | Less important |
| Delta Lake 4.1.0: catalog-managed tables (the catalog ratifies commits); drops Spark 3.5 (use Spark 4.0.1 or 4.1.0). Delta 4.2 followed on 2026-04-17. | 2026-02-26 (the GitHub release; the blog post is dated 2026-03-01; corrected in the review of 2026-12-23) | https://delta.io/blog/2026-03-01-delta-lake-4-1-0-released and https://delta.io/blog/2026-04-17-delta-4-2-released | Less important |
| Apache Hudi 1.1: pluggable table format framework, so Hudi's engine can manage Iceberg and Delta tables (through XTable adapters). Hudi 1.2 exists. | 2025-11-25 | https://hudi.apache.org/blog/2025/11/25/apache-hudi-release-1-1-announcement | Less important |
| Apache Polaris (Iceberg REST catalog, donated by Snowflake) graduated to an Apache top-level project; Polaris 1.4.0 followed on 2026-04-23. | 2026-02-18 (board), announced 2026-02-19 | https://polaris.apache.org/blog/2026/02/19/apache-polaris-graduates-to-top-level-project/ | Less important |
| Unity Catalog open-sourced (v0.1, Apache 2.0, LF AI and Data sandbox). Before the window; no newer version checked. | June 2024 | https://www.databricks.com/blog/open-sourcing-unity-catalog | Less important |
| Apache XTable still listed as incubating (secondary sources only). | December 2025 | https://hudi.apache.org/blog/tags/apache-xtable | Less important |

### Warehouses and lakehouse platforms

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| Snowflake single-factor password sign-in deprecation. Phase 1: MFA required for password sign-in to Snowsight (Sep 2025 to Jan 2026, estimated). Phase 2: new human users need a second factor, new service users cannot use passwords, `LEGACY_SERVICE` cannot be set (May to Jul 2026, rolling per account). Phase 3: password-only sign-in blocked for all users, all non-human users blocked from passwords, existing `LEGACY_SERVICE` users migrated to `SERVICE` (Aug to Oct 2026, rolling, "may be extended" per account). The original plan (Dec 2024) was to finish by November 2025. | Sep 2025 to Oct 2026 | https://docs.snowflake.com/en/user-guide/security-mfa-rollout and https://snowflake.com/en/blog/blocking-single-factor-password-authentification | More important |
| Snowflake: new standard warehouses created without `GENERATION` default to Gen2 where Gen2 is available (2026_03 bundle, listed as generally enabled). X5LARGE and X6LARGE stay Gen1; existing Gen1 warehouses stay Gen1; Snowpark-optimized not affected. | 2026 | https://docs.snowflake.com/en/release-notes/bcr-bundles/2026_03/bcr-2250 | Less important |
| Databricks renamed Delta Live Tables to Lakeflow Spark Declarative Pipelines, and its current docs now call the product "Lakeflow pipelines" ("Where is DLT?", updated 2026-09-11: "updated to Lakeflow pipelines"; the site uses that name since 2026-12-23). New Python API: `from pyspark import pipelines as dp`, `@dp.table` for streaming tables, `@dp.materialized_view`, `@dp.temporary_view`. Old `import dlt` code still runs; classic SKUs and event log names still say DLT. | 2025 to 2026 | https://docs.databricks.com/aws/en/ldp/where-is-dlt | More important (Databricks roles) |
| Databricks Lakebase (managed Postgres) GA on AWS (autoscaling, scale to zero, branching, point-in-time recovery); Azure GA post dated 2026-03-02. | 2026-01-22 | https://docs.databricks.com/aws/en/release-notes/lakebase/ and https://techcommunity.microsoft.com/blog/azure-databricks/azure-databricks-lakebase-is-now-generally-available/4498779 | Less important |
| Databricks Community Edition retired ("retired in 2025"; the community announcement says January 1, 2026), replaced by the serverless-only, quota-limited Free Edition. | 2025-12-31 / 2026-01-01 | https://docs.databricks.com/aws/en/getting-started/ce-migration and https://community.databricks.com/t5/announcements/psa-community-edition-retires-on-january-1-2026-move-to-the-free/td-p/141888 | Less important |
| Databricks Agent Bricks announced in beta (builds and auto-tunes task-specific agents with generated evaluations). | 2025-06-11 | https://www.databricks.com/blog/introducing-agent-bricks | Less important |

### dbt and transformation tools

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| dbt Core 1.10.0 released. | 2025-06-16 | https://pypi.org/project/dbt-core/#history | Less important |
| Fivetran acquired Tobiko Data (SQLMesh and SQLGlot). | 2025-09-03 | https://www.fivetran.com/press/fivetran-acquires-tobiko-data-to-power-the-next-generation-of-advanced-ai-ready-data-transformation | Less important |
| Fivetran and dbt Labs announced an all-stock merger. | 2025-10-13 | https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents | Less important |
| dbt Core 1.11.0 released (that build was later yanked on PyPI; patches followed). | 2025-12-19 | https://pypi.org/project/dbt-core/#history | Less important |
| Merger completed, "initially operating as Fivetran + dbt Labs"; George Fraser CEO, Tristan Handy President. dbt Core v2.0 alpha released the same day as the open-sourced Fusion runtime "under an Apache 2.0 license". | 2026-06-01 | https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents and https://getdbt.com/blog/fivetran-dbt-20-future | More important (industry awareness) |
| dbt Core 1.12.0 released; newest v1 is 1.12.8 (2026-12-02). | 2026-07-16 | https://pypi.org/project/dbt-core/#history | Less important |
| dbt v2.0.0 promoted to stable (release page), announced on the dbt blog 2026-09-16: "The dbt Fusion engine is now just called dbt, and dbt Core v2 is now called dbt OSS." dbt OSS is the Apache 2.0-only build; full dbt adds SQL comprehension, linting and the language server. Install with `pip install dbt` (`pip install "dbt>=2.0.0"`), `pip install dbt-oss`, brew, winget or curl; adapters are no longer separate installs, the ADBC driver downloads for the project's target. "the new dbt is not actually a Python project". | 2026-09-14 | https://docs.getdbt.com/docs/fusion/fusion-releases and https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss and https://docs.getdbt.com/blog/dbt-v2-is-ga | More important |
| dbt Labs: "dbt Core 1.13 will be the final minor release to add meaningful functionality to the Python codebase." On PyPI, 1.13.0 is still only beta or release candidate, and the `dbt-core` package's 2.0.0 is only a release candidate (2.0.0rc15, 2026-12-03), so `pip install dbt-core` still gives 1.12.8. | 2026-09-16 (statement); 2026-12-03 (PyPI) | https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss and https://pypi.org/project/dbt-core/#history | Less important |
| dbt 2.1 in beta (2.1.0b2, 2026-12-15); current stable v2 is 2.0.20. | 2026-12-15 | https://docs.getdbt.com/docs/fusion/fusion-releases | Less important |

### Databases

| Change | Date | Source URL | Likely in interview |
|---|---|---|---|
| PostgreSQL 18: asynchronous I/O subsystem (`io_method`), `uuidv7()`, virtual generated columns ("now the default for generated columns"), B-tree skip scan, "pg_upgrade now retains optimizer statistics", OAuth sign-in, `OLD` and `NEW` in `RETURNING`, temporal constraints (`WITHOUT OVERLAPS`), initdb enables data checksums by default, MD5 password authentication deprecated. | 2025-09-25 | https://www.postgresql.org/docs/18/release-18.html | More important |
| PostgreSQL 13 end of life (final 13.23). | 2025-11-13 | https://www.postgresql.org/support/versioning/ | Less important |
| MySQL 9.5.0: `explain_format` default changed from `TRADITIONAL` to `TREE`; `gtid_mode` default ON; replication SSL on by default; `activate_mandatory_roles` on. | 2025-10-21 | https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html | Less important (More important for MySQL support work) |
| MySQL 9.7.0 LTS released; MySQL 8.0 end of life in April 2026, with 8.0.46 the last 8.0 release; HeatWave stops new 8.0 systems after April 2026. LTS lines are 8.4 and 9.7; upgrade 8.4 to 9.7 is supported, skipping an LTS is not. (Dates from search summaries of Oracle's blog and HeatWave notes; the blog returned 403 to me. LTS and upgrade rules from the release model page. On 2026-12-23 Oracle's MySQL 8.0 release notes confirmed the end of life: "As of April 2026, with version 8.0.46".) | 2026-04-21 | https://dev.mysql.com/doc/refman/9.7/en/mysql-releases.html and https://docs.oracle.com/iaas/releasenotes/mysql-database/heatwave-970-849-8046.htm | More important |
| MySQL switched to calendar version numbers: "MySQL 9.7 was the final release line using the sequential versioning model"; "MySQL 26.7.0, representing the July 2026 release, is the first valid calendar-versioned MySQL release"; from 26.10, Innovation and LTS releases use YY.M.P.U. | July 2026 | https://dev.mysql.com/doc/refman/26.10/en/mysql-releases.html | Less important |
| SQL Server 2025 GA at Ignite: vector type and DiskANN vector indexes, AI model management in T-SQL, regular expression functions, native JSON type, optimized locking, mirroring to Fabric; Web edition discontinued; Express up to 50 GB; Standard up to 32 cores and 256 GB; SSRS consolidated into Power BI Report Server. | 2025-11-18 | https://techcommunity.microsoft.com/blog/SQLServer/sql-server-2025-is-now-generally-available/4470570 and https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025 | Less important |
| Oracle AI Database 26ai replaces Oracle Database 23ai (applied as the October 2025 release update, no upgrade needed). | 2025-10-14 | https://www.oracle.com/news/announcement/ai-world-database-26ai-powers-the-ai-for-data-revolution-2025-10-14/ | Less important |
| Redis 8 added AGPLv3 as a license option next to RSALv2 and SSPLv1; Valkey (the 2024 fork) stays BSD 3-clause; Valkey 9 added multiple databases in cluster mode and atomic slot migration (Valkey date not confirmed; secondary). | 2025-05-01 | https://redis.io/blog/agplv3/ and https://www.theregister.com/2025/05/01/redis_returns_to_open_source/ | Less important |
| MongoDB 9.0.0 GA; per-query memory limit by default (1 GB or 20% of server memory, whichever is greater); latest patch seen 9.0.4 (2026-10-13). From search summaries of MongoDB's release notes. | 2026-09-28 | https://www.mongodb.com/docs/manual/release-notes/9.0/ | Less important |
| PostgreSQL 14 end of life (final 14.25); 15 is now the oldest supported (to 2027-11-11). Current minors: 18.7, 17.12, 16.16, 15.20. | 2026-11-12 | https://www.postgresql.org/support/versioning/ | More important |
| PostgreSQL 19: `REPACK` replaces `VACUUM FULL` and `CLUSTER` (old commands kept), `REPACK (CONCURRENTLY)` does not block reads and writes; wraparound warnings at 100 million transaction IDs left ("The previous warning was 40 million"); logical replication can be enabled without restart when `wal_level` is `replica`; `WAIT` command for read-your-writes on standbys; parallel autovacuum of indexes. Defaults: JIT off, `max_locks_per_transaction` 128, `default_toast_compression` lz4, `log_lock_waits` on. Removed: RADIUS auth, `MULE_INTERNAL`, `io_workers` (now `io_min_workers` and `io_max_workers`). Still no `QUALIFY` in `SELECT`. | 2026-11-19 | https://www.postgresql.org/docs/19/release-19.html and https://www.postgresql.org/docs/19/sql-select.html | More important |

## Site fixes needed

Short version: the site is in good shape. Almost every dated or versioned claim I checked matches the December 2026 sources, including pandas 3, Spark 4.x defaults, Airflow 3, Kafka 4.x, dbt v2, PostgreSQL 19 and MySQL 9.5. None of the fixes below is a wrong number in a More important item. Two are lists that leave out a new engine, one is a naming statement that no longer matches dbt's own words, one is a missing "legacy" note, and one is an outdated example outside the files I was asked to check.

| File | Line and item id | Old text | New text | Source URL | Date of change |
|---|---|---|---|---|---|
| site/data/t/streaming.js | 470, `streaming-trigger` (no tag) | "Continuous mode is experimental, with latency as low as 1 ms and at-least-once guarantees." | "Continuous mode is experimental and now legacy, with latency as low as 1 ms and at-least-once guarantees. For new low-latency jobs, the Spark docs recommend Real-time Mode instead (Spark 4.1 and later, update output mode only)." | https://spark.apache.org/docs/latest/streaming/real-time-mode.html | Real-time Mode: Spark 4.1.0, 2025-12-16. The "Legacy" label is in the current Spark 4.3.0 docs (2026-10-30); I did not check which release first used it |
| site/data/t/sql.js | 1097, `sql-qualify` (bi-ae less, data-ai less) | "Supported in Snowflake, BigQuery, Databricks SQL (Databricks Runtime 10.4 LTS and above), Amazon Redshift and DuckDB, not in PostgreSQL (still missing in version 19) or SQLite." | "Supported in Snowflake, BigQuery, Databricks SQL (Databricks Runtime 10.4 LTS and above), open-source Apache Spark SQL from version 4.2.0, Amazon Redshift and DuckDB. Not in PostgreSQL (still missing in version 19), SQLite, or Spark 4.1 and older. AWS Glue 5.x runs Spark 3.5 and Glue 6.x runs Spark 4.1, so plan on a subquery there unless you have tested QUALIFY on that Glue version." | https://spark.apache.org/releases/spark-release-4-2-0.html and https://aws.amazon.com/about-aws/whats-new/2026/08/aws-glue-6-0-price-reduction-iceberg-v3/ | 2026-07-14 (Spark 4.2.0) |
| site/data/guide/data-ai.js | 20, `dai-sql` (SQL section) | "Snowflake, BigQuery, Databricks SQL (Databricks Runtime 10.4 LTS and above), Amazon Redshift and DuckDB. PostgreSQL (still missing in version 19) and SQLite do not have it." | "Snowflake, BigQuery, Databricks SQL (Databricks Runtime 10.4 LTS and above), Apache Spark SQL 4.2.0 and later, Amazon Redshift and DuckDB. PostgreSQL (still missing in version 19), SQLite and Spark 4.1 or older (such as the engines in AWS Glue 5.x and 6.x) do not have it." The same engine list appears twice more on this line, in the "Say it in 60 seconds" answer and in the "Check yourself" answer about RANK() in WHERE; the code comment "-- QUALIFY: Snowflake, BigQuery, Databricks, Redshift, DuckDB." can add "Spark 4.2+". | https://spark.apache.org/releases/spark-release-4-2-0.html | 2026-07-14 |
| site/data/t/dbt.js | 788, `dbt-versions` (bi-ae less, data-ai less) | "Job posts and older material may say dbt Core or Fusion. The live docs prose does not use those names. It says dbt v1 and dbt v2." | "Job posts and older material may say dbt Core or Fusion. Since September 2026, dbt Labs calls the full v2 distribution (the former Fusion engine) just dbt, and the Apache 2.0 build of v2 dbt OSS (the former dbt Core v2). The Python line is still called dbt Core v1, and dbt Labs says 1.13 will be its last minor release with meaningful new features." | https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss | 2026-09-16 |
| site/data/t/dsml.js (outside the requested files, found by the wider grep) | 503, `code-environment` (no tag) | "for example one on Python 3.8 and one on Python 3.9" | "for example one on Python 3.12 and one on Python 3.13" (3.8 and 3.9 are both end of life) | https://devguide.python.org/versions/ | 3.8 end of life 2024-10-07; 3.9 end of life 2025-10-31 |

Not a fix, but worth knowing: `interview/bi-topics-1.js` line 59 (`sql`) names Snowflake, DuckDB and Redshift for QUALIFY and says PostgreSQL and SQLite lack it. That is still true; it could add Spark 4.2 and later. `q/sql.js` line 803 and `scen/sql.js` line 795 talk only about Snowflake and are fine.

Checked and correct, so no change (the claims most likely to be doubted):

- `q/python.js` 528 to 552 `py-14`, `t/python.js` 599 `pandas-nullable-int`, 625 to 626 `pandas-copy-on-write`, `guide/data-ai.js` 38 `dai-py`: pandas 3 Copy-on-Write only, `copy_on_write` option has no effect, `ChainedAssignmentError` warning, `str` dtype uses NaN. All match the pandas 3.0 notes and the 3.1.2 API page.
- `t/python.js` 656 to 658 `py-gil`: free-threaded build optional since 3.13, officially supported in 3.14, `sys._is_gil_enabled()`. Matches the 3.14 What's New.
- `q/spark.js` 1106 to 1121 `spk-33`: Glue 5.0 Spark 3.5 to Glue 6.0 Spark 4.1, ANSI on by default since Spark 4.0. Matches.
- `guide/data-ai.js` 110 `dai-strm`: "checked on 2026-12-23 against Spark 4.3.0, Kafka 4.4 and Flink 2.4.0" (all three are the current releases); share groups "production-ready since Kafka 4.2"; Real-time Mode from Spark 4.1 with exactly-once processing and update mode only; "Since Spark 4.2" Python UDFs use Arrow by default. All match.
- `t/streaming.js` 911 to 914 `kraft`: Kafka 4.0 KRaft only. Matches.
- `q/pipelines.js` 87 to 137 `pipe-03`, `pipe-04`, 294 to 306 `pipe-09`; `t/pipelines.js` 121, 154, 186, 393, 457 to 458: Airflow 3 catchup False, `create_cron_data_intervals` False (so a cron string means `CronTriggerTimetable` with a zero-width interval), SLAs removed in 3.0, Deadline Alerts in 3.1 and still experimental, dataset renamed asset. All match the upgrade guide and the 3.4.1 docs.
- `guide/data-ai.js` 92 `dai-dbt`, `interview/bi-topics-2.js` 82 `dbt`, `t/dbt.js` 786 to 787: dbt v2.0 on 2026-09-14, `pip install dbt` installs v2, `dbt-oss` is the Apache 2.0 runtime, ADBC, no Python runtime. Match the dbt release page and blog.
- `interview/bi-topics-2.js` 317 `quality`: "dbt 1.12.8" exists (PyPI, 2026-12-02).
- `interview/db-topics-4.js` 54: "From 9.5 on, plain EXPLAIN prints a tree". Matches the MySQL 9.5.0 notes.
- `interview/db-topics-4.js` 190: PostgreSQL 18 `pg_upgrade` keeps statistics. Matches.
- `research/22-database-troubleshooting-2026-12-22.md` 7, 1144, 1145: PostgreSQL 19 exists, `REPACK` with `CONCURRENTLY`, wraparound warnings at 100 million (14 to 18 at 40 million). Match the PostgreSQL 19 notes.
- `t/sql.js` 1097 and `guide/data-ai.js` 20: "still missing in version 19" is true; the PostgreSQL 19 `SELECT` synopsis has no `QUALIFY`.
- `interview/bi-topics-1.js` 175 `speed`: "In most regions a new standard warehouse is now Gen2 by default". Matches the 2026_03 bundle.
- `interview/bi-topics-3.js` 174 `service`: from SQL Server 2025, on-premises reporting is consolidated under Power BI Report Server. Matches.
- `q/pipelines.js` 484 `pipe-14` and `t/pipelines.js` 881 `dq-expectations`: use the current `@dp.expect_or_drop` API, not the old `@dlt` one. Match the Databricks rename page.

## Add an as-of date

Correct today but likely to change. Suggested wording: "(as of December 2026)".

- `site/data/guide/data-ai.js` line 92 (`dai-dbt`): dbt v2.0 date, `pip install dbt` installs v2, "dbt v1.12 has active support until 2027-07-15" (I could not open dbt's support page to confirm this date). Worth adding: on PyPI, `dbt-core` still installs v1 (1.12.8, 2026-12-02); v2 comes from the `dbt` or `dbt-oss` package.
- `site/data/t/dbt.js` lines 786 to 787 (`dbt-versions`): "dbt v2 is the current default install" and "`python -m pip install dbt` installs v2".
- `site/data/t/dbt.js` line 643 (`dbt-build`, More important for bi-ae and data-ai): "In dbt v2, `dbt build` runs all unit tests first." Not confirmed in this pass; date it. (Found wrong in the review of 2026-12-23 and corrected: unit tests run per model before it is built, and v2 runs checks first.)
- `site/data/t/pipelines.js` line 810 (`dq-freshness`, More important) and `site/data/guide/data-ai.js` line 74 (`dai-pipe`): `dbt freshness` in v2 and `dbt source freshness` on v1.
- `site/data/interview/bi-topics-2.js` line 82 (`dbt`): exam lists dbt 1.11 and a 1.12 study guide.
- `site/data/interview/bi-topics-1.js` lines 366 and 397 (`semantic`): "dbt 1.12 format" and "needs dbt 1.12 or later, where simple metrics replaced measures".
- `site/data/interview/bi-topics-2.js` line 317 (`quality`): "dbt 1.12.8 has only the older one (tested)".
- `site/data/t/python.js` lines 656 to 658 (`py-gil`): free-threading status. Could add: 3.15 (2026-10-09) adds a stable ABI for free-threaded builds, and the macOS installer includes free threading by default.
- `site/data/q/python.js` lines 528 to 552 (`py-14`), `site/data/t/python.js` lines 599 and 625 to 626, `site/data/guide/data-ai.js` line 38 (`dai-py`): pandas 3 behavior; current release 3.1.2 (2026-11-30).
- `site/data/t/pipetools.js` line 80 (`matrix-build`): `[3.12, 3.13, 3.14]` is fine; 3.15 is out (2026-10-09) and 3.10 is end of life (2026-10-01).
- `site/data/t/sql.js` line 1097 and `site/data/guide/data-ai.js` line 20: "still missing in version 19" (PostgreSQL 19, 2026-11-19).
- `site/data/q/spark.js` line 1106 (`spk-33`): Glue 6.0 (2026-08-21); Glue 6.1 (Spark 4.1.3, Python 3.14) now exists.
- `site/data/q/spark.js` lines 289 (`spk-09`) and 323 (`spk-10`), both More important for support: "On Spark 3.5" scenarios. Spark 3.5 is still maintained (3.5.10, 2026-11-22) and is the engine of Glue 5.x; say so, since new Glue 6.x jobs run Spark 4.1 with ANSI on.
- `site/data/guide/data-ai.js` line 110 (`dai-strm`): already dated "checked on 2026-12-23 against Spark 4.3.0, Kafka 4.4 and Flink 2.4.0". Keep that habit; Spark now ships a feature release every quarter.
- `site/data/t/streaming.js` lines 911 to 914 (`kraft`) and line 720 (`kafka-consumer-group`): "current Kafka has no ZooKeeper"; share groups. Kafka 4.4.0 (2026-10-22) is current.
- `site/data/t/pipelines.js` lines 457 to 458 (`airflow-deadline-alert`): "The docs mark them as experimental" (still true in 3.4.1, December 2026).
- `site/data/q/pipelines.js` lines 87 to 137 (`pipe-03`, `pipe-04`) and `site/data/t/pipelines.js` lines 121, 154, 186: Airflow 3 defaults. Current release 3.4.1 (2026-12-11); Airflow 2 end of life 2026-04-22.
- `site/data/t/pipelines.js` line 393 (`airflow-asset`): could add that since Airflow 3.4 an asset-triggered Dag creates one run per event by default, and that 3.2 added asset partitions.
- `site/data/interview/bi-topics-1.js` line 175 (`speed`): Snowflake credit rates per size and the Gen2 default.
- `site/data/interview/db-topics-4.js` line 54: MySQL 8.4 versus 9.5+ `EXPLAIN` output. Could add that MySQL 8.0 is end of life (April 2026) and 9.7 is the newer LTS (2026-04-21).
- `site/data/interview/db-topics-4.js` line 117: "RDS for PostgreSQL 14 and older allow connections without encryption by default." Community PostgreSQL 14 reached end of life on 2026-11-12.
- `site/data/t/databases.js` line 3091 (`logical-replication`, support less): "Moving from PostgreSQL 14 to 17" still works as an example; "14 to 18" would match today's supported versions.
- `site/data/interview/db-topics-4.js` line 44, `site/data/q/databases.js` line 838 (`db-24`, support more) and `site/data/t/databases.js` lines 1534 to 1535 (`database-insights`): "replaced the Performance Insights dashboard in mid-2026" and "Standard mode is the default". The main AWS page says "By default, RDS enables the Standard mode of Database Insights", but AWS's own overview page says "By default, RDS enables Database Insights in Advanced mode". The two AWS pages disagree, so date the claim and keep the main page as the source. (When I first grepped, `db-24` said the dashboard "reached end of life on July 31, 2026"; another session has since changed it to "mid-2026". I could not confirm either date on an AWS page.)
- `research/22-database-troubleshooting-2026-12-22.md` line 7 ("checked ... against the current documentation for PostgreSQL 19, MySQL 8.4, MongoDB 9.0") and line 63 (tests on PostgreSQL 16.15; current 16.x minor is 16.16).

## What changed in 2025 and 2026, by subject

### Python
- More important: Python 3.9 reached end of life on 2025-10-31 and 3.10 on 2026-10-01. Much of the data stack now needs 3.11 or newer: pandas 3.0 needs 3.11+, Airflow 3.4 needs 3.11+, Spark 4.3 dropped 3.10, and NumPy 2.5 supports only 3.12 to 3.14.
- More important: "No GIL" Python is a separate free-threaded build. It was experimental in 3.13 and is officially supported since 3.14; the normal build still has the GIL.
- Less important: Python 3.14 (2025-10-07) added template strings (t-strings), lazy evaluation of annotations, multiple interpreters in the standard library and `compression.zstd`. It also made `forkserver` the default way to start worker processes on Linux.
- Less important: Python 3.15 (2026-10-09) added `lazy import`, made UTF-8 the default text encoding, and added a sampling profiler and `frozendict`.
- Less important: pip 26 can install the dependencies listed inside a script and added lock file features. OpenAI announced on 2026-03-19 that it will buy Astral, the maker of uv and Ruff.

### pandas and other dataframe tools
- More important: pandas 3.0 (2026-01-21) always uses Copy-on-Write. Chained assignment such as `df[df.x > 0]["y"] = 0` never changes `df` and gives a `ChainedAssignmentError` warning. `SettingWithCopyWarning` is gone. Assign with one `.loc` call.
- More important: pandas 3.0 stores text in a new `str` dtype (PyArrow-backed when PyArrow is installed), with NaN for missing values. Code that checks for `object` dtype to find text columns needs a change (my inference from the release notes).
- Less important: pandas 3.0 parses date strings to microseconds by default, so casting datetimes to integers gives numbers 1000 times smaller than before. It also added `pd.col()` expressions.
- Less important: Polars 2.0 (2026-10-06) runs lazy queries on its streaming engine by default, and some operations no longer keep row order unless you ask for it.
- Less important: the current lines are DuckDB 2.0 LTS (2026-10-21), NumPy 2.5 (June 2026) and pandas 3.1 (2026-10-22).

### Spark and AWS Glue
- More important: Spark 4.0 (2025-05-23) turned ANSI SQL mode on by default. A bad cast or an overflow now stops the job with an error instead of quietly giving null. It also needs Java 17 or 21 and Scala 2.13.
- More important (AWS support): Glue 6.0 (2026-08-21) moved Glue from Spark 3.5 to Spark 4.1. ANSI mode is on, S3A is the only S3 filesystem, and the price per DPU-hour is 30% lower. The classic upgrade ticket is "my cast now fails".
- More important: Spark 4.1 (2025-12-16) added Spark Declarative Pipelines, the open-source framework that Databricks' Lakeflow pipelines (formerly Delta Live Tables) build on, and Real-time Mode for millisecond streaming.
- Less important: Spark 4.2 (2026-07-14) added `QUALIFY` and geospatial types, and made Arrow-based Python UDFs the default. Spark 4.3 (2026-10-30) let Real-time Mode keep state and dropped Python 3.10.
- Less important: the old Continuous trigger is now legacy. Spark 3.5 still gets fixes (3.5.10, 2026-11-22).

### Hadoop, Hive and HBase
- Less important: only Hive 4.2.x is supported (4.2.1, 2026-08-24). Hive 3 and Hive 2 were declared end of life in 2024.
- Less important: Hadoop 3.5.0 (2026-04-02) is the first release with full Java 17 support and needs Java 17 on servers. It removed the old WASB Azure connector (use ABFS).
- Less important: HBase 3.0.0 came out on 2026-08-05; the 2.5 line is still the one marked stable.

### Airflow and orchestration
- More important: Airflow 3.0 (2025-04-22) removed SubDAGs, SLAs, `execution_date` and other old template keys. Catchup is now off by default, a bare cron string means `CronTriggerTimetable`, datasets are now called assets, and task code can no longer query the metadata database directly.
- More important: Airflow 2 reached end of life on 2026-04-22, so answer in Airflow 3 terms: assets, `schedule=`, logical date, backfills run by the scheduler, and Deadline Alerts.
- Less important: Deadline Alerts (3.1, 2025-09-25) replace SLAs and are still marked experimental in 3.4.1.
- Less important: 3.2 (2026-04-07) added asset partitions, 3.3 (2026-07-06) added a state store and tasks in Java and Go, and 3.4 (2026-11-06) added task loops and Dag files in other languages, and needs Python 3.11+.

### Kafka and streaming
- More important: Kafka 4.0 (2025-03-18) removed ZooKeeper. Clusters run only in KRaft mode and must be migrated to KRaft before the upgrade.
- More important: the new consumer rebalance protocol (KIP-848) is GA since 4.0; consumers opt in with `group.protocol=consumer`. Share groups ("Queues for Kafka") became production-ready in 4.2 (2026-02-17). They let more consumers than partitions share one topic.
- Less important: Kafka 4.4 (2026-10-22) added dead-letter queues for share groups and transactional state stores for Kafka Streams.
- Less important: Flink 2.0 (2025-03-24) removed the DataSet API, the Scala APIs and the old source and sink interfaces. The current release is 2.4.0 (2026-12-22), and 1.20 is the long-term line.

### dbt
- More important: dbt v2.0 (2026-09-14) is the Rust engine that used to be called Fusion. The full version is now just "dbt", and the Apache 2.0 version is "dbt OSS". It understands the SQL, so it fails earlier on mistakes. It connects through ADBC drivers and installs with `pip install dbt` or a package manager.
- More important: the Python line, dbt Core v1, is still supported. 1.12 is the current v1 minor (1.12.8, 2026-12-02), and dbt Labs says 1.13 will be the last v1 minor with real new features. `pip install dbt-core` still installs v1.
- Less important: Fivetran and dbt Labs merged (announced 2025-10-13, completed 2026-06-01). Fivetran also bought Tobiko Data, the makers of SQLMesh and SQLGlot (2025-09-03).
- Less important: dbt Core 1.10 came out on 2025-06-16, 1.11 on 2025-12-19 and 1.12 on 2026-07-16. Name the version you used in an interview.

### Warehouses and lakehouse platforms
- More important: Snowflake is ending sign-in with a password alone. Snowsight logins needed MFA from late 2025, new users from May to July 2026, and from August to October 2026 password-only sign-in is blocked for all users, service users included, account by account. People then need MFA or SSO; service users can't use a password at all and sign in with a key pair, OAuth, a programmatic access token or workload identity federation (Snowflake's authentication overview, read 2026-12-23).
- Less important: a new Snowflake standard warehouse is Gen2 by default where Gen2 is available (2026_03 bundle); existing warehouses stay Gen1.
- More important (Databricks roles): Delta Live Tables is now called Lakeflow pipelines. The Python API is `from pyspark import pipelines as dp`; old `import dlt` code still runs.
- Less important: Databricks Lakebase, a managed Postgres, became GA on AWS on 2026-01-22. Community Edition was retired around the end of 2025 and replaced by the serverless-only Free Edition.

### Table formats
- More important: the Iceberg v3 spec is complete and adopted. It adds deletion vectors (deleted rows kept as a bitmap instead of extra delete files), row lineage, a variant type for semi-structured data, geometry and geography types, nanosecond timestamps and column default values. Iceberg 1.10 (September 2025) was the first Java release with full v3 support, Glue 6.0 supports v3, and v4 is still being designed.
- Less important: Delta Lake 4.0 (June 2025) runs on Spark 4.0 and has VARIANT. Delta 4.1 (2026-03-01) lets the catalog manage commits and dropped Spark 3.5.
- Less important: Apache Polaris, the Iceberg REST catalog, became an Apache top-level project in February 2026. Hudi 1.1 (2025-11-25) can manage Iceberg and Delta formats, and XTable is still incubating.

### PostgreSQL and MySQL
- More important: PostgreSQL 18 (2025-09-25) added asynchronous I/O, `uuidv7()`, virtual generated columns (now the default kind), skip scan on multicolumn B-tree indexes, and keeps planner statistics through `pg_upgrade`. New clusters get data checksums by default, and MD5 passwords are deprecated.
- More important: PostgreSQL 19 (2026-11-19) added `REPACK`, which replaces `VACUUM FULL` and `CLUSTER`; `REPACK (CONCURRENTLY)` does not block the table. It warns about wraparound at 100 million IDs left (was 40 million), turns JIT off and uses lz4 for TOAST by default. It still has no `QUALIFY`.
- More important: PostgreSQL 13 (2025-11-13) and 14 (2026-11-12) are end of life, so 15 is the oldest supported version. Customers on 13 or 14 get no more fixes from the community.
- More important: MySQL 8.0 reached end of life in April 2026 (8.0.46 was the last release). The LTS lines are 8.4 and 9.7 (2026-04-21). From July 2026, new MySQL versions use year.month numbers (26.7, then 26.10).
- Less important: since MySQL 9.5 (2025-10-21), plain `EXPLAIN` prints a tree by default (`EXPLAIN FORMAT=TRADITIONAL` gives the old table), and GTID mode is on by default.

### Other databases
- Less important: Redis 8 (May 2025) added AGPLv3 as a license option, so Redis is open source again. Valkey, the fork, stays BSD.
- Less important: SQL Server 2025 became GA on 2025-11-18 with a vector type, regular expressions, a native JSON type and mirroring to Fabric. SSRS is folded into Power BI Report Server.
- Less important: Oracle Database 23ai is now Oracle AI Database 26ai (2025-10-14), and MongoDB 9.0 became GA on 2026-09-28.

## Counts

| What | Count |
|---|---|
| Site claims checked against a 2025 or 2026 source in this pass | 49 (for one of them, the default Database Insights mode, two AWS pages disagree) |
| Site claims seen but checked only from stable knowledge, not reopened, because they predate 2025 and have not changed (AQE on since Spark 3.2.0; `acks=all` default; `utcnow()` deprecated since 3.12; dict order since 3.7; TaskGroup since 3.11; Hive `external.table.purge` in `q/hadoop.js` 366 and `t/hadoop.js` 196; `MSCK REPAIR ... SYNC PARTITIONS`; dbt microbatch 1.9 and unit tests 1.8; RDS `rds.force_ssl` defaults in `interview/db-topics-4.js` 117) | 10 |
| Fixes needed in the requested files | 4 (two incomplete `QUALIFY` engine lists, one dbt naming statement, one missing "legacy" note) |
| Fixes needed outside the requested files | 1 (`t/dsml.js` 503, Python 3.8 and 3.9 example) |
| Wrong numbers or dates found in More important items | 0 |
| Items to give an as-of date | 24 |
| Site claims I could not verify | 10 (five dbt items, one AWS date, four claims not reached, see below) |
| Site claims looked at in all | 69 |
| Changes listed in Part A | 78 |

### Not verified, and why
- The dbt items "dbt v1.12 has active support until 2027-07-15" (`guide/data-ai.js` 92), "In dbt v2, `dbt build` runs all unit tests first" (`t/dbt.js` 643), "simple metrics replaced measures" from dbt 1.12 (`interview/bi-topics-1.js` 397) and "The certification exam page lists dbt 1.11" (`interview/bi-topics-2.js` 82), and `dbt freshness` as the v2 command (`t/pipelines.js` 810, `guide/data-ai.js` 74). docs.getdbt.com refused further fetches (rate limit), and the web search budget was used up. Settled in the review of 2026-12-23 on docs.getdbt.com: all confirmed except the `dbt build` claim, which was wrong. Each model's unit tests run before that model is built, and v2 runs checks, not unit tests, before any model; `t/dbt.js` `dbt-build` now says so.
- AWS: the date the Performance Insights dashboard was replaced (see the as-of list). AWS pages no longer state it, and two AWS pages disagree on which Database Insights mode is the default.
- Not reached: EMR 6.x and 7.x node label behavior (`q/hadoop.js` 594 and 604, `had-18`), the `airflow backfill create` flags (`t/pipelines.js` 222), the catchup example "gets one run, not about 350" (`t/pipelines.js` 187), and "On recent EMR releases, S3A is the default S3 connector" (`guide/support.js` 92; the Glue 6.0 migration notes say S3A is the only S3 filesystem in Glue 6.0, which is a different service). Settled in the review of 2026-12-23: `had-18` matches the EMR node types page, the backfill flags match Airflow's backfill page, the catchup example now says a daily DAG, and the EMRFS page says S3A replaced EMRFS as EMR's default S3 connector from EMR 7.10.0, which `guide/support.js` now says.
- Part A items I could not check before the search budget ran out: dbt Fusion beta (May 2025) and the "dbt Cloud" to "dbt platform" rename; the feature lists of dbt Core 1.10 and 1.11, Kafka 4.1 and 4.3, Airflow 3.1 (other than Deadline Alerts), Flink 2.1 to 2.4 and Iceberg 1.9 and 1.11; Snowflake Intelligence, Openflow, Snowpark Connect for Spark and managed Iceberg tables. The Snowflake Intelligence docs page now describes "Snowflake CoWork", which may be a rename; not confirmed. Also unchecked: NumPy 2.4.0's release date, whether OpenAI's purchase of Astral has closed, the Valkey 9 release date, and the Databricks purchase of Tabular (June 2024, before the window, not reopened).
- Secondary or summary-only sources: Iceberg 1.12.0's date (vendor blog), Glue 6.0 and 6.1 details (search summaries of AWS pages), MySQL 8.0's last release and the 9.7 date (search summaries; Oracle's blog returned 403), MongoDB 9.0 details (search summary of MongoDB pages), and pip 26.x dates (search summaries of PyPA posts). Settled in the review of 2026-12-23 on primary pages: Iceberg 1.12.0 on September 29, 2026 (Iceberg releases page); the Glue 6.0 details (AWS's migration page); MySQL 8.0's end of life in April 2026 with 8.0.46 (Oracle's MySQL 8.0 release notes). Glue 6.1's date and the pip 26.x dates are still not confirmed.
