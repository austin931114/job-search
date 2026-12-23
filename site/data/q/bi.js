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
  }
]);
