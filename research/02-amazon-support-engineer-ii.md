# Amazon Support Engineer II (job 10624392): role, assessment, interviews, pay

Job: "Support Engineer II, AWS Support Engineering, AWS Products and Vertical Support (PVS)", described as "Unified Operations Engineer". Sites: Dallas TX, Herndon VA, Seattle WA. Posted base pay: $95,600 to $160,000.

Practice pages for the assessment are in `../aws-support-prep/`. Verified support and Leadership Principle facts are in `03-assessment-fact-bank.md`.

The research confirmed the job level, the pay band evidence, the interview shape, and the product facts. It found no reliable account of the test questions for each role profile.

Each claim below is labelled by source: Amazon, candidate report, vendor, or advice from Claude. All checks ran on 2026-12-15.

## What the research could not confirm

- The question content for each profile, the question count, the scoring, and the pass mark.
- Whether the test is proctored or browser-locked. Amazon's assessments page says nothing about either.
- Whether choosing fewer than 3 profiles helps or hurts.
- The reapply wait after a fail. Candidates on Blind report 6 months (2019 and 2024). Amazon publishes no rule.
- The US shift pattern for this job, and which Unified Operations team role it maps to.

No search for leaked or copied test questions was run. The topic lists below come from Amazon's postings and from search snippets of older candidate reports.

## Which profiles to choose (advice)

Choose **Databases, Analytics, and AI & Machine Learning**. Swap Analytics for Big Data only if you have real Spark or Hadoop experience.

**Update, 2026-12-15:** after reading the resume, the choice became **AI & Machine Learning, Analytics, and Big Data**. The resume shows Spark at two jobs (Spark ETL pipelines, and the design of a distributed Spark platform) but no database administration such as backup, restore, or migration. The practice pages now put Big data with the More important topics and Databases with the Less important ones.

- **Big Data means the Hadoop stack.** Amazon's current Big Data posting (job 10604683) requires "Hadoop ecosystems (Apache Spark, Apache Hive)" and data lake architecture. Older interview reports for that team list Spark internals, HDFS replication, and YARN.
- **Databases covers SQL work.** Amazon's support skills map lists SQL versus NoSQL versus data warehouse, writing a SQL query, performance, backup, restore, and migration.
- **AI & Machine Learning matches a basic qualification.** The posting requires "Experience building with AI and AI agents in daily engineering work". No source describes this profile's questions.
- **"Support Requiring Government Security Clearance"** is for roles that need a clearance.
- **The profile choice may steer the interviews.** A March 2026 Glassdoor reviewer wrote that questions "depend on the domain of the role". Choose profiles you want to be interviewed on.

## What the assessment contains

| Module | What Amazon says | What candidates and vendors report |
|---|---|---|
| Work Simulation | Virtual tasks tied to the job: answer a customer question, choose how to resolve an issue, read a chart, find information in several sources | Replies to simulated customer emails and chats, plus some technical questions, mostly networking (Blind, 2022). A vendor sample item: a customer reports a slowdown and you pick among network, storage, memory, and CPU |
| Work Styles Survey | Built on the Leadership Principles. You pick which of two statements describes you, or rate how well a statement fits | Vendor claim: it checks that your answers stay consistent |
| Technical Competency Test | Nothing published | Multiple choice. "Networking and bash scripts" (Blind, 2021). Vendor claim: 24 questions on IP routing, DNS, firewalls, Linux commands, and HTTP codes |

Amazon's rule is that you alone complete the assessment. Don't use another person or an AI tool during it.

A fail ends the process. A Blind commenter (2022) failed a related Amazon assessment and the recruiter stopped the interviews.

## Study checklist

Study networking and Linux first, whatever profiles you choose. Every current Cloud Support Engineer posting (Big Data, Networking, Deployment, Developer and Mobile Services) lists the same first requirement: operating system troubleshooting plus HTTP, TCP/IP, DNS, the OSI model, routing, firewalls, traceroute, dig, and curl.

**General topics (all candidates)**
- DNS resolution steps, the TCP 3-way handshake, TCP versus UDP, the TLS handshake, the OSI layers, subnetting, HTTP status codes.
- Tools: ping, traceroute, mtr, dig, nslookup, curl, tcpdump.
- Linux: boot process, `top`, swap and virtual memory, disk usage commands, SSH connection failures, file permissions.
- AWS: security groups versus network ACLs, IAM policy evaluation, EC2 status checks, S3 403 errors.

**Databases**
- RDS Multi-AZ versus read replicas, Aurora clusters, DynamoDB partition keys and capacity modes, throttling, high CPU, connection failures, slow queries, migration.

**Analytics** (the service list is an inference, not confirmed by Amazon)
- Redshift distribution and sort keys, disk-full and slow-query causes, Athena query failures, Glue job memory errors, Kinesis iterator age and throttling.

**AI & Machine Learning** (also an inference)
- SageMaker endpoint and training failures, Bedrock throttling (429) and access-denied errors, basic model training and inference concepts.

## Free official study material

20 of these links were opened directly on 2026-12-15 and each returned the right page. A research agent opened the rest. Skill Builder items need a free AWS Builder ID.

**Practice questions in multiple-choice format (best use of limited time)**
- Data Engineer Associate set: https://skillbuilder.aws/learn/2JS5H1Z9KP/official-practice-question-set-aws-certified-data-engineer--associate-deac01--english/VX268Y5VBA
- Machine Learning Engineer Associate set: https://skillbuilder.aws/learn/FCCHUGZKPJ/official-practice-question-set-aws-certified-machine-learning--associate-mlac02--english/6HKC8HDE5C
- AI Practitioner set: https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX
- CloudOps Engineer Associate set (operations and troubleshooting): https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG
- All exam guides: https://docs.aws.amazon.com/aws-certification/latest/examguides/aws-certification-exam-guides.html

**Free troubleshooting courses**
- EC2: https://skillbuilder.aws/learn/NVQMVRTS5H/amazon-ec2-observability-monitoring-and-troubleshooting/RC947H252R
- VPC: https://skillbuilder.aws/learn/YHWW7BTY89/amazon-virtual-private-cloud-amazon-vpc--troubleshooting/YTMMRFE2KJ
- RDS for PostgreSQL: https://skillbuilder.aws/learn/GN8V5D3YQA/amazon-relational-database-service-amazon-rds-for-postgresql--troubleshooting/6PYYKHYNUW
- DynamoDB: https://skillbuilder.aws/learn/C9VBXQJM86/amazon-dynamodb--troubleshooting/1X8WNBRHH3
- S3: https://skillbuilder.aws/learn/AY7UZS9UHU/amazon-simple-storage-service-amazon-s3--troubleshooting/HEV9HA4DJH
- IAM: https://skillbuilder.aws/learn/ESGHTNXQFZ/aws-identity-and-access-management-iam--troubleshooting/3MQXNQUUQ4
- AWS Networking Basics: https://skillbuilder.aws/learn/S1VYRYHD8V/aws-networking-basics/SKP7248UVF
- Getting Started with AWS Support: https://skillbuilder.aws/learn/7624S5GDV2/getting-started-with-aws-support/FXDH9ZKN34

**Knowledge Center articles (how AWS support engineers write answers)**

All are under `https://repost.aws/knowledge-center/` followed by the slug.

| Area | Slugs |
|---|---|
| EC2 and VPC | `ec2-linux-resolve-ssh-connection-errors`, `ec2-linux-status-check-failure`, `vpc-fix-connectivity-issues`, `vpc-configure-security-groups-network-acl` |
| S3 and IAM | `s3-troubleshoot-403`, `iam-explicit-deny-errors` |
| Databases | `rds-cannot-connect`, `rds-instance-high-cpu`, `aurora-mysql-slow-select-query`, `dynamodb-table-throttled` |
| Analytics | `redshift-high-disk-usage`, `athena-query-timeout`, `glue-oom-java-heap-space-error`, `msaf-iteratorage-metric`, `emr-spark-failed-step` |
| AI and ML | `sagemaker-endpoint-creation-fail`, `sagemaker-training-job-errors`, `bedrock-throttling-error`, `bedrock-access-denied-exception` |
| DNS and CDN | `route-53-dns-website-unreachable`, `cloudfront-502-errors` |

**Core documents**
- Amazon's support skills map: https://pages.awscloud.com/rs/112-TZM-766/images/AWS%20STJ%20Cloud%20Support%20Associate%20Skills%20Map.pdf
- IAM policy evaluation logic: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- Unreachable EC2 instance: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html
- Well-Architected Framework: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- Leadership Principles: https://www.aboutamazon.com/about-us/leadership-principles
- Amazon's assessments page: https://atoz.amazon/en-us/jobs/hiring-process/assessments

## Work Simulation and Work Styles Survey (advice)

- Answer as the Leadership Principles describe. The most relevant ones for support are Customer Obsession, Ownership, Dive Deep, Bias for Action, and Earn Trust.
- In customer scenarios, prefer the response that owns the problem, asks for the missing diagnostic fact, and gives the customer a next step.
- Keep your answers consistent across similar statements.
- Amazon's own advice is "Try not to overthink them or spend too much time on any one question."

## The job

- **Level:** L5. Amazon's page data for job 10624392 has `"level":"5"`. Checked directly on 2026-12-15.
- **Team:** "AWS Products and Vertical Support (PVS)", inside AWS Applied AI Solutions under Senior Vice President Colleen Aubrey.
- **Hiring volume:** 24 open postings at L5 and 23 "Support Engineer III" postings at L6 ($121,000 to $163,700, 5+ years), all for Dallas, Herndon, and Seattle.
- **Down-level risk:** a Blind candidate (2022) was offered a lower level (L4) after the loop.
- **Schedule:** the posting states none. The same team's Mexico City postings say mostly Monday to Friday with rotating weekend work. A US sibling team posts "a five day schedule on a rotation that may include a Saturday or Sunday".
- **Herndon office:** building code IAD28 in Amazon's data. Map listings give 13200 Woodland Park Rd, which Amazon has not confirmed.
- **Layoffs:** no press report names AWS Support in the October 2025 or January 2026 cuts. The January 2026 notice was signed by the head of this organization.

## The product: AWS Unified Operations

All from Amazon's pages, checked 2026-12-15.

- AWS announced Unified Operations on 2025-12-02 as the top of 3 paid support plans, above Business Support+ and Enterprise Support.
- It costs the greater of $50,000 a month or 10% of monthly AWS charges up to $1M, 6% from $1M to $5M, and 5% above $5M.
- Response targets for critical cases are 5 minutes on Unified Operations, 15 on Enterprise Support, and 30 on Business Support+.
- The customer gets a designated team: a Technical Account Manager, Domain Specialist Engineers on a follow-the-sun model, and on-demand Incident Management Engineers.
- The team runs Critical Workload Reviews and GameDay exercises. Both match the duties in the posting.
- The bundled AI agent is "AWS Ops Agent (formerly DevOps Agent)". It was called DevOps Agent until December 2026 (added 2026-12-23; [Ops Agent FAQ](https://aws.amazon.com/ops-agent/faqs/)).
- The older Developer, Business, and Enterprise On-Ramp plans end on 2027-01-01.
- Product page: https://aws.amazon.com/premiumsupport/plans/unified-operations/
- Team roles: https://docs.aws.amazon.com/awssupport/latest/user/unified-operations-team.html

## Interviews after the assessment

Amazon publishes no guide for support roles. These are candidate reports for Cloud Support Engineer, 2022 to 2025. No report exists yet for the "Unified Operations Engineer" loop.

- **Stages:** recruiter call, a one-hour technical phone screen, then a loop of 4 one-hour interviews (2 technical, 2 behavioral, 1 with a bar raiser).
- **Duration:** about 4 weeks (Glassdoor average 28 to 32 days).
- **Coding:** no report mentions live coding for Cloud Support Engineer.
- **Technical questions reported:** "What happens when you type www.amazon.com", how DNS works, the TCP 3-way handshake, TCP versus UDP, the Linux boot process, "What is SWAP", database migration troubleshooting (Herndon, 2025), a CI/CD pipeline question (2025).
- **Behavioral questions reported:** "Tell me about a time you automated something", "Tell me about a time when you were not able to meet a customer's expectations", "Why do you want to move to a support role?"
- **Amazon's advice:** prepare several STAR examples for each Leadership Principle, with failures as well as successes.

## Pay

| Source | L5 figure |
|---|---|
| Amazon posting | Base $95,600 to $160,000, the same in all 3 sites |
| H-1B filings for "Support Engineer II", 2025 and 2026, US (165 filings) | Median base $124,800. Middle half $115,700 to $136,600 |
| H-1B filings, Herndon, 2025 (21 filings) | Median base $106,900. 15 of the 21 show exactly this figure |
| Levels.fyi, US, L5 Cloud Support Engineer | Total $171,917: base $121,000, stock $24,583, bonus $26,333 |
| Levels.fyi, US, L4 | Total $125,661: base $101,830 |

- **Vesting:** 5% after year 1, 15% after year 2, then 40% and 40% (former Amazon recruiter on Levels.fyi, and Amazon-tagged Blind posts). No Amazon document was found.
- **Sign-on:** paid across years 1 and 2 to offset the slow vesting. The former recruiter calls it the most flexible part of an offer.
- **Relocation:** candidates report a $7,000 lump sum at L4 and L5, with a 50-mile minimum distance.
- **State tax:** Texas and Washington tax no wages. Virginia's top rate is 5.75%.
