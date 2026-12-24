// Written by tools/card-digest.js from career-data/interview-prep/shift5-revenue-operations-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["shift5-revenue-operations-specialist"] = {
 "id": "shift5-revenue-operations-specialist",
 "employer": "Shift5",
 "title": "Revenue Operations Specialist",
 "tracker": 175,
 "score": "3.1",
 "status": "Applied",
 "job": "bizops",
 "line": "not published; search summaries of reports for other roles (2021 to 2025) describe a recruiter screen, the hiring manager, a technical assessment or take-home, team interviews, and a final with a senior engineering leader or, once, the CEO, over about 2 weeks to 2 months [candidate reports only].",
 "risk": "the posting requires 3+ years of revenue operations, deep Salesforce administration, federal sales and sales enablement, and your CV shows none of them, so expect the hiring manager to test exactly those (as of 2026-12-23).",
 "first": [
  "rounds-revops",
  "growth-ops",
  "crm-data",
  "looker"
 ],
 "short": [
  "The form asks about work authorization and sponsorship (as of 2026-12-23). The job is still on Shift5's board (as of 2026-12-23).",
  "What decides it: whether they believe you can build the revenue engine. The posting asks for \"the architect of our Salesforce CRM\" (customer relationship management system), Tableau revenue reporting, 100% data integrity, and sales enablement (playbooks, internal service-level agreements, training) for a government contracting business that runs its CRM in Monday.com today (as of 2026-12-23).",
  "How Shift5 tests: no process is published, and no report covers sales or revenue operations. Search summaries of reports for other roles describe a recruiter screen, the hiring manager, a technical assessment or take-home, team interviews, and a final with a senior engineering leader or, once, the CEO, over about 2 weeks to 2 months; fit, seniority and why you want to work at a defense contractor weigh heavily, and engineers got a coding test first (as of 2026-12-23) [candidate reports only]. The closest loop, a Data Analyst (2025-02-18), presented a case on provided materials to the team [candidate reports only; not re-read].",
  "The one exercise to practice: the Monday.com to Salesforce plan plus the first Tableau pipeline dashboard, in 10 minutes. The plan: what you audit (objects, fields, owners, the reports people rely on), how you map fields and keep history, the cutover and the training. The dashboard: stage definitions, a weighted and a category forecast, aging deals, and how federal deals differ (long cycles, contract vehicles, task orders) [inferred from JD].",
  "Biggest gap: 3+ years of revenue operations, Salesforce administration, federal sales, and playbooks and training are required and missing; Tableau is partial (as of 2026-12-23). Say: \"I have not run a sales team's CRM. I have built what it rests on: data models, KPI dashboards, data quality checks that cut validation time 50%, and pipelines from REST APIs. I would learn the Salesforce objects and the federal capture words first.\" For the why-defense question, use [Standards] (the normalized database of software vulnerabilities at CrowdStrike) and what you learned about vehicle data buses.",
  "Flags: pay is posted at $90,000 to $120,000 base plus a bonus program and equity, remote or Rosslyn (as of 2026-12-23). Hours: an Analytics Engineer candidate (2023-09-05) declined after hearing the expected hours and a lower pay range than expected, so ask about a normal week. Level: a software engineer reached the final and was turned down on seniority (date not re-read) (as of 2026-12-23) [candidate reports only]. The posting went up 2026-11-16, so the loop may be far along.",
  "Why Shift5: the timing. A $75M Series C (2025-09-03) named \"scaling go-to-market operations\", the leadership release of 2026-06-23 named a Chief Growth Officer for federal sales, and a $99M Army IDIQ (a contract with a ceiling, paid through task orders) for Next Generation Command and Control (2026-10-15) all point to a revenue process being built now (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: 3 to 5 rounds over about 2 weeks to 2 months; Interview Query's summary of a software engineer loop gives 5 rounds over about two months, with long gaps (as of 2026-12-23) [candidate reports only]. Not re-read: a marketing offer about a week after a 15-minute screen (2020-11) and Glassdoor's 21-day average. Shift5 publishes no steps.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application",
    "Greenhouse; cover letter required; the form asks work authorization and sponsorship",
    "Nobody",
    "Fit on paper, how you frame the gaps"
   ],
   [
    "Recruiter or HR screen",
    "Phone; about 15 minutes with the head of people in one 2020 report (not re-read)",
    "A recruiter or the people team",
    "Background, fit, logistics"
   ],
   [
    "Hiring manager",
    "Mostly fit; time for your questions (Data Analyst, 2025, not re-read)",
    "Probably from Growth, which this role partners with",
    "Fit, expectations"
   ],
   [
    "Case study or take-home, presented to the team",
    "Field Engineer (2024): homework, then a technical panel; Data Analyst (2025, not re-read): a case on provided materials, presented with a deliverable",
    "The team",
    "Practical work, presenting"
   ],
   [
    "Final",
    "Length not reported (about 30 minutes in 2020, not re-read)",
    "The CEO (2024) or a senior engineering leader (software engineer loop)",
    "Mission fit"
   ]
  ],
  "notes": []
 },
 "ask": [
  "What is in Monday.com today, and what is the timeline and budget for Salesforce?",
  "How does the NGC2 award change pipeline tracking: task orders under the IDIQ, or a new motion?",
  "Who owns the forecast today, and which number does leadership trust least?",
  "Which of GovWin, TechnoMile, Usul and Belisar are you already paying for?",
  "How do commercial deals in aviation and rail fit into the same CRM as federal deals?",
  "Spare: who does this role report to?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-revops"
   ],
   "why": "the loop for this job family."
  },
  {
   "tier": "more",
   "ids": [
    "growth-ops"
   ],
   "why": "federal pipeline, capture, gates, GovWin, SAM.gov, IDIQs and task orders."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fedbuy"
   ],
   "why": "the posting asks for federal sales knowledge: contract vehicles, the September rush, how orders and options become ARR and renewals, and what TechnoMile and Usul are."
  },
  {
   "tier": "more",
   "ids": [
    "ind-gov"
   ],
   "why": "the federal fiscal year, continuing resolutions, backlog and book-to-bill."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "the Monday.com audit and the Salesforce move."
  },
  {
   "tier": "more",
   "ids": [
    "looker"
   ],
   "why": "Tableau dashboards and data models are required. The site's topic \"What to keep short, and what you can leave out\" tags Tableau and Salesforce limits Less important, but this posting names both."
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "quality",
    "model"
   ],
   "why": "dashboards, data integrity and data models in Tableau are all named."
  },
  {
   "tier": "more",
   "ids": [
    "salesops",
    "ops-case"
   ],
   "why": "the dashboard and the forecast."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Salesforce administration, Monday.com, GovWin, TechnoMile, Usul and Belisar."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "mission fit is a reported theme."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "explain",
    "takehome"
   ],
   "why": "influence, presenting to leaders, and the take-home or case reported for other roles."
  },
  {
   "tier": "more",
   "ids": [
    "crm-admin"
   ],
   "why": "the Monday.com to Salesforce move, and an org with a contract vehicle object, permission sets and TechnoMile's WinIt."
  },
  {
   "tier": "more",
   "ids": [
    "training"
   ],
   "why": "sales training and battle cards, part of the sales enablement the posting asks for."
  },
  {
   "tier": "more",
   "ids": [
    "routing",
    "design-connect"
   ],
   "why": "SLAs for the handoff from marketing to sales, and joining the sales and marketing tools, are named duties."
  },
  {
   "tier": "less",
   "ids": [
    "metrics",
    "reconcile"
   ],
   "why": "the numbers behind the revenue reports; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "pm-people",
    "plan"
   ],
   "why": "rolling out playbooks and training."
  },
  {
   "tier": "less",
   "ids": [
    "bizcase",
    "excel",
    "sql"
   ],
   "why": "a case is the most common round in this family."
  },
  {
   "tier": "less",
   "ids": [
    "leader",
    "hire-fit"
   ],
   "why": "CEO finals are reported; this is a new kind of job for you."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ],
   "why": "engineers got a coding test first (2021 reports; the platform not re-read); no reports either way for this role [candidate reports only]."
  }
 ],
 "missing": [
  "Sales enablement: playbooks, and internal SLAs such as the handoff from marketing to sales.",
  "The Salesforce Administrator certification: its topics and how the exam is taken.",
  "Belisar, a federal sales tool named in the posting. The site covers Usul, TechnoMile, GovWin and the September buying rush.",
  "Operational technology basics: what a vehicle data bus such as MIL-STD-1553 or CAN is, and why passive capture matters."
 ]
};
