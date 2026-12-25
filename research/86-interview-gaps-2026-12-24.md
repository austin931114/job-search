# What interviews ask and the study site does not answer yet (2026-12-24)

The owner asked what is still missing on the study site, above all questions that could come up in any interview, for every job. This note is the result. It is a list, not a change: nothing on the site was edited. The whole list is in `research_notes/Interview gaps/gaps.json`.

## Result

- 90% of the interview questions in the question bank that can be judged have a full answer on the site (7,028 of 7,834). A second reader who did not see the first verdicts agreed on 95% of a random sample of 480.
- 1008 gaps are left. **Asked twice or more** (two independent interview reports, or one report and three postings): 394. **Asked once, or named in postings:** 449. **Answer exists, but comes too late in a plan or is in no plan:** 88. **Rare**, without a report: 77. Another 72 entries are small additions: the site already carries a reader through the question.
- On 142 of the gaps the site has nothing. On 768 it has a part of the answer, and the field `missing` says which part it lacks.

| Job | Bank questions answered in full | Asked twice or more | Asked once or in postings | Too late in the plan | Rare | Small additions |
|---|---|---|---|---|---|---|
| Cloud support engineer (AWS) | 98% | 29 | 18 | 7 | 17 | 21 |
| IT technician | 93% | 21 | 31 | 4 | 5 | 2 |
| Support engineer | 96% | 39 | 70 | 10 | 15 | 12 |
| DevOps and SRE | 97% | 46 | 46 | 7 | 12 | 18 |
| Data center technician | 86% | 12 | 16 | 0 | 4 | 2 |
| Data center operations | 88% | 10 | 12 | 1 | 8 | 1 |
| Solutions engineer | 98% | 29 | 48 | 8 | 6 | 10 |
| Forward deployed engineer | 99% | 22 | 31 | 12 | 4 | 7 |
| Implementation and customer success | 98% | 18 | 53 | 6 | 6 | 6 |
| GTM engineer | 100% | 19 | 19 | 8 | 1 | 1 |
| Analytics and BI engineer | 94% | 17 | 30 | 7 | 5 | 5 |
| Data analyst | 94% | 34 | 36 | 3 | 8 | 4 |
| Data engineer | 98% | 27 | 37 | 7 | 4 | 7 |
| Data scientist | 93% | 47 | 29 | 2 | 4 | 3 |
| Machine learning engineer | 83% | 68 | 36 | 3 | 4 | 12 |
| AI engineer | 93% | 70 | 56 | 12 | 8 | 22 |
| Software engineer | 80% | 143 | 95 | 11 | 4 | 36 |
| Business and revenue operations | 95% | 27 | 38 | 5 | 4 | 1 |
| Project controls | 97% | 3 | 9 | 0 | 2 | 2 |
| Program and project manager | 94% | 33 | 40 | 4 | 6 | 5 |
| Procurement | 92% | 21 | 21 | 2 | 4 | 0 |
| Logistics and supply planning | 94% | 17 | 12 | 2 | 4 | 1 |
| Industrial engineer | 97% | 16 | 19 | 1 | 2 | 0 |
| Data center capacity | 83% | 11 | 14 | 3 | 2 | 0 |
| First calls and offers, any job | not counted | 4 | 8 | 0 | 2 | 4 |
| Network engineer (no plan yet) | not counted | 35 | 25 | 1 | 4 | 1 |

A gap that belongs to several jobs counts in each of them.

## The most asked gaps of each job

In brackets: the number of independent interview reports. A gap stands only under the first job that has it.

- **Cloud support engineer (AWS):** Kubernetes storage: volume, claim, storage class and scaling (11); Write Terraform or CloudFormation for one EC2 server (9); Azure Key Vault in pipelines and Pods, after rotation (8); Terraform provisioners, data sources, locals and dynamic blocks (8); Secure a Kubernetes cluster and its apps (7); How Pods reach each other across nodes (7); BGP faults: a flapping neighbor, a missing route (5); Landing zone: AWS accounts and guardrails (4); Design the network for a new office (4); Choosing an EC2 instance family, and Graviton (4); Azure Backup and Site Recovery, and a crashed VM (4); Traffic between VLANs, and a trunk mismatch (3); Harden a Linux server and its SSH access (3); Autoscaling on a queue, and a jumping Pod count (3); Azure storage: kinds, copies and access tiers (3); Profile a live process, down to the code (3); Azure App Service: plan, and 502 or 503 (3); Active Directory servers: special roles and failed replication (3); A cloud server was broken into: first hour (2); Azure: which load balancer, NSG or Azure Firewall (2); Bring a file server to AWS while people work (2); Reverse only part of a linked list (2); When an EC2 Auto Scaling group adds servers (2); TLS 1.2 against TLS 1.3, and forward secrecy (2); Private links between several clouds (2); One Linux user cannot log in: the account (2); Move or share an AMI: Region, account, encryption (2); A package in our builds was hijacked (1); First checks when an Oracle database has a problem (1).
- **IT technician:** The same ticket again and again (4); Diversity, inclusion and belonging in your work (4); The whole office network is down (4); Kinds of firewall, and upgrading a pair (3); Zero trust access, and how it replaces a VPN (3); Watch switches and routers: SNMP, syslog, flow data (2); Office Wi-Fi fails in one part of the building (2); A line from a carrier is down (2); Someone wants a permanent admin password (privileged access) (2); Set up or re-image a computer (2); Private information you see while helping a user (2); Data rules in Microsoft 365: labels, retention, loss prevention (2).
- **Support engineer:** Spanning tree in depth, and a loop (8); Server-side, static or client-side rendering: the choice (7); How Java manages memory and garbage collection (6); Selling through partners and resellers (3); Quality of service (QoS) for voice and video (3); Anomalies, and the normal form of a given table (3); How a company proxy checks encrypted traffic (3); Read a heap dump and a garbage collection log (3); Kinds of VPN: IPsec, SSL, policy-based, route-based (2); Snowflake: caches, clones and transient tables (2); The part of your job you like least (2); Malware or ransomware on a user's computer (2).
- **DevOps and SRE:** Prometheus and Grafana: the parts and first dashboard (4); Admission control: stop an unsafe Pod (4); SonarQube, the quality gate and scans in a pipeline (4); Git branching strategy: trunk-based or long branches (4); Virtual machines on demand: host, fast start, resume (4); What is inside a Helm chart, and writing one (3); Change network devices by code (3); Jenkins in practice: Jenkinsfile, multibranch, triggers, agents (3); Canary release inside Kubernetes (3); Metrics at scale: storing and thinning out numbers (3); Toil: what to automate, and when it pays (2); Service mesh: what it does, when to use (2).
- **Data center technician:** Basic computer terms for a technician (4); Kinds of network cable and when to use each (3); Spine and leaf network with equal paths (ECMP) (3); The stock count does not match the system (2); Set up 2,000 servers and switches in five days (2); Dark fiber or lit service (2); Two cables as one link: LACP and vPC (2); Liquid-cooled racks: how they work, and a leak (1).
- **Data center operations:** Read and draw a single-line diagram (4); Find and repair broken machines automatically (2); Pumps, motors and variable frequency drives (1); Daily rounds and running a shift (1); Three-phase power: delta and wye (1); How building automation controls the cooling (1); Design a data center from a one-line request (1); How chilled water is distributed (1).
- **Solutions engineer:** Your own view of AI and its safety (5); Explore a data set you have never seen (4); Total cost of ownership, worked out aloud (3); SD-WAN for branch offices (3); Repeat a training run, and track experiments (3); Judgment test: gifts and harassment (3); GitOps: move a release from staging to production (2); Who can see which Salesforce record (2); Mask personal data, and put it back afterwards (2); A pipeline from our own data center to cloud (2); The mock cold call (2); One feature for a finance and an operations chief (2).
- **Forward deployed engineer:** Build a small spreadsheet with formulas (6); Review a written design document (4); Write and test a skill for an agent (4); An AI system that reviews pull requests (4); Find and fix a CSS fault in the browser (3); Turn a sales call into a follow-up email (3); Forecast for a new product with no history (3); React: routes, parameters and protected pages (3); JavaScript: compare and copy nested objects (3); Capacity of a server fleet: stranded vCPUs or GPUs (2); Who may be contacted: the check before any outreach (2); Change a whole codebase with AI agents (2).
- **Implementation and customer success:** Group exercise with other candidates (6); Prove a rebuilt pipeline is right, then switch (3); Agile Manifesto, hardening sprint and gold plating (3); Story points: size a story, and points against days (2); The morning inbox of a project manager (2); Follow an HL7 v2 message that got lost (1); Home task: dashboards, three alerts and a review (1); A Salesforce flow fails, and flow or approval (1); XML: well-formed, valid, and the schema (XSD) (1).
- **GTM engineer:** Write the first cold email and the next steps (5); Build an account research agent that may find nothing (4); Which new market to enter first (4); From a company name to a checked work email (2); Qualified leads: the agreement between marketing and sales (2); Rule, AI or person in a sales workflow (2); Which system wins when customer data disagrees (2); Inherited CRM mess: what to build first (2); Split a growth budget between several options (2); Build, buy, keep or retire a tool (1); From quote to invoice: prices, discount approval, handoff (1); Choose the first sales process for AI (1).
- **Analytics and BI engineer:** Causal effect without a test: matching, synthetic control, cutoff (3); PySpark tasks to type (3); Microsoft Fabric: warehouse, lakehouse and the other parts (3); Tableau parameters, also in a move to Power BI (3); A smaller A/B test with earlier data (CUPED) (3); Iceberg against Hive tables, and its upkeep (2); Power Query: merge, append, join kinds, reference (2); Median and percentiles in SQL (2); Qlik: loads, set analysis and section access (2); Build a system that answers questions with SQL (2); Tableau, Looker or Power BI: which one, and why (2); Data lineage: trace a number back, a change forward (1).
- **Data analyst:** Estimate a number with no data (6); What drives profit and margin (4); Counting chances: at least one, exactly k, waiting time (4); Which ad channel brings extra sales (marketing mix) (3); Should we raise the price, and how to test (3); Forecast many series with a model, and test it (3); Bootstrap interval and permutation test, in code (3); The in-stock rate falls: find the cause (2); Payment fraud rules: write, test, watch and retire (2); Split a gap to plan: volume, price, mix (2); Who should get the coupon? Uplift (2); Segment customers, and prove the groups are useful (2).
- **Data engineer:** Inside MySQL: pages, buffer pool and two logs (5); Flink or Spark, and releasing a job with state (3); A fast store for live dashboards: ClickHouse, Druid, Pinot (3); Why Kafka is fast (3); Lambda, Glue, Step Functions or managed Airflow (2); Data as it was known on that day (2); Choose good training data from a huge pile (2); Pickling in Python (2); When a Spark broadcast or a cache hurts (2); Top K in a stream when memory is short (2); Remove repeated events: how far back to look (2); Airflow, Dagster or Prefect (1).
- **Data scientist:** Random picks: weighted, fair, and from a stream (6); CNN in detail: shapes, weights, pooling and code (6); Rank ads: chance, bid, auction and budget (5); Bayesian or frequentist: two ways to read a test (4); K-nearest neighbors as a model (4); Predict a price, and measure how far off (4); Predict an arrival or delivery time (4); Dropout and batch normalization: training against use (4); Set prices that change with demand (4); Difference in differences in code, with many periods (3); Search for good settings (hyperparameter tuning) (3); Gaussian mixture model and EM (3).
- **Machine learning engineer:** One transformer block from start to end (8); Paths and longest distance in a tree (8); Present and defend your own research (7); Multi-head attention in code, then a KV cache (6); Shortest path when the graph is hidden (5); Follow objects and predict paths for a self-driving car (4); Columns and positions in a tree (4); Plan and execute, checking the plan, reflection (4); How a tokenizer works (byte pair encoding) (4); Sparse matrices: store and multiply them (4); Boxes in pictures: overlap, double boxes, and mAP (3); Picture networks: segmentation and detection (U-Net, YOLO) (3).
- **AI engineer:** React: share state, with props, Context or Redux (18); Grid search from many cells at once (9); Java streams, lambdas and functional interfaces (8); Vector databases by name: Qdrant, Milvus, Redis (7); Build sign-up and login for an API (7); Java locks: synchronized, volatile, thread states, ThreadLocal (5); One place for errors in an API, with Spring (5); How Redis works inside: thread, eviction, skip list (5); MVCC: how readers and writers do not block (4); An evaluation and tracing platform for many agent teams (3); The main families of language models (3); The life of an insurance claim, for an agent (3).
- **Software engineer:** TypeScript: type or interface (14); React: class components and the lifecycle (12); C# in depth: async and await, using, LINQ (12); JavaScript basics: equality, spread, array methods (8); Java collections: which one, and how inside (7); MVC, and Django's version of it (MTV) (7); Front-end performance: page metrics, smaller bundles, long lists (7); JavaScript: this, call, apply, bind, arrow functions (6); JavaScript: currying (6); Java keywords: final, super, access levels, static main (6); Live prices for many open screens at once (6); Use the sorted order of a search tree (6); Largest rectangle and other harder stack puzzles (6); LFU cache: evict the entry used least often (6); Why indexes are B-trees, and B-tree against B+ tree (6); Domain-driven design, CQRS and event sourcing (5); Spring annotations: Component, Service, Bean, PathVariable, RequestParam (5); Best time to buy and sell (5); A live game between several players (5); Match buy and sell orders in code (5); Java: Error or Exception, throw or throws (5); Sums over a range: running totals and Fenwick tree (5); Inside the Go garbage collector (5); Elevator in code: steps and car choice (5); Fewest jumps to the end of a list (4); Small geometry: overlapping rectangles, parallel lines (4); Where Spring Boot takes its settings from (4); Simple sorts and quicksort by hand (4); Write your own middleware in Django or Express (4); Insert, delete, random pick in constant time (4).
- **Business and revenue operations:** When a team needs a new process (2); Scrum or Kanban: which one, and why (2); Marketplace supply and demand, city by city (2); The data contradicts business sense (2); What a system error cost, and if fixing pays (2); Surveys: clear questions, low response and weighting (1).
- **Project controls:** Building permits and inspections in the plan (1); Quantity takeoff from drawings (1); Constructability review (1).
- **Program and project manager:** A supplier that keeps performing badly (6); Quarterly planning for several teams, and SAFe PI Planning (4); Check a new supplier and bring it on board (3); Start Scrum with a new or resisting team (3); What a Scrum Master does, pillars and values (3); Was the project a success, and who checks later (3); OKRs (objectives and key results) in a large program (2); Design a service that makes unique IDs (2); How to grow the number of active users (2); A pipeline for street photos (Google Street View) (2); What makes a strong project manager (2); How do you fit into a startup? (1).
- **Procurement:** Root cause and corrective action on a line (4); SAP for a planner: screens and item settings (4); Process FMEA and control plan (3); Share out stock when there is not enough (3); Process capability: Cp and Cpk (2); Bill of lading, commercial invoice and packing list (2); Is a supplier ready for mass production (PPAP) (2); All suppliers of a material in one country (2); Clear to build and the coverage report (1); Find suppliers in an unknown market (1); A design change hits stock, open orders and tooling (1); Can you trust the gauge? Gauge R&R (1).
- **Logistics and supply planning:** Safety against output on the floor (2); How much to build next month: master schedule (1); Reorder point, order quantity, or minimum and maximum (1); A schedule as an optimization problem (1).
- **Industrial engineer:** How would you make this part? (3); Set up a designed experiment (3); Basic mechanics: beams, stiffness, bolts (3); Reading a drawing: GD&T and tolerance stack-up (2); Set up a control chart and react to signals (2); Lean ideas by name, and a kaizen event (2); How many parts to test or inspect (2); Cutting breakdowns and changeover time (1).
- **Data center capacity:** Plan network capacity: links, ports and growth (1).
- **Network engineer (no plan yet):** MPLS and private lines between sites (4); VXLAN and EVPN in a data center (3); Six TCP flags, with PSH and URG (3); OSPF neighbors that get stuck, and IS-IS (2); Keep guests, office and machines apart on one network (2); Multicast: IGMP and PIM (2); An IP phone does not register (2); A risky change on a live router (1); Who may join the network: 802.1X and RADIUS (1); Peering, transit and internet exchanges (1); What is in an IPv6 packet (1); Map and document a network that has no drawing (1).

## Answers that a plan shows too late, or never

"Too late" means: not among the first 100 questions of the technical round, although reports or postings of that job ask for it.

- Metrics for a RAG system (14 reports, 1 postings): aieng#r-metrics; ai-eng plan: tech place 155, final place 160, test place 122.
- Several agents: when, and how they work together (11 reports, 2 postings): aieng#a-multi; job ai-eng: place 165 (tech), 131 (final), 114 (test), 85 (recruiter, marked later).
- Database copies and scaling in the software plan (10 reports, 0 postings): db#scaledb, swe: in no round (db#lag only at tech place 170).
- Guardrails, and when the person can step back (9 reports, 3 postings): design#guardrails; ai-eng plan: tech place 211, final place 196 (test place 16).
- The context window is full (8 reports, 1 postings): aieng#a-context; job ai-eng: place 178 (tech), 183 (final), 128 (test), 179 (recruiter).
- Kafka is too late in the data engineer plan (7 reports, 5 postings): dataeng#kafka; job data-eng: place 106 (tech), 120 (final), 142 (test), 80 (recruiter).
- Temperature, top-p and top-k (7 reports, 0 postings): aieng#b-sampling: ai-eng place 164 (tech), 166 (final), 139 (online test), 130 (recruiter).
- DDL and DML; DELETE, TRUNCATE and DROP (6 reports, 0 postings): databases guide drill, "DELETE, TRUNCATE or DROP?" and "DDL or DML?"; the full question sup-ch-db is not in the data-analyst plan, and in swe at 316 (tech) and 279 (final), in data-eng at 198 (tech) and 222 (final).
- Helm and Kubernetes Secrets, earlier in the plan (5 reports, 16 postings): devops#helm (devops tech place 184, final 177), devops#config (devops tech place 185, final 178).
- Network basics are missing from the solutions plan (5 reports, 3 postings): network#layers, network#tls, network#dns; job solutions, round tech: none of the three is in the list, the nearest is network#open at place 263.
- A Kubernetes Service that fails, in the AWS plan (5 reports, 2 postings): devops#svc, aws-support tech plan place 255.
- Rewrite a vague or double question before the search (5 reports, 0 postings): aieng#r-query; ai-eng plan: tech place 185, final place 181, test place 153.
- Logic puzzles for business analysts (5 reports, 0 postings): coding#riddles: in no list of bizops or data-analyst (swe has it: test 54, tech 245).
- The agent picks the wrong tool (4 reports, 8 postings): aieng#a-pick; plan of ai-eng: place 202 in tech, 191 in final, 134 in test (fde has it at 18 and 27).
- Single sign-on fault, earlier in the plans (4 reports, 4 postings): web#sso, support: place 113 of the technical round (103 in the final round); implementation: 163 (123 in the final round); it-gov: 196.
- Monitoring your own service, in the software plan (4 reports, 3 postings): devops#signals, swe tech plan place 330.
- PDFs with scans and tables, for RAG (4 reports, 1 postings): aieng#r-parse; ai-eng plan: tech place 200, final place 190, test place 159.
- Old and conflicting documents in RAG (4 reports, 0 postings): aieng#r-fresh; ai-eng tech place 213, final 198, test 165, recruiter 204.
- Git comes too late in the software engineer's plan (4 reports, 0 postings): devops#git (swe tech place 95, final 132), devops#conflict (swe tech place 128, final 159); devops#gitsync is in no round of swe.
- SQL injection, XSS and CSRF, asked of a developer (4 reports, 0 postings): web#web-attacks (table and follow-up in the longer text), swe: place 101 of the technical round (134 in the final round).
- Quota, number of sellers and territories come too late (3 reports, 94 postings): revops#capacity; job bizops: place 144 (tech), 148 (final), 157 (test), 163 (recruiter).
- Test and release a change to a data pipeline (3 reports, 8 postings): bi#code (with bi#dbt); data-eng and analytics-eng: in no round.
- Upgrade a cluster without downtime (3 reports, 5 postings): devops#drain; job devops: place 236 (tech), 233 (final). Short parts of it in sup-dep-eks: place 16 (tech), 28 (final).
- Test the model that grades the answers (3 reports, 2 postings): aieng#e-judge; ai-eng: place 143 in tech, 155 in final.
- Spark is missing in two plans (3 reports, 2 postings): dataeng#spark and sup-spark; in no round of the plans data-sci and fde.
- Estimate the effort and price of a proposal (3 reports, 2 postings): pm-planning (long text): place 12 in the pm tech plan, place 286 in the implementation tech plan, not in the solutions plan at all.
- Batching requests for a GPU, higher in the plan (3 reports, 1 postings): aieng#d-gpu: place 110 of the tech round and 149 of the test round for ml-eng, and not in its final round.
- Fraud score answers come too late for data scientists (3 reports, 1 postings): ghr-score-bands, ghr-ks-gini, ghr-retro-study; data-sci plan: tech 168, 169, 194, final 193, 194, 212.
- Design a service that makes videos from text (3 reports, 0 postings): aieng#d-docs (follow-up on video generation): tech round place 220 for ai-eng, 190 for ml-eng, 229 for swe; coding#service is at 45 for ai-eng, 167 for ml-eng, 220 for swe.
- gRPC next to REST, and on Kubernetes (3 reports, 0 postings): live site: web#web-styles, follow-up "When would you choose gRPC?"; Pod part in the devops practice list (k8s) and quiz k8s-16. Job devops: web#web-styles is not in its plan at all (swe tech: place 80).
- The other 58 are in the data file (`"class":"plan"`).

## How it was done

- **One state of the site for everybody.** A script wrote everything that the site has into text files: questions with follow-ups and longer texts, quiz questions, tasks, cases, words, and the plans of all jobs. All agents searched the same files, first from 20:15 and then from 21:36, because other work went on the site in the meantime.
- **Finding, from five sides.** The 8,602 reported questions of the question bank, each read next to the answer it leads to. Each job, against new reports and postings. Kinds of interviews, such as coding, design, the final loop, tests, first calls and offers. The postings behind the 125 application cards. And simulated interviews and public question lists, to see what the first four had overlooked.
- **Joining.** 1,680 findings became 1,139 entries. 72 more were dropped as doubles or as too special.
- **Two checks for each entry, by two agents.** One tried to show that the site has the answer already, with a quote. The other tried to show that nobody asks it: it opened the sources, looked for more reports and postings, and compared the short answer with an official page. Gaps that new texts had closed by 21:36 were taken out.
- **One rule for all.** "Asked twice or more" needs two independent reports, or one report and three postings. "Asked once or in postings" needs one report, or postings that name it. A gap without any evidence was dropped.

- **A strict audit of 300 entries**, among them a random sample of 60 and all AWS entries that have a report. In the random sample no gap was wrong, 13 were only small additions, 11 had weaker evidence than claimed, and all 56 short answers that could be checked were right. The audit moved small additions to a class of their own (`small`) and corrected the counts of reports.

## Limits

- The strict audit stopped at 300 entries, because the weekly usage limit was reached. In the data file, `audited` says which entries it covers. Of the entries that it moved out of "asked twice or more", most were small additions: about one in four. Expect the same among the entries without an audit.
- 11 entries (ids that start with `W-`) come from a web research run on what is new since July 2026. One agent wrote them and nobody checked them a second time. Two of them, on liquid-cooled racks and on DC power in the rack, have no answer yet.

- The bank and the searches see only what people publish. Areas with few public reports, such as the Deployment and the Web and Mobile interviews of AWS support, can hold questions that nobody has written about. There the list rests on postings and on the documentation of the services.
- Web search had a limit of 1,000 searches for all agents together, and it was used up early. After that the agents opened pages directly. Reddit refuses automated readers, and Glassdoor shows only short summaries.
- About a quarter of the links are question pages of one site, PracHub. Its questions come from candidates, but it doesn't always say from which round.
- The number of postings is a count of words in saved postings, so it says that a subject is part of the work, not that it is asked.
- A short answer marked `unsure` was not found on an official page. It needs a source before it goes on the site.

## Before somebody builds from this list

- Search the site first. Other sessions add to it, so a gap may be closed by the time you read this.
- Most gaps need only a follow-up or a paragraph in an answer that exists. The field `where` names that answer, and `how_to_close` says what to add.
- The field `answer` is a checked draft and not a finished text. The rules of `AGENTS.md` for new texts still hold: a topic, a source, a second reader, and the scripts and tests after it.
