# AWS services and limits: what changed in 2025 and 2026, and what the study site gets wrong

Checked on 2026-12-23. Scope: compute, serverless, storage, containers, networking, deployment tools, web and mobile services, IAM, monitoring and databases, as a support, DevOps, data or solutions interviewer might ask about them. Every fact below links to the AWS page it came from. Most sources are AWS documentation history pages, AWS quota pages and AWS What's New posts. Anything confirmed only from a secondary source, or not confirmed, is marked and listed under "Gaps and unconfirmed items".

The site files were only read, never edited. Line numbers are from 2026-12-23 and can move, because other sessions are editing the same files. Search for the item id or the quoted words if a line number no longer fits.

Short version: the site is mostly current. Other sessions refreshed it on 2026-12-22 and 2026-12-23, and all 37 AWS What's New links it cites say what the site says. Four items need a change, and about 20 numbers that change often should carry an "as of December 2026" note.

## Changes 2025-2026

Dates are when AWS posted the change (the documentation history date where no What's New post was checked). "More important" means an interviewer for the AWS Support Engineer (Deployment, or Web and Mobile) role could plausibly ask about it or a customer case could hinge on it.

| Change | Date | Source | Likely in interview |
|---|---|---|---|
| S3 Metadata generally available (object metadata kept as queryable tables) | 2025-01-27 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| CloudFormation stack refactoring: move resources between stacks without replacing them | 2025-02-06 | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/ReleaseHistory.html | Less important |
| API Gateway dual-stack (IPv4 and IPv6) endpoints for REST, HTTP and WebSocket APIs | 2025-03-28 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | Less important |
| VPC Route Server: dynamic routing inside a VPC | 2025-03-31 | https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html | Less important |
| CloudFront multi-tenant distributions and distribution tenants (for SaaS) | 2025-04-28 | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html | Less important |
| Aurora DSQL generally available | 2025-05-27 | https://docs.aws.amazon.com/aurora-dsql/latest/userguide/doc-history.html | Less important |
| API Gateway routing rules for REST custom domains (route on headers, paths or both) | 2025-06-03 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | Less important |
| IAM now requires role trust policies for known shared OIDC providers (such as GitHub Actions) to check specific token claims | 2025-06-06 | https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html | More important |
| S3 access denied (403) messages inside the same AWS Organization name the policy type and the reason | 2025-06-16 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | More important |
| IAM Access Analyzer internal access analyzers | 2025-06-16 | https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html | Less important |
| ECS default log driver mode changed from blocking to non-blocking | 2025-06-25 | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/document_history.html | More important |
| DynamoDB global tables with multi-Region strong consistency (MRSC) | 2025-06-30 | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DocumentHistory.html | Less important |
| ECS built-in blue/green deployments, no CodeDeploy needed (needs ALB, NLB or Service Connect) | 2025-07-15 (docs), 2025-07-17 (What's New) | https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-ecs-built-in-blue-green-deployments/ | More important |
| S3 Vectors preview: a new bucket type for vector search | 2025-07-15 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| SQS maximum message size 1 MiB (was 256 KiB) | 2025-08-04 | https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/ | More important |
| DynamoDB tables can switch capacity mode four times in 24 hours (was once) | 2025-08-12 | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DocumentHistory.html | Less important |
| S3 conditional deletes (delete only if the ETag matches) | 2025-09-16 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| EBS gp3 volumes up to 64 TiB, 80,000 IOPS and 2,000 MiB/s | 2025-09-26 | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html | More important |
| ECS Managed Instances: EC2 capacity that ECS manages for you | 2025-09-30 | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/document_history.html | Less important |
| EKS adds Kubernetes 1.34 | 2025-10-02 | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html | Less important |
| EBS volume copy: an instant point-in-time copy in the same Availability Zone | 2025-10-14 | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html | Less important |
| ECS built-in linear and canary deployments (ALB or Service Connect) | 2025-10-28 (docs), 2025-10-30 (What's New) | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/ | More important |
| S3 Object Lambda closed to new customers from 2025-11-07 (announced 2025-10-07) | 2025-11-07 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| CodeCatalyst, SSM Incident Manager, SSM Change Manager, Migration Hub and others listed as in maintenance (no new customers) | 2025-11-07 | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html | More important (CodeCatalyst) |
| CloudFront flat-rate pricing plans that a distribution can subscribe to | 2025-11-18 | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html | More important |
| API Gateway REST response streaming: up to 15 minutes, past the 10 MB and 29 second limits | 2025-11-19 | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html | More important |
| API Gateway developer portals, and enhanced TLS security policies for REST APIs | 2025-11-19 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | Less important |
| Regional NAT gateways that spread across Availability Zones by themselves | 2025-11-19 | https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html | More important |
| Aurora DSQL maximum cluster storage 256 TiB (was 128 TiB) | 2025-11-19 | https://docs.aws.amazon.com/aurora-dsql/latest/userguide/doc-history.html | Less important |
| EBS Recycle Bin can protect deleted EBS volumes | 2025-11-20 | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html | Less important |
| API Gateway REST private integration straight to an Application Load Balancer | 2025-11-21 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | More important |
| VPC encryption controls: enforce encryption in transit inside a VPC | 2025-11-21 | https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html | Less important |
| CloudFront mutual TLS for viewers, connection logs and Connection Functions | 2025-11-24 | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html | Less important |
| CodeCommit open to new customers again (closed since 2024-07-25) | 2025-11-25 | https://docs.aws.amazon.com/codecommit/latest/userguide/history.html | More important |
| Lambda Managed Instances: functions on EC2 capacity that Lambda manages | 2025-11-30 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | More important |
| Lambda runtimes for Node.js 24, Python 3.14 and Java 25 | 2025-12-01 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | Less important |
| S3 maximum object size 50 TB (was 5 TB). Uploads must be multipart, and one GET still returns at most 5 TB | 2025-12-02 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | More important |
| S3 Tables automatic replication and Intelligent-Tiering | 2025-12-02 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| API Gateway REST API as a target for Amazon Bedrock AgentCore Gateway | 2025-12-02 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | Less important |
| Support plans: Business Support+ (from $29 a month), Enterprise Support (from $5,000, was $15,000) and Unified Operations (from $50,000). Developer, Business and Enterprise On-Ramp end on 2027-01-01, except in GovCloud | Lineup change dated 2025-12-02 by the site (not re-checked); end date 2027-01-01 | https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html and https://aws.amazon.com/premiumsupport/pricing/ | More important |
| Lambda tenant isolation | 2025-12-06 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | Less important |
| Lambda .NET 10 runtime | 2026-01-08 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | Less important |
| EBS Elastic Volumes: a new change can start as soon as the last one completes, up to four times in 24 hours | 2026-01-15 | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html | More important |
| Lambda durable functions (multi-step workflows inside a function) | 2025-12-02 (What's New; corrected 2026-12-23, 2026-01-27 is only the documentation history date) | https://aws.amazon.com/about-aws/whats-new/2025/12/lambda-durable-multi-step-applications-ai-workflows/ | More important |
| EKS adds Kubernetes 1.35 | 2026-01-27 | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html | Less important |
| ACM public certificates last 198 days by default (was 395) | 2026-02-18 | https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/ | More important |
| X-Ray SDKs and daemon in maintenance mode: security fixes only. AWS recommends OpenTelemetry | 2026-02-25 | https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html | More important |
| App Runner, CloudTrail Lake, Audit Manager, IoT FleetWise, Glue Ray jobs and others listed as in maintenance. App Runner closed to new customers on 2026-04-30, CloudTrail Lake on 2026-05-31 | 2026-03-31 | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html and https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html | More important |
| AWS DevOps Agent generally available | 2026-03-31 | https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available/ | More important |
| Lambda response streaming through API Gateway | 2026-04-16 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | More important |
| Amazon Q Developer IDE plugins enter sunset; they end on 2027-04-30 and AWS points to Kiro | 2026-04-30 | https://docs.aws.amazon.com/general/latest/gr/sunset_services.html | Less important |
| Lambda Node.js 20 runtime deprecated | 2026-04-30 | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html | More important |
| EKS adds Kubernetes 1.36 | 2026-06-02 | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html | Less important |
| Lambda functions renamed "Event Functions" in the docs | 2026-06-23 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | More important |
| Amazon Linux 2 reached end of life. Lambda AL2 runtimes still get critical patches until their own deprecation dates | 2026-06-30 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html | More important |
| Kendra, Q Business, Cognito Sync, Simple AD, myApplications, SSM Application Manager and several SageMaker features listed as in maintenance | 2026-06-30 | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html | Less important |
| EKS cluster version rollback, within 7 days of an in-place upgrade | 2026-07-01 | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-eks-version-rollback/ | More important |
| Lambda MicroVMs, up to 8 hours per MicroVM | 2026-06-22 (What's New; corrected 2026-12-23, 2026-07-24 is a later documentation row) | https://aws.amazon.com/about-aws/whats-new/2026/06/aws-lambda-microvms/ | More important |
| Lambda provided.al2 runtime deprecated, and AL2023 versions of the Java 8, 11 and 17 runtimes added | 2026-07-31 | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html | Less important |
| ACM is retiring email validation, so certificates must move to DNS validation. The site gives 2027-03-31 for the last new email-validated certificates and 2027-09-30 for the last renewals; this pass could not read those dates on the AWS post (review of 2026-12-23: both are on AWS What's New of August 2026, https://aws.amazon.com/about-aws/whats-new/2026/08/AWS-Certificate-Manager-Email-DNS-Switch/ , as plans) | Announced in August 2026 | https://aws.amazon.com/blogs/security/aws-certificate-manager-will-discontinue-email-validation-to-prove-domain-validation-for-certificates/ | More important |
| Lambda SnapStart for container images | 2026-09-02 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | Less important |
| SNS messages up to 1 MiB, once the topic's MaximumMessageSize is raised | 2026-09-18 | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/ | More important |
| EventBridge relaunched custom event buses; older buses are now "Custom event bus - classic" | 2026-09-24 | https://aws.amazon.com/about-aws/whats-new/2026/09/eventbridge-relaunches-custom-event-buses/ | More important |
| DevOps Guru, Infrastructure Composer (ended 2026-12-07) and Managed Blockchain enter sunset | 2026-09-29 | https://docs.aws.amazon.com/general/latest/gr/sunset_services.html | Less important |
| S3 Tables: default table buckets per Region raised from 10 to 100 | 2026-09-30 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| EKS adds Kubernetes 1.37 | 2026-10-01 | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html | Less important |
| Lambda Web Functions for HTTP apps (64 concurrent requests per environment by default) | 2026-10-12 | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html | More important |
| Lambda Python 3.10 runtime deprecated | 2026-10-31 | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html | Less important |
| Lambda .NET 8 runtime deprecated | 2026-11-10 | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html | Less important |
| S3 SOAP API discontinued (announced 2025-05-05) | 2026-11-12 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| API Gateway JWT authorizers for REST APIs | 2026-11-17 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | More important |
| CloudFront Functions can make network calls with cf.fetch() | 2026-11-18 | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/ | More important |
| Lambda on-demand Event Functions can run for 30 minutes (was 15) | 2026-11-19 | https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ | More important |
| Route 53 health checks for private endpoints | 2026-11-19 | https://aws.amazon.com/about-aws/whats-new/2026/11/route-53-private-endpoint-health-checks/ | More important |
| CloudFormation stacks per account raised to 300,000 (was 2,000) | 2026-11-20 | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudformation-stacks-per-account-quota/ | Less important |
| Route 53 hosted zone tiers: the Advanced tier adds change history, Change Guardrails and public DNS fallback for private zones | 2026-11-20 | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/History.html | Less important |
| API Gateway API Portal: finds and documents the APIs behind REST APIs, ALBs and CloudFront | 2026-11-23 | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html | Less important |
| S3 Intelligent-Tiering can be a bucket's default storage class | 2026-11-29 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html | Less important |
| EBS Adaptive Volumes (gp3a, io2a) that bill for the storage used, and TRIM support | 2026-11-30 | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html | Less important |
| AWS Amplify reintroduced for web apps | 2026-11-30 | https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/ | More important |
| IAM agent and workload identity (preview) | 2026-12-01 | https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html | Less important |
| DevOps Agent renamed AWS Ops Agent, with code change risk analysis | 2026-12-02 | https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/ | More important |
| CodeBuild can run builds on Lambda MicroVMs | 2026-12-14 | https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/ | Less important |
| RDS: change the encryption key on restore, and restore encrypted snapshots across accounts more simply | 2026-12-16 | https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/ | More important |
| CloudFormation stack aliases | 2026-12-17 | https://aws.amazon.com/about-aws/whats-new/2026/12/cloudformation-stack-aliases/ | Less important |
| Aurora DSQL triggers and three-Region clusters | 2026-12-17 | https://docs.aws.amazon.com/aurora-dsql/latest/userguide/doc-history.html | Less important |
| VPC: optional MaxRules setting per security group, with a new quota of rules per network interface (300 by default, up to 1,000) | 2026-12-18 | https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html | Less important |
| Developer, Business and Enterprise On-Ramp support plans end | 2027-01-01 (upcoming) | https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html | More important |

Changes with no confirmed date:

- AWS Free Tier for new accounts: $100 in credits at sign-up and up to $100 more, a free plan with select services, and the free-plan account closes after 6 months or when the credits run out. The page gives no start date (believed to be 2025-07-15, not confirmed); AWS announced it on 2025-07-16 ([What's New](https://aws.amazon.com/about-aws/whats-new/2025/07/aws-free-tier-credits-month-free-plan/), checked 2026-12-23). [Source](https://aws.amazon.com/free/). More important for billing cases.
- Root user MFA is required for all account types (standalone, management and member). MFA must be registered within 14 days of the first console sign-in attempt. Passkeys and security keys are recommended. The page gives no dates. [Source](https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html). More important.
- `aws login` (AWS CLI 2.32.0 or later) turns console sign-in credentials into temporary CLI credentials, refreshed every 15 minutes, for a session of up to 12 hours. For IAM Identity Center users, `aws sso login` still applies. The page gives no launch date; a later check on 2026-12-23 found it in the AWS CLI changelog under 2.32.0, a version released on 2025-11-19 ([changelog](https://github.com/aws/aws-cli/blob/v2/CHANGELOG.rst)). An IAM user or role needs the `SignInLocalDevelopmentAccess` managed policy. [Source](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html). More important.

### Lambda runtimes (December 2026)

From the runtimes page ([Source](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html)) and the deprecation table ([Source](https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html)):

- Newest supported: nodejs26.x, python3.15, java25, dotnet10, ruby4.0 and provided.al2023. The documentation history shows Node.js 26 and Python 3.15 first as previews on 2026-08-14 ([Source](https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html)). More important.
- Still supported, with deprecation dates: nodejs24.x (2028-04-30), nodejs22.x (2027-05-30), python3.13 and python3.14 (2029-06-30), python3.12 (2028-10-31), python3.11 on AL2 (2027-06-30), java21 and the AL2023 versions of java17, java11 and java8 (2029-06-30), the AL2 versions java17, java11 and java8.al2 (2027-06-30), dotnet10 (2028-11-14), ruby3.4 (2028-03-31), ruby3.3 (2027-03-31). Less important.
- Deprecated in 2025 and 2026: nodejs18.x (2025-09-01), python3.9 (2025-12-15), ruby3.2 (2026-03-31), nodejs20.x (2026-04-30), provided.al2 (2026-07-31), python3.10 (2026-10-31), dotnet8 and the container-only dotnet9 (2026-11-10). For most of them the page blocks new functions on 2027-07-29 and updates on 2027-08-31. More important.
- The policy: at least 180 days' notice; after deprecation there are no security patches or support, and creating or updating such functions is blocked later (create at least 30 days after, update at least 60 days after). More important.
- Planned next: Ruby 4.1 (March 2027), Java 29 (October 2027), Node.js 27 and Python 3.16 (November 2027), .NET 12 (December 2027). Less important.

### Services closed to new customers or ending

- In maintenance (existing customers only), with the date the AWS page lists: Cloud9 (2024-07-25), CloudSearch (2024-07-25), S3 Select and S3 Glacier Select (2024-07-25), CodeGuru Reviewer, Fraud Detector, S3 Glacier vaults and Cloud Directory (2025-10-07), CodeCatalyst, S3 Object Lambda, SSM Incident Manager, SSM Change Manager and Migration Hub (2025-11-07), App Runner, CloudTrail Lake, Audit Manager and IoT FleetWise (2026-03-31), Kendra, Q Business, Cognito Sync, Simple AD and SSM Application Manager (2026-06-30), WorkSpaces Secure Browser and Chime SDK SIP media applications (2026-09-29). [Source](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html). For some services this date is the announcement, and the closure came later: App Runner closed on 2026-04-30 and CloudTrail Lake on 2026-05-31 ([Source](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html)). More important for CodeCatalyst, App Runner and CloudTrail Lake.
- In sunset (an end date is set): Infrastructure Composer (ended 2026-12-07), Amazon Q Developer IDE plugins (2027-04-30), WorkMail (2027-03-31), RDS Custom for Oracle (2027-03-31), DevOps Guru (2027-09-29), Managed Blockchain (2027-09-29), Firehose to Snowflake (2027-12-15), Data Exchange (2028-02-28). [Source](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html). Less important.
- Open again: CodeCommit, since 2025-11-25 ([Source](https://docs.aws.amazon.com/codecommit/latest/userguide/history.html)). More important.

## Site fixes needed

| File | Line and item id | Old text | New text | Source URL | Date of change |
|---|---|---|---|---|---|
| site/data/guide/support-deploy.js | 90, sup-dep-incident | "AWS Ops Agent (called DevOps Agent until December 2026) can investigate across metrics, logs and the history of API changes, and keep a timeline." | "AWS Ops Agent (called DevOps Agent until December 2026) can investigate an incident by correlating telemetry, code and deployment data." Also link the March 2026 launch post instead of the December 2026 post, which is about reviewing code changes, not investigations. Neither page mentions API change history or a timeline. | https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available/ | 2026-03-31 (launch), 2026-12-02 (new name) |
| site/data/t/aws-core.js | 1923, cloudtrail (field "more") | "Data events, such as S3 object reads, and longer retention need a trail or an event data store." | "Data events, such as S3 object reads, and longer retention need a trail. An event data store in CloudTrail Lake also works for existing users, but Lake takes no new customers since May 31, 2026, and AWS points new users to CloudWatch." | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html | 2026-05-31 |
| site/data/t/serverless.js | 176, traffic-shifting (field "short") | "Moving traffic to a new Lambda or ECS version in steps under CodeDeploy, with automatic rollback on alarms." | "Moving traffic to a new Lambda or ECS version in steps, with automatic rollback on alarms. Lambda does this through CodeDeploy. Since October 2025, ECS can also do it by itself, without CodeDeploy." | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/ | 2025-10-30 |
| site/data/t/deploy.js | 117, canary-deployment (field "more") | "CodeDeploy offers canary settings for Lambda and ECS, such as 10 percent for 5 minutes, then the rest." | "CodeDeploy offers canary settings for Lambda and ECS, such as 10 percent for 5 minutes, then the rest. Since October 2025, ECS also has canary and linear deployments built in, with no CodeDeploy needed." | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/ | 2025-10-30 |

The last two are not wrong about CodeDeploy, but they suggest that ECS needs CodeDeploy to shift traffic in steps, which stopped being true in 2025. The site's own ECS guide (site/data/guide/support-deploy.js line 250, sup-dep-ecs) already says this correctly.

Optional additions, not errors:

- site/data/q/aws-core.js line 686, core-31 (a 2-hour transcode moved to ECS or Batch): still a sound answer. Could add that Lambda MicroVMs, launched 2026-06-22 (not 2026-07-24, corrected 2026-12-23), run for up to 8 hours ([Source](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)).
- site/data/guide/support-deploy.js line 285, sup-dep-lambda: "SnapStart (Java 11 and later, Python 3.12 and later, .NET 8 and later)" matches the SnapStart page. Could add that it works for zip and container images, and that the managed .NET 8 runtime was deprecated on 2026-11-10, so new .NET functions use .NET 10 ([Source](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)).
- site/data/guide/support.js line 215, sup-netdeep: "a security group has 60 inbound and 60 outbound rules by default, and a network interface takes 5 security groups by default, 16 at most" is still the default. Since 2026-12-18 a security group can carry its own MaxRules value; then the sum across a network interface must stay within a new quota of 300 rules (up to 1,000) ([Source](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html)).
- site/data/media.js line 426 describes the CloudTrail guide as covering "CloudTrail Lake" without the new-customer limit. Low priority.

## Add an as-of date

These claims are correct today but are the kind that change. Add "as of December 2026" or similar.

- site/data/guide/support-deploy.js line 285, sup-dep-lambda: Lambda limits (30 minute timeout since November 2026, memory 128 to 10,240 MB, /tmp 512 to 10,240 MB, 50 MB zip, 250 MB unzipped, 10 GB image), SnapStart runtimes, X-Ray SDK status, API Gateway 29 and 30 second timeouts.
- site/data/guide/support-deploy.js line 144, sup-dep-compare: the service status table (App Runner, Proton, CodeCatalyst, Cloud9, CodeCommit, Beanstalk), the "New in 2026" table and the CloudFormation quota of 300,000 stacks.
- site/data/guide/support-deploy.js line 232, sup-dep-beanstalk: platform retirement dates (2026-08-06, 2026-10-08, 2027-03-31, 2027-07-31).
- site/data/guide/support-deploy.js line 268, sup-dep-eks: 14 months of standard plus 12 months of extended support is current. Versions today: 1.35 to 1.37 in standard support, 1.32 to 1.34 in extended support; 1.34 left standard support on 2026-12-02 ([Source](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html)).
- site/data/guide/support-deploy.js lines 55 and 302, sup-dep-core and sup-dep-iam: CloudTrail Lake takes no new customers since May 31, 2026 (correct).
- site/data/guide/support.js line 74, sup-sup: support plan names, response times, prices ($29, $5,000, $50,000) and the end of the old plans on 2027-01-01, which is 9 days away. After that date, the sentence about Developer and Business Support should move to the past tense.
- site/data/guide/support.js line 109, sup-an: Kinesis shard limits (1 MB or 1,000 records per second in, 2 MB per second out).
- site/data/guide/support.js line 215, sup-netdeep: security group and network ACL rule limits.
- site/data/t/aws-core.js line 1713, lambda: 1,800 second timeout and 1,000 concurrent executions.
- site/data/t/aws-core.js line 1744, lambda-managed-instances: 5,400 second limit for async and event source mapping calls, except Amazon MQ and DocumentDB.
- site/data/t/aws-core.js line 1178, gp3: 3,000 IOPS and 125 MiB/s baseline, up to 80,000 IOPS and 2,000 MiB/s.
- site/data/t/aws-core.js line 1384, elastic-ip, and line 2410, service-quota: 5 Elastic IP addresses per Region and 1,000 Lambda concurrency.
- site/data/t/databases.js line 1870, ddb-item: 400 KB item size.
- site/data/q/webaws.js line 518, webaws-16 (API Gateway 10 MB, Lambda 6 MB), and line 1441, webaws-43 (SNS 1 MiB).
- site/data/interview/web-topics-2.js line 5, api-compare (REST header total 20,480 bytes), line 113, apigw-types, line 177, apigw-timeout (REST streaming up to 15 minutes), and line 624, lam-web (Web Function defaults of 64 concurrent requests, range 1 to 128, and a 30 second request timeout, range 3 to 900).
- site/data/interview/web-topics-3.js line 567, news ("What changed lately"): already dated by month; add the year to each month.
- site/data/interview/web-topics-4.js line 240, sfn: 1 year for Standard, 5 minutes for Express, 25,000 history events, 256 KiB payload, 14 days for redrive.
- research/19-deployment-interview-guide-2026-12-22.md lines 219 to 231 and 256: the service status list and the recheck date.

## What changed in 2025 and 2026, by subject

### Lambda

- More important: on-demand functions can run for 30 minutes since 2026-11-19, for synchronous, asynchronous and event source mapping calls. Managed Instances keep 30 minutes for synchronous calls and 90 minutes for the rest ([Source](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/)).
- More important: new kinds of compute. Managed Instances (2025-11-30) run functions on EC2 capacity that Lambda manages, durable functions (2025-12-02) run long multi-step work with checkpoints, MicroVMs (2026-06-22) run up to 8 hours (both dates from What's New, corrected 2026-12-23), and Web Functions (2026-10-12) serve HTTP apps with up to 64 requests at once per environment by default ([Source](https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html), [Source](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)).
- More important: the console and docs call ordinary functions "Event Functions" since 2026-06-23 ([Source](https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html)).
- More important: Amazon Linux 2 ended on 2026-06-30, and Node.js 20, Python 3.10 and .NET 8 were deprecated in 2026. Newest runtimes are Node.js 26, Python 3.15, Java 25, .NET 10 and Ruby 4.0 ([Source](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html)).
- More important (corrected 2026-12-23, these two changed): the asynchronous payload rose from 256 KB to 1 MB on 2025-10-24 ([What's New](https://aws.amazon.com/about-aws/whats-new/2025/10/aws-lambda-payload-size-256-kb-1-mb-invocations/)), and a streamed response from 20 MB to 200 MB on 2025-07-31 ([What's New](https://aws.amazon.com/about-aws/whats-new/2025/07/aws-lambda-response-streaming-200-mb-payloads/)).
- Less important: unchanged numbers worth knowing: 6 MB synchronous payload, 1,000 concurrency by default, 50 MB zip, 250 MB unzipped, 10 GB image ([Source](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)).
- Less important: SnapStart works with Java 11 and later, Python 3.12 and later and .NET 8 and later, for zip files and, since 2026-09-02, container images ([Source](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)).

### API Gateway

- More important: REST APIs can stream a response for up to 15 minutes since 2025-11-19, which gets past the 10 MB and 29 second limits. Streaming needs an HTTP_PROXY or AWS_PROXY integration, has an idle timeout of 5 minutes (30 seconds for edge-optimized APIs), and can't be combined with endpoint caching, content encoding or VTL response mapping. After the first 10 MB, a stream is limited to 2 MB per second ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html)).
- More important: REST APIs got JWT authorizers on 2026-11-17, which used to be an HTTP API feature ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html)).
- More important: REST APIs can reach an Application Load Balancer through a private integration since 2025-11-21 ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html)).
- Less important: routing rules (2025-06-03), dual-stack endpoints (2025-03-28), developer portals (2025-11-19) and API Portal (2026-11-23) ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html)).
- Less important: unchanged limits: integration timeout 50 ms to 29 seconds (raise possible for Regional and private APIs), 10 MB payload, 20,480 bytes of headers (8,000 for private APIs) ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)).

### S3

- More important: objects can be up to 50 TB since 2025-12-02, up from 5 TB. Uploads must be multipart, and downloads of very large objects use several GET requests, because one GET is still limited to 5 TB ([Source](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html)). Part sizes are still 5 MiB to 5 GiB, with up to 10,000 parts ([Source](https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html)).
- More important: 403 messages explain more. They name the policy type and reason for same-account requests since 2024-08-21 and for same-organization requests since 2025-06-16, and since 2026-08-13 they also give the policy's ARN for an explicit deny by an SCP, RCP, identity-based policy, session policy or permissions boundary ([Source](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html), [Source](https://aws.amazon.com/about-aws/whats-new/2026/08/s3-additional-policy-details-access-denied-error-messages/)).
- Less important: S3 Object Lambda closed to new customers on 2025-11-07, and S3 Select and Glacier Select were already closed in 2024 ([Source](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)).
- Less important: new storage types and options: S3 Vectors (preview 2025-07-15), S3 Tables replication and Intelligent-Tiering (2025-12-02), Intelligent-Tiering as a bucket default (2026-11-29), conditional deletes (2025-09-16), SOAP API gone (2026-11-12) ([Source](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html)).

### EBS and EC2 storage

- More important: gp3 reaches 64 TiB, 80,000 IOPS and 2,000 MiB/s since 2025-09-26; gp2 still tops out at 16 TiB and 16,000 IOPS ([Source](https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html), [Source](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)).
- More important: since 2026-01-15 a volume can be changed again as soon as the last change completes, up to four times in 24 hours ([Source](https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html)). The older rule, a wait of 6 hours between changes, comes from earlier EBS docs; on 2026-12-23 the EBS requirements page no longer had it, and the monitoring page says a volume can be changed again once its change reads completed.
- Less important: Multi-AZ volumes (gp3 and io2) keep a synchronous copy in a second Availability Zone, and Adaptive Volumes (gp3a and io2a, 2026-11-30) bill only for the storage used ([Source](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)).
- Less important: Recycle Bin for volumes (2025-11-20) and instant volume copies (2025-10-14) ([Source](https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html)).

### ECS and EKS

- More important: ECS does blue/green (2025-07-15) and linear and canary (2025-10-28) by itself, without CodeDeploy. They need a load balancer or Service Connect ([Source](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/document_history.html)).
- More important: ECS changed its default log driver mode from blocking to non-blocking on 2025-06-25. A slow log destination no longer stalls the app, but logs can be dropped when the buffer fills ([Source](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/document_history.html)).
- More important: EKS can roll a cluster back one minor version within 7 days of an in-place upgrade since 2026-07-01. An automatic upgrade at the end of extended support cannot be rolled back ([Source](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html)).
- Less important: EKS versions today are 1.35 to 1.37 in standard support and 1.32 to 1.34 in extended support; each version gets 14 plus 12 months ([Source](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html)).
- Less important: EKS Pod Identity still works only on Linux EC2 nodes, not on Fargate or Windows nodes ([Source](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html)).

### Deployment tools

- More important: CodeCommit takes new customers again since 2025-11-25 ([Source](https://docs.aws.amazon.com/codecommit/latest/userguide/history.html)).
- More important: CodeCatalyst (2025-11-07) and App Runner (closed 2026-04-30) take no new customers ([Source](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)).
- More important: Amplify was reintroduced for web apps on 2026-11-30 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/)).
- Less important: CloudFormation stack refactoring (2025-02-06), 300,000 stacks per account (2026-11-20) and stack aliases (2026-12-17) ([Source](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/ReleaseHistory.html), [Source](https://aws.amazon.com/about-aws/whats-new/2026/11/cloudformation-stacks-per-account-quota/), [Source](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudformation-stack-aliases/)).
- Less important: CodeBuild can build on Lambda MicroVMs since 2026-12-14 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/)).

### CloudFront

- More important: flat-rate pricing plans since 2025-11-18 ([Source](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html)).
- More important: CloudFront Functions can call other services with cf.fetch() since 2026-11-18 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/)).
- Less important: mutual TLS for viewers (2025-11-24), TLS 1.3-only and 2025 security policies (2025-08-07 and 2025-10-10), and HTTP/2 to origins (2026-11-19) ([Source](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html)).
- Less important: a response completion timeout for all origins (2025-07-30) and IPv6 to custom origins (2025-09-03) ([Source](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html)).

### VPC and Route 53

- More important: regional NAT gateways (2025-11-19) need no public subnet and spread across Availability Zones ([Source](https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html)).
- Less important: security groups can carry their own rule limit (MaxRules) since 2026-12-18; the defaults of 60 rules and 5 groups per interface still apply otherwise ([Source](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html)).
- More important: Route 53 health checks can test private endpoints since 2026-11-19 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/11/route-53-private-endpoint-health-checks/)).
- Less important: Route 53 hosted zone tiers with change history and guardrails, and AZ-affinity routing (2026-11-20) ([Source](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/History.html)).

### IAM, sign-in and certificates

- More important: every account's root user must have MFA, registered within 14 days of the first sign-in attempt ([Source](https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html)).
- More important: `aws login` gives the CLI temporary credentials from a console sign-in, for up to 12 hours ([Source](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)).
- More important: trust policies for GitHub Actions and other shared OIDC providers must check token claims (2025-06-06), and since 2026-05-12 `job_workflow_ref` is accepted in place of `sub` ([Source](https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html)).
- More important: ACM public certificates last 198 days by default since 2026-02-18, and email validation is being retired ([Source](https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/), [Source](https://aws.amazon.com/blogs/security/aws-certificate-manager-will-discontinue-email-validation-to-prove-domain-validation-for-certificates/)).
- Less important: agent and workload identity in preview since 2026-12-01 ([Source](https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html)).

### Messaging and events

- More important: SQS messages up to 1 MiB since 2025-08-04, and SNS since 2026-09-18 after raising the topic's limit ([Source](https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/), [Source](https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/)).
- More important: EventBridge's new custom event buses (2026-09-24) keep events for 1 to 365 days and have different quotas from the older "classic" buses ([Source](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-quota.html)).
- Less important: Step Functions limits did not change: 256 KiB payload, 25,000 history events, 1 year for Standard runs, 5 minutes for Express ([Source](https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html)).

### Monitoring and incidents

- More important: X-Ray SDKs get only security fixes since 2026-02-25; use OpenTelemetry for new work ([Source](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html)).
- More important: CloudTrail Lake takes no new customers since 2026-05-31; trails, Insights and event history are unaffected, and AWS points to CloudWatch ([Source](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html)).
- More important: AWS DevOps Agent, generally available since 2026-03-31, is called AWS Ops Agent since 2026-12-02 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available/), [Source](https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/)).
- Less important: DevOps Guru ends on 2027-09-29 ([Source](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html)).

### Databases

- More important: RDS can change the encryption key when restoring and restore encrypted snapshots across accounts more simply, since 2026-12-16 ([Source](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/)).
- Less important: Aurora storage reaches 256 TiB on recent engine versions (Aurora PostgreSQL 17.5, 16.9 and 15.13 or later, Aurora MySQL 3.10 or later), and 15 Aurora Replicas is unchanged ([Source](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html)).
- Less important: Aurora DSQL became generally available on 2025-05-27 and has since added foreign keys, sequences, triggers and point-in-time recovery ([Source](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/doc-history.html)).
- Less important: DynamoDB added multi-Region strong consistency (2025-06-30) and allows four capacity mode switches in 24 hours (2025-08-12); the 400 KB item limit is unchanged ([Source](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DocumentHistory.html)).
- Less important: Kinesis records can be up to 10 MiB; shard limits are unchanged ([Source](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)).

### Support plans and billing

- More important: the plans are Basic, Business Support+, Enterprise Support and Unified Operations. Developer, Business and Enterprise On-Ramp end on 2027-01-01 (they stay in GovCloud), and On-Ramp customers are moved to Enterprise Support during 2026 ([Source](https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html)).
- More important: first response targets: under 24 hours for general guidance, 12 hours for system impaired, 4 hours for production impaired, 1 hour for production down, and for a business-critical system down 30 minutes (Business Support+), 15 minutes (Enterprise) or 5 minutes (Unified Operations) ([Source](https://aws.amazon.com/premiumsupport/plans/)).
- Less important: minimum prices are $29, $5,000 and $50,000 a month ([Source](https://aws.amazon.com/premiumsupport/pricing/)).
- More important: new accounts get $100 in credits plus up to $100 more, and a free-plan account closes after 6 months or when the credits run out, unless it moves to a paid plan ([Source](https://aws.amazon.com/free/)).

## Counts

- Claims checked: about 113. That is 37 claims behind the AWS What's New links the site cites (all 37 match their posts), plus about 76 numbers and dates checked against AWS documentation: Lambda (20), API Gateway (6), Step Functions (5), storage (8), databases and Kinesis (7), networking (8), service status (11), EKS (3), support plans (7) and CloudTrail (1).
- Fixes needed: 4. Two are wrong or unsupported (sup-dep-incident, cloudtrail term), and two are out of date in a way that misleads (traffic-shifting and canary-deployment terms).
- Optional additions: 4.
- Claims that should get an as-of date: 24 items, in the 18 bullets of "Add an as-of date".

### Gaps and unconfirmed items

- Web search ran out during this pass, so the work relied on AWS documentation history pages and the AWS pages the site already cites. Neither AWS's own recap of re:Invent 2025 nor of re:Invent 2026 could be read (one page returned only navigation, the other was not found).
- re:Invent 2026 (said to be November 30 to December 4, 2026, in Las Vegas) launches known only from a secondary source, an AWS Builder Center community post of 2026-12-09: AWS Context generally available, an Amazon open-weight model called Ergo, AWS Greenlight (preview), Bedrock Gateway (preview), EC2 P7 instances, Aurora PostgreSQL database branching (preview), Athena powered by DuckDB, and IAM for agents (preview). Only the last matches an AWS page (IAM agent and workload identity, 2026-12-01). Treat the rest as unconfirmed.
- Not confirmed on an AWS page: the Free Tier start date (believed 2025-07-15), the launch date of `aws login` (a later check found it in the AWS CLI changelog: version 2.32.0, 2025-11-19), the dates of the root MFA rule, the S3 Vectors general availability date, the ECS Express Mode launch date (the ECS documentation history has no entry for it), the Proton shutdown on 2026-10-07 (seen only in a search snippet; a later check the same day found it on AWS's full shutdown list, https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html, and on https://aws.amazon.com/proton/), the Lambda INIT billing change on 2025-08-01 (site's date; a later check on 2026-12-23 found it on the AWS Compute Blog post of 2025-04-29, https://aws.amazon.com/blogs/compute/aws-lambda-standardizes-billing-for-init-phase/), the end of Amazon Chime on 2026-02-20 (site's date; confirmed 2026-12-23 on the full shutdown list above), the support lineup change on 2025-12-02 (site's date; confirmed 2026-12-23 by the AWS News Blog and the Support FAQs), the ACM email validation end dates (site: 2027-03-31 for new certificates, 2027-09-30 for renewals; the AWS post would not load past its menus) and the Beanstalk platform retirement dates in sup-dep-beanstalk.
- site/data/interview/network-scenarios.js line 279, nsc-15, says "After September 30, 2027, ACM will not renew these at all". The AWS migration page does not give the date, so the exact wording ("after" or "from") was not checked. Review of 2026-12-23: AWS What's New says it will "stop renewing email-validated certificates on September 30 2027", so nsc-15 now says "From September 30, 2027, ACM plans to stop renewing these".
- The AWS maintenance page mixes announcement dates and closure dates. Before quoting a closure date for any one service, open that service's own availability page.
- The CloudFormation release history covered only part of the page (the first 100,000 characters). Express mode and its rollback default, stack aliases and the stacks quota rest on What's New posts, not on that page.
