// Term cards, primary topic reconcile (two numbers that disagree). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "system-of-record",
    "term": "System of record",
    "full": "",
    "topic": "reconcile",
    "match": [
      "system of record",
      "systems of record",
      "source of truth"
    ],
    "short": "The one system the company has agreed to trust for a number.",
    "more": "For revenue it is usually the general ledger. For sales opportunities it is usually the CRM. Dashboards read copies of it.",
    "ex": "The dashboard says $4.3 million and the ledger says $4.1 million. For the annual report, the ledger counts.",
    "vs": "A source of truth for one team is not always the one for the whole company.",
    "test": "Ask which system is trusted before you look for a cause.",
    "see": [
      "reconciliation",
      "general-ledger"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-system-of-record"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "reconciliation",
    "term": "Reconciliation",
    "full": "",
    "topic": "reconcile",
    "match": [
      "reconciliation",
      "reconcile",
      "reconciled",
      "reconciling"
    ],
    "short": "Explaining the gap between two numbers, piece by piece, until little is left.",
    "more": "Fix one period, compare both lists by ID, and put an amount on each cause.",
    "ex": "Finance is $1 lower: +$6 for a refund the dashboard missed, -$5 for an October charge that was paid in November.",
    "vs": "Validation asks whether one number is right. Reconciliation asks why two numbers differ.",
    "test": "The causes must add up to the gap. Say what is still open.",
    "see": [
      "variance-bridge",
      "reconcile-tolerance",
      "full-outer-join"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-reconciliation"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "cut-off-rule",
    "term": "Cut-off",
    "full": "",
    "topic": "reconcile",
    "match": [
      "cut-off",
      "cut-offs",
      "cutoff"
    ],
    "local": true,
    "short": "The rule that decides which day or month something belongs to.",
    "more": "Order date, ship date, invoice date and payment date can fall in different months. So can the same moment in two time zones.",
    "ex": "A charge on October 31 that is paid on November 2 is October by charge date and November by payment date.",
    "vs": "A definition gap is a steady share of every day. With a cut-off gap, the rows that only one report has come from the first or last days of the month.",
    "test": "Ask for the date column and the time zone.",
    "see": [
      "reconciliation",
      "timestamptz"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-cut-off-rule"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "gross-net-amount",
    "term": "Gross and net",
    "full": "",
    "topic": "reconcile",
    "match": [
      "net of refunds",
      "gross and net",
      "gross amount",
      "net amount"
    ],
    "short": "Before and after something is taken off: refunds, discounts, tax or freight.",
    "more": "Neither word is clear by itself. Say what was taken off.",
    "ex": "Fees of $26, less a $6 refund, make $20 net of refunds.",
    "vs": "Gross and net retention use the same words for something else: without and with upgrades.",
    "test": "When someone says \"net revenue\", ask \"net of what?\"",
    "see": [
      "reconciliation",
      "grr",
      "nrr"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-gross-net-amount"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "as-reported-restated",
    "term": "As reported and as restated",
    "full": "",
    "topic": "reconcile",
    "match": [
      "as reported",
      "as restated",
      "restated"
    ],
    "short": "The number people saw at the time, and the number after later corrections.",
    "more": "A board report has to match what was reported. A team that follows a trend usually wants the corrected figures.",
    "ex": "February was reported as $402,000. A correction in March makes it $364,000. Show both, with labels.",
    "vs": "A restated number is not a mistake. It answers a different question.",
    "test": "Offer both, label them, and ask which one the reader needs.",
    "see": [
      "slowly-changing-dimension",
      "period-close"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-as-reported-restated"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "variance-bridge",
    "term": "Variance bridge",
    "full": "",
    "topic": "reconcile",
    "match": [
      "variance bridge"
    ],
    "short": "A short table that walks from one number to the other, one cause per line.",
    "more": "Finance teams often show it as a waterfall chart.",
    "ex": "Dashboard $26, less refund $6, plus October charge $5, gives ledger $25.",
    "vs": "A bridge table in data modeling is something else: it links two tables that are many to many.",
    "test": "Biggest cause first, and a line for what you cannot explain.",
    "see": [
      "reconciliation",
      "bridge-table"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-variance-bridge"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "reconcile-tolerance",
    "term": "Tolerance",
    "full": "",
    "topic": "reconcile",
    "match": [
      "tolerance"
    ],
    "local": true,
    "short": "How large a gap you agree to leave unexplained.",
    "more": "Agree on it before you know the answer. Otherwise you will pick a limit that lets you stop.",
    "ex": "\"Less than 0.1% unexplained, and no single row over $500.\"",
    "vs": "Rounding is one small cause. A tolerance is a decision.",
    "test": "Say your limit out loud before you start.",
    "see": [
      "reconciliation"
    ],
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "bi-ae:t-reconcile-tolerance"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  }
]);
