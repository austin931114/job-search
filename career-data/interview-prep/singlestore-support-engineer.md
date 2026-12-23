# Interview Intel: SingleStore, Support Engineer

**URL:** https://job-boards.greenhouse.io/singlestore/jobs/8230462
**Legitimacy:** High Confidence
**Report:** [011](../reports/011-singlestore-2026-12-16.md)
**Tracker:** #11, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-16
**Researched:** 2026-12-23
**Sources:** 17 Glassdoor reviews (search summaries: 7 support reports from 2017 to 2023, 10 for engineering, SRE, solutions and customer success roles), 0 Blind posts, 0 Reddit threads, 4 LeetCode Discuss posts (engineering, dates not read), 0 1point3acres or other Mandarin posts (two searches, none found), 0 other candidate reports, 16 employer pages, 4 news and other (21 candidate reports in all, 2 to 3 of them from 2025 or 2026, all engineering). Not reachable: Reddit, Indeed, AmbitionBox, full Glassdoor and LeetCode text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: 7 support reports agree on the formats (sample tickets, database and Linux troubleshooting, a role play, hands-on work), but the newest is from 2023; 2025 engineering loops add the hands-on, unfamiliar-system pattern.
**Process in one line:** recruiter screen, a written assignment or sample tickets, 2 to 3 technical conversations with support engineers (one may be hands-on or a role play), then the hiring manager and sometimes a vice president; 5 to 6 interviews over 4 to 9 weeks [candidate reports only].
**Study first:** [Slow queries, plans and indexes](../../site/subject.html?id=db-slow), [The server under the database](../../site/subject.html?id=db-server), [How to search for a fault, out loud](../../site/subject.html?id=method)
**Biggest risk:** the posting wants 4+ years of advanced customer-facing support plus database internals and memory allocators, and the hours are noon to 9 PM Eastern, with on-call in earlier postings.

## The 15-minute version (More important)

- What decides this job: the posting says it leans further toward engineering than typical support: database internals, memory allocators, Linux host configuration and SQL query behavior (as of 2026-12-23; [1]). The rounds test that with sample tickets, live troubleshooting and a role play (2017 to 2023; [6], [7]) [candidate reports only].
- The one exercise to practice: explore an unfamiliar system out loud. In 2023 the scenarios were made-up and worked through with the interviewer ([7]); in 2019 the work was on servers SingleStore provided ([6]); 2025 engineering candidates got an unknown code base on a remote machine ([9], [10]) [candidate reports only]. Find the logs, grep the error, read the config, check memory, disk I/O and network, and say what each check rules out.
- The database chain to rehearse [inferred from JD]: a query got slow after a big load; read the plan; rows move between leaves, so why; which shard key stops that, at what cost; the customer cannot change the schema this week.
- Biggest gaps: no support title against "4+ years", and MySQL and database internals. Answer: "My titles were engineering, but I built support tooling and debugged data problems for users. I have run PostgreSQL and SQL Server in production, and I have studied how SingleStore splits data across leaves and why a bad shard key causes skew."
- Decide on the hours first: Monday to Friday, 9 AM to 6 PM Pacific, which is noon to 9 PM Eastern (as of 2026-12-23; [1]). Earlier SingleStore support postings had an on-call rotation that could include weekends and holidays ([4], [5]); the current one does not mention on-call. Ask in the first call.
- No timed algorithm test is reported for support through 2023; no reports either way since (as of 2026-12-23; [6], [9]). Ask the recruiter.
- Why SingleStore: Vector Capital's growth buyout closed in October 2025 and CEO Raj Verma stayed; cloud is more than 35% of ARR and grew more than 80% (as of 2025-10-16; [11], [13]). Support sits on the front line of a product that is moving to the cloud and to AI features.

## Interview steps, in order (More important)

Typical: 5 to 6 interviews (one undated report); 4 weeks with a referral and about 60 days without (two 2023 reports) [candidate reports only; [6], [7]]. Glassdoor's company-wide average is 21 days from 3 interviews, difficulty 3.67 of 5 (as of 2026-12-23; [9]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or HR screen | Call; about 30 minutes in a 2025 engineering loop | Recruiter or talent partner | Support years, hours, on-call, pay | 2020 and 2023 support reports [6]; 2025 engineering [10] |
| 2 | Written assignment or sample tickets | Length, timing and take-home or live: not reported | None reported | Written answers, reading a diagnostic report | 2017, 2020, 2023 [6] |
| 3 | Technical rounds, 2 to 3 | Video now (the role is remote); once on live servers (2019) | Support engineers | Databases, Linux, performance tuning, distributed systems | 2017, 2019, 2023, undated [6], [7], [8] |
| 4 | Customer role play | Its own round or inside a technical round | Support engineers | Calm, facts, updates, no guessing | 2017, 2020, undated [6], [8] |
| 5 | Hiring manager | Video | Support manager | Ownership, depth on the posting's must-haves | Undated support report [6]; 2025 engineering [10] |
| 6 | Vice president, maybe | Video | A vice president | Fit | 2020 only [6] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: 4+ years of advanced customer-facing support; MySQL, Kubernetes and Linux; the hours; pay, posted at $90,000 to $130,000 (as of 2026-12-23; [1]).
- Reported (support reports, years not tied): why technical support at SingleStore; why this company (asked under the old name MemSQL); your experience with distributed systems ([6]) [candidate reports only]. Follow-up depth: not reported.
- What a strong answer shows: an honest count (engineering roles that touched support, freelance client work since August 2023, no support title) and why database support. Ask about on-call here.

### Written assignment or sample tickets (More important)
- Reported: example support tickets (2023); an assignment (2020); a written exercise on a diagnostic report about a memory problem (2017, older source; the format matches later reports) ([6]) [candidate reports only]. Length and timing: not reported.
- Prepare [inferred from JD]: write for a wide range of users; ask for the missing facts (version, Helios or Self-Managed, cluster size, the exact error); say what you will do next and when you will write again (as of 2026-12-23; [1]).
- Follow-up depth: not reported.

### Technical rounds: database, Linux and distributed systems (More important)
- What they probe: MySQL-like databases and query optimization; Kubernetes and Linux (system I/O, network throughput, large logs); Python, Bash or Go, and navigating SingleStore's code base; distributed systems on AWS or GCP, with credit for finding bottlenecks (as of 2026-12-23; [1]).
- Reported: database and Linux troubleshooting with team members (undated); performance tuning (2017, undated); hands-on work on servers SingleStore provided (2019); unfamiliar made-up scenarios worked through together, testing problem solving and culture (2023); a small script that checks several log files for an error (2017) ([6], [7], [8]) [candidate reports only]. Follow-up depth: not recorded; in 2023 the interviewer fed in facts as the candidate asked ([7]).
- Pattern across roles, 2025: engineers got an unknown code base on a remote machine (EC2 over SSH, one in C) and added a feature, judged on how well they explored it; a data structures round asked for a solution, then an optimization ([9], [10]) [candidate reports only].
- Likely chains [inferred from JD and docs]:
  - Memory: a leaf is near its memory limit; which tables live in memory (rowstore); how you see what uses it; what you tell the customer meanwhile.
  - Host: one node is slow; CPU is fine, so disk I/O with iostat, then throughput with iperf3; you cannot log in, so what you ask the customer for.
  - Pipeline: a Kafka or S3 pipeline stopped loading; find the failing batch and its error.
- Timed algorithm test: none reported for support through 2023; no reports either way since; engineering loops have data structures rounds ([10]).

### Customer role play (More important)
- Reported in 2017, inside a technical round in 2020, and undated ([6], [8]) [candidate reports only]. Follow-up depth: not reported.
- What it tests [inferred from JD]: email and live support on critical outages: stay calm, collect facts, set the next update time, never guess (as of 2026-12-23; [1]).

### Hiring manager, maybe a vice president (Less important)
- Reported: the hiring manager after the team rounds; a vice president in 2020 only ([6]) [candidate reports only]. Follow-up depth: not reported for support; 2025 engineering managers went deep on the posting's must-haves, such as Kubernetes or Go ([10]).
- Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301); [Performance] Warehouse performance at Yatta Ops (SQL Server, 20% faster); [Capacity] Platform capacity at Volvo Cars (Kubernetes and Helm); [Efficiency] Support processing time at Volvo Cars (90% less time).

## Values and the behavioral round (Less important)

- The careers page names four values (checked 2026-12-23; [2]): Customers First (understand customers, help them succeed, be easy to do business with); Performance Driven (bold goals, measured results, accountability); Innovation Forward (simplicity, quality, intelligence); Open & Honest Communication (transparent and with integrity).
- There is no separate behavioral round on record: the 2023 report said the loop tested problem solving and culture more than anything ([7]) [candidate reports only].
- Story map: Customers First, [Efficiency] Support processing time at Volvo Cars; Performance Driven, [Data Accuracy] Lost rows in the Proptimal extraction pipeline; Innovation Forward, [Automation] Validation automation at Stampin' Up!; Open & Honest Communication, say plainly that MySQL and a support title are missing, and how you close the gap.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: a distributed SQL database for transactions, analytics and AI, wire-compatible with MySQL, as the Helios cloud service or Self-Managed, including on Kubernetes through the SingleStore Operator; more than 400 customers (as of 2026-12-23; [1], [19], [23]; customer count as of 2025-09-04; [11]).
- (More important) Numbers for Q2 of fiscal 2026: ARR over $123 million, up 23% year over year; total net new ARR up 34%; managed and cloud services more than 35% of ARR; net retention 114%, gross retention 95%; more than $150 million in cash and no debt (as of 2025-09-04; [11]). Report 011 says 34% ARR growth: that figure is net new ARR.
- (More important) Ownership and leaders: a growth buyout led by Vector Capital, announced 2025-09-10 and closed by 2025-10-16; CEO Raj Verma, CEO since September 2020, stayed; a new CFO, CHRO and General Counsel were named 2025-12-17, in a post that says SingleStore is building an enterprise AI platform (as of 2025-12-17; [12] to [15]). Report 011 calls the deal pending; it has closed.
- Launches: AI and ML Functions, Zero Copy Attach and Aura Analyst (as of 2025-10-01; [16]); version 9.0 generally available, with vector and full-text search changes (as of 2025-10-15; [18]). The press page lists no 2026 release (as of 2026-12-23; [17]).
- The team: the Support Engineering Team, frontline experts on critical customer issues, working with development, query performance engineering, product management and infrastructure SREs; Greenhouse department "Technical Support", Remote-US, requisition COG00072 (as of 2026-12-23; [1]). A second Support Engineer requisition is open in India, COG00073 (as of 2026-12-16; [3]).
- Stability: TrueUp's last recorded layoff is September 2022, and it counts about 320 staff (as of 2026-12-23; [24]). Glassdoor 3.9 from 461 reviews, Indeed 1.9 from 56 (as of 2026-12-16; [3]). MemSQL became SingleStore on 2020-10-27 (search summary; [25]).

## Five questions to ask (More important)

1. Earlier support postings mentioned an on-call rotation that can include weekends and holidays. Is this seat on a rotation, how often, and how is it paid or given back? [4], [5]
2. The hours are 9 to 6 Pacific. How does the US team split coverage with India, and is an earlier start possible on Eastern time? [1], [3] [inferred from JD]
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
- More important: [How a database works, and which kind to choose](../../site/subject.html?id=db-choose) `db-choose`: the base for row and column storage.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: it names SingleStore among software for developers and data, where pricing follows use and the job is value without surprise charges, with NRR and GRR medians to set beside SingleStore's 114% and 95% (added to the site 2026-12-23).
- Less important: [SQL](../../site/subject.html?id=sql) `sql`, [Replicas, failover and backups](../../site/subject.html?id=db-copies) `db-copies` (aggregator failover), [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change` (9.0 to 9.1 to 10), [Database products: Redis and MongoDB](../../site/subject.html?id=db-products) `db-products` (the site's only shard key material is MongoDB's), `db-locks`, `db-connect`.
- Less important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s` and [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: the posting's solid Kubernetes ask.
- Less important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts` (the 2017 log script), [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream` (Kafka pipelines), `process`, `linux-net`, `linux-inside`.
- Less important: `incident`, `reply`, `angry`, `explain`, `aws-core`, `survive`, `design-cloud`, `design-blocks`, `recruiter`, `why`, `stories`, `questions`, `offer`, `limit`.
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

All read 2026-12-23 unless stated; Glassdoor and LeetCode pages were read as search summaries.

1. SingleStore (Greenhouse API), Support Engineer, job 8230462, https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462, first published 2026-09-24. employer page
2. SingleStore, Careers, https://www.singlestore.com/careers/. employer page
3. Repository file: career-data/reports/011-singlestore-2026-12-16.md (evaluation report, 2026-12-16). other
4. Built In, copy of SingleStore "Support Engineer, West Coast", https://builtin.com/job/support-engineer-west-coast/8722576, removed 2026-04-09. employer page
5. Greenhouse, SingleStore "Cloud Database Support Engineer", https://job-boards.greenhouse.io/singlestore/jobs/6866449, date not shown. employer page
6. Glassdoor, SingleStore Support Engineer interviews (2017 to 2023), https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm. candidate report
7. Glassdoor, SingleStore Technical Support Engineer interviews (2023), https://www.glassdoor.com.hk/Interview/SingleStore-Technical-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,38.htm. candidate report
8. Glassdoor Italy, SingleStore interview review (undated), https://www.glassdoor.it/Colloquio/SingleStore-Colloquio-E633058-RVW30289951.htm. candidate report
9. Glassdoor, SingleStore interviews, all roles (2025 engineering reports; company averages), https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm. candidate report
10. LeetCode Discuss, 4 SingleStore software engineer posts (dates not read): https://leetcode.com/discuss/interview-experience/6482969/SingleStore-oror-Software-Engineer-oror-Remote/, https://leetcode.com/discuss/post/6643412/software-engineer-singlestore-interview-jf6so/, https://leetcode.com/discuss/post/8312878/sde-1-singlestore-interview-experience-1-8b87/, https://leetcode.com/discuss/interview-experience/5932802. candidate report
11. SingleStore, release on Q2 of fiscal 2026, https://www.singlestore.com/media-hub/releases/singlestore-delivers-record-performance-in-the-second-quarter-of-fiscal-year-2026/, 2025-09-04. employer page
12. Business Wire, SingleStore growth buyout led by Vector Capital, https://www.businesswire.com/news/home/20250910856970/en/SingleStore-Announces-Growth-Buyout-Led-by-Vector-Capital, 2025-09-10. news
13. SingleStore blog, CEO post on closing the buyout, https://www.singlestore.com/blog/a-new-chapter-for-singlestore-accelerating-our-growth-with-vector-capital/, 2025-10-16. employer page
14. SingleStore blog, new leaders, https://www.singlestore.com/blog/welcoming-new-leaders-to-help-shape-singlestores-next-chapter/, 2025-12-17. employer page
15. SingleStore, Raj Verma profile, https://singlestore.com/company/raj-verma. employer page
16. SingleStore, release on three AI upgrades, https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/, 2025-10-01. employer page
17. SingleStore, press releases list, https://www.singlestore.com/media-hub/releases. employer page
18. SingleStore forum, 9.0 is available, https://www.singlestore.com/forum/t/singlestore-9-0-is-available-now/8275, 2025-10-15. employer page
19. SingleStore docs, Cluster Components (v9.1), https://docs.singlestore.com/db/v9.1/introduction/distributed-architecture/cluster-components/. other
20. SingleStore docs, Shard Keys, https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys. other
21. SingleStore docs, Choosing a Table Storage Type, https://docs.singlestore.com/cloud/create-a-database/choosing-a-table-storage-type. other
22. SingleStore docs, CREATE PIPELINE, https://docs.singlestore.com/cloud/reference/sql-reference/pipelines-commands/create-pipeline/. other
23. SingleStore docs, Kubernetes (v9.1), https://docs.singlestore.com/db/v9.1/deploy/kubernetes/. other
24. TrueUp, SingleStore, https://trueup.io/co/singlestore. other
25. Wikipedia, SingleStore, https://en.wikipedia.org/wiki/SingleStore, search summary. other

Searches with no result (2026-12-23): 1point3acres "SingleStore MemSQL 面经" and "MemSQL 面经 一亩三分地"; Glassdoor support reports from 2024 to 2026, India included; Blind (35 reviews, no interview post). Counted but not cited: 3 customer success reports (2015 to 2018), a Senior SRE and a 2024 Solution Engineer report (research notes singlestore.md and singlestore-followup.md).
