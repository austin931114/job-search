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
    "short": "A label such as Pipeline, Best Case, Commit, Closed, or Omitted (left out of the forecast) that groups deals by how likely they are to close.",
    "ex": "Salesforce maps each opportunity stage to a forecast category.",
    "vs": "Stage describes the sales step; forecast category describes confidence.",
    "test": "With cumulative rollups, Commit includes Closed deals.",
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
    "short": "Open pipeline divided by the revenue target for the period. Partway through a period, some teams divide by the part of the quota still left to close, so say which one you use.",
    "ex": "$9.6 million of open pipeline against $2.4 million of quota still left to close is 4x coverage of what is left.",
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
    "short": "In Salesforce, a matching rule says how two records are compared; a duplicate rule says what happens when they match: block the save, or allow it with an alert and an optional report.",
    "ex": "Match accounts on name (fuzzy) plus city, then alert the user instead of blocking the save.",
    "vs": "Matching rule = how to compare; duplicate rule = what to do.",
    "test": "They act when a user creates or edits a record, or views one that has duplicates. They don't scan all existing records: duplicate jobs (Performance and Unlimited Editions) do that.",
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
    "ex": "A ramping rep at weight 0.5 gets half as many new records as a full rep, for example a turn in every other cycle.",
    "vs": "Territory routing decides who is eligible; round robin picks among them.",
    "test": "In a typical design it runs only after owner, parent and territory rules.",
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
    "local": true,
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
    "vs": "Insert always creates; update needs the Salesforce Id, unless you upsert with updateOnly=true.",
    "test": "Upsert makes a load safe to rerun, as long as the External ID is unique.",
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
    "test": "Ask what counts as filled (booked or worked) and what the base is (shifts posted or requested). Each choice changes the rate.",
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
    "local": true,
    "match": [
      "sandbox",
      "Salesforce sandbox"
    ],
    "short": "An isolated copy of a Salesforce org for building and testing. Developer sandboxes copy only the setup; Partial Copy and Full sandboxes also copy some or all records.",
    "ex": "Run the owner-change script in a Partial Copy or Full sandbox, check the results, then run it in production.",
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
  },
  {
    "id": "live-change",
    "term": "live change",
    "topic": "salesops",
    "match": [
      "live change",
      "small live change"
    ],
    "short": "A small change the interviewer asks you to make to your own take-home work during the walkthrough, while they watch.",
    "ex": "\"New Texas accounts should now go to Dana. Can you change that now?\"",
    "test": "Say what you expect to change, run a dry run, then make the change and show that only those rows moved.",
    "see": [
      "dry-run",
      "take-home"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:live-change"
    ]
  },
  {
    "id": "golden-case",
    "term": "golden test case",
    "topic": "salesops",
    "match": [
      "golden test case",
      "golden test cases",
      "golden case",
      "golden cases",
      "golden set"
    ],
    "short": "An input whose right answer you worked out by hand, kept to check a script or an AI step after every change.",
    "ex": "Five accounts whose correct owner you know. After each rule change, check that they still route right.",
    "vs": "An eval set is a larger set of labeled cases used to score an AI system.",
    "local": true,
    "see": [
      "eval-set"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:golden-case"
    ]
  },
  {
    "id": "ab-test",
    "term": "A/B test",
    "topic": "salesops",
    "match": [
      "A/B test",
      "A/B tests",
      "A/B testing",
      "split test"
    ],
    "short": "A test that gives version A to one random group and version B to another, then compares one measure decided in advance.",
    "ex": "Half the new leads get the old email and half the new one. Compare meetings booked per 100 leads.",
    "test": "Split at random, keep a control group, decide the measure before you look, and use enough cases to tell a real difference from luck.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:ab-test"
    ]
  },
  {
    "id": "gtm-engineer",
    "term": "GTM engineer",
    "topic": "salesops",
    "match": [
      "GTM engineer",
      "GTM engineers",
      "GTM engineering",
      "GTME",
      "go-to-market engineer"
    ],
    "short": "An engineer who builds the systems that find possible customers, add facts about them, rank them and reach them, often with Clay, APIs and AI.",
    "full": "go-to-market engineer",
    "vs": "At Clay the title is also used for a customer-facing technical seller.",
    "test": "Interviews are hands-on: a take-home, a timed build or a work trial, often with a founder.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:gtm-engineer"
    ]
  },
  {
    "id": "enrichment-waterfall",
    "term": "enrichment waterfall",
    "topic": "salesops",
    "match": [
      "enrichment waterfall",
      "waterfall enrichment",
      "enrichment"
    ],
    "short": "Looking up a record in one outside data source after another, and stopping at the first source that finds an answer.",
    "ex": "Try provider A for a work email. If it finds nothing, try provider B, then C.",
    "test": "Keep where each value came from and when, and send close calls to a person.",
    "local": true,
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:enrichment-waterfall"
    ]
  },
  {
    "id": "intent-signal",
    "term": "intent signal",
    "topic": "salesops",
    "match": [
      "intent signal",
      "intent signals",
      "buying signal",
      "buying signals"
    ],
    "short": "An event that suggests an account may be ready to buy now, such as a visit to the pricing page, a funding round or a job posting.",
    "vs": "Fit says whether an account looks like your customers. An intent signal says whether it may be ready to buy now.",
    "local": true,
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:intent-signal"
    ]
  },
  {
    "id": "lead-scoring",
    "term": "lead scoring",
    "topic": "salesops",
    "match": [
      "lead scoring",
      "lead score",
      "lead scores",
      "account score"
    ],
    "short": "Ranking leads or accounts with points for fit (who they are) and intent (what they do), so sellers call the best ones first.",
    "test": "Score accounts from a past period that the model was not built on, and check that the deals you won rank near the top.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:lead-scoring"
    ]
  },
  {
    "id": "spam-rate",
    "term": "spam rate",
    "topic": "salesops",
    "match": [
      "spam rate",
      "spam complaint rate"
    ],
    "short": "Spam reports divided by email delivered to the inbox. Google asks senders to stay below 0.3%, and advises below 0.1%.",
    "test": "Google's Postmaster Tools counts it on email delivered to the inbox, not on all email sent. Watch it after any new campaign or sending domain.",
    "see": [
      "ab-test"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "revops-2026-12-23:spam-rate"
    ]
  },
  {
    "id": "pwin",
    "term": "PWin",
    "topic": "salesops",
    "match": [
      "PWin",
      "Pwin",
      "probability of win",
      "win probability"
    ],
    "short": "The estimated chance of winning a government contract pursuit, used to weigh the pipeline and to decide whether to bid.",
    "full": "probability of win",
    "test": "Show when each PWin was last updated, and compare past PWin with what was actually won.",
    "see": [
      "gate-review",
      "win-rate"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:pwin"
    ]
  },
  {
    "id": "idiq",
    "term": "IDIQ contract",
    "topic": "salesops",
    "match": [
      "IDIQ",
      "IDIQ contract",
      "indefinite-delivery, indefinite-quantity"
    ],
    "short": "A government contract that sets limits on quantity and time, under which the government then places task or delivery orders.",
    "full": "indefinite-delivery, indefinite-quantity",
    "vs": "The ceiling is a limit, not money. The dollars come with the orders.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:idiq"
    ]
  },
  {
    "id": "capture-plan",
    "term": "capture plan",
    "topic": "salesops",
    "match": [
      "capture plan",
      "capture plans",
      "capture manager",
      "capture"
    ],
    "short": "In government contracting, capture is the work of positioning to win one contract, often before the request for proposal is out. The capture plan says how: the customer, the competitors, the solution, the team and the price strategy.",
    "local": true,
    "see": [
      "gate-review",
      "pwin"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:capture-plan"
    ]
  },
  {
    "id": "gate-review",
    "term": "gate review",
    "topic": "salesops",
    "match": [
      "gate review",
      "gate reviews",
      "decision gate",
      "decision gates"
    ],
    "short": "A decision meeting in the life of a pursuit: go on to the next stage, or stop spending money on it.",
    "vs": "A color team review improves the bid. A gate decides whether to keep pursuing it.",
    "see": [
      "color-team"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:gate-review"
    ]
  },
  {
    "id": "color-team",
    "term": "color team review",
    "topic": "salesops",
    "match": [
      "color team",
      "color teams",
      "color team review",
      "color team reviews"
    ],
    "short": "A set review of a proposal or its plan in which each color has a job, such as Pink for compliance and the win strategy, and Red for how the proposal will likely be scored.",
    "test": "Companies may use other colors, or give a color a different job, so ask which colors they use.",
    "see": [
      "gate-review"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:color-team"
    ]
  },
  {
    "id": "sam-gov",
    "term": "SAM.gov",
    "topic": "salesops",
    "match": [
      "SAM.gov",
      "System for Award Management"
    ],
    "short": "The federal website where agencies post contract opportunities, where companies register to do business with the government, and, since FPDS moved into it, where contract award data is searched.",
    "see": [
      "fpds",
      "usaspending"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:sam-gov"
    ]
  },
  {
    "id": "fpds",
    "term": "FPDS",
    "topic": "salesops",
    "match": [
      "FPDS",
      "Federal Procurement Data System"
    ],
    "short": "The federal record of contract awards and the changes to them. Its public site, FPDS.gov, now sends you to SAM.gov, where the award data lives.",
    "full": "Federal Procurement Data System",
    "see": [
      "sam-gov",
      "usaspending"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:fpds"
    ]
  },
  {
    "id": "usaspending",
    "term": "USAspending.gov",
    "topic": "salesops",
    "match": [
      "USAspending.gov",
      "USAspending"
    ],
    "short": "A public federal website with spending data, including contracts and grants, that you can search by agency and by company.",
    "test": "Say whether a number is a ceiling or obligated dollars, and the date you pulled it.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:usaspending"
    ]
  },
  {
    "id": "stage-conversion",
    "term": "stage conversion rate",
    "topic": "salesops",
    "match": [
      "stage conversion",
      "stage conversion rate",
      "conversion rate",
      "conversion rates"
    ],
    "short": "The share of deals that enter a stage and later reach the next one, counted on the same group of deals.",
    "ex": "80 of 200 deals that entered Discovery reached Proposal: 40%.",
    "test": "Follow one group of deals from the month they entered. Don't divide this month's wins by this month's new deals.",
    "local": true,
    "see": [
      "win-rate",
      "customer-cohort"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:stage-conversion"
    ]
  },
  {
    "id": "sales-velocity",
    "term": "sales velocity",
    "topic": "salesops",
    "match": [
      "sales velocity",
      "pipeline velocity"
    ],
    "short": "How much revenue the pipeline produces per day: qualified deals times average deal times win rate, divided by the cycle length in days.",
    "ex": "150 x $1,000 x 25% / 30 days = $1,250 a day.",
    "see": [
      "win-rate",
      "pipeline-coverage"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:sales-velocity"
    ]
  },
  {
    "id": "weighted-pipeline",
    "term": "weighted pipeline",
    "topic": "salesops",
    "match": [
      "weighted pipeline",
      "weighted amount"
    ],
    "short": "Each open deal's amount times its chance of closing, added up.",
    "ex": "$100K at 75%, $50K at 90% and $200K at 10% weigh $140K, against $350K unweighted.",
    "test": "Set the weights from your own past close rates, not only from the stage's default probability.",
    "see": [
      "forecast-category"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:weighted-pipeline"
    ]
  },
  {
    "id": "forecast-error",
    "term": "forecast error",
    "topic": "salesops",
    "match": [
      "forecast error",
      "forecast accuracy",
      "MAPE"
    ],
    "short": "The actual minus the forecast. As a percentage it is usually taken on the actual.",
    "ex": "Forecast $2.0M, actual $1.7M: minus $300K, or minus 17.6%.",
    "vs": "MAPE, the mean absolute percentage error, averages the percentage errors over several periods, ignoring the sign.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:forecast-error"
    ]
  },
  {
    "id": "lead-conversion",
    "term": "lead conversion",
    "topic": "salesops",
    "match": [
      "lead conversion",
      "convert a lead",
      "converted lead",
      "converting a lead"
    ],
    "short": "Turning a qualified lead into an account and a contact, and also an opportunity unless the seller says not to.",
    "test": "Convert into the account that already exists instead of creating a second one.",
    "see": [
      "account-hierarchy"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:lead-conversion"
    ]
  },
  {
    "id": "validation-rule",
    "term": "validation rule",
    "topic": "salesops",
    "match": [
      "validation rule",
      "validation rules"
    ],
    "short": "A rule whose formula describes bad data. When the formula is true, the save stops and the user sees your message.",
    "ex": "A billing country that is not a valid two-letter code stops the save.",
    "test": "Test it in a sandbox first: a rule can also block an integration's nightly load.",
    "see": [
      "required-field"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:validation-rule"
    ]
  },
  {
    "id": "required-field",
    "term": "required field",
    "topic": "salesops",
    "match": [
      "required field",
      "required fields",
      "universally required"
    ],
    "short": "A field that must have a value. In Salesforce, a field required on every save also applies to imports and the API. One required only on the page layout does not.",
    "see": [
      "validation-rule"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:required-field"
    ]
  },
  {
    "id": "record-owner",
    "term": "record owner",
    "topic": "salesops",
    "match": [
      "record owner",
      "OwnerId",
      "account owner",
      "account owners"
    ],
    "short": "The user or queue responsible for a record. In Salesforce it is the OwnerId field.",
    "test": "Changing OwnerId through the API moves only that record, not its contacts or open deals.",
    "local": true,
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:record-owner"
    ]
  },
  {
    "id": "ramp-time",
    "term": "ramp time",
    "topic": "salesops",
    "match": [
      "ramp time",
      "ramping",
      "ramp-up"
    ],
    "short": "The months a new seller needs to reach full productivity. A 2026 survey of 158 companies found 6.2 months on average.",
    "test": "In a capacity plan, count a new seller as a fraction for the first year.",
    "local": true,
    "see": [
      "quota-attainment"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:ramp-time"
    ]
  },
  {
    "id": "quota-attainment",
    "term": "quota attainment",
    "topic": "salesops",
    "match": [
      "quota attainment",
      "attainment"
    ],
    "short": "What a seller closed divided by their quota.",
    "ex": "$900,000 closed against a $1,200,000 quota is 75%.",
    "test": "In a 2026 survey, 48% of account executives reached quota.",
    "local": true,
    "see": [
      "sales-quota"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:quota-attainment"
    ]
  },
  {
    "id": "territory",
    "term": "sales territory",
    "topic": "salesops",
    "match": [
      "sales territory",
      "sales territories",
      "territory",
      "territories"
    ],
    "short": "A set of accounts, defined by rules such as region, industry or size, plus the sellers who work them.",
    "test": "Judge balance with numbers: accounts and potential per seller, and last year's bookings per territory.",
    "local": true,
    "see": [
      "round-robin"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:territory"
    ]
  },
  {
    "id": "speed-to-lead",
    "term": "speed to lead",
    "topic": "salesops",
    "match": [
      "speed to lead",
      "speed-to-lead",
      "lead response time"
    ],
    "short": "The time from a new lead's arrival to the first contact by a seller. Leads go cold fast, so set a target in minutes for working hours.",
    "see": [
      "round-robin"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:speed-to-lead"
    ]
  },
  {
    "id": "soql",
    "term": "SOQL",
    "topic": "salesops",
    "match": [
      "SOQL"
    ],
    "short": "Salesforce's own query language. It has no JOIN: a query starts from one object and reaches related records through their relationships.",
    "full": "Salesforce Object Query Language",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "revops-2026-12-23:soql"
    ]
  },
  {
    "id": "gtm-motion",
    "term": "GTM motion",
    "topic": "salesops",
    "match": [
      "GTM motion",
      "GTM motions",
      "go-to-market motion",
      "go-to-market motions"
    ],
    "local": true,
    "short": "The repeatable way a company finds, reaches and wins one kind of customer: who to sell to, the buyer, the trigger, the channel and the message.",
    "full": "go-to-market motion",
    "test": "Design one in this order: the ideal customer profile, the buyer, the trigger or signal, the channel and message, a small test, and the number that decides whether to scale it.",
    "see": [
      "ideal-customer-profile",
      "intent-signal"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:gtm-motion"
    ]
  },
  {
    "id": "ideal-customer-profile",
    "term": "ideal customer profile",
    "topic": "salesops",
    "match": [
      "ideal customer profile",
      "ideal customer profiles",
      "ICP"
    ],
    "local": true,
    "short": "A description of the companies most likely to buy and do well with the product, drawn from your best current customers: size, industry, region, the tools they use and the problem they have.",
    "full": "ideal customer profile (ICP)",
    "vs": "A buyer persona describes a person inside the company. The ICP describes the company.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:ideal-customer-profile"
    ]
  },
  {
    "id": "data-credits",
    "term": "Data Credits and Actions (Clay)",
    "topic": "salesops",
    "match": [
      "Data Credits",
      "Data Credit"
    ],
    "local": true,
    "short": "Clay's two counts. Actions count the work Clay runs, one for each record enriched or exported. Data Credits pay for data or AI bought from providers through Clay.",
    "ex": "In the Work Email waterfall, you pay credits only for the provider that finds a match. Many other actions charge even when they find nothing.",
    "test": "With your own provider API key, the Data Credit cost goes away, but the Action is still used.",
    "see": [
      "enrichment-waterfall"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:data-credits"
    ]
  },
  {
    "id": "claygent",
    "term": "Claygent",
    "topic": "salesops",
    "match": [
      "Claygent",
      "Claygents"
    ],
    "local": true,
    "short": "Clay's AI agent. It takes inputs and instructions, researches public web pages, and writes a structured answer into a column, with its reasoning for each answer.",
    "test": "It doesn't always say which page an answer came from, so before the results go to the CRM, open the web pages yourself for a sample of rows and check its answers.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:claygent"
    ]
  },
  {
    "id": "operating-model",
    "term": "operating model",
    "topic": "salesops",
    "match": [
      "operating model",
      "operating models"
    ],
    "local": true,
    "short": "How a team is set up to do its work: the customer segments, who owns each step and handoff, how much one person can carry, the meeting rhythm, and the numbers that show it works.",
    "ex": "For onboarding: segments by size, a handoff from sales to onboarding at signature, 15 new customers per specialist a month, a weekly review, and time to go live.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:operating-model"
    ]
  },
  {
    "id": "gross-margin",
    "term": "margin and markup",
    "topic": "salesops",
    "match": [
      "margin on a deal",
      "gross margin",
      "deal margin"
    ],
    "local": true,
    "short": "Margin is profit divided by price. Markup is the same profit divided by cost, so it is always the larger number when there is a profit.",
    "ex": "A $100 deal that costs $60: margin 40%, markup 66.7%.",
    "test": "At 10% off, that deal's profit falls from $40 to $30, so it takes 40 / 30 = 1.33 times the deals to earn the same.",
    "see": [
      "unit-economics"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:gross-margin"
    ]
  },
  {
    "id": "dynamic-dashboard",
    "term": "dynamic dashboard",
    "topic": "salesops",
    "match": [
      "dynamic dashboard",
      "dynamic dashboards",
      "running user"
    ],
    "local": true,
    "short": "A Salesforce dashboard whose running user is whoever is logged in, so each viewer sees the data their own access allows. A normal dashboard shows everyone what its one running user can see.",
    "test": "Each part of a dashboard is fed by one source report, and a report's type sets the records and fields it can use.",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:dynamic-dashboard"
    ]
  },
  {
    "id": "sf-external-id",
    "term": "External ID (Salesforce)",
    "topic": "salesops",
    "match": [
      "External ID"
    ],
    "local": true,
    "short": "A Salesforce field marked as an External ID holds the record's ID in another system, such as the billing system, so loads and syncs can find the record by it.",
    "test": "Upsert on an External ID creates a record when none matches, updates it when one matches, and writes nothing when several match.",
    "vs": "In AWS, an external ID is something else: a value that guards access to a customer's account.",
    "see": [
      "upsert",
      "external-id"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "from": [
      "qbank-2026-12-23:sf-external-id"
    ]
  },
  {
    "id": "sales-cycle",
    "term": "Sales cycle",
    "topic": "salesops",
    "match": [
      "sales cycle",
      "sales cycles",
      "sales cycle length"
    ],
    "short": "The steps that turn a prospect into a customer, up to the close, and the time that a deal takes, measured in days.",
    "more": "The length of the sales cycle is the average number of days that a deal needs from the start to the close. Each tool starts the clock at its own point: HubSpot when the deal is created, Salesforce's training site when a seller qualifies the lead. Some reports count only won deals, others won and lost ones, so two numbers compare only under the same rule. In sales velocity (revenue per day) the length is the divisor, so a shorter cycle means more revenue per day if nothing else changes.",
    "ex": "Three deals closed after 20, 30 and 70 days, so the average sales cycle is 40 days (120 / 3). With 60 qualified deals of $5,000 and a 20% win rate, sales velocity is $1,500 a day (60 x $5,000 x 20% / 40). With a cycle of 30 days, the same deals would bring $2,000 a day.",
    "vs": "The sales pipeline is the list of open deals, and the sales cycle is the steps and the time that one deal needs to close.",
    "test": "Before you compare two numbers, find out when the clock starts and which deals are counted.",
    "see": [
      "sales-velocity",
      "sales-pipeline",
      "sales-stage",
      "win-rate"
    ],
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "missing-concepts-2026-12-24:sales-cycle"
    ],
    "imp": {
      "analyst": "more"
    }
  }
]);
