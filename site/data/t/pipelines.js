// Term cards, primary topic Pipelines and data quality. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "airflow-dag",
    "term": "Airflow DAG",
    "full": "Directed acyclic graph",
    "topic": "pipelines",
    "match": [
      "Airflow DAG",
      "Airflow DAGs",
      "DAG file",
      "DAG files",
      "DAG",
      "directed acyclic graph"
    ],
    "short": "A set of tasks and their dependencies that Airflow schedules and runs as one unit.",
    "more": "Each scheduled execution is a DAG run with its own data interval. Airflow loads only DAG objects that end up at the top level of a DAG file. Top-level code runs every time the file is parsed, so keep database calls, network calls, and heavy imports out of it.",
    "ex": "A daily DAG with tasks `extract >> transform >> publish`, scheduled with `schedule='@daily'`.",
    "vs": "A dbt project DAG is the dependency graph of models; Airflow DAGs schedule and run arbitrary tasks, including a dbt build.",
    "test": "Say why top-level code matters: it runs at every parse and slows the scheduler for all DAGs.",
    "see": [
      "airflow-data-interval",
      "airflow-trigger-rule",
      "airflow-timetable"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:airflow-dag"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-sensor",
    "term": "Airflow sensor",
    "full": "",
    "topic": "pipelines",
    "match": [
      "Airflow sensor",
      "Airflow sensors",
      "poke mode",
      "reschedule mode"
    ],
    "short": "A task that waits for a condition, such as a file landing, before downstream tasks run.",
    "more": "In `poke` mode (the default) the sensor holds a worker slot for its whole runtime. In `reschedule` mode it holds a slot only while checking. `timeout` counts from the first attempt, and `soft_fail=True` marks a timed-out sensor as skipped instead of failed.",
    "ex": "A file sensor with `mode='reschedule'` and `poke_interval=600` checks every 10 minutes without holding a slot in between.",
    "vs": "A deferrable sensor goes further: it hands the wait to the triggerer, so no worker runs it until the trigger fires.",
    "test": "Explain why many long-waiting poke sensors starve the workers, and name reschedule or deferrable mode as the fix.",
    "see": [
      "airflow-deferrable",
      "airflow-pool",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-sensor"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-deferrable",
    "term": "Deferrable operator",
    "full": "",
    "topic": "pipelines",
    "match": [
      "deferrable operator",
      "deferrable operators",
      "deferrable mode",
      "triggerer"
    ],
    "short": "An operator that suspends itself while it waits and frees its worker slot.",
    "more": "When the task defers, a small async trigger runs in the triggerer process. When the trigger fires, the scheduler queues the task to resume on a worker. You must run at least one triggerer process alongside the scheduler.",
    "ex": "A sensor with deferrable mode on waits for an S3 key with no worker slot in use until the key appears.",
    "vs": "Reschedule mode also frees the slot between checks, but it resumes only on a timer and re-runs the task each check.",
    "test": "Name the triggerer: deferrable operators do nothing if no triggerer process is running.",
    "see": [
      "airflow-sensor",
      "airflow-pool",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-deferrable"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-data-interval",
    "term": "Data interval",
    "full": "",
    "topic": "pipelines",
    "match": [
      "data interval",
      "data_interval_start",
      "data_interval_end",
      "logical date",
      "logical_date"
    ],
    "short": "The time range a DAG run is responsible for.",
    "more": "The logical date is `data_interval_start`. With `CronDataIntervalTimetable`, the interval is the previous window and the run starts after it closes: the run for 2020-01-01 starts after 2020-01-02 00:00. With `CronTriggerTimetable`, the Airflow 3 default for a cron string (as of December 2026), start and end are both the trigger time unless you set `interval`.",
    "ex": "Filter source rows with `ts >= data_interval_start AND ts < data_interval_end` so a rerun of a date reads the same rows.",
    "vs": "The wall clock (`datetime.now()`) changes on every rerun; the data interval of a run never changes.",
    "test": "Say that a backfilled run must read its own interval, never the current time.",
    "see": [
      "airflow-timetable",
      "pipe-idempotency",
      "airflow-backfill"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-data-interval"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-timetable",
    "term": "Airflow timetable",
    "full": "",
    "topic": "pipelines",
    "match": [
      "Airflow timetable",
      "CronTriggerTimetable",
      "CronDataIntervalTimetable"
    ],
    "short": "The object that decides when DAG runs happen and what data interval each run gets.",
    "more": "In Airflow 3, `[scheduler] create_cron_data_intervals` is False (as of December 2026), so a bare cron string resolves to `CronTriggerTimetable`, a point in time with a zero-width interval. `CronDataIntervalTimetable` keeps the Airflow 2 style window between schedule boundaries. `CronTriggerTimetable` accepts an optional `interval` that ends at the trigger time.",
    "ex": "`schedule=CronTriggerTimetable('0 0 * * *', timezone='UTC', interval=timedelta(days=1))` gives a 1 day interval ending at midnight.",
    "vs": "The schedule string is what you write; the timetable is how Airflow interprets it into runs and intervals.",
    "test": "Know the Airflow 3 default and why interval-based SQL can return zero rows after an upgrade.",
    "see": [
      "airflow-data-interval",
      "airflow-catchup",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-timetable"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-catchup",
    "term": "Catchup",
    "full": "",
    "topic": "pipelines",
    "match": [
      "catchup",
      "catchup_by_default"
    ],
    "short": "Whether the scheduler creates runs for missed schedule times between `start_date` and now.",
    "more": "In Airflow 3, `catchup_by_default` is False (as of December 2026), so missed runs are not created unless the DAG sets `catchup=True`. With catchup off, the scheduler creates only the latest run.",
    "ex": "A new daily DAG with `start_date` 2026-01-01, deployed on 2026-12-16, gets one run, for the latest date, not about 350.",
    "vs": "A backfill creates past runs on demand for a range you choose, with its own concurrency limit.",
    "test": "Name the version: the default changed to False in Airflow 3.",
    "see": [
      "airflow-backfill",
      "airflow-timetable",
      "airflow-data-interval"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:airflow-catchup"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-backfill",
    "term": "Airflow backfill",
    "full": "",
    "topic": "pipelines",
    "match": [
      "backfill",
      "backfills",
      "airflow backfill create"
    ],
    "short": "Creating DAG runs for past dates on purpose.",
    "more": "Run `airflow backfill create --dag-id ID --from-date ... --to-date ...`, or start it from the UI. `--reprocess-behavior` sets which dates get a run: `none` only dates with no run yet, `failed` also dates whose run failed, and `completed` every date except one whose run is still running or queued. The backfill's `--max-active-runs` limits concurrent runs, independent of the DAG's own `max_active_runs`.",
    "ex": "`airflow backfill create --dag-id orders --from-date 2025-01-01 --to-date 2025-12-31 --max-active-runs 2`",
    "vs": "Catchup creates missed runs automatically when a DAG is scheduled; a backfill is an explicit request for a range.",
    "test": "Say how you protect the source during a backfill: a low max active runs, and idempotent tasks so reruns are safe.",
    "see": [
      "airflow-catchup",
      "airflow-pool",
      "pipe-idempotency"
    ],
    "topics": [
      "pipelines",
      "design"
    ],
    "roles": [
      "data-ai",
      "bi-ae",
      "solutions"
    ],
    "from": [
      "data-ai-prep:airflow-backfill"
    ],
    "imp": {
      "bi-ae": "less",
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-depends-on-past",
    "term": "depends_on_past",
    "full": "",
    "topic": "pipelines",
    "match": [
      "depends_on_past"
    ],
    "short": "A task setting that lets the task run only if the same task succeeded or was skipped in the previous DAG run.",
    "more": "On the DAG's first automated run there is no previous run, so the task runs. It orders work across runs. It does not check what the current run already wrote.",
    "ex": "`PythonOperator(task_id='load', depends_on_past=True, ...)` waits until yesterday's `load` succeeded or was skipped.",
    "vs": "Trigger rules control dependencies on upstream tasks inside the same run.",
    "test": "Do not offer it as a fix for duplicate rows; it does nothing for idempotency.",
    "see": [
      "airflow-trigger-rule",
      "pipe-idempotency",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-depends-on-past"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-trigger-rule",
    "term": "Trigger rule",
    "full": "",
    "topic": "pipelines",
    "match": [
      "trigger rule",
      "trigger rules",
      "all_success",
      "all_done",
      "none_failed",
      "none_failed_min_one_success"
    ],
    "short": "The condition on upstream task states that decides when a task runs.",
    "more": "The default is `all_success`. Skipped tasks cascade through `all_success` and `all_failed`, so a join after a branch is skipped by default. `none_failed_min_one_success` fits a join after a branch, and `all_done` fits cleanup that must run whatever happened.",
    "ex": "A join after a branch: `EmptyOperator(task_id='join', trigger_rule='none_failed_min_one_success')`.",
    "vs": "`none_failed` allows all upstreams to be skipped; `none_failed_min_one_success` also needs one success.",
    "test": "Explain why a task after a branch is skipped and which rule fixes it.",
    "see": [
      "airflow-dag",
      "airflow-depends-on-past",
      "airflow-sensor"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-trigger-rule"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-xcom",
    "term": "XCom",
    "full": "Cross-communication",
    "topic": "pipelines",
    "match": [
      "XCom",
      "XComs"
    ],
    "short": "Airflow's way to pass small values between tasks.",
    "more": "The default backend stores XComs in the Airflow metadata database. A `@task` return value is pushed automatically under the key `return_value`. XComs are for small amounts of data, not large values such as dataframes.",
    "ex": "Task A writes a file to object storage and returns `'s3://bucket/orders/2026-12-15.parquet'`; task B reads the path.",
    "vs": "An asset event signals that data changed for scheduling; an XCom passes a value inside or between runs.",
    "test": "Say you pass a path or an ID, never the dataset itself.",
    "see": [
      "airflow-dag",
      "airflow-task-mapping",
      "airflow-asset"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-xcom"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-pool",
    "term": "Airflow pool",
    "full": "",
    "topic": "pipelines",
    "match": [
      "Airflow pool",
      "Airflow pools",
      "default_pool",
      "pool_slots"
    ],
    "short": "A named limit on how many task slots a set of tasks can use at once.",
    "more": "Assign a task with the `pool` parameter. Tasks without a pool use `default_pool`, which starts with 128 slots. `pool_slots` lets one task use more than one slot, and queued tasks run by priority weight as slots free up.",
    "ex": "A pool `vendor_api` with 4 slots keeps every DAG that calls the vendor API to 4 concurrent calls.",
    "vs": "`max_active_runs` limits runs of one DAG; a pool limits tasks across all DAGs that use it.",
    "test": "Use a pool when a shared source has a hard concurrency limit.",
    "see": [
      "airflow-backfill",
      "airflow-sensor",
      "airflow-deferrable"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-pool"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-asset",
    "term": "Airflow asset",
    "full": "",
    "topic": "pipelines",
    "match": [
      "Airflow asset",
      "Airflow assets",
      "data-aware scheduling",
      "asset-aware scheduling"
    ],
    "short": "A logical grouping of data, named by a URI, used to trigger DAGs when producers update it.",
    "more": "A producer task lists the asset in `outlets`, and a consumer DAG uses the asset in `schedule`. Airflow treats the URI as a string and does not inspect the data. The concept was called a dataset before Airflow 3.0. Airflow 3.2 added asset partitions, so a Dag can run when one partition is updated, and since Airflow 3.4 an asset-triggered Dag creates one run per asset event by default.",
    "ex": "`orders = Asset('s3://lake/orders')`; producer task `outlets=[orders]`; consumer DAG `schedule=orders`.",
    "vs": "A sensor polls for a condition; an asset schedule reacts to an asset event emitted by an Airflow task.",
    "test": "Know the rename (dataset to asset in Airflow 3) and that Airflow does not check the data content.",
    "see": [
      "airflow-dag",
      "airflow-xcom",
      "pipe-openlineage"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-asset"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-task-mapping",
    "term": "Dynamic task mapping",
    "full": "",
    "topic": "pipelines",
    "match": [
      "dynamic task mapping",
      "task mapping"
    ],
    "short": "Creating a variable number of task copies at runtime from an input list.",
    "more": "Use `expand()` for mapped arguments and `partial()` for fixed ones. The scheduler creates one copy per input right before the task runs. `max_map_length` defaults to 1024, and `max_active_tis_per_dag` limits how many copies run at once.",
    "ex": "`load.partial(conn_id='wh').expand(path=list_files())` creates one `load` per file.",
    "vs": "A Python loop at DAG parse time creates a fixed set of tasks; mapping decides the count at runtime.",
    "test": "Mention a reduce task that reads the collected outputs, and a cap on parallel copies.",
    "see": [
      "airflow-xcom",
      "airflow-pool",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-task-mapping"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "airflow-deadline-alert",
    "term": "Deadline Alert",
    "full": "",
    "topic": "pipelines",
    "match": [
      "Deadline Alert",
      "Deadline Alerts",
      "sla_miss_callback"
    ],
    "short": "An Airflow 3.1 feature that runs a callback when a DAG run passes a time threshold.",
    "more": "You set a reference point (such as `DAGRUN_QUEUED_AT`, `DAGRUN_LOGICAL_DATE`, `FIXED_DATETIME`, or `AVERAGE_RUNTIME`), an interval, and a callback. The SLA feature from Airflow 2 was removed in 3.0, and Deadline Alerts were added in 3.1. As of December 2026 (Airflow 3.4.1), the docs still mark them as experimental.",
    "ex": "Alert to Slack if a run has not finished 15 minutes after it was queued.",
    "vs": "`on_failure_callback` fires when a task or run fails; a deadline fires when a run is late, even if it is still running.",
    "test": "Do not propose `sla` on Airflow 3; name Deadline Alerts and the version.",
    "see": [
      "airflow-dag",
      "airflow-data-interval",
      "dq-checks"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:airflow-deadline-alert"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-idempotency",
    "term": "Idempotent task",
    "full": "",
    "topic": "pipelines",
    "match": [
      "idempotent",
      "idempotency",
      "idempotent task"
    ],
    "short": "A task that leaves the same result whether it runs once or many times for the same interval.",
    "more": "Airflow's best-practices page says not to use INSERT during a re-run; use UPSERT, and read and write by partition keyed on `data_interval_start`. Common patterns are delete and insert for the partition in one transaction, MERGE on a key, or an atomic partition overwrite.",
    "ex": "Delta: `INSERT INTO TABLE events REPLACE WHERE day = '2026-12-15' SELECT ...` replaces only that day.",
    "vs": "A retry-safe task can still be non-idempotent if each attempt appends.",
    "test": "Explain why retries and backfills create duplicates and give one concrete idempotent write.",
    "see": [
      "airflow-data-interval",
      "pipe-high-watermark",
      "airflow-backfill"
    ],
    "topics": [
      "pipelines",
      "design"
    ],
    "roles": [
      "data-ai",
      "bi-ae",
      "solutions"
    ],
    "from": [
      "data-ai-prep:pipe-idempotency"
    ],
    "imp": {
      "bi-ae": "more",
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "pipe-high-watermark",
    "term": "High-watermark incremental load",
    "full": "",
    "topic": "pipelines",
    "match": [
      "high-watermark",
      "high watermark",
      "incremental load",
      "incremental loads",
      "late-arriving data"
    ],
    "short": "Loading only rows newer than the newest value already in the target.",
    "more": "In dbt, `is_incremental()` is true when the table exists, `--full-refresh` is not passed, and the model is incremental. A filter on `max(event_time)` from `{{ this }}` misses rows that arrive late with older timestamps. A lookback window plus a `unique_key` reprocesses recent days and updates instead of appending.",
    "ex": "`where event_time >= (select coalesce(max(event_time),'1900-01-01') from {{ this }})`",
    "vs": "A full refresh rebuilds the whole table; an incremental load processes only new or recent rows.",
    "test": "Say how you handle late data and how you avoid duplicates when you reprocess.",
    "see": [
      "pipe-idempotency",
      "pipe-schema-evolution",
      "pipe-cdc"
    ],
    "topics": [
      "pipelines",
      "design"
    ],
    "roles": [
      "data-ai",
      "bi-ae",
      "solutions"
    ],
    "from": [
      "data-ai-prep:pipe-high-watermark"
    ],
    "imp": {
      "bi-ae": "less",
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-elt",
    "term": "ELT",
    "full": "Extract, load, transform",
    "topic": "pipelines",
    "match": [
      "ELT"
    ],
    "short": "Loading raw data into the warehouse first, then transforming it there.",
    "more": "Tools such as dbt transform data directly in the cloud data platform, turning models into tables and views. ETL transforms data before it is loaded into the target.",
    "ex": "Load raw order JSON into `raw.orders`, then build `stg_orders` and `fct_orders` with dbt in the warehouse.",
    "vs": "ETL transforms before loading; ELT keeps the raw copy in the warehouse and transforms with SQL there.",
    "test": "Say where the transformation runs: in the warehouse, after the raw load, as SQL models that are safe to rerun.",
    "see": [
      "pipe-high-watermark",
      "dq-checks",
      "pipe-cdc"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:pipe-elt"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "pipe-cdc",
    "term": "CDC",
    "full": "Change data capture",
    "topic": "pipelines",
    "local": true,
    "match": [
      "CDC",
      "change data capture",
      "AUTO CDC",
      "APPLY CHANGES"
    ],
    "short": "Reading a feed of inserts, updates, and deletes from a source and applying them to a target.",
    "more": "On Databricks, the AUTO CDC APIs replace APPLY CHANGES with the same syntax. `SEQUENCE BY` orders out-of-order records so the latest state wins. SCD type 1 keeps only the current row, and SCD type 2 keeps history with `__START_AT` and `__END_AT`.",
    "ex": "`APPLY AS DELETE WHEN operation = 'DELETE'` removes deleted keys from an SCD type 1 target.",
    "vs": "A high-watermark load re-reads rows by timestamp and does not see deletes; CDC carries deletes in the feed.",
    "test": "Explain how you handle out-of-order change events: sequence by a column.",
    "see": [
      "pipe-high-watermark",
      "pipe-idempotency",
      "pipe-schema-evolution",
      "dms",
      "transaction-log",
      "static-parameter",
      "replication"
    ],
    "topics": [
      "pipelines",
      "databases",
      "design",
      "ipaas",
      "cloud"
    ],
    "roles": [
      "data-ai",
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "more"
    },
    "from": [
      "data-ai-prep:pipe-cdc",
      "aws-support-prep:cdc"
    ],
    "also": [
      {
        "from": "aws-support-prep:cdc",
        "term": "CDC",
        "short": "Reading every insert, update and delete from a source database's transaction log and applying them to a target so the target stays current.",
        "more": "AWS DMS reads the MySQL binary log, or the PostgreSQL write-ahead log through logical replication. CDC is near real time but has no guaranteed delay, so a busy source or slow target makes it fall behind.",
        "ex": "CDC from RDS for MySQL needs automated backups on, which turns on the binary log, `binlog_format` set to `ROW`, and binlogs kept long enough, for example 24 hours.",
        "test": "CDC breaks when the source purges its logs too early, when PostgreSQL logical replication is off, or when DMS cannot reach the source. On PostgreSQL, `rds.logical_replication` is static and needs a reboot."
      }
    ]
  },
  {
    "id": "pipe-schema-evolution",
    "term": "Schema evolution",
    "full": "",
    "topic": "pipelines",
    "match": [
      "schema evolution",
      "schema enforcement",
      "mergeSchema"
    ],
    "short": "How a pipeline handles a new, removed, or changed column in the incoming data.",
    "more": "Delta enforces the schema on write: a new column or a type mismatch raises an exception unless schema evolution is on, for example with `mergeSchema`. dbt incremental models use `on_schema_change` with `ignore` (default), `fail`, `append_new_columns`, or `sync_all_columns`.",
    "ex": "With the dbt default `ignore`, a new model column does not appear in the target table, and a removed column makes the run fail.",
    "vs": "A data contract break is an unplanned change from a producer; schema evolution is the target's policy for accepting changes.",
    "test": "Say which changes you accept automatically and which should fail loudly.",
    "see": [
      "pipe-high-watermark",
      "dq-delta-constraint",
      "pipe-cdc"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pipe-schema-evolution"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-openlineage",
    "term": "OpenLineage",
    "full": "",
    "topic": "pipelines",
    "match": [
      "OpenLineage",
      "data lineage"
    ],
    "short": "An open framework and specification for collecting data lineage.",
    "more": "Its model has datasets, jobs, and runs, extended with facets. A run sends events such as START, RUNNING, COMPLETE, ABORT, and FAIL, each with input and output datasets. Integrations include Airflow, Spark, Flink, dbt, and Trino.",
    "ex": "An Airflow task emits a COMPLETE event that lists `raw.orders` as input and `fct_orders` as output.",
    "vs": "An Airflow asset drives scheduling; OpenLineage records which jobs read and wrote which datasets.",
    "test": "Explain how lineage speeds up incident impact analysis: find every downstream table of a bad source.",
    "see": [
      "airflow-asset",
      "dq-checks",
      "airflow-dag"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pipe-openlineage"
    ],
    "imp": {
      "data-ai": "skip"
    }
  },
  {
    "id": "dq-checks",
    "term": "Data quality checks",
    "full": "",
    "topic": "pipelines",
    "match": [
      "data quality check",
      "data quality checks",
      "referential integrity",
      "volume check"
    ],
    "short": "The standard checks: uniqueness, not null, accepted values, referential integrity, freshness, and volume.",
    "more": "dbt ships `unique`, `not_null`, `accepted_values`, and `relationships`. Freshness comes from source freshness, and volume needs a custom test. A dbt data test is a select that returns failing rows and passes when it returns none.",
    "ex": "A singular test: `select 1 from {{ ref('fct_orders') }} having count(*) < 1000` fails when the table has fewer than 1,000 rows.",
    "vs": "Unit tests check transformation logic on fixed inputs; data tests check the data that was built.",
    "test": "Point out that an empty table passes unique and not null, so you need a volume check.",
    "see": [
      "dq-severity",
      "dq-freshness",
      "dq-write-audit-publish"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dq-checks"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dq-severity",
    "term": "dbt test severity",
    "full": "",
    "topic": "pipelines",
    "match": [
      "test severity",
      "error_if",
      "warn_if",
      "store_failures"
    ],
    "short": "The dbt config that decides whether a failing data test warns or errors.",
    "more": "`severity` is `error` by default, and `error_if` and `warn_if` default to `!=0`. With `severity: error`, dbt checks `error_if` first, then `warn_if`. With `severity: warn`, dbt skips `error_if`, so the test can only warn.",
    "ex": "`config: {severity: error, error_if: '>100', warn_if: '>10'}`",
    "vs": "`--warn-error` promotes warnings to errors for the whole invocation; `severity` is set per test.",
    "test": "In `dbt build`, a failing error test skips downstream nodes; a warning does not.",
    "see": [
      "dq-checks",
      "dq-write-audit-publish",
      "dq-freshness",
      "dbt-data-test",
      "dbt-build",
      "dbt-unit-test"
    ],
    "topics": [
      "pipelines",
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dq-severity",
      "data-ai-prep:dbt-severity"
    ],
    "also": [
      {
        "from": "data-ai-prep:dbt-severity",
        "term": "Test severity",
        "short": "Configs that turn a test failure into an error, a warning, or a pass.",
        "more": "`severity` is `error` by default. `error_if` and `warn_if` default to `!=0`. With `error`, dbt checks `error_if` then `warn_if`. With `warn`, it checks only `warn_if`.",
        "ex": "`severity: error, error_if: \">1000\", warn_if: \">10\"`: 50 failures warn.",
        "test": "Use `warn` when a failure should not skip downstream nodes in `dbt build`."
      }
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dq-freshness",
    "term": "dbt source freshness",
    "full": "",
    "topic": "pipelines",
    "match": [
      "source freshness",
      "dbt freshness",
      "warn_after",
      "error_after",
      "loaded_at_field"
    ],
    "short": "A dbt check of how old the newest loaded data in a source is.",
    "more": "dbt selects `max(loaded_at_field)` and the current time and compares the age with `warn_after` and `error_after`, each a `count` and a `period`. Without `loaded_at_field`, dbt uses warehouse metadata where the adapter supports it. On dbt v1 releases, run `dbt source freshness`. In dbt v2 (as of December 2026), the docs recommend `dbt freshness`, which checks sources and models, and call `dbt source freshness` a legacy command that checks sources only.",
    "ex": "`warn_after: {count: 6, period: hour}`, `error_after: {count: 12, period: hour}`: 9 hour old data warns.",
    "vs": "A volume check asks whether enough rows arrived; freshness asks when the newest row arrived.",
    "test": "Choose `loaded_at_field` as the load timestamp, not the business event time, when late events are normal.",
    "see": [
      "dq-checks",
      "dq-severity",
      "pipe-high-watermark"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dq-freshness"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dq-write-audit-publish",
    "term": "Write-audit-publish",
    "full": "",
    "topic": "pipelines",
    "match": [
      "write-audit-publish",
      "WAP"
    ],
    "short": "A pattern that writes new data where readers cannot see it, checks it, and publishes it only if the checks pass.",
    "more": "The gate can be a dbt build, where a failing test skips the downstream models, or a pipeline expectation with fail that rolls back the update. Readers keep seeing the last good version while you investigate.",
    "ex": "Build `fct_orders` in a staging schema, run its tests, then swap or merge into the production table only on success.",
    "vs": "Testing after publish finds bad data, but readers may already have used it.",
    "test": "Explain how you stop bad data from reaching dashboards, not only how you detect it.",
    "see": [
      "dq-severity",
      "dq-expectations",
      "dq-checks"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dq-write-audit-publish"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dq-expectations",
    "term": "Pipeline expectations",
    "full": "",
    "topic": "pipelines",
    "match": [
      "pipeline expectations",
      "expect_or_drop",
      "expect_or_fail",
      "ON VIOLATION DROP ROW",
      "ON VIOLATION FAIL UPDATE"
    ],
    "short": "Databricks Lakeflow pipeline rules that check each record against a SQL condition.",
    "more": "Warn (the default, `EXPECT`) writes invalid rows and records metrics. Drop (`ON VIOLATION DROP ROW`, `@dp.expect_or_drop`) removes them and logs the count. Fail (`ON VIOLATION FAIL UPDATE`, `@dp.expect_or_fail`) stops the update and rolls back the transaction.",
    "ex": "`CONSTRAINT valid_id EXPECT (id IS NOT NULL) ON VIOLATION DROP ROW`",
    "vs": "A Delta CHECK constraint is a table rule that rejects any write that violates it; expectations act per record inside a pipeline.",
    "test": "Match the action to the requirement: keep and measure, drop and count, or stop.",
    "see": [
      "dq-delta-constraint",
      "dq-write-audit-publish",
      "dq-checks"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dq-expectations"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dq-delta-constraint",
    "term": "Delta table constraint",
    "full": "",
    "topic": "pipelines",
    "match": [
      "CHECK constraint",
      "CHECK constraints",
      "NOT NULL constraint",
      "InvariantViolationException"
    ],
    "short": "A NOT NULL or CHECK rule on a Delta table that every write must satisfy.",
    "more": "A violating write raises an `InvariantViolationException` and the new data is not added. `ALTER TABLE ... ADD CONSTRAINT` verifies all existing rows first. Adding a constraint upgrades the table writer protocol version.",
    "ex": "`ALTER TABLE sales ADD CONSTRAINT amount_nonneg CHECK (amount >= 0);`",
    "vs": "Pipeline expectations can warn or drop single rows; a table constraint only rejects the write.",
    "test": "Say that adding a constraint fails if existing rows violate it.",
    "see": [
      "dq-expectations",
      "pipe-schema-evolution",
      "dq-checks"
    ],
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:dq-delta-constraint"
    ],
    "imp": {
      "data-ai": "less"
    }
  }
]);
