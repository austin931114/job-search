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
  },
  {
    "id": "survivorship-rule",
    "term": "survivorship rule",
    "topic": "salesops",
    "match": [
      "survivorship rule",
      "survivor record",
      "master record"
    ],
    "short": "The written rule that decides which record survives a merge and which field values it keeps.",
    "ex": "Keep the Customer record over a Prospect; copy a phone number from the merged record if the survivor has none.",
    "vs": "Matching finds duplicates; survivorship decides what the merged record looks like.",
    "test": "Write it down before merging, so reruns give the same result.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:survivorship-rule"
    ]
  },
  {
    "id": "matching-rule",
    "term": "matching rule",
    "topic": "salesops",
    "match": [
      "matching rule",
      "duplicate rule",
      "matching rules",
      "duplicate rules"
    ],
    "short": "In Salesforce, a matching rule says how two records are compared; a duplicate rule says what happens when they match (block or alert).",
    "ex": "Match accounts on name (fuzzy) plus city, then alert the user instead of blocking the save.",
    "vs": "Matching rule = how to compare; duplicate rule = what to do.",
    "test": "They stop new duplicates at entry; they do not clean old ones.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:matching-rule"
    ]
  },
  {
    "id": "round-robin",
    "term": "round robin",
    "topic": "salesops",
    "match": [
      "round robin",
      "round-robin",
      "weighted round robin",
      "weighted routing"
    ],
    "short": "Assigning new records to eligible reps in turn. Weighted round robin gives some reps a larger or smaller share.",
    "ex": "A ramping rep at weight 0.5 gets every other turn.",
    "vs": "Territory routing decides who is eligible; round robin picks among them.",
    "test": "It runs only after owner, parent and territory rules.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:round-robin"
    ]
  },
  {
    "id": "account-hierarchy",
    "term": "account hierarchy",
    "topic": "salesops",
    "match": [
      "account hierarchy",
      "parent account",
      "ultimate parent",
      "operator"
    ],
    "short": "Links between accounts showing which company owns which location, through a Parent Account field.",
    "ex": "Twelve facility accounts point to one parent account for the operator that runs them.",
    "vs": "A domain shows the company, not the building.",
    "test": "Map parents before routing so one company gets one owner.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:account-hierarchy"
    ]
  },
  {
    "id": "upsert",
    "term": "upsert",
    "topic": "salesops",
    "match": [
      "upsert",
      "external ID",
      "external id"
    ],
    "short": "Update a record if its key matches, insert it if not. The key is often an External ID field holding another system's id.",
    "ex": "A nightly sync upserts on Billing_System_Id__c so reruns never create duplicates.",
    "vs": "Insert always creates; update needs the Salesforce id.",
    "test": "Upsert makes a load safe to rerun.",
    "topics": [
      "salesops",
      "design"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "sales-ops-takehome:upsert"
    ]
  },
  {
    "id": "fill-rate",
    "term": "fill rate",
    "topic": "salesops",
    "match": [
      "fill rate",
      "fill rates"
    ],
    "short": "In a staffing marketplace, shifts filled divided by shifts posted.",
    "ex": "1,200 posted and 1,020 filled is an 85% fill rate.",
    "vs": "Win rate measures sales; fill rate measures whether the product delivers.",
    "test": "Low fill after a win often leads to churn.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:fill-rate"
    ]
  },
  {
    "id": "sandbox",
    "term": "sandbox",
    "topic": "salesops",
    "match": [
      "sandbox",
      "Salesforce sandbox"
    ],
    "short": "A copy of a Salesforce org for building and testing without touching live data.",
    "ex": "Run the owner-change script in a sandbox, check the results, then run it in production.",
    "vs": "Production is the live org that reps use.",
    "test": "Test bulk changes there first and keep a rollback file.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "sales-ops-takehome:sandbox"
    ]
  }
]);
