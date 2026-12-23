// Quiz questions, primary topic Data modeling. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "mod-01",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A team starts a sales star schema. In the first workshop they list dimensions (customer, product, store) and facts (quantity, discount, order total) before anyone agrees what one fact row means. Later, order total repeats on every order line. Which design step did they skip, and why does it come before dimensions and facts?",
    "o": [
      "Identify the facts first, because the facts decide which dimensions the table needs.",
      "Declare the grain, because every dimension and fact has to fit what one row means.",
      "Conform the dimensions first, because conformed dimensions fix the grain of each fact table.",
      "Assign surrogate keys first, because the key columns define what a row is."
    ],
    "a": [
      1
    ],
    "e": "Declaring the grain comes before choosing dimensions and facts. The grain says exactly what one fact table row represents, and the dimensions and facts that follow must match it. Order total is an order-level number, so it does not fit an order-line grain and repeats. Kimball recommends starting from the atomic grain, the lowest level the process captures, and never mixing grains in one fact table.",
    "w": [
      "Facts come last in the four steps; a fact can only be judged once the grain says what a row is.",
      "",
      "Conformed dimensions share column names and values across fact tables; they do not say what one row of a given fact table means.",
      "Keys are a physical detail chosen after the design decisions; a key does not tell you whether order total belongs on a line row."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
    "from": [
      "data-ai-prep:mod-01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "mod-02",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An order line fact table stores the order-level freight charge on every line. For order 1001, `SUM(freight)` returns 30.00, but the real freight was 15.00. Which fix does the Kimball allocated facts technique recommend?",
    "x": "order_no  line_no  product  qty  line_amount  freight\n1001      1        A        2    40.00        15.00\n1001      2        B        1    60.00        15.00",
    "o": [
      "Keep freight on every line and tell analysts to use `MAX(freight)` per order.",
      "Move freight into a product dimension attribute so it no longer repeats.",
      "Allocate freight down to the lines with a business-agreed rule, for example by line amount: 6.00 and 9.00.",
      "Build a header fact table and join it to the line fact table on `order_no` in every query."
    ],
    "a": [
      2
    ],
    "e": "Freight is a header-grain fact stored on line-grain rows, so it repeats once per line and sums overstate it. Kimball recommends allocating header-level facts down to the line level with rules the business provides, so the allocated amounts can be sliced and rolled up by every dimension, including product. A separate header-level fact table is often unnecessary unless it gives a query performance benefit.",
    "w": [
      "The table still mixes grains, every query must remember the workaround, and freight still cannot be rolled up by product.",
      "Freight is a measurement of the order, not a description of a product, and the same product appears on many orders with different freight.",
      "",
      "Joining a header row to many line rows repeats the header value once per line, which recreates the same double count."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/allocated-fact/",
    "from": [
      "data-ai-prep:mod-02"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "mod-03",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A bank keeps a daily account balance snapshot, one row per account per day. An analyst reports the November balance of account A as `SUM(balance)` over the month and gets 3,000. The statement shows 100. Which statement is correct?",
    "x": "snapshot_date  account  balance\n2026-11-01     A        100\n2026-11-02     A        100\n...            ...      ...\n2026-11-30     A        100",
    "o": [
      "Balance is semi-additive: add it across accounts, but not across dates.",
      "Balance is non-additive: a sum is wrong across accounts and dates alike.",
      "Balance is fully additive; the table has duplicate rows that must be removed.",
      "Convert the table to a transaction fact table so that balances can be summed over time."
    ],
    "a": [
      0
    ],
    "e": "Kimball classifies facts as additive (sum across every dimension), semi-additive (sum across some dimensions but not all), and non-additive (no meaningful sum). Balance amounts are the standard semi-additive example: they add across every dimension except time. Total balance of all accounts on 2026-11-30 is valid. Adding 30 daily balances for one account counts the same money 30 times. For a month, show the last day's balance instead.",
    "w": [
      "",
      "Summing every account's balance on one date gives a valid total, so balance is not fully non-additive.",
      "One row per account per day is the correct periodic snapshot grain; the sum across time is what breaks.",
      "A transaction table stores movements such as deposits; summing movements is valid, but summing balances is still wrong in any table."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
    "from": [
      "data-ai-prep:mod-03"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "mod-04",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A sales fact table stores `discount_pct` on each line. A regional dashboard shows `AVG(discount_pct)` as the discount rate, and finance says it is wrong because a 5 dollar line counts as much as a 5,000 dollar line. Which change follows the Microsoft Fabric fact table guidance?",
    "o": [
      "Show `SUM(discount_pct)` on the dashboard instead of the average.",
      "Move `discount_pct` from the fact table into the product dimension.",
      "Store `discount_pct` on an order header table instead of on lines.",
      "Store `discount_amount`, and divide its sum by the sum of sales."
    ],
    "a": [
      3
    ],
    "e": "Ratios and rates such as unit price and discount percentage are non-additive. The guidance is to store the values used to compute the ratio, for example a discount amount to divide by sales revenue, so the ratio is calculated after the parts are summed. If the rate means a share of the full price, divide by sales before the discount. Non-additive measures can still use count, min, max, or average, and some become additive in calculations, such as unit price times quantity giving revenue.",
    "w": [
      "Adding percentages from different lines produces a meaningless number.",
      "The discount is a measurement of each sale and differs from sale to sale, so it is not a product attribute.",
      "A percentage stored at any grain is still a ratio, and averaging it across orders has the same weighting problem.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables",
    "from": [
      "data-ai-prep:mod-04"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "mod-05",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An insurance claims process has fixed milestones: submitted, reviewed, approved, paid. Operations wants the average days between each milestone and a count of claims currently waiting at review. Which fact table type fits best?",
    "o": [
      "A transaction fact table with one row per status event.",
      "An accumulating snapshot: one row per claim, a date per milestone.",
      "A daily periodic snapshot with one row per day summarizing claim activity.",
      "A factless fact table with one row per claim and status."
    ],
    "a": [
      1
    ],
    "e": "Accumulating snapshots model processes with a defined start, standard intermediate steps, and a defined end, such as order fulfillment or claims processing. The row is inserted when the process starts and updated as it moves through each step. There is one date foreign key per critical milestone, plus numeric lag measures and milestone completion counters, so durations and work in progress come from one row per claim.",
    "w": [
      "Each lag would need status rows paired up by claim, because the milestones live on separate rows instead of one.",
      "",
      "A periodic snapshot summarizes a period, so it shows levels over time, not each claim's milestone dates.",
      "A factless table has no numeric measures, but the request needs lag durations."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/accumulating-snapshot-fact-table/",
    "from": [
      "data-ai-prep:mod-05"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-06",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "The promotions team asks which products were on promotion in a store last week but did not sell. The sales fact table has rows only where a sale happened. What do you add?",
    "o": [
      "A factless coverage table: one row per product, store, promotion and day.",
      "Zero-quantity rows in the sales fact table for every product, store, and day.",
      "A promotion flag on the product dimension, updated every day.",
      "A LEFT JOIN from the sales fact table to the promotion dimension."
    ],
    "a": [
      0
    ],
    "e": "A factless fact table records dimensional entities coming together at a moment in time with no numeric measure, such as a student attending a class. Kimball describes a coverage table that holds all the events that might happen. Here it gets one row for each product on promotion in a store that day, sold or not. Subtracting the actual activity from the coverage table answers what did not happen. Counting rows gives the measurement.",
    "w": [
      "",
      "This fills a sparse transaction table with non-events and mixes them with real sales.",
      "A product row is not per store or per day, so it cannot record where and when the product was on promotion.",
      "A promotion dimension describes promotions; nothing in it records which products in which stores on which days were covered."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/factless-fact-table/",
    "from": [
      "data-ai-prep:mod-06"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-07",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Customer data comes from a CRM and a billing system. Both use an integer `customer_id`, and the values overlap. The business also wants to keep the history of each customer's segment. Which two are reasons to give the customer dimension a surrogate key instead of using `customer_id`? (Select two.)",
    "o": [
      "It consolidates the two sources without clashing duplicate identifiers.",
      "It gives business users a meaningful key value to filter on.",
      "It lets a type 2 dimension store several versions of one customer, because the natural key will repeat.",
      "It forces the source systems to keep `customer_id` unique."
    ],
    "a": [
      0,
      2
    ],
    "e": "A surrogate key is a single-column identifier generated and stored in the dimension. Microsoft lists its benefits: consolidating multiple sources without clashing identifiers, replacing multi-column natural keys with one column, supporting SCD type 2 history, and keeping fact tables narrow. The guidance recommends a surrogate key even when a natural key looks acceptable, and says to avoid giving key values meaning, except for date and time keys.",
    "w": [
      "",
      "The guidance says to avoid giving meaning to surrogate key values; business users filter on attributes and the natural key.",
      "",
      "The surrogate key lives in the warehouse; it insulates the warehouse from source keys and changes nothing in the sources."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables",
    "from": [
      "data-ai-prep:mod-07"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-08",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "An order line fact table has six low-cardinality columns: `is_gift`, `is_rush`, `coupon_used`, `payment_type` (4 values), `channel` (3 values), and `order_status` (5 values). A modeler proposes six one-column dimensions. What does the Kimball junk dimension technique recommend?",
    "o": [
      "Keep all six as text columns in the fact table, next to the amounts.",
      "Snowflake them as six small tables off the customer dimension.",
      "Combine them into one junk dimension, with one key in the fact table.",
      "Drop them, because flags are rarely used in any kind of analysis."
    ],
    "a": [
      2
    ],
    "e": "Transaction processes produce many small flags and indicators. Kimball recommends one junk dimension that combines them instead of a dimension per flag; it is often called a transaction profile dimension. It does not need every possible combination, only the ones that occur in the source data. The fact table then carries one key in place of six.",
    "w": [
      "Text attributes used for filtering belong in a dimension; the fact table should hold keys and measures.",
      "These flags describe the order line, not the customer, and snowflaking adds joins for users.",
      "",
      "Users filter and group by these values, so dropping them removes analysis the business needs."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/junk-dimension/",
    "from": [
      "data-ai-prep:mod-08"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "mod-09",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A sales fact table has `order_date_key` and `ship_date_key`. Analysts need one report that filters by order month and groups by ship month at the same time. How should the date dimension be modeled in the warehouse?",
    "o": [
      "Build two physical date tables, and load both every night.",
      "Merge both keys into one `date_key` column in the fact table.",
      "Join `dim_date` once with `ON d.date_key = f.order_date_key OR d.date_key = f.ship_date_key`.",
      "Keep one physical date table, and give each role its own view of it."
    ],
    "a": [
      3
    ],
    "e": "A role-playing dimension is one physical dimension referenced several times by a fact table, once per role. Kimball says each foreign key must refer to a separate view of the dimension with unique attribute column names, so both roles can be used in one query without confusion. Distinct names such as `ship_month` keep report labels clear.",
    "w": [
      "A second physical copy must be loaded and kept in sync for no gain; one physical table with views gives the same result.",
      "One column cannot hold two different dates, so one role is lost.",
      "Each fact row can match two date rows, so amounts can double and the two roles blur together.",
      ""
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/role-playing-dimension/",
    "from": [
      "data-ai-prep:mod-09"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-10",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A product dimension is normalized into `product`, `subcategory`, and `category` tables. Users find it hard to navigate, and every query needs extra joins. The dimension has 40,000 rows; the sales fact has 2 billion. What does the Microsoft Fabric dimension guidance recommend?",
    "o": [
      "Flatten it into one product dimension with subcategory and category columns.",
      "Keep the snowflake, because normalized tables make analytic queries faster.",
      "Move subcategory and category names into the fact table.",
      "Keep the snowflake, because a hierarchy needs one table for each of its levels."
    ],
    "a": [
      0
    ],
    "e": "Dimension tables should almost always be denormalized, with hierarchies flattened into columns. Because dimensions are small compared with fact tables, the cost of redundant data is almost always outweighed by better query performance and usability. A snowflake is an exception for an extremely large dimension where storage cost wins, for keys to higher-grain facts, or for tracking history at a higher level.",
    "w": [
      "",
      "Normalizing adds joins, and the guidance says denormalized dimensions give better query performance and usability.",
      "Descriptive attributes used for grouping belong in dimensions, and copying them onto 2 billion rows wastes far more space.",
      "A hierarchy can be stored as columns of a single denormalized dimension, which is the most common approach."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables",
    "from": [
      "data-ai-prep:mod-10"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-11",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A salesperson moves from the West region to the East region on 2026-07-01. The sales VP wants two views from one dimension: past sales under the region in effect at the time of each sale, and all past sales rolled up under each rep's current region. Which slowly changing dimension type gives both?",
    "o": [
      "Type 1: overwrite the region in the rep's row.",
      "Type 3: one row, with a `previous_region` column.",
      "Type 6: type 2 rows, plus a current region column.",
      "Type 0: keep the region of the rep's first day."
    ],
    "a": [
      2
    ],
    "e": "Type 6 builds on type 2. Each version row keeps the historical region in effect when facts were recorded, and a type 1 current region column is overwritten on all rows that share the durable key. Facts can then be grouped by either the historical value or the current value. Type 2 alone gives only the historical view; type 1 alone gives only the current view.",
    "w": [
      "Type 1 destroys history, so West sales would appear under East.",
      "Type 3 keeps one prior value on the row and has no link from each fact to the value in effect when it happened.",
      "",
      "Type 0 never changes the attribute, so the current region view is lost."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-6/",
    "from": [
      "data-ai-prep:mod-11"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-12",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A sale for customer C9 dated 2026-02-20 arrives today, 2026-12-16. The fact load looks up `WHERE customer_id = 'C9' AND is_current = 'Y'`. The dimension is type 2 and `valid_to` is exclusive. Which surrogate key should the fact row get?",
    "x": "customer_sk  customer_id  segment   valid_from  valid_to    is_current\n101          C9           Retail    2025-01-01  2026-03-15  N\n245          C9           Business  2026-03-15  9999-12-31  Y",
    "o": [
      "245, because fact loads always use the current version.",
      "101, found with `valid_from <= '2026-02-20' AND '2026-02-20' < valid_to`.",
      "Neither; store `C9` in the fact and join on `customer_id` at query time.",
      "A new version row for C9 starting 2026-02-20."
    ],
    "a": [
      1
    ],
    "e": "This is a late-arriving fact. Kimball says to search the dimensions for the keys that were in effect when the event occurred, not the current keys. Each type 2 version has its own surrogate key. A lookup on the event date against the effective and end dates returns 101, so the sale stays in the Retail segment.",
    "w": [
      "The current flag works for facts that arrive on time; for an old event it attaches the sale to the Business segment it did not belong to.",
      "",
      "The natural key matches both versions, so the sale would be counted twice and the version in effect is lost.",
      "The dimension history is already correct; the fact is late, not the dimension."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/late-arriving-fact/",
    "from": [
      "data-ai-prep:mod-12"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "mod-13",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "Bank accounts and customers are many-to-many through `bridge_account_customer`, built on type 2 account and customer dimensions. A customer was removed from joint account 77 in 2025, but a report of 2026 activity by customer still credits that customer with account 77. What is the bridge design missing?",
    "o": [
      "A surrogate key on the bridge table, so that each link is unique.",
      "Columns `customer_1` and `customer_2` on the account dimension in place of the bridge.",
      "Type 1 overwrites on the bridge so ended links are deleted.",
      "Start and end dates on each bridge row, and queries for one point in time."
    ],
    "a": [
      3
    ],
    "e": "A multivalued dimension joins to the fact table through a bridge table with one row per member of the group. Kimball says a bridge for accounts and customers usually rests on type 2 dimensions and must carry effective and expiration date and time stamps to avoid incorrect links. The query must constrain the bridge to a specific moment to get a consistent snapshot.",
    "w": [
      "A row identifier does not say when a relationship was valid, so ended links still match.",
      "Fixed slots break when an account has three customers and still record no dates.",
      "Deleting ended links fixes 2026 reports but makes reports for earlier years lose real joint ownership.",
      ""
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/multivalued-dimension-bridge-table/",
    "from": [
      "data-ai-prep:mod-13"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "mod-14",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "q": "A dbt snapshot is configured as shown. An analyst queries `select * from customers_snapshot where dbt_valid_to = '9999-12-31'` to get current rows, and it returns 0 rows although the snapshot has data. Why, and what is a fix?",
    "x": "snapshots:\n  - name: customers_snapshot\n    relation: source('app', 'customers')\n    config:\n      unique_key: id\n      strategy: timestamp\n      updated_at: updated_at",
    "o": [
      "Current rows have NULL in `dbt_valid_to`; filter on `dbt_valid_to is null`.",
      "The timestamp strategy does not keep current rows; switch to the check strategy.",
      "`dbt_valid_to` stays null until `hard_deletes` is set to `invalidate`.",
      "Current rows are marked by a `dbt_is_current` column, not by `dbt_valid_to`."
    ],
    "a": [
      0
    ],
    "e": "dbt snapshots implement type 2 history. Each row gets `dbt_valid_from`, `dbt_valid_to`, `dbt_scd_id`, and `dbt_updated_at`. By default `dbt_valid_to` is NULL for current records. Since dbt v1.9 the `dbt_valid_to_current` config can set a value such as `9999-12-31` for current records, which makes date range filters simpler.",
    "w": [
      "",
      "Both strategies keep a current row per key; they differ only in how a change is detected.",
      "`dbt_valid_to` is set whenever a newer version replaces a row; `hard_deletes` only controls what happens to rows deleted in the source.",
      "dbt adds no `dbt_is_current` column; the extra `dbt_is_deleted` column appears only with `hard_deletes: new_record`."
    ],
    "s": "https://docs.getdbt.com/docs/build/snapshots",
    "from": [
      "data-ai-prep:mod-14"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "ae-mod-01",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which sentence states the grain of a fact table best?",
    "o": [
      "\"The primary key is `session_id`.\"",
      "\"One row per completed charging session.\"",
      "\"It holds sessions, fees and stations.\"",
      "\"It is loaded every hour.\""
    ],
    "a": [
      1
    ],
    "e": "State the grain in business words first, then name the key that proves it, and test that key. If the test fails, the grain is not what you said. When the grain is left unsaid, people join tables at different levels, and totals go wrong without an error.",
    "w": [
      "That names the key. It does not say what a session is, or whether failed starts count.",
      "",
      "Those are subjects. The size of one row is still open.",
      "That is the schedule."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
    "from": [
      "bi-ae:ae-mod-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-mod-02",
    "t": "modeling",
    "topics": [
      "modeling",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Station S1 has 3 sessions with 60 kWh in total, and 2 support tickets. You join the two fact tables on the station and sum the energy. What do you get?",
    "o": [
      "60 kWh",
      "180 kWh",
      "120 kWh",
      "30 kWh"
    ],
    "a": [
      2
    ],
    "e": "Every session pairs with every ticket: 3 x 2 = 6 rows, so energy counts twice and tickets three times. Total each fact by station first, then join the two totals through a shared station dimension. Kimball calls this drilling across.",
    "w": [
      "That would be right, but the join repeats rows.",
      "That would need 3 tickets for each session.",
      "",
      "A join never divides a total."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/",
    "from": [
      "bi-ae:ae-mod-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-mod-03",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "`dim_driver` keeps history, so driver D1 has two rows: Basic and Plus. You join fees to it on `driver_id` alone. What happens?",
    "o": [
      "D1's fees are counted twice",
      "D1's fees go to the current plan",
      "D1's fees go to the plan at the time",
      "D1's fees are dropped"
    ],
    "a": [
      0
    ],
    "e": "Each fee matches both versions. Join on the version that was valid on the day, or store the key of that version in the fact table when you load it. Then the join is a simple equals.",
    "w": [
      "",
      "That needs a filter on the current row.",
      "That needs the dates of each version in the join.",
      "They match, and more than once."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/",
    "from": [
      "bi-ae:ae-mod-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-mod-04",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which change should overwrite the old value, with no history kept (type 1)?",
    "o": [
      "A customer moves to another sales region, and past sales must stay in the old one",
      "The company redraws its regions, and people want old and new side by side",
      "A driver upgrades from Basic to Plus, and you report revenue by plan at the time",
      "A customer's name was misspelled, and someone corrects it"
    ],
    "a": [
      3
    ],
    "e": "The misspelled name was never right, so there is no history to keep. Ask one question for each column: when it changes, should old reports change too? If yes, overwrite. If no, add a row.",
    "w": [
      "That needs a new row for each version (type 2).",
      "That is the rare case for an extra column (type 3).",
      "That needs a new row for each version (type 2).",
      ""
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-1/",
    "from": [
      "bi-ae:ae-mod-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-mod-05",
    "t": "modeling",
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Your team keeps a star schema. When does it make sense to add one wide table on top of it?",
    "o": [
      "When station names and cities change often",
      "When one report needs speed and simple columns",
      "When you want fee lines and sessions in the same table",
      "Whenever the warehouse is fast enough"
    ],
    "a": [
      1
    ],
    "e": "A wide table is easy to read for one purpose. It copies the station's details onto every row, so renaming a station means rebuilding many rows. Our advice is to keep the star as the base. dbt's own guide goes further: without its Semantic Layer, it recommends wide marts in general. Know both views, and ask which one the team follows.",
    "w": [
      "The names are copied onto every row, so each change means rebuilding many rows.",
      "",
      "They have different grains, so one of them would repeat.",
      "Speed does not solve repeated descriptions or mixed grains."
    ],
    "s": "https://docs.getdbt.com/best-practices/how-we-structure/4-marts",
    "from": [
      "bi-ae:ae-mod-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
