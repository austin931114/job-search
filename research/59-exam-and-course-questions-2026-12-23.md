# 59. Certification, course and learner questions as a quick quiz (2026-12-23)

Which questions of certifications, university courses and learners also come up in job interviews, for three roles in this order: AWS support engineer, AI engineer, developer. The result is 118 new quick quiz questions and 2 new answers. Each question is a short work situation with one best answer and a reason for every option.

**Certification and course questions are not interview reports.** They don't change the ranking of any question on the site. The interview reports set the order below, and the other three sources only decide what to ask inside a topic.

## The short answer

- **The basics pay twice.** DNS, TCP, processes, memory, joins and indexes are frequent in interviews and in course exams alike. Learn these first.
- **AWS exams ask which service fits. Support interviews ask why something is broken.** Of the current exams, CloudOps Engineer Associate (SOA-C03) is the closest to a support interview, because it has the most skills that begin with "troubleshoot". Cloud Practitioner leaves troubleshooting out on purpose.
- **Learners get stuck on the errors that support engineers see every day:** SSH refuses a key, S3 says 403, a container can't reach `localhost`, a Service has no external address.
- **For AI engineers, courses ask about metrics, overfitting and attention. Interviews ask about agents, RAG and evals.** The quiz takes the interview topics first.

## How the ranking works

1. **Interview reports**, counted in the notes [43](43-amazon-question-gap-audit-2026-12-23.md) to [47](47-question-bank-program-supply-2026-12-23.md) and in the new question banks of 2026-12-23. This decides the order.
2. **Certifications:** the official exam guides and 51 official sample questions of AWS, and the published objectives of CompTIA Network+ and Linux+.
3. **Courses:** 28 networking and distributed systems exams, 36 operating system and database exams, and 95 exams, homework sets and quizzes on Python, statistics, machine learning and language models. Each one has public answers.
4. **Learners:** 7,015 questions with the most votes on Stack Exchange, and the public lists of AWS re:Post.

A topic got questions when interviews report it, at least one other source has it too, and the site didn't ask the same already. All 2,760 older quiz questions were searched for that.

## AWS support engineer

Reports: support interviews at Amazon and AWS, plus other support, IT and infrastructure jobs. Course numbers say how many exams have the topic. Learner numbers are views in thousands.

| Topic | Reports (Amazon + others) | Certifications and courses | Learners | New questions |
|---|---|---|---|---|
| How to search for a fault | 71 (6 + 65) | Largest part of Network+ (24 percent), 22 percent of Linux+ | | 1, and most others start with a fault |
| Kubernetes | 42 (4 + 38) | | 27,290 | 5 |
| Scripts and easy code | 40 (5 + 35) | Automation is 17 percent of Linux+ | bash 141,773 | 4 |
| SQL and databases | 40 (13 + 27) | Joins 10, grouping 10, indexes 8, transactions 8 of 36 exams | SQL 126,594 | 7 |
| Spark, Hadoop and Kafka | 36 (36 + 0) | Data Engineer Associate | | 0, the site had 92 |
| Monitoring and incidents | 34 (5 + 29) | 6 of 51 AWS samples, the most of all topics | | 2 |
| Algorithm puzzles | 32 (0 + 32) | | | 1 |
| TCP and UDP | 31 (20 + 11) | 13 of 28 exams | 28,870 | 4 |
| Processes, threads and the kernel | 31 (9 + 22) | Processes 21, threads and locks 17 of 36 exams | threads 41,426 | 0, the site had 77 on processes and operating systems |
| Docker | 30 (12 + 18) | | 123,651 | 6 |
| DNS | 29 (16 + 13) | 12 of 28 exams | 24,769 | 3 |
| Slow server | 29 (17 + 12) | Virtual memory 20 of 36 exams | | 1 |
| IP, subnets and NAT | 26 (12 + 14) | Routing 17, addresses 9, NAT 6 of 28 exams | | 1 |
| Releases and pipelines | 26 (8 + 18) | Testing and deployment are 22 percent of the Developer exam | | 1 |
| Windows and Microsoft 365 | 26 (8 + 18) | No source in this search | | 0 |
| Disks and files | 23 (15 + 8) | Files 18 of 36 exams | | 1 |
| Load balancers and CDN | 22 (9 + 13) | 7 of 28 exams | nginx 22,893 | 2 |
| Terraform and CloudFormation | 19 (6 + 13) | | 9,712 | 3 |
| Boot and services | 18 (15 + 3) | Services and users are 20 percent of Linux+ | systemd 13,078 | 2 |
| Permissions, SSH and logins | 17 (11 + 6) | Security is 18 percent of Linux+ | SSH 63,783 | 4 |
| Lambda and API Gateway | 12 (12 + 0) | 4 of 51 AWS samples | 12,969 | 3 |
| HTTP and browser rules | 14 (10 + 4) | 6 of 28 exams | 134,118 | 2 |
| S3 and IAM | 10 (4 + 6) | IAM 3 and encryption keys 3 of 51 AWS samples | 36,349 | 5 |
| Firewalls | 10 (4 + 6) | | | 2 |
| TLS | 8 (6 + 2) | 7 of 28 exams | 48,684 | 2 |
| Git | 5 (2 + 3) | | 267,009 | 4 |

Some rows share questions, and EC2, SQS, DynamoDB and cost add more, so the last column doesn't add up to the total.

## AI engineer

Reports: 163 rows of the new bank for AI engineers, before tonight's search added to it. Course numbers say in how many of the 95 files the topic comes up. They are upper limits, because a file counts for each topic it touches.

| Topic | Reports | Courses and certifications | New questions |
|---|---|---|---|
| How language models work: tokens, sampling, tuning | 29 | Attention 21, fine-tuning 18, tokens 17 | 5 |
| Agents and tools | 27 | 14. Most skills of all topics in the generative AI developer exam (11 of 98) | 4 |
| Assistants over documents (RAG) | 25 | 5. In that exam: 9 of 98 skills | 4 |
| Practical Python, building and repairing | 27 | Python basics 15 to 17 | 12, shared with the developer |
| An AI feature in production, cost and speed | 12 | In that exam: cost 8, monitoring 5 of 98 | 2 |
| Tests and graders (evals) | 5 | 12. In that exam: 10 of 98 | 1 |
| Machine learning basics: metrics, splits, penalties | Asked in data and AI interviews (note 46) | Metrics 39, overfitting 34, splits 17 | 6 |
| Statistics | 26 in note 46 | Regression 31, Bayes 19, tests 12 | 1 |

## Developer

Reports: 86 rows of the new bank for developers, before tonight's search added to it.

| Topic | Reports | Learners (thousand views) | New questions |
|---|---|---|---|
| Algorithm puzzles | 21 | Python 288,781 | 1 |
| Coding with an AI assistant | 15 | | 0, the site has its own topics for it |
| Build a small program | 12 | threads 41,426, asyncio 9,894 | 5 |
| Read and repair code | 8 | | 6 |
| Coding for operations | 6 | bash 141,773 | 4, listed under support |
| Sign-in and web attacks | few | security and JWT 39,653 | 3 |
| System design | few | | 2 |
| HTTP, Git, Docker and SQL | few in this bank, many in the support banks | Git 267,009, Docker 123,651 | shared with support |

## The ten questions where the sources agree most

In the order of the interview reports. Each topic also comes up in a certification, a course or the most read learner questions.

1. How do you find the cause of a fault you have never seen?
2. How do you delete duplicate rows and keep one, and how do inner and outer joins differ?
3. What happens in the TCP handshake, and what do "refused", "reset" and "timed out" tell you?
4. How do a process and a thread differ, and what does the kernel do when a process hangs or ends?
5. How does a container differ from a virtual machine, and why can't it reach `localhost`?
6. How does a name become an address, step by step?
7. A server is slow. Where do you look first: CPU, memory or disk?
8. What makes a subnet private, and how does a server in it reach the internet?
9. A service doesn't start after a reboot. What do you check?
10. Access is denied, although the policy looks right. Which part is missing?

## What was added

| File | Questions | Topics |
|---|---|---|
| `exam-network.js` | 14 | TCP, TLS, DNS, load balancers, NAT, firewalls, method |
| `exam-linux.js` | 12 | boot, links, permissions, CPU, shell, SSH tunnel |
| `exam-aws.js` | 26 | S3, IAM, Lambda, DynamoDB, SQS and SNS, EC2, ECS, CloudWatch, CloudFormation |
| `exam-ship.js` | 16 | Docker, Kubernetes, Git, Terraform |
| `exam-data.js` | 7 | isolation levels, indexes, duplicates, replicas |
| `exam-ai.js` | 25 | metrics, sampling, RAG, agents, evals, serving |
| `exam-code.js` | 18 | Python, tests, APIs, sign-in, design |

82 of the 118 carry the support role, 59 the DevOps role and 56 the role for data and AI jobs. The files wait in the shared notes folder until the rebuild of the site takes them in. `subjects.json` next to them gives the topic of each question.

### Two new answers

The site had no answer for them, courses or learners ask for them often, and interviews ask about TCP and Git. No report names these exact questions, so both are tagged Less important.

- **How does TCP know how fast it may send?** Flow control and congestion control, slow start, and why one copy is slow on a fast line. File `network-topics-4.js`, topic `tcp`.
- **Your push is rejected, because main has moved on. What do you do?** Fetch, pull, merge and rebase. File `devops-topics-7.js`, topic `git`.

The other gaps that showed up here (paging, chunking, processes and threads in Python, few-shot prompts and more) belong to the three other searches of tonight, notes 56 to 58.

### How the questions were checked

- Three independent reviewers answered all 118 questions without seeing the key. All 118 answers matched it. Their notes led to corrections in 27 questions, for example an error name that the AWS CLI prints differently, and a statement that MySQL refuses while PostgreSQL runs it.
- The Python and shell examples were run, and the statement about duplicates was run in SQLite.
- In a copy of the site with all new files, `check-data.js` found no problem and the tests of the site passed.
- The right option is the longest one in 22 of 118 questions, so its length gives nothing away.

## AWS facts that changed, found on the way

Older courses and question lists still teach the opposite.

- **Health checks for private servers:** Route 53 now has [private endpoint health checks](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-private-endpoints.html), which run from your own VPC. Before, a CloudWatch alarm was the only way.
- **S3 as a file system:** S3 Files exists, so "S3 can't be mounted" is no longer right as a general sentence.
- **Encryption with your own keys (SSE-C):** new S3 buckets block it by default since April 2026.
- **TLS 1.3:** a stolen server key doesn't open old recordings. Two courses still teach RSA key transport, where it did.
- **Exam versions:** CloudOps Engineer Associate (SOA-C03) replaced SysOps, the Developer exam is DVA-C03 since 2026-12-01, and the machine learning exam MLA-C02 is in beta.

## What couldn't be checked

- **Real exam questions.** AWS bars sharing them, so no dump was opened. The official samples for Cloud Practitioner, Developer and SysOps are for older versions of these exams.
- **What students get wrong.** Course answers name the tempting option, but almost none gives the share of students who picked it.
- **Windows and Microsoft 365** (26 reports) have no certification or course source in this search.
- **Gaps in the courses:** CS 162 of Berkeley is nearly half of the operating system set. The database exams of CMU 15-445 couldn't be read. No exam had permissions, a full disk or the out-of-memory killer.
- **One remark on MySQL.** That MySQL refuses the statement about duplicates (error 1093) couldn't be read in its manual, because the site blocks automated reading. A [Stack Overflow question](https://stackoverflow.com/questions/45494) with that error confirms it.
- **CompTIA objectives** came from the host of its web pages, not from comptia.org itself.
- **Tags by title.** Learner questions were sorted into topics by the words in their titles. The view counts per topic are approximate.

## Sources

Raw notes with every link: [`research_notes/Exam and course questions for interviews/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Exam%20and%20course%20questions%20for%20interviews).

- `aws_exams_core.md`: guides and samples of Cloud Practitioner, Solutions Architect, CloudOps Engineer, Developer and DevOps Engineer.
- `aws_exams_ai_data.md`: 301 skills of AI Practitioner, Generative AI Developer, Machine Learning Engineer and Data Engineer.
- `courses_networking_distributed.md`, `courses_os_databases.md`, `courses_python_stats_ml_llm.md`: 307 questions with answers in our own words.
- `learner_questions.md`: 69 learner questions with votes and views, and the re:Post lists.

Main course sources: Berkeley CS 168, CS 162, CS W186, CS 61A, CS 189 and Data 100; Stanford CS 144, CS 224N and [CME 295](https://cme295.stanford.edu/exams/); MIT 6.1800, 6.5840 and 18.05; CMU 15-213 and 10-601; Wisconsin CS 537; and the Hugging Face courses.
