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
      "bi-ae": "less"
    }
  }
]);
