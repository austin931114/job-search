# 63. Specialties for cloud support engineers at AWS (2026-12-24)

Which areas AWS names when it hires cloud support engineers, what each area asks for, and whether this site has the questions and answers for it. The site has 275 topics and 1,158 questions. I read it on December 24, 2026, while others were changing it, and checked every count, id and fault again at commit `2c301bc`.

**Words in this note**

- *Required* and *preferred* are Amazon's basic and preferred qualifications. The postings from Seoul require only general things, such as one year of experience (five in [10629574]), Korean and English. Their lines about the area are all preferred.
- *Covered*: at least one question really practices it. *Thin*: it is only explained inside another question, or the question was written for a different job. *Missing*: no question teaches it. A bare mention doesn't count.
- A number such as [10604682] is an Amazon job id, with its link. "Japan page" is a staff page of AWS Japan that lists what a support team looks after.

## The short answer

- **Ten areas are real, and each one has its own posting today:** Linux, Windows, Networking, Databases, Big Data, Analytics, Deployment (DevOps), Developer and Mobile Services, Security, and Storage and Content Delivery. One posting names all ten in one line ([10447523]), and [AWS Japan's support page][jp] shows the same ten. An eleventh, Media, belongs to a separate team and has two postings.
- **AI/ML and serverless have no posting of their own.** Serverless belongs in Developer and Mobile Services. AI/ML is a special case: no team is named after it, but a candidate for Support Engineer II can choose "AI & Machine Learning" as a profile in the application (`research/02-amazon-support-engineer-ii.md`), and 50 of 101 saved support postings name AI/ML in a list. So the site offers it, and says that few reports name it (part 1).
- **Five areas are good to build on:** Linux, Networking, Databases, Deployment, and Developer and Mobile Services. **Two are good with named gaps:** Big Data and Security. **Four aren't good enough yet:** Analytics, Windows, Storage and Content Delivery, and Media (part 6).
- **A specialty should add topics, not replace the shared ones.** The posting that names all ten areas asks everybody for networking and for Linux or Windows administration. In a report from October 2026, one of three rounds was about networking and Linux, and one about the specialty (part 2).
- **Raising a whole topic can bring in questions for other jobs.** In `ml`, 1 of 13 questions is about an AWS service. In `warehouse`, 2 of 10 are, and at least 4 are about Snowflake. For Big Data, Analytics, Windows and Storage, add single questions instead (part 3).
- **Three answers show key points that belong to other questions. Two sentences about postings are no longer true. One technical claim is incomplete.** I found no other wrong claim in the answers that I checked, and none that stops in the middle (part 4).
- **Some missing material is already written, but hidden.** Athena, Kinesis and OpenSearch sit inside a question about Redshift (`sup-an`). Remote Desktop sits inside a question about a failed reboot (`sup-ch-ec2`).

## 1. Which specialties are real

On December 24, 2026, Amazon's [public job search][search] showed 22 postings for "cloud support engineer" and 4 for "cloud support associate".

The line with all ten areas: "Experience in one of the following areas: Databases, Big Data, Analytics, Security, Development languages (Python, Ruby, PHP, Java, .NET, C#, JavaScript), Storage or Content Delivery, DevOps, Windows, Linux or Networking" (preferred, [10447523], Berlin).

| Area | Own postings | What the team looks after |
|---|---|---|
| Linux | [10625253] Seoul | EC2 on Linux, EBS, Systems Manager, ElastiCache, WorkSpaces, Outposts, Lightsail, VM Import/Export, Application Migration Service ([Japan page][jp5]) |
| Windows | [10629573] Seoul | The [Japan page][jp17] names no services |
| Networking | [10604682] Mexico City, [10634887] Seoul | VPC, load balancers, Auto Scaling, Direct Connect, Site-to-Site VPN, Route 53, WAF, Network Firewall, CloudWatch ([Japan page][jp15]) |
| Databases | [10629585] and [10629574] Seoul | Aurora, MySQL, PostgreSQL, Oracle, SQL Server, Db2, DocumentDB, Timestream, RDS Proxy, Database Migration Service ([Japan page][jp6]) |
| Big Data | [10604683] Mexico City, [10634886] Seoul | EMR, Glue, Athena, SageMaker AI, Bedrock; Hadoop, Spark, Hive, Trino, Iceberg ([Japan page][jp18]) |
| Analytics | [10632666] Melbourne | Redshift, Kinesis, QuickSight, Managed Grafana, OpenSearch, Neptune ([Japan page][jp14]) |
| Deployment, DevOps | [10604686] Mexico City | ECS, EKS, CodePipeline, CloudFormation, CDK ([Japan page][jp2]) |
| Developer and Mobile Services | [10604685] Mexico City, [10629571] Seoul | Lambda, API Gateway, Amplify, IoT Core, Connect, messaging ([Japan page][jp16]) |
| Security | [10636315] Seoul | IAM, Cognito, sign-in and permissions inside apps ([Japan page][jp3]) |
| Storage and Content Delivery | [10629336] Seoul | S3, NFS, Lustre, backup, CDN, video delivery, email with SES ([Japan page][jp13]) |
| Media, a separate team | [10597254] Portland, [10632692] London | AWS Elemental MediaLive, MediaConvert, MediaConnect, MediaPackage and MediaTailor, CloudFront, Interactive Video Service (description of [10597254]) |

The requirement lines of each area are quoted in part 3.

### Only weak evidence as an area of its own

| Name | What there is | What I'd do |
|---|---|---|
| AI/ML | Only inside a list: "DevOps, serverless, software development and design, CI/CD, AI/ML, Storage, Networking or Databases" ([10447524], [10393765]). The same list is in 50 of the 101 postings with a support title that Amazon's public job search gave on December 24, 2026. AWS Japan puts SageMaker AI and Bedrock into Big Data ([page][jp18]). The application for Support Engineer II (10624392) offers "AI & Machine Learning" as a profile (`research/02-amazon-support-engineer-ii.md`). | Offer it with single questions, and say that few reports name it. |
| Serverless | The same list. In a posting with an area, it is a line of Developer and Mobile Services ([10604685]). One candidate names a "serverless area" (Glassdoor, Cape Town, September 2024, in `research/27-web-mobile-interview-coverage-2026-12-22.md`). | Don't offer it. Point to Developer and Mobile Services. |
| Compute, CDN, application development | One line of the Support Engineer II and III postings ([10619106], [10622538]). | Compute fits Linux, CDN fits Storage and Content Delivery, and application development fits Developer and Mobile Services. |
| Containers, data migration | A list in one neighboring job, Domain Specialist Engineer ([10598341]). | Containers fit Deployment, and data migration fits Databases. |

### What a first look would miss

- **Media.** Neither the line with the ten areas nor the AWS Japan page names it.
- **Security, and Storage and Content Delivery.** Each has one posting today, and both are in Seoul.
- **Big Data and Analytics are two areas.** Glue and Athena belong to Big Data. Redshift, Kinesis and OpenSearch belong to Analytics.
- **Some services sit where you don't expect them** (Japan pages in the table above). Cognito is in Security. WAF, Network Firewall, Auto Scaling and CloudWatch are in Networking. SES email and video delivery are in Storage and Content Delivery. EBS is in Linux. ElastiCache is in Linux there, but posting [10629574] names it under Databases.
- **Windows Server is asked in three other areas:** Databases ([10629574]), Analytics ([10632666]), and Developer and Mobile Services ([10629571]).
- **AWS Support also helps with other companies' software on EC2.** [Its FAQ][faq] names Windows Server 2016 to 2025, IIS, RRAS, Apache, Nginx, OpenVPN, Sendmail and Postfix, LVM, software RAID, MySQL, SQL Server, PostgreSQL and Oracle. That is the best official hint at what Windows work needs, because the Windows posting doesn't say it.
- **Hypervisors** are in 5 of the 26 different posting texts: [10597254], [10632692], [10604686], [10619106], [10622538].

## 2. What every area shares

| Asked for | Where | Topics that stay in every plan |
|---|---|---|
| "networking (HTTP/s, TCP/IP, DNS, OSI model, routing, switching, firewalls, LAN/WAN, traceroute, iperf, dig, CURL or related)" | Required in the four Mexico City postings ([10604682], [10604683], [10604685], [10604686]) and, in nearly the same words, in Analytics ([10632666]). Preferred in Berlin ([10447523], [10447524], [10393765]). Linux and Windows name "Networking (TCP/IP, DNS)" ([10625253], [10629573]). | `open ip tcp dns tls http net-tools firewalls` |
| "system administration, and troubleshooting any operating system (Linux and/or Windows)" | Required in Mexico City, preferred in Berlin. Analytics requires it in other words ([10632666]). In Seoul, four areas name it: Linux, Databases, Developer and Mobile Services, and Storage and Content Delivery ([10625253], [10629574], [10629571], [10629336]). | `os boot process disk load linux-logs linux-in` |
| "Experience troubleshooting and debugging technical systems" | Required in every Seoul posting, and in the one without an area ([10530735]) | `method patterns limit` |
| "Experience in a customer-facing technical role" | Required in Mexico City. Analytics prefers "Experience in a customer support environment". | `roleplay reply angry explain rounds-support` |
| "Experience using AI tools or AI agents in engineering work" | Required in Mexico City | `ai-tools` |
| "Understanding of cloud computing concepts". The descriptions name EC2, S3, DynamoDB, RDS, Lambda and CloudFront for every area. | Preferred in Mexico City and Analytics | `aws-core vpc iam watch`, and the questions `web#lam-how` and `web#cf-basics` |
| "Experience scripting or developing" in one language | Preferred in Mexico City and Analytics | `scripts` |
| "incident management for business-critical systems in a 24x7 environment, including post-incident reviews" | Preferred in Mexico City | `incident postmortem` |
| "security concepts and best practices for securing application architectures from external threats" | Preferred in Mexico City | `websec`, with less weight |
| Database basics | Preferred in Linux and Windows ("/Database"). The internships require "Basic knowledge of Networking and Databases" ([10567711]). | `db-choose db-connect`, with less weight |
| Health reviews with the Well-Architected Framework, game days | Descriptions of the Mexico City postings | `ready risk survive`, with less weight |
| Leadership Principles, motivation | All interview reports ([`research_notes/Amazon support interview question bank/common_and_data_questions.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/common_and_data_questions.md)) | `lp stories why people-lead project questions` |

**Why the shared part must stay large**

- The Berlin posting with all ten areas asks for the same networking and system administration, whichever area a candidate brings ([10447523]).
- The postings from Seoul are shorter, and most of them name only one of the two. Security names neither ([10636315]). So for a posting from Seoul, the shared part rests on what candidates report, not on the posting.
- One candidate in Dublin had three rounds: one with the hiring manager, one on networking and Linux, and one about the specialty (accepted, posted October 27, 2026). Another in Berlin had a networking test before the final round (October 2025). Both are in [`research_notes/Amazon support interview question bank/common_and_data_questions.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/common_and_data_questions.md), as R02 and R22.
- The most asked questions don't belong to one specialty: how DNS works, what happens when you open a website, the Linux boot, the OSI layers, the TCP handshake, a slow server (`research/56-more-questions-aws-support-2026-12-23.md`).
- Of 24 cloud support postings, 16 name single topics, and all 16 name DNS and TCP/IP (`research/25-support-interviews-networking-2026-12-22.md`). In 16 reports, the Linux boot came up in 10 (`research/26-linux-interview-coverage-2026-12-22.md`).

## 3. Which topics each area needs

### The topic plan, ready to copy

- `raise`: topics of the area. `more`: shared topics that deserve more weight here.
- `add`: single questions to put near the front. Most come from topics that you shouldn't raise as a whole.
- `only`: topics that candidates of the other areas don't need, apart from the single questions they get under `add`. A hyphen means none.

```
shared      open ip tcp dns tls http net-tools firewalls vpc iam aws-core watch
            os boot process disk load linux-logs linux-in scripts
            method patterns limit roleplay reply angry explain rounds-support
            incident postmortem ai-tools lp stories why people-lead project questions
light       websec db-choose db-connect ready risk survive

linux       raise  linux-inside linux-net
            more   boot process disk load linux-in linux-logs scripts
            add    sup-dep-ssm linux#launch web#web-servers
            only   linux-inside linux-net

windows     raise  windows patch
            more   os
            add    sup-ch-ec2 it-accounts it-pc
            only   windows patch

networking  raise  hybrid endpoints dns-aws lb
            more   ip net-tools tls vpc firewalls
            add    web#waf network#ga linux#tcpdump sup-dep-asg
            only   hybrid endpoints dns-aws

databases   raise  db-slow db-locks db-copies db-change db-server dynamo sql
            more   db-connect db-choose
            add    sup-an db#redis db#mongo dataeng#cdc
            only   db-copies db-change db-server

bigdata     raise  hadoop stream
            add    sup-ch-dw sup-an dataeng#lakehouse dataeng#answer dataeng#airflow
                   sup-ml sup-ch-ml chg-ml sup-chd-k8s devops#image web#ddb-throttle
            only   hadoop

analytics   raise  stream db-slow db-locks
            more   db-choose
            add    sup-an sup-ch-dw db#cap devops#mlt chg-monitoring
            only   -      # it needs a new topic for search and logs

deployment  raise  release pipeline cfn terraform docker k8s k8s-bad ecs-eks compute git lambda-ship lb
            more   iam
            add    psk-virt network#depnet linux#kernel devops#signals
            only   release pipeline cfn terraform k8s-bad ecs-eks git

dms         raise  lambda lambda-ship apigw api api-fault messages mobile hosting browser
                   signin cognito dynamo code-read code-puzzle
            more   http
            add    psk-langs coding#java coding#cpp
            only   lambda apigw api api-fault messages mobile browser code-read code-puzzle

security    raise  signin cognito access-life vuln
            more   iam websec vpc firewalls watch
            add    design#signin design#security devops#rbac
            only   access-life vuln

storage     raise  cdn hosting
            more   disk tls http
            add    web#aws-storage db#iostat design#files design#livevideo web#domains
            only   cdn    # Media needs it, too

media       raise  cdn
            more   net-tools
            add    design#livevideo psk-virt linux#tcpdump devops#pipe db#cantconnect
            only   -      # it needs a new topic
```

**Leave these out for every area.** Their questions were written for other jobs, as their titles in `site/data/subjects.js` and their first questions show: `objstore` (Backblaze B2 and MinIO), `ind-ctv` (TV ads), `k8s-self` (RKE2), `ci` (CircleCI), `otel`, `frontend` (React), `sec-frameworks` (PCI DSS, HITRUST, CMMC, FedRAMP), `ml` except `chg-ml`, `ml-basics` except `sup-ml` and `sup-ch-ml`, `warehouse` except the three questions named above, `db-products` except `db#redis` and `db#mongo`, and `it-desk` except `it-accounts` and `it-pc`.

### What candidates of each area reported

Real reports only. Rows from AWS docs, exam guides and neighboring jobs are left out. The source is the label of each row in `research_notes/Asked questions by job/*.json`, unless another file is named.

| Area | Reports | What was asked | On the site |
|---|---|---|---|
| Linux | 16 questions, two Glassdoor pages without a date | TCP and UDP, boot, kernel panic, slow server, a process that can't be killed, swap, zombies, inodes, a new disk, a slow network share, links, runlevels, SSH | Covered. The network share is Thin (`linux#fstab`). |
| Windows | None | A Glassdoor summary names Windows as one possible specialty (`common_and_data_questions.md`) | |
| Networking | 12 questions, about five Glassdoor pages without a date | HTTP codes, DNS, the TCP header, TCP and UDP, OSI, MTU and MSS, DHCP, stateful and stateless firewalls, router and switch | Covered |
| Databases | 6 questions from Glassdoor without a date. One report from January 2025 has topics only (`research/22-database-troubleshooting-2026-12-22.md`). | Isolation levels, vacuum, indexes, moving a database, Oracle, Linux sign-in | Covered. Oracle is Thin (`db#names`). |
| Big Data | 25 questions, seven Glassdoor pages: 2016, 2020, 2026, the rest without a date | RDD, DataFrame and Dataset, driver and executors, coalesce, broadcast, copy on write, the three Vs, HDFS copies, YARN, MapReduce, Hive buckets. The report from 2026: only the TCP handshake. | Covered |
| Analytics | One post, [Blind, 2022][blind-an] | Warehouse and database, a failed streaming job, SQL and NoSQL | Covered |
| Deployment | Glassdoor 2015 and 2019, GeeksforGeeks 2020, [Blind 2021][blind-dep], one page without a date | Docker networks, boot, kernel, swap, deployment strategies, load balancer with Auto Scaling, CDN, DNS, DHCP, NAT, SSH | Covered |
| Developer and Mobile Services | Blind 2021, [interview.tw, March 2025][tw] | REST and SOAP, sessions, tokens and OAuth, a slow API, a 200 without data, Lambda concurrency, Git, a memory leak, chmod | Covered |
| Security | One account from 2021, no link (`research/27-web-mobile-interview-coverage-2026-12-22.md`) | "most questions were about troubleshooting" | |
| Storage and Content Delivery | One thread, [Blind, December 2024][blind-scd], about the format only | | |
| Media | None | | |

### Linux ([10625253])

| Asked for | On the site | Verdict |
|---|---|---|
| "Knowledge of Networking (TCP/IP, DNS) /Database" | `ip`, `tcp`, `dns`; `db#dbtypes`, `db#cantconnect` | Covered |
| "Linux/Unix Systems administration (Ubuntu, CentOS, RedHat, Solaris, etc)" | `boot`, `process`, `disk`, `load`, `linux-inside`, `linux-net`, `linux-in`; the differences between distributions in `linux#distros` | Covered. Solaris is Missing. |
| [Japan page][jp5]: EBS, Systems Manager | `linux#ebs`, `chg-disk`, `linux#ways`, `sup-dep-ssm` | Covered |
| Japan page: Outposts, Lightsail, WorkSpaces, VM Import/Export, Application Migration Service | None | Missing |
| [Support FAQ][faq]: Nginx, LVM, software RAID, Apache, OpenVPN, Postfix | `web#web-servers` for Nginx, `linux#lvm`; software RAID only in `dct-stor`, for data centers; none for the others | Nginx and LVM Covered. Software RAID is Thin. Apache, OpenVPN and Postfix are Missing. |

No exam guide is only about Linux. The nearest is the [operations guide][soa1] (SOA-C03).

### Windows ([10629573])

| Asked for | On the site | Verdict |
|---|---|---|
| "Knowledge of Networking (TCP/IP, DNS) /Database", the only technical line | The shared topics | Covered |
| [EC2 guide: connecting][win-connect]: Remote Desktop fails, a black screen, a lost key | Remote Desktop is the last part of `sup-ch-ec2`, a question about a failed reboot. None for the others. | Thin |
| [EC2 guide: starting][win-start]: "Password is not available", Windows can't be activated, no license server for Remote Desktop | The password in `sup-ch-ec2`. None for the others. | Thin |
| [Support FAQ][faq]: IIS, RRAS | `devops#iis`; none for RRAS | IIS Covered, RRAS Missing |
| Active Directory (named in [10632666] and [10629571]) | `it-accounts`, `it-m365`, `ginf-windows`: all three are about a company's own staff | Thin |
| A server that joins a domain, AWS Managed Microsoft AD, shared folders on FSx, NTFS rights | None | Missing |
| PowerShell (named in [10629336]) | `ginf-windows`, `devops#windows` | Covered |
| Patching | `ginf-patch` | Covered |

The topic `windows` has two questions and no practice task. No exam guide covers Windows.

### Networking ([10604682], [10634887])

| Asked for | On the site | Verdict |
|---|---|---|
| "traceroute, mtr, ping, iperf, dig/nslookup, cURL, tcpdump/Wireshark" (required) | `net-tools`, `linux#tcpdump` | Covered |
| "OSI model and networking protocols such as VLAN, IPsec, TCP, SSL, DNS, and BGP" (required) | `network#layers`, `network#ike`, `network#handshake`, `network#tls`, `network#dns`, `network#bgp`; VLAN only in `network#dx` | Covered. VLAN is Thin. |
| "networking and routing protocols (BGP, OSPF, DNS, TCP/IP, IPSEC)" | `network#bgp`, `network#ospf` | Covered |
| "software-based IPSEC and SSL based VPN solutions" | `network#s2s`, `network#up`, `network#ike`, `network#cvpn` | Covered |
| "routing, switching, load balancing" | `network#route`, `network#switch`, `network#arp`, `lb` | Covered |
| "network and web application firewalls" | `web#waf`; none for AWS Network Firewall | WAF Covered, Network Firewall Missing |
| "Cisco, Juniper, Fortinet, SonicWall, Check Point, or Palo Alto" | None. The names only appear in passing. | Missing |
| [Exam guide ANS-C01][ans1]: "link aggregation group [LAG]", GRE | None | Missing |
| Exam guide: Direct Connect, Transit Gateway, PrivateLink, DNS between office and AWS | `network#dx`, `network#tgw`, `network#ife`, `network#res` | Covered |

### Databases ([10629585], [10629574])

| Asked for | On the site | Verdict |
|---|---|---|
| "MySQL, Oracle, PostgreSQL, MariaDB, SQL Server, Amazon Aurora" | PostgreSQL and MySQL in all `db-` topics; Aurora in `db#failover`; SQL Server in `db#names` and the tasks `db#s-tempdb`, `db#s-log9002`; Oracle in `db#names` | PostgreSQL, MySQL and Aurora Covered. SQL Server and Oracle are Thin. MariaDB is Missing. |
| "Database migration and ETL knowledge/experience" | `db#migrate`, the tasks `db#s-cutover`, `db#s-dmsbehind`, `db#s-lob`; `dataeng#cdc` | Covered. The [Schema Conversion tool][dms-sc] is Missing. |
| "Database troubleshooting and performance tuning" | `db-slow`, `db-locks`, `db-server` | Covered |
| "Database engine agnostic fundamentals" | `db-choose`, `db-locks`, `sql` | Covered |
| "basic OS and Networking database related issues" | `db-connect`, `db-server` | Covered |
| "RDS, Aurora, DynamoDB, ElastiCache, Redshift" (description of [10629574]) | `db#failover`, `dynamo`, `sup-an`; ElastiCache only through `db#redis` and `web#cache-app` | Covered. ElastiCache is Thin. |
| [Japan page][jp6]: Db2, DocumentDB, Timestream | None; `db#mongo` helps with DocumentDB | Missing |

AWS has no exam guide for databases today ([list of guides][guides]). Parts are in the data engineer guide.

### Big Data ([10604683], [10634886])

| Asked for | On the site | Verdict |
|---|---|---|
| "Hadoop ecosystems (Apache Spark, Apache Hive)" (required) | `sup-hadoop`, `sup-ch-hadoop`, `sup-spark`, `dataeng#spark`, `sup-ch-spark` | Covered |
| "data lake architecture and administration" (required) | `dataeng#lakehouse`; Lake Formation inside `sup-ch-dw`; Athena inside `sup-an` | Thin |
| "big data or distributed systems (NoSQL, search, and streaming)" | `dynamo`, `db#dbtypes`; `dataeng#kafka`; search has a few lines in `sup-an` | NoSQL and streaming Covered, search Thin |
| "Hive/Spark/Hbase/Yarn" | HBase only inside `sup-hadoop` | Covered. HBase is Thin. |
| "Kubernetes, Docker or containers ecosystem" | `docker`, `k8s` | Covered |
| "Python, Java, Scala, or NodeJS" | `code-puzzle`, `coding#java`, `web#code-js`; Scala only in the Spark texts | Covered. Scala is Thin. |
| [Japan page][jp18]: EMR, Glue, Athena, Trino, Iceberg | EMR in `sup-bd` and `sup-ch-hadoop`; Glue only inside `chg-stream` and `sup-an`; Athena inside `sup-an` and `sup-ch-dw`; Iceberg in `sup-ch-dw`, `dataeng#lakehouse` | EMR and Iceberg Covered. Glue and Athena are Thin. Trino is Missing. |
| Japan page: SageMaker AI, Bedrock | `sup-ch-ml`, `sup-ml`; `chg-ml` | SageMaker Covered, Bedrock Thin |
| [Exam guide DEA-C01][dea3]: managed Airflow, data skew | `dataeng#airflow` (Airflow, not the AWS service); the task `support#s-skew` | Covered |

The topic `hadoop` has no practice task.

### Analytics ([10632666])

| Asked for | On the site | Verdict |
|---|---|---|
| "streaming technologies (Kafka, Kinesis, Rabbit MQ, Apache Flink, Apache Spark)" (required) | `dataeng#kafka`, `sup-ch-spark`, `sup-spark`; Kinesis only inside `sup-an`; Flink has two mentions in `dataeng#trending` | Kafka and Spark Covered. Kinesis and Flink are Thin. RabbitMQ is Missing. |
| "Log analysis and General Troubleshooting (tuning and optimisation, Search and Indexing Operations, mapping, monitoring) understanding on Elastic Stack (Elastic, Logstash, Beats, Kibana, Fluentd etc) and knowledge on Opensearch APIs" (required) | A few lines on OpenSearch in `sup-an`; `design#searchbox` designs a shop search | Missing. Only OpenSearch is Thin. |
| "Linux (Ubuntu, CentOS, RedHat) and/or Microsoft Windows Server and associated technologies (Active Directory)" (required) | The shared topics | Linux Covered, Windows Thin |
| "Database Fundamentals and General Troubleshooting (tuning and optimization, deadlocks, keys, normalization)" | `db-slow`, `db#deadlock`, `db#keys` | Covered |
| "Good understanding of distributed systems" | `db#cap`, `dataeng#kafka` | Covered |
| [Japan page][jp14]: Redshift, Managed Grafana, QuickSight, Neptune | `sup-an`; Grafana inside `chg-monitoring`; none for the others | Redshift Covered by one question. Grafana is Thin. QuickSight and Neptune are Missing. |

### Deployment, DevOps ([10604686])

| Asked for | On the site | Verdict |
|---|---|---|
| "DevOps/Deployment, container orchestration management, and/or configuration management", two or more (required) | `release`, `pipeline`; `ecs-eks`, `k8s`, `k8s-bad`; `devops#ansible`, `sup-chd-config` | Covered |
| "Chef, Puppet, Docker, Jenkins, Ansible" (required) | `docker`, `devops#jenkins`, `devops#ansible`; Chef and Puppet only inside `sup-chd-config` | Covered. Chef and Puppet are Thin. |
| "complete deployment lifecycle (design, build, test, deploy)" | `devops#pipe`, `release` | Covered |
| "hypervisors/virtualization, Kubernetes, Docker, and containerization" | `psk-virt`, `k8s`, `docker` | Covered. Hypervisors have one question. |
| [Japan page][jp2]: ECS, EKS, CodePipeline, CloudFormation, CDK | `sup-dep-ecs`, `sup-dep-eks`, `sup-dep-pipeline`, `cfn`, `sup-dep-compare` | Covered |
| [Exam guide DOP-C02][dop1]: CodeBuild, CodeDeploy, CodeArtifact, Image Builder; stack sets ([domain 2][dop2]) | `sup-dep-pipeline`, `sup-dep-codedeploy`, `sup-dep-cfn` | Covered. CodeArtifact and Image Builder are Missing. |

Chef and Puppet matter less than the posting suggests: AWS closed its own services for both (OpsWorks) on May 1, 2024 ([list of closed services][closed]).

### Developer and Mobile Services ([10604685], [10629571])

| Asked for | On the site | Verdict |
|---|---|---|
| "Java, C++, Python, JavaScript, .NET, PHP, or Ruby" (required) | `code-puzzle`, `web#code-js`, `coding#java`, `coding#cpp`; the others only inside `psk-langs` | Python, Java, JavaScript and C++ Covered. .NET, PHP and Ruby are Thin. |
| "data structures, algorithms, and operating systems" (required) | `code-puzzle`, `os` | Covered |
| "HTTP (HTTP verbs, basic structure of an HTTP request) and troubleshooting API calls" (required) | `network#http`, `network#req`, `web#web-rest`, `api-fault` | Covered |
| "AWS Lambda, Amazon API Gateway, AWS IoT, mobile and messaging technologies, or AI-related technologies" | `lambda`, `apigw`, `messages`, `mobile`; IoT in `web#iot` and the task `web#s-iot`; `chg-ml` | Covered. IoT has one question. |
| "Microsoft Windows Server and associated technologies (Active Directory, Exchange)" | `it-m365` and `it-accounts`, for a company's own staff | Thin |
| [Japan page][jp16]: Amplify, Connect | `web#amp-host`, `web#amp-backend`; `gi-vo-center` is about contact centers in general | Amplify Covered, Connect Thin |

The Japan page also names Pinpoint. It isn't a gap: AWS ended it on October 30, 2026. Its message APIs live on as [AWS End User Messaging][pinpoint], which the site doesn't name.

### Security ([10636315])

| Asked for | On the site | Verdict |
|---|---|---|
| "SSO, SAML" and "Federated Identity, RBAC, authentication & authorization solution" | `web#sso`, `web#web-oauth`, `design#signin`, `cognito`, `chg-iam`, `devops#rbac`; the tasks `web#s-saml`, `support#s-audience` | Covered |
| "cloud-permission systems (IAM)" | `iam`, `sup-core` | Covered |
| "cloud-security technologies (VPC, Security Groups, etc.)" | `vpc`, `firewalls` | Covered |
| "secure-cloud configuration, (CloudTrail, AWS Config, etc)" | `web#trail`, `sup-dep-iam`; AWS Config only inside `sup-chd-auto` | CloudTrail Covered, AWS Config Thin |
| "Hardware Security Models" (probably hardware security modules, such as AWS CloudHSM in the [exam guide][scs5]) | None | Missing |
| "CISSP, CEH, CISA, CISM, SECURITY+, OSCP" | A certificate can't be practiced with interview questions | |
| Exam guide SCS-C03: GuardDuty, Security Hub and Macie ([domain 1][scs1]), Detective ([domain 2][scs2]), Inspector ([domain 3][scs3]) | One list inside `ginf-vuln` | Missing |
| Exam guide: KMS ([domain 5][scs5]), Access Analyzer and IAM Identity Center ([domain 4][scs4]) | `web#crypto`, `sup-dep-iam`; `chg-iam` | Thin |
| Exam guide: WAF, Shield, Network Firewall ([domain 3][scs3]) | `web#waf`, `web#web-attacks`; none for Network Firewall | WAF and Shield Covered, Network Firewall Missing |

### Storage and Content Delivery ([10629336])

| Asked for | On the site | Verdict |
|---|---|---|
| "Understanding of Contents Delivery Networks" | `cdn`: 7 questions, 8 practice tasks | Covered |
| "Experience with scripting (i.e. bash, Python, PowerShell etc.)" | `scripts`, `ginf-windows` | Covered |
| "Strong Unix/Linux or Windows system Administration skills" | The shared topics | Linux Covered, Windows Thin |
| "client/server and distributed systems architectures" | `open`, `db#cap` | Covered |
| "DNS, HTTP, SSL, SFTP, TCP and UDP" | The shared topics; SFTP only in `design#files` | Covered. SFTP is Thin. |
| [Japan page][jp13]: S3 | `web#aws-storage`, `web#s3-types`, `web#s3-upload`, `web#s3-web`, `web#cf-oac`, `chg-hosting` | Thin. No question on versioning, replication, lifecycle rules or Object Lock in S3. |
| Japan page and [exam guide SOA-C03][soa1]: NFS and EFS | `web#aws-storage`, `linux#fstab` | Thin |
| The same: Lustre, FSx, DataSync, Transfer Acceleration, and Storage Gateway ([list of services][soa-scope]) | None, not even a quiz question or a word card | Missing |
| The same: AWS Backup ([domain 2][soa2]) | One mention each in `db#backup` and `support#u-lost` | Missing |
| Exam guide: EBS performance | `chg-disk`, `linux#ebs`, `db#iostat` | Thin |
| Japan page: SES email | `web#email`, the task `web#s-email` | Covered |
| Japan page: video delivery | `design#livevideo` | Thin |

### Media ([10597254], [10632692])

| Asked for | On the site | Verdict |
|---|---|---|
| "virtualization, orchestration and cloud computing (eg. Hypervisors, VMware, Xen)" (required) | `psk-virt` for hypervisors and VMware, not Xen; `k8s` | Thin |
| "network and operating system support" (required) | The shared topics | Covered |
| "information security and compliance" (required) | `websec`; `sec-frameworks` is about other jobs' rules | Thin |
| "database administration", "object oriented language", "continuous integration and continuous delivery" (required in London) | The `db-` topics, `coding#java`, `pipeline` | Covered |
| "digital video distribution technologies", "live streaming technologies" | `design#livevideo` | Thin |
| "MySQL, PostgreSQL, Apache, SNMP, Wireshark, or MPEG Transport Stream analyzers" | The `db-` topics, `linux#tcpdump`; none for Apache, SNMP and MPEG | MySQL, PostgreSQL and Wireshark Covered, the others Missing |
| "AWS CloudFront , Akamai, EdgeCast, Level 3, Limelight" | `cdn` | CloudFront Covered |
| MediaLive, MediaConvert, MediaConnect, MediaPackage, MediaTailor | None, not even a quiz question or a word card | Missing |

## 4. Is the material good enough

### Faults

| Where | Words on the page | What is wrong | Official page |
|---|---|---|---|
| `sup-ch-hadoop`, "What is big data, and what are the three Vs?" (`site/data/guide/support-chains-data.js`, lines 22 and 26) | Key points: "In a technical round, the interviewer asks one plain question, then keeps asking "why" or "what if" until you stop. Each chain below gives the spoken answer first" and "Definitions of big data are not needed. One sentence is enough." | None of the five key points answers the question, and the last one contradicts it. The spoken answer itself is right. | The [exam guide DEA-C01][dea1] asks for exactly this: "Define volume, velocity, and variety of data" (skill 1.2.9) |
| `sup-an`, "A Redshift query got slow. How do you troubleshoot it?" (`site/data/guide/support.js`, line 245) | Key points: "Athena bills by the data it scans." and "In Kinesis, one busy partition key throttles one shard." | Two of the three key points belong to other questions. It has no common mistake and no follow-up. The facts are right. | [Kinesis limits][kinesis] |
| `sup-ch-dw`, "What is the difference between a data warehouse and a database?" (`support-chains-data.js`, line 252) | Key points: "Copy on write rewrites a file when a row changes" and "With Lake Formation, a query must pass both IAM and Lake Formation." | Three of the five key points belong to other questions. The facts are right. | |
| `ginf-windows` (`site/data/guide/gaps-infra.js`, line 3276, and `research/49-gaps-infra-2026-12-23.md`, line 345) | "No open support posting names PowerShell administration or Windows Server" | Not true today | Windows Server: [10629574], [10632666], [10629571]. PowerShell: [10629336]. A Windows posting: [10629573]. |
| `network#sgnacl`, and in similar words `network#path` (`site/data/interview/network-topics-1.js`, lines 1300 and 1004) | "Security groups and network ACLs are not named in postings or interview reports" | Outdated since December 23, 2026 | [10636315] names "VPC, Security Groups, etc." |
| `sup-ch-ec2`, the part on Remote Desktop (`site/data/guide/support-chains-base.js`, line 211) | "AWS says it also works on Windows instances that are not set up for Systems Manager." | True, but the important half is missing. On such an instance, the runbook runs only with `Action=FixAll` and `AllowOffline=true`, and it stops the instance and makes an image first. Both commands under the answer use `Action=Custom`, so they would fail there. | [AWSSupport-TroubleshootRDP][rdp-runbook], "Offline remediation" |

**Corrected on December 24, 2026:** all six above, `sup-labs` and `sup-dep-patterns`. The two texts on data warehouses and the one on big data got their own key points and follow-ups, taken from their own words.

Three smaller ones: two key points of `sup-labs` explain how to use the practice files, `sup-dep-patterns` repeats its short answer as the first key point, and one key point of `sup-ch-db` is about keys, not about DELETE and TRUNCATE.

**Why the first three happen:** when a text has no key points of its own, the page fills them with the summary of the whole text (`drawSection` in `site/ask.js`). These texts hold three to five questions each, so the summary covers all of them. 14 texts still work that way. I looked at all 14, and these are the ones that are off.

**Not usable for this job:** `ginf-windows` asks for a script that changes 500 users. That's a question for an administrator, and it's one of only two in `windows`. `ginf-objstore` is about leaving S3 for Backblaze B2 or MinIO, so it doesn't count as storage practice.

### What I read, and what I checked it against

I read each answer as the site shows it, with its full text. "Right" means that the main claims match the official pages in the row. A claim that none of these pages covers was read, not verified. Analytics and Media have few questions of their own, so their rows are short. The answers on Spark and Kafka count for Analytics, too.

| Area | Read in full | Checked against | Result |
|---|---|---|---|
| Linux | `linux#boot`, `linux#full`, `linux#memory`, `linux#ways`, `linux#fstab`, `linux#process`, `linux#ebs` | [boot order][systemd], [free and available memory][proc], [deleted files that are still open][lsof], [mounting a volume][ebs-use], [the 60-second key][eic], [password for the serial console][serial], [no open port][ssm], [no encrypted root volume][ec2rescue] | Right |
| Windows | `ginf-windows`, `devops#iis`, `devops#windows`, `ginf-patch`, `sup-ch-ec2` (Remote Desktop) | [PowerShell versions][pwsh], [IIS][iis], [Windows password][getpw], [Remote Desktop][win-connect], [the runbook][rdp-runbook] | Right, except the two faults above |
| Networking | `network#elb`, `network#bgp`, `network#s2s`, `network#peer`, `network#nat`, `network#sgnacl`, `network#ospf`, `network#dns` | [NLB security groups][nlb], [VPC limits][vpc-limits], [VPN limits][vpn-limits], [route priority][vpn-route] | Right, except the outdated sentence |
| Databases | `db#slowcase`, `db#cantconnect`, `db#indexes`, `db#migrate`, `db#failover`, `db#scaledb`, `db#cpu`, `db#names` | [Database Insights][rds-pi], [connection problems][rds-trouble], [replica limits][rds-limits], [failover time][rds-failover], [index on an expression][pg-expr], [SQL Server waits][mssql], [Data Guard][dataguard] | Right |
| Big Data | `sup-hadoop`, `sup-ch-hadoop`, `sup-spark`, `dataeng#spark`, `dataeng#kafka`, `sup-ch-ml`, `chg-ml`, `chg-stream` | [HDFS defaults][hdfs], [HDFS on EMR][emr-hdfs], [YARN defaults][yarn], [Spark joins][spark-join], [Spark ANSI mode][spark-ansi], [Glue versions][glue] | Facts right, key points of one wrong |
| Analytics | `sup-an`, `sup-ch-dw`, `dataeng#snowflake` | [Athena engines][athena], [OpenSearch errors][opensearch], [Kinesis limits][kinesis] | Facts right, key points of two wrong |
| Deployment | `devops#pipe`, `sup-dep-codedeploy`, `devops#image`, `sup-dep-ecs`, `sup-dep-eks`, `sup-dep-terraform`, `devops#ansible` | [ECR sign-in][ecr], [ECS circuit breaker][ecs-cb], [stopped tasks][ecs-stop], [CodeDeploy settings][codedeploy], [EKS upgrade][eks-up], [multi-stage builds][docker-ms], [Terraform state in S3][tf-s3] | Right |
| Developer and Mobile Services | `web#web-rest`, `web#api-slow`, `web#sqs`, `web#lam-sometimes`, `web#lam-conc`, `web#web-cors`, `web#iot` | [SQS copies][sqs-once], [SQS visibility timeout][sqs-vis], [Lambda limits][lambda-limits], [Lambda scaling][lambda-scale], [API Gateway limits][apigw], [IoT life cycle][iot] | Right |
| Security | `web#iam-role`, `web#iam`, `web#web-attacks`, `web#crypto`, `web#sso`, `web#trail`, `web#waf`, `sup-chd-auto` | [AssumeRole][sts], [WAF rate rule][waf-rate], [WAF base rules][waf-base], [CloudTrail history][trail], [Config repair][config] | Right |
| Storage and Content Delivery | `web#cf-basics`, `web#cf-5xx`, `web#cf-oac`, `web#web-cache`, `web#cf-403`, `web#aws-storage`, `web#s3-types`, `web#s3-upload`, `web#email`, `chg-hosting`, `chg-disk` | [S3 speed][s3-perf], [S3 limits][s3-limits], [EBS changes][ebs-mod], [EBS types][ebs-types], [EFS][efs], [CloudFront 502][cf-502], [CloudFront and S3][cf-oac], [SES sandbox][ses] | Right |
| Media | `design#livevideo`, `psk-virt` | [HLS standard][hls], [RTMP at AWS][ivs] | Right, but not about AWS media services |

**Answers from the earlier review.** The ones that matter here were rewritten the same day (commits `61c1789` and `399b38d`): `sup-dep-basics`, `sup-chd-cfn2`, `sup-chd-k8s`, `sup-chd-config`, `sup-dep-ssm`, `sup-ch-ec2`, `sup-ch-lambda`, `sup-ch-spark`, `sup-bd`, `sup-ml`, `sol-ch-auth`, `network#proxy`, `network#p-partial`. I read their new short answers and key points. Each one answers its question and ends properly. I didn't check them against the documentation.

## 5. Tools

The number is how many of the 26 different posting texts name the tool in their qualifications.

| Tool | Texts | Where to practice | Verdict |
|---|---|---|---|
| Linux | 16 | `boot`, `process`, `disk`, `load`, `linux-in`, `linux-net` | Covered |
| Python | 14 | `scripts`, `code-puzzle`, `python-deep` | Covered |
| bash, shell | 9 | `sup-scripts`, `linux#script`, `linux#cmds` | Covered |
| Java | 10 | `coding#java`, `coding#spring`, `psk-langs` | Covered |
| JavaScript, Node.js | 7, 3 | `web#code-js`, `psk-langs` | Covered |
| Ruby, .NET or C#, PHP | 12, 9, 5 | Only parts of `psk-langs` | Thin |
| C++, Go | 4, 5 | `coding#cpp`; `coding#gobasics`, `coding#goroutines` | Covered |
| traceroute, iperf, dig, curl | 8 | `net-tools` | Covered |
| tcpdump, Wireshark | 2 | `linux#tcpdump` | Covered |
| Docker, Kubernetes | 2, 2 | `docker`; `k8s`, `k8s-bad`, `ecs-eks` | Covered |
| Jenkins, Ansible | 1, 1 | `devops#jenkins`; `devops#ansible`, `sup-chd-config` | Covered |
| Chef, Puppet | 1, 1 | Inside `sup-chd-config` | Thin |
| Hypervisors, VMware | 5 | `psk-virt` | Covered by one question |
| MySQL, PostgreSQL | 4, 4 | `db-slow`, `db-locks`, `db-copies`, `db-change` | Covered |
| Oracle, SQL Server | 3, 3 | `db#names`; `db#s-tempdb`, `db#s-log9002` | Thin |
| Spark, Hadoop, Hive | 3, 2, 2 | `stream`, `hadoop` | Covered |
| Kafka | 1 | `dataeng#kafka`, `sup-ch-spark` | Covered |
| Kinesis, Flink, OpenSearch, HBase | 1 each | Inside `sup-an`, `dataeng#trending`, `sup-an`, `sup-hadoop` | Thin |
| Lambda, API Gateway, IoT | 2 each | `lambda`, `lambda-ship`; `apigw`; `web#iot` | Covered |
| IAM, CloudTrail, SAML | 1 each | `iam`; `web#trail`; `web#sso` | Covered |
| AWS Config | 1 | Inside `sup-chd-auto` | Thin |
| CDN | 5 | `cdn` | Covered |
| SFTP | 1 | `design#files` | Thin |
| Windows Server | 3 | `windows`, `devops#windows`, `ginf-patch` | Thin |
| PowerShell | 1 | `ginf-windows`, `devops#windows` | Covered |
| Active Directory, Exchange | 2, 1 | `it-accounts`, `it-m365` | Thin |
| AI tools or agents | 6 | `ai-tools` | Covered |

**Named by a posting, with nothing to practice on the site:** R (5 texts), Xen (4), Scala as a language (1, only named in the Spark texts), MariaDB (2), RabbitMQ (1), the Elastic Stack with Logstash, Beats, Kibana and Fluentd (1), Solaris (1), Cisco, Juniper, Fortinet, SonicWall, Check Point and Palo Alto (2), hardware security modules (1), Apache web server (1), SNMP (1), and MPEG Transport Stream analyzers (1).

**Terraform, CloudFormation and Git: no posting names them.** They still belong to Deployment. CloudFormation is on the [Japan page][jp2] and in the [exam guide DOP-C02][dop1], and Terraform and Git are in the [exam guide SOA-C03][soa3]. If the tool list says "named in postings", don't count these three.

**Azure and Google Cloud** are in 4 texts, but only as examples: "any cloud platform (AWS, Azure, Google Cloud)". AWS is enough.

## 6. Verdict for each area

| Area | Verdict | Reason | The change that helps most |
|---|---|---|---|
| Linux | Good to build on | Both technical lines of the posting and nearly all reported questions are covered. Only Solaris and a slow network share are not. | Add one question on a slow or hanging NFS share. |
| Networking | Good to build on | Both postings are covered line by line, with 12 practice tasks in `hybrid` alone. Missing: network devices of other companies and AWS Network Firewall. | Add AWS Network Firewall, and a VLAN question. |
| Databases | Good to build on | Tuning, locks, copies, connections and migration are covered with many practice tasks. Oracle and SQL Server are Thin. | Add schema conversion, and one case each on Oracle and SQL Server in RDS. |
| Deployment, DevOps | Good to build on | All required lines are covered, and the answers with known faults were rewritten. | Nothing blocks it. |
| Developer and Mobile Services | Good to build on | All required lines and all reported questions are covered. .NET, PHP, Ruby and Connect are Thin. | Nothing blocks it. |
| Big Data | Good, with named gaps | Spark, Hive and HDFS are good. Glue and Athena are hidden, data lakes are Thin, and `hadoop` has no practice task. | Own key points for `sup-ch-hadoop`; own questions for Athena and Glue from the text in `sup-an`. |
| Security | Good, with named gaps | Sign-in, permissions, security groups and CloudTrail are covered. Missing: hardware security modules, GuardDuty, Security Hub, Macie and Inspector. AWS Config is Thin. | One question each on KMS with hardware modules, on AWS Config, and on findings from GuardDuty and Security Hub. |
| Analytics | Not good enough | Half of its first required line, the Elastic Stack and OpenSearch, has almost nothing, and Kinesis is hidden in a Redshift question. | A new topic for search and logs; own questions for Kinesis and OpenSearch from the text in `sup-an`. |
| Windows | Not good enough | Two questions, and neither is what a support candidate meets first. The good answer on Remote Desktop sits inside a question about a failed reboot. | Move Remote Desktop and the lost password into `windows`, after the correction in part 4; then add activation, joining a domain, and shared folders. |
| Storage and Content Delivery | Not good enough | The delivery half is good. The storage half has nothing on FSx, Storage Gateway and DataSync, and no question on S3 replication or AWS Backup. | A new topic for AWS storage. |
| Media | Not good enough | No question names an AWS media service, and live video has one design question. | Don't offer it for now. |

If an area isn't ready, offer it with a note that says what is missing, or leave it out until the change in the last column is done.

## 7. What the site offers

The list is in `site/data/focus.js`: for each specialty and tool, the topics and single questions that it brings forward, the topics that go to the extra sets when it isn't chosen, the words that find it in a posting, and its source.

- **Offered (8):** Deployment, Developer, Networking, Linux, Databases, Big Data, Security, and AI and machine learning. Big Data and Security also say what the site has little on.
- **Left out until their questions are written (4):** Analytics, Windows, Storage and Content Delivery, and Media. Their verdict above is "Not good enough".
- **Few reports:** a specialty with fewer than 5 interview reports says so. That's true for Developer (2), Databases (3), Security (1) and AI (0). Linux (2) needs no warning, because its topics are asked in every interview for this job.
- **Tools:** the number of a tool is its share of the 25 postings for cloud support, which are 23 different texts. Part 5 counts 26 texts, because it includes other support jobs. No posting names Terraform or CloudFormation. They are offered under More, because the exam guides and interview reports name them.
- **Not offered as tools, because the site has little to practice:** Ruby (43%), .NET or C# (30%), PHP (13%), Oracle (13%), and SQL Server (9%).

## What could not be checked

- **Whether teams in the United States use the same ten names.** The ten come from Berlin, AWS Japan, and the titles of postings in Mexico City, Seoul and Melbourne. The US postings for Support Engineer II and III name nine wider areas ([10619106], [10622538]).
- **What Windows interviews ask.** The posting names nothing about Windows, the Japan page neither, and no report says it. My list comes from the EC2 guide and the Support FAQ.
- **Interviews for Windows, Media, Security, and Storage and Content Delivery.** There is no report for the first two, one account for Security, and one thread about the format for Storage.
- **Whether data services come up in interviews today.** No report from 2024 or later in this repository names Spark, EMR, Glue, Athena, Redshift, Kinesis, Kafka or OpenSearch for an AWS support job in Big Data or Analytics.
- **The reports themselves.** I read them in the repository's notes, not on Glassdoor or Blind.
- **How current the Japan pages are.** They have no date, and one still names Pinpoint, which has ended.
- **The postings are from one day.** The lines from Seoul are preferred only, so they show what the team works with, not what a candidate must have.
- **One claim in `db#indexes`:** in MySQL, comparing a text column with a number stops the index. The MySQL manual refused my request.
- **One exam guide:** the guide for Machine Learning Engineer (MLA-C02) wasn't read. The one for AI Practitioner ([AIF-C01][aif]) was, domains 1 to 3, and the questions of the site's AI specialty follow it: basics of AI and ML, basics of generative AI, and uses of foundation models.
- **The rest of the answers.** I read the first 2 to 11 answers of each area, not all of them. The answers that were rewritten the same day were read only in their short form.

[10447523]: https://www.amazon.jobs/en/jobs/10447523/cloud-support-engineer-german-english-speaking-support-engineering-german-english-speaking
[10447524]: https://www.amazon.jobs/en/jobs/10447524/cloud-support-engineer-german-english-speaking-support-engineering
[10393765]: https://www.amazon.jobs/en/jobs/10393765/cloud-support-associate-german-english-speaking
[10530735]: https://www.amazon.jobs/en/jobs/10530735/cloud-support-engineer-support-engineering
[10567711]: https://www.amazon.jobs/en/jobs/10567711/cloud-support-associate-internship-april-2027-start-support-engineering
[10597254]: https://www.amazon.jobs/en/jobs/10597254/cloud-support-engineer-media-unified-operations-media
[10598341]: https://www.amazon.jobs/en/jobs/10598341/domain-specialist-engineer-aws-support-engineering
[10604682]: https://www.amazon.jobs/en/jobs/10604682/cloud-support-engineer-networking-aws-support-engineering
[10604683]: https://www.amazon.jobs/en/jobs/10604683/cloud-support-engineer-big-data-aws-support-engineering
[10604685]: https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering
[10604686]: https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering
[10619106]: https://www.amazon.jobs/en/jobs/10619106/support-engineer-ii-aws-support-engineering
[10622538]: https://www.amazon.jobs/en/jobs/10622538/support-engineer-iii
[10625253]: https://www.amazon.jobs/en/jobs/10625253/cloud-support-engineer-linux
[10629336]: https://www.amazon.jobs/en/jobs/10629336/cloud-support-engineer-storage-and-contents-delivery-support-engineering
[10629571]: https://www.amazon.jobs/en/jobs/10629571/cloud-support-engineer-development-mobile-services
[10629573]: https://www.amazon.jobs/en/jobs/10629573/cloud-support-engineer-windows
[10629574]: https://www.amazon.jobs/en/jobs/10629574/cloud-support-engineer-databases
[10629585]: https://www.amazon.jobs/en/jobs/10629585/cloud-support-engineer-databases
[10632666]: https://www.amazon.jobs/en/jobs/10632666/cloud-support-engineer-analytics
[10632692]: https://www.amazon.jobs/en/jobs/10632692/cloud-support-engineer-media-aws-products-and-vertical-support
[10634886]: https://www.amazon.jobs/en/jobs/10634886/cloud-support-engineer-big-data
[10634887]: https://www.amazon.jobs/en/jobs/10634887/cloud-support-engineer-networking-services
[10636315]: https://www.amazon.jobs/en/jobs/10636315/cloud-support-engineer-security-support-engineering
[search]: https://www.amazon.jobs/en/search.json?base_query=cloud%20support%20engineer&result_limit=100
[jp]: https://aws.amazon.com/jp/careers/teams/supportengineering/
[jp2]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee2/
[jp3]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee3/
[jp5]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee5/
[jp6]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee6/
[jp13]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee13/
[jp14]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee14/
[jp15]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee15/
[jp16]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee16/
[jp17]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee17/
[jp18]: https://aws.amazon.com/jp/careers/teams/supportengineering/employee18/
[faq]: https://aws.amazon.com/premiumsupport/faqs/
[aif]: https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html
[closed]: https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
[pinpoint]: https://docs.aws.amazon.com/pinpoint/latest/userguide/migrate.html
[guides]: https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html
[ans1]: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/advanced-networking-specialty-01-domain1.html
[scs1]: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain1.html
[scs2]: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain2.html
[scs3]: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain3.html
[scs4]: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain4.html
[scs5]: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03-domain5.html
[soa-scope]: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-in-scope-services.html
[soa2]: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain2.html
[soa1]: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html
[soa3]: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html
[dea1]: https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html
[dea3]: https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain3.html
[dop1]: https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html
[dop2]: https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html
[blind-an]: https://www.teamblind.com/post/aws-cloud-support-engineer-analytics-pszokhou
[blind-dep]: https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr
[blind-scd]: https://www.teamblind.com/post/subject-seeking-tips-for-cloud-support-engineer-scd-interview-at-aws-h0tbo2vz
[tw]: https://interview.tw/c/QOLX
[win-connect]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html
[win-start]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/common-messages.html
[rdp-runbook]: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-troubleshootrdp.html
[ec2rescue]: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html
[getpw]: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetPasswordData.html
[pwsh]: https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle
[iis]: https://learn.microsoft.com/en-us/iis/get-started/introduction-to-iis/introduction-to-iis-architecture
[systemd]: https://www.freedesktop.org/software/systemd/man/latest/bootup.html
[proc]: https://docs.kernel.org/filesystems/proc.html
[lsof]: https://lsof.readthedocs.io/en/latest/manpage/
[ebs-use]: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html
[eic]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-methods.html
[serial]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html
[ssm]: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html
[nlb]: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html
[vpc-limits]: https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html
[vpn-limits]: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html
[vpn-route]: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
[dms-sc]: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html
[rds-pi]: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html
[rds-trouble]: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html
[rds-limits]: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html
[rds-failover]: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html
[pg-expr]: https://www.postgresql.org/docs/current/indexes-expressional.html
[mssql]: https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-requests-transact-sql
[dataguard]: https://docs.oracle.com/en/database/oracle/oracle-database/19/sbydb/managing-oracle-data-guard-role-transitions.html
[hdfs]: https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/hdfs-default.xml
[emr-hdfs]: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html
[yarn]: https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-common/yarn-default.xml
[spark-join]: https://spark.apache.org/docs/latest/sql-performance-tuning.html
[spark-ansi]: https://spark.apache.org/docs/latest/sql-ref-ansi-compliance.html
[glue]: https://docs.aws.amazon.com/glue/latest/dg/release-notes.html
[athena]: https://docs.aws.amazon.com/athena/latest/ug/engine-versions.html
[opensearch]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html
[kinesis]: https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html
[ecr]: https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html
[ecs-cb]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html
[ecs-stop]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html
[codedeploy]: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
[eks-up]: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
[docker-ms]: https://docs.docker.com/build/building/multi-stage/
[tf-s3]: https://developer.hashicorp.com/terraform/language/backend/s3
[sqs-once]: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
[sqs-vis]: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
[lambda-limits]: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
[lambda-scale]: https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html
[apigw]: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html
[iot]: https://docs.aws.amazon.com/iot/latest/developerguide/life-cycle-events.html
[sts]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
[waf-rate]: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-high-level-settings.html
[waf-base]: https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html
[trail]: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html
[config]: https://docs.aws.amazon.com/config/latest/APIReference/API_RemediationConfiguration.html
[s3-perf]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
[s3-limits]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html
[ebs-mod]: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
[ebs-types]: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
[efs]: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
[cf-502]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
[cf-oac]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
[ses]: https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
[hls]: https://www.rfc-editor.org/rfc/rfc8216.txt
[ivs]: https://docs.aws.amazon.com/ivs/latest/LowLatencyUserGuide/what-is.html
