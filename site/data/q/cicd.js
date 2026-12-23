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
      "ApplicationStop runs the script of the last successfully deployed revision",
      "CodeDeploy caches hook scripts on the instances for 24 hours after a deployment",
      "The new revision was never uploaded to S3, and the agent found no bundle there",
      "ApplicationStop runs after ApplicationStart, and stops the new version instead"
    ],
    "a": [
      0
    ],
    "e": "ApplicationStop runs before the new revision is downloaded, so it uses the AppSpec file and scripts of the previous successful revision. Fix the script on the instances, or redeploy with the option to ignore ApplicationStop failures.",
    "w": [
      "",
      "There is no such cache. The order of events explains it.",
      "Then the failure would come later, at DownloadBundle.",
      "ApplicationStop runs before ApplicationStart, and even before the new revision is downloaded."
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
      "Whether the CodeDeploy agent is installed and running",
      "Whether the AppSpec file in the revision has a ValidateService hook",
      "Whether the load balancer in front of the instances uses an HTTPS listener",
      "Whether the deployment configuration is AllAtOnce or OneAtATime"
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
      "Started a new deployment of the last known good revision",
      "Restored the instances from snapshots taken before the deployment",
      "Undid the lifecycle events one by one, in reverse order",
      "Stopped the failed instances and left the others alone"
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
      "The build needs private subnets with a route to a NAT gateway",
      "CodeBuild does not support VPCs and needs the network that AWS manages",
      "The project needs privileged mode before its builds can open connections",
      "The buildspec must list the public subnets that the build should use"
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
      "Give the build more memory by choosing a larger compute type",
      "Run the build in a VPC that has a route to the internet",
      "Move the `docker build` command to the `post_build` phase"
    ],
    "a": [
      0
    ],
    "e": "Privileged mode lets the build run a Docker daemon in its own container. Without it, docker commands find no daemon. A dedicated Docker server for the project is another way to build images.",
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
    "q": "An AWS CodePipeline execution waits at a manual approval action, and nobody responds. What happens?",
    "o": [
      "By default, the action and the execution fail after 7 days",
      "The action goes on waiting, with no limit on how long it takes",
      "The action approves itself after 24 hours, and the pipeline goes on",
      "The pipeline is disabled, and an administrator has to turn it on again"
    ],
    "a": [
      0
    ],
    "e": "An approval action with no response fails after 7 days. That is the default, and each action can have its own timeout, from 5 minutes to 60 days. When someone is ready to approve, retry the stage or release a new change.",
    "w": [
      "",
      "It does not wait forever. It times out, by default after 7 days.",
      "Nothing is ever approved automatically.",
      "The timeout fails that one execution. The pipeline stays on, and a new change can start it again."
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
      "The newer execution replaces the older one waiting for the stage",
      "Both executions enter the stage at once and run in parallel",
      "Both executions wait in a queue and enter the stage one after the other",
      "The newer execution fails, and the older one goes on through the stage"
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
  },
  {
    "id": "cicd-10",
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
    "q": "A pipeline with a GitHub source, through a connection, runs on every push. The customer wants it to run only when files under `app/` change. `get-pipeline` shows `pipelineType: V1`. What do you suggest?",
    "o": [
      "Move the pipeline to the V2 type, then add a push trigger that filters on the file path `app/**`",
      "Set the source action's BranchName to `app`, so that only that folder starts the pipeline",
      "Add a manual approval as the first stage, and reject the executions that do not touch `app/`",
      "Change the execution mode to QUEUED, so that pushes outside `app/` are skipped"
    ],
    "a": [
      0
    ],
    "e": "Triggers that filter on branches, Git tags, pull requests or file paths work only in V2 pipelines, with a source that uses a connection. V2 is also billed differently, by action-execution minutes, so AWS offers a script that estimates the cost of the move. Once triggers filter branches, the source action's BranchName is used only when someone starts the pipeline by hand.",
    "w": [
      "",
      "BranchName names a Git branch, not a folder.",
      "That still starts the pipeline on every push, and leaves a person to reject the extra runs.",
      "QUEUED changes how executions wait for each other. It skips nothing, and it also needs V2."
    ],
    "s": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipeline-types-planning.html",
    "from": [
      "support-deploy:cicd-10"
    ]
  },
  {
    "id": "cicd-11",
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
    "q": "A CodeBuild variable `STAGE` is set in the buildspec, in the project, and again in a `start-build` call. Which value does the build see?",
    "o": [
      "The value from the `start-build` call",
      "The value in the project",
      "The value in the buildspec",
      "None of them: the build fails because the name is set twice"
    ],
    "a": [
      0
    ],
    "e": "The start-build call has the highest precedence, then the project, then the buildspec. So a variable that looks wrong in the build may come from an override in whatever started it, such as a pipeline action. Names that start with CODEBUILD_ are reserved for CodeBuild's own variables.",
    "w": [
      "",
      "The project's value is overridden by the start-build call.",
      "The buildspec has the lowest precedence of the three.",
      "Setting a name in several places is allowed. One value wins."
    ],
    "s": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html",
    "from": [
      "support-deploy:cicd-11"
    ]
  },
  {
    "id": "cicd-12",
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
    "q": "A customer's Elastic Beanstalk environment runs on a platform branch that was retired a month ago. What is true?",
    "o": [
      "It keeps running, but it gets no more security updates, and the branch is no longer offered for new environments",
      "Beanstalk stopped the environment on the retirement date",
      "Beanstalk moved the environment to the newest platform branch by itself",
      "Nothing changes until the next major version of the platform"
    ],
    "a": [
      0
    ],
    "e": "A retired branch gets no updates or technical support, and the console no longer offers it. Existing environments keep running. AWS gives their owners a grace period of 90 days from the retirement date, and even after it Beanstalk does not delete anything. The CLI, EB CLI and API still show the branch. Suggest moving to a supported branch, tested in a cloned environment, with a blue/green URL swap.",
    "w": [
      "",
      "Beanstalk does not stop or delete environments on a retired branch.",
      "The customer has to move the environment. Beanstalk does not change the branch by itself.",
      "Retirement takes effect on its date: no more updates from then on."
    ],
    "s": "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html",
    "from": [
      "support-deploy:cicd-12"
    ]
  }
]);
