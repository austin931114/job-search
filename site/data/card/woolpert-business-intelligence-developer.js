// Written by tools/card-digest.js from career-data/interview-prep/woolpert-business-intelligence-developer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["woolpert-business-intelligence-developer"] = {
 "id": "woolpert-business-intelligence-developer",
 "employer": "Woolpert",
 "title": "Business Intelligence Developer",
 "tracker": 66,
 "score": "3.6",
 "status": "Applied",
 "job": "analytics-eng",
 "line": "other roles describe an HR or recruiter screen, then the hiring manager, then team members or leaders, about 3 rounds in about 22 days on average; for this job expect the Director of Data Analytics and a technical round on Power BI, SQL and reconciliation (inferred), plus a CLEAR identity check before any offer.",
 "risk": "Power BI and DAX are required, and neither is on your CV.",
 "first": [
  "powerbi",
  "model",
  "reconcile"
 ],
 "short": [
  "What decides it: a Power BI developer (3+ years required) on Snowflake or a similar cloud warehouse who owns the semantic layer and reports for the Data Analytics team: semantic models and DAX, SQL and stored procedures, running the Power BI service (workspaces, deployment pipelines, row-level security, refresh schedules), and numbers that reconcile with Finance (general ledger, budgets, forecasts, project profitability) (as of 2026-12-22).",
  "Process: no report exists for a BI role. Other roles describe an HR or recruiter screen, the hiring manager, then team members or leaders, about 3 rounds, about 22 days on average (as of 2026-12-23) [candidate reports only]. Older engineering and geospatial reports put a general round first and a technical or panel round second (older sources, 2021 and 2023).",
  "The one exercise: \"The project profitability dashboard does not match the general ledger.\" Check posting period against work date, journal entries and accruals made by hand, overhead allocation, filters and refresh time; then compare row by row and put a dollar figure on each cause [inferred from JD].",
  "Biggest gap and answer: Power BI and DAX (required, missing; as of 2026-12-22). Say: \"Power BI is new to me. The model underneath is the part I know: star schemas, a clear grain, one definition per measure, and totals tested against finance. The DAX I would learn first is measures, filter context and CALCULATE, on top of a proper date table.\" Do not claim DAX you have not written.",
  "CLEAR: the form says that, if you are selected, a CLEAR identity check is required before any offer (as of 2026-12-23). Greenhouse's FAQ says CLEAR checks identity only and does not screen, score or influence hiring decisions; it needs a free MyGreenhouse account, a government ID and a selfie, finished within 14 days of the email, or 10 days after you start it (as of 2026-10-30). Those steps are yours to do.",
  "Values, by their names: Supportive, Focused, Progressive, Industry Leading, High Performing and Balanced (as of 2026-12-23).",
  "Pay and setting: remote in the US, posted at $75,400 to $94,300, so the top is under your usual target (as of 2026-12-23). If pay comes up, stay inside the range and match the salary you gave on the form (check the tracker note,).",
  "Why Woolpert: a 1911 architecture, engineering and geospatial firm with 3,500+ staff in 75+ locations (as of 2026-12-23), No. 36 on ENR's 2026 Top 500 Design Firms under President and CEO Neil Churman (as of 2026-04-24), and growing by acquisition, from Bluesky and Dawood in 2025 to UMC Architects and B-Global Tech in 2026. Many acquired firms mean many source systems, which is why reconciliation and governance sit at the center of this job [inferred]."
 ],
 "steps": {
  "lead": "Typical: about 3 rounds; about 22 days on average across Woolpert; one older report took 6 weeks, and a December 2025 referral took 2 weeks (as of 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "HR or recruiter screen",
    "Phone or video; length not reported",
    "HR or a recruiter",
    "Background, remote work, pay, start date"
   ],
   [
    "Hiring manager",
    "Not reported",
    "The Director of Data Analytics, the job's manager",
    "A report you built; work with Finance; one semantic model"
   ],
   [
    "Technical or team interview",
    "Not reported; a live Power BI build or test: no reports either way",
    "Team members or leaders",
    "DAX, star schema, SQL, row-level security, refresh, reconciliation"
   ],
   [
    "CLEAR identity check",
    "Online, through MyGreenhouse, if you are selected, before any offer; within 14 days of the email, or 10 days after you start it",
    "No interviewer",
    "Identity only"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Who uses these reports most today, project managers, Finance, executives or clients, and which report matters most to them?\"",
  "\"Is the stack Snowflake plus Power BI today, and how far along is any move to Microsoft Fabric?\"",
  "\"When a project profitability report and the general ledger disagree, which system wins, and who signs off on the fix?\"",
  "\"How is data from recent acquisitions such as Bluesky, Dawood, UMC and B-Global Tech brought into reporting: one shared model, separate workspaces, or still separate systems?\"",
  "\"How do sprints, code reviews and deployment pipelines work here, and is Azure DevOps used to release Power BI changes?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "powerbi"
   ],
   "why": "DAX, Power Query, semantic models, row-level security, the service; required and missing."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to talk about Power BI honestly."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "star schemas, hierarchies and grain; project profitability."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ],
   "why": "queries and stored procedures."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile",
    "quality"
   ],
   "why": "reports against the ledger; validation duties."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse",
    "dash"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "db-release"
   ],
   "why": "how Power BI content moves from development to production, with a rule per stage for the data source, and from Azure DevOps through the REST APIs or the Power BI automation tools extension."
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ],
   "why": "DAX questions past what you know."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-data",
    "project",
    "stories",
    "recruiter",
    "why"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ind-build"
   ],
   "why": "the guide's Woolpert line, its data center growth through B-Global Tech, and what backlog and margins mean for builders, for \"What do you know about our industry?\" (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "market-woolpert"
   ],
   "why": "how a design and mapping firm wins and bills work, staff utilization and the net multiplier, and the mapping words (lidar, map layers, coordinate systems, Esri)."
  },
  {
   "tier": "more",
   "ids": [
    "db-slow",
    "excel",
    "azure",
    "pipeline",
    "git",
    "explain",
    "writing"
   ],
   "why": "fast queries, Excel, Azure Data Factory, CI/CD and version control, work with business stakeholders, and documentation are all named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "metrics",
    "looker",
    "takehome",
    "tests",
    "hire-checks",
    "hire-pay",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ],
   "why": "only its data governance part fits: an owner, a catalog entry and checks before a new source goes live, and one line on lineage."
  }
 ],
 "missing": [
  "Microsoft Fabric parts named in the posting beyond OneLake, lakehouses and Direct Lake: Data Warehouse, Dataflows Gen2, Notebooks.",
  "Data governance standards applied to Power BI: owners, certified semantic models, sensitivity labels and who may publish. Named in the posting; the site covers row-level security."
 ],
 "market": "market-woolpert"
};
