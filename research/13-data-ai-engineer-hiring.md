# Data and AI engineer hiring at five employers: research, 2026-12-16

A research run on 2026-12-16 asked what data engineer, analytics engineer and applied AI engineer roles test in hiring, for five postings: Coinbase Data Analytics Engineer, Comcast Business Engineer 2 Data and Analytics (R450344), FreeWheel Data Engineer 2 (R450338), Navy Federal Associate AI Engineer (34618) and ePlus Cloud Operations Engineer (Req #1380). It read each employer's own postings, careers pages, values pages and hiring blog posts, candidate reports where they could be reached, and the official documentation behind every practice question. A first pass used a fan-out workflow with three-vote verification (107 agents, 24 claims confirmed, 1 refuted). A second pass sent one researcher per employer to fill the gaps on hiring stages and postings. No interview question text was searched for or recorded. All pages were read on 2026-12-16 unless a date says otherwise.

Labels used below: **[P]** primary (the employer's own page, posting or API), **[S]** secondary (an aggregator, vendor case study or search-engine summary), **[C]** candidate report, unverified.

## How the pages use this

- **Start page** (`data-ai-prep/index.html`). Seven core steps for every role (SQL, SQL exercises, Python, modeling, pipelines, design and debugging scenarios, behavioral stories), about 5 hours 20 minutes. Then one role-specific topic per employer: dbt for Coinbase, streaming for FreeWheel, LLM applications for Navy Federal, cloud operations for ePlus, and cloud platforms for several. The background section has the algorithm-coding table and the postings table from this note.
- **Quiz** (`technical.html`). 139 questions across 9 topics: SQL 18, Python 14, modeling 14, pipelines 15, dbt 14, streaming 18, cloud 16, LLM 20, operations 10. Each has an explanation, a reason for every wrong option and a source link. 7 have two right answers. Many show a query, a table or code in an exhibit.
- **Scenarios** (`scenarios.html`). 20 items: 7 SQL exercises with sample tables, a model query and the exact expected result; 5 design prompts with a rubric and a model answer; 6 debugging items; 2 ordering items.
- **Behavioral drill** (`behavioral.html`). 27 original prompts for 4 employers, each tied to one value quoted from the employer's own page, with what a strong answer shows and what to avoid. It says plainly that no employer publishes a behavioral scoring rubric.
- **Study guide and terms** (`cheatsheet.html`, `glossary.html`). 9 sections with 78 official reading links, and 241 term cards.

## Summary

Only Coinbase publishes its hiring process. Its blog describes six stages over about 60 days: application review (about 5% pass), a recruiter screen that asks about its cultural tenets, a 30-minute vendor test of "cognitive ability and culture alignment" plus CodeSignal for Product, Engineering and Design roles, up to four 1:1 interviews, a work trial presented to a panel (engineering roles get live coding instead), and executive review of every offer [P]. Comcast, FreeWheel and ePlus publish no process page, and Navy Federal's interview pages could not be read past their titles. So for four of five employers the stages come from candidate reports, which are few and mostly old.

**Algorithm-style coding, plainly:** FreeWheel is the most likely to include it (software engineer reports describe LeetCode-medium coding [C]). Coinbase is next: one 2026 analytics engineer report describes 4 SQL and 2 Python questions, the Python at LeetCode easy to medium [C], although Coinbase's own 2021 engineering post says pair programming wants "production-grade code", not a "Leetcode-style optimal solution" [P]. Comcast data engineer reports say LeetCode is "less likely" [C]. Navy Federal reports describe a recruiter screen and a behavioral and technical panel, with no coding reported [C], and the posting asks only for "software engineering fundamentals, including data structures, debugging, unit testing" [P]. ePlus reports describe conversational technical interviews with engineers [C]. Across all five, SQL, data modeling and pipeline design come up more than algorithms.

Two posting facts change the plan. Comcast Business R450344 is closed, and its text limits consideration to "employees whose roles were eliminated as part of the recently announced organizational redesign" [S, copied from the posting], so it is not open to an outside candidate. FreeWheel R450338 is open until 2027-01-15 [P].

## Findings by employer

### Coinbase, Data Analytics Engineer (job 8447396)

- **Posting [P]** (Greenhouse API, first published 2026-12-08, Remote USA). Team: Governance and Analytics within IT. Required: "1+ years of experience in data engineering, analytics engineering, or a similar role"; SQL "for complex transformations and query optimization" and Python "for scripting and automation"; "dbt or Airflow, and with a cloud data warehouse such as Snowflake or Databricks"; "star and snowflake schemas"; GitHub pull requests and CI/CD; documentation; and responsible use of generative AI. Dashboards in Hex, Looker or Tableau. Base pay $117,385 to $138,100, plus equity and bonus eligibility. At most 3 applications in 6 months. The posting says nothing about the interview. None of the 225 Coinbase postings mentions CodeSignal, HackerRank or a timed test. https://boards-api.greenhouse.io/v1/boards/coinbase/jobs?content=true
- **Process [P]** "How to interview at Coinbase", 2024-03-19, read through a Wayback copy of 2025-11-08 because coinbase.com returned 403. Stages as in the summary. The assessment covers "logical / spatial reasoning, verbal reasoning and mathematical reasoning", and scores are "benchmarked against internally set standards". https://www.coinbase.com/blog/how-to-interview-at-coinbase
- **Bar [P]** "Talent density at Coinbase", 2023-11-16: "a minimum bar on these assessments", and every hire needs "some evidence of extraordinary ability". CEO and COO approval of all hires was called a "temporary guardrail". https://www.coinbase.com/blog/talent-density-at-coinbase
- **Coding philosophy [P, 2021]** "How Coinbase interviews for engineering roles": "We are not looking for a minimal Leetcode-style optimal solution"; "We do not typically fail you for an incomplete solution"; "Don't focus too much on grinding Leetcode". System design is graded on requirements, scale, error handling, observability and communication; "being wrong with confidence is a negative signal". https://www.coinbase.com/blog/how-coinbase-interviews-for-engineering-roles
- **Tenets [P]** 10 tenets on the Mission and Culture page (Wayback copy of 2026-09-27): Clear communication, Efficient execution, Act like an owner, Continuous learning, Top Talent, Championship team, Customer focus, Repeatable innovation, Positive energy, Mission first. The 2021 post listed 9, without Mission first. https://www.coinbase.com/mission
- **Candidate report [C]** Blind, 2026-07-25, Senior Analytics Engineer: AI recruiter screen, cultural and cognitive assessments, a technical screen of 4 SQL and 2 Python questions, then a final round of Tech Execution, Domain, Foundational and a Systems Design Presentation (about 25 minutes of slides and 20 minutes of questions). https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5

### Comcast and FreeWheel

- **FreeWheel R450338 [P]** posted 2026-12-14, closes 2027-01-15, Reston. Team: Buyer Cloud Data Platform, which "processes billions of ad events daily". Asks for "1-2+ years of software engineering experience" (the Workday field says 2 to 5), Java, Scala or Python, "streaming data processing pipelines. Familiar with Kinesis/Kafka, Apache Spark/Flink", "Solid SQL skills", relational databases, warehousing, data modeling and ETL. Skills line: Apache Spark, Databricks. Virginia pay $97,222 to $145,833. https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464 (Workday is on wd115, not wd5.)
- **Comcast Business R450344 [P, S]** The jobs.comcast.com page returns 404 and the Workday entry returns 403. An aggregator copy gives the internal-only line quoted above, responsibilities naming Kubernetes, Teradata, Databricks, minIO, S3 and Redshift, and a national pay range of $67,632.69 to $158,514.13. https://zapply.jobs/jobs/979477f5-0576-4edf-8a1b-68269e3fff01/ A related open role, Engineer 3 Data and Analytics R447184 in Philadelphia, was posted 2026-12-15; its text was not read.
- **Process [P]** jobs.comcast.com has no hiring-process, interview-tips or STAR page (seven likely paths return 404). The FAQ confirms that assessments and interviews exist (in its accommodations answer) and that recruiters use only @comcast.com addresses. https://jobs.comcast.com/faqs
- **Values [P]** Code of Conduct: an entrepreneurial spirit; doing the right thing and acting with integrity; respect for each other; giving back. https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are Both postings also list what "Employees at all levels are expected to" do: "Own the customer experience", "Know your stuff", "Win as a team", and others.
- **Candidate reports [C]** Comcast data engineer: technical questions about daily work plus behavioral, "Less likely to have whiteboards and leet code", about 2 to 3 weeks (Blind, 2024). Glassdoor snippets (mostly India) name SQL, PySpark, ETL and project discussion. FreeWheel software engineer: about 4 rounds of LeetCode-medium questions, Glassdoor difficulty 2.8 of 5 (search snippets only). No FreeWheel data engineer report was found. Pages calling themselves "an AI-generated practice snapshot" were excluded.
- **Stack [S]** A Databricks case study says FreeWheel's log delivery "processes more than 3 million ad events per second" and reads a Kinesis stream into Spark Structured Streaming. https://www.databricks.com/customers/freewheel/spark-structured-streaming

### Navy Federal, Associate AI Engineer (34618)

- **Posting [P]** (Oracle Recruiting API, posted 2026-12-07, end date 2027-01-08). Hybrid, Vienna, Monday to Friday 8:00 to 4:30; the number of office days is not stated. Pay "$99,500 - $136,850 annually". "An assessment may be required to compete for this position." No sponsorship; no mention of citizenship or clearance. Team: AI Engineering within Enterprise Data and Information Management, part of the AI Center for Enablement. Asks for "1-2 years of experience in building AI solutions, including AI agents and chatbots, using industry-leading platforms (e.g., Azure AI Foundry)", evaluation datasets and automated evaluation, monitoring and alerting, RAG, NLP, Python, SQL and NoSQL, React or Angular and Node.js, Django or Flask, REST APIs, Databricks, vector and graph databases, CI/CD, and GitHub Copilot. https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/34618
- **Values [P]** "Focusing on values of Service, Integrity and Community supports our mission to make you our top priority." Headings: "We Serve With Compassion", "We Put Members First", "We Champion Community". Tagline: "Our Members Are the Mission". https://www.navyfederal.org/about.html
- **Process [P, S]** A careers page titled "Your Guide to Interview Success" (published 2026-12-03) and an FAQ exist, but their bodies load only in a browser, and only titles and summaries could be read. A search-engine summary of the FAQ [S] says interviews may run several rounds over about 2 to 3 weeks and a background check starts after an offer is accepted.
- **Candidate reports [C]** Recruiter screen, then a panel of engineers and a manager (Vienna, 2025, about 3 months in all); an AI engineer intern reported behavioral calls and no coding; Glassdoor average about 22 days. A 39-minute recorded online assessment was reported for non-technical roles only. No report mentions HireVue or LeetCode-style coding for technical roles.

### ePlus, Cloud Operations Engineer (Req #1380)

- **Posting [P]** (Greenhouse API, first published 2026-08-20, updated 2026-11-19, Herndon). Azure production operations for managed-services customers, with a primary on-call rotation. Asks for 2+ years of Azure and 3+ years of datacenter or public cloud; Azure networking (VNETs, ExpressRoute, VPN, Azure Firewall, vWAN, App Gateway, Load Balancer, Front Door, Traffic Manager); "Infrastructure as Code (IaC) skillsets to include Azure Bicep, ARM Templates and/or other toolsets such as Terraform"; Azure DevOps CI/CD; Linux and Windows; Active Directory and Entra ID; Sentinel and Splunk; Defender for Cloud and Key Vault; Kubernetes; disaster recovery and backup. An Azure certification is preferred. Pay $125,000 to $150,000 base. The work arrangement is not stated. https://job-boards.greenhouse.io/eplusinc/jobs/4375334009
- **Values [P]** Four "Corporate Values" in the posting: respectful communication and cooperation; teamwork and employee participation; work/life balance; embracing communities. Also "technology is a people business", and on the company page "Customer First. Services Led. Results Driven." https://www.eplus.com/who-we-are
- **Process** No ePlus page describes hiring. Reports [C]: phone screen, then one-on-one or panel interviews; one network engineer report describes a recruiter screen and a technical talk with two engineers; Glassdoor average about 27 days; Indeed difficulty "easy". No coding platform reported.

## What the documentation says, and what changed

The question writers read only official documentation and logged where it differs from common knowledge. These changes matter in an interview because older study material still uses the old terms.

- **Names.** Azure AI Foundry is now Microsoft Foundry; Azure AI Services is now Foundry Tools; content filters are now "guardrails" made of controls. Foundry agents v2 use conversations, items and responses in place of threads, messages and runs; classic agents retire 2027-03-31 (Foundry names and dates as of December 2026; Microsoft renames these often). Databricks Delta Live Tables is now Lakeflow pipelines. dbt docs now say "dbt v2", "dbt v1" and "dbt platform". Correction 2026-12-23: since September 2026, dbt Labs also calls the full v2 distribution (the former Fusion engine) just "dbt" and its Apache 2.0 build "dbt OSS", and the Python line is still called "dbt Core v1" ([dbt blog](https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss)). In dbt v2 they recommend `dbt freshness`, which checks sources and models, over the legacy `dbt source freshness`; on dbt v1, `dbt source freshness` is still the command. Correction 2026-12-23: `dbt freshness` exists only in dbt v2, which the earlier wording left out ([dbt docs](https://docs.getdbt.com/reference/commands/freshness)).
- **Defaults.** Airflow 3.4.1: `catchup_by_default` is False, cron strings use CronTriggerTimetable, and `sla` was removed in 3.0 (Deadline Alerts from 3.1). Kafka 4.x defaults to `acks=all` and idempotence on, supports only KRaft, and adds share groups. Spark 4.x: adaptive query execution is on, the one-time trigger is deprecated in favor of Available-now, and the streaming guide is split under `/docs/latest/streaming/`. pandas 3: Copy-on-Write is the only mode and chained assignment never works.
- **Engine differences.** Default NULL order differs: PostgreSQL puts NULLs last ascending, BigQuery first, Databricks first. BigQuery needs UNION ALL or UNION DISTINCT. QUALIFY exists in Snowflake, Databricks, BigQuery, Amazon Redshift and DuckDB but not in PostgreSQL or SQLite. Correction 2026-12-23: Amazon Redshift and DuckDB were missing from this list; Redshift also needs a table alias when QUALIFY comes right after FROM ([Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html), [DuckDB](https://duckdb.org/docs/2.0/sql/query_syntax/qualify.html)). Open-source Apache Spark SQL has QUALIFY from version 4.2.0 (July 2026). Spark 4.1 and older do not, and AWS Glue 5.x runs Spark 3.5 and Glue 6.x runs Spark 4.1, so plan on a subquery there unless you have tested QUALIFY on that Glue version ([Spark 4.2.0](https://spark.apache.org/releases/spark-release-4-2-0.html)).
- **Contradictions in the docs.** Kinesis maximum retention is 8,760 hours on the quotas page and "up to 7 days" on the CloudWatch page, so the pages state no maximum. Azure AI Search chunking gives 10 to 15 percent overlap in one table and recommends 512 tokens with 25 percent overlap in another section; the guide teaches the second. The embedding input limit is 8,191 tokens on the Azure page and 8,192 in the OpenAI guide. Kimball says a junk dimension holds only the combinations that occur; a Microsoft page says typically the Cartesian product.
- **Evaluation.** Microsoft Foundry RAG evaluators score 1 to 5 with a default pass threshold of 3; Groundedness is the precision side and Response Completeness the recall side. https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators
- **Refuted in verification.** "Kimball names exactly four fact table types" (0 of 3 votes).

## Caveats

- Candidate reports are few, mostly from search-engine snippets (Glassdoor and Indeed returned 403), and several are years old. They set topics and difficulty in the pages and nothing more.
- Coinbase's process and tenets were read from Wayback copies because coinbase.com refused automated requests. The live pages may differ.
- Some wrong-option reasons rest on a sibling page rather than the page in the question's source link, or on general join and design reasoning. The writers marked these; no fact in an explanation was left unsourced.
- Design model answers include recommendations (what to log, when to hand off to a person) that are judgment, not documented fact. The numbers in debugging exhibits are made up for the exercise.
- The SQL exercises were run in SQLite 3.54.0 and PostgreSQL 16.14 with identical results. Quiz snippets were run in SQLite and Python 3.14.2, except the QUALIFY question and the pandas and pytest questions, which were checked against the docs only.

## Not answered

- The name of Coinbase's assessment vendor, and whether this IT-based role gets CodeSignal, the work trial or the engineering live-coding path.
- Whether Coinbase's CEO and COO still review every offer in December 2026.
- Any official interview-stage description from Comcast, FreeWheel or ePlus, and any report specific to a FreeWheel data engineer, the Navy Federal AI engineer role or the ePlus cloud operations role.
- The text of Navy Federal's "Your Guide to Interview Success" and FAQ pages, what form its "assessment" takes, and how many days a week the role is on site.
- R450344's years of experience and required qualifications.
- The ePlus work arrangement for Req #1380.
- Any employer's rubric for behavioral answers. None publishes one.
- Levels.fyi and Reddit data for any of these roles (not reached).

## Sources

Employer pages, read 2026-12-16:
- Coinbase Greenhouse API: https://boards-api.greenhouse.io/v1/boards/coinbase/jobs?content=true
- Coinbase, How to interview at Coinbase (2024): https://www.coinbase.com/blog/how-to-interview-at-coinbase (Wayback 20251108000115)
- Coinbase, Talent density at Coinbase (2023): https://www.coinbase.com/blog/talent-density-at-coinbase (Wayback, 2025-05-09)
- Coinbase, How Coinbase interviews for engineering roles (2021): https://www.coinbase.com/blog/how-coinbase-interviews-for-engineering-roles (Wayback, 2024-11-07)
- Coinbase, Mission and Culture: https://www.coinbase.com/mission (Wayback 20260927020502)
- FreeWheel R450338: https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464
- Comcast FAQ: https://jobs.comcast.com/faqs
- Comcast Code of Conduct, who we are: https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are
- FreeWheel careers: https://www.freewheel.com/careers
- Navy Federal 34618: https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/34618
- Navy Federal About: https://www.navyfederal.org/about.html
- ePlus Req #1380: https://job-boards.greenhouse.io/eplusinc/jobs/4375334009
- ePlus careers: https://eplus.com/who-we-are/careers and https://www.eplus.com/who-we-are

Secondary, read 2026-12-16:
- R450344 aggregator copy: https://zapply.jobs/jobs/979477f5-0576-4edf-8a1b-68269e3fff01/
- Databricks FreeWheel case study: https://www.databricks.com/customers/freewheel/spark-structured-streaming

Candidate reports (unverified), read 2026-12-16:
- Coinbase analytics engineer, Blind: https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5
- Comcast data engineer, Blind: https://www.teamblind.com/post/data-engineer-interview-7zewioyv
- FreeWheel, Glassdoor: https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW93742312.htm
- Navy Federal, Glassdoor: https://www.glassdoor.com/Interview/Navy-Federal-Credit-Union-Interview-Questions-E7281.htm
- ePlus, Glassdoor: https://www.glassdoor.com/Interview/ePlus-Interview-Questions-E6409_P4.htm and Indeed: https://www.indeed.com/cmp/Eplus-Inc./interviews

Documentation: every quiz question, term card, scenario and guide section links its own official page. The study guide's "Read more" lists hold all 78 reading links.
