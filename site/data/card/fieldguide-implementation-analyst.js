// Written by tools/card-digest.js from career-data/interview-prep/fieldguide-implementation-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["fieldguide-implementation-analyst"] = {
 "first": [
  "audit-controls",
  "tam-account",
  "quality"
 ],
 "short": [
  "If Fieldguide calls, first confirm the opening is still active. Related open roles on 2026-12-23: Implementation Consultant, Audit, which asks for 3+ years leading financial statement audits including SOX testing, and Product Support Representative, posted 2026-12-22 (as of 2026-12-23).",
  "What decides this loop [inferred from JD]: careful setup and data migration. Engagement templates, user roles and permissions; importing trial balances and control matrices; mapping fields; QA before anything reaches the customer; building AI coding agents for repetitive setup (as of 2026-12-18).",
  "The one thing to practice: talk through a trial balance import. Fieldguide's help pages say the column headings must use the template's names (case does not matter, and a heading that does not match is a common import error), each account number must be unique, Fieldguide AI suggests a group from the firm's chart of accounts for each account for you to review, and a replaced trial balance keeps the mappings of accounts that are in both files (as of 2026-12-23, date read). Add your own checks: row counts, duplicates, totals that tie out.",
  "Biggest gap: no implementation title and no financial audit work; the form asked about audit experience (report 037). Honest answer: say both plainly, then show data migration and validation you have done, and what you learned about SOC 2 and financial audits for this interview.",
  "Why us: a $75M Series C in February 2026 and a fast run of AI agent launches in 2026 (Field Orchestrator, Field Financials, Fieldguide MCP, Field Auditor for SOX). Implementation analysts are the people who put those into firms' daily work."
 ],
 "steps": {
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
    "Not reported",
    "Not reported"
   ],
   [
    "SQL or Excel test",
    "Not reported at Fieldguide",
    "",
    "",
    "Not reported at Fieldguide"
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
  ]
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
    "tam-account"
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
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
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
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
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
    "audit-controls"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "crm-data",
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  }
 ]
};
