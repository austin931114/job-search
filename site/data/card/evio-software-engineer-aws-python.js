// Written by tools/card-digest.js from career-data/interview-prep/evio-software-engineer-aws-python.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["evio-software-engineer-aws-python"] = {
 "id": "evio-software-engineer-aws-python",
 "employer": "Evio",
 "title": "Software Engineer (AWS / Python)",
 "tracker": 186,
 "score": "2.8",
 "status": "Applied",
 "job": "data-eng",
 "line": "application review (AI-assisted tools, with people involved), then a recruiter or HR call by phone or video, then technical rounds on SQL, Python and AWS data design [inferred from JD]; the number of rounds, any test and the time to offer are not reported, and the posting gives no deadline.",
 "risk": "the form asked for continuous, exclusive AWS use over multiple years, and your CV shows most of your cloud work on Azure, with Glue, Step Functions and MWAA not in it (report 186).",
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
  "lead": "Typical: not published, and no candidate report exists for Evio Pharmacy Solutions (as of 2026-12-23). The Glassdoor employer page \"EVIO\" holds project engineer reports from India (2022 and 2023, with PLC and HMI questions) and a sales manager report from Andheri, India (interview in 2019), so it is another company. Time to offer: not reported. This posting gives no deadline; the associate posting from the same team takes applications until January 4 and reviews them in the first week of January, so a reply in January 2027 is likely [inferred from JD]. The steps below come from Evio's own postings.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Not reported; the posting points to SQL, Python and AWS data design"
   ],
   [
    "Online test or take-home",
    "Not reported",
    "",
    ""
   ],
   [
    "Final or leader round",
    "Not reported",
    "",
    ""
   ]
  ],
  "notes": []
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
   ],
   "why": "daily claims loads that can run twice without harm; MWAA is Airflow."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "advanced SQL with window functions, and totals you can check."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Redshift speed and cost; its deeper texts cover Glue and Redshift on AWS."
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ],
   "why": "Glue runs Spark; Kinesis is named."
  },
  {
   "tier": "more",
   "ids": [
    "messages",
    "lambda"
   ],
   "why": "Step Functions and serverless functions."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "HIPAA, PHI, HL7, and a short note on 837 and NCPDP claims."
  },
  {
   "tier": "more",
   "ids": [
    "iam"
   ],
   "why": "access control and data protection."
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "model"
   ],
   "why": "checks on each load; members, claims and slowly changing provider data."
  },
  {
   "tier": "more",
   "ids": [
    "design-how",
    "design-defend"
   ],
   "why": "an AWS data design round is likely [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "azure",
    "worktools"
   ],
   "why": "say your Azure work in AWS terms, honestly."
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "pipeline"
   ],
   "why": "infrastructure as code and CI/CD are named."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "hire-manager"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "claims data is required; how a claim moves from provider to payer, and what one claim line holds."
  },
  {
   "tier": "less",
   "ids": [
    "db-slow",
    "design-blocks"
   ],
   "why": "tuning, caching and batching are named."
  },
  {
   "tier": "less",
   "ids": [
    "watch",
    "apigw"
   ],
   "why": "monitoring, and the API layer the posting names."
  },
  {
   "tier": "less",
   "ids": [
    "code-data",
    "code-puzzle",
    "tests"
   ],
   "why": "no reports either way, and the posting names no test."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the recruiter call may cover pay; name a figure inside the posted range."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-ai"
   ],
   "why": "how software engineer loops run elsewhere, since no Evio report exists."
  }
 ],
 "missing": [
  "Claims data in depth: NDC drug codes, paid against reversed claims, adjudication, PBMs and rebates. The `health` subject gives one paragraph on 837 and NCPDP (keyword check, 2026-12-23: no text on PBMs, NDC codes or adjudication). Now on the site: the claim flow from provider to payer, and what one claim line holds, in Healthcare: who pays whom, health data and the 2027 deadlines.",
  "Views and triggers in practice: the database review defines them in one line each; there is no exercise. Now on the site: a worked stored procedure, with when to use one, in Technical basics for TPM interviews.",
  "MWAA: Airflow is covered, the AWS-managed version is not (minor)."
 ]
};
