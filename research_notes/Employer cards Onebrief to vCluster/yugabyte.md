# Yugabyte, Technical Support Engineer (tracker #7): interview research notes

Scope: Greenhouse job 4683728006, req SUPT25, "Remote, US", Central Time preferred, Monday to Friday shift, USD 90,000 to 120,000 "inclusive of variable/incentive for some roles". Applied 2026-12-16 (tracker row 7). Researched 2026-12-23. The shared web search budget ran out partway through this research, so Indeed, Reddit and a few news checks could not be searched (see Coverage). Direct page fetches still worked.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Process in one line: Yugabyte publishes only three steps (Application, Interview, Decision), says it replies to applications in 7 to 14 business days and decides in under 14 business days, and no candidate has published a 2025 or 2026 report for its support role; the best reading of one 2021 support report plus the closest peer (Cockroach Labs) is a recruiter screen, a behavioral or hiring manager talk, one or two technical troubleshooting rounds with a possible short written or take-home exercise, and a final with a senior leader, about 4 to 5 rounds. Intel is sparse.

### Cited Findings
- Yugabyte's careers page lists "Steps to Join Us": Application ("The average response time is 7-14 business days"), Interview ("we'll explore your expertise and skills and get to know more about you"), Decision ("Decisions generally take less than 14 business days") (as of 2026-12-23). [Yugabyte careers](https://www.yugabyte.com/careers/)
- The posting is still live: the Greenhouse API record exists with title "Technical Support Engineer", location "Remote, US", first_published 2026-05-22, updated_at 2026-11-19, requisition "SUPT25", department "Sales & Marketing" (as of 2026-12-23). [Greenhouse API, job 4683728006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006)
- The only report found for a Yugabyte support role is one Glassdoor "Support Engineer" review from 2021: it opened with behavioral questions about motivation for joining Yugabyte ("tell me about yourself", a project you are proud of), then moved to technical questions, and the reviewer advised reading the job description closely (as of 2021; older source; read from a search snippet because Glassdoor returned HTTP 403) [candidate reports only]. [Glassdoor, Yugabyte Support Engineer interviews](https://www.glassdoor.co.uk/Interview/Yugabyte-Support-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,25.htm)
- An earlier repo note recorded the same 2021 report as "behavioral then technical; take-home of several hours" (note dated 2026-12-22). The snippet seen today did not show the take-home part, so a take-home for this role is unconfirmed either way [candidate reports only]. [repo note](../database-troubleshooting-2026-12-22/interview-reports.csv)
- Other roles, not support: a Bengaluru SDET candidate who applied through a university in November 2025 reported 5 rounds, 4 of coding and 1 discussion with a VP (as of 2025-11) [candidate reports only; search snippet]. [Glassdoor, Yugabyte SDET interviews](https://www.glassdoor.com/Interview/Yugabyte-Software-Development-Engineer-In-Test-SDET-Interview-Questions-EI_IE2427869.0,8_KO9,51.htm)
- Other roles, not support: another 2025 Bengaluru report describes an online data structures and algorithms test of 2 questions in 1 hour, then an interview on testing and the software development life cycle; a separate 2025 report mentions LeetCode-hard level questions on HackerRank (as of 2025; search snippets; report 007 also cites the HackerRank review) [candidate reports only]. [Glassdoor, Yugabyte interviews](https://www.glassdoor.com/Interview/YugaByte-Interview-Questions-E2427869.htm), [Glassdoor review cited in report 007](https://www.glassdoor.com/Interview/Yugabyte-Interview-E2427869-RVW102185093.htm)
- Other roles, not support: Software Engineer reports describe several LeetCode-style coding rounds (graph problems), an HR round and some system design, and one said most questions were on the database's internals; Senior Software Engineer reports mention C++ multithreading and algorithms (dates not visible in the snippets) [candidate reports only]. [Glassdoor, Yugabyte Software Engineer](https://www.glassdoor.com/Interview/Yugabyte-Software-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,26.htm), [Glassdoor, Yugabyte Senior Software Engineer](https://www.glassdoor.com/Interview/Yugabyte-Senior-Software-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,33.htm)
- Blind has one post with Yugabyte interview content, dated 2022-08-30: a single frontend coding exercise in JavaScript (older source, engineering role). Posts from 2021, 2022 and 2024-07-16 ask about the process but show no answers (as of 2026-12-23) [candidate reports only]. [Blind, Yugabyte interview posts](https://www.teamblind.com/company/YugaByte/posts/yugabyte-interview)
- A third-party prep site (not a candidate report, not verified) says the engineering loop has 5 to 6 stages over about 2 to 4 weeks (as of 2026; search snippet). [techprep.app, Yugabyte interview process](https://www.techprep.app/blog/yugabyte-interview-process)
- Closest peer archetype, Cockroach Labs' official process page: a 30-minute recruiter call; in some processes a take-home that "typically takes 1-2 hours"; an initial phone interview of 30 minutes to 1 hour, using CoderPad for technical roles; virtual team interviews of 4 to 5 exercise-based interviews; then a hiring committee decides (page footer 2026, as of 2026-12-23). [Cockroach Labs, open interview](https://www.cockroachlabs.com/careers/open-interview/)
- Cockroach Labs Technical Support Engineer reports from October and November 2020 describe a 20-minute recruiter phone screen, questions about past employment, a "tell me about a time" behavioral prompt, a troubleshooting scenario about missing records while SQL tools could not connect, and in one report a take-home of 3 support questions about SQL and CockroachDB issues (older source, 2020; search snippets) [candidate reports only]. [Glassdoor, Cockroach Labs TSE interviews](https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm)

### Inferences
- Likely order for this role: recruiter screen (motivation, hours, pay), then a hiring manager or behavioral conversation, then one or two technical rounds on troubleshooting (logs, Linux, SQL, replication, certificates), possibly a written exercise on notes or a customer reply, then a final with a support leader or executive. This rests on the 2021 support report, the JD's stress on notes, and the Cockroach Labs peer, not on any 2025 or 2026 Yugabyte support report.
- Time to offer: the careers page implies 1.5 to 3 weeks to first contact plus interviews plus under 3 weeks to decide, so roughly 4 to 8 weeks from application. This is arithmetic on the employer's own numbers, not a candidate report.
- The coding-heavy loops (HackerRank, LeetCode-hard, 4 coding rounds) are for SDET and engineering roles in India. They do not show a coding test for US support, and nothing shows its absence either: no reports either way. Ask the recruiter.

### Gaps
- No 2025 or 2026 report for any Yugabyte support, solutions engineer or customer-facing role was found.
- Whether a take-home or written exercise exists for this role, its length, and the number of rounds are unknown.
- Glassdoor's aggregate interview stats could not be read (HTTP 403). A search summary claimed difficulty 2 of 5 and 100% positive experience; a third-party guide gave a different rating. Neither is used.

## 2. What each round tests

### Takeaway
The JD, two other Yugabyte support postings and the peer archetype all point to the same test areas: methodical troubleshooting out loud (logs, queries, replication, certificates), Linux file and log navigation (find and grep), basic SQL and PostgreSQL, written notes and escalations, calm customer and incident handling, reading source code, and a learning mindset; no source shows a coding test for this support role, and none rules one out (no reports either way).

### Cited Findings
- The live JD names the work: "Triage and own technical support tickets from enterprise customers"; "Investigate incidents methodically" by "reading logs, running queries, tracing replication issues" and "surface the root cause, not just the fix"; "Write clear internal notes and handover documentation" ("this is not optional; notes are the job"); "Attempt repros of customer issues and document the steps"; "Escalate to engineering when warranted, with enough evidence that they can act immediately"; contribute to the knowledge base (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- The JD names the live cases: "distributed systems behaving unexpectedly, replication lag climbing, certificates expiring in production" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- The JD's requirements: jump in on unclaimed work; "embrace not knowing the answer yet"; reach out for help and help others; "a technical background in any discipline"; "used the tools find and grep to navigate a filesystem"; write down "what you found, what you tried, and what you plan to do next, every time". Nice to have: "any relational database, even if it's just writing queries" and support team experience (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- The JD's team section: support engineers "are incident commanders", "run incident channels, hold calls with customer teams and stakeholders, write CEs (customer escalations) that go directly to our database engineering team", "Dig into source code themselves when they need to understand why a validation is failing", and know "some issues need overnight support, so we prepare the offshore teams appropriately" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- An earlier US posting for the same title (removed 2025-11-19) asked for a "Strong technical foundation in at least one of the following: databases, distributed systems" plus programming or scripting (Python, Bash, Java), listed PostgreSQL only as nice to have, said prior support experience is "not a strict requirement", required Central Time business hours, and paid "$90,000 to $120,000 USD annually" (as of 2025-11-19). [Built In copy, Technical Support Engineer US](https://builtin.com/job/technical-support-engineer/7038024)
- An India posting for the same title (removed 2026-03-03) asked for "3-5 years of industry experience in a technical role" and a strong foundation in at least two of databases and distributed systems, with cloud platforms (AWS, GCP, Azure) and Linux or Unix administration also listed (as of 2026-03-03). [Built In copy, Technical Support Engineer India](https://builtin.com/job/technical-support-engineer/7764290)
- Yugabyte's support agreement (archived version dated 2021-03-29, effective 2021-06-04; older source, kept because it is the only published severity model found) defines Severity One as production down with no workaround (1 hour response, "continuous efforts on a 24x7 basis", customer selects "Alert On-Call Engineer" in the portal), Severity Two at 4 business hours, Severity Three at 8 business hours, Severity Four at next business day, and business hours as Monday to Friday 9:00am to 5:00pm in the customer's location. Cases come through the support portal or email from preregistered addresses (as of 2026-12-23). [Yugabyte software support services agreement, 2021](https://trust.yugabyte.com/legal/software-support-services-agreement-20210329/)
- The YugabyteDB Anywhere troubleshooting docs list the issues a support engineer sees: universe creation failures, host CPU, memory and disk checks, YB-Master and YB-TServer node status, follower lag during upgrades, crashing Kubernetes pods, and pre-checks for under-replicated tablets, leaderless tablets, nodes not safe to take down, port connectivity and data disk space (as of 2026-12-23). [YugabyteDB docs, universe issues](https://docs.yugabyte.com/stable/yugabyte-platform/troubleshoot/universe-issues/)
- At the peer, Cockroach Labs, the 2020 support reports included a troubleshooting scenario (missing records, SQL tools unable to connect) and a short take-home of support questions on SQL and database issues (older source, 2020) [candidate reports only]. [Glassdoor, Cockroach Labs TSE interviews](https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm)

### Inferences
- Round by round, as far as the evidence allows:
  - Recruiter screen: why Yugabyte and why support after engineering, Central Time hours, remote work, pay and the variable part, work authorization (the form asks two questions). The 2021 report's opening questions (tell me about yourself, a project you are proud of, why Yugabyte) fit here [candidate reports only].
  - Hiring manager or behavioral: ownership, asking for help, helping others, notes, staying calm when a customer's "weekend just got complicated" [inferred from JD].
  - Technical troubleshooting: Linux find and grep and large logs, a slow or failing query, replication lag, an expired certificate, node or tablet health, how you would reproduce and escalate [inferred from JD].
  - Written exercise, if any: an internal note, a handover or a customer reply. The JD's "notes are the job" makes this the most likely format for a work sample [inferred from JD].
  - Final: a support leader or executive; the SDET loop had a VP round, which is weak evidence for a support loop [candidate reports only, other role].
- Likely questions, all [inferred from JD]:
  - "Replication lag is climbing on one node. What do you check first, and what do you tell the customer?"
  - "A certificate expired in production and clients cannot connect. Walk me through it."
  - "How would you find every log file changed in the last hour that contains a given error?" (find and grep)
  - "Write the internal note you would leave after your first hour on this case."
  - "When do you escalate to engineering, and what goes into the escalation so they can act at once?"
  - "Tell me about a time you did not know the answer. What did you do?"
  - "Have you run an incident call? How would you run one?"
- The candidate's angle: tell the lost-rows story (40 rows to all 301) in the JD's own note shape (what I found, what I tried, what I plan next), and lean on PostgreSQL and SQL Server work, Kubernetes logging and metrics, and the Volvo Cars support classifier (report 007, section F).

### Gaps
- No source describes the exact content of Yugabyte's support technical round, whether there is a live lab on a running cluster, or whether a written exercise is graded.
- No source says whether interviewers expect YugabyteDB product knowledge before hire; the JD says the product is learned "by necessity" on the job.

## 3. Product knowledge the rounds expect (a short YugabyteDB primer)

### Takeaway
Know the shape of the product, not its internals in depth: a PostgreSQL 15 compatible query layer (YSQL, plus the Cassandra-style YCQL) on a storage layer (DocDB) that splits tables into tablets, replicates each tablet with Raft (one leader, followers), uses hybrid logical clocks for transactions, and adds xCluster and read replicas for other regions; it ships as open source with yugabyted, as YugabyteDB Anywhere, and as the managed YugabyteDB Aeon, and in 2026 it added AI and agent features (AMP, vector search, an MCP server, Meko).

### Cited Findings
- Two layers: "operations in YugabyteDB are split logically into 2 layers, the query layer and the storage layer." The query layer (YQL) offers two APIs, YSQL and YCQL; the storage layer, DocDB, is "a document store that has been built on top of RocksDB" (as of 2026-12-23). [YugabyteDB docs, architecture](https://docs.yugabyte.com/stable/architecture/)
- Tablets: YugabyteDB "splits table data into smaller pieces called tablets", and "The mapping of a row to a tablet is deterministic and this process is known as sharding." YB-Master "acts as a catalog manager and cluster orchestrator"; tablets "are maintained and managed on each node by the TServer" (as of 2026-12-23). [YugabyteDB docs, architecture](https://docs.yugabyte.com/stable/architecture/)
- Sharding: hash sharding hashes the shard columns into a 2-byte space (0x0000 to 0xFFFF, so at most 64K tablets); range sharding keeps rows in primary key order and usually starts as one tablet that splits as data grows. YCQL tables are hash sharded only. In YSQL, `PRIMARY KEY (customer_id HASH)` picks hash and `PRIMARY KEY (order_id ASC, product_id)` picks range (as of 2026-12-23). [YugabyteDB docs, sharding strategies](https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/)
- Tablet splitting and balancing: "Once a tablet reaches a threshold size, it automatically splits into two", and cluster balancing "moves tablet data and leaders to evenly distribute data and query load" (as of 2026-12-23). [YugabyteDB docs, DocDB sharding](https://docs.yugabyte.com/stable/architecture/docdb-sharding/)
- Raft: "each tablet is synchronously replicated as per the replication factor"; Raft elects "a leader node that is responsible for managing the replicated log"; each tablet has a leader "responsible for consistent reads and writes" and "a few followers"; synchronous writes go to "a majority of the nodes before the write is considered complete" (as of 2026-12-23). [YugabyteDB docs, replication](https://docs.yugabyte.com/stable/architecture/docdb-replication/), [YugabyteDB docs, architecture](https://docs.yugabyte.com/stable/architecture/)
- Other replication: xCluster is asynchronous replication between two distant universes, "unidirectional or bi-directional"; read replicas are "effectively in-universe asynchronous replicas" that cut read latency far from the primary; CDC streams changes through a PostgreSQL protocol (logical replication) or a gRPC protocol (as of 2026-12-23). [YugabyteDB docs, replication](https://docs.yugabyte.com/stable/architecture/docdb-replication/)
- Transactions: "YugabyteDB uses Hybrid Logical clocks to generate a monotonically increasing timestamp"; three isolation levels, Snapshot, Serializable and Read Committed, matching PostgreSQL's REPEATABLE READ, SERIALIZABLE and READ COMMITTED; a transaction status tablet holds each transaction's state; clock skew can cause a "read restart" error (as of 2026-12-23). [YugabyteDB docs, transactions](https://docs.yugabyte.com/stable/architecture/transactions/)
- PostgreSQL version: "YugabyteDB is based on PostgreSQL 15" starting with v2025.1 (stable) and v2.25 (preview); YSQL was "Initially based on PostgreSQL 11.2"; upgrading a PostgreSQL 11 based universe to a PG15 based version "requires additional steps" (the YSQL major upgrade) (as of 2026-12-23). [YugabyteDB docs, PG15 features](https://docs.yugabyte.com/stable/api/ysql/pg15-features/)
- Release series: v2026.1 (STS) released 2026-06-29; v2025.2 (LTS) released 2025-12-11; v2025.1 (STS) released 2025-07-23; v2024.2 (LTS) released 2024-12-09 with maintenance ending 2026-12-09 (as of 2026-12-23). [YugabyteDB docs, releases](https://docs.yugabyte.com/stable/releases/ybdb-releases/)
- YugabyteDB 2026.1, as reported on 2026-06-26: YugabyteDB AMP ("Agentic Multitenant PostgreSQL", many small isolated agent databases on shared infrastructure), native vector search (GA), YugabyteDB MCP 2.0 ("A native MCP server with OIDC-based authentication", write tools off until an operator enables them), database branching, agents named Architect, Voyager and Perf Advisor, and Connection Manager (GA), a built-in server-side pooler that replaces an external tool such as PgBouncer. [DBTA, YugabyteDB 2026.1](https://www.dbta.com/Editorial/News-Flashes/YugabyteDB-20261-Offers-PostgreSQL-Built-for-Agent-Fleets-175492.aspx)
- The v2026.1.2.0 release notes add cluster-wide views such as `gv$pg_stat_activity` (tech preview, off by default) and make write pipelining GA (as of 2026-12-23). [YugabyteDB docs, v2026.1 release notes](https://docs.yugabyte.com/stable/releases/ybdb-releases/v2026.1/)
- YugabyteDB Aeon is "Fully managed YugabyteDB-as-a-Service" on AWS, Azure and GCP, with Serverless Postgres ("Free up to 2 vCPU") and Distributed Postgres ("billed per vCPU") (as of 2026-12-23). [YugabyteDB docs, Aeon](https://docs.yugabyte.com/stable/yugabyte-cloud/)
- yugabyted launches and manages universes "locally on your laptop, or on VMs for production deployments"; commands include start (with `--secure` for encryption in transit and `--join` to add a node), stop, status, configure, cert (`generate_server_certs`) and collect_logs, which zips all logs (as of 2026-12-23). [YugabyteDB docs, yugabyted](https://docs.yugabyte.com/stable/reference/configuration/yugabyted/)
- Support bundles (YugabyteDB Anywhere): "an archive generated at a universe level" holding YugabyteDB Anywhere application logs, YB-Master and YB-TServer logs from each node (PostgreSQL logs sit under the YB-TServer logs directory), `.out` and `.err` files, G-flag settings, consensus and tablet metadata, core files and Prometheus metrics; created under Actions, Support Bundles; bundles expire after ten days by default (as of 2026-12-23). [YugabyteDB docs, universe issues](https://docs.yugabyte.com/stable/yugabyte-platform/troubleshoot/universe-issues/)
- TLS certificates: YugabyteDB Anywhere alerts 30 days before certificates expire, shows time to expiry on the universe Health tab, and can rotate them; whether rotation restarts the universe depends on version (as of 2026-12-23; read from a search snippet of the docs page, not opened). [YugabyteDB docs, rotate certificates](https://docs.yugabyte.com/stable/yugabyte-platform/security/enable-encryption-in-transit/rotate-certificates/)
- YugabyteDB Voyager manages "end-to-end database migration, including cluster preparation, schema migration" into Aeon, YugabyteDB Anywhere or open source YugabyteDB, from PostgreSQL, Oracle and MySQL sources, with offline, live, live with fall-forward, live with fall-back, and bulk load modes (as of 2026-12-23). [YugabyteDB docs, Voyager](https://docs.yugabyte.com/stable/yugabyte-voyager/)
- Meko is "an agent-native context engine designed for multi-agent AI systems" (as of 2026-09-17). [StorageNewsletter, 2026-09-17](https://www.storagenewsletter.com/2026/09/17/yugabyte-accelerates-agentic-ai-momentum-with-new-product-lines-global-expansion-and-industry-recognition/)

### Inferences
- For a support interview, the high-value pieces are the ones that map to ticket symptoms in the JD and docs: Raft leaders and followers (leaderless or under-replicated tablets, follower lag), sharding (hot tablets, splitting), clock skew (read restart errors), xCluster lag, TLS expiry, and where the logs live (support bundle, yugabyted collect_logs).
- YSQL reuses PostgreSQL's query layer, so ordinary PostgreSQL skills (EXPLAIN ANALYZE, pg_stat_activity, isolation levels, connection pooling) transfer and are a fair bridge from the candidate's PostgreSQL work.
- The PG11 to PG15 upgrade and Voyager migrations off Oracle are likely common ticket themes in 2026, given the release table and the JD's line about enterprises leaving Oracle. This is an inference, not a reported ticket mix.

### Gaps
- No source gives the US support team's ticket mix by product (Anywhere, Aeon, open source) or by type.
- The default sharding method for YSQL tables was not stated on the pages read.

## 4. Values and the behavioral round

### Takeaway
Yugabyte's careers page names three core values, Trust, Relationships and Outcomes (checked 2026-12-23), and the JD adds the support team's own traits (ownership, clear communication, curiosity, asking for help); the only support report shows a light behavioral opening (motivation, background, a proud project), so prepare short stories that show humility and honesty, helping others, and owning a problem to its root cause.

### Cited Findings
- Core values on the careers page, exact wording: Trust: "We build trust through humility, integrity, and transparency." Relationships: "We value long-lasting relationships with our customers, colleagues, and community." Outcomes: "We're committed to technical excellence, ownership, and making a positive impact." (as of 2026-12-23). [Yugabyte careers](https://www.yugabyte.com/careers/)
- A Yugabyte blog post is titled "Trust, Relationships, Outcomes. They're the 'Why' in 'Why Work for Yugabyte'" (post date not checked). [Yugabyte blog, why work at Yugabyte](https://www.yugabyte.com/blog/why-work-at-yugabyte/)
- The JD's culture line: "People who take ownership, communicate clearly, and stay curious"; it calls staff "Yugabeings" who "span 12+ countries and multiple time zones" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- The JD's behavioral cues: "You jump in"; "You embrace not knowing the answer yet"; "You aren't afraid to reach out for help when you're stuck ... And when others are stuck, you are happy to help them"; "Note taking is how you gain context" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- Benefits named on the careers page: health insurance, company stock options, retirement plans, home office reimbursement, professional development reimbursement, bi-annual wellness days, unlimited PTO, childcare benefits and performance bonuses (as of 2026-12-23). [Yugabyte careers](https://www.yugabyte.com/careers/)
- The 2021 support report's behavioral part: motivation for joining Yugabyte, "tell me about yourself", a project you are proud of (older source, 2021) [candidate reports only]. [Glassdoor, Yugabyte Support Engineer interviews](https://www.glassdoor.co.uk/Interview/Yugabyte-Support-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,25.htm)

### Inferences
- Map one story to each value: Trust (humility and transparency: saying "I don't know yet, here is how I will find out", or owning a mistake), Relationships (helping a colleague or a community contributor who was stuck; the Aden/Hive pull request reviews fit), Outcomes (ownership to the root cause; the lost-rows fix with its measured result).
- "Asking for help" is an explicit hiring signal in this JD, so a story where the candidate escalated early with good evidence is worth more here than a lone-hero story.

### Gaps
- No source describes a structured behavioral round (for example a values interview with a fixed rubric) for Yugabyte support.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
Yugabyte sells YugabyteDB, an open source, PostgreSQL compatible distributed database, as self-managed software (YugabyteDB Anywhere) and as a managed service (Aeon); it is a private, venture-backed company run by two co-founders, with no new funding or layoffs found for 2025 or 2026, a self-reported record first half in 2026 ("over 125% increase in new paying customer logos"), and a 2026 push into AI agents (AMP, Meko, MCP); the support team is global, files under Sales & Marketing, and hands overnight work to offshore teams.

### Cited Findings
- What it is: "the company behind YugabyteDB, the AI-ready, multi-modal, distributed PostgreSQL database for cloud-native apps", "Trusted by industry leaders including Shopify, Paramount+, GM, Kroger, Fiserv, and NPCI", "deployed in over 100 countries" and powering "more than 5 million clusters worldwide"; mission "to become the default transactional database for enterprises building cloud-native applications" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- The about page names customers Fiserv, Temenos, Narvar, Admiral, Tokopedia and Mindgate; founders started building YugabyteDB in February 2016 (Kannan Muthukkaruppan, Karthik Ranganathan, Mikhail Bautin); investors shown include Lightspeed, Sapphire Ventures, Dell Technologies Capital, 8VC, Alkeon, Meritech Capital, Wells Fargo and Wipro Ventures (as of 2026-12-23). [Yugabyte about](https://www.yugabyte.com/about/)
- Leadership: the about page lists Karthik Ranganathan and Kannan Muthukkaruppan each as "Co-Founder & Co-CEO" (as of 2026-12-23). [Yugabyte about](https://www.yugabyte.com/about/) The September 2026 release quotes Ranganathan as "co-founder and CEO" (as of 2026-09-17), so the sources disagree on the exact title. [StorageNewsletter, 2026-09-17](https://www.storagenewsletter.com/2026/09/17/yugabyte-accelerates-agentic-ai-momentum-with-new-product-lines-global-expansion-and-industry-recognition/)
- Bill Cook was named CEO in May 2020 (older source, 2020); he is not listed on the about page today (as of 2026-12-23). [Business Wire, 2020-05-19](https://www.businesswire.com/news/home/20200519005604/en/Former-Pivotal-Software-President-Bill-Cook-Joins-Yugabyte-as-CEO-to-Lead-Next-Stage-of-Growth)
- Offices on the careers page: Sunnyvale, Singapore, Bangalore, Pune and Tokyo (as of 2026-12-23). [Yugabyte careers](https://www.yugabyte.com/careers/)
- Funding: the last widely reported round is a $188M Series C in October 2021, about $290M raised in total (as of 2026-12-16, from report 007, not re-checked today). [Simplify, Yugabyte](https://simplify.jobs/c/YugaByte), [CB Insights, Yugabyte](https://www.cbinsights.com/investor/yugabyte) Yugabyte's own 2026 news list shows no funding round, layoff, acquisition or leadership appointment (as of 2026-12-23). [Yugabyte news](https://www.yugabyte.com/news/?pg=1)
- 2025: YugabyteDB 2.25 brought PostgreSQL 15 compatibility (press release 2025-01-30; search result only); v2025.1 shipped 2025-07-23 and v2025.2 LTS on 2025-12-11. [Business Wire, 2025-01-30](https://www.businesswire.com/news/home/20250130293922/en/YugabyteDB-Levels-Up-its-PostgreSQL-Compatibility-with-PG15-Features-and-Seamless-Upgrades), [YugabyteDB docs, releases](https://docs.yugabyte.com/stable/releases/ybdb-releases/)
- 2026-04-16: YugabyteDB named "Overall Open Source Data Solution of the Year" by Data Breakthrough Awards (search result only). [Business Wire, 2026-04-16](https://www.businesswire.com/news/home/20260416059213/en/YugabyteDB-Named-Overall-Open-Source-Data-Solution-of-the-Year-by-Data-Breakthrough-Awards)
- 2026-04-22: Yugabyte signed a Strategic Collaboration Agreement with AWS "to Deliver Enterprise PostgreSQL Modernization" (headline from search results; terms not read). [Business Wire, 2026-04-22](https://www.businesswire.com/news/home/20260422268506/en/Yugabyte-Signs-Strategic-Collaboration-Agreement-with-AWS-to-Deliver-Enterprise-PostgreSQL-Modernization)
- 2026-05: Meko launched in May 2026, per a search snippet of a later release that says agent-created databases grew tenfold since then (search snippet; page returned HTTP 403). [HPCwire BigDATAwire](https://www.hpcwire.com/bigdatawire/this-just-in/yugabyte-reports-customer-growth-as-yugabytedb-expands-for-ai-agents/)
- 2026-06-26 and 2026-06-29: YugabyteDB 2026.1 with AMP, vector search, MCP 2.0 and Connection Manager (see section 3). [DBTA, YugabyteDB 2026.1](https://www.dbta.com/Editorial/News-Flashes/YugabyteDB-20261-Offers-PostgreSQL-Built-for-Agent-Fleets-175492.aspx)
- 2026-07-23: a Yugabyte study on "the Hidden Cost of Legacy Database Architectures"; 2026-09-03: a global partner program (as of 2026-12-23; dates read from Business Wire link codes on the news page). [Yugabyte news](https://www.yugabyte.com/news/?pg=1)
- 2026-09-14 release (reprinted 2026-09-17): "over 125% increase in new paying customer logos" in the first half of the fiscal year versus the same period last year, the "strongest first half in its company history", "900+ companies downloaded open source YugabyteDB" in that half, two new product lines (YugabyteDB AMP and Meko), new sales leaders for EMEA and India, and Forbes' America's Best Startup Employers 2026 for a second year. This is the company's own claim; no independent check was found. [StorageNewsletter, 2026-09-17](https://www.storagenewsletter.com/2026/09/17/yugabyte-accelerates-agentic-ai-momentum-with-new-product-lines-global-expansion-and-industry-recognition/)
- 2026-11-16: "Yugabyte Named in the 2026 Gartner Magic Quadrant for Cloud Operational Database Management Systems"; a search summary says as a Niche Player (search snippet for the placement). [Yugabyte news](https://www.yugabyte.com/news/?pg=1), [Webull news copy](https://www.webull.com/news/15934390844059648)
- 2026-12-03: "Yugabyte Reduces Enterprise Agentic AI Token Use up to 90% with the Meko Context Engine" (as of 2026-12-23). [Yugabyte news](https://www.yugabyte.com/news/?pg=1)
- Hiring now: 21 open jobs on Greenhouse, including two Technical Support Engineer roles (this US one and "Technical Support Engineer APJ" in India), a remote US Solutions Engineer, several enterprise account executives and sales VPs, and staff engineers in Sunnyvale and India (as of 2026-12-23). [Greenhouse API, Yugabyte jobs](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs)
- The team: Greenhouse files this role under "Sales & Marketing" (as of 2026-12-23). [Greenhouse API, job 4683728006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006) The JD describes "a global team across time zones", incident command, CEs to database engineering, and hand-offs to offshore teams for overnight issues (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)

### Inferences
- Support sitting under Sales & Marketing suggests it reports into the go-to-market side, so renewals and customer satisfaction may weigh as much as resolution time. This is an inference from the department field only.
- With India and Singapore offices and an APJ support role, the US seat likely covers the Americas day and hands off to APJ for the night, which matches the JD's offshore line.
- The 2026 AI product push (AMP, Meko, MCP, vector search) means newer, less documented features in the queue; curiosity and note-taking matter more there.

### Gaps
- When and why the CEO title changed from Bill Cook to the two co-founders, and whether "co-CEO" or "CEO" is current, could not be confirmed (search budget ran out).
- Headcount, revenue and ARR are not published in the sources read.
- The size of the US support team and who leads it are not public in the sources read.

## 6. Five questions to ask

### Takeaway
Ask about coverage (on-call, weekends, overnight hand-offs), the base versus variable split, what makes a customer escalation actionable, the ticket mix across Anywhere, Aeon and open source, and how support is preparing for the 2026 AI features.

### Cited Findings
- 1. Coverage: "The JD says some issues need overnight support and that you prepare the offshore teams, and the 2025 US posting for this title asked for a global on-call rotation with after-hours and weekend support. How does on-call and weekend coverage work for this US seat today, how often, and is it paid?" [inferred from JD] Basis: [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006), [Built In copy, 2025 US posting](https://builtin.com/job/technical-support-engineer/7038024) (as of 2026-12-23)
- 2. Pay: "The range is USD 90,000 to 120,000, inclusive of variable or incentive for some roles. Is this one of those roles? What is the base, and what is the variable tied to?" [inferred from JD] Basis: [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006) (as of 2026-12-23)
- 3. Escalations and notes: "What separates a CE that database engineering acts on right away from one that comes back with questions? Could you describe what a strong handover note looks like on this team?" [inferred from JD] Basis: [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006) (as of 2026-12-23)
- 4. Ticket mix: "Which deployments produce most of the queue now: YugabyteDB Anywhere, Aeon, or open source with yugabyted? And how much of it is migrations, such as Voyager moves off Oracle or upgrades from PostgreSQL 11 based versions to PostgreSQL 15?" Basis: [Voyager docs](https://docs.yugabyte.com/stable/yugabyte-voyager/), [PG15 docs](https://docs.yugabyte.com/stable/api/ysql/pg15-features/), the JD's line about enterprises leaving Oracle (as of 2026-12-23)
- 5. New products: "With YugabyteDB 2026.1, AMP and Meko launched this year, what new kinds of tickets is the team seeing, and how is support trained on them?" Basis: [DBTA, 2026-06-26](https://www.dbta.com/Editorial/News-Flashes/YugabyteDB-20261-Offers-PostgreSQL-Built-for-Agent-Fleets-175492.aspx), [StorageNewsletter, 2026-09-17](https://www.storagenewsletter.com/2026/09/17/yugabyte-accelerates-agentic-ai-momentum-with-new-product-lines-global-expansion-and-industry-recognition/)
- Backups: (a) "How does a new hire ramp, and when do they first take a Severity 1 case or run an incident channel?" [inferred from JD]; (b) "The role sits under Sales & Marketing. Who does support report to, and which numbers matter most?" Basis: [Greenhouse API](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006); (c) "This requisition has been open since May 2026. Is it one seat or several?" Basis: first_published 2026-05-22 in the same API record (as of 2026-12-23).

### Inferences
- Questions 1 and 2 fit the recruiter screen; 3 and 4 fit the hiring manager or a peer engineer; 5 fits a senior leader in the final round.

### Gaps
- None beyond the open facts the questions are meant to settle.

## 7. Site subject ids for this job, and missing topics

### Takeaway
Study first: support rounds, written notes and handovers, the fault-finding method, leading an incident, replicas and lag, slow queries, logs, and TLS; the site has no distributed SQL internals at all (Raft, sharding, hybrid clocks, xCluster), which this job's tickets are built on.

### Cited Findings
- The study site has no page that mentions YugabyteDB or "distributed SQL" (0 matches in `site/data/`), and "Raft" appears only as Kafka's KRaft in the streaming terms (checked 2026-12-23). [site/data/t/streaming.js](../../site/data/t/streaming.js)
- The site covers replication lag (subject `db-copies`, term "Replication lag"), pg_stat_activity and EXPLAIN ANALYZE (database topics), expired certificates (`tls`, support guide), find and grep (Linux and scripts terms), and the incident lead role ("Some companies say incident commander") (checked 2026-12-23). [site/data/subjects.js](../../site/data/subjects.js), [site/data/t/incident.js](../../site/data/t/incident.js), [site/data/t/linux.js](../../site/data/t/linux.js)
- The site's support paths note that "GitLab and Cockroach Labs use written exercises, such as replies to customers" (checked 2026-12-23). [site/data/paths.js](../../site/data/paths.js)

### Inferences
- More important:
  - `rounds-support` (Support interviews, round by round): the likely loop shape.
  - `writing` (Written answers and ticket exercises) and `reply` (First reply, updates and handover): "notes are the job" and handovers to offshore teams.
  - `method` (How to search for a fault, out loud): "Investigate incidents methodically".
  - `incident` (Lead an incident): support engineers "are incident commanders".
  - `db-copies` (Replicas, failover and backups): "replication lag climbing".
  - `db-slow` (Slow queries, plans and indexes): "running queries"; YSQL is PostgreSQL based.
  - `linux-logs` (Logs and scheduled jobs) and `linux-short` (Linux in short): "reading logs", find and grep.
  - `tls` (TLS and certificates): "certificates expiring in production".
  - `db-connect` (Connections: refused, timed out, too many): common database tickets; Connection Manager is new in 2026.1.
  - `stories` (Stories: mistakes, conflict, bad news) and `why` (Why this job, and why them?): the 2021 report's behavioral opening.
  - `sql` (SQL): "running queries" is a duty, relational queries are the JD's nice to have, and the Cockroach Labs peer's support take-home was SQL questions [candidate reports only, peer].
  - `code-read` (Read and repair code you did not write): support engineers "Dig into source code themselves when they need to understand why a validation is failing" (JD, added in the 2026-12-23 recheck).
- Less important:
  - `db-locks` (Locks and transactions): isolation levels and retries.
  - `db-choose` (How a database works, and which kind to choose): basics of the engine.
  - `db-change` (Moves, upgrades and table changes): Voyager migrations and the PG11 to PG15 upgrade.
  - `db-server` (The server under the database) and `disk` (Disks, mounts and full disks): disk space pre-checks and I/O.
  - `k8s-bad` (Kubernetes: the four bad states): crashing pods on Kubernetes universes.
  - `survive` (Zones, Regions and disaster recovery): multi-region designs that use xCluster and read replicas.
  - `postmortem` (After the incident), `angry` (Angry customers, and saying no), `explain` (Explain it in plain words), `roleplay` (The interviewer plays the customer).
  - `scripts` (Log files and small scripts), `load` (CPU, memory and load), `process` (Processes, users and permissions).
  - `recruiter`, `limit` (When the questions go deeper than you know), `questions`, `offer`.
  - `code-puzzle` (Algorithm puzzles and small functions): no reports either way for US support; the 2025 US posting asked for programming or scripting in Python, Bash or Java, and Yugabyte's engineering loops use HackerRank, so one light session, more if the recruiter names a test (moved from Can skip in the 2026-12-23 recheck).
  - `net-short`, `tcp`, `linux-net` and `firewalls`: the docs' pre-checks include port connectivity between nodes, universes run on cloud VMs, and networking came up in 11 of 15 support accounts in research note 29 (added in the recheck).
  - `aws-core` (AWS core services): lowest priority; the India posting lists cloud platforms (AWS, GCP, Azure), and Aeon and YugabyteDB Anywhere run on all three (added in the recheck).
- Can skip (basis given for each): the design subjects (the JD does not name design work; no reports either way); AWS service subjects beyond `aws-core` such as `lambda`, `apigw` and `dynamo` (not in the JD; no reports either way); the data and BI subjects (not in the JD; no reports either way); the business, program and data center groups (not in the JD; no reports either way).
- Not on the site yet:
  - Distributed SQL basics: Raft per tablet, leaders and followers, majority writes and replication factor, leader election, under-replicated and leaderless tablets.
  - Sharding and tablet splitting: hash versus range, hot tablets, balancing.
  - Time in a distributed database: hybrid logical clocks, clock skew, read restart errors.
  - Cross-region replication: xCluster, read replicas, CDC.
  - Vendor support mechanics: severity levels and response targets, support bundles and log collection, writing an escalation to engineering (the site covers incident severity and written replies, but not a vendor's SLA table or diagnostics bundle).

### Gaps
- Whether the study site's database pages explain PostgreSQL isolation levels in a way that maps to YugabyteDB's three levels was not checked line by line.

## 8. Risks for this candidate

### Takeaway
The posting has no clearance, citizenship or on-site wording; the real risks are probable on-call and weekend work (an earlier US posting for this title required it), the variable share of the posted pay, a Central Time preference, no prior support title, distributed database depth, and a possible coding test (no reports either way for support; Yugabyte's engineering loops use HackerRank).

### Cited Findings
- No citizenship, clearance or public trust wording; the sponsorship paragraph covers only new H-1B visas and welcomes "other types of valid work authorization" (as of 2026-12-23); settle work authorization at the first call. [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- Location and hours: "Remote, US" in the header, "Remote, Americas (Preference for Central Time)" and "Shift: Monday-Friday" in the body (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- On-call signals: the current JD mentions a customer whose "weekend just got complicated" and overnight hand-offs; the 2025 US posting for the same title said "Participate in a global on-call rotation, providing after-hours and weekend support when assigned" (as of 2025-11-19). [Built In copy, 2025 US posting](https://builtin.com/job/technical-support-engineer/7038024) The India posting required weekend coverage with two fixed weekdays off (as of 2026-03-03). [Built In copy, India posting](https://builtin.com/job/technical-support-engineer/7764290) The 2021 support agreement promises 24x7 effort on Severity One with an "Alert On-Call Engineer" option (older source, 2021). [Yugabyte support agreement, 2021](https://trust.yugabyte.com/legal/software-support-services-agreement-20210329/)
- Pay: "USD 90,000-USD 120,000, inclusive of variable/incentive for some roles", "a general guideline only" (as of 2026-12-23). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006)
- Coding tests: Yugabyte SDET and engineering candidates in India report HackerRank tests, LeetCode-hard questions and up to 4 coding rounds (2025) [candidate reports only, other roles]. [Glassdoor, Yugabyte interviews](https://www.glassdoor.com/Interview/YugaByte-Interview-Questions-E2427869.htm)
- Seniority: the US JD states no years and accepts "a technical background in any discipline"; the India posting asked for 3 to 5 years (as of 2026-12-23 and 2026-03-03). [JD, Greenhouse](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006), [Built In copy, India posting](https://builtin.com/job/technical-support-engineer/7764290)
- Posting age: first published 2026-05-22 and still live on 2026-12-23. [Greenhouse API, job 4683728006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006)

### Inferences
- Biggest risk: an on-call and weekend rotation that the current JD does not state outright but the 2025 version of the same US posting did. Ask in the first call.
- Central Time from Virginia means a 9 to 6 Eastern day, which is workable.
- A seven-month-old requisition may be an evergreen seat that hires more than one person, or a hard-to-fill one; neither is proven.
- The candidate has no support title, but the JD makes support experience a "may also have", so the gap is smaller here than at SingleStore or OpenX (report 007).
- A timed algorithm test: no reports either way for US support. The engineering loops use HackerRank and the 2025 US posting asked for Python, Bash or Java, so one light practice session on easy problems is worth it, and more if the recruiter names HackerRank.

### Gaps
- Whether on-call is paid, how often it comes round, and whether the US seat takes weekends today are unknown.
- Whether this role carries variable pay, and the base, are unknown.

## 9. Reported questions and follow-up depth

### Takeaway
Only one Yugabyte support report exists (2021), and its snippet shows the opening questions (tell me about yourself, a project you are proud of, why Yugabyte) but not the technical ones or how deep they went [candidate reports only]. The closest peer, Cockroach Labs support (2020), shows the kind of scenario to expect: records are missing and the SQL tools cannot connect, which is the "something is taken away" pattern, plus a short take-home of support questions on SQL and database issues [candidate reports only, peer]. Engineering loops at Yugabyte are coding-heavy, but they say nothing about the support round either way. 1point3acres and Reddit could not be searched for this rule.

### Cited Findings
- Yugabyte Support Engineer, 2021: behavioral questions about motivation for joining Yugabyte, "tell me about yourself" and a project you are proud of, then technical questions whose content the snippet does not show; the reviewer advised reading the job description closely (older source, 2021; search snippet) [candidate reports only]. [Glassdoor, Yugabyte Support Engineer interviews](https://www.glassdoor.co.uk/Interview/Yugabyte-Support-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,25.htm)
- Cockroach Labs Technical Support Engineer, October and November 2020: questions about past employment; a "tell me about a time" prompt; a troubleshooting scenario about missing records while SQL tools could not connect; in one report, a take-home of 3 support questions about SQL and database issues (older source, 2020; search snippets) [candidate reports only, peer]. [Glassdoor, Cockroach Labs TSE interviews](https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm)
- Yugabyte engineering roles, for contrast (not support): graph problems in coding rounds; one report said most questions were on the database's internals; C++ multithreading for senior engineers (dates not visible); an online test of 2 data structures and algorithms questions in 1 hour, then an interview on testing and the software development life cycle (2025, SDET); LeetCode-hard level questions on HackerRank (2025) (format and topic areas only) [candidate reports only]. [Glassdoor, Yugabyte Software Engineer](https://www.glassdoor.com/Interview/Yugabyte-Software-Engineer-Interview-Questions-EI_IE2427869.0,8_KO9,26.htm); [Glassdoor, Yugabyte interviews](https://www.glassdoor.com/Interview/YugaByte-Interview-Questions-E2427869.htm)
- Employer-side pages: Yugabyte's careers page gives only the three steps in section 1; Cockroach Labs' page describes "exercise-based" team interviews, CoderPad for technical phone screens and a take-home that "typically takes 1-2 hours" in some processes (as of 2026-12-23). [Yugabyte careers](https://www.yugabyte.com/careers/); [Cockroach Labs, open interview](https://www.cockroachlabs.com/careers/open-interview/)
- How follow-ups run in support interviews elsewhere (archetype): "Deeper each time" until the candidate reaches the end (3 of 15 accounts, plus three AWS sources); "Something is taken away", where the interviewer rules out the check you named (one Microsoft account, 2022) (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)

### Inferences
- Example follow-up chains [inferred from JD]:
  - "Replication lag is climbing on one node", then "Which tablets, and where are their leaders?", then "The node's disk and CPU look fine. What next?" (network between nodes, clock skew, a large compaction), then "The customer will not let you restart it. What do you do?", then "Write the escalation for database engineering."
  - "Clients cannot connect after the weekend", then "How do you prove it is the certificate?" (the error text, the expiry date, the Health tab), then "Which certificate, node to node or client to node?", then "Can you rotate it without downtime on this version?".
  - "Find every log file changed in the last hour that contains this error", then "Now count them per node", then "The logs rotated and the line is gone. Where else do you look?" (the support bundle, the `.out` and `.err` files).
  - "A customer sees a read restart error", then "What does it mean?", then "Why would clock skew cause it?", then "What do you tell the customer to change?".
- Recheck of topics marked not tested or skippable (2026-12-23): `code-puzzle` moved from Can skip to Less important; `sql` and `code-read` were added to More important; `net-short`, `tcp`, `linux-net`, `firewalls` and `aws-core` were added to Less important (section 7). Statements that no coding test exists now read "no reports either way" (sections 1, 2 and 8).

### Gaps
- The technical questions in the 2021 Yugabyte support report, and their depth.
- 1point3acres ("Yugabyte 面经", "Yugabyte 面试", "YugabyteDB 面经") and Reddit: not searched, because the shared search budget was used up.

## Coverage

- Candidate reports counted: 8 in total.
  - Glassdoor, Yugabyte: 1 Support Engineer report (2021); 2 SDET or intern reports from Bengaluru (July 2025 and November 2025; the snippets may describe 1 or 2 more 2025 reports that could not be told apart, not counted); 2 Software Engineer or Senior Software Engineer reports (years not visible). All read from search snippets; every Glassdoor page returned HTTP 403.
  - Blind, Yugabyte: 1 (2022, frontend).
  - Glassdoor, Cockroach Labs Technical Support Engineer (peer archetype): 2 (2020).
  - Reddit, Indeed, LeetCode Discuss: 0. One search found no Reddit thread; Indeed and LeetCode could not be searched after the shared search budget ran out.
  - 1point3acres: 0 (not searched; the shared search budget was used up before the rule to search it arrived).
  - From 2025 or 2026: 2, both Yugabyte SDET or intern reports from India, not support. Zero support reports from 2025 or 2026 at Yugabyte or the peer.
- Employer pages used: the live JD and its Greenhouse API record, the Greenhouse job list, the careers, about and news pages, a values blog post, the 2021 support agreement, two Built In copies of earlier Yugabyte support postings, and 11 YugabyteDB docs pages; plus the Cockroach Labs open interview page.
- News used: StorageNewsletter (2026-09-17), DBTA (2026-06-26), Business Wire headlines (2020, 2025, 2026; some from search results only), HPCwire (search snippet only, page blocked).
- Where intel is sparse: the support loop itself (rounds, take-home, who interviews, time to offer); the US support team's size, leader and ticket mix; on-call terms; the CEO title change.
- Disagreements and corrections:
  - The earlier repo note (research_notes/database-troubleshooting-2026-12-22/interview-reports.csv) lists a take-home "of several hours" in the 2021 Yugabyte report. Today's snippet of that report did not show it; treat the take-home as unconfirmed.
  - Report 007 said a September 2026 claim of "125% growth in new paying customers versus 2025" was not checked at the source. It is now traced to Yugabyte's own 2026-09-14 release, and the exact wording is "over 125% increase in new paying customer logos" in the first half of the fiscal year versus the same period last year. It is a company claim with no independent check.
  - Leadership: the about page says both founders are "Co-Founder & Co-CEO"; the September 2026 release calls Ranganathan "co-founder and CEO". Use "co-founder and co-CEO" with the about page as the source, and flag the conflict.
  - Report 007 says the JD "does not state" weekend on-call. The earlier 2025 US posting for this title did state a global on-call rotation with weekend support, so on-call is more likely than report 007 implied.
  - The study site has nothing on Yugabyte, so there is no site claim to contradict. One nuance: the site's incident term says the incident lead does not debug; Yugabyte's JD has support engineers both run incident channels and investigate, so the card should not present the "lead does not debug" rule as Yugabyte's practice.
- Missing site topics: distributed SQL basics (Raft per tablet, leaders, quorum, leaderless and under-replicated tablets); sharding and tablet splitting; hybrid logical clocks, clock skew and read restart errors; xCluster, read replicas and CDC; vendor support mechanics (severity and response targets, support bundles, escalations to engineering).
- Recheck (2026-12-23): every topic once marked Can skip was rechecked under the rule that a missing report is not evidence (section 7 and section 9). The repository links in sections 1 and 7 were corrected to paths relative to this folder.
