// BI and analytics engineering interview guide, part 5: Power BI, Tableau, Looker and dashboards.
// why: the evidence behind the tag. more: level 2. deep: level 3. In more, an item is a text, a list, a table or a code block.
(function () {
  var G = window.INTERVIEW.bi;
  G.topics = (G.topics || []).concat([
    { id: "powerbi", group: "tools", imp: "more", title: "Power BI: data models and DAX",
      why: "Power BI is in 18 of 25 BI postings and 7 of 21 analytics engineer ones, and DAX in 12 and 2 (our count). So the tag is for BI titles. Power BI developers report questions on running totals, share of total, filter functions, row-level security and storage modes [[c-deloitte-pbi]].",
      what: "Build a star. Do cleanup before the model. Use measures for the math.",
      more: [
        { title: "Functions to know cold",
          head: ["Function", "What it does"],
          rows: [
            [
              "`SUM` and `SUMX`",
              "`SUM` adds a column. `SUMX` works out a formula on each row, then adds. [[dax-sumx]]"
            ],
            [
              "`CALCULATE`",
              "Adds a filter. If the column is already filtered, the new filter replaces the old one. [[dax-calc]]"
            ],
            ["`REMOVEFILTERS`", "Clears filters from a column or table inside `CALCULATE`. [[dax-calc]]"],
            ["`ALL`, `ALLEXCEPT`", "Ignore all filters on a table, or all but the columns you name. [[dax-all]]"],
            [
              "`ALLSELECTED`",
              "Ignores filters inside the visual, keeps the ones the user picked outside it. [[dax-allsel]]"
            ],
            ["`DIVIDE`", "Divides, and returns blank when the bottom is zero. [[dax-divide]]"],
            ["`RELATED`", "Fetches a value from the \"one\" side for the current row. [[dax-related]]"],
            [
              "`TOTALYTD`, `SAMEPERIODLASTYEAR`",
              "Year to date, and the same dates one year back. [[dax-ytd dax-sply]]"
            ]
          ] },
        { title: "Three measures: a total, last year, and growth",
          code: "Revenue = SUM ( Sales[Amount] )\n\nRevenue last year =\nCALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )\n\nRevenue growth % =\nVAR LastYear = [Revenue last year]\nRETURN DIVIDE ( [Revenue] - LastYear, LastYear )" },
        { title: "Choosing a storage mode",
          head: ["Mode", "Good for", "Limits"],
          rows: [
            ["Import (default)", "Speed [[pbi-modes]]", "Only as fresh as the last refresh [[pbi-modes]]"],
            [
              "DirectQuery",
              "Very large or near-live data",
              "Depends on the source's speed. As of December 2026, a query can return at most 1 million rows, though Premium and Fabric capacities can raise that limit. The service stops a query after 4 minutes [[pbi-dq]]"
            ],
            ["Direct Lake", "Large tables in Microsoft Fabric", "Needs Fabric capacity, or an older Premium (P) capacity until Microsoft retires it, as of December 2026 [[pbi-lake pbi-pmig]]"]
          ] },
        "DAX was not run for this guide. The formulas are checked against Microsoft's documentation.",
        "**DAX depends on the title.** A larger count has it in 78% of Power BI developer ads and in 20% of BI analyst ads [[b-skill-pbi b-skill-bia]]. One forum post describes a 20-minute live build [[c-fabric]]."
      ],
      breaks: [
        "**\"Calculated columns for everything.\"** The model grows and ratios break.",
        "**\"Turn on both-way filters until it works.\"** Fix the model instead.",
        "**\"`ALL()` for a share of total.\"** With nothing in the brackets, it clears every filter, including the date. [[dax-all]]",
        "**\"RLS protects the data from everyone.\"** Workspace editors still see it all.",
        "**\"I would add a calculated column\"** to repair a wrong total. The fault is in the measure, so fix it there. A recruiter's guide counts this answer against you [[k-pbi]] (blog only).",
        "**\"Buy more capacity\"** for a slow page, before you measure it [[k-pbi]] (blog only)."
      ],
      checks: [
        "**Semantic model:** The tables, relationships and measures behind a report.",
        "**Measure:** A DAX formula worked out when someone views the report. [[pbi-star]]",
        "**Calculated column:** A DAX formula worked out for each row. In Import mode the result is stored in the model. [[pbi-calccol]]",
        "**Filter context:** The filters in force when a measure is worked out: slicers, row labels, other visuals.",
        "**Row context:** \"The current row\" while a formula goes row by row. [[dax-over]]",
        "`CALCULATE`: Works out an expression after changing the filters. [[dax-calc]]",
        "**Import and DirectQuery:** Import keeps a copy in memory. DirectQuery asks the source each time. [[pbi-modes]]",
        "**Row-level security (RLS):** Rules that limit which rows a viewer sees. [[pbi-rls]]"
      ],
      next: [
        { q: "Why avoid two-way filters?",
          a: "They can slow the model and confuse people. If one measure needs it, use `CROSSFILTER` there. [[pbi-bidi]]" },
        { q: "Order date and ship date?",
          a: "Only one link between two tables can be active. Use `USERELATIONSHIP` in a measure, or a second date table. [[pbi-rel]]" },
        { q: "Row context or filter context?",
          a: "Row context is the current row, in a calculated column or an iterator such as `SUMX`. Filter context is the set of filters that visuals, slicers and `CALCULATE` apply. A percent of total divides a measure by the same measure with one filter removed: `DIVIDE([Sales], CALCULATE([Sales], REMOVEFILTERS('Product'[Category])))`. [[dax-over]] [[dax-calc]]" },
        { q: "Write a month-to-date measure.",
          a: "`Sales MTD = TOTALMTD([Sales], 'Date'[Date])`, or the same with `CALCULATE([Sales], DATESMTD('Date'[Date]))`. Both take the month so far for the dates in the current context, so point them at the date column of your date table. [[dax-mtd]] [[dax-datesmtd]]" },
        { q: "Static or dynamic RLS?",
          a: "Static RLS gives each role a fixed rule, such as `[Region] = \"West\"`, so each region needs its own role. Dynamic RLS uses one role whose rule compares a mapping table with `USERPRINCIPALNAME()`, so a new manager needs a new row, not a new role. Microsoft calls dynamic RLS the most common approach. [[pbi-rls]]" },
        { q: "Measure or PivotTable calculated field for a finance KPI?",
          a: "A DAX measure. A calculated field works on the sums of its fields, so a formula such as price times quantity multiplies two totals instead of each row. A measure can work row by row with `SUMX`, and any PivotTable in the workbook can reuse it. [[xl-calcfield]] [[xl-measure]]" },
        { q: "What is the difference between a measure and a calculated column?", a: "A calculated column is worked out for each row when the data is refreshed. In Import mode it is stored, so the model grows. I use one when I filter or group by the value, such as an age band, and I would rather build it upstream. A measure is worked out when a visual asks for it, with the filters of that cell. Totals and ratios are measures: an on-time rate as a column would be added up or averaged across rows and come out wrong. [[pbi-calccol]]" },
        { q: "A measure shows the same number in every row. Why?", a: "Two causes are common. The formula sets a filter on the same column: in a table by city, `CALCULATE([Revenue], Station[City] = \"Reston\")` shows Reston's revenue on every row, because the new filter replaces the old one. Put `KEEPFILTERS` around it, and only the Reston row shows a value. Or the filter of the row never gets to the measure's table: check the relationship and its direction." },
        { q: "The total is right until someone uses a filter. What do you check?", a: "First, which filters are active when the number is worked out: slicers, the row, the page, a hidden filter. Then the links between the tables, before the formula: is the key unique on the \"one\" side, and does the filter flow the right way? Then the total row, not only the rows above it, because a ratio has to be worked out again there." }
      ],
      q: "How do you build a Power BI model?",
      a: "I build a star schema first: facts in the middle, dimensions around them, one-to-many links, and filters flowing one way from dimension to fact. I add a proper date table. I do the cleanup upstream, in the warehouse or in Power Query, and use DAX for measures. A measure is worked out when someone looks at the report, using whatever filters are on at that moment. That is called filter context, and it is the main idea in DAX. CALCULATE changes those filters. So a share of total is the sales I can see, divided by the same sales with one filter removed. I use Import mode unless the data is too big or has to be close to live. I put row-level security on a dimension and test it with View As. If a page is slow, I open Performance Analyzer before I change anything.",
      short: "I build a star schema with one-way filters from dimensions to facts, and a proper date table. Cleanup happens upstream or in Power Query, and DAX is for measures. A measure is worked out when someone views the report, with whatever filters are on: that is filter context, and `CALCULATE` changes them. I use Import mode unless the data is too big or must be close to live, and put row-level security on a dimension.",
      points: ["**Star schema.** Facts in the middle, one-to-many links, filters flowing one way, and a proper date table.", "**Cleanup upstream.** Clean in the warehouse or Power Query; use DAX for measures.", "**Filter context.** A measure uses whatever filters are on when someone views the report; `CALCULATE` changes them.", "**Import by default.** Other modes only when data is too big or must be close to live.", "**Row-level security.** Put the rule on a dimension and test it with View As."],
      basis: "know",
      s: "pbi-star pbi-bidi dax-calc pbi-modes pbi-rls2 pbi-perf learn-desktop-measures",
      deep: [
        "**Context transition.** `CALCULATE` turns the current row into a filter. A measure used inside `SUMX` does this automatically. [[dax-calc]]",
        "**Variables** are worked out once. In Microsoft's example, that cut the query time by about half. [[dax-vars]]",
        "**Date table rules:** unique dates, no blanks, no gaps, full years. Mark it as a date table for classic time intelligence, the kind used above. Microsoft now recommends the newer calendar-based kind (still in preview in December 2026), which mostly does not need the mark. [[pbi-date]]",
        "**Size.** Imported data can shrink about 10 times. Shared capacity holds models up to 1 GB (as of December 2026). Remove columns first, build columns in Power Query, and turn off auto date/time. [[pbi-size]]",
        "**Refresh limits (as of December 2026).** 8 scheduled refreshes a day on shared capacity (Pro), and 48 on Premium Per User, Premium or Fabric capacity. A refresh must finish in 2 hours on shared and 5 hours on Premium. [[pbi-refresh]]",
        "**Incremental refresh** uses two parameters named exactly `RangeStart` and `RangeEnd`. [[pbi-incr]]",
        "**RLS applies only to Viewers.** Workspace Admins, Members and Contributors see everything. [[pbi-rls]] Put the rule on a dimension. That is often faster than a rule on the fact table, and the relationship carries it to the facts. It travels only along active relationships. [[pbi-rls2]]",
        "**One rule for everyone:** `[UserEmail] = USERPRINCIPALNAME()`. [[pbi-rls]]",
        "**PL-300 exam weights since April 20, 2026 (checked December 2026):** prepare data 25 to 30%, model 25 to 30%, visualize 25 to 30%, manage and secure 15 to 20%. Passing is 700. [[pl300]]",
        "**`SUM` or `SUMX`, with numbers.** Two charges: 20 kWh at $0.40 and 30 kWh at $0.50. Row by row that is 8 + 15 = $23. `SUM(kwh) * SUM(price)` gives 50 x 0.90 = $45, which is wrong."
      ] },
    { id: "service", group: "tools", imp: "less", title: "Power BI service, Power Query and Excel",
      why: "Move it to More important if the title says Power BI. Power Query is in 9 of 25 BI postings, the Power BI service in 6, and row-level security in 5 (our count). In a vendor's count of 68 Power BI interviews, slow reports came up in at least six, row-level security in at least five, and gateways in three [[v-ma-pbi]].",
      what: "You build in Desktop. People use the service. Know how a report gets from one to the other safely, and what to check when it does not refresh.",
      more: [
        "Models and DAX have their own topic. This one is about getting data in, and getting reports out to people.",
        { title: "The service, piece by piece",
          head: ["Piece", "Know this"],
          rows: [
            [
              "Workspace roles",
              "Admin, Member, Contributor and Viewer. Row-level security limits only Viewers [[pbi-rls]]"
            ],
            ["Apps", "One app can show different content to up to 25 groups of people [[pbi-apps]]"],
            ["Gateways", "Standard mode is shared by many people. Personal mode serves one [[pbi-gate]]"],
            ["Pipelines", "2 to 10 stages. The default is three: development, test, production [[pbi-deploy]]"],
            ["Trust badges", "Promoted, Certified and Master data [[pbi-endorse]]"],
            ["Usage report", "Covers the last 30 days (as of December 2026). You need edit access to open it [[pbi-usage]]"]
          ] },
        { title: "Power Query in practice",
          items: [
            "A **merge** is a join. An **append** stacks tables, like `UNION ALL`.",
            "Filter rows and remove columns in the first steps. A database can then do that work for you. [[pq-fold]]",
            "CSV and Excel files cannot fold, because there is no database behind them. [[pq-fold]]",
            "To check folding, right-click a step and look for \"View Native Query\". If your source normally offers it and it is grayed out, that step stopped the folding. [[pq-examples]]"
          ] },
        { title: "Excel tasks worth having ready (task list is our advice)",
          head: ["Task", "Use"],
          rows: [
            [
              "Fetch a value from another table",
              "`=XLOOKUP(A2, Stations[ID], Stations[City], \"not found\")` [[xl-xlookup]]"
            ],
            [
              "Total for one city and one month",
              "`=SUMIFS(Fees[Amount], Fees[City], \"Reston\", Fees[Date], \">=\"&DATE(2026,11,1), Fees[Date], \"<\"&DATE(2026,12,1))` [[xl-sumifs]]"
            ],
            ["Find repeated IDs", "`=COUNTIF(A:A, A2) > 1`"],
            ["Summarize by group", "A PivotTable"],
            ["Repeat the same cleanup each month", "Power Query, not copy and paste"]
          ] },
        { title: "Moving a report from Tableau or an older tool",
          items: [
            "List the reports, and who opens each one. Drop the ones nobody uses.",
            "Build the star model first, then the pages. Do not copy every chart.",
            "Compare the old and new numbers for the same dates and filters, and explain every difference. Microsoft says it is more common than you might think to find the mistake in the old report. [[pbi-migrate]]",
            "Check three more things: security, what people click, and speed. Most reports should show their charts in under 10 seconds. [[pbi-migrate]]",
            "Run both for a short time. Tell people the end date, then turn the old one off."
          ] },
        "The points without a link are our advice.",
        "**Also in BI postings** (our count): Microsoft Fabric in six, and Excel in four. Older Microsoft tools are rare: SSIS and SSAS in three each, and SSRS in one."
      ],
      breaks: [
        "**\"I share the workspace with everyone.\"** Editors see every row, and anyone can change the report by accident.",
        "**\"I publish straight to production.\"** Test the numbers and the security first.",
        "**\"Power Query or DAX, it does not matter.\"** Clean and join in Power Query or earlier. Use DAX for measures.",
        "**\"The refresh is green, so the data is right.\"** It only means that the load finished."
      ],
      checks: [
        "**Power BI Desktop:** The app on your computer where you build the model and the report.",
        "**Power BI service:** The website where reports are shared, refreshed and secured.",
        "**Workspace:** A shared folder in the service where a team keeps its reports and models.",
        "**App:** A tidy bundle of reports, published from a workspace for readers.",
        "**Gateway:** A program that lets the service reach data inside your company's network. [[pbi-gate]]",
        "**Deployment pipeline:** Moves content from development to test to production. [[pbi-deploy]]",
        "**Power Query:** The cleanup tool in Power BI and Excel. Its language is called M.",
        "**Query folding:** Power Query hands your steps to the database, which does the work. [[pq-fold]]",
        "**Microsoft Fabric:** Microsoft's wider data platform. Power BI is one part of it. [[fabric]]",
        "**OneLake:** Fabric's shared storage: one copy of the data that every tool can read. [[onelake]]"
      ],
      next: [
        { q: "The refresh is slow.",
          a: "Check folding first, then remove columns, then load only recent data (**Power BI**)." },
        { q: "Two teams need the same measures.",
          a: "Build one shared model, and let both teams connect their reports to it." },
        { q: "Who should be able to edit?", a: "As few people as possible. Everyone else gets the app." },
        { q: "How do you set up a gateway?",
          a: "Install the gateway in standard mode on a wired Windows computer that stays on, not a laptop, and keep its recovery key safe: you need it to move or restore the gateway. In Manage connections and gateways, add a connection whose server and database names match the ones in Desktop exactly. Then pick it in the semantic model's settings and schedule the refresh. A second gateway in a cluster keeps refreshes going when one fails. [[pbi-gw-install]] [[pbi-gw-source]]" },
        { q: "Personal or standard gateway?",
          a: "Personal mode serves one person, can't be shared, and refreshes only that person's import models. Standard mode serves many users and also handles DirectQuery, live connections and clusters. [[pbi-gate]]" },
        { q: "One old partition has wrong data.",
          a: "Scheduled refresh reloads only the recent partitions in the policy. On a Fabric or Premium capacity, Premium Per User or Embedded, refresh just that partition over the XMLA endpoint, in SSMS or Tabular Editor, or with the enhanced refresh API. Don't republish from Desktop: that removes the partitions and their data. [[pbi-incr-xmla]] [[pbi-incr]]" },
        { q: "When is a composite model useful?",
          a: "When a large fact table must stay in DirectQuery but its small dimension tables can be cached. Set those dimensions to Dual, so slicers answer from memory and the relationships stay regular. Relationships across source groups are always limited, and a query to one source can carry values from another, so check that this is allowed. [[pbi-storage]] [[pbi-composite]]" },
        { q: "The 6 a.m. refresh failed. What do you check?", a: "The error message first. Then the usual three: did a password expire, is the gateway running, did a column change at the source? Tell readers that they see yesterday's data before you start to fix it. A gateway problem hits every report that uses it, so look at the others. After the fix, check that the schedule is still on, because repeated failures turn it off." },
        { q: "What is query folding, and how do you see that it works?", a: "Power Query turns my steps into one query, and the database runs it. I right-click the last step and look for View Native Query. If folding stops halfway, the later steps run on my computer, on the gateway or in the service, and the refresh slows down. So filters and column choices come first. The step that breaks folding comes last, or moves into a database view. [[pq-fold]]" }
      ],
      q: "How do you get a report from your laptop to the whole company?",
      a: "I build the model and the report in Power BI Desktop and save it as a project, so the files can go in Git. I publish to a development workspace first. A deployment pipeline then moves it to test, and later to production. The data refreshes on a schedule. If the source sits inside our own network, the refresh goes through a gateway. I set row-level security in the model, and I give report readers the Viewer role, because people who can edit a workspace see every row. Before release, I test the security as a few real users. People open the report through an app, so they see a clean menu and not my work area. After a month I look at the usage numbers. If nobody opens a page, I ask why, and then I fix it or remove it.",
      short: "I build in Power BI Desktop, save it as a project for Git, and publish to a development workspace. A deployment pipeline moves it to test, then production, and refreshes from sources inside our network use a gateway. I set row-level security and give readers the Viewer role, because editors see every row, then test it as a few real users. People open the report through an app, and I check usage after a month.",
      points: ["**Desktop to Git.** Build in Power BI Desktop and save it as a project, so the files can go in Git.", "**Pipeline.** Publish to development, then a deployment pipeline moves it to test and production.", "**Refresh and gateway.** Data refreshes on a schedule, through a gateway if the source is inside our network.", "**Security.** Row-level security in the model, Viewer role for readers, tested as a few real users.", "**App and usage.** Readers open an app; after a month, fix or remove pages nobody opens."],
      basis: "know",
      s: "pbi-pbip pbi-deploy pbi-gate pbi-rls pbi-apps pbi-usage",
      deep: [
        "**Failed refreshes stop the schedule.** As of December 2026, after four failures in a row, or an error such as an expired password, Power BI turns the refresh schedule off. You have to turn it on again. [[pbi-sched]]",
        "**Incremental refresh depends on folding.** Microsoft calls it important that the date filter folds back to the source. [[pbi-incr]] If it does not, Power Query pulls everything and filters afterward.",
        "**`Formula.Firewall` errors** come from Power Query's Data Privacy Firewall. One kind says a query reads a data source and also uses another query, which the firewall did not allow (some products now relax this rule). The other kind says one query combines sources whose privacy levels cannot be used together. [[pbi-firewall]]",
        "**Projects in Git.** A Power BI project (PBIP) saves the model and the report as text files, so a teammate can review what changed. [[pbi-pbip]] PBIP has been generally available since September 2026. The model is saved as TMDL files (a text format for models) and the report in PBIR, a text-based report format that Microsoft is making the default. The service rollout resumed in June 2026; the Desktop date was not announced as of December 2026. [[pbi-archive]]",
        "**`VLOOKUP` traps.** It returns the closest match unless you add `FALSE`, and it can only return columns to the right of the one it searches. [[xl-vlookup]] `XLOOKUP` looks for an exact match by default. [[xl-xlookup]]",
        "**If the posting names Fabric,** learn two words. OneLake is the shared storage. A lakehouse is a set of files and tables in it that works like a database. [[fabric]] **Direct Lake**, which lets Power BI load those tables without a scheduled import, matters for any Power BI role. [[pbi-lake]] The PL-300 skills list dated April 20, 2026 asks you to choose between Direct Lake, DirectQuery and Import. [[pl300]]",
        "**Older Microsoft tools: Can skip,** unless the posting names them. SSRS makes paginated reports, the kind made for printing. Starting with SQL Server 2025, Microsoft puts on-premises reporting under Power BI Report Server instead (as of December 2026). [[ms-ssrs]] SSIS moves and cleans data. [[ms-ssis]] SSAS holds data models on a company's own server. Power BI's models run on the same engine, called Analysis Services. [[ms-ssas]]",
        "**Ready-made tests are short** (vendor pages as of December 2026). One vendor's Power BI test takes 10 minutes. [[v-testgorilla]] Another has 40 multiple-choice questions in 50 minutes. [[v-mettl]]",
        "**Row-level security in practice.** Put the managers in one security group, and give the group the role. A new manager then needs a place in the group and a row in the table that says who may see what. People without a role usually see no data at all. Test the rule as a real person: View As in Desktop, and Test as role in the service with a name under \"Now viewing as\". That does not work for a DirectQuery model with single sign-on, so sign in as a real viewer there. [[pbi-rls]]"
      ] },
    { id: "tableau", group: "tools", imp: "less", title: "Tableau",
      why: "Move it up if the posting names Tableau, as 20 of 46 do (our count). In larger counts it is in 49% of BI engineer ads and 42% of BI analyst ads [[b-skill-bie b-skill-bia]]. Tableau developers report questions on performance, joins and relationships, level of detail expressions, extracts and parameters [[c-exl c-deloitte-tab]].",
      what: "Know where each calculation happens and in what order the filters run.",
      more: [
        { title: "The three LOD types [[tab-lod]]",
          head: ["Type", "Level it uses", "Example use"],
          rows: [
            ["`FIXED`", "Only the fields you name", "Each driver's first charge date"],
            ["`INCLUDE`", "The view, plus a field you add", "Average per driver, shown by station"],
            ["`EXCLUDE`", "The view, minus a field you remove", "City total next to each station"]
          ] },
        [
          "**`FIXED` ignores filters in the view**, except extract, data source and context filters. [[tab-lod]]",
          "**Relationships first.** Tableau recommends them as your first approach and says joined data can repeat or lose values. [[tab-rel]]",
          "**Slow dashboards** usually have too many charts or too much data. Start with the performance recorder. [[tab-perf]]"
        ],
        "Tableau was not run for this guide. The logic is checked against Tableau's documentation, and the arithmetic was tested in SQL.",
        "**How much of an interview.** An analytics engineer candidate at Home Depot put Tableau at about 10 to 15% of it [[c-homedepot]] (candidate report only)."
      ],
      breaks: [
        "**\"`FIXED` respects every filter.\"** Only the first three kinds.",
        "**\"Relationships and joins are the same.\"** A join merges the tables for good. A relationship waits for the view.",
        "**\"Table calculations go back to the database.\"** They use the numbers in the view. [[tab-calc]]",
        "**\"Make everything a context filter.\"** Use one when the order matters."
      ],
      checks: [
        "**Dimension and measure:** A field you group by, and a number you aggregate.",
        "**Live and extract:** Live asks the source each time. An extract is a saved copy. [[tab-extract]]",
        "**Relationship:** A flexible link. Tableau picks the join for each view. [[tab-rel]]",
        "**Join:** A fixed merge of tables, set before you start. [[tab-rel]]",
        "**LOD expression:** A calculation at a level you choose: `FIXED`, `INCLUDE` or `EXCLUDE`. [[tab-lod]]",
        "**Context filter:** A filter that runs before the other filters in the view, so they see only what it lets through. Only extract and data source filters run earlier. [[tab-order]]",
        "**Table calculation:** Math on the numbers already in the view. [[tab-calc]]"
      ],
      next: [
        { q: "Live or extract?", a: "Extract for speed, [[tab-extract]] live when minutes matter." },
        { q: "How do you limit what each user sees?",
          a: "Use a filter tied to a security field in the data. Tableau calls that more secure than mapping users by hand. [[tab-rls]]" },
        { q: "Do you work mainly in Tableau or Power BI?",
          a: "Name your main tool first, then give its scale in one sentence each: the sources, the rows, the number of users and how often it refreshes (our advice). Then name one thing you built and who used it. If the job uses the other tool, say how your skills carry over, such as star schemas and checking totals against the source." },
        { q: "Write the year-over-year growth calculation.",
          a: "`(ZN(SUM([Sales])) - LOOKUP(ZN(SUM([Sales])), -1)) / LOOKUP(ZN(SUM([Sales])), -1)`, computed along the years. `LOOKUP` with -1 reads the previous row, and `ZN` turns a null into zero. The quick table calculation Year over Year Growth builds it for you. [[tab-pct]] [[tab-quick]]" },
        { q: "A year filter blanks the growth.",
          a: "Tableau applies a dimension filter before a table calculation, so with 2025 filtered out, 2026 has no previous year to compare with. Hide the 2025 column instead: Tableau's help says hiding keeps the calculation intact. [[tab-order]] [[tab-calctypes]]" },
        { q: "Power BI or Tableau for data modeling?",
          a: "Tableau relationships keep each table at its own level of detail and choose the join for each view, so totals don't double, and since 2024.2 they can link several fact tables. Power BI uses a star schema, with only one active filter path between two tables, and puts the logic in DAX measures. [[tab-rel]] [[pbi-rel]]" },
        { q: "Which Tableau visual does Power BI lack?",
          a: "Name one honestly, then say what you would do instead (our advice). Tableau's Show Me builds a box-and-whisker plot: a box for the middle half of the values, whiskers for the spread. [[tab-box]] Power BI has no built-in box plot, as of December 2026. [[pbi-visuals]] Add one from AppSource as a custom visual, which some companies must approve first, or use a Python or R visual. [[pbi-custom]] If you moved reports, say which you chose and why." },
        { q: "Your top 3 list shows one station after you filter to Reston. Why?", a: "Tableau works out the top 3 and the city filter at the same step, each on all the rows. The top 3 was chosen from every station, and only one of them is in Reston. Make the city filter a context filter. It runs first, and the top 3 is then chosen from Reston only." }
      ],
      q: "How do you work in Tableau?",
      a: "I start from the question the dashboard has to answer, then set up the data. I use relationships before joins, because Tableau then picks the join for each view and keeps each table at its own level. That avoids totals being counted twice. I use an extract when the data does not have to be live. For calculations, I ask what level the number belongs to. Normal totals follow the view. When I need a different level, like city revenue next to each station, I use a level of detail expression. The part people miss is filter order. FIXED is worked out before normal dimension filters, so a city filter will not change it unless I make that filter a context filter. Table calculations run near the end and use only what is in the view.",
      short: "I start from the question the dashboard must answer. I use relationships before joins, so Tableau picks the join for each view and totals are not counted twice. For a number at another level, like city revenue next to each station, I use a level of detail expression. Filter order matters: `FIXED` is worked out before dimension filters, so a city filter changes it only as a context filter.",
      points: ["**Question first.** Start from what the dashboard has to answer, then set up the data.", "**Relationships before joins.** Tableau picks the join per view and keeps each table at its own level.", "**Level of detail.** Use an LOD expression for a number at another level, like city revenue next to each station.", "**Filter order.** `FIXED` is worked out before dimension filters, so a city filter changes it only as a context filter.", "**Table calculations.** They run near the end and use only what is in the view."],
      basis: "know",
      s: "tab-rel tab-lod tab-order tab-calc help-calculations-calculatedfields-lod-overview",
      deep: [
        "**The order Tableau works in:** extract filters, data source filters, context filters, then sets and `FIXED`, then dimension filters, which include top N filters (Tableau applies the two at the same step), then `INCLUDE` and `EXCLUDE`, measure filters, table calculations and totals, table calculation filters, and last the trend and reference lines. [[tab-order]]",
        "**Table calculations** need every dimension in the view to be either partitioning (where to restart) or addressing (which way to move). [[tab-calc]]",
        "**A view with more than 1,000 marks** may be drawn by the server, and those views do not yet meet accessibility standards. [[tab-access]]",
        "**Extract refresh** can be full or incremental. Incremental adds the new rows. Since version 2024.2 it can also reload a recent period, such as the last two months. [[tab-refresh]] Corrections older than that are still missed, so plan a full refresh now and then.",
        "**Same idea, two tools.** One value for each customer, whatever the view shows: `ALLEXCEPT` inside `CALCULATE` in Power BI, `{FIXED [Customer ID] : ...}` in Tableau. Two dates and one calendar: `USERELATIONSHIP` in a measure in Power BI, relationships or a table with every date (a date scaffold) in Tableau. Different rows for each user: roles with row-level security in Power BI, user filters in Tableau, or data policies on virtual connections, which need Data Management. [[help-rls-options-overview]]"
      ] },
    { id: "looker", group: "tools", imp: "less", title: "Looker and LookML",
      why: "Move it up if the posting names Looker or LookML. Looker is in 15 of 46 postings, and LookML in 3 (our count), two of them Looker developer jobs in Tysons [[j-credence1 j-credence2]]. We found almost no candidate reports about LookML questions, so the questions below come from the docs.",
      what: "You describe the data once in code. Looker writes the SQL.",
      more: [
        { title: "A view and an Explore",
          code: "view: sessions {\n  sql_table_name: analytics.fct_sessions ;;\n  dimension: session_id {\n    primary_key: yes\n    type: number\n    sql: ${TABLE}.session_id ;;\n  }\n  dimension_group: started {\n    type: time\n    timeframes: [date, week, month]\n    sql: ${TABLE}.started_at ;;\n  }\n  measure: energy_kwh {\n    type: sum\n    sql: ${TABLE}.kwh ;;\n  }\n}\n\nexplore: sessions {\n  join: session_fees {\n    type: left_outer\n    relationship: one_to_many\n    sql_on: ${sessions.session_id} = ${session_fees.session_id} ;;\n  }\n}" },
        [
          "**`${TABLE}.kwh`** points at a database column. **`${sessions.session_id}`** points at a LookML field. [[lk-ref]]",
          "**Ratios:** a measure of `type: number` divides two measures, for example `${revenue} / NULLIF(${sessions.energy_kwh}, 0)`. [[lk-meas]]",
          "**Row access:** `access_filter` ties a field to a user attribute. Add it to every Explore that needs it, or that Explore shows all rows. [[lk-access]]"
        ],
        "Looker was not run for this guide. The code passes a LookML parser, which checks its form and not its results."
      ],
      breaks: [
        "**\"Looker stores a copy of the data.\"** It queries your database and caches results. [[lk-cache]]",
        "**\"`relationship` is only a note for developers.\"** Looker needs it to calculate correct measures. [[lk-rel]]",
        "**\"No error means the join is right.\"** Compare the total with and without the join.",
        "**\"Looker Studio is part of Looker.\"** It is a separate, free reporting tool. Since April 10, 2026 it is called Data Studio again. [[lk-datastudio]]"
      ],
      checks: [
        "**LookML:** Looker's language for describing tables, joins and calculations. [[lk-what]]",
        "**View:** A file that lists the fields of one table. [[lk-terms]]",
        "**Explore:** The starting point for a query, with its allowed joins. [[lk-terms]]",
        "**Dimension and measure:** A field to group by, and an aggregate. [[lk-meas]]",
        "**Dimension group:** One time column turned into date, week, month and more. [[lk-dimgroup]]",
        "**Symmetric aggregates:** Looker's way to avoid double counting after a join. [[lk-sym]]",
        "**Persistent derived table (PDT):** A query result Looker saves in your database and rebuilds on a schedule. [[lk-derived]]"
      ],
      next: [
        { q: "Where does the logic go, LookML or dbt?",
          a: "Row-level cleanup and heavy joins in dbt. Aggregations and labels in LookML (our advice)." },
        { q: "Why is the data old?", a: "Check the cache policy first, [[lk-cache]] then the pipeline." },
        { q: "A user says that the Explore is slow. What do you do?", a: "Read the SQL that Looker wrote, and run it in the warehouse to see what it reads. Then, cheapest first: add a default date filter, remove joins that nobody uses, tie the cache to the data load, and last build a summary table, with aggregate awareness, a persistent derived table or dbt." },
        { q: "Energy goes from 110 to 150 kWh when you add a fee field. Why, and how do you fix it?", a: "The join repeats sessions: one with two fee rows is counted twice. Looker can count each row once, with symmetric aggregates, but only if it knows the shape of the join. So give both views a primary key, and set `relationship: one_to_many`, because the default is many to one. Then test it: run the energy measure alone, and again with a fee field. It has to stay at 110. [[lk-sym]]" }
      ],
      q: "What is LookML?",
      a: "LookML is how you describe your data to Looker, in code. A view maps to a table and lists its dimensions, which you group by, and its measures, which are the totals. An Explore says which views can be joined and how. A business user picks fields, and Looker writes the SQL. So the definition of revenue lives in one file, under version control, and every dashboard uses it. The two things I check first are the primary key on each view and the relationship on each join. If one session has many fee lines, that join is one to many. Looker needs both settings to avoid counting energy twice. If the relationship is wrong, totals can be wrong with no error. If the key has repeats, Looker checks it when it adds up after a join, and shows an error. For heavy queries I would build the table in dbt, or use a persistent derived table.",
      short: "LookML is how you describe your data to Looker, in code. A view describes one table's dimensions and measures, an Explore says which views join, and Looker writes the SQL, so revenue is defined in one file, under version control. I check the primary key on each view and the relationship on each join, because Looker needs both to avoid counting twice. If the relationship is wrong, totals can be wrong with no error.",
      points: ["**Code for Looker.** LookML describes the data; Looker writes the SQL from it.", "**Views and Explores.** A view lists a table's dimensions and measures; an Explore says which views join and how.", "**One definition.** Revenue is defined in one file, under version control, and every dashboard uses it.", "**Key and relationship.** Both are needed to avoid double counting; a wrong relationship can give wrong totals with no error.", "**Heavy queries.** Build the table in dbt, or use a persistent derived table."],
      basis: "know",
      s: "lk-what lk-terms lk-sym lk-pk lk-pkerror lk-derived",
      deep: [
        "**Defaults:** `relationship` is `many_to_one`. [[lk-rel]] Join type is `left_outer`. [[lk-type]] Leaving the default on a one-to-many join is an easy mistake.",
        "**Symmetric aggregates need a primary key on both sides** of the join. [[lk-pk]] For a key made of several columns, make one dimension that joins them together. [[lk-pk]] In Looker's own example, the right total is 124.84 and a plain sum after the join gives 223.44. [[lk-sym]]",
        "**Cache:** one hour by default. Even at zero, results may be stored for up to 10 minutes. [[lk-cache]] Datagroups tie the cache to your data load. [[lk-cache]]",
        "**Derived tables:** native ones use LookML, SQL ones use a query. Neither is saved unless you add a persistence rule. [[lk-derived]]",
        "**Aggregate awareness** sends a query to the smallest summary table that can answer it. [[lk-agg]]",
        "**Measure rules:** `filters` works on aggregate measures such as `sum`. It does not work on `type: number`. [[lk-meas]]"
      ] },
    { id: "dashboard", group: "tools", imp: "more", title: "Critiquing and improving a dashboard",
      why: "Dashboards are in 22 of 25 BI postings and 11 of 21 analytics engineer ones (our count), so the tag is for BI titles. Amazon's prep video tells you to be ready to talk about a dashboard you have built [[amazon-bie-video]]. We found few reports of the exact exercise, reviewing a dashboard, so that part of the tag rests on postings.",
      what: "Ask who uses it and what they decide. Then check the number, the message and the design, in that order.",
      more: [
        { head: ["Look at", "Ask", "Common fault", "Fix"],
          rows: [
            [
              "Purpose",
              "What decision does this support?",
              "Shows everything, answers nothing",
              "One question per page"
            ],
            [
              "Trust",
              "Is it right, defined and dated?",
              "No definition, no refresh time",
              "Add both, and check one total"
            ],
            [
              "Message",
              "What do I see first?",
              "Logo or filters at the top left",
              "Put the key number there [[tab-dash]]"
            ],
            ["Context", "Is this good or bad?", "A bare number", "Add target, change and trend"],
            ["Chart choice", "Does the shape fit the question?", "Pie with 12 slices", "Sorted bars"],
            ["Color", "Does color mean something?", "Ten colors", "Neutral base, one highlight [[tab-visual]]"],
            ["Access", "Can everyone read it?", "Red and green only", "Add labels or shapes [[wcag-color]]"],
            [
              "Speed",
              "Does it load quickly?",
              "Too many visuals",
              "Fewer charts; detail on a second page [[tab-perf]]"
            ]
          ] },
        { title: "Five things to say about a dashboard you built [[amazon-bie-video]]",
          items: [
            "Why you built it, and for whom.",
            "Which design choices you made.",
            "What people can click or filter.",
            "Where the data comes from.",
            "What it changed for the people who use it."
          ] },
        "The same video describes a second version: the interviewer hands you a data set and asks questions like a director would. You say which chart would answer them best, and why.",
        "**How to say it in an interview** (our advice): start with one thing that works. Name the biggest problem and its effect on the decision. Offer a fix. Then rank the rest."
      ],
      breaks: [
        "**Starting with colors and fonts.** Start with the decision.",
        "**\"I would add more filters.\"** Filters push the work onto the reader.",
        "**\"I would rebuild it.\"** Rank the fixes, and do the small ones first.",
        "**Naming only faults.** Say what works too. Someone in the room may have built it."
      ],
      checks: [
        "**KPI:** A number the team has agreed to manage by.",
        "**Context:** What a number is compared with: a target, last month, a trend.",
        "**Visual hierarchy:** Size and position that show what matters most.",
        "**Z-layout:** Placing the key item at the top or left, because people read that way. [[tab-visual]]",
        "**Drill-down:** Going from a total to the detail behind it.",
        "**Contrast ratio:** How far text stands out from its background. [[wcag-text]]"
      ],
      next: [
        { q: "The VP likes the pie chart.",
          a: "Ask what they use it for. Show both versions with their own data. If they still prefer it, keep it and move on." },
        { q: "How do you know a dashboard is working?",
          a: "People open it when the decision comes up, and they stop asking for the number by email. Look at use by person, not total views. Retire pages nobody has opened in a quarter, after telling the owner. Power BI's own usage report covers only the last 30 days (as of December 2026), [[pbi-usage]] so write the numbers down every month." },
        { q: "You can make one change. Which?",
          a: "The one that fixes a wrong or misleading number. If the numbers are right, add context to the main one." },
        { q: "Two slicers make the totals disagree.",
          a: "Each slicer filters every visual on its page by default, other slicers too. If one card must ignore a slicer, set that with Edit interactions and say so in the card's title. To keep a choice the same on several pages, use Sync slicers rather than separate copies that can drift apart. [[pbi-interact]] [[pbi-slicers]] Also check each visual's own filters in the Filters pane: a hidden filter still applies, though readers can't see it. [[pbi-filters]]" },
        { q: "Build an executive dashboard in Excel.",
          a: "Keep the raw data as a table on its own sheet and build PivotTables from it, so the model stays intact (our advice). Put the PivotTables, slicers and a timeline on one sheet. Connect each slicer to every PivotTable with Report Connections. Double-clicking a total shows its rows on a new sheet. [[xl-slicers]] [[xl-details]] A conditional formatting rule on a variance column flags anomalies against a limit agreed in advance: `=ABS($D2)>10%` marks gaps over 10% either way. [[xl-cf]]" },
        { q: "How do you design a dashboard for a program manager?", a: "Ask what they decide each week, and which numbers would change that decision. Put three to five of those first, each next to a target or last year, then one trend. Details go on a second page. Write the unit, the definition and the refresh date on the page. After a month, check who opens it." },
        { q: "A manager wants 25 charts on one page. What do you do?", a: "Ask what they do with it on Monday morning, and build one page for that. The rest goes on detail pages. Offer a trial: two weeks with the short page, and a chart that they miss comes back. Sit with them while they use the page, and note which charts lead to an action." },
        { q: "Walk me through a dashboard you built, from the first request to the result.", a: "Go in this order: who needed it and why, the design, what people can click, where the data comes from, and what changed. A made-up example: \"Operations managers for about forty stations decide each Monday where to send a technician. They pulled the numbers from three spreadsheets. My page shows the stations that are out of service at the top left, next to last week and the target, with a filter by region. The numbers come from the session logs through dbt, and I check the totals against billing. The Monday meeting went from an hour to twenty minutes.\" Tell your own, and have one thing ready that you would do differently. If the real one is private, draw it with made-up numbers." },
        { q: "What is a KPI, and how would you show one?", a: "A key performance indicator: a number that the team has agreed to manage by. Show it at the top left, next to its target, the change and the trend. Say on the page what it means and when the data was last loaded." }
      ],
      q: "Here is a dashboard. What would you change?",
      a: "Before I talk about colors, I want to know three things: who uses this, what do they decide with it, and how often do they open it? Then I go in order. Is the number right, and does the page say what it means and when it was updated? Can I find the main answer in a few seconds, at the top left? Does each number have something to compare it with, like a target or last month? Does each chart fit its question: lines for time, bars for comparing? After that come the smaller things: too many charts, colors with no meaning, text that is hard to read. I would pick the two or three changes that help the decision most, try them with one real user, and check later whether people act on it.",
      short: "Before colors, I ask who uses it, what they decide with it, and how often they open it. Then I check in order: is the number right, defined and dated; is the main answer at the top left; does each number have a comparison; does each chart fit its question. Smaller things come after. I pick the two or three changes that help the decision most and try them with one real user.",
      points: ["**Users first.** Who uses it, what they decide with it, and how often they open it.", "**Trust.** The number is right, and the page says what it means and when it was updated.", "**Message and context.** Main answer at the top left; each number compared with a target or last month.", "**Chart fits question.** Lines for time, bars for comparing; colors and clutter come later.", "**Two or three changes.** Pick the ones that help the decision most, and try them with one real user."],
      basis: "know",
      s: "tab-dash tab-visual pbi-tips",
      deep: [
        "**Views on one dashboard:** 2 or 3. [[tab-dash]]",
        "**Page length:** one screen, with no scrolling if you can. [[pbi-tips]]",
        "**Pie charts:** fewer than 8 categories. [[pbi-tips]]",
        "**Digits shown:** no more than 3 or 4, such as 3.4 million. [[pbi-tips]]",
        "**Text contrast:** at least 4.5 to 1, or 3 to 1 for large text. [[wcag-text]] Parts of a chart need at least 3 to 1. [[wcag-graph]]",
        "**Color vision:** about 1 in 12 men of Northern European ancestry have red-green color vision deficiency, the most common kind. Never let color alone carry the meaning. [[nei]]",
        "**Chart choice:** a line for change over time, a bar for comparing categories, a bullet chart for progress against a goal. A symbol map shows totals and a filled map shows rates. [[tab-visual]] Avoid 3D charts. [[pbi-tips]]",
        "**Small numbers:** \"up 100%\" can mean 1 became 2. Show the count next to the rate (our advice).",
        "**Cut-off axes:** a bar chart that does not start at zero makes small gaps look big.",
        "**Two axes:** you can make any two lines appear to match. Use two charts.",
        "**Part of a month:** today's month always looks low. Compare the same number of days.",
        "**If they show you a dashboard,** ask out loud who it is for. If they answer \"you decide\", state an assumption: \"I will assume that this is for a regional manager who checks it every Monday.\""
      ] }
  ]);
})();
