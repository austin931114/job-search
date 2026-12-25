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
      why: "5 of our 8 saved data engineer postings name Snowflake. Snowflake, the company, asked why queries slowed as tables grew from 10 GB to 2 TB [[b_dd_snow]]. Other interviews asked about clustering, faster queries and the architecture [[b_gd_snowde b_gd_snowcons]].",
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
        "Billing is per second, with a 60-second minimum each time a warehouse starts. Snowflake's own page says a larger warehouse is not necessarily faster for small, basic queries. [[sf_wh]]",
        "The first place to look is Query History: it shows if the query waited in the queue or ran long. Only a long run needs the query profile. A separate warehouse also helps when queries wait. [[snowflake-ui-snowsight-activity snowflake-performance-query-warehouse-queue]]",
        "The `bytes_spilled` columns in `account_usage.query_history` show which queries write to disk. In the query profile, `UNION` shows up as an extra aggregation, because it removes duplicates. `UNION ALL` skips that step. [[sf_profile snowflake-performance-query-warehouse-memory]]"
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
        { q: "Queries are slow every morning. Do you take a bigger warehouse or a multi-cluster warehouse?", a: "First I find out whether they wait or run slowly. If many small queries wait in line at the busy hour, a multi-cluster warehouse adds clusters by itself. If one heavy query is slow, a larger size helps, mostly for spilling and big scans, and each step up doubles the credits per hour. For poor pruning, a larger size only pays more to read the same data. [[sf_wh]]" },
        { q: "Are there indexes in Snowflake?", a: "For ordinary tables, pruning on micro-partition metadata does that job, and clustering improves it. For selective lookups on a few values, the search optimization service helps, at extra storage and compute cost, on Enterprise edition. [[sf_sos]]" },
        { q: "How do you keep the cost down?", a: "Find the queries with the most partitions scanned, fix their pruning, and size each warehouse for its own work. The topic Query speed and warehouse cost has more." },
        { q: "How does Snowflake store data, and how does it run a query?", a: "It has three layers. Storage keeps each table in micro-partitions, stored by column. Compute is the warehouses: each one is a cluster of its own, so a heavy load job does not slow the dashboards if each has its own warehouse. The cloud services layer plans the queries and keeps the metadata, so a warehouse reads only the micro-partitions that a filter needs." }
      ],
      s: "sf_micro sf_ckey sf_profile sf_wh sf_sos b_dd_snow b_gd_snowde b_gd_snowcons",
      terms: ["snowflake-micro-partition", "snowflake-clustering-key", "snowflake-virtual-warehouse", "snowflake-multi-cluster-warehouse"],
      see: "bi#t-speed" },

    { id: "sfchange", group: "tools", imp: "more", title: "Snowflake features: streams, tasks, Time Travel and sharing",
      why: "One Snowflake developer had to write a query with Time Travel, a stream and a task [[b_gd_accenture]]. A basics round covered the same parts plus cloning, data sharing, COPY and Snowpipe [[b_gd_snowcons]]. An Amazon online test asked to take rights away from roles [[b_ph_amzn_sql]].",
      what: "Snowpipe loads files as they land. A stream shows what changed in a table since it was last consumed. A task runs SQL on a schedule, or when a stream has data. Time Travel reads old versions, a clone copies a table without copying its storage, and a share gives another account read access with nothing copied.",
      q: "Write a Snowflake flow that uses a stream, a task and Time Travel.",
      a: "Say raw orders land in a table through Snowpipe, and I want a clean orders table kept up to date. I create a stream on the raw table. A stream stores only an offset, a point in the table's history, and shows the rows changed since then, with columns that say whether each row was inserted or deleted and whether it is part of an update. Then a task runs every five minutes, but only when the stream has data, using SYSTEM$STREAM_HAS_DATA in its WHEN clause. The task's MERGE reads the stream into the clean table. Its source first keeps only the newest row for each order, because one order can arrive twice between two runs, and the MERGE would then fail or insert it twice. Because the MERGE is a DML statement that reads the stream, the offset moves forward when it commits; a plain SELECT would not move it. Tasks are created suspended, so I resume the task. Time Travel is my safety net. If a bad MERGE runs, I can query the table as it was before that statement, with BEFORE and the statement's query id, or clone it at that point and swap it in. The default retention is one day, so for important tables I would set a longer one, where the edition allows.",
      short: "A stream on the raw table shows the rows that changed since the last read. A task runs every five minutes, but only when the stream has rows, and its MERGE writes them into the clean table. That also moves the stream forward. One order can come twice in a batch, and then the MERGE fails or inserts it twice, so its source keeps only the newest row for each order. If a MERGE goes wrong, Time Travel shows the table as it was before.",
      points: ["**Stream.** It stores an offset and shows the rows changed since then.", "**Task.** Every five minutes, only when SYSTEM$STREAM_HAS_DATA. Created suspended.", "**One row for each order.** QUALIFY ROW_NUMBER() keeps the newest in the source.", "**MERGE moves the offset** when it commits. A SELECT does not.", "**Time Travel.** Query or clone the table BEFORE a bad statement. Default: one day."],
      basis: "know",
      more: [
        { title: "The flow (checked against the docs, not run)", code: "create or replace stream raw_orders_stream on table raw_orders;\n\ncreate or replace task merge_orders\n  warehouse = transform_wh\n  schedule = '5 MINUTES'\n  when system$stream_has_data('raw_orders_stream')\nas\n  merge into orders o\n  using (\n    -- one order can come twice in a batch: keep its newest row\n    select order_id, amount\n    from raw_orders_stream\n    where metadata$action = 'INSERT'\n    qualify row_number() over (partition by order_id order by loaded_at desc) = 1\n  ) s on o.order_id = s.order_id\n  when matched\n    then update set o.amount = s.amount\n  when not matched\n    then insert (order_id, amount) values (s.order_id, s.amount);\n\nalter task merge_orders resume;\n\n-- the table as it was 5 minutes ago, or just before one statement\nselect * from orders at(offset => -60*5);\nselect * from orders before(statement => '<query id>');", note: "An update shows in a stream as a DELETE and an INSERT pair with METADATA$ISUPDATE true, so the MERGE uses the INSERT rows. loaded_at is a column of the raw table with the time of the load. By default a MERGE ends with an error when two source rows would update the same row. [[sf_streams]] [[sf_tasks]] [[sf_merge]] [[sf_atbefore]]" },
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
        ] },
        "**Lists inside JSON.** `FLATTEN` turns a VARIANT, OBJECT or ARRAY into rows. It drops rows with an empty list unless you set `OUTER => TRUE`."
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
        { q: "Merge live point of sale sales with history?", a: "Stream the sales in with Snowpipe Streaming or the Kafka connector, keep history in a clustered table, and merge with a stream and a task, or define a dynamic table over both with a target lag. [[sf_dt]] The topic **Keep the history of a changing row: the daily type 2 load** shows the order of loads that keeps a star schema fresh within minutes." },
        { q: "Someone dropped a production table an hour ago. What do you do?", a: "Run `UNDROP TABLE`. It works within the Time Travel period, 1 day by default. If somebody already made a new table with the same name, rename that one first. After that, only Snowflake can help, for 7 days of Fail-safe." },
        { q: "`COPY INTO` or Snowpipe?", a: "`COPY INTO` loads a batch on your own warehouse, and each statement is one transaction. Snowpipe loads files as they land, on compute that Snowflake provides. Use COPY for a nightly load, and Snowpipe when files come all day." },
        { q: "Analysts may read the table, but not the email addresses. How do you set that up?", a: "With a masking policy on the column. It's applied each time a query runs: the support role sees the address, and analysts see stars. A row access policy does the same for rows, so each manager sees only their own region. You set both on the table or view, so every tool gets the same answer. They need the Enterprise Edition or a higher one. A row access policy also limits which rows `UPDATE`, `DELETE` and `MERGE` can reach, but it doesn't stop anyone from inserting rows. [[sf_ddm sf_rap]]" }
      ],
      s: "sf_streams sf_tasks sf_atbefore sf_tt sf_pipe sf_clone sf_clonestore sf_share sf_autofill sf_autofillcost sf_dt sf_spstream sf_kafka4 sf_kafka sf_revoke sf_showgrants sf_acl sf_secroles sf_grantpriv sf_grantown b_gd_accenture b_gd_snowcons b_dd_snow b_ph_amzn_sql",
      terms: ["snowflake-stream", "snowflake-task", "snowflake-time-travel", "snowpipe", "snowflake-zero-copy-clone", "snowflake-dynamic-table", "snowflake-load-metadata", "snowflake-access-control", "snowflake-future-grant"] },

    { id: "spark", group: "tools", imp: "more", title: "Spark: shuffles, skew, joins and AQE",
      why: "5 of our 8 saved data engineer postings name Spark, and 3 require it. Netflix asked about broadcast joins [[b_dd_nflx]], Uber about skew and partitions [[b_dd_uber]], and Amazon about join types [[b_lc_amzn]]. None of our 5 analytics engineer and BI postings names it, so it is Less important there.",
      what: "A narrow transformation works on each partition alone. A wide one needs rows from many partitions, and causes a shuffle across the network. Most Spark tuning is about shuffles: avoid them, size them, and fix skew.",
      q: "Explain narrow and wide transformations, and how you would speed up a slow join.",
      a: "A narrow transformation, such as a filter or a map, needs only the rows in one partition, so Spark runs a chain of them together on each machine without moving data. A wide transformation, such as a group by or most joins, needs all rows with the same key in one place, so Spark shuffles: every task writes its rows out by key, and the next stage reads them over the network. The shuffle costs disk, serialization and network time, so it is usually where a slow job spends its time. For a slow join, I first check the sizes. If one side is small, a broadcast join sends it whole to every executor and skips the shuffle of the big side. Spark does this on its own below 10 MB, and a BROADCAST hint asks for it. If both sides are big, Spark uses a sort merge join, and then skew matters: one hot key can make one task run for an hour while the others finish in a minute. Adaptive query execution, on by default since Spark 3.2, splits skewed partitions in sort merge joins, and can switch to a broadcast join at run time once it sees the real sizes.",
      short: "A narrow transformation, such as a filter or a map, needs only the rows in one partition, so it runs without moving data. A wide one, such as a group by or most joins, needs equal keys together, so Spark shuffles rows over the network, which is usually where the time goes. For a slow join, I broadcast a small side, and with two big sides I look for skew, which AQE can split.",
      points: ["**Narrow.** A filter or map works on each partition alone, with no data moved.", "**Wide means shuffle.** A group by or most joins move rows by key across the network, costing disk and network time.", "**Broadcast the small side.** It skips the big side's shuffle; Spark does it below 10 MB, or on a hint.", "**Skew.** In a sort merge join, one hot key can make one task run an hour.", "**AQE.** On by default since Spark 3.2, it splits skewed partitions and can switch to a broadcast join."],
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
        "**Why narrow is cheap**: in the paper that introduced Spark's RDDs, a narrow dependency means each parent partition feeds at most one child partition, so the steps run in a pipeline on one machine, and a lost partition is cheap to recompute. [[rdd_paper]] [[spark_rdd]]",
        "**Where AQE does not help.** It splits skewed partitions only in joins. For a skewed group by, salt the key and aggregate twice.",
        "**How many tasks when Spark reads files?** About one for each 128 MB, set by `spark.sql.files.maxPartitionBytes`.",
        "**When to cache.** Each action may compute its input again from the source. Cache or persist a DataFrame that several actions use."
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
      why: "4 of our 8 saved data engineer postings name Kafka, Kinesis or Flink, and 2 require one. Meta asked to count ride requests in each 15 minute window [[b_aced_meta2]], Uber about 600 million events a day [[b_dd_uber]], and Google about late data [[b_gd_google]]. For analytics engineer and BI interviews it is Less important.",
      what: "A topic is split into partitions. Messages with the same key go to the same partition, in order. In a consumer group, each partition is read by one consumer, which tracks its place with an offset. Lag is how far a consumer is behind.",
      q: "How does Kafka keep order, and what delivery guarantee would you give a clicks pipeline?",
      a: "Kafka keeps order only within a partition. The producer picks the partition from the message key, so all events with the same key, say the same ad, land in the same partition in the order sent. Across partitions there is no order. In a consumer group, each partition is read by exactly one consumer, so the partition count is the most consumers that can share the work. Each consumer tracks its position, the offset of the next message to read, and the guarantee depends on when it saves that position. Save it before processing, and a crash loses messages: at most once. Process first, then save, and a crash repeats some: at least once. For clicks I would use at least once, and make the write idempotent: each click has an event id, and the sink upserts on it, so a repeat does no harm. Kafka can also give exactly once from Kafka to Kafka, with a transactional producer that writes the output and the consumed offsets in one transaction. For an outside database, the answer is to store the offset with the output, or the idempotent write.",
      short: "Kafka keeps order only within a partition: messages with the same key, say the same ad, go to the same partition in the order sent. Saving the offset before processing gives at most once, and processing first gives at least once. For clicks I would use at least once with an idempotent write, an upsert on each click's event id, since Kafka's own exactly once, with a transactional producer, covers only Kafka to Kafka.",
      points: ["**Order per partition.** The same key goes to the same partition, in order; there is no order across partitions.", "**Consumer groups.** Each partition is read by one consumer, so the partition count caps the consumers.", "**Offset timing.** Saving before processing gives at most once; saving after gives at least once.", "**Idempotent sink.** At least once plus an upsert on the event id makes a repeat harmless.", "**Exactly once.** Kafka to Kafka only, with a transactional producer; elsewhere store the offset with the output, or write idempotently."],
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
        ],
        "**Do not lose a write.** `acks` is `all` by default, but `min.insync.replicas` is only 1, so one copy is enough. A common setup is 3 copies, `min.insync.replicas=2` and `acks=all`. With fewer than 2 copies in sync, the write fails with `NotEnoughReplicas` instead of being lost.",
        "**Without a key,** the producer sends a batch to one partition, then picks another. **To keep only the latest value for each key,** set `cleanup.policy=compact`."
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
        { q: "What changed in Kafka 4?", a: "Kafka 4.0, in March 2025, runs without ZooKeeper: KRaft mode, where Kafka keeps its own cluster metadata, is the only mode. It made the new consumer group protocol, which rebalances on the brokers, generally available: opt in with `group.protocol=consumer`, as `classic` is the default. Since 4.2, production-ready share groups, or queues, let several consumers read one partition and acknowledge each record, so partitions no longer cap consumers; use them when per-key order does not matter. [[kafka_40]] [[kafka_42]] [[kafka_cons]] [[kafka_design]]" }
      ],
      s: "kafka_intro kafka_design kafka_cons kafka_mon kafka_topic kafka_ops kafka_40 kafka_42 sr_evo b_aced_meta2 b_dd_uber b_gd_appfolio b_gd_google kafka-producer-configs",
      terms: ["kafka-partition", "kafka-consumer-group", "kafka-consumer-lag", "kafka-offset-commit", "exactly-once-semantics", "idempotent-producer"] },

    { id: "lakehouse", group: "tools", imp: "more", title: "Lakehouse, warehouse and the medallion layers",
      why: "7 of our 8 saved data engineer postings name Databricks. Databricks itself asked for lakehouse against warehouse, the medallion layers and Delta Lake [[b_aced_list]], and Amazon for a medallion model of retail data, and OLTP against OLAP [[b_aced_amzn]].",
      what: "A lake keeps files in open formats in cheap storage. A warehouse keeps managed tables tuned for SQL. A lakehouse puts table features, such as transactions and schema checks, on top of open files, so one copy serves reports and machine learning. The medallion layers name the steps: bronze raw, silver clean, gold ready to use.",
      q: "What is a lakehouse, and how does it differ from a warehouse?",
      a: "A data warehouse stores data in its own managed tables and is tuned for SQL reports. A data lake stores files, usually Parquet, in cheap object storage, and many engines can read them, but plain files have no transactions, so a failed job or two writers at once can leave a table half written. A lakehouse adds a table format on top of the files, such as Delta Lake or Apache Iceberg, which gives transactions and schema checks while the data stays in open files in your own storage. Then one copy can serve SQL dashboards and machine learning jobs. Inside it, the medallion layers name the steps. Bronze keeps the raw data as it arrived, appended, often as strings or semi-structured columns, so nothing is lost to a wrong type. Silver holds cleaned, deduplicated, typed tables. Gold holds aggregates and models shaped for reports. I would pick a warehouse when the work is mostly SQL and the team wants less to run, and a lakehouse when there is a lot of raw data, machine learning, or several engines on the same data.",
      short: "A warehouse keeps data in its own managed tables, tuned for SQL reports. A lakehouse keeps open files in your own cheap storage and adds a table format, such as Delta Lake or Iceberg, for transactions and schema checks, so one copy serves dashboards and machine learning. I pick a warehouse for mostly SQL work with less to run, and a lakehouse for lots of raw data, machine learning or several engines.",
      points: ["**Warehouse.** Managed tables in the vendor's storage, tuned for SQL reports.", "**Plain lake.** Files, usually Parquet, in cheap storage, read by many engines, but with no transactions.", "**Table format.** Delta Lake or Iceberg adds transactions and schema checks on top of open files.", "**Medallion layers.** Bronze is raw as it arrived, silver cleaned and typed, gold shaped for reports.", "**When to pick which.** Warehouse for mostly SQL and less to run; lakehouse for raw data, machine learning or several engines."],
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
        ],
        "**Delta commands to know.** `DESCRIBE HISTORY sales` lists the versions, `SELECT * FROM sales VERSION AS OF 40` reads an old one, `RESTORE TABLE sales TO VERSION AS OF 38` goes back, `OPTIMIZE sales` joins small files, and `VACUUM sales DRY RUN` lists the old files that would be deleted.",
        "**When columns change.** A write fails when a type cannot be converted safely. An INSERT with a new column fails unless you allow it with `mergeSchema` or `WITH SCHEMA EVOLUTION`. A MERGE with `INSERT *` or `UPDATE SET *` ignores extra columns.",
        "**Two Databricks names.** Unity Catalog holds the tables as catalog.schema.object, with access rights, lineage and audit logs. Auto Loader (`cloudFiles`) loads new files as they arrive, and remembers in a checkpoint which ones it has read.",
        "**Parquet or Avro?** Parquet stores data by column, with the lowest and highest value of each part, so a query skips what it does not need. Avro stores data by row and suits messages, such as in Kafka. Schema Registry also takes Protobuf and JSON Schema.",
        "**On Azure:** ADLS Gen2 is storage with real folders, so renaming one is a single step. You cannot switch it back to flat storage. Data Factory moves and transforms data. Synapse has the same engine, and Fabric Data Factory is the next version, on OneLake.",
        "**Apache Iceberg** has time travel too, and columns can change. Its partitions are hidden: a query filters on the date, and Iceberg finds the right files by itself."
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
        { q: "What is Delta Lake?", a: "An open storage layer on Parquet files that adds transactions and schema enforcement, so a failed write does not leave half a table, and data of the wrong shape is refused. Each commit to its transaction log makes a new table version, so you can read an older version (time travel). It is Databricks' default table format. [[dbx_lh dbx_delta dbx_hist]]" },
        { q: "Why keep bronze at all?", a: "To rebuild silver and gold when a rule was wrong, without asking the source again. It is also the record of what really arrived." },
        { q: "Where do the data quality checks go?", a: "Between bronze and silver for types, keys and allowed values. Between silver and gold for totals that must match." },
        { q: "How do you partition these tables?", a: "The topic Partitioning, clustering and bucketing past 1 TB has the rules. In short: under 1 TB do not partition, and on Databricks prefer liquid clustering. [[dbx_part]]" },
        { q: "Time travel to a version that is 12 days old fails, but the history still lists it. Why?", a: "The history is kept for 30 days, but old data files only for 7 days by default, and VACUUM deletes them. On Databricks Runtime 18.0 and above, and from 12.2 LTS on Unity Catalog managed tables, older versions cannot be read even before VACUUM runs. To go back further, raise `delta.deletedFileRetentionDuration` before you need it." },
        { q: "A table has 200,000 small files and reads slowly. What do you run?", a: "OPTIMIZE, which joins small files into larger ones. VACUUM only deletes old files and does not help here. On Unity Catalog managed tables, predictive optimization does it for you." },
        { q: "ETL or ELT?", a: "ETL changes the data before it loads it, with an engine of its own. ELT loads the raw data first and changes it inside the warehouse, for example with dbt. ELT fits a modern warehouse or lakehouse, because it has the computing power, and the raw data stays for later questions. ETL fits when the target is too small for heavy work, or when a rule says that data must be checked before it is loaded. [[ms_etl]]" }
      ],
      s: "dbx_lh dbx_medal dbx_part sf_iceberg b_aced_list b_aced_amzn databricks-clustering learn-data-lake-storage-namespace",
      terms: ["medallion-architecture", "delta-lake", "apache-iceberg", "data-lake", "data-warehouse", "oltp", "olap"] }
  ]);
})();
