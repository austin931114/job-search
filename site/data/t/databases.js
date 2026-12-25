// Term cards, primary topic Databases. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "sql",
    "term": "SQL",
    "full": "Structured Query Language",
    "topic": "databases",
    "match": [
      "SQL"
    ],
    "short": "The language for asking a relational database for data and changing it: `SELECT` reads rows, and `INSERT`, `UPDATE` and `DELETE` change them.",
    "more": "A relational database keeps data in tables of rows and columns. RDS and Aurora run SQL engines such as MySQL, PostgreSQL and Microsoft SQL Server. DynamoDB is a NoSQL database with its own API.",
    "ex": "`SELECT name FROM customers WHERE country = 'DE';` returns the names of customers in Germany. When a query like this turns slow on RDS, it becomes a typical support case.",
    "test": "Know what each clause does: `WHERE` filters rows, `GROUP BY` forms groups, `HAVING` filters groups, `JOIN` combines tables and `ORDER BY` sorts. For slow SQL, find the statement with Database Insights and read its plan with `EXPLAIN`.",
    "see": [
      "sql-join",
      "sql-where",
      "explain",
      "nosql"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sql"
    ]
  },
  {
    "id": "relational-database",
    "term": "Relational database",
    "topic": "databases",
    "match": [
      "relational database"
    ],
    "short": "A database that stores data in tables of rows and columns with a fixed schema, links tables through keys, and is queried with SQL.",
    "more": "It enforces constraints and runs transactions that change several tables at once. MySQL, PostgreSQL and SQL Server are relational engines, run on AWS by RDS and Aurora. They suit transaction processing (OLTP) and ad hoc queries with joins.",
    "ex": "An online shop keeps customers, orders and products in separate tables, and one query with joins lists each customer's orders with product names.",
    "vs": "A NoSQL database such as DynamoDB finds items by key, scales out across partitions, has no fixed schema beyond the key, and has no joins.",
    "test": "Joins, ad hoc queries, transactions across tables or a fixed schema point to a relational database. Simple lookups by one key at huge scale point to NoSQL, and reports over years of data to a data warehouse.",
    "see": [
      "sql",
      "nosql",
      "rds",
      "data-warehouse"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:relational-database"
    ]
  },
  {
    "id": "oltp",
    "term": "OLTP",
    "full": "Online transaction processing",
    "topic": "databases",
    "match": [
      "OLTP",
      "online transaction processing"
    ],
    "short": "The workload of an application's own database: many small, fast reads and writes, each touching a few rows, such as placing an order.",
    "more": "OLTP databases are tuned for short transactions and replies in milliseconds, with indexes for quick lookups. RDS, Aurora and DynamoDB all serve OLTP workloads.",
    "ex": "A checkout inserts one order and updates the stock of three products in one transaction, thousands of times per minute.",
    "vs": "OLAP runs fewer, much larger queries that scan and aggregate history, usually on a separate data warehouse.",
    "test": "Orders, payments, stock updates and user profiles are OLTP. Heavy reports on the same database slow it down, so move them to a warehouse or, for lighter reports, a read replica.",
    "see": [
      "olap",
      "transaction",
      "relational-database",
      "data-warehouse"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:oltp"
    ]
  },
  {
    "id": "olap",
    "term": "OLAP",
    "full": "Online analytical processing",
    "topic": "databases",
    "match": [
      "OLAP",
      "online analytical processing"
    ],
    "short": "Analytical work on large amounts of data: queries that scan, group and summarize many rows to find totals and trends, such as revenue per region per month.",
    "more": "OLAP queries read far more data than they write and take seconds or minutes. Data warehouses such as Amazon Redshift are built for them, storing data by column and spreading the work over many nodes.",
    "ex": "A monthly report sums five years of sales by region and product. On a data warehouse it runs quickly and leaves the order database alone.",
    "vs": "OLTP is the many small, fast transactions of an application, such as inserting one order.",
    "test": "Reports, dashboards, trends and aggregations over history are OLAP and belong on a data warehouse. Running them on the production OLTP database slows the application.",
    "see": [
      "oltp",
      "data-warehouse",
      "group-by"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:olap"
    ]
  },
  {
    "id": "data-warehouse",
    "term": "Data warehouse",
    "topic": "databases",
    "match": [
      "data warehouse"
    ],
    "short": "A database built for analysis that holds large amounts of history, often loaded from several other systems, and answers queries that read many rows at once.",
    "more": "Warehouses such as Amazon Redshift store data by column and split each query across many nodes, so scans of billions of rows finish in seconds or minutes. Data usually arrives in batches or streams from operational databases.",
    "ex": "Each night, orders from RDS are loaded into Redshift. The analysts' monthly revenue reports run there and no longer slow down checkout on the order database.",
    "vs": "A transactional (OLTP) database such as RDS handles many small reads and writes in milliseconds; a warehouse (OLAP) handles fewer, much larger analytical queries.",
    "test": "Reports, trends or aggregations over large history, or analytics that slow a production database, point to a data warehouse such as Redshift.",
    "see": [
      "olap",
      "oltp",
      "relational-database",
      "redshift"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-warehouse"
    ]
  },
  {
    "id": "sql-join",
    "term": "JOIN",
    "full": "SQL join",
    "topic": "databases",
    "match": [
      "JOIN",
      "SQL join",
      "NATURAL JOIN",
      "LEFT OUTER JOIN"
    ],
    "short": "The SQL operation that combines rows from two tables that share a value, such as orders and customers matched on `customer_id`.",
    "more": "The join type decides what happens to rows without a match. `INNER JOIN` drops them. `LEFT JOIN` keeps every left row and fills the right side with `NULL`. `CROSS JOIN` pairs every row with every row, and `NATURAL JOIN` matches all columns that share a name.",
    "ex": "`SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id;` lists each order with its customer's name. A plain `JOIN` is an `INNER JOIN`.",
    "test": "Pick the join by the rows you must keep: only matches, `INNER JOIN`; every row of the first table, matched or not, `LEFT JOIN`. Joins on columns without an index get slow on large tables.",
    "see": [
      "inner-join",
      "left-join",
      "sql-null",
      "db-index",
      "fact-grain",
      "group-by"
    ],
    "topics": [
      "databases",
      "sql",
      "analysis"
    ],
    "roles": [
      "support",
      "analyst",
      "dc-capacity"
    ],
    "from": [
      "aws-support-prep:sql-join",
      "analyst-prep:join",
      "datacenter-ops-prep:join"
    ],
    "also": [
      {
        "from": "analyst-prep:join",
        "term": "JOIN",
        "short": "Combines rows of two tables where a condition matches. An inner join keeps only rows with a match on both sides.",
        "ex": "`orders JOIN customers ON orders.customer_id = customers.customer_id` returns one row per order that has a customer.",
        "vs": "A LEFT JOIN also keeps left-side rows with no match, filling the right side with NULL.",
        "test": "Before joining, ask what one row of each table means. A key that repeats on both sides multiplies rows."
      },
      {
        "from": "datacenter-ops-prep:join",
        "term": "SQL join",
        "short": "Combining rows from two tables on a matching key. An inner join keeps only matches; a left outer join keeps every row of the left table.",
        "more": "A wrong join type silently drops or duplicates rows.",
        "ex": "Cabinets LEFT JOIN circuits keeps cabinets with no circuits.",
        "vs": "A UNION stacks rows; a join puts columns side by side.",
        "test": "Check row counts before and after every join."
      }
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "sql-null",
    "term": "NULL",
    "full": "SQL missing value",
    "topic": "databases",
    "match": [
      "NULL",
      "IS NULL",
      "NULLs"
    ],
    "short": "The SQL marker for a missing or unknown value, which is neither zero nor an empty string.",
    "more": "Any comparison with `NULL`, even `NULL = NULL`, gives unknown rather than true, so a `WHERE` condition skips those rows. Test for it with `IS NULL` or `IS NOT NULL`.",
    "ex": "After `customers LEFT JOIN orders`, customers without orders have `NULL` in `o.id`. `WHERE o.id = NULL` returns nothing, while `WHERE o.id IS NULL` finds them.",
    "test": "Outer joins produce `NULL` for missing matches. Use `IS NULL`, never `= NULL`. `COUNT(*)` counts every row, but `COUNT(column)` skips `NULL` values.",
    "see": [
      "left-join",
      "sql-where",
      "group-by",
      "coalesce",
      "count-star",
      "inner-join"
    ],
    "topics": [
      "databases",
      "sql"
    ],
    "roles": [
      "support",
      "analyst",
      "solutions"
    ],
    "from": [
      "aws-support-prep:sql-null",
      "analyst-prep:null",
      "solutions-prep:null"
    ],
    "also": [
      {
        "from": "analyst-prep:null",
        "term": "NULL",
        "short": "A missing or unknown value. Any comparison with NULL, even `NULL = NULL`, is unknown rather than true.",
        "ex": "`WHERE manager_id = NULL` returns nothing. Write `WHERE manager_id IS NULL`.",
        "vs": "`COUNT(*)` counts rows; `COUNT(column)` skips NULLs, and so do SUM and AVG.",
        "test": "`NOT IN` against a list that contains a NULL returns no rows. Use NOT EXISTS."
      },
      {
        "from": "solutions-prep:null",
        "term": "NULL",
        "short": "The SQL marker for an unknown or missing value, which is not equal to anything, not even another NULL.",
        "more": "An ordinary comparison such as `7 = NULL` or `7 <> NULL` returns null, not true or false. `WHERE` keeps a row only when its condition is true, so rows with null comparisons drop out. Test with `IS NULL`, or use `IS DISTINCT FROM` to compare two values that may be null.",
        "ex": "`SELECT count(*) FROM users WHERE email = NULL` returns 0 every time. `WHERE email IS NULL` returns the 1500 users with no email.",
        "test": "Say that NULL makes comparisons unknown, which is why `NOT IN` against a list with a NULL returns no rows. Mention `COUNT(col)` skips NULLs."
      }
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "sql-where",
    "term": "WHERE",
    "full": "SQL clause",
    "topic": "databases",
    "match": [
      "WHERE"
    ],
    "short": "The SQL clause that filters individual rows before any grouping, keeping only rows where the condition is true.",
    "more": "`WHERE` runs before `GROUP BY`, so it cannot use aggregate functions such as `COUNT(*)`. A selective `WHERE` on an indexed column lets the engine skip most of the table.",
    "ex": "`SELECT * FROM orders WHERE status = 'open';` reads only open orders. `WHERE COUNT(*) > 5` fails with an error, because the counts do not exist yet when `WHERE` runs.",
    "vs": "`HAVING` filters groups after `GROUP BY` and can use aggregates such as `COUNT(*)`.",
    "test": "A condition on a plain column goes in `WHERE`. A condition on a count, sum or average per group goes in `HAVING`.",
    "see": [
      "having",
      "group-by",
      "db-index"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sql-where"
    ]
  },
  {
    "id": "sql-order-by-limit",
    "term": "ORDER BY and LIMIT",
    "full": "SQL clauses",
    "topic": "databases",
    "match": [
      "ORDER BY",
      "LIMIT"
    ],
    "short": "Two SQL clauses that shape the final result: `ORDER BY` sorts the rows, and `LIMIT` returns only the first few.",
    "more": "They run last, after filtering and grouping, so neither one removes rows by a condition. `LIMIT` without `ORDER BY` returns an arbitrary set of rows.",
    "ex": "The 10 customers with the most orders: `GROUP BY customer_id ORDER BY COUNT(*) DESC LIMIT 10`.",
    "test": "`ORDER BY` only sorts and `LIMIT` only cuts the result to a number of rows. To keep customers with more than 5 orders, use `HAVING COUNT(*) > 5`.",
    "see": [
      "having",
      "group-by"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sql-order-by-limit"
    ]
  },
  {
    "id": "db-index",
    "term": "Index",
    "full": "database index",
    "topic": "databases",
    "match": [
      "add an index",
      "needs an index",
      "missing index",
      "database index"
    ],
    "short": "A separate sorted structure that lets the database find rows by a column value without reading the whole table.",
    "more": "It works like a book index: look up the value, then jump to the rows. It speeds up selective filters and joins, but costs storage and slows writes a little, because an insert, and most updates, must also change the index.",
    "ex": "`EXPLAIN` shows a sequential scan of 50 million rows for `WHERE customer_id = 42`. After `CREATE INDEX idx_orders_customer ON orders (customer_id);` the plan shows an index scan and the query returns in milliseconds.",
    "test": "Slow query, plan shows a full scan, and the filter returns few rows: add an index on the filter column. Multi-AZ, read replicas or a bigger instance do not fix a missing index.",
    "see": [
      "explain",
      "sequential-scan",
      "selective-filter",
      "ddb-secondary-index"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions",
      "data-ai"
    ],
    "imp": {
      "devops": "less",
      "solutions": "less",
      "data-ai": "less"
    },
    "from": [
      "aws-support-prep:db-index"
    ]
  },
  {
    "id": "sequential-scan",
    "term": "Sequential scan",
    "full": "full table scan",
    "topic": "databases",
    "match": [
      "sequential scan",
      "full table scan",
      "full scan",
      "Seq Scan"
    ],
    "short": "A query plan step that reads every row of a table, one after another, because no index fits the filter or because reading them all is cheaper.",
    "more": "For small tables, or filters that match a large share of rows, a full scan is the cheapest plan and is fine. It hurts when the table is large and the filter keeps only a few rows.",
    "ex": "`EXPLAIN` shows `Seq Scan on orders` over 50 million rows for `WHERE customer_id = 42`, and CPU and read I/O on the RDS instance climb whenever the report runs.",
    "test": "Sequential scan on a big table with a selective filter: add an index on the filter column. A sequential scan on a small table is normal.",
    "see": [
      "explain",
      "db-index",
      "selective-filter"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:sequential-scan"
    ]
  },
  {
    "id": "selective-filter",
    "term": "Selective filter",
    "topic": "databases",
    "match": [
      "selective filter"
    ],
    "short": "A condition that keeps only a small share of a table's rows, such as one customer's orders out of millions.",
    "more": "Selectivity decides whether an index helps. For a selective filter the engine reads a few index entries and rows; for a filter that matches most rows, reading the whole table is often faster, so the planner may skip the index.",
    "ex": "`WHERE customer_id = 42` on 50 million orders is selective. `WHERE status = 'shipped'`, true for 90 percent of rows, is not, and an index on `status` rarely helps.",
    "test": "An index pays off when the filter is selective and the plan shows a full scan. A column with few distinct values, like a yes or no flag, makes a poor index on its own.",
    "see": [
      "db-index",
      "sequential-scan",
      "high-cardinality"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:selective-filter"
    ]
  },
  {
    "id": "transaction",
    "term": "Transaction",
    "full": "database transaction",
    "topic": "databases",
    "local": true,
    "match": [
      "transaction",
      "rolls back",
      "roll back",
      "rollback",
      "transactions",
      "COMMIT"
    ],
    "short": "A group of SQL statements that succeed or fail as one unit: `COMMIT` makes all the changes permanent, and a rollback undoes all of them.",
    "more": "Transactions keep data consistent when several statements belong together. A running transaction holds locks on the rows it changed, so long transactions block other sessions and can cause lock waits, deadlocks and replica lag.",
    "ex": "A transfer moves money between two accounts: one `UPDATE` subtracts and one adds. If the second fails, the database rolls back the first, so no money disappears.",
    "test": "Know commit versus rollback, and that long or very large transactions cause trouble: they hold locks longer, and one huge transaction can make a read replica fall far behind.",
    "see": [
      "db-lock",
      "deadlock",
      "transaction-log",
      "replica-lag",
      "explain",
      "data-migration-validation",
      "sql-null"
    ],
    "topics": [
      "databases",
      "sql"
    ],
    "roles": [
      "support",
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:transaction",
      "solutions-prep:transaction"
    ],
    "also": [
      {
        "from": "solutions-prep:transaction",
        "term": "Transaction",
        "short": "A group of SQL statements that takes effect completely or not at all.",
        "more": "`BEGIN` starts a transaction block, `COMMIT` saves it, and `ROLLBACK` discards it. Without `BEGIN`, each statement runs in its own transaction and commits if it succeeds. Other sessions do not see uncommitted changes, and after an error the block accepts only `ROLLBACK` or `COMMIT`.",
        "ex": "`BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;`",
        "vs": "A `SAVEPOINT` marks a point inside a transaction so you can roll back part of it.",
        "test": "Before a customer runs a fix on production data, suggest running it in a transaction, checking the row count, then committing."
      }
    ]
  },
  {
    "id": "db-lock",
    "term": "Lock",
    "full": "database lock",
    "topic": "databases",
    "match": [
      "hold a lock",
      "lock wait",
      "take locks"
    ],
    "short": "A claim a transaction places on a row or table so other transactions cannot change it until the first one commits or rolls back.",
    "more": "Locks are released when the transaction ends. A session that needs a locked row waits; MySQL gives up after a timeout with error 1205, `Lock wait timeout exceeded; try restarting transaction`.",
    "ex": "A batch job runs `UPDATE accounts` and leaves its transaction open. Web requests that update the same rows hang, and Database Insights shows the load as the wait event `Lock:transactionid` on PostgreSQL.",
    "test": "Queries that hang while CPU stays low often wait on locks held by a long or forgotten transaction. Find the blocking session, end it, and keep transactions short.",
    "see": [
      "transaction",
      "deadlock",
      "wait-event"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:db-lock"
    ]
  },
  {
    "id": "deadlock",
    "term": "Deadlock",
    "topic": "databases",
    "match": [
      "deadlock"
    ],
    "short": "Two transactions that each hold a lock the other needs, so neither can continue until the database rolls one of them back.",
    "more": "The engine picks one transaction as the victim and rolls it back so the others finish. MySQL returns error 1213, `Deadlock found when trying to get lock; try restarting transaction`, and PostgreSQL reports `deadlock detected`.",
    "ex": "Transaction A updates account 1, then account 2. At the same moment transaction B updates account 2, then account 1. Each waits for the other until the engine cancels one.",
    "vs": "A lock wait ends when the holder commits. A deadlock never ends by itself, so the engine must break it.",
    "test": "Fix it in the application: retry the failed transaction, and make every code path take locks in the same order. A deadlock is an application design issue, not an RDS fault.",
    "see": [
      "db-lock",
      "transaction"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:deadlock"
    ]
  },
  {
    "id": "transaction-log",
    "term": "Transaction log",
    "full": "binlog in MySQL, WAL in PostgreSQL",
    "topic": "databases",
    "match": [
      "transaction log",
      "binary log",
      "binlog",
      "write-ahead log",
      "WAL"
    ],
    "short": "The engine's ordered record of every change, called the binary log (binlog) in MySQL and the write-ahead log (WAL) in PostgreSQL.",
    "more": "Recovery and copying depend on it: read replicas replay it, point-in-time recovery replays it on top of a backup, and AWS DMS reads it for change data capture. RDS uploads transaction logs to Amazon S3 every five minutes.",
    "ex": "A DMS task cannot start CDC from RDS for MySQL because no binary logs are kept. Turning on automated backups turns on binlogs, and `call mysql.rds_set_configuration('binlog retention hours', 24);` keeps them for a day.",
    "test": "CDC, replicas and point-in-time recovery all need these logs. Logs purged too early break CDC; logs that pile up, for example behind an unused PostgreSQL replication slot, can fill storage.",
    "see": [
      "pipe-cdc",
      "pitr",
      "read-replica",
      "storage-full"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:transaction-log"
    ]
  },
  {
    "id": "replication",
    "term": "Replication",
    "topic": "databases",
    "local": true,
    "match": [
      "replication"
    ],
    "short": "Copying data from one database or server to another and keeping the copy up to date as changes happen.",
    "more": "It can be synchronous, where the write waits for the copy, or asynchronous, where the copy follows a little later. Copies give high availability, read scaling and disaster recovery. Storage systems such as HDFS replicate too, keeping several copies of each block.",
    "ex": "RDS Multi-AZ replicates synchronously to a standby, a read replica gets asynchronous replication from the engine, and AWS DMS replicates between different databases with change data capture.",
    "test": "Synchronous replication protects against data loss on failover; asynchronous replication allows lag. Replication is not a backup: a bad `DELETE` replicates too, so recover with point-in-time recovery.",
    "see": [
      "synchronous-replication",
      "asynchronous-replication",
      "read-replica",
      "pitr"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:replication"
    ]
  },
  {
    "id": "synchronous-replication",
    "term": "Synchronous replication",
    "topic": "databases",
    "match": [
      "synchronous replication",
      "synchronously replicated"
    ],
    "short": "Replication in which a write is confirmed only after both the primary and the copy have stored it, so the copy is never behind.",
    "more": "No committed data is lost on failover. The price is a little extra write and commit latency, because every write waits for the copy in another Availability Zone.",
    "ex": "In an RDS Multi-AZ DB instance, each commit is written to the primary and to the standby in another Availability Zone before the application gets its confirmation.",
    "vs": "Asynchronous replication confirms the write first and copies it afterwards, so the copy can lag, as read replicas do.",
    "test": "Synchronous means the standby of a Multi-AZ DB instance: availability and no data loss. Asynchronous means read replicas: read scaling with possible lag.",
    "see": [
      "asynchronous-replication",
      "multi-az",
      "standby"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:synchronous-replication"
    ]
  },
  {
    "id": "asynchronous-replication",
    "term": "Asynchronous replication",
    "topic": "databases",
    "local": true,
    "match": [
      "asynchronous replication",
      "asynchronously"
    ],
    "short": "Replication in which the primary confirms a write at once and sends it to the copy afterwards, so the copy can fall behind.",
    "more": "Writes stay fast, and the copy can be far away, even in another Region. The gap between the primary and the copy is the replication lag.",
    "ex": "An RDS read replica gets changes asynchronously. A user saves a new profile name on the primary, the next page reads from the replica, and the old name shows for a moment.",
    "vs": "Synchronous replication waits for the copy before confirming, so the copy is never behind but each write takes a little longer.",
    "test": "Old data right after a write, read from a replica, is expected with asynchronous replication. Send reads that must be current to the primary, and watch `ReplicaLag`.",
    "see": [
      "synchronous-replication",
      "read-replica",
      "replica-lag"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:asynchronous-replication"
    ]
  },
  {
    "id": "standby",
    "term": "Standby",
    "topic": "databases",
    "match": [
      "standby"
    ],
    "short": "A copy of a database or system that is kept up to date and ready to take over when the primary fails.",
    "more": "In an RDS Multi-AZ DB instance the standby sits in another Availability Zone, gets every write synchronously and serves no traffic until a failover promotes it. Multi-AZ DB clusters differ: their two standbys also serve reads.",
    "ex": "The primary of a Multi-AZ instance loses its host. RDS fails over to the standby and points the instance's DNS name at it, so the application reconnects to the same endpoint within a minute or two.",
    "vs": "A read replica is asynchronous and serves reads. The standby of a Multi-AZ DB instance is synchronous and serves no reads.",
    "test": "Trap: the standby of a Multi-AZ DB instance cannot be used for reads or reports. For read scaling add read replicas.",
    "see": [
      "multi-az",
      "failover",
      "multi-az-db-cluster",
      "read-replica"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:standby"
    ]
  },
  {
    "id": "failover",
    "term": "Failover",
    "topic": "databases",
    "local": true,
    "match": [
      "failover",
      "fails over",
      "fail over"
    ],
    "short": "The switch from a failed primary to a standby or replica; on Amazon RDS it is automatic and keeps the endpoint name.",
    "more": "RDS points the DB instance's DNS name at the new primary; a Multi-AZ DB instance failover typically takes 60 to 120 seconds. Existing connections drop, so applications must reconnect and retry.",
    "ex": "During a failover the app logs connection errors for a minute, then recovers. An app that caches DNS forever keeps trying the old address, so Java apps should cache DNS for no more than 60 seconds.",
    "test": "Clients must connect by endpoint name, not IP address, and retry on errors. RDS Proxy and the Aurora cluster endpoint shorten the impact. The RDS event `Multi-AZ instance failover completed` shows when it happened.",
    "see": [
      "standby",
      "multi-az",
      "dns",
      "rds-proxy"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "devops": "less",
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:failover"
    ]
  },
  {
    "id": "multi-az",
    "term": "Multi-AZ",
    "full": "Multi-Availability Zone deployment",
    "topic": "databases",
    "match": [
      "Multi-AZ"
    ],
    "short": "An RDS deployment with a synchronous standby in a second Availability Zone that takes over automatically if the primary fails, built for availability rather than read scaling.",
    "more": "RDS fails over automatically when the primary instance, its storage or its Availability Zone fails, and you can test it with Reboot with failover. The instance keeps its endpoint name.",
    "ex": "A customer turns on Multi-AZ to speed up slow reports. Nothing improves, because the standby serves no reads. A read replica, or a better query, is the fix.",
    "vs": "A read replica is asynchronous, serves reads and must be promoted by hand. A Multi-AZ DB instance standby is synchronous, serves no reads and takes over automatically.",
    "test": "High availability and automatic failover: Multi-AZ. More read capacity: read replicas. Multi-AZ adds no connections, CPU or read capacity.",
    "see": [
      "standby",
      "failover",
      "read-replica",
      "availability-zone"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "devops": "less",
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:multi-az"
    ]
  },
  {
    "id": "multi-az-db-cluster",
    "term": "Multi-AZ DB cluster",
    "full": "RDS deployment type",
    "topic": "databases",
    "match": [
      "Multi-AZ DB cluster"
    ],
    "short": "An RDS deployment type with one writer and two readable standby instances in three Availability Zones, so unlike a Multi-AZ DB instance its standbys serve reads.",
    "more": "Replication to the standbys is semisynchronous: a write commits once at least one standby confirms it. It is a deployment option for RDS for MySQL and RDS for PostgreSQL, not the same thing as an Aurora cluster.",
    "ex": "A customer asks why their Multi-AZ standby rejects reads while a colleague's standbys serve them. The colleague runs a Multi-AZ DB cluster, a different deployment type.",
    "test": "Default answer for Multi-AZ questions: the standby serves no reads. Readable standbys exist only in a Multi-AZ DB cluster, which has one writer and two readers.",
    "see": [
      "multi-az",
      "standby",
      "aurora"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:multi-az-db-cluster"
    ]
  },
  {
    "id": "read-replica",
    "term": "Read replica",
    "topic": "databases",
    "match": [
      "read replica"
    ],
    "short": "A read-only copy of an RDS DB instance that receives changes through asynchronous replication and takes read queries off the primary.",
    "more": "You create replicas yourself; RDS does not add them automatically. A replica can be in another Region, and you can promote it to a standalone instance, for example for disaster recovery.",
    "ex": "Reports overload the primary. The customer adds a read replica and points the reporting tool at its endpoint, so the primary's CPU drops and the reports show data a few seconds old.",
    "vs": "A Multi-AZ standby is synchronous, serves no reads and takes over automatically. A read replica serves reads, can lag and must be promoted by hand.",
    "test": "Read scaling means read replicas, with possibly stale reads. A replica does not fix slow writes or a missing index, and RDS does not fail over to it automatically.",
    "see": [
      "asynchronous-replication",
      "replica-lag",
      "multi-az",
      "aurora-replica"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "devops": "less",
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:read-replica"
    ]
  },
  {
    "id": "replica-lag",
    "term": "Replica lag",
    "topic": "databases",
    "match": [
      "replica lag",
      "ReplicaLag"
    ],
    "short": "How many seconds a read replica is behind its source, shown in CloudWatch as the `ReplicaLag` metric.",
    "more": "Lag grows when the replica cannot apply changes as fast as the source makes them: a burst of writes, one huge transaction, or a replica with a smaller instance class or slower storage than the source.",
    "ex": "`ReplicaLag` climbs to 900 seconds every night during a batch `UPDATE` of millions of rows on the source, then falls back to 0. Splitting the batch into smaller transactions keeps lag low.",
    "test": "Growing lag: compare the source's write load with the replica's size and storage, and look for long transactions. Aurora Replicas share storage with the writer and usually lag far less.",
    "see": [
      "read-replica",
      "asynchronous-replication",
      "db-instance-class",
      "aurora-replica"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:replica-lag"
    ]
  },
  {
    "id": "rds",
    "term": "RDS",
    "full": "Amazon Relational Database Service",
    "topic": "databases",
    "match": [
      "RDS",
      "Amazon RDS"
    ],
    "short": "The AWS managed service for relational databases such as MySQL, PostgreSQL, MariaDB, Oracle, SQL Server and Db2, where AWS runs the servers, patching and backups.",
    "more": "Each database server is a DB instance with an instance class, storage and an endpoint name. You tune it with parameter groups and reach it inside a VPC through security groups.",
    "ex": "Typical RDS cases: a connection timeout (security group or route), `Too many connections`, `storage-full`, high CPU from one query, and a static parameter waiting for a reboot.",
    "test": "Know the split: AWS handles hardware, patching and automated backups; the customer handles queries, connections, parameters and access rules. Aurora belongs to the RDS family but stores data differently.",
    "see": [
      "aurora",
      "multi-az",
      "parameter-group",
      "shared-responsibility"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:rds"
    ]
  },
  {
    "id": "db-instance-class",
    "term": "DB instance class",
    "full": "RDS",
    "topic": "databases",
    "local": true,
    "match": [
      "DB instance class",
      "instance class"
    ],
    "short": "The size of an RDS DB instance, meaning its CPU, memory and network capacity, with names like `db.r6g.large` or `db.t3.micro`.",
    "more": "Memory matters most for databases: it holds cached data and sets the default for `max_connections`. Scaling up means modifying the instance to a larger class.",
    "ex": "MySQL on a `db.t3.micro` allows only a few dozen connections by default. Moving to a class with more memory raises that default and keeps more data in memory.",
    "test": "Too many connections, constant disk reads or replica lag can all come from an undersized class. A bigger class helps a real load, but not a connection leak or a missing index.",
    "see": [
      "max-connections",
      "rds",
      "replica-lag"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:db-instance-class"
    ]
  },
  {
    "id": "parameter-group",
    "term": "Parameter group",
    "full": "DB parameter group",
    "topic": "databases",
    "match": [
      "DB parameter group",
      "parameter group"
    ],
    "short": "A named set of database engine settings, such as `max_connections`, that you attach to one or more RDS DB instances.",
    "more": "The default parameter group cannot be changed: create a custom group, edit it and associate it with the instance. Dynamic parameters apply at once; static ones wait for a reboot, and so does a newly associated group.",
    "ex": "The default group is read-only, so a customer creates `prod-mysql`, raises `max_connections` in it, associates it with the instance and reboots so the new group takes effect.",
    "test": "Setting not in effect: check which group the instance uses and look for `pending-reboot`. A parameter group never causes a network timeout, so it is the wrong place to look for one.",
    "see": [
      "static-parameter",
      "dynamic-parameter",
      "pending-reboot",
      "max-connections"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:parameter-group"
    ]
  },
  {
    "id": "static-parameter",
    "term": "Static parameter",
    "full": "RDS",
    "topic": "databases",
    "match": [
      "static parameter"
    ],
    "short": "An RDS engine parameter whose new value takes effect only after you reboot the DB instance.",
    "more": "Until the reboot the instance shows `pending-reboot`, and RDS does not reboot for you, not even in the maintenance window. On PostgreSQL, `max_connections` and `rds.logical_replication` are static.",
    "ex": "A customer sets `rds.logical_replication` to 1 for an AWS DMS task, but change data capture still fails. The instance shows `pending-reboot`; after a reboot, logical replication works.",
    "vs": "A dynamic parameter takes effect immediately, with no reboot.",
    "test": "New value not in effect: check the parameter's apply type and look for `pending-reboot`. Static means planning a reboot, which briefly interrupts the database.",
    "see": [
      "dynamic-parameter",
      "pending-reboot",
      "parameter-group"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:static-parameter"
    ]
  },
  {
    "id": "dynamic-parameter",
    "term": "Dynamic parameter",
    "full": "RDS",
    "topic": "databases",
    "match": [
      "dynamic parameter"
    ],
    "short": "An RDS engine parameter whose new value takes effect right away, without a reboot.",
    "more": "The console applies changes to dynamic parameters immediately. On MySQL, `max_connections` is dynamic, so raising it needs no restart.",
    "ex": "A MySQL customer raises `max_connections` from 150 to 300 in their custom parameter group, and new connections above 150 succeed at once, with no reboot.",
    "vs": "A static parameter needs a reboot, and the instance shows `pending-reboot` until then.",
    "test": "Dynamic applies at once; static needs a reboot. The same parameter can differ by engine: `max_connections` is dynamic in MySQL and static in PostgreSQL.",
    "see": [
      "static-parameter",
      "parameter-group",
      "max-connections"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:dynamic-parameter"
    ]
  },
  {
    "id": "pending-reboot",
    "term": "pending-reboot",
    "full": "RDS parameter group status",
    "topic": "databases",
    "match": [
      "pending-reboot"
    ],
    "short": "The parameter group status RDS shows when a change waits for a reboot, because a static parameter changed or a different parameter group was associated.",
    "more": "RDS does not reboot the instance by itself to clear it, not even in the next maintenance window. The new values apply only after someone reboots the DB instance.",
    "ex": "Two weeks after a change, the console still shows `pending-reboot` for the instance's parameter group, because the customer expected the maintenance window to apply it. Only a reboot does.",
    "test": "`pending-reboot` means the new values are not active yet. Plan a reboot in a quiet period.",
    "see": [
      "static-parameter",
      "parameter-group"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:pending-reboot"
    ]
  },
  {
    "id": "automated-backups",
    "term": "Automated backups",
    "full": "RDS",
    "topic": "databases",
    "local": true,
    "match": [
      "automated backup",
      "automated backup retention period",
      "backup retention period",
      "automated retention",
      "backup window"
    ],
    "short": "Daily RDS storage snapshots plus transaction logs, kept for a backup retention period of 0 to 35 days, that make point-in-time recovery possible.",
    "more": "RDS takes the snapshot during a daily backup window that you choose or RDS assigns. Retention 0 turns automated backups off, and with them point-in-time recovery. They are deleted with the instance unless you choose to retain them.",
    "ex": "A customer needs a year of backups for an audit. Automated retention stops at 35 days, so they keep manual snapshots or use AWS Backup for the long-term copies.",
    "test": "Point-in-time recovery needs automated backups, with retention above 0. Longer than 35 days needs manual snapshots or AWS Backup. Backups run only while the instance is `available`, so not while it is `storage-full`.",
    "see": [
      "pitr",
      "db-snapshot",
      "aws-backup",
      "transaction-log",
      "rpo"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:automated-backups"
    ]
  },
  {
    "id": "db-snapshot",
    "term": "Snapshot",
    "full": "storage backup",
    "topic": "databases",
    "local": true,
    "match": [
      "DB snapshot",
      "manual snapshot",
      "snapshot"
    ],
    "short": "A point-in-time backup of a whole storage volume or database, such as an RDS DB instance or a Redshift cluster, taken on a schedule or by hand.",
    "more": "In RDS, automated snapshots expire with the backup retention period, while manual snapshots stay until you delete them, even after the instance is deleted. Restoring an RDS snapshot always creates a new DB instance.",
    "ex": "Before a risky schema change, a customer takes a manual snapshot. The change goes wrong, so they restore the snapshot to a new instance and point the application at its endpoint.",
    "vs": "Point-in-time recovery restores to any second within the retention period. A snapshot restores to the one moment it was taken.",
    "test": "Long-term or before-a-change backup: manual snapshot or AWS Backup. An RDS restore always creates a new instance with a new endpoint and never overwrites the original. A snapshot is a backup, not a replica, so it serves no traffic.",
    "see": [
      "automated-backups",
      "pitr",
      "aws-backup"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:db-snapshot"
    ]
  },
  {
    "id": "aws-backup",
    "term": "AWS Backup",
    "topic": "databases",
    "match": [
      "AWS Backup"
    ],
    "short": "A managed AWS service that backs up resources such as RDS, DynamoDB, EBS and EFS on a schedule and keeps each backup as long as its plan says.",
    "more": "A backup plan sets how often to back up and when to delete each backup, so long-term retention needs no scripts. For RDS, its backups are treated as manual snapshots.",
    "ex": "Auditors need a monthly backup of a database kept for seven years. A backup plan takes one on the first of each month and deletes it after seven years.",
    "vs": "RDS automated backups give point-in-time recovery but are kept for 35 days at most.",
    "test": "Long-term, scheduled or central backups across many resources point to AWS Backup. Recovery to any second in the last few days points to automated backups and point-in-time recovery.",
    "see": [
      "automated-backups",
      "db-snapshot",
      "pitr"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aws-backup"
    ]
  },
  {
    "id": "pitr",
    "term": "Point-in-time recovery",
    "full": "PITR",
    "topic": "databases",
    "match": [
      "point-in-time recovery",
      "PITR"
    ],
    "short": "A restore of a database to any second within the backup retention period, built from automated backups plus the transaction logs.",
    "more": "On RDS it always creates a new DB instance with a new endpoint and leaves the original untouched. The latest restorable time is usually about five minutes ago, because RDS uploads logs every five minutes. DynamoDB PITR is off until you turn it on, keeps up to 35 days and restores to a new table.",
    "ex": "A bad `DELETE` ran at 14:05. The customer restores to 14:04 as a new instance, then copies the lost rows back or points the application at the new instance.",
    "test": "PITR never rewinds the existing instance in place. The restored instance gets the default parameter group unless you choose one, so check its groups and security groups before use.",
    "see": [
      "automated-backups",
      "transaction-log",
      "db-snapshot",
      "rpo"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:pitr"
    ]
  },
  {
    "id": "deletion-protection",
    "term": "Deletion protection",
    "full": "RDS setting",
    "topic": "databases",
    "match": [
      "deletion protection"
    ],
    "short": "An RDS setting that blocks deleting a DB instance until someone turns the setting off.",
    "more": "It is on by default for DB instances created in the console. Turning it off is a quick modify with no outage. It does not protect the data inside the database from a bad `DELETE`.",
    "ex": "A cleanup script fails to delete an old RDS instance. Deletion protection is on, so the owner turns it off with a modify, and the delete then succeeds.",
    "test": "Cannot delete an instance: check deletion protection first. It has nothing to do with replication, lag or performance.",
    "see": [
      "rds",
      "db-snapshot"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:deletion-protection"
    ]
  },
  {
    "id": "storage-full",
    "term": "storage-full",
    "full": "RDS instance status",
    "topic": "databases",
    "match": [
      "storage-full"
    ],
    "short": "The critical RDS status of a DB instance that has used all its allocated storage and needs more storage before it works normally again.",
    "more": "Fix it by modifying the instance to more allocated storage. Then find what grew: data, logs, temporary files, or on PostgreSQL an unused replication slot holding write-ahead log files.",
    "ex": "Writes fail and the console shows `storage-full`. `FreeStorageSpace` fell to zero over two weeks as binary logs piled up, so the customer adds storage and shortens log retention.",
    "test": "`storage-full`: add storage now, then prevent a repeat with storage autoscaling and a CloudWatch alarm on `FreeStorageSpace`. Rebooting, Multi-AZ or a password change do not help, and storage can grow but never shrink.",
    "see": [
      "storage-autoscaling",
      "freestoragespace",
      "transaction-log",
      "cloudwatch"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:storage-full"
    ]
  },
  {
    "id": "storage-autoscaling",
    "term": "Storage autoscaling",
    "full": "RDS",
    "topic": "databases",
    "match": [
      "storage autoscaling"
    ],
    "short": "An RDS feature that adds storage automatically when free space runs low, up to a maximum storage threshold that you set.",
    "more": "It acts when free space stays at 10 percent or less of allocated storage for five minutes, and not while an earlier storage change is still being optimized. Adding storage causes no downtime.",
    "ex": "A customer sets a maximum of 1,000 GiB on a 200 GiB instance. When free space falls to 20 GiB, RDS adds storage, and an alarm on `FreeStorageSpace` warns the team as well.",
    "test": "Prevent `storage-full` with autoscaling plus a `FreeStorageSpace` alarm. Autoscaling cannot help once the maximum is reached, or when a bulk load fills the disk faster than storage can grow.",
    "see": [
      "storage-full",
      "freestoragespace"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:storage-autoscaling"
    ]
  },
  {
    "id": "freestoragespace",
    "term": "FreeStorageSpace",
    "full": "RDS CloudWatch metric",
    "topic": "databases",
    "match": [
      "FreeStorageSpace"
    ],
    "short": "The CloudWatch metric for the free storage left on an RDS DB instance, in bytes.",
    "more": "The trend shows how fast storage fills and roughly when it will run out. Set an alarm well before zero.",
    "ex": "On a 200 GB instance, an alarm fires when `FreeStorageSpace` drops below 20 GB, giving the team time to add storage or clean up before the instance reaches `storage-full`.",
    "test": "Storage trouble on RDS: check `FreeStorageSpace` first. A steady decline points to data or log growth; a sudden drop points to a bulk load or large temporary files from a heavy query.",
    "see": [
      "storage-full",
      "storage-autoscaling",
      "cloudwatch"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:freestoragespace"
    ]
  },
  {
    "id": "max-connections",
    "term": "max_connections",
    "full": "engine parameter",
    "topic": "databases",
    "match": [
      "max_connections",
      "Too many connections"
    ],
    "short": "The engine parameter that caps how many client connections a database accepts at once, with an RDS default that grows with the instance class's memory.",
    "more": "Past the limit, MySQL refuses new clients with error 1040, `Too many connections`, and PostgreSQL with `sorry, too many clients already`. The `DatabaseConnections` metric shows how close you are.",
    "ex": "Hundreds of Lambda functions each open their own connection, and the app logs `Too many connections`. RDS Proxy pools them into a few database connections, and the errors stop.",
    "test": "Fixes, in order: pool and reuse connections (RDS Proxy), close idle or leaked ones, then raise `max_connections` or move to a class with more memory. Multi-AZ adds no connections. On PostgreSQL the change needs a reboot.",
    "see": [
      "connection-pooling",
      "rds-proxy",
      "databaseconnections",
      "db-instance-class",
      "static-parameter"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:max-connections"
    ]
  },
  {
    "id": "connection-pooling",
    "term": "Connection pooling",
    "topic": "databases",
    "match": [
      "connection pooling",
      "pool connections",
      "pool of connections"
    ],
    "short": "Keeping a set of open database connections and lending them to requests, instead of opening a new connection for every request.",
    "more": "Opening a connection costs time and server memory. A pool reuses a small number of connections for many clients, and it can live in the application, in a tool such as PgBouncer, or in RDS Proxy.",
    "ex": "A web app opened a new MySQL connection per request and hit `max_connections` at peak. With a pool of 20 connections per app server, the same traffic needs far fewer connections.",
    "test": "Many short connections, such as from Lambda functions, or `Too many connections` errors: the first answer is connection pooling, often with RDS Proxy.",
    "see": [
      "rds-proxy",
      "max-connections",
      "connection-leak",
      "lambda"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:connection-pooling"
    ]
  },
  {
    "id": "databaseconnections",
    "term": "DatabaseConnections",
    "full": "RDS CloudWatch metric",
    "topic": "databases",
    "match": [
      "DatabaseConnections"
    ],
    "short": "The Amazon RDS CloudWatch metric that counts the client network connections open to a DB instance.",
    "more": "Compare it with `max_connections` to see how close the instance is to refusing clients. It leaves out some sessions, such as the engine's own ones and sessions whose network connection is gone, so the database can hold a few more sessions than it shows.",
    "ex": "Every day at 09:00 a fleet of Lambda functions starts, and DatabaseConnections jumps from 40 to 900, until MySQL refuses new clients with `Too many connections`.",
    "test": "Rising and falling with traffic: real load, so pool connections or raise the limit. Rising while traffic falls, and dropping only when the app restarts: a connection leak.",
    "see": [
      "max-connections",
      "connection-pooling",
      "connection-leak",
      "rds-proxy"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:databaseconnections"
    ]
  },
  {
    "id": "connection-leak",
    "term": "Connection leak",
    "topic": "databases",
    "match": [
      "connection leak"
    ],
    "short": "A bug in which application code opens database connections but never closes them or returns them to its pool.",
    "more": "Leaked connections sit idle but still count against `max_connections` until the server closes idle ones, for example after MySQL's `wait_timeout`, or the application restarts. A missing close call on an error path is a common cause.",
    "ex": "A code path forgets to close its connection when a query fails. Each failure leaves one idle connection behind, and a few hours later new clients get `Too many connections`.",
    "vs": "Real load raises connections and lowers them again as traffic falls. A leak only climbs, whatever the traffic does.",
    "test": "Connections that keep rising while traffic is flat or falling, and drop only when the app restarts, point to a leak. Fix the code; a bigger instance only delays the errors.",
    "see": [
      "databaseconnections",
      "max-connections",
      "connection-pooling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:connection-leak"
    ]
  },
  {
    "id": "rds-proxy",
    "term": "RDS Proxy",
    "full": "Amazon RDS Proxy",
    "topic": "databases",
    "match": [
      "RDS Proxy"
    ],
    "short": "A managed connection pooler in front of an RDS or Aurora database that keeps a pool of database connections and shares them among many clients.",
    "more": "It cuts connection load, queues clients when all connections are busy, and keeps client connections open during a failover, which shortens the outage. It must be in the same VPC as the database and cannot be publicly accessible.",
    "ex": "A Lambda function scales to 1,000 concurrent runs, each opening a connection, and the database hits `max_connections`. Pointing the function at the RDS Proxy endpoint keeps database connections steady.",
    "test": "RDS Proxy answers Lambda or other bursty, short-lived connections and slow failover recovery. It does not encrypt snapshots, replicate data or convert SQL to NoSQL. Clients can sign in to it with IAM authentication.",
    "see": [
      "connection-pooling",
      "max-connections",
      "failover",
      "lambda"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:rds-proxy"
    ]
  },
  {
    "id": "rds-public-access",
    "term": "Public access",
    "full": "RDS setting",
    "topic": "databases",
    "local": true,
    "match": [
      "public access setting",
      "public accessibility setting",
      "public access"
    ],
    "short": "The RDS setting, `PubliclyAccessible` in the API, that decides whether the endpoint name resolves to a public IP address that clients outside the VPC can reach.",
    "more": "With it on, the endpoint resolves to the private address inside the VPC and the public one outside. Clients outside also need public subnets routed to an internet gateway and a security group rule that allows them.",
    "ex": "A developer at home times out connecting to RDS. Public access is off and the instance sits in private subnets, so they connect through a VPN or from an EC2 instance in the VPC.",
    "test": "Connection timeout to RDS: check the security group, routes and network ACLs, and for clients outside the VPC, public access plus a public subnet. A parameter group or backup setting never causes a timeout.",
    "see": [
      "security-group",
      "subnet",
      "internet-gateway",
      "route-table"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:rds-public-access"
    ]
  },
  {
    "id": "database-port",
    "term": "Database port",
    "topic": "databases",
    "match": [
      "database port"
    ],
    "short": "The TCP port a database engine listens on, by default 3306 for MySQL and MariaDB, 5432 for PostgreSQL and 1433 for SQL Server; Aurora uses the same ports.",
    "more": "You can choose another port when you create the instance. The security group must allow the port the instance actually uses, from the client's address or security group.",
    "ex": "An app server times out on port 5432. The database's security group allows only 3306, copied from a MySQL setup, so an inbound rule for 5432 from the app server's security group fixes it.",
    "test": "A timeout on the database port means traffic is blocked: check the security group inbound rule for that port, then network ACLs and routes. RDS does not answer ping, so test the port itself with `nc -zv` or `telnet`.",
    "see": [
      "port",
      "security-group",
      "tcp"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:database-port"
    ]
  },
  {
    "id": "iam-db-auth",
    "term": "IAM database authentication",
    "full": "RDS and Aurora",
    "topic": "databases",
    "local": true,
    "match": [
      "IAM authentication",
      "IAM database authentication"
    ],
    "short": "Signing in to RDS MySQL, MariaDB or PostgreSQL, or to Aurora, with a short-lived token made from IAM credentials instead of a database password.",
    "more": "The application requests a token, valid for 15 minutes, and uses it as the password. An IAM policy that allows `rds-db:connect` for that database user grants access.",
    "ex": "`aws rds generate-db-auth-token --hostname mydb.abc123.us-east-1.rds.amazonaws.com --port 3306 --username app_user` prints a token that the app sends as its password.",
    "test": "It replaces database passwords; it does not fix storage, performance or network problems. New connections that fail after working for a while often reuse an expired token.",
    "see": [
      "iam",
      "iam-policy",
      "rds"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:iam-db-auth"
    ]
  },
  {
    "id": "database-insights",
    "term": "Database Insights",
    "full": "CloudWatch Database Insights",
    "topic": "databases",
    "match": [
      "CloudWatch Database Insights",
      "Database Insights",
      "Performance Insights",
      "database load"
    ],
    "short": "The CloudWatch tool that breaks database load down by SQL statement, wait event, host and user, and that replaced the Performance Insights dashboard in mid-2026. The Performance Insights API still works (as of December 2026).",
    "more": "Database load counts average active sessions: how many sessions are running or waiting at each moment. As of December 2026, the main AWS page says Standard mode is the default (one AWS overview page says Advanced); Advanced mode adds execution plans, lock analysis and per-query statistics.",
    "ex": "CPU on RDS for PostgreSQL sits at 100 percent. Database Insights shows one `SELECT` causing most of the load, mostly on CPU, and `EXPLAIN` on that statement shows a sequential scan.",
    "test": "Which SQL causes the load: Database Insights. Operating system detail per process: Enhanced Monitoring. Who changed the instance: CloudTrail. Configuration history: AWS Config.",
    "see": [
      "wait-event",
      "enhanced-monitoring",
      "explain",
      "cloudwatch"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:database-insights"
    ]
  },
  {
    "id": "wait-event",
    "term": "Wait event",
    "topic": "databases",
    "match": [
      "wait event"
    ],
    "short": "The name of the thing a database session is waiting for, such as a disk read, a row lock or the client.",
    "more": "Database Insights groups load by wait event, so the biggest slice shows where time goes. Every active session is either running on CPU or in a wait.",
    "ex": "Load on RDS for PostgreSQL is mostly `IO:DataFileRead`: sessions wait for pages that are not in memory. Mostly `Lock:transactionid`: sessions wait for row locks held by other transactions.",
    "test": "Read the top wait: CPU points to heavy queries, often missing indexes; I/O reads point to too little memory or big scans; lock waits point to long or conflicting transactions.",
    "see": [
      "database-insights",
      "db-lock",
      "sequential-scan"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:wait-event"
    ]
  },
  {
    "id": "enhanced-monitoring",
    "term": "Enhanced Monitoring",
    "full": "RDS",
    "topic": "databases",
    "match": [
      "Enhanced Monitoring"
    ],
    "short": "An RDS feature that collects operating system metrics, including CPU and memory per process, from an agent on the DB instance.",
    "more": "Standard CloudWatch metrics such as `CPUUtilization` come from the hypervisor, the layer that runs the virtual machine; Enhanced Monitoring sees inside the instance. It sends its data to CloudWatch Logs, in the `RDSOSMetrics` log group.",
    "ex": "The database feels slow but `CPUUtilization` looks moderate. Enhanced Monitoring's process list shows the engine using most of the CPU and free memory nearly gone.",
    "vs": "Database Insights shows which SQL and waits cause the load. Enhanced Monitoring shows what the operating system and its processes are doing.",
    "test": "SQL-level question: Database Insights. Operating system or process question: Enhanced Monitoring.",
    "see": [
      "database-insights",
      "cloudwatch"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:enhanced-monitoring"
    ]
  },
  {
    "id": "aurora",
    "term": "Aurora",
    "full": "Amazon Aurora",
    "topic": "databases",
    "match": [
      "Aurora",
      "Amazon Aurora"
    ],
    "short": "AWS's MySQL- and PostgreSQL-compatible database in the RDS family, whose instances share one cluster volume with six copies of the data across three Availability Zones.",
    "more": "A cluster has one writer and up to 15 Aurora Replicas. Because the replicas read the same storage, they lag little, and failover typically completes within 30 seconds when a replica exists.",
    "ex": "An app writes through the cluster endpoint and runs reports through the reader endpoint. When the writer fails, Aurora promotes a replica and the cluster endpoint follows it.",
    "test": "Aurora durability: 6 copies across 3 Availability Zones in one cluster volume. Writes go to the cluster endpoint, reads to the reader endpoint. Without a replica, a writer failure means waiting for that instance to recover.",
    "see": [
      "cluster-volume",
      "aurora-replica",
      "cluster-endpoint",
      "reader-endpoint"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "aws-support-prep:aurora"
    ]
  },
  {
    "id": "cluster-volume",
    "term": "Cluster volume",
    "full": "Aurora storage",
    "topic": "databases",
    "match": [
      "cluster volume"
    ],
    "short": "Aurora's shared storage, one volume per cluster that keeps six copies of the data across three Availability Zones and that every instance reads.",
    "more": "It grows automatically. It keeps working for writes after losing two copies and for reads after losing three, so losing an Availability Zone loses no data.",
    "ex": "Adding an Aurora Replica is quick even for a large database, because the new instance attaches to the existing cluster volume instead of copying the data.",
    "vs": "An RDS read replica has its own storage and receives changes through replication. All instances of an Aurora cluster read one shared volume.",
    "test": "Six copies across three Availability Zones is built into Aurora storage, not a setting to turn on. It keeps data durable, but fast failover still needs a replica.",
    "see": [
      "aurora",
      "aurora-replica",
      "availability-zone"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cluster-volume"
    ]
  },
  {
    "id": "aurora-writer",
    "term": "Writer",
    "full": "Aurora primary DB instance",
    "topic": "databases",
    "local": true,
    "match": [
      "current writer",
      "the writer"
    ],
    "short": "The one instance in an Aurora cluster that accepts writes, also called the primary DB instance, while all others are read-only Aurora Replicas.",
    "more": "If the writer fails, Aurora promotes a replica to be the new writer. Which instance is the writer can change, so applications should not hard-code an instance name.",
    "ex": "After a failover, `aurora-instance-1` is a replica and `aurora-instance-2` is the writer. An app that writes to `aurora-instance-1` through its instance endpoint now gets errors, because that instance is read-only.",
    "test": "Write to the cluster endpoint, which always points to the current writer. An instance endpoint stays with one instance, whatever its role.",
    "see": [
      "cluster-endpoint",
      "instance-endpoint",
      "aurora-replica",
      "failover"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aurora-writer"
    ]
  },
  {
    "id": "aurora-replica",
    "term": "Aurora Replica",
    "topic": "databases",
    "match": [
      "Aurora Replica"
    ],
    "short": "A read-only instance in an Aurora cluster that reads the shared cluster volume, serves read traffic and is the failover target for the writer.",
    "more": "A cluster can have up to 15. Because replicas read the same storage instead of replaying changes into their own copy, their lag is usually well under 100 milliseconds.",
    "ex": "A customer adds two Aurora Replicas in other Availability Zones. Reports now go through the reader endpoint, and if the writer fails, Aurora promotes one of them.",
    "vs": "An RDS read replica has its own storage, can lag for seconds or more and needs a manual promote. An Aurora Replica shares storage and is an automatic failover target.",
    "test": "Aurora high availability needs at least one Aurora Replica, ideally in another Availability Zone. Replicas serve reads through the reader endpoint.",
    "see": [
      "aurora",
      "reader-endpoint",
      "read-replica",
      "cluster-volume"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aurora-replica"
    ]
  },
  {
    "id": "cluster-endpoint",
    "term": "Cluster endpoint",
    "full": "Aurora writer endpoint",
    "topic": "databases",
    "local": true,
    "match": [
      "cluster endpoint",
      "cluster (writer) endpoint",
      "writer endpoint"
    ],
    "short": "The Aurora DNS name that always points to the cluster's current writer, used for all writes and for reads that must see the latest data.",
    "more": "After a failover Aurora moves the name to the new writer, so the application only has to reconnect. The name contains `cluster-`, as in `mydbcluster.cluster-c7tj4example.us-east-1.rds.amazonaws.com`.",
    "ex": "An app writes to the cluster endpoint. The writer fails, a replica is promoted, and after reconnecting the app writes again without any configuration change.",
    "vs": "The reader endpoint balances connections across Aurora Replicas. An instance endpoint points to one instance, which may stop being the writer.",
    "test": "Writes that must survive a failover: the cluster (writer) endpoint. Apps that cache DNS too long can keep reaching the old writer, now read-only, so keep DNS caching short.",
    "see": [
      "reader-endpoint",
      "instance-endpoint",
      "aurora-writer",
      "ttl"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cluster-endpoint"
    ]
  },
  {
    "id": "reader-endpoint",
    "term": "Reader endpoint",
    "full": "Aurora",
    "topic": "databases",
    "match": [
      "reader endpoint"
    ],
    "short": "The Aurora DNS name that spreads read-only connections across the cluster's Aurora Replicas, with `cluster-ro-` in its name.",
    "more": "It balances connections, not single queries, so a long-lived connection stays on one replica. If the cluster has no replicas, it connects to the writer.",
    "ex": "A reporting tool uses the reader endpoint of a cluster with three replicas. New connections land on different replicas, but a pool that opens all its connections at startup can stay unevenly spread for hours.",
    "vs": "The cluster endpoint always reaches the writer and accepts writes. The reader endpoint is for reads.",
    "test": "Reads: reader endpoint. Writes: cluster endpoint. Uneven load across replicas usually comes from long-lived connections, because balancing happens per connection.",
    "see": [
      "cluster-endpoint",
      "aurora-replica",
      "connection-pooling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:reader-endpoint"
    ]
  },
  {
    "id": "instance-endpoint",
    "term": "Instance endpoint",
    "full": "Aurora",
    "topic": "databases",
    "match": [
      "instance endpoint"
    ],
    "short": "The DNS name of one specific instance in an Aurora cluster, which stays with that instance even when a failover changes its role.",
    "more": "It is meant for diagnosis and tuning, such as running a heavy query on a chosen replica. Applications should normally use the cluster and reader endpoints.",
    "ex": "An app writes through the instance endpoint of the current writer. After a failover that instance is a replica, and the app's writes fail until someone changes the connection string.",
    "test": "Trap answer for writes: the instance endpoint of the current writer. It works only until the first failover; the cluster endpoint follows the writer.",
    "see": [
      "cluster-endpoint",
      "reader-endpoint",
      "aurora-writer"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:instance-endpoint"
    ]
  },
  {
    "id": "dynamodb",
    "term": "DynamoDB",
    "full": "Amazon DynamoDB",
    "topic": "databases",
    "match": [
      "DynamoDB",
      "Amazon DynamoDB"
    ],
    "short": "AWS's serverless NoSQL database for key-value and document data, which finds items by primary key with fast responses at any scale.",
    "more": "You read and write through an API, not database connections. Throughput depends on the capacity mode, on-demand or provisioned, and DynamoDB spreads items across partitions by partition key.",
    "ex": "A game stores player profiles with `player_id` as partition key. `GetItem` by `player_id` answers in milliseconds whether the table holds a thousand items or a billion.",
    "test": "Most DynamoDB cases are about keys and capacity: throttling from a hot partition key, capacity unit math, the 400 KB item limit, and which index or read consistency to use.",
    "see": [
      "partition-key",
      "ddb-capacity-mode",
      "hot-partition",
      "nosql"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:dynamodb"
    ]
  },
  {
    "id": "nosql",
    "term": "NoSQL",
    "topic": "databases",
    "match": [
      "NoSQL"
    ],
    "short": "A family of databases that do not use relational tables and SQL joins, such as key-value, document, wide-column and graph stores.",
    "more": "They give up joins and flexible queries for simple access patterns that scale out easily. DynamoDB is AWS's main NoSQL key-value database.",
    "ex": "A shopping cart is read and written by `cart_id` millions of times a day, which fits a key-value store such as DynamoDB. A monthly sales report with joins fits a SQL database better.",
    "test": "Choose by access pattern: known lookups by key at huge scale point to NoSQL; ad hoc queries, joins and complex transactions point to a relational database. Nothing converts SQL to NoSQL automatically.",
    "see": [
      "dynamodb",
      "sql",
      "relational-database",
      "data-warehouse"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:nosql"
    ]
  },
  {
    "id": "ddb-item",
    "term": "Item",
    "full": "DynamoDB record",
    "topic": "databases",
    "local": true,
    "match": [
      "DynamoDB item",
      "item size"
    ],
    "short": "One record in a DynamoDB table, like a row, made of attributes and identified by its primary key, with a maximum size of 400 KB (as of December 2026).",
    "more": "The 400 KB includes attribute names as well as values. Item size also sets the cost of each read and write, because capacity units are charged per 4 KB read or 1 KB written, rounded up.",
    "ex": "An app fails to save a document with embedded images because the item passes 400 KB. The images go to Amazon S3, and the item keeps their S3 keys.",
    "test": "Item over 400 KB: move the large part to S3 and keep a pointer in the item. Long attribute names add size, and cost, to every item.",
    "see": [
      "rcu",
      "wcu",
      "s3",
      "dynamodb"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-item"
    ]
  },
  {
    "id": "partition-key",
    "term": "Partition key",
    "topic": "databases",
    "match": [
      "partition key"
    ],
    "short": "The value whose hash decides where data goes: the partition that stores a DynamoDB item, or the shard that receives a Kinesis record. Equal keys always land together.",
    "more": "A good key has many distinct values that requests use evenly, such as a user ID. A key with few values, like a date, crowds traffic onto a few partitions or shards.",
    "ex": "With `device_id` as partition key, a million devices spread across many partitions. With `date`, every write of the day lands on one partition and throttles.",
    "vs": "The sort key orders items that share a partition key and allows range queries, but it does not choose the partition.",
    "test": "Throttling while the table has spare capacity: look at the partition key first. Fix it with a key that has many distinct values, or add a random suffix to spread writes.",
    "see": [
      "ddb-sort-key",
      "hot-partition",
      "high-cardinality",
      "dynamodb"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:partition-key"
    ]
  },
  {
    "id": "ddb-partition",
    "term": "Partition",
    "full": "DynamoDB storage unit",
    "topic": "databases",
    "local": true,
    "match": [
      "partition"
    ],
    "short": "A slice of a DynamoDB table's storage and throughput that DynamoDB manages for you, holding the items whose partition key hashes to it.",
    "more": "DynamoDB adds partitions as a table grows and manages them for you. Each one serves at most 3,000 read units and 1,000 write units per second.",
    "ex": "A like counter stored in one item gets 2,000 updates per second. One item can take at most 1,000 writes per second, so the updates throttle although the table has far more capacity.",
    "vs": "In Athena, Glue and Hive, a partition is a folder of data for one column value, such as a date. A DynamoDB partition is internal storage that you never touch.",
    "test": "Limits apply per partition, not per table. Throttling with spare table capacity means traffic is concentrated on a few partitions, so look at the partition key.",
    "see": [
      "partition-key",
      "hot-partition",
      "adaptive-capacity",
      "hive-partition"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-partition"
    ]
  },
  {
    "id": "ddb-sort-key",
    "term": "Sort key",
    "full": "DynamoDB range key",
    "topic": "databases",
    "local": true,
    "match": [
      "sort key"
    ],
    "short": "The optional second part of a DynamoDB primary key, which orders the items that share a partition key.",
    "more": "Partition key plus sort key must be unique, and `Query` can ask for a range, such as one customer's orders in March, returned in sort key order.",
    "ex": "Table `Orders` has partition key `customer_id` and sort key `order_date`. A `Query` for `customer_id = 42` with `order_date` between `2026-03-01` and `2026-03-31` returns that customer's March orders by date.",
    "vs": "The partition key picks the partition. A Redshift sort key is a different thing: it orders rows on disk to speed up scans.",
    "test": "Many items per partition key, read in order or by range: add a sort key. An LSI gives the same partition key a different sort key.",
    "see": [
      "partition-key",
      "lsi",
      "gsi"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-sort-key"
    ]
  },
  {
    "id": "ddb-secondary-index",
    "term": "Secondary index",
    "full": "DynamoDB",
    "topic": "databases",
    "match": [
      "secondary index"
    ],
    "short": "A copy of selected table attributes, organized by a different key, that lets you query DynamoDB by something other than the table's primary key.",
    "more": "DynamoDB keeps it up to date automatically. There are two kinds: a global secondary index (GSI) and a local secondary index (LSI).",
    "ex": "Table `Orders` has partition key `order_id`. To list orders by customer, the team adds a GSI with partition key `customer_id` and runs `Query` against the index.",
    "test": "Added to an existing table, any key, eventually consistent: GSI. Same partition key, defined at table creation, strongly consistent reads possible: LSI.",
    "see": [
      "gsi",
      "lsi",
      "partition-key"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-secondary-index"
    ]
  },
  {
    "id": "ddb-scan",
    "term": "Scan",
    "full": "DynamoDB operation",
    "topic": "databases",
    "code": true,
    "local": true,
    "match": [
      "Scan"
    ],
    "short": "The DynamoDB operation that reads every item in a table or index, page by page, and can filter the results afterwards.",
    "more": "A filter removes items only after they are read, so a scan uses read capacity for everything it reads. As the table grows, scans get slower and costlier, and a large scan can throttle other requests.",
    "ex": "Finding one customer's orders with a `Scan` and a filter on `customer_id` reads all ten million orders to return twelve.",
    "vs": "`Query` reads only the items with one partition key value, from the table or from an index.",
    "test": "Frequent lookups by an attribute that is not the key: add a GSI and use `Query`, not `Scan`. Scans suit rare exports or one-off jobs.",
    "see": [
      "gsi",
      "partition-key",
      "rcu"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-scan"
    ]
  },
  {
    "id": "gsi",
    "term": "GSI",
    "full": "Global secondary index",
    "topic": "databases",
    "match": [
      "GSI",
      "global secondary index"
    ],
    "short": "A DynamoDB index whose partition key and optional sort key can differ from the table's, and which you can add or delete at any time.",
    "more": "DynamoDB updates it asynchronously, so reads from a GSI are always eventually consistent. In provisioned mode it has its own read and write capacity, and a GSI short of write capacity throttles writes to the table.",
    "ex": "Writes to a table throttle although the table has spare write capacity. Its GSI has much less write capacity than the table, and raising the GSI's capacity stops the throttling.",
    "vs": "An LSI keeps the table's partition key, must be created with the table and supports strongly consistent reads.",
    "test": "Index added after the table exists: GSI. Strongly consistent reads from the index: not possible with a GSI. Give a GSI at least the table's write capacity.",
    "see": [
      "lsi",
      "ddb-secondary-index",
      "gsi-back-pressure",
      "eventually-consistent-read",
      "wcu"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:gsi"
    ]
  },
  {
    "id": "lsi",
    "term": "LSI",
    "full": "Local secondary index",
    "topic": "databases",
    "match": [
      "LSI",
      "local secondary index"
    ],
    "short": "A DynamoDB index that keeps the table's partition key but uses a different sort key, and that you can only define when you create the table.",
    "more": "It shares the table's capacity and supports strongly consistent reads. A table can have up to five. With an LSI, all items that share one partition key value are limited to 10 GB.",
    "ex": "Table `Orders` with partition key `customer_id` and sort key `order_date` adds an LSI on `total`, so one `Query` returns a customer's orders sorted by amount.",
    "vs": "A GSI can use any partition key, can be added at any time and is eventually consistent only.",
    "test": "Need an index on an existing table: it cannot be an LSI. Writes failing with `ItemCollectionSizeLimitExceededException` mean one partition key value passed 10 GB in a table with an LSI.",
    "see": [
      "gsi",
      "ddb-sort-key",
      "strongly-consistent-read"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:lsi"
    ]
  },
  {
    "id": "gsi-back-pressure",
    "term": "GSI back pressure",
    "full": "DynamoDB",
    "topic": "databases",
    "local": true,
    "match": [
      "GSI back pressure",
      "back pressure"
    ],
    "short": "DynamoDB throttling writes to a table because one of its global secondary indexes cannot keep up with the index updates those writes cause.",
    "more": "Every table write that changes indexed attributes also writes to each affected GSI, which has its own capacity and partitions. If a GSI runs short, DynamoDB throttles the table write, and the exception names the index in its `ResourceArn`.",
    "ex": "A table has 2,000 WCU but its GSI only 200. At 500 writes per second the table writes throttle, although the table uses a quarter of its capacity.",
    "vs": "A hot partition throttles because traffic crowds onto a few key values of the table itself. Back pressure comes from an index, even when table traffic is evenly spread.",
    "test": "Table writes throttled while table capacity is spare and keys are evenly spread: check the GSIs. Give each GSI at least the table's write capacity and a well-spread partition key.",
    "see": [
      "gsi",
      "hot-partition",
      "wcu",
      "throttling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:gsi-back-pressure"
    ]
  },
  {
    "id": "strongly-consistent-read",
    "term": "Strongly consistent read",
    "topic": "databases",
    "local": true,
    "match": [
      "strongly consistent",
      "strong consistency"
    ],
    "short": "A read that always returns the latest committed data, including a write that finished a moment before.",
    "more": "In DynamoDB you ask for it by setting `ConsistentRead` to true on `GetItem`, `Query` or `Scan`. It costs one full RCU per 4 KB and works on tables and LSIs, not on GSIs or streams.",
    "ex": "A checkout reads stock right after an update. A strongly consistent read sees the new count; an eventually consistent read could still show the old number for a moment.",
    "vs": "An eventually consistent read, the DynamoDB default, costs half as much but may return slightly old data.",
    "test": "Need read-after-write accuracy in DynamoDB: strongly consistent reads on the table or an LSI. A GSI cannot provide them. Cost: 1 RCU per 4 KB, double the eventually consistent price.",
    "see": [
      "eventually-consistent-read",
      "rcu",
      "lsi",
      "gsi"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:strongly-consistent-read"
    ]
  },
  {
    "id": "eventually-consistent-read",
    "term": "Eventually consistent read",
    "topic": "databases",
    "local": true,
    "match": [
      "eventually consistent",
      "eventual consistency"
    ],
    "short": "A read that may return slightly old data just after a write, because the copies catch up a moment later.",
    "more": "It is the DynamoDB default and costs half a strongly consistent read, so one RCU covers two per second for items up to 4 KB. Reads from GSIs and streams are always eventually consistent.",
    "ex": "A user renames their profile, and the next page, which reads with the default setting, briefly shows the old name. Setting `ConsistentRead` to true on that read fixes it.",
    "vs": "A strongly consistent read always returns the latest data but costs twice as much and is not available on GSIs.",
    "test": "Cheaper reads that tolerate a short delay: eventually consistent. Trap: Amazon S3 is not eventually consistent for objects; it gives strong read-after-write consistency, so stale S3 reads are rarely the right answer.",
    "see": [
      "strongly-consistent-read",
      "rcu",
      "gsi"
    ],
    "topics": [
      "databases",
      "web"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:eventually-consistent-read"
    ],
    "imp": {
      "support": "less"
    }
  },
  {
    "id": "ddb-capacity-mode",
    "term": "Capacity mode",
    "full": "DynamoDB",
    "topic": "databases",
    "local": true,
    "match": [
      "capacity mode"
    ],
    "short": "The DynamoDB setting that decides how you pay for and manage throughput: on-demand, billed per request, or provisioned, with set reads and writes per second.",
    "more": "On-demand is the default and the recommended mode. You can switch an existing table between modes, with limits on how often you switch to on-demand.",
    "ex": "A startup launches with unknown traffic and picks on-demand. A year later traffic is steady and predictable, so they switch to provisioned with auto scaling to lower the cost.",
    "test": "Unknown, spiky or new workload: on-demand. Steady, predictable load: provisioned with auto scaling, usually cheaper. Reserved capacity and table classes are cost options, not capacity modes.",
    "see": [
      "ddb-on-demand",
      "ddb-provisioned",
      "ddb-reserved-capacity"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-capacity-mode"
    ]
  },
  {
    "id": "ddb-on-demand",
    "term": "On-demand mode",
    "full": "DynamoDB capacity mode",
    "topic": "databases",
    "local": true,
    "match": [
      "on-demand mode",
      "on-demand"
    ],
    "short": "The default DynamoDB capacity mode, which bills per read and write request and scales without capacity planning.",
    "more": "It instantly handles up to double the previous traffic peak; going beyond double within 30 minutes can still throttle. You can set a maximum throughput per table to cap cost.",
    "ex": "A news app's traffic swings between quiet nights and busy mornings. On-demand serves both and bills only for the requests made, with no capacity to tune.",
    "test": "Unknown or spiky traffic, or a new app: on-demand. Throttling in on-demand mode, often as `ThrottlingException`, means a hot partition, a jump far above the previous peak, or a maximum throughput the customer set.",
    "see": [
      "ddb-capacity-mode",
      "ddb-provisioned",
      "hot-partition",
      "throttling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-on-demand"
    ]
  },
  {
    "id": "ddb-provisioned",
    "term": "Provisioned mode",
    "full": "DynamoDB capacity mode",
    "topic": "databases",
    "local": true,
    "match": [
      "provisioned capacity",
      "provisioned mode"
    ],
    "short": "The DynamoDB capacity mode in which you set read and write capacity units per second and pay for them whether you use them or not.",
    "more": "Auto scaling moves capacity toward a target utilization but reacts in minutes, not seconds, and burst capacity absorbs only short spikes. Requests above capacity fail with `ProvisionedThroughputExceededException`, which the AWS SDKs retry automatically.",
    "ex": "A table has 1,000 WCU with auto scaling. A batch import doubles writes within seconds, so requests throttle for a few minutes until auto scaling raises capacity, and SDK retries succeed.",
    "test": "Steady, predictable traffic: provisioned with auto scaling, usually cheaper than on-demand. Throttling while total consumption is far below provisioned capacity is a hot partition, not too little capacity.",
    "see": [
      "rcu",
      "wcu",
      "ddb-on-demand",
      "hot-partition"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-provisioned"
    ]
  },
  {
    "id": "rcu",
    "term": "RCU",
    "full": "Read capacity unit",
    "topic": "databases",
    "match": [
      "RCU",
      "read capacity unit",
      "read unit"
    ],
    "short": "The DynamoDB unit of read throughput: one strongly consistent read per second of an item up to 4 KB, or two eventually consistent reads.",
    "more": "Item size rounds up to the next 4 KB. Transactional reads cost twice as much. On-demand tables bill read request units with the same sizes.",
    "ex": "A strongly consistent read of a 6 KB item: 6 / 4 = 1.5, rounded up to 2 RCUs. 100 such reads per second need 200 RCUs, or 100 if eventually consistent.",
    "test": "Round the item size up to a multiple of 4 KB, then divide by 4; eventually consistent halves the result. One partition serves at most 3,000 read units per second.",
    "see": [
      "wcu",
      "strongly-consistent-read",
      "eventually-consistent-read",
      "hot-partition"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:rcu"
    ]
  },
  {
    "id": "wcu",
    "term": "WCU",
    "full": "Write capacity unit",
    "topic": "databases",
    "match": [
      "WCU",
      "write capacity unit",
      "write unit"
    ],
    "short": "The DynamoDB unit of write throughput: one write per second of an item up to 1 KB.",
    "more": "Item size rounds up to the next 1 KB, so a 3.5 KB item costs 4 WCUs per write. Transactional writes cost twice as much, and every GSI that holds the item uses write capacity too.",
    "ex": "An app writes 50 items per second, each 2.2 KB. Each write rounds up to 3 KB, so the table needs 50 x 3 = 150 WCUs.",
    "test": "Round the item size up to whole KB: that is the WCU cost per write. One partition serves at most 1,000 write units per second, whatever the table's total.",
    "see": [
      "rcu",
      "ddb-provisioned",
      "hot-partition",
      "gsi"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:wcu"
    ]
  },
  {
    "id": "hot-partition",
    "term": "Hot partition",
    "full": "DynamoDB",
    "topic": "databases",
    "local": true,
    "match": [
      "hot partition",
      "hot partition key"
    ],
    "short": "A DynamoDB partition that gets far more traffic than the others, usually because many requests use the same partition key value.",
    "more": "One partition serves at most 3,000 read units and 1,000 write units per second. Adaptive capacity shifts unused capacity to busy partitions but cannot pass those limits, so one popular key can throttle while the table is mostly idle.",
    "ex": "A flash sale sends most reads to one product's key. Requests throttle with the reason `TableReadKeyRangeThroughputExceeded` although the table uses a fraction of its capacity, and CloudWatch Contributor Insights shows that key on top.",
    "test": "Throttled while consumed capacity is far below provisioned: hot partition. Fix the key design (more distinct values or a random suffix) and cache hot reads; adding capacity alone does not help.",
    "see": [
      "partition-key",
      "adaptive-capacity",
      "high-cardinality",
      "throttling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hot-partition"
    ]
  },
  {
    "id": "adaptive-capacity",
    "term": "Adaptive capacity",
    "full": "DynamoDB",
    "topic": "databases",
    "match": [
      "adaptive capacity"
    ],
    "short": "A DynamoDB feature, always on at no cost, that lets busy partitions use capacity that other partitions leave unused.",
    "more": "It also isolates very busy items onto their own partitions. It cannot push one partition above 3,000 read units or 1,000 write units per second, or the table above its total capacity.",
    "ex": "One key needs 900 writes per second, more than its partition's even share of the table, while other keys sit idle, and adaptive capacity serves it. At 1,500 writes per second on that key, requests throttle.",
    "test": "Adaptive capacity smooths uneven traffic, but it does not fix a single hot key above the per-partition limits. That needs a better partition key.",
    "see": [
      "hot-partition",
      "partition-key"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:adaptive-capacity"
    ]
  },
  {
    "id": "high-cardinality",
    "term": "High cardinality",
    "full": "many distinct values",
    "topic": "databases",
    "match": [
      "higher-cardinality",
      "high-cardinality"
    ],
    "short": "A key or column with many distinct values, such as a user ID, rather than a few, such as a status or a yes or no flag.",
    "more": "A high-cardinality partition key spreads requests across many DynamoDB partitions, so no single partition reaches its limit. For SQL indexes, a high-cardinality column usually gives a more selective filter.",
    "ex": "Partitioning orders by `status`, with 5 values, overloads a few partitions. Partitioning by `order_id`, with millions of values, spreads the load evenly.",
    "test": "Hot partition: suspect a low-cardinality partition key, or one value that most requests use. The fix is a higher-cardinality key that requests use evenly.",
    "see": [
      "cardinality",
      "partition-key",
      "hot-partition",
      "selective-filter"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:high-cardinality"
    ]
  },
  {
    "id": "ddb-reserved-capacity",
    "term": "Reserved capacity",
    "full": "DynamoDB",
    "topic": "databases",
    "local": true,
    "match": [
      "reserved capacity"
    ],
    "short": "A DynamoDB billing discount in which you commit to a fixed amount of provisioned read and write capacity for a set term in exchange for a lower price.",
    "more": "It covers only provisioned capacity on tables in the Standard table class, not on-demand or Standard-IA tables, and you cannot cancel it.",
    "ex": "A customer runs a table at a steady 10,000 RCU all year. Reserved capacity for that baseline lowers the bill, and auto scaling handles the peaks above it.",
    "test": "Reserved capacity is a billing commitment, not a capacity mode. It does not suit a new app with unknown, spiky traffic, which calls for on-demand.",
    "see": [
      "ddb-provisioned",
      "ddb-capacity-mode",
      "ddb-table-class"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-reserved-capacity"
    ]
  },
  {
    "id": "ddb-table-class",
    "term": "Standard-IA table class",
    "full": "DynamoDB",
    "topic": "databases",
    "match": [
      "Standard-IA table class",
      "table class"
    ],
    "short": "A DynamoDB table class with lower storage prices and higher read and write prices, meant for tables where storage is the main cost.",
    "more": "The default is the Standard class, and you can change a table's class later. The class changes prices only, not performance, capacity or consistency.",
    "ex": "An order-history table holds years of old orders that are rarely read. Moving it to Standard-IA cuts the storage bill.",
    "test": "Table class is a cost choice: storage-heavy and rarely read means Standard-IA. It never fixes throttling or capacity planning.",
    "see": [
      "ddb-capacity-mode",
      "ddb-reserved-capacity"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ddb-table-class"
    ]
  },
  {
    "id": "dynamodb-streams",
    "term": "DynamoDB Streams",
    "topic": "databases",
    "match": [
      "DynamoDB Streams"
    ],
    "short": "A time-ordered log of item-level changes in a DynamoDB table, kept for 24 hours, that other code can read and react to.",
    "more": "Each change appears once, in order for each item. A common use is a Lambda function triggered by the stream, for example to update a search index or send a notification.",
    "ex": "When an order item changes to `SHIPPED`, a Lambda function reading the table's stream sends the customer an email.",
    "vs": "AWS DMS change data capture reads a relational database's transaction log. DynamoDB Streams is the DynamoDB feature for change events.",
    "test": "React to DynamoDB changes: DynamoDB Streams with Lambda. Records disappear after 24 hours, so a consumer that stops for longer loses changes.",
    "see": [
      "dynamodb",
      "lambda",
      "pipe-cdc"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:dynamodb-streams"
    ]
  },
  {
    "id": "dms",
    "term": "DMS",
    "full": "AWS Database Migration Service",
    "topic": "databases",
    "match": [
      "DMS",
      "AWS DMS"
    ],
    "short": "The AWS service that copies data between databases, such as from on-premises Oracle to Aurora PostgreSQL, while the source stays in use.",
    "more": "A task does a full load, copying the existing data, then change data capture (CDC) to apply ongoing changes until the application switches to the target. A replication instance runs the task and needs network access to both databases.",
    "ex": "A customer moves MySQL to Aurora with a full load and CDC task. Once the full load finishes, CDC keeps the target in sync, and the app switches over in a short maintenance break.",
    "test": "Ongoing replication in DMS is CDC from the source transaction log, so the source must keep those logs long enough. DMS moves data, not code such as stored procedures.",
    "see": [
      "pipe-cdc",
      "transaction-log",
      "replication"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:dms"
    ]
  },
  {
    "id": "aws-config",
    "term": "AWS Config",
    "topic": "databases",
    "match": [
      "AWS Config"
    ],
    "short": "The AWS service that records the configuration of your resources over time and checks it against rules you define.",
    "more": "It answers what a resource looked like and when it changed, such as a security group rule. It does not show database queries or performance.",
    "ex": "An RDS instance's security group lost an inbound rule last week. AWS Config's history shows the old and new rule, and CloudTrail shows who made the API call.",
    "vs": "CloudTrail records API calls: who did what, and when. AWS Config records the resulting configuration and whether it follows your rules.",
    "test": "What changed in a resource's configuration: AWS Config. Who called the API: CloudTrail. Which SQL causes the load: Database Insights.",
    "see": [
      "cloudtrail",
      "security-group",
      "database-insights"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aws-config"
    ]
  },
  {
    "id": "acid",
    "term": "ACID",
    "full": "Atomic, consistent, isolated, durable",
    "topic": "databases",
    "match": [
      "ACID"
    ],
    "short": "Four promises of a transaction: all or nothing, the rules hold, no half-finished work of others is visible, and a committed change survives a crash.",
    "more": "The database keeps the last promise by writing each change to its log before it says \"committed\".",
    "ex": "A bank transfer takes 50 from one account and adds it to another. If the server crashes in between, neither happens.",
    "test": "Explain each letter with one example. The question behind it is often: what happens to my order if the server crashes right now?",
    "see": [
      "transaction",
      "transaction-log",
      "isolation-level"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:acid"
    ]
  },
  {
    "id": "isolation-level",
    "term": "Isolation level",
    "topic": "databases",
    "match": [
      "isolation level",
      "Read Committed",
      "Repeatable Read"
    ],
    "short": "How much a transaction sees of the changes that others commit while it runs.",
    "more": "PostgreSQL, SQL Server and Oracle start with Read Committed: each statement sees what is committed at that moment. In SQL Server, a read also waits for open changes by default. MySQL starts with Repeatable Read: the whole transaction sees one picture.",
    "ex": "A report adds up stock and orders in two queries. On Read Committed, a sale in between makes the two numbers disagree. On Repeatable Read in PostgreSQL or MySQL, both see the same moment. SQL Server needs Snapshot for that.",
    "vs": "A lock makes others wait. An isolation level decides what you see.",
    "test": "\"The numbers do not match when we run it during the day\" can be a question about this.",
    "see": [
      "transaction",
      "db-lock",
      "lost-update"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:isolation-level"
    ]
  },
  {
    "id": "lost-update",
    "term": "Lost update",
    "topic": "databases",
    "match": [
      "lost update"
    ],
    "short": "Two users read the same value, both change it, and the second write replaces the first.",
    "ex": "Two requests read 100 credits. One writes 70, the other writes 50. The 30 are forgotten.",
    "test": "Let the database calculate: `SET credits = credits - 50`. Or lock the row first with `SELECT ... FOR UPDATE`.",
    "see": [
      "isolation-level",
      "transaction"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:lost-update"
    ]
  },
  {
    "id": "primary-key",
    "term": "Primary key",
    "topic": "databases",
    "match": [
      "primary key"
    ],
    "short": "The column, or group of columns, that names one row. It is unique and never empty.",
    "ex": "`orders.id` is 88121 for exactly one order.",
    "vs": "A foreign key points to a row in another table. In DynamoDB, the primary key is the partition key, plus the sort key if there is one.",
    "test": "Snowflake records a primary key on normal tables but does not enforce it, so duplicates are possible there.",
    "see": [
      "foreign-key",
      "partition-key",
      "db-index"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "solutions": "less"
    },
    "from": [
      "support-db:primary-key"
    ]
  },
  {
    "id": "foreign-key",
    "term": "Foreign key",
    "topic": "databases",
    "match": [
      "foreign key"
    ],
    "short": "A column that must point to an existing row in another table. The database refuses any other value, but accepts an empty one (NULL).",
    "more": "PostgreSQL does not create an index on that column for you. Without one, deleting a customer has to read the whole orders table.",
    "ex": "`orders.customer_id` holds the ID of a real customer, or NULL.",
    "test": "Turn them off or create them later for a big load, then check the data when you turn them on.",
    "see": [
      "primary-key",
      "db-index"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "solutions": "less"
    },
    "from": [
      "support-db:foreign-key"
    ]
  },
  {
    "id": "normalization",
    "term": "Normalization",
    "topic": "databases",
    "local": true,
    "match": [
      "normalization",
      "normalized"
    ],
    "short": "Store each fact once, in the table where it belongs, and connect the tables with keys.",
    "ex": "The customer's address is in `customers`, not in every order. When they move, one row changes.",
    "vs": "Reports and warehouses often copy facts on purpose, so that they need fewer joins.",
    "test": "Explain it with a spreadsheet that repeats an address 40 times. You do not need to recite the normal forms.",
    "see": [
      "relational-database",
      "sql-join",
      "data-warehouse"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "less",
      "solutions": "less"
    },
    "from": [
      "support-db:normalization"
    ]
  },
  {
    "id": "clustered-index",
    "term": "Clustered index",
    "topic": "databases",
    "match": [
      "clustered index"
    ],
    "short": "The table itself, stored in the order of one index.",
    "more": "MySQL's InnoDB always does this with the primary key. SQL Server does it for the primary key too, unless you say otherwise. PostgreSQL does not: its rows and indexes are separate.",
    "ex": "In InnoDB, a lookup by another index finds the primary key first and then goes to the table with it.",
    "test": "In InnoDB, a long primary key makes every other index bigger, and a random one makes inserts slower.",
    "see": [
      "primary-key",
      "db-index"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:clustered-index"
    ]
  },
  {
    "id": "composite-index",
    "term": "Composite index",
    "full": "An index on several columns",
    "topic": "databases",
    "match": [
      "composite index",
      "multicolumn index"
    ],
    "short": "One index on several columns, sorted by the first one, then by the second.",
    "ex": "`(account_id, created_at)` goes straight to one account, with its rows already in order of time.",
    "test": "Put the column with `=` first, then the one for sorting or ranges. An index on `(a, b)` helps little if the query filters only on `b`.",
    "see": [
      "db-index",
      "covering-index",
      "explain"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-db:composite-index"
    ]
  },
  {
    "id": "covering-index",
    "term": "Covering index",
    "topic": "databases",
    "match": [
      "covering index",
      "index-only scan"
    ],
    "short": "An index that holds every column a query needs, so the database does not have to read the table.",
    "ex": "A query asks only for `created_at` of one account. The index `(account_id, created_at)` has both.",
    "test": "In PostgreSQL it works well only if vacuum keeps up. Look for `Heap Fetches` in the plan.",
    "see": [
      "composite-index",
      "explain",
      "pg-vacuum"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:covering-index"
    ]
  },
  {
    "id": "planner-statistics",
    "term": "Planner statistics",
    "topic": "databases",
    "match": [
      "planner statistics",
      "table statistics",
      "row estimate"
    ],
    "short": "What the database knows about its data, from samples: how many rows, how many different values, which ones are common.",
    "more": "The planner uses them to guess how many rows each step returns, and chooses the plan by that guess.",
    "ex": "After a big load it still expects 1 row for today and gets 200,000. It chooses a plan that is fine for 1 row.",
    "test": "Compare estimated and actual rows in the plan. Far apart? Run `ANALYZE` first.",
    "see": [
      "explain",
      "sequential-scan",
      "cardinality"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-db:planner-statistics"
    ]
  },
  {
    "id": "n-plus-1-query",
    "term": "N+1 queries",
    "topic": "databases",
    "local": true,
    "match": [
      "N+1"
    ],
    "short": "A page runs one query for a list, and then one more for every item in it.",
    "ex": "1,200 projects lead to 1,201 queries. Each takes 0.1 ms in the database and 2.4 ms on the way.",
    "vs": "In a data center, N+1 means one spare unit. It has nothing to do with this.",
    "test": "The page is slow, but no single query is. Count the queries per page.",
    "see": [
      "sql-join",
      "connection-pooling"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:n-plus-1-query"
    ]
  },
  {
    "id": "idle-in-transaction",
    "term": "Idle in transaction",
    "topic": "databases",
    "match": [
      "idle in transaction",
      "idle in a transaction"
    ],
    "short": "A session that started a transaction and now does nothing. It keeps its locks until it commits or rolls back.",
    "more": "`pg_cancel_backend` does not help, because no statement is running. `pg_terminate_backend` ends the session and undoes its changes.",
    "ex": "Someone runs an `UPDATE` in a tool, gets a phone call, and never commits. Everyone who needs those rows waits.",
    "test": "The usual start of a long line of waiting sessions. `idle_in_transaction_session_timeout` limits it.",
    "see": [
      "db-lock",
      "head-blocker",
      "transaction"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-db:idle-in-transaction"
    ]
  },
  {
    "id": "head-blocker",
    "term": "Head blocker",
    "topic": "databases",
    "match": [
      "head blocker",
      "blocking session"
    ],
    "short": "The session at the start of a line of waiting sessions. It blocks others and waits for nobody.",
    "ex": "140 requests wait for a migration, and the migration waits for a report. The report is the head blocker.",
    "test": "Follow \"who waits for whom\" until you reach a session that waits for nobody. In PostgreSQL use `pg_blocking_pids`, in SQL Server `blocking_session_id`.",
    "see": [
      "db-lock",
      "idle-in-transaction",
      "deadlock"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-db:head-blocker"
    ]
  },
  {
    "id": "ddl",
    "term": "DDL",
    "full": "Data definition language",
    "topic": "databases",
    "match": [
      "DDL",
      "schema change"
    ],
    "short": "Statements that change the structure, such as `CREATE TABLE` and `ALTER TABLE`, and not the rows.",
    "more": "In MySQL each of them commits by itself. In PostgreSQL most of them can be undone together with their transaction.",
    "ex": "`ALTER TABLE orders ADD COLUMN note text;` is quick, but it needs the table alone for a moment.",
    "test": "It waits behind a long query, and everyone else waits behind it. Use `lock_timeout` and try again.",
    "see": [
      "db-lock",
      "transaction",
      "db-migration"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-db:ddl"
    ]
  },
  {
    "id": "pg-vacuum",
    "term": "Vacuum",
    "full": "PostgreSQL's cleanup of old row versions",
    "topic": "databases",
    "match": [
      "autovacuum",
      "dead rows",
      "dead tuples"
    ],
    "short": "PostgreSQL keeps the old version of a changed row. Vacuum later marks it as free space.",
    "more": "It runs by itself in the background (autovacuum). It usually does not make the file smaller. It lets new rows use the space.",
    "ex": "A table has 2 million live rows and 11 million dead ones, because an old transaction still needs them.",
    "vs": "In Redshift, `VACUUM` also sorts the rows again. In Snowflake, there is nothing like it to run.",
    "test": "If it runs but removes nothing, look for the oldest open transaction and for unused replication slots.",
    "see": [
      "table-bloat",
      "idle-in-transaction",
      "replication-slot"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:pg-vacuum"
    ]
  },
  {
    "id": "table-bloat",
    "term": "Bloat",
    "topic": "databases",
    "match": [
      "bloat"
    ],
    "short": "Space in a table or index that is full of dead rows or empty gaps, so every query reads more pages than it needs.",
    "ex": "A table grows from 14 MB to 54 MB with the same number of live rows.",
    "test": "Remove the reason first, then decide if a rebuild is worth it. `VACUUM FULL` blocks the table while it works.",
    "see": [
      "pg-vacuum"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:table-bloat"
    ]
  },
  {
    "id": "db-checkpoint",
    "term": "Checkpoint (database)",
    "topic": "databases",
    "local": true,
    "match": [
      "checkpoint"
    ],
    "short": "A point up to which all changes are safely written from memory to the data files.",
    "more": "After a crash, it repeats the log from the last checkpoint on. PostgreSQL does one at least every 5 minutes by default.",
    "ex": "PostgreSQL spreads this writing over most of the 5 minutes, so that other work stays fast. `checkpoints are occurring too frequently` in its log is a hint to raise `max_wal_size`.",
    "vs": "A checkpoint in Spark or Flink saves the state of a job, not database pages.",
    "test": "Fewer checkpoints mean less writing, but a longer start after a crash.",
    "see": [
      "transaction-log"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:db-checkpoint"
    ]
  },
  {
    "id": "logical-replication",
    "term": "Logical replication",
    "topic": "databases",
    "match": [
      "logical replication"
    ],
    "short": "Copies the changes of chosen tables as rows, so that the two servers can have different versions.",
    "ex": "Moving from PostgreSQL 14, which reached end of life on November 12, 2026, to 18 with only minutes of downtime.",
    "vs": "Physical (streaming) replication copies the whole server byte by byte, and both sides need the same major version.",
    "test": "It does not copy schema changes, and it does not keep sequences up to date. Both are classic reasons for trouble on the day of the switch.",
    "see": [
      "replication",
      "cutover",
      "pipe-cdc"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:logical-replication"
    ]
  },
  {
    "id": "replication-slot",
    "term": "Replication slot",
    "topic": "databases",
    "match": [
      "replication slot"
    ],
    "short": "PostgreSQL's promise to keep every change until one certain reader has received it.",
    "ex": "A trial of a copy tool ended nine days ago. Its slot stayed, and the change log grew to 760 GB.",
    "test": "Disk full, but the tables are small? Look for inactive slots. `max_slot_wal_keep_size` sets a limit.",
    "see": [
      "replication",
      "transaction-log",
      "storage-full"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-db:replication-slot"
    ]
  },
  {
    "id": "cutover",
    "term": "Cutover",
    "topic": "databases",
    "match": [
      "cutover"
    ],
    "short": "The moment when the users move from the old system to the new one.",
    "more": "Before it: rehearse, compare the data, decide how you would go back. During it: stop writes, wait until the last change has arrived, set the counters, move the app.",
    "ex": "Sunday, 02:00: ten minutes read-only, then the app connects to the new database.",
    "test": "Name the way back. After the first new order on the new side, going back would lose it.",
    "see": [
      "dms",
      "logical-replication",
      "pipe-cdc"
    ],
    "topics": [
      "databases",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "devops": "less",
      "solutions": "less"
    },
    "from": [
      "support-db:cutover"
    ]
  },
  {
    "id": "backfill",
    "term": "Backfill",
    "topic": "databases",
    "match": [
      "backfill"
    ],
    "short": "Filling in old data afterwards, for example a new column for rows that already exist.",
    "ex": "Update 80 million rows in batches of 5,000, with a commit after each batch and a pause if a replica falls behind.",
    "test": "Ask: can it be stopped and started again? One huge `UPDATE` cannot.",
    "see": [
      "db-migration",
      "transaction"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-db:backfill"
    ]
  },
  {
    "id": "statement-timeout",
    "term": "Statement timeout",
    "topic": "databases",
    "match": [
      "statement timeout",
      "statement_timeout"
    ],
    "short": "A limit after which the database stops a statement by itself.",
    "more": "In PostgreSQL it is off by default, and the time a statement waits for a lock counts too.",
    "ex": "The web server gives up after 60 seconds, so the database limit is set to 55. Then no forgotten query keeps running.",
    "vs": "`lock_timeout` limits only the waiting for a lock.",
    "test": "Several layers have a timeout. Find out which one ended the request before you change any.",
    "see": [
      "db-lock",
      "idle-in-transaction"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-db:statement-timeout"
    ]
  },
  {
    "id": "data-corruption",
    "term": "Data corruption",
    "topic": "databases",
    "match": [
      "data corruption",
      "corrupted page",
      "invalid page"
    ],
    "short": "Data on the disk that no longer is what the database wrote, usually because of hardware, storage or a file copy that was cut off.",
    "ex": "`invalid page in block 0 of relation` for one table, while all other tables work.",
    "test": "Keep a copy first. An index can be built again. A table has to come from a replica or a backup. Repair tools that delete pages are the last resort.",
    "see": [
      "db-snapshot",
      "replication"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:data-corruption"
    ]
  },
  {
    "id": "tempdb",
    "term": "tempdb",
    "topic": "databases",
    "match": [
      "tempdb"
    ],
    "short": "SQL Server's shared work space for temporary tables, sorts and old row versions. It is created again at every start.",
    "ex": "One report sorts a huge table and fills it. Queries of other people fail too.",
    "test": "Find the session that uses it. A restart empties it, but the same query will fill it again.",
    "see": [
      "storage-full"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-db:tempdb"
    ]
  },
  {
    "id": "sql-exists",
    "term": "EXISTS and NOT EXISTS",
    "topic": "databases",
    "code": true,
    "match": [
      "NOT EXISTS",
      "EXISTS"
    ],
    "short": "Asks if at least one matching row is there, without joining it. It never multiplies rows.",
    "ex": "`SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);` lists customers without orders.",
    "vs": "`NOT IN` returns nothing at all if the list contains one NULL.",
    "test": "\"Find the ones without\" is a common SQL task: use `NOT EXISTS`, or `LEFT JOIN` with `IS NULL`.",
    "see": [
      "left-join",
      "sql-null",
      "join-fan-out"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-db:sql-exists"
    ]
  },
  {
    "id": "redis-rdb",
    "term": "RDB snapshot",
    "full": "Redis Database file",
    "topic": "databases",
    "match": [
      "RDB",
      "RDB snapshot",
      "dump.rdb"
    ],
    "short": "A Redis file that holds all the data as it was at one moment, written now and then by a background process.",
    "more": "Rules such as `save 60 1000` take a snapshot after 1,000 changes in 60 seconds. The file is compact and quick to load, but a crash loses whatever changed after the last snapshot.",
    "ex": "A cache that can be rebuilt from the database is fine with RDB alone.",
    "vs": "The AOF log records every write and loses far less; RDB loses minutes.",
    "test": "Know what is lost in a crash with RDB only.",
    "see": [
      "redis-aof"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:redis-rdb"
    ]
  },
  {
    "id": "redis-aof",
    "term": "AOF",
    "full": "Redis append only file",
    "topic": "databases",
    "match": [
      "AOF",
      "append only file",
      "appendfsync"
    ],
    "short": "A Redis log of every write command, replayed at start to rebuild the data.",
    "more": "`appendfsync` sets how often the log is flushed to disk: `always` (safest, slowest), `everysec` (the default, a crash loses about one second) or `no` (the operating system decides). Redis rewrites the log in the background when it grows too large.",
    "ex": "With both AOF and RDB on, Redis loads the AOF at restart, because it is the more complete copy.",
    "vs": "An RDB snapshot is smaller and faster to load, but loses more in a crash.",
    "test": "Know the three `appendfsync` settings and which is the default.",
    "see": [
      "redis-rdb"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:redis-aof"
    ]
  },
  {
    "id": "redis-sentinel",
    "term": "Redis Sentinel",
    "topic": "databases",
    "match": [
      "Redis Sentinel"
    ],
    "short": "Processes that watch a Redis primary and its replicas, promote a replica when the primary fails, and tell clients the new address.",
    "more": "Run at least three on separate machines. A quorum of Sentinels decides that the primary is down, and a majority must authorize the failover. Because copies are asynchronous, writes the old primary confirmed can be lost.",
    "ex": "`SENTINEL get-master-addr-by-name mymaster` returns the address of the current primary.",
    "vs": "Redis Cluster also fails over, and in addition splits the keys over several primaries.",
    "test": "Know why three Sentinels and not two, and what asynchronous copies can lose.",
    "see": [
      "redis-hash-slot",
      "asynchronous-replication"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:redis-sentinel"
    ]
  },
  {
    "id": "redis-hash-slot",
    "term": "Hash slot",
    "full": "Redis Cluster hash slot",
    "topic": "databases",
    "match": [
      "hash slot",
      "hash slots",
      "hash tag"
    ],
    "short": "One of the 16,384 parts that Redis Cluster splits the keys into. Each primary owns a range of slots.",
    "more": "A key's slot is CRC16 of the key, modulo 16,384. A command on several keys works only if they are in the same slot. A hash tag, the part of the key in braces, makes related keys share a slot.",
    "ex": "`user:{123}:profile` and `user:{123}:account` are in the same slot, because only `123` is hashed.",
    "test": "Know why a multi-key command can fail in a cluster, and how hash tags fix it.",
    "see": [
      "redis-sentinel",
      "consistent-hashing"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:redis-hash-slot"
    ]
  },
  {
    "id": "mongodb-replica-set",
    "term": "Replica set",
    "full": "MongoDB replica set",
    "topic": "databases",
    "local": true,
    "match": [
      "replica set",
      "replica sets"
    ],
    "short": "A group of MongoDB servers with the same data: one primary takes the writes, and the secondaries copy it.",
    "more": "If the members lose contact with the primary for 10 seconds, they elect a new one, which needs votes from a majority. A set can have up to 50 members, of which 7 vote. Nothing is written until the election ends.",
    "ex": "With three members, one can fail and the other two still form a majority.",
    "test": "Know what triggers an election and why a majority is needed.",
    "see": [
      "mongodb-shard-key",
      "failover"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:mongodb-replica-set"
    ]
  },
  {
    "id": "mongodb-shard-key",
    "term": "Shard key",
    "full": "MongoDB shard key",
    "topic": "databases",
    "match": [
      "shard key"
    ],
    "short": "The field or fields that decide which shard of a MongoDB cluster holds each document.",
    "more": "A good key has many different values, no very common value, and appears in most queries, which then go to one shard instead of all. A key that only grows, like a time, sends every insert to one shard; a hashed key spreads them. Since 5.0, `reshardCollection` changes the key.",
    "ex": "Sharding orders by `created_at` puts all new orders on the last shard.",
    "test": "Know the three qualities of a good shard key and why a growing key is bad.",
    "see": [
      "mongodb-replica-set",
      "hot-partition"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:mongodb-shard-key"
    ]
  },
  {
    "id": "cap-theorem",
    "term": "CAP theorem",
    "full": "Consistency, availability, partition tolerance",
    "topic": "databases",
    "match": [
      "CAP theorem"
    ],
    "short": "When the network splits the machines of a data system, it has to choose between answering every request and giving every reader the latest data.",
    "more": "Eric Brewer stated it. In 2012 he wrote that the usual \"pick two of three\" is misleading: splits are rare, so the choice only applies while one lasts.",
    "ex": "During a split, a bank balance should refuse a request rather than show an old value; a shopping cart can accept it and merge later.",
    "test": "Explain it with one example of each choice.",
    "see": [
      "read-write-quorum",
      "consistent-hashing"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:cap-theorem"
    ]
  },
  {
    "id": "consistent-hashing",
    "term": "Consistent hashing",
    "topic": "databases",
    "match": [
      "consistent hashing",
      "token ring",
      "virtual nodes"
    ],
    "short": "A way to place keys on servers so that adding or removing a server moves only a small part of the keys.",
    "more": "Servers and keys get places on one ring of hash values, and each key belongs to the next server on the ring. With hash modulo the number of servers, adding one server moves nearly every key. Virtual nodes give each server many places, so the load spreads evenly.",
    "ex": "Cassandra places its data on a token ring of this kind.",
    "test": "Say why hash modulo N is a problem when N changes.",
    "see": [
      "cap-theorem",
      "redis-hash-slot"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:consistent-hashing"
    ]
  },
  {
    "id": "read-write-quorum",
    "term": "Quorum",
    "full": "Read and write quorum",
    "topic": "databases",
    "local": true,
    "match": [
      "quorum",
      "QUORUM"
    ],
    "short": "The number of copies a write must reach, or a read must ask, before it counts as done.",
    "more": "With RF copies, a write that waits for W and a read that asks R overlap whenever W + R is more than RF, so the read sees the latest write. In Cassandra, `QUORUM` is a majority of the copies.",
    "ex": "Three copies: write to two and read from two, and every read reaches at least one copy with the newest write.",
    "test": "Work out W + R > RF for three copies.",
    "see": [
      "cap-theorem",
      "replication"
    ],
    "topics": [
      "databases"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "infra-bank-2026-12-23:read-write-quorum"
    ]
  }
]);
