// Official reading for each study guide section, from the topic writers' source lists.
window.MEDIA = {
 "sql": {
  "docs": [
   {
    "title": "Window Functions tutorial",
    "url": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "why": "Introduces PARTITION BY, ORDER BY, the default frame and filtering window results with a sub-select."
   },
   {
    "title": "Window Functions reference",
    "url": "https://www.postgresql.org/docs/current/functions-window.html",
    "why": "Lists ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE and LAST_VALUE with frame notes."
   },
   {
    "title": "Window Function Calls",
    "url": "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS",
    "why": "Defines frame syntax, ROWS, RANGE and GROUPS modes, peers and the FILTER clause."
   },
   {
    "title": "SELECT",
    "url": "https://www.postgresql.org/docs/current/sql-select.html",
    "why": "Gives clause processing order, WHERE versus HAVING, join types and NULL sort order."
   },
   {
    "title": "Subquery Expressions",
    "url": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "why": "Explains EXISTS, IN and NOT IN, including how NULLs make IN and NOT IN return null."
   },
   {
    "title": "WITH Queries",
    "url": "https://www.postgresql.org/docs/current/queries-with.html",
    "why": "Covers CTEs, recursive evaluation, termination and materialization."
   },
   {
    "title": "QUALIFY",
    "url": "https://docs.snowflake.com/en/sql-reference/constructs/qualify",
    "why": "Snowflake clause for filtering window function results, with evaluation order."
   },
   {
    "title": "NULL semantics",
    "url": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
    "why": "Databricks SQL rules for NULLs in comparisons, aggregates, GROUP BY, NOT IN and set operations."
   },
   {
    "title": "Window Functions in SQLite",
    "url": "https://www.sqlite.org/windowfunctions.html",
    "why": "SQLite window syntax, frame types, built-in window functions and FILTER."
   }
  ]
 },
 "py": {
  "docs": [
   {
    "title": "Time complexity of operations on built-in types",
    "url": "https://docs.python.org/3/builtins/time-complexity.html",
    "why": "Average and worst-case costs of list, set, and dict operations in CPython."
   },
   {
    "title": "collections module",
    "url": "https://docs.python.org/3/library/collections.html",
    "why": "Counter, defaultdict, and deque with their exact behaviors."
   },
   {
    "title": "Programming FAQ",
    "url": "https://docs.python.org/3/faq/programming.html",
    "why": "Mutable defaults, late binding in loops, copying, and identity tests with is."
   },
   {
    "title": "Errors and exceptions tutorial",
    "url": "https://docs.python.org/3/tutorial/errors.html",
    "why": "try, except, else, finally, and exception chaining."
   },
   {
    "title": "datetime module",
    "url": "https://docs.python.org/3/library/datetime.html",
    "why": "Naive and aware datetimes, comparisons, and the utcnow deprecation."
   },
   {
    "title": "pandas merging guide",
    "url": "https://pandas.pydata.org/docs/user_guide/merging.html",
    "why": "Join types, many-to-many row multiplication, validate, and indicator."
   },
   {
    "title": "pandas migration guide",
    "url": "https://pandas.pydata.org/docs/user_guide/migration.html",
    "why": "Copy-on-Write and the new default string dtype in pandas 3.0."
   },
   {
    "title": "How to parametrize fixtures and test functions",
    "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html",
    "why": "Running one test over many inputs, including stacked decorators."
   }
  ]
 },
 "mod": {
  "docs": [
   {
    "title": "Four-step dimensional design process",
    "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process",
    "why": "The order of design decisions from business process to facts."
   },
   {
    "title": "Grain",
    "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
    "why": "Why the grain is declared first and why grains are never mixed."
   },
   {
    "title": "Type 2: add new row",
    "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2",
    "why": "How type 2 versions use new surrogate keys and administrative columns."
   },
   {
    "title": "Multivalued dimensions and bridge tables",
    "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/multivalued-dimension-bridge-table",
    "why": "Bridge tables for many-to-many and point-in-time constraints."
   },
   {
    "title": "Modeling fact tables in Warehouse",
    "url": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables",
    "why": "Fact table types and additive, semi-additive, and non-additive measures."
   },
   {
    "title": "Modeling dimension tables in Warehouse",
    "url": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables",
    "why": "Surrogate keys, denormalization, hierarchies, SCD types, and special dimensions."
   },
   {
    "title": "Understand star schema and the importance for Power BI",
    "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "why": "Star schema concepts applied to Power BI semantic models."
   },
   {
    "title": "dbt snapshots",
    "url": "https://docs.getdbt.com/docs/build/snapshots",
    "why": "dbt snapshot configuration, strategies, meta columns, and hard deletes."
   }
  ]
 },
 "pipe": {
  "docs": [
   {
    "title": "Best practices (Airflow)",
    "url": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "why": "Idempotent tasks, avoiding now() in tasks, top-level code, and testing DAGs"
   },
   {
    "title": "Timetables (Airflow)",
    "url": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timetable.html",
    "why": "CronTriggerTimetable versus CronDataIntervalTimetable and catchup behavior in Airflow 3"
   },
   {
    "title": "Upgrading to Airflow 3",
    "url": "https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html",
    "why": "Changed defaults, removed SLAs, and the dataset to asset rename"
   },
   {
    "title": "DAGs (Airflow)",
    "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
    "why": "Trigger rules, branching, and depends_on_past"
   },
   {
    "title": "Deferrable operators and triggers (Airflow)",
    "url": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/deferring.html",
    "why": "How deferral frees worker slots through the triggerer"
   },
   {
    "title": "Incremental models (dbt)",
    "url": "https://docs.getdbt.com/docs/build/incremental-models",
    "why": "is_incremental, unique_key, full refresh, and on_schema_change"
   },
   {
    "title": "Data tests (dbt)",
    "url": "https://docs.getdbt.com/docs/build/data-tests",
    "why": "Generic and singular data tests and how they pass or fail"
   },
   {
    "title": "Manage data quality with pipeline expectations (Databricks)",
    "url": "https://docs.databricks.com/aws/en/ldp/expectations",
    "why": "Warn, drop, and fail actions for Lakeflow pipeline expectations"
   },
   {
    "title": "Constraints (Delta Lake)",
    "url": "https://docs.delta.io/latest/delta-constraints.html",
    "why": "NOT NULL and CHECK constraints on Delta tables"
   }
  ]
 },
 "dbt": {
  "docs": [
   {
    "title": "Configure incremental materializations",
    "url": "https://docs.getdbt.com/docs/build/incremental-models",
    "why": "is_incremental, this, unique_key, full refresh, and on_schema_change."
   },
   {
    "title": "About incremental strategy",
    "url": "https://docs.getdbt.com/docs/build/incremental-strategy",
    "why": "The five built-in strategies and how each applies new rows."
   },
   {
    "title": "Incremental microbatch",
    "url": "https://docs.getdbt.com/docs/build/incremental-microbatch",
    "why": "Time-batched incremental builds with event_time, batch_size, begin, and lookback."
   },
   {
    "title": "Materializations",
    "url": "https://docs.getdbt.com/docs/build/materializations",
    "why": "View, table, incremental, ephemeral, and materialized view with pros and cons."
   },
   {
    "title": "Add data tests to your DAG",
    "url": "https://docs.getdbt.com/docs/build/data-tests",
    "why": "Generic and singular data tests and storing failures."
   },
   {
    "title": "Unit tests",
    "url": "https://docs.getdbt.com/docs/build/unit-tests",
    "why": "Testing model logic on static inputs with given and expect."
   },
   {
    "title": "Add snapshots to your DAG",
    "url": "https://docs.getdbt.com/docs/build/snapshots",
    "why": "Snapshot strategies, meta columns, and hard_deletes."
   },
   {
    "title": "Defer",
    "url": "https://docs.getdbt.com/reference/node-selection/defer",
    "why": "How deferral resolves ref against a state manifest for Slim CI."
   },
   {
    "title": "How we structure our dbt projects",
    "url": "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview",
    "why": "Staging, intermediate, and marts layers."
   }
  ]
 },
 "strm": {
  "docs": [
   {
    "title": "Spark SQL performance tuning",
    "url": "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    "why": "Shuffle partitions, broadcast joins, join hints, and adaptive query execution with skew handling."
   },
   {
    "title": "Spark RDD programming guide",
    "url": "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
    "why": "Lazy transformations, actions, shuffle operations, repartition and coalesce, and persistence."
   },
   {
    "title": "Tuning Spark",
    "url": "https://spark.apache.org/docs/latest/tuning.html",
    "why": "Memory management, parallelism, and the fix for out-of-memory reduce tasks."
   },
   {
    "title": "Structured Streaming APIs on DataFrames and Datasets",
    "url": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html",
    "why": "Watermarks, stream-stream joins, triggers, output modes, and checkpoint recovery."
   },
   {
    "title": "Kafka design",
    "url": "https://kafka.apache.org/44/design/design/",
    "why": "Consumer groups, delivery semantics, replication, and log compaction."
   },
   {
    "title": "Kafka producer configs",
    "url": "https://kafka.apache.org/44/configuration/producer-configs/",
    "why": "Defaults for acks, enable.idempotence, partitioner, and transactional.id."
   },
   {
    "title": "Flink timely stream processing",
    "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/",
    "why": "Event time, processing time, watermarks, and lateness."
   },
   {
    "title": "Flink windows",
    "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/",
    "why": "Tumbling, sliding, and session windows, allowed lateness, and late-data side outputs."
   },
   {
    "title": "Kinesis Data Streams terminology and concepts",
    "url": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html",
    "why": "Shards, partition keys, sequence numbers, and capacity modes."
   }
  ]
 },
 "cloud": {
  "docs": [
   {
    "title": "Overview of warehouses",
    "url": "https://docs.snowflake.com/en/user-guide/warehouses-overview",
    "why": "Warehouse sizes, credit doubling, per-second billing, and multi-cluster against resize."
   },
   {
    "title": "Understanding and using Time Travel",
    "url": "https://docs.snowflake.com/en/user-guide/data-time-travel",
    "why": "Retention by edition, UNDROP, cloning past states, and Fail-safe."
   },
   {
    "title": "Clustering keys and clustered tables",
    "url": "https://docs.snowflake.com/en/user-guide/tables-clustering-keys",
    "why": "When a clustering key pays off and how to choose its columns."
   },
   {
    "title": "Work with Delta Lake table history",
    "url": "https://docs.databricks.com/aws/en/delta/history",
    "why": "Time travel syntax, retention settings, RESTORE, and the effect of VACUUM."
   },
   {
    "title": "Use liquid clustering for tables",
    "url": "https://docs.databricks.com/aws/en/delta/clustering",
    "why": "Why liquid clustering replaces partitioning and ZORDER for new tables."
   },
   {
    "title": "Optimize Athena data",
    "url": "https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    "why": "Partition keys, small files, columnar formats, and compression in Athena."
   },
   {
    "title": "Estimate and control costs",
    "url": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs",
    "why": "BigQuery on-demand billing, LIMIT behavior, preview, dry run, and maximum bytes billed."
   },
   {
    "title": "Azure Data Lake Storage hierarchical namespace",
    "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace",
    "why": "Atomic directory operations and the one-way switch from a flat namespace."
   }
  ]
 },
 "llm": {
  "docs": [
   {
    "title": "Hybrid search overview (Foundry IQ (Azure AI Search))",
    "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview",
    "why": "How one request runs BM25 and vector queries in parallel and merges them with RRF."
   },
   {
    "title": "Semantic ranking overview",
    "url": "https://learn.microsoft.com/en-us/azure/search/semantic-search-overview",
    "why": "How the L2 reranker rescores the top 50 results and returns captions and answers."
   },
   {
    "title": "Chunk documents",
    "url": "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents",
    "why": "Chunking techniques, the 512-token and 25 percent overlap starting point, and Text Split skill settings."
   },
   {
    "title": "Security filter pattern",
    "url": "https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search",
    "why": "Document-level trimming with a group field and the search.in filter."
   },
   {
    "title": "How tool use works",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works",
    "why": "Who runs tools, the agentic loop, and when to use tools instead of prose."
   },
   {
    "title": "Mitigate jailbreaks and prompt injections",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks",
    "why": "Direct and indirect prompt injection and layered defenses for agents."
   },
   {
    "title": "Built-in evaluators reference (Microsoft Foundry)",
    "url": "https://learn.microsoft.com/en-us/azure/foundry/concepts/built-in-evaluators",
    "why": "Current list of quality, RAG, safety, and agent evaluators."
   },
   {
    "title": "Prompt Shields",
    "url": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection",
    "why": "User prompt attacks, document attacks, Spotlighting, and how to configure them in Foundry."
   },
   {
    "title": "Manage Azure OpenAI in Microsoft Foundry Models quota",
    "url": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota",
    "why": "TPM and RPM limits, rate-limit headers, and how to handle 429 errors."
   }
  ]
 },
 "ops": {
  "docs": [
   {
    "title": "Azure roles, Microsoft Entra roles, and classic subscription administrator roles",
    "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles",
    "why": "What Owner, Contributor, Reader, and the access administrator roles can and cannot do."
   },
   {
    "title": "Overview of Azure Policy",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview",
    "why": "Policy definitions, assignments, effects, and how Policy differs from RBAC."
   },
   {
    "title": "Managed identities for Azure resources",
    "url": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
    "why": "System-assigned versus user-assigned identities and when to use each."
   },
   {
    "title": "Azure network security groups overview",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
    "why": "Rule priority, default rules, and stateful filtering."
   },
   {
    "title": "What is a private endpoint?",
    "url": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
    "why": "Private IP access to Azure services, DNS needs, and on-premises reach."
   },
   {
    "title": "Firewall rules and network access for Azure Storage",
    "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
    "why": "Virtual network rules, IP rules, trusted services, and why a request gets 403."
   },
   {
    "title": "Activity log in Azure Monitor",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log",
    "why": "What the activity log records, 90-day retention, and exporting to Log Analytics."
   },
   {
    "title": "Overview of Azure Monitor alerts",
    "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview",
    "why": "Alert rules, action groups, alert types, and stateful versus stateless alerts."
   },
   {
    "title": "Develop an incident management practice",
    "url": "https://learn.microsoft.com/en-us/azure/well-architected/design-guides/incident-management",
    "why": "Severity, mitigation choices, and blameless retrospectives."
   }
  ]
 }
};
