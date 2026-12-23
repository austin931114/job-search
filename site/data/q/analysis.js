// Quiz questions, primary topic Excel and SQL analysis. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dcc-an-01",
    "t": "analysis",
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A sheet lists cabinets in column A and their contracted kW in column C. In another sheet you need the contracted kW for cabinet \"DC2-C07\", and you want a clear message if it is missing. Which formula fits?",
    "o": [
      "=SUM(C:C)",
      "=XLOOKUP(\"DC2-C07\", A:A, C:C, \"not found\")",
      "=VLOOKUP(\"DC2-C07\", A:C, 2, TRUE)",
      "=COUNTIF(A:A, \"DC2-C07\")"
    ],
    "a": [
      1
    ],
    "e": "XLOOKUP searches a range and returns the matching item from another range. Its fourth argument, if_not_found, is returned when no match is found. By default it looks for an exact match, and the return column can be on either side of the lookup column.",
    "w": [
      "SUM adds the whole column; it does not look anything up.",
      "",
      "This VLOOKUP returns column 2 (B), not C, and TRUE asks for an approximate match, which can return the wrong cabinet on unsorted data.",
      "COUNTIF counts matches; it does not return the kW."
    ],
    "s": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
    "from": [
      "datacenter-ops-prep:an-01"
    ]
  },
  {
    "id": "dcc-an-02",
    "t": "analysis",
    "topics": [
      "analysis",
      "excel"
    ],
    "roles": [
      "dc-capacity",
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "less",
      "dc-capacity": "more"
    },
    "q": "You need the total contracted kW for site \"IAD2\" where status is \"Active\". Site is in column B, status in D, kW in E. Which formula is correct?",
    "o": [
      "=SUMIFS(E:E, B:B, \"IAD2\", D:D, \"Active\")",
      "=SUMIF(B:B, \"IAD2\", D:D)",
      "=SUMIFS(B:B, E:E, \"IAD2\", D:D, \"Active\")",
      "=SUM(E:E) * COUNTIFS(B:B, \"IAD2\")"
    ],
    "a": [
      0
    ],
    "e": "SUMIFS adds the cells in the sum range that meet several criteria. The sum range comes first, followed by pairs of criteria range and criterion. SUMIF, with one condition, puts the sum range last, which is a common source of mistakes.",
    "w": [
      "",
      "SUMIF allows only one condition and here it would try to add the status text.",
      "The first argument must be the range to add (E), not the site names.",
      "This multiplies the total of all sites by a count; the result is meaningless."
    ],
    "s": "https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b",
    "from": [
      "datacenter-ops-prep:an-02",
      "analyst-prep:ex-03"
    ]
  },
  {
    "id": "dcc-an-04",
    "t": "analysis",
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You have 10,000 rows of freight invoices with carrier, month, and cost. You want total cost by carrier and month in a few minutes, with the option to drill down. What is the best tool in Excel?",
    "o": [
      "A PivotTable",
      "Typing totals by hand",
      "Conditional formatting",
      "A chart with no summary"
    ],
    "a": [
      0
    ],
    "e": "A PivotTable summarizes, analyzes, and explores large data: it groups rows, sums values, and lets you drill into the detail behind a number. It updates from the source data when refreshed.",
    "w": [
      "",
      "Manual totals are slow and error-prone at 10,000 rows.",
      "Conditional formatting highlights cells; it does not summarize.",
      "A chart needs summarized data to be readable; a PivotChart is built on a PivotTable."
    ],
    "s": "https://support.microsoft.com/en-us/office/overview-of-pivottables-and-pivotcharts-527c8fa3-02c0-445a-a2db-7794676bce96",
    "from": [
      "datacenter-ops-prep:an-04"
    ]
  },
  {
    "id": "dcc-an-05",
    "t": "analysis",
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Monthly drawn power has risen steadily for 18 months. Which Excel function projects next quarter's values from that trend, with the seasonality detected automatically?",
    "o": [
      "FORECAST.ETS",
      "ROUND",
      "TODAY",
      "CONCAT"
    ],
    "a": [
      0
    ],
    "e": "FORECAST.ETS predicts a future value using exponential triple smoothing (AAA version), and it can detect seasonality automatically. FORECAST.LINEAR fits a straight line. For capacity, show the forecast as a range, because one line hides the uncertainty.",
    "w": [
      "",
      "ROUND only rounds numbers.",
      "TODAY returns the current date.",
      "CONCAT joins text."
    ],
    "s": "https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41",
    "from": [
      "datacenter-ops-prep:an-05"
    ]
  },
  {
    "id": "dcc-an-06",
    "t": "analysis",
    "topics": [
      "analysis",
      "databases"
    ],
    "roles": [
      "dc-capacity",
      "support"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A cabinet list has 500 rows; the circuit list has 900 rows keyed by cabinet ID. You want every cabinet, including those with no circuits yet. Which SQL join do you use?",
    "o": [
      "`cabinets INNER JOIN circuits`",
      "`cabinets LEFT OUTER JOIN circuits`",
      "`cabinets CROSS JOIN circuits`",
      "`cabinets RIGHT OUTER JOIN circuits`"
    ],
    "a": [
      1
    ],
    "e": "A left outer join returns every row from the left table. Where no right row matches, the right columns are null. An inner join returns only cabinets that have at least one circuit, so cabinets with none would silently disappear. The join condition here is `ON cabinets.id = circuits.cabinet_id`.",
    "w": [
      "An inner join drops cabinets with no circuits.",
      "",
      "A cross join pairs every cabinet with every circuit: 450,000 rows.",
      "A right join keeps every row of the right table, here `circuits`. Cabinets with no circuits are dropped."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-join.html",
    "from": [
      "datacenter-ops-prep:an-06",
      "aws-support-prep:db-29"
    ]
  },
  {
    "id": "dcc-an-08",
    "t": "analysis",
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "You want each cabinet's kW next to its site's total kW, on every row, without collapsing rows. Which SQL feature does that?",
    "o": [
      "GROUP BY site",
      "A window function: SUM(kw) OVER (PARTITION BY site)",
      "DISTINCT",
      "A LIMIT clause"
    ],
    "a": [
      1
    ],
    "e": "A window function performs a calculation across rows related to the current row, but unlike an ordinary aggregate it does not group rows into a single output row. Each row keeps its identity. That makes share-of-total and running totals easy.",
    "w": [
      "GROUP BY returns one row per site, losing the cabinet rows.",
      "",
      "DISTINCT removes duplicate rows; it does not compute totals.",
      "LIMIT restricts the number of rows returned."
    ],
    "s": "https://www.postgresql.org/docs/current/tutorial-window.html",
    "from": [
      "datacenter-ops-prep:an-08"
    ]
  },
  {
    "id": "an-10",
    "t": "analysis",
    "topics": [
      "analysis"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A formula =A2/B2 shows #DIV/0! for cabinets with no contracted kW. You want a blank instead, without hiding other errors from a wrong range. What is the most careful fix?",
    "o": [
      "=IFERROR(A2/B2, \"\")",
      "=IF(B2=0, \"\", A2/B2)",
      "Delete the rows with errors",
      "Format the errors in white"
    ],
    "a": [
      1
    ],
    "e": "IF(B2=0, ...) handles only the known case, so other errors such as #VALUE! from text still show. IFERROR returns your value for any error, which also hides real mistakes. Microsoft documents IFERROR as trapping #N/A, #VALUE!, #REF!, #DIV/0!, #NUM!, #NAME?, and #NULL!.",
    "w": [
      "IFERROR works, but it also hides every other error type, which may hide a broken formula.",
      "",
      "Deleting rows loses data.",
      "White text hides the error from the reader, but it is still in the data and in any total."
    ],
    "s": "https://support.microsoft.com/en-us/office/iferror-function-c526fd07-caeb-47b8-8bb6-63f3e417f611",
    "from": [
      "datacenter-ops-prep:an-10"
    ]
  }
]);
