// Data engineer interviews, part 5: the tools. Snowflake (a query that slowed as the table grew; streams, tasks, Snowpipe,
// Time Travel, clones and sharing), dbt incremental models, Spark, Kafka, and the lakehouse with its medallion layers.
// Vendor facts were checked on the vendors' pages on 2026-12-23. Snowflake, dbt and Spark code was not run.
// Kept out on purpose (another part of the site covers them): MapReduce internals, MSK, Dataset against DataFrame
// against RDD, merge on read against copy on write, and Lake Formation. The one Hadoop follow-up in spark is only about
// when to choose it. Azure Data Factory gets one follow-up and one term in dbtinc, at awareness level.
(function () {
  var G = window.INTERVIEW.dataeng;
  G.topics = (G.topics || []).concat([
    { id: "snowflake", group: "tools", imp: "more", title: "Snowflake: why a query slowed as the table grew",
      why: "Snowflake, the company, asked to diagnose analytical queries that slowed as tables grew from 10 GB to 2 TB (DE-006). Clustering, and how to make a query faster, came up in data engineer (Snowflake) interviews (DE-072), and architecture in a Snowflake basics round (DE-073). Snowflake is named in 5 of our 8 saved data engineer postings. [[b_dd_snow]] [[b_gd_snowde]] [[b_gd_snowcons]]",
      what: "Snowflake keeps data in micro-partitions with metadata on each column's range, and skips the ones a filter rules out. A table that grew in load order prunes well on the load date and badly on anything else. The query profile shows which problem you have.",
      q: "Queries slowed down as a table grew from 10 GB to 2 TB. How do you find out why?",
      a: "I would open the query profile of a slow query and look at three things. First, partitions scanned against partitions total. Snowflake stores a table in micro-partitions of 50 to 500 MB of uncompressed data, keeps each column's value range for each one, and skips those a filter rules out. At 10 GB a full scan was cheap; at 2 TB it is not. If the query filters on customer or region, and the table was loaded in date order, every micro-partition holds every region, so nothing is skipped. Second, bytes spilled to local or remote storage, which means the warehouse ran out of memory; a larger warehouse or a smaller query fixes that. Third, a join whose output is far larger than its inputs, an exploding join, which means a missing join condition or duplicate keys. Then the fix follows the cause. For pruning, a clustering key on the common filter, such as the date and then the region, keeps similar rows together. Reclustering runs in the background and costs credits, so it pays off on large tables with a steady filter.",
      short: "I open the query profile of a slow query and check three things. Partitions scanned close to the total means no pruning, as when a table loaded in date order is filtered on region. Bytes spilled means the warehouse ran out of memory, and a join with far more rows out than in is an exploding join. The fix follows the cause, such as a clustering key on the common filter.",
      points: ["**Query profile first.** Read it before making the warehouse bigger.", "**Pruning.** Partitions scanned near the total means the filter skips nothing, as with date-ordered loads filtered on region.", "**Spilling.** Bytes spilled to local or remote storage means too little memory: a larger warehouse or smaller query.", "**Exploding join.** Far more rows out than in points to a missing join condition or duplicate keys.", "**Cluster for pruning.** A clustering key on the common filter, such as date then region, costs credits to maintain."],
      basis: "know",
      more: [
        { title: "Read the query profile", head: ["You see", "It means", "Try"], rows: [
          ["Partitions scanned close to the total", "No pruning on this filter", "A clustering key, or filter on the clustered column"],
          ["Bytes spilled to local or remote storage", "Not enough memory", "A larger warehouse, or smaller pieces of work"],
          ["A join with far more rows out than in", "An exploding join", "Fix the join keys, or dedupe first"],
          ["Long queue time, short run time", "Too many queries at once", "A multi-cluster warehouse"]
        ] },
        "The query profile shows partitions scanned and total, bytes spilled, and exploding joins. [[sf_profile]]",
        { title: "Check and set clustering (checked against the docs, not run)", code: "select system$clustering_information('sales', '(to_date(sold_at), region)');\n\nalter table sales cluster by (to_date(sold_at), region);", note: "A smaller clustering depth is better. Use at most 3 or 4 columns, the lower cardinality ones first, and cluster on the date of a timestamp, not the timestamp itself. Reclustering runs on its own and uses credits. [[sf_ckey]] [[sf_micro]]" },
        { title: "Warehouse sizes and credits per hour (standard warehouses, first generation)", head: ["Size", "Credits per hour"], rows: [
          ["X-Small", "1"], ["Small", "2"], ["Medium", "4"], ["Large", "8"], ["X-Large", "16"]
        ] },
        "Billing is per second, with a 60-second minimum each time a warehouse starts. Snowflake's own page says a larger warehouse is not necessarily faster for small, basic queries. [[sf_wh]]"
      ],
      breaks: [
        "Making the warehouse bigger before reading the profile.",
        "A clustering key on a column with a huge number of values, such as a raw timestamp or an id.",
        "Clustering a small table, or one whose queries filter on many different columns."
      ],
      checks: [
        "**Micro-partition**: a block of 50 to 500 MB of uncompressed data, with metadata on each column.",
        "**Pruning**: skipping the micro-partitions a filter rules out.",
        "**Clustering depth**: how much micro-partitions overlap on a column. Smaller is better.",
        "**Spilling**: writing to disk when memory runs out."
      ],
      next: [
        { q: "Explain clustering in Snowflake.", a: "Data is stored in the order it was loaded. A clustering key tells Snowflake to keep rows with similar key values in the same micro-partitions, and to recluster in the background, which costs credits. It pays off on multi-terabyte tables whose queries share a filter. [[sf_ckey]]" },
        { q: "Would a bigger warehouse help?", a: "For spilling and big scans, yes: each size up doubles the credits per hour and the compute. For poor pruning, it only pays more to read the same data. For many users at once, use a multi-cluster warehouse. [[sf_wh]]" },
        { q: "Are there indexes in Snowflake?", a: "For ordinary tables, pruning on micro-partition metadata does that job, and clustering improves it. For selective lookups on a few values, the search optimization service helps, at extra storage and compute cost, on Enterprise edition. [[sf_sos]]" },
        { q: "How do you keep the cost down?", a: "Find the queries with the most partitions scanned, fix their pruning, and size each warehouse for its own work. The topic Query speed and warehouse cost has more." }
      ],
      s: "sf_micro sf_ckey sf_profile sf_wh sf_sos b_dd_snow b_gd_snowde b_gd_snowcons",
      terms: ["snowflake-micro-partition", "snowflake-clustering-key", "snowflake-virtual-warehouse", "snowflake-multi-cluster-warehouse"],
      see: "bi#t-speed" },

    { id: "sfchange", group: "tools", imp: "more", title: "Snowflake streams, tasks, Snowpipe, Time Travel, clones and sharing",
      why: "A Snowflake developer was asked to write a query using Time Travel, a stream and a task (DE-055). A Snowflake basics round covered tasks, streams, cloning, Time Travel, data sharing, COPY and Snowpipe (DE-073). Snowflake, the company, asked for a pipeline merging live sales with history (DE-005). An Amazon online SQL test asked to remove rights that roles should not have (SQL-018, one row, so the part on taking rights away is Less important). [[b_gd_accenture]] [[b_gd_snowcons]] [[b_dd_snow]] [[b_ph_amzn_sql]]",
      what: "Snowpipe loads files as they land. A stream shows what changed in a table since it was last consumed. A task runs SQL on a schedule, or when a stream has data. Time Travel reads old versions, a clone copies a table without copying its storage, and a share gives another account read access with nothing copied.",
      q: "Write a Snowflake flow that uses a stream, a task and Time Travel.",
      a: "Say raw orders land in a table through Snowpipe, and I want a clean orders table kept up to date. I create a stream on the raw table. A stream stores only an offset, a point in the table's history, and shows the rows changed since then, with columns that say whether each row was inserted or deleted and whether it is part of an update. Then a task runs every five minutes, but only when the stream has data, using SYSTEM$STREAM_HAS_DATA in its WHEN clause. The task's MERGE reads the stream into the clean table. Because the MERGE is a DML statement that reads the stream, the offset moves forward when it commits; a plain SELECT would not move it. Tasks are created suspended, so I resume the task. Time Travel is my safety net. If a bad MERGE runs, I can query the table as it was before that statement, with BEFORE and the statement's query id, or clone it at that point and swap it in. The default retention is one day, so for important tables I would set a longer one, where the edition allows.",
      short: "A stream on the raw table stores an offset and shows the rows changed since then. A task runs every five minutes, only when SYSTEM$STREAM_HAS_DATA is true, and its MERGE reads the stream into the clean table, which moves the offset when it commits. I resume the task, since tasks start suspended. If a MERGE goes wrong, Time Travel reads the table as it was before that statement, or clones it.",
      points: ["**Stream.** It stores only an offset and shows the rows changed since then.", "**Task on a condition.** Run every five minutes, only when SYSTEM$STREAM_HAS_DATA says the stream has rows.", "**MERGE moves the offset.** A DML statement that reads the stream moves it on commit; a SELECT does not.", "**Resume the task.** Tasks are created suspended.", "**Time Travel undo.** Query or clone the table BEFORE the bad statement; retention is one day by default."],
      basis: "know",
      more: [
        { title: "The flow (checked against the docs, not run)", code: "create or replace stream raw_orders_stream on table raw_orders;\n\ncreate or replace task merge_orders\n  warehouse = transform_wh\n  schedule = '5 MINUTES'\n  when system$stream_has_data('raw_orders_stream')\nas\n  merge into orders o\n  using raw_orders_stream s on o.order_id = s.order_id\n  when matched and s.metadata$action = 'INSERT'\n    then update set o.amount = s.amount\n  when not matched and s.metadata$action = 'INSERT'\n    then insert (order_id, amount) values (s.order_id, s.amount);\n\nalter task merge_orders resume;\n\n-- the table as it was 5 minutes ago, or just before one statement\nselect * from orders at(offset => -60*5);\nselect * from orders before(statement => '<query id>');", note: "An update shows in a stream as a DELETE and an INSERT pair with METADATA$ISUPDATE true, so the MERGE uses the INSERT rows. [[sf_streams]] [[sf_tasks]] [[sf_atbefore]]" },
        { title: "Time Travel and Fail-safe", head: ["Part", "How long", "Who can recover"], rows: [
          ["Time Travel, the default", "1 day", "You, with AT, BEFORE or a clone"],
          ["Time Travel on Enterprise edition", "Up to 90 days for permanent objects", "You"],
          ["Fail-safe", "7 days after Time Travel ends", "Only Snowflake"]
        ] },
        "Retention is set with DATA_RETENTION_TIME_IN_DAYS. A time outside the retention period fails with an error that Time Travel data is not available. [[sf_tt]] [[sf_atbefore]]",
        { title: "The other features, one line each", head: ["Feature", "What it does", "Watch out for"], rows: [
          ["Snowpipe", "Loads files as they land, serverless, started by cloud event notifications or a REST call", "No guaranteed load order. Load history is kept 14 days"],
          ["Zero-copy clone", "A copy that shares the original's micro-partitions until either one changes", "Tasks in a cloned schema or database start suspended"],
          ["Secure Data Sharing", "Another account queries your data, read-only, with nothing copied", "A direct share works within one region. Across regions, a listing with Cross-Cloud Auto-Fulfillment copies the data, refreshed every 1 minute to 8 days, so the consumer sees it as of the last refresh. The provider pays for those copies"],
          ["Dynamic table", "A table defined by a query, refreshed to a target lag", "The lag is a goal, not a guarantee"]
        ] },
        "Sources for the table: [[sf_pipe]] [[sf_clone]] [[sf_clonestore]] [[sf_share]] [[sf_autofill]] [[sf_autofillcost]] [[sf_dt]]. For rows instead of files, Snowpipe Streaming writes rows straight into tables. Version 4 of the Kafka connector, the one Snowflake recommends for new work, uses only Snowpipe Streaming; the older version 3 could also load files through Snowpipe. [[sf_spstream]] [[sf_kafka4]] [[sf_kafka]]",
        { title: "Less important: taking rights away (checked against the docs, not run)", code: "-- who holds what\nshow grants on table sales.mart.fct_orders;  -- every role with a right on it\nshow grants to role analyst_ro;              -- what this role holds\nshow grants of role analyst_ro;              -- users and roles that hold it\nshow grants to user pat;                     -- roles granted to pat, not PUBLIC\nshow future grants in schema sales.mart;     -- rights that new tables will get\n\n-- take the rights away from the role, not from each user\nrevoke insert, delete on all tables in schema sales.mart from role analyst_ro;\nrevoke insert, delete on future tables in schema sales.mart from role analyst_ro;", note: "Revoke from the role, then test as a user who holds only that role. `ON ALL TABLES` covers the tables that exist now, and the `FUTURE` line stops new tables getting the rights. [[sf_revoke]] [[sf_showgrants]]" },
        { title: "Why someone can still read after a REVOKE", items: [
          "Another role. Privileges pass up a role hierarchy, and a user's active secondary roles add theirs to most statements. `SHOW GRANTS TO ROLE ... INCLUDE HIERARCHY` lists what every role below holds. [[sf_acl]] [[sf_secroles]] [[sf_showgrants]]",
          "PUBLIC. It is granted to every user and every role, so a right given to PUBLIC reaches everyone. `SHOW GRANTS TO USER` leaves PUBLIC out, so run `SHOW GRANTS TO ROLE PUBLIC` too. [[sf_acl]] [[sf_showgrants]]",
          "Ownership. The owner role has all privileges on the object, and ownership cannot be revoked, only moved to another role with GRANT OWNERSHIP. [[sf_acl]] [[sf_grantown]]",
          "A future grant. Revoking it keeps the rights already given on existing tables, and while it stands, every table created later gets the right, including one rebuilt with CREATE OR REPLACE. Revoke both. [[sf_revoke]] [[sf_grantpriv]]",
          "Drill: an analyst still reads `fct_orders` after `REVOKE SELECT ... FROM ROLE analyst_ro`. Run `SHOW GRANTS ON TABLE sales.mart.fct_orders` and `SHOW GRANTS TO USER` for the analyst, and name the path before you remove it. The practice question on the same case has an answer."
        ] }
      ],
      breaks: [
        "Reading a stream with SELECT and expecting the offset to move.",
        "Leaving a stream unread past the table's retention, so it goes stale and must be recreated.",
        "Forgetting to resume a new task, so it never runs.",
        "Counting on more than one day of Time Travel on Standard edition."
      ],
      checks: [
        "**Stream**: an offset on a table that shows the rows changed since it was last consumed.",
        "**Task**: SQL that runs on a schedule, after another task, or when a stream has data.",
        "**Time Travel**: reading or restoring data as it was at an earlier point.",
        "**Zero-copy clone**: a copy that shares storage with the original until changed.",
        "**REVOKE**: removes a privilege from a role. With CASCADE it also removes the grants that role passed on; with RESTRICT the revoke fails if there are any. [[sf_revoke]]"
      ],
      next: [
        { q: "What happens if nobody reads a stream for weeks?", a: "It goes stale once its offset is older than the table's retention period. Snowflake extends retention for an unread stream, up to 14 days by default; after that the stream must be recreated and the gap reloaded. [[sf_streams]]" },
        { q: "How does Snowpipe avoid loading a file twice?", a: "It keeps load metadata on each file's path and name for 14 days and skips files it has loaded. A file staged again after that can load twice, so the target still needs a dedupe key. [[sf_pipe]]" },
        { q: "Who pays for a share?", a: "The provider pays for storage, and for any reader accounts it creates. The consumer pays only for the compute it uses to query. [[sf_share]]" },
        { q: "Merge live point of sale sales with history?", a: "Stream the sales in with Snowpipe Streaming or the Kafka connector, keep history in a clustered table, and merge with a stream and a task, or define a dynamic table over both with a target lag. [[sf_dt]] The topic Type 2 loads, late changes and early facts shows the order of loads that keeps a star schema fresh within minutes." }
      ],
      s: "sf_streams sf_tasks sf_atbefore sf_tt sf_pipe sf_clone sf_clonestore sf_share sf_autofill sf_autofillcost sf_dt sf_spstream sf_kafka4 sf_kafka sf_revoke sf_showgrants sf_acl sf_secroles sf_grantpriv sf_grantown b_gd_accenture b_gd_snowcons b_dd_snow b_ph_amzn_sql",
      terms: ["snowflake-stream", "snowflake-task", "snowflake-time-travel", "snowpipe", "snowflake-zero-copy-clone", "snowflake-dynamic-table", "snowflake-load-metadata", "snowflake-access-control", "snowflake-future-grant"] },

    { id: "dbtinc", group: "tools", imp: "more", title: "dbt incremental models in depth",
      why: "What a dbt incremental model is (DE-056) and experience with them (DE-057) were asked directly, and a consultancy asked about problems hit with Data Factory, Snowflake and dbt (DE-054). dbt is named in 6 of our 8 saved data engineer postings. [[b_gd_paperless]] [[b_gd_tala]] [[b_gd_das42]]",
      what: "The follow-ups after the basics: which strategy each warehouse supports, how to catch late rows without scanning the whole target, what a schema change does, and when to run a full refresh. The topic Incremental models covers the basics.",
      q: "Tell me about a dbt incremental model you would build for a large events table.",
      a: "Events arrive all day, and the table is far too large to rebuild on every run, so I make it incremental. On the first run, dbt builds the whole table. After that, is_incremental is true, as long as the table exists, the model is set to incremental and nobody passed full refresh. Then my filter selects only events newer than the latest one already loaded, minus a lookback of three days, so late events are picked up. The lookback brings some rows back a second time, so I set a unique key, the event id, and use the merge strategy on Snowflake, so those rows are updated, not duplicated. Without a unique key, most adapters only append. To keep the merge cheap, I add incremental predicates, so the merge scans only the last week of the target, not years of it. For new columns, I set on schema change to append new columns, and I remember that it does not fill old rows; that takes a full refresh or a targeted backfill. Last, I test the key for uniqueness and nulls, because a bad key can make the merge fail or duplicate rows.",
      short: "After the first full build, the filter takes only events newer than the latest loaded, minus a three day lookback for late events. The lookback repeats rows, so I set the event id as the unique key and use merge on Snowflake, with incremental predicates so the merge scans only the last week of the target. I set `append_new_columns` for new columns and test the key for uniqueness and nulls.",
      points: ["**Incremental filter.** Take events newer than the latest loaded, minus a three day lookback for late rows.", "**Unique key and merge.** The event id key with merge updates repeats instead of duplicating them.", "**Cheaper merges.** Incremental predicates limit the merge to the last week of the target.", "**Schema changes.** `append_new_columns` adds columns but never fills old rows; that needs a full refresh or backfill.", "**Test the key.** Unique and not null, because a bad key can fail the merge or duplicate rows."],
      basis: "know",
      more: [
        { title: "The model (checked against the docs, not run)", code: "{{ config(\n    materialized = 'incremental',\n    unique_key = 'event_id',\n    incremental_strategy = 'merge',\n    on_schema_change = 'append_new_columns',\n    incremental_predicates = [\n      \"DBT_INTERNAL_DEST.event_date >= dateadd(day, -7, current_date)\"\n    ]\n) }}\n\nselect event_id, user_id, event_type, event_ts, to_date(event_ts) as event_date\nfrom {{ ref('stg_events') }}\n{% if is_incremental() %}\n  where event_ts >= (select dateadd(day, -3, max(event_ts)) from {{ this }})\n{% endif %}", note: "`>=` with a 3-day lookback picks up late rows. The unique key makes the repeats harmless. The predicate limits how much of the target the merge reads. [[dbt_inc]] [[dbt_strat]]" },
        { title: "The strategies each adapter supports", head: ["Adapter", "Supports", "Missing"], rows: [
          ["Snowflake, Databricks", "append, merge, delete+insert, insert_overwrite, microbatch", "None"],
          ["Postgres, Redshift", "append, merge, delete+insert, microbatch", "insert_overwrite"],
          ["BigQuery", "merge, insert_overwrite, microbatch", "append, delete+insert"],
          ["Spark", "append, merge, insert_overwrite, microbatch", "delete+insert"]
        ] },
        "From dbt's page on incremental strategy. [[dbt_strat]]",
        { title: "on_schema_change, when a column is added or removed", head: ["Value", "What happens"], rows: [
          ["ignore (the default)", "Nothing; new columns are not added"],
          ["fail", "The run stops with an error"],
          ["append_new_columns", "New columns are added, none removed"],
          ["sync_all_columns", "New columns are added, missing ones removed"]
        ] },
        "None of them fills the new column for old rows. `dbt run --full-refresh` drops and rebuilds the table, and a model's `full_refresh` config overrides the flag, which protects a huge table from an accidental rebuild. [[dbt_inc]]"
      ],
      breaks: [
        "A filter with `>` and no lookback, which loses rows that arrive late or share the latest timestamp.",
        "No unique key with a lookback, so repeats pile up.",
        "A unique key with nulls, which makes duplicates.",
        "Expecting a new column to be filled for old rows after `append_new_columns`."
      ],
      checks: [
        "**is_incremental()**: true when the table exists, the model is incremental, and no full refresh was asked for.",
        "**unique_key**: the column or columns that name one row. They must not be null.",
        "**incremental_predicates**: extra filters on the target, so the merge reads less of it.",
        "**microbatch**: a strategy that processes the data in time batches.",
        "**Azure Data Factory**: Microsoft's cloud service that moves and transforms data with pipelines of activities. Microsoft calls Data Factory in Microsoft Fabric its next generation. [[adf_intro]]"
      ],
      next: [
        { q: "merge or delete+insert?", a: "merge updates matching rows and inserts the rest, by key. delete+insert removes the matching keys and inserts the new rows, which can be faster when whole periods change. Both depend on a correct key. [[dbt_strat]]" },
        { q: "How do you rebuild one month without a full refresh?", a: "Pass the start and end dates as variables and use them in the incremental filter, or use the microbatch strategy, which processes the data in time batches. Run it as a backfill with its own limits." },
        { q: "What problems have you hit with Data Factory, Snowflake and dbt?", a: "Tell one problem of your own as cause, fix, and the check that now catches it, such as late rows lost by a `>` filter, or a merge that slowed until predicates were added. Name Data Factory's parts if you used it: pipelines group activities, a Copy activity moves data, linked services hold connections, triggers start runs. If not, say so: a pipeline is close to an Airflow DAG, an activity to a task. [[adf_intro]]" },
        { q: "How do you test it?", a: "Unique and not null on the key, a unit test with given input rows and the expected output, and a row count compared with the source for recent days. [[dbt_unit]]" }
      ],
      s: "dbt_inc dbt_strat dbt_unit adf_intro b_gd_paperless b_gd_tala b_gd_das42",
      terms: ["dbt-incremental-model", "dbt-unique-key", "dbt-incremental-strategy", "dbt-on-schema-change", "dbt-full-refresh"],
      see: "bi#t-incremental bi#t-snapshots" },

    { id: "spark", group: "tools", imp: "more", title: "Spark: shuffles, skew, joins and AQE",
      why: "Netflix asked about broadcast joins and narrow against wide transformations (DE-028), Uber about skew and partitioning (DE-027), and a 2026 Amazon round about join types, hash and broadcast nested loop, and GROUP BY against window functions (DE-048). Google asked when you would use Hadoop instead of PySpark (DE-014). Spark is named in 5 of our 8 saved data engineer postings, and required in 3. None of our 5 saved analytics engineer and BI postings names it, so for those interviews it is Less important. [[b_dd_nflx]] [[b_dd_uber]] [[b_lc_amzn]] [[b_aced_list]]",
      what: "A narrow transformation works on each partition alone. A wide one needs rows from many partitions, and causes a shuffle across the network. Most Spark tuning is about shuffles: avoid them, size them, and fix skew.",
      q: "Explain narrow and wide transformations, and how you would speed up a slow join.",
      a: "A narrow transformation, such as a filter or a map, needs only the rows in one partition, so Spark runs a chain of them together on each machine without moving data. A wide transformation, such as a group by or most joins, needs all rows with the same key in one place, so Spark shuffles: every task writes its rows out by key, and the next stage reads them over the network. The shuffle costs disk, serialization and network time, so it is usually where a slow job spends its time. For a slow join, I first check the sizes. If one side is small, a broadcast join sends it whole to every executor and skips the shuffle of the big side. Spark does this on its own below 10 MB, and a BROADCAST hint asks for it. If both sides are big, Spark uses a sort merge join, and then skew matters: one hot key can make one task run for an hour while the others finish in a minute. Adaptive query execution, on by default since Spark 3.2, splits skewed partitions in sort merge joins, and can switch to a broadcast join at run time once it sees the real sizes.",
      short: "A narrow transformation, such as a filter or a map, needs only the rows in one partition, so it runs without moving data. A wide one, such as a group by or most joins, needs equal keys together, so Spark shuffles rows over the network, which is usually where the time goes. For a slow join, I broadcast a small side, and with two big sides I look for skew, which AQE can split.",
      points: ["**Narrow.** A filter or map works on each partition alone, with no data moved.", "**Wide means shuffle.** A group by or join moves rows by key across the network, costing disk and network time.", "**Broadcast the small side.** It skips the big side's shuffle; Spark does it below 10 MB, or on a hint.", "**Skew.** In a sort merge join, one hot key can make one task run an hour.", "**AQE.** On by default since Spark 3.2, it splits skewed partitions and can switch to a broadcast join."],
      basis: "know",
      more: [
        { title: "How Spark picks a join when the condition has an equality", head: ["Order", "Join", "When"], rows: [
          ["1", "Broadcast hash join", "One side is small enough, or has a BROADCAST hint"],
          ["2", "Shuffle hash join", "One side fits a hash map and is much smaller, and sort merge is not preferred"],
          ["3", "Sort merge join", "The keys can be sorted. The usual choice for two big tables"],
          ["4", "Cartesian, then broadcast nested loop", "Only when nothing above fits. The source warns the last one may run out of memory"]
        ] },
        "Without an equality condition, Spark uses a broadcast nested loop join if one side can be broadcast, or a cartesian product for an inner join. [[spark_join_src]]",
        { title: "Hints and settings", items: [
          "Hint priority: `BROADCAST`, then `MERGE`, then `SHUFFLE_HASH`, then `SHUFFLE_REPLICATE_NL`. A hint is a request, not a guarantee, and `BROADCAST` ignores the size limit. [[spark_hints]]",
          "`spark.sql.autoBroadcastJoinThreshold` is 10 MB by default, and `-1` turns automatic broadcast off. `spark.sql.shuffle.partitions` is 200, and with AQE on, Spark merges small shuffle partitions after each stage using the real sizes, so the setting matters less. [[spark_tune]]"
        ] },
        { title: "Skew: AQE first, salting second", items: [
          "AQE treats a partition as skewed when it is more than 5 times the median and larger than 256 MB, and splits it. [[spark_tune]]",
          "If that is not enough, salt the hot key: add a random number from 0 to N minus 1, aggregate by key and salt, then aggregate again by key. In a SQLite test of the two steps, a hot key of 8 rows went through 4 partial groups and gave the same total, 36 (tested)."
        ] },
        "**GROUP BY or a window?** GROUP BY returns one row per group. A window keeps every row and adds the group's value: 2 rows against 10 in our test (tested). In Spark both shuffle by the key. A window with no PARTITION BY moves all the data to one partition, and Spark logs a warning that says so. [[spark_window_src]]",
        "**Why narrow is cheap**: in the paper that introduced Spark's RDDs, a narrow dependency means each parent partition feeds at most one child partition, so the steps run in a pipeline on one machine, and a lost partition is cheap to recompute. [[rdd_paper]] [[spark_rdd]]"
      ],
      breaks: [
        "Calling `collect()` on a big result, which pulls all of it to the driver.",
        "Raising executor memory for a skewed job instead of fixing the skew.",
        "A window function with no PARTITION BY on a big table.",
        "Broadcasting a table that is small today and huge next year."
      ],
      checks: [
        "**Shuffle**: moving rows between executors so that equal keys meet.",
        "**Skew**: a few keys with far more rows than the rest.",
        "**Broadcast join**: sending a small table to every executor.",
        "**AQE** (adaptive query execution): changing the plan at run time from the real sizes."
      ],
      next: [
        { q: "How do you see a shuffle?", a: "In the Spark UI, each shuffle starts a new stage, with shuffle write and read sizes. In `explain()`, an `Exchange` node marks it. [[spark_tune]]" },
        { q: "One task takes an hour, the others a minute. What is it?", a: "Skew on the join or group key. Count rows by key to find the hot ones, then let AQE split them, broadcast the other side if it is small, or salt the key." },
        { q: "repartition or coalesce?", a: "`repartition` always shuffles all the data to make balanced partitions. `coalesce` is meant for lowering the number of partitions, for example after a filter has made most of them small. [[spark_rdd]]" },
        { q: "When would you still pick Hadoop MapReduce over Spark?", a: "Mostly when a team already runs Hive or MapReduce jobs that work, and rewriting them would cost more than it saves. New batch work usually picks Spark: it can keep data in memory between steps, while chained MapReduce jobs write to storage, a cost the paper that introduced Spark names for iterative and interactive work. Often it is not either-or: Spark uses Hadoop's client libraries for HDFS and YARN, and can run on YARN. [[rdd_paper]] [[spark_overview]]" }
      ],
      s: "spark_rdd rdd_paper spark_tune spark_hints spark_join_src spark_window_src spark_overview b_dd_nflx b_dd_uber b_lc_amzn b_aced_list",
      terms: ["spark-shuffle", "spark-data-skew", "spark-salting", "spark-broadcast-join", "spark-sort-merge-join", "adaptive-query-execution"] },

    { id: "kafka", group: "tools", imp: "more", title: "Kafka: partitions, consumer groups, lag and delivery",
      why: "Meta asked to count ride requests in each 15 minute window from a stream (DE-037), Uber about 600 million Kafka events a day and trending dishes (DE-023, DE-025), AppFolio about a Kafka and Spark Streaming project with schema handling (DE-051), and Google about a real time ad click pipeline with idempotency and late data (DE-070). Kafka, Kinesis or Flink are named in 4 of our 8 saved data engineer postings, and required in 2. None of our 5 saved analytics engineer and BI postings names them, so for those interviews it is Less important. [[b_aced_meta2]] [[b_dd_uber]] [[b_gd_appfolio]] [[b_gd_google]]",
      what: "A topic is split into partitions. Messages with the same key go to the same partition, in order. In a consumer group, each partition is read by one consumer, which tracks its place with an offset. Lag is how far a consumer is behind.",
      q: "How does Kafka keep order, and what delivery guarantee would you give a clicks pipeline?",
      a: "Kafka keeps order only within a partition. The producer picks the partition from the message key, so all events with the same key, say the same ad, land in the same partition in the order sent. Across partitions there is no order. In a consumer group, each partition is read by exactly one consumer, so the partition count is the most consumers that can share the work. Each consumer tracks its position, the offset of the next message to read, and the guarantee depends on when it saves that position. Save it before processing, and a crash loses messages: at most once. Process first, then save, and a crash repeats some: at least once. For clicks I would use at least once, and make the write idempotent: each click has an event id, and the sink upserts on it, so a repeat does no harm. Kafka can also give exactly once from Kafka to Kafka, with a transactional producer that writes the output and the consumed offsets in one transaction. For an outside database, the answer is to store the offset with the output, or the idempotent write.",
      short: "Kafka keeps order only within a partition: messages with the same key, say the same ad, go to the same partition in the order sent. Saving the offset before processing gives at most once, and processing first gives at least once. For clicks I would use at least once with an idempotent write, an upsert on each click's event id, because exactly once covers only Kafka to Kafka.",
      points: ["**Order per partition.** The same key goes to the same partition, in order; there is no order across partitions.", "**Consumer groups.** Each partition is read by one consumer, so the partition count caps the consumers.", "**Offset timing.** Saving before processing gives at most once; saving after gives at least once.", "**Idempotent sink.** At least once plus an upsert on the event id makes a repeat harmless.", "**Exactly once.** Kafka to Kafka only, with a transactional producer; elsewhere store the offset with the output."],
      basis: "know",
      more: [
        { title: "When the position is saved decides the guarantee", head: ["Order", "Guarantee", "After a crash"], rows: [
          ["Save the position, then process", "At most once", "Some messages are lost"],
          ["Process, then save the position", "At least once", "Some messages are processed twice"],
          ["Output and position in one transaction", "Exactly once", "Neither, from Kafka to Kafka"]
        ] },
        "The idempotent producer also stops repeats caused by producer retries: the broker drops a message whose producer id and sequence number it has already seen. [[kafka_design]]",
        { title: "Consumer settings that come up", head: ["Setting", "Default", "Why it matters"], rows: [
          ["`enable.auto.commit`", "true, every 5,000 ms", "Commits on a timer, not after your write"],
          ["`auto.offset.reset`", "latest", "A new group skips old messages unless set to earliest"],
          ["`max.poll.interval.ms`", "300000 (5 minutes)", "Slower processing than this counts the consumer as failed"],
          ["`isolation.level`", "read_uncommitted", "Set read_committed to skip aborted transactions"]
        ] },
        "From Kafka's consumer configs. [[kafka_cons]]",
        [
          "**Lag**: `records-lag-max` is the largest lag in records for any partition, from the consumer's current position. Growing lag means the consumers are slower than the producers. [[kafka_mon]]",
          "**Retention**: a topic keeps messages for 7 days by default (`retention.ms`), with no size limit (`retention.bytes` is -1), so Kafka is not the place to keep two years of data. [[kafka_topic]]",
          "**Schema Registry**: producers register each message schema, and the registry rejects a new version that breaks the compatibility rule, BACKWARD by default. The topic Data contracts and schema changes has the rules. [[sr_evo]]"
        ]
      ],
      breaks: [
        "Expecting order across partitions.",
        "Auto commit on a timer with slow writes, so a crash can lose or repeat messages.",
        "More consumers than partitions, which leaves some of them idle.",
        "A key with a few very busy values, so one partition gets most of the traffic."
      ],
      checks: [
        "**Partition**: an ordered log inside a topic.",
        "**Consumer group**: consumers that share a topic's partitions.",
        "**Offset**: the position of a message in a partition.",
        "**Consumer lag**: how many messages a consumer is behind."
      ],
      next: [
        { q: "Lag keeps growing. What do you do?", a: "Check whether one partition lags or all of them. One partition points to a busy key or a stuck consumer. All of them means the consumers are too slow: add consumers, up to the partition count, or make each write faster, for example by batching." },
        { q: "How many partitions?", a: "Enough for the most consumers you will need at peak, with room to grow. Adding partitions later changes where keys go, so messages with the same key may land in a new partition, which matters when order per key matters. [[kafka_ops]]" },
        { q: "Count ride requests in each 15 minute window.", a: "Group by a 15 minute tumbling window on the event time, with a watermark that says how late events may be. The topic Trending top N by time window has the code." },
        { q: "What does the replication factor do?", a: "It keeps copies of each partition on several brokers, commonly 3, so a broker can fail without losing data. [[kafka_intro]]" },
        { q: "What changed in Kafka 4?", a: "Kafka 4.0, in March 2025, runs without ZooKeeper: KRaft mode, where Kafka keeps its own cluster metadata, is the only mode. It made the consumer group protocol, which rebalances on the brokers, generally available: opt in with `group.protocol=consumer`, as `classic` is still the default. Since 4.2, production-ready share groups, or queues, let several consumers read one partition and acknowledge each record, so partitions no longer cap consumers; use them when per-key order does not matter. [[kafka_40]] [[kafka_42]] [[kafka_cons]] [[kafka_design]]" }
      ],
      s: "kafka_intro kafka_design kafka_cons kafka_mon kafka_topic kafka_ops kafka_40 kafka_42 sr_evo b_aced_meta2 b_dd_uber b_gd_appfolio b_gd_google",
      terms: ["kafka-partition", "kafka-consumer-group", "kafka-consumer-lag", "kafka-offset-commit", "exactly-once-semantics", "idempotent-producer"] },

    { id: "lakehouse", group: "tools", imp: "more", title: "Lakehouse, warehouse and the medallion layers",
      why: "Databricks asked lakehouse against warehouse, the medallion architecture and Delta Lake (DE-007, DE-010, DE-011), Amazon a medallion model for retail data at Staff level (DE-003), and Amazon OLTP against OLAP (DE-015). Databricks is named in 7 of our 8 saved data engineer postings. [[b_aced_list]] [[b_aced_amzn]]",
      what: "A lake keeps files in open formats in cheap storage. A warehouse keeps managed tables tuned for SQL. A lakehouse puts table features, such as transactions and schema checks, on top of open files, so one copy serves reports and machine learning. The medallion layers name the steps: bronze raw, silver clean, gold ready to use.",
      q: "What is a lakehouse, and how does it differ from a warehouse?",
      a: "A data warehouse stores data in its own managed tables and is tuned for SQL reports. A data lake stores files, usually Parquet, in cheap object storage, and many engines can read them, but plain files have no transactions, so a failed job or two writers at once can leave a table half written. A lakehouse adds a table format on top of the files, such as Delta Lake or Apache Iceberg, which gives transactions and schema checks while the data stays in open files in your own storage. Then one copy can serve SQL dashboards and machine learning jobs. Inside it, the medallion layers name the steps. Bronze keeps the raw data as it arrived, appended, often as strings or semi-structured columns, so nothing is lost to a wrong type. Silver holds cleaned, deduplicated, typed tables. Gold holds aggregates and models shaped for reports. I would pick a warehouse when the work is mostly SQL and the team wants less to run, and a lakehouse when there is a lot of raw data, machine learning, or several engines on the same data.",
      short: "A warehouse keeps data in its own managed tables, tuned for SQL reports. A lakehouse keeps open files in your own cheap storage and adds a table format, such as Delta Lake or Iceberg, for transactions and schema checks, so one copy serves dashboards and machine learning. I pick a warehouse for mostly SQL work with less to run, and a lakehouse for lots of raw data, machine learning or several engines.",
      points: ["**Warehouse.** Managed tables in the vendor's storage, tuned for SQL reports.", "**Plain lake.** Parquet files in cheap storage, read by many engines, but with no transactions.", "**Table format.** Delta Lake or Iceberg adds transactions and schema checks on top of open files.", "**Medallion layers.** Bronze is raw as it arrived, silver cleaned and typed, gold shaped for reports.", "**When to pick which.** Warehouse for mostly SQL and less to run; lakehouse for raw data, machine learning or several engines."],
      basis: "know",
      more: [
        { title: "Medallion layers for retail data", head: ["Layer", "Holds", "Example"], rows: [
          ["Bronze", "Raw data as it arrived, appended", "Point of sale files and order events, as strings or VARIANT"],
          ["Silver", "Cleaned, deduplicated, typed", "One row per order line, keys fixed, bad rows set aside"],
          ["Gold", "Aggregated and shaped for use", "Daily sales by store, the order fact with its dimensions"]
        ] },
        "Databricks calls the medallion design a recommended best practice but not a requirement, and suggests keeping bronze columns as strings, VARIANT or binary. [[dbx_medal]]",
        { title: "Warehouse and lakehouse", head: ["Question", "Warehouse", "Lakehouse"], rows: [
          ["Where the data lives", "In storage the vendor manages", "Open files in your own object storage"],
          ["Format", "The vendor's own", "Parquet, with Delta Lake or Iceberg"],
          ["Engines", "Mostly its own SQL", "Several: SQL, Spark, machine learning"],
          ["Effort to run", "Less", "More to set up and tune"]
        ] },
        [
          "**The definition**: Databricks describes the lakehouse as combining the benefits of data lakes and data warehouses, and Delta Lake as a storage layer with transactions and schema enforcement. [[dbx_lh]]",
          "**Snowflake and Iceberg**: Snowflake can keep Iceberg tables as Parquet in your own cloud storage, tracked by Snowflake's catalog or an outside one. [[sf_iceberg]]",
          "**OLTP and OLAP**: an app database (OLTP) handles many small reads and writes of single rows. An analytics store (OLAP) handles big scans and totals over many rows."
        ]
      ],
      breaks: [
        "Calling a folder of Parquet files a lakehouse, with no table format.",
        "Cleaning data in bronze, so the raw record is lost.",
        "Gold tables built straight from bronze, with nobody owning them.",
        "Picking a lakehouse for a small, SQL-only team because it is new."
      ],
      checks: [
        "**Data lake**: files in cheap storage, read by many engines.",
        "**Table format** (Delta Lake, Iceberg): metadata on top of files that gives them table features such as transactions.",
        "**Medallion**: bronze, silver and gold layers.",
        "**OLTP and OLAP**: systems built for many small writes, and for big reads."
      ],
      next: [
        { q: "What is Delta Lake?", a: "An open storage layer on Parquet files that adds transactions and schema enforcement, so a failed write does not leave half a table, and data of the wrong shape is refused. Each change is a commit in a transaction log kept with the files, and each commit makes a new table version, which is what lets you read an older version (time travel). It is the default table format on Databricks. The part Delta Lake on Databricks, in the study guide Cloud data platforms, has the commands for history, MERGE, OPTIMIZE and VACUUM. [[dbx_lh dbx_delta dbx_hist]]" },
        { q: "Why keep bronze at all?", a: "To rebuild silver and gold when a rule was wrong, without asking the source again. It is also the record of what really arrived." },
        { q: "Where do the data quality checks go?", a: "Between bronze and silver for types, keys and allowed values. Between silver and gold for totals that must match." },
        { q: "How do you partition these tables?", a: "The topic Partitioning, clustering and bucketing past 1 TB has the rules. In short: under 1 TB do not partition, and on Databricks prefer liquid clustering. [[dbx_part]]" }
      ],
      s: "dbx_lh dbx_medal dbx_part sf_iceberg b_aced_list b_aced_amzn",
      terms: ["medallion-architecture", "delta-lake", "apache-iceberg", "data-lake", "data-warehouse", "oltp", "olap"] }
  ]);
})();
