// Term cards, primary topic Data modeling. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "star-schema",
    "term": "Star schema",
    "full": "",
    "topic": "modeling",
    "match": [
      "star schema",
      "star schemas"
    ],
    "short": "A design where one fact table sits in the center and joins directly to its dimension tables.",
    "more": "Fact tables hold measurements and dimension keys; dimension tables hold descriptive attributes used to filter and group. Microsoft calls it the recommended design for a Fabric Warehouse and a prerequisite for enterprise Power BI semantic models. A schema often has several fact tables, so several stars.",
    "ex": "`fact_sales` joins to `dim_date`, `dim_product`, `dim_customer`, and `dim_store`, each with one join.",
    "vs": "A 3NF operational model is normalized to cut repeated data for writes; a star denormalizes dimensions so analytic queries need fewer joins.",
    "test": "Say that dimensions are for filtering and grouping and facts are for summarizing, and that a star needs fewer joins than a normalized model.",
    "see": [
      "fact-grain",
      "snowflake-dimension",
      "conformed-dimension",
      "fact-table",
      "dimension-table"
    ],
    "topics": [
      "modeling",
      "bi"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:star-schema",
      "analyst-prep:star-schema"
    ],
    "also": [
      {
        "from": "analyst-prep:star-schema",
        "term": "star schema",
        "short": "A model with a central fact table joined to dimension tables, one relationship per dimension.",
        "ex": "Transactions (fact) joined to Date, Customer, and Merchant (dimensions).",
        "vs": "A single wide flat table is simpler but slower and harder to filter correctly in Power BI.",
        "test": "Microsoft's Power BI guidance recommends a star schema."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "dimensional-four-step",
    "term": "Four-step dimensional design process",
    "full": "",
    "topic": "modeling",
    "match": [
      "four-step dimensional design",
      "four step design process",
      "four-step design process"
    ],
    "short": "Kimball's order of design decisions: business process, grain, dimensions, facts.",
    "more": "The decisions are made in collaborative modeling sessions that weigh business needs against source data realities. After them, the team sets table and column names, sample values, and business rules.",
    "ex": "Process: retail sales. Grain: one row per product scanned on a sales transaction. Dimensions: date, product, store, cashier. Facts: quantity, sales amount.",
    "vs": "",
    "test": "Name the steps in order and explain that grain comes second because dimensions and facts must match it.",
    "see": [
      "fact-grain",
      "bus-matrix",
      "star-schema"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:dimensional-four-step"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "fact-grain",
    "term": "Grain",
    "full": "",
    "topic": "modeling",
    "match": [
      "grain",
      "fact table grain",
      "atomic grain",
      "declare the grain",
      "mixed grain"
    ],
    "short": "The exact statement of what one fact table row represents.",
    "more": "Kimball treats declaring the grain as the most important design step. Atomic grain, the lowest level a process captures, answers the widest range of questions. Different grains must not be mixed in one fact table.",
    "ex": "Grain: one row per order line. Freight, an order-level charge, does not fit, so allocate it to lines or keep it out.",
    "vs": "Granularity in Microsoft docs means the same thing: the dimension key values decide it, for example month-level targets versus daily sales.",
    "test": "State the grain in one sentence before naming any column, and spot a header-level measure repeated on line rows.",
    "see": [
      "dimensional-four-step",
      "transaction-fact-table",
      "additive-fact",
      "sql-join",
      "fact-table"
    ],
    "topics": [
      "modeling",
      "sql",
      "design"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "bi-ae",
      "solutions"
    ],
    "from": [
      "data-ai-prep:fact-grain",
      "analyst-prep:grain"
    ],
    "local": true,
    "also": [
      {
        "from": "analyst-prep:grain",
        "term": "grain",
        "short": "What one row of a table represents.",
        "ex": "A loan snapshot table has a grain of one row per loan per month.",
        "vs": "Two tables of different grain joined on a repeated key produce duplicated totals.",
        "test": "State the grain of each table before writing a join."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "solutions": "more",
      "data-ai": "more",
      "analyst": "more"
    }
  },
  {
    "id": "transaction-fact-table",
    "term": "Transaction fact table",
    "full": "",
    "topic": "modeling",
    "match": [
      "transaction fact table",
      "transaction fact tables"
    ],
    "short": "A fact table with one row per measurement event at a point in space and time.",
    "more": "Rows exist only where an event happened. Atomic transaction grain gives the most dimensional detail and the most slicing. Microsoft notes the data is fully known on insert and does not change except to correct errors.",
    "ex": "One row per order line: `order_date_key`, `product_key`, `order_no`, `quantity`, `sales_amount`.",
    "vs": "A periodic snapshot has one row per period even when nothing happened; a transaction table has rows only for events.",
    "test": "Know that its measures are usually additive across every dimension and that it can be sparse.",
    "see": [
      "periodic-snapshot-fact",
      "accumulating-snapshot-fact",
      "fact-grain"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:transaction-fact-table"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "periodic-snapshot-fact",
    "term": "Periodic snapshot fact table",
    "full": "",
    "topic": "modeling",
    "match": [
      "periodic snapshot",
      "periodic snapshot fact table",
      "periodic snapshots"
    ],
    "short": "A fact table with one row per entity per standard period, such as day or month.",
    "more": "Each row summarizes the period, and the table is dense: a row exists for each period even with no activity. Measures such as balances are semi-additive across time.",
    "ex": "Daily inventory: one row per product per store per day with `on_hand_qty`.",
    "vs": "A transaction table stores the movements; the snapshot stores the level at the end of each period.",
    "test": "Explain why you cannot sum a balance across days and when a snapshot is cheaper than storing millions of movements.",
    "see": [
      "semi-additive-fact",
      "transaction-fact-table",
      "accumulating-snapshot-fact"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:periodic-snapshot-fact"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "accumulating-snapshot-fact",
    "term": "Accumulating snapshot fact table",
    "full": "",
    "topic": "modeling",
    "match": [
      "accumulating snapshot",
      "accumulating snapshot fact table",
      "accumulating snapshots"
    ],
    "short": "A fact table with one row per process instance that is updated as the process reaches each milestone.",
    "more": "It fits processes with a defined start, standard steps, and a defined end. It has one date key per milestone, lag measures, and milestone counters. Unreached milestones point to an N/A dimension row.",
    "ex": "Order fulfillment: `order_date_key`, `ship_date_key`, `deliver_date_key`, `days_to_ship`.",
    "vs": "Transaction and periodic snapshot rows are not updated after load; accumulating snapshot rows are updated.",
    "test": "Pick it when the question is about durations between milestones or work stuck at a step.",
    "see": [
      "transaction-fact-table",
      "role-playing-dimension",
      "degenerate-dimension"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:accumulating-snapshot-fact"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "factless-fact-table",
    "term": "Factless fact table",
    "full": "",
    "topic": "modeling",
    "match": [
      "factless fact table",
      "factless fact tables",
      "coverage table"
    ],
    "short": "A fact table with dimension keys and no numeric measures.",
    "more": "It records dimensional entities coming together, such as a student attending a class; counting rows gives the measure. A coverage table lists all events that could happen, so subtracting actual events shows what did not happen.",
    "ex": "`fact_promo_coverage(date_key, product_key, store_key, promo_key)` minus sales rows gives promoted products that did not sell.",
    "vs": "A bridge table also has only keys, but it links two dimensions rather than recording events. Power BI guidance calls a many-to-many bridge a factless fact table.",
    "test": "Use it to answer what did not happen, not by inserting zero rows into a sales fact.",
    "see": [
      "bridge-table",
      "transaction-fact-table",
      "star-schema"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:factless-fact-table"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "additive-fact",
    "term": "Additive fact",
    "full": "",
    "topic": "modeling",
    "match": [
      "additive fact",
      "additive facts",
      "additive measure",
      "additive measures"
    ],
    "short": "A measure that can be summed across every dimension of its fact table.",
    "more": "It is the most flexible kind of measure. Quantity and sales revenue are additive, provided revenue is in one currency.",
    "ex": "`SUM(quantity)` by any mix of date, product, and store is valid.",
    "vs": "Semi-additive facts sum across some dimensions only; non-additive facts sum across none.",
    "test": "Prefer storing additive components and computing ratios after aggregation.",
    "see": [
      "semi-additive-fact",
      "non-additive-fact",
      "fact-grain"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:additive-fact"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "semi-additive-fact",
    "term": "Semi-additive fact",
    "full": "",
    "topic": "modeling",
    "match": [
      "semi-additive",
      "semi-additive fact",
      "semi-additive facts",
      "semi-additive measure"
    ],
    "short": "A measure that can be summed across some dimensions but not all.",
    "more": "Balances are the standard case: they add across accounts or products on one date but not across dates. Microsoft also lists revenue with a currency key, which cannot be summed across currencies.",
    "ex": "Sum all account balances on 2026-11-30 is valid; sum of 30 daily balances for one account is not.",
    "vs": "A non-additive fact cannot be summed across any dimension.",
    "test": "Spot `SUM(balance)` over a month and say what to use instead, such as the period-end value.",
    "see": [
      "periodic-snapshot-fact",
      "additive-fact",
      "non-additive-fact"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:semi-additive-fact"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "non-additive-fact",
    "term": "Non-additive fact",
    "full": "",
    "topic": "modeling",
    "match": [
      "non-additive",
      "non-additive fact",
      "non-additive facts",
      "non-additive measure"
    ],
    "short": "A measure, such as a ratio, rate, or unit price, that cannot be summed across any dimension.",
    "more": "Store the additive parts and compute the ratio after summing them, often in the BI layer. Non-additive measures can still use count, min, max, or average.",
    "ex": "Store `discount_amount` and `sales_amount`; compute `SUM(discount_amount) / SUM(sales_amount)`.",
    "vs": "Averaging a per-row ratio weights every row equally, which is not the same as the ratio of the sums.",
    "test": "Say you would store the numerator and denominator, not the percentage.",
    "see": [
      "additive-fact",
      "semi-additive-fact",
      "fact-grain"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:non-additive-fact"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "surrogate-key",
    "term": "Surrogate key",
    "full": "",
    "topic": "modeling",
    "match": [
      "surrogate key",
      "surrogate keys"
    ],
    "short": "A meaningless integer key generated in the warehouse as the dimension's primary key.",
    "more": "Kimball assigns them in sequence starting at 1. They isolate the warehouse from source keys, combine sources without clashes, replace multi-column natural keys, and allow type 2 history. The date dimension is the exception and may use a meaningful key.",
    "ex": "`customer_sk = 245` for the current version of natural key `C9`.",
    "vs": "A natural key comes from the source system and repeats across type 2 versions.",
    "test": "Explain why a natural key cannot be the primary key of a type 2 dimension.",
    "see": [
      "natural-key",
      "scd-type-2",
      "date-dimension"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:surrogate-key"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "natural-key",
    "term": "Natural key",
    "full": "",
    "topic": "modeling",
    "match": [
      "natural key",
      "natural keys",
      "business key",
      "business keys"
    ],
    "short": "The identifier from the source system, kept in the dimension to link rows back to the source.",
    "more": "It is also called a business key, and its values may mean something to users. Keys from different sources may clash or be poorly administered.",
    "ex": "`EmployeeID = 'E1042'` stored next to `Salesperson_SK`.",
    "vs": "A surrogate key is generated in the warehouse and is the primary key; the natural key is an attribute.",
    "test": "Know that ETL uses the natural key to look up the surrogate key when loading facts.",
    "see": [
      "surrogate-key",
      "scd-type-2",
      "late-arriving-fact"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:natural-key"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "date-dimension",
    "term": "Date dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "date dimension",
      "calendar dimension",
      "calendar date dimension"
    ],
    "short": "A dimension with one row per calendar day and attributes such as month, fiscal period, and holiday flag.",
    "more": "It is attached to nearly every fact table. Its key is often an integer in `YYYYMMDD` form, the accepted exception to meaningless keys. Time of day belongs in a separate time dimension, not in the date grain.",
    "ex": "`date_key = 20261216`, `month_name = 'December'`, `is_holiday = 0`.",
    "vs": "A time-of-day dimension has one row per minute or second and its own key in the fact table.",
    "test": "Say why holiday and fiscal logic is looked up in the dimension, not computed in SQL.",
    "see": [
      "role-playing-dimension",
      "conformed-dimension",
      "surrogate-key"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:date-dimension"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "degenerate-dimension",
    "term": "Degenerate dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "degenerate dimension",
      "degenerate dimensions"
    ],
    "short": "A dimension key, such as an order or invoice number, stored in the fact table with no dimension table.",
    "more": "At line grain, the header's descriptive keys move onto each line, so the order number has nothing left to describe. It is common in transaction and accumulating snapshot tables.",
    "ex": "`order_no` on `fact_order_line` lets you group lines by order.",
    "vs": "A junk dimension is a real table of flags with a key; a degenerate dimension has no table.",
    "test": "Explain why the order number stays in the fact table rather than becoming its own dimension.",
    "see": [
      "junk-dimension",
      "transaction-fact-table",
      "fact-grain"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:degenerate-dimension"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "junk-dimension",
    "term": "Junk dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "junk dimension",
      "junk dimensions",
      "transaction profile dimension"
    ],
    "short": "One dimension that combines many small, low-cardinality flags and indicators.",
    "more": "It replaces many tiny dimensions with one key in the fact table. Kimball says it holds only the combinations that occur; Microsoft describes it as typically the Cartesian product of the values.",
    "ex": "`dim_order_profile(profile_key, is_gift, is_rush, payment_type, channel)`.",
    "vs": "A degenerate dimension is a single identifier with no table; a junk dimension is a table of unrelated flags.",
    "test": "Propose it when a design has many one-column dimensions.",
    "see": [
      "degenerate-dimension",
      "star-schema",
      "surrogate-key"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:junk-dimension"
    ],
    "imp": {
      "bi-ae": "skip",
      "data-ai": "skip"
    }
  },
  {
    "id": "role-playing-dimension",
    "term": "Role-playing dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "role-playing dimension",
      "role-playing dimensions",
      "role playing dimension"
    ],
    "short": "One physical dimension referenced several times by a fact table, once per role.",
    "more": "Kimball says each foreign key should point to a separate view with unique column names. Power BI allows only one active relationship between two tables, so it often uses one table per role.",
    "ex": "`dim_date` used as order date and ship date; an airport dimension used as departure and arrival airport.",
    "vs": "A conformed dimension is shared across fact tables; a role-playing dimension is reused within one fact table.",
    "test": "Explain why one join with OR across both keys is wrong.",
    "see": [
      "date-dimension",
      "conformed-dimension",
      "accumulating-snapshot-fact"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:role-playing-dimension"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "conformed-dimension",
    "term": "Conformed dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "conformed dimension",
      "conformed dimensions"
    ],
    "short": "A dimension with the same column names and values, shared by several fact tables.",
    "more": "It is defined once with data governance and reused. Because the attributes match, results from separate fact tables line up on the same rows in a drill-across report.",
    "ex": "`dim_product` used by both `fact_sales` and `fact_inventory`, so sales and stock line up by product.",
    "vs": "A role-playing dimension is used several times within one fact table.",
    "test": "Explain how conformed dimensions let you compare two business processes in one report.",
    "see": [
      "bus-matrix",
      "star-schema",
      "role-playing-dimension"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:conformed-dimension"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "bus-matrix",
    "term": "Bus matrix",
    "full": "Enterprise data warehouse bus matrix",
    "topic": "modeling",
    "match": [
      "bus matrix",
      "enterprise data warehouse bus matrix"
    ],
    "short": "A grid with business processes as rows and dimensions as columns that shows which dimensions each process uses.",
    "more": "Reading a column shows where a dimension must be conformed across processes. Teams build one row at a time. A detailed version lists fact tables, grain, and facts per process.",
    "ex": "Rows: orders, shipments, inventory. Columns: date, product, customer, warehouse.",
    "vs": "",
    "test": "Use it to plan conformed dimensions and the order of delivery.",
    "see": [
      "conformed-dimension",
      "dimensional-four-step",
      "fact-grain"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:bus-matrix"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "snowflake-dimension",
    "term": "Snowflake dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "snowflake dimension",
      "snowflaked dimension",
      "snowflake schema",
      "snowflaking"
    ],
    "short": "A dimension normalized into several related tables, one per hierarchy level.",
    "more": "It represents hierarchies accurately but is harder for users to navigate and can slow queries. A flattened dimension holds the same information. Microsoft lists exceptions: an extremely large dimension, keys for higher-grain facts, or history at a higher level.",
    "ex": "`product` to `subcategory` to `category` as three tables instead of one `dim_product`.",
    "vs": "An outrigger is one dimension referenced by another, such as geography used by customer; a snowflake normalizes a whole hierarchy.",
    "test": "Explain why Kimball denormalizes: usability and fewer joins, at small storage cost.",
    "see": [
      "star-schema",
      "conformed-dimension",
      "bridge-table"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snowflake-dimension"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "bridge-table",
    "term": "Bridge table",
    "full": "",
    "topic": "modeling",
    "match": [
      "bridge table",
      "bridge tables",
      "multivalued dimension",
      "bridging table"
    ],
    "short": "A table that resolves a many-to-many relationship between a fact and a dimension or between two dimensions.",
    "more": "It has one row per member of each group. When the bridge links type 2 dimensions, such as accounts and customers, it needs effective and expiration timestamps, and queries constrain it to one point in time.",
    "ex": "`bridge_account_customer(account_key, customer_key, effective_ts, expiration_ts)`.",
    "vs": "A factless fact table records events; a bridge records relationships. Power BI guidance treats a bridge as a factless fact table.",
    "test": "Know that joining through a bridge repeats a fact once per group member, so totals can double count.",
    "see": [
      "factless-fact-table",
      "scd-type-2",
      "snowflake-dimension"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:bridge-table"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "slowly-changing-dimension",
    "term": "Slowly changing dimension",
    "full": "",
    "topic": "modeling",
    "match": [
      "slowly changing dimension",
      "slowly changing dimensions",
      "SCD type 1",
      "type 1 SCD",
      "SCD type 3",
      "SCD type 6",
      "Type 2"
    ],
    "short": "A dimension design that decides, attribute by attribute, how a changed source value is stored.",
    "more": "Type 0 keeps the original value. Type 1 overwrites and loses history. Type 2 adds a new row. Type 3 adds a column for the prior value. Type 4 moves fast-changing attributes to a mini-dimension. Type 6 adds a current type 1 column to type 2 rows.",
    "ex": "Email address: type 1. Sales region for historical reports: type 2. Original credit score: type 0.",
    "vs": "A rapidly changing attribute, such as a stock price, belongs in a fact table or mini-dimension.",
    "test": "Pick the type from the business question, and know that one dimension can mix types per column.",
    "see": [
      "scd-type-2",
      "snapshot-type-2-columns",
      "surrogate-key",
      "dimension-table"
    ],
    "topics": [
      "modeling",
      "bi"
    ],
    "roles": [
      "data-ai",
      "analyst",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:slowly-changing-dimension",
      "analyst-prep:scd"
    ],
    "local": true,
    "also": [
      {
        "from": "analyst-prep:scd",
        "term": "slowly changing dimension",
        "short": "A way to handle dimension attributes that change. Type 1 overwrites; Type 2 adds a new row per version.",
        "ex": "A customer moves: Type 2 adds a row with a new surrogate key and start and end dates.",
        "vs": "Type 1 is simpler but rewrites history.",
        "test": "Ask whether reports must show the value as of the transaction date."
      }
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "scd-type-2",
    "term": "SCD type 2",
    "full": "Slowly changing dimension type 2",
    "topic": "modeling",
    "match": [
      "SCD type 2",
      "type 2 SCD",
      "type 2 dimension",
      "SCD2"
    ],
    "short": "A slowly changing dimension that adds a new row with a new surrogate key each time a tracked attribute changes.",
    "more": "Each row has an effective date, an end date, and a current flag. A change expires the current row and inserts a new one. Facts get the key of the version in effect on the event date.",
    "ex": "C9 Retail 2025-01-01 to 2026-03-15 (key 101); C9 Business 2026-03-15 to 9999-12-31 (key 245, current).",
    "vs": "Type 1 overwrites the row and restates history; type 2 keeps each version.",
    "test": "Write the lookup: natural key matches and event date falls between effective and end date.",
    "see": [
      "slowly-changing-dimension",
      "surrogate-key",
      "late-arriving-fact"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:scd-type-2"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "late-arriving-fact",
    "term": "Late-arriving fact",
    "full": "",
    "topic": "modeling",
    "match": [
      "late-arriving fact",
      "late arriving fact",
      "late-arriving facts",
      "late-arriving dimension"
    ],
    "short": "A fact row that arrives after its dimensions have changed, so the current dimension rows no longer match its event date.",
    "more": "Look up the dimension keys that were in effect when the event happened. The reverse case, a late-arriving dimension, loads the fact against a placeholder row that is overwritten with type 1 when the real details arrive.",
    "ex": "A February sale arriving in December gets customer key 101, not current key 245.",
    "vs": "A late-arriving dimension is when the fact arrives before its dimension row exists.",
    "test": "Say why `is_current = 'Y'` is the wrong lookup for an old event.",
    "see": [
      "scd-type-2",
      "natural-key",
      "surrogate-key"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:late-arriving-fact"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "snapshot-type-2-columns",
    "term": "dbt snapshot validity columns",
    "full": "",
    "topic": "modeling",
    "match": [
      "dbt_valid_from",
      "dbt_valid_to",
      "dbt_valid_to_current"
    ],
    "short": "A dbt resource that records type 2 history of a mutable source table.",
    "more": "Since dbt v1.9 snapshots are configured in YAML with `relation`, `unique_key`, and `strategy`. dbt adds `dbt_valid_from`, `dbt_valid_to`, `dbt_scd_id`, and `dbt_updated_at`; `dbt_valid_to` is NULL for current rows unless `dbt_valid_to_current` is set. The timestamp strategy uses `updated_at`; the check strategy compares `check_cols`.",
    "ex": "`strategy: timestamp` with `updated_at: updated_at`; current rows `where dbt_valid_to is null`.",
    "vs": "A dbt incremental model appends or merges rows; a snapshot keeps every version with validity dates.",
    "test": "Know that a snapshot only sees state at run time, so several changes between runs become one version.",
    "see": [
      "scd-type-2",
      "slowly-changing-dimension",
      "natural-key"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:snapshot-type-2-columns"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "scd-type-1",
    "term": "SCD type 1",
    "full": "Slowly changing dimension type 1",
    "topic": "modeling",
    "match": [
      "type 1"
    ],
    "local": true,
    "short": "Overwrite the old value. No history is kept.",
    "more": "Right for corrections, such as a misspelled name. It also changes how old reports look.",
    "ex": "A customer moves from West to Central, and last year's sales move with them.",
    "vs": "Type 2 adds a new row and keeps the old one.",
    "test": "Ask: when this column changes, should old reports change too?",
    "see": [
      "scd-type-2",
      "slowly-changing-dimension",
      "as-reported-restated"
    ],
    "topics": [
      "modeling",
      "reconcile"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-scd-type-1"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "scd-type-3",
    "term": "SCD type 3",
    "full": "Slowly changing dimension type 3",
    "topic": "modeling",
    "match": [
      "type 3"
    ],
    "local": true,
    "short": "Keep the old value in an extra column next to the new one.",
    "more": "It usually holds one step of history, because every further step needs another column. Kimball calls it infrequent.",
    "ex": "Columns `region` and `previous_region`, after a planned change of sales regions.",
    "vs": "Type 2 keeps every step, in rows.",
    "test": "Use it when people want old and new side by side for one planned change.",
    "see": [
      "scd-type-2",
      "slowly-changing-dimension"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-scd-type-3"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "half-open-range",
    "term": "Half-open range",
    "full": "",
    "topic": "modeling",
    "match": [
      "half-open",
      "half-open range"
    ],
    "short": "A date range that includes the start and leaves out the end.",
    "more": "Each moment then falls into exactly one version or one month.",
    "ex": "`d >= valid_from AND (d < valid_to OR valid_to IS NULL)`",
    "vs": "`BETWEEN` includes both ends, so a change day that is in both rows matches two versions.",
    "test": "Use it for months on a timestamp, and for type 2 joins when the old row ends on the day the new one starts. If it ends the day before, include the end.",
    "see": [
      "scd-type-2"
    ],
    "topics": [
      "modeling",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-half-open-range"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "drill-across",
    "term": "Drilling across",
    "full": "",
    "topic": "modeling",
    "match": [
      "drill across",
      "drilling across"
    ],
    "short": "Comparing two fact tables by totaling each one first, then joining the totals.",
    "more": "It works only when both facts share the same dimension, such as station.",
    "ex": "Sessions per station and tickets per station, joined on the station.",
    "vs": "Joining the two fact tables directly pairs every row with every other row.",
    "test": "Total first, join second.",
    "see": [
      "conformed-dimension",
      "join-fan-out"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-drill-across"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "wide-table",
    "term": "One wide table",
    "full": "",
    "topic": "modeling",
    "match": [
      "wide table",
      "wide tables",
      "one big table"
    ],
    "short": "One table with everything a report needs already joined in.",
    "more": "Easy to read and fast for one purpose. It has one grain, and descriptions are copied onto every row.",
    "ex": "One row per session, with the station's name, city and number of ports.",
    "vs": "A star keeps each description once, in its dimension.",
    "test": "Say that you keep the star as the base and build wide tables from it.",
    "see": [
      "star-schema"
    ],
    "topics": [
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-wide-table"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
