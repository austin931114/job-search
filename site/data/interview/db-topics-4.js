// Databases interview guide, part 6: what they ask next for each topic, and the deeper level.
(function () {
  var G = window.INTERVIEW.db, MORE = {
    parts: {
      next: [
        { q: "Why is a new connection expensive?", a: "PostgreSQL starts a new process for each one, and there's a login and often encryption on top. That's why apps keep a pool. [[pg_arch]]" },
        { q: "What if the page isn't in memory?", a: "The database reads it from disk, which is much slower. In a plan with buffers, `hit` means memory and `read` means that it had to ask the system for it. [[pg_exp]]" }
      ],
      deep: [
        "Before the planner, PostgreSQL's rewriter replaces views with the queries behind them. So a slow \"table\" may be a view with five joins. [[pg_path]]",
        "Pages are 8 kB in PostgreSQL and in SQL Server. SQL Server groups 8 of them into an extent. A candidate for Microsoft's support team was asked about pages and extents. [[ms_page r22]]"
      ] },
    dbtypes: {
      next: [
        { q: "When is DynamoDB the wrong choice?", a: "When nobody knows the questions yet, or when reports need sums over everything. A scan reads the whole table, and you pay for all of it. [[dd_scan]]" },
        { q: "What is the difference between OLTP and OLAP?", a: "OLTP is many small reads and writes, like a shop. OLAP is few, large questions, like a yearly report. One stores rows together, the other usually columns." },
        { q: "What does \"eventually consistent\" mean for a user?", a: "For a moment, a read can show the old value. For a like counter that is fine, for a bank balance it isn't. In DynamoDB you can ask for a strongly consistent read of a table, and it costs more. [[dd_read]]" },
        { q: "How would you set up a SQL database for a customer on AWS?", a: "First ask which engine they know, how much data and how many reads and writes there are, and how long the database may be down. Then RDS or Aurora in private subnets, with a security group that lets in only the app on the database port. Multi-AZ if it must stay up, automated backups (RDS keeps up to 35 days), storage autoscaling, and an alarm on `FreeStorageSpace`. At the end, connect from the app's own server, and restore a backup once to see that it works. [[rds_maz rds_ret rds_auto]]" }
      ],
      deep: [
        "**Four questions for the customer.** Do you know your questions in advance? Reports that change every week point to SQL, and lookups always by customer ID point to NoSQL. Do several records change together, as when money moves? That points to SQL. Does it fit on one strong server? SQL. Does it grow without a clear end? NoSQL. Are the records alike? SQL. Is each one different? NoSQL.",
        "Ask who will run it. A small team that already knows SQL moves faster with SQL."
      ] },
    acid: {
      next: [
        { q: "Does Redis or DynamoDB have transactions?", a: "DynamoDB does, across several items. If two of them conflict, one fails and the app has to retry. Redis runs a group of commands together with `MULTI` and `EXEC`, but it doesn't undo them if one fails. [[dd_tx rd_tx]]" },
        { q: "What happens to an open transaction if the app crashes?", a: "The server notices the lost connection and undoes it. Until it notices, the locks stay." },
        { q: "You run an UPDATE without `BEGIN`. Can you still take it back?", a: "No. Without `BEGIN`, PostgreSQL commits each statement on its own, so the change is final at once. Inside a transaction, `ROLLBACK` undoes everything since `BEGIN`. [[postgresql-tutorial-transactions]]" },
        { q: "Can a stored procedure commit? Can a trigger?", a: "In PostgreSQL, a procedure that you start with `CALL` can commit and roll back inside, as long as the `CALL` isn't part of an open transaction. A trigger can't. It's code that runs by itself when rows change, and it belongs to the transaction of that change: if the trigger fails, the change is undone too. (Tested in PostgreSQL 16.) [[pg_proc pg_trig]]" }
      ] },
    keys: {
      next: [
        { q: "A number or a random UUID as the key?", a: "A growing number keeps new rows together, which is good for InnoDB, because it stores the table in key order. Random keys spread the writes over the whole table. [[my_idx]]" },
        { q: "Does every warehouse enforce primary keys?", a: "No. Snowflake records them on standard tables but doesn't enforce them. So duplicates are possible, and the pipeline has to prevent them. [[sf_cons]]" }
      ] },
    wal: {
      next: [
        { q: "What is a checkpoint?", a: "The point where all changed pages are written to the data files, so older log isn't needed for crash recovery any more. PostgreSQL makes one every 5 minutes by default, or sooner if about 1 GB of log was written. [[pg_walconf]]" },
        { q: "The log keeps growing and fills the disk. Why?", a: "Something still needs it, such as a replication slot, or archiving that fails. SQL Server with the full recovery model never clears its log if nobody takes log backups. [[pg_pitr ms_full]]" },
        { q: "What else is this log used for?", a: "In PostgreSQL it also feeds the replicas and point-in-time restore. MySQL and MongoDB feed their replicas from a separate log, the binary log and the oplog. [[pg_wal my_repl mg_oplog]]" }
      ],
      deep: [
        "A checkpoint writes all changed pages to the data files. After it, older log isn't needed for crash recovery any more. By default it runs every 5 minutes, or sooner if about 1 GB of log was written. [[pg_walconf]]",
        "Fewer checkpoints mean less writing but a longer recovery. [[pg_walconf]]",
        "MySQL recovers by itself when it starts. There's a setting to force a start with damaged files, `innodb_force_recovery`, from 1 to 6. From 4 on, it can damage data for good. [[my_force]]",
        "SQL Server has three recovery models. Simple reuses the log by itself, but you can only restore to a backup. Full allows any moment, and needs log backups. The third, bulk-logged, is for big imports. [[ms_rec]]"
      ] },
    slowcase: {
      next: [
        { q: "Nothing changed. Why is it slow now?", a: "Something did change, only not the code: more data, old statistics, more dead rows, or other values in the same query. AWS names these four as the most likely causes. [[rds_pgtri]]" },
        { q: "What do you write in the first ten minutes?", a: "What I understood, what I'm checking, what I need from them, and when I'll write again." },
        { q: "When do you escalate?", a: "When data may be lost, when I need access that I don't have, or when I have no idea left that I can test." }
      ],
      deep: [
        "One busy query on an 8-core server shows as about 12% CPU. So \"CPU is low\" doesn't prove that nothing is working. Look at the sessions.",
        "`pg_stat_statements` must be loaded at server start, so turning it on needs a restart. It keeps 5,000 statements by default. [[pg_stmt]]",
        "AWS replaced the Performance Insights dashboard with CloudWatch Database Insights in mid-2026, and as of December 2026 the Performance Insights API still works. Customers may still use the old name. [[rds_ins]]"
      ] },
    plans: {
      next: [
        { q: "Is a full table scan always bad?", a: "No. If the query needs most of the table, reading it in order is cheaper than jumping through an index." },
        { q: "The plan is fast, but the page is slow. Why?", a: "The plan's time doesn't include sending the rows to the client. [[pg_explain]] So I look at the number of rows, the network, and how many queries the page runs." },
        { q: "How would you speed up a query that joins several tables?", a: "Read the plan and find the step where the rows grow or the time goes. Check that the join keys and the filters have indexes, and compare estimated with actual rows, because a big gap points to old statistics. Filter or sum each table before the join, so less is joined. And check that no join multiplies rows by accident. [[pg_explain pg_joinplan]]" },
        { q: "What are nested loop, hash and merge joins?", a: "A nested loop reads the inner table once for each outer row, which is fine when the outer side is small and the inner has an index. A hash join loads one side into a hash table, then looks up each row of the other. A merge join walks both sides sorted on the join key. [[pg_joinplan]]" }
      ],
      deep: [
        "Cost is the planner's own unit, and actual time is in milliseconds, so don't mix them up. The two numbers in `cost=0.00..445.00` are the cost before the first row can come out, and the cost of all rows. [[pg_explain]]",
        "**Join order.** Up to a set number of tables, PostgreSQL tries nearly every join order. Above it, it uses a faster, rougher search. [[pg_joinplan]]",
        "`work_mem` is 4 MB by default, for each sort or hash step. A hash may use twice as much. [[pg_mem]]",
        "In MySQL 8.4, a full scan shows as `type: ALL`, and extra work as `Using filesort` or `Using temporary`. From 9.5 on, plain `EXPLAIN` prints a tree instead, and a full scan reads `Table scan on orders`. `EXPLAIN FORMAT=TRADITIONAL` brings the table back. [[my_expout my_95]]"
      ] },
    indexes: {
      next: [
        { q: "How do you know that an index is safe to drop?", a: "Nothing has used it for a whole month, including the month-end jobs, on the replicas either. And it doesn't enforce uniqueness. I keep its definition so I can build it again." },
        { q: "What does a covering index do?", a: "It holds every column that the query needs, so the database doesn't have to read the table. In PostgreSQL that works well only if vacuum keeps up. [[pg_idxonly]]" },
        { q: "How does a view differ from an index?", a: "An index helps the database find rows faster, and makes writes a little slower, because most of them have to keep it up to date. A view is a saved query with a name. It stores no rows, so it makes nothing faster. A materialized view stores the result too, so it's quick to read and can have an index of its own. In PostgreSQL it's as old as its last refresh. [[pg_matview]]" }
      ],
      deep: [
        "In PostgreSQL, a `CREATE INDEX CONCURRENTLY` that fails leaves an invalid index behind. Queries ignore it, writes still pay for it. Drop it and try again. [[pg_create]]",
        "From version 18, PostgreSQL can skip through an index on `(a, b)` for a filter on `b`. That's useful only if `a` has few different values. [[pg_idx]]"
      ] },
    stats: {
      next: [
        { q: "Why didn't the automatic refresh catch it?", a: "It waits for about 10% new rows, and a nightly load may add only 5%. So the planner doesn't know the new rows yet. [[pg_autovac]]" },
        { q: "You ran ANALYZE, and the estimate is still far too low. Why?", a: "Maybe two columns in the filter go together, such as city and state, and the planner multiplies the two chances. PostgreSQL can learn the connection with `create statistics`, followed by a new `analyze`. [[pg_stats]]" },
        { q: "The same query is fast for small customers and slow for the biggest one. Is that old statistics too?", a: "Not always, because the database may reuse one plan for every value, and a plan that's good for a small customer can be bad for the biggest one. SQL Server calls it a parameter-sensitive plan. [[ms_cpu pg_prep]]" }
      ],
      deep: [
        "For columns that go together, PostgreSQL can learn the connection: `create statistics s (dependencies) on city, state from addr; analyze addr;`. In my test, the estimate went from 8 rows to 398. The truth was 400. [[pg_stats]]",
        "SQL Server reuses a plan for the same query with other values. PostgreSQL may do that for a prepared statement, after five runs. A plan that is good for a small customer can be bad for the biggest one. SQL Server calls it a parameter-sensitive plan. [[ms_cpu pg_prep]]"
      ] },
    nplus1: {
      next: [
        { q: "Why is the slow query log empty?", a: "Because no single query is slow. In the statement list, the pattern is a tiny average time and a huge number of calls. [[pg_stmt]]" },
        { q: "Why does only one customer complain?", a: "The number of queries grows with the size of the customer: 10 projects are fine, 1,200 are not. Distance makes it worse, because an app in another Region pays the network time for each query." },
        { q: "What does the fix look like in SQLAlchemy?", a: "Load the children together with `selectinload`, which needs one second query instead of one per parent. [[sa_load]] With 500 parents, that's 2 queries instead of 501." }
      ] },
    cpu: {
      next: [
        { q: "How do you count what the database can handle at once?", a: "Roughly the number of CPU cores. If 60 sessions all need the CPU on 8 cores, 52 of them wait for their turn." },
        { q: "Would you scale up?", a: "To get them through today, maybe. But first I want to know if the work is useful. A bigger server makes a bad plan more expensive." }
      ],
      deep: [
        "SQL Server: compare a query's CPU time with its total time. If they're close, it's working. If CPU time is much lower, it's waiting. [[ms_slow]]",
        "Common SQL Server causes: old statistics, a missing index, a plan that fits only some values, or simply more load. First check that it's `sqlservr` that uses the CPU. [[ms_cpu]]",
        "On RDS, CloudWatch Database Insights shows the load by SQL statement and by wait, so you see which statement uses the CPU. [[rds_ins]]"
      ] },
    blocking: {
      next: [
        { q: "Why not just restart the database?", a: "It clears the lock, but it also throws everyone out and deletes the evidence. Next week we'd be here again." },
        { q: "Does a long SELECT block an UPDATE?", a: "Not in PostgreSQL. Readers and writers don't block each other there. [[pg_mvcc]] It can block an `ALTER TABLE`, though." }
      ],
      deep: [
        "`pg_blocking_pids` also lists sessions that are only ahead in the line. PostgreSQL calls that a soft block. [[pg_info]]",
        "MySQL waits for a table's metadata lock for up to one year by default, so set `lock_wait_timeout` before a migration. [[my_vars]]",
        "SQL Server: follow `blocking_session_id` to the session that isn't blocked itself. Microsoft calls it the head blocker. [[ms_block]]"
      ] },
    deadlock: {
      next: [
        { q: "How can an index reduce deadlocks?", a: "In MySQL, an update without a usable index locks every row it looks at. With one, it locks fewer rows, so it collides less often. [[my_lockset]]" }
      ] },
    isolation: {
      next: [
        { q: "Which isolation levels are there, and what does each one stop?", a: "Four in the standard, from loose to strict. Read Uncommitted stops nothing: you can see changes that aren't committed. Read Committed stops dirty reads. Repeatable Read also makes sure that a row you read again hasn't changed. Serializable stops phantom reads too, as if the transactions ran one after another. The stricter the level, the more waiting or retries. [[pg_iso]]" },
        { q: "What are a dirty read, a non-repeatable read and a phantom read?", a: "A dirty read sees a change that isn't committed and may be rolled back. A non-repeatable read finds a row changed when you read it a second time. A phantom read runs the same search again and finds other rows, because somebody added or removed some. So the first two are about one row, and the phantom is about the set of rows. [[pg_iso]]" },
        { q: "Does Repeatable Read stop phantom reads?", a: "By the standard it doesn't have to, so it depends on the product. PostgreSQL works with a snapshot, one fixed picture of the data, and shows no phantoms at this level (tested in version 16). SQL Server's Repeatable Read locks the rows that you read, but not the gaps between them, so new rows can appear. There you need Serializable or Snapshot. [[pg_iso ms_iso]]" },
        { q: "What are the default levels?", a: "Read Committed in PostgreSQL, SQL Server and Oracle, and Repeatable Read in MySQL. In Read Committed, two queries in one transaction can disagree. [[pg_iso ms_iso ora_iso my_iso]]" },
        { q: "Would Repeatable Read have saved the purchase?", a: "In PostgreSQL yes, if the app retries, because it stops with error 40001 when somebody else changed your row. In MySQL no, because it updates the newest version, so read, calculate and write can still lose one. [[pg_iso my_read]]" },
        { q: "When do you need Serializable?", a: "When each change is fine alone, but together they break a rule, like two doctors who both sign off because the other is on call. In PostgreSQL only Serializable catches that, and the app must be ready to retry. [[pg_iso]]" },
        { q: "How do you stop two people from overwriting each other's changes, without holding a lock?", a: "Give each row a version number, and save only if it is still the one you read: `update docs set body = 'new text', version = version + 1 where id = 1 and version = 3`. If somebody saved before you, no row matches: load the row again and repeat the change. This is called optimistic locking." }
      ],
      deep: [
        "PostgreSQL's Repeatable Read stops you with error 40001 if somebody changed your row. MySQL's applies your update to the newest version, so read, calculate and write can still lose an update. [[pg_iso my_read]]",
        "Two doctors both check that the other is on call, and both sign off. Each change is fine alone, but together they break the rule. In PostgreSQL, only Serializable catches that. In my test, it cancelled one of them. Oracle's Serializable lets both through, so there the code has to lock the rows with `select ... for update`. [[ora_dev]]",
        "DynamoDB reads may be slightly old unless you ask for a strongly consistent read. [[dd_read]]"
      ] },
    vacuum: {
      next: [
        { q: "Vacuum ran. Why is the file still huge?", a: "It marks the space as free for new rows, but usually doesn't give it back to the disk. [[pg_vac]]" },
        { q: "How do you get the space back?", a: "First, do we need it back? If yes, a rebuild. `VACUUM FULL` blocks the table while it works. Version 19 has `REPACK (CONCURRENTLY)`, which lets people work meanwhile. Plain `REPACK` blocks the table too. [[pg_vac pg_repack]]" }
      ],
      deep: [
        "Not every open transaction holds cleanup back. In my test on the default level, one that had only read data didn't. One that had changed a row did.",
        "Transaction numbers are reused, so vacuum also has to retire very old ones. If it can't for too long, PostgreSQL stops accepting writes. First remove what holds vacuum back, then vacuum the oldest tables. [[pg_vac]]"
      ] },
    cantconnect: {
      next: [
        { q: "Why does it work from your laptop but not from the server?", a: "The security group may allow my address and not the server's. I test from the server." },
        { q: "What if the port is open and the login hangs?", a: "Then I look at the size of the packets, at encryption, and at whether the database is so busy that it can't accept anyone." }
      ] },
    login: {
      next: [
        { q: "What is row level security in PostgreSQL?", a: "Policies on a table decide which rows each user can see or change. You turn it on with `alter table ... enable row level security`, and with no policy nobody sees any row. Superusers and roles with `BYPASSRLS` always skip it, and the table's owner skips it too, unless you add `force row level security`. A `using` rule hides rows silently, so a query returns zero rows or an update changes none, with no error. [[pg_rls]]" },
        { q: "A Supabase user sees an empty table, but the data is there. Why?", a: "Usually row level security: it's on, and no policy lets this user read. For someone who isn't signed in, `auth.uid()` is null, so a rule like `auth.uid() = user_id` matches nothing. A secret key (the `service_role` key in older projects) skips all policies, which is why the same query works from a server with that key, and why it must never reach the browser. [[sb_rls]]" },
        { q: "And when an insert fails because of a policy?", a: "That's the `with check` part. A new or changed row that doesn't pass it raises an error instead of being dropped silently. \"Permission denied for table\" is something else: it comes from missing grants, not from a policy. [[pg_rls]]" }
      ],
      deep: [
        "Policies are checked for every row, so index the columns they test. In Supabase, write `(select auth.uid())` in a policy, so the value is worked out once for the query instead of once per row. [[sb_rls]]",
        "SQL Server's error 18456 has a state in the server's log. State 8, for example, means a wrong password. The client never sees it. [[ms_18456]]",
        "RDS for PostgreSQL 14 and older allow connections without encryption by default. From 15 on, `rds.force_ssl` is 1. [[rds_ssl]] The PostgreSQL project stopped supporting version 14 on November 12, 2026, so as of December 2026 the oldest supported version is 15. [[pg_versions]]"
      ] },
    pool: {
      next: [
        { q: "How many connections does an app need?", a: "Requests per second times the seconds each one holds a connection. 200 requests per second at 20 ms each need about 4. If each holds it for 2 seconds, they need 400." },
        { q: "RDS Proxy is on, and connections still pile up. Why?", a: "The app changes session settings, for example with `SET`. Then the proxy keeps that client on one connection, which is called pinning. [[rds_pin]]" },
        { q: "How does a connection leak happen?", a: "The code borrows a connection, an error happens, and the line that gives it back never runs. In Python, take it from the pool with `with`, or give it back in `finally`. To test it, set the pool to one connection: if one request leaks it, the next one waits until the timeout." },
        { q: "You changed a setting in the RDS parameter group, but the new value is not in effect. Why?", a: "Static parameters need a reboot. Until then, the parameter group shows `pending-reboot`. Dynamic parameters apply at once." }
      ],
      deep: [
        "PostgreSQL keeps three connections for administrators, so the app should never log in as one. [[pg_conn]]",
        "PgBouncer in transaction mode lets many clients share a few connections. It breaks things that live in a session, such as `SET` or `LISTEN`. [[pgb_feat]]",
        "To get people working again, restart the part that leaks, or run fewer copies of the app. Then look for the cause.",
        "A connection pool is a set of open connections that the app uses again and again, so it doesn't open a new one for each request.",
        "On RDS, the default of `max_connections` is worked out from the memory of the instance class, so a smaller instance allows fewer connections."
      ] },
    timeouts: {
      next: [
        { q: "Is it safe to try a write again after a timeout?", a: "Only if a second copy can't do harm. The first one may have been saved. Send a unique ID with each request, and make it a unique key." },
        { q: "A long query that sends nothing for minutes loses its connection. What do you suspect?", a: "Something on the way forgot the quiet connection. A NAT gateway drops a connection after 350 seconds without traffic, while the query may still run in the database. Turn on TCP keepalive with a time below 350 seconds, because Linux waits two hours by default. [[vpc_nat]]" }
      ],
      deep: [
        "PostgreSQL's own limits are all off by default. Set them for one user, not for the whole server: `alter role web set statement_timeout = '15s';`. Sessions that are already open keep the old value. [[pg_client]]",
        "A statement that waits for a lock also uses up its statement timeout. So check for a lock before you tune the query."
      ] },
    replica: {
      next: [
        { q: "What is the difference between physical and logical replication?", a: "Physical copies the whole server, byte by byte, same version. Logical sends row changes for the tables you choose, so versions can differ. It doesn't copy schema changes. [[pg_lr pg_lrlim]]" },
        { q: "The replica was repaired. How do you know that its data is right?", a: "Up to date isn't the same as correct. I'd compare the number of rows and a sum per table, for rows that don't change any more. For MySQL there's a tool that compares every table in small pieces. [[pt_sum]]" },
        { q: "What does MySQL need?", a: "The binary log on the primary, a different server ID for each server, and a consistent copy of the data to start from. [[my_repl]]" }
      ],
      deep: [
        "After a failover, the old primary can often come back as a replica with `pg_rewind`, which copies only what differs. [[pg_rewind]]",
        "A slot protects the replica but can fill the primary's disk. `max_slot_wal_keep_size` sets a limit. By default there is none. [[pg_repl]]",
        "In MongoDB, a new primary needs votes from a majority, such as two of three members. A new member first copies all data, then follows the oplog. [[mg_elec mg_sync]]"
      ] },
    lag: {
      next: [
        { q: "The metric says zero, but the data is old. How?", a: "Some metrics compare only two steps on the replica. I'd write the time into a small table on the primary every second, and read it on the replica." },
        { q: "Would another replica help?", a: "Not if the primary writes faster than one replica can replay. The second one would fall behind too." }
      ],
      deep: [
        "A PostgreSQL replica waits up to 30 seconds for a query that is in the way, then cancels it: `canceling statement due to conflict with recovery`. [[pg_repl pg_hot]]",
        "`hot_standby_feedback` avoids most of these errors, but then the replica can hold back vacuum on the primary. [[pg_hot]]"
      ] },
    failover: {
      next: [
        { q: "RDS failed over at 14:02 and was ready at 14:03. The app was down until 14:20. Why?", a: "The database was fine after a minute, so I'd look at the app. It kept dead connections to the old server, or something remembered the old IP address for too long, or the code connects once at the start and never tries again. Somebody probably restarted it at 14:20. The real fix is a pool that tests connections before use, a connect timeout, a short DNS cache and a retry." },
        { q: "RDS or Aurora?", a: "Aurora's replicas share one storage, so they lag less, and a failover usually takes under a minute. But it only speaks PostgreSQL and MySQL. RDS has more engines and runs the normal version of each. I'd ask how long they can be down and how much they read, then test both with their own queries. [[aur_ha aur_rep rds_fail]]" },
        { q: "Did we lose data?", a: "With a synchronous standby, no confirmed write is lost. With an asynchronous one, the last moments may be missing. I'd check the newest records." }
      ],
      deep: [
        "PostgreSQL by itself doesn't notice that the primary is dead. A tool such as Patroni does that. The hard part is to be sure that the old one is really off, so there are never two. [[pg_fail]]",
        "MongoDB elects a new primary, normally within 12 seconds. Writes that only the old one had can be rolled back, unless they were confirmed by a majority. [[mg_elec mg_roll]]",
        "Aurora keeps 6 copies of the data in 3 zones. They protect the data, not the server that writes. With an Aurora Replica, a failover usually takes under 60 seconds, often under 30. Without one, Aurora makes a new writer, usually in under 10 minutes, and the database is down until then. Use the cluster endpoint for writes and the reader endpoint for reads. [[aur_ha]]"
      ] },
    backup: {
      next: [
        { q: "How long will the restore take?", a: "I don't give a number before I know the size and how much log has to be replayed. I'd time a test restore. One interviewer's published question list calls a quick estimate a red flag." },
        { q: "Have you ever tested a restore?", a: "Say the truth. If you haven't, say how you'd run a drill: the two targets first, a restore into a new database, a check of the data, and the time on paper. [[wa_restore]]" },
        { q: "We have three replicas. Why backups?", a: "Replicas protect you from a broken server. They copy a wrong command within a second." },
        { q: "What is a synthetic full backup, and how is it different from an active full?", a: "Both end as a full copy of the data. An active full reads all the data from the source again. A synthetic full doesn't read the source: the backup software builds it on the backup storage, from the last full backup and the chain of incremental backups after it. Later incrementals then build on the new full, so it starts a new chain. [[veeam_synth]]" },
        { q: "Incremental or differential?", a: "An incremental copies only what changed since the last backup, full or incremental, so a restore needs the full and every incremental after it. A differential holds everything that changed since the last full backup, its base. So the older the base, the bigger each new differential, and a restore needs only two files: the base first, then the newest differential. [[veeam_inc ms_diff]]" }
      ],
      deep: [
        "On your own PostgreSQL server you need a base backup and an unbroken archive of the log. You restore the whole server, not one table. [[pg_pitr]]",
        "SQL Server and Oracle use the same idea: full backup, then differential or incremental ones, then the log up to the chosen moment. Oracle's tool is called RMAN. [[ms_rec ora_rman]]",
        "`pg_dump` makes a consistent copy while people work, but it can't take you to a chosen second. [[pg_dump]]",
        "In Veeam Backup & Replication, if an active full and a synthetic full are scheduled on the same day, the synthetic one is not created. [[veeam_synth]]",
        "**Stop what would spread the hole.** A nightly export or a sync job would copy the missing rows to other systems, so stop it before you restore. At the end compare more than the row count: a sum, such as all rents, and 20 rows by hand.",
        "To keep copies longer than 35 days, take manual snapshots or use AWS Backup."
      ] },
    corrupt: {
      next: [
        { q: "Why can the replica be clean?", a: "Because it copies the change log, not the files, so a damaged page on the primary's disk doesn't travel. In a test with one damaged page, the replica still had all its rows." },
        { q: "How do you find damage before a customer does?", a: "Look for it regularly, with `pg_amcheck` in PostgreSQL or `DBCC CHECKDB` in SQL Server. Otherwise every backup that's left may already contain it. [[pg_amcheck ms_checkdb]]" },
        { q: "When would you use a repair that throws data away?", a: "Last, and only if the customer agrees in writing. In SQL Server, the advice for errors is to restore from a good backup instead. [[ms_checkdb]]" }
      ] },
    migrate: {
      next: [
        { q: "MySQL to SQL Server. What changes?", a: "It's a different engine, so data types, functions, stored code and the app's SQL all need a check. I'd convert the schema first, and test the app before I copy the data. One AWS candidate reports a question about this move. [[r22]]" },
        { q: "The copy is behind and doesn't catch up. What now?", a: "Is it reading or writing? If only the target delay is high, look at the new database first: missing keys or indexes, triggers, or too small a server. If both are high, start at the source. [[kc_dms dms_tr]]" },
        { q: "How do you prove that the new database has the same data?", a: "From cheap to exact. First the row count of each table. Then `count(column)` for each column, because a column that was mapped to NULL keeps every row. Then the sums of the number columns. Last, a hash of all rows in a fixed order: `select md5(string_agg(t::text, ',' order by id)) from orders t;` (tested). Without the `order by` inside, the hash can differ for the same data. Set the same time zone in both sessions, because times are hashed as they print. Another engine prints a row in its own way, so use the hash only between two PostgreSQL databases. DMS can also compare the rows for you. [[dms_valid]]" }
      ],
      deep: [
        "For a full copy plus ongoing changes, create the extra indexes before the change phase starts. An update that finds no fitting index on the target reads the whole table. [[dms_best]]",
        "A stopped DMS task can leave a replication slot on a PostgreSQL source. It keeps the log until someone removes it, and that can fill the disk. [[dms_pg]]",
        "DMS waits for a transaction to commit before it sends it. One huge open transaction makes the delay jump. [[kc_dms]]",
        "A MySQL source needs `binlog_format` set to `ROW`. On RDS, it also needs automatic backups, and the log must be kept long enough. [[dms_my]]"
      ] },
    upgrade: {
      next: [
        { q: "An hour of downtime is too much. What do you do?", a: "On RDS, I'd use a blue/green deployment: the new version runs next to the old one and stays in sync. The switch usually takes less than a minute. [[rds_bg]]" },
        { q: "Everything is slow after the upgrade. What do you check first?", a: "The statistics, because the planner may not have any yet, so I run `ANALYZE`. Then I compare the plans, because the new version may pick other ones. [[rds_major]]" },
        { q: "The upgrade is refused. Why?", a: "An old replication slot, an unfinished prepared transaction, or an extension that isn't supported. On your own server, `pg_upgrade --check` looks for problems and changes nothing. [[rds_major pg_pgupg]]" }
      ],
      deep: [
        "When you upgrade to PostgreSQL 18 or later, `pg_upgrade` carries most statistics over. RDS still advises running `ANALYZE`. [[pg_pgupg rds_major]]",
        "Extensions aren't upgraded for you on RDS. Run `ALTER EXTENSION ... UPDATE` afterwards. [[rds_major]]"
      ] },
    ddl: {
      next: [
        { q: "Which new column rewrites the whole table?", a: "In PostgreSQL, one whose value is different for each row. A constant default is fine. [[pg_alter]]" },
        { q: "How do you fill the new column for the old rows?", a: "In small batches, because one huge update holds its locks to the end and makes the replicas fall behind." },
        { q: "The migration failed halfway. Can you undo it?", a: "In PostgreSQL yes, if it ran inside a transaction. In MySQL no, because `ALTER TABLE` commits everything before it. [[my_implicit]]" },
        { q: "How do you keep a copy of a table before you change it?", a: "`create table orders_backup as select * from orders;` copies the rows. In SQL Server it's `select * into orders_backup from orders;`. Neither copies the primary key, the indexes or the checks, so it's a safety copy and not a second working table. In PostgreSQL, `create table orders_copy (like orders including all);` also copies the primary key, the indexes and the checks, but no foreign keys and no triggers. Then you insert the rows, with `overriding system value` if the ID is `generated always as identity`. None of them takes the place of a backup, because the copy sits in the same database. [[pg_ctas ms_into pg_ctab]]" }
      ] },
    disk: {
      next: [
        { q: "Can we just delete old rows?", a: "Not as the first step. A delete writes even more log, and the space usually doesn't go back to the disk. Dropping an old partition does free it at once. [[pg_vac]]" },
        { q: "Our tempdb is full. What do you do?", a: "Find the session that uses it, and what it runs. A restart empties tempdb, but it also stops everyone, and the same query will fill it again. [[ms_tempdb]]" }
      ] },
    iostat: {
      next: [
        { q: "`%util` shows 100%. Is the disk the problem?", a: "Not by itself, because on SSDs 100% doesn't mean that the disk can't do more. Look at the time per request, and compare it with a good server. [[m_iostat]]" }
      ],
      deep: [
        "On RDS, look at `DiskQueueDepth`, `ReadLatency`, `WriteLatency` and the IOPS metrics. For smaller gp2 volumes, `BurstBalance` shows if the credit ran out. [[kc_iops]]",
        "On RDS for PostgreSQL and MySQL, a gp3 volume under 400 GiB has 3,000 IOPS, and you can't buy more. From 400 GiB on, it starts at 12,000, and you can. [[rds_storage]]"
      ] },
    memory: {
      next: [
        { q: "How can the sort setting use up the whole server's memory?", a: "`work_mem` counts for each sort, not for each query, so a generous value and a hundred users can be too much. Give only the one big report a higher value. [[pg_mem]]" },
        { q: "`free -h` shows almost nothing free. Is that a problem?", a: "Not by itself, because a database uses memory on purpose, to keep pages close. Look at `available`, which is what programs can still get. [[m_free]]" },
        { q: "Is swap always bad?", a: "No, on RDS some swap is normal while enough memory stays free. On your own server you want zeros in `si` and `so`, because when it swaps, everything gets slow at once. [[kc_swap m_vmstat]]" }
      ] },
    joins: {
      next: [
        { q: "How do you fix a sum that got too high?", a: "Sum first, then join. Or use `exists` if I only need to know that a payment is there." },
        { q: "What kinds of join are there?", a: "Inner keeps only matching pairs. Left keeps every row of the left table, with nulls where nothing matches, and right is the mirror. Full outer keeps the matching pairs plus the unmatched rows of both sides. Cross pairs every row with every row. A self join joins a table to itself, like employees to their managers. For \"has at least one\" or \"has none\", `exists` and `not exists` don't multiply rows. [[pg_sel]]" }
      ] },
    grouping: {
      next: [
        { q: "What is the difference between WHERE and HAVING?", a: "`WHERE` throws rows away before they're grouped. `HAVING` throws groups away afterwards. So a condition on a count has to be in `HAVING`. [[pg_agg]]" },
        { q: "How would you rewrite several subqueries that each count something as one query?", a: "With conditional aggregation: one pass over the table, and a `case` inside each sum, like `sum(case when status = 'paid' then 1 else 0 end) as paid`. PostgreSQL also has `count(*) filter (where status = 'paid')`. The table is read once instead of once per count. [[pg_agg]]" },
        { q: "How do you delete the copies and keep the lowest ID?", a: "Sort by `id` and not by `id desc` in the window, so that number 1 is the lowest ID. A shorter way is `delete from tx where id not in (select min(id) from tx group by customer_id, day, amount);` (both tested in PostgreSQL). The columns in the `group by` say what a copy is. Run a `select` with the same condition first." }
      ] },
    window: {
      next: [
        { q: "How do you get a running total?", a: "`sum(amount) over (order by created_at)`. With an `order by` and no frame, the frame runs from the first row of the partition to the current row, plus any rows with the same date, so rows that tie all get the same total. Write `rows between unbounded preceding and current row` if each row must add only itself. [[pg_win]]" },
        { q: "How do you compare each row with the one before?", a: "`lag(amount) over (partition by customer_id order by created_at)` gives the previous amount of the same customer, or null for the first row. Subtract it to get the change. `lead` looks at the next row instead. [[pg_winfn]]" },
        { q: "From a log of follow and unfollow events, how do you count who follows whom now?", a: "Keep the latest event of each pair of follower and followed person with `row_number()`, and then count the pairs whose latest action is follow." },
        { q: "Find the latest month with bookings, and total it by country.", a: "Find the month in the data, not in the calendar, because the current month may have no rows yet: `select country, sum(amount) from bookings where date_trunc('month', booked_at) = (select max(date_trunc('month', booked_at)) from bookings) group by country;`. On a big table, write a range, so that an index on `booked_at` helps: `booked_at >= (select date_trunc('month', max(booked_at)) from bookings)`." }
      ],
      deep: [
        "A join to each customer's latest date returns both rows when two orders share that date. That may be what they want, so ask. `row_number()` keeps only one.",
        "In PostgreSQL and DuckDB, `select distinct on (customer_id) * from orders order by customer_id, created_at desc, id desc` is a shorter way: it keeps the first row of each customer, which is the newest. [[pg_sel]]"
      ] },
    redis: {
      next: [
        { q: "How does high availability work in Redis?", a: "Replicas copy the primary asynchronously. Sentinels watch it, and when enough of them agree that it's down, a majority must authorize one Sentinel to promote a replica and point the others and the clients to it. Run at least three Sentinels on separate machines. Because the copies are asynchronous, writes the old primary had confirmed can still be lost, and `min-replicas-to-write` shrinks that window. [[rd_sent rd_rep]]" },
        { q: "How does Redis Cluster split the data?", a: "Every key belongs to one of 16,384 hash slots, and each primary owns a range of them, with replicas that take over if it fails. A command on several keys works only if they share a slot, so you put the shared part in braces, like `user:{123}:profile` and `user:{123}:account`. Slots can be moved between nodes while the cluster keeps running. [[rd_clus]]" },
        { q: "Why choose one data type over another?", a: "Choose by the operation you need. A hash holds a small object whose fields you read and change one at a time. A sorted set keeps members ordered by a score, so a leaderboard or a range by time is one command. A list is a queue with fast work at both ends. A stream is an append-only log that consumer groups read at least once. [[rd_types]]" }
      ],
      deep: [
        "An AOF that was cut off at the end in a crash loads anyway, with `aof-load-truncated yes`, the default. Damage in the middle stops the start: keep a copy of the file, then run `redis-check-aof`, first without `--fix`. [[rd_pers]]",
        "Since Redis 7.0 the AOF is several files: a base file, incremental files, and a manifest that lists them. [[rd_pers]]",
        "The license depends on the version. Redis 7.2 and earlier use the BSD license. Redis 7.4 through 7.8 offer a choice of the Redis Source Available License (RSALv2) or the Server Side Public License (SSPLv1), and neither is an open source license. Redis 8 and later, called Redis Open Source, add the GNU AGPLv3, an open source license, as a third choice, and include the JSON, search, time series and probabilistic features that used to be separate modules. [[rd_lic]]",
        "Memory is the usual next question, so name the operation and its cost in memory. For one object, JSON costs the most memory, then a hash, then a plain string; JSON pays for reading and changing nested fields by path. Among the collections, a sorted set costs the most, then a set. Of those two, only the sorted set keeps its members in order. [[rd_types]]",
        "For a lab task, one primary, one replica and three Sentinels can run on one computer. Write keys, stop the primary, and record which replica took over, how long it took, and whether the last writes survived. [[rd_sent]]"
      ] },
    mongo: {
      next: [
        { q: "What is Atlas, in one minute?", a: "MongoDB's own cloud service. It runs replica sets and sharded clusters for you, with monitoring and the Performance Advisor built in. Connections are accepted only from addresses on the project's IP access list, so a new app server that can't connect is usually missing from it. Temporary entries can expire after up to a week. [[mg_atlasip mg_pa]]" },
        { q: "How does a replica set elect a new primary?", a: "If the members lose contact with the primary for 10 seconds, one calls an election and needs votes from a majority. A set can have up to 50 members, but only 7 of them vote. The median election should not normally take more than 12 seconds, and nothing is written until it ends. Writes that only the old primary had can be rolled back, unless a majority confirmed them. [[mg_elec mg_roll]]" },
        { q: "How do you choose a shard key?", a: "One with many different values, where no single value is very common, and that most queries include. Queries with the shard key go to one shard, and the others ask every shard. Avoid a key that only grows, like a time: every insert lands on the last range, on one shard. A hashed shard key spreads such inserts. Since MongoDB 5.0 a collection can get a new key with `reshardCollection`. [[mg_skey]]" }
      ],
      deep: [
        "A member that was away longer than the change log (oplog) reaches back needs a full new copy. [[mg_resync]]"
      ] },
    cap: {
      next: [
        { q: "How do you keep counts right when the work runs on many machines?", a: "Make each key belong to one worker: route every event of a session by a hash of its ID, so one machine counts it and no two disagree. Or let each machine count its share and add up the partial counts at the end, which works because the order of adding doesn't matter. Then deal with duplicates: give each event an ID and drop repeats, because retries over a network deliver some events twice." },
        { q: "What does W + R > RF mean?", a: "RF is the number of copies. If a write waits for W copies and a read asks R copies, and W + R is more than RF, at least one of the copies the read asks has the write. With three copies, QUORUM writes and reads (2 and 2) give that. `ONE` and `ONE` is faster but may read an old copy. [[cas_dyn]]" },
        { q: "How is Redis Cluster different from a ring?", a: "It uses a fixed set of 16,384 hash slots instead. Each primary owns some slots, and growing the cluster means moving whole slots, not rehashing keys. The effect is the same: only the keys in the moved slots travel. [[rd_clus]]" }
      ] },
    names: {
      next: [
        { q: "A SQL Server customer says everything is slow. Where do you look first?", a: "At the running requests in `sys.dm_exec_requests` and their wait types. If one is blocked, follow the blocking session to the first one. [[ms_exec ms_block]]" },
        { q: "In Oracle, what is the difference between a switchover and a failover?", a: "A switchover is planned and loses nothing, and a failover is for a dead primary. Data Guard, Oracle's standby, can do both. [[ora_dg]]" },
        { q: "Where do the old versions of a changed row go?", a: "PostgreSQL keeps them in the table until vacuum cleans up, and MySQL and Oracle keep them in undo. SQL Server uses a version store in `tempdb`, but only for features that need row versions, such as snapshot isolation. With Accelerated Database Recovery, which is always on in Azure SQL Database, the versions stay in the database itself. [[pg_vac my_purge ms_tempdb ms_adr]]" }
      ],
      deep: [
        "In SQL Server, each database has data files and a log file. tempdb is a system database that everyone shares, and it's created again at every start. [[ms_tempdb]]",
        "Oracle: a switchover is planned and loses nothing. A failover is for a dead primary. [[ora_dg]]"
      ] }
  };
  G.topics.forEach(function (t) {
    var m = MORE[t.id]; if (!m) return;
    if (m.next) t.next = m.next;
    if (m.deep) t.deep = m.deep;
    delete MORE[t.id];
  });
  if (Object.keys(MORE).length) throw new Error('db guide: no topic for ' + Object.keys(MORE).join(', '));
})();
