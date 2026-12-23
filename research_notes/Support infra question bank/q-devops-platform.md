# Question bank: DevOps, platform, cloud and cloud operations engineer (2026-12-23)

Status: IN PROGRESS. This file is written in stages so work is not lost. Sections marked "to fill" are not done yet.

Roles covered: DevOps engineer, platform engineer, cloud engineer, cloud infrastructure engineer, cloud operations engineer, build and release engineer. Employers: mid-size companies, banks and credit unions, health tech, government contractors, large tech (not Amazon or AWS as employer).

Method, tags and table format: `00-method.md` in this folder. ID prefix DEV-.

## 1. Scope, search queries and what was blocked

Queries run so far (WebSearch, standard mode):
- Capital One DevOps engineer interview questions glassdoor
- Booz Allen DevOps engineer interview questions
- Navy Federal Credit Union DevOps engineer interview
- Leidos cloud engineer interview questions glassdoor
- platform engineer interview experience 2025
- my DevOps engineer interview experience 2025 questions asked

Blocked or empty:
- Glassdoor review pages return HTTP 403 to WebFetch. Glassdoor rows rely on search snippets.
- Medium (medium.com/@sre-devops-interview) returned HTTP 403 to WebFetch.
- The hashnode mirror of "My DevOps interview experience and questions 2025" (2025-12-21) held only the title, not the article.
- GitLab handbook infrastructure interview page: first 100,000 characters were navigation only; body not yet read.

## 2. Main question table, 2024 to 2026

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| DEV-01 | What do you do on your current project? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | beh-resume |
| DEV-02 | What is VPC peering and how does it work? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | cloud-aws, net-routing-nat |
| DEV-03 | Write Terraform that creates five EC2 instances, each with its own name and instance size. | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | iac, cloud-aws |
| DEV-04 | How do you see the last five users who logged in to a Linux machine? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | linux-cmd |
| DEV-05 | What is a multi-stage Dockerfile? Follow-up: could the second stage serve as the first? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | docker |
| DEV-06 | How does an application inside a private network reach external networks? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | net-routing-nat, cloud-aws |
| DEV-07 | A pod is in CrashLoopBackOff. How do you troubleshoot it? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | k8s, ts-method |
| DEV-08 | What Kubernetes Service types exist, and what is a headless Service? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | k8s, net-lb |
| DEV-09 | Write a Dockerfile for a React application. | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | docker, code-script |
| DEV-10 | One ReplicaSet in the cluster is not working. How do you debug it? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | k8s, ts-method |
| DEV-11 | How do you check CPU usage on a Linux system? | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | linux-perf |
| DEV-12 | Write a CI/CD pipeline that builds a Node.js image and pushes it to Docker Hub; name the stages of CI/CD. | DevOps engineer | Not named | technical | 2025-08 | blog | [S1](#s1) | page | cicd, docker |
| DEV-13 | How would you host a static site and a dynamic site on AWS? Follow-ups: why each differs; could one EC2 site use S3 or Route 53, and which DNS record points at it? | DevOps engineer (junior) | Not named (two interviews) | technical | 2025 | blog | [S2](#s2) | page | cloud-aws, net-dns |
| DEV-14 | In a VPC with one public and two private subnets, do instances need an internet gateway to talk to each other? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cloud-aws, net-ip-subnet, net-routing-nat |
| DEV-15 | Instances sit in two different VPCs. How do they talk? Follow-up: why peering or Transit Gateway instead of an internet or NAT gateway? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cloud-aws, net-routing-nat |
| DEV-16 | Is an EC2 instance public by default? How does it reach the internet, and how do you reach it? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cloud-aws, net-vpn-firewall |
| DEV-17 | What is an IAM role and how do you use one? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cloud-aws, security |
| DEV-18 | Your app must handle millions of requests. How would you build for that? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | scale, design |
| DEV-19 | If Docker exists, why use Kubernetes? Follow-up: what are Pods, Deployments and Services? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | k8s, docker |
| DEV-20 | What is Docker Compose and how does it work? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | docker |
| DEV-21 | Walk through your project's pipeline from git push to deployment. Follow-up: how does Jenkins differ from GitHub Actions? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cicd, beh-resume |
| DEV-22 | A service stopped. Write a script that restarts it, and say how you would schedule that script. | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | code-script, linux-proc |
| DEV-23 | Find the error lines in a log file, first with a shell script, then with Python. | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | code-script, linux-logs |
| DEV-24 | How would you automate AWS tasks with Python? When is shell better than Python? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | code-script, cloud-aws |
| DEV-25 | A server has a public IP. Isn't that insecure? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | security, net-vpn-firewall |
| DEV-26 | Linux: what is the first thing you check on high load, and how do you find zombie processes? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | linux-perf, linux-proc |
| DEV-27 | Kubernetes: liveness versus readiness probes; what happens if the control plane fails; why etcd? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | k8s |
| DEV-28 | CI/CD: how do you handle secrets, run a canary deployment, and roll back? | DevOps engineer (junior) | Not named | technical | 2025 | blog | [S2](#s2) | page | cicd, security |


## 3. Older, not counted

(to fill)

## 4. Counts

(to fill)

## 5. Depth notes

(to fill)

## 6. Process facts

(to fill)

## 7. Sources

(to fill)
