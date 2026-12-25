// Written by tools/card-digest.js from career-data/interview-prep/bold-orange-snowflake-data-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["bold-orange-snowflake-data-engineer"] = {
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
  "rows": [
   [
    "Recruiter screen",
    "not reported",
    "not reported",
    "not reported; likely why Bold Orange, travel to Minneapolis, pay [inferred from JD]",
    "Not reported"
   ],
   [
    "Technical interview",
    "not reported",
    "not reported; likely the practice lead or a senior engineer [inferred from JD]",
    "Snowflake, dbt, SQL and one RAG build [inferred from JD]",
    "Not reported"
   ],
   [
    "Client-style round",
    "not reported; the job asks for presentations and demos, so a short one is possible [inferred from JD]",
    "not reported",
    "Client communication [inferred from JD]",
    "Not reported"
   ],
   [
    "Culture conversation or final",
    "not reported",
    "not reported for engineering; in one January 2025 report (role not named), the last of up to 5 rounds was with the CEO [candidate reports only]",
    "Culture [inferred from JD]"
   ]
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
    "sql",
    "sql-more"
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
    "rag"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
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
    "code-data"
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
    "quality"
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
    "stream"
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
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ipaas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "looker"
   ]
  }
 ]
};
