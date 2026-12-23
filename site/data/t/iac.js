// Term cards, primary topic Terraform, CloudFormation and CDK. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "terraform-state",
    "term": "Terraform state",
    "topic": "iac",
    "match": [
      "Terraform state",
      "state file",
      "terraform.tfstate",
      "remote state"
    ],
    "short": "Terraform's record of the real objects it manages, mapping each resource address to a real object.",
    "more": "Plan compares the code with the state and with the real objects. State can hold secrets, so keep it in a remote backend, encrypted, with access limited.",
    "ex": "`aws_s3_bucket.logs` maps to the real bucket named acme-logs.",
    "vs": "CloudFormation keeps this record inside the service, so there is no file to manage.",
    "test": "An object that was created but is not recorded in state must be imported.",
    "see": [
      "state-lock",
      "terraform-backend",
      "terraform-import"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-state"
    ]
  },
  {
    "id": "terraform-backend",
    "term": "Backend",
    "topic": "iac",
    "match": [
      "S3 backend",
      "backend block",
      "Terraform backend"
    ],
    "short": "Where Terraform stores its state, such as an S3 bucket.",
    "more": "A remote backend lets a team share one state. The S3 backend can lock the state with a lock file next to it (`use_lockfile`, Terraform 1.10 and later). Locking with a DynamoDB table still works in Terraform 1.17 (December 2026) but is deprecated since Terraform 1.11.",
    "ex": "A backend block naming the bucket, the key `prod/app.tfstate`, and `use_lockfile = true`.",
    "vs": "A workspace is a separate state inside one backend.",
    "test": "If CI plans to create everything, it is probably reading a different backend key or workspace.",
    "see": [
      "terraform-state",
      "state-lock",
      "terraform-workspace"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-backend"
    ]
  },
  {
    "id": "state-lock",
    "term": "State lock",
    "topic": "iac",
    "match": [
      "state lock",
      "state locking",
      "force-unlock"
    ],
    "short": "A lock that stops two Terraform runs from changing the same state at once.",
    "more": "A crashed run can leave it held. Check that nothing is running, then run `terraform force-unlock LOCK_ID`, then plan.",
    "ex": "\"Error acquiring the state lock\", with the lock ID, who holds it and since when.",
    "vs": "A database lock protects rows. A state lock protects one state.",
    "test": "Never turn locking off to get past the error.",
    "see": [
      "terraform-state",
      "terraform-backend"
    ],
    "topics": [
      "iac"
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
      "support-deploy:state-lock"
    ]
  },
  {
    "id": "tainted",
    "term": "Tainted",
    "topic": "iac",
    "match": [
      "tainted",
      "taint",
      "untaint"
    ],
    "short": "A resource Terraform plans to destroy and create again, because its creation may not have finished cleanly.",
    "more": "A failed creation-time provisioner taints the object. `terraform untaint` keeps it if you check that it is fine. `terraform apply -replace=ADDRESS` forces a replacement on purpose.",
    "ex": "A server whose setup script failed shows as tainted in the next plan.",
    "vs": "Drift is a difference in settings. Tainted means Terraform does not trust the object.",
    "test": "The plan says the resource \"is tainted, so must be replaced\".",
    "see": [
      "terraform-state"
    ],
    "topics": [
      "iac"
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
      "support-deploy:tainted"
    ]
  },
  {
    "id": "terraform-plan",
    "term": "terraform plan",
    "topic": "iac",
    "match": [
      "terraform plan",
      "saved plan"
    ],
    "short": "The command that compares the code, the state and the real objects, and lists what apply would change.",
    "more": "It changes nothing. A saved plan (`-out`) applies exactly what you reviewed.",
    "ex": "Plan: 2 to add, 1 to change, 0 to destroy.",
    "vs": "apply makes the changes.",
    "test": "Read every \"forces replacement\" line before you approve.",
    "see": [
      "refresh-only",
      "tainted"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-plan"
    ]
  },
  {
    "id": "refresh-only",
    "term": "Refresh-only mode",
    "topic": "iac",
    "match": [
      "refresh-only"
    ],
    "short": "A plan or apply that only updates the state to match the real objects, and changes nothing in the cloud.",
    "more": "Use `terraform plan -refresh-only` to see drift, then decide whether to accept it into state. It replaces the older `terraform refresh` command, which updated state with no review.",
    "ex": "A refresh-only plan shows a port someone opened in the console.",
    "vs": "A normal plan proposes changes that make the real objects match the code.",
    "test": "It cannot find objects that were never in state. That needs an import.",
    "see": [
      "config-drift",
      "terraform-import"
    ],
    "topics": [
      "iac"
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
      "support-deploy:refresh-only"
    ]
  },
  {
    "id": "terraform-import",
    "term": "terraform import",
    "topic": "iac",
    "match": [
      "terraform import",
      "import block",
      "import blocks"
    ],
    "short": "Brings an existing object under Terraform's control by recording it in state.",
    "more": "Use it when an object exists but Terraform does not know it: made by hand, or created by a run that crashed before saving state. Import blocks let plan show the import before it happens.",
    "ex": "An import block that maps the bucket acme-logs to `aws_s3_bucket.logs`.",
    "vs": "A refresh updates objects already in state. An import adds new ones.",
    "test": "After an import, run plan until it shows no surprises.",
    "see": [
      "terraform-state",
      "refresh-only"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-import"
    ]
  },
  {
    "id": "terraform-module",
    "term": "Module",
    "topic": "iac",
    "local": true,
    "match": [
      "module",
      "modules"
    ],
    "short": "A reusable group of Terraform resources that you call with inputs.",
    "more": "Pin module versions, so a new module version cannot change infrastructure without review.",
    "ex": "One vpc module used by every environment.",
    "vs": "A CloudFormation nested stack plays a similar role.",
    "test": "Moving a resource into a module changes its address. Add a moved block, or Terraform plans to destroy and create it.",
    "see": [
      "nested-stack"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-module"
    ]
  },
  {
    "id": "terraform-workspace",
    "term": "Workspace",
    "topic": "iac",
    "local": true,
    "match": [
      "workspace",
      "workspaces"
    ],
    "short": "A separate state for the same configuration, in the same backend.",
    "more": "Handy for short-lived copies. HashiCorp advises against workspaces for environments that need separate credentials and access controls.",
    "ex": "`terraform workspace select staging`",
    "vs": "A separate backend key, or a separate configuration, per environment.",
    "test": "Applying in the wrong workspace changes the wrong environment.",
    "see": [
      "terraform-backend"
    ],
    "topics": [
      "iac"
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
      "support-deploy:terraform-workspace"
    ]
  },
  {
    "id": "cfn-stack",
    "term": "Stack",
    "topic": "iac",
    "local": true,
    "match": [
      "stack",
      "stacks",
      "CloudFormation stack"
    ],
    "short": "A set of AWS resources that CloudFormation creates, updates and deletes together, from one template.",
    "more": "A failed update rolls the whole stack back by default. Each stack has a status, such as UPDATE_COMPLETE or UPDATE_ROLLBACK_FAILED, and a list of events.",
    "ex": "A stack with a VPC, a load balancer and an ECS service.",
    "vs": "Terraform keeps its record in a state file. A stack's record is kept by the service.",
    "test": "Read the events from the first failure, not from the last line.",
    "see": [
      "change-set",
      "update-rollback-failed",
      "nested-stack"
    ],
    "topics": [
      "iac",
      "deploy",
      "cicd",
      "deploytrouble"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:cfn-stack"
    ]
  },
  {
    "id": "change-set",
    "term": "Change set",
    "topic": "iac",
    "match": [
      "change set",
      "change sets"
    ],
    "short": "A preview of what a CloudFormation update will do, before you run it.",
    "more": "It lists each resource to add, modify or remove, and whether a change needs a replacement, which for a database can mean losing its data.",
    "ex": "Replacement: True on a database.",
    "vs": "`terraform plan` does the same for Terraform.",
    "test": "Look for Replacement: True before you execute it.",
    "see": [
      "cfn-stack",
      "deletion-policy"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:change-set"
    ]
  },
  {
    "id": "update-rollback-failed",
    "term": "UPDATE_ROLLBACK_FAILED",
    "topic": "iac",
    "match": [
      "UPDATE_ROLLBACK_FAILED",
      "continue-update-rollback",
      "continue update rollback"
    ],
    "short": "A stack whose update failed and whose rollback also failed. It cannot be updated until the rollback finishes.",
    "more": "Fix the cause, then continue the rollback. Skip a resource only if it cannot be fixed. CloudFormation then marks it UPDATE_COMPLETE without changing it, so make the resource and the template match before the next update.",
    "ex": "A resource deleted in the console cannot return to its old state.",
    "vs": "UPDATE_ROLLBACK_COMPLETE means the rollback worked and the stack is usable.",
    "test": "Common causes: changes made outside CloudFormation, missing permissions, limits.",
    "see": [
      "cfn-stack",
      "config-drift"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:update-rollback-failed"
    ]
  },
  {
    "id": "rollback-complete",
    "term": "ROLLBACK_COMPLETE",
    "topic": "iac",
    "match": [
      "ROLLBACK_COMPLETE"
    ],
    "short": "The status of a stack whose first create failed and was cleaned up. It can only be deleted.",
    "more": "Find the first CREATE_FAILED event, fix it, delete the stack and create it again.",
    "ex": "A new stack failed because a bucket name was already taken.",
    "vs": "UPDATE_ROLLBACK_COMPLETE comes after a failed update, and that stack is still usable.",
    "test": "You cannot update a stack in ROLLBACK_COMPLETE.",
    "see": [
      "cfn-stack"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:rollback-complete"
    ]
  },
  {
    "id": "deletion-policy",
    "term": "DeletionPolicy",
    "topic": "iac",
    "match": [
      "DeletionPolicy",
      "UpdateReplacePolicy"
    ],
    "short": "A template setting that keeps or snapshots a resource when CloudFormation deletes or replaces it.",
    "more": "Retain keeps the resource. Snapshot takes a final snapshot and then deletes the resource, for types that support snapshots. UpdateReplacePolicy does the same when an update replaces the resource. With no DeletionPolicy, the default is Delete, except for RDS clusters and RDS instances outside a cluster, which default to Snapshot.",
    "ex": "`DeletionPolicy: Snapshot` on a database.",
    "vs": "Termination protection stops the whole stack from being deleted.",
    "test": "To delete a stack but keep its database, set Retain first.",
    "see": [
      "change-set",
      "stack-policy"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:deletion-policy"
    ]
  },
  {
    "id": "stack-policy",
    "term": "Stack policy",
    "topic": "iac",
    "match": [
      "stack policy",
      "stack policies"
    ],
    "short": "A JSON document that says which stack resources an update may change.",
    "more": "Once a stack has a policy, every resource is protected unless the policy allows the update. It applies to updates, not to deleting the stack.",
    "ex": "A policy that denies replacing the production database.",
    "vs": "IAM policies control who can call CloudFormation. A stack policy controls what an update may touch.",
    "test": "An update fails on a protected resource until the policy allows it, for example with a temporary policy for that one update.",
    "see": [
      "deletion-policy"
    ],
    "topics": [
      "iac"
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
      "support-deploy:stack-policy"
    ]
  },
  {
    "id": "nested-stack",
    "term": "Nested stack",
    "topic": "iac",
    "match": [
      "nested stack",
      "nested stacks"
    ],
    "short": "A stack created as a resource of another stack, to reuse a template.",
    "more": "Nested stacks are created, updated and rolled back as part of their root stack, and their events show in both.",
    "ex": "A network stack used inside several application stacks.",
    "vs": "Cross-stack references share outputs between separate stacks.",
    "test": "To skip a nested resource while continuing a rollback, run the command on the root stack and name the resource NestedStackName.ResourceLogicalID.",
    "see": [
      "cfn-stack"
    ],
    "topics": [
      "iac"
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
      "support-deploy:nested-stack"
    ]
  },
  {
    "id": "cdk",
    "term": "AWS CDK",
    "topic": "iac",
    "match": [
      "AWS CDK",
      "CDK",
      "Cloud Development Kit"
    ],
    "short": "A framework that defines infrastructure in a programming language and turns it into CloudFormation templates.",
    "more": "`cdk synth` writes the template. `cdk deploy` deploys it as CloudFormation stacks, so failures show as stack events.",
    "ex": "A TypeScript class that defines a queue and a function.",
    "vs": "Terraform calls cloud APIs through providers. The CDK deploys through CloudFormation.",
    "test": "Debug a failed CDK deploy in the CloudFormation console.",
    "see": [
      "cfn-stack",
      "cdk-bootstrap"
    ],
    "topics": [
      "iac"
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
      "support-deploy:cdk"
    ]
  },
  {
    "id": "cdk-bootstrap",
    "term": "CDK bootstrapping",
    "topic": "iac",
    "match": [
      "cdk bootstrap",
      "bootstrapping",
      "bootstrapped",
      "CDKToolkit"
    ],
    "short": "One-time setup of the resources the CDK needs in an account and Region: storage for assets, and roles for deploying.",
    "more": "`cdk bootstrap` creates them in a stack named CDKToolkit. A deploy to an account and Region that is not bootstrapped usually fails at once, asking whether the environment has been bootstrapped.",
    "ex": "A new production account needs `cdk bootstrap` before its first deploy.",
    "vs": "Bootstrapping is per account and Region, not per app.",
    "test": "A deploy across accounts also needs the bootstrap roles to trust the deploying account.",
    "see": [
      "cdk"
    ],
    "topics": [
      "iac"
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
      "support-deploy:cdk-bootstrap"
    ]
  },
  {
    "id": "creation-policy",
    "term": "CreationPolicy",
    "topic": "iac",
    "match": [
      "CreationPolicy"
    ],
    "short": "A CloudFormation setting that makes a resource wait for success signals before it counts as created.",
    "more": "The default is 1 signal within 5 minutes, and the wait can be up to 12 hours. With no signal in time, the resource fails and the stack rolls back.",
    "see": [
      "cfn-signal"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:creation-policy"
    ]
  },
  {
    "id": "cfn-signal",
    "term": "cfn-signal",
    "topic": "iac",
    "match": [
      "cfn-signal"
    ],
    "short": "A CloudFormation helper script that sends a success or failure signal from an instance, usually at the end of its user data script.",
    "more": "Its Region defaults to us-east-1. It needs a network path to the CloudFormation endpoint.",
    "test": "A stack that waits on an instance and then fails: check that cfn-signal ran, and that it named the right Region.",
    "see": [
      "creation-policy"
    ],
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:cfn-signal"
    ]
  },
  {
    "id": "stackset",
    "term": "StackSet",
    "topic": "iac",
    "match": [
      "StackSet",
      "StackSets",
      "stack instance",
      "stack instances"
    ],
    "short": "Deploys one CloudFormation template as stack instances in many accounts and Regions, in one operation.",
    "more": "Self-managed StackSets need an administration role, and an execution role in each target account. Service-managed ones use AWS Organizations.",
    "see": [
      "failure-tolerance"
    ],
    "topics": [
      "iac"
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
      "support-deploy:stackset"
    ]
  },
  {
    "id": "failure-tolerance",
    "term": "Failure tolerance (StackSets)",
    "topic": "iac",
    "match": [
      "failure tolerance"
    ],
    "short": "How many stack instances may fail in each Region before a StackSet operation stops. The default is 0.",
    "more": "When failures pass it, CloudFormation stops in that Region and skips the later ones. With a tolerance above 0, an operation can report SUCCEEDED while some accounts failed.",
    "see": [
      "stackset"
    ],
    "topics": [
      "iac"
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
      "support-deploy:failure-tolerance"
    ]
  }
]);
