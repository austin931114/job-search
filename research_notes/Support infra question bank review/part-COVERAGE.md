# Coverage review of research/44 (support and infrastructure question bank), 2026-12-23

**Summary.** Checked: 30 row scores, the tags of the main items of the 15 most asked topics (about 75 interview topics, 70 quiz items, 4 families of study sheets), every count in research/44 sections 1 to 4 and 9 (about 160 numbers, recounted from `bank-all.tsv` and the 6 map files), and the count lines of 9 new topics. **Scores: 29 of 30 agree (96.7 percent).** **Counts: every published number reproduces;** 6 method or wording issues. **Tags: 12 mismatches and 2 doubts.** **8 additions proposed**, each with one primary source that I opened. Fixed: none, because this job only reads and proposes. Left open: the owner's choice on 2 product tags (also raised in part-DEVOPS), and whether to rescore 7 rows that other sessions' content answers now (section 3.4).

How I worked. Scripts in my scratch folder parsed the row tables of the 6 maps (481 rows, no duplicate ids) and joined them to `bank-all.tsv`; a second script loaded every site data file that `site/data/files.js` lists and printed the items. I picked the 30 rows at 16:13, before I looked at their "after" scores: 8 TSE, 7 SRE, 6 DevOps and platform, 4 TAM, 5 IT; 27 of them belong to the 15 most asked topics; 25 were Shallow or Missing before and Covered after; 3 are still open. I read every site item the map names for each row, and searched for other items on the same question.

## 1. Re-scored rows

| ID | Question (short) | Role group | Topic | Map before | Map after | Your score | Site items read | Why |
|---|---|---|---|---|---|---|---|---|
| TSED-44 | How does Redis AOF persistence work? | TSE | Product | M | C | C | `db#redis` (a, deep), quiz db-70 | Explains AOF, fsync policies, a truncated AOF and the multi-part AOF since 7.0. |
| TSED-03 | Pair session: fix a broken Datadog Agent integration (PostgreSQL) | TSE | Product, troubleshooting | M | C | C | `devops#ddagent`, quiz obs-15 | Agent status, the check config, keys, logs, and a PostgreSQL integration that fails, step by step. |
| TSEA-41 | Investigate and fix a customer's slow network | TSE | Troubleshooting, net tools | S | C | C | `network#curl` next 1, `network#ss` next 2, `network#handshake` next 1, `network#usernet` next 5 | Timing split with curl, one city with dig and mtr, `ss -ti` for retransmits: the follow-ups are there. |
| TSEC-07 | A VM you cannot reach over RDP | TSE | Cloud, Windows | M | C | C | `devops#azvm` | Boot diagnostics, NSG rules, serial console and reset of the RDP settings, in order. |
| TSED-32 | What is ICMP, and how does traceroute use it? | TSE | Networking, net tools | S | C | C | `network#trace` next 1 to 3, quiz net-43 | TTL, time exceeded, the stars and the UDP or ICMP probes. |
| TSEC-22 | A customer's application keeps crashing: how do you debug it? | TSE | Troubleshooting, Windows | S | C | C | `it-pc` block "Blue screens and apps that crash", quiz its-21 | The 60-second answer, Event Viewer, clean boot, then the software conflict follow-up. |
| TSED-27 | What happens when you open google.com; DNS | TSE | Networking basics | C | C | C | `network#open`, `network#dns` | The whole path with the DNS steps, and follow-ups on caching. |
| TSED-48 | Redis lab task (topic only) | TSE | Product | M | S | S | `db#redis` deep (lab plan) | A plan for a primary, a replica and Sentinels, but no written lab with results. |
| SRE-41 | Top N words: arguments, missing file, fewer words than N, sort or heap | SRE | Scripts | S | C | C | `devops#sre-files`, quiz scr-33, scr-39, lab task 2 | Every follow-up of the Meta chain is answered, with complexity. |
| SRE-14 | Interrupts, signal handlers, the signal mask | SRE | Linux internals | M | C | C | `linux#signals`, term signal-mask, quiz os-30 | Handlers, masks, the two signals no process can catch, interrupts against signals. |
| SRE-33 | A site goes down often; CPU, disk and I/O are given; what else do you collect? | SRE | Troubleshooting, monitoring | S | C | C | `devops#signals` next 2, `linux#oom`, `linux#memory` | Covered, but next 2 does not itself name the kernel log (OOM kills), connection states, or open files against limits; those sit in the Linux topics. |
| SRE-72 | Down for everyone? Stakeholders, alerting, who to bring in | SRE | Incidents | S | C | C | `incident#inc-lead` next 4 to 6 | Each step of the Bloomberg chain has its own follow-up row. |
| SRE-24 | NALSD: real-time sentiment analysis | SRE | Design | S | C | C | `devops#sre-nalsd`, `devops#sre-logpipe` | The method and the sums are there; no worked sum for model inference or a time window, which the prompt invites. |
| SRE-95 | How does the system tell a missing metric from a late one? | SRE | Monitoring | M | C | C | `devops#sre-metricsys` (q, a), `devops#mlt` next, quiz sre-14 | Dead source against quiet source, delay windows, No Data alerts. |
| SRE-89 | Put a transparent proxy between the client and the server (write it) | SRE | Scripts, LB and proxies | M | M | **S** | `network#proxy` (what map-NET scored), `devops#sre-kv` (table row "A proxy in front", tested key-value server in `ex`) | **Disagree.** map-NET scored only `network#proxy`. `devops#sre-kv` (written by map-CODE) describes the proxy: it "accepts the client, opens a connection to the server, and copies bytes both ways", with two connections and two timeouts. So the topic is on the site. Missing for Covered: proxy code with the two copy loops, the end of the stream passed on in each direction, back pressure and timeouts, and a test, as the coding rule asks. |
| DEV-77 | CrashLoopBackOff and the logs are empty | DevOps | Kubernetes | S | C | C | `devops#crash` next 3 | `--previous`, the last state, exit codes 137 and 1. |
| DEV-05 | Multi-stage Dockerfile; could the second stage serve as the first? | DevOps | Docker | S | C | C | `devops#image` next 4 | Answers the exact follow-up. |
| DEV-89 | ClusterIP, NodePort, LoadBalancer; DNS of a Service; Ingress | DevOps | Kubernetes, networking | S | C | C | `devops#svc` next 4 to 6 | Each follow-up has a row. |
| DEV-85 | How would you structure Terraform for a large system? | DevOps | Terraform | S | C | C | `devops#state` next 4 | Split state by layer and environment, modules, the lock. |
| DEV-26 | High load, and zombie processes | DevOps | Linux | S | C | C | `linux#load`, `linux#zombie` | Load against CPU, D state, zombie against orphan. |
| DEV-67 | A Kubernetes platform where users upload a runtime and it scales by itself | DevOps | Kubernetes, design | S | S | S | `devops#scale`, `devops#rbac` next | Building blocks only: no worked design, no isolation of uploaded code between tenants, no scale from zero, no build path. |
| TAM-13 | How do you derisk churn in your accounts? | TAM | TAM account work | S | C | C | `support#a-churn` | Signals, a save plan, the executive sponsor. |
| TAM-10 | Two or more critical incident bridges at once | TAM | Incidents, priorities | M | C | C | `incident#inc-lead` next 7, `support#a-book` next 1 | Who leads each bridge, how you split, what you tell each customer. |
| TAM-29 | Role play: run a service review | TAM | TAM account work | S | C | C | `support#a-review` | Outline, timing, interruptions. |
| TAM-05 | Which New Relic services for which customer pains? | TAM | Product | M | C | C | `devops#newrelic` next 1 | Maps pains to browser monitoring, APM, synthetics and alerts, infrastructure, with NRQL. Covered, just. |
| IT-37 | MFA prompts the user did not ask for | IT | Windows and M365 | M | C | C | `it-m365` block "A sign-in prompt nobody asked for, and phishing", quiz its-26 | Includes why a password reset is not enough. |
| IT-41 | Only one user has no Wi-Fi | IT | Troubleshooting | M | C | C | `network#usernet` next 1, quiz net-46 | Step by step for one user. |
| IT-35 | Lockouts even with the correct password: root cause | IT | Troubleshooting, AD | C | C | C | `sup-osbasics` 60-second answer (event 4740), `it-accounts` "Someone cannot sign in" | Old cached credentials, mapped drives, phones; event 4740 names the source. |
| IT-39 | Recover mail deleted from Deleted Items; online against offline mode | IT | M365 | M | C | C | `it-m365` block "Outlook and Exchange Online", quiz its-23, its-24 | Recover Deleted Items, then cached mode. |
| IT-32 | What would you do about a blue screen? | IT | Windows, troubleshooting | S | C | C | `it-pc` block "Blue screens and apps that crash", quiz its-19, its-20 | First step, the stop code, dump files. |

**Agreement: 29 of 30 (96.7 percent).** The one disagreement is SRE-89 (map Missing, mine Shallow); what is missing is written above. By the same reading, SRE-90 (write the load balancer over several backends) is Shallow too: the `devops#sre-kv` table and its follow-up rows give round robin, fewest connections, a hash of the key, consistent hashing and health checks, but no balancer code.

## 2. Tags of the 15 most asked topics

Method: the main items are the ones research/44 section 4 lists under "Where". I printed each one's `imp`, the `imp` of the quiz items behind each topic for the roles `support` and `devops`, and every round of the families `aws-support`, `support`, `devops` and `it-gov` in `site/data/paths.js` (read again at 16:46, after the coordinator's changes at 16:25). I took the brief's rule: 3 or more rows across at least 2 sources is More important; 1 or 2 rows is Less important unless the depth file makes the topic core.

What is right. Every main interview topic of topics 1 to 4 and 6 to 15 is More important, with the exceptions below that the rule supports (`devops#dnet` 0 rows, `devops#gha` 1 row, `network#ping` 2 rows, `network#eip` 2 rows, `devops#sre-kv`, `devops#sre-fleet` and `devops#sre-wildcard` 1 report each). The quiz items behind the topics are tagged by the rows, apart from the 4 below. The sheets put the topics in More on the round where they are asked for all 4 families, apart from the entries below. Since 16:25 the county IT panel has `method` as More and `project` as Less, with a reason (most of that subject is walkthroughs for other jobs); I accept both.

Two names in research/44 are not item ids: `linux#commands` is the "Commands by question" anchor of the Linux guide page (linked from the subject `linux-short`), not a topic; `support#p-why` is a pattern ("Why you, and why this?"), which has no tag. Neither is a mistake on the site.

### Mismatches

| # | Item | Now | Should be | Evidence |
|---|---|---|---|---|
| T1 | Quiz net-41 (the first DHCP message: source and destination addresses), `q/networking.js` | support Less | support More | DHCP rows IT-08, IT-43 (vendor), TSEA-42 (Atlassian, vendor: exactly this question), TSEC-04 (Microsoft): 4 rows, 4 sources. map-NET's own DHCP row says "More / More". |
| T2 | Quiz net-42 (`ipconfig /all` for a user with no internet) | support Less | support More | IT-08, IT-22 (Glassdoor), IT-42 (vendor): 3 rows, 2 sources. map-NET's ipconfig row says "More (in usernet)". It is also one of the 2 quiz items of the subject `it-desk`, More on the county IT sheet. |
| T3 | Quiz lc-infra-05 (product of all other numbers) and lc-infra-08 (palindrome rearrangement), `q/livecoding.js` | devops Less | devops More | Their topic in map-CODE, T14 Two pointers and string tasks, has 10 rows, 8 of them SRE (Google, Meta, Apple, Bloomberg), and map-CODE tags it More. The role `devops` covers SRE. Support More can stay: the card "Easy coding tasks: nine ideas" has 6 support rows. |
| T4 | `devops#jenkins` ("Jenkins, if you've used another tool") | Less | More, or keep Less and say why in research/44 section 6 | DEV-21 (blog), DEV-45 (Siemens, Medium: "Explain Jenkins architecture"), DEV-60 (JPMorgan Chase, Glassdoor): 3 rows, 3 sources. Its `why` line argues from postings ("about 14% of DevOps postings"), and section 6 lists no decision on it. |
| T5 | `sup-scripts` card "Automate a cloud task with Python", and quiz scr-37, scr-38 | Less (all roles) | More for devops | DEV-24 (blog: automate AWS tasks with Python), DEV-52 (Capital One Power Day: two coding questions about cloud tasks), TSEC-23 (Microsoft, vendor): 3 rows, 3 sources. map-CODE row T7 kept "none / Less" without a reason. |
| T6 | Sheet it-gov, panel round: `angry` | Less | More | IT-04, IT-05, IT-10, IT-28, IT-29 (Glassdoor, 5 employers), IT-46 (vendor): 6 of the 47 IT rows. |
| T7 | Sheet it-gov, panel round: `reply` (it holds "Several tickets at once", `support#u-queue`) | Less | More | IT-23, IT-33, IT-34, IT-46: 4 IT rows; section 6 raised `u-queue` to More, and section 7 names ranking tickets the most repeated help desk item (MeetAssist, 7 of 134). The subject `it-desk` has no block on ticket priority. |
| T8 | Sheet devops: no `vpc` and no `hybrid` on any round | missing | `vpc` More and `hybrid` Less, in the round "Kubernetes, pipelines and Terraform" | DEV-02, DEV-06, DEV-13, DEV-14, DEV-15, DEV-16 (2 blogs), DEV-57 (Optum, Glassdoor: many networking questions): 7 rows. research/44 calls it "the deepest DevOps chain in the bank". Peering: DEV-02, DEV-15. |
| T9 | Sheet devops, round "Linux, networks and a broken system": `tcp` | Less | More | SRE-43, SRE-48 (Meta), SRE-62 (Apple, Blind), SRE-70 (Bloomberg, blog), SRE-88 (Media.net): 5 rows. Also add `open` as Less: the request path is asked in SRE-10 (Google, vendor) and SRE-62, 2 rows. |
| T10 | Sheet support: no `monitoring` on any round, so `devops#ddagent`, `devops#newrelic` and `devops#splunk` are on no support sheet | missing | `monitoring` Less in the technical round, "More important if the employer makes a monitoring product", as was done for `db-products` | Datadog TSE TSED-02, TSED-03; New Relic TSED-35, TAM-06; Splunk TSED-39. A Datadog or New Relic support title matches the family `support`. |
| T11 | Sheet aws-support (its title match includes Azure support): no `azure` | missing | `azure` Less in the technical round, "if the job is Azure support" | TSEC-06, TSEC-07 (Microsoft): 2 rows, so Less. |

### Doubts

- **D1. Product topics are tagged two ways.** `devops#ddagent` and `devops#newrelic` are More, while `db#redis`, `db#mongo`, `devops#splunk`, `devops#azvm` and `linux#sc-gitlab` are Less, and all their rows come from interviews at the vendor itself. The `why` lines of all of them are conditional ("More important if you interview at ..."). By row count alone Redis (TSED-44 to TSED-48, 2 sources) and MongoDB would be More. part-DEVOPS raised the same doubt for ddagent and newrelic; I agree it is the owner's choice, but the rule should be one rule for all product topics.
- **D2. `web#code-cs` would qualify for More** if the 3 programming theory rows count (TSEA-23 and TSEA-24 from one Salesforce Glassdoor page, TSEC-44 from Google). I would keep Less, because 2 of the 3 rows come from one page of one employer, and say so in its `why`.

### Can skip

No item from this session is tagged Can skip: I checked the new topics, scenarios, quiz items, terms and guide blocks, and the Can skip tags added to site data today belong to other sessions. Not from this session: quiz its-14 (app protection for work email on a personal phone, support Can skip) has weak counter-evidence: IT-44 (vendor) asks how to enroll a device in Intune and how configuration policies and Conditional Access work together. One row makes Less, not Can skip, by the rule.

## 3. Counts

### 3.1 What reproduces exactly

Recounted from `bank-all.tsv` (481 rows) and the row tables of the 6 maps (481 rows scored, no duplicates):
- Section 1 and 3: 229/190/62 before and 449/19/13 after; the role group table (TSE 105/44/28 to 164/6/7, SRE 36/63/17 to 109/3/4, DevOps 49/43/1 to 87/6/0, TAM 20/18/10 to 45/2/1, IT 19/22/6 to 44/2/1); the family table; the source type table; "3 of 36" LeetCode rows Covered before; 7 of 54 "Other" rows open.
- Section 2: rows per role group (177, 116, 93, 48, 47); the source type by role group table, every cell; read mode 163 page, 135 browser, 183 snippet; 113 vendor rows (23 percent); every employer count of 8 or more; 18 of the 25 Google rows in the SRE file are vendor rows; 14 Microsoft TAM rows dated "2024-26?"; 6 estimated IT dates; 40 of 48 TAM rows with no round; 29 of 93 DevOps rows from the 2 blogs that name no employer.
- Section 4: all 15 topics (and ranks 16 to 24 in `02-counts.md`) with their rows, role groups, before and after scores and open rows. Section 1's 22, 32, 35, 25 and 16 rows. Section 8's per-group counts (30, 26, 20, 14 and 10 TSE; 33, 26, 23 and 9 DevOps; 22, 19, 19, 17, 14, 13 and 12 SRE; 12, 8, 18, 8 and 6 IT; 16, 9, 7 and 8 TAM).
- Section 9: 32 open rows, 19 Shallow and 13 Missing, in 8 groups of 3, 3, 8, 6, 2, 3, 2 and 5; every id and status matches the maps.
- Topic count lines: `devops#sre-code` "57 reported coding tasks ... from 15 named employers" (57 coding rows in map-CODE, 15 named employers); `devops#sre-files` 15 tasks; `devops#ddagent` 3 Datadog interviews (TSED-02, TSED-03, TAM-11); `devops#newrelic` now says 2 take-homes and 1 services question, which matches TAM-06, TSED-35 and TAM-05; `devops#splunk` 2 reports from 2024 (TSED-39, TAM-07); `devops#azvm` 2 questions from April 2024.

### 3.2 Method and wording issues

| # | Where | Issue | My count and method |
|---|---|---|---|
| C1 | Section 2, "By year" | 2024: 136, 2025: 220, 2026: 125 reproduce only with this rule: a range written "A to B" counts as B; anything else counts as its first year. So the 21 TAM Glassdoor rows dated "2024-26" (14 Microsoft, 7 MongoDB) count as 2024, while 12 rows dated "2024 to 2025" or "2025 to 2026" count as the later year. | First year of the Date column: 138 / 229 / 114. With the 21 "2024-26" rows as 2026: 115 / 220 / 146. Suggest a footnote that names the rule and the 21 rows. |
| C2 | Section 2, "29 marked Not named" | Right for that exact string (28 DevOps blog rows, 1 SRE blog row). One more DevOps blog row is marked "Not named (two interviews)" (DEV-13), so the "29 of its 93 rows from 2 blogs" in the same section is a different set of 29 (28 + DEV-13). 5 more DevOps rows say "Prep site". | Employer column, exact strings. |
| C3 | Section 1 against sections 4 and 9 | Both say 11 open product rows, but they are different sets: section 4 topic 5 includes TSEA-34 (GitLab bug fix) and leaves out SRE-97 (Solarflare); section 9's 2 product groups do the opposite. | Topic 5 by tag `product`; section 9 by its groups. |
| C4 | Sections 4 (topic 3) and 8 (rank 2) | `linux#commands` is written like a topic id, but it is the "Commands by question" anchor of the Linux guide page. | Searched every interview guide for a topic with that id: none. |
| C5 | `02-counts.md` | The topic table does not say which tags make each topic. To reproduce it I needed: topic 3 = linux-cmd, linux-perf, linux-disk, linux-logs; topic 11 = win-ad, win-os, m365, hw-pc, it-remote, itil-ticket, it-security; topic 12 = net-dns, net-tcp, net-osi, net-url (net-http is in none of the 15); topic 15 = net-tools, net-lb. | Tried tag sets until all 24 topics matched. Suggest adding the sets to `02-counts.md`. |
| C6 | `devops#sre-patterns` why: "the 29 reported puzzles" | map-CODE has 30 rows tagged code-algo. Probably one is not counted as a puzzle; the claim "more than half" holds either way (16 rows in T14 and T15). | map-CODE rows by tag. |

### 3.3 Section 9 against the site as it is now

Content that other sessions added the same day answers some "still open" rows, and two "why still open" texts are now out of date:
- TSEA-29 (Apex triggers): `se#sfdc` explains before and after triggers, 200 records per run and governor limits. **Covered.**
- TSEA-28 (LWC lifecycle hooks): `se#sfdc` next 7 and 8 explain how a component gets and saves data, not the hooks. **Shallow** (addition A8 below would close it).
- TSEA-27 (HTTP callout from Apex): Apex is explained, callouts are not. **Shallow.**
- TAM-32 (Power Platform, topic only): the guide section `psk-power` ("SharePoint and the Power Platform", roles analyst, support and pm) explains flows, triggers, connectors, delegation and the licences (standard against premium, the Process licence). Section 9's "not licensing or customer use cases" is out of date. **Covered** (with `it-m365` for environments and data policies).
- DEV-70 (3 timed simulation tasks): `coding#aitasks` has simulations with tests (robots on a grid by commands, a task scheduler), and `coding#ratelimit` a rate limiter; both are in the subject `code-puzzle`, More on the DevOps coding round. **Covered.** Section 9's "what would close it" for this group is partly done.
- SRE-34 (Robot Room Cleaner variant): `coding#backtrack`, `coding#bfs` and the robots in `coding#aitasks` come close, but nothing explores an unknown grid with only move and turn and walks back. Stays **Shallow.**
- TAM-44 (Elastic partners): `se#partner` exists but is general. Stays **Shallow.**

### 3.4 Totals if the coordinator accepts my rescoring

SRE-89 and SRE-90 to Shallow; TSEA-29, TAM-32 and DEV-70 to Covered; TSEA-27 and TSEA-28 to Shallow:
- Overall: **452 Covered, 21 Shallow, 8 Missing.**
- By role group: TSE 165/8/4, SRE 109/5/2, DevOps 88/5/0, TAM 46/1/1, IT 44/2/1.
- Topics: 5 Product 27/6/3; 6 Scripts 32/3/0; 9 Algorithms 30/2/0; 11 Windows 29/0/0 (all Covered); 15 Network tools 24/2/0.

## 4. Gaps worth filling

Ranked by how many rows each one answers. All are `next` rows on existing items, so no new subject is needed. The tag stays the item's tag. Each source was opened on 2026-12-23 and supports every fact in its text.

**A1. `devops#sre-kv` (From a key-value server to a load balancer), `site/data/interview/devops-topics-5.js`, field `next`. Rows: SRE-89, SRE-90 (Missing in the map, Shallow by my reading). Tag: keep Less (one report).**
- q: Now write the proxy that sits between the client and the server and passes everything through. Then let it pick one of several servers.
- a: I'd use asyncio streams from the standard library, so each connection is two small tasks and not two threads. `asyncio.start_server()` calls my handler for every new client with a `(reader, writer)` pair. The handler opens its own connection to the real server with `asyncio.open_connection()`, which returns a second pair. Then two copy loops run at the same time, one for each direction. Each loop reads with `await reader.read(65536)`. An empty bytes object means the other side has finished sending, so the loop passes that on with `writer.write_eof()`, if `writer.can_write_eof()` says the connection supports it, and stops. After each `write()`, the loop awaits `writer.drain()`, which waits while the write buffer is above its high mark, so a fast sender can't fill the proxy's memory when the other side reads slowly. When both loops are done, I call `close()` on both writers and await `wait_closed()`. For the second step, the handler picks the server before it connects, with one of the methods in the row "Several servers behind it": in turn, the fewest connections, or a hash of the key. [[py-asyncio]]
- Source: https://docs.python.org/3/library/asyncio-stream.html (Python docs, "Streams"; the page showed version 3.15). It gives what `open_connection` returns, what the `start_server` callback receives, the empty bytes object at EOF, `write_eof` and `can_write_eof`, `drain` and the high and low watermarks, `close` and `wait_closed`.
- Note: text alone moves the rows to Shallow at best. For Covered by the coding rule, add a proxy task with tests to `labs/support/coding_tasks.py`.

**A2. `db#backup` (Backups, and going back to a moment in time), `site/data/interview/db-topics-2.js`, field `next`. Rows: TSEC-14, TSEC-15. Tag: keep More.**
- q: What is a synthetic full backup, and how is it different from an active full?
- a: Both end as the same full copy of the data. An active full reads all the data again from the source, so it loads the production systems and uses a lot of network bandwidth. A synthetic full reads nothing from the source: the backup software builds it on the backup storage, from the last full backup and the chain of incremental backups after it. Like any full backup, it starts a new chain, and later incrementals build on it. In Veeam Backup & Replication, if both kinds are scheduled for the same day, the synthetic full is not created. [[veeam_synth]]
- Source: https://helpcenter.veeam.com/docs/vbr/userguide/synthetic_full_backup.html?ver=13 (Veeam Backup & Replication 13 User Guide, "Synthetic Full Backup", page updated 2025-07-09).
- Note: TSEC-15 also asks for differential backups. The topic's deep line names them for SQL Server and Oracle but does not say what one is, so TSEC-15 stays Shallow until one sentence with its own source is added. TSEC-14 becomes Covered.

**A3. `network#subnet` (Subnets, public and private), `site/data/interview/network-topics-1.js`, field `next`. Row: DEV-16 (part of the 7-row AWS chain in T8). Tag: keep More.**
- q: Is a new EC2 instance public by default?
- a: It depends on the subnet. In the default VPC, each default subnet is public, because the main route table sends internet traffic (0.0.0.0/0) to the internet gateway, and an instance launched there gets a public and a private IPv4 address. An instance launched into a nondefault subnet of the default VPC gets no public IPv4 address. Each subnet has a setting for this, and you can change it. If you remove the route to the internet gateway, a default subnet becomes private, and no instance in it can reach the internet. [[vpc-default-subnet]]
- Source: https://docs.aws.amazon.com/vpc/latest/userguide/default-subnet.html (Amazon VPC User Guide, "Default subnets").

**A4. `network#peer` (VPC peering), `site/data/interview/network-topics-2.js`, field `next`. Row: DEV-15. Tag: keep More.**
- q: Two instances sit in two VPCs. Why peering or a transit gateway, and not an internet gateway or a NAT gateway?
- a: Because peering lets them talk over their private IP addresses. Each owner adds a route to the other VPC's range, and the security groups must allow the traffic; in the same Region, a rule can name the other VPC's security group. A peering connection doesn't lend gateways: an instance in VPC B can't use VPC A's internet gateway or NAT device. Peering is one to one and not transitive, so each pair of VPCs needs its own connection, and AWS says a transit gateway attachment can take the place of peering in some cases. [[peer-vpc-peering-basics]]
- Source: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html (Amazon VPC Peering Guide, "How VPC peering connections work"; the key already exists in `network-sources.js`).

**A5. `network#eip` (Elastic IP addresses), `site/data/interview/network-topics-1.js`, field `next`. Row: DEV-13 (its Route 53 follow-up; the static site half is in `web#s3-web`). Tag: keep Less.**
- q: Can Route 53 point a domain name at that one EC2 server? With which record?
- a: Yes. In the domain's hosted zone, create an A record (an IPv4 address) whose value is the server's Elastic IP, or its public IPv4 address if it has none. AWS recommends the Elastic IP, because it ensures that the address never changes. The console suggests a TTL of 300 seconds, and changes generally reach all Route 53 servers within 60 seconds. If you later release the Elastic IP, delete the record too: a record that points to an address you no longer hold is a dangling record, and someone else can take it over. [[r53-routing-to-ec2-instance]]
- Source: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-ec2-instance.html (Route 53 Developer Guide, "Routing traffic to an Amazon EC2 instance").

**A6. `web#code-cs` (Computer science in five minutes), `site/data/interview/web-topics-4.js`, field `next`. Row: TSEA-23 (group of 3 programming rows with TSEA-24 and TSEC-44). Tag: keep Less (see D2).**
- q: Explain inheritance and polymorphism.
- a: Inheritance: a subclass shares the behavior of its parent class and can add or change its own. In Oracle's Java tutorial, MountainBike and RoadBike are subclasses of Bicycle. Each one overrides printDescription(): it calls the parent's version with super.printDescription(), then prints its own line. Polymorphism: a variable declared as Bicycle can hold a MountainBike, and then the MountainBike version runs. The Java virtual machine picks the method by the object that the variable refers to, not by the type of the variable. The tutorial calls this virtual method invocation. [[java_poly]]
- Source: https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html (The Java Tutorials, "Polymorphism"; the tutorials say they were written for JDK 8, and these rules have not changed since).

**A7. `web#code-cs`, `site/data/interview/web-topics-4.js`, field `next`. Row: TSEA-24. Tag: keep Less.**
- q: Overloading against overriding?
- a: Overriding: a subclass has an instance method with the same signature as one it inherits, meaning the same name and the same number and types of parameters, and the same return type. For objects of the subclass, its version runs. Put @Override on it: if no superclass has that method, the compiler reports an error, which catches a typo in the name. Overloading: another method with the same name and a different signature. If a subclass overloads an inherited method, the new method neither overrides nor hides the old one; it is simply a new method. A static method with the same signature as a static method of the parent hides it instead, so which one runs depends on whether you call it from the parent class or from the subclass. [[java_override]]
- Source: https://docs.oracle.com/javase/tutorial/java/IandI/override.html (The Java Tutorials, "Overriding and Hiding Methods"). The page defines a signature and says that a subclass can overload inherited methods; "same name, different signature" follows from those two sentences.

**A8. `se#sfdc` (Salesforce platform basics for consultants and forward deployed engineers), `site/data/interview/se-topics-2.js`, field `next`. Row: TSEA-28. Tag: keep Less.**
- q: What do connectedCallback and disconnectedCallback do in a Lightning web component?
- a: connectedCallback() fires when the component is inserted into the DOM, and disconnectedCallback() when it is removed or hidden; both flow from parent to child. Use connectedCallback() for setup, such as fetching data, setting up a cache, listening for events or subscribing to a message channel. It can fire more than once, for example when a list is reordered, so guard code that must run only once. Child elements don't exist yet at that point. disconnectedCallback() undoes that setup: purge caches, remove listeners, unsubscribe. Both hooks are synchronous, so don't mark them async; call a separate async method from them instead. [[qb6_lwc_dom]]
- Source: https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-dom.html (LWC Developer Guide, "connectedCallback() and disconnectedCallback()"; WebFetch got HTTP 403, so I read it in the built-in browser; the page showed a release preview banner). The list of all hooks (constructor, connectedCallback and disconnectedCallback, renderedCallback, errorCallback) is on https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks.html, if one more sentence with its own key is wanted.

Not proposed (the cap is 8): an Apex HTTP callout row for TSEA-27, "What is Java?" for TSEC-44, a definition of a differential backup for TSEC-15, a multi-tenant platform design for DEV-67, and a grid exploration task for SRE-34.

## For the coordinator

1. **`site/data/paths.js`** (I may not edit it):
   - it-gov, round `panel`: move `angry` and `reply` from `less` to `more`, for example `['angry', 'Upset users: 6 of the 47 IT questions in the 2026 bank.']` and `['reply', 'Which ticket comes first: read "Several tickets at once". 4 of the 47 IT questions ask it.']` (T6, T7).
   - devops, round `tools`: add `['vpc', 'Subnets, gateways and public addresses: 7 DevOps questions in the 2026 bank form its deepest chain.']` to `more`, and `['hybrid', 'VPC peering: 2 DevOps questions in the 2026 bank.']` to `less` (T8).
   - devops, round `live`: move `tcp` from `less` to `more`, for example `['tcp', 'TCP comes up in 5 SRE questions in the 2026 bank, from Meta, Apple, Bloomberg and Media.net.']`, and add `['open', 'Google and Apple SRE reports follow a request from the URL down to sockets.']` to `less` (T9).
   - support, round `tech`: add `['monitoring', 'More important if the employer makes a monitoring product, such as Datadog, New Relic or Splunk: their rounds ask about their own agent.']` to `less` (T10).
   - aws-support, round `tech`: add `['azure', 'If the job is Azure support: how to create a VM, and how to get in when Remote Desktop fails.']` to `less` (T11).
2. **Quiz tags:** net-41 and net-42 support `less` to `more` (`q/networking.js`); lc-infra-05 and lc-infra-08 devops `less` to `more` (`q/livecoding.js`); if T5 is accepted, scr-37 and scr-38 devops `less` to `more` (`q/scripts.js`).
3. **Topic and card tags to decide:** `devops#jenkins` (T4); the `sup-scripts` card "Automate a cloud task with Python" (T5); one rule for the product topics (D1, also in part-DEVOPS).
4. **New source keys for the additions:** in the source block at the top of `devops-topics-5.js`, `"py-asyncio": { t: "asyncio: Streams", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/asyncio-stream.html" }`; in `network-sources.js`, `"vpc-default-subnet": { t: "VPC: Default subnets", u: "https://docs.aws.amazon.com/vpc/latest/userguide/default-subnet.html" }` and `"r53-routing-to-ec2-instance": { t: "Route 53: Routing traffic to an Amazon EC2 instance", u: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-ec2-instance.html" }`; in `db-sources.js`, `veeam_synth: { t: "Veeam Backup & Replication 13 User Guide: Synthetic full backup", u: "https://helpcenter.veeam.com/docs/vbr/userguide/synthetic_full_backup.html?ver=13" }` (no existing group fits; pick one); in `web-sources.js`, `java_poly: { t: "The Java Tutorials: Polymorphism", u: "https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html" }` and `java_override: { t: "The Java Tutorials: Overriding and hiding methods", u: "https://docs.oracle.com/javase/tutorial/java/IandI/override.html" }`; in `se-sources.js`, `qb6_lwc_dom: { g: HOW, t: "LWC Developer Guide: connectedCallback() and disconnectedCallback()", u: "https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-dom.html" }`. The `peer-vpc-peering-basics` key already exists.
5. **research/44** (I may not edit it): a footnote on the year rule (C1); say which 29 rows "Not named" means (C2); write `linux#commands` as "the Linux guide's Commands by question" (C4); in section 9, mark TSEA-29, TAM-32 and DEV-70 as answered by `se#sfdc`, `psk-power` and `coding#aitasks`, update the Power Platform "why still open", and, if the rescoring in 3.4 is accepted, the totals there and in sections 1, 3, 4 and 9. Add the topic tag sets to `02-counts.md` (C5).
6. research/44 says the AWS-only network topics belong to another session. A3 to A5 touch `network#subnet`, `network#peer` and `network#eip`; check with that session before adding them.
7. `node check-data.js`: run after this file was written; result in my reply. I changed no site file.
