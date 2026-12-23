# Interview Intel: Comcast (FreeWheel), Data Engineer 2, Reston, VA

**URL:** https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1
**Legitimacy:** High Confidence
**Report:** [005](../reports/005-comcast-2026-12-15.md)
**Tracker:** #5, score 4.0/5, status Applied, application date not stated, likely 2026-12-15; the owner confirmed it on 2026-12-17 (as of 2026-12-23; [18])
**Researched:** 2026-12-23
**Sources:** 6 Glassdoor reviews, 1 Blind post, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (not searched), 0 other candidate reports, 10 employer pages, 5 news and other (7 candidate reports in all, 1 or 2 of them from 2025 or 2026). The candidate reports come from earlier local research: earlier runs read the Glassdoor items as search summaries between 2026-12-15 and 2026-12-23 (Glassdoor refused every direct read), and one earlier run read the 2024 Blind post in full. This run did not re-read them, and its search budget ran out before a new search. Two of the 6 Glassdoor items are Comcast data engineer pages that hold several reviews. Two of the 5 news and other items are prep guides that were never opened. Reddit could not be searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no published process; the FreeWheel data engineer reports are from 2017 and 2018, the newer ones are for FreeWheel software engineers or Comcast data engineers elsewhere, and all are old snippets read by earlier runs.

## The 15-minute version (More important)

- The evidence is thin and old. Neither Comcast nor FreeWheel publishes its steps for experienced hires ([10]). The FreeWheel data engineer reports date from 2017 and 2018; newer reports cover FreeWheel software engineers (2026) and Comcast data engineers in other cities (2024 or 2025), all read as search summaries ([15]) [candidate reports only]. No FreeWheel data engineer report from 2025 or 2026 was found ([17]).
- What decides it: the online test. Older reports describe a HackerRank test that mixes SQL with one or two algorithm problems; HackerRank is reported in older reports, not confirmed for 2025 or 2026 ([15]) [candidate reports only]. Practice in report 005's order: SQL first (joins, window functions, ranking, LEAD and LAG, removing duplicates), then Python data work and PySpark, then a short set of LeetCode easy and medium problems in Python ([2]).
- The biggest gap: streaming, the first duty in the posting (critical, partial; [2]). Honest answer, from report 005: "My Spark work has been batch. I haven't run Kafka or Flink in production." Then show the ideas: event time versus processing time, watermarks, exactly-once delivery, consumer groups, checkpointing. Report 005 suggests a small Kafka or Kinesis to Spark Structured Streaming project; mention it only once it exists.
- For "why us": the team's log application reads ad events from Kinesis at over 5 GB a second, and FreeWheel rewrote it in Scala on Spark Structured Streaming on Databricks, cutting maintenance from about 100 to about 8 person-hours a month (2024 vendor case study; [12]). Ask what the team builds on it next.
- Open questions to settle early: office days in Reston (not stated; [2]), what "nights and weekends as necessary" means ([1]), and which company FreeWheel joins after Comcast's planned NBCUniversal spin-off. The release does not say ([9]); treat that as a question, not a fact.

## Interview steps, in order (More important)

Typical: two to four or more rounds after the online test, sometimes with system design; about 2 to 3 weeks in a 2024 Comcast data engineer report (as of 2026-12-16; [15]) [candidate reports only; 2024 source and older]. No report covers FreeWheel data engineers after 2018, so the steps come from FreeWheel engineering and Comcast data engineering reports.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Online test | HackerRank, reported in older reports, not confirmed for 2025 or 2026. 2017 FreeWheel big data engineer: three tasks, one easy, one hard and one SQL. 2018 FreeWheel: a coding challenge, then a phone interview. Comcast data engineer (Philadelphia, 2024 or 2025): a coding test. Length not reported | No one (online) | SQL and algorithms | [15] [candidate reports only] |
| 2 | Recruiter or HR call | 2017: an HR talk about big data background. Comcast recruiters write only from @comcast.com or @cable.comcast.com addresses | Recruiter | Background | [15] [candidate reports only] [2017 source]; [10] |
| 3 | Hiring manager | Comcast Philadelphia: a behavioral talk with the hiring manager | Hiring manager | Behavior and background | [15] [candidate reports only] |
| 4 | Technical rounds | Comcast data engineers (many reports from outside the US): SQL and Python problems, PySpark, window functions, ETL and project talk; Philadelphia added live coding, a project walkthrough and a case study. FreeWheel software engineers (2026): LeetCode-medium problems; another had 15 minutes of C++ basics, a 45-minute problem and a 1-hour system design | Engineers | SQL, Python, Spark, coding, design | [15] [candidate reports only] |
| 5 | Final round | Prep sites describe a final round with data warehousing; not verified, and the guides were not opened | Not reported | Data warehousing | [16] |

- Comcast's careers FAQ confirms that assessments exist, and offers extra assessment time as an accommodation (as of 2026-12-23; [10]).
- The job record shows the posting open: posted 2026-12-14, end date 2027-01-15 (as of 2026-12-23; [3]).

## What each round tests, and how to prepare (More important)

### Online test (More important)
- Reported: SQL plus one or two algorithm problems; FreeWheel software engineer reports put them at LeetCode easy to medium ([15]) [candidate reports only]. Report 005 calls this the biggest hiring risk for you ([2]).
- Ask the recruiter what the assessment covers and on which platform before you start (report 005; [2]). Report 005 (2026-12-15) said an algorithm loop for a software engineer role would hit one of your hard limits; since 2026-12-17 your profile treats a likely coding test as a flag, not a stop (../modes/_profile.md, Flags).
- Follow-up depth: not reported (a timed test).
- A strong answer: clean SQL with window functions, then readable Python on arrays, strings and hash maps. Say your approach before you code.

### SQL and Python rounds (More important)
- Reported: joins, window functions, ranking, LEAD and LAG, removing duplicates, and query tuning ([15]) [candidate reports only]. The posting adds complex queries, stored procedures and database performance ([1]).
- Follow-up depth: not reported.
- A strong answer: [Performance] Warehouse performance at Yatta Ops (SQL tuning, a 20% gain) and [Automation] Validation automation at Stampin' Up! (Spark ETL with Great Expectations checks; validation time cut 50%). Report 005's recommended case is the Stampin' Up! pipeline, with the lost-rows fix as the troubleshooting deep dive ([2]).

### Spark, streaming and pipeline design (More important)
- Not reported for this team. Likely [inferred from JD] (and from the 2024 case study, [12]): event time and processing time, watermarks, late and duplicate events, checkpoints, exactly-once delivery and backpressure; and a design for a log-delivery or reporting pipeline from Kinesis or Kafka to S3 and a warehouse, with data quality checks and replays.
- The team's system (2024 vendor case study; [12]) [2024 source]: the streaming application reads ad events from Kinesis at over 5 GB a second, handles over 3 million events a second (over 400 TB a day) and writes to hundreds of destinations, including the S3 data lake, customers' log endpoints and the reporting warehouse. The old Java application failed and lagged; FreeWheel chose Spark Structured Streaming on Databricks over Flink and others, and rewrote it in Scala. Results it reports: about 7 times lower latency, error incidents down from 15 to 4, and delivery mostly exactly-once instead of at-least-once.
- Follow-up depth: not reported. Report 005 expects follow-ups on late or duplicate events, checkpoints and backpressure after a first streaming answer ([2]) [inferred from JD].
- A strong answer: your batch Spark work at Stampin' Up! and the Azure Spark platform at Volvo Cars, then the streaming ideas, said as ideas. Do not stretch a batch story into a streaming one; report 005 says that would be easy to spot ([2]).

### Hiring manager and project walkthrough (More important)
- Reported: a behavioral talk with the hiring manager and a project walkthrough ([15]) [candidate reports only]. A 2024 Comcast data engineer said the questions were about daily work plus behavior, and whiteboards and LeetCode were less likely ([15]) [candidate reports only; 2024 source].
- Follow-up depth: not reported.
- Likely [inferred from JD]: report 005's red-flag questions ([2]). "Why data engineering?": pipelines run through your whole history, and LLM systems only work on clean data. "Java or Scala?": say what your CV shows (Python, SQL, C#); offer to learn Scala only if that is true. "Nights and weekends?": decide your answer before the screen, and ask what on-call looks like.

## Values and the behavioral round (Less important)

- Comcast's Code of Conduct values: An entrepreneurial spirit; Doing the right thing and acting with integrity; Respect for each other; Giving back (verified 2026-12-16; [11]).
- The posting's list for all employees: follow the Operating Principles, own the customer experience, know your stuff, win as a team, take part in the Net Promoter System (customer feedback huddles and call-backs), drive results and growth, support inclusion, and do what is right (as of 2026-12-15; [1]).
- FreeWheel's careers page speaks of creativity, ingenuity and inclusion, and calls FreeWheel a division of Comcast (as of 2026-12-23; [5]).
- Style: no published format; reports describe a hiring manager talk and a project walkthrough ([15]) [candidate reports only].
- Stories to have ready:
  - [Automation] Validation automation at Stampin' Up!: Spark ETL and data quality checks.
  - [Performance] Warehouse performance at Yatta Ops: SQL tuning.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: silent data loss found and fixed.
  - [Capacity] Platform capacity at Volvo Cars: Kubernetes, availability and monitoring.
- Practice on the site: [Comcast values and prompts](../../site/behavioral.html?role=data-ai&employer=comcast).

## Company facts (Less important)

- (More important) What it sells: FreeWheel, "A Comcast Company", sells advertising technology, data and marketplaces to buyers and sellers of streaming and TV ads, with offices in New York, Chicago, London, Paris and elsewhere (as of 2026-12-16; [8]); the posting says nine countries ([1]). Its general manager is Mark McKee (as of 2026-03-11; [7]).
- (More important) The team: Buyer Cloud Data Platform Engineering. Buyer Cloud is FreeWheel's demand-side platform (DSP, the buyer's side of programmatic ad trading; formerly Beeswax), sold in its Advertiser Suite next to Curation Hub; the Publisher Suite holds the FreeWheel SSP and Streaming Hub (as of 2026-12-23; [4] [12]). The platform handles billions of ad events a day and delivers real-time and batch logs to customers. Virginia base pay $97,222 to $145,833 (as of 2026-12-15; [1]). Hired through "Comcast (CC) of Willow Grove" ([3]). Office days are not stated; an older Comcast Data Engineer 2 listing for Chicago or Reston said four days a week on site, but that page is gone and unverified ([2]).
- (More important) 2026 news (FreeWheel news page; as of 2026-12-23; [6]): on 2026-03-11 FreeWheel launched AI agent infrastructure on its own MCP server plus "Intelligence" tools for deal performance, spend and inventory quality, piloted with the agency PMG ([7]); a Context Engine for contextual targeting (2026-04-14); series-level reporting for CTV buyers (2026-07-29); attention and quality signals in CTV buying (2026-09-17); renewed as ad server for Monumental Sports Network (2026-12-16; [8]).
- More 2026 and 2025 news ([6]): agentic AI buying with NBCUniversal, RPA and Newton Research (2026-01-06); Don Amboyer named general manager of Strata (2026-01-14); a partner portal (2026-04-22); political ad partnerships for the 2026 midterms (2026-03-18 and 2026-05-19); in 2025, Experian (August), Roku joining the Streaming Hub (October) and a Lionsgate FAST deal (December).
- Comcast structure: the Versant spin-off of the cable networks was completed 2026-01-02, and FreeWheel is not among Versant's assets ([13]). On 2026-06-29 Comcast announced a plan to spin off NBCUniversal with Sky in about one year; Comcast would keep broadband, wireless, business services and its technology platforms; Mike Cavanagh would lead NBCUniversal and Michael Angelakis would become Comcast's CEO after completion ([9] [13]). Where FreeWheel lands is not stated: an open question.
- Layoffs: state WARN notices covered nearly 1,000 Comcast jobs (Philadelphia 634, Washington 159, New Jersey 119, California 82), mostly ending 2026-12-31, with a restructuring charge above $1 billion planned; FreeWheel, advertising and Virginia were not named (as of 2026-11-02; [14]).
- Comcast in 2025: revenue $123.7 billion and about 179,000 employees ([13]).

## Five questions to ask (More important)

1. The log application was rewritten in Scala. Is new pipeline work in Scala, PySpark or both? [the case study; [12]]
2. The posting names Databricks and also Teradata and minIO. Which platforms does the Buyer Cloud data team use day to day? [the duty lists; [1]]
3. Delivery became exactly-once most of the time. Where does it still fall back to at-least-once, and how do customers handle duplicates in their logs? [the case study; [12]]
4. FreeWheel launched an MCP server and Intelligence tools in March 2026. Does the Buyer Cloud data platform feed them, and what data products come next? [the March 2026 release; [7]]
5. What does "nights and weekends as necessary" mean in practice: an on-call rotation, how often, and is it paid? And how many days a week is the team in the Reston office? [the posting; [1]; office days not stated, [2]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data engineer](../../site/prepare.html?job=data-eng)

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql`: SQL is in every reported round and in the test.
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: one or two algorithm problems in the test, the main risk.
- More important: [Online tests](../../site/subject.html?id=tests) `tests`: older reports name a HackerRank test, and Comcast's FAQ confirms assessments; ask which test comes.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: Python and PySpark data problems.
- More important: [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream`: streaming is the first duty and your biggest gap.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: real-time and batch log delivery, reruns and late rows.
- More important: [Queues, retries, limits and caches](../../site/subject.html?id=design-blocks) `design-blocks`: Kafka and Kinesis are named; duplicates and exactly-once delivery.
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`: stored procedures and query tuning are named.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: data quality through ingestion, processing and loading is a named duty.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Redshift, Databricks and data warehouses are named.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: data modeling techniques are required.
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`: system design appears in some reports.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: a project walkthrough is reported in the technical and hiring manager rounds ([15]).
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: the platform's data is ad events from a demand-side platform, and ad tech is new to you.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: monitoring and troubleshooting pipelines is a duty.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Databricks, Teradata, Redshift and minIO are named and not on your CV.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: Java and Scala are named, and "Java or Scala?" is a likely question; Python is accepted.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: named in the second duty list.
- Less important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: streaming questions past your experience.
- Less important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: "Why data engineering?"

Missing from the site (ad tech basics are now covered by `adtech`; checked in site/data/subjects.js and the guide files):
- Reading a Spark job in Scala, the language of the team's log application: no match for Scala beyond one line on Datasets (`langs` covers Java, JavaScript and Go, not Scala). Low priority, since the posting accepts Python.
- Teradata and minIO, the on-premises warehouse and object store in the posting's second duty list: no match for Teradata, and minIO appears only on a data center page (`worktools` gives the general way to talk about an unused tool, not these two). Low priority.

## Gaps and how to answer them (Less important)

- Streaming pipelines (critical, partial; [2]): "My Spark work has been batch. I haven't run Kafka or Flink in production." Then explain how you would build one.
- Java or Scala (lower importance; [2]): not in your CV. The posting accepts Python; ask which language the pipelines use.
- Databricks, Teradata, Redshift and minIO (lower importance; [2]): "I used Spark on Azure and Synapse, which are close to Databricks and Redshift." Report 005 suggests a few hours in a free Databricks workspace first.
- Data lineage, migrations, governance and compliance (lower importance; [2]): explain how you would trace a bad number back through a pipeline; the lost-rows story opens it.
- Ad tech is new to you (lower importance; [2]): learn DSP, programmatic buying, impressions and bid logs before the first call.
- The interview format (biggest hiring risk; [2]): ask about the test first, then prepare SQL, Python and easy to medium problems.

## Sources (Can skip)

1. Comcast, "Data Engineer 2 - Reston, VA - Freewheel" posting (R450338), Workday, https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1; saved copy ../jds/005-2026-12-15_comcast_data-engineer-2-reston-va-freewheel_180741dd3bcc388d.md (2026-12-15), read 2026-12-23. employer page
2. Evaluation report 005, ../reports/005-comcast-2026-12-15.md, 2026-12-15, read 2026-12-23. local file
3. Comcast Workday job record R450338 (the public record behind source 1), read 2026-12-23. employer page
4. FreeWheel, home page, https://www.freewheel.com/, read 2026-12-23. employer page
5. FreeWheel, careers page, https://www.freewheel.com/careers, read 2026-12-23. employer page
6. FreeWheel, news page, https://www.freewheel.com/news (page 1 of 8), read 2026-12-23. employer page
7. FreeWheel, release on AI agent infrastructure and the PMG pilot, https://www.freewheel.com/news/freewheel-launches-ai-agent-infrastructure-to-transform-how-premium-video-advertising-is-bought-and-sold-pilots-with-pmg, 2026-03-11, read 2026-12-23. employer page
8. FreeWheel, "FreeWheel renews agreement with Monumental Sports Network", https://www.freewheel.com/news/freewheel-renews-agreement-with-monumental-sports-network, 2026-12-16, read 2026-12-23. employer page
9. Comcast, "Comcast announces plans to separate media and technology businesses into two leading public companies", https://corporate.comcast.com/press/releases/comcast-announces-plans-to-separate-media-and-technology-businesses-into-two-leading-public-companies, 2026-06-29, read 2026-12-23. employer page
10. Comcast, careers FAQ, https://jobs.comcast.com/faqs, read 2026-12-23. employer page
11. Comcast, Code of Conduct, "Who we are", https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are, and the Code edition updated July 2026, https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/07/26_673-Code-of-Conduct.pdf, verified 2026-12-16. employer page
12. Databricks, customer story on FreeWheel and Spark Structured Streaming, https://www.databricks.com/customers/freewheel/spark-structured-streaming, 2024-11-27, read 2026-12-23. news and other (vendor case study)
13. Wikipedia, "Comcast", https://en.wikipedia.org/wiki/Comcast, read 2026-12-23 (Versant completion date, the date of source 9, 2025 figures). news and other
14. Light Reading, "Comcast state-level layoff warnings start to roll in", https://lightreading.com/cable-technology/comcast-state-level-layoff-warnings-start-to-roll-in, 2026-11-02, read 2026-12-23. news
15. FreeWheel and Comcast candidate reports, read as search summaries by earlier runs (2026-12-15 to 2026-12-23): Glassdoor FreeWheel reviews https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW27651592.htm, https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW93742312.htm and https://www.glassdoor.ca/Interview/FreeWheel-Interview-E313920-RVW16200835.htm; Glassdoor Comcast Data Engineer page https://www.glassdoor.ie/Interview/Comcast-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,21.htm; Glassdoor Comcast Lead Data Engineer page https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm; Blind, Comcast data engineer, https://www.teamblind.com/post/data-engineer-interview-7zewioyv (2024, read in full by an earlier run). candidate report
16. Prep guides named in report 005, never opened (HTTP 429 or paywalled): Interview Query, https://www.interviewquery.com/interview-guides/freewheel-data-engineer (2025); Dataford, https://dataford.io/interview-guides/freewheel/data-engineer (2026). news and other (prep sites)
17. Local research: ../../research/13-data-ai-engineer-hiring.md (2026-12-16) and ../../research_notes/Data and AI interview verification/coverage-ae-de.md (2026-12-23), read 2026-12-23. local file
18. Tracker, ../data/applications.md, row 5 (Notes column), read 2026-12-23. local file
