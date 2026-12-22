// Quiz questions, primary topic CodePipeline, CodeBuild, CodeDeploy and Beanstalk. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cicd-01",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Deployments fail at ApplicationStop. The new revision has a fixed stop script, yet they still fail. Why?",
    "o": [
      "ApplicationStop runs the script from the last successfully deployed revision, which is still broken",
      "CodeDeploy caches scripts for 24 hours",
      "The new revision was never uploaded to S3",
      "ApplicationStop runs after ApplicationStart"
    ],
    "a": [
      0
    ],
    "e": "ApplicationStop runs before the new revision is downloaded, so it uses the AppSpec file and scripts of the previous successful revision. Fix the script on the instances, or redeploy with the option to ignore ApplicationStop failures.",
    "w": [
      "",
      "There is no such cache. The order of events explains it.",
      "Then the failure would come later, at DownloadBundle.",
      "ApplicationStop is the first event of an in-place deployment."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html",
    "from": [
      "support-deploy:cicd-01"
    ]
  },
  {
    "id": "cicd-02",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CodeDeploy deployment to EC2 shows no lifecycle events at all on the instances, then fails. What do you check first?",
    "o": [
      "Whether the CodeDeploy agent is installed and running on the instances",
      "Whether the AppSpec file has a ValidateService hook",
      "Whether the load balancer uses HTTPS",
      "Whether the deployment configuration is AllAtOnce"
    ],
    "a": [
      0
    ],
    "e": "On EC2 and on-premises servers, the agent asks CodeDeploy for work and runs the hooks. If it is stopped, missing, or cannot reach CodeDeploy and S3, no event ever starts. Check `sudo systemctl status codedeploy-agent` and the agent log.",
    "w": [
      "",
      "A missing hook does not stop the other events from running.",
      "The listener protocol does not decide whether events start on the instance.",
      "The configuration decides how many instances deploy at once, not whether events start."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/codedeploy-agent-operations-verify.html",
    "from": [
      "support-deploy:cicd-02"
    ]
  },
  {
    "id": "cicd-03",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CodeDeploy deployment to 10 EC2 instances uses HalfAtATime, and instances start failing. When does the whole deployment fail?",
    "o": [
      "When failures mean the minimum number of healthy hosts can no longer be met",
      "As soon as the first instance fails",
      "Only when all 10 instances fail",
      "Never. It always finishes and lists the failures at the end"
    ],
    "a": [
      0
    ],
    "e": "Each deployment configuration sets a minimum number of healthy hosts. HalfAtATime needs at least half of the instances to succeed. When failures make that impossible, the deployment fails, and with automatic rollback on, CodeDeploy deploys the last good revision.",
    "w": [
      "",
      "That is closer to OneAtATime, which fails as soon as any instance but the last one fails.",
      "It fails earlier, once the minimum can no longer be met.",
      "CodeDeploy stops the deployment once the minimum cannot be met."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html",
    "from": [
      "support-deploy:cicd-03"
    ]
  },
  {
    "id": "cicd-04",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "CodeDeploy rolled back a failed deployment automatically. What did it actually do?",
    "o": [
      "Started a new deployment of the last known good revision, with a new deployment ID",
      "Restored the instances from snapshots",
      "Undid each lifecycle event in reverse order",
      "Stopped the instances"
    ],
    "a": [
      0
    ],
    "e": "A CodeDeploy rollback redeploys the last good revision as a new deployment, with its own ID and its own lifecycle events. Its hooks can fail too, so read its events if the rollback itself fails.",
    "w": [
      "",
      "CodeDeploy does not snapshot instances.",
      "There is no reverse order. The old revision goes through the normal events.",
      "Stopping instances would be an outage, not a rollback."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html",
    "from": [
      "support-deploy:cicd-04"
    ]
  },
  {
    "id": "cicd-05",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "After a CodeBuild project was put in a VPC, its builds time out downloading packages from the internet. The project uses public subnets. What is wrong?",
    "o": [
      "A build in a VPC needs private subnets with a route to a NAT gateway. Public subnets do not give it internet access",
      "CodeBuild cannot run in a VPC",
      "The project needs privileged mode",
      "The buildspec must list the subnets"
    ],
    "a": [
      0
    ],
    "e": "A build in a VPC gets no public IP address, so a public subnet with an internet gateway does not help. Use private subnets that route to a NAT gateway, or VPC endpoints for the AWS services the build calls.",
    "w": [
      "",
      "CodeBuild supports VPCs, for example to reach a private database during tests.",
      "Privileged mode lets a build run Docker. It does not give network access.",
      "Subnets are project settings, not buildspec settings."
    ],
    "s": "https://docs.aws.amazon.com/codebuild/latest/userguide/vpc-support.html",
    "from": [
      "support-deploy:cicd-05"
    ]
  },
  {
    "id": "cicd-06",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CodeBuild project that runs `docker build` fails with \"Cannot connect to the Docker daemon\". What fixes it?",
    "o": [
      "Turn on privileged mode in the project's environment",
      "Give the build more memory",
      "Run the build in a VPC",
      "Add a post_build phase"
    ],
    "a": [
      0
    ],
    "e": "Building Docker images in CodeBuild needs privileged mode, which lets the build run the Docker daemon. Without it, docker commands find no daemon.",
    "w": [
      "",
      "More memory does not start a daemon.",
      "Network settings do not affect the local Docker daemon.",
      "Phases decide when commands run, not whether Docker works."
    ],
    "s": "https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html",
    "from": [
      "support-deploy:cicd-06"
    ]
  },
  {
    "id": "cicd-07",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A pipeline waits at a manual approval action, and nobody responds. What happens?",
    "o": [
      "After 7 days the action fails, and so does that pipeline execution",
      "It waits forever",
      "It approves itself after 24 hours",
      "The pipeline is deleted"
    ],
    "a": [
      0
    ],
    "e": "An approval action with no response within 7 days fails. When someone is ready to approve, retry the stage or release a new change.",
    "w": [
      "",
      "It does not wait forever. It times out after 7 days.",
      "Nothing is ever approved automatically.",
      "A timeout never deletes a pipeline."
    ],
    "s": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html",
    "from": [
      "support-deploy:cicd-07"
    ]
  },
  {
    "id": "cicd-08",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A pipeline runs in SUPERSEDED mode. Two commits arrive while a deploy stage is busy. What happens?",
    "o": [
      "The newer execution replaces the older one that is waiting to enter the stage, so only the newer change goes on",
      "Both run in parallel",
      "Both wait in a queue and run in order",
      "Both fail"
    ],
    "a": [
      0
    ],
    "e": "In SUPERSEDED mode, a newer execution can overtake an older one that is waiting, and the older one stops as superseded. QUEUED runs executions one after another, and PARALLEL runs them at the same time.",
    "w": [
      "",
      "That is PARALLEL mode.",
      "That is QUEUED mode.",
      "Superseding does not fail the newer execution."
    ],
    "s": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html",
    "from": [
      "support-deploy:cicd-08"
    ]
  },
  {
    "id": "cicd-09",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which Elastic Beanstalk deployment policy leaves the old instances untouched if the new version fails its health checks?",
    "o": [
      "Immutable",
      "All at once",
      "Rolling",
      "Rolling with additional batch"
    ],
    "a": [
      0
    ],
    "e": "An immutable deployment launches new instances in a temporary Auto Scaling group. If they fail health checks, Beanstalk terminates them, and the original instances keep serving. Traffic splitting gives the same protection while it tests the new version on part of the traffic.",
    "w": [
      "",
      "All at once updates every instance, with downtime if the version is bad.",
      "Rolling leaves finished batches on the new version.",
      "This keeps capacity full, but finished batches still run the new version after a failure."
    ],
    "s": "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html",
    "from": [
      "support-deploy:cicd-09"
    ]
  }
]);
