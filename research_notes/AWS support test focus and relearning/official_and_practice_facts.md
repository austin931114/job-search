# AWS Cloud Support assessment: what Amazon says it measures, and which facts AWS troubleshooting material actually uses (checked 2026-12-15)

Labels: **[Amazon]** official Amazon or AWS statement. **[AWS docs]** AWS user guide text. **[Count]** my own count, with the method stated in section 2. **[Candidate]** candidate report. **[Vendor]** test-prep vendor claim, low reliability. **[Snippet]** seen only in a search-result summary, not on a fetched page. Everything was read on 2026-12-15 unless a date is given. This extends `02-amazon-support-engineer-ii.md` and `03-assessment-fact-bank.md` and avoids repeating them.

## 1. What Amazon and AWS officially say the assessment and the role require

### Takeaway
Amazon publishes nothing about the content of the technical section for support roles. Its assessments page describes only work style surveys and work-sample simulations, in general terms. The role requirements are explicit and consistent, though. Postings ask for troubleshooting of an operating system (Linux or Windows) and of networking (HTTP/S, TCP/IP, DNS, OSI model, routing, firewalls), using tools such as traceroute, dig and curl. None of the 22 distinct current qualification texts mentions ports, status codes or any other numeric fact. AWS's own skills map (2023) is equally conceptual.

### Cited Findings

**Amazon's assessments page** (atoz.amazon, no date on the page; text read from the page source)
- [Amazon] Purpose: "we design them to measure key characteristics required for success in a role." Also: "Assessments also allow us to assess applicants consistently and equitably". [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] "The two common types of assessments are work style assessments and work sample simulations." [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] Work sample simulations "ask you to complete virtual tasks related to a specific position and typically take 20 minutes to one hour to complete". Tasks may be to "interpret data from a chart, answer a customer question, choose how to resolve an issue, multitask, or find the right info from multiple sources." [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] "The type and number of assessments will depend on the role you apply for". "Many assessments are also timed". "All assessments must be completed solely by the applicant." [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] On preparation: "...to help you prepare for technical evaluations and interviews. For all other roles, no advance preparation is required to complete the assessment(s). Just be yourself and do your best." The opening words, which name the roles that get prep material, were not captured. [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] On work style items: "Try not to overthink them or spend too much time on any one question." [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] The page names no technical or competency test. It gives no topics, question count or scoring for one. [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)

**Current AWS Support job postings.** All were posted in 2026 and read through the amazon.jobs search JSON on 2026-12-15. Nine queries returned 135 postings with "support" in the title. Of these, 69 are AWS Support postings. Many are identical (23 Support Engineer II postings in Dallas share one text), so I compared the 22 distinct qualification texts.
- [Amazon] Support Engineer II, job 10624392 (Dallas, posted 2026-12-09). Basic: "Experience with operational parameters and troubleshooting for three (3) or more of the following: Compute, Storage, Networking, CDN, Databases, DevOps, Big Data & Analytics, Security, or Application Development in a distributed systems environment". Also basic: "Experience building with AI and AI agents in daily engineering work". Preferred: "Knowledge of operating systems, hardware, storage, network, security, database administration, and cloud infrastructure" and "Understanding of the AWS Well-Architected Framework pillars". Scripting in Python, Ruby, C/C++/C#, Node.js, Java or PHP is preferred. [amazon.jobs 10624392](https://www.amazon.jobs/en/jobs/10624392)
- [Amazon] Support Engineer III, job 10622512 (Dallas, 2026-12-07), has the same list and adds "5+ years of systems administrator, engineering or technical IT/cloud operations support role experience". [amazon.jobs 10622512](https://www.amazon.jobs/en/jobs/10622512)
- [Amazon] Cloud Support Engineer, Networking, job 10604682 (Mexico City, 2026-11-13). Basic: "troubleshooting any operating system (Linux and/or Windows) and networking (HTTP/s, TCP/IP, DNS, OSI model, routing, switching, firewalls, LAN/WAN, traceroute, iperf, dig, CURL or related)". It also requires "Experience troubleshooting networking issues using tools such as traceroute, mtr, ping, iperf, dig/nslookup, cURL, tcpdump/Wireshark, or related". It also requires "Experience with the OSI model and networking protocols such as VLAN, IPsec, TCP, SSL, DNS, and BGP" and "Experience using AI tools or AI agents in engineering work". [amazon.jobs 10604682](https://www.amazon.jobs/en/jobs/10604682)
- [Amazon] Cloud Support Engineer, Big Data, job 10604683 (Mexico City, 2026-11-13), has the same OS and networking line as its first basic qualification. [amazon.jobs 10604683](https://www.amazon.jobs/en/jobs/10604683)
- [Amazon] Cloud Support Associate Internship, jobs 10567711 (Dublin), 10567708 (Cape Town) and 10567710 (Nairobi), posted 2026-10-02. Basic: "Basic knowledge of Networking and Databases" and "Basic knowledge of Operation Systems Windows and/or Linux". Preferred: "Knowledge of Networking fundamentals like CIDR notations, OSI model, DNS, HTTP, TCP/UDP, DHCP, routing, switching, subnets, NAT" and "Comfortable working in a Linux/Unix environment". [amazon.jobs 10567711](https://www.amazon.jobs/en/jobs/10567711)
- [Amazon] Cloud Support Associate (German and English), job 10393765 (Berlin, 2026-04-16), lists the same OS and networking line under preferred qualifications. [amazon.jobs 10393765](https://www.amazon.jobs/en/jobs/10393765)
- [Amazon] Cloud Support Engineer, Linux, job 10625253 (Seoul, 2026-12-10). Preferred: "Knowledge of Networking (TCP/IP, DNS) /Database" and "Knowledge of OS concepts / Linux/Unix Systems administration". [amazon.jobs 10625253](https://www.amazon.jobs/en/jobs/10625253)
- [Count] Term counts across the 22 distinct qualification texts (basic / preferred-only):
  - Linux/Unix 9 / 5. Windows 8 / 4. Scripting 4 / 11.
  - TCP/IP 4 / 5. DNS 4 / 9. HTTP 4 / 7. OSI 4 / 6. Routing 4 / 6.
  - Traceroute, dig and curl 4 / 3 each.
  - Subnet or CIDR 0 / 3 (the internships only).
  - AI tools or agents 6 / 0.
  - "port" or "ports" 0 / 0. "status code", "response code" or "error code" 0 / 0.
  - SQL 0 / 0. No Databases posting was live.

  Source: [amazon.jobs search](https://www.amazon.jobs/en/search?base_query=Cloud+Support+Engineer)
- [Amazon] No live Cloud Support posting with Databases, Analytics or AI/ML in the title was returned on 2026-12-15. Older Database and Data Insight Analytics postings (2866082, 2953544, 2832603, 2797133) now return HTTP 404. Example: [amazon.jobs 2866082](https://www.amazon.jobs/en/jobs/2866082)

**AWS support skills map** ("AWS Skills to Jobs: Cloud Support Associate Competencies", copyright 2023, 10 slides). I extracted the text by machine, and short words such as "of" and "to" were lost. The items below are close paraphrases, and quoted fragments are contiguous in the extraction. [Skills map PDF](https://pages.awscloud.com/rs/112-TZM-766/images/AWS%20STJ%20Cloud%20Support%20Associate%20Skills%20Map.pdf)
- [Amazon] **Networking:**
  - knowledge of addressing, subnetting and routing
  - LAN and WAN, including private circuits, Internet and VPN connectivity
  - "network services like DNS, DHCP, NTP"
  - the OSI layers and why they matter
  - what switches, routers and load balancers do
  - physical media (fiber, copper)
- [Amazon] **Security:**
  - IAM and AAA (authentication, authorization, access) principles
  - "network security principles including access lists, security groups, and firewalls"
  - monitoring system activity and investigating breaches
- [Amazon] **Operating systems:**
  - preparing a new OS for production (user accounts, hardening, patching)
  - server maintenance
  - monitoring health through "CPU, Memory, Network I/O" and disk I/O metrics
  - software installation and change management
  - logging
  - OS backup and recovery
- [Amazon] **Problem solving:**
  - how to troubleshoot a network connectivity problem "including tests and tools"
  - responding to a security incident, including escalation and documentation
  - using several sources of information
  - testing a change before it is deployed
- [Amazon] **Database:**
  - database types and their use cases "(SQL, NoSQL, Data Warehouse)"
  - using SQL to get a subset of data from a database
  - design practices for performance and availability
  - how to back up, restore and migrate databases
- [Amazon] **Other categories:**
  - Cloud Computing: virtualization, comparing core services, serverless and containers.
  - Programming/Scripting: Python, JavaScript, Java, C++ or C#; conditionals, loops and functions; Infrastructure as Code; CI/CD terms.
  - Business Acumen: documentation, explaining to stakeholders "with different technical depth", curiosity.
- [Count] The skills map contains no port numbers, HTTP status codes, permission modes, signal numbers or CIDR constants. [Skills map PDF](https://pages.awscloud.com/rs/112-TZM-766/images/AWS%20STJ%20Cloud%20Support%20Associate%20Skills%20Map.pdf)

**AWS training aimed at support roles**
- [Amazon] AWS re/Start: "learners build Linux, Python, networking, security, database, automation, and core AWS Cloud skills". It gives "job-specific training for roles such as technical support specialist, systems administrator, cloud automation lead, up to infrastructure engineer". [AWS re/Start](https://aws.amazon.com/training/restart/)
- [Amazon, hosted on Coursera] AWS Cloud Support Associate Professional Certificate:
  - a "7 course series" of "professional training designed by AWS"
  - "Cloud Support Associates support customers in deploying, managing, and troubleshooting their applications and infrastructure on the AWS cloud platform."
  - skill tags include General Networking, Network Security, Network Protocols, Web Servers and Computer Systems
  - one course covers "AWS database and storage offerings, including Amazon Relational Database Service (Amazon RDS), Amazon DynamoDB, and Amazon S3"
  - "18 hands-on labs"

  Source: [Coursera certificate](https://www.coursera.org/professional-certificates/aws-cloud-support-associate)

**Candidate reports, for comparison**
- [Candidate, Snippet] Reddit r/awsjobs (March 2025): the Cloud Support Associate assessment wants "good knowledge of network troubleshooting (TCP/IP, DNS, routing, switching, firewalls, LAN/WAN, traceroute, iperf, dig, cURL or related)". A commenter suggested the CompTIA Network+ syllabus. The wording copies the job posting. [Reddit mirror](https://redlib.ssps.io/r/awsjobs/comments/1jaiodq/how_to_prepare_for_cloud_support_associate)
- [Candidate, Snippet] Glassdoor (Cloud Support Associate pages, dates vary): a 1.5-hour online assessment with a job simulation, a multiple-choice general technical test, and work-style questions. Reported topics are Linux basics, networking troubleshooting, SQL queries and AWS core services. [Glassdoor CSA](https://static.glassdoor.com.au/Interview/Amazon-Web-Services-Cloud-Support-Associate-Interview-Questions-EI_IE7470741.0,19_KO20,43.htm)

### Inferences
- (a) **What the technical section measures.** It most likely measures applied troubleshooting in networking and operating systems, plus the chosen profile domains, at the level the postings and skills map describe: protocols, layers, tools and reasoning ("describe how to troubleshoot a network connectivity problem including tests and tools"). No official source names a single number, so memorizing long numeric tables is unlikely to be what it rewards.
- Numbers matter where they are themselves the diagnostic step: 443 allowed outbound, 1024-65535 in a network ACL, 22 for SSH, and 502 versus 504. Section 2 shows these.
- For Support Engineer II, the posted bar is breadth (three of nine domains) plus working with AI tools. The AI requirement is about using AI and agents in daily work, not about machine learning theory.
- Subnetting and CIDR are named officially (skills map, internship postings). Basic subnet arithmetic therefore belongs in study even though troubleshooting articles rarely spell it out.

### Gaps
- No Amazon page describes the technical section's topics, question count, timing or scoring. The atoz page carries no date.
- The opening of Amazon's sentence about which technical roles get preparation material was not captured.
- The skills map dates from 2023, and its extracted text lost short words.
- The 2026-12-15 search results held no live US generalist Cloud Support Associate or Cloud Support Engineer posting. Current US AWS Support hiring in the results is Support Engineer II and III, plus one Unified Operations Media posting.
- Skill Builder learning plans for support roles were not re-checked in this run. The courses listed in `02-amazon-support-engineer-ii.md` stand as before.

## 2. Which numbers and named lists recur in AWS's own troubleshooting material, ranked

### Takeaway
In AWS's own troubleshooting text, named concepts recur far more often than numbers. Only 8.9% of sampled Knowledge Center articles cite any explicit "port N". The core that recurs across both corpora is short:
- security group versus network ACL
- ephemeral return ports 1024-65535
- route tables and the 0.0.0.0/0 default route through an internet or NAT gateway
- port 443, then port 80
- access denied (403) with explicit versus implicit deny
- "Connection timed out" versus "Connection refused"
- the ELB meanings of 502, 503 and 504, plus health checks
- SSH on port 22 with a key file set to chmod 400
- a handful of tools: curl, ping, telnet or nc, nslookup or dig, VPC Flow Logs, Reachability Analyzer, AWSSupport runbooks, EC2 Serial Console

Database ports, metadata and DNS addresses, TCP flags and container exit codes are needed only inside specific case families.

### Cited Findings

**How I counted**
- [Count] **Population.** The Knowledge Center listing reported 4,603 English articles on 2026-12-15. [KC listing](https://repost.aws/knowledge-center/all)
- [Count] **Why a crawl.** repost.aws publishes no Knowledge Center sitemap; its sitemaps list community questions only. The listing caps page size at 100, and later pages need server-issued tokens.
- [Count] **Crawl.** I crawled breadth-first from the 100 newest articles, following links between articles, and kept only the article body (comments excluded).
- [Count] **Stop point.** After 955 articles (20.7% of 4,603), repost.aws began returning HTTP 202 bot challenges (AWS WAF). I stopped there and did not try to get around them.
- [Count] **Sample composition by slug prefix:** EC2 39, VPC 12, ELB/ALB/NLB 41, RDS/Aurora 24, S3 16, VPN 31, Direct Connect 25, Route 53 2, EMR 38, CloudFormation 36, API Gateway 31, EKS 30, Lambda 29, SageMaker 28, ECS 27, Elastic Beanstalk 27, Bedrock 24, other 222.
- [Count] **Last-updated year:** 2026: 392; 2025: 260; 2024: 169; 2023: 90; 2022 or earlier: 44.
- [Count] **Core infrastructure subset** (211 articles): slugs starting ec2, vpc, elb, alb, nlb, rds, aurora, s3, route53, direct-connect, vpn, transit-gateway, cloudfront, lightsail, efs or ebs. Some "ebs" slugs turned out to be Elastic Beanstalk articles.
- [Count] **Unit of count.** An article counts once if its body matches at least once (document frequency).
- [Count] **Patterns.** Port patterns need port context ("port 22", "TCP 22", "22/tcp", "FromPort": 22). HTTP codes need context ("HTTP 502", "502 Bad Gateway", "error 504").
- [Count] **Checks.** I spot-checked matches for false positives. One bare-number pattern (exit code 137) caught an IP address, and I tightened it.
- [Count] **Core-subset patterns.** The core-subset run used a slightly simpler pattern set, so its port-80 and DNS figures can differ a little from the full-sample figures.
- [Count] **Second corpus: AWS user guides.** I took every page under a "Troubleshoot..." node in the table of contents of:
  - EC2 User Guide (46 pages)
  - RDS User Guide (38)
  - S3 User Guide (18)
  - ELB guides (Application 1, Network 1, Classic 7)
  - VPC User Guide (5)

  That makes 116 pages. I also took the Route 53 Developer Guide troubleshooting chapter (17 pages). The same patterns were used. Sources: [EC2 guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html), [Route 53 troubleshooting](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html)

**Ranked counts.** All are [Count]; method above.

Tier 1: recurs in both corpora and is central to common connectivity and permission cases.

| Fact | KC sample, n=955 | KC core subset, n=211 | Guide troubleshooting pages, n=116 |
|---|---|---|---|
| Security group (rules; stateful) | 170 (17.8%) | 49 (23.2%) | 27 (23.3%) |
| Route table | 93 (9.7%) | 44 (20.9%) | 5 (4.3%) |
| Access denied ("AccessDenied" or "Access Denied") | 89 (9.3%) | n/a | 11 (9.5%); 8 of the 18 S3 pages |
| Network ACL (stateless) | 82 (8.6%) | 39 (18.5%) | 10 (8.6%) |
| Port 443 | 71 (7.4%) | 18 (8.5%) | 3 (2.6%) |
| NAT gateway / internet gateway | 56 (5.9%) / 46 (4.8%) | n/a | 3 / 7 |
| Health check / idle timeout | 47 (4.9%) / 11 (1.2%) | n/a | 6 / 3 |
| IAM evaluation terms (SCP, permissions boundary) / "explicit deny" | 45 (4.7%) / 23 (2.4%) | n/a | 9 (7.8%) / 5 (4.3%) |
| "Connection timed out" or "timed out" | 36 (3.8%) | n/a | 12 (10.3%) |
| HTTP 403 written as a status code | 32 (3.4%) | n/a | 6 (5.2%) |
| 0.0.0.0/0 | 31 (3.2%) | 16 (7.6%) | 3 (2.6%) |
| Port 80 | 24 (2.5%) | 11 (5.2%) | 0 by pattern |
| HTTP 502, 503 or 504 | 23 (2.4%) | 7 (3.3%) | 6 (5.2%); 4 of the 9 ELB pages |
| Ephemeral ports 1024-65535 | 18 (1.9%) | 8 (3.8%) | 2 (1.7%) |
| Command-line tools | curl 73 (7.6%), ping 27, telnet 26, nslookup 23, nc/netcat 16, dig 14, traceroute 9, tcpdump 7, mtr 3 | n/a | ping 5, telnet 3, dig 3, nslookup 2, curl 2, nc 2, tcpdump 2, traceroute 1 |
| AWS-native tools | AWSSupport-* runbooks 47 (4.9%), VPC Flow Logs 28 (2.9%), "status check" 21 (2.2%), EC2 Serial Console 13 (1.4%), Reachability Analyzer 12 (1.3%) | n/a | runbooks 6, Flow Logs 3, status check 8, Serial Console 9 (of 46 EC2 pages), Reachability Analyzer 1 |

Tier 1 but narrow: one canonical value, central to one very common case.

| Fact | KC sample | KC core subset | Guide pages |
|---|---|---|---|
| SSH, any mention / explicit "port 22" | 64 (6.7%) / 4 (0.4%) | 19 (9.0%) / 3 (1.4%) | 1 page (EC2 connection troubleshooting) |
| chmod 400 on the private key | 0 | 0 | 1 page ("chmod 0400 .ssh/my_private_key.pem") |
| RDP, any mention / port 3389 | 13 (1.4%) / 2 (0.2%) | 6 (2.8%) / 2 (0.9%) | 2 (1.7%) |

Tier 2: needed within specific case families.

| Fact | KC sample | Guide pages | Where it clusters |
|---|---|---|---|
| Throttling (ThrottlingException, Rate exceeded, SlowDown, 429) | 25 (2.6%) | 3 | Bedrock, IAM, CloudFormation, API Gateway |
| HTTP 400 / 500 / 404 / 401 / 429 as codes | 18 / 8 / 6 / 5 / 4 | 7 / 2 / 1 / 1 / 1 | API Gateway, ELB, S3 |
| IMDS 169.254.169.254 | 13 (1.4%) | 1 | EC2, Systems Manager |
| TCP flags: RST or reset / SYN / ACK / FIN; "three-way handshake" | 13 / 9 / 8 / 4; 3 | RST 3, FIN 2, SYN 0, ACK 0 | ELB, NLB, VPN, Direct Connect |
| Out of memory or OOM killer; exit code 137 | 13 (1.4%); 6 (0.6%) | OOM 3 | EMR, ECS, EKS |
| ICMP | 11 (1.2%) | 4 | ping, path MTU |
| DNS names: TTL / CNAME / A record / Alias | 10 / 10 / 8 / 8 | 0 in the 116; Route 53 chapter: TTL 3, Alias 2, NS 2, CNAME 1 of 17 | Route 53, API Gateway custom domains |
| Database ports 3306 / 5432 / 1433 / 1521 | 6 / 4 / 1 / 1 (9 articles, 0.9%) | 5 / 3 / 1 / 0 of the 38 RDS pages | RDS, Aurora, DMS |
| DNS port 53 / over both UDP and TCP | 8 (0.8%) / 3 (0.3%) | 1 / 0 | Route 53 Resolver, ECS, Lambda |
| BGP port 179 | 7 (0.7%) | 0 | VPN, Direct Connect |
| TLS version named (TLS 1.0 to 1.3); "openssl s_client" | 6 (0.6%); 13 (1.4%) | 3; 0 | ELB, API Gateway |
| MTU; 9001 or jumbo frames | 5 (0.5%); 4 (0.4%) | 1; 1 | VPC, Direct Connect, VPN |
| SIGKILL or kill -9; SIGTERM or kill -15 | 5 (0.5%); 2 (0.2%) | 0; 0 | EMR, ECS |
| Amazon DNS 169.254.169.253 / "VPC plus two" resolver | 3 / 4 | 0 / 0 | EC2, VPC, Route 53 |

**What AWS's documents say about the central items**
- [AWS docs] **EC2 Linux connection errors.** The troubleshooting page names these errors: "Connection timed out", "Permission denied or connection closed by [instance] port 22", "Unprotected private key file" and "Permission denied (publickey)".
  - "The network ACLs must allow inbound SSH traffic from your local IP address on port 22."
  - The key-file fix is "chmod 0400 .ssh/my_private_key.pem".
  - Return traffic needs "ephemeral ports (1024-65535)".

  Source: [EC2 connection troubleshooting](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html)
- [AWS docs] **ALB HTTP 502** causes include:
  - "The load balancer received a TCP RST from the target when attempting to establish a connection"
  - "The target closed the connection with a TCP RST or a TCP FIN while the load balancer had an outstanding request to the target"
  - malformed target responses
  - Lambda errors or throttling
  - "an SSL handshake error when connecting to a target"

  Source: [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)
- [AWS docs] **ALB HTTP 503:** "The target groups for the load balancer have no registered targets, or all of the registered targets are in an unused state." [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)
- [AWS docs] **ALB HTTP 504** causes:
  - "The load balancer failed to establish a connection to the target before the connection timeout expired (10 seconds)."
  - "The target did not respond before the idle timeout period elapsed."
  - The network ACL "did not allow traffic from the targets to the load balancer nodes on the ephemeral ports (1024-65535)."

  Source: [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)
- [AWS docs] **The same ALB page has a full code table.** It includes at least 400, 401, 403, 405, 408, 413, 414, 500, 501, 502, 503, 504, 505, 507, 561 and 562. My extraction showed only the first 16 code headings, so the table may be longer. [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)
- [AWS docs] **S3 access denied (403 Forbidden).** The page separates explicit from implicit denial. It has cause sections for:
  - Requester Pays
  - bucket policies and IAM policies
  - ACL settings
  - S3 Block Public Access
  - encryption settings
  - Object Lock
  - VPC endpoint policies
  - AWS Organizations policies (service control policies and resource control policies)
  - CloudFront distribution access
  - access point settings

  Source: [S3 403 troubleshooting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html)
- [AWS docs] **RDS connection troubleshooting** checks the security group, the endpoint and the port. Its example is the default port 3306 blocked because "your company has firewall rules blocking connections to that port". The RDS Proxy page tests with `nc` against 3306 and 5432. The SQL Server page shows port 1433 with "No connection could be made because the target machine actively refused it". Sources: [RDS can't connect](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html), [RDS connect troubleshooting](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToInstance.Troubleshooting.html), [RDS Proxy troubleshooting](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.troubleshooting.html)
- [AWS docs] **Ephemeral ranges by client.** "Many Linux kernels (including the Amazon Linux kernel) use ports 32768-61000." "Requests originating from Elastic Load Balancing use ports 1024-65535." "Windows Server 2008 and later versions use ports 49152-65535." "A NAT gateway uses ports 1024-65535." "AWS Lambda functions use ports 1024-65535." [VPC custom network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html)
- [AWS docs] **Subnet sizing.** A subnet's IPv4 size is "between a /28 netmask and /16". "The first four IP addresses and the last IP address in each subnet CIDR block are not available": the network address, .1 for the VPC router, .2 for DNS, .3 reserved for future use, and the last address because broadcast is not supported. [VPC subnet sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)
- [AWS docs] **VPC CIDR blocks.** VPC sizes run from /16 (65,536 addresses) to /28 (16 addresses). AWS recommends the RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. It warns that some services, such as AWS Cloud9 and Amazon SageMaker AI, use 172.17.0.0/16. [VPC CIDR blocks](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html)
- [AWS docs] **Amazon DNS.** The Route 53 Resolver "is located at 169.254.169.253" and at the VPC's primary private IPv4 CIDR base "plus two". [Amazon DNS concepts](https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html)
- [AWS docs] **Instance metadata (IMDS).** It is at 169.254.169.254 and [fd00:ec2::254]. IMDSv2 gets its token from /latest/api/token. In containers, the hop limit may need raising. [IMDS retrieval](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html)
- [AWS docs, KC] **TCP flags in AWS form.** A Knowledge Center article (updated 2026-09-24) tells engineers to check the VPC Flow Logs tcp-flags field for "SYN, value 2", "SYN-ACK, value 18", "FIN, value 1" and "RST, value 4". The point is to see whether the client or the target sends the resets. [KC nlb-connectivity-identify](https://repost.aws/knowledge-center/nlb-connectivity-identify)
- [AWS docs, KC] **Signals show up as container exit codes.** One article reads: "exit code 137 (out of memory) or 143 (SIGTERM)" for Spark on EMR on EKS. Another says to look for "tasks with **137** or **139** exit codes" for ECS out-of-memory errors. Sources: [KC emr-eks-spark-driver-executor](https://repost.aws/knowledge-center/emr-eks-spark-driver-executor), [KC ecs-resolve-outofmemory-errors](https://repost.aws/knowledge-center/ecs-resolve-outofmemory-errors)
- [AWS docs, KC] **Dedicated SSH article.** The Knowledge Center has a dedicated SSH-errors article, first published 2020-04-01 and updated 2026-06-17. It was not in the 955-article sample; I saw it while testing. [KC ec2-linux-resolve-ssh-connection-errors](https://repost.aws/knowledge-center/ec2-linux-resolve-ssh-connection-errors)

### Inferences
- **Evidence-ranked short list to keep.** The order blends frequency in both corpora with how central the fact is to the most common case types:
  1. Security group (stateful) versus network ACL (stateless, so it needs return traffic on ephemeral ports). Plus route tables, 0.0.0.0/0, internet gateway versus NAT gateway.
  2. Port 443, then 80. These are the most cited port numbers, usually as "allow outbound 443 to the AWS endpoint".
  3. Access denied and HTTP 403: explicit versus implicit deny, and the policy types that can deny (identity, bucket or resource policy, SCP or RCP, permissions boundary, VPC endpoint policy, Block Public Access, KMS).
  4. "Connection timed out" (the path is blocked: security group, ACL, route or firewall) versus "Connection refused" (nothing is listening) versus "Permission denied (publickey)" (an authentication failure).
  5. Ephemeral ports 1024-65535 as the safe network ACL range. Knowing that Linux clients use 32768-60999 by default (the kernel's ip-sysctl page; AWS's page still gives 61000, the default of older kernels such as Linux 4.1) and Windows 49152-65535 is a bonus.
  6. ELB 502 (the target reset, refused or sent a bad response), 503 (no registered or healthy targets) and 504 (the target timed out: connect timeout 10 s, or the idle timeout), plus health checks.
  7. SSH on 22 with the key file at chmod 400 (0400), and RDP on 3389. Narrow, but tied to the single most common EC2 case.
  8. Tool choice: curl, ping, telnet or nc for port tests, nslookup or dig, traceroute or mtr, tcpdump. Then the AWS-native tools: VPC Flow Logs, Reachability Analyzer, AWSSupport runbooks, EC2 Serial Console, status checks.
  9. Tier 2 items, kept for the profiles you chose: database ports 3306, 5432, 1433 and 1521 (Databases); IMDS 169.254.169.254; Amazon DNS 169.254.169.253 or VPC plus two; TTL, CNAME and Alias; throttling or 429; TCP RST and SYN; exit code 137 or OOM (Analytics: Spark on EMR); BGP 179 and MTU 9001 (only for a Networking profile).
- **The 128 + signal rule.** Exit codes follow the Unix convention of 128 plus the signal number: 137 = 128 + 9 (SIGKILL), 143 = 128 + 15 (SIGTERM), 139 = 128 + 11 (SIGSEGV). This is general Unix knowledge, not quoted from an AWS page. It explains why 9 and 15 are the only signal numbers that appear in AWS material.
- **Subnet arithmetic.** It almost never appears in troubleshooting text. It is still named in the skills map and the internship postings, and AWS's "minus 5 reserved addresses" rule is short and stable. Keep one or two questions and cut variants.

### Gaps
- The Knowledge Center sample is 20.7% of the population. It is a link-following sample from the newest articles, not a random one. Route 53 (2 articles), EC2 (39) and ElastiCache (7) are under-represented, and Amazon MSK has none. The AWS WAF challenge stopped the crawl.
- Counts measure how often a fact appears in AWS's written guidance. They do not measure case volume. AWS publishes no case-volume data by issue type that I found.
- Regex matching can miss unusual phrasings, for example a port named only in a table cell.
- The guide corpus covers only troubleshooting chapters, not whole guides.
- The ALB status-code list may be longer than the 16 codes captured.

## 3. Which commonly drilled facts are rarely needed in AWS support work

### Takeaway
Many popular drill items never or almost never appear in AWS troubleshooting text. These include cache and streaming ports, Hadoop ports, SMTP and Kerberos ports, signal numbers other than 9 and 15, DNS record types beyond A, AAAA, CNAME, Alias and NS, the ALB-only status codes, and chmod values other than 400 and 600. VPC design constants (5 reserved addresses, /16 to /28, RFC 1918 by name) are also absent from troubleshooting text. They are official and cheap to learn, though, so keep one question each rather than many. Some zero counts are weak evidence, because the sample under-represents the services that use those ports.

### Cited Findings
- [Count] **Zero in all 955 sampled Knowledge Center articles:**
  - Redis 6379, Memcached 11211
  - Kafka 9092, MSK 9094/9096/9098
  - YARN 8088, Spark history 18080
  - SMTP 25/587/465, Kerberos 88, WinRM 5985/5986
  - 100.64.0.0/10
  - the phrase "five reserved addresses" or "first four IP addresses", any "/16 to /28" statement, and "RFC 1918" by name
  - ALB-only codes 460/463/464/561
  - chmod 400, and the "Unprotected private key" message
  - SIGHUP, SIGINT
  - DNS record types MX, TXT, SOA, PTR, SRV, CAA, and NAPTR/DS/DNSSEC

  Method in section 2. [KC listing](https://repost.aws/knowledge-center/all)
- [Count] **Near zero in the Knowledge Center sample:**
  - MongoDB/DocumentDB 27017: 3, all in DMS or DocumentDB articles
  - HDFS ports 8020/9870/50070: 2
  - NFS/EFS 2049: 2
  - LDAP 389/636: 1
  - SMB 445: 1
  - SIGSEGV or segfault: 1
  - AAAA: 1, NS: 1
  - chmod 644 or 755: 5 (Lambda packaging). chmod 700: 2. chmod 600: 1.
  - "three-way handshake": 3
- [Count] **AWS user guide troubleshooting pages (116):**
  - 5 reserved addresses: 0. /16 to /28: 0. RFC 1918 named: 1.
  - Redis, Kafka, MongoDB, HDFS, SMTP, Kerberos and WinRM ports: 0.
  - Any signal name: 0.
  - DNS record types: 0.
  - ALB-only codes: 1 (the ALB troubleshooting page).
- [Count] **Route 53 troubleshooting chapter (17 pages):**
  - A record 0, AAAA 1, CNAME 1, Alias 2, NS 2, TTL 3, DNSSEC or DS 2 (one dedicated DNSSEC page)
  - SOA, MX, TXT, PTR, SRV and CAA: 0
  - dig, nslookup and "port 53": 0

  The pages that matter are about name servers not matching, TTL delay after changes, and domain status. Source: [Route 53 new DNS settings not in effect](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html)
- [Count] **Postings:** 0 of 22 distinct qualification texts mention ports or status codes. [amazon.jobs 10604682](https://www.amazon.jobs/en/jobs/10604682)
- [Amazon] **Skills map:** no numeric facts at all (section 1). [Skills map PDF](https://pages.awscloud.com/rs/112-TZM-766/images/AWS%20STJ%20Cloud%20Support%20Associate%20Skills%20Map.pdf)
- **Evidence the other way, so cut with care:**
  - [AWS docs] AWS does publish a full ALB status-code table, so long code lists do exist in official material, even if Knowledge Center articles concentrate on 403, 502, 503, 504, 400 and 429. [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)
  - [AWS docs] The 5 reserved addresses, the /16 to /28 limits and the RFC 1918 ranges are stated plainly in the VPC User Guide, and subnetting is named in the skills map and internship postings. [VPC subnet sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)
  - [Count] Port 27017 is the DocumentDB port. Port 6379 matters for ElastiCache Redis or Valkey cases. The sample held only 2 DocumentDB and 7 ElastiCache articles and no MSK articles, so the zero counts for these ports are weak evidence. [KC listing](https://repost.aws/knowledge-center/all)
  - [AWS docs, KC] Signal knowledge does appear, indirectly, through exit codes 137, 143 and 139 in EMR and ECS articles. [KC emr-eks-spark-driver-executor](https://repost.aws/knowledge-center/emr-eks-spark-driver-executor)

### Inferences
- **Cut first:**
  - obscure service ports (Kafka and MSK, HDFS and YARN, Spark UI, Kerberos, WinRM, SMTP variants, LDAP)
  - signal numbers other than 9 and 15 (keep "137 = killed, usually OOM" and "143 = SIGTERM")
  - DNS record types SOA, PTR, SRV, CAA, NAPTR and DS
  - ALB-specific codes 460 to 464 and 561/562
  - chmod values other than 400 and 600
  - full HTTP status tables (keep 400, 401, 403, 404, 429, 500, 502, 503, 504)
- **Keep one question each:** 5 reserved addresses per subnet; /16 to /28; the RFC 1918 ranges; 169.254.169.254; 169.254.169.253 or VPC plus two; DNS over UDP and TCP 53; MX and TXT only if a question is about email or domain verification.
- **Keep only if the profile matches:** 6379 and 27017 (Databases), Spark and YARN concepts rather than port numbers (Analytics or Big Data).

### Gaps
- The sample has too few Route 53, ElastiCache, DocumentDB and MSK articles to judge their ports and record types from the Knowledge Center alone. The Route 53 guide chapter partly covers this for DNS.
- No source shows what the vendor or real test questions contain, so "rarely needed at work" cannot be fully equated with "rarely tested".

## 4. What third-party test-prep vendors claim the test covers (low reliability)

### Takeaway
Only JobTestPrep publishes a specific description of the AWS Support Engineer assessment. Practice4Me, iPREP and AssessmentDay have no AWS-support-specific pages that I could find. JobTestPrep's topic list matches the job postings closely. Its specific claims (24 questions, timing) are unverified, and its own sample question has a doubtful answer.

### Cited Findings
- [Vendor] **JobTestPrep, "AWS Online Assessment Test [2026]"** (copyright 2026, screenshots dated 2026-05-05). Cloud Support Engineer section:
  - three parts: "Work Simulation", "Technical Knowledge" and "Work Style"
  - the assessment "focuses on your ability to troubleshoot technical issues, analyze systems, and respond effectively to real-world problems"
  - Technical Knowledge has "24 multiple-choice questions"
  - topics: IP addressing and routing; DNS queries and resolution; firewalls and network security; UNIX/Linux commands; FTP and connectivity issues; application layer protocols; HTTP response codes and errors

  Source: [JobTestPrep AWS assessment](https://www.jobtestprep.com/aws-assessment-test)
- [Vendor] **JobTestPrep timing is inconsistent.** It says the whole assessment "typically takes around 1.5 to 2 hours", but its FAQ says about 1 to 2 hours. It admits its materials "are not identical to" the real assessments. [JobTestPrep AWS assessment](https://www.jobtestprep.com/aws-assessment-test)
- [Vendor] **JobTestPrep's sample technical question looks wrong.** It asks what a stateful firewall maintains and marks "IP route" as correct, explaining the Linux `ip route` command. A stateful firewall tracks connection state, not the routing table. [JobTestPrep AWS assessment](https://www.jobtestprep.com/aws-assessment-test)
- [Vendor] **JobTestPrep's sample Work Simulation item** is a customer slowdown with metrics. The keyed answer is storage performance, citing CPU wait time of about 98-99% and IOPS near the limit. [JobTestPrep AWS assessment](https://www.jobtestprep.com/aws-assessment-test)
- [Vendor, Snippet] **A UK JobTestPrep page** says the general AWS technical assessment centers on system design, compute, cloud migration and cloud design, and is "platform agnostic". This was seen in a search summary only. [JobTestPrep UK](https://www.jobtestprep.co.uk/aws-assessment)
- [Vendor] **iPREP** search results covered only AWS Certified Cloud Practitioner prep, not the support assessment. [iPREP CLF-C02](https://www.iprep.online/courses/aws-certified-cloud-practitioner-clf-c02-exam-prep/)
- [Vendor] **Practice4Me and AssessmentDay:** no AWS Cloud Support assessment content was found in three searches. [JobTestPrep, the only vendor found](https://www.jobtestprep.com/aws-assessment-test)

### Inferences
- JobTestPrep's topic list reads like a paraphrase of the posting's networking line plus "HTTP response codes". Treat it as a reasonable topic outline, not as evidence of question content or count.
- HTTP response codes are the only numeric category any vendor names. Ports, chmod modes, signals and CIDR constants are not named by vendors either.

### Gaps
- The 24-question figure and the timings come from one vendor. No Amazon source and no candidate report checked in this run confirms them.
- No details for Practice4Me, iPREP or AssessmentDay.

## 5. Expected knowledge for the Databases, Analytics, and AI/Machine Learning profiles

### Takeaway
Official expectations are mostly conceptual and vendor-neutral:
- **Databases:** SQL versus NoSQL versus data warehouse, writing a SQL query, performance and availability design, backup, restore and migration.
- **Analytics and Big Data:** the Hadoop ecosystem (Spark, Hive), data lakes, and NoSQL, search and streaming.
- **AI/ML:** older postings ask for supervised learning concepts and frameworks.

AWS product names (Aurora, SageMaker, Bedrock) appear mainly in team descriptions of older specialist postings, which were all closed by December 2026. The live Support Engineer II posting asks for domain-level troubleshooting and for daily use of AI tools and agents, not product trivia.

### Cited Findings
- [Amazon] **Skills map, Database category** (2023): database types and use cases "(SQL, NoSQL, Data Warehouse)"; using SQL to get a subset of data; design practices for "performance and availability"; backing up, restoring and migrating databases. [Skills map PDF](https://pages.awscloud.com/rs/112-TZM-766/images/AWS%20STJ%20Cloud%20Support%20Associate%20Skills%20Map.pdf)
- [Amazon] **Cloud Support Associate internships** (posted 2026-10-02). Basic: "Basic knowledge of Networking and Databases". Preferred: "Familiarity with Database, Storage, & Big Data concepts". [amazon.jobs 10567711](https://www.amazon.jobs/en/jobs/10567711)
- [Amazon] **Big Data, Mexico City** (job 10604683, 2026-11-13).
  - Basic: "Experience with Hadoop ecosystems (Apache Spark, Apache Hive)" and "Experience with data lake architecture and administration".
  - Preferred: "Experience with big data or distributed systems (NoSQL, search, and streaming)" and "Experience using data analysis techniques such as quantitative or qualitative analysis".

  Source: [amazon.jobs 10604683](https://www.amazon.jobs/en/jobs/10604683)
- [Amazon] **Big Data, Seoul** (job 10629334, 2026-12-15). Preferred: "Knowledge of databases, storage and big data concepts" and "Experience in Hadoop, or experience in Hive/Spark/Hbase/Yarn and experience in Kubernetes, Docker or containers ecosystem". [amazon.jobs 10629334](https://www.amazon.jobs/en/jobs/10629334)
- [Amazon] **AI in current postings:** "Experience building with AI and AI agents in daily engineering work" (Support Engineer II, basic). "Experience using AI tools or AI agents in engineering work" (Cloud Support Engineer Networking and Big Data, basic). Sources: [amazon.jobs 10624392](https://www.amazon.jobs/en/jobs/10624392), [amazon.jobs 10604682](https://www.amazon.jobs/en/jobs/10604682)
- [Amazon, Snippet] **Older Database postings, now closed (HTTP 404):**
  - "Databases (MySQL, SQL)" asked for knowledge of database installation, clients, basic optimization and migration. [amazon.jobs 2797133](https://amazon.jobs/en/jobs/2797133/cloud-support-engineer-databases-mysql-sql-aws-support-engineering)
  - "Cloud Support Engineer II, Database" (Mexico) asked for experience with several engines, including Aurora, and with database troubleshooting, administration and HA/DR topologies. [amazon.jobs 2844132](https://amazon.jobs/en/jobs/2844132/cloud-support-engineer-ii-database-support-engineering)
  - A Data Insight Analytics posting in Australia asked for SQL query writing and RDBMS/NoSQL troubleshooting. The summary did not say whether this was 2953544 or 2868379. [amazon.jobs 2953544](https://amazon.jobs/en/jobs/2953544/cloud-support-engineer-data-insight-analytics)
- [Amazon, Snippet] **Older AI/ML support postings, now closed (HTTP 404 on 2026-12-15):**
  - A Big Data AI/ML posting required a "Bachelor's degree in engineering, technology, computer science, machine learning, robotics, operations research, statistics, mathematics or equivalent quantitative field". [amazon.jobs 2794251](https://amazon.jobs/en/jobs/2794251/cloud-support-engineer-big-data-ai-ml-support-engineering)
  - A "SageMaker, Vision and Other" posting asked for "Intermediate to advanced expertise in Machine Learning experience: supervised learning (regression), supervised learning (classification)". [amazon.jobs 2830477](https://amazon.jobs/en/jobs/2830477/cloud-support-engineer-sagemaker-vision-other-support-engineering)
  - A Big Data AI/ML team description says it "supports services that focus on Machine Learning technologies, including Amazon SageMaker and Bedrock, as well as dealing with open source models". This is probably job 2824409; the mapping is unconfirmed. [amazon.jobs 2824409](https://amazon.jobs/en/jobs/2824409/cloud-support-engineer-big-data-aiml)
  - A South African ML posting asked for intermediate ML knowledge and TensorFlow or PyTorch. Seen in a search summary only. [jointaro listing](https://jointaro.com/jobs/amazon/cloud-support-engineer-aimachine-learning)
- [Amazon] **Training:** the AWS-designed Cloud Support Associate certificate covers "Amazon RDS, Amazon DynamoDB, and Amazon S3" at the level of service offerings. [Coursera certificate](https://www.coursera.org/professional-certificates/aws-cloud-support-associate)
- [AWS docs] **Database facts the RDS troubleshooting chapter relies on** are connection checks (security group, endpoint, port) and the engine default ports 3306, 5432 and 1433. Port 1521 appeared on none of the 38 RDS troubleshooting pages. [RDS can't connect](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html)

### Inferences
- **Databases:** prepare concepts first: relational versus NoSQL versus warehouse, indexes and slow queries, replication versus Multi-AZ, backup and point-in-time restore, migration. Then the default ports 3306, 5432 and 1433 (1521 is optional). Then a few connection-failure causes. Product depth (Aurora, DynamoDB) is the second layer.
- **Analytics:** official wording is about the open-source ecosystem (Spark, Hive, Hadoop, data lakes, streaming), not AWS product names. Questions on Spark memory, OOM and exit code 137, partitioning and file formats fit better than port numbers.
- **AI/ML:** the only live official requirement is practical use of AI tools and agents. Older specialist postings wanted ML fundamentals (supervised learning, regression versus classification, data preparation, frameworks). Conceptual ML questions are a safer bet than SageMaker or Bedrock trivia. The earlier notes' Bedrock 429 and access-denied items fit the access-denied and throttling patterns that recur in section 2. In the sample, Bedrock is among the families with the most "Access Denied" (10) and 503 (3) mentions.

### Gaps
- No live Databases, Analytics or AI/ML Cloud Support posting existed in the 2026-12-15 results. All profile-specific posting text here comes from closed postings, seen in search summaries, probably from 2024 to 2025 judging by their ID range. That dating is an inference.
- No official AWS skills map for Analytics or AI/ML support was found. The 2023 Cloud Support Associate map has a Database category only.
- No Amazon source says how the assessment's profile choices change the technical questions.
