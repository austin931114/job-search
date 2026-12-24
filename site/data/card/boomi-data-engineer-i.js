// Written by tools/card-digest.js from career-data/interview-prep/boomi-data-engineer-i.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["boomi-data-engineer-i"] = {
 "id": "boomi-data-engineer-i",
 "employer": "Boomi",
 "title": "Data Engineer I",
 "tracker": 159,
 "score": "3.9",
 "status": "Applied",
 "job": "data-eng",
 "line": "Boomi's 2023 page: a 30-minute recruiter call, up to an hour with the hiring manager, then 1 to 3 interviews with peers, a partner team or the manager's manager; technical roles may get a HackerRank technical interview or a presentation on an assignment; 2023 and 2024 data reports add a timed SQL test [candidate reports only]; time to offer not reported.",
 "risk": "Snowflake, dbt and Airflow, the core of the stack, are not in your CV, and a timed HackerRank SQL test may come first, so practice timed SQL and have an honest line on each tool before the recruiter call.",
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
  "Level and pay: the title asks 1 to 2 years and pay is not posted. Ask for the range in the first call, and have a short answer on why this level (`hire-fit`)."
 ],
 "steps": {
  "lead": "Typical: Boomi's 2023 blog lists a recruiter call, a hiring manager round and 1 to 3 more interviews, with a HackerRank technical interview or a presentation on an assignment possible (2023-03-16, as of 2026-12-23) [2023 source; no newer employer page found]; time to offer not reported. No report covers Data Engineer I. The details below come from that page and from Glassdoor search summaries for a Sr Data Engineer (June 2023 and May 2024) and a Senior Advisor, Business Intelligence (2024), plus other roles [candidate reports only]. Where the online test falls against the hiring manager round is not known [inferred]. The 2025 and 2026 reports, all for other roles, skew negative: slow processes, a hiring freeze after several rounds, a rushed interviewer [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "Other Boomi roles, for the shape only [candidate reports only]: SDE, Bengaluru, late 2025: four rounds, the first an online multiple-choice test of medium difficulty. Software engineering: an HR call, a talk with someone in the department, then a technical interview with two senior developers. Customer success: a recruiter, then two CS managers. SDR, Vancouver: a phone screen, a take-home, two SDR managers, then the VP of Sales.",
   "Posting check: open on 2026-12-23; pay still not posted."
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
    "sql"
   ],
   "why": "very strong SQL is required, and all 3 data and BI reports describe a SQL test."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "Boomi says technical roles may have a technical interview on HackerRank, and the BI test was HackerRank-style; it covers matching SQL output exactly."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "named in the stack and the essential requirements, and a gap."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Snowflake is named, with tuning for performance and cost, and a gap."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "Airflow is named; build, test and monitor pipelines that can rerun safely; Airflow is a gap."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "working Python is required, and the 2023 test had 3 programming questions."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Snowflake, dbt, Airflow, Rivery and Boomi are named and not in your CV, and the 2023 recruiter checked tools closely against the posting."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "the form's accommodation note mentions extra time on assessments; ask which test it is and its rules; it covers accommodation requests."
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
   ],
   "why": "OLAP versus OLTP was asked (2023)."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "the job builds the pipelines and models behind analytics for every department, and OLAP came up."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "fixing data quality issues at the root cause is a duty."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "Boomi's first round is up to about an hour, usually with the hiring manager [2023 source]."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "Boomi's tips name tell-me-about-a-time behavioral questions, and a conflict question was reported."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "a complex data integration project was a reported question."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "Boomi's process starts with a recruiter call of about 30 minutes, and the 2023 recruiter checked skills closely against the posting."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "at the easy level only: the 2023 report called its programming questions easy LeetCode-style; harder puzzles have no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "CI/CD for data code is named."
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ],
   "why": "an essential requirement."
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ],
   "why": "the team's infrastructure is managed with Terraform."
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
   ],
   "why": "AWS is in the stack."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "Rivery and Boomi move data between systems, and the team builds with both."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "AI tools for development, documentation and analysis are a duty, and the form asked about AI use."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "the form asked what excites you most about Boomi, and Boomi's tips say to research its platform and customers."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "the title asks 1 to 2 years, and you have more."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "clear communication with non-technical partners is required."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "the team designs and delivers pipelines and transformations; no reports either way on a design round."
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ],
   "why": "the 2023 candidate struggled when the questions went past their ETL experience."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "Boomi says you may be asked to prepare a presentation on an assignment [2023 source]; no data-role report has one, and the posting names none, so it stays Less important."
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ],
   "why": "a common data engineer task; not named; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "db-slow",
    "warehouse"
   ],
   "why": "; this one covers plans and indexes; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ],
   "why": "Spark is in your CV, not in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "metrics"
   ],
   "why": "analytics for all departments needs shared definitions; not named; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data"
   ],
   "why": "timed tests and AI rules in data loops; the one BI report fits; no reports either way for this title."
  },
  {
   "tier": "less",
   "ids": [
    "tests"
   ],
   "why": "the SDE loop in Bengaluru (late 2025) began with a multiple-choice test; ask which kind this role gets."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "ask for the AI rule of the test in writing; the form already asked about AI use; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "aidata"
   ],
   "why": "Boomi sells itself as the data company for AI; not in the duties; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ],
   "why": "its answer on master data fits Boomi Data Hub and MDM, named in a closed senior posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "Boomi sells a subscription platform; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "code-read"
   ],
   "why": "fixing pipeline issues may mean reading code you did not write [inferred]; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "2025 and 2026 reports describe slow processes and a freeze after several rounds."
  }
 ],
 "missing": [
  "How an integration platform (iPaaS) such as Boomi and a managed ELT tool such as Rivery (now Boomi Data Integration) work: their connectors, how they load into Snowflake, how they split loads with Airflow, and Boomi Data Hub for master data. No subject or text names Rivery or iPaaS, Boomi appears only as the source of one solutions engineer question, the design guide mentions a managed loader (Fivetran) only in passing, and `pm-techbasics` explains master data in general."
 ]
};
