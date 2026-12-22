# Fact check: IAM, CloudTrail, Systems Manager and the Leadership Principles (2026-12-22)

One agent opened each page the drafts cited in this area and tried to refute each claim. A reference such as 06:46 means draft section 06, line 46, before the fixes. The fixes were applied, sometimes reworded, after the facts in dispute were read again on the live page. See `research/19-deployment-interview-guide-2026-12-22.md`.

Scope as assigned. No guide file touched. Most important first.

1. PROBLEMS

1. 13:18 and 16:300 | link troubleshooting-managed-nodes.html | URL BROKEN | HTTP 302 to the generic userguide page | use https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-troubleshooting-managed-nodes.html

2. 13:26 | link send-commands-velocity.html | URL BROKEN | HTTP 302 to the same generic page | use https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors

3. 13:23 and 19:42 (Q37) | "how many failures stop the command"; "once that many have failed" | WRONG (off by one; ignores running nodes) | "If you specify 3, for example, the system stops sending the command when the fourth error is received." "Invocations that are already running a command when max-errors is reached are allowed to complete" (send-commands-multiple.html) | 13:23: "...and the error threshold sets how many failures are allowed. One more failure stops the command from being sent to more nodes. Nodes already running it still finish. Nodes already finished stay changed." Q37: "It sets how many failures are allowed. One more failure stops sending to more nodes. Running nodes finish. Finished nodes stay changed."

4. 12:43 | "management events (calls that create, change or delete resources)" | WRONG (too narrow) | "read-only events include the Amazon EC2 DescribeSecurityGroups and DescribeSubnets API operations" https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html; event history by default "uses an attribute filter to exclude read-only events" https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html | "...keeps 90 days of management events for each Region, both changes and reads such as Describe calls. The console hides reads by default. Clear the Read-only filter to see them."

5. 12:25 | "new instances stop at once with Client.InternalError" | WRONG (stop is a different EC2 state; cited page lacks the error) | "Client.InternalError: Client error on launch. Problem: Amazon EC2 Auto Scaling tries to launch an instance that has an encrypted EBS volume, but the service-linked role does not have access to the AWS KMS customer managed key" https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-instancelaunchfailure.html | "...new instances fail to launch with Client.InternalError: Client error on launch." Add this URL at 12:28.

6. 01:24 | "pull the image and secrets (the ECS task execution role, or the EKS node role)" | WRONG for EKS | node role: "Permissions for the kubelet to use container images" https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html; secrets use the service account's role: "When the ASCP assumes the IAM role, it gets access to the secrets you authorized" https://docs.aws.amazon.com/secretsmanager/latest/userguide/integrating_ascp_irsa.html | "One role lets the platform start the container. On ECS, the task execution role pulls the image and fetches secrets. On EKS, the node role pulls the image. Another role lets your code call AWS (the ECS task role, or a role for the pod's service account). On EKS, the pod's role also reads Secrets Manager secrets."

7. 13:5, 13:14 and 16:297 | "only if ... the instance has an instance profile" | OUTDATED | "Using Default Host Management Configuration, you can manage EC2 instances without having to manually create an AWS Identity and Access Management (IAM) instance profile." Needs IMDSv2 and SSM Agent 3.2.582.0 or later. https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html | 13:5 and 13:14: "Systems Manager permissions from an instance profile or from Default Host Management Configuration". 16:297: "Does the instance get Systems Manager permissions, from its instance profile or from Default Host Management Configuration?"

8. 16:294 to 299 (scenario 31) | checks only the instance side | UNSUPPORTED as a full answer | official causes include "No permission to start a session" and "the Session Manager plugin must also be installed on your local machine" https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-troubleshooting.html | add: "Does the person have IAM permission to start a session, and is the Session Manager plugin installed for the CLI?"

9. 12:16 | "the KMS key policy must also allow the caller" | UNSUPPORTED as worded | access needs an allow "in a key policy, IAM policy, or grant"; "Unless the key policy explicitly allows it, you cannot use IAM policies to allow access to a KMS key." https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html | "For encrypted data, the caller also needs permission to use the KMS key. The key policy must allow this, directly or by letting IAM policies grant it. A grant can also give access."

10. 12:14 | no resource control policies | OUTDATED | "RCPs do not grant permissions" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html | add: "Resource control policies (RCPs), also set by an AWS Organization, limit access to resources in its accounts. SCPs, RCPs, boundaries and session policies only limit. They never grant."

11. 12:53 | rollback list | URL WRONG PAGE (claim true; AlarmThatSendsEmail.html covers none) | CloudFormation "rolls back the entire stack operation" https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html; instance refresh reverses "if any CloudWatch alarms you specify go into the ALARM state" https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html; CodeDeploy rolls back "when a monitoring threshold you specify is met" https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html | add these sources.

12. 13:46 | label meanings | URL WRONG PAGE (claim true; no cited page defines them) | defined at https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html | add it.

13. 18:5 | "in every loop round" | UNSUPPORTED (minor) | atoz: "Our conversations are guided by our Leadership Principles"; aboutamazon: technical roles spend "approximately half of the interview process" on technical assessments. Neither says every round. | "Expect principle questions in the phone screen and throughout the loop. For technical roles, Amazon says about half the process is technical."

14. 12:71 | "the role's trust policy doesn't name the service" | WRONG as an absolute | a new role may not have spread yet: "Changes that I make are not always immediately visible" (troubleshoot_general.html) | "If the service can't use the role, I first check that its trust policy names the service."

2. OPEN QUESTIONS

Q1. "By default, all requests are implicitly denied with the exception of the AWS account root user"; "An explicit deny overrides an explicit allow." https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html. "SCPs do not grant permissions"; the same holds for boundaries, RCPs and session policies (access_policies.html). "AWS allows the request only if both account policy evaluations allow the request." (cross-account page). KMS: see problem 9.

Q2. https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_general.html#troubleshoot_general_eventual-consistency: "do not include such IAM changes in the critical, high availability code paths of your application"; "verify that the changes have been propagated before production workflows depend on them."

Q3. "Some AWS operations additionally return an encoded message" with a 403 Client.UnauthorizedOperation; "Only certain AWS operations return an encoded authorization message." Needs sts:DecodeAuthorizationMessage. Example: EC2. https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html. Worth adding near 12:32: in some services, many denials now carry an authorization ID for GetRequestAuthorizationDetails https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied-authorization-id.html. Also "no CloudTrail logs are generated for IAM PassRole" (id_roles_use_passrole.html), so look for the failed create call.

Q4. "the past 90 days of management events in an AWS Region"; "It does not show data events, Insights events, or network activity events" (view-cloudtrail-events.html). Data events need a trail or event data store. "CloudTrail typically delivers logs within an average of about 5 minutes of an API call. This time is not guaranteed." (how-cloudtrail-works.html). Read events: see problem 4.

Q5. Default "40 TPS shared across all three API actions combined" (GetParameter, GetParameters, GetParametersByPath), per account and Region. Higher throughput: up to 10,000 TPS for GetParameter, "at a cost". Errors: "ThrottlingException or RateExceeded". Setting /ssm/parameter-store/high-throughput-enabled via update-service-setting or the console. https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html

Q6. AWSPENDING "will become the next current version when rotation finishes"; AWSPREVIOUS is the "last known good" version (describe-secret CLI reference). createSecret adds AWSPENDING; finishSecret "moves the label AWSCURRENT from the previous secret version to this version. Secrets Manager automatically adds the AWSPREVIOUS staging label to the previous version" https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_lambda-functions.html

Q7. "it must meet three requirements": the agent "installed and running", an instance profile on EC2, and endpoint connectivity. The same page names AmazonSSMManagedInstanceCore and DHMC (URL in problem 1). Endpoints: ssm, ssmmessages, ec2messages. Agent 3.3.40.0 and later uses ssmmessages "whenever available instead of the ec2messages" (setup-create-vpc.html).

Q8. Concurrency: "control the number of managed nodes that run a command simultaneously", default 50. Errors: see problem 3. Nodes never sent the command end as "Terminated". Delivery timeouts and Undeliverable nodes "don't count against the parent command's MaxErrors limit" (list-command-invocations CLI reference).

Q9. Valid. "You can use regular expression patterns with like and not like" (CWL_QuerySyntax-Filter.html). Alternation is standard regex, but no doc example shows it. Not run live.

Q10. All six quotes match word for word on both LP pages. Cuts end at sentence ends or use "...". Only change: Ownership's inner quotes became single. 18:6 matches atoz ("I" not "we", numbers, pause) and aboutamazon (STAR, two to three minutes).

3. CONFIRMED

About 80 claims. Cited URLs that load and support their claims (docs.aws.amazon.com):
- IAM: reference_policies_evaluation-logic, cross-account evaluation, id_roles_use_passrole, troubleshoot_roles, troubleshoot_general, troubleshoot_access-denied, access_policies_testing-policies
- STS: DecodeAuthorizationMessage
- KMS: key-policies (see 9)
- Auto Scaling: key-policy-requirements-EBS-encryption (key policy point only)
- CloudTrail: cloudtrail-user-guide, view-cloudtrail-events, logging-data-events, how-cloudtrail-works, CLI lookup-events
- CloudWatch: AlarmThatSendsEmail (12:52 only), AnalyzingLogData
- Config: WhatIsConfig
- SSM: what-is-systems-manager, setup-create-vpc, run-command, session-manager, Parameter Store, throughput, public AMI parameters
- Secrets Manager: intro, rotating-secrets (rotation only), troubleshoot_rotation
- ECS: secrets-envvar-secrets-manager, task_execution_IAM_role
- Amazon: atoz leadership-principles, atoz interview-loop, aboutamazon interview guide

Also confirmed from official pages the guide does not cite:
- RegisterTaskDefinition needs iam:PassRole (Service Authorization Reference).
- CloudFormation service roles need iam:PassRole.
- PingStatus shows Online or ConnectionLost.
- describe-secret shows rotation status and labels.
- Q49: PutParameter is logged in CloudTrail, and GetParameterHistory returns Value and LastModifiedUser.
- 01:52: the CloudTrail errorMessage "includes messages for authorization failures".
