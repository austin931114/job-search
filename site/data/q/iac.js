// Quiz questions, primary topic Terraform, CloudFormation and CDK. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "iac-01",
    "t": "iac",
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
    "q": "`terraform apply` creates 3 of 5 new resources and then fails on the 4th. What does Terraform do?",
    "o": [
      "Keeps the 3 resources, records them in state, and reports the error",
      "Deletes the 3 created resources, like a CloudFormation rollback",
      "Leaves the 3 resources but forgets them, so they are no longer in state",
      "Retries the 4th resource until it succeeds, then creates the 5th"
    ],
    "a": [
      0
    ],
    "e": "Terraform has no automatic rollback. It records what it created, so state matches what exists. Fix the cause and run plan and apply again: Terraform then creates only what is still missing.",
    "w": [
      "",
      "That is CloudFormation's default behavior. Terraform does not undo what it created.",
      "Terraform saves the objects it created, so they stay in state.",
      "Terraform stops and reports the error. You fix the cause and apply again."
    ],
    "s": "https://developer.hashicorp.com/terraform/tutorials/cli/apply",
    "from": [
      "support-deploy:iac-01"
    ]
  },
  {
    "id": "iac-16",
    "t": "iac",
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
    "q": "A database in Terraform has `prevent_destroy = true`. A colleague removes its whole resource block from the code and runs `terraform apply`. What does Terraform plan to do?",
    "o": [
      "Destroy the database, because the protection left with the block",
      "Nothing: it stops with an error, because the database is protected",
      "Leave the database alone, and only remove it from the state",
      "Nothing: the state file still holds the setting, and it wins"
    ],
    "a": [
      0
    ],
    "e": "With the setting, Terraform rejects any plan that would destroy the resource, for example because a change needs a replacement. But it reads the setting from the code, so the protection goes when the block goes. Read each plan for `destroy`, and also turn on deletion protection in the database itself.",
    "w": [
      "",
      "That happens only while the block with the setting is still in the code.",
      "That takes a `removed` block with `destroy = false`, or `terraform state rm`. The colleague used neither.",
      "Terraform doesn't keep this setting in the state."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle",
    "from": [
      "quiz-2026-12-24:iac-16"
    ]
  },
  {
    "id": "iac-03",
    "t": "iac",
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
    "q": "After an apply error, the plan says a resource \"is tainted, so must be replaced\". What does tainted mean?",
    "o": [
      "Terraform thinks the object may be damaged or incomplete",
      "Someone changed the object in the console or with another tool",
      "The object was deleted in the console, but it is still in the state",
      "Another run has locked the object, and its change is not finished"
    ],
    "a": [
      0
    ],
    "e": "An object is tainted when its creation did not finish cleanly, for example when a creation-time provisioner failed. The next apply destroys it and creates it again. If you check it and it is fine, `terraform untaint` keeps it. To force a replacement on purpose, use `terraform apply -replace=ADDRESS`.",
    "w": [
      "",
      "That is drift. Plan shows it as an update back to the code, not as tainted.",
      "A deleted object shows as one to create, not as tainted.",
      "Locks apply to the whole state, not to single objects."
    ],
    "s": "https://developer.hashicorp.com/terraform/cli/commands/taint",
    "from": [
      "support-deploy:iac-03"
    ]
  },
  {
    "id": "iac-04",
    "t": "iac",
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
    "q": "A run created an S3 bucket but crashed before saving state. Now apply fails because the bucket already exists. What fixes it?",
    "o": [
      "Import the bucket into state, then run plan",
      "Run `terraform refresh` to add the bucket to the state",
      "Delete the state file and run apply again",
      "Rename the bucket in the code, and leave the old one as it is"
    ],
    "a": [
      0
    ],
    "e": "The bucket exists, but Terraform has no record of it. Importing, with `terraform import` or an import block, links the real object to its resource address. Plan should then show no change, or only real differences.",
    "w": [
      "",
      "Refresh only updates objects already in state. It cannot find an object Terraform never recorded.",
      "That makes Terraform forget every other resource too.",
      "Renaming creates a second bucket and leaves the first one unmanaged."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/import",
    "from": [
      "support-deploy:iac-04"
    ]
  },
  {
    "id": "iac-05",
    "t": "iac",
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
    "q": "Someone changed a security group in the console. How do you see the drift without changing anything in AWS?",
    "o": [
      "`terraform plan -refresh-only`",
      "`terraform apply -auto-approve`",
      "`terraform state rm`",
      "`terraform init -upgrade`"
    ],
    "a": [
      0
    ],
    "e": "A refresh-only plan compares state with the real objects and shows what changed outside Terraform. It proposes no change to real objects. Then decide: put the change into the code, or let a normal apply set it back.",
    "w": [
      "",
      "That changes real objects to match the code, without a review.",
      "That makes Terraform forget a resource. Nothing changes in AWS, but Terraform loses track of the object.",
      "init sets up providers and the backend. It compares nothing."
    ],
    "s": "https://developer.hashicorp.com/terraform/cli/commands/plan",
    "from": [
      "support-deploy:iac-05"
    ]
  },
  {
    "id": "iac-06",
    "t": "iac",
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
    "q": "A stack update failed, and the rollback also failed, because someone deleted one of its resources by hand. The stack is in `UPDATE_ROLLBACK_FAILED`. What do you do?",
    "o": [
      "Fix the cause, then run `continue-update-rollback`",
      "Delete the stack, and create it again from the last good template",
      "Run `update-stack` again with a fixed template",
      "Wait, because CloudFormation retries the rollback by itself"
    ],
    "a": [
      0
    ],
    "e": "In this state the stack cannot be updated. `continue-update-rollback` tries the rollback again. A resource that cannot return to its old state can be listed in `--resources-to-skip`: CloudFormation then sets it to UPDATE_COMPLETE without changing it, so make the resource and the template match before the next update.",
    "w": [
      "",
      "Deleting a production stack can destroy everything in it. It is rarely the right first step.",
      "Updates are not allowed in UPDATE_ROLLBACK_FAILED.",
      "CloudFormation does not retry by itself. The stack stays in this state until you act."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html",
    "from": [
      "support-deploy:iac-06"
    ]
  },
  {
    "id": "iac-07",
    "t": "iac",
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
    "q": "A new stack failed on its first create and is now in `ROLLBACK_COMPLETE`. What can you do with it?",
    "o": [
      "Delete it, fix the cause, and create it again",
      "Update it with a fixed template, then check the events",
      "Run `continue-update-rollback` on it, then update it",
      "Import the failed resource into it with a change set"
    ],
    "a": [
      0
    ],
    "e": "After a failed first create, CloudFormation deletes what it made and leaves the stack in ROLLBACK_COMPLETE, where only a delete is allowed. Find the first CREATE_FAILED event, fix that cause, delete the stack and create it again.",
    "w": [
      "",
      "A stack in ROLLBACK_COMPLETE cannot be updated.",
      "That is for stacks in UPDATE_ROLLBACK_FAILED.",
      "An import is a kind of update, which this state does not allow."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html",
    "from": [
      "support-deploy:iac-07"
    ]
  },
  {
    "id": "iac-08",
    "t": "iac",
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
    "q": "A change set shows Replacement: True for a database. What does it mean?",
    "o": [
      "CloudFormation will create a new database and delete the old one",
      "The settings will change in place with no interruption",
      "The database will restart once to load the new settings",
      "The change set cannot be executed until the database has a `DeletionPolicy`"
    ],
    "a": [
      0
    ],
    "e": "Some property changes need a new physical resource. CloudFormation creates the replacement, points the stack at it, and deletes the old one during cleanup, so its data is lost unless you protect it. For a database, avoid the change, or set DeletionPolicy and UpdateReplacePolicy to Snapshot or Retain first.",
    "w": [
      "",
      "That is Replacement: False with no interruption.",
      "A restart without replacement shows as Replacement: False.",
      "A change set with replacements can run. The flag is a warning, not an error."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html",
    "from": [
      "support-deploy:iac-08"
    ]
  },
  {
    "id": "iac-09",
    "t": "iac",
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
    "q": "`cdk deploy` fails in a new account and asks whether the environment is bootstrapped. What is missing?",
    "o": [
      "The CDKToolkit stack in that account and Region",
      "The AWS CLI, which CDK calls to create the resources",
      "A Terraform backend that stores the state of the app",
      "A CodePipeline pipeline that deploys to the new account"
    ],
    "a": [
      0
    ],
    "e": "CDK needs resources in each account and Region it deploys to, such as storage for assets and IAM roles for deploying. `cdk bootstrap` creates them in a stack named CDKToolkit.",
    "w": [
      "",
      "The CDK CLI calls AWS itself and does not use the AWS CLI. What is missing is in the account.",
      "CDK deploys through CloudFormation, not Terraform.",
      "CDK can deploy without any pipeline."
    ],
    "s": "https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping.html",
    "from": [
      "support-deploy:iac-09"
    ]
  },
  {
    "id": "iac-10",
    "t": "iac",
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
    "q": "In Terraform's S3 backend, what does `use_lockfile = true` do?",
    "o": [
      "Stops two runs from changing the state at the same time",
      "Encrypts the state file with a key that is stored in the bucket",
      "Keeps older versions of the state next to the current one",
      "Stops Terraform from reading the state until you unlock it by hand"
    ],
    "a": [
      0
    ],
    "e": "S3 native locking stores a lock object beside the state file. Locking through a DynamoDB table is deprecated, though it still works in Terraform 1.17 (December 2026). Turn on bucket versioning too, so you can recover an earlier state.",
    "w": [
      "",
      "Encryption comes from the encrypt setting and the bucket's own encryption.",
      "Bucket versioning keeps older versions. The lock file does not.",
      "Terraform releases the lock by itself when the run ends. You unlock by hand only a lock that a dead run left behind."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/backend/s3",
    "from": [
      "support-deploy:iac-10"
    ]
  },
  {
    "id": "iac-11",
    "t": "iac",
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
    "q": "A template with a CreationPolicy works in us-east-1. In eu-west-1 the same stack times out waiting for the instance's signal, and the logs show that cfn-signal ran. What is the most likely cause?",
    "o": [
      "cfn-signal was not given a Region, and it defaults to us-east-1",
      "eu-west-1 needs a longer timeout for every stack",
      "CreationPolicy works only in us-east-1",
      "The instance needs credentials with cloudformation:SignalResource"
    ],
    "a": [
      0
    ],
    "e": "cfn-signal's --region option defaults to us-east-1. Without it, the signal goes to the wrong Region, and the stack in eu-west-1 never receives it. Pass the stack's own Region, for example from the AWS::Region pseudo parameter.",
    "w": [
      "",
      "Timeouts do not depend on the Region.",
      "CreationPolicy works in every Region.",
      "cfn-signal needs no credentials when it runs on the instance: CloudFormation checks that the instance belongs to the stack."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html",
    "from": [
      "support-deploy:iac-11"
    ]
  },
  {
    "id": "iac-12",
    "t": "iac",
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
    "q": "A stack update uses AutoScalingRollingUpdate with WaitOnResourceSignals. Too few new instances signal success before PauseTime. What happens?",
    "o": [
      "The update fails, so CloudFormation rolls back the stack",
      "CloudFormation keeps the new instances and marks the update complete",
      "CloudFormation deletes the Auto Scaling group and creates a new one",
      "The stack waits, and someone has to approve the missing instances"
    ],
    "a": [
      0
    ],
    "e": "MinSuccessfulInstancesPercent (100 by default) sets how many instances must signal success. If PauseTime passes first, the update fails and CloudFormation rolls back, using the UpdatePolicy from the template before this update. A PauseTime that is too short can make the rollback fail too.",
    "w": [
      "",
      "Too few signals means the update failed, so it is not marked complete.",
      "A failed update rolls back. It does not delete the group.",
      "Rolling updates have no approval step."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html",
    "from": [
      "support-deploy:iac-12"
    ]
  },
  {
    "id": "iac-13",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A StackSet operation runs in 4 Regions, one after another, with the failure tolerance left at 0. One account fails in the first Region. What happens?",
    "o": [
      "The operation stops in that Region and does not try the later Regions",
      "It skips the failed account and finishes all 4 Regions",
      "It rolls back every account in every Region",
      "It retries the failed account until it succeeds"
    ],
    "a": [
      0
    ],
    "e": "Failure tolerance counts failures in each Region, and it is 0 by default. When failures pass it, CloudFormation stops the operation in that Region and does not try the Regions after it. Accounts already done keep the change, and failed ones show OUTDATED. Fix the cause, then update the StackSet again.",
    "w": [
      "",
      "That happens only if the failure tolerance allows at least one failure.",
      "StackSets do not roll back the accounts that succeeded.",
      "It does not retry by itself."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html",
    "from": [
      "support-deploy:iac-13"
    ]
  },
  {
    "id": "iac-14",
    "t": "iac",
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
    "q": "Deleting a stack ends in `DELETE_FAILED`. The events show that its S3 bucket is not empty. Which are the ways out?",
    "o": [
      "Empty the bucket and delete again, or delete again and retain the bucket",
      "Run `continue-update-rollback`, then delete the stack again",
      "Wait: CloudFormation empties the bucket and retries by itself",
      "Update the stack with a template that has no bucket in it"
    ],
    "a": [
      0
    ],
    "e": "CloudFormation deletes a bucket only when it is empty. Empty it, if the data can go, and retry the delete. Or delete again with the bucket in the resources to retain, or use force delete (deletion mode FORCE_DELETE_STACK): the stack goes, and the kept bucket shows DELETE_SKIPPED and stays in the account, with its data and its cost.",
    "w": [
      "",
      "That is for UPDATE_ROLLBACK_FAILED, not for a failed delete.",
      "CloudFormation does not empty a bucket for you, and it does not retry.",
      "A stack in DELETE_FAILED can only be deleted again."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html",
    "from": [
      "support-deploy:iac-14"
    ]
  },
  {
    "id": "iac-15",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Five servers come from `for_each` over a map of names to sizes. You remove the entry `api` from the map. What does the next plan do?",
    "o": [
      "Destroys only `aws_instance.app[\"api\"]`",
      "Destroys the last server in the list and renames the others",
      "Replaces all five, because the map changed",
      "Nothing, until you also run `terraform state rm`"
    ],
    "a": [
      0
    ],
    "e": "With for_each, each instance has an address by its key, such as aws_instance.app[\"api\"], and each.key and each.value give its name and size. Taking a key out of the map removes only that instance.",
    "w": [
      "",
      "With for_each the addresses are keys, not positions, so nothing moves.",
      "Only the instance whose key is gone changes.",
      "A plan compares the code with the state by itself. Removing the key is enough."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each",
    "from": [
      "devops:iac-15"
    ]
  }
]);
