// Term cards, primary topic Sales operations. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "forecast-category",
    "term": "forecast category",
    "topic": "salesops",
    "match": [
      "forecast category",
      "forecast categories",
      "Best Case",
      "Commit"
    ],
    "local": true,
    "short": "A label such as Pipeline, Best Case, Commit, or Closed that groups deals by how likely they are to close.",
    "ex": "Salesforce maps each opportunity stage to a forecast category.",
    "vs": "Stage describes the sales step; forecast category describes confidence.",
    "test": "In Salesforce rollups, Commit includes Closed deals.",
    "see": [
      "pipeline-coverage"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:forecast-category"
    ]
  },
  {
    "id": "pipeline-coverage",
    "term": "pipeline coverage",
    "topic": "salesops",
    "match": [
      "pipeline coverage",
      "coverage ratio"
    ],
    "short": "Open pipeline divided by the remaining quota.",
    "ex": "$9.6 million of pipeline against a $2.4 million gap is 4x coverage.",
    "vs": "Coverage counts dollars; it does not weight by likelihood.",
    "test": "The coverage you need is about 1 / win rate.",
    "see": [
      "forecast-category",
      "win-rate"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:pipeline-coverage"
    ]
  },
  {
    "id": "win-rate",
    "term": "win rate",
    "topic": "salesops",
    "match": [
      "win rate",
      "win rates"
    ],
    "short": "Won deals divided by deals that closed, won or lost.",
    "ex": "25 won of 100 closed is a 25% win rate.",
    "vs": "Count or dollar win rates can differ widely.",
    "test": "Say which one you use and over what period.",
    "see": [
      "pipeline-coverage"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:win-rate"
    ]
  },
  {
    "id": "ana-rpo",
    "term": "RPO",
    "full": "Remaining performance obligations",
    "topic": "salesops",
    "match": [
      "RPO",
      "remaining performance obligations"
    ],
    "short": "Contracted revenue not yet recognized.",
    "ex": "Cisco reported $31.5 billion of RPO at the end of fiscal 2022.",
    "vs": "Deferred revenue is billed but not recognized; RPO also includes unbilled contract value.",
    "test": "RPO shows future revenue already under contract.",
    "see": [
      "arr"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:rpo"
    ]
  }
]);
