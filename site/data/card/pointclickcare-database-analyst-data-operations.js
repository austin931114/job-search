// Written by tools/card-digest.js from career-data/interview-prep/pointclickcare-database-analyst-data-operations.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["pointclickcare-database-analyst-data-operations"] = {
 "first": [
  "sql",
  "db-change",
  "db-locks",
  "quality"
 ],
 "short": [
  "What decides it: safe production data changes in SQL Server. The posting asks for set-based inserts, updates and deletes across many related tables, transactions and error handling so a failed change rolls back cleanly, backups and validation before and after, and batches for large changes; also tracing screens to tables, and understanding any script, \"whether from a teammate, Git, or an AI tool\" (as of 2026-12-22).",
  "How they test: every Database Analyst report found includes a SQL test: SQL written from the database diagrams provided, \"tricky\" SQL functions, keys in live coding; tests in 2016 and 2017 added SSIS and SSRS; a 2023 Junior DBA interview was half behavioral and half SQL coding (as of 2026-12-23) [candidate reports only; older]. Whether today's test is timed, a take-home or live: no current reports.",
  "The one exercise to practice: a SQL Server data fix, by hand, until it is automatic: count the target rows; copy them into a backup table with `SELECT INTO`; `SET XACT_ABORT ON`, then `BEGIN TRY` and `BEGIN TRAN`; make the change with `OUTPUT deleted.*, inserted.*` into an audit table; compare the row count with your scope check and roll back on a mismatch; `COMMIT`; in `BEGIN CATCH`, roll back if `@@TRANCOUNT > 0`, then `THROW`. For a large change, run the same inside a `TOP (n)` batch loop that commits each batch until no rows are left.",
  "Why each line matters: with `XACT_ABORT ON` a run-time error rolls back the whole transaction, while the default `OFF` can roll back only the failing statement and let earlier changes commit; `THROW` honors the setting and `RAISERROR` does not (as of 2026-09-21). `TRY...CATCH` does not catch compile errors. Rows returned by `OUTPUT` are not proof the change committed (as of 2026-11-02).",
  "Biggest gap: SQL Server appears at one employer (Yatta Ops: ETL pipelines and a 20% warehouse performance gain), and data-fix scripts, healthcare data and formal on-call are not in your CV (as of 2026-12-23). When asked about SQL Server years or live production changes (both required form questions), be specific about where you wrote it and what you built, keep it consistent with your application, and let the test prove the rest.",
  "Why PointClickCare: the team calls itself \"a small, experienced team: many of us have spent more than a decade here\" and keeps Senior Care and Senior Living customers' data \"accurate and moving\"; the company says more than 30,000 provider organizations trust it and launched AI products in 2026 such as Advisor Suite (2026-06-02). Pay is posted at $84,300 to $105,400, \"Remote - US\", with a shared on-call rotation (as of 2026-12-22)."
 ],
 "steps": {
  "rows": [
   [
    "Application",
    "Lever form with two required questions: years writing SQL in SQL Server (less than 3, or 3+), and whether you have changed live production data with SQL scripts (yes or no); hCaptcha",
    "Nobody",
    "SQL Server depth"
   ],
   [
    "HR phone screen",
    "Phone; basic SQL questions in one report",
    "A recruiter",
    "Background, basic SQL"
   ],
   [
    "SQL test",
    "Written SQL from database diagrams, functions, keys; older tests also SSIS, SSRS and VB.net",
    "Not stated",
    "Hand-written SQL"
   ],
   [
    "Hiring manager",
    "Past work; in one report the SQL task sat in this round",
    "Probably a Data Operations manager",
    "Past database work, reasoning"
   ],
   [
    "Director talk",
    "30 minutes (software role, August 2025)",
    "A director",
    "Fit"
   ]
  ]
 },
 "ask": [
  "What share of the work is implementation imports and what share is escalated fixes, and how is it assigned?",
  "What does peer review look like for a higher-risk script, and what counts as higher risk?",
  "How does the on-call rotation work: how often, what hours, and what usually pages you?",
  "Which AI tools does the team use for investigation and scripting, and what are the rules for running AI-written SQL?",
  "What is in the library of standard solutions today, and which common requests do you want automated?",
  "Spare: how do the new AI products, such as Advisor Suite, change the data requests you get?"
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
    "db-locks"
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
    "quality",
    "reconcile"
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
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read",
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "explain",
    "angry",
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hc-plans"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "git",
    "scripts"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start",
    "oa-code"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "postmortem"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "db-slow",
    "db-server"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data",
    "stories",
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "powerbi"
   ]
  }
 ]
};
