# Reported interview questions: technical support engineers at database, data platform and observability vendors (2024 to 2026)

Written 2026-12-23. ID prefix TSED-. Tags and table format follow `00-method.md`.

Every question below is a paraphrase. Online tests and take-homes are recorded only as "a test happened, on this topic". No recruiter, interviewer or candidate names.

## 1. Scope, search queries, and what was blocked

### Scope

- Roles: technical support engineer, support engineer, technical services engineer (MongoDB), technical solutions engineer (Datadog, Databricks), cloud support engineer (Snowflake), customer operations engineer (Cloudera), product support.
- Employers searched: Datadog, Snowflake, MongoDB, Elastic, Yugabyte, SingleStore, Cockroach Labs, Databricks, Confluent, ClickHouse, Redis, Couchbase, Neo4j, New Relic, Splunk, Grafana Labs, Dynatrace, PagerDuty, Sumo Logic, Teradata, Cloudera. Amazon and AWS left out on purpose.
- Main table: 60 questions dated 2024-01 to 2026-12 (57 from candidate reports, 3 from prep vendors). A separate table holds 53 older, undated or off-role items that do not count.

### Search queries used (web search)

- MongoDB technical services engineer interview questions
- Datadog technical solutions engineer interview questions
- Elastic support engineer interview experience
- Snowflake technical support engineer interview experience
- Snowflake cloud support engineer interview questions 2025
- Confluent technical support engineer interview questions Kafka
- Databricks technical solutions engineer interview questions spark
- Cockroach Labs technical support engineer interview
- reddit MongoDB technical services engineer interview
- reddit Datadog technical support engineer interview troubleshooting round
- Datadog Technical Support Engineer interview hackerrank SQL bash agent 2025
- MongoDB Technical Services Engineer interview 2025 replica set index questions
- medium "technical services engineer" MongoDB interview experience
- Elastic support engineer interview Elasticsearch shards cluster health question glassdoor 2025
- MongoDB blog technical services engineer interview tips preparing
- Datadog careers blog technical solutions engineer support team interview process
- Cockroach Labs blog support engineering team hiring interview
- Elastic "how we hire" support engineer interview stages
- Redis technical support engineer interview questions
- ClickHouse support engineer interview experience questions
- New Relic technical support engineer interview questions
- Splunk technical support engineer interview questions 2024
- Grafana Labs support engineer interview process questions
- Dynatrace product specialist support engineer interview questions
- "interviewed at Datadog" 2025 "Technical Support Engineer" question
- "interviewed at MongoDB" 2025 "Technical Services Engineer"
- "interviewed at New Relic" 2024 OR 2025 "Technical Support Engineer"
- "interviewed at Confluent" 2025 OR 2026 "Technical Support Engineer"
- prepfully Datadog technical support engineer interview questions
- "technical support engineer" interview Snowflake OR MongoDB OR Datadog medium.com experience 2024
- Couchbase technical support engineer interview questions
- PagerDuty support engineer interview questions glassdoor
- Cloudera customer operations engineer interview questions
- Teradata customer support engineer interview questions 2024 2025
- Sumo Logic technical support engineer interview questions
- SingleStore OR Yugabyte OR Neo4j support engineer interview questions glassdoor
- "interviewed at Databricks" 2025 "Technical Solutions Engineer" spark questions
- "interviewed at Snowflake" 2025 "Support Engineer" questions SQL
- "interviewed at Redis" 2025 "Support Engineer" questions
- "interviewed at Elastic" 2025 "Support Engineer" questions
- Datadog TSE interview pair troubleshooting experience reddit (Glassdoor excluded)
- support engineer interview Snowflake OR Databricks OR MongoDB reddit cscareerquestions technical round (Glassdoor excluded)
- leetcode discuss technical solutions engineer Databricks interview experience
- youtube "technical support engineer" interview MongoDB OR Datadog OR Elastic OR Snowflake experience 2025
- "technical services engineer" MongoDB interview blog my experience

AmbitionBox role pages were read directly in the built-in browser (no search engine): Redis Labs, MongoDB (all roles and Technical Service Engineer), Datadog TSE, Confluent TSE, Snowflake (all roles and Senior Cloud Support Engineer), Databricks (TSE and TSE 2), New Relic, Splunk TSE, Couchbase TSE, Elastic Support Engineer, Cloudera.

### What was blocked or thin

- **Glassdoor:** WebFetch returned 403. In the browser it showed a sign-in wall, so the tab was closed. Two other Glassdoor hosts (`static.glassdoor.at`, `api.glassdoor.com`) failed their safety check because of rate limits. Every Glassdoor row is therefore "snippet": it comes from the search engine's summary of result snippets, not from the review page itself. The summaries did not always tie a question to one review link. In those cases the Source column gives the role page where the question appears.
- **AmbitionBox:** WebFetch returned 403, but the built-in browser read it without signing in. Those rows are "browser".
- **Other blocks:** NodeFlair (Elastic support page) returned 403. CleverPrep and Dataford returned 429. Prepfully is behind a sign-in, so only its description was seen.
- **Blind:** Two posts were read in full. One, from September 2024, asks for tips before a MongoDB senior TSE technical round and has no replies. The other is tagged Microsoft, not Snowflake. Neither has questions.
- **Reddit, Medium, YouTube, LeetCode:** No support-engineer reports for these employers turned up. The results were all developer or data engineer content.
- **Search budget:** The shared web search budget ran out partway through. Splunk, Confluent and MongoDB follow-up searches planned for the end were not run. A further session could fill those gaps.

## 2. Main question table, 2024 to 2026 (counted)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSED-01 | Online test task: write an SQL query and a Bash script (topics only) | Technical Support Engineer II (Paris) | Datadog | assessment | 2025-03 | glassdoor | [Datadog TSE II interviews](https://www.glassdoor.ca/Interview/Datadog-Technical-Support-Engineer-II-Interview-Questions-EI_IE762009.0,7_KO8,37.htm) | snippet | db-sql, code-script |
| TSED-02 | Online test task: install Docker and the Datadog Agent on a VM, then do configuration tasks from the docs | Technical Support Engineer II (Paris) | Datadog | assessment | 2025-03 | glassdoor | [Datadog TSE II interviews](https://www.glassdoor.ca/Interview/Datadog-Technical-Support-Engineer-II-Interview-Questions-EI_IE762009.0,7_KO8,37.htm) | snippet | product, docker |
| TSED-03 | Pair troubleshooting: fix a broken Agent integration (one case used the PostgreSQL integration), five problems in all | Technical Support Engineer (New York) | Datadog | hands-on | 2024-09 | glassdoor | [Datadog TSE interviews](https://www.glassdoor.ca/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm) | snippet | product, ts-method, obs |
| TSED-04 | Live role play: interviewer acts as a customer with a problem now; ask questions and use the docs provided | Technical Support Engineer (Seoul) | Datadog | hands-on | 2026-02 | glassdoor | [Datadog TSE interviews](https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm) | snippet | cust-roleplay, ts-method, product |
| TSED-05 | How would you write a reply to a support ticket? | Technical Support Engineer (Seoul) | Datadog | unknown | 2026-02 | glassdoor | [Datadog TSE interviews](https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm) | snippet | cust-roleplay |
| TSED-06 | Tell me about a hard project you got through with little support | Technical Support Engineer | Datadog | behavioral | 2024-11 | glassdoor | [Datadog review](https://www.glassdoor.co.in/Interview/Datadog-Interview-E762009-RVW97247107.htm) | snippet | beh-story |
| TSED-07 | How would you handle a frustrated customer on a live call? | Technical Support Engineer (New York) | Datadog | behavioral | 2024-06 | glassdoor | [Datadog TSE interviews](https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm) | snippet | cust-angry |
| TSED-08 | How do you troubleshoot? Describe your method | Technical Support Engineer | Datadog | unknown | 2025-04 | other | [AmbitionBox Datadog TSE](https://www.ambitionbox.com/interviews/datadog-interview-questions/technical-support-engineer) | browser | ts-method |
| TSED-09 | Tell me about your project | Technical Support Engineer | Datadog | unknown | 2025-04 | other | [AmbitionBox Datadog TSE](https://www.ambitionbox.com/interviews/datadog-interview-questions/technical-support-engineer) | browser | beh-resume |
| TSED-10 | How would you optimize a slow database? | Technical Services Engineer (Sydney) | MongoDB | technical | 2025-03 | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | db-trouble |
| TSED-11 | Walk through your Linux and Oracle DBA experience | Technical Services Engineer (Sydney) | MongoDB | technical | 2025-03 | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | beh-resume, linux-cmd |
| TSED-12 | Questions on your troubleshooting method | Technical Services Engineer (Sydney) | MongoDB | technical | 2025-03 | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | ts-method |
| TSED-13 | Questions on indexing | Technical Services Engineer (Sydney) | MongoDB | technical | 2025-03 | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | db-trouble, product |
| TSED-14 | What is the difference between a Kubernetes pod and a VM? | Support Engineer | Elastic | unknown | 2024-07 | glassdoor | [Elastic Support Engineer interviews](https://www.glassdoor.co.uk/Interview/Elastic-Support-Engineer-Interview-Questions-EI_IE751551.0,7_KO8,24.htm) | snippet | k8s |
| TSED-15 | Describe a difficult moment in your last support job and how you handled it | Support Engineer (Bucharest) | Elastic | unknown | 2026-03 | glassdoor | [Elastic Support Engineer interviews](https://www.glassdoor.co.uk/Interview/Elastic-Support-Engineer-Interview-Questions-EI_IE751551.0,7_KO8,24.htm) | snippet | beh-story |
| TSED-16 | Medium to hard SQL problems in the style of LeetCode and HackerRank | Cloud Support Engineer (Dublin, CA) | Snowflake | technical | 2024 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW86457883.htm) | snippet | db-sql |
| TSED-17 | OLAP versus OLTP | Cloud Support Engineer | Snowflake | technical | 2024 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW87694935.htm) | snippet | other:olap-oltp |
| TSED-18 | Questions on the Snowflake platform and its database | Cloud Support Engineer | Snowflake | technical | 2024 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW87694935.htm) | snippet | product |
| TSED-19 | Snowflake ETL and ELT processes, and how strong your SQL is | Cloud Support Engineer | Snowflake | technical | 2024 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW88076205.htm) | snippet | other:etl, product |
| TSED-20 | HackerRank round with medium SQL questions | Support Engineer (Dublin) | Snowflake | assessment | 2025-05 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW100896135.htm) | snippet | db-sql |
| TSED-21 | Hiring manager questions drawn from your resume | Support Engineer (Dublin) | Snowflake | hiring manager | 2025-05 | glassdoor | [Snowflake review](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW100896135.htm) | snippet | beh-resume |
| TSED-22 | TCP/IP questions | Senior Support Engineer | Snowflake | technical | 2025-10 | glassdoor | [Snowflake review](https://www.glassdoor.com.au/Interview/Snowflake-Interview-E928471-RVW103483587.htm) | snippet | net-tcp |
| TSED-23 | Cloud services questions | Senior Support Engineer | Snowflake | technical | 2025-10 | glassdoor | [Snowflake review](https://www.glassdoor.com.au/Interview/Snowflake-Interview-E928471-RVW103483587.htm) | snippet | other:cloud-basics |
| TSED-24 | Explain a difficult situation or issue you handled at a past job | Senior Cloud Support Engineer | Snowflake | unknown | 2025-03 | other | [AmbitionBox Snowflake SCSE](https://www.ambitionbox.com/interviews/snowflake-interview-questions/senior-cloud-support-engineer) | browser | beh-story |
| TSED-25 | Customer advocacy: how you speak up for the customer | Senior Cloud Support Engineer | Snowflake | unknown | 2025-03 | other | [AmbitionBox Snowflake SCSE](https://www.ambitionbox.com/interviews/snowflake-interview-questions/senior-cloud-support-engineer) | browser | other:cust-advocacy |
| TSED-26 | Technical knowledge and troubleshooting skills tied to the job description | Senior Cloud Support Engineer | Snowflake | unknown | 2025-03 | other | [AmbitionBox Snowflake SCSE](https://www.ambitionbox.com/interviews/snowflake-interview-questions/senior-cloud-support-engineer) | browser | ts-method, beh-resume |
| TSED-27 | What happens when you open a site like google.com, and how does DNS resolution work? | Technical Support Engineer | Confluent | technical | 2026-08 | other | [AmbitionBox Confluent TSE](https://www.ambitionbox.com/interviews/confluent-interview-questions/technical-support-engineer) | browser | net-url, net-dns |
| TSED-28 | How do you check that a service is running on a given port? | Technical Support Engineer | Confluent | technical | 2026-08 | other | [AmbitionBox Confluent TSE](https://www.ambitionbox.com/interviews/confluent-interview-questions/technical-support-engineer) | browser | net-tools, linux-cmd |
| TSED-29 | Follow-up: which commands check reachability, such as ping and telnet? | Technical Support Engineer | Confluent | technical | 2026-08 | other | [AmbitionBox Confluent TSE](https://www.ambitionbox.com/interviews/confluent-interview-questions/technical-support-engineer) | browser | net-tools |
| TSED-30 | Shared-screen session with many Ansible questions | Technical Support Engineer | Confluent | hands-on | 2026-06 | glassdoor | [Confluent review](https://www.glassdoor.co.uk/Interview/Confluent-Interview-E1048428-RVW104312469.htm) | snippet | config-mgmt |
| TSED-31 | Explain how traceroute works | Technical Solutions Engineer 2 | Databricks | technical | 2024-06 | other | [AmbitionBox Databricks TSE 2](https://www.ambitionbox.com/interviews/databricks-interview-questions/technical-solutions-engineer-2) | browser | net-tools |
| TSED-32 | Follow-up: what is ICMP, and how does traceroute use it? | Technical Solutions Engineer 2 | Databricks | technical | 2024-06 | other | [AmbitionBox Databricks TSE 2](https://www.ambitionbox.com/interviews/databricks-interview-questions/technical-solutions-engineer-2) | browser | net-tools, net-osi |
| TSED-33 | Spark and Hive partitioning | Technical Solutions Engineer (Bengaluru) | Databricks | technical | 2025-01 | glassdoor | [Databricks review](https://www.glassdoor.co.in/Interview/Databricks-Interview-E954734-RVW97951406.htm) | snippet | product, scale |
| TSED-34 | Spark architecture and performance tuning | Technical Solutions Engineer (Bengaluru) | Databricks | technical | 2025-01 | glassdoor | [Databricks review](https://www.glassdoor.co.in/Interview/Databricks-Interview-E954734-RVW97951406.htm) | snippet | product, scale |
| TSED-35 | Take-home: set up the New Relic agent in a demo project (topic only) | Technical Support Engineer (Bengaluru) | New Relic | take-home | 2024 | glassdoor | [New Relic TSE interviews](https://api.glassdoor.com/Interview/New-Relic-Technical-Support-Engineer-Interview-Questions-EI_IE461657.0,9_KO10,36.htm) | snippet | product, obs |
| TSED-36 | Tell me what Docker does | Technical Support Engineer | New Relic | technical | 2025-04 | glassdoor | [New Relic review](https://www.glassdoor.ie/Interview/New-Relic-Interview-E461657-RVW96604163.htm) | snippet | docker |
| TSED-37 | Basic features of the JavaScript language | Technical Support Engineer | New Relic | technical | 2025-04 | glassdoor | [New Relic review](https://www.glassdoor.ie/Interview/New-Relic-Interview-E461657-RVW96604163.htm) | snippet | other:javascript |
| TSED-38 | How do you handle a difficult customer? | Technical Support Engineer | New Relic | behavioral | 2025 | glassdoor | [New Relic TSE interviews](https://api.glassdoor.com/Interview/New-Relic-Technical-Support-Engineer-Interview-Questions-EI_IE461657.0,9_KO10,36.htm) | snippet | cust-angry |
| TSED-39 | Why would the contents of a file not be ingested? | Senior Technical Support Engineer | Splunk | technical | 2024-07 | glassdoor | [Splunk Senior TSE interviews](https://www.glassdoor.ca/Interview/Splunk-Senior-Technical-Support-Engineer-Interview-Questions-EI_IE117313.0,6_KO7,40.htm) | snippet | product, linux-logs, ts-method |
| TSED-40 | Networking questions | Technical Support Engineer | Splunk | technical | 2024-10 | glassdoor | [Splunk review](https://www.glassdoor.ca/Interview/Splunk-Interview-E117313-RVW70123889.htm) | snippet | net-tcp |
| TSED-41 | Linux commands | Technical Support Engineer | Splunk | technical | 2024-10 | glassdoor | [Splunk review](https://www.glassdoor.ca/Interview/Splunk-Interview-E117313-RVW70123889.htm) | snippet | linux-cmd |
| TSED-42 | Scenario-based troubleshooting questions | Technical Support Engineer | Splunk | technical | 2024-10 | glassdoor | [Splunk review](https://www.glassdoor.ca/Interview/Splunk-Interview-E117313-RVW70123889.htm) | snippet | ts-method |
| TSED-43 | Exercise: SSH into a test server and work with Linux commands | Technical Support Engineer | PagerDuty | hands-on | 2025 | glassdoor | [PagerDuty review](https://www.glassdoor.co.in/Interview/PagerDuty-Interview-E704466-RVW94770765.htm) | snippet | linux-ssh, linux-cmd |
| TSED-44 | How does AOF persistence (backup) work? | Technical Support Engineer | Redis | final | 2025-04 | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | product |
| TSED-45 | How does high availability work in Redis? | Technical Support Engineer | Redis | final | 2025-04 | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | product, db-dist |
| TSED-46 | How does Redis clustering work? | Technical Support Engineer | Redis | final | 2025-04 | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | product, db-dist |
| TSED-47 | Why is one data type better than another for a case? Interviewer keeps digging deeper | Technical Support Engineer | Redis | final | 2025-04 | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | product |
| TSED-48 | Lab task: set up a lab and share the results (topic only) | Technical Support Engineer | Redis | take-home | 2024-10 | other | [AmbitionBox Redis Labs](https://www.ambitionbox.com/interviews/redis-labs-interview-questions) | browser | product |
| TSED-49 | Questions on your projects and role | Technical Support Engineer | Redis | technical | 2024-10 | other | [AmbitionBox Redis Labs](https://www.ambitionbox.com/interviews/redis-labs-interview-questions) | browser | beh-resume |
| TSED-50 | Basic DevOps questions, asked in two rounds | Technical Support Engineer | Redis | technical | 2024-10 | other | [AmbitionBox Redis Labs](https://www.ambitionbox.com/interviews/redis-labs-interview-questions) | browser | other:devops-basics |
| TSED-51 | Time complexity questions | Technical Support Engineer | Redis | technical | 2024-10 | other | [AmbitionBox Redis Labs](https://www.ambitionbox.com/interviews/redis-labs-interview-questions) | browser | code-algo |
| TSED-52 | Discussion of WebNFS exposed on a public website, where the candidate disagreed with the interviewer | Technical Support Engineer, level 3 | Redis | technical | 2025-06 | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | security |
| TSED-53 | Three technical rounds on cloud, Docker and Kubernetes | Technical Support Engineer (Bengaluru) | Couchbase | technical | 2024 | glassdoor | [Couchbase review](https://www.glassdoor.co.uk/Interview/Couchbase-Interview-E612274-RVW87210288.htm) | snippet | docker, k8s |
| TSED-54 | Questions based on your resume | Technical Support Engineer | Couchbase | technical | 2024-11 | other | [AmbitionBox Couchbase TSE](https://www.ambitionbox.com/interviews/couchbase-interview-questions/technical-support-engineer) | browser | beh-resume |
| TSED-55 | Linux networking performance | Technical Support Engineer | Couchbase | technical | 2024-11 | other | [AmbitionBox Couchbase TSE](https://www.ambitionbox.com/interviews/couchbase-interview-questions/technical-support-engineer) | browser | linux-perf, net-tcp |
| TSED-56 | Database basics and core concepts | Technical Support Engineer | Couchbase | technical | 2024-10 | other | [AmbitionBox Couchbase TSE](https://www.ambitionbox.com/interviews/couchbase-interview-questions/technical-support-engineer) | browser | db-sql |
| TSED-57 | Linux and networking concepts | Technical Support Engineer | Couchbase | technical | 2024-10 | other | [AmbitionBox Couchbase TSE](https://www.ambitionbox.com/interviews/couchbase-interview-questions/technical-support-engineer) | browser | linux-cmd, net-tcp |
| TSED-58 | Describe a complex technical issue you resolved and how you approached it | Support Engineer | Snowflake | behavioral | 2025-12 | vendor | [CleverPrep Snowflake support engineer](https://www.cleverprep.com/companies/snowflake/support-engineer) | snippet | beh-story |
| TSED-59 | SQL query analysis and optimization | Support Engineer | Snowflake | technical | 2025-12 | vendor | [CleverPrep Snowflake support engineer](https://www.cleverprep.com/companies/snowflake/support-engineer) | snippet | db-trouble, db-sql |
| TSED-60 | Live troubleshooting: an engineer plays the client while another scores your questions, debugging and calming the client | Customer Success Engineer | Datadog | final | 2026 | vendor | [Dataford Datadog CSE guide](https://dataford.io/interview-guides/datadog/customer-success-engineer) | snippet | cust-roleplay, ts-method |

Notes on the main table:

- **Datadog Seoul rows (TSED-04, TSED-05):** The February 2026 date is solid for TSED-05. TSED-04 is matched to the same Seoul report through a second snippet, so treat its date as likely, not certain.
- **Elastic rows:** One search summary dated TSED-14 to July 2024. A later summary said its date was unclear. Likewise, one summary placed TSED-15 in the March 2026 Bucharest report and another gave no date. Both rows are kept, with this caveat.
- **Redis TSED-44 to TSED-47:** These come from one April 2025 report. It described the final rounds as covering AOF, HA, clustering and data types.
- **Undated interview, dated posting:** For AmbitionBox rows the date is when the report was posted. TSED-27 to TSED-29 were posted 2026-08 about an interview before 2025-08. TSED-48 to TSED-51 were posted 2024-10 about an interview before 2023-10. TSED-08 and TSED-09 were posted 2025-04 about an interview before 2024-04.
- **Source caveat:** Glassdoor review links (RVW) are the ones the search engine returned for that summary. Where a summary drew on several reviews, the link may point to a sibling review on the same role page.

## 3. Older, undated or off-role items (not counted)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSED-O01 | You try to connect to a MongoDB cluster from the command line and cannot. How do you troubleshoot? | Technical Services Engineer | MongoDB | technical | undated | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | product, net-tools, ts-method |
| TSED-O02 | How would you troubleshoot network issues? | Technical Services Engineer | MongoDB | technical | undated | glassdoor | same | snippet | ts-method, net-tools |
| TSED-O03 | What is your experience with VMs, and what is memory ballooning? | Technical Services Engineer | MongoDB | technical | 2020 | glassdoor | [MongoDB review](https://www.glassdoor.com/Interview/MongoDB-Interview-E433703-RVW77396361.htm) | snippet | other:virtualization, beh-resume |
| TSED-O04 | Your AWS experience; have you ever added storage to a cluster? | Technical Services Engineer | MongoDB | technical | 2020 | glassdoor | same | snippet | cloud-aws, linux-disk |
| TSED-O05 | TCP versus UDP, plus DHCP and DNS | Technical Services Engineer (Sydney) | MongoDB | technical | 2017 | glassdoor | [MongoDB TSE interviews](https://www.glassdoor.ca/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm) | snippet | net-tcp, net-dhcp, net-dns |
| TSED-O06 | Case study on diagnosing database performance | Technical Service Engineer | MongoDB | technical | 2023-03 | other | [AmbitionBox MongoDB TSE](https://www.ambitionbox.com/interviews/mongodb-interview-questions/technical-service-engineer) | browser | db-trouble, ts-method |
| TSED-O07 | Case study on database internals and troubleshooting | Technical Service Engineer | MongoDB | technical | 2023-03 | other | same | browser | db-trouble, product |
| TSED-O08 | Scripting basics in Bash or Python, whichever is on your resume | Technical Service Engineer | MongoDB | coding | 2023-03 | other | same | browser | code-script |
| TSED-O09 | Operating system internals: transparent huge pages, swappiness, memory management | Technical Service Engineer | MongoDB | technical | 2023-03 | other | same | browser | linux-internals, linux-perf |
| TSED-O10 | Linux: find a process; check connectivity between two Java processes on different machines | Technical Support Engineer | Confluent | technical | undated | glassdoor | [Confluent TSE interviews](https://www.glassdoor.com.au/Interview/Confluent-Technical-Support-Engineer-Interview-Questions-EI_IE1048428.0,9_KO10,36.htm) | snippet | linux-proc, net-tools |
| TSED-O11 | A Java code snippet and the JVM, Kubernetes, Linux performance troubleshooting and networking | Technical Support Engineer | Confluent | technical | undated | glassdoor | same | snippet | other:jvm, k8s, linux-perf |
| TSED-O12 | Live debugging of Kafka problems; a separate round on Java code debugging and triage | Technical Support Engineer | Confluent | final | 2018 | glassdoor | same | snippet | product, other:jvm |
| TSED-O13 | What commonly makes a Docker container exit seconds after it starts? | Solutions Engineer or TSE (unclear) | Datadog | technical | undated | glassdoor | [Datadog TSE interviews](https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm) | snippet | docker |
| TSED-O14 | A 100-minute test with three questions: SQL, Bash and the Datadog Agent (topics only) | Technical Support Engineer | Datadog | assessment | undated | glassdoor | same | snippet | db-sql, code-script, product |
| TSED-O15 | Explain Spark internals and how Spark scales with data volume | Technical Solutions Engineer | Databricks | technical | undated | glassdoor | [Databricks Sr TSE interviews](https://www.glassdoor.co.in/Interview/Databricks-Sr-Technical-Solutions-Engineer-Interview-Questions-EI_IE954734.0,10_KO11,42.htm) | snippet | product, scale |
| TSED-O16 | JVM troubleshooting questions | Technical Solutions Engineer | Databricks | technical | undated | glassdoor | same | snippet | other:jvm |
| TSED-O17 | Spark assignment in a notebook, in Scala or Python (topic only) | Technical Solutions Engineer | Databricks | take-home | undated | glassdoor | same | snippet | product, code-script |
| TSED-O18 | Questions on networking, operating systems and cloud | Databricks role, not stated | Databricks | technical | undated | glassdoor | same | snippet | net-tcp, linux-cmd |
| TSED-O19 | A customer's New Relic agent seems to send no data after they deploy their app. What do you do? | Technical Support Engineer (Atlanta) | New Relic | technical | 2020 | glassdoor | [New Relic TSE interviews](https://api.glassdoor.com/Interview/New-Relic-Technical-Support-Engineer-Interview-Questions-EI_IE461657.0,9_KO10,36.htm) | snippet | product, obs, ts-method |
| TSED-O20 | How does DNS work? | Technical Support Engineer | New Relic | technical | undated | glassdoor | same | snippet | net-dns |
| TSED-O21 | What are some bash commands you use? | Technical Support Engineer | New Relic | technical | undated | glassdoor | same | snippet | linux-cmd |
| TSED-O22 | Prioritize: a minor issue for a large client versus a major outage for a small client | Technical Support Engineer | New Relic | behavioral | undated | glassdoor | same | snippet | cust-priority |
| TSED-O23 | Use the APM product on your own app, then answer a mock support ticket about it (topic only) | Technical Support Engineer | New Relic | take-home | undated | glassdoor | same | snippet | product, cust-roleplay |
| TSED-O24 | How would you troubleshoot a slow database? | Technical Support Engineer | New Relic | technical | undated | glassdoor | same | snippet | db-trouble |
| TSED-O25 | Why New Relic, and why technical support? | Technical Support Engineer | New Relic | recruiter | undated | glassdoor | same | snippet | beh-why |
| TSED-O26 | Walk through an issue you solved from start to finish, with server, IP and network questions | Technical Support Engineer | Splunk | technical | undated | glassdoor | [Splunk Senior TSE interviews](https://www.glassdoor.ca/Interview/Splunk-Senior-Technical-Support-Engineer-Interview-Questions-EI_IE117313.0,6_KO7,40.htm) | snippet | beh-story, net-tcp |
| TSED-O27 | Basic Linux commands and basic Python questions | Technical Support Engineer | Splunk | technical | undated | glassdoor | same | snippet | linux-cmd, code-script |
| TSED-O28 | Take-home that took over 40 hours with tutorials (topic only) | Technical Support Engineer | Splunk | take-home | undated | glassdoor | same | snippet | product |
| TSED-O29 | Write a script that creates users through the PagerDuty API (topic only) | Technical Support Engineer | PagerDuty | coding | 2017 and later | glassdoor | [PagerDuty interviews](https://www.glassdoor.co.uk/Interview/PagerDuty-Interview-Questions-E704466.htm) | snippet | api, code-script |
| TSED-O30 | Customer scenarios that test how concisely you write | Technical Support Engineer | PagerDuty | unknown | undated | glassdoor | same | snippet | cust-roleplay |
| TSED-O31 | What is an API, and how can developers use one with PagerDuty? | Technical Support Specialist | PagerDuty | unknown | undated | glassdoor | same | snippet | api |
| TSED-O32 | How did you deal with an upset customer? | Technical Support Specialist | PagerDuty | behavioral | undated | glassdoor | same | snippet | cust-angry |
| TSED-O33 | Six-hour technical assignment done in one sitting (topic only) | Technical Support Engineer | Redis | take-home | undated | glassdoor | [Redis TSE interviews](https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm) | snippet | product |
| TSED-O34 | Phone screen on basic troubleshooting, Linux basics, networking and Java code libraries | Technical Support Engineer | Dynatrace | phone screen | undated (2018 to 2024) | glassdoor | [Dynatrace TSE interviews](https://clear.glassdoor.nl/Interview/Dynatrace-Technical-Support-Engineer-Interview-Questions-EI_IE309684.0,9_KO10,36.htm) | snippet | ts-method, linux-cmd, net-tcp |
| TSED-O35 | HTTP request and response questions; port numbers | Product Specialist | Dynatrace | technical | undated | glassdoor | [Dynatrace review](https://www.glassdoor.co.in/Interview/Dynatrace-Interview-E309684-RVW63045097.htm) | snippet | net-http |
| TSED-O36 | How does the JVM work, and how does Java handle strings? | Product Specialist | Dynatrace | technical | undated | glassdoor | same | snippet | other:jvm |
| TSED-O37 | Give a 20-minute demo of a Dynatrace demo app to four interviewers | Product Specialist | Dynatrace | final | undated | glassdoor | same | snippet | tam-present, product |
| TSED-O38 | What is the difference between sudo and su? | Customer Operations Engineer | Cloudera | technical | 2013 to 2022 | glassdoor | [Cloudera COE interviews](https://www.glassdoor.co.in/Interview/Cloudera-Customer-Operations-Engineer-Interview-Questions-EI_IE360671.0,8_KO9,37.htm) | snippet | linux-perms |
| TSED-O39 | Compare Hive and Impala, and draw the Impala architecture | Customer Operations Engineer | Cloudera | technical | 2013 to 2022 | glassdoor | same | snippet | product |
| TSED-O40 | You run a web server and a customer says the website does not work. How do you fix it? | Customer Operations Engineer | Cloudera | technical | 2013 to 2022 | glassdoor | same | snippet | ts-method, net-http |
| TSED-O41 | JVM slowness, tuning and GC analysis; Linux slowness and high CPU | Customer Operations Engineer | Cloudera | technical | 2013 to 2022 | glassdoor | same | snippet | other:jvm, linux-perf |
| TSED-O42 | LDAP connectivity problems and SSL problems | Customer Operations Engineer | Cloudera | technical | 2013 to 2022 | glassdoor | same | snippet | auth, net-tls |
| TSED-O43 | Take-home with three support questions on SQL and CockroachDB issues (topic only) | Technical Support Engineer | Cockroach Labs | take-home | 2020 | glassdoor | [Cockroach Labs TSE interviews](https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm) | snippet | db-sql, product |
| TSED-O44 | Sample support tickets and unfamiliar scenarios worked through with the interviewer | Support Engineer | SingleStore | technical | 2017 to 2023 | glassdoor | [SingleStore Support Engineer interviews](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm) | snippet | cust-roleplay, cust-unknown |
| TSED-O45 | Live interview on servers provided to you, to show your skills | Support Engineer | SingleStore | hands-on | 2017 to 2023 | glassdoor | same | snippet | linux-cmd, db-trouble |
| TSED-O46 | What is your experience with distributed systems? Why technical support? | Support Engineer | SingleStore | unknown | 2017 to 2023 | glassdoor | same | snippet | db-dist, beh-why |
| TSED-O47 | Cloud platforms, Terraform and Kubernetes | Cloud Support Engineer (Ontario) | Couchbase | technical | 2022-09 | glassdoor | [Couchbase Cloud Support interviews](https://clear.glassdoor.nl/Interview/Couchbase-Cloud-Support-Engineer-Interview-Questions-EI_IE612274.0,9_KO10,32.htm) | snippet | iac, k8s |
| TSED-O48 | A round on computer science and Java concepts | Senior Technical Support Engineer | Couchbase | technical | 2020 | glassdoor | [Couchbase review](https://www.glassdoor.ca/Interview/Couchbase-Interview-E612274-RVW31436901.htm) | snippet | code-algo |
| TSED-O49 | Handling difficult customers, leadership and teamwork | Cloud Support Engineer (Mexico City) | Teradata | behavioral | 2023-06 | glassdoor | [Teradata interviews](https://www2.glassdoor.com.au/Interview/Teradata-Interview-Questions-E14638.htm) | snippet | cust-angry, beh-story |
| TSED-O50 | Why would someone pick Grafana Cloud when Grafana OSS is free? | Solutions Engineer (not support) | Grafana Labs | unknown | undated | glassdoor | [Grafana Labs review](https://www.glassdoor.com/Interview/Grafana-Labs-Interview-E2300269-RVW75924813.htm) | snippet | product, beh-why |
| TSED-O51 | One-on-one role play with a customer, and a take-home to set up Grafana | Solutions Engineer (not support) | Grafana Labs | hands-on | undated | glassdoor | same | snippet | cust-roleplay, product |
| TSED-O52 | An open source library has a vulnerability: how do you defend? | Role not stated (Washington, DC) | Elastic | unknown | 2025 | glassdoor | [Elastic interviews](https://www.glassdoor.co.uk/Interview/Elastic-Support-Engineer-Interview-Questions-EI_IE751551.0,7_KO8,24.htm) | snippet | security |
| TSED-O53 | Why do you want to be a solutions engineer at Cloudera? | Solution Engineer (likely presales) | Cloudera | unknown | 2024-11 | other | [AmbitionBox Cloudera SE](https://www.ambitionbox.com/interviews/cloudera-interview-questions/solution-engineer) | browser | beh-why |

TSED-O52 and TSED-O53 are dated within 2024 to 2026 but sit outside the main table. TSED-O52's role was not stated, and TSED-O53's role is probably presales.

## 4. Counts (main table, 60 questions)

### By source type

| Source type | Count | Share |
|---|---|---|
| glassdoor | 39 | 65% |
| other (AmbitionBox) | 18 | 30% |
| vendor (CleverPrep 2, Dataford 1) | 3 | 5% |
| employer, reddit, blind, medium, youtube, leetcode | 0 | 0% |

Vendor rows make up 5%, under the one-third cap. Employer pages added process facts (section 6) but no questions.

### By employer

| Employer | Count |
|---|---|
| Snowflake | 13 (2 vendor) |
| Datadog | 10 (1 vendor) |
| Redis | 9 |
| Couchbase | 5 |
| MongoDB | 4 |
| Confluent | 4 |
| Databricks | 4 |
| New Relic | 4 |
| Splunk | 4 |
| Elastic | 2 |
| PagerDuty | 1 |
| Yugabyte, SingleStore, Cockroach Labs, ClickHouse, Neo4j, Grafana Labs, Dynatrace, Sumo Logic, Teradata, Cloudera | 0 in 2024 to 2026 |

### By round

| Round | Count |
|---|---|
| technical | 33 |
| unknown | 8 |
| final | 5 |
| hands-on | 4 |
| behavioral | 4 |
| assessment | 3 |
| take-home | 2 |
| hiring manager | 1 |
| recruiter, phone screen, coding, panel | 0 |

### By topic tag (a row can carry several tags)

| Tag | Count | Rows |
|---|---|---|
| product | 15 | 02, 03, 04, 13, 18, 19, 33, 34, 35, 39, 44, 45, 46, 47, 48 |
| ts-method | 8 | 03, 04, 08, 12, 26, 39, 42, 60 |
| beh-resume | 6 | 09, 11, 21, 26, 49, 54 |
| db-sql | 5 | 01, 16, 20, 56, 59 |
| linux-cmd | 5 | 11, 28, 41, 43, 57 |
| net-tcp | 4 | 22, 40, 55, 57 |
| net-tools | 4 | 28, 29, 31, 32 |
| beh-story | 4 | 06, 15, 24, 58 |
| cust-roleplay | 3 | 04, 05, 60 |
| db-trouble | 3 | 10, 13, 59 |
| docker | 3 | 02, 36, 53 |
| cust-angry | 2 | 07, 38 |
| obs | 2 | 03, 35 |
| scale | 2 | 33, 34 |
| db-dist | 2 | 45, 46 |
| k8s | 2 | 14, 53 |
| code-script, net-url, net-dns, net-osi, config-mgmt, linux-logs, linux-ssh, linux-perf, code-algo, security | 1 each | 01; 27; 27; 32; 30; 39; 43; 55; 51; 52 |
| other:olap-oltp, other:etl, other:cloud-basics, other:cust-advocacy, other:javascript, other:devops-basics | 1 each | 17; 19; 23; 25; 37; 50 |

By area: product questions lead (15). Then come Linux and networking basics (5 linux-cmd, 4 net-tcp, 4 net-tools, plus single dns, url, osi, ssh and perf rows: 18 tag uses in all), support craft (ts-method, cust-roleplay, cust-angry, advocacy: 14), behavioral and resume (10), and SQL and databases (5 db-sql, 3 db-trouble, 2 db-dist).

## 5. Depth notes: the 8 most frequent tags

The reports seldom list follow-ups. Where they do, the chains are below. Candidates often name only a topic ("Linux commands", "networking"), so how deep it went is usually unknown. Where the depth is unknown, this says so.

### product (15)

- **Datadog, from setup to a broken integration (TSED-02, TSED-03, TSED-04):** The online test has candidates install Docker and the Agent on a VM and follow the docs for further tasks (2025-03). Reviewers say graders expect the docs to be followed closely. The final round in New York (2024-09) was pair troubleshooting of an Agent integration, five problems, one of them the PostgreSQL integration. In Seoul (2026-02) the troubleshooting was a role play: the interviewer is a customer with a live problem, the candidate asks questions, and documentation is allowed. Chain: install the Agent, configure an integration, find why it reports nothing, explain the fix to the "customer". Depth: practical rather than theory. One reviewer said the pair troubleshooting decides the result.
- **Redis, persistence to clustering (TSED-44 to TSED-47, 2025-04):** The questions went AOF backup, then HA, then clustering, then why one data type suits a case better. The candidate's advice was to dig deeper on each, which suggests the interviewer pushes past the definition to trade-offs. A level 3 candidate (2025-06) said the questions centered on advanced Redis scenarios.
- **Databricks, Spark from structure to tuning (TSED-33, TSED-34, 2025-01):** The chain ran Spark architecture, then Spark and Hive partitioning, then performance tuning. Undated rows add Spark internals and how they scale with data volume (TSED-O15), how spill works (a Specialist Solutions Architect report), and JVM troubleshooting (TSED-O16). Glassdoor's TSE page describes deep technical sessions of about 60 to 90 minutes.
- **Snowflake (TSED-18, TSED-19):** Questions on the platform and its database, and on ETL and ELT. Depth unknown.
- **Splunk (TSED-39, 2024-07):** One ingestion question: why are a file's contents not being ingested? The likely next steps (forwarder, inputs, permissions, the internal logs) are not in the report.
- **MongoDB (TSED-13):** Indexing questions in a 2025-03 report; depth unknown. The 2023 AmbitionBox report (TSED-O06 to TSED-O09) shows how deep MongoDB can go: two case studies on database performance diagnosis and internals, then a round on OS internals (transparent huge pages, swappiness, memory management).

### ts-method (8)

- Datadog asks it directly: "How do you troubleshoot?" (TSED-08). Then the hands-on rounds test it live (TSED-03, TSED-04). The Dataford guide (TSED-60, vendor) says the live session scores your questions, your debugging and how you calm the client. It also advises saying aloud what you check, why, and what you will do next.
- MongoDB (TSED-12), Splunk (TSED-42) and Snowflake (TSED-26) list "troubleshooting method" or "scenario-based questions" with no detail. A 2023 senior Snowflake report, outside the window, describes technical interviews on how the candidate would troubleshoot issues customers raise.
- Chain seen in the reports: describe your method, then a scenario, then a live exercise where you use it. Depth: judged on process and questioning, not on reaching the fix.

### beh-resume (6)

- Resume questions appear at Datadog, MongoDB, Snowflake, Redis and Couchbase (TSED-09, TSED-11, TSED-21, TSED-26, TSED-49, TSED-54). A 2020 MongoDB report, outside the window, shows where it can lead: the interview flowed from the resume into technical questions, such as memory ballooning for someone who listed VMs, and adding storage to a cluster for someone who listed AWS (TSED-O03, TSED-O04). The Sydney 2025 report did the same with the candidate's Oracle DBA background (TSED-11).
- Depth: anything on the resume can become a technical probe. The reports do not show how many levels down it went.

### db-sql (5)

- Snowflake's SQL is the hardest reported: medium to hard problems like LeetCode and HackerRank (TSED-16, 2024), and medium SQL in a HackerRank round (TSED-20, 2025-05). A Dublin report of unknown date mentions a pair coding round on SQL.
- Datadog's online test includes one SQL task (TSED-01). Couchbase asked database basics (TSED-56). CleverPrep (vendor) adds SQL query analysis and optimization for Snowflake (TSED-59).
- Chain: none reported beyond "write the query". Depth: medium to hard query writing at Snowflake, basic elsewhere.

### linux-cmd (5)

- **Confluent (TSED-28):** "How do you check a service is running on a port?" then "Which commands check reachability, such as ping and telnet?" (TSED-29).
- **PagerDuty (TSED-43, 2025):** Hands-on: SSH into a test server and use Linux commands.
- **Splunk (TSED-41) and Couchbase (TSED-57):** List "Linux commands" or "Linux concepts" without detail.
- Chain: command recall, then using it on a live box (PagerDuty), then OS internals at the deep end (MongoDB 2023: THP, swappiness). Depth: from basic to kernel tuning, depending on the employer.

### net-tcp (4)

- Snowflake senior support (2025-10): TCP/IP questions (TSED-22). Couchbase (2024-11): Linux networking performance (TSED-55), which goes past basics toward kernel and TCP tuning. Splunk (TSED-40) and Couchbase (TSED-57): "networking" without detail. Older MongoDB report: TCP versus UDP, then DHCP and DNS (TSED-O05).
- Depth: mostly basics. Couchbase's "networking performance" is the only sign of depth.

### net-tools (4)

- **Databricks (2024-06), a two-step chain:** "Explain how traceroute works" (TSED-31), then "What is ICMP and how does traceroute use it?" (TSED-32). The second step needs TTL expiry and ICMP time-exceeded messages. Those were the only two questions in that one-on-one round, so the round tested this one area in depth.
- **Confluent, a four-step chain (posted 2026-08):** What happens when you open google.com (TSED-27), then how DNS resolution works, then how to check a service on a port (TSED-28), then which commands check reachability (TSED-29). This chain goes from a concept down to the commands a support engineer runs.

### beh-story (4)

- The stories asked for: a hard project with little support (Datadog, TSED-06), a difficult moment in your last support job (Elastic, TSED-15), and a difficult issue you handled (Snowflake, TSED-24). CleverPrep lists a complex technical issue you resolved (TSED-58, vendor).
- Next to these sit the customer questions: a frustrated customer on a live call (Datadog, TSED-07), a difficult customer (New Relic, TSED-38), and customer advocacy (Snowflake, TSED-25).
- Chain: none reported. The stories asked for most often are a hard technical problem and a hard customer.

### Also worth noting: cust-roleplay (3)

- Written replies are tested at Datadog: "How would you write a reply to a ticket?" (TSED-05). Older reports show the same at New Relic (a mock support ticket, TSED-O23) and PagerDuty (concise writing in customer scenarios, TSED-O30).

## 6. Process facts (rounds, length, format)

### Employer pages

- **Elastic, "How we hire" (no date on page; read 2026-12-23):** Recruiter screen of 30 minutes. Department interviews of 45 to 90 minutes, possibly several, with peers, the hiring manager and leaders. For some roles, a panel presentation of 45 to 90 minutes with role-played scenarios and product demos. For some roles, a technical assessment of 60 to 90 minutes: an online skills test, a technical deep dive on products and architecture, or a timed, proctored coding exercise. Elastic allows AI for organizing thoughts or polishing a resume, but misrepresenting yourself can disqualify you. The page has nothing specific to support. [Elastic How we hire](https://www.elastic.co/careers/how-we-hire)
- **Elastic blog:** Describes the support engineer as part customer service, part detective, who finds the root cause of strange problems in tickets. Read only through a search snippet. [Elastic culture: spotlight on support](https://www.elastic.co/blog/culture-spotlight-on-support)
- **Cockroach Labs, open interview page (2026 footer):**
  - A recruiter phone screen of 30 minutes, which can lead to a take-home or a technical phone interview.
  - A first phone interview of 30 to 60 minutes; technical calls use CoderPad. Some processes add a take-home of about 1 to 2 hours before it.
  - Four to five exercise-based team interviews held online.
  - A hiring committee in which each member decides independently, then at least two reference calls.
  - Engineering roles get coding and system design. Non-technical roles get job simulations such as case studies or presentations.
  - The page has nothing specific to support. [Cockroach Labs open interview](https://www.cockroachlabs.com/careers/open-interview/)
- **Databricks, field engineering interview prep PDF (April 2025):** This covers the Solutions Architect role, not technical solutions engineers (support):
  - Steps: recruiter screen (30 minutes), hiring manager (1 hour), technical screen (1 hour), coding assignment in Python or Scala data frames, panel of 2 to 3 one-hour interviews, presentation (1 hour), references.
  - The technical screen covers storage (warehouses and lakes), data pipelines, scaling, cloud architecture and working with customers.
  - [Databricks field engineering interview prep](https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf)
- **MongoDB blog (2022, updated 2023):** Describes TSE work: cases from the support portal by severity, calls for critical issues, named-customer engineers, and internal tools and knowledge base articles. The career path runs from TSE to senior, team lead and staff. It says nothing about hiring. [MongoDB technical services team](https://www.mongodb.com/blog/post/solving-complex-technical-challenges-mongodbs-technical-services-team)
- **MongoDB recruiting posts:** One is for consulting engineers (2021) and one is a general engineering post. They advise researching the company and asking the recruiter what to expect, since content varies by team. Neither covers TSE. Read only through search snippets. [Consulting engineer interview post](https://mongodb.com/company/blog/culture/recruiting-tips/preparing-your-consulting-engineer-interview-mongodb)
- **Grafana Labs careers page (search snippet):** Describes a practical, role-relevant exercise (a coding task, presentation or take-home) without trick questions. [Grafana careers](https://grafana.com/careers/)

### Candidate reports by employer

- **Datadog TSE:**
  - Usual order: recruiter screen, hiring manager, HackerRank take-home, then a final loop of a behavioral round with support team members and a pair troubleshooting round on an Agent integration. That final loop was in person in New York in 2024-09.
  - A 2026 report: a 90-minute HackerRank test, a 1-hour pair troubleshooting session and a 30-minute director interview.
  - Dublin 2024: 2 hours once the test starts. An undated report: 100 minutes, 3 questions (SQL, Bash, Agent).
  - Mexico City (undated): a Zoom call with a technical solutions manager on background, then a timed three-problem take-home.
  - Denver 2024-07: three rounds.
  - Processes ran 2 to 4 weeks. Some candidates were ghosted after the final stage.
  - (Glassdoor snippets)
- **Elastic Support Engineer:** 2 weeks (2024-07, applied online), 2 months (2024-09), 2 weeks through a recruiter (Bucharest, 2026-03, no offer). (Glassdoor snippets)
- **MongoDB TSE:**
  - Sydney 2025-01: 2 months. Sydney 2025-03: rated difficult, offer accepted.
  - Barcelona 2024-09: the head of TSE ran the process, which included an in-person interview.
  - An older report: two in-depth technical interviews (databases, Linux, resume skills), then a final with the hiring manager.
  - The 2023 AmbitionBox report: 5 rounds (resume shortlist, two case studies, a Bash or Python scripting test, an OS internals case study), 2 to 4 weeks.
- **Snowflake support:**
  - Dublin 2025-05: about 4 interviews over 4 weeks, 3 of them technical with repeated questions; a HackerRank SQL round; a hiring manager round on the resume.
  - Senior Cloud Support Engineer, 2025-03 (AmbitionBox): 2 to 4 weeks, selected.
  - Tokyo: 2 months. A 2026 report complains of slow replies.
  - CleverPrep (vendor, 2025-12): usually 5 rounds, including recruiter screen, technical assessment and hiring manager.
- **Confluent TSE:**
  - 2025-06: 8 rounds in all, not selected. 2025-06: 4 weeks. Associate TSE 2024-08: 4 weeks.
  - 2026-06: shared-screen session with many Ansible questions. Undated: 4 to 5 technical rounds.
  - AmbitionBox, posted 2026-08: 2 to 4 weeks, selected.
- **Databricks TSE:** TSE 2, 2024-06: a one-on-one networking round, 4 to 6 weeks, then no reply. Bengaluru 2025-01: Spark rounds. Undated: a third round with a Spark notebook assignment.
- **New Relic TSE:** Bengaluru 2024-12: 3 one-hour rounds, 2 weeks, by referral, offer accepted. Bengaluru 2024-03: one week. One Bengaluru report had a third round that was a take-home setting up the agent, followed by a technical round with basic technical and behavioral questions.
- **Splunk TSE:** Recruiter, then manager, then technical panel, then HR and a third-party background check, over 2 to 3 weeks (undated). Senior TSE 2024-07: 4 weeks.
- **PagerDuty TSE (2025):** Behavioral questions, then a technical exercise with Linux commands over SSH on a test server. An older report said candidates signed an NDA about the questions.
- **Redis TSE:**
  - Posted 2024-10: lab setup assignment, then two technical rounds, 2 to 4 weeks.
  - 2025-04: final rounds on AOF, HA, clustering and data types.
  - Undated: a 6-hour assignment in one sitting that can still lead to rejection after earlier rounds. One report says the level changed from L3 to L1 during the interview.
  - Total about 2 months.
- **Couchbase TSE:** 2024-11: HR screen, then one technical round, under 2 weeks, not selected. Bengaluru 2024: three technical rounds on cloud, Docker and Kubernetes.
- **ClickHouse TSE (2025-02):** A 4-day process. The interviewer asked several questions in one sentence and ended the interview early, citing an unexplained overlap. No questions recorded.
- **Dynatrace (undated):** Screening call, technical interviews, and a final product demo to four interviewers. Product specialists are expected to know the product's technical features.

## 7. Source list

### Employer pages
- Elastic, How we hire, read 2026-12-23: https://www.elastic.co/careers/how-we-hire
- Elastic, Know the role: Support (blog index, no role detail found), read 2026-12-23: https://www.elastic.co/blog/culture-life-at-elastic-know-the-role-support
- Elastic, Spotlight on support (snippet): https://www.elastic.co/blog/culture-spotlight-on-support
- Cockroach Labs, Open interview, © 2026, read 2026-12-23: https://www.cockroachlabs.com/careers/open-interview/
- Databricks, Field engineering interview prep, April 2025 (Solutions Architect): https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf
- MongoDB, Solving complex technical challenges with the technical services team, 2022-01-27, updated 2023-02-07: https://www.mongodb.com/blog/post/solving-complex-technical-challenges-mongodbs-technical-services-team
- MongoDB, Preparing for your consulting engineer interview, 2021 (snippet): https://mongodb.com/company/blog/culture/recruiting-tips/preparing-your-consulting-engineer-interview-mongodb
- Grafana Labs careers (snippet): https://grafana.com/careers/

### Glassdoor (all read as search snippets)
- Datadog TSE: https://www.glassdoor.co.uk/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm and https://www.glassdoor.ca/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm (reports 2024 to 2026)
- Datadog TSE II (Paris, 2025-03): https://www.glassdoor.ca/Interview/Datadog-Technical-Support-Engineer-II-Interview-Questions-EI_IE762009.0,7_KO8,37.htm
- Datadog review (interview 2024-11, review 2025-05): https://www.glassdoor.co.in/Interview/Datadog-Interview-E762009-RVW97247107.htm
- MongoDB TSE: https://www.glassdoor.co.in/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm and https://www.glassdoor.ca/Interview/MongoDB-Technical-Support-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,34.htm (2017 to 2025)
- MongoDB review (2020): https://www.glassdoor.com/Interview/MongoDB-Interview-E433703-RVW77396361.htm
- Elastic Support Engineer (2024 to 2026-03): https://www.glassdoor.co.uk/Interview/Elastic-Support-Engineer-Interview-Questions-EI_IE751551.0,7_KO8,24.htm
- Snowflake reviews (2024 to 2026): https://www.glassdoor.com/Interview/Snowflake-Interview-RVW86457883.htm ; https://www.glassdoor.com/Interview/Snowflake-Interview-RVW87694935.htm ; https://www.glassdoor.com/Interview/Snowflake-Interview-RVW88076205.htm ; https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW100896135.htm ; https://www.glassdoor.com.au/Interview/Snowflake-Interview-E928471-RVW103483587.htm
- Confluent TSE (2018 to 2026-06): https://www.glassdoor.com.au/Interview/Confluent-Technical-Support-Engineer-Interview-Questions-EI_IE1048428.0,9_KO10,36.htm ; review https://www.glassdoor.co.uk/Interview/Confluent-Interview-E1048428-RVW104312469.htm ; Associate TSE (2024-08) https://www.glassdoor.ca/Interview/Confluent-Associate-Technical-Support-Engineer-Interview-Questions-EI_IE1048428.0,9_KO10,46.htm
- Databricks (2025-01 and undated): https://www.glassdoor.co.in/Interview/Databricks-Interview-E954734-RVW97951406.htm ; https://www.glassdoor.co.in/Interview/Databricks-Sr-Technical-Solutions-Engineer-Interview-Questions-EI_IE954734.0,10_KO11,42.htm
- New Relic TSE (2020 to 2025): https://api.glassdoor.com/Interview/New-Relic-Technical-Support-Engineer-Interview-Questions-EI_IE461657.0,9_KO10,36.htm ; review https://www.glassdoor.ie/Interview/New-Relic-Interview-E461657-RVW96604163.htm
- Splunk (2024): https://www.glassdoor.ca/Interview/Splunk-Senior-Technical-Support-Engineer-Interview-Questions-EI_IE117313.0,6_KO7,40.htm ; https://www.glassdoor.ca/Interview/Splunk-Interview-E117313-RVW70123889.htm
- PagerDuty (2017 to 2025): https://www.glassdoor.co.in/Interview/PagerDuty-Interview-E704466-RVW94770765.htm ; https://www.glassdoor.co.uk/Interview/PagerDuty-Interview-Questions-E704466.htm
- Redis TSE (2024 to 2025): https://www.glassdoor.ie/Interview/Redis-Technical-Support-Engineer-Interview-Questions-EI_IE928722.0,5_KO6,32.htm
- Couchbase (2020 to 2024): https://www.glassdoor.co.uk/Interview/Couchbase-Interview-E612274-RVW87210288.htm ; https://www.glassdoor.ca/Interview/Couchbase-Interview-E612274-RVW31436901.htm ; https://clear.glassdoor.nl/Interview/Couchbase-Cloud-Support-Engineer-Interview-Questions-EI_IE612274.0,9_KO10,32.htm
- ClickHouse TSE (2025-02): https://clear.glassdoor.nl/Interview/ClickHouse-Technical-Support-Engineer-Interview-Questions-EI_IE6022924.0,10_KO11,37.htm
- Cockroach Labs TSE (2020): https://www.glassdoor.co.uk/Interview/Cockroach-Labs-Technical-Support-Engineer-Interview-Questions-EI_IE1168502.0,14_KO15,41.htm
- Dynatrace (2018 to 2024): https://clear.glassdoor.nl/Interview/Dynatrace-Technical-Support-Engineer-Interview-Questions-EI_IE309684.0,9_KO10,36.htm ; https://www.glassdoor.co.in/Interview/Dynatrace-Interview-E309684-RVW63045097.htm
- Cloudera COE (2013 to 2022): https://www.glassdoor.co.in/Interview/Cloudera-Customer-Operations-Engineer-Interview-Questions-EI_IE360671.0,8_KO9,37.htm
- SingleStore (2017 to 2023): https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm
- Teradata (2023-06): https://www2.glassdoor.com.au/Interview/Teradata-Interview-Questions-E14638.htm
- Grafana Labs (Solutions Engineer, undated): https://www.glassdoor.com/Interview/Grafana-Labs-Interview-E2300269-RVW75924813.htm

### AmbitionBox (read in the built-in browser, 2026-12-23)
- Datadog TSE, posted 2025-04-12: https://www.ambitionbox.com/interviews/datadog-interview-questions/technical-support-engineer
- Confluent TSE, posted 2026-08-27: https://www.ambitionbox.com/interviews/confluent-interview-questions/technical-support-engineer
- Databricks TSE 2, posted 2024-07-05 (interview 2024-06): https://www.ambitionbox.com/interviews/databricks-interview-questions/technical-solutions-engineer-2
- Snowflake Senior Cloud Support Engineer, posted 2025-04-13 (interview 2025-03): https://www.ambitionbox.com/interviews/snowflake-interview-questions/senior-cloud-support-engineer
- Redis Labs TSE, posted 2024-10-19: https://www.ambitionbox.com/interviews/redis-labs-interview-questions
- Couchbase TSE, posted 2024-10-04 and 2024-12-07: https://www.ambitionbox.com/interviews/couchbase-interview-questions/technical-support-engineer
- MongoDB Technical Service Engineer, posted 2023-03-21: https://www.ambitionbox.com/interviews/mongodb-interview-questions/technical-service-engineer
- Cloudera Solution Engineer, posted 2024-11-15: https://www.ambitionbox.com/interviews/cloudera-interview-questions/solution-engineer
- Checked, no support reports: New Relic TSE, Splunk TSE, Elastic Support Engineer, Databricks TSE (non-2), MongoDB all-roles page.

### Vendors and other
- CleverPrep, Snowflake support engineer, reviewed 2025-12-02 (snippet; page returned 429): https://www.cleverprep.com/companies/snowflake/support-engineer
- Dataford, Datadog Customer Success Engineer guide, 2026 (snippet; page returned 429): https://dataford.io/interview-guides/datadog/customer-success-engineer
- PracHub, MongoDB TSE prep page, 2026-09-09. It says its own scenarios are fictional and that it found no two matching interview accounts, so no rows were taken from it: https://prachub.com/resources/mongodb-technical-support-engineer-interview-troubleshooting-and-customer-communication
- Blind, MongoDB senior TSE tips request, 2024-09-12, no replies: https://www.teamblind.com/post/tips-for-mongodb-interview-stse-nwmqibu2

## Gaps

- **No 2024 to 2026 support questions found for 10 employers:** Yugabyte, Neo4j, SingleStore, Cockroach Labs, ClickHouse, Grafana Labs, Dynatrace, Sumo Logic, Teradata, Cloudera. For Sumo Logic, job postings point to its query language, regex, SIEM and log ingestion. That is inferred from postings, not from interviews.
- **Product topics that never appeared as dated, reported questions:**
  - MongoDB replica sets, elections and sharding.
  - Elasticsearch shards, cluster health and unassigned shards. An Elastic 2021 talk on troubleshooting like a support engineer starts from a red cluster and the allocation explain API, but no candidate reported being asked about it.
  - Snowflake warehouses and query profile.
  - Kafka consumer lag at Confluent.
  - The study site should not treat these as untested. The thin results reflect blocked sources, not evidence that interviews skip these topics.
- **Follow-up depth:** Most reports name a topic without its follow-ups. Two chains are recorded step by step: Databricks traceroute to ICMP, and Confluent URL to DNS to port to reachability. The Redis chain is recorded as a sequence of topics.
- **Reliability:** Glassdoor content came only through search-engine summaries of snippets. A few dates and question-to-report matches rest on those summaries (see the notes under section 2). Reading the Glassdoor pages signed in would confirm them; that was not done here.
