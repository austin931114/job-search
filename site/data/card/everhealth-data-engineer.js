// Written by tools/card-digest.js from career-data/interview-prep/everhealth-data-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["everhealth-data-engineer"] = {
 "id": "everhealth-data-engineer",
 "employer": "EverHealth (EverCommerce)",
 "title": "Data Engineer (Remote, US) (R-106798)",
 "tracker": 106,
 "score": "3.7",
 "status": "Applied",
 "job": "data-eng",
 "line": "a recruiter or hiring manager screen, a team fit talk, then coding (live pair coding or a take-home) and a technical round, sometimes a final with a senior leader: 2 to 4 conversations in all [candidate reports only, 4 of 8, from DrChrono and EverCommerce software roles, none for data engineers]; time to offer not reported for 2025 or 2026.",
 "risk": "the posting asks for 5 to 7 years, calls the job \"mid to Sr. level\", and names AWS Glue and healthcare data (EHR, HL7, FHIR, claims) that you have not used (report 106).",
 "first": [
  "pipes",
  "sql",
  "db-slow"
 ],
 "short": [
  "What decides this loop [inferred from JD]: whether you can own the intake of a new clinic's data from end to end, with AI agents writing much of the code under a written spec. The team is DrChrono's ETL team; it is overhauling the pipelines used mainly to bring in data for new clients, with Claude Code, AgentCore, Python and SQL, AWS Glue and MariaDB (as of 2026-12-18).",
  "The one thing to practice: design the load for a new practice's export. DrChrono says practices send CSV, XLS or TXT files, plus XML or C-CDA for demographics, medications, allergies and problems; billing data cannot be imported; patients who match on first name, last name and date of birth are skipped by default; and an import cannot be undone (as of 2025-01-14). Show a design that can run twice without harm, a rejects report for the practice, and counts checked against the source before anything is final.",
  "Coding: DrChrono software engineers report a take-home, live pair coding and a coding interview (as of 2022 and 2025, one undated) [candidate reports only, DrChrono reports, 3 of 8]; no reports either way for data engineers. Practice timed SQL and a small Python clean-up job that you explain as you go.",
  "Biggest gap: the posting asks for 5 to 7 years, calls the job \"mid to Sr. level\", and names AWS Glue and healthcare data (EHR, HL7, FHIR, claims) that you have not used (report 106). Honest answer: say so, then lead with the AI-native part, which few data engineers have: Claude Code with specs, a tool-calling agent with human approval, an MCP server, plus ETL and data quality results (report 106).",
  "Why us: DrChrono handled more than 27.9 million appointments and $5.69 billion in claims in the past 12 months, and its new AI front desk, FrontOffice+, books straight into the DrChrono scheduler, with general availability in early 2027 (as of 2026-12-10). Those features need clean patient and schedule data from day one [inferred]."
 ],
 "steps": {
  "lead": "Typical: not published. Four reports describe 2 to 4 conversations, sometimes with a take-home or an assessment (3 DrChrono reports and 1 EverCommerce report; as of 2026-12-23, date read) [candidate reports only, 4 of 8]. Time to offer: not reported for 2025 or 2026; one DrChrono rejection came 2 days after the final round (as of 2026-12-23, date read) [candidate reports only, 1 of 8]. Glassdoor's EverCommerce page, for all roles and read as a search summary, lists phone interviews in 36%, one-on-one interviews in 28% and a skills test in 13% of 68 interviews (as of 2026-12-23). No report covers data engineers; the rows come from software engineer reports.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter or manager screen",
    "Phone or video; length not reported",
    "Recruiter; in one DrChrono report, the hiring manager first",
    "Fit, years, pay"
   ],
   [
    "Team fit or culture interview",
    "30 minutes (2022); a \"cultural interview\" (2025)",
    "Team members",
    "Behavior and team fit"
   ],
   [
    "Coding round",
    "1 hour of live pair coding (2022); a coding interview (2025); platform not reported",
    "Engineers",
    "Coding"
   ],
   [
    "Take-home",
    "A take-home coding challenge (Senior Software Engineer, date not shown); an older web app project of about 10 days",
    "Not reported",
    "Working code"
   ],
   [
    "Technical round",
    "2 engineers (DrChrono); one technical assessment (EverCommerce); details not reported",
    "Engineers",
    "Not reported"
   ],
   [
    "Final with a senior leader",
    "A senior vice president (DrChrono Senior Software Engineer)",
    "Senior leader",
    "Not reported"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The overhaul is mainly for new-client intake. What does a new practice's data look like when it arrives today, and which step fails most often?",
  "Imports cannot be undone today. Is a safe way to reverse a load part of the new design?",
  "What does a spec look like on this team, and how do you review what Claude Code or AgentCore writes before it touches patient data?",
  "FrontOffice+ and EverHealth Scribe both rely on clean schedule and patient data. Which data does this team owe them?",
  "With a new CTO and an interim EverHealth leader, how settled is the ETL team's plan for 2027?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "the core of the job; loads that can run twice without harm."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more",
    "db-slow"
   ],
   "why": "strong SQL and tuning on large datasets are required."
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "reconcile"
   ],
   "why": "validation, monitoring, and checking a load against its source."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "star schema and normalization are required."
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ],
   "why": "migrations are named."
  },
  {
   "tier": "more",
   "ids": [
    "legacy-move"
   ],
   "why": "the likely design question: a new practice's export from its old EHR, two patients who share a name and a date of birth, and an import that cannot be undone."
  },
  {
   "tier": "more",
   "ids": [
    "design-how",
    "design-connect"
   ],
   "why": "designing intake from EHRs and third-party APIs."
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data",
    "code-data"
   ],
   "why": "take-homes and live coding are reported for DrChrono engineers."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "HIPAA, FHIR resources and EHR data are named."
  },
  {
   "tier": "more",
   "ids": [
    "hc-exchange"
   ],
   "why": "HL7 and claims are named in the posting: what a C-CDA document holds, why an exchange of records fails, and why a claim is rejected before the payer sees it."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "a warehouse is required, and this subject's terms include Glue crawlers and the Data Catalog."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "REST, GraphQL, webhooks and MCP servers."
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ],
   "why": "the posting names MCP servers as one way to expose processed data."
  },
  {
   "tier": "more",
   "ids": [
    "aidata",
    "ai-tools"
   ],
   "why": "agentic engineering, and data served to AI agents."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "AWS Glue and MariaDB."
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
   ],
   "why": "small internal screens in React are a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "claims and revenue cycle data are named; it has a sentence for EverHealth and explains C-CDA."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "one DrChrono process started with the hiring manager."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring",
    "pipeline",
    "docker"
   ],
   "why": "monitoring and alerting are a duty; CI/CD and containers are named as experience."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "dbt or a similar framework is named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ],
   "why": "streaming or real-time frameworks (Kafka, Kinesis, Spark Streaming) are named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "agents"
   ],
   "why": "you build pipelines with agents, not agents themselves."
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "code-puzzle"
   ],
   "why": "not named; no reports either way for data engineers."
  },
  {
   "tier": "less",
   "ids": [
    "leader",
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the first screen covers pay; give the number from the form."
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
  "Data catalogs, metadata and lineage tools, named in the posting. The site covers the Glue Data Catalog, and gives lineage and governance a few lines."
 ]
};
