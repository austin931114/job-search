# Depth checklist from AWS exam guides and AWS docs: Deployment and Web and Mobile Development (AWS Support Engineer II)

PARTIAL DRAFT, saved early (2026-12-23). Sections below are being filled in.

Depth key used in every table: **Name** (the source only names it), **Explain** (the source says how it works), **Diagnose** (the source gives a symptom, cause and fix). Scoring for a study site: Covered = the site reaches the depth shown; Shallow = the site names it but stops short of that depth; Missing = absent.

## Exam guides: CloudOps Engineer Associate (SOA-C03), DevOps Engineer Professional (DOP-C02), Developer Associate (DVA-C02 and DVA-C03)

### Takeaway
SOA-C03 replaced SOA-C02 on September 30, 2025, under the new name CloudOps Engineer Associate; its guide is at version 1.2 (October 29, 2026). DVA-C03 replaces DVA-C02 on December 1, 2026 (DVA-C02's last day was November 30, 2026). DOP-C02 is still current; no DOP-C03 announcement was found.

### Cited Findings (partial)
- SOA-C03 domains: 1 Monitoring, Logging, Analysis, Remediation, and Performance Optimization 22%; 2 Reliability and Business Continuity 22%; 3 Deployment, Provisioning, and Automation 22%; 4 Security and Compliance 16%; 5 Networking and Content Delivery 18%. 50 scored plus 15 unscored questions, pass mark 720. — [SOA-C03 exam guide](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html)
- SOA-C02 was in use until September 29, 2025; SOA-C03 from September 30, 2025. The old Domain 6 Cost and Performance Optimization (12%) was folded into Task 1.3. S3 static website hosting was removed from Task 5.2. — [Comparison of SOA-C02 and SOA-C03](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-comparison.html)
- SOA-C03 guide versions: 1.0 September 30, 2025; 1.1 June 1, 2026; 1.2 October 29, 2026. Added in-scope services: Amazon Bedrock, AWS DevOps Agent, AWS Health Dashboard, Kiro, AWS Security Agent. — [SOA-C03 revisions](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-revisions.html)
- DVA-C03 domains: Development with AWS Services 30%, Security 26%, Testing and Deployment 22%, Troubleshooting and Optimization 22%. DVA-C02 had 32/26/24/18. — [DVA-C03 comparison](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.md)
- DOP-C02 domains: SDLC Automation 22%, Configuration Management and IaC 17%, Resilient Cloud Solutions 15%, Monitoring and Logging 15%, Incident and Event Response 14%, Security and Compliance 17%. 65 scored plus 10 unscored, pass mark 750. — [DOP-C02 exam guide](https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html)

## Key numbers found so far (to be expanded)
- Lambda function timeout maximum now reads 1,800 seconds (30 minutes) on the quotas page, not the long-standing 900 seconds; Lambda Managed Instances async and event source mapping invocations allow 5,400 seconds. — [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)
- API Gateway REST integration timeout: 50 ms to 29 seconds for all integration types; Regional and private APIs can raise it above 29 seconds (may need a lower account throttle quota); edge-optimized cannot. HTTP API maximum integration timeout 30 seconds. — [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html); [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html)
- Lambda async: 2 retries by default (1 minute then 2 minutes); throttles and 500-series errors are retried for up to 6 hours. — [Lambda async error handling](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html)
