# Interview Intel: Comcast (FreeWheel), Data Engineer 2, Reston, VA

**URL:** https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1
**Legitimacy:** High Confidence
**Report:** [005](../reports/005-comcast-2026-12-15.md)
**Tracker:** #5, score 4.0/5, status Applied, application date not stated, likely 2026-12-15; the owner confirmed it on 2026-12-17 (as of 2026-12-23; [18])
**Researched:** 2026-12-23 (second pass the same day)
**Sources:** 10 Glassdoor reviews, 1 Blind post, 0 Reddit threads, 0 LeetCode Discuss posts, 2 1point3acres posts (a 2022 FreeWheel software engineer screen and a 2021 Comcast new grad HR screen), plus FreeWheel Beijing hiring posts on V2EX with no interview details, 0 other candidate reports, 10 employer pages, 8 news and other (13 candidate reports in all, 1 or 2 of them from 2025 or 2026; most Comcast review dates are not shown). Glassdoor refused every direct read, so every Glassdoor item is a search summary: 6 read by earlier runs between 2026-12-15 and 2026-12-23 (2 of them Comcast data engineer pages that hold several reviews), and 4 Comcast data engineer review addresses from a new summary on 2026-12-23, which may overlap with those pages. One earlier run read the 2024 Blind post in full. 1point3acres shows only titles and short summaries without a sign-in. Of the 8 news and other items, 5 are prep guides or Q&A pages seen only as search summaries or never opened. Reddit could not be searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no published process for experienced hires (Comcast's FAQ, read in full, has none); the FreeWheel data engineer reports are from 2017 and 2018, the newer ones are for FreeWheel software engineers or Comcast data engineers elsewhere and are mostly undated search summaries, and no FreeWheel data engineer report from 2025 or 2026 exists in English or Mandarin.

## The 15-minute version (More important)

- The evidence is thin and old. Neither Comcast nor FreeWheel publishes its steps for experienced hires ([10]). The FreeWheel data engineer reports date from 2017 and 2018; newer reports cover FreeWheel software engineers (2026) and Comcast data engineers in other cities (2024, 2025 or undated), all read as search summaries ([15] [19]) [candidate reports only]. No FreeWheel data engineer report from 2025 or 2026 was found, in English or Mandarin ([17] [20]).
- What decides it: the first test. Older reports describe a HackerRank test that mixes SQL with one or two algorithm problems; Comcast data engineer reviews rate it easy to medium (30 to 60 minutes) in one and medium to hard in another ([15] [19]) [candidate reports only]. HackerRank is not confirmed for 2025 or 2026, and a 2025 prep guide, not read, describes a take-home instead ([16]), so ask the recruiter which it is. Practice in report 005's order: SQL first (joins, window functions, ranking, LEAD and LAG, removing duplicates), then Python data work and PySpark, then a short set of LeetCode easy and medium problems in Python ([2]).
- The project deep dive: Comcast data engineer reviews ask you to walk through a recent project end to end, and to describe a time you optimized an ETL pipeline and what was hard ([19]) [candidate reports only]. Prepare the Stampin' Up! pipeline for the first and the Yatta Ops ETL work for the second.
- The biggest gap: streaming, the first duty in the posting (critical, partial; [2]). Honest answer, from report 005: "My Spark work has been batch. I haven't run Kafka or Flink in production." Then show the ideas: event time versus processing time, watermarks, exactly-once delivery, consumer groups, checkpointing. Report 005 suggests a small Kafka or Kinesis to Spark Structured Streaming project; mention it only once it exists.
- For "why us": the team's log application reads ad events from Kinesis at over 5 GB a second, and FreeWheel rewrote it in Scala on Spark Structured Streaming on Databricks, cutting maintenance from about 100 to about 8 person-hours a month (2024 vendor case study; [12]). Ask what the team builds on it next.
- Open questions to settle early: office days in Reston (not stated; [2]), what "nights and weekends as necessary" means ([1]), and which company FreeWheel joins after Comcast's planned NBCUniversal spin-off. The release does not say ([9]); treat that as a question, not a fact.

## Interview steps, in order (More important)

Typical: two to four or more rounds after the first test, sometimes with system design; about 2 to 3 weeks in a 2024 Comcast data engineer report, and four rounds over about three weeks in another Comcast data engineer review (as of 2026-12-23; [15] [19]) [candidate reports only; 2024 source, older or undated]. No report covers FreeWheel data engineers after 2018, so the steps come from FreeWheel engineering and Comcast data engineering reports.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Online test, or possibly a take-home | HackerRank, reported in older reports, not confirmed for 2025 or 2026. 2017 FreeWheel big data engineer: three tasks, one easy, one medium or hard (two summaries disagree) and one SQL. 2018 FreeWheel: a coding challenge, then a phone interview. Comcast data engineers: HackerRank rated easy to medium (30 to 60 minutes) in one review and medium to hard in another. A 2025 prep guide, not read, describes a take-home instead | No one (online) | SQL and algorithms | [15] [19] [candidate reports only]; [16] |
| 2 | Recruiter or HR call | 2017: an HR talk about big data background. A 2021 Comcast new grad post is titled as an HR screen (title only). Third-party guides say Comcast's first interview is often a recruiter call or a HireVue recorded video (all Comcast roles). Comcast recruiters write only from @comcast.com or @cable.comcast.com addresses | Recruiter | Background | [15] [21] [candidate reports only] [2017 source]; [23]; [10] |
| 3 | Hiring manager | Comcast Philadelphia: a behavioral talk with the hiring manager. Comcast data engineers: a recent project end to end, and a time you optimized an ETL pipeline. Third-party guides: hiring manager and team rounds of 45 to 60 minutes (all Comcast roles) | Hiring manager | Behavior, background and one project in depth | [15] [19] [candidate reports only]; [23] |
| 4 | Technical rounds | Comcast data engineers (many reports from outside the US): SQL and Python problems, PySpark, window functions, ETL, data warehousing and project talk; a Chennai report names joins and slowly changing dimension types; Philadelphia added live coding, a project walkthrough and a case study. FreeWheel software engineers: LeetCode-medium problems (2026); 15 minutes of C++ basics, a 45-minute problem and a 1-hour system design (2026); introductions about the company's business, then coding and debugging questions (2022 phone screen) | Engineers | SQL, Python, Spark, coding, debugging, design | [15] [19] [20] [candidate reports only] |
| 5 | Final round | Prep sites describe a final round with data warehousing; the 2025 guide describes a phone screen, a take-home and an onsite, with database design and Python among the topics; not verified, and the guides were not read | Not reported | Data warehousing | [16] |

- Changed on 2026-12-23: row 1 said the 2017 test had one easy, one hard and one SQL task. Two search summaries of the same review now disagree (medium in one, tough in the other), so it now reads one medium or hard ([15]). Row 1 also adds the take-home: Interview Query's 2025 guide, seen only through search summaries, describes one instead of an online test ([16]). That is a prep site that was not read, so it is weak; ask the recruiter.
- HireVue: third-party guides say Comcast's first interview is often a HireVue recorded video ([23]). That is about Comcast in general, not FreeWheel, and earlier local research found nothing on HireVue at Comcast ([17]), so it is weak.
- Comcast's careers FAQ (read in full): no process for experienced hires. Assessments appear only as a stage where accommodations apply; the accommodations listed include extended time, breaks between questions, interpreters, scribes or readers, text-based interviews and special equipment. The only advice is to read the job description. Comcast does not hire through messaging apps and never asks candidates for payment (as of 2026-12-23; [10]).
- The job record shows the posting open: posted 2026-12-14, end date 2027-01-15 (as of 2026-12-23; [3]).

## What each round tests, and how to prepare (More important)

### Online test (More important)
- Reported: SQL plus one or two algorithm problems; FreeWheel software engineer reports put them at LeetCode easy to medium, and Comcast data engineer reviews range from easy to medium (30 to 60 minutes) to medium to hard ([15] [19]) [candidate reports only]. Report 005 calls this the biggest hiring risk for you ([2]).
- Ask the recruiter whether the first step is a timed test or a take-home, what it covers and on which platform, before you start (report 005; [2] [16]). Report 005 (2026-12-15) said an algorithm loop for a software engineer role would hit one of your hard limits; since 2026-12-17 your profile treats a likely coding test as a flag, not a stop (../modes/_profile.md, Flags).
- Follow-up depth: not reported (a timed test).
- A strong answer: clean SQL with window functions, then readable Python on arrays, strings and hash maps. Say your approach before you code.

### SQL and Python rounds (More important)
- Reported: joins, window functions, ranking, LEAD and LAG, removing duplicates, and query tuning ([15]); SQL, ETL pipelines, data warehousing, Spark and Python, with joins, slowly changing dimension types and window functions in a Chennai report ([19]) [candidate reports only]. A 2022 FreeWheel software engineer's phone screen had coding and debugging questions after introductions about the company's business ([20]) [candidate reports only] [2022 source]. The posting adds complex queries, stored procedures, database performance and code reviews ([1]).
- Follow-up depth: not reported.
- A strong answer: [Performance] Warehouse performance at Yatta Ops (SQL tuning, a 20% gain) and [Automation] Validation automation at Stampin' Up! (Spark ETL with Great Expectations checks; validation time cut 50%). Report 005's recommended case is the Stampin' Up! pipeline, with the lost-rows fix as the troubleshooting deep dive ([2]). In a debugging question, read the error first and say what you would check before you change the code [inferred from JD].

### Spark, streaming and pipeline design (More important)
- Not reported for this team. Likely [inferred from JD] (and from the 2024 case study, [12]): event time and processing time, watermarks, late and duplicate events, checkpoints, exactly-once delivery and backpressure; and a design for a log-delivery or reporting pipeline from Kinesis or Kafka to S3 and a warehouse, with data quality checks and replays.
- The team's system (2024 vendor case study; [12]) [2024 source]: the streaming application reads ad events from Kinesis at over 5 GB a second, handles over 3 million events a second (over 400 TB a day) and writes to hundreds of destinations, including the S3 data lake, customers' log endpoints and the reporting warehouse. The old Java application failed and lagged; FreeWheel chose Spark Structured Streaming on Databricks over Flink and others, and rewrote it in Scala. Results it reports: about 7 times lower latency, error incidents down from 15 to 4, and delivery mostly exactly-once instead of at-least-once.
- FreeWheel's Beijing big data teams hire for the same kind of stack: Spark, Flink, Kafka, Hadoop, HBase, Presto and ClickHouse in V2EX hiring posts (2019 and 2022; [22]), and Scala, Spark, Flink, Databricks and Hadoop for real-time and batch log processing in a 2025 1point3acres referral post ([20]). These are hiring posts, not interview reports, but they support the streaming prep [inferred].
- Follow-up depth: not reported. Report 005 expects follow-ups on late or duplicate events, checkpoints and backpressure after a first streaming answer ([2]) [inferred from JD].
- A strong answer: your batch Spark work at Stampin' Up! and the Azure Spark platform at Volvo Cars, then the streaming ideas, said as ideas. Do not stretch a batch story into a streaming one; report 005 says that would be easy to spot ([2]).

### Hiring manager and project walkthrough (More important)
- Reported: a behavioral talk with the hiring manager and a project walkthrough ([15]); walk through a recent project end to end, and describe a time you optimized an ETL pipeline and what was hard (Comcast data engineers, dates not shown; [19]) [candidate reports only]. A 2024 Comcast data engineer said the questions were about daily work plus behavior, and whiteboards and LeetCode were less likely ([15]) [candidate reports only; 2024 source].
- Follow-up depth: not reported in any source. The project and ETL questions point to a deep dive on one project, but no source says how far the questions went ([19]).
- Likely [inferred from JD]: report 005's red-flag questions ([2]). "Why data engineering?": pipelines run through your whole history, and LLM systems only work on clean data. "Java or Scala?": say what your CV shows (Python, SQL, C#); offer to learn Scala only if that is true. "Nights and weekends?": decide your answer before the screen, and ask what on-call looks like.
- A strong answer: [Automation] Validation automation at Stampin' Up! as the project end to end, and [Performance] Warehouse performance at Yatta Ops for the ETL you optimized: what was slow, what you changed, and the 20% gain.

## Values and the behavioral round (Less important)

- Comcast's Code of Conduct values: An entrepreneurial spirit; Doing the right thing and acting with integrity; Respect for each other; Giving back (verified 2026-12-16; [11]).
- The posting's list for all employees: follow the Operating Principles, own the customer experience, know your stuff, win as a team, take part in the Net Promoter System (customer feedback huddles and call-backs), drive results and growth, support inclusion, and do what is right (as of 2026-12-15; [1]).
- FreeWheel's careers page speaks of creativity, ingenuity and inclusion, and calls FreeWheel a division of Comcast (as of 2026-12-23; [5]).
- Style: no published format; reports describe a hiring manager talk and a project walkthrough ([15] [19]) [candidate reports only].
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
- More important: [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: HackerRank is the platform in FreeWheel and Comcast data engineer reports, rated from easy to medium up to medium to hard ([15] [19]).
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: Python and PySpark data problems.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: the posting names code reviews, and a 2022 FreeWheel software engineer screen had debugging questions ([20]).
- More important: [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream`: streaming is the first duty and your biggest gap.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: real-time and batch log delivery, reruns and late rows; the ETL optimization question ([19]).
- More important: [Queues, retries, limits and caches](../../site/subject.html?id=design-blocks) `design-blocks`: Kafka and Kinesis are named; duplicates and exactly-once delivery.
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`: stored procedures and query tuning are named.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: data quality through ingestion, processing and loading is a named duty.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Redshift, Databricks and data warehouses are named, and Comcast data engineer reviews ask about warehousing ([19]).
- More important: [Data modeling](../../site/subject.html?id=model) `model`: data modeling techniques are required, and a Comcast report names slowly changing dimension types ([19]).
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`: system design appears in some reports.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: a project walkthrough, end to end, is reported in the technical and hiring manager rounds ([15] [19]).
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the hiring manager round is reported, with one project in depth ([15] [19]).
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: the platform's data is ad events from a demand-side platform, and ad tech is new to you.
- More important: [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad) `ind-ad`: the posting names the programmatic ecosystem and compliance with industry regulations; this subject covers who keeps which fee, the privacy strings each ad request carries, and the 2026 Google remedy, with a one-sentence answer for FreeWheel.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: monitoring and troubleshooting pipelines is a duty.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Databricks, Teradata, Redshift and minIO are named and not on your CV.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: Java and Scala are named, and "Java or Scala?" is a likely question; Python is accepted.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: named in the second duty list.
- Less important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: streaming questions past your experience.
- Less important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: "Why data engineering?"
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: only an unread 2025 prep guide describes a take-home ([16]); no reports either way.
- Less important: [Recorded video and AI interviewers](../../site/subject.html?id=oa-video) `oa-video`: third-party guides say Comcast's first interview is often a HireVue video (all Comcast roles; [23]); no FreeWheel report has one.

Missing from the site (checked again on 2026-12-23 against site/data, including the 22 subjects and the 9 industry subjects added that day; ad tech basics are covered by `adtech` and `ind-ad`):
- Reading a Spark job in Scala, the language of the team's log application: no match for Scala beyond a few lines on Datasets (`langs` covers Java, JavaScript and Go, not Scala). Low priority, since the posting accepts Python.
- Teradata and minIO, the on-premises warehouse and object store in the posting's second duty list: no match for either as a tool (Teradata appears only as an employer in the AI engineer guide; an earlier check counted a data center page, but that match was inside the word "Dominion"). `worktools` gives the general way to talk about an unused tool. Low priority.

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
10. Comcast, careers FAQ, https://jobs.comcast.com/faqs, read in full 2026-12-23 (twice; the second read found no process for experienced hires, the accommodations list, and no prep page). employer page
11. Comcast, Code of Conduct, "Who we are", https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are, and the Code edition updated July 2026, https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/07/26_673-Code-of-Conduct.pdf, verified 2026-12-16. employer page
12. Databricks, customer story on FreeWheel and Spark Structured Streaming, https://www.databricks.com/customers/freewheel/spark-structured-streaming, 2024-11-27, read 2026-12-23. news and other (vendor case study)
13. Wikipedia, "Comcast", https://en.wikipedia.org/wiki/Comcast, read 2026-12-23 (Versant completion date, the date of source 9, 2025 figures). news and other
14. Light Reading, "Comcast state-level layoff warnings start to roll in", https://lightreading.com/cable-technology/comcast-state-level-layoff-warnings-start-to-roll-in, 2026-11-02, read 2026-12-23. news
15. FreeWheel and Comcast candidate reports, read as search summaries by earlier runs (2026-12-15 to 2026-12-23): Glassdoor FreeWheel reviews https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW27651592.htm, https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW93742312.htm and https://www.glassdoor.ca/Interview/FreeWheel-Interview-E313920-RVW16200835.htm (the 2017 review, summarized again on 2026-12-23 through https://www.glassdoor.ie/Interview/FreeWheel-Interview-E313920-RVW16200835.htm; the two summaries disagree on the second problem's difficulty); Glassdoor Comcast Data Engineer page https://www.glassdoor.ie/Interview/Comcast-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,21.htm; Glassdoor Comcast Lead Data Engineer page https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm; Blind, Comcast data engineer, https://www.teamblind.com/post/data-engineer-interview-7zewioyv (2024, read in full by an earlier run). candidate report
16. Prep guides named in report 005, never opened (HTTP 429 or paywalled): Interview Query, https://www.interviewquery.com/interview-guides/freewheel-data-engineer (2025; two search summaries on 2026-12-23 say it describes a phone screen, a take-home assignment and an onsite, with database design and Python among the topics); Dataford, https://dataford.io/interview-guides/freewheel/data-engineer (2026). news and other (prep sites)
17. Local research: ../../research/13-data-ai-engineer-hiring.md (2026-12-16), ../../research_notes/Data and AI interview verification/coverage-ae-de.md (2026-12-23) and ../../research_notes/Online assessments and screening tests/employers-a-to-e.md (2026-12-23; nothing on HireVue at Comcast), read 2026-12-23. local file
18. Tracker, ../data/applications.md, row 5 (Notes column), read 2026-12-23. local file
19. Glassdoor, Comcast data engineer reviews, seen through one search summary 2026-12-23 (dates mostly not shown, many from the Chennai and Bengaluru offices; the summary did not say which address holds which item): https://www.glassdoor.ca/Interview/Comcast-Interview-E1280-RVW102571278.htm, https://www.glassdoor.co.nz/Interview/Comcast-Interview-E1280-RVW85780908.htm, https://www.glassdoor.com.au/Interview/Comcast-Interview-E1280-RVW72035293.htm and https://www.glassdoor.co.in/Interview/Comcast-Interview-E1280-RVW74088056.htm, with the Data Engineer page in source 15. candidate report
20. 1point3acres, FreeWheel: the interview list, https://www.1point3acres.com/interview/company/freewheel (1 entry), and that entry, a software engineer phone screen, https://www.1point3acres.com/interview/thread/901040 (April to June 2022, posted 2022-06-03; summary read, details behind a sign-in); plus the forum tag pages https://www.1point3acres.com/bbs/tag/freewheel-2086-1.html and https://www.1point3acres.com/bbs/tag/freewheel-2086-2.html (refused; seen as a search summary: software engineer posts from 2017 to 2019 and a 2025 referral post for a Software Engineer, Big Data); read 2026-12-23. candidate report (Mandarin site)
21. 1point3acres, Comcast interview list, https://www.1point3acres.com/interview/company/comcast (1 entry: a new grad software engineer HR screen, April to June 2021), listing read 2026-12-23. candidate report (Mandarin site)
22. V2EX, FreeWheel Beijing hiring posts by employees: the core big data team, https://v2ex.com/t/553341 (2019-04-09), and a 2022 summer intern referral, https://v2ex.com/t/848948 (2022-04-24); read in full 2026-12-23; neither describes the interview. employee hiring posts (Mandarin site)
23. Third-party Comcast interview guides (all Comcast roles), seen through one search summary 2026-12-23: The Interview Guys, https://blog.theinterviewguys.com/comcast-interview-questions/; Glassdoor answers, https://api.glassdoor.com/answers/how-to-prepare-for-a-comcast-interview; Indeed (Effectv), https://www.indeed.com/cmp/Effectv-1/interviews. news and other (prep guides)
