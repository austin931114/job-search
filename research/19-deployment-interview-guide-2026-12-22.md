# 19. Deployment interview guide, 2026-12-22

This note records how the Deployment guide for Amazon's Support Engineer II technical interviews (AWS Support Engineering, Unified Operations, Herndon, Virginia) was built and checked: what Amazon confirms about the interviews, what the fact checks changed, and what stays uncertain. The interview area is Deployment, or Web and Mobile Development.

## Summary

- **Built:** 19 study guide sections, 59 quiz questions in 7 new topics, 92 term cards and 13 new steps at the top of the support role's priority list. The steps take about 7 hours 45 minutes.
- **Inside the sections:** a one-page quick review, three core questions answered, 36 customer scenarios, 27 pattern questions, 50 practice questions and 88 spoken model answers.
- **Tags:** every guide item, question and term card is tagged More important or Less important. None is tagged Can skip.
- **Sources:** 272 distinct pages are cited, 205 of them on docs.aws.amazon.com. All were fetched on 2026-12-22. 271 loaded, and 1 MySQL manual page refuses automated readers.
- **Checked:** a research run voted on the interview facts and the basics of Terraform. Then seven fact-check agents, one per area, opened every cited page and tried to refute each claim. They found about 150 problems. Each disputed or new fact was read again on the live page before it was fixed.
- `node check-data.js`: no problems in the Deployment data. At the time of writing, the Linux interview guide, which another session was still editing, had one note: an unused source. `node tests/serve-test.js`: 41 passed, 0 failed. The pages were drawn in headless Chrome at iPad width (820 pixels).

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

The research run checked these claims with three votes each (`research_notes/deployment-guide-2026-12-22/workflow-report.md`).

| What the owner expected | What Amazon's pages say | Status |
|---|---|---|
| A technical phone interview of about an hour | A phone screen may be with a recruiter, a peer, the hiring manager or a senior leader. It has Leadership Principle questions plus technical validation for technical roles. Amazon's interview guide says 30 to 45 minutes. The Security Engineer page, for another role, says 60 minutes | Not confirmed for Support Engineer. Ask the recruiter |
| A loop of about 4 interviews of 45 to 60 minutes | The Interview Loop page: "two to seven people", "around 45 minutes to an hour with each interviewer", remote on Zoom or Amazon Chime, possibly with a Bar Raiser | Length confirmed. Number not confirmed |
| Technical and Leadership Principle questions in every round | All candidates are judged through the Leadership Principles. For technical roles, about half of the whole process is technical, and the balance varies by role | Principles confirmed. The mix in each round is not |
| A prep page for Support Engineer | None found. Amazon has prep pages for Security Engineer, SDE and other roles | None |

- **Refuted, 1 vote to 2:** "four to six interviews of 45 to 60 minutes". The sentence is on Amazon's interview guide (aboutamazon.com, 2025-04-08). The verifiers rejected it as a general rule, because the Interview Loop page says two to seven people. The guide leads with two to seven.
- **Bar Raiser veto:** Amazon's hiring pages do not mention a veto. An AWS Executive Insights page says Bar Raisers "have full veto power". The guide does not discuss a veto.
- **Chime:** Amazon's hiring pages still name Amazon Chime. A verifier reported that the Chime service ended on 2026-02-20, but this was not rechecked. The guide says to use the link the recruiter sends.
- **STAR:** Amazon calls it one way to answer, not the only one. Say "I", and remember that not every story has to be a success.

Sources: [Interview Loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop), [A to Z interview prep FAQ](https://atoz.amazon/en-us/faq/interview-prep), [How We Hire](https://atoz.amazon/en-us/jobs/hiring-process), [Amazon interview guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide), [Security Engineer prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/security-engineer).

## 4. How the facts were checked

1. **Research run.** A deep-research run used 5 search angles. It fetched 29 sources, pulled out 144 claims, and had three agents vote on the top 25: 24 confirmed, 1 refuted. Its voted facts cover only Amazon's hiring pages and the basics of `terraform apply` and locking. Its full report is in `research_notes/deployment-guide-2026-12-22/workflow-report.md`.
2. **Drafts.** The sections were written from official pages. These include AWS documentation, AWS Knowledge Center articles, HashiCorp, Kubernetes and Helm documentation, and Amazon's hiring pages.
3. **Fact checks.** Seven agents each took one area. They opened every cited page and tried to refute each claim. They reported about 150 problems: outdated facts, wrong facts, claims the cited page did not support, and wrong or moved links. Their reports are in `research_notes/deployment-guide-2026-12-22/checks/`.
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
| Terraform locking on S3 | `use_lockfile = true` writes a lock file next to the state. Locking through DynamoDB is deprecated | [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) |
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
- `research_notes/deployment-guide-2026-12-22/`: the research run's report and the seven fact-check reports.
- `private/deployment-guide/README.md` (git-ignored, on the owner's computer only): the parts not cleared for the public repository.
