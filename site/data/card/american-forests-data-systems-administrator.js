// Written by tools/card-digest.js from career-data/interview-prep/american-forests-data-systems-administrator.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["american-forests-data-systems-administrator"] = {
 "first": [
  "model",
  "ind-grants",
  "why",
  "recruiter"
 ],
 "short": [
  "The evidence is thin: Glassdoor has 7 interview ratings for American Forests (difficulty average, experience mostly negative), and the reports describe a 30-minute recruiter or HR screen, then about a week later an interview with the hiring manager and another staff member (page updated 2026-01-29) [candidate reports only]. No report covers a data role, and no test or take-home is reported.",
  "What decides it: clear, practical data design in plain words, and a true reason for wanting the mission. Reported questions were about you, your motivation and values: your past experience, with short answers on technical skills, and why you are leaving your current job (December 2025); what excites you about working with trees (October 2025); and what DEI means to you (2024) [candidate reports only]. Follow-ups were shallow in every report, and none mentions code, a whiteboard, numbers or a case.",
  "The case to practice: design an Airtable base for agreements, funding sources, deliverables and deadlines, with tree allocations split across several agreements and planting projects (linked records, a join table, rollups, views for grant reports); then say how it stays in step with Unanet (finance) and Raiser's Edge (fundraising) [inferred from JD].",
  "The biggest gap: Airtable, the main tool, is not on your CV, and you have no nonprofit, CRM or fundraising system work (as of 2026-12-22). Honest answer: say Airtable is new, and show that you have built the same things (linked tables, views, automations) in SQL and Python; do a short Airtable tutorial before the interview.",
  "For \"why us\": the Impact Hub, which the posting says is still being built, will show funders what their money did, and this job keeps its data accurate (as of 2026-12-21). A new CEO since September 2025 and federal budget pressure make funder-ready reporting matter more [inferred from sources 4, 5 and JD]."
 ],
 "steps": {
  "rows": [
   [
    "Application",
    "ADP Workforce Now form, with an optional AI resume review",
    "none",
    "Fit on paper"
   ],
   [
    "Recruiter or HR screen",
    "About 30 minutes; past experience, with short answers on technical skills, and why you are leaving your current job (December 2025); one candidate's interview times were set without asking for availability",
    "Recruiter or HR",
    "Motivation, experience, values"
   ],
   [
    "Hiring manager and a colleague",
    "About a week after the screen; two interviewers; the questions felt robotic at first, and the talk improved once the candidate asked questions (October 2025)",
    "The hiring manager and another staff member; here likely the VP of Data Science & Innovation and a DSI engineer or program lead",
    "Experience, values, data design"
   ],
   [
    "Practical exercise",
    "not reported; possibly design an Airtable base, clean a messy table, or plan a sync",
    "not reported",
    "Data design",
    "Not reported"
   ],
   [
    "Final talk with leadership",
    "not reported",
    "not reported",
    "not reported",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "The posting says the Impact Hub is under development. Who builds it, when should it launch, and which Airtable data feeds it first?",
  "How many Airtable bases and users exist today, and where does it hurt most: duplicates, permissions, or syncing with Unanet and Raiser's Edge?",
  "How are tree allocations matched across funding agreements and planting projects today, and where does that break?",
  "Is Databricks already chosen for the warehouse or lakehouse, or is the platform still open?",
  "Hilary Franz became CEO in September 2025. Has that changed what funders and leaders want to see in impact reports?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-grants"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hire-leaving"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api"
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
    "ai-biz"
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
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash"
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
    "gov"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "it-analyst"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-people"
   ]
  }
 ]
};
