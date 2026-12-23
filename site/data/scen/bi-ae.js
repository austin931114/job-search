// Scenarios of the BI and analytics engineer role, all types. Original practice: every company, table and number is made up.
// The SQL and Python answers were run on the rows shown. DAX, LookML, Tableau and BigQuery items were checked against the documentation.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "ae-q01",
    "type": "sql",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "sql",
      "modeling"
    ],
    "title": "Energy and fees by station",
    "scenario": "A company runs public car chargers. Return the total kWh and the total fees for each station. Columns: `station_id`, `kwh`, `fees`. Before you write, say what one row is in each table.",
    "exhibit": "sessions: one row per charge\nsession_id | driver_id | station_id | started_on | kwh\n101        | D1        | S1         | 2026-10-03 | 20\n102        | D2        | S1         | 2026-10-03 | 30\n103        | D1        | S2         | 2026-10-04 | 10\n104        | D3        | S2         | 2026-11-02 | 25\n105        | D2        | S1         | 2026-11-05 | 10\n106        | D1        | S3         | 2026-11-20 | 15\n\nfees: one row per fee line\nsession_id | fee_type | amount\n101        | energy   | 8\n101        | idle     | 2\n102        | energy   | 12\n103        | energy   | 4\n103        | session  | 1\n104        | energy   | 10\n105        | energy   | 4\n105        | idle     | 6\n106        | energy   | 6",
    "hint": "Session 101 has two fee lines. What happens to its 20 kWh when you join?",
    "checks": [
      {
        "label": "Totals the fees to one row per session first (`GROUP BY session_id`)",
        "re": "group\\s+by\\s+(\\w+\\.)?session_id"
      },
      {
        "label": "Sums the energy",
        "re": "sum\\s*\\(\\s*(\\w+\\.)?kwh\\s*\\)"
      },
      {
        "label": "Keeps charges that have no fee (`LEFT JOIN`)",
        "re": "left\\s+(outer\\s+)?join"
      },
      {
        "label": "Groups by station",
        "re": "group\\s+by\\s+(\\w+\\.)?station_id"
      },
      {
        "label": "Does not hide the problem with `SUM(DISTINCT ...)`",
        "not": "sum\\s*\\(\\s*distinct"
      }
    ],
    "model": "WITH session_fees AS (\n  SELECT session_id, SUM(amount) AS fees\n  FROM fees\n  GROUP BY session_id\n)\nSELECT s.station_id,\n       SUM(s.kwh)               AS kwh,\n       SUM(COALESCE(f.fees, 0)) AS fees\nFROM sessions s\nLEFT JOIN session_fees f ON f.session_id = s.session_id\nGROUP BY s.station_id\nORDER BY s.station_id;",
    "result": "station_id | kwh | fees\nS1 | 60 | 32\nS2 | 35 | 15\nS3 | 15 | 6",
    "e": "Join first, and every session with two fee lines counts its energy twice: 150 kWh in total, not 110. `SUM(DISTINCT kwh)` is no fix. It happens to look right for each station here, but over all stations it gives 100, because two different charges both used 10 kWh. Prove the result with the raw tables: 110 kWh and $53.",
    "rubric": [
      "Did you say what one row is in each table before you wrote?",
      "Did you compare both totals with the raw tables?",
      "What does your query show for a charge without a fee?"
    ],
    "src": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "bi-ae:ae-q01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-q02",
    "type": "sql",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "reconcile",
      "sql"
    ],
    "title": "Find where two systems disagree",
    "scenario": "The app says orders came to $440. The ledger says $285. Return every order where the two differ, also when an order is missing on one side. Columns: `order_id`, `app`, `ledger`, `gap` (app minus ledger).",
    "exhibit": "orders: one row per order (the app)\norder_id | amount\n1        | 120\n2        | 80\n3        | 200\n5        | 40\n\nledger: one row per entry (finance)\norder_id | amount\n1        | 120\n2        | 80\n2        | -15\n4        | 60\n5        | 40",
    "hint": "Bring each side to one row per order. Then keep the rows of both sides, matched or not.",
    "checks": [
      {
        "label": "Totals the ledger to one row per order",
        "re": "group\\s+by\\s+(\\w+\\.)?order_id"
      },
      {
        "label": "Keeps unmatched rows from both sides (`FULL JOIN`, or two queries with `UNION`)",
        "re": "full\\s+(outer\\s+)?join|union"
      },
      {
        "label": "Shows the order number when one side is missing (`COALESCE`, or a join with `USING (order_id)`)",
        "re": "coalesce\\s*\\(\\s*\\w+\\.order_id|using\\s*\\(\\s*order_id"
      },
      {
        "label": "Treats a missing amount as zero in the gap",
        "re": "coalesce\\s*\\(\\s*\\w+\\.\\w+\\s*,\\s*0\\s*\\)"
      },
      {
        "label": "Keeps only the rows that differ",
        "re": "<>|!=|is\\s+distinct\\s+from|having|is\\s+null"
      }
    ],
    "model": "WITH app AS (\n  SELECT order_id, SUM(amount) AS amount FROM orders GROUP BY order_id\n),\nfin AS (\n  SELECT order_id, SUM(amount) AS amount FROM ledger GROUP BY order_id\n)\nSELECT COALESCE(app.order_id, fin.order_id)                 AS order_id,\n       app.amount                                           AS app,\n       fin.amount                                           AS ledger,\n       COALESCE(app.amount, 0) - COALESCE(fin.amount, 0)    AS gap\nFROM app\nFULL JOIN fin ON fin.order_id = app.order_id\nWHERE COALESCE(app.amount, 0) <> COALESCE(fin.amount, 0)\nORDER BY 1;",
    "result": "order_id | app | ledger | gap\n2 | 80 | 65 | 15\n3 | 200 | (null) | 200\n4 | (null) | 60 | -60",
    "e": "The three gaps add up to 155, which is 440 - 285. So the list explains everything. Now you can ask a question about each one: is order 2 a refund, was order 3 never booked, and was order 4 typed in by hand? If you join before you total the ledger, order 2 shows up twice and counts $80 twice.",
    "rubric": [
      "Do the gaps on your list add up to the difference between the two totals?",
      "Can you say what you would ask finance about each row?",
      "An order of $0 that exists on one side only would not show up here. Would you mention that?"
    ],
    "src": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "bi-ae:ae-q02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-q03",
    "type": "sql",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "saas",
      "sql"
    ],
    "title": "Label each customer's change in recurring revenue",
    "scenario": "Compare October 2026 with September 2026. Return one row per customer with `customer_id`, `movement` and `change`. The movements are `new`, `returning`, `expansion`, `contraction`, `churn` and `no change`. A customer is returning if they paid nothing in September but paid in an earlier month.",
    "exhibit": "mrr: one row per customer and month with an active subscription\ncustomer_id | month   | mrr\nC5          | 2026-07 | 100\nC1          | 2026-09 | 500\nC2          | 2026-09 | 300\nC3          | 2026-09 | 400\nC4          | 2026-09 | 200\nC1          | 2026-10 | 500\nC2          | 2026-10 | 450\nC3          | 2026-10 | 250\nC5          | 2026-10 | 120\nC6          | 2026-10 | 180",
    "hint": "A customer who left has no October row. A new customer has no September row. Which join keeps both?",
    "checks": [
      {
        "label": "Keeps customers from both months (`FULL JOIN`, or a list of all customers)",
        "re": "full\\s+(outer\\s+)?join|union|select\\s+distinct"
      },
      {
        "label": "Turns a missing month into zero",
        "re": "coalesce"
      },
      {
        "label": "Labels the change with `CASE`",
        "re": "case\\s+when|case\\s*\\n"
      },
      {
        "label": "Looks for earlier months to find returning customers",
        "re": "exists|month\\s*<|min\\s*\\("
      },
      {
        "label": "Covers all six labels",
        "re": "(?=[\\s\\S]*'new')(?=[\\s\\S]*'returning')(?=[\\s\\S]*'expansion')(?=[\\s\\S]*'contraction')(?=[\\s\\S]*'churn')(?=[\\s\\S]*(else|'no change'))"
      }
    ],
    "model": "WITH before AS (\n  SELECT customer_id, mrr FROM mrr WHERE month = '2026-09'\n),\nafter AS (\n  SELECT customer_id, mrr FROM mrr WHERE month = '2026-10'\n),\nboth_months AS (\n  SELECT COALESCE(b.customer_id, a.customer_id) AS customer_id,\n         COALESCE(b.mrr, 0) AS before_mrr,\n         COALESCE(a.mrr, 0) AS after_mrr\n  FROM before b\n  FULL JOIN after a ON a.customer_id = b.customer_id\n)\nSELECT c.customer_id,\n       CASE\n         WHEN before_mrr = 0 AND EXISTS (\n              SELECT 1 FROM mrr m\n              WHERE m.customer_id = c.customer_id AND m.month < '2026-09')\n              THEN 'returning'\n         WHEN before_mrr = 0         THEN 'new'\n         WHEN after_mrr = 0          THEN 'churn'\n         WHEN after_mrr > before_mrr THEN 'expansion'\n         WHEN after_mrr < before_mrr THEN 'contraction'\n         ELSE 'no change'\n       END AS movement,\n       after_mrr - before_mrr AS change\nFROM both_months c\nORDER BY c.customer_id;",
    "result": "customer_id | movement | change\nC1 | no change | 0\nC2 | expansion | 150\nC3 | contraction | -150\nC4 | churn | -200\nC5 | returning | 120\nC6 | new | 180",
    "e": "The changes add up to +100, which is October's $1,500 minus September's $1,400. Always run that check. The order inside `CASE` matters: test for `returning` before `new`, because both have nothing in September. Counting C5 as new would make marketing look better than it is.",
    "rubric": [
      "Do your changes add up to the difference between the two months?",
      "Did you ask what counts as active, for example a customer who pays late?"
    ],
    "src": "https://docs.stripe.com/billing/subscriptions/analytics",
    "from": [
      "bi-ae:ae-q03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dbg-01",
    "type": "debug",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "dbt",
      "reconcile"
    ],
    "title": "All tests pass, and the number is 36% too high",
    "scenario": "The dbt model `station_totals` has one row per station. The tests `unique`, `not_null` and `relationships` all pass. Finance says the energy is 36% too high: 150 kWh, not 110. What do you do?",
    "area": "Testing",
    "exhibit": "-- station_totals.sql\nselect s.station_id,\n       sum(s.kwh)    as kwh,\n       sum(f.amount) as fees\nfrom {{ ref('stg_sessions') }} s\nleft join {{ ref('stg_fees') }} f on f.session_id = s.session_id\ngroup by s.station_id",
    "options": [
      {
        "t": "Total the fees per session before the join, and test total kWh against the source.",
        "why": "Right. The join repeats a session for each fee line, and the `GROUP BY` hides it: there is still one row per station. The key tests check the shape of the table. Only a test on the total can see this."
      },
      {
        "t": "Add `unique` and `not_null` tests to more columns, because the tests do not cover enough of the table.",
        "why": "Wrong. These tests already pass, and they would pass on more columns too. None of them looks at an amount."
      },
      {
        "t": "Change `sum(s.kwh)` to `sum(distinct s.kwh)`, because the same sessions appear more than once.",
        "why": "Wrong. Two different sessions with the same kWh would then count once. It trades one wrong number for another."
      },
      {
        "t": "Tell finance that their number is wrong, because every test on the model has passed.",
        "why": "Wrong. A passing test only proves what it checks. Finance gave you a number to check against, and that is worth more than a green tick."
      }
    ],
    "a": 0,
    "src": "https://docs.getdbt.com/docs/build/data-tests",
    "from": [
      "bi-ae:ae-dbg-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dbg-02",
    "type": "debug",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "modeling",
      "sql"
    ],
    "title": "The day a driver changes plan counts twice",
    "scenario": "Driver D1 moved from Basic to Plus on November 10. Their three charges cost $10, $5 and $6, which is $21. The report by plan shows $26. Where does the extra $5 come from?",
    "area": "Slowly changing dimensions",
    "exhibit": "plan_history\ndriver_id | plan  | valid_from | valid_to\nD1        | Basic | 2026-09-01 | 2026-11-10\nD1        | Plus  | 2026-11-10 | (null)\n\ncharges of D1: $10 on 2026-10-03, $5 on 2026-11-10, $6 on 2026-11-20\n\nselect p.plan, sum(c.amount)\nfrom charges c\njoin plan_history p\n  on  p.driver_id = c.driver_id\n  and c.started_on between p.valid_from\n                       and coalesce(p.valid_to, '9999-12-31')\ngroup by p.plan\n\nBasic 15, Plus 11",
    "options": [
      {
        "t": "`BETWEEN` includes both ends, so the charge on November 10 matches both of the plans.",
        "why": "Right. Use `>= valid_from` and `< valid_to`. Then each day belongs to one row: Basic $10 and Plus $11, which is $21. Add a test that ranges for one driver never overlap."
      },
      {
        "t": "The history table has two rows for D1. Keep only the newest row for each driver, and join on that.",
        "why": "Wrong. Two rows are what a type 2 table is for. With only the newest row, this query loses the $10 from October. If you also drop the dates, all $21 goes to Plus."
      },
      {
        "t": "The open row has no end date, so `COALESCE` matches it with every charge that was ever made.",
        "why": "Wrong. The start date still has to match. The charge on October 3 did not land in Plus."
      },
      {
        "t": "The charge on November 10 was loaded twice. Remove the repeated row from the charges table first.",
        "why": "Wrong. The table lists three charges that add up to $21. The second copy appears in the join."
      }
    ],
    "a": 0,
    "src": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/",
    "from": [
      "bi-ae:ae-dbg-02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dbg-03",
    "type": "debug",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "looker"
    ],
    "title": "Energy changes when someone adds a fee field",
    "scenario": "In Looker, the Sessions Explore shows 110 kWh. As soon as a user adds a field from the fees view, it shows 150. `sessions` has a primary key. What is missing in this code?",
    "area": "LookML",
    "exhibit": "view: session_fees {\n  sql_table_name: analytics.session_fees ;;\n  dimension: fee_id { type: number  sql: ${TABLE}.fee_id ;; }\n  dimension: session_id { type: number  sql: ${TABLE}.session_id ;; }\n  measure: revenue { type: sum  sql: ${TABLE}.amount ;; }\n}\n\nexplore: sessions {\n  join: session_fees {\n    sql_on: ${sessions.session_id} = ${session_fees.session_id} ;;\n  }\n}",
    "options": [
      {
        "t": "The join does not say `relationship: one_to_many`, and the fees view has no `primary_key: yes`.",
        "why": "Right. Without a relationship, Looker assumes many to one, so it does not expect repeated sessions. It needs the relationship and a primary key in both views to count each row once."
      },
      {
        "t": "The join should be `type: inner`, so that sessions without a fee line are left out of the totals.",
        "why": "Wrong. That removes rows. Sessions with two fee lines would still be there twice."
      },
      {
        "t": "The measure should be `type: sum_distinct`, so that equal amounts are added up only once.",
        "why": "Wrong. The wrong number is the energy, and nothing is wrong with the fee measure. The cause is what Looker was told about the join."
      },
      {
        "t": "The Explore needs a cache rule, because the first number was stored before the fees were loaded.",
        "why": "Wrong. A cache can show an old number. It does not make a number grow when you add a field."
      }
    ],
    "a": 0,
    "src": "https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship",
    "from": [
      "bi-ae:ae-dbg-03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dbg-04",
    "type": "debug",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "bi"
    ],
    "title": "The share shows 100% on every row",
    "scenario": "A Power BI table lists fees by city. The new measure should show each city's share of all fees. It shows 100% for every city. Why?",
    "area": "DAX",
    "exhibit": "City     Fees   Share of fees\nAshburn  32     100%\nReston   15     100%\nFairfax  6      100%\n\nShare of fees =\nVAR CityFees = SUM ( Charges[Fees] )\nRETURN\n    DIVIDE (\n        CityFees,\n        CALCULATE ( CityFees, REMOVEFILTERS ( Station[City] ) )\n    )",
    "options": [
      {
        "t": "A variable is worked out once, before `CALCULATE` removes the filter on the city.",
        "why": "Right. `CityFees` is already the number 6 on the Fairfax row, and removing a filter cannot change a number. Put `SUM ( Charges[Fees] )` inside `CALCULATE` instead. Then Fairfax shows 6 / 53 = 11.3%."
      },
      {
        "t": "`REMOVEFILTERS` works only on a whole table. Replace it with `ALL ( Station )` and leave the rest as it is.",
        "why": "Wrong. It accepts columns as well. And with the variable still inside, every row would show 100% again."
      },
      {
        "t": "`DIVIDE` returns 100% when the bottom number is missing. Use the `/` sign to see the real error.",
        "why": "Wrong. `DIVIDE` returns blank, or the value you choose, when the bottom is zero or blank."
      },
      {
        "t": "The cities are not linked to the charges. Create a relationship between the two tables first.",
        "why": "Wrong. Without a relationship, each city would show the same fees, and not 32, 15 and 6."
      }
    ],
    "a": 0,
    "src": "https://learn.microsoft.com/en-us/dax/best-practices/dax-variables",
    "from": [
      "bi-ae:ae-dbg-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-cal-01",
    "type": "calc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "reconcile",
      "saas"
    ],
    "title": "Explain the gap between two revenue reports",
    "scenario": "The dashboard shows October revenue of $412,300. Finance reports $389,900. You asked both teams:\n\n- The dashboard includes sales tax of $14,900. Finance does not.\n- The dashboard ignores refunds of $9,550. Finance subtracts them.\n- Orders for $6,900 were placed in October and shipped in November. The dashboard counts them now. Finance will count them in November.\n- Orders for $8,400 were placed in September and shipped in October. Finance counts them now. The dashboard counted them in September.\n- Finance typed in one payment of $800 that is not in the order system.\n\nBoth teams agreed to ignore anything under 0.1% of the finance number.",
    "parts": [
      {
        "label": "The gap to explain",
        "unit": "dollars",
        "answer": 22400,
        "show": "22,400",
        "tol": 0.5
      },
      {
        "label": "What the five facts explain together",
        "unit": "dollars",
        "answer": 22150,
        "show": "22,150",
        "tol": 0.5,
        "why": "14,900 + 9,550 + 6,900 - 8,400 - 800. The last two go the other way."
      },
      {
        "label": "What is left unexplained",
        "unit": "dollars",
        "answer": 250,
        "show": "250",
        "tol": 0.5
      },
      {
        "label": "The agreed limit",
        "unit": "dollars",
        "answer": 389.9,
        "show": "390",
        "tol": 1,
        "why": "0.1% of $389,900. The rest is under it, so you can stop."
      }
    ],
    "work": "Dashboard                             412,300\nTake out sales tax         -14,900    397,400\nTake out refunds            -9,550    387,850\nTake out orders not\nshipped yet                 -6,900    380,950\nAdd September orders\nshipped in October          +8,400    389,350\nAdd the manual payment        +800    390,150\nFinance                               389,900\nNot explained                             250\n\nSay it like this: \"The gap is $22,400. Tax, refunds, timing and one manual payment explain $22,150. The last $250 is under our limit. For revenue, quote finance's $389,900.\"\n\nSay this too: \"The timing gap looks small, only $1,500. But it is $6,900 one way and $8,400 the other. Next month they may not cancel, so I show them on two lines.\"",
    "basis": "original",
    "from": [
      "bi-ae:ae-cal-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-cal-02",
    "type": "calc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "saas"
    ],
    "title": "Is this a good month?",
    "scenario": "A subscription company had $2,000 of monthly recurring revenue in September and $2,100 in October. Work out the retention numbers. Then say whether it was a good month.",
    "exhibit": "Movement                 Change\nNew customers            +180\nUpgrades                 +150\nReturning customers      +120\nDowngrades               -150\nCustomers who left       -200",
    "parts": [
      {
        "label": "Gross revenue retention",
        "unit": "%",
        "answer": 82.5,
        "show": "82.5",
        "tol": 0.1,
        "why": "(2,000 - 150 - 200) / 2,000. Only losses count here."
      },
      {
        "label": "Net revenue retention",
        "unit": "%",
        "answer": 90,
        "show": "90",
        "tol": 0.1,
        "why": "(2,000 + 150 - 150 - 200) / 2,000. Upgrades count, new customers do not."
      },
      {
        "label": "Net retention if someone wrongly adds the new and the returning customers",
        "unit": "%",
        "answer": 105,
        "show": "105",
        "tol": 0.1,
        "why": "2,100 / 2,000. It hides that the existing customers shrank."
      }
    ],
    "work": "The changes add up: 180 + 150 + 120 - 150 - 200 = +100, which is 2,100 - 2,000.\n\nSay it like this: \"Recurring revenue grew by 5%, but only because of new and returning customers. The customers we already had shrank by 10%. I would not call it a good month.\"\n\nThen ask what new customers cost, and which kind of customer is leaving.",
    "src": "https://stripe.com/resources/more/net-revenue-retention",
    "from": [
      "bi-ae:ae-cal-02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-cal-03",
    "type": "calc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "cloud",
      "sql"
    ],
    "title": "What does this dashboard query cost?",
    "scenario": "A BigQuery table of charger events holds 2 TiB. It has 40 columns of equal size and one partition per day for a year. A dashboard page needs four of the columns, for the last 7 days. It runs this query 30 times a day. Use $6.25 per TiB read.",
    "exhibit": "select *\nfrom charger_events\nwhere format_date('%Y-%m-%d', event_date) >= '2026-12-15'",
    "parts": [
      {
        "label": "Cost of one run today",
        "unit": "dollars",
        "answer": 12.5,
        "show": "12.50",
        "tol": 0.01,
        "why": "It reads all 2 TiB. `format_date` around `event_date` stops BigQuery from skipping days, because it is not on BigQuery's short list of functions that still let it skip partitions. `SELECT *` takes every column."
      },
      {
        "label": "Cost of 30 days today",
        "unit": "dollars",
        "answer": 11250,
        "show": "11,250",
        "tol": 1,
        "why": "12.50 x 30 runs x 30 days."
      },
      {
        "label": "Cost of 30 days with four columns and seven daily partitions",
        "unit": "dollars",
        "answer": 21.58,
        "show": "about 22",
        "tol": 1.1,
        "why": "2 TiB x 4/40 x 7/365 is about 4 GiB a run."
      }
    ],
    "work": "One run now:    2 x 6.25                     = $12.50\n30 days now:    12.50 x 900                  = $11,250\nOne run fixed:  2 x 4/40 x 7/365 x 6.25      = $0.024\n30 days fixed:  0.024 x 900                  = about $22\n\nThe fixed query names its columns, compares the plain date column with a constant, and counts in SQL:\n\nselect event_date, station_id,\n       count(*)          as failed_starts,\n       sum(minutes_lost) as minutes_lost\nfrom charger_events\nwhere event_date >= date_sub(current_date(), interval 7 day)\n  and event_date <  current_date()\n  and event_type = 'failed_start'\ngroup by event_date, station_id\n\nSay this too: \"I check the size with a dry run before and after.\" LIMIT 1000 does not help on a table that is not clustered.",
    "src": "https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables",
    "from": [
      "bi-ae:ae-cal-03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-cal-04",
    "type": "calc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "bi"
    ],
    "title": "Predict what the DAX measures show",
    "scenario": "`Charges` has one row per charge. A Power BI table lists the cities with these fees and kWh. Work out what each measure shows, without running it.",
    "exhibit": "City      Fees   kWh\nAshburn   32     60\nReston    15     35\nFairfax   6      15\n\nFee per kWh  = DIVIDE ( SUM ( Charges[Fees] ), SUM ( Charges[kWh] ) )\nAverage fee  = AVERAGEX ( VALUES ( Station[City] ), [Fee per kWh] )\nReston fees  = CALCULATE ( SUM ( Charges[Fees] ), Station[City] = \"Reston\" )\nCity share   = DIVIDE (\n                 SUM ( Charges[Fees] ),\n                 CALCULATE ( SUM ( Charges[Fees] ), REMOVEFILTERS ( Station[City] ) )\n               )",
    "parts": [
      {
        "label": "`Fee per kWh` on the total row",
        "unit": "dollars",
        "answer": 0.4818,
        "show": "0.482",
        "tol": 0.002,
        "why": "53 / 110. The total row has no city filter, so it divides the full totals."
      },
      {
        "label": "`Average fee` on the total row",
        "unit": "dollars",
        "answer": 0.454,
        "show": "0.454",
        "tol": 0.002,
        "why": "It averages the three city rates: (0.533 + 0.429 + 0.400) / 3. That is not the real rate."
      },
      {
        "label": "`Reston fees` on the Fairfax row",
        "unit": "dollars",
        "answer": 15,
        "show": "15",
        "tol": 0.01,
        "why": "`CALCULATE` replaces the city filter of the row with \"Reston\", so every row shows 15."
      },
      {
        "label": "`City share` on the Fairfax row",
        "unit": "%",
        "answer": 11.32,
        "show": "11.3",
        "tol": 0.1,
        "why": "6 / 53. Only the city filter is removed. A date slicer would still count."
      }
    ],
    "work": "Total row: 32 + 15 + 6 = 53 in fees, 60 + 35 + 15 = 110 kWh.\n\nAsk two things about each measure: which filters are in force on this row, and does CALCULATE change any of them?\n\nIf they want \"Reston\" to show only on its own row, wrap the filter in KEEPFILTERS. If they want the share of only the cities picked in a slicer, use ALLSELECTED.",
    "src": "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    "from": [
      "bi-ae:ae-cal-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-c01",
    "type": "case",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "case",
      "reconcile"
    ],
    "title": "Paid conversion fell. Is the product getting worse?",
    "scenario": "The share of free trials that turn into paid plans fell from 13% to 10%. The head of product asks what broke. You have this table.",
    "exhibit": "               September            October\n               trials   paid        trials   paid\nSearch         4,000    600         4,000    600\nPartner sites  1,000    50          4,000    200",
    "steps": [
      {
        "q": "Overall conversion in October",
        "unit": "%",
        "a": 10,
        "how": "(600 + 200) / (4,000 + 4,000) = 800 / 8,000 = 10%. September was 650 / 5,000 = 13%."
      },
      {
        "q": "Conversion of Search in October",
        "unit": "%",
        "a": 15,
        "how": "600 / 4,000 = 15%, the same as in September."
      },
      {
        "q": "Conversion of partner sites in October",
        "unit": "%",
        "a": 5,
        "how": "200 / 4,000 = 5%, also the same as in September."
      },
      {
        "q": "What explains the fall?",
        "options": [
          "Something broke in the product in October",
          "More of the trials came from partner sites, which convert less often",
          "Search stopped bringing good customers"
        ],
        "a": 1,
        "how": "Neither source changed. The mix did: partner sites went from 20% to 50% of all trials."
      },
      {
        "q": "How many more paying customers than in September?",
        "a": 150,
        "how": "800 - 650 = 150."
      },
      {
        "q": "A partner trial costs $10. What does one paying customer from partner sites cost?",
        "pre": "$",
        "a": 200,
        "how": "5 of 100 trials pay, so one paying customer takes 20 trials: 20 x $10 = $200."
      }
    ],
    "model": "Nothing broke. Search still converts at 15% and partner sites at 5%. We got 3,000 more partner trials, so the average fell. We also won 150 more paying customers.\n\nThe better question is whether partner trials are worth it. One paying customer from a partner costs about $200. I would compare that with what a customer brings in, and check whether partner customers stay as long as the others.\n\nNext step: show conversion by source on the dashboard, so that a change in the mix does not look like a fault.",
    "rubric": [
      "Did you split the number by source before you named a cause?",
      "Did you give the answer in the first sentence?",
      "Did you say what to do next?"
    ],
    "src": "https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "bi-ae:ae-c01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-c02",
    "type": "case",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "stats",
      "case"
    ],
    "title": "Read a test before the launch meeting",
    "scenario": "Drivers were split at random into two equal groups. Group B got a $1 credit if they came back within 14 days. The team wants to launch the credit for everyone.",
    "exhibit": "                              Group A     Group B\n                              no credit   $1 credit\nDrivers                       8,000       8,050\nCame back within 14 days      1,200       1,369\nRevenue per driver,\nafter the credits             $14.20      $13.60",
    "steps": [
      {
        "q": "Share that came back in group A",
        "unit": "%",
        "a": 15,
        "how": "1,200 / 8,000 = 15.0%."
      },
      {
        "q": "Share that came back in group B",
        "unit": "%",
        "a": 17,
        "tol": 0.05,
        "how": "1,369 / 8,050 = 17.0%."
      },
      {
        "q": "The 95% range for the difference is 0.9 to 3.1 points. What does it tell you?",
        "options": [
          "The credit brings more people back",
          "The result could be chance",
          "The credit earns more money"
        ],
        "a": 0,
        "how": "The whole range is above zero, so the effect on returning is clear. It says nothing about money."
      },
      {
        "q": "Revenue lost across 8,000 drivers",
        "pre": "$",
        "a": 4800,
        "how": "($14.20 - $13.60) x 8,000 = $4,800."
      },
      {
        "q": "The goal is revenue. What do you recommend?",
        "options": [
          "Launch it, because the result is significant",
          "Do not launch it like this. Try a smaller credit, or only for drivers who have stayed away for 30 days",
          "Run the same test again until revenue goes up"
        ],
        "a": 1,
        "how": "More drivers return, and we earn less from each. A test you repeat until you like the answer proves nothing."
      }
    ],
    "model": "The credit brings more people back: 17% instead of 15%, and that is a clear effect. But we earn 60 cents less per driver, about 4%. If the goal is revenue, I would not launch it like this.\n\nI would test a smaller credit, or give it only to drivers who have not come back for 30 days.\n\nOne thing I still need: the range for revenue per driver. Revenue varies a lot from person to person, so 60 cents could be noise.",
    "rubric": [
      "Did you check the group sizes first? 8,000 and 8,050 is normal for an equal split.",
      "Did you look at the harm as well as the gain?",
      "Did you say what you do not know yet?"
    ],
    "src": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc33.htm",
    "from": [
      "bi-ae:ae-c02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-s01",
    "type": "script",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "python"
    ],
    "title": "Total a messy file without pandas",
    "scenario": "Print the total kWh per station from `charges.csv`, and a list of the rows you skipped, each with a reason. Use plain Python. The same session can appear twice, station codes are typed in different ways, and some kWh cells are empty.",
    "area": "Python",
    "exhibit": "$ cat charges.csv\nsession_id,station_id,kwh\n101,S1,20\n102,S1,30\n103,s2,10\n103,S2,10\n104,S2,25\n105,S1,\n106,S3 ,15",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > charges.csv <<'EOF'\nsession_id,station_id,kwh\n101,S1,20\n102,S1,30\n103,s2,10\n103,S2,10\n104,S2,25\n105,S1,\n106,S3 ,15\nEOF",
    "hint": "You need three things while you read: the sessions you have counted, the totals so far, and the rows you skipped.",
    "checks": [
      {
        "label": "Reads the file row by row with the `csv` module",
        "re": "csv\\.(DictReader|reader)"
      },
      {
        "label": "Remembers which sessions were counted",
        "re": "set\\s*\\(|\\{\\s*\\}|not in|\\bin\\s+seen"
      },
      {
        "label": "Cleans the station code",
        "re": "strip\\s*\\(\\s*\\)[\\s\\S]*upper\\s*\\(|upper\\s*\\(\\s*\\)[\\s\\S]*strip\\s*\\("
      },
      {
        "label": "Handles an empty kWh cell",
        "re": "try\\s*:|if\\s+not\\s|==\\s*[\\'\"]{2}"
      },
      {
        "label": "Adds up per station",
        "re": "\\+=|\\.get\\s*\\(|defaultdict|Counter"
      }
    ],
    "model": "import csv\n\nseen, totals, skipped = set(), {}, []\nwith open(\"charges.csv\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        sid = row[\"session_id\"].strip()\n        if sid in seen:\n            skipped.append((sid, \"repeated\"))\n            continue\n        try:\n            kwh = float(row[\"kwh\"])\n        except ValueError:\n            skipped.append((sid, \"no kwh\"))\n            continue\n        seen.add(sid)\n        station = row[\"station_id\"].strip().upper()\n        totals[station] = totals.get(station, 0) + kwh\n\nprint(totals)\nprint(skipped)",
    "result": "{'S1': 50.0, 'S2': 35.0, 'S3': 15.0}\n[('103', 'repeated'), ('105', 'no kwh')]",
    "e": "A session goes into the set only after it was counted. So if a row has no kWh and a good copy comes later, the good copy still counts. Turning the empty cell into 0 without saying so would make session 105 look like a real charge of zero.",
    "rubric": [
      "Did you say how you would handle each kind of bad row before you wrote?",
      "Did you print what you skipped, not only the totals?",
      "What happens with a cell that says \"n/a\"?"
    ],
    "src": "https://docs.python.org/3/library/csv.html",
    "from": [
      "bi-ae:ae-s01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-des-01",
    "type": "design",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "modeling"
    ],
    "title": "Design a star schema for a theater",
    "scenario": "A theater company has three venues. It sells tickets online and at the door. Managers want sales by show, by day of the week and by price type. They also want to know how full each performance was. Design the tables, and say each step out loud.",
    "area": "Data modeling",
    "minutes": 15,
    "checks": [
      "Says what one row is before naming any column: one row for each sale or refund of a ticket.",
      "Sees two processes and makes two fact tables: ticket sales, and seats available per performance.",
      "Shares the performance and date tables between the two facts.",
      "Uses the date table twice: the day of purchase and the day of the performance.",
      "Works out \"how full\" as tickets sold minus refunds, divided by seats, after adding up both. Never averages percentages.",
      "Asks how refunds should look, and proposes a new row with -1 ticket and a negative amount.",
      "Starts from the seats table, so that a performance without a single sale still appears.",
      "Says how to check it: each ticket has at most one sale and one refund, and no performance has more tickets than seats."
    ],
    "model": "\"Two processes, so two fact tables. They share the performance and date tables.\"\n\nfct_ticket_sales            one row per sale or refund of a ticket\n  transaction_id, ticket_id, order_number, transaction_type,\n  channel (online or door), performance_key, customer_key,\n  price_type_key, transaction_date_key, performance_date_key,\n  ticket_count (1 for a sale, -1 for a refund), amount, discount\n\nfct_performance_capacity    one row per performance\n  performance_key, performance_date_key, seats_available\n\ndim_performance             show, start time, venue\ndim_customer                name, city, member flag\ndim_price_type              full, student, senior, group\ndim_date                    day of the week, month, holiday flag\n\nDecisions to say out loud:\n- One row per ticket, not per order, because one order can mix price types.\n- The order number stays on the ticket row. It needs no table of its own.\n- Refunds: I would ask. My proposal is a new row with -1 ticket and a negative amount, so past days do not change. That is why one row is a sale or a refund, and not a ticket.\n- How full = sum of ticket_count / sum of seats_available. Counting rows would count a refunded seat twice.\n- A performance with no sales has a row in the capacity table and none in the sales table. So I start from capacity and left join.\n\nCheck: transaction_id is unique, each ticket has at most one sale and one refund, sales by show add up to total sales, and no performance has more tickets than seats.",
    "src": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
    "from": [
      "bi-ae:ae-des-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-des-02",
    "type": "design",
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "metrics"
    ],
    "title": "Define \"active driver\" for the CEO",
    "scenario": "A company runs public car chargers. The CEO wants \"active drivers\" on the company dashboard. Write the definition. Include what you would ask first, and what this number cannot do.",
    "area": "Metrics",
    "minutes": 10,
    "checks": [
      "Asks which decision the number supports before defining it.",
      "Counts people (distinct drivers), not sessions.",
      "Names the action that counts, and leaves out failed starts.",
      "Names a time window and gives a reason for it, such as four full weeks.",
      "Says who is left out: staff and test accounts.",
      "Warns that months or cities cannot be added together, because one driver can be in several.",
      "Names an owner and the date column.",
      "Shows how the number would change with another window, so that people see what they choose."
    ],
    "model": "First question: \"What will you do when it goes up or down?\" For growth, I would count new drivers. For habit, I would count drivers who come back.\n\nMy proposal: distinct drivers with at least one completed charge in the last 28 days.\n\nCounts          distinct driver_id: one person, however many charges\nAction          a charge with more than 0 kWh. A failed start is not use\nWindow          28 days, ending yesterday: always four full weeks,\n                so weekends do not distort it\nDate            start of the charge, in local time\nLeaves out      staff and test accounts\nSplit by        city, plan, sign-up month\nCannot do       add months or cities together. The same driver would count twice\nOwner           head of product\n\n\"I would show you the number with 7, 28 and 90 days side by side, so you can see what you are choosing. Then we write the definition next to the chart.\"",
    "src": "https://handbook.gitlab.com/handbook/company/kpis/",
    "from": [
      "bi-ae:ae-des-02"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "ae-des-03",
    "type": "design",
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "dashboards"
    ],
    "title": "Critique and redesign a dashboard",
    "scenario": "\"Network Performance\" is used in a Monday meeting to decide where to send the repair crews. It has 14 tiles:\n\n- a logo and six filters across the top\n- a pie chart of sessions by station, with 22 slices\n- \"Uptime 97%\", with no date and no target\n- a 3D bar chart of revenue by month that starts at $400,000\n- a map that colors the cities by total faults\n- a red and green table of 300 chargers, in no order\n- eight more charts about sign-ups and app ratings\n\nWhat do you change, in which order, and why?",
    "area": "Dashboards",
    "minutes": 15,
    "checks": [
      "Starts with the decision the page is for, and says that nothing on it answers that.",
      "Says something true that already works before listing problems.",
      "Puts a ranked list of chargers to fix at the top left.",
      "Gives \"Uptime 97%\" a definition, a target, last week and a trend.",
      "Colors the map by a rate, such as faults per 100 chargers, because big cities always have more faults in total.",
      "Adds words or icons to red and green.",
      "Replaces the pie with sorted bars, and starts the revenue bars at zero.",
      "Moves the charts about other topics to another page.",
      "Says how to check that it worked: watch one Monday meeting."
    ],
    "model": "\"Everything the team tracks is in one place, so the data work is done. Now it needs an order. The meeting decides where to send crews, and nothing on this page answers that.\"\n\nIn this order:\n1. Ranked list at the top left: charger, days down, sessions lost, crew assigned.\n2. \"Uptime 97%\": define it, and add the target, last week and a 13-week trend.\n3. Map: color by faults per 100 chargers. With totals, big cities always look worst.\n4. Red and green: add a label or an icon. Color must not be the only sign.\n5. Pie with 22 slices: sorted bars for the top 10, plus \"other\".\n6. 3D bars from $400,000: flat bars from zero, or leave them out.\n7. The eight other charts: move them to their own page.\n\nNew page. Top row: chargers down now, uptime against target, sessions lost this week. Middle: the ranked repair list. Bottom: uptime trend by city. Footer: definitions and the time of the last update.\n\nHow I would check it: watch one Monday meeting. Can the team pick this week's crews from the page alone? After a month, see whether the days down have fallen.",
    "src": "https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm",
    "from": [
      "bi-ae:ae-des-03"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "less"
    }
  },
  {
    "id": "ae-des-04",
    "type": "design",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds",
      "dbt",
      "sql"
    ],
    "title": "A two-hour practice take-home",
    "scenario": "Set a timer for two hours. Use any SQL tool. Answer two questions and write a short README:\n\n1. Net revenue, energy, and net revenue per kWh for each city.\n2. Net revenue by the plan each driver had when they charged.\n\nWrite down every problem you find in the data, what you did about it, and what it changes. S1 is in Ashburn, S2 in Reston and S3 in Fairfax.",
    "area": "Take-home",
    "minutes": 120,
    "exhibit": "sessions\nsession_id | driver_id | station_id | started_at       | kwh\n201        | D1        | S1         | 2026-10-05 08:10 | 22\n202        | D2        | S1         | 2026-10-05 09:00 | 18\n202        | D2        | S1         | 2026-10-05 09:00 | 18\n203        | D3        | s2         | 2026-10-06 17:30 | 30\n204        | D1        | S2         | 2026-10-07 18:05 | 0\n205        | D4        | S3         | 2026-11-01 07:45 | 25\n206        | D2        | S3         | 2026-11-03 12:00 | 15\n\nfees\nfee_id | session_id | fee_type | amount\n1      | 201        | energy   | 8.80\n2      | 201        | idle     | 3.00\n3      | 202        | energy   | 7.20\n4      | 203        | energy   | 12.00\n5      | 204        | session  | 1.00\n6      | 205        | energy   | 10.00\n7      | 206        | energy   | 6.00\n8      | 206        | refund   | -6.00\n\nplan_history\ndriver_id | plan  | valid_from | valid_to\nD1        | Basic | 2026-09-01 | 2026-10-07\nD1        | Plus  | 2026-10-07 | (null)\nD2        | Plus  | 2026-09-01 | (null)\nD3        | Basic | 2026-09-01 | (null)",
    "checks": [
      "Both answers are right, and both add up to $42.00.",
      "Session 202 counts once.",
      "Station `s2` counts as S2, so Reston keeps its $12 and 30 kWh.",
      "The fees are totaled per session before the join, so session 201 counts its energy once.",
      "The refund makes session 206 worth $0, and its 15 kWh stay.",
      "Driver D4 has no plan and shows up as \"Unknown\", not as missing money.",
      "D1's charge on October 7 goes to one plan only, and the README says which.",
      "Session 204 with 0 kWh and a $1 fee is kept, and the README says so.",
      "The README gives the two answers first, then the assumptions with their effect.",
      "It says what one row is in each table, and it runs from a fresh copy."
    ],
    "model": "Answer 1\nCity      Net revenue   kWh   Net revenue per kWh\nAshburn   $19.00        40    0.475\nFairfax   $10.00        40    0.250\nReston    $13.00        30    0.433\nAll       $42.00        110   0.382\n\nAnswer 2\nPlan at the time   Net revenue\nBasic              $23.80\nPlus               $8.20\nUnknown            $10.00\nAll                $42.00\n\nWhat was wrong or tricky in the data\nSession 202 is there twice              kept one row, or it adds 18 kWh and $7.20\nStation \"s2\" is lowercase               changed to upper case\nSession 201 has two fee lines           totaled the fees per session first\nSession 204 has 0 kWh and a $1 fee      kept it, and said so\nSession 206 was refunded                worth $0, energy stays 15\nDriver D4 has no plan                   labeled \"Unknown\"\nD1 changed plan on the day of a charge  the new plan counts from the start of that day\n\nWith no cleanup, the raw tables give Ashburn $26.20 and 80 kWh, Fairfax $10.00 and 55 kWh, and Reston $1.00 and 0 kWh.\n\nREADME: the two answers in two sentences, how to run it, what a row is in each table, the data problems with their effect, the assumptions, and what you left out.\n\nThen practice the meeting afterward. Someone asks: \"What if refunds should count on the day they were paid?\" There is no refund date in the fees table, so you would need one from the source.",
    "basis": "original",
    "from": [
      "bi-ae:ae-des-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-des-05",
    "type": "design",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "sql",
      "aidata"
    ],
    "title": "Review a query that an AI tool wrote",
    "scenario": "You asked an AI tool for \"fees per kWh for each city in November, all fees included, and show cities with no charges too\". It wrote this query, and it runs. Find what is wrong before you use the numbers. S4 in Herndon had no charges.",
    "area": "SQL review",
    "minutes": 12,
    "exhibit": "select st.city,\n       round(avg(f.amount / c.kwh), 4) as fees_per_kwh\nfrom charges c\njoin charge_fees f on f.charge_id = c.charge_id\njoin stations st   on st.station_id = c.station_id\nwhere c.started_at between '2026-11-01' and '2026-11-30'\n  and f.fee_type <> 'idle'\ngroup by st.city\norder by st.city;\n\ncharge_id | station    | started_at       | kwh | fee lines\n104       | S2 Reston  | 2026-11-02 08:10 | 25  | energy 10\n105       | S1 Ashburn | 2026-11-05 18:20 | 10  | energy 4, idle 6\n106       | S3 Fairfax | 2026-11-20 12:00 | 15  | energy 6\n107       | S1 Ashburn | 2026-11-30 09:30 | 30  | energy 12\n108       | S2 Reston  | 2026-11-12 07:45 | 15  | none (free charge)",
    "checks": [
      "`BETWEEN` ends at midnight when November 30 begins, so charge 107 is missing.",
      "The filter on `idle` leaves out $6 of fees, although all fees were asked for.",
      "`avg(amount / kwh)` averages rates, one for each fee line. It should divide total fees by total kWh.",
      "The inner join to the fees drops the free charge 108 and its 15 kWh.",
      "The query starts from charges, so Herndon does not appear.",
      "Compares kWh and fees with the raw tables, and not only the rate."
    ],
    "model": "\"Five problems. It loses November 30, it drops idle fees, it averages rates, it drops the free charge, and it hides cities with no charges.\"\n\nwith fees as (\n    select charge_id, sum(amount) as fees\n    from charge_fees\n    group by charge_id\n),\nnovember as (\n    select c.station_id,\n           sum(c.kwh)               as kwh,\n           sum(coalesce(f.fees, 0)) as fees\n    from charges c\n    left join fees f on f.charge_id = c.charge_id\n    where c.started_at >= '2026-11-01'\n      and c.started_at <  '2026-12-01'\n    group by c.station_id\n)\nselect st.city,\n       coalesce(sum(n.kwh), 0)                       as kwh,\n       coalesce(sum(n.fees), 0)                      as fees,\n       round(1.0 * sum(n.fees) / nullif(sum(n.kwh), 0), 4) as fees_per_kwh\nfrom stations st\nleft join november n on n.station_id = st.station_id\ngroup by st.city\norder by st.city;\n\nCity      AI query   Right: kWh   Right: fees   Right: rate\nAshburn   0.40       40           22            0.55\nFairfax   0.40       15           6             0.40\nHerndon   missing    0            0             (null)\nReston    0.40       40           10            0.25\n\nSay this too: \"The wrong query shows 0.40 for every city. The true rate for the whole network is also 0.40, because 38 / 95 = 0.40. So a quick look at the total would have passed. I check kWh and fees separately.\"",
    "basis": "original",
    "from": [
      "bi-ae:ae-des-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-des-06",
    "type": "design",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "dbt"
    ],
    "title": "Put eight steps in the right dbt layer",
    "scenario": "Where does each step go: staging, intermediate, mart, semantic layer, or the BI tool? Give a reason for each one.\n\n1. Rename `sess_id` to `session_id`.\n2. Change text to a timestamp.\n3. Remove repeated loads of the same row.\n4. Total the fees to one row per session.\n5. Join sessions to fees and flag failed starts.\n6. Build one wide table of sessions with city and plan.\n7. Work out revenue per kWh for any group.\n8. Show money with a dollar sign and two decimals.",
    "area": "dbt",
    "minutes": 8,
    "checks": [
      "1. Rename: staging, because it is light cleanup.",
      "2. Text to timestamp: staging, once for each source.",
      "3. Repeated loads: staging, so that everything after it starts clean (our advice: dbt's staging guide does not list this step).",
      "4. Fees per session: intermediate, because it changes what one row is.",
      "5. Join and flag: mart, or intermediate if several marts need it.",
      "6. Wide table: mart, because people query it.",
      "7. Revenue per kWh: semantic layer, because a ratio must be worked out after grouping.",
      "8. Dollar sign: BI tool, because it is only display.",
      "Says they would follow the pattern the project already has."
    ],
    "model": "\"Clean each source once in staging. Reshape in intermediate, for example to one row per session. Put the finished table in a mart. Leave ratios to the semantic layer, and formats to the BI tool.\"\n\n1. Staging: light cleanup.\n2. Staging: fix the type once, for everyone.\n3. Staging: each staging model should be clean at the level of its source (our advice, not a rule in dbt's guide).\n4. Intermediate: it changes what one row is, and two marts need it.\n5. Mart, or intermediate if it is reused: this is a business rule about a session.\n6. Mart: this is what people query.\n7. Semantic layer: added up first, divided last, for any group.\n8. BI tool: display only.\n\nSay this too: \"I would follow the pattern your project already has. Being consistent matters more than being right about step 5.\"",
    "src": "https://docs.getdbt.com/best-practices/how-we-structure/2-staging",
    "from": [
      "bi-ae:ae-des-06"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-des-07",
    "type": "design",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds",
      "metrics"
    ],
    "title": "\"I need a dashboard with everything by Friday\"",
    "scenario": "In the stakeholder round, an interviewer plays the head of sales: \"I need a dashboard with everything about our customers by Friday. Can you do that?\" You have five minutes. Write what you ask, what you offer, and how you end.",
    "area": "Stakeholder round",
    "minutes": 8,
    "checks": [
      "Does not answer only \"yes\" and not only \"no\".",
      "Asks what they will decide or do with it.",
      "Asks what they use today, and what is missing in it.",
      "Asks who else will use it, and how often.",
      "Agrees on what one word means, such as \"customer\" or \"active\".",
      "Offers something small by Friday, and names what comes later, with a date.",
      "Says what will not be in it.",
      "Repeats the agreement in one or two sentences at the end."
    ],
    "model": "\"Happy to help with Friday. Two questions first. What is happening on Friday, and what do you want to decide with it?\"\n\n(They say: a meeting about which accounts need a visit this month.)\n\n\"So you need a list of accounts to visit, and not everything about every customer. What do you use today, and what is wrong with it?\"\n\n(They say: a spreadsheet, and it is always two weeks old.)\n\n\"Then let me check one word. When you say customer, do you mean every account, or only those with an active contract?\"\n\n\"Here is what I can do. By Friday: one list of active accounts with contract value, last order and open problems, sorted by the ones that slowed down most, refreshed every morning. By the 15th: trends by region, once we have agreed on how to count renewals. I would leave website data out for now. It does not change who you visit.\"\n\n\"So: active contracts only, a list by Friday, trends by the 15th. I will show you a first version on Wednesday, with real data. Did I miss anything?\"\n\nIf they push for more by Friday, offer a trade: \"I can add regions by Friday if we drop the open problems. Which matters more in that meeting?\"",
    "src": "https://getthedataoffer.substack.com/p/inside-the-data-interview-brandon",
    "from": [
      "bi-ae:ae-des-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-m01",
    "type": "mc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "stats",
      "reconcile"
    ],
    "title": "The average jumped on Thursday",
    "scenario": "The chart shows the energy of a charge, day by day. There are about 1,000 charges on each day. The average jumped on Thursday, and the median stayed where it was. What do you check first?",
    "chart": {
      "kind": "line",
      "title": "Energy per charge (kWh)",
      "x": [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri"
      ],
      "suffix": " kWh",
      "series": [
        {
          "name": "Average",
          "values": [
            18.4,
            18.6,
            18.3,
            43.4,
            18.5
          ]
        },
        {
          "name": "Median",
          "values": [
            17.5,
            17.6,
            17.4,
            17.6,
            17.5
          ]
        }
      ]
    },
    "options": [
      {
        "t": "The largest charge on Thursday. One value of about 25,000 would be enough.",
        "why": "Right. 25,000 / 1,000 charges adds 25 to the average, and one value cannot move the median. Look for a charger that sent watt-hours instead of kilowatt-hours."
      },
      {
        "t": "Whether drivers with bigger cars came on Thursday, for example for an event.",
        "why": "If many drivers had charged more, the typical charge would have grown too. The median did not move."
      },
      {
        "t": "Whether Thursday's data was loaded twice, which would double the numbers.",
        "why": "A second load doubles the total and the number of charges. The average and the median stay the same."
      },
      {
        "t": "Whether the median is worked out correctly, because the two lines should move together.",
        "why": "They do not have to. The median ignores how far away an extreme value is. That is why you show both."
      }
    ],
    "a": 0,
    "e": "When the average moves and the median does not, look at the few largest values before you look at behavior. Fix a wrong value at the source. If it is real, show the result with it and without it.",
    "src": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm",
    "from": [
      "bi-ae:ae-m01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-m02",
    "type": "mc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "bi"
    ],
    "title": "The first charge date looks wrong after filtering",
    "scenario": "In Tableau you build `{ FIXED [Driver Id] : MIN([Started On]) }` to show when each driver first charged. A manager filters to Fairfax. For driver D1 they see October 3. But D1 first used Fairfax on November 20. What do you tell them?",
    "options": [
      {
        "t": "It is the first charge in any city, because `FIXED` runs before a normal filter.",
        "why": "Right. With a context filter on the city, the field shows November 20. Both dates are correct answers to different questions. Name the field for what it shows: \"First charge, any city\"."
      },
      {
        "t": "It is a bug in the data. D1 must have a charge in Fairfax on October 3 that nobody recorded.",
        "why": "The charge on October 3 was in another city. Nothing is missing."
      },
      {
        "t": "The dashboard is showing old data. Refresh the extract, and the date will change to November 20.",
        "why": "Fresh data would give the same date, because the calculation does not look at the filter."
      },
      {
        "t": "Change `MIN` to `MAX`, so that the field shows the newest charge in the city they picked.",
        "why": "That shows the last charge, not the first, and it would still ignore the city filter."
      }
    ],
    "a": 0,
    "e": "Tableau works through filters in a fixed order. `FIXED` comes before ordinary dimension filters and after context filters.",
    "src": "https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm",
    "from": [
      "bi-ae:ae-m02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-m03",
    "type": "mc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "stats",
      "metrics"
    ],
    "title": "Is the return rate really 1 in 3?",
    "scenario": "You report the share of new drivers who charge again within 30 days of their first charge. The data ends on November 20. A colleague says the rate is 1 in 3. Do you agree?",
    "exhibit": "driver | first charge | second charge\nD1     | 2026-10-03   | 2026-10-04\nD2     | 2026-10-03   | 2026-11-05\nD3     | 2026-11-02   | none yet",
    "options": [
      {
        "t": "No. D3 has not had 30 days yet, so leave D3 out for now. The rate so far is 1 in 2.",
        "why": "Right. D1 came back after 1 day. D2 came back after 33 days, which is too late. D3 still has until December 2, after the data ends."
      },
      {
        "t": "Yes. Three drivers started, and only D1 came back in time. Everyone who started has to be counted.",
        "why": "D3 may still come back in time. Counting D3 as a failure makes every recent month look worse than it is."
      },
      {
        "t": "No. D2 came back as well, so two of the three drivers returned, and the rate is 2 in 3.",
        "why": "D2 came back after 33 days. The definition says 30."
      },
      {
        "t": "No. Take out both D2 and D3, because neither of them came back in time. The rate is 1 in 1.",
        "why": "D2 had the full 30 days and did not come back in them. That is a real \"no\", and it has to count."
      }
    ],
    "a": 0,
    "e": "Report only the groups whose time is up, and show how many people are still waiting. With two drivers, draw no conclusion at all.",
    "basis": "original",
    "from": [
      "bi-ae:ae-m03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-m04",
    "type": "mc",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "bi",
      "modeling"
    ],
    "title": "The card says 13 open tickets. The team says 6",
    "scenario": "The table has one row per station and day, with the number of open tickets on that day. A Power BI card uses `SUM` and shows 13 for November. The operations team says 6 were open at the end of the month. Who is right, and what do you change?",
    "exhibit": "Date      S1   S2\nNov 28    3    1\nNov 29    2    1\nNov 30    2    4",
    "options": [
      {
        "t": "The team is right. Take the last day in the period, and add up the stations on that day: 2 + 4.",
        "why": "Right. An open ticket is still open the next day, so adding days counts it again. A level can be added across stations, and not across days."
      },
      {
        "t": "Both are right. 13 is the number of tickets that were open during the month, and 6 is the number at the end.",
        "why": "13 is not a number of tickets. A ticket that stayed open for three days was counted three times."
      },
      {
        "t": "The team is right. Use the average over the three days, because the number changes from day to day.",
        "why": "The average is 13 / 3 = 4.3. That can be useful, but the question is how many were open at the end."
      },
      {
        "t": "The card is right. The team forgot the tickets of the first two days, which also belong to November.",
        "why": "Those tickets are either closed or still in the number for November 30."
      }
    ],
    "a": 0,
    "e": "In DAX: find the last snapshot date in the period, then `CALCULATE` the sum for that date. Check that every station reported on that day. A station with a missing row drops out of the total.",
    "src": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
    "from": [
      "bi-ae:ae-m04"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-j01",
    "type": "judge",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "title": "Nobody told you the rule on AI tools",
    "scenario": "Your live SQL round starts in ten minutes. The email about it does not mention AI tools. The suggestions in your editor are switched on.",
    "options": [
      {
        "t": "Switch them off. Ask at the start: \"Do you allow AI suggestions or documentation in this round?\"",
        "why": "Best. You follow the stricter rule until you know. Employers differ: Datadog allows no AI in live rounds unless it says so in advance."
      },
      {
        "t": "Leave them on and say nothing. If a suggestion helps, it saves time for both of you, and the email named no rule.",
        "why": "Worst. If the rule is \"none\", this can end the process, and it looks like hiding."
      },
      {
        "t": "Leave them on, and mention at the end which lines were suggested to you.",
        "why": "Honest, but late. They have already judged code that they thought was yours."
      },
      {
        "t": "Switch them off and say nothing about it, because it is the safest way to behave.",
        "why": "Safe. But you may miss that they allow the documentation, or that they want to see how you use AI."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/",
    "from": [
      "bi-ae:ae-j01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-j02",
    "type": "judge",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "metrics",
      "reconcile"
    ],
    "title": "Two teams, one name, two numbers",
    "scenario": "Marketing counts anyone who opened the app as an \"active driver\": 12,400. Operations counts people who charged: 8,100. Both numbers are on the company dashboard under the same name. The CEO asks you which one is right.",
    "options": [
      {
        "t": "Say that both are right for their own purpose. Propose two names, one owner for the company number, and a line that shows how one leads to the other.",
        "why": "Best. It answers the question, ends the confusion, and nobody has to lose."
      },
      {
        "t": "Remove marketing's number from the dashboard today, and tell the CEO that 8,100 is the right one, because a driver who only opens the app does not bring in any money.",
        "why": "You may be right about the company number. But that choice belongs to the owners, and marketing finds out from a dashboard."
      },
      {
        "t": "Show the average of the two, 10,250, until the two teams have agreed on one definition.",
        "why": "Worst. That number counts nothing at all. Nobody can explain it or act on it."
      },
      {
        "t": "Ask both teams to agree, and leave the dashboard as it is until they have done that.",
        "why": "They do need to agree. Meanwhile the page still shows two numbers under one name. Rename them today."
      }
    ],
    "best": 0,
    "worst": 2,
    "src": "https://handbook.gitlab.com/handbook/company/kpis/",
    "from": [
      "bi-ae:ae-j02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-j03",
    "type": "judge",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "title": "The take-home data is broken",
    "scenario": "You are 30 minutes into a two-hour take-home. In 3% of the orders the customer is empty. The instructions say nothing about it, and they allow questions by email.",
    "options": [
      {
        "t": "Count the rows and their share of revenue, keep them under \"Unknown\", write that down, and send one short question while you go on.",
        "why": "Best. It is quick, it loses no money from the totals, and the reader can disagree with your choice."
      },
      {
        "t": "Delete the rows, because a clean table is what they asked for, and move on to the next step.",
        "why": "Worst if you do not mention it. Totals no longer match the raw data, and they may have broken it on purpose to see what you do."
      },
      {
        "t": "Stop, send a question, and wait for the answer before you do anything else.",
        "why": "A question is fine. Waiting is not: the answer may take a day, and most of the work does not depend on it."
      },
      {
        "t": "Spend the next hour finding out which customer each of these orders belongs to, with the names, dates and amounts in the other tables as clues.",
        "why": "Half of your time for 3% of the rows. Say what you would need to fix it, and go on."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://www.aced.io/blog/data-analyst-case-study-interview",
    "from": [
      "bi-ae:ae-j03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rk-01",
    "type": "rank",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "pipelines",
      "reconcile"
    ],
    "title": "Revenue dropped 40% overnight",
    "scenario": "It is 8:15. Yesterday's revenue is 40% below normal on the executive dashboard. The CEO presents at 10:00. Put your steps in order.",
    "items": [
      {
        "t": "Check when the last load finished, and whether every source arrived.",
        "why": "Late data is the most common harmless cause, and it takes a minute to check."
      },
      {
        "t": "Compare yesterday's number of rows with the same weekday in past weeks, station by station.",
        "why": "Still cheap. It shows where something is missing."
      },
      {
        "t": "Tell the CEO's team that the number may be wrong, and when they will hear from you again.",
        "why": "Early, before you know the cause. Otherwise someone copies the number into a slide."
      },
      {
        "t": "Split the number: one city at zero suggests a feed, all cities down by the same share suggests a change in the logic.",
        "why": "Now you know where to look."
      },
      {
        "t": "Look at what was changed yesterday, in the code and in the source systems.",
        "why": "A change on the same day is a strong hint."
      },
      {
        "t": "Compare with a second source, such as the payment provider's total.",
        "why": "It settles whether the data is wrong or business was really down."
      },
      {
        "t": "Fix and reload, or give the CEO the last good number with its date.",
        "why": "Decide in time, so that there is something to present at 10:00."
      },
      {
        "t": "Write down the cause, the effect and the new check, with an owner and a date.",
        "why": "Afterward, so that it does not happen again."
      }
    ],
    "e": "Go from cheap checks to costly ones, and warn people early. This order puts the warning after two quick checks, about ten minutes in. Warning them first is fine as well. Warning them last is not.",
    "basis": "original",
    "from": [
      "bi-ae:ae-rk-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rk-02",
    "type": "rank",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "title": "Two hours for a take-home",
    "scenario": "You have two hours for a take-home with four small tables and two questions. Put the work in order.",
    "items": [
      {
        "t": "Read the task twice, and list everything you have to hand in.",
        "why": "People lose points for things they forgot, and not only for things they got wrong."
      },
      {
        "t": "Look at each table: number of rows, what one row is, repeated keys, empty and odd values.",
        "why": "Every later step depends on this. Write down what you find."
      },
      {
        "t": "Write down the assumptions you need, with a count for each one.",
        "why": "Now, while you remember why."
      },
      {
        "t": "Build the answer to the first question, in small steps.",
        "why": "A finished first answer is worth more than two halves."
      },
      {
        "t": "Compare the totals with the raw tables.",
        "why": "Do it before you build on top of it."
      },
      {
        "t": "Build the second question on the same clean tables, and check that it adds up to the same total.",
        "why": "Two answers that agree are strong proof."
      },
      {
        "t": "Write the README: the answers first, then the problems and assumptions, then what you left out.",
        "why": "Many readers see only this page."
      },
      {
        "t": "Copy the project to a new folder, and run it with nothing but your own instructions.",
        "why": "If they cannot run it, they cannot score it."
      }
    ],
    "e": "Keep the last 30 minutes for the README and the clean run. If time is short, leave out a chart, and not the checks.",
    "basis": "original",
    "from": [
      "bi-ae:ae-rk-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-w01",
    "type": "write",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "reconcile",
      "birounds"
    ],
    "title": "Reply to an upset message about a wrong number",
    "scenario": "The finance controller writes: \"Your dashboard says $53,000 for October. We booked $49,000. I cannot use this. Which one is it?\"\n\nSo far you know that the dashboard includes $3,400 of sales tax. You have not found the other $600. Write the reply in under 100 words.",
    "checks": [
      {
        "label": "Says which number to use",
        "re": "(use|quote|report|go with)[^.]{0,40}49,?000|49,?000[^.]{0,40}(is right|is the right|to use|in the report)"
      },
      {
        "label": "Names the cause in plain words",
        "re": "tax"
      },
      {
        "label": "Gives its size",
        "re": "3,?400"
      },
      {
        "label": "Says what is still open",
        "re": "600"
      },
      {
        "label": "Says when you will write again",
        "re": "(by|before|at) \\d{1,2}([:.]\\d{2})? ?(a|p)\\.?m|by (noon|tomorrow|monday|tuesday|wednesday|thursday|friday|the end of)|tomorrow|this afternoon"
      },
      {
        "label": "No blame and no vague words",
        "not": "sync issue|looking into it|your mistake|you should have|as I said"
      },
      {
        "label": "Length between 40 and 110 words",
        "len": [
          40,
          110
        ]
      }
    ],
    "rubric": [
      "Is the number to use in the first two sentences?",
      "Would the controller understand every word?",
      "Did you admit what you do not know yet?"
    ],
    "model": "Hi Sam,\n\nPlease use your $49,000 in the report.\n\nOur dashboard includes sales tax, and your figure does not. That explains $3,400 of the $4,000 gap. I have not found the other $600 yet. I am comparing the two lists order by order, and I will write again by 3 p.m. tomorrow.\n\nI have added a note at the top of the dashboard that says the total includes tax.\n\nThank you for catching this.",
    "src": "https://www.kore1.com/tableau-developer-interview-questions/",
    "from": [
      "bi-ae:ae-w01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-w02",
    "type": "write",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "title": "Write the first lines of a README",
    "scenario": "You finished a take-home. Write the top of the README in 70 to 170 words. The reader has two minutes. Here are your notes:\n\n- Net revenue is $42.00: Ashburn $19.00, Reston $13.00, Fairfax $10.00.\n- By plan: Basic $23.80, Plus $8.20, unknown $10.00.\n- One session was in the file twice. I kept one row. Without that, energy would be 18 kWh too high, and net revenue $7.20 too high.\n- One driver has no plan. I put their $10.00 under \"Unknown\".\n- Refunds reduce the revenue of the session they belong to.\n- It runs with one command: `dbt build`.\n- With more time, I would add a check on the total.",
    "checks": [
      {
        "label": "Gives the total",
        "re": "\\$?42(\\.00)?"
      },
      {
        "label": "Gives the answer by city",
        "re": "ashburn[\\s\\S]*19"
      },
      {
        "label": "Gives the answer by plan",
        "re": "basic[\\s\\S]*23\\.8"
      },
      {
        "label": "Says how to run it",
        "re": "dbt build"
      },
      {
        "label": "Names the repeated session and its effect",
        "re": "(twice|duplicate|repeated)[\\s\\S]*18"
      },
      {
        "label": "Names the driver without a plan",
        "re": "unknown"
      },
      {
        "label": "Says how refunds are treated",
        "re": "refund"
      },
      {
        "label": "Says what comes next",
        "re": "(with more time|next|would add)"
      },
      {
        "label": "Length between 60 and 190 words",
        "len": [
          60,
          190
        ]
      }
    ],
    "rubric": [
      "Do the answers come before the method?",
      "Does every assumption have an effect or a count?",
      "Could a stranger run it with only these lines?"
    ],
    "model": "Net revenue is $42.00.\n\nBy city: Ashburn $19.00, Reston $13.00, Fairfax $10.00.\nBy plan at the time of the charge: Basic $23.80, Plus $8.20, Unknown $10.00.\n\nHow to run it: `dbt build`. It builds the tables and runs the tests.\n\nWhat I found in the data, and what I did:\n1. One session is in the file twice. I kept one row. Otherwise energy would be 18 kWh too high, and net revenue $7.20 too high.\n2. One driver has no plan. I kept their $10.00 under \"Unknown\", so both answers add up to the same total.\n\nAssumption: a refund reduces the revenue of the session it belongs to. There is no refund date, so I could not count refunds by the day they were paid.\n\nWith more time, I would add a test that compares the total with the raw fees.",
    "basis": "original",
    "from": [
      "bi-ae:ae-w02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);
