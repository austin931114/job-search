// Written by tools/card-digest.js from career-data/interview-prep/bold-orange-snowflake-data-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["bold-orange-snowflake-data-engineer"] = {
 "id": "bold-orange-snowflake-data-engineer",
 "employer": "Bold Orange",
 "title": "Snowflake Data Engineer",
 "tracker": 84,
 "score": "3.5",
 "status": "Applied",
 "job": "data-eng",
 "line": "not published; reports for other roles describe four interviewers over about 3 weeks, or up to 5 rounds with the CEO last [candidate reports only]; for this job expect a recruiter screen, a Snowflake, dbt and SQL interview, a client-style round and a final (inferred), with no AI help in any of them; time to offer not reported.",
 "risk": "the required 1+ year of hands-on Snowflake and the required dbt experience are missing from cv.md, and any suspected AI help in an interview ends the candidacy, so learn Snowflake and dbt basics well enough to explain them aloud with no notes, and say plainly what you have not used in a job.",
 "first": [
  "warehouse",
  "dbt",
  "sql"
 ],
 "short": [
  "The one firm rule: \"AI is not invited to Bold Orange interviews\". Any suspected use of AI to inform or assist you while you are in an interview ends your candidacy for the role (as of 2026-12-22). Every Bold Orange posting carries the same rule (as of 2026-12-23). Practice every answer out loud with no AI and no assistant notes, and ask whether the rule also covers a take-home and editor autocomplete.",
  "Steps: none are published in the posting, on the Life at BOCO page or in any of the 9 Bold Orange postings, and the careers URL returns HTTP 404 (as of 2026-12-23). One February 2025 candidate, role not shown, met four people over about 3 weeks and was told they were the runner-up, and one January 2025 candidate who applied online (role not named in the summary) described up to 5 rounds, the last with the CEO, and was turned down before it [candidate reports only]; the four steps below are [inferred from JD]. Corrected on 2026-12-23 (review): the board had 9 postings by the afternoon (8 earlier that day), and the CEO-round report is new. Ask the recruiter for the steps, and whether there is a SQL test, a Snowflake or dbt exercise, or a take-home.",
  "The one thing to practice [inferred from JD]: explain a Snowflake build with no notes (ELT with dbt, Snowpipe, Streams and Tasks, role-based access, warehouse cost) and a RAG design on Snowflake (chunking, embeddings, Cortex Search, retrieval quality checks).",
  "Biggest gap: the required 1+ year of hands-on Snowflake is missing from cv.md, and so is dbt. Honest answer: \"I have not used Snowflake or dbt in production. I built the same layers on Azure Synapse, BigQuery and SQL Server with Spark ETL and Great Expectations checks, and I will earn SnowPro Core within the 90 days the posting allows.\" The Lead Software Engineer, Data posting says Bold Orange supports and pays for certification (as of 2026-12-23).",
  "Why Bold Orange: its Snowflake practice launched earlier in 2026 (the release of 2026-10-22 says \"earlier this year\"), reached Snowflake's Select AI Data Cloud Service Partner tier on 2026-10-22, and got a new Managing Director on 2026-11-18. Your RAG and agent builds fit the posting's GenAI on Snowflake duty. Corrected on 2026-12-23 (review): the card said the practice launched early in 2026; the release gives no month.",
  "Where the evidence is thin: no candidate report exists for any Bold Orange engineering interview in three searches, in English or Mandarin; Glassdoor shows dated, unverified statistics and short summaries for analyst, SEO and unnamed roles, with no questions. BOLD (bold.com) is a different company; leave out its Glassdoor pages and its data engineer guide."
 ],
 "steps": {
  "lead": "Typical: not reported for engineering roles. A Glassdoor overview described as dated shows about 42% of candidates rating the interview positive and difficulty 3 of 5; unverified, seen in a search snippet. A first search saw only the titles of reports for an Account Supervisor, a Senior SEO Strategist and a Data Analyst (interviews in February 2025 and October 2023). A second search (2026-12-23) saw a little more: a Data Analyst in Minneapolis applied online, rated the interview difficult and got no offer (January 2025 in this search, February 2025 in the first, so both dates are given); a February 2025 candidate, role not shown, came through a recruiter and met four people in about 3 weeks, with no offer; and a Senior Data Analyst rated it average and accepted an offer (July 2022) [candidate reports only]. A third search (2026-12-23, in the review) added a January 2025 candidate who applied online (role not named in the summary, possibly the Data Analyst above): up to 5 rounds, the last with the CEO, and turned down before that round; that the February 2025 candidate was told they were the runner-up; and a positive report from a Senior SEO Strategist (May 2025) [candidate reports only]. No questions were found. Time from application to offer: not reported; the one report that gives a length says about 3 weeks, and it ended with no offer (role not shown) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "not reported",
    "not reported",
    "not reported; likely why Bold Orange, travel to Minneapolis, pay [inferred from JD]"
   ],
   [
    "Technical interview",
    "not reported",
    "not reported; likely the practice lead or a senior engineer [inferred from JD]",
    "Snowflake, dbt, SQL and one RAG build [inferred from JD]"
   ],
   [
    "Client-style round",
    "not reported; the job asks for presentations and demos, so a short one is possible [inferred from JD]",
    "not reported",
    "Client communication [inferred from JD]"
   ],
   [
    "Culture conversation or final",
    "not reported",
    "not reported for engineering; in one January 2025 report (role not named), the last of up to 5 rounds was with the CEO [candidate reports only]",
    "Culture [inferred from JD]"
   ]
  ],
  "notes": [
   "Applications go through Lever. No AI help is allowed in any interview."
  ]
 },
 "ask": [
  "The Snowflake practice launched this year, reached the Select tier in October and got a new Managing Director in November. How many engineers are in it now, and what would this hire build first?",
  "Would this role deliver the Snowflake CX Activation Accelerator? How many weeks does an activation of one or two use cases take?",
  "Which client work uses Cortex Search or Streamlit today, and how do you check retrieval quality for a client?",
  "The Lead Software Engineer posting says Bold Orange supports and pays for certification. Does that cover SnowPro Core for this role, and is there study time in the first 90 days?",
  "For the recruiter: what are the steps, is there a SQL test, a Snowflake or dbt exercise or a take-home, and does the no-AI rule also cover a take-home and editor autocomplete in a live exercise?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "its topics cover Snowpipe, streams and tasks, dynamic tables and Snowflake access roles, and its study guide section names Bold Orange."
  },
  {
   "tier": "more",
   "ids": [
    "snowflake-more"
   ],
   "why": "the posting's GenAI duties name Cortex Search, Cortex AI functions, retrieval quality checks and Streamlit in Snowflake apps; it covers a Cortex Search service and how to test its retrieval, AI functions called from SQL, and who can see what in a Streamlit app."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "required here and missing from cv.md."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "write, debug and optimize complex queries."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "Kimball is named; say what one row means."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "chunking, embeddings and retrieval, the required GenAI build."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "retrieval quality evaluation is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "ELT that reruns safely and loads that arrive late."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "strong Python is required."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "the posting asks you to integrate Salesforce, Adobe and HubSpot, APIs, files and streams."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "data quality is required, with test strategy, data validation and UAT support."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "DevOps and CI/CD practices are required."
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ],
   "why": "streaming sources are a named duty and Kafka and Spark a plus; your Spark work fits."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "you are the client's day-to-day technical contact, and you answer without AI help."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Snowflake (1+ year required), dbt, Streamlit and the MarTech platforms are not in cv.md; say plainly what you have used and tie each tool to one you know."
  },
  {
   "tier": "more",
   "ids": [
    "demo"
   ],
   "why": "presentations and demos to clients are a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "the posting asks you to turn client requirements into designs and support pre-sales POCs."
  },
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ],
   "why": "user stories, estimates, task breakdowns and Agile or Kanban work are named."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "consulting, agency or project-based delivery is required, with estimates and recommendations to clients."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "the posting asks you to turn client business requirements into GenAI applications and to support pre-sales POCs, and the practice's accelerator sets use case priorities; it covers when an LLM is the wrong tool and how to rank use cases by value and risk."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "the posting names Salesforce and HubSpot as sources, where duplicate customer records are the usual problem."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "Java or Scala is a plus; it covers Java, not Scala."
  },
  {
   "tier": "less",
   "ids": [
    "ipaas"
   ],
   "why": "the practice sells Customer 360; it builds one golden record per customer from several systems with match rules and source ranking, and covers managed ELT into Snowflake."
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ],
   "why": "one January 2025 report (role not named) says the last of up to 5 rounds was with the CEO [candidate reports only]; the posting names no such round (added 2026-12-23 in the review)."
  },
  {
   "tier": "less",
   "ids": [
    "git"
   ],
   "why": "the posting names code review and CI/CD, but not Git itself."
  }
 ],
 "missing": [
  "Reading a secret from code in a Streamlit in Snowflake app: the posting asks you to build and deploy these apps; Snowflake beyond SQL: Cortex, Streamlit and data shares now covers what an app is, whose rights it runs with, its two runtimes and a minimal app that reads a table, and says a secret is attached to the app with an external access integration, but not the code that reads it.",
  "Identity resolution and Customer 360 for marketing data (one profile per person from email, device and loyalty IDs across Salesforce, Adobe, HubSpot and Braze, kept current for campaigns): the practice sells both; `crm-data` covers duplicates inside one CRM, `design-connect` (its topic \"Prove that two systems agree: matching and reconciliation\") covers matching records across systems, and Integration platforms: iPaaS, managed ELT and system flows now builds one golden record per customer from several systems with match rules and source ranking, but no subject covers a marketing Customer 360 profile that ties device and loyalty IDs to one person and stays current for campaigns. (Narrowed on 2026-12-23.)",
  "Data Vault basics (hubs, links, satellites, and when to use them instead of Kimball): the posting asks for Kimball or Data Vault, and the site covers only Kimball.",
  "SnowPro Core exam scope (the topic areas, how the exam is taken, and a study plan): it is required within 90 days of hire, and no subject mentions it."
 ]
};
