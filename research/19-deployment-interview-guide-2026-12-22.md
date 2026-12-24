# 19. Deployment interview guide, 2026-12-22

This note records how the Deployment guide for Amazon's Support Engineer II technical interviews (AWS Support Engineering, Unified Operations, Herndon, Virginia) was built and checked: what Amazon confirms about the interviews, what the fact checks changed, and what stays uncertain. The interview area is Deployment, or Web and Mobile Development.

## Summary

- **Built:** 19 study guide sections, 59 quiz questions in 7 new topics, 92 term cards and 13 new steps at the top of the support role's priority list. The steps take about 7 hours 45 minutes.
- **Inside the sections:** a one-page quick review, three core questions answered, 36 customer scenarios, 27 pattern questions, 50 practice questions and 88 spoken model answers.
- **Tags:** every guide item, question and term card is tagged More important or Less important. None is tagged Can skip.
- **Sources:** 272 distinct pages are cited, 205 of them on docs.aws.amazon.com. All were fetched on 2026-12-22. 271 loaded, and 1 MySQL manual page refuses automated readers.
- **Checked:** a research run voted on the interview facts and the basics of Terraform. Then seven fact-check agents, one per area, opened every cited page and tried to refute each claim. They found about 150 problems. Each disputed or new fact was read again on the live page before it was fixed.
- `node check-data.js`: no problems in the Deployment data. At the time of writing, the Linux interview guide, which another session was still editing, had one note: an unused source. `node tests/serve-test.js`: 41 passed, 0 failed. The pages were drawn in headless Chrome at iPad width (820 pixels).
- **Second pass, the same evening (section 9):** the two postings read directly, 16 candidate accounts counted by theme, three more fact checks, and the 2026 AWS announcements. The guide now has 23 sections, 79 quiz questions and 115 term cards, and cites 394 distinct pages.

## 1. What the owner asked for

- A complete Deployment guide that is easy to study in little time, built on the existing site.
- It opens with a one-page quick review: 15 ideas, and a table "If you see X, check Y first".
- Three core questions are answered in full, one for each pattern: partial failure, intermittent failure, and works here but fails there. The first compares Terraform's partial failure with CloudFormation's rollback. Then there are more questions in the same patterns.
- It covers Terraform in full, the AWS deployment services, comparisons people confuse, 25 or more scenarios with the order of checks, Leadership Principle stories and 40 or more practice questions.
- The format rules:
  - Plain English with no em dashes.
  - Every term explained at first use, and every item tagged.
  - Spoken model answers that use only the owner's real experience, or say honestly that they are a bridge.
  - Official sources cited for each fact, and no table wider than 4 columns.
- Leaked interview questions were not looked for or used. The questions are written from official documentation.

## 2. What was built

| Where | What |
|---|---|
| Study guide (`guide.html?role=support`) | 19 sections, first in the support role's order: quick review, three core questions, Leadership Principle stories, basics, comparisons, Terraform, CloudFormation and CDK, CodePipeline and CodeBuild, CodeDeploy, Elastic Beanstalk, ECS and ECR, EKS, Lambda and API Gateway, IAM and CloudTrail, Systems Manager and Secrets Manager, Auto Scaling, scenarios, pattern practice, practice questions |
| Quiz | 59 questions in 7 topics: `deploy`, `iac`, `cicd`, `containers`, `serverless`, `deployops`, `deploytrouble`. 49 More important, 10 Less important |
| Terms | 92 cards: 72 More important, 20 Less important |
| Start page | 13 steps before the assessment steps. The last step redoes missed Deployment questions |
| Site code | A role topic can now place several guide sections in order (`guides` in `site/roles/<role>.js`; `guide.html` reads it and `check-data.js` checks it). `style.css` styles a closed model answer (`details.model`) |

Data files: `site/data/guide/support-deploy.js`, and `site/data/q/<topic>.js` and `site/data/t/<topic>.js` for the 7 topics. Every item's `from` is `support-deploy:<id>`. The built files are now the source: edit them directly.

## 3. What Amazon's own pages say about the interviews

The research run checked these claims with three votes each ([`research_notes/deployment-guide-2026-12-22/workflow-report.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/workflow-report.md)).

| What the owner expected | What Amazon's pages say | Status |
|---|---|---|
| A technical phone interview of about an hour | A phone screen may be with a recruiter, a peer, the hiring manager or a senior leader. It has Leadership Principle questions plus technical validation for technical roles. Amazon's interview guide says 30 to 45 minutes. The Security Engineer page, for another role, says 60 minutes | Not confirmed for Support Engineer. Ask the recruiter |
| A loop of about 4 interviews of 45 to 60 minutes | The Interview Loop page: "two to seven people", "around 45 minutes to an hour with each interviewer", remote on Zoom or Amazon Chime, possibly with a Bar Raiser | Length confirmed. Number not confirmed |
| Technical and Leadership Principle questions in every round | All candidates are judged through the Leadership Principles. For technical roles, about half of the whole process is technical, and the balance varies by role | Principles confirmed. The mix in each round is not |
| A prep page for Support Engineer | None found. Amazon has prep pages for Security Engineer, SDE and other roles | None |

- **Refuted, 1 vote to 2:** "four to six interviews of 45 to 60 minutes". The sentence is on Amazon's interview guide (aboutamazon.com, 2025-04-08). The verifiers rejected it as a general rule, because the Interview Loop page says two to seven people. The guide leads with two to seven.
- **Bar Raiser veto:** Amazon's hiring pages do not mention a veto. An AWS Executive Insights page says Bar Raisers "have full veto power". The guide does not discuss a veto.
- **Chime:** Amazon's hiring pages still name Amazon Chime. Rechecked on 2026-12-23: AWS's Chime administration guide says support ended on February 20, 2026, after which nobody can host Chime meetings ([Amazon Chime transition guide](https://docs.aws.amazon.com/chime/latest/ag/amazon-chime-transition-features.html)). The Chime SDK is not affected. The guide says so and tells the owner to use the link the recruiter sends.
- **STAR:** Amazon calls it one way to answer, not the only one. Say "I", and remember that not every story has to be a success.

Sources: [Interview Loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop), [A to Z interview prep FAQ](https://atoz.amazon/en-us/faq/interview-prep), [How We Hire](https://atoz.amazon/en-us/jobs/hiring-process), [Amazon interview guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide), [Security Engineer prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/security-engineer).

## 4. How the facts were checked

1. **Research run.** A deep-research run used 5 search angles. It fetched 29 sources, pulled out 144 claims, and had three agents vote on the top 25: 24 confirmed, 1 refuted. Its voted facts cover only Amazon's hiring pages and the basics of `terraform apply` and locking. Its full report is in [`research_notes/deployment-guide-2026-12-22/workflow-report.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/workflow-report.md).
2. **Drafts.** The sections were written from official pages. These include AWS documentation, AWS Knowledge Center articles, HashiCorp, Kubernetes and Helm documentation, and Amazon's hiring pages.
3. **Fact checks.** Seven agents each took one area. They opened every cited page and tried to refute each claim. They reported about 150 problems: outdated facts, wrong facts, claims the cited page did not support, and wrong or moved links. Their reports are in [`research_notes/deployment-guide-2026-12-22/checks/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/checks).
4. **Second reading.** Before applying a fix, the disputed or new fact was read again on the live page with `curl`. The fixes went in as 223 exact text replacements, plus 8 found later while scanning the drafts for the same mistakes.
5. **Links.** All 272 cited pages were fetched. Five that now redirect to a different page were pointed at the new page. One MySQL manual page returns 403 to scripts but opens in a browser.
6. **The site.** `check-data.js`, the server tests, and a look at the start page, the study guide, the quiz and the terms at iPad width.

## 5. The corrections that matter most in an interview

Old facts are the main risk. Several of these changed in 2024 to 2026, so older blog posts and courses give the old answer.

| Topic | The guide now says | Source |
|---|---|---|
| Lambda timeout | 3 seconds by default, 30 minutes at most since 2026-11-19. Older pages say 15 minutes | [What's new](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/), [timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html) |
| Lambda timeout in the logs | In plain-text system logs, the new format ends the `REPORT` line with `Status: timeout`, with no "Task timed out" line. It is reaching every Region except China and GovCloud | [Runtime environment: log examples](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) |
| Lambda behind API Gateway | A throttled function shows as a 500, not a 429. A 502 means the function failed or returned the wrong format | [API Gateway errors](https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html) |
| ECS image tags | ECS saves the image digest when a deployment starts, so a re-pushed tag cannot mix images within one deployment | [ECS rolling deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html) |
| Exit code 137 | The container was killed (SIGKILL). Usually memory, but also an app that ignored the stop signal for the 30-second stop timeout | [Exit codes](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/docker-diags.html), [StopTask](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_StopTask.html) |
| Who pulls the image | On ECS with Fargate, the task execution role. On ECS with EC2, the instance's role. The execution role still fetches secrets. On EKS, the node role, and on EKS with Fargate, the Pod execution role | [ECS pulls](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html), [execution role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html), [Pod execution role](https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html) |
| CloudFormation stuck in UPDATE_ROLLBACK_FAILED | Fix the cause and continue the rollback. If a resource cannot be fixed, skip it, or use `--force-rollback`. A skipped resource is set to UPDATE_COMPLETE without changes, so make it match the template before the next update | [Continue rollback](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html) |
| CloudFormation express mode | A newer mode for development. It does not wait for resources to stabilize, and rollback is off by default | [Express mode](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html) |
| Terraform locking on S3 | `use_lockfile = true` writes a lock file next to the state. It came in Terraform 1.10 (2024-11-27) and became generally available in 1.11 (2025-02-27), which deprecated locking through DynamoDB. An older Terraform still needs the table | [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3), [1.10 changelog](https://github.com/hashicorp/terraform/blob/v1.10/CHANGELOG.md), [1.11 changelog](https://github.com/hashicorp/terraform/blob/v1.11/CHANGELOG.md) |
| Terraform `removed` block | Without `lifecycle { destroy = false }` it destroys the real object | [removed block](https://developer.hashicorp.com/terraform/language/block/removed) |
| iam:PassRole | CloudTrail logs no PassRole event. Look at the call that passed the role, such as CreateFunction | [PassRole](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html) |
| CodeDeploy agent | Current docs check it with `systemctl status codedeploy-agent` | [Verify the agent](https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent-operations-verify.html) |
| Docker builds in CodeBuild | Need privileged mode, and a custom image must start the Docker daemon in the install phase | [CodeBuild troubleshooting](https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html) |
| Auto Scaling grace period | Starts when the instance is InService. 300 seconds by default in the console, 0 from the CLI and SDKs | [Grace period](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html) |
| Instance refresh | Cancelling never rolls back. Replaced instances keep the new settings | [Instance refresh rollback](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) |
| Helm | Helm 4 renamed `--atomic` to `--rollback-on-failure` | [helm upgrade](https://helm.sh/docs/helm/helm_upgrade/) |
| Elastic Beanstalk | Besides Beanstalk Standard, a newer Beanstalk Cluster runs the app as containers on an EKS cluster | [Getting started](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/GettingStarted.html) |
| Build once | The old CI/CD whitepaper pages now redirect to a general page. The guide cites the DevOps Guidance anti-pattern "Building more than once" and the Container Build Lens instead | [Anti-patterns](https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/anti-patterns-for-continuous-delivery.html), [Container Build Lens](https://docs.aws.amazon.com/wellarchitected/latest/container-build-lens/prepare.html) |

## 6. The owner's experience in the answers

- The model answers use only the experience the owner listed on 2026-12-22:
  - Proptimal's GitHub and Render releases, Neon migrations and the type-error incident.
  - Terraform, Helm, Kubernetes and the container registry change at Volvo Cars.
  - The GPU instance on EC2, the per-group S3 storage and SageMaker.
- Each answer names the experience it ties to, or says it is a bridge ("I haven't used X in production, but...").
- Details the owner has not cleared for this public repository stay in `private/deployment-guide/`, which git ignores: the exact wording of questions from the owner's own interviews, and the full registry story with its numbers. The public answers point there.
- The Leadership Principle section has 16 fill-ins in [brackets] for details the owner did not give, such as a number or a reaction. Fill them only with what happened. If a detail is not known, leave it out.

## 7. Limits

- The research run's three-vote check covers only the interview facts and the basics of Terraform. The rest of the guide rests on one fact-check agent per area, plus a second reading of each disputed fact.
- AWS changes fast: the Lambda timeout and log format changed in November 2026. Recheck a number on its page before quoting it as current.
- Not confirmed: the length and format of the Support Engineer II phone screen, the number of loop interviews, and the mix of question types in each round. The recruiter is the only source for these.
- The support role's older topics, written for the online assessment, keep their tags. They now come after the Deployment steps.

## 8. Files changed

- `site/data/guide/support-deploy.js`, `site/data/q/` and `site/data/t/` (7 topics each): new.
- `site/data/files.js`, `site/data/topics.js`, `site/roles/support.js`: the new files, topics and steps.
- `site/guide.html`, `check-data.js`, `site/style.css`: the `guides` list and closed model answers.
- [`research_notes/deployment-guide-2026-12-22/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22): the research run's report and the seven fact-check reports.
- `private/deployment-guide/README.md` (git-ignored, on the owner's computer only): the parts not cleared for the public repository.

## 9. Second pass: what the interviews cover (2026-12-22, evening)

The owner asked for a second pass with real reviews and experiences, similar jobs, the preparation already done here, and material that fits the site's structure. Candidate accounts were used only to find themes and depth. No question lists were copied, pages that list interview questions were not used, nothing about the online assessment was used, and every practice question is new.

### How it was researched

- **A research run** with 105 agents: 5 search angles, 23 sources fetched, 105 claims pulled out. The 25 most important claims went to three agents each, who tried to refute them: 20 held and 5 fell. Report: [second-pass/workflow-report.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/second-pass/workflow-report.md).
- **The two postings, read directly** on atoz.amazon: [second-pass/postings.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/second-pass/postings.md). One claim the run refuted turned out to be right: posting 10604686 does list scripting (UNIX Shell, Python and others) and security among its preferred qualifications.
- **Three fact checks**, one agent each, against official pages: EKS, CloudFormation and load balancers; Git, Docker, the Builders' Library and service status; configuration management and Jenkins. They are in [second-pass/checks/](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/deployment-guide-2026-12-22/second-pass/checks). Each new or changed fact was read again on the live page before it went into the guide.
- **A search for candidate accounts** by one more agent, on sites that let automated readers in. 16 AWS accounts were kept. For this note I read five of them again myself: hmd21, blrk22, gfg22, faq22 and blog21. Blind now answers automated readers with a challenge page, so the other Blind threads rest on earlier notes (25, and the Linux report list) and on the agent's reading. Glassdoor refuses automated readers, so its accounts are search results only, and they are marked that way.
- **AWS announcements from 2026.** The dev session collected AWS's What's New list from March 11 to December 22, 2026: 2,397 posts, 165 of them about a deployment service. I read the 20 posts behind the new 2026 table, and each one is linked.
- **The notes already here:** [25](25-support-interviews-networking-2026-12-22.md) (how AWS support interviews run, networking), [27](27-web-mobile-interview-coverage-2026-12-22.md) (web and mobile), [29](29-support-interview-experiences-2026-12-22.md) (support interviews at other companies, 15 accounts), [26](26-linux-interview-coverage-2026-12-22.md) (Linux, with its report list in [`research_notes/linux-interview-coverage-2026-12-22/reports.csv`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/linux-interview-coverage-2026-12-22/reports.csv)) and [23](23-containers-and-pipelines-2026-12-22.md) (DevOps interviews elsewhere).

### What the postings ask for

The Support Engineer II posting (job 10624392, the same text as 10619106 and the other US postings) names no deployment tool. Its basic qualifications ask for:
- troubleshooting in three or more of nine areas, DevOps being one;
- a customer-facing lead or advisor role;
- talks with senior people about incidents, trade-offs and risk;
- leading technical work across teams;
- building with AI and AI agents.

Its duties add leading critical incidents across services, Well-Architected health reviews, and game days and disaster recovery exercises.

The Deployment/DevOps posting of the same team (job 10604686, Mexico City) is the closest description of the area. Its basic qualifications:
- Linux or Windows and network troubleshooting, with named tools;
- two of deployment, container orchestration and configuration management;
- tools such as Chef, Puppet, Docker, Jenkins and Ansible;
- a customer-facing role;
- AI tools.

Its preferred qualifications: the whole deployment lifecycle, hypervisors, Kubernetes and Docker, scripting, security, and 24x7 incident management with post-incident reviews.

### What candidates report

Each account counts once per row. The guide's table at `guide.html#sup-dep-map` is built from the same list, so the numbers match.

| What they say | Accounts, of 16 | Which |
|---|---|---|
| Networking basics: TCP/IP, the OSI model, DNS, load balancers | 12 (2021 to 2025, 1 undated) | blind21, gd21, hmd21, faq22, blrk22, blind22, gfg22, tips23, gj24, gd24, gd25, gdD |
| Linux commands and tools, asked as recall or inside a case | 9 (2021 to 2025, 1 undated) | blind21, hmd21, faq22, blind22, gfg22, tips23, tw25, gd25, gdD |
| Leadership Principle questions in every interview, and often whole interviews of them | 9 (2021 to 2025, 1 undated) | hmd21, faq22, blrk22, blind22, gfg22, bl24, tw25, gd25, gdB |
| How the operating system works: boot, memory and swap, processes, permissions, disks | 6 (2021 to 2025) | hmd21, faq22, gfg22, tips23, gd24, gd25 |
| Technical questions are mostly troubleshooting, talked through out loud | 6 (2021 to 2025) | blog21, faq22, gfg22, tips23, bl24, tw25 |
| Topics follow your area and background, but not always your resume: one DevOps candidate got no questions on the container skills on theirs | 6 (2021 to 2025, 1 undated) | blind21, faq22, blind22, bl24, tw25, gdB |
| Follow-up questions go deeper until you reach your limit | 4 (2021 to 2025) | blind21, faq22, gj24, tw25 |
| Git, infrastructure as code, and CI/CD | 3 (2023 to 2025, 1 undated) | tips23, tw25, gdD |
| No puzzles and little coding: at most the basics of a language, or one easy problem | 3 (2022 to 2025) | faq22, gfg22, tw25 |
| Docker and containers, and a little Kubernetes | 2 (2023 to 2025) | tips23, gd25 |
| Deployment strategies and rollback: blue/green, canary, rolling | 2 (2021 to 2023) | gd21, tips23 |

The accounts:

| Id | Account | Kind |
|---|---|---|
| blind21 | [Blind, a Deployment thread, 2021](https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr) | candidate |
| gd21 | [Glassdoor, 2021](https://www.glassdoor.com/Interview/Amazon-Interview-RVW51338134.htm) | search result only |
| blog21 | a blog post on three areas, interviews in 2021 (no link) | candidate |
| hmd21 | [a candidate's notes, Dublin, 2021](https://hackmd.io/@IoRnhqcdQVaC4ubGj_5ojA/Sk_2ue3wt) | candidate |
| faq22 | a former AWS support engineer's FAQ, 2022 (no link) | former AWS engineer |
| blrk22 | [Blind, 2022](https://www.teamblind.com/post/amazon-cloud-support-engineer-rkjknvdl) | candidate |
| blind22 | [Blind, Dublin, 2022](https://www.teamblind.com/post/aws-technical-interview-vi7sozbp) | candidate |
| gfg22 | [GeeksforGeeks, Bangalore, 2022](https://www.geeksforgeeks.org/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/) | candidate |
| tips23 | the same engineer on AWS's container and deployment team, tips, 2023 (no link) | former AWS engineer |
| gj24 | [goodjob.life, Taiwan, 2024](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac) | candidate |
| bl24 | [Blind, 2024](https://www.teamblind.com/post/aws-cloud-support-interview-loop-35p81ly7) | search result only |
| gd24 | [Glassdoor, Dublin, 2024](https://www.glassdoor.com/Interview/Amazon-Web-Services-Interview-E7470741-RVW97154200.htm) | search result only |
| tw25 | [interview.tw, Taiwan, 2025](https://interview.tw/c/QOLX) | candidate |
| gd25 | [Glassdoor, 2025](https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Interview-E7470741-RVW103896863.htm) | search result only |
| gdB | [Glassdoor, undated](https://www.glassdoor.com.au/Interview/Amazon-Web-Services-Interview-E7470741-RVW92811347.htm) | search result only |
| gdD | [Glassdoor, undated](https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW94343179.htm) | search result only |

*blog21, faq22 and tips23 have no link: each address holds a private person's name or handle, so it was removed on 2026-12-23.*

What stands out:
- **Three accounts name the Deployment area.**
  - tips23 comes from a former engineer on the AWS team that supports ECS, EKS, Fargate, ECR, CloudFormation and other deployment services. That team values Linux container and virtualization features, container networking, performance analysis (I/O, process state, CPU, memory), and Kubernetes and Docker. This is the account closest to the owner's area, and the guide describes it.
  - In blind21, the comments name load balancing, DNS, CDN, autoscaling, a Linux deep dive, and logging and performance. The poster had heard that AWS questions are rare unless AWS is on the resume.
  - In blog21, the writer failed the last technical round of the Deployment area, and most questions were troubleshooting.
- **No readable account from 2021 on names the questions of a Deployment loop.** The deployment-specific evidence is two Glassdoor search results (gd21: rollback in blue/green and canary compared with rolling; gdD: networking, DevOps, CI/CD and Linux) and a former AWS engineer's tips (tips23).
- **No account describes a live terminal or a shared screen.** One entry-level account (gfg22) had one basic coding problem.
- **How to phrase checks.** The [AWS Support FAQ](https://aws.amazon.com/premiumsupport/faqs/) says support does not include "system administration tasks, or remote access to customer systems and accounts", and that its screen sharing is view-only. So an answer in a customer case says what the engineer would ask the customer to run, and why. The Linux session found this, and I read the page again.
- **Similar jobs:** GitLab's own hiring handbook describes 90 minutes on a broken system over SSH, with web search allowed. Note 29 found that the interviewer played the customer in 4 of 15 accounts at other companies.

### What changed on the site

| Gap | Where it is now |
|---|---|
| What the interviews cover, and where each part is on the site | `guide.html#sup-dep-map`, step 1 of the plan |
| The posting's incident duties, from the release side: restore first, roll back or roll forward, alarms that roll back, the review timeline, testing the rollback | `guide.html#sup-dep-incident`, step 3. It links to the shared incident guide (`interview.html?guide=incident`) for the general method |
| Configuration management (Ansible, Chef, Puppet, State Manager, OpsWorks retired) and Jenkins | `guide.html#sup-dep-tools`, step 4 |
| Git revert and reset, the container stop signal, multi-stage builds | `guide.html#sup-dep-tools` |
| Load balancers: health checks, failing open, the deregistration delay, 502, 503 and 504 | `guide.html#sup-dep-elb`, step 9 |
| EKS upgrades and node group updates; CloudFormation signals, rolling updates and StackSets | `guide.html#sup-dep-eks`, `guide.html#sup-dep-cfn` |
| How Amazon deploys its own services; services that are retired or closed to new customers | `guide.html#sup-dep-basics`, `guide.html#sup-dep-compare` |
| 2026 features that change what you check (15 rows) | `guide.html#sup-dep-compare`, Less important |
| How to phrase checks in a customer case: ask the customer to run it, because support does not log in | `guide.html#sup-dep-map` and the "How to use this" box of `guide.html#sup-dep-scenarios` |

After the second pass, the Deployment guide has 23 sections, 46 customer scenarios (48 after the check of 2026-12-23), 32 pattern questions and 69 practice questions, with 79 quiz questions (62 More important) and 115 term cards (84 More important) in its 7 topics. It cites 394 distinct pages, 252 of them on docs.aws.amazon.com. Before each push: `node check-data.js` on a clean copy found no problems, `node tests/serve-test.js` passed 41 of 41, every link into an interview guide resolved to its anchor (49 in the section file), and the page was drawn in headless Chrome at iPad width.

### Facts that changed since the first pass

- **Well-Architected was reorganized on 2026-11-16.** Deployment risk is now OPS04, post-incident analysis OPS07-BP01, runbooks REL08-BP01 and immutable infrastructure REL08-BP04. The older pillar pages still load but say they are for historical reference only, so the guide's links now go to the framework pages.
- **The Builders' Library moved to builder.aws.com,** and the old addresses redirect. **Ansible's documentation moved** to `docs.ansible.com/projects/ansible/`.
- **OpsWorks reached its end of life in May 2024:** May 26 for Stacks in an AWS blog post, May 1 on AWS's list of services in full shutdown. Its user guide is gone.
- **Service status on 2026-12-22** (as of December 2026; these change often, so check AWS's [maintenance](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) and [sunset](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html) lists before quoting them):
  - App Runner closed to new customers on 2026-04-30.
  - Proton shut down on 2026-10-07. Its console and Proton resources are gone, and the infrastructure it deployed keeps running (checked on 2026-12-23 on AWS's [full shutdown](https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html) list and the [AWS Proton](https://aws.amazon.com/proton/) page).
  - CodeCatalyst closed to new customers on 2025-11-07.
  - ECS has had built-in blue/green since July 2025, and linear and canary since October 2025.
  - EKS has had version rollback since July 2026 ([What's New, 2026-07-01](https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-eks-version-rollback/); source added 2026-12-23, because the EKS rollback page itself gives no start date).
- **2026 features that change the checks:**
  - ECS Action Logs, which show why a task failed to start.
  - ECS pause hooks and Early Success Criteria, which change what "stuck" and "successful" mean.
  - ECR replication of deletions: an image can vanish in another Region.
  - EKS lifecycle events in EventBridge, and EKS CA rotation.
  - CloudFormation's default quota of 300,000 stacks, up from 2,000 on 2026-11-20 (as of December 2026; [What's New](https://aws.amazon.com/about-aws/whats-new/2026/11/cloudformation-stacks-per-account-quota/)).

### What stays unknown

- No public account describes a US Support Engineer II loop in the Deployment area. So the number of technical interviews and their exact topics stay unconfirmed. Ask the recruiter which areas the interviews cover.
- No official data says which deployment failures are most common in AWS Support cases. The order of the scenarios rests on judgment.
- Is incident leadership tested in a technical interview, or only through Leadership Principle questions? Unknown.
- The year of gd25 (2025) comes from two notes that agree (note 27 and the agent's report), but the review itself could not be opened.

## 10. Third pass: facts and study aids (2026-12-23)

A fact check of the first half of the guide (quick review, interview map, three core questions, Leadership Principles, the incident section, basics, Git and Docker, comparisons, Terraform, CloudFormation and CDK, pipelines, CodeDeploy, Elastic Beanstalk) and of the quiz and term files `deploy`, `iac`, `iac-plan` and `cicd`. About 180 claims were checked against AWS, HashiCorp, Docker and Git pages. None was wrong outright. One was out of date: Amazon Chime, covered in section 3. One list was incomplete and misspelled: Beanstalk's enhanced health statuses ("Ok" for OK, and four statuses missing), fixed in the guide and its term card. The rest of the changes add what the pages say and the guide left out. The notes, with every source, are in `research_notes/Support infra prep verification/deployment-iac-cicd.md`.

| Topic | Added to the guide | Source |
|---|---|---|
| DELETE_FAILED | Delete again with resources to retain, or force delete (`--deletion-mode FORCE_DELETE_STACK`). Kept resources show DELETE_SKIPPED and stay in the account | [DeleteStack](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html), [delete a stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html) |
| DeletionPolicy | With none set, the default is Delete, except RDS clusters and RDS instances outside a cluster, which default to Snapshot. An S3 bucket must be empty to be deleted | [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html) |
| Continue update rollback | Resources to skip and force rollback can't be used in one call. Drift detection reports a skipped resource as NOT_CHECKED | [ContinueUpdateRollback](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html) |
| Drift detection | Checks only properties the template sets, and does not look inside nested stacks | [Drift](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html) |
| Rolling updates | The AutoScalingInstanceRefresh update policy, which can't be combined with AutoScalingRollingUpdate | [UpdatePolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html) |
| CDK | `cdk drift` runs CloudFormation drift detection, unlike `cdk diff`. The CDK topic moved to Less important: no posting or candidate account names it, and its failures are CloudFormation failures | [cdk drift](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-drift.html) |
| CodePipeline | Pipeline types V1 and V2. Trigger filters, QUEUED and PARALLEL, pipeline variables, stage rollback and stage conditions are V2 only | [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html), [trigger filters](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-filter.html) |
| CodeBuild | Phase options (`on-failure` ABORT, CONTINUE and RETRY, `finally`). Variables: a start-build override beats the project, which beats the buildspec | [Buildspec reference](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html) |
| CodeDeploy | OneAtATime is the default. The success rule of each configuration. The ECS hook order. ECS blue/green needs a load balancer and two target groups. The three log files on an instance | [Configurations](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html), [AppSpec hooks](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html), [logs](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html), [deployment types](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html) |
| Elastic Beanstalk | All at once is the default policy. Traffic splitting needs an Application Load Balancer. Command timeout and healthy threshold. A new Less important topic on retired platform branches: no updates or support, a 90-day grace period, existing environments keep running | [Deployment policies](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html), [support policy](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html), [schedule](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html), [statuses](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html) |
| Services | Rechecked on 2026-12-23: CodeCommit open to new customers again since 2025-11-25 (its pricing page still says it is closed), CodeCatalyst closed to new customers since 2025-11-07 with no new spaces and no new features, Cloud9 closed to new customers (AWS's [maintenance list](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) gives 2024-07-25) | [CodeCommit history](https://docs.aws.amazon.com/codecommit/latest/userguide/history.html), [CodeCatalyst](https://docs.aws.amazon.com/codecatalyst/latest/userguide/migration.html), [Cloud9](https://docs.aws.amazon.com/cloud9/latest/user-guide/welcome.html) |

Study aids: in these 13 sections, 34 of the 62 More important topics now have a spoken 60-second answer right under them (17 before) and 32 a "Key terms" line (none before). Each technical More important topic without its own answer is covered by one next to it in the same section. The quick review, the interview map and the Leadership Principle stories get no Key terms lines, because they are summaries and stories, not technical topics. Four quiz questions (`cicd-10` to `cicd-12`, `iac-14`) and two term cards (`pipeline-type`, `platform-branch`) were added.
