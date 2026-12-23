# DevOps Engineer: Braid Technologies

- **Title:** DevOps Engineer
- **Employer:** Braid Technologies (braidfi.com), banking and payments platform; early stage, 11 to 50 people per Wellfound
- **URL:** https://news.ycombinator.com/item?id=50766939 (post by Braid's hiring contact in the Hacker News "Who is hiring?" thread); full description https://wellfound.com/jobs/5192532-devops-engineer
- **Apply:** two routes: email the resume to tim at braidfi.com with the subject "HN - DevOps Engineer" and a few sentences about a network or AWS problem you tracked down (HN post), or "Apply Now" on Wellfound (Wellfound account needed). braidfi.com has no careers page.
- **Location:** Remote, US only (HN post). Wellfound: remote only, open to the United States and Canada; preferred time zones Pacific to Atlantic.
- **Pay:** $110,000 - $135,000 base plus equity (Wellfound: 0.0% - 0.5%)
- **Job ID:** Wellfound 5192532
- **Posted:** Wellfound 2026-12-03 ("2 weeks ago", "Actively Hiring", recruiter recently active on 2026-12-23); HN post 2026-12-04
- **Experience:** HN post "6+ years in DevOps, SRE or infrastructure"; Wellfound header "6 years of exp"; Wellfound requirements "3+ years"
- **Work authorization:** must already be authorized to work in the US (or Canada); no visa sponsorship; offer contingent on a background check
- **Fetched:** 2026-12-23: the HN text from the Hacker News API (item 50766939, by user tpowell01); the Wellfound text from the page's job data (JSON-LD). Wellfound names Timothy Powell as the hiring contact.

---

## Hacker News post (2026-12-04)

Braid Technologies | DevOps Engineer | REMOTE (US only) | Full-time | $110k–$135k + equity | https://www.braidfi.com

Braid makes banks "developer friendly." Partner banks and fintechs use our platform to move money over ACH, wire, FedNow and card networks, so uptime, security and auditability matter every day.

We're hiring a DevOps Engineer to own our AWS infrastructure as code (CloudFormation). You'd also own networking (VPCs, VPN, Route 53, TLS, WAF/CloudFront, the FortiGate edge), CI/CD for our Java/Spring Boot and Python services, and the infrastructure controls behind our SOC 1 and SOC 2 audits. We use Claude across engineering. You'd use Claude Code, the API and MCP servers to automate toil, and you'd review what they produce. The role includes on-call.

You'll fit if you have 6+ years in DevOps, SRE or infrastructure, have run CloudFormation in production, know native AWS services well, and have a strong networking background (you can read a packet capture and explain why a connection fails). Security experience, fintech or regulated-industry experience, and AWS certifications are a plus.

This role is US only. You must already be authorized to work in the US. We don't sponsor visas.

To apply, email your resume to tim [at] braidfi.com with "HN – DevOps Engineer" in the subject. Include a few sentences about a network or AWS problem you tracked down. Full description: https://wellfound.com/jobs/5192532-devops-engineer

## Wellfound description (posted 2026-12-03)

## About the role

Braid is hiring a DevOps Engineer to run and harden the AWS infrastructure behind our banking and payments platform. Partner banks and fintechs use Braid to move money over ACH, wire, FedNow and card networks, so uptime, security and auditability matter every day.

You will own our infrastructure as code in CloudFormation, keep our network and access design tight, and build the tools that let a small team run a regulated platform. We use Claude across engineering, and we want someone who will use it to automate toil away, with the judgment to review what it produces.

## What you'll do

- Write, review and roll out CloudFormation stacks for production, staging and sandbox, using change sets, drift detection and rollback plans.

- Run and tune native AWS services: ECS and Fargate, EC2, RDS for MySQL, Lambda, API Gateway, load balancers, Cognito, S3, SNS, SQS, Secrets Manager, CloudWatch and CodeBuild.

- Own the network: VPCs, subnets, route tables, security groups, NAT, VPC endpoints, peering or Transit Gateway, site-to-site VPN, Route 53 and TLS certificates.

- Troubleshoot connectivity and latency end to end, from DNS and TLS handshakes to load balancers, database connections and links to partner banks.

- Build and maintain CI/CD pipelines (GitHub Actions, CodeBuild) for Java/Spring Boot and Python services.

- Build small internal web apps that automate operations work, such as deploy dashboards, runbook automation, access reviews and alert triage.

- Use Claude (Claude Code, the Claude API, MCP servers) to automate infrastructure tasks, investigations and documentation, and help the team adopt those workflows.

- Tighten security: least-privilege IAM, secret and key rotation, encryption in transit and at rest, logging and vulnerability fixes.

- Defend the public edge with AWS WAF (rate limits, managed rules, moving rules from count to block) and CloudFront with strict TLS and security headers.

- Detect threats with GuardDuty, VPC flow logs, DNS query logging and DNS Firewall, and alarm on spikes in blocked or rejected traffic.

- Harden the firewalls and routers at the network edge (FortiGate), including admin-access lockdown and log forwarding to CloudWatch.

- Run infrastructure controls and produce evidence for SOC 1 and SOC 2 audits and bank partner reviews, including change management, access reviews and backup and recovery tests.

- Own monitoring and alerting, and join the on-call rotation and incident response.

## Required qualifications

- 3+ years in a DevOps, SRE, cloud or infrastructure engineering role.

- Production experience writing and operating AWS CloudFormation: nested stacks, change sets, parameters and exports, drift. CDK or SAM experience counts if you understand the CloudFormation underneath.

- Hands-on depth in native AWS services across compute, networking, databases, IAM and observability, and a preference for managed AWS services over self-hosted ones.

- A strong networking background: TCP/IP, CIDR and subnetting, routing, DNS, TLS and PKI, load balancing, NAT, firewalls and VPNs. You can read a packet capture and explain why a connection fails.

- Experience using Claude for real engineering work, such as Claude Code, the Claude API or MCP servers, and the habit of checking its output before it reaches production.

- Openness to building internal web apps that automate workflows, for example in Python (Flask or FastAPI) or Node with a simple front end.

- Scripting in Python and Bash, and comfort with Linux and Git.

- Clear writing for runbooks, change requests and incident reports.

## Preferred qualifications

- 1–2 years of cybersecurity work, such as security operations, cloud security, vulnerability management or incident response.

- Experience in financial services, payments or another regulated industry, including SOC 1, SOC 2, PCI DSS or bank partner security reviews.

- AWS certifications: Solutions Architect, Advanced Networking Specialty or Security Specialty.

- Running containers on ECS and Fargate, and MySQL on RDS (replicas, failover, parameter groups, RDS Proxy).

- Supporting Java/Spring Boot applications in production.

- Building MCP servers or Claude-based agents for operations work.

## Compensation and logistics

- Location: remote, open to candidates in the United States and Canada.

- Base salary: $110,000–$135,000 USD per year, plus equity.

- Paid time off.

- Employment type: full-time.

- Hours: flexible, with some on-call time.

- Work authorization: you must already be authorized to work in the United States or Canada. We do not sponsor visas.

- Offers are contingent on a background check.
