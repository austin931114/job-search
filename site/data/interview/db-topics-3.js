// Databases interview guide, part 5: moves, upgrades and changes, the server underneath, SQL to write, and other engines.
(function () {
  var G = window.INTERVIEW.db;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ moves, upgrades and changes
    { id: "migrate", group: "change", imp: "more", title: "Moving a database",
      terms: ["dms", "pipe-cdc", "replication", "cutover", "data-migration-validation"],
      why: "More important: above all for AWS support jobs, because AWS's posting for a database support engineer names migrations, [[aws_job]] and two of the three candidate reports that name them are from AWS (2022 and 2025). [[r22]] For support jobs elsewhere, treat it as Less important.",
      what: "Copy everything once, keep the copy up to date while the old one still runs, then switch the app over. AWS's posting for a database support engineer names migrations, and two AWS candidates report questions about them. [[aws_job r22]] AWS's tool for it is DMS, the Database Migration Service. AWS Support also has an area with the same first letters: Developer and Mobile Services. [[aws_dms]]",
      short: "I'd ask for the engine, the size, the changes per second, and how much downtime is allowed. If a few hours are fine, a dump and restore is simple and safe. If not, I copy everything once, then keep it up to date from the change log, with DMS or the engine's replication. For the switch, I stop writes, let it catch up, compare the numbers and move the app, with an agreed way back.",
      points: ["Ask for the engine and version, the size, the changes per second, and how much downtime is really allowed.", "If a few hours are fine, a dump and restore is simple and safe.", "Otherwise copy everything once and keep it up to date from the change log, with DMS or the engine's own replication.", "Rehearse with a copy, to find the surprises, such as missing indexes, ID counters, permissions and texts that get cut.", "For the switch, stop writes, let the copy catch up, compare the numbers and move the app, with a way back agreed first."],
      table: { head: ["What people check", "What they forget", "What happens then"],
        rows: [
          ["Row counts", "The ID counters (sequences)", "The first insert fails: `duplicate key value` [[pg_lrlim]]"],
          ["Tables", "Other indexes, foreign keys, triggers. DMS creates tables and primary keys, and little else [[dms_tr]]", "Slow queries, and rules that no longer run"],
          ["Data types", "Very long texts and JSON. DMS cuts them at 32 KB by default [[dms_best]]", "Broken documents, and a warning only in the task log [[dms_best]]"],
          ["The app's user", "Rights, settings, time zone, and how text is sorted and compared", "`permission denied`, or other results"],
          ["The copy is finished", "How you'd go back", "No way out on a bad night"]
        ] },
      checks: [
        "Before: list the engine versions, size, extensions, tables without a primary key, long transactions, and how long the app may be down.",
        "During: `CDCLatencySource` says how far DMS is behind in reading, `CDCLatencyTarget` in writing. If only the second one is high, check the new database first, then the network and DMS's own server. [[dms_lat kc_dms]]",
        "Before the switch: turn on DMS data validation, or compare counts and sums yourself. [[dms_valid]]",
        "The switch: stop writes, wait until nothing is left to copy, set the counters, turn on triggers and backups, move the app, and keep the old one for a while. [[pg_lrlim dms_best]]"
      ],
      breaks: [
        "Checking only the row counts. The ID counters may not have moved, and then the first insert fails with `duplicate key value`. [[pg_lrlim]]",
        "Trusting DMS to bring everything. It creates tables and primary keys and little else, and it cuts very long texts at 32 KB by default. [[dms_tr dms_best]]",
        "Switching without a way back. Agree first until when you can return, and what happens to new data."
      ],
      q: "A customer wants to move a large database to AWS with very little downtime. How would you plan it?",
      a: "I'd start with questions: which engine and version, how big, how many changes per second, and how much downtime is really allowed. If a few hours are fine, a dump and restore is simple and safe. If not, I copy everything once and keep the new one up to date by following the change log. On AWS that's the job of DMS, or of the engine's own replication when both sides are the same engine. Then I test before the real date: a full rehearsal with a copy, to see how long it takes and what breaks. The usual surprises are missing indexes, ID counters that start again at one, users and permissions, and very long texts that get cut. For the switch, I stop writes, wait until the copy is up to date, compare the numbers, and point the app at the new address. And I agree on a way back first: until when can we return, and what happens to new data?",
      basis: "know", s: "dms_best dms_lat dms_valid pg_lrlim" },

    { id: "upgrade", group: "change", imp: "less", title: "Upgrading the database",
      why: "Less important: one AWS database support candidate (2019) names upgrades among the topics of a written test. It's also part of a database support engineer's daily work. [[r22]]",
      what: "A minor version fixes bugs and is usually a short restart. A major version can change behavior, so it needs a test. [[pg_upg rds_major]]",
      short: "I'd do it twice: first on a copy from a snapshot, where I measure the time, run the app's tests and compare the plans of its most important queries, then for real. Just before the real one, I take a snapshot, tell people the time window, and write down when we'd go back. Afterwards I run `ANALYZE`, because old statistics may be gone, and I watch the slowest queries for a day.",
      points: ["Do it twice: first on a copy from a snapshot, then for real.", "On the copy, measure the time, run the app's tests, and compare the plans of its most important queries.", "Read the release notes, and check the drivers and the extensions.", "Take a snapshot just before, tell people the time window, and write down when you'd go back.", "Run `ANALYZE` afterwards, and watch the slowest queries for a day."],
      breaks: [
        "Queries are slow afterwards. The planner has no statistics yet, or it now picks other plans. On RDS for PostgreSQL, run `ANALYZE` after a major upgrade. [[rds_major]]",
        "The upgrade is refused: an old replication slot, an unfinished prepared transaction, or an extension that isn't supported. [[rds_major]]",
        "The app can't connect any more: an old driver, or encryption that is now required. [[rds_ssl]]",
        "There's no way back, because automatic backups were off and nobody took a snapshot. [[rds_major]]"
      ],
      cmds: [
        { c: "select version();", m: "What is really running." },
        { c: "pg_upgrade --check -b OLD/bin -B NEW/bin -d OLD/data -D NEW/data", m: "On your own server: looks for problems and changes nothing. [[pg_pgupg]]" },
        { c: "ANALYZE;", m: "Fresh statistics for the whole database. Do it before the users come back. [[rds_major]]" }
      ],
      q: "How do you upgrade a production database to a new major version safely?",
      a: "I'd do it twice: first on a copy, then for real. I restore a snapshot, upgrade that copy, and measure how long it takes. Then I run the app's tests and its most important queries against it, and compare the plans. I also read the release notes for things that were removed, and check the drivers and the extensions. For the real one, I take a snapshot just before, tell people the time window, and write down when we would go back. If an hour of downtime is too much, I'd use a blue/green deployment on RDS: the new version runs next to the old one and stays in sync, and the switch usually takes less than a minute. Afterwards I run ANALYZE, because old statistics may be gone, and I watch the slowest queries for a day. The old one stays until the customer has said that everything works.",
      basis: "know", s: "rds_major rds_bg pg_pgupg" },

    { id: "ddl", group: "change", imp: "less", title: "Changing a table that is in use",
      why: "Less important: GitLab's database engineers review such changes for other teams. [[gl_dbre]] A prep vendor's question list for data engineers at DoorDash (2025) has one on adding and filling a column in a very large table without downtime.",
      what: "The change itself is often instant. Getting the lock for it is the risk. GitLab's database engineers review such changes for other teams. [[pg_alter gl_dbre]]",
      short: "The change was fast, but it had to wait for its lock: in production, a long query or an open transaction was using the table, and every new query on it waited behind the change. Staging had no such query. I'd cancel the migration first, because it can run again, then find the session it waited for. To prevent it, every migration gets a `lock_timeout` of two seconds, so it fails instead of blocking everyone.",
      points: ["The change was fast, but it had to wait for its lock, because a long query or an open transaction was using the table.", "Every new query on that table then waited behind the `ALTER TABLE`.", "Cancel the migration first, because it can be run again, then look for the session it was waiting for.", "Give every migration a short lock timeout, so it fails and tries again instead of blocking everyone.", "Split big changes: add the column, fill it in small batches, and remove the old column in a later release."],
      table: { head: ["Step", "Why"],
        rows: [
          ["`set lock_timeout = '2s';`", "It gives up instead of making everyone wait behind it. [[pg_client]]"],
          ["Add the column with no rewrite of the table", "A constant default is fine in PostgreSQL. A value that is different for each row rewrites the table. [[pg_alter]]"],
          ["Fill old rows in small batches", "One huge update holds its locks to the end and makes replicas fall behind"],
          ["Create the index `CONCURRENTLY`", "Writes keep working. If it fails, it leaves an invalid index to remove. [[pg_create]]"],
          ["Add a constraint as `NOT VALID`, then validate it", "The long check runs with a weaker lock. [[pg_alter]]"],
          ["Remove the old column in a later release", "The old code still reads it until every server has the new version"]
        ] },
      checks: [
        "Look for long transactions first. One old report is enough to hold up the change.",
        "PostgreSQL can undo a schema change inside a transaction. MySQL can't: `ALTER TABLE` commits everything before it. [[my_implicit]]"
      ],
      breaks: [
        "Trusting the test in staging. No long query held the table there, so look for long transactions in production before you start.",
        "Waiting for the migration to finish. Every new query on the table waits behind it, so cancel it first; it can be run again.",
        "Removing the old column in the same release. The old code still reads it until every server has the new version."
      ],
      q: "A migration took 10 milliseconds in staging and froze production for four minutes. Why?",
      a: "The change was fast, but it had to wait for its lock. In production some long query or an open transaction was using the table. The ALTER TABLE waited for it, and every new query on that table waited behind the ALTER. Staging had no such query, so nobody saw it. To get the site back, I cancel the migration first, because it can be run again. Then I look for the session it was waiting for. To prevent it, I give every migration a short lock timeout, like two seconds, so it fails instead of blocking everyone, and then tries again. I check for long transactions before I start. And I split big changes: add the column, fill it in small batches, build the index without blocking writes, and remove the old column in a later release. That way the old and the new version of the app both work at every step.",
      basis: "know", s: "pg_alter pg_client pg_create" },

    // ------------------------------------------------------------ the server underneath
    { id: "disk", group: "server", imp: "less", title: "The disk is full",
      why: "Less important: an AWS support candidate (2022) reports a full `tempdb` in SQL Server, and Supabase's posting for database support names growth of the change log. [[r22]] Learn it anyway, because the outage is total and the wrong move is permanent.",
      what: "First make it write again safely. Then find what grew, or it fills up again. [[rds_trouble]]",
      short: "First I get it writing again by adding storage. Then I look for the other 800 GB, and my first guess is the change log: PostgreSQL keeps it for every replication slot, so a slot left behind by a tool that was switched off makes it grow forever. I'd list the slots, ask if anything still needs the inactive one, and then drop it. I never delete log files by hand.",
      points: ["Get it writing again first by adding storage, and on RDS choose the size carefully, because making it smaller later means a new copy.", "Suspect the change log first, because PostgreSQL keeps it for every replication slot, even one whose tool was switched off.", "List the slots, and ask the team before you drop the inactive one.", "Never delete log files by hand, because the database may need them to start.", "If it isn't the log, check temporary files, server logs and other databases on the same machine."],
      table: { head: ["What grew", "Why", "Safe fix"],
        rows: [
          ["Change log", "A replication slot that nobody reads, or archiving that fails [[pg_slots pg_pitr]]", "Drop the unused slot, or repair the archiving"],
          ["Temporary files", "A huge sort or join [[pg_mem]]", "Cancel the query"],
          ["A table", "Old data, or dead rows [[pg_vac]]", "Drop old partitions. A rebuild needs space first"],
          ["SQL Server's log", "No log backups with the full recovery model [[ms_full]]", "Back up the log"],
          ["tempdb in SQL Server", "Big sorts, temporary tables, old row versions [[ms_tempdb]]", "Find the session that uses it"]
        ] },
      checks: [
        "Look at the shape of the free space graph. A steady slope is something that always grows. A cliff is one job.",
        "On RDS, storage can grow in place but not shrink. For that you need a new copy, for example a blue/green deployment. [[rds_store rds_bgnew]]",
        "RDS autoscaling has a maximum, and it waits between two increases. One big load can outrun it. [[rds_auto]]"
      ],
      breaks: [
        "Deleting log files by hand to make room. The database may need them to start, so find out what keeps them instead.",
        "Deleting old rows first. A delete writes even more log, and the space usually doesn't go back to the disk. [[pg_vac]]",
        "Adding far too much storage on RDS to be safe. It can grow in place but not shrink, so a smaller disk later means moving to a new copy. [[rds_store rds_bgnew]]"
      ],
      q: "The disk is full, the database is down, and the tables are only 200 GB of 1 TB. Where do you look?",
      a: "First I get it writing again, so I add storage. On RDS I choose the size carefully, because making it smaller later means moving to a new copy. Then I look for the other 800 gigabytes. My first guess is the change log. PostgreSQL keeps it for every registered reader, and if a tool was switched off but its replication slot stayed, the log grows forever. I list the slots and look for one that's inactive and holds a lot. Before I drop it, I ask the team if anything still needs it. I never delete log files by hand, because the database may need them to start. If it isn't the log, I check temporary files, server logs and other databases on the same machine. Last, I add alerts at several levels, and one for inactive slots, so next time we hear about it days earlier.",
      basis: "know", s: "pg_slots rds_store rds_trouble" },

    { id: "iostat", group: "server", imp: "less", title: "Reading iostat and vmstat",
      why: "Less important: in 2 of the 116 candidate reports behind this guide, the interviewer handed over raw output to read, and at Elastic in 2025 it was `iostat` from two machines. [[r22]]",
      what: "\"Here is the output. What do you see?\" An Elastic candidate reports that they had to compare iostat from two machines. [[m_iostat m_vmstat r22]]",
      short: "Server B. Both finish about the same number of reads and writes per second, but A answers each in about a millisecond, while B needs around forty and has more than a hundred requests in line. B's total is a round three thousand per second, which looks like a limit of the disk, not broken hardware. Next I'd compare the disk type and its limits, then look for a query that suddenly reads far more.",
      points: ["Compare line by line: both finish about the same number of reads and writes per second.", "Server B has the problem, because each request takes around forty milliseconds, with more than a hundred in line.", "B's total is a round three thousand per second, which looks like a limit of the disk, not broken hardware.", "Next, compare the disk type and its limits, and on AWS look at the queue depth and the IOPS metrics.", "Then look for a query that suddenly reads far more than before, and only then talk about a faster disk."],
      ex: { label: "Two servers, same workload (example numbers)",
        code: "iostat -xy 1 1          r/s   w/s  r_await  w_await  aqu-sz  %util\nserver A   nvme1n1     2750   150      0.9      1.2     2.7     62\nserver B   nvme1n1     2860   140     38.0     41.0   114.4    100",
        note: "Both finish about 3,000 reads and writes per second. A answers in 1 ms. On B, every request takes about 40 ms, and 114 of them stand in line. B's reads and writes add up to exactly 3,000 per second, a typical limit of a cloud disk. Check its type and settings." },
      table: { head: ["Column", "What it tells you", "Trap"],
        rows: [
          ["`r_await`, `w_await`", "Milliseconds per read and write, including the time in line", "Compare with a good server, not with a fixed number"],
          ["`aqu-sz`", "How many requests stand in line", "A long line with a short wait is fine"],
          ["`%util`", "How much of the time the disk was busy", "On SSDs, 100% doesn't mean that it can't do more [[m_iostat]]"],
          ["vmstat `r`", "Programs that want CPU now", "More than the number of cores means a line"],
          ["vmstat `si`, `so`", "Memory moved from and to swap", "Steady numbers there mean too little memory"]
        ] },
      checks: [
        "The first report shows the average since boot. Skip it, or use `-y`. [[m_iostat]]",
        "Say what is normal first, then what isn't. Then give the next check."
      ],
      breaks: [
        "Taking the first report as the current state. It shows the average since boot, so skip it or use `-y`. [[m_iostat]]",
        "Judging by `%util` alone. On SSDs, 100% doesn't mean that the disk can't do more, so look at the time per request. [[m_iostat]]",
        "Asking for a faster disk first. `iostat` doesn't say why there are so many requests, so look for a query that suddenly reads far more than before."
      ],
      q: "Here is iostat from two database servers. Which one has a problem, and what would you check next?",
      a: "I compare them line by line. Both finish about the same number of reads and writes per second. Server A answers each one in about a millisecond. Server B needs around forty, and more than a hundred requests are waiting in line. So B's disk gets more requests than it can answer. I also see that B's reads and writes add up to a round number, three thousand per second. That looks like a limit of the disk, not like broken hardware. So next I'd compare the disk type and its limits on both servers. On AWS I'd look at the queue depth and the IOPS metrics, and check if a burst credit has run out. I wouldn't trust the percent busy column alone, because modern disks do many things at once. What iostat doesn't tell me is why there are so many requests. So I'd look for a query that suddenly reads far more than before, and only then talk about a faster disk.",
      basis: "know", s: "m_iostat kc_iops rds_storage" },

    { id: "memory", group: "server", imp: "less", title: "Memory and swap",
      why: "Less important: 3 of the 116 candidate reports behind this guide name memory, among them database support at Oracle (2024) and support at Elastic (2026). [[r22]] A MongoDB support candidate (2023) also reports a round on how the operating system manages memory.",
      what: "A database uses memory on purpose, to keep pages close. High use is normal. Swapping, and a killed process, are not.",
      short: "Signal 9 means that something killed it from outside; it didn't crash by itself. On Linux, the most common reason is that memory ran out and the kernel picked the biggest process, so I look for \"killed process\" in the kernel's log at that time. Then I ask what used the memory: too many connections, one huge sort, or another program. The data is fine, because the database recovers from its log.",
      points: ["Signal 9 means that something killed it from outside; it didn't crash by itself.", "On Linux, the usual reason is that memory ran out and the kernel picked the biggest process.", "Look for \"killed process\" in the kernel's log at that time.", "Ask what used the memory: too many connections, one report with a huge sort, or another program.", "The data is fine, because the database recovers from its log; to prevent the next one, lower the sort setting or the number of connections."],
      breaks: [
        "Too many connections, or many big sorts at the same time. In PostgreSQL, `work_mem` counts for each sort, not for each query. [[pg_mem]]",
        "Linux kills the database when memory runs out. The kernel log shows `Out of memory: Killed process`. PostgreSQL then closes all connections and usually recovers by itself. The apps must connect again. [[pg_kernel]]",
        "The server swaps, and everything gets slow at once. On RDS, some swap is normal while enough memory stays free. [[kc_swap]]"
      ],
      cmds: [
        { c: "free -h", m: "`available` is what programs can still get. A low `free` alone is normal. [[m_free]]" },
        { c: "vmstat 1", m: "Watch `si` and `so`. Zeros are good. [[m_vmstat]]" },
        { c: "journalctl -k | grep -i 'killed process'", m: "Was the database killed for memory?" }
      ],
      q: "The database restarted by itself last night. The log says a process was terminated by signal 9. What happened?",
      a: "Signal 9 means that something killed it from outside. It didn't crash by itself. The most common reason on Linux is that the server ran out of memory, and the kernel picked the biggest process. So I look in the kernel's log at that time for the words \"killed process\". If I find it, I ask what used the memory: too many connections, one report with a huge sort, or another program on the same machine. In PostgreSQL the memory setting for sorts counts for each sort in each session, so a generous value and a hundred users can be too much. Restarting is the database's normal reaction, because the shared memory could be damaged. The data is fine, since it recovers from its log. To prevent it, I'd lower that setting or the number of connections, and give the one big report its own value. If it happens on RDS, I'd check the free memory metric first.",
      basis: "know", s: "pg_kernel pg_mem kc_lowmem" },

    // ------------------------------------------------------------ SQL
    { id: "joins", group: "sql", imp: "more", title: "Joins, and rows that go missing",
      terms: ["left-join", "inner-join", "sql-null", "count-star", "group-by", "join-fan-out"],
      why: "More important: SQL is the most reported database subject, named in 36 of the 116 candidate reports behind this guide. [[r22]] Join types came up in a Google phone screen in 2025, and joins and grouping in an AWS one in January 2026.",
      what: "An inner join keeps only pairs. A left join keeps every row of the first table. [[pg_join]]",
      short: "I start from `customers` and left join `orders`, with `o.status = 'paid'` inside the `ON` clause, then group by customer and use `count(o.id)`. In `WHERE`, that condition would remove the customers without orders, because their order columns are NULL. `count(*)` would give them one instead of zero. I'd test it on a customer with two paid orders, one with only a failed order, and one with none: two, zero and zero.",
      points: ["Start from the customers with a left join, because every one of them has to appear.", "Put the condition \"paid\" into `ON`, because in `WHERE` it filters out the customers without orders.", "Group by customer.", "Count the order's ID, not the star, because `count(*)` gives one for a customer with no orders.", "Test it with two paid orders, only a failed order, and no order: two, zero and zero."],
      ex: { label: "Find customers with no orders (tested on PostgreSQL 16)",
        code: "select c.name\nfrom customers c\nleft join orders o on o.customer_id = c.id\nwhere o.id is null;\n\n-- the same with NOT EXISTS, which is safe with NULLs\nselect name from customers c\nwhere not exists (select 1 from orders o\n                  where o.customer_id = c.id);" },
      breaks: [
        "A filter such as `o.status = 'paid'` in `WHERE` removes the customers without orders. Put it into `ON`. [[pg_join]]",
        "`NOT IN (select customer_id ...)` returns nothing at all if one `customer_id` is NULL. [[pg_sub]]",
        "A join repeats rows. An order with two payments is counted twice, so the total is too high. In my test, 120 became 170."
      ],
      checks: [
        "Count the rows before and after each join. If the number grows, one side has several matches.",
        "Test your query on five rows that you can check in your head. Include a NULL and a customer without orders."
      ],
      q: "Write a query that shows every customer and the number of paid orders, including customers with none.",
      a: "I start from the customers, because every one of them has to appear. Then I left join the orders, and here's the trap: the condition \"paid\" has to go into the join, not into the where. If I put it into the where, customers without orders have NULL there, so they get filtered out, and my left join has become an inner join. Then I group by customer and count the order's ID, not the star. Count star would give one for a customer with no orders, because the row still exists. Before I hand it over, I'd test it with a few rows: a customer with two paid orders, one with only a failed order, and one with none. I should see two, zero and zero. I say all this while I write, because the interviewer wants to hear how I check it.",
      basis: "know", s: "pg_join",
      c: ["select c.id, c.name, count(o.id) as paid_orders from customers c left join orders o on o.customer_id = c.id and o.status = 'paid' group by c.id, c.name order by paid_orders desc;"] },

    { id: "grouping", group: "sql", imp: "more", title: "Grouping, and finding duplicates",
      terms: ["group-by", "having", "sql-where", "row-number", "count-star", "transaction"],
      why: "More important: an AWS phone screen in January 2026 had short questions on joins and grouping, and one production support candidate had a whole round on SQL, with duplicate rows to remove. [[r22]] A Google phone screen in 2025 asked for a nested subquery rewritten with `case`.",
      what: "`WHERE` filters rows before grouping. `HAVING` filters the groups afterwards. [[pg_agg]]",
      short: "First I ask what a duplicate is, for example the same email. To find them, I group by email and keep the groups with more than one row. To remove them, I number the rows inside each email with `row_number()`, newest first, look at that list, and delete everything above one inside a transaction. Then I add a unique constraint, so the database refuses the next copy, and look for the cause.",
      points: ["Ask what counts as a duplicate, and which row should stay, usually the newest.", "Find them by grouping on that column and keeping groups with `having count(*) > 1`.", "Number the rows inside each group with `row_number()`, newest first, and delete everything above one.", "Look at the list before you delete, and delete inside a transaction.", "Add a unique constraint, and look for the cause, often a job repeated after a timeout."],
      ex: { label: "Three queries worth knowing by heart (tested)",
        code: "-- values that appear more than once\nselect email, count(*)\nfrom customers\ngroup by email\nhaving count(*) > 1;\n\n-- share of failed orders per customer\nselect customer_id,\n  round(100.0 * count(*) filter (where status = 'failed')\n        / count(*), 1) as pct_failed\nfrom orders\ngroup by customer_id;\n\n-- delete the copies, keep the newest\ndelete from people p\nusing (select id, row_number() over\n         (partition by email order by id desc) as rn\n       from people where email is not null) d\nwhere p.id = d.id and d.rn > 1;",
        note: "`filter` and `delete ... using` are PostgreSQL. In MySQL or SQL Server, write `sum(case when status = 'failed' then 1 else 0 end)` and `delete p from people p join (...) d on ...`." },
      breaks: [
        "`count(*)` counts rows. `count(column)` skips NULLs. The two numbers can differ.",
        "`100 * 1 / 3` is 33 in many databases, because whole numbers stay whole. Write `100.0`.",
        "`partition by` and `group by` put all empty values (NULL) into one group. Without `where email is not null`, the delete keeps only one of all the people without an email. I tried it.",
        "A delete without checking. First run the inner select, look at the rows, then delete inside a transaction."
      ],
      checks: [
        "Ask what counts as a duplicate: the same email, or the same email and the same day?",
        "After the cleanup, add a unique constraint. Without it, the copies come back."
      ],
      q: "A table has duplicate rows. How do you find them, remove them, and stop them from coming back?",
      a: "First I ask what a duplicate is here, for example the same email. To find them, I group by email and keep the groups with more than one row. Then I decide which one stays, usually the newest, and I ask the owner of the data, because the older row may have orders attached. To delete the others, I number the rows inside each email with row number, newest first, and delete everything above one. I look at that list before I delete, and I do it inside a transaction. To stop it, I add a unique constraint, so the database refuses the next copy. And I look for the cause. Often a job was repeated after a timeout, without a check. At work, scripts in SQL, Bash and C#, together with Great Expectations checks, cut our validation time by half. So I like checks that run on every load, not once a year.",
      basis: "work", s: "pg_agg pg_win" },

    { id: "window", group: "sql", imp: "more", title: "Window functions",
      what: "They calculate over a group of rows but keep every row. Use them for \"the latest per customer\" and \"compared with the row before\". [[pg_win]]",
      short: "In words: for each customer, sort the orders by date, newest first, and take the first one. In SQL, that's `row_number()`, partitioned by customer and ordered by date descending, inside an inner query, because the number doesn't exist yet when `WHERE` runs. Outside, I keep the rows with number one. If two orders can have the same time, I add the order ID to the sorting, so the answer is the same every time.",
      points: ["Say it in words first: for each customer, sort by date, newest first, take the first.", "Use `row_number()`, partitioned by customer and ordered by date descending.", "Filter on number one in an outer query, because the number doesn't exist yet when `WHERE` runs.", "Add the order ID to the sorting, so two orders with the same time give the same answer every time.", "On a big table, an index on customer and date helps, because the rows are already in the right order."],
      why: "More important since 2026-12-23: in one reported Google technical solutions consultant interview, a role close to support, two rounds asked about window functions, the second with `rank` and `dense_rank`. SQL is the most reported database subject in the question bank, with 17 reported questions from 2024 to 2026, 15 of them from technical support and solutions interviews.",
      ex: { label: "The newest order of each customer (tested)",
        code: "select customer_id, id, amount\nfrom (\n  select o.*, row_number() over\n    (partition by customer_id\n     order by created_at desc) as rn\n  from orders o\n) t\nwhere rn = 1;",
        note: "You can't write `where row_number() ... = 1` directly, because window functions run after `WHERE`. That's why there is an outer query. [[pg_win]]" },
      table: { head: ["Function", "Scores 90, 90, 80 become", "Use it for"],
        rows: [
          ["`row_number()`", "1, 2, 3", "Exactly one row per group"],
          ["`rank()`", "1, 1, 3", "Places in a race"],
          ["`dense_rank()`", "1, 1, 2", "\"The second highest value\""],
          ["`lag(x)`", "The value of the row before", "Change from day to day"]
        ] },
      checks: [
        "Say what a tie should do before you choose between the first three.",
        "Say it in words first: \"For each customer, sort by date, take the first.\""
      ],
      breaks: [
        "Writing `where row_number() ... = 1` in the same query. Window functions run after `WHERE`, so the number has to come from an inner query. [[pg_win]]",
        "Using `rank()` to get one row per customer. Two orders with the same time share place 1, so that customer appears twice.",
        "Leaving ties open. With the same time twice, `row_number()` picks one by chance, so add the order ID to the sorting."
      ],
      q: "How would you get the latest order for every customer?",
      a: "In words: for each customer, sort the orders by date, newest first, and take the first one. That's a window function. I use row number, partitioned by customer and ordered by date descending, and keep the rows with number one. It has to be in an inner query, because the number doesn't exist yet when the where clause runs. Then I ask one question: what if two orders have the same time? Row number picks one of them by chance, so I'd add the order ID to the sorting to get the same answer every time. If the table is big, I also think about speed. An index on customer and date helps, because the rows are then already in the right order. In PostgreSQL there's a shorter way with distinct on. But row number works in nearly every database, so I'd write that one in an interview.",
      basis: "know", s: "pg_win pg_sel" },

    // ------------------------------------------------------------ other engines
    { id: "names", group: "engines", imp: "less", title: "The same thing in four relational databases",
      why: "Less important: 6 of the 116 candidate reports behind this guide are from Microsoft and 6 from Oracle, and two AWS candidates name SQL Server's `tempdb`. [[r22]] If the posting names an engine, treat that engine's part as More important.",
      what: "The questions stay the same, and only the names change. If the posting names an engine, treat its column as More important.",
      short: "The questions stay the same in every relational database: is it working or waiting, which statement, and what changed? What changes is where I look. In SQL Server, I'd start with the running requests and their wait types, and follow the blocking session to the first one. Where I still have to learn, I say so, check the documentation before I change anything, and ask a colleague to review my first cases.",
      points: ["The questions stay the same: is it working or waiting, which statement, and what changed?", "In SQL Server, start with the running requests and their wait types, and follow the blocking session to the first one.", "Name the parts you know in the other engine, such as Oracle's redo log, undo, Data Guard and the AWR report.", "Say openly what you'd still have to learn, and don't pretend to know more.", "Check the documentation before you change anything, and ask a colleague to review your first cases."],
      table: { head: ["Question", "PostgreSQL", "MySQL", "SQL Server, Oracle"],
        rows: [
          ["Who is doing what?", "`pg_stat_activity` [[pg_act]]", "`SHOW FULL PROCESSLIST`", "`sys.dm_exec_requests` [[ms_exec]]. Oracle: `V$SESSION`"],
          ["What cost the most?", "`pg_stat_statements` [[pg_stmt]]", "`sys.statement_analysis` [[my_sys]]", "Query Store [[ms_qs]]. Oracle: an AWR report [[ora_awr]]"],
          ["Old row versions", "In the table, cleaned by vacuum [[pg_vac]]", "Undo log, cleaned by purge [[my_purge]]", "Version store in tempdb [[ms_tempdb]]. Oracle: undo"],
          ["Change log", "WAL [[pg_wal]]", "Redo log and binary log [[my_rec]]", "Transaction log [[ms_log]]. Oracle: redo log"],
          ["Take over", "A standby is promoted [[pg_fail]]", "A replica is promoted", "Always On groups. Oracle: Data Guard, switchover or failover [[ora_dg]]"],
          ["Default isolation", "Read Committed [[pg_iso]]", "Repeatable Read [[my_iso]]", "Read Committed in both [[ms_iso ora_iso]]"]
        ] },
      checks: [
        "Learn one engine well, and only the first commands of a second one.",
        "Say it openly: \"I know PostgreSQL best. In SQL Server I'd look for the same thing in the requests view.\""
      ],
      breaks: [
        "Pretending to know all four engines. Say which one you know best, and where you'd look for the same thing in the other.",
        "Answering only \"I'd have to learn that\". Start with what stays the same: the questions, the method, and answers that customers understand.",
        "Assuming that the defaults are the same. MySQL's default isolation level is Repeatable Read, while the other three use Read Committed. [[my_iso pg_iso ms_iso ora_iso]]"
      ],
      q: "You know PostgreSQL. Our customers use SQL Server and Oracle. How would you handle that?",
      a: "The questions stay the same in every relational database: is it working or waiting, which statement, what changed? What changes is where I look. In SQL Server, I'd start with the running requests and their wait types, and follow the blocking session to the first one. I've built ETL pipelines on SQL Server, and I've made a data warehouse 20% faster, so this work isn't new to me. Oracle I'd have to learn. I know the names of the parts: the redo log, undo, Data Guard for the standby, and the AWR report, which shows what the database did in one period, such as the bad hour. I wouldn't pretend to know more than that. For the first weeks I'd check the documentation before I change anything, and I'd ask a colleague to review my first cases. What I bring on day one is the method, and answers that customers understand.",
      basis: "work", s: "ms_exec ms_block ora_awr ora_dg",
      own: "Say which database the warehouse ran on, and what you changed to make it 20% faster. They will ask." },

    { id: "nosql", group: "engines", imp: "less", title: "MongoDB, DynamoDB, Redis and Snowflake in one page",
      why: "Less important: go deep only on the engine that the posting names. For AWS support jobs that is DynamoDB, which 56 of 78 postings name, so treat its part as More important there. Of 25 support roles at database and data companies, 7 name MongoDB and 4 name Snowflake. [[r22]]",
      what: "Learn one typical failure for each. That's usually enough, unless the job is at that company.",
      short: "The limit isn't only for the table: each partition has its own, about a thousand small writes per second. The partition key decides where an item goes, so with today's date as the key, every write lands in one partition while the rest is idle. I'd ask for the key and the exact reason in the error, then spread the writes, for example with a number from zero to nine in the key.",
      points: ["Each partition has its own limit, about a thousand small writes per second.", "The partition key decides where an item goes, so with today's date as the key, every write lands in one place.", "Ask for the exact reason in the error: the table, an index or a key range.", "Spread the writes, for example with a number from zero to nine in the key, or with a key that already varies.", "Agree on the price with the customer first, because reading a full day then takes ten queries."],
      table: { head: ["Engine", "Where to look first", "The typical failure"],
        rows: [
          ["MongoDB", "`db.currentOp()`, `.explain(\"executionStats\")` [[mg_op mg_plan]]", "`COLLSCAN`: four million documents read to return fifty. Index order: equality, sort, range [[mg_esr]]"],
          ["DynamoDB", "The reason in the throttling error [[dd_throttle]]", "All writes use one key, such as today's date. One partition takes about 1,000 writes of up to 1 KB per second [[dd_part]]"],
          ["Redis", "`SLOWLOG GET`, memory use [[rd_lat]]", "One slow command holds up everyone, because it does one thing at a time [[rd_lat]]"],
          ["Snowflake", "Query History, then the query profile [[sf_prof]]", "The query waits in line, reads too many partitions, or spills to disk. Each needs a different fix [[sf_queue]]"]
        ] },
      checks: [
        "Redis: if the primary keeps nothing on disk and restarts by itself, it comes back empty, and its replicas copy the empty state. [[rd_rep]]",
        "MongoDB: a member that was away longer than the change log (oplog) reaches back needs a full new copy. [[mg_resync]]",
        "DynamoDB: one Query or Scan call returns at most 1 MB. If rows are missing, the code probably reads only the first page. [[dd_page]]"
      ],
      breaks: [
        "Raising the table's capacity. If one key takes most of the writes, more capacity hardly helps, because the limit is in one partition. [[dd_throttle]]",
        "Adding a number to the key without telling the customer. Reading a full day then takes ten queries, so agree on it first.",
        "Thinking that rows are missing when a Query returns too few. One call returns at most 1 MB, so the code probably reads only the first page. [[dd_page]]"
      ],
      q: "DynamoDB refuses some writes, but the table is far below its capacity. How can that be?",
      a: "The limit isn't only for the table. Each partition has its own, about a thousand small writes per second. The partition key decides where an item goes. If the key is today's date, every write of the day lands in the same place, and that one partition is full while the rest of the table is idle. So I'd ask for the key and for the exact reason in the error, because DynamoDB says whether the table, an index or a key range is over the limit. If it's a key range and one key takes most of the writes, more capacity hardly helps. The writes have to be spread out. A quick way is to add a number from zero to nine to the key, so there are ten places. The price is that reading a full day now takes ten queries, so I'd agree on that with the customer first. In the long run, a key that already varies, like the device or the customer, is better.",
      basis: "know", s: "dd_throttle dd_hot" },

    { id: "redis", group: "engines", imp: "less", title: "Redis: persistence, copies and Cluster",
      what: "Redis keeps all data in memory. Two optional files bring it back after a restart: RDB snapshots and the AOF log of writes. Replicas keep copies, Sentinel promotes a replica when the primary dies, and Redis Cluster splits the keys over several primaries. [[rd_pers rd_sent rd_clus]]",
      short: "Redis holds everything in memory, so it needs a file to come back from. RDB is a snapshot, and whatever changed since the last one is lost in a crash; AOF is a log of every write and by default loses about one second. If the whole machine is gone, you need a replica, with Sentinel or Redis Cluster to promote it. So I first ask how many seconds of writes they can afford to lose.",
      points: ["Everything is in memory, so Redis needs a file to come back from.", "RDB is a snapshot of one moment, and whatever changed since is lost in a crash.", "AOF is a log of every write, and with the default setting a crash loses about one second.", "If the whole machine is gone, its files don't help, so you need replicas, with Sentinel or Redis Cluster to promote one.", "Ask the customer first how many seconds of writes they can afford to lose."],
      why: "Less important for most support jobs: the reported questions on persistence, high availability, clustering and data types all came from one interview at Redis itself. More important if the employer makes Redis or runs it as a service.",
      table: { head: ["Part", "What it does", "What goes wrong"],
        rows: [
          ["RDB", "A snapshot of all data at one moment, written by a child process, for example after 1,000 changes in 60 seconds [[rd_pers]]", "Whatever changed since the last snapshot is lost in a crash"],
          ["AOF", "A log of every write, replayed at start. With `appendfsync everysec`, the default, a crash loses about one second [[rd_pers]]", "The file grows until Redis rewrites it in the background. A damaged file needs `redis-check-aof` [[rd_pers]]"],
          ["Sentinel", "At least three Sentinels on separate machines watch the primary. A majority of them must agree before one promotes a replica [[rd_sent]]", "Copies are made asynchronously, so writes the old primary had confirmed can be lost [[rd_sent]]"],
          ["Cluster", "16,384 hash slots spread over the primaries. A key's slot is CRC16 of the key, modulo 16,384 [[rd_clus]]", "A command on several keys works only if they are all in the same slot [[rd_clus]]"]
        ] },
      checks: [
        "`INFO persistence`: `rdb_last_bgsave_status` and `aof_last_write_status` say whether the last snapshot and the last log write worked, and `aof_enabled` whether the log is on. [[rd_info]]",
        "`INFO replication`: `role` is `master` on a primary and `slave` on a replica (the field keeps the old word), and on a replica `master_link_status` says whether the link to the primary is up or down. [[rd_info]]",
        "`SENTINEL get-master-addr-by-name mymaster` asks Sentinel which server is the primary now. Apps should ask Sentinel instead of keeping an old address. [[rd_sent]]",
        "`redis-cli -c` follows the cluster's redirects to the node that holds the key. [[rd_clus]]"
      ],
      terms: ["redis-rdb", "redis-aof", "redis-sentinel", "redis-hash-slot", "asynchronous-replication"],
      breaks: [
        "Promising that a confirmed write is safe after a failover. Copies are made asynchronously, so writes the old primary had confirmed can be lost. [[rd_sent]]",
        "Relying on the files alone. They don't help if the whole machine is gone, so you also need replicas.",
        "Running `redis-check-aof` with `--fix` straight away on a damaged log. Keep a copy of the file first, and run it without `--fix` before you change anything. [[rd_pers]]"
      ],
      q: "How does Redis keep data safe if the server restarts or dies?",
      a: "Redis holds everything in memory, so it needs a file to come back from. There are two kinds, and you can use both. RDB is a snapshot of all the data at one moment. It's compact and quick to load, but whatever changed since the last snapshot is lost in a crash. AOF is a log of every write, which Redis replays at start. How much you can lose depends on how often it flushes the log to disk: always is the safest and slowest, every second is the default and loses about one second, and no leaves it to the operating system. The log keeps growing, so Redis rewrites it in the background into a shorter list of commands that builds the same data. When both are on, Redis loads the AOF at restart, because it's the more complete one. Files don't help if the whole machine is gone. For that there are replicas, and Sentinel or Redis Cluster to promote one. So my first question to the customer is how many seconds of writes they can afford to lose.",
      basis: "know", s: "rd_pers rd_sent rd_clus" },

    { id: "mongo", group: "engines", imp: "less", title: "MongoDB: replica sets, indexes and Atlas",
      what: "MongoDB stores documents. A replica set is one primary and its copies, which elect a new primary if it fails. Indexes and `explain` work much as in a relational database. Sharding splits a collection over several replica sets by a shard key. Atlas is MongoDB's cloud service, which runs all of this for you. [[mg_elec mg_plan mg_shard]]",
      short: "First the facts: which query, since when, and what changed, such as a deploy, more data or a dropped index. In Atlas I'd open the Query Profiler or the Performance Advisor, then run `explain` on the slowest query and compare documents examined with documents returned. Millions examined to return fifty means a collection scan or a poor index. If the plans look fine, I check the cluster: CPU, memory, disk, and whether an election happened.",
      points: ["Get the facts: which query, since when, and what changed.", "Open the Query Profiler or the Performance Advisor in Atlas to find the slow operations.", "Run `explain` with execution stats, and compare documents examined with documents returned.", "In a compound index, put the fields tested for equality first, then the sort field, then the range.", "If the plans look fine, check CPU, memory, disk, and whether an election happened."],
      why: "Less important unless the employer makes MongoDB: the reported questions on Atlas and on indexes came from interviews at MongoDB itself.",
      table: { head: ["Problem", "Where to look", "What it usually is"],
        rows: [
          ["The app can't connect to Atlas", "The project's IP access list [[mg_atlasip]]", "The app's address isn't on it. Atlas accepts connections only from addresses or CIDR ranges on the list"],
          ["A query is slow", "`.explain(\"executionStats\")`, and the Performance Advisor in Atlas [[mg_plan mg_pa]]", "`COLLSCAN`, or a compound index in the wrong order: equality, then sort, then range [[mg_esr]]"],
          ["Writes fail for a few seconds", "Whether an election happened [[mg_elec]]", "The primary was lost. An election starts after 10 seconds without contact, and nothing is written until it ends"],
          ["One shard does all the work", "The shard key [[mg_skey]]", "A key that only grows, like a time, sends every insert to the same shard"]
        ] },
      checks: [
        "In `executionStats`, compare `totalDocsExamined` with `nReturned`. Many examined for few returned means a missing or poor index. [[mg_plan]]",
        "The Performance Advisor, on M10 clusters and larger, suggests indexes from the slow queries it sees. [[mg_pa]]",
        "Drivers can notice a lost primary and retry certain writes once, so many apps see a pause during an election, not an error. [[mg_elec]]"
      ],
      terms: ["mongodb-replica-set", "mongodb-shard-key"],
      breaks: [
        "Adding an index for every slow query. Every index slows writes down a little and needs memory, so first look for an existing one that only needs another field.",
        "Putting the range field before the sort field out of habit. MongoDB's guideline for most queries is equality first, then sort, then range, which avoids a sort in memory. [[mg_esr]]",
        "Choosing a shard key that only grows, like a time. Every insert then goes to the same shard. [[mg_skey]]"
      ],
      q: "A customer on MongoDB Atlas says their queries got slow. Where do you start?",
      a: "First the facts: which query, since when, and did anything change, such as a deploy, much more data, or a dropped index. In Atlas I'd open the Query Profiler or the Performance Advisor, which show the slow operations and suggest indexes. Then I take the slowest query and run explain with execution stats. The two numbers I compare are documents examined and documents returned. If it reads four million documents to return fifty, it's a collection scan or a poor index. For a compound index the order of fields matters: fields tested for equality first, then the sort field, then the range. Before I suggest a new index, I remember that every index slows writes down a little and needs memory, so I look for an existing one that only needs another field. If the plans look fine, I check the cluster itself: CPU, memory, disk, and whether an election happened, because nothing is written until there is a new primary. I'd send the customer the query, the plan and the change I propose, with the reason.",
      basis: "know", s: "mg_pa mg_plan mg_esr mg_elec" },

    { id: "cap", group: "copies", imp: "less", title: "Data on many machines: CAP, quorums and consistent hashing",
      what: "When data lives on several machines, two questions come up. Where does each key live? Consistent hashing answers that. And what happens when the machines can't reach each other? The CAP theorem says that during such a split, called a partition, a system has to choose between answering every request (availability) and giving every reader the latest data (consistency). [[cap_brewer cas_dyn]]",
      short: "Hash modulo the number of servers is simple, but one new server then moves nearly every key. So I'd use consistent hashing: servers and keys sit on one ring, and a new server takes over only the keys next to it. When the machines lose contact, a system can't both answer every request and give every reader the latest write. A bank balance should refuse, while a shopping cart can accept and merge later.",
      points: ["With hash modulo the number of servers, one new server moves nearly every key.", "With consistent hashing, servers and keys sit on one ring, so a new server moves only the keys next to it.", "When the network splits, a system can't both answer every request and give every reader the latest write.", "Give an example of each choice: a bank balance refuses, and a shopping cart accepts and merges later.", "Quorums are the middle way: with three copies, write to two and read from two."],
      why: "Less important: two reported questions, both from SRE interviews. Know the idea and one example of each.",
      table: { head: ["Idea", "What it means", "Example"],
        rows: [
          ["CAP", "During a network split, refuse some requests, or answer with data that may be old", "A shop that keeps taking orders on both sides of a split has to merge them later [[cap_brewer]]"],
          ["Consistent hashing", "Servers and keys sit on one ring of hash values. A key belongs to the next server on the ring", "A new server takes over only the keys next to it. With hash modulo the number of servers, nearly every key moves [[cas_dyn]]"],
          ["Quorum", "With RF copies, a write waits for W of them and a read asks R. If W + R is more than RF, every read reaches at least one copy with the latest write", "RF 3, and QUORUM (2) for both writes and reads [[cas_dyn]]"],
          ["Hash slots", "A fixed number of slots, and whole slots move between servers", "Redis Cluster has 16,384 [[rd_clus]]"]
        ] },
      checks: [
        "Brewer's own correction: splits are rare, so the choice between consistency and availability only matters while one lasts. The rest of the time a system can have both. [[cap_brewer]]",
        "Virtual nodes: each server takes many places on the ring, so the load spreads evenly and a new server takes a little from every other one. [[cas_dyn]]",
        "In Cassandra the consistency level is chosen for each request: `ONE` is fastest, `QUORUM` and `ALL` wait for more copies. [[cas_dyn]]"
      ],
      terms: ["cap-theorem", "consistent-hashing", "read-write-quorum", "replication"],
      breaks: [
        "Saying \"pick two of three\" as if it always applied. Splits are rare, and the choice between consistency and availability only matters while one lasts. [[cap_brewer]]",
        "Placing keys by hash modulo the number of servers. One new server then moves nearly every key. [[cas_dyn]]",
        "Reading and writing with `ONE` and expecting the newest value. With three copies, write to two and read from two, so every read reaches a copy that has it. [[cas_dyn]]"
      ],
      q: "How do you decide which machine holds a key, and what happens when the machines lose contact?",
      a: "The simple way to place a key is its hash modulo the number of servers. The problem is that adding one server changes the answer for nearly every key, so nearly all the data moves. Consistent hashing puts servers and keys on one ring of hash values, and a key belongs to the next server on the ring. Add a server and only the keys between it and its neighbor move. Real systems give each server many points on the ring, called virtual nodes, so the load stays even. For lost contact there's the CAP theorem. When the network splits, a system can't both answer every request and give every reader the latest write, so it has to choose. A bank balance should refuse rather than be wrong. A shopping cart can accept and merge later. Brewer, who stated it, later pointed out that splits are rare, so the choice only applies while one lasts. Quorums are the usual middle way: with three copies, write to two and read from two, and every read sees the newest write.",
      basis: "know", s: "cas_dyn cap_brewer" }
  ]);
})();
