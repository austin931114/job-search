# Interview Intel: Yugabyte, Technical Support Engineer

**URL:** https://job-boards.greenhouse.io/yugabyte/jobs/4683728006
**Legitimacy:** Proceed with Caution (report 007: the posting has been open since 2026-05-22; it was still live on 2026-12-23)
**Report:** [007](../reports/007-yugabyte-2026-12-16.md)
**Tracker:** #7, score 4.3/5, status Applied (as of 2026-12-23); applied 2026-12-16
**Researched:** 2026-12-23
**Sources:** 7 to 9 Glassdoor reviews in search summaries (1 Yugabyte support report from 2021, 4 to 6 Yugabyte engineering and testing reports, 2 Cockroach Labs support reports from 2020 as a peer) and 6 more read on the pages earlier and not re-read (5 Yugabyte engineering reports from 2023 to 2026, a 2026 Cockroach Labs support loop), 1 Blind post (2022), 0 Reddit threads, 2 LeetCode Discuss posts (engineering, 2024-05-31 and undated), 0 1point3acres or other Mandarin posts (searched, none found), 0 other candidate reports, 19 employer pages, 9 news and other (16 to 18 candidate reports in all, 7 to 9 of them from 2025 or 2026, all for other roles except the 2026 peer support loop). Not reachable: Reddit, Indeed, full Glassdoor text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: one Yugabyte support report (2021) and two from a peer (Cockroach Labs, 2020); the steps rest on those, Yugabyte's three published steps, and a detailed posting.
**Process in one line:** recruiter screen, a behavioral or hiring manager talk, one or two troubleshooting rounds, perhaps a written exercise, then a support leader or executive; about 4 to 5 rounds; Yugabyte says it replies in 7 to 14 business days and decides within 14.
**Study first:** [How to search for a fault, out loud](../../site/subject.html?id=method), [Written answers and ticket exercises](../../site/subject.html?id=writing), [Distributed SQL: shards, Raft and clocks](../../site/subject.html?id=distsql)
**Biggest risk:** on-call and weekend work are possible, not settled: the current posting says Monday to Friday, but the 2025 US posting for this title required a global rotation with weekend support.

## The 15-minute version (More important)

- What decides this job: methodical troubleshooting you can write down. The posting asks you to read logs, run queries, trace replication issues, find the root cause and not just the fix, and write notes every time: what you found, what you tried, what you plan next (as of 2026-12-23; [1]).
- The one exercise to practice [inferred from JD]: "Replication lag is climbing on one node." Ask which tablets and where their leaders are; when disk and CPU look fine, check the network between nodes, clock skew and compaction; when the customer will not allow a restart, decide what you can still do; then write the escalation for database engineering. Say each step out loud, then write the note.
- Know the product's shape, not its code: a PostgreSQL 15 based query layer (YSQL, plus Cassandra-style YCQL) on DocDB, which splits tables into tablets, replicates each tablet with Raft (one leader, a majority to commit) and orders transactions with hybrid logical clocks (as of 2026-12-23; [15] to [18]). The study site covers these ideas for distributed SQL in general, not YugabyteDB by name.
- Biggest gap and the answer: no support title and no distributed database work. The posting accepts a technical background in any discipline and treats support experience as a plus ([1]). "My titles were engineering. I have worked in PostgreSQL and SQL Server and run Kubernetes services with logging and metrics, and I write down what I found, what I tried and what comes next."
- Hours, place and pay: remote in the Americas, Central Time preferred, Monday to Friday, with overnight issues handed to offshore teams; USD 90,000 to 120,000, which includes variable pay for some roles, so ask for the base (as of 2026-12-23; [1]). On-call is possible, not probable: the 2025 US posting required a global rotation with after-hours and weekend support (as of 2025-11-19; [5]), and the live India posting names one (as of 2026-09-03; [6]). Built In's machine-written summary of the current posting mentions weekends, but Yugabyte's own text does not (as of 2026-12-23; [4]). Ask the recruiter in the first call.
- Timed coding: Yugabyte's engineering and testing loops in India use HackerRank and LeetCode-hard problems (2025; [26]) [candidate reports only]; for US support there are no reports either way. Ask; if the recruiter names a test, practice easy and medium problems.
- Why Yugabyte: support engineers are the incident commanders, run customer calls and write escalations straight to database engineering (as of 2026-12-23; [1]), and the company reports its strongest first half yet in 2026 (company claim, as of 2026-09-17; [11]).

## Interview steps, in order (More important)

Typical: about 4 to 8 weeks from application, by arithmetic on Yugabyte's own numbers (as of 2026-12-23; [3]), not from a report. Rounds are inferred from the 2021 support report ([25]), the Cockroach Labs peer ([28], [29]) and the posting ([1]). Not re-read: Glassdoor's average for all Yugabyte roles, 26 days from 33 interviews (as of 2026-10-18; [33]), and a 2026 peer loop of a screen, the hiring manager, two technical rounds and a director ([28]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Call | Recruiter | Motivation, hours, pay, on-call | 2021 report opened with motivation [25]; posting [1] |
| 2 | Behavioral or hiring manager | Video | Support manager [inferred] | Ownership, asking for help, notes | 2021 report: behavioral first [25] |
| 3 | Troubleshooting, 1 or 2 rounds | Video; a live lab is not reported | Support engineers [inferred] | Logs, find and grep, SQL, replication, certificates | 2021 report: technical second [25]; peer scenario [28] |
| 4 | Written exercise, maybe | Unconfirmed; peer: 3 SQL support questions | None during the work | Notes, an escalation, SQL | Peer 2020 [28]; posting [1] |
| 5 | Final | Not reported | A support leader or executive [inferred] | Fit, judgment | A VP round in a 2025 SDET loop [26] (other role); a director in a 2026 peer loop, not re-read [28] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- Reported (2021, older source): motivation for joining Yugabyte, "tell me about yourself", and a project you are proud of; the reviewer advised reading the job description closely ([25]) [candidate reports only]. Follow-up depth: not reported.
- What they probe [inferred from JD]: why support after engineering; Central Time preference and the Monday to Friday shift; the base pay, since the range includes variable pay for some roles ([1]). The posting's sponsorship paragraph covers new H-1B visas ([1]). Built In's copy also lists "Bilingual in English and Spanish"; Yugabyte's text does not (as of 2026-12-23; [4]), so raise it only if the recruiter does.
- A strong answer: a proud project in the posting's note shape: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301).

### Behavioral or hiring manager (More important)
- What they probe [inferred from JD]: jumping in on unclaimed work; being comfortable not knowing the answer yet; asking for help when stuck and helping others; writing notes every time (as of 2026-12-23; [1]).
- Reported: the behavioral part came first in 2021 ([25]) [candidate reports only]. Follow-up depth: not reported.
- Stories: a time you escalated early with good evidence (worth more here than a lone fix); [Community] Guiding the Aden/Hive open-source project (helping others); [Efficiency] Support processing time at Volvo Cars (90% less time).

### Troubleshooting rounds (More important)
- What they probe: the posting's live cases, distributed systems behaving unexpectedly, replication lag climbing and certificates expiring in production; also find and grep, documented repros, escalations engineering can act on, and reading source code to see why a validation fails (as of 2026-12-23; [1]).
- Reported, peer only: Cockroach Labs support candidates got a scenario with missing records while the SQL tools could not connect, and in one case a take-home of 3 support questions on SQL and database issues (2020, older source; [28]) [candidate reports only]. Not re-read: a 2026 peer candidate was asked to describe a very hard issue and how they found and fixed it ([28]). Follow-up depth at Yugabyte: not reported.
- Likely chains [inferred from JD]:
  - "Clients cannot connect after the weekend": prove it is the certificate (the error text, the expiry shown on the universe Health tab; alerts start 30 days ahead); node to node or client to node; can it rotate without downtime on this version ([22]).
  - "Find every log file changed in the last hour that holds this error": then count per node; then the logs rotated, so look in the support bundle and the `.out` and `.err` files ([21]).
  - "A customer sees a read restart error": what it means; why clock skew causes it; what to change ([18]).
  - "A write timed out. Did it commit?": how the Raft leader decides; what in the logs proves it; what you tell the customer before you know (from an editor-written guide, not counted; [30]).
- Timed algorithm test: no reports either way for US support. Other roles, format only: India testing loops in 2025 (a 1-hour test with 2 data structures problems, HackerRank, up to 4 coding rounds; [26]); not re-read, in the US, a pair-programming round with a task to finish afterwards (2023) and a hard dynamic programming problem (2026) ([33]); hour-long coding rounds for an SDE 2 (2024-05-31; [24]); a frontend exercise (2022; [27]) [candidate reports only]. The 2025 US posting asked for Python, Bash or Java ([5]).

### Written exercise, maybe (Less important)
- Unconfirmed: an earlier repository note recorded a take-home of several hours in the 2021 report, but no search summary shows one ([25]); not re-read, its stage tags list a phone interview, a one-on-one interview, a presentation, an "IQ intelligence test" and a background check [candidate reports only]. The posting calls notes the job ([1]).
- Practice: the internal note after your first hour on a case, and a customer escalation (CE) to database engineering.
- Follow-up depth: not reported.

### Final (Less important)
- Not reported for support; a 2025 SDET loop in India included a VP discussion ([26]), and, not re-read, a director closed a 2026 Cockroach Labs support loop ([28]) [candidate reports only, other employer or role]. Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- Three core values on the careers page (checked 2026-12-23; [3]): Trust (humility, integrity, transparency); Relationships (long-lasting ones with customers, colleagues and community); Outcomes (technical excellence, ownership, positive impact). The posting adds people who take ownership, communicate clearly and stay curious ([1]).
- How the round runs: a light behavioral opening in 2021 ([25]) [candidate reports only]; no rubric published.
- Story map: Trust, "I don't know yet; here is how I will find out", or a mistake you owned (the story bank lists this kind as still needed; [31]); Relationships, [Community] Guiding the Aden/Hive open-source project; Outcomes, [Data Accuracy] Lost rows in the Proptimal extraction pipeline.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: YugabyteDB, an open source distributed database based on PostgreSQL 15 since v2025.1 (released 2025-07-23; [19], [20]), offered as open source, as self-managed YugabyteDB Anywhere and as the managed YugabyteDB Aeon (as of 2026-12-23; [23]); users include Shopify, Paramount+, GM, Kroger, Fiserv and NPCI ([1]).
- (More important) The team: global, filed under Sales & Marketing; support engineers run incident channels and customer calls, write CEs to database engineering, and prepare offshore teams for overnight issues; Remote, Americas, Central Time preferred (as of 2026-12-23; [1]). The only other support opening is the APJ role in India, among 21 jobs ([7]).
- (More important) Leaders and growth: co-founders Karthik Ranganathan and Kannan Muthukkaruppan are each listed as Co-Founder and Co-CEO; Mikhail Bautin is the third founder; building began in February 2016 (as of 2026-12-23; [9]). A September 2026 release calls Ranganathan CEO, so the titles conflict ([11]). That release claims over 125% more new paying customer logos in the first half of the fiscal year than a year earlier (company claim, as of 2026-09-17; [11]).
- 2026 products: v2026.1, released 2026-06-29 ([34]), with YugabyteDB AMP for many small agent databases, vector search, an MCP server and Connection Manager, a built-in pooler (announced 2026-06-26; [12]); the Meko context engine for AI agents (as of 2026-12-03; [10]).
- News: a place in Gartner's 2026 Magic Quadrant for cloud operational databases, reported as a Niche Player (as of 2026-11-16; [10], [13]).
- Funding: a $188M Series C in October 2021, about $290M in all (older source, the latest round found; as of 2026-12-16; [2], [14]); no 2026 round or layoff on its news list (as of 2026-12-23; [10]).

## Five questions to ask (More important)

1. The posting says Monday to Friday with overnight hand-offs, but the 2025 US posting asked for a global on-call rotation with weekend support. Does this seat join a rotation today, how often, and is it paid? [1], [5] [inferred from JD]
2. The range includes variable pay for some roles. Is this one, and what is the base? [1]
3. What makes a CE that database engineering acts on at once, and what does a strong handover note look like here? [1]
4. Which deployments make most of the queue (Anywhere, Aeon or open source), and how much is migrations, such as Voyager moves off Oracle or upgrades to PostgreSQL 15? [19], [23]
5. With 2026.1, AMP and Meko out this year, what new tickets is the team seeing, and how is support trained on them? [11], [12]

Backup: when does a new hire first take a Severity One case or run an incident channel? [1]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` and [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: notes, handovers to offshore teams, escalations.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: support engineers here are incident commanders. The site says the lead does not debug ([32]); here the lead also investigates.
- More important: [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`: the posting wants a calm, professional voice for a customer under stress.
- More important: [Replicas, failover and backups](../../site/subject.html?id=db-copies) `db-copies`, [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`, [Connections: refused, timed out, too many](../../site/subject.html?id=db-connect) `db-connect` and [SQL](../../site/subject.html?id=sql) `sql`: replication lag, PostgreSQL plans (YSQL reuses PostgreSQL's query layer), connection tickets.
- More important: [Distributed SQL: shards, Raft and clocks](../../site/subject.html?id=distsql) `distsql`: tablets and how they split, Raft leaders and majorities, hybrid logical clocks and read restarts, xCluster and read replicas.
- More important: [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`, [Linux quick review](../../site/subject.html?id=linux-short) `linux-short` and [TLS and certificates](../../site/subject.html?id=tls) `tls`: find, grep, large logs, expiring certificates.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [Why this job, and why them?](../../site/subject.html?id=why) `why`.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: it names Yugabyte, with NRR and GRR medians for "What do you know about our industry?".
- More important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: the range includes variable pay for some roles, so ask for the base.
- Less important: [Locks and transactions](../../site/subject.html?id=db-locks) `db-locks` (isolation levels), [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change` (Voyager, PostgreSQL 11 to 15), [Database products: Redis and MongoDB](../../site/subject.html?id=db-products) `db-products`, [How a database works, and which kind to choose](../../site/subject.html?id=db-choose) `db-choose`, [The server under the database](../../site/subject.html?id=db-server) `db-server`, [Disks, mounts and full disks](../../site/subject.html?id=disk) `disk`, [CPU, memory and load](../../site/subject.html?id=load) `load`, [Processes, users and permissions](../../site/subject.html?id=process) `process`.
- Less important: [Kubernetes: a Pod that will not run](../../site/subject.html?id=k8s-bad) `k8s-bad` (crashing pods), [Running Kubernetes yourself: RKE2, controllers and support bundles](../../site/subject.html?id=k8s-self) `k8s-self` (only its steps for reading a support bundle; the posting names neither), [Zones, Regions and disaster recovery](../../site/subject.html?id=survive) `survive` (multi-region), [Networking in short](../../site/subject.html?id=net-short) `net-short`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [Networking on a Linux server](../../site/subject.html?id=linux-net) `linux-net`, [Security groups, network ACLs and flow logs](../../site/subject.html?id=firewalls) `firewalls` (port checks between nodes), [AWS core services](../../site/subject.html?id=aws-core) `aws-core`.
- Less important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro` (asked in 2021), [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit` (support after engineering titles), [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth` (the posting has a paragraph on sponsorship).
- Less important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`, [Explain it in plain words](../../site/subject.html?id=explain) `explain`, [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`, [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`, [Your questions to them](../../site/subject.html?id=questions) `questions`, [Pay, references and the offer](../../site/subject.html?id=offer) `offer`.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle` and [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: no reports either way for US support; one light session, more if the recruiter names HackerRank.
- Can skip: none with evidence. No report shows a support round that leaves a topic out; subjects the posting does not name are left off.

Read these in Yugabyte's own documents, because the site covers them only in general:
- Before a rolling upgrade or another change to the cluster, automatic pre-checks look for leaderless and under-replicated tablets ([21]). Its three isolation levels match PostgreSQL's ([18]). Change data capture has its own page ([17]).
- A support bundle is an archive for one universe with master and tablet server logs, .out and .err files, flags and metrics, kept ten days by default ([21]).
- In the 2021 support agreement (older source, the only one found), Severity One means production is down: a 1-hour response and round-the-clock effort ([8]).

Missing from the site:
- YugabyteDB by name: leaderless and under-replicated tablets, its three isolation levels, and change data capture. The site covers distributed SQL in general.
- Support bundles and severity levels at a database vendor. The site shows how to read a bundle from a Kubernetes install, and covers severity and log reading in general.

## Gaps and how to answer them (Less important)

- No support title: support experience is a plus, not a must ([1], [2]). Lead with debugging stories and the classifier that cut support processing time 90%.
- Distributed databases: "Not yet. I know PostgreSQL plans and isolation levels, and I have read how YugabyteDB shards tables into tablets and replicates them with Raft."
- Incident command: not in your CV. Say so, then how you would run the channel: one lead, one person on customer updates, a timeline.

## Sources (Can skip)

All read 2026-12-23 unless stated. Glassdoor and Blind facts come from search summaries; those marked not re-read were taken from the Glassdoor pages earlier and are not checked again. The LeetCode post page refuses automated fetches; its date was read earlier through LeetCode's own data interface and is not re-read.

1. Yugabyte (Greenhouse), "Technical Support Engineer", https://job-boards.greenhouse.io/yugabyte/jobs/4683728006, and its API record, https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006, first published 2026-05-22, updated 2026-11-19. employer page
2. Repository file: career-data/reports/007-yugabyte-2026-12-16.md (evaluation report, 2026-12-16). other
3. Yugabyte, Careers, https://www.yugabyte.com/careers/. employer page
4. Built In, copy of the current US posting (Built In's machine-written summary adds a weekend line, and its skills list adds "Bilingual in English and Spanish"; neither is in Yugabyte's text), https://builtin.com/job/technical-support-engineer-us/9474203. employer page
5. Built In, copy of the 2025 US posting, https://builtin.com/job/technical-support-engineer/7038024, removed 2025-11-19. employer page
6. Yugabyte (Greenhouse API), "Technical Support Engineer APJ", https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4677134006, updated 2026-09-03. employer page
7. Yugabyte, Greenhouse job list, https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs. employer page
8. Yugabyte, software support services agreement, https://trust.yugabyte.com/legal/software-support-services-agreement-20210329/, 2021-03-29. employer page
9. Yugabyte, About, https://www.yugabyte.com/about/. employer page
10. Yugabyte, News, https://www.yugabyte.com/news/?pg=1. employer page
11. StorageNewsletter, Yugabyte growth release, https://www.storagenewsletter.com/2026/09/17/yugabyte-accelerates-agentic-ai-momentum-with-new-product-lines-global-expansion-and-industry-recognition/, 2026-09-17. news
12. DBTA, YugabyteDB 2026.1, https://www.dbta.com/Editorial/News-Flashes/YugabyteDB-20261-Offers-PostgreSQL-Built-for-Agent-Fleets-175492.aspx, 2026-06-26. news
13. Webull, copy of the Gartner Magic Quadrant release, https://www.webull.com/news/15934390844059648, search summary. news
14. Simplify, Yugabyte, https://simplify.jobs/c/YugaByte. other
15. YugabyteDB docs, architecture, https://docs.yugabyte.com/stable/architecture/. employer page
16. YugabyteDB docs, sharding strategies, https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/. employer page
17. YugabyteDB docs, replication, https://docs.yugabyte.com/stable/architecture/docdb-replication/. employer page
18. YugabyteDB docs, transactions, https://docs.yugabyte.com/stable/architecture/transactions/. employer page
19. YugabyteDB docs, PostgreSQL 15 features, https://docs.yugabyte.com/stable/api/ysql/pg15-features/. employer page
20. YugabyteDB docs, releases, https://docs.yugabyte.com/stable/releases/ybdb-releases/. employer page
21. YugabyteDB docs, universe issues and support bundles, https://docs.yugabyte.com/stable/yugabyte-platform/troubleshoot/universe-issues/. employer page
22. YugabyteDB docs, rotate certificates, https://docs.yugabyte.com/stable/yugabyte-platform/security/enable-encryption-in-transit/rotate-certificates/, search summary. employer page
23. YugabyteDB docs, Voyager, https://docs.yugabyte.com/stable/yugabyte-voyager/. employer page
24. LeetCode Discuss, Yugabyte SDE 2, posted 2024-05-31, https://leetcode.com/discuss/interview-experience/5234887/Yugabyte-or-SDE-2-or-Remote-or-Reject/. candidate report
25. Glassdoor, Yugabyte Support Engineer interview (2021; search summaries; the review date 2021-04-07 and the stage tags were read on the page earlier and are not re-read), https://www.glassdoor.com/Interview/Yugabyte-Support-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,25.htm. candidate report
26. Glassdoor, Yugabyte SDET interviews (2025, India; search summaries; the review dates 2025-05-30, 2025-09-21 and 2026-01-29 are not re-read), https://www.glassdoor.com/Interview/Yugabyte-Software-Development-Engineer-In-Test-SDET-Interview-Questions-EI_IE2427869.0,8_KO9,51.htm. candidate report
27. Blind, Yugabyte interview posts (a 2022 frontend exercise; search summaries), https://www.teamblind.com/company/YugaByte/posts/yugabyte-interview. candidate report
28. Glassdoor, Cockroach Labs Technical Support Engineer interviews (2020, search summaries; a 2026-08-10 review and the 2020 review dates were read on the page earlier and are not re-read), https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm. candidate report
29. Cockroach Labs, open interview process, https://www.cockroachlabs.com/careers/open-interview/. other
30. techinterview.org, Yugabyte interview guide (editor-written, not counted as a report), https://www.techinterview.org/post/3233476967/yugabyte-interview-guide/. other
31. Repository file: career-data/interview-prep/story-bank.md. other
32. Repository file: site/data/t/incident.js (the incident lead term). other
33. Glassdoor, Yugabyte interviews, all roles (33 interviews, average 26 days, page updated 2026-10-18; 2023 to 2026 engineering reports; read on the pages earlier and not re-read), https://www.glassdoor.ca/Interview/Yugabyte-Interview-Questions-E2427869.htm and page 5, https://www.glassdoor.ca/Interview/Yugabyte-Interview-Questions-E2427869_P5.htm. candidate report
34. Yugabyte docs, YugabyteDB v2026.1 release notes, https://docs.yugabyte.com/stable/releases/ybdb-releases/v2026.1/, v2026.1.0.0 dated 2026-06-29, read 2026-12-23. employer page

Searches with no result (2026-12-23): 1point3acres "Yugabyte 面经"; Glassdoor support reports after 2021.
