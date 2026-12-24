// Written by tools/card-digest.js from career-data/interview-prep/coinbase-data-analytics-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["coinbase-data-analytics-engineer"] = {
 "first": [
  "sql",
  "model",
  "code-data"
 ],
 "short": [
  "Posting status: Greenhouse returned \"not found\" (HTTP 404) for job 8447396 on 2026-12-23, while it listed 218 other Coinbase jobs. Watch for a reply or a reposting. Checked again on 2026-12-23 (review, about 16:10): still 404, Greenhouse's own job page for it sends you back to the board with an error, and none of the 216 jobs then listed is a Data Analytics Engineer. coinbase.com refuses automated reads, so its careers page could not be checked.",
  "The evidence is thin for this exact seat. No report exists for this title or for IT's Governance and Analytics team, in English or Mandarin (1point3acres has none for data roles among 99 recent Coinbase posts). The nearest are analytics engineering reports from 2026 (July and January) at higher levels (Senior and Manager), so this lower band may be easier, and two 2025 data scientist reports that show how Coinbase's data interviewers work [candidate reports only]. Coinbase's own six stages are the frame.",
  "What decides it: SQL, data modeling and two Python questions. A Senior Analytics Engineer had a screen of 4 SQL and 2 Python questions, then four finals: technical execution, a domain round, a round titled Foundational and a design presentation built as slides (posted 2026-07-25) [candidate reports only]. Corrected on 2026-12-23 (review): the card left out the Foundational round, which the post lists; what it covered is not reported. Practice SQL with window functions on messy data with duplicates, and practical Python (dictionaries, pandas merges and groupby) before algorithm puzzles.",
  "How Coinbase's data interviewers push (2025 data scientist and data analyst reports) [candidate reports only]:",
  "CoderPad SQL: a 2025 data scientist wrote SQL in CoderPad, a plain shared editor, and the first follow-up asked how to define retention (from the first trade or the first login); the candidate says the interviewer cared most about clear reasoning. Define every metric before you write the query.",
  "A/B test cases: an October 2025 interviewer asked why a 20% lift shrank to 2% when the test was rerun, and what data to check, and the candidate got stuck there. A March 2025 candidate covered selection bias, users learning over time and a result that is not significant in the answer, and the interviewer cared more about reasoning than formulas. The posting names no experiments, so give these less time than SQL and modeling.",
  "Corrected on 2026-12-23 (review): the March 2025 report lists selection bias, learning and a non-significant result as the candidate's own answer points, not as follow-up questions, and it does not say that code mattered more than the numbers (read again in full).",
  "The live Python round: explore a given dataset, build a model and evaluate it. A data analyst's 60-minute SQL and Python screen surprised the candidate with a Python function to write. Be ready to write a small function while you talk.",
  "The biggest gap: no production dbt or Airflow (critical, missing). Honest answer: \"My pipelines were Spark jobs and scripted ETL, not dbt or Airflow. The ideas carry over: layered models, tests, scheduling and loads that can rerun safely.\" Report 051 suggests a small dbt practice project first; if you build it, present it as practice.",
  "For \"why us\": the team builds the governed data layer IT and EE leadership use, so that every leadership number can be traced and trusted (as of 2026-12-18). That is your Great Expectations work (validation time cut 50%) and the lost-rows fix (40 rows read to all 301). The recruiter may also ask about your crypto experience or interest; your crypto market data agent is the only crypto work on your CV, so say that plainly.",
  "Application limit: the posting allows at most 3 applications within a 6-month period (as of 2026-12-18), and every one of the 216 Coinbase postings open on 2026-12-23 says the same; this was your first, and the custody role your second. Other Coinbase card: Specialist, Custody Product Operations."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen, possibly AI-run first",
    "A call. A 2025 Coinbase posting said Coinbase was piloting an AI tool that runs first screens for some roles, with a recruiter reviewing the answers. A Senior Analytics Engineer's first screen was run by AI (2026)",
    "Recruiter, or an AI interviewer first",
    "Your experience, the mission, the tenets, crypto interest; the recruiter shares level and pay"
   ],
   [
    "Online assessment",
    "About 30 minutes, from an outside vendor Coinbase does not name: logical, spatial, verbal and math reasoning, plus culture fit. A May 2026 software engineer report: 50 reasoning questions in 15 minutes, not meant to be finished. A 2025 data analyst's post covers the assessments and the HR call (the order is not shown); a Singapore data scientist had culture and numerical tests before the technical phone screen (date not shown, read as a search summary). CodeSignal is only for Product, Engineering and Design",
    "No one (online)",
    "Reasoning and culture fit"
   ],
   [
    "Technical screen",
    "Senior Analytics Engineer: 4 SQL and 2 Python questions; the Python felt like LeetCode easy to medium and medium; no platform named. Senior Data Scientist (March 2025): 2 SQL questions on CoderPad. Data Analyst (early 2025): 60 minutes of SQL and Python by phone",
    "Not reported",
    "SQL and Python"
   ],
   [
    "Final rounds",
    "Coinbase: up to four 1:1s on Google Meet, back to back where possible, each focus shared in advance. Senior (IC5, July 2026): Tech Execution, a Domain round, a Foundational round and a Systems Design Presentation (about 25 minutes of slides, then about 20 minutes of questions). Manager (January 2026, as described in advance): a SQL round and a Data Modeling round with a screen-share. Data scientists (2025): SQL, live Python, an A/B test case, a product case, a hiring manager round and team fit",
    "A panel of 1:1 interviewers",
    "SQL, modeling, design, tenets"
   ],
   [
    "Work trial",
    "Coinbase calls the work trial the final part of most panels: a scenario, a prepared solution and a presentation to the same panel in a 30-minute call (10 to 15 minutes presenting, no more than half the time). Engineering roles do live coding instead. Which path this IT data role takes is not known",
    "The same panel",
    "Solving and presenting"
   ],
   [
    "Offer review",
    "The panel meets; no unanimous vote is needed, but every risk raised must be addressed. The CEO (Brian Armstrong, a co-founder) or the COO reviews every offer; a 2023 Coinbase post called CEO and COO approval of all hires a temporary guardrail, and whether it still applies is unknown",
    "No one",
    "Not a round"
   ]
  ]
 },
 "ask": [
  "Is this role still open? I could not find it on the job board on 2026-12-23.",
  "The posting says every leadership number must be traceable and tested. Which source systems would I own first, and what tests or freshness checks must a number pass before a leadership forum sees it?",
  "Does this IT data role take the engineering path, with CodeSignal and the AI-assisted rounds, or the SQL screen and a work trial?",
  "Is the team preparing Snowflake models for AI agents or LLM questions?",
  "With management capped at five layers since May 2026, how is Governance and Analytics organized, and who sets its priorities?"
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
    "model",
    "model-worked"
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
    "metrics"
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
    "worktools"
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
    "reconcile"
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
    "warehouse"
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
    "why"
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
    "code-ai"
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
    "looker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-crypto"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-speed"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-self"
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
    "oa-video"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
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
    "rounds-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stats"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "bizcase"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "market-databento"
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
