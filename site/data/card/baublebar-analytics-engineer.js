// Written by tools/card-digest.js from career-data/interview-prep/baublebar-analytics-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["baublebar-analytics-engineer"] = {
 "first": [
  "sql",
  "model",
  "reconcile"
 ],
 "short": [
  "What decides this loop [inferred from JD]: SQL. The posting names excellent SQL as the most important technical qualification and asks you to reason about grain, relationships, cardinality, duplication, nulls and unexpected results (as of 2026-10-20). Practice deduplication with window functions and a fact table at the right grain (orders, order lines, wholesale shipments, returns), and say out loud what one row means [inferred from JD].",
  "Whether there is a SQL test or a take-home: not reported; no source says. Ask the recruiter for the steps, and whether there is a SQL test or take-home, how long it is, in which tool, and whether AI help is allowed. The evaluation report expects a live SQL exercise; that is the evaluator's guess, not a reported step.",
  "Biggest gap: dbt, Snowflake, Fivetran and Power BI are not in cv.md, and the posting says the exact stack is not required. Honest answer: \"I have not used dbt or Snowflake in a job. I built the same layers with Spark ETL into Azure Synapse, SQL Server and BigQuery, with Great Expectations checks; here is how dbt models, tests and refs map onto that work.\"",
  "Why BaubleBar: Glossy reported that the collegiate line grew from 12 schools to 25 with collegiate revenue up more than 50% for the year to date, that the collegiate business splits about evenly between BaubleBar's own channels and wholesale (300+ wholesale doors), and that a July 2026 rebuild of parts of the site backend added analytics on how customers discover collections and what they buy together (as of 2026-08-20). That means new event data and new wholesale partners, the source-to-report work this posting describes [inferred from and]. Corrected on 2026-12-23 (review): the even split and the 300+ doors describe the collegiate business only, not all of BaubleBar's sales.",
  "Where the evidence is thin: no data-role report in two searches, in English or Mandarin, and no BaubleBar hiring page; company-wide statistics only, seen in search snippets; the steps below are inferred from the posting, and the recruiter call is the only way to learn whether there is a SQL test or a take-home [inferred]. The posting is two months old, so the process may be late or near its end [inferred from]."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter or HR phone screen",
    "Phone, in older reports for other roles [candidate reports only, 2023 and earlier]; length not reported",
    "HR or a recruiter",
    "not reported; likely pay, core hours, why BaubleBar [inferred from JD]"
   ],
   [
    "Online test",
    "not reported",
    "not reported",
    "not reported",
    "Not reported"
   ],
   [
    "Hiring manager and technical interviews",
    "One-on-one is the most common stage company-wide (unverified) [candidate reports only, 2026 statistics]; format not reported",
    "Likely analytics leadership, whom the role works closely with [inferred from JD]",
    "SQL, data modeling, data quality, Git [inferred from JD]"
   ],
   [
    "SQL exercise or take-home",
    "not reported; ask the recruiter",
    "not reported",
    "not reported",
    "Not reported"
   ],
   [
    "Final round",
    "not reported for data roles",
    "Older reports for other roles met the co-founders, the COO and the CTO [candidate reports only, 2023 and earlier]",
    "not reported"
   ]
  ]
 },
 "ask": [
  "Glossy reported that you rebuilt parts of the site backend in July with new analytics on discovery and baskets. Does that event data land in Snowflake through Fivetran, and does this team model it?",
  "Collegiate sales are about half wholesale, through 300+ doors. Do retail partners send sell-through data, and how is it modeled next to Shopify orders?",
  "The posting mentions metadata for Snowflake Cortex AI. Which Cortex feature do you use, and who asks it questions today?",
  "Across E-Commerce, Wholesale and Finance, which metric is hardest to keep consistent right now?",
  "For the recruiter: what are the steps, and is there a SQL test or a take-home? How long is it, in which tool, and may I use AI help?"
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
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-retail"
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
    "quality"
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
    "code-read"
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
    "metrics"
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
    "powerbi"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-data"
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
    "payments"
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
    "code-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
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
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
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
