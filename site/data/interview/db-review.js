// Databases interview guide, part 2: the quick review, how to answer, and commands by question.
(function () {
  var G = window.INTERVIEW.db;
  G.ideas = [
    { same: "db#slowcase", imp: "more", t: "Working or waiting?",
      d: "A slow query is either using the CPU or waiting for something. Find out which one before you change anything. [[pg_act]]" },
    { same: "db#cpu", imp: "more", t: "Rank by total time, not by the slowest query.",
      d: "A 3 ms lookup that runs 9 million times an hour costs far more than one 40-second report. [[pg_stmt]]" },
    { same: "db#plans", imp: "more", t: "In a plan, compare estimated rows with actual rows.",
      d: "Expected 1, got 200,000? The plan was built on a wrong guess, so look at the statistics first. [[pg_explain]]" },
    { at: "db-slow", imp: "more", t: "Index columns: equality first, then sort, then range.",
      d: "\"This customer's newest 20 orders\" needs an index on customer first, then date. [[mg_esr pg_idx]]" },
    { same: "db#blocking", imp: "more", t: "Follow the lock to the first session.",
      d: "The sessions that wait are victims. The one at the head is often `idle in transaction`: it opened a transaction, maybe only to read, and never ended it. [[pg_info]]" },
    { same: "db#pool", imp: "more", t: "There are two connection limits.",
      d: "The app's own pool, and the server's maximum. The error tells you which one you hit. Then ask what those connections are doing. [[sa_err pg_conn]]" },
    { same: "db#cantconnect", imp: "more", t: "Timed out, refused, or an answer from the database?",
      d: "Timed out: the network. Refused: nothing listens on that port. A password or permission error is good news: the network works. [[pg_start kc_conn]]" },
    { same: "db#lag", imp: "more", t: "Lag: did the change not arrive, or was it not applied?",
      d: "A replica first receives the change log, then replays it. Find the step that is behind. [[pg_act]]" },
    { same: "db#backup", imp: "more", t: "A replica is not a backup.",
      d: "A dropped table is dropped on every copy, usually within a second." },
    { same: "db#backup", imp: "more", t: "Restore next to the live database, not over it.",
      d: "Build a second one from just before the mistake, and copy back only what was lost. [[rds_pit]]" },
    { same: "db#backup", imp: "more", t: "Ask about data loss and downtime before you give a time.",
      d: "RPO is how much recent data they can lose. RTO is how long they can be down. [[aws_rto]]" },
    { same: "db#migrate", imp: "more", t: "After a move, counting rows isn't enough.",
      d: "Check indexes, the ID counters, users, settings and very long texts too. The rows can all match while the first insert still fails. [[dms_best pg_lrlim]]" },
    { same: "db#stats", imp: "more", t: "After a big load or an upgrade, refresh the statistics.",
      d: "`ANALYZE` is quick, and it often fixes \"everything got slow and nobody changed the code\". [[pg_stats rds_major]]" },
    { same: "db#joins", imp: "more", t: "A filter in WHERE can cancel your LEFT JOIN.",
      d: "Customers with no orders disappear. Put the filter on the second table into `ON`. [[pg_join]]" },
    { same: "network#limit", imp: "more", t: "\"I don't know\" is a good start.",
      d: "People who hire database engineers say that faked knowledge is worse. Add how you'd find out. [[h_little]]" },
    { same: "db#joins", imp: "less", t: "One NULL can empty a NOT IN.",
      d: "If the list has a single NULL, you get no rows and no error. `NOT EXISTS` doesn't have this trap. [[pg_sub]]" },
    { same: "db#deadlock", imp: "less", t: "A deadlock ends by itself.",
      d: "The database cancels one side. The app retries the whole transaction, and the code should lock rows in one fixed order. [[pg_lock pg_retry]]" },
    { same: "db#disk", imp: "less", t: "Never delete WAL files by hand.",
      d: "PostgreSQL may need them to start again after a crash. Add disk, then find out what keeps them. [[pg_wal]]" }
  ];
  G.patternLines = [
    { t: "It stops halfway.", d: "\"What was saved, and what wasn't? I'd look at the data before anyone runs it again.\"" },
    { t: "It works sometimes.", d: "\"What do the bad moments share: a time, a server, a customer, or a piece of data?\"" },
    { t: "It works here and fails there.", d: "\"Same query, same user, same database? I'd change one difference at a time.\"" }
  ];
  G.symptoms = [
    { same: "db#blocking", imp: "more", see: "Queries hang, CPU is low", check: "Who holds the lock", s: "pg_info", cmd: "select pid, state, pg_blocking_pids(pid), query from pg_stat_activity;" },
    { same: "db#cpu", imp: "more", see: "CPU at 100%", check: "The statement with the most total time", s: "pg_stmt kc_pgcpu", cmd: "select calls, total_exec_time, query from pg_stat_statements order by 2 desc limit 10;" },
    { same: "db#cpu", imp: "more", see: "CPU at 100%, and no slow query", check: "Tiny queries with a huge number of calls, then the number of active sessions", s: "pg_stmt", cmd: "select calls, mean_exec_time, query from pg_stat_statements order by 1 desc limit 10;" },
    { same: "db#cantconnect", imp: "more", see: "Connection timed out", check: "Security group, route, and the address the app uses", s: "kc_conn", cmd: "nc -zv HOST 5432" },
    { at: "db-connect", imp: "more", see: "Connection refused", check: "Is the database running, and on this port and address?", s: "pg_start", cmd: "pg_isready -h HOST -p 5432" },
    { same: "db#login", imp: "more", see: "`password authentication failed`", check: "The network is fine. Check user and password, then the server's log", s: "pg_auth", cmd: "psql \"host=HOST user=USER dbname=DB\"" },
    { at: "db-connect", imp: "more", see: "`remaining connection slots are reserved`", check: "Which app holds the sessions, and in what state", s: "pg_conn", cmd: "select application_name, state, count(*) from pg_stat_activity group by 1, 2;" },
    { at: "db-connect", imp: "more", see: "`QueuePool limit ... reached`", check: "The app's own pool: what does the code do while it holds a connection?", s: "sa_err", cmd: "select state, count(*) from pg_stat_activity group by 1;" },
    { at: "db-connect", imp: "more", see: "`statement timeout`", check: "The plan, first without `analyze`, because that can time out too. Also whether it was waiting for a lock", s: "pg_client", cmd: "explain QUERY" },
    { at: "db-copies", imp: "more", see: "Users save, refresh and see the old value", check: "Replica lag", s: "pg_act", cmd: "select application_name, replay_lag from pg_stat_replication;" },
    { same: "db#stats", imp: "more", see: "Slow since a big load or an upgrade", check: "Old statistics, then the plan", s: "pg_stats", cmd: "ANALYZE orders;" },
    { at: "db-server", imp: "more", see: "Disk full, but the tables are small", check: "Change log kept for a replication slot that nobody reads", s: "pg_slots", cmd: "select slot_name, active, restart_lsn from pg_replication_slots;" },
    { at: "db-change", imp: "more", see: "`duplicate key value` right after a move", check: "The ID counter wasn't copied", s: "pg_lrlim", cmd: "select last_value from orders_id_seq;" },
    { at: "db-connect", imp: "less", see: "`no pg_hba.conf entry for host`", check: "The rule for this address, user and database, and whether the connection is encrypted", s: "pg_hba", cmd: "select * from pg_hba_file_rules;" },
    { same: "db#login", imp: "less", see: "`permission denied for table`", check: "Which user is this, and what was it granted?", s: "pg_priv", cmd: "\\dp orders" },
    { at: "db-copies", imp: "less", see: "`cannot execute INSERT in a read-only transaction`", check: "Usually you're on a replica. Which address does the app use? If the result is `f`, look at `default_transaction_read_only`", s: "pg_hot", cmd: "select pg_is_in_recovery();" },
    { same: "db#blocking", imp: "less", see: "MySQL 1205, `Lock wait timeout exceeded`", check: "The session that holds the row", s: "my_waits", cmd: "SELECT * FROM sys.innodb_lock_waits\\G" },
    { same: "db#blocking", imp: "less", see: "MySQL: `Waiting for table metadata lock`", check: "An open transaction that used the table", s: "my_meta", cmd: "SELECT * FROM sys.schema_table_lock_waits\\G" },
    { same: "db#vacuum", imp: "less", see: "Huge table, few rows", check: "Dead rows, then the oldest open transaction", s: "pg_vac", cmd: "select relname, n_live_tup, n_dead_tup from pg_stat_user_tables order by 3 desc;" },
    { same: "db#bigresult", imp: "less", see: "Small queries work, big results hang", check: "Packet size on the way", s: "ec2_mtu", cmd: "tracepath HOST" },
    { at: "db-server", imp: "less", see: "SQL Server 9002: the log is full", check: "What the log is waiting for", s: "ms_full", cmd: "SELECT name, log_reuse_wait_desc FROM sys.databases;" },
    { same: "db#corrupt", imp: "less", see: "`invalid page in block`", check: "Damaged data. Protect the files first, then look for a clean copy. The check needs the `amcheck` extension", s: "pg_sum", cmd: "pg_amcheck -d DB" }
  ];
  G.method = {
    intro: "Most database interviews come back to one sentence: \"The database is slow.\" These six steps work for that, and for almost everything else here.",
    steps: [
      { imp: "more", t: "Scope it.", d: "What is slow or broken, for whom, since when, and what changed just before?" },
      { imp: "more", t: "Working or waiting?", d: "Look at the sessions. Busy ones need a better query. Waiting ones need the thing they wait for." },
      { imp: "more", t: "Narrow it down.", d: "To one statement, one session or one table." },
      { imp: "more", t: "Explain it with evidence.", d: "A plan, a chain of locks, a connection count, a lag figure or a disk graph. Say what each result would mean." },
      { imp: "more", t: "Make the smallest safe fix.", d: "Say what could go wrong before you do it. If it changes data, ask about the backup first." },
      { imp: "more", t: "Prove it, then remove the cause.", d: "Check the same number that was bad at the start. Then fix what let it happen." }
    ],
    table: { title: "What comes up, by employer", head: ["What", "AWS (42 reports)", "Others (74 reports)", "How to practice"],
      rows: [
        ["Networking", "30", "21", "Explain a login that times out, from the app to the database. The Networking guide has the rest."],
        ["Linux and operating systems", "24", "29", "Use the Linux guide on this site, even for a database job."],
        ["Troubleshooting cases, spoken or live", "16", "30", "Do the scenarios below out loud. Stop after each step and say what the result would mean. In 6 of the other reports, the interviewer played the customer."],
        ["SQL: joins, grouping, finding rows", "7", "29", "Write the query on paper first, then run it. Start with the drill under Commands, then the SQL topics."],
        ["Behavioral questions", "24", "16", "Prepare stories, not only commands. The Behavioral page has the prompts, and the guide \"Rounds and customers\" has the difficult moments with a customer."],
        ["Online or written test", "18", "17", "Take the quiz on this site with the clock running, More important first. At AWS, databases were one part of the test, next to operating systems and networking."],
        ["Database basics: keys, transactions, engines", "17", "10", "Answer in one line, then stop. Use the drill and the practice questions."],
        ["A short coding task", "7, all in India", "11", "Mostly one or two easy programs with a string or a list. More than half of these reports are about campus hires, associates or interns. Ask the recruiter if there's a coding part. The guide \"Rounds and customers\" has a topic on small scripts."],
        ["Take-home or hands-on task", "4", "11", "Write down what you did and why, because they'll ask about it."],
        ["Replication", "1", "13", "Build a replica on your laptop once. Break it, then repair it."],
        ["Slow queries", "1", "11", "Read plans out loud: what did it expect, and what did it get?"],
        ["Example tickets and written replies", "0. Two online tests were made of customer cases", "6", "Write a reply in 15 minutes: what you know, what you'll do next, when you'll write again."]
      ] },
    phrases: [
      "\"Is it working or waiting? That's the first thing I'd find out.\"",
      "\"If this shows a lock, I look for the session that holds it. If it doesn't, I read the plan.\"",
      "\"Before I touch the data: is there a backup, and has anyone restored it?\"",
      "\"I'd try that on a copy first, because it changes data.\"",
      "\"Here's what I've ruled out, and here's what I'll check next.\"",
      "\"I haven't run that engine in production. The questions stay the same. I'd look up the command.\""
    ],
    tip: "In one Microsoft interview, every idea got the answer \"It isn't that. What else?\" That doesn't mean that you're wrong. They want to see your next step. Go outward, one layer at a time: the query, locks, connections, the server, the disk, the network, the app. Interviewers at Google and NetApp built the next question from the last answer, so name only what you can explain. The counts above come from 116 reports by candidates. 39 were opened and read, and the others are short search summaries, so take them as a direction. For AWS, 24 of 42 name databases in some way, but only 7 name SQL. [[r22]]" };
  G.commands = [
    { q: "Can I reach it, and can I log in?",
      rows: [
        { at: "db-connect", c: "pg_isready -h HOST -p 5432", imp: "more", m: "Whether the server accepts connections. It needs no password. [[pg_ready]]" },
        { same: "db#cantconnect", c: "nc -zv HOST 5432", imp: "more", m: "Whether the port can be reached. Run it from the app's server, not from your laptop." },
        { same: "db#login", c: "psql \"host=HOST dbname=DB user=USER sslmode=require\"", imp: "more", m: "A real login over an encrypted connection. [[pg_ssl]]" },
        { at: "db-copies", c: "select pg_is_in_recovery();", imp: "less", m: "`t` means that you're on a replica, so writes will fail." }
      ] },
    { q: "What is everyone doing right now?",
      rows: [
        { same: "db#slowcase", c: "select pid, application_name, state, wait_event_type, now() - xact_start as age, left(query, 60) from pg_stat_activity order by xact_start;", imp: "more",
          m: "Every session, the oldest transaction first. An active session with no wait event is normally using CPU. [[pg_act]]" },
        { at: "db-slow", c: "SHOW FULL PROCESSLIST;", imp: "more", m: "The same question in MySQL. Look at `State` and `Time`." },
        { at: "db-locks", c: "SELECT session_id, status, wait_type, blocking_session_id FROM sys.dm_exec_requests;", imp: "less", m: "SQL Server, but only what runs right now. An idle session with an open transaction is in `sys.dm_exec_sessions`. [[ms_exec ms_block]]" },
        { same: "db#nosql", c: "db.currentOp()", imp: "less", m: "The same question in MongoDB. [[mg_op]]" }
      ] },
    { q: "Who blocks whom, and how do I end it?",
      rows: [
        { same: "db#blocking", c: "select pid, pg_blocking_pids(pid), query from pg_stat_activity where cardinality(pg_blocking_pids(pid)) > 0;", imp: "more", m: "Only the sessions that wait, and who they wait for. [[pg_info]]" },
        { at: "db-locks", c: "select pg_cancel_backend(PID);", imp: "more", m: "Stops the statement that is running. It does nothing to a session that is idle in a transaction. [[pg_admin]]" },
        { same: "db#blocking", c: "select pg_terminate_backend(PID);", imp: "more", m: "Ends the session. Its unfinished work is undone, so ask the owner first. [[pg_admin]]" },
        { same: "db#blocking", c: "SELECT * FROM sys.innodb_lock_waits\\G", imp: "less", m: "MySQL: the waiting query, the blocking one, and the command that ends it. [[my_waits]]" }
      ] },
    { q: "Which statement costs the most, and why?",
      rows: [
        { same: "db#slowcase", c: "select calls, round(total_exec_time) as ms, query from pg_stat_statements order by total_exec_time desc limit 10;", imp: "more", m: "The top ten by total time. The extension must be loaded when the server starts. [[pg_stmt]]" },
        { same: "db#plans", c: "explain (analyze, buffers) QUERY", imp: "more", m: "What really happened. It runs the statement, so put a write inside `BEGIN` and `ROLLBACK`. [[pg_exp]]" },
        { at: "db-slow", c: "EXPLAIN ANALYZE QUERY", imp: "less", m: "MySQL has the same command. It also runs the statement. [[my_exp]]" }
      ] },
    { q: "Are the tables healthy?",
      rows: [
        { same: "db#vacuum", c: "select relname, n_live_tup, n_dead_tup, last_autovacuum, last_analyze, last_autoanalyze from pg_stat_user_tables order by n_dead_tup desc limit 10;", imp: "less", m: "Dead rows, and when cleanup and statistics last ran. [[pg_act]]" },
        { same: "db#stats", c: "ANALYZE orders;", imp: "more", m: "Fresh statistics for one table. Reads and writes keep working. [[pg_stats pg_lock]]" },
        { at: "db-locks", c: "VACUUM (VERBOSE) orders;", imp: "less", m: "Cleans up, and says how many dead rows it isn't allowed to remove yet. [[pg_vac]]" }
      ] },
    { q: "Is the copy keeping up?",
      rows: [
        { same: "db#lag", c: "select application_name, state, pg_size_pretty(pg_current_wal_lsn() - sent_lsn) as not_sent, pg_size_pretty(flush_lsn - replay_lsn) as not_replayed, replay_lag from pg_stat_replication;", imp: "more", m: "Run it on the primary. It shows which step is behind. No row means that no replica is connected. [[pg_act pg_standby]]" },
        { same: "db#replica", c: "SHOW REPLICA STATUS\\G", imp: "more", m: "MySQL, on the replica: are both threads running, how far behind, and the last error. [[my_rep]]" },
        { at: "db-products", c: "rs.printSecondaryReplicationInfo()", imp: "less", m: "MongoDB: how far each member is behind. [[mg_lag]]" }
      ] },
    { q: "What fills the disk?",
      rows: [
        { same: "linux#full", c: "df -h", imp: "more", m: "Which disk is full, on your own server. On RDS, read the `FreeStorageSpace` metric. [[kc_metrics]]" },
        { at: "db-server", c: "select relname, pg_size_pretty(pg_total_relation_size(oid)) from pg_class where relkind = 'r' order by pg_total_relation_size(oid) desc limit 5;", imp: "more", m: "The five biggest tables, with their indexes. [[pg_admin]]" },
        { at: "db-server", c: "select slot_name, active, pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) from pg_replication_slots;", imp: "more", m: "How much change log each slot holds back. Look for `active = f`. [[pg_slots]]" }
      ] },
    { q: "Is the server itself the problem?",
      rows: [
        { same: "db#iostat", c: "iostat -xy 1 5", imp: "less", m: "How long the disk takes per read and write, and how long the queue is. `-y` skips the first report, which covers the time since boot. [[m_iostat]]" },
        { same: "linux#vmstat", c: "vmstat 1", imp: "less", m: "Programs that run or wait for the CPU (`r`, compare it with the number of cores), programs that wait for the disk (`b`), and swapping (`si`, `so`). [[m_vmstat]]" },
        { same: "db#memory", c: "free -h", imp: "less", m: "Look at `available`, not at `free`. [[m_free]]" }
      ] },
    { q: "Can I get the data back?",
      rows: [
        { at: "db-copies", c: "aws rds restore-db-instance-to-point-in-time --source-db-instance-identifier prod --target-db-instance-identifier prod-1431 --restore-time 2026-12-22T19:31:00Z", imp: "more", m: "A new instance with the data from that second. The time is in UTC. [[rds_pit]]" },
        { at: "db-copies", c: "pg_dump -t payments \"$RESTORED\" > payments.sql && psql -1 -v ON_ERROR_STOP=1 -f payments.sql \"$LIVE\"", imp: "less", m: "Copies a deleted table back, all or nothing. If the table still exists, it stops with an error, and you copy the missing rows instead. [[pg_psql]]" }
      ] }
  ];
  G.drill = [
    { title: "Write the query",
      rows: [
        { at: "sql", q: "Paid orders, with the customer's name.", imp: "more", c: "select o.id, c.name, o.amount from orders o join customers c on c.id = o.customer_id where o.status = 'paid';",
          m: "An inner join hides orders without a customer. If they say \"every order\", use a `left join`. [[pg_join]]" },
        { at: "sql", q: "Customers who never ordered.", imp: "more", c: "select c.name from customers c left join orders o on o.customer_id = c.id where o.id is null;",
          m: "`not exists` does the same. Avoid `not in`: one NULL in the list empties the result. [[pg_sub]]" },
        { at: "sql", q: "For each city: the number of orders and the total amount, biggest total first.", imp: "more", c: "select c.city, count(*), sum(o.amount) from customers c join orders o on o.customer_id = c.id group by c.city order by sum(o.amount) desc;",
          m: "Whatever you don't count or sum belongs in `group by`. For the top three, add `limit 3`. SQL Server writes `select top 3`. [[pg_agg]]" },
        { at: "sql", q: "The same, but only cities with more than ten orders.", imp: "more", c: "select c.city, count(*), sum(o.amount) from customers c join orders o on o.customer_id = c.id group by c.city having count(*) > 10 order by sum(o.amount) desc;",
          m: "`having` filters the groups. `where` runs before the rows are grouped. [[pg_agg]]" },
        { at: "sql", q: "Paid orders of the last seven days.", imp: "more", c: "select * from orders where status = 'paid' and created_at >= now() - interval '7 days';",
          m: "Leave the column alone. `date(created_at) >= ...` can't use a normal index on `created_at`. [[pg_expr]]" },
        { at: "sql", q: "Customers whose email address is missing (NULL).", imp: "more", c: "select * from customers where email is null;",
          m: "`= null` is never true. It finds nothing, and you get no error. An empty text isn't NULL, so this query misses it. Oracle is the exception: there, an empty text is NULL. [[pg_comp ora_null]]" },
        { at: "sql", q: "Correct the city of customer 42, safely.", imp: "more", c: ["select * from customers where id = 42;", "begin;", "update customers set city = 'Denver' where id = 42;", "commit;"],
          m: "Type them one at a time. If the update says 1 row, type `commit`. If not, type `rollback`." },
        { at: "sql", q: "How many different customers ordered this year?", imp: "more", c: "select count(distinct customer_id) from orders where created_at >= date_trunc('year', now());",
          m: "`count(*)` would count the orders. `distinct` counts each customer once. [[pg_agg]]" },
        { at: "sql", q: "The second highest amount.", imp: "less", c: "select max(amount) from orders where amount < (select max(amount) from orders);",
          m: "Or rank the amounts with `dense_rank()` and keep the rows with rank 2. [[pg_winf]]" },
        { at: "sql", q: "How many orders are paid, open and failed? One row.", imp: "less", c: "select count(*) filter (where status = 'paid') as paid, count(*) filter (where status = 'open') as open, count(*) filter (where status = 'failed') as failed from orders;",
          m: "Works in every SQL database: `sum(case when status = 'paid' then 1 else 0 end)`. On an empty table it gives NULL, not 0. [[pg_filter]]" },
        { at: "sql", q: "Orders per day for the last 30 days.", imp: "less", c: "select date_trunc('day', created_at) as day, count(*) from orders where created_at >= current_date - 29 group by 1 order by 1;",
          m: "That's today and the 29 days before. A day without orders has no row. Say that before the interviewer does. [[pg_date]]" },
        { at: "sql", q: "Name and city, with \"unknown\" where the city is missing (NULL).", imp: "less", c: "select name, coalesce(city, 'unknown') from customers;",
          m: "`coalesce` returns the first value that isn't NULL. An empty text stays empty, except in Oracle, where it counts as NULL. [[pg_cond ora_null]]" }
      ] },
    { title: "Answer in one line",
      rows: [
        { at: "sql", q: "Inner, left, full or cross join?", imp: "more",
          m: "Inner keeps only the pairs that match. Left keeps every row of the first table too. Full keeps the rows of both. Cross pairs every row with every row: 1,000 times 1,000 is a million. If a query suddenly returns far too many rows, look for a missing join condition. [[pg_join]]" },
        { at: "db-choose", q: "`DELETE`, `TRUNCATE` or `DROP`?", imp: "more",
          m: "`DELETE` removes the rows you choose. `TRUNCATE` empties the whole table, gives the disk space back, and locks everyone out until your transaction ends. `DROP` removes the table itself. In PostgreSQL you can undo all three with `rollback`, but only if you typed `begin` first. MySQL commits `TRUNCATE` and `DROP` at once. [[pg_trunc pg_lock my_implicit]]" },
        { at: "db-release", q: "Wrong rows must go, in production. What do you do first?", imp: "more",
          m: "Look, before you delete. Run a `select` with the same condition and count the rows. Ask for the backup, and if anyone has restored it. Often it's safer to mark the rows as deleted in a column, because you can undo that." },
        { at: "db-choose", q: "Primary key or unique key?", imp: "more",
          m: "Both refuse duplicates. A primary key also refuses NULL, and a table can have only one. A unique column may hold NULLs: many in PostgreSQL, one in SQL Server. [[pg_cons ms_uniq]]" },
        { at: "sql", q: "What is a composite key?", imp: "less",
          m: "A key made of several columns. In a list of order lines, the order and the product together name one line. [[pg_cons]]" },
        { at: "db-choose", q: "Which rules can a table enforce?", imp: "less",
          m: "Not null, unique, primary key, foreign key, and a check such as `amount > 0`. When a save fails, the error says which rule was broken. Read that before you read the code. [[pg_cons]]" },
        { at: "db-change", q: "DDL or DML?", imp: "less",
          m: "DDL changes the structure, such as `create table` and `alter table`. DML changes the rows: `insert`, `update`, `delete`. Support cares because an `alter table` often needs the table alone for a moment. In MySQL, it also commits whatever came before it. [[pg_dml pg_alter my_implicit]]" },
        { at: "db-choose", q: "A view or a materialized view?", imp: "less",
          m: "A view is a saved query that runs each time. A materialized view keeps the result, so it's quick to read. In PostgreSQL, it's out of date until someone refreshes it. Snowflake keeps it current by itself. [[pg_matview sf_mv]]" },
        { at: "reconcile", q: "`UNION` or `UNION ALL`?", imp: "less",
          m: "`UNION` removes duplicate rows, and that costs extra work. `UNION ALL` keeps them all. If a total is too low after two lists were put together, look here first. [[pg_union]]" },
        { at: "db-choose", q: "What is a trigger, and why does support care?", imp: "less",
          m: "Code that the database runs by itself when a row changes. It can make a small update slow, or change a second table, and the app's code doesn't show it. [[pg_trig]]" },
        { at: "db-choose", q: "What is a stored procedure?", imp: "less",
          m: "Code that is kept in the database and started by name: with `call` in PostgreSQL and MySQL, with `exec` in SQL Server. If you can't find where a change comes from, look there too, not only in the app. [[pg_proc my_call ms_execute]]" },
        { at: "db-choose", q: "Partitioning or sharding?", imp: "less",
          m: "Partitioning splits a big table into pieces inside one database, so an old month is quick to remove. Sharding spreads the data over several servers. [[pg_part mg_shard]]" },
        { at: "db-copies", q: "A dump or a snapshot?", imp: "less",
          m: "A dump is a file that builds the data again. You can load it into a newer version, and you can take just one table. A snapshot copies the files. It's quicker for a big database, but you get everything back, usually in the same version. [[pg_dumpb]]" }
      ] },
    { title: "Where do you look?",
      rows: [
        { at: "db-slow", q: "What is every session doing right now?", imp: "more", c: ["select pid, state, wait_event_type, query from pg_stat_activity;", "SHOW FULL PROCESSLIST;"],
          m: "PostgreSQL, then MySQL. An ordinary login can't see what other users run. You need the role `pg_monitor` in PostgreSQL, and the right `PROCESS` in MySQL. [[pg_act my_proclist]]" },
        { at: "db-locks", q: "Who blocks this session?", imp: "more", c: ["select pg_blocking_pids(PID);", "SELECT * FROM sys.innodb_lock_waits\\G"],
          m: "PostgreSQL lists the sessions that hold it up. In MySQL, read `blocking_pid`. This view shows InnoDB locks only. If an `ALTER TABLE` is stuck, look in `sys.schema_table_lock_waits`. [[pg_info my_waits my_meta]]" },
        { at: "db-choose", q: "Which statements cost the most in total?", imp: "more", c: ["select calls, total_exec_time, query from pg_stat_statements order by total_exec_time desc limit 10;", "SELECT * FROM sys.statement_analysis LIMIT 10;"],
          m: "PostgreSQL, then MySQL. Both start with the statement that used the most time in total. In PostgreSQL, you need the role `pg_monitor` to read the statements of other users. [[pg_stmt my_sys]]" },
        { at: "db-connect", q: "How many connections are open, and how many are allowed?", imp: "more", c: ["select count(*) from pg_stat_activity where backend_type = 'client backend';", "show max_connections;"],
          m: "Without the filter, you also count the server's own processes. [[pg_act pg_conn]]" },
        { at: "db-copies", q: "How far behind is this replica?", imp: "more", c: ["select now() - pg_last_xact_replay_timestamp();", "SHOW REPLICA STATUS\\G"],
          m: "Run both on the replica. If nobody writes, PostgreSQL's number keeps growing although nothing is missing. In MySQL, read `Seconds_Behind_Source`. A 0 can be wrong on a slow network, and NULL means that replication has stopped. [[pg_admin my_rep]]" },
        { at: "db-slow", q: "Which indexes does this table have?", imp: "less", c: ["\\d orders", "SHOW INDEX FROM orders;"],
          m: "The first one works in `psql`, and shows the columns and keys as well. [[pg_psql]]" },
        { at: "db-server", q: "Which version is it, and when did it start?", imp: "less", c: ["select version();", "select pg_postmaster_start_time();"],
          m: "A start time of last night means a restart. Ask if anyone knows about it. [[pg_info]]" },
        { at: "db-server", q: "Which settings did somebody change?", imp: "less", c: "select name, setting, source from pg_settings where source not in ('default', 'override');",
          m: "`source` says where the value comes from, for example the configuration file. About a dozen lines come from the installation. A setting made only for another user or another database is missing here. In `psql`, `\\drds` shows those. [[pg_set]]" }
      ] }
  ];
})();
