// Data engineer interviews, part 2: the quick review (one sheet) and the method for modeling, pipeline and data design questions.
(function () {
  var G = window.INTERVIEW.dataeng;

  G.ideas = [
    { same: "bi#star", imp: "more", t: "Say the grain before any column", d: "The grain is what one row of a fact table means, such as \"one row per trip\". Kimball's four steps are: pick the business process, declare the grain, then the dimensions, then the facts. A candidate who modeled a delivery marketplace gave the same tip: state each table's grain first. [[kb_4step]] [[b_ph_instacart]]" },
    { same: "dataeng#method", imp: "more", t: "The model is followed by SQL on your own model", d: "In a reported Meta loop, each technical hour opened with a product question, then a data model for that product, then SQL and Python questions on the model you drew. Pick keys you can join on quickly. [[b_aced_meta1]]" },
    { same: "dataeng#daily", imp: "more", t: "Every load must be safe to run twice", d: "Idempotent means a second run gives the same result as the first. Delete and insert one day's partition in one transaction, or merge on a key. In our test, a plain INSERT run twice left 6 rows and $160 instead of 2 rows and $50. [[af_best]] [[b_lc_amzn]]" },
    { same: "bi#incremental", imp: "more", t: "Late data needs a lookback window", d: "Events can arrive days after they happened. Reload the last few days on every run, or use dbt's `>=` filter with a lookback such as 3 days. Say how far back you look and why. [[dbt_inc]]" },
    { same: "dataeng#bridge", imp: "more", t: "A bridge table needs a weighting factor", d: "A bridge table links many rows to many rows, such as one shared trip to two riders. Grouping by the many side double counts unless each bridge row carries a share that adds up to 1. In our test, the naive sum was $167 and the true total $137. [[kb_bridge]] [[kb_166]]" },
    { same: "dataeng#scd2", imp: "more", t: "Type 2 keeps history with a new row", d: "A type 2 dimension adds a row when an attribute changes, with a new surrogate key (a key the warehouse makes up) and valid from and valid to dates. Facts point to the key that was current when they happened. [[kb_type2]]" },
    { same: "dataeng#active", imp: "more", t: "Distinct counts do not add up", d: "Daily active users of 2, 2 and 2 can be 3 weekly users, not 6. Keep the user ids, or keep HyperLogLog states (small summaries that estimate a distinct count), which can be merged across days. Snowflake's average error is about 1.6%. [[sf_hll]]" },
    { same: "dataeng#snowflake", imp: "more", t: "Snowflake skips data by micro-partition", d: "Snowflake stores a table in micro-partitions of 50 to 500 MB of uncompressed data and keeps each column's value range for each one. A filter on a well-clustered column skips most of them. Check partitions scanned against partitions total in the query profile. [[sf_micro]] [[sf_profile]]" },
    { same: "dataeng#snowflake", imp: "more", t: "Each warehouse size up doubles the credits per hour", d: "X-Small uses 1 credit an hour, Small 2, Medium 4, and so on, billed per second with a 60-second minimum each time it starts. A larger warehouse helps big scans and spilling. It is not necessarily faster for small queries. More users at once call for a multi-cluster warehouse. [[sf_wh]]" },
    { same: "dataeng#sfchange", imp: "more", t: "Time Travel and clones undo mistakes", d: "`AT` and `BEFORE` read a table as it was at a time, an offset or a statement. Default retention is 1 day, and up to 90 days on Enterprise edition. A zero-copy clone shares the original's storage until one of them changes. [[sf_atbefore]] [[sf_tt]] [[sf_clonestore]]" },
    { same: "bi#incremental", imp: "more", t: "dbt incremental: filter, key, and a full refresh plan", d: "`is_incremental()` is true only when the table exists, the model is incremental, and no full refresh was asked for. Without a `unique_key`, most adapters only append. `--full-refresh` rebuilds from scratch. [[dbt_inc]]" },
    { same: "dataeng#spark", imp: "more", t: "In Spark, the shuffle is the cost", d: "A wide transformation (a join, a group by) moves rows between machines over the network. Avoid it with a broadcast join when one side is small: the default limit is 10 MB. Adaptive query execution, on by default since Spark 3.2, fixes some skew and join choices at run time. [[spark_rdd]] [[spark_tune]]" },
    { same: "dataeng#kafka", imp: "more", t: "Kafka keeps order only inside a partition", d: "Messages with the same key go to the same partition, and order is kept within it. In a consumer group, each partition is read by one consumer, so the partition count caps the readers. [[kafka_intro]] [[kafka_design]]" },
    { same: "dataeng#kafka", imp: "more", t: "At-least-once plus idempotent writes is the usual answer", d: "Process then commit the offset gives at-least-once: nothing is lost, but a crash can repeat a message. Make the write idempotent, such as an upsert on an event id, and the repeat does no harm. Kafka's transactions give exactly once only from Kafka to Kafka; into another database, store the offset in the same transaction as the output. [[kafka_design]]" },
    { same: "dataeng#airflow", imp: "more", t: "Retries are for errors that pass", d: "Airflow retries a failed task after `retry_delay`, 300 seconds by default. Raise `AirflowFailException` to fail without retrying, for example on bad credentials. A task that can run twice safely is what makes retries harmless. [[af_sdk]] [[af_tasks]]" },
    { same: "dataeng#airflow", imp: "less", t: "Sensors in reschedule mode free the worker", d: "A sensor waits for something, such as a file. In poke mode it holds a worker slot the whole time. In reschedule mode it holds one only while it checks. [[af_sensors]]" },
    { same: "bi#quality", imp: "more", t: "Test the data, not only the code", d: "dbt has four generic tests: unique, not_null, accepted_values and relationships. Add freshness (is the newest row recent?) and volume (are there about as many rows as on a normal day?). Great Expectations runs suites of checks from a checkpoint and can send alerts. [[dbt_tests]] [[gx]]" },
    { same: "dataeng#contracts", imp: "less", t: "Schema changes need a rule", d: "Schema Registry's default rule is BACKWARD: consumers on the new schema can read data written with the last one. Deleting a field, or adding one with a default, keeps that rule. dbt model contracts stop a build when a column's name or type changes. [[sr_evo]] [[dbt_contract]]" },
    { same: "dataeng#lakehouse", imp: "more", t: "Medallion layers are a convention", d: "Bronze holds raw data as it arrived, silver holds cleaned and deduplicated data, and gold holds tables shaped for reports. Databricks calls it a recommended best practice but not a requirement. [[dbx_medal]] [[b_aced_amzn]]" },
    { same: "dataeng#scale", imp: "less", t: "Partition only big tables", d: "Databricks advises not to partition tables under 1 TB, and to keep at least 1 GB in each partition. Too many small partitions make many small files, which slows reads. [[dbx_part]]" },
    { same: "dataeng#retention", imp: "more", t: "Design rounds start with numbers", d: "600 million events a day is about 7,000 a second on average. Say the average, plan for peaks of several times it, and work out the storage for the time it is kept. This turns a vague round into choices you can defend. [[b_dd_uber]]" },
    { same: "dataeng#thlayout", imp: "more", t: "A take-home is judged like real work", d: "Reports name code, documentation, unit tests and formatting, and one candidate was turned down because the solution would not scale. Ship a README that says how to run it, what you assumed, and what you would change at 100 times the data. [[b_gd_datadog]] [[b_gd_machina]]" }
  ];

  G.method = {
    intro: "One method for three kinds of question: \"model this product\", \"design this pipeline\" and \"design this data system\". Interviewers grade the order of your answer as much as its content. Say each step out loud before you draw.",
    steps: [
      { imp: "more", t: "Ask what the data is for", d: "Who uses it, the 3 to 5 questions it must answer, and how fresh it must be: daily, hourly or within seconds. Two minutes here decides every later choice." },
      { imp: "more", t: "Name the process and say the grain", d: "\"The business process is taking a trip. The grain is one row per completed trip.\" Add a second fact table for a second process, such as ride requests." },
      { imp: "more", t: "List the dimensions and the facts", d: "Dimensions describe (who, what, where, when). Facts are numbers you add up. Mark which dimension attributes change over time and whether you keep that history (type 2) or overwrite it (type 1)." },
      { imp: "more", t: "Do the numbers", d: "Rows a day, bytes a row, how long it is kept, and growth. This tells you whether one table on one database is fine or you need partitions, clustering or a stream." },
      { imp: "more", t: "Draw the flow in layers", d: "Source, raw landing (bronze), cleaned (silver), tables for reports (gold). Say batch or stream for each step, and why the freshness need from step 1 calls for it." },
      { imp: "more", t: "Make it safe to rerun", d: "Idempotent writes (overwrite a partition or merge on a key), a dedupe key, a lookback for late data, and how you would backfill a month." },
      { imp: "more", t: "Say how you know it works", d: "Tests on keys and values, freshness and volume checks, an owner and an alert for each. End with one trade-off you made and what you would change at 10 times the size." }
    ],
    table: { title: "Where to spend the time", head: ["Question", "Spend most time on", "Keep short"], rows: [
      ["Model this product", "Grain, keys, type 2 choices, one SQL query on the model", "Tool names"],
      ["Design this pipeline", "Reruns, late data, backfill, tests and alerts", "Drawing every box"],
      ["Design this data system", "Numbers, storage layout, batch or stream, cost", "Exact settings"],
      ["Review of your take-home", "Why each choice, and what breaks at scale", "Reading your code line by line"]
    ], note: "From the rounds in our count: product model rounds at Meta and Instacart, pipeline rounds at Amazon and DoorDash, design rounds at Uber and Netflix, and take-home reviews at Uplight and Machina Labs." },
    phrases: [
      "Before I draw tables, who uses this, and which three questions must it answer?",
      "The grain of this fact table is one row per trip.",
      "I will store the price paid on the fact, because the list price can change after the booking.",
      "This load overwrites one day's partition, so a rerun gives the same result.",
      "Events up to three days late are picked up by a lookback window on every run.",
      "Six hundred million events a day is about seven thousand a second on average, so I plan for peaks of several times that.",
      "I would alert on freshness and row counts, not only on a failed task.",
      "If this grew ten times, the first thing I would change is the partition and clustering layout."
    ],
    tip: "Say the grain out loud within the first two minutes of any modeling question. Then offer one SQL query on your own model before they ask for it, because reported loops follow the model with SQL on it. [[b_aced_meta1]] [[b_dd_meta]]"
  };
})();
