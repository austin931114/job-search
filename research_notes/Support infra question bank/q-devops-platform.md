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
| DEV-29 | Explain Kubernetes architecture and the job of each component. | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | [S3](#s3) | browser | k8s |
| DEV-30 | What is a Kubernetes Service for, and how does it differ from a pod? | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | [S3](#s3) | browser | k8s, net-lb |
| DEV-31 | How do you build and manage Docker images efficiently? | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | [S3](#s3) | browser | docker |
| DEV-32 | Linux and Python scripting: automate a deployment, watch processes, troubleshoot from the shell. | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | [S3](#s3) | browser | code-script, linux-cmd |
| DEV-33 | How would you design an Azure DevOps pipeline for a microservices application? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | [S4](#s4) | browser | cicd, cloud-azure, design |
| DEV-34 | How does Terraform state work, and how do you manage it in a team? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | [S4](#s4) | browser | iac |
| DEV-35 | How does Kubernetes handle service discovery and load balancing? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | [S4](#s4) | browser | k8s, net-lb, net-dns |
| DEV-36 | A container starts and exits at once. What steps do you take? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | [S4](#s4) | browser | docker, ts-method |
| DEV-37 | Director round: project ownership, design decisions, and the business impact of your automation. | DevOps engineer | PwC (Bengaluru) | hiring manager | 2025-06 | medium | [S4](#s4) | browser | beh-resume, beh-story |
| DEV-38 | How does AWS fit into a DevOps workflow? What is an image registry? | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | cloud-aws, docker |
| DEV-39 | Walk through the lifecycle of a Docker container, and name Docker's core components. | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | docker |
| DEV-40 | What is LVM and why is it needed? What does load average mean? | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | linux-disk, linux-perf |
| DEV-41 | Git: what does reflog do, and how do revert and reset differ? | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | git |
| DEV-42 | Docker CMD versus ENTRYPOINT. | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | docker |
| DEV-43 | How do you monitor a Kubernetes cluster, and how does Kubernetes load balancing work? | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | k8s, obs, net-lb |
| DEV-44 | Explain Jenkins architecture. | DevOps engineer | Siemens | technical | 2026-10 | medium | [S5](#s5) | browser | cicd |
| DEV-45 | Kubernetes platform basics: OIDC and RBAC, workload identity on AWS, Terraform versus Helm, controller versus operator. | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | [S6](#s6) | browser | k8s, auth, iac |
| DEV-46 | Design a cluster platform: shared versus dedicated clusters, multi-tenancy, quotas, NetworkPolicy, upgrades, Terraform state. Follow-ups: why, what if it fails, how does it scale? | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | [S6](#s6) | browser | k8s, design, iac |
| DEV-47 | Troubleshooting: resource requests and limits, QoS classes, pod eviction, and enforcing resource policies. | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | [S6](#s6) | browser | k8s, ts-method |
| DEV-48 | GitOps scenarios: managing many clusters with Argo CD or Flux, drift, Helm, developer self-service. | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | [S6](#s6) | browser | k8s, cicd, iac |
| DEV-49 | Two coding questions about cloud tasks, in the Power Day coding round. | Senior DevOps engineer | Capital One | coding | 2025-01 | other (Taro) | [S7](#s7) | browser | code-script, cloud-aws |
| DEV-50 | Power Day architecture round and a use case round (topics not given). | Senior DevOps engineer | Capital One | final | 2025-01 | other (Taro) | [S7](#s7) | browser | design |
| DEV-51 | Tell us about a time you had to navigate changing requirements. | Senior DevOps engineer | Capital One (McLean VA) | behavioral | 2025-06 | other (Taro) | [S8](#s8) | browser | beh-story |
| DEV-52 | Power Day case study (business problem with no set prep). | Senior DevOps engineer | Capital One (McLean VA) | panel | 2025-06 | other (Taro) | [S8](#s8) | browser | other:case-interview, cloud-cost |
| DEV-53 | What is your experience with PowerShell scripting and with git? | DevOps engineer | Leidos | technical | 2025-06 | glassdoor | [S9](#s9) | snippet | code-script, git |
| DEV-54 | What interests you most about cloud engineering? | Cloud engineer | Booz Allen Hamilton (Washington DC) | recruiter | 2025-01 | glassdoor | [S10](#s10) | snippet | beh-why |
| DEV-55 | Lots of networking questions, then read a piece of Terraform code and explain it. | Senior cloud engineer | Optum (health) | technical | 2025-10 | glassdoor | [S11](#s11) | snippet | net-ip-subnet, net-routing-nat, iac |
| DEV-56 | How do you manage the lifecycle of a pipeline? | DevOps engineer | Optum (health) | technical | 2026-01 | glassdoor | [S11](#s11) | snippet | cicd |
| DEV-57 | Questions on .NET development and on Ansible. | SRE / DevOps engineer | GEICO | technical | 2024-02 | glassdoor | [S12](#s12) | snippet | config-mgmt, other:dotnet |
| DEV-58 | Explain the tools you use on your current project; scenario questions on Kubernetes, AWS, Python, Jenkins and CI/CD. | DevOps engineer | JPMorgan Chase (Bengaluru) | technical | 2025 (early) | glassdoor | [S13](#s13) | snippet | beh-resume, k8s, cicd, cloud-aws |
| DEV-59 | Expert-level Docker questions, pressed hard by the interviewer. | DevOps engineer | Wells Fargo (Hyderabad) | technical | 2026 | glassdoor | [S13](#s13) | snippet | docker |
| DEV-60 | What does Terraform do in particular situations? Plus observability, Docker image optimization and Kubernetes troubleshooting. | Platform engineer | dunnhumby | technical | 2025-02 | glassdoor | [S14](#s14) | snippet | iac, obs, docker, k8s |
| DEV-61 | Three technical rounds: system design, a basic data structures and algorithms exercise, Kubernetes, Terraform, CI/CD and monitoring; then an executive round. | Platform engineer | HelloFresh | technical | 2025-12 | glassdoor | [S14](#s14) | snippet | design, code-algo, k8s, iac |
| DEV-62 | Deep dive on cloud infrastructure: best practices, Kubernetes, migrations, API gateway; then coding and git questions. | Senior platform engineer | Palo Alto Networks | technical | 2025-12 | glassdoor | [S15](#s15) | snippet | k8s, cloud-aws, api, git, code-algo |
| DEV-63 | Kubernetes deep dive: Cluster Autoscaler and CoreDNS. | Senior DevOps engineer | Palo Alto Networks (Bengaluru) | technical | 2025 | glassdoor | [S15](#s15) | snippet | k8s, net-dns, scale |
| DEV-64 | Kubernetes questions answered with kubectl, Docker questions, and an easy coding screen. | Platform engineer | Capgemini | phone screen | 2024-05 | glassdoor | [S14](#s14) | snippet | k8s, docker, code-algo |
| DEV-65 | Design a Kubernetes platform where users upload their application runtime and it scales to load on its own. | Engineer (platform team) | CoreWeave | technical | 2025-12 | glassdoor | [S14](#s14) | snippet | k8s, design, scale |
| DEV-66 | Coding is required, LeetCode medium to hard, with data structures, plus CI/CD pipeline questions, over three rounds. | Senior DevOps engineer | Meta | coding | 2025-04 | other (Taro) | [S16](#s16) | snippet | code-algo, cicd |
| DEV-67 | How would you automate infrastructure? | SRE / DevOps engineer | TikTok USDS (filed under Apple on Taro) | technical | 2025-11 | other (Taro) | [S17](#s17) | browser | iac, config-mgmt |
| DEV-68 | Many Kubernetes trivia questions. | Senior DevOps engineer | NVIDIA | technical | 2025-08 | other (Taro) | [S17](#s17) | browser | k8s |
| DEV-69 | Self-paced online test of three medium coding tasks (simulation style), before a panel of three engineers. | Network DevOps engineer | Verizon (Ashburn VA) | assessment | 2025-03 | other (Taro) | [S17](#s17) | browser | code-algo |


## 3. Older, not counted

(to fill)

## 4. Counts

(to fill)

## 5. Depth notes

(to fill)

## 6. Process facts

Working notes, gathered so far (each line names its source):
- Capital One, published process: optional automated skills assessment, recruiter phone screen, an hour-long online test for some roles, a 30-minute hiring manager pre-screen, then a virtual Power Day with one or two job fit interviews, behavioral "tell me about a time" interviews and case interviews (mini-case about 30 minutes). Video on throughout. The page does not describe technical rounds. Source: Capital One careers, "What to expect during your Capital One interview" (no date on page; copyright 2026).
- Capital One, Senior DevOps Engineer, McLean VA, 2025-06 (Taro): Power Day of a case study, a behavioral interview and two technical interviews. The candidate found the case study hardest because nothing specific could be prepared.
- Capital One, Senior DevOps Engineer, US, 2025-01 (Taro): Power Day of back-to-back interviews with a one-hour break: coding tech round, behavioral, second technical, use case round, final architecture round. Coding was two cloud-related questions.
- Capital One, DevOps Engineer, Plano TX, 2021-12 (Taro, older): recruiter, a video-proctored coding assessment (4 problems, 1 hour), then a 4-hour Power Day (technical with a senior DevOps engineer, technical with a senior manager, behavioral, case).
- Verizon, Network DevOps Engineer, Ashburn VA, 2025-03 (Taro): three self-paced medium coding tasks online, then a Zoom panel with three engineers, then an in-person round (candidate withdrew).
- NASA (or a contractor; the post says government), DevOps Engineer, 2025-02 (Taro): two rounds about a month apart; candidate called it easy.
- Veeva Systems, DevOps Engineer, 2025-08 (Taro): recruiter screen, then a timed technical test on CodinGame that an entry-level candidate found very hard for the time given.
- Meta, DevOps Engineer, 2025-06 (Taro): recruiter chat, technical screen, full loop.
- TikTok USDS (Taro files it under Apple by mistake; the text names TikTok and USDS), SRE/DevOps Engineer, 2025-11: recruiter screen, one or two technical rounds on infrastructure automation, Linux, networking, observability and reliability scenarios, a panel or manager round on incident management, then a values round.
- Leidos, DevOps engineer (Glassdoor snippet): a 30-minute first round and a 60-minute second round, technical questions but no live coding.
- Navy Federal Credit Union (Glassdoor snippet, Pensacola FL, date not shown in snippet): about four weeks; recruiter screen, hiring manager, then a team panel.
- Booz Allen, cloud engineer (Glassdoor snippet, date not shown): recruiter phone screen on cloud concepts and resume, a STAR video interview with a senior leader, one technical interview with a senior or staff cloud engineer.

(more to add)

## 7. Sources

(to fill)
