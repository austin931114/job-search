// Written by tools/card-digest.js from career-data/interview-prep/fieldguide-implementation-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["fieldguide-implementation-analyst"] = {
 "id": "fieldguide-implementation-analyst",
 "employer": "Fieldguide",
 "title": "Implementation Analyst",
 "tracker": 37,
 "score": "3.7",
 "status": "Applied",
 "job": "implementation",
 "line": "not known for this title; for this job expect a first screen, a hiring manager or team interview on the Director of Implementation's team, and perhaps a SQL or Excel test, about 3 rounds [inferred from JD and other employers]; engineering reports add a coding round and once a CTO call [candidate reports only, 2024 to 2026], and one engineer's process took about 1 week.",
 "risk": "the posting came down by 2026-12-23 (HTTP 404), so the role may be closed, and if it is open, no implementation title and no financial audit work are the gaps the form already asked about.",
 "first": [
  "onboarding",
  "quality",
  "reconcile"
 ],
 "short": [
  "If Fieldguide calls, first confirm the opening is still active. Related open roles on 2026-12-23: Implementation Consultant, Audit, which asks for 3+ years leading financial statement audits including SOX testing, and Product Support Representative, posted 2026-12-22 (as of 2026-12-23).",
  "What decides this loop [inferred from JD]: careful setup and data migration. Engagement templates, user roles and permissions; importing trial balances and control matrices; mapping fields; QA before anything reaches the customer; building AI coding agents for repetitive setup (as of 2026-12-18).",
  "The one thing to practice: talk through a trial balance import. Fieldguide's help pages say the column headings must use the template's names (case does not matter, and a heading that does not match is a common import error), each account number must be unique, Fieldguide AI suggests a group from the firm's chart of accounts for each account for you to review, and a replaced trial balance keeps the mappings of accounts that are in both files (as of 2026-12-23, date read). Add your own checks: row counts, duplicates, totals that tie out.",
  "Biggest gap: no implementation title and no financial audit work; the form asked about audit experience (report 037). Honest answer: say both plainly, then show data migration and validation you have done, and what you learned about SOC 2 and financial audits for this interview.",
  "Why us: a $75M Series C in February 2026 and a fast run of AI agent launches in 2026 (Field Orchestrator, Field Financials, Fieldguide MCP, Field Auditor for SOX). Implementation analysts are the people who put those into firms' daily work."
 ],
 "steps": {
  "lead": "Typical: not known for this title. A senior software engineer's process took about 1 week (late 2025) [candidate reports only, 1 of 5]. No report covers implementation; the rows below come from engineering, recruiting and forward deployed reports (one of them on 1point3acres), and from the posting.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "First screen",
    "Call; length not reported",
    "Recruiter or interviewer",
    "Role fit; time for your questions"
   ],
   [
    "Hiring manager or team interview",
    "Not reported",
    "The role reports to the Director of Implementation",
    "Not reported"
   ],
   [
    "SQL or Excel test",
    "Not reported at Fieldguide",
    "",
    ""
   ],
   [
    "Coding round",
    "Engineers only: one LeetCode-style medium problem (2025); an onsite coding round in CoderPad on a provided code repository (2026)",
    "Engineer",
    "Coding"
   ],
   [
    "Founder or leader call",
    "Not reported for this title; a CTO reference call before applying (senior engineer, 2024)",
    "CTO",
    "Not reported"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The posting came off the job board this week. Is the role still open, or has the work moved into another team?",
  "In Fieldguide Accelerator, which steps does an analyst own, and how long does a typical launch take?",
  "In trial balance and control matrix imports, what fails most often: header mismatches, duplicate account numbers, or mapping to the firm's chart of accounts?",
  "Which repetitive setup tasks do analysts automate with AI agents today, and how is that output checked before a customer sees it?",
  "With Field Auditor for SOX and Fieldguide for Tax rolling out from 2027, how will implementation work change?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "the job is onboarding firms onto the platform."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "\"quality gatekeeper\" is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "validating migrated data against the source."
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ],
   "why": "spreadsheets are named; Excel tests are common at other employers."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "not named in the posting, but timed SQL tests appear in 6 of 8 implementation analyst loops elsewhere (as of 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "AI coding agents with checked output are named."
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ],
   "why": "the roles and access parts, since roles and permissions are named."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "explain"
   ],
   "why": "clear writing and client calls are named."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ],
   "why": "how implementation loops usually run."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "testing cycles and go-live prep are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the hiring manager or team round, step 2."
  },
  {
   "tier": "more",
   "ids": [
    "audit-controls"
   ],
   "why": "trial balances, chart of accounts mapping, control matrices and how SOC 2 and SOX engagements run, all named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "crm-data",
    "agents",
    "leader"
   ],
   "why": "; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "no implementation title and no audit work; \"why implementation?\" is a likely question."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "the site files Fieldguide under software for one industry, and explains SOC 2 reports."
  }
 ],
 "missing": [
  "Setting up a customer's account in a SaaS product: engagement templates and role-based permissions for a firm's own staff (`design-access` covers keeping customers apart, not this). Now on the site: a short glossary entry on role-based access (rights belong to a role, taken from the customer's sign-in groups) in How to answer a design question; engagement templates are still missing."
 ]
};
