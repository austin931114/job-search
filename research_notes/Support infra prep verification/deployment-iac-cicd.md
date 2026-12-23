# Deployment prep, first half (release basics, CI/CD, infrastructure as code, AWS developer tools): verification of 2026-12-23

Scope: the 13 sections of `site/data/guide/support-deploy.js` that belong to this slice (sup-dep, sup-dep-map, sup-dep-core, sup-dep-lp, sup-dep-incident, sup-dep-basics, sup-dep-tools, sup-dep-compare, sup-dep-terraform, sup-dep-cfn, sup-dep-pipeline, sup-dep-codedeploy, sup-dep-beanstalk), the quiz files `site/data/q/deploy.js`, `iac.js`, `iac-plan.js`, `cicd.js`, the term files `site/data/t/deploy.js`, `iac.js`, `cicd.js`, and `research/19-deployment-interview-guide-2026-12-22.md`. The other sections of `support-deploy.js` (ecs, eks, lambda, iam, ssm, asg, elb, scenarios, patterns, practice) belong to another session and were not touched.

Files changed:

- `site/data/guide/support-deploy.js` (only the 13 sections above)
- `site/data/q/cicd.js` (3 questions added), `site/data/q/iac.js` (1 question added)
- `site/data/t/cicd.js` (1 fix, 2 terms added), `site/data/t/iac.js` (2 additions, 1 tag change)
- `research/19-deployment-interview-guide-2026-12-22.md` (the Chime bullet in section 3, the Terraform row in section 5, and a new section 10)

Not changed after checking: `site/data/q/deploy.js`, `site/data/q/iac-plan.js`, `site/data/t/deploy.js`. `private/` does not exist on this computer, so no private guide could hold the old words.

## Counts

| What | Count |
|---|---|
| Facts checked against a primary page | About 180 (CloudFormation and CDK about 50, Terraform about 20, CodePipeline and CodeBuild about 20, CodeDeploy about 25, Elastic Beanstalk about 25, service status about 15, Amazon's hiring pages, Lambda, RDS, Docker, Git and Builders' Library about 25) |
| Facts fixed | 2 facts, in 4 places: Amazon Chime (out of date, in the guide and in research note 19), and Beanstalk's enhanced health statuses (incomplete and misspelled, in the guide and in a term card) |
| Wrong facts found | 0 outright. 1 out of date (Chime) |
| Refinements added | 31 points where the site was right but left out something the AWS or HashiCorp page says (table below) |
| Topics added | 1 guide topic (Platform branches and retirement, Less important), 4 quiz questions, 2 term cards |
| Tags added | 8: the new guide topic (Less), the new questions' role tags (cicd-10 support More, cicd-11 support Less, cicd-12 support Less, iac-14 support More and devops Less), the new terms (pipeline-type Less, platform-branch Less) |
| Tags changed | 2: the guide topic "AWS CDK" from More to Less important, and the term `cdk` for support from More to Less |
| Spoken "Say it in 60 seconds" answers added | 18 (incident 2, basics 3, tools 1, compare 2, Terraform 3, CloudFormation 4, pipelines 1, CodeDeploy 1, Beanstalk 1) |
| "Key terms:" lines added (3 to 6 terms, each defined) | 33 (core 2, incident 3, basics 6, tools 3, compare 3, Terraform 5, CloudFormation 5, pipelines 2, CodeDeploy 2, Beanstalk 2) |
| More important topics with a 60-second answer right under them | 34 of 62 (17 of 63 before) |
| More important topics with a Key terms line right under them | 32 of 62 (0 before) |
| "In one minute" boxes updated | 4 (CloudFormation 2 bullets, Terraform 1, pipelines 1, CodeDeploy 1). All 13 sections already had one |

Tag totals in the 13 sections after the change: 62 More important, 20 Less important, 0 Can skip. Two headings have no tag on purpose: "Check yourself: Terraform" and "Check yourself: CloudFormation and CDK" are recall-card headings, their cards carry their own tags, and no "Check yourself" heading anywhere on the site is tagged.

`node check-data.js`: before the edits it reported 1 problem (`data/picks.js` out of date). Midway it reported 2 problems from another session's DevOps interview topics (`devops#azure` and `devops#windows` belonged to no subject). After the last edit it reports "No problems found" (exit 0): someone regenerated `picks.js` in the meantime, and `node tools/subject-picks.js --check` says it is up to date and lists all 4 new questions and both new terms.

## Fact fixes

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `support-deploy.js`, sup-dep, "The interviews: what Amazon confirms", loop row | "Remote loops use Zoom or Amazon Chime. Use the link your recruiter sends." | "The page names Zoom or Amazon Chime for remote loops, but AWS ended the Amazon Chime service on February 20, 2026, so use whatever link your recruiter sends." A source link was added | [Amazon Chime transition guide](https://docs.aws.amazon.com/chime/latest/ag/amazon-chime-transition-features.html) |
| `research/19`, section 3, Chime bullet | "A verifier reported that the Chime service ended on 2026-02-20, but this was not rechecked." | Rechecked: support ended on February 20, 2026, after which nobody can host Chime meetings. The Chime SDK is not affected | [Amazon Chime transition guide](https://docs.aws.amazon.com/chime/latest/ag/amazon-chime-transition-features.html) |
| `support-deploy.js`, sup-dep-beanstalk, "Logs and health" | "(Ok, Warning, Degraded, Severe)" | "(OK, Warning, Degraded and Severe, plus Info, Pending, Unknown and Suspended)" | [Health colors and statuses](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html) |
| `t/cicd.js`, enhanced-health, `more` | "Statuses include Ok, Warning, Degraded and Severe, ..." | "Statuses include OK, Warning, Degraded and Severe, plus Info, Pending, Unknown and Suspended, ... Suspended means Beanstalk stopped watching, for example because it can't use its service role." | [Health colors and statuses](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html) |

The old words ("Chime", "Ok, Warning") were searched in `site/data`, `research/` and `reports/`. They appear nowhere else, so no file of another area needs the change.

## Refinements (right, but incomplete before)

| File and item | What was added | Primary source |
|---|---|---|
| sup-dep-cfn, DELETE_FAILED | Delete again with `--retain-resources`, or force delete with `--deletion-mode FORCE_DELETE_STACK` (console: "Force delete this entire stack"). Kept resources show DELETE_SKIPPED and stay in the account | [DeleteStack](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html), [delete a stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html) |
| sup-dep-cfn, DeletionPolicy | RetainExceptOnCreate explained. With no DeletionPolicy the default is Delete, except AWS::RDS::DBCluster and AWS::RDS::DBInstance without DBClusterIdentifier, which default to Snapshot. A bucket must be empty to be deleted | [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html) |
| sup-dep-cfn, UPDATE_ROLLBACK_FAILED | ResourcesToSkip and ForceRollback can't be used in one call. Drift detection reports a skipped resource as NOT_CHECKED | [ContinueUpdateRollback](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html) |
| sup-dep-cfn, Drift detection | Only properties the template or its parameters set are compared, not defaults, and nested stacks are not checked from the parent | [Drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html) |
| sup-dep-cfn, Rolling updates | The AutoScalingInstanceRefresh update policy: not combinable with AutoScalingRollingUpdate, no cfn-signal, a failed update rolls back through a new refresh | [UpdatePolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html) |
| sup-dep-cfn, AWS CDK | `cdk diff` compares templates; `cdk drift` runs CloudFormation drift detection, and `--fail` exits with code 1 | [cdk drift](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-drift.html) |
| sup-dep-terraform, Backends | S3 native locking came in 1.10.0 (2024-11-27) and became generally available in 1.11.0 (2025-02-27), which deprecated the DynamoDB arguments. Check `terraform version` | [1.10 changelog](https://github.com/hashicorp/terraform/blob/v1.10/CHANGELOG.md), [1.11 changelog](https://github.com/hashicorp/terraform/blob/v1.11/CHANGELOG.md) |
| sup-dep-pipeline, CodePipeline | Pipeline types V1 and V2. PARALLEL and QUEUED, pipeline-level variables, stage rollback, source revision overrides, stage conditions, trigger filters, the Commands action and automatic stage retry are V2 only | [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html) |
| sup-dep-pipeline, CodeBuild | Phase options (`on-failure` ABORT, CONTINUE, RETRY, `finally`); a start-build override beats the project, which beats the buildspec; `CODEBUILD_` names are reserved; Parameter Store values need `ssm:GetParameters`; masking hides only the exact stored value | [Buildspec reference](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html) |
| sup-dep-codedeploy, lifecycle | ApplicationStop does not run on the first deployment to an instance. Scripts get LIFECYCLE_EVENT, DEPLOYMENT_ID and DEPLOYMENT_GROUP_NAME. The ECS hook order. ECS and Lambda hooks report with PutLifecycleEventHookExecutionStatus within one hour | [AppSpec hooks](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html) |
| sup-dep-codedeploy, lifecycle | ECS blue/green needs an ALB or NLB, a production listener, an optional test listener and two target groups | [ECS deployment steps](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-ecs.html) |
| sup-dep-codedeploy, configurations | OneAtATime is used when none is named. AllAtOnce succeeds if one instance succeeds; HalfAtATime if at least half (rounded up) succeed; OneAtATime stops at the first failure, except on the last instance. NLB allows only ECSAllAtOnce | [Deployment configurations](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html) |
| sup-dep-codedeploy, agent | The three log files on an instance (agent log, deployment log, scripts.log per deployment), and no instance logs for ECS and Lambda | [View deployment logs](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html) |
| sup-dep-beanstalk, What it is | The names Standard and Cluster (Standard Mode and Cluster Mode in the release note of 2026-09-17), and what Cluster runs | [Getting started](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/GettingStarted.html), [release note](https://docs.aws.amazon.com/elasticbeanstalk/latest/relnotes/release-2026-09-17-cluster-mode.html) |
| sup-dep-beanstalk, Deployment policies | All at once is the default (an EB CLI environment made without `--single` uses rolling). Traffic splitting needs an ALB. Abort current operation. Command timeout and Healthy threshold. Ignore health check. With enhanced health, 12 OK checks within 2 minutes for web servers. Instances that replace terminated ones after a failed rolling deployment get the last successful version | [Deployment policies](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html) |
| sup-dep-compare, retired services | CodeCatalyst: existing customers keep their spaces but can't create new ones, and AWS plans no new features | [CodeCatalyst migration](https://docs.aws.amazon.com/codecatalyst/latest/userguide/migration.html) |
| `t/iac.js`, terraform-backend and deletion-policy | The Terraform versions for S3 locking; the default DeletionPolicy and its RDS exceptions | as above |

## 1. Which claims are wrong or outdated?

### Takeaway

Nothing checked was wrong outright. One claim was out of date: Amazon's interview pages still name Amazon Chime, which AWS shut down on February 20, 2026. One list was incomplete. The dated claims that matter this month all hold: the Amazon Linux 2 retirement on Beanstalk, the CodeBuild Lambda MicroVM date, the RDS encryption change, the Terraform locking change, App Runner and CodeCatalyst closed to new customers, CodeCommit open again.

### Cited Findings

CloudFormation and CDK
- DeleteStack takes RetainResources "for stacks in the DELETE_FAILED state", and DeletionMode FORCE_DELETE_STACK deletes a stack stuck in DELETE_FAILED because a resource failed to delete. [DeleteStack](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html)
- The console offers "Force delete this entire stack", and the resources it keeps show DELETE_SKIPPED. [Delete a stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)
- DeletionPolicy defaults to Delete, except AWS::RDS::DBCluster and AWS::RDS::DBInstance without DBClusterIdentifier, which default to Snapshot; an S3 bucket must be empty to be deleted; RetainExceptOnCreate exists. [DeletionPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html)
- ContinueUpdateRollback: specifying ResourcesToSkip and ForceRollback in one request returns a validation error, and drift detection reports skipped resources as NOT_CHECKED. [ContinueUpdateRollback](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html)
- Drift detection checks only explicitly set properties and does not detect drift in nested stacks from the parent. [Drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)
- StackSets: FailureToleranceCount is 0 by default, MaxConcurrentCount 1, and STRICT_FAILURE_TOLERANCE is the default concurrency mode. [StackSetOperationPreferences](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_StackSetOperationPreferences.html) The self-managed roles are AWSCloudFormationStackSetAdministrationRole and AWSCloudFormationStackSetExecutionRole. [Self-managed permissions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html) Failed stack instances show OUTDATED. [StackSets concepts](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html)
- cfn-signal's region defaults to us-east-1 (quiz iac-11). [cfn-signal](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html)
- AutoScalingRollingUpdate and AutoScalingInstanceRefresh behave as the guide and iac-12 say. [UpdatePolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html)
- `cdk drift` runs CloudFormation drift detection. [cdk drift](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-drift.html)

Terraform
- 1.10.0 (November 27, 2024) added S3 native locking; 1.11.0 (February 27, 2025) made it generally available and deprecated the DynamoDB arguments. [1.10 changelog](https://github.com/hashicorp/terraform/blob/v1.10/CHANGELOG.md), [1.11 changelog](https://github.com/hashicorp/terraform/blob/v1.11/CHANGELOG.md), [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3)

CodePipeline and CodeBuild
- The V2-only features are PARALLEL and QUEUED modes, pipeline-level variables, stage rollback, source revision overrides, stage conditions, trigger filters on Git tags, pull requests, branches or file paths, the Commands action, entry conditions with Skip and automatic stage retry; AWS offers a script to estimate the cost of moving V1 to V2, billed by action-execution minutes. [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html)
- When triggers filter branches, the source action's BranchName is used only for a manual start. [Trigger filters](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-filter.html)
- Environment variable precedence is start-build, then project, then buildspec. [Buildspec reference](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html)
- CodeBuild on Lambda MicroVMs was announced on December 14, 2026; the doc history dates its pages December 16, 2026; `on-failure` RETRY came on December 12, 2024. [What's New](https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/), [CodeBuild doc history](https://docs.aws.amazon.com/codebuild/latest/userguide/history.html)

CodeDeploy
- Only EC2/On-Premises can use in-place; all Lambda and ECS deployments are blue/green; EC2 blue/green registers replacement instances with a load balancer, and on-premises instances are not supported for blue/green; traffic can go back to the originals as long as they have not been terminated. [What is CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html)
- Hook order, ApplicationStop behavior and environment variables. [AppSpec hooks](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)
- Default configuration and success rules. [Deployment configurations](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)
- Log locations. [View deployment logs](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html)

Elastic Beanstalk
- Enhanced health statuses are OK, Warning, Degraded, Severe, Info, Pending, Unknown and Suspended; Suspended can mean Beanstalk can't use its service role or the Auto Scaling group was deleted. [Health colors and statuses](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html)
- A retired branch gets no maintenance, security updates or technical support and no new environments; existing customers get "a 90 day grace period from the published retirement date"; the console hides the branch, but the CLI, EB CLI and API still show it, and Clone and Rebuild work. [Platform support policy](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html)
- AL2 branches retired on August 6, 2026; Windows Server 2016 IIS 10 on October 8, 2026; PHP 8.2, .NET 9 and .NET 8 on AL2023 retire on March 31, 2027, Ruby 3.3 and Node.js 22 on AL2023 on July 31, 2027. [Platform schedule](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html)
- Managed platform updates don't cross platform branches, also after a branch is retired. [Managed platform updates](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-platform-update-managed.html)

Other
- Amazon Chime: support ended February 20, 2026; after it nobody can host Chime meetings; the Chime SDK is not affected. [Chime transition guide](https://docs.aws.amazon.com/chime/latest/ag/amazon-chime-transition-features.html)
- API Gateway returns 500 when the Lambda API rejects the invocation (such as throttling) and 502 when the function errors or returns the wrong format (sup-dep-core, question 2). [Lambda errors with API Gateway](https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html)
- RDS can now turn on encryption while restoring a snapshot, so the copy step of iacx-02 belongs to "before December 2026". [What's New, December 2026](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/), [RDS encryption](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)
- Amazon's interview guide says "four to six intensive interviews lasting 45-60 minutes each"; the site keeps the number "Not confirmed" for Support Engineer loops. [About Amazon: interview guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide)

### Inferences

- The fact base of this slice is in good shape: it was written from the same AWS pages a week ago, so the work now is mostly adding the details a support interviewer can ask next ("and if that fails?").
- Chime matters only as a detail: the instruction "use the link your recruiter sends" was already right.

### Gaps

- The Interview Loop page (atoz.amazon) loads only with JavaScript, so "two to seven people" and the Zoom or Chime wording could not be re-read today; they rest on the research run of 2026-12-22 in research note 19.
- The rename of DevOps Agent to Ops Agent on December 2, 2026 was confirmed only through a search result that quotes AWS's What's New page for the agent, not by opening the page.
- The rows of the "New in 2026" table in sup-dep-compare about ECS and EKS were not rechecked in this pass; they belong to the other session's area.

## 2. What is the current status of CodeCommit, CodeCatalyst and Cloud9?

### Takeaway

The site was right on all three. CodeCommit is open to new customers again, CodeCatalyst and Cloud9 are closed to new customers, and existing customers of both can keep using them. One detail was added for CodeCatalyst.

### Cited Findings

- CodeCommit: "no longer available to new customers" on July 25, 2024, and "now available to new customers" on November 25, 2025. [CodeCommit doc history](https://docs.aws.amazon.com/codecommit/latest/userguide/history.html) Its pricing page still says "AWS CodeCommit is no longer available to new customers", which is out of date, as the site says. [CodeCommit pricing](https://aws.amazon.com/codecommit/pricing/)
- CodeCatalyst: closed to new customers effective November 7, 2025; existing customers keep existing spaces but can't create new ones; no new features planned; AWS suggests GitLab Duo with Amazon Q. [CodeCatalyst migration](https://docs.aws.amazon.com/codecatalyst/latest/userguide/migration.html)
- Cloud9: "no longer available to new customers"; existing customers can keep using it; AWS points to the IDE Toolkits or CloudShell. [Cloud9 user guide](https://docs.aws.amazon.com/cloud9/latest/user-guide/welcome.html) AWS's list of services in maintenance gives July 25, 2024 for Cloud9 and November 7, 2025 for CodeCatalyst, and says AWS "won't enhance or add functionality to them". [Services in maintenance](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)
- App Runner closed to new customers on April 30, 2026, with ECS Express Mode suggested (quiz dep-11). [App Runner availability change](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html)

### Inferences

- In an interview, the safe line is: "CodeCommit took new customers again in November 2025; for a new team I'd still ask which Git host they already use."

### Gaps

- The list of services in maintenance gives App Runner's announcement date (March 31, 2026); the date it closed to new customers (April 30, 2026) is on the App Runner page, which was checked in the first part of this run, not again today.

## 3. What do AWS Support Deployment and DevOps interviews ask, and what was missing?

### Takeaway

No new firsthand account of a US Support Engineer II loop in the Deployment area turned up; searches return prep blogs and posts from 2023 or earlier. So the counts come from research notes 19 (16 AWS cloud support accounts), 29 (15 support accounts at other companies) and 30 (19 DevOps accounts and posting shares). The slice covers what falls in its area. Four quiz gaps and one topic gap were filled.

### Cited Findings

- AWS cloud support accounts, of 16: networking 12, Linux 9, Leadership Principles 9, operating systems 6, troubleshooting out loud 6, topics follow your area and background 6, deeper follow-ups 4, Git, IaC and CI/CD 3, little coding 3, Docker 2, deployment strategies and rollback 2. (research note 19, section 9, with its source list)
- The Support Engineer II posting requires troubleshooting in 3 of 9 areas, leading technical work across teams, and AI tools at work; the Deployment/DevOps posting of the same team requires Linux or Windows and networks, two of deployment, container orchestration and configuration management, and names Chef, Puppet, Docker, Jenkins and Ansible; CI/CD is preferred in both. (guide section sup-dep-map, postings read on 2026-12-22)
- DevOps, of 12 experienced and 7 early-career accounts: releases, pipelines or Git 4 and 3 (in 63% of postings), Terraform 2 and 1 (68%), containers 4 and 3, monitoring 5 and 0 (76%), Linux 8 and 3 (40%), networking 4 and 5 (53%), a coding task 12 and 6. (research note 30)
- Support at other companies, of 15: behavior 14, networking 11, resume 10, Linux 10, troubleshooting scenario 8, databases 6, customer handling 6. (research note 29)

Coverage table (this slice only; "elsewhere" names the guide that covers it)

| Role type | What the interviews test | Source count | On the site |
|---|---|---|---|
| AWS Support, Deployment | Leadership Principles in every interview | 9 of 16 accounts | yes (sup-dep-lp) |
| AWS Support, Deployment | Troubleshooting talked through out loud | 6 of 16 | yes (sup-dep-core, "A way to answer") |
| AWS Support, Deployment | Topics follow your resume and area | 6 of 16 | yes ("Your experience, mapped to the topics") |
| AWS Support, Deployment | Follow-ups until you reach your limit | 4 of 16 | yes (sup-dep-map) |
| AWS Support, Deployment | Git, infrastructure as code, CI/CD | 3 of 16; preferred in both postings | yes (tools, Terraform, CloudFormation, pipelines); added V1 and V2 pipelines, quiz cicd-10 and cicd-11 |
| AWS Support, Deployment | Deployment strategies and rollback | 2 of 16; "deployment" in the posting | yes (basics, compare, incident) |
| AWS Support, Deployment | Configuration management: Chef, Puppet, Ansible | required in the Deployment posting; 0 accounts | yes (tools) |
| AWS Support, Deployment | Jenkins | named in the posting; 0 accounts | partial ("Jenkins in brief", Less) |
| AWS Support, Deployment | Docker and containers | 2 of 16; Docker named, Kubernetes preferred | partial here (Dockerfile stop signal, builds); ECS and EKS are the other session's sections |
| AWS Support, Deployment | Leading incidents, risk with senior people | required in the posting | yes (sup-dep-incident, plus the shared incident guide) |
| AWS Support, Deployment | Elastic Beanstalk platform retirement | no account; a real customer question after the AL2 retirement | added (topic, quiz cicd-12, term) |
| AWS Support, Deployment | Networking, Linux, operating systems | 12, 9 and 6 of 16 | elsewhere (networking and Linux guides) |
| DevOps | Releases, pipelines, Git | 4 of 12, 3 of 7; 63% of postings | yes |
| DevOps | Terraform | 2 of 12, 1 of 7; 68% of postings | yes |
| DevOps | Monitoring and incidents | 5 of 12, 0 of 7; 76% of postings | partial (alarms that roll back, the review); elsewhere (DevOps guide) |
| DevOps | A coding task | 12 of 12, 6 of 7 | no in this slice; elsewhere (DevOps and Linux guides) |
| Support elsewhere | Behavior and resume | 14 and 10 of 15 | yes for Amazon's principles; elsewhere (support guide) |
| Support elsewhere | A troubleshooting scenario | 8 of 15 | yes (sup-dep-core); the scenario sections are the other session's |

### Inferences

- Configuration management has no candidate report but is a stated requirement of the Deployment posting, so it stays More important.
- Retired Beanstalk platforms are likely real tickets this winter, because the last AL2 branches retired in August 2026, but no interview account names them, so the topic is Less important.

### Gaps

- No firsthand 2025 or 2026 account of a US Support Engineer II loop in the Deployment area was found; the number of technical interviews and their topics stay unconfirmed. Ask the recruiter.

## 4. What is over-tagged?

### Takeaway

One topic was over-tagged: AWS CDK. It moved to Less important, and its term card with it. The rest of the More important tags hold up against the postings, the accounts or the owner's resume. More important is still a large share (62 of 82 tagged topics), because this is the area the owner chose for the technical interviews.

### Cited Findings

- None of the posting rows on the site (sup-dep-map) names the CDK, and research note 19's summary of the 16 candidate accounts doesn't either; the accounts that mention infrastructure as code at all are 3 of 16. The quiz item on CDK bootstrapping (iac-09) was already Less important.
- The CDK deploys through CloudFormation, so a failed `cdk deploy` is read in the stack events. [What is the CDK](https://docs.aws.amazon.com/cdk/v2/guide/home.html), [cdk deploy](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html)

### Inferences

- Terraform keeps its seven More important topics: it is on the owner's resume, "topics follow your background" is in 6 of 16 accounts, and 68% of DevOps postings name it.
- The In one minute box of CloudFormation still mentions an unbootstrapped CDK app among "other common causes". It is a cause to recognize, not a topic to study, so it stays.

### Gaps

- No data says how often CDK cases reach the Deployment team. If the recruiter says the team handles CDK, move it back to More important.

## 5. Does every More important topic have a 60-second answer, Key terms and a one-sheet summary?

### Takeaway

Now, in every technical section, yes, though not always right under the same heading: 34 of 62 More important topics have their own 60-second answer (17 before), and 32 have their own Key terms line (0 before). Each of the others is covered by an answer or a terms line next to it in the same section, listed below. Every section has an "In one minute" box.

### Cited Findings

- Covered by a neighbor: in Terraform, "State" and "Backends" by the model answer "How do you keep Terraform state safe for a team?"; in CloudFormation, "Stack statuses", "UPDATE_ROLLBACK_FAILED", "DELETE_FAILED" and "Permissions: the service role" by the answer "A CloudFormation deployment failed..." and the model answer on UPDATE_ROLLBACK_FAILED, "Change sets" by the answer on updating without losing data; in CodeDeploy, "What CodeDeploy is" and "Deployment configurations" by the in-place walk-through and the model answer "A CodeDeploy deployment stopped after half the instances"; "Dockerfile" by the exit code 137 model answer, placed after "Multi-stage builds"; "After the incident: the review" by the section's model answer on a release that hurt users and the shared incident guide.
- Not given answers or Key terms on purpose: the quick review (5 topics) and the interview map (4 topics) are summaries of the interviews; "The three patterns" introduces the three questions, each with its own model answer, and question 1 has a "Terms first" list; the Leadership Principle topics are stories.

### Inferences

- On an iPad, the Key terms lines make a fast second pass possible: read only the terms, then say the 60-second answers out loud.

### Gaps

- The 60-second answers were timed by word count (about 140 to 180 words), not read aloud.

## Added topics and tag changes

| Item | Change | Reason | Evidence |
|---|---|---|---|
| sup-dep-beanstalk, "Platform branches and retirement" | added, Less important | A real question since AL2 retired; no interview account names it | [Platform support policy](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html), [schedule](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html) |
| quiz cicd-10 (V1 pipeline, file path trigger) | added, support More | Pipelines are in both postings; the fix depends on knowing V2 | [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html) |
| quiz cicd-11 (CodeBuild variable precedence) | added, support Less | A detail that settles a "wrong value" case | [Buildspec reference](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html) |
| quiz cicd-12 (retired Beanstalk branch) | added, support Less | Matches the new topic | [Platform support policy](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html) |
| quiz iac-14 (DELETE_FAILED with a bucket) | added, support More, devops Less | DELETE_FAILED is a More important topic with no quiz item | [DeleteStack](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html) |
| term pipeline-type | added, support Less | Defines V1 and V2 | [Pipeline types](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html) |
| term platform-branch | added, support Less | Defines a branch and retirement | [Managed platform updates](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-platform-update-managed.html) |
| sup-dep-cfn, "AWS CDK" | More -> Less | No posting or account names it; its failures are CloudFormation failures | section 4 above |
| term cdk, support | More -> Less | Same as the topic | section 4 above |

## Top 5 topics to study first

1. **Have Backbone; Disagree and Commit** (sup-dep-lp): Leadership Principles come up in every Amazon interview (9 of 16 accounts), and it was the weakest principle in the owner's practice runs.
2. **The three core questions** (sup-dep-core): partial failure, intermittent failure and "works here, fails there" are the shape of most technical questions (6 of 16 accounts say troubleshooting out loud), and question 1 is Terraform, which is on the resume.
3. **CloudFormation stuck states** (sup-dep-cfn: rollback, UPDATE_ROLLBACK_FAILED, DELETE_FAILED, change sets and DeletionPolicy): the core AWS tool of the Deployment area, with a clear "what do you do next" in each state.
4. **Deployment strategies and rollback safety** (sup-dep-basics and sup-dep-incident): blue/green, canary and rolling, rolling back or forward, and alarms that roll back; the posting's incident duties hang on it.
5. **CodeDeploy in-place deployments** (sup-dep-codedeploy): lifecycle events, ApplicationStop, the agent and minimum healthy hosts give the most concrete failure stories among the AWS developer tools.

## Files of other areas, listed and not edited

None. The words of the two fixes appear only in this slice's files and research note 19.

## Shared file changes for the coordinator

1. `site/data/picks.js` was already regenerated after these edits and is up to date (checked with `--check`). If any session edits after that, run `node tools/subject-picks.js` once more at the end. No subject change is needed for this slice: a read-only `node tools/subject-picks.js compute pipeline cfn terraform` shows cicd-10, cicd-11 and the term pipeline-type under `pipeline` (rest: cicd), cicd-12 and the term platform-branch under `compute` (its find pattern matches "Beanstalk"), and iac-14 under `cfn` (its find pattern matches "stack").
2. The new guide topic "Platform branches and retirement" is a heading inside section sup-dep-beanstalk, which subject `compute` already lists (`deeper: 'sup-dep-beanstalk'`), so it needs no subject of its own.
3. No change to `subjects.js`, `paths.js`, `topics.js`, `files.js` or `site/roles/*.js`.
4. `check-data.js` reported `devops#azure` and `devops#windows` as belonging to no subject for a while. They came from another session's DevOps interview topics, not from this slice, and the last run shows them fixed.

No private findings came up, so no file was written to `reports/`.
