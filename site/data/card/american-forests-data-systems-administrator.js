// Written by tools/card-digest.js from career-data/interview-prep/american-forests-data-systems-administrator.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["american-forests-data-systems-administrator"] = {
 "id": "american-forests-data-systems-administrator",
 "employer": "American Forests",
 "title": "Data Systems Administrator (1199)",
 "tracker": 88,
 "score": "3.8",
 "status": "Applied",
 "job": "data-eng",
 "line": "A screen of about 30 minutes with a recruiter or HR, then about a week later an interview with the hiring manager and a colleague [candidate reports only]; a practical exercise and a final talk with leadership may follow (inferred); time to offer not reported.",
 "risk": "Airtable, the main tool, is not on your CV and 263 people had applied by 2026-12-23, so do a short Airtable tutorial now and bring a sketch of a base for agreements and tree allocations to the first call.",
 "first": [
  "model",
  "why",
  "hire-intro"
 ],
 "short": [
  "The evidence is thin: Glassdoor has 7 interview ratings for American Forests (difficulty average, experience mostly negative), and the reports describe a 30-minute recruiter or HR screen, then about a week later an interview with the hiring manager and another staff member (page updated 2026-01-29) [candidate reports only]. No report covers a data role, and no test or take-home is reported.",
  "What decides it: clear, practical data design in plain words, and a true reason for wanting the mission. Reported questions were about you, your motivation and values: your past experience, with short answers on technical skills, and why you are leaving your current job (December 2025); what excites you about working with trees (October 2025); and what DEI means to you (2024) [candidate reports only]. Follow-ups were shallow in every report, and none mentions code, a whiteboard, numbers or a case.",
  "The case to practice: design an Airtable base for agreements, funding sources, deliverables and deadlines, with tree allocations split across several agreements and planting projects (linked records, a join table, rollups, views for grant reports); then say how it stays in step with Unanet (finance) and Raiser's Edge (fundraising) [inferred from JD].",
  "The biggest gap: Airtable, the main tool, is not on your CV, and you have no nonprofit, CRM or fundraising system work (as of 2026-12-22). Honest answer: say Airtable is new, and show that you have built the same things (linked tables, views, automations) in SQL and Python; do a short Airtable tutorial before the interview.",
  "For \"why us\": the Impact Hub, which the posting says is still being built, will show funders what their money did, and this job keeps its data accurate (as of 2026-12-21). A new CEO since September 2025 and federal budget pressure make funder-ready reporting matter more [inferred from sources 4, 5 and JD]."
 ],
 "steps": {
  "lead": "Typical: about 2 to 4 rounds [inferred from JD and source 12]; the time to offer is not reported. The careers page lists no steps: American Forests says it will contact candidates when it sees a match, and you can ask for an accommodation or another way to apply; the page gives the address (read in full 2026-12-23). ADP showed 191 applicants a day after posting (as of 2026-12-22) and 263 two days after (as of 2026-12-23), so the first screen may be brief and the scheduling slow [inferred from JD and source 12].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Data design"
   ],
   [
    "Final talk with leadership",
    "not reported",
    "not reported",
    "not reported"
   ]
  ],
  "notes": []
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
   ],
   "why": "what one row means, and a bridge table for allocations across agreements and projects."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "the reported questions ask about your interest in the role and what excites you about working with trees [candidate reports only]; give a reason from your past and one thing about American Forests you looked up."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro"
   ],
   "why": "the screens asked about your past experience [candidate reports only]; have a 60-second version for a data systems job."
  },
  {
   "tier": "more",
   "ids": [
    "hire-leaving"
   ],
   "why": "a December 2025 screen asked why the candidate was leaving their job [candidate reports only]."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Airtable, Unanet, Raiser's Edge, Zapier and Make are named, and none is on your CV; it shows how to answer for a tool you have not used."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "keep Airtable, Unanet and Raiser's Edge in step and prove they agree; its deeper reading, No-code automation, covers Zapier, Make and n8n: triggers, failed steps and retries, and when to write code instead."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "agreements, funding and impact must match across programs, finance and development."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "scheduled checks so that Impact Hub numbers stay accurate."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "de-duplication, data entry standards and safe bulk changes."
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
   ],
   "why": "keys and normalization, and when a relational database is the wrong choice; both help when you judge whether Airtable still fits."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "the posting names scheduled imports, exports and syncs; make each one safe to run twice."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "the posting names the Airtable API; use it and webhooks in a sync."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "AI with human review, and how you check its output."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "the posting names AI governance, human review, sensitive data and simple solutions over elaborate ones; this covers when an LLM is the wrong tool, ranking use cases, and rules for data risk."
  },
  {
   "tier": "more",
   "ids": [
    "ind-gov"
   ],
   "why": "the posting names funding sources, funders and grant reporting; this explains how nonprofits mix agency contracts, grants and donations, outcome against output measures, and what a grant changes in data work."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the reported question on what DEI means to you is best answered with a true story [candidate reports only]; its practice prompts include a group overlooked in an analysis."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "explain systems to non-technical staff and train them."
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ],
   "why": "the posting asks you to lead data mapping, migration and testing."
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ],
   "why": "the posting asks for reports, views and dashboards that staff use on their own."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "the posting asks that impact data stay consistently defined; give each impact number one definition."
  },
  {
   "tier": "more",
   "ids": [
    "gov"
   ],
   "why": "the posting names grant reporting; check a grant report's numbers before it goes out, when each funder defines its own measures."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "the posting names a warehouse or lakehouse such as Databricks; its deeper reading, Cloud data platforms, covers Delta Lake on Databricks and the lakehouse building blocks."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "the posting asks for automation and AI with a clear sense of their limits; keep AI actions behind a person."
  },
  {
   "tier": "more",
   "ids": [
    "it-analyst"
   ],
   "why": "the posting names user access, permissions and testing a change; this covers access reviews and tests before release."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python for data transformation is a nice-to-have in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ],
   "why": "no reports either way; the posting names Databricks, which runs on Spark, but no streaming work [inferred from JD]."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way; no test or coding round is reported, and the posting names none."
  }
 ],
 "missing": [
  "Airtable itself, including its own sync: base design with linked records, lookups and rollups, views, interfaces, permissions, automations and synced tables: worktools shows how to answer for a tool you have not used, and design-connect's no-code text covers Zapier, Make and n8n, but no subject teaches Airtable or its sync; Airtable appears on the site only in another employer's tool list.",
  "Nonprofit systems of record: Raiser's Edge for fundraising and Unanet for finance, and the keys that tie them to program data: ind-gov explains how nonprofits mix agency contracts, grants and donations, and fundraising appears only in a business case about a fundraising letter, but nothing covers a fundraising or nonprofit finance system; no match for Raiser's Edge or Unanet.",
  "Tracking funding agreements, deliverables and deadlines, tree allocations split across funders, and impact numbers for a public page for funders: ind-gov explains outcome against output measures and says a funder sets the measures and dates, gov covers checking a grant report's numbers before it goes out, and metrics covers consistent definitions, but nothing covers tracking agreements and deadlines or splitting allocations across funders.",
  "Answering a values question on diversity, equity and inclusion, such as the reported \"what does DEI mean to you\": stories links practice prompts that include a group overlooked in an analysis, but nothing covers how to answer a DEI question; the site has no match for DEI or DEIA."
 ]
};
