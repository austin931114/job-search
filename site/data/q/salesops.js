// Quiz questions, primary topic Sales operations. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "so-01",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In Salesforce forecasting, what links an opportunity's stage to the forecast?",
    "o": [
      "The opportunity owner's role",
      "The close date alone",
      "Each stage maps to a forecast category, such as Pipeline, Best Case, Commit, or Closed",
      "The account's industry"
    ],
    "a": [
      2
    ],
    "e": "Each opportunity stage is mapped to a forecast category that signals how likely the deal is to close. The default mapping ships with the Stage field and an admin can change it. Moving a deal to a later stage moves it into a later category.",
    "w": [
      "The owner decides whose forecast a deal rolls into, not its category.",
      "The close date decides the forecast period, not the category.",
      "",
      "Industry is an account attribute with no part in forecast categories."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:so-01"
    ]
  },
  {
    "id": "so-02",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A forecast uses cumulative rollups. What is the Commit forecast for the quarter?",
    "x": "Forecast category | Amount\nClosed | $400,000\nCommit | $300,000\nBest Case | $200,000\nPipeline | $500,000",
    "o": [
      "$300,000",
      "$1,400,000",
      "$900,000",
      "$700,000"
    ],
    "a": [
      3
    ],
    "e": "With cumulative rollups, each category adds in the ones closer to closing. Salesforce says the Commit category includes committed opportunities plus any closed ones: $300,000 + $400,000 = $700,000. Cumulative Best Case would be $900,000.",
    "w": [
      "$300,000 is the single-category Commit amount.",
      "$1,400,000 is everything, including Pipeline.",
      "$900,000 is cumulative Best Case.",
      ""
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:so-02"
    ]
  },
  {
    "id": "so-03",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A sales manager raises a rep's Commit forecast by $50,000 with a forecast adjustment. What happens to the rep's opportunity records?",
    "o": [
      "Nothing. Adjustments change only the forecast amount",
      "Their amounts rise by $50,000 in total",
      "They move to the Commit stage",
      "They are locked until the quarter ends"
    ],
    "a": [
      0
    ],
    "e": "Salesforce says adjustments apply to forecast amounts only and do not change the underlying opportunity data. That is why a report on opportunities can differ from the forecast page: the gap is the sum of adjustments.",
    "w": [
      "",
      "Opportunity amounts are not changed by an adjustment.",
      "Adjustments do not change stages.",
      "Adjustments do not lock records."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:so-03"
    ]
  },
  {
    "id": "so-04",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A rep has a $1,200,000 annual quota and has closed $900,000 with one quarter left. Her open pipeline for that quarter is $1,050,000. What are her quota attainment so far and her pipeline coverage of the remaining quota?",
    "o": [
      "75% attainment, 0.9x coverage",
      "75% attainment, 3.5x coverage",
      "133% attainment, 3.5x coverage",
      "87.5% attainment, 1.0x coverage"
    ],
    "a": [
      1
    ],
    "e": "Attainment = closed / quota = $900,000 / $1,200,000 = 75%. The remaining quota is $300,000. Coverage = open pipeline / remaining quota = $1,050,000 / $300,000 = 3.5x. Salesforce recommends loading quotas so the forecast page shows attainment.",
    "w": [
      "This divides pipeline by the full quota, not the remaining $300,000.",
      "",
      "133% inverts the attainment ratio.",
      "These do not follow from the numbers."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:so-04"
    ]
  },
  {
    "id": "so-05",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "How does Cisco define Annualized Recurring Revenue (ARR) in its earnings releases?",
    "o": [
      "Total bookings in the last 12 months",
      "Revenue recognized in the quarter times four",
      "The annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a period",
      "Remaining performance obligations"
    ],
    "a": [
      2
    ],
    "e": "Cisco defines ARR as the annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a reporting period, net of rebates and certain adjustments. It reports ARR, remaining performance obligations, deferred revenue, and product orders as separate metrics.",
    "w": [
      "Bookings, or orders, measure new commitments, not a run-rate of active contracts.",
      "Quarterly revenue times four would include one-time hardware sales.",
      "",
      "Cisco reports RPO as a separate figure."
    ],
    "s": "https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx",
    "from": [
      "analyst-prep:so-05"
    ]
  },
  {
    "id": "so-06",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Cisco's fiscal 2022 release reported record product orders and backlog while quarterly revenue was flat year over year. How can both be true?",
    "o": [
      "Revenue includes only services",
      "Orders and revenue are the same measure",
      "Cisco counts orders in a different currency",
      "Orders are counted when signed; revenue is recognized when the product is delivered or the service is performed, so a growing backlog delays revenue"
    ],
    "a": [
      3
    ],
    "e": "An order, or booking, records a customer commitment. Revenue is recognized as the company delivers. When supply limits shipments, orders pile up as backlog and revenue lags, which is what Cisco described in fiscal 2022.",
    "w": [
      "Cisco revenue includes products and services.",
      "Cisco reports them separately because they differ.",
      "Currency is not the reason.",
      ""
    ],
    "s": "https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx",
    "from": [
      "analyst-prep:so-06"
    ]
  },
  {
    "id": "so-07",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Last quarter a team forecast $2,000,000 and closed $1,700,000. What was the forecast error as a share of the actual result?",
    "o": [
      "17.6% below forecast, measured against actual",
      "15.0% under forecast",
      "85.0%",
      "300,000%"
    ],
    "a": [
      0
    ],
    "e": "The error is $2,000,000 - $1,700,000 = $300,000. Against the actual, that is $300,000 / $1,700,000 = 17.6%. Against the forecast it would be 15.0%. State which base you use; teams differ.",
    "w": [
      "",
      "15.0% uses the forecast as the base. The question asks for actual as the base.",
      "85% is actual as a share of forecast, not the error.",
      "This drops the division."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "analyst-prep:so-07"
    ]
  }
]);
