# 43. Amazon question gap audit, 2026-12-23

How well the study site covers the questions that candidates report for Support Engineer II (AWS Support Engineering, job 10624392), how coverage was measured question by question, and what was added for the next round: the technical phone interview and the loop, in the Deployment or the Web and Mobile Development area. The owner's own notes are private and are not in this note. Every practice question on the site is original.

## The short version

- **The site was built top-down and one level deep.** The research of 2026-12-15 started from topic lists, read 21 assessment reports (mostly 2019 to 2023 campus tests for the junior Cloud Support Associate job, many only as search snippets), and cut product detail that no report named. Two later notes recorded "topics only" on purpose and never collected question lists. So nobody could check coverage question by question.
- **It treated silence as proof.** This audit found that public reports are thin for every profile: no report of any year names a CloudFormation, CodeDeploy, CodePipeline, ECS or EKS question for this job. Silence is the normal state, so it says nothing about what is asked.
- **Measured bottom-up, the gap was large when it mattered.** A bank of 204 reported questions and question shapes was scored against the site at four points in time:

| State of the site | Covered | Shallow | Missing |
|---|---|---|---|
| 2026-12-16, the day of the online assessment (commit 790a612) | 68 | 45 | 91 |
| 2026-12-22, the morning of the recruiter call (f19cd33) | 80 | 42 | 82 |
| 2026-12-23, the morning of this audit (dc9caf9) | 164 | 35 | 5 |
| 2026-12-23, after this audit (working tree, 13:44) | 196 | 5 | 3 |

- **On the morning of the recruiter call, not one of the 47 Deployment questions was Covered** (0 Covered, 7 Shallow, 40 Missing), and only 12 of 42 Web and Mobile questions. The Deployment guide was written that afternoon.
- **What was still missing this morning was depth.** No follow-up on the site went more than one level, and the 23 Deployment study guide sections had no follow-up questions at all. Reports from 2024 and 2025 say the interviewer keeps going "until you cannot answer" and asks for the exact setting name or SQL behind any claim.
- **This audit added follow-up chains:** an opening question, a spoken answer of 60 to 90 seconds, then 2 or 3 follow-ups that go deeper, each with a short answer. In all: 29 study guide sections with 103 chains and 260 follow-ups, and 67 quiz questions. Afterwards 196 of the 204 rows were Covered. Every Deployment, Web and Mobile, Data, Databases and AI and ML row is now Covered. The 8 rows left are Linux, Windows and networking items, and 5 of them are tagged Can skip.
- **Study these 15 topics first:** see [The 15 topics to study first](#the-15-topics-to-study-first).

## Why the earlier research had gaps

1. **The wrong job's reports.** The 21 reports used on 2026-12-15 were mostly for the Cloud Support Associate job, often campus drives in India, whose test is generic networking and Linux. Support Engineer II lets the candidate choose profiles, so reports about the other job's test say little about it.
2. **Absence read as evidence.** "No report names it" became "cut it". The correction of 2026-12-17 at the top of [note 05](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/05-test-focus-and-relearning.md) records that this was wrong.
3. **Topics, not questions.** The notes behind the 2026-12-21 strategy say in their first lines that no question text was recorded and no question lists were looked for. Keeping leaked test items out is right. Not collecting interview questions that candidates report was a step too far: without a list of questions, coverage cannot be measured.
4. **One report is not a forecast.** The prep for the recruiter call rested on one 2021 report, which is too little to plan by.
5. **One level deep.** Even after the large additions of 2026-12-21 and 22, every answer stopped after one follow-up.
6. **No depth yardstick.** Nothing compared the material with AWS's own exam guides, which list the failures an engineer is expected to diagnose.

## How coverage was measured

- **The bank.** Each distinct reported question or question shape is one row, B001 to B204, with its area, its shape (partial failure, intermittent failure, works here and fails there), its evidence and the number of distinct sources: [bank_scores_before.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/bank_scores_before.md). 50 rows rest on a first-hand report from 2024 to 2026, 74 on older or undated reports, 26 on vendor lists, and the rest on AWS exam guide tasks and AWS or HashiCorp troubleshooting pages. The Deployment rows come mostly from AWS's exam guides (CloudOps Engineer Associate SOA-C03 skill 3.1.3, DevOps Engineer Professional DOP-C02 tasks 1.4 and 5.3, Developer Associate DVA-C03 domain 4) and their troubleshooting pages, because no candidate report names them.
- **The score.** **Covered:** a site item gives the cause, how to check and the fix (or, for an "explain" question, what it is, how it works and how it breaks), and the site also has at least one deeper level on that point. **Shallow:** one answer and nothing deeper, or only a name. **Missing:** nothing answers it.
- **The four states.** Each commit was extracted with `git archive` and scored by the same rules: [bank_scores_history.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/bank_scores_history.md). The last column was scored after the new files were written.
- **Every count is a lower bound on what is asked.** Glassdoor showed most review lists only behind a sign-in wall and then a bot check, Reddit refused automated reading, and 1point3acres and Zhihu blocked it. Nobody signed in or got past a bot check.

## Counts by area

| Area | Rows | 12-16 | 12-22 morning | 12-23 morning | After |
|---|---|---|---|---|---|
| Deployment | 47 | 0 / 6 / 41 | 0 / 7 / 40 | 31 / 16 / 0 | 47 / 0 / 0 |
| Web and Mobile | 42 | 12 / 9 / 21 | 12 / 10 / 20 | 40 / 2 / 0 | 42 / 0 / 0 |
| Networking | 28 | 19 / 3 / 6 | 23 / 2 / 3 | 26 / 1 / 1 | 26 / 1 / 1 |
| Linux and OS | 32 | 12 / 9 / 11 | 13 / 8 / 11 | 24 / 6 / 2 | 27 / 3 / 2 |
| Troubleshooting | 10 | 6 / 2 / 2 | 6 / 2 / 2 | 10 / 0 / 0 | 10 / 0 / 0 |
| Scripting | 4 | 0 / 2 / 2 | 0 / 2 / 2 | 3 / 1 / 0 | 3 / 1 / 0 |
| Data | 26 | 10 / 10 / 6 | 17 / 7 / 2 | 17 / 7 / 2 | 26 / 0 / 0 |
| Databases | 11 | 6 / 3 / 2 | 6 / 3 / 2 | 10 / 1 / 0 | 11 / 0 / 0 |
| AI and ML | 4 | 3 / 1 / 0 | 3 / 1 / 0 | 3 / 1 / 0 | 4 / 0 / 0 |
| **All** | **204** | **68 / 45 / 91** | **80 / 42 / 82** | **164 / 35 / 5** | **196 / 5 / 3** |

Each cell is Covered / Shallow / Missing. The scores after this audit are in [bank_scores_after.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/bank_scores_after.md). 32 rows moved up, all to Covered, and none moved down. A few of those moves come from other sessions' work on the same day: B133 (LVM) and B145 (Windows crashes) were raised by new Linux and IT support material, not by this audit.

**Still Shallow or Missing after this audit (8 rows):**

- **More important:** B121, what the kernel is and how a kernel process differs from a user process. It is Shallow: the site explains system calls, signals and memory, but no answer covers the kernel as a whole or kernel mode against user mode.
- **Less important:** B134, slow NFS or SMB file sharing, and B146, Windows administration (Sysprep and the registry are missing). Both are Shallow.
- **Can skip:**
  - Shallow: B116 (OSPF) and B163 (PowerShell basics).
  - Missing: B117 (Ethernet cable color order), B148 (an overheating device) and B149 (where cache files are kept).
  - Each rests on one source, a vendor list or a report from before 2024.

The Linux and Windows rows belong to the topics of the support and infrastructure question bank (note 44), which was editing those guides at the same time, so this audit left them to it.

## What was added

29 study guide sections with 103 follow-up chains and 260 follow-ups, and 67 quiz questions. Each chain is one opening question, a spoken answer of 60 to 90 seconds, then 2 or 3 follow-ups that go one level deeper each time, with the setting, command or metric by name where there is one. Each chain ends with its sources. Where the site already explained a point, the chain links to that text by its title instead of repeating it.

| File | Sections | Chains | Follow-ups | Quiz questions | Area |
|---|---|---|---|---|---|
| `site/data/guide/support-chains-deploy.js` and `site/data/q/chains-deploy.js` | 11 | 38 | 96 | 18 (chd-01 to chd-18) | Deployment: release strategies, configuration management, automatic fixes, Terraform, CloudFormation (two sections), CodeBuild and CodeDeploy, ECS, EKS, Docker, Kubernetes |
| `site/data/guide/support-chains-web.js` and `site/data/q/chains-web.js` | 9 | 33 | 77 | 20 (chw-01 to chw-20) | Web and Mobile: Lambda, API Gateway, an API call that fails, queues and events, DynamoDB, permissions in an app, sign-in and tokens, web basics, code asked out loud |
| `site/data/guide/support-chains-base.js` and `site/data/q/chains-base.js` | 4 | 17 | 46 | 17 (chb-01 to chb-17) | Shared basics on AWS: VPC routing and firewalls, VPN and hybrid DNS, a web request on AWS stop by stop, an EC2 instance that cannot be reached |
| `site/data/guide/support-chains-data.js` and `site/data/q/chains-data.js` | 5 | 15 | 41 | 12 (chdata-01 to chdata-12) | The data profiles: Hadoop and MapReduce, Spark APIs and Kafka, warehouses and lake tables, DELETE and keys, SageMaker endpoints |
| **All** | **29** | **103** | **260** | **67** | |

Where they show:

- **On the subject pages.** Each section is in the `deeper` list of its subject in `site/data/subjects.js`, for example `terraform`, `cfn`, `pipeline`, `lambda`, `api-fault`, `vpc` and `boot`, and carries `drill: true`. For the support role (the Cloud support and Software support study sheets), a section with at least one More important chain is shown open, in its own part "Say it out loud: follow-up chains" after Read, and its minutes count as study time on the sheets. Less important and Can skip chains stay optional there, and "Only More important" hides them. Other roles see the sections closed under "More, if there is time", as before. The quiz questions are picked by each subject's patterns, or by its `q` list.
- **In the study guide for the support role.** Each section is placed under its topic in `site/roles/support.js`, so it follows the main section of that topic.
- **Tags.** Every chain and quiz question has an importance tag. Of the 103 chains, 75 are More important, 27 Less important and 1 Can skip. Deployment has 35 of 38 More important and Web and Mobile 26 of 33, because the next round is in one of those two areas. The data chains are mostly Less important (12 of 15), because the next round is not in those areas.
- **Recent facts.** The chains use facts checked against AWS and HashiCorp in December 2026. Among them: `use_lockfile` replaces DynamoDB locking for the Terraform S3 backend. EKS access entries now sit next to the older `aws-auth` ConfigMap. Regional and private REST APIs can ask for an integration timeout above 29 seconds.

How each chain was checked, and which bank rows it answers, is in the four writer notes: [writer_deploy.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/writer_deploy.md), [writer_web.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/writer_web.md), [writer_base.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/writer_base.md) and [writer_data.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank/writer_data.md).

## The 15 topics to study first

All 15 are More important. Topics 1 to 7 are for a Deployment round, 8 to 11 for a Web and Mobile Development round, and 12 to 15 come up in either. Each names the subject page that holds it (open `site/subject.html?id=` and the id) and the new follow-up chains on it. The order is the order to study them in: the most asked first, then the ones the site was weakest on.

1. **Terraform: an apply that stops partway, state, locks, import and drift.** Subject `terraform`; chains in "Terraform: follow-up chains" (sup-chd-terraform). Know what is in the state file after a failed apply, why a lock is held, and why `use_lockfile` replaced DynamoDB locking.
2. **CloudFormation: stuck stacks, rollback, drift and change sets.** Subject `cfn`; sup-chd-cfn and sup-chd-cfn2. Know UPDATE_ROLLBACK_FAILED and DELETE_FAILED, what to skip or retain, and how a change set differs from drift detection.
3. **CodeDeploy, CodePipeline and CodeBuild failures.** Subject `pipeline`; sup-chd-pipeline. Know the agent, the AppSpec lifecycle hooks, the instance role against the service role, and how to read a failed stage.
4. **Release strategies, Auto Scaling updates and rollback.** Subject `release`; sup-chd-release and sup-chd-auto. Know rolling, blue/green and canary on EC2, ECS and Lambda, what a rollback cannot undo (a database change), and why an instance refresh stops.
5. **Docker: images, layers, networking and a container that exits.** Subject `docker`; sup-chd-docker. Know bridge against host networking, exit codes 137 and 143, and why an image works on a laptop and not on the server.
6. **ECS, EKS and Kubernetes failures.** Subjects `ecs-eks` and `k8s`; sup-chd-ecs, sup-chd-eks and sup-chd-k8s. Know a task that stops (image pull, secrets, health checks), EKS access entries, nodes that do not join, and subnets that run out of IP addresses.
7. **Configuration management: Ansible and Systems Manager.** Subject `terraform`; sup-chd-config. Know how Ansible reaches a server, what idempotent means, and how to run a change on 1,000 servers when some of them fail.
8. **Lambda that fails some of the time, and its event sources.** Subjects `lambda` and `messages`; sup-ch-lambda and sup-ch-messages. Know timeouts against throttles against cold starts, concurrency, retries from SQS and streams, the visibility timeout, and dead-letter queues.
9. **API Gateway errors, and one API call that works while another fails.** Subjects `apigw` and `api-fault`; sup-ch-apigw and sup-ch-apifault. Know 403, 429, 502 and 504 and where each comes from, and how to compare two calls one difference at a time.
10. **IAM AccessDenied for an application or a deployment.** Subject `iam`; sup-ch-iam-app. Know how a policy is evaluated, which role the code is really using, and how resource policies, permission boundaries and SCPs block a call.
11. **What happens when you open a website, in depth.** Subject `open`; sup-ch-web-basics and sup-ch-aws-path. Be ready to go two levels deeper at any step: DNS, TCP, TLS, the load balancer, the application, and back.
12. **TCP, the OSI layers, MTU, and "timed out" against "refused".** Subject `tcp`. Know the handshake and its states, what each layer adds, and what each error says about where the packet stopped.
13. **VPC routing, security groups against network ACLs, NAT, endpoints and VPN.** Subjects `vpc` and `hybrid`; sup-ch-route and sup-ch-hybrid. Know how to trace a path hop by hop and which table or rule drops it.
14. **Linux: boot, processes and signals, and a slow or unreachable server.** Subjects `boot`, `process` and `linux-inside`; sup-ch-ec2. Know systemd, user data, load against CPU, signals, and how to get into an instance that will not answer SSH.
15. **Your own projects at the depth of exact names, and the Have Backbone story.** Subjects `project` and `stories`. The interviewer asks for the exact setting, query or command behind each claim. Have Backbone; Disagree and Commit was the weakest Leadership Principle in the practice runs.

## Sources

The notes behind this audit are in [research_notes/Amazon support interview question bank](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank), with every source each row rests on. The deep-research report on the bank is [reports/Amazon support interview question bank.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/Amazon%20support%20interview%20question%20bank.md). The main sources:

- **Candidate reports, 2024 to 2026:** Blind threads on Cloud Support Engineer loops and the Deployment profile (teamblind.com), interview.tw reports from Taiwan (2025), goodjob.life, Glassdoor's Cloud Support Engineer pages (where they could be read without a sign-in), and two Medium write-ups of technical rounds (2024). Older reports and the 21 used on 2026-12-15 are listed in the notes.
- **Vendor lists:** Prepfully and Interview Kickstart, used only for question shapes and never as proof that a question is asked.
- **AWS exam guides, for depth:** CloudOps Engineer Associate SOA-C03 domain 3 (https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html), DevOps Engineer Professional DOP-C02 domain 5 (https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html), Developer Associate DVA-C03 domains 3 and 4 (https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html), Data Engineer Associate DEA-C01, and AI Practitioner AIF-C01.
- **AWS and HashiCorp troubleshooting pages:** CloudFormation (https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html), CodeDeploy (https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html), EKS (https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html and https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html), ECS stopped task errors (https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-error-codes.html), Lambda (https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html), API Gateway quotas (https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html), and the Terraform S3 backend (https://developer.hashicorp.com/terraform/language/backend/s3).
- **Recent changes checked against AWS announcements:** API Gateway integration timeouts above 29 seconds for Regional and private REST APIs (June 2024), Lambda asynchronous payloads of 1 MB (October 2025), and the Lambda timeout of 30 minutes.
