# Evaluation: First Stop Health - DevOps Engineer

**Date:** 2026-12-28
**Archetype:** Data, Analytics and Automation (rank 2, systems automation side)
**Score:** 3.6/5
**Decision:** Apply
**Legitimacy:** High Confidence. A detailed, technical posting on the employer's hiring system. The file shows no posting date.
**Work Auth:** not stated
**URL:** https://recruiting.paylocity.com/Recruiting/Jobs/Details/4683947
**Location:** Fully Remote
**Pay:** not posted
**Posted:** not shown
**Posting copy:** jds/243-2026-12-28_first-stop-health_devops-engineer.md
**PDF:** output/243-first-stop-health-devops-cv-yong-nan-chang-2026-12-29.pdf
**Status:** Applied 2026-12-29 (batch 9).

**Apply.** Terraform, containers, CI/CD and scripting are on the CV and the level fits. The posting is AWS and ECS specific, while the CV's platform depth is on Azure and Kubernetes, and no on-call history is stated.

## A) Role Summary

The newest member of a small cloud team that runs containerized services on AWS ECS, Kafka and a Django and Celery application for a virtual care company. Work includes Terraform for AWS, GitHub Actions pipelines, moving off CodePipeline, service health and failed deployment diagnosis, Datadog and CloudWatch, audit controls and a rotating production on-call. It asks for 2 to 4 years in cloud, DevOps, platform or reliability work or equivalent.

## B) Match with CV

| Requirement in the posting's words | Evidence in cv.md | Strength |
|---|---|---|
| "2 to 4 years of experience in cloud, DevOps, platform or site reliability work" | Platform engineering at Volvo Cars; scripting and automation elsewhere | partial |
| "Working knowledge of AWS, including ECS or another container platform, IAM, S3, VPC networking and CloudWatch" | Kubernetes clusters; AWS S3, EC2, SageMaker; no IAM, VPC or CloudWatch detail | partial |
| "Hands-on Terraform ... modules, remote state" | Azure architecture with Terraform for a Spark platform | strong |
| "building CI/CD pipelines, preferably GitHub Actions" | GitHub Actions listed; CI/CD best practices for Aden/Hive | strong |
| "Docker and containerized workloads" | Docker listed; Helm microservices with autoscaling | strong |
| "Solid Git skills ... pull-request review" | Reviewed community pull requests and team code | strong |
| "Scripting in Bash or Python" | Both listed and used | strong |
| "rotating on-call schedule" | No on-call history stated | missing |
| "Kafka", "Datadog", "regulated environment such as healthcare" (nice to have) | No evidence | missing |

Gaps: AWS operations depth, on-call, Kafka, Datadog, compliance controls.

## C) Level and Strategy

Mid level, a fair fit. Present the Volvo Cars platform work as the core: Terraform, Kubernetes, Helm, logging and metrics, Crossplane self-service APIs. Say directly that the AWS work has been narrower than the Azure work and that the concepts carry over. DevOps is not the top of the preference list, so keep it behind support and data roles when slots compete.

## D) Comp

Not posted. Ask for the range early and check that it reaches $80,000. Benefits include a 401(k) match and a phone stipend.

## E) Customization Plan

- Summary: platform and data engineer with Terraform, Kubernetes, Docker, CI/CD and Python.
- Move Platform Engineering at Volvo Cars to the top of that job.
- Name AWS S3, EC2 and SageMaker and the AWS model deployment project.
- Add the CI/CD and pull request review work from Aden.
- List Linux, Bash, GitHub Actions and Helm in skills.

## F) Interview Plan

- Expect a Terraform plan review and a failed deployment scenario on ECS.
- Study ECS task definitions, target group health checks, IAM roles and OIDC from GitHub Actions.
- Prepare one incident story and how it was written up.
- A practical exercise is more likely than a LeetCode round.

## G) Posting Legitimacy

The named tools, migration effort and working rules are too specific to be a template. A contact address is given. Confirm the posting is still open, since no date shows.
