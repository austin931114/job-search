// BI and analytics engineering interview guide, part 7: questions that candidates report and the site did not answer yet.
// SQL retention, table relationships, Excel (PivotTable, lookups, duplicates, the last check, cleaning) and Power BI. Written 2026-12-24.
// Each fact was read on the linked page that day. The SQL ran on PostgreSQL 16, the Excel formulas in LibreOffice 25.8, and the
// Python code in pandas 3.1.2. The one DAX measure was checked against Microsoft's pages and not run.
(function () {
  var G = window.INTERVIEW.bi, DOC = "Official documentation";
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g5-pgdate": { g: DOC, t: "PostgreSQL: date and time functions", u: "https://www.postgresql.org/docs/current/functions-datetime.html" },
    "g5-pgagg": { g: DOC, t: "PostgreSQL: aggregate functions", u: "https://www.postgresql.org/docs/current/functions-aggregate.html" },
    "g5-rel": { g: DOC, t: "Power BI: model relationships", u: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand" },
    "g5-11": { g: DOC, t: "Power BI: one-to-one relationships", u: "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-one-to-one" },
    "g5-mm": { g: DOC, t: "Power BI: many-to-many relationships", u: "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many" },
    "g5-pivot": { g: DOC, t: "Excel: create a PivotTable", u: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576" },
    "g5-fields": { g: DOC, t: "Excel: arrange the fields of a PivotTable", u: "https://support.microsoft.com/en-us/office/use-the-field-list-to-arrange-fields-in-a-pivottable-43980e05-a585-4fcd-bd91-80160adfebec" },
    "g5-drill": { g: DOC, t: "Excel: show the details behind a PivotTable value", u: "https://support.microsoft.com/en-us/office/expand-collapse-or-show-details-in-a-pivottable-or-pivotchart-d70d7e70-d230-4d45-81db-1f5e39bcb394" },
    "g5-refresh": { g: DOC, t: "Excel: refresh a PivotTable", u: "https://support.microsoft.com/en-us/office/refresh-pivottable-data-6d24cece-a038-468a-8176-8b6568ca9be2" },
    "g5-xlookup": { g: DOC, t: "Excel: XLOOKUP", u: "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929" },
    "g5-filter": { g: DOC, t: "Excel: FILTER, with two conditions", u: "https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759" },
    "g5-sumifs": { g: DOC, t: "Excel: SUMIFS", u: "https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b" },
    "g5-countif": { g: DOC, t: "Excel: COUNTIF", u: "https://support.microsoft.com/en-us/office/countif-function-e0de10c6-f885-4e71-abb4-1f464816df34" },
    "g5-dups": { g: DOC, t: "Excel: filter for unique values or remove duplicates", u: "https://support.microsoft.com/en-us/office/filter-for-unique-values-or-remove-duplicate-values-ccf664b0-81d6-449b-bbe1-8daaec1e83c2" },
    "g5-trace": { g: DOC, t: "Excel: trace precedents and dependents", u: "https://support.microsoft.com/en-us/office/display-the-relationships-between-formulas-and-cells-a59bef2b-3701-46bf-8ff1-d3518771d507" },
    "g5-err": { g: DOC, t: "Excel: find errors in formulas", u: "https://support.microsoft.com/en-us/office/detect-errors-in-formulas-3a8acca5-1d61-4702-80e0-99a36a2822c1" },
    "g5-links": { g: DOC, t: "Excel: links to other workbooks", u: "https://support.microsoft.com/en-us/office/find-links-external-references-in-a-workbook-fcbf4576-3aab-4029-ba25-54313a532ff1" },
    "g5-inspect": { g: DOC, t: "Office: Document Inspector", u: "https://support.microsoft.com/en-us/office/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks-356b7b5d-77af-44fe-a07f-9aa4d085966f" },
    "g5-sub": { g: DOC, t: "Excel: SUBTOTAL, and hidden rows", u: "https://support.microsoft.com/en-us/office/subtotal-function-7b027003-f060-4ade-9040-e478765b9939" },
    "g5-clean": { g: DOC, t: "Excel: top ten ways to clean your data", u: "https://support.microsoft.com/en-us/office/top-ten-ways-to-clean-your-data-2844b620-677c-47a7-ac3e-c2e157d1db19" },
    "g5-pdread": { g: DOC, t: "pandas: read_csv", u: "https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html" },
    "g5-pdnum": { g: DOC, t: "pandas: to_numeric", u: "https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html" },
    "g5-pddate": { g: DOC, t: "pandas: to_datetime", u: "https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html" },
    "g5-pddup": { g: DOC, t: "pandas: drop_duplicates", u: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html" },
    "g5-perf": { g: DOC, t: "Power BI: Performance Analyzer", u: "https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer" },
    "g5-opt": { g: DOC, t: "Power BI: optimization guide", u: "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization" },
    "g5-reduce": { g: DOC, t: "Power BI: make an Import model smaller", u: "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction" },
    "g5-var": { g: DOC, t: "DAX: use variables", u: "https://learn.microsoft.com/en-us/dax/best-practices/dax-variables" },
    "g5-filt": { g: DOC, t: "DAX: avoid FILTER as a filter argument", u: "https://learn.microsoft.com/en-us/dax/best-practices/dax-avoid-avoid-filter-as-filter-argument" },
    "g5-param": { g: DOC, t: "Power BI: field parameters", u: "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters" },
    "g5-cg": { g: DOC, t: "Power BI: create calculation groups", u: "https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups" },
    "g5-ascg": { g: DOC, t: "Analysis Services: calculation groups", u: "https://learn.microsoft.com/en-us/analysis-services/tabular-models/calculation-groups" },
    "g5-rankx": { g: DOC, t: "DAX: RANKX", u: "https://learn.microsoft.com/en-us/dax/rankx-function-dax" }
  });
  G.topics = (G.topics || []).concat([
    { id: "comeback", group: "sql", imp: "more", title: "Monthly retention in SQL: who came back?",
      why: "Two reports from 2025 ask for a query of this kind, one for a data engineer and one for a data analyst: active users and how many return, and users who never booked again.",
      what: "**Retention** is the share of a group that comes back. A **cohort** is that group, for example everybody who signed up in January. You divide the people who came back by the people who signed up, not by everybody who is active.",
      more: [
        { title: "Next-month retention (tested)",
          code: "with cohort as (\n  select user_id, date_trunc('month', signup_date) as signup_month\n  from users\n),\nactive as (\n  select distinct user_id, date_trunc('month', activity_date) as active_month\n  from activity\n)\nselect c.signup_month::date as signup_month,\n       count(*) as signed_up,\n       count(a.user_id) as came_back,\n       round(100.0 * count(a.user_id) / count(*), 1) as pct\nfrom cohort c\nleft join active a\n  on a.user_id = c.user_id\n and a.active_month = c.signup_month + interval '1 month'\n-- only months whose next month is over\nwhere c.signup_month + interval '2 months' <= date_trunc('month', current_date)\ngroup by c.signup_month\norder by c.signup_month;",
          note: "Sample: 3 users signed up in January, and 2 of them were active in February, so 66.7%. Without `distinct`, one user with two active days counted twice, and January showed 4 signups and 75% (tested). Run on December 24, the query ends with October (tested)." },
        { title: "Daily, weekly and monthly active users on one day (tested)",
          code: "select count(distinct user_id) filter (where activity_date = date '2026-02-15') as daily,\n       count(distinct user_id) filter (where activity_date > date '2026-02-15' - 7) as weekly,\n       count(distinct user_id) as monthly\nfrom activity\nwhere activity_date > date '2026-02-15' - 30\n  and activity_date <= date '2026-02-15';",
          note: "Each window counts a person once. Say if a month means 30 days or a calendar month." },
        { title: "Users who never booked again after their first cancellation (tested)",
          code: "with first_cancel as (\n  select user_id, min(cancelled_at) as first_cancel\n  from bookings\n  where cancelled_at is not null\n  group by user_id\n)\nselect round(100.0 * count(*) filter (where not exists (\n         select 1 from bookings b\n         where b.user_id = f.user_id and b.booked_at > f.first_cancel\n       )) / count(*), 1) as pct_never_again\nfrom first_cancel f;",
          note: "In the sample, 4 users cancelled and 2 never booked again, so 50%. People who never cancelled aren't in the bottom number." }
      ],
      breaks: [
        "**An inner join.** It drops everybody who didn't come back, and the result is always 100%.",
        "**No `distinct`.** A user with ten active days becomes ten rows, and both counts are wrong.",
        "**Leaving out only the newest month.** On December 24, November's next month isn't over either. In a test where half of the users came back, November showed 40% (tested).",
        "**Whole-number division.** In PostgreSQL, 2 / 3 gives 0. Write `100.0 *` first."
      ],
      checks: [
        "**Cohort:** People who started in the same period.",
        "**Retention:** The share of a cohort that is active in a later period.",
        "**`date_trunc`:** Cuts a date down to the first moment of its month. [[g5-pgdate]]",
        "**Why `count(a.user_id)` works:** `count` of a column skips the empty values, so rows without a match don't count. [[g5-pgagg]]"
      ],
      next: [
        { q: "Is it the next calendar month, or 30 days?", a: "Ask, because the numbers differ. Somebody who signs up on January 31 has a whole month to come back either way, but with calendar months February 1 already counts as a return. For a fair comparison between people, use days since signup." },
        { q: "Show all later months, not only the next one.", a: "Take the equality on the month out of the join. Compute the number of months between signup and activity, group by signup month and that number, and divide by the size of the cohort, which you count once in its own step." },
        { q: "January is at 66% and February at 50%. Is the product getting worse?", a: "Not enough to say. I'd look at the size of both groups first, then at what changed: the channel that people came from, the country, the version of the app. A small group moves a lot by chance." }
      ],
      q: "Of the users who signed up each month, what share came back the next month? Write the SQL.",
      a: "First I'd ask what counts as active, and if the next month means the calendar month. Say it does. I need two lists. The first has one row per user with the month of the signup. The second has one row per user and month with any activity. I use distinct there, because a user can have many active days, and I want to count people. Then I join the second list to the first on the same user, and on an active month that's exactly one month after the signup month. It has to be a left join, so the people who never came back stay in the result. Then I group by signup month. Count star gives me the signups, and a count of the user column from the right side gives me the people who came back, because count skips empty values. I show a signup month only when the month after it is over. On December 24, the last one is October. At the end I check that the signups add up to the number of users from those months.",
      short: "First I ask what counts as active, and if the next month is a calendar month. Then I make two lists: each user's signup month, and one row per user and active month. I left join the second list on the same user and the month after signup, so people who never came back stay in. The share is matched users divided by signups. I show a month only when the month after it is over.",
      points: ["**Define it first.** What counts as active? A calendar month, or 30 days?", "**One row per user and month.** `distinct` stops a busy user from counting twice.", "**Left join on the next month.** So people who never came back stay in the count.", "**Divide by the signups.** People who came back, over everybody in that month.", "**Only finished months.** On December 24, the last one is October, not November."],
      basis: "know", s: "g5-pgdate g5-pgagg" },

    { id: "relations", group: "model", imp: "more", title: "Table relationships: one-to-one, one-to-many, many-to-many",
      why: "A 2026 question list for Power BI interviews has this one, and it's the base of every question on joins that go wrong.",
      what: "A **relationship** says how many rows of one table can belong to one row of the other table. The **one** side has unique values in the linking column. The **many** side can repeat them. [[g5-rel]]",
      table: { head: ["Kind", "Example", "How you build it", "Watch out for"],
        rows: [
          ["One-to-many", "One customer, many orders", "The customer ID stands in every order", "Adding up a customer's value after the join counts it once per order"],
          ["One-to-one", "A product, and its extra details from another system", "The same unique ID in both tables", "Often it should be one table [[g5-11]]"],
          ["Many-to-many", "Customers and bank accounts: a joint account has two owners", "A third table with one row per customer and account [[g5-mm]]", "An account's balance counts once for each owner"]
        ] },
      more: [
        "**A test that takes a minute.** Count the rows of a table, then count the distinct values of the key. If both numbers are the same, that's the one side. Then join, and compare the row count and one total before and after.",
        "**What a wrong guess does.** In a small example, two orders had a freight of 15 and 5, so 20 together. After a join to the order lines the sum was 35, because one order had two lines (tested).",
        "**In Power BI**, the program looks at the data and picks the kind by itself. It can guess wrong, for example when a table is still empty or a column has no repeats yet. So I check it. [[g5-rel]]",
        "**Filters in Power BI** always go from the one side to the many side. The other direction is optional, and Microsoft advises to use it rarely. [[g5-rel pbi-bidi]]"
      ],
      breaks: [
        "**\"Many-to-many is an error.\"** It's normal in real life. The answer is a table in the middle.",
        "**Naming the kinds without an example.** The interviewer asked for one of each.",
        "**A direct many-to-many link in Power BI as the first idea.** For two dimension tables, Microsoft advises a bridging table. [[g5-mm]]"
      ],
      checks: [
        "**Primary key:** The column, or columns, that make a row unique.",
        "**Foreign key:** A column that holds the key of another table.",
        "**Cardinality:** The technical word for the kind of relationship.",
        "**Bridging table:** The table in the middle, with one row for each pair."
      ],
      next: [
        { q: "How do you store students and courses?", a: "One table for students, one for courses, and one for enrollments, with a student ID and a course ID in every row. The pair is unique. Facts about the pair, such as the grade and the date, belong in that third table." },
        { q: "When is one-to-one right?", a: "When the second half has other rules. For example, salaries stand in their own table, because few people may read them, or most rows have no value there. If there's no such reason, I'd merge the two tables." },
        { q: "Your total went up after a join. What happened?", a: "The key repeats on the side that I joined. I count the rows per key there, and then total that side first, or pick one row per key, before I join again." },
        { q: "Which join goes with which kind?", a: "The kind doesn't pick the join. A left join keeps rows without a match, an inner join drops them. The kind only tells me if rows can multiply." }
      ],
      q: "Which kinds of table relationships are there? Give me an example of each.",
      a: "There are three. The most common one is one-to-many. One customer has many orders, and each order has one customer. So the customer ID is unique in the customer table and repeats in the orders. The second is one-to-one. One product has one row in the sales system and one row with extra details from another system. That's rare, and often the two tables should be one. The third is many-to-many. A customer can have several bank accounts, and a joint account has several customers. I can't store that with one column on either side. So I add a table in the middle with one row for each pair of customer and account, and I get two one-to-many relationships. I care about this because of totals. When I join on a key that repeats, rows multiply and sums are too high. So before I join, I check that the key is unique on the side where I expect it, and after the join I compare one total.",
      short: "There are three. One-to-many is the most common: one customer has many orders, and each order has one customer. One-to-one is rare: a product and its extra details from another system, and often that should be one table. Many-to-many is customers and joint bank accounts. For that I add a table in the middle with one row per pair. It matters, because a join on a repeated key makes totals too high.",
      points: ["**One-to-many.** One customer, many orders. This is the most common kind.", "**One-to-one.** A product and its details in another table. Often it should be one table.", "**Many-to-many.** Customers and joint accounts. It needs a third table with one row per pair.", "**Check the key.** Compare the row count with the count of distinct keys.", "**Why it matters.** A join on a repeated key multiplies rows, and sums get too high."],
      basis: "know", s: "g5-rel g5-11 g5-mm" },

    { id: "pivot", group: "tools", imp: "more", title: "PivotTable: what it's for, and how you build one",
      why: "A question list for Excel interviews from 2025 and 2026 has this one, and it says that five interviews had it. Excel tests ask you to build one, too.",
      what: "A **PivotTable** turns a long list into a small summary, for example sales by region and month, without a formula. The list stays as it is.",
      table: { title: "The four areas, with sales as the example", head: ["Area", "What goes in", "Example"],
        rows: [
          ["Rows", "The groups you want to read down the side", "Region"],
          ["Columns", "The groups across the top", "Month"],
          ["Values", "The number to add up, count or average", "Sum of amount"],
          ["Filters", "What the whole table is limited to", "Year 2026"]
        ] },
      more: [
        { title: "Build it step by step (Excel for Windows)", steps: [
          "Check the list: one header row, no empty header, one kind of value per column. [[g5-pivot]]",
          "Turn the list into a table with Ctrl+T, so that new rows belong to it.",
          "Select a cell in it, then Insert, PivotTable, New Worksheet. [[g5-pivot]]",
          "Drag Region to Rows, Month to Columns, and Amount to Values.",
          "Check the calculation. Numbers get Sum. If Excel reads the column as text, it shows Count. [[g5-pivot]]",
          "Compare the grand total with a plain sum of the column."
        ] },
        "**Share of the total.** Open Value Field Settings, then Show Values As, and pick % of Grand Total. To see the amount and the share side by side, drag the field into Values twice. [[g5-pivot]]",
        "**See the rows behind a number.** Double-click a value. Excel puts those rows on a new sheet. [[g5-drill]] That's the quickest way to check a number that looks wrong.",
        "**New data.** As of December 2026, most versions of Excel need a refresh (Alt+F5). Auto Refresh is only for the Microsoft 365 Insider program. [[g5-refresh]]"
      ],
      breaks: [
        "**Count instead of Sum.** One text value among the numbers can cause it. Fix the column, not only the setting. [[g5-pivot]]",
        "**Forgetting to refresh.** The table shows the old numbers and gives no warning.",
        "**A fixed range as the source.** New rows at the end are missing. An Excel table grows with the data.",
        "**An average of averages.** Add the parts and divide, or take the average from the raw rows."
      ],
      checks: [
        "**Rows and columns:** The groups.",
        "**Values:** The numbers for each group.",
        "**Refresh:** Reads the source again.",
        "**Slicer:** Buttons on the sheet that filter the PivotTable."
      ],
      next: [
        { q: "When would you use SUMIFS instead?", a: "When the layout is fixed, such as a monthly report with set cells, or when the next formula needs the number. A PivotTable is better for a first look and for questions that change." },
        { q: "The PivotTable shows Count of Amount. Why?", a: "Excel reads the column as text. Often a few cells hold a number as text, or a word such as n/a. I fix those cells, refresh, and set the field to Sum. [[g5-pivot]]" },
        { q: "Your new rows are missing after a refresh.", a: "The source is a fixed range that ends too early. I turn the data into an Excel table and point the PivotTable at it with Change Data Source." }
      ],
      q: "What is a PivotTable for, and how do you build one?",
      a: "It's for questions like \"how much did we sell per region and month\", when I have a long list and don't want to write formulas. It groups the rows and adds them up, and I can change the groups in seconds. To build one, I first check the list. It needs one header row, and each column has one kind of value. I turn it into an Excel table, so new rows are part of it. Then I choose Insert, PivotTable, and put it on a new sheet. I drag region to rows, month to columns and amount to values. If I only want this year, I put the year in filters. Then I check two things. The value field should say Sum and not Count, because Count often means that some numbers are stored as text. And the grand total should match the sum of the column. When new data comes in, I refresh it. For a single number that another formula needs, I'd use SUMIFS instead.",
      short: "A PivotTable summarizes a long list without formulas, for example sales by region and month. I check that the list has one header row and clean columns, and I make it an Excel table. Then I choose Insert, PivotTable. Region goes to rows, month to columns, amount to values, and the year to filters. I check that it says Sum and not Count, and that the grand total is right. New data needs a refresh.",
      points: ["**Purpose.** It groups and adds up a long list, and you can change the groups in seconds.", "**Four areas.** Rows, columns, values and filters.", "**Steps.** Clean list, Excel table, Insert, PivotTable, then drag the fields.", "**Sum, not Count.** Count often means that some numbers are stored as text.", "**Check and refresh.** Compare the grand total with the raw column, and refresh for new data."],
      basis: "know", s: "g5-pivot g5-fields g5-drill g5-refresh" },

    { id: "twokeys", group: "tools", imp: "less", title: "Look up a price by product and region",
      why: "A question list for Excel interviews from 2025 and 2026 has it. The words \"without an extra column\" are there because most people solve it with a helper column.",
      what: "A normal lookup searches one column. Here two fields must match in the same row. You can test both conditions at once, and then take the first row where both are true.",
      more: [
        { title: "Three ways (tested with a list of five prices)",
          code: "=XLOOKUP(1, (Product=A2)*(Region=B2), Price, \"not found\")\n\n=INDEX(Price, MATCH(1, (Product=A2)*(Region=B2), 0))\n\n=SUMIFS(Price, Product, A2, Region, B2)",
          note: "Product, Region and Price are columns of the price list, all with the same length. In old versions of Excel, confirm the second one with Ctrl+Shift+Enter." },
        "**How it works.** `Product=A2` gives TRUE or FALSE for each row. Multiplying two of them gives 1 only where both are TRUE. So you look for a 1. Microsoft uses the same multiplication for two conditions in FILTER. [[g5-filter]]",
        { title: "What each formula returns when the data is not perfect (tested)", head: ["Case", "XLOOKUP", "SUMIFS"],
          rows: [["No price for this pair", "\"not found\"", "0, which looks like a price"], ["The pair is there twice, 26 and 29", "26, the first one", "55, both together"]] },
        "**So check for repeats first:** `=COUNTIFS(Product, A2, Region, B2)` must be 1. A result of 2 means that the price list has two prices, and somebody has to decide which one is right."
      ],
      breaks: [
        "**Two separate lookups.** The first match for the product and the first match for the region are often two different rows.",
        "**SUMIFS without a check.** It returns 0 for a missing price, and adds up double ones.",
        "**Whole columns in the array version.** It compares more than a million rows for each cell. Use a table or a fixed range.",
        "**Ignoring spaces.** \"East \" and \"East\" don't match. Clean the keys with TRIM."
      ],
      checks: [
        "**Array formula:** A formula that works on a whole list of values at once.",
        "**Helper column:** An extra column that joins both keys, such as Lamp|West.",
        "**XLOOKUP:** Returns the first match. It isn't in Excel 2016 or 2019. [[g5-xlookup]]"
      ],
      next: [
        { q: "Why not a helper column?", a: "It's fine, and it's easy to read. Put a separator between the two parts, such as Lamp|West, so that two different pairs can't give the same text. The interviewer often forbids it only to see if you understand the other way." },
        { q: "The price list has regions across the top.", a: "Then I look up the row and the column: `=INDEX(prices, MATCH(product, products, 0), MATCH(region, regions, 0))`. Two nested XLOOKUPs do the same." },
        { q: "Prices change over time. Which price do you take?", a: "The one that was valid on the day of the order. The list needs a start date. I'd filter on product, region and start date on or before the order date, and take the latest one. For many rows, I'd do that in SQL or Power Query." }
      ],
      q: "Look up a price by product and region, without an extra column.",
      a: "I'd use XLOOKUP with both conditions at once. I look for the number one, and the list I search in is product equals my product, times region equals my region. Each part gives true or false for every row, and the product is one only where both are true. The return column is the price, and I add \"not found\" for pairs that aren't in the list. In an old version of Excel I'd use INDEX and MATCH with the same idea. SUMIFS is shorter, but it has a trap. If the price is missing, it returns zero, and if the pair is there twice, it adds both prices. So I count the matches with COUNTIFS first. It should be one for every pair. If it's two, I don't guess. I ask which price is right. And I trim the text on both sides, because a space at the end breaks the match.",
      short: "I use XLOOKUP and search for the number one. The search list is product equals my product, times region equals my region, so it's one only in the row where both match. It returns the price, or \"not found\". In old Excel versions, INDEX and MATCH do the same. SUMIFS also works, but it shows zero for a missing price and adds up double ones. So I check with COUNTIFS first.",
      points: ["**Search for a 1.** `(Product=A2)*(Region=B2)` is 1 only where both match.", "**XLOOKUP returns the price.** Add \"not found\" for missing pairs.", "**Old Excel.** INDEX with MATCH does the same.", "**SUMIFS has a trap.** It gives 0 for a missing price, and adds up double ones.", "**Check first.** COUNTIFS must be 1 for each pair."],
      basis: "know", s: "g5-xlookup g5-filter g5-sumifs" },

    { id: "dupids", group: "tools", imp: "less", title: "Find, mark and count duplicate IDs in a sheet",
      why: "A question list for Excel interviews from 2025 and 2026 has it, from three interviews.",
      what: "First you mark the repeated IDs, then you count them, and only then you decide what to remove. Removing is the last step, because it deletes rows for good. [[g5-dups]]",
      more: [
        { title: "The formulas, with the IDs in A2 to A10 (tested)",
          code: "Mark:            =IF(A2=\"\", \"blank\", IF(COUNTIF($A$2:$A$10, A2)>1, \"duplicate\", \"ok\"))\nWhich copy:      =COUNTIF($A$2:A2, A2)\nDifferent IDs:   =ROWS(UNIQUE(FILTER(A2:A10, A2:A10<>\"\")))\nExtra copies:    =COUNTA(A2:A10) - ROWS(UNIQUE(FILTER(A2:A10, A2:A10<>\"\")))",
          note: "The second formula gives 1 for the first row with an ID, 2 for the next one, and so on. The $ stands only at the start, so the range grows as you fill down." },
        { title: "Two counts that people mix up (same test list)", head: ["Question", "Answer", "Why"],
          rows: [["How many rows have an ID that repeats?", "5", "A10 three times and A11 twice"], ["How many rows are too many?", "3", "Two extra A10 and one extra A11"], ["How many IDs repeat?", "2", "A10 and A11"]] },
        "**Quick color.** Home, Conditional Formatting, Highlight Cells Rules, Duplicate Values. It's good for a look, but it doesn't give you a count. [[g5-dups]]",
        "**Hidden differences.** In the test, \"a11\" with a space at the end was not counted with A11. COUNTIF ignores upper and lower case, but not spaces. Microsoft suggests TRIM and CLEAN. [[g5-countif]]"
      ],
      breaks: [
        "**Remove Duplicates as the first step.** It deletes the rows, and you can't show what was wrong. [[g5-dups]]",
        "**Remove Duplicates with only the ID ticked.** Rows with the same ID and another amount disappear, too.",
        "**Forgetting the blanks.** Empty IDs aren't duplicates. They're another problem, so count them apart.",
        "**Answering \"5 duplicates\"** without saying what you counted."
      ],
      checks: [
        "**COUNTIF:** Counts the cells that match one condition.",
        "**Duplicate row:** Every column is the same, so one copy can go.",
        "**Duplicate ID:** The ID is the same and other columns differ, so somebody must decide."
      ],
      next: [
        { q: "Which copy do you keep?", a: "That's a question for the owner of the data. If the whole row is the same, any copy is fine. If the rows differ, it's often the newest one. I'd list the pairs that differ and ask." },
        { q: "How do you do it in SQL?", a: "Group by the ID and keep the groups with more than one row: `having count(*) > 1`. To see the full rows, use `row_number()` per ID." },
        { q: "The sheet has 300,000 rows, and COUNTIF is slow.", a: "Each COUNTIF reads the whole column, so the work grows fast. I'd sort by ID and compare each row with the one before it, or put ID in the rows of a PivotTable with a count, or use Group By in Power Query." }
      ],
      q: "How do you find, mark and count duplicate IDs in a sheet?",
      a: "I work on a copy. First I clean the IDs with TRIM, because a space at the end hides a duplicate. Then I add a column next to them with COUNTIF. It counts how often this ID is in the whole column. If it's more than one, the row gets the word duplicate. Blank cells get their own mark, because a missing ID is another problem. For the count, I ask what people want to know. If A10 is there three times, then three rows are affected, but only two are too many. So I give both numbers. For a quick look, conditional formatting colors the duplicates. Before I remove anything, I check if the whole row is the same, or only the ID. The same ID with two amounts isn't a simple copy, and I'd ask the owner which one is right. Then I remove the extra rows on the copy, and I write down how many I removed.",
      short: "I trim the IDs, because a space at the end hides a duplicate. Then a COUNTIF column counts each ID, and I mark every row with more than one. Blank IDs get their own mark. I give two numbers: the rows that are affected, and the extra copies. Before I remove anything, I check if the whole row is the same or only the ID. If they differ, I ask the owner.",
      points: ["**Clean first.** TRIM the IDs on a copy, because spaces hide duplicates.", "**Mark.** `COUNTIF` over the whole column, and more than 1 means duplicate.", "**Count two things.** The rows that are affected, and the extra copies.", "**Blanks are separate.** A missing ID isn't a duplicate.", "**Remove last.** Same ID with other values needs a decision by the owner."],
      basis: "know", s: "g5-countif g5-dups" },

    { id: "sendcheck", group: "tools", imp: "less", title: "The last check of a workbook before you send it",
      why: "A question list for Excel interviews from 2025 and 2026 has it, from three interviews. It shows if people can rely on your numbers.",
      what: "You check two things: that the numbers are right, and that the file holds nothing that the reader shouldn't get.",
      table: { head: ["Check", "How", "What it finds"],
        rows: [
          ["The total", "Compare it with the source system or last month", "Missing rows, a filter that was left on"],
          ["The formulas", "Formulas, Show Formulas, then look for one that differs from its neighbors", "A range that ends too early, a number typed over a formula"],
          ["The inputs", "Trace Precedents on the main numbers [[g5-trace]]", "A formula that points at the wrong cell"],
          ["Errors", "Formulas, Error Checking [[g5-err]]", "Numbers stored as text, formulas that don't match the pattern"],
          ["Links to other files", "Data, Workbook Links [[g5-links]]", "Numbers that the reader can't update"],
          ["Hidden things", "File, Info, Check for Issues, Inspect Document [[g5-inspect]]", "Hidden sheets, rows and columns, comments, names of people"]
        ] },
      more: [
        "**Do the inspection on a copy.** Microsoft advises that, because you can't always get back what the inspector removes. If a hidden sheet feeds a formula, removing it can change results. [[g5-inspect]]",
        "**Filters and totals.** `SUM` adds the rows that a filter hides. `SUBTOTAL` leaves them out. For rows that were hidden by hand, `SUBTOTAL(9, ...)` still counts them, and `SUBTOTAL(109, ...)` doesn't. [[g5-sub]] So say which rows the total includes.",
        "**Then read it as the reader.** Open it on the first sheet, at the top. Units and dates are in the headers. One line says where the data comes from and when you took it."
      ],
      breaks: [
        "**Only checking the look.** Colors and widths come last.",
        "**Checking your own total with your own formula.** Compare with a number from outside the file.",
        "**Hiding a sheet with private data.** Anybody can unhide it. [[g5-inspect]] Take it out."
      ],
      checks: [
        "**Trace Precedents:** Arrows that show which cells feed a formula. [[g5-trace]]",
        "**Hard-coded number:** A typed number inside a formula or over it.",
        "**External link:** A formula that reads another workbook."
      ],
      next: [
        { q: "You have two minutes. What do you check?", a: "The main total against the source, the range of that one formula, and hidden sheets. Those three mistakes hurt most." },
        { q: "You find a mistake after you sent it. What do you do?", a: "I write to everybody who got it at once: which number was wrong, what's right, and what it changes for their decision. I send the corrected file with a new version in its name. Then I add the check that would have found it." },
        { q: "How do you make this quicker next month?", a: "A small sheet with checks: row count, total against the source, and number of blank keys, each with OK or a warning. Then I only look at the warnings." }
      ],
      q: "What do you check in a workbook before you send it to others?",
      a: "First the numbers. I compare the main total and the row count with the source, or with last month's report. If something moved a lot, I want to know why before the reader asks. Then the formulas. I show all of them and look for one that's different from its neighbors, a range that stops before the last row, or a number that somebody typed over a formula. For the most important number, I trace which cells feed it. Next, I check for filters that are still on, error values, and links to files that the reader doesn't have. Then I look at what else is in the file. Hidden sheets, comments and old tabs can hold private data, so I run the Document Inspector on a copy. At the end I open the file as the reader would. The answer should be on the first sheet, with units, the source and the date.",
      short: "I check the numbers first: the main total and the row count against the source or last month. Then the formulas: a range that stops too early, or a number typed over a formula. I look for active filters, errors, and links to other files. Then I run the Document Inspector on a copy, because hidden sheets can hold private data. Last, I open it as the reader would.",
      points: ["**Total against the source.** Row count and main total, with a number from outside the file.", "**Formulas.** Look for short ranges and typed numbers over a formula.", "**Filters, errors, links.** Nothing hidden by a filter, and no file that the reader can't open.", "**Hidden data.** Inspect a copy for hidden sheets, rows and comments.", "**Read it as the reader.** First sheet, units, source and date."],
      basis: "know", s: "g5-trace g5-err g5-links g5-inspect g5-sub" },

    { id: "messy", group: "tools", imp: "more", title: "Clean a messy file, step by step",
      why: "An analyst intern at a mortgage company reported it in 2025, and a senior AI engineer candidate reported the same kind of task in pandas in 2026.",
      what: "The order matters. Keep the raw file, look before you change anything, fix the types and the text, then treat duplicates and missing values, and write down what you changed.",
      more: [
        { title: "The order, and why", head: ["Step", "What you do", "Why here"],
          rows: [
            ["1. Keep", "Save the raw file, and work on a copy [[g5-clean]]", "You can always start again"],
            ["2. Look", "Rows, columns, a few values of each, smallest and largest", "You see the problems before you fix them"],
            ["3. Text", "Trim spaces, one spelling per name", "Otherwise duplicates stay hidden"],
            ["4. Types", "Text to numbers and dates, and list what fails", "A sum needs numbers"],
            ["5. Duplicates", "Same row twice, or same ID with other values", "Now equal rows look equal"],
            ["6. Missing and odd values", "Ask, mark or leave out, and never guess", "Zero and unknown are different"],
            ["7. Check and note", "Rows in, rows out, totals, a list of changes", "Others can repeat it"]
          ] },
        { title: "The same steps in pandas (tested)",
          code: "import pandas as pd\n\ndf = pd.read_csv('orders.csv', dtype=str)   # everything as text: 001 stays 001\nrows_in = len(df)\n\ndf.columns = df.columns.str.strip().str.lower()\ndf['customer'] = df['customer'].str.strip()\ndf['country'] = df['country'].replace({'usa': 'US', 'U.S.': 'US'})\n\namount = pd.to_numeric(df['amount'].str.replace(',', ''), errors='coerce')\ndate = pd.to_datetime(df['order_date'], format='%Y-%m-%d', errors='coerce')\nbad = df[amount.isna() | date.isna()]       # look at these, do not guess\ndf = df.assign(amount=amount, order_date=date).drop_duplicates()\n\nprint(rows_in, len(df), len(bad))           # 7 6 2 with the sample file\nprint(df['order_id'].is_unique, df.isna().sum())",
          note: "`errors='coerce'` turns a value that can't be read into an empty one [[g5-pdnum g5-pddate]], so keep the list of bad rows. Without `dtype=str`, the IDs 001 and 002 were read as 1 and 2 (tested)." },
        "**In Excel**, use Power Query for a file that comes every month. It records the steps, and next month you only refresh. For one file, TRIM, CLEAN, VALUE, Text to Columns and Remove Duplicates are enough.",
        "**A value that looks wrong isn't always wrong.** An amount of 99,999 can be a real order or a placeholder. Look for the same value in other rows, then ask."
      ],
      breaks: [
        "**Filling missing amounts with 0.** Then the average is wrong, and nobody sees it.",
        "**Dropping every row with an empty cell.** You may lose half of the data for a column that nobody needs.",
        "**Removing duplicates before trimming.** \"Ben Fox\" and \"Ben Fox \" stay as two rows.",
        "**Changing the raw file.** Then nobody can check your work."
      ],
      checks: [
        "**Outlier:** A value that is far away from the others.",
        "**Type:** Text, number or date. A number stored as text can't be added up.",
        "**Missing at random or not:** If only one shop has empty dates, the cause is that shop, not chance."
      ],
      next: [
        { q: "What do you do with missing values?", a: "First I ask why they're missing. If it's a few rows, I leave them out of that one calculation and say how many. If a value can be looked up, I get it from the source. I fill in an estimate only when a model needs it, and I add a column that says so." },
        { q: "Dates come as 03/04/2026. Is that March or April?", a: "I look for a value in the column where one part is higher than 12, because that shows the order. If there's none, I ask the sender. I don't let the program guess." },
        { q: "How do you know that you didn't break anything?", a: "Rows in, minus the duplicates and the rows I set aside, must equal rows out. The total amount must match, except for rows that I can name. And I run the same steps twice and get the same result." },
        { q: "The file comes every week. What changes?", a: "I put the steps in a script or in Power Query, add checks that stop the load when a column is missing or a count drops, and tell the sender about the most common error, so that it gets fixed at the source." }
      ],
      q: "You get a messy data file. How do you clean it, step by step?",
      a: "I ask first what the data is for, because that tells me which columns must be right. I save the raw file and work on a copy. Then I look at it: how many rows and columns, what one row means, and which values each column has. After that I go in a fixed order. I trim spaces and bring names to one spelling, so USA and US become the same. Then I turn text into numbers and dates, and I keep a list of the values that can't be read. Next come the duplicates. If the whole row is the same, one copy goes. If only the ID is the same, I ask. For missing values, I find out why they're missing before I fill anything, because zero and unknown aren't the same. At the end I compare rows in with rows out, and one total before and after. And I write down each change. If the file comes every month, I put the steps in Power Query or a small script.",
      short: "I keep the raw file and work on a copy. First I look at the rows and at the values in each column. Then I fix the text, so spaces and spellings match, and turn it into numbers and dates, with a list of what fails. After that I treat duplicates and missing values, and I never guess. At the end I compare row counts and a total, and write down what I changed.",
      points: ["**Keep the raw file.** Work on a copy, and look before you change anything.", "**Text, then types.** Trim and unify first, then make numbers and dates.", "**List what fails.** Show the bad rows, and don't hide them.", "**Duplicates and gaps.** Ask why a value is missing. Unknown isn't zero.", "**Check and note.** Rows in and out, one total, and a list of the changes."],
      basis: "know", s: "g5-clean g5-pdread g5-pdnum g5-pddate g5-pddup" },

    { id: "slowpbi", group: "tools", imp: "more", title: "A slow Power BI report",
      why: "A 2026 question list for Power BI interviews has it, from four interviews. The words \"without changing the numbers\" ask how you prove that the result is still right.",
      what: "Measure first. **Performance Analyzer** shows for each visual how long the query took, how long the drawing took, and how long it waited. The slow part tells you what to fix. [[g5-perf]]",
      table: { title: "Read Performance Analyzer", head: ["The long part", "What it means", "What you do"],
        rows: [
          ["DAX query", "The calculation, or the model under it", "Simplify the measure, and check the tables and relationships"],
          ["Direct query", "The outside database answers slowly", "Tune the source, or import the data or a summary of it"],
          ["Visual display", "Drawing takes long, for example many points or web images", "Show fewer rows, or use a simpler visual"],
          ["Other", "The visual waits for other visuals", "Put fewer visuals on the page [[g5-opt]]"]
        ] },
      more: [
        { title: "Make the model smaller (Import mode)", items: [
          "Take out columns that no report uses. A column with many different values, such as an exact time, costs most. [[g5-reduce]]",
          "Load only the rows you need, for example three years and not fifteen.",
          "Load a summary, such as sales per day and product, when nobody needs the single line. You lose the detail, so ask first. [[g5-reduce]]",
          "Turn off Auto date/time. It adds a hidden date table for each date column. [[g5-reduce]]",
          "Make new columns in the source or in Power Query, not as DAX calculated columns, because those compress less well. [[g5-reduce]]"
        ] },
        { title: "Make the calculation lighter", items: [
          "Use a star model, with filters that go one way. Two-way filters can slow the model down. [[pbi-star pbi-bidi]]",
          "Save a part that repeats in a variable (`VAR`), so it's worked out once. [[g5-var]]",
          "Filter one column, not a whole table, inside `CALCULATE`. [[g5-filt]]"
        ] },
        "**Prove that the numbers stay the same.** Before the change, export the main totals for a few filters: all, one region, one month. After it, export them again and compare."
      ],
      breaks: [
        "**Buying more capacity first.** It hides the cause, and it costs money every month.",
        "**Changing five things at once.** Then you don't know what helped, or what broke a number.",
        "**Testing only on a cached page.** In the pane, use Refresh visuals, and compare the same steps before and after.",
        "**Mixing up two problems.** A slow refresh is about loading data. A slow page is about queries and visuals."
      ],
      checks: [
        "**Import mode:** The data is copied into the model, so pages are fast.",
        "**DirectQuery:** Each click asks the source database.",
        "**Measure:** A DAX calculation that runs when somebody looks at the visual.",
        "**Cardinality of a column:** How many different values it has."
      ],
      next: [
        { q: "The report is fast in Desktop and slow in the service. Why?", a: "The service has other limits. Many users share the same capacity, row-level security adds filters, and with DirectQuery each click goes through a gateway to the source. I'd check the load on the capacity and the gateway, and where they stand. Microsoft advises to keep the source, the gateway and the capacity close to each other. [[g5-opt]]" },
        { q: "One measure takes eight seconds. How do you find out why?", a: "I copy its query from Performance Analyzer and run it in the DAX query view. [[g5-perf]] Then I take parts out until it's fast. Often it's a calculation that goes row by row over the big table." },
        { q: "Users want all 40 visuals on one page.", a: "I'd ask which ones they use to decide something. Those stay. The others go to a drillthrough page or a tooltip, so they load only when somebody needs them. [[g5-opt]]" }
      ],
      q: "A Power BI report is slow. How do you speed it up without changing the numbers?",
      a: "First I ask what's slow: opening the page, one click, or the data refresh. Say it's the page. I open Performance Analyzer, press record and refresh the visuals. It splits the time of each visual into the query, the drawing and the waiting. If the query is slow, I look at the measure and at the model. I want a star model with one-way filters, no columns that nobody uses, and no heavy calculation for each row. If the drawing is slow, the visual shows too many points or rows. If most of the time is waiting, there are too many visuals on the page, so I move some to a second page. When the data comes live from a database, I'd ask if an imported summary is good enough. To keep the numbers safe, I write down the main totals for a few filters before I start. I change one thing, measure again, and compare the totals. Then I take the next slowest visual.",
      short: "I measure first. Performance Analyzer shows for each visual if the time goes to the query, the drawing or waiting. For a slow query, I simplify the measure and clean the model: a star, one-way filters, and no unused columns. For slow drawing, I show fewer rows. For waiting, I take visuals off the page. I note the main totals before I start, change one thing at a time, and compare them again.",
      points: ["**Measure first.** Performance Analyzer splits the time into query, drawing and waiting.", "**Slow query.** Simplify the measure, use a star model, and drop unused columns.", "**Slow drawing.** Show fewer rows and points.", "**Waiting.** Put fewer visuals on the page.", "**Same numbers.** Write down totals first, change one thing, then compare."],
      basis: "know", s: "g5-perf g5-opt g5-reduce" },

    { id: "calcgroups", group: "tools", imp: "less", title: "Calculation groups in Power BI",
      why: "A 2026 question list for Power BI interviews has it, from two interviews. It separates people who built large models from beginners.",
      what: "A **calculation group** holds a calculation once and applies it to many measures. For example, \"year to date\" is written once and works for sales, cost and orders. [[g5-cg]]",
      more: [
        { title: "Without and with a calculation group (counted here)", head: ["", "Without", "With"],
          rows: [["Measures you start with", "10", "10"], ["Extra: month to date, year to date, last year, growth", "10 x 4 = 40 more measures", "4 calculation items"], ["Change the start of the business year", "10 measures to edit", "1 item to edit"]] },
        "**How it works.** Each item holds a formula with a placeholder, `SELECTEDMEASURE`. It stands for the measure that the visual uses at that moment. [[g5-cg]] The user picks the item in a slicer or as the columns of a matrix.",
        "**What it changes for report authors.** Power BI turns off implicit measures when you add the first group. That means that nobody can drag a number column straight into a visual anymore. You write a real measure for it. Visuals that already have one keep working. [[g5-cg]]",
        "**Formats.** A growth item needs a percent sign, but sales are in dollars. An item can have its own format for that. [[g5-ascg]]",
        "**Two groups together.** Each group has a precedence, which is a number. It decides which one is applied first. [[g5-ascg]]"
      ],
      breaks: [
        "**\"It's a folder for measures.\"** That's a display folder. A calculation group changes what a measure returns.",
        "**Adding one to a small model.** With five measures, plain measures are easier to read.",
        "**Forgetting measures that shouldn't change.** Year to date of a price or a target makes no sense. An item can check which measure it gets, and leave it as it is. [[g5-ascg]]"
      ],
      checks: [
        "**Calculation item:** One calculation of the group, such as year to date.",
        "**`SELECTEDMEASURE`:** The placeholder for the measure in use.",
        "**Implicit measure:** A sum that Power BI makes when you drag a column into a visual."
      ],
      next: [
        { q: "When would you not use one?", a: "When the model is small, or when many people build their own visuals by dragging columns. After the first group, they need real measures for that." },
        { q: "How do users see it?", a: "As one more column that they can put in a slicer or a matrix, with values such as Current, YTD and Last year." },
        { q: "Is a field parameter the same?", a: "No. A field parameter lets the user choose which measure or column a visual shows. [[g5-param]] A calculation group changes how the chosen measure is calculated. They work well together." }
      ],
      q: "What are calculation groups in Power BI, and when do they help?",
      a: "They help when the same calculation repeats for many measures. Say I have ten measures, such as sales, cost and orders. The business wants month to date, year to date, last year and growth for each one. That's forty more measures, and they all look the same. With a calculation group I write four items instead. Each item has a placeholder for the measure that's in use, so year to date works for sales and also for cost. The user picks the item in a slicer or puts it across the top of a table. If the business year changes, I fix one item and not ten measures. There are two things I'd tell the team before. After I add a group, people can't drag a number column into a visual anymore. They need a real measure. And some measures, such as a price or a target, shouldn't change, so the item has to leave them alone. For a model with five measures, I wouldn't bother.",
      short: "A calculation group holds a calculation once and applies it to many measures. With ten measures and four time views, such as year to date and last year, I'd write forty extra measures. With a group, I write four items, and each one works on the measure that's in use. The price is that people can't drag a number column into a visual anymore, so every number needs a real measure.",
      points: ["**Write it once.** Year to date works for sales, cost and orders.", "**The math.** Ten measures and four views: 4 items, not 40 measures.", "**Placeholder.** `SELECTEDMEASURE` stands for the measure in use.", "**Side effect.** Columns can't be dragged in as values anymore. Each number needs a measure.", "**When not.** A small model is easier with plain measures."],
      basis: "know", s: "g5-cg g5-ascg" },

    { id: "top5", group: "tools", imp: "less", title: "The top five customers in every region, in Power BI",
      why: "A 2026 question list for Power BI interviews has it. The trap is in the word \"every\": five per region is not the same as five in total.",
      what: "You need a rank that starts again at 1 in each region. Then you show only the ranks up to 5.",
      more: [
        { title: "Three ways", head: ["Way", "Good for", "The limit"],
          rows: [
            ["A rank measure with `RANKX`, then a filter on the visual: rank is 5 or less", "One table with all regions, and it follows the slicers", "You have to say what happens with ties"],
            ["A Top N filter on the customer, with one small visual per region", "A quick answer without DAX", "One filter for one list, so not one table for all regions"],
            ["A rank in SQL or Power Query, before the data arrives", "A fixed list, such as last year", "It doesn't change when the user picks another month"]
          ] },
        "**How the rank measure works.** For each row of the table, `RANKX` goes through a list of customers, works out the profit of each one, and says which place the current customer has. The list must ignore the current customer, but keep the current region. That's why you take away only the filter on the customer column. If you take away all filters, you get the rank in the whole company.",
        "**Defaults to know.** The highest value gets rank 1. After a tie, the next ranks are skipped, so 1, 1, 3. A customer without a value counts as 0. [[g5-rankx]] So a customer with a loss ranks behind all customers from other regions, because they count as 0 here. In a region with few customers, that one can drop out of the list.",
        { title: "The rank measure (checked against Microsoft's pages, not run)",
          code: "Total profit = SUM ( Sales[Profit] )\n\nRank in region =\nIF (\n    NOT ISBLANK ( [Total profit] ),\n    RANKX ( ALL ( Sales[Customer] ), [Total profit] )\n)",
          note: "`ALL` on the customer column takes away only that filter, so the region stays. [[dax-all]] Put region, customer and total profit in the table, and filter it to a rank of 5 or less. `IF` leaves out customers with no sales in the region." },
        { title: "The same rule in SQL (tested)",
          code: "select region, customer, profit\nfrom (\n  select region, customer, sum(profit) as profit,\n         rank() over (partition by region order by sum(profit) desc) as place\n  from sales\n  group by region, customer\n) t\nwhere place <= 5\norder by region, profit desc;",
          note: "Use it to check the report: export both lists and compare them. In the sample, two customers in the East had 70 each, and both had place 1." }
      ],
      breaks: [
        "**A Top N filter of 5 on one table with all regions.** It gives the five best customers of the whole company.",
        "**A rank as a calculated column.** It's fixed at the refresh, so it doesn't change with the month that the user picks.",
        "**Forgetting ties.** With `RANKX`, six rows can have a rank of 5 or less.",
        "**Profit for sales.** The question says most profitable, so use profit, not revenue."
      ],
      checks: [
        "**`RANKX`:** The DAX function that gives a row its place in a list.",
        "**Filter context:** The filters that apply to one cell of a visual.",
        "**Dense rank:** A rank without gaps after a tie: 1, 1, 2."
      ],
      next: [
        { q: "What does the total row show?", a: "Check it. With a filter on the rows, the total covers the customers you see. If the user expects the total of the region, show it in its own column or card and name it." },
        { q: "They also want one row for all other customers.", a: "Then I need a helper table with one extra row named Others, and a measure that gives that row the region's total minus the five. It's a known pattern, but it makes the model harder to read, so I'd ask if they need it." },
        { q: "How do you break a tie?", a: "I ask for a second rule, such as the higher revenue. If nobody cares, I show both and say so." }
      ],
      q: "Show the five most profitable customers in every region, in Power BI.",
      a: "The important word is every. A normal Top N filter gives me the five best in the whole company, and maybe they're all in one region. So I need a rank that starts again in each region. I build a table with region, customer and profit. Then I write a rank measure with RANKX. It compares the current customer with all customers, but it keeps the region. So I take away only the filter on the customer. I put a filter on the visual: rank is five or less. Because it's a measure, the list changes when somebody picks another month. I'd ask two things. What should happen with ties, because two customers can share place five? And is profit in the data for each order, or do we have to work it out from price and cost? To check it, I write the same list in SQL for one region and compare the names and the totals.",
      short: "A normal Top N filter gives the five best customers in the whole company. For every region, I need a rank that starts again at one. So I write a rank measure with RANKX that compares all customers but keeps the current region. Then I filter the table to rank five or less. It's a measure, so the list follows the slicers. I ask how to treat ties, and I check one region in SQL.",
      points: ["**Every region.** The rank must start again at 1 in each region.", "**Rank measure.** `RANKX` compares all customers, and the region stays as a filter.", "**Filter the visual.** Show rank 5 or less.", "**Ties.** Two customers can share a place, so ask what to show.", "**Check it.** Compare one region with a SQL query."],
      basis: "know", s: "g5-rankx" }
  ]);
})();
