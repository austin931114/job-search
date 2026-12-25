// Term cards, primary topic SQL. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "coalesce",
    "term": "COALESCE",
    "topic": "sql",
    "match": [
      "COALESCE"
    ],
    "short": "Returns the first argument that is not NULL.",
    "ex": "`COALESCE(discount, 0)` treats a missing discount as 0.",
    "vs": "Replacing NULL with 0 is a business decision. Missing is not always zero.",
    "test": "Say why the replacement value is right for the metric.",
    "see": [
      "sql-null"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:coalesce"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "more"
    }
  },
  {
    "id": "inner-join",
    "term": "Inner join",
    "full": "SQL join type",
    "topic": "sql",
    "match": [
      "inner join",
      "inner joins"
    ],
    "short": "A join that returns one row for every pair of rows from the two tables that meets the join condition.",
    "more": "Rows with no match on the other side are dropped. If one row matches 3 rows on the other side, it appears 3 times in the output. `INNER` is the default when you write just `JOIN`.",
    "ex": "`orders` has 3 rows and `order_items` has 6 rows, 2 per order. `orders JOIN order_items USING (order_id)` returns 6 rows.",
    "vs": "A left join keeps unmatched rows from the left table with NULLs in the right columns.",
    "test": "Before summing after a join, ask what one output row stands for. If it is one item, order-level columns repeat.",
    "see": [
      "left-join",
      "one-to-many-join",
      "sql-null",
      "sql-join"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:inner-join",
      "aws-support-prep:inner-join"
    ],
    "also": [
      {
        "from": "aws-support-prep:inner-join",
        "term": "INNER JOIN",
        "short": "The join that returns only rows with a match in both tables, so rows without a partner on either side are left out.",
        "ex": "Customers joined to orders with `INNER JOIN` lists only customers who placed at least one order, so a customer with no orders does not appear at all.",
        "vs": "`LEFT JOIN` keeps every row of the left table, matched or not, and fills the missing right-side columns with `NULL`.",
        "test": "Rows missing after a join usually mean an inner join was used where an outer join was needed. `INNER JOIN` and a plain `JOIN` are the same."
      }
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "left-join",
    "term": "Left join",
    "full": "LEFT OUTER JOIN",
    "topic": "sql",
    "match": [
      "left join",
      "left joins",
      "left outer join",
      "LEFT (OUTER) JOIN"
    ],
    "short": "A join that keeps every row of the left table and fills the right table's columns with NULL where nothing matches.",
    "more": "It first does an inner join, then adds each unmatched left row once. A condition in the `ON` clause is applied before the join and keeps unmatched rows. The same condition in `WHERE` runs after the join and removes the NULL-filled rows.",
    "ex": "`FROM accounts a LEFT JOIN tickets t ON t.account_id = a.id AND t.status = 'open'` lists every account, with NULLs for accounts that have no open tickets.",
    "vs": "Putting `t.status = 'open'` in `WHERE` instead turns the query into an inner join in effect, because NULL rows fail the test.",
    "test": "When a customer says accounts are missing from a left join report, check for a filter on the right table in `WHERE`.",
    "see": [
      "inner-join",
      "sql-null",
      "one-to-many-join",
      "sql-join",
      "sql-anti-join",
      "join-fan-out",
      "sql-semi-join"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:left-join",
      "aws-support-prep:left-join",
      "analyst-prep:left-join",
      "data-ai-prep:sql-left-join"
    ],
    "also": [
      {
        "from": "aws-support-prep:left-join",
        "term": "LEFT JOIN",
        "short": "The join that keeps every row of the left (first) table and returns `NULL` in the right table's columns where nothing matches.",
        "ex": "`customers LEFT JOIN orders` lists every customer, and one with no orders appears once with `NULL` in the order columns. Adding `WHERE o.id IS NULL` finds customers who never ordered.",
        "vs": "`INNER JOIN` keeps only rows that match in both tables. `RIGHT JOIN` is the mirror image and keeps every row of the right table.",
        "test": "Every row of one table, plus matches from the other, with `NULL` where none exists: that is `LEFT JOIN`. The word `OUTER` is optional, so `LEFT JOIN` and `LEFT OUTER JOIN` are the same."
      },
      {
        "from": "analyst-prep:left-join",
        "term": "LEFT JOIN",
        "short": "Keeps every row of the left table and adds matching right-side rows, or NULLs where nothing matches.",
        "ex": "Customers LEFT JOIN orders, then `WHERE orders.order_id IS NULL`, lists customers who never ordered.",
        "vs": "A filter on the right table in WHERE turns a left join back into an inner join. Put that filter in the ON clause instead.",
        "test": "Say which rows you expect to keep, then check the row count before and after the join."
      },
      {
        "from": "data-ai-prep:sql-left-join",
        "term": "LEFT JOIN",
        "short": "Returns every matched row pair plus each unmatched left row with NULLs for the right columns.",
        "more": "A condition in ON is applied before the join; a condition in WHERE is applied after it. A WHERE test on a right-table column removes the NULL-extended rows and turns the result into an inner join.",
        "ex": "`LEFT JOIN pays p ON p.user_id = u.id AND p.status = 'paid'` keeps users with no paid rows.",
        "vs": "FULL JOIN also keeps unmatched right rows; INNER JOIN keeps only matches.",
        "test": "Move right-table filters into ON when unmatched left rows must stay."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "one-to-many-join",
    "term": "One-to-many join",
    "full": "",
    "topic": "sql",
    "match": [
      "one-to-many join",
      "one-to-many joins"
    ],
    "short": "A join where one row on one side matches several rows on the other, so the one-side row repeats in the output.",
    "more": "Every column from the one side is copied to each matching row. A `SUM` or `COUNT(*)` over those rows counts the one-side values several times. Aggregate the many side first in a subquery or CTE, then join one row to one row.",
    "ex": "An order of 100 with 3 line items appears 3 times after the join, so `SUM(o.amount)` adds 300 for it.",
    "vs": "A cross join pairs every row with every row on purpose. A one-to-many join repeats rows only for real matches.",
    "test": "Check row counts before and after each join. If the count grows and you sum a parent column, you have inflated totals.",
    "see": [
      "inner-join",
      "cte"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:one-to-many-join"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "count-star",
    "term": "COUNT(*)",
    "full": "",
    "topic": "sql",
    "match": [
      "COUNT(*)",
      "COUNT(DISTINCT"
    ],
    "code": true,
    "short": "The aggregate that counts input rows, whatever their values.",
    "more": "`COUNT(*)` counts rows. `COUNT(col)` counts rows where `col` is not NULL, and most other aggregates also ignore NULLs. Except for `COUNT`, aggregates return NULL when no rows are selected, so `SUM` of no rows is NULL; use `coalesce(sum(x), 0)`.",
    "ex": "Values `1, 3, 4, 3, 2, NULL`: `COUNT(*)` is 6, `COUNT(col)` is 5, `COUNT(DISTINCT col)` is 4.",
    "vs": "`COUNT(col)` looks like the same count but drops NULLs, which makes it a quick null-rate check.",
    "test": "In a migration check, compare `COUNT(*)` and `COUNT(col)` per column on both sides. Equal row counts with different column counts mean values were lost.",
    "see": [
      "sql-null",
      "data-migration-validation",
      "conditional-aggregation",
      "sql-coalesce",
      "three-valued-logic"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:count-star",
      "data-ai-prep:sql-count-variants"
    ],
    "also": [
      {
        "from": "data-ai-prep:sql-count-variants",
        "term": "COUNT(*) vs COUNT(col)",
        "short": "COUNT(*) counts rows; COUNT(col) counts non-null values; COUNT(DISTINCT col) counts distinct non-null values.",
        "more": "Other aggregates also ignore NULL inputs. Except for COUNT, aggregates return NULL on no rows, so SUM over no rows is NULL, not 0.",
        "ex": "Values 1, 3, 4, 3, 2, NULL: COUNT(*) 6, COUNT(f1) 5, COUNT(DISTINCT f1) 4.",
        "vs": "`COUNT(CASE WHEN x THEN 1 ELSE 0 END)` counts every row, because 0 is not NULL.",
        "test": "Wrap a SUM after a LEFT JOIN in COALESCE when zero is expected."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "group-by",
    "term": "GROUP BY",
    "full": "SQL clause",
    "topic": "sql",
    "match": [
      "GROUP BY"
    ],
    "short": "The clause that collects rows with equal values in the listed columns into one output row per group.",
    "more": "After grouping, a column in the select list must be in `GROUP BY` or inside an aggregate. PostgreSQL also accepts a column that depends on a grouped primary key. A `GROUP BY` expression cannot contain an aggregate or window function.",
    "ex": "`SELECT customer_id, plan, MAX(updated_at) FROM subscriptions GROUP BY customer_id` fails because `plan` has no single value per group.",
    "vs": "`DISTINCT` removes duplicate output rows but computes no aggregates.",
    "test": "If a customer wants other columns from the latest row per group, `GROUP BY` with `MAX` is not enough. Use `ROW_NUMBER` or `DISTINCT ON`.",
    "see": [
      "having",
      "row-number",
      "sql-where",
      "sql-order-by-limit",
      "fact-grain",
      "sql-join",
      "window-function"
    ],
    "topics": [
      "sql",
      "databases",
      "analysis"
    ],
    "roles": [
      "solutions",
      "support",
      "analyst",
      "dc-capacity",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:group-by",
      "aws-support-prep:sql-group-by",
      "analyst-prep:group-by",
      "datacenter-ops-prep:group-by"
    ],
    "also": [
      {
        "from": "aws-support-prep:sql-group-by",
        "term": "GROUP BY",
        "short": "The SQL clause that puts rows with the same value into groups, so an aggregate function such as `COUNT(*)`, `SUM` or `AVG` returns one value per group.",
        "more": "An aggregate function turns many rows into one value. Without `GROUP BY` it covers the whole result; with `GROUP BY customer_id` it returns one row per customer.",
        "ex": "`SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id;` returns one row per customer with the number of orders that customer placed.",
        "test": "Order of work: `WHERE` filters rows, `GROUP BY` forms groups, `HAVING` filters groups, `ORDER BY` sorts and `LIMIT` cuts the result. Aggregates can appear in `HAVING`, never in `WHERE`."
      },
      {
        "from": "analyst-prep:group-by",
        "term": "GROUP BY",
        "short": "Collapses rows into one row per group so aggregates such as SUM and COUNT work per group.",
        "ex": "`SELECT region, SUM(amount) FROM orders GROUP BY region` gives one total per region.",
        "vs": "Every column in SELECT must be grouped or aggregated.",
        "test": "Name the grain of the result out loud: one row per region."
      },
      {
        "from": "datacenter-ops-prep:group-by",
        "term": "GROUP BY and HAVING",
        "short": "GROUP BY makes one row per group for aggregates such as SUM; HAVING filters groups after aggregation, while WHERE filters rows before.",
        "more": "WHERE cannot contain an aggregate.",
        "ex": "SELECT site, SUM(kw) FROM contracts GROUP BY site HAVING SUM(kw) > 5000",
        "vs": "A window function aggregates without collapsing rows.",
        "test": "Say which filter runs first."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "having",
    "term": "HAVING",
    "full": "SQL clause",
    "topic": "sql",
    "match": [
      "HAVING",
      "HAVING clause",
      "WHERE versus HAVING",
      "WHERE vs HAVING"
    ],
    "short": "The clause that filters groups after `GROUP BY` and the aggregates have been computed.",
    "more": "`WHERE` picks input rows before grouping, so it cannot contain an aggregate. `HAVING` picks group rows after grouping, so it usually contains one. A condition with no aggregate belongs in `WHERE`, where it removes rows before the grouping work.",
    "ex": "`SELECT region, SUM(amount) FROM sales WHERE sold_at >= '2026-01-01' GROUP BY region HAVING SUM(amount) > 10000`",
    "vs": "`WHERE` filters rows before grouping. `HAVING` filters groups after it.",
    "test": "State the order: `WHERE` filters rows, then `GROUP BY` forms groups, then `HAVING` filters groups, and window functions run after all three.",
    "see": [
      "group-by",
      "window-function",
      "sql-where",
      "sql-logical-order",
      "conditional-aggregation",
      "sql-qualify"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:having",
      "aws-support-prep:sql-having",
      "analyst-prep:having",
      "data-ai-prep:sql-having"
    ],
    "also": [
      {
        "from": "aws-support-prep:sql-having",
        "term": "HAVING",
        "short": "The SQL clause that filters groups after `GROUP BY`, using an aggregate such as `COUNT(*)` or `SUM`.",
        "ex": "Customers with more than 5 orders: `SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) > 5;`",
        "vs": "`WHERE` filters single rows before grouping and cannot use aggregates. One query can use both: `WHERE` drops cancelled orders, then `HAVING` keeps the big customers.",
        "test": "A filter on a count, total or average per group belongs in `HAVING`. `WHERE COUNT(*) > 5` is the classic wrong answer."
      },
      {
        "from": "analyst-prep:having",
        "term": "HAVING",
        "short": "Filters groups after GROUP BY, using aggregate values.",
        "ex": "`HAVING SUM(amount) > 400` keeps only regions whose total is above 400.",
        "vs": "WHERE filters single rows before grouping and cannot use an aggregate.",
        "test": "Row filters go in WHERE; group filters go in HAVING."
      },
      {
        "from": "data-ai-prep:sql-having",
        "term": "HAVING",
        "short": "Filters group rows after GROUP BY, so it can test aggregates.",
        "more": "WHERE filters single rows before grouping; HAVING filters the groups GROUP BY creates. In PostgreSQL an output alias cannot be used in WHERE or HAVING, so repeat the aggregate expression.",
        "ex": "`GROUP BY customer HAVING SUM(amount) > 100`",
        "vs": "`WHERE amount > 100` filters individual payments, which is a different question.",
        "test": "Put row filters in WHERE, so fewer rows reach GROUP BY, and aggregate filters in HAVING."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "window-function",
    "term": "Window function",
    "full": "",
    "topic": "sql",
    "match": [
      "window function",
      "window functions",
      "OVER (",
      "OVER"
    ],
    "short": "A function that computes a value from a set of related rows while keeping every row in the output.",
    "more": "You write it with `OVER (...)`. `PARTITION BY` inside `OVER` restarts the calculation for each group, and an `ORDER BY` there makes the default frame run from the start of the partition to the current row and its ties, which gives a running total. Window functions are allowed only in the select list and `ORDER BY`, so you filter on them in an outer query.",
    "ex": "`SUM(amount) OVER (PARTITION BY customer_id ORDER BY paid_at)` gives each customer's running total.",
    "vs": "`GROUP BY` collapses rows into one per group. A window function keeps them all.",
    "test": "For latest per customer, say: `ROW_NUMBER` in a subquery, then `WHERE rn = 1` outside.",
    "see": [
      "row-number",
      "sql-lag-lead",
      "cte",
      "sql-partition-by",
      "sql-window-frame",
      "sql-logical-order",
      "sql-qualify",
      "group-by"
    ],
    "topics": [
      "sql",
      "analysis",
      "databases"
    ],
    "roles": [
      "solutions",
      "analyst",
      "data-ai",
      "dc-capacity",
      "support",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "from": [
      "solutions-prep:window-function",
      "analyst-prep:window-function",
      "data-ai-prep:window-function",
      "datacenter-ops-prep:window"
    ],
    "also": [
      {
        "from": "analyst-prep:window-function",
        "term": "window function",
        "short": "Computes a value across a set of rows related to the current row, without collapsing them.",
        "ex": "`SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date)` gives a running total per customer.",
        "vs": "GROUP BY returns one row per group. A window function keeps every row.",
        "test": "A window function cannot go in WHERE. Compute it in a CTE, then filter."
      },
      {
        "from": "data-ai-prep:window-function",
        "term": "Window function",
        "short": "A function that computes a value for each row from a set of related rows, without collapsing them into one row.",
        "more": "You write it with an OVER clause that can hold PARTITION BY, ORDER BY and a frame. Rows keep their identity, unlike GROUP BY. Window functions run after WHERE, GROUP BY and HAVING, so they are allowed only in the SELECT list and ORDER BY.",
        "ex": "`SUM(amt) OVER (PARTITION BY customer ORDER BY day)` gives a running total per customer on every row.",
        "vs": "A plain aggregate with GROUP BY returns one row per group. The same aggregate with OVER returns a value on every input row.",
        "test": "Say why `WHERE rank_col <= 3` fails: WHERE runs before window functions. Filter in an outer query or with QUALIFY."
      },
      {
        "from": "datacenter-ops-prep:window",
        "term": "Window function",
        "short": "A SQL calculation across rows related to the current row that keeps every row, such as SUM(kw) OVER (PARTITION BY site).",
        "more": "Good for share of total, ranks, and running totals.",
        "ex": "Each cabinet's kW and its site's total on the same row.",
        "vs": "GROUP BY returns one row per group.",
        "test": "A common follow-up after a GROUP BY question."
      }
    ]
  },
  {
    "id": "row-number",
    "term": "ROW_NUMBER",
    "full": "",
    "topic": "sql",
    "match": [
      "ROW_NUMBER",
      "RANK()"
    ],
    "short": "A window function that numbers rows within each partition as 1, 2, 3, with no ties.",
    "more": "`RANK` gives tied rows the same number and leaves gaps after them. `DENSE_RANK` gives ties the same number without gaps. Rows that tie on the `ORDER BY` columns are peers, and `ROW_NUMBER` orders peers arbitrarily.",
    "ex": "Scores 90, 90, 85: `ROW_NUMBER` gives 1, 2, 3; `RANK` gives 1, 1, 3; `DENSE_RANK` gives 1, 1, 2.",
    "vs": "`RANK` can return two rows numbered 1, so `WHERE rnk = 1` can return two rows per customer.",
    "test": "Use `ROW_NUMBER` with a tiebreaker for exactly one row per group, and `RANK` when the customer wants all ties.",
    "see": [
      "window-function",
      "sql-lag-lead",
      "sql-rank",
      "dense-rank",
      "sql-qualify"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:row-number",
      "analyst-prep:row-number",
      "data-ai-prep:row-number"
    ],
    "also": [
      {
        "from": "analyst-prep:row-number",
        "term": "ROW_NUMBER",
        "short": "Numbers rows within a partition. ROW_NUMBER never ties; RANK ties and leaves gaps; DENSE_RANK ties without gaps.",
        "ex": "Values 610, 610, 540: ROW_NUMBER 1, 2, 3; RANK 1, 1, 3; DENSE_RANK 1, 1, 2.",
        "vs": "Use ROW_NUMBER for exactly one row per group, such as a loan's latest record.",
        "test": "Ask how ties should be treated before choosing."
      },
      {
        "from": "data-ai-prep:row-number",
        "term": "ROW_NUMBER",
        "short": "Numbers rows 1, 2, 3 within a partition in ORDER BY order, with no repeats.",
        "more": "Tied rows get different numbers in an unspecified order, so add a unique tiebreaker to ORDER BY when the result must be repeatable. It is the standard tool for deduplication: keep `rn = 1` per key.",
        "ex": "`ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded_at DESC)`, then keep `rn = 1`, keeps the newest row per id.",
        "vs": "RANK repeats numbers on ties and leaves gaps; DENSE_RANK repeats without gaps.",
        "test": "Use ROW_NUMBER for exactly one row per key, RANK when ties should all be kept."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "cte",
    "term": "CTE",
    "full": "Common table expression",
    "topic": "sql",
    "match": [
      "CTE",
      "CTEs",
      "common table expression",
      "WITH clause"
    ],
    "short": "A named subquery written with `WITH` that the main query can read like a table.",
    "more": "CTEs break a long query into readable steps. In PostgreSQL a CTE used once is normally folded into the main query, and one used more than once is computed once and stored. `MATERIALIZED` and `NOT MATERIALIZED` override that choice.",
    "ex": "`WITH item_totals AS (SELECT order_id, SUM(qty) AS qty FROM order_items GROUP BY order_id) SELECT o.order_id, o.amount, t.qty FROM orders o JOIN item_totals t USING (order_id)`",
    "vs": "A subquery in `FROM` does the same job inline. A CTE names the step, so the main query can read it, and refer to it more than once.",
    "test": "Use a CTE to pre-aggregate the many side before a join, and to show a customer the query step by step.",
    "see": [
      "one-to-many-join",
      "window-function"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "analyst",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:cte",
      "analyst-prep:cte"
    ],
    "also": [
      {
        "from": "analyst-prep:cte",
        "term": "CTE",
        "short": "A named subquery written with WITH at the top of a query, used like a temporary table.",
        "ex": "`WITH ranked AS (SELECT ..., ROW_NUMBER() OVER (...) AS rn FROM t) SELECT * FROM ranked WHERE rn = 1`.",
        "vs": "A subquery does the same job inline. A CTE is easier to read and to explain step by step.",
        "test": "In a live exercise, build the query one CTE at a time and check each result."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "union-all",
    "term": "UNION ALL",
    "full": "",
    "topic": "sql",
    "match": [
      "UNION ALL",
      "UNION",
      "UNION DISTINCT",
      "INTERSECT",
      "EXCEPT"
    ],
    "short": "The operator that stacks the rows of two queries and keeps every row, duplicates included.",
    "more": "Plain `UNION` removes duplicate rows from the result the same way `DISTINCT` does. Both queries must return the same number of columns with compatible types. `INTERSECT` and `EXCEPT` also remove duplicates. PostgreSQL can keep them with `INTERSECT ALL` and `EXCEPT ALL`, but Snowflake, BigQuery, Amazon Redshift and SQLite have no ALL form of these two. BigQuery makes you write `UNION ALL` or `UNION DISTINCT`, and `INTERSECT DISTINCT` or `EXCEPT DISTINCT`.",
    "ex": "500 trial rows plus 300 webinar rows: `UNION ALL` returns 800, `UNION` returned 760 because 40 were duplicates.",
    "vs": "A join combines columns side by side. `UNION` stacks rows.",
    "test": "Use `UNION ALL` to count events and `UNION` for a distinct list, and say which one you chose.",
    "see": [
      "sql-null",
      "data-migration-validation",
      "sql-recursive-cte",
      "three-valued-logic"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:union-all",
      "data-ai-prep:sql-union-all"
    ],
    "also": [
      {
        "from": "data-ai-prep:sql-union-all",
        "term": "UNION vs UNION ALL",
        "short": "UNION removes duplicate rows from the combined result; UNION ALL keeps every row.",
        "more": "INTERSECT and EXCEPT also remove duplicates unless written with ALL. The inputs must have the same number of columns with compatible types. INTERSECT binds tighter than UNION and EXCEPT. BigQuery requires UNION ALL or UNION DISTINCT.",
        "ex": "x, y, y UNION y, z returns 3 rows; UNION ALL returns 5.",
        "vs": "UNION ALL does no duplicate removal, so it is the default choice when inputs cannot overlap or duplicates are wanted.",
        "test": "Use UNION ALL unless you need duplicates removed, and say why."
      }
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "timestamptz",
    "term": "timestamptz",
    "full": "timestamp with time zone",
    "topic": "sql",
    "match": [
      "timestamptz",
      "timestamp with time zone"
    ],
    "short": "The PostgreSQL type for an exact moment in time, stored internally as UTC.",
    "more": "Input without a zone is read in the session `TimeZone`, and output is shown in that zone. `date_trunc('day', ts)` cuts days at midnight in the session zone unless you pass a zone as the third argument. A zone name such as `America/New_York` follows daylight saving rules, while a fixed offset does not.",
    "ex": "`date_trunc('day', created_at, 'America/New_York')` groups events by New York calendar day.",
    "vs": "`timestamp` without time zone stores a wall clock reading with no zone, and a zone in its input is ignored.",
    "test": "When daily numbers disagree with a customer's dashboard, ask which zone defines their day first.",
    "see": [
      "group-by",
      "explain"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:timestamptz"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "explain",
    "term": "EXPLAIN",
    "full": "SQL command",
    "topic": "sql",
    "match": [
      "EXPLAIN",
      "EXPLAIN ANALYZE"
    ],
    "short": "The PostgreSQL command that shows the plan the database chose for a query.",
    "more": "Each plan line shows estimated startup cost, total cost, rows, and width; cost is in arbitrary units. `EXPLAIN ANALYZE` runs the query and adds actual time, rows, and loops. Compare estimated rows with actual rows: a large gap often points to stale statistics.",
    "ex": "`Seq Scan on events (cost=0.00..445.00 rows=10000 width=244)` means every row of `events` is read.",
    "vs": "Plain `EXPLAIN` does not run the statement. `EXPLAIN ANALYZE` does, including inserts, updates, and deletes.",
    "test": "Wrap `EXPLAIN ANALYZE` of a write in `BEGIN` and `ROLLBACK`, and read the estimated against actual rows first.",
    "see": [
      "transaction",
      "timestamptz",
      "cte",
      "sequential-scan",
      "db-index",
      "database-insights"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "support",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:explain",
      "aws-support-prep:sql-explain"
    ],
    "also": [
      {
        "from": "aws-support-prep:sql-explain",
        "term": "EXPLAIN",
        "short": "The SQL command that shows the plan a database will use for a query: which tables it scans, which indexes it uses and in what order.",
        "more": "Put it in front of the query: `EXPLAIN SELECT ...`. In PostgreSQL, `EXPLAIN ANALYZE` actually runs the query and adds real row counts and times, so take care with statements that change data.",
        "ex": "`EXPLAIN SELECT * FROM orders WHERE customer_id = 42;` on PostgreSQL shows `Seq Scan on orders` when there is no usable index. After an index on `customer_id` is added, the plan usually shows `Index Scan` or `Bitmap Index Scan` on that index if few rows match. On a tiny table, or when many rows match, PostgreSQL may still choose `Seq Scan`, because it picks the plan with the lowest estimated cost.",
        "test": "First step for one slow query: read its plan with `EXPLAIN`. A sequential scan of a large table for a filter that returns few rows points to a missing index."
      }
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "data-migration-validation",
    "term": "Migration validation",
    "full": "",
    "topic": "sql",
    "match": [
      "migration validation",
      "validating a migration"
    ],
    "short": "Checks that prove the data in the new system matches the old system after a move.",
    "more": "Compare row counts, then per-column null counts with `COUNT(col)`, then sums or hashes of the values. For a hash, order the rows and keep NULLs visible, for example `md5(string_agg(concat_ws('|', id, email), ',' ORDER BY id))`. Aggregate input order is otherwise unspecified, and with `id::text || email` a row with a NULL email drops out, because `||` returns NULL and string_agg skips NULL values. Run the same checks on both sides and keep the results.",
    "ex": "Source and target both have 120000 rows, but `COUNT(email)` is 118500 against 96200, so the email column mapping failed.",
    "vs": "A row count check alone passes even when a column was mapped to NULL.",
    "test": "List the layers in order: row counts, null counts, sums of numeric columns, then hashes of ordered rows.",
    "see": [
      "count-star",
      "sql-null",
      "transaction"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:data-migration-validation"
    ]
  },
  {
    "id": "bom",
    "term": "BOM",
    "full": "Byte order mark",
    "topic": "sql",
    "match": [
      "BOM",
      "byte order mark"
    ],
    "short": "Three bytes at the start of some UTF-8 text files that mark the encoding.",
    "more": "With Python's plain `utf-8` codec, a leading BOM becomes the character `U+FEFF` and sticks to the first header name. The `utf-8-sig` codec skips it when it is at the start. Decoding errors raise `UnicodeDecodeError` by default.",
    "ex": "`csv.DictReader` shows `['\\ufeffid', 'name']`, so `row['id']` raises `KeyError` until you open the file with `encoding='utf-8-sig'`.",
    "vs": "A wrong delimiter puts the whole line in one field. A BOM only changes the first header name.",
    "test": "When a customer file fails on the first column only, print the header names with `repr()` and look for `\\ufeff`.",
    "see": [
      "exit-status",
      "data-migration-validation",
      "sql-null"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:bom"
    ]
  },
  {
    "id": "sql-partition-by",
    "term": "PARTITION BY",
    "full": "",
    "topic": "sql",
    "match": [
      "PARTITION BY"
    ],
    "short": "The OVER clause part that splits rows into independent groups for a window function.",
    "more": "Each partition is processed separately: numbering restarts, LAG does not cross the boundary, and frames never extend past it. Without PARTITION BY the whole result is one partition.",
    "ex": "`ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)` numbers employees 1, 2, 3 inside each department.",
    "vs": "GROUP BY also groups rows but returns one row per group. PARTITION BY keeps every row.",
    "test": "Top N per group is ROW_NUMBER or RANK with PARTITION BY the group, then a filter on the number in an outer query.",
    "see": [
      "window-function",
      "row-number",
      "sql-lag-lead"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-partition-by"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-window-frame",
    "term": "Window frame",
    "full": "",
    "topic": "sql",
    "match": [
      "window frame",
      "frame clause",
      "default frame"
    ],
    "short": "The subset of the partition that an aggregate window function, FIRST_VALUE, LAST_VALUE or NTH_VALUE reads for the current row.",
    "more": "With ORDER BY and no frame clause, the default is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW: from the partition start through the current row's last peer. Without ORDER BY, the frame is the whole partition. Ranking functions such as ROW_NUMBER and RANK ignore the frame.",
    "ex": "`AVG(v) OVER (ORDER BY d ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` is a 3-row moving average.",
    "vs": "The partition is the whole group; the frame is the slice of the group used for the current row.",
    "test": "Know the default frame. It explains running totals on ties and the LAST_VALUE surprise.",
    "see": [
      "sql-rows-frame",
      "sql-range-frame",
      "sql-last-value"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-window-frame"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-rows-frame",
    "term": "ROWS frame",
    "full": "",
    "topic": "sql",
    "match": [
      "ROWS BETWEEN",
      "ROWS mode",
      "ROWS frame"
    ],
    "short": "A frame whose bounds count physical rows before and after the current row.",
    "more": "In ROWS mode, CURRENT ROW means exactly the current row, so ties are not pulled in. Near the start of a partition the frame simply holds fewer rows. Use it for moving averages and strict running totals.",
    "ex": "`SUM(amt) OVER (ORDER BY day, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` adds one row at a time even when days repeat.",
    "vs": "RANGE mode includes all peers of the current row; ROWS mode does not.",
    "test": "A 3-row moving average on day 2 averages only 2 rows; it does not return NULL.",
    "see": [
      "sql-window-frame",
      "sql-range-frame"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-rows-frame"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-range-frame",
    "term": "RANGE frame",
    "full": "",
    "topic": "sql",
    "match": [
      "RANGE BETWEEN",
      "RANGE mode",
      "RANGE frame",
      "peer rows",
      "peer group"
    ],
    "short": "A frame whose bounds are based on ORDER BY values, so rows with equal values are treated together.",
    "more": "The default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which ends at the current row's last peer. Peer rows are rows the window ORDER BY sorts as equal; with no ORDER BY, all rows are peers. A RANGE frame with an offset needs exactly one ORDER BY column.",
    "ex": "Days 1, 2, 2, 3 with amounts 10, 20, 5, 40: `SUM(amt) OVER (ORDER BY day)` shows 35 on both day-2 rows.",
    "vs": "ROWS counts rows; GROUPS counts peer groups; RANGE uses value distance.",
    "test": "Explain why two tied rows get the same running total with the default frame.",
    "see": [
      "sql-window-frame",
      "sql-rows-frame",
      "sql-rank"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-range-frame"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-rank",
    "term": "RANK",
    "full": "",
    "topic": "sql",
    "match": [
      "RANK()",
      "RANK function"
    ],
    "short": "Rank with gaps: tied rows share a rank, and the next rank skips ahead.",
    "more": "RANK returns the row_number of the first row in the current row's peer group. Scores 90, 90, 85 get ranks 1, 1, 3.",
    "ex": "`RANK() OVER (ORDER BY pts DESC)` on 90, 90, 85, 80 gives 1, 1, 3, 4.",
    "vs": "DENSE_RANK on the same data gives 1, 1, 2, 3.",
    "test": "Top 3 with RANK can return more than 3 rows when there are ties.",
    "see": [
      "row-number",
      "dense-rank",
      "sql-range-frame"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-rank"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "dense-rank",
    "term": "DENSE_RANK",
    "full": "",
    "topic": "sql",
    "match": [
      "DENSE_RANK",
      "dense_rank"
    ],
    "short": "Rank without gaps: it counts peer groups.",
    "more": "Tied rows share a rank and the next distinct value gets the next integer. It fits questions like the second-highest distinct salary.",
    "ex": "`DENSE_RANK() OVER (ORDER BY pts DESC)` on 90, 90, 85, 80 gives 1, 1, 2, 3.",
    "vs": "RANK leaves gaps after ties; ROW_NUMBER never repeats.",
    "test": "For the Nth highest distinct value, filter `DENSE_RANK() = N`.",
    "see": [
      "sql-rank",
      "row-number"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dense-rank"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-ntile",
    "term": "NTILE",
    "full": "",
    "topic": "sql",
    "match": [
      "NTILE"
    ],
    "short": "Splits the ordered partition into N buckets as equally as possible and returns the bucket number.",
    "more": "Bucket numbers run from 1 to N in ORDER BY order. When rows do not divide evenly, the larger buckets come first.",
    "ex": "`NTILE(4) OVER (ORDER BY revenue DESC)` puts customers into revenue quartiles 1 to 4.",
    "vs": "PERCENT_RANK returns a relative rank from 0 to 1 instead of a bucket number.",
    "test": "Ten rows into NTILE(4) gives bucket sizes 3, 3, 2, 2.",
    "see": [
      "row-number",
      "window-function"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-ntile"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "sql-lag-lead",
    "term": "LAG and LEAD",
    "full": "",
    "topic": "sql",
    "match": [
      "LAG and LEAD",
      "LAG(",
      "LEAD(",
      "LAG function",
      "LEAD function",
      "LEAD"
    ],
    "short": "Return a value from a row before (LAG) or after (LEAD) the current row in the partition.",
    "more": "The offset defaults to 1 and the default value to NULL, so the first row's LAG is NULL unless you pass a default. They are the base of period-over-period change and sessionization.",
    "ex": "`ts - LAG(ts) OVER (PARTITION BY user_id ORDER BY ts)` is the gap since the previous event.",
    "vs": "FIRST_VALUE and LAST_VALUE read the edges of the frame, not a fixed offset.",
    "test": "Handle the NULL on the first row, for example `gap IS NULL OR gap > 30` to start a session.",
    "see": [
      "sql-partition-by",
      "gaps-and-islands",
      "window-function",
      "row-number"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "solutions",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-lag-lead",
      "analyst-prep:lag",
      "solutions-prep:lag"
    ],
    "also": [
      {
        "from": "analyst-prep:lag",
        "term": "LAG",
        "short": "Returns a value from an earlier row in the window, by default the row just before.",
        "ex": "`revenue - LAG(revenue) OVER (ORDER BY month)` is the change from last month.",
        "vs": "LEAD looks at a later row.",
        "test": "The first row has no earlier row, so LAG returns NULL. Do not report that as 0% change."
      },
      {
        "from": "solutions-prep:lag",
        "term": "LAG",
        "short": "A window function that returns a value from an earlier row in the same partition.",
        "more": "`lag(value, offset, default)` looks `offset` rows back, 1 by default. When no such row exists it returns `default`, which is NULL if you omit it. `LEAD` looks forward instead.",
        "ex": "`amount - LAG(amount) OVER (PARTITION BY customer_id ORDER BY month)` gives each month's change; the first month is NULL.",
        "test": "Mention the NULL on the first row of each partition, and pass a default such as 0 if the report needs one."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "sql-last-value",
    "term": "FIRST_VALUE and LAST_VALUE",
    "full": "",
    "topic": "sql",
    "match": [
      "LAST_VALUE",
      "FIRST_VALUE"
    ],
    "short": "Return a value from the first or last row of the window frame.",
    "more": "They use the frame, not the whole partition. With ORDER BY and the default frame, the frame ends at the current row's last peer, so LAST_VALUE usually returns the current row's value. Engines differ: Snowflake reads the whole partition when you write no frame, and Amazon Redshift makes you write a ROWS frame whenever LAST_VALUE has ORDER BY.",
    "ex": "`LAST_VALUE(p) OVER (PARTITION BY sku ORDER BY d ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)` gives the latest price on every row.",
    "vs": "`FIRST_VALUE(p) OVER (PARTITION BY sku ORDER BY d DESC)` gets the same latest price with the default frame.",
    "test": "Spot the bug: in PostgreSQL or SQLite, LAST_VALUE with only ORDER BY returns the current row's value (or its last peer's), not the partition's last value.",
    "see": [
      "sql-window-frame",
      "sql-rows-frame",
      "sql-lag-lead"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-last-value"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-qualify",
    "term": "QUALIFY",
    "full": "",
    "topic": "sql",
    "match": [
      "QUALIFY"
    ],
    "short": "A clause that filters rows on window function results, the way HAVING filters aggregates.",
    "more": "Supported in Snowflake, BigQuery, Databricks SQL (Databricks Runtime 10.4 LTS and above), open-source Apache Spark SQL from version 4.2.0, Amazon Redshift and DuckDB. Not in PostgreSQL (still missing in version 19, as of December 2026), SQLite, or Spark 4.1 and older. AWS Glue 5.x runs Spark 3.5 and Glue 6.x runs Spark 4.1, so plan on a subquery there unless you have tested QUALIFY on that Glue version. A window function must appear in the SELECT list or in the QUALIFY predicate. In Redshift, give the table an alias when QUALIFY comes right after FROM, as in `FROM raw r QUALIFY ...`. Snowflake evaluates it after the window step and before DISTINCT, ORDER BY and LIMIT.",
    "ex": "`SELECT * FROM raw r QUALIFY ROW_NUMBER() OVER (PARTITION BY id ORDER BY loaded DESC) = 1`",
    "vs": "HAVING filters groups after GROUP BY, before window functions run.",
    "test": "Without QUALIFY, compute the window value in a subquery or CTE and filter in the outer query.",
    "see": [
      "row-number",
      "sql-logical-order",
      "having"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-qualify"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-logical-order",
    "term": "Logical query processing order",
    "full": "",
    "topic": "sql",
    "match": [
      "logical order",
      "order of evaluation",
      "logical query processing"
    ],
    "short": "The order in which SELECT clauses take effect, which differs from the order you write them.",
    "more": "FROM and joins, WHERE, GROUP BY and aggregates, HAVING, window functions, SELECT output, DISTINCT, set operations, ORDER BY, LIMIT. A clause can only use what earlier steps produced.",
    "ex": "A SELECT alias such as `total` cannot be used in WHERE in PostgreSQL, but can be used in ORDER BY.",
    "vs": "Physical execution order is up to the optimizer; logical order defines the result.",
    "test": "Use it to explain why aggregates are not allowed in WHERE and window functions are not allowed in WHERE or HAVING.",
    "see": [
      "having",
      "window-function",
      "sql-qualify"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-logical-order"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-anti-join",
    "term": "Anti-join",
    "full": "",
    "topic": "sql",
    "match": [
      "anti-join",
      "anti join",
      "NOT EXISTS",
      "NOT IN"
    ],
    "short": "Returns left rows that have no match on the right.",
    "more": "Write it with NOT EXISTS, or with LEFT JOIN plus `WHERE right_key IS NULL`. NOT IN is not safe on nullable columns: if the list holds a NULL and no match, the result is NULL, so no rows pass. NOT EXISTS is not affected by NULLs in the subquery.",
    "ex": "`SELECT c.* FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`",
    "vs": "A semi-join returns left rows that do have a match.",
    "test": "Name the NOT IN NULL trap and pick NOT EXISTS.",
    "see": [
      "sql-semi-join",
      "three-valued-logic",
      "left-join"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-anti-join"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-semi-join",
    "term": "Semi-join",
    "full": "",
    "topic": "sql",
    "match": [
      "semi-join",
      "semi join"
    ],
    "short": "Returns each left row at most once if at least one right row matches.",
    "more": "EXISTS or IN express it. Unlike an inner join, extra matches on the right do not duplicate the left row, and EXISTS can stop after the first match.",
    "ex": "`SELECT col1 FROM tab1 WHERE EXISTS (SELECT 1 FROM tab2 WHERE col2 = tab1.col2)`",
    "vs": "An inner join returns one row per matching pair, which can repeat left rows.",
    "test": "Use EXISTS instead of JOIN plus DISTINCT when you only need to know a match exists.",
    "see": [
      "sql-anti-join",
      "join-fan-out"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-semi-join"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "join-fan-out",
    "term": "Join fan-out",
    "full": "",
    "topic": "sql",
    "match": [
      "fan-out",
      "fan out",
      "fanout"
    ],
    "short": "Row duplication when a row joins to several rows on the many side, which inflates sums of the one side.",
    "more": "A join returns one row per matching pair. Summing an order-level amount after joining to order items counts it once per item. Aggregate the many side first, or join at the right grain.",
    "ex": "An order of 100 with 3 items adds 300 to revenue after the join.",
    "vs": "SUM(DISTINCT) is not a fix: it also merges different orders with equal amounts.",
    "test": "State the grain of each table before joining, and check row counts before and after.",
    "see": [
      "left-join",
      "sql-semi-join",
      "conditional-aggregation"
    ],
    "topics": [
      "sql",
      "databases",
      "design"
    ],
    "roles": [
      "data-ai",
      "support",
      "bi-ae",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "bi-ae": "more",
      "solutions": "less",
      "data-ai": "more"
    },
    "from": [
      "data-ai-prep:join-fan-out"
    ]
  },
  {
    "id": "three-valued-logic",
    "term": "Three-valued logic",
    "full": "",
    "topic": "sql",
    "match": [
      "three-valued logic",
      "UNKNOWN"
    ],
    "short": "SQL conditions can be true, false or unknown (NULL), and WHERE keeps only true.",
    "more": "A comparison with NULL, such as `7 = NULL`, is NULL. TRUE OR NULL is TRUE and FALSE AND NULL is FALSE; TRUE AND NULL is NULL. Use IS NULL, or IS DISTINCT FROM for null-safe comparison.",
    "ex": "`WHERE status <> 'closed'` drops rows where status is NULL.",
    "vs": "Set operations, DISTINCT and GROUP BY treat NULLs as equal to each other, unlike `=`.",
    "test": "Never write `= NULL`; it is never true.",
    "see": [
      "sql-anti-join",
      "sql-coalesce",
      "count-star"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:three-valued-logic"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-coalesce",
    "term": "COALESCE",
    "full": "",
    "topic": "sql",
    "match": [
      "COALESCE"
    ],
    "short": "Returns the first non-null argument, or NULL if all are NULL.",
    "more": "Arguments to the right of the first non-null one are not evaluated. NULLIF is the reverse: it returns NULL when two values are equal.",
    "ex": "`COALESCE(SUM(p.amt), 0)` shows 0 for a user with no payments after a LEFT JOIN.",
    "vs": "IS DISTINCT FROM compares values null-safely; COALESCE replaces NULLs.",
    "test": "Replacing NULL with 0 changes averages and counts, so decide whether NULL means zero.",
    "see": [
      "count-star",
      "three-valued-logic"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-coalesce"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "sql-null-ordering",
    "term": "NULL sort order",
    "full": "",
    "topic": "sql",
    "match": [
      "NULLS FIRST",
      "NULLS LAST",
      "null ordering"
    ],
    "short": "Where NULLs land in ORDER BY, which differs by engine unless you write NULLS FIRST or NULLS LAST.",
    "more": "PostgreSQL treats NULL as larger than any value: NULLS LAST for ASC and NULLS FIRST for DESC. BigQuery defaults to NULLS FIRST for ASC and NULLS LAST for DESC. Databricks SQL works the same way: NULLs first for ASC and last for DESC.",
    "ex": "In PostgreSQL, `ORDER BY rev DESC LIMIT 2` can return a NULL-revenue account first.",
    "vs": "",
    "test": "Write the null order explicitly in every top-N query.",
    "see": [
      "three-valued-logic",
      "row-number"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-null-ordering"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "conditional-aggregation",
    "term": "Conditional aggregation",
    "full": "",
    "topic": "sql",
    "match": [
      "conditional aggregation",
      "FILTER (WHERE",
      "FILTER clause"
    ],
    "short": "Computing several filtered aggregates in one pass with CASE inside the aggregate or a FILTER clause.",
    "more": "`SUM(CASE WHEN cond THEN 1 ELSE 0 END)` counts matches. FILTER (WHERE cond) passes only matching rows to the aggregate; PostgreSQL and SQLite support it. It turns rows into columns, such as a pivot by status or a retention table by month.",
    "ex": "`COUNT(*) FILTER (WHERE status = 'open') AS open_tickets`",
    "vs": "WHERE filters rows for every aggregate in the query; FILTER applies to one aggregate.",
    "test": "Avoid `COUNT(CASE ... ELSE 0 END)`; it counts every row.",
    "see": [
      "count-star",
      "having",
      "join-fan-out"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:conditional-aggregation"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "gaps-and-islands",
    "term": "Gaps and islands",
    "full": "",
    "topic": "sql",
    "match": [
      "gaps and islands",
      "gaps-and-islands",
      "sessionization"
    ],
    "short": "A pattern for grouping consecutive rows into runs (islands) separated by gaps.",
    "more": "For consecutive integers or dates, `value - ROW_NUMBER()` is constant inside a run, so GROUP BY that difference. For time-based sessions, flag rows where LAG shows a gap over a threshold, then take a running SUM of the flags as the session id.",
    "ex": "Days 1, 2, 3, 5, 6, 9 give differences 0, 0, 0, 1, 1, 3: three islands.",
    "vs": "",
    "test": "Compute the window in a subquery first, because GROUP BY runs before window functions.",
    "see": [
      "row-number",
      "sql-lag-lead",
      "sql-rows-frame"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:gaps-and-islands"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "sql-recursive-cte",
    "term": "Recursive CTE",
    "full": "Recursive common table expression",
    "topic": "sql",
    "match": [
      "recursive CTE",
      "WITH RECURSIVE",
      "common table expression"
    ],
    "short": "A WITH query that refers to its own output, used for hierarchies, graphs and series.",
    "more": "It is a non-recursive term, then UNION or UNION ALL, then a recursive term. The engine repeats the recursive term on the last step's rows until it returns none. In PostgreSQL and SQLite, UNION discards rows that repeat earlier results, which can stop a cycle. BigQuery and Amazon Redshift allow only UNION ALL here, and Snowflake's docs say to use UNION ALL, so on those engines a depth limit or a path check in the recursive term stops a cycle.",
    "ex": "`WITH RECURSIVE t(n) AS (VALUES (1) UNION ALL SELECT n+1 FROM t WHERE n < 100) SELECT sum(n) FROM t`",
    "vs": "A plain CTE is a named subquery. PostgreSQL inlines a side-effect-free, non-recursive CTE that is referenced once.",
    "test": "Make sure the recursive part eventually returns no rows, or the query loops.",
    "see": [
      "union-all",
      "sql-logical-order"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:sql-recursive-cte"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "full-outer-join",
    "term": "Full outer join",
    "full": "",
    "topic": "sql",
    "match": [
      "full outer join",
      "full join",
      "FULL OUTER JOIN",
      "FULL JOIN"
    ],
    "short": "A join that keeps every row from both tables and fills the missing side with nulls.",
    "more": "It is the natural start for comparing two systems. Three lists come out of it: only left, only right, and in both.",
    "ex": "Filter on `a.id IS NULL OR b.id IS NULL` to see the rows that one system lacks.",
    "vs": "A left join keeps the matched rows and the left table's unmatched rows. It drops the right table's unmatched rows.",
    "test": "Total each side to one row per ID first. Otherwise the comparison itself repeats rows.",
    "see": [
      "left-join",
      "sql-anti-join",
      "reconciliation"
    ],
    "topics": [
      "sql",
      "reconcile"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-full-outer-join"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "composite-key",
    "term": "Composite key",
    "full": "",
    "topic": "sql",
    "match": [
      "composite key",
      "composite keys"
    ],
    "short": "A key made of two or more columns together.",
    "more": "Each column may repeat. The combination may not.",
    "ex": "In a table of fees: `session_id` and `fee_type`.",
    "vs": "A surrogate key is one made-up column that stands in for them.",
    "test": "Prove it with `GROUP BY` on both columns and `HAVING COUNT(*) > 1`.",
    "see": [
      "surrogate-key",
      "fact-grain"
    ],
    "topics": [
      "sql",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-composite-key"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "temp-table",
    "term": "Temporary table",
    "full": "",
    "topic": "sql",
    "match": [
      "temporary table",
      "temporary tables",
      "temp table",
      "temp tables"
    ],
    "short": "A table that lasts until your session ends.",
    "more": "Useful when several queries need the same heavy step.",
    "ex": "`CREATE TEMP TABLE session_fees AS SELECT ...`, then read it four times.",
    "vs": "A CTE lives inside one query. A dbt table stays for everyone.",
    "test": "Amazon's interview prep page for BI engineers names temp tables.",
    "see": [
      "cte"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-temp-table"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "database-view",
    "term": "Database view",
    "topic": "sql",
    "match": [
      "database view",
      "database views",
      "SQL view",
      "SQL views",
      "CREATE VIEW"
    ],
    "short": "A saved query with a name that you read like a table, while the rows stay in the tables below it.",
    "more": "A normal view stores the query and not the rows, so the database runs the query again each time somebody reads the view. A materialized view also stores the result, so reading is often much faster. In PostgreSQL that result is from the moment when the view was created or last refreshed (`REFRESH MATERIALIZED VIEW`), while Snowflake always shows current rows, and BigQuery does by default. A materialized view fits a slow query that is read often and whose result rarely changes. A view can also show people some rows or columns without giving them access to the tables.",
    "ex": "`CREATE VIEW open_orders AS SELECT id, amount FROM orders WHERE status = 'open';` saves the query under the name `open_orders`. When a new open order arrives, `SELECT * FROM open_orders;` shows it at once, with no refresh.",
    "vs": "A materialized view stores the rows of the result, and a normal view stores only the query, so it always shows the current rows. A CTE (common table expression) has a name too, but lives only inside one query. MySQL has materialized views only in its cloud service HeatWave (since 9.5), and SQL Server calls its version an indexed view.",
    "test": "A normal view doesn't make a slow query faster, because the query still runs each time.",
    "see": [
      "cte",
      "dbt-materialization",
      "subquery"
    ],
    "topics": [
      "sql",
      "databases"
    ],
    "roles": [
      "solutions",
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:database-view"
    ],
    "imp": {
      "solutions": "less",
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "subquery",
    "term": "Subquery",
    "topic": "sql",
    "match": [
      "subquery",
      "subqueries",
      "inner query"
    ],
    "short": "A query in parentheses inside another query, which uses the result as one value, a list or a table.",
    "more": "A plain subquery needs nothing from the outer query, so the database can run it once and reuse the result. A correlated subquery uses a column of the outer row, so by its logic it runs again for each outer row. The database can sometimes turn it into a join. A join fits when you need columns from both tables, and `EXISTS` when you only ask if a matching row is there. A CTE (common table expression) fits when a step is long or is needed twice.",
    "ex": "`SELECT name FROM staff WHERE salary > (SELECT AVG(salary) FROM staff);` lists everybody who earns more than the average. With `FROM staff s` outside and `WHERE dept = s.dept` inside, the subquery is correlated, and the query compares each person with the average of their own department.",
    "vs": "A CTE is a subquery with a name, written before the main query with `WITH`, so several parts can read it. A join repeats an outer row when several rows match, while `IN` and `EXISTS` only keep the row or drop it.",
    "test": "`NOT IN` returns no rows when the list holds a `NULL`, and `NOT EXISTS` still works.",
    "see": [
      "cte",
      "sql-exists",
      "sql-anti-join",
      "database-view"
    ],
    "topics": [
      "sql"
    ],
    "roles": [
      "solutions",
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:subquery"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "less"
    }
  }
]);
