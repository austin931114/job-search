// Quiz questions, primary topic Deployment basics and the three core questions. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dep-01",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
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
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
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
  },
  {
    "id": "dep-08",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A bad commit was merged to main and deployed. Teammates have already pulled main. What is the safest way to undo it in Git?",
    "o": [
      "git revert the commit, then let the pipeline deploy the result",
      "git reset --hard to the commit before it, then force-push",
      "Delete main and create it again",
      "git commit --amend the bad commit"
    ],
    "a": [
      0
    ],
    "e": "git revert records a new commit that reverses the earlier one, so history stays the same and everyone's copy still matches. To stop the harm fast, roll back the deployment first, then revert the code so the next build does not bring the bug back.",
    "w": [
      "",
      "That rewrites history teammates already have. Git's documentation warns against resetting commits you have given to others.",
      "That destroys history and breaks everyone's copy.",
      "Amend rewrites the last commit, which also changes history, and the bad commit may not be the last one."
    ],
    "s": "https://git-scm.com/docs/git-revert",
    "from": [
      "support-deploy:dep-08"
    ]
  },
  {
    "id": "dep-09",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Dockerfile ends with ENTRYPOINT node server.js, in shell form. What happens when ECS stops the task?",
    "o": [
      "The app never receives SIGTERM, so after the stop timeout ECS sends SIGKILL and the container exits with code 137",
      "The app stops at once with exit code 0",
      "ECS cannot start the task",
      "The container restarts instead of stopping"
    ],
    "a": [
      0
    ],
    "e": "Shell form runs the command through /bin/sh -c, which does not pass signals on, so the app is not PID 1 and never gets SIGTERM. ECS waits for the stop timeout, 30 seconds by default, then sends SIGKILL. Use exec form: ENTRYPOINT [\"node\", \"server.js\"].",
    "w": [
      "",
      "That needs the app to receive and handle SIGTERM.",
      "Shell form starts fine. The problem shows only when the task stops.",
      "A stopped task is not restarted. The service may start a new task in its place."
    ],
    "s": "https://docs.docker.com/reference/dockerfile/",
    "from": [
      "support-deploy:dep-09"
    ]
  },
  {
    "id": "dep-10",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "In Amazon's own deployment pipelines, what is a one-box stage?",
    "o": [
      "The first step of a production wave: the change goes to one machine or container that serves a small share of the requests",
      "A test environment that runs on one large server",
      "A deployment that replaces every server at once",
      "A manual approval before production"
    ],
    "a": [
      0
    ],
    "e": "Each production wave starts with a one-box stage, which typically serves at most about ten percent of the requests in its Region or Availability Zone. Alarms watch it during a bake time, and the pipeline rolls back by itself if they fire.",
    "w": [
      "",
      "Pre-production stages (alpha, beta, gamma) do the testing. One-box is in production.",
      "That is the opposite: one-box limits how many requests see a new change.",
      "One-box is automatic. It does not wait for a person."
    ],
    "s": "https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments",
    "from": [
      "support-deploy:dep-10"
    ]
  },
  {
    "id": "dep-11",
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
    "q": "A customer starting a new container web app asks whether to use AWS App Runner. What should you know?",
    "o": [
      "App Runner has been closed to new customers since April 30, 2026, and AWS points them to Amazon ECS Express Mode",
      "App Runner is AWS's newest container service",
      "App Runner was shut down for all customers in 2024",
      "App Runner now runs only Lambda functions"
    ],
    "a": [
      0
    ],
    "e": "AWS closed App Runner to new customers on April 30, 2026. Existing customers can keep using it and creating services. AWS recommends Amazon ECS Express Mode instead.",
    "w": [
      "",
      "It is in maintenance: no new features are planned.",
      "It still runs for existing customers. OpsWorks is the deployment service that ended in 2024.",
      "It runs containers, not Lambda functions."
    ],
    "s": "https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html",
    "from": [
      "support-deploy:dep-11"
    ]
  },
  {
    "id": "dep-12",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A release changed the database schema, and the previous version cannot read the new rows. Errors are rising. What does Well-Architected say about rolling back here?",
    "o": [
      "Rolling forward with a fix can be safer, because the change altered data that a rollback cannot cleanly reverse",
      "Always roll back first, whatever happened to the data",
      "Restore last night's database backup, then roll back",
      "Wait for the next scheduled release"
    ],
    "a": [
      0
    ],
    "e": "OPS04-BP02: not every failure calls for a rollback. Rolling forward with a fix can be safer when a change altered persistent state that a rollback cannot cleanly reverse. Decide the path and what triggers it in advance, and test it.",
    "w": [
      "",
      "Rolling back the code does not roll back the data, and the old version cannot read the new rows.",
      "That loses every write since the backup. It is a last resort, not the first step.",
      "Waiting leaves users hurt."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp02.html",
    "from": [
      "support-deploy:dep-12"
    ]
  },
  {
    "id": "dep-13",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "How does Well-Architected suggest you prove that a rollback works?",
    "o": [
      "Run roll forward, roll back, and roll forward again",
      "Keep the rollback steps in a document that has been reviewed",
      "Check that the previous artifact is still in the repository",
      "Ask the team to confirm that they know the steps"
    ],
    "a": [
      0
    ],
    "e": "OPS04-BP02 says to confirm recovery regularly by running roll forward, rollback and roll forward again. A rollback that has not run recently is unproven, so treat it as a risk.",
    "w": [
      "",
      "A rollback that is documented but never run is the classic trap: it can fail when you need it.",
      "The old artifact is needed, but having it does not prove the steps work.",
      "Knowing the steps is not the same as having run them."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp02.html",
    "from": [
      "support-deploy:dep-13"
    ]
  },
  {
    "id": "dep-14",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A post-incident timeline records incident start, detection, engagement, mitigation and resolution. Which one marks the moment customer impact was stopped or reduced?",
    "o": [
      "Mitigation",
      "Detection",
      "Engagement",
      "Resolution"
    ],
    "a": [
      0
    ],
    "e": "In OPS07-BP01, mitigation marks when customer impact was halted or reduced, and resolution marks when the incident was fully resolved. Add every deployment and configuration change to the same timeline.",
    "w": [
      "",
      "Detection is when an alarm or a person first noticed the impact.",
      "Engagement is when the right responders were involved.",
      "Resolution is when the incident was fully resolved, which can come later."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
    "from": [
      "support-deploy:dep-14"
    ]
  },
  {
    "id": "dep-15",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An Ansible task fails on 3 of 50 servers. With the default settings, what happens next?",
    "o": [
      "Ansible stops running tasks on those 3 servers and carries on with the other 47",
      "Ansible stops the whole run on all 50 servers",
      "Ansible retries the failed task until it passes",
      "Ansible rolls back what it changed on the 3 servers"
    ],
    "a": [
      0
    ],
    "e": "By default, when a task fails on a host, Ansible stops executing on that host and continues on the others. The run ends with some servers done and some half done. any_errors_fatal or max_fail_percentage stop the whole run instead. Ansible does not roll back.",
    "w": [
      "",
      "That needs any_errors_fatal, or a max_fail_percentage that the failures go over.",
      "Ansible retries a task only when the task asks for it, with retries and until.",
      "Ansible has no rollback. Fix the cause and run the playbook again."
    ],
    "s": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html",
    "from": [
      "support-deploy:dep-15"
    ]
  },
  {
    "id": "dep-16",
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
    "q": "Which command shows what Puppet would change on a server, without changing anything?",
    "o": [
      "puppet agent --test --noop",
      "puppet agent --test",
      "chef-client --why-run",
      "ansible-playbook site.yml --check"
    ],
    "a": [
      0
    ],
    "e": "--noop is Puppet's dry run, and --test runs the agent once in the foreground. chef-client --why-run is the same idea for Chef, and --check is Ansible's check mode.",
    "w": [
      "",
      "Without --noop, the agent applies the changes.",
      "That is Chef's dry run, not Puppet's.",
      "That is Ansible's dry run, not Puppet's."
    ],
    "s": "https://help.puppet.com/core/9/Content/PuppetCore/Markdown/agent.htm",
    "from": [
      "support-deploy:dep-16"
    ]
  }
]);
