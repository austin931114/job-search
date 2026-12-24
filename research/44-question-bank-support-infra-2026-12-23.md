# 44. Support and infrastructure question bank: the site now answers 449 of 481 reported questions at the depth asked, up from 229, 2026-12-23

## 1. The short version

481 interview questions reported from 2024 to 2026 were each matched to the study site and scored. They cover 5 role groups: technical support engineers at software vendors other than Amazon, technical account managers (TAM), DevOps and platform engineers, site reliability engineers (SRE), and IT analysts and technicians. **Before today's fill the site had 229 Covered, 190 Shallow and 62 Missing. After it, the counts are 449 Covered, 19 Shallow and 13 Missing** ([counts][counts]). The review later the same day moved them to 460 Covered, 15 Shallow and 6 Missing ([Review 2026-12-23](#11-review-2026-12-23)). The most asked topic is **troubleshooting a broken system out loud, in 65 rows**, and all of them are now Covered. Of the 32 rows still open, the 2 largest groups are questions about a single employer's own product (11 rows: Salesforce Apex, Workday, Epic, Oracle CX sales and others) and harder or live coding (6 rows: writing a proxy and a load balancer, LeetCode medium to hard puzzles, timed tests). Amazon is covered in [research/43][r43] and is not repeated here.

**To study, you don't need this note. Open [the start page](../site/index.html)** and choose the job and the round. The ranked lists are in [Study these first](#8-study-these-first).

How the scores work ([brief][brief]):
- **Covered**: the site answers the question at the depth asked, meaning the opening question plus the follow-ups the reports show. A coding question is Covered if the site has practice of that kind and level. A product question, such as Redis AOF or the Datadog Agent, is Covered only if the site explains that product feature.
- **Shallow**: the topic is on the site, but not the follow-ups, not at the depth asked, or only for AWS when the question is about Azure, GCP or a vendor's own product.
- **Missing**: nothing on the site answers it.

Site items are written `guide#topic`. For example, `support#r-method` is the topic `r-method` in `site/interview.html?guide=support`. Ids such as `it-pc`, `sup-scripts` or `sup-web-path` are sections of the study guides, which you reach from the start page.

**What this changes from [research/35][r35].** That check worked from the top down, asking what a support curriculum should hold. Its 10 first topics centered on AWS: Leadership Principle stories, TCP, DNS, load balancer 5xx errors, deployment strategies, CloudFormation and Terraform, ECS and EKS, IAM, and Linux under pressure. This check worked from the bottom up, counting what interviews outside Amazon really asked, and it changes the picture in 3 ways:
1. **The order is different.** Troubleshooting out loud leads (65 rows). Next come Kubernetes and Linux (38 each), the resume walk-through (37) and the employer's own product (36). TCP and DNS are still asked, but inside networking basics (28 rows). Cloud services with Terraform rank 13th (28 rows, 23 of them DevOps and platform).
2. **Gaps it kept on purpose are in fact asked.** research/35 left out kernel-depth OS internals for Google and Meta SRE, algorithm puzzles, HackerRank-style coding, Wi-Fi and VPN client problems, and TAM presentation practice. The bank has 22 rows on Linux internals (19 of them SRE), 32 on algorithm puzzles, 35 on practical scripts, 25 on IP, subnets, VPN, DHCP and Wi-Fi, and 16 on TAM account work. Today's fill added them: the subject `linux-inside`, the SRE coding and design topics with tested practice files, `network#usernet`, and the TAM account and presentation topics.
3. **1 of its gaps stays open.** No dated question from a Northern Virginia county interview was found. Power Platform (TAM-32), the second one, is now Covered by the guide section "SharePoint and the Power Platform" (`psk-power`), which another session wrote the same day.

## 2. Question counts

**481 rows, all scored.** Each row is a reported question, paraphrased, with its source, date, role and round. The rows sit in 8 collection files, listed in [Sources](#10-sources). Rows by role group: **TSE 177, SRE 116, DevOps and platform 93, TAM 48, IT 47.**

Rows by source type and role group ([counts][counts]):

| Source type | TSE | TAM | DevOps and platform | SRE | IT | Total |
|---|---|---|---|---|---|---|
| Glassdoor | 76 | 33 | 17 | 0 | 32 | 158 |
| Prep vendor | 40 | 15 | 17 | 26 | 15 | 113 |
| Blog | 0 | 0 | 29 | 31 | 0 | 60 |
| Other (AmbitionBox, Taro and similar) | 46 | 0 | 8 | 0 | 0 | 54 |
| LeetCode Discuss | 0 | 0 | 4 | 32 | 0 | 36 |
| Medium | 11 | 0 | 18 | 0 | 0 | 29 |
| 1point3acres | 0 | 0 | 0 | 15 | 0 | 15 |
| Blind | 0 | 0 | 0 | 12 | 0 | 12 |
| Employer page | 4 | 0 | 0 | 0 | 0 | 4 |

- **By year:** 2024: 136 rows; 2025: 220; 2026: 125. A date written as a range "A to B" counts in year B and any other date in its first year, so the 21 TAM rows dated "2024-26" count as 2024. Counted by the first year of every date, the numbers are 138, 229 and 114.
- **By how each row was read:** 163 from a fetched page, 135 read in the built-in browser, and **183 seen only as a search snippet**.
- **Employers with 8 or more rows:**
  - Google 59, Microsoft 51, Meta 42, Cloudflare 18, Datadog 14.
  - Snowflake 13, Apple 13, MongoDB 12, Bloomberg 10, Atlassian 10.
  - Siemens 9, Salesforce 9, Redis 9, New Relic 8.
  - Rows without a named employer: 30 marked "Not named" (29 from DevOps blogs, DEV-13 among them as "Not named (two interviews)", and 1 from an SRE blog), 17 marked "not shown" (IT rows: 12 from a vendor, 5 from Glassdoor), and 9 from a vendor guide.

**How strong the evidence is.** Read the counts as a floor, and read the weak spots below before you lean on them:
- **Glassdoor, Reddit, Blind and 1point3acres blocked automated reading**, so 183 rows come from search snippets. A snippet gives the opening question and seldom the follow-ups.
- **113 rows (23 percent) are from prep vendors.** Vendors seldom say where a question came from. In the SRE file, 18 of the 25 Google rows are from vendors ([q-sre][q-sre] 5.10).
- **The shared web search budget ran out** during collection, in every file. Employers that were never reached are not proof that a topic goes unasked ([q-sre][q-sre] gaps).
- **Some dates are estimates.** 15 TAM vendor rows carry relative dates, and Microsoft TAM dates conflict across 14 rows ([q-tam][q-tam]). 6 IT dates are estimated ([q-it][q-it]). 1point3acres dates are estimated from thread numbers ([q-zh][q-zh]).
- **Some rows are from India-based interviews or adjacent roles.** About half the DevOps rows come from candidates in India (IBM, PwC, Siemens, JPMorgan, Wells Fargo, Palo Alto Networks), and 29 of its 93 rows come from 2 blogs that do not name the employer ([q-dev][q-dev]). AmbitionBox, used for Microsoft support rows, is an Indian review site. The Google technical solutions consultant rows are from an adjacent role ([q-tsec][q-tsec]). Some Cloudflare rows are from Customer Solutions Engineer and Solutions Engineer loops ([q-tsea][q-tsea]). The Media.net SRE chain is from India ([q-sre][q-sre]).
- **Some rounds are known only as topics.** Several Meta candidates signed an NDA for the onsite ([q-sre][q-sre]). 40 of the 48 TAM rows do not name the round ([q-tam][q-tam]).

## 3. Covered, Shallow and Missing, before and after

**Overall: 229 Covered, 190 Shallow, 62 Missing before; 449 Covered, 19 Shallow, 13 Missing after.** C/S/M in the tables below means Covered, Shallow, Missing. The review later the same day moved the totals to 460/15/6: TSE 170/5/2, SRE 109/5/2, DevOps and platform 91/2/0, TAM 46/1/1, IT 44/2/1 ([section 11](#11-review-2026-12-23)). The tables below keep the counts of the fill.

By role group:

| Role group | Rows | Before C/S/M | After C/S/M |
|---|---|---|---|
| TSE | 177 | 105/44/28 | 164/6/7 |
| SRE | 116 | 36/63/17 | 109/3/4 |
| DevOps and platform | 93 | 49/43/1 | 87/6/0 |
| TAM | 48 | 20/18/10 | 45/2/1 |
| IT | 47 | 19/22/6 | 44/2/1 |

**SRE was the thinnest group before the fill**, with only 36 of 116 rows Covered. Its questions go down to system calls, signals and file descriptors, and to practical coding with follow-ups, and the site had the ideas but not that depth. TSE still has 6 Shallow and 7 Missing rows, because the product questions sit there.

By area, the family each row was mapped in. The LINUX family holds the Linux rows (46, in [map-LINUX][m-linux]) and the coding and design rows (69, in [map-CODE][m-code]). DB and IT were mapped together in [map-ITDB][m-itdb].

| Family | Rows | Before C/S/M | After C/S/M | Map |
|---|---|---|---|---|
| SUP (support craft, behavior, TAM) | 161 | 98/46/17 | 148/5/8 | [map-SUP][m-sup] |
| LINUX (Linux, coding, design) | 115 | 43/61/11 | 110/5/0 | [map-LINUX][m-linux], [map-CODE][m-code] |
| DEVOPS | 86 | 39/37/10 | 81/4/1 | [map-DEVOPS][m-devops] |
| NET | 61 | 25/27/9 | 55/2/4 | [map-NET][m-net] |
| DB | 34 | 17/10/7 | 32/2/0 | [map-ITDB][m-itdb] |
| IT | 24 | 7/9/8 | 23/1/0 | [map-ITDB][m-itdb] |

By source type:

| Source type | Rows | Before C/S/M | After C/S/M |
|---|---|---|---|
| Glassdoor | 158 | 88/48/22 | 146/5/7 |
| Prep vendor | 113 | 57/39/17 | 111/1/1 |
| Blog | 60 | 25/32/3 | 56/3/1 |
| Other | 54 | 34/13/7 | 47/5/2 |
| LeetCode Discuss | 36 | 3/23/10 | 31/3/2 |
| Medium | 29 | 12/16/1 | 28/1/0 |
| 1point3acres | 15 | 4/10/1 | 15/0/0 |
| Blind | 12 | 4/8/0 | 12/0/0 |
| Employer page | 4 | 2/1/1 | 3/1/0 |

**LeetCode Discuss rows had the lowest score before: 3 of 36 Covered.** They are first-hand SRE and production engineer reports with full follow-up chains, the exact depth the site lacked. In the "Other" group, 7 of 54 rows are still open: one-off theory and product questions (backup types, "What is Java?", Oracle CX sales), the Redis lab, and the Meta and Verizon coding tests.

## 4. The 15 most asked topics

A row can count under several topics, so the row counts below add up to more than 481. The order is the ranked topic table in [02-counts.md][counts]. **Status** follows a simple rule: a topic is Covered only when every row, or all but 1, is Covered after the fill. The open rows named in this section are those of the fill; [section 9](#9-still-open) marks the ones the review closed later the same day.

| # | Topic | Rows | Main role groups | Before C/S/M | After C/S/M | Status |
|---|---|---|---|---|---|---|
| 1 | Troubleshooting a broken system out loud | 65 | TSE 30, SRE 13, IT 12, DevOps 10 | 35/23/7 | 65/0/0 | Covered |
| 2 | Kubernetes: architecture and broken pods | 38 | DevOps 33, SRE 3, TSE 2 | 23/15/0 | 37/1/0 | Covered |
| 3 | Linux commands, a slow server, a full disk | 38 | SRE 17, TSE 13, DevOps 8 | 21/15/2 | 38/0/0 | Covered |
| 4 | Walk me through your resume, yourself, a project | 37 | TSE 14, DevOps 9, IT 6, SRE 5, TAM 3 | 32/4/1 | 37/0/0 | Covered |
| 5 | The employer's own product | 36 | TSE 26, TAM 8, IT 2 | 7/11/18 | 25/5/6 | 11 open |
| 6 | Practical scripts: parse a log or file, automate a task | 35 | SRE 19, DevOps 9, TSE 6, TAM 1 | 16/15/4 | 32/1/2 | 3 open |
| 7 | Docker and CI/CD pipelines | 35 | DevOps 26, SRE 5, TSE 3, TAM 1 | 21/13/1 | 34/1/0 | Covered |
| 8 | Behavioral stories: conflict, mistakes, hard projects | 33 | TAM 9, IT 8, TSE 7, SRE 6, DevOps 3 | 15/15/3 | 33/0/0 | Covered |
| 9 | Algorithm puzzles (easy to medium) | 32 | SRE 22, DevOps 5, TSE 5 | 11/15/6 | 29/3/0 | 3 open |
| 10 | Monitoring, SLOs and incidents | 29 | SRE 12, TAM 7, DevOps 4, IT 3, TSE 3 | 9/15/5 | 29/0/0 | Covered |
| 11 | Windows, Active Directory, Microsoft 365, PCs | 29 | IT 18, TSE 9, TAM 2 | 8/12/9 | 28/1/0 | Covered |
| 12 | Networking basics: DNS, TCP and UDP, the OSI layers, a URL | 28 | TSE 14, SRE 8, DevOps 4, IT 2 | 13/13/2 | 26/2/0 | 2 open |
| 13 | Cloud services: AWS, Azure, GCP; Terraform | 28 | DevOps 23, TSE 3, TAM 2 | 12/13/3 | 24/3/1 | 4 open |
| 14 | Infrastructure design and scale | 27 | SRE 14, DevOps 8, TSE 3, TAM 2 | 8/15/4 | 25/2/0 | 2 open |
| 15 | Network tools, load balancers and proxies | 26 | TSE 10, DevOps 5, IT 5, SRE 5, TAM 1 | 7/17/2 | 24/0/2 | 2 open |

"DevOps" in this table means the DevOps and platform group.

**1. Troubleshooting out loud.** Covered: all 65. The last open row, TSEC-17 (the common causes of a slow Mac), was closed by a new block in `it-pc`, "A Mac that is slow".
- **Where:** `support#r-method` ("How do you troubleshoot?" Your method, out loud, new) and `support#r-broken`. Then the Linux guide's scenarios (`linux#sc-cpu`, `linux#sc-full`). For IT, add `network#usernet` and the tables in `it-pc`.
- **Follow-ups:** 2 to 4 steps, and in at least 2 reports the interviewer changed the facts midway ([q-sre][q-sre] 5.5). In an older Google thread (2021), a reply says that the interviewers ask about each answer until you run out of answers ([q-tsec][q-tsec]). GitLab and Datadog run it live, on a real server or a broken Agent integration, and score the questions you ask ([q-tsea][q-tsea], [q-tsed][q-tsed]).

**2. Kubernetes.** Covered: 37 of 38. DEV-67 is Shallow: design a platform where users upload their runtime and it scales to load by itself (CoreWeave).
- **Where:** `devops#crash`, `devops#pods`, `devops#svc`, `devops#probes`, `devops#oomk`, `devops#scale`; quiz items k8s-19 and k8s-20.
- **Follow-ups:** the vendor chains go from `kubectl describe` to the last state and exit code (137 against 1), then `kubectl logs --previous`, then a liveness probe whose timeout keeps killing a healthy app (DEV-86, DEV-87). Platform loops add "why this design, what if it fails, how would you scale it" ([NVIDIA platform report][lc-nv]).

**3. Linux commands, a slow server, a full disk.** Covered: all 38.
- **Where:** the Linux guide's "Commands by question" list, `linux#load`, `linux#full`, `linux#zombie`, the scenarios `sc-cpu` and `sc-full`, the drill, and the guide section `sup-linux`.
- **Follow-ups:** `df` and `du` disagree, a process stuck in D state, exit code 137 (Google, vendor). A site is down, the interviewer changes the details as you go, and the root cause is a full disk (Meta, SRE-27). Hands-on: SSH into a test server and work with commands (PagerDuty, TSED-43).

**4. Your resume, yourself, a project.** Covered: all 37.
- **Where:** `support#y-resume`, `support#p-why`, `design#ownproject`.
- **Follow-ups:** the resume question opens a technical chain, and anything on the resume can become a technical probe ([q-tsec][q-tsec], [q-tsed][q-tsed]). DevOps director and client rounds ask about your own part, your design decisions and the business impact (DEV-38, DEV-75).

**5. The employer's own product.** Not Covered: 25 Covered, 5 Shallow, 6 Missing. Each of the 11 open rows asks about a single employer's product:
- Salesforce Apex and Lightning Web Components (TSEA-27, TSEA-28, TSEA-29).
- Workday security roles (IT-16).
- Microsoft IoT, SaaS and on-premises products (TAM-25), and Power Platform (TAM-32).
- Elastic's partner network (TAM-44).
- The Oracle CX sales process (TSEC-60).
- Epic configuration at a hospital (IT-14).
- The GitLab live bug-fix (TSEA-34).
- A Redis lab task (TSED-48, topic only).

- **Where, for what is Covered:**
  - `devops#ddagent` (Datadog: the Agent, its keys and checks, and a broken integration), `devops#newrelic`, `devops#splunk`.
  - `db#redis`, `db#mongo`, `devops#azvm`, `linux#sc-gitlab`.
- **Follow-ups:** the Redis final round went AOF, then high availability, then clustering, then why a given data type suits a case better, pushing deeper each time (TSED-44 to TSED-47). Datadog goes hands-on: install the Agent from the docs, then fix a broken integration ([Glassdoor Datadog TSE][dd-gd]).

**6. Practical scripts.** Not Covered: 32 Covered, 1 Shallow, 2 Missing. In SRE-89 and SRE-90, the candidate had to put a transparent proxy in front of a server, then write a load balancer over several backends (Media.net). The site explains proxies and load balancers (`network#proxy`, `network#lb47`) but has no code for writing one. TSEA-34 is the GitLab live bug-fix, whose tasks are not public.
- **Where:** `devops#sre-files` (File tasks that grow), `devops#sre-bigdata` (Too big for one machine), `devops#script`, and 3 cards in the guide section `sup-scripts`: "The same in Python", "Check a service, restart it, then schedule it", "Automate a cloud task with Python". Practice: tasks 1 to 7 in `labs/support/coding_tasks.py`.
- **Follow-ups:** a Meta intern got top N words, then how N and the file name are passed, a missing file, fewer words than N, sort against a heap, and the complexity ([LeetCode][lc-metaint]). Google (vendor) adds an empty file, a file too big for memory and lines that fail to parse. Then comes scaling to many machines (ZH-02).

**7. Docker and CI/CD pipelines.** Covered: 34 of 35. DEV-68 is Shallow: Meta's DevOps loop asked LeetCode medium to hard coding beside the pipeline questions.
- **Where:** `devops#image`, `devops#dnet`, `devops#dexit`, `devops#pipe`, `devops#gha`, `devops#jenkins`, `devops#cisecret`, `devops#rollout`.
- **Follow-ups:** a multi-stage Dockerfile, then "could the second stage serve as the first?" (DEV-05). Your pipeline from git push to deployment, then Jenkins against GitHub Actions (DEV-21). Secrets, a canary and a rollback (DEV-28). No first-hand report goes past 2 levels on Docker ([q-dev][q-dev]).

**8. Behavioral stories.** Covered: all 33.
- **Where:** `support#y-stories`, `support#y-reflect` (Stories that end in what you learned, new), and the behavioral practice page with the new prompts sup-b18 to sup-b22. Term card `star-r`.
- **Follow-ups:** few chains are recorded. A TAM report asked what you would do better (TAM-26). Microsoft's own page asks for STAR with a final Reflection step ([Microsoft interview tips][ms-tips]). A Google SRE loop had about 10 questions on conflict, ownership, ambiguity and hard decisions (SRE-07).

**9. Algorithm puzzles.** Not Covered: 29 Covered, 3 Shallow. The site has easy to medium patterns with tests, not harder puzzles or timed tests:
- DEV-68: LeetCode medium to hard at Meta.
- DEV-70: 3 timed simulation-style tasks at Verizon.
- SRE-34: a version of Robot Room Cleaner at Meta.

- **Where:** `devops#sre-code` (Puzzle or script: what the SRE coding round asks), `devops#sre-patterns` (Ten puzzles for SRE screens), `devops#sre-wildcard`, tasks 8 to 15 in `labs/support/coding_tasks.py`, and quiz items lc-infra-01 to lc-infra-09.
- **Follow-ups:** brute force, then optimize, then the complexity. A Google chain went from a wildcard match to generating every match, to 50 or more wildcards, then to running it in parallel at scale ([LeetCode][lc-gdub]). Bloomberg moved on to Python internals ([Bloomberg report][rw-bbg]).

**10. Monitoring, SLOs and incidents.** Covered: all 29. 2 rows were closed after the first pass:
- SRE-94 asks you to design metrics ingestion and alerting at scale (Datadog, vendor). It was first scored against `devops#design` and `devops#mlt` only, then scored again against the new topic `devops#sre-metricsys` (Design metrics and alerting), which answers it: pull or push, the number of series, a dead source against a quiet one, grouped alerts, and alerting that stays up.
- TSEA-38 asks for the first steps on a suspected account breach. The `sup-websec` card "Guessed and stolen sign-ins" now gives them in order, and says that support does not decide on its own whether it is a breach.
- **Where:** `incident#inc-lead`, `incident#inc-sev`, `incident#inc-escalate`, `incident#inc-review`, `devops#slo`, `devops#alert`, `devops#signals`, `devops#mlt`, `devops#sre-metricsys`.
- **Follow-ups:** a Bloomberg chain asked whether the site is down for everyone or only you, how you tell stakeholders, what alerting exists and who you bring in (SRE-72). Datadog's on-call round walks through a real past incident decision by decision (SRE-96). Datadog also asked how to tell a missing metric from a late one (SRE-95). **No 2024 to 2026 report named error budgets** ([q-sre][q-sre] 5.7).

**11. Windows, Active Directory, Microsoft 365, PCs.** Covered: 28 of 29. TAM-32, a Power Platform question in a Microsoft TAM loop, is Shallow.
- **Where:** guide sections `it-pc` (new block: Blue screens and apps that crash), `it-m365` (new blocks: Outlook and Exchange Online; A sign-in prompt nobody asked for, and phishing; Teams adoption and Power Platform), `it-accounts`, `it-tickets` and `sup-osbasics`.
- **Follow-ups:** what shows an account is locked, then how to unlock it, then "it locks even with the right password, find the cause" (IT-35, IT-36). Unrequested MFA prompts, then why a password reset is not enough (IT-37). An app crashes at launch, then software conflicts, then reading a blue screen with Event Viewer and dump files (TSEC-22, TSEC-28, TSEC-32).

**12. Networking basics.** Not Covered: 26 Covered, 2 Shallow. DEV-13 (host a static and a dynamic site on AWS, then which Route 53 record) belongs to the AWS networking chain that another session owns. SRE-49 expected a named protocol for how a switch deals with poor packet quality, and the report does not say which.
- **Where:** `network#open`, `network#deeper`, `network#dns`, `network#ttl`, `network#dig`, `network#tcpudp`, `network#handshake`, `network#layers`, `network#http`.
- **Follow-ups:** a URL followed down to system calls, interrupts and sockets, with each layer challenged (Google, SRE-10, [Aced report][aced-g]). Confluent went from opening google.com to DNS, then to checking a port, then to the reachability commands (TSED-27 to TSED-29). A Meta network production engineer chain ran 6 steps, from 2 routers on a switch to ARP, a ping path, IPv6 and a TCP fault ([LeetCode][lc-metanet]).

**13. Cloud services and Terraform.** Not Covered: 24 Covered, 3 Shallow, 1 Missing.
- DEV-13, DEV-15 and DEV-16 are Shallow: the junior AWS networking chain (a static and a dynamic site, 2 VPCs talking, whether an instance is public by default). The AWS-only network topics have no follow-up chain yet; 19 More important AWS topics are left for the session that owns them ([map-NET][m-net]).
- TAM-25 (Microsoft IoT, SaaS and on-premises products) is Missing.

- **Where:** `devops#azure`, `devops#azvm` (An Azure VM: create it, and get in when Remote Desktop fails, new), `devops#state`, `devops#apply`, `network#peer`, `network#subnet`, `network#eip`, and the guide section `sup-core`.
- **Follow-ups:** the deepest DevOps chain in the bank is 5 levels of AWS networking (DEV-13 to DEV-16). The follow-ups go into VPC networking, meaning subnets, routes and gateways, rather than into service trivia ([q-dev][q-dev], an inference there). Terraform follow-ups aim at state: how it works and how a team shares it (DEV-35).

**14. Infrastructure design and scale.** Not Covered: 25 Covered, 2 Shallow:
- DEV-67: a self-scaling Kubernetes platform, CoreWeave. `devops#scale` gives the building blocks, but no worked design for this prompt.
- SRE-93: low-level design patterns such as Factory, Media.net. Not written, because no primary source was checked for it.

- **Where:** the subject `design-infra`; `devops#sre-nalsd` (Design with numbers), `devops#sre-metricsys`, `devops#sre-logpipe`, `devops#sre-fleet` (Roll a change across a fleet: the kernel upgrade), `devops#sre-kv`, `devops#design`, `devops#scale`, `design#numbers`.
- **Follow-ups:** most reports give the prompt and 1 to 2 follow-ups at most ([q-sre][q-sre] 5.4). Google's published method asks in turn whether the design is possible, can be better, is feasible at scale and is resilient, and it expects real machine counts ([SRE Workbook][nalsd]).

**15. Network tools, load balancers and proxies.** Not Covered: 24 Covered, 2 Missing. SRE-89 and SRE-90 ask you to write the proxy and the load balancer in code (see topic 6).
- **Where:** `network#proxy` and the guide block "CDNs, proxies and load balancers" in `sup-web-path` (both raised to More important), `network#lb47`, `network#trace`, `network#ping`, `network#nc`, `network#ss`; quiz items nd-87 and web-35.
- **Follow-ups:** Cloudflare asked "everything you know about HTTP", then proxies (TSEA-08, TSEA-09). Databricks asked how traceroute works, then what ICMP is and how traceroute uses it (TSED-31, TSED-32). Media.net went from a TCP key-value server to a proxy, a load balancer, balancing algorithms, and then consistent hashing (SRE-88 to SRE-92, [LeetCode][lc-mn]).

Just below the top 15:
- Rank 16: IP, subnets, routing, VPN, DHCP and Wi-Fi, 25 rows; 23/2/0 after.
- Rank 17: Linux internals and processes, 22 rows; 22/0/0 after, up from 3 Covered.
- Rank 18: SQL and database troubleshooting, 22 rows, 20 of them TSE; 22/0/0 after.
- Rank 19: security and sign-in, 21 rows; 19/1/1 after.
- Rank 21: TAM account work, 16 rows; 16/0/0 after, up from 3 Covered.

## 5. What was added to the site

Each area's map lists every edit. The counts:

| Area | Follow-up rows (`next`) | New interview topics | Scenarios and practice | Quiz items | Terms | Other |
|---|---|---|---|---|---|---|
| Support, behavior, TAM ([map-SUP][m-sup]) | 56: 8 new chains (28 rows), 15 longer chains (28 rows) | 8: r-method, y-reflect, a-role, a-churn, a-book, a-plan, a-review, a-present | 1 model ticket reply, 9 practice questions | 6 (sp-22 to sp-27) | 3 (star-r, growth-mindset, presentation-round) | New group "Technical account manager rounds"; 16 support and 4 incident sources |
| Linux ([map-LINUX][m-linux]) | 30, plus 20 `deep` items | 4: signals, fds, vmstat, strace | 2 scenarios (sc-oldver, sc-gitlab), 4 practice questions, 3 drill rows | 17 (lin-68 to lin-81, os-28 to os-30) | 9 | New file `linux-topics-3.js`; 38 sources |
| Coding and design ([map-CODE][m-code]) | 13 chains | 11: sre-code, sre-patterns, sre-files, sre-bigdata, sre-wildcard, sre-kv, sre-nalsd, sre-logpipe, sre-metricsys, sre-shortener, sre-fleet | `labs/support/coding_tasks.py` (15 tasks, 53 tests), `coding_answers.py` (all 53 pass), README section 4 | 19 (scr-30 to scr-39, lc-infra-01 to lc-infra-09) | 5 | New file `devops-topics-5.js`; 3 guide cards |
| DevOps ([map-DEVOPS][m-devops]) | 78 in 33 topics (53, then 25 more in a second pass) | 4: azvm, ddagent, newrelic, splunk | none | 7 | 7 | 53 sources, new source group "Datadog, New Relic and Splunk" |
| IT and databases ([map-ITDB][m-itdb]) | 23, plus 5 `deep`, in 9 chains | 3: redis, mongo, cap | 5 new IT guide blocks, 4 extended | 23 (its-19 to its-30, db-70 to db-78, sup-sql-01, sup-sql-02) | 23 | 16 database sources |
| Networking ([map-NET][m-net]) | 126 in 43 chains (99, then 27 more in a second pass) | 1: usernet | 2 scenarios (nsc-51, nsc-52) | 12 | 3 | 22 network and 2 web sources |
| Later pass: rows handed over, and 2 more closed ([map-HANDED][m-handed]) | 8 (4 on `linux#kernel`, 2 on `linux#lvm`, 2 on `linux#fstab`), plus 2 `deep` items | 1: kernel | 2 Check yourself items; 4 guide blocks and 4 bullets in `it-pc`, `it-accounts`, `sup-osbasics` and `sup-websec` | 12 (lin-82 to lin-85, os-31 to os-34, its-31 to its-34) | 6 | 9 Linux sources; 4 network facts checked |

The incident guide's chains also got rows: `inc-lead` 4, `inc-sev` 1, `inc-escalate` 1, `inc-review` 1. The TAM loop table in `support#a-role` compares 6 employers: Microsoft CSAM, Google TAM, Datadog, Elastic, MongoDB and GitLab.

**A later pass** ([map-HANDED][m-handed]) did 3 things:
- **It closed 6 rows that the Amazon audit ([research/43][r43]) handed to this family.** They are not among the 481 rows, so the counts above leave them out. Before: 2 Covered and 4 Shallow; after: all 6 Covered.
  - The kernel against a user process: the new topic `linux#kernel` (The kernel and user space: system calls and kernel threads).
  - LVM: 2 follow-ups on `linux#lvm`, building it from empty disks and snapshots.
  - Slow NFS or SMB file sharing: 2 follow-ups on `linux#fstab`, and a slow SMB copy in `sup-osbasics`.
  - Windows blue screens: a registry step in `it-pc`.
  - Windows administration: an `it-accounts` block on domain controllers, DNS and Kerberos, plus Sysprep and NTFS "Access denied" steps.
  - PowerShell basics: a Level 2 block in `sup-osbasics`.
- **It closed 3 rows of this bank:** TSEC-17 (a slow Mac, in `it-pc`), TSEA-38 (a suspected account breach, in `sup-websec`), and SRE-94 (scored again against `devops#sre-metricsys`).
- **It checked 4 network facts that the Amazon audit flagged**, each on the primary page:
  - The Linux ephemeral port range was wrong. The kernel default is 32768 to 60999; AWS's network ACL page still gives 61000, the default of older kernels such as Linux 4.1. Fixed in `network#ports`, a practice question, a term card and a research note.
  - The 5-second JVM DNS cache that AWS recommends is right.
  - Route 53's public DNS fallback for private zones was already named. Its limits were added to `network#phz`.
  - The ALB 503 text was incomplete. A 503 means no registered targets; when every registered target is unhealthy, the ALB fails open and sends requests to all of them. Fixed in `network#5xx`.

**Shared file changes** applied by the coordinator, checked in the files on 2026-12-23:
- **4 new subjects** in `site/data/subjects.js`:
  - `tam-account`: Technical account manager rounds: accounts, reviews and presentations.
  - `linux-inside`: Inside Linux: signals, open files and tracing.
  - `db-products`: Database products: Redis and MongoDB.
  - `design-infra`: Infrastructure design for SRE rounds.

  The later pass added `linux#kernel` first in `linux-inside`, with lin-82, lin-83 and the term `kernel-thread`; lin-84 and the term `nfs` to `disk`; and its-34 to `websec`.

  The read lists of existing subjects gained the new items. For example, `support#r-method` now comes first in the `method` subject, and `y-reflect`, `sp-22`, `star-r` and `growth-mindset` were added to `stories`.
- **`site/data/files.js`** lists `data/interview/linux-topics-3.js` (after `linux-topics-2.js`) and `data/interview/devops-topics-5.js` (after `devops-topics-4.js`).
- **Study sheets in `site/data/paths.js`:**
  - Cloud support, Linux round: `linux-inside` added as less important.
  - Software support, technical round: `db-products` added as less important, with the note that it is more important if the employer makes the database.
  - DevOps, SRE or platform, live round: `linux-inside` added as more important.
  - DevOps, SRE or platform, design round: `design-infra` added as more important, after `design-how`.
  - Implementation, technical account and customer success, customer round: `tam-account` added as more important, after `onboarding`.
  - Implementation, take-home round: `tam-account` added as less important.
- **5 new support prompts** in `site/data/behavioral.js`, sup-b18 to sup-b22:
  - You were wrong after convincing others.
  - A disagreement with a colleague.
  - A missed target.
  - Hard feedback.
  - Getting a job done with little help.
- **A guard at the top of both new interview files.** It creates the topic, group and source lists if they do not exist yet, so a subject page can load either file alone.

**Checks at the end of the work (2026-12-23):**
- `node tools/subject-picks.js` wrote 216 subjects in 1,291 places.
- `node check-data.js` lists 216 subjects, 23 job families and 143 study sheets. Its problems all belong to other sessions that were still writing: unused source keys in the solutions, design and revenue operations guides, 4 missing term cards in the revenue operations guide, and `data/guide/changes.js`, which `files.js` does not list yet. None is in a file of this family. Because check-data runs its per-question and per-term subject checks only when there are no other problems, it was also run with those problems set aside, and the subject checks then pass for every question and term.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- The subject pages for Inside Linux, the IT service desk, and web attacks were opened in the browser and show the new blocks.

## 6. Tag changes

Every change of an existing tag in the maps. The rule ([brief][brief]): 3 or more rows across at least 2 sources, or core in the depth file, is More important; 1 or 2 rows is Less important unless the depth file makes the topic core.

| Item | Area | Old tag | New tag | Rows behind it |
|---|---|---|---|---|
| `support#r-tickets` (The written ticket exercise) | Support | Less | More | TSEA-32, TSED-05, TSEA-14; written replies or role play in 11 of 17 saved support engineer postings |
| `support#u-unsure` (When you don't know yet) | Support | Less | More | TSEA-39, TSEC-21, TSEC-30, TSEC-35 (2 vendor pages from 1 vendor) |
| `support#u-queue` (Several tickets at once) | Support | Less | More | TSEA-16, TSEA-30, TSEA-36, TSEA-47, TSEC-26, TAM-24, TAM-10, IT-46; prioritizing in 14 of 32 postings |
| `support#g-how` (How people who were hired prepared) | Support | Less | More | TSEA-39, IT-25, IT-12, TAM-47; learning in 9 of 32 postings |
| `support#g-day` (What the day looks like) | Support | Less | More | TSEA-43, TSEA-17, IT-31, SRE-76; shifts and on-call in 12 of 32 postings |
| `linux#zombie` | Linux | Less | More | SRE-17, DEV-26; zombie against orphan in the depth file |
| `linux#lvm` | Linux | Less | More | DEV-41, TSEA-45; extending LVM in the depth file and the Linux+ exam |
| Practice "Which signals can a program not catch?" | Linux | Can skip | More | SRE-14, SRE-53, ZH-07 |
| Practice "How can two programs on one server exchange data?" | Linux | Can skip | Less | SRE-59, SRE-29 |
| Practice "What does `nice` do?" | Linux | Can skip | Less | TSEC-25; `nice` in the depth file |
| Drill "What is a system call?" | Linux | Less | More | SRE-56, SRE-58, SRE-61, ZH-08 |
| `sup-scripts` card "The same in Python" | Coding | Less | More | DEV-23, DEV-24, TSEC-23, TSEC-40, TSEC-49, SRE-78 |
| `sup-scripts` card "Easy coding tasks: nine ideas that solve most of them" | Coding | Less | More | TSEC-42, TSEC-43, TSEC-50, TSEC-51, TSED-51, DEV-63 |
| `devops#scale` (Autoscaling) | DevOps | Less | More | DEV-65, DEV-79, SRE-74, DEV-67 |
| `db#window` (window functions) | Databases | Less | More | TSEC-48, TSEC-54 |
| `network#proxy` | Networking | Less | More | TSEA-02, TSEA-09, TSEC-33, SRE-89, SRE-90, SRE-91 |
| `sup-web-path` block "CDNs, proxies and load balancers" | Networking | Less | More | The same 6 rows |

New items were tagged by the same rule when they were written:
- **More important:**
  - Interview topics: `usernet`, `ddagent`, `newrelic`, the Linux internals topics (`kernel` among them), and 7 of the 11 SRE coding and design topics.
  - IT guide blocks: blue screens, Outlook and Exchange, phishing, and remote help.
- **Less important:**
  - `azvm`, `splunk`, `redis`, `mongo` and `cap`, each with a `why` line; `redis` and `mongo` are More important if the employer makes that database.
  - `sre-wildcard`, which comes from 1 report (4 rows of one Google interview); `sre-fleet`, from 1 report (a Meta loop), which an IBM question on deploying also touches; and `sre-kv`, from the Media.net chain of 3 rows, which 2 more reports touch (the `listen` call at Meta, load balancing in an Apple design round).
  - `sre-shortener`, which no row asks for. It stays as a warm-up.
  - The Teams and Power Platform block.
  - The `it-pc` block "A Mac that is slow" and the breach steps in `sup-websec`, 1 vendor row each. For an IT desk that supports Macs, treat the Mac block as More important.

Some tags were left alone on purpose. `network#switch` and `network#arp` stay Less, because SRE-44 to SRE-49 come from 1 report. Ansible stays Less (2 rows).

**No item was tagged Can skip, and 3 items were moved off it.** The brief allows Can skip only with evidence that interviews do not test a topic. The bank holds no such evidence, and a lack of reports is not evidence. The search budget ran out and several sites were blocked, so a topic missing from the bank may simply be unrecorded.

## 7. Process facts that change how to prepare

| Role group | Employer | What the process is | What it changes | Source |
|---|---|---|---|---|
| TSE | GitLab | A written assessment with customer scenarios and technical questions, which also checks written English, then a 90-minute live round: you SSH from your own terminal into a broken GitLab server for break-fix and bug-fix scenarios, plus customer scenarios. Failing it ends the process before the behavioral panel | Practice service status, logs, disk, memory and permissions on a real Linux box, out loud (`linux#sc-gitlab`) | [GitLab support engineer][gl-se], [GitLab support hiring][gl-hire] |
| TSE | Datadog | Candidates report a HackerRank test of 90 minutes to 2 hours (SQL, Bash, installing the Agent on a VM from the docs), then pair troubleshooting of a broken Agent integration (PostgreSQL in 1 case), and a live role play with the docs allowed. Datadog's own page names only a screen, several rounds or panels, a take-home for some roles, an executive interview for some, and one step in person | Install the Agent once and break an integration on purpose (`devops#ddagent`) | [Glassdoor Datadog TSE][dd-gd], [Datadog candidate experience][dd-cx] |
| TSE | Microsoft | Its tips page recommends STAR answers with a final Reflection step, STAR(R). Its technical page describes a short 45-minute round and asks for clean, concise, bug-free code, written in a coding tool where you can run and compile it | End every story with what you do differently now (`support#y-reflect`) | [Microsoft interview tips][ms-tips], [Microsoft technical interviewing][ms-tech] |
| TSE | Google | In April 2026 a recruiter told an L4 technical solutions engineer candidate to expect 2 qualifying rounds: coding plus Linux system design, then networking plus troubleshooting. The onsite was not yet confirmed, and the post reports no questions | Prepare coding and Linux system design for one round, and the URL chain with troubleshooting for the other (`network#open`) | [LeetCode report][g-tse] |
| TSE | Supabase, Snowflake | Supabase screened SQL and row level security, and told the candidate that limited SQL would make the next screen hard (TSEA-18, TSEA-19). Snowflake support used medium to hard SQL on HackerRank (TSED-16, TSED-20) | At database vendors, SQL is a gate: `db#joins`, `db#window`, `db#plans` | [q-tsea][q-tsea], [q-tsed][q-tsed] |
| TAM | Elastic | A panel presentation of 45 to 90 minutes with role plays and demos | Rehearse a full presentation with interruptions (`support#a-present`) | [Elastic how we hire][elastic] |
| TAM | MongoDB | A use case "as if you had inherited the account", a mock onboarding with a prep call, and mock accounts to prioritize | `support#a-churn`, `support#a-book`, `support#a-plan` | [MongoDB customer success interview][mdb-cs], [MongoDB customer success roles][mdb-cs2] |
| TAM | GitLab, Google | GitLab CSM: a written questionnaire, then a 60-minute panel with a live demo. Google TAM: a case or presentation with the prompt sent ahead (vendor) | Ask for the prompt early and build the deck to it | [GitLab CSM][gl-csm], [Prepfully Google TAM][pf-gtam] |
| TAM | Any (mock QBR) | For a 30-minute mock business review, a practitioner guide advises about 20 minutes to present and 10 for questions, and says panelists interrupt on purpose | Practice being challenged mid-slide (`support#a-review`) | [Mock QBR guide][qbr] |
| DevOps | Capital One | An automated skills assessment that some applicants must pass first, a recruiter screen, an hour-long online test for some roles, a 30-minute hiring manager pre-screen, then a virtual Power Day. 2025 Power Days had 2 technical rounds, a behavioral round and a case or use case round; 1 of them also had an architecture round. One candidate found the case hardest to prepare for | Prepare a cloud design you can defend, not only tool answers | [Capital One interview page][c1], [Taro McLean 2025-06][taro-c1a], [Taro 2025-01][taro-c1b] |
| DevOps | Veeam | 6 steps, among them a 15 to 30 minute multiple-choice check on Bash, PowerShell, Terraform and git, and a 60-minute session building a small tool in JavaScript, Python or Go, scored on design, code quality, reliability, testing and communication | Practical tool building, with tests (`labs/support/coding_tasks.py`) | [Veeam platform engineer guide][veeam] |
| DevOps | GitLab, NVIDIA, Verizon | GitLab Infrastructure: a 90-minute technical interview, sometimes with about an hour of prep. NVIDIA platform: 5 rounds, most questions followed by "why this design?", "what if it fails?" and "how would you scale it?". Verizon in Ashburn: an online test of 3 self-paced medium coding tasks before the panel | Expect scale and failure follow-ups on every design answer; do not skip coding | [GitLab infrastructure interview][gl-infra], [NVIDIA report][lc-nv], [Taro Verizon][taro-vz] |
| SRE | Google | 2 tracks. A 2026 loop, whose report names no track (the candidate came from software engineering), had 2 coding rounds plus Googleyness and no Linux round. The systems engineering track had coding and scripting, troubleshooting and Linux rounds. Design rounds follow the NALSD method | Ask which track; the systems track swaps algorithm depth for Linux depth | [LeetCode Dublin 2026][lc-gdub], [Aced report][aced-g], [SRE Workbook][nalsd], [Prepfully Google SRE][pf-gsre] |
| SRE | Meta | Production engineer: 2 screens (coding, then Linux troubleshooting), then an onsite of 3 to 5 (5 in a Blind comment, 4 in a 2025 E5 report). Coding in CoderPad, with execution off according to a vendor. Meta's hiring page offers an AI assistant in CoderPad for select roles, and a guide says an AI-native loop began on 2026-04-16 | Confirm the round mix and the AI rules with the recruiter; practice file input and output | [Blind thread][bl-meta], [Prepfully Meta PE][pf-meta], [Meta hiring process][meta-hire], [1point3acres guide][p3a-meta] |
| SRE | Datadog, ThousandEyes | Datadog's on-call round walked through a real past incident of Datadog's own, decision by decision (a candidate's post on a prep vendor's forum). Cisco ThousandEyes gave a whole round to SRE practice: readiness checks, incidents, change management, SLIs and SLOs | Practice naming the decision points of an incident, theirs or yours, and an SLO you could put in place (`incident#inc-lead`, `devops#slo`) | [Datadog SRE forum post][dd-sre], [ThousandEyes report][rw-te] |
| IT | Fairfax County | HR refers a list of usually 10 to 15 applications; interviews are "usually conducted by a panel of three or more"; selection takes about 6 to 8 weeks. Glassdoor reviewers say candidates read the question list 15 minutes before (read only as a search summary). The Enterprise IT Technician posting says "Panel interview and may include exercise" and prefers AI-assisted service desk tools | Prepare for scored, fixed questions and a possible hands-on exercise | [Fairfax hiring process][ffx], [Fairfax posting][ffx-post], [Fairfax County on Glassdoor][ffx-gd] |
| IT | Virginia agencies, Loudoun, Arlington | State policy: the same questions for every applicant. Loudoun: a panel that may include department staff and HR. Arlington: typically several rounds, 1 to 3 months in all | Answers are scored against the posting, so map each story to its duties | [Virginia DHRM ruling][dhrm], [Loudoun guide][loudoun], [Arlington FAQ][arl] |
| IT | Help desk (vendor) | Across 134 interviews, the most repeated item is ranking competing tickets by urgency, impact and SLA (7 of 134) | `support#u-queue`, `it-tickets` | [MeetAssist][meetassist] |

## 8. Study these first

**For the whole family**, ranked by how many rows ask the topic and how many role groups ask it. A topic asked mostly in 1 group ranks lower here and leads that group's list instead. Kubernetes (33 of its 38 rows are DevOps) is first on the DevOps list. Algorithm puzzles (22 of 32 are SRE) are first on the SRE list.

| Rank | Topic | Rows | Where on the site |
|---|---|---|---|
| 1 | Troubleshooting out loud; named in 28 of 32 saved postings ([depth][depth]) | 65 | `support#r-method`, then `support#r-broken` and each guide's scenarios |
| 2 | Linux under load, then Linux internals | 38 and 22 | `linux#load`, `linux#full`, the Linux guide's "Commands by question" list; then the subject `linux-inside` (`linux#kernel`, `linux#signals`, `linux#fds`, `linux#vmstat`, `linux#strace`) |
| 3 | Your resume and project, and stories that end in a Reflection | 37 and 33 | `support#y-resume`, `support#y-stories`, `support#y-reflect`; prompts sup-b18 to sup-b22 |
| 4 | The employer's own product | 36 | `devops#ddagent`, `devops#newrelic`, `devops#splunk`, `db#redis`, `db#mongo`, `devops#azvm`; plus a free account or local install before the loop ([q-tsea][q-tsea], an inference there) |
| 5 | Practical scripts | 35 | `devops#sre-files`, `devops#sre-bigdata`, the `sup-scripts` cards; tasks 1 to 7 in `labs/support/coding_tasks.py` |
| 6 | Networking: basics, tools and proxies, a user who cannot connect | 28, 26 and 25 | `network#open`, `network#handshake`, `network#tcpudp`, `network#dns`, `network#proxy`, `network#lb47`, `network#usernet` |
| 7 | Monitoring, SLOs and incidents | 29 | `incident#inc-lead`, `devops#slo`, `devops#alert`, `devops#signals` |
| 8 | Algorithm puzzles, easy to medium | 32 | `devops#sre-code`, `devops#sre-patterns`; tasks 8 to 15 in the same practice file |

**Technical support engineer** (177 rows):
1. Troubleshooting out loud (30 TSE rows): `support#r-method`, `support#r-broken`.
2. The written ticket and the live role play. Written replies or role play are named in 11 of 17 saved support engineer postings: `support#r-tickets` (with its model reply) and `support#r-role`.
3. The employer's product (26 TSE rows): the product topics in the family list; `linux#sc-gitlab` for GitLab.
4. SQL (20 TSE rows): `db#joins`, `db#grouping`, `db#window`, then `db#plans`, `db#indexes`, `db#slowcase`.
5. Networking basics and proxies (14 and 10 TSE rows): `network#open`, `network#dns`, `network#tcpudp`, `network#proxy`, `sup-web-path`. Then `support#u-queue` for several tickets at once.

**Technical account manager** (48 rows):
1. How the loop runs at each employer: the table in `support#a-role`.
2. An account at risk, and the presentation round (TAM account work is 16 rows): `support#a-churn`, `support#a-present`.
3. The business review and a book of many accounts: `support#a-review`, `support#a-book`, `support#a-plan`.
4. Stories with a Reflection (9 TAM rows): `support#y-reflect`, `support#y-stories`.
5. Incidents from the customer side, and the product (7 and 8 TAM rows): `incident#inc-lead`, `incident#inc-escalate`, `devops#newrelic`, `devops#ddagent`.

**DevOps and platform engineer** (93 rows):
1. Kubernetes broken pods (33 rows): `devops#crash`, `devops#pods`, `devops#svc`.
2. Pipelines and images (26 rows): `devops#pipe`, `devops#image`, `devops#dnet`.
3. Cloud and Terraform (23 rows): `devops#state`, `devops#apply`, `devops#azure`, `devops#azvm`. The AWS VPC chain in `network#peer` and `network#subnet` is still Shallow.
4. Practical scripts (9 rows): the `sup-scripts` card "Check a service, restart it, then schedule it", and `devops#sre-files`.
5. Platform design and scaling: the subject `design-infra`, `devops#scale`. If the employer is Datadog or New Relic, study `devops#ddagent` or `devops#newrelic` first.

**Site reliability engineer** (116 rows):
1. Algorithm puzzles (22 SRE rows): `devops#sre-code`, `devops#sre-patterns`, tasks 8 to 15.
2. Practical scripts (19 SRE rows): `devops#sre-files`, `devops#sre-bigdata`, tasks 1 to 7.
3. Linux internals (19 SRE rows) and commands (17): `linux#kernel`, `linux#signals`, `linux#typels`, `linux#zombie`, `linux#vmstat`, then `linux#strace`, `linux#load`.
4. Infrastructure design (14 SRE rows): `devops#sre-nalsd`, `devops#sre-metricsys`, `devops#sre-logpipe`, `devops#sre-fleet`.
5. Troubleshooting (13) and monitoring and incidents (12): `support#r-method`, `incident#inc-lead`, `devops#slo`.

**IT analyst and technician** (47 rows):
1. Troubleshooting out loud (12 IT rows): `support#r-method`, the tables in `it-pc`.
2. A user with no internet, Wi-Fi or VPN (8 rows): `network#usernet`.
3. Windows, Active Directory and Microsoft 365 (18 IT rows): the `it-pc` block on blue screens, the `it-m365` blocks on Outlook and Exchange and on phishing, and `it-accounts`.
4. Remote help and tickets: the `it-tickets` block "Helping a user remotely or over the phone", and `support#u-queue`.
5. The panel itself (8 IT rows of stories, 6 of resume): `support#y-stories`, `support#y-resume`, and the IT technician or IT analyst family on the start page.

## 9. Still open

**32 rows were still open after the fill: 19 Shallow and 13 Missing.** The review on 2026-12-23 closed 11 of them and moved 3 from Missing to Shallow, so **21 are open now: 15 Shallow and 6 Missing**. The Rows column marks each change ("now C" for Covered, "now S" for Shallow). They fall into 8 groups:

| Group | Rows (status) | What is asked | Why it is still open | What would close it |
|---|---|---|---|---|
| Salesforce platform code | TSEA-27 (M, now S: `se#sfdc` explains Apex, not callouts), TSEA-28 (M, now C: a `se#sfdc` follow-up on the two hooks), TSEA-29 (M, now C: `se#sfdc` explains triggers and governor limits) | An HTTP callout from Apex; Lightning Web Components lifecycle hooks; Apex triggers | 1 employer's own developer platform, left out on purpose | Salesforce's own docs, only if a Salesforce support loop comes up |
| Programming basics | TSEA-23 (M, now C), TSEA-24 (M, now C): two `web#code-cs` follow-ups from Oracle's Java tutorial; TSEC-44 (M) | Inheritance and polymorphism; overloading against overriding; "What is Java?" | Programming theory, asked by 2 employers; it belongs with the coding material | A short topic or term cards, if a developer support role comes up |
| Other single-employer products and systems | IT-14 (S), IT-16 (M), TAM-25 (M), TAM-32 (S, now C: `psk-power`), TAM-44 (S), TSEC-60 (M), TSED-48 (S), SRE-97 (M) | Epic configuration; Workday security roles; Microsoft IoT, SaaS and on-premises products; Power Platform; Elastic partners; Oracle CX sales; a Redis lab; a low-latency network card brand | Each is 1 employer or 1 product. For Redis the site gives a lab plan, not a written lab | Read the employer's product docs once an interview is booked. A Redis lab in `labs/support/` (1 primary, 1 replica, 3 Sentinels, a forced failover) would close TSED-48. TAM-44 belongs with `se#partner` in the solutions guide |
| Harder and live coding | DEV-68 (S), DEV-70 (S, now C: simulations with tests in `coding#aitasks`, and `coding#ratelimit`), SRE-34 (S), SRE-89 (M, now S), SRE-90 (M, now S): `devops#sre-kv` explains the proxy and the balancing methods, with a written proxy answer, but no tested code; TSEA-34 (S) | LeetCode medium to hard; 3 timed simulation tasks; a Robot Room Cleaner variant; write a transparent proxy, then a load balancer; the GitLab live bug-fix | The brief rules out a coding course, so the site stops at easy to medium tasks with tests and a tested key-value server. GitLab's bug-fix tasks are not public; `linux#sc-gitlab` covers the server side only | A grid exploration task (depth-first search with backtracking); a tested proxy and balancer exercise built on `devops#sre-kv`, if live socket coding comes up. Simulation tasks with tests now exist in `coding#aitasks` |
| Design depth | DEV-67 (S), SRE-93 (S) | A self-scaling multi-tenant Kubernetes platform; low-level design patterns such as Factory | DEV-67 has only the building blocks in `devops#scale`; no primary source was checked for design patterns | A worked platform design in the design guide; a checked card on common design patterns |
| AWS networking chain | DEV-13 (S, now C), DEV-15 (S, now C), DEV-16 (S, now C): the review added a `next` row to each of `network#eip`, `network#peer` and `network#subnet` | A static and a dynamic site and the Route 53 record; 2 VPCs talking; is an instance public by default | Closed by the review. 17 other More important AWS-only network topics still have no `next` rows; the Amazon chains of [research/43][r43] cover much of the same ground in their own guide sections | Nothing for these 3 rows |
| Single-report networking and security | SRE-49 (S), TSED-52 (S) | How a switch deals with poor packet quality (a named protocol); WebNFS exposed on a public site | 1 report each. The site now explains CRC errors on a link, but the protocol the report names is unknown. No primary source was read for WebNFS | Leave both unless they come up again |
| Other one-off questions | TSEC-14 (S, now C), TSEC-15 (S, now C): two `db#backup` follow-ups on synthetic and active fulls, and incremental against differential; TSEC-56 (S), IT-12 (S), SRE-09 (M) | Backup strategy types (incremental, differential, synthetic full, active full); AI and ML theory with an NLP question; the VMware market after the Broadcom purchase; which Google SRE track to choose | Each is a single row. The site has no NLP in `sup-ml`, and only a frame in `support#g-how` for "what do you think of a recent change" | The Google SRE track answer is in section 7 of this note. Backup types now have two `db#backup` follow-ups; term cards would still help, because 1 saved TAM posting is about backup and recovery ([depth][depth]) |

**Evidence gaps:**
- **No 2024 to 2026 report named error budgets** or gave an SLO calculation or alert design with follow-ups ([q-sre][q-sre] 5.7).
- **No report named a failing webhook, a 429 rate limit or a Cloudflare 52x error** as a question, though prep vendors expect them ([q-tsea][q-tsea]).
- **No dated question from a Northern Virginia county IT interview** was found, only process pages and Glassdoor descriptions ([q-it][q-it]).
- **No first-hand report describes a live broken-system round for a DevOps or platform job** ([q-dev][q-dev]).
- No SRE reports from 2024 to 2026 were found for Microsoft, LinkedIn, Uber, Netflix, Cloudflare, Verisign, Akamai or Capital One ([q-sre][q-sre]).
- No Chinese-language reports from 2024 to 2026 were found for support, TAM, DevOps or IT jobs ([q-zh][q-zh]).
- The search budget ran out in every collection file, so every count is a floor.

**Ask the recruiter:**
1. Is there a coding round? Is it an algorithm puzzle or a practical script? Which languages, can the code run, and is an AI assistant allowed?
2. Is there a hands-on or live troubleshooting round? On whose machine, and how long?
3. Is there a written ticket, a take-home or an online test (HackerRank, CodeSignal), and are the docs allowed?
4. For TAM: is there a presentation, mock business review or mock onboarding? Is the prompt sent ahead, how long is it, and who plays the customer?
5. Which products will the technical round go into, so that you can set up a free account first?
6. For Google SRE: the software or the systems engineering track, and Linux or networking for the domain round? For Meta: which rounds the current loop has.
7. Is the design round about infrastructure, with numbers, or about a product?
8. For county jobs: is there an exercise or skills test, and are the questions handed out before the panel?

## 10. Sources

**The bank.** Every row, with its source, date, role and round, is in the 8 collection files. The sources are linked there, except a few personal blogs whose addresses name private people. The scores and the site items for each row are in the 6 map files, and the later pass is in a 7th:
- Collection files: [q-tse-api-devtools.md][q-tsea] (52 rows), [q-tse-cloud-vendors.md][q-tsec] (65), [q-tse-data-observability.md][q-tsed] (60), [q-tam.md][q-tam] (48), [q-devops-platform.md][q-dev] (93), [q-sre.md][q-sre] (101), [q-chinese-sources.md][q-zh] (15, SRE), [q-it-analyst-technician.md][q-it] (47).
- Maps: [map-SUP][m-sup], [map-LINUX][m-linux], [map-CODE][m-code], [map-DEVOPS][m-devops], [map-ITDB][m-itdb], [map-NET][m-net]; later pass: [map-HANDED][m-handed].
- Method and counts: [00-method.md][method], [01-map-and-fill-brief.md][brief], [02-counts.md][counts]; posting and certificate depth: [depth-certs-and-postings.md][depth].

Source types ([counts][counts]):

| Source type | Rows | What it is | After C/S/M |
|---|---|---|---|
| Glassdoor | 158 | Candidate reviews, mostly seen as search snippets | 146/5/7 |
| Prep vendor | 113 | Prepfully, MeetAssist, hackajob, techinterview.org, Dataford and similar; often undated or with relative dates | 111/1/1 |
| Blog | 60 | Candidate blogs, among them Reliability Whisperer (SRE) and 2 DevOps blogs that name no employer | 56/3/1 |
| Other | 54 | AmbitionBox, Taro, Levels.fyi, forum posts | 47/5/2 |
| LeetCode Discuss | 36 | First-hand SRE, production engineer and platform engineer reports | 31/3/2 |
| Medium | 29 | Candidate posts: 18 DevOps rows, many from interviews in India, and 11 TSE rows | 28/1/0 |
| 1point3acres | 15 | Chinese-language forum, dates estimated from thread numbers | 15/0/0 |
| Blind | 12 | Anonymous employee forum | 12/0/0 |
| Employer page | 4 | Rows taken straight from an employer's own process page | 3/1/0 |

**Employer process pages:**
- GitLab: [support engineer job family][gl-se], [infrastructure interview][gl-infra], [customer success management][gl-csm]
- Datadog: [candidate experience][dd-cx]
- Microsoft: [interview tips][ms-tips], [technical interviewing][ms-tech]
- Meta: [hiring process][meta-hire]
- Google: [SRE Workbook, non-abstract large system design][nalsd]
- Capital One: [what to expect during your interview][c1]
- Veeam: [platform engineer interview guide][veeam]
- Elastic: [how we hire][elastic]
- MongoDB: [preparing for a customer success interview][mdb-cs], [how to land a customer success role][mdb-cs2]
- Cockroach Labs: [open interview][crl]
- Fairfax County: [hiring process overview][ffx], [Enterprise IT Technician posting][ffx-post]
- Loudoun County: [hiring process guide][loudoun]
- Arlington County: [application tips and FAQ][arl]
- Virginia DHRM: [EDR ruling on interview questions][dhrm]

**Main candidate reports and prep pages**, roughly in order of how many rows cite them:
- Glassdoor: [Microsoft interviews][gd-ms], [Salesforce TSE][gd-sf], [MongoDB][gd-mdb], [Zendesk TSE][gd-zd], [Redis TSE][gd-redis], [Cloudflare TSE][gd-cf], [New Relic TAM][gd-nr], [Datadog TSE][dd-gd]
- Prepfully: [Google SRE guide][pf-gsre], [Google TAM questions][pf-gtamq], [Google TAM guide][pf-gtam], [Atlassian support engineer][pf-atl], [Microsoft support engineer][pf-ms], [Cloudflare TSE][pf-cf], [Elastic TAM][pf-etam], [Meta production engineer][pf-meta]
- Other vendors: [MeetAssist IT support (134 interviews, 2026)][meetassist], [hackajob DevOps guide][hackajob], [techinterview.org on Kubernetes][techint], [AmbitionBox Microsoft TSE][ab-ms], [mock QBR guide][qbr]
- Blind: [Apple SRE][bl-apl], [Meta production engineer][bl-meta]
- Reliability Whisperer: [Bloomberg][rw-bbg], [Meta E4][rw-meta], [Apple iCloud][rw-apl], [Etsy][rw-etsy], [Cisco ThousandEyes][rw-te], [state of SRE and DevOps interviews][rw-state]
- LeetCode Discuss: [Google SRE, Dublin 2026][lc-gdub], [Google L4 TSE][g-tse], [Meta E5][lc-meta5], [Meta intern][lc-metaint], [Meta network production engineer][lc-metanet], [Media.net SRE][lc-mn], [NVIDIA platform engineer][lc-nv]
- Others: [Aced, Google SRE][aced-g], [Datadog SRE onsite forum post][dd-sre], [1point3acres Meta PE thread][p3a-pe], [1point3acres Meta trend guide][p3a-meta], [Taro Capital One 2025-06][taro-c1a], [Taro Capital One 2025-01][taro-c1b], [Taro Verizon][taro-vz], [OpsVerse DevOps interview][opsverse]

Some sources are left out of this list because their links name a person; they are listed in the q-*.md files: a dev.to DevOps post, a Medium account of DevOps interview write-ups, a Medium post on a Google technical solutions consultant loop, and a hiring manager's blog. No link here goes to a repository of other candidates' take-home work.

[counts]: ../research_notes/Support%20infra%20question%20bank/02-counts.md
[method]: ../research_notes/Support%20infra%20question%20bank/00-method.md
[brief]: ../research_notes/Support%20infra%20question%20bank/01-map-and-fill-brief.md
[depth]: ../research_notes/Support%20infra%20question%20bank/depth-certs-and-postings.md
[q-sre]: ../research_notes/Support%20infra%20question%20bank/q-sre.md
[q-dev]: ../research_notes/Support%20infra%20question%20bank/q-devops-platform.md
[q-tsea]: ../research_notes/Support%20infra%20question%20bank/q-tse-api-devtools.md
[q-tsec]: ../research_notes/Support%20infra%20question%20bank/q-tse-cloud-vendors.md
[q-tsed]: ../research_notes/Support%20infra%20question%20bank/q-tse-data-observability.md
[q-tam]: ../research_notes/Support%20infra%20question%20bank/q-tam.md
[q-it]: ../research_notes/Support%20infra%20question%20bank/q-it-analyst-technician.md
[q-zh]: ../research_notes/Support%20infra%20question%20bank/q-chinese-sources.md
[m-sup]: ../research_notes/Support%20infra%20question%20bank/map-SUP.md
[m-linux]: ../research_notes/Support%20infra%20question%20bank/map-LINUX.md
[m-code]: ../research_notes/Support%20infra%20question%20bank/map-CODE.md
[m-devops]: ../research_notes/Support%20infra%20question%20bank/map-DEVOPS.md
[m-itdb]: ../research_notes/Support%20infra%20question%20bank/map-ITDB.md
[m-net]: ../research_notes/Support%20infra%20question%20bank/map-NET.md
[m-handed]: ../research_notes/Support%20infra%20question%20bank/map-HANDED.md
[r35]: 35-support-infra-verification-2026-12-23.md
[r43]: 43-amazon-question-gap-audit-2026-12-23.md
[gl-se]: https://handbook.gitlab.com/job-description-library/engineering/support-engineer/
[gl-hire]: https://handbook.gitlab.com/handbook/support/managers/hiring/
[gl-infra]: https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/
[gl-csm]: https://handbook.gitlab.com/job-description-library/sales/customer-success-management/
[dd-gd]: https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm
[dd-cx]: https://careers.datadoghq.com/candidate-experience
[dd-sre]: https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258
[ms-tips]: https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html
[ms-tech]: https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html
[g-tse]: https://leetcode.com/discuss/post/8115079/google-l4-technical-solution-engineer-in-fq4x/
[pf-gsre]: https://prepfully.com/interview-guides/google-site-reliability-engineer.md
[aced-g]: https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4
[lc-gdub]: https://leetcode.com/discuss/post/8301757/
[nalsd]: https://sre.google/workbook/non-abstract-design/
[meta-hire]: https://www.metacareers.com/hiring-process/
[bl-meta]: https://www.teamblind.com/post/meta-production-engineer-interview-vomvzbxg
[pf-meta]: https://prepfully.com/interview-guides/meta-production-engineer.md
[rw-meta]: https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview
[lc-meta5]: https://leetcode.com/discuss/post/6763822/
[lc-metaint]: https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/
[lc-metanet]: https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/
[p3a-meta]: https://www.1point3acres.com/interview/guides/meta-interview-trend-2026q4
[p3a-pe]: https://www.1point3acres.com/bbs/thread-1186327-1-1.html
[c1]: https://www.capitalonecareers.com/en/what-to-expect-during-your-capital-one-interview-students-101
[taro-c1a]: https://www.jointaro.com/interviews/companies/capital-one/experiences/senior-devops-engineer-mclean-va-june-1-2025-no-offer-positive-d09e0879/
[taro-c1b]: https://www.jointaro.com/interviews/companies/capital-one/experiences/senior-devops-engineer-united-states-january-7-2025-no-offer-neutral-11eae703/
[taro-vz]: https://www.jointaro.com/interviews/companies/verizon/experiences/network-devops-engineer-ashburn-virginia-march-11-2025-no-offer-neutral-d34ad137
[veeam]: https://careers.veeam.com/Platform-Engineer-Interview-Guide
[ffx]: https://www.fairfaxcounty.gov/hr/hiring-process-overview
[ffx-post]: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5450173
[ffx-gd]: https://www.glassdoor.com/Interview/Fairfax-County-Virginia-Interview-Questions-E253855.htm
[loudoun]: https://www.loudoun.gov/DocumentCenter/View/192800/Hiring-Process-FINAL?bidId=
[arl]: https://www.arlingtonva.us/Government/Careers/3-Job-Seeker-Resources/Application-Tips-and-Frequently-Asked-Questions-FAQs
[dhrm]: https://www.edrdecisions.dhrm.virginia.gov/RulingsList/FY%202025%20Rulings%20-%20October%202024%20-%20December%202024/11-24/2025-5779.pdf
[elastic]: https://www.elastic.co/careers/how-we-hire
[mdb-cs]: https://mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb
[mdb-cs2]: https://mongodb.com/blog/post/how-land-your-next-customer-success-role-mongodb
[pf-gtam]: https://prepfully.com/interview-guides/google-technical-account-manager.md
[pf-gtamq]: https://prepfully.com/interview-questions/google/technical-account-manager
[qbr]: https://csinsider.gitbook.io/csm-job-hunter-survival-guide/applying-and-interviewing/mastering-presentation-style-interviews
[crl]: https://www.cockroachlabs.com/careers/open-interview/
[bl-apl]: https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp
[rw-apl]: https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview
[rw-bbg]: https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview
[rw-etsy]: https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience
[rw-te]: https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production
[rw-state]: https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews
[lc-mn]: https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/
[lc-nv]: https://leetcode.com/discuss/post/8560520/nvidia-platform-engineer-interview-exper-kae0/
[hackajob]: https://hackajob.com/talent/technical-assessment/devops-engineer-interview-preparation-guide
[techint]: https://www.techinterview.org/post/3233477276/what-kubernetes-interviewers-actually-ask/
[pf-cf]: https://prepfully.com/interview-questions/cloudflare/technical-support-engineer
[pf-atl]: https://prepfully.com/interview-questions/atlassian/support-engineer
[pf-ms]: https://prepfully.com/interview-questions/microsoft/support-engineer
[pf-etam]: https://prepfully.com/interview-questions/elastic/technical-account-manager
[ab-ms]: https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/technical-support-engineer
[gd-cf]: https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm
[gd-ms]: https://www.glassdoor.com/Interview/Microsoft-Interview-Questions-E1651.htm
[gd-sf]: https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm
[gd-mdb]: https://www.glassdoor.com/Interview/MongoDB-Interview-Questions-E433703.htm
[gd-zd]: https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm
[gd-redis]: https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm
[gd-nr]: https://www.glassdoor.co.nz/Interview/New-Relic-Technical-Account-Manager-Interview-Questions-EI_IE461657.0,9_KO10,35.htm
[meetassist]: https://meetassist.io/interview-questions/it-support
[opsverse]: https://opsverse.hashnode.dev/my-devops-interview-experience-and-questions-2025

## 11. Review 2026-12-23

A second session checked this note and the site material behind it later the same day, trying to prove each claim wrong. Every claim it checked has a row, with its source and fix, in [findings.md](../research_notes/Support%20infra%20question%20bank%20review/findings.md). Not checked again: the five EC2 status check types, the sshd file mode rules, SYN retries from kernel 6.5 and Route 53 alias TTLs, which the coordinating session had checked, and the Amazon audit of [research/43][r43].

**Counts.**
- **852 facts** were checked against primary sources (AWS, Microsoft, Google, kernel docs and man pages, RFCs, Python, Docker, Kubernetes, Terraform, database and vendor docs) by 7 reviewers working in parallel: 688 Right, 51 Wrong, 10 Outdated, 89 Partly right, 11 Unsupported by their source, and 3 Not checkable (Glassdoor refused automated reading). **157 of the 164 that were not Right are fixed**, in every file where the same words stood. 7 are left, each with its reason.
- 67 more claims: where the chains appear (11 claims, 6 fixed), the site files of section 5 (7, all right), 30 row scores done again (29 agree), 11 tags and sheet entries (10 changed), and 8 counts and wordings of this note (6 fixed).
- **In all: 919 claims, 191 not right, 180 fixed, 11 left.**

**The corrections that matter most:**
1. **A full accept queue on Linux does not refuse new clients.** By default the kernel ignores the SYN or the final ACK, and the client sends it again, so clients see slow connects, not "connection refused". Fixed in 6 files.
2. **PostgreSQL row level security:** `FORCE ROW LEVEL SECURITY` binds only the table's owner. Superusers and roles with BYPASSRLS always skip the policies.
3. **systemd start limits:** with `RestartSec=5s`, the default limit (5 starts in 10 seconds) never trips, so a service that crashes at every start loops forever. The practice unit now sets `StartLimitIntervalSec=10min` and `StartLimitBurst=5`.
4. **Kubernetes image pull policy:** when none is set, Kubernetes picks `Always` for `:latest` or no tag, and `IfNotPresent` for any other tag or a digest.
5. **The December 2026 state:** the Kubernetes project recommends Gateway instead of Ingress, whose API is frozen, and the Ingress NGINX controller was retired in March 2026. Also, RFC 9846 (July 2026) replaced RFC 8446 for TLS 1.3, PowerShell 7 uses RemoteSigned on Windows clients and servers alike, and kube-proxy's ipvs mode has been deprecated since Kubernetes 1.35.

Smaller ones: the 48 TAM questions fall into four kinds, not three (18 of them are technical or product questions); Windows 11 needs firmware that is Secure Boot capable, not Secure Boot turned on; in the NALSD model answer, six servers go in three zones, not two, so that losing a zone still leaves the four the peak needs; and a Cloudflare 522 also means no data within 90 seconds after the connection opened.

**Where things appear.**
- The county IT sheet now holds what its interviews ask most. `network#usernet` and the Outlook and phishing blocks of `it-m365` are in Read on the subject `it-desk`. The subject `method` (troubleshooting out loud) is More on the panel round, and `project` (the resume walk-through) Less. "Upset or difficult users" (`angry`) and "Several tickets at once" (`reply`) moved to More.
- The `sup-scripts` cards moved into Read on the subject `scripts`.
- DevOps: `vpc` (More) and `hybrid` (Less) on "Kubernetes, pipelines and Terraform"; `tcp` to More and `open` (Less) on "Linux, networks and a broken system"; `devops#jenkins` and 2 coding quiz items to More. Software support: `monitoring`, Less unless the employer makes a monitoring product. Cloud support: `azure`, Less, for Azure support jobs. Two DHCP and `ipconfig` quiz items went to More for support.
- **"Only More important" now works on subject pages.** Study guide cards carried their tier only as a label in the heading, so the switch hid none of them. `site/sections.js` now tags each card.

**Gaps filled.** 9 follow-up rows on 7 topics, each from a page opened the same day: backup types (`db#backup`, 2 rows), whether a new EC2 instance is public (`network#subnet`), why peering and not a gateway (`network#peer`), a Route 53 record for one server (`network#eip`), inheritance and overriding (`web#code-cs`, 2 rows), the Lightning web component hooks (`se#sfdc`), and a written proxy with Python asyncio (`devops#sre-kv`). With 5 rows that other sessions' work of the same day answers, **the totals are now 460 Covered, 15 Shallow and 6 Missing**. Section 9 marks each change.

**Corrections to this note.** Section 2: the rule behind the year counts, and 30 "Not named" rows, not 29. Sections 4 and 8: `linux#commands` is the Linux guide's "Commands by question" list, not a topic. Section 6: the report counts of `sre-fleet` and `sre-kv`. Section 7: the GitLab, Datadog, Microsoft, Google, Meta, Capital One, NVIDIA, Fairfax and Arlington rows now say only what their sources say. Section 1, item 3, and section 9: Power Platform and 10 more rows are Covered.

**Left open.** 21 rows (section 9). Not built: a tested proxy and balancer exercise (SRE-89, SRE-90), an HTTP callout from Apex, "What is Java?", a self-scaling multi-tenant platform design and a grid exploration task.

**For the owner to decide.** One rule for product topics: `devops#ddagent` and `devops#newrelic` are More for DevOps on evidence from those vendors' own interviews only, while the Redis, MongoDB, Splunk, Azure VM and GitLab topics are Less. Also: whether "Automate a cloud task with Python" is More for DevOps, several More tags that rest on one report, and whether the 5 new support prompts should show for employers other than Amazon. All are listed in findings.md, section 6.3.
