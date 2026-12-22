// Databases interview guide, part 8: customer scenarios. A case with sim: true opens one step at a time, as in a live interview.
(function () {
  var G = window.INTERVIEW.db;
  G.scenarioGroups = [
    { id: "live", title: "Live cases: one step at a time" },
    { id: "slow", title: "Slow" },
    { id: "locks", title: "Stuck" },
    { id: "connect", title: "Can't connect" },
    { id: "copies", title: "Copies and recovery" },
    { id: "change", title: "Moves and upgrades" },
    { id: "server", title: "Disk, memory and server output" },
    { id: "data", title: "Wrong or missing data" }
  ];
  G.scenarios = [
    // ------------------------------------------------------------ live cases
    { id: "s-freeze", group: "live", imp: "more", sim: true, title: "The site froze when a column was added",
      says: "Everything stopped at 11:02. We only added a column to the orders table. CPU is at 3%.",
      first: "Is every page affected, or only the ones that use orders? Is the deployment still running?",
      steps: [
        { do: "Look at the sessions, with who blocks whom", cmd: "select pid, application_name, state, pg_blocking_pids(pid), query from pg_stat_activity;",
          code: " pid  | app         | state               | blocked_by\n 4101 | report_job  | idle in transaction | {}\n 4188 | migration   | active              | {4101}\n 4201 | web_request | active              | {4188}\n ... 138 more web requests, all blocked by {4188}",
          tells: "They wait, they don't work. The migration waits for the report, and the site waits behind the migration. [[pg_info]]" },
        { do: "Check how old the head of the chain is", cmd: "select application_name, now() - xact_start as open_for, query from pg_stat_activity where state = 'idle in transaction';",
          code: " report_job | 00:52:10 | select count(*) from orders",
          tells: "The report counted something at 10:20 and never closed its transaction. It only read, but it still holds a light lock on the table, and `ALTER TABLE` needs the table alone. [[pg_lock]]" },
        { do: "Bring the site back with the smallest step", cmd: "select pg_cancel_backend(4188);",
          code: " active sessions waiting for a lock: 0",
          tells: "Cancel the migration, not the report. It can be run again, and the site is back at once. [[pg_admin]]" },
        { do: "Remove the cause", tells: "Ask the owner of the report before you end that session. Then run the migration again with `set lock_timeout = '2s'`, so it gives up instead of blocking everyone. [[pg_client]]" }
      ],
      fix: "Every migration gets a lock timeout and a retry. The reporting user gets a limit for idle transactions.",
      tell: "Adding a column is quick, but this one had to wait for a report that was never closed, and your site waited behind it. I stopped the change, so you're back up. We can add the column tonight in a safe way.",
      s: "pg_info pg_lock pg_client" },

    { id: "s-lookup", group: "live", imp: "more", sim: true, title: "CPU at 95%, and the nightly report gets the blame",
      says: "CPU has been at 95% since Tuesday. It must be the nightly report. It takes 40 seconds.",
      first: "Is it high all day, or only at night? What was released on Tuesday?",
      steps: [
        { do: "Are the sessions working or waiting?", cmd: "select state, wait_event_type, count(*) from pg_stat_activity group by 1, 2;",
          code: " state  | wait_event_type | count\n active |                 |     8\n idle   | Client          |    62",
          tells: "Active, with no wait event: 8 sessions use CPU, as many as the server has cores. So it isn't a lock. [[pg_act]]" },
        { do: "Which statement costs the most in total?", cmd: "select calls, mean_exec_time, total_exec_time, query from pg_stat_statements order by total_exec_time desc limit 3;",
          code: " calls/hour |  mean  | query\n  9,000,000 |   3 ms | select price from prices where sku = $1\n        210 |  90 ms | select ... from orders ...\n    1 a day |   40 s | (the nightly report)",
          tells: "The counters add up since the last reset, so this is the difference between two readings. 9 million times 3 ms is 7.5 hours of work in every hour. That's almost all 8 cores. The report is only 40 seconds a day. [[pg_stmt]]" },
        { do: "Compare with last week",
          code: " price lookup, last week: 200,000 calls per hour",
          tells: "The query is as fast as before. It runs 45 times more often, since Tuesday." },
        { do: "Ask what changed in the code", tells: "Tuesday's release removed a cache in front of the price lookup." }
      ],
      fix: "Roll back the release or put the cache back. Then read the plan of the lookup, because 3 ms for one row can mean that an index is missing. And alert on calls per hour, not only on slow queries.",
      tell: "The report isn't the reason. Since Tuesday, a small price lookup runs 45 times more often, and it uses almost all of the CPU. Your release removed the cache in front of it.",
      s: "pg_stmt pg_act" },

    { id: "s-cutover", group: "live", imp: "more", sim: true, title: "The first order after the move fails",
      says: "We moved to the new database last night. All rows are there, we counted. But since this morning, nobody can place an order.",
      first: "What does the error say exactly? Can people still read their old orders?",
      steps: [
        { do: "Read the exact error in the app's log",
          code: "ERROR:  duplicate key value violates unique constraint \"orders_pkey\"\nDETAIL: Key (id)=(214) already exists.",
          tells: "The new order wants the number 214. The database answers, the user may write, and only the number is wrong." },
        { do: "Compare the counter with the table", cmd: "select last_value from orders_id_seq; select max(id) from orders;",
          code: " last_value: 214\n max(id):    500001",
          tells: "The rows were copied, and the counter that gives out new numbers wasn't. It started at 1 last night, and every failed order uses up a number. Logical replication doesn't keep it up to date. From version 19, `REFRESH SEQUENCES` can copy it before the switch. [[pg_lrlim]]" },
        { do: "Set the counter above the highest number", cmd: "select setval('orders_id_seq', (select max(id) from orders));",
          code: " setval: 500001\n\n insert into orders ... : OK, id 500002",
          tells: "The next order gets 500002. [[pg_seq]]" },
        { do: "Look at every other table", tells: "All tables with such a counter have the same problem. Check them now, before customers find them one by one. Then check indexes, foreign keys and rights too. [[dms_best]]" }
      ],
      fix: "Put \"set the counters\" on the list for the switch, right after the last changes are copied. Test one insert per table before you let the users in.",
      tell: "Your data is complete. The new database started counting orders at 1 again, and those numbers are taken. I've set the counters, so orders work now. I'm checking the other tables for the same problem.",
      s: "pg_lrlim pg_seq dms_best" },

    { id: "s-pool", group: "live", imp: "more", sim: true, title: "Out of connections, but the database is idle",
      says: "Our summary app fails with QueuePool errors when about 20 people use it. The database's CPU is at 2%. Please raise the limit.",
      first: "Which page starts it? What does that page do between reading and saving?",
      steps: [
        { do: "Which limit is it?",
          code: "QueuePool limit of size 5 overflow 10 reached,\nconnection timed out, timeout 30.00",
          tells: "This message comes from the app's own pool, 5 + 10 = 15. The database has room. [[sa_err]]" },
        { do: "What are the 15 connections doing?", cmd: "select state, count(*), max(now() - state_change) from pg_stat_activity where application_name = 'summary' group by 1;",
          code: " idle in transaction | 15 | 00:00:38",
          tells: "All 15 are borrowed, and none is working. The app holds them while it does something else." },
        { do: "What was their last query, and what comes next in the code?",
          code: " select text from documents where id = $1\n\n # the code\n text = db.get(document)\n summary = call_language_model(text)   # about 40 seconds\n db.save(summary)",
          tells: "It reads for a millisecond, then waits 40 seconds for the language model, and keeps the connection the whole time." },
        { do: "Do the sum", tells: "20 people, 15 connections, 40 seconds each. Five people wait longer than 30 seconds and get the error. A limit of 30 moves the problem to 40 people. [[sa_pool]]" }
      ],
      fix: "Read, give the connection back, call the model, then connect again to save. With that change, the same 15 connections are enough for many more people.",
      tell: "Your database isn't busy. Each request borrows a connection and keeps it while the model writes the summary. If the app gives it back first, you don't need a higher limit.",
      s: "sa_err sa_pool pg_act" },

    { id: "s-bigresult", group: "live", imp: "less", sim: true, title: "The export hangs, but only from the new office",
      says: "Since we moved to the new office, our export hangs forever. Logging in works. Small queries work. Is your database broken?",
      first: "How does the new office reach the database: over a VPN? Does the same export work from somewhere else?",
      steps: [
        { do: "Compare a small answer with a big one, without any table", cmd: "psql ... -c \"select 1\" ; psql ... -c \"select repeat('x', 100000)\"",
          code: " select 1             : answer after 40 ms\n select repeat(...)   : hangs",
          tells: "The big answer reads no table. So it isn't the query, the plan or a lock." },
        { do: "What does the database say about this session?", cmd: "select state, wait_event_type, wait_event from pg_stat_activity where application_name = 'psql';",
          code: " active | Client | ClientWrite",
          tells: "The database is trying to send, and the other side doesn't take the data. The problem is on the way. [[pg_act]]" },
        { do: "Find the packet size that fits", cmd: "tracepath HOST",
          code: " 1:  office-gateway      pmtu 1500\n 2:  vpn                 pmtu 1400\n 3:  no reply",
          tells: "The VPN takes 1,400 bytes. Something after it doesn't answer. (Example output.) [[m_trace]]" },
        { do: "Ask about the firewall", tells: "Full-size packets are dropped, and the message \"please send smaller ones\" is blocked, so the sender never learns. [[ec2_mtu]]" }
      ],
      fix: "Let those control messages (ICMP) through the firewall, or set a smaller packet size on the VPN. Then run the export again from the office.",
      tell: "The database starts to send your export, but the VPN from the new office can't carry packets of that size, and a firewall hides the warning. Your network team can allow that warning, or set a smaller packet size on the VPN.",
      s: "ec2_mtu m_trace pg_act" },

    { id: "s-dropped", group: "live", imp: "more", sim: true, title: "The payments table is gone",
      says: "A script dropped our payments table around ten this morning. Orders are still coming in. Please help!",
      first: "Is the script stopped? Which time zone is \"ten\"? How long do you keep backups?",
      steps: [
        { do: "Stop more damage", tells: "Turn the script off, and pause the job that writes payments. Leave the rest running, because orders are fine." },
        { do: "Get the exact time",
          code: " script log: 2026-12-22 10:07:41 -0500  DROP TABLE payments",
          tells: "10:07:41 in New York is 15:07:41 in UTC. The restore wants the last moment before that." },
        { do: "Restore next to the live database", cmd: "aws rds restore-db-instance-to-point-in-time ... --restore-time 2026-12-22T15:07:40Z",
          code: " prod-1007   creating",
          tells: "A new database. The live one keeps this morning's orders. Tell the customer that it can take a while, and when you'll write again. [[rds_pit]]" },
        { do: "Check the copy, then bring the table back", cmd: "pg_dump -t payments \"$RESTORED\" > payments.sql && psql -1 -v ON_ERROR_STOP=1 -f payments.sql \"$LIVE\"",
          tells: "`&&` stops if the dump fails, and `-1` undoes everything after an error. A file that was cut off often gives no error, so compare the count and the newest payment. [[pg_psql]]" },
        { do: "What is still missing?", tells: "Payments after 10:07:40 aren't in the copy. They have to come from the payment provider. Say it clearly." }
      ],
      fix: "Run the script as a user that doesn't own the tables, so it can't drop them. Then plan a restore test every few months, and write down how long it takes.",
      tell: "Your payments up to 10:07 are back, and this morning's orders were never touched. Payments after 10:07 must be loaded from your payment provider. I'll help you with that next.",
      s: "rds_pit pg_psql" },

    // ------------------------------------------------------------ slow
    { id: "s-onecustomer", group: "slow", imp: "more", title: "One customer's page is slow, and nothing changed",
      says: "One client says that the ticket list takes forever. It's instant for everyone else. We haven't changed the code in months.",
      first: "Is that client very big, very old, or very quiet?",
      steps: [
        { do: "Run the same query for a normal client and for this one", cmd: "explain (analyze, buffers) select ... where account_id = 500 order by created_at desc limit 20;", tells: "The plan is the same, but this one shows 1,980,000 rows removed by the filter. The normal one shows about 2,000. [[pg_explain]]" },
        { do: "Say what the plan does", tells: "It walks through everyone's tickets from new to old, until it has 20 for this client. This client hasn't opened one for a long time, so it walks through almost all of them." },
        { do: "Suggest an index that starts with the client", cmd: "create index concurrently on tickets (account_id, created_at desc);", tells: "The database goes straight to this client's newest tickets. Read the plan again, because the planner may still like the old index. [[pg_create]]" }
      ],
      fix: "When you test a list page, include an account that has only old data.",
      tell: "The page looks through everyone's newest tickets until it finds this client's. They've been quiet for a long time, so it looks through almost all of them. A better index goes straight to theirs.",
      s: "pg_explain pg_idx pg_create" },
    { id: "s-today", group: "slow", imp: "less", title: "The report is slow only for today",
      says: "Our regional report is fine for every past day. For today it takes much longer, and the CPU jumps.",
      first: "When did last night's load finish, and how many rows did it add?",
      steps: [
        { do: "Compare the plan for yesterday with the plan for today", cmd: "explain (analyze, buffers) QUERY", tells: "Today: expected 1 row, got 200,000. That's the reason for a plan with 200,000 single lookups. [[pg_explain]]" },
        { do: "When were the statistics refreshed?", cmd: "select last_analyze, last_autoanalyze, n_mod_since_analyze from pg_stat_user_tables where relname = 'events';", tells: "Before the load. It added 5% of new rows, and the automatic refresh waits for about 10%. [[pg_autovac]]" },
        { do: "Refresh them, and look at the plan again", cmd: "ANALYZE events;", tells: "In my test, it took 0.05 seconds, and the report went from 157 ms to 22 ms." }
      ],
      fix: "Make `ANALYZE` the last step of the nightly load.",
      tell: "The database hadn't noticed last night's data yet, so it planned for one row and got 200,000. I refreshed its statistics. That should be part of the load from now on.",
      s: "pg_stats pg_autovac" },
    { id: "s-nplus1", group: "slow", imp: "less", title: "Slow for big customers only",
      says: "Our project page takes three seconds for our largest account. Everyone else says that it's quick.",
      first: "How many projects does that account have? Where do the app and the database run?",
      steps: [
        { do: "Is any query slow?", cmd: "select calls, mean_exec_time, query from pg_stat_statements order by calls desc limit 5;", tells: "No. But `select ... from tasks where project_id = $1` takes 0.1 ms and has millions of calls. [[pg_stmt]]" },
        { do: "Count the queries of one page", tells: "1 for the list, then 1,200 more, one for each project." },
        { do: "Multiply by the time of one round trip", tells: "2.4 ms from the app to the database and back, 1,201 times, is 2.9 seconds. The database itself is almost idle." }
      ],
      fix: "Load all tasks with one or a few queries, for example with `selectinload` in SQLAlchemy. Add a test that fails if the number of queries grows with the number of projects. [[sa_load]]",
      tell: "The database answers each question in a tenth of a millisecond, but the page asks 1,201 of them, one after another. We'll ask four instead.",
      s: "pg_stmt sa_load" },
    { id: "s-cpuquiet", group: "slow", imp: "more", title: "The server is at 100%, and the database looks innocent",
      says: "Our MySQL server is at 100% CPU. The slow query log is empty, and the process list shows nothing special. What now?",
      first: "Is it MySQL that uses the CPU? Since when, and does it come and go?",
      steps: [
        { do: "Who uses the CPU?", cmd: "top -c", tells: "If it's a backup, a virus scanner or a log tool, you have your answer, and it isn't the database." },
        { do: "If it's MySQL, look at totals instead of single queries", cmd: "SELECT query, exec_count, total_latency FROM sys.statement_analysis LIMIT 10;", tells: "The list starts with the highest total time. Look for a short query with a huge count. The slow log is off by default. When it's on, it shows only queries over 10 seconds, unless someone changed that. [[my_sys my_slow]]" },
        { do: "How many threads run at once?", cmd: "SHOW GLOBAL STATUS LIKE 'Threads_running';", tells: "Far more than the number of CPU cores? Then they fight for the same cores, and each one looks harmless." },
        { do: "Look at `sy` and `wa` in top too", cmd: "vmstat 1", tells: "High system time points to the operating system, for example many new connections per second. High wait time means the disk. [[m_vmstat]]" }
      ],
      fix: "Fix what you found: put back a cache, use a pool instead of a new connection for each request, or move the other program to its own time or machine.",
      tell: "No single query is slow. One small query runs 6,000 times a second, and together that fills the CPU. I'd like to see what changed in the code that calls it.",
      s: "my_sys my_slow m_vmstat" },

    // ------------------------------------------------------------ stuck
    { id: "s-saving", group: "locks", imp: "more", title: "Saving hangs, reading works",
      says: "Our staff can open customer records but can't save them. The page just spins. It started 20 minutes ago.",
      first: "All records, or only some? Did anyone run a script or a bulk update?",
      steps: [
        { do: "Who waits, and for whom?", cmd: "select pid, pg_blocking_pids(pid), query from pg_stat_activity where wait_event_type = 'Lock';", tells: "All saves wait for one session, 4412. [[pg_info]]" },
        { do: "What is 4412?", cmd: "select usename, client_addr, state, now() - xact_start, query from pg_stat_activity where pid = 4412;", tells: "`idle in transaction` for 24 minutes, from an office computer. The last query is an update of all customers in one city. [[pg_act]]" },
        { do: "Try to reach the owner for two minutes", tells: "They can commit or roll back themselves. That's the best way out." },
        { do: "If you can't reach them, end that one session", cmd: "select pg_terminate_backend(4412);", tells: "Its update is undone, and the others go on. Ask the person who leads the incident first. [[pg_admin]]" }
      ],
      fix: "Set `idle_in_transaction_session_timeout` for people's own logins. Tell the owner what was undone.",
      tell: "A colleague's update was never finished, and everyone else had to wait for it. It's closed now, and saving works. That update was undone, so it has to be run again.",
      s: "pg_info pg_admin pg_client" },
    { id: "s-metadata", group: "locks", imp: "less", title: "MySQL: \"Waiting for table metadata lock\"",
      says: "Adding a column is supposed to be instant in MySQL. It has been running for 20 minutes, and now the site is down.",
      steps: [
        { do: "Look at the list", cmd: "SHOW FULL PROCESSLIST;", tells: "The `ALTER TABLE` and dozens of plain `SELECT`s all say `Waiting for table metadata lock`." },
        { do: "Find the one they wait for", cmd: "SELECT * FROM sys.schema_table_lock_waits\\G", tells: "A connection that shows `Sleep`. It has an open transaction that read this table. [[my_meta my_tlw]]" },
        { do: "Bring the site back", cmd: "KILL ID_OF_THE_ALTER;", tells: "The `SELECT`s were waiting behind the `ALTER`, so they go on." }
      ],
      fix: "Find the owner of the sleeping connection. Before the next try, run `SET SESSION lock_wait_timeout = 5;`, because the default is one year. [[my_vars]]",
      tell: "The change is instant once it starts. It couldn't start, because an old connection was still using the table, and everything lined up behind it.",
      s: "my_meta my_vars" },
    { id: "s-bloat", group: "locks", imp: "less", title: "Slower every day since Friday",
      says: "The database has got slower every day since Friday, and it's growing. Our traffic is the same.",
      steps: [
        { do: "Do the tables have many dead rows?", cmd: "select relname, n_live_tup, n_dead_tup, last_autovacuum from pg_stat_user_tables order by n_dead_tup desc;", tells: "Several times more dead than live rows, although cleanup ran minutes ago. So it runs, but it isn't allowed to remove them. [[pg_vac]]" },
        { do: "Who holds it back?", cmd: "select application_name, state, xact_start, backend_xid, backend_xmin from pg_stat_activity order by xact_start;", tells: "A session named `notebook`, idle in a transaction since Friday, 17:40. It has a number in `backend_xid`, so it changed something and never committed. [[pg_act]]" },
        { do: "No old session? Then check the slots", cmd: "select slot_name, active, xmin, catalog_xmin from pg_replication_slots;", tells: "A slot can hold cleanup back in the same way. [[pg_slots]]" }
      ],
      fix: "Ask the owner, then end the session. The next cleanup removes the dead rows. Set a limit for idle transactions.",
      tell: "A notebook left a transaction open on Friday. While it was open, the database couldn't clean up anywhere. It's closed now, and we've set a limit so it can't last a weekend again.",
      s: "pg_vac pg_act" },

    // ------------------------------------------------------------ can't connect
    { id: "s-subnet", group: "connect", imp: "more", title: "New servers can't reach the database",
      says: "We added two app servers. They get \"connection timed out\" to our RDS database. The old servers are fine.",
      first: "Are the new ones in the same subnet and the same security group as the old ones?",
      steps: [
        { do: "Test the port from a new server and from an old one", cmd: "nc -zv HOST 5432", tells: "Works on the old one, times out on the new one. So the database is fine, and the path is different." },
        { do: "Does the name lead to the same address?", cmd: "dig +short HOST", tells: "The same private address on both? Then it isn't DNS." },
        { do: "Read the database's security group", tells: "It allows the group `app-old`. The new servers have the group `app-new`. That's the reason. [[kc_conn]]" },
        { do: "If the group is right, look at the subnet", tells: "The network ACL in both directions, and the route table. [[kc_conn]]" }
      ],
      fix: "Allow the new group on the database port. Allow the group, not single addresses, so the next server works at once.",
      tell: "Your database only accepts servers from one group, and the new servers are in another one. I've added a rule for them. Please try again.",
      s: "kc_conn" },
    { id: "s-tls", group: "connect", imp: "less", title: "Logins fail right after an upgrade",
      says: "We upgraded RDS for PostgreSQL from 14 to 16 last night. One old service can't log in any more. The others are fine.",
      steps: [
        { do: "Read the exact error", tells: "`no pg_hba.conf entry for host ..., user ..., no encryption`. The last two words are the hint. [[pg_hba]]" },
        { do: "What changed in the new version?", tells: "From version 15, RDS refuses connections without encryption by default (`rds.force_ssl` is 1). In 14 it was off. [[rds_ssl]]" },
        { do: "Prove it", cmd: "psql \"host=HOST dbname=DB user=USER sslmode=disable\" ; psql \"... sslmode=require\"", tells: "The first one fails, the second one works. So it's only encryption. [[pg_ssl]]" }
      ],
      fix: "Turn on encryption in the old service's connection settings. If that needs a new driver, set the parameter to 0 for a short time in your own parameter group, with a date to turn it back on. If the instance still uses the default group, the change needs a restart. [[rds_ssl]]",
      tell: "The new version only accepts encrypted connections, and this old service still connects without encryption. One setting in its connection string fixes it. I can allow the old way until Friday, if you need the time.",
      s: "rds_ssl pg_ssl pg_hba" },
    { id: "s-serverless", group: "connect", imp: "more", title: "A sale, 1,500 functions and one database",
      says: "During our flash sale, the database refused connections. Please raise max_connections to 5,000.",
      steps: [
        { do: "Which limit?", tells: "`remaining connection slots are reserved` is the server's limit, here 800. [[pg_conn]]" },
        { do: "What were the connections doing?", cmd: "select state, count(*) from pg_stat_activity group by 1;", tells: "Most were idle. Each function kept its own connection and used it for a few milliseconds." },
        { do: "Put something in between", tells: "RDS Proxy lets many functions share a few database connections. [[rds_proxy]]" },
        { do: "The number barely drops?", tells: "The code runs `SET timezone` on each connection. That ties each function to one connection, which is called pinning. Make it a default of the user instead. [[rds_pin]]" }
      ],
      fix: "Test it with 1,500 functions before the next sale. Watch the connections and the number of pinned sessions.",
      tell: "I wouldn't go to 5,000. Each connection costs memory, and most of yours do nothing. If the functions share them, today's limit is enough.",
      s: "rds_proxy rds_pin pg_conn" },

    // ------------------------------------------------------------ copies and recovery
    { id: "s-build", group: "copies", imp: "more", title: "Hands-on: build a replica and prove that it works",
      says: "Here are two Linux servers. PostgreSQL runs on the first one. Please make the second one a replica, and show us that it works.",
      first: "Which version? May I restart the first server? Is any traffic on it?",
      steps: [
        { do: "Prepare the primary", tells: "Check `wal_level` (`replica` is the default). Set `listen_addresses`, because the default is only `localhost`, and restart. Then create a user with the replication right, allow it in `pg_hba.conf` from the second server, and reload. [[pg_conn pg_standby pg_hba]]" },
        { do: "Copy, from the second server", cmd: "pg_basebackup -h PRIMARY -U repl -D /data/replica -R -C -S replica1 -X stream -c fast", tells: "The folder must be empty. `-R` writes the settings for you. [[pg_base]]" },
        { do: "Start it, and look at the primary", cmd: "select application_name, state, replay_lag from pg_stat_replication;", tells: "One row that says `streaming`. If it's empty, read the replica's log first. [[pg_act]]" },
        { do: "Prove it in both directions", tells: "Insert a row on the primary and read it on the replica. Then try to write on the replica: it must refuse." },
        { do: "Show that it survives a break", tells: "Stop the replica, write on the primary, start it again, and compare the counts." }
      ],
      fix: "Say what you'd add in real life: an alert on lag and on inactive slots, a limit for the log a slot may keep, and a plan for who promotes it. Talk while you work, because they score that too.",
      tell: "The replica is running and follows the primary. I tested reading, refusing writes, and catching up after a stop. Before you use it in production, I'd add two alerts, a limit for the slot, and a plan for who promotes it.",
      s: "pg_base pg_standby pg_repl" },
    { id: "s-drill", group: "copies", imp: "more", title: "Hands-on: plan a recovery drill",
      says: "We have a backup every night. We've never restored one. How would you find out if we could really recover?",
      steps: [
        { do: "Ask for the two targets", tells: "How much recent data may they lose (RPO), and how long may they be down (RTO)? Without them, nobody can say if the drill passed. [[aws_rto]]" },
        { do: "Pick three cases, from small to large", tells: "A deleted table, a dead server, and a Region that is gone. Each one has its own way back." },
        { do: "Restore into a new database and measure the time", cmd: "aws rds restore-db-instance-to-point-in-time --source-db-instance-identifier prod --target-db-instance-identifier drill-1 --use-latest-restorable-time", tells: "Stop the clock when the app works, not when the restore is finished. Security group and settings are part of it. [[rds_pit]]" },
        { do: "Check the data", tells: "The newest rows, the number of rows, and one figure that the business knows, such as yesterday's revenue. [[wa_restore]]" },
        { do: "Write down what happened", tells: "The time against the RTO, the missing minutes against the RPO, and every step that was only in someone's head." }
      ],
      fix: "If a target is missed, change the setup: more frequent backups if too much data is lost, a standby if a dead server takes too long. A standby doesn't bring back a deleted table. Then repeat the drill on a fixed schedule, and delete the test database, because it costs money. [[wa_drill]]",
      tell: "Until you've restored a backup, you only hope that it works. Let's restore the newest one into a test database this week and measure how long it takes. Then you'll know how long you'd really be down.",
      s: "aws_rto wa_restore" },
    { id: "s-lagmorning", group: "copies", imp: "more", title: "The dashboard is old every morning",
      says: "Every morning around nine, our dashboard is 40 minutes behind. By lunch it's fine.",
      first: "Which server does the dashboard read from? What else runs there in the morning?",
      steps: [
        { do: "Which step is behind?", cmd: "select pg_current_wal_lsn() - sent_lsn as not_sent, sent_lsn - flush_lsn as not_received, flush_lsn - replay_lsn as not_replayed from pg_stat_replication;", tells: "The first two are almost zero, and the third is huge. Everything arrived, it just isn't applied. So it isn't the network. [[pg_act pg_standby]]" },
        { do: "What does the replica wait for?", cmd: "select backend_type, wait_event_type, wait_event from pg_stat_activity;", tells: "The process that replays the log waits for a conflict with a query. [[pg_hot]]" },
        { do: "Which query?", tells: "A long report from 8:15 to 9:00. Someone had told the replica to wait forever for reports, because they used to be cancelled. [[pg_repl]]" }
      ],
      fix: "Give the report its own replica, and set the dashboard's replica back to a short wait. Alert on the amount of log that waits to be applied.",
      tell: "A long morning report makes this copy stop and wait, so the dashboard falls behind. I'd run them on separate copies.",
      s: "pg_hot pg_repl" },
    { id: "s-brokenreplica", group: "copies", imp: "less", title: "The MySQL replica stopped, and nobody noticed",
      says: "Our MySQL replica has yesterday's numbers. Restarting it didn't help.",
      steps: [
        { do: "Read the status", cmd: "SHOW REPLICA STATUS\\G", tells: "`Replica_IO_Running: Yes`, `Replica_SQL_Running: No`. It still receives changes, but it stopped applying them. [[my_rep]]" },
        { do: "Read `Last_SQL_Error`", tells: "`Duplicate entry '88121' for key 'orders.PRIMARY'`. The row is already there, so someone probably wrote to the replica." },
        { do: "Compare that row on both sides", tells: "If it's the same row, removing it on the replica lets the change through. If you find many differences, don't repair them one by one." },
        { do: "After the repair, compare the data", tells: "\"It runs again\" doesn't mean that it's right. Compare row counts and a sum per table. Percona's `pt-table-checksum` does that for every table, in small pieces. [[pt_sum]]" }
      ],
      fix: "If you can't be sure that both sides match, build the replica again from the primary. Then set `super_read_only` on it, and alert when one of the two threads stops.",
      tell: "Someone wrote directly to the copy, so it couldn't apply the next change and stopped. I'd rather build it again than skip errors, because otherwise you can't trust its numbers.",
      s: "my_rep" },
    { id: "s-failover", group: "copies", imp: "more", title: "The database is back, the app isn't",
      says: "AWS says the database is healthy, but our site has been down for 15 minutes.",
      steps: [
        { do: "Read the RDS events", tells: "A failover started at 14:02 and finished at 14:03. [[rds_fail]]" },
        { do: "Connect from an app server and write a row", cmd: "psql \"host=HOST dbname=DB user=USER\"", tells: "It works, with the same name. So the database, its address and the way there are fine." },
        { do: "Read the app's log", tells: "Once \"server closed the connection\", then \"connection already closed\" for every request. It opened one connection at the start and never tried again." }
      ],
      fix: "Restart the app servers one by one, so each one connects again. Then use a pool that tests connections before use, and practice a failover in a test system.",
      tell: "The database was back within a minute. The app kept using its old, dead connection. The restart fixes it for now. With a small change, it will recover by itself next time.",
      s: "rds_fail sa_pool" },
    { id: "s-corrupt", group: "copies", imp: "less", title: "\"Invalid page\" in one table",
      says: "One report fails with \"invalid page in block 0\". Everything else works. Should we run a repair?",
      first: "Please don't repair or delete anything yet. Do you have a replica, and when was the last good backup?",
      steps: [
        { do: "Protect what you have", tells: "Take a snapshot or a copy of the files, before anything else." },
        { do: "How big is the damage?", cmd: "pg_amcheck -d DB", tells: "It reads the tables and indexes, and names the damaged ones. The database needs the `amcheck` extension. [[pg_amcheck]]" },
        { do: "Is it only an index?", cmd: "reindex index concurrently NAME;", tells: "An index can be built again from the table. A table can't." },
        { do: "Look for a clean copy", tells: "After the first copy, a replica gets the changes and not the files, so it often has a good page. It did in my own test. Otherwise use the last clean backup." }
      ],
      fix: "Copy the table from the replica or the restored backup. Then find out why: check the disk, the memory and the system log, and move the database if the hardware is in doubt.",
      tell: "One block of one table is damaged on the disk. The other tables are readable, and your replica has a clean copy of this one. We'll bring it back from there. Please don't run a repair, because it can throw rows away.",
      s: "pg_amcheck pg_sum pg_reindex" },

    // ------------------------------------------------------------ moves and upgrades
    { id: "s-dmsbehind", group: "change", imp: "more", title: "The move never catches up",
      says: "Our DMS task copied everything two days ago, but it's still four hours behind. The switch is planned for tonight.",
      first: "Is the delay growing, steady or shrinking? How many changes per hour does the old database have?",
      steps: [
        { do: "Compare the two delays in CloudWatch", tells: "`CDCLatencySource` is 5 seconds, `CDCLatencyTarget` is 4 hours. Reading is fine. Writing into the new database is slow. [[kc_dms dms_lat]]" },
        { do: "Look at the new database", tells: "Updates on the largest table read the whole table. Its keys were dropped to make the first copy faster, and nobody created them again. [[dms_tr dms_best]]" },
        { do: "Other usual reasons", tells: "Triggers and foreign keys on the target, Multi-AZ and backups turned on too early, or a target that is too small. [[dms_best]]" },
        { do: "If both delays are high", tells: "Then look at the old database and the DMS instance: a huge open transaction, a full disk, or a slow network. [[kc_dms]]" }
      ],
      fix: "Create the missing keys and indexes, and watch how fast the delay falls. If it won't reach zero before tonight, choose a later date for the switch. A calm new date is better than missing orders.",
      tell: "The copy reads fast enough but writes slowly, because the new database is missing some keys. I'm adding them now. At 6 PM I'll tell you if tonight is still safe. If not, I'd recommend another date.",
      s: "kc_dms dms_lat dms_best" },
    { id: "s-lob", group: "change", imp: "less", title: "Long documents are cut after the move",
      says: "After the move, some product descriptions end in the middle of a sentence. There was no error.",
      steps: [
        { do: "Compare the lengths on both sides", cmd: "select id, octet_length(description) from products order by 2 desc limit 20;", tells: "On the new side, nothing is longer than 32 KB. That's a setting, not damage." },
        { do: "Read the settings of the DMS task", tells: "Limited LOB mode with a maximum of 32 KB, which is the default. Longer values are cut. [[dms_best]]" },
        { do: "Find the longest value on the old side", tells: "Set the limit above it, or use the mode for values of any size, which is slower. [[dms_best]]" }
      ],
      fix: "Load these tables again with the right limit. Then compare the sum of `char_length` on both sides, not only the number of rows. Turn on data validation next time. [[dms_valid]]",
      tell: "The tool cut texts longer than 32 KB. The complete ones are still in the old database, so nothing is lost. I'll copy these two tables again and compare the lengths.",
      s: "dms_best dms_valid" },
    { id: "s-upgradeslow", group: "change", imp: "more", title: "Slow since the upgrade",
      says: "We upgraded our database last night. Everything works, but it's painfully slow.",
      first: "All queries or some? From which version to which? Is the old one, or a snapshot, still there?",
      steps: [
        { do: "Were the statistics refreshed?", cmd: "select count(*) from pg_stat_user_tables where last_analyze is null and last_autoanalyze is null;", tells: "Nobody has refreshed these tables since the upgrade. Up to version 17, the planner then has no statistics for them. From 18 on, most are copied, but `ANALYZE` is still recommended. [[rds_major pg_pgupg]]" },
        { do: "Refresh them all", cmd: "ANALYZE;", tells: "Usually the biggest step. It doesn't block reads and writes." },
        { do: "Still slow? Compare the settings", tells: "A new version can come with a default parameter group, so your memory settings are gone." },
        { do: "Compare the plans of the top three queries", tells: "With a copy of the old version, you see the exact step that changed. [[pg_explain]]" }
      ],
      fix: "Put `ANALYZE` and \"check the parameter group\" on the upgrade list. Next time, rehearse with a copy, and measure the ten most important queries.",
      tell: "After an upgrade, the database first has to learn your data again. I've started that, and it takes about ten minutes. If one query is still slow after that, I'll look at it on its own.",
      s: "rds_major pg_stats" },

    // ------------------------------------------------------------ disk, memory, server output
    { id: "s-disk", group: "server", imp: "more", title: "200 GB of data on a full 1 TB disk",
      says: "Our database went down overnight. It says that the disk is full, but we only have 200 GB of data.",
      steps: [
        { do: "Make it write again", tells: "Add storage. On RDS, making it smaller later means moving to a new copy, so don't add ten times more than you need. [[rds_store rds_bgnew]]" },
        { do: "Who keeps the change log?", cmd: "select slot_name, active, pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) from pg_replication_slots;", tells: "`cdc_trial`, inactive, 760 GB. [[pg_slots]]" },
        { do: "Ask who used it", tells: "Nine days ago, the team tried a tool that copies changes into a warehouse. It was turned off, but its slot stayed." },
        { do: "Remove it, after they agree", cmd: "select pg_drop_replication_slot('cdc_trial');", tells: "The log shrinks after the next checkpoint. [[pg_repl]]" }
      ],
      fix: "Set a limit with `max_slot_wal_keep_size`, alert on inactive slots, and never delete files in `pg_wal` by hand. [[pg_repl]]",
      tell: "Your data is fine. A tool you stopped using was still registered as a reader, so the database saved every change for it. We've removed it, and now we'll get a warning long before the disk is full.",
      s: "pg_slots pg_repl rds_store" },
    { id: "s-tempdb", group: "server", imp: "less", title: "SQL Server: tempdb is full",
      says: "Queries fail with \"could not allocate space\", and the message names tempdb. Can we just restart?",
      steps: [
        { do: "Who uses it?", cmd: "SELECT session_id, SUM(internal_objects_alloc_page_count)*8/1024 AS internal_mb, SUM(user_objects_alloc_page_count)*8/1024 AS user_mb FROM sys.dm_db_task_space_usage GROUP BY session_id ORDER BY 2 DESC;", tells: "Internal is space for sorts and joins, user is for temporary tables. A page has 8 KB, so this shows megabytes. One session usually stands out. This shows only what runs right now. For statements that have ended, look at `sys.dm_db_session_space_usage`. [[ms_tempdb ms_space]]" },
        { do: "What does it run?", tells: "A new report that sorts a very large table without an index, or a job that fills a temporary table." },
        { do: "Or is it row versions?", tells: "A very old open transaction can keep old row versions in tempdb. Then find that transaction. [[ms_tempdb]]" }
      ],
      fix: "End that one session. Then fix its query, or run it at another time. A restart does empty tempdb, but it stops everyone, and the same query fills it again. [[ms_tempdb]]",
      tell: "One report used all of the shared work space. I've stopped that report, and everything else works again. Let's give it a better index before it runs next time.",
      s: "ms_tempdb" },
    { id: "s-log9002", group: "server", imp: "less", title: "SQL Server: the transaction log is full (9002)",
      says: "Nobody can write. The error is 9002, \"the transaction log for database shop is full\". We take a full backup every night.",
      steps: [
        { do: "Ask the database what it's waiting for", cmd: "SELECT name, recovery_model_desc, log_reuse_wait_desc FROM sys.databases;", tells: "`FULL` and `LOG_BACKUP`. It keeps the log until somebody backs it up. [[ms_full]]" },
        { do: "Do they take log backups?", tells: "Only full ones. In the full recovery model, a full backup doesn't free the log. [[ms_rec]]" },
        { do: "If it says `ACTIVE_TRANSACTION`", tells: "Then one long transaction holds the log. Find it, and ask its owner. [[ms_full]]" }
      ],
      fix: "Take a log backup now, then every 15 minutes or so. If they really don't need to go back to a moment in time, the simple model is enough. That's their decision, so explain it first. [[ms_rec]]",
      tell: "Your nightly backup is fine, but the log needs its own backup, and it never had one. I've taken one, and you can write again. If it runs every 15 minutes, you also lose less in the worst case.",
      s: "ms_full ms_rec" },
    { id: "s-oom", group: "server", imp: "less", title: "The database restarts every few nights",
      says: "PostgreSQL restarts by itself at about two in the morning. The log says: terminated by signal 9.",
      steps: [
        { do: "Did Linux kill it?", cmd: "journalctl -k --since \"7 days ago\" | grep -i 'killed process'", tells: "`Out of memory: Killed process 8123 (postgres)`. So yes. [[pg_kernel]]" },
        { do: "What runs at two?", tells: "A big report with eight parallel jobs, and the backup." },
        { do: "Do the sum", cmd: "show work_mem;", tells: "Someone set it to 1 GB for everyone. It counts for each sort in each session, so eight jobs can use far more than eight times that. [[pg_mem]]" }
      ],
      fix: "Put the setting back to a small value, and give only the report's user more. Move the backup to another time.",
      tell: "The server ran out of memory at night, and Linux stopped the biggest program, which was the database. No data was lost. I've lowered one setting and moved the backup, and I'll watch it for a week.",
      s: "pg_kernel pg_mem" },

    // ------------------------------------------------------------ wrong or missing data
    { id: "s-revenue", group: "data", imp: "more", title: "The revenue report is too high",
      says: "Since we added payment details to the report, revenue is 40% too high.",
      first: "Which number do you trust, and where does it come from?",
      steps: [
        { do: "Take one order that you can check by hand", tells: "An order of 50 that was paid in two parts shows up as 100." },
        { do: "Count the rows before and after the join", cmd: "select count(*) from orders; select count(*) from orders o join payments p on p.order_id = o.id;", tells: "The second number is higher. The join repeats an order for each of its payments." },
        { do: "Say why the sum is wrong", tells: "The report adds up the order's amount once per payment." }
      ],
      fix: "Add up the payments for each order first, then join that one row. If you only need to know that a payment exists, use `exists`. Then compare the total with the trusted number. [[pg_join pg_agg]]",
      tell: "Orders that were paid in several parts are counted several times. The orders themselves are right. I've changed the report so that each order counts once, and it now matches your accounting.",
      s: "pg_join pg_agg" },
    { id: "s-credits", group: "data", imp: "less", title: "Free credits",
      says: "Some users of our app never seem to run out of credits. Support can't repeat it.",
      steps: [
        { do: "Pick one user and add it up", tells: "The log says 80 credits used. The balance dropped by only 50." },
        { do: "Look at the times", tells: "The two uses, 30 and 50, are a few milliseconds apart." },
        { do: "Read the code", tells: "It reads the balance, subtracts in the app, and writes the result. Both read 100. One wrote 70, the other wrote 50 over it. [[pg_iso]]" }
      ],
      fix: "One statement does it all: `update wallet set credits = credits - 50 where id = 1 and credits >= 50`. If no row changes, refuse. Then compare all balances with the log, and let the customer decide what to do about the difference.",
      tell: "Two requests at the same moment both saw the old balance, and the second one overwrote the first. We'll let the database do the subtraction, so no charge gets lost.",
      s: "pg_iso" },
    { id: "s-snowdup", group: "data", imp: "less", title: "Duplicates in a table with a primary key",
      says: "Our Snowflake table has a primary key, but we found the same order twice. Is that a bug?",
      steps: [
        { do: "Know the rule", tells: "On standard tables, Snowflake records a primary key but doesn't enforce it. So this can happen. [[sf_cons]]" },
        { do: "Find the second load", tells: "In the query history, the same file was loaded at 02:00 and, after a timeout, at 02:40 with `FORCE = TRUE`. Without that, Snowflake skips a file that it has already loaded. [[sf_copy]]" },
        { do: "Remove the copies", cmd: "row_number() over (partition by order_id order by loaded_at desc)", tells: "Keep number 1 for each order. Check the list before you delete." }
      ],
      fix: "Change the load to a `MERGE`, so a second run updates rows instead of adding them. Add a daily check for duplicates.",
      tell: "It isn't a bug. Snowflake doesn't refuse duplicates here, and the same file was loaded twice after a timeout. I'll clean them up, and change the load so that a second run does no harm.",
      s: "sf_cons" },
    { id: "s-throttle", group: "data", imp: "less", title: "DynamoDB refuses writes, with capacity to spare",
      says: "DynamoDB rejects our writes. The table is on demand, so it should grow. We only send 3,000 small writes a second.",
      steps: [
        { do: "Read the reason in the error", tells: "`TableWriteKeyRangeThroughputExceeded`. One partition is over its limit, not the table. [[dd_throttle]]" },
        { do: "What is the key?", tells: "Today's date. So all writes of the day go to one place. One partition takes about 1,000 per second. [[dd_part]]" },
        { do: "Would more capacity help?", tells: "No. On-demand mode doesn't change this limit. [[dd_hot]]" }
      ],
      fix: "Spread the writes: add a number from 0 to 9 to the date. Each key then gets about 300 per second. Reading a full day takes ten queries after that, so agree on it first. [[dd_hot]]",
      tell: "The table has plenty of room. All of today's writes carry the same key, so they all go to one place. We need to spread them out.",
      s: "dd_throttle dd_hot" }
  ];
})();
