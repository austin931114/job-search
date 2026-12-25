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
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:break-even"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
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
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:unit-economics"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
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
      "analyst",
      "bi-ae"
    ],
    "from": [
      "analyst-prep:mece"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "mix-shift",
    "term": "Mix shift",
    "full": "",
    "topic": "case",
    "match": [
      "mix shift",
      "mix shifts",
      "mix effect"
    ],
    "short": "A total changes because the shares of its parts changed, not the parts themselves.",
    "more": "It is how an average can fall while no group changes, and it is behind Simpson's paradox.",
    "ex": "App starts succeed 95% of the time and card starts 80%. More people use the card, so overall success falls.",
    "vs": "A real change shows up inside at least one group.",
    "test": "Look one level below the total before you explain it.",
    "see": [
      "simpsons-paradox",
      "metric-tree"
    ],
    "topics": [
      "case",
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-mix-shift"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "metric-tree",
    "term": "Metric tree",
    "full": "",
    "topic": "case",
    "match": [
      "metric tree",
      "metric trees",
      "driver tree"
    ],
    "short": "A number split into parts that multiply or add up to it.",
    "more": "It turns \"why did revenue fall?\" into \"which part moved?\"",
    "ex": "Revenue = drivers x sessions per driver x revenue per session.",
    "vs": "A list of possible causes has no end. A tree covers everything once.",
    "test": "Put a size on each part before you go deeper.",
    "see": [
      "mix-shift",
      "mece"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-metric-tree"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "sizing-estimate",
    "term": "Sizing estimate",
    "topic": "case",
    "match": [
      "sizing estimate",
      "market sizing"
    ],
    "short": "A rough number built by multiplying stated assumptions, such as customers x share who adopt x use per month.",
    "ex": "2,000,000 cardholders x 15% who turn on an alert x 4 alerts a month x 12 months = 14.4 million alerts a year.",
    "vs": "A forecast fits past data. A sizing estimate starts from assumptions you say out loud.",
    "test": "State each assumption with its number before you multiply, then name the one that moves the answer most.",
    "see": [
      "metric-tree"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:sizing-estimate"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "contribution-margin",
    "term": "Contribution margin",
    "topic": "case",
    "match": [
      "contribution margin",
      "contribution margins",
      "contribution per unit"
    ],
    "short": "The part of the price, or of sales, that is left after the variable costs, which grow with each unit sold.",
    "more": "The contribution margin of each sale first helps to cover the fixed costs, such as rent, and is profit once they are covered. Per unit it is the price minus the variable cost, and divided by the price it is the contribution margin ratio. Break-even in units, where profit is zero, is the fixed costs divided by the margin per unit.",
    "ex": "A shop sells a bike for $500, pays $300 for it and a $50 sales commission: the contribution margin is $150, or 30% of the price. With fixed costs of $12,000 a month, the shop breaks even at 80 bikes ($12,000 / $150).",
    "vs": "Gross margin takes off the whole cost of goods sold, while contribution margin takes off only variable costs, sales commissions included. The same bike has a gross margin of $200 (40%). The formula of the US Small Business Administration for \"contribution margin\" gives the ratio, so check if a text means dollars or percent.",
    "test": "A product with a positive contribution margin can still lose money, when too few units are sold to cover the fixed costs.",
    "see": [
      "break-even",
      "unit-economics",
      "gross-margin"
    ],
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "from": [
      "missing-concepts-2026-12-24:contribution-margin"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  }
]);
