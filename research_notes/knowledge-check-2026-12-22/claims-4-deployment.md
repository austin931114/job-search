# Part 4, deployment: claims checked

Date of the check: 2026-12-22. 374 claims, each one against the page in the last column. Holds: 352. Needs a change: 22 (the wording is in findings_4.jsonl).

| id | claim in short | holds / wrong / outdated / unclear | source link |
|---|---|---|---|
| sup-dep-map | AWS Support has no remote access to customer systems and does no system administration; its screen sharing is view-only | holds | https://aws.amazon.com/premiumsupport/faqs/ |
| sup-dep-map | GitLab describes a 90-minute technical interview: live break-fix over SSH | holds | https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/ |
| sup-dep-core | A failed apply: Terraform logs the error, writes the changes to state, unlocks and exits; no automatic rollback | holds | https://developer.hashicorp.com/terraform/tutorials/cli/apply |
| sup-dep-core | Up to 10 operations at once by default, set with -parallelism | holds | https://developer.hashicorp.com/terraform/cli/commands/apply |
| sup-dep-core | No approval question with -auto-approve or with a saved plan file | holds | https://developer.hashicorp.com/terraform/cli/commands/apply |
| sup-dep-core | A creation-time provisioner that fails marks the resource as tainted | holds | https://developer.hashicorp.com/terraform/language/provisioners |
| sup-dep-core | Terraform also taints an object by itself when a create fails after the object exists | holds | https://developer.hashicorp.com/terraform/cli/commands/untaint |
| sup-dep-core | An RDS create that times out leaves the database in state, tainted (the ID is set before the wait) | holds | https://github.com/hashicorp/terraform-provider-aws/blob/main/internal/service/rds/instance.go |
| sup-dep-core | After a crash, creating an S3 bucket again fails because it already exists | holds | https://github.com/hashicorp/terraform-provider-aws/blob/main/internal/service/s3/bucket.go |
| sup-dep-core | Creating an EC2 instance again can give a second copy, unless the same client token is sent | holds | https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html |
| sup-dep-core | force-unlock needs the lock ID | holds | https://developer.hashicorp.com/terraform/language/state/locking |
| sup-dep-core | State can hold secrets in plain text | holds | https://developer.hashicorp.com/terraform/language/manage-sensitive-data |
| sup-dep-core | A plan with -refresh-only shows only the drift | holds | https://developer.hashicorp.com/terraform/cli/commands/plan |
| sup-dep-core | CloudFormation rolls a stack back on failure by default | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html |
| sup-dep-core | Express mode is for faster, development-style deployments and turns rollback off by default | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html |
| sup-dep-core | --resources-to-skip sets the resource to UPDATE_COMPLETE without changing it; the template and the resource must match again before the next update | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html |
| sup-dep-core | For nested stacks: run it on the root stack and name the resource as NestedStackName.ResourceLogicalID, with the name from the ARN | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html |
| sup-dep-core | New Lambda logs end with Status: timeout in the REPORT line; older ones say Task timed out after N seconds | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| sup-dep-core | Throttled direct calls get 429 TooManyRequestsException | holds | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html |
| sup-dep-core | Through API Gateway a throttled function gives the client a 500, a function error a 502 | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html |
| sup-dep-core | Throttled async events are retried for up to 6 hours | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html |
| sup-dep-core | A function in a VPC needs a NAT gateway for the internet; a public subnet does not give it | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html |
| sup-dep-core | Network ACLs must let return traffic in on ports 1024 to 65535 | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html |
| sup-dep-core | A 403 Missing Authentication Token: path or method not in the stage, or an unsigned request to an IAM method | holds | https://repost.aws/knowledge-center/api-gateway-authentication-token-errors |
| sup-dep-core | Many AWS APIs throttle with HTTP 400 and ThrottlingException | holds | https://docs.aws.amazon.com/systems-manager/latest/APIReference/CommonErrors.html |
| sup-dep-core | S3 throttles with 503 Slow Down | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html |
| sup-dep-core | Reading an object under a KMS key needs kms:Decrypt, writing one kms:GenerateDataKey | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html |
| sup-dep-core | S3 object calls are data events, which are off by default | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html |
| sup-dep-core | CloudTrail logs data events only if "a trail or event data store" is set up | outdated: event data stores are closed to new customers | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html |
| sup-dep-core | Access-denied messages name the action and the type of policy that denied it | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html |
| sup-dep-core | A REST API change is live only after it is deployed to the stage | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-deploy-api.html |
| sup-dep-core | A VPC endpoint policy can also refuse a call | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-access.html |
| sup-dep-core | HashiCorp on a failed apply: log the error, update the state file with any changes, unlock it, exit (the text quotes "updates", the page says "Update") | holds | https://developer.hashicorp.com/terraform/tutorials/cli/apply |
| sup-dep-core | HashiCorp: "does not support automatically rolling back a partially-completed apply" | holds | https://developer.hashicorp.com/terraform/tutorials/cli/apply |
| sup-dep-core | HTTP API stages can deploy by themselves | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-stages.html |
| sup-dep-core | An explicit deny beats any allow | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html |
| sup-dep-core | A reused Lambda environment keeps global objects and the files in /tmp | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| sup-dep-core | UPDATE_ROLLBACK_FAILED: a resource changed outside CloudFormation, a missing permission or a limit | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| sup-dep-core | aws cloudformation continue-update-rollback has --resources-to-skip and --force-rollback | holds | https://docs.aws.amazon.com/cli/latest/reference/cloudformation/continue-update-rollback.html |
| sup-dep-core | "For API Gateway, turn on execution and access logs", and the console test feature | misleading: REST APIs only, HTTP APIs have access logs only | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html |
| sup-dep-lp | About half of the process is technical for technical roles; STAR for stories | holds | https://www.aboutamazon.com/news/workplace/amazon-interview-guide |
| sup-dep-incident | In AWS's sample incident report, the first check found no AWS impact | holds | https://docs.aws.amazon.com/IDR/latest/userguide/incidents-idr.html |
| sup-dep-incident | Runbook AWSSupport-TroubleshootCodeDeploy exists | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-ref-acd.html |
| sup-dep-incident | Runbook AWSSupport-TroubleshootECSTaskFailedToStart exists | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-ref-ecs.html |
| sup-dep-incident | Runbooks AWSSupport-TroubleshootALB5XXErrors and AWSSupport-TroubleshootELBHealthChecks exist | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-ref-elb.html |
| sup-dep-incident | CodeDeploy rolls back by deploying the previous revision as a new deployment, with a new ID | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html |
| sup-dep-incident | An ECS deployment can fail and roll back when a CloudWatch alarm goes into ALARM | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html |
| sup-dep-incident | CloudFormation rollback triggers watch alarms during the operation and a monitoring time after it | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html |
| sup-dep-incident | OPS04-BP02: tests in the pipeline, and monitoring signals start the rollback | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp02.html |
| sup-dep-incident | OPS07-BP01: one timeline of events, contributing factors, no blame | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html |
| sup-dep-incident | A COE is blameless and gives each action an owner and a date | holds | https://aws.amazon.com/blogs/mt/why-you-should-develop-a-correction-of-error-coe/ |
| sup-dep-incident | A runbook has a known result; a playbook guides an investigation | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp01.html |
| sup-dep-incident | Game days use the same people and procedures as a real event | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html |
| sup-dep-incident | FIS has guardrails that stop or roll back; run experiments outside production first | holds | https://docs.aws.amazon.com/fis/latest/userguide/what-is.html |
| sup-dep-basics | One-box takes at most about ten percent of the requests in its Region or zone | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | Bake time: at least one hour after one-box, at least 12 hours after the first Regional wave | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | The same high-severity alarm pages the engineer and rolls the deployment back | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | Waves: one Availability Zone at a time, first wave in a Region with few requests; alpha, beta and gamma stages before that | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | Two-phase deployment: Prepare, then Activate | holds | https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments |
| sup-dep-basics | Build the artifact once and deploy the same one to every environment | holds | https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/anti-patterns-for-continuous-delivery.html |
| sup-dep-basics | One container image for all environments | holds | https://docs.aws.amazon.com/wellarchitected/latest/container-build-lens/prepare.html |
| sup-dep-basics | How in-place, blue/green, canary, linear and all at once differ | holds | https://docs.aws.amazon.com/whitepapers/latest/introduction-devops-aws/deployment-strategies.html |
| sup-dep-basics | If every target is unhealthy, the load balancer sends traffic to all of them | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| sup-dep-basics | PostgreSQL can run most schema changes in a transaction; MySQL commits each one at once | holds | https://wiki.postgresql.org/wiki/Transactional_DDL_in_PostgreSQL:_A_Competitive_Analysis |
| sup-dep-basics | A normal change set compares templates, not the real resources | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/drift-aware-change-sets.html |
| sup-dep-basics | CloudFormation drift can be undone "by applying the code again" | misleading: the same template changes nothing, a drift-aware change set is needed | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| sup-dep-basics | Replace servers instead of changing them in place, and drift gets less likely | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp04.html |
| sup-dep-basics | ECR can make tags immutable, so a tag cannot be pushed twice | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html |
| sup-dep-basics | ECS saves the image digest when a deployment starts, and all its tasks use it | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html |
| sup-dep-basics | AppConfig deploys step by step, with a bake time | holds | https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html |
| sup-dep-basics | Continuous delivery: a person approves the production step; continuous deployment: automatic | holds | https://aws.amazon.com/devops/continuous-delivery/ |
| sup-dep-basics | Time windows leave out nights, weekends and holidays | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | The Builders' Library article was published in June 2020 | holds | https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments |
| sup-dep-basics | AppConfig can roll back by itself when a CloudWatch alarm fires | holds | https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html |
| sup-dep-tools | git revert adds a new commit that reverses the old one (also run in a scratch repository) | holds | https://git-scm.com/docs/git-revert |
| sup-dep-tools | git reset: --soft, --mixed (the default) and --hard (also run) | holds | https://git-scm.com/docs/git-reset |
| sup-dep-tools | After reverting a merge, merging the branch again does not bring its changes back (also run) | holds | https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging |
| sup-dep-tools | Exec form is preferred; shell form runs under /bin/sh -c, which passes no signals on | holds | https://docs.docker.com/reference/dockerfile/ |
| sup-dep-tools | docker stop waits 10 seconds by default on Linux | holds | https://docs.docker.com/reference/cli/docker/container/stop/ |
| sup-dep-tools | ECS stopTimeout: 30 seconds by default, at most 120 on Fargate | holds | https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerDefinition.html |
| sup-dep-tools | StopTask sends SIGTERM, then SIGKILL after 30 seconds by default | holds | https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_StopTask.html |
| sup-dep-tools | When one build step changes, every later step is rebuilt | holds | https://docs.docker.com/build/cache/ |
| sup-dep-tools | A multi-stage build keeps build tools out of the final image | holds | https://docs.docker.com/build/building/multi-stage/ |
| sup-dep-tools | Ansible stops on a host where a task failed and goes on with the others; any_errors_fatal and max_fail_percentage stop the whole run | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html |
| sup-dep-tools | After a half-done run, running the same playbook again is enough | wrong: the changed file is already right, so the handler is not notified and the service is not restarted | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_handlers.html |
| sup-dep-tools | A handler that was notified does not run on a host where a later task failed | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html |
| sup-dep-tools | In check mode, modules without support for it report nothing and do nothing | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html |
| sup-dep-tools | command runs every time unless creates or removes makes it skip | holds | https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/command_module.html |
| sup-dep-tools | Chef Infra Client runs every 30 minutes (1,800 seconds) by default; --why-run is the dry run | holds | https://docs.chef.io/client/19/reference/ctl_chef_client/ |
| sup-dep-tools | The Puppet agent runs every 30 minutes by default | holds | https://help.puppet.com/core/9/Content/PuppetCore/Markdown/agent.htm |
| sup-dep-tools | --noop is the Puppet dry run | holds | https://help.puppet.com/core/9/Content/PuppetCore/Markdown/agent.htm |
| sup-dep-tools | AWS-ApplyAnsiblePlaybooks runs playbooks from State Manager | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-ansible.html |
| sup-dep-tools | AWS-ApplyChefRecipes runs Chef recipes from State Manager | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-chef.html |
| sup-dep-tools | describe-association-executions and describe-association-execution-targets show failed runs | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-associations-history.html |
| sup-dep-tools | Jenkins shows why a build waits: agents offline or busy | holds | https://www.jenkins.io/doc/book/using/executor-starvation/ |
| sup-dep-tools | The CodeBuild plugin for Jenkins sends build jobs to CodeBuild | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/jenkins-plugin.html |
| sup-dep-compare | cdk drift runs CloudFormation drift detection | holds | https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-drift.html |
| sup-dep-compare | CodeDeploy in-place works only on EC2 and on-premises servers; blue/green on EC2, ECS and Lambda | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html |
| sup-dep-compare | Which role pulls the image: the execution role on Fargate, the instance role on EC2 | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html |
| sup-dep-compare | OpsWorks ended in May 2024, OpsWorks Stacks on May 26 (AWS's own list gives May 1 for all of them) | holds | https://aws.amazon.com/blogs/mt/seamlessly-off-board-from-aws-opsworks-stacks-by-detaching-resources/ |
| sup-dep-compare | AWS Proton shut down on October 7, 2026 | holds | https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html |
| sup-dep-compare | What Proton deployed keeps running | holds | https://aws.amazon.com/proton/ |
| sup-dep-compare | CodeCatalyst closed to new customers on November 7, 2025 | holds | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html |
| sup-dep-compare | CodeCatalyst: AWS points to GitLab Duo with Amazon Q | holds | https://docs.aws.amazon.com/codecatalyst/latest/userguide/migration.html |
| sup-dep-compare | App Runner closed to new customers on April 30, 2026; AWS points to ECS Express Mode | holds | https://aws.amazon.com/apprunner/ |
| sup-dep-compare | Cloud9 closed to new customers on July 25, 2024 | holds | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html |
| sup-dep-compare | CodeCommit is open to new customers again since November 2025 | holds | https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/ |
| sup-dep-compare | The CodeCommit pricing page still says it is closed | holds | https://aws.amazon.com/codecommit/pricing/ |
| sup-dep-compare | Beanstalk retired its last Amazon Linux 2 platforms on August 6, 2026 | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/relnotes/release-2026-08-06-al2-08-2026-retire.html |
| sup-dep-compare | Beanstalk Cluster Mode (September 17, 2026) runs on infrastructure backed by EKS | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/relnotes/release-2026-09-17-cluster-mode.html |
| sup-dep-compare | ECS Action Logs: July 21, 2026, and they show why a deployment changed state | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-ecs-action-logs/ |
| sup-dep-compare | ECS Action Logs: "check them early" when a task fails | misleading: they are opt-in, per cluster | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-ecs-action-logs/ |
| sup-dep-compare | ECS Action Logs for tasks, container instances and capacity providers: November 20, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ecs-action-logs-expanded-troubleshooting |
| sup-dep-compare | ECS deployment timeline in the console: September 21, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-ecs-console-deployment-observability/ |
| sup-dep-compare | ECS pause hooks: May 19, 2026, ContinueServiceDeployment, timeout of up to 14 days | holds | https://aws.amazon.com/about-aws/whats-new/2026/05/amazon-ecs-pause-continue-deployments/ |
| sup-dep-compare | ECS Early Success Criteria: September 4, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-ecs-deployments-early-success/ |
| sup-dep-compare | ECS agent connectivity events: August 24, 2026; ECS replaces the instance on Fargate and Managed Instances | holds | https://aws.amazon.com/about-aws/whats-new/2026/08/amazon-ecs-agent-connectivity-health |
| sup-dep-compare | EKS cluster events in EventBridge: December 14, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-eks-event-notifications-eventbridge/ |
| sup-dep-compare | EKS certificate authority rotation: a cluster's first CA lasts 10 years (later ones 5); EKS activates the new one by itself before the deadline | holds | https://docs.aws.amazon.com/eks/latest/userguide/certificate-authority-rotation.html |
| sup-dep-compare | CA rotation: only "self-managed worker nodes" and outside clients must trust the new CA first | wrong: managed node groups, Karpenter and hybrid nodes too | https://docs.aws.amazon.com/eks/latest/userguide/certificate-authority-rotation.html |
| sup-dep-compare | Beanstalk Deployments tab: March 12, 2026, step-by-step log during a deployment, Linux platforms | holds | https://aws.amazon.com/about-aws/whats-new/2026/03/elastic-beanstalk-deployments-tab/ |
| sup-dep-compare | AutoScalingInstanceRefresh update policy in CloudFormation: July 29, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/ec2-auto-scaling-instance-refresh-cloudformation |
| sup-dep-compare | Launch before terminate for a whole account: October 26, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/10/ec2-auto-scaling-launch-before-terminate/ |
| sup-dep-compare | StackSets progress: November 19, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudformation-stacksets-progress/ |
| sup-dep-compare | Default quota of 300,000 stacks per account and Region, up from 2,000: November 20, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudformation-stacks-per-account-quota/ |
| sup-dep-compare | CloudFormation stack alias: December 17, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/12/cloudformation-stack-aliases/ |
| sup-dep-compare | ECR can replicate deletions: November 16, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/replication-deletes-amazon-ecr |
| sup-dep-compare | Deleting an image "now deletes it at each destination too" | wrong: off by default, turned on for each replication rule | https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication-delete.html |
| sup-dep-compare | ECR global tokens: November 17, 2026, CreateBearerToken, 12 hours by default, as little as 5 minutes | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/global-authentication-amazon-ecr |
| sup-dep-compare | CodeBuild on Lambda MicroVMs: December 14, 2026, builds of up to 8 hours | holds | https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/ |
| sup-dep-compare | ALB access, connection and health check logs can go to CloudWatch Logs: July 23, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-cloudwatch-logs/ |
| sup-dep-compare | AWS DevOps Agent generally available: March 31, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available/ |
| sup-dep-compare | DevOps Agent release checks in preview: June 17, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/06/aws-devops-agent-release-management/ |
| sup-dep-terraform | use_lockfile = true locks with a .tflock object; the DynamoDB table is deprecated; both can be set during a move | holds | https://developer.hashicorp.com/terraform/language/backend/s3 |
| sup-dep-terraform | With S3 locking the role must also read, write and delete the lock file | holds | https://developer.hashicorp.com/terraform/language/backend/s3 |
| sup-dep-terraform | HashiCorp recommends bucket versioning | holds | https://developer.hashicorp.com/terraform/language/backend/s3 |
| sup-dep-terraform | init -migrate-state copies the state; -reconfigure does not | holds | https://developer.hashicorp.com/terraform/cli/commands/init |
| sup-dep-terraform | A removed block destroys the object unless destroy = false is set | holds | https://developer.hashicorp.com/terraform/language/block/removed |
| sup-dep-terraform | state rm forgets an object and leaves it running | holds | https://developer.hashicorp.com/terraform/cli/commands/state/rm |
| sup-dep-terraform | A moved block changes the address without replacing the object | holds | https://developer.hashicorp.com/terraform/language/modules/develop/refactoring |
| sup-dep-terraform | taint is deprecated, use -replace | holds | https://developer.hashicorp.com/terraform/cli/commands/taint |
| sup-dep-terraform | -target is for exceptional cases | holds | https://developer.hashicorp.com/terraform/cli/commands/plan |
| sup-dep-terraform | prevent_destroy makes the plan fail, but not when the resource block is removed | holds | https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle |
| sup-dep-terraform | A saved plan is refused when the state changed after it was made | holds | https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_local.go |
| sup-dep-terraform | terraform refresh is deprecated: it updates state without a look first | holds | https://developer.hashicorp.com/terraform/cli/commands/refresh |
| sup-dep-terraform | Import blocks since 1.5; plan -generate-config-out writes a first configuration | holds | https://developer.hashicorp.com/terraform/language/import/generating-configuration |
| sup-dep-terraform | Import each object to one address only | holds | https://developer.hashicorp.com/terraform/cli/commands/import |
| sup-dep-terraform | CLI workspaces are not for environments with separate credentials | holds | https://developer.hashicorp.com/terraform/cli/workspaces |
| sup-dep-terraform | HCP Terraform workspaces are something else: separate working directories | holds | https://developer.hashicorp.com/terraform/cli/workspaces |
| sup-dep-terraform | The error text "Error acquiring the state lock" with an "Error message" line and Lock Info | holds | https://github.com/hashicorp/terraform/blob/main/internal/command/clistate/state.go |
| sup-dep-terraform | init -upgrade changes provider versions on purpose | holds | https://developer.hashicorp.com/terraform/language/files/dependency-lock |
| sup-dep-terraform | Inline ingress blocks remove a hand-made rule; one resource per rule does not see it, and is what the provider recommends | holds | https://github.com/hashicorp/terraform-provider-aws/blob/main/website/docs/r/security_group.html.markdown |
| sup-dep-cfn | ROLLBACK_COMPLETE after a failed first create: only delete is possible | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html |
| sup-dep-cfn | Preserve successfully provisioned resources (--disable-rollback) does not work when an update replaces a resource | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html |
| sup-dep-cfn | --force-rollback skips every resource whose rollback failed | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html |
| sup-dep-cfn | DELETE_FAILED: remove the blocker, or delete again and retain the resource | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| sup-dep-cfn | Termination protection refuses the delete request itself | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html |
| sup-dep-cfn | A change set does not promise that the update will succeed | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html |
| sup-dep-cfn | DeletionPolicy: Delete, Retain, Snapshot, RetainExceptOnCreate | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html |
| sup-dep-cfn | Without UpdateReplacePolicy the replaced database and its data are deleted | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html |
| sup-dep-cfn | Once a stack policy is set, everything is protected unless it is allowed; it can be overridden for one update | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html |
| sup-dep-cfn | Drift statuses IN_SYNC, MODIFIED, DELETED, NOT_CHECKED; detection changes nothing | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html |
| sup-dep-cfn | Update nested stacks through the root stack | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html |
| sup-dep-cfn | With a service role, CloudFormation uses it for every later operation; giving it needs iam:PassRole | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-servicerole.html |
| sup-dep-cfn | A custom resource that never answers waits one hour by default; ServiceTimeout makes it shorter | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html |
| sup-dep-cfn | CreationPolicy: 1 signal within PT5M by default, at most 12 hours | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html |
| sup-dep-cfn | cfn-signal uses us-east-1 when no Region is given | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html |
| sup-dep-cfn | The ECS-optimized AMI has no helper scripts | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-helper-scripts-reference.html |
| sup-dep-cfn | WaitOnResourceSignals, PauseTime (PT5M, at most PT1H), MinSuccessfulInstancesPercent 100 | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html |
| sup-dep-cfn | Missing signals during a rollback: signal-resource, then continue the rollback | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| sup-dep-cfn | Self-managed StackSets need AWSCloudFormationStackSetAdministrationRole and AWSCloudFormationStackSetExecutionRole | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html |
| sup-dep-cfn | Failure tolerance is 0 by default; past it, the operation stops in that Region and skips the later ones | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_StackSetOperationPreferences.html |
| sup-dep-cfn | After a StackSet stops, "failed ones show OUTDATED" | misleading: the ones it never reached are OUTDATED too | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html |
| sup-dep-cfn | A StackSet operation can say SUCCEEDED although some accounts failed within the tolerance | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html |
| sup-dep-cfn | cdk bootstrap makes the CDKToolkit stack: bucket, ECR repository, IAM roles | holds | https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html |
| sup-dep-cfn | Without bootstrapping, the error asks whether the environment has been bootstrapped | holds | https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html |
| sup-dep-cfn | An export cannot be changed or removed while another stack imports it | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html |
| sup-dep-cfn | "Neither" cdk deploy --no-rollback nor cdk rollback works when a change replaces a resource | source does not say it: only --no-rollback fails, and the CLI asks for a rollback first | https://github.com/aws/aws-cdk-cli/blob/main/packages/aws-cdk/README.md |
| sup-dep-cfn | CloudTrail: invokedBy names the service that made the call | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html |
| sup-dep-cfn | ROLLBACK_FAILED: a failed create whose clean-up failed too; delete the stack | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html |
| sup-dep-cfn | Rollback triggers watch alarms during the operation and for a monitoring time after it (0 to 180 minutes) | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html |
| sup-dep-cfn | A rollback uses the UpdatePolicy from before the update | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html |
| sup-dep-cfn | A change set shows Replacement as True, False or Conditional | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ResourceChange.html |
| sup-dep-cfn | With preserve, an update puts a failed resource back to its last stable state and keeps the others | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html |
| sup-dep-cfn | A bucket with objects or a security group in use blocks the delete | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| sup-dep-cfn | describe-stack-events lists the newest event first | holds | https://docs.aws.amazon.com/cli/latest/reference/cloudformation/describe-stack-events.html |
| sup-dep-pipeline | A manual approval fails after 7 days by default | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html |
| sup-dep-pipeline | SUPERSEDED is the default mode | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html |
| sup-dep-pipeline | QUEUED, PARALLEL, stage rollback and branch or path filters need a V2 pipeline | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html |
| sup-dep-pipeline | Stage rollback goes to an execution that was successful in that stage, by hand or automatically | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html |
| sup-dep-pipeline | Retry only the failed actions, or the whole stage | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-retry.html |
| sup-dep-pipeline | Cross-account deployments need a customer managed KMS key for the artifacts | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html |
| sup-dep-pipeline | Turning off a transition stops changes from moving on | holds | https://docs.aws.amazon.com/codepipeline/latest/userguide/transitions.html |
| sup-dep-pipeline | If BUILD fails, POST_BUILD still runs; if INSTALL or PRE_BUILD fails, the build goes to the end | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/view-build-details-phases.html |
| sup-dep-pipeline | Privileged mode is needed to run the Docker daemon in a build (a separate CodeBuild Docker server is another way since May 2025) | holds | https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ProjectEnvironment.html |
| sup-dep-pipeline | "Cannot connect to the Docker daemon": turn on privileged mode and start the daemon in the install phase | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html |
| sup-dep-pipeline | A build in a VPC needs private subnets and a NAT gateway; it gets no public IP address | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html |
| sup-dep-pipeline | The CodeBuild agent runs the same build on your machine | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/use-codebuild-agent.html |
| sup-dep-pipeline | A running build can be paused and opened with Session Manager | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html |
| sup-dep-pipeline | The privileged-mode and toomanyrequests advice in the answers | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html |
| sup-dep-pipeline | "Each action can have its own timeout" | misleading: only a manual approval action can have one | https://docs.aws.amazon.com/codepipeline/latest/APIReference/API_ActionDeclaration.html |
| sup-dep-pipeline | list-action-executions gives error details for an action | holds | https://docs.aws.amazon.com/codepipeline/latest/APIReference/API_ActionExecutionResult.html |
| sup-dep-pipeline | retry-stage-execution --retry-mode takes FAILED_ACTIONS (or ALL_ACTIONS) | holds | https://docs.aws.amazon.com/cli/latest/reference/codepipeline/retry-stage-execution.html |
| sup-dep-pipeline | Buildspec phases: install, pre_build, build, post_build; variables can come from Parameter Store and Secrets Manager | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html |
| sup-dep-pipeline | Docker builds on the new Lambda MicroVM compute need privileged mode too | holds | https://docs.aws.amazon.com/codebuild/latest/userguide/lambda-microvm.html |
| sup-dep-codedeploy | ApplicationStop runs the scripts of the last revision that deployed successfully | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-codedeploy | No scripts on DownloadBundle, Install, BlockTraffic and AllowTraffic | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-codedeploy | Script timeout 3,600 seconds by default, which is also the limit for all scripts of one event | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-codedeploy | Lambda hooks: BeforeAllowTraffic, AllowTraffic, AfterAllowTraffic | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-codedeploy | A background process must have input and output redirected; a bare & can hang the deployment | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |
| sup-dep-codedeploy | AllAtOnce, HalfAtATime, OneAtATime; canary and linear for Lambda and ECS | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html |
| sup-dep-codedeploy | A deployment fails when the minimum of healthy hosts cannot be kept | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/instances-health.html |
| sup-dep-codedeploy | Blue/green on EC2 copies the Auto Scaling group or uses instances you start; if nobody reroutes before the wait time ends, it stops | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-create-blue-green.html |
| sup-dep-codedeploy | All events Skipped with HEALTH_CONSTRAINTS: agent not running or no network path | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |
| sup-dep-codedeploy | A failing ApplicationStop: fix the old script, or redeploy and ignore ApplicationStop failures | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |
| sup-dep-codedeploy | Existing files: fail, overwrite or retain | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |
| sup-dep-codedeploy | Script output is in codedeploy-agent-deployments.log | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html |
| sup-dep-codedeploy | systemctl status codedeploy-agent checks the agent | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent-operations-verify.html |
| sup-dep-codedeploy | list-deployment-instances works for EC2 (AWS now prefers BatchGetDeploymentTargets, which covers all platforms) | holds | https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_ListDeploymentInstances.html |
| sup-dep-codedeploy | In-place: the six hooks for blocking and allowing traffic run only with a load balancer | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-codedeploy | Canary 10 percent then 5 minutes, linear 10 percent every minute, for Lambda and for ECS | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html |
| sup-dep-codedeploy | A revision for EC2 is stored in S3 or GitHub | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/primary-components.html |
| sup-dep-codedeploy | The agent log is in /var/log/aws/codedeploy-agent/ | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html |
| sup-dep-codedeploy | ScriptFailed is the error code when a hook script fails | holds | https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_Diagnostics.html |
| sup-dep-beanstalk | A failed rolling deployment leaves finished batches on the new version and the others on the old one | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html |
| sup-dep-beanstalk | Immutable: new instances in a temporary Auto Scaling group; on failure the old ones are unchanged | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html |
| sup-dep-beanstalk | Traffic splitting sends a share of traffic to new instances for an evaluation time | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html |
| sup-dep-beanstalk | commands run before the app is extracted, container_commands after it and before it goes live; leader_only runs on one instance | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customize-containers-ec2.html |
| sup-dep-beanstalk | .platform/hooks/prebuild, predeploy and postdeploy | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-linux-extend.hooks.html |
| sup-dep-beanstalk | eb-engine.log, the last 100 lines or full logs | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.logging.html |
| sup-dep-beanstalk | Health statuses Ok, Warning, Degraded, Severe | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html |
| sup-dep-beanstalk | Blue/green is a swap of environment URLs | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html |
| sup-dep-beanstalk | Beanstalk Standard, and Beanstalk Cluster on EKS | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/GettingStarted.html |
| sup-dep-beanstalk | Changes made directly in EC2 or Auto Scaling can make later updates fail | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.html |
| sup-dep-ecs | The grace period ignores failing load balancer and container health checks after a task starts | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html |
| sup-dep-ecs | minimumHealthyPercent and maximumPercent are percents of the desired count | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html |
| sup-dep-ecs | The circuit breaker marks a deployment failed and can roll back to the last completed one | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html |
| sup-dep-ecs | Built-in blue/green since July 2025 | holds | https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-ecs-built-in-blue-green-deployments/ |
| sup-dep-ecs | Built-in linear and canary since October 2025 | holds | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/ |
| sup-dep-ecs | Built-in blue/green has a bake time and lifecycle hooks | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html |
| sup-dep-ecs | Stopped reasons: CannotPullContainerError, ResourceInitializationError, OutOfMemoryError | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-error-codes.html |
| sup-dep-ecs | Stopped tasks can be seen only for a limited time (one hour in the console) | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html |
| sup-dep-ecs | CannotStartContainerError: read the full error, then the container settings | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cannot-start-container.html |
| sup-dep-ecs | Exit code 137 is SIGKILL: memory, or no answer to the stop signal | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/docker-diags.html |
| sup-dep-ecs | ECS Exec works only for tasks started with it turned on | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html |
| sup-dep-ecs | The ECR token lasts 12 hours | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html |
| sup-dep-ecs | "no basic auth credentials": not logged in, expired, or another Region | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/common-errors-docker.html |
| sup-dep-ecs | Without NAT: endpoints for ecr.api and ecr.dkr, and an S3 gateway endpoint for the layers | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html |
| sup-dep-ecs | Images pushed before replication was set up "are not copied" | outdated: a replication backfill can copy them now | https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication-backfill.html |
| sup-dep-ecs | Pulling from another account also needs the repository policy | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html |
| sup-dep-ecs | Lifecycle policies delete old images by themselves | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html |
| sup-dep-ecs | Secrets go into the container only at start; a forced new deployment picks up the new value | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html |
| sup-dep-ecs | Service events such as "unable to place a task" | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html |
| sup-dep-ecs | Blue/green through CodeDeploy still works (AWS recommends the built-in one) | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html |
| sup-dep-ecs | ECR pull needs GetAuthorizationToken, BatchGetImage and GetDownloadUrlForLayer | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/instance_IAM_role.html |
| sup-dep-ecs | On EC2 the instance role pulls the image and sends the logs by default | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html |
| sup-dep-eks | maxSurge and maxUnavailable are 25 percent by default | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| sup-dep-eks | progressDeadlineSeconds is 600 by default; Kubernetes only reports a stalled Deployment and takes no other action | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| sup-dep-eks | Only a change to the pod template starts a rollout; scaling does not | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| sup-dep-eks | A readiness probe decides about traffic, a liveness probe about restarts | holds | https://kubernetes.io/docs/concepts/workloads/pods/probes/ |
| sup-dep-eks | CrashLoopBackOff: the container is restarted with growing delays | holds | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ |
| sup-dep-eks | helm rollback RELEASE REVISION | holds | https://helm.sh/docs/helm/helm_rollback/ |
| sup-dep-eks | The node role pulls from ECR, with AmazonEC2ContainerRegistryPullOnly | holds | https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html |
| sup-dep-eks | On Fargate the Pod execution role pulls the image | holds | https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html |
| sup-dep-eks | Access entries, or the older aws-auth ConfigMap | holds | https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html |
| sup-dep-eks | "You must be logged in to the server (Unauthorized)" means no access to the cluster | holds | https://repost.aws/knowledge-center/eks-api-server-unauthorized-error |
| sup-dep-eks | IRSA uses the cluster's OIDC provider | holds | https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html |
| sup-dep-eks | Pod Identity uses an agent and an association | holds | https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html |
| sup-dep-eks | 14 months of standard support, then 12 of extended support | holds | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html |
| sup-dep-eks | At the end of extended support EKS upgrades the control plane by itself, without notice (clusters that turned extended support off: at the end of standard support) | holds | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html |
| sup-dep-eks | One minor version at a time, and managed nodes must be on the cluster's version first | holds | https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html |
| sup-dep-eks | Upgrade insights find calls to APIs that the next version removes | holds | https://docs.aws.amazon.com/eks/latest/userguide/cluster-insights.html |
| sup-dep-eks | Rollback within 7 days to the previous minor version, managed node groups first, add-ons not included | holds | https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html |
| sup-dep-eks | Rollback is new since July 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-eks-version-rollback/ |
| sup-dep-eks | Node group updates: four phases, one node at a time by default, 15 minutes, PodEvictionFailure and NodeCreationFailure | holds | https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html |
| sup-dep-eks | A pod that tolerates every taint can block the drain | holds | https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html |
| sup-dep-eks | --force ignores the disruption budgets | holds | https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateNodegroupVersion.html |
| sup-dep-eks | A cluster that EKS upgraded at the end of extended support cannot be rolled back | holds | https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html |
| sup-dep-lambda | Timeout: 3 seconds by default, 1,800 seconds (30 minutes) at most (Lambda Managed Instances allow longer for async work) | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html |
| sup-dep-lambda | The 30-minute limit is new since November 19, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ |
| sup-dep-lambda | 50 MB zip upload, 250 MB unzipped with layers, 10 GB image | holds | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| sup-dep-lambda | Up to 5 layers, extracted into /opt | holds | https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html |
| sup-dep-lambda | A version is immutable; $LATEST is the one you can edit | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html |
| sup-dep-lambda | A weighted alias points to at most two versions | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html |
| sup-dep-lambda | ExecutedVersion in the response says which version ran | holds | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html |
| sup-dep-lambda | The version is in the log stream name | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html |
| sup-dep-lambda | 1,000 concurrent executions per Region by default; new accounts can start lower | holds | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| sup-dep-lambda | Reserved concurrency sets a share aside and is also the cap | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html |
| sup-dep-lambda | Provisioned concurrency keeps environments ready | holds | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html |
| sup-dep-lambda | SAM shifts an alias with CodeDeploy: Canary10Percent5Minutes, test hooks, alarms | holds | https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html |
| sup-dep-lambda | Wrong handler name or missing dependency: import errors | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-deployment.html |
| sup-dep-lambda | Native code must match the processor architecture | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html |
| sup-dep-lambda | "For example with the X-Ray SDK" to see each downstream call | outdated: maintenance mode since February 25, 2026, AWS recommends OpenTelemetry | https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html |
| sup-dep-lambda | REST API integration timeout 29 seconds; Regional and private APIs can ask for more | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html |
| sup-dep-lambda | HTTP API integration timeout 30 seconds, fixed | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html |
| sup-dep-lambda | 502 when a REST proxy response is not statusCode plus a string body | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html |
| sup-dep-lambda | The body must be a string | holds | https://repost.aws/knowledge-center/malformed-502-api-gateway |
| sup-dep-lambda | HTTP APIs with format 2.0 can work without statusCode | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html |
| sup-dep-lambda | Lambda Web Functions since October 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/10/aws-lambda-web-functions/ |
| sup-dep-lambda | ConcurrentExecutions reaches the account or reserved limit, then Lambda throttles | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html |
| sup-dep-lambda | The execution role needs permission to write logs | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html |
| sup-dep-lambda | API Gateway: "403 is access or a missing route" | misleading: a missing route in an HTTP API gives 404 Not Found | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html |
| sup-dep-lambda | Execution logs and the Test feature for "the stage" | misleading: REST APIs only | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html |
| sup-dep-lambda | An integration timeout gives 504 for REST APIs and HTTP APIs | holds | https://repost.aws/knowledge-center/api-gateway-504-errors |
| sup-dep-iam | SCPs, RCPs, boundaries and session policies only limit, they never grant | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html |
| sup-dep-iam | For another account, both sides must allow the call | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html |
| sup-dep-iam | "How many layers have to agree": identity policy, bucket policy and key policy | misleading: in one account an allow in the identity policy or the bucket policy is enough | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html |
| sup-dep-iam | iam:PassRole is a permission, so CloudTrail has no PassRole event | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html |
| sup-dep-iam | IAM changes take a short time to reach everywhere | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot.html |
| sup-dep-iam | Client.InternalError at launch: the Auto Scaling service-linked role may not use the KMS key | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-instancelaunchfailure.html |
| sup-dep-iam | decode-authorization-message explains EC2's encoded message | holds | https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html |
| sup-dep-iam | The policy simulator tests a policy (its result can differ from the live one) | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html |
| sup-dep-iam | A KMS key policy must allow use directly, or let IAM policies do it; grants also work | holds | https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html |
| sup-dep-iam | Event history: 90 days of management events in each Region | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html |
| sup-dep-iam | The console hides read-only events by default | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html |
| sup-dep-iam | Events arrive within minutes (about 5 on average) | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html |
| sup-dep-iam | Data events are recorded only with "a trail or event data store" | outdated: CloudTrail Lake closed to new customers on May 31, 2026 | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html |
| sup-dep-iam | lookup-events takes AttributeKey=EventName | holds | https://docs.aws.amazon.com/cli/latest/reference/cloudtrail/lookup-events.html |
| sup-dep-iam | decode-authorization-message takes --encoded-message | holds | https://docs.aws.amazon.com/cli/latest/reference/sts/decode-authorization-message.html |
| sup-dep-iam | A failed call in CloudTrail has errorCode and errorMessage | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-record-contents.html |
| sup-dep-ssm | Default Host Management Configuration needs IMDSv2 and a recent agent, and is set per Region | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html |
| sup-dep-ssm | Error threshold: one more failure than allowed stops new sends; running ones finish | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html |
| sup-dep-ssm | Session Manager needs no SSH keys, inbound ports or bastion host | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html |
| sup-dep-ssm | Parameter types String, StringList and SecureString | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html |
| sup-dep-ssm | Too many reads give ThrottlingException; higher throughput can be turned on | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html |
| sup-dep-ssm | Public parameters give the latest AMI IDs | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-public-parameters-ami.html |
| sup-dep-ssm | AWSCURRENT, AWSPENDING, AWSPREVIOUS | holds | https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html |
| sup-dep-ssm | A rotation function must reach the database and the Secrets Manager endpoint | holds | https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot_rotation.html |
| sup-dep-ssm | describe-secret shows rotation, last rotation date and version labels | holds | https://docs.aws.amazon.com/cli/latest/reference/secretsmanager/describe-secret.html |
| sup-dep-asg | EC2 status checks are the default; load balancer checks are off until you add them | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html |
| sup-dep-asg | Grace period: 300 seconds in the console, 0 from the CLI or an SDK | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html |
| sup-dep-asg | A missing iam:PassRole fails the call that creates or updates the group | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-launch-template-permissions.html |
| sup-dep-asg | Suspend ReplaceUnhealthy to keep a failing instance | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html |
| sup-dep-asg | An instance in Standby gets no health checks | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html |
| sup-dep-asg | Instance refresh keeps 90 percent healthy by default | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-instance-refresh-default-values.html |
| sup-dep-asg | Cancelling an instance refresh rolls nothing back | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/cancel-instance-refresh.html |
| sup-dep-asg | Auto rollback needs a desired configuration and a numbered launch template version, not $Latest or $Default | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html |
| sup-dep-asg | Checkpoints pause the refresh after a share of the instances | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html |
| sup-dep-asg | A missing or deregistered AMI stops new launches | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-ami.html |
| sup-dep-asg | Running instances are not affected when their AMI is deregistered | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/deregister-ami.html |
| sup-dep-asg | An AMI belongs to one Region; a copy in another Region is a new AMI | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html |
| sup-dep-asg | A group can use a fixed launch template version, $Latest or $Default | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-launch-template-permissions.html |
| sup-dep-asg | Client.InternalError at launch comes from an encrypted volume the group may not use | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-instancelaunchfailure.html |
| sup-dep-elb | Defaults: every 30 seconds, 5-second timeout, 2 failures, code 200, path / | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| sup-dep-elb | "5 passes in a row to become healthy" | misleading: only for a target that was unhealthy, a new target needs one pass | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| sup-dep-elb | Target.FailedHealthChecks: the connection failed (or the answer was malformed); this is on the check-target-health page, not on the linked one | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/check-target-health.html |
| sup-dep-elb | The state unused: not registered, no listener rule, zone not enabled, or instance stopped | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/check-target-health.html |
| sup-dep-elb | Health checks send the target's private IP as Host header and ELB-HealthChecker/2.0 as User-Agent; this is on the troubleshooting page, not on the linked one | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| sup-dep-elb | 502: connection reset or closed, unreadable response, headers over 32 K, Lambda errors or a response over 1 MB | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| sup-dep-elb | 503: no registered targets, or none in use; unhealthy targets alone do not cause it | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| sup-dep-elb | 504: no answer before the idle timeout, or no connection within 10 seconds | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| sup-dep-elb | Idle timeout 60 seconds by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html |
| sup-dep-elb | HTTPCode_ELB_5XX_Count is the load balancer, HTTPCode_Target_5XX_Count the targets | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| sup-dep-elb | Access logs are off by default; target_status_code is - when no target answered | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html |
| sup-dep-elb | Deregistration delay 300 seconds by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html |
| sup-dep-elb | Reason codes Elb.InitialHealthChecking, Target.ResponseCodeMismatch, Target.Timeout, Target.NotRegistered, Target.DeregistrationInProgress | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| sup-dep-elb | TargetConnectionErrorCount counts failed connections to targets | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| sup-dep-elb | A target that is being removed gets no new requests | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html |
| sup-dep-scenarios | "Check X" always means that the customer sends the output | misleading: Support tools can read resource metadata, and since December 22, 2026 also metadata of Kubernetes objects in an open case | https://docs.aws.amazon.com/eks/latest/userguide/support-metadata-access.html |
| sup-dep-scenarios | Support's own role reads metadata, not customer data | holds | https://docs.aws.amazon.com/awssupport/latest/user/using-service-linked-roles-sup.html |
| sup-dep-scenarios | Card 13: "CloudFormation cannot update a stack when a custom-named resource requires replacing" | holds | https://repost.aws/knowledge-center/cloudformation-custom-name |
| sup-dep-scenarios | Card 22 points to cards 17 to 19 for ECS stopped reasons | contradiction: they are cards 19 to 21 in this text | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html |
| sup-dep-scenarios | Card 30: "no matches for kind" after an upgrade means a removed API version | holds | https://kubernetes.io/docs/reference/using-api/deprecation-guide/ |
| sup-dep-scenarios | Card 30: EKS does not upgrade add-ons by itself | holds | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html |
| sup-dep-scenarios | Card 37: "run the same playbook again with --limit" | wrong in the half-done case: the service is not restarted | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_handlers.html |
| sup-dep-scenarios | Card 39: the app's keep-alive must be longer than the idle timeout | holds | https://repost.aws/knowledge-center/elb-alb-troubleshoot-502-errors |
| sup-dep-scenarios | Card 44: a CodeDeploy deployment can be stopped with a rollback | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-stop.html |
| sup-dep-patterns | P2: with preserve, dependent resources are not updated and the stack is UPDATE_FAILED | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html |
| sup-dep-patterns | P6: --rollback-on-failure in Helm 4, --atomic before | holds | https://helm.sh/docs/helm/helm_upgrade/ |
| sup-dep-patterns | P7: pending-install, pending-upgrade, pending-rollback | holds | https://helm.sh/docs/helm/helm_status/ |
| sup-dep-patterns | P11: the third stack "was not deployed if it depends on the second" | wrong: after a failure the CDK CLI skips every waiting stack | https://github.com/aws/aws-cdk-cli/blob/main/packages/@aws-cdk/toolkit-lib/lib/api/work-graph/work-graph.ts |
| sup-dep-patterns | P12: the pre-traffic hook runs before any shift, the post-traffic hook after all of it | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html |
| sup-dep-patterns | P15: only the failed accounts "show OUTDATED" | misleading: the ones never reached are OUTDATED too | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html |
| sup-dep-patterns | I5: a re-pushed tag does not change a running deployment | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html |

## What was covered

- The whole file was read at least three times. All 19 technical sections were checked, the core sections twice. No section was left out.
- All 30 AWS CLI commands in the text, with the options it names, were looked up in the AWS CLI reference. All of them exist.
- A script compared every number that has a unit (seconds, days, percent, MB and so on) with the pages that the same section links to. All are there, or on another page listed in the table.
- The technical links of the text were opened. All work, apart from the MySQL and Terraform Registry pages below.
- Thin on purpose: sup-dep-map and sup-dep-lp. They are mostly about the job, the interviews and personal stories, so only their few technical statements were checked.

## Could not check, and why

- MySQL manual page on implicit commit: the site refuses automated reading (403). The claim was checked on the PostgreSQL wiki instead.
- Terraform Registry pages: they need JavaScript. The provider's source and docs on GitHub were used.
- The employer's job postings, its interview loop page and its Leadership Principles page, and the candidate accounts: not opened, for privacy. So the quotes of the principles, the list of what the postings ask for and the counts of accounts are unchecked.
- Release-history pages for CloudFormation, ALB, Elastic Beanstalk, App Runner and AWS Support: not found (404). Dates come from AWS What's New and from the pages themselves.
- That helm rollback clears a stuck release: the Helm docs do not cover it, and the text says so.
- The state a failed EKS node group update leaves behind: the docs do not say, and the text says so.
- The end date of OpsWorks Stacks: AWS gives May 26, 2024 in its blog and May 1, 2024 in its list of retired services. The text uses the first.
- Nothing was run in a real AWS account, and there is no Ansible on this machine. So the handler findings rest on the Ansible docs.
