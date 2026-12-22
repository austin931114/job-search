// Quiz questions, primary topic Deployment basics and the recruiter's questions. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dep-01",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Staging passed. The team then builds the same commit again for production, and production fails in a way staging never showed. Which practice would have prevented this?",
    "o": [
      "Build the artifact once, and deploy that same artifact to staging and then to production",
      "Run the production build on a bigger build server",
      "Deploy to production first, so staging can confirm it",
      "Tag every image latest, so both environments match"
    ],
    "a": [
      0
    ],
    "e": "A second build of the same commit can pick up different dependency versions or a newer base image. Promoting one tested artifact means production runs exactly what staging tested. Tag images with the commit ID or deploy by digest, and make tags immutable in ECR so a tag cannot be pushed twice.",
    "w": [
      "",
      "The size of the build server does not change what goes into the build.",
      "That defeats the purpose of staging, which is to find problems before production.",
      "A moving tag makes it worse: servers that pull at different times can get different images."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html",
    "from": [
      "support-deploy:dep-01"
    ]
  },
  {
    "id": "dep-02",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Which deployment strategy sends a small share of real traffic to the new version first, and moves the rest only if alarms stay quiet?",
    "o": [
      "Canary",
      "All at once",
      "Rolling",
      "Blue/green with a single full cutover"
    ],
    "a": [
      0
    ],
    "e": "A canary deployment exposes a small share of traffic to the new version for a set time, then shifts the rest. CodeDeploy offers canary configurations for Lambda and ECS, such as 10 percent for 5 minutes and then the rest, and can roll back when a CloudWatch alarm fires.",
    "w": [
      "",
      "All at once updates every target together, so a bad version reaches every user.",
      "Rolling updates servers in batches. Each finished batch takes its full share of traffic, with no small test share first.",
      "A single cutover moves all traffic in one step. The canary variant is the one that moves a small share first."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html",
    "from": [
      "support-deploy:dep-02"
    ]
  },
  {
    "id": "dep-03",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A release changes the format of data that the service writes. Why can rolling back that release break the service?",
    "o": [
      "The old version may not be able to read data that the new version wrote",
      "A rollback always deletes the database",
      "A rollback is impossible once a deployment has finished",
      "Old versions cannot run on new servers"
    ],
    "a": [
      0
    ],
    "e": "Rolling back code does not roll back data. The Amazon Builders' Library describes a two-phase deployment: first deploy a version that can read the new format but still writes the old one, then deploy the version that writes the new format. After phase one, every version you might roll back to can read what is stored.",
    "w": [
      "",
      "A rollback does not touch the database. That is exactly why data in the new format stays behind.",
      "You can roll back after a deployment finishes by deploying the previous version again.",
      "Server age is not the problem. Data compatibility is."
    ],
    "s": "https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/",
    "from": [
      "support-deploy:dep-03"
    ]
  },
  {
    "id": "dep-04",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A release must rename a database column that the current code still uses. Which plan keeps a rollback safe?",
    "o": [
      "Add the new column, write to both, move reads to the new one, and drop the old column in a later release",
      "Rename the column in the same release as the code change",
      "Drop the old column first, then deploy the new code",
      "Stop all servers, rename the column, and start them again"
    ],
    "a": [
      0
    ],
    "e": "This is expand and contract. First add what the new code needs while keeping what the old code needs, so both versions work during the deploy and after a rollback. Remove the old column only when no version that needs it can be deployed again.",
    "w": [
      "",
      "Servers still on the old code during the deploy, or after a rollback, fail because their column is gone.",
      "The old code breaks at once, before the new code is out.",
      "That causes downtime, and a rollback after the rename still breaks."
    ],
    "s": "https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/",
    "from": [
      "support-deploy:dep-04"
    ]
  },
  {
    "id": "dep-05",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A team wants to turn a new feature on for a few users, and off again in seconds, without a deployment. What fits?",
    "o": [
      "A feature flag, for example in AWS AppConfig",
      "A new Lambda version for each user",
      "A CloudFormation stack policy",
      "A blue/green deployment for every change of the setting"
    ],
    "a": [
      0
    ],
    "e": "A feature flag changes behavior without deploying code. AWS AppConfig delivers flags and other configuration gradually, and can roll a change back when a CloudWatch alarm fires. A flag change is still a change, so it can break production too.",
    "w": [
      "",
      "Versions are for code. One version per user would be slow and hard to manage.",
      "A stack policy protects stack resources during updates. It does not switch features.",
      "A deployment for each setting change is the slow path that a flag avoids."
    ],
    "s": "https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html",
    "from": [
      "support-deploy:dep-05"
    ]
  },
  {
    "id": "dep-06",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "What is the main advantage of an immutable deployment over updating servers in place?",
    "o": [
      "New servers start from a known image, so none carries leftovers from earlier changes, and the old servers stay available until the new ones are healthy",
      "It needs fewer servers during the deployment",
      "It needs no health checks",
      "It updates every server at the same moment"
    ],
    "a": [
      0
    ],
    "e": "Immutable infrastructure replaces servers instead of changing them. Every server matches its image, which removes configuration drift, and going back means returning to the old servers. The cost is extra capacity during the deployment.",
    "w": [
      "",
      "It needs more capacity, not less, because new servers run beside the old ones for a while.",
      "Health checks decide when the new servers can take traffic.",
      "That describes all at once. Immutable is about replacing servers, not about timing."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_tracking_change_management_immutable_infrastructure.html",
    "from": [
      "support-deploy:dep-06"
    ]
  },
  {
    "id": "dep-07",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Production broke right after a deployment, and the cause is not known yet. What is usually the first move?",
    "o": [
      "Roll back to the last version that worked, then find the cause",
      "Debug in production until the cause is found",
      "Deploy a guessed fix at once",
      "Wait to see whether the errors stop"
    ],
    "a": [
      0
    ],
    "e": "Restoring service comes first. When the deployment is the likely cause, a rollback is the fastest path to a known good state. Rolling forward with a fix makes sense when the fix is small, tested and faster, or when a rollback is unsafe because of data changes.",
    "w": [
      "",
      "Customers stay down while you debug.",
      "An untested fix can make things worse.",
      "Waiting is not a mitigation."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_plan_for_unsucessful_changes.html",
    "from": [
      "support-deploy:dep-07"
    ]
  }
]);
