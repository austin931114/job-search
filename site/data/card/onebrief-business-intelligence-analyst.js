// Written by tools/card-digest.js from career-data/interview-prep/onebrief-business-intelligence-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["onebrief-business-intelligence-analyst"] = {
 "first": [
  "sql",
  "metrics",
  "ai-tools"
 ],
 "market": "market-onebrief",
 "short": [
  "What decides it: whether you can own a metrics catalog in which every number traces to its source: reviewable SQL, bad data caught early, SaaS metrics that match finance reports, and AI-written SQL checked against the data. Six-month goals: a versioned catalog, a pipeline map, no conflicting definitions, automated checks (as of 2026-12-22).",
  "The process for this job is unknown. Engineering candidates had a recruiter call on role and pay, then live coding in CoderPad (reports from 2022 to 2026, most years not shown) [candidate reports only]. Ask what the technical step is and whether AI assistants are allowed in it, since the job expects them (as of 2026-12-22).",
  "The one exercise: 45 minutes of SQL in a plain editor: monthly active users per customer organization with the change from last month (a CTE and a window function), a query whose totals are too high (a join that repeats rows), and how you would check an AI-written version [inferred from JD].",
  "Biggest gap: ARR, retention and unit economics are required, and your CV shows no SaaS metrics work (as of 2026-12-22). Say: \"I have not owned SaaS finance metrics. I build numbers from source tables and tie them to an independent total, as with the Excel export I verified against a separate recalculation engine. For a contract business I would define ARR from contract dates first and reconcile it to what Finance books.\"",
  "Clearance: the posting lists clearance eligibility as preferred; the form asks whether you hold an active clearance and says that not all roles need one (as of 2026-12-23).",
  "Why Onebrief: the Army chose its planning software for Next Generation Command and Control (NGC2) work in 2026, after a $200 million Series D at a $2.15 billion valuation and the purchase of the simulation startup Battle Road Digital in January (as of 2026-10-23). Fast growth plus an acquisition is why teams count \"active user\" and \"ARR\" differently, which this job fixes [inferred].",
  "Work setting and pay: all-remote, with company-wide meetings, all-hands and team offsites; office use is optional (as of 2025-12-09). Ask how often people meet in person. Pay is $126,000 to $154,000 plus equity, above your usual target, so expect a higher bar (as of 2026-12-23)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter call",
    "Phone or video; length not reported",
    "Recruiter",
    "Role and pay; likely also remote work and the form's clearance question [inferred]"
   ],
   [
    "Fit call (some loops)",
    "Video; length not reported",
    "Not reported",
    "Personality fit; situational questions"
   ],
   [
    "Technical step",
    "Engineers: live coding in CoderPad. This job: not reported (live SQL or a take-home, no reports either way)",
    "Not reported",
    "SQL, data quality and metrics [inferred from JD]"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Business Operations, the job's department",
    "Your catalog plan; scoping vague questions",
    "Not reported"
   ],
   [
    "Partner-team talks",
    "Not reported",
    "Product, Engineering, Finance, Customer Relations or Sales",
    "ARR and retention definitions; pricing and packaging",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "\"Which metric definitions conflict most today, such as active users, deployments or ARR, and who signs off on the final definition?\"",
  "\"How do you count usage from deployments on classified or cut-off networks, where tracking data may never reach the warehouse?\"",
  "\"How do purchase orders, enterprise contracts and orders under the Air Force IDIQ become ARR and renewals in finance reporting, and where does that matching break?\"",
  "\"What is the stack (warehouse, BI tool, event tracking), and which AI assistants are approved for internal data? May I use one in the technical round?\"",
  "\"Beyond the catalog, what would make the first six months a success, and how does this role support pricing and packaging?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-fedbuy"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "warehouse",
    "looker",
    "explain",
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "vague"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-data",
    "recruiter",
    "why",
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-gov"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-onebrief"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "powerbi",
    "dbt",
    "db-slow",
    "bizcase",
    "growth-ops",
    "takehome",
    "code-puzzle",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-auth"
   ]
  }
 ]
};
