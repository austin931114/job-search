// Written by tools/card-digest.js from career-data/interview-prep/everhealth-data-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["everhealth-data-engineer"] = {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more",
    "db-slow"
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
    "model"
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
    "legacy-move"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how",
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data",
    "code-data"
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
    "hc-exchange"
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
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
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
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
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
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "monitoring",
    "pipeline",
    "docker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "agents"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "leader",
    "stories",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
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
