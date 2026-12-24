// Written by tools/card-digest.js from career-data/interview-prep/acquia-cloud-financial-analyst-finops.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["acquia-cloud-financial-analyst-finops"] = {
 "id": "acquia-cloud-financial-analyst-finops",
 "employer": "Acquia",
 "title": "Cloud Financial Analyst (FinOps)",
 "tracker": 148,
 "score": "3.5",
 "status": "Applied",
 "job": "data-analyst",
 "line": "Acquia's page: apply, recruiter conversations, a hiring manager meeting, role and culture meetings (for this job most likely a case study or a presentation, inferred), a final check-in with leadership, then the offer; a CLEAR ID identity check may come at a stage Acquia picks; time to offer not published, about 1 to 4 weeks in other roles' reports [candidate reports only].",
 "risk": "the hiring manager, the Senior Director of FP&A, is likely to probe GAAP accruals and finance work you have not done, so before the first call learn the month-end accrual cycle for a usage bill and practice explaining, on one page, why a cloud bill moved.",
 "first": [
  "bizcase",
  "capex",
  "pm-forecast"
 ],
 "short": [
  "Acquia publishes its steps: recruiter conversations, a hiring manager meeting, role and culture meetings (a coding assessment, case studies or presentations, depending on the role), a final check-in with leadership, then the offer (undated page read 2026-12-23). For a finance role, expect the role step to be a case study or a presentation [inferred from source 17]. No candidate report covers a finance role; the nearest, a customer success loop in September 2025 (HR, the hiring manager, then a VP), was behavioral and scenario based [candidate reports only].",
  "What decides it: can you explain why the cloud bill moved and turn that into a recommendation. The posting names three tenets: diligence (accurate, on-time numbers traceable to one source of truth), curiosity (follow a cost through the architecture to its cause) and synthesis (a clear recommendation for executives) (as of 2026-12-21).",
  "The case to practice: the AWS bill rose 20 percent this month; find out why. Split the change by service, account, tag and usage type, find the part that moved, size it, and recommend one action, on one page that you could present [inferred from JD and source 17].",
  "The biggest gap: no GAAP accrual work (GAAP: the US accounting rules) or other finance work, and no CloudZero, Domo or AWS Cost Explorer (as of 2026-12-22). Honest answer: say so, explain an accrual in one sentence (book the cost in the month the usage happened, before the bill arrives), and lead with the cloud side you know: Azure architecture, Kubernetes autoscaling, and a 69 percent cut in uncached LLM prompt tokens.",
  "For \"why us\": Acquia launched Acquia AI in April 2026, so model and inference costs will likely join cost to serve, and its Cloud Next platform runs on Amazon EKS, where a shared cluster's cost has to be split across customers (as of 2026-04-28 and 2021-07-28) [inferred from JD and source 4]."
 ],
 "steps": {
  "lead": "Typical: Acquia's page lists six steps: Apply; Recruiter Conversations; Hiring Manager Meeting; Role & Culture Meetings, which vary by role (its examples are a coding assessment, case studies or presentations); Final Check-In, described as leadership conversations; and the offer (undated page read 2026-12-23). It gives no round lengths, platforms or test names, and \"Meetings\" is plural, so the role step may hold several [inferred from source 17]. Reports for other roles add about 30 minutes a round and about 1 to 4 weeks from application to a decision (dated about 2018 to 2025). Comparably's undated figures, from 124 Acquia employees rating their own hiring: an average of 4 rounds, an answer within a week, an overall grade of B (76 out of 100) and Finance respondents at 80 out of 100; on difficulty, about 44 to 45 percent rated the questions average and about 45 percent difficult or very difficult. These figures rest on candidate reports only, and none describes a finance interview [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter conversations",
    "About 30 minutes in other roles' reports; platform not reported",
    "Recruiter or HR",
    "Past experience; likely also why FinOps, the pay band and timing [inferred from JD]"
   ],
   [
    "Hiring manager meeting",
    "About 30 minutes in other roles' reports; platform not reported",
    "The Senior Director, FP&A, the manager named in the posting",
    "Accruals, allocation, forecast, variance, one source of truth [inferred from JD]"
   ],
   [
    "Role and culture meetings",
    "Vary by role; Acquia's examples are a coding assessment, case studies or presentations; for finance, most likely a case or a presentation [inferred from source 17]; one candidate (October 2022, role not shown) studied the company's documentation, then role played with five people",
    "Peers or partners, perhaps the Financial Strategy Product Manager, Accounting or Engineering [inferred from JD]",
    "A recommendation from cost data; scenarios such as a bill that moved [inferred from JD]"
   ],
   [
    "Final check-in with leadership",
    "Leadership conversations; in a September 2025 customer success loop a VP came last, behavioral and scenario based",
    "A leader, such as a VP",
    "Judgment, scenarios, fit"
   ],
   [
    "Identity check",
    "The form says Acquia may use CLEAR ID verification during the hiring process, and its consent box covered it; Greenhouse lets each employer pick the stage, so timing not known",
    "none",
    "Identity only"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Usage costs are allocated to divisions on the first business day of the month. Which parts of that close are still manual, and what would you automate first?",
  "Cloud Next runs on EKS with autoscaling, and Enterprise applications span two availability zones. How is a shared cluster's cost split across customers today, and how complete is tagging?",
  "Acquia AI launched in April 2026. Are model and inference costs tracked yet, and will they flow into cost to serve by customer?",
  "Domo and CloudZero both appear in the posting. Which one is the single source of truth today, and where does Snowflake cost data land?",
  "Since the CEO change in August 2025, what has leadership asked FP&A for most: margin by customer, forecast accuracy, or cost cuts?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "bizcase"
   ],
   "why": "the case of the bill that rose 20 percent is exactly this skill."
  },
  {
   "tier": "more",
   "ids": [
    "capex"
   ],
   "why": "it explains an accrual and a budget variance, your biggest gap."
  },
  {
   "tier": "more",
   "ids": [
    "pm-forecast"
   ],
   "why": "the posting names accruals, month-end bills and the monthly forecast; its month-end part works an accrual for work done before the invoice and its reversal, and it explains budget against forecast, with construction examples rather than cloud bills."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "CloudZero, AWS Cost Explorer, Domo, Adaptive Insights and Salesforce are named, and none is on your CV; it shows how to answer for a tool you have not used, and has a Google Sheets section."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "the accrual against the invoice, and one dashboard against another."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "unit economics and one source of truth need one definition per number."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "Acquia names case studies and presentations for its role step; if the case comes ahead of time, plan the hours, hand in one page that works, and defend each number."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "Acquia publishes a Hiring Manager Meeting as its second step, with the FP&A director named in the posting; walk through one project in depth, here your prompt caching cost cut, and say why this team."
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ],
   "why": "strong Excel and Google Sheets are required."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "the posting asks you to explain a cloud bill to an engineer, an accountant and an executive."
  },
  {
   "tier": "more",
   "ids": [
    "risk"
   ],
   "why": "the monthly cost review and the commitment recommendations."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "Acquia's last step is a final check-in with leadership, and a September 2025 customer success candidate met a VP last [candidate reports only]; say the number, the cause and the risk in a few sentences."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "the posting asks for margin by customer and unit economics; this explains gross margin, why AI features lower it, and how to report AI costs to finance with tags, unit costs and FOCUS billing data."
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
   ],
   "why": "the posting asks for core cloud concepts (compute, storage, data transfer, tagging); say what each line on the bill is for."
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ],
   "why": "the posting asks for Domo and CloudZero dashboards for leaders."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Snowflake spend is in scope."
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ],
   "why": "GCP spend is in scope; the project, Google Cloud's unit of billing, is close to an AWS account."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "the posting calls SQL a plus with Domo, and the October 2022 role-play report (role not shown) mentions many example SQL questions [candidate reports only]."
  },
  {
   "tier": "more",
   "ids": [
    "aicost"
   ],
   "why": "the posting names AI foundation models and prompting; Acquia AI adds model costs, and your prompt caching story fits here."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro"
   ],
   "why": "candidates in non-engineering roles describe questions about their past experience at the recruiter step [candidate reports only]; have a 60-second version for FinOps."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "the move from data and AI engineering into FinOps and FP&A is a likely recruiter question [inferred from JD]; give the pull toward finance, the cost work you have done (prompt caching), and a reason to stay."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "one thing about Acquia you looked up, such as Acquia AI or Cloud Next on Amazon EKS."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ],
   "why": "no reports either way for finance; one Acquia candidate (October 2022, role not shown) studied the company's documentation, then role played with five people [candidate reports only]."
  },
  {
   "tier": "less",
   "ids": [
    "survive"
   ],
   "why": "what running across two availability zones costs."
  },
  {
   "tier": "less",
   "ids": [
    "design-cloud"
   ],
   "why": "no reports either way, and the posting names no design round, but its follow-ups work through a bill that doubled with traffic: check cost per user first, then what grows faster than users, and which fixes are safe this week."
  },
  {
   "tier": "less",
   "ids": [
    "ind-dc"
   ],
   "why": "no reports either way; the posting names cloud spend, not the data center business, but this explains why memory and power grew scarce in 2025 and 2026 and how one cloud provider adjusted its prices for rising memory and storage costs, one reason a bill can move without a change in use."
  },
  {
   "tier": "less",
   "ids": [
    "k8s"
   ],
   "why": "no reports either way; the posting does not name Kubernetes, but Cloud Next runs on Amazon EKS, and its scaling topic asks why a cluster's cloud bill doubled (requests against real use)."
  },
  {
   "tier": "less",
   "ids": [
    "oa-speed"
   ],
   "why": "no reports either way for finance; an Acquia engineering report from Mumbai described a test of 50 questions in 15 minutes, platform not named [candidate reports only], which is the length of the speed tests this covers [inferred]."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way; Acquia names a coding assessment as one example of its role step, but only engineering reports describe one, and the posting names no coding test."
  }
 ],
 "missing": [
  "FinOps cost allocation, showback and chargeback, including how to split a shared Amazon EKS cluster's cost across customers and products: ind-saas answers in two sentences how to report AI costs to finance (allocate by tags, divide by a business unit), and k8s explains why a cluster's bill grows, but nothing covers showback, chargeback or splitting a shared cluster's cost (the site's chargebacks are card chargebacks).",
  "AWS commitments: Reserved Instances and Savings Plans, their coverage, utilization and amortization: no match for either; the site mentions Spot Instances only in passing, for EMR clusters and Auto Scaling groups, and design-cloud says in one line that a commitment for the steady base comes after the quick fixes.",
  "Cloud cost tools: AWS Cost Explorer, the AWS Cost and Usage Report and CloudZero, and Domo's own features: worktools shows how to answer for any tool you have not used and the three layers every BI tool shares, and it names Domo but checked no Domo product facts; ind-saas names FOCUS, the common format for cloud and SaaS charges; nothing covers the other three.",
  "Cost to serve and gross margin by customer and by subscription: ind-saas explains gross margin and how to raise an AI product's margin, bizcase works out a gross margin and has a term card for unit economics, and salesops defines the margin on a deal, but nothing covers cost to serve or margin by customer.",
  "Cloud cost anomalies and tagging coverage: bizcase teaches how to split a number that moved; design-how answers in two follow-ups where to look when a bill doubles and how to stop a repeat (a budget alert at 80 percent of plan and tags for team and feature); azure has a term card for Cost Management budget alerts; but nothing covers anomaly detection on cost or how to measure how complete the cost tags are.",
  "Month-end cloud accruals: estimating AWS, GCP and Snowflake usage before the invoice and fixing the difference later: capex and pm-forecast explain accruing work done but not yet invoiced, and pm-forecast reverses the accrual when the invoice posts; metrics and reconcile have a term card for the period close; but nothing covers usage-based cloud bills, and the site never explains GAAP.",
  "A driver-based cloud cost forecast and a 3-year plan: pm-forecast and pm-budget forecast a project's final cost, pm-budget measures forecast error, dc-capacity forecasts a run-out date from a growth rate, and excel has FORECAST.ETS, but nothing builds a cloud cost forecast from usage, customer growth and the roadmap, or a plan for several years."
 ]
};
