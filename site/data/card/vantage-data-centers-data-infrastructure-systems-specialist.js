// Written by tools/card-digest.js from career-data/interview-prep/vantage-data-centers-data-infrastructure-systems-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vantage-data-centers-data-infrastructure-systems-specialist"] = {
 "id": "vantage-data-centers-data-infrastructure-systems-specialist",
 "employer": "Vantage Data Centers",
 "title": "Data Infrastructure and Systems Specialist, NA",
 "tracker": 3,
 "score": "4.2",
 "status": "Applied",
 "job": "data-eng",
 "line": "an HR screen, the hiring manager, a technical interview with a case study, then three competency-based behavioral interviews on the values, over several months (1 analyst report); other roles report 3 to 4 conversations, and some candidates heard nothing after interviews.",
 "risk": "the 3+ years on PostgreSQL, MySQL, MariaDB or SQL Server is partial on your CV, and the recruiter screen can end on that question.",
 "first": [
  "sql",
  "dc-data",
  "reconcile"
 ],
 "short": [
  "What decides it: keeping power meter data correct from the building systems to each customer's monthly bill. That means SQL on large volumes of interval meter data, tracing a wrong number back through site meters, BMS and Ignition, the acquisition layers and PostgreSQL or SQL Server/Historian, approved fills for missing readings, safe schema changes through Liquibase and CI/CD, and mock bill checks for new buildings (as of 2026-12-15).",
  "The steps: the closest report, an analyst, had an HR screen, a manager interview, a technical interview with a case study, then three competency-based behavioral interviews (CBBI) over several months (September 2024) [candidate reports only]. The case content is not reported.",
  "The one exercise: \"Find the missing 15-minute readings for each meter in a billing month, then total each customer's energy.\" Build the expected list of intervals (generate_series in PostgreSQL), anti-join it to the readings, handle duplicates and the daylight saving days in March and November, and mark every filled value for the audit [inferred from JD].",
  "Biggest gap and answer: the database years are partial, Go and Java are missing, and Liquibase and Azure DevOps are partial (as of 2026-12-15). Give the dated history plainly, then go to depth: the SQL Server ETL and 20% warehouse gain at Yatta Ops, the validation checks, the lost-rows fix. Then: \"I have not written Go or Java; C# is my nearest typed language. For schema changes I have used Alembic, which works like Liquibase: an ordered list of changes and a table that records which ones ran.\"",
  "Values, by their names: Trust, Accountability, Respect and Agility (as of 2026-12-23). The posting adds \"We operate with No Ego and No Arrogance\" (as of 2026-12-15). Reported questions ask for a time you showed one value to solve a problem [candidate reports only].",
  "Site, pay and status: still open and taking applications on 2026-12-23, posted 2026-12-15; based in Denver (CO11), Ashburn VA (VA11), New Albany OH or Santa Clara CA, 3 days a week on site; $110,000 to $115,000 base plus bonus on Colorado data, which may vary by location (as of 2026-12-23). Ask whether the job can be based at Ashburn (VA11) and what the Virginia range is.",
  "Why Vantage: 40 campuses in 26 markets (as of 2026-12-23), and a $2 billion, 192 MW Stafford County campus (VA4) whose first building is due in late 2027 (as of 2025-11-06). Every new building needs its meters mapped and mock bills checked before billing starts, which is this job [inferred]."
 ],
 "steps": {
  "lead": "Typical: 3 to 4 conversations for most roles; several months for the analyst; one Critical Facility Engineer's process took 1 day. Several candidates heard nothing after interviews; in March 2025 Vantage told one it would improve its communication (as of 2026-12-23) [candidate reports only]. No algorithm round is reported for any Vantage role.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "HR or recruiter screen",
    "Phone; length not reported",
    "HR or a recruiter",
    "Background, site, pay, database years"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Likely a Business Operations or Utility Billing manager [inferred]",
    "How you find a wrong bill; the monthly cycle"
   ],
   [
    "Technical interview with a case study",
    "Not reported",
    "Not reported",
    "SQL on meter data, tracing faults, a schema change [inferred from JD]"
   ],
   [
    "Three CBBI interviews",
    "Behavioral; in one July 2024 loop, 4 people, 45 minutes per conversation",
    "Several interviewers",
    "The four values"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Could the job be based at the Ashburn campus (VA11)?\"",
  "\"Does the pay range differ for Virginia, since the posted $110,000 to $115,000 uses Colorado data?\"",
  "\"Where does meter data break most often today: at the site, in BMS or Ignition, in the acquisition layer, or in the database?\"",
  "\"Walk me through a monthly billing cycle: when readings close, when statements go out, and how mock bills are checked for a new building.\"",
  "\"How is Liquibase used here: who writes the changesets, how do they reach production through Azure DevOps, and how is a rollback done?\" Spare: \"How much of the automation is in Go or Java today, and what would you want done in the first 90 days?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ],
   "why": "interval data, totals and gaps."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile",
    "quality"
   ],
   "why": "a bill against the readings; complete, unique, in-range data."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "loads that can run twice, late rows."
  },
  {
   "tier": "more",
   "ids": [
    "db-change",
    "db-slow"
   ],
   "why": "changes with a way back; a year of interval data."
  },
  {
   "tier": "more",
   "ids": [
    "db-release"
   ],
   "why": "Liquibase changesets, the tracking and lock tables, contexts, rollback and checksums, and a database release through a pipeline."
  },
  {
   "tier": "more",
   "ids": [
    "scripts",
    "method"
   ],
   "why": "Python and Bash jobs that fail safely; root cause across layers."
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ],
   "why": "intermediate to advanced Excel is required."
  },
  {
   "tier": "more",
   "ids": [
    "worktools",
    "langs"
   ],
   "why": "Liquibase and Azure DevOps; Go basics."
  },
  {
   "tier": "more",
   "ids": [
    "dc-power",
    "dc-basics"
   ],
   "why": "where meters sit between the utility and the rack; how customers pay for power."
  },
  {
   "tier": "more",
   "ids": [
    "dc-data"
   ],
   "why": "interval meter data and its gaps, meter tags, Ignition and historians, and the checks before a bill goes out."
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ],
   "why": "the guide's Vantage line (meter readings turned into monthly power bills) and Dominion's GS-5 minimum demand charges from 2027, which bill reserved power even when it goes unused, for \"What do you know about our industry?\" (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "project",
    "recruiter",
    "why"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "monitoring",
    "pipeline",
    "git",
    "azure",
    "incident",
    "postmortem",
    "writing"
   ],
   "why": "Python, watching the data pipelines, CI/CD and GitHub, Azure Data Lake, critical incidents and their root causes, and CoreDB documentation are all named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "dc-capacity",
    "dc-build",
    "rounds-dc",
    "rounds-data",
    "db-server",
    "db-locks",
    "db-connect",
    "model",
    "linux-logs",
    "explain",
    "limit",
    "questions",
    "hire-pay"
   ],
   "why": "."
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
  "The colocation provider's side of billing: the monthly cycle, the customer's statement, and mock bills when a new customer is commissioned. The site teaches how meter readings become a bill, the mock bill check before release, flat-rate against metered pricing, and what Dominion bills a large site.",
  "Tracing data lineage from a source meter tag to the bill, to find a gap or a wrong mapping. Named in the posting; the site gives lineage a few lines."
 ]
};
