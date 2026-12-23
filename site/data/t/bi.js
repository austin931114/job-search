// Term cards, primary topic Power BI and Tableau. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "fact-table",
    "term": "fact table",
    "topic": "bi",
    "match": [
      "fact table",
      "fact tables"
    ],
    "short": "A table of events or measurements, with keys to dimensions and numbers to summarize.",
    "ex": "One row per card transaction: date key, customer key, amount.",
    "vs": "Dimension tables describe; fact tables record.",
    "test": "In a one-to-many relationship, the many side is the fact.",
    "see": [
      "dimension-table",
      "fact-grain"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:fact-table"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "dimension-table",
    "term": "dimension table",
    "topic": "bi",
    "match": [
      "dimension table",
      "dimension tables"
    ],
    "short": "A table describing business entities, used to filter and group facts.",
    "ex": "Customer: one row per customer with segment, state, and open date.",
    "vs": "A slowly changing dimension keeps history when attributes change.",
    "test": "In a one-to-many relationship, the one side is the dimension.",
    "see": [
      "fact-table",
      "slowly-changing-dimension"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:dimension-table"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "measure",
    "term": "measure",
    "topic": "bi",
    "match": [
      "DAX measure",
      "measures"
    ],
    "local": true,
    "short": "A DAX calculation evaluated at query time in the filter context of the visual.",
    "ex": "`Total Sales = SUM(Sales[Amount])` shows a different value in each cell of a matrix.",
    "vs": "A calculated column is computed per row at refresh and stored.",
    "test": "Totals and ratios belong in measures.",
    "see": [
      "calculate",
      "filter-context"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:measure"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "calculate",
    "term": "CALCULATE",
    "topic": "bi",
    "match": [
      "CALCULATE"
    ],
    "short": "Evaluates a DAX expression in a modified filter context.",
    "ex": "`CALCULATE([Sales], ALL(Region))` gives total sales across all regions.",
    "vs": "FILTER returns a table; CALCULATE changes the context an expression runs in.",
    "test": "Percent of total is `DIVIDE([Sales], CALCULATE([Sales], ALL(Region)))`.",
    "see": [
      "measure",
      "filter-context"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:calculate"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "filter-context",
    "term": "filter context",
    "topic": "bi",
    "match": [
      "filter context"
    ],
    "short": "The set of filters from slicers, rows, columns, and CALCULATE that applies when a measure is evaluated.",
    "ex": "In a matrix of region by month, each cell has a filter context of one region and one month.",
    "vs": "Row context is the current row in a calculated column or iterator.",
    "test": "If a measure shows the same number everywhere, a filter is not reaching its table.",
    "see": [
      "calculate"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:filter-context"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "lod",
    "term": "LOD expression",
    "full": "Level of detail expression",
    "topic": "bi",
    "match": [
      "LOD expression",
      "LOD expressions",
      "FIXED"
    ],
    "local": true,
    "short": "A Tableau calculation computed at a level you name, independent of the view.",
    "ex": "`{FIXED [Customer ID] : MIN([Order Date])}` gives each customer's first order date.",
    "vs": "FIXED is computed before dimension filters; INCLUDE and EXCLUDE after.",
    "test": "To make a filter apply to FIXED, add it to context.",
    "see": [
      "measure"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:lod"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "rls",
    "term": "row-level security",
    "topic": "bi",
    "match": [
      "row-level security",
      "RLS"
    ],
    "short": "Filters that restrict which rows each user can see in a Power BI semantic model.",
    "more": "Tableau reaches the same goal with user filters, a filter on a security field in the data, or data policies on virtual connections (which need Data Management, as of December 2026).",
    "ex": "A role filters Region = the user's region, so each manager sees only their own data.",
    "vs": "Hiding a page does not secure the data behind it.",
    "test": "Test each role with View as before publishing.",
    "see": [],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:rls"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "calculated-column",
    "term": "Calculated column",
    "full": "",
    "topic": "bi",
    "match": [
      "calculated column",
      "calculated columns"
    ],
    "short": "A value that DAX works out for each row. In Import mode it is worked out at the refresh and then stored.",
    "more": "Stored columns make the model bigger. Use one when you need a value to slice or filter by. In DirectQuery it is not stored, but worked out with each query.",
    "ex": "A price band, \"low\" or \"high\", that people pick in a slicer.",
    "vs": "A measure is worked out when someone looks at the page, for whatever is filtered.",
    "test": "Ratios belong in measures. As a column, they get averaged or summed, and that is wrong.",
    "see": [
      "measure",
      "filter-context"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-calculated-column"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "dax-sumx",
    "term": "SUMX",
    "full": "",
    "topic": "bi",
    "match": [
      "SUMX"
    ],
    "short": "A DAX function that works out a formula on each row, then adds up the results.",
    "more": "`SUM` takes one column. `SUMX` takes a table and a formula.",
    "ex": "20 kWh at $0.40 and 30 kWh at $0.50: `SUMX` gives 8 + 15 = $23.",
    "vs": "`SUM(kWh) * SUM(Price)` gives 50 x 0.90 = $45, which is wrong.",
    "test": "Multiply first, then add.",
    "see": [
      "measure",
      "row-context"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-dax-sumx"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "row-context",
    "term": "Row context",
    "full": "",
    "topic": "bi",
    "match": [
      "row context",
      "context transition"
    ],
    "short": "DAX knows which row it is on, in a calculated column or inside a function such as SUMX.",
    "more": "It does not filter anything by itself. `CALCULATE` turns the current row into a filter, which is called context transition.",
    "ex": "In a calculated column, `Fees[kWh] * Fees[Price]` uses the values of that row.",
    "vs": "Filter context is the set of filters in force. Row context is the current row.",
    "test": "A measure used inside `SUMX` does the transition by itself.",
    "see": [
      "filter-context",
      "calculate",
      "dax-sumx"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-row-context"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "import-mode",
    "term": "Import mode",
    "full": "",
    "topic": "bi",
    "match": [
      "Import mode",
      "import mode"
    ],
    "short": "Power BI loads the data into its own memory. It is the default, and usually the fastest.",
    "more": "The data is only as fresh as the last refresh. It is compressed, so millions of rows are fine.",
    "ex": "A sales report that may be a day old: Import, with a refresh every night.",
    "vs": "DirectQuery asks the source each time someone clicks.",
    "test": "Ask how fresh the data has to be, then choose.",
    "see": [
      "directquery",
      "direct-lake"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-import-mode"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "directquery",
    "term": "DirectQuery",
    "full": "",
    "topic": "bi",
    "match": [
      "DirectQuery"
    ],
    "short": "Power BI sends a query to the source each time someone looks at the report.",
    "more": "Good for data that is too big to load or has to be close to live. The page is only as fast as the source.",
    "ex": "A live view of 3 billion rows in the warehouse.",
    "vs": "Import copies the data first and answers from memory.",
    "test": "You can mix them: summary tables in Import, details in DirectQuery.",
    "see": [
      "import-mode",
      "direct-lake"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-directquery"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "direct-lake",
    "term": "Direct Lake",
    "full": "",
    "topic": "bi",
    "match": [
      "Direct Lake"
    ],
    "short": "A mode in Microsoft Fabric that reads lake tables without a scheduled import.",
    "more": "It loads the columns a report needs straight from OneLake, Fabric's shared storage.",
    "ex": "A large table that is updated all day, in a company that already pays for Fabric.",
    "vs": "Import works everywhere. This one needs Fabric capacity, or Premium capacity until it retires (as of December 2026).",
    "test": "Know the word for any Power BI role. The PL-300 skills list dated April 20, 2026 asks you to choose between Direct Lake, DirectQuery and Import.",
    "see": [
      "import-mode",
      "microsoft-fabric"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-direct-lake"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "query-folding",
    "term": "Query folding",
    "full": "",
    "topic": "bi",
    "match": [
      "query folding",
      "folding"
    ],
    "short": "Power Query turns your steps into one query that the source database runs.",
    "more": "Much less data travels, so refreshes are faster. Incremental refresh depends on it.",
    "ex": "Right-click a step and look for \"View Native Query\".",
    "vs": "A CSV file cannot fold, because there is no database behind it.",
    "test": "Put filters and column choices first, and leave the step that breaks folding for last.",
    "see": [
      "power-query",
      "import-mode"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-query-folding"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "power-query",
    "term": "Power Query",
    "full": "",
    "topic": "bi",
    "match": [
      "Power Query"
    ],
    "short": "The tool in Power BI and Excel for getting and cleaning data, step by step.",
    "more": "It records the steps and runs them again on the next refresh. A merge is a join, and an append stacks tables.",
    "ex": "Remove two columns, fix the dates, drop the test rows, then load.",
    "vs": "DAX is for calculations on data that is already loaded.",
    "test": "Clean and join here or earlier. Calculate in measures.",
    "see": [
      "query-folding",
      "measure"
    ],
    "topics": [
      "bi",
      "excel"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-power-query"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "pbi-gateway",
    "term": "Gateway (Power BI)",
    "full": "",
    "topic": "bi",
    "match": [
      "gateway",
      "gateways"
    ],
    "local": true,
    "short": "A program that lets the Power BI service reach data inside a company network.",
    "more": "Standard mode is shared by many people. Personal mode serves one.",
    "ex": "A refresh from a SQL Server in the office goes through the gateway.",
    "vs": "A cloud source such as Snowflake usually does not need one.",
    "test": "If several reports fail at the same time, check the gateway first.",
    "see": [
      "import-mode"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-pbi-gateway"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "pbi-workspace-role",
    "term": "Workspace role",
    "full": "",
    "topic": "bi",
    "match": [
      "workspace role",
      "workspace roles",
      "Viewer role"
    ],
    "short": "What a person may do in a Power BI workspace: Admin, Member, Contributor or Viewer.",
    "more": "Row-level security limits only Viewers. Everyone who can edit sees every row.",
    "ex": "A regional manager who is a Contributor sees all regions. Make them a Viewer, or give them the app.",
    "vs": "The rule in the model says which rows. The role says whether the rule applies.",
    "test": "When someone sees too much, check their role before you check the rule.",
    "see": [
      "rls"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-pbi-workspace-role"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "performance-analyzer",
    "term": "Performance Analyzer",
    "full": "",
    "topic": "bi",
    "match": [
      "Performance Analyzer"
    ],
    "short": "A Power BI tool that shows how long each visual takes, and why.",
    "more": "It splits the time into the DAX query, the drawing, and waiting for other visuals.",
    "ex": "Most of 14 seconds is \"Other\": the visuals wait for each other, so cut the number of visuals.",
    "vs": "The query history of the warehouse shows the other half when you use DirectQuery.",
    "test": "Measure before you change anything, then again afterward.",
    "see": [
      "directquery",
      "measure"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-performance-analyzer"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "tableau-extract",
    "term": "Extract",
    "full": "",
    "topic": "bi",
    "match": [
      "extract",
      "extracts"
    ],
    "local": true,
    "short": "A copy of the data that Tableau stores in its own fast format.",
    "more": "It can be refreshed in full, or only with new rows. The second way can miss corrections to old rows. Since version 2024.2 you can have it reload a recent period as well, such as the last two months.",
    "ex": "A dashboard that may be a day old, on a slow database.",
    "vs": "A live connection asks the database every time.",
    "test": "Extract for speed, live when minutes matter.",
    "see": [
      "import-mode"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-tableau-extract"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "context-filter",
    "term": "Context filter",
    "full": "",
    "topic": "bi",
    "match": [
      "context filter",
      "context filters"
    ],
    "short": "A Tableau filter that runs before the other filters in the view.",
    "more": "Tableau applies filters in a fixed order. Only extract and data source filters come before context filters. `FIXED` expressions are worked out after context filters and before dimension filters. A top N filter and a general dimension filter run at the same time, each on all the rows, so make the general filter a context filter when the top N should respect it.",
    "ex": "Make the city filter a context filter, and \"top 3 stations\" is chosen from that city only.",
    "vs": "Filter context in DAX is something else: all the filters in force for a number.",
    "test": "If a top N list or a share looks wrong after filtering, think of the order first.",
    "see": [
      "lod"
    ],
    "topics": [
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-context-filter"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
