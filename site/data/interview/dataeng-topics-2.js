// Data engineer interviews, part 4: pipelines that can run twice. The idempotent daily load, change data capture,
// Airflow, a task that fails now and then, data quality monitoring, data contracts, and Temporal.
// Airflow facts are from the Airflow 3.4.1 and Task SDK 1.4.1 pages. SQL examples were run in SQLite on made-up data.
(function () {
  var G = window.INTERVIEW.dataeng;
  G.topics = (G.topics || []).concat([
    { id: "daily", group: "pipes", imp: "more", title: "An idempotent daily load, backfills and late data",
      why: "Asked directly in a 2026 Amazon ETL round (DE-050), in Amazon's open ETL question (DE-019), with a missing source file and providers changing their schema at Uber (DE-024), a billion row backfill with no downtime at DoorDash L6 (DE-046), and late data in Google's ad click round (DE-070). Meta's events to dashboards prompt (DE-065) needs the same load, though no follow-ups were shown. [[b_lc_amzn]] [[b_dd_amzn]] [[b_dd_uber]] [[b_dd_dash]] [[b_gd_google]] [[b_ph_meta]]",
      what: "Each run loads one period, named by its data interval, not by the clock. It replaces that period completely in one transaction, so a rerun or a backfill gives the same rows. A lookback reloads recent days to catch late data.",
      q: "How do you make a daily load idempotent, and how would you backfill a month?",
      a: "Each run is responsible for one day, the day in its data interval, not today's date from the clock. The task reads only that day's raw data, dedupes it by a business key, keeping the latest version, and then replaces that day in the target: delete the day and insert it again in one transaction, or overwrite the partition. Because the output depends only on that day's input, a second run gives the same rows. In my test, running the load twice left 2 rows and 50 dollars, while a plain insert run twice left 6 rows and 160. For late data, each run also reloads the days before it, as far back as late rows really arrive, which I measure from the data. A backfill is then the same task for each day in a range. In Airflow 3, I would create a backfill for the date range with a limit on how many runs go at once, so the warehouse and the source are not flooded. Afterwards I compare daily totals with the source.",
      short: "Each run owns one day, from its data interval, not the clock. It reads only that day's raw data, dedupes by business key, and replaces that day in one transaction, by delete and insert or a partition overwrite, so a rerun gives the same rows. Each run also reloads earlier days, as far back as late rows arrive. A backfill is the same task for each day, with a limit on runs at once.",
      points: ["**One day per run.** The run's data interval names the day, never today's clock.", "**Replace, never append.** Delete and insert the day in one transaction, or overwrite its partition.", "**Dedupe first.** Keep the latest version of each business key from that day's raw data.", "**Lookback.** Reload earlier days as far back as late rows really arrive.", "**Backfill with limits.** Run the same task per day, capping how many run at once, then compare daily totals with the source."],
      basis: "know",
      more: [
        { title: "Replace one day, run twice (tested)", code: "begin;\ndelete from fct_orders where order_date = '2026-11-10';\ninsert into fct_orders\nselect order_id, order_date, amount from (\n  select *, row_number() over (partition by order_id order by loaded_at desc) as rn\n  from raw_orders where order_date = '2026-11-10'\n) where rn = 1;\ncommit;", note: "Order 2 was in the raw table twice. After two runs: 2 rows and $50. A plain INSERT of the raw rows, run twice: 6 rows and $160." },
        { title: "Ways to write a period exactly once", head: ["Way", "How", "Where"], rows: [
          ["Delete and insert", "Delete the period, insert it, in one transaction", "Any SQL warehouse"],
          ["Partition overwrite", "Replace whole partitions", "Spark and Databricks tables"],
          ["Merge on a key", "Update the matches, insert the rest", "Snowflake, Databricks"],
          ["A dbt strategy", "`delete+insert`, `insert_overwrite` or `merge`", "dbt, depending on the adapter"]
        ] },
        "Airflow's best practices say the same: a rerun must not make duplicates, so use UPSERT instead of INSERT, read the partition named by `data_interval_start`, and never use the current time for the task's logic. [[af_best]]",
        "**Backfill in Airflow 3**: `airflow backfill create --dag-id orders_daily --from-date 2026-10-01 --to-date 2026-10-31`, or Trigger and then Backfill in the UI. A backfill can rerun none, only failed, or all completed runs, and it has its own limit on active runs. [[af_backfill]]"
      ],
      breaks: [
        "Using today's date in the query, so a rerun for last Tuesday loads today.",
        "Appending with INSERT, so every retry adds a copy.",
        "Deleting in one transaction and inserting in another, so a failure in between leaves the day empty.",
        "A backfill of 365 days all at once, which floods the warehouse and the source."
      ],
      checks: [
        "**Idempotent**: running it again gives the same result.",
        "**Data interval**: the period a run is responsible for, from its start to its end.",
        "**Lookback window**: how many earlier days each run reloads for late rows.",
        "**Backfill**: running the pipeline for past periods."
      ],
      next: [
        { q: "A source file is missing today. What happens?", a: "The run waits for it with a sensor and a timeout, then fails loudly instead of loading an empty day. Downstream tables keep yesterday's data, and the freshness check tells users." },
        { q: "The provider changed the file's columns. Now what?", a: "Land the file as it is in the raw layer, and let the cleaning step fail on the changed shape instead of loading wrong data. The topic Data contracts and schema changes has the rules." },
        { q: "Add a column to a billion row table and backfill it with no downtime?", a: "Add the column as nullable, so current readers and writers keep working. Fill it in batches by date partition, each batch idempotent, and watch the load. Switch readers to it after a check shows no nulls left." },
        { q: "How late can data be before you stop reloading?", a: "Measure the share of rows that arrive one, two or three days late. Pick a lookback that covers almost all of them, and catch the rare later rows with a weekly repair run." }
      ],
      s: "af_best af_backfill b_lc_amzn b_dd_amzn b_dd_uber b_dd_dash b_gd_google b_ph_meta",
      terms: ["pipe-idempotency", "airflow-data-interval", "airflow-backfill", "late-arriving-fact"],
      see: "design#t-idempotency design#t-pipeline" },

    { id: "cdc", group: "pipes", imp: "more", title: "Incremental loads and change data capture",
      why: "A 2026 Amazon ETL round asked how change data capture works, right after idempotency (DE-048, DE-050). Databricks L6 asked to sync two always changing hotel inventory databases into one view (DE-035). [[b_lc_amzn]] [[b_dd_dbx]]",
      what: "An incremental load takes only the rows that changed since the last run. A high watermark (the latest change time already loaded) is simple but misses deletes. Log-based change data capture reads the database's own change log, so it sees every insert, update and delete, in order.",
      q: "How does change data capture work, and when would you use it instead of a timestamp filter?",
      a: "There are two common ways to load only the changes. The simple one is a high watermark: each run selects rows whose updated time is later than the latest one already loaded. It works when every write sets that column, but it misses hard deletes, because a deleted row is no longer there to select. It can also miss a row written by a long transaction that commits after the run, carrying an earlier time. Log-based change data capture reads the database's own change log instead, for example with Debezium. Every insert, update and delete comes out as an event, in order, with the old and new values, and the source tables need no changes. On the warehouse side, I apply a batch of events in three steps: keep the latest event per key by log position, delete the keys whose latest event is a delete, and upsert the rest. In my test, a key that was deleted and then created again ended with its new values, which is right. I use a watermark for small tables that mostly get new rows, and log-based capture when deletes matter or the table is large and busy.",
      short: "Log-based change data capture reads the database's change log, for example with Debezium, so every insert, update and delete arrives as an event, in order. A timestamp filter, or high watermark, selects rows with a newer update time, and misses hard deletes. I apply each key's latest event as a delete or an upsert. A watermark suits small tables that mostly get new rows; CDC suits large, busy tables or ones where deletes matter.",
      points: ["**Reads the log.** Every insert, update and delete comes out as an event, in order, with old and new values.", "**Watermark gaps.** A watermark needs every write to set the timestamp, misses hard deletes, and can miss rows from long transactions that commit late.", "**Apply in three steps.** Keep each key's latest event by log position, delete the deletes, upsert the rest.", "**When to use which.** Watermark for small tables that mostly get new rows; CDC when deletes matter or the table is large and busy."],
      basis: "know",
      more: [
        { title: "Apply a batch of change events (tested)", code: "with latest as (\n  select * from (\n    select *, row_number() over (partition by id order by lsn desc) as rn\n    from change_event) where rn = 1)\ndelete from target where id in (select id from latest where op = 'd');\n\nwith latest as (\n  select * from (\n    select *, row_number() over (partition by id order by lsn desc) as rn\n    from change_event) where rn = 1)\ninsert into target (id, name, amount)\nselect id, name, amount from latest where op in ('c', 'u') and true\non conflict(id) do update set name = excluded.name, amount = excluded.amount;", note: "id 1 took its last update (12). id 2 was deleted, then created again as b2 with 22. id 3 had no events and stayed at 30. id 4 was created, then updated to 41. `lsn` is the position in the log. In SQLite, `ON CONFLICT ... DO UPDATE` is the upsert and `excluded` names the new row; the `and true` lets SQLite parse a SELECT followed by ON CONFLICT. [[sqlite_upsert]]" },
        { title: "Watermark against log-based capture", head: ["Question", "High watermark", "Log-based CDC"], rows: [
          ["Reads", "The table, filtered on updated_at", "The database's change log"],
          ["Deletes", "Missed", "Captured"],
          ["Load on the source", "A query on every run", "Reads the log"],
          ["Needs", "An updated_at that every write sets", "Log access and a connector such as Debezium"]
        ] },
        "Debezium lists the gains of log-based capture: all changes including deletes, low delay, no change to the data model, and the old state of each row. It can also take a first snapshot of the table. [[deb]] Inside Snowflake, a stream does the same job for a table; the topic Snowflake streams, tasks, Snowpipe, Time Travel, clones and sharing covers it."
      ],
      breaks: [
        "A watermark on a column that some writes do not update.",
        "Applying events in arrival order instead of log order, so an old update overwrites a newer one.",
        "Treating a delete as an update with empty values.",
        "No first snapshot, so the target only has rows that changed after capture started."
      ],
      checks: [
        "**High watermark**: the latest change time already loaded.",
        "**Change data capture (CDC)**: reading each insert, update and delete as an event.",
        "**Log sequence number (LSN)**: a position in the database's change log.",
        "**Upsert**: update the row if the key exists, insert it if not."
      ],
      next: [
        { q: "Two hotel systems with different schemas must show one inventory. How?", a: "Capture changes from both, map each to one shared schema, and keep a table that links each source's id to one shared id. Decide which system wins each field when both change. Re-sync from a full snapshot when they drift." },
        { q: "How do you know the target matches the source?", a: "Compare row counts and the sum of a column, per day or per key range, on a schedule. Reload the ranges that differ." },
        { q: "What if the same events arrive twice?", a: "Keep the latest per key by log position, as above. Applying the same batch twice then gives the same table." },
        { q: "Soft delete or hard delete in the warehouse?", a: "Often soft: keep the row with a deleted flag and time, so history and audits still work, and let reports filter it out." }
      ],
      s: "deb sqlite_upsert b_lc_amzn b_dd_dbx",
      terms: ["pipe-cdc", "pipe-high-watermark", "upsert"],
      see: "design#t-sync" },

    { id: "airflow", group: "pipes", imp: "more", title: "Airflow: dependencies, sensors, retries and callbacks",
      why: "Databricks asked how to manage two nightly jobs that depend on each other (DE-012). Capital One asked where retry logic for an external API lives and how alerts are raised, naming Airflow callbacks (DE-052). A streaming design round named Airflow for scheduling (DE-053). Airflow is named in 4 of our 8 saved data engineer postings. [[b_aced_list]] [[b_gd_c1]] [[b_gd_adecco]]",
      what: "Airflow runs DAGs: sets of tasks and the order they run in. In Airflow 3, one DAG can start when another DAG's task updates an asset. Sensors wait for something outside. Each task has its own retry settings and callbacks.",
      q: "Two nightly jobs depend on each other. How do you manage that in Airflow?",
      a: "First I would ask whether they should be one DAG. If one team owns both and they always run together, one DAG with a task dependency is simplest, and Airflow's own docs suggest it. If they belong to different teams or schedules, I connect them through data, not through time. In Airflow 3, the first DAG's last task lists an asset, say the orders table, in its outlets, and the second DAG uses that asset as its schedule. The second runs only after the producing task succeeds, so a failed or late first job never starts the second on old data. Airflow marks the asset updated because the task succeeded; it does not look at the data, so the producing task still checks its row counts. The older way is an ExternalTaskSensor in the second DAG, which waits for a task in the first DAG for the same date. If I use a sensor, I set its mode to reschedule, so it frees its worker slot between checks, and I give it a timeout, so it fails instead of waiting forever.",
      short: "If one team owns both and they always run together, I put them in one DAG with a task dependency. Otherwise I link them through data, not time: in Airflow 3 the first DAG's last task lists an asset in its outlets, and the second DAG is scheduled on that asset, so it runs only after that task succeeds. The older way is an ExternalTaskSensor, in reschedule mode with a timeout.",
      points: ["**One DAG if possible.** Same owner, always together: one DAG with a task dependency.", "**Link through data.** In Airflow 3, the first DAG's task updates an asset, and the second DAG is scheduled on it.", "**Not by the clock.** Never schedule the second an hour later and hope.", "**Success is not data.** Airflow marks the asset updated on task success, so the producer still checks row counts.", "**Sensor settings.** An ExternalTaskSensor in reschedule mode frees its worker slot between checks, and a timeout stops endless waiting."],
      basis: "know",
      more: [
        { title: "An asset links the two DAGs (Airflow 3, checked against the docs, not run)", code: "from airflow.sdk import DAG, Asset\n\norders = Asset(\"s3://lake/silver/orders\")\n\nwith DAG(dag_id=\"load_orders\", schedule=\"@daily\"):\n    ...  # the last task has outlets=[orders]\n\nwith DAG(dag_id=\"build_reports\", schedule=[orders]):\n    ...  # runs after load_orders updates the asset", note: "A list of assets means all of them must be updated; `&` and `|` combine them. [[af_assets]] ExternalTaskSensor waits for a task in another DAG for a given date, and its page suggests one DAG when two depend on each other. [[af_ext]]" },
        { title: "The retry settings on a task", head: ["Setting", "What it does", "Default"], rows: [
          ["`retries`", "How many times to try again after a failure", "Set per task or in default_args"],
          ["`retry_delay`", "The wait between tries", "300 seconds"],
          ["`retry_exponential_backoff`", "A multiplier for the wait after each try", "0, a constant wait"],
          ["`max_retry_delay`", "A cap on the wait", "Optional"],
          ["`execution_timeout`", "Fails a task that runs too long", "Optional"]
        ] },
        "In the Task SDK, `retry_exponential_backoff` is a number, not true or false. [[af_sdk]]",
        [
          "**Poke and reschedule**: in poke mode, the default, a sensor holds a worker slot the whole time. In reschedule mode it holds one only while it checks. A sensor's timeout counts from its first try, and `soft_fail` skips the task instead of failing it. [[af_sensors]]",
          "**Callbacks**: `on_failure_callback` runs when a task fails, and `on_retry_callback` when it is up for retry. Marking a task failed by hand in the UI or the CLI does not run them. [[af_callbacks]]",
          "**Deadline Alerts**, new in Airflow 3.1 and still experimental, call a function when a DAG run is not done by a set time, such as 15 minutes after it was queued. [[af_deadline]]"
        ]
      ],
      breaks: [
        "Scheduling the second DAG an hour after the first and hoping, so a slow night builds reports on old data.",
        "A sensor in poke mode for hours, holding a worker slot that other tasks need.",
        "A sensor with no timeout, which waits forever.",
        "Retrying an error that cannot pass, such as bad credentials, for an hour before anyone hears."
      ],
      checks: [
        "**DAG**: a set of tasks and the order they run in.",
        "**Asset**: a named piece of data. A DAG can run when a task updates it.",
        "**Sensor**: a task that waits for a condition, such as a file.",
        "**Callback**: a function Airflow calls when a task fails, retries or succeeds."
      ],
      next: [
        { q: "Where does retry logic for an external API live?", a: "Short retries of one call live in the code, with a timeout and backoff. Task retries in Airflow cover the rest. Errors that cannot pass raise `AirflowFailException`, which fails the task without retrying. [[af_tasks]]" },
        { q: "How are alerts raised?", a: "An `on_failure_callback` on the task, or in default_args for every task, sends the DAG, task, date and log link to the team's channel. A retry callback can send a quieter warning first. [[af_sdk]]" },
        { q: "How do you stop a slow task from blocking the night?", a: "Set `execution_timeout` on the task, and a Deadline Alert on the DAG run, so someone hears before the reports are due." },
        { q: "Can a task pass data to the next one?", a: "Only small values through XCom, such as a file path or a row count. Large data goes through storage, and the task passes its location. [[af_best]]" },
        { q: "The team schedules its work in Databricks, not Airflow. Now what?", a: "Lakeflow Jobs covers the same cases. If one team owns both, make them two tasks in one job: the second depends on the first and, by default, runs only if it succeeded. Across teams, give the second job a table update trigger, so it runs when the first job's table changes; a wait after the last change lets a burst of updates start one run. A Run Job task can also start another job. [[dbx_dep dbx_trig]]" }
      ],
      s: "af_assets af_ext af_sensors af_sdk af_tasks af_callbacks af_deadline af_best dbx_dep dbx_trig b_aced_list b_gd_c1 b_gd_adecco",
      terms: ["airflow-asset", "airflow-sensor", "exponential-backoff", "airflow-deadline-alert"],
      see: "design#t-retries" },

    { id: "flaky", group: "pipes", imp: "less", title: "A task that fails in 10% of runs",
      why: "Databricks, in the question list from Aced, formerly Exponent (DE-013). [[b_aced_list]] One report, so Less important, but it tests the habit of measuring before fixing.",
      what: "A task that fails now and then has a cause that changes from run to run: a timeout, a resource limit, a clash with another job, or bad input on some days. Find which by comparing failed and good runs before you add retries.",
      q: "A nightly task fails in about 10% of runs. What do you do?",
      a: "First I make sure the failures do no harm while I look: the task is idempotent, and it has a few retries with a delay, so a rerun gives the right data. That is a patch, not a fix. Then I collect the last few months of runs, failed and successful, and compare them. I group the failures by error message, day of the week, start time, input size and worker. Each pattern points somewhere. If they cluster at the same hour, another job is competing for the same table or warehouse. If they follow large inputs, it is memory or a timeout, and the run time creeping up shows it before the failures do. If the error is a connection reset or a 503 from an API, the cause is on the other side, and backoff with a cap is right. If it fails only on certain days, some input on those days breaks a rule, and a data test should catch it before the task does. Then I fix the cause, and I keep an alert in case the failure rate rises again.",
      short: "First I make failures harmless: an idempotent task with a few retries and a delay, a patch, not a fix. Then I compare months of failed and good runs by error, weekday, start time, input size and worker. Same hour points to a competing job, big inputs to memory or a timeout, API errors to the other side, and certain days to bad input. Last, I fix the cause and keep an alert.",
      points: ["**Harmless first.** Make the task idempotent and add a few delayed retries, as a patch.", "**Compare runs.** Group failed and good runs by error, weekday, start time, input size and worker.", "**Read the pattern.** Same hour, big inputs, API errors or certain days each point to a different cause.", "**Fix the cause.** More retries only delay the news; fix it and alert if failures rise."],
      basis: "frame",
      more: [
        { title: "Read the pattern of failures", head: ["Pattern", "Likely cause", "Fix"], rows: [
          ["Same hour, other jobs running", "Locks, or a shared warehouse", "Move the schedule, or wait on the other job's asset"],
          ["Grows with input size", "Memory or a timeout", "More memory, smaller batches, or an incremental load"],
          ["Timeouts or 503 errors from an API", "The other side", "Backoff with a cap, and a limit on calls"],
          ["Only on some days", "Bad input", "A data test before the task"]
        ] },
        "Airflow's task states help: `up_for_retry` means the task failed and has retries left. Count the runs that pass only on a retry, because a green dashboard hides them. [[af_tasks]]"
      ],
      breaks: [
        "Raising retries to 10 and calling it fixed.",
        "Reading only the latest failure, instead of the pattern across runs.",
        "Retrying a task that is not idempotent, so each retry adds rows."
      ],
      checks: [
        "**Flaky task**: one that sometimes fails with the same code and similar input.",
        "**Transient error**: one that may pass on the next try, such as a timeout.",
        "Prepare: a short story of finding one cause by comparing failed and good runs."
      ],
      next: [
        { q: "How many retries would you set?", a: "Two or three, with a growing delay, for errors that can pass. Then fail and alert. More retries only delay the news." },
        { q: "What if there is no pattern?", a: "Add logging around the failing step: input size, time per step, the exact error and the worker. Wait for the next five failures with that data." },
        { q: "It was another team's job locking the table. Then?", a: "Agree on an order: their job updates an asset or writes a done marker, and ours waits on it instead of a fixed time." }
      ],
      s: "b_aced_list af_tasks",
      terms: ["exponential-backoff", "pipe-idempotency"],
      see: "design#t-retries" },

    { id: "monitor", group: "pipes", imp: "more", title: "Data quality tests and pipeline monitoring",
      why: "Ellipsis Health asked how to monitor and alert on the pipeline, then how Great Expectations was used (DE-069). AppFolio asked about validation with Great Expectations in a Kafka and Spark project (DE-051). Data quality is named in all 8 of our saved data engineer postings. [[b_gd_ellipsis]] [[b_gd_appfolio]]",
      what: "Watch four things: did it run, is the data fresh, is the volume normal, and are the values valid. Value tests live in dbt or Great Expectations. Freshness and volume checks compare today with normal days.",
      q: "How would you set up monitoring and alerting for this pipeline?",
      a: "I watch four things, in order. First, did it run: task failures go to the team's channel through a failure callback. Second, is the data fresh: the newest row in each important table should be younger than an agreed limit, such as two hours, checked on its own schedule, because a pipeline can succeed and load nothing. Third, is the volume normal: today's row count against the same weekday over the last four weeks. In my test, 430 rows against a usual 1,010 gave a ratio of 0.43, which raised an alert; below 0.8 would have been a warning. Fourth, are the values valid: keys unique and not null, links found, values in their allowed set. In dbt those are the generic tests. In Great Expectations they are expectations in a suite, run by a checkpoint, whose actions can post to Slack. Each check has an owner and a severity: errors stop the models downstream, warnings just tell someone. And each alert says what to look at first, so the person on call does not start from nothing.",
      short: "I watch four things, first whether it ran: a failure callback posts to the team's channel. Second, is it fresh: the newest row younger than an agreed limit, since a run can succeed and load nothing. Third, is the row count normal against the same weekday in past weeks. Fourth, are the values valid, through dbt tests or Great Expectations, and each check has an owner and a severity.",
      points: ["**Did it run.** A failure callback sends task failures to the team's channel.", "**Freshness.** Check the newest row's age on its own schedule, because a successful run can load nothing.", "**Volume.** Compare today's rows with the same weekday over four weeks, not with yesterday.", "**Valid values.** Unique and not null keys, found links and allowed values, in dbt or Great Expectations.", "**Owner and severity.** Errors stop downstream models, warnings just tell someone, and each alert says where to look first."],
      basis: "sample",
      more: [
        { title: "Volume against the same weekday (tested)", code: "select t.load_date, t.n, round(avg(h.n)) as usual,\n       round(1.0 * t.n / avg(h.n), 2) as ratio,\n       case when 1.0 * t.n / avg(h.n) < 0.5 then 'alert'\n            when 1.0 * t.n / avg(h.n) < 0.8 then 'warn' else 'ok' end as status\nfrom load_count t\njoin load_count h\n  on h.load_date < t.load_date\n and h.load_date >= date(t.load_date, '-28 days')\n and strftime('%w', h.load_date) = strftime('%w', t.load_date)\nwhere t.load_date = '2026-11-10'\ngroup by t.load_date, t.n;", note: "430 rows against 1,010 on the four Tuesdays before: 0.43, alert. Without the weekday filter, a quiet Saturday of 300 rows pulled the usual count down to 868." },
        { title: "Where each check lives", head: ["Check", "dbt", "Great Expectations"], rows: [
          ["Keys unique and not null", "`unique`, `not_null` tests", "Expectations in a suite"],
          ["Allowed values, links", "`accepted_values`, `relationships`", "Expectations in a suite"],
          ["Results kept", "`store_failures` saves the failing rows", "Data Docs show each run"],
          ["Run and alert", "`dbt build`, with `severity`, `warn_if`, `error_if`", "A checkpoint with actions, such as Slack"]
        ] },
        "In dbt, severity is error by default, and `error_if` and `warn_if` both default to `!=0`, so one failing row fails the test. A rule of your own is a singular test: a query that returns the failing rows. [[dbt_sev]] [[dbt_tests]] In GX Core, a checkpoint is the main way to validate data in production, its actions send alerts, and Data Docs show the results. [[gx]]"
      ],
      breaks: [
        "Alerting only on failed tasks, so a run that loaded zero rows looks fine.",
        "Comparing today with yesterday, so every Monday looks like an outage.",
        "Hundreds of warnings that nobody reads, so the real alert is missed.",
        "Tests with no owner."
      ],
      checks: [
        "**Freshness**: how old the newest row is.",
        "**Volume check**: today's row count against normal days.",
        "**Expectation** (Great Expectations): one rule about the data, such as a column is never null.",
        "**Checkpoint**: runs a set of expectations on a batch of data and acts on the result."
      ],
      next: [
        { q: "How did you use Great Expectations?", a: "One suite per important table, run by a checkpoint after each load, with a Slack action on failure and Data Docs for the results. If you have not used it, say so, and say how you did the same job with dbt tests. [[gx]]" },
        { q: "Which tests first, with little time?", a: "Unique and not null on the key, then freshness, then one total compared with the source. The topic dbt tests, unit tests and contracts has more." },
        { q: "A test fails at 3 AM. What should happen?", a: "Severity decides. An error stops the models that depend on the table, so bad data does not spread, and calls the owner. A warning waits for the morning." },
        { q: "How do you avoid alert fatigue?", a: "Every alert must call for an action. Review them each month: fix the cause, change the limit, or delete the check." }
      ],
      s: "dbt_tests dbt_sev gx b_gd_ellipsis b_gd_appfolio",
      terms: ["dq-freshness", "dq-expectations", "dbt-data-test"],
      see: "bi#t-quality bi#t-dbttests" },

    { id: "contracts", group: "pipes", imp: "less", title: "Data contracts and schema changes",
      why: "Uber asked what happens when providers change their schema (DE-024), AppFolio about schema handling in a Kafka project (DE-051), and DoorDash about adding a column to a billion row table (DE-046). Schema registry and data contracts are in 1 of our 8 saved postings, so Less important. [[b_dd_uber]] [[b_gd_appfolio]] [[b_dd_dash]]",
      what: "A data contract says what a table or a stream promises: column names, types, which can be null, and how they may change. Tools enforce it at the edges: Schema Registry for Kafka messages, dbt model contracts for tables.",
      q: "An upstream team keeps changing their data and breaking your pipeline. What do you do?",
      a: "I would turn the unwritten promise into a written one, a data contract. It lists the columns, their types, which can be null and what each one means, and it says which changes are safe. Adding a column with a default is usually safe. Removing or renaming a column, or changing a type, is a breaking change, and needs notice and a new version. Then I enforce it where data crosses from their team to mine. For Kafka messages, Schema Registry checks each new schema against the old one. Its default rule, BACKWARD, means consumers on the new schema can still read data written with the last one, and it rejects a schema that breaks the rule. For tables, a dbt model contract checks names and types before the model builds, and fails the build on a mismatch. On my side, I land raw data as it came, so nothing is lost, and the cleaning step fails loudly on a breaking change instead of loading wrong numbers. Last, the contract needs an owner on their side, and a channel where changes are announced.",
      short: "I write a data contract: columns, their types, which can be null, and which changes are safe. Adding a column with a default is usually safe; removing or renaming one, or changing a type, needs notice and a new version. I enforce it where data crosses teams, with Schema Registry for Kafka and dbt model contracts for tables. I land raw data as it came, and the contract gets an owner on their side.",
      points: ["**Write the contract.** Columns, types, nulls, meaning, and which changes are safe.", "**Breaking changes.** Removing or renaming a column, or changing a type, needs notice and a new version.", "**Enforce at the edge.** Schema Registry checks Kafka schemas, BACKWARD by default; dbt contracts check tables before they build.", "**Fail loudly.** Land raw data as it came, and let cleaning fail rather than load wrong numbers.", "**An owner.** The contract needs an owner on their side and a channel for announcing changes."],
      basis: "frame",
      more: [
        { title: "Schema Registry compatibility rules", head: ["Rule", "Means", "Upgrade first"], rows: [
          ["BACKWARD (the default)", "New readers can read the last schema's data", "Consumers"],
          ["FORWARD", "Old readers can read the new schema's data", "Producers"],
          ["FULL", "Both of the above", "Either"],
          ["Any rule with _TRANSITIVE", "Checked against every older schema, not only the last", "As for the rule"]
        ] },
        "Deleting a field, or adding a field with a default, keeps BACKWARD compatibility. [[sr_evo]]",
        "**dbt contracts**: with `contract: {enforced: true}`, every column needs a name and a `data_type`, and dbt checks them before it builds. On Snowflake only `not_null` constraints are enforced. When dbt compares the project with an earlier state, as in a CI run against production, a breaking change to a contracted model, such as removing a column or changing a type, raises a contract error; the way through is a new model version. [[dbt_contract]]"
      ],
      breaks: [
        "Reading another team's tables with no agreement, so any change breaks you without warning.",
        "Renaming a column in place, instead of adding the new one and removing the old one later.",
        "Turning off compatibility checks to get one deploy through."
      ],
      checks: [
        "**Data contract**: a written promise about a data set's shape and meaning.",
        "**Backward compatible**: new readers can read old data.",
        "**Expand and contract**: add the new column, move readers, then remove the old one.",
        "**Schema evolution**: how a schema changes over time."
      ],
      next: [
        { q: "How do you rename a column safely?", a: "Expand and contract: add the new column, write both, move every reader to the new one, then remove the old one. Each step can be undone." },
        { q: "Add a column to a billion row table with no downtime?", a: "Add it as nullable, so current writers and readers keep working. Backfill in batches by partition, then add the not null rule once every row has a value." },
        { q: "Where do the records that break the contract go?", a: "To a quarantine table with the reason and the raw record, counted and alerted on, so they can be fixed and replayed." }
      ],
      s: "sr_evo dbt_contract b_dd_uber b_gd_appfolio b_dd_dash",
      terms: ["dbt-contract", "pipe-schema-evolution", "expand-contract", "dbt-versions"],
      see: "bi#t-dbttests" },

    { id: "temporal", group: "pipes", imp: "less", title: "Temporal and the saga idea",
      why: "Required in 1 of our 8 saved data engineer postings, which listed workflows, activities, retries, signals, queries and the saga pattern. No row in the question bank asks about it, so Less important: know it well enough for a short answer.",
      what: "Temporal runs long workflows as code and records every step, so a workflow can carry on after a crash. Activities do the outside work and retry by default. A saga undoes the finished steps when a later one fails.",
      q: "What is Temporal, and how is it different from Airflow?",
      a: "Temporal runs workflows written as ordinary code. The workflow decides what happens next, and activities do the work that touches the outside world, such as calling an API or writing a file. Temporal records every step in an event history. If a worker crashes, another worker replays the history to rebuild the workflow's state and carries on from where it stopped. That is why workflow code must make the same decisions given the same history, so no random numbers or clock reads in the workflow itself. Activities retry by default, starting after one second and doubling the wait, with no limit on attempts unless you set one. Workflows do not retry by default. Airflow is built around schedules and data intervals for batch pipelines. Temporal fits long, event-driven processes, such as an order that waits days for a payment, because a running workflow can receive signals, answer queries and accept updates. For a change across several systems, I would use a saga: each step has an undo step, and on failure the undo steps run in reverse order.",
      short: "Temporal runs workflows as ordinary code: the workflow decides the steps, and activities do the outside work, such as calling an API. It records every step, so after a crash another worker replays the history and carries on, which is why workflow code must be deterministic. Airflow is built around schedules and data intervals for batch pipelines; Temporal fits long, event-driven processes, such as an order waiting days for a payment.",
      points: ["**Workflows as code.** The workflow decides the steps; activities do outside work such as API calls.", "**Replay.** A recorded event history lets another worker rebuild the state and carry on after a crash.", "**Deterministic.** No random numbers or clock reads in workflow code.", "**Retries.** Activities retry by default, from 1 second, doubling, with no attempt limit; workflows do not.", "**Versus Airflow.** Airflow fits scheduled batch; Temporal fits long, event-driven processes with signals, queries and updates."],
      basis: "know",
      more: [
        { title: "Default activity retry policy", head: ["Setting", "Default"], rows: [
          ["Initial interval", "1 second"],
          ["Backoff coefficient", "2.0"],
          ["Maximum interval", "100 times the initial interval"],
          ["Maximum attempts", "Unlimited"],
          ["Non-retryable errors", "None"]
        ] },
        "Workflows have no retry policy by default. [[tmp_retry]]",
        { title: "Three ways to talk to a running workflow", head: ["Message", "What it does"], rows: [
          ["Signal", "Sends data in, without waiting for an answer"],
          ["Query", "Reads its state and changes nothing"],
          ["Update", "Changes it and waits for the result"]
        ] },
        [
          "**Replay**: a workflow recovers by replaying its recorded history, so its code must be deterministic. Activities do anything that is not. [[tmp_wf]] [[tmp_msg]]",
          "**Saga**: register each step's undo before you run the step, make every undo safe to run twice, and on failure run the undo steps in reverse order. [[tmp_saga]]"
        ]
      ],
      breaks: [
        "Calling an API or reading the clock directly in workflow code, which breaks replay.",
        "Leaving unlimited retries on an activity that can never succeed.",
        "Undo steps that fail when they run twice."
      ],
      checks: [
        "**Workflow**: the code that decides the steps. It must be deterministic.",
        "**Activity**: one step that does outside work, retried by default.",
        "**Saga**: a chain of steps, each with an undo step for when a later step fails.",
        "**Deterministic**: the same input and history always give the same decisions."
      ],
      next: [
        { q: "Why can't workflow code call an API?", a: "On replay, the workflow code runs again from its history. A direct call would run again and could return something else. Put the call in an activity, whose result is recorded." },
        { q: "Give a saga example.", a: "Book a flight, a hotel and a car. If the car fails, cancel the hotel, then the flight. Each cancel can run twice safely." },
        { q: "Would you move your Airflow pipelines to Temporal?", a: "Not the scheduled batch loads; Airflow fits those. Temporal fits processes that wait on events for hours or days, or keep state for each item." }
      ],
      s: "tmp_wf tmp_retry tmp_msg tmp_saga",
      terms: ["exponential-backoff", "idempotent"],
      see: "design#t-retries" }
  ]);
})();
