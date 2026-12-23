// Term cards, primary topic Deployment basics and the three core questions. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ci-cd",
    "term": "CI/CD",
    "topic": "deploy",
    "match": [
      "CI/CD",
      "continuous integration",
      "continuous delivery",
      "continuous deployment"
    ],
    "short": "Continuous integration and continuous delivery: every change is built and tested automatically, and can be released at any time.",
    "more": "Continuous delivery stops before production for a person to approve. Continuous deployment releases every change that passes, with no person in between.",
    "ex": "A pull request runs tests. A merge to main deploys to staging. A published release deploys to production.",
    "vs": "Continuous delivery keeps a human approval before production. Continuous deployment does not.",
    "test": "Know who presses the button in each: that is the difference interviewers ask about.",
    "see": [
      "build-artifact",
      "codepipeline",
      "manual-approval"
    ],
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
    "from": [
      "support-deploy:ci-cd"
    ]
  },
  {
    "id": "build-artifact",
    "term": "Artifact",
    "topic": "deploy",
    "match": [
      "artifact",
      "artifacts",
      "build artifact"
    ],
    "short": "The output of a build that gets deployed, such as a zip file or a container image.",
    "more": "Build it once and promote the same artifact from staging to production, so production runs exactly what was tested.",
    "ex": "A container image tagged with the commit ID and pushed to ECR.",
    "vs": "Source code is the input of a build. The artifact is its output.",
    "test": "Two builds of the same commit can differ, because dependencies can change between builds.",
    "see": [
      "container-image",
      "ci-cd"
    ],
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
    "from": [
      "support-deploy:build-artifact"
    ]
  },
  {
    "id": "blue-green",
    "term": "Blue/green deployment",
    "topic": "deploy",
    "match": [
      "blue/green",
      "blue/green deployment",
      "blue/green deployments"
    ],
    "short": "Run the new version on a full second environment, then move traffic to it. Going back means moving traffic back.",
    "more": "It needs double capacity for a while. The database is usually shared, so the data must work with both versions.",
    "ex": "CodeDeploy starts replacement instances, moves the load balancer to them, and keeps the originals for a set time.",
    "vs": "Canary moves a small share of traffic first. Blue/green can move all of it at once, or in steps.",
    "test": "Fast rollback, as long as the old environment still exists and the data still fits it.",
    "see": [
      "canary-deployment",
      "rolling-deployment",
      "codedeploy"
    ],
    "topics": [
      "deploy",
      "web"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:blue-green"
    ]
  },
  {
    "id": "canary-deployment",
    "term": "Canary deployment",
    "topic": "deploy",
    "match": [
      "canary deployment",
      "canary release",
      "canary"
    ],
    "short": "Send a small share of real traffic to the new version first, and move the rest only if alarms stay quiet.",
    "more": "CodeDeploy offers canary settings for Lambda and ECS, such as 10 percent for 5 minutes, then the rest. Since October 2025, ECS also has canary and linear deployments built in, with no CodeDeploy needed.",
    "ex": "Canary10Percent5Minutes on a Lambda alias.",
    "vs": "Linear moves traffic in equal steps. All at once moves it in one step.",
    "test": "A canary that rolls back by itself is the safety net working, not a broken process.",
    "see": [
      "blue-green",
      "traffic-shifting",
      "cloudwatch"
    ],
    "topics": [
      "deploy",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "devops": "more",
      "solutions": "more"
    },
    "from": [
      "support-deploy:canary-deployment"
    ]
  },
  {
    "id": "rolling-deployment",
    "term": "Rolling deployment",
    "topic": "deploy",
    "match": [
      "rolling deployment",
      "rolling deployments",
      "rolling update",
      "rolling updates"
    ],
    "short": "Update servers or tasks in batches, so part of the fleet keeps serving.",
    "more": "If it fails halfway, the finished batches run the new version and the rest run the old one. Capacity drops during the update unless extra instances are added.",
    "ex": "An ECS service replaces tasks a few at a time, within its minimum healthy and maximum percent settings.",
    "vs": "An immutable deployment starts new servers instead of changing existing ones.",
    "test": "For a partial failure question, say what is mixed and how you get back to one version.",
    "see": [
      "immutable-deployment",
      "blue-green",
      "ecs-circuit-breaker"
    ],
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
    "from": [
      "support-deploy:rolling-deployment"
    ]
  },
  {
    "id": "immutable-deployment",
    "term": "Immutable deployment",
    "topic": "deploy",
    "match": [
      "immutable deployment",
      "immutable deployments",
      "immutable infrastructure"
    ],
    "short": "Never change a running server. Start new ones from a new image, then remove the old ones.",
    "more": "Every server matches its image, so there is no configuration drift. It needs extra capacity during the deployment.",
    "ex": "An Elastic Beanstalk immutable deployment, or an Auto Scaling instance refresh with a new AMI.",
    "vs": "An in-place update changes running servers, which can leave some of them half-updated.",
    "test": "A failed immutable deployment leaves the old servers untouched.",
    "see": [
      "rolling-deployment",
      "config-drift",
      "ami"
    ],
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
    "from": [
      "support-deploy:immutable-deployment"
    ]
  },
  {
    "id": "rollback",
    "term": "Rollback",
    "topic": "deploy",
    "match": [
      "rollback",
      "rollbacks",
      "roll back",
      "rolled back",
      "rolls back",
      "rolling back"
    ],
    "short": "Returning to the last version that worked.",
    "more": "In most tools a rollback is a new deployment of the old version: CodeDeploy, ECS and Kubernetes all work this way. Data written by the new version stays, so the old version must be able to read it.",
    "ex": "Moving a Lambda alias back to the previous version.",
    "vs": "Roll forward means fixing and deploying a new version instead.",
    "test": "Restore service first, usually with a rollback. Then find the cause.",
    "see": [
      "roll-forward",
      "two-phase-deployment",
      "lambda-alias"
    ],
    "topics": [
      "deploy",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "devops": "more",
      "solutions": "more"
    },
    "from": [
      "support-deploy:rollback"
    ]
  },
  {
    "id": "roll-forward",
    "term": "Roll forward",
    "topic": "deploy",
    "match": [
      "roll forward",
      "rolling forward",
      "fix forward"
    ],
    "short": "Fixing a bad release by deploying a fix, instead of going back.",
    "more": "Choose it when the fix is small, tested and faster than a rollback, or when going back is unsafe because of data changes.",
    "ex": "A one-line configuration fix sent through the normal pipeline.",
    "vs": "A rollback returns to a known good version.",
    "test": "Say why you chose one over the other: speed and risk.",
    "see": [
      "rollback"
    ],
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
    "from": [
      "support-deploy:roll-forward"
    ]
  },
  {
    "id": "two-phase-deployment",
    "term": "Two-phase deployment",
    "topic": "deploy",
    "match": [
      "two-phase deployment",
      "two-phase deployments"
    ],
    "short": "A safe way to change a data format: first deploy code that can read the new format, then code that writes it.",
    "more": "Described in the Amazon Builders' Library. After phase one, every version that might run, including a rollback target, can read what is stored.",
    "ex": "Phase one reads both formats and still writes the old one. Phase two writes the new one.",
    "vs": "Expand and contract does the same for database schemas.",
    "test": "It answers the question \"why did the rollback break?\".",
    "see": [
      "expand-contract",
      "rollback"
    ],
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
    "from": [
      "support-deploy:two-phase-deployment"
    ]
  },
  {
    "id": "expand-contract",
    "term": "Expand and contract",
    "topic": "deploy",
    "match": [
      "expand and contract",
      "expand/contract"
    ],
    "short": "Change a database schema in steps so old and new code both work: add first, remove later.",
    "more": "Add the new column or table, move the code to it, and drop the old one only in a later release.",
    "ex": "Add a column as optional, fill it, switch reads to it, then drop the old column.",
    "vs": "A rename in one step breaks the old code that still runs during the deploy and after a rollback.",
    "test": "It keeps rollback safe during schema changes.",
    "see": [
      "two-phase-deployment",
      "db-migration"
    ],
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
    "from": [
      "support-deploy:expand-contract"
    ]
  },
  {
    "id": "db-migration",
    "term": "Database migration",
    "topic": "deploy",
    "local": true,
    "match": [
      "migration",
      "migrations",
      "schema migration"
    ],
    "short": "A versioned script that changes a database schema or its data, run as part of a release.",
    "more": "Tools record which migrations ran. If one fails halfway, check what really changed: PostgreSQL can undo most schema changes in a transaction, while MySQL commits each schema statement on its own.",
    "ex": "Adding a column before the release whose code uses it.",
    "vs": "A schema migration changes structure. A data migration moves or rewrites data.",
    "test": "After a partial failure, compare the tool's record with the real schema before you retry.",
    "see": [
      "expand-contract"
    ],
    "topics": [
      "deploy",
      "deploytrouble",
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:db-migration"
    ]
  },
  {
    "id": "feature-flag",
    "term": "Feature flag",
    "topic": "deploy",
    "match": [
      "feature flag",
      "feature flags"
    ],
    "short": "A setting that turns a feature on or off without a deployment.",
    "more": "Deploy the code with the feature off, turn it on for a few users, and turn it off in seconds if it misbehaves. AWS AppConfig delivers flags gradually and can roll a change back on an alarm.",
    "ex": "A new checkout page turned on for 5 percent of users.",
    "vs": "A deployment changes code. A flag changes the behavior of code already deployed.",
    "test": "A flag change is still a change: it can break production too.",
    "see": [
      "canary-deployment"
    ],
    "topics": [
      "deploy",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "less",
      "devops": "less",
      "solutions": "less"
    },
    "from": [
      "support-deploy:feature-flag"
    ]
  },
  {
    "id": "iac",
    "term": "Infrastructure as code",
    "topic": "deploy",
    "match": [
      "infrastructure as code",
      "IaC"
    ],
    "short": "Describing cloud resources in files that a tool creates and updates, instead of clicking in a console.",
    "more": "The files are reviewed and versioned like code. Terraform, CloudFormation and the CDK are examples.",
    "ex": "A Terraform file that defines a VPC, its subnets and an ECS service.",
    "vs": "Configuration management tools, such as Ansible, set up the software inside servers.",
    "test": "Manual changes made outside the tool cause drift.",
    "see": [
      "terraform-state",
      "cfn-stack",
      "config-drift"
    ],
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
    "from": [
      "support-deploy:iac"
    ]
  },
  {
    "id": "config-drift",
    "term": "Configuration drift",
    "topic": "deploy",
    "local": true,
    "match": [
      "configuration drift",
      "drift",
      "drifted"
    ],
    "short": "When a real resource no longer matches its code, usually after a manual change.",
    "more": "Terraform shows it with a refresh-only plan. CloudFormation has drift detection. AWS Config records how resources changed over time.",
    "ex": "Someone opens a port in the console, and the template still says it is closed.",
    "vs": "Data drift in machine learning is a change in input data, a different idea.",
    "test": "Drift can make the next update or rollback fail.",
    "see": [
      "iac",
      "refresh-only",
      "aws-config"
    ],
    "topics": [
      "deploy",
      "iac",
      "deployops",
      "deploytrouble"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:config-drift"
    ]
  },
  {
    "id": "git-revert",
    "term": "git revert",
    "topic": "deploy",
    "match": [
      "git revert"
    ],
    "short": "Undoes a commit by adding a new commit that reverses it, so history stays as it was.",
    "vs": "git reset moves the branch, which rewrites history once the commits are pushed.",
    "see": [
      "git-reset"
    ],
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
    "from": [
      "support-deploy:git-revert"
    ]
  },
  {
    "id": "git-reset",
    "term": "git reset",
    "topic": "deploy",
    "match": [
      "git reset"
    ],
    "short": "Moves the current branch to another commit. With --hard it also throws away uncommitted work.",
    "more": "For commits other people already have, publishing it needs a force-push, which rewrites shared history.",
    "see": [
      "git-revert"
    ],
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
    "from": [
      "support-deploy:git-reset"
    ]
  },
  {
    "id": "exec-form",
    "term": "Exec form and shell form (Dockerfile)",
    "topic": "deploy",
    "match": [
      "exec form",
      "shell form"
    ],
    "short": "Exec form writes CMD or ENTRYPOINT as a JSON list, so the program runs directly as PID 1 and receives signals.",
    "more": "In shell form, /bin/sh -c runs the program and does not pass signals on. SIGTERM never reaches the app, so every stop ends in SIGKILL and exit code 137.",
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
    "from": [
      "support-deploy:exec-form"
    ]
  },
  {
    "id": "multi-stage-build",
    "term": "Multi-stage build",
    "topic": "deploy",
    "match": [
      "multi-stage build",
      "multi-stage builds"
    ],
    "short": "A Dockerfile with several FROM stages. The last stage copies in only what the app needs to run, so build tools stay out of the final image.",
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
    "from": [
      "support-deploy:multi-stage-build"
    ]
  },
  {
    "id": "one-box",
    "term": "One-box stage",
    "topic": "deploy",
    "match": [
      "one-box"
    ],
    "short": "In Amazon's pipelines, the first step of each production wave: one machine or container that serves a small share of the requests.",
    "see": [
      "bake-time"
    ],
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
    "from": [
      "support-deploy:one-box"
    ]
  },
  {
    "id": "bake-time",
    "term": "Bake time",
    "topic": "deploy",
    "match": [
      "bake time"
    ],
    "short": "A wait after a deployment step while alarms watch for problems, before the change goes wider.",
    "more": "Amazon's pipelines wait at least an hour after each one-box stage. ECS's built-in blue/green, linear and canary deployments also have a bake time.",
    "see": [
      "one-box"
    ],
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
    "from": [
      "support-deploy:bake-time"
    ]
  },
  {
    "id": "configuration-management",
    "term": "Configuration management",
    "topic": "deploy",
    "match": [
      "configuration management"
    ],
    "short": "Tools such as Ansible, Chef and Puppet that set up what runs inside servers (packages, files, users, services) and keep it that way.",
    "more": "You describe the state you want, and the tool changes only what differs. Ansible pushes over SSH and needs no agent. Chef and Puppet run an agent on each server that pulls its settings.",
    "vs": "Terraform and CloudFormation create the servers and other resources. Configuration management sets up what is inside them.",
    "see": [
      "check-mode",
      "state-manager"
    ],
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
    "from": [
      "support-deploy:configuration-management"
    ]
  },
  {
    "id": "check-mode",
    "term": "Check mode (dry run)",
    "topic": "deploy",
    "match": [
      "check mode",
      "why-run"
    ],
    "short": "A run that reports what would change and changes nothing: Ansible --check (with --diff), chef-client --why-run, puppet agent --test --noop.",
    "more": "In Ansible, modules that do not support check mode report nothing and do nothing, so a clean dry run is not full proof.",
    "see": [
      "configuration-management"
    ],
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
    "from": [
      "support-deploy:check-mode"
    ]
  },
  {
    "id": "automatic-rollback",
    "term": "Automatic rollback",
    "topic": "deploy",
    "match": [
      "automatic rollback",
      "automatic rollbacks"
    ],
    "short": "A deployment that reverses itself when it fails or when a CloudWatch alarm fires, without waiting for a person.",
    "more": "CodeDeploy deployment groups, ECS deployment alarms and CloudFormation rollback triggers all do this. Amazon's own pipelines roll back on alarms for fault rate, latency and CPU, often before the on-call engineer joins.",
    "test": "Ask which alarm starts the rollback, and when the rollback last ran.",
    "see": [
      "rollback",
      "bake-time"
    ],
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
    "from": [
      "support-deploy:automatic-rollback"
    ]
  },
  {
    "id": "fault-injection-service",
    "term": "AWS Fault Injection Service (FIS)",
    "topic": "deploy",
    "match": [
      "Fault Injection Service",
      "AWS FIS"
    ],
    "short": "An AWS service that runs fault injection experiments on real AWS resources, to see how a workload copes with failures.",
    "more": "It has guardrails that stop an experiment or roll it back when set conditions are met. AWS advises running experiments outside production first.",
    "see": [
      "game-day"
    ],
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
    "from": [
      "support-deploy:fault-injection-service"
    ]
  }
]);
