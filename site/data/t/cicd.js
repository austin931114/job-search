// Term cards, primary topic CodePipeline, CodeBuild, CodeDeploy and Beanstalk. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "codepipeline",
    "term": "CodePipeline",
    "topic": "cicd",
    "match": [
      "CodePipeline",
      "pipeline execution",
      "pipeline executions"
    ],
    "short": "AWS's service that runs a release process as stages, such as source, build, test and deploy.",
    "more": "Each stage holds actions. Executions move through the stages, and the execution mode decides what happens when a new change arrives during a run.",
    "ex": "Source from GitHub, build in CodeBuild, deploy with CodeDeploy.",
    "vs": "CodeBuild runs one build. CodePipeline connects the steps.",
    "test": "For a stuck pipeline, find the action in progress. It is often an approval or a long deployment.",
    "see": [
      "codebuild",
      "codedeploy",
      "manual-approval"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:codepipeline"
    ]
  },
  {
    "id": "codebuild",
    "term": "CodeBuild",
    "topic": "cicd",
    "match": [
      "CodeBuild",
      "buildspec",
      "buildspec.yml"
    ],
    "short": "AWS's managed build service. It runs your build commands in a fresh container.",
    "more": "The buildspec lists commands by phase: install, pre_build, build and post_build. The build log shows which phase failed.",
    "ex": "Run the tests and `docker build`, then push the image to ECR.",
    "vs": "CodeDeploy deploys. CodeBuild builds and tests.",
    "test": "If it passes locally and fails in CodeBuild, compare versions, variables, network, permissions and Docker settings.",
    "see": [
      "codepipeline",
      "privileged-mode"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:codebuild"
    ]
  },
  {
    "id": "privileged-mode",
    "term": "Privileged mode",
    "topic": "cicd",
    "match": [
      "privileged mode"
    ],
    "short": "A CodeBuild setting that lets a build run the Docker daemon, needed to build Docker images.",
    "more": "Without it, docker commands fail with \"Cannot connect to the Docker daemon\".",
    "ex": "A project that builds images and pushes them to ECR.",
    "vs": "The service role controls AWS permissions. Privileged mode controls what the build container may do.",
    "test": "It is the fix for \"Cannot connect to the Docker daemon\" in CodeBuild.",
    "see": [
      "codebuild"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:privileged-mode"
    ]
  },
  {
    "id": "manual-approval",
    "term": "Manual approval action",
    "topic": "cicd",
    "match": [
      "manual approval",
      "approval action"
    ],
    "short": "A pipeline step that waits for a person to approve or reject.",
    "more": "If nobody responds within 7 days, the action fails.",
    "ex": "A manager approves the release to production.",
    "vs": "Continuous deployment has no manual approval before production.",
    "test": "A stuck pipeline is often an approval nobody saw.",
    "see": [
      "codepipeline",
      "ci-cd"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:manual-approval"
    ]
  },
  {
    "id": "codedeploy",
    "term": "CodeDeploy",
    "topic": "cicd",
    "match": [
      "CodeDeploy"
    ],
    "short": "AWS's service that deploys an application to EC2 or on-premises servers, to Lambda, or to ECS.",
    "more": "It runs a deployment through lifecycle events, following a deployment configuration, and can roll back on failure or when a CloudWatch alarm fires.",
    "ex": "An in-place deployment to an Auto Scaling group, half of the instances at a time.",
    "vs": "CodePipeline orchestrates the release. CodeDeploy does the deployment step.",
    "test": "A rollback is a new deployment of the last good revision.",
    "see": [
      "appspec",
      "lifecycle-event",
      "deployment-group",
      "codedeploy-agent"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:codedeploy"
    ]
  },
  {
    "id": "appspec",
    "term": "AppSpec file",
    "topic": "cicd",
    "match": [
      "AppSpec",
      "appspec.yml",
      "AppSpec file"
    ],
    "short": "The file in a CodeDeploy revision that says where to copy files and which scripts to run at each lifecycle event.",
    "more": "For EC2 it is appspec.yml at the root of the revision. For Lambda and ECS it names what to deploy, plus optional test hooks.",
    "ex": "A hooks section that runs scripts/start.sh at ApplicationStart.",
    "vs": "A buildspec is CodeBuild's file.",
    "test": "A hook script's exit code and timeout decide whether its event fails.",
    "see": [
      "lifecycle-event",
      "codedeploy"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:appspec"
    ]
  },
  {
    "id": "lifecycle-event",
    "term": "Lifecycle event",
    "topic": "cicd",
    "match": [
      "lifecycle event",
      "lifecycle events",
      "lifecycle event hooks"
    ],
    "short": "One step of a CodeDeploy deployment, such as ApplicationStop, BeforeInstall or ValidateService, where your scripts can run.",
    "more": "The deployment's page shows which event failed on each instance. The script's output is in the agent's deployment log.",
    "ex": "ValidateService fails because the app is not ready yet.",
    "vs": "An Auto Scaling lifecycle hook pauses an instance launch or termination, a different feature.",
    "test": "ApplicationStop uses the scripts of the last successful revision.",
    "see": [
      "appspec",
      "application-stop"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:lifecycle-event"
    ]
  },
  {
    "id": "application-stop",
    "term": "ApplicationStop",
    "topic": "cicd",
    "match": [
      "ApplicationStop"
    ],
    "short": "The first lifecycle event of an in-place CodeDeploy deployment. It stops the running app.",
    "more": "It runs before the new revision is downloaded, so it uses the scripts of the last successful revision.",
    "ex": "A broken stop script fails every deployment until it is fixed on the instances.",
    "vs": "ApplicationStart runs the new revision's start script.",
    "test": "Fix it on the instances, or redeploy with the option to ignore ApplicationStop failures.",
    "see": [
      "lifecycle-event"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:application-stop"
    ]
  },
  {
    "id": "deployment-group",
    "term": "Deployment group",
    "topic": "cicd",
    "match": [
      "deployment group",
      "deployment groups"
    ],
    "short": "The set of targets a CodeDeploy deployment goes to, with its settings.",
    "more": "For EC2, targets are chosen by tags or by Auto Scaling group. The group also holds the deployment configuration, load balancer, alarms and rollback settings.",
    "ex": "prod-web: instances tagged env=prod, HalfAtATime, automatic rollback on failure.",
    "vs": "An Auto Scaling group launches instances. A deployment group deploys to them.",
    "test": "If no instances are in the group, check the tag filters.",
    "see": [
      "codedeploy",
      "deployment-config"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:deployment-group"
    ]
  },
  {
    "id": "deployment-config",
    "term": "Deployment configuration",
    "topic": "cicd",
    "match": [
      "deployment configuration",
      "deployment configurations",
      "minimum healthy hosts"
    ],
    "short": "The CodeDeploy rule for how fast to deploy, and how many failures to accept.",
    "more": "For EC2: OneAtATime, HalfAtATime, AllAtOnce, or a custom minimum of healthy hosts. For Lambda and ECS: canary, linear, or all at once traffic shifting.",
    "ex": "HalfAtATime on 10 instances needs at least 5 to succeed.",
    "vs": "CodePipeline execution modes decide how pipeline runs wait for each other.",
    "test": "The deployment fails when the minimum number of healthy hosts can no longer be met.",
    "see": [
      "deployment-group",
      "canary-deployment"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:deployment-config"
    ]
  },
  {
    "id": "codedeploy-agent",
    "term": "CodeDeploy agent",
    "topic": "cicd",
    "match": [
      "CodeDeploy agent",
      "codedeploy-agent"
    ],
    "short": "Software on each EC2 or on-premises server that asks CodeDeploy for work and runs the deployment there.",
    "more": "If it is stopped, missing, or cannot reach CodeDeploy and S3, no lifecycle event starts. Its logs are under /var/log/aws/codedeploy-agent/.",
    "ex": "`sudo systemctl status codedeploy-agent`",
    "vs": "Lambda and ECS deployments need no agent.",
    "test": "When a deployment never starts on an instance, check the agent first.",
    "see": [
      "codedeploy",
      "instance-profile"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:codedeploy-agent"
    ]
  },
  {
    "id": "beanstalk",
    "term": "Elastic Beanstalk",
    "topic": "cicd",
    "match": [
      "Elastic Beanstalk",
      "Beanstalk"
    ],
    "short": "A service that runs a web app for you: you upload the code, and it creates and manages the servers, scaling and load balancer.",
    "more": "It manages its resources through CloudFormation. Change settings through Beanstalk, not directly in EC2, or later updates can fail.",
    "ex": "A Node.js app deployed with the rolling policy.",
    "vs": "ECS and EKS run containers you define. Beanstalk hides more of the setup.",
    "test": "For a failed deployment, read the environment's events, then eb-engine.log.",
    "see": [
      "ebextensions",
      "enhanced-health",
      "immutable-deployment"
    ],
    "topics": [
      "cicd",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:beanstalk"
    ]
  },
  {
    "id": "ebextensions",
    "term": ".ebextensions",
    "topic": "cicd",
    "match": [
      ".ebextensions",
      "container_commands",
      "leader_only"
    ],
    "short": "Configuration files in a Beanstalk app bundle that set options and run commands during a deployment.",
    "more": "commands run before the app is extracted. container_commands run after it is extracted and before it goes live. leader_only runs a command on one instance only.",
    "ex": "A database migration in container_commands with `leader_only: true`.",
    "vs": "Platform hooks in .platform/hooks are scripts that run at set points on newer platforms.",
    "test": "A failing command stops the deployment on that instance.",
    "see": [
      "beanstalk"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:ebextensions"
    ]
  },
  {
    "id": "enhanced-health",
    "term": "Enhanced health",
    "topic": "cicd",
    "match": [
      "enhanced health"
    ],
    "short": "Beanstalk's health reporting, which rates the environment and each instance and says why.",
    "more": "Statuses include OK, Warning, Degraded and Severe, plus Info, Pending, Unknown and Suspended, with causes such as the share of requests failing with 5xx errors. Suspended means Beanstalk stopped watching, for example because it can't use its service role.",
    "ex": "Severe: 30 percent of requests are failing with 5xx errors.",
    "vs": "Basic health uses fewer signals and gives less detail.",
    "test": "Read the causes it lists before the logs.",
    "see": [
      "beanstalk",
      "health-check"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:enhanced-health"
    ]
  },
  {
    "id": "pipeline-type",
    "term": "Pipeline type (V1 and V2)",
    "topic": "cicd",
    "match": [
      "pipeline type",
      "V2 pipeline",
      "V1 pipeline",
      "pipelineType"
    ],
    "short": "Each CodePipeline pipeline is type V1 or V2. Only V2 has trigger filters, pipeline-level variables, the QUEUED and PARALLEL modes and stage rollback.",
    "more": "Trigger filters start a V2 pipeline only for chosen branches, Git tags, pull requests or file paths, with a source that uses a connection. V2 is billed by action-execution minutes. A V1 pipeline can be moved to V2.",
    "ex": "`aws codepipeline get-pipeline --name NAME` shows `pipelineType: V1`.",
    "vs": "The execution mode (SUPERSEDED, QUEUED or PARALLEL) decides how runs wait for each other. The type decides which features exist.",
    "test": "A customer wants a feature that their pipeline doesn't offer: check the type first.",
    "see": [
      "codepipeline"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:pipeline-type"
    ]
  },
  {
    "id": "platform-branch",
    "term": "Platform branch (Elastic Beanstalk)",
    "topic": "cicd",
    "match": [
      "platform branch",
      "platform branches",
      "retired platform"
    ],
    "short": "A line of Beanstalk platform versions for one language version on one operating system, such as Node.js 22 on Amazon Linux 2023.",
    "more": "When a part of it reaches its end of life, Beanstalk retires the branch: no more updates or support, and no new environments. Existing environments keep running, and the CLI and API still show the branch.",
    "ex": "The last Amazon Linux 2 branches retired on August 6, 2026.",
    "vs": "A platform version is one release within a branch. Managed platform updates move an environment to newer versions of the same branch, not to another branch.",
    "test": "Move off a retired branch with a new environment on a supported branch and a blue/green URL swap. A clone stays on the old branch.",
    "see": [
      "beanstalk"
    ],
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:platform-branch"
    ]
  }
]);
