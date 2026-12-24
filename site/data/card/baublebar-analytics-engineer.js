// Written by tools/card-digest.js from career-data/interview-prep/baublebar-analytics-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["baublebar-analytics-engineer"] = {
 "id": "baublebar-analytics-engineer",
 "employer": "BaubleBar",
 "title": "Analytics Engineer - Remote",
 "tracker": 61,
 "score": "4.1",
 "status": "Applied",
 "job": "analytics-eng",
 "line": "not published (the posting prints no steps); company-wide reports suggest an HR or recruiter phone screen, then one-on-one interviews [candidate reports only]; a hiring manager round with analytics leadership and some SQL test are likely (inferred); about a week to 25 days across all roles on Indeed and Glassdoor [candidate reports only].",
 "risk": "the posting has been open since 2026-10-20, so the seat may fill before a loop starts, and it puts SQL first, so a SQL test on grain and duplicates is likely [inferred from JD]; at the first call ask where the process stands and whether there is a SQL test, and practice timed window-function and deduplication queries now.",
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
  "lead": "Typical: not reported for data roles. Company-wide statistics, unverified, seen in a search snippet: Glassdoor counts 54 interviews, about 25 days on average, with a one-on-one interview the most common stage and a phone interview next; Indeed counts 12 interviews, medium difficulty, a favorable experience, about a week (as of 2026) [candidate reports only]. Both sites refused direct reads on 2026-12-23, so these figures could not be checked again. One job site shows a modeled four-stage, 14-day process but says it has no verified reports for BaubleBar, so it is not evidence. An Assistant Designer report, date not shown, says the process took about 4 weeks, which fits the Glassdoor average [candidate reports only]. A prep site says its BaubleBar guide is built from 59 reports but lists only Software Engineer and UX/UI Designer roles; its dates conflict and it could not be opened, so it is not evidence for this role.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "not reported"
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
    "not reported"
   ],
   [
    "Final round",
    "not reported for data roles",
    "Older reports for other roles met the co-founders, the COO and the CTO [candidate reports only, 2023 and earlier]",
    "not reported"
   ]
  ],
  "notes": [
   "The older Glassdoor reports describe an HR phone screen, then in-person rounds; a 2023 New York design candidate got a sample project instead of a formal interview [candidate reports only, 2023 source]. None of this is for a data role, and this role is remote."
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
    "sql"
   ],
   "why": "the posting's most important skill, with grain and duplication named."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "staging to reporting layers; its topics include a retail sales star and a daily inventory snapshot."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "discrepancies between reports and source systems."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "tests and documentation are a listed duty."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "the posting names failed transformations and scheduled jobs."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "the posting asks you to refactor existing SQL and models and troubleshoot failed transformations."
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ],
   "why": "practical Git is a required qualification, and branches, pull requests and reviews are a listed duty."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "in the stack and the team's standards, and not in cv.md."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Snowflake is the warehouse in the stack."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "the posting asks for consistent definitions of key business metrics across seven teams."
  },
  {
   "tier": "more",
   "ids": [
    "aidata"
   ],
   "why": "the posting asks for metadata and semantic context for Snowflake Cortex AI."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "dbt, Snowflake, Fivetran and Power BI are not in cv.md, and the posting says the exact stack is not required."
  },
  {
   "tier": "more",
   "ids": [
    "powerbi"
   ],
   "why": "Power BI is the BI tool in the stack."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-data"
   ],
   "why": "what these rounds usually ask, since BaubleBar prints no steps."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "its topic on files and SFTP covers nightly file feeds, which the posting lists as helpful."
  },
  {
   "tier": "more",
   "ids": [
    "payments"
   ],
   "why": "read its deeper part, Ecommerce basics (an order from cart to refund, conversion rate, average order value); the posting lists e-commerce data and Shopify as helpful."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "APIs are on the posting's helpful list."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python and semi-structured data are on the posting's helpful list."
  },
  {
   "tier": "less",
   "ids": [
    "hire-manager"
   ],
   "why": "the role works closely with analytics leadership, so a hiring manager round is likely; walk through one modeling project in depth (no reports either way; added 2026-12-23, review)."
  },
  {
   "tier": "less",
   "ids": [
    "bizcase"
   ],
   "why": "for business partners who ask why a number changed."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "only if the recruiter names a take-home."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "if the recruiter names a timed SQL test, ask which one it is, how long, and whether AI help is allowed (no reports either way; added 2026-12-23, review)."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "the report reads the seat as a little junior for you; have a true reason this seat fits."
  }
 ],
 "missing": [
  "Retail and wholesale business data (what sell-through reports from retail partners, NetSuite records and Klaviyo events contain, and how they join to Shopify orders): the posting lists retail, wholesale and inventory data and these platforms as helpful. `model`, `payments` and `design-connect` cover a retail sales star, the online order flow and file feeds, `products` covers NetSuite only as the ledger a spend tool syncs to, and `worktools` covers only how to answer about a platform you have not used.",
  "Fivetran basics (connectors, sync schedules, schema changes, re-syncs): Fivetran is in the stack; the site has one line on its default sync and one on its 2026 merger with dbt Labs, and `worktools` covers only how to answer about a tool you have not used."
 ]
};
