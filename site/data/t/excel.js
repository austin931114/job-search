// Term cards, primary topic Excel. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "index-match",
    "term": "INDEX MATCH",
    "topic": "excel",
    "match": [
      "INDEX MATCH",
      "INDEX/MATCH",
      "INDEX and MATCH"
    ],
    "short": "MATCH finds a position; INDEX returns the value at that position. Together they look up in any direction.",
    "ex": "`=INDEX(B:B, MATCH(G1, D:D, 0))`.",
    "vs": "MATCH's third argument defaults to 1, approximate. Use 0 for exact.",
    "test": "Works in every Excel version, which matters on shared workbooks.",
    "see": [
      "xlookup"
    ],
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:index-match"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "absolute-reference",
    "term": "absolute reference",
    "topic": "excel",
    "match": [
      "absolute reference",
      "$E$1"
    ],
    "short": "A cell reference with dollar signs that stays fixed when you copy the formula.",
    "ex": "`=B2*$E$1` keeps E1 in every row.",
    "vs": "`$E1` fixes only the column; `E$1` fixes only the row.",
    "test": "Press F4 to cycle reference types.",
    "see": [],
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:absolute-reference"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "mixed-reference",
    "term": "Mixed reference",
    "topic": "excel",
    "match": [
      "mixed reference",
      "mixed references"
    ],
    "short": "A cell reference with one part fixed by a dollar sign: $A2 keeps the column, A$2 keeps the row.",
    "ex": "`=$A2*B$1`, filled across a grid, multiplies each row's amount by each column's rate.",
    "vs": "An absolute reference ($A$2) fixes both parts. A relative one (A2) fixes neither.",
    "test": "In Excel for Windows, pressing F4 on a selected reference cycles through the four forms.",
    "see": [
      "absolute-reference"
    ],
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:mixed-reference"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "excel-table",
    "term": "Excel table",
    "topic": "excel",
    "match": [
      "Excel table",
      "Excel tables"
    ],
    "short": "A range turned into a table (Insert, then Table), which grows when you add rows and keeps one header row.",
    "ex": "A PivotTable built on a table includes the new rows the next time you refresh it.",
    "vs": "A plain range has fixed edges, so formulas and PivotTables built on it miss rows added below it.",
    "test": "Turn raw data into a table before you build a PivotTable or formulas on it.",
    "see": [
      "pivot"
    ],
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:excel-table"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "numbers-stored-as-text",
    "term": "Numbers stored as text",
    "topic": "excel",
    "match": [
      "numbers stored as text",
      "number stored as text"
    ],
    "short": "Cells that look like numbers but hold text, often after an import. SUM skips them in a range, and lookups on them fail.",
    "ex": "Left-aligned amounts with a small green triangle in the corner of each cell.",
    "vs": "A number format, such as Currency, changes only how a real number looks.",
    "test": "Compare COUNT, which counts only numbers, with COUNTA, which counts every filled cell, on the same column.",
    "see": [
      "xlookup"
    ],
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:numbers-stored-as-text"
    ],
    "imp": {
      "analyst": "more"
    }
  }
]);
