# Depth checklist from AWS exam guides and AWS docs: Deployment and Web and Mobile Development (AWS Support Engineer II)

Researched 2026-12-23. All exam guide text was read on docs.aws.amazon.com; all failure cases were read on the service's own AWS docs page, AWS re:Post Knowledge Center, or developer.hashicorp.com.

How to use this checklist. Each row is one skill or failure case. "Depth" is how far the AWS source itself goes:
- **Name**: the source only names it (a heading, a "for example" mention).
- **Explain**: the source says how it works or how to set it up (exam verbs such as describe, configure, implement, use).
- **Diagnose**: the source gives a symptom or error text plus a cause and a fix (exam verbs such as troubleshoot, identify and remediate, analyze failed, debug).

To score a study site: **Covered** if the site reaches the depth in the row, **Shallow** if it names the item but stops short of that depth, **Missing** if absent.

## Key question 1: AWS Certified CloudOps Engineer Associate (SOA-C03), formerly SysOps Administrator Associate

### Takeaway
SOA-C03 replaced SOA-C02 on September 30, 2025, under the new name CloudOps Engineer Associate; its guide is now at version 1.2 (October 29, 2026). Deployment, Provisioning, and Automation rose from 18% to 22%, and the guide explicitly asks candidates to "identify and remediate deployment issues" (subnet sizing, CloudFormation errors, permissions) and to use Terraform and Git.

### Cited Findings
- Exam facts: intended for CloudOps engineers; "validates a candidate's ability to deploy, manage, and operate workloads on AWS". 50 scored and 15 unscored questions, pass mark 720 on a 100 to 1,000 scale, compensatory scoring. Target candidate: 1 year of experience with deployment, management, troubleshooting, networking, and security on AWS plus 1 year in an operations role. General knowledge expected includes containerization and orchestration basics, CI/CD and Git, one scripting language. Out of scope: design CI/CD pipelines, develop software, design distributed architectures, design hybrid and multi-VPC networking. Source: [SOA-C03 exam guide](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html)
- Domains and weights: 1 Monitoring, Logging, Analysis, Remediation, and Performance Optimization 22%; 2 Reliability and Business Continuity 22%; 3 Deployment, Provisioning, and Automation 22%; 4 Security and Compliance 16%; 5 Networking and Content Delivery 18%. Source: [SOA-C03 exam guide](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html)
- Change dates: SOA-C02 "in use until September 29, 2025", SOA-C03 "in use beginning September 30, 2025". SOA-C02 weights were 20/16/18/16/18 plus Domain 6 Cost and Performance Optimization 12%, which moved into Task 1.3. Added: CloudWatch agent for EC2, ECS and EKS (Task 1.1); CloudFormation and CDK stacks (Task 3.1); CloudWatch network monitoring (Task 5.3). Removed: S3 static website hosting (Task 5.2). VPNs moved from Task 4.2 to 5.1. Source: [Comparison of SOA-C02 and SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-comparison.html)
- Guide versions: 1.0 September 30, 2025; 1.1 June 1, 2026; 1.2 October 29, 2026. Version 1.1 changes include adding Kiro and AWS DevOps Agent as examples in Skill 1.2.1, EventBridge and AWS DevOps Agent in Skill 3.2.2, Amazon S3 Files in Skill 1.3.4, and DR patterns (backup and restore, pilot light, warm standby, active/active) in Skill 2.3.4. Services added to the in-scope list: Amazon Bedrock, AWS DevOps Agent, AWS Health Dashboard, Kiro, AWS Security Agent. Source: [SOA-C03 revisions](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-revisions.html)

#### Checklist: SOA-C03 Domain 3, Deployment, Provisioning, and Automation (22%)
Source for every row: [SOA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain3.html)

| Skill (guide wording, shortened) | Depth |
| --- | --- |
| 3.1.1 Create and manage AMIs and container images (EC2 Image Builder) | Explain |
| 3.1.2 Create and manage AWS resources with CloudFormation and the AWS CDK | Explain |
| 3.1.3 Identify and remediate deployment issues (subnet sizing issues, CloudFormation errors, permissions issues) | Diagnose |
| 3.1.4 Provision and share resources across Regions and accounts (AWS RAM, CloudFormation StackSets) | Explain |
| 3.1.5 Implement deployment strategies and services | Explain |
| 3.1.6 Use and manage third-party tools to automate resource deployment (Terraform, Git) | Explain |
| 3.2.1 Automate operational processes (Systems Manager) | Explain |
| 3.2.2 Event-driven automation (Lambda, S3 Event Notifications, EventBridge, AWS DevOps Agent) | Explain |

#### Checklist: SOA-C03 items in other domains that a Deployment or Web and Mobile engineer meets

| Skill (guide wording, shortened) | Depth | Source |
| --- | --- | --- |
| 1.1.2 Configure and manage the CloudWatch agent for EC2, ECS clusters or EKS clusters | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) |
| 1.1.3 Configure, identify, and troubleshoot CloudWatch alarms (composite alarms, invokable actions) | Diagnose | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) |
| 1.2.2 Use EventBridge to route, enrich, and deliver events, and troubleshoot event bus rules | Diagnose | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) |
| 1.2.3 Create or run Systems Manager Automation runbooks | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) |
| 1.3.5 RDS metrics, Performance Insights, RDS Proxy | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain1.html) |
| 2.1.1 to 2.1.3 Scaling in compute, caching (CloudFront, ElastiCache), scaling RDS and DynamoDB | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain2.html) |
| 2.2.1 Configure and troubleshoot ELB and Route 53 health checks | Diagnose | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain2.html) |
| 2.3.2 Restore databases (point-in-time restore) to meet RTO, RPO and cost | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain2.html) |
| 5.1.1 Configure a VPC (subnets, route tables, NACLs, security groups, NAT gateways, internet and egress-only gateways) | Explain | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.1.2 Private connectivity (VPC endpoints, PrivateLink, VPC peering) | Explain | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.2.2 Route 53 routing policies, configurations, query logging | Explain | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.3.1 Troubleshoot VPC configurations (subnets, route tables, NACLs, security groups, transit gateways, NAT gateways) | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.3.2 Collect and interpret VPC flow logs, ELB access logs, WAF logs, CloudFront logs, container logs | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.3.3 Identify and remediate CloudFront caching issues | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |
| 5.3.4 Troubleshoot hybrid and private connectivity issues | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-domain5.html) |

### Inferences
- The SysOps to CloudOps change is a rename plus a new exam code (SOA-C02 to SOA-C03), not a new certification family: the URL path is still `sysops-administrator-associate-03`.
- For a Deployment support engineer, Skill 3.1.3 is the anchor item: it is the only Domain 3 skill at Diagnose depth, and its three examples (subnet sizing, CloudFormation errors, permissions) match the most frequent CloudFormation and EKS failure cases in Key question 4.
- The guide now names AI operations tools (Kiro, AWS DevOps Agent) as examples. A study site that ignores them is not wrong, but should at least Name them.

### Gaps
- Exam length (130 minutes) and total questions (65) appeared only in a search snippet of the AWS certification page; I did not open that page.
- Domain 4 (Security and Compliance) task list was not read; it is outside this brief.
- The in-scope services list page for SOA-C03 was not read in full.

## Key question 2: AWS Certified DevOps Engineer Professional (DOP-C02)

### Takeaway
DOP-C02 is still the current code; I found no AWS announcement of a DOP-C03. Its deployment depth is set by Task 1.4 ("troubleshooting deployment issues", "configuring deployment agents") and Task 5.3 ("analyzing failed deployments" in CodePipeline, CodeBuild, CodeDeploy, CloudFormation and CloudWatch synthetic monitoring).

### Cited Findings
- 65 scored and 10 unscored questions; pass mark 750. Target candidate: 2 or more years provisioning, operating, and managing AWS environments. Out of scope: advanced networking, deep-level security recommendations, designing and tuning databases, developing full-stack application code. Domains: 1 SDLC Automation 22%; 2 Configuration Management and IaC 17%; 3 Resilient Cloud Solutions 15%; 4 Monitoring and Logging 15%; 5 Incident and Event Response 14%; 6 Security and Compliance 17%. Source: [DOP-C02 exam guide](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html)
- The live AWS guide on 2026-12-23 is still titled DOP-C02 and shows no update notice of the kind the DVA-C03 guide carries; a web search found no AWS announcement of a DOP-C03 (only a 2023 third-party prediction). Source: [DOP-C02 exam guide](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html)

#### Checklist: DOP-C02 items for Deployment support

| Task and skill (guide wording, shortened) | Depth | Source |
| --- | --- | --- |
| 1.1 Pipeline deployment patterns for single- and multi-account environments (knowledge) | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.1 Set up build processes (CodeBuild); manage build and deployment secrets (Secrets Manager, Parameter Store) | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.2 Run builds or tests on pull requests or merges; measure application health from exit codes | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.3 Artifact repositories (CodeArtifact, S3, ECR); EC2 and container image builds (Image Builder) | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.4 Mutable versus immutable deployment patterns; deployment methods for EC2, ECS, EKS, Lambda | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.4 Configure deployment agents (CodeDeploy agent); permissions to artifact repositories | Explain | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 1.4 Troubleshooting deployment issues; blue/green and canary | Diagnose | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain1.html) |
| 2.1 Compose and deploy IaC (SAM, CloudFormation, CDK); StackSets across accounts and Regions; CloudFormation modules, Service Catalog | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html) |
| 2.1 Change management processes for IaC-based platforms (knowledge) | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html) |
| 2.2 Multi-account IAM (SCPs, assuming roles); Organizations, Control Tower | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html) |
| 2.3 Patch and configuration automation (Systems Manager, State Manager, AWS Config) | Explain | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain2.html) |
| 3.2 Identify and remediate scaling issues; deploy container apps (ECS, EKS); configure serverless (API Gateway, Lambda, Fargate) | Diagnose (scaling), Explain (rest) | [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html) |
| 3.3 Configure a load balancer to recover from backend failure; test Multi-AZ and multi-Region failover | Explain | [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain3.html) |
| 4.1 Metric filters, metric streams, CloudWatch agent custom metrics, log subscriptions, Logs Insights, log retention, KMS encryption of logs | Explain | [Domain 4](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html) |
| 4.2 Common metrics (EC2 CPU, ALB 5xx); X-Ray for containers, API Gateway, Lambda; anomaly detection alarms | Explain | [Domain 4](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html) |
| 4.3 Auto scaling for DynamoDB, EC2 ASGs, RDS storage, ECS capacity provider, EKS autoscalers; health checks (Route 53, ALB); SSM Agent and CloudWatch agent install | Explain | [Domain 4](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain4.html) |
| 5.1 Event processing workflows (SQS, Kinesis, SNS, Lambda, Step Functions); AWS Health, EventBridge, CloudTrail as event sources | Explain | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html) |
| 5.2 Remediate a non-desired system state | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html) |
| 5.3 Analyze failed deployments (CodePipeline, CodeBuild, CodeDeploy, CloudFormation, CloudWatch synthetic monitoring) | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html) |
| 5.3 Analyze incidents about failed processes (auto scaling, ECS, EKS); root cause analysis; Systems Manager OpsCenter | Diagnose | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02-domain5.html) |

### Inferences
- DOP-C02 is the deepest of the three guides for deployment tooling. A Deployment support study site that cannot walk through a failed CodePipeline run, a failed CodeBuild build, a failed CodeDeploy lifecycle hook and a failed CloudFormation stack is Shallow on Task 5.3.
- DOP-C02 still lists AWS OpsWorks as an example in Tasks 2.1 and 2.3. Whether OpsWorks is still offered was not checked here (see Gaps); if it has been retired, a study site can treat those mentions as Name depth only.

### Gaps
- No version number or publication date is shown on the DOP-C02 HTML guide; a search summary mentioned a "Version 1.4" PDF but I did not open it.
- Domain 6 (Security and Compliance) was not read.
- Exam duration (180 minutes) appeared only in a search snippet.
- The current status of AWS OpsWorks (still offered or retired) was not checked against a primary source in this session.

## Key question 3: AWS Certified Developer Associate (DVA-C02, now DVA-C03)

### Takeaway
DVA-C03 is the live exam: it has been in use since December 1, 2026; DVA-C02's last day was November 30, 2026. DVA-C03 renames Domain 3 to "Testing and Deployment", raises Troubleshooting and Optimization from 18% to 22%, adds container deployment (ECR, ECS task definitions, EKS manifests) and AI tool skills, and keeps Lambda, API Gateway and DynamoDB at the center.

### Cited Findings
- DVA-C02 domains: Development with AWS Services 32%, Security 26%, Deployment 24%, Troubleshooting and Optimization 18%; 50 scored and 15 unscored questions; pass mark 720. Out of scope: design architectures, design and create CI/CD pipelines, administer IAM users and groups, administer servers, design VPC networking. Source: [DVA-C02 exam guide](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html)
- DVA-C02 guide version 2.1 is dated December 12, 2024. It merged knowledge and skills lists, and added skills such as 1.1.12 EventBridge event-driven patterns, 1.1.13 retry logic and circuit breakers, 4.1.7 debug service integration issues, 4.2.8 health checks and readiness probes. Removed from in-scope: AWS Copilot, Amazon CodeGuru; added: Amazon Q Developer. Source: [DVA-C02 revisions](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/dva-02-revisions.html)
- DVA-C03 note: "Registration for the updated version of the exam (DVA-C03) opened on October 27, 2026. The last day to take the current version of the exam (DVA-C02) is November 30, 2026." Same 50 scored and 15 unscored questions and 720 pass mark. New out-of-scope items: selecting foundation models, prompt engineering, RAG design, AI guardrail design, ETL pipelines. Source: [DVA-C03 exam guide](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html)
- DVA-C03 weights: Development with AWS Services 30%, Security 26%, Testing and Deployment 22%, Troubleshooting and Optimization 22%. DVA-C02 "in use until November 30, 2026", DVA-C03 "in use beginning December 1, 2026". New Task 2.3 covers security of AI service use (VPC endpoints, PII redaction, prompt injection protection, agent tool-use authorization, keeping sensitive content out of logs). Moved: Lambda performance tuning to Task 4.3; API Gateway stages and custom domains to Task 3.1. DynamoDB's four skills merged into one. Source: [Comparison of DVA-C02 and DVA-C03](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html)

#### Checklist: DVA-C03 items for Web and Mobile (and Deployment) support

| Skill (DVA-C03 wording, shortened) | Depth | Source |
| --- | --- | --- |
| 1.1.2 Choose synchronous versus asynchronous patterns (API Gateway sync, SQS async, EventBridge) | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.1.3 Fault-tolerant code (retry with backoff, graceful degradation) | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.1.4 Create and maintain APIs (request and response transformations, validation rules) | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.2.1 Grant Lambda access to private resources in VPCs | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.2.2 Configure Lambda memory, concurrency, timeout, runtime, handler, layers, extensions, environment variables | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.2.3 Handle event lifecycles and errors (Lambda destinations, dead-letter queues) | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.2.4 Event source mappings and destinations (API Gateway, DynamoDB) | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 1.3.4 DynamoDB: high-cardinality partition keys, read consistency, query versus scan, keys and indexes | Explain | [DVA-C03 Domain 1](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html) |
| 3.1.2 Build and manage container images (ECR, Dockerfiles, tagging, lifecycle policies) | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.1.4 Environment-specific configuration (AppConfig, Parameter Store, Secrets Manager, API Gateway, Lambda) | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.1.5 API Gateway stage-specific URLs and endpoints | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.2.2 Mock APIs for external dependencies (API Gateway) | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.2.4 Environments: Lambda aliases, image tags, Amplify branches, Copilot environments, API Gateway APIs | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.3.1 Lambda packaging: .zip, container images, layers | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.3.2 Deploy containers (ECS task definitions, EKS manifests, Fargate, rolling updates) | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.3.4 Deploy revisions with CodeDeploy; 3.3.5 orchestrate with CodePipeline | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 3.3.6 Blue/green, canary, rolling; 3.3.7 automatic or manual rollback (CloudFormation, CodeDeploy) | Explain | [DVA-C03 Domain 3](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html) |
| 4.1.1 Debug application code and service integration issues | Diagnose | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |
| 4.1.2 Interpret metrics, logs, and traces; 4.1.3 query logs | Diagnose | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |
| 4.1.4 Troubleshoot deployment failures by using output logs | Diagnose | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |
| 4.2.1 Structured logging; 4.2.4 tracing; 4.2.5 health checks, liveness and readiness probes | Explain | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |
| 4.3.1 Concurrency (Lambda provisioned concurrency, EC2 Auto Scaling, thread pools, connection pooling) | Explain | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |
| 4.3.3 Messaging (SQS, SNS fan-out); 4.3.4 caching (ElastiCache, DAX, CloudFront); 4.3.5 detect bottlenecks (CloudWatch) | Explain | [DVA-C03 Domain 4](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html) |

### Inferences
- Because today (2026-12-23) is after December 1, 2026, a study site should cite DVA-C03, not DVA-C02. Items that moved (Lambda tuning into Troubleshooting and Optimization) now sit next to concurrency and caching, which matches how a support case is framed.
- DVA-C03 Domain 4 has three Diagnose-depth skills; the Web and Mobile support area should reach Diagnose on Lambda, API Gateway and DynamoDB failures (Key question 4).

### Gaps
- DVA-C03 Domain 2 (Security) and its in-scope services list were not read.
- No revisions table with a version number was seen for DVA-C03.

## Key question 4a: CloudFormation failure cases AWS documents

### Takeaway
AWS's own CloudFormation troubleshooting page documents about 14 named failure cases. The deepest (Diagnose) ones are UPDATE_ROLLBACK_FAILED with its six causes, DELETE_FAILED, resources that fail to stabilize, missing cfn-signal, and resources removed but not deleted. Custom resources fail the stack after 3,600 seconds (1 hour) with no response unless `ServiceTimeout` is set.

### Cited Findings

| Failure case | What AWS says (cause and fix) | Depth | Source |
| --- | --- | --- | --- |
| How to start | Filter stack events by operation ID and failure filter; read the status reason; for EC2 read `cloud-init` and cfn logs in `/var/log/` | Explain | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| CREATE_FAILED | Causes include insufficient permissions, parameter values rejected by a service, or a timeout during creation | Explain | [Stack status codes](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html) |
| ROLLBACK_COMPLETE | Exists only after a failed creation; "only a delete operation can be performed" | Explain | [Stack status codes](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html) |
| ROLLBACK_FAILED | Cleanup after a failed create did not finish; delete the stack or read events | Name | [Stack status codes](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html) |
| UPDATE_ROLLBACK_FAILED | A resource cannot return to its original state (example: DB deleted outside CloudFormation). Causes and fixes: missing signals (send `signal-resource`), out-of-band changes (recreate to match), insufficient permissions, invalid security token (just continue), quota limit, resource did not stabilize (wait, then continue). Then "continue update rollback", or skip resources with `ResourcesToSkip` or force the rollback; skipped resources become inconsistent | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| DELETE_FAILED | Non-empty S3 bucket or security group in use; missing delete permissions on the underlying service; rerun delete with `RetainResources`, or `FORCE_DELETE_STACK` via `DeletionMode`; termination protection (also on a nested stack's root) blocks deletion | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Nested stacks stuck in UPDATE_COMPLETE_CLEANUP_IN_PROGRESS, UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS or UPDATE_ROLLBACK_IN_PROGRESS | One nested stack failed to roll back, so cleanup never starts for the others; causes include out-of-band changes or a short ASG signal timeout; fix is to contact AWS Support | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Dependency error | Add `DependsOn` (example: an Elastic IP must depend on the internet gateway attachment) | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Insufficient IAM permissions | Caller needs CloudFormation permissions plus the underlying service's permissions | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Invalid value or unsupported property | Parameter resources (key pair, VPC ID) must exist in the same account and Region; use AWS-specific parameter types | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Quota exceeded | A replacement creates the new resource before deleting the old one, which can push the account over quota | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| "No updates to perform" | Changes only to DeletionPolicy, UpdatePolicy, Conditions or Outputs are not updates; add or change a Metadata attribute | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Resource failed to stabilize | Operation exceeded the CloudFormation timeout or a service was interrupted; slow types listed (ASG, ACM certificate, nested stack, RDS cluster and instance, Redshift, Elasticsearch); extend the timeout by using a service role | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Security group does not exist in VPC | Use the group ID (`SourceSecurityGroupId`), not the name, for VPC groups | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Wait condition did not get enough signals | AMI lacks helper scripts; `cfn-signal` failed (see `/var/log/cfn-init.log`, `/var/log/cloud-init.log`; disable rollback to keep the instance); no internet route (NAT for private subnets) | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Resource removed from stack but not deleted | CloudFormation tries to delete the old resource 3 times, then removes it from the stack; stack shows UPDATE_COMPLETE with a StatusReason plus a DELETE_FAILED resource event; delete it by hand | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| AWS Config or Systems Manager conflicts | Rules or automations acting on the same resources during deployment | Explain | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Pre-deployment validation errors (newer feature) | Property syntax, resource name conflict, service quota warning; stack operation stops at once; `--disable-validation` bypasses | Diagnose | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Express mode (newer feature) | Operation reports success before resources are fully ready; deletes may still be in progress, causing name conflicts | Explain | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| Custom resource hangs | CloudFormation waits for SUCCESS or FAILED at a presigned S3 URL; no response fails the operation; default timeout 3,600 seconds (1 hour); set `ServiceTimeout` shorter; in a VPC with PrivateLink the provider must reach CloudFormation's S3 buckets | Diagnose | [Custom resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html) |
| Drift | Stack status DRIFTED, IN_SYNC, NOT_CHECKED; resource MODIFIED or DELETED; only explicitly set properties are compared, not defaults; arrays can show false drift | Explain | [Drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html) |
| Stack policy | None by default; once set, every resource is protected unless explicitly allowed; Deny overrides Allow; actions `Update:Modify`, `Update:Replace`, `Update:Delete`; one policy per stack | Explain | [Stack policies](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html) |
| Change sets | Preview of changes including replacements; "don't guarantee" success; validation runs at creation; drift-aware change sets exist | Explain | [Change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) |
| Preserve successfully provisioned resources | Pauses rollback so failed resources can be fixed and retried; change sets allowed from CREATE_FAILED or UPDATE_FAILED, not UPDATE_ROLLBACK_FAILED | Explain | [Stack failure options](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html) |
| Before contacting Support | Gather stack ID, error messages, cloud-init and cfn logs; do not change stack resources outside CloudFormation | Explain | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |

### Inferences
- The "Contacting support" list on the troubleshooting page is effectively the first-response checklist an AWS support engineer would ask a customer for; a study site should teach it.
- Pre-deployment validation, express mode and operation IDs are new enough that older study material will be Missing on them.

### Gaps
- StackSets failure cases (for SOA-C03 Skill 3.1.4) were not read.
- The exact default CloudFormation per-resource timeout values were not found.

## Key question 4b: Terraform on AWS (HashiCorp docs)

### Takeaway
Terraform does not roll back a partly finished apply: it saves what it changed to state, unlocks, and exits. On the S3 backend, locking is opt-in through `use_lockfile` (default false), and DynamoDB locking is deprecated.

### Cited Findings
- On an apply error Terraform will "Log the error", "Update the state file with any changes to your resources", "Unlock the state file", and "Exit"; it "does not support automatically rolling back a partially-completed apply"; fix the error and apply again. Source: [HashiCorp tutorial: Apply Terraform configuration](https://developer.hashicorp.com/terraform/tutorials/cli/apply)
- Locking happens automatically for every operation that could write state, if the backend supports it; if locking fails, Terraform does not continue; `-lock=false` is possible but not recommended; `force-unlock` needs the lock ID and should be used only on your own lock. Source: [State locking](https://developer.hashicorp.com/terraform/language/state/locking)
- S3 backend: locking is opt-in; `use_lockfile` defaults to false and needs `s3:GetObject`, `s3:PutObject` and `s3:DeleteObject` on the `.tflock` file; DynamoDB-based locking "is deprecated and will be removed in a future minor version"; the legacy `dynamodb_table` needs a partition key named `LockID`. Source: [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3)
- `-lock-timeout=DURATION` retries lock acquisition; `-auto-approve` is ignored with a saved plan. Source: [terraform apply](https://developer.hashicorp.com/terraform/cli/commands/apply)
- `terraform taint` is deprecated; use `terraform apply -replace="ADDRESS"`. Source: [terraform taint](https://developer.hashicorp.com/terraform/cli/commands/taint)
- Default local state is `terraform.tfstate` plus `terraform.tfstate.backup`; Terraform refreshes before operations; do not keep state in version control because it can hold secrets. Source: [State](https://developer.hashicorp.com/terraform/language/state)
- Docs version selector shows v1.17.x as latest (December 2026). Source: [State locking](https://developer.hashicorp.com/terraform/language/state/locking)

| Failure case | Depth in HashiCorp docs | Source |
| --- | --- | --- |
| Error acquiring the state lock (another run, or a crashed run left a lock) | Diagnose (lock ID, force-unlock) | [State locking](https://developer.hashicorp.com/terraform/language/state/locking) |
| Partial apply after an API error | Diagnose (state updated, no rollback, re-apply) | [Apply tutorial](https://developer.hashicorp.com/terraform/tutorials/cli/apply) |
| S3 backend AccessDenied on lock file | Explain (required S3 actions) | [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) |
| Migrating from DynamoDB locking to S3 lockfile | Explain (both can be set at once during migration) | [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) |
| Replace a degraded resource | Explain (`-replace`) | [terraform taint](https://developer.hashicorp.com/terraform/cli/commands/taint) |

### Inferences
- The contrast a support engineer must state cleanly: CloudFormation rolls back a failed stack operation by default (unless preserve is chosen); Terraform leaves whatever it already created and records it in state.

### Gaps
- The exact Terraform release that deprecated DynamoDB locking and added `use_lockfile` was not confirmed from HashiCorp changelogs in this session.
- Drift handling (`terraform plan -refresh-only`) was only seen as a planning mode name, not read in depth.

## Key question 4c: CodeDeploy, CodePipeline and CodeBuild failure cases

### Takeaway
The CodeDeploy docs give Diagnose-depth fixes for: agent not running (all lifecycle events skipped, HEALTH_CONSTRAINTS), script timeouts and backgrounded processes, ApplicationStop scripts from the last good revision, DownloadBundle S3 permission or Region errors, AllowTraffic failures from load balancer health checks, and "file already exists". Each lifecycle event has a one-hour window.

### Cited Findings

| Failure case | What AWS says | Depth | Source |
| --- | --- | --- | --- |
| All lifecycle events skipped, error HEALTH_CONSTRAINTS | Agent not installed or running; no outbound HTTPS 443 (public IP or NAT); service role permissions; proxy not set in `:proxy_uri:`; clock skew; low memory or disk (lower `max_revisions`); missing or weak instance profile | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| Script times out | Example error "Script at specified location: after-install.sh failed to complete in 60 seconds"; a process started with `&` can hang the event up to the one-hour default; redirect stdout, stderr and stdin to `/dev/null` | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| ApplicationStop, BeforeBlockTraffic or AfterBlockTraffic fails | These scripts run from the previous successful revision; fix with `--ignore-application-stop-failures` or the console option | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| DownloadBundle fails, "UnknownError: not opened for reading" | Instance profile lacks S3 access; bucket in another Region; transient S3 error; turn on wire logging to see "access denied" | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| AllowTraffic fails with no log error (blue/green) | Load balancer health check misconfigured | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| "A specified file already exists at this location" | Default is to fail; choose overwrite or retain; redeploys under a different application or a re-created deployment group use a different deployment group ID | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| CommandPoller missing credentials | No instance profile, or wrong permissions | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| "Validation of PKCS7 signed message failed" | Agent older than 1.0.1.854 supports only SHA-1 | Diagnose | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| Instance missing from deployment | Tags wrong, or deployed less than 5 minutes after tagging | Diagnose | [Instance issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ec2-instances.html) |
| Deployment takes an hour to fail after instance termination | Each lifecycle event has a one-hour window; termination between events times out after 5 minutes | Explain | [Instance issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ec2-instances.html) |
| "InvalidSignatureException, Signature expired" | Instance clock wrong | Diagnose | [Instance issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ec2-instances.html) |
| AppSpec and scripts made in some text editors, or bundles zipped in macOS Finder | Can fail deployments | Name | [General troubleshooting](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-general.html) |
| Rollback behavior | A rollback is a new deployment, with a new ID, of the last known good revision; automatic on failure or alarm threshold, or manual; removing an instance from a group does not uninstall anything; the cleanup file decides which files are removed | Explain | [Redeploy and roll back](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html) |
| ECS blue/green failures | Timeout waiting for replacement task set; lifecycle hook validation functions failed; "Primary taskset target group must be behind listener"; only ALB supports gradual (canary or linear) routing, so use AllAtOnce otherwise; replacement task set fails ELB health checks after "success" | Name (headings read) | [ECS deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ecs.html) |
| CodePipeline errors | Role lacks permission for Elastic Beanstalk deploy; Beanstalk deploy hangs if DescribeEvents permission is missing; artifact bucket in another Region gives "InternalError" JobFailed; S3 access denied for the service role; S3, ECR or CodeCommit sources stop starting automatically; run limit reached in QUEUED or PARALLEL mode; EKS deploy "cluster unreachable" | Name (headings read) | [CodePipeline troubleshooting](https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html) |
| CodeBuild errors | BUILD_CONTAINER_UNABLE_TO_PULL_IMAGE; build container died out of memory; "Cannot connect to the Docker daemon"; "not authorized to perform: sts:AssumeRole"; "QUEUED: INSUFFICIENT_SUBNET"; "Unable to locate credentials"; earlier buildspec commands not recognized by later ones; cache access denied | Name (headings read) | [CodeBuild troubleshooting](https://docs.aws.amazon.com/codebuild/latest/userguide/troubleshooting.html) |

### Inferences
- DOP-C02 Task 5.3 names CodePipeline and CodeBuild failure analysis; the AWS pages list the errors, so a study site should at least Name these error strings and Explain the two most common causes (IAM role permissions and network path to S3 or ECR).

### Gaps
- The CodePipeline and CodeBuild pages were read only as headings, not in full.

## Key question 4d: Amazon ECS failure cases

### Takeaway
ECS gives each stopped task a category (CannotPullContainer, ResourceInitializationError, OutOfMemoryError and others) and each service an event message; most pull and init failures are network path or execution role problems. The deployment circuit breaker's default threshold is 50% of desired count, clamped to a minimum of 3 and a maximum of 200.

### Cited Findings
- Stopped task categories: TaskFailedToStart, ResourceInitializationError, ResourceNotFoundException, SpotInterruptionError, InternalError, OutOfMemoryError, ContainerRuntimeError, ContainerRuntimeTimeoutError, CannotStartContainerError, CannotStopContainerError, CannotInspectContainerError, CannotCreateVolumeError, CannotPullContainer. Source: [Stopped task error messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-error-codes.html)
- CannotPullContainer cases: execution role lacks pull permissions; no network path to ECR; "failed to resolve ref" (image or tag missing); "no space left on device"; Docker Hub "toomanyrequests" rate limit; "pull access denied"; "context canceled". Source: [CannotPullContainer task errors](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html)
- ResourceInitializationError cases: cannot get ECR registry auth, cannot download environment files from S3, cannot pull secrets from Parameter Store or Secrets Manager (connection issue, or secret not in that Region), CloudWatch log group not found, logging driver failed, EFS utils failed. Source: [ResourceInitializationError](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/resource-initialization-error.html)
- Service event messages include: "has reached a steady state"; "unable to place a task because no container instance met all of its requirements" (insufficient CPU, or AGENT error); "is unhealthy in (elb ...) ... failed at least the UnhealthyThreshold number of health checks"; "is unable to consistently start tasks successfully"; "operations are being throttled"; "unable to stop or start tasks during a deployment because of the service deployment configuration. Update the minimumHealthyPercent or maximumPercent"; task, vCPU, CPU or memory limits reached; "Capacity is unavailable at this time"; "deployment failed: tasks failed to start"; "Timed out waiting for Amazon ECS Agent to start" (`/var/log/ecs/ecs-agent.log`); TARGET GROUP IS NOT FOUND or TARGET IS NOT FOUND; IAM permissions or trust relationship misconfigured. Source: [Service event messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html)
- Circuit breaker: stage 1 counts tasks that never reach RUNNING; stage 2 checks ELB, Cloud Map and container health checks; rolls back to the most recent COMPLETED deployment; `rolloutState` goes IN_PROGRESS to COMPLETED or FAILED; EventBridge event SERVICE_DEPLOYMENT_FAILED. Default threshold type multiplies a default value of 50 (percent) by desired count, "clamped to a minimum of 3 and a maximum of 200"; other types are unbounded percent and a fixed count; `resetOnHealthyTask` defaults to true. Source: [Deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html)

| Failure case | Depth | Source |
| --- | --- | --- |
| Task stops with CannotPullContainer (role, network, tag, disk, rate limit) | Diagnose | [CannotPullContainer](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html) |
| Task stops with ResourceInitializationError (secrets, log group, env files, EFS) | Diagnose | [ResourceInitializationError](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/resource-initialization-error.html) |
| Task stops with OutOfMemoryError or other category | Name (category list read; sub-pages not read) | [Stopped task error messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-error-codes.html) |
| Service cannot place tasks; deployment stuck by minimumHealthyPercent or maximumPercent | Diagnose | [Service event messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html) |
| Tasks killed by ELB health checks (UnhealthyThreshold) | Diagnose | [Service event messages](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html) |
| Deployment rolled back by circuit breaker | Explain | [Deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html) |

### Inferences
- The configurable threshold types (bounded, unbounded, fixed) look newer than most study material, which usually states only the fixed "half the desired count, 3 to 200" formula. The default behavior is unchanged.

### Gaps
- Health check grace period and container health check defaults were not read.
- Sub-pages for OutOfMemoryError and CannotStartContainerError were not read.

## Key question 4e: Amazon EKS failure cases

### Takeaway
AWS's EKS troubleshooting page centers on nodes failing to join (aws-auth or access entry missing, wrong cluster name, missing tag, no route, STS Region disabled, missing private DNS) and kubectl "Unauthorized" (IAM principal not mapped). The aws-auth ConfigMap is now marked deprecated in favor of access entries.

### Cited Findings
- Nodes fail to join: aws-auth entry for a managed node group removed or changed; ClusterName in the node CloudFormation template does not match; node not tagged as owned by the cluster; public-subnet nodes without a public IP; STS endpoint for the Region not activated; no private DNS entry (kubelet logs `node "" not found`, fix DHCP options); managed nodes that do not connect within 15 minutes raise NodeCreationFailure; runbook `AWSSupport-TroubleshootEKSWorkerNode`. Source: [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)
- kubectl errors "could not get token: AccessDenied", "You must be logged in to the server (Unauthorized)", "the server doesn't have a resource type "svc"": kubeconfig uses a different IAM principal from the cluster creator; no access entry, or no group names or access policy on it; or no aws-auth mapping to a group bound to a Role or ClusterRole. Source: [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)
- "Container runtime network not ready ... cni config uninitialized" together with "Unauthorized": no aws-auth entry for the node role, or no access entry of type EC2_LINUX; the role ARN in aws-auth cannot include a path other than `/`. Source: [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)
- Managed node group health codes: AccessDenied, AmiIdNotFound, AutoScalingGroupNotFound, ClusterUnreachable, Ec2SecurityGroupNotFound, Ec2SecurityGroupDeletionFailure, Ec2LaunchTemplateNotFound, Ec2LaunchTemplateVersionMismatch, IamInstanceProfileNotFound, IamNodeRoleNotFound, AsgInstanceLaunchFailures, NodeCreationFailure, InstanceLimitExceeded, InsufficientFreeAddresses (subnet out of IPs), InternalFailure. Source: [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)
- Other documented cases (headings): Insufficient capacity; hostname doesn't match; getsockopt: no route to host; Not authorized for images; Node NotReady (CPU, memory, disk); TLS handshake timeout; InvalidClientTokenId; node groups must match the Kubernetes version before a control plane upgrade; Too Many Requests when launching many nodes; HTTP 401 from the API server; platform version more than two behind. Source: [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)
- "The `aws-auth ConfigMap` is deprecated"; access entries are the recommended method. Source: [aws-auth ConfigMap](https://docs.aws.amazon.com/eks/latest/userguide/auth-configmap.html); [Access entries](https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html)
- Pod IPs: each Pod gets an IP from the node's network interfaces, limited by the instance type's ENI and IP limits; prefix assignment raises the count (`WARM_PREFIX_TARGET`). Source: [Assign more IP addresses with prefixes](https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html)

| Failure case | Depth | Source |
| --- | --- | --- |
| Node does not join (auth mapping, name, tag, route, STS, DNS) | Diagnose | [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html) |
| kubectl Unauthorized (principal not mapped, access entry or aws-auth) | Diagnose | [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html) |
| Managed node group health code meaning | Explain | [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html) |
| Pods pending because subnet or node is out of IPs | Explain | [Prefixes](https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html) |
| Node NotReady | Explain | [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html) |

### Gaps
- The VPC CNI troubleshooting and Pod security group pages were not read.
- The names of the authentication modes for access entries were not confirmed in this session.

## Key question 4f: AWS Lambda failure cases

### Takeaway
Big 2026 change: since November 19, 2026, on-demand Lambda functions (now called "Event Functions" in the docs) can run for up to 1,800 seconds (30 minutes), not 900. Async invocations retry function errors 2 times by default; throttles and 500-series errors are retried for up to 6 hours; stream sources retry the whole batch and block the shard; SQS needs a visibility timeout of at least six times the function timeout.

### Cited Findings
- Timeout: "Event Functions support up to 30 minutes for synchronous, asynchronous, and ESM invocations, and up to 90 minutes for asynchronous and ESM invocations on Lambda Managed Instances." Earlier history: 60 seconds at launch in 2014, 5 minutes in 2015, 15 minutes in 2018. "The Init phase keeps its existing limits of 10 seconds for functions that run on demand and 15 minutes on Lambda Managed Instances." Amazon MQ and Amazon DocumentDB event source mappings stay at 14 minutes, as do Kafka mappings created before November 19, 2026 without provisioned mode. Concurrency needed doubles at the same request rate (1 request per second at 30 minutes needs 1,800 concurrent executions). Post dated 19 NOV 2026. Source: [AWS Compute Blog: 30-minute timeout for on-demand Lambda Event Functions](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/)
- Quotas page: function timeout "1,800 seconds (30 minutes)", Managed Instances async and ESM 5,400 seconds; concurrency 1,000 default; scaling "1,000 execution environments every 10 seconds" per function; memory 128 MB to 10,240 MB, one vCPU at 1,769 MB; payload 6 MB request and response (sync), 200 MB streamed, 1 MB async; environment variables 4 KB total; 5 layers; deployment package 50 MB zipped, 250 MB unzipped; container image 10 GB; `/tmp` 512 MB to 10,240 MB; each execution environment serves up to 10 synchronous requests per second. Lambda Web Functions: request timeout 30 seconds default, range 3 to 900 seconds. Source: [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)
- Async payload rose from 256 KB to 1 MB, announced October 24, 2025 (search result for the What's New page; page itself not opened). Source: [What's New: Lambda async payload 1 MB](https://aws.amazon.com/about-aws/whats-new/2025/10/aws-lambda-payload-size-256-kb-1-mb-invocations)
- Async retries: "by default Lambda attempts to run it two more times, with a one-minute wait between the first two attempts, and two minutes between the second and third attempts"; for throttling (429) and system errors (500-series) Lambda requeues "for up to 6 hours by default", backoff from 1 second to 5 minutes; duplicates possible; use a dead-letter queue or destinations. Source: [Async error handling](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html)
- Sync: Lambda does not retry; the caller decides; "API Gateway always relays the error response back to the requester". Streams: "retry the entire batch of items. Repeated errors block processing of the affected shard"; watch Iterator Age. Queues: retry timing comes from the visibility timeout and redrive policy. Source: [Retry behavior](https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html)
- Streams: with default settings "a bad record can block processing on the affected shard for up to one week"; set MaximumRetryAttempts, MaximumRecordAgeInSeconds and an on-failure destination. Source: [Kinesis on-failure destinations](https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html)
- Streams partial batch: Lambda checkpoints only on full success unless `ReportBatchItemFailures` is on; it then checkpoints at the lowest failed sequence number; `BisectBatchOnFunctionError` splits a failing batch. Source: [Kinesis batch item failures](https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html)
- Invocation errors documented: Init phase timeout `Sandbox.Timedout` with "Task timed out after 3.00 seconds" (suppressed init; raise timeout or memory, shorten init code); `lambda:InvokeFunction` not authorized; `Runtime.InvalidEntrypoint`; ResourceConflictException; function stuck in Pending; one function using all concurrency (use reserved concurrency); recursive loops; provisioned concurrency and alias routing cold starts; EFS and S3 Files mount failures; `Runtime.NodejsExit`. Source: [Invocation troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html)
- Execution errors documented: execution takes too long; unexpected or large payload; JSON encoding errors; logs or traces missing; function returns before execution finishes; wrong version or alias; infinite loops; downstream unavailability; SDK versions; Python library loading. Source: [Execution troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html)
- VPC: function loses internet after VPC attach because all outbound goes through the VPC; route the subnet to a NAT gateway in a public subnet; use VPC endpoints for AWS services; ENI limit; "lambda" type ENIs; DNS UNKNOWNHOSTEXCEPTION. Source: [Networking troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html)
- 2026 vocabulary in the docs: standard functions are "Event Functions"; new form factors are Lambda Web Functions, Lambda MicroVMs, Lambda Managed Instances, and durable functions. Source: [Lambda document history](https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html)

| Failure case | Depth | Source |
| --- | --- | --- |
| Timeout (function, init phase, caller timeout shorter than function) | Diagnose | [Invocation troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html); [30-minute blog](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) |
| Throttling (429), reserved and provisioned concurrency | Diagnose | [Invocation troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html) |
| Retries differ by source (sync none, async 2, streams until expiry, SQS by visibility timeout) | Explain | [Retry behavior](https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html) |
| Stream shard blocked by a poison record | Diagnose | [Kinesis on-failure destinations](https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html) |
| VPC-attached function has no internet | Diagnose | [Networking troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html) |
| Init errors (Runtime.InvalidEntrypoint, Sandbox.Timedout) | Diagnose | [Invocation troubleshooting](https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html) |
| Duplicate events from async queue (idempotency) | Explain | [Async error handling](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html) |

### Inferences
- Any study item that says "Lambda maximum timeout is 15 minutes (900 seconds)" is now out of date and should be marked Shallow until fixed. The diagnosis point that survives is the mismatch: API Gateway still waits only 29 seconds (REST default) or 30 seconds (HTTP API), so a long function behind API Gateway still returns 504.
- The DVA-C03 guide (published before November 19, 2026) does not state a number, so the exam guide does not conflict with the new limit.

### Gaps
- The Lambda quotas page did not show the date of the timeout change; the date comes from the Compute Blog post.
- The event source mapping "maximum concurrency" setting for SQS was not read.

## Key question 4g: Amazon API Gateway failure cases

### Takeaway
AWS maps each API Gateway failure to a gateway response type with a default status code: 403 for authorization, missing token, API key, signature and WAF blocks; 429 for throttling and usage plan quotas; 504 for integration timeout and failure; 500 for configuration and authorizer errors. A 502 with Lambda proxy integration almost always means a malformed Lambda response or a Lambda permission or package error.

### Cited Findings
- Gateway response types and default codes: ACCESS_DENIED 403; API_CONFIGURATION_ERROR 500; AUTHORIZER_CONFIGURATION_ERROR 500; AUTHORIZER_FAILURE 500; BAD_REQUEST_PARAMETERS 400; BAD_REQUEST_BODY 400; EXPIRED_TOKEN 403; INTEGRATION_FAILURE 504; INTEGRATION_TIMEOUT 504; INVALID_API_KEY 403; INVALID_SIGNATURE 403; MISSING_AUTHENTICATION_TOKEN 403 (including an unsupported method or resource); QUOTA_EXCEEDED 429; REQUEST_TOO_LARGE 413; RESOURCE_NOT_FOUND 404; THROTTLED 429 (usage plan, method, stage or account limits); UNAUTHORIZED 401; UNSUPPORTED_MEDIA_TYPE 415; WAF_FILTERED 403. Source: [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html)
- 502 with Lambda proxy: "If your Lambda function's permissions are incorrect or the response to the API request isn't formatted correctly, then API Gateway returns an HTTP 502"; the function must return `statusCode`, `headers`, `body` (a string, for example `JSON.stringify`), and `isBase64Encoded`; logs show "Execution failed due to configuration error". Article marked updated 2 years ago. Source: [re:Post: 502 errors with Lambda proxy](https://repost.aws/knowledge-center/malformed-502-api-gateway)
- REST integration timeout: "50 milliseconds - 29 seconds for all integration types"; Regional and private APIs can be raised above 29 seconds, which "might require a reduction in your Region-level throttle quota"; edge-optimized cannot. Payload 10 MB. Idle connection timeout 310 seconds. Header size 20,480 bytes (8,000 for private APIs). Source: [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)
- The ability to raise the integration timeout above 29 seconds was announced June 4, 2024 (date from the What's New URL and a news mirror; page itself not opened). Source: [What's New: integration timeout beyond 29 seconds](https://aws.amazon.com/about-aws/whats-new/2024/06/amazon-api-gateway-integration-timeout-limit-29-seconds)
- HTTP API: maximum integration timeout 30 seconds (cannot be raised); payload 10 MB; Lambda authorizer response timeout 10,000 ms; JWKS and OIDC discovery endpoint timeouts 1,500 ms. Source: [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html)
- Account throttle: 10,000 requests per second per Region across HTTP, REST and WebSocket APIs, with burst bucket of 5,000; some newer Regions 2,500 RPS and 1,250 burst; burst is not customer-controllable. Source: [API Gateway quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)
- CORS: simple cross-origin requests need `Access-Control-Allow-Origin` in the response; non-simple requests need a preflight `OPTIONS` response (mock integration for non-proxy); with proxy integration the backend must return the CORS headers. Source: [Enable CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)
- CORS errors such as "No 'Access-Control-Allow-Origin' header is present" also appear when an error response lacks the headers; add them to DEFAULT 4XX and DEFAULT 5XX gateway responses; for proxy integrations "API Gateway forwards the backend response directly to the client". Source: [re:Post: CORS errors](https://repost.aws/knowledge-center/api-gateway-cors-errors)

| Failure case | Depth | Source |
| --- | --- | --- |
| 403 variants (missing token for wrong path or method, WAF, API key, IAM signature, authorizer deny) | Diagnose | [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html) |
| 429 (throttling versus usage plan quota) | Diagnose | [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html); [Quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html) |
| 500 (configuration or authorizer) | Explain | [Gateway response types](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html) |
| 502 (malformed Lambda proxy response, Lambda permission) | Diagnose | [re:Post 502](https://repost.aws/knowledge-center/malformed-502-api-gateway) |
| 504 (integration timeout at 29 or 30 seconds) | Diagnose | [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html) |
| CORS (preflight, proxy versus non-proxy, headers on 4XX and 5XX) | Diagnose | [re:Post CORS](https://repost.aws/knowledge-center/api-gateway-cors-errors) |

### Gaps
- The maximum value the integration timeout can be raised to was not confirmed from an AWS page (search results quoted conflicting numbers from re:Post questions, so it is left out).
- The re:Post 504 article was not opened.

## Key question 4h: Amazon DynamoDB throttling and hot keys

### Takeaway
AWS names four throttling causes: key range (hot partition) throughput exceeded, provisioned capacity exceeded, account-level per-table quotas exceeded in on-demand mode, and a configured on-demand maximum throughput exceeded. Each partition delivers at most 3,000 read units and 1,000 write units per second, and a GSI without capacity throttles writes to the base table.

### Cited Findings
- Four throttling scenarios as above; the guide offers a diagnosing workflow, a resolution guide, GSI back-pressure and CloudWatch throttling metric pages. Source: [Troubleshooting throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html)
- "Every partition in a DynamoDB table is designed to deliver a maximum capacity of 3,000 read units per second and 1,000 write units per second"; one read unit is one strongly consistent (or two eventually consistent) reads per second of up to 4 KB; one write unit is one write per second of up to 1 KB; a 20 KB item uses 5 read units per consistent read, so 600 consistent reads per second hit the partition limit. Source: [Partition key design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)
- GSI back pressure: GSIs update asynchronously; "If a GSI doesn't have sufficient capacity to handle these updates, DynamoDB throttles writes to the base table". Source: [GSI write throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html)

| Failure case | Depth | Source |
| --- | --- | --- |
| Hot partition key (key range throughput exceeded) | Diagnose | [Troubleshooting throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html) |
| Provisioned capacity exceeded | Diagnose | [Troubleshooting throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html) |
| On-demand table throttled by account quota or configured maximum | Diagnose | [Troubleshooting throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html) |
| Base table writes throttled by a GSI | Diagnose | [GSI write throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html) |

### Gaps
- The sub-pages (diagnosing workflow, resolution guide, metric names) were not read; the exception names and CloudWatch metric names are therefore not listed here.

## Key question 4i: Amazon SQS, alone and with Lambda

### Takeaway
SQS's default visibility timeout is 30 seconds (maximum 12 hours). With Lambda, the queue's visibility timeout must be at least six times the function timeout, and Lambda refuses to create or update the mapping if the function timeout is longer than the visibility timeout.

### Cited Findings
- Default visibility timeout 30 seconds; maximum 12 hours from first receipt; extend with `ChangeMessageVisibility`; standard queues allow about 120,000 in-flight messages, after which SQS returns `OverLimit`. Source: [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- Lambda with SQS: set the visibility timeout "to at least six times the configuration timeout on your function"; function timeout must be less than or equal to the visibility timeout, validated when the mapping is created or updated but not when the function timeout changes; on error the whole batch returns to the queue after the visibility timeout unless partial batch responses are on; set `maxReceiveCount` and a dead-letter queue; batch size up to 10,000 for standard queues and 10 for FIFO (10,000 with provisioned mode); batches over 10 need a batch window of at least 1 second. Source: [Configure SQS event source](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html)
- Backoff: a code error makes Lambda back off and the message reappears after the visibility timeout; a throttle makes Lambda retry until the visibility timeout passes, then drop the message back; with `ReportBatchItemFailures`, Lambda does not back off on a returned response; FIFO functions should stop at the first failure and return the rest. Source: [SQS error handling](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html)
- SQS maximum message size rose to 1 MiB in August 2025 (seen only as a search result title and URL). Source: [What's New: SQS 1 MiB payload](https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/)

| Failure case | Depth | Source |
| --- | --- | --- |
| Messages processed twice or reappearing (visibility timeout too short) | Diagnose | [Configure SQS event source](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html) |
| Whole batch retried for one bad message (no partial batch response) | Diagnose | [SQS error handling](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html) |
| Poison message loops (no DLQ or maxReceiveCount) | Explain | [Configure SQS event source](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html) |
| OverLimit from too many in-flight messages | Explain | [Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) |

### Inferences
- With the new 30-minute Lambda timeout, the six-times rule means a queue feeding a 30-minute function needs a visibility timeout of at least 3 hours, as the Compute Blog example also states.

### Gaps
- The recommended `maxReceiveCount` value from the Lambda page was cut off in my extract and is not recorded.

## Key question 4j: Elastic Beanstalk (brief)

### Takeaway
AWS documents five deployment policies with clear capacity tradeoffs; deeper Beanstalk troubleshooting was not read.

### Cited Findings
- Policies: All at once (all instances out of service briefly); Rolling (capacity reduced by one batch); Rolling with additional batch (full capacity kept); Immutable (full new set in a separate Auto Scaling group); Traffic splitting (canary, sends a percentage of traffic to new instances). Batch size also applies to rolling restarts. Source: [Deployment policies](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html)

### Gaps
- Enhanced health colors and statuses, and the Beanstalk troubleshooting page, were downloaded but not extracted; not covered here.

## Key question 5: What AWS Support's own pages say Cloud Support Engineers need

### Takeaway
I could not reach a primary AWS page that lists Cloud Support Engineer skills: the AWS Support careers page returned 404, the amazon.jobs AWS Support team page rendered no readable text, and three Deployment and Developer and Mobile Services postings found by search now return 404. Only search-snippet text from those postings is available, so treat it as unverified.

### Cited Findings
- `https://aws.amazon.com/careers/aws-support/` returned HTTP 404 on 2026-12-23. Source: [AWS Support careers (404)](https://aws.amazon.com/careers/aws-support/)
- Search snippets of amazon.jobs postings (not opened, postings since removed): the Cloud Support Engineer I (Deployment/DevOps) posting asked for 1 or more years with application deployment pipelines, Docker and Kubernetes, and knowledge of blue/green and rolling deployments; the Developer and Mobile Services postings named Cognito, Device Farm, Pinpoint, Lambda, API Gateway and Step Functions, web applications and HTTP, and Linux and networking troubleshooting. Source: [Cloud Support Engineer I, Deployment/DevOps (removed)](https://amazon.jobs/en/jobs/2622978/cloud-support-engineer-i-deployment-devops); [Cloud Support Engineer, Developer and Mobile Services (removed)](https://amazon.jobs/en/jobs/2821016/cloud-support-engineer-developer-and-mobile-services-developer-and-mobile-services)

### Inferences
- The service split implied by those postings (Deployment: pipelines, containers, IaC; Developer and Mobile: Lambda, API Gateway, Cognito, Amplify) matches the split used in this checklist.
- The repository's own copy of the target posting (`research/02-amazon-support-engineer-ii.md`) is a better source for the role's stated skills than anything found here.

### Gaps
- No Cloud Support Associate skills map PDF was found.
- No AWS Support blog post on the role was read.

## Key question 6: Numbers that settle a diagnosis, with 2024 to 2026 changes

### Takeaway
Three numbers changed in this window and are the most likely to be stale on a study site: Lambda timeout (900 to 1,800 seconds, November 19, 2026), Lambda async payload (256 KB to 1 MB, October 24, 2025), and API Gateway REST integration timeout (fixed 29 seconds to raisable for Regional and private APIs, June 4, 2024).

### Cited Findings

| Number | Value | Change 2024 to 2026 | Source |
| --- | --- | --- | --- |
| Lambda function timeout, on demand | 1,800 seconds (30 minutes) | Was 900 seconds since 2018; raised November 19, 2026 | [Compute Blog](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/); [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |
| Lambda timeout, Managed Instances async and ESM | 5,400 seconds (90 minutes) | Added September 2026 | [Compute Blog](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) |
| Lambda Init phase limit, on demand | 10 seconds | Unchanged | [Compute Blog](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) |
| Lambda MQ and DocumentDB ESM limit | 14 minutes | Unchanged by the 2026 increase | [Compute Blog](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) |
| Lambda async retries | 2 retries, waits of 1 then 2 minutes | No change found | [Async error handling](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html) |
| Lambda async retention for throttles and 5xx | Up to 6 hours; backoff 1 second to 5 minutes | No change found | [Async error handling](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html) |
| Lambda payload | 6 MB sync each way; 1 MB async; 200 MB streamed | Async was 256 KB until October 24, 2025 | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html); [What's New](https://aws.amazon.com/about-aws/whats-new/2025/10/aws-lambda-payload-size-256-kb-1-mb-invocations) |
| Lambda concurrency and scaling | 1,000 per Region default; 1,000 environments per 10 seconds per function | Not checked | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |
| Lambda memory, vCPU | 128 to 10,240 MB; 1 vCPU at 1,769 MB | Not checked | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |
| Lambda package and storage | 50 MB zipped, 250 MB unzipped, 10 GB image, /tmp up to 10,240 MB, env vars 4 KB, 5 layers | Not checked | [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |
| Kinesis or DynamoDB stream poison record | Can block a shard up to one week with defaults | Not checked | [Kinesis on-failure](https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html) |
| SQS visibility timeout | Default 30 seconds, maximum 12 hours; at least 6 times the Lambda timeout | Not checked | [SQS visibility](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html); [Lambda SQS](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html) |
| SQS in-flight messages, standard queue | About 120,000 (OverLimit) | Not checked | [SQS visibility](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) |
| SQS max message size | 1 MiB | Raised August 2025 (search result only) | [What's New](https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/) |
| API Gateway REST integration timeout | 50 ms to 29 seconds; raisable for Regional and private | Raisable since June 4, 2024 | [REST quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html); [What's New](https://aws.amazon.com/about-aws/whats-new/2024/06/amazon-api-gateway-integration-timeout-limit-29-seconds) |
| API Gateway HTTP API integration timeout | 30 seconds maximum, fixed | Not checked | [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html) |
| API Gateway account throttle | 10,000 RPS, burst 5,000 (2,500 and 1,250 in some Regions) | Not checked | [Quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html) |
| API Gateway payload | 10 MB (413 REQUEST_TOO_LARGE above) | Not checked | [REST quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html) |
| DynamoDB partition limits | 3,000 RCU and 1,000 WCU per second; 4 KB read unit, 1 KB write unit | Not checked | [Partition key design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) |
| CloudFormation custom resource timeout | 3,600 seconds default; `ServiceTimeout` can lower it | Not checked | [Custom resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html) |
| CloudFormation delete retries for a replaced resource | 3 attempts, then removed from stack | Not checked | [CloudFormation troubleshooting](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html) |
| CodeDeploy lifecycle event window | 1 hour; 5 minutes if the instance dies between events | Not checked | [Instance issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ec2-instances.html) |
| CodeDeploy tag read delay | Wait at least 5 minutes after tagging | Not checked | [Instance issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-ec2-instances.html) |
| CodeDeploy agent outbound port | 443 (HTTPS) | Not checked | [EC2/On-Premises deployment issues](https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html) |
| ECS circuit breaker default threshold | 50% of desired count, minimum 3, maximum 200 | Threshold type now configurable (date not found) | [Circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html) |
| EKS managed node join window | 15 minutes, then NodeCreationFailure | Not checked | [EKS troubleshooting](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html) |
| Terraform S3 `use_lockfile` | Default false (locking opt-in); DynamoDB locking deprecated | Deprecation date not confirmed | [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) |

### Inferences
- The numbers that "settle a diagnosis" in a support case are mostly mismatches between two services: API Gateway 29 or 30 seconds versus a Lambda that runs longer (504); SQS visibility timeout versus Lambda timeout (duplicates); account concurrency 1,000 versus API Gateway 10,000 RPS (throttles). The Lambda quotas page itself gives the API Gateway 10,000 versus Lambda 1,000 example.

### Gaps
- For most numbers I did not check a change history, so "Not checked" means no change was looked for, not that none happened.
- The exact ceiling for a raised API Gateway REST integration timeout was not confirmed from AWS.
