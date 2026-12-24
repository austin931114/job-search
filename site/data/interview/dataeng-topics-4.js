// Data engineer interviews, part 6: data system design rounds and data take-homes.
// Design: the answer, active users with mergeable counts, raw clickstream to dashboards, two years of 600 million events
// a day, a config-driven ingestion platform, trending top N by window, and documents end to end. Take-homes: what they
// ask and the layout, loading CSV, nested JSON in PySpark, and the review call. PySpark and Java were not available, so
// the PySpark code is checked against the docs, not run. SQL was run in SQLite and Python with python3 -I, on made-up data.
// No take-home text is copied and no candidate's solution is linked.
(function () {
  var G = window.INTERVIEW.dataeng;
  G.topics = (G.topics || []).concat([
    { id: "answer", group: "design", imp: "more", title: "The data system design answer, step by step",
      why: "Open design prompts are common in our count: an AWS pipeline that keeps up as volume grows (Amazon) [[b_dd_amzn]], 600 million events a day (Uber) [[b_dd_uber]], active users (Stripe) [[b_dd_stripe]], and raw events to dashboards (Meta) [[b_ph_meta]]. Amazon's prep page lists the same skills [[amazon_de]].",
      what: "Ask who uses the data and how fresh it must be, do the numbers, then draw the flow: ingest, land raw, process, serve. Make every step safe to rerun, and end with how you know it works and what changes at ten times the size.",
      q: "Design a pipeline on AWS that keeps up as the data volume grows.",
      a: "I would start by asking who uses the data and how fresh it must be, because that decides batch or streaming. Say analysts need yesterday's data by 7 AM, and one team needs a few numbers within minutes. Then the numbers. If sources send 50 million events a day at about 1 KB each, that is 50 GB a day and about 600 events a second on average, so I plan for peaks of several times that. Two years is about 36 TB before compression. Then the flow. Events go to a stream, such as Kinesis or Kafka, which absorbs peaks and lets several consumers read. A consumer writes them to S3 as raw files, partitioned by date: the bronze layer. A Spark or Glue job cleans and dedupes them into Parquet tables, the silver layer, and builds the tables analysts query in the warehouse, the gold layer. The few numbers needed within minutes come from a small streaming job on the same stream. Each batch step overwrites its date partition, so reruns are safe. Last, I say how I know it works, with freshness and volume checks and an owner for each alert, and what I would change at ten times the volume.",
      short: "I ask who uses the data and how fresh it must be, then do the numbers: 50 million events a day, about 600 a second on average, and plan for peaks several times that. Events go to Kinesis or Kafka, land raw in S3 by date, and Spark or Glue builds clean Parquet and the warehouse tables. Each batch step overwrites its date partition, so reruns are safe, and freshness and volume checks have owners.",
      points: ["**Users and freshness.** Ask who uses the data and how fresh it must be: that decides batch or streaming.", "**Numbers out loud.** Events a second on average and at peak, bytes a day, and storage for the time kept.", "**Layers.** A stream absorbs peaks, raw files land by date, and batch jobs build clean and report tables.", "**Stream only where needed.** A small streaming job serves the few numbers needed within minutes.", "**Rerun and monitor.** Overwrite date partitions, add freshness and volume checks with owners, and say what changes at ten times."],
      basis: "frame",
      more: [
        { title: "Numbers to say out loud", head: ["Input", "Math", "Result"], rows: [
          ["50 million events a day", "50,000,000 / 86,400 seconds", "About 580 a second on average"],
          ["1 KB each", "50,000,000 x 1 KB", "About 50 GB a day"],
          ["Kept two years", "50 GB x 730 days", "About 36 TB before compression"]
        ] },
        { title: "The parts, and the choice at each", head: ["Part", "Choose", "Because"], rows: [
          ["Ingest", "A stream, or files dropped every hour", "How fresh, and how bursty the source is"],
          ["Land", "Raw files by date in object storage", "Cheap, replayable, nothing lost"],
          ["Process", "Batch jobs, and streaming only where minutes matter", "Batch is simpler to rerun and test"],
          ["Serve", "Warehouse tables, or a small fast store for an app", "Who reads it, and how fast"]
        ] },
        "The three numbers that change a design most are the freshness needed, the volume at peak, and how long the data is kept. Ask for them before you draw."
      ],
      breaks: [
        "Naming tools before asking who uses the data.",
        "Streaming everything, when one team needs minutes and everyone else needs mornings.",
        "No numbers, so no choice can be defended.",
        "Leaving out reruns, backfills and monitoring, which is where the follow-ups go."
      ],
      checks: [
        "**Throughput**: events or bytes per second, on average and at peak.",
        "**Bronze, silver, gold**: raw, cleaned, ready to use.",
        "Prepare: practice the per-second math until it is quick. Divide a daily count by 86,400, or by 100,000 for a rough answer."
      ],
      next: [
        { q: "Volume grows ten times. What breaks first?", a: "Usually the batch window: the nightly job no longer finishes by morning. Make the heavy steps incremental, partition by date, and add compute only to the slow steps." },
        { q: "Batch or streaming?", a: "Batch, unless someone acts on the data within minutes. Streaming costs more to build, test and rerun. The topic Batch or streaming: do you really need real time? has the test." },
        { q: "How do you handle a bad day of data?", a: "Fix the rule, then rerun from bronze for the dates it touched. Each step overwrites its partitions, so the rerun leaves no duplicates." },
        { q: "The data is documents, not events. What changes?", a: "Each file lands once with a content hash, a metadata table tracks each document's status and extractor version, and failures that will never pass go to a person, not to retries. The topic Documents end to end: parsing, OCR and reruns has the table and the sizing." }
      ],
      s: "amazon_de b_dd_amzn b_dd_uber b_dd_dash b_dd_stripe b_gd_adecco b_ph_meta",
      terms: ["medallion-architecture", "pipe-idempotency"],
      see: "design#t-structure design#t-numbers design#t-batch" },

    { id: "active", group: "design", imp: "less", title: "Active users hourly, daily and weekly",
      why: "One report, at Stripe: a pipeline for hourly, daily and weekly active users, refreshed every hour [[b_dd_stripe]]. Its trap, distinct counts that do not add up, sits inside many metric questions.",
      what: "Distinct users cannot be added across hours or days. Keep one row per user per hour, or keep a HyperLogLog state per hour, which merges into days and weeks with a small error.",
      q: "Design a pipeline for hourly, daily and weekly active users, refreshed every hour.",
      a: "The trap is that active users do not add up. If two users are active on each of three days, the daily counts add up to six, but if only three different people were involved, the three-day count is three. That is exactly what my test showed. So I cannot add hourly counts into days. I see two designs. The exact one keeps a table with one row per user per hour active, deduplicated, and computes each window with a distinct count over the hours it covers. Each hourly run adds one hour and recomputes only the windows that include it. The cheaper one keeps a HyperLogLog state per hour: a small summary that estimates a distinct count. States can be merged, so a day is the merge of 24 hourly states, and a week the merge of 168, without touching the raw events. Snowflake's version has an average error of about 1.6 percent. In its own example, combining daily states into monthly counts took 1.3 seconds, against about two and a half minutes for a direct count. I would ask whether anyone needs exact numbers; product dashboards usually do not.",
      short: "Distinct users do not add up: 2, 2 and 2 daily users can be 3 people over the three days, so I never add hourly counts. The exact design keeps one row per user per hour and counts distinct users over each window. The cheaper one keeps a HyperLogLog state per hour, which merges into days and weeks, with about 1.6 percent average error in Snowflake. I ask whether anyone needs exact numbers.",
      points: ["**Counts do not add.** Daily users of 2, 2 and 2 can be 3 people, not 6.", "**Exact design.** One deduped row per user per hour; each window is a distinct count over its hours.", "**HyperLogLog states.** Keep one per hour; merge 24 for a day and 168 for a week.", "**Hourly refresh.** Each run adds one hour and recomputes only the windows that include it.", "**Exact or close.** About 1.6 percent average error in Snowflake; ask who needs exact numbers."],
      basis: "know",
      more: [
        { title: "Distinct counts do not add up (tested)", head: ["Window", "Distinct users", "Sum of daily counts"], rows: [
          ["November 2", "2", "2"],
          ["November 3", "2", "2"],
          ["November 4", "2", "2"],
          ["All three days", "3", "6"]
        ] },
        { title: "Hourly states merged into days (Snowflake, checked against the docs, not run)", code: "-- once an hour: one state for the hour just finished\ninsert into hll_hourly\nselect date_trunc('hour', event_ts) as hour, hll_accumulate(user_id) as state\nfrom events\nwhere event_ts >= '2026-11-10 09:00' and event_ts < '2026-11-10 10:00'\ngroup by 1;\n\n-- daily counts from the hourly states\nselect date_trunc('day', hour) as day, hll_estimate(hll_combine(state)) as dau\nfrom hll_hourly\ngroup by 1;", note: "HLL_ACCUMULATE returns a state, HLL_COMBINE merges states, and HLL_ESTIMATE turns a state into a count. HLL_EXPORT and HLL_IMPORT move states in and out. [[sf_hll]]" },
        "A week is not seven daily counts added together. It is one merge of the seven days' states, or one distinct count over the user-hour table."
      ],
      breaks: [
        "Adding daily active users together to get a weekly number.",
        "Recomputing every window from the raw events every hour.",
        "Keeping only the final counts, so a new window, such as 28 days, needs a full rescan."
      ],
      checks: [
        "**Distinct count**: how many different values. It does not add across groups.",
        "**HyperLogLog**: a small summary that estimates a distinct count and can be merged.",
        "**Mergeable**: two summaries combine into the summary of both."
      ],
      next: [
        { q: "Exact or approximate?", a: "Exact if the number is billed or reported to finance. Approximate, with about 1.6 percent average error in Snowflake's version, for dashboards that watch trends. [[sf_hll]]" },
        { q: "Is a week a calendar week or the last 7 days?", a: "Ask. A rolling 7 days changes every hour, and a calendar week resets on Monday. Both come from the same hourly states." },
        { q: "A user's events arrive two hours late. Then?", a: "Recompute the hours the late events fall in, then the days and weeks that include those hours. Hourly partitions make that cheap." }
      ],
      s: "sf_hll b_dd_stripe",
      terms: ["distinct-count", "pipe-idempotency"] },

    { id: "clicks", group: "design", imp: "more", title: "Raw clickstream to dashboards",
      why: "Meta asked for the pipeline from raw grocery app events to dashboards [[b_ph_meta]], Capital One for click events with sessions and partitions [[b_dd_c1]], and Google for an ad click pipeline with late data [[b_gd_google]].",
      what: "Events arrive from apps with repeats, late arrivals and clock problems. Land them raw, dedupe by event id, group them into sessions by user, then build daily tables for dashboards. Use the event time for meaning and the arrival time for loading.",
      q: "Design the pipeline from raw app events to dashboards for analysts and leaders.",
      a: "I would start with the event itself: an event id made on the device, a user or device id, an event name, the event time, the time it reached our servers, and the app version. The pipeline lands events raw, by arrival hour, so nothing is lost and loads are easy to rerun. The cleaning step dedupes on event id, because phones retry and send the same event twice, and checks each event against its schema, sending bad ones to a quarantine table. Then it builds sessions: a user's events with no gap longer than, say, 30 minutes form one session. The gold layer has an events fact, a sessions fact, and daily summaries per user and per feature, which the dashboards read. Analysts get the detailed tables. Leaders get a few metrics with fixed definitions, so two dashboards never disagree. Two times matter: the event time says when it happened, and the arrival time says when we can load it. Phones go offline, so events arrive late, and each run reprocesses the last few days by event time. Monitoring compares event counts per app version, because a broken release shows up there first.",
      short: "Each event carries a device-made event id, the user, the event time, the arrival time and the app version. I land events raw by arrival hour, dedupe on event id, send bad ones to quarantine, and split sessions at gaps over, say, 30 minutes. Gold has event, session and daily summary tables, leaders get a few fixed metrics, and each run reprocesses recent days by event time for late events.",
      points: ["**The event row.** A device-made event id, user, event time, arrival time and app version.", "**Clean step.** Dedupe on event id, check the schema, and quarantine bad events.", "**Sessions.** A user's events with no gap over, say, 30 minutes form one session.", "**Two times.** Event time is when it happened, arrival time is when we can load it; phones go offline, so recent days are reprocessed.", "**Fixed metrics.** Leaders get a few metrics defined once, so dashboards never disagree."],
      basis: "sample",
      more: [
        { title: "One clean event row", head: ["Column", "Why"], rows: [
          ["event_id", "Made on the device, used to dedupe"],
          ["user_id, device_id", "Link sessions across devices once the user signs in"],
          ["event_ts, received_ts", "When it happened, and when we got it"],
          ["app_version, platform", "Find a broken release fast"]
        ] },
        { title: "Sessions with a 30 minute gap (tested)", code: "with dedup as (select distinct event_id, user_id, event_ts from app_event),\nflagged as (\n  select *,\n    case when (julianday(event_ts)\n               - julianday(lag(event_ts) over (partition by user_id order by event_ts))) * 1440 <= 30\n         then 0 else 1 end as new_session\n  from dedup\n), numbered as (\n  select *, sum(new_session) over (partition by user_id order by event_ts\n                                   rows unbounded preceding) as session_no\n  from flagged\n)\nselect user_id, session_no, count(*) as events, min(event_ts) as started\nfrom numbered group by user_id, session_no;", note: "u1 had events at 08:00, 08:10 (sent twice), 08:35, 09:20 and 09:25: two sessions, of 3 and 2 events. The first event of each user has no earlier one, so the comparison is null and it starts a session." },
        [
          "**Real time ad clicks**: dedupe on click id, count by ad and minute with a watermark for late clicks, and write with an upsert on ad and minute, so a replay does not double count. Check against a daily batch total, because bills need the exact number.",
          "**A URL shortener from the data side**: one row per click with the short code, time, referrer and country, a daily table of clicks per code, and the codes table as a dimension with its owner and creation date."
        ]
      ],
      breaks: [
        "Deduping on user and timestamp, which drops real repeat taps and keeps retried copies that carry a different time.",
        "Daily metrics by arrival time, so a phone that was offline moves events to the wrong day.",
        "A leader's metric computed two different ways in two dashboards.",
        "No quarantine, so one bad release blocks the whole load."
      ],
      checks: [
        "**Event time and processing time**: when it happened, and when the system handled it.",
        "**Sessionization**: grouping a user's events into visits with a gap rule.",
        "**Quarantine table**: where rows that fail checks wait, with a reason."
      ],
      next: [
        { q: "How do you stitch sessions across devices?", a: "Once a user signs in, map each device id to the user id in a link table, and rebuild that user's recent sessions on the user id. Before sign-in, a device counts as its own user." },
        { q: "Batch or streaming for ad clicks?", a: "Both: streaming for the live counts advertisers watch, batch for the daily totals that bills use. The batch total is the one that counts, and the stream is checked against it." },
        { q: "How do you partition the events table?", a: "By event date, and clustered by event name or user. Most questions filter on a date range and one or a few events." },
        { q: "How would you test the pipeline?", a: "Unique event ids after the dedupe, no events dated in the future, counts per app version against last week, and a total checked against a second source where one exists." }
      ],
      s: "b_ph_meta b_dd_c1 b_dd_dash b_gd_google",
      terms: ["stream-watermark", "late-arriving-fact", "pipe-idempotency"],
      see: "design#t-pipeline design#t-batch" },

    { id: "retention", group: "design", imp: "less", title: "Two years of 600 million events a day",
      why: "One report, at Uber: take in and query 600 million Kafka events a day at a low cost, and keep them for two years [[b_dd_uber]]. It is the clearest numbers round in our count.",
      what: "Do the numbers first: events a second, bytes a day, the total kept. Then keep recent data close and old data cheap: Kafka for days, columnar files for years, and summary tables for most queries.",
      q: "Design cost-efficient ingestion and querying for 600 million Kafka events a day, kept for two years.",
      a: "First the numbers. 600 million a day is about 7,000 events a second on average. Peaks may be several times that, so the consumers must keep up with, say, 30,000 a second. At 1 KB an event, that is 600 GB a day raw, and about 440 TB over two years. Columnar files compress well, but I would measure the ratio on a real sample rather than guess it. Kafka keeps seven days by default, so it is the buffer, not the archive. A consumer writes the events to object storage as Parquet, partitioned by event date, in large files rather than millions of tiny ones. For querying, most people want recent data and summaries. So I keep hourly and daily summary tables in the warehouse for dashboards, recent raw data in a clustered table for detailed questions, and older raw data only in the files, where an engine can still query it when needed. Lifecycle rules move files older than, say, 90 days to a cheaper storage class, and to an archive class after a year. Last, I would ask whether two years is a legal need, because deleting data is the biggest saving of all.",
      short: "600 million a day is about 7,000 events a second on average, and at 1 KB each, 600 GB a day raw, about 440 TB over two years. Kafka keeps seven days by default, so a consumer writes large Parquet files by event date to object storage. Dashboards read summary tables, recent raw data sits in a clustered table, lifecycle rules move old files to cheaper classes, and I ask whether two years is needed.",
      points: ["**Numbers first.** About 7,000 events a second on average, 600 GB a day raw, about 440 TB in two years.", "**Kafka is the buffer.** It keeps seven days by default, so it is not the archive.", "**Large Parquet files.** Partition by event date in object storage, and avoid millions of tiny files.", "**Hot to cold.** Summaries for dashboards, recent raw data clustered, older files in cheaper storage classes.", "**Question the two years.** Ask whether it is a legal need; deleting data saves the most."],
      basis: "sample",
      more: [
        { title: "The numbers", head: ["Input", "Math", "Result"], rows: [
          ["600 million events a day", "600,000,000 / 86,400", "About 7,000 a second on average"],
          ["1 KB each", "600,000,000 x 1 KB", "About 600 GB a day, raw"],
          ["Two years", "600 GB x 730", "About 440 TB, raw"]
        ] },
        { title: "Close, cheaper, cheapest", head: ["Age", "Where", "For"], rows: [
          ["Up to 7 days", "Kafka", "Replays and stream consumers"],
          ["Recent months", "Warehouse tables, clustered by date", "Detailed questions"],
          ["Older", "Parquet in object storage, in cheaper classes over time", "Rare questions and audits"],
          ["Always", "Hourly and daily summaries", "Dashboards"]
        ] },
        "Amazon S3 lifecycle rules have transition actions, such as moving objects to a cheaper class after 30 days, and expiration actions that delete them. [[s3_life]] Kafka's default retention is 7 days, with no size limit. [[kafka_topic]]"
      ],
      breaks: [
        "Keeping two years in Kafka.",
        "Writing one small file per message, which makes reads slow and listing costly.",
        "Querying raw events for every dashboard.",
        "Keeping everything forever because nobody asked whether it is needed."
      ],
      checks: [
        "**Retention**: how long data is kept.",
        "**Storage class**: a price tier in object storage. Cheaper ones cost more, or take longer, to read.",
        "**Compaction**: rewriting many small files into fewer large ones."
      ],
      next: [
        { q: "Small files keep piling up. What do you do?", a: "Buffer longer before each write, and run a compaction job that rewrites each day's small files into a few large ones." },
        { q: "Someone needs a raw event from 18 months ago. How?", a: "Query the Parquet files for that date with an engine that reads object storage. If they sit in an archive class, they must be restored before they can be read, so say that up front." },
        { q: "How would you cut the cost in half?", a: "Ask which fields and how much history people really use. Drop unused fields from the archive, shorten raw retention, and keep the summaries longer." }
      ],
      s: "b_dd_uber s3_life kafka_topic",
      terms: ["parquet", "data-lake"],
      see: "design#t-numbers" },

    { id: "platform", group: "design", imp: "less", title: "A config-driven ingestion platform",
      why: "One report, at DoorDash: a platform like Databricks where a YAML file sets up each source, plus orchestration. The candidate struggled with the semantic layer [[b_dd_dash]].",
      what: "Instead of one pipeline per source, write one generic pipeline and describe each source in a config file: where it comes from, how to load it, the schema, the schedule, the tests and the owner. A new source is then a config change, not new code.",
      q: "Design a platform where each new data source is set up with a YAML config file.",
      a: "The idea is that most ingestion jobs differ only in a few settings, so the code is written once and each source is a config file. The file says where the data comes from, such as a database table, an API or files in a bucket; how to load it, full or incremental, and on which key and watermark column; the expected columns and types; the schedule; the data tests; and the owner to alert. A generator reads all the configs and creates one Airflow DAG per source from the same few templates. Every source then lands in bronze the same way, with the same metadata columns: the source name, the load time and the batch id. Configs live in git and are checked in CI against a schema, so a typo fails the pull request instead of the 2 AM run. Above that sits the semantic layer, where each metric is defined once, with its joins and filters, so every dashboard computes revenue the same way. That is a separate config, owned by analytics, not by the ingestion team. Last, the platform reports on itself: freshness, row counts and failures per source, on one page.",
      short: "The code is written once, and each source is a YAML file: where the data comes from, full or incremental with its key and watermark, the columns and types, the schedule, the tests and the owner. A generator builds one Airflow DAG per source from a few templates, and every source lands in bronze with the same metadata columns. Configs live in git and are checked in CI against a schema.",
      points: ["**Code once.** Each source is a config: origin, load mode, key, watermark, columns, schedule, tests, owner.", "**DAG factory.** A generator builds one Airflow DAG per source from a few templates.", "**Same landing.** Every source lands in bronze with source name, load time and batch id.", "**Checked in CI.** A schema check in CI makes a typo fail the pull request, not the 2 AM run.", "**Semantic layer apart.** Analytics owns metric definitions in a separate config, so revenue means one thing."],
      basis: "frame",
      more: [
        { title: "One source, one file (an example, not any real tool's format)", code: "source: orders_db.orders\nkind: postgres_table\nload:\n  mode: incremental\n  key: order_id\n  watermark: updated_at\n  lookback_days: 3\nschedule: \"0 * * * *\"\ncolumns:\n  order_id: bigint\n  customer_id: bigint\n  amount: decimal(12,2)\n  updated_at: timestamp\ntests:\n  unique: [order_id]\n  not_null: [order_id, amount]\nowner: payments-data" },
        { title: "Who owns what", head: ["Part", "Owner", "Changed by"], rows: [
          ["Templates and the generator", "The platform team", "Code review"],
          ["Source configs", "The team that owns the data", "A pull request with a config"],
          ["Metric definitions", "Analytics", "The semantic layer's own config"]
        ] },
        "The topic Metric definitions and semantic layers covers the semantic layer itself."
      ],
      breaks: [
        "A config so flexible that it turns into a programming language.",
        "No check of configs before they run.",
        "Each source landing with different metadata columns, so nothing can be monitored the same way."
      ],
      checks: [
        "**Config-driven**: behavior set by data files, not by code changes.",
        "**DAG factory**: code that builds many Airflow DAGs from configs.",
        "**Semantic layer**: one place where metrics are defined for every tool."
      ],
      next: [
        { q: "A source needs something the templates cannot do. Then?", a: "Allow a custom task for that source, kept to the same landing format, and add the feature to the templates once a third source needs it." },
        { q: "How do you roll out a template change safely?", a: "Version the templates. Move a few sources to the new version, watch them for a week, then move the rest." },
        { q: "What goes in the semantic layer?", a: "Each metric's formula, the tables and joins it uses, its filters and its owner, so every tool computes it the same way." }
      ],
      s: "b_dd_dash",
      see: "bi#t-semantic" },

    { id: "trending", group: "design", imp: "more", title: "Trending top N by time window",
      why: "Uber asked for trending dishes by city in near real time, and for the top 10 titles by category and time window, where a view needs 80% watched [[b_dd_uber]]. Meta asked to count ride requests in each 15 minute window [[b_aced_meta2]].",
      what: "Define what counts first: a qualified view, once per user. Count per item per window, then rank within each group. In a stream, a window on event time with a watermark decides how long to wait for late events.",
      q: "Design a system that ranks the top 10 titles by category for each time window, where a view counts only at 80% watched.",
      a: "First the definition. A view counts when a user has watched at least 80 percent of a title, and I count it once per user, title and day, so rewatching does not inflate a title. Then the counting. Playback events go through a stream. A streaming job keeps, for each user and title, the furthest point watched, and emits a qualified view when it passes 80 percent. Those views are counted per title per window, for example per hour, keyed by category. Because events can arrive late, the windows use event time with a watermark: the job waits, say, ten minutes for late events, then closes the window. The ranking step takes each category's counts for the window, ranks them with DENSE_RANK so ties share a place, and writes the top 10 to a small table that the app reads. Longer windows, such as a week, add up the daily counts, which is safe here, because views counted once per user per day do add up, unlike distinct users. In my test, a rewatch counted once and a view at 79 percent was left out. I would also ask how fresh trending must be; every few minutes is usually enough.",
      short: "A view counts when at least 80 percent is watched, once per user, title and day. A streaming job tracks how far each user got, emits qualified views, and counts them per title per window on event time, with a watermark that waits, say, ten minutes for late events. DENSE_RANK ranks each category's titles, so ties share a place, and the top 10 go to a small table the app reads.",
      points: ["**Define a view.** At least 80 percent watched, counted once per user, title and day.", "**Qualified views.** The stream keeps each user's furthest point and emits a view when it passes 80 percent.", "**Event-time windows.** Count per title per window with a watermark that waits for late events.", "**DENSE_RANK.** Ties share a place, and the top 10 per category go to a small table.", "**Longer windows.** Add daily counts, which is safe because each view counts once per user per day."],
      basis: "sample",
      more: [
        { title: "Qualified views, top 2 per category (tested)", code: "with qualified as (\n  select distinct user_id, title_id, category, date(ended_at) as day\n  from playback where pct_watched >= 0.8\n), counts as (\n  select day, category, title_id, count(*) as views\n  from qualified group by day, category, title_id\n), ranked as (\n  select *, dense_rank() over (partition by day, category order by views desc) as rnk\n  from counts\n)\nselect * from ranked where rnk <= 2;", note: "Drama: T2 with 3 views, then T1 with 2 (u1's rewatch counted once, u2 at 50% left out). Comedy: T9 with 1, and T8 at 79% left out." },
        { title: "A 15 minute window in Spark Structured Streaming (checked against the docs, not run)", code: "from pyspark.sql.functions import window, col\n\ncounts = (requests\n    .withWatermark(\"requested_at\", \"10 minutes\")\n    .groupBy(window(col(\"requested_at\"), \"15 minutes\"), col(\"city_id\"))\n    .count())", note: "Data inside the watermark is counted; later data may or may not be. State is cleaned up only in append or update output mode, with the watermark on the same event time column, set before the aggregation. [[spark_ss]]" },
        { title: "Kinds of window", head: ["Kind", "Example", "Each event falls in"], rows: [
          ["Tumbling", "Every 15 minutes, no overlap", "One window"],
          ["Sliding", "1 hour long, starting every 15 minutes", "Several windows"],
          ["Session", "Until 30 minutes pass with no events", "One session per user"]
        ] },
        "Spark has all three kinds. [[spark_ss]]",
        "**Output modes in Spark.** Append writes only final rows, update writes the rows that changed, and complete writes the whole result each time and never drops old state.",
        "**Joining two streams** keeps all input in memory, unless both sides have a watermark and the join has a limit on time.",
        "**Exactly once from end to end** needs three things: a source that can be read again, offsets saved in a checkpoint, and a target where writing twice does no harm. If you change the steps that keep state, the job cannot start again from the old checkpoint.",
        "**In Flink,** windows on processing time are the fastest, but a second run can give another result. Event time gives the same result each time and needs watermarks, and a step with several inputs takes the lowest one. Late events are dropped by default, unless you allow lateness or send them to a side output. Flink takes checkpoints itself for recovery, and you take savepoints for upgrades."
      ],
      breaks: [
        "Counting every play event, so a rewatch or a pause inflates a title.",
        "Windows on arrival time, so a phone that was offline moves views to the wrong hour.",
        "No watermark, so the job keeps state for every window forever.",
        "ROW_NUMBER for ranking, which drops one of two tied titles without a rule."
      ],
      checks: [
        "**Tumbling window**: fixed periods that do not overlap.",
        "**Watermark**: how long a stream waits for late events before it closes a window.",
        "**DENSE_RANK**: ties share a place, with no gap after them."
      ],
      next: [
        { q: "Trending dishes by city, near real time?", a: "The same shape: orders counted per dish per city per window, ranked within the city. Compare each dish with the same window last week, so dishes that are always popular do not crowd out the ones that are rising." },
        { q: "How do you handle one very popular title?", a: "Its key gets most of the events. Pre-aggregate in the stream before the shuffle, or salt the key, and merge the partial counts." },
        { q: "Where does the app read the top 10 from?", a: "A small table or key value store, keyed by category and window, refreshed by the job. The app never queries the event data." },
        { q: "The state of a streaming job keeps growing. Why?", a: "Spark cannot drop old windows. Either there is no watermark, or it is on another column than the window, or it comes after the aggregation, or the output mode is complete." }
      ],
      s: "spark_ss b_dd_uber b_aced_meta2 nightlies-time nightlies-windows",
      terms: ["stream-watermark", "sliding-window", "structured-streaming", "spark-salting"] },

    { id: "docs", group: "design", imp: "less", title: "Documents end to end: parsing, OCR and reruns",
      why: "One report, at Databricks: a pipeline that processes documents end to end [[b_aced_list]]. The same steps sit under every document search or AI assistant project.",
      what: "Land each file once with a content hash, keep one row per document in a metadata table, extract in its own step, sort failures into ones worth a retry and ones for a person, and store results with the extractor's version, so a better extractor reruns only what it changes.",
      q: "Design a pipeline that processes documents end to end.",
      a: "I would first ask what the documents are, how many arrive a day, and what the output feeds, such as search, a table of extracted fields, or an AI assistant. Then the flow. Each file lands once in object storage, and a metadata table gets one row for it, with an id, a content hash, the source, the page count and a status. The hash means a file sent twice is processed once. Extraction is its own step, run by workers that take documents from a queue. A page with a text layer is read directly, and a scanned page goes to OCR, which reads text from an image. Every result is stored by document and page, with the extractor's version and a confidence score. Failures come in two kinds. A timeout or a busy service is retried after a wait. A password-protected or broken file fails every time, so it goes straight to a review queue with the reason, and so do pages with low confidence. Because results carry the extractor's version, a better extractor reruns only the documents it would change. Last, I size it: documents a day, times pages, times seconds per page, gives the number of workers.",
      short: "Each file lands once in object storage, and one metadata row holds its content hash and status, so a repeat is processed once. Workers take documents from a queue: pages with a text layer are read directly, scanned pages go to OCR, and results keep the extractor's version, so a better extractor reruns only what it changes. Timeouts are retried, and broken or password-protected files go straight to a review queue.",
      points: ["**Ask first.** What the documents are, how many a day, and what the output feeds.", "**Hash and metadata.** A content hash and one status row per document mean a repeat is processed once.", "**Text or OCR.** Read pages with a text layer directly; send scanned pages to OCR.", "**Two kinds of failure.** Retry timeouts after a wait; send broken files and low-confidence pages to review.", "**Version and size.** Store the extractor version, and size workers from pages a day times seconds per page."],
      basis: "frame",
      more: [
        { title: "The metadata table and what to rerun (tested in SQLite)", code: "create table document (\n  doc_id        integer primary key,\n  sha256        text not null unique,   -- the same bytes are processed once\n  source_uri    text not null,\n  page_count    integer,\n  status        text not null,          -- landed, extracted, failed, review\n  extractor_ver integer,                -- a number, so 10 sorts after 9\n  attempts      integer not null default 0,\n  error         text\n);\n\n-- the same file sent again: nothing new\ninsert into document (sha256, source_uri, status)\nvalues ('aa', 's3://in/a-copy.pdf', 'landed')\non conflict(sha256) do nothing;\n\n-- the documents extractor version 3 should work on\nselect doc_id, status from document\nwhere status = 'landed'\n   or (status = 'extracted' and extractor_ver < 3)\n   or (status = 'failed' and attempts < 3)\norder by doc_id;\n\n-- after 3 failed tries, a person looks\nupdate document set status = 'review'\nwhere status = 'failed' and attempts >= 3;", note: "Six made-up documents: one landed, one done by version 2, one by version 3, one failed once on a timeout, one failed three times, and one password protected. The copy of the first file added no row. Version 3 picked documents 1, 2 and 4, and the update sent document 5 to review beside document 6 (tested). Stored as text, 'v10' sorts before 'v9', which is why the version is a number (tested)." },
        { title: "Failures, and where each one goes", head: ["Failure", "Kind", "Goes to"], rows: [
          ["Timeout, or the OCR service is busy", "Passes on a later try", "Retry after a wait, up to 3 times"],
          ["Password protected, or a broken file", "Fails every time", "Review queue at once, with the reason"],
          ["A scan with no text layer", "Not a failure", "OCR instead of direct reading"],
          ["Handwriting, a rotated page, low confidence", "Reads, but may be wrong", "Review queue, with the page number"]
        ] },
        { title: "Size it out loud (made-up numbers)", head: ["Input", "Math", "Result"], rows: [
          ["20,000 documents a day, 6 pages each", "20,000 x 6", "120,000 pages a day"],
          ["30% scanned, 2 seconds per OCR page", "36,000 x 2 s", "72,000 s"],
          ["The rest read directly, 0.1 second per page", "84,000 x 0.1 s", "8,400 s"],
          ["Most arrive in an 8 hour business day", "80,400 s is about 22 worker hours, / 8", "3 workers, 6 for peaks"]
        ] },
        "Measure the seconds per page on a sample of your own documents before you trust any of these numbers. A backfill changes the math: a million old documents at the same mix is about 1,100 worker hours, so 50 workers take about a day.",
        { title: "One example of an OCR service: Amazon Textract", items: [
          "Synchronous calls handle single-page documents in near real time. Larger, multipage documents go through asynchronous calls, which start a job and return the results later. [[tx_how]]",
          "Each line and word comes back with a confidence score, and each word is marked as printed or handwriting, which is what a rule for the review queue can use. [[tx_lines]]"
        ] }
      ],
      breaks: [
        "Retrying a password-protected file forever, so it ties up a worker and floods the alerts.",
        "No content hash, so a file sent twice is processed and paid for twice.",
        "Overwriting results with no extractor version, so nobody can tell which documents a better extractor would change.",
        "Sending every page to OCR, including pages that already carry their text, which is slower and can add errors."
      ],
      checks: [
        "**OCR** (optical character recognition): reading text from an image of a page.",
        "**Text layer**: the text stored inside a digital PDF, readable without OCR.",
        "**Content hash**: a fingerprint of a file's bytes, such as SHA-256. The same bytes always give the same hash.",
        "**Review queue**: where documents wait for a person, with the reason they stopped."
      ],
      next: [
        { q: "How many workers do you need?", a: "Measure seconds per page on a sample, apart for OCR pages and text pages. With 20,000 documents a day, 6 pages each, 30% scanned, 2 seconds per OCR page and 0.1 second per text page, that is about 22 worker hours a day, so about 3 workers over an 8 hour day and 6 for peaks." },
        { q: "The same file arrives twice, then a corrected copy.", a: "The first repeat has the same hash, so log the arrival and skip the work. The corrected copy has a new hash, so it is a new document. Link it to the earlier one by the source's own id, such as the invoice number, and mark the old one replaced." },
        { q: "The extractor improves. What do you rerun?", a: "Only documents whose results came from an older version, and first a sample of them, with old and new output side by side. Keep both versions until the new one is checked, then point the current view at it, so a bad release can be undone." },
        { q: "How do you know the extraction is good?", a: "Track the share of pages sent to review and the average confidence by source each day, and alert on a jump. Check a small sample by hand each week, and add rules the fields must pass, such as line items that add up to the invoice total." }
      ],
      s: "tx_how tx_lines b_aced_list",
      terms: ["pipe-idempotency"],
      see: "aieng#t-d-docs aieng#t-r-fresh" },

    { id: "thlayout", group: "takehome", imp: "more", title: "A data take-home: what they ask and how to lay it out",
      why: "Six data take-homes in our count, such as CSV files into a database at Hinge Health [[b_gd_hinge]], a project judged like real work at Datadog [[b_gd_datadog]], and a 48 hour pipeline at Machina Labs [[b_gd_machina]].",
      what: "Most data take-homes ask you to read files, clean them, load them into a database or tables, and answer questions on the result. They are graded like real work: a clear layout, tests, lint and formatting, and a README that says how to run it and what you assumed.",
      q: "Walk me through how you structured your take-home.",
      a: "I split it the way a real pipeline is split: extract, transform, load, and a small command that runs them in order. Each step is a plain function with one job, so it can be tested alone. The transform functions take rows in and give rows out, with no database or files inside them, which keeps the tests fast. The load step is the only part that touches the database, and it runs in one transaction, so a failure leaves nothing half loaded. Rows that fail a rule go to a rejects table with the line number and the reason, instead of stopping the run or vanishing. Running it twice gives the same result, because it upserts on the business key. The tests cover each field's rules, the rejects, and a rerun. A linter and formatter, here Ruff, keep the style consistent. The README says how to install and run it in three commands, what I assumed where the brief was unclear, what I would add with more time, and what would change at a hundred times the data. I kept the scope to what the brief asked, and listed the extras instead of building them.",
      short: "I split it like a real pipeline: extract, transform and load, plus one command that runs them. Transform functions take rows in and give rows out, so tests are fast, and the load is one transaction with an upsert, so a rerun changes nothing. Bad rows go to a rejects table, Ruff keeps the style, and the README gives the run commands, my assumptions, and what changes at 100 times the data.",
      points: ["**Pipeline layout.** Extract, transform and load as plain functions with one job each, run by one small command.", "**Pure transforms.** Rows in, rows out, with no files or database inside, so tests run fast.", "**Safe load.** One transaction, an upsert on the business key, and a rejects table with line and reason.", "**Tests and Ruff.** Tests for each rule, the rejects and a rerun; Ruff for lint and formatting.", "**README.** Three commands to run it, assumptions, next steps, and what changes at 100 times the data."],
      basis: "frame",
      more: [
        { title: "A layout a reviewer can read in a minute", code: "orders_pipeline/\n  README.md            how to run, assumptions, what I would do next\n  pyproject.toml       dependencies and [tool.ruff] settings\n  src/orders/\n    extract.py         read CSV or JSON into dicts\n    transform.py       pure functions: parse, validate, dedupe\n    load.py            one transaction, upsert, rejects table\n    cli.py             runs the three steps in order\n  tests/\n    test_transform.py  one test per rule\n    test_load.py       a temporary database, and a rerun\n  data/sample.csv      a tiny input for the tests" },
        { title: "What the reports say reviewers look for", head: ["They named", "Show it with"], rows: [
          ["Documentation", "A README: run in three commands, assumptions, next steps"],
          ["Unit tests", "A test per rule, and a rerun test"],
          ["Formatting", "`ruff format` and `ruff check` both clean"],
          ["Scale", "A paragraph on what changes at 100 times the data"]
        ] },
        "Ruff is one tool that replaces Flake8, Black and isort. `ruff check` finds problems, `ruff check --fix` fixes the safe ones, and `ruff format` formats the code. Its settings go under `[tool.ruff]` in pyproject.toml. [[ruff]] [[ruff_tut]]"
      ],
      breaks: [
        "One long script with no functions, so nothing can be tested alone.",
        "Building extras the brief did not ask for, and running out of time on what it did ask.",
        "No README, or one that does not say how to run the code.",
        "Silent assumptions, which the reviewer then finds as bugs."
      ],
      checks: [
        "**Pure function**: its output depends only on its input, with no files or database inside.",
        "**Linter and formatter**: tools that find problems and fix style. Ruff does both.",
        "Prepare: build one small template like this before any take-home, so the layout costs no time on the day."
      ],
      next: [
        { q: "Why no orchestrator, such as Airflow, in the take-home?", a: "The brief asked for a pipeline, not a platform, and a plain command is easier to run and review. The README says how the steps would map to Airflow tasks." },
        { q: "How long did you spend?", a: "Say the truth and how you split it, for example a third on understanding and design, a third on code, and a third on tests and the README." },
        { q: "What did you leave out?", a: "Name it, as the README does: for example a scheduler, a cloud deploy, or performance tests, and why each was out of scope." }
      ],
      s: "ruff ruff_tut b_gd_hinge b_gd_uplight b_gd_datadog b_gd_machina b_gd_torqata b_dd_dbx",
      terms: ["pytest-fixture"],
      see: "bi#t-takehome se#t-takehome" },

    { id: "thload", group: "takehome", imp: "more", title: "Load a CSV or nested JSON safely",
      why: "Three of the six data take-homes in our count start here: CSV files into a database at Hinge Health [[b_gd_hinge]], nested JSON in PySpark at Databricks [[b_dd_dbx]], and a simple PySpark pipeline at Uplight [[b_gd_uplight]].",
      what: "Read with a real parser, check each row, keep the rejects with a reason, load in one transaction with placeholders, and upsert so a rerun changes nothing. For nested JSON in PySpark, declare the schema, pick nested fields by path, flatten arrays with an outer explode so records with an empty array are not lost, and write Parquet partitioned by date.",
      q: "Show how you would load a CSV file of orders into a database safely.",
      a: "I read the file with csv.DictReader, so quoted commas and the header are handled for me, and I take the line number from the reader (`line_num`), because a blank line or a line break inside quotes would throw off my own count. Each row goes through a parse function that returns either a clean row or a reason, such as a missing order id or an amount that is not a number. Clean rows and rejects are kept apart. Then I load in one transaction: in Python's sqlite3, a with block on the connection commits if everything works and rolls back if anything fails. The insert uses placeholders, never string formatting, so a value with a quote in it cannot break the SQL. It is an upsert on the order id, so when the file has the same order twice, the later row wins, and a rerun changes nothing. Rejects go to their own table with the file name, line number, reason and the raw row, and I delete that file's old rejects first, so a rerun does not double them either. In my test, two runs both gave three good rows and two rejects, and the orders table held two orders worth 36 dollars and 50 cents.",
      short: "I read it with csv.DictReader, and a parse function returns either a clean row or a reason, such as a missing order id. The load is one transaction with placeholders, never string formatting, and an upsert on the order id, so the later duplicate wins and a rerun changes nothing. Rejects go to their own table with the line number, reason and raw row, after deleting that file's old rejects.",
      points: ["**Real parser.** csv.DictReader handles quoted commas and the header; take the line from `reader.line_num`.", "**Parse or reject.** Each row becomes a clean row or a reason, kept apart.", "**One transaction.** In Python's sqlite3, a `with` block on the connection commits on success and rolls back on any error.", "**Placeholders and upsert.** No string formatting; an upsert on order id makes a rerun change nothing.", "**Rejects table.** File, line number, reason and raw row, with the file's old rejects deleted first."],
      basis: "sample",
      more: [
        { title: "The loader (tested with Python 3.14 and SQLite)", code: "import csv, io, json, math, sqlite3\n\ndef parse(row):\n    \"\"\"Return (clean_row, None) or (None, reason).\"\"\"\n    if not row[\"order_id\"]:\n        return None, \"missing order_id\"\n    try:\n        order_id = int(row[\"order_id\"])\n    except ValueError:\n        return None, \"order_id is not a whole number\"\n    try:\n        amount = float(row[\"amount\"])\n    except (TypeError, ValueError):  # a short row gives None\n        return None, \"amount is not a number\"\n    if not math.isfinite(amount):  # \"nan\" and \"inf\" pass float()\n        return None, \"amount is not a number\"\n    return (order_id, row[\"customer_id\"], amount, row[\"ordered_at\"]), None\n\ndef load(con, text, source):\n    good, bad = [], []\n    reader = csv.DictReader(io.StringIO(text))\n    for row in reader:\n        clean, reason = parse(row)\n        if clean:\n            good.append(clean)\n        else:\n            bad.append((source, reader.line_num, reason, json.dumps(row)))\n    with con:  # one transaction: commit on success, roll back on error\n        con.executemany(\n            \"insert into orders (order_id, customer_id, amount, ordered_at) \"\n            \"values (?, ?, ?, ?) on conflict(order_id) do update set \"\n            \"customer_id = excluded.customer_id, amount = excluded.amount, \"\n            \"ordered_at = excluded.ordered_at\", good)\n        con.execute(\"delete from rejects where source = ?\", (source,))\n        con.executemany(\"insert into rejects values (?, ?, ?, ?)\", bad)\n    return len(good), len(bad)" },
        { title: "What the test showed (tested)", head: ["Check", "Run 1", "Run 2"], rows: [
          ["Good rows, rejected rows", "3, 2", "3, 2"],
          ["Orders in the table", "2, worth $36.50", "2, worth $36.50"],
          ["Rejects kept", "Line 3, amount is not a number. Line 6, missing order_id", "The same 2, not 4"],
          ["Order 3, in the file twice", "$16.50, the later row", "$16.50"]
        ] },
        "Python's sqlite3 docs say to use placeholders, not string formatting, for values, and that `with con:` commits or rolls back but does not close the connection. [[py_sqlite]] SQLite's upsert is `ON CONFLICT ... DO UPDATE`, with `excluded.` naming the new row. [[sqlite_upsert]]",
        { title: "Nested JSON: keep the orders that have no items (tested in plain Python)", items: [
          "Three orders: one with 2 items, one with an empty list, one with no list. Flattening like `explode` gave 2 rows, both from the first order. Flattening like `explode_outer` gave 4 rows and kept all 3 orders, with empty item columns for the other two (tested).",
          "In PySpark, `explode_outer` returns null instead of dropping the row when the array or map is null or empty. [[spark_explode]]"
        ] },
        { title: "The nested JSON in PySpark (checked against the docs, not run)", code: "from pyspark.sql import functions as F\n\n# A declared schema: no extra pass over the files to guess types, the same\n# types every run, and a column that keeps the lines Spark cannot parse.\nSCHEMA = \"\"\"\n  order_id BIGINT,\n  ordered_at TIMESTAMP,\n  customer STRUCT<id: STRING, state: STRING>,\n  items ARRAY<STRUCT<sku: STRING, qty: INT, price: DOUBLE>>,\n  _corrupt_record STRING\n\"\"\"\n\ndef read_orders(spark, path):\n    # JSON Lines, one order per line. cache() so the bad lines can be\n    # queried by the corrupt record column.\n    return spark.read.json(path, schema=SCHEMA, mode=\"PERMISSIVE\").cache()\n\ndef flatten(orders):\n    good = orders.where(F.col(\"_corrupt_record\").isNull())\n    return (good\n        .select(\"order_id\",\n                F.to_date(\"ordered_at\").alias(\"order_date\"),\n                F.col(\"customer.id\").alias(\"customer_id\"),\n                F.col(\"customer.state\").alias(\"state\"),\n                F.explode_outer(\"items\").alias(\"item\"))  # keeps orders with no items\n        .select(\"order_id\", \"order_date\", \"customer_id\", \"state\",\n                F.col(\"item.sku\").alias(\"sku\"),\n                F.col(\"item.qty\").alias(\"qty\"),\n                (F.col(\"item.qty\") * F.col(\"item.price\")).alias(\"line_amount\")))\n\ndef run(spark, src, dst, rejects_dst):\n    orders = read_orders(spark, src)\n    good = orders.where(F.col(\"_corrupt_record\").isNull())\n    flat = flatten(orders)\n    # no order may be lost in the flatten\n    if (flat.select(\"order_id\").distinct().count()\n            != good.select(\"order_id\").distinct().count()):\n        raise ValueError(\"orders were lost in the flatten\")\n    (flat.write.mode(\"overwrite\")\n        .option(\"partitionOverwriteMode\", \"dynamic\")  # only the dates in this batch\n        .partitionBy(\"order_date\")\n        .parquet(dst))\n    (orders.where(F.col(\"_corrupt_record\").isNotNull())\n        .select(\"_corrupt_record\")\n        .write.mode(\"overwrite\").parquet(rejects_dst))", note: "Given a schema, the reader skips the extra pass it makes over the input to work out the types. [[spark_readjson]] The schema can be a DDL string, with STRUCT and ARRAY types written as shown. [[spark_types]] In PERMISSIVE mode, the default, a line that cannot be parsed keeps its text in `_corrupt_record`, if the schema has that column. [[spark_json]] Spark refuses a query on raw JSON that uses only that column, so the reader caches first. [[spark_migr]] A dot in a column name reaches into a struct, the short form of `getField`. [[spark_getfield]] Dynamic overwrite replaces only the dates this batch writes. The default, static, first deletes every partition that matches, which for a plain overwrite is every date. [[spark_conf]] [[spark_partby]]" },
        { title: "A test with a local SparkSession (checked against the docs, not run)", code: "# test_orders.py, run with pytest\nimport pytest\nfrom pyspark.sql import SparkSession\nfrom pyspark.testing.utils import assertDataFrameEqual\nfrom orders import read_orders, flatten\n\n@pytest.fixture(scope=\"session\")\ndef spark():\n    s = SparkSession.builder.master(\"local[1]\").appName(\"tests\").getOrCreate()\n    yield s\n    s.stop()\n\ndef test_flatten_keeps_orders_without_items(spark, tmp_path):\n    src = tmp_path / \"orders.json\"\n    src.write_text(\n        '{\"order_id\": 1, \"ordered_at\": \"2026-11-02T10:00:00\", '\n        '\"customer\": {\"id\": \"C1\", \"state\": \"VA\"}, '\n        '\"items\": [{\"sku\": \"A\", \"qty\": 2, \"price\": 5.0}, '\n        '{\"sku\": \"B\", \"qty\": 1, \"price\": 3.5}]}\\n'\n        '{\"order_id\": 2, \"ordered_at\": \"2026-11-02T11:00:00\", '\n        '\"customer\": {\"id\": \"C2\", \"state\": \"MD\"}, \"items\": []}\\n'\n        '{\"order_id\": 3, \"ordered_at\": \"2026-11-03T09:00:00\", '\n        '\"customer\": {\"id\": \"C1\", \"state\": \"VA\"}}\\n'\n        'not json\\n')\n    orders = read_orders(spark, str(src))\n    got = flatten(orders).select(\"order_id\", \"sku\", \"line_amount\")\n    expected = spark.createDataFrame(\n        [(1, \"A\", 10.0), (1, \"B\", 3.5), (2, None, None), (3, None, None)],\n        \"order_id BIGINT, sku STRING, line_amount DOUBLE\")\n    assertDataFrameEqual(got, expected)  # row order is ignored by default\n    assert orders.where(\"_corrupt_record is not null\").count() == 1", note: "Spark's testing guide builds the session in a pytest fixture and compares DataFrames with `assertDataFrameEqual`, which ignores row order unless `checkRowOrder` is set. [[spark_testing]] [[spark_assert]] `master(\"local[1]\")` runs Spark locally with one core. [[spark_master]] The expected rows were worked by hand: order 1 gives 2 x 5.0 = 10.0 and 1 x 3.5 = 3.5, orders 2 and 3 keep one row each with empty item columns, and the bad line is the one reject. pyspark and Java were not available here, so neither file was run." }
      ],
      breaks: [
        "Splitting lines on commas by hand, which breaks on a quoted comma.",
        "Building SQL with f-strings, which breaks on a quote and invites SQL injection.",
        "Committing row by row, so a failure leaves half a file loaded.",
        "`explode` on an array that can be empty, which drops whole records without a word.",
        "Rejecting a row without keeping its raw text, so nobody can see what came in or replay it after a fix."
      ],
      checks: [
        "**Placeholder**: a `?` in the SQL that the driver fills with a value safely.",
        "**Transaction**: a group of writes that all happen or none do.",
        "**explode and explode_outer**: one row per array element. The outer one keeps rows whose array is empty or null.",
        "**Declared schema**: the column names and types you give the reader, instead of letting it guess.",
        "**Partitioned write**: one folder per value of a column, such as `order_date=2026-11-02`, so a reader or a rerun touches only the dates it needs."
      ],
      next: [
        { q: "The file is 50 GB. What changes?", a: "Stream it in chunks instead of reading it all, load each chunk in its own transaction, and record the last line done, or use the database's bulk loader. Past one machine, the same steps run in Spark." },
        { q: "Now do the nested JSON part in PySpark.", a: "Read it with a declared schema, so the types are fixed and bad lines land in a corrupt record column. Pick nested fields by path, such as `customer.id`, flatten the items with `explode_outer`, and write Parquet partitioned by order date, overwriting only the dates in the batch. Before writing, check that the distinct orders after the flatten match the distinct orders before it. [[spark_readjson]] [[spark_explode]]" },
        { q: "How do you test it?", a: "Unit tests for the parse function, one per rule, and a load test that uses pytest's `tmp_path` and runs twice to prove a rerun changes nothing. For the PySpark part, a fixture starts one local SparkSession for the whole test run, and each test builds a few rows and compares the result with `assertDataFrameEqual`. [[pytest_tmp]] [[spark_testing]]" },
        { q: "Which analysis questions would you expect on the flat output?", a: "Totals by a nested field, such as revenue by product, and counts of records with no children, which is why the outer flatten matters." }
      ],
      s: "py_sqlite sqlite_upsert spark_explode spark_readjson spark_json spark_types spark_migr spark_getfield spark_conf spark_partby spark_testing spark_assert spark_master pytest_tmp b_gd_hinge b_dd_dbx b_gd_uplight",
      terms: ["py-csv-dictreader", "upsert", "pytest-fixture", "pipe-idempotency"] },

    { id: "threview", group: "takehome", imp: "more", title: "The review call, and \"it would not scale\"",
      why: "Uplight's take-home led to a call to present the work and change it live [[b_gd_uplight]]. Machina Labs' only feedback on a 48 hour pipeline was that it would not scale [[b_gd_machina]].",
      what: "Expect to walk through your choices, change something live, and say what breaks at a larger size. Prepare a two minute tour, a few small changes you could make on the spot, and a paragraph on scale with numbers.",
      q: "Your solution loads everything into memory. What happens at a hundred times the data?",
      a: "It would stop working, and I would say so plainly, then say where it breaks first and what I would change. Today the script reads the whole file into a list, transforms it, and loads it in one transaction. At a hundred times the size, say from 50 MB to 5 GB, memory is the first limit, then the single transaction, which holds its locks for the whole load, then the run time. The first change is to stream: read in chunks, transform each chunk, and load each in its own transaction, with a record of the last chunk done, so a failure restarts from there and not from zero. The rules do not change, because the transform functions take rows in and give rows out. If the data keeps growing past one machine, the same functions map onto Spark or a warehouse's bulk load: files land in storage by date, and the load overwrites one partition at a time, so it stays safe to rerun. I would also say what I would measure: rows per second for each step, and memory at its peak. I kept it simple on purpose for the take-home, and the README says so.",
      short: "It would stop working, and I would say so plainly: at 5 GB instead of 50 MB, memory breaks first, then the single transaction, then the run time. The first fix is to stream: read, transform and load in chunks, each in its own transaction, with a record of the last chunk done. The transform rules do not change, and past one machine they map onto Spark or a warehouse's bulk load.",
      points: ["**Say it plainly.** Admit it breaks, then say where first and what you would change.", "**Order of limits.** Memory first, then the single transaction holding locks, then run time.", "**Stream in chunks.** Load each chunk in its own transaction and record the last one done.", "**Same rules.** Transform functions take rows in and out, so they move to Spark or a bulk load.", "**Measure.** Rows per second for each step, and peak memory."],
      basis: "sample",
      more: [
        { title: "A two minute tour for the call", items: [
          "What the brief asked, in one sentence, and one assumption you made.",
          "The flow: extract, transform, load, as three boxes.",
          "One design choice and its trade-off, such as the upsert on the key.",
          "How you tested it, and one bug the tests caught.",
          "What you would do next, and what changes at 100 times the data."
        ] },
        { title: "Live changes to be ready for", head: ["They ask", "You change"], rows: [
          ["Add a column", "The schema, the parse function and one test"],
          ["Reject rows with a negative amount", "One rule in the parse function, and one test"],
          ["Read a second file format", "A new extract function; transform and load stay"],
          ["Make it incremental", "A watermark or a list of files done; the upsert already makes reruns safe"]
        ] },
        "If the brief gives no size, ask, or write your assumption in the README. The Machina Labs candidate got only the words \"would not scale\" back, so the README should answer that before anyone asks."
      ],
      breaks: [
        "Defending the code instead of saying where it breaks.",
        "Claiming it scales, with no number.",
        "Rewriting the whole thing live, instead of one small tested change.",
        "Not knowing your own code a week later. Reread it before the call."
      ],
      checks: [
        "**Streaming in chunks**: reading and loading a piece at a time, so memory stays flat.",
        "**Checkpoint**: a record of the last piece done, so a restart picks up there.",
        "Prepare: a scale paragraph with three numbers: today's size, the size where it breaks, and the first fix."
      ],
      next: [
        { q: "Why didn't you build it to scale from the start?", a: "The brief's data fit in memory, and simple code is easier to review and test. I wrote down where it breaks and the first change, so the choice was on purpose." },
        { q: "Change it live to reject negative amounts.", a: "Add one check to the parse function that returns a reason, add one test with a negative amount, run the tests, then run the pipeline. Talk while you type." },
        { q: "What would you monitor in production?", a: "Rows in, rows loaded, rows rejected, and run time per step, with an alert when rejects jump or a run is late. More checks are in \"Data quality checks\"." }
      ],
      s: "b_gd_uplight b_gd_machina",
      terms: ["pipe-idempotency"],
      see: "bi#t-takehome" }
  ]);
})();
