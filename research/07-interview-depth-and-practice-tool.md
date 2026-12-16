# Interview-depth questions and automatic study advice: research, 2026-12-16

A research run on 2026-12-16 asked what a larger, harder question bank should contain, and how a practice tool should turn recorded results into study advice. The run was told not to look for leaked or copied assessment questions, and to use candidate reports only for topics and difficulty.

**Result first: the run verified much less than the brief asked for.** It read 23 sources and extracted 61 claims. It checked 25 of them with three independent votes each: 24 passed and 1 was refuted. The 24 merge into the 11 findings below, plus 1 rule set that is inference. 10 of the 23 sources could not be read at all (4 Glassdoor pages, the amazon.jobs Deployment posting, 1 Knowledge Center page, and all 4 item-writing sources). So the run supports a handful of new, well-sourced question topics and a simple rule set for the tool. It does not support a ranked list of interview topics for each domain.

## What the run verified

### The interview process (Amazon's own page)

Source type: Amazon. Page: https://www.aboutamazon.com/news/workplace/amazon-interview-guide, published 2025-04-08. Vote 3 to 0.

- The phone screen is typically 30 to 45 minutes with a recruiter or hiring manager. For technical roles it covers technical validation, Leadership Principle questions, role scenarios, and pay. So behavioral questions start at the phone screen.
- The loop is "four to six intensive interviews lasting 45-60 minutes each", with the hiring manager, team members, cross-functional stakeholders, and a Bar Raiser.
- Amazon tells candidates to use the STAR method, to say "I" and not "we", and to give precise numbers.
- Limits: the page is a general company article, not a support-role document or a scoring rubric. It does not mention an online assessment.
- It differs from the candidate reports already in this repo, which describe a one-hour technical phone screen and a loop of 4 one-hour interviews for Cloud Support Engineer (`02-amazon-support-engineer-ii.md:141`). Prepare for the longer, more technical version.

### New question topics with a primary source

All are AWS pages read on 2026-12-16. Each is a "living" page with no date, so the wording needs a fresh look when a question is written.

| Domain | Topic | What the page supports | Source | In the bank today? |
|---|---|---|---|---|
| Deployment | CloudFormation `UPDATE_ROLLBACK_FAILED` | A stack in this state cannot be updated until the rollback is continued to `UPDATE_ROLLBACK_COMPLETE`. Usually the cause must be fixed first. Skipped resources are marked complete even though they no longer match the template, so they must be reconciled before the next update. Vote 3 to 0, with one 2 to 1 vote on the words "only path forward" | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html | No. No question or guide text covers CloudFormation |
| Deployment | EKS pod status | AWS sorts pod problems by status: Pending (not enough node resources, a `hostPort`, an untolerated taint), Waiting, CrashLoopBackOff (read `kubectl logs --previous`, check the liveness probe), Terminating. The article gives example event text. It covers EC2 nodes only, not Fargate. Updated 2024-01-12. Vote 3 to 0 | https://repost.aws/knowledge-center/eks-pod-status-troubleshooting | No |
| AI and machine learning | Bedrock 429, 503, and 529 | 429 is the account quota. 503 is service capacity and "is not related to your account-level quotas". 529 is a temporary model overload. Each has its own fix. Vote 3 to 0 | https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html | Partly. The guide covers 429 and 503 (`../aws-support-prep/cheatsheet.html:449`). 529 is only in two term cards (`../aws-support-prep/data/glossary.js:402`, `:407`) |
| Networking, Linux, AI | Idle connections dropped after 350 seconds | NAT gateways, interface VPC endpoints, and Network Load Balancers drop TCP connections idle for more than 350 seconds. A client that reuses a pooled connection sees resets, timeouts, or a first call that takes over 70 seconds. The fix is TCP keepalive in the SDK and a Linux `net.ipv4.tcp_keepalive_time` below 350. Vote 3 to 0 | Same Bedrock page | No. The bank covers the load balancer idle timeout and app keep-alive (`../aws-support-prep/data/q-aws-core.js:110`), not this case |
| Databases | Aurora PostgreSQL fast failover | Three client settings: aggressive TCP keepalives (idle 1, interval 1, count 5), a low JVM DNS cache time (under 30 seconds), and a JDBC connection string with several hosts, low timeouts, and `targetServerType=primary`. Vote 3 to 0 | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.BestPractices.FastFailover.html | No. The bank covers failover, not the client side |
| Analytics | Redshift query troubleshooting | The guide sorts problems into: connection fails, query hangs, query takes too long, load fails, load takes too long, load data is incorrect, and the JDBC fetch size. Use these as categories only. Vote 3 to 0 | https://docs.aws.amazon.com/redshift/latest/dg/queries-troubleshooting.html | Mostly. `STL_LOAD_ERRORS` is covered |

Two corrections a question writer must apply to the 350-second item, from the verifiers: the Network Load Balancer idle timeout has been configurable since 2024, so 350 seconds is its default; and a NAT gateway sends a reset when the client next uses the dead connection, so "dropped without notice" means no closing message at the time of the drop.

One claim was refuted 0 to 3: the Redshift page is not a ranking of the most common or most serious Redshift problems, and must not be cited as one.

### How to turn results into study advice

- **Practice to a correct answer, then repeat on later days.** Source type: research paper. Rawson and Dunlosky, Current Directions in Psychological Science 31(4), 2022, https://journals.sagepub.com/doi/full/10.1177/09637214221100484. "Successive relearning" means practising an item until it is right within a session, then doing that again in later, spaced sessions. Vote 3 to 0. Confidence is medium: only the abstract was read (the full text returned HTTP 403), and it is a short review by the method's own proponents. It gives no numbers for how many correct answers or sessions.
- **A complex scheduler is not justified for this tool.** Source type: open-source project data, not peer-reviewed. https://github.com/open-spaced-repetition/srs-benchmark, README dated 2026-11-19. FSRS-6 predicts recall better than two older models on 9,999 Anki collections. But the benchmark measures only prediction on long-term review logs, leaves out same-day reviews, and has no rows for SM-2 or Leitner. It gives no evidence that any scheduler improves results for one learner over days to weeks. Vote 3 to 0.
- **A results screen alone changes little.** Source type: research paper. Kaliisa and others, LAK 2024, https://arxiv.org/abs/2312.15042. A review of 38 studies of learning dashboards found no convincing evidence that dashboards raise achievement: 26 of 34 effect estimates were negligible or small. The clearest effect was on participation. Vote 3 to 0. The dashboards studied were course dashboards, so applying this to a one-person quiz tool is an extrapolation.

### Rule set for the tool (inference, low confidence)

These four rules are the report's inference from the three sources above. No source states them, and no source fixes the numbers.

1. An item is done for a session only after it is answered correctly. Misses come back in the same session.
2. Each item comes back on later days and must be answered correctly again before it counts as mastered.
3. Use a simple fixed schedule, not a fitted model. There is no review history to fit one to.
4. The results screen ends in one concrete next action: a named topic and a ready-made set of due and missed questions, not scores alone.

Every threshold (how many correct answers, how many days, how many answers before a topic score is shown as reliable) is a design choice. Each should be labelled as one and be easy to change. Research note 05 already proposes one such choice: each missed item answered correctly three times across at least two sessions (`05-test-focus-and-relearning.md:84`).

## What the run did not verify

No claim on these points survived, so this note makes no statement on them.

- **Interview content for each domain.** What the phone screen and loop ask in networking, Linux, AWS core, big data, analytics, AI and machine learning, databases, or deployment, and how deep the follow-up questions go.
- **Job posting skill lists** for each support profile, including Deployment.
- **Which Leadership Principles come up most** for support roles, how the Bar Raiser weighs answers, and what makes an answer strong for a support role.
- **Item-writing guidelines.** Nothing from Haladyna, Downing and Rodriguez or others on wrong options, number of options, difficulty levels, or open-ended questions. All 4 sources could not be read.
- **Numbers for the tool:** a mastery criterion, evidence for SM-2 or Leitner, confidence ratings, and how many answers make a topic score reliable.
- **Primary sources for most domains:** networking and Linux on their own, VPC, IAM, EC2, S3, load balancing, Spark, Hadoop, Hive, YARN, EMR, Athena, Glue, Kinesis, OpenSearch, SageMaker, RAG and agents, RDS, DynamoDB, SQL, migration, CI/CD, CodePipeline, ECS, and Elastic Beanstalk. No re:Invent talk or Builders' Library article was verified.

## Leads the run found but did not check

These claims were extracted from a source but were not among the 25 put to a vote. Treat them as leads.

- **The role is a generalist one.** Source type: Amazon job posting, seen on a third-party job board, posted 2026-11-12. A Dallas posting for the same title describes a "Unified Operations Engineer" covering the full breadth of AWS services, and names only EC2, S3, DynamoDB, RDS, Lambda, CloudFront, and IoT. Its core expectation is troubleshooting across several services with root cause analysis. The copy had no qualifications section.
- **Interview content depends on the team's services.** Source type: candidate report (Blind, 2024-06-26, one comment). For a team that supports EC2, expect in-depth Linux and hands-on troubleshooting, not recall.
- **Amazon's guide also says** technical roles spend about half of the interviews on technical assessment, and that STAR answers should be specific and take about 2 to 3 minutes. Its examples are software and data science roles, not support.
- **Mixing topics helps most when they are easy to confuse.** Source type: research paper (Brunmair and Richter 2019, https://pubmed.ncbi.nlm.nih.gov/31556629/). Research note 05 already cites this paper with the same caution (`05-test-focus-and-relearning.md:106`).

## What the repo already has on the unverified points

Earlier notes cover part of the gap, from candidate reports and AWS pages read on 2026-12-15.

- **Interview topics by count of sources:** ports 8, the DNS resolution process 8, the TCP handshake 7, the OSI layers 7, the boot process 6, "what happens when you type a URL" 6, DHCP 5, the TLS handshake 5 (`05-test-focus-and-relearning.md:30`).
- **Big data interviews:** Spark transformations and actions, the driver and executors, repartition and coalesce, HDFS, YARN, and Hive bucketing (`05-test-focus-and-relearning.md:70`).
- **Reported interview questions and stages** for Cloud Support Engineer (`02-amazon-support-engineer-ii.md:141-146`).
- **Source pages to write from:** 21 Knowledge Center articles by area and 8 free troubleshooting courses (`02-amazon-support-engineer-ii.md:75-96`), plus the source link on each of the 166 questions.
- **Study method:** the testing effect, practice format, spacing, explained feedback, and pretesting (`04-preparation-method.md:122-159`, `05-test-focus-and-relearning.md:74-86`).

## What the pages record today

This is the starting point for automatic advice.

- For each quiz question: times answered, times right, whether the last answer was right and not a guess, and the time (`../aws-support-prep/technical.html:438-447`).
- For each quiz session: date, mode, score, and score by topic (`../aws-support-prep/technical.html:462-465`).
- For each simulation item: points and date (`../aws-support-prep/simulation.html:163`). For the work styles drill: date, item count, and seconds per item (`../aws-support-prep/workstyles.html:209`).
- All of it sits in one browser's local storage (`../aws-support-prep/common.js:4-12`). The server stores nothing and is read-only (`../serve.js:37`). There is no log of single answers, so the pages cannot tell on how many separate days a question was answered correctly.

## Limits of this note

- The Amazon interview page is a general article. The AWS pages are undated. The relearning paper was read as an abstract only. The scheduler benchmark is run by the FSRS developers. The dashboard review counts studies and does not pool them.
- The Bedrock 529 entry and a CloudFormation `--force-rollback` option look like recent additions.
- The EKS article's sample output is from 2021, and current Kubernetes versions word some events differently.
- That any of the new topics is asked in an Amazon interview is a judgment. No source shows it.
