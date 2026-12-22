# Fact check: CloudFormation and CDK (2026-12-22)

One agent opened each page the drafts cited in this area and tried to refute each claim. A reference such as 06:46 means draft section 06, line 46, before the fixes. The fixes were applied, sometimes reworded, after the facts in dispute were read again on the live page. See `research/19-deployment-interview-guide-2026-12-22.md`.

FACT-CHECK: CloudFormation and CDK

How I checked: repost.aws returned HTTP 403 to WebFetch (5 tries on 3 pages). curl returned HTTP 200 and the full text, so I read the Knowledge Center (KC) pages that way. Every docs.aws.amazon.com page loaded with WebFetch. No files in sections/ were edited. "CUR page" below means https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html

1. PROBLEMS

- 06:46 | "add --resources-to-skip ... make it match by hand" | OUTDATED | CUR page: "To force the rollback to complete, add the --force-rollback option". Skipped resources get "UPDATE_COMPLETE". You must "update the stack or resources to be consistent with each other". | Fix: "If you cannot fix it: add --resources-to-skip LogicalId, or use --force-rollback to skip every resource whose rollback failed. CloudFormation sets each skipped resource to UPDATE_COMPLETE without changing it. Before the next update, make the resource and the template match, by hand or by changing the template."
- 02:84 | "marks it as rolled back ... you must fix it by hand" | WRONG | "CloudFormation sets the status of the specified resources to UPDATE_COMPLETE" (https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html) | Fix: "CloudFormation then sets it to UPDATE_COMPLETE without changing it, so it no longer matches the template. Before the next update, make the two match, by hand or by changing the template."
- 02:82 | "Fix, then continue the rollback, or retry the update" | WRONG (it reads as if a stack in UPDATE_ROLLBACK_FAILED can be updated) | CUR page: "A stack in the UPDATE_ROLLBACK_FAILED state can't be updated" | Fix: "Fix the cause and update again. If the rollback is stuck, continue the rollback first."
- 06:62 | "a new, empty database unless a policy keeps the old one" | WRONG (the policy keeps the old database, but the stack still gets a new, empty one) | UpdateReplacePolicy retains or backs up "the existing physical instance of a resource when it's replaced" (https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html) | Fix: "On a database that means a new, empty database. The old one and its data are deleted, unless UpdateReplacePolicy keeps it or takes a snapshot."
- 06:119 | a guard "such as a stack policy" against console changes or a lost permission | WRONG | "A stack policy applies only during stack updates. It doesn't provide access controls like an IAM policy." (https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html) | Fix: "Then I'd recommend a guard against the cause, such as IAM rules that block console changes to resources the stack manages, and regular drift detection."
- 06:130 | "Every other failure is a CloudFormation failure." | WRONG (overstated) | The CDK troubleshooting page lists "forbidden: null" (asset bucket) and "--app is required" (synthesis) (https://docs.aws.amazon.com/cdk/v2/guide/troubleshooting.html) | Fix: "Most other deploy failures are CloudFormation failures. Read the stack events, exactly as above. Errors in synthesis or asset upload come before CloudFormation starts, and the CLI prints them."
- 16:129 and 16:131 (scenario 13) | explains "'already exists'" as a fixed-name replacement | WRONG (misleads) | The fixed-name case gives a different error: "CloudFormation cannot update a stack when a custom-named resource requires replacing. Rename 'MyResource###' and update the stack again." (https://repost.aws/knowledge-center/cloudformation-custom-name) | Fix for step 2: "If the change needs replacement and the resource has a fixed name, the error is different: 'CloudFormation cannot update a stack when a custom-named resource requires replacing.'" Fix for step 4: "'Already exists' usually means an object with that name was made outside the stack. Import it or rename." Add that KC page and https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-name.html to the Docs line at 16:133.
- 19:55 (Q48) | "Retain (or Snapshot) ... The database stays" | WRONG | "The Snapshot option creates a snapshot of the resource before that resource is deleted." (https://repost.aws/knowledge-center/delete-cf-stack-retain-resources) | Fix: "Update the stack so the database has DeletionPolicy: Retain, then delete the stack. The database stays, outside any stack. Snapshot does not keep it: CloudFormation takes a snapshot, then deletes the database." Also worth adding: troubleshooting.html says a change to DeletionPolicy alone may not count as an update. If the update reports no changes, also change a Metadata value.
- 17:17 (P2) | "the nineteen keep their new state ... fix the one resource and update again" | WRONG (imprecise) | The page says preserve keeps successful resources while "rolling back failed resources to their last known stable state". CloudFormation "stops at the first failure in each independent provisioning path". "Immutable update types aren't supported." (https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html) | Fix: "If the update used preserve successfully provisioned resources, the resources that finished keep their new state, and the failed one goes back to its last stable state. Resources that depend on it are not updated. The stack is UPDATE_FAILED. I fix the cause, then retry or update again. This option does not work when the update replaces a resource."
- 04:19 | CDK drift cell says "CloudFormation drift detection" | OUTDATED | "cdk drift calls CloudFormation's drift detection operation" (https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-drift.html) | Fix: "cdk drift, which runs CloudFormation drift detection"
- 06:17 | "CloudTrail shows the call CloudFormation made for you." | UNSUPPORTED by the cited pages (the claim is true) | The invokedBy field is "The name of the AWS service that made the request" (https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html) | Fix: keep the text and add this source.
- Moved links | OUTDATED (they return 301 but still load the right page):
  - 06:73 (DeletionPolicy and UpdateReplacePolicy) and 04:66 (DeletionPolicy). The page banner says "Please update your bookmarks and links". Use https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html and https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html
  - 06:89 resource-import.html. Use https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources.html
- Links that load but do not hold the claim | URL WRONG PAGE:
  - 06:138 outputs-section-structure.html does not state the export rule. Use https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html
  - 06:138 and 16:141 bootstrapping.html has neither the error message nor the cross-account roles. Add https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html
- Missing sources (the claims are true):
  - "JSON or YAML" (06:12) is on https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-formats.html, not Welcome.html.
  - Replacement True, False or Conditional (06:61) is on https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ResourceChange.html

2. OPEN QUESTIONS

Q1. Run it on the root stack. The KC says: "You must start the rollback from the root stack, not the nested stack." (https://repost.aws/knowledge-center/cloudformation-update-rollback-failed). The API page says: "Don't specify the name of a nested stack". The name format is "NestedStackName.ResourceLogicalID", and the API page warns: "Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack." The CUR page says to find the name in the child stack's ARN, for example "WebInfra-Storage-Z2VKC706XKXT". It also says --force-rollback skips failed resources "across all nested levels".
Text for <!--CFN-NESTED--> (it also fits 06:47): "Run it on the root stack, not on the nested stack. NestedStackName is the nested stack's full name from its ARN, not its logical ID in the parent template."
Optional third sentence: "To skip every resource whose rollback failed, nested ones included, use --force-rollback instead of --resources-to-skip."

Q2. Yes, they match. stack-failure-options.html: "Specify the --disable-rollback option or on-failure DO_NOTHING enumeration during a create-stack operation". update-stack uses the same flag.
- The stack ends in "CREATE_FAILED or UPDATE_FAILED". In an update, the failed resources roll back "to their last known stable state".
- From there you can choose "Retry", "Update" (keep preserve turned on) or "Roll back". Roll back uses rollback-stack, which "will delete a stack if it doesn't contain a last known stable state".
- continue-update-rollback does not apply here. It is only for UPDATE_ROLLBACK_FAILED.
- Limit: "Disabling rollback isn't supported for immutable update operations." Suggested addition to 06:37: "It does not work for an update that replaces a resource."
- Note: express mode, which you must opt into, "disables rollback by default" (cloudformation-express-mode.html).

Q3. "FORCE_DELETE_STACK - Delete the stack if it's stuck in a DELETE_FAILED state due to resource deletion failure." (https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html). In the console it "retains all resources that failed to delete, and retains dependencies of those resources" (cfn-console-delete-stack.html).

Q4. "The default timeout for your custom resource is 3600 seconds (1 hour). If no response is received during this time, the stack operation fails." (template-custom-resources.html). ServiceTimeout must be "an integer from 1 to 3600" (https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-cloudformation-customresource.html). Suggested addition to 06:109: "Set ServiceTimeout on the custom resource to fail sooner."

Q5. "After you set a stack policy, all of the resources in the stack are protected by default." It cannot be removed: "After you apply a stack policy, you can't remove it from the stack, but you can use the AWS CLI to modify it." To override it for one update, "create a temporary policy that overrides the stack policy ... The override policy doesn't permanently change the stack policy." This uses --stack-policy-during-update-body and needs the SetStackPolicy permission (protect-stack-resources.html). 06:78 is correct.

Q6. Yes to both. "CloudFormation always uses that role for all operations that are performed on that stack." "Before you specify a service role, ensure that you have permission to pass it (iam:PassRole)." Later users can use the role "regardless of whether those users have the iam:PassRole permission" (using-iam-servicerole.html).

Q7. Yes. "When in this state, only a delete operation can be performed." (view-stack-events.html).

Q8.
- --no-rollback leaves "a failed, paused state". Also, "deployments that cause resource replacements will always fail" (ref-cli-cmd-deploy.html).
- cdk rollback rolls "a failed or paused stack" back "to its last stable state". It needs "v23 of the bootstrap template" and has --force and --orphan options (https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-rollback.html).
- Bootstrapping: "By default, the stack name is CDKToolkit". It creates an S3 bucket, an ECR repository and IAM roles.
- The error is: "SSM parameter /cdk-bootstrap/hnb659fds/version not found. Has the environment been bootstrapped? Please run 'cdk bootstrap'" (bootstrapping-env.html).
- Nuance: the cdk deploy page says small stacks "without assets" can deploy without bootstrapping.
- Suggested addition to 06:136: "It does not work when a change replaces a resource."

Q9. Confirmed. "After another stack imports an output value, you can't delete the stack that is exporting the output value or modify the exported output value." (using-cfn-stack-exports.html).

3. CONFIRMED

About 105 claims confirmed:
- the rest of 06
- 01 and 04 within my area, except 04:19
- scenarios 9 to 12 and 14
- P11: cli.html says the CLI "accounts for dependencies between stacks". No page says what happens to a third stack that does not depend on the second.
- practice questions 5, 6, 22, 23, 41 and 45

Cited URLs that load and support their claims. These are under docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/ unless noted:
- Welcome, troubleshooting, view-stack-events, stack-failure-options, using-cfn-rollback-triggers, using-cfn-updating-stacks-continueupdaterollback
- using-cfn-protect-stacks, using-cfn-updating-stacks-changesets, protect-stack-resources, using-cfn-stack-drift, using-cfn-nested-stacks
- using-iam-servicerole, template-custom-resources, using-cfn-updating-stacks-update-behaviors
- aws-attribute-deletionpolicy, aws-attribute-updatereplacepolicy and resource-import (all three through a redirect)
- APIReference/API_ContinueUpdateRollback
- cdk/v2/guide: home, bootstrapping, ref-cli-cmd-deploy
- AmazonECS: deployment-circuit-breaker
- KC: cloudformation-update-rollback-failed, cloudformation-stack-delete-failed, cloudformation-lambda-resource-delete
