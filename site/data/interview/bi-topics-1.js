// BI and analytics engineering interview guide, part 3: SQL, numbers that must agree, data models and metrics.
// why: the evidence behind the tag. more: level 2. deep: level 3. In more, an item is a text, a list, a table or a code block.
(function () {
  var G = window.INTERVIEW.bi;
  G.topicGroups = [
    { id: "sql", title: "SQL and numbers that must agree" },
    { id: "model", title: "Data models and metrics" },
    { id: "dbt", title: "dbt, checks and code" },
    { id: "tools", title: "BI tools and dashboards" },
    { id: "case", title: "Cases, statistics and AI" },
    { id: "rounds", title: "The rounds themselves" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "sql", group: "sql", imp: "more", title: "SQL for analytics",
      why: "SQL is in 43 of the 46 postings in our count. Amazon's online assessment has two SQL parts [[amazon-bie]], and its prep video lists joins, unions, `WHERE` and `HAVING`, window functions and CTEs [[amazon-bie-video]]. Candidates report SQL rounds at DoorDash, Alma, Coinbase and Anduril [[c-doordash c-alma c-coinbase c-anduril]].",
      what: "Decide what one row should mean. Get each table to that level. Then join, then add up, then check the total.",
      more: [
        [
          "**`WHERE` and `HAVING`.** `WHERE` filters rows before grouping. `HAVING` filters groups after. [[pg-select]]",
          "**`LEFT JOIN` and `WHERE`.** If you filter on the right-hand table in `WHERE`, rows with no match disappear. Put that filter in the `ON` clause. With the example data and a date filter, the first way kept 1 station and the second kept all 3 (tested).",
          "**Ranking.** `ROW_NUMBER` gives every row its own number. `RANK` gives ties the same number and leaves gaps. `DENSE_RANK` gives ties the same number with no gaps. [[pg-window]]",
          "**Counting.** `COUNT(*)` counts rows. `COUNT(column)` skips nulls. [[pg-agg]]",
          "**Rates.** Add up the top, add up the bottom, then divide. [[kb-additive]] Fees per kWh is 0.4818 that way. Averaging the three city rates gives 0.454, which is wrong for the network (tested).",
          "**Composite keys.** In the fee lines, `session_id` repeats for three sessions. `session_id` together with `fee_type` never repeats (tested). Before you join, say which columns make a row unique. Amazon names composite keys and temp tables as things you may be asked to talk about. [[amazon-bie]]",
          "**CTE or temp table?** A CTE lives for one query. A temp table lasts until your session ends, [[pg-temp]] so use one when several queries need the same heavy step."
        ],
        { title: "Total the fees first, then join (tested)", code: [
            "with fees as (",
            "    select session_id, sum(amount) as fees",
            "    from session_fees",
            "    group by session_id",
            ")",
            "select s.station_id,",
            "       sum(s.kwh)               as kwh,",
            "       sum(coalesce(f.fees, 0)) as fees",
            "from sessions s",
            "left join fees f on f.session_id = s.session_id",
            "group by s.station_id;"
          ].join("\n"), note: "Joined directly, six sessions became nine rows. Sessions 101, 103 and 105 each have two fee lines, so their 40 kWh were counted twice, and the total went from 110 to 150 kWh. With the fees added up first: S1 60 kWh and $32, S2 35 kWh and $15, S3 15 kWh and $6." }
      ],
      breaks: [
        "**\"Add `DISTINCT`.\"** It covers up the wrong join.",
        "**\"A `LEFT JOIN` always keeps every row.\"** Not after a `WHERE` filter on the right-hand table.",
        "**\"Average the monthly rates.\"** A small month then counts as much as a big one.",
        "**\"It ran, so it is right.\"** Compare it with a control total."
      ],
      checks: [
        "**Grain:** What one row in a table stands for. [[kb-grain]]",
        "**Fan-out:** A join that repeats rows because the other table has several matches, so sums come out too high. [[lk-sym]]",
        "**CTE:** A named query at the top of a larger query, written with `WITH`. [[pg-select]]",
        "**Window function:** A calculation across rows related to the current row. [[pg-window]]",
        "**Control total:** A number you trust from the source that your result must match.",
        "**Composite key:** Two or more columns that together identify one row, such as session and fee type. [[pg-constr]]",
        "**Temp table:** A table that lasts only for your session, so several queries can use it. [[pg-temp]]",
        "**Date spine:** A table with one row per date, so days with no activity still show up. [[dbt-utils]]"
      ],
      next: [
        { q: "Why not use `SELECT DISTINCT`?",
          a: "It hides the repeated rows without fixing the join. It can also delete real repeats: `SUM(DISTINCT kwh)` over the whole example gives 100, not 110, because two sessions both have 10 kWh (tested)." },
        { q: "What if two rows tie for latest?",
          a: "Add a second sort column, such as load time, so the result is the same every run." },
        { q: "How do you check it?",
          a: "Compare row counts before and after each join, then compare one total with the source." }
      ],
      q: "How do you write SQL you can trust?",
      a: "I start with the grain, which means what one row of the result should be. Say I need energy and fees by station. Sessions have one row per charge, but fees can have several rows per charge. If I join first and add up after, the energy gets counted once per fee line. So I total the fees to one row per session, then join, then group by station. Then I check it. The energy total in my result should match the energy total straight from the sessions table. I also look for rows the join dropped, and for nulls in the join key. I write it in named steps, so someone else can run each step alone. If people rely on the number, I turn that check into a test that runs every day.",
      short: "I start with the grain, meaning what one row of the result should be. I bring each table to that level before I join, so a charging session's energy is not counted once per fee line. Then I check that my total matches the source table, and look for rows the join dropped. If people rely on the number, that check becomes a daily test.",
      points: ["**Grain first.** Say what one row of the result means before writing anything.", "**Total, then join.** Bring fees to one row per session first, or energy is counted once per fee line.", "**Check the total.** Compare it with the source table, and look for dropped rows and null join keys.", "**Daily test.** If people rely on the number, turn the check into a test that runs every day."],
      basis: "know",
      s: "kb-grain lk-sym",
      deep: [
        "**`LAG`** looks back one row by default and returns null when there is no earlier row. [[pg-window]] It looks back one row, not one month, so a missing month gives a wrong comparison. See the exercise \"Month over month with a missing month\".",
        "**A key may not be enforced.** Amazon Redshift treats primary keys as hints for its planner. If a key is not really unique, even `SELECT DISTINCT` might return repeats. [[rs-keys]] Test keys yourself.",
        "**Distinct counts do not add up over time.** The example has 2 drivers in October and 3 in November, but 3 in total, not 5 (tested)."
      ] },
    { id: "reconcile", group: "sql", imp: "more", title: "When two numbers disagree",
      why: "67% of postings ask for data quality or validation, and 13 of 46 name reconciling numbers (our count). One hiring manager plants broken joins in the analyst homework and watches \"whether they notice\" [[i-trustwill]]. In a vendor's count of 186 data analyst interviews, data quality came up in 48%, ahead of SQL at 34% [[v-ma-da]].",
      what: "Do not guess the cause. Agree what each number means, then compare the two lists row by row and put a dollar amount on every cause.",
      more: [
        "Data quality checks run every day. This topic is about the live question: two reports should match, and they do not.",
        { head: ["Cause", "What it looks like", "How to test it"],
          rows: [
            [
              "Different definition",
              "A steady gap, about the same share each month",
              "Rebuild your number with their rule"
            ],
            [
              "Different date",
              "The orders that only one side has are from the first or last days of the month. Daily totals can differ on any day",
              "Match by ID, then read both dates"
            ],
            ["Time zone", "Evening rows land on the next day", "Recount using their time zone"],
            [
              "Different rows",
              "Test accounts, canceled orders, deleted rows",
              "List IDs that are in one and not in the other"
            ],
            [
              "Join repeats rows",
              "Yours is higher, and some IDs appear twice",
              "Count rows before and after each join"
            ],
            ["Join drops rows", "Yours is lower, and the missing IDs share something", "Count keys with no match"],
            ["Pulled at different times", "The gap shrinks when both are rerun now", "Rerun both, minutes apart"],
            ["Entered by hand", "A few round amounts with no order ID", "Ask finance for manual entries"]
          ] },
        { title: "The query that does most of the work (tested)",
          code: "with dash as (\n    select s.session_id, sum(f.amount) as dash_amount\n    from sessions s\n    join session_fees f on f.session_id = s.session_id\n    where s.started_on >= '2026-11-01' and s.started_on < '2026-12-01'\n    group by s.session_id\n),\nledger as (\n    select session_id, sum(amount) as ledger_amount\n    from ledger_entries\n    where posted_on >= '2026-11-01' and posted_on < '2026-12-01'\n    group by session_id\n)\nselect coalesce(d.session_id, l.session_id) as session_id,\n       d.dash_amount,\n       l.ledger_amount,\n       coalesce(d.dash_amount, 0) - coalesce(l.ledger_amount, 0) as gap\nfrom dash d\nfull outer join ledger l on l.session_id = d.session_id\nwhere coalesce(d.dash_amount, 0) <> coalesce(l.ledger_amount, 0)\norder by 1;",
          note: "Total each side to one row per ID first. Otherwise the comparison itself repeats rows." },
        "**A whole guide around it.** A US recruiting firm built its 2026 interview guides for BI analysts and Tableau developers around this one exercise [[k-bi k-tab]] (blogs only)."
      ],
      breaks: [
        "**\"It is probably timing.\"** That is a guess. Ask first, then show the amount.",
        "**\"Mine is right, I tested it.\"** Tests show that your logic runs, not that both teams mean the same thing.",
        "**\"I would change the dashboard to match.\"** Never change a published number quietly. Say what changed and why.",
        "**\"I would compare the totals again.\"** Totals hide causes that cancel. Go down to IDs."
      ],
      checks: [
        "**System of record:** The one system the company has agreed to trust for a number.",
        "**Reconciliation:** Explaining the gap between two numbers, piece by piece, until little is left.",
        "**Cut-off:** The rule for which day or month something belongs to.",
        "**Gross and net:** Before and after refunds, discounts, tax or freight.",
        "**As reported, as restated:** The number people saw at the time, and the number after later corrections.",
        "**Bridge:** A short table that walks from one number to the other, one cause per line.",
        "**Tolerance:** How big a gap you agree to ignore, decided before you look."
      ],
      next: [
        { q: "There is no shared ID.",
          a: "Compare by day and store, or by day and amount. Say that this is weaker, because two errors can cancel." },
        { q: "Finance says theirs is right.",
          a: "It may be, for their definition. The aim is to explain the gap, not to win." },
        { q: "The meeting is in an hour.",
          a: "Say which number to use now, what you know, what you do not, and when you will finish." },
        { q: "Your total is higher than the source system's. What could cause that, and how do you test it?", a: "Extra rows, or a wider definition. Most often a join repeats rows: count the rows before and after each join, and look for order IDs that appear twice. Next come tax, test accounts or canceled orders that the source leaves out: rebuild the total with its rule. Then dates: if the extra orders are all from the first or last days of the month, it is a cutoff or a time zone. Last comes timing: if the gap shrinks when both run now, one side was loaded later. [[postgresql-queries-table-expressions]]" },
        { q: "The gap is only 1%. Do you stop there?", a: "Not yet. I check whether it is one small cause, or two big ones that cancel out. Then I compare it with the tolerance that we agreed on. If the causes are small and known, I write them down and stop. A gap that grows each month is a difference in the rules, and it will not stay at 1%." }
      ],
      q: "Your dashboard and finance disagree. What do you do?",
      a: "First I ask questions, because I do not know yet who is right. What does each number include: refunds, tax, discounts? Which date does each one use, and in which time zone? When was each one pulled? Which system have we agreed to trust? Then I fix one period and compare the two at the lowest level both have, usually the order ID. That gives me three lists: rows only in mine, rows only in theirs, and rows in both with different amounts. Each list usually has one cause, so I put a dollar figure on each. I stop when the causes add up to the gap, and I say what is still open. Then I write to both teams: the right figure, why the two differ, and which one to use. If the gap will come back, I add a daily check.",
      short: "I do not guess who is right. I first ask what each number includes, which date and time zone it uses, and when it was pulled. Then I compare one period, usually by order ID: rows only in mine, rows only in theirs, and rows with different amounts. I put a dollar figure on each cause until they add up to the gap, and tell both teams which number to use.",
      points: ["**Questions first.** Ask what each number includes, which date and time zone it uses, and when it was pulled.", "**Three lists.** Fix one period and compare, usually by order ID: only in mine, only in theirs, different amounts.", "**A dollar per cause.** Put an amount on each cause, and stop when they add up to the gap.", "**Tell both teams.** Give the right figure, why the two differ, and which one to use."],
      basis: "know",
      s: "k-bi j-onebrief",
      deep: [
        "**A small gap can hide big ones.** Two causes with opposite signs cancel, so compare by ID or by segment, not only the total. Written out as a bridge: the dashboard says $26 for November. Take out a refund that it missed (minus 6): $20. Add an October charge that was paid in November (plus 5): $25, which is Finance's number. The gap of $1 was made of $6 and $5, and next month they may not cancel out.",
        "**Time zones, with numbers.** US Eastern time is 5 hours behind UTC in winter and 4 in summer. In winter, a sale at 7:30 pm on the 31st is stored as 12:30 am on the 1st in UTC. In 2026 the clocks changed on November 1, because daylight saving time ends on the first Sunday of November. [[nist-dst]]",
        "**History that was overwritten.** If a customer's region is overwritten (type 1), last year's report by region changes today. The old report was not wrong. Keep both and label them \"as reported\" and \"as restated\". See **Keeping history when a value changes**.",
        "**Distinct counts do not add up.** Monthly active users across three months is not the sum of the months. Two reports can both be right and still not add.",
        "**Cash and earned revenue differ on purpose.** Under the accrual method, income counts when it is earned, whenever the cash arrives. [[irs-538]] See **SaaS and finance metrics**.",
        "**Set the tolerance first.** For example: \"stop when less than 0.1% is unexplained, and no single row over $500 is open\" (our advice). Agree on it before you know the answer."
      ] },
    { id: "speed", group: "sql", imp: "less", title: "Query speed and warehouse cost",
      why: "20 of 46 postings ask for faster queries, models or reports, 13 of them for BI titles (our count). For those, learn the Level 1 answer. Amazon suggests learning \"SQL optimization techniques, and data modeling for dashboard performance\" [[amazon-bie]], and one candidate got follow-up questions on tuning there [[c-amzn-blind]].",
      what: "Read less, repeat fewer rows, and do heavy work once. Look at the plan before you change anything.",
      more: [
        { head: ["What the plan shows", "Likely cause", "Fix"],
          rows: [
            [
              "Nearly every partition is read",
              "No date filter, or a filter the database cannot use",
              "Filter the plain date column with a fixed range"
            ],
            ["Far more rows after a join", "The key repeats on one side", "Total that side first"],
            [
              "Data spilled to disk",
              "A big sort or join does not fit in memory",
              "Fewer columns, smaller batches, then a larger warehouse"
            ],
            [
              "A repeat-removal step you do not need",
              "`UNION` where `UNION ALL` would do",
              "Use `UNION ALL` when repeats are impossible or wanted"
            ],
            ["The same query hundreds of times a day", "A live dashboard", "A summary table, or a cached result"],
            [
              "One heavy join, repeated in several queries",
              "Each query does the same work again",
              "A temp table, which lasts until your session ends [[pg-temp]]"
            ]
          ] },
        "The first four are named in Snowflake's own guide to the query profile. [[sf-profile]]",
        { title: "How the bill works",
          head: ["Warehouse", "You pay for", "Worth knowing"],
          rows: [
            [
              "BigQuery, on demand",
              "Data read: $6.25 per TiB after the first free TiB each month [[bq-price]]",
              "Unless the table is clustered, `LIMIT` does not cut the cost [[bq-cost]]"
            ],
            [
              "Snowflake",
              "Time the warehouse runs. Credits per hour on first-generation (Gen1) warehouses, as of December 2026: XS 1, S 2, M 4, L 8, XL 16. [[sf-wh]] In most regions a new standard warehouse is now Gen2 by default, and Gen2 has its own rates [[sf-gen2]]",
              "Billed per second, with at least 60 seconds at each start [[sf-wh]]"
            ]
          ] }
      ],
      breaks: [
        "**\"Add an index,\"** as the first idea for Snowflake or BigQuery. Both rely mostly on skipping slices of a table. Talk about filters, partitions and clustering.",
        "**\"Use a bigger warehouse\"** as the first idea. Find the slow step first.",
        "**\"Add `LIMIT 100` to save money.\"** Not on a BigQuery table that is not clustered. [[bq-cost]]",
        "**\"I made it faster,\"** without checking that the answer stayed the same."
      ],
      checks: [
        "**Scan:** The data a query has to read.",
        "**Column store:** A table saved column by column, so columns you do not ask for are not read.",
        "**Partition:** A slice of a table, often one day, that can be skipped.",
        "**Pruning:** Skipping the slices that cannot match your filter.",
        "**Clustering:** Keeping similar rows close together, so more can be skipped.",
        "**Query profile, or plan:** The steps the database took, with time and rows for each.",
        "**Spilling:** Running out of memory and writing to disk, which is slow.",
        "**Virtual warehouse:** Snowflake's name for the computers that run your queries."
      ],
      next: [
        { q: "Why not use a bigger warehouse?",
          a: "Each size up doubles the credits per hour, and Snowflake says larger is \"not necessarily faster\" for small, basic queries. [[sf-wh]] It helps when a query spills to disk." },
        { q: "When do you build a summary table?", a: "When many people run the same heavy query between data loads." },
        { q: "How do you know the fix worked?",
          a: "Same answer, less data read, and less time over several runs, not one." },
        { q: "Our warehouse bill doubled. What do you check?", a: "Which queries cost the most, and what started recently. Sort last month's queries by cost, and group them by the job or dashboard that ran them. The usual causes: a model that rebuilds in full each hour, a dashboard that refreshes every few minutes, a warehouse that never pauses, or one that was made larger, which doubles the credits for the same hours. Fix the biggest one, and measure again." },
        { q: "A dashboard query got slow last month. Where do you look first?", a: "At what changed: more data, a new join, a new filter, or more people. Compare a fast run with a slow one: data read, rows after each join, and time waiting in line. If it waits before it starts, the warehouse is busy and the query is fine. The query history and the plan show which." }
      ],
      q: "This query is slow. What do you do?",
      a: "First I ask whether it needs to be fast, and for whom. Then I open the query plan, because it shows which step takes the time. I look for three things. Is it reading too much? If so, I pick only the columns I need and filter on the date column, so the database can skip most of the table. Is a join making extra rows? If the row count jumps after a join, I total one side first. Is the same heavy work running again and again? If a dashboard adds up the same table all day, I build a summary table once each morning. Only then do I think about a bigger machine, because that can hide the problem and costs more per hour. I change one thing at a time, and I check that the answer is still the same.",
      short: "First I ask whether it needs to be fast, and for whom. Then the query plan shows me the slow step: reading too much, a join that adds rows, or the same heavy work running all day. The fixes are fewer columns and a date filter, totaling one side first, or a summary table. A bigger machine comes last, and I check that the answer stays the same.",
      points: ["**Ask who needs it.** Check whether it must be fast, and for whom, before tuning.", "**Read the plan.** The query plan shows which step takes the time.", "**Three causes.** Too much data read, a join that adds rows, or heavy work repeated all day.", "**Matching fixes.** Fewer columns and a date filter, total one side first, or a summary table.", "**Bigger machine last.** Change one thing at a time and check the answer stays the same."],
      basis: "know",
      s: "sf-profile bq-compute",
      deep: [
        "**Snowflake skips micro-partitions.** Each holds 50 to 500 MB of data before compression. A filter that contains a subquery is not used for skipping, even if it returns one constant. [[sf-micro]] Work out the date first, then put it in the query.",
        "**Cached results.** Snowflake keeps a result for 24 hours, and each reuse resets the clock, up to 31 days. The query text has to match exactly, so different capital letters or a new table alias can miss the cache. [[sf-cache]]",
        "**Partition or cluster in BigQuery?** Partitions let you see the cost before you run. Prefer clustering when each partition would be under about 10 GB. [[bq-part]] Clustering helps tables or partitions over 64 MB. [[bq-clust]]",
        "**Check the price first.** BigQuery can estimate the data a query will read (a dry run), and you can set a limit on what it may bill. [[bq-cost]]",
        "**Row databases use indexes.** In PostgreSQL, `WHERE lower(email) = 'x'` can use an index only if the index is on `lower(email)`. [[pg-exprindex]] `EXPLAIN ANALYZE` runs the query and shows real times and row counts. [[pg-explain]]",
        "**Worked number.** A 2 TiB table has 40 equal columns and 365 equal days. `SELECT *` costs $12.50. Four columns cost $1.25. Four columns for seven days cost about 2 cents (worked out; real columns differ in size).",
        "**BigQuery:** up to 10,000 partitions for a table, and clustering on up to four columns. To look at a few rows, use the table preview, which is free."
      ] },
    { id: "star", group: "model", imp: "more", title: "Dimensional modeling",
      why: "35 of 46 postings ask for data modeling, and 14 name star schemas, dimensional modeling or Kimball (our count). Nine of the ten published rubrics grade the data model or its grain. Candidates report a star schema round at Amazon [[c-amazon]].",
      what: "Say what one row means. Put the numbers in the middle and the descriptions around them.",
      more: [
        { title: "Pick the right kind of fact table",
          head: ["Kind", "One row is", "Example", "Watch out for"],
          rows: [
            ["Transaction", "One event [[ms-facts]]", "One charging session", "Grows without limit"],
            [
              "Periodic snapshot",
              "One thing per period [[kb-periodic]]",
              "Each station, each day: open tickets",
              "Do not sum across days"
            ],
            [
              "Accumulating snapshot",
              "One process from start to end, updated as it moves [[kb-accum]]",
              "A repair: reported, assigned, fixed",
              "Rows change after they are loaded"
            ],
            [
              "Factless",
              "One event with no number [[kb-factless]]",
              "A technician visited a station",
              "You count rows"
            ]
          ] },
        { title: "Star, snowflake or one wide table",
          items: [
            "**Star:** few joins, clear filters. Microsoft recommends it for Power BI models. [[pbi-star]]",
            "**Snowflake:** a dimension split into several linked tables. It shows report authors more tables, which is harder to use. [[pbi-star]]",
            "**One wide table:** easy for one report. dbt advises wide marts when you do not use its Semantic Layer. [[dbt-marts]] Many teams keep the star and build wide tables on top (our advice)."
          ] }
      ],
      breaks: [
        "**\"Facts are numbers and dimensions are text.\"** The number of plugs at a station is a number, and it stands on a dimension. A factless fact has no numbers.",
        "**\"The grain is the primary key.\"** Say what a row means first.",
        "**\"Join the two fact tables on station.\"** Rows multiply.",
        "**\"Star schemas are out of date.\"** GitLab's analytics engineer page asks for Kimball experience today. [[gitlab]]"
      ],
      checks: [
        "**Fact table:** Records events or measurements, with keys that point to dimensions. [[pbi-star]]",
        "**Dimension table:** Describes the things you filter and group by, such as a station or a date. [[pbi-star]]",
        "**Grain:** Exactly what one fact row stands for. [[kb-grain]]",
        "**Star schema:** One fact table joined directly to several dimension tables.",
        "**Natural key:** The ID the source system uses.",
        "**Surrogate key:** An ID the warehouse creates for each dimension row. [[kb-surrogate]]",
        "**Degenerate dimension:** An ID kept in the fact table with no dimension of its own, such as an invoice number. [[kb-degenerate]]",
        "**Conformed dimension:** One shared dimension used the same way by several fact tables. [[kb-conformed]]",
        "**Additive fact:** A number you can sum across every dimension. [[kb-additive]]",
        "**Semi-additive fact:** A number you can sum across some dimensions but not time, such as a balance. [[kb-additive]]",
        "**Factless fact table:** A fact table that records that something happened, with no number. [[kb-factless]]",
        "**Role-playing dimension:** One dimension used several times, such as order date and ship date. [[kb-role]]"
      ],
      next: [
        { q: "Why a surrogate key?",
          a: "The source ID repeats once you keep history, and two systems can use the same ID for different things. [[kb-surrogate]]" },
        { q: "What if a fact arrives before its dimension row?",
          a: "Add a placeholder row marked unknown, then fill it in later. [[kb-late]]" },
        { q: "Two dates on one fact?", a: "Use the date dimension twice, once per role. [[kb-role]]" },
        { q: "Star schema or snowflake schema: which do you choose, and why?", a: "A star by default. In a snowflake, a dimension is split into more tables, such as product, subcategory and category. That saves little space, because dimension tables are small next to the facts, and it adds joins, which can make queries slower. I split one only if it is extremely large, if some facts use a key at a higher level, such as sales targets for each subcategory, or if history is kept at that higher level." },
        { q: "An order has one freight charge and several lines. Where does the freight go?", a: "Not on every line: $15.00 on each of two lines adds up to $30.00. Split it across the lines with a rule that the business agrees on, so one fact table at line level holds everything. Keep the order number on each line, and the order's own keys, such as customer and date." },
        { q: "Star schema or one big table?", a: "A star when several reports share the same things, such as stations and dates. One wide table when a single report needs speed and simple columns. The wide table repeats the station's details on every session, so when a station is renamed, many rows have to be built again. And it holds only one kind of row, so fee lines and sessions cannot both be in it. Usually I build the star first, and then the wide table from it." },
        { q: "What is grain, and what goes wrong if you do not state it?", a: "The grain says what one row means, such as one row for each charging session. If nobody states it, people join tables at different levels, and the totals come out wrong without any error. Name the key that proves the grain, and test that it is unique. If the test fails, the grain is not what you said." }
      ],
      q: "How do you design a data model, such as a star schema?",
      a: "I use Kimball's four steps. First I pick the business process, for example charging sessions. Second I state the grain in one sentence: one row per charging session. I do that before I pick columns, because every column has to fit it. Third I list the dimensions, meaning the who, what, where and when: driver, station and date. Fourth I pick the numbers at that grain, like energy and minutes. Fees have a different grain, because one session can have several fee lines. So they get their own fact table, or I total them to the session first. The result is a star, with the fact table in the middle. I put a unique test on the key to prove the grain, and I try the model on two or three real questions before I build more.",
      short: "I use Kimball's four steps: pick the business process, state the grain in one sentence, list the dimensions, and pick the numbers at that grain. For charging sessions that is one row per session, with driver, station and date as dimensions. Fees can have several lines per session, so they get their own fact table or are totaled first. The result is a star, and a unique test on the key proves the grain.",
      points: ["**Four steps.** Business process, grain, dimensions, then the numbers at that grain.", "**Grain in one sentence.** One row per charging session, stated before picking any column.", "**Different grain, own table.** Fees with several lines per session get their own fact table, or are totaled first.", "**Star shape.** The fact table sits in the middle, with driver, station and date around it.", "**Prove it.** A unique test on the key, and two or three real questions before building more."],
      basis: "know",
      s: "kb-4step kb-grain",
      deep: [
        "**Grain is a contract.** Never mix grains in one fact table. Kimball advises starting at the lowest level the process captures, because it can answer questions you did not plan for. [[kb-grain]]",
        "**Ratios.** Store the top and the bottom, sum each, then divide. [[kb-additive]]",
        "**Date keys** can be readable whole numbers such as 20261222. [[ms-dims]] The date table is Kimball's exception to the rule that keys carry no meaning. [[kb-surrogate]]",
        "**Time of day** gets its own dimension: 1,440 rows by minute or 86,400 by second. [[ms-dims]]",
        "**Junk dimension:** put several small flags into one table instead of having many tiny dimensions. [[ms-dims]]",
        "**Bus matrix:** a grid with business processes as rows and dimensions as columns. It shows which dimensions must be shared. [[kb-bus]]",
        "**Comparing two facts.** Total each one to the same dimensions first, then join the results. Kimball calls this drilling across. [[kb-conformed]]",
        "**Late dimension changes** in a type 2 dimension mean adding a row and re-pointing the affected facts. [[kb-late]]",
        "**Rows for what is missing.** Give each dimension a few fixed rows, such as 0 for missing, -1 for unknown and -2 for does not apply. Then the key in the fact table is never null.",
        "**Other numbers that do not add up.** Unit prices, temperatures and percentages cannot be summed, and revenue only within one currency. Store `discount_amount`, not only `discount_pct`. Open tickets or an account balance add up across stations but not across days: for a month, take the last day or the average.",
        "**What did not happen.** A table of what was planned, minus the events, shows it, such as products on promotion that nobody bought.",
        "**The two snapshot kinds.** A periodic snapshot has a row for every period, also when nothing happened. An accumulating snapshot has one date for each step, and often the number of days between the steps.",
        "**A surrogate key also replaces a key of several columns,** so every join uses one short number.",
        "**Two facts next to each other,** such as sessions and support tickets by station. Total each one by station and month, then use a full join, so that a station with tickets and no sessions still shows up. It works only if both use the same station table."
      ] },
    { id: "scd", group: "model", imp: "less", title: "Keeping history when a value changes",
      why: "It is quick to learn, and it proves that you understand history. Only 1 of 46 postings names slowly changing dimensions [[j-coreweave]], and candidates report it at Deliveroo [[c-deliveroo]]. Learn types 1 and 2 well. For type 3, the one-line definition is enough.",
      what: "When a detail changes, decide whether the past should change too.",
      more: [
        "Driver D1 moves from Basic to Plus on November 10. The type 2 table looks like this:",
        { title: "Two rows for one driver",
          head: ["Key and plan", "valid_from", "valid_to", "is_current"],
          rows: [["1, Basic", "2026-09-01", "2026-11-10", "false"], ["4, Plus", "2026-11-10", "(null)", "true"]] },
        { title: "The same $53 of fees, split by plan (tested)",
          head: ["Method", "Basic", "Plus"],
          rows: [["Type 2, plan at the time", "$25", "$28"], ["Type 1, plan today", "$10", "$43"]] },
        "Both add up to $53. They answer different questions, so ask which one the reader wants.",
        { title: "The join that uses the plan at the time (tested)",
          code: "select h.plan, sum(f.fees) as fees\nfrom session_totals f\njoin dim_driver h\n  on  h.driver_id = f.driver_id\n  and f.started_on >= h.valid_from\n  and (f.started_on < h.valid_to or h.valid_to is null)\ngroup by h.plan;" }
      ],
      breaks: [
        "**\"Type 2 for everything.\"** You get many versions nobody reads.",
        "**\"Join on `driver_id` where `is_current` is true\"** for past revenue. That gives the type 1 answer.",
        "**\"`BETWEEN valid_from AND valid_to`\"**, without a look at the dates. If the old row ends on the day the new one starts, that day counts twice.",
        "**\"Type 1 is wrong.\"** It is right for corrections."
      ],
      checks: [
        "**Slowly changing dimension (SCD):** A table of things whose details change now and then. [[pbi-star]]",
        "**Type 1:** Overwrite the old value. [[kb-type1]]",
        "**Type 2:** Close the old row and add a new one. [[kb-type2]]",
        "**Type 3:** Keep the previous value in an extra column. [[kb-type3]]",
        "**Effective dates:** The start and end of the time a row was true.",
        "**Current flag:** A column that marks the latest version. [[kb-type2]]",
        "**Point-in-time join:** Joining a fact to the version that was true on the fact's date."
      ],
      next: [
        { q: "How do you load a type 2 table?",
          a: "One update to close the old row and one insert for the new row. [[ms-dims]] dbt snapshots do this for you. [[dbt-snap]]" },
        { q: "What key goes in the fact table?",
          a: "The surrogate key of the version that was true, so reports need no date logic. [[kb-type2]]" },
        { q: "Can one table mix types?", a: "Yes, per column. [[ms-dims]]" }
      ],
      q: "Explain slowly changing dimensions.",
      a: "A slowly changing dimension is a table of things, like drivers, whose details change now and then. The question is what to do with the old value. Type 1 overwrites it. That is simple, and right for fixing a typo, but it rewrites the past: last year's revenue moves to the new value. Type 2 keeps the old row, closes it with an end date, and adds a new row with a new key. Facts keep pointing at the version that was true at the time. Type 3 adds a column for the previous value, so you can compare old and new, usually only one step back. I choose per column. Corrections and contact details are usually type 1. Things people group history by, like plan or region, are usually type 2. Type 3 is rare.",
      short: "A slowly changing dimension is a table of things, like drivers, whose details change now and then. Type 1 overwrites the old value: right for a typo, but it rewrites the past. Type 2 closes the old row with an end date and adds a new row with a new key, so facts keep the version that was true at the time. Type 3, which is rare, keeps the previous value in an extra column.",
      points: ["**What it is.** A table of things, like drivers, whose details change now and then.", "**Type 1.** Overwrite the old value: right for corrections, but last year's revenue moves to the new value.", "**Type 2.** Close the old row and add one with a new key, so facts keep the version that was true at the time.", "**Type 3.** Rarely used: keep the previous value in an extra column.", "**Choose per column.** Corrections are usually type 1; things people group history by, like plan or region, are usually type 2."],
      basis: "know",
      s: "kb-type1 kb-type2 kb-type3 ms-dims",
      deep: [
        "**Half-open dates.** Include the start and leave out the end. With `BETWEEN` on both ends, and a far-future date in place of the empty end date, a session on the change day matches both rows. In our test, fees of $21 became $26. If the end date stays empty, `BETWEEN` never matches the current row, and the same test gave only $15 (tested).",
        "**Look at the end date first.** The half-open rule fits tables where the old row ends on the day the new one starts. dbt snapshots work that way. [[dbt-snap]] Some tables end the old row one day earlier, as in one of Kimball's own examples. [[kb-107]] There you include the end date. If you leave it out, the last day of every old version is lost.",
        "**Forgetting the dates.** Joining on `driver_id` alone matched every version, and $53 became $74 (tested).",
        "**At least three extra columns:** start date, end date and current flag. [[kb-type2]]",
        "**Too many versions** make the table hard to use. If a value changes often, Microsoft suggests storing it on the fact instead. [[ms-dims]]",
        "**Type 3 is uncommon.** Kimball calls it infrequent. [[kb-type3]] Microsoft says it is hard to use in a semantic model. [[ms-dims]]",
        "**In Power BI,** a refresh overwrites, which gives type 1. Type 2 has to be built upstream. [[pbi-star]]",
        "**Late changes.** If you learn on November 20 that a change happened on November 5, you add or adjust rows and re-point the facts in between. [[kb-late]]",
        "**The other types.** Type 0 keeps the first value for good. Type 4 moves values that change often into a small dimension of their own. Type 6 is type 2 plus a column with today's value, overwritten on every version. After a type 1 change, rebuild the summary tables that use the value.",
        "**When type 3 fits.** One planned change, such as new sales regions, when people want old and new next to each other. A second change loses the first value.",
        "**Counting people.** Counting the rows of a type 2 table counts versions. Keep the source's own ID, and count that."
      ] },
    { id: "semantic", group: "model", imp: "more", title: "Metric definitions and semantic layers",
      why: "22 of 46 postings ask for semantic models, semantic layers or metric definitions, 14 of them for BI titles (our count). \"Visualization, metrics and reporting\" is a technical area in Amazon's loop [[amazon-bie]]. Learn to define a metric well. Writing the tool's code comes up less, unless the posting names the tool.",
      what: "Agree on what the number means, write it once, and make every tool use that definition.",
      more: [
        { title: "What a full definition covers (our advice)",
          head: ["Part", "Example: revenue per kWh"],
          rows: [
            ["Plain meaning", "Average price a driver pays per unit of energy"],
            ["Formula", "Total fees divided by total kWh"],
            ["Counts", "Energy, idle and session fees, before refunds"],
            ["Leaves out", "Test sessions"],
            ["Date used", "Session start, in the station's local time"],
            ["Can be grouped by", "Station, city, plan, month"],
            ["Owner", "Finance"],
            ["Known limits", "Sessions with zero kWh add fees but no energy"]
          ] },
        { title: "Where each tool keeps it",
          head: ["Tool", "Where the metric lives"],
          rows: [
            ["Looker", "A measure in a LookML view [[lk-terms]]"],
            ["Power BI", "A DAX measure in the semantic model [[dax-over]]. Since November 2026, semantic views (in preview) also define shared metrics once [[pbi-new]]"],
            ["Tableau", "Tableau Semantics, the semantic layer of Tableau Next (2025) [[tab-next]]"],
            ["dbt", "YAML next to the model, run by MetricFlow [[dbt-metrics]]"],
            ["Snowflake", "A semantic view, stored in the database [[sf-sem]]"],
            ["Databricks", "A metric view in Unity Catalog [[dbx-metric]]"]
          ] },
        { title: "dbt metrics that were run (dbt 1.12 format, tested in December 2026)",
          code: "models:\n  - name: fct_sessions\n    semantic_model:\n      enabled: true\n    agg_time_dimension: started_on\n    columns:\n      - name: session_id\n        entity: {type: primary, name: charging_session}\n      - name: station_id\n        entity: {type: foreign, name: station}\n      - name: started_on\n        granularity: day\n        dimension: {type: time}\n    metrics:\n      - name: charging_revenue\n        type: simple\n        agg: sum\n        expr: fees\n      - name: energy_kwh\n        type: simple\n        agg: sum\n        expr: kwh\n      - name: revenue_per_kwh\n        type: ratio\n        numerator: charging_revenue\n        denominator: energy_kwh",
          note: "The project also had a daily time table, called a time spine, and a semantic model on `dim_stations` with `city` as a dimension." }
      ],
      breaks: [
        "**\"Buy a semantic layer and the numbers will match.\"** People still have to agree.",
        "**\"Average the city rates.\"** Sum the top and bottom first.",
        "**\"Each dashboard can have its own calculation.\"** That is how you get three answers.",
        "**\"Store the ratio as a column in the mart and sum it.\"** Ratios do not add up."
      ],
      checks: [
        "**Metric:** A number with one agreed definition: what is counted, how, and over what time.",
        "**Semantic layer:** A place where metrics, dimensions and joins are defined once and reused by every tool. [[sf-sem]]",
        "**Entity:** In dbt, a column that joins tables, such as a station ID. [[dbt-semantic]]",
        "**Simple metric:** One aggregation of one column. [[dbt-metrics]]",
        "**Ratio metric:** One metric divided by another. [[dbt-metrics]]",
        "**Derived metric:** A formula that uses other metrics. [[dbt-metrics]]",
        "**MetricFlow:** dbt's engine that turns metric definitions into SQL. [[dbt-metricflow]]"
      ],
      next: [
        { q: "How do you make sure that every team uses the same definition of a KPI?", a: "I get one owner and one written definition: what counts, which date, and which rows stay out. I put it in one place in code, and every dashboard reads it from there. The old versions get an end date, or people keep using them." },
        { q: "Two teams disagree on active users. What do you do?",
          a: "Get both definitions in writing, show the gap on the same data, and let the owner choose. If both are needed, give them different names." },
        { q: "Who should own a metric?", a: "The team that makes decisions with it. The data team owns the code." },
        { q: "Where should the logic be: in the dbt model, the semantic layer or the dashboard?", a: "Cleanup that is true for each row, such as \"this session is a test\", goes into the dbt model. Numbers that depend on how people group them, such as revenue per kWh, go into the semantic layer. The dashboard only shows them, because logic inside one dashboard cannot be reused or tested." },
        { q: "Why can't you average the stations' rates to get the company's rate?", a: "Because stations sell different amounts. Rates of $0.53, $0.43 and $0.40 average $0.45, but $53 of fees on 110 kWh is $0.48. Add up the fees and the energy first, and divide last. That is a weighted average." },
        { q: "What has to be settled before you write code for a metric?", a: "Which decision it supports, the formula, what counts and what is left out, which date it uses, how it can be split, its known limits, and who owns it. Then I test the definition with its owner on awkward cases: a refund next month, a test account, a visit that runs past midnight, a customer who leaves and comes back. [[handbook-kpis]]" }
      ],
      q: "What is a semantic layer, and why would a company want one?",
      a: "A semantic layer is one place where each business number is defined in code. Without it, finance, product and a dashboard can each write their own version of revenue and end up with three answers. With it, you define revenue once, say what it can be grouped by, and every tool uses that definition. The tool writes the SQL. LookML does this for Looker. Power BI has semantic models, Tableau has Tableau Semantics, and dbt, Snowflake and Databricks each have their own version. It also helps AI tools, because they can use a defined metric instead of guessing at joins. But the tool is the easy part. The hard part is agreeing on the rules: what counts, which date, whether refunds are in, and who owns it. I write that down first, get the owner to agree, and then put it in code.",
      short: "A semantic layer is one place, in code, where each business number is defined once: what counts, which date, and which rows stay out. Dashboards and AI tools ask it for revenue by month, and it writes the SQL. Without it, finance, product and a dashboard each write their own revenue, and the numbers don't agree. The tool is the easy part. The hard part is that people agree on one definition, so each number needs an owner.",
      points: ["One place in code for each number: the formula, the date, the rows left out.", "Dashboards and AI tools ask for the number. The layer writes the SQL.", "Without it, finance, product and a dashboard give three answers.", "It doesn't end a disagreement. People do, so each number has an owner.", "Looker, Power BI, dbt, Snowflake and Databricks each have their own version."],
      basis: "know",
      s: "lk-what pbi-star dbt-metricflow sf-sem dbx-metric tab-next",
      deep: [
        "**Result:** Ashburn 0.5333, Reston 0.4286, Fairfax 0.4000, overall 0.4818 (tested). MetricFlow summed the top and bottom before dividing, and turned a zero bottom into null (tested).",
        "**Five metric types:** simple, ratio, derived, cumulative and conversion. [[dbt-metrics]]",
        "**Older examples look different.** As of December 2026, this layout needs dbt 1.12 or later, where simple metrics replaced measures. [[dbt-semantic]] Check the version when you copy a tutorial.",
        "**Entity types** are primary, foreign, unique and natural. [[dbt-semantic]]",
        "**Distinct counts** cannot be added across groups or months. The layer has to count again from the detail rows. In the example, 2 drivers plus 3 drivers is 3 people (tested).",
        "**AI use.** Snowflake says its Cortex Agents read the semantic view and write SQL from it. [[sf-sem]] A wrong definition then spreads to every answer.",
        "**Stop it from happening again.** Build the agreed number once, point every dashboard at it, and give the old version an end date."
      ] },
    { id: "saas", group: "model", imp: "less", title: "SaaS and finance metrics",
      why: "Move it to More important if the job sits with finance or revenue teams, or if the company sells subscriptions. 11 of 46 postings name finance teams or financial data, and six name subscription or customer-value metrics (our count). Onebrief wants familiarity with \"ARR, retention, unit economics\" [[j-onebrief]].",
      what: "Recurring revenue is a snapshot of what customers pay each month. Explain a change in it with five movements: new, returning, expansion, contraction and churn. If you bill in several currencies, add a sixth line for exchange rates. [[stripe-an]]",
      more: [
        { title: "A month of movements (worked out)",
          head: ["Line", "Amount"],
          rows: [
            ["MRR at the start of the month", "100,000"],
            ["New customers", "+8,000"],
            ["Expansion", "+5,000"],
            ["Contraction", "-2,000"],
            ["Churn", "-6,000"],
            ["MRR at the end", "105,000"]
          ] },
        [
          "GRR = (100,000 - 2,000 - 6,000) / 100,000 = 92%.",
          "NRR = (100,000 + 5,000 - 2,000 - 6,000) / 100,000 = 97%.",
          "New customers are in neither one. Total MRR grew 5%, while the existing customers shrank 3%."
        ],
        { title: "SQL that labels each change (tested)",
          code: "with prev as (select customer_id, mrr from mrr where month = '2026-09'),\n     curr as (select customer_id, mrr from mrr where month = '2026-10'),\n     both_months as (\n         select coalesce(p.customer_id, c.customer_id) as customer_id,\n                coalesce(p.mrr, 0) as before_mrr,\n                coalesce(c.mrr, 0) as after_mrr\n         from prev p\n         full outer join curr c on c.customer_id = p.customer_id\n     )\nselect case\n           when before_mrr = 0 and exists (\n                select 1 from mrr m\n                where m.customer_id = b.customer_id and m.month < '2026-09') then 'returning'\n           when before_mrr = 0          then 'new'\n           when after_mrr  = 0          then 'churn'\n           when after_mrr  > before_mrr then 'expansion'\n           when after_mrr  < before_mrr then 'contraction'\n           else 'no change'\n       end as movement,\n       count(*) as customers,\n       sum(after_mrr - before_mrr) as change\nfrom both_months b\ngroup by 1\norder by change desc, movement;" }
      ],
      breaks: [
        "**\"NRR includes new customers.\"** It covers only customers you had at the start.",
        "**\"ARR is last year's revenue.\"** It is the current recurring rate, as a yearly figure.",
        "**\"Churn is 5%,\"** without saying customers or revenue, monthly or yearly.",
        "**Adding up MRR across months.** It is a level, not a flow. Take the last month."
      ],
      checks: [
        "**MRR and ARR:** Monthly recurring revenue, and the same thing as a yearly figure (usually MRR x 12). [[stripe-arr]]",
        "**New, expansion, contraction, churn:** MRR from new customers, upgrades, downgrades, and customers who left. [[stripe-mrr]]",
        "**Gross revenue retention (GRR):** Share of starting MRR you kept, before upgrades. Never above 100%. [[stripe-nrr]]",
        "**Net revenue retention (NRR):** The same, with upgrades added. It can be above 100%. [[stripe-nrr]]",
        "**Customer churn:** Share of customers who left. Also called logo churn.",
        "**LTV and CAC:** What a customer is worth over time, and what it costs to win one.",
        "**Bookings, billings, revenue:** What was signed, what was invoiced, what was earned.",
        "**General ledger (GL):** The accounting system's full record of every entry."
      ],
      next: [
        { q: "A customer pays $1,200 for a year. What is the MRR?",
          a: "$100 in each of the 12 months, not $1,200 in the first." },
        { q: "Do late payers count?",
          a: "Agree on it. Stripe counts past-due subscriptions as active, and removes them when they are canceled or marked unpaid. [[stripe-an]]" },
        { q: "Is usage-based billing in MRR?",
          a: "Stripe leaves metered products out. [[stripe-an]] Other companies estimate it. Say which rule you used." },
        { q: "What is the difference between bookings, billings and revenue?", a: "Bookings are signed, billings are invoiced, revenue is earned, and cash is what has come in. A one-year contract for $12,000 is signed in March and billed every quarter from April. March: bookings of $12,000 and nothing else. April: billings of $3,000 and revenue of $1,000. The other $2,000 is deferred revenue. All of them can be right in the same month." },
        { q: "Recurring revenue grew 5% last month. Is the business healthy?", a: "The total cannot tell. Split it into the five movements. $8,000 from new customers can hide that the existing ones shrank: plus 5,000 from upgrades, minus 2,000 from downgrades, minus 6,000 from customers who left. On a start of $100,000, net retention is 97% and gross retention is 92%. So I ask next which kind of customer left, and what the new ones cost to win." }
      ],
      q: "How would you model MRR?",
      a: "I would build one table with a row per customer per month, holding that customer's monthly recurring revenue. A yearly plan is divided by twelve. One-time fees and tax stay out. Then I compare each month with the month before and label the change. If the customer had nothing before, it is new, or returning if they paid us in the past. More than before is expansion, less is contraction, and down to zero is churn. Those five changes must add up to the difference between the two months, so I test that. Before I build it, I settle the hard cases with finance: when a cancellation counts, what to do with late payers, and how discounts work. Then I write the rules down, because most arguments about MRR are really about those cases.",
      short: "I build one row per customer per month holding their recurring revenue, with yearly plans divided by twelve and one-time fees and tax left out. Then I compare each month with the one before and label the change: new, returning, expansion, contraction or churn. Those five must add up to the change in total MRR, so I test that. Before building, I settle cancellations, late payers and discounts with finance.",
      points: ["**Customer by month.** One row each, with recurring revenue; yearly plans divided by twelve, one-time fees and tax left out.", "**Five labels.** Compare with the month before: new or returning, expansion, contraction, churn.", "**Test the sum.** The five changes must add up to the difference between the two months.", "**Agree on hard cases.** Settle cancellations, late payers and discounts with finance, and write the rules down."],
      basis: "know",
      s: "stripe-an stripe-mrr",
      deep: [
        "**Cash and earned revenue.** Under the cash method you count income when you receive it. Under the accrual method you count it when you earn it. [[irs-538]] A yearly plan paid in January brings in $1,200 of cash then, but one month of it is only $100 of revenue. The rest is owed service, called deferred revenue. [[stripe-book]]",
        "**Churn has two versions.** Lose 10 of 200 small customers and 5% of customers left, but maybe 1% of revenue. Always say which one you mean.",
        "**Averages mix ages.** New customers often leave faster than old ones. Compare groups by the month they joined (cohorts), not one churn rate for all.",
        "**LTV is a rough estimate.** Stripe's version is average revenue per customer divided by the churn rate. [[stripe-an]] At $500 a month and 10% monthly churn, that is $5,000. At 5% churn it doubles, so a small error in churn moves it a lot (worked out).",
        "**Definitions differ between companies.** An industry group publishes standard ones for ARR, GRR, NRR and CAC. [[saas-board]] Public companies also have US guidance on explaining the metrics they report, in effect since February 25, 2020. [[sec-kpi]]",
        "**Months close.** After finance closes a month, its numbers should stop changing. If your model recalculates history every night, keep a copy of what was reported.",
        "**Check it against finance.** Take one closed month, and compare by customer, with an amount on every gap. The usual causes are tax, refunds, discounts, exchange rates and entries made by hand.",
        "**Agree on two rules first.** Does a cancellation count on the day of the notice, or on the last day of service? And do discounts lower the number?"
      ] }
  ]);
})();
