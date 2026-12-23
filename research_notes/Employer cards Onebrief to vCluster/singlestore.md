# SingleStore, Support Engineer (tracker #11): interview research notes

Researched 2026-12-23. Role: Support Engineer, Greenhouse job 8230462, req COG00072, remote US, Monday to Friday 9:00 AM to 6:00 PM Pacific (noon to 9:00 PM Eastern), base $90,000 to $130,000, applied 2026-12-16. Evaluation report: `career-data/reports/011-singlestore-2026-12-16.md` (score 4.0, legitimacy High Confidence).

Method note: Glassdoor and Indeed returned HTTP 403 to every fetch, so candidate-report details below come from search-result snippets (pages not opened) and from earlier repository notes that read the same Glassdoor pages. The shared web search budget ran out before Blind, Reddit and LeetCode Discuss could be searched on their own. Facts from SingleStore's own pages were read directly unless marked "search snippet".

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Process in one line: recruiter or HR call, then a written assignment or sample tickets, then 2 to 3 technical conversations with support engineers (database and Linux troubleshooting, a customer role play, performance tuning, once on live servers), then the hiring manager and sometimes a vice president; about 5 to 6 conversations over 4 to 9 weeks. This rests only on Glassdoor reports from 2017 to 2023 [candidate reports only]; I found no support-role report from 2024, 2025 or 2026, and SingleStore publishes no interview process.

### Cited Findings
- SingleStore's careers page has values, benefits and remote-work text but no description of hiring or interview steps (as of 2026-12-23). [SingleStore careers](https://www.singlestore.com/careers/)
- The live posting gives no interview format; it lists only duties, requirements, the required hours and the pay range (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- SingleStore's engineering hiring blog post "How We Hire Remarkable Engineers" returns HTTP 404 (as of 2026-12-23), so there is no employer-written process to check against. [SingleStore blog URL](https://www.singlestore.com/blog/how-we-hire-remarkable-engineers)
- 2017, Support Engineer, San Francisco: a customer role play, a performance tuning discussion, and a written exercise built on a diagnostic report about a memory problem (a report only, no live server); offer; about 4 weeks (older source, 2017; the role-play and report-reading formats still match the 2020 and 2023 reports below) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm), recorded in [repo note](../database-troubleshooting-2026-12-22/interview-reports.csv)
- 2017 (search snippet, may be the same report): the candidate was asked to write a small script that checks several log files for an error condition (older source, 2017) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- 2018 (search snippet): a 3-hour onsite at the Portland office; a panel that included a brief troubleshooting project done with the SingleStore product (older source, 2018; the onsite part is out of date because the current role is remote) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- 2019 (search snippet): a live interview on servers provided by SingleStore, to show hands-on skill (older source, 2019) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- 2020, Support Engineer: an assignment, then the hiring manager, then a technical round with a role play, then a vice president, then HR; offer in November 2020 (older source, 2020) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm), recorded in [repo note](../database-troubleshooting-2026-12-22/interview-reports.csv)
- 2023, Support Engineer: example support tickets to work through; about 60 days (as of 2023-09) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm), recorded in [repo note](../database-troubleshooting-2026-12-22/interview-reports.csv)
- 2023, Technical Support Engineer: applied through an employee referral; the process took 4 weeks; the reviewer said the questions were made-up situations meant to be unfamiliar, worked through together with the interviewer, and that the process tested problem solving and culture more than anything (as of 2023; search snippet and page title) [candidate reports only]. [Glassdoor Technical Support Engineer page](https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm)
- Undated snippet: interviews with current team members were mostly to show knowledge of databases and Linux troubleshooting, followed by a conversation with the hiring manager [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Undated snippet from an Italian-language Glassdoor page: a troubleshooting round, a role-play round and a performance-tuning round. An earlier repository note read the Technical Support Engineer page as "an assignment, then technical rounds: troubleshooting, a role play, performance tuning; a question on distributed systems" [candidate reports only]. [Glassdoor Italy, SingleStore interview](https://www.glassdoor.it/Colloquio/SingleStore-Colloquio-E633058-RVW30289951.htm); [repo note](../Support%20infra%20prep%20verification/web-api.md)
- Undated snippet: one reviewer counted 5 to 6 interviews in total [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Company-wide Glassdoor summary (all roles, small sample): average 21 days based on 3 submitted interviews, 66.7% positive experience, difficulty 3.67 of 5; single reports range from 1 day to over 2 months (as of 2026-12-23, search snippet) [candidate reports only]. Not re-read: the all-roles page, read earlier, showed 140 interviews and an average of 23 days (as of 2026-11-07), so this snippet may describe a smaller page. [Glassdoor SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm)
- Nearby role, Senior Site Reliability Engineer: five rounds, opening with a half-hour technical screen with the hiring manager, a one-hour technical round with an SRE, and a closing half-hour technical round with the hiring manager; questions mainly on Kubernetes and Python; no offer (year not shown in the snippet) [candidate reports only]. [Glassdoor review](https://www.glassdoor.ca/Interview/SingleStore-Interview-E633058-RVW74034147.htm)
- Nearby role, Solution Engineer (India, 2 reports): stages were a phone interview and a skills test; a May 2024 candidate in Pune was asked about database fundamentals and cloud concepts (as of 2024-05, search snippet) [candidate reports only]. [Glassdoor Solution Engineer page](https://www.glassdoor.co.in/Interview/SingleStore-Solution-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,29.htm)
- Nearby role, Pre-Sales Engineer, Chantilly, VA: the process took 6 weeks (page title only; year not shown) [candidate reports only]. [Glassdoor Pre-Sales Engineer page](https://www.glassdoor.co.in/Interview/SingleStore-Pre-Sales-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,30.htm)
- 2025, engineering roles (search snippet): a San Francisco candidate described a first round that was a one-hour technical call and said the whole process was remote; another 2025 software engineer called the process long; a February 2025 software engineering intern report gave no detail (as of 2025) [candidate reports only]. [Glassdoor SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm); [Glassdoor internship page](https://www.glassdoor.ca/Interview/SingleStore-Software-Engineer-Internship-Interview-Questions-EI_IE633058.0,11_KO12,40.htm)

### Inferences
- Likely order for this requisition: recruiter or HR screen; a written assignment (sample tickets or a diagnostic report); one or two technical rounds with support engineers (database and Linux scenarios, possibly hands-on); a customer role play (sometimes inside a technical round); the hiring manager; possibly a vice president. The vice president step appears in the 2020 report only, so it may be gone.
- All rounds are probably on video now: the role is "Remote-US" and the 2025 engineering report says the whole process was remote.
- Plan for 4 to 8 weeks from application to offer. The 2023 reports give 4 weeks (referral) and about 60 days (no referral stated).
- No online coding test platform (HackerRank, CodeSignal) is reported for support roles in the reports through 2023, and there are no reports either way since then. The only coding-like item is a short log-scanning script (2017).

### Gaps
- No support-role report from 2024 to 2026, so the current steps, the assignment format and whether a vice president round remains are unconfirmed.
- Glassdoor pages could not be opened (HTTP 403); several snippets could not be tied to one review, so two snippets may describe the same interview.
- Blind, Reddit, LeetCode Discuss and Indeed were not searched separately (Indeed returned HTTP 403; the shared search budget ran out).

## 2. What each round tests

### Takeaway
The rounds test database troubleshooting more than generic support: reading SQL behavior and query performance, Linux host diagnosis, distributed-system reasoning, and how you talk to a customer while you work, through sample tickets, role plays and unfamiliar scenarios worked out loud [candidate reports only]. The posting says the job "skews far more towards engineering than typical technical support", so expect the technical bar to sit on internals, not on ticket etiquette.

### Cited Findings
- The posting says the role "skews far more towards engineering than typical technical support as you will need to delve into database internals and memory allocators, investigate Linux and host-related configurations, and diagnose SQL query behavior" (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Required experience (as of 2026-12-23): "4+ years of advanced customer-facing technical support experience"; "MySQL or MySQL-like (MariaDB, Aurora, etc) database and SQL Query Optimization"; "A solid Kubernetes and sysadmin skill set", including Linux, "checking utilization of system I/O, measuring network throughput", and "navigating large log files"; a scripting language ("Python, Bash, or Go") and the ability to "navigate through our code base"; "distributed systems and AWS/GCP", with bonus points for finding "performance bottlenecks" and removing "single points of failure"; strong written and verbal English. [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Duties (as of 2026-12-23): email and live support to enterprise customers as "the first line of defense for complex technical issues, bug diagnosis, or resolving critical outages"; reproduce issues, do QA, file bug reports and feature requests; write runbooks and public documentation; work with developers, sales engineers and technical account managers. [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Reported support-round content: database knowledge and Linux troubleshooting with team members; made-up unfamiliar scenarios worked through together (2023); example support tickets (2023); customer role play and performance tuning (2017, 2020, undated Italian page); live work on provided servers (2019); reading a diagnostic report about memory (2017); a small script that scans several log files for an error (2017) [candidate reports only]. Sources as in section 1: [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm), [Glassdoor Technical Support Engineer page](https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm)
- Reported question topics (paraphrased, years not tied in the snippets): why you want to join technical support at SingleStore; why this company (asked under its old name, MemSQL); your experience with distributed systems [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Engineering-side reports mention database design, data structures and algorithms, debugging, DevOps skills and SQL, plus hard system design questions; these are for software roles, not support (search snippet, years mixed) [candidate reports only]. [Glassdoor SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm)
- An earlier SingleStore "Support Engineer, West Coast" posting (removed 2026-04-09) asked for the same skills and added "Familiarity with Kubernetes and past testing or QA experience" (as of 2026-04-09). [Built In, Support Engineer West Coast](https://builtin.com/job/support-engineer-west-coast/8722576)

### Inferences
- Recruiter screen: how you count 4+ years of support (you have none in a support title), the Pacific hours, on-call, why support after engineering, salary. [inferred from JD and report 011]
- Written exercise: answer sample tickets in clear English for "a wide range of end-users", ask for the facts you are missing (version, Helios or Self-Managed, cluster size, error text), and say what you will do next. [inferred from JD and 2023 report]
- Database round: a slow or wrong query. Expect to read a plan (MySQL-style EXPLAIN, then SingleStore's distributed plan), spot a missing index or a bad shard key that causes skew or data movement, and choose rowstore or columnstore. [inferred from JD and product docs in section 3]
- Host round: a node that is slow or out of memory. Expect CPU and memory (top, free, OOM messages), disk I/O (iostat), network throughput (iperf3), and searching large logs (grep, less, journalctl), plus Kubernetes pod state when the cluster runs on the Operator. [inferred from JD]
- Role play: a customer on a critical outage call. The grader watches whether you stay calm, collect facts, set an update time, and avoid guessing. [candidate reports only, plus JD]
- Hiring manager or vice president: ownership, learning speed ("constantly learning a wide range of customer systems"), and values fit. [inferred from JD]

### Gaps
- No report says how long the assignment is, whether it is timed, or whether it is take-home or live.
- No report names the database or Linux scenarios in a way that can be shared; none are reproduced here by rule.

## 3. Product knowledge the rounds expect

### Takeaway
Know SingleStore as a distributed SQL database that speaks the MySQL wire protocol: clients talk to aggregators, leaves hold partitions of the data, each distributed table has one shard key, small tables can be reference tables copied to every node, columnstore (Universal Storage) is the default table type and rowstore is in memory, Pipelines load from Kafka and S3, and it runs as the Helios cloud service or Self-Managed (including on Kubernetes through the SingleStore Operator). The 2025 releases added AI and vector features (AI and ML Functions, Zero Copy Attach, Aura Analyst, vector and full-text search changes in version 9.0).

### Cited Findings
- Master aggregator: "A specialized node that's responsible for cluster monitoring and failover"; it "orchestrates basic cluster operations and all DDL operations"; a cluster has exactly one (as of 2026-12-23). [SingleStore docs, Cluster Components v9.1](https://docs.singlestore.com/db/v9.1/introduction/distributed-architecture/cluster-components/)
- Child aggregators: a child aggregator "can be promoted to the role of Master Aggregator in the event that the existing Master Aggregator's host fails"; a cluster may have zero or more, sized to query volume (as of 2026-12-23). [SingleStore docs, Cluster Components v9.1](https://docs.singlestore.com/db/v9.1/introduction/distributed-architecture/cluster-components/)
- Leaves and partitions: "A leaf is a node that stores a subset of a cluster's data" and "functions as a storage and compute node"; "A partition contains a subset (a shard) of a database's data"; the default number of partitions is the number of leaves times `default_partitions_per_leaf`, or set with `PARTITIONS=X` in `CREATE DATABASE` (as of 2026-12-23). [SingleStore docs, Cluster Components v9.1](https://docs.singlestore.com/db/v9.1/introduction/distributed-architecture/cluster-components/)
- Clients query an aggregator, which queries leaves and combines the rows; leaves should not be queried directly except for maintenance in exceptional cases (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Clustering FAQ v9.1](https://docs.singlestore.com/db/v9.1/introduction/faqs/clustering/)
- Shard keys: every distributed table has exactly one shard key, which can have any number of columns; with no shard key the primary key is used, and with neither the table is keyless (spread without a key); choose a key that minimizes data skew for the fastest queries (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Shard Keys](https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys); [SingleStore docs, Sharding v9.0](https://docs.singlestore.com/db/v9.0/introduction/distributed-architecture/sharding)
- Reference tables: their data is copied to every node, aggregators included, which makes joins local but costs storage and write speed; they suit small, slowly changing dimension tables (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Clustering FAQ](https://docs.singlestore.com/cloud/getting-started-with-singlestore-helios/about-singlestore-helios/singlestore-helios-faqs/clustering/)
- Table types: on-disk columnstore is the default table type and is also called Universal Storage; rowstore is in memory; `CREATE ROWSTORE TABLE` makes a rowstore whatever the default; columnstore has been the default since version 7.3, and workspaces created before 7.3 keep `default_table_type` as rowstore (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Choosing a Table Storage Type](https://docs.singlestore.com/cloud/create-a-database/choosing-a-table-storage-type)
- MySQL compatibility: the docs say SingleStore is wire-compatible with MySQL, so any MySQL client can connect; native drivers (Go, .NET, Node.js and others) may add improvements over standard MySQL drivers (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Connect to SingleStore v9.1](https://docs.singlestore.com/db/v9.1/connect-to-singlestore/); [Client and Driver Downloads](https://docs.singlestore.com/cloud/connect-to-singlestore/client-and-driver-downloads.md)
- Pipelines: `CREATE PIPELINE` loads data from sources such as Kafka and S3 into a table and is started with `START PIPELINE`; a pipeline from a third-party store (S3, HDFS, Azure Blob, GCS, Kafka) needs the CREATE PIPELINE and OUTBOUND privileges (as of 2026-12-23, search snippet of the docs). [SingleStore docs, CREATE PIPELINE](https://docs.singlestore.com/cloud/reference/sql-reference/pipelines-commands/create-pipeline/)
- Helios (cloud): SingleStore describes Helios as a managed database for transactions, analytics, and vector and full-text search, with storage that scales separately from compute, Jupyter notebooks, data integration and a compute service for AI work (as of 2026-12-23, search snippet). [SingleStore managed service](https://www.singlestore.com/managed-service)
- Self-Managed on Kubernetes: the docs walk through deploying a cluster with the SingleStore Kubernetes Operator and say that for supported deployments on AWS, Azure or GCP you should use Helios; the Operator release notes list version 4.154.0, dated 2026-05-12, which updated the RBAC file (as of 2026-12-23, search snippet of the docs). [SingleStore docs, Kubernetes](https://docs.singlestore.com/db/v9.1/deploy/kubernetes/); [Operator release notes](https://docs.singlestore.com/db/v9.1/release-notes/singlestore-kubernetes-operator-release-notes.md)
- Versions: SingleStore 9.0 became generally available on 2025-10-15 (build 9.0.10); its notes add full-text search version 2 options and a `VECTOR_` information schema view of memory and disk used per vector index; the v9.1 docs say Self-Managed will move from 9.1 RC to version 10 and recommend 9.0 for production meanwhile (as of 2026-12-23, search snippets). [SingleStore forum, 9.0 available](https://www.singlestore.com/forum/t/singlestore-9-0-is-available-now/8275); [9.0 release notes](https://docs.singlestore.com/db/v9.0/release-notes/singlestore-memsql/9-0-release-notes/); [Kubernetes docs v9.1](https://docs.singlestore.com/db/v9.1/deploy/kubernetes/)
- 2025-10-01 launches at SingleStore Now 2025: "AI and ML Functions" (call ML models and LLMs from SQL), "Zero Copy Attach" (test on live data in small clusters inside the same cluster group) and "Aura Analyst" (a conversational assistant over a customer's data) (as of 2025-10-01). [SingleStore press release](https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/)
- Other 2025 launches by title: a no-code solution to cut data migration "from Days to Hours" (2025-02-13) and "Built for Real-Time, Serverless Functions and Ultimate Dev Flow" (2025-06-17) (as of 2026-12-23). [SingleStore press releases list](https://www.singlestore.com/media-hub/releases)
- SingleStore runs a public support knowledge base at support.singlestore.com, with articles such as "Storage in SingleStore" and a 9.0 release announcement (as of 2026-12-23, search result). [SingleStore support article](https://support.singlestore.com/hc/en-us/articles/4409180992916-Storage-in-SingleStore)

### Inferences
- A support question about a slow query at SingleStore has two layers the site does not teach together: the single-node plan (indexes, joins, filters, as in MySQL) and the distributed layer (which shard key, whether rows move between leaves, whether a reference table would make a join local, skew across partitions).
- Memory questions are likely: rowstore tables live in memory, and the JD names "memory allocators". Expect "a leaf ran out of memory" style scenarios. [inferred from JD and docs]
- Pipeline tickets (a Kafka or S3 pipeline stops or lags) fit the "data-intensive applications" customers; the candidate's Spark and ETL work is the honest bridge.
- Kubernetes questions likely center on Self-Managed customers who run the Operator; the docs steer AWS, Azure and GCP users to Helios.

### Gaps
- I did not open the docs pages on query plans (EXPLAIN and PROFILE in SingleStore), distributed joins or memory management, so they are not summarized here.
- No public source says which ticket types dominate (Helios versus Self-Managed, pipelines versus queries).

## 4. Stated values and the behavioral round

### Takeaway
SingleStore's careers page names four values: Customers First, Performance Driven, Innovation Forward, and Open & Honest Communication (checked 2026-12-23). The one support report that comments on the behavioral side says the process tested "problem solving and culture more than anything", using unfamiliar scenarios worked through together [candidate reports only].

### Cited Findings
- Values, exact names and wording (as of 2026-12-23): "Customers First: Understand our customers, help them succeed, and be easy to do business with." "Performance Driven: Set bold objectives, have measurable results, demand accountability, and be part of the solution." "Innovation Forward: Achieve greatness through simplicity, quality, and intelligence." "Open & Honest Communication: Communicate transparently, effectively, and with integrity." [SingleStore careers](https://www.singlestore.com/careers/)
- Remote culture line (as of 2026-12-23): "Work remotely if it makes sense for you, your position, your team, and the company." The page also offers a laptop and a $500 home office stipend, equity ("we strive to give meaningful stock grants"), health, dental, vision, flexible time off, a 401k, and a monthly phone and internet stipend. [SingleStore careers](https://www.singlestore.com/careers/)
- The 2023 Technical Support Engineer report said the process tested problem solving and culture more than anything [candidate reports only]. [Glassdoor Technical Support Engineer page](https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm)
- Reported motivation questions: why technical support at SingleStore; why this company; experience with distributed systems [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- The JD asks support engineers to "learn about the customer's business and systems", to be "constantly learning", and to "Ensure customers have a positive support experience during every interaction" (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)

### Inferences
- Customers First: a story where you made a user's problem go away and made it easy for them (the GPT support classifier that cut processing time 90%, from report 011).
- Performance Driven: a story with a measured result and your own accountability (rows read went from 40 to all 301, from report 011).
- Innovation Forward ("simplicity, quality, and intelligence"): a fix that made something simpler (parallel 2-page PDF windows).
- Open & Honest Communication: saying plainly what you have not done (no support title, no MySQL in production) and how you close the gap; giving a customer bad news without hiding it.
- The behavioral round is probably not a separate formal round; it runs through the hiring manager and scenario rounds. [inference from reports]

### Gaps
- The careers page shows no date of last update; the values may be older than 2026. No support-specific behavioral rubric is published.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
SingleStore sells a distributed SQL database for transactions, analytics and AI workloads, as the Helios cloud service and as Self-Managed software, to more than 400 customers. Vector Capital took majority ownership in a growth buyout announced 2025-09-10 and closed by 2025-10-16; CEO Raj Verma stayed, and a new CFO, CHRO and General Counsel were announced 2025-12-17. I found no 2025 or 2026 layoff report and no SingleStore press release dated 2026. The role sits in the Support Engineering team (Greenhouse department "Technical Support").

### Cited Findings
- What it sells, in its own words: "the cloud-native database with the speed and scale to power the world's data-intensive applications", a distributed SQL database "unifying transactions and analytics"; headquartered in San Francisco with offices in Sunnyvale, Raleigh, Seattle, Boston, London, Lisbon, Bangalore, Dublin and Kyiv (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Q2 of fiscal 2026 (release dated 2025-09-04): ARR over $123 million, up 23% year over year; total net new ARR up 34%; new logo ARR up more than 200%; managed and cloud services net new ARR up more than 80%, now more than 35% of total ARR, with a three-year growth rate of 47%; gross dollar retention 95%; net retention 114%; more than $150 million in cash and no debt; trailing free cash flow about negative $2 million; more than 400 customers, including four new Fortune 500 companies (as of 2025-09-04). [SingleStore press release](https://www.singlestore.com/media-hub/releases/singlestore-delivers-record-performance-in-the-second-quarter-of-fiscal-year-2026/)
- Vector Capital: SingleStore announced a growth buyout led by Vector Capital on 2025-09-10; CEO Raj Verma and the management team were to stay; earlier backers Dell Technologies Capital, Google Ventures, IBM and REV Venture Partners kept minority stakes (as of 2025-09-10, search snippets of the release and TechTarget). [Business Wire](https://www.businesswire.com/news/home/20250910856970/en/SingleStore-Announces-Growth-Buyout-Led-by-Vector-Capital); [TechTarget](https://www.techtarget.com/searchdatamanagement/news/366630612/SingleStore-agrees-to-growth-buyout-by-private-equity-firm)
- Bloomberg reported, citing people familiar with the deal, that Vector and its co-investors were investing about $500 million in equity; SingleStore did not disclose terms (as of 2025-09, search snippet). [Bloomberg Law](https://news.bloomberglaw.com/private-equity/google-dell-backed-singlestore-is-said-to-near-sale-to-vector)
- The deal closed: a CEO blog post dated 2025-10-16 says "we've officially closed our growth buyout with Vector Capital" and cites, for the latest quarter, 34% total net new ARR growth, 200% new logo ARR growth and 80% managed and cloud services ARR growth (as of 2025-10-16). [SingleStore blog](https://www.singlestore.com/blog/a-new-chapter-for-singlestore-accelerating-our-growth-with-vector-capital/)
- New executives announced 2025-12-17: a Chief Financial Officer, a Chief Human Resources Officer and a General Counsel; the post says SingleStore is "building an Enterprise AI platform" (as of 2025-12-17). [SingleStore blog](https://www.singlestore.com/blog/welcoming-new-leaders-to-help-shape-singlestores-next-chapter/)
- Other leadership items, dates not confirmed: a blog post welcomes a new Chief Product Officer, and a press release announces a new Chief Technology Officer; a Chief Revenue Officer joined on 2024-12-03 (older source, 2024, still listed on the press page) (as of 2026-12-23). [SingleStore press releases list](https://www.singlestore.com/media-hub/releases)
- CEO: Raj Verma joined as co-CEO in July 2019 and became CEO in September 2020 (search snippet of his SingleStore profile); a 2026 article quotes him as SingleStore CEO responding to Databricks' Data + AI Summit 2026 announcements; I found no CEO change (as of 2026-12-23). [SingleStore, Raj Verma](https://singlestore.com/company/raj-verma); [Analytics India Magazine](https://analyticsindiamag.com/ai-news/singlestore-ceo-raj-verma-says-databricks-is-late-to-unified-databases)
- Press releases: the newest on SingleStore's press page is the KCCS partnership in Japan (2025-10-22); earlier 2025 items are a Japan expansion (2025-08-04) and the launches in section 3; no 2026 release is listed (as of 2026-12-23). [SingleStore press releases list](https://www.singlestore.com/media-hub/releases)
- Acquisition: SingleStore bought BryteFlow on 2024-10-03 (older source, 2024, still relevant as its data movement product) (as of 2026-12-23). [SingleStore press releases list](https://www.singlestore.com/media-hub/releases)
- Named customer in the 2025-10-01 release: 6sense, whose co-founder credits SingleStore with "500% faster, real-time customer insights" (as of 2025-10-01). [SingleStore press release](https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/)
- Layoffs: TrueUp's last recorded layoff is September 2022; an anonymous Glassdoor review from April 2024 complains of three rounds of layoffs in one year; I found no 2025 or 2026 layoff report (as of 2026-12-23, search snippets). [TrueUp](https://trueup.io/co/singlestore); [Glassdoor review](https://www.glassdoor.de/Bewertungen/Bewertungen-SingleStore-E633058-RVW86203595.htm)
- Headcount estimates disagree: TrueUp lists about 320 people, while Simplify reports 623 in March 2026 (as of 2026-12-23, search snippets). [TrueUp](https://trueup.io/co/singlestore); [Simplify](https://simplify.jobs/c/SingleStore)
- The team: the posting places the role on the "Support Engineering Team, composed of technical subject matter experts on the frontlines of critical customer issues", working with "development teams, query performance engineering, product management, infrastructure SREs"; the Greenhouse department is "Technical Support" and the office is "Remote-US" (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- A second Support Engineer requisition was open in India (COG00073), and the board had 36 openings on 2026-12-16 (as of 2026-12-16); on 2026-12-23 COG00073 is no longer among the board's 35 jobs ([Greenhouse job board](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs)). [Report 011](../../career-data/reports/011-singlestore-2026-12-16.md)
- SingleStore has hired support engineers for several shifts: a Cloud Database Support Engineer posting (9:00 AM to 6:00 PM Eastern, on-call that may include weekends and holidays) and a weekend support posting (Thursday to Sunday, 8:00 AM to 6:00 PM Eastern) (dates not shown, search snippets). [Greenhouse, Cloud Database Support Engineer](https://job-boards.greenhouse.io/singlestore/jobs/6866449); [Wellfound, Support Engineer](https://wellfound.com/jobs/4410794-support-engineer)

### Inferences
- With an India requisition open and US hours set to Pacific, the US seat likely covers the Americas afternoon while India covers the other end of the day. [inference]
- The fiscal year appears to run February to January (Q2 of fiscal 2026 was reported in early September 2025). [inference from the release date]
- Private equity ownership since October 2025 and a new CFO suggest a focus on efficiency and cloud growth; support may be asked to do more with tooling and AI. [inference]

### Gaps
- Third-party pages list 2026 SingleStore agents (an Analyst on 2026-09-09, an Observability Agent on 2026-09-28, a Query Tuning Agent on 2026-09-30) and a 2026 REST interface for Aura Analyst; I could not confirm any of these on SingleStore's own pages. [EveryDev listing](https://www.everydev.ai/developers/singlestore); [Sacra](https://sacra.com/chat/h/3406b953-e1f2-44bd-98dc-267618509143/)
- No 2026 revenue or ARR figure from SingleStore itself was found.
- Team size, the support manager's level, and the support org's reporting line (customer success or engineering) are not public.
- The full named-customer list on singlestore.com was not opened.

## 6. Five questions to ask

### Takeaway
Ask about on-call and the Pacific hours first (they decide whether the job works), then about the ticket mix, the escalation path to query performance engineering, and how the new AI features change support.

### Cited Findings
- On-call: earlier SingleStore support postings said "Participate in our on-call rotation that may include weekends and holidays" (West Coast posting, removed 2026-04-09); the current posting does not mention on-call (as of 2026-12-23). [Built In](https://builtin.com/job/support-engineer-west-coast/8722576); [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Hours: "Required Hours: Monday to Friday US West Coast (09:00 AM - 06:00 PM PST)" (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Cloud share: managed and cloud services are more than 35% of ARR and grew more than 80% (as of 2025-09-04). [SingleStore press release](https://www.singlestore.com/media-hub/releases/singlestore-delivers-record-performance-in-the-second-quarter-of-fiscal-year-2026/)
- Partners named in the JD: query performance engineering and infrastructure SREs (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- AI launches: AI and ML Functions, Zero Copy Attach, Aura Analyst (as of 2025-10-01). [SingleStore press release](https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/)

### Inferences
Suggested questions, each tied to a fact above:
1. "Earlier support postings mentioned an on-call rotation that can include weekends and holidays. Is this role on a rotation, how often does it come around, and how is it paid or given back in time off?"
2. "The hours are 9 to 6 Pacific. How does the US team split coverage with the team in India, and is an earlier start possible for someone on Eastern time?" [inferred from JD]
3. "Cloud services are now more than a third of ARR. What share of tickets comes from Helios versus Self-Managed, and how many Self-Managed customers run on the Kubernetes Operator?"
4. "When does a ticket go to query performance engineering or the infrastructure SREs, and what does a bug report need before they accept it?" [inferred from JD]
5. "Since AI and ML Functions, Zero Copy Attach, Aura Analyst and the vector features shipped, what new kinds of tickets has the team seen, and how does a new engineer learn internals like memory allocation in the first 90 days?" [inferred from JD]

### Gaps
- None of these questions comes from a candidate report; they are built from the posting and SingleStore's releases.

## 7. Site subject ids for this job, and topics the site lacks

### Takeaway
Study the database troubleshooting subjects first (db-slow, db-server, load), then the support round subjects (rounds-support, writing, roleplay, method), then Linux and Kubernetes. The site has no SingleStore material and nothing on distributed SQL internals (aggregators, leaves, shard keys, reference tables), rowstore versus columnstore, database memory or allocators, or database-native ingest pipelines.

### Cited Findings
- A read-only grep of `site/data/` on 2026-12-23 found 0 matches for "SingleStore", "aggregator", "shard key", "columnstore" and "rowstore"; "allocator" appears only in `site/data/interview/devops-sources.js`. (Local check, 2026-12-23; repository file `site/data/`.)
- The site covers query plans mostly through PostgreSQL (`pg_explain` citations) and has a short MySQL 8.4 note (a full scan shows as `type: ALL`) in `site/data/interview/db-topics-4.js`; `site/data/t/databases.js` mentions `EXPLAIN` with AWS Database Insights. (Local check, 2026-12-23.)
- The site covers `iostat` (75 matches, for example `db-server`, `linux`) and `iperf` (37 matches, networking files), so the JD's "system I/O" and "network throughput" asks are covered. (Local check, 2026-12-23.)
- `research/22-database-troubleshooting-2026-12-22.md` does not discuss SingleStore; its posting count covered other database vendors (ClickHouse, Databricks, MongoDB, Percona, Redis, Snowflake and others). (Local check, 2026-12-23.)

### Inferences
More important:
- `db-slow` (Slow queries, plans and indexes): the JD's "SQL Query Optimization" and the reported performance-tuning round.
- `db-server` (The server under the database): system I/O and disks under a database.
- `load` (CPU, memory and load): memory pressure and allocators on leaves.
- `rounds-support` (Support interviews, round by round): the shape of the loop.
- `writing` (Written answers and ticket exercises): the assignment and example tickets.
- `roleplay` (The interviewer plays the customer): reported in 2017, 2020 and later reports.
- `method` (How to search for a fault, out loud): the "unfamiliar scenario, worked through together" format.
- `linux-logs` (Logs and scheduled jobs): "navigating large log files".
- `db-choose` (How a database works, and which kind to choose): the base for distributed SQL, row versus column storage.

Less important:
- `db-locks`, `db-connect`, `db-copies` (failover and replicas, which map to aggregator promotion and HA), `db-change` (upgrades, since Self-Managed customers move between 9.0, 9.1 and 10).
- `k8s`, `k8s-bad` (the "solid Kubernetes" ask and Operator deployments), `disk`, `process`, `linux-net`, `net-tools` (iperf3 for throughput).
- `incident`, `reply`, `angry`, `explain` (critical outages and "explain technical concepts to a wide range of end-users").
- `scripts` and `code-read` ("quick and dirty problem-solving" and "navigate through our code base"), `sql`, `stream` (Kafka sources for Pipelines).
- `recruiter`, `why`, `stories`, `questions`, `offer`, `limit` (when the questions go deeper than you know).
- `aws-core` and `survive` (the JD's "Familiarity with distributed systems and AWS/GCP" and "remove single points of failure"), `design-cloud` and `design-blocks` (the JD's bonus points for "performance bottlenecks" and "single points of failure"; no reports either way).
- `code-puzzle` (Algorithm puzzles and small functions): no reports either way since 2023; the support reports through 2023 name only a small log-scanning script, and the JD asks for "quick and dirty problem-solving" in Python, Bash or Go, so one light session is enough.

Can skip (basis given for each):
- AWS service subjects such as `lambda`, `apigw`, `dynamo`: no reports either way, and the JD asks for AWS/GCP only at the level of how distributed services are deployed, which `aws-core` and `survive` cover.
- The pm, dc, buying and biz groups: the JD does not name them, and no reports either way.

Recheck under the no-evidence rule (2026-12-23): `code-puzzle`, `design-cloud` and `design-blocks` were listed as Can skip before; no report shows that the rounds leave them out, and the JD touches each, so they moved to Less important.

Not on the site yet:
- Distributed SQL internals: aggregators and leaves, partitions, shard keys and skew, reference tables, how a distributed join moves data.
- Rowstore versus columnstore (Universal Storage), and when each is used.
- Reading a distributed query plan (SingleStore EXPLAIN and PROFILE); the site teaches single-node plans only.
- Database memory: in-memory tables, memory limits, allocators, out-of-memory on a leaf.
- Database-native ingest pipelines (CREATE PIPELINE from Kafka or S3, a stalled pipeline).
- Running a database on Kubernetes through an operator (custom resources, persistent volumes, upgrades).

### Gaps
- I did not read the whole `k8s` subject, so it may already mention operators in general; a grep for "operator" returned 64 matches across unrelated files and did not show a database operator.

## 8. Risks for this candidate

### Takeaway
The posting has no clearance, citizenship or on-site wording. The real risks are the hours (noon to 9 PM Eastern), a likely on-call rotation with weekends and holidays, the "4+ years of advanced customer-facing technical support" ask with no support title, and a technical bar on database internals (MySQL query tuning, distributed SQL, memory) that the CV only partly covers. A LeetCode-style timed test is not reported for support in the reports through 2023, and there are no reports either way since then.

### Cited Findings
- No citizenship, clearance or public trust wording in the JD; the form asks only work authorization and sponsorship, plus Greenhouse's standard voluntary veteran survey (as of 2026-12-16). [Report 011](../../career-data/reports/011-singlestore-2026-12-16.md)
- Remote: Greenhouse office "Remote-US"; no travel stated (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Hours: Monday to Friday, 9:00 AM to 6:00 PM Pacific, which is noon to 9:00 PM Eastern (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- On-call: earlier SingleStore support postings required "our on-call rotation that may include weekends and holidays" (West Coast, removed 2026-04-09; Cloud Database Support Engineer, date not shown) (as of 2026-12-23). [Built In](https://builtin.com/job/support-engineer-west-coast/8722576); [Greenhouse, Cloud Database Support Engineer](https://job-boards.greenhouse.io/singlestore/jobs/6866449)
- Experience bar: "4+ years of advanced customer-facing technical support experience"; no senior word in the title (as of 2026-12-23). [Greenhouse API, job 8230462](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462)
- Coding: support reports mention only a small log-scanning script (2017); a Senior SRE loop asked Kubernetes and Python; engineering loops asked data structures and algorithms and system design [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm); [Glassdoor SRE review](https://www.glassdoor.ca/Interview/SingleStore-Interview-E633058-RVW74034147.htm); [Glassdoor SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm)
- Employee reviews are mixed (Glassdoor 3.9 from 461 reviews, Indeed 1.9 from 56; complaints about management and workload spikes) (as of 2026-12-16). [Report 011](../../career-data/reports/011-singlestore-2026-12-16.md)

### Inferences
- The recruiter will likely test the years line first. Have an honest count ready: engineering roles that touched support, client-facing freelance work since August 2023, no support title.
- The JD's "database internals and memory allocators" is the hardest ask for this CV. One clear explanation of rowstore memory use and one of shard key skew would show learning speed without claiming experience.
- A hands-on round on live servers (reported 2019) could appear; practice the host checklist on a real Linux box before the loop.
- Weekend or holiday on-call plus noon to 9 PM Eastern is the owner's call; ask before the technical rounds so time is not wasted.

### Gaps
- Whether this requisition has on-call, and whether on-call is paid, is not stated anywhere public.

## 9. Reported questions and follow-up depth

### Takeaway
The support reports that survive in search snippets give question types, not wording, and almost nothing on follow-up depth: why support and why SingleStore (asked under the old name MemSQL), your distributed systems experience, sample tickets, a diagnostic report about a memory problem, a short log-scanning script, hands-on work on servers SingleStore provided, a customer role play, performance tuning, and made-up unfamiliar scenarios worked through with the interviewer [candidate reports only]. The 2023 report's "worked through together" format suggests the interviewer feeds in facts as you ask for them; how many levels the database questions went is not recorded. No reports either way from 2024 to 2026, and 1point3acres could not be searched.

### Cited Findings
- Motivation and background, live rounds (years not tied in the snippets): why you want to join technical support at SingleStore; why this company (asked as MemSQL); your experience with distributed systems [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Written material: example support tickets to answer (2023); a written exercise built on a diagnostic report about a memory problem, with no live server (2017); a small script that checks several log files for an error condition (2017) (older sources for the 2017 items) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Live technical work: hands-on troubleshooting on servers SingleStore provided (2019); a brief troubleshooting project with the product during a 2018 onsite; database knowledge and Linux troubleshooting with team members (undated) (older sources) [candidate reports only]. [Glassdoor Support Engineer page](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)
- Follow-up style: in 2023 the questions were made-up situations meant to be unfamiliar, worked through together with the interviewer, and the process tested problem solving and culture more than anything (paraphrase of a search snippet) [candidate reports only]. [Glassdoor Technical Support Engineer page](https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm)
- Nearby roles: a Senior SRE loop asked mainly about Kubernetes and Python; a May 2024 Solution Engineer candidate in Pune was asked about database fundamentals and cloud concepts [candidate reports only]. [Glassdoor SRE review](https://www.glassdoor.ca/Interview/SingleStore-Interview-E633058-RVW74034147.htm); [Glassdoor Solution Engineer page](https://www.glassdoor.co.in/Interview/SingleStore-Solution-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,29.htm)
- How follow-ups run in support interviews elsewhere (archetype, not SingleStore): "Deeper each time" until the candidate reaches the end (3 of 15 accounts, plus three AWS sources); "Something is taken away", where the interviewer rules out the check you named (one Microsoft account, 2022) (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)
- Employer interview prep pages: none. SingleStore's engineering hiring post returns HTTP 404 and the careers page describes no process (as of 2026-12-23). [SingleStore blog URL](https://www.singlestore.com/blog/how-we-hire-remarkable-engineers); [SingleStore careers](https://www.singlestore.com/careers/)

### Inferences
- Expect the database scenario to go several levels down. Example chain [inferred from JD and section 3]: "A query got slow after a big data load", then "Show me how you read the plan", then "Rows are moving between leaves. Why?", then "Which shard key would stop that, and what does it cost?", then "The customer cannot change the schema this week. What now?".
- A memory chain is likely because the JD names "memory allocators" [inferred from JD]: "A leaf is close to its memory limit", then "Which tables live in memory?", then "How do you see what is using it?", then "What do you tell the customer while you look?".
- A host chain [inferred from JD]: "One node is slow", then "CPU is fine. What next?" (disk I/O with iostat, then network throughput), then "You cannot log in to the host. What else can you ask the customer for?" (the "something is taken away" pattern).
- Recheck of topics marked not tested or skippable: `code-puzzle`, `design-cloud` and `design-blocks` moved from Can skip to Less important (section 7). The remaining Can skip items carry their basis: the JD does not name them, and there are no reports either way.

### Gaps
- Real follow-up chains from SingleStore support rounds: none recorded in the snippets.
- Reddit, Blind and LeetCode Discuss: not searched on their own, because the shared search budget ran out. 1point3acres ("SingleStore 面经", "SingleStore 面试", and the old name "MemSQL 面经"): not searched, because the budget was used up before the rule to search it arrived.

## Coverage

- **Candidate reports counted (support roles, Glassdoor):** 7 with a year I could identify: 2017 (1), 2018 (1), 2019 (1), 2020 (1), 2021 (1, a negative review of the company with no process detail), 2023 (2: Support Engineer, about 60 days; Technical Support Engineer, 4 weeks). Plus 2 undated snippets (the three-round Italian page and the "5 to 6 interviews" count) that may duplicate the dated ones. From 2025 or 2026: 0.
- **Nearby roles counted (Glassdoor):** Senior SRE (1, year not shown), Solution Engineer (1 detailed, May 2024, out of 2 on the page), Pre-Sales Engineer in Chantilly, VA (1, year not shown), software engineering (2 to 3 from 2025, which may overlap: a San Francisco candidate with a one-hour technical first round, a software engineer who called the process long, and a February 2025 intern with no detail).
- **Totals:** about 13 reports used across roles, of which 2 to 3 are from 2025 and 0 from 2026; none of the 2025 reports is for support. Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0 (Indeed blocked; the shared search budget ran out before Blind and Reddit could be searched on their own). Employer pages used: 9 (careers, two blog posts, three press releases, the press list, the Greenhouse posting, docs). News and third-party: 7 (Business Wire, TechTarget, Bloomberg Law, Analytics India Magazine, TrueUp, Simplify, Built In), several read only as search snippets.
- **Where intel is sparse:** everything after the recruiter screen. There is no support report newer than 2023, no published process, no named test platform, and no detail on how long the assignment is. Treat the round list as a pattern from older reports, not as this requisition's plan.
- **Disagreements with earlier repository notes:** report 011 says TechTarget "reported 34% ARR growth for Q2 of fiscal 2026". SingleStore's own release says total ARR grew 23% to over $123 million; 34% was the growth of total net new ARR. Report 011 also describes the Vector deal as pending ("would hold a majority stake"); SingleStore's CEO wrote on 2025-10-16 that it has closed. The earlier interview CSV (`research_notes/database-troubleshooting-2026-12-22/interview-reports.csv`) agrees with what I found; its 2023 "about 60 days" and the 2023 referral report's "4 weeks" look like two different candidates, not a conflict.
- **Disagreements with the study site:** none, because the site says nothing about SingleStore. The site's plan reading is PostgreSQL and AWS centered, which is necessary but not enough for a MySQL-compatible distributed database.
- **Missing site topics:** distributed SQL internals (aggregators, leaves, partitions, shard keys, skew, reference tables, distributed joins); rowstore versus columnstore; reading a distributed query plan; database memory and allocators; database-native ingest pipelines from Kafka and S3; a database on Kubernetes through an operator.
- **Mandarin sources:** 1point3acres 0 (not searched; the shared search budget was used up before this rule arrived). A follow-up run with search should try "SingleStore 面经", "SingleStore 面试" and "MemSQL 面经".
- **Recheck (2026-12-23):** every topic once marked Can skip was rechecked under the rule that a missing report is not evidence; three moved to Less important (section 7), and section 9 records the reported questions and the little that is known about follow-up depth.
