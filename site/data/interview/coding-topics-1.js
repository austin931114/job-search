// SQL and Python coding rounds, part 3: the first six SQL topics, the follow-up twists that come after the first answer.
// why: the evidence behind the tag. more: level 2 (tested code, lists and tables). next: the twists. deep: level 3.
// The basics (WHERE against HAVING, join kinds, ranking functions) are in the db and bi guides; see points to them.
(function () {
  var G = window.INTERVIEW.coding;
  G.topicGroups = [
    { id: "sql", title: "SQL: the twists after the first answer" },
    { id: "pydata", title: "Python data tasks for data roles" },
    { id: "patterns", title: "Algorithm patterns, taught by their cue words" },
    { id: "practical", title: "Practical rounds: builds, repos, reviews and AI" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "having", group: "sql", imp: "more", title: "Ratios and comparisons in HAVING, in one pass",
      why: "Aggregation at the right grain, often with a HAVING or a rate, is the most common SQL tag: 24 of 87 questions (our count). An Amazon BIE candidate got the department question below (SQL-006). [[c-amzn-bie-c]] Meta data engineer prep pages list customers who used all three payment types (SQL-042) [[p-iq-meta-42]] and values owned by one user and nobody else (SQL-039). [[p-meta-owned]] The database guide already covers `WHERE` against `HAVING`; this topic is the follow-ups.",
      what: "Most SQL questions end in a filter on groups. Fix the grain, get every number per group in one pass with CASE inside the aggregate, then compare in HAVING.",
      more: [
        { title: "The opening question, answered (tested)",
          code: [
            "WITH per_emp AS (            -- one row per employee",
            "  SELECT emp_id,",
            "         SUM(CASE WHEN yr = 2026 THEN amount ELSE 0 END) AS this_yr,",
            "         SUM(CASE WHEN yr = 2025 THEN amount ELSE 0 END) AS last_yr",
            "  FROM sales",
            "  GROUP BY emp_id",
            "),",
            "company AS (",
            "  SELECT 1.0 * SUM(this_yr) / SUM(last_yr) - 1 AS growth FROM per_emp",
            ")",
            "SELECT e.dept",
            "FROM emp e",
            "JOIN per_emp p ON p.emp_id = e.emp_id",
            "JOIN target t  ON t.emp_id = e.emp_id",
            "GROUP BY e.dept",
            "HAVING AVG(CASE WHEN p.this_yr >= t.target THEN 1.0 ELSE 0.0 END) > 0.5",
            "   AND 1.0 * SUM(p.this_yr) / SUM(p.last_yr) - 1 < (SELECT growth FROM company);"
          ].join("\n"),
          note: "Run in SQLite 3.54 on 7 made-up employees in 3 departments. Only North comes back. East met target 2 of 3 times but grew 16%, above the company's 8.78%. West met target exactly half the time, and the question says more than half." },
        [
          "**Sum the sales to one row per employee first.** Employee 1 has two sales rows in 2026. Join targets to raw sales, and that employee's target row is counted twice in the share.",
          "**A share is the average of a 1 or 0 flag.** `AVG(CASE WHEN met THEN 1.0 ELSE 0.0 END)`. PostgreSQL, SQLite and DuckDB also have `COUNT(*) FILTER (WHERE ...)` (tested). [[pg-expr]] `CASE` works everywhere.",
          "**Company growth is a ratio of totals.** Total this year over total last year. The average of the three department growth rates is 8.60%, not 8.78% (tested), because a small department counts as much as a big one.",
          "**Divide with a decimal.** `1/2` is 0 in SQLite and PostgreSQL, and `1.0 * 1 / 2` is 0.5 (tested). SQL Server also gives 0. [[ms-divide]] DuckDB gives 0.5 (tested), and so do MySQL [[mysql-div]], Snowflake [[sf-arith]] and BigQuery [[bq-ops]], so say which engine you assume.",
          "**`HAVING` can hold a scalar subquery,** a subquery that returns one value, such as the company growth."
        ]
      ],
      breaks: [
        "**\"Put the share in `WHERE`.\"** `WHERE` runs before grouping, so it cannot see an aggregate. [[pg-select]]",
        "**\"Average the department rates for the company number.\"** That weights a 2-person department like a 40-person one.",
        "**\"`COUNT(*) = 3` means all three payment types.\"** A customer who paid by card once and by gift card twice also has 3 rows, and passed that test (tested).",
        "**Joining targets to raw sales before totaling.** The grain is wrong, so the share is wrong."
      ],
      checks: [
        "**Conditional aggregation:** an aggregate over a `CASE`, so one pass over the table gives several numbers.",
        "**Scalar subquery:** a subquery that returns exactly one value, so it can sit in a comparison.",
        "**Grain:** what one row of a table or result stands for."
      ],
      next: [
        { q: "One employee now belongs to two departments. What changes?",
          a: "The grain changes: a bridge table has one row per employee and department, so that employee counts in both. On the example the department totals then add to 1,055 while the company sold 805 (tested). Ask whether to credit both, split, or use a main department, and take company numbers from the employee table, never by adding departments." },
        { q: "Growth must also be positive against last year.",
          a: "Add `AND SUM(p.this_yr) > SUM(p.last_yr)` to the `HAVING`. Both years already come from the same pass, so no second scan or join is needed." },
        { q: "A new employee has no sales yet. Are they in the share?",
          a: "Not with an inner join: West still counted 2 people. With a `LEFT JOIN` and `COALESCE(this_yr, 0)` they count as missing target, and West fell from 0.5 to 0.33 (tested). Ask which one the business means." },
        { q: "Find the values that user 7 owns and nobody else owns.",
          a: "`GROUP BY value HAVING COUNT(DISTINCT owner_id) = 1 AND MIN(owner_id) = 7`. A `NOT EXISTS` for another owner gives the same rows, a and d on the example (tested)." }
      ],
      q: "Find the departments where more than half of the employees met their sales target, but whose sales growth is below the company's growth.",
      a: "First I fix the grain. Targets are per employee, so I total sales to one row per employee before I join anything; otherwise an employee with several sales rows counts several times. In that same pass I use CASE inside SUM to get this year's and last year's sales as two columns. Then I group by department. More than half met target is the average of a one-or-zero flag, so AVG of CASE WHEN this year is at least the target goes in HAVING, compared with 0.5. Growth is total this year over total last year, minus one, with a decimal so integer division cannot round it to zero. The company number is a scalar subquery over the same per-employee totals. Company growth means total over total, not the average of the department rates: on my sample those were 8.78% and 8.60%. Last, I check one department by hand.",
      short: "First I fix the grain: one row per employee, with this year's and last year's sales as two `CASE` sums in one pass. Then I group by department and filter in `HAVING`: the average of a one-or-zero met-target flag over 0.5, and growth below the company's, from a scalar subquery. Growth is total over total, with a decimal so integer division cannot round it to zero. Company growth is never the average of department rates.",
      points: ["**Grain first.** Total sales to one row per employee before joining targets, or an employee with several rows counts several times.", "**One pass.** `CASE` inside `SUM` gives this year and last year as two columns.", "**Share as a flag.** More than half met target is `AVG` of a one-or-zero flag, compared with 0.5 in `HAVING`.", "**Ratio of totals.** Growth is total this year over total last year, minus one, with a decimal.", "**Company number.** A scalar subquery over the per-employee totals, never the average of department rates."],
      basis: "know",
      s: "c-amzn-bie-c p-iq-meta-42 p-meta-owned pg-expr pg-select pg-agg",
      terms: ["conditional-aggregation", "sql-null"],
      see: "db#t-grouping bi#t-sql",
      deep: [
        "**Empty groups.** Except for count, aggregate functions return null when no rows are selected; `SUM` over no rows is null, not 0. [[pg-agg]] Wrap it in `COALESCE(..., 0)` when a report needs a zero.",
        "**`FILTER` is shorter.** `COUNT(*) FILTER (WHERE kind = 'buy')` is a conditional count in one clause, and it ran in PostgreSQL, SQLite and DuckDB (tested). [[pg-expr]] Say you know it, then write `CASE` if the dialect is unknown."
      ] },
    { id: "fanout", group: "sql", imp: "more", title: "How many rows will this join return?",
      why: "Joins are the second most common SQL tag, 17 of 87 questions, and NULL handling is tagged on 9 (our count). An Amazon BIE candidate was asked to predict the counts of all four joins on small tables with repeated keys and NULLs (SQL-007, a personal blog, not linked because its address names a private person). Another needed a second key column, and was then asked whether a `WHERE` condition could move into `ON` (SQL-003, SQL-004). [[c-amzn-bie-b]] A Home Depot analyst round asked why a multi-table query lost rows (SQL-080). [[c-homedepot]]",
      what: "Before you run a join, predict its row count. For each key value it gives left rows times right rows. NULL keys never match. Outer joins add back the rows that found no match.",
      more: [
        { title: "The four counts (tested)",
          code: [
            "-- a.k: 1, 1, 2, NULL        b.k: 1, 2, 2, 3, NULL",
            "SELECT COUNT(*) FROM a JOIN b       ON a.k = b.k;  -- 4",
            "SELECT COUNT(*) FROM a LEFT JOIN b  ON a.k = b.k;  -- 5",
            "SELECT COUNT(*) FROM a RIGHT JOIN b ON a.k = b.k;  -- 6",
            "SELECT COUNT(*) FROM a FULL JOIN b  ON a.k = b.k;  -- 7",
            "",
            "-- on the left join: COUNT(*) = 5, COUNT(1) = 5, COUNT(b.k) = 4"
          ].join("\n"),
          note: "Run in SQLite 3.54. Key 1 gives 2 x 1 = 2 rows, key 2 gives 1 x 2 = 2. The left join adds a's NULL row; the right join adds b's 3 and NULL; the full join adds all three. `COUNT(1)` counts rows just like `COUNT(*)`, because the constant 1 is never NULL; only `COUNT(column)` skips NULLs (tested). [[pg-agg]]" },
        { title: "ON or WHERE: the same for an inner join, not for a left join (tested)",
          head: ["The filter `b.b_val <> 'b3'` goes in", "Inner join", "Left join"],
          rows: [
            ["`ON`", "3 rows", "4 rows: a's rows with no match stay, with NULLs"],
            ["`WHERE`", "3 rows", "3 rows: the NULL rows fail the test and go"]
          ] },
        [
          "**Say it plainly in the round:** for an inner join, a condition in `ON` and the same condition in `WHERE` give the same rows. For a left join they do not. A restriction in `ON` is applied before the join and one in `WHERE` after it, which \"matters a lot with outer joins\". [[pg-join]]",
          "**A filter on the left table in `ON` keeps every left row.** It only stops them matching: 4 rows, against 1 row with the same filter in `WHERE` (tested). A left join always has at least one row for each left row. [[pg-join]]",
          "**Two key columns.** Prices are per store and product. Joined on product alone, 3 sales became 6 rows and revenue went from 16 to 32 (tested). Prove the key first: `GROUP BY store_id, sku HAVING COUNT(*) > 1` must return nothing."
        ]
      ],
      breaks: [
        "**\"NULL matches NULL.\"** Not with `=`. Comparing with NULL is never true, so both NULL rows stay unmatched.",
        "**\"A left join returns as many rows as the left table.\"** At least as many. A repeated key on the right adds rows.",
        "**\"Fix the extra rows with `DISTINCT`.\"** It hides the repeat and can also remove real repeated rows.",
        "**\"`WHERE` or `ON`, it makes no difference.\"** Only for inner joins."
      ],
      checks: [
        "**Fan-out:** a join that repeats rows because one key has several matches, so every sum after it is too high.",
        "**Composite key:** two or more columns that together identify one row, such as store and product.",
        "**Anti-join:** the rows of one table with no match in another: `LEFT JOIN ... WHERE b.k IS NULL`, or `NOT EXISTS`."
      ],
      next: [
        { q: "The grain changes mid-question: now give each sale with its promotion. Two promotions can cover one sale.",
          a: "A national promotion has no store, so join on the dates and `(p.store_id = s.store_id OR p.store_id IS NULL)`. A sale inside both a national and a store promotion now matches two rows, and 3 sales became 4 rows (tested). Pick one promotion per sale with `ROW_NUMBER() OVER (PARTITION BY sale_id ORDER BY ...)`, store promotions first, keep row 1, and count the rows again: back to 3." },
        { q: "A five-table query returns far fewer rows than expected. Where do you look?",
          a: "Count rows after each join, one join at a time. The usual causes are an inner join to a table that lacks some keys, a filter on a left-joined table in `WHERE`, keys with different types or spaces, and NULL keys." },
        { q: "Can this WHERE condition move into ON?",
          a: "For an inner join, yes, the rows are the same. For a left join, moving a right-table filter into `ON` keeps the unmatched left rows, so the result changes. Say which result the question wants." },
        { q: "How do you predict the full join count?",
          a: "The inner count plus the unmatched rows from each side: 4 + 1 + 2 = 7 on the example." }
      ],
      q: "Table a has the keys 1, 1, 2 and NULL. Table b has 1, 2, 2, 3 and NULL. How many rows do the inner, left, right and full joins return?",
      a: "I count per key value. Key 1 is twice in a and once in b, so two times one is two rows. Key 2 is once in a and twice in b, two more rows. Key 3 is only in b. NULL never equals anything, not even another NULL, so the two NULL rows never match. The inner join is 4. A left join keeps every row of a at least once, so it adds a's unmatched NULL row: 5. A right join adds b's unmatched 3 and NULL: 6. A full join adds all three unmatched rows: 7. I ran it to be sure, and those are the counts. The habit behind it: before any join I check whether the key is unique on each side, because a repeated key multiplies the rows and every sum after it.",
      short: "Inner 4, left 5, right 6, full 7. Per key, rows multiply: key 1 gives 2 times 1, key 2 gives 1 times 2, and NULL never equals anything, not even NULL, so the inner join is 4. Each outer join adds back its unmatched rows: a's NULL for the left, b's 3 and NULL for the right, all three for the full. Before any join, I check whether a key repeats.",
      points: ["**The four counts.** Inner 4, left 5, right 6, full 7.", "**Rows multiply per key.** Left rows times right rows: key 1 gives 2, key 2 gives 2.", "**NULL never matches.** Comparing with NULL is never true, so both NULL rows stay unmatched.", "**Outer joins add back.** Left adds a's NULL; right adds b's 3 and NULL; full adds all three.", "**Check the key first.** A repeated key multiplies the rows and every sum after the join."],
      basis: "know",
      s: "c-amzn-bie-b c-homedepot pg-join",
      terms: ["join-fan-out", "inner-join", "left-join", "full-outer-join", "composite-key", "sql-anti-join"],
      see: "db#t-joins bi#t-sql",
      deep: [
        "**NULL-safe equality.** `a.k IS NOT DISTINCT FROM b.k` treats two NULLs as equal, and the inner join on the example then has 5 rows in PostgreSQL, SQLite and DuckDB (tested). SQLite also accepts the short form `a.k IS b.k`. Use it only when NULL really means the same thing on both sides.",
        "**A semi-join cannot fan out.** `WHERE EXISTS (SELECT 1 FROM b WHERE b.k = a.k)` returns each row of a once however many matches it has. [[pg-sub]]"
      ] },
    { id: "dates", group: "sql", imp: "more", title: "Rolling distinct users, working days and clock-in pairs",
      why: "Dates and rolling windows are the third most common SQL tag, 15 of 87 questions (our count). Reported: hours worked from clock-in and clock-out rows (SQL-002, Amazon BIE) [[c-amzn-bie-a]], each day's share of sales on the first and last working day of the month (SQL-028, Meta, prep site) [[p-prepfully-meta]], a 3-day rolling average of deposits (SQL-061, Stripe, prep site) [[p-iq-stripe]], and daily, weekly and monthly active users (SQL-033). [[p-prachub-de2]]",
      what: "Date questions are joins and windows on a calendar. For a rolling count of distinct users, join each day to the 7 days that end on it and group; in PostgreSQL and SQLite a window function cannot count distinct values.",
      more: [
        { title: "Rolling 7-day distinct users, PostgreSQL (tested)",
          code: [
            "SELECT d::date AS day, COUNT(DISTINCT e.user_id) AS users_7d",
            "FROM generate_series(DATE '2026-12-01', DATE '2026-12-09', INTERVAL '1 day') AS d",
            "LEFT JOIN events e",
            "  ON e.day >  d::date - 7",
            " AND e.day <= d::date",
            "GROUP BY d",
            "ORDER BY d;",
            "",
            "-- COUNT(DISTINCT user_id) OVER (ORDER BY day ...)",
            "-- PostgreSQL 16: ERROR: DISTINCT is not implemented for window functions"
          ].join("\n"),
          note: "Run in PostgreSQL 16 and, with a recursive CTE as the list of days, in SQLite. From 1 to 7 December the daily counts add to 5, but only 3 different users were active (tested). SQLite's manual says window functions cannot use DISTINCT. [[sqlite-window]] `generate_series` over timestamps with an interval step is documented [[pg-srf]], and a date minus an integer is a date. [[pg-date]]" },
        { title: "Hours from clock-in and clock-out rows, SQLite (tested)",
          code: [
            "WITH ordered AS (",
            "  SELECT emp_id, ts, kind,",
            "         LEAD(ts)   OVER (PARTITION BY emp_id ORDER BY ts) AS next_ts,",
            "         LEAD(kind) OVER (PARTITION BY emp_id ORDER BY ts) AS next_kind",
            "  FROM punches",
            ")",
            "SELECT emp_id, date(ts) AS work_day,",
            "       ROUND(SUM((julianday(next_ts) - julianday(ts)) * 24), 2) AS hours",
            "FROM ordered",
            "WHERE kind = 'in' AND next_kind = 'out'",
            "GROUP BY emp_id, date(ts);"
          ].join("\n"),
          note: "Employee 1 worked 9:00 to 12:00 and 13:00 to 17:30: 7.5 hours. Employee 2's night shift, 22:00 to 6:00, counts 8 hours on the day it started. Employee 3 has two ins in a row; the first one has no out, and a second query lists it instead of guessing (tested). `LEAD` returns NULL after the last row. [[pg-window]]" },
        [
          "**First and last working day of a month.** Keep the weekdays that are not holidays, from a calendar table with a holiday flag, then take `MIN(day)` and `MAX(day)` per month. In PostgreSQL, `EXTRACT(ISODOW FROM day)` runs from Monday 1 to Sunday 7, and `DOW` from Sunday 0 to Saturday 6. [[pg-date]] On the example, November's first working day, 2 November, had 10.26% of the month's sales (tested)."
        ]
      ],
      breaks: [
        "**Adding up daily active users for a week.** A user active on three days counts three times.",
        "**`COUNT(DISTINCT ...) OVER`.** It is an error in PostgreSQL and SQLite (tested), and SQL Server and MySQL do not allow it either. [[ms-over]] [[mysql-window]] DuckDB and Snowflake do. [[sf-count]] In DuckDB, a 6-day `RANGE` frame gave the right counts, but only on days that had events (tested), so the spine is still needed.",
        "**`ROWS BETWEEN 6 PRECEDING` when days are missing.** It counts the last 7 rows, not the last 7 days. Fill the days from a date spine first.",
        "**Pairing every in with the next row.** A missed punch pairs an in with the next in. Check that the next row is an out, and list the ones that are not."
      ],
      checks: [
        "**Date spine:** a table with one row per date, so days with no activity still appear.",
        "**`LEAD`:** the value from the next row in the window's order; NULL after the last row. [[pg-window]]",
        "**`ISODOW`:** the day of the week with Monday as 1 and Sunday as 7. [[pg-date]]"
      ],
      next: [
        { q: "Each day's share of the month's sales, on the first and last working day of each month.",
          a: "Daily totals, then `1.0 * amount / SUM(amount) OVER (PARTITION BY month)` for the share (without the 1.0, whole-number amounts gave 0 in PostgreSQL and SQLite, tested), joined to the first and last working day per month from the calendar table. Ask for the holiday list; without it, say you are using Monday to Friday." },
        { q: "Make it a 3-day rolling average of deposits instead.",
          a: "An average needs no `DISTINCT`, so a window works: `AVG(total) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` over one row per day. Fill missing days first: with 3 December missing, the 4 December average was 60 on raw rows and 50 with the gap filled as 0 (tested)." },
        { q: "Which day does an event at 23:30 belong to?",
          a: "Ask for the time zone first. Convert the timestamp to the business's time zone, then take the date." },
        { q: "The table is huge. Is the spine join too slow?",
          a: "Each event joins to about 7 days, so the join is about 7 times the rows. Reduce first to one row per user and day with `DISTINCT`, then join, and say that in a warehouse you would keep that daily table." }
      ],
      q: "For each day, count the distinct users who were active in the 7 days ending that day.",
      a: "The trap is that the 7-day number is not the sum of the daily numbers, because a user active on three days counts once. So I build a date spine, one row per calendar day, so that days with no events still appear. Then I left join the events whose day is after the spine day minus 7 and on or before the spine day, group by the spine day, and take COUNT of DISTINCT user ids. I do not use a window function here: PostgreSQL and SQLite both reject DISTINCT inside a window aggregate, and I checked. On my sample, the daily counts for 1 to 7 December add to 5, but only 3 different users were active. If the table is huge, I would say the join is about 7 times the event rows, and reduce to one row per user and day first.",
      short: "A user active on three days counts once, so the 7-day number is not the sum of the daily numbers. I build a date spine, one row per calendar day, left join the events in the 7 days ending on each day, and group by day with a count of distinct users. The spine keeps days with no events. I avoid a window function: PostgreSQL and SQLite reject `DISTINCT` inside a window aggregate.",
      points: ["**Not a sum.** A user active on three days counts once, so daily counts cannot be added.", "**Date spine.** One row per calendar day, so days with no events still appear.", "**Join the window.** Left join events after the day minus 7 and on or before the day, then count distinct users.", "**No window function.** PostgreSQL and SQLite reject `DISTINCT` inside a window aggregate.", "**Huge table.** The join is about 7 times the event rows; reduce to one row per user and day first."],
      basis: "know",
      s: "c-amzn-bie-a p-prepfully-meta p-iq-stripe p-prachub-de2 sqlite-window pg-srf pg-date pg-window",
      terms: ["window-function", "sql-lag-lead", "sql-rows-frame", "sql-range-frame"],
      see: "db#t-window bi#t-sql",
      deep: [
        "**A frame by time.** PostgreSQL and DuckDB also accept `RANGE BETWEEN INTERVAL '2 days' PRECEDING AND CURRENT ROW` on a date column, which covers 3 calendar days even when one is missing. The sum is right: 150 on 4 December, from the 2nd and the 4th (tested). The average is not the gap-filled one: it divides by the 2 days that have rows and gave 75, not 50 (tested), so fill the days first when a missing day means 0. The frame may be given in `ROWS` or `RANGE` with an offset. [[pg-expr]] In PostgreSQL it still cannot count distinct values.",
        "**The default frame.** With `ORDER BY` and no frame, a window runs from the start to the current row's last peer, so tied days are included together. [[pg-expr]]"
      ] },
    { id: "nth", group: "sql", imp: "more", title: "Nth highest: ties, too few rows and no window function",
      why: "Ranking and top N questions are 14 of 87 (our count). Reported: the third highest salary (SQL-010, Amazon BIE, a personal blog, not linked), the second highest (SQL-066, Visa) [[c-visa]], all projects tied for the most employees (SQL-058) [[p-prachub-de2]], and an Airbnb top N where the candidate had to ask how ties count (SQL-046). [[c-airbnb]] The database guide shows `DENSE_RANK` for the second highest; this topic is the twists.",
      what: "Rank the distinct values with DENSE_RANK, keep rank N, and wrap the result in MAX, so the answer is NULL when there are fewer than N values.",
      more: [
        { title: "Salaries 100, 90, 90, 80 and 70 (tested)",
          head: ["Salary", "ROW_NUMBER", "RANK", "DENSE_RANK"],
          rows: [["100", "1", "1", "1"], ["90", "2", "2", "2"], ["90", "3", "2", "2"], ["80", "4", "4", "3"], ["70", "5", "5", "4"]] },
        { title: "Three ways to the third highest (tested)",
          code: [
            "-- 1. window function, NULL when there are fewer than 3 values",
            "SELECT MAX(salary) AS third",
            "FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr FROM emp) t",
            "WHERE dr = 3;",
            "",
            "-- 2. no window: distinct values, skip 2",
            "SELECT (SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 2) AS third;",
            "",
            "-- 3. no window, no LIMIT: exactly 2 distinct salaries above it",
            "SELECT DISTINCT e.salary FROM emp e",
            "WHERE (SELECT COUNT(DISTINCT x.salary) FROM emp x WHERE x.salary > e.salary) = 2;"
          ].join("\n"),
          note: "All three return 80 in SQLite. Asked for the 5th highest, method 1 returns NULL and method 2 returns NULL, because both sit in an outer query that always returns one row (tested)." },
        [
          "**Why `MAX` gives NULL.** Except for count, aggregates return null when no rows are selected. [[pg-agg]]",
          "**`LIMIT` needs `ORDER BY`.** Without it, which rows come back is not defined. [[pg-select]]",
          "**The three functions.** `RANK` leaves gaps after ties; `DENSE_RANK` counts groups of tied values. [[pg-window]]"
        ]
      ],
      breaks: [
        "**`ROW_NUMBER` for the Nth highest.** The two 90s get 2 and 3, so it returned 90 as the third highest (tested).",
        "**`RANK() = 3`.** After a tie for second there is no rank 3 at all: 0 rows (tested).",
        "**Returning no rows.** Ask what \"not enough salaries\" should return. NULL is the usual answer.",
        "**`LIMIT 1 OFFSET 2` without `DISTINCT`.** The tie makes the third row a 90."
      ],
      checks: [
        "**`DENSE_RANK`:** gives tied values the same rank and leaves no gaps. [[pg-window]]",
        "**`RANK`:** gives tied values the same rank and leaves gaps after them. [[pg-window]]",
        "**Correlated subquery:** a subquery that uses a column of the outer row, so it runs again for each outer row."
      ],
      next: [
        { q: "Now the second highest salary in each department.",
          a: "Add `PARTITION BY dept` to the `DENSE_RANK`, keep rank 2 and group by department. A department with a single salary drops out; start from the department list with a `LEFT JOIN` if it must show NULL." },
        { q: "Return every project tied for the most employees.",
          a: "Count per project, then keep the counts equal to the largest count, or `DENSE_RANK() OVER (ORDER BY n DESC) = 1`. `ORDER BY n DESC LIMIT 1` is wrong because it drops the tie; on the example it must return both p1 and p2 (tested)." },
        { q: "Do it without a window function and without LIMIT.",
          a: "The correlated count: keep the salary with exactly N minus 1 distinct salaries above it. It runs once per row, so say it is slow on a big table." },
        { q: "One salary is NULL. Does your answer change?",
          a: "It can. PostgreSQL puts NULLs first in a descending sort, so `DENSE_RANK` and the `OFFSET` method returned 90 as the third highest; SQLite and DuckDB put them last and returned 80 (tested). [[pg-select]] The correlated count gave 80 in all three. Add `WHERE salary IS NOT NULL`, and say why." }
      ],
      q: "Find the third highest salary.",
      a: "First I ask whether ties count once. If two people earn 90, is 80 the third highest or the fourth? Usually the question means distinct salaries, so I use DENSE_RANK, which gives tied values the same rank and leaves no gap. ROW_NUMBER would wrongly return 90 here, and RANK would skip rank 3 altogether. Then I keep rank 3. If there are fewer than three distinct salaries, a plain filter returns no rows, and most graders want NULL, so I wrap it: SELECT MAX of the salary from the ranked rows where the rank is 3. MAX over no rows returns NULL. Without window functions, SELECT DISTINCT salary ordered from high to low with LIMIT 1 OFFSET 2 works, inside a scalar subquery so it also gives NULL. A third way is a correlated count: keep the salary with exactly two distinct salaries above it. On my sample all three return 80.",
      short: "I ask whether ties count once, then use `DENSE_RANK`, which gives tied salaries one rank and leaves no gap. With two tied for second at 90, `ROW_NUMBER` wrongly returns 90, and `RANK` has no rank 3. I keep rank 3 and wrap it in `MAX`, so fewer than three distinct salaries gives NULL, not zero rows. Without window functions, `LIMIT 1 OFFSET 2` on distinct salaries, highest first, in a scalar subquery works too.",
      points: ["**Ask about ties.** Do two people at 90 make 80 the third highest or the fourth?", "**`DENSE_RANK`.** Ties share a rank with no gap; `ROW_NUMBER` returns 90 and `RANK` has no rank 3.", "**NULL when too few.** Wrap rank 3 in `MAX`; over no rows it returns NULL, not zero rows.", "**No window function.** `LIMIT 1 OFFSET 2` on distinct salaries, highest first, inside a scalar subquery.", "**Correlated count.** Keep the salary with exactly two distinct salaries above it; slow on big tables."],
      basis: "know",
      s: "c-visa p-prachub-de2 c-airbnb pg-window pg-agg pg-select",
      terms: ["dense-rank", "sql-rank"],
      see: "db#t-window",
      deep: [
        "**Top N per group with ties.** `DENSE_RANK() <= 3` can return more than 3 rows per group. `ROW_NUMBER() <= 3` returns at most 3, and when a tie crosses the cut, which tied row stays is not fixed unless you add a tie-breaker. Say which one you chose and why."
      ] },
    { id: "latest", group: "sql", imp: "more", title: "The latest row per key, and a cheap upsert",
      why: "Deduplication and the latest row are 7 of 87 SQL questions (our count): each customer's most recent loan (SQL-084, Remitly, prep site) [[p-remitly]], current follows from a log of follow and unfollow events (SQL-038, Meta, prep site) [[p-prachub-de3]], returning duplicate rows (SQL-063) and deduplicating early with `ROW_NUMBER` (SQL-062, Coinbase, prep site). [[p-iq-coinbase]] Updating a cumulative history table cheaply (SQL-065, Snowflake) is the one upsert question, from a search extract only.",
      what: "Number each key's rows with ROW_NUMBER, newest first, with a tie-breaker, and keep row 1. Do the same to a new batch before a MERGE: a key that appears twice makes the MERGE fail, load the key twice or keep the wrong row, depending on the engine.",
      more: [
        { title: "Latest loan per customer (tested)",
          code: [
            "SELECT customer_id, loan_id",
            "FROM (",
            "  SELECT l.*, ROW_NUMBER() OVER (",
            "           PARTITION BY customer_id",
            "           ORDER BY opened_at DESC, loan_id DESC) AS rn   -- loan_id breaks ties",
            "  FROM loans l",
            ") x",
            "WHERE rn = 1;",
            "",
            "-- PostgreSQL and DuckDB only, same result:",
            "SELECT DISTINCT ON (customer_id) customer_id, loan_id",
            "FROM loans ORDER BY customer_id, opened_at DESC, loan_id DESC;"
          ].join("\n"),
          note: "Customer 8 opened loans 3 and 4 on the same day. Both queries return loan 4 for that customer (tested in PostgreSQL 16 and DuckDB 2.0.1; SQLite has no `DISTINCT ON`, and the first query gave the same there). A join to `MAX(opened_at)` per customer returned both 3 and 4 (tested)." },
        { title: "A cheap upsert in PostgreSQL: one row per key, newer rows only (tested)",
          code: [
            "MERGE INTO dim d",
            "USING (",
            "  SELECT id, city, updated_at",
            "  FROM (SELECT b.*, ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) AS rn",
            "        FROM batch b) x",
            "  WHERE rn = 1",
            ") s ON s.id = d.id",
            "WHEN MATCHED AND s.updated_at > d.updated_at THEN",
            "  UPDATE SET city = s.city, updated_at = s.updated_at",
            "WHEN NOT MATCHED THEN",
            "  INSERT (id, city, updated_at) VALUES (s.id, s.city, s.updated_at);"
          ].join("\n"),
          note: "The batch had two rows for id 1. Run on the raw batch, PostgreSQL 16 stopped with \"MERGE command cannot affect row a second time\" (tested). Its manual says the join must give at most one source row for each target row. [[pg-merge]] Snowflake returns an error in the same case by default, and suggests grouping the source. [[sf-merge]] DuckDB 2.0.1 raised no error and kept the older of the two rows (tested), although its manual says this MERGE should fail. [[duck-merge]] SQLite has no MERGE; `INSERT ... ON CONFLICT (id) DO UPDATE ... WHERE excluded.updated_at > dim.updated_at` gave the same 3 rows (tested)." },
        [
          "**Why it is cheap.** It touches only the keys in the batch. Dedup the batch, match on the key, and update only when the incoming row is newer.",
          "**History instead of overwrite.** For a type 2 slowly changing dimension, close the current row and insert a new one; see Keeping history when a value changes, in the BI guide."
        ]
      ],
      breaks: [
        "**Ordering by the date only.** Two rows on the same date come back in any order, so the answer can change between runs.",
        "**MERGE straight from the raw batch.** One key twice in the source, when that key is already in the target, is an error in PostgreSQL and, by default, in Snowflake. A new key is inserted twice, unless a primary key stops the second copy (tested in PostgreSQL). [[sf-merge]]",
        "**Updating every matched row.** A late, older row then overwrites newer data. Compare the timestamps.",
        "**`SELECT DISTINCT` to remove duplicates.** It only removes rows that are identical in every column."
      ],
      checks: [
        "**Upsert:** insert a row if its key is new, update it if the key exists.",
        "**Tie-breaker:** a second sort column, such as an id, so the order is always the same.",
        "**`DISTINCT ON`:** a PostgreSQL extension, also in DuckDB, that keeps the first row of each group in the `ORDER BY` order. [[pg-select]]"
      ],
      next: [
        { q: "Delete duplicate transactions, keeping the smallest id for each customer, date and amount.",
          a: "`DELETE FROM tx WHERE id IN (SELECT id FROM (SELECT id, ROW_NUMBER() OVER (PARTITION BY customer_id, day, amount ORDER BY id) AS rn FROM tx) x WHERE rn > 1)`. On six rows it kept ids 1, 3 and 4 (tested in PostgreSQL). Run the inner `SELECT` first and count what will go." },
        { q: "Count the active follows from a log of follow and unfollow events.",
          a: "Keep each follower and followee pair's latest event with `ROW_NUMBER`, then count the pairs whose latest action is follow. The example has 3 (tested)." },
        { q: "The batch has two rows for one key. What does your MERGE do?",
          a: "If that key is already in the target, PostgreSQL stops with an error, which is the safe outcome (tested). A new key is inserted twice, or stopped by the primary key, and DuckDB 2.0.1 kept one of the two rows with no error (tested). So dedup the batch first with a rule you can state, such as the latest `updated_at` wins." },
        { q: "A late row arrives that is older than the one you have.",
          a: "`WHEN MATCHED AND s.updated_at > d.updated_at` skips it. Without that guard, the old value would overwrite the new one." }
      ],
      q: "Return each customer's most recent loan. Two loans can share an open date.",
      a: "I number each customer's loans with ROW_NUMBER, partitioned by customer and ordered by open date from newest to oldest, then by loan id from highest to lowest as a tie-breaker, and keep row number 1. The tie-breaker matters: without it, two loans on the same date come back in any order, and the answer can change from one run to the next. The other common answer, a join to the maximum open date per customer, returns both tied loans; on my sample, customer 8 came back twice. That might be what they want, so I ask. In PostgreSQL, DISTINCT ON with the same order is a shorter way to write it. The same pattern answers the current follows from a log of follow and unfollow events: keep each pair's latest event, then count the ones whose action is follow.",
      short: "I number each customer's loans with `ROW_NUMBER`, newest open date first and the loan id as a tie-breaker, and keep row 1. Without the tie-breaker, two loans on one date come back in any order, so the answer can change between runs. A join to each customer's latest date returns both tied loans, which may be what they want, so I ask. In PostgreSQL, `DISTINCT ON` with the same order is shorter.",
      points: ["**`ROW_NUMBER`, keep row 1.** Partition by customer, newest open date first.", "**Tie-breaker.** Order by loan id too, so two loans on one date always come back the same way.", "**Max date join.** It returns both tied loans; ask whether that is wanted.", "**`DISTINCT ON`.** A shorter PostgreSQL way with the same order.", "**Same pattern.** Current follows: keep each pair's latest event, then count those whose action is follow."],
      basis: "know",
      s: "p-remitly p-prachub-de3 p-iq-coinbase pg-merge sf-merge pg-window",
      terms: ["upsert", "snowflake-nondeterministic-merge", "scd-type-2", "window-function", "sql-qualify"],
      see: "bi#t-incremental bi#t-scd",
      deep: [
        "**`QUALIFY` in a warehouse.** Snowflake, BigQuery, DuckDB and Spark SQL from 4.2 filter on a window result directly: `QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY opened_at DESC, loan_id DESC) = 1` returned loans 2, 4 and 5 in DuckDB 2.0.1, and PostgreSQL 16 and SQLite rejected it (tested). [[sf-qualify]] [[spark-select]] Use the subquery when you do not know the engine.",
        "**Two rows that MERGE would change.** PostgreSQL's manual says a later attempt to change a row already changed by the same MERGE causes an error, and that you should make the join give at most one candidate row per target row. [[pg-merge]]",
        "**Insert and delete in one statement.** A MERGE can also delete with `WHEN MATCHED AND ... THEN DELETE`, which is how a cumulative table can drop closed accounts in the same pass. [[pg-merge]]"
      ] },
    { id: "speed", group: "sql", imp: "more", title: "Speed follow-ups: one pass, CTEs and correlated subqueries",
      why: "Optimization is 7 of 87 SQL questions, and CTE or subquery questions 6 (our count). A Meta data engineer prep page lists rewriting a large query to scan its tables fewer times (SQL-035) [[p-prachub-de2]]; Visa's big data round asked about subqueries, CTEs and correlated subqueries (SQL-071) [[c-visa]]; Amazon's data engineer elimination round asked how you optimize a query (SQL-016). [[c-amzn-de]] Reading plans and indexes is in the database guide, and warehouse cost in the BI guide.",
      what: "When they ask whether it can be faster, look for the same table read several times, a subquery that runs once per row, and work the database cannot skip. Rewrite it to one pass, show the plan, and prove the result did not change.",
      more: [
        { title: "Three scans become one (tested)",
          code: [
            "-- before: three CTEs on events (views, carts, buyers), then two LEFT JOINs",
            "-- after:",
            "SELECT day,",
            "       SUM(CASE WHEN kind = 'view' THEN 1 ELSE 0 END)       AS views,",
            "       SUM(CASE WHEN kind = 'cart' THEN 1 ELSE 0 END)       AS carts,",
            "       COUNT(DISTINCT CASE WHEN kind = 'buy' THEN user_id END) AS buyers",
            "FROM events",
            "WHERE day >= '2026-12-01'",
            "GROUP BY day;"
          ].join("\n"),
          note: "Both versions returned the same rows on the example (tested in SQLite). A `CASE` with no `ELSE` gives NULL, and `COUNT` skips NULLs, so `buyers` counts only buying users." },
        { title: "What PostgreSQL 16 did with a CTE and a correlated subquery (tested)",
          code: [
            "WITH t AS (...) used once   ->  HashAggregate / Seq Scan on orders   (folded in)",
            "WITH t AS (...) used twice  ->  CTE t computed once, then CTE Scan on t a, CTE Scan on t b",
            "",
            "SELECT c.id, (SELECT SUM(o.amount) FROM orders o WHERE o.customer_id = c.id) FROM customers c;",
            "  ->  Seq Scan on customers c / SubPlan 1 / Seq Scan on orders o   (runs per customer)",
            "",
            "SELECT c.id, t.s FROM customers c LEFT JOIN (SELECT customer_id, SUM(amount) s",
            "  FROM orders GROUP BY customer_id) t ON t.customer_id = c.id;",
            "  ->  Hash Right Join / HashAggregate / Seq Scan on orders   (one pass)"
          ].join("\n"),
          note: "Plans from `EXPLAIN (COSTS OFF)` on 1,000 customers and 20,000 orders, shortened. The correlated version and the join returned identical results (tested). A CTE referenced once is folded into the outer query, and one referenced more than once is not, unless you write `MATERIALIZED` or `NOT MATERIALIZED`. [[pg-with]] A subplan can run again for each outer row. [[pg-explain]]" },
        [
          "**`EXPLAIN ANALYZE` runs the query.** For an `INSERT`, `UPDATE` or `DELETE`, wrap it in `BEGIN` and `ROLLBACK`. [[pg-explain]]",
          "**`UNION` against `UNION ALL`.** `UNION` removes duplicate rows, which costs a sort or a hash; `UNION ALL` keeps them. [[pg-union]]"
        ]
      ],
      breaks: [
        "**\"CTEs are always faster\" or \"always slower\".** It depends on the engine and on how many times the CTE is used. [[pg-with]]",
        "**\"Add an index on every column.\"** Indexes slow writes and help only the filters and joins that use them.",
        "**Calling it faster without proof.** Show the plan, and show that the result is the same.",
        "**\"`EXPLAIN ANALYZE` is safe on a delete.\"** It really runs the statement. [[pg-explain]]"
      ],
      checks: [
        "**Conditional aggregation:** several counts or sums from one pass, each with its own `CASE`.",
        "**`EXPLAIN`:** shows the plan the database chose, with its estimated rows and cost.",
        "**`MATERIALIZED`:** PostgreSQL's keyword that makes a CTE be computed once and stored. [[pg-with]]"
      ],
      next: [
        { q: "Does a CTE run once?",
          a: "In PostgreSQL, a CTE used once is folded into the outer query, and one used twice is computed once and read twice; the plan showed a CTE Scan for each use (tested). `MATERIALIZED` and `NOT MATERIALIZED` override that. [[pg-with]] Other engines differ, so check the plan." },
        { q: "When is a correlated subquery fine?",
          a: "When the outer side is small and an index serves the inner lookup, or as `EXISTS`, which can stop at the first match. Rewrite it as a join to a pre-aggregated table when the outer side is big." },
        { q: "GROUP BY or a window function?",
          a: "`GROUP BY` returns one row per group. A window function keeps every row and puts the group value beside it. Use the window when you need row detail next to a total, such as a share of the total." },
        { q: "Is UNION or UNION ALL faster?",
          a: "`UNION ALL`, because `UNION` has to find and remove duplicates. Use `UNION` only when duplicates are possible and unwanted. [[pg-union]]" }
      ],
      q: "This report reads the events table three times: once for views, once for carts and once for buyers. Make it faster.",
      a: "All three parts filter the same table on the same dates, so I can read it once. I group by day and use conditional aggregation: the sum of a CASE that is 1 for a view and 0 otherwise, the same for carts, and for buyers a COUNT of DISTINCT over a CASE that returns the user id only for a purchase, since a CASE with no ELSE gives NULL and COUNT skips NULLs. That replaces three scans and two joins with one scan. Then I prove it: both versions gave identical rows on my sample. I would also show the plan with EXPLAIN, and use EXPLAIN ANALYZE only inside a transaction I roll back if the statement changes data, because ANALYZE really runs it. If they ask about CTEs: in PostgreSQL, a CTE used once is folded into the main query, and one used twice is computed once and stored.",
      short: "All three parts filter the same table on the same dates, so I read it once. I group by day with conditional aggregation: a `CASE` sum for views, another for carts, and a distinct count of user ids from a `CASE` that returns the id only for a purchase. That turns three scans and two joins into one scan. Then I prove it: the same rows as before, and the plan from `EXPLAIN`.",
      points: ["**One scan.** Same table, same dates: read it once instead of three times.", "**Conditional aggregation.** A `CASE` inside each sum or count gives views, carts and buyers in one pass.", "**Buyers.** A `CASE` with no `ELSE` gives NULL, and `COUNT` skips NULLs, so only buyers count.", "**Prove it.** Show both versions give identical rows, and show the plan with `EXPLAIN`.", "**`EXPLAIN ANALYZE` runs it.** Use it on a statement that changes data only inside a transaction you roll back."],
      basis: "know",
      s: "p-prachub-de2 c-visa c-amzn-de pg-with pg-explain pg-union",
      terms: ["cte", "explain", "union-all", "conditional-aggregation"],
      see: "bi#t-speed db#t-plans",
      deep: [
        "**Filter early, but let the planner do it.** Most engines push a `WHERE` on the outer query down into a folded CTE or subquery. The plan above for the single-use CTE shows the filter on the aggregate itself. Check the plan rather than hand-moving every filter."
      ] }
  ]);
})();
