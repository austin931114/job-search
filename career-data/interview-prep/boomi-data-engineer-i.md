# Interview Intel: Boomi, Data Engineer I

**URL:** https://job-boards.greenhouse.io/boomilp/jobs/6303431004
**Legitimacy:** High Confidence (employer's Greenhouse board, a requisition number, a specific stack; posted a day before the evaluation; [16])
**Report:** [159](../reports/159-boomi-2026-12-23.md)
**Tracker:** #159, score 3.9/5, status Applied (as of 2026-12-23); applied 2026-12-23 in the owner-approved batch 5 of that day ([16] [17])
**Researched:** 2026-12-23
**Sources:** 10 Glassdoor reviews (3 for data or BI roles, from 2023 and 2024; 7 for other roles, some of which may be the same review; all read as search summaries, none in full), Blind posts not searched, Reddit threads not searched, LeetCode Discuss posts not searched, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 0 other candidate reports (one search of Indeed, Prepfully and Jointaro returned only Glassdoor pages), 11 employer pages, 5 news and other, including 1 aggregator page that is not counted as a report and anonymous employee reviews (10 candidate reports in all, 3 of them from 2025 or 2026, none of those 3 for a data role). Glassdoor refuses automated reads, so every Glassdoor fact here is a search summary. Also 5 local sources: the evaluation report, the tracker, the application draft, an earlier online assessment note and the research notes.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech (an online SQL test, or a HackerRank technical interview), panel-mixed (1 to 3 interviews with peers, a cross-functional partner or the manager's manager; a group interview with two team members was reported for a BI role)
**Evidence strength:** Medium to Weak: Boomi's own 2023 blog lists its steps, with HackerRank for technical roles ([21]) [2023 source; no newer employer page found]; but the only data and BI reports (3, from 2023 and 2024, read as search summaries) are older still, and no report exists for Data Engineer I or for any data role in 2025 or 2026.
**Process in one line:** Boomi's 2023 page: a 30-minute recruiter call, up to an hour with the hiring manager, then 1 to 3 interviews with peers, a partner team or the manager's manager; technical roles may get a HackerRank technical interview or a presentation on an assignment; 2023 and 2024 data reports add a timed SQL test [candidate reports only]; time to offer not reported.
**Study first:** [SQL](../../site/subject.html?id=sql), [CodeSignal and HackerRank](../../site/subject.html?id=oa-code), [dbt](../../site/subject.html?id=dbt)
**Biggest risk:** Snowflake, dbt and Airflow, the core of the stack, are not in your CV, and a timed HackerRank SQL test may come first, so practice timed SQL and have an honest line on each tool before the recruiter call.

## The 15-minute version (More important)

- The evidence is thin and old. Boomi's blog lists its steps: a recruiter reads the application; a phone call of about 30 minutes with a recruiter (your background, what you want from the job, work authorization and the rest of the process); a first round of up to about an hour, usually with the hiring manager; then 1 to 3 more interviews with peers, a cross-functional partner or the manager's manager. Technical roles may get a technical interview on HackerRank, and you may be asked to prepare a presentation on an assignment (2023-03-16, as of 2026-12-23; [21]) [2023 source; no newer employer page found]. The careers page and the posting give no steps ([1] [3]). The only data and BI reports are 3 Glassdoor search summaries from 2023 and 2024 ([9]); none is for this title, and none of the 3 reports from 2025 or 2026 is for a data role ([10]). How sure: Medium on the steps, which come from Boomi itself but are from 2023; Low to Medium on what each round asks.
  - Corrected on 2026-12-23 (review): the card said Boomi publishes no steps. Boomi's 2023-03-16 blog post on what to expect in its interviews lists them ([21]).
- The likely technical gate is a timed SQL test or a HackerRank technical interview. Boomi names HackerRank for technical roles ([21]), and the form's accommodation note gives "extra time on assessments" as its example ([2]). Data and BI reports describe a HackerRank-style SQL test of 3 questions, or 30 to 45 minutes with 3 SQL and 3 easy programming questions ([9]) [candidate reports only; 2023 and 2024]. Practice timed SQL (joins, GROUP BY, window functions, removing duplicates) and short Python.
- Expect every named tool to be checked: in 2023 the recruiter seemed to want a close match to the posting, and the candidate struggled for lack of pure ETL experience ([9]) [candidate reports only]. The stack: Airflow, Snowflake, dbt, AWS, Rivery, Boomi, Python and Terraform ([1]). Know OLAP versus OLTP, which was asked ([9]).
- Biggest gap: Snowflake, dbt and Airflow, the core of the stack, are not in your CV; you have Azure Synapse, BigQuery and GitHub Actions ([16]). Honest answer: "I haven't used Snowflake, dbt or Airflow at work. The SQL, ETL and data quality work is the same, and here is how each of them works."
- Why us: the team builds the data that every Boomi department uses ([1]), and Boomi sells data integration itself: it bought Rivery, which the team runs, and in October 2026 bought Elementary Data, a data observability company, which Boomi now lists among its products ([7] [12] [23]). The form asked what excites you most about Boomi, so give the same answer again ([2]).
  - Corrected on 2026-12-23 (review): the card said Boomi had only agreed to buy Elementary Data. Constellation Research reported on 2026-10-19 that Boomi "has acquired" it ([12]).
- Level and pay: the title asks 1 to 2 years and pay is not posted ([1]). Ask for the range in the first call ([16]), and have a short answer on why this level (`hire-fit`).

## Interview steps, in order (More important)

Typical: Boomi's 2023 blog lists a recruiter call, a hiring manager round and 1 to 3 more interviews, with a HackerRank technical interview or a presentation on an assignment possible (2023-03-16, as of 2026-12-23; [21]) [2023 source; no newer employer page found]; time to offer not reported. No report covers Data Engineer I. The details below come from that page and from Glassdoor search summaries for a Sr Data Engineer (June 2023 and May 2024) and a Senior Advisor, Business Intelligence (2024), plus other roles ([9] [10]) [candidate reports only]. Where the online test falls against the hiring manager round is not known [inferred]. The 2025 and 2026 reports, all for other roles, skew negative: slow processes, a hiring freeze after several rounds, a rushed interviewer ([10]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | Boomi (2023): a recruiter reads the application, then a phone call of about 30 minutes for the hiring team | A recruiter | Your background, what you want from the job, work authorization; the rest of the process (Boomi). In 2023 the recruiter seemed to want a close match to the posting (reported) | [21] employer page [2023 source]; [9] [candidate reports only; 2023 source] |
| 2 | Online test | Likely; platform not named for this role. BI (2024): a HackerRank-style SQL test of 3 questions, reviewed by HR. Sr Data Engineer (2023): 30 to 45 minutes, 3 SQL and 3 programming questions | None; HR reviewed the BI test | Timed SQL; easy programming | [2] form; [18]; [9] [candidate reports only] |
| 3 | Hiring manager round | Boomi (2023): up to about an hour | Usually the hiring manager | Your experience against the role, the team's purpose, structure and goals, and the manager's style; bring your own questions (Boomi) | [21] [2023 source] |
| 4 | Technical interview | Boomi (2023): technical roles may have one on HackerRank. Not reported for this role. Reported: OLAP versus OLTP (2023); an SQL query, join types and Java coding (engineering, date not shown); two senior developers (software engineering) | Data engineers [inferred] | SQL, pipeline design, the named tools [inferred from JD] | [21]; [9] [10] [candidate reports only] |
| 5 | 1 to 3 more interviews | Boomi (2023): with peers, a cross-functional partner or the manager's manager. BI (2024): a group interview with 2 team members. Sr Data Engineer (May 2024): a casual interview of pre-written questions about your experiences, not right or wrong answers, with a conflict question | Peers, a partner team, the manager's manager | Your experiences, conflict, a complex data integration project | [21]; [9] [candidate reports only] |
| 6 | Presentation on an assignment, possible | Boomi (2023): you may be asked to prepare one. Not reported for any data role; an SDR loop had a take-home | Not reported | Not reported | [21]; [10] [candidate reports only] |

- Other Boomi roles, for the shape only ([10]) [candidate reports only]: SDE, Bengaluru, late 2025: four rounds, the first an online multiple-choice test of medium difficulty. Software engineering: an HR call, a talk with someone in the department, then a technical interview with two senior developers. Customer success: a recruiter, then two CS managers. SDR, Vancouver: a phone screen, a take-home, two SDR managers, then the VP of Sales.
- Posting check: open on 2026-12-23; pay still not posted ([2] [16]).

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Employer prep page: about 30 minutes by phone with a recruiter who interviews for the hiring team; it covers your background, what you want from the job, work authorization, and the rest of the process (2023-03-16; [21]) [2023 source].
- Reported: the 2023 recruiter focused on skills and seemed to want a close match to the posting; the candidate called the overall experience not great ([9]) [candidate reports only; 2023 source].
- The form already asked, in full sentences, what excites you most about Boomi; whether you used AI on your resume or application; which languages you speak professionally; any relationship with a Boomi employee; and accommodations ([2]). If the AI question comes up again, give the same answer you gave on the form (see the application draft, ../application-drafts/159-boomi-2026-12-23.md; [24]), and if you used AI, say how in the same words each time (the tracked draft is now a short stub; the full draft is in `private/application-drafts/159-boomi-2026-12-23.md`, not in git).
- Follow-up depth: not reported.
- Ask: which test comes next, on which platform, for how long, and whether AI tools are allowed in it; and the pay range, which is not posted ([1] [16]).
- A strong answer shows: each named tool covered, with what you have used and what you have not (`worktools`); why the internal data team; why this level.

### Online test: timed SQL, maybe Python (More important)
- Topics and timing only, by rule. Reported [candidate reports only]: a HackerRank-style SQL test of 3 questions, reviewed by HR (Senior Advisor, BI, 2024); 30 to 45 minutes of coding with 3 SQL and 3 programming questions, the programming ones called easy LeetCode-style (Sr Data Engineer, June 2023); an SQL query and a question on join types (engineering, date not shown) ([9] [10]).
- Employer: Boomi's 2023 page says technical roles may have a technical interview on HackerRank ([21]) [2023 source]; the accommodation help text gives extra time on assessments as an example ([2]); an earlier repo note drew the same conclusion from the form and found no platform named in the posting ([18]). An aggregator repeats the HackerRank line from Boomi's page (not counted; [11]).
- Follow-up depth: a timed test; no live follow-up reported, and no difficulty above easy reported.
- Prepare [inferred from JD and reports]: joins (inner, left, and rows with no match), GROUP BY with HAVING, window functions (ROW_NUMBER to remove duplicates, running totals, LAG), dates, and exactly the output columns the task asks for; short Python on lists, dictionaries and strings.
- A strong answer shows: exact output, edge cases checked (NULLs, duplicates, ties), and a submit after each working improvement (`oa-code`).

### Technical interview: SQL, pipelines and the named tools (More important)
- Reported: OLAP versus OLTP (2023; [9]); join types (engineering; [10]); and, for a role and round not shown, how familiar you are with APIs, with examples (2025; [20]) [candidate reports only]. Answer with your level in one sentence, two APIs you built clients for, and where your experience ends.
- Likely questions [inferred from JD]: an incremental load design; safe reruns; dbt tests and sources; Snowflake warehouse sizing and credits; Airflow retries and backfills; how you found the root cause of a data quality bug; CI/CD for data code; a Terraform change to AWS ([1]).
- A closed Sr. Data Engineer posting for Boomi's IT Data Management team named Boomi, Boomi Data Hub and MDM, Snowflake, dbt, Airflow, Rivery, Python, SQL, AWS, Azure, Tableau and Power BI ([8]). It is probably the same IT data group [inferred], so Boomi's master data product (Data Hub) may come up.
- Follow-up depth: the 2023 candidate struggled because they lacked pure ETL experience ([9]) [candidate reports only]; expect questions on each named tool.
- A strong answer shows:
  - Your Spark ETL pipelines and Great Expectations checks told in this team's terms: load, test, monitor ([16]).
  - Honest tool lines: "Synapse and BigQuery, not Snowflake; GitHub Actions, not Airflow" ([16]), then how each named tool works.
  - A load that can run twice without harm, and a check that the total is right.

### Hiring manager round, then 1 to 3 more interviews (More important)
- Employer prep page: a first round of up to about an hour, usually with the hiring manager, on your experience against the role, the job's purpose, the team's structure and goals, and the manager's style, so prepare your own questions; then 1 to 3 more interviews with peers, a cross-functional partner or the manager's manager. Boomi's tips name behavioral questions that start "Tell me about a time when" (2023-03-16; [21]) [2023 source].
- Reported [candidate reports only]: a group interview with 2 team members (Senior Advisor, BI); pre-written questions about the candidate's own experiences rather than right or wrong answers, and a question on handling conflict (Sr Data Engineer, May 2024); a complex data integration project you worked on (2023 or 2024; [9]).
- Likely [inferred from JD]: how you would triage requests from other departments; explaining a data issue to a business user; how you use AI tools for development, documentation and analysis ([1]).
- Follow-up depth: not reported.
- A strong answer shows: one integration project told end to end with a number; a root-cause fix; plain words for a non-technical partner.

### Presentation on an assignment, possible (Less important)
- Boomi's 2023 page says you may be asked to prepare a presentation on an assignment ([21]) [2023 source]. Not reported for any Boomi data role; an SDR loop had a take-home ([10]) [candidate reports only]. Ask the recruiter whether this role has one.
- Follow-up depth: not reported.

## Values and the behavioral round (More important)

- Values (careers page, as of 2026-12-23; [3]), the same three that close the posting ([1]):
  - Be Bold: pursue the vision, think beyond limits, own results.
  - Be You: show up as yourself, value others' strengths.
  - Be Boomi: commit to excellence, stay focused and united, own the experience for customers and partners.
- Style: pre-written questions about your own experiences, and a conflict question (Sr Data Engineer, May 2024; [9]) [candidate reports only]. No scoring method is published ([3]).
- Stories to have ready (headings from story-bank.md):
  - A root-cause fix: [Data Accuracy] Lost rows in the Proptimal extraction pipeline.
  - Data quality, and the reported "complex data integration project": [Automation] Validation automation at Stampin' Up! (with the Spark ETL pipelines there; [16]).
  - Faster or cheaper: [Performance] Warehouse performance at Yatta Ops.
  - Terraform and platform work: [Capacity] Platform capacity at Volvo Cars.
  - Not in the bank: a conflict with a coworker or another team (a reported question; [9]), and a disagreement with a business partner over a metric definition. Do not invent either; see "Stories still needed" in story-bank.md.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: the Boomi Enterprise Platform: integration (iPaaS, a cloud service that connects applications and data [general term]), API management, Data Integration (formerly Rivery), Data Hub, managed file transfer (Thru) and Agentstudio for AI agents (as of 2026-02-04 and 2026-10-19; [4] [12]). Boomi Data Hub is, in Boomi's words, a lightweight master data management (MDM) product that merges records into one trusted record and syncs it back to the source systems (product page, as of 2026-12-23; [22]); Elementary Data, for data observability, is now listed as a Boomi product too ([23]). A September 2026 release calls Boomi "the data activation company for AI" ([6]). 30,000+ customers, over a quarter of the Fortune 500, and 800+ partners; a Gartner Magic Quadrant Leader for iPaaS for the 12th year in a row (2026-02-04; [4]). Francisco Partners and TPG agreed to buy Boomi from Dell for $4 billion on 2021-05-02 ([14]) [2021 source; no later ownership change found]. Steve Lucas has been Chairman and CEO since December 2022 ([14] [6]). Headquarters: Conshohocken, Pennsylvania ([14]). More than 2,200 employees (2026-09-24; [6]).
- (More important) The team: the Data Warehouse team in Data Engineering (Greenhouse department IT) serves internal business users in every department and owns ELT from planning and design to development and testing. Its stack is Airflow, Snowflake, dbt, AWS, Rivery, Boomi, Python and Terraform; the duties also include CI/CD for data code, AI tools, and triaging requests to the team (as of 2026-12-23; [1]). Remote US, with base locations Austin and Conshohocken; requisition JR106480 ([1] [2]). Pay: not posted, while 28 of the 47 postings on Boomi's board show pay ([2]); the closed senior posting's pay was for 7+ years and is no guide to this title ([8]) [inferred].
- (More important) News, 2024 to 2026:
  - December 2024: the Rivery deal (Business Wire release dated 2024-12-12; MergerLinks dates the agreement 2024-12-17; search summaries; [7]).
  - May 2025: Thru, a managed file transfer company, announced ([14]); Boomi later said Thru adoption rose more than 270% after the deal ([4]).
  - 2026-02-04: a momentum release: the Vancouver team grew to 250+, and headcount rose nearly 40% over three years; its two counts of agents in production disagree, so quote neither ([4]).
  - 2026-05-13: a letter of intent to acquire Lunar.dev, an AI and MCP gateway company, to become part of Boomi Connect ([5]). BoomiWorld 2026 was in Chicago that week, and Reworked later described the purchase as made in July (search summaries; [13]).
  - 2026-09-24: a new CFO named, after seven and a half years at Proofpoint ([6]).
  - 2026-10-19: acquired Elementary Data, a data observability company that began as an open-source project, offers an MCP server and is used by 1,500+ data teams; terms not disclosed; Boomi's second acquisition of 2026 ([12]). Boomi's platform pages list it as a product (as of 2026-12-23; [23]).
    - Corrected on 2026-12-23 (review): the card said Boomi agreed to acquire it; Constellation Research reports the purchase as done ([12]).
  - Layoffs: no official announcement found for 2025 or 2026; anonymous employee reviews claim repeated cuts, without dates or numbers (search summaries, unverified; [15]).
- Interview statistics (search summaries): the Glassdoor SDE 1 page shows difficulty 3 of 5 and 100% positive from one rating; the two company averages seen disagree, so neither is quoted here ([10]).

## Five questions to ask (More important)

1. The team runs Rivery, which Boomi now sells as Boomi Data Integration. Does the warehouse team use Boomi's own products first and feed problems back to Product? [[1] [4]]
2. Boomi bought Elementary Data in October 2026. Will the team use it for tests and monitoring on the dbt and Snowflake stack? [[12] [23] [1]]
3. How is Snowflake cost tracked per dbt model, and what does cost tuning look like from week to week? [the posting's duty to tune for performance and cost; [1]]
4. Which loads run in Airflow and which in Rivery or Boomi, and who owns each? [the stack in [1]]
5. How do requests from other departments reach the team, and how are they triaged and prioritized? [the posting's duty to triage requests; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data engineer](../../site/prepare.html?job=data-eng)

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql`: very strong SQL is required ([1]), and all 3 data and BI reports describe a SQL test ([9]).
- More important: [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: Boomi says technical roles may have a technical interview on HackerRank ([21]), and the BI test was HackerRank-style ([9]); it covers matching SQL output exactly.
- More important: [dbt](../../site/subject.html?id=dbt) `dbt`: named in the stack and the essential requirements ([1]), and a gap ([16]).
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Snowflake is named, with tuning for performance and cost ([1]), and a gap ([16]).
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: Airflow is named; build, test and monitor pipelines that can rerun safely ([1]); Airflow is a gap ([16]).
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: working Python is required ([1]), and the 2023 test had 3 programming questions ([9]).
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Snowflake, dbt, Airflow, Rivery and Boomi are named and not in your CV ([16]), and the 2023 recruiter checked tools closely against the posting ([9]).
- More important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: the form's accommodation note mentions extra time on assessments ([2]); ask which test it is and its rules; it covers accommodation requests.
- More important: [How a database works, and which kind to choose](../../site/subject.html?id=db-choose) `db-choose`: OLAP versus OLTP was asked (2023; [9]).
- More important: [Data modeling](../../site/subject.html?id=model) `model`: the job builds the pipelines and models behind analytics for every department, and OLAP came up ([1] [9]).
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: fixing data quality issues at the root cause is a duty ([1]).
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: Boomi's first round is up to about an hour, usually with the hiring manager ([21]) [2023 source].
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: Boomi's tips name tell-me-about-a-time behavioral questions ([21]), and a conflict question was reported ([9]).
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: a complex data integration project was a reported question ([9]).
- More important: [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`: Boomi's process starts with a recruiter call of about 30 minutes ([21]), and the 2023 recruiter checked skills closely against the posting ([9]).
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: at the easy level only: the 2023 report called its programming questions easy LeetCode-style ([9]); harder puzzles have no reports either way.
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: CI/CD for data code is named ([1]).
- More important: [Git](../../site/subject.html?id=git) `git`: an essential requirement ([1]).
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`: the team's infrastructure is managed with Terraform ([1]).
- More important: [AWS core services](../../site/subject.html?id=aws-core) `aws-core`: AWS is in the stack ([1]).
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: Rivery and Boomi move data between systems, and the team builds with both ([1]).
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: AI tools for development, documentation and analysis are a duty, and the form asked about AI use ([1] [2]).
- More important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: the form asked what excites you most about Boomi ([2]), and Boomi's tips say to research its platform and customers ([21]).
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: the title asks 1 to 2 years, and you have more ([1] [16]).
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: clear communication with non-technical partners is required ([1]).
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`: the team designs and delivers pipelines and transformations ([1]); no reports either way on a design round.
- More important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: the 2023 candidate struggled when the questions went past their ETL experience ([9]).
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: Boomi says you may be asked to prepare a presentation on an assignment ([21]) [2023 source]; no data-role report has one, and the posting names none, so it stays Less important.
- Less important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: a common data engineer task; not named; no reports either way.
- Less important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`: Snowflake tuning is in `warehouse`; this one covers plans and indexes; no reports either way.
- Less important: [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream`: Spark is in your CV, not in the posting; no reports either way.
- Less important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: analytics for all departments needs shared definitions; not named; no reports either way.
- Less important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`: timed tests and AI rules in data loops; the one BI report fits ([9]); no reports either way for this title.
- Less important: [Online tests](../../site/subject.html?id=tests) `tests`: the SDE loop in Bengaluru (late 2025) began with a multiple-choice test ([10]); ask which kind this role gets.
- Less important: [AI tools, proctoring and disclosure in tests](../../site/subject.html?id=oa-ai) `oa-ai`: ask for the AI rule of the test in writing; the form already asked about AI use ([2]); no reports either way.
- Less important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: Boomi sells itself as the data company for AI ([6]); not in the duties; no reports either way.
- Less important: [Technical basics for TPM interviews](../../site/subject.html?id=pm-techbasics) `pm-techbasics`: its answer on master data fits Boomi Data Hub and MDM, named in a closed senior posting ([8]); no reports either way.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: Boomi sells a subscription platform ([4]); no reports either way.
- Less important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: fixing pipeline issues may mean reading code you did not write [inferred]; no reports either way.
- Less important: [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`: 2025 and 2026 reports describe slow processes and a freeze after several rounds ([10]).

Missing from the site (checked 2026-12-23 with greps of site/data/subjects.js, the subject id list and the texts in site/data):
- How an integration platform (iPaaS) such as Boomi and a managed ELT tool such as Rivery (now Boomi Data Integration) work: their connectors, how they load into Snowflake, how they split loads with Airflow, and Boomi Data Hub for master data. No subject or text names Rivery or iPaaS, Boomi appears only as the source of one solutions engineer question, the design guide mentions a managed loader (Fivetran) only in passing, and `pm-techbasics` explains master data in general.

## Gaps and how to answer them (Less important)

- Snowflake and dbt are partial: Azure Synapse Analytics, BigQuery, data modeling and warehousing, but no Snowflake or dbt ([16]). "I've built on Synapse and BigQuery. I haven't used Snowflake or dbt at work; the modeling and SQL carry over, and here is how a dbt model, a test and an incremental model work."
- Airflow is partial: GitHub Actions and CI/CD practice for Aden/Hive, but no Airflow ([16]). "I've scheduled and tested code with GitHub Actions, not Airflow. A DAG of tasks with retries and backfills is the part I'd learn first."
- Rivery and the Boomi platform are missing ([16]). "I haven't used them. I've written loads from APIs into warehouses in code, which is the job these tools do without code."
- Level: an entry title, and you are above the experience asked ([16]). Present it as wanting hands-on data platform work ([16]); see `hire-fit`.
- A coding test is likely ([16]): practice timed SQL and easy Python before the recruiter call.
- AI use: the form asked whether you used AI on your resume or application. Give the same answer you gave on the form (see the application draft; [24]); if you used it, say how in the same words each time. Your CV names Claude Code ([16]).
- Pay: not posted, and a Data Engineer I title may pay low ([16]). Ask for the range in the first call. If asked for a number, give the one in report 159, section D, and keep it the same in every round.

## Sources (Can skip)

1. Boomi on Greenhouse, "Data Engineer I", https://job-boards.greenhouse.io/boomilp/jobs/6303431004, first published and updated 2026-12-22, open 2026-12-23 (saved copy: ../jds/159-2026-12-23_boomi_data-engineer-i.md). employer page
2. Greenhouse public boards API, Boomi (board boomilp, 47 postings) and job 6303431004 with its form, https://boards-api.greenhouse.io/v1/boards/boomilp/jobs?content=true and https://boards-api.greenhouse.io/v1/boards/boomilp/jobs/6303431004?questions=true, read in full 2026-12-23. employer page
3. Boomi, "Careers", https://boomi.com/company/careers/, read in full 2026-12-23 (no steps, tips or FAQ). employer page
4. Boomi, market momentum release, https://boomi.com/resources/resources-library/boomi-market-momentum-enterprises-standardize-ai-activation-platform/, published 2026-02-04, read in full 2026-12-23. employer page (release)
5. Boomi, intent to acquire Lunar.dev, https://boomi.com/resources/resources-library/lunar-dev-boomi/, published 2026-05-13, read in full 2026-12-23. employer page (release)
6. Boomi, release naming its new CFO, published 2026-09-24, read in full 2026-12-23 on boomi.com's resources library; its address names the executive, so it is not copied here. employer page (release)
7. Business Wire, Boomi's Rivery acquisition release, https://www.businesswire.com/news/home/20241212909154/en/Boomi-Boosts-Data-Management-Capabilities-With-Acquisition-of-Modern-Data-Integration-Provider-Rivery (URL dated 2024-12-12), and MergerLinks, https://app.mergerlinks.com/transactions/2024-12-17-rivery, read as search summaries 2026-12-23. employer page (release) and deal record [2024 source, fact unchanged]
8. Francisco Partners job board, Boomi "Sr. Data Engineer" (closed; shown as "6+ months ago"), https://careers.franciscopartners.com/companies/boomi/jobs/66477935-sr-data-engineer, read in full 2026-12-23. employer page (old posting copy)
9. Glassdoor, Boomi data and BI interview reviews (3 reports: Sr Data Engineer, June 2023 and May 2024; Senior Advisor, Business Intelligence, 2024), https://www.glassdoor.co.uk/Interview/Boomi-Interview-E2977934-RVW77791881.htm and https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW85258258.htm (the May 2024 report's URL was not shown), read as search summaries 2026-12-23. candidate report
10. Glassdoor, Boomi reviews and statistics for other roles (7 reports, some possibly the same review), for example https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW97486511.htm, https://www.glassdoor.com/Interview/Boomi-Interview-E2977934-RVW99802544.htm, https://www.glassdoor.co.in/Interview/Boomi-Software-Development-Engineer-SDE-1-Interview-Questions-EI_IE2977934.0,5_KO6,41.htm, https://www.glassdoor.co.in/Interview/Boomi-Software-Development-Engineer-SDE-Interview-Questions-EI_IE2977934.0,5_KO6,39.htm and https://static.glassdoor.co.uk/Interview/Boomi-Sales-Development-Representative-SDR-Interview-Questions-EI_IE2977934.0,5_KO6,42.htm, read as search summaries 2026-12-23. candidate report
11. hyring.com, Boomi interview process page (2026), https://hyring.com/jobseeker-toolkit/interview-questions/company/boomi, read as a search summary 2026-12-23. news and other (aggregator, not counted as a report)
12. Constellation Research, "Boomi acquires Elementary Data, adds data observability, quality, governance layer", https://www.constellationr.com/insights/news/boomi-acquires-elementary-data-adds-data-observability-quality-governance-layer, published 2026-10-19, read in full 2026-12-23. news
13. Reworked, https://www.reworked.co/information-management/boomi-buys-elementary-data-to-govern-ai-agents/, and a BusinessWorld photo caption on BoomiWorld 2026 in Chicago, https://www.bworldonline.com/?p=749640, read as search summaries 2026-12-23. news
14. Wikipedia, "Boomi, LP", https://en.wikipedia.org/wiki/Boomi,_LP, read in full 2026-12-23 (the article is flagged for promotional tone). news and other (reference)
15. Glassdoor, Boomi employee reviews that mention layoffs, for example https://static.glassdoor.be/Reviews/Employee-Review-Boomi-E2977934-RVW79729280.htm and https://www.glassdoor.ca/Reviews/Employee-Review-Boomi-E2977934-RVW85877169.htm, read as search summaries 2026-12-23. news and other (employee reviews, unverified)
16. Evaluation report 159, ../reports/159-boomi-2026-12-23.md, 2026-12-23. local file
17. Tracker, ../data/applications.md, row 159 (Notes column), read 2026-12-23. local file
18. Online assessment notes, ../../research_notes/Online assessments and screening tests/employers-a-to-e.md (the Boomi row), 2026-12-23. local file
19. Research notes, ../../research_notes/Employer interview cards Acquia to ELLKAY/group-7-deepgram-boomi-databento-cordance-appfire.md, section 2, the search log and the method notes, 2026-12-23. local file
20. Glassdoor, one Boomi interview review (2025, role not shown; one of the reviews counted in [10]), https://www.glassdoor.ie/Interview/Boomi-Interview-E2977934-RVW99802544.htm, read as a search summary by the site's solutions engineer research (site/data/interview/se-sources.js, entry qb2_boomi), 2026-12-23. candidate report
21. Boomi blog, "What to Expect During the Interview Process at Boomi", https://boomi.com/blog/boomi-interview-what-to-expect/, published 2023-03-16, read in full 2026-12-23 (the steps, HackerRank for technical roles, a possible presentation on an assignment, and tips; no timeline). employer page [2023 source; no newer employer page found]
22. Boomi, "Boomi Data Hub" product page, https://boomi.com/platform/data-hub/, no date shown (copyright 2026), read in full 2026-12-23. employer page
23. Boomi, Elementary Data product page, https://boomi.com/platform/elementary-data/, no date shown, read in full 2026-12-23 (it links Boomi's release on the purchase and a page saying Elementary is joining Boomi). employer page
24. Application draft 159, ../application-drafts/159-boomi-2026-12-23.md (now a short public stub; the form's questions and the answers given are in `private/application-drafts/`, not in git), read 2026-12-23. local file

Mandarin sources: one search on 2026-12-23 (search 15, Boomi data engineer with Chinese terms for interview write-ups and 1point3acres) found 0 interview posts; Zhihu and Xiaohongshu were not searched by name for Boomi ([19]). None found is a fact about this search, not proof that no post exists.
