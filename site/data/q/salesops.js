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
    "imp": {
      "analyst": "less"
    },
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
    "e": "Each opportunity stage is mapped to a forecast category that signals how likely the deal is to close. The default mapping ships with the Stage field and an admin can change it. When a deal's stage changes, its forecast category changes to the one mapped to the new stage. Several stages often share one category, and an owner can override the category on a deal they own.",
    "w": [
      "The owner's role does not link a stage to a category. The stage's mapping does, though the owner can override the category on a deal they own.",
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
    "imp": {
      "analyst": "less"
    },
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
    "imp": {
      "analyst": "less"
    },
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
    "e": "Salesforce says adjustments apply to forecast amounts only and do not change the underlying opportunity data. That is one reason a report on opportunities can differ from the forecast page: adjustments live only in the forecast.",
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
    "imp": {
      "analyst": "less"
    },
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
    "e": "Attainment = closed / quota = $900,000 / $1,200,000 = 75%. The remaining quota is $300,000. Coverage = open pipeline / remaining quota = $1,050,000 / $300,000 = 3.5x. HubSpot defines coverage as open pipeline divided by the target for the period; partway through the period, divide by what is still left to close.",
    "w": [
      "This divides pipeline by the full quota, not the remaining $300,000.",
      "",
      "133% inverts the attainment ratio.",
      "87.5% is the open pipeline divided by the full quota ($1,050,000 / $1,200,000), not attainment, and 1.0x is not the pipeline divided by either quota figure."
    ],
    "s": "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage",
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
    "imp": {
      "analyst": "less"
    },
    "q": "How did Cisco define Annualized Recurring Revenue (ARR) in its fiscal 2022 earnings release?",
    "o": [
      "Total bookings in the last 12 months",
      "Revenue recognized in the quarter times four",
      "The annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a period",
      "Remaining performance obligations"
    ],
    "a": [
      2
    ],
    "e": "In fiscal 2022, Cisco defined ARR as the annualized revenue run-rate of active subscriptions, term licenses, and maintenance contracts at the end of a reporting period, net of rebates and certain adjustments. That release reported ARR, remaining performance obligations, and product orders as separate figures. Cisco's release for the first quarter of fiscal 2027 (November 12, 2026) no longer reports ARR.",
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
    "imp": {
      "analyst": "less"
    },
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
    "imp": {
      "analyst": "less"
    },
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
    "e": "The error is $2,000,000 - $1,700,000 = $300,000. Against the actual, that is $300,000 / $1,700,000 = 17.6%. Against the forecast it would be 15.0%. Forecasting texts define percentage error as 100 x (actual - forecast) / actual, so the actual is the usual base. State which base you use; teams differ.",
    "w": [
      "",
      "15.0% uses the forecast as the base. The question asks for actual as the base.",
      "85% is actual as a share of forecast, not the error.",
      "This drops the division."
    ],
    "s": "https://otexts.com/fpp3/toolbox.html#sec-accuracy",
    "from": [
      "analyst-prep:so-07"
    ]
  },
  {
    "id": "so-08",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "You are deduplicating facility accounts. Twelve locations of one operator all list the website evermore.example. What should the website domain do in your matching?",
    "o": [
      "Treat a shared domain as proof of a duplicate",
      "Use the domain to link locations to their parent, not to merge them; match locations on phone, address or a location-level URL",
      "Delete the website field because it is unreliable",
      "Merge all twelve into the oldest record"
    ],
    "a": [
      1
    ],
    "e": "In a chain, every location shares the parent company domain. Domain is a strong signal for parent mapping (which company) and a weak one for location matching (which building). Match locations on fields unique to a site, such as phone, street address or a location page URL. Salesforce's standard account matching rule counts Website only together with Phone or Billing Street.",
    "w": [
      "A shared domain would merge every location of the chain into one record.",
      "",
      "The domain is still useful for mapping locations to a parent.",
      "That destroys eleven real facilities."
    ],
    "s": "https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5",
    "from": [
      "sales-ops-takehome:so-08"
    ]
  },
  {
    "id": "so-09",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Two accounts in the same city: \"Redwood Nursing and Rehabilitation Center\" and \"Rosewood Nursing and Rehabilitation Center\". Name similarity is 0.96, above your 0.92 threshold. Phones and street addresses differ. What do you do?",
    "o": [
      "Merge them: the score is above the threshold",
      "Do not merge: a fuzzy name match should not override strong fields that disagree",
      "Lower the threshold to 0.90 to be safe",
      "Merge them and fix it later if someone complains"
    ],
    "a": [
      1
    ],
    "e": "Long shared suffixes make different names look similar. Add a veto: a fuzzy name match counts only when phone and address do not conflict. Then review every pair that matched only on the fuzzy rule before merging.",
    "w": [
      "A threshold is a starting point, not proof. Merges are hard to undo.",
      "",
      "A lower threshold makes false merges more likely, not less.",
      "Unmerging loses history and annoys two account owners."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2",
    "from": [
      "sales-ops-takehome:so-09"
    ]
  },
  {
    "id": "so-10",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A duplicate pair: record A is a Customer with opportunities and billing history, created in 2023. Record B is a Prospect created in 2026 and has a phone number that A lacks. Which record should survive the merge?",
    "o": [
      "B, because it is newer",
      "A, with the phone number copied over from B",
      "B, with the opportunities copied over from A",
      "Keep both and add a note"
    ],
    "a": [
      1
    ],
    "e": "Pick the survivor (master record) by a written rule, such as best status first, then an active owner, then oldest. Then fill blank fields on the survivor from the record being merged. In a Salesforce merge, related records move to the main (master) record, and in Apex its values win, even blank ones. In code, copy the phone onto the main record before merging; on the merge screen, pick the value to keep.",
    "w": [
      "Newer is not better; the customer history lives on A.",
      "",
      "This works but moves more data and risks breaking links to A.",
      "Leaving duplicates is what causes double counting."
    ],
    "s": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html",
    "from": [
      "sales-ops-takehome:so-10"
    ]
  },
  {
    "id": "so-11",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "How many records can one Salesforce merge operation combine?",
    "o": [
      "2",
      "Up to 3",
      "Up to 10",
      "Any number"
    ],
    "a": [
      1
    ],
    "e": "A Salesforce merge takes one master record and up to two more, so up to 3 records. Larger clusters take more than one merge, which is why you group duplicates into clusters first.",
    "w": [
      "Two is the common case, but three is allowed.",
      "",
      "Ten is not allowed in one merge.",
      "There is a limit."
    ],
    "s": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html",
    "from": [
      "sales-ops-takehome:so-11"
    ]
  },
  {
    "id": "so-12",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "In Salesforce, what does converting a qualified Lead create?",
    "o": [
      "Only a Contact",
      "An Account and a Contact, and optionally an Opportunity",
      "An Opportunity only",
      "A Campaign member"
    ],
    "a": [
      1
    ],
    "e": "Lead conversion turns a Lead into an Account (the company) and a Contact (the person), and can create an Opportunity (the deal). It can also attach to an existing Account instead of creating a duplicate one.",
    "w": [
      "The company becomes an Account too.",
      "",
      "The Account and Contact are always created or matched.",
      "Campaign membership is separate."
    ],
    "s": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html",
    "from": [
      "sales-ops-takehome:so-12"
    ]
  },
  {
    "id": "so-13",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A new location of an operator comes in. Rep A already owns the operator's other 5 locations. Round robin says it is Rep B's turn. What should the routing do?",
    "o": [
      "Give it to Rep B: round robin keeps things fair",
      "Give it to Rep A: account and parent matching runs before round robin",
      "Leave it unassigned until a manager decides",
      "Split it between both reps"
    ],
    "a": [
      1
    ],
    "e": "A common routing order: existing owner, then parent or account match, then named accounts, then territory, then round robin among eligible reps, then a fallback queue. Round robin is only for what the earlier rules do not decide. One owner per customer company avoids two reps calling the same buyer.",
    "w": [
      "Fairness is handled by balancing new, unrelated accounts, not by splitting a customer.",
      "",
      "The rules already decide this case; escalation is for real gaps.",
      "Records have one owner."
    ],
    "s": "https://www.leandata.com/blog/lead-routing-software-guide/",
    "from": [
      "sales-ops-takehome:so-13"
    ]
  },
  {
    "id": "so-14",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "A new rep is ramping and should get about half the new accounts a full rep gets. Which routing method fits?",
    "o": [
      "Plain round robin",
      "Weighted round robin, or caps based on capacity",
      "Alphabetical by account name",
      "First come, first served"
    ],
    "a": [
      1
    ],
    "e": "Weighted routing gives each rep a share in line with capacity, such as 0.5 for a ramping rep. A hard cap on accounts per rep does the same job. When nobody has room, send the overflow to a queue for a manager instead of overloading someone.",
    "w": [
      "Plain round robin gives everyone the same share.",
      "",
      "Alphabetical order ignores capacity and fairness.",
      "That rewards whoever is online, not capacity."
    ],
    "s": "https://www.revenuehero.io/blog/weighted-lead-routing-explained",
    "from": [
      "sales-ops-takehome:so-14"
    ]
  },
  {
    "id": "so-15",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "You are about to change the owner on 5,000 accounts with a script. What should happen first?",
    "o": [
      "Run it in production on a Friday evening when nobody is working",
      "Produce a change file with old and new values, check counts and a sample, run it in a sandbox, and keep the old values for rollback",
      "Ask an AI tool to confirm the script is correct",
      "Email all reps that ownership may change"
    ],
    "a": [
      1
    ],
    "e": "Treat a bulk update like a release: a reviewable change file, row counts that reconcile, a hand-checked sample, a test in a sandbox (a copy of the org for testing), and a saved copy of the old values so you can roll back. Checks that fail loudly stop a bad run. Use a Partial Copy or Full sandbox, because Developer sandboxes copy only the setup, not the records. Also, changing OwnerId through the API changes only that record: it does not move the account's contacts or opportunities the way a transfer on the Salesforce screen does.",
    "w": [
      "Nobody would notice a problem until Monday.",
      "",
      "AI can help write checks, but you still run and verify them.",
      "Communication matters, but it does not make the data change safe."
    ],
    "s": "https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5",
    "from": [
      "sales-ops-takehome:so-15"
    ]
  },
  {
    "id": "so-16",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "What does an upsert on an External ID field do when loading records into Salesforce?",
    "o": [
      "Always inserts new records",
      "Updates the record whose External ID matches, and inserts a new one when none matches",
      "Deletes records that are not in the file",
      "Merges duplicate records"
    ],
    "a": [
      1
    ],
    "e": "Upsert = update or insert. An External ID is a field holding the key from another system. Matching on it lets a rerun of the same file update records instead of creating duplicates.",
    "w": [
      "That is insert.",
      "",
      "Upsert never deletes.",
      "Merging is a separate operation."
    ],
    "s": "https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/walkthrough_upsert.htm",
    "from": [
      "sales-ops-takehome:so-16"
    ]
  },
  {
    "id": "so-17",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A segment has 12 won, 11 lost and 6 open opportunities. What is its win rate?",
    "o": [
      "41.4% (12 of 29)",
      "52.2% (12 of 23)",
      "12",
      "109% (12 of 11)"
    ],
    "a": [
      1
    ],
    "e": "Win rate = won / (won + lost), the formula on the linked HubSpot page. Open deals have no outcome yet, so leave them out: 12 / 23 = 52.2%. Some pages, such as Salesforce's, divide by all opportunities, which here gives 12 / 29 = 41.4%, so say which base you use. Always show the count beside the rate, because 5 of 6 and 50 of 60 are not equally reliable.",
    "w": [
      "That counts open deals as losses.",
      "",
      "That is a count, not a rate.",
      "That divides won by lost."
    ],
    "s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "sales-ops-takehome:so-17"
    ]
  },
  {
    "id": "so-18",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A staffing marketplace bills for each shift worked. Fill rate = shifts filled / shifts posted. Where should next quarter's new-logo effort go?",
    "x": "Segment | Win rate | Fill rate | Won customers who churned\nA | 52% (12 of 23) | 88% | 0 of 12\nB | 83% (5 of 6) | 44% | 3 of 5",
    "o": [
      "B: it has the best win rate",
      "A, and flag B to whoever owns worker supply before selling more there",
      "Split effort evenly",
      "Neither: the data is too small to use"
    ],
    "a": [
      1
    ],
    "e": "In this data, low fill and churn go together: B wins easily but fills fewer than half its shifts, and 3 of 5 customers left. A wins often, fills well and keeps customers. B's sample is small, so say so, but the pattern is consistent across three measures.",
    "w": [
      "A high win rate with low fill and high churn wastes the sale.",
      "",
      "That ignores clear differences.",
      "Small samples call for a caveat, not for doing nothing."
    ],
    "s": "https://stripe.com/resources/more/essential-saas-metrics",
    "from": [
      "sales-ops-takehome:so-18"
    ]
  },
  {
    "id": "so-19",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Some activity rows were logged against duplicate account ids. You count distinct accounts with activity and get 59. After merging duplicates, how should the count be computed?",
    "o": [
      "Keep 59: each id is a row in the CRM",
      "Map each id to its surviving record, then count distinct survivors",
      "Drop the rows that point to duplicates",
      "Divide 59 by 2"
    ],
    "a": [
      1
    ],
    "e": "Join each row to a survivor map (merged id to survivor id) and count distinct survivors. Dropping rows loses real activity, and keeping raw ids double counts facilities. In Salesforce, each merged-away record keeps the ID of the record that was kept in MasterRecordId. If that record was itself merged away later, follow its MasterRecordId too, until you reach a record that still exists.",
    "w": [
      "Duplicates inflate the count.",
      "",
      "Those activities really happened; dropping them understates volume.",
      "There is no fixed ratio."
    ],
    "s": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html",
    "from": [
      "sales-ops-takehome:so-19"
    ]
  },
  {
    "id": "so-20",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A sales leader asks for \"Salesforce accounts with no owner\". What should you look for?",
    "o": [
      "Accounts where OwnerId is blank",
      "Accounts owned by an inactive user or a placeholder or integration user, since every account has an owner",
      "Accounts with no contacts",
      "Accounts with no opportunities"
    ],
    "a": [
      1
    ],
    "e": "In Salesforce every account record has an owner (OwnerId). \"Unowned\" usually means owned by someone who left, or by a placeholder or integration user. Ask which one the leader means, then filter on the owner's IsActive flag or the placeholder user.",
    "w": [
      "Salesforce sets OwnerId to the current user when a record is inserted, so it is never blank.",
      "",
      "Contacts are unrelated to ownership.",
      "Opportunities are unrelated to account ownership."
    ],
    "s": "https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html",
    "from": [
      "sales-ops-takehome:so-20"
    ]
  },
  {
    "id": "so-21",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "Which SOQL query counts accounts per owner?",
    "o": [
      "SELECT OwnerId, COUNT(Id) FROM Account GROUP BY OwnerId",
      "SELECT * FROM Account GROUP BY OwnerId",
      "SELECT OwnerId, COUNT(*) FROM Account JOIN User ON OwnerId",
      "COUNT Account BY OwnerId"
    ],
    "a": [
      0
    ],
    "e": "SOQL (Salesforce Object Query Language) looks like SQL but has no SELECT * and no JOIN keyword. You name fields, and aggregate with GROUP BY. Related fields are reached with dot notation, such as Owner.Name.",
    "w": [
      "",
      "SOQL has no SELECT *.",
      "SOQL has no JOIN; use relationship fields such as Owner.Name.",
      "That is not SOQL syntax."
    ],
    "s": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-groupby.html",
    "from": [
      "sales-ops-takehome:so-21"
    ]
  },
  {
    "id": "so-22",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A nightly job upserts facility Accounts on the External ID field Facility_Id__c. For one facility the call returns HTTP 300 with a list of records. What happened, and what should the job do?",
    "o": [
      "The record was updated; log it and continue",
      "More than one Account has that Facility_Id__c value, so nothing was written; send it to review, merge the duplicates, and mark the field Unique",
      "The value was new, so Salesforce created a record; nothing to do",
      "Retry with allowSave=true so Salesforce picks one of the matches"
    ],
    "a": [
      1
    ],
    "e": "An upsert by External ID creates a record when no record has the value, updates it when exactly one does, and returns HTTP 300 listing the matches when more than one does. In that case nothing is created or updated, and no Salesforce API picks one of the matches for you. Marking the field External ID and Unique stops two records from sharing a value.",
    "w": [
      "An update returns 200, not 300.",
      "",
      "A create returns 201.",
      "allowSave belongs to the duplicate rule header and does not choose among External ID matches. Picking a match automatically is what the 300 is there to stop."
    ],
    "s": "https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html",
    "from": [
      "sales-ops-takehome:so-22"
    ]
  },
  {
    "id": "so-23",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Your script creates Accounts through the REST API. One create fails because it trips a duplicate rule set to alert, and the error lists the ID of an existing Account. A teammate suggests sending Sforce-Duplicate-Rule-Header with allowSave=true on every call. What do you do instead?",
    "o": [
      "Agree; the alert is only a warning",
      "Look up the existing record by the returned ID, update or merge into it if it is the same facility, and log the case for review",
      "Delete the existing Account and retry the create",
      "Turn off the duplicate rule for the integration user"
    ],
    "a": [
      1
    ],
    "e": "The duplicate rule header has three options, allowSave, includeRecordDetails and runAsCurrentUser, and all default to false. So with no header, a save that trips an alert rule is refused and the error returns the matching record's ID. That ID is what you need to update or merge into the existing record instead of creating a duplicate. Sending allowSave=true on every call would push duplicates in on purpose.",
    "w": [
      "allowSave=true on every call saves the duplicate anyway, which defeats the rule.",
      "",
      "Deleting the existing record loses its history, owner and related records.",
      "Switching off the rule hides the problem for every future load too."
    ],
    "s": "https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html",
    "from": [
      "sales-ops-takehome:so-23"
    ]
  },
  {
    "id": "so-24",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "You load a CSV of nursing home certification numbers (CCNs), such as 015009 and 09E020, with default settings in a spreadsheet tool or pandas, then join it to the CRM on CCN. Many rows fail to match. What is the most likely cause and fix?",
    "o": [
      "The CRM is out of date; refresh it",
      "The CCNs were read as numbers, so 015009 became 15009 (and 09E020 can even be read as 9 times 10 to the 20th); read every ID column as text, for example with dtype=str",
      "The join needs fuzzy matching on CCN",
      "CCNs change when a facility is sold, so match on name instead"
    ],
    "a": [
      1
    ],
    "e": "CMS defines the CCN as a 6-character text field. It can start with a zero and can contain a letter, and CMS warns that Excel removes leading zeros when it opens CSV files. Read every ID, ZIP code and phone as text so 015009 stays 015009.",
    "w": [
      "The CRM is not the problem: the IDs changed when the file was read.",
      "",
      "Fuzzy matching on an ID hides the real bug and invites false matches.",
      "When a facility changes owner, its Medicare provider agreement normally passes to the new owner, so the CCN usually stays the same. That makes it a better key than the name."
    ],
    "s": "https://data.cms.gov/provider-data/sites/default/files/data_dictionaries/nursing_home/NH_Data_Dictionary.pdf",
    "from": [
      "sales-ops-takehome:so-24"
    ]
  },
  {
    "id": "so-25",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "You wrote keyword rules that pull the competitor's name out of sales notes, using 10 labeled notes as your guide. The rules get all 10 right. A manager asks how accurate the rules are. What do you report?",
    "o": [
      "100%, because the rules got every labeled note right",
      "The score on labeled notes you did not look at while writing the rules, with the count, for example 19 of 20, and a note that small samples leave a wide range",
      "The share of notes where the rules returned any answer",
      "How confident the AI model said it was"
    ],
    "a": [
      1
    ],
    "e": "Rules or prompts tuned on a set of examples look good on those same examples. A fair estimate comes from examples held back while building, for the same reason a model is judged on data it never trained on. With small samples, give the count and say the range is wide: for 19 of 20, a 95% range (Wilson interval) runs from about 76% to 99%.",
    "w": [
      "Scoring on the notes you tuned on overstates accuracy.",
      "",
      "Coverage is not accuracy: a rule can return an answer and still be wrong.",
      "A model's own confidence is not a measured accuracy."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
    "from": [
      "sales-ops-takehome:so-25"
    ]
  },
  {
    "id": "so-26",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "Follow one group of deals through the funnel. What share of the deals that entered Discovery were won?",
    "x": "Step | Deals\nEntered Discovery | 200\nReached Proposal | 80\nWon | 30",
    "o": [
      "15%",
      "37.5%",
      "40%",
      "77.5%"
    ],
    "a": [
      0
    ],
    "e": "Count on the same group of deals: 30 of the 200 that entered Discovery were won, so 15%. It also equals the two step rates multiplied: 40% x 37.5%.",
    "w": [
      "",
      "37.5% is only the last step, from Proposal to won.",
      "40% is only the first step, from Discovery to Proposal.",
      "Adding two step rates gives no rate at all."
    ],
    "s": "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage",
    "from": [
      "revops-2026-12-23:so-26"
    ]
  },
  {
    "id": "so-27",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A team won 4 deals of $50,000 each and lost 1 deal of $1,000,000. What is the win rate by value?",
    "o": [
      "80%",
      "20%",
      "16.7%",
      "4%"
    ],
    "a": [
      2
    ],
    "e": "By value: won dollars divided by won plus lost dollars, $200,000 / $1,200,000 = 16.7%. By count it is 4 / 5 = 80%. Show both, because they tell different stories.",
    "w": [
      "80% is the win rate by count, not by value.",
      "20% divides the 1 loss by the 5 deals, which is the loss rate by count.",
      "",
      "4% counts only one of the four wins: $50,000 / $1,200,000."
    ],
    "s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "revops-2026-12-23:so-27"
    ]
  },
  {
    "id": "so-28",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "There are 150 qualified deals, the average deal is $1,000, the win rate is 25% and the sales cycle is 30 days. What is the sales velocity?",
    "o": [
      "$1,250 a day",
      "$5,000 a day",
      "$37,500 a day",
      "$42 a day"
    ],
    "a": [
      0
    ],
    "e": "Sales velocity = deals x average deal x win rate / cycle days = 150 x $1,000 x 0.25 / 30 = $1,250 a day.",
    "w": [
      "",
      "$5,000 leaves out the win rate.",
      "$37,500 is the expected won value, before dividing by the 30 days.",
      "$42 divides by the 30 days twice."
    ],
    "s": "https://www.salesforce.com/blog/sales/sales-velocity/",
    "from": [
      "revops-2026-12-23:so-28"
    ]
  },
  {
    "id": "so-29",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "What is the weighted pipeline of these three open deals?",
    "x": "Deal | Amount | Probability\nA | $100,000 | 75%\nB | $50,000 | 90%\nC | $200,000 | 10%",
    "o": [
      "$350,000",
      "$140,000",
      "$175,000",
      "$46,667"
    ],
    "a": [
      1
    ],
    "e": "Multiply each amount by its probability and add: $75,000 + $45,000 + $20,000 = $140,000. The unweighted total is $350,000.",
    "w": [
      "$350,000 is the unweighted total.",
      "",
      "$175,000 applies a flat 50% to every deal instead of each deal's own probability.",
      "$46,667 averages the three weighted amounts instead of adding them."
    ],
    "s": "https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool",
    "from": [
      "revops-2026-12-23:so-29"
    ]
  },
  {
    "id": "so-30",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "Next year's target is $9.6 million. The quota is $960,000, and sellers reach 80% of quota on average. How many fully ramped sellers does the plan need?",
    "o": [
      "10",
      "12.5, so about 13",
      "8",
      "12"
    ],
    "a": [
      1
    ],
    "e": "Sellers needed = target / (quota x attainment) = 9.6M / (960K x 0.8) = 12.5. Add more for people who leave and for new hires who are still ramping.",
    "w": [
      "10 assumes every seller reaches 100% of quota.",
      "",
      "8 multiplies by the attainment instead of dividing by it.",
      "12 rounds 12.5 down. 12 sellers at $768,000 each bring about $9.2 million, short of the $9.6 million target."
    ],
    "s": "https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics",
    "from": [
      "revops-2026-12-23:so-30"
    ]
  },
  {
    "id": "so-31",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "In past quarters, 85% of Commit and 40% of Best Case closed. What forecast do those rates give?",
    "x": "Forecast category | Amount\nClosed | $400,000\nCommit | $300,000\nBest Case | $200,000",
    "o": [
      "$900,000",
      "$735,000",
      "$655,000",
      "$335,000"
    ],
    "a": [
      1
    ],
    "e": "Closed counts in full, and each open category is weighted by its own past close rate: $400,000 + $300,000 x 0.85 + $200,000 x 0.40 = $735,000.",
    "w": [
      "$900,000 counts Commit and Best Case in full.",
      "",
      "$655,000 leaves out the Best Case deals.",
      "$335,000 weights the open deals but leaves out the $400,000 already closed."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce",
    "from": [
      "revops-2026-12-23:so-31"
    ]
  },
  {
    "id": "so-32",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A load file has the same new facility on two rows, and both rows are saved together in one batch. An active Salesforce duplicate rule blocks duplicates. What happens when you load it?",
    "o": [
      "Both rows are created",
      "The second row is blocked",
      "Both rows are blocked",
      "Salesforce merges the two rows"
    ],
    "a": [
      0
    ],
    "e": "When a duplicate rule blocks or alerts, records saved at the same time are compared only with records already in Salesforce, not with each other, so both are created. Dedupe the file before you load it.",
    "w": [
      "",
      "The rule would block the second row only if the first were already saved before it.",
      "Neither row matches a record that is already saved.",
      "Duplicate rules never merge. They block, alert or report."
    ],
    "s": "https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5",
    "from": [
      "revops-2026-12-23:so-32"
    ]
  },
  {
    "id": "so-33",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A script merges two Salesforce accounts with the Apex merge statement. The main record has an empty phone field, and the other record has the right phone. What does the merged account show?",
    "o": [
      "The phone from the other record",
      "An empty phone, unless you copy it to the main record first",
      "Both phone numbers",
      "Salesforce asks each owner"
    ],
    "a": [
      1
    ],
    "e": "In an Apex merge, field values on the main record win, even blank ones. Copy the value onto the main record before you merge.",
    "w": [
      "Blank values on the main record are not filled in from the others.",
      "",
      "A field holds one value. The merge does not keep both.",
      "No owner is asked. The script names the main record."
    ],
    "s": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html",
    "from": [
      "revops-2026-12-23:so-33"
    ]
  },
  {
    "id": "so-34",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A field is marked required on the page layout only. A nightly integration inserts records without it. What happens?",
    "o": [
      "The inserts fail",
      "The records are saved with the field empty",
      "Salesforce fills in a default value",
      "The records go to a queue"
    ],
    "a": [
      1
    ],
    "e": "Required on the page layout works only on the screen. To require a value on every save, including the API and imports, make the field universally required.",
    "w": [
      "Only a rule that runs on every save, such as a universally required field or a validation rule on the field, would make them fail.",
      "",
      "No default is filled in unless the field has one set.",
      "Queues hold records for owners. They have nothing to do with required fields."
    ],
    "s": "https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5",
    "from": [
      "revops-2026-12-23:so-34"
    ]
  },
  {
    "id": "so-35",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "q": "A script changes OwnerId on 5,000 accounts through the API. What happens to the accounts' contacts and open opportunities?",
    "o": [
      "They move to the new owners",
      "They stay with the old owners",
      "They are deleted",
      "They go to a queue"
    ],
    "a": [
      1
    ],
    "e": "An OwnerId change through the API changes only that record. The script must also change the related records, if the plan says they should move.",
    "w": [
      "Related records move only when the change is made in the Salesforce screen, or when the script moves them.",
      "",
      "Changing an owner never deletes records.",
      "Nothing goes to a queue unless a rule or the script sends it there."
    ],
    "s": "https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html",
    "from": [
      "revops-2026-12-23:so-35"
    ]
  },
  {
    "id": "so-36",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "A campaign sent 1,000 emails. 200 bounced and 40 people replied. What is the reply rate on delivered email?",
    "o": [
      "4%",
      "5%",
      "20%",
      "25%"
    ],
    "a": [
      1
    ],
    "e": "Delivered = 1,000 - 200 = 800, so 40 / 800 = 5%. HubSpot's email report, for example, counts replies out of the people who received the email. Counted on emails sent it would be 4%, so say which base you use.",
    "w": [
      "4% divides by emails sent, not delivered.",
      "",
      "20% is the bounce rate.",
      "25% divides the bounces by the delivered emails."
    ],
    "s": "https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance",
    "from": [
      "revops-2026-12-23:so-36"
    ]
  },
  {
    "id": "so-37",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    },
    "q": "You want to know whether a new prompt sorts sales notes better than the old one. Which test is fair?",
    "o": [
      "Run the new prompt on the notes you used to write it",
      "Split new notes at random between the two prompts and compare one measure chosen in advance",
      "Run the new prompt this month and compare with last month's results",
      "Ask the sellers which prompt they like"
    ],
    "a": [
      1
    ],
    "e": "Kin's posting asks for A/B tests of prompts with clean test and control environments. A fair test also splits new cases at random, keeps the old version as the control, decides the measure before looking, and uses cases the prompt was not written on.",
    "w": [
      "Notes used to write the prompt make it look better than it is.",
      "",
      "Months differ in many ways, so a change could be the season, not the prompt.",
      "A preference is not a measure of correct sorting."
    ],
    "s": "https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc",
    "from": [
      "revops-2026-12-23:so-37"
    ]
  },
  {
    "id": "so-38",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "10 government bids were decided. 4 were won, worth $20M, $5M, $5M and $2M. The 6 losses were worth $40M in total. What are the win rates by count and by value?",
    "o": [
      "40% by count, 44.4% by value",
      "40% by count, 80% by value",
      "44.4% by count, 40% by value",
      "67% by count, 44.4% by value"
    ],
    "a": [
      0
    ],
    "e": "By count: 4 / 10 = 40%. By value: $32M / ($32M + $40M) = 44.4%. Here the value rate is higher, because one win is large.",
    "w": [
      "",
      "80% divides the won value by the lost value.",
      "The two rates are swapped.",
      "67% divides the wins by the losses."
    ],
    "s": "https://blog.hubspot.com/sales/how-to-measure-your-sales-process",
    "from": [
      "revops-2026-12-23:so-38"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "so-39",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "The company won an IDIQ contract with a $500 million ceiling. Why might it bring little money this year?",
    "o": [
      "The ceiling is a limit. The money comes only as the government places orders under it",
      "The government pays IDIQ contracts only at the end",
      "The ceiling is split evenly over 20 years",
      "IDIQ awards are not real awards until a protest ends"
    ],
    "a": [
      0
    ],
    "e": "An indefinite-delivery, indefinite-quantity contract sets limits, and the government then places task or delivery orders under it. Ask whether the company counts the ceiling or the expected orders.",
    "w": [
      "",
      "Payment follows the orders, not the end of the contract.",
      "Nothing splits the ceiling evenly. Orders come when the government needs them.",
      "A protest can delay an award, but that is not why the money is small."
    ],
    "s": "https://www.acquisition.gov/far/16.504",
    "from": [
      "revops-2026-12-23:so-39"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "so-40",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What is the difference between a Red team and a gate review?",
    "o": [
      "A Red team improves the proposal by reading it like an evaluator. A gate review decides whether to keep pursuing the contract",
      "They are two names for the same meeting",
      "A Red team decides the price. A gate review checks the writing",
      "A gate review comes after the award"
    ],
    "a": [
      0
    ],
    "e": "In Shipley's method, decision gates decide whether a pursuit goes on to its next phase, while color team reviews such as Red strengthen the proposal between the gates and are often more tactical than strategic.",
    "w": [
      "",
      "They have different jobs: one improves the bid, the other decides whether to go on.",
      "Green reviews the price. A gate makes a decision and does not check the writing.",
      "A gate decides whether to move a pursuit to its next phase, so it comes during the pursuit, not after the award."
    ],
    "s": "https://www.shipleywins.com/blogs/color-team-reviews",
    "from": [
      "revops-2026-12-23:so-40"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "so-41",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Where do you find contract opportunities that federal agencies have posted?",
    "o": [
      "SAM.gov",
      "FPDS award data",
      "The company's CRM",
      "USAspending.gov"
    ],
    "a": [
      0
    ],
    "e": "Agencies post contract opportunities on SAM.gov. FPDS records awards and changes to them; FPDS.gov now sends you to SAM.gov, where that award data lives. USAspending.gov shows spending, including contracts and grants.",
    "w": [
      "",
      "FPDS holds the record of awards already made, not open opportunities. Its data is now in SAM.gov, and FPDS.gov sends you there.",
      "The CRM holds the company's own pursuits, which often start from SAM.gov.",
      "USAspending.gov shows money already awarded and spent."
    ],
    "s": "https://sam.gov/content/opportunities",
    "from": [
      "revops-2026-12-23:so-41"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "so-42",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "Google's sender guidelines for Gmail ask senders to keep the spam rate below what?",
    "o": [
      "0.3%",
      "3%",
      "10%",
      "There is no limit"
    ],
    "a": [
      0
    ],
    "e": "Google asks senders to stay below 0.3%, and advises below 0.1%. Bulk senders also need SPF, DKIM and DMARC, and one-click unsubscribe.",
    "w": [
      "",
      "3% is ten times the limit.",
      "10% is more than 30 times the limit.",
      "Google publishes a limit for every sender."
    ],
    "s": "https://support.google.com/mail/answer/81126",
    "from": [
      "revops-2026-12-23:so-42"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    }
  },
  {
    "id": "so-43",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "Which round is least likely in a GTM engineer interview, going by loops that startups print?",
    "o": [
      "A take-home or timed build",
      "A talk with a founder",
      "A mock discovery call with a pretend buyer",
      "A multi-day work trial"
    ],
    "a": [
      2
    ],
    "e": "In 8 printed GTM engineer loops, 7 have a take-home, a timed task or a work trial, 6 include a founder or CEO, and none has a mock discovery call or a product demo. That counts printed steps only: one Glassdoor review from February 2026 says Clay's own GTM engineer loop had a mock discovery call, so prepare one if the job faces customers.",
    "w": [
      "4 of 8 printed loops have a take-home or a timed task, and 3 more have a work trial.",
      "6 of 8 include a founder or CEO, and a seventh a VP.",
      "",
      "3 of 8 have a work trial of one to five days."
    ],
    "s": "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md",
    "from": [
      "revops-2026-12-23:so-43"
    ]
  },
  {
    "id": "so-44",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "more"
    },
    "q": "A Clay waterfall looks for a work email with three providers in turn. For each row, which provider do you pay credits to?",
    "o": [
      "All three, for every row",
      "Only the provider that finds a match for that row",
      "Only the first provider, for every row",
      "None: a waterfall is free"
    ],
    "a": [
      1
    ],
    "e": "A waterfall asks the providers in a set order and stops at the first valid result, and you pay credits only for the provider that finds a match. A validation step costs credits too, and Clay counts Actions for its own work on top.",
    "w": [
      "The waterfall stops at the first valid result, so later providers are not asked for that row.",
      "",
      "The first provider is paid only for the rows it matches. Rows it misses go on to the next provider.",
      "The provider that finds a match is paid, and a validation step costs credits too."
    ],
    "s": "https://university.clay.com/docs/work-email-waterfall",
    "from": [
      "qbank-2026-12-23:so-44"
    ]
  },
  {
    "id": "so-45",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "more"
    },
    "q": "In Clay, what changes when you connect your own API key for a data provider?",
    "o": [
      "That provider stops using Data Credits, but each run still uses an Action",
      "Both Actions and Data Credits go away",
      "Nothing: Clay charges the same as before",
      "The rows filled by that provider no longer count toward the table's row limit"
    ],
    "a": [
      0
    ],
    "e": "Clay counts two things: Actions, for the work it runs, such as each record enriched or exported, and Data Credits, for data or AI bought from providers through Clay. With your own key you pay the provider yourself, so the Data Credit cost goes away, but the Action is still used.",
    "w": [
      "",
      "The Action is Clay's own work, so it is still counted.",
      "The Data Credit cost goes away, because you pay the provider directly.",
      "The limit of 50,000 rows per table applies on every plan, whoever pays the provider."
    ],
    "s": "https://university.clay.com/docs/credits",
    "from": [
      "qbank-2026-12-23:so-45"
    ]
  },
  {
    "id": "so-46",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "A deal is priced at $100 and costs $60 to deliver. What are its margin and its markup?",
    "o": [
      "Margin 40%, markup 66.7%",
      "Margin 66.7%, markup 40%",
      "Both are 40%",
      "Margin 60%, markup 40%"
    ],
    "a": [
      0
    ],
    "e": "Margin is profit divided by price: 40 / 100 = 40%. Markup is profit divided by cost: 40 / 60 = 66.7%. When there is a profit, the markup is always the larger number, because the cost is smaller than the price.",
    "w": [
      "",
      "These are swapped: margin divides by the price, markup by the cost.",
      "Only the margin is 40%. The same $40 divided by the $60 cost is 66.7%.",
      "60% is the cost as a share of the price, not the margin."
    ],
    "s": "https://extension.psu.edu/whats-the-difference-between-markup-and-profit",
    "from": [
      "qbank-2026-12-23:so-46"
    ]
  },
  {
    "id": "so-47",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "The same $100 deal, which costs $60, gets 10% off. How many more deals does it take to earn the same total profit?",
    "o": [
      "10% more",
      "25% more",
      "33.3% more",
      "66.7% more"
    ],
    "a": [
      2
    ],
    "e": "Profit per deal falls from $40 to $30. To earn the same total, the number of deals must grow by 40 / 30 = 1.333 times, which is 33.3% more. A discount of 10% of the price takes 25% of the profit per deal.",
    "w": [
      "The discount is 10% of the price, but it takes $10 of a $40 profit.",
      "25% is how much the profit per deal falls. Making it up takes 40 / 30 times the deals, which is more than 25% more.",
      "",
      "66.7% is the markup of the original deal, not the extra deals needed."
    ],
    "s": "https://extension.psu.edu/whats-the-difference-between-markup-and-profit",
    "from": [
      "qbank-2026-12-23:so-47"
    ]
  },
  {
    "id": "so-48",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "A Salesforce trigger runs one SOQL query for each record. It works when one record is saved, but fails on a load of 1,000. Why?",
    "o": [
      "Triggers get the records in batches of 200, and 200 queries pass the 100 that synchronous Apex allows in a transaction",
      "SOQL can't read more than 1,000 rows",
      "Triggers don't run during data loads",
      "Loads of more than 500 records must run in a sandbox"
    ],
    "a": [
      0
    ],
    "e": "Salesforce runs triggers on batches of 200 records and caps each transaction, for example at 100 SOQL queries in synchronous Apex and 150 DML calls. Code that queries once per record runs out of queries. Query once for the whole batch, collect the changes in a list, and save them in one call.",
    "w": [
      "",
      "The problem is the number of queries, one per record, not the rows each one returns.",
      "Triggers do run when records are loaded, 200 records at a time.",
      "A sandbox is a copy of the org for testing. It doesn't change the limits."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/apex_triggers/apex_triggers_bulk",
    "from": [
      "qbank-2026-12-23:so-48"
    ]
  },
  {
    "id": "so-49",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "One Salesforce dashboard must show each sales manager only their own team's deals. What fits?",
    "o": [
      "A dynamic dashboard, whose running user is whoever is logged in",
      "A dashboard whose running user is an admin who sees everything",
      "A dashboard with no running user",
      "A copy of the dashboard in a new org for each team"
    ],
    "a": [
      0
    ],
    "e": "Each dashboard has a running user, whose access decides what every viewer sees. A dynamic dashboard uses the logged-in user instead, so each manager sees what their own access allows. Each part of a dashboard is fed by one source report.",
    "w": [
      "",
      "Then every viewer sees everything the admin can see.",
      "Every dashboard has a running user, and it decides what the viewers see.",
      "A new org is a separate Salesforce, far too much for one view."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_overview",
    "from": [
      "qbank-2026-12-23:so-49"
    ]
  },
  {
    "id": "so-50",
    "t": "salesops",
    "topics": [
      "salesops"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    },
    "q": "An interviewer asks what you see as the company's biggest challenges. Where in a US public company's annual report, the 10-K, are its most significant risks listed?",
    "o": [
      "Item 1A, Risk Factors",
      "Item 7, Management's Discussion and Analysis",
      "The auditor's report",
      "The cover page"
    ],
    "a": [
      0
    ],
    "e": "Item 1A lists the most significant risks that apply to the company or its securities, generally in order of importance. Item 7 gives management's view of the past year's results. Every 10-K is public on the SEC's EDGAR website, and most companies post theirs too.",
    "w": [
      "",
      "Item 7 tells the past year's results in management's words. The risks are in Item 1A.",
      "The auditor reports on the financial statements, not on the company's main risks.",
      "The cover page names the company and the filing."
    ],
    "s": "https://www.sec.gov/answers/reada10k.htm",
    "from": [
      "qbank-2026-12-23:so-50"
    ]
  }
]);
