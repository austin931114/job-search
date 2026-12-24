// Written by tools/card-digest.js from career-data/interview-prep/boomi-data-engineer-i.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["boomi-data-engineer-i"] = {
 "first": [
  "sql",
  "oa-code",
  "dbt"
 ],
 "short": [
  "The evidence is thin and old. Boomi's blog lists its steps: a recruiter reads the application; a phone call of about 30 minutes with a recruiter (your background, what you want from the job, work authorization and the rest of the process); a first round of up to about an hour, usually with the hiring manager; then 1 to 3 more interviews with peers, a cross-functional partner or the manager's manager. Technical roles may get a technical interview on HackerRank, and you may be asked to prepare a presentation on an assignment (2023-03-16, as of 2026-12-23) [2023 source; no newer employer page found]. The careers page and the posting give no steps. The only data and BI reports are 3 Glassdoor search summaries from 2023 and 2024; none is for this title, and none of the 3 reports from 2025 or 2026 is for a data role. How sure: Medium on the steps, which come from Boomi itself but are from 2023; Low to Medium on what each round asks.",
  "Corrected on 2026-12-23 (review): the card said Boomi publishes no steps. Boomi's 2023-03-16 blog post on what to expect in its interviews lists them.",
  "The likely technical gate is a timed SQL test or a HackerRank technical interview. Boomi names HackerRank for technical roles, and the form's accommodation note gives \"extra time on assessments\" as its example. Data and BI reports describe a HackerRank-style SQL test of 3 questions, or 30 to 45 minutes with 3 SQL and 3 easy programming questions [candidate reports only; 2023 and 2024]. Practice timed SQL (joins, GROUP BY, window functions, removing duplicates) and short Python.",
  "Expect every named tool to be checked: in 2023 the recruiter seemed to want a close match to the posting, and the candidate struggled for lack of pure ETL experience [candidate reports only]. The stack: Airflow, Snowflake, dbt, AWS, Rivery, Boomi, Python and Terraform. Know OLAP versus OLTP, which was asked.",
  "Biggest gap: Snowflake, dbt and Airflow, the core of the stack, are not in your CV; you have Azure Synapse, BigQuery and GitHub Actions. Honest answer: \"I haven't used Snowflake, dbt or Airflow at work. The SQL, ETL and data quality work is the same, and here is how each of them works.\"",
  "Why us: the team builds the data that every Boomi department uses, and Boomi sells data integration itself: it bought Rivery, which the team runs, and in October 2026 bought Elementary Data, a data observability company, which Boomi now lists among its products. The form asked what excites you most about Boomi, so give the same answer again.",
  "Corrected on 2026-12-23 (review): the card said Boomi had only agreed to buy Elementary Data. Constellation Research reported on 2026-10-19 that Boomi \"has acquired\" it.",
  "Level and pay: the title asks 1 to 2 years and pay is not posted. Ask for the range in the first call, and have a short answer on why this level (`why`)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter call",
    "Boomi (2023): a recruiter reads the application, then a phone call of about 30 minutes for the hiring team",
    "A recruiter",
    "Your background, what you want from the job, work authorization; the rest of the process (Boomi). In 2023 the recruiter seemed to want a close match to the posting (reported)"
   ],
   [
    "Online test",
    "Likely; platform not named for this role. BI (2024): a HackerRank-style SQL test of 3 questions, reviewed by HR. Sr Data Engineer (2023): 30 to 45 minutes, 3 SQL and 3 programming questions",
    "None; HR reviewed the BI test",
    "Timed SQL; easy programming"
   ],
   [
    "Hiring manager round",
    "Boomi (2023): up to about an hour",
    "Usually the hiring manager",
    "Your experience against the role, the team's purpose, structure and goals, and the manager's style; bring your own questions (Boomi)"
   ],
   [
    "Technical interview",
    "Boomi (2023): technical roles may have one on HackerRank. Not reported for this role. Reported: OLAP versus OLTP (2023); an SQL query, join types and Java coding (engineering, date not shown); two senior developers (software engineering)",
    "Data engineers [inferred]",
    "SQL, pipeline design, the named tools [inferred from JD]"
   ],
   [
    "1 to 3 more interviews",
    "Boomi (2023): with peers, a cross-functional partner or the manager's manager. BI (2024): a group interview with 2 team members. Sr Data Engineer (May 2024): a casual interview of pre-written questions about your experiences, not right or wrong answers, with a conflict question",
    "Peers, a partner team, the manager's manager",
    "Your experiences, conflict, a complex data integration project"
   ],
   [
    "Presentation on an assignment, possible",
    "Boomi (2023): you may be asked to prepare one. Not reported for any data role; an SDR loop had a take-home",
    "Not reported",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "The team runs Rivery, which Boomi now sells as Boomi Data Integration. Does the warehouse team use Boomi's own products first and feed problems back to Product?",
  "Boomi bought Elementary Data in October 2026. Will the team use it for tests and monitoring on the dbt and Snowflake stack?",
  "How is Snowflake cost tracked per dbt model, and what does cost tuning look like from week to week?",
  "Which loads run in Airflow and which in Rivery or Boomi, and who owns each?",
  "How do requests from other departments reach the team, and how are they triaged and prioritized?"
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
    "oa-code"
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
    "ipaas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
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
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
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
    "quality"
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
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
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
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "db-slow"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "metrics"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  }
 ]
};
