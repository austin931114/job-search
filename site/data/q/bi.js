// Quiz questions, primary topic Power BI and Tableau. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "bi-01",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In a star schema for card transactions, which table is the fact table?",
    "o": [
      "Customer, with one row per customer and their name, segment and address",
      "Merchant category, with one row per category, its code and its description",
      "Date, with one row per calendar day, its month, quarter and fiscal year",
      "Transactions, with one row per purchase, its keys and its amount"
    ],
    "a": [
      3
    ],
    "e": "Microsoft's star schema guidance classifies each table as a dimension or a fact. Facts store events or observations, with keys to the dimensions and numeric columns to summarize. Dimensions describe the business entities and supply the columns you filter and group by.",
    "w": [
      "Customer describes an entity. It is a dimension.",
      "A category list describes merchants. It is a dimension.",
      "Date is the most common dimension.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-01"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "bi-02",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In a Power BI model, a one-to-many relationship links Product to Sales. Which side is the dimension?",
    "o": [
      "The one side, Product",
      "The many side, Sales",
      "Neither; Power BI has no dimensions",
      "Whichever table is larger"
    ],
    "a": [
      0
    ],
    "e": "Microsoft notes that table type is not a setting in Power BI. In a one-to-many relationship, the one side is always the dimension and the many side is always the fact.",
    "w": [
      "",
      "Sales, the many side, is the fact table.",
      "Power BI guidance is built on dimensions and facts.",
      "Size often matches, but the relationship decides it."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-02"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "bi-03",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "What is the main difference between a calculated column and a measure in Power BI?",
    "o": [
      "There is none: they are two names for the same stored calculation",
      "A column is computed per row at refresh, a measure when a visual asks for it",
      "A measure is stored at refresh, a calculated column is computed when you click",
      "Measures are written in DAX, calculated columns in the Power Query language"
    ],
    "a": [
      1
    ],
    "e": "A calculated column takes storage and holds one value per row, so it suits values you filter or group by. A measure is evaluated when a visual asks for it, in that visual's filter context, and its values are never stored. Totals and ratios belong in measures.",
    "w": [
      "They differ in when they compute and what they return.",
      "",
      "This reverses the two.",
      "Both are written in DAX."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options",
    "from": [
      "analyst-prep:bi-03"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "bi-04",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Which DAX measure shows each region's sales as a share of all regions, even when the visual is split by region?",
    "o": [
      "`DIVIDE([Sales], CALCULATE([Sales]))`",
      "`DIVIDE([Sales], COUNTROWS(ALL(Region)))`",
      "`DIVIDE([Sales], CALCULATE([Sales], ALL(Region)))`",
      "`DIVIDE(CALCULATE([Sales], ALL(Region)), [Sales])`"
    ],
    "a": [
      2
    ],
    "e": "CALCULATE evaluates an expression in a changed filter context. `ALL(Region)` removes the region filter, so the denominator is total sales while the numerator keeps the current region. DIVIDE handles a zero denominator.",
    "w": [
      "`CALCULATE` without a filter changes nothing here. Both parts are the same, so this is always 1.",
      "That divides by how many regions there are, not by their sales. The result is an amount of money, not a share.",
      "",
      "This is upside down. It shows how many times larger the total is than the region."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    "from": [
      "analyst-prep:bi-04"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "bi-05",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A date table relates to Orders on both order date and ship date. Only one of the two relationships can be active. How do you show sales by ship date and keep the reports by order date?",
    "o": [
      "Delete the relationship on the order date, and activate the ship date one",
      "Merge the two date columns of Orders into one before loading",
      "Set both relationships to active, and pick the date in the visual",
      "Write a measure with CALCULATE and USERELATIONSHIP on the ship date"
    ],
    "a": [
      3
    ],
    "e": "Power BI allows one active relationship between two tables. An inactive one can be used in a single measure with USERELATIONSHIP. Microsoft's guidance also suggests a separate date table for each role.",
    "w": [
      "That breaks every report that uses order date.",
      "Order date and ship date are different facts. Merging them loses one.",
      "Only one relationship between two tables can be active.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-05"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "bi-06",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A customer dimension must keep each customer's old address on past transactions after they move. Which design of the dimension keeps that history?",
    "o": [
      "Type 2 slowly changing dimension: a new row with its own key and dates",
      "Type 1 slowly changing dimension: overwrite the address in the row",
      "Delete the old row, and insert a new one with the new address",
      "Store the address in the fact table, once for each transaction"
    ],
    "a": [
      0
    ],
    "e": "A Type 2 dimension keeps a version of the member for each change, with a surrogate key and start and end dates, so old facts point to the old version. A Type 1 dimension overwrites the row and keeps only the latest values.",
    "w": [
      "",
      "Type 1 loses the old address.",
      "Deleting breaks the old transactions' link.",
      "Copying attributes into every fact row bloats the fact table and is not a dimension design."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-06"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "bi-07",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In Tableau, what does `{FIXED [Customer ID] : MIN([Order Date])}` return?",
    "o": [
      "The earliest order date in the whole data set, repeated on each row",
      "Each customer's first order date, whatever dimensions are in the view",
      "The date of the order in the current row of the view",
      "The number of different order dates per customer"
    ],
    "a": [
      1
    ],
    "e": "A FIXED level of detail expression computes at the dimensions you name, here Customer ID, regardless of the view. It is the usual way to find a cohort date. FIXED is computed before dimension filters, so to filter it, make the filter a context filter.",
    "w": [
      "Without a dimension inside FIXED it would be the whole data set. Here it is per customer.",
      "",
      "MIN at the customer level is the first date, not the current row's date.",
      "That would need COUNTD of the order date."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_overview.htm",
    "from": [
      "analyst-prep:bi-07"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "bi-08",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A measure `Sales per Customer = [Sales] / [Customers]` gives no useful number in months with no customers. Which DAX function is built for this?",
    "o": [
      "IFERROR",
      "SUMX",
      "DIVIDE",
      "RELATED"
    ],
    "a": [
      2
    ],
    "e": "DIVIDE(numerator, denominator, alternate) returns the alternate result, or blank by default, when the denominator is 0. Microsoft recommends it over the / operator for that reason.",
    "w": [
      "IFERROR exists in DAX, but DIVIDE handles this case directly and runs faster.",
      "SUMX iterates a table. It does not guard a division.",
      "",
      "RELATED fetches a value from a related table."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/divide-function-dax",
    "from": [
      "analyst-prep:bi-08"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-01",
    "t": "bi",
    "topics": [
      "bi",
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A report stores margin percent as a calculated column and shows its average: 30%. What is the real margin for these two sales?",
    "x": "sale | amount | margin | margin_pct (column)\nA    |    100 |     50 | 50%\nB    |  1,000 |    100 | 10%",
    "o": [
      "30%, because the average is taken over all rows",
      "13.6%",
      "60%, because the two margins are added",
      "10%, because the larger sale decides"
    ],
    "a": [
      1
    ],
    "e": "Total margin is 150 on total sales of 1,100, which is 13.6%. A ratio has to be a measure: `DIVIDE(SUM(Sales[Margin]), SUM(Sales[Amount]))`. It adds up the top and the bottom for whatever is on screen, then divides.",
    "w": [
      "That counts the $100 sale as much as the $1,000 sale.",
      "",
      "Percentages cannot be added.",
      "The larger sale counts for more, but the smaller one still counts."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator",
    "from": [
      "bi-ae:ae-bi-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-02",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A table shows revenue by city. You add the measure `CALCULATE([Revenue], Station[City] = \"Reston\")`. What does the Ashburn row show for it?",
    "o": [
      "Blank, because Ashburn is not Reston",
      "Revenue for Ashburn",
      "Revenue for Ashburn and Reston together",
      "Revenue for Reston"
    ],
    "a": [
      3
    ],
    "e": "Each row filters the city to its own name. `CALCULATE` puts a new filter on the same column, and the new one wins. So every row shows Reston's revenue. Wrap the filter in `KEEPFILTERS` to keep both.",
    "w": [
      "That is what `KEEPFILTERS` would do: keep both filters, so that nothing matches.",
      "The new filter on the city replaces the one from the row.",
      "The filters are not added up. One replaces the other.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    "from": [
      "bi-ae:ae-bi-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-03",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Two charges: 20 kWh at $0.40, and 30 kWh at $0.50. A measure uses `SUM(Fees[kWh]) * SUM(Fees[Price])` and shows $45. What is right?",
    "o": [
      "$23, with `SUMX(Fees, Fees[kWh] * Fees[Price])`",
      "$45, because both columns are added first",
      "$22.50, with the average price of $0.45 for all of the energy",
      "$23, with `SUM(Fees[kWh] * Fees[Price])`"
    ],
    "a": [
      0
    ],
    "e": "Multiply on each row, then add: 8 + 15 = 23. `SUMX` goes through the table row by row and adds up the results. Use `SUM` when the column already holds the amount.",
    "w": [
      "",
      "Adding the prices gives $0.90 per kWh, a price nobody paid.",
      "Close, but it ignores that more energy was sold at the higher price.",
      "`SUM` takes one column, not a formula, so this gives an error."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/sumx-function-dax",
    "from": [
      "bi-ae:ae-bi-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-04",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You set up row-level security so that each manager sees one region. The Reston manager still sees all of them. What do you check first?",
    "o": [
      "Whether the report uses Import or DirectQuery",
      "Whether the manager has a Power BI Pro license",
      "Which role the manager has in the workspace",
      "Whether the data was refreshed today"
    ],
    "a": [
      2
    ],
    "e": "Row-level security limits only people with the Viewer role. Admins, Members and Contributors of a workspace see every row. Give the manager the app, or the Viewer role, and list everyone else who can edit.",
    "w": [
      "The rule works in both modes.",
      "The license decides whether they can open the report, not which rows they see.",
      "",
      "Old data would still be filtered by region."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security",
    "from": [
      "bi-ae:ae-bi-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-05",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A report page takes 14 seconds to load. What do you do first?",
    "o": [
      "Buy more capacity",
      "Rebuild the model as one wide table, so that no joins are left",
      "Ask people to use fewer filters",
      "Run Performance Analyzer, and see which part is slow"
    ],
    "a": [
      3
    ],
    "e": "It splits the time of each visual into the DAX query, the drawing, and waiting for others. A slow query points to a measure or the model. Long waiting points to too many visuals on the page. Measure, change one thing, and measure again.",
    "w": [
      "It costs money, and the cause may be one bad measure.",
      "That often makes a Power BI model larger and slower.",
      "It hides the problem.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer",
    "from": [
      "bi-ae:ae-bi-05"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-06",
    "t": "bi",
    "topics": [
      "bi",
      "reconcile"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A table shows active drivers by month, measured with `DISTINCTCOUNT(Sessions[Driver ID])`: 2 in October and 3 in November. The total row shows 3. A user reports a bug. What do you tell them?",
    "o": [
      "The total is right: it counts different drivers over both months",
      "The total is wrong, and it should show 5, because 2 and 3 make 5 drivers",
      "The total shows only the last month",
      "The table needs a refresh"
    ],
    "a": [
      0
    ],
    "e": "Power BI works out the total row again from all the rows. It does not add up the months. For a count of different people, the total is usually smaller than the sum. Microsoft's page on `DISTINCTCOUNT` says the same: these totals are not additive.",
    "w": [
      "",
      "Two drivers charged in both months, so 5 counts them twice.",
      "It covers both months. The two numbers match here only because both October drivers came back in November.",
      "New data would not make the total the sum of the months."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/distinctcount-function-dax",
    "from": [
      "bi-ae:ae-bi-06"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-07",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A sales report may be up to a day old. The table has five million rows, and people complain that the page is slow. Which storage mode do you start with?",
    "o": [
      "DirectQuery, because the table is too large to load",
      "DirectQuery, because the data has to be live",
      "Import, with a scheduled refresh every night",
      "Direct Lake, because it is the newest"
    ],
    "a": [
      2
    ],
    "e": "Import is the default, and it is the fastest for most reports, because the data sits compressed in memory. Its limit is that it is only as fresh as the last refresh. DirectQuery fits data that is too big to load or has to be close to live.",
    "w": [
      "Five million rows is well within reach of Import, because the data is compressed.",
      "It does not. A day old is fine.",
      "",
      "It needs Microsoft Fabric capacity (as of December 2026), and nothing here calls for it."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand",
    "from": [
      "bi-ae:ae-bi-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-bi-08",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "In Power Query, what does query folding mean?",
    "o": [
      "Steps are grouped into folders, so that a long list stays easy to read",
      "Your steps become one query that the source database runs",
      "Two queries are merged into one table",
      "Old rows are moved to cheaper storage"
    ],
    "a": [
      1
    ],
    "e": "The database filters and sums the data, so far less of it travels to Power BI. Put filters and column choices early. A CSV file cannot fold, because there is no database behind it.",
    "w": [
      "Folders are only for order. Folding is about where the work runs.",
      "",
      "That is a merge, which works like a join.",
      "That is archiving."
    ],
    "s": "https://learn.microsoft.com/en-us/power-query/query-folding-basics",
    "from": [
      "bi-ae:ae-bi-08"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-bi-09",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The nightly refresh has not run since Thursday, although the source is healthy again. What happened?",
    "o": [
      "Power BI skips a refresh when the data has not changed",
      "The report has to be published again by hand after every failed refresh",
      "Refreshes pause over the weekend",
      "After several failures in a row, Power BI turned the schedule off"
    ],
    "a": [
      3
    ],
    "e": "After four failures in a row, the scheduled refresh is switched off (Microsoft page updated 2026-05-06, checked 2026-12-23). Fix the cause, then turn the schedule on again, and tell readers how old the data was. An error such as an expired password can turn it off at once.",
    "w": [
      "It does not check that first.",
      "Publishing is not needed.",
      "They run on the days you choose.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh",
    "from": [
      "bi-ae:ae-bi-09"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-bi-10",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A Tableau view shows the top 3 stations by energy. Reston has four stations. After someone filters the city to Reston, only one station is left. Why?",
    "o": [
      "The top 3 was picked from all stations, because the top N filter and the city filter run at the same step",
      "Tableau hides stations with small values",
      "The extract is out of date",
      "Top N works only with measures on the rows shelf"
    ],
    "a": [
      0
    ],
    "e": "The top N filter and the city filter are both dimension filters, and Tableau's help says filters like these run at the same time, each on all the rows. So the top 3 is chosen from every station, and the view shows only the rows that pass both filters: the one Reston station in that top 3. Make the city filter a context filter. Context filters run before dimension filters, so the top 3 is then chosen from Reston only.",
    "w": [
      "",
      "Tableau does not hide a row because it is small. The other Reston stations are not in the top 3 of all stations, so the top N filter drops them.",
      "Old data would not change how many stations show.",
      "The setup is fine. The issue is that both filters run at the same step, each on all the rows."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm",
    "from": [
      "bi-ae:ae-bi-10"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-bi-11",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A posting says \"Microsoft Fabric\". What is Direct Lake for?",
    "o": [
      "Making printed reports that run over many pages",
      "Copying the tables behind a Tableau dashboard into Power BI",
      "Reading large lake tables without a scheduled import",
      "Storing the files that people attach to a report page"
    ],
    "a": [
      2
    ],
    "e": "Fabric keeps its data in one shared storage called OneLake. Direct Lake loads the columns a report needs straight from there. It aims at the speed of Import without copying everything first.",
    "w": [
      "That is a paginated report.",
      "It has nothing to do with Tableau.",
      "",
      "It is a way to load tables, not a place for attachments."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
    "from": [
      "bi-ae:ae-bi-11"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-01",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In the Customer table, the calculated column `Total = SUM(Sales[Amount])` shows 180 on every row. Which calculated column gives each customer's own total?",
    "x": "Customer          Sales\nKey | Name        CustomerKey | Amount\n1   | Ana         1           |    100\n2   | Ben         1           |     50\n                  2           |     30\n(Sales is related to Customer on CustomerKey.)",
    "o": [
      "`Total = CALCULATE(SUM(Sales[Amount]))`",
      "`Total = SUM(Sales[Amount]) / COUNTROWS(Customer)`",
      "`Total = SUMX(Sales, Sales[Amount])`",
      "Keep the formula and make the relationship filter in both directions"
    ],
    "a": [
      0
    ],
    "e": "A calculated column has a row context: the current row. A row context does not filter other tables, so `SUM(Sales[Amount])` adds the whole Sales column on every row, as Microsoft's DAX overview describes. CALCULATE with no filter arguments turns the current row into a filter, which Microsoft calls context transition. That filter flows through the relationship to Sales, so Ana gets 150 and Ben 30. A measure used in a row context does this on its own, so a column `= [Total Sales]` would also work. Filter context is the other kind: the filters that visuals, slicers and CALCULATE put on the model.",
    "w": [
      "",
      "That splits 180 evenly, 90 each. Ana's real total is 150 and Ben's is 30.",
      "SUMX here walks every row of Sales, because the Customer row does not filter Sales. It still gives 180.",
      "The direction is not the problem. A row context filters nothing until CALCULATE turns it into a filter."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    "from": [
      "data-ai-qbank-2026-12-23:BI-075"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "dai-bi-02",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A Power BI model has 12 base measures, and the business wants each one as month to date, quarter to date, year to date and prior year. That is 48 more measures. What does Power BI offer so you do not write them all?",
    "o": [
      "A calculation group, with one calculation item per time view, each built around SELECTEDMEASURE()",
      "A field parameter that lists the 48 measures",
      "Implicit measures, made by dragging each column into a visual",
      "One calculated column for each time view"
    ],
    "a": [
      0
    ],
    "e": "A calculation group holds calculation items. Each item is a formula with SELECTEDMEASURE() standing in for whatever measure is on the visual, such as `CALCULATE(SELECTEDMEASURE(), DATESMTD('Date'[Date]))` for month to date. Four items then work with all 12 measures. You create one in Model view with the Calculation group button. The model's Discourage implicit measures property must be on, and when there are several groups, the precedence property sets the order in which they apply.",
    "w": [
      "",
      "A field parameter lets readers switch between fields that already exist. Someone would still write the 48 measures.",
      "Calculation items do not apply to implicit measures, which is why the model must discourage them.",
      "A calculated column stores one value per row at refresh. It does not react to the dates picked in a report."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups",
    "from": [
      "data-ai-qbank-2026-12-23:BI-082"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-03",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Sales data runs through 9 March 2026. A matrix by month shows `Sales LY = CALCULATE([Sales], SAMEPERIODLASTYEAR('Date'[Date]))`. For March 2026 it shows Sales of 9,900 against Sales LY of 31,000, a 68% drop. Daily sales are really up 10%. What is wrong?",
    "o": [
      "The March 2026 row covers all 31 days of March in the Date table, so Sales LY is all of March 2025, while this year has only 9 days of sales",
      "SAMEPERIODLASTYEAR shifts the dates back one month, not one year",
      "The measure needs ALL('Date') to reach last year",
      "Nothing: March 2026 really is down 68%"
    ],
    "a": [
      0
    ],
    "e": "SAMEPERIODLASTYEAR returns the dates in the current context shifted back one year. In the March 2026 row, the current context is every date in March, including the 22 days with no sales yet. So Sales LY is all of March 2025, 31 days at 1,000 a day. Compare the same days instead: 9 days at 1,000 is 9,000, and 9,900 against 9,000 is a 10% rise. One fix (our advice): add a true or false column to the Date table, `HasSales = 'Date'[Date] <= MAX(Sales[OrderDate])`, and keep only those dates before shifting: `CALCULATE([Sales], CALCULATETABLE(SAMEPERIODLASTYEAR('Date'[Date]), 'Date'[HasSales] = TRUE))`. Growth is then `DIVIDE([Sales] - [Sales LY], [Sales LY])`.",
    "w": [
      "",
      "It shifts the dates back one year. Microsoft notes it equals DATEADD(dates, -1, year).",
      "ALL('Date') removes the date filter, so the measure would return the sales of every year.",
      "That compares 9 days with 31. At 1,100 a day against 1,000 a day last March, sales are up 10%."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax",
    "from": [
      "data-ai-qbank-2026-12-23:BI-084"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "dai-bi-04",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A matrix shows Region, then Customer Name, with a Profit measure. Region and Name are both columns of the Customer table. Which measure ranks each customer by profit within their own region?",
    "o": [
      "`RANKX(ALL(Customer[Name]), [Profit])`",
      "`RANKX(ALL(Customer), [Profit])`",
      "`RANKX(Customer, [Profit])`",
      "`RANKX(ALL(Customer[Name]), [Profit], , ASC)`"
    ],
    "a": [
      0
    ],
    "e": "RANKX works out the measure for each row of the table you give it, then finds where the current value falls; by default the highest value is 1. ALL(Customer[Name]) clears only the filter on Name, so the region filter from the matrix still applies. Customers from other regions get a blank profit, which RANKX treats as 0, so they fall below everyone with a profit, and the rank works within the region. Ties: by default (Skip), two customers tied for 5th are both 5 and the next is 7, so a filter of rank 5 or less shows six customers. Use Dense if the next rank should be 6. If some profits are negative, the blanks, counted as 0, rank above them, so check a region with losses.",
    "w": [
      "",
      "ALL(Customer) clears every filter on the Customer table, Region included, so each customer is ranked against all regions.",
      "Without ALL, the table holds only the customer in the current row, so every customer is ranked 1.",
      "ASC ranks the lowest profit as 1. The default order ranks the highest as 1."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/rankx-function-dax",
    "from": [
      "data-ai-qbank-2026-12-23:BI-085"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-05",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A CSV file loads into Power Query with the headers Column1, Column2 and Column3. The first two rows hold a report title and a blank line, and the third row holds the real names: Date, Region, Sales. What do you do?",
    "o": [
      "Remove the top two rows, then promote the first row to headers",
      "Promote headers right away",
      "Rename the three columns by hand and keep every row",
      "Set every column's data type to Text"
    ],
    "a": [
      0
    ],
    "e": "Power Query tries to promote headers by itself for text files, but Microsoft says it does not find the pattern every time. Remove top rows takes out the rows above the real header. Promote headers, on the Home tab in the Transform group, then turns the new first row into column names. In Microsoft's example the columns are Text before this, and get date and number types after it, so check each column's type. If two header cells hold the same text, Power Query adds a dot and a number to make the names unique.",
    "w": [
      "",
      "The first row is the report title, so the title would become the header. Remove the rows above the real header first.",
      "The title row, the blank row and the old header row would stay in the data, as text inside your date and number columns.",
      "That keeps the wrong headers and the extra rows, and makes Date and Sales text."
    ],
    "s": "https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers",
    "from": [
      "data-ai-qbank-2026-12-23:BI-066"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-06",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Targets are set per product category in a Target table, one row per category. Target relates to Product on Category as many-to-many, with Product filtering Target. A matrix by Color shows a Blue target of 550, and the Blue and Red rows add up to 850 against a total of 550. What is going on?",
    "x": "Target              Product\nCategory | Target   Product | Category | Color\nBikes    |    300   Road-1  | Bikes    | Blue\nHelmets  |    250   Helm-2  | Helmets  | Blue\n                    Road-3  | Bikes    | Red",
    "o": [
      "Targets exist only by category. Blue products sit in two categories, so Blue shows both whole targets, 300 plus 250",
      "Many-to-many relationships are not allowed in Power BI, so the numbers are random",
      "The relationship must filter in both directions",
      "The total is wrong; it should be 800"
    ],
    "a": [
      0
    ],
    "e": "Microsoft's guidance relates a fact stored at a higher grain, such as Target by Category, with a many-to-many relationship that filters one way, from the dimension to the fact. Grouping by a column the targets do not have, such as Color, then misleads: each color picks up the whole target of every category it touches. Microsoft's fix is a measure that returns BLANK unless the visual is at category level, for example `IF(NOT ISFILTERED('Product'[Color]) && NOT ISFILTERED('Product'[Product]), SUM(Target[Target]))`, and hiding Target's own columns. A many-to-many relationship is a limited relationship: it adds no blank row for unmatched values, and RELATED does not work across it.",
    "w": [
      "",
      "They are allowed. Microsoft suggests one for facts stored at a higher grain, such as targets by category.",
      "Direction is not the cause. Microsoft's guidance uses one direction, from Product to Target, for this case.",
      "The total, 550, is right: it is the sum of the two category targets. The Color rows are what mislead."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many",
    "from": [
      "data-ai-qbank-2026-12-23:BI-079"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-07",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Sales relates to Product on ProductID, many-to-one, with both tables in Import mode. 40 sales rows have a ProductID that is not in Product. What does a table visual of Sales by Product[Category] show for those rows?",
    "o": [
      "A row with a blank category holds their sales, so the grand total still includes them",
      "They are dropped, as in an inner join",
      "The refresh fails until they are fixed",
      "They are put under the first category"
    ],
    "a": [
      0
    ],
    "e": "Cardinality says how many rows on each side can match: one-to-many (or many-to-one, the same thing seen from the other table), one-to-one, or many-to-many. With both tables in one source group (tables from the same storage source, such as all Import tables), a one-to-many relationship is a regular relationship. Power BI treats it like a LEFT OUTER JOIN from the many side, Sales, to the one side, Product, and adds a blank row to Product for values that match nothing. So the total stays right, and the blank category tells you which products to fix. Microsoft notes that a one-to-one relationship is likely a sign of a weak design.",
    "w": [
      "",
      "That is what a limited relationship does, such as a many-to-many one or one across source groups. A regular one-to-many relationship keeps them.",
      "A refresh fails when the one side, Product, has duplicate keys. Keys missing from Product do not stop it.",
      "Power BI never guesses a match. Unmatched rows go to the blank row."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand",
    "from": [
      "data-ai-qbank-2026-12-23:BI-080"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "dai-bi-08",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Dynamic row-level security (RLS) uses one role, Managers, whose rule compares the mapping table's Email with USERPRINCIPALNAME(). A new manager, cara@example.com, takes over the South region. What must change so Cara sees only South?",
    "x": "UserRegion (mapping table)\nEmail           | Region\nana@example.com | East\nben@example.com | West",
    "o": [
      "Add the row cara@example.com, South to the mapping table, refresh, and make sure Cara is in the security group assigned to the role",
      "Add a new role with the rule [Region] = \"South\"",
      "Make Cara a Member of the workspace",
      "Nothing: USERPRINCIPALNAME() finds Cara's region by itself"
    ],
    "a": [
      0
    ],
    "e": "Row-level security limits which rows each person sees. Dynamic RLS uses one role whose rule compares a column with the signed-in user, such as `[Email] = USERPRINCIPALNAME()`. Microsoft calls it the most common approach, because one role filters each user differently through a mapping table. People are added to roles in the service, and Microsoft recommends security groups, so a new manager joins through the group. Test it with Test as role, and remember that RLS limits only Viewers; Admins, Members and Contributors see all rows.",
    "w": [
      "",
      "That is the fixed-rule kind of RLS, one role per region. It works, but every change needs a model edit, and the dynamic role already covers Cara once the row exists.",
      "A workspace Member is not limited by RLS, so Cara would see every region.",
      "USERPRINCIPALNAME() returns only the sign-in name. The mapping table is what ties that name to a region."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security",
    "from": [
      "data-ai-qbank-2026-12-23:BI-072"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "dai-bi-09",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "4,000 store managers must each see only their own store's data. Which row-level security design does Microsoft's guidance favor?",
    "o": [
      "One dynamic role, a mapping table of email to store, the filter on the Store dimension table, and a security group as the role's member",
      "4,000 roles with fixed rules, one per store",
      "One role with a LOOKUPVALUE rule on the Sales fact table",
      "Give each manager the Contributor role on the workspace"
    ],
    "a": [
      0
    ],
    "e": "RLS adds its filters to every DAX query, so the rule's cost is paid by every visual. Microsoft's guidance: filter dimension tables, not fact tables; let active relationships carry the filter; prefer one role per user, because roles add up; and map security groups to roles. Measure the cost with Performance Analyzer, with and without View as. Test expected and unexpected cases, such as a manager with no row in the mapping table, who should see nothing.",
    "w": [
      "",
      "Every new store or manager would need a model change, and roles add up: a person in two roles sees both stores.",
      "Microsoft says filters on dimension tables are more efficient than on fact tables, and to avoid LOOKUPVALUE when a relationship can do the job.",
      "RLS limits only Viewers. A Contributor sees every store."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance",
    "from": [
      "data-ai-qbank-2026-12-23:BI-097"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-10",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A Direct Lake on SQL semantic model reads a Fabric lakehouse. Most visuals are fast, but visuals on one table are slow, and that table is a SQL view. Why?",
    "o": [
      "Direct Lake on SQL falls back to DirectQuery for a SQL view, so those visuals send each query to the lakehouse's SQL engine",
      "Direct Lake copies the view's data in full at every refresh",
      "Direct Lake always runs as DirectQuery",
      "The model needs an on-premises data gateway"
    ],
    "a": [
      0
    ],
    "e": "Direct Lake loads Delta tables from OneLake into memory and answers with the same engine as Import (VertiPaq), so it is usually as fast as Import without a full copy. DirectQuery sends each query to the source. Direct Lake on SQL falls back to DirectQuery for a SQL view, for tables with SQL-level security, or when a size limit (a guardrail) is passed, if fallback is allowed; the Direct Lake behavior property controls this. Direct Lake on OneLake never falls back. A common fix (our advice) is to write the view's result to a Delta table. As of December 2026, Direct Lake needs a Fabric capacity (an F SKU), or an older Premium (P) capacity until its subscription ends, because Microsoft is retiring P SKUs.",
    "w": [
      "",
      "A Direct Lake refresh copies only metadata, which Microsoft calls framing. The data is read from the Delta tables when a query needs it.",
      "Direct Lake runs in memory, like Import. It turns to DirectQuery only in certain cases, such as a view.",
      "Direct Lake can't use a gateway at all. It reads OneLake directly."
    ],
    "s": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
    "from": [
      "data-ai-qbank-2026-12-23:BI-099"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-11",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A sales model uses incremental refresh: keep 5 years, refresh the last 10 days. A correction arrives for a month 8 months ago. The nightly refresh runs, but that month still shows the old numbers. What do you do?",
    "o": [
      "Refresh only that month's partition, through XMLA in SSMS or Tabular Editor, or with the enhanced refresh REST API",
      "Republish the .pbix file from Power BI Desktop",
      "Wait for the next nightly refresh",
      "Change the policy to refresh all 5 years every night"
    ],
    "a": [
      0
    ],
    "e": "Incremental refresh splits a table into partitions by date. The first refresh in the service creates them, and each scheduled refresh reloads only the recent ones. On a Fabric or Premium capacity, Premium Per User or Embedded, you can refresh one older partition: in SSMS or Tabular Editor, which connect to the model through XMLA, or with the enhanced refresh REST API, naming the table and the partition. The policy filters on two date/time parameters, RangeStart and RangeEnd. That filter should fold, meaning Power Query turns it into a query the source runs; if it does not, the refresh may read every row.",
    "w": [
      "",
      "After the first refresh in the service, republishing from Desktop removes the partitions and the data in them.",
      "The nightly refresh touches only the last 10 days. An 8-month-old partition is never refreshed by the policy.",
      "That reloads all history each night, which defeats the point, and a long refresh can pass the time limit: 2 hours on Pro, 5 on Premium."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-xmla",
    "from": [
      "data-ai-qbank-2026-12-23:BI-100"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-12",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A semantic model built in Power BI Desktop connects to SQL Server as `sql01`. In the service, you added an on-premises gateway connection to the same machine, but typed its address, `10.0.4.17`, as the server. Scheduled refresh says no gateway is available. Why?",
    "o": [
      "The service links the model to a gateway connection by server and database name, and the names must match exactly: use `sql01` in both",
      "The gateway must be installed on the SQL Server machine itself",
      "Scheduled refresh needs a personal mode gateway",
      "Gateways work only with DirectQuery"
    ],
    "a": [
      0
    ],
    "e": "An on-premises data gateway is Windows software that lets the Power BI service reach data inside your network. The service matches a semantic model to a gateway connection by the server and database names, so an IP address in one place and a name in the other do not match. Fix the connection in Manage connections and gateways, then check Gateway connections in the model's settings. Every source in the model needs its own connection on the gateway, or the gateway is not offered. Your account must also be on the connection's user list.",
    "w": [
      "",
      "Microsoft does not require that. It asks for a Windows computer that stays on and connected, and not a domain controller.",
      "Standard mode does scheduled refresh too, and it is the mode Microsoft recommends for shared sources.",
      "A gateway serves both scheduled refresh of Import models and DirectQuery."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-data-sources",
    "from": [
      "data-ai-qbank-2026-12-23:BI-077"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "dai-bi-13",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A Power BI page has a Region slicer, a card with total revenue and a bar chart by product. Leaders want the card to always show all regions while the chart follows the slicer. How do you set that up?",
    "o": [
      "Select the slicer, choose Format > Edit interactions, and set the card to None",
      "Sync the slicer across pages",
      "Move Region to the report-level filters",
      "Turn on Select all in the slicer"
    ],
    "a": [
      0
    ],
    "e": "By default a slicer filters every visual on its page, other slicers included. Edit interactions sets, for the selected visual, whether it filters, highlights or has no effect on each other visual. The setting is saved with the report, so every reader gets it. Put \"all regions\" in the card's title so readers know it ignores the slicer (our advice); totals that silently disagree are what make a dashboard mislead.",
    "w": [
      "",
      "Sync slicers shares one slicer's choice across pages. It does not stop the slicer filtering a visual on this page.",
      "A report-level filter applies to every visual on every page, the card included.",
      "Select all is the same as no selection, so the chart would stop following the region too."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions",
    "from": [
      "data-ai-qbank-2026-12-23:BI-148"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-14",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In Tableau, YEAR(Order Date) is on Columns and SUM(Sales) is on Text. Which calculated field gives year-over-year growth, and what does it show for 2026?",
    "x": "Year | SUM(Sales)\n2024 |        400\n2025 |        480\n2026 |        432",
    "o": [
      "`(SUM([Sales]) - LOOKUP(SUM([Sales]), -1)) / LOOKUP(SUM([Sales]), -1)`, computed across the years: -10%",
      "The same formula, which shows -11.1%",
      "`(SUM([Sales]) - LOOKUP(SUM([Sales]), 1)) / LOOKUP(SUM([Sales]), 1)`",
      "`SUM([Sales]) / SUM([Sales]) - 1`"
    ],
    "a": [
      0
    ],
    "e": "LOOKUP(expression, offset) returns the value of the expression in another row, counted from the current row, and -1 is the previous row. So 2026 is (432 - 480) / 480, which is -10%, and 2025 is (480 - 400) / 400, which is 20%. 2024 has no earlier row, so LOOKUP returns null and its growth is blank. Tableau's own example wraps each SUM in ZN(), which turns a null into zero. The quick table calculation Year over Year Growth builds the same idea for you.",
    "w": [
      "",
      "That divides by 2026's sales, 432. Growth divides by the earlier year, 480.",
      "An offset of 1 looks one row ahead, to the next year. -1 looks back.",
      "Both parts are this year's sales, so it is always 0. A table calculation such as LOOKUP is what reaches the previous year."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/functions_functions_tablecalculation.htm",
    "from": [
      "data-ai-qbank-2026-12-23:BI-141"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-15",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "You are moving a Tableau workbook to Power BI. One Tableau parameter lets readers switch a chart between Sales, Profit and Quantity. What is the closest Power BI feature?",
    "o": [
      "A field parameter that lists the three measures, shown in a slicer",
      "Edit interactions",
      "Sync slicers",
      "A calculated column that holds the chosen measure's name"
    ],
    "a": [
      0
    ],
    "e": "A field parameter lets readers change the measures or dimensions a visual shows, by picking from a slicer. Create it with Modeling > New parameter > Fields. It can't use implicit measures, so write explicit measures for Sales, Profit and Quantity first. For the rest of the migration (our advice): recreate the Tableau data sources as one semantic model with a star schema, turn calculated fields into DAX measures, and check each new visual's totals against the Tableau original.",
    "w": [
      "",
      "Edit interactions decides how visuals on a page filter each other. It does not change which measure a chart shows.",
      "Sync slicers keeps one slicer's choice the same across pages. It does not switch measures.",
      "A calculated column is worked out at refresh, row by row. It can't change which measure a visual shows."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters",
    "from": [
      "data-ai-qbank-2026-12-23:BI-102"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "dai-bi-16",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In Tableau, Orders (one row per order line) is joined on Region to Targets (one row per region per quarter). Total sales now show four times the real figure. What happened, and what is the better way to combine the tables?",
    "o": [
      "The join repeats each order line once for each of its region's four quarter rows. Relate the tables instead, so each keeps its own level of detail",
      "Use a left join instead",
      "Switch from a live connection to an extract",
      "Divide Sales by 4 in a calculated field"
    ],
    "a": [
      0
    ],
    "e": "Tableau's help says a join merges tables into one, so it can drop unmatched values and duplicate totals when the tables are at different levels of detail. A relationship keeps the tables separate and picks the join for each view from the fields in use, so you don't need FIXED expressions to remove the duplicates. Since version 2024.2, relationships can also link several fact tables. Power BI builds the same model as a star schema: Orders and Targets stay separate fact tables, linked through shared dimension tables such as Region and Date, never directly to each other.",
    "w": [
      "",
      "A left join still repeats each order line once per matching target row.",
      "An extract stores the same joined rows, so the totals stay four times too high.",
      "That hides the problem in this view only, and breaks for any region with a different number of target rows."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/datasource_relationships_learnmorepage.htm",
    "from": [
      "data-ai-qbank-2026-12-23:BI-071"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  }
]);
