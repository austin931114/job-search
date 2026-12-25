# 75. Specialties and tools for every job on the site (2026-12-24)

What the start page of the practice site offers under Focus for 23 jobs, how it was counted, and what is still thin. The entries are in `site/data/focus.js`. Cloud support engineers at AWS have a note of their own, `research/63-cloud-support-specialties-2026-12-24.md`.

## The short answer

- The site has 61 specialties and 70 tools. Each is one entry, and many serve several jobs. One goes with every job: Career change brings "Why the change?" into the first set (`research/72`, change 9).
- There was no new deep research for this. The specialties come from our earlier notes and from the interview reports. The numbers of the tools come from surveys in those notes, from our saved postings, and from a sample of public postings read on December 24, 2026.
- "First calls and final steps" (`calls`) is not a job, so it has no specialties and no tools.
- 3 jobs have tools but no specialties: GTM engineer, Industrial engineer, DC capacity. Our notes and reports name no real ones.
- Machine learning engineer became a job of its own later the same day (`research/78-machine-learning-engineer-2026-12-24.md`). It has tools, and no specialties yet. 40 reports that name machine learning moved there from the AI engineer.
- Many specialties have few interview reports or none. The page then says "Few reports for this". The order of their topics is a judgment from postings and study material, not from interviews.

## Words in this note

- *Role*: another kind of job under the same title, such as Solutions architect or Sales engineer. When one role is chosen, the topics that only another role needs move to the extra sets.
- *Field*: what the employer does or sells, such as Healthcare or Public sector. It goes with every role, so it moves nothing to the extra sets.
- *Report*: one interview or one process that a candidate or an employer described, from `research_notes/Asked questions by job/`.

## How a specialty got in

1. Our notes name it as a role or a field of its own, or several reports have it in their label. No specialty was invented.
2. The site has topics or questions to bring forward for it. If not, it stayed out, or its entry says what is missing (`gaps`).
3. Its topics are the ones that its postings and reports name, the most named first. Each entry gives its source.
4. The number counts the reports on that job whose label names the specialty. A label is one line, such as "Backend engineer, onsite", so the real number can be higher.
5. The two data center jobs are counted in another way: their number counts the reports that ask one of the main questions of the specialty. These reports were entered question by question (`research/74-data-center-operations-plan.md`), and their labels name no specialty.

## The specialties of each job

The number behind a specialty says how many of the reports on that job name it.

| Job | Reports | Roles | Fields |
|---|---|---|---|
| IT technician or analyst | 34 | Desktop support 17, Application analyst 4 |  |
| Software support | 109 | APIs and integrations 0, Containers and pipelines 0, Networking 0, Databases 1, Security 0, AI apps and agents 1 |  |
| DevOps and SRE | 167 | DevOps 47, Cloud operations 55, Site reliability 27, Platform 11 | Databases 0, Security 0 |
| Data center technician | 39 | Servers 24, Power and cooling 3 |  |
| Data center operations | 32 | Electrical 19, Mechanical and cooling 17, Controls 0 |  |
| Solutions | 80 | Solutions architect 33, Sales engineer 13 | APIs and integrations 0, Containers and pipelines 0, Security 0, AI apps and agents 1, Data platforms 1, Public sector 0, Voice agents 0 |
| Forward deployed | 153 | Software engineering 122, Deployment strategist 5, AI enablement 1 | APIs and integrations 0, Containers and pipelines 1, AI apps and agents 24, Data platforms 0, Voice agents 0 |
| Implementation and customer success | 134 | Implementation 56, Technical account manager 22, Customer success 6, Cloud consulting 4, Implementation analyst 5 | APIs and integrations 14, Healthcare 0 |
| GTM engineer | 12 | none |  |
| Analytics and BI | 25 | Analytics engineer 8, BI developer 13 |  |
| Data analyst | 85 | Business analyst 11, Product and experiments 6 | Credit and fraud 0, Marketing and ads 0, HR data 0, Public sector 3, Healthcare 0 |
| Data engineer | 94 | Warehouse and dbt 2, Big Data 7 | Containers and pipelines 1, Databases 0, AI apps and agents 0, Healthcare 0 |
| Data scientist | 58 | Product and experiments 0, Credit and fraud 0, Machine learning 0, AI apps and agents 0 |  |
| Machine learning engineer | 110 | none yet |  |
| AI engineer | 504 | Machine learning 8, Agents 29, LLM apps and RAG 25 | Voice agents 0 |
| Software engineer | 774 | Backend 108, Frontend and full stack 44 | Containers and pipelines 1, AI apps and agents 2 |
| Business operations | 39 | Business analyst 14, Sales and revenue operations 9, Public sector 0 | Marketing and ads 0 |
| Project controls | 69 | Scheduler 24, Cost control 7, Procore administrator 0 | Data centers 4 |
| Program manager | 155 | Data centers 10, Construction 10, Technical program manager 32, IT projects 7 |  |
| Procurement | 52 | Data centers 2, Construction 0, Manufacturing 15 |  |
| Logistics | 39 | Supply planning 30, Freight 5 |  |
| Industrial engineer | 23 | none |  |
| DC capacity | 8 | none |  |

## How the tools were counted

- Where one of our surveys counts a tool, its number is used: `research/23` (721 DevOps and 135 support postings), `research/31` (552 solutions and 274 forward deployed postings), `research/32` (46 analytics and BI postings) and `research/36` (30 GTM engineer postings).
- All other numbers come from 177 saved postings (`career-data/jds/`) and 585 public postings of 133 employers, read on December 24, 2026. The public ones come from the history of our job scanner: in the United States, at most 45 for each job and 2 for each employer and job. A posting that is there twice, or whose title doesn't fit the job, was left out.
- Data center operations: the 59 postings of 13 employers that were counted for `research/66-check-datacenter-supply.md` (`research_notes/Data center and supply check/missing-topics.md`, part D). There, 45 name a BMS, EPMS, SCADA or DCIM, and 26 a CMMS or work orders. Linux for the technician comes from the 22 technician postings there.
- A posting by the maker of a tool doesn't count for that tool. Otherwise every Datadog posting would ask for Datadog.
- A tool is offered for a job when at least 2 of its postings name it, or 1 when fewer than 10 postings were counted. A few that only described the employer's own product were taken out by hand.

## The tools of each job

The number says how many of 100 postings name the tool. "Postings" is the size of our own count, which gives the numbers that no survey has. With fewer than 15 postings, take the numbers as a hint.

| Job | Postings | Tools |
|---|---|---|
| IT technician or analyst | 13 | Azure 31, Linux 23, PowerShell 23, Active Directory 23, Microsoft 365 23, Python 15, AWS 15, Google Cloud 15 |
| Software support | 51 | Python 56, Linux 43, SQL 39, AWS 29, Kubernetes 25, Azure 24, Zendesk 24, Bash 20, Google Cloud 20, Docker 16, and 22 more |
| DevOps and SRE | 42 | Python 66, Kubernetes 66, AWS 64, Terraform 58, Linux 40, Bash 33, Go 31, Azure 31, Prometheus and Grafana 29, Docker 28, and 29 more |
| Data center technician | 12 | Linux 27, GPU clusters, Slurm 25 |
| Data center operations | 59 | BMS, EPMS and SCADA 76, CMMS and DCIM 44 |
| Solutions | 51 | Python 66, SQL 41, AWS 39, Azure 33, Google Cloud 31, Kubernetes 23, JavaScript 18, AI coding tools 12, Linux 10, Bash 8, and 25 more |
| Forward deployed | 41 | Python 79, JavaScript 51, Azure 24, AI coding tools 22, SAP and other ERP 22, SQL 17, AWS 17, Google Cloud 15, Kubernetes 14, Go 12, and 14 more |
| Implementation and customer success | 63 | Salesforce 27, Python 16, SQL 11, SAP and other ERP 11, Excel 10, AWS 10, HubSpot 10, Java 8, Git 8, OpenAI and Claude 8, and 24 more |
| GTM engineer | 12 | Python 83, JavaScript 67, Salesforce 67, SQL 60, AI coding tools 50, Clay 42, Snowflake 33, PostgreSQL 25, dbt 25, Zapier and n8n 25, and 3 more |
| Analytics and BI | 14 | SQL 93, Python 63, Power BI 54, Snowflake 43, dbt 43, Tableau 43, Git 41, Databricks 36, Looker 33, BigQuery 21, and 9 more |
| Data analyst | 30 | SQL 73, Python 43, Excel 30, Power BI 17, Tableau 17, AI coding tools 17, SAP and other ERP 17, Snowflake 13, BigQuery 13, dbt 10, and 6 more |
| Data engineer | 24 | Python 71, SQL 63, AWS 54, dbt 54, Snowflake 46, Spark 46, Kafka 46, Java 42, Databricks 42, Google Cloud 38, and 29 more |
| Data scientist | 30 | Python 93, SQL 60, Snowflake 30, dbt 27, PyTorch 27, Spark 17, AWS 13, Databricks 13, Airflow 13, Looker 13, and 11 more |
| Machine learning engineer | 45 | Python 80, PyTorch 56, SQL 29, AWS 22, C++ 20, Java 13, Spark 13, Go 11, Docker 11, Kubernetes 9, and 13 more |
| AI engineer | 47 | Python 72, JavaScript 40, AWS 28, Java 26, Kubernetes 26, AI coding tools 26, MCP 21, SQL 17, OpenAI and Claude 17, Go 15, and 21 more |
| Software engineer | 45 | Python 58, AWS 38, Go 36, JavaScript 33, Kubernetes 33, Java 24, React 24, Azure 22, Linux 22, SQL 20, and 26 more |
| Business operations | 37 | Salesforce 54, Excel 35, SQL 30, Python 14, Snowflake 14, OpenAI and Claude 14, AI coding tools 14, HubSpot 11, Power BI 8, SAP and other ERP 8, and 7 more |
| Project controls | 21 | Primavera P6 57, Excel 33, Power BI 19, Asana, Smartsheet, Airtable 14, MS Project 14, SAP and other ERP 14, Procore 14 |
| Program manager | 31 | Excel 13, AWS 13, Azure 6, Salesforce 6, Jira 6, SAP and other ERP 6, Procore 6 |
| Procurement | 29 | SAP and other ERP 34, Excel 21 |
| Logistics | 5 | Excel 80, SAP and other ERP 60, Python 20, SQL 20, Spark 20, Jira 20, CMMS and DCIM 20, TMS and WMS 20 |
| Industrial engineer | 9 | Python 22, SQL 22, Excel 22, Power BI 22, Tableau 22, SAP and other ERP 11 |
| DC capacity | 7 | GPU clusters, Slurm 43, Python 14, SQL 14, Excel 14, Power BI 14, Tableau 14, SAP and other ERP 14 |

## What was left out

- **Specialties without enough material:** Analytics, Windows, and Storage and content delivery for cloud support (`research/63`, parts 4 and 6). They are real at AWS, but the site has too few questions about them.
- **Products that postings name and the site has no question about.** The page lists them as "Not on this site yet" after a posting was pasted: Alteryx, Anaplan, AnyLogic, Apollo, AppDynamics, ArcGIS, Arista, Auth0, AutoCAD, Autodesk Construction Cloud, Azure Synapse, Bazel, Blue Yonder, Bluebeam, CaptivateIQ, Cassandra, Cerner, Cisco, Citrix, ClickHouse, Coupa, CrowdStrike, CUDA, CyberArk, Cypress, Dagster, Data Factory, Dify, Dynamics 365, Elasticsearch, Epic, F5, Figma, Flink, Fortinet, gRPC, Intercom, Istio, JAX, Juniper, Kibana, Klaviyo, Kotlin, Kubeflow, Logstash, Lucidchart, MATLAB, Meraki, Microsoft Sentinel, Minitab, Miro, Mixpanel, MLflow, Nagios, Navisworks, Neo4j, Next.js, Notion, Nutanix, OpenSearch, OpenShift, Oracle Cloud, Oracle Database, Outreach, PagerDuty, Palantir, Palo Alto Networks, Pendo, Playwright, Prefect, Pulumi, Qlik, Qualys, QuickBooks, R, Retool, Revit, Rust, SailPoint, Salesloft, SAS, Scala, Selenium, Sentry, ServiceNow, SolidWorks, SPSS, Stata, Superset, Swift, Talend, TeamCity, TeamViewer, Tenable, Trino, UiPath, Vault, Veeam, Visio, Vue, Workday, Xactly, Zabbix. For each one, all questions, answers, words and sources of the site were searched for its name, and the hits were read.

## The test of "Paste the job posting"

31 saved postings from 20 jobs were labelled by a second reader, who read them in full and did not see the word patterns (`tests/posting-labels.json`). Then `site/posting.js` read the same texts.

| | First run | After corrections |
|---|---|---|
| The right job | 30 of 31 | 30 of 31 |
| All tools right | 24 of 31 | 28 of 31 |
| The right job, without the line with the title | 27 of 31 | not run again |

The first run is the honest number: no pattern had been changed because of these 31 postings. The corrections after it are general ones, but they were made with these postings in view. The specialties are right in 21 of 31. That is the weakest part, and the reason why the page shows them as buttons to check.

What is still wrong:

- Network Engineer I at NOVEC: read as cloud support, labelled as IT technician. The site has no job for network engineers.
- Logistics Planning Specialist at Nebius: Slurm too many, from the text about the employer.
- Procurement Buyer at TTM: Microsoft 365 not found. "Microsoft Office" is left out on purpose, because postings name it as a general skill, not as the product to know.
- Technical Program Manager at Amazon: AWS too many. It is the employer there.

`node tests/posting-test.js --show` prints what the page reads in each of them.

## What is not certain

- The public postings come from employers that our scanner follows. These are mostly software companies, so the numbers for them are better than those for counties, hospitals and builders.
- Logistics, Industrial engineering, Data center capacity, Data center technician and GTM engineer have fewer than 15 postings each.
- The reports are what people chose to publish. A specialty with no report can still be common.
