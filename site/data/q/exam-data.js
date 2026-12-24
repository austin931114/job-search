// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// SQL and databases: isolation, indexes, duplicates and replicas.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xdb-01",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "In PostgreSQL, a report runs `SELECT sum(amount)` twice in one transaction, and the second sum is different. Which isolation level gives both the same data?",
    "o": [
      "`REPEATABLE READ`, which keeps one picture throughout",
      "`READ COMMITTED`, which hides changes that are not committed",
      "`READ UNCOMMITTED`, which reads all rows without waiting",
      "No level does it. The table has to be locked for the report"
    ],
    "a": [0],
    "e": "The default, Read Committed, takes a new picture of the data for each statement, so commits of others show up in between. Repeatable Read takes one at the first statement. A transaction that also writes must be ready to run again after an error.",
    "w": [
      "",
      "This is the default, and it is what you see here.",
      "PostgreSQL treats it like Read Committed.",
      "A lock would work, but it would hold up all others who write."
    ],
    "s": "https://www.postgresql.org/docs/current/transaction-iso.html",
    "from": ["exam-course-2026-12-23:xdb-01"]
  },
  {
    "id": "xdb-02",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "more", "data-ai": "less" },
    "q": "`email` has an index, but `SELECT * FROM users WHERE lower(email) = 'a@b.com'` reads the whole table. What helps?",
    "o": [
      "New statistics with `ANALYZE users`, so that the index is found",
      "`SET enable_seqscan = off`, so that the index has to be used",
      "An index on the expression: `CREATE INDEX ON users (lower(email))`",
      "The same index again, but unique: `CREATE UNIQUE INDEX ON users (email)`"
    ],
    "a": [2],
    "e": "The normal index is sorted by the stored text, and the query asks for a calculated one. An index on the expression stores exactly that value. The other way is to store all addresses in lower case and compare without the function.",
    "w": [
      "The planner knows the index. It doesn't fit this condition.",
      "An index that doesn't fit the condition can't look the value up, forced or not.",
      "",
      "It still holds the stored text, not the lower-case one."
    ],
    "s": "https://www.postgresql.org/docs/current/indexes-expressional.html",
    "from": ["exam-course-2026-12-23:xdb-02"]
  },
  {
    "id": "xdb-03",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "A search box runs `WHERE name LIKE '%lamp%'` on PostgreSQL. The normal index on `name` doesn't help. Why?",
    "o": [
      "It is too large to fit into the memory",
      "It can find a text only by how it starts",
      "It is never used for `LIKE`, only for `=`",
      "It is out of date and needs a `REINDEX`"
    ],
    "a": [1],
    "e": "A B-tree is sorted from the first letter, like a phone book, so it can't look up a text when the start is open. An index made with the extension `pg_trgm` can, because it holds groups of three letters. For real search, look at full-text search.",
    "w": [
      "The size isn't the reason. This index can't find a word in the middle.",
      "",
      "With a fixed start, such as `'lamp%'`, it can help. The database has to use the C locale, or the index needs `text_pattern_ops`.",
      "PostgreSQL updates the index with every change."
    ],
    "s": "https://www.postgresql.org/docs/current/indexes-types.html",
    "from": ["exam-course-2026-12-23:xdb-03"]
  },
  {
    "id": "xdb-04",
    "t": "sql",
    "topics": ["sql"],
    "roles": ["support", "data-ai", "analyst", "bi-ae"],
    "imp": { "support": "more", "data-ai": "more", "analyst": "less", "bi-ae": "less" },
    "q": "An import ran twice, and some customers are now in the table two or three times. What does this statement do in PostgreSQL?",
    "x": "DELETE FROM customers\nWHERE email IN (\n  SELECT email FROM customers\n  GROUP BY email\n  HAVING count(*) > 1\n);",
    "o": [
      "It deletes the extra rows and keeps one for each customer",
      "It deletes only the newest row of each of these customers",
      "It fails, because `HAVING` isn't allowed in an inner query",
      "It deletes every row of these customers"
    ],
    "a": [3],
    "e": "The inner query finds the addresses that occur more than once, and the outer one deletes every row that has them. To keep one, number the rows with `ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at DESC)` and delete those above 1. Run it as a `SELECT` first.",
    "w": [
      "Nothing in it says which row should stay.",
      "There is no order in it, so it knows no newest row.",
      "PostgreSQL allows it. MySQL refuses this statement, but for another reason: there, a `DELETE` can't read its own table in an inner query.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": ["exam-course-2026-12-23:xdb-04"]
  },
  {
    "id": "xdb-05",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "more", "data-ai": "less" },
    "q": "`EXPLAIN` shows a sequential scan for `WHERE status = 'done'`, although `status` has an index. 92 percent of all orders are done. Is something broken?",
    "o": [
      "Yes. The statistics are old, and `ANALYZE` brings the index back",
      "No. For most of a table, reading it all in one go is cheaper",
      "No. PostgreSQL uses an index only for numbers and dates",
      "Yes. The index is damaged and has to be built again"
    ],
    "a": [1],
    "e": "An index pays off when it leaves out most of the table. Here the database would have to visit nearly every page anyway, and one by one. For the few open orders, a partial index helps: `CREATE INDEX ... WHERE status <> 'done'`.",
    "w": [
      "With fresh numbers, the planner would choose the same plan.",
      "",
      "It uses indexes for text too.",
      "Nothing points to that. The plan is the sensible one for this query."
    ],
    "s": "https://www.postgresql.org/docs/current/using-explain.html",
    "from": ["exam-course-2026-12-23:xdb-05"]
  },
  {
    "id": "xdb-06",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "more", "data-ai": "less" },
    "q": "A table got 14 indexes over the years. Queries are fast, but the nightly import took a bit longer after each new index. Why?",
    "o": [
      "Each row makes the planner choose between 14 indexes",
      "Each new row has to be written into every index as well",
      "Each index locks the whole table while a row is added",
      "Each import builds all of the indexes again from zero"
    ],
    "a": [1],
    "e": "An index makes reading faster and writing slower, and it takes disk space and memory. `pg_stat_user_indexes` shows which ones no query uses. Those can go, unless they keep values unique or a replica needs them. For one large import, it can help to create the indexes afterwards.",
    "w": [
      "The planner chooses an index for finding rows, not for adding them.",
      "",
      "Adding a row doesn't lock the table for others.",
      "They are updated in place, one entry per row."
    ],
    "s": "https://www.postgresql.org/docs/current/indexes-intro.html",
    "from": ["exam-course-2026-12-23:xdb-06"]
  },
  {
    "id": "xdb-07",
    "t": "databases",
    "topics": ["databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "more", "data-ai": "less" },
    "q": "The primary database crashes, and its asynchronous replica takes over. The last order, which a customer already saw as confirmed, is gone. Why?",
    "o": [
      "The primary confirmed it before the replica had a copy",
      "The replica deleted it when it became the new primary",
      "The order was still in a transaction that was not committed",
      "The replica was set to read only, so it refused the order"
    ],
    "a": [0],
    "e": "With asynchronous replication, the primary answers `COMMIT` first and sends the change a moment later. A crash in between loses it. Synchronous replication waits for the replica: nothing confirmed is lost, but each commit takes longer.",
    "w": [
      "",
      "It never had this order, so it had nothing to delete.",
      "The customer saw it as confirmed, so the commit was done on the primary.",
      "A replica is read only for clients. It still takes changes from the primary."
    ],
    "s": "https://www.postgresql.org/docs/current/warm-standby.html",
    "from": ["exam-course-2026-12-23:xdb-07"]
  }
]);
