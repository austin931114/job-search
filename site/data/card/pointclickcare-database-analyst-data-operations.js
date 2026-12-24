// Written by tools/card-digest.js from career-data/interview-prep/pointclickcare-database-analyst-data-operations.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["pointclickcare-database-analyst-data-operations"] = {
 "id": "pointclickcare-database-analyst-data-operations",
 "employer": "PointClickCare",
 "title": "Database Analyst, Data Operations (SQL Server)",
 "tracker": 157,
 "score": "4.0",
 "status": "Applied",
 "job": "data-analyst",
 "line": "not published; Database Analyst reports describe an HR phone screen, a SQL test and a hiring manager round on past work, and recent reports for other roles describe 3 to 4 rounds ending with a director or manager talk; Glassdoor estimates about 20 days on average [candidate reports only].",
 "risk": "two required screening questions ask your years writing SQL in Microsoft SQL Server (less than 3, or 3+) and whether you have changed live production data with SQL scripts; your CV names SQL Server at one employer, and the core of the job (transaction-safe production data fixes) is not described in your CV, so a SQL test will decide it (as of 2026-12-23).",
 "first": [
  "sql",
  "db-locks",
  "db-change",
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
  "lead": "Typical: 3 to 4 rounds; Glassdoor estimates about 20 days on average from few reviews, a 2025 co-op process took about 3 weeks, and one 2024 candidate reached a sixth round (as of 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
    "sql"
   ],
   "why": "hand-written SQL from a schema, with joins, functions and keys."
  },
  {
   "tier": "more",
   "ids": [
    "db-locks"
   ],
   "why": "transactions, rollback and blocking during big changes; the database guide covers SQL Server isolation levels."
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ],
   "why": "large changes and batches."
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "reconcile"
   ],
   "why": "validating before and after."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "imports for implementations, half-finished loads, reruns that are safe to repeat."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "tracing screens to tables in a large schema."
  },
  {
   "tier": "more",
   "ids": [
    "code-read",
    "aidata"
   ],
   "why": "scripts from teammates, Git or AI tools."
  },
  {
   "tier": "more",
   "ids": [
    "explain",
    "advise",
    "reply"
   ],
   "why": "the consultant role, notes, due dates and updates."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "patient data in tickets and logs."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "the EHR, clinical and billing data rules behind what the posting prefers; nothing on skilled nursing."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "a SQL test is in every database report found."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start",
    "oa-code"
   ],
   "why": "in case the SQL test arrives as a timed online test; no reports either way on its platform."
  },
  {
   "tier": "less",
   "ids": [
    "incident",
    "postmortem"
   ],
   "why": "the shared on-call rotation."
  },
  {
   "tier": "less",
   "ids": [
    "db-slow",
    "db-server"
   ],
   "why": "a slow fix script, and the server under it."
  },
  {
   "tier": "less",
   "ids": [
    "git",
    "scripts"
   ],
   "why": "Git, Bash or PowerShell are preferred."
  },
  {
   "tier": "less",
   "ids": [
    "onboarding"
   ],
   "why": "imports for new customers."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data",
    "stories",
    "why"
   ],
   "why": "."
  }
 ],
 "missing": [
  "SQL Server error handling for data fixes: `SET XACT_ABORT`, `TRY...CATCH`, `THROW`, `XACT_STATE` and `@@TRANCOUNT`. None appears; the database guide's rollback text is not specific to SQL Server.",
  "Backing up and auditing changed rows: `SELECT INTO` a holding table, `OUTPUT deleted.* INTO` an audit table, counts before and after.",
  "Batched large changes in SQL Server: `TOP (n)` loops, log growth, lock escalation. The site's batch text covers loads, not change scripts.",
  "Skilled nursing and senior living data: residents, census, MDS 3.0 assessments, PDPM billing, long-term and post-acute care.",
  "SSIS and SSRS (low priority): the posting does not name them, but the 2016 to 2017 tests did, so know what they are (SSIS moves and transforms data; SSRS builds reports)."
 ]
};
