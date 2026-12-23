// Scenario items of type sql. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "ana-q01",
    "type": "sql",
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "topic": "sql",
    "level": "Easy",
    "who": "All roles",
    "title": "Revenue by region, first quarter",
    "scenario": "Write a query that returns each region's total revenue for orders placed from 2026-01-01 through 2026-03-31, keeps only regions with more than 400 in revenue, and lists the highest first. Columns: `region`, `revenue`.",
    "exhibit": "orders\norder_id | customer_id | region | order_date | amount\n1 | 101 | East | 2026-01-05 | 300\n2 | 102 | West | 2026-01-09 | 150\n3 | 101 | East | 2026-02-11 | 250\n4 | 103 | South | 2026-02-14 | 90\n5 | 104 | West | 2026-03-02 | 420\n6 | 102 | West | 2026-03-20 | 60\n7 | 105 | East | 2026-04-01 | 500\n8 | 103 | South | 2026-03-28 | 300\n9 | 106 | North | 2026-03-30 | 80",
    "hint": "Filter rows by date first, then group, then filter the groups.",
    "checks": [
      {
        "label": "Groups by region (`GROUP BY region`)",
        "re": "group\\s+by\\s+\\w*\\.?region"
      },
      {
        "label": "Sums the amount",
        "re": "sum\\s*\\(\\s*\\w*\\.?amount\\s*\\)"
      },
      {
        "label": "Filters the date range in WHERE",
        "re": "where[\\s\\S]*order_date"
      },
      {
        "label": "Filters the totals with HAVING",
        "re": "having\\s+sum"
      },
      {
        "label": "Sorts highest first (`ORDER BY ... DESC`)",
        "re": "order\\s+by[\\s\\S]*desc"
      }
    ],
    "model": "SELECT region, SUM(amount) AS revenue\nFROM orders\nWHERE order_date >= '2026-01-01'\n  AND order_date <  '2026-04-01'\nGROUP BY region\nHAVING SUM(amount) > 400\nORDER BY revenue DESC;",
    "result": "region | revenue\nWest | 630\nEast | 550",
    "e": "Order 7 is dated 2026-04-01, so it falls outside the quarter and East totals 550, not 1,050. South totals 390 and North 80, so HAVING drops both. A half-open range, `>= start AND < next start`, also works on timestamp columns, where `<= '2026-03-31'` would drop orders placed later on March 31.",
    "rubric": [
      "Did you write the date filter in WHERE, not HAVING?",
      "Does your date range include March 31 and exclude April 1?",
      "Would your query still work if `order_date` were a timestamp?"
    ],
    "src": "https://www.postgresql.org/docs/current/tutorial-agg.html",
    "from": [
      "analyst-prep:q01"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-q02",
    "type": "sql",
    "roles": [
      "analyst",
      "support",
      "bi-ae"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "topic": "sql",
    "level": "Easy",
    "who": "All roles",
    "title": "Customers who never ordered",
    "scenario": "Marketing wants every customer who has never placed an order. Return `customer_id` and `name`, sorted by `customer_id`. Use the `orders` table from the exhibit and this `customers` table.",
    "exhibit": "customers\ncustomer_id | name | signup_date\n101 | Ada | 2025-11-02\n102 | Bo | 2025-12-15\n103 | Cy | 2026-01-20\n104 | Di | 2026-02-01\n105 | Ed | 2026-03-03\n106 | Fe | 2026-03-10\n107 | Gu | 2026-03-12\n108 | Hal | 2026-03-15\n\norders (customer_id column only)\ncustomer_id\n101\n102\n101\n103\n104\n102\n105\n103\n106",
    "hint": "Keep every customer with a LEFT JOIN, then keep the rows where no order matched. NOT EXISTS also works.",
    "checks": [
      {
        "label": "Uses a LEFT JOIN, NOT EXISTS, or NOT IN",
        "re": "(left\\s+(outer\\s+)?join|not\\s+exists|not\\s+in)"
      },
      {
        "label": "Tests for no match with IS NULL, or uses NOT EXISTS",
        "re": "(is\\s+null|not\\s+exists)"
      },
      {
        "label": "Does not compare with `= NULL`",
        "not": "=\\s*null"
      },
      {
        "label": "Sorts by customer_id",
        "re": "order\\s+by\\s+\\w*\\.?customer_id"
      }
    ],
    "model": "SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL\nORDER BY c.customer_id;\n\n-- Same result:\n-- SELECT customer_id, name FROM customers c\n-- WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)\n-- ORDER BY customer_id;",
    "result": "customer_id | name\n107 | Gu\n108 | Hal",
    "e": "The LEFT JOIN keeps Gu and Hal with NULL in every orders column, and `IS NULL` keeps exactly those rows. Test a column that is never NULL in a real order, such as the key. NOT IN is risky: if `orders.customer_id` ever holds a NULL, NOT IN returns no rows at all.",
    "rubric": [
      "Does your query return exactly 107 and 108?",
      "If you used NOT IN, what happens when orders.customer_id contains a NULL?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "from": [
      "analyst-prep:q02"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-q03",
    "type": "sql",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "topic": "credit",
    "level": "Medium",
    "who": "Freddie Mac",
    "title": "Latest status of each loan",
    "scenario": "A monthly snapshot table has one row per loan per month-end. Return each loan's most recent row: `loan_id`, `as_of`, `status`, `upb`, sorted by `loan_id`.",
    "exhibit": "loan_status\nloan_id | as_of | status | upb\nL1 | 2026-01-31 | current | 200000\nL1 | 2026-02-28 | 30-59 | 199500\nL1 | 2026-03-31 | current | 199000\nL2 | 2026-01-31 | current | 150000\nL2 | 2026-02-28 | current | 149600\nL3 | 2026-02-28 | 60-89 | 310000\nL3 | 2026-03-31 | 90+ | 310000",
    "hint": "Number the rows of each loan from newest to oldest, then keep row 1. A window function cannot go in WHERE, so compute it in a CTE.",
    "checks": [
      {
        "label": "Uses ROW_NUMBER (or RANK) with OVER",
        "re": "(row_number|rank)\\s*\\(\\s*\\)\\s*over"
      },
      {
        "label": "Partitions by loan_id",
        "re": "partition\\s+by\\s+\\w*\\.?loan_id"
      },
      {
        "label": "Orders by as_of descending inside the window",
        "re": "order\\s+by\\s+\\w*\\.?as_of\\s+desc"
      },
      {
        "label": "Filters on the row number in an outer query",
        "re": "(with\\s+\\w+\\s+as|from\\s*\\()[\\s\\S]*=\\s*1"
      }
    ],
    "model": "WITH ranked AS (\n  SELECT loan_id, as_of, status, upb,\n         ROW_NUMBER() OVER (PARTITION BY loan_id ORDER BY as_of DESC) AS rn\n  FROM loan_status\n)\nSELECT loan_id, as_of, status, upb\nFROM ranked\nWHERE rn = 1\nORDER BY loan_id;",
    "result": "loan_id | as_of | status | upb\nL1 | 2026-03-31 | current | 199000\nL2 | 2026-02-28 | current | 149600\nL3 | 2026-03-31 | 90+ | 310000",
    "e": "L2 has no March row, so its latest row is February. A `MAX(as_of)` by loan gives the dates but not the other columns; you would have to join back. ROW_NUMBER keeps whole rows in one pass. L1 was 30 to 59 days late in February and cured in March, a pattern credit reporting tracks as a cure.",
    "rubric": [
      "Does L2 come back with its February row?",
      "Why would `WHERE ROW_NUMBER() OVER (...) = 1` fail?",
      "If two rows had the same as_of, which would ROW_NUMBER keep, and is that acceptable?"
    ],
    "src": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "analyst-prep:q03"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-q04",
    "type": "sql",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "topic": "sql",
    "level": "Medium",
    "who": "All roles",
    "title": "Month-over-month growth",
    "scenario": "Return each month with its revenue, the previous month's revenue, and the percent change rounded to one decimal place. Columns: `month`, `revenue`, `prev_revenue`, `pct_change`.",
    "exhibit": "monthly_sales\nmonth | revenue\n2026-01 | 120000\n2026-02 | 132000\n2026-03 | 125400\n2026-04 | 150480",
    "hint": "LAG gives the value from the row before. Multiply by 100.0, not 100, so integer columns do not truncate.",
    "checks": [
      {
        "label": "Uses LAG over the month order",
        "re": "lag\\s*\\([\\s\\S]*\\)\\s*over\\s*\\(\\s*order\\s+by\\s+\\w*\\.?month"
      },
      {
        "label": "Divides by the previous month, not the current one",
        "re": "/\\s*(nullif\\s*\\(\\s*)?(lag|prev)"
      },
      {
        "label": "Avoids integer division (100.0, numeric, or a cast)",
        "re": "(100\\.0|::numeric|cast\\s*\\(|\\* *1\\.0)"
      },
      {
        "label": "Rounds to one decimal",
        "re": "round\\s*\\([\\s\\S]*,\\s*1\\s*\\)"
      }
    ],
    "model": "SELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))\n             / LAG(revenue) OVER (ORDER BY month), 1) AS pct_change\nFROM monthly_sales\nORDER BY month;",
    "result": "month | revenue | prev_revenue | pct_change\n2026-01 | 120000 | (null) | (null)\n2026-02 | 132000 | 120000 | 10.0\n2026-03 | 125400 | 132000 | -5.0\n2026-04 | 150480 | 125400 | 20.0",
    "e": "January has no earlier month, so LAG returns NULL and the change is NULL, which is correct: do not show 0%. The base of a percent change is the earlier value. In PostgreSQL, ROUND with a digits argument needs a numeric value, which `100.0 *` gives. A named window (`WINDOW w AS (ORDER BY month)`) avoids writing the OVER clause three times.",
    "rubric": [
      "Is January's change NULL rather than 0?",
      "Is March's change negative?",
      "Would your query break if a month had 0 revenue? How would NULLIF fix it?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "analyst-prep:q04"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "less"
    }
  },
  {
    "id": "ana-q05",
    "type": "sql",
    "roles": [
      "analyst"
    ],
    "topics": [
      "salesops"
    ],
    "topic": "salesops",
    "level": "Medium",
    "who": "Cisco",
    "title": "Top two reps in each region",
    "scenario": "Return the top 2 bookings ranks in each region. Reps who tie share a rank and both appear. Columns: `region`, `rep`, `bookings`, `rnk`, sorted by region, then rank, then rep.",
    "exhibit": "rep_sales\nrep | region | bookings\nAnn | East | 540\nRaj | East | 610\nLee | East | 610\nMoe | East | 300\nKim | West | 720\nSam | West | 480\nTia | West | 455",
    "hint": "Choose the ranking function by how it treats ties: ROW_NUMBER never ties, RANK leaves gaps, DENSE_RANK does not.",
    "checks": [
      {
        "label": "Uses DENSE_RANK",
        "re": "dense_rank\\s*\\(\\s*\\)"
      },
      {
        "label": "Partitions by region",
        "re": "partition\\s+by\\s+\\w*\\.?region"
      },
      {
        "label": "Orders bookings descending in the window",
        "re": "order\\s+by\\s+\\w*\\.?bookings\\s+desc"
      },
      {
        "label": "Filters rank <= 2 outside the window query",
        "re": "<=\\s*2"
      }
    ],
    "model": "WITH r AS (\n  SELECT rep, region, bookings,\n         DENSE_RANK() OVER (PARTITION BY region ORDER BY bookings DESC) AS rnk\n  FROM rep_sales\n)\nSELECT region, rep, bookings, rnk\nFROM r\nWHERE rnk <= 2\nORDER BY region, rnk, rep;",
    "result": "region | rep | bookings | rnk\nEast | Lee | 610 | 1\nEast | Raj | 610 | 1\nEast | Ann | 540 | 2\nWest | Kim | 720 | 1\nWest | Sam | 480 | 2",
    "e": "Lee and Raj tie at 610, so DENSE_RANK gives both 1 and Ann 2. With RANK, Ann would get 3 and drop out. With ROW_NUMBER, Lee and Raj would get 1 and 2 in no set order, and Ann would get 3 and drop out. Ask the interviewer how to treat ties before you choose; that question itself is part of a good answer.",
    "rubric": [
      "Does Ann appear?",
      "Which function would you use if the business wanted exactly 2 people per region?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "analyst-prep:q05"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-q06",
    "type": "sql",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "topic": "credit",
    "level": "Hard",
    "who": "Freddie Mac",
    "title": "Roll rate from current to 30 days late",
    "scenario": "Of the loans that were current in January 2026, what share were 30 days delinquent in February 2026? Return `current_in_jan`, `rolled_to_30`, and `roll_rate_pct` rounded to one decimal. Count only loans that have a February row.",
    "exhibit": "loan_month\nloan_id | month | dq\nA | 2026-01 | current\nA | 2026-02 | current\nB | 2026-01 | current\nB | 2026-02 | 30\nC | 2026-01 | current\nC | 2026-02 | current\nD | 2026-01 | 30\nD | 2026-02 | 60\nE | 2026-01 | current\nE | 2026-02 | 30\nF | 2026-01 | current",
    "hint": "Join the table to itself: one copy for January, one for February, matched on loan_id. Then count with a CASE inside SUM.",
    "checks": [
      {
        "label": "Joins the table to itself on loan_id",
        "re": "join\\s+loan_month[\\s\\S]*loan_id\\s*=\\s*\\w+\\.loan_id"
      },
      {
        "label": "Keeps January loans that were current",
        "re": "'current'"
      },
      {
        "label": "Counts February 30-day rows with CASE or FILTER",
        "re": "(case\\s+when|filter\\s*\\(\\s*where)"
      },
      {
        "label": "Avoids integer division",
        "re": "(100\\.0|::numeric|cast\\s*\\(|\\* *1\\.0)"
      }
    ],
    "model": "SELECT COUNT(*) AS current_in_jan,\n       SUM(CASE WHEN f.dq = '30' THEN 1 ELSE 0 END) AS rolled_to_30,\n       ROUND(100.0 * SUM(CASE WHEN f.dq = '30' THEN 1 ELSE 0 END) / COUNT(*), 1) AS roll_rate_pct\nFROM loan_month j\nJOIN loan_month f\n  ON f.loan_id = j.loan_id AND f.month = '2026-02'\nWHERE j.month = '2026-01'\n  AND j.dq = 'current';",
    "result": "current_in_jan | rolled_to_30 | roll_rate_pct\n4 | 2 | 50.0",
    "e": "Five loans were current in January (A, B, C, E, F), but F has no February row, perhaps because it paid off, so the inner join drops it and the base is 4. B and E rolled to 30 days: 2 of 4 is 50.0%. D was already late, so it is not in the base. Say out loud how you treat loans that leave the data; a LEFT JOIN would keep F and change the rate to 40.0%.",
    "rubric": [
      "Did you exclude D, which was not current in January?",
      "Can you explain why F changes the answer, and which choice you made?",
      "How would the query change to show the roll rate for every month pair?"
    ],
    "src": "https://www.postgresql.org/docs/current/tutorial-join.html",
    "from": [
      "analyst-prep:q06"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "dai-sql-s01",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "Customers with no orders in a month",
    "area": "SQL",
    "scenario": "A card rewards team wants every customer who placed no order in month 3. Return customer_id and plan, sorted by customer_id. One order came from a guest checkout and has no customer_id.",
    "exhibit": "table customers\ncustomer_id | plan    | signup_month\n1           | basic   | 1\n2           | premium | 1\n3           | basic   | 2\n4           | basic   | 2\n5           | premium | 3\n6           | basic   | 3\n\ntable orders\norder_id | customer_id | order_month | amount\n101      | 1           | 3           | 40\n102      | 1           | 2           | 25\n103      | 2           | 3           | 60\n104      | 3           | 2           | 15\n105      | 4           | 3           | 30\n106      | NULL        | 3           | 20\n107      | 6           | 4           | 50\n108      | 2           | 3           | 10",
    "setup": "CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, plan TEXT, signup_month INTEGER);\nINSERT INTO customers VALUES (1,'basic',1),(2,'premium',1),(3,'basic',2),(4,'basic',2),(5,'premium',3),(6,'basic',3);\nCREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_month INTEGER, amount INTEGER);\nINSERT INTO orders VALUES (101,1,3,40),(102,1,2,25),(103,2,3,60),(104,3,2,15),(105,4,3,30),(106,NULL,3,20),(107,6,4,50),(108,2,3,10);",
    "model": "SELECT c.customer_id, c.plan\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.customer_id\n AND o.order_month = 3\nWHERE o.order_id IS NULL\nORDER BY c.customer_id",
    "expect": "customer_id|plan\n3|basic\n5|premium\n6|basic",
    "checks": [
      "Puts the month filter in the ON clause, not in WHERE, so customers without a month 3 order keep their NULL-padded row.",
      "Tests for NULL on a column that is never NULL in a real match, such as the orders primary key.",
      "Does not use NOT IN against orders.customer_id, because the guest order has a NULL customer_id.",
      "Counts customer 6 as a non-buyer for month 3 even though customer 6 has an order in month 4.",
      "Returns one row per customer, with no duplicates from customers who have several orders."
    ],
    "notes": "A LEFT JOIN keeps every customer and fills order columns with NULL when nothing matches, so `WHERE o.order_id IS NULL` keeps only the unmatched customers. PostgreSQL processes an ON restriction before the join and a WHERE restriction after it, so moving `order_month = 3` into WHERE would drop the NULL rows and return nothing. `NOT IN (SELECT customer_id FROM orders WHERE order_month = 3)` returns no rows here, because the guest order adds a NULL to the list and NOT IN then yields NULL, not true. `NOT EXISTS` with a correlated subquery is a safe alternative.",
    "src": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "data-ai-prep:sql-s01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-s02",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "Top 2 campaigns per advertiser, keeping ties",
    "area": "SQL",
    "scenario": "An ad platform wants the top 2 campaigns by clicks for each advertiser. If campaigns tie at the cutoff, keep all of them. Return advertiser, campaign_id, clicks, and the rank, sorted by advertiser, rank, and campaign_id.",
    "exhibit": "table campaign_stats\nadvertiser | campaign_id | clicks\nacme       | c1          | 500\nacme       | c2          | 420\nacme       | c3          | 420\nacme       | c4          | 100\nbrio       | c5          | 300\nbrio       | c6          | 250\nbrio       | c7          | 90\ncora       | c8          | 80\ncora       | c9          | 80\ncora       | c10         | 60",
    "setup": "CREATE TABLE campaign_stats (advertiser TEXT, campaign_id TEXT, clicks INTEGER);\nINSERT INTO campaign_stats VALUES ('acme','c1',500),('acme','c2',420),('acme','c3',420),('acme','c4',100),('brio','c5',300),('brio','c6',250),('brio','c7',90),('cora','c8',80),('cora','c9',80),('cora','c10',60);",
    "model": "WITH ranked AS (\n  SELECT advertiser, campaign_id, clicks,\n         RANK() OVER (PARTITION BY advertiser ORDER BY clicks DESC) AS rnk\n  FROM campaign_stats\n)\nSELECT advertiser, campaign_id, clicks, rnk\nFROM ranked\nWHERE rnk <= 2\nORDER BY advertiser, rnk, campaign_id",
    "expect": "advertiser|campaign_id|clicks|rnk\nacme|c1|500|1\nacme|c2|420|2\nacme|c3|420|2\nbrio|c5|300|1\nbrio|c6|250|2\ncora|c8|80|1\ncora|c9|80|1",
    "checks": [
      "Asks which tie rule the business wants before choosing ROW_NUMBER, RANK, or DENSE_RANK.",
      "Partitions by advertiser so the ranking restarts for each advertiser.",
      "Filters on the rank in an outer query or CTE, because a window function cannot appear in WHERE.",
      "Explains why cora returns c8 and c9 but not c10 under RANK, and that DENSE_RANK would also return c10.",
      "Adds a deterministic final sort so the output order is stable."
    ],
    "notes": "RANK gives peers the same value and leaves a gap after them, so `rnk <= 2` keeps every campaign tied at the cutoff without pulling in the next distinct value. DENSE_RANK counts peer groups without gaps, so it would add cora c10 at rank 2, which is top 2 distinct click values, not top 2 campaigns. ROW_NUMBER breaks ties arbitrarily and would drop one of acme c2 or c3. The common error is writing `WHERE RANK() OVER (...) <= 2` in one query level; PostgreSQL evaluates window functions after WHERE, so you need a sub-select.",
    "src": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-s02"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-s03",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "Month-over-month change in payment volume",
    "area": "SQL",
    "scenario": "A payments team tracks monthly volume per product. Show each month with the previous month volume and the percent change, rounded to 1 decimal. A month after a zero-volume month must show NULL, not an error.",
    "exhibit": "table monthly_volume\nproduct | month_key | volume\ncard    | 2026-01   | 1000\ncard    | 2026-02   | 1250\ncard    | 2026-03   | 1000\ncard    | 2026-04   | 1100\nach     | 2026-01   | 400\nach     | 2026-02   | 0\nach     | 2026-03   | 300\nach     | 2026-04   | 360",
    "setup": "CREATE TABLE monthly_volume (product TEXT, month_key TEXT, volume INTEGER);\nINSERT INTO monthly_volume VALUES ('card','2026-01',1000),('card','2026-02',1250),('card','2026-03',1000),('card','2026-04',1100),('ach','2026-01',400),('ach','2026-02',0),('ach','2026-03',300),('ach','2026-04',360);",
    "model": "WITH v AS (\n  SELECT product, month_key, volume,\n         LAG(volume) OVER (PARTITION BY product ORDER BY month_key) AS prev_volume\n  FROM monthly_volume\n)\nSELECT product, month_key, volume, prev_volume,\n       ROUND(100.0 * (volume - prev_volume) / NULLIF(prev_volume, 0), 1) AS pct_change\nFROM v\nORDER BY product, month_key",
    "expect": "product|month_key|volume|prev_volume|pct_change\nach|2026-01|400||\nach|2026-02|0|400|-100.0\nach|2026-03|300|0|\nach|2026-04|360|300|20.0\ncard|2026-01|1000||\ncard|2026-02|1250|1000|25.0\ncard|2026-03|1000|1250|-20.0\ncard|2026-04|1100|1000|10.0",
    "checks": [
      "Partitions LAG by product so card never compares against ach.",
      "Orders the window by month, and confirms that the month key sorts correctly as text (YYYY-MM does).",
      "Guards division by zero with NULLIF and explains that the first month has no previous value.",
      "Multiplies by 100.0, not 100, so integer division does not truncate the result.",
      "Asks whether missing months exist, because LAG takes the previous row, not the previous calendar month."
    ],
    "notes": "LAG returns the value from the row one position earlier in the partition, and returns NULL when there is no such row, so the first month of each product is NULL. NULLIF turns a zero denominator into NULL, so ach March is NULL instead of a division error. The common wrong approach is a self-join on month number, which breaks across years and is harder to read. If a month can be missing, LAG silently compares with an older month; join to a month calendar first. In PostgreSQL with a real date column, `date_trunc('month', ts)` builds the month key.",
    "src": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "data-ai-prep:sql-s03"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-s04",
    "type": "sql",
    "roles": [
      "data-ai",
      "support",
      "bi-ae"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "title": "Latest status per account from a change feed",
    "area": "SQL",
    "scenario": "A change feed lands account status rows in load order. Some rows are replays with the same timestamp, and some arrive late with an older timestamp. Return the current status per account: the row with the latest updated_at, and for equal updated_at, the latest load_id.",
    "exhibit": "table account_status_changes\nload_id | account_id | status  | updated_at\n1       | 501        | pending | 2026-03-01 09:00\n2       | 501        | active  | 2026-03-02 10:00\n3       | 502        | active  | 2026-03-01 11:00\n4       | 503        | pending | 2026-03-03 08:00\n5       | 502        | frozen  | 2026-03-05 16:30\n6       | 501        | active  | 2026-03-02 10:00\n7       | 503        | active  | 2026-03-03 08:00\n8       | 504        | pending | 2026-03-04 12:00\n9       | 502        | active  | 2026-03-04 09:00",
    "setup": "CREATE TABLE account_status_changes (load_id INTEGER, account_id INTEGER, status TEXT, updated_at TEXT);\nINSERT INTO account_status_changes VALUES (1,501,'pending','2026-03-01 09:00'),(2,501,'active','2026-03-02 10:00'),(3,502,'active','2026-03-01 11:00'),(4,503,'pending','2026-03-03 08:00'),(5,502,'frozen','2026-03-05 16:30'),(6,501,'active','2026-03-02 10:00'),(7,503,'active','2026-03-03 08:00'),(8,504,'pending','2026-03-04 12:00'),(9,502,'active','2026-03-04 09:00');",
    "model": "WITH ranked AS (\n  SELECT account_id, status, updated_at, load_id,\n         ROW_NUMBER() OVER (\n           PARTITION BY account_id\n           ORDER BY updated_at DESC, load_id DESC\n         ) AS rn\n  FROM account_status_changes\n)\nSELECT account_id, status, updated_at, load_id\nFROM ranked\nWHERE rn = 1\nORDER BY account_id",
    "expect": "account_id|status|updated_at|load_id\n501|active|2026-03-02 10:00|6\n502|frozen|2026-03-05 16:30|5\n503|active|2026-03-03 08:00|7\n504|pending|2026-03-04 12:00|8",
    "checks": [
      "Uses ROW_NUMBER, not RANK, so exactly one row per account survives even when timestamps tie.",
      "Adds a tie-breaker column (load_id) to the window ORDER BY, so the result is deterministic.",
      "Orders by business time (updated_at), not load order, so the late row for 502 (load 9) does not win.",
      "Does not use GROUP BY account_id with MAX(updated_at) alone, which loses the status or needs a second join.",
      "States the grain of the output: one row per account."
    ],
    "notes": "ROW_NUMBER numbers rows within each partition, so `rn = 1` keeps one row per account. The tie-breaker matters for 503, where two rows share a timestamp; without load_id the winner is arbitrary and can change between runs. Ordering by load_id alone would pick the late 502 row with an older timestamp. A `MAX(updated_at)` join returns two rows for 503 and 501 because of the ties. PostgreSQL also offers `DISTINCT ON (account_id)` with the same ORDER BY. It is an extension to standard SQL that DuckDB also has, so check before you use it on another warehouse.",
    "src": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "data-ai-prep:sql-s04"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dai-sql-s05",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "7-day rolling average with a missing day",
    "area": "SQL",
    "scenario": "A telecom team stores daily data usage per day number. Day 5 has no row because no usage was recorded; treat it as 0 GB. Show each day from 1 to 10 with its usage, how many days the window covers, and the 7-day average rounded to 1 decimal, shown only when the window holds 7 days.",
    "exhibit": "table daily_usage\nday_num | gb_used\n1       | 10\n2       | 12\n3       | 9\n4       | 11\n6       | 14\n7       | 8\n8       | 13\n9       | 10\n10      | 12",
    "setup": "CREATE TABLE daily_usage (day_num INTEGER PRIMARY KEY, gb_used INTEGER);\nINSERT INTO daily_usage VALUES (1,10),(2,12),(3,9),(4,11),(6,14),(7,8),(8,13),(9,10),(10,12);",
    "model": "WITH RECURSIVE days (d) AS (\n  SELECT 1\n  UNION ALL\n  SELECT d + 1 FROM days WHERE d < 10\n),\nfilled AS (\n  SELECT days.d AS day_num, COALESCE(u.gb_used, 0) AS gb_used\n  FROM days\n  LEFT JOIN daily_usage u ON u.day_num = days.d\n)\nSELECT day_num, gb_used,\n       COUNT(*) OVER w AS days_in_window,\n       CASE WHEN COUNT(*) OVER w = 7\n            THEN ROUND(AVG(gb_used) OVER w, 1) END AS avg_7d\nFROM filled\nWINDOW w AS (ORDER BY day_num ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)\nORDER BY day_num",
    "expect": "day_num|gb_used|days_in_window|avg_7d\n1|10|1|\n2|12|2|\n3|9|3|\n4|11|4|\n5|0|5|\n6|14|6|\n7|8|7|9.1\n8|13|7|9.6\n9|10|7|9.3\n10|12|7|9.7",
    "checks": [
      "Notices that a ROWS frame counts rows, not days, so a missing day stretches the window to 8 calendar days.",
      "Fills the gap from a calendar (a recursive CTE here, or generate_series in PostgreSQL) before applying the frame.",
      "States the business rule for the gap (0 GB here) and says that NULL would make AVG skip the day instead.",
      "Writes the frame as ROWS BETWEEN 6 PRECEDING AND CURRENT ROW, which is 7 rows including the current one.",
      "Handles the first 6 days, where the window is partial, by showing NULL or labeling the partial count.",
      "Knows the default frame with ORDER BY is RANGE UNBOUNDED PRECEDING, a running average, not a 7-day one."
    ],
    "notes": "In ROWS mode, `6 PRECEDING` means 6 rows before the current row, so without the calendar join the day 8 window would reach back to day 1 across the gap and average 7 rows spread over 8 days. The LEFT JOIN from the calendar adds day 5 with COALESCE to 0, so every window is exactly 7 calendar days. In PostgreSQL, `generate_series(1, 10)` can replace the recursive CTE. RANGE BETWEEN 6 PRECEDING AND CURRENT ROW over day_num keeps the window to 7 calendar days, because RANGE offsets compare values, not row counts. But without the calendar it skips day 5 instead of counting it as 0, so it does not follow this business rule.",
    "src": "https://www.postgresql.org/docs/current/sql-expressions.html",
    "from": [
      "data-ai-prep:sql-s05"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-sql-s06",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql"
    ],
    "title": "Sessionize app events with a 30-minute gap",
    "area": "SQL",
    "scenario": "A banking app logs events with a minute counter. A new session starts when more than 30 minutes pass since the same user's previous event. Return one row per session: user_id, session_no, start_min, end_min, and event count.",
    "exhibit": "table events\nuser_id | event_min | event\n7       | 0         | open\n7       | 10        | view\n7       | 35        | view\n7       | 70        | open\n7       | 95        | pay\n7       | 200       | open\n8       | 5         | open\n8       | 36        | view\n8       | 66        | pay",
    "setup": "CREATE TABLE events (user_id INTEGER, event_min INTEGER, event TEXT);\nINSERT INTO events VALUES (7,0,'open'),(7,10,'view'),(7,35,'view'),(7,70,'open'),(7,95,'pay'),(7,200,'open'),(8,5,'open'),(8,36,'view'),(8,66,'pay');",
    "model": "WITH ordered AS (\n  SELECT user_id, event_min,\n         LAG(event_min) OVER (PARTITION BY user_id ORDER BY event_min) AS prev_min\n  FROM events\n),\nflagged AS (\n  SELECT user_id, event_min,\n         CASE WHEN prev_min IS NULL OR event_min - prev_min > 30\n              THEN 1 ELSE 0 END AS new_session\n  FROM ordered\n),\nnumbered AS (\n  SELECT user_id, event_min,\n         SUM(new_session) OVER (\n           PARTITION BY user_id ORDER BY event_min\n         ) AS session_no\n  FROM flagged\n)\nSELECT user_id, session_no,\n       MIN(event_min) AS start_min, MAX(event_min) AS end_min,\n       COUNT(*) AS events\nFROM numbered\nGROUP BY user_id, session_no\nORDER BY user_id, session_no",
    "expect": "user_id|session_no|start_min|end_min|events\n7|1|0|35|3\n7|2|70|95|2\n7|3|200|200|1\n8|1|5|5|1\n8|2|36|66|2",
    "checks": [
      "Builds the session in three steps: previous timestamp with LAG, a 0 or 1 new-session flag, then a running SUM of the flag.",
      "Treats the first event of each user (prev is NULL) as a session start.",
      "Applies the boundary exactly as stated: a gap of exactly 30 stays in the session (user 8, minute 66), 31 starts a new one.",
      "Partitions every window by user_id so sessions never cross users.",
      "Keeps the default RANGE frame for the running sum, or uses ROWS with a unique tiebreaker in both window ORDER BYs, and explains what happens to two events that share a minute.",
      "Aggregates to one row per session only at the end."
    ],
    "notes": "LAG gives each event the previous event time for the same user, the flag marks session starts, and a running SUM of the flags turns starts into session numbers. The default frame with ORDER BY is RANGE, which treats rows with the same timestamp as peers and gives them the same running total, so two events in the same minute always land in the same session. A ROWS frame adds tied rows one at a time in no fixed order, so one of them can end up in the previous session. If you write ROWS, add a unique tiebreaker such as an event id to the ORDER BY of both the LAG and the SUM. A common wrong approach is to bucket by fixed 30-minute clock windows, which splits a session that crosses a bucket edge. With real timestamps in PostgreSQL, compare `ts - prev_ts > interval '30 minutes'`.",
    "src": "https://www.postgresql.org/docs/current/sql-expressions.html",
    "from": [
      "data-ai-prep:sql-s06"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "dai-sql-s07",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae",
      "analyst"
    ],
    "topics": [
      "sql"
    ],
    "title": "Next-month retention by signup cohort",
    "area": "SQL",
    "scenario": "A crypto app wants next-month retention: for each signup month, the share of users who were active in the month right after signup. Activity has one row per active day, so a user can have several rows in a month. Return signup_month, cohort_size, retained, and retention_pct rounded to 1 decimal.",
    "exhibit": "table users\nuser_id | signup_month\n1       | 1\n2       | 1\n3       | 1\n4       | 1\n5       | 2\n6       | 2\n7       | 2\n8       | 2\n\ntable activity\nuser_id | active_month\n1       | 1\n1       | 2\n1       | 2\n2       | 2\n3       | 3\n5       | 2\n5       | 3\n6       | 3\n7       | 2\n7       | 3\n8       | 4",
    "setup": "CREATE TABLE users (user_id INTEGER PRIMARY KEY, signup_month INTEGER);\nINSERT INTO users VALUES (1,1),(2,1),(3,1),(4,1),(5,2),(6,2),(7,2),(8,2);\nCREATE TABLE activity (user_id INTEGER, active_month INTEGER);\nINSERT INTO activity VALUES (1,1),(1,2),(1,2),(2,2),(3,3),(5,2),(5,3),(6,3),(7,2),(7,3),(8,4);",
    "model": "WITH flags AS (\n  SELECT u.user_id, u.signup_month,\n         CASE WHEN EXISTS (\n                SELECT 1 FROM activity a\n                WHERE a.user_id = u.user_id\n                  AND a.active_month = u.signup_month + 1\n              ) THEN 1 ELSE 0 END AS retained\n  FROM users u\n)\nSELECT signup_month,\n       COUNT(*) AS cohort_size,\n       SUM(retained) AS retained,\n       ROUND(100.0 * SUM(retained) / COUNT(*), 1) AS retention_pct\nFROM flags\nGROUP BY signup_month\nORDER BY signup_month",
    "expect": "signup_month|cohort_size|retained|retention_pct\n1|4|2|50.0\n2|4|3|75.0",
    "checks": [
      "Builds one row per user first (the cohort grain), then aggregates, so duplicate activity rows do not inflate counts.",
      "Keeps users with no activity in the denominator (user 4), which an inner join to activity would drop.",
      "Counts only activity in signup month plus 1, not any later month (user 3 and user 8 are not retained).",
      "Uses 100.0 or a numeric cast so the percentage is not truncated by integer division.",
      "Asks how to treat the newest cohort, whose next month is not complete yet.",
      "Mentions that with real dates PostgreSQL would use date_trunc and interval '1 month' instead of month + 1."
    ],
    "notes": "EXISTS returns true when the subquery finds at least one row, so a user with two active rows in month 2 is still counted once. Starting from users keeps the full cohort in the denominator. The common wrong approach joins users to activity and runs COUNT(*), which counts user 1 twice in cohort 1 and drops user 4 from the denominator. In PostgreSQL you can also write `COUNT(*) FILTER (WHERE retained = 1)`; the aggregate FILTER clause feeds only matching rows to the aggregate.",
    "src": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "from": [
      "data-ai-prep:sql-s07"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less",
      "analyst": "less"
    }
  },
  {
    "id": "sup-db-s1",
    "type": "sql",
    "roles": [
      "support"
    ],
    "topics": [
      "databases",
      "sql"
    ],
    "topic": "databases",
    "level": "Easy",
    "who": "Support, checks after a move",
    "title": "Which rows did not arrive?",
    "scenario": "After a move, the new table `orders_new` has fewer rows than `orders_old`. List the `id` and `amount` of every order that is missing on the new side, smallest ID first.",
    "exhibit": "orders_old\nid | amount\n1 | 40\n2 | 25\n3 | 60\n4 | 10\n5 | 75\n\norders_new\nid | amount\n1 | 40\n2 | 25\n5 | 80",
    "hint": "Start with the old table, and keep the rows without a partner in the new one.",
    "checks": [
      {
        "label": "Looks for rows without a match (NOT EXISTS, or LEFT JOIN with IS NULL)",
        "re": "(not\\s+exists|not\\s+in|left\\s+(outer\\s+)?join[\\s\\S]*\\bis\\s+null)"
      },
      {
        "label": "Compares the IDs",
        "re": "\\.id\\s*=\\s*\\w+\\.id|using\\s*\\(\\s*id\\s*\\)|not\\s+in"
      },
      {
        "label": "Starts from the old table",
        "re": "from\\s+orders_old"
      },
      {
        "label": "Sorts by ID",
        "re": "order\\s+by\\s+\\w*\\.?id"
      }
    ],
    "model": "SELECT o.id, o.amount\nFROM orders_old o\nWHERE NOT EXISTS (SELECT 1 FROM orders_new n WHERE n.id = o.id)\nORDER BY o.id;",
    "result": "id | amount\n3 | 60\n4 | 10",
    "e": "A count tells you how many are missing, not which ones. This query names them. Order 5 is on both sides, but its amount is 80 and not 75. A comparison by ID alone does not see that, so also compare a sum or the values: `JOIN ... ON n.id = o.id WHERE n.amount IS DISTINCT FROM o.amount`.",
    "rubric": [
      "Would your query still work if `orders_new.id` could be NULL?",
      "Did you notice that order 5 differs, although it is not missing?",
      "How would you do this with 500 million rows? (Compare counts and sums per day first.)"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "from": [
      "support-db:sup-db-s1"
    ]
  },
  {
    "id": "sup-db-s2",
    "type": "sql",
    "roles": [
      "support"
    ],
    "topics": [
      "databases",
      "sql"
    ],
    "topic": "databases",
    "level": "Medium",
    "who": "Support, cleaning up",
    "title": "Find the duplicates and keep the newest",
    "scenario": "A job ran three times, and some orders are in the table two or three times. List the rows that should be deleted: for each `order_no`, every row except the one that was loaded last. Return `id` and `order_no`, sorted by `id`.",
    "exhibit": "orders\nid | order_no | loaded_at\n1 | A-1 | 2026-12-20 02:00\n2 | A-2 | 2026-12-20 02:00\n3 | A-1 | 2026-12-20 02:40\n4 | A-3 | 2026-12-20 02:00\n5 | A-2 | 2026-12-20 02:40\n6 | A-1 | 2026-12-20 03:10",
    "hint": "Number the rows of each order from newest to oldest. Everything that is not number 1 can go.",
    "checks": [
      {
        "label": "Numbers the rows with ROW_NUMBER()",
        "re": "row_number\\s*\\(\\s*\\)"
      },
      {
        "label": "Starts again for each order number (PARTITION BY order_no)",
        "re": "partition\\s+by\\s+\\w*\\.?order_no"
      },
      {
        "label": "Newest first (ORDER BY loaded_at DESC)",
        "re": "order\\s+by\\s+\\w*\\.?loaded_at\\s+desc"
      },
      {
        "label": "Keeps the first one and lists the rest",
        "re": "(>\\s*1|<>\\s*1|!=\\s*1|>=\\s*2)"
      }
    ],
    "model": "SELECT id, order_no\nFROM (\n  SELECT id, order_no,\n         ROW_NUMBER() OVER (PARTITION BY order_no\n                            ORDER BY loaded_at DESC, id DESC) AS n\n  FROM orders\n) AS numbered\nWHERE n > 1\nORDER BY id;",
    "result": "id | order_no\n1 | A-1\n2 | A-2\n3 | A-1",
    "e": "Show this list to the customer before anyone deletes anything. The `id DESC` decides when two rows have the same time, so the result is always the same. You cannot use `n` in the inner `WHERE`, because window functions are calculated after it. Afterwards, add a unique rule on `order_no`, so that a second run cannot do it again.",
    "rubric": [
      "What happens with two rows loaded in the same second?",
      "Did you list the rows first, instead of writing a DELETE at once?",
      "What stops the job from doing it again?"
    ],
    "src": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "support-db:sup-db-s2"
    ]
  },
  {
    "id": "sup-db-s3",
    "type": "sql",
    "roles": [
      "support"
    ],
    "topics": [
      "databases",
      "sql"
    ],
    "topic": "databases",
    "level": "Medium",
    "who": "Support, a wrong report",
    "title": "The revenue is too high",
    "scenario": "The customer's report adds up `orders.amount` after a join with `payments`, and shows 190. The right total of all paid orders is 120. Write a query that returns the right total as `revenue`. An order counts as paid if it has at least one payment.",
    "exhibit": "orders\nid | amount\n1 | 50\n2 | 70\n3 | 30\n\npayments\nid | order_id | paid\n11 | 1 | 50\n12 | 2 | 40\n13 | 2 | 30\n\n-- the report\nSELECT SUM(o.amount) AS revenue\nFROM orders o JOIN payments p ON p.order_id = o.id;",
    "hint": "You only want to know if a payment exists. You do not need its columns.",
    "checks": [
      {
        "label": "Asks whether a payment exists, or reduces payments to one row per order",
        "re": "(exists|\\bin\\s*\\(|distinct|group\\s+by)"
      },
      {
        "label": "Adds up the amount from orders",
        "re": "sum\\s*\\(\\s*\\w*\\.?amount\\s*\\)"
      },
      {
        "label": "Does not use SUM(DISTINCT ...)",
        "not": "sum\\s*\\(\\s*distinct"
      }
    ],
    "model": "SELECT SUM(o.amount) AS revenue\nFROM orders o\nWHERE EXISTS (SELECT 1 FROM payments p WHERE p.order_id = o.id);",
    "result": "revenue\n120",
    "e": "Order 2 was paid in two parts, so the join returns it twice, and 70 is added twice: 50 + 70 + 70 = 190. `EXISTS` never repeats a row. `SUM(DISTINCT amount)` looks right here, but it merges two different orders with the same amount. To explain it to the customer: \"Orders that were paid in two parts were counted twice.\"",
    "rubric": [
      "Did you check with one order by hand first?",
      "Why is `SUM(DISTINCT ...)` a trap?",
      "How would you say this in one sentence without the word join?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-subquery.html",
    "from": [
      "support-db:sup-db-s3"
    ]
  },
  {
    "id": "ae-sql-s01",
    "type": "sql",
    "roles": [
      "bi-ae",
      "data-ai",
      "analyst"
    ],
    "topics": [
      "sql",
      "modeling"
    ],
    "topic": "sql",
    "level": "Medium",
    "who": "All data roles",
    "title": "Credit each deal to the owner on the day it closed",
    "scenario": "Sales wants closed deals by account owner. Owners change, so credit each deal to the owner of its account on the day the deal closed. The owner table keeps its history as SCD type 2: it adds a new row for each change. A row is in force from `valid_from` up to, but not including, `valid_to`, and `valid_to` is NULL on the current row. Show deals that had no owner on that day as 'Unassigned'. Columns: `owner`, `deals`, `amount`, sorted by owner.",
    "exhibit": "account_owners: one row per owner period\naccount_id | owner | valid_from | valid_to\nA1 | Kim | 2026-01-01 | 2026-04-01\nA1 | Raj | 2026-04-01 | NULL\nA2 | Lee | 2026-02-15 | NULL\nA3 | Kim | 2026-01-01 | 2026-03-01\nA3 | Lee | 2026-03-01 | 2026-05-01\nA3 | Raj | 2026-05-01 | NULL\n\ndeals: one row per deal\ndeal_id | account_id | closed_on | amount\n1 | A1 | 2026-03-31 | 100\n2 | A1 | 2026-04-01 | 200\n3 | A2 | 2026-02-01 | 50\n4 | A2 | 2026-06-10 | 80\n5 | A3 | 2026-03-01 | 40\n6 | A3 | 2026-04-30 | 60\n7 | A3 | 2026-05-01 | 70\n8 | A4 | 2026-05-05 | 30",
    "hint": "Deal 2 closed on the day A1 moved from Kim to Raj. Which one row should it match? And what happens to deal 8, whose account has no owner rows?",
    "checks": [
      {
        "label": "Keeps deals that found no owner (`LEFT JOIN`)",
        "re": "left\\s+(outer\\s+)?join"
      },
      {
        "label": "Starts the period at `valid_from`, with `>=`",
        "re": ">=\\s*(\\w+\\.)?valid_from|valid_from\\s*<="
      },
      {
        "label": "Stops before `valid_to`, with `<`",
        "re": "<(?!=)\\s*(coalesce\\s*\\(\\s*)?(\\w+\\.)?valid_to|(\\w+\\.)?valid_to\\s*>(?!=)"
      },
      {
        "label": "Handles the current row, where `valid_to` is NULL",
        "re": "valid_to\\s+is\\s+null|coalesce\\s*\\(\\s*(\\w+\\.)?valid_to|ifnull\\s*\\(\\s*(\\w+\\.)?valid_to"
      },
      {
        "label": "Does not use `BETWEEN`, which counts a handover day twice",
        "not": "\\bbetween\\b"
      },
      {
        "label": "Labels deals with no owner as 'Unassigned'",
        "re": "unassigned"
      }
    ],
    "model": "SELECT COALESCE(o.owner, 'Unassigned') AS owner,\n       COUNT(*)      AS deals,\n       SUM(d.amount) AS amount\nFROM deals d\nLEFT JOIN account_owners o\n  ON  o.account_id = d.account_id\n  AND d.closed_on >= o.valid_from\n  AND (d.closed_on < o.valid_to OR o.valid_to IS NULL)\nGROUP BY COALESCE(o.owner, 'Unassigned')\nORDER BY owner;",
    "result": "owner | deals | amount\nKim | 1 | 100\nLee | 3 | 180\nRaj | 2 | 270\nUnassigned | 2 | 80",
    "e": "SCD type 2 means a type 2 slowly changing dimension: a table that keeps one row for each version of a thing. Each day belongs to exactly one row when the range includes its start and stops before its end: `closed_on >= valid_from AND (closed_on < valid_to OR valid_to IS NULL)`. Deals 2, 5 and 7 closed on a handover day, so they go to the new owner. With `BETWEEN` they match both owners, and with an inner join deals 3 and 8 drop out: that query shows 860 in place of 630, and no Unassigned row. Keep the date conditions in the ON clause. In WHERE, they would remove the deals that found no owner. dbt snapshots keep history the same way: in dbt's own example, a row's `dbt_valid_to` equals the next row's `dbt_valid_from`, and the current row has NULL. Check the result against the raw table: the four totals add up to 630, the sum of all deals.",
    "rubric": [
      "Do your four totals add up to 630, the sum of all eight deals?",
      "Which owner gets deal 2, and why only one?",
      "What would you test in the owner table, so that two rows of one account never overlap?"
    ],
    "src": "https://docs.getdbt.com/docs/build/snapshots",
    "from": [
      "bi-ae:ae-sql-s01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "ae-sql-s02",
    "type": "sql",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "topics": [
      "sql",
      "pipelines"
    ],
    "topic": "sql",
    "level": "Hard",
    "who": "Data engineers",
    "title": "Apply a change feed with MERGE when a key repeats",
    "scenario": "Each hour, a batch from the change feed lands in `customer_changes`. A change feed is the list of inserts, updates and deletes made in the source system. Apply the batch to `customers` with one MERGE statement. `op` is U for an insert or update and D for a delete. The batch can hold more than one change for the same id, and only the newest counts. A change older than the row's `updated_at` arrived late and must not overwrite it. Running the same batch twice must leave the same table. Write it for PostgreSQL 15 or later, or for Snowflake, and say what the table holds afterwards.",
    "exhibit": "customers (the target)\nid | email | tier | updated_at\n1 | ana@x.com | basic | 2026-05-01 09:00\n2 | bo@x.com | basic | 2026-05-01 09:00\n3 | cy@x.com | plus | 2026-05-03 12:00\n4 | di@x.com | basic | 2026-05-01 09:00\n\ncustomer_changes (this hour's batch)\nchange_id | id | email | tier | op | changed_at\n101 | 1 | ana@x.com | plus | U | 2026-05-04 08:00\n102 | 1 | ana@y.com | plus | U | 2026-05-04 10:00\n103 | 2 | bo@x.com | basic | D | 2026-05-04 09:00\n104 | 3 | cy@old.com | basic | U | 2026-05-02 07:00\n105 | 5 | ed@x.com | basic | U | 2026-05-04 11:00\n106 | 5 | ed@x.com | plus | U | 2026-05-04 11:30",
    "hint": "Id 1 and id 5 each have two changes. What does MERGE do when two source rows meet one target row? Reduce the batch to one row per id first.",
    "checks": [
      {
        "label": "Uses `MERGE INTO`",
        "re": "merge\\s+into"
      },
      {
        "label": "Keeps one change per id before the merge (`ROW_NUMBER`, `QUALIFY` or `GROUP BY id`)",
        "re": "row_number\\s*\\(\\s*\\)\\s*over\\s*\\(\\s*partition\\s+by\\s+(\\w+\\.)?id\\b|qualify|group\\s+by\\s+(\\w+\\.)?id\\b"
      },
      {
        "label": "Picks the newest change (`ORDER BY changed_at DESC`)",
        "re": "order\\s+by\\s+(\\w+\\.)?changed_at\\s+desc|max\\s*\\(\\s*(\\w+\\.)?changed_at\\s*\\)"
      },
      {
        "label": "Skips a change older than the row's `updated_at`",
        "re": "changed_at\\s*>=?\\s*(\\w+\\.)?updated_at|updated_at\\s*<=?\\s*(\\w+\\.)?changed_at"
      },
      {
        "label": "Deletes on a D change (`THEN DELETE`)",
        "re": "then\\s+delete"
      },
      {
        "label": "Inserts ids that are not in the table yet",
        "re": "when\\s+not\\s+matched[\\s\\S]*insert"
      }
    ],
    "model": "MERGE INTO customers t\nUSING (\n  SELECT id, email, tier, op, changed_at\n  FROM (\n    SELECT c.*,\n           ROW_NUMBER() OVER (\n             PARTITION BY id\n             ORDER BY changed_at DESC, change_id DESC\n           ) AS rn\n    FROM customer_changes c\n  ) ranked\n  WHERE rn = 1\n) s\nON t.id = s.id\nWHEN MATCHED AND s.changed_at > t.updated_at AND s.op = 'D' THEN\n  DELETE\nWHEN MATCHED AND s.changed_at > t.updated_at THEN\n  UPDATE SET email = s.email, tier = s.tier, updated_at = s.changed_at\nWHEN NOT MATCHED AND s.op <> 'D' THEN\n  INSERT (id, email, tier, updated_at)\n  VALUES (s.id, s.email, s.tier, s.changed_at);",
    "result": "id | email | tier | updated_at\n1 | ana@y.com | plus | 2026-05-04 10:00\n3 | cy@x.com | plus | 2026-05-03 12:00\n4 | di@x.com | basic | 2026-05-01 09:00\n5 | ed@x.com | plus | 2026-05-04 11:30",
    "e": "Without the first step, PostgreSQL stops with \"MERGE command cannot affect row a second time\", because changes 101 and 102 both meet the row for id 1. Snowflake stops too by default: its MERGE page calls this case nondeterministic, and the `ERROR_ON_NONDETERMINISTIC_MERGE` parameter, TRUE by default, turns it into an error. Set to FALSE, Snowflake updates the row from one of the source rows, and the page says which one is not defined. Two new rows for one id are worse, because nothing fails: Snowflake's page says the target gets one copy for each copy in the source, and PostgreSQL inserted id 5 twice in our test on a table without a key. `ROW_NUMBER` with `change_id` as a tiebreaker keeps exactly one change per id. The `changed_at > updated_at` guard leaves id 3 alone, and a second run of the same batch changes nothing (tested on PostgreSQL 16). In Snowflake you can write the first step with `QUALIFY ROW_NUMBER() OVER (...) = 1`.",
    "rubric": [
      "Which change wins for id 1, and which for id 5?",
      "What does your MERGE do with change 104, which is older than the row it would overwrite?",
      "Run it twice in your head. Does the second run change anything?"
    ],
    "src": "https://docs.snowflake.com/en/sql-reference/sql/merge",
    "from": [
      "bi-ae:ae-sql-s02"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-sql-s03",
    "type": "sql",
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "sql"
    ],
    "topic": "sql",
    "level": "Medium",
    "who": "All data roles",
    "title": "A signup funnel in one query",
    "scenario": "Growth wants a June funnel by channel: how many users visited, how many of those signed up, and how many of those paid, plus the share of visitors who paid, in percent with one decimal. A user counts at a step only if they also did every earlier step, at any time in June. Users repeat events, so count users, not events. Columns: `channel`, `visited`, `signed_up`, `paid`, `visit_to_paid_pct`.",
    "exhibit": "users\nuser_id | channel\nu1 | ads\nu2 | ads\nu3 | ads\nu4 | email\nu5 | email\nu6 | email\nu7 | ads\n\nevents\nuser_id | event | event_at\nu1 | visit | 2026-06-01 10:00\nu1 | visit | 2026-06-02 09:00\nu1 | signup | 2026-06-02 09:05\nu1 | paid | 2026-06-03 12:00\nu2 | visit | 2026-06-01 11:00\nu2 | signup | 2026-06-01 11:10\nu3 | visit | 2026-06-04 08:00\nu4 | visit | 2026-06-02 14:00\nu4 | signup | 2026-06-02 14:20\nu4 | paid | 2026-06-02 15:00\nu4 | paid | 2026-06-10 15:00\nu5 | signup | 2026-06-05 10:00\nu5 | paid | 2026-06-05 10:30\nu6 | visit | 2026-06-06 16:00",
    "hint": "First make one row per user, with a 0 or 1 for each step. Then add up per channel.",
    "checks": [
      {
        "label": "Puts a CASE inside an aggregate (conditional aggregation)",
        "re": "(sum|max|min|count)\\s*\\(\\s*(distinct\\s+)?case\\s+when"
      },
      {
        "label": "Counts each user once: one row per user first, or `COUNT(DISTINCT ...)`",
        "re": "group\\s+by\\s+(\\w+\\.)?user_id|count\\s*\\(\\s*distinct"
      },
      {
        "label": "Requires the earlier steps for a later one, for example `visited * signed_up` or `visited = 1 AND signed_up = 1`",
        "re": "[a-z_]\\w*\\s*\\*\\s*[a-z_]\\w*\\s*\\)|[a-z_]\\w*\\s*=\\s*1\\s+and\\s+(\\w+\\.)?[a-z_]\\w*\\s*=\\s*1|visited\\s*>\\s*0\\s+and"
      },
      {
        "label": "Avoids whole-number division in the rate (`100.0`, or a cast)",
        "re": "100\\.0|cast\\s*\\(|::\\s*(numeric|decimal|float)"
      },
      {
        "label": "Guards the rate against a channel with no visits (`NULLIF`)",
        "re": "nullif\\s*\\(|case\\s+when[\\s\\S]*=\\s*0\\s+then"
      },
      {
        "label": "Groups by channel",
        "re": "group\\s+by\\s+(\\w+\\.)?channel"
      }
    ],
    "model": "WITH per_user AS (\n  SELECT u.user_id, u.channel,\n         MAX(CASE WHEN e.event = 'visit'  THEN 1 ELSE 0 END) AS visited,\n         MAX(CASE WHEN e.event = 'signup' THEN 1 ELSE 0 END) AS signed_up,\n         MAX(CASE WHEN e.event = 'paid'   THEN 1 ELSE 0 END) AS paid\n  FROM users u\n  JOIN events e ON e.user_id = u.user_id\n  GROUP BY u.user_id, u.channel\n)\nSELECT channel,\n       SUM(visited)                    AS visited,\n       SUM(visited * signed_up)        AS signed_up,\n       SUM(visited * signed_up * paid) AS paid,\n       ROUND(100.0 * SUM(visited * signed_up * paid)\n             / NULLIF(SUM(visited), 0), 1) AS visit_to_paid_pct\nFROM per_user\nGROUP BY channel\nORDER BY channel;",
    "result": "channel | visited | signed_up | paid | visit_to_paid_pct\nads | 3 | 2 | 1 | 33.3\nemail | 2 | 1 | 1 | 50.0",
    "e": "Counting events gives ads 4 visits, because u1 visited twice, and email 3 payments, because u4 paid twice and u5 paid without a visit. `COUNT(DISTINCT ...)` fixes the repeats but still counts u5, so email shows 100% paid. The per-user step turns each user into a 0 or 1 for each step, and multiplying the flags keeps a user at a step only when the earlier steps are 1 too. u7 has no events, so the inner join leaves them out, which is right here because the funnel starts at a visit. Without `100.0`, PostgreSQL and SQLite divide whole numbers and drop the decimals: 33 in place of 33.3. PostgreSQL also accepts `COUNT(*) FILTER (WHERE ...)` for the same idea, but `CASE` works almost everywhere.",
    "rubric": [
      "Does u5 count as signed up or paid? Why not?",
      "Did you count u4's two payments once?",
      "What would change if the steps had to happen in order: visit, then signup, then payment?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-conditional.html",
    "from": [
      "bi-ae:ae-sql-s03"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-sql-s04",
    "type": "sql",
    "roles": [
      "bi-ae",
      "data-ai",
      "analyst"
    ],
    "topics": [
      "sql"
    ],
    "topic": "sql",
    "level": "Hard",
    "who": "All data roles",
    "title": "Turn daily device status into periods",
    "scenario": "A monitoring table has one row per device per day, with no missing days. Operations wants each unbroken run of the same status as one row: when it started, when it ended, and how many days it lasted. This kind of task is called gaps and islands, and each run is an island. Columns: `device_id`, `status`, `from_day`, `to_day`, `days`, sorted by device and start day.",
    "exhibit": "device_status_daily: one row per device per day\ndevice_id | day | status\nD1 | 2026-07-01 | up\nD1 | 2026-07-02 | up\nD1 | 2026-07-03 | down\nD1 | 2026-07-04 | down\nD1 | 2026-07-05 | up\nD1 | 2026-07-06 | down\nD2 | 2026-07-01 | down\nD2 | 2026-07-02 | up\nD2 | 2026-07-03 | up\nD2 | 2026-07-04 | up",
    "hint": "Grouping by device and status alone merges D1's two separate up runs. Number the rows twice: once per device, and once per device and status. Inside one run, the difference between the two numbers stays the same.",
    "checks": [
      {
        "label": "Numbers each device's days in order, or compares each day with the one before (`LAG`)",
        "re": "row_number\\s*\\(\\s*\\)\\s*over\\s*\\(\\s*partition\\s+by\\s+(\\w+\\.)?device_id\\s+order\\s+by|lag\\s*\\("
      },
      {
        "label": "Finds where the status changes: a second numbering per device and status, or a running SUM of change flags",
        "re": "partition\\s+by\\s+(\\w+\\.)?device_id\\s*,\\s*(\\w+\\.)?status|sum\\s*\\([\\s\\S]*\\)\\s*over\\s*\\("
      },
      {
        "label": "Groups by the run, not only by device and status",
        "re": "group\\s+by\\s+(\\w+\\.)?device_id\\s*,\\s*(\\w+\\.)?status\\s*,\\s*\\w+|group\\s+by\\s+(\\w+\\.)?device_id\\s*,\\s*\\w+\\s*,\\s*(\\w+\\.)?status"
      },
      {
        "label": "Reports the first and last day of each run",
        "re": "min\\s*\\(\\s*(\\w+\\.)?day\\s*\\)[\\s\\S]*max\\s*\\(\\s*(\\w+\\.)?day\\s*\\)"
      },
      {
        "label": "Counts the days in each run",
        "re": "count\\s*\\("
      }
    ],
    "model": "WITH numbered AS (\n  SELECT device_id, day, status,\n         ROW_NUMBER() OVER (PARTITION BY device_id ORDER BY day)\n       - ROW_NUMBER() OVER (PARTITION BY device_id, status ORDER BY day) AS grp\n  FROM device_status_daily\n)\nSELECT device_id, status,\n       MIN(day) AS from_day,\n       MAX(day) AS to_day,\n       COUNT(*) AS days\nFROM numbered\nGROUP BY device_id, status, grp\nORDER BY device_id, from_day;",
    "result": "device_id | status | from_day | to_day | days\nD1 | up | 2026-07-01 | 2026-07-02 | 2\nD1 | down | 2026-07-03 | 2026-07-04 | 2\nD1 | up | 2026-07-05 | 2026-07-05 | 1\nD1 | down | 2026-07-06 | 2026-07-06 | 1\nD2 | down | 2026-07-01 | 2026-07-01 | 1\nD2 | up | 2026-07-02 | 2026-07-04 | 3",
    "e": "Grouping by device and status alone gives D1 one up row from July 1 to July 5 with 3 days, which hides the outage in between. The first numbering counts every day of the device, and the second counts only the days with the same status. Within one run, both go up by 1 each day, so their difference stays the same, and the next run of that status gets a new difference. Group on device, status and that difference. The other common way works like sessionizing events: flag a row when its status differs from the previous row's (`LAG`), and a running `SUM` of the flags numbers the runs. Both methods look at rows, not dates, so a missing day would not end a run. If it should, subtract the per-status row number from the date instead, which stays the same only over days in a row.",
    "rubric": [
      "How many rows does your query return for D1? It should be four.",
      "What does your query do if D1 has no row for July 3?",
      "Can you say in one sentence why the difference of the two numbers stays the same inside a run?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-window.html",
    "from": [
      "bi-ae:ae-sql-s04"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less",
      "analyst": "less"
    }
  },
  {
    "id": "ae-sql-s05",
    "type": "sql",
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "sql"
    ],
    "topic": "sql",
    "level": "Medium",
    "who": "All data roles",
    "title": "Signups per plan for every day, with zeros",
    "scenario": "A dashboard shows daily signups for each plan from August 1 to August 5. Days with no signups must show 0, not disappear, so the chart does not skip them. Build the list of days yourself: this is called a date spine. Use PostgreSQL, or say which database you write for. Columns: `day`, `plan`, `signups`, one row for each day and plan, sorted by day and plan.",
    "exhibit": "plans\nplan\nbasic\nplus\n\nsignups: one row per new user\nuser_id | plan | signed_up_on\n1 | basic | 2026-08-01\n2 | basic | 2026-08-01\n3 | plus | 2026-08-01\n4 | basic | 2026-08-03\n5 | plus | 2026-08-04\n6 | plus | 2026-08-04\n7 | basic | 2026-08-05",
    "hint": "Start from the days and the plans, not from the signups. Attach the signups with a LEFT JOIN, and count a column that is NULL when nothing matched.",
    "checks": [
      {
        "label": "Builds the list of days (`generate_series`, a recursive CTE, `GENERATOR` or a calendar table)",
        "re": "generate_series|with\\s+recursive|generator\\s*\\(|calendar|date_spine|dim_date"
      },
      {
        "label": "Pairs every day with every plan (`CROSS JOIN`)",
        "re": "cross\\s+join|\\bfrom\\s+\\w+\\s*(\\w+\\s*)?,\\s*(\\w+\\.)?plans\\b"
      },
      {
        "label": "Attaches the signups with `LEFT JOIN`",
        "re": "left\\s+(outer\\s+)?join"
      },
      {
        "label": "Shows 0 for an empty day: counts a signups column, or uses COALESCE on a total",
        "re": "count\\s*\\(\\s*(\\w+\\.)?(user_id|signed_up_on)\\s*\\)|coalesce\\s*\\("
      }
    ],
    "model": "WITH days AS (\n  SELECT d::date AS day\n  FROM generate_series(DATE '2026-08-01', DATE '2026-08-05',\n                       INTERVAL '1 day') AS g(d)\n)\nSELECT days.day, p.plan, COUNT(s.user_id) AS signups\nFROM days\nCROSS JOIN plans p\nLEFT JOIN signups s\n  ON  s.signed_up_on = days.day\n  AND s.plan = p.plan\nGROUP BY days.day, p.plan\nORDER BY days.day, p.plan;",
    "result": "day | plan | signups\n2026-08-01 | basic | 2\n2026-08-01 | plus | 1\n2026-08-02 | basic | 0\n2026-08-02 | plus | 0\n2026-08-03 | basic | 1\n2026-08-03 | plus | 0\n2026-08-04 | basic | 0\n2026-08-04 | plus | 2\n2026-08-05 | basic | 1\n2026-08-05 | plus | 0",
    "e": "Grouping the signups table alone returns only the 5 day and plan pairs that had signups, and August 2 vanishes from the chart. The spine has every day, and the `CROSS JOIN`, which pairs each row of one side with each row of the other, makes 10 rows. `COUNT(*)` would show 1 on the empty days, because the spine row itself counts. `COUNT(s.user_id)` skips NULL, so it shows 0. Keep `s.plan = p.plan` in the ON clause: in WHERE, it removes the empty rows again. In SQLite, build the days with `WITH RECURSIVE days(day) AS (SELECT '2026-08-01' UNION ALL SELECT date(day, '+1 day') FROM days WHERE day < '2026-08-05')`. In Snowflake, number rows with `ROW_NUMBER() OVER (ORDER BY SEQ4())` over `TABLE(GENERATOR(ROWCOUNT => 5))` and add them to the start date with `DATEADD`. Use ROW_NUMBER there, because Snowflake says SEQ4 alone can leave gaps. dbt projects often use the `date_spine` macro of the dbt_utils package.",
    "rubric": [
      "Does August 2 appear twice in your result, once for each plan, with 0?",
      "Do your counts add up to 7, the number of signups?",
      "If you used COUNT(*), what does an empty day show?"
    ],
    "src": "https://www.postgresql.org/docs/current/functions-srf.html",
    "from": [
      "bi-ae:ae-sql-s05"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "ae-sql-s06",
    "type": "sql",
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "sql"
    ],
    "topic": "sql",
    "level": "Medium",
    "who": "All data roles",
    "title": "Spend and conversions per campaign without double counting",
    "scenario": "Marketing wants, for each campaign, the total cost, the number of conversions, their total value, and the cost per conversion rounded to 2 decimals. Cost is stored per campaign per day, and conversions one row each, so both tables have many rows for one campaign. Show every campaign, with 0 conversions where there are none. Columns: `campaign_id`, `name`, `cost`, `conversions`, `conv_value`, `cost_per_conversion`.",
    "exhibit": "campaigns\ncampaign_id | name\nC1 | Spring\nC2 | Summer\nC3 | Fall\n\nspend: one row per campaign per day\ncampaign_id | day | cost\nC1 | 2026-09-01 | 100\nC1 | 2026-09-02 | 50\nC2 | 2026-09-01 | 80\nC3 | 2026-09-02 | 40\n\nconversions: one row per conversion\nconversion_id | campaign_id | value\nk1 | C1 | 30\nk2 | C1 | 20\nk3 | C1 | 10\nk4 | C2 | 25",
    "hint": "Join campaigns to spend and to conversions in one go, and Spring's 2 spend rows meet its 3 conversions: 6 rows. Total each table per campaign first.",
    "checks": [
      {
        "label": "Totals each table to one row per campaign before joining",
        "re": "group\\s+by\\s+(\\w+\\.)?campaign_id[\\s\\S]*group\\s+by\\s+(\\w+\\.)?campaign_id|\\(\\s*select\\s+(sum|count)\\s*\\([\\s\\S]*\\(\\s*select\\s+(sum|count)\\s*\\("
      },
      {
        "label": "Keeps campaigns with no conversions (`LEFT JOIN`)",
        "re": "left\\s+(outer\\s+)?join"
      },
      {
        "label": "Does not hide the repeats with `SUM(DISTINCT ...)`",
        "not": "sum\\s*\\(\\s*distinct"
      },
      {
        "label": "Shows 0, not NULL, for a campaign with no conversions (`COALESCE`)",
        "re": "coalesce\\s*\\("
      },
      {
        "label": "Guards the division (`NULLIF` or CASE)",
        "re": "nullif\\s*\\(|case\\s+when"
      }
    ],
    "model": "WITH cost AS (\n  SELECT campaign_id, SUM(cost) AS cost\n  FROM spend\n  GROUP BY campaign_id\n),\nconv AS (\n  SELECT campaign_id, COUNT(*) AS conversions, SUM(value) AS conv_value\n  FROM conversions\n  GROUP BY campaign_id\n)\nSELECT c.campaign_id, c.name,\n       COALESCE(k.cost, 0)        AS cost,\n       COALESCE(v.conversions, 0) AS conversions,\n       COALESCE(v.conv_value, 0)  AS conv_value,\n       ROUND(1.0 * k.cost / NULLIF(v.conversions, 0), 2) AS cost_per_conversion\nFROM campaigns c\nLEFT JOIN cost k ON k.campaign_id = c.campaign_id\nLEFT JOIN conv v ON v.campaign_id = c.campaign_id\nORDER BY c.campaign_id;",
    "result": "campaign_id | name | cost | conversions | conv_value | cost_per_conversion\nC1 | Spring | 150 | 3 | 60 | 50.00\nC2 | Summer | 80 | 1 | 25 | 80.00\nC3 | Fall | 40 | 0 | 0 | NULL",
    "e": "In one join, each of Spring's 2 spend rows meets each of its 3 conversions, so the query sees 6 rows: cost 450 in place of 150, 6 conversions in place of 3, and value 120 in place of 60. Summer and Fall look right only because they have one spend row. This is a fan-out: a join to a table with many rows per key repeats the rows of the other side. Totaled first, each table has one row per campaign, and the joins can no longer multiply. `COUNT(DISTINCT conversion_id)` would fix the count but not the cost, and `SUM(DISTINCT cost)` breaks as soon as two days cost the same. Fall has no conversions, so its cost per conversion is NULL: there is nothing to divide by. Say so, rather than showing 0 or 40. `1.0 *` stops whole-number division. PostgreSQL prints 50.00, and SQLite prints 50.0.",
    "rubric": [
      "Does your total cost over all campaigns equal 270, the sum of the spend table?",
      "What does your query show for Fall's cost per conversion, and why?",
      "How would you test this model, so that a fan-out cannot come back?"
    ],
    "src": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "bi-ae:ae-sql-s06"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "more"
    }
  }
]);
