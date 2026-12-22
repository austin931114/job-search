# Fact check: Terraform (2026-12-22)

One agent opened each page the drafts cited in this area and tried to refute each claim. A reference such as 06:46 means draft section 06, line 46, before the fixes. The fixes were applied, sometimes reworded, after the facts in dispute were read again on the live page. See `research/19-deployment-interview-guide-2026-12-22.md`.

I found 17 problems in the Terraform area. The most serious are on 05:29 (a removed block deletes the object unless you set destroy = false) and 05:65 (prevent_destroy does not protect a resource whose block was deleted). I answered all seven open questions, including replacement text for the <!--TAINT-PROVIDER--> placeholder (Q1).

Notes: 01, 02, 04 and 19 changed on disk while I worked. The Terraform lines did not change, so the line numbers below still hold. WebFetch cannot render the registry's pages, so I read the same AWS provider docs through registry.terraform.io's docs API. Nothing was left as "could not check".

**1. PROBLEMS (most serious first)**

1. 05:29 | "remove it from state (terraform state rm, or a removed block)" | WRONG | "By default, Terraform removes the resource from state and destroys the actual resource. Set destroy to false..." https://developer.hashicorp.com/terraform/language/block/removed ; after state rm, "a subsequent terraform plan will include an action to create a new object" https://developer.hashicorp.com/terraform/cli/commands/state/rm | "To stop managing an object without deleting it, use a removed block with lifecycle { destroy = false }, or run terraform state rm and delete the resource block. Without destroy = false, a removed block deletes the object."
2. 05:65 | "prevent_destroy makes any plan that would destroy the resource fail" | WRONG as worded | "This rule doesn't prevent Terraform from destroying a resource if you remove its configuration." https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle | "prevent_destroy makes a plan fail if it would destroy the resource. It does not help if someone deletes the resource block."
3. 05:133 | "plans to remove the rule, because the code does not have it" | WRONG for the setup AWS recommends | The provider says to avoid inline ingress/egress rules and use aws_vpc_security_group_ingress_rule. It also says "removing these arguments from the configuration will not cause Terraform to destroy the managed rules." https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/security_group | "With inline ingress blocks, the plan notes the outside change and removes the rule. With one resource per rule, as the AWS provider recommends, Terraform does not track the new rule, so it stays. If the rule is wanted, add it to the code."
4. 05:48 | "It asks whether to copy... or start fresh (-reconfigure)" | WRONG | "Either -reconfigure or -migrate-state must be supplied"; -reconfigure is "preventing migration of any existing state." https://developer.hashicorp.com/terraform/cli/commands/init | "Run terraform init again with a flag. -migrate-state copies the existing state to the new backend. -reconfigure uses the new settings and copies nothing."
5. 05:109, 01:33, 16:147 | the lock error means another run, or a run that died | INCOMPLETE | Every lock failure, permission errors included, prints "Error acquiring the state lock" plus "Error message: %s" https://github.com/hashicorp/terraform/blob/main/internal/command/clistate/state.go | "Read the Error message line. Lock Info (ID, Who, Created) means a run holds the lock or a dead run left it. AccessDenied means the identity cannot write the lock."
6. 02:51 | the next apply "fails with "already exists"" | MISLEADING | Re-creating "might fail if their names or other identifiers conflict" https://developer.hashicorp.com/terraform/cli/commands/state/rm ; "you might create more resources than you intended" https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-idempotency.html | "If the name must be unique, such as an S3 bucket or a database, it fails with "already exists". If not, such as an EC2 instance, you get a second copy and the first runs on untracked. Find the first one and import it."
7. 19:53 Q46 | "or no access to the state bucket" | WRONG | Only a missing object reads as empty state. Other errors stop the run: "Unable to access object %q in S3 bucket %q" https://github.com/hashicorp/terraform/blob/main/internal/backend/remote-state/s3/client.go | "CI is reading a different state: another backend key or workspace, or a missing backend block."
8. 19:24 Q19 | "the rest were not started" | OVER-GENERAL | Only resources that depend on a failed one are skipped: "upstream of %q errored, so skipping" https://github.com/hashicorp/terraform/blob/main/internal/dag/walk.go | "Resources that depend on it were not started. Independent ones may have finished."
9. 05:47 | "write and delete the lock file" | INCOMPLETE | "s3:GetObject, s3:PutObject, and s3:DeleteObject are required on the lock file" https://developer.hashicorp.com/terraform/language/backend/s3 | "read, write and delete the lock file"
10. 01:34 | "Import it." | INCOMPLETE | "Terraform expects that each remote object is bound to only one resource instance" https://developer.hashicorp.com/terraform/language/state/purpose | "If no other state manages it, import it."
11. 02:37 | "Asks for approval, unless you pass -auto-approve" | INCOMPLETE | With a saved plan, Terraform acts "without prompting you for confirmation" https://developer.hashicorp.com/terraform/cli/commands/apply | "...unless you pass -auto-approve or a saved plan file."
12. 02:78/80 | CloudFormation rolls back by default, and keeps the partial result "Only if you choose Preserve..." | OUTDATED | "When you use express mode, CloudFormation disables rollback by default." https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html | add "or in express mode, where rollback is off by default". 01:16 and 04:17 say the same, but those rows belong to the CloudFormation check.
13. 05:62, 05:115 | stale saved plan | UNSUPPORTED by the cited pages (the claim is true, see Q2) | The apply page says nothing about it, and a docs issue asking to document it is open: https://github.com/hashicorp/web-unified-docs/issues/2827 | cite https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_local.go
14. 05:83 | import { to = ADDRESS, id = "..." } | WRONG syntax | A one-line block allows at most one argument and no commas: OneLineBlock = Identifier ... "{" (Identifier "=" Expression)? "}" https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md | Put to and id on separate lines.
15. 04:15-16 (also 04:5) | runs "On your machine or CI runner"; "A state file you store" | INCOMPLETE | "HCP Terraform runs Terraform in a consistent, reliable environment and provides secure access to shared state" https://developer.hashicorp.com/terraform/intro | "On your machine, a CI runner, or HCP Terraform".
16. 05:31 | the "removing resources" link | URL WRONG PAGE | It redirects (308) to /terraform/language/block/resource, which has no such section | https://developer.hashicorp.com/terraform/language/state/remove
17. URL MOVED (308; each new page still supports the claim):
    - 05:31 and 02:63 sensitive-data: use https://developer.hashicorp.com/terraform/language/manage-sensitive-data
    - 02:56 provisioners: use https://developer.hashicorp.com/terraform/language/provisioners
    - 05:95 module sources: use https://developer.hashicorp.com/terraform/language/block/module#source

**2. OPEN QUESTIONS**

**Q1. Taint after a provider create fails.** Yes, if the provider recorded the object before the error.
- Docs: "Terraform automatically marks an object as "tainted" if an error occurs during a multi-step "create" action" https://developer.hashicorp.com/terraform/cli/commands/untaint
- Plugin framework: "Any response errors will cause Terraform to mark the resource as tainted for recreation on the next Terraform plan." https://developer.hashicorp.com/terraform/plugin/framework/resources/create
- Plugin SDK v2: state set before an error is saved unless "ResourceData.Partial should be set to true before returning an error" https://developer.hashicorp.com/terraform/plugin/sdkv2/guides/v2-upgrade-guide . If no ID was set, nothing is saved (source: helper/schema/resource_data.go).
- Terraform core source: "encountered an error during creation, so it is now marked as tainted" https://github.com/hashicorp/terraform/blob/main/internal/terraform/node_resource_apply_instance.go
- AWS provider: aws_db_instance calls d.SetId right after CreateDBInstance, then on timeout returns "waiting for RDS DB Instance (%s) create" https://github.com/hashicorp/terraform-provider-aws/blob/main/internal/service/rds/instance.go

Text to replace the placeholder: "It also happens when the provider fails after the real object exists, for example when an AWS database create times out while Terraform waits for it to become available. Terraform then saves the database in state, marked tainted."

**Q2. "Saved plan is stale".** Yes, that is the real error. The detail line reads: "The given plan file can no longer be applied because the state was changed by another operation after the plan was created." https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_local.go . It is not in the docs yet (issue #2827 above).

**Q3. -target.** "Use -target=ADDRESS in exceptional circumstances only, such as recovering from mistakes or working around Terraform limitations." Also: "It is not recommended to use -target for routine operations, since this can lead to undetected configuration drift" https://developer.hashicorp.com/terraform/cli/commands/plan#resource-targeting

**Q4. terraform refresh.**
- Deprecated: "This command is deprecated. Instead, add the -refresh-only flag to terraform apply and terraform plan commands."
- Why: it is "effectively an alias for" terraform apply -refresh-only -auto-approve. "If you have misconfigured credentials for one or more providers, Terraform may be misled into thinking that all of the managed objects have been deleted, causing it to remove all of the tracked objects without any confirmation prompt."
- Replacement: terraform apply -refresh-only, which asks first (available since v0.15.4). https://developer.hashicorp.com/terraform/cli/commands/refresh

**Q5. "Objects have changed outside of Terraform".**
- Wording confirmed: "Note: Objects have changed outside of Terraform", then "Terraform detected the following changes made outside of Terraform since the last "terraform apply"" https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
- Refresh-only plans list all drift.
- Normal plans show the note only when the plan has changes, and only for drift relevant to them: "If the overall plan is empty, and it's not a refresh only plan then we won't show any drift changes". After the list comes "Unless you have made equivalent changes to your configuration, or ignored the relevant attributes using ignore_changes, the following plan may include actions to undo or respond to these changes." https://github.com/hashicorp/terraform/blob/main/internal/command/jsonformat/plan.go

**Q6. S3 backend.** All from https://developer.hashicorp.com/terraform/language/backend/s3
- use_lockfile: "(Optional) Whether to use a lockfile for locking the state file. Defaults to false."
- DynamoDB: "DynamoDB-based locking is deprecated and will be removed in a future minor version." Both settings can be on during a migration.
- Lock file: "If use_lockfile is set, s3:GetObject, s3:PutObject, and s3:DeleteObject are required on the lock file" (KEY.tflock).
- Also needed: s3:GetObject and s3:PutObject on the state key, s3:ListBucket on the bucket. With kms_key_id: kms:Encrypt, kms:Decrypt and kms:GenerateDataKey.

**Q7. Current URLs.** All load. Prefix: https://developer.hashicorp.com/terraform/
- lifecycle: language/meta-arguments/lifecycle (#prevent_destroy, #ignore_changes, #create_before_destroy)
- removed blocks: language/block/removed ; how-to: language/state/remove
- moved blocks: language/block/moved ; how-to: language/modules/develop/refactoring
- import blocks: language/block/import ; language/import ; language/import/single-resource
- workspaces: cli/workspaces ; language/state/workspaces
- force-unlock: cli/commands/force-unlock
- untaint: cli/commands/untaint
- -replace: cli/commands/plan#replace-address ; cli/state/taint
- refresh-only mode: cli/commands/plan#planning-modes ; tutorials/state/refresh
- state locking: language/state/locking
- S3 backend: language/backend/s3 (#state-locking, #s3-bucket-permissions)
- apply hitting an error partway: cli/commands/apply#errors-during-an-apply-operation ; tutorials/cli/apply#errors-during-apply

**3. CONFIRMED**

About 90 claims confirmed. These cited URLs load and support their claims (same prefix as Q7):
- intro, language/state, language/state/purpose
- cli/commands/state/list, cli/commands/init, cli/commands/plan, cli/commands/apply
- cli/commands/taint, cli/commands/untaint, cli/commands/refresh, cli/commands/import, cli/commands/force-unlock
- language/modules/develop/refactoring, language/modules, language/backend/s3
- language/import, language/import/generating-configuration
- cli/workspaces, language/state/workspaces, language/state/locking
- language/files/dependency-lock, language/meta-arguments/lifecycle
- tutorials/cli/apply, tutorials/state/resource-drift
- https://registry.terraform.io/providers/hashicorp/aws/latest/docs#authentication-and-configuration
- https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html

The three moved URLs in item 17 redirect but still support their claims.
