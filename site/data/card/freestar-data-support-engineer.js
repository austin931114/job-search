// Written by tools/card-digest.js from career-data/interview-prep/freestar-data-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["freestar-data-support-engineer"] = {
 "first": [
  "reconcile",
  "sql",
  "warehouse"
 ],
 "market": "market-freestar",
 "short": [
  "What decides this loop [inferred from JD]: can you take a revenue number in a dashboard, trace it back to raw feeds and pipeline jobs, find why it is wrong, late or disputed, and write up what is confirmed and what is not. Advanced SQL, ideally in BigQuery, is the first requirement (as of 2026-12-16).",
  "Is there a SQL test? No source says. The posting's list (window functions, deduplication, join grain and fan-out, cost-aware querying of partitioned tables) is specific enough to prepare for a live SQL exercise, as report 045 also judged [inferred from JD].",
  "The one case to practice: \"Yesterday's revenue in our dashboard is 4% below a partner's report.\" Align date range, time zone, currency and the revenue definition; compare at the lowest shared grain; check that day's pipeline run; look for duplicates and fan-out; then write it up. Google says gaps of up to 20% are common for third-party ad tags (as of 2026-12-23, date read).",
  "Biggest gaps: Airflow, finance reconciliation and ad tech (report 045). Honest answer: Airflow is new on paper but you read and debug Python pipeline code; ad tech is listed as \"can be learned on the job\" (as of 2026-12-16); reconciliation is the same root cause method with money attached.",
  "Know the news: Stagwell bought Freestar on 2026-10-23 and announced it on 2026-10-26, kept all employees and leaders, and plans to use Freestar's inventory and data to help train its agentic \"Media Machine\". Trustworthy data is now worth even more.",
  "The application asked whether you completed the Culture Index Survey (as of 2026-12-18). It is a self-report survey of work traits, not a test of ability (as of 2026-12-23, date read); answer it honestly, nothing to study."
 ],
 "steps": {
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
  ]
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
   ]
  },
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
    "warehouse"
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
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read",
    "code-data"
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
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "api",
    "looker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-freestar"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support",
    "stories",
    "why",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-self"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ]
  }
 ]
};
