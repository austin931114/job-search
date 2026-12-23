// SQL and Python coding rounds, part 4: five more SQL topics (less common, or missing on the site before), then Python data tasks.
(function () {
  var G = window.INTERVIEW.coding;
  G.topics = (G.topics || []).concat([
    { id: "islands", group: "sql", imp: "less", title: "Runs of days: gaps and islands when days repeat",
      why: "Gaps and islands are 5 of 87 SQL questions, all from data engineer loops (our count): consecutive logins (SQL-015, Amazon) [[c-amzn-de]], impressions on 7 days in a row (SQL-048, Airbnb) [[c-airbnb]], the most rentals over a run of full weeks (SQL-036) and merging overlapping driving times (SQL-057), both from a prep site. [[p-prachub-de2]] For a data engineer loop, treat it as More important.",
      what: "Reduce to one row per user and day. Subtract each row's ROW_NUMBER from its date: the days of one unbroken run all give the same result. Group by it and keep the groups with N days or more.",
      more: [
        { title: "Users with 3 or more days in a row, PostgreSQL (tested)",
          code: [
            "WITH d AS (SELECT DISTINCT user_id, day FROM logins),        -- one row per user and day",
            "g AS (",
            "  SELECT user_id, day,",
            "         day - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day))::int AS grp",
            "  FROM d",
            ")",
            "SELECT user_id, MIN(day) AS first_day, MAX(day) AS last_day, COUNT(*) AS days",
            "FROM g",
            "GROUP BY user_id, grp",
            "HAVING COUNT(*) >= 3;"
          ].join("\n"),
          note: "User 1 logged in on 1, 2, 2 and 3 December. With the DISTINCT, the run 1 to 3 December is found; without it, the second login on the 2nd takes a row number but not a new date, and user 1 was missed (tested in SQLite and PostgreSQL 16). User 3 has two runs, so return `DISTINCT user_id` if the question asks for users." },
        { title: "How the key works, for user 3",
          head: ["Day", "Row number", "Day minus row number", "Run"],
          rows: [["5 Dec", "1", "4 Dec", "first"], ["6 Dec", "2", "4 Dec", "first"], ["7 Dec", "3", "4 Dec", "first"], ["10 Dec", "4", "6 Dec", "second"], ["11 Dec", "5", "6 Dec", "second"], ["12 Dec", "6", "6 Dec", "second"]] },
        { title: "Merge overlapping intervals in SQL, SQLite (tested)",
          code: [
            "WITH flagged AS (",
            "  SELECT driver, start_min, end_min,",
            "         CASE WHEN start_min <= MAX(end_min) OVER (",
            "                   PARTITION BY driver ORDER BY start_min, end_min",
            "                   ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING)",
            "              THEN 0 ELSE 1 END AS new_block",
            "  FROM drives",
            "),",
            "numbered AS (",
            "  SELECT *, SUM(new_block) OVER (PARTITION BY driver ORDER BY start_min, end_min",
            "                                 ROWS UNBOUNDED PRECEDING) AS block",
            "  FROM flagged",
            ")",
            "SELECT driver, SUM(e - s) AS busy_minutes",
            "FROM (SELECT driver, block, MIN(start_min) AS s, MAX(end_min) AS e",
            "      FROM numbered GROUP BY driver, block) b",
            "GROUP BY driver;"
          ].join("\n"),
          note: "Driver 1's six drives add to 98 raw minutes but only 70 real ones in 3 blocks (tested). A row starts a new block when it starts after the latest end so far." }
      ],
      breaks: [
        "**No `DISTINCT` first.** A repeated day breaks the run.",
        "**Counting rows with `DENSE_RANK`.** `DENSE_RANK` also handles repeated days, but then count distinct days, not rows.",
        "**Returning one row per run.** If they asked for users, a user with two runs appears twice."
      ],
      checks: [
        "**Gaps and islands:** finding unbroken runs (islands) and the breaks between them (gaps).",
        "**`ROW_NUMBER`:** numbers the rows 1, 2, 3 in the window's order, with no ties. [[pg-window]]"
      ],
      next: [
        { q: "Runs of whole weeks instead of days.",
          a: "Turn each date into the Monday of its week, `date_trunc('week', day)` in PostgreSQL (23 and 27 December both gave 21 December, tested), keep one row per user and week, and number the weeks: week number minus row number is the key. On the example, customer 1 had a run of 3 weeks (tested)." },
        { q: "Group events into sessions, with a new session after 30 minutes of nothing.",
          a: "Flag a row as a new session when the time since the previous event, from `LAG`, is over 30 minutes or there is no previous event. A running `SUM` of the flags is the session number." },
        { q: "Total driving time when the drives overlap.",
          a: "Sort by start, start a new block when a drive starts after the latest end so far, number the blocks with a running sum, then take each block's first start and last end. 70 minutes, not 98, on the example (tested)." },
        { q: "The longest streak for each user.",
          a: "The same groups, then the largest group size per user." }
      ],
      q: "Find the users who logged in on at least 3 days in a row. A user can log in several times a day.",
      a: "Repeated logins are the trap, so I start with SELECT DISTINCT user id and login day. Then, for each user, I number the days in order with ROW_NUMBER. In an unbroken run the date goes up by one each row and so does the row number, so the date minus the row number stays the same; the first gap changes it. That constant is my group key. I group by user and that key, and keep the groups with a count of 3 or more. If I skip the DISTINCT, a second login on one day takes a row number but not a new date, and it breaks the run: on my sample, user 1 logged in on the 1st, twice on the 2nd and on the 3rd, and was missed without the DISTINCT. At the end I return each user once, because one user can have two runs.",
      basis: "know",
      s: "c-amzn-de c-airbnb p-prachub-de2 pg-window",
      terms: ["gaps-and-islands", "window-function", "sql-window-frame"],
      see: "db#t-window",
      deep: [
        "**With `LAG` instead.** Flag a row when the day before it is not yesterday, then take a running `SUM` of the flags as the run number. Same result, two steps. Know one way well and mention the other."
      ] },
    { id: "selfjoin", group: "sql", imp: "more", title: "Employee and manager: the self join that keeps the top boss",
      why: "Self joins are 4 of 87 SQL questions (our count): each employee with their manager's name (SQL-012, Amazon BIE) [[c-amzn-bie-d]], employees and their managers (SQL-067, Visa) [[c-visa]], and people who checked out a book on a day someone else returned one (SQL-023, Meta, prep site). [[p-aced-meta]] It takes minutes to learn, and Amazon asks it, so it is tagged More important.",
      what: "Join the table to itself with two names: e for the employee and m for the manager. Make it a LEFT JOIN, so the person with no manager stays.",
      more: [
        { title: "Manager names, a comparison and the chain to the top, SQLite (tested)",
          code: [
            "SELECT e.name AS employee, m.name AS manager",
            "FROM employees e",
            "LEFT JOIN employees m ON m.id = e.manager_id;      -- 5 rows; an inner join gives 4",
            "",
            "SELECT e.name FROM employees e",
            "JOIN employees m ON m.id = e.manager_id",
            "WHERE e.salary > m.salary;                          -- earns more than their manager",
            "",
            "WITH RECURSIVE chain(id, name, depth, path) AS (",
            "  SELECT id, name, 0, name FROM employees WHERE manager_id IS NULL",
            "  UNION ALL",
            "  SELECT e.id, e.name, c.depth + 1, c.path || ' > ' || e.name",
            "  FROM employees e JOIN chain c ON e.manager_id = c.id",
            "  WHERE c.depth < 20                                -- stops a loop in bad data",
            ")",
            "SELECT name, depth, path FROM chain;"
          ].join("\n"),
          note: "On 5 made-up people, Ada has no manager. The left join keeps her with a NULL manager; the comparison returns Dee, who earns 220 under Bo's 200; the chain gives Dee and Eli a depth of 2 (tested)." },
        "A recursive CTE has a starting query, `UNION ALL`, and a query that refers to the CTE itself. It repeats until a step returns no rows. With `UNION` instead of `UNION ALL`, duplicate rows are dropped. [[pg-with]]"
      ],
      breaks: [
        "**An inner join for the manager list.** It drops the top boss.",
        "**Joining on `e.id = m.manager_id`.** That gives each person's reports, the other direction. Check one row by hand.",
        "**A recursive CTE with no stop.** A loop in the data, such as two people managing each other, never ends. Add a depth limit."
      ],
      checks: [
        "**Self join:** a join of a table to itself, with two aliases.",
        "**Recursive CTE:** a `WITH RECURSIVE` query that adds rows step by step from the rows of the step before. [[pg-with]]"
      ],
      next: [
        { q: "Who earns more than their manager?",
          a: "An inner join this time, since the boss has nobody to compare with, plus `WHERE e.salary > m.salary`. Dee on the example (tested)." },
        { q: "Count the people who checked out a book on a day someone else returned one.",
          a: "`EXISTS` on the same loans table: a return on the same day by a different user. Count distinct users: 2 on the example (tested). `EXISTS` cannot count a person twice when several people returned books that day." },
        { q: "Show each person's level under the CEO.",
          a: "The recursive CTE carries `depth + 1` from each manager to their reports." }
      ],
      q: "From one employees table with id, name and manager id, list every employee with their manager's name.",
      a: "I use the table twice with two aliases: e for the employee and m for the manager, joined on m dot id equals e dot manager id. It has to be a LEFT JOIN. The top boss has no manager, so their manager id is NULL, and an inner join would drop them: on my sample of five people, the inner join returned 4 rows and the left join 5. I would show the boss's manager as NULL, or as a word like none with COALESCE if they want text. The usual follow-up is who earns more than their manager. That one is an inner join, because the boss has nobody to compare with, plus a filter on the two salaries. If they ask for the whole chain up to the top, I use a recursive CTE: start from the person with no manager, then keep joining the people whose manager is in the step before, with a depth limit in case the data has a loop.",
      basis: "know",
      s: "c-amzn-bie-d c-visa p-aced-meta pg-with",
      terms: ["sql-recursive-cte", "left-join", "sql-exists"],
      see: "db#t-joins" },
    { id: "debug", group: "sql", imp: "less", title: "Find and fix a broken query, and a failing INSERT ... SELECT",
      why: "Debugging is 3 of 87 SQL questions, and explaining the order a query runs in 3 more (our count): fix a Hive daily active users query over a partitioned events table and explain why a Hive `INSERT` from a `SELECT` fails (SQL-051, SQL-053, TikTok, prep site) [[p-prachub-de2]], and explain why a multi-table query returned far fewer rows than expected (SQL-080, Home Depot). [[c-homedepot]]",
      what: "Read the query in the order the database runs it: FROM and joins, WHERE, GROUP BY and HAVING, SELECT, ORDER BY. Check the rows at each step. In INSERT ... SELECT, columns match by position, not by name.",
      more: [
        { title: "A broken daily active users query, and the fix, SQLite (tested)",
          code: [
            "-- broken: one day with 4",
            "SELECT date(ts) AS day, COUNT(*) AS dau",
            "FROM events",
            "WHERE ts BETWEEN '2026-12-01' AND '2026-12-02'",
            "GROUP BY date(ts);",
            "",
            "-- fixed: two days with 2 each",
            "SELECT date(ts) AS day, COUNT(DISTINCT user_id) AS dau",
            "FROM events",
            "WHERE ts >= '2026-12-01' AND ts < '2026-12-03'",
            "  AND user_id IS NOT NULL",
            "GROUP BY date(ts);"
          ].join("\n"),
          note: "Three faults: `BETWEEN` with a date as the upper end stops at midnight, so all of 2 December was lost; `COUNT(*)` counts events, not users; and one event has no user (tested). On a partitioned table there is a fourth, in the next table." },
        { title: "The fourth fault: the filter misses the partition column, PostgreSQL 16 (tested with EXPLAIN)",
          head: ["The WHERE clause", "Partitions read", "Why"],
          rows: [
            ["`ts >= '2026-12-01' AND ts < '2026-12-02'`", "All 3", "`ts` is not the partition column, so no partition can be ruled out"],
            ["`CAST(dt AS text) = '2026-12-01'`", "All 3", "A function around the partition column hid it from the planner"],
            ["`dt = DATE '2026-12-01'`", "1", "A plain condition on the partition column"],
            ["`dt = DATE '2026-12-01' AND ts >= ... AND ts < ...`", "1", "Keep the time filter for exact edges, and add the partition filter"]
          ] },
        { title: "The order a SELECT runs in",
          head: ["Step", "Clause", "What it means for bugs"],
          rows: [
            ["1", "`FROM` and joins", "Row counts change here: fan-out or lost rows"],
            ["2", "`WHERE`", "Filters rows; cannot use aggregates or `SELECT` aliases"],
            ["3", "`GROUP BY`, `HAVING`", "One row per group; `HAVING` can use aggregates"],
            ["4", "`SELECT`", "Aliases are made here; window functions run here"],
            ["5", "`ORDER BY`, `LIMIT`", "Can use the `SELECT` aliases"]
          ] },
        { title: "Why an INSERT ... SELECT fails, PostgreSQL 16 (tested)",
          code: [
            "INSERT INTO daily SELECT user_id, event_day, amount FROM src;",
            "-- ERROR: column \"event_day\" is of type date but expression is of type integer",
            "",
            "INSERT INTO daily SELECT event_day, user_id, amount, extra FROM src;",
            "-- ERROR: INSERT has more expressions than target columns",
            "",
            "INSERT INTO daily SELECT event_day, user_id, amount FROM src;",
            "-- ERROR: null value in column \"user_id\" ... violates not-null constraint",
            "",
            "INSERT INTO daily (user_id, event_day, amount)       -- name the columns",
            "SELECT user_id, event_day, amount FROM src WHERE user_id IS NOT NULL;   -- works"
          ].join("\n"),
          note: "Without a column list, the target is all the table's columns in their declared order, and values are matched left to right. Columns left out get their defaults. [[pg-insert]]" },
        [
          "**Hive inserts.** The dynamic partition columns must come last in the `SELECT`, in the same order as in `PARTITION()`. From Hive 3.0.0 you may leave out the `PARTITION()` clause, and Hive builds the partition spec itself; the partition columns still come last. `INSERT OVERWRITE` replaces the partition, `INSERT INTO` appends, so a rerun with `INTO` doubles the data. In strict mode, at least one partition column must be static. [[hive-dml]]",
          "**Hive reads.** Hive prunes partitions (skips the ones it does not need) when the condition on the partition column is in the `WHERE` clause, or in the `ON` clause of a join. [[hive-select]] A filter on the event time alone reads every partition. `EXPLAIN DEPENDENCY` lists the partitions a query will read, so run it before and after the fix. [[hive-explain]] PostgreSQL behaved the same way in the table above, and its manual says the planner skips a partition only when it can prove the partition holds no rows that meet the `WHERE` clause. [[pg-partition]]",
          "The steps above follow PostgreSQL's description of `SELECT`. [[pg-select]]"
        ]
      ],
      breaks: [
        "**\"Columns match by name.\"** They match by position. When the types agree, a swap runs with no error: SQLite put 30 in `store_id` and 1 in `qty` (tested).",
        "**Fixing everything at once.** Fix one fault, rerun, compare.",
        "**Using a `SELECT` alias in `WHERE`.** `WHERE` runs before `SELECT`.",
        "**Filtering a partitioned table on the event time only, or wrapping the partition column in a function.** The query is right but reads every partition. Filter on the partition column itself."
      ],
      checks: [
        "**Logical order:** the order in which the clauses of a query take effect, which is not the order they are written in.",
        "**Dynamic partition:** in Hive, a partition whose value comes from the data in each row. [[hive-dml]]"
      ],
      next: [
        { q: "Why does this INSERT ... SELECT fail?",
          a: "Check the column count, then the order, then the types, then the `NOT NULL` columns; PostgreSQL gave a different error for each (tested). Name the target columns in the `INSERT`, so the order cannot slip. [[pg-insert]]" },
        { q: "How can a wrong INSERT run with no error?",
          a: "When the swapped columns have the same type. Compare a few loaded rows with the source after every new load." },
        { q: "The Hive INSERT fails on partitions.",
          a: "Put the dynamic partition columns last in the `SELECT`, in the `PARTITION()` order; from Hive 3.0.0 the `PARTITION()` clause may be left out, but the columns still go last. In strict mode, make one partition column static. [[hive-dml]]" },
        { q: "The query lost rows after a join. Where do you look?",
          a: "Count the rows after each join. Then look for an inner join to a table missing some keys, a filter on a left-joined table in `WHERE`, and keys that differ in type, case or spaces." }
      ],
      q: "This daily active users query shows one day with 4 users, but the data has two days with 2 users each. What is wrong?",
      a: "I read it in the order it runs. The WHERE says the timestamp is between 1 December and 2 December. The timestamps include times, and a date as the upper end means midnight at the start of the 2nd, so all of 2 December is cut off. I change it to greater than or equal to the 1st and less than the 3rd. Next, it uses COUNT of star, which counts events, not users, and user 1 has two events on the 1st. Active users means COUNT of DISTINCT user id. One row also has no user. COUNT of DISTINCT skips NULLs already, but I say it out loud and ask whether those events should be dropped or fixed upstream. After the fix, both days show 2. If the table is partitioned by day, I also filter on the partition column itself, because a filter on the timestamp alone reads every partition. Then I explain each fault in one sentence, because they grade the explanation as well as the fix.",
      basis: "know",
      s: "p-prachub-de2 c-homedepot pg-select pg-insert hive-dml hive-select hive-explain pg-partition",
      terms: ["sql-logical-order", "sql-null"],
      see: "bi#t-reconcile" },
    { id: "strings", group: "sql", imp: "less", title: "Strings in SQL: split, regex and split to rows",
      why: "String parsing is 2 of 87 SQL questions, both missing from the site before this guide: parse full URLs in a clickstream column (SQL-054) and parse pipe-separated key=value strings, then aggregate (SQL-055), both Bloomberg data engineer items on a prep site. [[p-prachub-de3]] Rare, so Less important, but a data engineer round may have one.",
      what: "Know three moves: take the nth piece of a string, pull a pattern out with a regular expression, and turn a list inside a string into rows. Then aggregate as usual. Function names differ by database, so say which one you are using.",
      more: [
        { title: "Key=value pairs to rows and back, PostgreSQL 16 (tested)",
          code: [
            "-- props: 'plan=pro|country=US|seats=3', 'country=CA|plan=free', 'plan=pro|seats=5'",
            "WITH pairs AS (",
            "  SELECT e.event_id,",
            "         split_part(p, '=', 1) AS k,",
            "         split_part(p, '=', 2) AS v",
            "  FROM ev e CROSS JOIN LATERAL string_to_table(e.props, '|') AS p",
            "),",
            "wide AS (",
            "  SELECT event_id,",
            "         MAX(CASE WHEN k = 'plan'  THEN v END)      AS plan,",
            "         MAX(CASE WHEN k = 'seats' THEN v END)::int AS seats",
            "  FROM pairs GROUP BY event_id",
            ")",
            "SELECT plan, COUNT(*) AS events, SUM(seats) AS seats FROM wide GROUP BY plan;",
            "-- free | 1 | (null)       pro | 2 | 8"
          ].join("\n"),
          note: "`unnest(string_to_array(props, '|'))` and `regexp_split_to_table(props, '\\|')` gave the same 7 pairs (tested)." },
        { title: "Host and path from URLs, PostgreSQL 16 (tested)",
          code: [
            "WITH c AS (SELECT id, regexp_replace(lower(url), '^[a-z]+://', '') AS rest FROM clicks)",
            "SELECT id,",
            "       substring(rest from '^([^/?#]+)')                       AS host,",
            "       coalesce(substring(rest from '^[^/?#]+(/[^?#]*)'), '/') AS path,",
            "       substring(rest from '\\?([^#]*)')                        AS query",
            "FROM c;",
            "-- 'HTTP://Shop.Example.com/Help#top' -> shop.example.com, /help",
            "-- 'shop.example.com/search?q=tea'    -> shop.example.com, /search, q=tea"
          ].join("\n"),
          note: "`split_part(url, '/', 3)` failed on the row with no scheme: an empty host (tested). `substring` with a pattern returns the part matched by the first parentheses, or null if nothing matches. [[pg-match]]" },
        { title: "The same moves by database",
          head: ["Task", "PostgreSQL (tested)", "SQLite (tested)"],
          rows: [
            ["The nth piece", "`split_part(s, '|', 2)`; a negative n counts from the end", "`substr` with `instr`"],
            ["A regex capture", "`substring(s from 'pattern')`", "Not built in"],
            ["A list to rows", "`string_to_table`, or `unnest(string_to_array(...))`", "`json_each` on a JSON array, or a recursive CTE"]
          ] },
        "**Snowflake.** `SPLIT_TO_TABLE` is a table function that returns one row per piece, used with `LATERAL` or `TABLE()`. [[sf-split]] `PARSE_URL` returns an object with the scheme, host, path, query and parameters. [[sf-url]] In PostgreSQL, `split_part` with a negative n counts from the end, and `string_to_table` splits a string into rows. [[pg-string]]"
      ],
      breaks: [
        "**Taking the first piece as the plan.** The keys come in any order, and some are missing.",
        "**Splitting a URL by '/' and taking piece 3.** It fails when the scheme is missing (tested).",
        "**Forgetting case.** `Shop.Example.com` and `shop.example.com` group apart. Lower-case first.",
        "**Casting before checking.** One value like `seats=three` makes the cast fail for the whole query. Check it with a pattern first."
      ],
      checks: [
        "**Regular expression:** a pattern that describes text, such as `^([^/?#]+)` for everything up to the first slash, question mark or hash.",
        "**Split to rows:** turn one string holding a list into one row per item, so ordinary `GROUP BY` works on it."
      ],
      next: [
        { q: "Some rows have no country key.",
          a: "`MAX(CASE ...)` gives NULL for them, and `COUNT(country)` skips them. Report how many there are, rather than dropping the events." },
        { q: "Do it in SQLite, which has no split function.",
          a: "Turn the list into a JSON array with `replace` and read it with `json_each`, or walk the string with a recursive CTE using `instr` and `substr`. Both gave 7 pairs (tested). The JSON trick breaks if a value contains a double quote." },
        { q: "How do you know no URL was parsed wrongly?",
          a: "Count the rows where the host came out NULL or empty, and look at a few. The pattern above matched every row of the example (tested)." },
        { q: "This runs in every report and is slow.",
          a: "Parse once into a clean table with real columns, and let reports read that. That beats tuning the string functions." }
      ],
      q: "A column holds strings like plan=pro, country=US and seats=3, joined by pipe characters. Count the events and total the seats for each plan.",
      a: "I split the string into rows first, then each piece into a key and a value, then pivot back. In PostgreSQL, string_to_table on the pipe gives one row per pair, and split_part on the equals sign gives the key as piece 1 and the value as piece 2. Then I group by event and use MAX of a CASE to get one column per key, cast seats to an integer, and group by plan. The keys come in any order and some are missing, which is why I do not just take the first piece. On my sample, plan pro had 2 events and 8 seats, and free had 1 event and no seats. If they want URLs, I lower-case first and use substring with a regular expression for the host, because splitting on the slash fails when the scheme is missing. In Snowflake I would use SPLIT_TO_TABLE and PARSE_URL.",
      basis: "know",
      s: "p-prachub-de3 pg-string pg-match sf-split sf-url",
      terms: ["conditional-aggregation"],
      see: "db#t-names",
      deep: [
        "**Newer regex functions.** PostgreSQL 15 added `regexp_substr` and friends; `substring(s from pattern)` and `regexp_match` work in older versions too. [[pg-match]]"
      ] },
    { id: "state", group: "sql", imp: "less", title: "Carrying state from row to row",
      why: "One SQL question, missing from the site before this guide: process seat reservation requests one by one, in order (SQL-073, Capital One data analyst, prep site). [[p-iq-c1-da]] Rare, so Less important. It is also the honest answer to \"can SQL even do this?\"",
      what: "When each row's result depends on what happened to the rows before it, such as stock left after the orders that were filled, a running total is not enough. Walk the rows in order with a recursive CTE, carrying the state in a column.",
      more: [
        { title: "Fill each order if the stock left covers it, SQLite and PostgreSQL 16 (tested)",
          code: [
            "-- 10 units; orders in time order: 4, 5, 3, 1, 2",
            "WITH RECURSIVE",
            "seq AS (SELECT order_id, qty, ROW_NUMBER() OVER (ORDER BY placed_at, order_id) AS n FROM orders),",
            "walk(n, order_id, qty, status, left_after) AS (",
            "  SELECT n, order_id, qty,",
            "         CASE WHEN qty <= 10 THEN 'filled' ELSE 'skipped' END,",
            "         CASE WHEN qty <= 10 THEN 10 - qty ELSE 10 END",
            "  FROM seq WHERE n = 1",
            "  UNION ALL",
            "  SELECT s.n, s.order_id, s.qty,",
            "         CASE WHEN s.qty <= w.left_after THEN 'filled' ELSE 'skipped' END,",
            "         CASE WHEN s.qty <= w.left_after THEN w.left_after - s.qty ELSE w.left_after END",
            "  FROM walk w JOIN seq s ON s.n = w.n + 1",
            ")",
            "SELECT order_id, qty, status, left_after FROM walk ORDER BY n;",
            "-- 1 filled 6 | 2 filled 1 | 3 skipped 1 | 4 filled 0 | 5 skipped 0"
          ].join("\n"),
          note: "A running total said orders 3, 4 and 5 were all skipped, because it kept adding the skipped quantity (tested). Order 4 needs 1 unit, and 1 was left." },
        { title: "The same walk in Python, for comparison",
          code: [
            "left, out = 10, []",
            "for order_id, qty in orders_in_time_order:",
            "    if qty <= left:",
            "        left -= qty",
            "        out.append((order_id, 'filled', left))",
            "    else:",
            "        out.append((order_id, 'skipped', left))"
          ].join("\n"),
          note: "Same five results (tested)." },
        "A recursive CTE runs its second part again and again on the rows the last step made, until a step returns nothing. [[pg-with]]"
      ],
      breaks: [
        "**A running total for \"fill it if it fits\".** It keeps counting the skipped orders.",
        "**Forgetting the order.** Orders at the same time need a tie-breaker, such as the order id.",
        "**A step that does not move on.** Each step must join the next row number, or the walk never ends."
      ],
      checks: [
        "**State:** a value carried from one step to the next, such as the units left.",
        "**Recursive CTE:** a query that builds rows step by step from the rows of the step before. [[pg-with]]"
      ],
      next: [
        { q: "Why does a window function not work here?",
          a: "A window function sees the input rows, not the decisions made for earlier rows. Here each decision changes the state for the next row." },
        { q: "When does a running total work?",
          a: "When every row is always applied, such as a bank balance or stock after deliveries and sales. Then `SUM(qty) OVER (ORDER BY time)` is right." },
        { q: "Each request asks for a block of seats, not units.",
          a: "The same walk, with the free seats as the state; you may also need to record which seats each request got. Say that a short Python loop would be clearer, and ask which the team uses." }
      ],
      q: "There are 10 units in stock. Orders arrive in time order. Fill each order if the stock left can cover it, skip it if not, and keep going. Which orders are filled?",
      a: "A running total looks right at first, but it breaks at the first skipped order, because it keeps adding the skipped quantity, so every later order looks too big. On my sample, a running total said orders 3, 4 and 5 were all skipped, but order 4 needs 1 unit and 1 was left, so it should be filled. The units left depend on the earlier decisions, so I carry them. I number the orders in time order. A recursive CTE starts with order 1 and 10 units, and each step joins the next order number, decides filled or skipped by comparing with the units left, and passes the new units left forward. That gave filled, filled, skipped, filled, skipped, in SQLite and PostgreSQL. It is one step per row, so it is slow for millions of rows; there I would say a short Python loop is clearer, and ask which the team uses.",
      basis: "know",
      s: "p-iq-c1-da pg-with",
      terms: ["sql-recursive-cte", "sql-window-frame"] },
    { id: "plain", group: "pydata", imp: "more", title: "Plain Python on lists and dicts: count, group and top N",
      why: "Dict and string tasks are 12 of 100 Python questions and hash map tasks 8 more (our count). Reported: a parent class that counts and a child class that returns the most frequent items without `max` (PY-060, Apple Maps analytics engineer) [[c-apple-maps]], the top 3 items per category (PY-052, Meta data engineer, prep site) [[p-meta-top3]], and practical live coding in Python or SQL rather than puzzles (PY-099, Netflix analytics engineer). [[c-netflix]]",
      what: "Most data Python rounds are a loop over records and a dict. Count with dict.get or Counter, group with defaultdict(list), sort with a key that also breaks ties, and handle the empty input.",
      more: [
        { title: "Count, top N with a tie rule, ties without max, and top N per group (tested)",
          code: [
            "from collections import Counter, defaultdict",
            "",
            "units = {}",
            "for o in orders:",
            "    units[o['product']] = units.get(o['product'], 0) + o['units']",
            "top2 = sorted(units.items(), key=lambda kv: (-kv[1], kv[0]))[:2]",
            "# [('oil', 9), ('jam', 6)]",
            "",
            "def most_frequent(items):            # every item tied for first, no max()",
            "    counts, best, winners = {}, 0, []",
            "    for x in items:",
            "        counts[x] = counts.get(x, 0) + 1",
            "    for x, n in counts.items():",
            "        if n > best:",
            "            best, winners = n, [x]",
            "        elif n == best:",
            "            winners.append(x)",
            "    return winners",
            "# most_frequent(['tea', 'jam', 'tea', 'oil', 'jam']) -> ['tea', 'jam'];  [] -> []",
            "",
            "by_region = defaultdict(list)",
            "for o in orders:",
            "    by_region[o['region']].append((o['units'], o['product']))",
            "top2_each = {r: [p for u, p in sorted(rows, key=lambda t: (-t[0], t[1]))[:2]]",
            "             for r, rows in by_region.items()}",
            "# {'East': ['jam', 'tea'], 'West': ['oil', 'tea'], 'North': ['jam']}"
          ].join("\n"),
          note: "Run in Python 3.14 on 6 made-up orders." },
        { title: "Which tool for which need",
          head: ["Need", "Use", "Note"],
          rows: [
            ["Count", "`dict.get(k, 0) + 1`, or `Counter`", "`most_common` lists equal counts in the order first seen [[py-coll]]"],
            ["Group", "`defaultdict(list)`", "A missing key starts as an empty list [[py-coll]]"],
            ["Sort with ties", "`sorted(..., key=lambda kv: (-kv[1], kv[0]))`", "Python's sort is stable [[py-stdtypes]]"],
            ["Seen before?", "a `set`", "A lookup does not scan the whole collection"]
          ] },
        "Dicts keep insertion order, and updating a key does not move it. [[py-stdtypes]]"
      ],
      breaks: [
        "**`max(counts, key=counts.get)` for \"the most frequent\".** It returns one item and hides the tie.",
        "**Sorting by count only.** Ties come out in input order. Say your tie rule.",
        "**A loop inside a loop to count.** That is O(n squared); one dict pass is O(n).",
        "**Forgetting the empty list.** Decide what it returns, and test it."
      ],
      checks: [
        "**`Counter`:** a dict subclass for counting things. [[py-coll]]",
        "**`defaultdict`:** a dict that creates a starting value for a missing key. [[py-coll]]",
        "**Sort key:** a function that turns each item into the value to sort by; a tuple sorts by its first part, then the next."
      ],
      next: [
        { q: "Return every product tied for the most units, without max().",
          a: "One loop over the counts with a best count and a list of winners: a bigger count replaces the list, an equal count appends. Tea and jam on the example, and an empty list for empty input (tested)." },
        { q: "Now the top 2 per region.",
          a: "`defaultdict(list)` of (units, product) per region, sort each list with the same key and keep 2. A region with one product returns one (tested)." },
        { q: "The list has 50 million records.",
          a: "The dict holds one entry per product, not per record, so it stays small; read the records with a generator instead of a list. For the top few of many keys, `heapq.nlargest` suits a small n. [[py-heapq]]" }
      ],
      q: "Given a list of order records, return the two products with the most units sold. Do not use pandas.",
      a: "I make one pass with a dict from product to units, adding each order's units to units dot get of the product with a default of 0. Then I sort the items by a key of minus units, then the product name, so a tie comes out in the same order every run, and take the first two. That is O(n) for the pass and k log k for the sort, where k is the number of products. On my sample that gave oil with 9 and jam with 6. Before coding I would ask three things: what to do with a tie at the cut-off, what an empty list should return, and whether units can be missing. If they forbid max or sorted, I keep the best count and a list of winners in one loop: a bigger count replaces the list, an equal count appends to it. Counter's most_common also works, and its ties come back in the order first seen.",
      basis: "know",
      s: "c-apple-maps p-meta-top3 c-netflix py-coll py-stdtypes py-heapq",
      terms: ["py-counter", "py-defaultdict", "py-hash-lookup"],
      see: "se#t-coding bi#t-code" },
    { id: "etl", group: "pydata", imp: "more", title: "A small ETL function: JSON Lines in, clean rows out, safe to rerun",
      why: "ETL functions are 4 of 100 Python questions, all for data roles (our count): flatten a nested JSON properties column and write partitioned output, with tests (PY-053, Meta, prep site) [[p-meta-json]], design a daily load of JSON Lines chat logs with schema checks, dedup and idempotency (PY-054, Cohere, prep site) [[p-cohere-jsonl]], and call an API and handle its JSON (PY-061, Instacart). [[c-instacart]] All 8 data engineer postings in our count name Python.",
      what: "Read line by line, parse each line inside a try, flatten nested fields, check the required keys, drop duplicates by a key with a stated rule, and write the day by replacing it whole, so a rerun gives the same result.",
      more: [
        { title: "Load one day, and write it so a rerun is safe (tested)",
          code: [
            "import json, os",
            "",
            "def flatten(d, prefix=''):",
            "    out = {}",
            "    for k, v in d.items():",
            "        if isinstance(v, dict):",
            "            out.update(flatten(v, prefix + k + '.'))",
            "        else:",
            "            out[prefix + k] = v",
            "    return out",
            "",
            "def load_day(lines):",
            "    best, bad = {}, []",
            "    for n, line in enumerate(lines, start=1):",
            "        if not line.strip():",
            "            continue",
            "        try:",
            "            rec = flatten(json.loads(line))",
            "        except json.JSONDecodeError as e:",
            "            bad.append((n, e.msg)); continue",
            "        if not rec.get('user_id') or not rec.get('event') or not rec.get('ts'):",
            "            bad.append((n, 'missing key')); continue",
            "        key = (rec['user_id'], rec['event'], rec['ts'])",
            "        if key not in best or rec['ingested_at'] < best[key]['ingested_at']:",
            "            best[key] = rec                     # keep the earliest copy",
            "    return sorted(best.values(), key=lambda r: (r['ts'], r['user_id'])), bad",
            "",
            "def write_day(root, day, rows):",
            "    folder = os.path.join(root, f'date={day}')",
            "    os.makedirs(folder, exist_ok=True)",
            "    tmp = os.path.join(folder, 'part.jsonl.tmp')",
            "    with open(tmp, 'w') as f:",
            "        for r in rows:",
            "            f.write(json.dumps(r, sort_keys=True) + '\\n')",
            "    os.replace(tmp, os.path.join(folder, 'part.jsonl'))   # swaps in one step"
          ].join("\n"),
          note: "6 made-up lines: two copies of one click, a view, a broken line, an empty line and a line with no user. Result: 2 rows, 2 bad lines with their numbers; `props.geo.country` came out as US; a second run wrote an identical file, and the folder held only `part.jsonl` (tested)." },
        [
          "**Idempotent** means that running it twice has the same result as running it once. Replacing a whole day does that; appending does not.",
          "`json.loads` raises `JSONDecodeError`, a subclass of `ValueError`. [[py-json]] With pandas, `json_normalize` flattens nested records, joining names with a dot by default. [[pd-jsonnorm]]",
          "In a warehouse, the same idea is a MERGE on the key, or deleting and inserting the day in one transaction; see The latest row per key, and a cheap upsert."
        ]
      ],
      breaks: [
        "**One bad line stops the whole load.** Catch it, count it and keep its line number.",
        "**Dedup on the whole row.** A retried copy has a different ingest time, so it is not an exact duplicate.",
        "**Appending on every run.** A rerun doubles the day.",
        "**Writing the final file in place.** A crash halfway leaves half a file. Write a temporary file, then rename it."
      ],
      checks: [
        "**JSON Lines:** a text file with one JSON object on each line.",
        "**Idempotent:** doing it twice has the same effect as doing it once.",
        "**Natural key:** the columns that identify one real event, such as user, event and time."
      ],
      next: [
        { q: "A field is sometimes a number and sometimes a string.",
          a: "Decide the target type and convert in one place. Count and log the failures instead of guessing, and never let one bad value stop the day." },
        { q: "How do you test it?",
          a: "A small fixture with a duplicate, a broken line, a missing key, a nested field and an empty line. Assert the counts and one flattened row, then run it twice and compare the files. pytest's `tmp_path` gives each test its own folder. [[pytest-tmp]]" },
        { q: "Late events arrive the next day.",
          a: "Split by event date, not load date, and reprocess the last few days, or merge late rows into their day. Say how far back you go." }
      ],
      q: "Write a function that loads one day of JSON Lines events, flattens the nested properties, removes duplicates, and can be run again for the same day without doubling the data.",
      a: "I read the file one line at a time, so memory stays flat. Each line goes through json dot loads inside a try, and a decode error goes to a list of bad lines with its line number, instead of stopping the whole load. I flatten nested objects into dotted keys like props dot geo dot country, then check the required keys: user, event and timestamp. For duplicates I need a rule, so I ask. Here the same user, event and timestamp is one event, and I keep the copy ingested first. To make a rerun safe, I write the whole day to a temporary file and then replace that day's file with it, so a rerun replaces the day instead of adding to it. On my sample, 6 lines gave 2 good rows and 2 bad lines, and a second run wrote an identical file. I would return the counts too, so a monitor can alert when the share of bad lines jumps.",
      basis: "know",
      s: "p-meta-json p-cohere-jsonl c-instacart py-json pd-jsonnorm pytest-tmp",
      terms: ["json-lines", "idempotent", "py-json-load"],
      see: "bi#t-incremental design#t-idempotency" },
    { id: "bigfile", group: "pydata", imp: "less", title: "Files bigger than memory: generators, chunks and tail",
      why: "Big files are 3 of 100 Python questions (our count): one script that cleans about a million documents in a single pass (PY-055, a data engineer take-home on a prep site), a daily JSON Lines load (PY-054) [[p-cohere-jsonl]], and writing the Unix tail command with AI allowed (PY-066, Shopify). [[p-shopify-hello]] Less important as a question of its own, but every data engineer round assumes you will not load everything into memory.",
      what: "Stream the file: a generator yields one record at a time, and you keep only small running totals. Read in batches when a library wants chunks. To read the end of a file, seek from the end in binary mode.",
      more: [
        { title: "A generator, a running total and tail (tested)",
          code: [
            "import os",
            "",
            "def read_rows(path):",
            "    with open(path, encoding='utf-8') as f:",
            "        next(f)                                   # skip the header",
            "        for line in f:",
            "            user, amount = line.rstrip('\\n').split(',')",
            "            yield user, int(amount)",
            "",
            "def totals_by_user(rows):",
            "    totals = {}",
            "    for user, amount in rows:",
            "        totals[user] = totals.get(user, 0) + amount",
            "    return totals",
            "",
            "def tail(path, n, block=4096):",
            "    with open(path, 'rb') as f:                   # binary: seek from the end",
            "        f.seek(0, os.SEEK_END)",
            "        pos, data = f.tell(), b''",
            "        while pos > 0 and data.count(b'\\n') <= n:",
            "            step = min(block, pos)",
            "            pos -= step",
            "            f.seek(pos)",
            "            data = f.read(step) + data",
            "    return [l.decode('utf-8') for l in data.splitlines()[-n:]]"
          ].join("\n"),
          note: "On a made-up 100,000-row file, the totals added to 450,000, the same as a direct sum. `tail` returned the right last 3 lines with a 16-byte block, and both lines of a 2-line file when asked for 5 (tested)." },
        [
          "A generator is a function that uses `yield`; each call to `next` runs it to the next `yield`. [[py-glossary]]",
          "`itertools.batched(rows, 1000)` (Python 3.12 and later) gives tuples of 1,000, and the last one may be shorter; `islice` takes the first few. [[py-itertools]]",
          "In text mode, seeking from the end works only with an offset of zero, which is why `tail` opens the file in binary. [[py-io]]",
          "pandas: `read_csv(path, chunksize=100_000)` returns an iterator of DataFrames; add each chunk's group totals into a running result. [[pd-readcsv]]"
        ]
      ],
      breaks: [
        "**`f.readlines()` or one `pd.read_csv` on the whole file.** It needs the whole file in memory.",
        "**Keeping every row \"just in case\".** Keep the totals you need.",
        "**Looping over a generator twice.** The second loop gets nothing: `sum(g)` gave 6, then 0 (tested).",
        "**Seeking backward in text mode.** Use binary mode, then decode."
      ],
      checks: [
        "**Generator:** a function that hands back one item at a time with `yield`, so the whole list never exists. [[py-glossary]]",
        "**Chunk:** a fixed-size batch of rows read and handled together.",
        "**Memory budget:** the most memory the job may use. Say what grows with the input and what does not."
      ],
      next: [
        { q: "Remove duplicate documents across a million records in one pass.",
          a: "Keep a set of hashes of the normalized text, not the texts, and skip a record whose hash is already in the set. The set grows with the number of distinct documents, so say how many you expect." },
        { q: "There are too many users for the dict.",
          a: "Split the rows into a few files by a hash of the user id, then total each file on its own; or load the file into a database or Spark and let it group." },
        { q: "How much memory does it use?",
          a: "One row at a time plus the dict of totals. The generator object itself was under 1 KB (tested); the dict grows with the number of users, not rows." },
        { q: "The documents are in Parquet files, not CSV. Clean and dedupe them within a memory budget.",
          a: "Read each file in batches with pyarrow's `ParquetFile.iter_batches(batch_size=..., columns=[...])`, which yields record batches of at most that many rows and reads only the columns named. [[pa-parquet]] For each row, apply the cleaning rules in a fixed order (lowercase, collapse spaces, drop texts that are too short), then keep a 20-byte SHA-1 digest of the cleaned text in a set and skip repeats. On 8 made-up texts in 2 row groups, batches of 3 came back as 3, 3 and 2 rows, and 4 texts were kept (tested with pyarrow 14.0.2 on Python 3.12.4). Exact hashes miss near duplicates; for those, name MinHash and say it is a second pass." }
      ],
      q: "A 50 GB CSV has a user and an amount on each row. Total the amount per user on a machine with 8 GB of memory.",
      a: "I never load the whole file. A generator function opens it, skips the header and yields one parsed row at a time, and a dict keeps one running total per user. Memory then depends on the number of users, not the number of rows. If there are too many users for memory, I would first split the rows into a few files by a hash of the user id and total each file on its own, or hand it to a database or Spark. With pandas, read_csv with a chunksize returns an iterator of DataFrames, and I add each chunk's group totals into the running result. I would test on a small file whose answer I can get another way; on my 100,000-row test the generator's totals matched a direct sum. If they ask about the end of a file, like tail, I seek from the end in binary mode and read backward in blocks until I have enough lines.",
      basis: "know",
      s: "p-cohere-jsonl p-shopify-hello py-glossary py-itertools py-io pd-readcsv pa-parquet",
      terms: ["py-generator"] },
    { id: "api", group: "pydata", imp: "more", title: "Calling an API: pages, retries and backoff",
      why: "API calls are 6 of 100 Python questions (our count). One Instacart candidate says a gap in calling an API and handling its JSON ended the process (PY-061). [[c-instacart]] Others: a crawler that follows HTTP responses with solid error handling (PY-035, Ramp AI engineer) [[c-ramp-ai]], following sandbox API docs (PY-091) and calling several APIs at once (PY-032).",
      what: "Loop until there is no next page. Retry only errors that can pass (429, 5xx and timeouts), wait longer each time with random jitter, honor Retry-After, and stop after a few tries. Never retry a 400 or a 404.",
      more: [
        { title: "Retries with backoff, and every page (tested)",
          code: [
            "import random",
            "",
            "RETRY = {429, 500, 502, 503, 504}",
            "",
            "class ApiError(Exception):",
            "    pass",
            "",
            "def get_with_retry(send, url, headers, sleep, tries=5, base=0.5, cap=8.0):",
            "    for attempt in range(tries):",
            "        try:",
            "            status, resp_headers, body = send(url, headers)",
            "        except TimeoutError:",
            "            status, resp_headers, body = None, {}, None",
            "        if status == 200:",
            "            return resp_headers, body",
            "        if status is not None and status not in RETRY:",
            "            raise ApiError(f'{url} returned {status}')      # 400, 401, 404: do not retry",
            "        wait = resp_headers.get('Retry-After')",
            "        sleep(float(wait) if wait else random.uniform(0, min(cap, base * 2 ** attempt)))",
            "    raise ApiError(f'{url} failed after {tries} tries')",
            "",
            "def fetch_all(send, first_url, sleep):",
            "    headers, rows, seen, url = {}, [], set(), first_url",
            "    while url:",
            "        if url in seen:",
            "            raise ApiError(f'page loop at {url}')",
            "        seen.add(url)",
            "        resp_headers, body = get_with_retry(send, url, headers, sleep)",
            "        rows.extend(body['items'])",
            "        url = body.get('next')",
            "    return rows"
          ].join("\n"),
          note: "A fake server sent 3 pages, one 429 with `Retry-After: 2` and one timeout. `fetch_all` returned all 5 items in 5 calls, waiting 2.0 seconds and then a random 0.07 (tested). A server that pointed back to an earlier page raised \"page loop\", and a 404 raised at once. `send` and `sleep` are passed in, so the test never waited." },
        [
          "**The status codes.** 429 means too many requests, and the server may send `Retry-After`. [[rfc6585]] `Retry-After` is either a number of seconds or a date. [[mdn-retry]]",
          "**Backoff and jitter.** Wait longer after each failure, add randomness so clients do not retry in step, cap the wait, and limit the tries, because retries can make an overload worse. [[aws-backoff]]",
          "**With the standard library.** `urllib`'s `HTTPError` carries the status `code`, the `reason` and the response `headers`. [[py-urlerr]]"
        ]
      ],
      breaks: [
        "**Retrying every error.** A 400 or a 404 will fail the same way every time.",
        "**The same short wait on every retry, with no jitter.** Many clients then hit the server together.",
        "**`while True` with no limit.** Stop after a few tries and raise with the URL.",
        "**Ignoring `Retry-After`.** The server told you how long to wait."
      ],
      checks: [
        "**Pagination:** getting a large result one page at a time, following a next link or cursor.",
        "**Exponential backoff:** each wait is a multiple of the one before, up to a cap. [[aws-backoff]]",
        "**Jitter:** randomness added to each wait. [[aws-backoff]]",
        "**Idempotency key:** a unique id sent with a request that creates something, so a retry cannot create it twice."
      ],
      next: [
        { q: "The token expires halfway through.",
          a: "On a 401, refresh the token once and retry the same page; a second 401 is a real error. Keep the token in one place, so every later call uses the new one." },
        { q: "How do you test it without the real API?",
          a: "Pass the send function in, and a fake that returns a 429, then a timeout, then the pages. Assert the items, the number of calls and the waits. Pass sleep in too, so the test does not really wait (tested)." },
        { q: "The call creates a payment. Is a retry safe?",
          a: "Only with an idempotency key, so the server can recognize the second attempt and not charge twice. Without one, do not retry a timeout blindly; check whether the first attempt went through." },
        { q: "Make 20 calls at the same time.",
          a: "Use a fixed number of workers, with a thread pool or with asyncio and a limit on how many run at once, so you do not cause your own 429s. Keep the same retry rules for each call." }
      ],
      q: "Fetch every page of results from an API that returns a next link, and make it survive rate limits and timeouts.",
      a: "I write two small functions. The first gets one URL with retries: on 200 it returns; on 429, a 5xx or a timeout it waits and tries again; on other errors, like 400 or 404, it raises at once, because trying again will not help. The wait doubles each attempt, with random jitter and a cap, and if the server sends Retry-After, I wait that long instead. After five tries it raises with the URL in the message. The second function loops: get the page, add its items, follow next until there is none. I keep a set of URLs already seen, so a server that sends me in a circle cannot loop forever. I pass in the send and sleep functions, so a test can use a fake server: mine returned a 429 and a timeout, and the loop still collected all 5 items. If a call creates something, like a payment, I would send an idempotency key so a retry cannot create it twice.",
      basis: "know",
      s: "c-instacart c-ramp-ai rfc6585 mdn-retry aws-backoff py-urlerr",
      terms: ["pagination", "exponential-backoff", "retry-after", "idempotency-key"],
      see: "design#t-retries design#t-ratelimits" },
    { id: "pandas", group: "pydata", imp: "more", title: "pandas for analyst tests: merge, groupby and the fan-out check",
      why: "pandas questions are few but sit in analyst online tests (our count: 3 cleaning, 3 groupby, 1 merge): merge several CSV files, treat missing values as zero and roll up by month (PY-056, Capital One data analyst, prep site) [[p-c1-pandas]], success rates by group and the most common value with ties (PY-057) [[p-c1-groups]], and an unexpected pandas question in an Amazon data engineer screen (PY-063, a search extract). The site's pandas exercises cover the basics; this topic is the checks.",
      what: "Before a merge, check that the key is unique on the side that should be unique, and pass validate so pandas raises if it is not. Add indicator to see what did not match. Then group with named aggregations, and fill missing months with reindex.",
      more: [
        { title: "Merge with checks, then roll up (tested with pandas 2.2.2 on Python 3.12.4)",
          code: [
            "dups = customers['customer_id'].duplicated().sum()          # 1",
            "orders.merge(customers, on='customer_id', how='left', validate='m:1')",
            "# MergeError: Merge keys are not unique in right dataset; not a many-to-one merge",
            "",
            "clean = customers.drop_duplicates('customer_id')",
            "m = orders.merge(clean, on='customer_id', how='left', validate='m:1', indicator=True)",
            "m['_merge'].value_counts()            # both 4, left_only 1",
            "",
            "by = (m.assign(segment=m['segment'].fillna('Unknown'))",
            "        .groupby(['segment', 'month'], as_index=False)",
            "        .agg(revenue=('amount', 'sum'), orders=('order_id', 'count'),",
            "             buyers=('customer_id', 'nunique')))",
            "assert by['revenue'].sum() == orders['amount'].sum()       # 150 = 150",
            "",
            "months = pd.period_range('2026-09', '2026-12', freq='M').astype(str)",
            "monthly = orders.groupby('month')['amount'].sum().reindex(months, fill_value=0)",
            "# 2026-09 comes back as 0"
          ].join("\n"),
          note: "Without the check, 5 orders became 6 rows and revenue went from 150 to 170 (tested). `groupby('segment')` dropped the order with no segment; `dropna=False` kept it (tested)." },
        [
          "`validate` takes `1:1`, `1:m`, `m:1` or `m:m` and checks the keys; `indicator=True` adds a `_merge` column of `left_only`, `right_only` or `both`. [[pd-merge]]",
          "`pivot_table`'s `fill_value` replaces missing values after the aggregation, and its default `aggfunc` is the mean, so name `sum`. In pandas 3.0, `observed` defaults to True. [[pd-pivot]]",
          "`Series.mode` returns every tied value, sorted: jam and tea on the example (tested). [[pd-mode]]",
          "`reindex` with `fill_value=0` adds the missing months. [[pd-reindex]]",
          "Each order's share of its month: `m['amount'] / m.groupby('month')['amount'].transform('sum')` keeps one row per order (tested).",
          "**pandas 3.** pandas 3.0 (January 2026) stores text in a new string type by default, shown as `str` instead of `object`, and every indexing step now behaves as a copy (copy on write), so chained assignment such as `df[df.x > 0]['y'] = 1` stops working. [[pd-3]] This topic's examples were run again in pandas 2.2.2 with both behaviors switched on (the `future.infer_string` and `mode.copy_on_write` options): every number, row and error was the same; only the text columns changed type, from `object` to a string type. None of the examples uses chained assignment. They were not run in pandas 3 itself."
        ]
      ],
      breaks: [
        "**Merging first and checking never.** The total grows and nobody notices.",
        "**Grouping on a column with missing values.** Those rows drop out of the groups unless you fill them or pass `dropna=False`.",
        "**Averaging rates.** Sum the top and the bottom, then divide.",
        "**Looping over rows with `iterrows`.** Use column operations and `groupby`."
      ],
      checks: [
        "**`validate`:** a `merge` option that raises an error if the keys are not unique where you said they would be. [[pd-merge]]",
        "**`indicator`:** a `merge` option that adds a column saying where each row came from. [[pd-merge]]",
        "**Named aggregation:** `agg(new_name=('column', 'function'))`, so each result column has a clear name.",
        "**`transform`:** returns a group result for every row, so it lines up with the original table."
      ],
      next: [
        { q: "Missing values should count as zero.",
          a: "Say where. `fill_value=0` in `pivot_table` fills empty cells after aggregating [[pd-pivot]]; `fillna(0)` before summing also changes counts and averages. Ask which they mean." },
        { q: "Show the months with no sales.",
          a: "`reindex` on a `period_range` of every month with `fill_value=0`; September came back as 0 (tested). [[pd-reindex]]" },
        { q: "The most common value in each group, with ties.",
          a: "`Series.mode` returns all the tied values in sorted order. Taking the first one picks the alphabetical one, so say that rule out loud. [[pd-mode]]" }
      ],
      q: "Join orders to customers to get revenue by segment and month. How do you make sure the join did not change the revenue?",
      a: "I check the key first. The customers table should have one row per customer id, so I count the duplicated ids. Then I merge with validate set to many-to-one, which makes pandas raise an error if the right side repeats a key. In my sample it did: one customer appeared twice, and without the check, 5 orders became 6 rows and revenue went from 150 to 170. I fix the source, or drop the duplicate on purpose, then merge as a left join with indicator set to true, and look at the counts in the merge column: one order had no customer. I give it the segment Unknown instead of losing it, because groupby drops missing keys by default. Then I group by segment and month with named aggregations: revenue as the sum, orders as the count and buyers as the number of unique customers. Last, I check that total revenue equals the orders table's total.",
      basis: "know",
      s: "p-c1-pandas p-c1-groups pd-merge pd-pivot pd-mode pd-reindex",
      terms: ["pandas-merge-validate", "pandas-merge-indicator", "pandas-groupby-agg", "pandas-pivot-table"],
      see: "bi#t-code" }
  ]);
})();
