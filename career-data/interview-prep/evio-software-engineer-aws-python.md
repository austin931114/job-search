# Interview Intel: Evio, Software Engineer (AWS / Python)

**URL:** https://job-boards.greenhouse.io/evio/jobs/4766664005
**Legitimacy:** High Confidence
**Report:** [186](../reports/186-evio-2026-12-23.md)
**Tracker:** #186, score 2.8/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 11 employer pages, 9 news and other (0 candidate reports in all, 0 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Evio publishes no interview steps and no candidate report exists for Evio Pharmacy Solutions (the Glassdoor page named "EVIO" belongs to another company); the round notes rest on this posting, Evio's other 2026 engineering postings and one prep-site snapshot from another health insurer.
**Process in one line:** application review (AI-assisted tools, with people involved), then a recruiter or HR call by phone or video, then technical rounds on SQL, Python and AWS data design [inferred from JD]; the number of rounds, any test and the time to offer are not reported, and the posting gives no deadline.
**Study first:** [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes), [SQL](../../site/subject.html?id=sql), [Warehouses: speed and cost](../../site/subject.html?id=warehouse)
**Biggest risk:** the form asked for continuous, exclusive AWS use over multiple years, and your CV shows most of your cloud work on Azure, with Glue, Step Functions and MWAA not in it (report 186).

## The 15-minute version (More important)

- No reports exist, so prepare from the posting. What decides it [inferred from JD]: can you design and defend AWS data workflows (Glue ETL in Python, Step Functions, Lambda, Kinesis, S3, Redshift and RDS) over health care claims under HIPAA, and write advanced SQL with views, stored procedures and triggers (as of 2026-12-22; [1]).
- The one thing to practice [inferred from JD]: a daily pipeline for pharmacy claims files from a health plan. Files land in S3; checks reject bad rows; a Glue (PySpark) job standardizes and removes duplicates; Step Functions runs the steps with retries; Redshift receives the load; counts are reconciled and alerts fire; reversed and late claims are handled; PHI is encrypted and every access is logged. Then a SQL task on the result: paid amount per member per month with a window function, written once as a view and once as a stored procedure.
- Biggest gap: the form asked for continuous, exclusive AWS use over multiple years, even across employers (as of 2026-12-23; [3]); your CV shows most of your cloud work on Azure, and Glue, Step Functions and MWAA are not in it (report 186). Honest answer: answer as you did on the form (see report 186), then map the pattern: Spark ETL into Synapse and Data Lake Storage is the same job as Glue into Redshift and S3, and Terraform carries over.
- Second gap: claims data is required (as of 2026-12-22; [1]). Learn the words: medical claims travel as X12 837 (professional, institutional, dental); retail pharmacy claims as NCPDP D.0, which F6 replaces between 2027-08-14 and 2028-04-14 (as of 2026-12-23; [10]).
- Why Evio: owned by six Blue Cross plans; Blue Cross Blue Shield of Michigan credits its biosimilar work with Evio for moving about 99% of members on Humira and Stelara to biosimilars and saving $80 million in 2025 (as of 2026-02-17; [13]).
- If pay comes up: the form asked no pay question; the posted base is $100,000 to $130,000 plus variable pay (as of 2026-12-22; [1]), so name a figure inside that range.

## Interview steps, in order (More important)

Typical: not published, and no candidate report exists for Evio Pharmacy Solutions (as of 2026-12-23; [2] [17]). The Glassdoor employer page "EVIO" holds project engineer reports from India (2022 and 2023, with PLC and HMI questions) and a sales manager report from Andheri, India (interview in 2019), so it is another company ([17]). Time to offer: not reported. This posting gives no deadline; the associate posting from the same team takes applications until January 4 and reviews them in the first week of January ([4]), so a reply in January 2027 is likely [inferred from JD]. The steps below come from Evio's own postings.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application review | Resume plus the form's one AWS question; automated or AI-assisted tools may help, with people involved | Recruiting team | Years on AWS, the named services, claims data | [1] [3] employer pages |
| 2 | Recruiter or HR call | Phone or video, never text only; length not reported | Recruiter or HR | Fit, AWS history, claims data, pay | [1] employer page |
| 3 | Technical rounds | Not reported: platform, length, live or take-home unknown | Engineers; Technology is led by a Head of Technology | Not reported; the posting points to SQL, Python and AWS data design | [8] employer page; no report |
| 4 | Online test or take-home | Not reported | | | No source |
| 5 | Final or leader round | Not reported | | | No source |

## What each round tests, and how to prepare (More important)

### Recruiter or HR call (More important)
- What they probe: not reported. Besides the contact, LinkedIn and work authorization fields, the form's one screening question was about AWS work with Glue, Lambda, Step Functions and MWAA (Airflow), and which service you know best (as of 2026-12-23; [3]), so expect it again.
- Check first: Evio never interviews by text only, and its real mail comes only from @evio.com addresses (as of 2026-12-22; [1]).
- Likely questions [inferred from JD]: Walk me through your AWS work: which services, for how long, at what scale? Have you worked with medical or pharmacy claims, or HL7? Tell me about leading other engineers. Why Evio?
- Follow-up depth: not reported. Expect "which of those ran in production?" after any list of services [inferred from JD].
- What a strong answer shows:
  - On your AWS history: answer as you did on the form (see report 186). The gap in plain words: your CV shows most of your cloud work on Azure; on AWS, a model deployed as an API, with S3, EC2, Lambda and SageMaker in the skills list; Glue, Step Functions and MWAA are not in it (report 186).
  - Technical leadership: you led a team of 4 engineers as technical lead and reviewed code ([Leadership] Technical lead and product owner at Proptimal).
  - Why Evio: drug costs and biosimilars ([13]), and claims analytics that six owner plans use ([1] [9]).

### Technical round: SQL and Python (More important)
- What they probe [inferred from JD]: advanced SQL on Redshift, Aurora or PostgreSQL, including views, stored procedures and triggers; Python for ETL (as of 2026-12-22; [1]). No reports either way on the format or platform.
- Likely questions [inferred from JD]:
  - From pharmacy claims that include reversals, find each member's paid amount per month for one drug, and the top prescribers.
  - Turn that into a view; then a stored procedure that rebuilds a summary table each night. When would you use a trigger, and why do many teams avoid them?
  - In Python: read a daily claims file with bad rows, remove duplicates on claim number and fill date, and count what you rejected and why.
- Follow-up depth: not reported for Evio. A prep site's AI-generated snapshot of a 2026 data engineer loop at another health insurer describes a 60-minute SQL and Python screen: a 30-day readmission query with window functions, then how to scale a Python job that flattens nested claims JSON, with Spark ([16]) [third-party, not checked; another employer].
- What a strong answer shows:
  - Counts reconciled against the source before any total is trusted: [Data Accuracy] Lost rows in the Proptimal extraction pipeline.
  - A SQL Server warehouse made 20% faster, with automated ETL: [Performance] Warehouse performance at Yatta Ops. Stored procedures are not in your CV (report 186), so say which SQL objects you really wrote.
  - Checks that run on every load: [Automation] Validation automation at Stampin' Up! (Great Expectations).

### Technical round: AWS data design (More important)
- What they probe [inferred from JD]: data lakes, warehouses, bulk ingestion and transaction processing; Glue ETL, Step Functions, Lambda, Kinesis, S3, Redshift and RDS; caching, partitioning and batching; tuning for speed and cost; HIPAA access control and data protection (as of 2026-12-22; [1]). Evio's 2026 full stack posting adds Glue (PySpark), ECS and Fargate, Apache Iceberg, GitHub Actions and CDK or Terraform (as of 2026-05-22; [6]); its 2026 data engineer posting adds MWAA (Airflow), Aurora and stored procedures over medical and Rx claims (as of 2026-05-07; [7]).
- Likely questions [inferred from JD]:
  - Design the daily claims pipeline from "The 15-minute version". Where do you partition, and on which column?
  - A plan sends the same file twice, or a day late. What happens downstream, and how do you make a rerun harmless?
  - When would you use Kinesis instead of a nightly batch, and Step Functions instead of MWAA?
  - A Redshift join is slow: what do you check first (the plan, distribution and sort keys, table statistics)?
  - How do you keep PHI safe: encryption, IAM roles with least privilege, access logs, and only the fields a task needs ([20])?
- Follow-up depth: not reported for Evio. In the snapshot from another insurer, the design round pressed on slowly changing provider data, late-arriving claims, batch plus incremental loads and limiting access to PHI ([16]) [third-party, not checked; another employer].
- What a strong answer shows:
  - Loads that can run twice without harm, with late rows handled (the `pipes` subject).
  - The Azure to AWS map said plainly: Synapse and Data Lake Storage to Redshift and S3, Spark jobs to Glue, the same Terraform habits.
  - [Capacity] Platform capacity at Volvo Cars: Terraform, Kubernetes, autoscaling, logging and metrics.

### Final or leader round: leadership and team (Less important)
- What they probe [inferred from JD]: technical guidance and mentoring, architecture decisions, backend standards, and work with product managers and analysts (as of 2026-12-22; [1]).
- Likely questions [inferred from JD]: How do you review a junior engineer's pipeline? Tell me about a design you changed after pushback. How do you set CI/CD standards for a team?
- Follow-up depth: not reported.
- Stories: [Leadership] Technical lead and product owner at Proptimal; [Community] Guiding the Aden/Hive open-source project (pull request reviews and CI/CD practices).

### Online test or take-home (Less important)
- No source names one for any Evio role, and the posting names none; no reports either way ([1] [4]). If the recruiter names a platform, practice that kind of task (`tests`).
- Follow-up depth: not reported.

## Values and the behavioral round (More important)

- Stated values: Empathy, Diversity, Adventure, Relentless, Transparency, Excellence. Relentless means being guided by evidence and data; Adventure means thriving in ambiguity, failing fast and pivoting (as of 2026-12-22; [1]); the team page lists the same six (as of 2026-12-23; [8]).
- What the round looks for: not published, and its style is not reported; use short STAR answers with a number [inferred from JD].
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: evidence before conclusions (Relentless).
  - [Automation] Validation automation at Stampin' Up!: checks on every load (Excellence).
  - [Deployment] Cancer-detection model on AWS: your AWS deployment for a health use case; have the answer on how the model was validated ready (Excellence).
  - [Leadership] Technical lead and product owner at Proptimal: written specs and code review (Transparency).

## Company facts (Less important; first three bullets More important)

- (More important) What it sells, and to whom: help with high-cost drugs for health plans: claims analytics (real-world evidence studies run on the Aetion Evidence Platform and delivered in the Evio Insights portal, over more than 20 million lives of medical and pharmacy claims; and Evio Compass, which runs algorithms across medical and pharmacy claims to find high-risk patients), contracts with drug makers, Evio Connect advice inside the prescriber's EHR, and Evio Engage reporting (as of 2026-12-23; [9]). Owned by six Blue Cross plans (as of 2026-12-22; [1]); Wellmark joined in 2025 (as of 2025-03-06; [14]). A founding investor in Synergie Medication Collective, a Blue Cross drug contracting company for drugs given in a clinic (as of 2023-01-05; [15]) [2023 source, fact unchanged]; Evio's CEO sits on Synergie's board (as of 2026-12-23; [8]). LinkedIn shows the 11 to 50 size band (as of 2026-12-23; [18]).
- (More important) The team: Technology, led by a Head of Technology; no CTO is listed (as of 2026-12-23; [8]). It is hiring three roles at once: this one, Associate AI Software Engineer and Systems Analyst (as of 2026-12-23; [2]). The 2026 postings show the stack: Python first, Lambda, Step Functions, Glue (PySpark), API Gateway, ECS and Fargate, S3, Redshift, Iceberg, Aurora, MWAA, GitHub Actions, CDK or Terraform (as of 2026-05; [6] [7]).
- (More important) News: no 2026 press release, funding, layoff, acquisition or leadership change found (as of 2026-12-23; [11]). The latest dated items: Evio Access for drug makers (2025-02; [12]), Wellmark as sixth owner (2025-03; [14]), and Blue Cross Blue Shield of Michigan's 2025 biosimilar results (2026-02; [13]).
- Claims standards for context: X12 837 version 5010 for medical claims, except retail pharmacy (as of 2026-03-16; [19]); NCPDP D.0 for retail pharmacy until F6, which may be used from 2027-08-14 and is the only one allowed from 2028-04-14 (as of 2026-12-23; [10]). The Systems Analyst posting names NDC and HCPCS drug reference codes, rebate operations and drug contracting (as of 2026-10-26; [5]).

## Five questions to ask (More important)

1. Your 2026 postings name Glue (PySpark), Step Functions and MWAA. Which one runs the main claims pipelines today, and why that choice? [[3] [6] [7]]
2. The full stack posting names Apache Iceberg. Are claims tables moving to Iceberg on S3, or staying in Redshift? [[6]]
3. Do the six owner plans send medical and pharmacy claims in one format, or one per plan, and who maps them? [[1] [9]]
4. Retail pharmacy claims move from NCPDP D.0 to F6 between August 2027 and April 2028. Will that change the files you receive? [[10]]
5. For Evio Compass and the studies behind Evio Insights, which claims data does this team prepare, and how is it checked before analysts use it? [[9]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data engineer](../../site/prepare.html?job=data-eng) (for a coding round, also [Software engineer](../../site/prepare.html?job=swe))

In order of importance:
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: daily claims loads that can run twice without harm; MWAA is Airflow.
- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: advanced SQL with window functions, and totals you can check.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: Python is the main language of the posting, so a live task on messy data is possible; no reports either way.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Redshift speed and cost; its deeper texts cover Glue and Redshift on AWS.
- More important: [Spark and Kafka](../../site/subject.html?id=stream) `stream`: Glue runs Spark; Kinesis is named.
- More important: [Queues, events and workflows](../../site/subject.html?id=messages) `messages`, [Lambda](../../site/subject.html?id=lambda) `lambda` and [Ship a Lambda function: packages, versions and limits](../../site/subject.html?id=lambda-ship) `lambda-ship`: Step Functions and serverless functions.
- More important: [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`: HIPAA, PHI, HL7, and a short note on 837 and NCPDP claims.
- More important: [Permissions: IAM, credentials and secrets](../../site/subject.html?id=iam) `iam`: access control and data protection.
- More important: [Data quality](../../site/subject.html?id=quality) `quality` and [Data modeling](../../site/subject.html?id=model) `model`: checks on each load; members, claims and slowly changing provider data.
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`, [Pushback, changes and proof](../../site/subject.html?id=design-defend) `design-defend` and [Why this, and what happens when it breaks?](../../site/subject.html?id=design-ask) `design-ask`: an AWS data design round is likely [inferred from JD].
- More important: [Azure operations](../../site/subject.html?id=azure) `azure` and [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: say your Azure work in AWS terms, honestly.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform` and [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: infrastructure as code and CI/CD are named.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project` and [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`.
- More important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health`: claims data is required; how a claim moves from provider to payer, and what one claim line holds.
- More important: [Medicare claims, drug claims and payment checks](../../site/subject.html?id=hc-payment) `hc-payment`: claims data is required: NDC codes, paid against reversed pharmacy claims, real-time adjudication, PBMs and rebates.
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow` and [Queues, retries, limits and caches](../../site/subject.html?id=design-blocks) `design-blocks`: tuning, caching and batching are named.
- More important: [CloudWatch, X-Ray and CloudTrail](../../site/subject.html?id=watch) `watch` and [API Gateway](../../site/subject.html?id=apigw) `apigw`: monitoring, and the API layer the posting names.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle` and [Online tests](../../site/subject.html?id=tests) `tests`: no reports either way, and the posting names no test.
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: the recruiter call may cover pay; name a figure inside the posted range.
- Less important: [AI and software engineer interviews, and the rules on AI tools](../../site/subject.html?id=rounds-ai) `rounds-ai`: how software engineer loops run elsewhere, since no Evio report exists.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Views and triggers in practice. The database review defines them in one line each, with no exercise.
- MWAA, the AWS-managed version of Airflow (minor). The site covers Airflow itself.

## Gaps and how to answer them (Less important)

- Multi-year, AWS-only work (missing, report 186): answer as you did on the form (see report 186). The gap: your CV shows most of your cloud work on Azure, and Glue, Step Functions and MWAA are not in it. Then map the pattern. Do not stretch any AWS claim.
- Health care claims data (required, missing): "I have not worked with claims." Then show the habits: reconcile counts, reject bad rows with reasons, handle reversals and late records, and keep PHI to the minimum a task needs ([20]).
- 5+ years with technical leadership (partial, report 186): your years fall short; lead with the technical lead role and the code reviews.
- Stored procedures, API Gateway and Glue (partial): name what you used in production and what you studied, separately.
- HIPAA (missing): encryption at rest and in transit, least-privilege IAM, access logs, the minimum necessary standard ([20]), and synthetic data in tests, as Evio's associate posting requires for AI testing ([4]).

## Sources (Can skip)

1. Evio (Greenhouse), "Software Engineer (AWS / Python)" (requisition 117), https://job-boards.greenhouse.io/evio/jobs/4766664005, first published 2026-12-22, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Evio, Greenhouse job list with content, https://boards-api.greenhouse.io/v1/boards/evio/jobs?content=true, read 2026-12-23. employer page
3. Evio, Greenhouse job data with the application questions, https://boards-api.greenhouse.io/v1/boards/evio/jobs/4766664005?questions=true, read 2026-12-23. employer page
4. Evio (Greenhouse), "Associate AI Software Engineer", https://job-boards.greenhouse.io/evio/jobs/4765515005, 2026-12-17, read 2026-12-23. employer page
5. Evio (Greenhouse), "Systems Analyst", https://job-boards.greenhouse.io/evio/jobs/4747846005, 2026-10-26, read 2026-12-23. employer page
6. Evio, "Senior Full Stack Engineer (AWS/Cloud Native)" (copy on Built In), https://builtin.com/job/senior-full-stack-engineer-aws-cloud-native/8908464, removed 2026-05-22, read 2026-12-23. employer page
7. Evio, "Data Engineer (Remote)" (copy on Built In), https://builtin.com/job/data-engineer-remote/8174665, removed 2026-05-07, read 2026-12-23. employer page
8. Evio, "Team", https://www.evio.com/team, read 2026-12-23. employer page
9. Evio, "Solutions", https://www.evio.com/solutions, read 2026-12-23. employer page
10. Cornell Legal Information Institute, 45 CFR 162.1102 (standards for health care claims), https://www.law.cornell.edu/cfr/text/45/162.1102, read 2026-12-23. news and other
11. Evio, "News", https://www.evio.com/news, read 2026-12-23 (items undated). employer page
12. Evio, "Announcing Evio Access", https://www.evio.com/article/announcingevioaccess, 2025-02-25, read 2026-12-23. employer page
13. MI Blues Perspectives (Blue Cross Blue Shield of Michigan), 2025 biosimilar program results, https://bcbsm.mibluedaily.com/stories/pharmacy/blue-cross-blue-shield-of-michigan-biosimilar-program-saves-members-customers-over-90-on-specialty-drugs-in-2025, 2026-02-17, read 2026-12-23. news
14. PR Newswire, Evio names Wellmark its newest health plan investor, https://www.prnewswire.com/news-releases/evio-pharmacy-solutions-announces-wellmark-as-its-newest-health-plan-investor-in-effort-to-address-high-cost-medications-302393207.html, 2025-03-06, read 2026-12-23. news
15. Managed Healthcare Executive, report on the launch of Synergie Medication Collective, https://www.managedhealthcareexecutive.com/blue-cross-organizations-launch-drug-contracting-collective, 2023-01-05, read 2026-12-23. news
16. LockedIn AI, Elevance Health senior data engineer practice snapshot (the page calls itself AI-generated), https://www.lockedinai.com/company-details/ELV/239996aa-c33f-4f53-bd31-089e543969c4, 2026-03-13, read 2026-12-23. news and other (prep site; not counted as a candidate report)
17. Glassdoor, employer page "EVIO" (E1150032; project engineer reports from India, another company), https://www.glassdoor.co.nz/Interview/EVIO-Interview-E1150032-RVW79653142.htm, read 2026-12-23 as a search summary. news and other (checked and excluded)
18. LinkedIn, Evio Pharmacy Solutions company page, https://www.linkedin.com/company/eviopharmacysolutions, read 2026-12-23 as a search summary. news and other
19. CMS, "Adopted Standards and Operating Rules", https://www.cms.gov/about-cms/what-we-do/administrative-simplification/hipaa/adopted-standards-operating-rules, updated 2026-03-16, read 2026-12-23. news and other
20. Cornell Legal Information Institute, 45 CFR 164.502, part (b), the minimum necessary standard, https://www.law.cornell.edu/cfr/text/45/164.502, read 2026-12-23. news and other
