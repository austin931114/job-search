# Deployment runtime prep (second half of the Deployment guide): verification of 2026-12-23

Scope: the second half of the Deployment guide for AWS Support Engineer II, which is ten sections of `site/data/guide/support-deploy.js`:

- "ECS and ECR: tasks, services and image pulls" (`sup-dep-ecs`)
- "EKS: pods, rollouts and IAM" (`sup-dep-eks`)
- "Lambda and API Gateway deployments" (`sup-dep-lambda`)
- "IAM, CloudTrail and CloudWatch in deployments" (`sup-dep-iam`)
- "Systems Manager and Secrets Manager" (`sup-dep-ssm`)
- "Auto Scaling groups, launch templates and AMIs" (`sup-dep-asg`)
- "Load balancers in deployments: health checks, 502, 503 and 504" (`sup-dep-elb`)
- "Customer scenarios: the order of checks" (`sup-dep-scenarios`)
- "The three patterns: practice questions" (`sup-dep-patterns`)
- "69 practice questions, easy to hard" (`sup-dep-practice`)

The quiz and term files `containers`, `serverless`, `deployops` and `deploytrouble` were checked too. Another agent checked the first half of the same file. Pages were read on December 22 and 23, 2026, and these notes are current as of that date, for US jobs.

Files changed:

- `site/data/guide/support-deploy.js`, in the ten sections above and nowhere else
- `site/data/t/containers.js`: term cards `task-execution-role` and `pod-identity`
- `site/data/t/deployops.js`: term card `launch-template`

Checked and not changed: `site/data/q/containers.js`, `q/serverless.js`, `q/deployops.js`, `q/deploytrouble.js`, `site/data/t/serverless.js` and `t/deploytrouble.js`. Their answers agree with the fixes below.

## Counts

| What | Count |
|---|---|
| Facts checked against a primary page | About 110. About 90 were in the existing text and about 20 in the new text. They cover Lambda and API Gateway, EKS and Kubernetes, ECS and ECR, IAM, STS and CloudTrail, Systems Manager and Secrets Manager, Auto Scaling, the Application and Network Load Balancers, CodePipeline, CodeDeploy, Elastic Beanstalk, Docker and the CloudWatch agent |
| Facts fixed | 6 facts in 7 places: 1 wrong count, 1 outdated claim (in the guide and in its term card) and 4 imprecise claims |
| Wrong technical claims found | None. The outdated claim leaves out two kinds of ECS capacity |
| Topics added | 4 study topics and 2 customer cases, all Less important |
| Smaller additions | 13 bullets or paragraphs in the study sections, 2 term cards that were missing a limit, and 24 sources (ECS 2, EKS 4, Lambda 2, IAM 1, Systems Manager 3, Auto Scaling 4, load balancers 4, cases 4) |
| Tags added | 6: the 4 new topics and the 2 new cases, all Less important |
| Tags changed | 17, all from More important to Less important: 6 cases, 2 pattern questions and 9 practice questions |
| Sections given 60-second answers and Key terms | 7 sections. All 32 More important topics in them now have a spoken 60-second answer and a Key terms line. None did before |
| "In one minute" summaries | 3 added, for the cases, the patterns and the practice questions. The 7 study sections already had one |
| Share tagged More important | Cases 26 of 48 (was 32 of 46). Pattern questions 20 of 32 (was 22). Practice questions 46 of 69 (was 55). Study topics 32 of 38 (was 32 of 34) |

## Fact fixes

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `support-deploy.js`, `sup-dep-iam`, topic "CloudTrail: who changed what" | "Events appear within minutes, not instantly." | "CloudTrail delivers an event about 5 minutes after the call on average, and that time is not guaranteed. So a change made a minute ago may not show yet." | [How CloudTrail works](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html) |
| `support-deploy.js`, `sup-dep-ecs`, topic "What ECS is", bullet "Two roles" | The execution role pulls the image and sends logs "on Fargate". "On EC2 instances", the instance's role does both by default | The execution role does this "on Fargate, ECS Managed Instances or external instances". "On EC2 instances that you run", the instance's role does both by default | [Task execution role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html) |
| `t/containers.js`, `task-execution-role` | "On EC2 instances, the instance's role pulls the image." | "On EC2 instances that you run, the instance's role pulls the image by default. On ECS Managed Instances, as on Fargate, the execution role does." | Same page |
| `support-deploy.js`, `sup-dep-scenarios`, case 30 "After the cluster upgrade, some of our manifests fail to apply." | "EKS never upgrades add-ons by itself." | "upgrading the cluster does not upgrade its add-ons. Update each one yourself, to a version made for the new Kubernetes version." The old "never" says more than the page, which covers cluster upgrades and new add-on versions | [Update an add-on](https://docs.aws.amazon.com/eks/latest/userguide/updating-an-add-on.html) |
| `support-deploy.js`, `sup-dep-ecs`, topic "Service deployments", circuit breaker | "If too many fail, it marks the deployment failed" | "(for rolling updates) ... If too many fail in a row (by default half the desired count, at least 3 and at most 200; both that number and the in-a-row rule can be changed) ... With no completed deployment to return to, the deployment just stalls." | [Deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html) |
| `support-deploy.js`, `sup-dep-lambda`, topic "Versions and aliases" | "an alias can split traffic between two versions" | "between two published versions, such as 90 and 10 percent. $LATEST cannot be one of them." | [Weighted aliases](https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html) |
| `support-deploy.js`, `sup-dep-patterns`, subtitle | "13 partial failure, 7 intermittent and 7 ..." | "15 partial failure, 8 intermittent and 9 ...". The section holds P1 to P15, I1 to I8 and W1 to W9 | Counted in the section |

The cases' subtitle changed from "46 problems" to "48 problems" because two cases were added. That is a new count, not a fix.

## 1. Which claims are wrong or outdated?

### Takeaway

No technical claim in the ten sections was wrong. One count was wrong. One claim went out of date when ECS Managed Instances arrived. Four claims said less than the AWS page, in ways an interviewer's follow-up could expose. The 2026 changes already in the text held up: the 30-minute Lambda timeout, EKS cluster rollback within 7 days, CloudTrail Lake closed to new customers, and the X-Ray SDKs getting only security fixes.

### Cited Findings

- **CloudTrail.** Events arrive "within an average of about 5 minutes" of the API call, and that time is not guaranteed ([How CloudTrail works](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html)). CloudTrail Lake takes no new customers since May 31, 2026 ([Lake availability change](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html)).
- **ECS task execution role.** It is needed for ECR pulls and the awslogs driver when a task runs on Fargate, on ECS Managed Instances or on an external instance ([Task execution role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html)).
- **ECS deployment circuit breaker** ([Deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html)):
  - It works only with the rolling update (`ECS`) deployment controller.
  - Its default threshold is `BOUNDED_PERCENT` 50: half the desired count, rounded up, kept between 3 and 200.
  - With `resetOnHealthyTask` true (the default), only failures in a row count.
  - Both the threshold and the counting rule can be changed.
  - With no deployment in the `COMPLETED` state, "the deployment is stalled".
- **ECS task networking.** Each awsvpc task gets its own network interface (ENI). A c5.large runs 2 such tasks by default and 10 with awsvpcTrunking turned on. Trunking applies only to Linux instances launched after the setting is turned on ([ENI trunking](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-eni.html)). When no ENI is left, the service event message names "Not enough available ENI attachment points" ([service event messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html)).
- **EKS add-ons, rollback and Pod Identity:**
  - EKS does not update an add-on after a cluster version update; the customer starts each update ([Update an add-on](https://docs.aws.amazon.com/eks/latest/userguide/updating-an-add-on.html)).
  - A cluster can be rolled back one minor version within 7 days. Roll back the managed node groups first. Add-ons are not rolled back ([Roll back a cluster](https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html), [What's New, July 2026](https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-eks-version-rollback/)).
  - Pod Identity does not work for pods on Fargate or on Windows nodes ([EKS Pod Identity](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html)).
- **EKS pod IP addresses.** Each pod needs its own VPC address. Prefix delegation needs VPC CNI 1.9.0 or later and `ENABLE_PREFIX_DELEGATION=true`. It hands out /28 prefixes of 16 addresses, and max pods must be raised. A subnet without free contiguous /28 blocks gives `InsufficientCidrBlocks` ([more IP addresses with prefixes](https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html), [prefix mode](https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html), [failed to create pod sandbox](https://repost.aws/knowledge-center/eks-failed-create-pod-sandbox)).
- **Kubernetes Deployments.** maxSurge and maxUnavailable default to 25 percent. progressDeadlineSeconds is 600. After the deadline, Kubernetes sets ProgressDeadlineExceeded and takes no other action ([Kubernetes Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)).
- **Lambda:**
  - The timeout is 3 seconds by default and, since November 2026, 30 minutes at most ([What's New, November 2026](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/)).
  - Memory runs from 128 to 10,240 MB and /tmp from 512 MB to 10,240 MB. A directly uploaded .zip can be 50 MB, everything unzipped 250 MB, and a container image 10 GB ([Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)).
  - A weighted alias needs two published versions, and $LATEST cannot be one of them ([Weighted aliases](https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html)).
  - SnapStart works for Java 11 and later, Python 3.12 and later and .NET 8 and later, on published versions only. It does not work with provisioned concurrency, EFS or more than 512 MB of /tmp, and unique values must be made in the handler ([SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html), [unique values](https://docs.aws.amazon.com/lambda/latest/dg/snapstart-uniqueness.html)).
  - The X-Ray SDKs get only security fixes since February 2026 ([X-Ray SDK timeline](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html)).
- **API Gateway.** A Lambda throttle reaches the client as 500. A function error or a wrongly shaped response reaches it as 502 ([Lambda errors through API Gateway](https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html)). The integration timeout is at most 29 seconds by default for REST APIs (Regional and private APIs can ask for more) and 30 seconds for HTTP APIs ([REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html), [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html)).
- **IAM and STS:**
  - To assume a role, the role's trust policy must trust the caller. Across accounts, the caller's own policy must also allow `sts:AssumeRole`.
  - A session from role chaining lasts at most 1 hour ([AssumeRole](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html)).
  - PassRole is checked when a role is handed to a service ([PassRole](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html)).
- **Systems Manager and Secrets Manager:**
  - Private instances need the ssm and ssmmessages endpoints, and ec2messages for agents older than 3.3.40.0. The endpoints' security group must allow port 443 ([VPC endpoints for Systems Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html)).
  - Default Host Management Configuration needs agent 3.2.582.0 or later and IMDSv2. It is turned on per Region, can take up to 30 minutes, and an instance profile that allows the agent takes precedence ([DHMC](https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html)).
  - Run Command sends to 50 targets at a time by default, and its error threshold is 0 ([rate controls](https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors)).
  - Parameter Store: standard parameters hold 4 KB for free, and advanced ones hold 8 KB at a charge and cannot go back to standard. The Get calls share 40 transactions per second by default ([tiers](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html), [throughput](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html)).
  - A Secrets Manager rotation runs four steps (createSecret, setSecret, testSecret, finishSecret) and can run as often as every 4 hours ([rotation by Lambda function](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_lambda.html), [rotation schedules](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html)).
- **Auto Scaling:**
  - The health check grace period is 300 seconds in the console and 0 from the CLI or SDK ([grace period](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html)).
  - Accounts created on or after October 1, 2024 cannot create launch configurations, which get no instance types released since 2023 ([launch configurations](https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-configurations.html)).
  - Lifecycle hooks wait 1 hour by default, with a heartbeat of 30 to 7,200 seconds. The default result is ABANDON, which terminates a launching instance ([lifecycle hooks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks-overview.html), [PutLifecycleHook](https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PutLifecycleHook.html)).
  - Warm pool instances are stopped without waiting for user data to finish, and warm pools do not support instance weights or Spot in mixed groups ([warm pools](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html)).
  - Instance refresh rollback works only while the refresh is in progress ([instance refresh rollback](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html)).
- **Application Load Balancer:**
  - A newly registered target must pass one health check to count as healthy ([health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)).
  - The causes of 502, 503, 504 and 460 are listed in [Troubleshoot your Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html).
  - The deregistration delay is 300 seconds by default. Slow start can be 30 to 900 seconds, is off by default, and does not work with least outstanding requests or weighted random ([target group attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html)).
  - The idle timeout is 60 seconds by default, between 1 and 4,000 ([load balancer attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html)).
  - X-Forwarded-For and X-Forwarded-Proto carry the client's address and protocol ([X-Forwarded headers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html)).
- **Network Load Balancer:**
  - Client IP preservation is on for instance targets and for UDP and QUIC IP targets, and off for TCP and TLS IP targets.
  - Hairpinning gets connection errors with client IP preservation.
  - The deregistration delay is 300 seconds ([NLB target group attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html)).
  - The TCP idle timeout is 350 seconds by default, between 60 and 6,000, and fixed at 350 for TLS ([NLB idle timeout](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/update-idle-timeout.html)).
  - With preserved client addresses and no security group on the NLB, the targets' security groups must allow the clients ([NLB target security groups](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-register-targets.html)).
- **Facts behind the new cases:**
  - Elastic Beanstalk's guide says to keep the old environment until the DNS change has spread, because DNS servers do not always follow the TTL ([Beanstalk blue/green and DNS](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html)).
  - The CodeDeploy agent keeps the five most recent revisions besides the current one under `/opt/codedeploy-agent/deployment-root`, set by `:max_revisions:` ([CodeDeploy agent configuration](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-agent-configuration.html)).
  - Disk and inode use come from the CloudWatch agent (`disk_used_percent`, `disk_inodes_free`), in addition to EC2's default metrics ([CloudWatch agent metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html)).

### Inferences

- The imprecise claims are the kind a follow-up question finds: "How long until CloudTrail shows it?", "What does the circuit breaker count?" and "Can a weighted alias use $LATEST?" The text now gives the number and the limit.
- Dated facts are the main risk in this material. Older blogs and practice sites still give the old values, such as 15 minutes for Lambda. The dated facts here are:
  - ECS Managed Instances
  - built-in ECS blue/green (July 2025) and linear and canary deployments (October 2025)
  - the X-Ray SDKs (February 2026)
  - CloudTrail Lake (May 2026)
  - EKS cluster rollback (July 2026)
  - Lambda Web Functions (October 2026)
  - the 30-minute Lambda timeout (November 2026)

### Gaps

- I did not recheck when ECS Managed Instances launched. The new case 30 wording does not depend on how EKS Auto Mode handles the components it runs.
- AWS gives CloudTrail's delivery time only as an average, so the text cannot give a worst case.

## 2. Do the cases follow the right order of checks, with correct answers?

### Takeaway

Yes, apart from case 30, which is now fixed. Each case starts from the error the customer reports and checks the layer that the error names. What was missing was a short statement of that order that the owner can say before opening a card. Each of the three case sections now has one in an "In one minute" box at the top.

### Cited Findings

- I read all 46 existing cases, 32 pattern questions and 69 practice answers. Their facts agree with the pages in question 1, except case 30.
- The new summary orders the checks as network path, identity and permissions, artifact, then the app. AWS's troubleshooting pages split errors the same way:
  - ECS separates errors where the task never started (CannotPullContainerError, ResourceInitializationError: network, role or image) from "Essential container in task exited" (the app) ([stopped task errors](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html)).
  - EKS pod states separate scheduling (Pending), the image (ImagePullBackOff) and the app (CrashLoopBackOff) ([pod status](https://repost.aws/knowledge-center/eks-pod-status-troubleshooting)).
- The patterns summary states the rule for partial failure: most tools leave the finished part changed. CodeDeploy rolls back only when that is set up ([CodeDeploy rollback](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html)). Instance refresh rollback is off unless set ([instance refresh rollback](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html)). Kubernetes only marks the rollout ([Kubernetes Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)).
- Checks are phrased as what the engineer would ask the customer to run, because support does not log in to customer systems ([AWS Support FAQ](https://aws.amazon.com/premiumsupport/faqs/), as [note 19](../../research/19-deployment-interview-guide-2026-12-22.md) records).

### Inferences

- Candidates report troubleshooting talked through out loud (6 of 16 accounts) and follow-up questions that go deeper until they reach their limit (4 of 16) ([note 19](../../research/19-deployment-interview-guide-2026-12-22.md), section 9). An order said in the first minute shows method before the detail runs out.

### Gaps

- No candidate account gives an interviewer's model answer for a Deployment case. "The right order" rests on AWS's own troubleshooting pages, not on how interviewers score.

## 3. Which Deployment interview topics were missing?

### Takeaway

The big themes were covered. These were missing, and are now added as Less important:

- the container networking limits that a former AWS engineer on the deployment team names
- two customer cases on the themes candidates report most (DNS and a full disk)
- lifecycle hooks and warm pools
- the Network Load Balancer

One question type is still only partly covered: designing a deployment on AWS from start to end.

### Cited Findings

The account counts are from [note 19](../../research/19-deployment-interview-guide-2026-12-22.md), section 9: 16 AWS support accounts, each counted once per theme. The general cloud support pages were search results only, not AWS-specific.

| What interviews test | Sources | Covered |
|---|---|---|
| Load balancers, health checks, 502, 503 and 504 | Networking basics, load balancers included, in 12 of 16 accounts. A Deployment thread names load balancing | Yes: 4 More important topics and cases 38 to 40. Added: "Network Load Balancers, and what the target sees" |
| Auto Scaling and replacement loops | 1 of 16 (the Deployment thread names autoscaling) | Yes: 4 More important topics and case 34. Added: "Lifecycle hooks and warm pools" |
| Docker, ECS and image pulls | 2 of 16 (Docker and containers). The former engineer's team supports ECS, EKS, Fargate and ECR. General pages ask what a Dockerfile does ([hackajob](https://hackajob.com/talent/technical-assessment/devops-engineer-interview-preparation-guide)) | Yes: the ECS section and cases 19 to 23. Dockerfile basics are in the first half and in the devops guide |
| Kubernetes: a pod troubleshooting walkthrough, deploying an app, Services and Ingress | The former engineer; general pages, such as [Glassdoor's cloud support engineer questions](https://static.glassdoor.at/Interview/cloud-support-engineer-interview-questions-SRCH_KO0,22_IP912.htm) (search result only) | Yes for pods and rollouts ("Pod states and what to check", "Rollouts and rollbacks"). Services and Ingress are in the devops guide's "Kubernetes: Pods, Services and the four bad states", which the EKS section links |
| Container networking | The former engineer | Was partial. Added: "Task networking: awsvpc and ENI limits" and "Pod IP addresses: the VPC CNI" |
| Deployment strategies, rollback and zero downtime | 2 of 16 | Yes: the pattern questions and cases here. The strategy question itself is in the first half |
| Troubleshooting talked through out loud | 6 of 16 | Yes: 48 cases with their checks in order. Added: the order of checks in "In one minute" |
| A bad release: a rollback and communication plan | A general page ([startup.jobs](https://startup.jobs/interview-questions/cloud-support-engineer)) | Yes: the partial failure pattern questions and the incident guide (`interview.html?guide=incident`) |
| DNS during a cutover | DNS is part of networking basics, 12 of 16 | Added: case 47 |
| A full disk on a deployment target | Linux 9 of 16, operating system internals 6 of 16 | Added: case 48, linked to the Linux guide's topic "Disk full and inodes full" |
| Pipelines, CI/CD and infrastructure as code | 3 of 16 | In the first half, outside this slice |
| Designing a deployment on AWS: provisioning, configuration, deployment, scaling and monitoring | 1 Glassdoor Amazon entry ([search result](https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW64635577.htm), not read) | Partial: the parts are spread over several sections, but no question puts them together. Proposed below for the first half |
| IAM in deployments: AccessDenied, PassRole, trust policies | No account names it | Yes: 5 More important topics |
| Lambda and API Gateway | No account names it in a Deployment loop | Yes: 5 More important topics |
| Systems Manager | No account names it | Yes: 4 More important topics |

### Inferences

- A Deployment loop seems to test depth on containers and the network under them more than the breadth of services. The former engineer lists Linux container features, container networking and performance. The Deployment thread lists load balancing, DNS and autoscaling. The additions follow that.
- The new topics are Less important because no account asks about them by name. They are where a deep follow-up question ends up.

### Gaps

- Only 3 of the 16 accounts name the Deployment area, and none from 2021 on gives the questions of a Deployment loop ([note 19](../../research/19-deployment-interview-guide-2026-12-22.md)). Blind threads now answer automated readers with a challenge page, so they could not be read.
- The Glassdoor entry on designing a deployment, and the general Glassdoor pages, are search results only.

## 4. What is over-tagged?

### Takeaway

The case sections were. 32 of 46 cases, 22 of 32 pattern questions and 55 of 69 practice questions were More important, so the tag no longer told the owner what could wait. 17 items moved to Less important because they repeat a More important item or test one memorized fact. The study topics and the quiz kept their tags.

### Cited Findings

- Each changed item, and the item that keeps its lesson, is in the table under "Added topics and tag changes".
- Quiz items tagged More important, out of all items: containers 10 of 12, serverless 7 of 7, deployops 11 of 16, deploytrouble 6 of 6. Each question tests one diagnosis from a More important topic and takes under a minute, so they were left as they were.

### Inferences

- More important is now 26 of 48 cases (54 percent), 20 of 32 pattern questions (63 percent) and 46 of 69 practice questions (67 percent).
- Lambda (5 of 5 topics More important) and Systems Manager (4 of 5) have the least interview evidence. They stay More important because the cases rely on them: cases 31 to 33 for Lambda, and 34 to 37 for EC2, Auto Scaling and Systems Manager. If time is short, these are the first to treat as Less important.

### Gaps

- No interview data ranks single cases. The tags rest on duplication and on how often a theme appears in the 16 accounts.

## 5. Is every More important topic easy to study?

### Takeaway

Yes, for the seven study sections. Each of their 32 More important topics has a spoken 60-second answer and a Key terms line, and each section starts with an "In one minute" summary. The three case sections now have an "In one minute" summary too.

### Cited Findings

- The file has 32 "Say it in 60 seconds" boxes and 32 Key terms lines in these sections, where it had none. The answers are 107 to 150 words long.
- The answers use the checked facts above, such as the two ECS roles, the circuit breaker and the 5xx table.
- I loaded the page from a local test server, with a scratch answer log. The four new topics and the answers rendered, and the page showed no script errors. `node check-data.js` reports no problem in these files. The only problem it reports is `site/data/picks.js` being out of date (see the coordinator section).

### Inferences

- Each 60-second answer ends on how to check the claim, so saying them out loud also rehearses the order of checks from question 2.

### Gaps

- The Likely question answers in the ECS and EKS sections still hold a placeholder for the owner's own registry story, which is kept in `private/deployment-guide/` on another computer. I left them as they are.

## Added topics and tag changes

Added, all Less important:

| Added | Section | Why | Evidence |
|---|---|---|---|
| "Task networking: awsvpc and ENI limits" | ECS | Container networking is what the former AWS engineer names. Running out of ENIs makes tasks fail to be placed during a deployment | [ENI trunking](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-eni.html), [service event messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html) |
| "Pod IP addresses: the VPC CNI" | EKS | A pod that waits for an IP address, in ContainerCreating with "failed to assign an IP address to container", was not in the pod-state table | [more IP addresses with prefixes](https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html), [prefix mode](https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html), [failed to create pod sandbox](https://repost.aws/knowledge-center/eks-failed-create-pod-sandbox) |
| "Lifecycle hooks and warm pools" | Auto Scaling | Explains instances stuck in Pending:Wait or Terminating:Wait during a deployment, and warm instances that were stopped before their user data finished | [lifecycle hooks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks-overview.html), [PutLifecycleHook](https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PutLifecycleHook.html), [warm pools](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html) |
| "Network Load Balancers, and what the target sees" | Load balancers | The subject "Load balancers, health checks, 502, 503 and 504" promises a choice between ALB and NLB, but the section covered only the ALB. Covers client IP preservation, target security groups, hairpinning and idle timeouts | [NLB target group attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html), [NLB idle timeout](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/update-idle-timeout.html), [NLB target security groups](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/target-group-register-targets.html), [X-Forwarded headers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html) |
| Case 47 "We swapped to the new environment, but some users still reach the old one." | Cases | DNS (12 of 16 accounts) applied to a blue/green swap. Links the networking guide's topic "dig" | [Beanstalk blue/green and DNS](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html) |
| Case 48 "Deployments to our instances started failing, and the disk is full." | Cases | Linux and operating system themes (9 and 6 of 16) on a deployment target. Links the Linux guide's topic "Disk full and inodes full" | [CodeDeploy agent configuration](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-agent-configuration.html), [CloudWatch agent metrics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html) |

Changed from More important to Less important:

| Item | Why | The lesson stays More important in |
|---|---|---|
| Case 2 "We pushed to main, and the pipeline did not start." | A short list of settings, with no chain of reasoning | The pipeline section in the first half |
| Case 4 "Since we moved CodeBuild into our VPC, builds time out downloading packages." | The same private subnet and NAT gateway lesson as case 20 | Case 20 "Fargate tasks in our private subnets fail with CannotPullContainerError." |
| Case 6 "Every deployment fails at ApplicationStop, even with a fixed revision." | One CodeDeploy fact | Cases 5 and 7 |
| Case 11 "We cannot delete the stack. It says DELETE_FAILED." | A simple case | Cases 9, 10 and 15 |
| Case 21 "Tasks fail with ResourceInitializationError: unable to retrieve secret." | The same role and network checks as case 20 | Case 20 and the topic "Why tasks stop: read the stopped reason" |
| Case 29 "Our node group update failed with PodEvictionFailure." | Repeats the EKS Likely question and P14 | The EKS Likely question on PodEvictionFailure |
| P14 "An EKS node group update failed halfway. What state is the cluster in?" | The same question as the EKS Likely question | The same |
| I3 "Users see a burst of 5xx errors during every deployment." | Repeats I8 and case 39 | I8 and case 39 |
| Practice 25, releasing a stuck Terraform lock | Repeats case 17 | Case 17 |
| Practice 28, three causes of DELETE_FAILED | Mirrors case 11 | The CloudFormation section in the first half |
| Practice 29, ApplicationStop still failing after a fix | Mirrors case 6 | The CodeDeploy section in the first half |
| Practice 30, the CodeDeploy in-place events in order | A memorized order | The CodeDeploy section |
| Practice 39, "Missing Authentication Token" | Covered by the API Gateway table and its 60-second answer | "API Gateway in front of Lambda" |
| Practice 44, `terraform plan -refresh-only` | Covered by case 18 | Case 18 |
| Practice 46, the cause of PodEvictionFailure | Repeats the EKS Likely question | The EKS Likely question |
| Practice 53, a skipped resource in continue-update-rollback | Covered by the skip-and-reconcile step of case 9 | Case 9 |
| Practice 62, a Terraform apply that timed out while the database finished | Covered by P13 | P13 "A CI job running terraform apply was killed by a timeout." |

## Top 5 topics to study first

1. **"Who sent the error?" and "What 502, 503 and 504 mean"** (load balancers), then cases 38 to 40. Networking with load balancers comes up in 12 of 16 accounts, and a 5xx error is how most bad deployments reach users.
2. **"Pod states and what to check" and "Rollouts and rollbacks"** (EKS), with the Likely question on PodEvictionFailure. These are the Kubernetes and container depth that the former AWS deployment engineer describes.
3. **"Why tasks stop: read the stopped reason" and "Amazon ECR"** (ECS), with case 20. The stopped reason splits the problem into "never started" (network, role or image) and "the app exited".
4. **The partial failure pattern** (the "In one minute" of "The three patterns: practice questions", then the More important P questions). This is the roll back or roll forward judgment behind the rollback, blue/green and canary questions.
5. **"Auto Scaling groups and health checks"** (the replacement loop and the grace period), with case 34. Then "Permission failures that come with deployments" (PassRole and trust policies) as the next one.

## Files of other areas, listed and not edited

- `site/data/guide/support-deploy.js`, section `sup-dep-basics` (the first half, another agent's slice): two missing spaces in its Likely questions. "When would you use blue/green,canary or rolling?" needs a space after the comma, and "A release is causing errors inproduction." needs one in "in production".
- `research/19-deployment-interview-guide-2026-12-22.md`, line 213: "46 customer scenarios" is now 48. Its section 10 covers only the first half, so it could get a short dated paragraph for this half, for example: "Second half, 2026-12-23: about 110 claims checked in the ECS, EKS, Lambda, IAM, Systems Manager, Auto Scaling and load balancer sections and the cases. 6 facts fixed, 4 Less important topics and 2 cases added, 17 case and practice tags lowered, and a 60-second answer and Key terms line for all 32 More important topics. Details: `research_notes/Support infra prep verification/deployment-runtime.md`."
- `research_notes/knowledge-check-2026-12-22/claims-4-deployment.md`, line 370, records case 30 as "EKS does not upgrade add-ons by itself | holds". That is still true of the new wording, so no change is needed.
- The first half has no question that puts a deployment design together from start to end. A Likely question in `sup-dep-basics` could ask "What would you consider when you design how an app is deployed on AWS?" The answer would cover:
  - provisioning with infrastructure as code
  - configuration in Parameter Store and Secrets Manager
  - the release strategy and its rollback
  - scaling (Auto Scaling, ECS service scaling, Lambda concurrency)
  - the alarms that stop or roll back a release

  It would link to the topics above instead of repeating them.
- Searched for the old wording ("Events appear within minutes", "never upgrades add-ons", "13 partial failure", "46 problems") in `site/`, `research/`, `research_notes/` and `README.md`. The only other hits are the two listed above. `private/` is not on this computer.

## Shared file changes for the coordinator

- **Run `node tools/subject-picks.js` once every agent has finished.** My last three edits (the circuit breaker wording, case 48 and the sources count of the cases) left `site/data/picks.js` out of date. `node check-data.js` reports only that. picks.js had been regenerated by someone between my edits; I did not touch it.
- **No new subjects are needed.** The new topics and cases are inside sections that subjects already read:
  - `ecs-eks` "ECS, ECR and EKS" (reads `sup-dep-ecs`, deeper `sup-dep-eks`)
  - `lb` (deeper `sup-dep-elb`)
  - `compute` (reads `sup-dep-asg`)
  - `iam` (deeper `sup-dep-iam` and `sup-dep-ssm`)
  - `lambda` (deeper `sup-dep-lambda`)
  - `deploy-cases` (reads `sup-dep-scenarios`, deeper `sup-dep-practice`)
  - `patterns` (deeper `sup-dep-patterns`)

  No quiz question or term card was added.
- **No change to `subjects.js`, `paths.js`, `topics.js`, `files.js` or the role files.**
