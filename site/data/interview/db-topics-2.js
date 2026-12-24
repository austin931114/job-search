// Databases interview guide, part 4: locks and transactions, connections, and copies, failover and recovery.
(function () {
  var G = window.INTERVIEW.db;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ locks and transactions
    { id: "blocking", group: "locks", imp: "more", title: "Blocking: one session holds up the others",
      terms: ["db-lock", "transaction", "idle-in-transaction", "head-blocker", "statement-timeout", "ddl"],
      why: "More important: a slow session is either working or waiting, and a lock is a main thing it waits for. [[r22]] The tag is partly judgment: one of 116 candidate reports names locks (Microsoft, 2015), none of the 25 database-company roles does, and one AWS support posting names deadlocks. GitLab's support workflow lists lock contention and blocked queries. [[h_gitlabdb]]",
      what: "Two transactions that change the same row can't do it at the same time. The second waits until the first one ends. [[pg_lock]]",
      short: "Low CPU with hanging saves usually means they're waiting, most likely for a lock: someone changed a row that everybody needs, or is building an index, and hasn't finished. I list the sessions with the ones that block them, and follow the chain to the one that waits for nobody, often `idle in transaction`. Ending it undoes its work, so I check whose it is and ask before I end that one session.",
      points: ["Hanging queries with low CPU usually means they're waiting, and a lock is the first suspect.", "List the sessions with the ones that block them, and follow the chain to the one that waits for nobody.", "That session is often `idle in transaction`, for example from a script or somebody's laptop.", "Before you end it, check whose it is and what it changed, because ending it undoes that work.", "Afterwards, set a timeout for idle transactions, and a lock timeout for schema changes."],
      ex: { label: "Real output: one sleeping report stops a whole site",
        code: " app         | state               | blocked_by   | query\n report_job  | idle in transaction | {}           | select count(*) from orders\n migration   | active              | {report_job} | alter table orders add column ...\n web_request | active              | {migration}  | select status from orders ...",
        note: "I put names where the process numbers were. The report is the head of the chain. The web request only reads one row, but it queues behind the `ALTER TABLE`." },
      breaks: [
        "A script changed some rows and never committed. It shows as `idle in transaction`.",
        "A schema change waits behind a long query. Every new query on that table then waits behind the schema change. [[pg_alter pg_info]]",
        "In PostgreSQL, a plain `CREATE INDEX` stops all writes to the table, but no reads. In MySQL (InnoDB), reads and writes go on while a normal index is built. [[pg_create my_ddl]]"
      ],
      cmds: [
        { c: "select pid, state, pg_blocking_pids(pid), query from pg_stat_activity;", m: "Follow the numbers to the session with an empty list. That's the head. [[pg_info]]" },
        { c: "select pg_terminate_backend(PID);", m: "Ends that session and undoes its open work. A cancel isn't enough here, because no statement is running. [[pg_admin]]" },
        { c: "SELECT * FROM sys.innodb_lock_waits\\G", m: "The same for row locks in MySQL. A row wait gives up after 50 seconds, with error 1205. A waiting `ALTER TABLE` shows in `sys.schema_table_lock_waits`. [[my_waits my_param my_tlw]]" }
      ],
      q: "Saving hangs for everyone, but reading works, and CPU is low. What is it, and what do you do?",
      a: "Low CPU with hanging queries usually means that they're waiting, and the first thing I'd suspect is a lock. Someone changed a row that everybody needs, or is building an index, and hasn't finished. I list the sessions with the ones that block them, and follow the chain to the session that isn't waiting for anyone. Often it's idle in a transaction, for example from a script or somebody's laptop. I don't kill it blindly. I check whose it is, how long it has been idle, and what it changed, because ending it undoes that work. If I can't reach the owner and the site is down, I ask whoever leads the incident, then end that one session. The waiting ones continue by themselves. Afterwards I'd set a timeout for idle transactions. And schema changes should get a lock timeout, so they give up after two seconds instead of making everyone queue behind them.",
      basis: "know", s: "pg_lock pg_info pg_admin pg_client" },

    { id: "deadlock", group: "locks", imp: "less", title: "Deadlocks",
      why: "Less important: deadlocks are the first support topic on GitLab's PostgreSQL page, and one AWS support posting, for analytics, lists them among the database basics it prefers. None of the 25 support roles at database companies behind this guide names them. [[r22]]",
      what: "Two transactions each hold something that the other one needs. Neither can move, so the database cancels one. [[pg_lock]]",
      short: "Two transactions each held a row that the other one needed, so the database cancelled one and let the other go on. It's an error for one user, not a frozen database. Right away, the app should catch this error and run the whole transaction again, not just the last statement. For good, I'd make every piece of code lock rows in the same order, for example sorted by ID.",
      points: ["Two transactions each hold a row that the other one needs, so neither can finish.", "The database cancels one and lets the other go on, so it's an error for one user, not a frozen database.", "Right away, the app catches the error and runs the whole transaction again.", "For good, every piece of code locks rows in the same order, for example sorted by ID.", "If there are many, take the two statements from the log and find where the order differs."],
      table: { head: ["", "Lock wait", "Deadlock"],
        rows: [
          ["What happens", "One waits for the other", "Each waits for the other"],
          ["How it ends", "The holder finishes, or a timeout fires", "The database cancels one side"],
          ["MySQL error", "1205", "1213"],
          ["What is undone in MySQL", "Only the last statement [[my_err]]", "The whole transaction [[my_err]]"],
          ["First fix", "Find the session that holds the lock", "Retry, then lock rows in one order"]
        ] },
      checks: [
        "PostgreSQL's server log names both statements. In MySQL, `SHOW ENGINE INNODB STATUS` shows only the latest deadlock. [[my_dead]]",
        "Compare the order in which the two pieces of code touch the rows."
      ],
      breaks: [
        "Retrying only the last statement. The database cancelled the whole transaction, so the app has to run all of it again. [[pg_retry my_err]]",
        "Treating every waiting session as a deadlock. In a lock wait, one waits for the other, and it ends when the holder finishes or a timeout fires.",
        "Hunting every single one. A few a day in a busy system are normal, as long as the app retries."
      ],
      q: "The app sometimes shows \"deadlock detected\". What does that mean, and how do you fix it?",
      a: "Two transactions each held a row that the other one needed. For example, one worker updated user 1 and then wanted user 2, and the other did it the other way round. Neither could finish, so the database noticed, cancelled one, and let the other one go on. So it's an error for one user, not a frozen database. There are two fixes. Right away, the app should catch this error and run the whole transaction again, not just the last statement. Then I'd make every piece of code lock rows in the same order, for example sorted by ID. Short transactions help too. A few deadlocks a day in a busy system are normal, as long as the app retries. If there are many, I take the two statements from the log and look for the place where the order differs.",
      basis: "know", s: "pg_lock pg_retry my_dead" },

    { id: "isolation", group: "locks", imp: "less", title: "Isolation levels, and updates that disappear",
      why: "Less important: 2 of the 116 candidate reports behind this guide name isolation levels, one of them for AWS's database role in Herndon in January 2025. [[r22]] It's still worth knowing, because \"the numbers are wrong, but nothing failed\" is a real kind of support case.",
      what: "The level decides what one transaction can see of others that run at the same time. A candidate for AWS's database role in Herndon reports a question about it from January 2025. [[r22]]",
      short: "It should show 20, so one purchase got lost: both requests read 100, one wrote 70, and the other wrote 50 over it. Nothing failed, so there's no error in any log; it's called a lost update. The simplest fix lets the database do the math in one statement, balance minus 50 where the balance is at least 50. If the code has to think in between, I'd lock the row with `select ... for update`.",
      points: ["It should show 20, so one purchase got lost.", "Both requests read 100, and the second write went over the first one.", "It's called a lost update, and at the default level a transaction alone doesn't prevent it.", "Let the database do the math in one statement, and only if the balance is high enough.", "Otherwise lock the row while reading it, or use a stricter level and retry when the database refuses."],
      table: { head: ["Level", "What you see", "Watch out for"],
        rows: [
          ["Read Committed (default in PostgreSQL, SQL Server and Oracle)", "PostgreSQL and Oracle: what was committed when the statement started. SQL Server: by default, a reader waits for a writer. [[pg_iso ora_iso ms_iso]]", "Two queries in one transaction can disagree"],
          ["Repeatable Read (default in MySQL)", "The whole transaction works with one picture of the data. [[my_iso]]", "PostgreSQL fails with 40001 if someone changed your row. MySQL updates the newest version instead [[pg_iso my_read]]"],
          ["Serializable", "As if transactions ran one after another. [[pg_iso]]", "The app must be ready to retry"]
        ] },
      checks: [
        "\"The numbers are wrong, but nothing failed\" is the typical complaint.",
        "Look for code that reads a value, calculates in the app, and writes the result back."
      ],
      breaks: [
        "Saying \"it was in a transaction, so it can't happen\". At the default level, a transaction alone doesn't prevent a lost update.",
        "Searching the logs for an error. Nothing failed, so compare the balances with the list of purchases instead.",
        "Switching to a stricter level without a retry. The database then refuses some transactions, and the app has to run them again. [[pg_iso]]"
      ],
      q: "Two purchases, for 30 and 50, hit a balance of 100 at the same moment. Now it shows 50. What happened?",
      a: "It should show 20, so one purchase got lost. Both requests read 100. One calculated 70 and wrote it. The other one calculated 50 and wrote that over it. Nothing failed, so there's no error in any log. It's called a lost update, and at the default level a transaction alone doesn't prevent it. The simplest fix is to let the database do the math in one statement: set balance to balance minus 50, where the balance is at least 50. If it changes no row, there wasn't enough money. If the code has to think in between, I'd lock the row while reading it, with select for update. A stricter isolation level also works, but then the app has to retry when the database refuses. Afterwards I'd look for other places with the same read, calculate and write pattern, and compare the balances with the list of purchases.",
      basis: "know", s: "pg_iso my_iso" },

    { id: "vacuum", group: "locks", imp: "less", title: "Vacuum, bloat and transactions that never end",
      why: "Less important: 3 of the 116 candidate reports behind this guide name vacuum, one of them for AWS's database role in January 2025. Give it more time for a job at a PostgreSQL company: Supabase's database support posting names autovacuum, table bloat and long-running transactions. [[r22]]",
      what: "PostgreSQL keeps the old version of a changed row until nobody can need it. Vacuum cleans up afterwards. One forgotten transaction can stop that. [[pg_vac]]",
      short: "When PostgreSQL updates a row, it keeps the old version, because another transaction may still need it, and vacuum later marks the old versions as free space. If it can't keep up, dead rows pile up: tables and indexes grow, every query reads more pages, and the whole system gets slower. The usual reason is one old transaction that's still open, so I look for that before I look at the settings.",
      points: ["An update writes a new version of the row and keeps the old one, because another transaction may still need it.", "Vacuum later marks the old versions as free space, and normally runs by itself in the background.", "If it can't keep up, tables and indexes grow and every query reads more pages, which is called bloat.", "Look first for one old transaction that is still open, because nothing newer may be cleaned.", "Contact its owner, end that session, set a limit for idle transactions, and don't switch autovacuum off."],
      ex: { label: "Real output: vacuum isn't allowed to clean",
        code: "tuples: 0 removed, 400000 remain,\n        300000 are dead but not yet removable",
        note: "A session had been open since before the updates. The table grew from 14 MB to 54 MB with the same number of live rows." },
      breaks: [
        "A notebook or a script leaves a transaction open over the weekend.",
        "An unused replication slot, or a prepared transaction that nobody finished. [[pg_vac]]",
        "A huge table: by default, dead rows start a cleanup only when they reach about 20% of the table. From version 18, 100 million dead rows are enough. [[pg_autovac]]"
      ],
      cmds: [
        { c: "select pid, state, now() - xact_start as open_for, backend_xid, backend_xmin, query from pg_stat_activity where xact_start is not null order by xact_start;", m: "The oldest open transactions. One with a number in `backend_xid` or `backend_xmin` can hold cleanup back. [[pg_act]]" },
        { c: "select relname, n_live_tup, n_dead_tup, last_autovacuum from pg_stat_user_tables order by n_dead_tup desc;", m: "Which tables are waiting to be cleaned. [[pg_act]]" }
      ],
      q: "What does vacuum do in PostgreSQL, and what happens when it can't keep up?",
      a: "When PostgreSQL updates a row, it writes a new version and keeps the old one, because another transaction may still need it. Vacuum later marks those old versions as free space. It normally runs by itself in the background. If it can't keep up, dead rows pile up. The tables and indexes get bigger, every query reads more pages, and the whole system gets slower, although the real data hasn't grown. That's bloat. The usual reason isn't vacuum itself. It's one old transaction that is still open, so nothing newer may be cleaned. So I look for the oldest transaction first, and only then at the settings. I'd contact the owner, end that session, and let vacuum catch up. The file usually stays the same size, but the space is used again. Then I'd set a limit for idle transactions. And I wouldn't switch autovacuum off to save CPU, because it gets much worse later.",
      basis: "know", s: "pg_vac pg_autovac" },

    // ------------------------------------------------------------ connections
    { id: "cantconnect", group: "connect", imp: "more", title: "The app can't connect",
      terms: ["name-resolution-error", "connection-timed-out", "connection-refused", "security-group", "database-port", "loopback-address"],
      why: "More important: 8 of the 25 support roles at database companies behind this guide name connections, pools or proxies, and 51 of the 116 candidate reports name networking. In 2024 an AWS support candidate got a case about an app that can't reach its database. [[r22]]",
      what: "The error tells you how far the connection got. For the path inside AWS, see also \"RDS: when the app can't connect\" in the Web and mobile guide. [[kc_conn pg_start]]",
      short: "I read the error first, because it says how far the connection got. A name that can't be found is DNS or a typo; a timeout means nothing answered, so I check the security group, the route and the address; refused means nothing listens on that port. A password or permission error is good news, because the network works. I test from the app's own server, and ask what changed.",
      points: ["Read the error first, because it tells you how far the connection got.", "A timeout means that nothing answered, so check the security group, the route and the address.", "Refused means that you reached a machine but nothing listens on that port, so check that the database is running and listening there.", "A password or permission error is good news, because the network works and the database answered.", "Test from the same server as the app, and ask what changed, such as a new subnet or a new password."],
      table: { head: ["What you see", "How far it got", "Check"],
        rows: [
          ["`could not translate host name`", "Not even the name", "Spelling, DNS, private DNS"],
          ["`Connection timed out`", "No answer at all", "Security group, network ACL, route, a wrong or old address [[kc_conn]]"],
          ["`Connection refused`", "It reached a machine, but nothing listens there", "Is the database running, on this port, and listening on this address? [[pg_start]]"],
          ["`no pg_hba.conf entry`", "The database answered", "Its access rules: address, user, database, encrypted or not [[pg_hba]]"],
          ["`password authentication failed`", "The database answered", "User, password, old secret [[pg_auth]]"],
          ["`remaining connection slots are reserved`", "The database answered", "It's full. See the topic Too many connections [[pg_conn]]"]
        ] },
      checks: [
        "Test from the machine that has the problem. `nc -zv HOST 5432` for the port, then `psql` for the login.",
        "On RDS, a new subnet or a new security group on the app's side is the classic reason. The database's group must allow the app's group. [[kc_conn]]",
        "AWS has a runbook that checks this path for you: `AWSSupport-TroubleshootConnectivityToRDS`. [[kc_conn]]"
      ],
      breaks: [
        "Testing from your own laptop. The rules can be different for the app's server, so test from the machine that has the problem.",
        "Starting with the network when the error says refused. A machine answered, so check first that the database is running, on that port, and not listening only on localhost. [[pg_start]]",
        "Changing the network after a password error. The database answered, so look at the user, the password and an old secret. [[pg_auth]]"
      ],
      q: "An app can't connect to its database. How do you find out why?",
      a: "I read the error first, because it tells me how far the connection got. If the name can't be found, it's DNS or a typo. If it times out, nothing answered, so I look at the network: the security group, the route, and whether the address is right. If it's refused, I reached a machine, but nothing listens on that port. Then I check that the database is running, on that port, and not only listening on localhost. If I get a password or permission error, that's good news, because the network works and the database answered. I test from the same server as the app, not from my laptop, because the rules can be different. Then I ask what changed: a new subnet, a new password, a failover, or a certificate. When it works, I check it from the app itself, and I tell the customer which layer it was.",
      basis: "know", s: "kc_conn pg_start pg_auth" },

    { id: "login", group: "connect", imp: "less", title: "Login, permission and encryption errors",
      why: "Less important: 5 of the 116 candidate reports behind this guide name connection problems. [[r22]] A Supabase support phone screen in August 2025 asked about row level security, which the follow-ups on this topic cover.",
      what: "The network is fine, and the database says no. The client often gets a short message on purpose. The server's log says more. [[pg_auth ms_18456]]",
      short: "I'd read the server's log, because the client's message is short on purpose. In PostgreSQL, a user that doesn't exist looks the same as a wrong password, and only the log tells them apart. Then I compare the server, the database and the address the app comes from, and check encryption, because newer RDS versions refuse connections without it. I also test from the app's own server, in case one still has the old password.",
      points: ["Read the server's log, because the client's message is short on purpose.", "In PostgreSQL, a user that doesn't exist and a wrong password look the same, and only the log tells them apart.", "Check that it's the right server and database, and which address the app comes from, because in PostgreSQL the first matching rule wins.", "Check encryption, because newer RDS versions refuse connections without it.", "Test from the app's own server, because one of several may still have the old password."],
      ex: { label: "Real output: the same error for two different problems",
        code: "client:  FATAL: password authentication failed for user \"app\"\nclient:  FATAL: password authentication failed for user \"nobody\"\n\nserver:  DETAIL: Role \"nobody\" does not exist.",
        note: "The client can't tell a wrong password from a user that doesn't exist. The server's log can." },
      breaks: [
        "The password was changed, but one of the app's servers still has the old one.",
        "`pg_hba.conf` is read from the top, and the first line that matches decides. A later line never gets a chance. After a change, the settings must be reloaded. [[pg_hba]]",
        "RDS for PostgreSQL refuses unencrypted connections by default from version 15. An old client can fail right after an upgrade. [[rds_ssl]]",
        "In MySQL an account is a user plus the place it connects from. `app@10.0.1.5` and `app@10.0.2.5` are two accounts. [[my_access]]",
        "In PostgreSQL, the user may read the old tables but not the new one, because `GRANT ... ON ALL TABLES` covers only the tables that exist at that moment."
      ],
      cmds: [
        { c: "psql \"host=HOST dbname=DB user=USER sslmode=require\"", m: "The same login, with encryption. [[pg_ssl]]" },
        { c: "\\dp orders", m: "Who may do what with this table. [[pg_priv]]" }
      ],
      q: "The password is right, the customer has checked it twice, and the login still fails. What next?",
      a: "I'd look at the server's log, because the client's message is short on purpose. In PostgreSQL, a user that doesn't exist and a wrong password look the same from outside, but the log tells them apart. SQL Server does the same with error 18456: the log has a state number that gives the real reason. Then I compare the details of the connection. Is it the right server and the right database? Which address does the app come from? In PostgreSQL, a rule file decides by address, user and database, and the first match wins. In MySQL, the same user name from another host is a different account. I'd also check encryption, because newer RDS versions refuse connections without it. And I'd test the login from the app's own server, because maybe only one of three servers still has the old password.",
      basis: "know", s: "pg_auth ms_18456 pg_hba my_access rds_ssl" },

    { id: "pool", group: "connect", imp: "more", title: "Too many connections",
      terms: ["max-connections", "connection-pooling", "rds-proxy", "idle-in-transaction", "static-parameter"],
      why: "More important: 8 of the 25 support roles at database companies behind this guide name connections, connection pools or proxies, [[r22]] and AWS's checklist for a slow PostgreSQL starts with the number of connections. [[rds_pgtri]] In a Microsoft support interview in 2022, connection pools were the only database topic.",
      what: "Two limits look alike: the app's own pool, and the server's maximum. Find out which one it is, then what the connections are doing. [[sa_err pg_conn]]",
      short: "I'd first ask what those connections are doing, and group the sessions by app and state. If most are idle, a pooler or RDS Proxy in front lets many clients share a few. Idle in a transaction means the code holds a connection while it does something slow, and active means a slow query or a lock. Two thousand would cost memory and a restart, and the same CPU cores would still do the work.",
      points: ["Look at the connections before you change the limit, and group them by app and by state.", "Mostly idle means too many visitors, so put a pooler or RDS Proxy in front.", "Idle in a transaction means the code borrows a connection and then does something slow, so the fix is in the code.", "Active means a slow query or a lock behind it.", "Two thousand costs memory and a restart, and the same CPU cores still do the work."],
      table: { head: ["Message", "Which limit", "First question"],
        rows: [
          ["`QueuePool limit of size 5 overflow 10 reached`", "The app's pool [[sa_err]]", "What does the code do while it holds a connection?"],
          ["`remaining connection slots are reserved`", "The server's [[pg_conn]]", "Which app has the most, and in what state?"],
          ["`Too many connections` (MySQL 1040)", "The server's. The default is 151 [[my_vars]]", "The same"]
        ] },
      checks: [
        "Many `idle`: too many app copies, or pools that are too big.",
        "Many `idle in transaction`: the code holds a connection while it does something else, such as calling an API.",
        "Many `active`: slow queries, or a lock.",
        "Do the sum: 10 containers x 4 workers x 15 connections = 600. PostgreSQL's limit is typically 100. [[pg_conn]]",
        "Many short clients, such as Lambda functions, need a proxy or a pooler between them and the database. [[rds_proxy]]",
        "In .NET, every different connection string gets its own pool. One login per customer means one pool per customer. [[ms_pool]]"
      ],
      breaks: [
        "Raising the limit to 2,000 straight away. Every PostgreSQL connection is its own process, so it costs memory and a restart, and the same CPU cores still do the work. [[pg_arch pg_conn]]",
        "Taking every \"too many connections\" message for the server's limit. `QueuePool limit` comes from the app's own pool, so look at what the code does with a connection. [[sa_err]]",
        "Forgetting to do the sum. 10 containers with 4 workers and 15 connections each are 600, and PostgreSQL's limit is typically 100. [[pg_conn]]"
      ],
      q: "The customer wants max_connections raised from 100 to 2,000. What do you say?",
      a: "I'd ask what those connections are for, and look at them before I change anything. I group the sessions by app and by state. If most are idle, the database isn't busy. It just has too many visitors, so a pooler or RDS Proxy in front lets many clients share a few connections. If they're idle in a transaction, the code borrows a connection and then does something slow, like calling another service. That's a fix in the code: read, give the connection back, make the call, and then connect again to save. If they're active, there's a slow query or a lock behind it. Two thousand would cost memory, because every PostgreSQL connection is its own process, and it needs a restart. It also wouldn't help, because the same CPU cores do the work. I can raise it a little to get them through today, which needs a restart too, and say clearly that it's not the fix.",
      basis: "know", s: "pg_conn pg_arch rds_proxy sa_err" },

    { id: "timeouts", group: "connect", imp: "less", title: "Timeouts: who gave up?",
      why: "Less important: one of the 25 support roles at database companies behind this guide names timeouts, and GitLab's support workflow lists repeated timeouts as a sign of a database problem. [[r22 h_gitlabdb]] Learn it anyway, because every slow system ends in a timeout.",
      what: "A timeout says who stopped waiting. It doesn't say why the work was slow.",
      short: "The round number tells me a timer stopped it; the work didn't break by itself. So I look for who has a limit of 60 seconds, often the web server or the load balancer. Then I check if the query still runs, because every new click starts another copy, and cancel the extra ones. I'd make the query faster or run the export in the background, and raise the timeout only to buy time.",
      points: ["The round number means that a timer stopped it; the work didn't break by itself.", "Find out who has a limit of 60 seconds, often the web server or the load balancer.", "Check if the query is still running in the database, and cancel the extra copies first.", "Make the query faster, or run the export in the background and send a link when it's ready.", "Raise the timeout only to buy time, and give the database a shorter limit than the web server."],
      table: { head: ["Message", "Whose timer", "Next step"],
        rows: [
          ["`statement timeout`", "PostgreSQL, one query [[pg_client]]", "Read the plan, and check for a lock"],
          ["`lock timeout`, or MySQL 1205", "Waiting for a lock [[pg_client my_param]]", "Find the session that holds it"],
          ["`QueuePool ... timed out`", "The app's pool, 30 seconds in SQLAlchemy [[sa_pool]]", "What do the connections do?"],
          ["`server has gone away`", "MySQL closed an idle connection, or a packet was too large [[my_gone]]", "Test connections before use"],
          ["504 in the browser", "The web server or load balancer", "Is the query still running?"]
        ] },
      checks: [
        "An error after exactly 30, 50 or 60 seconds points to a setting with that number.",
        "The user got an error, but the query may still run. Look for old copies of it.",
        "The timers should fit together: the database gives up first, then the app, then the load balancer."
      ],
      breaks: [
        "Raising the timeout as the fix. It only buys time, because the work is still slow.",
        "Thinking that the query stopped when the user got the error. It may still run in the database, and every new click starts another copy.",
        "Giving the web server the shortest timer. The database should give up first, then the app, then the load balancer."
      ],
      q: "An export always fails after exactly 60 seconds. What does that tell you?",
      a: "The round number tells me that a timer stopped it. The work didn't break by itself. So I look for who has a limit of 60 seconds. It's often the web server or the load balancer, and the browser then shows a 504. I'd check whether the database logged an error at the same time. If it didn't, the database never stopped anything, and the query may still be running. That's worth checking right away, because every new click starts another copy, and soon the whole site is slow. I'd cancel the extra copies first. Then I have two choices. Make the query faster, if the plan shows waste. Or run the export in the background, and send a link when it's ready. I'd raise the timeout only to buy time. And I'd set a statement limit in the database that is shorter than the web server's, so forgotten queries stop by themselves.",
      basis: "know", s: "pg_client" },

    { id: "bigresult", group: "connect", imp: "less", title: "It connects, but big results hang",
      why: "Less important: one Elastic support candidate (2025) reports a case like this, a port test that works while a transfer fails. [[r22]] Amazon Redshift's documentation describes the same problem. [[rs_hang]]",
      what: "Small packets get through and full-size ones don't. It looks like a slow query, but the database is only waiting to send the rows. An Elastic candidate reports a case like this, and Amazon Redshift's documentation describes it too. [[r22 rs_hang]]",
      short: "I'd suspect the network path, and packet size in particular. A small query fits in one small packet, but a big result fills whole packets, and the VPN has a lower limit. If a firewall blocks the message that asks for smaller packets, the big ones just disappear, and the client waits forever. I'd test with a long text that reads no table, then use `tracepath` to find the largest packet that gets through.",
      points: ["Suspect the network path, and packet size in particular.", "A small query fits in one small packet, but a big result fills whole packets, and the VPN has a lower limit.", "If a firewall blocks the message about the size, the big packets disappear and the client waits forever.", "Test with a long text that reads no table: if that hangs too, the tables and the plan are innocent.", "Find the largest packet with `tracepath`, then allow those messages through the firewall, or use smaller packets on the VPN."],
      breaks: [
        "Inside a VPC, packets can be 9,001 bytes. Over an internet gateway or a VPN, the limit is 1,500. [[ec2_mtu]]",
        "Database traffic normally marks its packets \"don't fragment\". A too large one is dropped, and the sender gets a message. If a firewall blocks that message, the sender never learns, and the transfer hangs. [[ec2_mtu]]",
        "Looks similar: a firewall or NAT gateway forgets quiet connections. A NAT gateway does that after 350 seconds, so a long, silent query loses its connection. [[vpc_nat]]"
      ],
      cmds: [
        { c: "tracepath HOST", m: "The largest packet that fits, step by step. [[m_trace]]" },
        { c: "psql ... -c \"select repeat('x', 100000)\"", m: "A big answer without any table. If `select 1` works and this hangs, it isn't your query." }
      ],
      q: "SELECT 1 works, but a bigger query hangs, and only over the VPN. What do you suspect?",
      a: "I'd suspect the network path, and packet size in particular. A small query fits in one small packet. A big result fills whole packets, and the VPN has a lower limit than the network behind it. Normally the network tells the sender to use smaller packets. If a firewall blocks that message, the big packets just disappear, and the client waits forever. I'd test it in two steps. First, a query that returns a long text without reading any table. If that hangs too, the tables and the plan are innocent. Then I check in the database what the session is doing. If it's waiting to send to the client, the query isn't the slow part. Next, I use tracepath, or pings of a fixed size, to find the largest packet that gets through. The fix is to allow those control messages through the firewall, or to use a smaller packet size on the VPN.",
      basis: "know", s: "ec2_mtu m_trace" },

    // ------------------------------------------------------------ copies, failover, recovery
    { id: "replica", group: "copies", imp: "more", title: "How replication works, and building a replica",
      terms: ["replication", "transaction-log", "replication-slot", "read-replica", "asynchronous-replication", "synchronous-replication"],
      why: "More important: in 6 of the 116 candidate reports behind this guide, the hands-on task was about replication, three of them at Redis. 9 of the 25 support roles at database companies name replication, high availability or failover. [[r22]]",
      what: "The primary writes a change log. A replica copies the log and replays it. Building one is a common hands-on task: some candidates for Redis and Percona report it. [[pg_standby r22]]",
      short: "I'd take a full copy, then follow the change log from that point on. In PostgreSQL that means a replication user that the access rules allow, `pg_basebackup` with the option that writes the replica's settings, and then starting the new server. On the primary, it should show up as streaming. The real test is to insert a row on the primary, read it on the replica, and see that a write on the replica fails.",
      points: ["Take a full copy, then follow the change log from that point on.", "On the primary, create a user for replication and allow it in the access rules.", "Run `pg_basebackup` with the option that writes the replica's settings, then start the new server.", "Check it: the primary lists it as streaming, a new row arrives, and a write on the replica fails.", "Watch the slot, because it keeps the change log for a replica that's gone, and that can fill the disk."],
      ex: { label: "A PostgreSQL replica in one command (I ran it on version 16)",
        code: "pg_basebackup -h PRIMARY -U repl -D /data/replica \\\n  -R -C -S replica1 -X stream -c fast\n\n-R    writes the connection settings, and marks it as a replica\n-C -S creates a slot, so the primary keeps the log it needs\n\nThen start it, and on the primary run:\nselect application_name, state from pg_stat_replication;\n walreceiver | streaming",
        note: "Writing to the replica then fails with `cannot execute INSERT in a read-only transaction`. That's a good last check. [[pg_base]]" },
      breaks: [
        "The replica was away too long, and the primary has already removed the log it needs. Then it needs a new copy. A slot prevents that, but it can fill the primary's disk. [[pg_standby pg_repl]]",
        "In MySQL, someone wrote to the replica. Later a change can't be applied, and replication stops with an error. [[my_rep]]",
        "Asynchronous copies can miss the last changes when the primary dies. Synchronous ones can't, but every commit waits for them. [[pg_standby]]"
      ],
      cmds: [
        { c: "select application_name, state, sync_state, replay_lag from pg_stat_replication;", m: "On the primary. No row means that no replica is connected. [[pg_act]]" },
        { c: "SHOW REPLICA STATUS\\G", m: "On a MySQL replica. `Replica_IO_Running` copies the log, `Replica_SQL_Running` applies it, and `Last_SQL_Error` says why it stopped. [[my_rep]]" }
      ],
      q: "How would you set up a replica, and how do you know that it works?",
      a: "The idea is the same in most databases: take a full copy, then follow the change log from that point on. In PostgreSQL I'd make sure that the primary listens on the network, create a user for replication, allow it in the access rules, and run pg_basebackup with the option that writes the replica's settings. Then I start the new server. To check it, I look at the primary, where the replica should be listed as streaming. Then I do a real test. I insert a row on the primary, read it on the replica, and try to write on the replica, which has to fail. After that I stop the replica for a while, write on the primary, and start it again, to see that it catches up. I know the steps, but I haven't run this in production. What I'd watch there is the slot, because it keeps the change log for a replica that's gone, and that can fill the disk.",
      basis: "know", s: "pg_standby pg_base pg_repl",
      own: "Build one on your laptop first. Then you can say: \"I've done it on a test setup.\" That is worth more than the theory." },

    { id: "lag", group: "copies", imp: "more", title: "Replication lag",
      terms: ["replica-lag", "asynchronous-replication", "transaction-log", "read-replica", "read-after-write-consistency"],
      why: "More important: 9 of the 25 support roles at database companies behind this guide name replication, high availability or failover, and 14 of the 116 candidate reports name replication. [[r22]] Yugabyte's posting for a support engineer (December 2026) names replication lag itself.",
      what: "Two steps can fall behind: receiving the log, and replaying it. The fix depends on which one. [[pg_act]]",
      short: "The change was saved on the primary, and the page was read from a replica that was a little behind. First I'd rule out a cache, because it looks the same, and then check which step is slow: the changes haven't arrived, or they've arrived but something on the replica, often a long report, is in the way. The quick fix is to read from the primary for a minute or two after a change.",
      points: ["The change was saved on the primary, and the page was read from a replica that was a little behind.", "Rule out a cache first, because it looks the same to the user.", "If the changes haven't arrived, look at the network and at big write jobs on the primary.", "If they've arrived but aren't applied, something on the replica is in the way, often a long report.", "Read from the primary for a minute or two after a change, then fix the cause: move the report, or split the write job."],
      table: { head: ["What is behind", "Usual reason", "What helps"],
        rows: [
          ["Not received yet", "A slow network, or a big burst of writes on the primary", "Split the big job into batches"],
          ["Received, not replayed", "A long query on the replica is in the way, or the replica is too small", "Move the report to its own replica"],
          ["Replay has stopped", "An error, such as a row that is already there", "Read the error before you restart anything"]
        ] },
      checks: [
        "PostgreSQL, on the primary: `pg_current_wal_lsn()` minus `sent_lsn` isn't sent yet, and `flush_lsn` minus `replay_lsn` isn't replayed yet. [[pg_standby]]",
        "On RDS, read `ReplicaLag`. On PostgreSQL with no writes at all, it can show up to 5 minutes when nothing is wrong. On MySQL, it is the same number as `Seconds_Behind_Source`. [[rds_pgrr rds_rrmon]]",
        "MySQL: `Seconds_Behind_Source` can show 0 when the network is slow. `NULL` means that replaying has stopped, or that nothing arrives any more. [[my_rep]]",
        "MySQL with a table that has no primary key or other useful index: the replica may read the whole table for each group of changes. [[my_rows]]",
        "Aurora replicas share the storage, so they're usually well under 100 ms behind. [[aur_rep]]"
      ],
      breaks: [
        "Trusting a lag of zero. In MySQL, `Seconds_Behind_Source` can show 0 when the network is slow, so write the time on the primary and read it on the replica. [[my_rep]]",
        "Adding another replica. If the primary writes faster than one replica can replay, the second one falls behind too.",
        "Making the replica bigger when the lag grows by a minute every minute. Nothing gets through then, so look for an error, a lost connection or a long query."
      ],
      q: "A user changes their name, refreshes the page, and sees the old one. A minute later it's right. Why?",
      a: "The change was saved on the primary, and the page was read from a replica that was a little behind. First I'd make sure that it isn't a cache, because that looks the same to the user. Then I check the lag, and which step is slow. If the changes haven't arrived at the replica, I look at the network and at big write jobs on the primary. If they've arrived but aren't applied, something on the replica is in the way, often a long report. For the user, the quick fix is to read from the primary for a minute or two after a change. For the cause, I'd move the report to another replica, or split the write job into smaller batches. If the lag grows by a minute every minute while people are writing, nothing gets through, and a bigger server won't help. Then I look for an error, a lost connection or a long query.",
      basis: "know", s: "pg_act my_rep pg_hot" },

    { id: "failover", group: "copies", imp: "less", title: "Failover: the database is back, the app isn't",
      why: "Less important: of the nine support roles at database companies behind this guide that name replication, high availability or failover, only two use the word failover. An AWS support posting in Seattle lists a failed failover, and the usual support case is an app that stays down after the database is back. [[r22]]",
      what: "On RDS with one standby, a failover usually takes 60 to 120 seconds. The app often stays down much longer. [[rds_fail]]",
      short: "The database was fine after a minute, so I'd look at the app. It kept dead connections to the old server, or something remembered the old IP address for too long, or the code connects once at the start and never tries again. Somebody probably restarted it at 14:20. The real fix is a pool that tests connections before use, a connect timeout, a short DNS cache and a retry.",
      points: ["The database was fine after a minute, so look at the app.", "It kept dead connections, remembered the old IP address, or never tried to connect again.", "Prove it with the exact times in the RDS events and the app's own errors.", "\"Connection closed\" means dead connections, and a connect timeout means the old address.", "Fix it with a pool that tests connections, a connect timeout, a short DNS cache and a retry."],
      table: { head: ["", "Multi-AZ standby", "Read replica"],
        rows: [
          ["Made for", "Staying up", "More reading"],
          ["Copy", "Synchronous: no confirmed write is lost [[rds_maz]]", "Asynchronous: may be behind [[rds_rr]]"],
          ["Can you read from it?", "No, not with a single standby [[rds_maz]]", "Yes"],
          ["Takes over", "By itself: same name, new IP address", "Only when someone promotes it"]
        ] },
      checks: [
        "Did the failover finish? Look at the RDS events.",
        "Can you connect with the same name and write a row? Then the database is fine.",
        "What does the app's log say? \"Server closed the connection\" again and again means that it keeps dead connections. A timeout to the old address means DNS. AWS advises a DNS cache of 60 seconds or less for Java. [[rds_fail]]"
      ],
      breaks: [
        "Blaming the failover for the whole outage. The database was ready after a minute, so the rest is the app.",
        "Stopping after somebody restarted the app. That fixed it for now, but the dead connections, the DNS cache and the missing retry are still there.",
        "Counting on a read replica as the standby. It may be behind, and it only takes over when someone promotes it. [[rds_rr]]"
      ],
      q: "RDS failed over at 14:02 and was ready at 14:03. The app was down until 14:20. Why?",
      a: "The database was fine after a minute, so I'd look at the app. There are three usual reasons. It still held connections to the old server and kept using them, although they were dead. Or something remembered the old IP address for too long, because the name now points to the other server. Or the code opens one connection when it starts and never tries again. Somebody probably restarted it at 14:20, and that fixed it for now. I'd prove it with two things: the RDS events with the exact times, and the app's own errors. \"Connection closed\" means dead connections, and a connect timeout means the old address. The real fix is a connection pool that tests a connection before use, a connect timeout, a short DNS cache, and a retry. Then I'd suggest a planned failover in a test system. AWS lets you start one yourself, so you can see if the app recovers alone.",
      basis: "know", s: "rds_fail rds_maz rds_rr" },

    { id: "backup", group: "copies", imp: "more", title: "Backups, and going back to a moment in time",
      terms: ["pitr", "automated-backups", "transaction-log", "rpo", "rto", "transaction"],
      why: "More important: 9 of the 25 support roles at database companies behind this guide name backups, restores or disaster recovery, and so do 7 of the 116 candidate reports. [[r22]] A Microsoft support candidate was asked for the types of backup, including incremental, differential and synthetic full.",
      what: "A point-in-time restore takes a full backup and replays the change log up to the second you choose. On RDS you get a new database next to the old one. [[rds_pit]]",
      short: "First I stop the damage: if the change isn't committed yet, a rollback fixes it, and if it is, I stop the script and get the exact time, with the time zone. Then I restore to 14:31 as a second copy, next to the live database, because people have kept working. When it's ready, I check it, copy only the missing rows back, and say clearly what couldn't be recovered.",
      points: ["Stop the damage: roll back if it isn't committed yet, or stop the script that did it.", "Get the exact time, with the time zone.", "Restore to 14:31 as a second copy next to the live one, because people have kept working.", "Check the copy, then move only the missing rows back, and watch for new rows with the same keys.", "Tell the customer when you'll write again, and at the end what couldn't be recovered."],
      table: { head: ["Word", "Meaning", "Ask the customer"],
        rows: [
          ["RPO", "How much recent data may be lost [[aws_rto]]", "\"Is losing the last five minutes acceptable?\""],
          ["RTO", "How long it may be down [[aws_rto]]", "\"When does it start to cost you real money?\""],
          ["Retention", "How far back you can go. RDS keeps up to 35 days [[rds_ret]]", "\"How late do you usually notice mistakes?\""]
        ] },
      checks: [
        "On RDS the log is saved every five minutes, so the newest moment you can restore is usually about five minutes ago. [[rds_pit]]",
        "After an RDS restore, check the security group and the parameter group. By default it gets the standard ones, not yours. [[rds_pit]]",
        "A new RDS copy can be slow at first, because it still loads data in the background. [[rds_pit]]",
        "Test it: a backup that nobody has restored is only a hope. In 2017, GitLab found out during an outage that its regular dumps had been failing. [[gl_2017]]"
      ],
      breaks: [
        "Restoring over the live database. People have kept working since the mistake, so restore next to it and copy only the missing rows back. [[rds_pit]]",
        "Promising a time for the restore straight away. It depends on the size and on how much log has to be replayed.",
        "\"We have three replicas, so we don't need backups.\" Replicas protect you from a broken server, but they copy a wrong command within a second."
      ],
      q: "Someone deleted the wrong rows at 14:32. How do you get them back?",
      a: "First I stop the damage. I ask if the change is still uncommitted, because then a rollback fixes it at once. If not, I stop the script that did it, and get the exact time, with the time zone. Then I restore the database to 14:31 as a second copy, next to the live one. I don't restore over the live one, because people have kept working since then. While it runs, I tell the customer that it can take a while, depending on the size, and when I'll write again. When the copy is ready, I check it: row counts, and the newest records before the mistake. Then I copy only the missing rows back, and watch for new rows with the same keys. At the end I say clearly what couldn't be recovered. And I'd ask how this was possible, because that script probably shouldn't have the right to delete there.",
      basis: "know", s: "rds_pit rds_ret aws_rto" },

    { id: "corrupt", group: "copies", imp: "less", title: "Damaged data",
      why: "Less important: one interviewer of senior SQL Server administrators asks about the causes of damaged data. [[r22]] Damaged data is rare, but the wrong first move makes it permanent, so know what not to do.",
      what: "Rare, but the wrong move makes it permanent. Usually the storage or the memory is to blame, not a query. One interviewer of senior SQL Server DBAs asks about its causes. [[h_dantoni]]",
      short: "I slow down, because the first quick fix can make it permanent: no repair, no deleting files, no restarting again and again. I ask what is affected, take a copy of the files or a snapshot, and then look for clean data in a replica or in a backup from before the damage. An index can be rebuilt from its table. Afterwards somebody has to check the disk and the memory.",
      points: ["Don't run a repair, don't delete files, and don't restart again and again.", "Ask what is affected, because often it's one table or one index and the rest still works.", "Take a copy of the files or a snapshot, so nothing you do can lose more.", "Look for a clean copy in a replica or in a backup from before the damage.", "Check the disk and the memory afterwards, because the same hardware will do it again."],
      ex: { label: "Real output: I damaged one page of a table on purpose",
        code: "select count(*) from customers;\nWARNING:  page verification failed, calculated checksum 32081 but expected 50546\nERROR:  invalid page in block 0 of relation base/16384/16388\n\nother tables:   still readable\npg_dump:        stops at this table\nthe replica:    1000 rows, all fine",
        note: "The replica copies the change log, not the files, so it had a clean page." },
      breaks: [
        "Someone runs a repair first, and the repair throws the damaged rows away. SQL Server's `REPAIR_ALLOW_DATA_LOSS` does what its name says. [[ms_checkdb]]",
        "Every backup that's left already contains the damage, because nobody noticed in time. Damage has to be looked for.",
        "Someone deletes files to \"make it start\"."
      ],
      cmds: [
        { c: "pg_amcheck -d DB", m: "Reads tables and indexes and reports damage. The database needs the `amcheck` extension. [[pg_amcheck]]" },
        { c: "DBCC CHECKDB ('shop') WITH NO_INFOMSGS;", m: "The same in SQL Server. The advice for errors is to restore from a good backup. [[ms_checkdb]]" }
      ],
      q: "The database reports a corrupted page. What do you do, and what do you not do?",
      a: "I slow down, because the first quick fix can make it permanent. I don't run a repair, I don't delete files, and I don't restart again and again. First I ask what is affected. Often it's one table or one index, and the rest still works. I take a copy of the files, or a snapshot, so that nothing I do can lose more. Then I look for a clean copy of the data: a replica, or a backup from before the damage. A replica often has one, because it copies the changes and not the files. If it's only an index, it can be rebuilt from the table. For a table, I'd restore, or copy the rows from the replica. Repair tools that throw data away come last, and only if the customer agrees in writing. Then somebody has to check the disk and the memory, because the same hardware will do it again.",
      basis: "know", s: "pg_sum pg_amcheck ms_checkdb my_force" }
  ]);
})();
