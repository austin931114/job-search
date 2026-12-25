// BI and analytics engineering interview guide, part 4: dbt, checks and code.
// why: the evidence behind the tag. more: level 2. deep: level 3. In more, an item is a text, a list, a table or a code block.
(function () {
  var G = window.INTERVIEW.bi;
  G.topics = (G.topics || []).concat([
    { id: "dbt", group: "dbt", imp: "more", title: "dbt models, sources, refs and project structure",
      why: "dbt is in 16 of 21 analytics engineer postings, and in 4 of 25 BI ones (our count). So give it less time if you apply only to BI titles. A larger count has it in 70% of analytics engineer ads [[b-skill-ae]]. 13 of 17 published take-homes mention it.",
      what: "dbt turns `SELECT` statements into tables and views, builds them in the right order, and tests them.",
      more: [
        { title: "Choosing how to store a model [[dbt-mat]]",
          head: ["Type", "What dbt does", "Use it when", "Watch out for"],
          rows: [
            [
              "View (default)",
              "Saves the query, stores no data",
              "You are starting out, or the step is light",
              "Slow when the logic is heavy or views stack up"
            ],
            [
              "Table",
              "Rebuilds the whole table each run",
              "BI tools query it, or many models use it",
              "Long rebuilds; new rows wait for the next run"
            ],
            [
              "Incremental",
              "Adds or updates only new rows",
              "Full rebuilds have become too slow",
              "Extra setup, and late data (**Incremental models**)"
            ],
            [
              "Ephemeral",
              "Pastes the code into the next model as a CTE",
              "A light step used in one or two places",
              "You cannot query it, and it is harder to debug"
            ]
          ] },
        { title: "What goes where",
          items: [
            "**Staging:** rename, cast types, simple cleanup. dbt Labs advises against joins and aggregations here. [[dbt-stage]]",
            "**Intermediate:** change the grain, pivot, or isolate a complex step. Keep these away from end users. [[dbt-int]]",
            "**Marts:** wide tables, one per business entity. If you use dbt's Semantic Layer, keep them more normalized. [[dbt-marts]]"
          ] }
      ],
      breaks: [
        "**\"Make everything incremental so it is fast.\"** dbt says not to start there. [[dbt-mat]]",
        "**\"I join and aggregate in staging.\"** You lose the raw detail other models need. [[dbt-stage]]",
        "**\"`ref` is just a nicer way to write a table name.\"** It creates the dependency.",
        "**\"I set the schema to `marketing`, so it builds in `marketing`.\"** The default adds your target schema in front."
      ],
      checks: [
        "**Model:** A `SELECT` statement in a file that dbt builds in your warehouse. [[dbt-intro]]",
        "**Source:** A raw table you declare by name, so models do not hardcode where it lives. [[dbt-sources]]",
        "`ref()`: The function that points one model at another and tells dbt the build order. [[dbt-ref]]",
        "**DAG:** The map of which model depends on which, built from your `ref()` calls. [[dbt-ref]]",
        "**Materialization:** How dbt stores a model: view, table, incremental, ephemeral or materialized view. [[dbt-mat]]",
        "**Staging model:** A light cleanup of one raw table. [[dbt-stage]]",
        "**Intermediate model:** A step between staging and marts that does one clear job. [[dbt-int]]",
        "**Mart:** A finished table about one business thing, such as a session or a customer. [[dbt-marts]]",
        "**Exposure:** An entry that says which dashboard or app uses your models. [[dbt-expo]]",
        "**Seed:** A small CSV file that `dbt seed` loads as a table and that models read with `ref()`. Good for country codes, or for test emails to leave out. Not for raw exports, personal data or passwords."
      ],
      next: [
        { q: "What do `ref()` and `source()` do? Why not just type the table name?", a: "`ref` sets the build order and points to the right environment, so a development run reads development tables. [[dbt-best]] `source` does the same for a raw table: if it moves, you change one line. With a typed name, dbt cannot see the dependency, so it may build in the wrong order and read production data in development." },
        { q: "Where does this join go?",
          a: "Not in staging, as a rule. [[dbt-stage]] Use an intermediate model if two marts need it or it changes the grain. Otherwise do it in the mart." },
        { q: "How do you know who will be hurt by a change?",
          a: "Exposures list the dashboards downstream, and you can run or test everything that feeds one. [[dbt-expo]]" },
        { q: "Two models reference each other. What happens?", a: "That is a loop, so there is no order in which dbt can build them, and it stops. Move the logic that both need into a new model, and let both read that one." },
        { q: "What does dbt do, and what does it not do?", a: "It is the transform step. It wraps each `SELECT` in `create view as` or `create table as`, and runs it inside the warehouse. It does not extract or load data: another tool brings the raw tables in." },
        { q: "The project has 400 models. How do you test a change without rebuilding everything?", a: "Compare your branch with production, build only what changed and what depends on it (`state:modified+` with `--defer`), and read the rest from production. dbt needs the manifest file of the last production run for this. For the important tables, compare the row count, the key count and the totals with production, and explain every difference in the pull request." }
      ],
      q: "Walk me through how you would set up a dbt project.",
      a: "I would use three layers. Staging has one model per raw table. It renames columns, fixes types and does light cleanup, with no joins. It is the only layer that reads raw data. Intermediate models do the harder steps, like totaling fees to one row per session. Marts are what people use, and each one covers one business thing at a grain I can say in one sentence. Models point to each other with ref, so dbt knows the order, and each developer can build in their own schema. Staging models are views. Marts are tables, because dashboards query them. Every model has a unique, not-null key with a test on it. Changes go through a pull request, and an automated run builds only what changed and whatever depends on it.",
      short: "I use three layers. Staging has one model per raw table: rename, fix types, light cleanup, no joins. Intermediate models do harder steps, and marts are the tables people use, each at a grain I can say in one sentence. Models point to each other with `ref` so dbt knows the order, keys get unique and not-null tests, and changes go through a pull request.",
      points: ["**Three layers.** Staging, intermediate and marts, and only staging reads raw data.", "**Staging stays light.** One model per raw table: rename, fix types, clean up, no joins.", "**Marts at one grain.** Each covers one business thing, built as a table because dashboards query it.", "**`ref` sets the order.** Models point to each other with `ref`, so dbt knows what to build first.", "**Tests and review.** Unique and not-null tests on every key; changes go through a pull request and an automated run."],
      basis: "know",
      s: "dbt-stage dbt-int dbt-marts dbt-best dbt-state getdbt-defer getdbt-1-guide-overview",
      deep: [
        "**Schema names surprise people.** Setting `schema: marketing` builds in `<target_schema>_marketing`, not in `marketing`. That stops developers from overwriting each other. [[dbt-schema]]",
        "**Ephemeral models** appear in compiled SQL as CTEs that start with `__dbt__cte__`. [[dbt-mat]]",
        "**Folder advice has numbers.** Join about 4 to 6 inputs in an intermediate model. [[dbt-int]] Skip subfolders in marts until you have about 10. [[dbt-marts]]",
        "**Slim CI** compares your branch with production, then runs only changed models and everything downstream: `dbt run -s state:modified+ --defer --state path/to/prod/artifacts`. [[dbt-best]] `--defer` lets unchanged parents be read from production. [[dbt-state]]",
        "**`dbt build`** runs tests along with models, in order. If a test fails, everything downstream is skipped. [[dbt-build]]",
        "**`dbt retry`** restarts from the point of failure. It does nothing if the last run succeeded or if no model ran. [[dbt-retry]]",
        "**Python models** can only be tables or incremental. [[dbt-mat]]",
        "**Versions.** dbt v2.0 came out on September 14, 2026. [[dbt-versions]] As of December 2026, the certification exam page lists dbt 1.11 as its supported version, and its newest study guide file is labeled 1.12, so the exam still tests dbt v1. [[dbt-exam dbt-exam-guide]] Say which version you have used.",
        "**Materialized view:** the database stores the result, so it is fast like a table. BigQuery shows current rows by default, and in PostgreSQL it is as old as its last refresh. It has fewer options, and not every database supports it.",
        "**Which models to run.** `model+` adds everything that depends on it, `+model` everything that it needs, `@model` everything that depends on it and what those models need. `tag:nightly` takes a tag. `dbt compile` only writes the SQL, and `dbt docs generate` makes the documentation.",
        "**Variables.** `var()` reads a project variable, and `--vars` on the command line wins. `env_var()` stops the run when the variable is not set and has no default. Put secrets in variables whose names start with `DBT_ENV_SECRET`: they work only in `profiles.yml` and `packages.yml`.",
        "**Names, and why you clean only once.** dbt names staging models `stg_[source]__[entity]s`, for example `stg_stripe__payments`. Each source is cleaned in one place, so when a source column is renamed, you fix one model.",
        "**The dbt platform** is the hosted service. It schedules the runs, tests each pull request, and shows the docs and the state of the runs. Say whether you used it, or ran dbt yourself."
      ] },
    { id: "dbttests", group: "dbt", imp: "more", title: "dbt tests, unit tests and contracts",
      why: "Eight of the ten published rubrics grade tests or data checks (our count), and tests are one of seven areas on dbt's exam [[dbt-exam]]. One rubric counts it against you when tests pass only because they check nothing. BI titles rarely ask for dbt, so for them it is less important.",
      what: "Test the key, the links, the values and the totals. Most people stop after the first three.",
      more: [
        [
          "**Order inside `dbt build`:** unit tests first, then the model, then its data tests. A failed test skips everything downstream, unless you set it to warn. [[dbt-build]]",
          "**Unit tests belong in development and CI.** The inputs never change, so running them in production wastes compute. [[dbt-unit]]",
          "**Good places for a unit test:** regular expressions, window functions, long `case when` logic, and edge cases your real data has not shown yet. [[dbt-unit]]",
          "**A contract must list every column with its type**. [[dbt-contract]] Use it on models other teams depend on."
        ],
        { title: "A unit test that was run and passed",
          code: "unit_tests:\n  - name: zero_energy_counts_as_failed_start\n    model: session_flags\n    given:\n      - input: ref('raw_sessions')\n        rows:\n          - {session_id: 1, kwh: 0, minutes: 300}\n          - {session_id: 2, kwh: 12, minutes: 240}\n          - {session_id: 3, kwh: 12, minutes: 241}\n    expect:\n      rows:\n        - {session_id: 1, session_flag: failed_start}\n        - {session_id: 2, session_flag: normal}\n        - {session_id: 3, session_flag: overstay}",
          note: "Row 1 proves which rule wins when two apply. Rows 2 and 3 pin down the 240-minute edge." }
      ],
      breaks: [
        "**\"We have 300 tests, so the data is good.\"** Ask what they protect.",
        "**\"`unique` means there are no nulls.\"** It does not (tested).",
        "**\"Unit tests check the data.\"** They check the logic.",
        "**\"Set everything to warn so the pipeline never breaks.\"** Then a wrong number reaches the dashboard."
      ],
      checks: [
        "**Data test:** A query that looks for bad rows. No rows back means it passes. [[dbt-tests]]",
        "**Generic test:** A reusable test with inputs. dbt ships four: `unique`, `not_null`, `accepted_values`, `relationships`. [[dbt-tests]]",
        "**Singular test:** One SQL file that checks one specific rule. [[dbt-tests]]",
        "**Unit test:** A check of a model's logic on a few made-up rows, before the model is built. [[dbt-unit]]",
        "**Contract:** A promise about a model's column names and types, checked before the build. [[dbt-contract]]",
        "**Severity:** Whether a failing test is an error or only a warning. [[dbt-severity]]"
      ],
      next: [
        { q: "You have ten minutes. Which tests first?",
          a: "Unique and not null on the key, then one total compared with the source." },
        { q: "What do you do with a test that fails every day?",
          a: "Fix the cause, change the limit, or delete it. An ignored test is worse than none (our advice)." },
        { q: "What is the difference between a data test and a unit test?", a: "A data test checks the real rows after the build. It finds a new status value that arrived last night. A unit test (dbt 1.8 and later) checks your logic on made-up rows before the build. It finds a wrong `case when` on the day you write it. Run unit tests in CI, and data tests in production." },
        { q: "What does a contract give you that tests do not?", a: "It stops the build when a column or its type changes. A test tells you only after the table exists. A contract protects the shape and says nothing about the values, so you need both. Wait with it while the model still changes often." }
      ],
      q: "How do you test a dbt project?",
      a: "I test four things. First the key: every model gets unique and not-null tests on the column that defines its grain. Second the links: every station ID in sessions should exist in the stations table. Third the values: a status column should hold only the values I expect. dbt has built-in tests for those three. The fourth is the one people skip: does the total still match the source? I write a small custom test that compares energy in the mart with energy in the raw table, because the first three can all pass while the total is wrong. For tricky logic, like a long case statement, I add a unit test with a few made-up rows. Tests on keys and money are errors, so everything that depends on the bad table is skipped. Softer checks only warn, so people keep trusting the alerts.",
      short: "I test four things: the key with unique and not-null, the links between tables, the allowed values, and the total against the source. dbt has built-in tests for the first three, but they can all pass while the total is wrong, so I write a custom test for it. Tricky logic gets a unit test with a few made-up rows. Tests on keys and money are errors, and softer checks only warn.",
      points: ["**Key.** Unique and not-null tests on the column that defines the grain.", "**Links and values.** Every station ID exists in stations; a status holds only expected values.", "**Total against source.** A custom test compares mart energy with raw energy, because the first three can pass while it is wrong.", "**Unit tests for logic.** A few made-up rows check a long case statement.", "**Error or warn.** Keys and money are errors that skip everything downstream; softer checks only warn."],
      basis: "know",
      s: "dbt-tests dbt-unit dbt-severity",
      deep: [
        "**`unique` does not catch nulls.** A column with several nulls passed `unique`, and null keys passed `relationships` (tested). Always add `not_null`.",
        "**An empty table passes all four built-in tests,** because there are no bad rows to find (tested). Add a row count or freshness check.",
        "**Mixed limits need `severity: error`.** To warn at 1 bad row and fail above 10, set `severity: error`, `warn_if: \">0\"` and `error_if: \">10\"`. With `severity: warn`, dbt never looks at `error_if`. [[dbt-severity]]",
        "**Test inputs moved.** From v1.10.5 they go under `arguments:`, and v2 requires it. [[dbt-tests]]",
        "**`--store-failures`** saves the bad rows to a schema that ends in `dbt_test__audit` by default. [[dbt-tests]]",
        "**Unit tests on incremental models** check the rows about to be merged or inserted, not the final table. The parent tables must already exist; `--empty` builds cheap empty copies. [[dbt-unit]]",
        "**Unit tests cover SQL models only.** Materialized views and recursive SQL are not supported. [[dbt-unit]]",
        "**Contracts compare names and types, and ignore column order** in your code. [[dbt-contract]] In our run, two wrong types stopped the model from being built, with a message naming each column (tested).",
        "**Contract limits:** ephemeral models cannot have one. [[dbt-mat]] Views support names and types but no constraints. [[dbt-contract]]",
        "**Useful `dbt_utils` tests:** `unique_combination_of_columns`, `equal_rowcount`, `expression_is_true`, `recency`, `accepted_range`, `mutually_exclusive_ranges`. [[dbt-utils]]",
        "**Contracts on other models.** You switch a contract on with `contract: {enforced: true}`. An incremental model can have one only if `on_schema_change` is `append_new_columns` or `fail`. Materialized views and Python models cannot have one.",
        "**One bad row is an error by default,** because `severity` is `error`, and `error_if` and `warn_if` are both `!=0`.",
        "**Say what each test protects.** The key tests catch a join that repeats rows. The test of the links catches a session at a station that nobody set up. The total catches rows that were lost or repeated before they reached you."
      ] },
    { id: "incremental", group: "dbt", imp: "more", title: "Incremental models",
      why: "Study it first in this group, and move it up if the posting names dbt and large data. Three of the ten published rubrics grade it, and choosing a strategy is an exam topic [[dbt-exam]]. Candidates report it at Checkout.com and Tala [[c-checkout c-tala]]. Only 2 of 46 postings mention incremental work (our count).",
      what: "Process only what is new or changed. The hard part is deciding what counts as new when data arrives late.",
      more: [
        { title: "An incremental model that handles late and corrected rows",
          code: "{{ config(materialized='incremental', unique_key='session_id') }}\n\nselect session_id, station_id, started_at, kwh, loaded_at\nfrom {{ ref('stg_app__sessions') }}\n\n{% if is_incremental() %}\nwhere loaded_at >= (select coalesce(max(loaded_at), '1900-01-01') from {{ this }})\n{% endif %}" },
        [
          "**First run:** the table does not exist, so dbt loads everything. [[dbt-inc]]",
          "**Later runs:** the filter applies. `{{ this }}` is the table that already exists. [[dbt-inc]]",
          "**The `coalesce`** matters when the table exists but is empty, for example after `dbt run --empty`. Without it the filter compares with null, so nothing ever loads, and the run still says success (tested). The docs print it this way too. [[dbt-inc]]",
          "**`>=`, not `>`:** rows that share the latest load time are read again. The unique key stops them from becoming duplicates (tested).",
          "**No `unique_key` means append only** on most databases. Rows are added even if they are repeats. [[dbt-inc]]"
        ]
      ],
      breaks: [
        "**\"Incremental is always cheaper.\"** A merge that scans a huge table every hour can cost more than one daily rebuild (our advice).",
        "**\"A three-day lookback handles late data.\"** Only data up to three days late.",
        "**\"`unique_key` cleans up repeats in my new rows.\"** Repeats in the batch can break the run.",
        "**\"A full refresh is harmless.\"** It can be slow and costly, and it loses rows the source no longer has."
      ],
      checks: [
        "**Incremental model:** A table where dbt adds or updates only the rows you select, after the first full build. [[dbt-inc]]",
        "`is_incremental()`: True when the table exists, the model is incremental and nobody asked for a full refresh. [[dbt-inc]]",
        "`unique_key`: The column or columns that identify a row, so a new version replaces the old one. [[dbt-inc]]",
        "**Late-arriving data:** Rows that show up after the run that should have picked them up.",
        "**Lookback window:** Reading the last few days again to catch late rows.",
        "**Full refresh:** Dropping the table and rebuilding it from all the source data. [[dbt-inc]]",
        "**Strategy:** How new rows are applied: append, merge, delete+insert, insert_overwrite or microbatch. [[dbt-strategy]]"
      ],
      next: [
        { q: "What if rows are deleted in the source?",
          a: "An incremental model keeps them. Use a delete flag from the source, compare keys on a schedule, or run a full refresh (our advice)." },
        { q: "How do you rebuild history?",
          a: "`dbt run --full-refresh --select model_name`. [[dbt-inc]] Check the cost and who is reading the table first." },
        { q: "How do you rebuild one month without a full refresh?", a: "Put a start and an end date into the filter as variables, and run the model for that month. Or use microbatch, which can rerun a range of dates. Run it as its own job, so the nightly run stays small." },
        { q: "How do you test an incremental model?", a: "Unique and not null on the key, a unit test with a few made-up rows, and a row count against the source for the last days. Then run it twice on purpose: the totals must stay the same. [[dbt-unit]]" },
        { q: "What problems have you had with Data Factory, Snowflake and dbt?", a: "Tell one problem of your own: the cause, the fix, and the check that catches it now. For example, late rows were lost because the filter used `>`, or a merge got slow until it read only recent days. If you have not used Data Factory, say so and compare it. It is Microsoft's cloud service that moves and transforms data: a pipeline is like an Airflow DAG, an activity is like a task, a Copy activity moves the data, a linked service holds a connection, and a trigger starts a run. Microsoft calls Data Factory in Fabric its next generation. [[glassdoor-das42-interview-questions-e2075769 learn-introduction]]" },
        { q: "Your incremental model doubled its rows after a rerun. Why, and how do you fix it?", a: "It has no `unique_key`, so dbt only appends what the filter returns, and a filter with `>=` returns the last load again. It is not a problem of the source. Set the key, use merge or delete+insert, make sure that the key is never null, and run one full refresh to remove the repeats. Write `--select model_name+`, so that the models built on it are rebuilt too." },
        { q: "Your incremental table has fewer rows than the source. Where do you look?", a: "At the filter first. Count the rows per day on both sides. Short days in the past mean late data. Short days everywhere mean a filter or a join. No short days but a wrong total means that corrections were missed. Fix the filter, then run a full refresh or load those days again, because a new filter does not bring back old gaps." }
      ],
      q: "What is an incremental model, and when would you use one?",
      a: "An incremental model processes only new or changed rows, so I do not rebuild the whole table every run. I use it when the full rebuild is too slow or costs too much, and not before, because it adds ways to be wrong. The hard part is late data. If I only take rows newer than the latest event date, a charge that happened on Monday but arrived on Wednesday never gets in. So I filter on when the row was loaded, if the source gives me that, and I set a unique key so a corrected row replaces the old one. If there is no load time, I read the last few days again. That misses anything later than the window, so I also compare totals with the source and run a full refresh now and then.",
      short: "An incremental model processes only new or changed rows, not the whole table. I use it only when a full rebuild is too slow or costly, because it adds ways to be wrong. The hard part is late data: I filter on load time, if the source has it, not event date, and a unique key lets corrected rows replace old ones. I also compare totals with the source and sometimes run a full refresh.",
      points: ["**What it is.** Processes only new or changed rows, not the whole table each run.", "**Only when needed.** Use it when a full rebuild is too slow or costly; it adds ways to be wrong.", "**Late data.** Filter on load time, if the source has it, so a Monday charge that arrives Wednesday still gets in.", "**Unique key.** A corrected row replaces the old one instead of adding a repeat.", "**Safety net.** Compare totals with the source and run a full refresh now and then."],
      basis: "know",
      s: "dbt-mat dbt-inc",
      deep: [
        "**`append`** inserts new rows. Good for event logs that never change. Watch for repeats. [[dbt-strategy]]",
        "**`merge`** updates the rows that match and inserts the rest. Good for rows that get corrected. It reads the existing table unless you limit it. [[dbt-strategy]]",
        "**`delete+insert`** deletes the matching keys, then inserts. Good for replacing many rows at once where merge is slow. Repeats inside the new batch are all inserted (tested).",
        "**`insert_overwrite`** replaces whole partitions, the slices of a table that is split by date. It ignores `unique_key`. [[dbt-inc]] On Snowflake it replaces the whole table, so a model that selects only recent days would lose its history. [[dbt-sf-merge]] On Spark and Databricks it does so when `partition_by` is not set. [[dbt-spark dbt-dbx]]",
        "**`microbatch`** works on one time period at a time. Good for very large event tables. It needs a reliable `event_time`. [[dbt-microbatch]]",
        "**Support differs by database.** Snowflake and Databricks support all five. BigQuery supports merge, insert_overwrite and microbatch. Postgres and Redshift support all except insert_overwrite. [[dbt-strategy]]",
        "**insert_overwrite can wipe history.** On Snowflake it replaces the whole table, on purpose. [[dbt-sf-merge]] On Spark and Databricks it does the same when `partition_by` is not set. [[dbt-spark dbt-dbx]] A model that selects only the last three days would then keep only those three days.",
        "**`incremental_predicates`** limits how much of the existing table a merge reads, for example the last 7 days. [[dbt-strategy]]",
        "**Nulls in the key create duplicates**, because null never matches null. [[dbt-inc]]",
        "**Repeated keys in one batch** can make the run fail. [[dbt-inc]] Remove repeats before the merge.",
        "**New columns are ignored by default.** The run succeeds and the column is missing (tested). `on_schema_change` decides: `ignore` is the default, `append_new_columns` adds new columns and removes none, `sync_all_columns` also removes the ones that are gone, and `fail` stops the run. [[dbt-inc]] None of them fills in old rows: that takes a full refresh, or a run for the old dates. Removing a column made the run fail in our test.",
        "**Microbatch settings:** it needs dbt 1.9 or later. You must set `event_time`, `begin` and `batch_size` (hour, day, month or year). `lookback` is 1 batch by default. If a parent model has no `event_time`, every batch reads all of it. [[dbt-microbatch]]",
        "**On a very large Snowflake table without a load time.** First look up the newest `event_ts` in a query of its own: in dbt, `run_query` inside `{% if is_incremental() %}`. [[dbt-runquery]] Put that time minus 3 days into the filter as a fixed value, because Snowflake can't skip data with a filter that holds a subquery. [[sf-micro]] Then merge the rows on `event_id`, and limit the side that is already there: `incremental_predicates = [\"DBT_INTERNAL_DEST.event_date >= dateadd(day, -7, current_date)\"]`. The merge then reads only the last week of the table. Keep that window longer than the 3 days, or an old row is not found and its repeat is inserted.",
        "**Protect a huge table.** With `full_refresh: false` in the model's settings, dbt ignores the `--full-refresh` flag for that model.",
        "**On Spark** the strategies are append, merge, insert_overwrite and microbatch. There is no delete+insert.",
        "**Before you make a model incremental,** try a cheaper fix: filter earlier, or split one heavy step.",
        "**Merge or insert_overwrite?** Merge when single rows get corrected. insert_overwrite when whole days are loaded again. Then select the full day, or the rest of it is lost, and remove repeats yourself."
      ] },
    { id: "snapshots", group: "dbt", imp: "less", title: "Snapshots",
      why: "Creating snapshots is an exam topic. [[dbt-exam]] One published rubric grades how you handle history. None of the 46 postings names snapshots (our count), but one outside our count does. [[j-iem]]",
      what: "A snapshot keeps old values that the source system throws away.",
      more: [
        { title: "A snapshot in YAML",
          code: "snapshots:\n  - name: drivers_hist\n    relation: source('app', 'drivers')\n    config:\n      unique_key: driver_id\n      strategy: timestamp\n      updated_at: updated_at\n      hard_deletes: invalidate" },
        [
          "**Prefer timestamp** when the source has a reliable `updated_at`. It copes better with added and removed columns. Use check when there is no such column. [[dbt-snap]]",
          "**Run it between hourly and daily.** If you need it more often than that, dbt suggests looking for another way to capture changes. [[dbt-snap]]",
          "**Keep it plain.** Snapshot the source as it is when you can (our advice). If you have to clean it first, dbt's docs say to do that in an ephemeral or staging model and snapshot that. Keep business rules in later models: a wrong rule would stay in the history, because a snapshot cannot be rebuilt. [[dbt-snap]]",
          "**Join facts to it by date**, using the half-open rule in **Keeping history when a value changes**."
        ]
      ],
      breaks: [
        "**\"Snapshots record every change.\"** Only what is there when they run. [[dbt-snap]]",
        "**\"If it looks wrong, run a full refresh.\"** That flag is ignored, and dropping the table loses the history.",
        "**\"Put the business rules in the snapshot.\"** If a rule turns out wrong, you cannot redo the history."
      ],
      checks: [
        "**Snapshot:** A dbt job that saves the history of a table the source overwrites. [[dbt-snap]]",
        "**Timestamp strategy:** Spots changes with an `updated_at` column. [[dbt-snap]]",
        "**Check strategy:** Spots changes by comparing columns you list. [[dbt-snap]]",
        "`dbt_valid_from`, `dbt_valid_to`: When each version started and ended. The end is null for the current row by default. [[dbt-snap]]",
        "**Hard delete:** A row that disappears from the source. [[dbt-hard]]"
      ],
      next: [
        { q: "Why its own schema?",
          a: "It cannot be rebuilt, so dbt suggests separating it and limiting who can drop it. [[dbt-snap]]" },
        { q: "What if the source already keeps history?",
          a: "Then use that. It holds every change, not only the ones a daily run sees." }
      ],
      q: "What is a dbt snapshot for?",
      a: "A snapshot keeps history for a table that the source system overwrites. Say a driver moves from the Basic plan to the Plus plan. The app only shows Plus. If I want October revenue by the plan the driver had in October, I need the old value. Each time it runs, the snapshot compares the table with its last copy. When something changed, it closes the old row with an end date and adds a new row. That is a type 2 slowly changing dimension. Two limits matter. It only sees what is there when it runs, so a change that gets undone between runs is lost. And I cannot rebuild it, because the source no longer has the old values. So I start it early, run it on a schedule, and keep it in its own schema.",
      short: "A snapshot keeps history for a table the source overwrites, such as a driver's plan. Each run compares the table with its last copy, closes changed rows with an end date and adds new rows: a type 2 slowly changing dimension. It only sees what is there when it runs, and it cannot be rebuilt, so I start it early, run it on a schedule, and keep it in its own schema.",
      points: ["**Purpose.** Keeps history for a table the source overwrites, like a plan change from Basic to Plus.", "**How it works.** Each run compares with the last copy, closes changed rows and adds new ones.", "**Only at run time.** A change that is undone between runs is lost.", "**Cannot be rebuilt.** The source no longer has the old values, so start early and use its own schema."],
      basis: "know",
      s: "dbt-snap",
      deep: [
        "**A deleted row, by default:** with `hard_deletes: ignore`, driver D2 stays current forever. [[dbt-hard]] (tested)",
        "**With `invalidate`:** D2's row gets an end date (tested).",
        "**With `new_record`:** D2's row is closed, and a new row is added with `dbt_is_deleted` set to true (tested).",
        "**`--full-refresh` does nothing to snapshots.** The history is kept. [[dbt-snap]]",
        "**By default, the check strategy records the run time**, not the time of the change (tested). If you also set `updated_at`, it uses that column. [[dbt-snap]]",
        "**An `updated_at` that moves for no real reason** creates a new version with the same values (tested).",
        "**`dbt_valid_to_current`** (dbt 1.9 and later) puts a far-future date in place of null on current rows, which makes date joins simpler. [[dbt-snap]]",
        "**Two more columns that a snapshot adds:** `dbt_updated_at`, and `dbt_scd_id`, one key for each version.",
        "**Test `updated_at` before you trust it.** Take rows that you know changed, and see whether it moved. With the check strategy, list only the columns that matter, or every small edit makes a new version."
      ] },
    { id: "macros", group: "dbt", imp: "less", title: "Macros and Jinja",
      why: "Learn to read a macro. Nothing we found shows that interviews test writing clever ones, and none of the 46 postings names Jinja or macros (our count). The dbt exam guide lists a course on Jinja, macros and packages in its learning path [[dbt-exam]].",
      what: "Jinja writes the SQL before the database sees it. A macro saves you from writing the same SQL many times.",
      more: [
        { title: "A macro that builds one column per fee type (tested)",
          code: "{% macro fee_columns(fee_types) %}\n{%- for t in fee_types %}\n    sum(case when fee_type = '{{ t }}' then amount else 0 end) as {{ t }}_fees{{ \",\" if not loop.last }}\n{%- endfor %}\n{% endmacro %}" },
        "A model calls it with `{{ fee_columns(['energy', 'idle', 'session']) }}`. The compiled SQL has three `sum(case when...)` lines, with no comma after the last one (tested)."
      ],
      breaks: [
        "**\"The macro runs for each row.\"** It runs once, before the query.",
        "**\"I put our revenue rule in a macro so everyone shares it.\"** Put it in a model.",
        "**\"I would write a macro for that\"** when `dbt_utils` already has one.",
        "**`{% if amount > 10 %}` to test a column.** Jinja looks for a variable called `amount`, which does not exist, because no row has been read yet. Let the macro print the SQL: `case when amount > 10 then ... end`."
      ],
      checks: [
        "**Jinja:** The template language dbt runs over your SQL files. [[dbt-jinja]]",
        "**Macro:** A reusable piece of SQL, like a function. [[dbt-jinja]]",
        "Expression `{{ }}`: Prints something into the SQL. [[dbt-jinja]]",
        "Statement `{% %}`: Controls the flow, such as a loop or an `if`. [[dbt-jinja]]",
        "**Package:** A shared dbt project you install, such as `dbt_utils`. [[dbt-utils]]",
        "**Compiled SQL:** The plain SQL that is left after Jinja runs, saved in `target/compiled`. [[dbt-jinja]]"
      ],
      next: [
        { q: "How do you debug one?", a: "Read the compiled file, [[dbt-jinja]] then run that SQL by itself." },
        { q: "Where do macros live?", a: "In `.sql` files in the `macros` folder. [[dbt-jinja]]" }
      ],
      q: "What is a macro, and when would you write one?",
      a: "dbt runs a template language called Jinja over my SQL files. A macro is a piece of SQL I can reuse, like a function. I write one when the same SQL shows up in three or four models, for example a set of pivot columns or a unit conversion. Before I write it, I check whether a package like dbt_utils already has it. I also try to hold back, because each macro means the reader has to look in two places. Business rules stay in models, where people can see them and test them. The main thing to remember is timing. Jinja runs first and writes the query. Then the database runs the query. So a macro can loop over a list of column names, but it cannot look at the value in a row.",
      short: "A macro is a reusable piece of SQL, like a function, written in Jinja, the template language dbt runs over SQL files. I write one when the same SQL shows up in three or four models, after checking that a package like `dbt_utils` does not already have it. Business rules stay in models. Jinja runs before the database does, so a macro can loop over column names but cannot see a row's value.",
      points: ["**What it is.** A reusable piece of SQL, like a function, written in Jinja.", "**When to write one.** The same SQL in three or four models, such as pivot columns or a unit conversion.", "**Check packages first.** A package like `dbt_utils` may already have it.", "**Rules stay in models.** People can see and test them there; each macro means looking in two places.", "**Timing.** Jinja runs before the database, so it can loop over column names but not read a row's value."],
      basis: "know",
      s: "dbt-jinja dbt-utils",
      deep: [
        "**`run_query`** lets Jinja ask the database a question while it compiles, for example to get a list of fee types. Wrap it in `{% if execute %}`, as the docs do, so that it is skipped while dbt only reads the project. [[dbt-runquery]]",
        "**That guard does not protect your data.** `execute` is also true in `dbt compile` and `dbt docs generate`, so a delete inside it still runs. [[dbt-runquery]] In our test, `dbt compile` alone added a row. If a macro has to change data, check the command too: `{% if execute and flags.WHICH in ['run', 'build'] %}` (tested).",
        "**Lists pulled from data can change.** A new fee type adds a column, which can break a contract or a dashboard. A fixed list plus an `accepted_values` test fails loudly instead (our advice)."
      ] },
    { id: "quality", group: "dbt", imp: "more", title: "Data quality checks",
      why: "31 of 46 postings ask for data quality, validation or integrity work (our count). Eight of the ten published rubrics grade tests or data checks, and one gives 25% of its score to finding and measuring defects. In a dbt Labs survey of 363 data people, poor data quality was the most reported obstacle [[dbt-survey]].",
      what: "Check that the data arrived, that it is complete, and that the total is right. The last one matters most.",
      more: [
        "dbt tests, unit tests and contracts have their own topic. This one is about what to check, and what to do when a check fails.",
        { head: ["Check", "Example rule", "Tool", "Stop or warn"],
          rows: [
            [
              "Freshness",
              "Newest session loaded within 6 hours",
              "dbt freshness check [[dbt-fresh]]",
              "Warn, then error"
            ],
            ["Volume", "Rows within the normal range for that weekday", "A custom query", "Warn"],
            ["Uniqueness", "One row per `session_id`", "`unique`, `not_null` [[dbt-tests]]", "Stop"],
            ["Links", "Every `station_id` exists", "`relationships` [[dbt-tests]]", "Stop or warn"],
            ["Validity", "`kwh` between 0 and a sensible top value", "`accepted_range` [[dbt-utils]]", "Stop"],
            ["Agreement", "Mart total equals source total", "A singular test [[dbt-tests]]", "Stop"]
          ] },
        "The \"stop or warn\" column is our advice. Ask who gets hurt if it is wrong for a day.",
        { title: "Volume against the same weekday (tested)", code: [
            "select t.load_date, t.n, round(avg(h.n)) as usual,",
            "       round(1.0 * t.n / avg(h.n), 2) as ratio,",
            "       case when 1.0 * t.n / avg(h.n) < 0.5 then 'alert'",
            "            when 1.0 * t.n / avg(h.n) < 0.8 then 'warn' else 'ok' end as status",
            "from load_count t",
            "join load_count h",
            "  on h.load_date < t.load_date",
            " and h.load_date >= date(t.load_date, '-28 days')",
            " and strftime('%w', h.load_date) = strftime('%w', t.load_date)",
            "where t.load_date = '2026-11-10'",
            "group by t.load_date, t.n;"
          ].join("\n"), note: "Under half of the usual count is an alert, under 80% is a warning. 430 rows against 1,010 on the four Tuesdays before is 0.43, so an alert. Without the weekday filter, a quiet Saturday pulled the usual count down to 868." }
      ],
      breaks: [
        "**\"I check for nulls and duplicates.\"** That is the start. Name the total you compare with.",
        "**\"I fix it in the dashboard.\"** The next report has the same problem.",
        "**\"I delete the bad rows.\"** Count them, keep them, and say so.",
        "**\"I alert on everything.\"** Then nobody reads the alerts.",
        "**\"The task is green, so the data is there.\"** A run that loaded zero rows is green, too."
      ],
      checks: [
        "**Freshness:** How old the newest data is. [[dbt-fresh]]",
        "**Volume:** How many rows arrived, compared with a normal day.",
        "**Completeness:** Whether required fields and expected rows are present.",
        "**Validity:** Whether values are possible: in range, right format, known code.",
        "**Reconciliation:** Comparing your total with a trusted one.",
        "**Schema drift:** Columns that change name, type or meaning without warning.",
        "**Alert fatigue:** People ignoring alerts because too many are false."
      ],
      next: [
        { q: "What do you do with bad rows?",
          a: "Move them to a side table with a reason, count them, and show the count. Do not drop them silently." },
        { q: "Who fixes a problem in the source?",
          a: "The team that owns the source. You report it with examples and the size of the effect. To prevent the next one, agree with them in writing on what the table promises. The topic **Data contracts and schema changes**, one of the data engineering questions, shows how." },
        { q: "When do you tell the users?",
          a: "As soon as you know the number may be wrong, even before you know why." },
        { q: "You are adding a new data source. Which checks do you set up?", a: "Look at the data first: row counts, nulls, repeats, odd values. Ask the owner of the source three things: how late can data arrive, can old rows change, and are deletes real deletes? The answers also decide how you load it. Then add checks for freshness, the key, the links, value ranges, and one total that matches the source. Start with a few, and add one each time something breaks." },
        { q: "A number moved a lot. How do you tell a data problem from a real change?", a: "A real change has a shape: it shows in related numbers and makes sense by region or product. A data problem is sharp: one source, one hour, or exactly zero. Check freshness and row counts, then split the change by place, day and source. One station at zero since midnight is likely a feed. All stations down 10% on a snow day is likely real. Then find a second source that would also show it, such as payments." },
        { q: "Nobody reads the data alerts any more. What do you do?", a: "Take last month's alerts and count how many led to an action. For the rest, fix the cause, change the limit, or delete the check. Merge repeats, because one late source can set off ten alerts. Keep a short list that stops the pipeline, send the others once a day, and give each one an owner. Repeat this every month." },
        { q: "How would you set up monitoring and alerting for this pipeline?", a: "I watch four things, in this order. Did it run: a failed task sends a message to the team's channel, for example with Airflow's failure callback. Is the data fresh: this check has its own schedule, because a run can succeed and load nothing. Is the number of rows normal, compared with the same weekday of the last four weeks? Are the values valid? Each check has an owner, and each alert says what to look at first." },
        { q: "How did you use Great Expectations?", a: "One suite of expectations for each important table, run by a checkpoint after each load, with a Slack message on failure and Data Docs for the results. An expectation is one rule, such as a column that is never null. A checkpoint runs the suite and acts on the result. If you have not used it, say so, and say how you did the same job with dbt tests. [[greatexpectations-gx-overview]]" },
        { q: "A test fails at 3 AM. What should happen?", a: "Severity decides. An error stops the tables that depend on it, so bad data does not spread, and calls the owner. A warning waits for the morning." }
      ],
      q: "How do you make sure the data is right?",
      a: "I check five things. Is it fresh: did today's data arrive? Is it complete: is the row count close to normal, and are the key columns filled in? Is it unique: one row per key? Is it valid: are values possible, and do IDs match a real station? And does it agree: does my total match the source system or finance? The first four catch a broken pipeline. The last one catches wrong logic, which is worse, because nothing looks broken. I put checks close to the source, so a bad file stops before it reaches a dashboard. Checks on keys and money are errors, so nothing that depends on the bad table gets built. Softer checks send a warning to a named owner. When something does go wrong, I tell the users before they find it, fix the cause, and add a check so it cannot come back quietly.",
      short: "I check five things: fresh, complete, unique, valid, and whether my total agrees with the source or finance. The first four catch a broken pipeline, and the last catches wrong logic, which is worse because nothing looks broken. Checks sit close to the source; those on keys and money are errors, and softer ones warn a named owner. If something goes wrong, I tell users first, fix the cause, and add a check.",
      points: ["**Five checks.** Fresh, complete, unique, valid, and agreeing with the source or finance.", "**The total matters most.** Agreement with the source catches wrong logic, which is worse because nothing looks broken.", "**Close to the source.** A bad file stops before it reaches a dashboard.", "**Error or warn.** Keys and money are errors; softer checks warn a named owner.", "**When it breaks.** Tell users before they find it, fix the cause, and add a check."],
      basis: "know",
      s: "dbt-fresh dbt-tests dbt-severity delta-delta-constraints",
      deep: [
        "**False alarms add up.** With 200 independent checks that each fire wrongly 1% of the time, expect 2 false alarms a day, and an 87% chance of at least one (worked out: 1 - 0.99^200 = 0.866). This is why most checks should warn, and few should page someone.",
        "**Compare like with like.** Compare Monday with past Mondays. A fixed limit such as \"at least 1,000 rows\" fires every holiday.",
        "**dbt freshness settings:** `warn_after` and `error_after`, each with a `count` and a `period` of minute, hour or day. If you set neither, dbt does not check that table. [[dbt-fresh]]",
        "**Two commands for it.** The docs now recommend `dbt freshness`, which covers sources and models, and call `dbt source freshness` legacy. [[dbt-fresh]] dbt 1.12.8, the newest dbt Core v1 release as of December 2026, has only the older one (tested).",
        "**Snowflake** has built-in data metric functions that run on a schedule. An expectation turns the result into pass or fail. [[sf-dmf]]",
        "**Databricks** pipeline expectations can keep the bad row and count it (the default), drop it, or fail the update. [[dbx-expect]]",
        "**AI-written SQL needs the same checks.** In the dbt Labs survey, 72% said they prioritize AI-assisted coding, and 24% said the same for AI-assisted pipeline work such as testing. [[dbt-survey]]",
        "**Rules inside the table.** A Delta table can have NOT NULL and CHECK constraints, such as `ALTER TABLE sales ADD CONSTRAINT amount_nonneg CHECK (amount >= 0)`. A write that breaks one fails, and adding one checks the old rows first. In a Databricks pipeline, the three choices for a bad row are written `EXPECT`, `ON VIOLATION DROP ROW` and `ON VIOLATION FAIL UPDATE`.",
        "**Lineage** shows which tables and dashboards a bad table feeds, so you know whom to tell. OpenLineage is an open standard for it, and Airflow, Spark and dbt can send it.",
        "**What dbt compares for freshness:** the newest value of `loaded_at_field`. Without that setting, it uses the warehouse's own metadata where it can."
      ] },
    { id: "code", group: "dbt", imp: "more", title: "Light Python, Git and scheduling",
      why: "Python is in 17 of 21 analytics engineer postings and 12 of 25 BI ones, and Git in 41% of all (our count). For BI titles, treat it as Less important unless the posting names it. Candidates report short Python tasks at DoorDash, Alma, Coinbase and Datadog [[c-doordash c-alma c-coinbase c-datadog]].",
      what: "Python here means loops, dictionaries and messy rows, not puzzles. Git and scheduling questions ask one thing: how do you change something without breaking it?",
      more: [
        { title: "Four patterns that cover most small Python tasks (tested)",
          code: "rows = [\n    {\"id\": 101, \"driver\": \"D1\", \"station\": \"S1\", \"kwh\": 20},\n    {\"id\": 102, \"driver\": \"D2\", \"station\": \"S1\", \"kwh\": 30},\n    {\"id\": 103, \"driver\": \"D1\", \"station\": \"S2\", \"kwh\": 10},\n    {\"id\": 104, \"driver\": \"D3\", \"station\": \"S2\", \"kwh\": 25},\n    {\"id\": 105, \"driver\": \"D2\", \"station\": \"S1\", \"kwh\": 10},\n    {\"id\": 106, \"driver\": \"D1\", \"station\": \"S3\", \"kwh\": 15},\n]\ncity = {\"S1\": \"Ashburn\", \"S2\": \"Reston\"}\n\n# 1. Total per key\ntotals = {}\nfor r in rows:\n    totals[r[\"station\"]] = totals.get(r[\"station\"], 0) + r[\"kwh\"]\n\n# 2. Latest row per key (rows are in date order)\nlatest = {}\nfor r in rows:\n    latest[r[\"driver\"]] = r[\"id\"]      # a later row replaces an earlier one\n\n# 3. Join: look up each key, and keep the rows with no match\nby_city = {}\nfor r in rows:\n    name = city.get(r[\"station\"], \"unknown\")\n    by_city.setdefault(name, []).append(r[\"id\"])\n\n# 4. Top 2, with ties settled by name\ntop = sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))[:2]",
          note: "Results: totals are S1 60, S2 35, S3 15. The latest sessions are D1 106, D2 105 and D3 104. Session 106 lands under \"unknown\", because S3 is missing from the lookup. The top two are S1 and S2." },
        { title: "The same ideas in SQL",
          head: ["Python", "SQL"],
          rows: [
            ["Dictionary of totals", "`GROUP BY` with `SUM`"],
            ["A later row replaces an earlier one", "`ROW_NUMBER()` and keep 1"],
            ["`city.get(key, \"unknown\")`", "`LEFT JOIN` with `COALESCE`"],
            ["A set of IDs already seen", "Removing repeats by key"]
          ] },
        { title: "Find the two faults (tested)",
          code: "def average_kwh(rows):\n    total = 0\n    for r in rows:\n        total += r[\"kwh\"]\n        return total / len(rows)" },
        "For the six sessions this returns 3.33, and the right answer is 18.33. The `return` sits inside the loop, so the function stops after the first row. Move it out by one level. The second fault: with an empty list, it returns nothing now, and after the first fix it divides by zero. Decide what \"no sessions\" should give. Say the input you tried, what came back, and what you expected.",
        "**At Amazon** a BI engineer may get \"a basic coding/scripting question\", in any language [[amazon-bie]]. Its prep video says that this can mean finding errors in code, or writing pseudo-code for a case [[amazon-bie-video]]."
      ],
      breaks: [
        "**Reaching for pandas before asking.** One manager watched 29 people get stuck that way [[i-trustwill]] (on a coach's blog).",
        "**\"I push to main.\"** Show that someone reviews your work, and that checks run first.",
        "**\"I never needed to undo a change.\"** Say how you would do it.",
        "**Silence about empty cells.** Ask what an empty value means before you turn it into zero."
      ],
      checks: [
        "**Dictionary:** Pairs of key and value. Good for totals and lookups.",
        "**Set:** A group with no repeats. Good for \"have I seen this before?\"",
        "**Branch:** Your own copy of the code, where you make one change.",
        "**Pull request (PR):** A request to add your change, where teammates review it.",
        "**CI:** Checks that run by themselves on every pull request.",
        "**DAG:** A list of tasks and the order they run in.",
        "**Backfill:** Running a job again for past dates.",
        "**Idempotent:** Safe to run twice: the result is the same as running it once."
      ],
      next: [
        { q: "What if the file is too big for memory?",
          a: "Read one row at a time with `csv.DictReader` and keep only the totals." },
        { q: "When would you use pandas?",
          a: "When the data fits in memory and I am exploring. In an interview, ask first. If they say plain Python, use a loop." },
        { q: "What do you do about a merge conflict?",
          a: "Read both versions, ask the other author if it is not clear, keep what both of us meant, and run the tests again." },
        { q: "What goes in a good pull request?", a: "One change, the reason for it, how I checked it, and what will look different for the people who use it. For a data model, that is the row count and one total, before and after. I keep it small enough to read in ten minutes, and I say what the reviewer should look at most." }
      ],
      q: "How does a change get from your laptop to production?",
      a: "I make a branch for one change. I edit the model, add or update a test, and run it on my own copy of the data. Then I open a pull request that says what changed, why, and how I checked it, with the old and new totals side by side. A check runs by itself. It builds the changed models, and everything that depends on them, in a separate place and runs the tests. A teammate reads it. If both are happy I merge, and the next scheduled run uses the new code. I stay around for that first run. If something breaks, I undo the change first and look for the cause second. And if a published number is going to move, I tell the people who use it before it goes live, not after.",
      short: "I make a branch for one change, update the model and its test, and run it on my own copy of the data. The pull request says what changed, why, and how I checked it, with old and new totals. An automatic check builds and tests the changed models and everything downstream, and a teammate reviews. If both are happy, I merge and watch the first run, and if it breaks, I undo it first.",
      points: ["**One branch, one change.** Edit the model and its test, and run it on my own copy of the data.", "**Pull request.** Say what changed, why, and how I checked it, with old and new totals side by side.", "**Automatic check and review.** Changed models and everything downstream are built and tested; a teammate reads it.", "**Merge and watch.** Stay for the first scheduled run; if it breaks, undo first, find the cause second.", "**Warn users.** If a published number will move, tell its users before it goes live."],
      basis: "know",
      s: "dbt-ci git-revert",
      deep: [
        "**Why a dictionary is fast.** Finding a key takes about the same time however many keys there are. [[py-faq]] Searching a list means looking at items one by one.",
        "**Everything in a CSV is text.** `csv.DictReader` gives each row as a dictionary of text by default. [[py-csv]] An empty cell is `''`, and `float('')` raises an error, so decide what an empty cell means before you add it up (tested).",
        "**What dbt's CI job does.** It builds only the models you changed and those that depend on them, in a temporary schema named for the pull request, and posts the result on it. [[dbt-ci]]",
        "**Undo safely.** `git revert` adds a new commit that reverses an old one, so the history stays complete. [[git-revert]]",
        "**Airflow's own advice** is that a task should give the same result on every re-run. Replace `INSERT` with an upsert, which updates a row if it already exists. Read one fixed date slice, never \"the latest data\". [[af-best]]",
        "**Missed runs.** In Airflow 3, missed dates are not filled in by default when you switch a DAG on. [[af-up3]] You turn that on, or run a backfill. [[af-dag]] In Airflow 2 they were filled in, unless you set `catchup=False`. [[af-dag2]] Set `catchup` yourself, and say which version you have used.",
        "**Four checks for any change.** Where does the logic belong: which layer, which file, which step? What does a second run do? Rows must not double. What does the test check: the keys, the logic or the amount? And how would you undo it?"
      ] }
  ]);
})();
