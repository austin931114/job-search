// Quiz questions, primary topic SQL. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sql-01",
    "t": "sql",
    "topics": [
      "sql",
      "databases",
      "analysis"
    ],
    "roles": [
      "analyst",
      "support",
      "dc-capacity",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "analyst": "more"
    },
    "q": "You need regions whose total sales exceed 1,000,000. Where does the condition `SUM(amount) > 1000000` go?",
    "o": [
      "In a HAVING clause, after GROUP BY",
      "In the WHERE clause, before GROUP BY",
      "In the ORDER BY clause",
      "In the SELECT list, as `SUM(amount > 1000000)`"
    ],
    "a": [
      0
    ],
    "e": "WHERE filters single rows before they are grouped, so it cannot see a group total. HAVING filters whole groups after GROUP BY and the aggregates have been computed. The PostgreSQL tutorial puts it this way: WHERE selects input rows before groups and aggregates are computed, HAVING selects group rows after.",
    "w": [
      "",
      "WHERE runs before grouping. An aggregate in WHERE is an error, because no group total exists yet.",
      "ORDER BY only sorts the output. It removes no rows.",
      "This sums a true or false test for each row. It returns a count of large rows, not a filter on the total."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-agg.html",
    "from": [
      "analyst-prep:sql-01",
      "aws-support-prep:db-19",
      "datacenter-ops-prep:an-07"
    ]
  },
  {
    "id": "sql-02",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "analyst": "more"
    },
    "q": "This query lists each customer and a number of orders. What does it show for Cara, who has no orders?\n\n`SELECT c.name, COUNT(*) AS n_orders FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.name;`",
    "x": "customers\nid | name\n1 | Ana\n2 | Ben\n3 | Cara\n\norders\nid | customer_id | status | amount\n10 | 1 | shipped | 40\n11 | 1 | returned | 25\n12 | 2 | pending | 60",
    "o": [
      "0",
      "1",
      "NULL",
      "Cara does not appear, because she has no orders"
    ],
    "a": [
      1
    ],
    "e": "The LEFT JOIN keeps Cara as one row with NULL in every orders column. `COUNT(*)` counts rows, so it counts that row and returns 1. `COUNT(o.id)` counts only non-null values and returns the 0 you want.",
    "w": [
      "0 is what `COUNT(o.id)` returns. `COUNT(*)` counts the joined row even though its orders columns are NULL.",
      "",
      "COUNT never returns NULL. It returns 0 for no values and counts rows otherwise.",
      "A LEFT JOIN keeps every row of the left table, so Cara is in the result. An inner JOIN would drop her."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-aggregate.html",
    "from": [
      "analyst-prep:sql-02"
    ]
  },
  {
    "id": "sql-05",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "q": "Four reps have scores 90, 90, 80, and 70. What does `RANK() OVER (ORDER BY score DESC)` give the rep with 80?",
    "o": [
      "3",
      "2",
      "1",
      "4"
    ],
    "a": [
      0
    ],
    "e": "RANK gives tied rows the same rank and then skips: 1, 1, 3, 4. DENSE_RANK gives tied rows the same rank without gaps: 1, 1, 2, 3. ROW_NUMBER numbers every row 1, 2, 3, 4 and breaks ties in an arbitrary order unless the ORDER BY decides them.",
    "w": [
      "",
      "2 is what DENSE_RANK returns, because it leaves no gap after a tie.",
      "Only the two rows with 90 share rank 1.",
      "4 belongs to the rep with 70."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "analyst-prep:sql-05"
    ]
  },
  {
    "id": "sql-07",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "q": "Two rows share the date 2026-01-02. What running total does `SUM(amt) OVER (ORDER BY day)` show on those two rows?",
    "x": "sales\nday | amt\n2026-01-01 | 5\n2026-01-02 | 3\n2026-01-02 | 4\n2026-01-03 | 2",
    "o": [
      "8 and 12",
      "3 and 4",
      "12 on both rows",
      "14 on both rows"
    ],
    "a": [
      2
    ],
    "e": "With ORDER BY and no frame clause, the default frame runs from the start of the partition through the current row and its peers, the rows that tie on the ORDER BY value. Both 2026-01-02 rows are peers, so both get 5 + 3 + 4 = 12. For a row-by-row total, add a tiebreaker to the ORDER BY or write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.",
    "w": [
      "That is the result with a ROWS frame. The default frame includes peers, so tied rows get the same total.",
      "Those are the amounts, not running totals.",
      "",
      "14 is the total through 2026-01-03, the next date."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "analyst-prep:sql-07",
      "data-ai-prep:sql-02"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less",
      "analyst": "less"
    }
  },
  {
    "id": "sql-08",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "q": "A column holds 10, NULL, and 20. What do `AVG(v)`, `COUNT(v)`, and `COUNT(*)` return?",
    "o": [
      "10, 3, 3",
      "NULL, 2, 3",
      "15, 3, 3",
      "15, 2, 3"
    ],
    "a": [
      3
    ],
    "e": "Aggregate functions other than COUNT(*) ignore NULL inputs. AVG divides 30 by the 2 non-null values, giving 15. COUNT(v) counts the 2 non-null values. COUNT(*) counts all 3 rows. If a NULL really means zero, write `AVG(COALESCE(v, 0))`, which gives 10.",
    "w": [
      "10 is the average only if the NULL is treated as 0. AVG skips it.",
      "One NULL input does not make AVG NULL. It is NULL only when every input is NULL.",
      "COUNT(v) skips the NULL, so it is 2.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-aggregate.html",
    "from": [
      "analyst-prep:sql-08"
    ]
  },
  {
    "id": "sql-09",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Both columns are integers. `SELECT converted / visitors AS rate` returns 0 for every day, although 3 of 4 visitors converted on one day. Why?",
    "o": [
      "Integer division drops the fraction, so 3 / 4 is 0",
      "The columns contain NULLs, which count as 0",
      "The result has no ROUND, so it shows no decimals",
      "The query has no GROUP BY, so all days are mixed"
    ],
    "a": [
      0
    ],
    "e": "In PostgreSQL, division of two integers is integer division and truncates the result. Convert one side first: `converted::numeric / visitors`, or `100.0 * converted / visitors` for a percentage. Also guard against a zero denominator with `NULLIF(visitors, 0)`.",
    "w": [
      "",
      "NULL in either column gives NULL, not 0.",
      "ROUND cannot restore a fraction that integer division already dropped.",
      "Grouping changes which rows are combined, not the type of the division."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-math.html",
    "from": [
      "analyst-prep:sql-09"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "sql-10",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A table has one row per month with total revenue. Which expression gives the change from the month before on each row?",
    "o": [
      "`revenue - MIN(revenue)`",
      "`revenue - LEAD(revenue) OVER (ORDER BY month)`",
      "`revenue - LAG(revenue) OVER (ORDER BY month)`",
      "`revenue - FIRST_VALUE(revenue) OVER (ORDER BY month)`"
    ],
    "a": [
      2
    ],
    "e": "LAG returns the value from the row a given number of rows before the current one in the window order, 1 by default. On the first month there is no earlier row, so LAG returns NULL and the change is NULL.",
    "w": [
      "MIN is an aggregate. Without GROUP BY it collapses the table to one row, and it is not the month before anyway.",
      "LEAD looks at the next row, so this gives the change to the following month, with the sign reversed.",
      "",
      "FIRST_VALUE is the first month in the window, so this gives the change since the start."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "analyst-prep:sql-10"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "sql-11",
    "t": "sql",
    "topics": [
      "sql",
      "analysis"
    ],
    "roles": [
      "analyst",
      "dc-capacity",
      "bi-ae"
    ],
    "q": "A report joins customers to a refunds summary with a LEFT JOIN. Customers with no refunds show NULL in `refund_total`, and the business wants 0. Which expression gives that?",
    "o": [
      "`NULLIF(refund_total, 0)`",
      "`CAST(refund_total AS integer)`",
      "`refund_total IS NULL`",
      "`COALESCE(refund_total, 0)`"
    ],
    "a": [
      3
    ],
    "e": "COALESCE returns its first argument that is not NULL, so `COALESCE(refund_total, 0)` gives the total where one exists and 0 where it does not. NULLIF does the reverse: it returns NULL when its two arguments are equal.",
    "w": [
      "NULLIF turns 0 into NULL, the opposite of what is wanted.",
      "Casting NULL gives NULL.",
      "This returns true or false, not a number.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-conditional.html",
    "from": [
      "analyst-prep:sql-11",
      "datacenter-ops-prep:an-09"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "sql-13",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A timestamp column `created_at` records each signup. Which expression groups signups by calendar month in PostgreSQL?",
    "o": [
      "`GROUP BY EXTRACT(month FROM created_at)`",
      "`GROUP BY date_trunc('month', created_at)`",
      "`GROUP BY created_at`",
      "`GROUP BY to_char(created_at, 'DD')`"
    ],
    "a": [
      1
    ],
    "e": "`date_trunc('month', created_at)` sets every value to midnight on the first day of its month, so each calendar month is one group, and January 2025 stays apart from January 2026.",
    "w": [
      "EXTRACT(month) returns 1 to 12, so January of every year falls into one group.",
      "",
      "Each distinct timestamp would be its own group.",
      "`DD` is the day of the month, so this groups by day number across all months."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-datetime.html",
    "from": [
      "analyst-prep:sql-13"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "less"
    }
  },
  {
    "id": "sql-14",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "What is a common table expression (a `WITH` query)?",
    "o": [
      "A table stored on disk that every session can read",
      "An index that speeds up joins between large tables",
      "A named query that works like a table for one statement",
      "A view that stores its result and refreshes on a schedule"
    ],
    "a": [
      2
    ],
    "e": "The PostgreSQL documentation describes WITH queries, often called common table expressions, as auxiliary statements that can be thought of as temporary tables that exist just for one query. They make a long query readable step by step: first clean, then aggregate, then rank.",
    "w": [
      "A CTE is not stored. It exists only while its statement runs.",
      "A CTE is a query, not an index.",
      "",
      "That describes a materialized view. A CTE has no schedule."
    ],
    "s": "https://www.postgresql.org/docs/current/queries-with.html",
    "from": [
      "analyst-prep:sql-14"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "less"
    }
  },
  {
    "id": "sql-15",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "q": "You want loans with no closing date. `WHERE close_date = NULL` returns no rows. Which condition works?",
    "o": [
      "`WHERE close_date = ''`",
      "`WHERE NOT close_date`",
      "`WHERE close_date == NULL`",
      "`WHERE close_date IS NULL`"
    ],
    "a": [
      3
    ],
    "e": "Any ordinary comparison with NULL yields NULL (unknown), not true, so `= NULL` matches nothing. The IS NULL and IS NOT NULL predicates test for null values.",
    "w": [
      "An empty string is a value, not NULL, and a date column cannot hold one anyway.",
      "NOT needs a boolean. A date is not true or false.",
      "`==` is not a SQL comparison operator.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "from": [
      "analyst-prep:sql-15"
    ]
  },
  {
    "id": "sql-03",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "bi-ae": "more"
    },
    "q": "After migrating `customers`, both systems return `COUNT(*) = 120000`. You also run `COUNT(email)`: the source returns `118500` and the target returns `96200`. What does this tell you?",
    "o": [
      "The target holds 22300 duplicate emails that COUNT merged into one",
      "The target has 22300 more NULL emails, so the mapping likely failed",
      "The target lost 23800 rows, and COUNT(*) still includes them from a cache",
      "COUNT(email) counts distinct values, so the target has fewer unique emails"
    ],
    "a": [
      1
    ],
    "e": "`COUNT(*)` counts rows, while `COUNT(column)` counts only rows where that column is not null. The source has 1500 null emails and the target has 23800, so the row count matches but 22300 values were lost. Matching row counts alone do not prove a migration is correct; compare null counts per column too.",
    "w": [
      "COUNT(column) does not merge duplicates; only COUNT(DISTINCT column) does.",
      "",
      "Both sides have 120000 rows, so the gap is in the email column, not in the number of rows.",
      "Plain COUNT(column) counts every non-null value, duplicates included."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-aggregate.html",
    "from": [
      "solutions-prep:sql-03"
    ]
  },
  {
    "id": "sol-sql-05",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more"
    },
    "q": "Table `subscriptions(customer_id, plan, updated_at)` has many rows per customer. The customer wants one row per customer with the current plan, in PostgreSQL. Which approach is correct?",
    "o": [
      "Use `ROW_NUMBER()` per customer, newest first, in a subquery, then keep row 1",
      "Add `WHERE ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1` to the base query",
      "Use `GROUP BY customer_id` and select `plan` next to `MAX(updated_at)`",
      "Sort by `updated_at DESC` and add `LIMIT 1` to the base query"
    ],
    "a": [
      0
    ],
    "e": "A window function computes a value for each row without collapsing rows, and `PARTITION BY` restarts the numbering for each customer. Window functions run after `WHERE`, so you filter on their result in an outer query. Add a tiebreaker column to the `ORDER BY` if two rows can share the same `updated_at`.",
    "w": [
      "",
      "Window functions are not allowed in WHERE, so this query fails.",
      "plan is neither grouped nor aggregated, so PostgreSQL rejects the query.",
      "LIMIT 1 returns one row in total, not one per customer."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "solutions-prep:sql-05"
    ]
  },
  {
    "id": "sol-sql-07",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "analyst"
    ],
    "q": "The session `TimeZone` is `UTC` and `created_at` is `timestamptz`. Your daily counts from `date_trunc('day', created_at)` do not match the dashboard of a customer in New York. What is the best fix?",
    "o": [
      "Apply `AT TIME ZONE 'America/New_York'` to the result after truncating",
      "Pass the zone: `date_trunc('day', created_at, 'America/New_York')`",
      "Change the column to `timestamp` without time zone so no zone applies",
      "Subtract 5 hours from every value before you truncate"
    ],
    "a": [
      1
    ],
    "e": "For `timestamptz`, `date_trunc` truncates relative to the session `TimeZone` unless you pass a zone as the third argument. With `UTC`, each day starts at midnight UTC, not midnight in New York. A named zone also handles the daylight saving change in offset.",
    "w": [
      "The days were already cut at midnight UTC; converting afterward only relabels those same buckets.",
      "",
      "A timestamp without time zone is taken at face value, which loses the conversion instead of fixing it.",
      "New York switches between two offsets during the year, so a fixed 5 hours is wrong for part of it."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-datetime.html",
    "from": [
      "solutions-prep:sql-07"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "less"
    }
  },
  {
    "id": "sol-sql-08",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer's DBA asks for the plan of a slow `DELETE FROM events WHERE created_at < '2024-01-01'` on their production PostgreSQL database. You want real timings. What should you do?",
    "o": [
      "Run `EXPLAIN ANALYZE` as is, since it only estimates and changes nothing",
      "Run `EXPLAIN ANALYZE` twice, since the first run only warms the cache",
      "Run plain `EXPLAIN`, since it shows the real time of each step without deleting any rows",
      "Run `EXPLAIN ANALYZE` between `BEGIN` and `ROLLBACK`, because it really executes the delete"
    ],
    "a": [
      3
    ],
    "e": "`EXPLAIN ANALYZE` runs the statement and reports actual times and rows next to the estimates, so the delete really happens. Inside a transaction you can roll back and keep the data. Plain `EXPLAIN` only shows the estimated plan and does not run the statement.",
    "w": [
      "That describes plain EXPLAIN; EXPLAIN ANALYZE executes the statement.",
      "Each run executes the delete; the first one already removes the rows.",
      "Plain `EXPLAIN` shows only estimates. It does not run the statement, so there are no real times.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/using-explain.html",
    "from": [
      "solutions-prep:sql-08"
    ]
  },
  {
    "id": "sol-sql-09",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer sends a CSV saved from a spreadsheet app. Your script opens it with `open('accounts.csv', newline='', encoding='utf-8')` and `csv.DictReader`, and `row['id']` raises `KeyError`. `reader.fieldnames` prints `['\\ufeffid', 'name', 'zip']`. What is the fix?",
    "o": [
      "Open the file with `encoding='utf-8-sig'` so the byte order mark at the start is skipped",
      "Pass `delimiter=';'`, because spreadsheet exports use semicolons",
      "Use `row.get('id')` so the lookup returns the id value",
      "Open the file without `newline=''`, because that argument keeps a hidden character at the start of the first line"
    ],
    "a": [
      0
    ],
    "e": "The file starts with a byte order mark, and the plain UTF-8 codec keeps it as a character `U+FEFF`, so the first header becomes `\\ufeffid`. The `utf-8-sig` codec skips that mark when it appears at the start. Always print the header names when a key lookup fails on a file you did not create.",
    "w": [
      "",
      "The fields already split on commas, so the delimiter is right.",
      "get() returns None for a missing key; it does not find the misnamed one.",
      "The csv docs say to open files with newline=''; removing it can break quoted fields."
    ],
    "s": "https://docs.python.org/3/library/codecs.html",
    "from": [
      "solutions-prep:sql-09"
    ]
  },
  {
    "id": "sol-sql-10",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A script pages through a REST API with `urllib`. It has `except URLError: retry()` followed by `except HTTPError as e: if e.code == 429: wait(e.headers['Retry-After'])`. For 429 responses the logs show only the generic retry, never the wait. Why?",
    "o": [
      "urlopen returns 429 responses as normal responses, so neither clause runs",
      "HTTPError has no `code` attribute, so the check is always false",
      "HTTPError is a subclass of URLError, so the first clause catches it; put HTTPError first",
      "The timeout argument converts every HTTP error into a URLError"
    ],
    "a": [
      2
    ],
    "e": "`HTTPError` is a subclass of `URLError`, and Python uses the first `except` clause that matches. Catch `HTTPError` first to read `e.code` and `e.headers`, then catch `URLError` for network failures. A 429 response may carry a `Retry-After` header that says how long to wait.",
    "w": [
      "The default handler raises HTTPError for error status codes.",
      "HTTPError has a code attribute that holds the status code.",
      "",
      "A timeout does not change how HTTP error responses are raised."
    ],
    "s": "https://docs.python.org/3/library/urllib.error.html",
    "from": [
      "solutions-prep:sql-10"
    ]
  },
  {
    "id": "sol-sql-11",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions"
    ],
    "q": "On a support call you run `grep -c \"timeout\" app.log; echo $?` and see `0` and then `1`. What does this mean?",
    "o": [
      "grep failed to read `app.log`, so the count cannot be trusted",
      "No line matched; grep exits with 1 for no match and 2 for an error",
      "One line matched, and the `0` is that line's number",
      "The `-c` option always makes grep exit with 1 after printing a count"
    ],
    "a": [
      1
    ],
    "e": "grep exits with 0 when it selects a line, 1 when it selects none, and 2 when an error occurs. The `-c` option prints the number of matching lines, here 0. In a script, treat 1 as a normal answer and only 2 as a failure.",
    "w": [
      "A read error gives exit status 2, not 1.",
      "",
      "The -c option prints a count of lines, not a line number.",
      "The exit status depends on whether a line matched, not on -c."
    ],
    "s": "https://www.gnu.org/software/grep/manual/grep.html",
    "from": [
      "solutions-prep:sql-11"
    ]
  },
  {
    "id": "dai-sql-01",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A leaderboard query ranks players by points. What are `rn`, `rk` and `drk` for player cy?",
    "x": "scores\nplayer | pts\nana    | 90\nben    | 90\ncy     | 85\ndee    | 80\n\nSELECT player, pts,\n  ROW_NUMBER() OVER (ORDER BY pts DESC, player) AS rn,\n  RANK()       OVER (ORDER BY pts DESC) AS rk,\n  DENSE_RANK() OVER (ORDER BY pts DESC) AS drk\nFROM scores;",
    "o": [
      "3, 2, 2",
      "2, 2, 2",
      "3, 3, 2",
      "3, 3, 3"
    ],
    "a": [
      2
    ],
    "e": "ROW_NUMBER numbers every row 1, 2, 3, 4 and never repeats, so cy is 3. RANK gives tied rows the same rank and then skips: ana and ben are both 1, so the next rank is the row_number of cy, which is 3. DENSE_RANK counts peer groups without gaps, so cy is in the second group and gets 2.",
    "w": [
      "RANK leaves a gap after a tie, so cy gets 3, not 2.",
      "ROW_NUMBER never repeats a number, and RANK does not give cy 2.",
      "",
      "DENSE_RANK has no gaps, so cy is in peer group 2, not 3."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-03",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An analyst wants the latest price on every row for each SKU. In PostgreSQL, the query returns 10, 12, 15 instead of 15, 15, 15. What is the cause and fix?",
    "x": "price\nsku | d | p\na   | 1 | 10\na   | 2 | 12\na   | 3 | 15\n\nSELECT sku, d, p,\n  LAST_VALUE(p) OVER (PARTITION BY sku ORDER BY d) AS latest\nFROM price;",
    "o": [
      "LAST_VALUE skips rows by default; add IGNORE NULLS.",
      "PARTITION BY resets the value on each row; remove PARTITION BY.",
      "ORDER BY d is ascending; the frame needs ORDER BY d DESC NULLS LAST.",
      "The default frame ends at the current row; extend it to the last row."
    ],
    "a": [
      3
    ],
    "e": "LAST_VALUE returns the value at the last row of the window frame, not of the partition. With ORDER BY, the default frame runs from the partition start through the last peer of the current row, so the last row of the frame is the current row. Extend the frame to UNBOUNDED FOLLOWING, or use FIRST_VALUE with ORDER BY d DESC. Snowflake is different: its LAST_VALUE reference page says the function covers the whole window when you name no frame.",
    "w": [
      "There are no NULLs here; IGNORE NULLS changes how NULL values are handled, not the frame.",
      "PARTITION BY only separates SKUs; removing it would mix SKUs and keep the same frame problem.",
      "Reversing the sort alone would return the current row's value again, since the frame still ends at the current row.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-03"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-04",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "bi-ae"
    ],
    "q": "This query should return the top 2 earners per department. PostgreSQL rejects it, and SQLite reports a misuse of the window function alias. What is the fix?",
    "x": "SELECT dept, name,\n  RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk\nFROM emp\nWHERE rk <= 2;",
    "o": [
      "Compute `rk` in a subquery or CTE, then filter `WHERE rk <= 2` in the outer query.",
      "Move the filter to `HAVING rk <= 2`.",
      "Add `GROUP BY dept` so the rank is computed per group before WHERE.",
      "Replace RANK with ROW_NUMBER, which is allowed in WHERE."
    ],
    "a": [
      0
    ],
    "e": "Window functions run after FROM, WHERE, GROUP BY and HAVING, so WHERE cannot see their results. They are allowed only in the SELECT list and ORDER BY. To filter on a window result, compute it in a sub-select and filter in the outer query, or use QUALIFY in engines that support it.",
    "w": [
      "",
      "Window functions are also forbidden in HAVING, because HAVING is processed before them.",
      "GROUP BY collapses each department to one row, which loses the per-employee ranking.",
      "ROW_NUMBER is a window function too, so it has the same restriction."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "data-ai-prep:sql-04",
      "analyst-prep:sql-06"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "dai-sql-05",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "In Snowflake, a staging model keeps the newest row per `id` with this query. Which statement about it is correct?",
    "x": "SELECT id, v,\n  ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded DESC) AS rn\nFROM raw\nQUALIFY rn = 1;",
    "o": [
      "It fails, because QUALIFY does not accept a SELECT list alias.",
      "QUALIFY is evaluated before WHERE, so a WHERE on `loaded` is ignored.",
      "It works: QUALIFY filters after the window functions have run.",
      "QUALIFY keeps one row for the whole result, not one per partition."
    ],
    "a": [
      2
    ],
    "e": "QUALIFY filters the results of window functions, the way HAVING filters aggregates. In Snowflake the evaluation order is FROM, WHERE, GROUP BY, HAVING, WINDOW, QUALIFY, DISTINCT, ORDER BY, LIMIT, and QUALIFY can refer to a window expression by its SELECT alias. At least one window function must appear in the SELECT list or the QUALIFY predicate.",
    "w": [
      "Snowflake lets QUALIFY refer to a window function by its column alias.",
      "QUALIFY runs after WHERE, GROUP BY, HAVING and the window step.",
      "",
      "The predicate is checked on each row; `rn = 1` is true once per partition, so one row per id remains."
    ],
    "s": "https://docs.snowflake.com/en/sql-reference/constructs/qualify",
    "from": [
      "data-ai-prep:sql-05"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-06",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "solutions",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "q": "A report lists customers who never ordered. One order has no customer. What does the query return?",
    "x": "customers          orders\nid | name          order_id | customer_id\n1  | ana           10       | 1\n2  | ben           11       | 1\n3  | cy            12       | NULL\n\nSELECT name FROM customers\nWHERE id NOT IN (SELECT customer_id FROM orders);",
    "o": [
      "ben and cy",
      "No rows",
      "ana only",
      "ana, ben and cy"
    ],
    "a": [
      1
    ],
    "e": "NOT IN is true only if every subquery value is unequal. For id 2, the comparisons are 2 <> 1 (true) and 2 <> NULL (null), so the result is null, not true, and WHERE discards the row. With a NULL in the subquery, NOT IN can be false or null but never true. Use NOT EXISTS, or filter `customer_id IS NOT NULL` in the subquery.",
    "w": [
      "That is the intended answer, but the NULL turns each NOT IN result into null instead of true.",
      "",
      "ana has orders, so `1 NOT IN (1, 1, NULL)` is false.",
      "WHERE keeps only rows where the condition is true; none are."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "from": [
      "data-ai-prep:sql-06",
      "analyst-prep:sql-04",
      "solutions-prep:sql-02"
    ]
  },
  {
    "id": "dai-sql-07",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "PostgreSQL rejects this query. Which rewrite returns each customer whose payments sum to more than 100 (ana 120, ben 150)?",
    "x": "payments\ncustomer | amount\nana      | 80\nana      | 40\nben      | 150\ncy       | 30\n\nSELECT customer, SUM(amount) AS total\nFROM payments\nWHERE total > 100\nGROUP BY customer;",
    "o": [
      "Remove the WHERE and add `HAVING SUM(amount) > 100`.",
      "Change the filter to `WHERE SUM(amount) > 100`.",
      "Keep the alias and write `HAVING total > 100`.",
      "Change the filter to `WHERE amount > 100`."
    ],
    "a": [
      0
    ],
    "e": "WHERE filters individual rows before GROUP BY, and HAVING filters the group rows that GROUP BY creates. In PostgreSQL an output column name can be used in ORDER BY and GROUP BY, but not in WHERE or HAVING, so you repeat the aggregate expression. Some engines accept the alias in HAVING, but the portable form repeats the expression.",
    "w": [
      "",
      "Aggregates are not allowed in WHERE, because WHERE runs before groups are formed.",
      "PostgreSQL does not allow an output column name in HAVING; you write out the expression.",
      "That filters single payments, so it returns only ben and misses ana, whose two payments add to 120."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "data-ai-prep:sql-07",
      "solutions-prep:sql-04"
    ]
  },
  {
    "id": "dai-sql-08",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "q": "The goal is every user with their paid amount, or NULL if they have none. The query returns only ana. What fixes it?",
    "x": "users        pays\nid | name    user_id | status   | amt\n1  | ana     1       | paid     | 50\n2  | ben     1       | refunded | 20\n3  | cy      2       | refunded | 30\n\nSELECT u.name, p.amt\nFROM users u\nLEFT JOIN pays p ON p.user_id = u.id\nWHERE p.status = 'paid';",
    "o": [
      "Add DISTINCT to the SELECT list.",
      "Change the WHERE to `p.status = 'paid' OR p.user_id IS NULL`.",
      "Change LEFT JOIN to FULL JOIN.",
      "Move `p.status = 'paid'` into the ON clause and drop the WHERE."
    ],
    "a": [
      3
    ],
    "e": "A condition in ON is applied before the outer join, while a condition in WHERE is applied after it. After the join, ben and cy have NULL or 'refunded' in p.status, so the WHERE removes them and the LEFT JOIN acts like an inner join. Moved into ON, the filter only limits which pays rows match, and unmatched users are still kept with NULLs.",
    "w": [
      "DISTINCT removes duplicate rows; it cannot bring back rows that WHERE removed.",
      "That keeps cy, who has no pays rows, but still drops ben, whose only row is refunded.",
      "A FULL JOIN still runs the same WHERE afterward, so the result is still only ana.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "data-ai-prep:sql-08",
      "analyst-prep:sql-03"
    ]
  },
  {
    "id": "dai-sql-09",
    "t": "sql",
    "topics": [
      "sql",
      "livecoding",
      "databases"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "solutions",
      "support",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "support": "more",
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "q": "Revenue per customer should be ana 140 and ben 70. The query shows ana 340. What is wrong?",
    "x": "ord                            items\norder_id | customer | total     order_id | sku\n1        | ana      | 100       1        | x\n2        | ana      | 40        1        | y\n3        | ben      | 70        1        | z\n                                2        | x\n                                3        | y\n\nSELECT o.customer, SUM(o.total) AS revenue,\n       COUNT(i.sku) AS n_items\nFROM ord o JOIN items i ON i.order_id = o.order_id\nGROUP BY o.customer;",
    "o": [
      "SUM counts NULL totals as zero rows and doubles the rest.",
      "The inner join drops orders with no items; a LEFT JOIN fixes it.",
      "Each order row repeats once per item; aggregate items per order before joining.",
      "Use `SUM(DISTINCT o.total)` to remove the repeated totals."
    ],
    "a": [
      2
    ],
    "e": "A join returns one combined row for every pair of rows that meets the join condition. Order 1 has three items, so its total of 100 appears three times: 300 + 40 = 340. This is fan-out. Aggregate the many side to one row per order first (or compute order revenue without the item join), then join.",
    "w": [
      "There are no NULLs here, and SUM ignores NULL inputs rather than doubling anything.",
      "Every order has items, and a LEFT JOIN repeats the order row per item just the same.",
      "",
      "DISTINCT would also merge two different orders that happen to have the same total."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "data-ai-prep:sql-09",
      "analyst-prep:sql-12",
      "solutions-prep:sql-01"
    ]
  },
  {
    "id": "dai-sql-10",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A session starts at a user's first event or after a gap of more than 30 seconds. What is `session_no` for user 1's four events, in time order?",
    "x": "ev\nuser_id | ts\n1       | 0\n1       | 10\n1       | 50\n1       | 55\n2       | 5\n\nSELECT user_id, ts,\n  SUM(CASE WHEN gap IS NULL OR gap > 30 THEN 1 ELSE 0 END)\n    OVER (PARTITION BY user_id ORDER BY ts) AS session_no\nFROM (SELECT user_id, ts,\n        ts - LAG(ts) OVER (PARTITION BY user_id ORDER BY ts) AS gap\n      FROM ev) t;",
    "o": [
      "0, 0, 1, 1",
      "1, 1, 2, 2",
      "1, 2, 3, 4",
      "1, 1, 2, 3"
    ],
    "a": [
      1
    ],
    "e": "LAG returns the value from the previous row in the partition, and NULL when there is no previous row, so the first event's gap is NULL. The gaps are NULL, 10, 40, 5, so the flags are 1, 0, 1, 0. A running SUM of the flags numbers the sessions 1, 1, 2, 2. This flag-then-running-sum pattern is the standard way to sessionize events.",
    "w": [
      "That is the result if the `gap IS NULL` test is left out, but this query includes it.",
      "",
      "Only gaps over 30 seconds start a new session; 10 and 5 do not.",
      "The gap from 50 to 55 is 5 seconds, so it does not start a new session."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-10"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-sql-11",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A 3-day moving average uses a ROWS frame. What is `ma3` for days 1 and 2?",
    "x": "daily\nd | v\n1 | 30\n2 | 60\n3 | 90\n4 | 120\n\nSELECT d, v,\n  AVG(v) OVER (ORDER BY d\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS ma3\nFROM daily;",
    "o": [
      "NULL and NULL, because 3 rows are not yet available",
      "10 and 30, because the sum is divided by 3",
      "75 for both, the average of the whole table",
      "30 and 45"
    ],
    "a": [
      3
    ],
    "e": "In ROWS mode the frame counts physical rows relative to the current row. At day 1 the frame holds only day 1, and at day 2 it holds days 1 and 2, so AVG returns 30 and (30 + 60) / 2 = 45. The frame is cut at the partition start; it does not return NULL. To blank out partial windows, add a CASE on COUNT(*) over the same frame.",
    "w": [
      "The frame simply has fewer rows at the start; the aggregate is still computed.",
      "AVG divides by the number of rows in the frame, not by the frame size you wrote.",
      "The frame is bounded to 2 preceding rows, so it is not the whole table.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS",
    "from": [
      "data-ai-prep:sql-11"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-12",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "bi-ae"
    ],
    "q": "Two email lists are combined. What do the three queries return?",
    "x": "a.email: x, y, y\nb.email: y, z\n\n-- 1\nSELECT COUNT(*) FROM\n  (SELECT email FROM a UNION SELECT email FROM b) u;\n-- 2\nSELECT COUNT(*) FROM\n  (SELECT email FROM a UNION ALL SELECT email FROM b) u;\n-- 3\nSELECT email FROM a EXCEPT SELECT email FROM b;",
    "o": [
      "3, then 5, then x",
      "4, then 5, then x",
      "3, then 5, then x and y",
      "3, then 4, then x"
    ],
    "a": [
      0
    ],
    "e": "UNION removes duplicate rows from the whole result, the same way DISTINCT does, so x, y, z gives 3. UNION ALL keeps every row: 3 + 2 = 5. EXCEPT returns rows of the first query not in the second and also removes duplicates, so only x is left. Add ALL to keep duplicates in EXCEPT or INTERSECT.",
    "w": [
      "",
      "UNION also removes the duplicate y inside list a, not only duplicates across lists.",
      "Plain EXCEPT removes every y because y exists in b; `x, y` is the EXCEPT ALL result.",
      "UNION ALL never removes rows, so it returns all 5."
    ],
    "s": "https://www.postgresql.org/docs/current/queries-union.html",
    "from": [
      "data-ai-prep:sql-12",
      "solutions-prep:sql-06"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-13",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "On PostgreSQL, a dashboard shows the top 2 accounts by revenue. One account has NULL revenue. Which names does the query return?",
    "x": "acct\nname | rev\na    | 500\nb    | NULL\nc    | 300\nd    | 900\n\nSELECT name FROM acct ORDER BY rev DESC LIMIT 2;",
    "o": [
      "d, a",
      "d, b",
      "b, d",
      "It errors until NULLS LAST is added."
    ],
    "a": [
      2
    ],
    "e": "PostgreSQL sorts NULL as if it were larger than any non-null value: the default is NULLS LAST for ASC and NULLS FIRST for DESC. So a DESC sort puts b first, and LIMIT 2 returns b and d. Write `ORDER BY rev DESC NULLS LAST` or filter `rev IS NOT NULL`. Stating the null order explicitly makes a top-N query safe to port.",
    "w": [
      "That is the result with NULLS LAST, which is not the PostgreSQL default for DESC.",
      "NULL sorts before every value in DESC order in PostgreSQL, not after d.",
      "",
      "A NULL sort key is valid; the default null order applies with no error."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "data-ai-prep:sql-13"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-sql-14",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "This runs in PostgreSQL and SQLite. `open_filter` is right (ops 2, eng 0), but `open_bug` shows ops 3 and eng 2. Why?",
    "x": "tickets\nteam | status\nops  | open\nops  | closed\nops  | open\neng  | closed\neng  | NULL\n\nSELECT team,\n  COUNT(*) FILTER (WHERE status = 'open') AS open_filter,\n  COUNT(CASE WHEN status = 'open' THEN 1 ELSE 0 END)\n    AS open_bug\nFROM tickets GROUP BY team;",
    "o": [
      "CASE without ELSE returns 0, so the ELSE is redundant but harmless.",
      "COUNT counts every non-null input, and 0 is not null; use SUM or drop the ELSE.",
      "`status = 'open'` is true for the NULL row, so eng gets an extra open.",
      "GROUP BY must also list status for the CASE to work per row."
    ],
    "a": [
      1
    ],
    "e": "COUNT(expression) counts input rows where the expression is not null. The CASE returns 1 or 0, never NULL, so it counts every row. Use `SUM(CASE ... THEN 1 ELSE 0 END)`, or `COUNT(CASE ... THEN 1 END)` with no ELSE, since a CASE with no matching WHEN and no ELSE returns NULL. FILTER passes only rows where the condition is true to the aggregate.",
    "w": [
      "A CASE with no ELSE and no match returns NULL, which is exactly why dropping the ELSE fixes COUNT.",
      "",
      "`NULL = 'open'` is null, not true; that row falls to ELSE 0, which COUNT still counts.",
      "Adding status to GROUP BY would split each team into one row per status."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-expressions.html",
    "from": [
      "data-ai-prep:sql-14"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-sql-15",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "In PostgreSQL, a reachability query over a graph with a cycle never finishes. Which change makes it stop and return a, b and c?",
    "x": "edges\nsrc | dst\na   | b\nb   | c\nc   | a\n\nWITH RECURSIVE reach(node) AS (\n  SELECT 'a'\n  UNION ALL\n  SELECT e.dst FROM edges e JOIN reach r ON e.src = r.node\n)\nSELECT node FROM reach;",
    "o": [
      "Add ORDER BY node inside the recursive term.",
      "Swap the order of the anchor and recursive terms.",
      "Add LIMIT 3 to the outer query.",
      "Change UNION ALL to UNION."
    ],
    "a": [
      3
    ],
    "e": "A recursive CTE repeats the recursive term until the working table is empty. With UNION ALL, the cycle a, b, c, a keeps adding rows forever. With UNION, each step discards rows that duplicate any previous result row, so after c the step that would add a again adds nothing and the query stops. When the repeated rows are not fully identical, check one or a few fields to detect that a node was already reached. This fix works in PostgreSQL and SQLite. BigQuery and Amazon Redshift allow only UNION ALL in a recursive CTE, and Snowflake's docs say to use UNION ALL, so on those engines you stop a cycle with a condition in the recursive term, such as a depth limit or a check that the node is not already on the path.",
    "w": [
      "Sorting does not remove rows, so the working table never becomes empty.",
      "The non-recursive term must come first, then UNION or UNION ALL, then the recursive term.",
      "LIMIT in the outer query is a testing aid; the docs say not to rely on it in production.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/queries-with.html",
    "from": [
      "data-ai-prep:sql-15"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "sql-16",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "This gaps-and-islands query finds streaks of consecutive login days. What does it return?",
    "x": "logins\nuser_id | d\n1       | 1\n1       | 2\n1       | 3\n1       | 5\n1       | 6\n1       | 9\n\nSELECT MIN(d) AS start_d, MAX(d) AS end_d, COUNT(*) AS len\nFROM (SELECT user_id, d,\n        d - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY d)\n          AS grp\n      FROM logins) t\nGROUP BY user_id, grp;",
    "o": [
      "3 rows: 1 to 3 (len 3), 5 to 6 (len 2), 9 to 9 (len 1)",
      "1 row: 1 to 9 (len 6), with the gaps inside the streak",
      "6 rows: one for each login day, each with len 1",
      "2 rows: 1 to 3 (len 3), 5 to 9 (len 3)"
    ],
    "a": [
      0
    ],
    "e": "ROW_NUMBER goes up by 1 on every row. Within a run of consecutive days, d also goes up by 1, so `d - ROW_NUMBER()` stays constant: 0 for days 1 to 3, 1 for days 5 to 6, and 3 for day 9. Grouping by that difference gives one row per island. The window must be computed in a subquery, because GROUP BY runs before window functions.",
    "w": [
      "",
      "The difference changes at each gap, so the days do not form one group.",
      "Consecutive days share the same difference, so they group together.",
      "Day 9 follows a gap after day 6, so its difference (3) differs from days 5 and 6 (1)."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-16"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-17",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Each region's share of total revenue should be 50, 30 and 20 percent. What does this query return, and why?",
    "x": "rev\nregion | amt\neast   | 50\nwest   | 30\nnorth  | 20\n\nSELECT region, amt,\n  100.0 * amt / SUM(amt) OVER (ORDER BY amt DESC) AS pct\nFROM rev;",
    "o": [
      "50, 30, 20, because ORDER BY inside OVER only sorts the output",
      "An error, because SUM cannot take ORDER BY inside OVER",
      "100, 37.5, 20, because ORDER BY turns SUM into a running sum; use OVER ()",
      "100 for every row, because each row is its own frame"
    ],
    "a": [
      2
    ],
    "e": "An aggregate used with ORDER BY and the default frame gives a running sum, so the denominators are 50, 80 and 100. For a whole-partition total, omit ORDER BY: `SUM(amt) OVER ()`, or add PARTITION BY for percent of total per group. You can also write ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.",
    "w": [
      "ORDER BY in OVER changes the frame, not only the order of rows.",
      "Aggregates accept ORDER BY in OVER; that is how running totals are written.",
      "",
      "The default frame starts at the partition start, so it covers all earlier rows too."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-17"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-18",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Using the same customers and orders as a NOT IN query (one order has a NULL customer_id), which two queries correctly return ben and cy? Select two.",
    "x": "customers: (1, ana), (2, ben), (3, cy)\norders(order_id, customer_id): (10, 1), (11, 1), (12, NULL)",
    "o": [
      "`SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`",
      "`SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.order_id IS NULL`",
      "`SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.order_id IS NULL`",
      "`SELECT c.name FROM customers c WHERE c.id NOT IN (SELECT o.customer_id FROM orders o)`"
    ],
    "a": [
      0,
      2
    ],
    "e": "NOT EXISTS is true only when the subquery returns no rows, and a NULL in orders does not affect it, so it is the safe anti-join. The LEFT JOIN anti-join keeps customers with no match, which get NULL right-side columns, and WHERE keeps only those. NOT IN returns UNKNOWN when the list holds a NULL and does not contain the value, so it returns no rows here.",
    "w": [
      "",
      "The IS NULL test is in ON, so it only limits matches; every customer is kept, and ana appears.",
      "",
      "The NULL customer_id makes NOT IN unknown for ben and cy, so no rows are returned."
    ],
    "s": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
    "from": [
      "data-ai-prep:sql-18"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-sql-01",
    "t": "sql",
    "topics": [
      "sql",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A charge can have one fee line of each type. Which column or columns form the key of this table?",
    "x": "session_id | fee_type | amount\n101        | energy   | 8\n101        | idle     | 2\n102        | energy   | 12\n103        | energy   | 4\n103        | session  | 1",
    "o": [
      "`session_id`",
      "`fee_type`",
      "`session_id` and `amount`",
      "`session_id` and `fee_type`"
    ],
    "a": [
      3
    ],
    "e": "A key made of several columns is called a composite key. State it in words: one row per session and fee type. Prove it with `GROUP BY session_id, fee_type HAVING COUNT(*) > 1`, which should return nothing.",
    "w": [
      "Session 101 appears twice.",
      "`energy` appears three times.",
      "It works for these rows by luck. Two fees of one session can have the same amount.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/ddl-constraints.html",
    "from": [
      "bi-ae:ae-sql-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-sql-02",
    "t": "sql",
    "topics": [
      "sql",
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which query proves that no `session_id` appears twice?",
    "o": [
      "`SELECT COUNT(DISTINCT session_id) FROM sessions`",
      "`SELECT DISTINCT session_id FROM sessions`",
      "`SELECT session_id FROM sessions GROUP BY session_id HAVING COUNT(*) > 1`",
      "`SELECT session_id, COUNT(*) FROM sessions GROUP BY session_id ORDER BY session_id`"
    ],
    "a": [
      2
    ],
    "e": "It returns every ID that appears more than once, so an empty result is the proof. dbt's `unique` test works the same way: dbt's data tests page says a test fails when its query returns rows, and this one returns the repeated values.",
    "w": [
      "One number alone proves nothing. You would have to compare it with the number of rows.",
      "It hides repeats instead of finding them.",
      "",
      "The counts are there, but you would have to read every row to spot a 2."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-aggregate.html",
    "from": [
      "bi-ae:ae-sql-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-sql-03",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You want a running total of fees that starts again each month. Which window is right?",
    "o": [
      "`SUM(fee) OVER (PARTITION BY month ORDER BY day)`",
      "`SUM(fee) OVER (ORDER BY day)`",
      "`SUM(fee) OVER (PARTITION BY month)`",
      "`SUM(fee) OVER (PARTITION BY day ORDER BY month)`"
    ],
    "a": [
      0
    ],
    "e": "`PARTITION BY` says where to start again. `ORDER BY` says in which direction the total grows. If two rows share a day, they get the same running total, because the default frame takes in ties.",
    "w": [
      "",
      "It never starts again. November continues from October.",
      "Without an order, every row shows the whole month's total.",
      "It starts again every day."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "bi-ae:ae-sql-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-sql-04",
    "t": "sql",
    "topics": [
      "sql",
      "cloud"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The same heavy join is needed in four queries that you run one after another. What saves the most work?",
    "o": [
      "Putting the join in a common table expression (CTE) in each query",
      "Saving the join in a temporary table, then reading it four times",
      "Adding `DISTINCT` to each query",
      "Running the four queries at the same time"
    ],
    "a": [
      1
    ],
    "e": "A CTE lives only inside one query. A temporary table lasts until your session ends, so the join runs once. If several people need it every day, build it as a dbt model instead. Amazon's interview prep page for BI engineers names temp tables.",
    "w": [
      "The join then runs four times, once per query.",
      "",
      "That adds work. It does not save any.",
      "The join still runs four times, now all at once."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-createtable.html",
    "from": [
      "bi-ae:ae-sql-04"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-sql-05",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "q": "Finance says amounts plus fees come to 1,150. This query returns 750. What is wrong?",
    "x": "orders\norder_id | amount | fee\n1 | 400 | 50\n2 | 300 | NULL\n3 | 250 | 50\n4 | 100 | NULL\n\nSELECT SUM(amount + fee) AS total FROM orders;",
    "o": [
      "`amount + fee` is NULL when fee is NULL, so SUM skips orders 2 and 4. Use `SUM(amount + COALESCE(fee, 0))`",
      "SUM leaves out every row that has a NULL in any column",
      "The query needs `GROUP BY order_id`",
      "SUM rounds each row before it adds them up"
    ],
    "a": [
      0
    ],
    "e": "Arithmetic with NULL gives NULL, so `300 + NULL` is NULL, not 300. SUM skips NULL inputs, so orders 2 and 4 drop out: 450 + 300 = 750. `SUM(amount) + SUM(fee)` also gives 1,150, because each SUM skips only the missing fees. Ask whether a missing fee means 0 before you write the COALESCE (tested on PostgreSQL 16 and SQLite).",
    "w": [
      "",
      "SUM skips only NULL values of the expression it adds. Here the expression is NULL for two rows, because one of its parts is.",
      "That gives one total per order, and orders 2 and 4 would show NULL.",
      "SUM does not round. The two missing rows explain the gap of 400."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-expressions.html",
    "from": [
      "bi-ae:ae-sql-05"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-sql-06",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "q": "`created_at` is a timestamp. This query should return March revenue, 900, but it returns 700. Why?",
    "x": "orders\norder_id | created_at | amount\n1 | 2026-03-01 00:00:00 | 200\n2 | 2026-03-15 13:20:00 | 500\n3 | 2026-03-31 18:45:00 | 200\n4 | 2026-04-01 00:00:00 | 300\n\nSELECT SUM(amount) AS revenue\nFROM orders\nWHERE created_at BETWEEN '2026-03-01' AND '2026-03-31';",
    "o": [
      "`'2026-03-31'` means midnight at the start of March 31, so the order at 18:45 that day is left out. Use `created_at >= '2026-03-01' AND created_at < '2026-04-01'`",
      "BETWEEN leaves out both end points, so the order on March 1 is missing",
      "The order on April 1 at midnight is counted by mistake",
      "SUM cannot add amounts after a filter on a timestamp"
    ],
    "a": [
      0
    ],
    "e": "Compared with a timestamp, the date `'2026-03-31'` becomes `2026-03-31 00:00:00`. BETWEEN includes both ends, so it keeps rows up to that midnight and loses the rest of March 31: order 3, 200. A half-open range, from the first moment of the month up to but not including the first moment of the next month, keeps every row once. It works the same for dates and timestamps (tested on PostgreSQL 16 and SQLite).",
    "w": [
      "",
      "BETWEEN includes both end points. Order 1, at midnight on March 1, is in the result.",
      "April 1 at midnight is after the upper bound, so it is not counted.",
      "SUM adds whatever rows the filter keeps. The filter is what is wrong."
    ],
    "s": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "from": [
      "bi-ae:ae-sql-06"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "ae-sql-07",
    "t": "sql",
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "q": "Revenue by region adds up to 1,000, but `SELECT SUM(amount) FROM orders` returns 1,250. What is the cause?",
    "x": "orders\norder_id | region_id | amount\n1 | 1 | 400\n2 | 2 | 600\n3 | 3 | 150\n4 | NULL | 100\n\nregions\nregion_id | region_name\n1 | East\n2 | West\n\nSELECT r.region_name, SUM(o.amount) AS revenue\nFROM orders o\nJOIN regions r ON r.region_id = o.region_id\nGROUP BY r.region_name;",
    "o": [
      "Orders 3 and 4 find no region, and the inner join drops them. Use a LEFT JOIN and show them as `COALESCE(r.region_name, 'Unknown')`",
      "SUM skips the largest orders when the total gets too big",
      "GROUP BY drops a region that has only one order",
      "The join repeats some orders, which makes the total too low"
    ],
    "a": [
      0
    ],
    "e": "An inner join keeps only the orders that find a region. Order 3 has a region code that `regions` does not have yet, and order 4 has none, so 250 drops out without any error. Find such rows with a LEFT JOIN and `WHERE r.region_id IS NULL`. Keep them in the report as Unknown, and add a test that every region_id in orders exists in `regions`, such as dbt's `relationships` test (tested on PostgreSQL 16 and SQLite).",
    "w": [
      "",
      "SUM has no such limit. A total below the raw table means that rows went missing.",
      "GROUP BY keeps every group, even one with a single row.",
      "A join that repeats rows makes a total too high, not too low."
    ],
    "s": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "bi-ae:ae-sql-07"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sup-sql-01",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "You compare a `customers` table with a `billing_accounts` table and need every customer without an account and every account without a customer, in one result. Which join?",
    "o": [
      "`FULL OUTER JOIN`, keeping rows with a null on either side",
      "`INNER JOIN` on the customer id",
      "`LEFT JOIN` from customers, keeping rows with a null account",
      "`CROSS JOIN` of the two tables"
    ],
    "a": [
      0
    ],
    "e": "A full outer join keeps matched pairs and the unmatched rows of both tables, with nulls on the missing side. Filtering for `c.id is null or b.customer_id is null` leaves only the rows that have no partner.",
    "w": [
      "",
      "An inner join keeps only the matches, so it drops exactly the rows you want.",
      "A left join keeps customers without accounts, but drops accounts without customers.",
      "A cross join pairs every row with every row and matches nothing."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "infra-bank-2026-12-23:sup-sql-01"
    ]
  },
  {
    "id": "sup-sql-02",
    "t": "sql",
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An `employees` table has `id`, `name` and `manager_id`. You need each employee's name next to the manager's name, and the boss, who has no manager, must stay in the list. Which query shape?",
    "o": [
      "`employees e LEFT JOIN employees m ON m.id = e.manager_id`",
      "`employees e INNER JOIN employees m ON m.id = e.manager_id`",
      "`employees e LEFT JOIN employees m ON m.manager_id = e.id`",
      "`employees e CROSS JOIN employees m`"
    ],
    "a": [
      0
    ],
    "e": "This is a self join: the table appears twice under two names. The employee's `manager_id` points to the manager's `id`. A left join keeps the boss, whose `manager_id` is null, with a null manager name.",
    "w": [
      "",
      "An inner join drops the boss, who has no matching manager row.",
      "This joins each employee to the people who report to them, not to their manager.",
      "A cross join pairs everyone with everyone."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "infra-bank-2026-12-23:sup-sql-02"
    ]
  }
]);
