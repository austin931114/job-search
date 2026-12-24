// Term cards, primary topic Customer success and onboarding. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "csm",
    "term": "CSM",
    "full": "Customer Success Manager",
    "topic": "cs",
    "match": [
      "CSM",
      "CSMs",
      "customer success manager",
      "customer success managers"
    ],
    "short": "The named post-sale owner of a customer's adoption, outcomes, and satisfaction.",
    "more": "At GitLab the CSM owns the success plan, cadence calls, executive business reviews, and risk management for customers on the Essentials Success Tier. There the role is advisory: the CSM guides and enables but does not change the customer's systems. Other employers ask for more. UserGems' posting asks its CSM to drive renewals and find upsell, and by day 60 to be meeting a net retention target. Ping Identity's posting asks for a hands-on technical resource for day-to-day operational needs, who also manages customer communication in major incidents.",
    "ex": "A CSM runs a weekly call during onboarding, then a call every two weeks, and holds an EBR around month 6 of the contract.",
    "vs": "A Customer Success Engineer gives short, technical, topic-scoped help at scale. The CSM keeps an ongoing relationship with one book of accounts.",
    "test": "Read the posting first. Where the AE or a renewals team owns the renewal, as at GitLab and Ping Identity, describe the CSM as accountable for adoption and outcomes, with renewal strategy in support of them, not as a salesperson. Where the posting gives the CSM a net retention target, as UserGems' does, talk about renewals and expansion as part of your own number. UserGems also has an expansion account manager job that owns the expansion pipeline and closes the upsells, so say how you would find upsell and hand it over.",
    "see": [
      "cse",
      "success-plan",
      "cadence-call",
      "ebr"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:csm"
    ]
  },
  {
    "id": "cse",
    "term": "CSE",
    "full": "Customer Success Engineer",
    "topic": "cs",
    "match": [
      "CSE",
      "CSEs",
      "customer success engineer",
      "customer success engineers"
    ],
    "short": "A technical post-sale advisor who helps many customers at scale with focused, topic-scoped engagements.",
    "more": "GitLab CSEs work in three motions: Assigned (a named CSE runs quarterly health assessments), Pooled (on request, next available CSE), and Onboarding for new customers from Day 0 to Day 150. They also run webinars and hands-on labs. They do not run EBRs or own success plans.",
    "ex": "An AE requests a pooled CSE for a customer whose CI pipelines take 40 minutes. The CSE reviews the `.gitlab-ci.yml`, suggests caching changes, and sends a written summary.",
    "vs": "A CSM keeps a long relationship with a small book. A CSE solves one problem, often in 1 to 3 interactions, and hands the customer back to the account team.",
    "test": "Say the CSE is technical and advisory, not hands-on: break/fix goes to Support, implementation goes to Professional Services, and ongoing advisory is a Success Tier conversation.",
    "see": [
      "csm",
      "pooled-engagement",
      "professional-services",
      "success-tier"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:cse"
    ]
  },
  {
    "id": "solutions-architect",
    "term": "Solutions architect",
    "full": "",
    "topic": "cs",
    "match": [
      "solutions architect",
      "solutions architects",
      "SA",
      "SAs"
    ],
    "short": "The pre-sales technical lead who helps the Account Executive win the deal.",
    "more": "The SA runs discovery, demos, and proofs of concept, and documents the customer's objectives before the sale. After close, the account moves to a post-sale role, and the SA may stay involved for expansion or hard technical questions.",
    "ex": "The SA writes the customer's goals into the pre-sales plan, then walks the CSM through them in the handoff meeting before the kickoff.",
    "vs": "The SA is scoped to an opportunity. The CSM, CSE, or CSA is the main technical advisor after the sale.",
    "test": "When asked about handoff, say the SA owns transferring sales context to the post-sale team, so the customer does not have to repeat their goals.",
    "see": [
      "csm",
      "cse",
      "success-plan"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:solutions-architect"
    ]
  },
  {
    "id": "professional-services",
    "term": "Professional Services",
    "full": "",
    "topic": "cs",
    "match": [
      "professional services",
      "PSE",
      "professional services engineer"
    ],
    "short": "A paid, project-based team that does hands-on implementation, migration, and training under a statement of work.",
    "more": "At GitLab, Professional Services Engineers can be hands on keyboard, unlike the Customer Success roles. Engagements are scoped and sold by the PS Engagement Management team with the account team.",
    "ex": "A customer buys a fixed-scope migration of 300 repositories from another tool; a Professional Services Engineer runs the import with the customer's admins.",
    "vs": "At GitLab, Customer Success roles advise and recommend, and Professional Services does the work in the customer's environment. Some CSM postings ask for more: Ping Identity's wants a hands-on contributor.",
    "test": "If a customer asks you to configure or migrate something for them, offer guidance and tell the account team the hands-on part is a Professional Services engagement. If the posting asks for a hands-on CSM, also say which small parts you would do yourself.",
    "see": [
      "cse",
      "csm",
      "account-escalation"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:professional-services"
    ]
  },
  {
    "id": "renewals-manager",
    "term": "Renewals Manager",
    "full": "",
    "topic": "cs",
    "match": [
      "renewals manager",
      "renewals managers",
      "RMs"
    ],
    "short": "The person who owns the renewal transaction and customer retention on the commercial side.",
    "more": "At GitLab the Renewals Manager runs the renewal pipeline, contracts, and renewal plays, including risk and expansion. When one is involved, they contact the customer about the renewal 10 weeks before the renewal date.",
    "ex": "The CSM tells the RM the customer may drop 200 seats, so the RM plans the renewal conversation around that risk.",
    "vs": "Where both roles exist, as at GitLab, the CSM drives adoption and asks the early, soft renewal question, and the RM owns the commercial renewal itself. Some postings give the renewal to the CSM instead: UserGems' posting asks its CSM to drive renewals and meet a net retention target.",
    "test": "Show that you would pass renewal risk to the RM early, because they need months, not weeks, to act on it.",
    "see": [
      "csm",
      "churn",
      "contraction",
      "arr"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:renewals-manager"
    ]
  },
  {
    "id": "success-tier",
    "term": "Success Tier",
    "full": "",
    "topic": "cs",
    "match": [
      "success tier",
      "success tiers"
    ],
    "short": "A paid GitLab service level that adds a named customer success role on top of the subscription.",
    "more": "Essentials gives a designated CSM. Advanced gives a designated Customer Success Architect (CSA) for deep technical enablement. Signature adds an Assigned Support Engineer to the CSA. CSE coverage comes with the subscription and does not replace a Success Tier.",
    "ex": "A customer on CSE coverage asks for a biweekly call and business reviews; the CSE flags this to the AE as a Success Tier opportunity.",
    "vs": "Pooled or Assigned CSE coverage is included at no extra cost and is topic-scoped or light-touch. A Success Tier is a paid, ongoing relationship.",
    "test": "Know the boundary: ongoing advisory, cadence calls, and business reviews belong to Success Tiers.",
    "see": [
      "csm",
      "cse",
      "pooled-engagement"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:success-tier"
    ]
  },
  {
    "id": "pooled-engagement",
    "term": "Pooled engagement",
    "full": "",
    "topic": "cs",
    "match": [
      "pooled engagement",
      "pooled",
      "pool"
    ],
    "local": true,
    "short": "Coverage where a shared team answers requests, and the next available engineer takes each one.",
    "more": "In GitLab's Pooled CSE motion, the AE or RM submits a request with one topic, and the next available CSE picks it up. Coverage is capped at three requests per account per half year. It is reactive, unlike named coverage where one person owns the account.",
    "ex": "An AE requests help with SAML single sign-on. A CSE from the pool runs one call, sends a summary, and closes the request.",
    "vs": "Named, or designated, coverage gives each account one owner with a regular cadence. GitLab orders its models from pooled (CSE) to named (CSM, CSA) to project-scoped (Professional Services).",
    "test": "Explain the trade-off: pooled coverage reaches many customers at low cost but has no continuity, so good notes and handbacks matter.",
    "see": [
      "cse",
      "success-tier",
      "csm"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:pooled-engagement"
    ]
  },
  {
    "id": "success-plan",
    "term": "Success plan",
    "full": "",
    "topic": "cs",
    "match": [
      "success plan",
      "success plans"
    ],
    "short": "A shared plan of the customer's business goals, the steps to reach them, owners, and dates.",
    "more": "At GitLab the success plan lives in a customer project as work items. Each work item has a summary, success criteria, one DRI (directly responsible individual), and a comment after every interaction. It starts from pre-sales objectives and anchors cadence calls and business reviews.",
    "ex": "Work item: \"Cut CI pipeline time.\" Success criteria: \"Median pipeline under 15 minutes on the main project by June 30.\" DRI: the customer's platform lead.",
    "vs": "An account plan is internal and focused on revenue. A success plan is shared with the customer and focused on their outcomes.",
    "test": "Say every success plan goal should be measurable in the customer's own terms, with an owner and a date.",
    "see": [
      "csm",
      "ebr",
      "cadence-call",
      "time-to-first-value"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:success-plan"
    ]
  },
  {
    "id": "time-to-first-value",
    "term": "Time to first value",
    "full": "",
    "topic": "cs",
    "match": [
      "time to first value",
      "first value",
      "time to value",
      "time-to-value",
      "TTV"
    ],
    "short": "The days from the start of a contract until the customer first gets real use from the product.",
    "more": "GitLab counts first value as the day at least 10% of licenses are activated, with a goal of 30 days. It also tracks time to engage (first meeting, goal 14 days) and time to onboard (goal 45 days). Time to value is the wider family of these milestones.",
    "ex": "Contract date March 2, 400 licenses. On March 27, 44 are active (11%), so time to first value is 25 days.",
    "vs": "Time to first value marks an early milestone. Full adoption comes later; GitLab counts it at 80% of the purchased licenses activated plus the purchased use cases in use.",
    "test": "When asked how you would speed up onboarding, name a measurable milestone like first value and the blockers you would clear first: licenses, access, and single sign-on.",
    "see": [
      "license-utilization",
      "success-plan",
      "use-case-adoption"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:time-to-first-value"
    ]
  },
  {
    "id": "license-utilization",
    "term": "License utilization",
    "full": "",
    "topic": "cs",
    "match": [
      "license utilization",
      "license utilisation",
      "seat utilization"
    ],
    "short": "The share of purchased licenses that are in use: billable users divided by licensed users.",
    "more": "GitLab scores it against months since purchase. More than 75% is green at any age; below 10% is red at any age. Around 90% can signal a need for more seats, and under 75% after onboarding can signal seat reduction.",
    "ex": "1,868 billable users on 2,300 licenses is 81% license utilization.",
    "vs": "User engagement asks whether assigned users are active: unique users in the last 28 days divided by billable users, green at 80% or more.",
    "test": "Pair utilization with engagement: assigned seats that nobody uses are a renewal risk even when utilization looks high.",
    "see": [
      "use-case-adoption",
      "health-score",
      "contraction"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:license-utilization"
    ]
  },
  {
    "id": "use-case-adoption",
    "term": "Use case adoption",
    "full": "",
    "topic": "cs",
    "match": [
      "use case adoption",
      "use-case adoption"
    ],
    "short": "Whether a customer actually uses a product area they bought, measured by usage thresholds.",
    "more": "GitLab scores four use cases with red, yellow, and green thresholds over the last 28 days: source code management, CI, CD, and security scanning. A green score counts as adopted, and the count of green use cases shows breadth.",
    "ex": "CI is adopted (green) when there are more than 40 CI builds per billable user in the last 28 days.",
    "vs": "License utilization says seats are assigned. Use case adoption says the features behind the purchase are in real use.",
    "test": "Say you would tie each use case to the success plan, and use a drop from green to yellow as a prompt for discovery questions.",
    "see": [
      "license-utilization",
      "health-score",
      "success-plan"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:use-case-adoption"
    ]
  },
  {
    "id": "health-score",
    "term": "Health score",
    "full": "Customer health score",
    "topic": "cs",
    "match": [
      "health score",
      "health scores",
      "customer health",
      "account health"
    ],
    "short": "A combined red, yellow, or green rating of how likely an account is to renew and grow.",
    "more": "GitLab's PROVE model weights Product usage 50%, Risk (CSM Sentiment) 25%, Outcomes 10%, Voice of the customer 5%, and Engagement 10%. In Gainsight, 75 to 100 points is green, 50 to 74 is yellow, and 0 to 49 is red.",
    "ex": "Green: likely to renew or expand. Yellow: some risk or not enough information. Red: a specific known risk, such as possible churn.",
    "vs": "A use case score covers one product area. The health score combines usage, sentiment, outcomes, support, and engagement.",
    "test": "Name the inputs, then say what you do with a change: a drop triggers discovery and a plan, not just a color update.",
    "see": [
      "csm-sentiment",
      "license-utilization",
      "use-case-adoption",
      "account-escalation"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:health-score"
    ]
  },
  {
    "id": "csm-sentiment",
    "term": "CSM Sentiment",
    "full": "",
    "topic": "cs",
    "match": [
      "CSM sentiment"
    ],
    "short": "The CSM's own red, yellow, or green judgment of an account, recorded after customer contact.",
    "more": "It carries the Risk weight in GitLab's health score. When it is red, the overall health becomes red no matter what the other measures say. It goes stale after 90 days without an update.",
    "ex": "Usage is green, but the champion says they are reviewing a competitor. The CSM logs the call with sentiment red.",
    "vs": "Product usage measures are automatic. CSM Sentiment is manual and captures what data cannot see, such as a lost champion.",
    "test": "Show that you trust conversation signals: a known risk outranks good usage numbers.",
    "see": [
      "health-score",
      "account-escalation",
      "churn"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:csm-sentiment"
    ]
  },
  {
    "id": "cadence-call",
    "term": "Cadence call",
    "full": "",
    "topic": "cs",
    "match": [
      "cadence call",
      "cadence calls"
    ],
    "short": "A regular scheduled call between the customer and their success manager to review progress, blockers, and next steps.",
    "more": "GitLab CSMs hold cadence calls weekly during onboarding and at least every two weeks after. A call with no action items is treated as not effective, and follow-up goes out within one business day.",
    "ex": "Agenda: open items from last call, CI adoption status, license use of 81%, renewal in five months, customer topics.",
    "vs": "An EBR is a strategic review with executives, at GitLab at least once a year. A cadence call is a working session focused on projects.",
    "test": "Say you always send an agenda in advance and a written follow-up with owners and dates.",
    "see": [
      "csm",
      "ebr",
      "success-plan"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:cadence-call"
    ]
  },
  {
    "id": "ebr",
    "term": "EBR",
    "full": "Executive business review",
    "topic": "cs",
    "match": [
      "EBR",
      "EBRs",
      "executive business review",
      "executive business reviews",
      "QBR",
      "QBRs"
    ],
    "short": "A strategic meeting with customer and vendor leaders to review outcomes, return on investment, and next goals.",
    "more": "At GitLab the CSM is the DRI. GitLab holds the review at month 6 of the contract and at least once a year per customer. Planning starts 3 to 4 months ahead, the session typically runs 90 minutes, and the follow-up email goes out within 1 business day.",
    "ex": "Agenda: customer journey, ROI and value, adoption metrics, next-year goals, action items.",
    "vs": "An EBR is not a renewal pitch. Renewal talks follow a separate process.",
    "test": "Say you build the EBR around the customer's outcomes and future priorities, and update the success plan afterward.",
    "see": [
      "success-plan",
      "cadence-call",
      "csm"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:ebr"
    ]
  },
  {
    "id": "account-escalation",
    "term": "Account escalation",
    "full": "",
    "topic": "cs",
    "match": [
      "account escalation",
      "account escalations"
    ],
    "short": "A formal process to pull in leadership and other teams when a customer's overall relationship is at risk.",
    "more": "At GitLab anyone can open one. The DRI is the Professional Services project manager if a PS project is involved, otherwise the CSM, otherwise the regional CSE leader. Severity runs from Low to Critical, and a Critical escalation gets daily communication.",
    "ex": "Performance problems affect all users of a customer for weeks and the customer threatens to leave. The CSM opens an escalation and a temporary `#esc_customername` Slack channel.",
    "vs": "A STAR raises attention on one support ticket. An account escalation handles account-wide risk.",
    "test": "Name the DRI, the communication cadence, and the exit criteria when you describe running an escalation.",
    "see": [
      "star",
      "health-score",
      "csm-sentiment"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:account-escalation"
    ]
  },
  {
    "id": "star",
    "term": "STAR",
    "full": "Support Ticket Attention Request",
    "topic": "cs",
    "local": true,
    "match": [
      "STAR",
      "support ticket attention request",
      "support ticket attention requests"
    ],
    "short": "GitLab's process to raise attention on one support ticket that is moving too slowly.",
    "more": "It works inside Support and can raise the ticket's priority. GitLab asks teams not to open an account escalation just to speed up a single ticket.",
    "ex": "A High ticket about slow merge request pages has had no progress for a week; the CSM submits a STAR for that ticket.",
    "vs": "An account escalation covers wider risk, such as delays across many tickets or a missing feature that blocks a key use case.",
    "test": "Match the tool to the scope: one ticket uses STAR, account-wide risk uses an account escalation.",
    "see": [
      "account-escalation",
      "service-level-agreement"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "from": [
      "solutions-prep:star"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "arr",
    "term": "ARR",
    "full": "Annual recurring revenue",
    "topic": "cs",
    "match": [
      "ARR",
      "annual recurring revenue",
      "MRR",
      "monthly recurring revenue",
      "annualized recurring revenue"
    ],
    "short": "The yearly value of a customer's committed subscription revenue.",
    "more": "GitLab's public filing defines ARR as monthly recurring revenue (MRR) times 12. MRR counts committed subscription amounts and leaves out professional services.",
    "ex": "A $9,000 per month subscription plus a one-time $40,000 migration gives ARR of $108,000.",
    "vs": "Total revenue includes one-time items such as services. ARR counts only recurring subscription value.",
    "test": "Use ARR when you talk about churn, contraction, and expansion, and leave one-time services out.",
    "see": [
      "nrr",
      "grr",
      "churn",
      "contraction",
      "ana-rpo"
    ],
    "topics": [
      "cs",
      "salesops"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "from": [
      "solutions-prep:arr",
      "analyst-prep:arr"
    ],
    "also": [
      {
        "from": "analyst-prep:arr",
        "term": "ARR",
        "short": "The yearly value of recurring revenue contracts at a point in time.",
        "ex": "Cisco's fiscal 2022 earnings release defined ARR as the annualized revenue run-rate of active subscriptions, term licenses and maintenance contracts. Its release of November 12, 2026 no longer reports ARR.",
        "vs": "Bookings are new contract value; revenue is what is recognized in the period.",
        "test": "Use the company's own definition from its filings."
      }
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "nrr",
    "term": "NRR",
    "full": "Net revenue retention",
    "topic": "cs",
    "match": [
      "NRR",
      "net revenue retention",
      "net retention",
      "net dollar retention",
      "NDR",
      "dollar-based net retention rate"
    ],
    "short": "Revenue today from a fixed group of customers, divided by their revenue a year earlier, counting expansion.",
    "more": "Take the customers you had 12 months ago and their ARR then. Divide their ARR now by that number. Upsells, price changes, contraction, and churn all count, so NRR can be above 100%.",
    "ex": "Start $1,000,000. Churn $50,000, contraction $30,000, expansion $180,000. NRR = 1,100,000 / 1,000,000 = 110%.",
    "vs": "GRR leaves expansion out and can never pass 100%.",
    "test": "Say NRR above 100% means existing customers grow faster than they shrink, and always pair it with GRR.",
    "see": [
      "grr",
      "arr",
      "churn",
      "contraction"
    ],
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:nrr"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "grr",
    "term": "GRR",
    "full": "Gross revenue retention",
    "topic": "cs",
    "match": [
      "GRR",
      "gross revenue retention",
      "gross retention",
      "gross dollar retention",
      "GDR"
    ],
    "short": "The share of a group's starting revenue kept after churn and contraction, with expansion left out.",
    "more": "Each customer's current revenue is capped at its starting amount, so only losses count. The result is at most 100%.",
    "ex": "Start $1,000,000. Churn $50,000, contraction $30,000. GRR = 920,000 / 1,000,000 = 92%, whatever the expansion.",
    "vs": "NRR adds expansion and can exceed 100%. High NRR with low GRR means expansion is hiding losses.",
    "test": "Use GRR to talk about the quality of retention, the part customer success protects most directly.",
    "see": [
      "nrr",
      "churn",
      "contraction",
      "arr"
    ],
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:grr"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "churn",
    "term": "Churn",
    "full": "",
    "topic": "cs",
    "match": [
      "churn",
      "churned",
      "churn rate",
      "gross churn"
    ],
    "short": "Revenue or customers lost entirely when a customer stops paying.",
    "more": "Churn rate is what was lost in a period divided by what was there at its start, counted in customers or in revenue. GitLab also uses a rare Will Churn stage once leadership agrees an account cannot be saved.",
    "ex": "Starting monthly revenue $200,000; two customers worth $4,000 leave. Churn rate = 4,000 / 200,000 = 2%.",
    "vs": "Contraction is a customer who stays but pays less.",
    "test": "Name early churn signals: going dark, a lost champion, low adoption, and stalled renewal steps.",
    "see": [
      "contraction",
      "grr",
      "nrr",
      "csm-sentiment"
    ],
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "analyst"
    ],
    "from": [
      "solutions-prep:churn"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "contraction",
    "term": "Contraction",
    "full": "",
    "topic": "cs",
    "match": [
      "contraction",
      "contracted",
      "downgrade",
      "downgrades",
      "downsell"
    ],
    "local": true,
    "short": "Revenue lost when a customer stays but pays less, such as fewer seats or a lower tier.",
    "more": "Contraction rate is contraction revenue divided by starting revenue. GitLab lists seat reduction and tier downgrade as risk impacts, with license utilization under 75% as a warning sign.",
    "ex": "Starting monthly revenue $200,000; one customer drops from $10,000 to $4,000. Contraction rate = 6,000 / 200,000 = 3%.",
    "vs": "Churn is losing the whole customer. Contraction keeps the customer at a smaller size.",
    "test": "Treat a seat or tier drop as a signal to investigate adoption, not only as a pricing question.",
    "see": [
      "churn",
      "license-utilization",
      "grr"
    ],
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "solutions-prep:contraction"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "nps",
    "term": "NPS",
    "full": "Net Promoter Score",
    "topic": "cs",
    "match": [
      "NPS",
      "net promoter score",
      "CSAT",
      "customer satisfaction score"
    ],
    "short": "A loyalty score from one question, how likely are you to recommend us, rated 0 to 10.",
    "more": "Promoters score 9 or 10, passives 7 or 8, and detractors 0 to 6. NPS is the percentage of promoters minus the percentage of detractors, from -100 to +100.",
    "ex": "200 answers: 110 promoters (55%), 50 passives, 40 detractors (20%). NPS = +35.",
    "vs": "CSAT asks about satisfaction with one interaction. GitLab Professional Services counts a 4 or 5 on a 1 to 5 scale as satisfied.",
    "test": "Say NPS reflects the overall relationship and CSAT reflects one interaction, and that both feed the voice of the customer part of health.",
    "see": [
      "health-score",
      "csm-sentiment"
    ],
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:nps"
    ]
  }
]);
