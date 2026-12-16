// Scenario practice. Original items written from official documentation. Not any employer's interview content.
// Types: sql (write a query), design (modeling, pipeline, or LLM design prompt), debug (diagnose a failure, one best answer), rank (put steps in order).
window.SCEN = [

// ---------- SQL ----------

{ id: 'sql-s01', type: 'sql', title: 'Customers with no orders in a month', area: 'SQL',
  scenario: "A card rewards team wants every customer who placed no order in month 3. Return customer_id and plan, sorted by customer_id. One order came from a guest checkout and has no customer_id.",
  exhibit: "table customers\ncustomer_id | plan    | signup_month\n1           | basic   | 1\n2           | premium | 1\n3           | basic   | 2\n4           | basic   | 2\n5           | premium | 3\n6           | basic   | 3\n\ntable orders\norder_id | customer_id | order_month | amount\n101      | 1           | 3           | 40\n102      | 1           | 2           | 25\n103      | 2           | 3           | 60\n104      | 3           | 2           | 15\n105      | 4           | 3           | 30\n106      | NULL        | 3           | 20\n107      | 6           | 4           | 50\n108      | 2           | 3           | 10",
  setup: "CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, plan TEXT, signup_month INTEGER);\nINSERT INTO customers VALUES (1,'basic',1),(2,'premium',1),(3,'basic',2),(4,'basic',2),(5,'premium',3),(6,'basic',3);\nCREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_month INTEGER, amount INTEGER);\nINSERT INTO orders VALUES (101,1,3,40),(102,1,2,25),(103,2,3,60),(104,3,2,15),(105,4,3,30),(106,NULL,3,20),(107,6,4,50),(108,2,3,10);",
  model: "SELECT c.customer_id, c.plan\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.customer_id\n AND o.order_month = 3\nWHERE o.order_id IS NULL\nORDER BY c.customer_id",
  expect: "customer_id|plan\n3|basic\n5|premium\n6|basic",
  checks: [
    "Puts the month filter in the ON clause, not in WHERE, so customers without a month 3 order keep their NULL-padded row.",
    "Tests for NULL on a column that is never NULL in a real match, such as the orders primary key.",
    "Does not use NOT IN against orders.customer_id, because the guest order has a NULL customer_id.",
    "Counts customer 6 as a non-buyer for month 3 even though customer 6 has an order in month 4.",
    "Returns one row per customer, with no duplicates from customers who have several orders."
  ],
  notes: "A LEFT JOIN keeps every customer and fills order columns with NULL when nothing matches, so `WHERE o.order_id IS NULL` keeps only the unmatched customers. PostgreSQL processes an ON restriction before the join and a WHERE restriction after it, so moving `order_month = 3` into WHERE would drop the NULL rows and return nothing. `NOT IN (SELECT customer_id FROM orders WHERE order_month = 3)` returns no rows here, because the guest order adds a NULL to the list and NOT IN then yields NULL, not true. `NOT EXISTS` with a correlated subquery is a safe alternative.",
  src: 'https://www.postgresql.org/docs/current/queries-table-expressions.html' },

{ id: 'sql-s02', type: 'sql', title: 'Top 2 campaigns per advertiser, keeping ties', area: 'SQL',
  scenario: "An ad platform wants the top 2 campaigns by clicks for each advertiser. If campaigns tie at the cutoff, keep all of them. Return advertiser, campaign_id, clicks, and the rank, sorted by advertiser, rank, and campaign_id.",
  exhibit: "table campaign_stats\nadvertiser | campaign_id | clicks\nacme       | c1          | 500\nacme       | c2          | 420\nacme       | c3          | 420\nacme       | c4          | 100\nbrio       | c5          | 300\nbrio       | c6          | 250\nbrio       | c7          | 90\ncora       | c8          | 80\ncora       | c9          | 80\ncora       | c10         | 60",
  setup: "CREATE TABLE campaign_stats (advertiser TEXT, campaign_id TEXT, clicks INTEGER);\nINSERT INTO campaign_stats VALUES ('acme','c1',500),('acme','c2',420),('acme','c3',420),('acme','c4',100),('brio','c5',300),('brio','c6',250),('brio','c7',90),('cora','c8',80),('cora','c9',80),('cora','c10',60);",
  model: "WITH ranked AS (\n  SELECT advertiser, campaign_id, clicks,\n         RANK() OVER (PARTITION BY advertiser ORDER BY clicks DESC) AS rnk\n  FROM campaign_stats\n)\nSELECT advertiser, campaign_id, clicks, rnk\nFROM ranked\nWHERE rnk <= 2\nORDER BY advertiser, rnk, campaign_id",
  expect: "advertiser|campaign_id|clicks|rnk\nacme|c1|500|1\nacme|c2|420|2\nacme|c3|420|2\nbrio|c5|300|1\nbrio|c6|250|2\ncora|c8|80|1\ncora|c9|80|1",
  checks: [
    "Asks which tie rule the business wants before choosing ROW_NUMBER, RANK, or DENSE_RANK.",
    "Partitions by advertiser so the ranking restarts for each advertiser.",
    "Filters on the rank in an outer query or CTE, because a window function cannot appear in WHERE.",
    "Explains why cora returns c8 and c9 but not c10 under RANK, and that DENSE_RANK would also return c10.",
    "Adds a deterministic final sort so the output order is stable."
  ],
  notes: "RANK gives peers the same value and leaves a gap after them, so `rnk <= 2` keeps every campaign tied at the cutoff without pulling in the next distinct value. DENSE_RANK counts peer groups without gaps, so it would add cora c10 at rank 2, which is top 2 distinct click values, not top 2 campaigns. ROW_NUMBER breaks ties arbitrarily and would drop one of acme c2 or c3. The common error is writing `WHERE RANK() OVER (...) <= 2` in one query level; PostgreSQL evaluates window functions after WHERE, so you need a sub-select.",
  src: 'https://www.postgresql.org/docs/current/functions-window.html' },

{ id: 'sql-s03', type: 'sql', title: 'Month-over-month change in payment volume', area: 'SQL',
  scenario: "A payments team tracks monthly volume per product. Show each month with the previous month volume and the percent change, rounded to 1 decimal. A month after a zero-volume month must show NULL, not an error.",
  exhibit: "table monthly_volume\nproduct | month_key | volume\ncard    | 2026-01   | 1000\ncard    | 2026-02   | 1250\ncard    | 2026-03   | 1000\ncard    | 2026-04   | 1100\nach     | 2026-01   | 400\nach     | 2026-02   | 0\nach     | 2026-03   | 300\nach     | 2026-04   | 360",
  setup: "CREATE TABLE monthly_volume (product TEXT, month_key TEXT, volume INTEGER);\nINSERT INTO monthly_volume VALUES ('card','2026-01',1000),('card','2026-02',1250),('card','2026-03',1000),('card','2026-04',1100),('ach','2026-01',400),('ach','2026-02',0),('ach','2026-03',300),('ach','2026-04',360);",
  model: "WITH v AS (\n  SELECT product, month_key, volume,\n         LAG(volume) OVER (PARTITION BY product ORDER BY month_key) AS prev_volume\n  FROM monthly_volume\n)\nSELECT product, month_key, volume, prev_volume,\n       ROUND(100.0 * (volume - prev_volume) / NULLIF(prev_volume, 0), 1) AS pct_change\nFROM v\nORDER BY product, month_key",
  expect: "product|month_key|volume|prev_volume|pct_change\nach|2026-01|400||\nach|2026-02|0|400|-100.0\nach|2026-03|300|0|\nach|2026-04|360|300|20.0\ncard|2026-01|1000||\ncard|2026-02|1250|1000|25.0\ncard|2026-03|1000|1250|-20.0\ncard|2026-04|1100|1000|10.0",
  checks: [
    "Partitions LAG by product so card never compares against ach.",
    "Orders the window by month, and confirms that the month key sorts correctly as text (YYYY-MM does).",
    "Guards division by zero with NULLIF and explains that the first month has no previous value.",
    "Multiplies by 100.0, not 100, so integer division does not truncate the result.",
    "Asks whether missing months exist, because LAG takes the previous row, not the previous calendar month."
  ],
  notes: "LAG returns the value from the row one position earlier in the partition, and returns NULL when there is no such row, so the first month of each product is NULL. NULLIF turns a zero denominator into NULL, so ach March is NULL instead of a division error. The common wrong approach is a self-join on month number, which breaks across years and is harder to read. If a month can be missing, LAG silently compares with an older month; join to a month calendar first. In PostgreSQL with a real date column, `date_trunc('month', ts)` builds the month key.",
  src: 'https://www.postgresql.org/docs/current/functions-window.html' },

{ id: 'sql-s04', type: 'sql', title: 'Latest status per account from a change feed', area: 'SQL',
  scenario: "A change feed lands account status rows in load order. Some rows are replays with the same timestamp, and some arrive late with an older timestamp. Return the current status per account: the row with the latest updated_at, and for equal updated_at, the latest load_id.",
  exhibit: "table account_status_changes\nload_id | account_id | status  | updated_at\n1       | 501        | pending | 2026-03-01 09:00\n2       | 501        | active  | 2026-03-02 10:00\n3       | 502        | active  | 2026-03-01 11:00\n4       | 503        | pending | 2026-03-03 08:00\n5       | 502        | frozen  | 2026-03-05 16:30\n6       | 501        | active  | 2026-03-02 10:00\n7       | 503        | active  | 2026-03-03 08:00\n8       | 504        | pending | 2026-03-04 12:00\n9       | 502        | active  | 2026-03-04 09:00",
  setup: "CREATE TABLE account_status_changes (load_id INTEGER, account_id INTEGER, status TEXT, updated_at TEXT);\nINSERT INTO account_status_changes VALUES (1,501,'pending','2026-03-01 09:00'),(2,501,'active','2026-03-02 10:00'),(3,502,'active','2026-03-01 11:00'),(4,503,'pending','2026-03-03 08:00'),(5,502,'frozen','2026-03-05 16:30'),(6,501,'active','2026-03-02 10:00'),(7,503,'active','2026-03-03 08:00'),(8,504,'pending','2026-03-04 12:00'),(9,502,'active','2026-03-04 09:00');",
  model: "WITH ranked AS (\n  SELECT account_id, status, updated_at, load_id,\n         ROW_NUMBER() OVER (\n           PARTITION BY account_id\n           ORDER BY updated_at DESC, load_id DESC\n         ) AS rn\n  FROM account_status_changes\n)\nSELECT account_id, status, updated_at, load_id\nFROM ranked\nWHERE rn = 1\nORDER BY account_id",
  expect: "account_id|status|updated_at|load_id\n501|active|2026-03-02 10:00|6\n502|frozen|2026-03-05 16:30|5\n503|active|2026-03-03 08:00|7\n504|pending|2026-03-04 12:00|8",
  checks: [
    "Uses ROW_NUMBER, not RANK, so exactly one row per account survives even when timestamps tie.",
    "Adds a tie-breaker column (load_id) to the window ORDER BY, so the result is deterministic.",
    "Orders by business time (updated_at), not load order, so the late row for 502 (load 9) does not win.",
    "Does not use GROUP BY account_id with MAX(updated_at) alone, which loses the status or needs a second join.",
    "States the grain of the output: one row per account."
  ],
  notes: "ROW_NUMBER numbers rows within each partition, so `rn = 1` keeps one row per account. The tie-breaker matters for 503, where two rows share a timestamp; without load_id the winner is arbitrary and can change between runs. Ordering by load_id alone would pick the late 502 row with an older timestamp. A `MAX(updated_at)` join returns two rows for 503 and 501 because of the ties. PostgreSQL also offers `DISTINCT ON (account_id)` with the same ORDER BY, which is PostgreSQL-only.",
  src: 'https://www.postgresql.org/docs/current/tutorial-window.html' },

{ id: 'sql-s05', type: 'sql', title: '7-day rolling average with a missing day', area: 'SQL',
  scenario: "A telecom team stores daily data usage per day number. Day 5 has no row because no usage was recorded; treat it as 0 GB. Show each day from 1 to 10 with its usage, how many days the window covers, and the 7-day average rounded to 1 decimal, shown only when the window holds 7 days.",
  exhibit: "table daily_usage\nday_num | gb_used\n1       | 10\n2       | 12\n3       | 9\n4       | 11\n6       | 14\n7       | 8\n8       | 13\n9       | 10\n10      | 12",
  setup: "CREATE TABLE daily_usage (day_num INTEGER PRIMARY KEY, gb_used INTEGER);\nINSERT INTO daily_usage VALUES (1,10),(2,12),(3,9),(4,11),(6,14),(7,8),(8,13),(9,10),(10,12);",
  model: "WITH RECURSIVE days (d) AS (\n  SELECT 1\n  UNION ALL\n  SELECT d + 1 FROM days WHERE d < 10\n),\nfilled AS (\n  SELECT days.d AS day_num, COALESCE(u.gb_used, 0) AS gb_used\n  FROM days\n  LEFT JOIN daily_usage u ON u.day_num = days.d\n)\nSELECT day_num, gb_used,\n       COUNT(*) OVER w AS days_in_window,\n       CASE WHEN COUNT(*) OVER w = 7\n            THEN ROUND(AVG(gb_used) OVER w, 1) END AS avg_7d\nFROM filled\nWINDOW w AS (ORDER BY day_num ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)\nORDER BY day_num",
  expect: "day_num|gb_used|days_in_window|avg_7d\n1|10|1|\n2|12|2|\n3|9|3|\n4|11|4|\n5|0|5|\n6|14|6|\n7|8|7|9.1\n8|13|7|9.6\n9|10|7|9.3\n10|12|7|9.7",
  checks: [
    "Notices that a ROWS frame counts rows, not days, so a missing day stretches the window to 8 calendar days.",
    "Fills the gap from a calendar (a recursive CTE here, or generate_series in PostgreSQL) before applying the frame.",
    "States the business rule for the gap (0 GB here) and says that NULL would make AVG skip the day instead.",
    "Writes the frame as ROWS BETWEEN 6 PRECEDING AND CURRENT ROW, which is 7 rows including the current one.",
    "Handles the first 6 days, where the window is partial, by showing NULL or labeling the partial count.",
    "Knows the default frame with ORDER BY is RANGE UNBOUNDED PRECEDING, a running average, not a 7-day one."
  ],
  notes: "In ROWS mode, `6 PRECEDING` means 6 rows before the current row, so without the calendar join the day 7 window would reach back to day 1 across the gap and average 7 rows spread over 8 days. The LEFT JOIN from the calendar adds day 5 with COALESCE to 0, so every window is exactly 7 calendar days. In PostgreSQL, `generate_series(1, 10)` can replace the recursive CTE. RANGE BETWEEN 6 PRECEDING AND CURRENT ROW over day_num is another fix, because RANGE offsets compare values, not row counts.",
  src: 'https://www.postgresql.org/docs/current/sql-expressions.html' },

{ id: 'sql-s06', type: 'sql', title: 'Sessionize app events with a 30-minute gap', area: 'SQL',
  scenario: "A banking app logs events with a minute counter. A new session starts when more than 30 minutes pass since the same user's previous event. Return one row per session: user_id, session_no, start_min, end_min, and event count.",
  exhibit: "table events\nuser_id | event_min | event\n7       | 0         | open\n7       | 10        | view\n7       | 35        | view\n7       | 70        | open\n7       | 95        | pay\n7       | 200       | open\n8       | 5         | open\n8       | 36        | view\n8       | 66        | pay",
  setup: "CREATE TABLE events (user_id INTEGER, event_min INTEGER, event TEXT);\nINSERT INTO events VALUES (7,0,'open'),(7,10,'view'),(7,35,'view'),(7,70,'open'),(7,95,'pay'),(7,200,'open'),(8,5,'open'),(8,36,'view'),(8,66,'pay');",
  model: "WITH ordered AS (\n  SELECT user_id, event_min,\n         LAG(event_min) OVER (PARTITION BY user_id ORDER BY event_min) AS prev_min\n  FROM events\n),\nflagged AS (\n  SELECT user_id, event_min,\n         CASE WHEN prev_min IS NULL OR event_min - prev_min > 30\n              THEN 1 ELSE 0 END AS new_session\n  FROM ordered\n),\nnumbered AS (\n  SELECT user_id, event_min,\n         SUM(new_session) OVER (\n           PARTITION BY user_id ORDER BY event_min\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n         ) AS session_no\n  FROM flagged\n)\nSELECT user_id, session_no,\n       MIN(event_min) AS start_min, MAX(event_min) AS end_min,\n       COUNT(*) AS events\nFROM numbered\nGROUP BY user_id, session_no\nORDER BY user_id, session_no",
  expect: "user_id|session_no|start_min|end_min|events\n7|1|0|35|3\n7|2|70|95|2\n7|3|200|200|1\n8|1|5|5|1\n8|2|36|66|2",
  checks: [
    "Builds the session in three steps: previous timestamp with LAG, a 0 or 1 new-session flag, then a running SUM of the flag.",
    "Treats the first event of each user (prev is NULL) as a session start.",
    "Applies the boundary exactly as stated: a gap of exactly 30 stays in the session (user 8, minute 66), 31 starts a new one.",
    "Partitions every window by user_id so sessions never cross users.",
    "Uses a ROWS frame for the running sum, or explains that the default RANGE frame groups rows that share a timestamp.",
    "Aggregates to one row per session only at the end."
  ],
  notes: "LAG gives each event the previous event time for the same user, the flag marks session starts, and a running SUM of the flags turns starts into session numbers. The default frame with ORDER BY is RANGE, which treats rows with the same timestamp as peers and gives them the same running total; ROWS avoids surprises when two events share a minute. A common wrong approach is to bucket by fixed 30-minute clock windows, which splits a session that crosses a bucket edge. With real timestamps in PostgreSQL, compare `ts - prev_ts > interval '30 minutes'`.",
  src: 'https://www.postgresql.org/docs/current/sql-expressions.html' },

{ id: 'sql-s07', type: 'sql', title: 'Next-month retention by signup cohort', area: 'SQL',
  scenario: "A crypto app wants next-month retention: for each signup month, the share of users who were active in the month right after signup. Activity has one row per active day, so a user can have several rows in a month. Return signup_month, cohort_size, retained, and retention_pct rounded to 1 decimal.",
  exhibit: "table users\nuser_id | signup_month\n1       | 1\n2       | 1\n3       | 1\n4       | 1\n5       | 2\n6       | 2\n7       | 2\n8       | 2\n\ntable activity\nuser_id | active_month\n1       | 1\n1       | 2\n1       | 2\n2       | 2\n3       | 3\n5       | 2\n5       | 3\n6       | 3\n7       | 2\n7       | 3\n8       | 4",
  setup: "CREATE TABLE users (user_id INTEGER PRIMARY KEY, signup_month INTEGER);\nINSERT INTO users VALUES (1,1),(2,1),(3,1),(4,1),(5,2),(6,2),(7,2),(8,2);\nCREATE TABLE activity (user_id INTEGER, active_month INTEGER);\nINSERT INTO activity VALUES (1,1),(1,2),(1,2),(2,2),(3,3),(5,2),(5,3),(6,3),(7,2),(7,3),(8,4);",
  model: "WITH flags AS (\n  SELECT u.user_id, u.signup_month,\n         CASE WHEN EXISTS (\n                SELECT 1 FROM activity a\n                WHERE a.user_id = u.user_id\n                  AND a.active_month = u.signup_month + 1\n              ) THEN 1 ELSE 0 END AS retained\n  FROM users u\n)\nSELECT signup_month,\n       COUNT(*) AS cohort_size,\n       SUM(retained) AS retained,\n       ROUND(100.0 * SUM(retained) / COUNT(*), 1) AS retention_pct\nFROM flags\nGROUP BY signup_month\nORDER BY signup_month",
  expect: "signup_month|cohort_size|retained|retention_pct\n1|4|2|50.0\n2|4|3|75.0",
  checks: [
    "Builds one row per user first (the cohort grain), then aggregates, so duplicate activity rows do not inflate counts.",
    "Keeps users with no activity in the denominator (user 4), which an inner join to activity would drop.",
    "Counts only activity in signup month plus 1, not any later month (user 3 and user 8 are not retained).",
    "Uses 100.0 or a numeric cast so the percentage is not truncated by integer division.",
    "Asks how to treat the newest cohort, whose next month is not complete yet.",
    "Mentions that with real dates PostgreSQL would use date_trunc and interval '1 month' instead of month + 1."
  ],
  notes: "EXISTS returns true when the subquery finds at least one row, so a user with two active rows in month 2 is still counted once. Starting from users keeps the full cohort in the denominator. The common wrong approach joins users to activity and runs COUNT(*), which counts user 1 twice in cohort 1 and drops user 4 from the denominator. In PostgreSQL you can also write `COUNT(*) FILTER (WHERE retained = 1)`; the aggregate FILTER clause feeds only matching rows to the aggregate.",
  src: 'https://www.postgresql.org/docs/current/functions-subquery.html' },

// ---------- DESIGN ----------

{ id: 'des-s01', type: 'design', title: 'Card transactions star schema with history-tracked customers', area: 'Data modeling',
  scenario: "Design the warehouse model for card transactions at a fintech. Volume: about 40 million settled transactions per day, 6 million customers, 300,000 merchants. Customers change address, income band, and risk tier. Analysts ask two kinds of questions: spend by the customer risk tier at the time of the transaction, and spend by the customer current risk tier. Refunds and chargebacks exist. Walk through grain, tables, keys, and how you would test it.",
  minutes: 20,
  checks: [
    "Declares the grain first and in one sentence: one row per settled card transaction.",
    "Names the fact table columns: foreign keys to date, customer, card, merchant, and channel dimensions, a degenerate transaction id, and additive amounts.",
    "Makes the customer dimension type 2: a new row with a new surrogate key per change, plus effective date, expiration date, and current row flag.",
    "Answers both question types: the fact joins to the surrogate key for as-at-transaction, and a durable customer id joins to the current row for as-of-today.",
    "Models refunds and chargebacks as their own rows (negative amounts or a transaction type), not as updates to the original row.",
    "Says which attributes are type 2 (risk tier, income band) and which can be type 1 (typo fixes), with a reason.",
    "Lists tests: unique transaction id, exactly one current row per customer, no overlapping effective ranges, every fact key found in its dimension.",
    "Mentions how to handle a transaction that arrives before its customer row (late-arriving dimension), for example an inferred member row."
  ],
  model: "Questions first:\n- What is a transaction here: authorization, settlement, or both? I assume settled transactions are the source of truth for spend.\n- Which customer attributes must be reported as they were at the time? I assume risk tier and income band.\n- How late can a transaction or a customer change arrive?\n\nGrain: one row per settled card transaction. This is the atomic grain, and the grain is a contract every column must fit.\n\nfact_card_transaction\n- date_key, customer_sk, card_sk, merchant_sk, channel_sk\n- transaction_id (degenerate dimension), transaction_type (purchase, refund, chargeback)\n- amount_usd, fee_usd, interchange_usd (additive)\n\ndim_customer (type 2)\n- customer_sk (surrogate key, new value per version)\n- customer_id (durable business key)\n- risk_tier, income_band, state (type 2 attributes)\n- row_effective_date, row_expiration_date, is_current\n\ndim_merchant, dim_card, dim_date, dim_channel: mostly type 1.\n\nHow the two questions work\n- Spend by tier at the time: join fact.customer_sk to dim_customer and group by risk_tier. The fact row points to the version that was current when the transaction posted.\n- Spend by current tier: join fact to dim_customer on customer_sk to get customer_id, then join to the dim_customer row where is_current is true. Or publish a current-customer view with customer_id as the key.\n\nLoading\n- Customer changes: compare incoming attributes to the current row. If a type 2 attribute changed, expire the current row (set the expiration date and is_current false) and insert a new row with a new surrogate key. A dbt snapshot can do this.\n- Facts: look up the surrogate key whose effective range contains the transaction time. If the customer is not there yet, insert an inferred member row and update its attributes when the real row arrives.\n- Refunds and chargebacks are new rows with their own transaction_type and negative amounts. History stays append-only.\n\nTrade-offs\n- Type 2 grows the dimension. At 6 million customers with a few changes a year this is fine.\n- A daily snapshot of customers is simpler but much larger and does not give exact change times.\n\nTests\n- transaction_id unique in the fact.\n- One is_current row per customer_id, and effective ranges do not overlap.\n- Every fact foreign key exists in its dimension; inferred members are counted and alerted.\n- Daily amount totals reconcile with the source settlement file.",
  src: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/' },

{ id: 'des-s02', type: 'design', title: 'Ad impressions and clicks at two grains', area: 'Data modeling',
  scenario: "An ad server logs about 2 billion impressions and 20 million clicks per day. Each click carries the impression_id it came from. Dashboards need click-through rate (CTR) by campaign, creative, and day, loading in under 2 seconds. Analysts also need to study individual impressions, for example clicks by device for one campaign last Tuesday. Design the tables and explain how CTR is stored and computed.",
  minutes: 20,
  checks: [
    "Keeps atomic facts: one impression fact at one row per impression and one click fact at one row per click, because they are different business events.",
    "Links click to impression with impression_id, and says what happens to a click whose impression is missing or late.",
    "Adds an aggregate fact at campaign x creative x day with impression_count and click_count, built from the atomic facts.",
    "Stores CTR components (clicks and impressions) and computes CTR as sum of clicks divided by sum of impressions, never by averaging stored ratios.",
    "Uses conformed dimensions (date, campaign, creative, device) shared by all three facts so results agree.",
    "Partitions the large facts by event date and explains how late events re-aggregate the affected days.",
    "Lists reconciliation tests: aggregate totals equal atomic totals per day, and click count is never above impression count by campaign."
  ],
  model: "Questions first:\n- How late can impressions and clicks arrive, and can clicks be invalidated later (fraud filtering)?\n- Is CTR click-based or unique-user based? I assume clicks divided by impressions.\n- How long must atomic data be kept?\n\nDeclare the grain for each table before choosing columns.\n\n1. fact_impression: one row per served impression.\n   impression_id, date_key, hour, campaign_sk, creative_sk, placement_sk, device_sk, geo_sk, cost_micros.\n2. fact_click: one row per click.\n   click_id, impression_id, date_key, campaign_sk, creative_sk, device_sk, is_valid.\n   Clicks are a separate event with their own time, so they get their own transaction fact. Copy the campaign and creative keys from the impression during load so most queries need no join between the two big facts.\n3. agg_campaign_creative_day: one row per campaign, creative, and day.\n   impression_count, click_count, valid_click_count, cost_micros.\n\nWhy two grains\nThe atomic facts answer the unplanned questions (device for one campaign on one day). The aggregate is a numeric rollup that exists only for speed; it is far smaller than 2 billion rows a day, so dashboards stay fast. The BI tool should point at the aggregate for dashboard tiles and at the atomic facts for drill-down.\n\nCTR\nCTR is a ratio, so it is non-additive. Store its additive parts (click_count and impression_count) and compute CTR as SUM(click_count) / SUM(impression_count) at query time, at whatever level the user groups by. Averaging daily CTR values across days gives the wrong number because days have different volumes.\n\nLate and changed data\n- Partition both atomic facts by event date. A late click lands in its event-date partition.\n- Rebuild agg rows for every date touched by the batch, not only today.\n- Click invalidation updates is_valid on the click row and triggers the same date rebuild.\n- A click with no matching impression goes in with an unknown-member key and is counted in a data quality metric.\n\nTests\n- For each day, SUM of agg impression_count equals COUNT of fact_impression rows; same for clicks.\n- click_count is not above impression_count for any campaign and day, beyond a small agreed tolerance for timing.\n- Dimension keys in all three facts exist in the conformed dimensions.",
  src: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/' },

{ id: 'des-s03', type: 'design', title: 'Kafka events into an hourly lakehouse table', area: 'Pipeline design',
  scenario: "Ad events flow into a Kafka topic with 24 partitions at up to 50,000 events per second. Each event has an event_id and an event_time. Some events arrive up to 6 hours late, and producers sometimes resend the same event. Build ingestion into a lakehouse table partitioned by event date and hour, so that downstream hourly jobs see each event exactly once. A rerun after a crash must not create duplicates.",
  minutes: 25,
  checks: [
    "States that Kafka delivers at least once by default, so duplicates must be handled in the sink, not assumed away.",
    "Uses Spark Structured Streaming (or similar) with a checkpoint location on durable storage so restarts resume from saved offsets.",
    "Makes the write idempotent: MERGE on event_id inside foreachBatch, or Delta txnAppId and txnVersion set from the batch id.",
    "Partitions by event time, not arrival time, so late events land in the hour they belong to.",
    "Explains watermarking: it bounds state for streaming dedup or aggregation, and events later than the threshold can be dropped, so the threshold must exceed the 6-hour lateness or late rows need a side path.",
    "Tells downstream hourly jobs how to find hours changed by late data (for example, a table of touched partitions) and to reprocess them.",
    "Names the metrics to watch: consumer lag per partition, batch duration, late-event count, duplicate count."
  ],
  model: "Questions first:\n- What does exactly once mean to the consumer: each event_id appears once in the table? I assume yes.\n- What should happen to an event later than 6 hours: drop, or load and flag?\n- Freshness target: is a few minutes behind real time fine?\n\nDesign\n1. Source: Spark Structured Streaming reads the topic. Kafka keeps order within a partition and gives at-least-once delivery by default, so the sink must absorb duplicates from producer resends and from replays after a crash.\n2. Trigger: micro-batches every 1 to 5 minutes. checkpointLocation on durable storage holds the processed offsets, so a restart continues where it stopped.\n3. Parse and validate: bad records go to a quarantine table with the raw payload and the Kafka partition and offset.\n4. Write with foreachBatch:\n   - Deduplicate inside the batch on event_id.\n   - MERGE into the target on event_id (insert when not matched). A replayed batch then changes nothing.\n   - Alternative for append-only writes: pass Delta txnAppId (a fixed id for this query) and txnVersion (the batch id). Delta ignores a write it has already seen for that pair.\n   foreachBatch alone is at-least-once; the batch id is the documented way to make it exactly once.\n5. Partitioning: event_date and event_hour from event_time, not arrival time. A 5-hour-late event lands in its correct hour.\n6. Late data signal: each batch writes the set of (event_date, event_hour) values it touched to a small control table. Downstream hourly jobs read it and rebuild those hours.\n\nWatermark\nIf I use streaming dropDuplicates instead of MERGE, I need withWatermark on event_time to bound state. The engine keeps state for data within the threshold and may drop data later than that. I would set it above 6 hours, for example 8 hours, and accept the state size. MERGE against the table avoids long-lived streaming state, at the cost of a lookup per batch; partition pruning on event_date keeps that lookup small.\n\nFailure handling\n- Crash mid-batch: the batch reruns with the same batch id; MERGE or txnVersion makes the second write a no-op.\n- Schema change: quarantine and alert, do not drop silently.\n- Small files: schedule compaction for closed hours.\n\nTesting\n- Replay the same offsets twice into a test table; the row count must not change.\n- Inject an event 5 hours late; it must appear in the right hour and in the touched-partitions table.\n- Metrics: consumer lag per partition, batch duration against trigger interval, duplicate rate, late-event rate.",
  src: 'https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html' },

{ id: 'des-s04', type: 'design', title: 'Nightly batch load that is idempotent and backfillable', area: 'Pipeline design',
  scenario: "Each night, load the previous day of payment rows (about 30 million) from an operational PostgreSQL database into the warehouse table fact_payment with Airflow. Requirements: any run can be rerun without duplicates, a failed task can be retried, and after a logic fix you must reprocess the last 90 days without blocking tonight's run. Describe the DAG, the SQL pattern, and how you would run the backfill.",
  minutes: 20,
  checks: [
    "Scopes every run to its data interval (data_interval_start to data_interval_end) instead of now() or the latest data.",
    "Writes one partition per run with replace semantics: delete then insert in one transaction, MERGE or upsert, or a partition overwrite. Never a plain INSERT.",
    "Extracts by an updated_at or change column with a half-open range, and states how late updates to old days are caught.",
    "Keeps catchup off for normal scheduling and uses a backfill for the 90 days, with a limit on concurrent runs to protect the source database.",
    "Adds data quality checks between staging and publish (row counts against source, unique payment_id, null checks) and fails the run before publishing bad data.",
    "Sets retries with delay on extract and load tasks, and explains why retries are safe only because the tasks are idempotent.",
    "Separates extract to staging from publish, so a failed publish can rerun without hitting the source again."
  ],
  model: "Questions first:\n- Can old payment rows change (status updates, reversals)? If yes, how far back?\n- Is the source a primary or a read replica? Load windows matter.\n- What does the warehouse support: MERGE, transactions, partition overwrite?\n\nPrinciple: treat each task like a database transaction. Each run must give the same result every time it runs.\n\nDAG (one run per day, schedule daily)\n1. extract_to_stage: SELECT payments WHERE updated_at >= data_interval_start AND updated_at < data_interval_end. Write to stage.payment_{{ ds_nodash }}. Use the run interval, never now(), so a rerun next week reads the same window.\n2. check_stage: row count compared with a source count for the same window, payment_id unique, required columns not null, amounts in range. Fail the run if a check fails.\n3. publish: in one transaction, MERGE stage into fact_payment on payment_id (update when matched, insert when not). A plain INSERT would duplicate rows on every rerun; the Airflow docs name this exact risk.\n4. post_check: totals in fact_payment for the touched dates match stage.\n5. cleanup: drop the stage table.\n\nWhy extract by updated_at: a payment created last week and reversed today shows up in today's window, and the MERGE updates the old row. If the source has no reliable updated_at, reload a trailing window (for example 3 days) by date partition with delete-then-insert.\n\nRetries: extract and publish get retries with a delay. Retries are safe only because both steps are idempotent.\n\nBackfill after a logic fix\n- Keep catchup off on the DAG. In current Airflow, missed intervals are not backfilled by default (scheduler.catchup_by_default is False).\n- Run a backfill for the 90-day range with a low max active runs value (for example 3) so the source and warehouse are not overloaded. Each backfill run uses its own data interval, so it touches only its own day.\n- Because publish is a MERGE scoped to one window, backfill runs and tonight's scheduled run do not conflict on the same rows.\n- If the fix changes history for rows not covered by updated_at windows, run the backfill by date partition with delete-then-insert instead.\n\nTesting\n- Run the same interval twice in a test environment; the target row count must not change.\n- Kill the publish task mid-run; a retry must finish with correct totals.\n- Compare a backfilled day against a fresh full extract of that day.",
  src: 'https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html' },

{ id: 'des-s05', type: 'design', title: 'Member-help RAG chatbot for a credit union on Azure', area: 'LLM design',
  scenario: "Design a member-help chatbot for a credit union on Azure. Content: about 4,000 public help articles and rate sheets updated weekly, plus internal procedure documents that only staff may see. Members ask about fees, card disputes, and loan rates. Target: answer with citations within 5 seconds at p95. The bot must not invent fees, must not reveal internal-only content to members, and must hand off to a human agent when needed. Cover data sources, chunking, retrieval, security trimming, evaluation, guardrails, handoff, and logging.",
  minutes: 30,
  checks: [
    "Starts with scope questions: which intents are in scope, which are always handed off (disputes in progress, account-specific questions), and what languages.",
    "Chunks documents by structure (headings) at a stated size with overlap, keeps title and effective date on every chunk, and stays under the embedding model input limit.",
    "Uses hybrid search (keyword plus vector, merged with RRF) and semantic ranking, and explains that keyword search helps exact terms like fee codes and product names.",
    "Applies security trimming on every query: a filterable group field with a search.in filter, or native document-level permissions with the user token, so members never retrieve staff-only chunks.",
    "Filters to current document versions by effective date so old rate sheets are not cited.",
    "Grounds the prompt in retrieved chunks only, requires citations, and refuses or hands off when retrieval returns nothing relevant.",
    "Evaluates offline before launch with a labeled question set (groundedness, relevance, retrieval quality, response completeness) and online with sampled production evaluation and alerts.",
    "Lists guardrails (Prompt Shields for user prompt and document attacks, content filters) and what to log versus redact: log ids, scores, latency, and tokens; never log account numbers or full member PII."
  ],
  model: "Questions first\n- In scope: general fees, rates, how-to. Out of scope: anything about a specific account, active disputes, complaints. Those go to a human.\n- Who uses it: members (public content only) and staff (public plus internal).\n- Languages and channels; peak traffic.\n\nData and indexing\n- Sources: help articles, rate sheets, internal procedures. Each document carries an audience tag (member or staff), an effective date, and a version.\n- Chunking: split by headings, then to about 512 tokens with about 25 percent overlap, a starting point Azure AI Search guidance suggests. Prepend the article title to each chunk. Rate tables stay whole so a fee row is never split from its header.\n- Fields: chunk text, title, url, effective_date, is_current, audience_groups (Collection(Edm.String), filterable, not retrievable), and a vector field.\n- Weekly refresh: indexer or push job; old versions get is_current false.\n\nRetrieval\n- Hybrid query: full-text and vector run in parallel and are merged with Reciprocal Rank Fusion, then semantic ranking. Keyword matching matters for fee codes and product names that embeddings blur.\n- Filters on every query: is_current eq true and audience_groups/any(g: search.in(g, 'member')) for members. Staff requests add their groups. For content from SharePoint or ADLS, native document-level permissions with the user token are an option.\n- Send the top 5 chunks to the model.\n\nGeneration\n- System prompt: answer only from the provided chunks, cite each claim, say you do not know when the chunks do not answer, never give account-specific advice.\n- If the top retrieval score is low, or the intent is out of scope, offer handoff instead of answering.\n\nGuardrails\n- Prompt Shields on user input. Turn on document attack detection for retrieved content, because it is off by default.\n- Content filters on input and output.\n- Detect and mask account numbers in user input before it reaches the model or the logs.\n\nHuman handoff\n- Triggers: out-of-scope intent, two failed answers, member asks for a person, negative sentiment on a dispute.\n- Pass the agent a short summary and the cited documents, not the raw transcript with PII.\n\nEvaluation\n- Before launch: 300 to 500 labeled questions with expected answers and source documents. Measure groundedness (no content outside the context), relevance, retrieval quality against labeled documents, and response completeness against the expected answer. Gate releases on these scores.\n- After launch: continuous evaluation on sampled traffic, alerts on groundedness drops, weekly review of handoff reasons.\n\nLogging\n- Log: request id, intent, retrieved chunk ids and scores, evaluator scores, latency per step, token counts, handoff flag.\n- Do not log: account numbers, full names with account details, or raw prompts before redaction. Set retention limits on conversation text.",
  src: 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview' },

// ---------- DEBUG ----------

{ id: 'dbg-s01', type: 'debug', title: 'Cleared Airflow task doubled a day of payments', area: 'Airflow',
  scenario: "The load_payments task for 2026-11-30 failed on a network error after its SQL had committed. An engineer cleared the task and it succeeded on the rerun. The next morning, the finance dashboard shows exactly double the payment total for 2026-11-30. Other days are correct.",
  exhibit: "-- load_payments, templated SQL\nINSERT INTO fact_payment (payment_id, amount, created_at)\nSELECT payment_id, amount, created_at\nFROM stage_payment\nWHERE created_at >= '{{ data_interval_start }}'\n  AND created_at <  '{{ data_interval_end }}';\n\nSELECT COUNT(*), COUNT(DISTINCT payment_id)\nFROM fact_payment WHERE created_at::date = '2026-11-30';\n-- 412880 | 206440",
  options: [
    { t: "The data interval was wrong on the rerun, so the task read two days of data.", why: "Wrong. Clearing reruns the task for the same scheduled run, and the distinct count shows the same 206,440 payments loaded twice, not a second day." },
    { t: "The task is not idempotent. The plain INSERT appended the same rows again on the rerun. Replace it with a MERGE on payment_id or a delete-then-insert of the interval in one transaction, then fix the duplicated day.", why: "Right. Airflow expects tasks to give the same outcome on every rerun, and its docs warn that INSERT on a rerun can duplicate rows and suggest an upsert." },
    { t: "The DAG has catchup turned on, so the scheduler created a second run for the same day.", why: "Wrong. Catchup creates runs for missed intervals, and the symptom here followed a manual clear of one task, which reruns the same task instance." },
    { t: "The source table stage_payment contains duplicates, so add DISTINCT to the SELECT.", why: "Wrong. The double count appeared only after the rerun and matches exactly two loads. DISTINCT would not stop the second INSERT from appending rows already in the target." }
  ],
  a: 1,
  src: 'https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html' },

{ id: 'dbg-s02', type: 'debug', title: 'dbt incremental model misses late events', area: 'dbt',
  scenario: "A dbt incremental model builds fct_app_events every hour. A mobile SDK queues events offline and uploads them hours later. Analysts find that the raw table has 3 percent more events per day than the model. A full refresh makes the counts match, but the gap returns over the next days.",
  exhibit: "-- models/fct_app_events.sql\n{{ config(materialized='incremental', unique_key='event_id') }}\nselect event_id, user_id, event_time, loaded_at, event_name\nfrom {{ ref('stg_app_events') }}\n{% if is_incremental() %}\nwhere event_time > (select max(event_time) from {{ this }})\n{% endif %}",
  options: [
    { t: "The unique_key makes dbt drop late rows as duplicates. Remove unique_key.", why: "Wrong. unique_key updates matching rows and inserts new keys; a late event has a new event_id, so it would be inserted if the filter selected it." },
    { t: "is_incremental() returns false on hourly runs, so the filter never applies.", why: "Wrong. If the filter never applied, every run would reprocess all rows and nothing would be missed. The filter is applying, and it is the problem." },
    { t: "The filter uses event_time. A late event has an event_time older than the current max in the target, so no later run selects it. Filter on loaded_at, or re-read a lookback window of event_time and rely on unique_key to merge.", why: "Right. The incremental filter decides which source rows each run sees. Rows whose event_time is already behind the target max are skipped forever; a load-time column or a lookback window with unique_key catches them without duplicates." },
    { t: "The model needs on_schema_change set to sync_all_columns.", why: "Wrong. on_schema_change handles new or removed columns. Nothing in the symptom involves a schema change, and the rows are missing, not columns." }
  ],
  a: 2,
  src: 'https://docs.getdbt.com/docs/build/incremental-models' },

{ id: 'dbg-s03', type: 'debug', title: 'One Spark task runs 38 minutes in a join stage', area: 'Spark',
  scenario: "A daily Spark job joins impressions to clicks on advertiser_id. Both inputs are large. The job used to take 15 minutes and now takes 50. In the Spark UI, one stage has 400 tasks. Most finish in about 40 seconds, but one task runs 38 minutes. A new large advertiser launched last week. The job config was copied from an old job.",
  exhibit: "Stage 14 (SortMergeJoin), 400 tasks\n            shuffle read   duration\nmin         96 MB          31 s\nmedian      120 MB         40 s\nmax         9.8 GB         38 min\n\nspark-submit conf:\n  spark.sql.adaptive.enabled=false\n  spark.sql.shuffle.partitions=400",
  options: [
    { t: "Add more executors so the slow task gets more memory and CPU.", why: "Wrong. One task processes one partition on one core. More executors do not split the 9.8 GB partition, so that task stays slow." },
    { t: "Raise spark.sql.shuffle.partitions to 2000 so each partition is smaller.", why: "Wrong. All rows for one advertiser_id hash to the same partition, so the hot key still lands in one task no matter how many partitions exist." },
    { t: "Broadcast the impressions side of the join to remove the shuffle.", why: "Wrong. A broadcast copies one side to every executor and suits a small table. Both inputs here are large." },
    { t: "The join key is skewed. Re-enable adaptive query execution with skew join handling, which splits skewed sort-merge join partitions, or salt the hot key.", why: "Right. With spark.sql.adaptive.enabled and spark.sql.adaptive.skewJoin.enabled on, Spark splits a partition larger than 5 times the median and above 256MB by default. The copied config turned AQE off." }
  ],
  a: 3,
  src: 'https://spark.apache.org/docs/latest/sql-performance-tuning.html' },

{ id: 'dbg-s04', type: 'debug', title: 'Kafka consumer lag climbs while input is flat', area: 'Kafka',
  scenario: "A fraud-feature consumer group reads a 12-partition topic with 12 consumer instances. Producer throughput is flat at about 2,000 messages per second. After a deploy, consumer lag climbs all day, and the logs show repeated rebalances. The deploy added a per-record call to a scoring service, whose p50 latency is now 900 ms. Consumer config is default.",
  exhibit: "metric                      before deploy   after deploy\nproducer msgs/s             2,000           2,000\nconsumer lag (total)        1,200           2,400,000 and rising\nrebalances per hour         0               14\nscoring call p50            5 ms            900 ms\n\napp log (simplified):\n  poll loop exceeded max.poll.interval.ms, member left group\n  partitions revoked ... partitions assigned",
  options: [
    { t: "Processing is too slow for the poll limit. With up to 500 records per poll at about 0.9 s each, the loop exceeds the 300,000 ms max.poll.interval.ms, the consumer is considered failed, and the group rebalances. Cut max.poll.records and batch or parallelize the scoring calls.", why: "Right. The defaults are max.poll.records 500 and max.poll.interval.ms 300000 (5 minutes). Missing that interval removes the consumer from the group, which triggers rebalance and replay, so lag grows even with flat input." },
    { t: "Add 12 more consumer instances to the group.", why: "Wrong. Each partition is consumed by exactly one consumer in a group, so with 12 partitions the extra 12 consumers sit idle." },
    { t: "Reset the group offsets to latest to clear the lag.", why: "Wrong. This skips 2.4 million unprocessed messages, which loses fraud features, and the rebalance loop returns as soon as processing resumes." },
    { t: "The producers are sending duplicate messages, which inflates lag.", why: "Wrong. Producer throughput is flat at 2,000 messages per second before and after the deploy. The change is on the consumer side." }
  ],
  a: 0,
  src: 'https://kafka.apache.org/41/configuration/consumer-configs/' },

{ id: 'dbg-s05', type: 'debug', title: 'RAG bot quotes an old wire fee with confidence', area: 'LLM / RAG',
  scenario: "A member asks the help bot: What is the fee for wire code WT-INTL-02? The bot answers 35 dollars and cites the 2024 fee schedule. The current 2026 fee schedule, which says 30 dollars, is in the index. Retrieval uses vector search only, top 5. The groundedness evaluator passes this answer.",
  exhibit: "query: fee for wire code WT-INTL-02\nmode: vector only, k=5\n\nrank  doc                         effective   score\n1     fee-schedule-2024 #chunk 7  2024-01-01  0.86\n2     wire-transfers-faq #chunk 2 2025-03-10  0.84\n3     fee-schedule-2023 #chunk 7  2023-01-01  0.83\n4     intl-wires-howto #chunk 1   2025-06-01  0.81\n5     fee-schedule-2025 #chunk 6  2025-01-01  0.80\n(fee-schedule-2026 #chunk 7 is rank 11)",
  options: [
    { t: "Raise the model temperature so it considers more possible answers.", why: "Wrong. The model answered faithfully from what it was given. Temperature changes sampling, not which chunks are retrieved." },
    { t: "Switch to a larger chat model, since the small one cannot reason about fee codes.", why: "Wrong. The right chunk never reached the model. A larger model given the same 5 chunks would cite the same old schedule." },
    { t: "Retrieval is the failure. Use hybrid search so the exact code WT-INTL-02 matches by keyword, filter to current versions by effective date, and add a retrieval evaluation with labeled documents.", why: "Right. Keyword search finds exact matches such as product codes that vectors blur, and hybrid merges both with RRF. Groundedness passed because the answer matched its context; only a retrieval metric exposes that the context was wrong." },
    { t: "Increase chunk overlap to 50 percent so the fee row appears in more chunks.", why: "Wrong. The 2026 chunk exists and ranks 11th. More overlap adds near-duplicate chunks but does not fix ranking or the missing version filter." }
  ],
  a: 2,
  src: 'https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview' },

{ id: 'dbg-s06', type: 'debug', title: '429 errors below the deployment token quota', area: 'Azure OpenAI',
  scenario: "A nightly job classifies member messages with an Azure OpenAI standard deployment assigned 60,000 tokens per minute (TPM). At the start of each minute the job fires 300 requests within about 5 seconds, then waits. Many calls fail with HTTP 429. Azure Monitor shows token usage at about 40 percent of the TPM. The response header x-ratelimit-limit-tokens equals the configured 60,000.",
  exhibit: "deployment: classify-std   type: Standard   TPM: 60,000\nwindow   requests_sent   ok    429\n00:00    300             95    205\n00:01    300             98    202\n\n429 body: Rate limit is exceeded. Try again in 2 seconds.\nheaders: retry-after-ms: 2000\n         x-ratelimit-limit-tokens: 60000",
  options: [
    { t: "The service principal lacks a role assignment on the resource. Assign a data-plane role and wait 10 minutes.", why: "Wrong. A missing role assignment produces an authorization error such as 401 Unauthorized or AuthorizationFailed, not a 429. Some calls succeed, so access works." },
    { t: "The burst breaks the requests-per-minute limit. RPM is enforced over short windows of 1 or 10 seconds, so 300 requests in 5 seconds is throttled even if the minute total fits. Spread requests evenly and retry after retry-after-ms with backoff.", why: "Right. RPM is set in proportion to TPM and expects even traffic through the minute. Token metrics show billed tokens, so they can look low while the request rate trips the limit." },
    { t: "The max_tokens setting reserves tokens against TPM. Lower max_tokens on each call.", why: "Wrong. Token rate limits use actual input and generated tokens, and a higher output-token limit does not reserve tokens against TPM." },
    { t: "The service applied a temporary rate limit reduction. Request a quota increase in another region.", why: "Wrong. A temporary adjustment shows as x-ratelimit-limit-tokens below the configured TPM. Here it equals 60,000, so the limit was not reduced." }
  ],
  a: 1,
  src: 'https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/quota' },

// ---------- RANK ----------

{ id: 'rk-s01', type: 'rank', title: 'Answer a live SQL question out loud', area: 'SQL screen',
  scenario: "An interviewer shares two tables and asks for the top 3 products by revenue per region last month. Put your steps in the order you would do them out loud.",
  items: [
    { t: "Restate the question and confirm the output grain: one row per region and product, with which columns.", why: "Grain decides every later choice, and a wrong grain is the most expensive mistake to fix late." },
    { t: "Ask about edge cases: ties at rank 3, NULL regions, refunds, duplicate rows, what last month means.", why: "The answers pick the ranking function and the filters. Asking now shows judgment and avoids rewriting." },
    { t: "State the plan in steps: filter the month, aggregate revenue, rank within region, keep rank 3 or better.", why: "A spoken plan lets the interviewer correct you before you type, and it maps to one CTE per step." },
    { t: "Write the query as small named CTEs, filtering on the rank in the outer query.", why: "Window functions run after WHERE, so the rank filter must sit in an outer query. CTEs keep each step checkable." },
    { t: "Test against the sample rows by hand, including one tie and one NULL.", why: "Walking two or three rows through each CTE catches join fan-out and off-by-one ranks before the interviewer does." },
    { t: "Discuss performance and alternatives: indexes or partitions on the date filter, RANK versus DENSE_RANK.", why: "This comes last because it only matters once the answer is correct." }
  ],
  e: "Clarify grain and edge cases first, plan out loud, write in steps, test on the sample, then talk about performance.",
  src: 'https://www.postgresql.org/docs/current/tutorial-window.html' },

{ id: 'rk-s02', type: 'rank', title: 'Evaluate and ship a prompt change', area: 'LLM operations',
  scenario: "Your team wants to change the system prompt of a RAG help bot to make answers shorter. Put the steps in the order you would do them.",
  items: [
    { t: "Build or refresh an evaluation set of real, representative questions with expected answers and source documents, including edge cases.", why: "Without a fixed test set, before and after scores cannot be compared. Pre-production evaluation relies on evaluation datasets." },
    { t: "Run the current prompt on the set and record baseline scores: groundedness, relevance, response completeness, and safety.", why: "The baseline is the bar the change must meet, measured on the same data." },
    { t: "Make one change in a versioned prompt.", why: "One change at a time lets you attribute any score change to it." },
    { t: "Rerun the same set and compare per item, not only averages. Look for drops in completeness from shorter answers.", why: "A shorter prompt can raise relevance and quietly drop needed details; per-item review finds the regressions." },
    { t: "Ship behind a gradual rollout with an automated quality gate in the release pipeline.", why: "A gate stops a regression from reaching all users, and a gradual rollout limits the impact if offline results do not hold." },
    { t: "Monitor production with continuous evaluation on sampled traffic and alerts on score drops.", why: "Real traffic differs from the test set. Sampled online evaluation and alerts catch drift after release." }
  ],
  e: "Fix the test set, measure the baseline, change one thing, compare on the same set, gate the release, then monitor in production.",
  src: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/observability' }

];
