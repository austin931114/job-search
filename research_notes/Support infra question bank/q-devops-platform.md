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

DEPTH_PLACEHOLDER

## 6. Process facts

PROCESS_PLACEHOLDER

## 7. Sources

SOURCES_PLACEHOLDER
