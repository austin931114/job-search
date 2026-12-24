// Written by tools/card-digest.js from career-data/interview-prep/coinbase-data-analytics-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["coinbase-data-analytics-engineer"] = {
 "id": "coinbase-data-analytics-engineer",
 "employer": "Coinbase",
 "title": "Data Analytics Engineer",
 "tracker": 51,
 "score": "4.0",
 "status": "Applied",
 "job": "analytics-eng",
 "line": "employer guide (2024): application review, a recruiter screen (possibly run by AI first), a 30-minute reasoning and culture test, a SQL and Python screen [candidate reports only], up to four 1:1 final rounds, then a work trial or live coding (which path this IT role takes is not known) and an offer review; about 60 days on average.",
 "risk": "The posting was gone from Coinbase's job board on 2026-12-23, so the role may be filled or paused; if a recruiter writes, first confirm it is open, then expect the dbt and Airflow gap to be probed, so build the small dbt practice project and say plainly what you have and have not run.",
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
  "lead": "Typical: six stages, the application review first and five after it (the last, the offer review, is not a round); Coinbase says about 60 days (about 8 to 9 weeks) on average, and the order may vary by role (2024 guide, still linked 2026-12-14). A Senior Analytics Engineer got a verbal offer almost three weeks after the final round, and a 2025 Senior Data Scientist's loop took about four weeks in all [candidate reports only]. No report covers this title, so rows 3 and 4 come from analytics engineering reports, with data scientist and data analyst reports added.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "Rows 1 and 2 have no fixed order. A 2025 data analyst passed the assessments before the HR call, and a Singapore data scientist took the tests before the phone screen; Coinbase says the order varies by role.",
   "Corrected on 2026-12-23 (review): the data analyst's visible summary lists the assessments and the HR call without saying which came first (read again), and the Singapore tests came before the technical phone screen, which is Coinbase's usual order. So the only source for a changed order is Coinbase's own statement that the order can vary by role; the 2026 Senior Analytics Engineer had the AI recruiter screen first, then the tests.",
   "Row 3 said no platform was named. A 2025 data scientist's SQL screen ran on CoderPad; no report names the platform for analytics engineering.",
   "Row 4 gives Coinbase's own \"often back to back\". A late-2026 software engineer's four rounds were spread over more than one day, and Coinbase stopped after the first two [engineering]. So the days can vary, and any round can end the loop.",
   "Corrected on 2026-12-23 (review): Coinbase's guide says the 1:1s may be scheduled back to back where possible, not that they often are. Row 4 also gains the Senior loop's Foundational round, which the post lists. The software engineer's summary does not say the days outright: a recruiter's email the morning after the first two rounds canceled the other two."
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
   ],
   "why": "4 SQL questions in the reported screen, plus a SQL final round."
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "model-worked"
   ],
   "why": "star schemas are named; a modeling round is reported."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "the two Python questions, the duplicates round and the live Python round on a dataset. Moved up on 2026-12-23 (review), so that the first three match what decides this loop."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "the posting names business metrics, and a 2025 data scientist's first SQL follow-up was how to define retention."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "named in the posting, and your biggest gap."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "dbt, Airflow and Snowflake are named, and all three are gaps."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "tests and monitoring checks are a listed duty, and poor data quality came up in a hiring manager round."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "every leadership number must be traceable, and data issues fixed at the source."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "Airflow, retries and backfills."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Snowflake, a partial gap."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "the design presentation round."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "a 2025 data scientist loop had a hiring manager round on data that changed a decision, poor data quality and unclear requests, and a late-2026 engineering onsite had one too. Added on 2026-12-23 (review)."
  },
  {
   "tier": "more",
   "ids": [
    "aidata"
   ],
   "why": "a Manager modeling round asked for tables that LLMs can query."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools",
    "code-ai"
   ],
   "why": "responsible generative AI with human oversight is required; the AI questions and the AI-assisted round."
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ],
   "why": "GitHub pull requests and CI/CD are required."
  },
  {
   "tier": "more",
   "ids": [
    "looker"
   ],
   "why": "Looker and Tableau are named; you prepare the datasets behind them."
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ],
   "why": "Coinbase's guide says the recruiter asks about your crypto experience or interest; have a one-minute answer on how Coinbase earns money."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "the content for that answer. It explains how Coinbase earns money from trading, USDC and staking, sums up the GENIUS Act's stablecoin rules, and has a practice answer on how much crypto this job needs; it does not explain how crypto itself works."
  },
  {
   "tier": "more",
   "ids": [
    "ind-crypto"
   ],
   "why": "for the recruiter's question about crypto : what a wallet holds, how a transfer becomes final, and how staking works."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "the reasoning assessment that every candidate takes; one timed practice set is the preparation."
  },
  {
   "tier": "more",
   "ids": [
    "oa-speed"
   ],
   "why": "a 2026 report gave 50 reasoning questions in 15 minutes, the pace of a CCAT, though no source names the vendor."
  },
  {
   "tier": "more",
   "ids": [
    "oa-self"
   ],
   "why": "Coinbase's 30-minute assessment also measures culture alignment, and a May 2026 software engineer had an automated profiling interview on personality before the timed test. Added on 2026-12-23 (review)."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "ask which test comes and set up the computer the day before; a 2025 data analyst had trouble with the software in the SQL and Python screen."
  },
  {
   "tier": "more",
   "ids": [
    "oa-video"
   ],
   "why": "a Senior Analytics Engineer's first screen was run by AI, and a 2025 Coinbase posting said an AI tool runs first screens for some roles."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "the Senior screen's Python felt like LeetCode easy to medium; practice practical data code first."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ],
   "why": "CoderPad is the only platform named for a Coinbase data SQL screen, but by one 2025 data scientist only, and the posting names no platform. Moved down from More important on 2026-12-23 (review), by the owner's rule for thin evidence."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
   ],
   "why": "CodeSignal comes only if this IT role is treated as Product, Engineering or Design; a May 2026 software engineer had one CodeSignal problem. Added on 2026-12-23 (review)."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "the work trial, if this role gets one."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data"
   ],
   "why": "how these loops usually run."
  },
  {
   "tier": "less",
   "ids": [
    "stats"
   ],
   "why": "A/B tests came up in both 2025 data scientist reports, but the posting names no experiments and no analytics engineering report has one."
  },
  {
   "tier": "less",
   "ids": [
    "bizcase"
   ],
   "why": "the BTC volatility case and the revenue drop theme are data scientist cases; the posting names none."
  },
  {
   "tier": "less",
   "ids": [
    "bi-other"
   ],
   "why": "Hex, one of the three BI tools the posting names: where its data, shared logic and cost live. Low priority."
  },
  {
   "tier": "less",
   "ids": [
    "market-databento"
   ],
   "why": "read only its order book part, for the recruiter's crypto question: what an order book is and how an exchange's matching engine pairs buy and sell orders, written for stock and futures exchanges; no round is known to test it."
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
  "Data governance and lineage: the team is Governance and Analytics, and the posting wants every leadership number traced. The site gives both a few lines."
 ]
};
