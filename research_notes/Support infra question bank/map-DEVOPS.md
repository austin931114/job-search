# Map: DEVOPS rows (Kubernetes, Docker, CI/CD, Terraform, Ansible, clouds, Git, monitoring, SLOs, monitoring products), 2026-12-23

Status: done. The before scores were written first (step 1), before any site edit; the row table below keeps them next to the after scores.

## 1. Summary

- Rows scored: 86 (family DEVOPS).
- Before: Covered 39, Shallow 37, Missing 10.
- After: Covered 80, Shallow 5, Missing 1.
- Follow-up chains: 53 new follow-up rows (`next`) in 24 interview topics, 20 of them topics that already existed and 4 new ones. Every More important topic that a row asks now has an opening question with a model answer and 2 or more follow-ups in the order interviewers ask them.
- Second pass, at the coordinator's request: 25 more follow-up rows for the 9 More important topics that still had none (dfail, pending, pull, oomk, failed, post, rounds, ticket, ai). Every More important topic in the devops guide now has follow-ups. In all: 78 new follow-up rows in 33 topics.
- Topics added: 4 in the devops interview guide: `azvm` (Less important), `ddagent` (More important), `newrelic` (More important), `splunk` (Less important).
- Quiz items added: 7 (k8s-19, k8s-20, dkr-13, iac-15, sre-14, obs-15, obs-16).
- Terms added: 7 (kube-proxy, k8s-operator, datadog-agent, dogstatsd, unified-service-tagging, apm-agent, universal-forwarder).
- Sources added: 53 pages in devops-sources.js, each opened on 2026-12-23, and one new source group, "Datadog, New Relic and Splunk".
- Tags: 4 new topics, 7 new terms and 7 new quiz items tagged. One tag changed: `scale` from Less important to More important. The Ansible topic stays Less important (2 rows); only its explanation of the tag was brought up to date.

## 2. Topic table, sorted by row count

C/S/M = Covered / Shallow / Missing counts.

| Topic | Rows | IDs | Main role groups | Before | After | Site items | Tag before / after |
|---|---|---|---|---|---|---|---|
| T3 Kubernetes architecture | 7 | DEV-10, DEV-19, DEV-27, DEV-30, DEV-88, DEV-92, TSED-14 | DevOps-platform 6, TSE 1 | 3/4/0 | 7/0/0 | devops#pods (4 new follow-ups), k8s-19 | More / More |
| T1 CrashLoopBackOff | 6 | DEV-07, DEV-77, DEV-86, DEV-87, SRE-23, SRE-85 | DevOps-platform 4, SRE 2 | 5/1/0 | 6/0/0 | devops#crash (3 new follow-ups), devops#probes, devops#oomk | More / More |
| T13 Pipelines | 6 | DEV-12, DEV-21, DEV-45, DEV-46, DEV-58, TAM-33 | DevOps-platform 5, TAM 1 | 4/2/0 | 6/0/0 | devops#pipe (2 new follow-ups), devops#gha, devops#jenkins | More / More |
| T6 General rounds | 5 | DEV-62, DEV-64, DEV-66, DEV-75, TSED-53 | DevOps-platform 4, TSE 1 | 5/0/0 | 5/0/0 | devops guide, devops#rounds, devops#coding | More / More |
| T10 Dockerfiles | 5 | DEV-05, DEV-09, DEV-32, DEV-43, DEV-61 | DevOps-platform 5 | 3/2/0 | 5/0/0 | devops#image (2 new follow-ups on stages and React) | More / More |
| T16 Azure | 5 | DEV-34, TSEC-01, TSEC-06, TSEC-07, TAM-25 | TSE 3, DevOps-platform 1, TAM 1 | 1/1/3 | 4/0/1 | devops#azure (2 new follow-ups), devops#azvm (new), dai-ops | More / More (azure); new azvm Less |
| T22 AWS networking | 5 | DEV-02, DEV-13, DEV-14, DEV-15, DEV-16 | DevOps-platform 5 | 2/3/0 | 2/3/0 | network#peer, network#subnet, network#eip (not my files; gaps passed on below) | not changed |
| T2 Services and DNS | 4 | DEV-08, DEV-31, DEV-36, DEV-89 | DevOps-platform 4 | 1/3/0 | 4/0/0 | devops#svc (4 new follow-ups), k8s-20, term kube-proxy | More / More |
| T11 Docker basics | 4 | DEV-20, DEV-39, DEV-40, TSED-36 | DevOps-platform 3, TSE 1 | 1/2/1 | 4/0/0 | devops#dnet (2 new follow-ups on Compose), devops#image (registry), devops#dexit (life and parts), dkr-13 | Less (dnet), More (image, dexit) / unchanged |
| T5 Autoscaling | 3 | DEV-65, DEV-79, SRE-74 | DevOps-platform 2, SRE 1 | 1/2/0 | 3/0/0 | devops#scale (3 new follow-ups), devops#svc (CoreDNS) | Less / More |
| T7 Platform | 3 | DEV-48, DEV-49, DEV-67 | DevOps-platform 3 | 0/3/0 | 2/1/0 | devops#rbac (3 new follow-ups), devops#helm, devops#config, devops#state | Less / Less (rbac) |
| T28 Datadog | 3 | TSED-02, TSED-03, TAM-11 | TSE 2, TAM 1 | 0/2/1 | 3/0/0 | devops#ddagent (new), obs-15, devops#mlt | new: More |
| T29 New Relic | 3 | TAM-05, TAM-06, TSED-35 | TAM 2, TSE 1 | 0/0/3 | 3/0/0 | devops#newrelic (new) | new: More |
| T4 Resources | 2 | DEV-50, DEV-90 | DevOps-platform 2 | 2/0/0 | 2/0/0 | devops#res | More / More |
| T9 Kubernetes cases | 2 | DEV-78, DEV-81 | DevOps-platform 2 | 2/0/0 | 2/0/0 | devops round-1, cs-back, devops#dfail | not changed |
| T14 Release safety | 2 | DEV-28, SRE-19 | DevOps-platform 1, SRE 1 | 2/0/0 | 2/0/0 | devops#cisecret, devops#rollout, devops#post | More / More |
| T18 Terraform code | 2 | DEV-03, DEV-69 | DevOps-platform 2 | 1/1/0 | 2/0/0 | devops#apply (for_each follow-up), iac-15 | More / More |
| T19 Terraform layout | 2 | DEV-85, DEV-91 | DevOps-platform 2 | 0/2/0 | 2/0/0 | devops#state (layout follow-up) | More / More |
| T20 Ansible | 2 | DEV-59, TSED-30 | DevOps-platform 1, TSE 1 | 0/2/0 | 2/0/0 | devops#ansible (5 new follow-ups) | Less / Less |
| T24 What to watch | 2 | DEV-44, SRE-33 | DevOps-platform 1, SRE 1 | 0/2/0 | 2/0/0 | devops#signals (2 new follow-ups) | More / More |
| T27 Metrics design | 2 | SRE-94, SRE-95 | SRE 2 | 0/1/1 | 2/0/0 | devops#mlt (missing or late), sre-14; devops#design; devops#sre-metricsys (rescored by the coordinator) | More / More |
| T30 Splunk | 2 | TAM-07, TSED-39 | TAM 1, TSE 1 | 0/1/1 | 2/0/0 | devops#splunk (new), obs-16 | new: Less |
| T8 GitOps | 1 | DEV-51 | DevOps-platform 1 | 0/1/0 | 1/0/0 | devops#gitops (2 new follow-ups) | Less / Less |
| T12 Container exits | 1 | DEV-37 | DevOps-platform 1 | 1/0/0 | 1/0/0 | devops#dexit | More / More |
| T15 Slow pipeline | 1 | DEV-80 | DevOps-platform 1 | 1/0/0 | 1/0/0 | devops#slow | Less / Less |
| T17 Terraform state | 1 | DEV-35 | DevOps-platform 1 | 1/0/0 | 1/0/0 | devops#state | More / More |
| T21 Git | 1 | DEV-42 | DevOps-platform 1 | 0/1/0 | 1/0/0 | devops#git (branch follow-up) | Less / Less. More since the review of 2026-12-23, because DEV-55 and DEV-64 name Git too, and 12% of DevOps postings do |
| T23 IAM role | 1 | DEV-17 | DevOps-platform 1 | 1/0/0 | 1/0/0 | sup-core, web#iam | not changed |
| T25 Alerts | 1 | DEV-84 | DevOps-platform 1 | 1/0/0 | 1/0/0 | devops#alert | More / More |
| T26 SLO | 1 | SRE-84 | SRE 1 | 0/1/0 | 1/0/0 | devops#slo (follow-up on putting it in place) | More / More |
| T31 Migration | 1 | TAM-41 | TAM 1 | 1/0/0 | 1/0/0 | design#migrate | not changed |

## 3. Row table

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| DEV-07 | A pod is in CrashLoopBackOff. How do you troubleshoot it? | T1 CrashLoopBackOff | devops#crash | C | devops#crash (new follow-up chain) | C |
| DEV-77 | A pod is in CrashLoopBackOff. Follow-up: what if its logs show nothing? | T1 CrashLoopBackOff | devops#crash (one sentence on empty logs) | S | devops#crash next: empty --previous log, termination message, kubectl debug --copy-to | C |
| DEV-86 | CrashLoopBackOff chain: describe the pod, read last state and exit code (137 versus... | T1 CrashLoopBackOff | devops#crash | C | devops#crash (new follow-up chain) | C |
| DEV-87 | A liveness probe with a short timeout causes a crash loop while app logs look clean.... | T1 CrashLoopBackOff | devops#probes, devops#crash table | C | devops#probes, devops#crash next: liveness probe restarting a healthy app | C |
| SRE-23 | A pod restarts every few minutes with exit code 137. Troubleshoot it. | T1 CrashLoopBackOff | devops#oomk, devops#dexit | C | devops#oomk, devops#crash next: exit 137 without OOMKilled | C |
| SRE-85 | Live shell: debug and fix a pod in CrashLoopBackOff, then rapid-fire Kubernetes and... | T1 CrashLoopBackOff | devops#crash, live rounds | C | devops#crash, live rounds | C |
| DEV-08 | What Kubernetes Service types exist, and what is a headless Service? | T2 Services | devops#svc (three types in one line, no ExternalName) | S | devops#svc next: ExternalName and headless; quiz k8s-20 | C |
| DEV-31 | What is a Kubernetes Service for, and how does it differ from a pod? | T2 Services | devops#svc | C | devops#svc | C |
| DEV-36 | How does Kubernetes handle service discovery and load balancing? | T2 Services | devops#svc (no kube-proxy) | S | devops#svc next: traffic through kube-proxy, DNS names; term kube-proxy | C |
| DEV-89 | How does traffic reach a pod through ClusterIP, NodePort and LoadBalancer? Follow-ups:... | T2 Services | devops#svc, devops#ingress | S | devops#svc next: cluster IP to Pod, DNS name, what Ingress adds | C |
| DEV-10 | One ReplicaSet in the cluster is not working. How do you debug it? | T3 Architecture | devops#pods, devops#pending | C | devops#pods, devops#pending | C |
| DEV-19 | If Docker exists, why use Kubernetes? Follow-up: what are Pods, Deployments and Services? | T3 Architecture | devops#pods (no "why Kubernetes") | S | devops#pods next: why Kubernetes if Docker runs containers | C |
| DEV-27 | Kubernetes: liveness versus readiness probes; what happens if the control plane fails;... | T3 Architecture | devops#probes, devops#pods (no control plane failure) | S | devops#pods next: control plane down, etcd; quiz k8s-19 | C |
| DEV-30 | Explain Kubernetes architecture and the job of each component. | T3 Architecture | devops#pods (four parts named) | S | devops#pods next: the parts of a cluster | C |
| DEV-88 | A StatefulSet pod sits on a NotReady node. What happens to it? | T3 Architecture | devops#pods deep | C | devops#pods deep | C |
| DEV-92 | When do you use a Kubernetes Deployment and when a StatefulSet? | T3 Architecture | devops#pods table | S | devops#pods next: Deployment or StatefulSet | C |
| TSED-14 | What is the difference between a Kubernetes pod and a VM? | T3 Architecture | devops#image next, dkr-09 | C | devops#image next, dkr-09 | C |
| DEV-50 | Troubleshooting round: resource requests and limits, QoS classes, pod eviction,... | T4 Resources | devops#res | C | devops#res | C |
| DEV-90 | What happens when a memory limit is exceeded versus a CPU limit? Which pods are... | T4 Resources | devops#res | C | devops#res | C |
| DEV-65 | Kubernetes deep dive on the Cluster Autoscaler and CoreDNS. | T5 Autoscaling | devops#scale, devops#svc deep | S | devops#scale next: node autoscaler, why Cluster Autoscaler keeps a node; devops#svc next: CoreDNS checks | C |
| DEV-79 | Traffic doubles overnight and pods will not scale. What do you check? | T5 Autoscaling | devops#scale, devops#pending | C | devops#scale (new follow-ups), devops#pending | C |
| SRE-74 | Why do pods take a long time to start during high traffic? | T5 Autoscaling | devops#scale (one line) | S | devops#scale next: slow Pod start at the peak | C |
| DEV-62 | What does Terraform do in particular situations? Also observability, Docker image... | T6 General rounds | devops guide | C | devops guide | C |
| DEV-64 | Cloud infrastructure deep dive: best practices, Kubernetes, migrations, API gateway;... | T6 General rounds | devops guide, network#apigw, design#migrate | C | devops guide, network#apigw, design#migrate | C |
| DEV-66 | Kubernetes questions answered with kubectl, Docker questions, and an easy coding screen. | T6 General rounds | devops guide, devops#coding | C | devops guide, devops#coding | C |
| DEV-75 | General Kubernetes and Python questions plus a test; Scrum and your own contribution. | T6 General rounds | devops guide, devops#coding | C | devops guide, devops#coding | C |
| TSED-53 | Three technical rounds on cloud, Docker and Kubernetes | T6 General rounds | devops guide | C | devops guide | C |
| DEV-48 | Kubernetes platform basics: OIDC and RBAC, workload identity on AWS, Terraform versus... | T7 Platform | devops#rbac | S | devops#rbac next: OIDC login, operator; devops#helm next: Terraform or Helm; devops#config next: Vault login; devops#azure table (workload identity) | C |
| DEV-49 | Design a cluster platform: shared or dedicated clusters, tenants, quotas,... | T7 Platform | devops#res, devops#state | S | devops#rbac next: teams sharing a cluster; devops#state (design follow-ups stay with the design round) | C |
| DEV-67 | Design a Kubernetes platform where users upload their application runtime and it... | T7 Platform | devops#design, devops#scale | S | devops#scale next rows help; the design itself is for the design round | S |
| DEV-51 | GitOps scenarios: many clusters under Argo CD or Flux, drift, Helm, developer... | T8 GitOps | devops#gitops | S | devops#gitops next: ApplicationSet for many clusters, hand fix and self-heal | C |
| DEV-78 | A deployment succeeds but the service returns 500 errors. Triage it. | T9 K8s cases | devops round-1, cs-back | C | devops round-1, cs-back | C |
| DEV-81 | A pod works on your machine but fails in the cluster. Why? | T9 K8s cases | devops#dfail, sc-diff | C | devops#dfail, sc-diff | C |
| DEV-05 | What is a multi-stage Dockerfile? Follow-up: could the second stage serve as the first? | T10 Dockerfiles | devops#image, sup-dep-tools | S | devops#image next: one stage from another, --target | C |
| DEV-09 | Write a Dockerfile for a React application. | T10 Dockerfiles | devops wr-docker (Python only) | S | devops#image next: Dockerfile for a React app | C |
| DEV-32 | How do you build and manage Docker images efficiently? | T10 Dockerfiles | devops#image | C | devops#image | C |
| DEV-43 | Docker CMD versus ENTRYPOINT. | T10 Dockerfiles | devops#image deep, sup-dep-tools | C | devops#image deep, sup-dep-tools | C |
| DEV-61 | Expert-level Docker questions, pressed hard. | T10 Dockerfiles | devops Docker topics | C | devops Docker topics | C |
| DEV-20 | What is Docker Compose and how does it work? | T11 Docker basics | none (Compose named in passing) | M | devops#dnet next: Compose, start order; quiz dkr-13 | C |
| DEV-39 | How does AWS fit into a DevOps workflow? What is an image registry? | T11 Docker basics | devops#pipe, sup-dep-basics | S | devops#image next: image registry; devops#pipe | C |
| DEV-40 | Walk through the lifecycle of a Docker container, and name Docker's core components. | T11 Docker basics | devops#dfail, devops#dexit | S | devops#dexit next: a container's life and Docker's parts | C |
| TSED-36 | Tell me what Docker does | T11 Docker basics | dev-docker, devops#image | C | dev-docker, devops#image | C |
| DEV-37 | A container starts and exits at once. What steps do you take? | T12 Container exits | devops#dexit | C | devops#dexit | C |
| DEV-12 | Write a pipeline that builds a Node.js image and pushes it to Docker Hub; name the... | T13 Pipelines | devops wr-flow, devops#pipe | C | devops wr-flow, devops#pipe | C |
| DEV-21 | Walk through your project's pipeline from git push to deployment. Follow-up: how does... | T13 Pipelines | devops#pipe, devops#gha, devops#jenkins | C | devops#pipe, devops#gha, devops#jenkins | C |
| DEV-45 | Explain Jenkins architecture. | T13 Pipelines | devops#jenkins | C | devops#jenkins | C |
| DEV-46 | What is continuous testing? | T13 Pipelines | devops#pipe (no definition) | S | devops#pipe next: continuous testing | C |
| DEV-58 | How do you manage the lifecycle of a pipeline? | T13 Pipelines | devops#gha, devops#pipe | S | devops#pipe next: one shared pipeline for fifty services | C |
| TAM-33 | Technical DevOps and coding questions (topic only). | T13 Pipelines | devops guide | C | devops guide | C |
| DEV-28 | In CI/CD, how do you handle secrets, run a canary deployment, and roll back? | T14 Release safety | devops#cisecret, devops#rollout | C | devops#cisecret, devops#rollout | C |
| SRE-19 | Errors started after a recent deployment: find the root cause, then give short-term... | T14 Release safety | devops round-1, cs-back, devops#post | C | devops round-1, cs-back, devops#post | C |
| DEV-80 | A pipeline has become five times slower. How do you find out why? | T15 Slow pipeline | devops#slow | C | devops#slow | C |
| DEV-34 | How would you design an Azure DevOps pipeline for a microservices application? | T16 Azure | devops#azure | S | devops#azure next: Azure Pipelines for many microservices | C |
| TSEC-01 | What is a managed identity (in Azure)? | T16 Azure | dai-ops (Identity and secrets) | C | dai-ops, devops#azure next: system- or user-assigned identity | C |
| TSEC-06 | How would you deploy a virtual machine? | T16 Azure | none | M | devops#azvm (new topic): az vm create, next: repeatable deploy | C |
| TSEC-07 | Troubleshoot a VM you cannot reach over RDP (reported as a "non-RDP scenario") | T16 Azure | none (RDP named in devops#windows) | M | devops#azvm (new topic): Remote Desktop troubleshooting | C |
| TAM-25 | What do you know about IoT, SaaS and on-premises Microsoft solutions? | T16 Azure | none | M | none | M |
| DEV-35 | How does Terraform state work, and how do you manage it in a team? | T17 Terraform state | devops#state | C | devops#state | C |
| DEV-03 | Write Terraform that creates five EC2 instances, each with its own name and instance size. | T18 Terraform code | devops#apply breaks (for_each named) | S | devops#apply next: five servers with for_each; quiz iac-15 | C |
| DEV-69 | How would you automate infrastructure? (Low confidence: the post reads like expectations.) | T18 Terraform code | devops#state, devops#apply, devops#ansible | C | devops#state, devops#apply, devops#ansible | C |
| DEV-85 | How would you structure Terraform for a large system? | T19 Terraform layout | sup-dep-terraform (Modules, Workspaces) | S | devops#state next: Terraform for a large system | C |
| DEV-91 | Design a Terraform repository for a multi-region data pipeline on AWS, modular and... | T19 Terraform layout | sup-dep-terraform | S | devops#state next: modules, split state, provider alias per Region | C |
| DEV-59 | Questions on .NET development and on Ansible. | T20 Ansible | devops#ansible, sup-dep-tools | S | devops#ansible next chain (5 rows); the .NET part is outside this area | C |
| TSED-30 | Shared-screen session with many Ansible questions | T20 Ansible | devops#ansible, sup-dep-tools | S | devops#ansible next chain: inventory, ad hoc, roles, precedence, handlers | C |
| DEV-42 | Git: how do you delete a branch, what does reflog do, and how do revert and reset differ? | T21 Git | devops#git (no branch delete) | S | devops#git next: delete a branch here and on the server | C |
| DEV-02 | What is VPC peering and how does it work? | T22 AWS networking | network#peer | C | network#peer | C |
| DEV-13 | Host a static and a dynamic site on AWS. Follow-ups: why they differ; can Route 53... | T22 AWS networking | web#s3-web, network#eip, network#records | S | = (gap noted for the network guide) | S |
| DEV-14 | In a VPC with one public and two private subnets, do instances need an internet... | T22 AWS networking | network#route, network#subnet | C | network#route, network#subnet | C |
| DEV-15 | Instances in two VPCs: how do they talk? Follow-up: why peering or Transit Gateway,... | T22 AWS networking | network#peer, network#tgw | S | = (gap noted for the network guide) | S |
| DEV-16 | Is an EC2 instance public by default? How does it reach the internet, and how do you... | T22 AWS networking | network#subnet, network#vpc, network#eip | S | = (gap noted for the network guide) | S |
| DEV-17 | What is an IAM role and how do you use one? | T23 IAM role | sup-core, web#iam | C | sup-core, web#iam | C |
| DEV-44 | How do you monitor a Kubernetes cluster, and how does Kubernetes load balancing work? | T24 What to watch | devops#azure (Container insights), devops#res | S | devops#signals next: monitor a cluster; devops#svc next: kube-proxy | C |
| SRE-33 | A site goes down often. CPU, disk and I/O metrics are already given. What else do you... | T24 What to watch | devops#signals, linux#memory, linux#oom | S | devops#signals next: what else to collect | C |
| DEV-84 | Design alerting that does not drown the team in noise. | T25 Alerts | devops#alert | C | devops#alert | C |
| SRE-84 | SLI and SLO concepts, and how you would implement them. | T26 SLO | devops#slo, devops#alert | S | devops#slo next: put the SLO in place | C |
| SRE-94 | Design a metrics ingestion and alerting system at scale. | T27 Metrics design | devops#design, devops#mlt | S | devops#sre-metricsys (Design metrics and alerting: pull or push, series count, dead or quiet, grouped alerts, alerting that stays up; rescored by the coordinator after the design pass) | C |
| SRE-95 | Follow-up: how does the system tell a missing metric from one that arrived late over... | T27 Metrics design | none | M | devops#mlt next: missing or late metric; quiz sre-14 | C |
| TSED-02 | Online test task: install Docker and the Datadog Agent on a VM, then do configuration... | T28 Datadog | support s-agent | S | devops#ddagent (new topic), next: the Agent in Docker | C |
| TSED-03 | Pair troubleshooting: fix a broken Agent integration (one case used the PostgreSQL... | T28 Datadog | none | M | devops#ddagent (new topic): broken PostgreSQL integration; quiz obs-15 | C |
| TAM-11 | Observability concepts and the Datadog product (topic only; candidate said limited... | T28 Datadog | devops#mlt, devops#signals (no product) | S | devops#ddagent, devops#mlt | C |
| TAM-05 | Why would you recommend particular New Relic services to particular customers and... | T29 New Relic | none | M | devops#newrelic next: which features for a customer | C |
| TAM-06 | Take-home: set up the New Relic agent in a demo project. | T29 New Relic | none | M | devops#newrelic (new topic) | C |
| TSED-35 | Take-home: set up the New Relic agent in a demo project (topic only) | T29 New Relic | none | M | devops#newrelic (new topic) | C |
| TAM-07 | What is your experience with enterprise observability tools or the SIEM domain? | T30 Splunk | sol-obs (Sumo Logic) | S | devops#splunk next: experience with observability tools or SIEM | C |
| TSED-39 | Why would the contents of a file not be ingested? | T30 Splunk | none | M | devops#splunk (new topic); quiz obs-16 | C |
| TAM-41 | Walk through migrating a company's on-premises infrastructure to the cloud. | T31 Migration | design#migrate | C | design#migrate | C |

## 4. Every edit

All facts in new text were checked on 2026-12-23 against the page each source key names. Facts I could not confirm on a primary page were left out (for example the default failureThreshold of a probe, `pip install newrelic`, the Datadog one-line install script, and Karpenter details beyond its name).

### site/data/interview/devops-sources.js

- `sourceGroups`: added the group "Datadog, New Relic and Splunk".
- Header comment: says which keys were opened on 2026-12-23 for this map.
- New sources (53): k-etcd, k-dnsdebug, k-operator, k-authn, k-tenancy, k-nodeauto, ca-faq, k-resmon, ksm, k-over, k-cfgprobe, argo-appset, d-engine, d-getstart, d-ps, d-compose, d-order, nginx-try, git-branch, g-reuse, dora-test, an-inv, an-adhoc, an-vars, an-roles, t-modstruct, t-wsbest, t-provider, vault-k8s, az-mi, az-vmcli, az-rdp, az-tmpl, az-trigger, p-basics, dd-cmds, dd-conf, dd-logs, dd-linux, dd-trouble, dd-pg, dd-docker, dd-ad, dd-statsd, dd-ust, dd-keys, dd-mon, nr-intro, nr-node, nr-pyconf, nr-pynodata, sp-monitor, sp-crc. All are used; check-data reports none unused.

### site/data/interview/devops-deep.js (follow-ups, `next`)

| Topic | Follow-ups added, in interviewer order | Source keys |
|---|---|---|
| image | In a multi-stage build, can one stage start from another? Write a Dockerfile for a React app. What's an image registry? | d-multi, nginx-try, d-getstart |
| dexit | Walk me through a container's life, and name Docker's parts. | d-engine, d-ps |
| dnet | What's Docker Compose, and how does it work? The app starts before its database is ready. (next was empty) | d-compose, d-composenet, d-order |
| pods | If Docker already runs containers, why Kubernetes? Name the parts of a cluster. The control plane goes down. Deployment or StatefulSet? | k-over, k-comp, k-etcd, k-sts |
| svc | What are ExternalName and headless Services for? How does traffic to a cluster IP reach a Pod? How does a Service name turn into an address? What does Ingress add? | k-svc, k-dns, k-vip, k-dnsdebug, k-ing, k-gw |
| config | How does a Pod log in to Vault? | vault-k8s |
| crash | `kubectl logs --previous` is empty too. The liveness probe failed but the log looks fine. Exit code 137 without OOMKilled. | k-termmsg, k-dbgrun, k-cfgprobe, k-probes, k-life, bash-exit |
| scale | The HPA wants more Pods, but they stay Pending. Why doesn't Cluster Autoscaler remove a node? Why do new Pods start slowly at the peak? | k-nodeauto, ca-faq, k-hpa, k-images, k-probes |
| helm | Terraform or Helm? | t-purpose, h-using |
| pipe | What does continuous testing mean? Fifty services need the same pipeline. | dora-test, g-reuse, az-tmpl, j-shared |
| state | How would you lay out Terraform for a large system in several Regions? | t-modstruct, t-wsbest, t-provider |
| apply | Write five servers, each with its own name and size. | t-foreach, t-count |
| mlt | How can a monitoring system tell a missing metric from a late one? (next was empty) | p-basics, dd-mon |
| slo | How would you actually put that SLO in place? | w-slo |
| signals | How would you monitor a Kubernetes cluster? CPU, disk and I/O look fine: what else do you collect? (new add call) | k-resmon, ksm, s-mon, o-traces |
| rbac | Single sign-on with OIDC. Several teams share one cluster. Operator or controller? (new add call) | k-authn, k-rbac, k-tenancy, k-quota, k-netpol, k-operator |
| gitops | Twenty clusters and ApplicationSet. A hand fix during an incident and self-heal. (new add call) | argo-appset, argo-self |
| git | Delete a branch here and on the server. (new add call) | git-branch, git-push |
| ansible | Inventory. Ad hoc command on fifty servers. Roles. Variable precedence. Handlers. (new add call) | an-inv, an-adhoc, an-roles, an-vars, an-hand |
| azure | System- or user-assigned managed identity. Azure Pipelines for many microservices. (new add call) | az-mi, az-trigger, az-tmpl, az-pipe |

### site/data/interview/devops-topics-2.js

- `scale`: tag Less important to More important, and a `why` line with the evidence.
- `svc`: term `kube-proxy` added to `terms`.
- `rbac`: `terms` added: oidc, tenant-isolation, k8s-operator.

### site/data/interview/devops-topics-3.js

- `ansible`: tag kept at Less important; the `why` text now says that two reported interviews asked about it and to make it More important when a posting names it.
- New topic `azvm`, "An Azure VM: create it, and get in when Remote Desktop fails" (group cloud, Less important, basis know): what, 4 breaks, 4 commands, model answer (Remote Desktop troubleshooting from the outside in), 2 follow-ups. Sources az-vmcli, az-rdp, az-bicep, az-mi.

### site/data/interview/devops-topics-4.js (group ops, after the postmortem topic)

- New topic `ddagent`, "Datadog: the Agent, its keys and checks, and a broken integration" (More important, basis know): product primer (what Datadog is, how the Agent works, API key against application key), a table of what you see and what to check first, 4 breaks, 5 commands, model answer for a broken PostgreSQL integration, 4 follow-ups (Agent in Docker, Autodiscovery, DogStatsD, Agent logs). Sources dd-conf, dd-keys, dd-pg, dd-trouble, dd-cmds, dd-linux, dd-docker, dd-ust, dd-ad, dd-statsd, dd-logs.
- New topic `newrelic`, "New Relic: an APM agent in a demo app" (More important, basis know): primer (products, what an APM agent is, license key and app name), install table for Node.js and Python, 4 breaks, 2 commands, model answer for the take-home, 2 follow-ups (which features for a customer, no data after five minutes). Sources nr-intro, nr-node, nr-pyconf, nr-pynodata.
- New topic `splunk`, "Splunk: why a log file isn't indexed" (Less important, basis know): primer (indexes, Universal Forwarder, monitor stanza), a cause table, 2 breaks on the CRC check and its fixes, 2 commands, model answer, 2 follow-ups (experience with observability tools or SIEM, crcSalt and log rotation). Sources sp-monitor, sp-crc.

### Quiz files

| File | Item | Question in short | Tags (support / devops) | Source |
|---|---|---|---|---|
| site/data/q/k8s.js | k8s-19 | Two of three etcd members lost: what do the apps see? | less / more | Operating etcd clusters |
| site/data/q/k8s.js | k8s-20 | What does DNS return for a Service with `clusterIP: None`? | less / more | Service |
| site/data/q/docker.js | dkr-13 | depends_on and a database that isn't ready | less / more | Compose startup order |
| site/data/q/iac.js | iac-15 | Removing one key from a for_each map | less / more | for_each reference |
| site/data/q/sre.js | sre-14 | Datadog No Data alerts on late cloud metrics | less / more | Datadog monitor configuration |
| site/data/q/obs.js | obs-15 | Postgres check missing: only conf.yaml.example exists | more / less | Datadog Agent configuration files |
| site/data/q/obs.js | obs-16 | Splunk forwarder skips a file with a shared 300-byte header | less / less | Splunk Lantern, fishbucket and CRC |

The two obs.js items have roles support and devops only, as the prompt asks.

### Term files

- site/data/t/k8s.js: kube-proxy (support less, devops more), k8s-operator (less / less). The operator card matches only "Kubernetes operator" and "operator pattern", so the plain word "operator" elsewhere is not linked.
- site/data/t/obs.js: datadog-agent (more / more), dogstatsd, unified-service-tagging, apm-agent, universal-forwarder (less / less each).

### Second pass: follow-ups for the other More important topics (site/data/interview/devops-deep.js)

The coordinator asked for 2 or 3 follow-ups on each More important topic that had none. 25 rows. For `pull` and `oomk`, the `add` call's empty `next` became a list. The other 7 topics got new `add` calls after the azure one. The `post` and `ai` topics have a model answer from the owner's own work (basis work). Their new follow-ups give a method only and tell no story about the owner.

| Topic | Follow-ups added, in interviewer order | Source keys |
|---|---|---|
| dfail | `COPY` says not found, but the file is there. The build machine says `no space left on device`. | d-ctx, d-df, d-log |
| pending | The event is about a volume claim. It's a taint: do you just add a toleration? Can a Pod be Pending after it has a node? | k-sc, k-pv, k-taint, k-life |
| pull | How does a Pod get the login for a private registry? Which pull policy? Many new nodes hit the registry's limit. | k-images, a-ecrpull, d-hub |
| oomk | A kill at the limit or a node out of memory? Should every container have a memory limit? Memory climbs for days: is it a leak? | k-mem, k-evict, k-res, k-qos |
| failed | A test fails one run in ten. The job was killed with no message. How would you make a failed run explain itself? | dora-test, bash-exit, g-syntax, g-expr, g-artifacts |
| post | One person's command caused it: how do you stay blameless? How do the actions get done? Who should read it? | s-post |
| rounds | Preparing without knowing the format. Knowing the answer at once in a live round. A broken system with someone playing the customer. | e-gd-gl, e-gd-dd |
| ticket | The customer is angry and wants a call. The cause was our bug. The workaround you sent doesn't work. | none (method only) |
| ai | AI tools are allowed: how do you use them? A command that looks right, on production? What you never paste in. | e-hn-ai |

Facts checked for this pass on 2026-12-23: the WaitForFirstConsumer binding mode (StorageClasses page), pull secrets limited to the Pod's namespace, pull secrets on a service account, and the three pull policies (Images page), the blameless definition, sharing and review of postmortems (SRE book, postmortem culture), `failure()` (GitHub expressions), and what the build context lets `COPY` see (Docker build context). I couldn't confirm the default job timeout in GitHub Actions on the page, so the text names `timeout-minutes` without a number.

### Not changed

- Study guide site/data/guide/devops.js: no change. The gaps were follow-up questions and product primers, which fit interview topics better than a new guide h3.
- devops-review.js, devops-patterns.js, devops-scenarios.js, devops-practice.js: no change.

## 5. Tag changes and evidence

| Item | Old tag | New tag | Evidence |
|---|---|---|---|
| devops#scale (Autoscaling: more Pods, bigger Pods, more nodes) | Less important | More important | 4 rows from 4 sources: DEV-65 (Cluster Autoscaler and CoreDNS deep dive, Glassdoor 2025), DEV-79 (traffic doubles and Pods won't scale, vendor guide 2025), SRE-74 (Pods slow to start at high traffic, blog 2025), DEV-67 (platform that scales by itself, Glassdoor 2025). The depth file counts "scale" in 4 postings, and the CKA curriculum includes workload autoscaling. |

New tags on new items:

- devops#ddagent: More important. 3 rows (TSED-02, TSED-03, TAM-11) from 3 report pages.
- devops#newrelic: More important. 3 rows (TAM-05, TAM-06, TSED-35) from 2 report pages. The `why` line says it matters mainly for New Relic interviews.
- devops#splunk: Less important. 2 rows (TAM-07, TSED-39).
- devops#azvm: Less important. 2 rows (TSEC-06, TSEC-07), both Microsoft support.

Considered and left alone: devops#ansible stays Less important (2 rows, DEV-59 and TSED-30; DEV-69 is about automating infrastructure in general and doesn't name Ansible). devops#rbac stays Less important (DEV-48 and DEV-49, one employer). devops#gitops, devops#git and devops#dnet have 1 row each and stay Less important.

Changed later on 2026-12-23, by the owner's rule that the postings decide where reports are thin: devops#git, devops#gitops, devops#ansible, devops#gha, devops#helm, devops#rbac, devops#ingress, devops#drain and devops#drift are now More important. The counts are in sections 1.3 and 1.7 of `depth-certs-and-postings.md`, and in `research_notes/containers-and-pipelines-2026-12-22/survey-method.md`. devops#dnet and devops#windows stay Less important.

## 6. Top 5 for the owner to study first in this area

1. **CrashLoopBackOff, start to finish** (devops#crash, with devops#probes and devops#oomk). 6 rows, the most-asked single case; the new follow-ups cover an empty log, a probe that kills a healthy app, and exit 137 without OOMKilled.
2. **How a cluster works, and what breaks when the control plane goes** (devops#pods). 7 rows: why Kubernetes, the parts of a cluster, etcd, Deployment or StatefulSet.
3. **Services, kube-proxy and DNS** (devops#svc). 4 rows directly, plus DEV-44 and DEV-65 on load balancing and CoreDNS.
4. **A pipeline, step by step** (devops#pipe). 6 rows, including continuous testing and one shared pipeline for many services.
5. **Dockerfiles and multi-stage builds, then Compose** (devops#image, devops#dnet). 5 rows on Dockerfiles and 4 on Docker basics.

If a Datadog or New Relic interview comes up, study devops#ddagent or devops#newrelic first instead: those reports center on a hands-on agent task.

## Shared file changes for the coordinator

1. site/data/subjects.js, subject id `monitoring`, field `read`: add `devops#ddagent devops#newrelic devops#splunk` at the end, so it reads `'devops#signals devops#mlt devops#slo devops#alert devops#ddagent devops#newrelic devops#splunk'`.
2. site/data/subjects.js, subject id `azure`, field `read`: add `devops#azvm` at the end, so it reads `'dai-ops devops#azure devops#azvm'`.
3. No new files, so no files.js entry is needed. The 7 new quiz items and 7 new terms are already in picks.js through the subjects' `rest` and `all` fields (docker: dkr-13; k8s: k8s-19, k8s-20, kube-proxy, k8s-operator; terraform: iac-15; monitoring: obs-15, obs-16, sre-14 and the 5 obs terms), but picks.js still says it is out of date, so run `node tools/subject-picks.js` after changes 1 and 2.

Gaps outside my files, for other owners:

- **Network guide (AWS networking), rows DEV-13, DEV-15, DEV-16 stay Shallow.** DEV-13: pointing a domain at an EC2 server, an A record to an Elastic IP compared with an alias record, which works only for some AWS targets. DEV-15: why two VPCs can't simply talk through an internet gateway or a NAT gateway, and what peering or a transit gateway changes. DEV-16: whether a new EC2 instance gets a public IP (the subnet's auto-assign setting, which is on in a default VPC's subnets and off in a new subnet) and that a security group allows no inbound traffic until a rule says so. These are AWS-service questions, so I did not write them in the devops guide.
- **Design round: DEV-67 stays Shallow; SRE-94 is now Covered.** SRE-94 asks for a metrics ingestion and alerting system at scale; DEV-67 for a platform where users upload a runtime and it scales by itself. The new follow-ups on missing or late metrics (devops#mlt) and autoscaling (devops#scale) give the building blocks. After this map was written, the design pass added devops#sre-metricsys (Design metrics and alerting) to devops-topics-5.js, and the coordinator rescored SRE-94 as Covered against it. DEV-67 still has no worked design.
- **TAM-25 stays Missing.** It asks what you know about IoT, SaaS and on-premises Microsoft products, which is product knowledge for a Microsoft account job and fits none of my files.
- **DEV-59** also asks .NET development questions, which are outside this area.

## 8. check-data.js result and open items

`node check-data.js` from REPO, run after the last edit: 20 problems in all, none in my files except the 4 expected ones for the items proposed above:

```
  subjects: devops#azvm belongs to no subject
  subjects: devops#ddagent belongs to no subject
  subjects: devops#newrelic belongs to no subject
  subjects: devops#splunk belongs to no subject
```

The other 16 belong to other sessions' files (devops-topics-5.js and linux-topics-3.js not listed in files.js, and linux, network, support and db topics with no subject). The devops guide now reports 52 topics, 79 model answers, 47 scenarios, 52 practice questions and 479 sources, all used. `node tools/subject-picks.js --check` says picks.js is out of date; I did not run subject-picks itself.

After the second pass (run again later on 2026-12-23): 4 problems, none in my files. The coordinator's shared changes are in, so the 4 devops items above have a subject now. What's left belongs to other sessions: `data/interview/aieng-review.js` and `data/interview/aieng-sources.js` are not listed in data/files.js, `interview network: source codedeploy-agent-config is not used`, and `interview db: source pg_versions is not used`. The devops guide reports 63 topics (devops-topics-5.js is now loaded), 90 model answers and 506 sources, all used. Every More important topic in it has follow-up rows.

Open items:

- The 6 rows left Shallow or Missing, listed above.
- The New Relic primer covers the Node.js and Python agents only. Other languages (Java, .NET, Go, PHP, Ruby) were not checked.
- The Splunk primer covers file monitoring on a forwarder. Searches in Splunk's search language were not covered, because no row asks for them.
