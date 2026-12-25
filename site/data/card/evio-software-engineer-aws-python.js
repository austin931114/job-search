// Written by tools/card-digest.js from career-data/interview-prep/evio-software-engineer-aws-python.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["evio-software-engineer-aws-python"] = {
 "first": [
  "pipes",
  "sql",
  "warehouse"
 ],
 "short": [
  "No reports exist, so prepare from the posting. What decides it [inferred from JD]: can you design and defend AWS data workflows (Glue ETL in Python, Step Functions, Lambda, Kinesis, S3, Redshift and RDS) over health care claims under HIPAA, and write advanced SQL with views, stored procedures and triggers (as of 2026-12-22).",
  "The one thing to practice [inferred from JD]: a daily pipeline for pharmacy claims files from a health plan. Files land in S3; checks reject bad rows; a Glue (PySpark) job standardizes and removes duplicates; Step Functions runs the steps with retries; Redshift receives the load; counts are reconciled and alerts fire; reversed and late claims are handled; PHI is encrypted and every access is logged. Then a SQL task on the result: paid amount per member per month with a window function, written once as a view and once as a stored procedure.",
  "Biggest gap: the form asked for continuous, exclusive AWS use over multiple years, even across employers (as of 2026-12-23); your CV shows most of your cloud work on Azure, and Glue, Step Functions and MWAA are not in it (report 186). Honest answer: answer as you did on the form (see report 186), then map the pattern: Spark ETL into Synapse and Data Lake Storage is the same job as Glue into Redshift and S3, and Terraform carries over.",
  "Second gap: claims data is required (as of 2026-12-22). Learn the words: medical claims travel as X12 837 (professional, institutional, dental); retail pharmacy claims as NCPDP D.0, which F6 replaces between 2027-08-14 and 2028-04-14 (as of 2026-12-23).",
  "Why Evio: owned by six Blue Cross plans; Blue Cross Blue Shield of Michigan credits its biosimilar work with Evio for moving about 99% of members on Humira and Stelara to biosimilars and saving $80 million in 2025 (as of 2026-02-17).",
  "If pay comes up: the form asked no pay question; the posted base is $100,000 to $130,000 plus variable pay (as of 2026-12-22), so name a figure inside that range."
 ],
 "steps": {
  "rows": [
   [
    "Application review",
    "Resume plus the form's one AWS question; automated or AI-assisted tools may help, with people involved",
    "Recruiting team",
    "Years on AWS, the named services, claims data"
   ],
   [
    "Recruiter or HR call",
    "Phone or video, never text only; length not reported",
    "Recruiter or HR",
    "Fit, AWS history, claims data, pay"
   ],
   [
    "Technical rounds",
    "Not reported: platform, length, live or take-home unknown",
    "Engineers; Technology is led by a Head of Technology",
    "Not reported; the posting points to SQL, Python and AWS data design",
    "Not reported"
   ],
   [
    "Online test or take-home",
    "Not reported",
    "",
    "",
    "Not reported"
   ],
   [
    "Final or leader round",
    "Not reported",
    "",
    "",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "Your 2026 postings name Glue (PySpark), Step Functions and MWAA. Which one runs the main claims pipelines today, and why that choice?",
  "The full stack posting names Apache Iceberg. Are claims tables moving to Iceberg on S3, or staying in Redshift?",
  "Do the six owner plans send medical and pharmacy claims in one format, or one per plan, and who maps them?",
  "Retail pharmacy claims move from NCPDP D.0 to F6 between August 2027 and April 2028. Will that change the files you receive?",
  "For Evio Compass and the studies behind Evio Insights, which claims data does this team prepare, and how is it checked before analysts use it?"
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
    "sql-more"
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
    "warehouse"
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
    "messages",
    "lambda",
    "lambda-ship"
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
    "iam"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how",
    "design-defend"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "azure",
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "why"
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
    "hc-payment"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-slow",
    "design-blocks"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "watch",
    "apigw"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle",
    "tests"
   ]
  },
  {
   "tier": "less",
   "ids": [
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
    "rounds-ai"
   ]
  }
 ]
};
