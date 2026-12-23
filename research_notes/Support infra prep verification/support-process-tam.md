# Support hiring process, customer handling, incidents and TAM prep: verification of 2026-12-23

Scope: AWS Support Engineer II, cloud support engineers, technical support engineers (TSE) at software companies, and technical account managers (TAM). This covers the hiring process and rounds, the customer and incident material, the behavioral material, and the private files behind them. Every page cited here was opened on 2026-12-23 unless a line says otherwise. No online assessment items were looked for or used. Topics are described, not questions.

## Counts

| What | Count | Detail |
|---|---|---|
| Facts checked | 169 | 80 checked by me against the pages cited below, plus 89 claims in the private assessment prep file checked by a checker agent (73 confirmed, 13 imprecise, 3 wrong) |
| Facts fixed | 31 | 4 in tracked site files, 27 in private files outside the repository |
| Topics added | 0 | A planned topic on business reviews was dropped, because the guide section "Customer success and onboarding" already explains them (AGENTS.md: improve, don't write a second text). Added instead: 4 term cards, 8 review-sheet ideas, 1 practice question, 1 follow-up question, 3 deep points, 4 sources |
| Tags added | 20 | 7 topic headings in `sup-lp` and `sup-sup`, 4 term cards, 1 practice question, 8 review-sheet ideas |
| Tags changed | 1 | `support#t-g-labs` More -> Less |
| 60-second answers added | 3 | 2 in `sup-lp`, 1 in `sup-sup` |
| Key terms added | 28 places | 3 lines in `sup-lp` and `sup-sup`, and `terms` lists on all 25 More important topics of `?guide=support` (10) and `?guide=incident` (15) |

## 1. Which process facts are wrong or outdated?

### Takeaway

The site's support material had no outright false process facts. The main problems were three quotes from atoz.amazon pages that can't be checked any more, one rounded loop size, and missing facts about the online tests, the Bar Raiser and response times. These are now taken from pages that can be read. The plan facts and severity targets on the site were right. The private files had real errors: the number of EC2 status checks, what EC2 Instance Connect needs, the meaning of ALB 503 and 504, the S3 request rate, Firehose retries, and an "Amazon page" given as the source of a process length that no Amazon page states.

### Cited Findings

**Amazon's hiring process**
- There are 16 Leadership Principles, and their names and order match the site ([Amazon](https://www.aboutamazon.com/about-us/leadership-principles)). The last two, Strive to be Earth's Best Employer and Success and Scale Bring Broad Responsibility, were added on July 1, 2021 ([Amazon](https://www.aboutamazon.com/news/company-news/two-new-leadership-principles)).
- Amazon's interview guide of April 2025 gives these facts ([Amazon](https://www.aboutamazon.com/news/workplace/amazon-interview-guide)):
  - the phone screen is a "30- to 45-minute discussion" with a recruiter or hiring manager
  - the loop is "four to six intensive interviews lasting 45-60 minutes each", "virtually or in-person"
  - the Bar Raiser is "an objective interviewer from outside the hiring team"
  - answers come "within two business days after phone interviews" and "within five business days following the interview loop", longer for senior roles or peak periods
  - STAR is "the cornerstone" of the interviews, with answers "typically lasting 2-3 minutes each", "I" statements, "precise metrics" and "lessons learned"
  - for software developers and data scientists, about half of the process is technical. The guide says nothing like that about support, and nothing about online assessments.
- AWS's hiring page gives these facts ([AWS](https://aws.amazon.com/careers/how-we-hire/)):
  - the work style assessment takes 10 to 20 minutes, and the work sample simulation 20 to 60
  - Bar Raisers are "neutral parties" who look at the long term rather than the immediate hiring need
  - AWS aims to answer within two business days after the phone interview.
- No Amazon page read here gives the length of the whole process. "3 to 6 weeks" figures come from coaching sites.
- The atoz.amazon page on the loop is drawn by a script ([atoz](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)). A page reader sees only its headings. So three earlier quotes in `sup-lp` could not be checked again:
  - STAR as "one way to structure your responses"
  - not wanting "perfect answers or rehearsed scripts"
  - "All candidates are evaluated through the lens"

  They may still be on the page, but the site now quotes the two readable pages above instead.

**AWS Support plans and severity**
- Developer Support and Business Support stopped taking new customers on December 2, 2025, and both end on January 1, 2027. Business Support accounts "will not be automatically migrated to Business Support+" ([AWS FAQ](https://aws.amazon.com/premiumsupport/faqs/)).
- Enterprise On-Ramp also ends on January 1, 2027, and its customers are upgraded to Enterprise Support during 2026. All three plans stay in AWS GovCloud (US). Enterprise Support's minimum is now $5,000, down from $15,000 ([AWS](https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html)).
- Business Support+ costs at least $29 a month. Enterprise Support adds a designated TAM, strategic business reviews, Security Incident Response and AWS Countdown ([AWS plans](https://aws.amazon.com/premiumsupport/plans/)).
- From AWS's case management page ([AWS](https://docs.aws.amazon.com/awssupport/latest/user/case-management.html)):
  - the first-response targets are 24 hours, 12 hours, 4 hours and 1 hour, then under 30 minutes, under 15 minutes or 5 minutes for business-critical cases, depending on the plan
  - these are "every reasonable effort" targets, not resolution times
  - Basic Support can't open technical cases
  - only Enterprise Support and Unified Operations customers can change the severity of an open case
  - choose the highest severity only when there is no workaround or production is hit directly.
- AWS lists seven roles on the Unified Operations team, and the site's table shows four of them. Unified Operations promises a "five-minute, context-aware response for critical incidents" ([AWS](https://docs.aws.amazon.com/awssupport/latest/user/unified-operations-intro.html)).
- The incident guide's Well-Architected ids are current: OPS05-BP01 is runbooks ([AWS](https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp01.html)), and OPS07-BP01 is post-incident analysis, where Amazon's reviews "average six to eight action items" ([AWS](https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html)). The name "AWS Ops Agent (formerly DevOps Agent)" is right too: it is "the next evolution of AWS DevOps Agent", and "you approve each stage" ([AWS](https://aws.amazon.com/ops-agent/faqs/)).

**EC2 and load balancer facts in the private lesson files**
- EC2 has five kinds of status check ([AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)):
  - System, instance and attached EBS checks run on their own, and attached EBS only on Nitro instances.
  - The application check is opt-in, and the performance check exists only on a few large GPU types.
  - An instance check fails for things like a wrong network or startup setting, memory used up, a damaged file system or an incompatible kernel. A full disk is not on the list.
- From the EC2 console, EC2 Instance Connect still needs inbound SSH on port 22 from its prefix list ([AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-prerequisites.html)). Session Manager works "without the need to open inbound ports" ([AWS](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)).
- ALB 503 means no registered targets, or all of them unused ([AWS](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html)). A stopped instance counts as unused. When every target is unhealthy, the load balancer "fails open" and sends traffic to all of them ([AWS](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)).
- ALB 504 has three common causes: no connection within 10 seconds, no answer within the idle timeout, or a network ACL that blocks ports 1024 to 65535 (same troubleshooting page).
- S3 supports "at least 3,500 PUT/COPY/POST/DELETE or 11,000 GET/HEAD requests per second per partitioned prefix" ([AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)).
- Firehose retries differently for each destination ([AWS](https://docs.aws.amazon.com/firehose/latest/dev/retry.html)):
  - to S3, it retries for up to 24 hours with Direct PUT, and the data is lost after that
  - to other destinations, it retries for a set time of 0 to 7,200 seconds, then writes the data to S3.
- Lambda stops a recursive loop after about 16 invocations, for loops through SQS, S3, SNS and EventBridge custom buses ([AWS](https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html)).
- Bedrock has an `overloaded_error` with HTTP 529. NAT gateways, interface endpoints and NLBs drop idle TCP connections after 350 seconds ([AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)).
- An Aurora volume can grow "up to 256 tebibytes (TiB) for specific engine versions" ([AWS](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)).
- The current definition of the operational excellence pillar begins "The ability to support development and run workloads effectively" ([AWS](https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html)).

### Inferences

- Pages drawn by a script are the main risk for Amazon facts. Cite aboutamazon.com and aws.amazon.com/careers when a fact must be checkable.
- The phone round is two different things in the sources. Amazon's guide describes a 30 to 45 minute screen, and candidates for support jobs report about an hour of technical questions. The private strategy file now says both.

### Gaps

- The text of atoz.amazon pages could not be read, including the phone screen and loop pages already cited in note 28.
- No Amazon page says how many loop interviews a support job has. Candidates mostly report four.
- The detailed 60-minute rule on changing a case's severity was read, but it is not on the site.

## Fact fixes

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `site/data/guide/support.js` `sup-lp`, hiring | STAR is "one way to structure your responses" (atoz quote) | STAR is "the cornerstone", with answers of 2 to 3 minutes | [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| `sup-lp`, hiring | Amazon doesn't want "perfect answers or rehearsed scripts" (atoz quote) | Use "I" statements, numbers, and end with what you learned | [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| `sup-lp`, hiring | "All candidates are evaluated through the lens..." (atoz quote) | The process "evaluates candidates through the lens of these principles" | [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| `site/data/interview/support-topics-1.js` `r-path` deep | AWS: "a loop of usually four" | Amazon's guide gives 4 to 6 interviews of 45 to 60 minutes. Support candidates mostly report 4 | [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| Private: `EC2 website troubleshooting lesson.md` | "the 2 status checks" | Five kinds. System, instance and attached EBS run on their own | [EC2 status checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html) |
| same | An instance check fails for "a full disk" | AWS's list: network or startup setting, memory, file system, kernel | same |
| same | When SSH fails, "Use EC2 Instance Connect or Session Manager" | Instance Connect still needs port 22 from its prefix list. Session Manager needs no inbound port | [Instance Connect](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-prerequisites.html) |
| same | 504: "The server was too slow" | No connection within 10 seconds, or no answer within the idle timeout. Check the firewall rules first | [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) |
| same | CloudWatch shows "CPU, but not memory or disk" | It shows disk reads and writes, but not memory or how full the disk is | [EC2 CloudWatch metrics](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html) |
| Private: `Amazon next step strategy.md` | Whole process "3 to 6 weeks", source "Amazon page" | Amazon publishes no length. The figure comes from coaching sites | [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| same | Technical phone interview about 60 minutes, from "Amazon's page" | About 60 minutes in reports. Amazon's guide gives 30 to 45 for a phone screen | same |
| same | Loop "by video" | By video or in person, with a Bar Raiser | same |
| Private: `Amazon call practice answers.md` | 503: "no healthy server" | No registered server, or all stopped. All unhealthy means it fails open | [ALB health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) |
| same | 504: "The server was too slow to answer" | No connection within 10 seconds, or no answer within the idle timeout | [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) |
| same | Status checks: two kinds | Adds the attached EBS check and AWS's list of instance check causes | [EC2 status checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html) |
| same | Short answer: 504 "the server behind was too slow" | No answer in time, or no connection. 503 behind an AWS load balancer: no server registered | [ALB troubleshooting](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) |
| Private: `AWS Support Engineer assessment prep.md` | Status checks: system or instance | Five kinds, three run on their own | [EC2 status checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html) |
| same | S3: 5,500 GET/HEAD per prefix | 11,000 GET/HEAD per prefix | [S3 performance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html) |
| same | Firehose "retries, then writes failed data to the backup S3 bucket" | Depends on the destination. To S3, up to 24 hours, then the data is lost | [Firehose retries](https://docs.aws.amazon.com/firehose/latest/dev/retry.html) |
| same | Lambda loop: set concurrency to zero | Also: Lambda stops a loop itself after about 16 invocations, but not one through DynamoDB | [Lambda recursion](https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html) |
| same | YARN node unhealthy at 90% disk | A disk is bad at 90%. A node is unhealthy below 25% good disks | Hadoop defaults, from the checker agent |
| same | KCL keeps leases in a DynamoDB table | Version 3 adds a worker metrics table and a coordinator state table | from the checker agent |
| same | MSK ports 9094 and 9092 | Adds 9096 SASL/SCRAM, 9098 IAM, and public 9194, 9196, 9198 | from the checker agent |
| same | A single-node OpenSearch domain "is always yellow" | Yellow while its indexes ask for replicas | from the checker agent |
| same | Bedrock timeouts: check client settings | Adds the 350-second idle drop and HTTP 529 `overloaded_error` | [Bedrock errors](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html) |
| same | Aurora grows "up to 256 TiB" | 256 TiB on specific engine versions, less on older ones | [Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html) |
| same | The operational excellence definition | AWS's current wording | [Well-Architected definitions](https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html) |
| same | "Adopt more efficient hardware and software offerings" | "Anticipate and adopt new, more efficient hardware and software offerings" | from the checker agent |
| same | DNS uses UDP | DNS also uses TCP 53 (RFC 7766) | from the checker agent |
| same | 644 is owner read and write, others read | Group and others read | standard Unix modes |
| same | Load average above the CPU count means queuing | It also counts processes waiting on disk | Linux load average definition |

The site's "December 2025" plan date was checked and is right: new sign-ups stopped on December 2, 2025. I had removed it from `sup-sup` as unverified, and then put it back with the exact date and two sources.

## 2. What do the rounds look like for each role type, and what do TAM interviews test?

### Takeaway

All four role types test the same two halves: technical basics with a troubleshooting method, and stories about how you work. They differ in the extras:
- AWS adds online tests, the Leadership Principles and a Bar Raiser.
- Software vendors add a written ticket or take-home more often.
- TAM interviews add breadth across many services, a presentation or demo, and sometimes a task on running an account.

The site covers TAM only in part. The rounds are in `?guide=se#t-tam`, for the role `solutions`, which the support role reaches through the subject "Interviews for similar jobs". Business reviews are in "Customer success and onboarding", and the AWS TAM's place in Unified Operations is in the incident guide. Over-tagging was small: "Free places to practice" was More important without any interview evidence.

### Cited Findings

- **GitLab** publishes its support process ([GitLab](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)):
  - the take-home comes first, with 6 calendar days
  - a 40-minute recruiter call
  - a 90-minute technical interview on a broken server and customer scenarios
  - a 60-minute panel with two support managers
  - 60 minutes with a senior manager or director
  - three references.

  GitLab's job family page gives the recruiter call as 30 minutes, and the panel as one manager and one team member ([GitLab](https://handbook.gitlab.com/job-families/engineering/support-engineer/)).
- **PostHog, support:** support scenarios with no live coding, an executive interview and a paid day ([PostHog](https://posthog.com/handbook/people/hiring-process/support-hiring)).
- **PostHog, TAM:** about 45 minutes with the team lead, 25 to 30 of them questions, then a 15 to 20 minute demo of the candidate's current product. Then a 30-minute culture interview and a paid day with tasks such as ranking customers, plus a demo role play ([PostHog](https://posthog.com/handbook/people/hiring-process/sales-cs-hiring)).
- **AWS TAM, the fullest account:** a phone interview, then four rounds over two days ([bigtechcareers, 2025](https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience)):
  - technical breadth across compute, storage, databases, networking, security, DevOps and architecture
  - technical depth, with three behavioral questions
  - the hiring manager, with five Leadership Principle questions
  - a Bar Raiser.

  The publisher sells interview coaching.
- **AWS TAM, Blind:** a senior TAM thread says the areas a candidate rates high get questions ([Blind, 2022](https://www.teamblind.com/post/aws-sr-tam-loop-technical-questions-depth-s5t5yr41)). Another thread calls the job breadth rather than depth ([Blind](https://www.teamblind.com/post/what-does-a-aws-l4-technical-account-manager-tam-need-to-know-to-get-hired-rqantqf4)).
- **MongoDB** asks customer success candidates for a presentation ([MongoDB](https://mongodb.com/blog/post/how-to-rock-your-customer-success-interview-at-mongodb)).
- **A TAM posting** asks for Python, SQL, data pipelines, APIs and reading logs, and names "technical health updates" for business reviews and escalations within SLAs ([posting copy, undated](https://standout.work/jobs/technical-account-manager-at-exiger)).
- **GitLab's executive business review** is "not a renewal conversation". It is typically 90 minutes, prepared months ahead, and followed up within one business day ([GitLab](https://handbook.gitlab.com/handbook/customer-experience/csm/ebr/)). No employer page read here defines a QBR.
- **TSE at smaller software companies:** the vendors checked, for example [Yugabyte](https://job-boards.greenhouse.io/yugabyte/jobs/4595330006) and [Chainguard](https://job-boards.greenhouse.io/chainguard/jobs/4595075006), publish postings, not processes. CircleCI writes only about engineer hiring in general ([CircleCI](https://circleci.com/blog/how-we-interview-engineers-at-circleci)). Candidate texts mention a coding test on HackerRank, for example [Twilio on Blind](https://www.teamblind.com/post/Twilio-HackerRank-test---Technical-Support-Engineer-a5kq5m07).
- The Support Engineer II posting (job 10624392) lists leading critical incidents, Well-Architected health reviews, game days and disaster recovery exercises among its duties ([note 19](../../research/19-deployment-interview-guide-2026-12-22.md)). That is why "Review a design in ten minutes" and "Game days and fault tests" keep their More important tags.

### Inferences

- For a TAM job, the support material carries most of the technical breadth. What it lacks is practice for a 15-minute demo or presentation and for ranking accounts. The `se` guide has the demo practice for the role `solutions`.
- A business review question is possible in a TAM interview, but only 2 of 5 employer processes and none of 17 candidate texts mention account management. Less important fits.

### Gaps

- The TSE and TAM counts rest mostly on short search texts from review sites that refuse automated readers. Only 6 of 22 TSE texts and 2 of 17 TAM texts are dated.
- There is no full public account of a TAM loop at AWS in 2026.

## Coverage table

Site coverage: **yes** (already on the site), **added** (added today), **partial**, **no**.

**AWS Support Engineer II** (sources: Amazon's guide, AWS's hiring page, 9 AWS rows in note 28, 13 postings)

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Online tests: work style and work sample | AWS hiring page (1 primary) | added | `sup-lp`, term cards `work-style-assessment` and `work-sample-simulation`, workstyles.html |
| Phone round | Amazon guide, 3 AWS rows | yes, made precise | `sup-lp`, `support#t-r-path` |
| Loop of 4 to 6 interviews, Bar Raiser | Amazon guide, 6 of 9 AWS rows | yes, made precise | `sup-lp`, term card `interview-loop` |
| Leadership Principle stories in STAR order | Amazon guide, 14 of 15 accounts in note 29 | yes | `sup-lp`, `support#t-y-stories`, behavioral.html |
| Troubleshooting, networking, Linux, own areas | 20 accounts and 13 postings (note 28) | yes | network, linux, db, web and devops guides |
| A customer case, spoken or written | 1 AWS row (written cases, 2022) | yes | `support#t-r-role`, `support#t-u-first`, `incident#t-adv-write` |
| Incidents, severity, reviews | the posting's duties | yes | `?guide=incident`, `sup-sup` |
| A prepared design | 1 account (Japan) | partial | `incident#t-adv-review`, `?guide=design` (role `solutions`) |
| Coding | 1 account (India, 2020) | partial | Linux scripts |

**Cloud support engineer at other clouds** (sources: 15 accounts at 7 companies, note 29)

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Networking | 11 of 15 | yes | `?guide=network` |
| Linux and operating systems | 10 of 15 | yes | `?guide=linux` |
| Troubleshooting scenario | 8 of 15 | yes | `support#t-r-broken`, 5 simulations |
| Databases or SQL | 6 of 15 | yes | `?guide=db` |
| Why support, resume | 10 of 15 each | yes | `support#t-y-why`, `support#t-y-resume` |
| Role play | 4 of 15 | yes | `support#t-r-role` |
| Coding | 4 of 15 | partial | Linux scripts |

**TSE at software companies** (sources: 22 candidate texts, 6 published processes)

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Technical questions | 9 of 22 | yes | the support area guides |
| Recruiter, hiring manager | 7 and 6 of 22 | yes | `support#t-r-path` |
| Behavior | 6 of 22 as a round, 8 of 22 anywhere | yes | `support#t-y-stories` |
| Written ticket or take-home | 5 of 22, GitLab, Cockroach Labs | yes, added GitLab's order | `support#t-r-path`, `incident#t-adv-write` |
| Coding test | 5 of 22, mostly HackerRank | partial | Linux scripts. There is no HackerRank-style practice |
| Live broken system | 3 of 22, GitLab | yes | `support#t-r-broken`, `support#t-g-labs` |
| Role play, SQL | 1 of 22 each | yes | `support#t-r-role`, `?guide=db` |

**Technical account manager** (sources: 17 candidate texts, 5 employer processes, 1 full AWS account)

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Technical depth and breadth | 8 of 17, 4 of 5 | yes | the support area guides |
| Behavior and Leadership Principles | 7 of 17, 3 of 5 | yes | `sup-lp`, `support#t-y-stories` |
| Presentation, demo or role play | 6 of 17, 3 of 5 | partial | `?guide=se` for the role `solutions`, not the support role |
| Hiring manager | 3 of 17, 5 of 5 | yes | `se#t-tam` |
| Account management, business review | 0 of 17, 2 of 5 | yes, and added | "Customer success and onboarding". Added an `incident#t-adv-leaders` follow-up and a practice question |
| The TAM's place in AWS Support | the AWS plan and team pages | yes, and added | `incident#t-adv-who`, with a new "Why this tag" and two deep points |
| Escalation | 1 of 17, 0 of 5 | yes | `incident#t-inc-escalate` |
| Writing, coding | 0 | no | not needed |

## Added items and tag changes

Added:
- `site/data/t/support-rounds.js`: 4 term cards.
  - `interview-loop` and `star-method`, More important
  - `work-style-assessment` and `work-sample-simulation`, Less important
  - Evidence: Amazon's guide and AWS's hiring page.
- `site/data/interview/support-review.js`: 3 review-sheet ideas, all More important: "Ask which rounds you'll get", "Bring five true stories in STAR order" and "People who weren't hired name two reasons".
- `site/data/interview/incident-review.js`: 5 review-sheet ideas, all More important, for written replies, trade-offs, zones and Regions, timeouts and retries, and AI tools.
- `site/data/interview/incident-cases.js`: 1 practice question, "What is a business review with a customer, and what isn't it?", Less important.
- `site/data/interview/incident-topics.js`:
  - an `adv-leaders` follow-up on a business review after an outage
  - a "Why this tag" note on `adv-who`
  - two `adv-who` deep points: the seven roles, and the TAM in Enterprise Support
- `site/data/interview/support-topics-1.js`: an `r-path` deep point with GitLab's full order.
- Sources: `a_guide` in `support-sources.js`, and `uo_intro`, `sup_plans`, `gl_ebr` in `incident-sources.js`.
- `site/data/guide/support.js`:
  - `sup-lp`: two 60-second answers, two Key terms lines, the online tests, the loop, the Bar Raiser and decision times
  - `sup-sup`: one 60-second answer, one Key terms line, the plan dates, three case rules and Enterprise Support's minimum price.

Tags added to headings:

| Heading | Tag |
|---|---|
| `sup-lp` "Phrases from the official text that matter most for support work" | More |
| `sup-lp` "The two newest principles" | Less. It was a long verbatim quote, now shortened |
| `sup-lp` "How Amazon uses the principles in hiring" | More |
| `sup-sup` "Case severity and first-response targets" | More |
| `sup-sup` "Plans" | Less |
| `sup-sup` "A good support case (AWS guidance)" | Less |
| `sup-sup` "Terms from the Well-Architected Framework" | Less |

Tag changes:

| Item | Old -> new | Reason | Evidence |
|---|---|---|---|
| `support#t-g-labs` "Free places to practice" | More -> Less | No interview asks about practice sites. They are tools for the More important rounds | The 15 accounts in note 29 and the 20 in note 28: none mentions them |

Kept after checking:
- `incident#t-adv-review` and `incident#t-pre-game` stay More important, because the target posting names Well-Architected reviews and game days as duties.
- `support#t-u-queue`, `support#t-r-tickets` and `support#t-r-code` stay Less important.

## 3. Does every More important topic have a 60-second answer, Key terms and a one-sheet summary?

### Takeaway

Yes, now. Before:
- every More important interview topic had a model answer, but none had a Key terms list
- the review sheets missed 3 of 10 support topics and 5 of 15 incident topics
- `sup-lp` and `sup-sup` had no 60-second answer, and their headings had no tags.

All of these were fixed.

### Cited Findings

- The topic files are [support-topics-1.js](../../site/data/interview/support-topics-1.js), [support-topics-2.js](../../site/data/interview/support-topics-2.js), [support-topics-3.js](../../site/data/interview/support-topics-3.js) and [incident-topics.js](../../site/data/interview/incident-topics.js). Every More important topic has a model answer of 75 to 225 words, which `check-data.js` enforces.
- All 25 More important topics now have `terms`, and every id resolves to a term card. The pages were drawn in headless Chrome: 10 Key terms blocks on `?guide=support` and 15 on `?guide=incident`.
- The review sheets ([support-review.js](../../site/data/interview/support-review.js), [incident-review.js](../../site/data/interview/incident-review.js)) now have an idea for each More important topic. Support has 22 ideas, incident 20.
- [support.js](../../site/data/guide/support.js) now has three "Say it in 60 seconds" callouts and three Key terms lines in `sup-lp` and `sup-sup`. Each section starts with an "In one minute" summary.

### Inferences

- The interview guides' model answers are the spoken answers, so a second 60-second callout per topic would repeat them.

### Gaps

- The review sheets link to no topics, so they were matched by reading. A link field would make coverage checkable.

## Top 5 topics to study first

1. **Stories in STAR order, Have Backbone first** (`sup-lp`, `support#t-y-stories`). Amazon calls STAR the cornerstone, and 14 of 15 accounts had a round about the person. AGENTS.md names Have Backbone as the weakest principle in practice runs.
2. **The broken system round** (`support#t-r-broken`, review idea "They watch how you search"). It is the core of the hands-on rounds: 8 of 15 accounts, and GitLab's 90 minutes.
3. **Lead an incident and set the severity** (`incident#t-inc-lead`, `incident#t-inc-sev`, `sup-sup`). The target posting names leading critical incidents, and severity sets every response time.
4. **The first reply and the angry customer** (`support#t-u-first`, `support#t-u-angry`, `incident#t-adv-write`). These are the role plays and written cases.
5. **Why support, and your resume line by line** (`support#t-y-why`, `support#t-y-resume`). Each came up in 10 of 15 accounts.

For a TAM job, add `incident#t-adv-who`, the guide section "Customer success and onboarding", and `se#t-tam`.

## Shared file changes for the coordinator

1. **`site/data/subjects.js`.** The 4 new term cards (topic `customers`) now land in subject `roleplay` through `rest`. Proposed moves:
   - subject `stories`: add `term: 'star-method'`
   - subject `rounds-support`: add `term: 'interview-loop'`
   - subject `tests`: add `term: 'work-style-assessment work-sample-simulation'`
2. **`site/data/subjects.js`, optional.** Show TAM material on the subject `onboarding`. `incident#adv-who` is already read by subject `risk`, so instead add a `links` entry to `interview.html?guide=incident#t-adv-who` with the text "The AWS TAM and the Unified Operations team".
3. **`site/data/diagrams.js`, `D['lp-star'].caption`.** This diagram is shown in `sup-lp`.
   - Replace "Amazon calls STAR one way to structure an answer, not a rule." with "Amazon's interview guide calls STAR the cornerstone of its behavioral interviews, with answers of 2 to 3 minutes."
   - Keep the rest.
   - Source: the [Amazon guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide). The old quote is on a page drawn by a script and can't be checked.
4. **`site/data/t/analytics.js`, card `opensearch-cluster-health`, field `ex`.** Replace "A single-node domain is always yellow, because there is no second node to hold the replicas." with "A single-node domain stays yellow while its indexes ask for replicas, because a replica can't sit on the same node as its primary." The next sentence of the card, on replicas set to 0, already contradicts "always".
5. **`site/data/t/seloop.js`, card `bar-raiser`, field `short`.** Optional: "a trained interviewer from another team" could read "an interviewer from outside the hiring team", matching Amazon's guide. "Trained" isn't on the readable Amazon pages, but it may be on atoz.
6. **`site/data/interview/se-topics-2.js`, topic `tam` (role `solutions`).** Add a `deep` point on the AWS TAM loop: a phone interview, then technical breadth, technical depth with three behavioral questions, the hiring manager with five Leadership Principle questions, and a Bar Raiser, over two days ([bigtechcareers, 2025](https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience), published by a coaching seller). Also: Enterprise Support comes with a designated TAM and strategic business reviews ([AWS plans](https://aws.amazon.com/premiumsupport/plans/)).
7. **`research/04-preparation-method.md`, line 66.** The quote "All candidates are evaluated through the lens..." comes from an atoz page that a page reader can no longer see. No change is needed. If the note is touched, add Amazon's readable wording, that the process "evaluates candidates through the lens of these principles".
8. **`private/support-engineer-guide/`** does not exist on this computer, because `private/` is missing from the repository folder. When it is available, mirror these corrected facts:
   - STAR as the cornerstone, answers of 2 to 3 minutes
   - the loop of 4 to 6 interviews of 45 to 60 minutes, with a Bar Raiser from outside the team
   - the online tests' lengths
   - the plan dates (December 2, 2025 and January 1, 2027)
   - five kinds of EC2 status check
   - ALB 503 means no registered targets
9. **`check-data.js`.**
   - Baseline before my edits: 6 problems, unused sources in the devops guide.
   - After my edits: 2 problems in devops (`devops#azure` and `devops#windows` belong to no subject).
   - Last run: 7 problems, unused sources in the `se` guide.
   - All of them are in other sessions' files. None is in this slice, and none comes from my proposals.
   - `node tests/serve-test.js` passed 42 of 42. The pages were drawn from `serve.js` on port 8391 with a scratch answers file. Nothing was written to it or to `private/`.

No private findings needed a file of their own. The fixes in the private files are technical facts only, and no story or personal detail from them is repeated here.
