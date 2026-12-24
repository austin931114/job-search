// Written by tools/card-digest.js from career-data/interview-prep/freestar-data-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["freestar-data-support-engineer"] = {
 "id": "freestar-data-support-engineer",
 "employer": "Freestar",
 "title": "Data Support Engineer",
 "tracker": 45,
 "score": "4.2",
 "status": "Applied",
 "job": "support",
 "line": "HR screen, written assignment and final interview, 3 steps over about 4 weeks [candidate reports only, one marketing report, March 2025]; for this job also the Culture Index Survey the form asks about, and most likely a SQL or technical round [inferred from JD].",
 "risk": "Airflow, finance reconciliation and ad tech are new on paper (report 045), and no source says how SQL is tested, so prepare for a live SQL exercise.",
 "first": [
  "reconcile",
  "sql",
  "warehouse"
 ],
 "short": [
  "What decides this loop [inferred from JD]: can you take a revenue number in a dashboard, trace it back to raw feeds and pipeline jobs, find why it is wrong, late or disputed, and write up what is confirmed and what is not. Advanced SQL, ideally in BigQuery, is the first requirement (as of 2026-12-16).",
  "Is there a SQL test? No source says. The posting's list (window functions, deduplication, join grain and fan-out, cost-aware querying of partitioned tables) is specific enough to prepare for a live SQL exercise, as report 045 also judged [inferred from JD].",
  "The one case to practice: \"Yesterday's revenue in our dashboard is 4% below a partner's report.\" Align date range, time zone, currency and the revenue definition; compare at the lowest shared grain; check that day's pipeline run; look for duplicates and fan-out; then write it up. Google says gaps of up to 20% are common for third-party ad tags (as of 2026-12-23, date read).",
  "Biggest gaps: Airflow, finance reconciliation and ad tech (report 045). Honest answer: Airflow is new on paper but you read and debug Python pipeline code; ad tech is listed as \"can be learned on the job\" (as of 2026-12-16); reconciliation is the same root cause method with money attached.",
  "Know the news: Stagwell bought Freestar on 2026-10-23 and announced it on 2026-10-26, kept all employees and leaders, and plans to use Freestar's inventory and data to help train its agentic \"Media Machine\". Trustworthy data is now worth even more.",
  "The application asked whether you completed the Culture Index Survey (as of 2026-12-18). It is a self-report survey of work traits, not a test of ability (as of 2026-12-23, date read); answer it honestly, nothing to study."
 ],
 "steps": {
  "lead": "Typical: 3 steps (screen, written assignment, final interview), about 4 weeks, from one marketing report (March 2025) [candidate reports only, 1 of 4]. No report covers a data role; the steps below come from marketing, account manager and screening reports, the form, and the posting.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "HR screen",
    "Call; described as relaxed (2025) and friendly (2026)",
    "HR or recruiter",
    "Background and fit"
   ],
   [
    "Culture Index Survey",
    "Online self-report survey; when it comes is not reported",
    "None",
    "Work traits"
   ],
   [
    "Technical or SQL round",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Written assignment",
    "Reported for a marketing role, between the screen and the final (2025)",
    "",
    "Not reported for data roles"
   ],
   [
    "Final interview",
    "Reported for a marketing role (2025)",
    "Not reported",
    "Not reported"
   ]
  ],
  "notes": []
 },
 "ask": [
  "After the Stagwell deal, will Freestar's revenue data feed Stagwell's Media Machine, and does that change what DSE checks, or how fast?",
  "Which discrepancies take the team the most time today: partner feeds against our numbers, mapping gaps, or late pipeline runs?",
  "pubOS has unified analytics. Does DSE own the lineage behind those numbers, and where is it documented?",
  "At month end, which reconciliations does DSE run with Finance, and what size of gap is accepted with a partner?",
  "How does the team use Claude Code day to day, and what is the rule for checking a number before it goes to Finance?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "the heart of the job."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ],
   "why": "window functions, deduplication, join grain and fan-out."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "BigQuery partitions and bytes scanned."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "Airflow runs, late rows and backfills."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "validating data before stakeholders find problems."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "root cause investigation."
  },
  {
   "tier": "more",
   "ids": [
    "code-read",
    "code-data"
   ],
   "why": "reading DAG code and Python scripts."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "explain"
   ],
   "why": "root cause write-ups for non-technical readers."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "Claude Code with checked output is required."
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "api",
    "looker"
   ],
   "why": "data modeling, third-party API pulls and a BI tool are named."
  },
  {
   "tier": "more",
   "ids": [
    "adtech"
   ],
   "why": "the posting names ad tech, and every ticket is about ad revenue."
  },
  {
   "tier": "more",
   "ids": [
    "market-freestar"
   ],
   "why": "how the revenue share and the month-end money flow work, from partner estimates to the publisher payout; month-end reconciliation is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ],
   "why": "BigQuery and Dataflow are named."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "dbt-style data modeling is named as a nice-to-have."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support",
    "stories",
    "why",
    "questions"
   ],
   "why": "; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-ad"
   ],
   "why": "for \"why Freestar\": who keeps how much of an ad dollar, the Google case and the Stagwell deal."
  },
  {
   "tier": "less",
   "ids": [
    "oa-self"
   ],
   "why": "the Culture Index Survey that the application asked about."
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
  "Data lineage as a duty: a current map of how each number moves from a partner's raw feed to the final revenue. The site gives lineage a few lines.",
  "A worked month-end reconciliation with partners, step by step from each partner's estimate to its final invoice and the publisher payout. The site teaches the method on other data."
 ],
 "market": "market-freestar"
};
