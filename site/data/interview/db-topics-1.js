// Databases interview guide, part 3: topic groups, then the basics people are asked to explain, and slow queries.
(function () {
  var G = window.INTERVIEW.db;
  G.topicGroups = [
    { id: "basics", title: "The basics, out loud" },
    { id: "slow", title: "Slow queries" },
    { id: "locks", title: "Locks and transactions" },
    { id: "connect", title: "Connections" },
    { id: "copies", title: "Copies, failover and recovery" },
    { id: "change", title: "Moves, upgrades and changes" },
    { id: "server", title: "The server underneath" },
    { id: "sql", title: "SQL you may have to write" },
    { id: "engines", title: "Other engines" }
  ];
  G.topics = (G.topics || []).concat([
    // ------------------------------------------------------------ the basics
    { id: "parts", group: "basics", imp: "more", title: "What happens when you run a query",
      terms: ["explain", "db-index", "db-lock", "transaction-log", "max-connections"],
      why: "More important: 27 of the 116 candidate reports behind this guide name database basics, such as keys and transactions, and 8 ask how one engine is built. [[r22]] A Couchbase support interview, reported in 2024, also asked about database basics.",
      what: "A database server is a few programs around some files. If you can name the parts, you can say which one is in trouble. [[pg_over pg_arch]]",
      short: "First the app needs a connection. The database then reads the SQL and looks up the tables, the planner picks how to run it, and the executor does the work, from memory where it can and from disk for what's missing. A change goes to the log before the data files, which is how it survives a crash. When something is slow, I ask which of these steps takes the time.",
      points: ["The app needs a connection first, which in PostgreSQL is its own process on the server.", "The database reads the SQL and checks that the tables exist. PostgreSQL checks this user's rights later, when the run starts.", "The planner picks the way to run it: which index, which join, in which order.", "The executor looks for the pages in memory first, and reads from disk only what's missing.", "A change is written to the log before the data files, which is how it survives a crash."],
      table: { head: ["Part", "What it does", "When it's in trouble"],
        rows: [
          ["Connection", "PostgreSQL starts one server process per connection. [[pg_arch]] MySQL uses a thread. [[kc_lowmem]]", "Too many, or none left"],
          ["Parser", "Checks the SQL and looks up the tables. [[pg_path]]", "Syntax errors, missing tables"],
          ["Planner", "Chooses how to run the query. [[pg_path]]", "A bad plan"],
          ["Executor", "Runs the plan and returns the rows. [[pg_path]]", "Working, or waiting for a lock"],
          ["Memory (buffers)", "Keeps pages that were read recently.", "Many disk reads"],
          ["Change log", "Every change goes here first. PostgreSQL calls it WAL. [[pg_wal]]", "A full disk, slow commits"],
          ["Data files", "Tables and indexes, in small pages.", "Damage, or bloat"]
        ] },
      checks: [
        "Draw it on paper: app, connection, parser, planner, executor, memory, log, files. Say one sentence for each.",
        "For every part, name one symptom. That turns a definition into a support answer."
      ],
      breaks: [
        "Naming the parts like a definition. Add one symptom for each, such as a full disk for the change log, and it becomes a support answer.",
        "Treating \"it's slow\" as one problem. Too many connections, a bad plan, a lock and a slow disk look the same from outside, so ask which step takes the time.",
        "Saying that a change goes straight into the table's file. It's written to the log first, and that's how it survives a crash. [[pg_wal]]"
      ],
      q: "What happens inside the database when an app runs a query?",
      a: "First the app needs a connection. In PostgreSQL that's its own process on the server. Then the database reads the SQL and checks that the tables exist. Next the planner picks a way to run it: which index, which join, in which order. Then the executor checks that this user may use the tables, and does the work. It looks for the pages in memory first, and reads from disk only what's missing. If the query changes data, the change is written to the log before the data files. That's how it survives a crash. This helps me with a slow query, because each step fails in its own way. Too many connections, a bad plan, a lock, or a slow disk all look like \"it's slow\" from outside. So I ask which step is taking the time.",
      basis: "know", s: "pg_path pg_arch pg_wal" },

    { id: "dbtypes", group: "basics", imp: "more", title: "Which kind of database, and why",
      terms: ["relational-database", "nosql", "dynamodb", "acid", "oltp", "data-warehouse"],
      why: "More important: AWS lists this question in its interview advice for people early in a cloud career. [[aws_prep]] A MongoDB customer success interview (between 2024 and 2026) had general questions on SQL and NoSQL, and a prep vendor's question list for Elastic account managers (about 2024) asks for the difference.",
      what: "Start from the questions the app will ask, not from the product. [[aws_pick]]",
      short: "A relational database keeps data in tables and joins them with SQL. NoSQL covers several kinds. In a key-value store, for example, each item is found by one key, like a shopping cart by its number. So I'd ask what the app looks up, and how often. For connected data, like customers, orders and payments, I'd start relational. If it always fetches one item by its key, at very high volume, DynamoDB fits, but a new kind of question can then need a new index.",
      points: ["Ask what the app needs to look up, and how often, before you name a product.", "Connected data and new questions later point to a relational database.", "One item by its key, at very high volume, points to a key-value store such as DynamoDB.", "The catch of a key-value store is that a new question can mean a new index or a new table.", "Big reports belong in a separate warehouse, so they don't slow down the app."],
      table: { head: ["Kind", "Good at", "Weak at", "Example"],
        rows: [
          ["Relational", "Data that belongs together, rules, any question you think of later", "Spreading writes over many servers", "PostgreSQL, MySQL, SQL Server, Amazon Aurora"],
          ["Key-value", "One item by its key, however big the table gets", "Questions you didn't plan for", "DynamoDB"],
          ["Document", "Records with different shapes", "Many joins", "MongoDB"],
          ["In-memory", "Answers in under a millisecond, such as sessions", "Data that must never be lost", "Redis"],
          ["Warehouse", "Sums over billions of rows", "Many small updates", "Redshift, Snowflake, BigQuery"]
        ] },
      checks: [
        "Ask five things: what shape is the data, which questions, how many per second, how fresh must it be, and what happens if a write is lost?",
        "If nobody knows the questions yet, a relational database is the safe start.",
        "Ask for the three most common questions of the app, and see if they match the keys and the indexes."
      ],
      breaks: [
        "Answering with a product first. You can't choose before you know the shape of the data, the questions, how many per second, how fresh it must be, and what a lost write costs.",
        "Choosing a key-value store while nobody knows the questions yet. The table is designed around its lookups, so a relational database is the safe start.",
        "Running big reports on the app's own database. They slow down the app, so keep a separate warehouse for them.",
        "Designing a DynamoDB table like a SQL one. Then each page has to scan the whole table."
      ],
      q: "A customer asks if they should use a relational database or NoSQL. What do you say?",
      a: "I'd ask what the app needs to look up, and how often. If the data is connected, like customers, orders and payments, and people will ask new questions later, I'd start with a relational database. It keeps the rules, and SQL can answer things nobody planned. If the app always fetches one item by its key, at very high volume, a key-value store like DynamoDB fits well. The catch is that you design the table around those lookups, so a new question can mean a new index or a new table. For records with different shapes, a document database such as MongoDB is comfortable. And for big reports I'd keep a separate warehouse, so the reports don't slow down the app. I've used PostgreSQL, SQL Server, MongoDB, BigQuery and Azure Synapse, so I can compare them from experience. I wouldn't choose one only because it's popular.",
      basis: "work", s: "aws_pick" },

    { id: "acid", group: "basics", imp: "less", title: "Transactions and ACID",
      why: "Less important: 3 of the 116 candidate reports behind this guide ask about ACID or the kinds of keys, one of them for Microsoft's SQL Server support. [[r22]] It also explains a support case: orders without items, because two inserts weren't in one transaction.",
      what: "A transaction is a group of changes that count as one. ACID is the four promises about it. [[my_acid]]",
      short: "ACID is four promises about a transaction. Atomic: all of it happens or none of it; consistent: the database's rules still hold afterwards; isolated: others don't see half-finished work; durable: once it's committed, a crash can't take it away. My example is moving money: if the server dies between taking it from one account and adding it to the other, the first step is undone too.",
      points: ["Atomic: all of the transaction happens, or none of it.", "Consistent: the database's rules are still true afterwards, such as every order belonging to a real customer.", "Isolated: other people don't see half-finished work.", "Durable: once the database says it's committed, a crash can't take it away.", "Give an example, such as moving money, where a crash between the two steps undoes the first one."],
      table: { head: ["Letter", "Promise", "If it were missing"],
        rows: [
          ["Atomic", "All of it happens, or none of it", "Money leaves one account and never arrives"],
          ["Consistent", "The rules still hold afterwards", "An order for a customer who doesn't exist"],
          ["Isolated", "Other transactions don't see half-done work", "A report counts half a transfer"],
          ["Durable", "Once it says \"committed\", a crash can't undo it", "A paid order is gone after a restart"]
        ] },
      checks: [
        "Ask where the transaction starts and ends in the code. Many \"lost data\" cases are two separate transactions that should have been one.",
        "Durable depends on settings. MySQL, for example, has one that trades safety for speed. [[my_acid my_param]]"
      ],
      breaks: [
        "Reciting the four words without an example. Say what goes wrong without each promise, such as money that leaves one account and never arrives.",
        "Taking two inserts in a row for one transaction. If each is its own, a crash between them leaves half an order.",
        "Promising that committed data is always safe. Durable depends on settings, and MySQL, for example, has one that trades safety for speed. [[my_acid my_param]]"
      ],
      q: "What does ACID mean, in plain words?",
      a: "It's four promises about a transaction. Atomic: all of it happens or none of it. Consistent: the database's rules are still true afterwards, for example every order belongs to a real customer. Isolated: other people don't see my half-finished work. Durable: once the database says it's committed, a crash can't take it away. The example I use is moving money. I subtract from one account and add to another. If the server dies between the two steps, atomic means that the first step is undone too. In support, this would help me find a mistake quickly. If a customer had orders without items, I'd ask whether both inserts are in the same transaction. If they aren't, a crash between the two leaves half an order.",
      basis: "know", s: "my_acid" },

    { id: "keys", group: "basics", imp: "less", title: "Keys, rules and normalization",
      why: "Less important: 3 of the 116 candidate reports behind this guide ask about the kinds of keys or ACID, one of them for technology support at Infosys in 2024. [[r22]] One AWS support posting, for analytics, lists keys and normalization among the database basics it prefers.",
      what: "A primary key names each row. A foreign key says that a row belongs to a row in another table. Normalizing means storing each fact once. [[pg_cons ms_norm]]",
      short: "Normalization means that each fact is stored in one place. The customer's address goes into a customer table and the order keeps only the customer's ID, so one change doesn't mean a thousand updates, and two orders can't disagree. I'd normalize the database behind an app, which takes many small writes and has to stay correct. For reporting, I'd repeat some facts on purpose, so a report doesn't need five joins.",
      points: ["Each fact is stored in one place, so one change isn't a thousand updates and two copies can't disagree.", "The order keeps the customer's ID, and a foreign key makes sure that the ID is real.", "Normalize the database behind an app, because it takes many small writes and has to stay correct.", "For reporting, repeat facts such as the customer's name on purpose, so a report needs fewer joins.", "Repeating is fine if one pipeline fills the table from the clean source."],
      table: { head: ["Normal form", "In plain words", "Example of breaking it"],
        rows: [
          ["First", "One value per field, no repeating columns", "`phone1`, `phone2`, `phone3`"],
          ["Second", "Every column depends on the whole key", "The product name stored on each order line"],
          ["Third", "No column depends on another ordinary column", "City and postal code both on the customer"]
        ] },
      checks: [
        "Look for the same fact in two places. Ask which one wins when they differ.",
        "In PostgreSQL, a foreign key doesn't create an index on the child table. Deleting a parent can then scan the whole child table. [[pg_cons]]",
        "Reporting tables repeat facts on purpose, so that reports need fewer joins."
      ],
      breaks: [
        "Saying that more normalization is always better. Reporting tables repeat facts on purpose, so that reports need fewer joins.",
        "Assuming that a foreign key brings its own index. In PostgreSQL the child table gets none, so deleting a parent can scan the whole child table. [[pg_cons]]",
        "Counting on a warehouse to refuse duplicates. Snowflake records a primary key on standard tables but doesn't enforce it, so the pipeline has to prevent them. [[sf_cons]]"
      ],
      q: "What is normalization, and when would you not do it?",
      a: "Normalization means that each fact is stored in one place. If the customer's address is on every order, one change means a thousand updates, and one day two orders disagree. So the address goes into a customer table, and the order keeps the customer's ID. A foreign key then makes sure that the ID is real. I'd normalize the database behind an app, because it takes many small writes and has to stay correct. For reporting I'd do the opposite in places. A warehouse table often repeats the customer's name and region on every row, so a report doesn't need five joins. That's fine if one pipeline fills it from the clean source. I've worked with PostgreSQL, and with warehouses in SQL Server and Azure Synapse, so I've seen both styles.",
      basis: "work", s: "ms_norm pg_cons" },

    { id: "wal", group: "basics", imp: "less", title: "The change log, checkpoints and crash recovery",
      why: "Less important: it comes up for database support jobs. A Microsoft candidate for SQL Server support reports questions on the log and how much of it is kept, and Supabase's posting for database support names growth of the log. [[r22]]",
      what: "Every change is written to a log before the data files. After a crash, the database replays the log. That log also feeds replicas and point-in-time restore. [[pg_wal]]",
      short: "For anything that was committed, normally yes. The database writes each change to a log on disk before it tells the app \"committed\", and at the next start it replays that log and undoes unfinished transactions. So I let it start, read its log, and don't stop it halfway. If a committed row is really missing, I'd ask about a setting that trades safety for speed, or storage that says \"written\" when it isn't.",
      points: ["Committed changes are normally safe, because the log is on disk before the app hears \"committed\".", "At the next start, the database repeats the log from the last checkpoint and undoes unfinished transactions.", "Let it start and read its log, because stopping it halfway means it has to begin again.", "Check that it accepts connections, and ask the customer to check their newest records.", "If a committed row is missing, ask about a setting that trades safety for speed, or storage that says \"written\" when it isn't."],
      ex: { label: "Real output: PostgreSQL starting after I killed it",
        code: "database system was not properly shut down; automatic recovery in progress\nredo starts at 0/4000028\nredo done at 0/20271740  ...  elapsed: 0.96 s\ndatabase system is ready to accept connections",
        note: "I committed a row, killed every process at once, and started it again. All 3,000,001 rows were there." },
      breaks: [
        "The log fills the disk, because something still needs it: a replication slot, or archiving that fails. [[pg_pitr]]",
        "Recovery takes long, because a lot changed since the last checkpoint. PostgreSQL makes one at least every 5 minutes by default. [[pg_walconf]]",
        "Someone deletes log files to free space, and the database can't start.",
        "SQL Server with the full recovery model never clears its log, because nobody takes log backups. [[ms_rec ms_full]]"
      ],
      checks: [
        "After a crash, read the server log and wait. Killing it during recovery only makes it start again.",
        "Names differ: WAL in PostgreSQL, redo log in MySQL, transaction log in SQL Server, journal in MongoDB. MySQL's binary log and MongoDB's oplog are separate logs that feed the replicas. [[mg_journal mg_oplog my_repl]]"
      ],
      q: "The database server lost power. Is the data safe?",
      a: "For anything that was committed, normally yes. The database writes each change to a log first, and the log is on disk before it tells the app \"committed\". When it starts again, it reads the log from the last checkpoint and repeats whatever hadn't reached the data files. Unfinished transactions are undone. So my first step is to let it start, and to read its log while it recovers. I wouldn't stop it halfway, because it has to begin again. Then I check that it's accepting connections, and I ask the customer to check their newest records. Two things can break the promise: a setting that trades safety for speed, or storage that says \"written\" when it isn't. So if a committed row is really missing, I'd ask about those two before anything else.",
      basis: "know", s: "pg_wal pg_walconf my_rec" },

    // ------------------------------------------------------------ slow queries
    { id: "slowcase", group: "slow", imp: "more", title: "\"The database is slow\": the first five minutes",
      terms: ["wait-event", "db-lock", "idle-in-transaction", "explain", "connection-pooling", "db-index"],
      why: "More important: PostHog and GitLab say that they interview with realistic support cases. [[h_posthog h_gitlab]] Of the 116 candidate reports behind this guide, 46 mention troubleshooting cases. [[r22]] A MongoDB support candidate (2025) got a question on a slow database.",
      what: "This is the question to prepare best. The customer tells you almost nothing, so you show how you search: is a query working, is it waiting, or is the database quiet?",
      short: "I'd answer within minutes and ask what exactly is slow, since when, and what changed. Meanwhile I list the sessions, because a slow query is either working or waiting. If they wait, I look for the lock or the disk behind it; if they work, I read the plan of the statement with the most total time. Then I make the smallest safe fix, check the same number again, and tell the customer what happened.",
      points: ["Ask what exactly is slow, since when, and what changed.", "List the sessions, because a slow query is either working or waiting.", "If they wait, find the lock or the disk; if they work, sort the statements by total time and read the top one's plan.", "If the database is quiet, look at the app's connection pool and the network.", "Make the smallest safe fix, check the same number again, and write to the customer."],
      ex: { label: "Read this list from top to bottom",
        code: " app         | state               | wait          | age\n report_job  | idle in transaction | Client        | 00:42:10\n migration   | active              | Lock:relation | 00:04:02\n web_request | active              | Lock:relation | 00:03:55\n web_request | active              |               | 00:00:01",
        note: "Two sessions wait for a lock, and the oldest one is doing nothing. The last one has no wait event, so it's working. [[pg_act]]" },
      breaks: [
        "Working: a new query, a lost index, old statistics, or a small query that now runs far more often.",
        "Waiting: a lock or the disk.",
        "Neither: the database is quiet. Then the time goes into the app, its pool, or the network."
      ],
      cmds: [
        { c: "select pid, application_name, state, wait_event_type, now() - xact_start as age, left(query, 60) from pg_stat_activity order by xact_start;", m: "What everyone is doing. Without the `pg_monitor` role, you see that other sessions exist, but not their state, wait or query. [[pg_act]]" },
        { c: "select calls, round(total_exec_time) as ms, query from pg_stat_statements order by total_exec_time desc limit 10;", m: "What costs the most in total. [[pg_stmt]]" }
      ],
      q: "A customer writes: \"Your database is slow. Please fix it.\" What do you do?",
      a: "I'd answer within minutes and ask three things: what exactly is slow, since when, and what changed. While they type, I look at the database. A slow query is either working or waiting, so I list the sessions. If they wait, I find out on what: a lock or the disk. If they work, I sort the statements by total time and read the plan of the top one. If the list is quiet, I look at the app's connection pool and the network. That gives me one suspect and some evidence. Then I choose the smallest safe fix, such as ending one blocked migration or adding one index, and I say what could go wrong. Afterwards I check the same number that was bad at the start. Last, I write to the customer: what happened, what I changed, and how we stop it from coming back. If data is at risk, or I'm stuck, I escalate early with what I've ruled out.",
      basis: "know", s: "pg_act pg_stmt h_gitlab youtube-watch-4 youtube-watch-5 aws-user-perfinsights repost-rds-mysql-slow-query" },

    { id: "plans", group: "slow", imp: "more", title: "Reading a query plan",
      terms: ["explain", "sequential-scan", "db-index", "selective-filter", "planner-statistics", "transaction"],
      why: "More important: of the 25 support roles at database companies behind this guide, 13 name slow queries, tuning or indexing, and five name plans. 12 of the 116 candidate reports name slow queries. [[r22]] A question list for Atlassian support (about 2025) asks how to speed up a query that joins several tables.",
      what: "A plan is a tree of steps. Find the step where the rows or the time jump. [[pg_explain]]",
      short: "I start at the most indented step and read outward, because that's the order of the work. I ask three things: is the table read through an index or in full, are the estimated rows close to the actual ones, and where does the time go, which is shown per loop. Then I look for waste, such as half a million rows removed by a filter. And I remember that `ANALYZE` really runs the statement.",
      points: ["Start at the most indented step and read outward, the order of the work.", "See how the table is read: a full scan is fine for a small table, and bad when it reads a million rows to return twenty.", "Compare the estimated rows with the actual rows, because a big gap means the planner had a wrong picture.", "Find where the time goes, and multiply it by the loops, except in a parallel plan.", "Remember that `ANALYZE` really runs the statement, so test a delete inside a transaction and roll it back."],
      ex: { label: "Real output, shortened: 18 rows out of 1.5 million, with no useful index",
        code: "Sort (actual time=16.039 rows=6 loops=3)\n  ->  Parallel Seq Scan on orders\n        (actual time=0.404..16.016 rows=6 loops=3)\n        Filter: (customer_id = 4711)\n        Rows Removed by Filter: 499994\nExecution Time: 18.915 ms",
        note: "It read the whole table in three processes and threw away almost every row. The three worked at the same time, so don't multiply the 16 ms. With an index on customer and date, the same query took 0.04 ms." },
      breaks: [
        "A full scan with a huge \"Rows Removed by Filter\": an index is missing, or the query can't use it.",
        "Estimated and actual rows far apart: old statistics, or two columns that go together. [[pg_explain]]",
        "A nested loop that runs 250,000 times: the first estimate was wrong. The time shown is per loop, so multiply. [[pg_explain]]",
        "`external merge Disk`: the sort didn't fit in memory. [[pg_mem]]"
      ],
      cmds: [
        { c: "explain (analyze, buffers) QUERY", m: "Runs the query and shows what happened. Since PostgreSQL 18, `analyze` shows the buffers without asking. [[pg_exp]]" },
        { c: "begin; explain analyze delete from orders where created_at < '2026-02-01'; rollback;", m: "The safe way to test a write. It holds its locks until the rollback. [[pg_exp]]" }
      ],
      q: "Here is a query plan. How do you read it?",
      a: "I start at the most indented step and read outward, because that's the order of the work. I ask three questions. First, how does it read the table: through an index, or all of it? Second, are the estimated rows close to the actual rows? If it expected one and got two hundred thousand, the planner was working with a wrong picture. Third, where does the time go? The time is per loop, so I multiply by the number of loops, except in a parallel plan, where the loops run side by side. Then I look for waste, like half a million rows removed by a filter, or a sort that went to disk. A full scan isn't bad by itself. For a small table, or a report that needs most rows, it's the right choice. It's bad when it reads a million rows to return twenty. And I remember that ANALYZE really runs the statement, so I don't use it on a delete without a transaction around it.",
      basis: "know", s: "pg_explain pg_exp" },

    { id: "indexes", group: "slow", imp: "more", title: "Indexes: which one, and why it isn't used",
      terms: ["db-index", "selective-filter", "composite-index", "planner-statistics", "explain"],
      why: "More important: 13 of the 25 support roles at database companies behind this guide name slow queries, tuning or indexing. [[r22]] In 2025, interviews for a Google technical solutions role and for MongoDB support both asked about indexes.",
      what: "An index is a sorted copy of some columns. It helps when a query needs a small part of a big table. [[pg_idx]]",
      short: "Either it can't, or it doesn't want to. A function around the column stops it, and an index that starts with a different column doesn't help much. It doesn't want to when most rows match, or when old statistics make it think so. So I read the plan: if my condition is listed as a filter, not an index condition, I fix the reason, for example by indexing the expression or running `ANALYZE`.",
      points: ["A function around the column, such as `lower(email)`, stops the index from being used.", "An index that starts with a different column doesn't help much.", "In MySQL, comparing a text column with a number stops it too.", "When most rows match, reading the table is cheaper, and old statistics can make the database believe that wrongly.", "The plan shows it: a condition listed as `Filter` instead of `Index Cond` isn't limiting what gets read."],
      table: { head: ["Why the database ignores it", "Example", "What to do"],
        rows: [
          ["A function around the column", "`where lower(email) = ...`", "Index the expression: `(lower(email))` [[pg_expr]]"],
          ["The first column is missing", "Index on `(a, b)`, filter on `b`", "Change the order, or add an index [[pg_idx]]"],
          ["A type mismatch in MySQL", "A text column compared with a number", "Put the value in quotes [[my_type]]"],
          ["Most rows match", "`status = 'done'`, true for 97%", "Nothing. Reading the table is cheaper"],
          ["The planner expects far too many rows", "Expected 200,000 rows, got 20", "Refresh the statistics [[pg_stats]]"]
        ] },
      checks: [
        "Read the plan. `Index Cond` limits what is read. `Filter` throws rows away after reading them. [[pg_explain]]",
        "On a busy PostgreSQL table, use `CREATE INDEX CONCURRENTLY`. The plain form blocks writes until it's done. [[pg_create]]",
        "In InnoDB, the table itself is stored in primary key order. That's the clustered index. Every other index holds the primary key, so a very long key makes them all bigger. [[my_idx]]",
        "In SQL Server, a table can have one clustered index. Without one it's called a heap. [[ms_clust]]"
      ],
      breaks: [
        "Adding a second index straight away. Every insert has to update each index, so first find out why the one you have isn't used.",
        "Fighting the planner when most rows match. Reading the table is cheaper then, so there's nothing to fix.",
        "Building the new index with a plain `CREATE INDEX` on a busy PostgreSQL table. It blocks writes until it's done, so use `CREATE INDEX CONCURRENTLY`. [[pg_create]]"
      ],
      q: "A query is slow, but the column has an index. Why might the database not use it?",
      a: "Either it can't, or it doesn't want to. It can't if the query puts a function around the column, like lower of email, because the index stores the email as it was typed. It also can't use it well if the index starts with a different column. And in MySQL, comparing a text column with a number stops it. It doesn't want to when most rows match, because then reading the table is cheaper. Or it believes that most rows match, because its statistics are old. So I read the plan first. If my condition is listed as a filter instead of an index condition, the index isn't limiting what gets read. Then I fix the reason: index the expression, change the column order, or run ANALYZE. I check the plan again after the change. And I don't add indexes freely, because every insert has to update them.",
      basis: "know", s: "pg_idx pg_expr my_type pg_explain" },

    { id: "stats", group: "slow", imp: "less", title: "Old statistics after a big load",
      why: "Less important: it usually comes up as a follow-up to a question on query plans. [[r22]] AWS names old statistics among the most likely causes when PostgreSQL gets slow and nothing changed. [[rds_pgtri]]",
      what: "The planner doesn't count your rows. It guesses from a sample, and an old sample gives a bad plan. [[pg_stats]]",
      short: "I'd guess that the database hasn't noticed today's data. The planner works from a sample of the table, and if the automatic refresh hasn't run since last night's load, it expects almost nothing for today and picks a plan that's terrible for two hundred thousand rows. I'd compare estimated with actual rows, and if they're far apart, run `ANALYZE` on that table. Then I'd make it the last step of the nightly load.",
      points: ["The planner works from a sample, which may be older than last night's load.", "For today it expects almost nothing, so it picks a plan that's good for one row and terrible for many.", "Compare the plans for yesterday and today, and look at estimated against actual rows.", "If they're far apart, run `ANALYZE`, which takes seconds and doesn't block reads or writes.", "Make `ANALYZE` the last step of the nightly load, so it doesn't come back."],
      ex: { label: "Real output, shortened: the report for today, one hour after the nightly load",
        code: "Nested Loop (rows=1) (actual rows=200000 loops=1)\n  ->  Index Scan on events  (rows=1) (actual rows=200000)\n  ->  Index Scan on devices (actual rows=1 loops=200000)\nExecution Time: 157.350 ms\n\nANALYZE events;     -- 0.05 seconds\nExecution Time: 22 ms",
        note: "It expected 1 row for today, because it had never seen this date." },
      breaks: [
        "A load adds 5% new rows. The automatic refresh waits for about 10%, so the planner doesn't know them yet. [[pg_autovac]]",
        "A major upgrade or a restore from a dump: there may be no statistics at all. [[rds_major pg_upg]]",
        "Two columns that go together, such as city and state. The planner multiplies the two chances and guesses far too low. [[pg_stats]]"
      ],
      cmds: [
        { c: "select relname, last_analyze, last_autoanalyze, n_mod_since_analyze from pg_stat_user_tables;", m: "When each table was last sampled, by hand or automatically, and how many rows changed since. [[pg_act]]" },
        { c: "ANALYZE events;", m: "Takes a fresh sample. Normal reads and writes keep working. [[pg_lock]]" }
      ],
      q: "A report is fast for every day except today. Nobody changed it. What do you think?",
      a: "I'd guess that the database hasn't noticed today's data. The planner works from a sample of the table. If last night's load added a small share of new rows, the automatic refresh may not have run yet. So for today's date it expects almost nothing, and picks a plan that's good for one row and terrible for two hundred thousand. I'd compare the plan for yesterday with the plan for today, and look at estimated against actual rows. If they're far apart, I run ANALYZE on that table. It takes seconds and doesn't block reads or writes. Then I check the plan again. To stop it from coming back, I'd make ANALYZE the last step of the nightly load. I've built data pipelines, and I think of it this way: a load isn't finished when the rows are in. It's finished when the database knows about them.",
      basis: "know", s: "pg_stats pg_autovac" },

    { id: "nplus1", group: "slow", imp: "less", title: "Too many small queries (N+1)",
      why: "Less important: GitLab's support workflow for slow databases names N+1 among the patterns to look for. [[h_gitlabdb]] If you write Python it's easy to show, because you can explain both the symptom and the code. [[r22]]",
      what: "The app runs one query for a list, then one more for every item in it. Each one is fast. Together they're slow. [[sa_load h_gitlabdb]]",
      short: "It sounds like N plus one: one query gets the list, then the code asks again for every item in it. Twelve hundred quick queries add up, and most of the time is the network, not the database. I'd confirm it by sorting the statements by number of calls, then load the related rows together, with a join or one second query. An index doesn't help, because each query is already fast.",
      points: ["One query gets the list, then one more runs for every item in it.", "Each query is fast, but hundreds of them add up, and most of the time is the network.", "Confirm it with a request trace, or by sorting the statements by number of calls.", "Load the related rows together, with a join or with one second query, because an index doesn't help.", "Add a test that fails if the number of queries grows with the list."],
      ex: { label: "Real numbers: 500 parents with their children, using SQLAlchemy",
        code: "one query per parent:   501 queries   47 ms\nloaded together:           2 queries   11 ms\n\nWith 2 ms of network per query, 501 queries\nwait at least one full second.",
        note: "Both ran on the same machine as the database, so almost no network time is included." },
      breaks: [
        "The slow query log is empty, because no single query is slow.",
        "It gets worse with the size of the customer: 10 projects are fine, 1,200 are not.",
        "It gets worse with distance. An app in another Region pays the network time for each query."
      ],
      cmds: [
        { c: "select calls, mean_exec_time, query from pg_stat_statements order by calls desc limit 10;", m: "The pattern: a tiny average time and a huge number of calls. [[pg_stmt]]" }
      ],
      q: "A page takes three seconds, but no query takes longer than a millisecond. What is going on?",
      a: "I'd look at how many queries the page runs. It sounds like N plus one: one query gets the list, and then the code asks again for every item in it. Twelve hundred quick questions, one after another, add up, and most of the time is the network, not the database. I'd confirm it with a request trace, or by sorting the statements by number of calls. The query will usually say \"where something ID equals\". The fix is in the code: load the related rows together, with a join or with one second query. In SQLAlchemy, which I've used, that's selectinload. An index doesn't help, because each query is already fast. To keep it from coming back, I'd add a test that loads the page with five items and with fifty, and fails if the number of queries grows.",
      basis: "work", s: "pg_stmt sa_load" },

    { id: "cpu", group: "slow", imp: "more", title: "High CPU, with or without a slow query",
      terms: ["enhanced-monitoring", "database-insights", "explain", "planner-statistics", "cache-aside"],
      why: "More important: a Percona candidate reports a slow server with no long-running query in sight, and another candidate told in an interview how an installer used 90% of the CPU. [[r22]] GitLab's support workflow also lists high database CPU among the signs of a database problem. [[h_gitlabdb]]",
      what: "First make sure that it's the database. Then ask whether each query got heavier, or whether there are simply more of them. [[kc_cpu kc_pgcpu ms_cpu]]",
      short: "The slow query log only shows single queries that take long, so one that takes 3 milliseconds never appears, even if it runs thousands of times a second. I'd sort the statements by total time, read the totals twice, a few minutes apart, and ask what was released this morning. If the calls look normal, I count the active sessions, and check that it's not a backup or an agent on the same machine.",
      points: ["The slow query log shows only single long queries, so a cheap one that runs constantly never appears.", "Sort the statements by total time, which is time per call multiplied by the number of calls.", "Read the totals twice, a few minutes apart, because they add up since the last reset.", "If the calls look normal, count the active sessions, and check that it's not a backup or an agent on the same machine.", "Fix the cause, such as rolling back a release or putting a cache back, because a bigger server only hides it."],
      breaks: [
        "One query lost its good plan: a new release, old statistics, or a missing index.",
        "A cheap query runs far more often, for example because a cache was removed. The slow query log stays empty.",
        "Too many sessions work at once, so they fight over the same CPU cores.",
        "Maintenance or another program uses the CPU: a backup, a virus scanner, or a monitoring agent. One candidate told such a story in an interview: an installer used 90% of the CPU. [[r22]]"
      ],
      cmds: [
        { c: "top -c", m: "On your own server: which program uses the CPU? On RDS, turn on Enhanced Monitoring, which lists the processes. [[kc_swap]]" },
        { c: "select calls, round(total_exec_time) as ms, query from pg_stat_statements order by total_exec_time desc limit 10;", m: "Total time first. The numbers add up since the last reset, so read them twice and compare. [[pg_stmt]]" },
        { c: "select state, count(*) from pg_stat_activity group by 1;", m: "How many are active at the same time? Compare that with the number of CPU cores. [[kc_pgcpu]]" }
      ],
      q: "CPU has been at 95% since this morning, but there's no slow query in the log. How can that be?",
      a: "The slow query log only shows single queries that take long. A query that takes 3 milliseconds never appears there, even if it runs thousands of times a second. So I'd sort the statements by total time, which is time per call multiplied by the number of calls. These totals add up since the last reset, so I read them twice, a few minutes apart, and look at the difference. If a small lookup jumped from two hundred thousand calls an hour to nine million, that's the cause, and I'd ask what was released this morning. Maybe someone removed a cache. If the calls look normal, I count the active sessions, because too many at once only compete for the same cores. I'd also check that it's really the database, and not a backup or an agent on the same machine. The fix depends on the answer. For the lookup, I'd roll back the release or put the cache back. A bigger server would only hide it, and cost more.",
      basis: "know", s: "pg_stmt kc_pgcpu kc_cpu" }
  ]);
})();
