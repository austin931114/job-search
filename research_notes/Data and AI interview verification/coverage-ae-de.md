# What analytics engineer, BI and data engineer interviews test, and what the practice site is missing (2026-12-23)

Scope: US interviews in 2025 and 2026 for the nine jobs the owner applied to (Carrot BI analytics engineer, BaubleBar and Elastic analytics engineer, Coinbase data analytics engineer, Woolpert BI developer, Bold Orange Snowflake data engineer, FreeWheel data engineer 2, EverHealth data engineer, Elliott Davis associate data engineer), with the weight on the practical coding rounds. It builds on [note 32](../../research/32-bi-analytics-engineer-interviews-2026-12-22.md) (analytics engineer and BI, 46 postings, 26 candidate reports) and [note 13](../../research/13-data-ai-engineer-hiring.md) (Coinbase, Comcast, FreeWheel), and adds only what they lack: data engineer and Snowflake data engineer rounds, the exact coding formats, pandas, debugging and data engineer take-homes. Everything new was read on 2026-12-23.

Labels: **[P]** the employer's own page or posting, or official documentation. **[S]** a prep site, vendor or aggregator. **[C]** a candidate report, not verified. **[SS]** read only as a search-engine summary, because the page refused automated readers or was not opened; treat these as hints. "How sure" is High, Medium or Low. The eight saved posting texts are the local copies in `career-data/jds/` (saved 2026-12-15 to 2026-12-22); Elastic's text was not saved, so posting counts below are out of 8. No leaked questions were looked for; question types are described, never copied. Reddit could not be searched (the search tool refuses the domain), and Glassdoor, LeetCode and coinbase.com returned 403, so no Glassdoor or Blind review counts could be made.

## (1) Rounds per role type, with counts and sources

### Takeaway
Across all three role types the first technical round is live SQL, and the rest is mostly talking (projects, cases, design). Data engineer loops add a Python data task, a data modeling round and a pipeline design round, and some large employers open with a HackerRank or CodeSignal test that can contain algorithm puzzles. Snowflake data engineer evidence is thin: one posting (Bold Orange) plus prep guides, and no candidate report for that kind of agency job.

### Cited Findings

**Analytics engineer and BI analytics engineer (Carrot, BaubleBar, Elastic).** Note 32 covers this; these are the counts it did not make.
- Of the 26 candidate reports in note 32's table, 11 name a SQL round, 7 a Python or coding task (Netflix 2025, Coinbase 2026, Faire 2026, Datadog 2024 (older), Swiggy 2026 (India), DoorDash 2026, Alma 2026), 7 data modeling, history or incremental models, 6 a business case or KPI work, 3 a timed test, and 1 a take-home. Of the 7 coding mentions, 3 are algorithm-style or called hard (Datadog, DoorDash, Faire). Counted from [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/accounts.tsv). (Medium: most rows are single reports, 15 seen only as summaries.)
- SQL is in 43 of 46 postings, dbt in 16 of 21 analytics engineer postings, Python in 81% of analytics engineer and 48% of BI postings. [note 32](../../research/32-bi-analytics-engineer-interviews-2026-12-22.md) [P count] (High)
- Carrot prints its steps in the posting: recruiter screen 30 minutes, hiring manager 45, cross-functional panel interviews 45, and a 60-minute performance task. [Carrot posting](https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004), saved copy `career-data/jds/055-...carrot...md` [P] (High)
- BaubleBar's posting calls SQL the most important technical qualification and asks candidates to reason about grain, relationships, cardinality, duplication, nulls and unexpected results; its stack is Fivetran, dbt, GitHub, Snowflake and Power BI, and Python is a nice-to-have. [BaubleBar posting](https://boards.greenhouse.io/baublebar/jobs/8303479) [P] (High)

**Data analytics engineer (Coinbase).**
- Coinbase's own 2024 page (older): application review, recruiter screen on its tenets, a 30-minute cognitive and culture test, up to four 1:1 interviews, a work trial or, for engineering roles, live coding, then executive review. [note 13](../../research/13-data-ai-engineer-hiring.md), from [How to interview at Coinbase](https://www.coinbase.com/blog/how-to-interview-at-coinbase) [P, 2024] (High for 2024; may have changed)
- A Coinbase engineering post of 2026-07-13 says the engineering loop was rebuilt for AI: a frontend pilot in late 2025, backend in January 2026, and "AI Fluency" across engineering from March 2026; repo-based debugging is listed as live, system design with AI as early testing, and an AI-assisted coding assessment replaced the old one. [Interviewing Engineers in the AI Era](https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding) [P, SS: the page returned 403; facts come from search summaries and secondary write-ups such as [algo.monster](https://algo.monster/ai-coding-interview/coinbase)] (Medium for engineering; unknown whether the IT-based Data Analytics Engineer role gets this path)
- Senior analytics engineer, July 2026: AI-run recruiter screen, culture and cognitive tests, a technical screen of 4 SQL and 2 Python questions, then final rounds including a systems design presentation (about 25 minutes of slides and 20 of questions). [Blind](https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5) via note 13 [C] (Medium)
- Manager of analytics engineering, January 2026: a modeling round that also judged how well AI tools could use the model. [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/accounts.tsv) [C] (Low)
- Data engineer guides list SQL, Python, hiring manager and system design rounds; one candidate report describes the SQL round as reconciliation on messy data with duplicates, and one found the Python round hard in 35 to 40 minutes. [DataInterview](https://www.datainterview.com/blog/coinbase-data-engineer-interview), [Interview Query](https://www.interviewquery.com/interview-guides/coinbase-data-engineer) [S, SS] (Low)
- The Coinbase posting itself says nothing about the interview. [note 13](../../research/13-data-ai-engineer-hiring.md) [P] (High)

**BI developer (Woolpert).**
- The posting asks for Power BI semantic models, DAX, Power Query (M), row-level security, SQL and stored procedures, Snowflake querying, and reconciling; Python or R is listed as working knowledge. It prints no interview steps. [Woolpert posting](https://job-boards.greenhouse.io/woolpert/jobs/4541376009) [P] (High)
- Power BI developer reports in note 32: DAX filters, running totals, share of total, row-level security, storage modes; one forum report of a 20-minute live build. Note 32 found only one take-home, one online assessment and one timed task for BI titles. [note 32](../../research/32-bi-analytics-engineer-interviews-2026-12-22.md) [C] (Low)

**Data engineer (FreeWheel, EverHealth, Elliott Davis), employer pages.**
- Amazon's prep page for data roles (written for university hires): technical interviews mix verbal and coding exercises, and there are no brain teasers. Data engineers need SQL, ETL and data modeling, and one or more scripting or programming languages. Full-time process: one interview of 45 to 60 minutes, then three to four more of 45 to 60 minutes. The page does not say which coding tool is used. [Amazon, interview prep for data roles](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/data) [P] (High for university hires)
- Tuva Health's posted data engineer process: a 20-minute phone screen, a take-home, then a presentation to the team. [Tuva Health hiring process](https://tuvahealth.pinpointhq.com/jobs/346843/hiring-process) [P, SS] (Medium)
- Comcast has no hiring-process page; its FAQ only confirms that assessments exist. [note 13](../../research/13-data-ai-engineer-hiring.md) [P] (High)
- Elliott Davis requires solid SQL (joins, aggregations, window functions, queries you can explain line by line) and working Python for data work; it prefers a cloud data platform such as Snowflake, one ETL or orchestration tool (dbt, Azure Data Factory or Airflow), an entry certification such as SnowPro Core, and AI coding tools (Copilot, Claude Code). [Elliott Davis posting](https://elliottdavis.wd5.myworkdayjobs.com/en-US/ED/job/Greenville-SC/Associate-Data-Engineer_R1237) [P] (High)
- EverHealth builds spec-first, agent-assisted ETL (Claude Code, Python, SQL, AWS Glue, MariaDB); it wants SQL tuning on large data, a warehouse such as Redshift, Snowflake or Databricks, and lists dbt and streaming (Kafka, Kinesis, Spark Streaming) as preferred. [EverHealth posting](https://evercommerce.wd1.myworkdayjobs.com/EverCommerce_Careers/job/Remote--US/EverHealth---Data-Engineer--Remote--US-_R-106798) [P] (High)
- FreeWheel data engineer 2: Java, Scala or Python, streaming pipelines (Kinesis or Kafka, Spark or Flink), solid SQL, warehousing and modeling; skills line Spark and Databricks. [FreeWheel posting](https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464) via note 13 [P] (High)

**Data engineer, candidate and secondary reports (11 sources).**
- Amazon data engineer II: a data modeling round followed by SQL on that model, ETL architecture, coding, Spark optimization; five onsite rounds with a bar raiser, modeling described as the main filter. [Glassdoor](https://www.glassdoor.co.in/Interview/Amazon-Interview-E6036-RVW13801755.htm), [Glassdoor](https://fr.glassdoor.ca/Entretien/Amazon-Entretien-E6036-RVW95453185.htm) [C, SS] (Low)
- Meta data engineer: each round has product sense, data modeling, SQL and Python segments on one product; the screen is described as five SQL and five Python questions in CoderPad, with Python mostly plain data structures. [Exponent](https://www.tryexponent.com/guides/meta-data-engineer-interview), [Prepfully](https://prepfully.com/interview-guides/meta-data-engineer) [S, SS] (Low to Medium)
- Comcast, Philadelphia, data engineer: a HackerRank coding test, a behavioral talk with the hiring manager, then live coding, a project walkthrough and a case study. The summary dates it 2025; the page title says January 2024. [Glassdoor](https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm) [C, SS] (Low)
- Comcast data engineer, 2024: questions about daily work plus behavioral, less likely to have whiteboards and LeetCode. [Blind](https://www.teamblind.com/post/data-engineer-interview-7zewioyv) via note 13 [C, older] (Low)
- Comcast, 2023 (older): joins, SCD types and window functions; a 2025 report from Chennai (outside the US) adds a SQL scenario and a Python question. [Glassdoor](https://www.glassdoor.co.in/Interview/Comcast-Interview-E1280-RVW74088056.htm) [C, SS] (Low)
- FreeWheel big data engineer, 2017 (old): a HackerRank test of one easy, one hard and one SQL question, then a talk on big data background. [Glassdoor](https://www.glassdoor.ca/Interview/FreeWheel-Interview-E313920-RVW16200835.htm) [C, SS] (Low)
- Snowflake (the company), data engineer, 2025: a hiring manager screen, a SQL screen of two or three medium puzzle-style questions, two technical rounds; scenario SQL such as updating a cumulative history table; interviewers cared about optimization. [Glassdoor](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW95854409.htm), [Glassdoor](https://www.glassdoor.co.in/Interview/Snowflake-Senior-Data-Engineer-Interview-Questions-EI_IE928471.0,9_KO10,30.htm) [C, SS] (Low)
- Capital One data engineer: a CodeSignal test with mostly algorithm questions (one data engineer said they had nothing to do with the job), then a Power Day of live coding, system design, behavioral and a case; some describe a Python data challenge (merge and clean a data set, then present it). [Glassdoor](https://www.glassdoor.com/Interview/Capital-One-Interview-E3736-RVW75563012.htm), [Taro](https://www.jointaro.com/interviews/companies/capital-one/experiences/role/senior-data-engineer/) [C, SS] (Low)
- Hugging Face data engineer: recruiter, take-home, then one or two technical interviews about the submission. [Interview Query](https://www.interviewquery.com/prep-guides/huggingface-data-engineer) [S, SS] (Low)
- Coinbase data engineer guides and Tuva Health, above.
- A vendor article (January 2026, no method or sample given) says data engineer loops now have 5 to 7 rounds, with SQL in 85% of loops, Python in 70%, system design in 65%, data modeling in 55%, and a take-home at about 25% of companies (2 to 8 hours); it also says 64% of companies still ban AI in interviews. Its own text gives a second, lower figure for modeling ("about a third"). [DataDriven](https://www.datadriven.io/blog/data-engineering-interview-2026-whats-actually-tested-now) [S] (Low)

**Snowflake data engineer (Bold Orange).**
- The posting asks for Snowflake data modeling and ELT (dbt, Snowpipe, Streams and Tasks), RBAC and security, performance and cost tuning, MarTech sources, RAG with Cortex, Streamlit, strong SQL that you can write, debug and optimize, strong Python, dbt and a cloud, 1+ years of hands-on Snowflake, and SnowPro Core (or earning it within 90 days of hire) among the required items; Airflow or Dagster is preferred. It says AI is not welcome in its interviews and that suspected AI use ends the candidacy. [Bold Orange posting](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c) [P] (High)
- Snowflake interview guides agree on these topics: streams and tasks for change data capture (offsets, scheduling), clustering trade-offs (automatic clustering spends credits), warehouse cost (ACCOUNT_USAGE, scale up versus out), Snowpipe versus COPY, dynamic tables, micro-partitions and the Query Profile. They give no counts. [DataCamp](https://www.datacamp.com/blog/top-snowflake-interview-questions-for-all-levels), [DataExpert.io](https://www.dataexpert.io/blog/snowflake-interview-questions-data-engineers), [techinterview.org](https://www.techinterview.org/post/3233476989/snowflake-interview-questions-performance-cost/) [S, SS] (Medium for the topic list)
- SnowPro Core moved to exam COF-C03 with five domains (said to be current since 2026-02-16); only the first domain's weight (about 31% for features and architecture) appeared in secondary sources. [learn.snowflake.com](https://learn.snowflake.com/en/certifications/snowpro-core-c03), [open-exam-prep](https://open-exam-prep.com/blog/snowpro-core-cof-c03-changes-study-guide-2026) [P page exists; weights S, SS] (Low)

**What the eight saved postings name** (word match on the saved texts; Elastic missing):

| Item | Postings (of 8) | Which |
|---|---|---|
| SQL | 8 | all |
| Data modeling words | 8 | all |
| Data quality or validation | 8 | all |
| Python | 7 | all but Carrot |
| Debug or troubleshoot | 6 | FreeWheel, BaubleBar, Woolpert, Bold Orange, Elliott Davis, EverHealth |
| Optimize or tune | 6 | all but Carrot and Elliott Davis |
| dbt | 6 | Coinbase, Carrot, BaubleBar, Bold Orange, Elliott Davis, EverHealth |
| Snowflake | 6 | Coinbase, BaubleBar, Woolpert, Bold Orange, Elliott Davis, EverHealth |
| SQL window functions | 3 | Carrot, BaubleBar, Elliott Davis |
| Airflow | 3 | Coinbase ("dbt or Airflow"), Bold Orange, Elliott Davis (one option each) |
| Streaming (Kafka, Kinesis, Spark Streaming) | 3 | FreeWheel, Bold Orange, EverHealth |
| Semi-structured data or JSON | 3 | BaubleBar, Elliott Davis, EverHealth |
| Reconcile | 2 | Woolpert, Elliott Davis |
| pandas | 0 | none |
| Hadoop | 0 | none |

Source: `career-data/jds/` copies of the postings linked above [P] (High for what the postings say).

**Platforms and AI rules.**
- CoderPad: AI Assist is available on every pad by default; the organization sets whether it starts on or off, and the interviewer can switch it per pad. Shared mode is visible to both people; a private interviewer mode is hidden from the candidate; all prompts and AI output are kept for playback. [CoderPad docs](https://coderpad.io/resources/docs/interview/pads/interview-ai-assist/) [P] (High)
- CoderPad's language notes list pandas and numpy among the preloaded Python libraries (named on its Python 2 page; the Python 3 page says that environment is generally the same), and a Jupyter notebook pad exists for data interviews. [CoderPad Python 3](https://coderpad.io/languages/python-3/), [CoderPad Jupyter](https://coderpad.io/resources/docs/interview/pads/jupyter-notebooks/) [P, SS] (Medium)
- HackerRank: admins choose "Always on" or per interview for the candidate AI assistant; the interviewer can watch the chat live and read it in the report. [HackerRank help](https://hackerrank-knowledge-base.help.usepylon.com/articles/4698145256) [P] (High). Since January 2026, data science questions in interviews run in VS Code with notebooks and the AI assistant (chat and agent modes). [HackerRank January 2026](https://www.hackerrank.com/release/jan-2026) [P] (High)
- CodeSignal launched AI-assisted assessments and interviews on 2025-05-28; the employer sets how much AI help is allowed and sees transcripts; agentic coding assessments followed in March 2026. [CodeSignal press release](https://codesignal.com/newsroom/press-releases/codesignal-launches-ai-assisted-coding-assessments-and-interviews-redefining-technical-hiring-in-the-ai-era/), [CodeSignal March 2026](https://support.codesignal.com/hc/en-us/articles/39883270333591-Product-Updates-March-2026) [P, SS] (Medium)
- Among the owner's targets, the rules point in opposite directions: Bold Orange bans AI in interviews [P, above]; Coinbase's engineering loop expects it (2026) [P, SS, above]; Carrot and EverHealth describe AI use at work as welcome but say nothing about interviews ([Carrot](https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004), [EverHealth](https://evercommerce.wd1.myworkdayjobs.com/EverCommerce_Careers/job/Remote--US/EverHealth---Data-Engineer--Remote--US-_R-106798)) [P]. (High)

### Inferences
Ranked lists. "Count" is how many of the sources above name the round; the order also weighs how direct the source is.

**Analytics engineer and BI analytics engineer**
1. Live SQL: 43 of 46 postings; 11 of 26 reports; Carrot's panel and performance task very likely include it. (High)
2. Project walkthrough or hiring manager talk: printed by Monzo, incident.io and Carrot; in most reports. (High)
3. Business case or stakeholder role play: 6 of 26 reports. (Medium)
4. Data modeling (grain, star, history, incremental): 7 of 26 reports. (Medium)
5. Timed task or take-home: Carrot's 60-minute performance task; 3 of 26 timed tests, 1 of 26 take-homes, 17 employer-published take-homes. (Medium)
6. Python or other coding: 7 of 26 reports, 3 of them puzzle-like or hard. For Coinbase: 2 Python questions next to 4 SQL. (Medium)
7. Tool rounds (dbt, Power BI, Tableau, Looker): only what the posting names. (Medium)
8. Algorithm puzzles: 3 of 26. (Low)

**Data analytics engineer (Coinbase)**: online cognitive and culture test, SQL screen (about 4 questions), Python screen (about 2), modeling and a systems design presentation, hiring manager and tenets. AI rules may differ from other employers, because Coinbase engineering moved to AI-assisted rounds in 2026; ask the recruiter which path this IT role gets.

**BI developer (Woolpert)**: SQL, then Power BI modeling and DAX talk, then "why does the dashboard not match finance" (the posting names reconciling), then a walkthrough of a report you built. A live build is possible but rarely reported.

**Data engineer** (counts over the 11 data engineer sources above, most read as summaries, so the order matters more than the numbers):
1. Live SQL: 6 of 11, plus Amazon's page; the vendor says 85%. (High that it comes first)
2. Python data task or live coding: 6 of 11; Amazon says one scripting language; Meta's Python is plain data structures. pandas is named by none of them directly. (Medium)
3. Behavioral, hiring manager or project talk: 6 or more of 11. (High)
4. Data modeling: 3 of 11 (Amazon, Meta, Comcast SCD); Amazon reports call it the main filter. (Medium)
5. Pipeline or system design: 3 of 11 (Amazon ETL architecture, Coinbase, Capital One). Idempotent loads, late data, backfills and CDC are named by guides, not by candidate reports. (Medium for the round, Low for the subtopics)
6. Online test on HackerRank or CodeSignal: 3 of 11 (Comcast, FreeWheel 2017, Capital One). This is where algorithm puzzles live. (Medium for Comcast and FreeWheel)
7. Take-home: 3 of 11 (Hugging Face, Tuva Health, and Capital One's data challenge); the vendor says about 25%. (Low to Medium)
8. Spark: 1 or 2 of 11 (Amazon, FreeWheel 2017), and FreeWheel's 2026 posting names it. Airflow: no report asks about it; 3 of 8 postings name it as one option. (Low)
9. A separate debugging round: 0 of 11 data engineer reports; seen at Coinbase for engineering titles. (Low)

**Snowflake data engineer (Bold Orange)**, from the posting and guides only: SQL (write, debug, optimize); Snowflake loading and CDC (COPY, Snowpipe, streams and tasks); dbt models and tests; warehouse cost and clustering; RBAC; data modeling; Python; client communication; RAG with Cortex; SnowPro Core material. Practice without any AI help, because the posting bans it.

### Gaps
- No Glassdoor or Blind counts by round type: Glassdoor and LeetCode returned 403, and Reddit could not be searched.
- No interview report for Bold Orange, Woolpert, Elliott Davis, EverHealth or Carrot, and no report for a Snowflake data engineer at an agency or consultancy.
- Whether Coinbase's AI-assisted engineering path applies to the Data Analytics Engineer role (an IT team) is unknown, and the July 2026 post itself could not be opened.
- No US FreeWheel data engineer report after 2017; whether its online test is still HackerRank is unknown.
- Start Data Engineering, Seattle Data Guy, the dbt Community forum and the Analytics Engineering Roundup did not come up in searches; nothing from them is used.
- The official COF-C03 domain weights (Snowflake's study guide PDF) were not read.

## (2) Practical task types: SQL, pandas, debugging and take-homes

### Takeaway
SQL tasks cluster around four patterns: join and aggregate at the right grain, window functions (top N per group, LAG, running totals), deduplicate or take the latest row per key, and reconcile two numbers; query speed comes up as a follow-up. pandas is allowed on the common platforms but is rarely the stated task: practical Python rounds expect plain dictionaries and loops first, with merge, groupby and missing-value handling as the pandas core. Debugging shows up mainly as "find why this number is wrong" and "explain or fix this query"; a separate repo-debugging round is real at Coinbase engineering but unproven for data titles.

### Cited Findings
"Sources" counts distinct sources in this note and note 32 that name the task type. "On the site" counts quiz questions and exercises in `site/data` (ids given).

**SQL task types**

| Task type | Sources (count and which) | On the site now | How sure |
|---|---|---|---|
| Join and aggregate at the right grain; catch fanout | 5: [BaubleBar](https://boards.greenhouse.io/baublebar/jobs/8303479) (grain, cardinality, duplication) [P]; managers who plant broken joins ([note 32](../../research/32-bi-analytics-engineer-interviews-2026-12-22.md)) [S]; Meta aggregations in one table scan ([Exponent](https://www.tryexponent.com/guides/meta-data-engineer-interview)) [S, SS]; [DataLemur](https://datalemur.com/blog/sql-interview-patterns) filter-and-aggregate pattern [S]; Amazon BIE prep topics (note 32) [P] | About 12: sql-02, sql-06, sql-11, dai-sql-08, dai-sql-09, ae-sql-01, mod-02, ae-mod-02; exercises ae-q01, sup-db-s3, ae-dbg-01, ae-dbg-03 | High |
| Window functions: rank, top N per group, LAG | 8: Carrot, BaubleBar, Elliott Davis postings [P]; Netflix 2025 and Alma 2026 reports [C]; Comcast 2023 [C, SS, older]; DataLemur top-X pattern [S]; Amazon BIE prep [P] | Top N 6 (sql-04, sql-05, dai-sql-01, dai-sql-13, ana-q05, dai-sql-s02); LAG 4 (sql-10, dai-sql-03, ana-q04, dai-sql-s03) | High |
| Deduplicate, or the latest row per key | 3: BaubleBar [P]; Coinbase data engineer SQL round with duplicates [C, SS]; [Snowflake MERGE docs](https://docs.snowflake.com/en/sql-reference/sql/merge) tell you to dedupe the source [P] | 6: sol-sql-05, dai-sql-05, ae-sql-02, ana-q03, dai-sql-s04, sup-db-s2 | Medium to High |
| Reconcile two sources | 4: 13 of 46 postings (note 32) [P]; Woolpert and Elliott Davis postings [P]; Coinbase data engineer report [C, SS] | Strong for bi-ae: q/reconcile.js (10), sql-03, ae-q02, ae-cal-01, 7 cases. None of q/reconcile.js reaches role data-ai | High (AE), Medium (DE) |
| Query speed as a follow-up | 4: DataLemur (usually a follow-up) [S]; 6 of 8 postings name optimizing [P]; Snowflake company reports [C, SS]; Snowflake guides [S, SS] | Subject db-slow (many), cloud-04, ae-cloud-01, ae-sql-04 | High |
| Running totals and moving averages | 2: DataLemur rolling 7- or 28-day average [S]; window-function guides [S, SS] | 4: sql-07, ae-sql-03, dai-sql-11, dai-sql-s05 | Medium |
| History: SCD type 2 lookup, or update a history table | 4: Comcast 2023 SCD types [C, SS]; Snowflake 2025 cumulative table [C, SS]; Deliveroo history of changing records [C]; Amazon modeling round [C, SS] | Quiz only: mod-11, mod-12, mod-14, ae-mod-03; debug ae-dbg-02. No written SQL exercise | Medium |
| MERGE, upsert or incremental load in SQL | 3: Bold Orange (Streams and Tasks) [P]; Snowflake 2025 report [C, SS]; Snowflake guides [S, SS] | Quiz only: pipe-01, pipe-10, cloud-05, dbt-01 to dbt-04; debug dai-dbg-s01. No written MERGE exercise | Medium (DE), Low (AE) |
| Pivot with CASE WHEN (conditional aggregation) | 2: BaubleBar "conditional logic" [P]; one-row rate examples in guides [S, SS] | 1 quiz (dai-sql-14); no exercise | Medium |
| Semi-structured JSON (VARIANT, FLATTEN) | 2: 3 of 8 postings [P]; Snowflake guides [S, SS] | 0 quiz; term cards only | Low (More for Snowflake DE) |
| Sessions, gaps and islands (streaks) | 2: window-function guides on streaks [S, SS]; DataLemur [S, SS] | dai-sql-10, sql-16 (quiz), dai-sql-s06 (exercise) | Low to Medium |
| Retention and cohorts | 0 found in this run for these titles | dai-sql-s07, ae-m03 | Low |
| Funnel conversion | 1: Meta product-sense openings [S, SS] | 0 | Low |
| Date spine (fill missing days) | 0 interview sources | dai-sql-s05 (missing day), a term card | Low |
| Self-join on pairs | 1: DataLemur [S] | 0 | Low |

**pandas and practical Python task types**

| Task type | Sources | On the site now | How sure |
|---|---|---|---|
| Plain Python with dicts and loops (not pandas) | 3: a manager saw 29 of 35+ people reach for pandas on a basic task and get stuck (note 32) [S]; Alma fill-in Python with loops and dictionaries [C]; Meta Python is data structures [S, SS] | bi#code patterns, ae-s01, ae-py-01, ae-py-02, py-01, py-06, py-08 | Medium to High |
| Read a messy CSV or JSON file; keep the bad rows aside | 4: forward deployed coding tasks (note 31, in `site/data/paths.js` fde round) [S]; Netflix "data loading" [C]; Capital One data challenge [C, SS]; guides say messy input is planted on purpose ([DEV](https://dev.to/datadriven/top-12-python-interview-problems-for-data-engineers-with-answers-54mh)) [S, SS] | Plain Python 4 (py-08, py-11, ae-s01, sup-s08); pandas 0 | Medium |
| Merge, then check row counts, duplicate keys and orphans | 2: pandas guides on merge row explosions and duplicate-key checks ([DataInterview](https://www.datainterview.com/blog/pandas-interview-questions), [DEV](https://dev.to/gowthampotureddi/pandas-for-data-engineering-melt-pivot-groupby-merge-duckdb-migration-16d9)) [S, SS]; Capital One merge and clean [C, SS] | py-13, and a table in study guide section dai-py | Medium |
| groupby with agg or transform | 2: the same guides (groupby revenue, groupby versus transform) [S, SS]; Meta averages over lists and dicts [S, SS] | 0 in pandas (py-06 is itertools, ae-py-02 a dict) | Medium |
| Missing values and types (NaN, nullable Int64) | 2: guides on explicit data checks [S, SS]; manager advice on empty cells (note 32) [S] | 0 quiz; dai-py table names isna and Int64 | Medium |
| Vectorized code instead of apply (a follow-up) | 2: a pandas loop guide that ends with replacing apply by vectorized code, and a question list that stresses vectorized operations ([hyring](https://hyring.com/jobseeker-toolkit/interview-questions/technical/pandas)) [S, SS] | 0 | Low to Medium |
| Reshape: pivot_table, melt | 1: guides (pivot versus pivot_table, melt) [S, SS] | 0 | Low |
| Dates and resampling | 1: guide on cleaning and resampling a messy CSV [S, SS] | 0 in pandas (py-10 is plain datetime) | Low |
| Nested data: explode, json_normalize | 1: question banks [S, SS] | 0 | Low |

Platform facts: CoderPad preloads pandas and has a Jupyter pad; HackerRank runs data science interview questions in VS Code notebooks; both let the employer switch an AI assistant on or off and show its log to the interviewer. Sources in section (1). (High for the platforms; no source says how often an interviewer forbids pandas.)

**Debugging formats**

| Format | Sources | On the site now | How sure |
|---|---|---|---|
| Find why a number is wrong (fanout, filter, nulls, history) | 4: 13 of 46 postings name reconciling and managers plant faults (note 32) [P count, S]; BaubleBar (unexpected results) [P]; Woolpert (reconcile) [P] | Strong: subject reconcile, ae-dbg-01 to ae-dbg-04, sup-db-s3 | High (AE) |
| Explain or fix a broken SQL query | 3: Bold Orange (debug complex queries) [P]; Elliott Davis (explain line by line) [P]; Amazon BIE prep video (finding errors in code, note 32) [P] | About 13 quiz items of the "what is wrong" kind (sql-04, sql-06, sql-09, sql-11, sql-15, sql-17, sql-18, dai-sql-03, dai-sql-07, dai-sql-08, dai-sql-09, dai-sql-13, dai-sql-14); almost no "write the fix and get the exact number" exercise | Medium |
| Debug inside a small repo with tests, often with AI | 4: Coinbase engineering, live since 2026 [P, SS]; an April 2026 Coinbase candidate describes a bug fix, a feature, a PR review and production debugging in one AI-assisted round ([algo.monster](https://algo.monster/ai-coding-interview/coinbase)) [C via S, SS]; HackerRank code repos with agent mode [P]; CodeSignal agentic assessments [P, SS] | 0 multi-file items; lc-08 asks how to start in an unknown project | Medium (engineering titles), unknown (data titles) |
| Talk through a broken pipeline | 3: an Amazon data engineer guide says the SQL and ETL round may include debugging pipeline issues ([Interview Kickstart](https://interviewkickstart.com/blogs/interview-questions/amazon-data-engineer-interview-questions)) [S, SS]; a step-by-step answer framework ([Data Engineer Academy](https://dataengineeracademy.com/blog/debugging-a-broken-data-pipeline-interview-a-step-by-step-answer-framework/)) [S, SS]; a vendor claim that debugging is the fastest-growing round ([DataDriven](https://datadriven.io/blog/the-de-interview-changed-in-2026-what-faang-tests-now)) [S, SS, unverified] | dai-dbg-s01 to dai-dbg-s04, cases support#s-load and support#s-flood | Medium as a question, Low as its own round |
| Debug or speed up a dbt model in a pairing session | 1: a single unverified page on dbt Labs (60 minutes) ([techinterview.org](https://www.techinterview.org/post/3233476181/dbt-labs-interview/)) [S, SS] | Strong: 20 dbt quiz items, 5 cases, dai-dbg-s02 | Low (as a format) |

**Take-home formats**

| Format | Sources | On the site now | How sure |
|---|---|---|---|
| Analytics engineer take-home (SQL or dbt, README), 1 to 6 hours, graded on explanation (10 of 10 guides), the model or grain (9 of 10) and tests (8 of 10) | note 32 [P] | ae-des-04, ae-rk-02, ae-w02, ae-j03 | High |
| Data engineer pipeline take-home: ingest, transform, load, tests, README; 2 to 8 hours | Vendor ([DataDriven](https://www.datadriven.io/blog/data-engineering-interview-2026-whats-actually-tested-now), no method) [S]; Tuva Health and Hugging Face loops [P, SS; S, SS]; Capital One data challenge [C, SS] | 0 | Low to Medium |
| What data engineer take-home reviewers check: a clean clone runs, reruns are idempotent (upsert, not blind append), a schema change or malformed row is handled, at least a few tests, a README with trade-offs, AI use disclosed; data sets often contain planted nulls, duplicate keys, mixed date formats and broken rows | [learncursor](https://www.learncursor.dev/tracks/data-platform-engineer-interview/data-platform-interview-loop/data-platform-interview-loop--data-platform-interview-loop-s4--l1), [Data Engineer Academy](https://dataengineeracademy.com/blog/how-to-pass-data-engineering-take-home-assignment/), [DataDriven take-home](https://datadriven.io/data-engineer-interview-prep/take-home-assignment), [DEV](https://dev.to/de_clerke/the-data-engineering-take-home-assessment-how-to-turn-a-4-hour-test-into-a-job-offer-3m38) [S, SS] | Covered for AE only | Low (no employer rubric for data engineers was found) |
| Present your work or a design | Coinbase systems design presentation [C]; Tuva Health [P, SS]; Capital One [C, SS] | subjects design-defend, takehome | Medium |
| Timed task inside the loop, 60 to 90 minutes | Carrot (60 minutes) [P]; Amazon BIE online assessment (note 32) [P]; 3 of 26 reports [C] | No such round in the analytics-eng sheet | Medium |

### Inferences
- The site's SQL coverage already matches the four most common patterns well. The SQL gaps are written exercises for history (SCD type 2) lookups, MERGE or upsert, conditional aggregation and semi-structured JSON, not more quiz items on ranking.
- pandas is the clearest gap: 2 quiz items in all. Because the evidence says interviewers often want plain Python first, the right mix is to keep the plain Python items in front and add pandas items for the cases where pandas is the natural tool (merge checks, groupby, pivot, missing values, dates, nested data).
- Debugging practice exists as "what is wrong" quiz items and dbt, Looker and Power BI cases. Missing are hands-on items where you get a short script or query, run it, and must reach an exact expected output, including a small multi-file one with a failing test.
- Data engineer take-homes should be practiced as a small pipeline with reruns and tests, because that is what every guide says reviewers open first, but the evidence is vendor-grade, so it stays Less important.

### Gaps
- No source with real frequencies of SQL task types for these titles; the counts above are counts of sources, not of interviews.
- No employer-published rubric for a data engineer take-home was found in this run (note 32's ten guides are mostly analytics engineer).
- No source says how often interviewers forbid pandas, or whether documentation is allowed, outside Coinbase engineering's AI-assisted path.

## (3) Gaps on the site

### Takeaway
The biggest gaps are pandas practice (almost none), hands-on debugging for Python and pandas (none), Snowflake features that a Snowflake data engineer posting names (MERGE, COPY reloads, FLATTEN, RBAC, billing), written exercises for CDC and backfills, and two missing rounds: an online coding test for data engineers and a timed task for analytics engineers.

### Cited Findings
- Of the 1,526 quiz questions, 139 belong to role data-ai (used by the data engineer sheet) and 227 to role bi-ae. Topics of the data-ai questions: sql 18, python 14, modeling 14, pipelines 15, dbt 14, streaming 17, cloud 16, llm 20, ops 10, bigdata 1. Counted from `site/data/q/*.js`. (High)
- pandas in the quiz: py-13 (merge fanout) and py-14 (pandas 3 chained assignment) only. The words read_csv, pivot_table, resample, to_datetime, na_values, min_count, transform(, value_counts, apply(, json_normalize and merge_asof appear nowhere in `site/data`. Study guide section dai-py has a short pandas table (merge how and validate, drop_duplicates, isna, Int64). (High)
- Exercises for roles bi-ae or data-ai: 62 of 300, of which sql 13, debug 11, design 12, calc 4, case 2, script 1 (ae-s01, plain Python), mc 6, judge 5, rank 5, write 3. 28 script exercises exist, but 27 are tagged for support, devops or solutions, including close fits such as sef-s03 (one person written three ways), sef-s04 (two exports that don't fit together) and sef-s08 (compare two files larger than memory). Counted from `site/data/scen/*.js`. (High)
- Snowflake: 5 quiz items for data-ai (cloud-01 multi-cluster, cloud-02 size doubling, cloud-03 UNDROP, cloud-04 clustering, cloud-05 stream offset) plus ae-cloud-01 and ae-cloud-03; nothing on MERGE with duplicate source rows, COPY FORCE, FLATTEN OUTER, grants and future grants, or the 60-second billing minimum; SnowPro is never named. `site/data/q/cloud.js`, `site/data/t/cloud.js`. (High)
- The data-eng sheet has rounds recruiter, sqlpy, tech, design, takehome, final; the analytics-eng sheet has recruiter, project, sql, tools, case, takehome, final. Neither has an online test or timed task round. `site/data/paths.js`. (High)

### Inferences
Format: ADD | subject or topic id | what to add | why | priority. Before writing any of these, open the subject page first and extend existing text (for example the dai-py pandas table) instead of writing a second one, as AGENTS.md asks.

- ADD | code-data | 8 pandas quiz items and 3 pandas script exercises with tested answers: read_csv missing-value parsing, merge with validate and indicator, null keys in merge, groupby dropping null keys, sum of an all-missing group, pivot_table's default mean, explode, merge_asof, pandas 3 datetime units (ideas 1 to 8, 10, 15 in section 5) | pandas has 2 quiz items in all; 7 of 8 target postings name Python; CoderPad and HackerRank give candidates pandas and notebooks; Capital One-style data challenges merge and clean in Python | More important (data-eng), Less important (analytics-eng, BI titles)
- ADD | code-read | 4 hands-on debug exercises (type debug or script): a short pipeline function plus a failing test, in plain Python and in pandas, each with an exact expected output; one of them as three small files with a test, to copy the repo-debugging format | 6 of 8 target postings name debugging or troubleshooting; Coinbase engineering runs live repo-based debugging; the site has no hands-on Python or pandas debug item for data roles | More important
- ADD | sql | 4 written exercises with exact results: SCD type 2 point-in-time join (a fact on the change day), conditional aggregation into columns, funnel by ordered step, date spine with zero-fill; then a written gaps-and-islands item next to quiz item sql-16 | history lookups appear in 4 sources but only as quiz items here; BaubleBar names conditional logic | More important (SCD type 2, conditional aggregation), Less important (funnel, date spine, gaps and islands)
- ADD | warehouse (or a new subject `snowflake` under group data, if warehouse gets too long) | 10 to 12 Snowflake items: MERGE with duplicate source rows, COPY FORCE and load metadata, Snowpipe versus COPY, FLATTEN OUTER, QUALIFY to dedupe, stream rows for updates and stale streams, tasks that run when a stream has data, the 60-second billing minimum, roles and future grants, clustering cost; plus a one-page map of the SnowPro Core domains once the official weights are read | Bold Orange requires Snowpipe, Streams and Tasks, RBAC, cost tuning and SnowPro Core (or earning it within 90 days); 6 of 8 target postings name Snowflake | More important for the Snowflake data engineer application, Less important for the others
- ADD | pipes | 2 written SQL exercises: apply one CDC batch with inserts, updates and deletes so the latest change per key wins and deletes remove the row; backfill one week so that a rerun changes nothing (delete and insert by date, or MERGE) | the pipeline round and the Snowflake guides center on CDC and idempotent loads; the site has quiz items (pipe-01, pipe-02, pipe-10, ae-pipe-01) and one change-feed exercise (dai-sql-s04) | More important
- ADD | data-eng sheet, new round `test` "Online coding test (HackerRank or CodeSignal)" | more: code-puzzle, sql; less: code-data, tests | Comcast (HackerRank test first), FreeWheel 2017 (one easy, one hard, one SQL), Capital One (CodeSignal, mostly algorithms); the owner is weak at puzzles, so this round is where a little puzzle practice pays | More important for FreeWheel, Less important for the rest
- ADD | analytics-eng sheet, new round `task` "Timed task inside the loop (60 to 90 minutes)" | more: sql, reconcile, takehome; less: dash, code-data | Carrot prints a 60-minute performance task; Amazon BIE opens with a SQL assessment; 3 of 26 reports | More important (Carrot)
- ADD | model | 1 combined exercise: from a short product prompt, design the tables, then answer two SQL questions and one Python question on your own model | Meta's data engineer rounds chain product sense, modeling, SQL and Python; Amazon's data engineer report has SQL written on the model you designed | More important (data-eng), Less important (analytics-eng)
- ADD | takehome | 1 data engineer take-home practice (a messy CSV and a JSON file; dedupe; idempotent load into SQLite or DuckDB; three tests; a README that says how to rerun and backfill) with a six-line rubric drawn from the guides | data engineer take-homes exist (Tuva Health, Hugging Face, Capital One) but the site has none; vendor-grade evidence only | Less important
- ADD | rounds-data and topic birounds | 1 short section and 1 judge exercise on AI rules by platform and employer: CoderPad and HackerRank let the employer switch AI on and show the log; Bold Orange bans AI; Coinbase engineering expects it | the owner's own targets disagree, and guessing wrong ends a candidacy at Bold Orange | More important (short)
- Can skip for the data engineer sheet: Hadoop (0 of 8 target postings; q/hadoop.js is not in role data-ai, keep it out); Airflow 3 version details pipe-03 and pipe-09 (see section 4); dai-sql-15 (recursive CTE with a cycle), mod-08 (junk dimension), mod-13 (bridge on history), dbt-04 (microbatch) and dbt-14 (secret env var), which are already Can skip for bi-ae.

### Gaps
- Whether the subject page for code-data would get too long with 11 more items; a sub-subject such as `code-pandas` may read better. That is a design call for the site owner.
- The Elastic posting text was not saved locally, so its tools are not in the counts.

## (4) Tag changes

### Takeaway
The data engineer sheet's quiz items carry no importance tags at all, and several useful question sets (Spark, live coding, reconcile) never reach role data-ai. A few round lists should move code-read and reconcile up for data engineers, and dbt should rise when the posting names it.

### Cited Findings
- Importance tags by role: bi-ae 119 More, 103 Less, 5 Can skip (all 227 tagged); support 385, 251, 6; devops 134, 159; solutions 81, 48; analyst 12, 6; data-ai none (0 of 139). Counted from the `imp` field in `site/data/q/*.js`. (High)
- Roles reached by quiz topics: q/livecoding.js 19 items (solutions 19, devops 16, bi-ae 6, data-ai 0); q/spark.js 35 (support only); q/hadoop.js 18 (support only); q/reconcile.js 10, q/metrics.js 8, q/aidata.js 8 and q/birounds.js 12 (bi-ae only); q/streaming.js 17 (data-ai 17). (High)
- Current round lists: data-eng sqlpy has more sql, code-data and less db-slow, code-puzzle, code-read, reconcile; data-eng tech has dbt under less; data-eng takehome has pipes and code-data under less; analytics-eng sql has code-data under less and no code-read. `site/data/paths.js`. (High)
- AGENTS.md asks that every study item be tagged More important, Less important or Can skip. `AGENTS.md`. (High)

### Inferences
Format: TAG | job family round | subject id | current | proposed | evidence.

- TAG | data-eng sqlpy | code-read | less | more | 6 of 8 target postings name debugging; Bold Orange asks for SQL you can debug; Coinbase engineering runs repo-based debugging live (2026)
- TAG | data-eng sqlpy | reconcile | less | more | a Coinbase data engineer SQL round described as reconciliation with duplicates [C, SS]; Woolpert and Elliott Davis postings name reconciling; 13 of 46 analytics postings (note 32)
- TAG | data-eng tech | dbt | less | more, with the reason "if the posting names it" | dbt in 3 of 4 data engineer postings applied to (required at Bold Orange), and in Coinbase's "dbt or Airflow"
- TAG | data-eng tech | warehouse | more | more, with the reason "Snowflake: 6 of 8 target postings; required at Bold Orange" | posting counts above
- TAG | data-eng design | stream | more | more only "if the posting names streaming" (FreeWheel), otherwise less | 3 of 8 target postings name streaming
- TAG | data-eng takehome | pipes | less | more | data engineer take-home guides check reruns and idempotency first [S, SS]
- TAG | data-eng takehome | code-data | less | more | data engineer take-homes are Python plus SQL builds [S, SS]; Capital One's data challenge is in Python [C, SS]
- TAG | analytics-eng sql | code-data | less | more, with the reason "for analytics engineer titles; Less for BI titles" | Python in 81% of analytics engineer postings (note 32); 7 of 26 reports name a Python or coding task; Coinbase's screen had 2 Python questions next to 4 SQL
- TAG | analytics-eng sql | code-read | not listed | less | Amazon BIE prep names finding errors in code (note 32); BaubleBar asks to reason about unexpected results
- TAG | role data-ai, all 139 quiz items | (by topic subject: sql, code-data, model, pipes, dbt, stream, warehouse, rag) | no tag | add tags; a starting rule: copy the bi-ae tag where an item has one (sql, dbt, modeling, pipelines); python py-01, py-06, py-08, py-11, py-13 More, py-02, py-03, py-05, py-07, py-09, py-10, py-12, py-14 Less, py-04 Can skip; cloud-01 to cloud-05 More; streaming 17 Less unless the posting names streaming; llm 20 and ops 10 Less | bi-ae is fully tagged and data-ai not at all; AGENTS.md requires tags
- TAG | role data-ai | stream (q/spark.js, 35 items) | support only | add data-ai; shuffle, skew, partitions and joins More, internals Less | FreeWheel's posting names Spark and Databricks; an Amazon data engineer report names Spark optimization [C, SS]; Comcast reports name PySpark [C, SS]
- TAG | role data-ai | code-data and code-puzzle (q/livecoding.js, 19 items) | not in data-ai | add data-ai; lc-01, lc-05, lc-07, lc-08 and lc-10 to lc-14 More; lc-02 to lc-04, lc-06 and lc-09 Less; lc-15 to lc-19 Less (More only before an online test) | Amazon promises no brain teasers; Coinbase (2021, older) wants production-grade code rather than puzzle-optimal code (note 13)
- TAG | role data-ai | reconcile (q/reconcile.js, 10 items) | bi-ae only | add data-ai, More | as the reconcile line above
- TAG | role data-ai | pipes (pipe-03, pipe-09) | no tag | Can skip | they test Airflow 3 version details; Airflow is named by only 3 of 8 target postings, each time as one option; a vendor says framework trivia has faded [S, low]
- TAG | role data-ai | pipes (pipe-04 to pipe-08, pipe-14, pipe-15) | no tag | Less | Airflow and Databricks specifics; only FreeWheel puts Databricks first
- TAG | roles data-ai and bi-ae | code-data (exercises sef-s03, sef-s04, sef-s08) | solutions and devops only | add data-ai and bi-ae; sef-s04 More, the other two Less | they are the "check two exports, match messy ids, compare large sorted files" tasks that data engineer coding rounds describe
- TAG | data-eng sheet `sure` text | not a subject | "Thin: five postings..." | add "8 saved target postings and 11 data engineer reports, most read as summaries (research note coverage-ae-de)" | this note

### Gaps
- The proposed per-item tags for data-ai are a starting rule, not a reviewed list; each item should be read before its tag is set.
- No source says how often streaming or Spark questions come up in data engineer interviews outside Spark-heavy teams.

## (5) New practice item ideas

### Takeaway
Fifteen original items, ten of them pandas or pandas-plus-SQL and eleven of them debugging; each rests on one documented behavior that causes a wrong number without an error, which is what these interviews test.

### Cited Findings
Every item is new and written for this site; none is taken from an interview. The fact under each item was read in the documentation linked to it on 2026-12-23, except the one marked otherwise.

1. **Orphan orders get the test account's name** (debug, code-data and code-read, More). Three orders have no customer id, and the customer table has one test row with no id. After a left merge, all three orders carry the test account's name. Find why, fix it (drop or fill null keys before the merge), and prove it with `indicator=True`. Fact: pandas matches rows whose keys are null on both sides, unlike SQL joins. [pandas merge](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html)
2. **Check before you load** (script, code-data, More). Given orders and customers, print the count of orders with no customer, customers with no orders, and stop with a clear message if a customer id repeats. Fact: `indicator` adds a `_merge` column with left_only, right_only and both; `validate="many_to_one"` checks that the right-side keys are unique. [pandas merge](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html)
3. **The regions add up to less than the total** (calc or debug, code-data and reconcile, More). `groupby("region")["amount"].sum()` totals 9,400 while the column total is 10,000; two rows have no region. Explain the 600 and fix it. Fact: groupby drops rows whose key is missing unless `dropna=False`. [pandas groupby](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html)
4. **A store with no data shows 0 sales** (quiz, code-data, Less). One store's feed failed, so all its amounts are missing; the daily report shows 0 for it, and nobody notices. What makes the missing feed visible? Fact: the sum of an all-missing series is 0 by default; `min_count=1` returns NaN instead. [pandas DataFrame.sum](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sum.html)
5. **The pivot shows averages** (debug, code-data, More). A month-by-region `pivot_table` of revenue looks too small next to finance's totals; a teammate's `pivot` on the same data raises an error. Explain both. Facts: `pivot_table` uses mean unless `aggfunc` says otherwise; `pivot` raises ValueError when an index and column pair repeats. [pandas pivot_table](https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html), [pandas pivot](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot.html)
6. **Orders vanish after flattening** (debug, warehouse and code-data, More for the Snowflake application). JSON orders hold an `items` array; two of 100 orders have an empty array. In Snowflake the item query counts 98 orders; in pandas, `explode` keeps 100 but adds rows with a missing item. Reconcile the two and fix both. Facts: FLATTEN leaves out input rows that cannot be expanded unless `OUTER => TRUE`, which returns one row with NULLs; pandas `explode` turns an empty list into NaN and repeats the index. [Snowflake FLATTEN](https://docs.snowflake.com/en/sql-reference/functions/flatten), [pandas explode](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.explode.html)
7. **"N/A" was an answer** (debug, code-data, More). A survey export uses "N/A" to mean "no change". After `read_csv`, the "no change" share is 0% and the upgrade share is too high. Fix the read so that only empty cells are missing. Facts: by default `read_csv` reads the empty string, "NaN", "N/A", "NULL" and similar strings as missing; `keep_default_na=False` with `na_values` uses only the strings you list; setting `dtype` does not change which values count as missing. [pandas read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
8. **Epoch numbers got 1,000 times smaller after the upgrade** (debug, code-read, Less). After moving to pandas 3, a job that turns parsed timestamps into integers writes keys that no longer match an older table. Find the cause and make the unit explicit. Fact: since pandas 3.0 (released 2026-01-21), parsing strings gives microsecond resolution by default, and converting to integers gives values 1,000 times smaller than before; the same release makes `str` the default dtype for text. [pandas 3.0.0 release notes](https://pandas.pydata.org/docs/whatsnew/v3.0.0.html)
9. **A calendar with a missing day** (debug, sql and warehouse, Less). A daily report built on a generated calendar skips a date now and then, so a day with no sales is not shown as 0. Build the calendar so it cannot skip, then left join and fill zeros. Fact: Snowflake's SEQ functions do not guarantee a gap-free sequence, and the docs suggest ROW_NUMBER over a GENERATOR when one is needed. [Snowflake SEQ1 to SEQ8](https://docs.snowflake.com/en/sql-reference/functions/seq1)
10. **The plan in force at each charge** (script, model and code-data, More). Attach to each charge the plan the driver had at that moment, from a table of plan changes, in pandas; then write the same in SQL with `valid_from <= ts AND ts < valid_to` and compare, including a charge at the exact minute of a change. Fact: `merge_asof` takes, for each left row, the last right row whose key is less than or equal to it (direction backward by default), both sides must be sorted by the key, and `by` matches exact keys first. [pandas merge_asof](https://pandas.pydata.org/docs/reference/api/pandas.merge_asof.html)
11. **The MERGE fails on a corrected order** (debug, pipes and warehouse, More for the Snowflake application). A staging batch holds the same order twice, once as sent and once corrected; the MERGE into the orders table stops with an error. Fix it without switching the safety setting off. Facts: when several source rows match one target row for UPDATE or DELETE, Snowflake's result is nondeterministic; with `ERROR_ON_NONDETERMINISTIC_MERGE` at its default TRUE the MERGE returns an error, and with FALSE one undefined row wins; the docs advise reducing the source to one row per target, for example with GROUP BY. [Snowflake MERGE](https://docs.snowflake.com/en/sql-reference/sql/merge). A QUALIFY with ROW_NUMBER is the other usual way; QUALIFY exists in Snowflake but not in PostgreSQL or SQLite ([note 13](../../research/13-data-ai-engineer-hiring.md)).
12. **Change counts doubled, then the stream went stale** (debug, stream and pipes, More for the Snowflake application). A report counts rows in a stream as "changes" and shows twice the true number of updates; later, after a long pause of the task, the stream cannot be read. Explain both. Facts: a stream records an UPDATE as a DELETE and an INSERT row with `METADATA$ISUPDATE` TRUE; a stream becomes stale when its offset falls outside the table's data retention, which Snowflake may extend up to 14 days by default (`MAX_DATA_EXTENSION_TIME_IN_DAYS`). (The offset rule itself is already quiz item cloud-05.) [Snowflake streams](https://docs.snowflake.com/en/user-guide/streams-intro)
13. **The backfill doubled March** (debug or calc, pipes and warehouse, More for the Snowflake application). To "make sure", someone reloaded March's files with `FORCE = TRUE`; March totals doubled. Work out the excess, then describe a safe backfill (load into a staging table and MERGE, or delete and insert by date). Facts: COPY skips files it has already loaded unless FORCE, which reloads them and can duplicate data; files whose load status is unknown, such as files staged more than 64 days ago, are skipped by default because `LOAD_UNCERTAIN_FILES` is FALSE. [Snowflake COPY INTO](https://docs.snowflake.com/en/sql-reference/sql/copy-into-table)
14. **Why the dashboard warehouse costs 12 times the query time** (calc, warehouse, More for the Snowflake application, Less for the rest). A small warehouse resumes 300 times a day for queries of 5 seconds each; work out billed minutes (300 against 25 of work) and what you would change. Facts: Snowflake bills per second with a 60-second minimum each time a warehouse starts; auto-suspend and auto-resume are on by default; each size step doubles credits; a bigger warehouse is not faster for small queries; multi-cluster warehouses are the answer to many queries at once. (Size doubling is already quiz item cloud-02.) [Snowflake warehouses](https://docs.snowflake.com/en/user-guide/warehouses-overview)
15. **The failing test in a three-file pipeline** (debug, code-read, More). A tiny project has `load.py`, `transform.py` and `test_transform.py`; the test expects the newest row per customer, and the function sorts oldest first, then drops duplicates. Read the test first, run it, fix the function, and add a test for two rows with the same time. Fact: `drop_duplicates` keeps the first occurrence unless `keep="last"` (default keep is "first"; this page was not opened in this run, so check it before writing). [pandas drop_duplicates](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html)

### Inferences
- Items 1 to 8, 10 and 15 fill the pandas gap; items 1, 3, 5 to 9, 11 to 13 and 15 are debugging items with an exact number to reach, which is the format the site lacks.
- Items 6, 9 and 11 to 14 make the Snowflake set for the Bold Orange application; item 6 also pairs pandas and SQL, so it works for every data role.
- Each item needs a subject before it is added (code-data, code-read, sql, warehouse, pipes, stream or model, as listed), then `node tools/subject-picks.js` and `node check-data.js`, as AGENTS.md says. Expected outputs should be produced by running the code (pandas 3.1 and SQLite or DuckDB); the Snowflake items can only be checked against the documentation unless a Snowflake account is available.
- Practice items 6, 11, 13 and 14 without any AI help, because Bold Orange bans AI in its interviews.

### Gaps
- None of the Snowflake facts was run on a real account; they come from the documentation only.
- The `drop_duplicates` page (item 15) was not opened in this run.
- Whether the pandas 3 month-end alias change (M renamed to ME in the release notes) raises an error or only warns in 3.1 was not checked, so it was left out of the items.
