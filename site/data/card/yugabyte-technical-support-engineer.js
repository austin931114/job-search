// Written by tools/card-digest.js from career-data/interview-prep/yugabyte-technical-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["yugabyte-technical-support-engineer"] = {
 "id": "yugabyte-technical-support-engineer",
 "employer": "Yugabyte",
 "title": "Technical Support Engineer",
 "tracker": 7,
 "score": "4.3",
 "status": "Applied",
 "job": "support",
 "line": "recruiter screen, a behavioral or hiring manager talk, one or two troubleshooting rounds, perhaps a written exercise, then a support leader or executive; about 4 to 5 rounds; Yugabyte says it replies in 7 to 14 business days and decides within 14.",
 "risk": "on-call and weekend work are possible, not settled: the current posting says Monday to Friday, but the 2025 US posting for this title required a global rotation with weekend support.",
 "first": [
  "method",
  "writing",
  "db-copies"
 ],
 "short": [
  "What decides this job: methodical troubleshooting you can write down. The posting asks you to read logs, run queries, trace replication issues, find the root cause and not just the fix, and write notes every time: what you found, what you tried, what you plan next (as of 2026-12-23).",
  "The one exercise to practice [inferred from JD]: \"Replication lag is climbing on one node.\" Ask which tablets and where their leaders are; when disk and CPU look fine, check the network between nodes, clock skew and compaction; when the customer will not allow a restart, decide what you can still do; then write the escalation for database engineering. Say each step out loud, then write the note.",
  "Know the product's shape, not its code: a PostgreSQL 15 based query layer (YSQL, plus Cassandra-style YCQL) on DocDB, which splits tables into tablets, replicates each tablet with Raft (one leader, a majority to commit) and orders transactions with hybrid logical clocks (as of 2026-12-23; to). The study site has none of this.",
  "Biggest gap and the answer: no support title and no distributed database work. The posting accepts a technical background in any discipline and treats support experience as a plus. \"My titles were engineering. I have worked in PostgreSQL and SQL Server and run Kubernetes services with logging and metrics, and I write down what I found, what I tried and what comes next.\"",
  "Hours, place and pay: remote in the Americas, Central Time preferred, Monday to Friday, with overnight issues handed to offshore teams; USD 90,000 to 120,000, which includes variable pay for some roles, so ask for the base (as of 2026-12-23). On-call is possible, not probable: the 2025 US posting required a global rotation with after-hours and weekend support (as of 2025-11-19), and the live India posting names one (as of 2026-09-03). Built In's machine-written summary of the current posting mentions weekends, but Yugabyte's own text does not (as of 2026-12-23). Ask the recruiter in the first call.",
  "Timed coding: Yugabyte's engineering and testing loops in India use HackerRank and LeetCode-hard problems (2025) [candidate reports only]; for US support there are no reports either way. Ask; if the recruiter names a test, practice easy and medium problems.",
  "Why Yugabyte: support engineers are the incident commanders, run customer calls and write escalations straight to database engineering (as of 2026-12-23), and the company reports its strongest first half yet in 2026 (company claim, as of 2026-09-17)."
 ],
 "steps": {
  "lead": "Typical: about 4 to 8 weeks from application, by arithmetic on Yugabyte's own numbers (as of 2026-12-23), not from a report. Rounds are inferred from the 2021 support report, the Cockroach Labs peer and the posting. Not re-read: Glassdoor's average for all Yugabyte roles, 26 days from 33 interviews (as of 2026-10-18), and a 2026 peer loop of a screen, the hiring manager, two technical rounds and a director.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Call",
    "Recruiter",
    "Motivation, hours, pay, on-call"
   ],
   [
    "Behavioral or hiring manager",
    "Video",
    "Support manager [inferred]",
    "Ownership, asking for help, notes"
   ],
   [
    "Troubleshooting, 1 or 2 rounds",
    "Video; a live lab is not reported",
    "Support engineers [inferred]",
    "Logs, find and grep, SQL, replication, certificates"
   ],
   [
    "Written exercise, maybe",
    "Unconfirmed; peer: 3 SQL support questions",
    "None during the work",
    "Notes, an escalation, SQL"
   ],
   [
    "Final",
    "Not reported",
    "A support leader or executive [inferred]",
    "Fit, judgment"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The posting says Monday to Friday with overnight hand-offs, but the 2025 US posting asked for a global on-call rotation with weekend support. Does this seat join a rotation today, how often, and is it paid?",
  "The range includes variable pay for some roles. Is this one, and what is the base?",
  "What makes a CE that database engineering acts on at once, and what does a strong handover note look like here?",
  "Which deployments make most of the queue (Anywhere, Aeon or open source), and how much is migrations, such as Voyager moves off Oracle or upgrades to PostgreSQL 15?",
  "With 2026.1, AMP and Meko out this year, what new tickets is the team seeing, and how is support trained on them? Backup: when does a new hire first take a Severity One case or run an incident channel?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "method",
    "rounds-support"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "reply"
   ],
   "why": "notes, handovers to offshore teams, escalations."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "support engineers here are incident commanders. The site says the lead does not debug; here the lead also investigates."
  },
  {
   "tier": "more",
   "ids": [
    "db-copies",
    "db-slow",
    "db-connect",
    "sql"
   ],
   "why": "replication lag, PostgreSQL plans (YSQL reuses PostgreSQL's query layer), connection tickets."
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs",
    "linux-short",
    "tls"
   ],
   "why": "find, grep, large logs, expiring certificates."
  },
  {
   "tier": "more",
   "ids": [
    "code-read",
    "stories",
    "why"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it names Yugabyte, with NRR and GRR medians for \"What do you know about our industry?\"."
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ],
   "why": "the range includes variable pay for some roles, so ask for the base."
  },
  {
   "tier": "less",
   "ids": [
    "db-locks",
    "db-change",
    "db-products",
    "db-choose",
    "db-server",
    "disk",
    "load",
    "process"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "k8s-bad",
    "survive",
    "net-short",
    "tcp",
    "linux-net",
    "firewalls",
    "aws-core"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-intro",
    "hire-fit",
    "hire-auth"
   ],
   "why": "(the H-1B paragraph)."
  },
  {
   "tier": "less",
   "ids": [
    "postmortem",
    "angry",
    "explain",
    "roleplay",
    "scripts",
    "recruiter",
    "limit",
    "questions",
    "offer"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle",
    "oa-code"
   ],
   "why": "no reports either way for US support; one light session, more if the recruiter names HackerRank."
  }
 ],
 "missing": [
  "Raft and quorum: each tablet is copied to as many nodes as the replication factor; one leader serves consistent reads and writes; a write is complete once a majority has it. Leaderless and under-replicated tablets show up in the pre-checks. The site has quorums only in Cassandra's form (`db-copies`), and Raft only as the base of Kafka's KRaft.",
  "Sharding and tablets: hash sharding spreads rows over at most 64K tablets; range sharding keeps key order and splits as data grows. The site covers hashed and growing shard keys for MongoDB only (`db-choose`).",
  "Time: hybrid logical clocks order transactions; clock skew can cause a read restart error; the three isolation levels match PostgreSQL's.",
  "Cross-region replication: xCluster (asynchronous, one or two directions), read replicas and CDC. Read replicas (`db-copies`) and CDC (`pipes`) are on the site only in general form.",
  "Vendor support mechanics: severity levels (2021 agreement, older source, the only one found: Severity One is production down, a 1-hour response and round-the-clock effort); support bundles, an archive per universe with master and tablet server logs, `.out` and `.err` files, flags and metrics, kept ten days by default."
 ]
};
