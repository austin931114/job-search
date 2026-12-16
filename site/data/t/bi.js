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
      "analyst"
    ],
    "from": [
      "analyst-prep:fact-table"
    ]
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
      "analyst"
    ],
    "from": [
      "analyst-prep:dimension-table"
    ]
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
      "analyst"
    ],
    "from": [
      "analyst-prep:measure"
    ]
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
      "analyst"
    ],
    "from": [
      "analyst-prep:calculate"
    ]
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
      "analyst"
    ],
    "from": [
      "analyst-prep:filter-context"
    ]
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
      "analyst"
    ],
    "from": [
      "analyst-prep:lod"
    ]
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
    "ex": "A role filters Region = the user's region, so each manager sees only their own data.",
    "vs": "Hiding a page does not secure the data behind it.",
    "test": "Test each role with View as before publishing.",
    "see": [],
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:rls"
    ]
  }
]);
