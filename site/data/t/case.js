// Term cards, primary topic Business cases. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "break-even",
    "term": "break-even",
    "topic": "case",
    "match": [
      "break-even",
      "break even",
      "breakeven"
    ],
    "short": "The volume at which revenue covers costs, so profit is zero.",
    "ex": "Fixed costs $150,000 and $60 margin per unit: break-even is 2,500 units.",
    "vs": "Payback period is time to recover an investment; break-even is volume.",
    "test": "Write fixed cost / unit margin, then sanity-check the unit count.",
    "see": [
      "unit-economics"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:break-even"
    ]
  },
  {
    "id": "unit-economics",
    "term": "unit economics",
    "topic": "case",
    "match": [
      "unit economics"
    ],
    "short": "Revenue and cost for one unit, such as one account or one order.",
    "ex": "$240 interchange minus $180 rewards = $60 per account per year.",
    "vs": "Totals can hide a loss per unit that more volume makes worse.",
    "test": "Build the answer from one unit, then scale.",
    "see": [
      "break-even"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:unit-economics"
    ]
  },
  {
    "id": "mece",
    "term": "MECE",
    "full": "Mutually exclusive, collectively exhaustive",
    "topic": "case",
    "match": [
      "MECE"
    ],
    "short": "A breakdown whose parts do not overlap and together cover everything.",
    "ex": "Profit = revenue - cost; revenue = customers x spend per customer.",
    "vs": "A list of ideas is not a structure if items overlap.",
    "test": "Say your structure aloud before computing.",
    "see": [
      "unit-economics"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:mece"
    ]
  }
]);
