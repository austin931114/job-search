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
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-mix-shift"
    ],
    "imp": {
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
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-metric-tree"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);
