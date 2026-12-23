// Term cards, primary topic dbt. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "dbt-model",
    "term": "dbt model",
    "full": "",
    "topic": "dbt",
    "match": [
      "dbt model",
      "dbt models",
      "SQL model"
    ],
    "short": "A `select` statement in a `.sql` file that dbt builds as an object in the warehouse.",
    "more": "Each `.sql` file holds one model. On `dbt run`, dbt wraps the select in `create view as` or `create table as`. The data is processed inside the warehouse, not by dbt.",
    "ex": "`models/customers.sql` builds `create view dbt_alice.customers as (...)` by default.",
    "vs": "A source is a raw table loaded by another tool. A model is something dbt builds.",
    "test": "Say that dbt is the transform step: it does not extract or load data, and models contain no insert or update statements.",
    "see": [
      "dbt-ref",
      "dbt-materialization",
      "dbt-dag"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-model"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-ref",
    "term": "ref()",
    "full": "",
    "topic": "dbt",
    "match": [
      "ref()",
      "ref function"
    ],
    "short": "The Jinja function that points one model at another model, seed, or snapshot.",
    "more": "`ref()` compiles to the full object name in the database for the current environment, so the same code works in dev and prod. It also records the dependency, which dbt uses to build the DAG and set run order.",
    "ex": "`select * from {{ ref('stg_customers') }}`",
    "vs": "`source()` points at raw tables declared in YAML. `ref()` points at nodes dbt builds.",
    "test": "A hardcoded table name hides the dependency, so dbt cannot order the build or switch schemas by environment.",
    "see": [
      "dbt-source",
      "dbt-dag",
      "dbt-model"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-ref"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-source",
    "term": "source()",
    "full": "",
    "topic": "dbt",
    "match": [
      "source()",
      "dbt source",
      "source freshness"
    ],
    "short": "The Jinja function that selects from a raw table declared under `sources:` in YAML.",
    "more": "It compiles to the full table name and adds the source to lineage. Sources can carry a `freshness` config with `warn_after`, `error_after`, and a `loaded_at_field`, which go under `config:` in current versions.",
    "ex": "`from {{ source('jaffle_shop', 'orders') }}` compiles to `raw.jaffle_shop.orders`.",
    "vs": "`ref()` is for dbt-built nodes. A seed is a CSV file that `dbt seed` loads as a table, read with `ref()`, for small mappings such as country codes. Never for raw exports or PII.",
    "test": "In dbt's structure guide, staging models are the only place `source()` is used.",
    "see": [
      "dbt-ref",
      "dbt-staging-layer",
      "dbt-dag"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-source"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-dag",
    "term": "DAG",
    "full": "directed acyclic graph",
    "topic": "dbt",
    "match": [
      "DAG",
      "directed acyclic graph"
    ],
    "short": "The dependency graph dbt builds from `ref()` and `source()` calls.",
    "more": "dbt runs nodes in DAG order, so parents build before children. Acyclic means no loops: two models cannot reference each other.",
    "ex": "`stg_orders` then `int_orders_enriched` then `fct_orders`.",
    "vs": "",
    "test": "Fix a cycle by moving the shared logic into a new upstream model, not by hardcoding a table name.",
    "see": [
      "dbt-ref",
      "dbt-graph-operators",
      "dbt-build"
    ],
    "topics": [
      "dbt",
      "birounds"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-dag"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-staging-layer",
    "term": "Staging layer",
    "full": "",
    "topic": "dbt",
    "match": [
      "staging layer",
      "staging model",
      "staging models",
      "marts layer",
      "intermediate model"
    ],
    "short": "The first model layer: one model per source table that cleans it for use downstream.",
    "more": "dbt's guide names them `stg_[source]__[entity]s`, materializes them as views, and allows renaming, type casting, basic computations, and categorizing. It avoids joins and aggregations here.",
    "ex": "`stg_ecom__orders` renames `id` to `order_id` and converts cents to dollars.",
    "vs": "Intermediate models stack purpose-built logic on staging models. Marts bring them together into wide, business-conformed entities that consumers query.",
    "test": "Explain the flow staging, intermediate, marts: from source-conformed to business-conformed data.",
    "see": [
      "dbt-source",
      "dbt-dag",
      "dbt-materialization"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-staging-layer"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-materialization",
    "term": "Materialization",
    "full": "",
    "topic": "dbt",
    "match": [
      "materialization",
      "materializations",
      "materialized view"
    ],
    "short": "How dbt persists a model: view, table, incremental, ephemeral, or materialized view.",
    "more": "The default is view. Views store nothing and are always current but slow when stacked. Tables are fast to query but stale until rebuilt. Materialized views combine table speed with view freshness where the platform supports them.",
    "ex": "`{{ config(materialized='table') }}` or `+materialized: view` in `dbt_project.yml`.",
    "vs": "",
    "test": "Pick by cost and use: views for staging, tables or incremental for marts that dashboards read.",
    "see": [
      "dbt-incremental-model",
      "dbt-ephemeral",
      "dbt-model"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-materialization"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-ephemeral",
    "term": "Ephemeral model",
    "full": "",
    "topic": "dbt",
    "match": [
      "ephemeral model",
      "ephemeral models",
      "ephemeral materialization"
    ],
    "short": "A model that dbt inlines as a CTE in its children instead of building in the warehouse.",
    "more": "It keeps logic reusable and the warehouse uncluttered. You cannot select from it directly, `dbt run-operation` macros cannot `ref()` it, it does not support contracts, and overuse makes debugging harder.",
    "ex": "Compiled SQL shows a CTE named with the `__dbt__cte__` prefix.",
    "vs": "A view is a real database object you can query. An ephemeral model is not.",
    "test": "A BI tool cannot read an ephemeral model, and it is never deferred.",
    "see": [
      "dbt-materialization",
      "dbt-contract",
      "dbt-model"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-ephemeral"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-incremental-model",
    "term": "Incremental model",
    "full": "",
    "topic": "dbt",
    "match": [
      "incremental model",
      "incremental models",
      "is_incremental()"
    ],
    "short": "A table model that, after its first build, transforms only the rows you filter for.",
    "more": "`is_incremental()` is true only when the table already exists, the model is `materialized='incremental'`, and `--full-refresh` is not passed. Inside that branch you filter against `{{ this }}`, the existing target table. The SQL must be valid either way.",
    "ex": "`where event_time >= (select max(event_time) from {{ this }})`",
    "vs": "A table model rebuilds every row on each run.",
    "test": "Explain why a new dev schema builds the whole model: the table does not exist yet, so `is_incremental()` is false.",
    "see": [
      "dbt-unique-key",
      "dbt-incremental-strategy",
      "dbt-full-refresh"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-incremental-model"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-unique-key",
    "term": "unique_key",
    "full": "",
    "topic": "dbt",
    "match": [
      "unique_key"
    ],
    "short": "The column or columns that identify a row so an incremental run can update it instead of appending.",
    "more": "Without it, most adapters append every returned row, which can duplicate data. Key columns must not contain nulls. A key with more than one row per value can fail or misbehave, depending on the platform and strategy.",
    "ex": "`unique_key=['user_id', 'session_number']`",
    "vs": "A `unique` data test checks uniqueness. `unique_key` tells the merge how to match rows.",
    "test": "Row count grew after a rerun with no source change: check for a missing or non-unique `unique_key`.",
    "see": [
      "dbt-incremental-model",
      "dbt-incremental-strategy",
      "dbt-data-test"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-unique-key"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-incremental-strategy",
    "term": "Incremental strategy",
    "full": "",
    "topic": "dbt",
    "match": [
      "incremental strategy",
      "incremental_strategy",
      "delete+insert",
      "insert_overwrite"
    ],
    "short": "The method dbt uses to apply new rows: `append`, `merge`, `delete+insert`, `insert_overwrite`, or `microbatch`.",
    "more": "`append` never checks for existing rows. `merge` with a `unique_key` overwrites matched rows, and without one acts like append. `delete+insert` deletes rows for the keys and inserts them. `insert_overwrite` replaces partitions. Support varies by adapter.",
    "ex": "`{{ config(materialized='incremental', unique_key='date_day', incremental_strategy='delete+insert') }}`",
    "vs": "",
    "test": "Know that `append` can create duplicates by design.",
    "see": [
      "dbt-unique-key",
      "dbt-microbatch",
      "dbt-incremental-model"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-incremental-strategy"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-microbatch",
    "term": "Microbatch",
    "full": "",
    "topic": "dbt",
    "match": [
      "microbatch"
    ],
    "short": "An incremental strategy for large time-series data that processes fixed time batches.",
    "more": "It requires `event_time`, `begin`, and `batch_size` (`hour`, `day`, `month`, or `year`). dbt filters parents that define `event_time` automatically. `lookback`, default 1, reprocesses earlier batches to catch late rows. Available from dbt v1.9.",
    "ex": "`incremental_strategy='microbatch', event_time='session_start', begin='2020-01-01', batch_size='day', lookback=3`",
    "vs": "A hand-written `>=` filter against `{{ this }}` is the older pattern for the same goal.",
    "test": "Late rows missing: raise `lookback` to cover how late data can arrive.",
    "see": [
      "dbt-incremental-strategy",
      "dbt-incremental-model",
      "dbt-full-refresh"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-microbatch"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "dbt-full-refresh",
    "term": "--full-refresh",
    "full": "",
    "topic": "dbt",
    "match": [
      "--full-refresh",
      "full refresh"
    ],
    "short": "A flag that makes dbt drop an incremental model's table and rebuild it for all time.",
    "more": "Use it after a logic change, a schema change, or bad data. The `full_refresh` config, when set to true or false, overrides the flag for a model.",
    "ex": "`dbt run --full-refresh --select my_incremental_model+`",
    "vs": "",
    "test": "Pair it with `+` to rebuild children too, and know it can be expensive on large tables.",
    "see": [
      "dbt-incremental-model",
      "dbt-on-schema-change",
      "dbt-graph-operators"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-full-refresh"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-on-schema-change",
    "term": "on_schema_change",
    "full": "",
    "topic": "dbt",
    "match": [
      "on_schema_change",
      "append_new_columns",
      "sync_all_columns"
    ],
    "short": "The incremental config that says what to do when model columns differ from the table.",
    "more": "Options are `ignore` (default), `fail`, `append_new_columns`, and `sync_all_columns`. With `ignore`, a new column does not appear and a removed column makes the run fail. No option backfills old rows.",
    "ex": "`{{ config(materialized='incremental', on_schema_change='append_new_columns') }}`",
    "vs": "",
    "test": "New column missing after a run: the default is `ignore`.",
    "see": [
      "dbt-incremental-model",
      "dbt-full-refresh",
      "dbt-contract"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-on-schema-change"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-data-test",
    "term": "Data test",
    "full": "",
    "topic": "dbt",
    "match": [
      "data test",
      "data tests",
      "dbt tests",
      "generic test",
      "singular test"
    ],
    "short": "A query that selects failing rows. Zero rows means the test passes.",
    "more": "Generic tests are parameterized and applied in YAML. dbt ships `unique`, `not_null`, `accepted_values`, and `relationships`. A singular test is a `.sql` file in the tests directory. `store_failures` saves failing rows to a table in a schema suffixed `dbt_test__audit` by default.",
    "ex": "`data_tests: [unique, not_null]` on `order_id`.",
    "vs": "A unit test checks logic on static inputs. A data test checks the real data.",
    "test": "Configure `severity`, `warn_if`, and `error_if` to control whether a failure warns or blocks.",
    "see": [
      "dq-severity",
      "dbt-unit-test",
      "dbt-build"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-data-test"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-unit-test",
    "term": "Unit test",
    "full": "",
    "topic": "dbt",
    "local": true,
    "match": [
      "unit test",
      "unit tests",
      "unit testing"
    ],
    "short": "A test of a model's SQL logic on small static inputs, available from dbt v1.8.",
    "more": "Mock each `ref` or `source` under `given` and the result under `expect`. dbt recommends running them only in development and CI. Models using the materialized view materialization are not supported.",
    "ex": "`dbt test --select \"test_type:unit\"`",
    "vs": "A data test asserts facts about built data. A unit test asserts that inputs map to outputs.",
    "test": "Choose a unit test for edge cases in CASE logic, regex, or date math.",
    "see": [
      "dbt-data-test",
      "dbt-build",
      "dq-severity"
    ],
    "topics": [
      "dbt",
      "birounds"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-unit-test"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-contract",
    "term": "Model contract",
    "full": "",
    "topic": "dbt",
    "match": [
      "model contract",
      "model contracts",
      "enforced contract"
    ],
    "short": "A promise about a model's column names and data types that dbt checks before building.",
    "more": "Set `contract: {enforced: true}` and list every column's `name` and `data_type`. A preflight check fails the build on a mismatch. Supported on table, view, and incremental (with `append_new_columns` or `fail`). Constraints are enforced or metadata-only depending on the platform.",
    "ex": "`customer_id` declared `int` but returned as a string: the model does not build.",
    "vs": "A data test checks values after the build. A contract checks shape before it.",
    "test": "Ephemeral, materialized view and Python models cannot have contracts.",
    "see": [
      "dbt-data-test",
      "dbt-ephemeral",
      "dbt-on-schema-change"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-contract"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-snapshot",
    "term": "Snapshot",
    "full": "",
    "topic": "dbt",
    "match": [
      "dbt snapshot",
      "dbt snapshots",
      "snapshot table"
    ],
    "short": "A dbt resource that records how rows in a mutable table change over time.",
    "more": "Configure in YAML with `relation`, `unique_key`, and `strategy`. Strategy `timestamp` uses `updated_at`. Strategy `check` compares `check_cols`. dbt adds `dbt_valid_from`, `dbt_valid_to`, `dbt_scd_id`, and `dbt_updated_at`.",
    "ex": "`strategy: timestamp, updated_at: updated_at, unique_key: id`",
    "vs": "An incremental model with `unique_key` keeps only the latest value.",
    "test": "Current rows have null `dbt_valid_to` unless `dbt_valid_to_current` is set.",
    "see": [
      "dbt-hard-deletes",
      "dbt-incremental-model",
      "dbt-build"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-snapshot"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-hard-deletes",
    "term": "hard_deletes",
    "full": "",
    "topic": "dbt",
    "match": [
      "hard_deletes",
      "dbt_is_deleted",
      "invalidate_hard_deletes"
    ],
    "short": "The snapshot config, from v1.9, for rows deleted in the source.",
    "more": "`ignore` is the default and takes no action. `invalidate` sets `dbt_valid_to` on the deleted row. `new_record` adds a row flagged with `dbt_is_deleted`. It replaces `invalidate_hard_deletes`.",
    "ex": "`hard_deletes: new_record`",
    "vs": "",
    "test": "Deleted customers still current in the snapshot: the default is `ignore`.",
    "see": [
      "dbt-snapshot",
      "dbt-incremental-model",
      "dbt-data-test"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-hard-deletes"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "dbt-build",
    "term": "dbt build",
    "full": "",
    "topic": "dbt",
    "match": [
      "dbt build",
      "dbt run",
      "dbt test",
      "dbt compile"
    ],
    "short": "The command that runs models, tests, snapshots, and seeds together in DAG order.",
    "more": "A failed upstream test makes downstream nodes skip. `dbt run` only builds models, `dbt test` only tests, and `dbt compile` writes SQL to `target/` without materializing. For each model, `dbt build` runs its unit tests, then builds the model, then runs its data tests, so a model whose unit test fails is not built. In dbt v2, `dbt build` also runs checks before any model, SQL rules about the project itself, such as every model having a description (as of December 2026).",
    "ex": "`dbt build --select stg_orders+`",
    "vs": "`dbt run` then `dbt test` does not stop bad data from flowing to children.",
    "test": "Explain SKIP in the output after a test error.",
    "see": [
      "dbt-data-test",
      "dbt-graph-operators",
      "dbt-slim-ci"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-build"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-graph-operators",
    "term": "Graph operators",
    "full": "",
    "topic": "dbt",
    "match": [
      "graph operator",
      "graph operators",
      "node selection",
      "--select"
    ],
    "short": "Selection syntax that adds parents or children: `+`, n-plus, and `@`.",
    "more": "`model+` adds descendants. `+model` adds ancestors. `2+model` limits to 2 degrees. `@model` adds descendants and all ancestors of those descendants. Methods such as `tag:` and `state:` combine with them.",
    "ex": "`dbt run --select \"tag:nightly\"` or `dbt build --select stg_orders+`",
    "vs": "",
    "test": "After changing a model, rebuild it and its children with `model+`.",
    "see": [
      "dbt-slim-ci",
      "dbt-build",
      "dbt-dag"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-graph-operators"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-slim-ci",
    "term": "Slim CI",
    "full": "",
    "topic": "dbt",
    "match": [
      "Slim CI",
      "--defer",
      "state:modified"
    ],
    "short": "A CI pattern that builds only changed nodes and children, reading unchanged parents from production.",
    "more": "`state:modified` compares against a manifest passed with `--state`. `--defer` resolves `ref` for unselected nodes missing from the CI schema to that state. In the dbt platform, CI builds into a temporary schema named `dbt_cloud_pr_<job_id>_<pr_id>`.",
    "ex": "`dbt build --select state:modified+ --defer --state prod-artifacts`",
    "vs": "`--favor-state` uses the state definition even when the node exists in the current schema.",
    "test": "CI rebuilds everything: add state selection and deferral.",
    "see": [
      "dbt-graph-operators",
      "dbt-build",
      "dbt-versions"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-slim-ci"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-jinja-macro",
    "term": "Jinja macro",
    "full": "",
    "topic": "dbt",
    "match": [
      "dbt macro",
      "Jinja macro",
      "env_var",
      "var()"
    ],
    "short": "A reusable piece of Jinja SQL, like a function, defined in the `macros` directory.",
    "more": "`{{ }}` outputs a string. `{% %}` runs control flow. `var()` reads project variables, with `--vars` highest priority. `env_var()` reads environment variables and errors when unset with no default. Packages such as dbt-utils add macros you call with the package prefix.",
    "ex": "`{{ cents_to_dollars('amount') }}` or `{{ dbt_utils.dimensions(5) }}`",
    "vs": "`var()` reads project or command-line values. `env_var()` reads the shell environment.",
    "test": "Secrets prefixed `DBT_ENV_SECRET` work only in `profiles.yml` and `packages.yml`.",
    "see": [
      "dbt-model",
      "dbt-build",
      "dbt-versions"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-jinja-macro"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-versions",
    "term": "dbt v1 and dbt v2",
    "full": "",
    "topic": "dbt",
    "match": [
      "dbt v1",
      "dbt v2",
      "dbt platform",
      "dbt OSS"
    ],
    "short": "The two generations of dbt named in the live docs: v1 in Python and v2 in Rust.",
    "more": "As of December 2026, dbt v2 is the default install, adds static analysis, and connects through ADBC with no Python runtime. dbt v1 remains supported. `dbt-oss` is the Apache 2.0 runtime. The dbt platform is the hosted service for scheduling, CI/CD, docs, and monitoring.",
    "ex": "`python -m pip install dbt` installs v2 (as of December 2026).",
    "vs": "Job posts and older material may say dbt Core or Fusion. Since September 2026, dbt Labs calls the full v2 distribution (the former Fusion engine) just dbt, and the Apache 2.0 build of v2 dbt OSS (the former dbt Core v2). The Python line is still called dbt Core v1, and dbt Labs says 1.13 will be its last minor release with meaningful new features.",
    "test": "Know that v2 is stricter: unknown config keys and missing macros now fail at parse.",
    "see": [
      "dbt-slim-ci",
      "dbt-build",
      "dbt-jinja-macro"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dbt-versions"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-mart",
    "term": "Mart",
    "full": "",
    "topic": "dbt",
    "match": [
      "mart",
      "marts"
    ],
    "local": true,
    "short": "The dbt layer that people and dashboards read: one table for each business subject.",
    "more": "Staging cleans, intermediate models prepare, marts answer.",
    "ex": "`fct_sessions` and `dim_stations`.",
    "vs": "A staging model mirrors one raw table and is not meant for reports.",
    "test": "Keep the shared business rules here, where they can be tested.",
    "see": [
      "dbt-staging-layer",
      "dbt-model"
    ],
    "topics": [
      "dbt",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-dbt-mart"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "dbt-exposure",
    "term": "Exposure",
    "full": "",
    "topic": "dbt",
    "match": [
      "exposure",
      "exposures"
    ],
    "local": true,
    "short": "A note in the dbt project that says which dashboard or report uses a model.",
    "more": "It lets you see whom a change will affect, and build or test everything that feeds one dashboard.",
    "ex": "The exposure \"Weekly station report\" lists its models, its owner and its address.",
    "vs": "Lineage shows how models depend on each other. An exposure adds what lies outside dbt.",
    "test": "Mention it when they ask how you know who will be hurt by a change.",
    "see": [
      "dbt-dag",
      "dbt-graph-operators"
    ],
    "topics": [
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-dbt-exposure"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
