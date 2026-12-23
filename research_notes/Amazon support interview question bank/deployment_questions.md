# Deployment profile: technical questions reported for AWS Cloud Support Engineer and Support Engineer interviews, 2024 to 2026

Research date: 2026-12-23. Scope: reports by candidates of technical questions in the phone screen and the loop for AWS Cloud Support Engineer, Cloud Support Engineer II, Support Engineer I, II and III, Unified Operations and Domain Specialist, in the Deployment profile (also called DevOps, or Deployment and Management). Questions are paraphrased. Online assessment content is recorded only as topics.

How to read the source labels:

- **Full page**: I read the whole page myself (WebFetch, or the built-in browser without signing in).
- **Search summary**: I saw only the search tool's summary of the page. The search tool returns a written summary, not the raw snippet, so these items are weaker than a normal search snippet. The exact review behind them could not be opened.

What could and could not be read (this shapes everything below):

- Glassdoor: WebFetch got HTTP 403. In the built-in browser, glassdoor.com showed one small listing page (3 reviews) on the first visit, then hid the review lists behind a sign-in wall. Single question pages (URLs with QTN numbers) on glassdoor.com did load. glassdoor.co.in answered with a Cloudflare "Humans only" check, so I stopped there and did not try other country sites in the browser. I did not sign in.
- Reddit: the built-in browser refused the site under its access policy. Not retried.
- AmbitionBox: HTTP 403.
- Blind (teamblind.com): pages loaded in WebFetch this time, including the replies visible without an account.
- GeeksforGeeks and personal blogs: loaded.

## 1. Which deployment questions do candidates report, with round, date, location and source?

### Takeaway

Public reports with deployment questions for this job are scarce. I found no report dated 2024 to 2026 that names CloudFormation, CodeDeploy, CodePipeline, CodeBuild, Elastic Beanstalk, ECS, EKS, Ansible, Chef, Puppet, Jenkins, Git, Systems Manager or IAM roles for deployment as an interview question. The richest deployment-shaped report is one Glassdoor question page for Cloud Support Engineer II (date not shown) that asks about deployment strategies, server configuration, Docker networking, Docker versus virtual machines and how the kernel isolates containers, inside a mostly Linux and networking interview. The other relevant items are short search summaries mentioning "a few" DevOps, Terraform, Docker, Kubernetes or CI/CD questions.

### Cited Findings

#### Question bank, reports with deployment content

Report G1. Glassdoor question page, AWS Cloud Support Engineer II interview. Date: not shown on the page. Location: not shown. Profile: not stated; the content fits Deployment. Round: not stated (the candidate lists "Technical" and "Behavioural" parts). Read: full page, in the built-in browser. Source: [Glassdoor QTN_6901876](https://www.glassdoor.com/Interview/Technical-Deployment-Strategies-how-to-use-them-How-to-configure-servers-Docker-Docker-networking-Host-Bridge-Docke-QTN_6901876.htm)

| # | Paraphrased question | Topic |
|---|---|---|
| G1.1 | What deployment strategies exist, and when do you use each? | Deployment strategies |
| G1.2 | How do you configure servers? | Configuration management |
| G1.3 | Questions about Docker in general | Docker |
| G1.4 | How does Docker networking work: host mode versus bridge mode? | Docker networking |
| G1.5 | How do Docker containers compare with virtualization (virtual machines)? | Containers versus VMs |
| G1.6 | How does the Linux kernel keep Docker containers apart from each other? | Namespaces and cgroups |
| G1.7 | What happens when a Linux machine boots? | Linux |
| G1.8 | What is the kernel? How does a user process differ from an operating system process? | Linux |
| G1.9 | Server diagnosis: know the commands top, free -m, du, traceroute, ping, tcpdump, nslookup, netstat, nmap, ssh and sshd | Linux and network tools |
| G1.10 | What happens when you enter a URL in a browser? (Many DNS follow-ups; see the chains in section 5) | Networking, DNS |
| G1.11 | SSH to a server does not work. How do you troubleshoot? (Candidate: check connectivity, the port, whether sshd is running) | Troubleshooting |
| G1.12 | A server cannot reach its database. How do you troubleshoot? (Candidate: check the network, then the database server) | Troubleshooting, works here fails there |
| G1.13 | A server's disk is filling up with data. What do you do? (Candidate: archive logs, set retention, grow the storage) | Troubleshooting, Linux storage |
| G1.14 | Behavioral: critical feedback; a difficult customer; handing over a project; a time you disagreed with the status quo; a process you introduced to raise efficiency | Leadership Principles |

Report G2. Glassdoor, Amazon Cloud Support Engineer II reviews. Date, location and profile: unknown. Round: not stated. The reviewer says they signed an NDA, and that most questions were general Linux and system administration, with a few about DevOps, Terraform and Docker. No question text. Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer II](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,32.htm)

Report G3. Glassdoor, Amazon Cloud Support Engineer II reviews. A reviewer from New Zealand: a one-hour phone interview of Leadership Principles plus technical questions on Linux, networking, troubleshooting and Docker, then a four-hour loop. Date: unknown. Round: phone screen. Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer II](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,32.htm)

Report G4. Glassdoor, AWS Cloud Support Engineer reviews. A technical round covering networking (OSI model, protocols, subnets and masks), Linux commands and boot order, "a bit of" Kubernetes and containers, a little SQL, Kerberos, Windows Active Directory and disk partitions. Location: one search summary said Bengaluru; another summary of the same page described a Berlin candidate with an OSI, protocols and subnet test, so the location is uncertain. Date: unknown (one summary said the newest Bengaluru report was about 308 days old, which would be early 2026, but it is not clear that this is the same report). Read: search summary only. Source: [Glassdoor, AWS Cloud Support Engineer (.co.in)](https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm)

Report G5. Glassdoor, AWS Cloud Support Engineer reviews. A candidate was asked about application deployment architecture, together with CDN caching and HTTP troubleshooting. Date, location, round: unknown. Read: search summary only. Source: [Glassdoor, AWS Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm)

Report G6. Glassdoor, Amazon Cloud Support Engineer reviews. A CI/CD pipeline question, asked with "what happens when you type a URL in a browser" and "what is LVM". The first interview was about personality; the rest were technical, each with a different interviewer. Date: unknown. Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer (.ca)](https://www.glassdoor.ca/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm)

#### Reports dated 2024 to 2026 without named deployment questions (format and depth)

Report G7. Glassdoor, Amazon interviews in Herndon, Virginia, 2025. One candidate (July 2025): a phone round on their resume, databases, operating system concepts and networking, then a loop of four. Another 2025 Herndon loop: the first two rounds were networking and troubleshooting plus questions about the candidate's domain (profile); the last two were Leadership Principles in STAR form. Read: search summary only. Source: [Glassdoor, Amazon interviews in Herndon](https://www.glassdoor.com/Interview/Amazon-Herndon-Interview-Questions-EI_IE6036.0,6_IL.7,14_IC1130374.htm)

Report G8. Glassdoor, Cloud Support Engineer II, Dublin. The phone screen asked about networking, Linux, Hadoop and Spark, plus the resume. This is the Big Data profile, not Deployment, but it shows the phone screen goes into the chosen profile. Date: the summary placed most of these reports in 2025; not confirmed. Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer II](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,32.htm)

Report G9. Glassdoor, Cloud Support Engineer, Dublin, January 2025: five one-hour interviews; behavioral questions on Leadership Principles; technical questions on networking, storage and Linux. Read: search summary only. Source: [Glassdoor, AWS Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm)

Report B1. Blind, 2024-06-26, AWS Cloud Support Engineer loop, poster from a software development background. The one visible reply: the interviewer may ask why you want to move to support; find out which services the team supports and study those (the EC2 team asks Linux and sysadmin troubleshooting, the CloudFront team asks how CDNs work); practical troubleshooting experience helps. Read: full page. Source: [Blind, AWS cloud support interview loop](https://www.teamblind.com/post/aws-cloud-support-interview-loop-35p81ly7)

Report B2. Blind, 2024-12-16, Cloud Support Engineer (SCD), Support Engineering. Format only: a phone screen, then two technical rounds and two managerial rounds ("2TR, 2MR"). No questions, no replies. Read: full page. Source: [Blind, SCD interview tips](https://www.teamblind.com/post/subject-seeking-tips-for-cloud-support-engineer-scd-interview-at-aws-h0tbo2vz)

Report B3. Blind, a current AWS Cloud Support Engineer (about 820 days before the search, so around late 2024) advises looking for deployment work such as EKS and ECS. Not an interview report. Read: search summary only. Source: [Blind, AWS Cloud Support Eng. Specialty](https://www.teamblind.com/post/AWS-Cloud-Support-Eng-Specialty-jXu0B8XS)

#### Older reports, kept because they add a question shape (clearly older)

Report B4 (older, 2021-06-25). Blind thread on the Cloud Support Engineer Deployment role, by a candidate on their fourth attempt. Replies: the most asked topics are load balancing, DNS, CDN and Auto Scaling; expect a Linux deep dive on logging, performance monitoring and tuning; interviewers dig deep into networking; if you mention AWS, they will ask about it; focus study where interviewers asked the most follow-up questions; saying "I don't know" honestly fits Earn Trust. Round: not stated. Location: not stated (poster's tag suggests Australia, not confirmed). Read: full page. Source: [Blind, tips for the Deployment role](https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr)

Report G10 (older, 2019-09, Mumbai). Glassdoor, "DevOps Cloud Support Engineer". Questions: Linux boot process; how DNS resolution happens; the TCP three-way handshake; the different networking modes in Docker; what a kernel panic is and how to recover from a corrupted kernel; what the kernel is; virtual memory and swap. Round: phone (the interviewer was a support engineer). Read: full page. Source: [Glassdoor, Amazon Cloud Support Engineer DevOps](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-DevOps-Interview-Questions-EI_IE6036.0,6_KO7,36.htm)

Report G11 (older, review dated 2015-02-03, Herndon VA). Glassdoor, "Cloud Support Engineer - DevOps" at AWS in Herndon. First phone screen (one hour, all technical): OSI layers; TCP versus UDP; subnet a given IP address; PowerShell scripting (basic cmdlets, how to read a file, nesting a Where clause); NTFS versus FAT32; Group Policy; DHCP, DNS and DNS records in depth; what happens when you type amazon.com in a browser. Second phone screen: database basics (DELETE versus TRUNCATE; primary, unique and foreign keys); default ports; the Windows registry; sysprep; Event Viewer logs; plus two behavioral questions. Onsite: four 45-minute interviews, two technical and two behavioral, under NDA; the reviewer says networking and scripting skills must be strong. This was a Windows-leaning DevOps profile of that time. Read: full page. Source: [Glassdoor, Amazon Cloud Support Engineer DevOps](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-DevOps-Interview-Questions-EI_IE6036.0,6_KO7,36.htm)

Report F1 (older, December 2020, Bangalore). GeeksforGeeks, Amazon "Support Engineer/DevOps", 5 years of experience, referral, all virtual. It is not clear that this is AWS Support; it is an Amazon support and DevOps job. Rounds: hiring manager (behavioral); Linux and automation (with two shell scripts); coding (one array problem in any language); debugging (file processing with cat, sed, awk, grep, sort, uniq, and an API returning bad output); Bar Raiser (behavioral). Details are in sections 3 and 5. Read: full page. Source: [GeeksforGeeks, Amazon Support Engineer/DevOps, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/)

#### Context that is not a candidate report

- A former engineer on the AWS support team for deployment services (page updated 2023-03-26) lists what that team works on: ECS, EKS, Fargate, ECR, CloudFormation, CodePipeline and CDK among about 40 services. The skills it values: Linux container and virtualization features, container networking, performance analysis (I/O, process state, CPU, memory), Kubernetes and Docker (it suggests the CKA material), deployment strategies, basic version control and infrastructure as code. It gives no interview questions. Read: full page. Source: [easoncao.com](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/)
- The AWS posting for the Deployment/DevOps area of the same organization (job 10604686, Mexico City) asks for two of deployment, container orchestration and configuration management, names Chef, Puppet, Docker, Jenkins and Ansible, and lists scripting (UNIX shell, Python) as preferred. Read in an earlier session of this project (research note 19), not re-read here. Source: [amazon.jobs 10604686](https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering)
- A prep vendor says interviewers often ask candidates to write or read a short CloudFormation, Terraform or AWS CLI snippet. This is a vendor claim with no named candidate, so it is not counted. Read: search summary only. Source: [Interview Kickstart](https://interviewkickstart.com/blogs/interview-questions/aws-cloud-support-engineer-interview-questions)
- Amazon DevOps Engineer reviews (a different job, not support) report CI/CD pipelines, Docker, Kubernetes, Jenkins and monitoring, plus EC2, S3 and IAM. Not counted. Read: search summary only. Source: [Glassdoor, Amazon DevOps Engineer](https://www.glassdoor.com/Interview/Amazon-DevOps-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,22.htm)

### Inferences

- In the reports found, the Deployment profile adds a layer on top of the common Linux and networking core rather than replacing it. G1, G2, G3, G4 and G10 all pair container or DevOps questions with Linux internals and networking.
- The container questions reported are about how containers work underneath (networking modes, kernel isolation, containers versus VMs), not about naming AWS service features. That fits the former deployment-team engineer's list of valued skills (container and virtualization features, container networking).
- The phone screen goes into the chosen profile (G8 for Big Data; G7 says "questions about your domain"). For a Deployment profile, expect at least some container, deployment or infrastructure-as-code questions in the phone screen, but no public report confirms which ones.
- Because CloudFormation, Terraform state and Kubernetes pod states never appear by name in the reports found, their absence here is a gap in public reporting, not evidence that they are not asked. The owner's own assessment experience (a profile tested in depth) points the same way.

### Gaps

- No public report from 2024 to 2026 names a specific CloudFormation, Terraform, CodeDeploy, CodePipeline, CodeBuild, Elastic Beanstalk, ECS, EKS, Kubernetes pod-state, Ansible, Chef, Puppet, Jenkins, Git, Systems Manager or IAM-for-deployment question. Glassdoor listing pages (where most such reports would be) were behind a sign-in wall or a bot check, so the 137 AWS Cloud Support Engineer reviews and 17 Cloud Support Engineer II reviews could not be read one by one.
- One search summary claimed a Glassdoor Cloud Support Engineer page lists questions on Ansible's agent model, Docker build versus Docker Compose, Jenkins controller and agent, and whether the candidate used CloudFormation or Terraform. A second, targeted search found no such page. I treat this as unconfirmed and did not add it to the bank.
- No Support Engineer II (Unified Operations, Herndon) report with technical question text was found. G7 gives format only.
- The date of G1 (the richest report) is not shown on its question page.
- Reddit, AmbitionBox and YouTube transcripts were not read (refused, 403, or not attempted). YouTube results were titles only, mostly two to six years old, and none was about the Deployment profile.

## 2. Which reported questions take the three shapes (partial failure, intermittent failure, works here but fails there)?

### Takeaway

None of the reports found contains a deployment question in the partial-failure or the intermittent-failure shape. The works-here-fails-there shape appears only in general troubleshooting form: a server that cannot reach its database, SSH that fails, an API whose output is wrong somewhere between the network and the database. So the three shapes are not visible in public reports for this profile; preparation for them has to come from the services' own failure modes.

### Cited Findings

- Works here, fails there (closest matches):
  - A server cannot reach its database; the candidate checked the network, then the database server (G1.12). Source: [Glassdoor QTN_6901876](https://www.glassdoor.com/Interview/Technical-Deployment-Strategies-how-to-use-them-How-to-configure-servers-Docker-Docker-networking-Host-Bridge-Docke-QTN_6901876.htm)
  - SSH to a server fails; check connectivity, the port and sshd (G1.11). Same source.
  - An API returns wrong output; walk through every possible cause, from network connectivity to the data in the database behind it (F1, 2020, older). Source: [GeeksforGeeks, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/)
  - A user cannot log in to a Linux server (Amazon Cloud Support Engineer reviews, date unknown). Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm)
- Intermittent failure: no reported question found. The closest topic is "HTTP layer troubleshooting, especially slowness" in an Amazon Cloud Support Engineer review (date unknown). Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm)
- Partial failure: no reported question found. The closest items are "deployment strategies and how to use them" (G1.1), which leads naturally to rollback, and Auto Scaling and load balancing as the most asked Deployment topics in 2021 (B4). Sources: [Glassdoor QTN_6901876](https://www.glassdoor.com/Interview/Technical-Deployment-Strategies-how-to-use-them-How-to-configure-servers-Docker-Docker-networking-Host-Bridge-Docke-QTN_6901876.htm); [Blind, 2021](https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr)

### Inferences

- The reported troubleshooting questions are layered "walk me through it" scenarios where the interviewer follows the candidate down the stack (network, then port, then service, then data). The three shapes are the same method applied to deployments, so the same habit carries over: name the layer you are checking, say what result would rule it in or out, then move on.
- Load balancing and Auto Scaling (B4) are where intermittent failures usually live in AWS deployments (one unhealthy target out of several, health checks flapping), so those topics are the natural place an interviewer would put an intermittent-failure question. This is an inference, not a report.

### Gaps

- No source shows an interviewer asking about a CloudFormation stack stuck in UPDATE_ROLLBACK_FAILED, a Terraform apply that stopped halfway, a CodeDeploy deployment that failed on some instances, or a deployment that works in one account or Region but not another. These may well be asked; they are simply not in any public report I could read.

## 3. Does the loop include scripting or coding for this profile, and what kind?

### Takeaway

Sometimes, and it is light. The only full account with tasks (2020, older, and possibly not AWS Support) had two short shell scripts on logs and disk usage and one easy array problem in any language. A 2015 Herndon DevOps report had PowerShell questions. Recent reports mention at most "one easy coding question", and the Deployment posting lists scripting only as preferred. No report shows LeetCode-style algorithm rounds for this job.

### Cited Findings

- F1 (December 2020, Bangalore, older): in the Linux and automation round, the candidate was asked to pull specific error codes out of a log file's debug lines and then write a shell script for it, and to write a shell script listing the 10 folders using the most space (the candidate used df and du in a loop). A separate coding round asked for one array-classification problem in Python or any language. A debugging round used cat, sed, awk, tail, head, grep, sort and uniq on files. Read: full page. Source: [GeeksforGeeks, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/)
- G11 (2015, Herndon, older): PowerShell scripting questions in the first phone screen (basic cmdlets, reading a file, nesting a Where clause), and the reviewer says scripting skills must be strong for the onsite. Read: full page. Source: [Glassdoor, Amazon Cloud Support Engineer DevOps](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-DevOps-Interview-Questions-EI_IE6036.0,6_KO7,36.htm)
- A Bengaluru Cloud Support Engineer review mentions operating system and networking questions and one easy coding question (date unknown). Read: search summary only. Source: [Glassdoor, Amazon Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP5.htm)
- The Deployment/DevOps posting (job 10604686) lists scripting (UNIX shell, Python) among preferred qualifications. Read in an earlier session (research note 19), not re-read here. Source: [amazon.jobs 10604686](https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering)
- Online assessment, topics only: one Cloud Support Engineer review mentions an assessment with some coding and networking questions; a 2022 Blind post on the Developer and Mobile Services profile lists the assessment's sections as work simulation, technical knowledge, work preferences, work styles and a survey. Sources: [Glassdoor, AWS Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm) (search summary only); [Blind, 2022](https://www.teamblind.com/post/Received-an-assessment-for-AWS-Cloud-support-Engineer-Developer-and-mobile-services-7kqwmSbs) (full page)

### Inferences

- Prepare for short, practical shell work on text and logs (grep, awk, sed, sort, uniq, du, df, find, a loop), spoken or typed, rather than algorithm puzzles. Reading a small CloudFormation or Terraform snippet is plausible for Deployment, but that rests only on a vendor claim.

### Gaps

- No 2024 to 2026 report says whether the Deployment loop has a live scripting exercise, or in which language.

## 4. How often does each topic appear?

### Takeaway

Counting distinct reports (each review or thread counts once per topic), Docker and containers lead among deployment topics with 5 reports, but 4 of those 5 have no date. Every other deployment topic has at most 1 report. Linux and networking appear in almost every report. Nothing dated 2024 to 2026 names a deployment service.

### Cited Findings

Reports counted: G1 to G11, B1 to B4, F1 (section 1). Vendor claims, job postings and the non-support DevOps Engineer reviews are not counted.

| Topic | Distinct reports | Which | Years |
|---|---|---|---|
| Docker and containers (any) | 5 | G1, G2, G3, G4, G10 | 2019 (G10); 4 undated |
| Docker networking modes | 2 | G1, G10 | 2019; 1 undated |
| Containers versus VMs, kernel isolation (namespaces, cgroups) | 1 | G1 | undated |
| Kubernetes | 1 ("a bit of") | G4 | undated (possibly 2025 or 2026) |
| Deployment strategies (blue/green, canary, rolling, rollback) | 1 | G1 | undated |
| Configuring servers (configuration management) | 1 | G1 | undated |
| DevOps in general | 1 | G2 | undated |
| Terraform | 1 | G2 | undated |
| CI/CD pipeline | 1 | G6 | undated |
| Application deployment architecture | 1 | G5 | undated |
| Load balancing and Auto Scaling | 1 | B4 | 2021 |
| CDN | 2 | B4, G5 | 2021; 1 undated |
| CloudFormation | 0 | | |
| CodeDeploy, CodePipeline, CodeBuild | 0 | | |
| Elastic Beanstalk | 0 | | |
| ECS, Fargate, EKS by name | 0 | | |
| Kubernetes pod states and probes | 0 | | |
| Ansible, Chef, Puppet, Jenkins | 0 (1 unconfirmed search summary, not counted) | | |
| Git | 0 | | |
| Systems Manager | 0 | | |
| IAM roles for deployments | 0 | | |
| Scripting or coding task | 3 | F1, G11, plus one Bengaluru review (search summary) | 2015, 2020, 1 undated |
| Linux internals and commands (boot, kernel, memory, top, free, du, logs) | 7 | G1, G2, G4, G10, B4, F1, G9 | 2019, 2020, 2021, 2025; 3 undated |
| Networking (DNS, URL in browser, TCP, OSI, subnets) | 8 | G1, G3, G4, G7, G9, G10, G11, B4 | 2015, 2019, 2021, 2025; 3 undated |
| Troubleshooting scenarios (SSH, server to database, disk full, API) | 3 | G1, F1, G3 | 2020; 2 undated |
| Leadership Principles in the technical interviews or their own rounds | 7 | G1, G3, G7, G9, B1, F1, G11 | 2015, 2020, 2024, 2025; 2 undated |
| Questions on the candidate's domain or the team's services | 3 | G7, G8, B1 | 2024, 2025 |

Sources: as listed per report in section 1.

### Inferences

- With 5 reports at most for any deployment topic, and most undated, these counts show what has been seen in public, not what is most likely to be asked. Linux and networking are near-certain; container internals are the most likely deployment topic; the AWS deployment services are unmeasured.

### Gaps

- Exact dates for G1 to G6 could not be read, so the "years" column is mostly "undated".

## 5. What follow-up chains did interviewers ask after the opening question?

### Takeaway

The reported chains go deeper down the stack from one opening (a URL, a failing connection, a full disk, your own automation) until the candidate's knowledge runs out. One Deployment-profile thread advises studying the areas where interviewers asked the most follow-ups. No chain that starts from a deployment service was reported.

### Cited Findings

Follow-up chains found:

1. URL to DNS to NAT (G1, CSE II, undated). What happens when you enter a URL in a browser; then many questions on how DNS works in depth (the candidate went down to the root name servers); that led to DHCP; then NAT and why it is used. Source: [Glassdoor QTN_6901876](https://www.glassdoor.com/Interview/Technical-Deployment-Strategies-how-to-use-them-How-to-configure-servers-Docker-Docker-networking-Host-Bridge-Docke-QTN_6901876.htm) (full page)
2. SSH fails (G1). Check network connectivity; then whether the port is open; then whether sshd is enabled and running. (Reported as the path the candidate took.) Same source.
3. Server cannot reach its database (G1). Check the network path; then check the database server itself. Same source.
4. Disk filling up (G1). Archive the logs; set retention (time to live); grow the storage. Same source.
5. Docker, layer by layer (G1). Docker; Docker networking (host versus bridge); Docker versus virtualization; how the kernel isolates containers; then Linux boot and what the kernel is. The page lists these in a row, which suggests one thread of questions, but it does not say so. Same source.
6. Your automation (F1, 2020, older). Explain your latest automation and your part in it; then how you would improve it now. Source: [GeeksforGeeks, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/) (full page)
7. Log errors to script (F1). How would you extract certain error codes from a log; then write the shell script. Same source.
8. Disk space to script (F1). How do you debug a disk space problem; then write a script listing the 10 largest folders. Same source.
9. Bad API output (F1). Debug an API returning wrong output; cover every possible cause, from network connectivity down to the data in the database. Same source.
10. Subnetting (G11, 2015, older). Explain subnet masks; then subnet a given IP address on the spot. Source: [Glassdoor, Amazon Cloud Support Engineer DevOps](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-DevOps-Interview-Questions-EI_IE6036.0,6_KO7,36.htm) (full page)
11. Mention it and be asked (B4, 2021). If you mention an AWS service, the interviewer asks about it; interviewers dig deep into networking. Source: [Blind, 2021](https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr) (full page)

### Inferences

- Anything named on the resume or in an answer becomes the next question (chain 11). For a Deployment interview, naming Terraform, Kubernetes or CloudFormation in an answer invites the next level down (state and locking; pod states and probes; rollback states), so name only what you can defend two levels deep.
- The chains start broad and end at a concrete check or command. A good answer pattern is: say the layer, the check, the command or console page, and what each result would mean.

### Gaps

- No reported chain starts from a deployment service (for example a failed stack, a stuck pipeline or a failed rollout). Whether interviewers in this profile run such chains, and how deep, is unknown from public sources.
