# Fact check: CodePipeline, CodeBuild and CodeDeploy (2026-12-22)

One agent opened each page the drafts cited in this area and tried to refute each claim. A reference such as 06:46 means draft section 06, line 46, before the fixes. The fixes were applied, sometimes reworded, after the facts in dispute were read again on the live page. See `research/19-deployment-interview-guide-2026-12-22.md`.

Files are in drafts/sections/. Nothing edited. All 31 cited URLs in my area checked.

1. PROBLEMS

1. 17-sup-dep-patterns.html:47 (P12) | "A CloudWatch alarm or a test hook failed during the canary" | WRONG | Lambda BeforeAllowTraffic runs "before traffic is shifted", AfterAllowTraffic "after all traffic is shifted", so no hook runs at 10 percent, https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html | "A CloudWatch alarm fired during the canary, so CodeDeploy moved the alias back, and only 10 percent of traffic saw the new version for a few minutes."

2. 17-sup-dep-patterns.html:14 (P1), 08-sup-dep-codedeploy.html:49 and :86 | "the other 5 still run the old one" | WRONG (leaves out the failed instance) | rollback may be needed "if an application has gotten into an unknown state", https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html | "The 5 that finished run the new revision. The one that failed may be half done: its app may be stopped or partly installed. The rest still run the old one."

3. 08-sup-dep-codedeploy.html:70 | "Start long-running processes in the background" | WRONG (incomplete) | "You cannot simply add an ampersand (&) ... Doing so can leave the deployment in a pending state for up to the default one-hour deployment lifecycle event timeout period", https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html | "Start long-running processes in the background, with output and input redirected: script.sh > /dev/null 2> /dev/null < /dev/null &"

4. 08-sup-dep-codedeploy.html:59 and 16-sup-dep-scenarios.html:56 | "sudo service codedeploy-agent status" | OUTDATED | cited page now says "systemctl status codedeploy-agent", https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent-operations-verify.html | "sudo systemctl status codedeploy-agent"

5. 08-sup-dep-codedeploy.html:34 | "Each hook script has a timeout of at most one hour" | WRONG (imprecise) | "The default is 3600 seconds (1 hour)"; one hour is the maximum "for each deployment lifecycle event", counting "all scripts" in it, hooks page | "A script's timeout is 3,600 seconds (one hour) by default. One hour is also the limit for all scripts in one lifecycle event together."

6. 07-sup-dep-pipeline.html:16 | "Execution modes (type V2 pipelines): SUPERSEDED (the default" | WRONG (SUPERSEDED is not V2 only) | SUPERSEDED: "This is the default." QUEUED and PARALLEL: "This requires pipeline type V2.", https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html | "Execution modes: SUPERSEDED (the default, and the only mode in V1; a newer execution can replace an older one waiting to enter a stage). V2 adds QUEUED (one at a time, in order) and PARALLEL."

7. 16-sup-dep-scenarios.html:80-86 (S8) | checks for "traffic never moved" skip the reroute setting | WRONG (misses the first check) | replacement instances "are not registered with the specified load balancers and target groups unless you manually reroute traffic ... the deployment status is changed to Stopped", https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-create-blue-green.html (cited in S8) | New first step: "The deployment group's traffic setting. If traffic must be rerouted by hand, nothing moves until someone does it, and the deployment stops when the wait time ends."

8. 08-sup-dep-codedeploy.html:51 | "CodeDeploy starts replacement instances" | WRONG (one of two options) | "Manually provision instances: ... You must create the instances before you start the deployment.", same page | "Blue/green on EC2: the new instances come from a copy of your Auto Scaling group that CodeDeploy makes, or from instances you start first."

9. 07-sup-dep-pipeline.html:51 | "build images are Linux" | WRONG | environment types include "WINDOWS_SERVER_2022_CONTAINER" and "MAC_ARM", https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ProjectEnvironment.html | "Most build images are Linux, where Utils.js and utils.js are different files."

10. 08-sup-dep-codedeploy.html:67 | "Instances stay pending, or the deployment times out before any event runs" | UNSUPPORTED (misses the documented symptom) | "If all lifecycle events of an EC2 or on-premises deployment are skipped, you might receive an error similar to ... (Error code: HEALTH_CONSTRAINTS)"; first cause listed: agent not installed or running, troubleshooting-deployments.html | "All lifecycle events show Skipped and the deployment fails with HEALTH_CONSTRAINTS, or instances wait until it times out."

11. 03-sup-dep-basics.html:29 | whitepaper welcome.html | URL BROKEN | redirects to the generic https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/devops-guidance.html | Use https://aws.amazon.com/devops/continuous-delivery/: "The difference between continuous delivery and continuous deployment is the presence of a manual approval to update to production." L12 is right. Same dead link at 03:62 and 16:329 (outside my area).

12. 01-sup-dep.html:20 | whitepaper deployment-methods.html | URL BROKEN | same redirect | Use https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html: "traffic can be routed back to the original instances as long as they have not been terminated". Text: "Blue/green keeps the old fleet whole, so while it exists, a rollback only moves traffic back."

13. 07-sup-dep-pipeline.html:35 | actions-retry.html | URL BROKEN | redirects to the guide's front page | Use https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-retry.html.

14. 07-sup-dep-pipeline.html:60 | view-build-details.html#view-build-details-phases | URL WRONG PAGE | anchor does not exist | Use https://docs.aws.amazon.com/codebuild/latest/userguide/view-build-details-phases.html.

Minor:
- 07:49, 07:66, 16:36 Docker daemon: AWS also says "You'll also need to start the Docker daemon inside your container", https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html. Add: "AWS also says to start the Docker daemon in the install phase."
- 17:64 (I4) "fixed by pulling from ECR": AWS also gives "Use a Docker Hub private registry"; the Knowledge Center says to log in with Docker Hub credentials, https://repost.aws/knowledge-center/codebuild-docker-pull-image-error. Suggest: "fixed by pulling from ECR or by logging in to Docker Hub."
- 04:48 blue/green "The original servers still carry the traffic": in ECS and Lambda canary or linear, part of the traffic has already moved. Suggest: "The originals are still there, so traffic stays on them or moves back to them."

2. OPEN QUESTIONS

Q1. Yes. "If no response is submitted within seven days, the action is marked as "Failed."" https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html

Q2. "You can roll back a stage to an execution that was successful in that stage ... The rolled back operation will result in a new execution. The target pipeline execution chosen for rollback is used to retrieve source revisions and variables." https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html. Needs an earlier successful execution in that stage ("auto-rollback only after there is a successful pipeline execution in the pipeline stage", stage-rollback-auto.html). Not for source stages. "For pipelines in PARALLEL mode, stage rollback is not available" (concepts-how-it-works.html). Manual and automatic are both V2 only: "Rollback for pipeline stages | Not supported | Supported" (V1 | V2), https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html. L18 is right.

Q3. SUPERSEDED: default, V1 and V2, "Executions are only superseded in between stages". QUEUED: "processed one by one in the order that they are queued", V2. PARALLEL: "run simultaneously and independently of one another", V2 (concepts-how-it-works.html).

Q4. Yes. The diagram on view-build-details-phases.html sends BUILD to POST_BUILD on SUCCEEDED or FAILED. A failure in INSTALL or PRE_BUILD skips to FINALIZING, so post_build does not run then. Text: "The UPLOAD_ARTIFACTS phase is always attempted, even if the BUILD phase fails." Add to 07:40: "If build fails, post_build still runs. If install or pre_build fails, the build skips to the end."

Q5. "You cannot use the internet gateway instead ... because CodeBuild does not support assigning Elastic IP addresses to the network interfaces that it creates"; "choose private subnets only". https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html

Q6. Privileged mode "Enables running the Docker daemon inside a Docker container" (API_ProjectEnvironment). Docker daemon error: "Possible cause: You are not running your build in privileged mode" (CodeBuild troubleshooting.html). toomanyrequests: "the Docker Hub pull limit has been reached. Recommended solution: Use a Docker Hub private registry, or obtain your image from Amazon ECR" (same page). The Knowledge Center adds docker login with credentials from Secrets Manager (403 to WebFetch; loaded with curl).

Q7. "pause a running build and then use AWS Systems Manager Session Manager to connect to the build container", "insert the codebuild-breakpoint command", resume with codebuild-resume, "Enable session connection" must be on, "not available in Windows environments" (https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html). Local agent: "run CodeBuild builds on a local machine" (https://docs.aws.amazon.com/codebuild/latest/userguide/use-codebuild-agent.html).

Q8. ApplicationStop: "scripts used for this deployment lifecycle event are from the previous successfully deployed application revision"; it does not run on the first deployment (hooks page). Ignore option: "Don't fail the deployment to an instance if this lifecycle event on the instance fails" or --ignore-application-stop-failures (troubleshooting-deployments.html). Timeout: problem 5. Log paths match deployments-view-logs.html. Minimum healthy hosts: "It fails deployments if the number of healthy instances falls below the minimum" (instances-health.html). Rollback: "technically new deployments, with new deployment IDs" (deployments-rollback-and-redeploy.html). Blue/green originals: after the reroute they run BeforeBlockTraffic, BlockTraffic, AfterBlockTraffic (hooks page), then are terminated after the wait or kept (deployment-groups-create-blue-green.html). AllowTraffic: no scripts; blue/green failures there with no log cause are "typically due to incorrectly configured health checks in Elastic Load Balancing" (troubleshooting-deployments.html).

Q9. Without a load balancer: ApplicationStop, DownloadBundle, BeforeInstall, Install, AfterInstall, ApplicationStart, ValidateService. With one: BeforeBlockTraffic, BlockTraffic, AfterBlockTraffic first; BeforeAllowTraffic, AllowTraffic, AfterAllowTraffic last; "apply only if you specify a Classic Load Balancer, Application Load Balancer, or Network Load Balancer" (hooks page). 08:22-33 and Q25 are right.

3. CONFIRMED

About 110 claims confirmed, including 01:21, 39-41; 03:12; 04:7, 45-47, 49; 19 Q1, Q2, Q14, Q24, Q25, Q26, Q40; S1 to S7 apart from the items above; P9.

Cited URLs that load and support their claims (27 of 31):
CodePipeline: concepts-how-it-works, approvals, stage-rollback, troubleshooting, pipelines-create-cross-account, transitions, pipelines-stop, pipelines-triggers. dtconsole: troubleshooting-connections. CodeBuild: build-spec-ref, vpc-support, troubleshooting, use-codebuild-agent, session-manager. CodeDeploy: welcome, primary-components, reference-appspec-file-structure-hooks, deployment-configurations, instances-health, deployments-rollback-and-redeploy, deployment-groups-create-blue-green, deployments-view-logs, getting-started-create-iam-instance-profile, troubleshooting-deployments, troubleshooting-ec2-instances, error-codes, codedeploy-agent-operations-verify (loads, but shows the newer command).

Not checked: an old PDF of the whitepaper at d1.awsstatic.com (outside the allowed domains).
