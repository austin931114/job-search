// Written by tools/card-digest.js from career-data/interview-prep/singlestore-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["singlestore-support-engineer"] = {
 "id": "singlestore-support-engineer",
 "employer": "SingleStore",
 "title": "Support Engineer",
 "tracker": 11,
 "score": "4.0",
 "status": "Applied",
 "job": "support",
 "line": "recruiter screen, a written assignment or sample tickets, 2 to 3 technical conversations with support engineers (one may be hands-on or a role play), then the hiring manager and sometimes a vice president; 5 to 6 interviews over 4 to 9 weeks [candidate reports only].",
 "risk": "the posting wants 4+ years of advanced customer-facing support plus database internals and memory allocators, and the hours are noon to 9 PM Eastern, with on-call in earlier postings.",
 "first": [
  "db-slow",
  "db-server",
  "method"
 ],
 "short": [
  "What decides this job: the posting says it leans further toward engineering than typical support: database internals, memory allocators, Linux host configuration and SQL query behavior (as of 2026-12-23). The rounds test that with sample tickets, live troubleshooting and a role play (2017 to 2023) [candidate reports only].",
  "The one exercise to practice: explore an unfamiliar system out loud. Support candidates got situations meant to be unfamiliar, worked through with the interviewer, and one 2019 interview ran on servers SingleStore provided; 2024 to 2026 engineering candidates got an unknown code base on a remote machine [candidate reports only]. Find the logs, grep the error, read the config, check memory, disk I/O and network, and say what each check rules out.",
  "The database chain to rehearse [inferred from JD]: a query got slow after a big load; read the plan; rows move between leaves, so why; which shard key stops that, at what cost; the customer cannot change the schema this week.",
  "Biggest gaps: no support title against \"4+ years\", and MySQL and database internals. Answer: \"My titles were engineering, but I built support tooling and debugged data problems for users. I have run PostgreSQL and SQL Server in production, and I have studied how SingleStore splits data across leaves and why a bad shard key causes skew.\"",
  "Decide on the hours first: the job is remote in the US at $90,000 to $130,000 base, Monday to Friday, 9 AM to 6 PM Pacific, which is noon to 9 PM Eastern (as of 2026-12-23). Earlier SingleStore support postings had an on-call rotation that could include weekends and holidays (as of 2026-04-09, when the last one was removed); the current one does not mention on-call. Ask in the first call.",
  "No timed algorithm test is reported for support (2017 to 2023), but one candidate wrote a Lua script to find an error across several log files [candidate reports only]. No reports either way since 2023; ask the recruiter.",
  "Why SingleStore: Vector Capital's growth buyout closed on 2025-10-16 and CEO Raj Verma stayed; cloud is more than 35% of ARR, and its net new ARR grew more than 80% (as of 2025-09-04). Support sits on the front line of a product that is moving to the cloud and to AI features."
 ],
 "steps": {
  "lead": "Typical: 5 to 6 interviews over 4 to 9 weeks (2017 to 2023) [candidate reports only]. Not re-read: 4 weeks in 2017, 2019 and 2023, about 2 months for a 2018 Customer Support Engineer, and Glassdoor's average for all roles, 23 days from 140 interviews (as of 2026-11-07).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter call, or the hiring manager",
    "Call",
    "Recruiter or hiring manager",
    "Support years, hours, on-call, pay"
   ],
   [
    "Take-home or sample tickets",
    "By email (2017); with specific instructions (2023); length not reported",
    "None during the work",
    "Written answers, reading a cluster report"
   ],
   [
    "Technical rounds, 2 to 3",
    "Video [inferred]; once on servers SingleStore provided (2019)",
    "Support engineers",
    "Databases, Linux, performance tuning, distributed systems"
   ],
   [
    "Customer simulation or role play",
    "Its own round or inside a technical round",
    "Support engineers",
    "Calm, facts, updates, no guessing"
   ],
   [
    "Hiring manager",
    "Phone or video",
    "Support manager",
    "Ownership, depth on the posting's must-haves"
   ],
   [
    "Vice president, maybe",
    "Video",
    "A vice president",
    "Fit"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Earlier support postings mentioned an on-call rotation that can include weekends and holidays. Is this seat on one, how often, and how is it paid or given back?",
  "The hours are 9 to 6 Pacific. How does the US team split coverage with other regions, and is an earlier start possible on Eastern time?",
  "Cloud is more than a third of ARR. What share of tickets comes from Helios versus Self-Managed, and how many customers run the Kubernetes Operator?",
  "When does a ticket go to query performance engineering or the infrastructure SREs, and what must a bug report hold before they accept it?",
  "Since version 10 and the AI features shipped, what new tickets has the team seen, and how does a new engineer learn internals such as memory allocation in the first 90 days?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "db-slow",
    "db-server"
   ],
   "why": "query tuning, disks and memory under a database."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "SQL query optimization is required in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "code-read"
   ],
   "why": "unfamiliar systems and SingleStore's code base."
  },
  {
   "tier": "more",
   "ids": [
    "load",
    "linux-logs",
    "disk",
    "net-tools"
   ],
   "why": "memory, large logs, disk I/O and throughput (iperf3), all hands-on."
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "k8s-bad",
    "process"
   ],
   "why": "a solid Kubernetes and system administration skill set is required."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "roleplay",
    "rounds-support"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "scripts"
   ],
   "why": "take-homes in the 2017, 2018, 2019 and 2023 support loops, and script tasks in 2017 and 2018; the posting asks for Python, Bash or Go."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "why support after engineering titles, against the posting's 4+ years."
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
   ],
   "why": "the base for row and column storage."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it names SingleStore, and its NRR and GRR medians set SingleStore's 114% and 95% in context."
  },
  {
   "tier": "more",
   "ids": [
    "distsql"
   ],
   "why": "aggregators, leaves, shard keys and skew, rowstore against columnstore, and reading EXPLAIN and PROFILE for rows moving between leaves."
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "incident",
    "explain",
    "aws-core",
    "survive"
   ],
   "why": "email and live support, critical outages, plain explanations for many kinds of users, AWS or Google Cloud, and removing single points of failure are all named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "db-copies",
    "db-change",
    "db-products",
    "db-locks",
    "db-connect"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "k8s-self"
   ],
   "why": "custom resources and the controller behind an operator, the way a database runs on Kubernetes."
  },
  {
   "tier": "less",
   "ids": [
    "stream",
    "linux-net",
    "linux-inside"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "angry",
    "design-cloud",
    "design-blocks",
    "recruiter",
    "hire-manager",
    "why",
    "stories",
    "questions",
    "offer",
    "limit"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for support since 2023; one light session."
  }
 ],
 "missing": [
  "Database memory and allocators: memory limits, and a leaf that runs out of memory. The site says only that rowstore tables live in memory, and names version 10's view of the largest memory users.",
  "Native ingest pipelines: CREATE PIPELINE from Kafka or S3, then START PIPELINE, and a pipeline that stalls.",
  "A database run on Kubernetes by an operator: its volumes and upgrades. The site explains custom resources and the controller behind an operator."
 ]
};
