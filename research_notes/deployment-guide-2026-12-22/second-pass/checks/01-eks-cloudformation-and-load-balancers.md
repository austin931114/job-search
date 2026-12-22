# Fact-check A: EKS upgrades, CloudFormation signals and StackSets, ALB 5xx

Checked 2026-12-22. I read the docs.aws.amazon.com and aws.amazon.com pages directly. None of them shows a "last updated" date, except the What's New post (dated Jul 1, 2026).

**repost.aws Knowledge Center (KC) pages could not be read.** Every repost.aws URL returned HTTP 403 to the fetch tool. The old aws.amazon.com/premiumsupport URLs redirect (301) to repost.aws. For KC articles (claims 4, 8 and 16), the titles and URLs are confirmed. What the articles say comes only from search-engine excerpts, so those quotes may not be word for word. Check them in a browser before publishing.

**Main corrections**
1. An EKS cluster can now be rolled back to the previous minor version within 7 days (What's New, Jul 1, 2026). "No downgrade" is out of date.
2. Upgrade insights currently do not block a control-plane upgrade. AWS has "temporarily rolled back" the rule that required `--force`.
3. The EKS docs never say what state a node group is left in after a failed update (claim 2).
4. Two pages contradict each other on node group rollback. The API reference says a node group can't be rolled back. The user guide now describes how to roll one back.

---

### 1. Phases of a managed node group (MNG) update; PodEvictionFailure after 15 minutes unless forced
- **Verdict:** Confirmed, with one refinement.
- **Quote:** "It drains the Pods from the node. If the Pods don't leave the node within 15 minutes and there's no force flag, the upgrade phase fails with a PodEvictionFailure error."
- **Read:** https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html (no date shown); also https://docs.aws.amazon.com/eks/latest/userguide/update-managed-node-group.html
- **Refinement:** The 15-minute rule applies to any Pod that doesn't leave the node, not only Pods covered by a PodDisruptionBudget (PDB). The page lists two known causes:
  - "Aggressive PDB": a strict PDB, or several PDBs on one Pod.
  - A Deployment that tolerates all taints.
- **Nuances:**
  - There are two update strategies, `DEFAULT` and `MINIMAL`. Default launches new nodes first. Minimal cordons all nodes at the start and terminates old nodes before launching new ones. Both use the 15-minute rule.
  - Setup phase: EKS creates a new launch template version and points the Auto Scaling group at it.
  - Scale-up phase has its own timeout. Each new node must join within 15 minutes, or the update fails with `NodeCreationFailure`. Causes: AZ capacity, EC2 quota, custom user data, nodes not Ready.
  - Old nodes are cordoned and labelled `node.kubernetes.io/exclude-from-external-load-balancers=true`. After each Pod is evicted, EKS waits 60 s before terminating.
  - The console's "Force update" option "doesn't respect Pod disruption budgets".
  - Some actions never respect PDBs: changing the scaling config (lowering `desiredSize`), AZRebalance, and reducing desired count.
  - If Cluster Autoscaler scales up during the scale-down phase, the workflow exits without restoring the original size.
  - A missing `eks:node-manager` ClusterRole (it needs `pods/eviction create`) shows up as `AccessDenied`.

### 2. Node group state after a failed update
- **Verdict:** Not found. No EKS page says whether already-replaced nodes are kept or whether anything is reverted.
- **What the docs do say:**
  - The update record (`describe-update`) gets status `Failed`. Its `errors[]` list holds an `errorCode`, for example `PodEvictionFailure` or `NodeCreationFailure`. Source: "Any errors associated with a Failed update." (API_Update)
  - You can retry with force: "If an update fails because all Pods can't be drained, you can force the update after it fails to terminate the old node…" (API_UpdateNodegroupVersion)
  - The API reference says: "You cannot roll back a node group to an earlier Kubernetes version or AMI version."
  - The user guide now contradicts this: "You can roll back a managed node group using the UpdateNodegroupVersion API with the previous Kubernetes version". This applies when you roll back the cluster (claim 5). The user guide is newer.
- **Read:**
  - https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateNodegroupVersion.html
  - https://docs.aws.amazon.com/eks/latest/APIReference/API_Update.html
  - https://docs.aws.amazon.com/eks/latest/APIReference/API_ErrorDetail.html
  - update-managed-node-group.html, managed-node-update-behavior.html, managed-node-groups.html, troubleshooting.html (all in the EKS user guide)
  - No dates shown.
- **Suggested wording for the guide:** "The update is marked Failed with an error code. Fix the blocker, or rerun `update-nodegroup-version --force`." If the guide says nodes are left mixed, label it as an inference. The Auto Scaling group already points at the new launch template version, and nodes are replaced a few at a time. Check with `kubectl get nodes -L eks.amazonaws.com/nodegroup-image`.

### 3. updateConfig: maxUnavailable and maxUnavailablePercentage
- **Verdict:** Confirmed.
- **Quote:** "The maximum unavailable has a quota of 100 nodes. The default value is one node."
- **Read:**
  - https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html
  - https://docs.aws.amazon.com/eks/latest/APIReference/API_NodegroupUpdateConfig.html
  - No dates shown.
- **Details:**
  - `maxUnavailable`: minimum 1, maximum 100.
  - `maxUnavailablePercentage`: 1 to 100, "up to 100 nodes at once".
  - One of the two must have a value. `updateStrategy` is `DEFAULT` or `MINIMAL`.
- **Nuances:**
  - Set it with UpdateNodegroupConfig (console: Edit → Node group update configuration → Number or Percentage).
  - The surge at scale-up is the larger of 2 × the number of AZs or maxUnavailable. Example from the docs: 5 AZs with maxUnavailable 1 can launch up to 10 nodes; maxUnavailable 20 launches 20.
  - So the surge needs EC2 quota, capacity and free IP addresses.
  - A node group rollback uses the same settings.

### 4. Knowledge Center article for MNG update failures
- **Verdict:** Found. URL and title confirmed; the page body was not readable (403).
- **URLs:**
  - https://repost.aws/knowledge-center/eks-node-group-update-failures ("Troubleshoot Amazon EKS node group update failure"). The old premiumsupport URL redirects here.
  - https://repost.aws/knowledge-center/eks-managed-node-group-update ("Troubleshoot Amazon EKS managed node group update issues").
- **First checks (from search excerpts, not word for word):**
  - Read the error with `aws eks describe-update`. The message reads "Reached max retries while trying to evict pods from nodes in node group …".
  - Find the PDB that blocks eviction: run `kubectl get pdb --all-namespaces` and look at ALLOWED DISRUPTIONS.
  - If control-plane audit logs are on, run a CloudWatch Logs Insights query on eviction calls. `responseObject.message` gives the PDB reason. One article says "the maximum number of retries for an eviction pod is 20". A Pod with 20 or more failures is the blocker.
  - Fix: relax or temporarily remove the PDB, or rerun with `--force`. Excerpts warn that force can make quorum-based apps temporarily unavailable. Also look for workloads that tolerate all taints.
- **Also covered:** `UPDATE_FAILED` with "invalid release version", when the cluster and the MNG are updated in the same CloudFormation stack.
- **Date:** not visible.

### 5. Cluster upgrades: one minor version at a time, no downgrade, order, version skew, insights
- **Verdict:** Partly wrong. "No downgrade" is out of date; the rest is confirmed.
- **Quotes:**
  - "Because Amazon EKS runs a highly available control plane, you can update only one minor version at a time."
  - "You can roll back the Kubernetes version of an Amazon EKS cluster to the previous minor version within 7 days of upgrading."
  - "Starting from Kubernetes version 1.28, kubelet can be up to three minor versions older than kube-apiserver."
  - "Amazon EKS cluster insights automatically scan clusters against a list of potential Kubernetes version upgrade impacting issues such as deprecated Kubernetes API usage."
- **Read:**
  - https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
  - https://docs.aws.amazon.com/eks/latest/userguide/cluster-insights.html
  - https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html
  - https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-eks-version-rollback/ (**Posted Jul 1, 2026**)
  - https://docs.aws.amazon.com/eks/latest/best-practices/cluster-upgrades.html
- **Correct version:**
  - Upgrade one minor version at a time.
  - Order: control plane, then nodes, then add-ons and cluster apps, then clients such as kubectl.
  - A downgrade is possible only as a rollback to N-1, within 7 days of an in-place upgrade. It isn't possible:
    - for clusters created at the current version;
    - after a second upgrade;
    - after the automatic upgrade at the end of extended support.
  - Before a rollback, managed node groups must be rolled back first. Add-ons are not rolled back.
  - After 7 days: "you cannot downgrade". Create a new cluster and migrate.
  - Kubelet skew: n-3 for 1.28 and later, n-2 before that.
- **Nuances:**
  - A control-plane upgrade can't be paused or stopped. If EKS's checks fail, it reverts and the cluster stays on the old version.
  - It needs up to 5 free IP addresses in the cluster subnets, plus working security groups, subnets, IAM role and KMS key.
  - **The docs disagree** about node versions before a control-plane upgrade:
    - The troubleshooting page says the `update-cluster-version` API "rejects requests until you upgrade all Amazon EKS managed nodes to the current cluster version".
    - update-cluster.html also says that with kubelet 1.25 or later you "can update your cluster up to three versions ahead".
    - The guide should teach: bring nodes to the same version first.
  - Insights refresh every 24 h, and you can refresh them manually.
  - Deprecated APIs are checked over a rolling 30-day window, so a fixed issue can take up to 30 days to clear.
  - Insights don't detect deprecated CRD versions.
  - "Amazon EKS has temporarily rolled back a feature that required you to use a --force flag", so insights don't block an upgrade now. Rollback-readiness insights with ERROR or UNKNOWN status do block a rollback unless you use `--force`.
  - kubectl must be within one minor version of the control plane.
  - Add-ons are never upgraded automatically.

### 6. Support lifecycle: 14 months standard, 12 months extended, then automatic upgrade
- **Verdict:** Confirmed.
- **Quotes:**
  - "A minor version is under standard support in Amazon EKS for the first 14 months after it's released."
  - "If you haven't updated your cluster before the extended support period ends, your cluster is auto-upgraded to the oldest currently supported extended version."
- **Read:**
  - https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html (no date shown; calendar lists 1.37 as released Oct 1, 2026)
  - https://aws.amazon.com/eks/pricing/
- **Nuances:**
  - Cost per cluster-hour: $0.10 in standard support, $0.60 in extended (+$0.50). Extended billing starts at 00:00 UTC on the day standard support ends.
  - Extended support is on by default (upgrade policy `EXTENDED`). "If you disable extended support, your cluster will be auto-upgraded at the end of standard support."
  - "The auto-upgrade includes only the Kubernetes control plane." Managed and self-managed nodes stay on the old version, and add-ons must be updated by hand. "You won't receive any notification before the update."
  - A cluster auto-upgraded at the end of extended support can't be rolled back.
  - Today standard support covers 1.35 to 1.37 and extended support covers 1.32 to 1.34. Standard support for 1.34 ended Dec 2, 2026.

### 7. CreationPolicy / ResourceSignal and cfn-signal; current URLs
- **Verdict:** Confirmed. The pages now live in the Template Reference Guide.
- **Quote:** "If the resource receives a failure signal or doesn't receive the specified number of signals before the timeout period expires, the resource creation fails and CloudFormation rolls the stack back." Also: "The maximum time that you can specify is 12 hours."
- **Current URLs** (no date shown):
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-creationpolicy.html. The old UserGuide/… path still serves the same page, with the banner "This is the new CloudFormation Template Reference Guide. Please update your bookmarks".
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-helper-scripts-reference.html
- **Nuances:**
  - Defaults: Count 1, Timeout `PT5M`. Format is `PT#H#M#S`. "The timeout period starts after CloudFormation stabilizes the resource."
  - Supported resources: EC2::Instance, AutoScaling::AutoScalingGroup, CloudFormation::WaitCondition and AppStream::Fleet. The policy applies on create only. For updates, use UpdatePolicy.
  - For an Auto Scaling group, `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent` defaults to 100.
  - cfn-signal needs `--stack` and `--resource` (the logical ID). **`--region` defaults to `us-east-1`.** Use `-e $?` to pass on cfn-init's exit code.
  - No credentials are needed; CloudFormation checks that the instance belongs to the stack. If you pass credentials, they need `cloudformation:SignalResource`.
  - The rollback happens only if rollback is enabled. With "preserve resources" (disable rollback), the instance stays for debugging.

### 8. KC article for "failed to receive resource signals"
- **Verdict:** Causes confirmed in the official docs. KC URL found, page body not readable (403).
- **KC URLs:**
  - https://repost.aws/knowledge-center/cloudformation-failed-signal ("Troubleshoot failed signal error in CloudFormation")
  - Windows version: https://repost.aws/knowledge-center/cfn-windows-failed-signal-error
- **What the KC article says (search excerpts):**
  - The error appears "when CloudFormation doesn't receive success signals for resources that have a CreationPolicy attribute specified with a ResourceSignal in it".
  - Checks:
    - cfn-signal is installed;
    - no syntax errors or wrong values (stack, logical ID, Region);
    - logs: `/var/log/cloud-init-output.log`, `cloud-init.log`, `cfn-init.log`, `cfn-init-cmd.log`, `cfn-wire.log`;
    - compare the signal time with the failure time in stack events;
    - the timeout is long enough;
    - signals sent from outside the instance must use the SignalResource API.
- **Official docs, read directly:** https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html, section "Wait condition didn't receive the required number of signals…". Quotes:
  - "Ensure that the AMI you're using has the CloudFormation helper scripts installed."
  - "Verify that the cfn-signal command was successfully run on the instance."
  - "Verify that the instance has a connection to the Internet."
- **Exact error strings:**
  - "Failed to receive N resource signal(s) within the specified duration" appears in KC excerpts.
  - "Received 0 SUCCESS signal(s) out of 1 … MinSuccessfulInstancesPercent" was **not found on any official page I could read**. Treat it as unverified.
- **Nuances:**
  - Private subnets need a NAT gateway or the interface endpoint `com.amazonaws.<region>.cloudformation` (private DNS on, security group allows 443).
  - WaitCondition handles also need S3 access to `cloudformation-waitcondition-<region>` through the endpoint policy. Source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/vpc-interface-endpoints.html
  - Helper scripts are not preinstalled on "Optimized AMIs, such as ECS Optimized Image".
  - To read the logs, disable rollback, "or else CloudFormation deletes the instance", or send the logs to CloudWatch.
  - If the stack is in `UPDATE_ROLLBACK_FAILED` because signals never arrived: "Use the signal-resource command to manually send the required number of successful signals", then run ContinueUpdateRollback.
  - "User data fails before cfn-signal runs" (for example `bash -e` exits early) is a common real-world cause. The official doc words it as "verify cfn-signal ran".

### 9. UpdatePolicy AutoScalingRollingUpdate: WaitOnResourceSignals and MinSuccessfulInstancesPercent
- **Verdict:** Confirmed. Too few signals means the update fails and the stack rolls back.
- **Quotes:**
  - "Specifies the percentage of instances in an Auto Scaling rolling update that must signal success for an update to succeed."
  - "If the PauseTime is exceeded before CloudFormation receives the expected signals, the update fails."
- **Read:** https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatepolicy.html (no date shown)
- **Nuances:**
  - MinSuccessfulInstancesPercent defaults to 100 and rounds to the nearest tenth of a percent: with 5 instances at 50%, 3 must signal. It requires `WaitOnResourceSignals: true`. An instance that doesn't signal within PauseTime is "assumed… wasn't updated".
  - PauseTime works as the signal timeout. Default `PT5M`, maximum `PT1H`.
  - "When CloudFormation rolls back an update, it uses the UpdatePolicy configuration specified in the template before the current stack update."
  - "A short PauseTime can cause the rollback to fail", which leaves the stack in UPDATE_ROLLBACK_FAILED. Fix: signal-resource, then continue-update-rollback.
  - Other defaults: MaxBatchSize 1 (maximum 100), MinInstancesInService 0 (set it to at least MinSize), MinActiveInstancesPercent 100.
  - Use SuspendProcesses during the update. Lifecycle hooks must complete with CONTINUE.
  - Rolling updates "don't honor the instance maintenance policy". The newer AutoScalingInstanceRefresh policy is an alternative, but the two policies can't be used together.

### 10. StackSets permissions
- **Verdict:** Confirmed.
- **Quotes:**
  - "AWSCloudFormationStackSetAdministrationRole – This role is deployed to the administrator account. AWSCloudFormationStackSetExecutionRole – This role is deployed to all accounts where you create stack instances."
  - "Activate trusted access with AWS Organizations. This action allows CloudFormation to create a service-linked role in the management account."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-activate-trusted-access.html
  - stacksets-concepts.html and stacksets-orgs-associate-stackset-with-org.html (same guide)
- **Nuances, self-managed:**
  - The execution role "must have this exact name" unless you set a custom name. It trusts the administrator account (or a specific admin role).
  - The admin role trusts `cloudformation.amazonaws.com`. For Regions that are off by default, it also needs the Regional principal, for example `cloudformation.ap-east-1.amazonaws.com`.
  - The caller needs `iam:PassRole` on the admin role, even when no ARN is passed.
  - The sample execution-role template grants `"Action": "*"`, so scope it down.
  - Typical failure: "Account … should have 'AWSCloudFormationStackSetExecutionRole' role with trust relationship to Role 'AWSCloudFormationStackSetAdministrationRole'."
- **Nuances, service-managed:**
  - Organizations must have all features enabled. Only an admin in the management account can turn on trusted access.
  - It creates the service-linked roles `…StackSetsOrgAdmin` and `…OrgMember`, plus a `stacksets-exec-*` role (AdministratorAccess) in each target account. A custom execution role template is also possible.
  - Delegated admins must pass `--call-as DELEGATED_ADMIN`.
  - Stacks are never deployed to the management account.
  - Delegated admins must be deregistered before trusted access can be turned off.
  - The pages disagree on nested stacks, macros and transforms: one says they are unsupported; the concepts page says a custom execution role allows them.

### 11. StackSets operation preferences, failure tolerance and instance status
- **Verdict:** Confirmed. When failures exceed the tolerance, the operation stops in that Region and later Regions are skipped.
- **Quotes:**
  - "If the number of failed stacks within a Region exceeds the failure tolerance… CloudFormation cancels the operation in any remaining Regions."
  - From the API reference: "If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-troubleshooting.html
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concurrency-mode.html
  - https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_StackSetOperationPreferences.html
- **Details:**
  - Maximum concurrent accounts: a count or a percentage. Default 1; percentages round down but never below 1.
  - Failure tolerance is per Region: a count or a percentage. **Default 0**; percentages round down.
  - Region concurrency: Sequential (default) or Parallel. Region order is the "Deployment order".
  - Concurrency mode:
    - Strict failure tolerance (default): max concurrency is at most tolerance + 1.
    - Soft failure tolerance: tasks already queued still finish, so failures can go above the tolerance.
- **Status:**
  - "A stack operation failed, and the stack instance status is OUTDATED" (DetailedStatus `FAILED`). Instances that were never attempted show `CANCELLED`.
  - A failed delete shows `INOPERABLE`. Such instances are excluded from updates; delete them with RetainStacks.
  - Other statuses: `SKIPPED_SUSPENDED_ACCOUNT`, `FAILED_IMPORT`.
- **Where to find the status reason:**
  - Stack instances tab, filtered by Last operation ID ("statuses and status reasons").
  - `list-stack-instances` or `describe-stack-instance` (`StatusReason`), and `list-stack-set-operation-results`.
  - The root cause is in the stack's own events (in the target account and Region), "Status reason" column. A failed create shows the stack as DELETED; a failed update shows FAILED.
- **Nuances:**
  - An operation can report `SUCCEEDED` even though some instances failed, if the tolerance allows it. Check `StatusDetails.FailedStackInstancesCount`.
  - In service-managed mode, a failed role provisioning skips all instances and the operation still shows SUCCEEDED.
  - Operation preferences "don't apply to AutoDeployment".
  - To retry: fix the cause, then update the StackSet.
  - Common causes: missing permissions in the target account, names that must be globally unique (S3), wrong account ID, missing trust, quotas, the per-StackSet stack limit, termination protection (blocks deletes).

### 12. ALB 502, 503 and 504: meaning and causes
- **Verdict:** Confirmed. The full cause lists are longer.
- **Quotes:**
  - 503: "The target groups for the load balancer have no registered targets, or all of the registered targets are in an unused state."
  - 504: "The load balancer established a connection to the target but the target did not respond before the idle timeout period elapsed."
  - Idle timeout: "By default, Elastic Load Balancing sets the idle timeout value for your load balancer to 60 seconds."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html
- **502 causes:**
  - TCP RST from the target when connecting.
  - ICMP unreachable: check traffic from the load balancer subnets to the targets.
  - The target closed the connection (RST or FIN) mid-request. Check whether the target's keep-alive is shorter than the ALB idle timeout.
  - Malformed response or invalid headers; response headers over 32 KB.
  - The deregistration delay ran out during a request.
  - Lambda targets: response over 1 MB, timeout, error or throttling.
  - SSL handshake error with the target.
- **503 causes:** the line quoted above, or target optimizer rejecting the request.
- **504 causes:**
  - Connection to the target timed out (10 s).
  - The target didn't answer before the idle timeout.
  - The network ACL blocks return traffic on ephemeral ports (1024 to 65535).
  - Content-Length larger than the body.
  - Lambda connection timeout.
  - SSL handshake timeout (10 s).
- **Nuances:**
  - All of these codes are generated by the load balancer (`HTTPCode_ELB_*`). A 502, 503 or 504 sent by the app itself counts as `HTTPCode_Target_5XX`.
  - Idle timeout range: 1 to 4000 s. Advice: make the app's idle/keep-alive timeout longer than the ALB's.
  - With cross-zone load balancing off, an AZ with no targets (or an empty subnet) causes 503s.
  - "If a deregistering target terminates the connection before the deregistration delay elapses, the client receives a 500-level error response."
  - 460 means the client closed the connection first.

### 13. All targets unhealthy: the ALB fails open
- **Verdict:** Confirmed.
- **Quote:** "If a target group contains only unhealthy registered targets, the load balancer routes requests to all those targets, regardless of their health status." The page adds: "if all targets fail health checks at the same time in all enabled Availability Zones, the load balancer fails open."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-health
- **Conditions and nuances:**
  - Fail-open applies only to *registered, unhealthy* targets. If there are no targets or all are `unused`, the result is a 503.
  - It can be tuned with target group health settings:
    - Routing failover: `unhealthy_state_routing.minimum_healthy_targets.count`, default 1. Below the threshold, traffic goes to all targets, including unhealthy ones.
    - DNS failover: `dns_failover…count` defaults to 1, percentage defaults to off. Unhealthy zones' load balancer IPs are taken out of DNS. If every zone is unhealthy, traffic goes to all zones.
  - With cross-zone load balancing off, thresholds apply per zone.
  - The metric `UnhealthyRoutingRequestCount` counts fail-open requests.
  - In practice, clients see app errors (Target 5xx), not an ALB 503.

### 14. Health check reason codes; deregistration delay 300 s
- **Verdict:** Confirmed. All six codes are in the reason-code table.
- **Quote:** "By default, Elastic Load Balancing waits 300 seconds before completing the deregistration process, which can help in-flight requests to the target to complete."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
- **Nuances:**
  - The full list also has `Elb.RegistrationInProgress`, `Elb.InternalError`, `Target.NotInUse`, `Target.InvalidState`, `Target.IpUnusable` and `Target.HealthCheckDisabled`. "Elb*" codes come from the load balancer side and "Target*" codes from the target side.
  - States: initial, healthy, unhealthy, unused, draining, unavailable.
  - Defaults for instance and IP targets: interval 30 s, timeout 5 s, healthy threshold 5, unhealthy threshold 2, matcher 200, path `/`.
  - Health checks use User-Agent `ELB-HealthChecker/2.0`; the Host header is the target's IP.
  - Deregistration delay can be 0 to 3600 s. A target shows `draining` until the delay expires, even if it finished early, then becomes `unused`. Deregistering lowers HealthyHostCount but doesn't raise UnHealthyHostCount.

### 15. ELB vs Target 5XX metrics; target_status_code "-"
- **Verdict:** Confirmed. The meaning of "-" is a bit wider than "no response".
- **Quotes:**
  - Metrics: "The number of HTTP 5XX server error codes that originate from the load balancer. This count does not include any response codes generated by the targets."
  - Access logs: "This value is recorded only if a connection was established to the target and the target sent a response. Otherwise, it is set to -."
- **Read** (no dates shown):
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html
  - https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html
- **Correct version:** "-" means there was no target response. Either no connection was made, or the target never answered.
- **Nuances:**
  - Per-code ELB metrics exist: `HTTPCode_ELB_500/502/503/504_Count`. Target metrics exist only by class (`HTTPCode_Target_5XX_Count`).
  - Use the Sum statistic. Metrics are reported only when non-zero and leave out health checks.
  - Pair them with `TargetConnectionErrorCount` and `TargetResponseTime` (which equals `target_processing_time`).
  - Access logs are off by default. They arrive every 5 minutes, best effort.
  - The processing-time fields are `-1` when the request couldn't be sent or the target didn't respond.
  - `target:port` is "-" for Lambda targets or requests blocked by WAF.

### 16. KC articles for ALB 502, 503 and 504
- **Verdict:** Found. URLs and titles confirmed; page bodies not readable (403). First checks below come from search excerpts.
- **502:** https://repost.aws/knowledge-center/elb-alb-troubleshoot-502-errors ("Troubleshoot 502 errors in Application Load Balancer"). The official troubleshooting page links to it.
  - First, find the source: "If the HTTPCode_ELB_502_Count metric has data points, then your load balancer is the source of the error." In access logs, `elb_status_code` 502 with `target_status_code` "-" means the same.
  - Then work through the scenarios:
    - target TCP RST: allow TCP from the load balancer, check keep-alive;
    - Lambda: check `error_reason`;
    - malformed headers: take a packet capture;
    - early deregistration: look for CloudTrail `DeregisterTargets` events.
- **503:** https://repost.aws/knowledge-center/alb-troubleshoot-503-errors ("Troubleshoot 503 errors from Application Load Balancer").
  - Check registered targets (`describe-target-health` or the console) and register any that are missing.
  - Confirm the target group is attached to the Auto Scaling group.
  - With cross-zone off, every enabled AZ needs targets.
  - "Unhealthy targets alone don't cause an Application Load Balancer to return a 503 error."
- **504:** https://repost.aws/knowledge-center/504-error-alb ("Troubleshoot Application Load Balancer 504 errors").
  - Check whether `HTTPCode_ELB_504_Count` has data. If it has none, the app servers returned the 504.
  - Compare the `TargetResponseTime` Maximum with the idle timeout (default 60 s). Raise the timeout only for long-running work.
  - For Lambda, check `Duration`.
  - Check the security groups on the load balancer and the targets.
- **Related KC articles:**
  - https://repost.aws/knowledge-center/elb-alb-http-connection-errors
  - https://repost.aws/knowledge-center/eks-http-504-errors
- **Date:** not visible.
