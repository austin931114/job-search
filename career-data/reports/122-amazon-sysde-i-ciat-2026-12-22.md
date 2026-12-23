# Evaluation: Amazon - System Development Engineer I, Central Infrastructure Analytics Team (CIAT)

**Date:** 2026-12-22
**Via:** direct application on amazon.jobs (sign-in needed)
**Archetype:** Data, analytics, automation (rank 2, data center infrastructure ops side): platform infrastructure plus internal applications for Amazon's data center operations analytics
**Score:** 3.9/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ✅ Green card holder: unrestricted authorization, no sponsorship now or later. No citizenship or clearance line.
**URL:** https://www.amazon.jobs/en/jobs/10634707/system-development-engineer-i-central-infrastructure-analytics-team-ciat
**Job number:** 10634707 (Amazon Data Services, Inc.)
**Location:** on-site, Herndon, VA (building IAD28, Fairfax County, Northern Virginia) or Seattle, WA. You would work from Herndon; no relocation. Travel not stated.
**Closing date:** not stated. Posted December 21, 2026.
**PDF:** output/122-amazon-sysde-i-ciat-cv-yong-nan-chang-2026-12-22.pdf
**Batch ID:** 122
**Status:** Evaluated 2026-12-22; not submitted yet.

**Apply.** An entry-level (level I) system development engineer on the team that runs the analytics platform for Amazon's data center fleet: about half platform infrastructure (AWS accounts, CDK, IAM, Airflow, Redshift) and half building internal apps (APIs, approval workflows, the tables they write to). SQL every week, and GenAI tools (coding agents, MCP servers, Bedrock) are part of normal work. Your Terraform, Kubernetes, CI/CD, Python and data pipeline work match well, and this is the data center operations data work your profile ranks highly. Main risk: Amazon's SDE-style coding interview.

## A) Role Summary

Builds and runs tooling and automation for the CIAT platform (a large data lake, Redshift clusters, hundreds of Airflow pipelines, hundreds of AWS accounts, QuickSight dashboards) and builds the team's applications (CIA Forms, TEMPO, the Validation Engine, and next a Production Control plan system with versioned plans, overrides and approvals). Troubleshoots across stacks, traces data through pipelines, monitors and hardens systems on AWS, writes runbooks. Level I: defined problems, paired with experienced engineers.

**Gates passed:** Herndon is in Northern Virginia; no clearance or citizenship line; level I, not senior; Herndon base $99,100 to $160,000 (midpoint $129,550), not mostly above $150,000. Amazon allowed again (owner, 2026-12-22), cap waived for this batch.

## B) CV Match (basic qualifications first, as Amazon screens on them)

| Requirement | Importance | Match | Evidence / gap |
|---|---|---|---|
| Experience automating, deploying and supporting infrastructure | basic | ✅ Strong | Azure architecture with Terraform IaC; managed Kubernetes clusters and Helm-deployed microservices; Crossplane XRD self-service tooling (Volvo Cars) |
| Non-internship professional software development | basic | ✅ Strong | Software Development Engineer at Stampin' Up! (May 2022 to Aug 2023); AI & Platform Engineer at Volvo Cars |
| 1+ years of systems development | basic | ✅ Strong | Volvo Cars platform engineering, Aug 2024 to Mar 2026 (about 1.6 years), plus freelance backend work |
| A modern language (Python, C#, ...) | basic | ✅ Strong | Python, C# (C# automation scripts at Stampin' Up!), Bash |
| Linux/Unix | basic | ⚠️ Partial | Linux in skills, Bash scripts, Kubernetes; no Linux admin bullet in cv.md |
| CI/CD pipelines and build processes | basic | ✅ Strong | Set CI/CD best practices for Aden/Hive; GitHub Actions in skills |
| CS fundamentals (OO design, OS, algorithms, data structures) | preferred | ⚠️ Partial | No CS degree (Statistics, IEOR); weak at LeetCode-style questions |
| Software deployment best practices | preferred | ✅ Strong | Helm deployments with autoscaling, logging and metrics |
| Agile or scrum | preferred | ⚠️ Partial | Technical lead and product owner turning requirements into specs; scrum not named |
| SQL every week; tracing data through pipelines | responsibility | ✅ Strong | Spark ETL into Azure Synapse; SQL Server ETL; troubleshot lost rows in an extraction pipeline |
| Building APIs and apps that take user writes | responsibility | ✅ Strong | FastAPI backend, SQLAlchemy and Alembic, human-in-the-loop approval flow (Proptimal); backend API (Aden) |
| GenAI tooling: coding agents, MCP, Bedrock | responsibility | ✅ Strong / ⚠️ | Claude Code, an MCP server, tool-calling agents; Bedrock not in cv.md |
| AWS CDK, IAM, Redshift, Airflow, QuickSight | responsibility | ❌ Missing | AWS limited to S3, EC2, Lambda, SageMaker; Terraform not CDK; no Airflow or Redshift |

**Basic qualifications the CV does not fully show:** only Linux/Unix is thin (named in skills, no bullet). All others are met.

## C) Level and Strategy

Right level, maybe slightly under your experience, which helps. Lead with the Volvo platform work (Terraform, Kubernetes, Helm, self-service tooling), then CI/CD and the backend APIs, then data pipelines and SQL, then GenAI tooling. Say plainly that you have used Terraform rather than CDK and Azure more than AWS, and that you learn tools fast. Your Support Engineer II application (job 10624392, interviews next) is a different team; applying to both is fine.

## D) Compensation and Demand

Posted for Herndon: $99,100 to $160,000 base (midpoint $129,550), plus sign-on and RSUs (confirmed on the live posting by the coordinator, 2026-12-22). Bottom is well above the $80,000 floor; not mostly above $150,000. **Comp score:** 4.5/5.

## E) Personalization Plan

Headline: System Development Engineer | Python, IaC, CI/CD, Linux, SQL. Summary names each basic qualification with a cv.md fact. Volvo platform bullets first; freelance bullets lead with CI/CD, pipeline troubleshooting and backend APIs, then MCP and the AWS API deployment.

## F) Interview Plan

Expect an online assessment with coding questions, then a loop with coding, a systems or troubleshooting round and Leadership Principles. Prepare: arrays, hash maps, strings and simple graph or tree problems in Python; Linux troubleshooting (processes, disk, logs, permissions, networking basics); how you would debug a dataset that did not land (Airflow task logs, upstream partitions, row counts); an approval workflow API with a change log table. Learn the basics: AWS CDK vs Terraform, IAM roles and permission boundaries, Redshift, Airflow DAGs, QuickSight, Bedrock. Leadership Principle stories: start with Have Backbone; Disagree and Commit (your weakest in practice runs).

## G) Posting Legitimacy

High confidence: Amazon's own job site, job ID, posted one day ago, posted pay, specific team detail.

## Risk Summary

- Amazon SDE-style coding rounds (big-tech loop flag, -0.5).
- No AWS CDK, IAM, Redshift, Airflow, QuickSight or Bedrock in cv.md.
- Linux shown only in skills.
- On-site in Herndon (commute from Aldie is short).

## Score Evidence

| Dimension | Score | Note |
|---|---|---|
| CV match | 4.0 | All basic qualifications met; AWS-specific tools missing |
| North Star alignment | 4.3 | Rank 2, data center infrastructure ops data and automation |
| Compensation | 4.5 | $99,100 to $160,000 |
| Location | 5.0 | Herndon, Northern Virginia |
| Legitimacy and access | 4.5 | Employer site; sign-in needed |
| Flags | -0.5 | Big-tech coding loop |
| **Global** | **3.9/5** | Apply |

## Machine Summary

company: Amazon | role: System Development Engineer I, Central Infrastructure Analytics Team (CIAT) | score: 3.9 | decision: Apply | location: Herndon, VA (on-site; also Seattle) | pay: $99,100 - $160,000 (Herndon) | job number: 10634707 | closes: not stated | url: https://www.amazon.jobs/en/jobs/10634707/system-development-engineer-i-central-infrastructure-analytics-team-ciat
