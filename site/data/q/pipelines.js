// Quiz questions, primary topic Pipelines and data quality. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pipe-01",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A daily Airflow task runs the SQL below for its run date. The first attempt inserted the rows, then failed on a later statement. The retry succeeded. The 2026-12-14 data in `sales_daily` now has twice the expected rows. What is the best fix?",
    "x": "-- :run_date comes from the run's data_interval_start\nINSERT INTO sales_daily\nSELECT * FROM raw_sales\nWHERE sale_date = :run_date;\n-- next statement failed on attempt 1",
    "o": [
      "Set `retries=0` so a failed attempt never runs twice",
      "Set `depends_on_past=True` so the retry waits for the previous run",
      "Delete and reinsert the run's partition in one transaction, or upsert on a key",
      "Add `SELECT DISTINCT` to every query that reads `sales_daily`"
    ],
    "a": [
      2
    ],
    "e": "Airflow's best-practices page says a task should behave like a database transaction and should not use INSERT during a re-run, because a retry repeats the work. Make the write idempotent: replace the partition for the run's interval, or upsert on a key. Then running the task once or five times leaves the same table.",
    "w": [
      "Retries are useful, and a manual rerun or clear would still insert the rows twice.",
      "`depends_on_past` checks the previous run's task instance, not whether this run already wrote rows.",
      "",
      "This hides duplicates in some queries and leaves the table wrong for every other reader."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "from": [
      "data-ai-prep:pipe-01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "pipe-02",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A task loads yesterday's orders by calling `datetime.now()` inside the task and subtracting one day. You backfill the runs for 2026-11-01 to 2026-11-07. Every backfilled run loads the same day: yesterday relative to today. What change fixes this?",
    "o": [
      "Derive the day from the run's `data_interval_start`, not the current clock",
      "Run the backfill with `--run-backwards` so older dates load first",
      "Set `catchup=True` so the scheduler creates the past runs instead",
      "Move the `datetime.now()` call to the top level of the DAG file"
    ],
    "a": [
      0
    ],
    "e": "Airflow's best-practices page says `now()` should never be used inside a task for critical computation. Read and write by the run's partition, using `data_interval_start` as the key. A run's interval is fixed when the run is created, so a rerun or backfill for 2026-11-03 always processes 2026-11-03.",
    "w": [
      "",
      "This changes the order of the runs; each run still reads the wall clock and loads the same day.",
      "Scheduler-created past runs have the same bug, because the task still ignores the run's dates.",
      "Top-level code runs when the file is parsed, still reads the current clock, and slows DAG parsing."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "from": [
      "data-ai-prep:pipe-02"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-03",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "After an upgrade to Airflow 3, a DAG with `schedule='@daily'` and no explicit timetable loads zero rows every day. The task selects rows where `ts >= data_interval_start AND ts < data_interval_end`. In Airflow 2 the same code loaded the previous day. What explains it?",
    "o": [
      "Airflow 3 removed `data_interval_start` from the task context",
      "`catchup` now defaults to False, so each interval is skipped",
      "The run now starts before midnight, so the day is not complete yet",
      "A cron string now resolves to `CronTriggerTimetable`, whose data interval is zero width"
    ],
    "a": [
      3
    ],
    "e": "In Airflow 3, `[scheduler] create_cron_data_intervals` is False (as of December 2026), so a bare cron string resolves to `CronTriggerTimetable`. Its data interval start and end both equal the trigger time, so a half-open range on them is empty. Use `CronDataIntervalTimetable` for the old behavior (the interval is the previous window, and the run starts after it closes), or give `CronTriggerTimetable` an `interval`.",
    "w": [
      "The interval fields still exist; keys such as `execution_date` were removed.",
      "`catchup` decides whether missed past runs are created; it does not change the interval of a run that exists.",
      "The trigger timetable runs at the cron tick, which is midnight for `@daily`, not before it.",
      ""
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timetable.html",
    "from": [
      "data-ai-prep:pipe-03"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-04",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "On Airflow 3, you deploy a new daily DAG with a `start_date` of 2026-01-01. It is now 2026-12-16. You expected runs for every past day, but the scheduler created only the most recent one. The DAG does not set `catchup`. What happened, and how do you load the history?",
    "o": [
      "`start_date` must be in the future, so Airflow ignored it",
      "Airflow 3 made `catchup` default to False; create a backfill for the date range",
      "`depends_on_past` blocks every run until the first one succeeds",
      "The scheduler only creates runs scheduled after the file was first parsed"
    ],
    "a": [
      1
    ],
    "e": "The Airflow 3 upgrade guide says `catchup_by_default` is now False (still so in Airflow 3.4.1, December 2026). With catchup off, missed scheduled times between `start_date` and now are not created. To fill history in a controlled way, run `airflow backfill create --dag-id ... --from-date ... --to-date ...`, or set `catchup=True` on the DAG.",
    "w": [
      "A past `start_date` is normal; it is the earliest date the schedule can produce runs for.",
      "",
      "`depends_on_past` orders task instances across runs; it does not stop runs from being created.",
      "With `catchup=True` the scheduler does create past runs, so parse time is not the limit."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html",
    "from": [
      "data-ai-prep:pipe-04"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-05",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "Forty file sensors in the default `poke` mode wait up to 6 hours for vendor files, checking every 10 minutes. Tasks from other DAGs sit queued because no worker slots are free. Which two changes free the slots? (Select two.)",
    "o": [
      "Use the sensor's deferrable mode and run a triggerer process",
      "Raise `retries` on each sensor from 1 to 3",
      "Set `mode='reschedule'` so the sensor holds a slot only while checking",
      "Lower `poke_interval` to 30 seconds so files are found sooner"
    ],
    "a": [
      0,
      2
    ],
    "e": "In `poke` mode a sensor holds a worker slot for its whole runtime, even between checks. In `reschedule` mode it holds a slot only while checking and sleeps between checks. A deferrable sensor hands the wait to the triggerer and needs a running triggerer process. The docs suggest poke for checks every second and reschedule for checks every minute or longer.",
    "w": [
      "",
      "Retries apply after a failure; they do not change slot use while waiting.",
      "",
      "Checking more often in poke mode still holds every slot for the full wait."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/sensors.html",
    "from": [
      "data-ai-prep:pipe-05"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-06",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A branch task returns either `load_full` or `load_delta`. Both feed `publish`. On every run one branch is skipped, and `publish` is skipped too, even though the chosen branch succeeded. `publish` uses the default trigger rule. Which trigger rule should `publish` use?",
    "o": [
      "`all_success`",
      "`all_done`",
      "`one_failed`",
      "`none_failed_min_one_success`"
    ],
    "a": [
      3
    ],
    "e": "Skipped tasks cascade through the `all_success` and `all_failed` rules, so a join after a branch with the default rule is skipped. `none_failed_min_one_success` runs when no upstream task failed and at least one succeeded, which matches a branch. The Airflow docs say you almost never want `all_success` or `all_failed` downstream of a branch.",
    "w": [
      "This is the default that causes the problem; the skipped branch makes the join skip too.",
      "`all_done` also runs when the chosen branch failed, so `publish` could release bad data.",
      "`one_failed` runs only when an upstream task failed, the opposite of the goal.",
      ""
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
    "from": [
      "data-ai-prep:pipe-06"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-07",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A `@task` returns a 2 GB pandas DataFrame so the next task can use it. Runs became slow and the Airflow metadata database grew quickly. What is the recommended design?",
    "o": [
      "Grow the metadata database and keep returning the DataFrame",
      "Write the data to object storage and pass only its path through XCom",
      "Turn the two tasks into one sensor so no data moves",
      "Save the DataFrame to a local file and pass the file name"
    ],
    "a": [
      1
    ],
    "e": "XComs are designed for small amounts of data, not large values such as dataframes. The default backend stores them in the Airflow metadata database, and a `@task` return value is pushed automatically under the key `return_value`. Write large data to object storage and pass the location, or configure a custom XCom backend.",
    "w": [
      "The docs say not to pass large values through XCom; a bigger database only delays the problem.",
      "",
      "A sensor waits for a condition; it is not a way to combine processing steps.",
      "Tasks may run on different machines, so the next task may not see the local file."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/xcoms.html",
    "from": [
      "data-ai-prep:pipe-07"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-08",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "You run `airflow backfill create` for a daily DAG over all of 2025. The source database team reports overload: many runs ran at once, and each queried the source. What is the most direct control for the next backfill?",
    "o": [
      "Pass a low `--max-active-runs` to the backfill",
      "Pass `--run-backwards` so the recent days load first",
      "Set `catchup=True` and let the scheduler create the runs",
      "Pass `--reprocess-behavior completed`"
    ],
    "a": [
      0
    ],
    "e": "A backfill has its own `max_active_runs`, applied independently of the DAG's `max_active_runs`. The Airflow docs call it the primary lever for how much scheduling capacity a backfill uses. Set it low, for example 2, so only 2 days query the source at a time.",
    "w": [
      "",
      "This changes the order of the runs, not how many run at once.",
      "Catchup creates the same past runs and gives no backfill-level concurrency limit.",
      "This reruns all days, including completed ones, which adds load."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html",
    "from": [
      "data-ai-prep:pipe-08"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-09",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A DAG used `sla=timedelta(minutes=30)` in Airflow 2. After an upgrade to Airflow 3.1, the team wants a Slack message if a run has not finished 30 minutes after it was queued. What should they use?",
    "o": [
      "The task `sla` parameter with an `sla_miss_callback`",
      "`execution_timeout=timedelta(minutes=30)` on every task",
      "A Deadline Alert on `DAGRUN_QUEUED_AT` with a 30 minute interval and a callback",
      "An `on_failure_callback` on the DAG"
    ],
    "a": [
      2
    ],
    "e": "The SLA feature was removed in Airflow 3.0. Airflow 3.1 added Deadline Alerts: a reference point such as `DAGRUN_QUEUED_AT`, an interval, and a callback that runs when the deadline passes. The docs mark Deadline Alerts as experimental, still in 3.4.1 (as of December 2026).",
    "w": [
      "SLAs were removed in Airflow 3.0, so this parameter no longer works.",
      "This times out a single task execution; it does not watch the run as a whole, and it stops the work.",
      "",
      "A slow run that is still running has not failed, so this callback does not fire."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/howto/deadline-alerts.html",
    "from": [
      "data-ai-prep:pipe-09"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-10",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A dbt incremental model has no `unique_key` and the filter below. Mobile events can arrive up to 2 days late, and late events are missing from the table. Which change loads late events without creating duplicates?",
    "x": "{% if is_incremental() %}\nwhere event_time > (select max(event_time) from {{ this }})\n{% endif %}",
    "o": [
      "Change `>` to `>=` and keep the model append-only",
      "Reprocess a 3 day lookback window and set `unique_key='event_id'`",
      "Reprocess a 3 day lookback window and keep the model append-only",
      "Run `dbt run --full-refresh` on this model every day"
    ],
    "a": [
      1
    ],
    "e": "The filter takes only rows newer than the newest row already loaded, so a late row with an older `event_time` is never selected. A lookback window selects recent days again, and `unique_key` makes dbt update a row whose key already exists instead of appending it. Without `unique_key`, most adapters append, so reprocessed rows become duplicates.",
    "w": [
      "`>=` only adds rows that share the latest timestamp; rows 2 days late are still older than the max.",
      "",
      "Append-only inserts every reprocessed row again, so the lookback creates duplicates.",
      "A full refresh drops and rebuilds the table every day, which works but throws away the point of an incremental model."
    ],
    "s": "https://docs.getdbt.com/docs/build/incremental-models",
    "from": [
      "data-ai-prep:pipe-10"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-11",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A dbt `unique` test on `orders.order_id` must warn when there are 1 to 100 duplicates and error above 100. Which test config does that?",
    "o": [
      "`severity: warn` with `error_if: '>100'`",
      "`severity: error` with no conditions",
      "`severity: error` with `warn_if: '>100'`",
      "`severity: error` with `error_if: '>100'`"
    ],
    "a": [
      3
    ],
    "e": "With `severity: error`, dbt checks `error_if` first, then `warn_if`, and both default to `!=0`. So `error_if: '>100'` errors above 100 and falls through to the default `warn_if` for 1 to 100. With `severity: warn`, dbt skips `error_if` entirely, so the test can only warn.",
    "w": [
      "With `severity: warn`, dbt ignores `error_if`, so the test never errors.",
      "`error_if` defaults to `!=0`, so a single duplicate is an error.",
      "`error_if` still defaults to `!=0`, so 1 to 100 duplicates error instead of warn.",
      ""
    ],
    "s": "https://docs.getdbt.com/reference/resource-configs/severity",
    "from": [
      "data-ai-prep:pipe-11"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-12",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An upstream extract silently returned nothing. The dbt model `fct_orders` built with zero rows, and its `unique` and `not_null` tests on `order_id` passed. Why did the tests pass, and what would have caught it?",
    "o": [
      "An empty table has no failing rows, so tests pass; add a row count test",
      "dbt skips tests on empty tables; set `store_failures: true` to force them",
      "The tests ran before the model was built; run `dbt test` after `dbt run`",
      "Generic tests check the newest batch; rewrite them as singular tests"
    ],
    "a": [
      0
    ],
    "e": "A dbt data test is a select that returns failing records, and it passes when it returns zero rows. `unique` and `not_null` find no violating rows in an empty table, so they pass. Add a volume check, for example a singular test whose SQL returns a row when the row count is below a threshold.",
    "w": [
      "",
      "dbt ran the tests; `store_failures` only saves failing rows to a table and does not change the result.",
      "Order is not the cause: after the build, a test on an empty table still finds no failing rows.",
      "Generic tests query the whole model; a singular test helps only if its SQL checks volume."
    ],
    "s": "https://docs.getdbt.com/docs/build/data-tests",
    "from": [
      "data-ai-prep:pipe-12"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "pipe-13",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A dbt source has the freshness config below. At 15:00 UTC, the newest `_etl_loaded_at` in `raw.orders` is 06:00 UTC the same day. What does the freshness check report for `orders`?",
    "x": "sources:\n  - name: shop\n    config:\n      freshness:\n        warn_after: {count: 6, period: hour}\n        error_after: {count: 12, period: hour}\n      loaded_at_field: _etl_loaded_at\n    tables:\n      - name: orders",
    "o": [
      "Pass, because rows were loaded today",
      "Error, because passing `warn_after` raises an error",
      "Warn, because the newest data is 9 hours old",
      "Error, because `error_after` counts from midnight"
    ],
    "a": [
      2
    ],
    "e": "dbt selects `max(loaded_at_field)` and the current time, then compares the age of the newest data with the thresholds. `warn_after` is how old the newest data can be before a warning, and `error_after` is the limit before an error. Data 9 hours old is past 6 hours and under 12, so the result is a warning.",
    "w": [
      "Freshness measures the age of the newest loaded row, not whether a load happened on the same day.",
      "Passing `warn_after` gives a warning; only `error_after` gives an error.",
      "",
      "Age is measured from the newest `_etl_loaded_at` value, not from midnight."
    ],
    "s": "https://docs.getdbt.com/reference/resource-configs/freshness",
    "from": [
      "data-ai-prep:pipe-13"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "pipe-14",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "In a Databricks Lakeflow pipeline, rows with a null `customer_id` must not reach `silver_orders`, the rest of each batch must still load, and the team wants a count of removed rows. Which expectation fits?",
    "o": [
      "`CONSTRAINT valid_customer EXPECT (customer_id IS NOT NULL)`",
      "`CONSTRAINT valid_customer EXPECT (customer_id IS NOT NULL) ON VIOLATION DROP ROW`",
      "`CONSTRAINT valid_customer EXPECT (customer_id IS NOT NULL) ON VIOLATION FAIL UPDATE`",
      "No expectation; filter the nulls in a downstream view"
    ],
    "a": [
      1
    ],
    "e": "Pipeline expectations have three actions. Plain `EXPECT` (warn, the default) writes invalid rows to the target and records metrics. `ON VIOLATION DROP ROW` (`@dp.expect_or_drop`) drops invalid rows before writing and logs the dropped count. `ON VIOLATION FAIL UPDATE` (`@dp.expect_or_fail`) stops the update and rolls back the transaction.",
    "w": [
      "The default warn action still writes the invalid rows to the table.",
      "",
      "Fail stops the whole update, so the valid rows in the batch do not load either.",
      "The null rows would still reach `silver_orders`, and no dropped count is recorded."
    ],
    "s": "https://docs.databricks.com/aws/en/ldp/expectations",
    "from": [
      "data-ai-prep:pipe-14"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pipe-15",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "data-ai"
    ],
    "q": "A Delta table already holds some rows with `amount < 0`. A teammate runs the statement below to block negative amounts from now on. What happens?",
    "x": "ALTER TABLE sales ADD CONSTRAINT amount_nonneg CHECK (amount >= 0);",
    "o": [
      "The constraint is added and applies only to new writes",
      "The constraint is added and the negative rows are deleted",
      "The constraint is added but stays inactive until the next OPTIMIZE",
      "The statement fails, because Delta checks existing rows before adding it"
    ],
    "a": [
      3
    ],
    "e": "When you add a CHECK constraint, Delta verifies that all existing rows satisfy it before adding it. Fix or remove the bad rows first, then add the constraint. After that, a write with a violating row raises an `InvariantViolationException` and the new data is not added. Adding a constraint also upgrades the table writer protocol version.",
    "w": [
      "Delta checks existing rows too, so the old negative rows block the statement.",
      "Delta does not delete data to satisfy a constraint.",
      "The check happens when the constraint is added, not at OPTIMIZE.",
      ""
    ],
    "s": "https://docs.delta.io/delta-constraints/",
    "from": [
      "data-ai-prep:pipe-15"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "ae-pipe-01",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The nightly load failed halfway, then ran again. This morning some sessions are counted twice. What is the lasting fix?",
    "o": [
      "Delete the repeated rows by hand each time",
      "Make the load replace that day's rows instead of adding to them",
      "Turn off automatic retries, so that a failed load can never run a second time",
      "Add `DISTINCT` to the dashboard"
    ],
    "a": [
      1
    ],
    "e": "A job that gives the same result however often it runs is called idempotent. Delete the day and load it again in one step, or merge on a unique key. Test it by running the job twice on purpose and comparing the totals.",
    "w": [
      "It works once, and only if someone notices.",
      "",
      "Then a short network fault costs you a whole night of data.",
      "The table stays wrong, and the next report has the same problem."
    ],
    "s": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    "from": [
      "bi-ae:ae-pipe-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-pipe-02",
    "t": "pipelines",
    "topics": [
      "pipelines"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You have 200 data checks that run once a day. Each one gives a false alarm 1% of the time. What should you expect every day?",
    "o": [
      "Almost no false alarms, because 1% is small",
      "One false alarm every 100 days",
      "About two false alarms",
      "Twenty false alarms"
    ],
    "a": [
      2
    ],
    "e": "200 x 1% = 2 a day, and the chance of at least one is about 87%. People soon stop reading them. Let most checks only warn. Let the few that matter stop everything that depends on them, and give each one an owner.",
    "w": [
      "With 200 chances a day, small numbers add up.",
      "That is one check. You have 200.",
      "",
      "That would be a rate of 10%."
    ],
    "s": "https://docs.getdbt.com/reference/resource-configs/severity",
    "from": [
      "bi-ae:ae-pipe-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);
