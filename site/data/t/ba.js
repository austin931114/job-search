// Term cards, primary topic Requirements, delivery, and balance sheet risk. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "user-story",
    "term": "user story",
    "topic": "ba",
    "match": [
      "user story",
      "user stories"
    ],
    "short": "A short description of a need from a user's view, with acceptance criteria.",
    "ex": "As a member, I want to see my pending fee before I confirm a transfer, so I am not surprised.",
    "vs": "A requirement document lists system behavior; a story is a unit of work for the team.",
    "test": "Every story needs testable acceptance criteria.",
    "see": [
      "acceptance-criteria",
      "product-backlog"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:user-story"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "product-backlog",
    "term": "Product Backlog",
    "topic": "ba",
    "match": [
      "Product Backlog"
    ],
    "short": "The ordered list of what is needed to improve the product, managed by the Product Owner.",
    "ex": "A late fee rule request becomes a backlog item for the Product Owner to order.",
    "vs": "The Sprint Backlog is what the team chose for the current Sprint.",
    "test": "The Product Owner is accountable for backlog order.",
    "see": [
      "user-story"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:product-backlog"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "nev",
    "term": "NEV",
    "full": "Net economic value",
    "topic": "ba",
    "match": [
      "NEV",
      "net economic value"
    ],
    "short": "The present value of assets minus the present value of liabilities, used by NCUA to measure interest rate risk.",
    "ex": "A +300 basis point shock (rates up 3 percentage points) that leaves a post-shock NEV ratio of 6.6% (Moderate: 4% to 7%) and a 42% decline (Moderate: 40% to 65%) is Moderate risk. Each measure gets its own class and the worse one applies (NCUA Supervisory Letter 22-01, checked 2026-12-23).",
    "vs": "Earnings at risk looks at income over a horizon; NEV looks at value.",
    "test": "NCUA's supervisory test reads the +300 bp shock.",
    "see": [
      "alm"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:nev"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "alm",
    "term": "ALM",
    "full": "Asset liability management",
    "topic": "ba",
    "match": [
      "ALM",
      "asset liability"
    ],
    "short": "Managing the balance sheet so interest rate and liquidity risk stay within limits.",
    "ex": "Long fixed-rate mortgages funded with short deposits lose value when rates rise.",
    "vs": "Credit risk is about borrowers not paying.",
    "test": "Know the direction: rising rates hurt a lender holding long fixed-rate assets.",
    "see": [
      "nev"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:alm"
    ]
  }
]);
