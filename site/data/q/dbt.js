// Quiz questions, primary topic dbt. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dbt-01",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An incremental model has no `unique_key`. Its filter uses `>=` against `max(event_date)` in `{{ this }}`. The source did not change, but after a rerun the row count of the last day doubled. What is the cause?",
    "x": "{{ config(materialized='incremental') }}\nselect * from {{ ref('stg_events') }}\n{% if is_incremental() %}\nwhere event_date >= (select max(event_date) from {{ this }})\n{% endif %}",
    "o": [
      "The `>=` filter makes dbt drop and rebuild the table on every run.",
      "`{{ this }}` points at the source table, so the filter returns every row.",
      "Without a `unique_key`, most adapters append the re-read rows again.",
      "`is_incremental()` returned false because the model already existed as a table."
    ],
    "a": [
      2
    ],
    "e": "Without a `unique_key`, most adapters use append-only behavior: dbt inserts every row the SQL returns, whether or not it is a duplicate. A `>=` filter deliberately re-reads the rows of the last date, so those rows land twice. Set a `unique_key` (with a strategy such as `merge` or `delete+insert`) so that rows already in the table are replaced, not appended.",
    "w": [
      "A filter does not change the materialization. Only `--full-refresh` or the `full_refresh` config drops and rebuilds the table.",
      "`{{ this }}` refers to the model's own existing target table, not to the source.",
      "",
      "`is_incremental()` is true when the table already exists, the model is incremental, and `--full-refresh` is not passed. Existing is the condition for true, not false."
    ],
    "s": "https://docs.getdbt.com/docs/build/incremental-models",
    "from": [
      "data-ai-prep:dbt-01"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-02",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A `unique` test on `order_id` passes in a developer's new schema and fails in production on the same incremental model and the same code. Production has run incrementally every hour for months. What is the most likely explanation?",
    "o": [
      "The dev table was built once from all rows. Production piled up duplicates over time.",
      "Data tests run against views in development, so the test did not check the table.",
      "The `unique` test uses a sample of rows in development and all rows in production.",
      "Production runs use `--full-refresh` by default, which skips the incremental filter."
    ],
    "a": [
      0
    ],
    "e": "`is_incremental()` returns true only when the model already exists as a table, the model is configured as incremental, and `--full-refresh` is not passed. A fresh dev schema has no table, so the first build transforms all source rows in one pass and can be clean. Production applies the incremental branch run after run, so a missing or non-unique `unique_key`, or nulls in the key, can add duplicate rows over time. Rebuild with `--full-refresh` after fixing the key logic.",
    "w": [
      "",
      "Data tests are queries that return failing rows. They run against whatever relation the model built, table or view.",
      "The built-in `unique` test has no sampling. It queries the whole relation.",
      "`--full-refresh` is a flag you pass on purpose. It is not a default for production runs."
    ],
    "s": "https://docs.getdbt.com/docs/build/incremental-models",
    "from": [
      "data-ai-prep:dbt-02"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-03",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "You add a column `channel` to an incremental model and run `dbt run`. The run succeeds, but the target table has no `channel` column. No `on_schema_change` is set. Which two actions get the column into the table? Select two.",
    "o": [
      "Run `dbt test` on the model so dbt detects the new column.",
      "Set `on_schema_change: append_new_columns` and run again.",
      "Set `on_schema_change: ignore` and run again.",
      "Run `dbt run --full-refresh --select` on the model to rebuild it."
    ],
    "a": [
      1,
      3
    ],
    "e": "The default for `on_schema_change` is `ignore`: a new column in the model does not appear in the target table, and a removed column makes the run fail. `append_new_columns` adds new columns to the existing table, and `sync_all_columns` also removes missing ones. None of these settings backfill the new column for old rows. `--full-refresh` drops the table and rebuilds it for all time, so every row gets the column.",
    "w": [
      "`dbt test` runs assertions. It does not alter table structure.",
      "",
      "`ignore` is already the default, and it is the setting that caused the symptom.",
      ""
    ],
    "s": "https://docs.getdbt.com/docs/build/incremental-models",
    "from": [
      "data-ai-prep:dbt-03"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-04",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A model uses `incremental_strategy='microbatch'` with `batch_size='day'` and no `lookback` set. Events sometimes arrive up to 3 days after their `event_time`. Daily totals for those days stay too low. What fixes it with the least extra work?",
    "o": [
      "Set `unique_key='event_id'` so dbt merges the late rows.",
      "Change `batch_size` to `month` so each batch covers more days.",
      "Remove `event_time` from the upstream model so dbt scans it in full.",
      "Set `lookback=3` so each run reprocesses the 3 batches before the latest one."
    ],
    "a": [
      3
    ],
    "e": "Microbatch splits work into time batches on `event_time`. The `lookback` config reprocesses that many batches before the latest bookmark to capture late-arriving records, and its default is 1. With rows up to 3 days late and daily batches, a lookback of 3 covers the gap.",
    "w": [
      "A key does not make dbt read older batches. Late rows in a batch that is not reprocessed are never selected.",
      "A month batch rebuilds far more data on every run and changes the model's grain of work. It is a heavy workaround, not the intended control.",
      "Without `event_time` on a parent, dbt cannot filter it and does a full scan on every batch. It still does not reprocess the older batches.",
      ""
    ],
    "s": "https://docs.getdbt.com/docs/build/incremental-microbatch",
    "from": [
      "data-ai-prep:dbt-04"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "dbt-05",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A new mart model has no `materialized` config anywhere. It joins five other models, each also unconfigured. The BI dashboard that reads it is slow. What is happening, and what is the usual fix?",
    "o": [
      "The models are ephemeral by default. Change them to views.",
      "The models are views by default. Materialize the mart as a table.",
      "The models are tables by default but are not indexed. Add an index config.",
      "The models are incremental by default. Add `--full-refresh` to the job."
    ],
    "a": [
      1
    ],
    "e": "dbt materializes models as views by default. Views store no data and always show the latest rows, but views that do heavy work or are stacked on other views are slow to query. Tables are fast to query but must be rebuilt to pick up new data, so a mart read by a dashboard is usually a table, or incremental when rebuilds are slow.",
    "w": [
      "The default is view, not ephemeral. Ephemeral models cannot be selected directly, so a dashboard could not read one at all.",
      "",
      "The default is view, not table.",
      "The default is view. Incremental needs explicit configuration."
    ],
    "s": "https://docs.getdbt.com/docs/build/materializations",
    "from": [
      "data-ai-prep:dbt-05"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-06",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A `unique` test has this config. The test query returns 50 failing rows. What is the result?",
    "x": "data_tests:\n  - unique:\n      config:\n        severity: error\n        error_if: \">1000\"\n        warn_if: \">10\"",
    "o": [
      "Error, because `severity: error` fails on any failing row.",
      "Pass, because 50 is below the `error_if` threshold.",
      "Warn, because `error_if` is not met and `warn_if` is met.",
      "Error, because `warn_if` is checked first and 50 is above 10."
    ],
    "a": [
      2
    ],
    "e": "With `severity: error`, dbt checks `error_if` first. If it is not met, dbt checks `warn_if`: if that is met the test warns, otherwise it passes. With `severity: warn`, dbt skips `error_if` and checks only `warn_if`. Both thresholds default to `!=0`.",
    "w": [
      "`severity: error` means `error_if` is evaluated. Here `error_if` is `>1000`, so 50 rows do not raise an error.",
      "Not meeting `error_if` does not mean pass. dbt then checks `warn_if`, and 50 is above 10.",
      "",
      "Under `severity: error`, dbt checks `error_if` first, and a met `warn_if` gives a warning, never an error."
    ],
    "s": "https://docs.getdbt.com/reference/resource-configs/severity",
    "from": [
      "data-ai-prep:dbt-06"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-07",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "You run `dbt build`. A `not_null` test on `stg_payments` fails with `severity: error`. `fct_revenue` selects from `stg_payments`. What happens to `fct_revenue`, and how do you let it build anyway?",
    "o": [
      "`fct_revenue` is skipped. Set the test's severity to `warn` so a failure no longer blocks downstream nodes.",
      "`fct_revenue` builds, and its tests are skipped. Nothing needs to change.",
      "`fct_revenue` builds from the last good copy of `stg_payments`. Use `--defer` to control it.",
      "The whole project stops at the first failure. Use `dbt run` then `dbt test` instead."
    ],
    "a": [
      0
    ],
    "e": "`dbt build` runs models, tests, snapshots, and seeds in DAG order. A test that fails on an upstream resource makes the downstream resources skip entirely. If a check should not block children, set its `severity` to `warn` or loosen its thresholds.",
    "w": [
      "",
      "Tests on upstream resources block downstream resources. The child does not build.",
      "dbt does not fall back to an earlier copy after a failed test. `--defer` resolves refs for unselected nodes to another environment's state.",
      "Only the dependent nodes skip. Independent branches of the DAG still run. Splitting into `run` and `test` removes the protection instead of fixing the data."
    ],
    "s": "https://docs.getdbt.com/reference/commands/build",
    "from": [
      "data-ai-prep:dbt-07"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-08",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A model sets `is_valid_email_address` with a CASE expression. You want to prove the logic handles 6 edge-case emails before the model is built, without depending on what production data happens to contain. What do you write, and where do you run it?",
    "o": [
      "A singular data test, run in production after each build.",
      "An `accepted_values` test on the column, run in every environment.",
      "A snapshot of the input table, compared by hand after each run.",
      "A unit test with `given` rows and `expect` rows, run in development and CI."
    ],
    "a": [
      3
    ],
    "e": "Unit tests check SQL logic against a small set of static inputs before the model is materialized. You mock each `ref` or `source` input under `given` and state the output under `expect`. dbt recommends running them only in development or CI, because static inputs give the same result in production and only cost compute there. dbt's upgrade guide for v1.8 says that release added them.",
    "w": [
      "A data test checks whatever rows the built model holds. It cannot guarantee the 6 edge cases are present, and it runs after the build.",
      "`accepted_values` checks that values fall in a list. It does not check that each input maps to the right output.",
      "Snapshots record row history over time. They are not a test of transformation logic.",
      ""
    ],
    "s": "https://docs.getdbt.com/docs/build/unit-tests",
    "from": [
      "data-ai-prep:dbt-08"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-09",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "`dim_customers` has `contract: {enforced: true}`. The YAML declares `customer_id` with `data_type: int`. After a refactor the SQL returns `customer_id` as a string. What happens on the next build?",
    "o": [
      "The model builds, and a warning is logged for the type mismatch.",
      "The preflight check finds the mismatch and the model does not build.",
      "dbt casts `customer_id` to int to match the contract.",
      "Nothing, because contracts only check column names, not types."
    ],
    "a": [
      1
    ],
    "e": "An enforced contract must list every column's `name` and `data_type`. Before building, dbt runs a preflight check that the query returns columns with matching names and types, in any order. If the shape does not match, the model does not build. Contracts work on table and view models, and on incremental models with `on_schema_change` set to `append_new_columns` or `fail`. They do not work on ephemeral, materialized view or Python models.",
    "w": [
      "An enforced contract fails the build. It does not downgrade the mismatch to a warning.",
      "",
      "dbt verifies the shape. It does not rewrite your SQL to cast columns.",
      "The preflight check compares names and data types."
    ],
    "s": "https://docs.getdbt.com/docs/mesh/govern/model-contracts",
    "from": [
      "data-ai-prep:dbt-09"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-10",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "You need history for a `customers` source table. It has no reliable `updated_at` column. Changes to `email`, `plan`, and `region` matter. Which snapshot config fits?",
    "o": [
      "`strategy: timestamp` with `updated_at: email`.",
      "`strategy: timestamp` with `updated_at` set to the load time of the snapshot run.",
      "`strategy: check` with `check_cols: [email, plan, region]`.",
      "An incremental model with `unique_key: customer_id`."
    ],
    "a": [
      2
    ],
    "e": "The `timestamp` strategy needs a trustworthy `updated_at` column and is the recommended choice when one exists. The `check` strategy is for tables without one: it compares a list of columns between their current and historical values. dbt advises listing the columns explicitly rather than using `all`.",
    "w": [
      "`updated_at` must be a change timestamp, not a text column.",
      "A run time is the same for every row on each run, so it does not tell dbt which rows changed.",
      "",
      "An incremental model with a `unique_key` overwrites matched rows. It keeps the latest value, not the history."
    ],
    "s": "https://docs.getdbt.com/docs/build/snapshots",
    "from": [
      "data-ai-prep:dbt-10"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-11",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A YAML-configured snapshot (dbt v1.9 or later) uses the default settings. Customers deleted in the source still show `dbt_valid_to` as null in the snapshot. You want deletions recorded as rows you can query. What do you set?",
    "o": [
      "`hard_deletes: new_record`, which adds rows flagged with `dbt_is_deleted`.",
      "`hard_deletes: ignore`, which marks deleted rows as current.",
      "`dbt_valid_to_current: \"to_date('9999-12-31')\"`.",
      "`strategy: check` with `check_cols: all`."
    ],
    "a": [
      0
    ],
    "e": "From v1.9, `hard_deletes` replaces `invalidate_hard_deletes`. The default `ignore` takes no action for deleted records, which explains the symptom. `invalidate` sets `dbt_valid_to` on the deleted record. `new_record` tracks each deletion as a new row using the `dbt_is_deleted` meta column, which keeps history without gaps.",
    "w": [
      "",
      "`ignore` is the default that caused the problem.",
      "`dbt_valid_to_current` only changes the value shown for current rows instead of null. It does not detect deletes.",
      "Change detection compares rows that still exist. A deleted row is not compared at all."
    ],
    "s": "https://docs.getdbt.com/docs/build/snapshots",
    "from": [
      "data-ai-prep:dbt-11"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-12",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Your CI job runs `dbt build` on every pull request and rebuilds all 900 models, even for a one-model change. You have the production `manifest.json` in `prod-artifacts/`. Which command builds only what changed and its children, reading unchanged parents from production?",
    "o": [
      "`dbt build --select +state:modified --state prod-artifacts`",
      "`dbt build --select state:modified+ --full-refresh`",
      "`dbt build --select @state:modified --defer`",
      "`dbt build --select state:modified+ --defer --state prod-artifacts`"
    ],
    "a": [
      3
    ],
    "e": "`state:modified` selects new and changed nodes by comparing against a manifest given with `--state`. The trailing `+` adds their descendants. `--defer` resolves `ref` for nodes that are not selected and do not exist in the CI schema to the state manifest, so unchanged parents are read from production instead of rebuilt. This pattern is called Slim CI.",
    "w": [
      "A leading `+` selects ancestors, so it rebuilds upstream models and skips the children that the change can break.",
      "Without `--state` dbt has nothing to compare against, and `--full-refresh` rebuilds incremental models from scratch.",
      "`--defer` needs a manifest from `--state`. `@` also adds all ancestors of the descendants, which is more than needed when parents can be deferred.",
      ""
    ],
    "s": "https://docs.getdbt.com/reference/node-selection/defer",
    "from": [
      "data-ai-prep:dbt-12"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dbt-13",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "`int_orders_enriched` selects from `ref('fct_customer_ltv')`, and `fct_customer_ltv` selects from `ref('int_orders_enriched')`. dbt will not run the project. What is the right fix?",
    "o": [
      "Replace one `ref()` with the hardcoded table name so dbt ignores the link.",
      "Move the shared logic into a new upstream model that both `ref`.",
      "Make one of the two models ephemeral so it is inlined.",
      "Run the two models in separate jobs in a fixed order."
    ],
    "a": [
      1
    ],
    "e": "dbt uses `ref()` to build a directed acyclic graph that sets the run order. Two models that reference each other form a cycle, which has no valid order. Break it by pulling the logic both need into a new upstream model, consistent with the staging, intermediate, marts layering where data flows one way.",
    "w": [
      "A hardcoded name hides the dependency from dbt, which breaks ordering, environment schemas, and lineage. It hides the loop instead of removing it.",
      "",
      "An ephemeral model is still a node with `ref` edges. Inlining it as a CTE does not remove the cycle.",
      "dbt builds one graph for the whole project, so each job stops with the same cycle error, even if it runs only one model."
    ],
    "s": "https://docs.getdbt.com/docs/build/sql-models",
    "from": [
      "data-ai-prep:dbt-13"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dbt-14",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A model's SQL uses `{{ env_var('DBT_ENV_SECRET_API_TOKEN') }}` to filter rows. The variable is set in the environment, but compilation fails. Why?",
    "o": [
      "`env_var` works in `profiles.yml`, but not in a model.",
      "The variable must be passed with `--vars` instead.",
      "The `DBT_ENV_SECRET` prefix is not allowed in model SQL.",
      "`env_var` needs a default value as a second argument in every call."
    ],
    "a": [
      2
    ],
    "e": "`env_var` works anywhere dbt processes Jinja, including `dbt_project.yml` and model files. Variables with the `DBT_ENV_SECRET` prefix are restricted to `profiles.yml` and `packages.yml` and scrubbed from logs, so secrets are not written into the warehouse or artifacts. An `env_var` that is not set and has no default raises a compilation error.",
    "w": [
      "`env_var` is available in project files, YAML files, and model `.sql` files.",
      "`--vars` feeds the `var()` function, not `env_var()`. It also would not make a secret safe to embed in SQL.",
      "",
      "The default is optional. It only avoids the error when the variable is not set, and here it is set."
    ],
    "s": "https://docs.getdbt.com/reference/dbt-jinja-functions/env_var",
    "from": [
      "data-ai-prep:dbt-14"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "ae-dbt-01",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A model reads `from analytics_prod.stg_orders` instead of `{{ ref('stg_orders') }}`. What goes wrong first?",
    "o": [
      "The model cannot be compiled",
      "dbt adds a warning to the finished table",
      "The query runs slower",
      "A development run reads production data"
    ],
    "a": [
      3
    ],
    "e": "`ref` does two jobs. It tells dbt what to build first, and it points to the schema of whoever is running it. With a typed name, dbt cannot see the link. It may build in the wrong order, and \"run everything downstream\" misses this model.",
    "w": [
      "It compiles, which is why this is easy to miss.",
      "dbt does not change the table for this.",
      "The speed is the same.",
      ""
    ],
    "s": "https://docs.getdbt.com/reference/dbt-jinja-functions/ref",
    "from": [
      "bi-ae:ae-dbt-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dbt-02",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which of these belongs in a staging model?",
    "o": [
      "Renaming `cust_id` to `customer_id` and turning text into a date",
      "Joining orders to payments",
      "Revenue by month and region",
      "The rule that decides which customers count as active in every report"
    ],
    "a": [
      0
    ],
    "e": "Staging has one model per raw table, with light cleanup: names, types, simple fixes. Later models can then rely on the same clean columns, and a change in the source is fixed in one place.",
    "w": [
      "",
      "dbt Labs advises against joins here. Use an intermediate model or a mart.",
      "Totals belong in marts, or in the metric.",
      "A business rule belongs later, in one model that everyone shares."
    ],
    "s": "https://docs.getdbt.com/best-practices/how-we-structure/2-staging",
    "from": [
      "bi-ae:ae-dbt-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dbt-03",
    "t": "dbt",
    "topics": [
      "dbt",
      "pipelines"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "`session_id` has a `unique` test, and it passes. Later you find three rows where `session_id` is null. Why did the test pass?",
    "o": [
      "The test looks only at the newest rows",
      "`unique` ignores nulls, so you also need `not_null`",
      "The test was set to warn",
      "Null counts as zero, and there was only one zero in the column"
    ],
    "a": [
      1
    ],
    "e": "The test looks for a value that appears more than once, and it leaves nulls out. To prove that a column is a key, test both: `unique` and `not_null`. Three rows without a key can never be joined or updated correctly.",
    "w": [
      "It looks at every row, unless you limit it.",
      "",
      "It would still have reported something. It found nothing.",
      "Null is not zero. It means that no value is known."
    ],
    "s": "https://docs.getdbt.com/docs/build/data-tests",
    "from": [
      "bi-ae:ae-dbt-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dbt-04",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A model is a view with heavy joins. Five dashboards read it, and they are slow. What is the next step?",
    "o": [
      "Make it incremental right away",
      "Copy the SQL into each dashboard",
      "Store it as a table",
      "Make it ephemeral"
    ],
    "a": [
      2
    ],
    "e": "A view runs its joins every time someone opens a dashboard. A table runs them once per build. dbt's advice is to start with a view, use a table when BI tools query it, and go incremental only when the full rebuild takes too long.",
    "w": [
      "It may be needed one day. It adds ways to be wrong, so try the simple step first.",
      "Then you have five copies of the same rule.",
      "",
      "dbt does not build an ephemeral model in the database, so a dashboard cannot read it."
    ],
    "s": "https://docs.getdbt.com/docs/build/materializations",
    "from": [
      "bi-ae:ae-dbt-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dbt-05",
    "t": "dbt",
    "topics": [
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "\"Revenue leaves out idle fees\" is needed in six models. What is the best place for this rule?",
    "o": [
      "In a macro that all six models call",
      "In one model that the other six build on",
      "In a comment at the top of each of the six models",
      "In each dashboard as a filter"
    ],
    "a": [
      1
    ],
    "e": "In a model, the rule can be tested, shows up in the lineage, and can be read by an analyst. Macros are good for repeated syntax, such as writing one column per fee type.",
    "w": [
      "It works, but the rule is hidden in code, and you cannot test it like a table.",
      "",
      "Six copies drift apart.",
      "The next dashboard will forget it."
    ],
    "s": "https://docs.getdbt.com/best-practices/best-practice-workflows",
    "from": [
      "bi-ae:ae-dbt-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dbt-06",
    "t": "dbt",
    "topics": [
      "dbt",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A dbt snapshot runs every night. A driver's plan changes from Basic to Plus at 9 a.m. and to Pro at 3 p.m. What does the history show?",
    "o": [
      "Basic, then Plus, then Pro",
      "Only Pro, because snapshots overwrite",
      "An error, because two changes came on one day",
      "Basic, then Pro"
    ],
    "a": [
      3
    ],
    "e": "A snapshot compares the table with what it saw last time. Anything that came and went in between is lost. If every change matters, read the change log of the source system, or ask that team to store events.",
    "w": [
      "The snapshot was not running at noon, so it never saw Plus.",
      "Snapshots keep the old row. Basic is still there.",
      "It does not notice that there were two.",
      ""
    ],
    "s": "https://docs.getdbt.com/docs/build/snapshots",
    "from": [
      "bi-ae:ae-dbt-06"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
