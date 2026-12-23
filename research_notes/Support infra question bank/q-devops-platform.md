# Question bank: DevOps, platform, cloud and cloud operations engineer (2026-12-23)

Roles covered: DevOps engineer, platform engineer, cloud engineer, cloud infrastructure engineer, cloud operations engineer, build and release engineer. Employers: mid-size companies, banks and credit unions, health tech, government contractors and large tech. Amazon and AWS as an employer are left out (another file covers them); AWS as a technology asked by another employer is in.

Method, tags and table format: `00-method.md` in this folder. ID prefix DEV-. Every question is a paraphrase. No online test items, no take-home texts, no names of recruiters or interviewers.

## 1. Scope, search queries and what was blocked

### Queries run (WebSearch, standard mode)
- Capital One DevOps engineer interview questions glassdoor
- Booz Allen DevOps engineer interview questions
- Navy Federal Credit Union DevOps engineer interview
- Leidos cloud engineer interview questions glassdoor
- platform engineer interview experience 2025
- my DevOps engineer interview experience 2025 questions asked
- reddit r/devops interview questions I was asked platform engineer 2025
- geeksforgeeks interview experience DevOps engineer 2025
- Fannie Mae OR "Freddie Mac" DevOps engineer interview questions
- GEICO DevOps engineer interview questions
- Capital One technology interview power day what to expect site:capitalonecareers.com
- dev.to DevOps interview experience questions kubernetes terraform follow-up 2024
- "cloud engineer" interview experience 2025 blog questions asked terraform AWS
- reliabilitywhisperer substack DevOps platform engineer interview experience 2025
- site:reddit.com devops interview "CrashLoopBackOff" asked
- site:reddit.com platform engineer interview questions kubernetes live troubleshooting 2025
- "Capital One" cloud engineer interview 2025 Terraform Kubernetes AWS questions glassdoor
- Alarm.com DevOps engineer interview questions
- Appian cloud engineer OR "site reliability" OR DevOps interview questions glassdoor
- Leidos DevOps engineer interview 2025 questions Kubernetes Terraform
- jointaro interview experience DevOps engineer 2025 Virginia
- Booz Allen cloud engineer interview 2025 glassdoor "technical" questions AWS Terraform
- medium DevOps engineer interview experience bank JPMorgan OR "Wells Fargo" OR "Goldman" OR Visa 2025
- platform engineer interview experience medium 2025 kubernetes terraform rounds
- leetcode discuss DevOps engineer interview experience 2025
- leetcode discuss "cloud engineer" OR "platform engineer" interview experience 2024 2025 kubernetes
- Optum DevOps engineer interview questions glassdoor 2025
- SAIC OR GDIT OR CACI DevOps engineer interview questions glassdoor 2024 2025
- Palo Alto Networks platform engineer interview glassdoor December 2025 Kubernetes API Gateway
- teamblind DevOps engineer interview questions troubleshooting round 2025
- youtube DevOps mock interview 2025 kubernetes terraform real interview
- geeksforgeeks "interview experience" "DevOps" 2024 Walmart OR Oracle OR Cisco OR Deloitte
- prepfully DevOps engineer interview questions Capital One OR "platform engineer"
- "Capital One" "platform engineer" interview RTO RPO AWS glassdoor
- dev.to "DevOps interview" "they asked" OR "questions I was asked" 2026 OR 2024 kubernetes AWS
- "Navy Federal" cloud engineer OR DevOps interview 2025 questions Azure Terraform glassdoor
- "Freddie Mac" DevOps OR "cloud engineer" interview 2024 OR 2025 questions McLean

### Pages read in full
- With WebFetch: one dev.to post, one hashnode post, the GitLab handbook page (as raw markdown from the GitLab repository), Capital One's careers page, Veeam's careers page, the hackajob guide, the techinterview.org post, and one personal blog.
- With the built-in browser (my own tab, closed afterwards): Taro (jointaro.com) experience pages, Medium posts, and one LeetCode Discuss post.

### Blocked or empty
- Glassdoor: WebFetch got HTTP 403. In the built-in browser, the Capital One DevOps page showed a sign-in wall, so I closed the tab. Every Glassdoor row is from search snippets. The search tool sums up its results, so a snippet often gives a date and a question but not which linked review it came from. Where that happened, the source list names the review pages the search returned and says the match is not confirmed.
- Reddit: the built-in browser refused old.reddit.com ("cannot access this site"). The search tool ignores `site:reddit.com`. No Reddit thread was read, so there are no Reddit rows.
- Blind: searches turned up only threads asking for questions (for example, about Meta production engineering troubleshooting rounds), with no answers. No rows.
- LinkedIn: WebFetch got HTTP 999. Many candidate question lists exist only as LinkedIn posts. Not used.
- YouTube: WebFetch returned only navigation, and the built-in browser showed a blank page. No YouTube rows. This is a gap.
- Medium: WebFetch got HTTP 403, but the built-in browser could read the posts.
- Taro and Interview Query: WebFetch got HTTP 429. Taro could be read in the browser. Interview Query was not read (one snippet only).
- 1Point3Acres: the GEICO thread needs a sign-in. Only its summary line was used.
- Not found at all: DevOps or cloud reports for Alarm.com, Appian, Inovalon or GDIT dated 2024 to 2026. Navy Federal and Freddie Mac had only undated or older reports.

### What a reader should know about the evidence
- About half the rows come from Indian candidates at global employers (IBM, PwC, Siemens, JPMorgan, Wells Fargo, Palo Alto Networks). The questions carry over, but the round format may differ in the US.
- The Medium sources S3, S4, S5, S28 and S29 come from one author who sells an interview cheat sheet. S3 to S5 read as first-hand reports, but they are also marketing. S29 says outright that it retells someone else's interview, so it is not counted.
- 29 of the 93 rows (31 percent) come from two blog posts whose authors do not name the employers (S1, S2). Both read as early-career interviews. They give the clearest follow-up chains, but they weigh heavily in the tag counts below.
- Glassdoor snippets for Northern Virginia employers (Capital One, Booz Allen, Leidos, Navy Federal, Freddie Mac) are thin: often one question per review, many dated before 2024.
- A search summary once dated a Capital One report "2025" when the Taro page it came from says December 2021 (see O-01). Snippet dates were kept only when the snippet itself stated a date.

## 2. Main question table, 2024 to 2026

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| DEV-01 | What do you do on your current project? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | beh-resume |
| DEV-02 | What is VPC peering and how does it work? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | cloud-aws, net-routing-nat |
| DEV-03 | Write Terraform that creates five EC2 instances, each with its own name and instance size. | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | iac, cloud-aws |
| DEV-04 | How do you see the last five users who logged in to a Linux machine? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | linux-cmd |
| DEV-05 | What is a multi-stage Dockerfile? Follow-up: could the second stage serve as the first? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | docker |
| DEV-06 | How does an application in a private network reach external networks? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | net-routing-nat, cloud-aws |
| DEV-07 | A pod is in CrashLoopBackOff. How do you troubleshoot it? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | k8s, ts-method |
| DEV-08 | What Kubernetes Service types exist, and what is a headless Service? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | k8s, net-lb |
| DEV-09 | Write a Dockerfile for a React application. | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | docker, code-script |
| DEV-10 | One ReplicaSet in the cluster is not working. How do you debug it? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | k8s, ts-method |
| DEV-11 | How do you check CPU usage on a Linux system? | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | linux-perf |
| DEV-12 | Write a pipeline that builds a Node.js image and pushes it to Docker Hub; name the stages of CI/CD. | DevOps engineer | Not named | technical | 2025-08 | blog | S1 | page | cicd, docker |
| DEV-13 | How would you host a static site and a dynamic site on AWS? Follow-ups: why they differ; could one EC2 site use S3 or Route 53, and which DNS record points at it? | DevOps engineer (junior) | Not named (two interviews) | technical | 2025 | blog | S2 | page | cloud-aws, net-dns |
| DEV-14 | In a VPC with one public and two private subnets, do instances need an internet gateway to talk to each other? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cloud-aws, net-ip-subnet, net-routing-nat |
| DEV-15 | Instances sit in two different VPCs. How do they talk? Follow-up: why peering or Transit Gateway rather than an internet or NAT gateway? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cloud-aws, net-routing-nat |
| DEV-16 | Is an EC2 instance public by default? How does it reach the internet, and how do you reach it? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cloud-aws, net-vpn-firewall |
| DEV-17 | What is an IAM role and how do you use one? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cloud-aws, security |
| DEV-18 | Your app must handle millions of requests. How would you build for that? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | scale, design |
| DEV-19 | If Docker exists, why use Kubernetes? Follow-up: what are Pods, Deployments and Services? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | k8s, docker |
| DEV-20 | What is Docker Compose and how does it work? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | docker |
| DEV-21 | Walk through your project's pipeline from git push to deployment. Follow-up: how does Jenkins differ from GitHub Actions? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cicd, beh-resume |
| DEV-22 | A service stopped. Write a script that restarts it, and say how you would schedule that script. | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | code-script, linux-proc |
| DEV-23 | Find the error lines in a log file, first with a shell script, then with Python. | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | code-script, linux-logs |
| DEV-24 | How would you automate AWS tasks with Python? When is shell better than Python? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | code-script, cloud-aws |
| DEV-25 | A server has a public IP. Isn't that insecure? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | security, net-vpn-firewall |
| DEV-26 | On a Linux server with high load, what do you check first? How do you find zombie processes? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | linux-perf, linux-proc |
| DEV-27 | Kubernetes: liveness versus readiness probes; what happens if the control plane fails; why etcd? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | k8s |
| DEV-28 | In CI/CD, how do you handle secrets, run a canary deployment, and roll back? | DevOps engineer (junior) | Not named | technical | 2025 | blog | S2 | page | cicd, security |
| DEV-29 | Why did you choose DevOps? What are your strengths and weaknesses? | DevOps engineer (junior) | Not named | recruiter | 2025 | blog | S2 | page | beh-why |
| DEV-30 | Explain Kubernetes architecture and the job of each component. | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | S3 | browser | k8s |
| DEV-31 | What is a Kubernetes Service for, and how does it differ from a pod? | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | S3 | browser | k8s, net-lb |
| DEV-32 | How do you build and manage Docker images efficiently? | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | S3 | browser | docker |
| DEV-33 | Shell and Python scripting: automate a deployment, watch processes, troubleshoot from the command line. | DevOps engineer | IBM (Bengaluru) | technical | 2025-10 | medium | S3 | browser | code-script, linux-cmd |
| DEV-34 | How would you design an Azure DevOps pipeline for a microservices application? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | S4 | browser | cicd, cloud-azure, design |
| DEV-35 | How does Terraform state work, and how do you manage it in a team? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | S4 | browser | iac |
| DEV-36 | How does Kubernetes handle service discovery and load balancing? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | S4 | browser | k8s, net-lb, net-dns |
| DEV-37 | A container starts and exits at once. What steps do you take? | DevOps engineer | PwC (Bengaluru) | technical | 2025-06 | medium | S4 | browser | docker, ts-method |
| DEV-38 | Director round: project ownership, design decisions, and the business impact of your automation. | DevOps engineer | PwC (Bengaluru) | hiring manager | 2025-06 | medium | S4 | browser | beh-resume, beh-story |
| DEV-39 | How does AWS fit into a DevOps workflow? What is an image registry? | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | cloud-aws, docker |
| DEV-40 | Walk through the lifecycle of a Docker container, and name Docker's core components. | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | docker |
| DEV-41 | What is LVM and why is it needed? What does load average mean? | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | linux-disk, linux-perf |
| DEV-42 | Git: how do you delete a branch, what does reflog do, and how do revert and reset differ? | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | git |
| DEV-43 | Docker CMD versus ENTRYPOINT. | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | docker |
| DEV-44 | How do you monitor a Kubernetes cluster, and how does Kubernetes load balancing work? | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | k8s, obs, net-lb |
| DEV-45 | Explain Jenkins architecture. | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | cicd |
| DEV-46 | What is continuous testing? | DevOps engineer | Siemens | technical | 2026-10 | medium | S5 | browser | cicd |
| DEV-47 | Tell me about yourself. Why do you want to join this company? | DevOps engineer | Siemens | behavioral | 2026-10 | medium | S5 | browser | beh-resume, beh-why |
| DEV-48 | Kubernetes platform basics: OIDC and RBAC, workload identity on AWS, Terraform versus Helm, controller versus operator, Vault. | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | S6 | browser | k8s, auth, iac |
| DEV-49 | Design a cluster platform: shared versus dedicated clusters, multi-tenancy, quotas, NetworkPolicy, upgrades, Terraform state. Follow-ups: why this design, what if it fails, how does it scale? | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | S6 | browser | k8s, design, iac |
| DEV-50 | Troubleshooting round: resource requests and limits, QoS classes, pod eviction, enforcing resource policies. | Platform engineer (10 years) | NVIDIA | hands-on | 2026-10 | leetcode | S6 | browser | k8s, ts-method |
| DEV-51 | GitOps scenarios: many clusters under Argo CD or Flux, drift, Helm, developer self-service, platform standards. | Platform engineer (10 years) | NVIDIA | technical | 2026-10 | leetcode | S6 | browser | k8s, cicd, iac |
| DEV-52 | Two coding questions about cloud tasks, in the Power Day coding round. | Senior DevOps engineer | Capital One | coding | 2025-01 | other | S7 | browser | code-script, cloud-aws |
| DEV-53 | Tell us about a time you had to navigate changing requirements. | Senior DevOps engineer | Capital One (McLean VA) | behavioral | 2025-06 | other | S8 | browser | beh-story |
| DEV-54 | What are RPO and RTO? (In a loop the candidate says leaned on SRE topics and past experience.) | Platform engineer | Capital One | hiring manager | 2025-09 | glassdoor | S23 | snippet | other:disaster-recovery, sre-slo |
| DEV-55 | What is your experience with PowerShell scripting and with git? | DevOps engineer | Leidos | technical | 2025-06 | glassdoor | S9 | snippet | code-script, git |
| DEV-56 | What interests you most about cloud engineering? | Cloud engineer | Booz Allen Hamilton (Washington DC) | recruiter | 2025-01 | glassdoor | S10 | snippet | beh-why |
| DEV-57 | Many networking questions, then read a piece of Terraform code and explain it; a second, deeper hour followed. | Senior cloud engineer | Optum (health) | technical | 2025-10 | glassdoor | S11 | snippet | net-ip-subnet, net-routing-nat, iac |
| DEV-58 | How do you manage the lifecycle of a pipeline? | DevOps engineer | Optum (health) | technical | 2026-01 | glassdoor | S11 | snippet | cicd |
| DEV-59 | Questions on .NET development and on Ansible. | SRE / DevOps engineer | GEICO | technical | 2024-02 | glassdoor | S12 | snippet | config-mgmt, other:dotnet |
| DEV-60 | Explain the tools on your current project; then scenario questions on Kubernetes, AWS, Python, Jenkins and CI/CD. | DevOps engineer | JPMorgan Chase (Bengaluru) | technical | 2025 (early) | glassdoor | S13 | snippet | beh-resume, k8s, cicd, cloud-aws |
| DEV-61 | Expert-level Docker questions, pressed hard. | DevOps engineer | Wells Fargo (Hyderabad) | technical | 2026 | glassdoor | S13 | snippet | docker |
| DEV-62 | What does Terraform do in particular situations? Also observability, Docker image optimization and Kubernetes troubleshooting. | Platform engineer | dunnhumby | technical | 2025-02 | glassdoor | S14 | snippet | iac, obs, docker, k8s |
| DEV-63 | A basic data structures and algorithms exercise and a system design round, beside Kubernetes, Terraform, CI/CD and monitoring questions. | Platform engineer | HelloFresh | technical | 2025-12 | glassdoor | S14 | snippet | code-algo, design, k8s, iac |
| DEV-64 | Cloud infrastructure deep dive: best practices, Kubernetes, migrations, API gateway; then coding and git questions. | Senior platform engineer | Palo Alto Networks | technical | 2025-12 | glassdoor | S15 | snippet | k8s, api, git, code-algo |
| DEV-65 | Kubernetes deep dive on the Cluster Autoscaler and CoreDNS. | Senior DevOps engineer | Palo Alto Networks (Bengaluru) | technical | 2025 | glassdoor | S15 | snippet | k8s, net-dns, scale |
| DEV-66 | Kubernetes questions answered with kubectl, Docker questions, and an easy coding screen. | Platform engineer | Capgemini | phone screen | 2024-05 | glassdoor | S14 | snippet | k8s, docker, code-algo |
| DEV-67 | Design a Kubernetes platform where users upload their application runtime and it scales to load by itself. | Engineer (platform) | CoreWeave | technical | 2025-12 | glassdoor | S14 | snippet | k8s, design, scale |
| DEV-68 | Coding at LeetCode medium to hard (data structures) plus CI/CD pipeline questions, over three rounds. | Senior DevOps engineer | Meta | coding | 2025-04 | other | S16 | snippet | code-algo, cicd |
| DEV-69 | How would you automate infrastructure? (Low confidence: the post reads like expectations.) | SRE / DevOps engineer | TikTok USDS (filed under Apple on Taro) | technical | 2025-11 | other | S17 | browser | iac, config-mgmt |
| DEV-70 | Online test before the panel: three self-paced medium coding tasks (simulation style). | Network DevOps engineer | Verizon (Ashburn VA) | assessment | 2025-03 | other | S19 | browser | code-algo |
| DEV-71 | Why do you want to work for Veeva? (After a timed CodinGame test.) | DevOps engineer | Veeva Systems | recruiter | 2025-08 | other | S21 | browser | beh-why |
| DEV-72 | What is your biggest weakness? | DevOps engineer | NASA (government) | behavioral | 2025-02 | other | S20 | browser | other:weakness |
| DEV-73 | Please tell me about yourself. | DevOps engineer | Meta | recruiter | 2025-06 | other | S22 | browser | beh-resume |
| DEV-74 | First round: your experience, then Kubernetes, Docker and security questions. | DevOps engineer | Walmart | phone screen | 2024 | glassdoor | S31 | snippet | beh-resume, k8s, docker, security |
| DEV-75 | General Kubernetes and Python questions plus a test; Scrum and your own contribution. | Platform engineer | Svitla Systems (client interviews) | technical | 2025-12 | glassdoor | S14 | snippet | k8s, code-script, beh-resume |
| DEV-76 | First technical round on your project experience, with in-depth follow-ups. | Senior DevOps engineer | Oracle | technical | 2024-11 | glassdoor | S31 | snippet | beh-resume |
| DEV-77 | A pod is in CrashLoopBackOff. Follow-up: what if its logs show nothing? | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | k8s, ts-method |
| DEV-78 | A deployment succeeds but the service returns 500 errors. Triage it. | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | k8s, net-http, ts-method |
| DEV-79 | Traffic doubles overnight and pods will not scale. What do you check? | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | k8s, scale, ts-method |
| DEV-80 | A pipeline has become five times slower. How do you find out why? | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | cicd, ts-method |
| DEV-81 | A pod works on your machine but fails in the cluster. Why? | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | k8s, docker, ts-method |
| DEV-82 | A node's CPU is at 100 percent. Walk through it. | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | linux-perf, k8s |
| DEV-83 | Short scripts: count errors in logs, check a service and restart it on failure, find the largest files. | DevOps engineer (guide) | Vendor guide | coding | 2025 | vendor | S24 | page | code-script, linux-logs |
| DEV-84 | Design alerting that does not drown the team in noise. | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | obs |
| DEV-85 | How would you structure Terraform for a large system? | DevOps engineer (guide) | Vendor guide | technical | 2025 | vendor | S24 | page | iac |
| DEV-86 | CrashLoopBackOff chain: describe the pod, read last state and exit code (137 versus 1), then pull logs with --previous. | Kubernetes roles (guide) | Prep site | technical | 2026-08 | vendor | S25 | page | k8s, ts-method |
| DEV-87 | A liveness probe with a short timeout causes a crash loop while app logs look clean. Why, and the fix? | Kubernetes roles (guide) | Prep site | technical | 2026-08 | vendor | S25 | page | k8s |
| DEV-88 | A StatefulSet pod sits on a NotReady node. What happens to it? | Kubernetes roles (guide) | Prep site | technical | 2026-08 | vendor | S25 | page | k8s |
| DEV-89 | How does traffic reach a pod through ClusterIP, NodePort and LoadBalancer? Follow-ups: how a Service name resolves in DNS; what Ingress adds. | Kubernetes roles (guide) | Prep site | technical | 2026-08 | vendor | S25 | page | k8s, net-dns, net-lb |
| DEV-90 | What happens when a memory limit is exceeded versus a CPU limit? Which pods are evicted first under node pressure? | Kubernetes roles (guide) | Prep site | technical | 2026-08 | vendor | S25 | page | k8s |
| DEV-91 | Design a Terraform repository for a multi-region data pipeline on AWS, modular and scalable. | DevOps engineer (guide) | Capital One (vendor guide) | technical | 2026 | vendor | S26 | snippet | iac, cloud-aws, design |
| DEV-92 | When do you use a Kubernetes Deployment and when a StatefulSet? | DevOps engineer (guide) | Capital One (vendor guide) | technical | 2026 | vendor | S26 | snippet | k8s |
| DEV-93 | Tell me about persuading a team to adopt a DevOps tool or practice; how do you build security into CI/CD? | DevOps engineer (guide) | Fannie Mae (vendor guide) | behavioral | 2026 | vendor | S27 | snippet | beh-story, cicd, security |

## 3. Older or undated, not counted

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| O-01 | AWS concepts at basic to intermediate level, Terraform, Kubernetes, and questions from the resume. | DevOps engineer | Capital One (Plano TX) | technical | 2021-12 | other | S30 | browser | cloud-aws, iac, k8s, beh-resume |
| O-02 | Case: design a cloud solution, work out its cost, and say which option is better. | DevOps engineer | Capital One (Plano TX) | panel | 2021-12 | other | S30 | browser | design, cloud-cost, other:case-interview |
| O-03 | A conflict at work; how you prioritize your workload. | DevOps engineer | Capital One (Plano TX) | behavioral | 2021-12 | other | S30 | browser | beh-story, cust-priority |
| O-04 | What do you do with Terraform? (30 minutes on Docker, Jenkins, Snowflake and Terraform.) | DevOps engineer | Capital One | technical | 2022-01 | other | S30 | browser | iac, docker, cicd |
| O-05 | Recruiter: past work, projects, what you know of the company, relocation, pay target. | DevOps engineer | Capital One (Norwalk CT) | recruiter | 2021-08 | other | S30 | browser | beh-resume, beh-why |
| O-06 | Whiteboard algorithm problems; then why you left past roles and DevOps challenges you solved. | DevOps engineer | Microsoft (London) | coding | 2019-03 (posted 2025-09) | medium | S28 | browser | code-algo, beh-story |
| O-07 | Automating the data platform, AWS, and CI/CD processes. | DevOps team lead | Freddie Mac (McLean VA) | technical | 2022-12 | glassdoor | S32 | snippet | cicd, cloud-aws |
| O-08 | Terraform, CloudFormation and CloudWatch monitoring. | DevOps engineer | Booz Allen Hamilton (Minneapolis) | technical | 2023-06 | glassdoor | S10 | snippet | iac, obs, cloud-aws |
| U-01 | What are the main Terraform workflow commands? | Cloud engineer | Booz Allen Hamilton | technical | not shown | glassdoor | S10 | snippet | iac |
| U-02 | Explain git branching and merging. What is a merge conflict? | Engineer | Leidos | technical | not shown | glassdoor | S9 | snippet | git |
| U-03 | A customer wants to move on-premises apps to the cloud. What is one of the first things to consider? | Senior cloud engineer | Leidos | technical | not shown (2022 to 2026 range) | glassdoor | S9 | snippet | cloud-aws, design |
| U-04 | Describe your experience with native cloud security services. | Cloud security engineer | Leidos | technical | not shown | glassdoor | S9 | snippet | security |
| U-05 | How do you shrink a Docker image? RDS versus S3, and when to use each. Explain CI/CD and Kubernetes. | DevOps engineer | Optum (health) | technical | not shown (2024 to 2026 per search) | glassdoor | S11 | snippet | docker, cloud-aws, cicd, k8s |
| U-06 | Your experience with Azure DevOps Boards, and how familiar you are with SAFe. | Engineer (role not shown) | Navy Federal Credit Union (Pensacola FL) | panel | not shown | glassdoor | S33 | snippet | cloud-azure, other:agile |
| U-07 | Explain how you would troubleshoot a pod stuck in CrashLoopBackOff. | DevOps engineer | Not shown | technical | not shown | glassdoor | S14 | snippet | k8s, ts-method |
| U-08 | Secondhand, lead level: Terraform remote state backend times out; HPA will not scale with CPU above 80 percent; NAT cost jumps with no change; 504s while the load balancer looks healthy. | DevOps lead | Netflix (retold, not first-hand) | technical | posted 2025-09 | medium | S29 | browser | iac, k8s, cloud-cost, net-http |

## 4. Counts (main table, DEV-01 to DEV-93)

Counted with a script over the table rows. 93 rows, all dated 2024 to 2026: 76 from candidates or employers' own reports, 17 from vendors (18 percent, under the one-third limit).

By source type: blog 29, medium 18, glassdoor 17, vendor 17, other (Taro, jointaro.com) 8, leetcode 4. Reddit, Blind, YouTube and employer pages: 0 rows. Employer pages gave process facts only (section 6).

By year: 2024: 4, 2025: 66, 2026: 23.

By round: technical 76, recruiter 4, behavioral 4, coding 3, hiring manager 2, phone screen 2, hands-on 1, assessment 1. Most reports do not split their technical questions by round, so "technical" also covers phone screens and onsite rounds.

By employer:
- Not named (two candidate blogs, S1 and S2): 29
- Vendor or prep site, no employer: 14
- Siemens 9; PwC 5; IBM 4; NVIDIA 4
- Capital One 3 candidate rows, plus 2 rows from a vendor guide about Capital One
- Optum (health) 2; Meta 2; Palo Alto Networks 2
- 1 each: Leidos, Booz Allen Hamilton, GEICO, JPMorgan Chase, Wells Fargo, dunnhumby, HelloFresh, Capgemini, CoreWeave, TikTok USDS, Verizon, Veeva Systems, NASA, Walmart, Svitla Systems, Oracle; plus 1 vendor-guide row about Fannie Mae
- Employers based in the Northern Virginia and DC area: Capital One, Booz Allen Hamilton, Leidos, GEICO, plus Verizon (an Ashburn VA interview): 7 candidate rows. Only two of them say the interview was in the area (Capital One McLean, Verizon Ashburn) and one says Washington DC (Booz Allen). Banks and credit unions: Capital One, JPMorgan Chase, Wells Fargo: 5 candidate rows. Health tech: Optum: 2. Government: NASA 1, plus the contractors Leidos and Booz Allen.

By topic tag (a row can carry several tags):

| Tag | Rows |
|---|---|
| k8s | 33 |
| docker | 15 |
| cloud-aws | 13 |
| cicd | 12 |
| iac | 11 |
| ts-method | 10 |
| beh-resume | 9 |
| code-script | 9 |
| design | 6 |
| net-routing-nat | 5 |
| net-lb | 5 |
| security | 5 |
| code-algo | 5 |
| linux-perf | 4 |
| net-dns | 4 |
| scale | 4 |
| beh-why | 4 |
| beh-story | 3 |
| git | 3 |
| obs | 3 |
| linux-cmd, net-ip-subnet, net-vpn-firewall, linux-proc, linux-logs, config-mgmt | 2 each |
| cloud-azure, linux-disk, auth, sre-slo, api, net-http, other:disaster-recovery, other:dotnet, other:weakness | 1 each |

Tags with no rows: cloud-gcp, cloud-cost (only in the older table), db-sql, db-trouble, incident, ai. Incident handling turns up only in process descriptions (TikTok USDS panel on incident management; GitLab lists on-call in what it screens for), not as a reported question.

## 5. Depth notes

The 8 most frequent tags: k8s, docker, cloud-aws, cicd, iac, ts-method, beh-resume and code-script. "Depth" below counts the levels a chain went in the report (level 1 is the opening question).

### k8s (33 rows)
- Opening forms seen: explain the architecture and each component (DEV-30); Service types and headless Services (DEV-08); why Kubernetes if you have Docker (DEV-19); Service versus pod (DEV-31); how service discovery and load balancing work (DEV-36); how to monitor a cluster (DEV-44).
- CrashLoopBackOff is the most repeated named failure: DEV-07 (2025 blog), U-07 (Glassdoor, undated), DEV-77 and DEV-86 (vendors). The candidate reports record only the opening. The vendor chains go further:
  - Level 2: what if the logs show nothing (DEV-77, hackajob).
  - Level 2 and 3 (DEV-86, techinterview.org): run describe on the pod and read the last state and exit code; 137 suggests an out-of-memory kill, 1 or 2 an app start-up error; then `kubectl logs --previous`. On the "empty logs" follow-up, this source says the running container's logs during backoff are empty or misleading, which is why you read the previous container's.
  - Level 4 (DEV-87): a liveness probe with too short a timeout keeps killing a healthy app, so the app logs look clean.
- Related chains in the same vendor source: memory limit versus CPU limit, then eviction order under node pressure (BestEffort first, then Burstable, Guaranteed last) (DEV-90); traffic through ClusterIP, NodePort and LoadBalancer, then how the Service name resolves in DNS, then what an Ingress adds (DEV-89).
- Platform level (NVIDIA, 2026-10, DEV-48 to DEV-51): five rounds. The author says most questions had the follow-ups "why this design", "what if it fails" and "how would you scale it". Topics reached multi-tenancy, quotas, NetworkPolicy, QoS classes and pod eviction. One commenter (not the candidate) suggests the next follow-up would be control plane fairness between tenants. That comment also advertises an AI mock interview service, so treat it as opinion.
- Depth by level, as the reports show it: early-career reports (S1, S2, IBM, Siemens) stay at definitions, with at most one follow-up. Mid-level reports (PwC, dunnhumby, Palo Alto) go to a named failure (container exits at once, Cluster Autoscaler, CoreDNS). Platform reports (NVIDIA, CoreWeave) go to multi-tenant design with failure and scale follow-ups.

### docker (15 rows)
- Definitions: image versus container, VM versus container, Docker Compose (DEV-19, DEV-20); core components and container lifecycle, image registry (DEV-39, DEV-40); CMD versus ENTRYPOINT (DEV-43).
- Hands-on: write a Dockerfile for a React app (DEV-09); multi-stage builds, with the follow-up "could the second stage serve as the first?" (DEV-05, depth 2); build images efficiently (DEV-32); image optimization (DEV-62); shrink an image (U-05, undated).
- Troubleshooting: a container starts and exits at once (DEV-37); works locally but fails in the cluster (DEV-81, vendor).
- One 2026 Wells Fargo report says the interviewer pressed on "expert-level" Docker questions (DEV-61) but gives no examples. Depth beyond 2 levels is not shown in any first-hand report.

### cloud-aws (13 rows)
- The deepest chain in the whole set is the junior AWS networking chain in S2 (2025), five levels:
  1. Host a static and a dynamic site on AWS (DEV-13).
  2. Why they differ; can S3 or Route 53 serve a site on one EC2 instance, and which DNS record points at it.
  3. In a VPC with one public and two private subnets, do instances need an internet gateway to talk to each other? (DEV-14)
  4. Instances in two different VPCs: how do they talk, and why peering or Transit Gateway rather than an internet or NAT gateway? (DEV-15)
  5. Is an EC2 instance public by default, and how do you reach it? (DEV-16)
- S1 asks VPC peering and how a private app reaches the internet (DEV-02, DEV-06). Optum's 2025 senior cloud round opened with "lots of networking" (DEV-57).
- Capital One: in 2021, AWS at "basic to intermediate" level (O-01); in 2025, "what are RPO and RTO" (DEV-54). An undated Interview Query snippet says the Capital One cloud and platform round leaned on cloud trivia and low-level system design (S36).
- Inference: in these reports, AWS follow-ups go into VPC networking (subnets, routes, gateways) rather than into service catalog trivia.

### cicd (12 rows)
- Walk-through form: from git push to deployment in your project, then Jenkins versus GitHub Actions (DEV-21, depth 2); stages of CI/CD (DEV-12); Jenkins architecture (DEV-45); continuous testing (DEV-46); lifecycle of a pipeline (DEV-58, Optum 2026).
- Write or design form: write a pipeline that builds an image and pushes it to a registry (DEV-12); design an Azure DevOps pipeline for microservices (DEV-34, PwC); the hackajob guide gives the same design prompt.
- Safety follow-ups: secrets, canary deployment, rollback (DEV-28); security in CI/CD for a regulated lender (DEV-93, vendor guide about Fannie Mae).
- Troubleshooting: a pipeline became five times slower (DEV-80, vendor).
- An older Capital One Lead DevOps report (2023, Taro, seen only as a search summary) mentions in-depth questions on git and building pipelines.

### iac (11 rows)
- Write Terraform: five EC2 instances with different names and sizes (DEV-03). Inference: this tests looping over a map (count or for_each), though the post does not say so.
- Terraform state is the most common follow-up target: how state works and how a team manages it (DEV-35, PwC); state in a platform design round (DEV-49, NVIDIA); a remote state backend that times out (U-08, secondhand, not counted).
- Read and predict: read a piece of Terraform code and explain it (DEV-57, Optum 2025); "what Terraform does in particular situations" (DEV-62, dunnhumby 2025).
- Comparison: Terraform versus Helm (DEV-48).
- Design: structure Terraform for a large system (DEV-85, vendor); a multi-region Terraform repository for a data pipeline (DEV-91, vendor guide about Capital One).
- Ansible appears once (GEICO 2024, DEV-59), with no detail.

### ts-method (10 rows)
- Named-failure prompts: CrashLoopBackOff (DEV-07, DEV-77, DEV-86); a ReplicaSet not working (DEV-10); a container that exits at once (DEV-37); a NVIDIA troubleshooting round on resource limits and eviction (DEV-50); vendor scenarios: 500 errors after a good deploy, pods that will not scale when traffic doubles, a pipeline five times slower, a pod that fails only in the cluster (DEV-78 to DEV-81).
- No first-hand report in this set describes a live broken-system exercise for a DevOps or platform role. GitLab says its 90-minute technical interview may come with about an hour of preparation work and varies by team (E2). Veeam's architecture round includes following a script, spotting improvements and troubleshooting with Docker, environment variables and SSH (E3).
- Hiring-side view: a 2025 post quotes an unnamed hiring manager saying that candidates fast and fluent at the Linux command line and debugging almost always reach the next round (S37). The hackajob guide claims interviewers weigh reasoning over the final answer in troubleshooting (vendor claim, not tested).

### beh-resume (9 rows)
- "What do you do on your project" opens many technical rounds (DEV-01, DEV-60) and recruiter calls (DEV-73, DEV-47).
- Depth comes in the project walk-through: Oracle's first technical round was on project experience with in-depth questions (DEV-76); PwC's director round asked about ownership, design decisions and the business impact of automation (DEV-38); Svitla's client rounds asked about your own contribution (DEV-75).
- For a candidate with Python, SQL, data pipeline, Terraform and Docker experience, the reports suggest preparing one project told at three depths: what it does, why you built it that way, and what you would change. (Inference.)

### code-script (9 rows)
- Small practical scripts are the common form: find error lines in a log with shell, then with Python (DEV-23); a script that restarts a stopped service, then how to schedule it with cron (DEV-22); automate AWS with Python and say when shell is better (DEV-24); Linux and Python scripting for deployments and process checks (DEV-33, IBM); PowerShell (DEV-55, Leidos 2025; PwC round 1); two cloud-related coding questions at Capital One (DEV-52, 2025).
- Employer description (Veeam, E3): a 60-minute session to build a small tool that automates an infrastructure or developer task, in JavaScript, Python or Go, scored on design, code quality, reliability, testing and communication. Its first step is a 15 to 30 minute multiple-choice check on Bash, PowerShell, Terraform and git.
- Algorithm-style coding (code-algo, 5 rows) also appears, mostly at large tech and banks: Meta at LeetCode medium to hard (DEV-68); Verizon's three self-paced medium tasks (DEV-70); a basic data structures exercise at HelloFresh (DEV-63); an easy screen at Capgemini (DEV-66); coding and git at Palo Alto Networks (DEV-64). Capital One DevOps candidates reported a video-proctored test of 4 problems in 1 hour (2021, O-01's source); search summaries describe its problems as arrays and hashmaps at easy to hard levels. Veeva used a timed CodinGame test (DEV-71). A 2019 Microsoft DevOps loop was pure whiteboard algorithms (O-06).

## 6. Process facts

### Published by employers
- **Capital One** (E1, no date on page, copyright 2026): an optional automated skills assessment, a recruiter phone screen, an hour-long online test for some roles, a 30-minute hiring manager pre-screen, then a virtual Power Day. The Power Day has one or two job fit interviews, behavioral "tell me about a time" interviews, and case interviews (a mini-case runs about 30 minutes). Video is on throughout. The page does not describe technical rounds.
- **GitLab, Infrastructure** (E2, handbook page read as raw markdown on 2026-12-23): recruiter screen 30 minutes, with a few possible technical questions; technical interview 90 minutes with an Infrastructure team member, format varies by team, may come with about an hour of preparation work and needs a GitLab account; hiring manager 60 minutes, behavioral and scenario, STAR answers suggested; peer interview 60 minutes; leadership interview; three references. Feedback typically within three business days. The resume should show Linux administration, CI/CD, Ruby or Go scripting, monitoring, cloud and containers, and on-call.
- **Veeam, Platform Engineer** (E3, no date, copyright 2026): (1) technical assessment, 15 to 30 minutes, multiple choice on Bash, PowerShell, Terraform and git, on CoderPad; (2) talent acquisition screen, 30 to 35 minutes; (3) hiring manager, 45 to 60 minutes, with some technical questions; (4) coding session, 60 minutes: build a small tool or script that automates an infrastructure or developer task (JavaScript, Python or Go); (5) cloud architecture design and Kubernetes, 60 minutes on a whiteboard, Azure-focused but adaptable to AWS or GCP, plus following and debugging a script (Docker, environment variables, SSH); (6) system design, 60 minutes: tradeoffs of cost, simplicity and scale, IaC and CI/CD basics, security, monitoring, rollback, caching, replication, failure handling.

### Reported by candidates (Northern Virginia, DC and nearby employers)
- **Capital One, Senior DevOps Engineer, McLean VA, 2025-06** (S8, Taro, read): Power Day of a case study, a behavioral interview and two technical interviews. The candidate found the case study hardest because nothing specific could be prepared.
- **Capital One, Senior DevOps Engineer, US, 2025-01** (S7, Taro, read): back-to-back Power Day with a one-hour break: coding tech round, behavioral, second technical, use case round, final architecture round. The coding was two cloud-related questions.
- **Capital One, Platform Engineer, 2025-09** (S23, Glassdoor snippet): the posting described platform engineering but the interview was framed as SRE; two fit interviews mostly on SRE topics and past experience; the posting asked for 2+ years of AWS.
- **Capital One, DevOps Engineer, Plano TX, 2021-12** (S30, Taro, read; older): recruiter, a video-proctored coding test (4 problems, 1 hour), then a 4-hour Power Day: technical with a senior DevOps engineer, technical with a senior manager, behavioral, case.
- **Capital One, undated** (S35, Levels.fyi thread, read): a candidate was told to expect 2 technical, 1 behavioral and 1 case interview, and that the case would have a technical part for DevOps. (S36, Interview Query, snippet only: a 90-minute CodeSignal assessment for Cloud and Platform Engineer.)
- **Verizon, Network DevOps Engineer, Ashburn VA, 2025-03** (S19, Taro, read): three self-paced medium coding tasks online, then a Zoom panel with three engineers, then an in-person round (the candidate withdrew).
- **Leidos, DevOps engineer** (S9, Glassdoor snippet, date not shown): a 30-minute first round and a 60-minute second round, technical questions but no live coding.
- **Booz Allen Hamilton, cloud engineer** (S10, Glassdoor snippet, date not shown): recruiter phone screen on cloud concepts and the resume, a STAR video interview with a senior leader, and one technical interview with a senior or staff cloud engineer.
- **Navy Federal Credit Union** (S33, Glassdoor snippet, Pensacola FL, date not shown): about four weeks; recruiter screen, an in-depth hiring manager interview, then a team panel.
- **Freddie Mac, DevOps Team Lead, McLean VA, 2022-12** (S32, Glassdoor snippet; older): about three months, starting with a 30-minute hiring manager call.
- **GEICO, Engineer II, 2024-04 to 2024-06** (S34, 1Point3Acres summary line only): a coding round, an Azure and DevOps round, a behavioral round and a system design round; marked as passed.
- **SAIC** (S38, Glassdoor snippet, date not shown): a first round that was a conversation with an AI about problem solving and scenarios.
- **Nioya Tech, Virginia, DevOps Engineer, 2025-03** (S39, Glassdoor snippet): phone screen, then a technical interview with the DevOps team.
- **NASA (government), DevOps Engineer, 2025-02** (S20, Taro, read): two rounds about a month apart; the candidate called it easy.

### Reported by candidates (other employers)
- **PwC, Bengaluru, 2025-06** (S4): three rounds within a week. Technical 1: Azure services, Azure DevOps pipelines, Terraform basics, PowerShell. Technical 2: Kubernetes, networking, Docker, CI/CD, automation. Director round: ownership, design decisions, business impact.
- **Siemens, 2026-10** (S5): technical video call 60 minutes (DevOps basics, Docker, Linux), technical video call 60 minutes (git, Docker, Kubernetes, Jenkins), HR 30 minutes.
- **NVIDIA, Platform Engineer, 2026-10** (S6): five rounds: Kubernetes and platform basics, platform design, troubleshooting, GitOps scenarios, overall experience.
- **Optum** (S11, snippets): two technical rounds for a DevOps role; for a senior cloud engineer (2025-10), networking plus reading Terraform first, then an hour-long deeper technical round.
- **Oracle, Senior DevOps Engineer, 2024-11** (S31, snippet): four rounds, the first on project experience.
- **Cisco, Senior DevOps Engineer** (S31, snippet, date not clear): a HackerEarth test, then three technical rounds, about two months.
- **HelloFresh, Platform Engineer, 2025-12** (S14, snippet): three technical interviews (including system design and a basic data structures exercise) and an executive interview.
- **Svitla Systems, 2025-12** (S14, snippet): phone screen, one internal technical interview, two client technical interviews.
- **Anaplan, Platform Engineer, London, 2025-12** (S39, snippet): phone interview, skills test, one-on-one interview.
- **Meta, DevOps Engineer, 2025-06** (S22): recruiter chat, technical screen, full loop. **Meta, Senior DevOps, 2025-04** (S16, snippet): three coding and technical rounds.
- **Veeva Systems, DevOps Engineer, 2025-08** (S21): recruiter, then a timed CodinGame test the entry-level candidate found very hard for the time.
- **TikTok USDS, SRE/DevOps, 2025-11** (S17; filed under Apple on Taro): recruiter screen; one or two technical rounds on infrastructure automation, Linux, networking, observability and reliability scenarios; a panel or manager round on collaboration and incident management; a values round. The post is written in the future tense, so it may describe what the candidate expected rather than what happened.
- **NVIDIA, Senior DevOps, 2025-08** (S18, Taro, read): a remote posting that turned out to need relocation three rounds in; interviewers kept cameras off; questions were "a bunch of Kubernetes trivia".
- **Microsoft, DevOps (SwiftKey), London, 2019-03** (S28; older): HR screen, hiring manager phone call, then four onsite rounds: three whiteboard coding rounds and one senior management round.

### Patterns (inference from the facts above)
- Capital One is the best-documented Northern Virginia employer: a timed coding test, then a Power Day with two technical rounds, a behavioral round and a case round. The case round is the one candidates find hardest to prepare for, and older reports say it asks for a cloud design with a cost estimate.
- Practical automation coding (a script or small tool) is more common in these DevOps and platform loops than algorithm puzzles, but banks and large tech firms (Capital One, Meta, Verizon, Microsoft) also give timed algorithm-style tests.
- AI is entering screening: one SAIC report describes a first round held with an AI.

## 7. Sources

Dates are the post or review date as shown; "read" means read in full (WebFetch or built-in browser), "snippet" means seen only as a search result. Glassdoor review URLs marked "match not confirmed" are the review pages the search returned for that query; the search summary did not say which one held the quoted question.

### Employer pages
- E1. Capital One careers, "What to expect during your Capital One interview". No date shown (copyright 2026). Read. https://www.capitalonecareers.com/en/what-to-expect-during-your-capital-one-interview-students-101
- E2. GitLab handbook, "Interviewing at GitLab: Infrastructure". Read 2026-12-23 as raw markdown: https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/infrastructure-interview.md (rendered page: https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/)
- E3. Veeam careers, "Platform Engineer Interview Guide". No date shown (copyright 2026). Read. https://careers.veeam.com/Platform-Engineer-Interview-Guide

### Candidate reports and other sources
- S1. dev.to, "I recently attended a DevOps interview, here are the questions they asked me", 2025-08-09. Read. https://dev.to/iragani_vamsisai_5a349cc/i-recently-attended-a-devops-interview-here-are-the-questions-they-asked-me-3k25
- S2. OpsVerse on Hashnode, "My DevOps Interview Experience and Questions (2025)". Title says 2025; the hashnode.com mirror is dated 2025-12-21. Read. https://opsverse.hashnode.dev/my-devops-interview-experience-and-questions-2025 (mirror: https://hashnode.com/posts/my-devops-interview-experience-and-questions-2025/6948070e00ff10d1577a43fb.md)
- S3. Medium, "IBM DevOps Engineer Interview Experience", 2025-10-20. Read (browser). https://medium.com/@sre-devops-interview/ibm-devops-engineer-interview-experience-a31e4a04cb23
- S4. Medium, "PwC DevOps Interview Experience + Questions Asked", posted 2026-01-23, interview 2025-06. Read (browser). https://medium.com/@sre-devops-interview/pwc-devops-interview-experience-questions-asked-badeea8eeda8
- S5. Medium, "Siemens DevOps Engineer Interview Experience + Questions", 2026-10-01. Read (browser). https://medium.com/@sre-devops-interview/siemens-devops-engineer-interview-experience-questions-099a6d962de1
- S6. LeetCode Discuss, "NVIDIA Platform Engineer Interview Experience, 10 YOE, Selected", 2026-10-07. Read (browser). https://leetcode.com/discuss/post/8560520/nvidia-platform-engineer-interview-exper-kae0/
- S7. Taro, Capital One Senior DevOps Engineer, US, 2025-01-07. Read (browser). https://www.jointaro.com/interviews/companies/capital-one/experiences/senior-devops-engineer-united-states-january-7-2025-no-offer-neutral-11eae703/
- S8. Taro, Capital One Senior DevOps Engineer, McLean VA, 2025-06-01. Read (browser). https://www.jointaro.com/interviews/companies/capital-one/experiences/senior-devops-engineer-mclean-va-june-1-2025-no-offer-positive-d09e0879/
- S9. Glassdoor, Leidos (snippets). June 2025 DevOps report; match not confirmed: https://www.glassdoor.ie/Interview/Leidos-Interview-E730545-RVW98108657.htm ; Leidos Senior DevOps questions page: https://clear.glassdoor.nl/Interview/Leidos-Senior-DevOps-Engineer-Interview-Questions-EI_IE730545.0,6_KO7,29.htm ; cloud engineer reviews: https://www.glassdoor.ca/Interview/Leidos-Interview-E730545-RVW94237840.htm , https://www.glassdoor.co.uk/Interview/Leidos-Interview-E730545-RVW90874675.htm , https://www.glassdoor.ie/Interview/Leidos-Interview-E730545-RVW97686039.htm
- S10. Glassdoor, Booz Allen Hamilton (snippets). January 2025 DC cloud engineer report; match not confirmed: https://www.glassdoor.com.au/Interview/Booz-Allen-Hamilton-Interview-E2735-RVW98662057.htm ; DevOps questions page (2023 report): https://static.glassdoor.com.br/Interview/Booz-Allen-Hamilton-Devops-Engineer-Interview-Questions-EI_IE2735.0,19_KO20,35.htm ; https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Interview-E2735-RVW68358628.htm
- S11. Glassdoor, Optum (snippets; 2025-10 and 2026-01 dates given by the summary; match not confirmed): https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW95331137.htm , https://www.glassdoor.ca/Interview/Optum-Interview-E2409113-RVW100923843.htm
- S12. Glassdoor, GEICO (snippet; February 2024 SRE/DevOps report; match not confirmed): https://www.glassdoor.it/Colloquio/GEICO-Colloquio-E270-RVW84794269.htm , https://www.glassdoor.co.in/Interview/GEICO-Interview-E270-RVW95872735.htm
- S13. Glassdoor, JPMorgan Chase and Wells Fargo (snippets): https://www.glassdoor.com/Interview/JPMorganChase-Interview-E5224839-RVW93328682.htm , https://www.glassdoor.ie/Interview/JPMorganChase-Interview-E5224839-RVW95453055.htm , https://www.glassdoor.ca/Interview/Wells-Fargo-Interview-E8876-RVW104300247.htm
- S14. Glassdoor platform and DevOps search pages and reviews (snippets; dunnhumby 2025-02, HelloFresh 2025-12, Capgemini 2024-05, CoreWeave 2025-12, Svitla 2025-12): https://static.glassdoor.de/Interview/platform-interview-questions-SRCH_KO0,8_IP77.htm , https://static.glassdoor.com.mx/Interview/platform-engineer-interview-questions-SRCH_KO0,17_IP12.htm , https://www.glassdoor.com/Interview/HelloFresh-Interview-E998728-RVW36711849.htm , https://www.glassdoor.com.au/Interview/Svitla-Systems-Interview-E285937-RVW94565554.htm , https://www.glassdoor.co.uk/Interview/CoreWeave-Senior-Software-Engineer-Interview-Questions-EI_IE5711823.0,9_KO10,34.htm , https://static.glassdoor.com.ar/Interview/devops-interview-questions-SRCH_KO0,6_IP87.htm
- S15. Glassdoor, Palo Alto Networks (snippets; Senior Platform Engineer 2025-12-08; Senior DevOps Bengaluru 2025): https://www.glassdoor.com.au/Interview/Palo-Alto-Networks-Interview-E115142-RVW98834229.htm , https://www.glassdoor.ca/Interview/Palo-Alto-Networks-Interview-E115142-RVW99899828.htm
- S16. Taro, Meta Senior DevOps Engineer, Menlo Park CA, 2025-04-11. Snippet. https://www.jointaro.com/interviews/companies/meta/experiences/senior-devops-engineer-menlo-park-ca-april-11-2025-no-offer-neutral-a766770f/
- S17. Taro, "SRE/DevOps Engineer" filed under Apple, text describes TikTok USDS, 2025-11-19. Read (browser). https://www.jointaro.com/interviews/companies/apple/experiences/sredevops-engineer-united-states-november-19-2025-no-offer-positive-d996c86b
- S18. Taro, NVIDIA Senior DevOps Engineer, 2025-08-29. Read (browser). https://www.jointaro.com/interviews/companies/nvidia/experiences/senior-devops-engineer-united-states-august-29-2025-no-offer-negative-a4eaee0f/
- S19. Taro, Verizon Network DevOps Engineer, Ashburn VA, 2025-03-11. Read (browser). https://www.jointaro.com/interviews/companies/verizon/experiences/network-devops-engineer-ashburn-virginia-march-11-2025-no-offer-neutral-d34ad137
- S20. Taro, NASA DevOps Engineer, 2025-02-22. Read (browser). https://www.jointaro.com/interviews/companies/nasa/experiences/devops-engineer-united-states-february-22-2025-no-offer-neutral-5a8a0180
- S21. Taro, Veeva Systems DevOps Engineer, 2025-08-29. Read (browser). https://www.jointaro.com/interviews/companies/veeva-systems/experiences/devops-engineer-united-states-august-29-2025-no-offer-negative-160a23c1
- S22. Taro, Meta DevOps Engineer, 2025-06-24. Read (browser). https://www.jointaro.com/interviews/companies/meta/experiences/devops-engineer-united-states-june-24-2025-no-offer-neutral-14922eb2/
- S23. Glassdoor, Capital One Platform Engineer, 2025-09 (snippet; the same RPO and RTO question also shows in a 2022 review). Likely https://www.glassdoor.ca/Interview/Capital-One-Interview-E3736-RVW100285566.htm ; 2022: https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW69634222.htm
- S24. hackajob, "DevOps Engineer Interview Preparation Guide" (vendor). Text refers to 2025; copyright 2026. Read. https://hackajob.com/talent/technical-assessment/devops-engineer-interview-preparation-guide
- S25. techinterview.org, "What Kubernetes interviewers actually ask once you're past pods" (prep site, counted as vendor; cites no real interviews), 2026-08-08. Read. https://www.techinterview.org/post/3233477276/what-kubernetes-interviewers-actually-ask/
- S26. Dataford, Capital One DevOps Engineer interview guide (vendor, 2026). Snippet. https://dataford.io/interview-guides/capital-one/devops-engineer
- S27. Dataford, Fannie Mae DevOps Engineer interview guide (vendor; does not say where its questions come from). Snippet. https://dataford.io/interview-guides/fannie-mae/devops-engineer
- S28. Medium, "Microsoft DevOps Engineer Interview Experience (London, UK)", posted 2025-09-04, interview 2019-03. Read (browser). https://medium.com/@sre-devops-interview/microsoft-devops-engineer-interview-experience-london-uk-de4160840d59
- S29. Medium, "Netflix DevOps Interview Experience + Questions (2025)", 2025-09-17; retells someone else's lead-level interview. Read (browser). https://medium.com/@sre-devops-interview/netflix-devops-interview-experience-questions-2025-d3a973e93a05
- S30. Taro, Capital One DevOps Engineer role page (reports dated 2021-08, 2021-12, 2022-01). Read (browser). https://www.jointaro.com/interviews/companies/capital-one/experiences/role/devops-engineer/
- S31. Glassdoor, Walmart (2024), Oracle (2024-11) and Cisco (date not clear) snippets: https://www.glassdoor.co.nz/Interview/Walmart-Interview-E715-RVW90498875.htm , https://www.glassdoor.ie/Interview/Oracle-Interview-E1737-RVW92935713.htm , https://www.glassdoor.co.in/Interview/Cisco-Interview-E1425-RVW85274836.htm
- S32. Glassdoor, Freddie Mac DevOps Team Lead, McLean VA, interview 2022-12, review 2023-01 (snippet). https://www.glassdoor.co.uk/Interview/Freddie-Mac-Interview-E1585-RVW73056714.htm
- S33. Glassdoor, Navy Federal Credit Union, Pensacola FL (snippet, date not shown). https://www.glassdoor.ca/Interview/Navy-Federal-Credit-Union-Interview-E7281-RVW92655372.htm
- S34. 1Point3Acres, GEICO Engineer II tech phone screen, interview 2024-04 to 2024-06 (summary line only; details need sign-in). https://www.1point3acres.com/interview/thread/1113380
- S35. Levels.fyi community, "Capital One Devops Engineer Power day Help Please" (no date shown). Read (browser). https://www.levels.fyi/community/thread/hOrZDR/capital-one-devops-engineer-power-day-help-please
- S36. Interview Query, Capital One cloud engineer guide (vendor; HTTP 429, snippet only). https://www.interviewquery.com/guides/capital-one-cloud-engineer
- S37. Mischa van den Burg, blog post on DevOps candidates who got hired, 2025-08-25. Read. http://mischavandenburg.com/zet/2025-08-25-kit-i-interviewed-devops-canditates-these-got-hired/
- S38. Glassdoor, SAIC (snippet, date not shown). https://www.glassdoor.com.au/Interview/SAIC-Interview-E41130-RVW101942314.htm
- S39. Glassdoor, Anaplan Platform Engineer, London, 2025-12 (snippet): https://www.glassdoor.com/Interview/Anaplan-Interview-E695685-RVW102983969.htm ; Nioya Tech DevOps Engineer, Virginia, 2025-03 (snippet): https://www.glassdoor.co.in/Interview/Nioya-Tech-Devops-Engineer-Interview-Questions-EI_IE5871808.0,10_KO11,26.htm

### Related notes in this repository
- `research/30-devops-interview-experiences-2026-12-22.md` already covers SRE-heavy sources (Reliability Whisperer, Bala Krishnan, GitLab AI interview rules, Datadog). Those were not repeated here.
