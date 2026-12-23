# Interview Intel: SingleStore, Support Engineer

**URL:** https://job-boards.greenhouse.io/singlestore/jobs/8230462
**Legitimacy:** High Confidence
**Report:** [011](../reports/011-singlestore-2026-12-16.md)
**Tracker:** #11, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-16
**Researched:** 2026-12-23
**Sources:** about 18 Glassdoor reviews (8 support reports from 2017 to 2023, read on the pages; about 10 for engineering, SRE, solutions and customer success roles, 2015 to 2026), 0 Blind posts, 0 Reddit threads, 4 LeetCode Discuss posts (engineering, 2024-10 to 2026-06), 0 1point3acres or other Mandarin posts (two searches, none found), 0 other candidate reports, 18 employer pages, 5 news and other (about 22 candidate reports in all, about 6 of them from 2025 or 2026, all engineering). Not reachable: Reddit, Indeed, AmbitionBox; Glassdoor hides some reviews behind a sign-in.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: 8 support reports read on Glassdoor (2017 to 2023) agree on the formats (a take-home or sample tickets, database and Linux troubleshooting, a customer simulation, hands-on work on a cluster), but none is newer than 2023; 2024 to 2026 engineering loops add the unfamiliar code base pattern.
**Process in one line:** a recruiter or hiring manager call, a take-home or sample tickets, 2 to 3 technical conversations with support engineers (one may be hands-on or a customer simulation), then the hiring manager and sometimes a vice president; 5 to 6 interviews over 4 to 9 weeks [candidate reports only].
**Study first:** [Slow queries, plans and indexes](../../site/subject.html?id=db-slow), [The server under the database](../../site/subject.html?id=db-server), [How to search for a fault, out loud](../../site/subject.html?id=method)
**Biggest risk:** the posting wants 4+ years of advanced customer-facing support plus database internals and memory allocators, and the hours are noon to 9 PM Eastern, with on-call in earlier postings.

## The 15-minute version (More important)

- What decides this job: the posting says it leans further toward engineering than typical support: database internals, memory allocators, Linux host configuration and SQL query behavior (as of 2026-12-23; [1]). The rounds test that with sample tickets, live troubleshooting and a role play (2017 to 2023; [6], [7]) [candidate reports only].
- The one exercise to practice: explore an unfamiliar system out loud. In 2019 the situation was meant to be unfamiliar and was worked through with the interviewer ([8]); in 2020 one interview ran on servers SingleStore provided ([6]); 2024 to 2026 engineering candidates got an unknown code base on a remote machine ([9], [10]) [candidate reports only]. Find the logs, grep the error, read the config, check memory, disk I/O and network, and say what each check rules out.
- The database chain to rehearse [inferred from JD]: a query got slow after a big load; read the plan; rows move between leaves, so why; which shard key stops that, at what cost; the customer cannot change the schema this week.
- Biggest gaps: no support title against "4+ years", and MySQL and database internals. Answer: "My titles were engineering, but I built support tooling and debugged data problems for users. I have run PostgreSQL and SQL Server in production, and I have studied how SingleStore splits data across leaves and why a bad shard key causes skew."
- Decide on the hours first: Monday to Friday, 9 AM to 6 PM Pacific, which is noon to 9 PM Eastern (as of 2026-12-23; [1]). Earlier SingleStore support postings had an on-call rotation that could include weekends and holidays (as of 2026-04-09, when the last one was removed; [4], [5]); the current one does not mention on-call. Ask in the first call.
- No timed algorithm test is reported for support (2017 to 2023), but support loops had small coding tasks: changing a script to use the host's resources (2017) and a Go script on a cluster report (2018), and a 2019 candidate said data structures and algorithms came in handy ([6], [8], [28]) [candidate reports only]. No reports either way since 2023; ask the recruiter.
- Why SingleStore: Vector Capital's growth buyout closed on 2025-10-16 and CEO Raj Verma stayed ([13]); cloud is more than 35% of ARR, and its net new ARR grew more than 80% (as of 2025-09-04; [11]). Support sits on the front line of a product that is moving to the cloud and to AI features.

## Interview steps, in order (More important)

Typical: 5 to 6 interviews over 4 weeks (a 2023 referral; [7]); 4 weeks also in 2017 and 2019, and about 2 months for a 2018 Customer Support Engineer ([6], [8], [28]) [candidate reports only]. Glassdoor's average for all roles is 23 days from 140 interviews (as of 2026-11-07; [9]); its Support Engineer page shows 30 days from 6 interviews, difficulty 3.7 of 5 (as of 2023-09-19; [6]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call, or the hiring manager | Call; 15 to 30 minutes in 2024 to 2026 engineering loops | Recruiter, talent partner or hiring manager | Support years, hours, on-call, pay | Recruiter first in 2017 and 2018 [6], [28]; hiring manager first in 2023 [7]; engineering [9], [10] |
| 2 | Take-home or sample tickets | By email (2017); with specific instructions (2023); length not reported | None during the work | Written answers, reading a cluster report | 2017, 2018, 2019, 2020, 2023 [6], [7], [8], [28] |
| 3 | Technical rounds, 2 to 3 | Video [inferred: the role is remote]; once on servers SingleStore provided (2020) | Support engineers | Databases, Linux, performance tuning, distributed systems | 2017 to 2023 [6], [7], [8], [28] |
| 4 | Customer simulation or role play | Its own round or inside a technical round | Support engineers | Calm, facts, updates, no guessing | 2017, 2018, 2020 [6], [28] |
| 5 | Hiring manager | Phone or video | Support manager | Ownership, depth on the posting's must-haves | 2017, 2018, 2020, 2023 [6], [7], [28]; engineering [10] |
| 6 | Vice president, maybe | Video | A vice president | Fit | 2020 support [6]; a 2025 engineering loop [10] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: 4+ years of advanced customer-facing support; MySQL, Kubernetes and Linux; the hours; pay, posted at $90,000 to $130,000 (as of 2026-12-23; [1]).
- Reported: why technical support at SingleStore (2023; [7]); why this company, asked under the old name MemSQL (2019; [7]); your experience with distributed systems, and with databases, Linux and coding (2018; [28]) [candidate reports only]. Follow-up depth: not reported.
- What a strong answer shows: an honest count (engineering roles that touched support, freelance client work since August 2023, no support title) and why database support. Ask about on-call here.

### Written assignment or sample tickets (More important)
- Reported: example support tickets (2023; [6]); a take-home challenge with specific instructions, to show problem solving and thought process (2023; [7]); an assignment as the first step (2020; [6]); a take-home project that fit its recommended time (2019; [8]); a take-home code review, or comparing the running time of two programs (2018; [28]); a take-home test by email (2017; [6]) [candidate reports only]. Length and timing: not reported.
- Prepare [inferred from JD]: write for a wide range of users; ask for the missing facts (version, Helios or Self-Managed, cluster size, the exact error); say what you will do next and when you will write again (as of 2026-12-23; [1]).
- Follow-up depth: not reported.

### Technical rounds: database, Linux and distributed systems (More important)
- What they probe: MySQL-like databases and query optimization; Kubernetes and Linux (system I/O, network throughput, large logs); Python, Bash or Go, and navigating SingleStore's code base; distributed systems on AWS or GCP, with credit for finding bottlenecks (as of 2026-12-23; [1]).
- Reported: database and Linux troubleshooting with team members (2023; [7]); troubleshooting, a role play and performance tuning as three technical rounds, live on servers SingleStore provided (2020; [6]); situations meant to be unfamiliar, worked through together, testing problem solving and culture (2019; [8]); installing on a machine that does not meet the install standards, and changing a Go script to read a cluster report (2018; [28]); making a script use all of the host's resources, and finding from a cluster report alone (no shell access) whether the database process was killed for lack of memory, then adding a check for it in Lua (2017; [6]) [candidate reports only]. Follow-up depth: in 2017 the interviewers guided and prompted the candidate through each challenge ([6]).
- Pattern across roles, 2024 to 2026: engineers got an unknown code base on a remote machine (EC2 over SSH, often in C) and added a feature, such as an atomic operation; a data structures round asked for a solution, then a constant-space version; one 2025 loop added a Go concurrency round and a talk with a VP of Engineering ([9], [10]) [candidate reports only].
- Likely chains [inferred from JD and docs]:
  - Memory: a leaf is near its memory limit; which tables live in memory (rowstore); how you see what uses it; what you tell the customer meanwhile.
  - Host: one node is slow; CPU is fine, so disk I/O with iostat, then throughput with iperf3; you cannot log in, so what you ask the customer for.
  - Pipeline: a Kafka or S3 pipeline stopped loading; find the failing batch and its error.
- Timed algorithm test: none reported for support through 2023; no reports either way since; engineering loops have data structures rounds ([10]).

### Customer role play (More important)
- Reported as a customer simulation in 2017 and 2018 (an install on a setup that breaks the standards) and as a role play inside the technical rounds in 2020 ([6], [28]) [candidate reports only]. Also asked in 2017: when do you escalate to engineering ([6]). Follow-up depth: not reported.
- What it tests [inferred from JD]: email and live support on critical outages: stay calm, collect facts, set the next update time, never guess (as of 2026-12-23; [1]).

### Hiring manager, maybe a vice president (Less important)
- Reported: a hiring manager phone call in 2017 and 2018, two manager rounds in 2020, and the hiring manager first and last in 2023; a vice president in 2020 ([6], [7], [28]) [candidate reports only]. Follow-up depth: not reported for support; 2025 engineering managers went deep on the posting's must-haves, such as Kubernetes or Go ([10]).
- Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301); [Performance] Warehouse performance at Yatta Ops (SQL Server, 20% faster); [Capacity] Platform capacity at Volvo Cars (Kubernetes and Helm); [Efficiency] Support processing time at Volvo Cars (90% less time).

## Values and the behavioral round (Less important)

- The careers page names four values (checked 2026-12-23; [2]): Customers First (understand customers, help them succeed, be easy to do business with); Performance Driven (bold goals, measured results, accountability); Innovation Forward (simplicity, quality, intelligence); Open & Honest Communication (transparent and with integrity).
- Behavioral questions come in the phone interviews: in 2019 they were mostly behavioral but not in the STAR form, and the candidate said the loop tested problem solving and culture more than anything ([8]) [candidate reports only].
- Story map: Customers First, [Efficiency] Support processing time at Volvo Cars; Performance Driven, [Data Accuracy] Lost rows in the Proptimal extraction pipeline; Innovation Forward, [Automation] Validation automation at Stampin' Up!; Open & Honest Communication, say plainly that MySQL and a support title are missing, and how you close the gap.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: a distributed SQL database for transactions, analytics and AI, wire-compatible with MySQL, as the Helios cloud service or Self-Managed, including on Kubernetes through the SingleStore Operator; more than 400 customers (as of 2026-12-23; [1], [19], [23]; customer count as of 2025-09-04; [11]).
- (More important) Numbers for Q2 of fiscal 2026: ARR over $123 million, up 23% year over year; total net new ARR up 34%; managed and cloud services more than 35% of ARR, with their net new ARR up more than 80%; net retention 114%, gross retention 95%; more than $150 million in cash and no debt (as of 2025-09-04; [11]).
- (More important) Ownership and leaders: a growth buyout led by Vector Capital, announced 2025-09-10 and closed on 2025-10-16, when the CEO wrote that it had officially closed; Raj Verma, CEO since September 2020 (co-CEO from July 2019), stayed; a new CFO, CHRO and General Counsel were named 2025-12-17, in a post that says SingleStore is building an enterprise AI platform (as of 2025-12-17; [12] to [15], [27]).
- Launches: AI and ML Functions, Zero Copy Attach and Aura Analyst (as of 2025-10-01; [16]); version 9.0 generally available, with vector and full-text search changes (as of 2025-10-15; [18]); the Helios Fall 2026 release and Self-Managed version 10 (9.1 renamed), with a memory usage view that shows the largest memory users, tracing of schema changes and Kafka Connect pipelines with Amazon Kinesis (as of 2026-10-27; [29]). The press page lists no 2026 release (as of 2026-12-23; [17]).
- The team: the Support Engineering Team, frontline experts on critical customer issues, working with development, query performance engineering, product management and infrastructure SREs; Greenhouse department "Technical Support", Remote-US, requisition COG00072 (as of 2026-12-23; [1]). A second Support Engineer requisition in India, COG00073, was open on 2026-12-16 ([3]) but is no longer on the job board, which lists 35 jobs (as of 2026-12-23; [26]).
- Stability: TrueUp's last recorded layoff is September 2022; its staff counts differ by page, about 320 or 600 (search summary, as of 2026-12-23; [24]). Glassdoor 3.9 from 461 reviews, Indeed 1.9 from 56 (as of 2026-12-16; [3]). MemSQL became SingleStore on 2020-10-27 (search summary; [25]).

## Five questions to ask (More important)

1. Earlier support postings mentioned an on-call rotation that can include weekends and holidays. Is this seat on a rotation, how often, and how is it paid or given back? [4], [5]
2. The hours are 9 to 6 Pacific. How does the US team split coverage with other regions, and is an earlier start possible on Eastern time? [1], [5] [inferred from JD]
3. Cloud is more than a third of ARR. What share of tickets comes from Helios versus Self-Managed, and how many customers run the Kubernetes Operator? [11], [23]
4. When does a ticket go to query performance engineering or the infrastructure SREs, and what must a bug report hold before they accept it? [1] [inferred from JD]
5. Since AI and ML Functions, Zero Copy Attach and Aura Analyst shipped, what new tickets has the team seen, and how does a new engineer learn internals such as memory allocation in the first 90 days? [1], [16]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow` and [The server under the database](../../site/subject.html?id=db-server) `db-server`: query optimization, the reported performance tuning, disks and memory under a database.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: unfamiliar scenarios and the code base the posting says you will navigate.
- More important: [CPU, memory and load](../../site/subject.html?id=load) `load`, [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`, [Disks, mounts and full disks](../../site/subject.html?id=disk) `disk` and [Network commands](../../site/subject.html?id=net-tools) `net-tools`: memory pressure, large logs, system I/O, throughput (iperf3), all hands-on.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`, [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay` and [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` and [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: take-homes in the 2017, 2018, 2019 and 2023 support loops, and script tasks in 2017 and 2018; the posting asks for Python, Bash or Go.
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: why support after engineering titles, against the posting's 4+ years.
- More important: [How a database works, and which kind to choose](../../site/subject.html?id=db-choose) `db-choose`: the base for row and column storage.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: it names SingleStore among software for developers and data, where pricing follows use and the job is value without surprise charges, with NRR and GRR medians to set beside SingleStore's 114% and 95% (added to the site 2026-12-23).
- Less important: [SQL](../../site/subject.html?id=sql) `sql`, [Replicas, failover and backups](../../site/subject.html?id=db-copies) `db-copies` (aggregator failover), [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change` (9.0 to 9.1 to 10), [Database products: Redis and MongoDB](../../site/subject.html?id=db-products) `db-products` (the site's only shard key material is MongoDB's), `db-locks`, `db-connect`.
- Less important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s` and [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: the posting's solid Kubernetes ask.
- Less important: [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream` (Kafka pipelines), `process`, `linux-net`, `linux-inside`.
- Less important: `incident`, `reply`, `angry`, `explain`, `aws-core`, `survive`, `design-cloud`, `design-blocks`, `recruiter`, `hire-manager` (the hiring manager calls of 2017 to 2023), `why`, `stories`, `questions`, `offer`, `limit`.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way for support since 2023; one light session.
- Can skip: none with evidence. No report shows a support round that leaves a topic out; subjects the posting does not name are left off.

Missing from the site:
- Distributed SQL internals: a cluster has one master aggregator, child aggregators that take client queries, and leaves that hold partitions; each distributed table has one shard key, and a key with skew slows queries; small reference tables are copied to every node so joins stay local (as of 2026-12-23; [19], [20]). The site's only shard key text is for MongoDB ("MongoDB: replica sets, indexes and Atlas", `db-products`).
- Rowstore versus columnstore: columnstore (Universal Storage) on disk is the default since 7.3; rowstore lives in memory ([21]).
- Reading a distributed plan (EXPLAIN and PROFILE) and data movement between leaves: the site's database plans are single-node; only Spark's plans, in "Spark: how a job runs and why it fails" (`stream`), show rows moving between machines.
- Database memory and allocators: in-memory tables, memory limits, a leaf out of memory.
- Native ingest pipelines: CREATE PIPELINE from Kafka or S3, then START PIPELINE ([22]); a stalled pipeline.
- A database on Kubernetes through an operator: custom resources, volumes, upgrades ([23]). The site has only a term in `k8s`: an operator manages an app through a custom resource, doing steps such as backups and upgrades.

## Gaps and how to answer them (Less important)

- 4+ years of support: "No support title. I built a classifier that cut support processing time 90% and a support chatbot at Volvo Cars, and I have debugged pipelines and dashboards for users since 2023."
- MySQL: not in your CV; PostgreSQL and SQL Server are. "Any MySQL client connects to SingleStore, and I read plans in PostgreSQL and SQL Server; MySQL's EXPLAIN shows a full scan as type ALL."
- Memory allocators: "I have not tuned one. I would start from which tables are rowstore and which queries use the most memory."
- Kubernetes: a strength (Kubernetes and Helm with HA and autoscaling at Volvo Cars).
- Hours and on-call: your call; ask early.

## Sources (Can skip)

All read 2026-12-23 unless stated. Glassdoor reviews were read on the pages; the LeetCode posts were read, with their dates, through LeetCode's own data interface.

1. SingleStore (Greenhouse API), Support Engineer, job 8230462, https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462, first published 2026-09-24. employer page
2. SingleStore, Careers, https://www.singlestore.com/careers/. employer page
3. Repository file: career-data/reports/011-singlestore-2026-12-16.md (evaluation report, 2026-12-16). other
4. Built In, copy of SingleStore "Support Engineer, West Coast", https://builtin.com/job/support-engineer-west-coast/8722576, removed 2026-04-09. employer page
5. Greenhouse, SingleStore "Cloud Database Support Engineer", https://job-boards.greenhouse.io/singlestore/jobs/6866449, date not shown. employer page
6. Glassdoor, SingleStore Support Engineer interviews (6 interviews, page updated 2023-09-19; reviews dated 2017-08-23, 2017-09-25, 2021-02-22 for a November 2020 interview, and 2023-09-19), https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm. candidate report
7. Glassdoor, SingleStore Technical Support Engineer interviews (reviews dated 2019-05-04 and 2023-08-30), https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm. candidate report
8. Glassdoor Italy, SingleStore Support Engineer review, 2019-11-09 (written in English), https://www.glassdoor.it/Colloquio/SingleStore-Colloquio-E633058-RVW30289951.htm. candidate report
9. Glassdoor, SingleStore interviews, all roles (140 interviews, average 23 days, page updated 2026-11-07; 2026 engineering reports), https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm. candidate report
10. LeetCode Discuss, 4 SingleStore software engineer posts (posted 2025-03-01, 2025-04-12, 2026-06-04 and 2024-10-18, in this order): https://leetcode.com/discuss/interview-experience/6482969/SingleStore-oror-Software-Engineer-oror-Remote/, https://leetcode.com/discuss/post/6643412/software-engineer-singlestore-interview-jf6so/, https://leetcode.com/discuss/post/8312878/sde-1-singlestore-interview-experience-1-8b87/, https://leetcode.com/discuss/interview-experience/5932802. candidate report
11. SingleStore, release on Q2 of fiscal 2026, https://www.singlestore.com/media-hub/releases/singlestore-delivers-record-performance-in-the-second-quarter-of-fiscal-year-2026/, 2025-09-04. employer page
12. Business Wire, SingleStore growth buyout led by Vector Capital, https://www.businesswire.com/news/home/20250910856970/en/SingleStore-Announces-Growth-Buyout-Led-by-Vector-Capital, 2025-09-10 (blocked on 2026-12-23; search summary). news
13. SingleStore blog, CEO post on closing the buyout, https://www.singlestore.com/blog/a-new-chapter-for-singlestore-accelerating-our-growth-with-vector-capital/, 2025-10-16. employer page
14. SingleStore blog, new leaders, https://www.singlestore.com/blog/welcoming-new-leaders-to-help-shape-singlestores-next-chapter/, 2025-12-17. employer page
15. SingleStore, Raj Verma profile, https://singlestore.com/company/raj-verma. employer page
16. SingleStore, release on three AI upgrades, https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/, 2025-10-01. employer page
17. SingleStore, press releases list, https://www.singlestore.com/media-hub/releases. employer page
18. SingleStore forum, 9.0 is available, https://www.singlestore.com/forum/t/singlestore-9-0-is-available-now/8275, thread started 2025-06-17 for the release candidate; a 2025-11-08 post gives general availability on 2025-10-15. employer page
19. SingleStore docs, Cluster Components (v9.1 address; it now opens the version 10 docs), https://docs.singlestore.com/db/v9.1/introduction/distributed-architecture/cluster-components/. other
20. SingleStore docs, Shard Keys, https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys. other
21. SingleStore docs, Choosing a Table Storage Type, https://docs.singlestore.com/cloud/create-a-database/choosing-a-table-storage-type. other
22. SingleStore docs, CREATE PIPELINE, https://docs.singlestore.com/cloud/reference/sql-reference/pipelines-commands/create-pipeline/. other
23. SingleStore docs, Kubernetes (v9.1 address; it now opens the version 10 docs), https://docs.singlestore.com/db/v9.1/deploy/kubernetes/. other
24. TrueUp, SingleStore, https://trueup.io/co/singlestore, search summary (the page blocks automated reading). other
25. Wikipedia, SingleStore, https://en.wikipedia.org/wiki/SingleStore, search summary. other
26. SingleStore (Greenhouse API), job list, https://boards-api.greenhouse.io/v1/boards/singlestore/jobs (35 jobs; COG00073 not listed). employer page
27. TechTarget, SingleStore raises $80M for distributed SQL database (with the CEO's account of his start), https://www.techtarget.com/searchdatamanagement/news/252493336/SingleStore-raises-80M-for-distributed-SQL-database, 2020-12-08. news
28. Glassdoor, SingleStore Customer Support Engineer interview (one review, 2018-08-07, for an April 2018 interview), https://www.glassdoor.ca/Interview/SingleStore-Customer-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,37.htm. candidate report
29. SingleStore forum, the Helios Fall 2026 release and Self-Hosted Version 10, https://www.singlestore.com/forum/t/the-singlestore-helios-fall-2026-release-and-self-hosted-version-10-are-here/8778, 2026-10-27. employer page

Searches with no result (2026-12-23): 1point3acres "SingleStore MemSQL 面经" and "MemSQL 面经 一亩三分地"; Glassdoor support reports from 2024 to 2026, India included; Blind (35 reviews, no interview post). Counted but not cited: 3 customer success reports (2015 to 2018), a Senior SRE and a 2024 Solution Engineer report (research notes singlestore.md and singlestore-followup.md).
