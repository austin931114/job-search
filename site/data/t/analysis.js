// Term cards, primary topic Excel and SQL analysis. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "xlookup",
    "term": "XLOOKUP",
    "full": "",
    "topic": "analysis",
    "match": [
      "XLOOKUP",
      "VLOOKUP",
      "INDEX and MATCH"
    ],
    "short": "An Excel function that finds a value in one range and returns the matching item from another, with exact match by default and an if-not-found value.",
    "more": "VLOOKUP defaults to an approximate match unless you set FALSE, which causes wrong results on unsorted data.",
    "ex": "=XLOOKUP(\"DC2-C07\", A:A, C:C, \"not found\")",
    "vs": "SUMIFS adds; XLOOKUP retrieves one value.",
    "test": "Say how you handle missing keys and duplicates.",
    "see": [
      "sumifs",
      "index-match"
    ],
    "topics": [
      "analysis",
      "excel"
    ],
    "roles": [
      "dc-capacity",
      "analyst",
      "bi-ae"
    ],
    "from": [
      "datacenter-ops-prep:xlookup",
      "analyst-prep:xlookup"
    ],
    "also": [
      {
        "from": "analyst-prep:xlookup",
        "term": "XLOOKUP",
        "short": "Finds a value in one range and returns the matching item from another. Exact match by default.",
        "ex": "`=XLOOKUP(G2, D:D, B:B, \"Not found\")` returns the name in column B for the ID in G2.",
        "vs": "VLOOKUP defaults to approximate match and only returns columns to the right of the lookup column.",
        "test": "For IDs, always use exact match. With VLOOKUP, pass FALSE as the fourth argument."
      }
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "more"
    }
  },
  {
    "id": "sumifs",
    "term": "SUMIFS",
    "full": "",
    "topic": "analysis",
    "match": [
      "SUMIFS",
      "SUMIF",
      "COUNTIFS",
      "COUNTIF"
    ],
    "short": "Excel functions that add or count rows that meet several conditions.",
    "more": "SUMIFS takes the sum range first, then pairs of criteria range and criterion. SUMIF puts the sum range last.",
    "ex": "=SUMIFS(E:E, B:B, \"IAD2\", D:D, \"Active\")",
    "vs": "A PivotTable gives the same totals for many groups at once.",
    "test": "Check totals against a second method before you send them.",
    "see": [
      "xlookup",
      "pivot"
    ],
    "topics": [
      "analysis",
      "excel"
    ],
    "roles": [
      "dc-capacity",
      "analyst"
    ],
    "from": [
      "datacenter-ops-prep:sumifs",
      "analyst-prep:sumifs"
    ],
    "also": [
      {
        "from": "analyst-prep:sumifs",
        "term": "SUMIFS",
        "short": "Adds the cells that meet several conditions.",
        "ex": "`=SUMIFS(C:C, A:A, \"East\", B:B, \"Mar\")`.",
        "vs": "SUMIFS puts the sum range first; SUMIF puts it last.",
        "test": "Check the total against a PivotTable of the same data."
      }
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "pivot",
    "term": "PivotTable",
    "full": "",
    "topic": "analysis",
    "match": [
      "PivotTable",
      "pivot table",
      "pivot tables",
      "PivotTables"
    ],
    "short": "An Excel tool that groups and summarizes large data and lets you drill into the rows behind any total.",
    "more": "Refresh it after the source data changes. In most Excel versions it does not change until you do. Newer Microsoft 365 builds add Auto Refresh for PivotTables built on data in the same workbook (only in the Insider program, checked 2026-12-23).",
    "ex": "Freight cost by carrier and month from 10,000 invoice rows.",
    "vs": "A chart shows; a PivotTable summarizes.",
    "test": "Most Excel screens for analysts include one.",
    "see": [
      "sumifs",
      "power-bi"
    ],
    "topics": [
      "analysis",
      "excel"
    ],
    "roles": [
      "dc-capacity",
      "analyst",
      "bi-ae"
    ],
    "from": [
      "datacenter-ops-prep:pivot",
      "analyst-prep:pivot-table"
    ],
    "also": [
      {
        "from": "analyst-prep:pivot-table",
        "term": "PivotTable",
        "short": "Summarizes rows into totals, counts, or averages by the fields you drag into rows and columns.",
        "ex": "Rows: region. Values: Sum of amount, shown as % of Grand Total.",
        "vs": "In most Excel versions a PivotTable does not update until you refresh it. Newer Microsoft 365 builds add Auto Refresh for data in the same workbook (Insider program only, checked 2026-12-23).",
        "test": "Use Show Values As for shares and running totals instead of hand formulas."
      }
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "more"
    }
  },
  {
    "id": "forecast",
    "term": "FORECAST.ETS",
    "full": "",
    "topic": "analysis",
    "match": [
      "FORECAST.ETS",
      "FORECAST.LINEAR",
      "FORECAST",
      "exponential smoothing"
    ],
    "short": "Excel forecasting functions: FORECAST.LINEAR fits a straight line; FORECAST.ETS uses exponential triple smoothing and can detect seasonality.",
    "more": "Show a range, not one line, for capacity plans.",
    "ex": "Projecting drawn kW for the next 6 months from 18 months of history.",
    "vs": "A trendline on a chart is a picture; the function gives numbers you can use.",
    "test": "Explain the assumption behind any forecast.",
    "see": [
      "capacity-forecast"
    ],
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:forecast"
    ]
  },
  {
    "id": "power-bi",
    "term": "Power BI",
    "full": "",
    "topic": "analysis",
    "match": [
      "Power BI",
      "Tableau",
      "DAX",
      "dashboard",
      "dashboards"
    ],
    "short": "Microsoft's business intelligence tool for building reports and dashboards from many data sources; DAX is its formula language. Tableau is a similar tool.",
    "more": "CoreSite names Tableau or Power BI; Legrand prefers Power BI or Tableau.",
    "ex": "A capacity dashboard shows contracted and drawn kW by hall, refreshed daily from DCIM.",
    "vs": "Excel is a spreadsheet; Power BI is built for shared, refreshed reports.",
    "test": "Talk about who uses the dashboard and what decision it supports.",
    "see": [
      "pivot",
      "dcim"
    ],
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:power-bi"
    ]
  }
]);
