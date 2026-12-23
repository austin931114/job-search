# DevOps, SRE, platform and cloud operations prep: verification of 2026-12-23

Scope: the four study sections in `site/data/guide/devops.js` (dev-docker, dev-k8s, dev-pipe, dev-sre), the quiz and term files for docker, k8s, pipetools, sre, obs and devsecops, `site/data/scen/devops.js`, the interview guide `site/data/interview/devops-*.js`, and the research notes 23 and 30. Pages were read on December 23, 2026. Current as of that date, for US jobs.

Files changed:

- `site/data/guide/devops.js`
- `site/data/interview/devops-sources.js`, `devops-review.js`, `devops-topics-1.js`, `devops-topics-2.js`, `devops-topics-3.js`, `devops-topics-4.js`, `devops-deep.js`
- `site/data/q/k8s.js`
- `research/23-containers-and-pipelines-2026-12-22.md`, `research/30-devops-interview-experiences-2026-12-22.md` (a dated section "Verification, 2026-12-23" at the end of each)

Not changed after checking: `site/data/scen/devops.js`, `site/data/interview/devops-scenarios.js`, `devops-patterns.js`, `devops-practice.js`, and the term files `site/data/t/docker.js`, `k8s.js`, `pipetools.js`, `sre.js`.

## Counts

| What | Count |
|---|---|
| Facts checked against a primary page | 132 (Docker 11, Kubernetes 27, EKS 6, AKS 14, Azure Pipelines, Bicep and Azure Monitor 14, GitHub Actions 20, Helm 2, CloudFormation 7, Terraform 4, Jenkins 2, SRE books, Prometheus, OpenTelemetry and PagerDuty 11, Windows and PowerShell 12, sums in the scenarios 2) |
| Facts fixed | 2, both the same imprecise wording about image pulls since Kubernetes 1.35 |
| Wrong facts found | 0 |
| Topics added | 3: interview topics `azure` and `windows`, and the study part "Upgrading the cluster" in dev-k8s |
| Smaller additions | 9 follow-up or deeper points (ingress 2, scale 1, drain 4, cfn 1, image 1), 4 quick-review lines, 25 sources (a new source group "Azure and Windows" with 20, plus 5 others) |
| Tags added | 3 (azure: More important, windows: Less important, "Upgrading the cluster": Less important) |
| Tags changed | 1 quiz item, 2 role tags: k8s-12 (Helm) from More important to Less important for support and for devops |
| "Why this tag" added | 7 topics: azure, windows, drain, helm, jenkins, cfn, ansible |
| Study parts given a 60-second answer and a Key terms line | 14 of 14 More important parts in the four study sections (was 0) |
| "In one minute" boxes updated | 4 of 4 (each now lists every More important point of its section) |
| Interview topics given Key terms (3 to 6 term cards) | 35: all 32 More important topics, plus drain, ansible and windows (was 0) |

Interview guide after the change: 48 topics (32 More important, 16 Less important), 75 model answers, 426 sources used. Every More important topic has a model answer of 75 to 225 words; the two new ones take about 67 and 56 seconds.

## Fact fixes

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `site/data/interview/devops-deep.js`, topic `pull`, deeper level | "Since version 1.35, it also checks for a private image that this Pod's login may pull it, and pulls again if the login has changed." | Since 1.35, for a private image, the node checks that this Pod's own login has pulled that image before. If the Pod brings a login the node hasn't used for it, such as a new pull secret, the node asks the registry again, so a bad login can fail even when the image is on the node. | [Kubernetes: Images](https://kubernetes.io/docs/concepts/containers/images/) |
| `site/data/q/k8s.js`, k8s-02, explanation | "So an expired login or a blocked network often shows up only when a new node needs it. Since version 1.35, a changed login can also make the other nodes pull again." | "...often shows up only on a node that doesn't have the image yet. Since version 1.35, a node also asks the registry again for a private image when a Pod brings a login that the node hasn't used for that image, such as a new pull secret." | [Kubernetes: Images](https://kubernetes.io/docs/concepts/containers/images/) |

The old words were searched in `site/data` (all files of this family), research notes 23 and 30, and `private/`. No other copy. Research note 23, topic 10, already said it correctly. `private/` doesn't exist on this computer, so no private guide needed the change.

## 1. Which claims are wrong or outdated?

### Takeaway

None of the checked claims were wrong. One wording was vague enough to mislead (the 1.35 image credential check), and it is fixed in two places. The dated facts that matter most this month all still hold: Kubernetes 1.38 is the newest release, Ingress NGINX gets no fixes, `pull_request_target` is blocked by default in public repositories, Helm 3 support ends February 10, 2027, and CloudFormation express mode turns rollback off.

### Cited Findings

Docker
- Exit code 125 means the Docker daemon failed, 126 that the command can't be invoked, 127 that it can't be found. [Docker: Running containers](https://docs.docker.com/engine/containers/run/#exit-status)
- `docker stop` waits 10 seconds on Linux containers and 30 on Windows containers before it kills. [docker container stop](https://docs.docker.com/reference/cli/docker/container/stop/)
- Containers on the default bridge network can't reach each other by name; a user-defined bridge gives name resolution. [Bridge network driver](https://docs.docker.com/engine/network/drivers/bridge/)
- `on-failure` doesn't restart a container after the daemon restarts. [Start containers automatically](https://docs.docker.com/engine/containers/start-containers-automatically/)
- The `json-file` driver rotates logs only with `max-size` and `max-file`. [JSON File logging driver](https://docs.docker.com/engine/logging/drivers/json-file/)
- The cache checksum for `COPY` ignores modification times. [Build cache invalidation](https://docs.docker.com/build/cache/invalidation/)
- With host networking, published ports are ignored with a warning. [Host network driver](https://docs.docker.com/engine/network/drivers/host/)
- BuildKit became the default builder on Linux in Engine 23.0.0 (2023-02-01); `DOCKER_BUILDKIT=0` still selects the old builder. [Engine 23.0 release notes](https://docs.docker.com/engine/release-notes/23.0/) BuildKit skips unused stages and builds independent stages in parallel. [BuildKit](https://docs.docker.com/build/buildkit/)
- The Docker 29 client wording "failed to connect to the docker API" is in the client source. [moby client errors.go](https://github.com/moby/moby/blob/docker-v29.9.2/client/errors.go)

Kubernetes
- 1.38.0 came out on 2026-12-16; branches are kept for 1.38, 1.37 and 1.36; end of life 1.36 on 2027-06-28, 1.37 on 2027-10-28, 1.38 on 2028-02-28. [Kubernetes releases](https://kubernetes.io/releases/), [v1.38 announcement](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)
- About 14 months of patches: 12 months standard, then 2 months of maintenance mode for CVEs and critical fixes. [Patch releases](https://kubernetes.io/releases/patch-releases/)
- A kubelet must not be newer than the API server and may be up to three minor versions older. [Version skew policy](https://kubernetes.io/releases/version-skew-policy/)
- kubeadm: skipping minor versions is unsupported; upgrade the first control plane node, then the others, then workers; drain a node before its kubelet upgrade. [Upgrading kubeadm clusters](https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/)
- CrashLoopBackOff waits 10, 20, 40 seconds and so on, up to 300 seconds, and resets after 10 minutes of running; image pull back-off also stops growing at 300 seconds. [Pod lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/), [Images](https://kubernetes.io/docs/concepts/containers/images/)
- Since 1.35 (KubeletEnsureSecretPulledImages, beta and on by default), the kubelet checks credentials for every image that needs them, even when the image is already on the node. [Images](https://kubernetes.io/docs/concepts/containers/images/)
- Ingress is frozen and the Gateway API is recommended. [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) Ingress NGINX retired in March 2026. [Kubernetes blog](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/)
- Deployment defaults: `maxSurge` and `maxUnavailable` 25%, `progressDeadlineSeconds` 600. [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- HPA formula with a ceiling and a 0.1 tolerance. [Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/)
- ConfigMap data is limited to 1 MiB, and environment variables don't update. [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/)
- Default tolerations of 300 seconds for not-ready and unreachable nodes. [Taints and tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)
- Job `backoffLimit` 6; CronJob `concurrencyPolicy` Allow by default. [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/), [CronJobs](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/)
- Eviction under pressure: BestEffort, then Burstable, then Guaranteed. [Pod QoS classes](https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/)
- `ndots:5` in Pod DNS. [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) Events kept 1 hour by default (`--event-ttl`). [kube-apiserver](https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/) `400m` of memory means 0.4 bytes; a limit without a request copies the limit. [Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)

EKS and AKS
- EKS updates one minor version at a time; kubelet up to three minors older since 1.28; the control plane can roll back to the previous minor version within 7 days; order control plane, nodes, add-ons. [EKS: update a cluster](https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html)
- EKS 1.28 and newer encrypt all Kubernetes API data by default with an AWS owned key. [EKS envelope encryption](https://docs.aws.amazon.com/eks/latest/userguide/envelope-encryption.html)
- AKS supports three GA minor versions (N, N-1, N-2) under a 12-month policy, plus platform support for N-3. From June 1, 2027, AKS upgrades a cluster that stays on an unsupported version past a 60-day grace period; that upgrade doesn't follow the maintenance window and can override a PodDisruptionBudget. [AKS supported versions](https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions)
- AKS managed NGINX (application routing add-on) gets only critical security patches, through November 2026. [AKS blog](https://blog.aks.azure.com/2025/11/13/ingress-nginx-update)

GitHub Actions
- OIDC subject claims include IDs for repositories created, renamed or transferred after July 15, 2026. [GitHub OIDC reference](https://docs.github.com/en/actions/reference/security/oidc)
- `pull_request_target` blocked by default in public repositories from December 2, 2026. [GitHub changelog](https://blog.github.com/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/)
- `actions/checkout` refuses to check out a fork's head under `pull_request_target`, backported from July 20, 2026 to floating major tags; SHA, minor and patch pins keep the old behavior. [GitHub changelog](https://blog.github.com/changelog/2026-06-18-safer-pull_request_target-defaults-for-github-actions-checkout/)
- The cache holds 10 GB per repository by default, and entries not used for 7 days are removed. [Dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)
- Secrets aren't passed to workflows from forks. [Using secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- Workflow dependency lockfiles. [Lockfiles](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles)
- Newest major versions used on the site: checkout v7, setup-python v7, configure-aws-credentials v6 (needs `id-token: write`; trust on `aud` and `sub`). [actions/checkout](https://github.com/actions/checkout), [OIDC in AWS](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)

Helm, CloudFormation, Terraform, Jenkins
- Helm 3 security fixes end February 10, 2027. [Helm blog](https://helm.sh/blog/helm-v3-end-of-life)
- CloudFormation express mode: a resource counts as done when its API call succeeds; rollback is off unless `disableRollback` is set to false; use it for development and the default mode for production. [Express mode](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html) Preserving provisioned resources doesn't work for updates that replace a resource. [Failure options](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html)
- S3 backend locking with `use_lockfile`; DynamoDB locking is deprecated. [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) `-parallelism` defaults to 10. [terraform apply](https://developer.hashicorp.com/terraform/cli/commands/apply) `-detailed-exitcode` gives 0, 1 or 2. [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan)
- Jenkins takes a node offline when disk space or other values cross a threshold. [Managing nodes](https://www.jenkins.io/doc/book/managing/nodes/) Set the built-in node to 0 executors. [Controller isolation](https://www.jenkins.io/doc/book/security/controller-isolation/)

Monitoring and incidents
- Burn rate table: 14.4 over 1 hour (5-minute short window) for 2% of budget, page; 6 over 6 hours (30 minutes) for 5%, page; 1 over 3 days (6 hours) for 10%, ticket. [SRE workbook: alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- 99.9% over 30 days allows about 43 minutes. [SRE book: availability table](https://sre.google/sre-book/availability-table/)
- `rate()` for alerts, `irate()` only for fast graphs, rate before aggregating; `histogram_quantile` with `sum by (le)`. [Prometheus functions](https://prometheus.io/docs/prometheus/latest/querying/functions/), [Histograms](https://prometheus.io/docs/practices/histograms/)
- Head sampling can't keep every trace that has an error; that needs tail sampling. [OpenTelemetry: sampling](https://opentelemetry.io/docs/concepts/sampling/)
- PagerDuty's internal liaison updates executives roughly every 30 minutes. [PagerDuty incident response](https://docs.pagerduty.com/ops-guides/incident-response-guide/during-an-incident)

### Inferences

- "A new minor version comes out about every four months" (in the new follow-up of the drain topic) comes from the end-of-life dates on the releases page, which are four months apart. The page doesn't state the cadence in words.
- The site's facts were already checked on 2026-12-22. The low error rate fits that; the remaining risk is in claims taken only from source code (listed in research note 23, "What I could not confirm").

### Gaps

- Not re-checked this time: the Terraform error texts read from source code, the Jenkins Groovy-on-controller advice, the Ansible module details, the Argo CD self-heal and prune defaults, and every interview report already counted in note 30.
- The quiz items in `site/data/q/obs.js` and `site/data/q/devsecops.js` that belong only to the solutions role (Sumo Logic, Cloud SIEM, GitLab Ultimate) were not reviewed. That area is not this slice. A spot check of their term cards found nothing wrong (OTLP ports 4317 and 4318 and paths `/v1/traces`, `/v1/metrics`, `/v1/logs` match the OTLP specification).

## 2. What do DevOps, SRE, platform and cloud operations interviews test?

### Takeaway

The same five areas come up for all four job types: pipelines, Kubernetes, monitoring with incidents, a troubleshooting conversation, and some coding. Postings add infrastructure as code and one cloud. Near Washington, Azure matters more than the guide assumed. No source gives a per-question frequency, and the counts below are small.

### Cited Findings

- 721 DevOps and platform postings (88 in Northern Virginia and DC), counted 2026-12-22: monitoring 76% (NoVA 67%), infrastructure as code 68% (77%), Kubernetes 66% (76%), Python 66%, AWS 64% (69%), CI/CD 63% (73%), troubleshooting 61%, Terraform 58% (61%), containers 55% (75%), on-call 55% (34%), networking 53%, Linux 40% (52%), Azure 31% (39%), Docker by name 28% (41%), Ansible 23% (34%), GitOps 22%, GitHub Actions 18% (7%), GitLab 17% (27%), Helm 15% (24%), Jenkins 14% (22%), CloudFormation 10% (17%), service mesh 7%, any clearance wording 22% (78%). Research note 23, "Posting survey".
- One vendor's count of 134 recorded DevOps interviews: CI/CD 50%, Kubernetes 40%, monitoring and logging 36%, debugging 32%. The vendor sells an interview assistant, so treat it with care. [MeetAssist (vendor)](https://meetassist.io/interview-questions/devops-engineer)
- 12 longer accounts from experienced candidates: all had coding (7 an algorithm puzzle), 11 a behavior or manager round, 8 Linux, 7 design, 7 troubleshooting, 5 monitoring or incidents, 4 networking, 4 containers or Kubernetes. Research note 30, with links such as [Etsy SRE](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience), [Apple SRE](https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience), [Google SRE](https://bala-krishnan.com/posts/google-sre-onsite/).
- GitLab's infrastructure hiring looks at Linux administration, CI/CD, a language, monitoring, cloud and containers, and on-call. [GitLab handbook](https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/)
- AI tool rules differ by employer and round. [Datadog](https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/), [Red Hat](https://www.redhat.com/en/jobs/ai-usage-guidelines)
- The 10 DevOps, SRE, platform and cloud operations postings saved in `career-data/jds/` (counted by keyword on 2026-12-23): Azure 6, Kubernetes 4, Terraform 4, AWS 4, Python 4, on-call 4, AKS 3, PowerShell 3, Windows 3, Ansible 2, Jenkins 2, Azure DevOps 2, cost 2, Helm 1, GitHub Actions 1, Bicep 1, Azure Monitor 1.
- New searches on 2026-12-23 for interview reports from the employers behind those saved postings found few or none for these jobs. What search results showed: a recruiter screen, a hiring manager, a panel, technical questions at a high level. Short LinkedIn self-reports list Pods, Deployments, ReplicaSets, Services, ConfigMap compared with Secret, Deployment compared with StatefulSet, CrashLoopBackOff, Terraform state recovery, and Linux permissions and a slow server. These are unnamed and not counted.

Coverage table (sources counted: the 721-posting survey, the 134-interview vendor count, 12 experienced accounts, 7 early-career accounts, 5 employer pages, 10 saved postings)

| What is tested | DevOps engineer | SRE | Platform engineer | Cloud operations | Sources | Site covers |
|---|---|---|---|---|---|---|
| Pipelines, failed builds, release and rollback | Core | Often | Core | Often | Postings 63%, vendor 50%, 4 of 12 accounts | Yes (pipe, failed, rollout, dev-pipe) |
| Kubernetes objects and the four bad states | Core | Often | Core | Sometimes | Postings 66%, vendor 40%, 4 of 12 | Yes (10 More important topics, dev-k8s) |
| Cluster upgrades, node pools | Sometimes | Rare | Core | Sometimes | kubeadm, EKS and AKS pages; 3 of 10 saved postings name AKS | Added (dev-k8s part, drain follow-ups) |
| Docker images, exit codes, networking | Core | Sometimes | Core | Sometimes | Postings 55% containers, 28% Docker | Yes (dev-docker, 6 topics) |
| Terraform state, plan, partial apply | Core | Sometimes | Core | Core | Postings 58% Terraform, 68% any IaC, 2 of 12 | Yes (state, apply, drift) |
| CloudFormation | Rare | Rare | Rare | AWS jobs | Postings 10% | Yes (cfn, kept More important for AWS support) |
| Ansible | Sometimes | Rare | Rare | Often | Postings 23% (NoVA 34%), 2 of 10 saved | Yes (ansible, Less important, why added) |
| Azure (AKS, Pipelines, Bicep, Monitor) | NoVA often | Rare | NoVA often | Often | Postings 31% (NoVA 39%), 6 of 10 saved | Added (azure, More important) |
| Windows Server and PowerShell | Rare | Rare | Rare | Sometimes | 3 of 10 saved; no survey count | Added (windows, Less important) |
| Monitoring, SLOs, alerts | Core | Core | Often | Core | Postings 76%, vendor 36%, 5 of 12 | Yes (signals, mlt, slo, alert, dev-sre) |
| Incidents and on-call | Often | Core | Often | Core | Postings 55%, 5 of 12 | Yes (incident, post, incident guide) |
| Linux troubleshooting | Often | Core | Often | Core | 8 of 12, postings 40% | Yes, in `?guide=linux` |
| Networking | Often | Core | Often | Often | 4 of 12, postings 53% | Yes, in `?guide=network` |
| Coding: log script or small tool | Often | Often | Often | Sometimes | 4 to 7 of 12 | Yes (script, coding) |
| Coding: algorithm puzzle | Sometimes | Often at large firms | Sometimes | Rare | 7 of 12, mostly very large firms | Partial (linked to the solutions guide) |
| System design | Sometimes | Often | Often | Rare | 7 of 12 | Yes (design, design guide) |
| Cost of a cluster | Rare | Rare | Sometimes | Sometimes | 2 of 10 saved | Partial (one follow-up in scale) |
| Image scanning, supply chain | Sometimes | Rare | Sometimes | Sometimes | No count | Partial (supply, Less important) |
| Behavior and resume | Core | Core | Core | Core | 11 of 12 | Yes, in `?guide=support` and behavioral pages |

### Inferences

- "Core", "Often", "Sometimes" and "Rare" per job type are my reading of the sources above. The survey doesn't split DevOps, SRE and platform postings, and the accounts are mostly SRE jobs at very large companies.
- For this owner, applying in Northern Virginia or remote, Azure is the biggest coverage gap that postings show. The interview accounts don't ask about it, so it's knowledge for the posting and the technical screen, not a known interview round.

### Gaps

- No source counts what contractors, banks and agencies near Washington ask in these interviews.
- Glassdoor, Reddit, Blind and LinkedIn were read only through search results.

## 3. What was missing?

### Takeaway

Azure was the one real gap, and it is now a More important topic. Windows Server got a Less important topic, and cluster upgrades a Less important study part. Ansible, Python automation, on-call, networking for SRE and image scanning were already covered. Cost is covered only by one follow-up.

### Cited Findings

- Azure for DevOps: AKS system and user node pools, at least two nodes in a production system pool and three recommended [AKS system pools](https://learn.microsoft.com/en-us/azure/aks/use-system-pools); ACR joined with `az aks update --attach-acr`, which gives the kubelet identity the AcrPull role, and `az aks check-acr` to test it [ACR with AKS](https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration); Workload ID with an annotated service account and the Pod label `azure.workload.identity/use: "true"` [Workload ID](https://learn.microsoft.com/en-us/azure/aks/workload-identity-overview), [deploy Workload ID](https://learn.microsoft.com/en-us/azure/aks/workload-identity-deploy-cluster); Azure Pipelines stages, jobs, steps, agents, approvals and checks [key concepts](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/key-pipelines-concepts); workload identity federation recommended, because it "eliminates the need for secrets" [service connections](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure); Bicep has no state file and has what-if [Bicep](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview); Azure Monitor with managed Prometheus (PromQL), Managed Grafana and container logs in Log Analytics [Kubernetes monitoring](https://learn.microsoft.com/en-us/azure/azure-monitor/containers/kubernetes-monitoring-overview), queried with KQL [Log Analytics](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-overview).
- Windows: `Get-Service` lists running and stopped services [Get-Service](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service); `Get-WinEvent` reads System and Application logs, newest first [Get-WinEvent](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent); `Test-NetConnection -Port` reports `TcpTestSucceeded` [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection); `Get-NetTCPConnection -State Listen` [Get-NetTCPConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection); objects in the pipeline and `Where-Object` [about_Pipelines](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines); `$LASTEXITCODE` [about_Automatic_Variables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables); RemoteSigned is the default on Windows servers and the policy "isn't a security boundary" [about_Execution_Policies](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies); OpenSSH is installed but not enabled on Windows Server 2025, and an optional feature on 2019 and 2022 [OpenSSH for Windows](https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh-overview).
- Already covered: Python automation (topics `script` and `coding`, and the exercises), on-call (topics `alert` and `incident`, and `?guide=incident`), networking for SRE (`?guide=network`, linked from the study paths), image scanning (topic `supply`), Ansible (topic `ansible`).

### Inferences

- Cost needs no topic of its own for these jobs yet. Two of the ten saved postings name it, and no interview account asks it. The new follow-up in `scale` covers the usual first answer: requests decide the bill.

### Gaps

- No count of Windows or PowerShell in the 721-posting survey, so the Windows tag rests on 3 of 10 saved postings.

## 4. What is over-tagged?

### Takeaway

One quiz item was over-tagged: k8s-12 (what Helm adds) was More important for both roles, while Helm is in 15% of postings and the matching interview topic is Less important. It is now Less important for both. Everything else fits its evidence. CloudFormation stays More important because of the AWS support Deployment interviews, and its new "Why this tag" says it's Less important for other DevOps jobs.

### Cited Findings

- Helm in 15% of postings (24% in Northern Virginia), and in 2 interviews in the vendor's count. Research note 23, topic table.
- CloudFormation in 10% of postings, Terraform in 58%. Research note 23. The tracked AWS posting for a Deployment support engineer lists container orchestration. [Amazon posting](https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering)

### Inferences

- Under-tagged rather than over-tagged: Azure (fixed by the new topic) and cluster upgrades for platform jobs (explained in the drain topic's new "Why this tag").

### Gaps

- The quiz tags for support (most DevOps items are Less important for support and More important for devops) were kept as they are; this check didn't recount support interviews.

## 5. Is every More important topic easy to study?

### Takeaway

Now yes, for this slice. Before the check, the four study sections had no 60-second answers and no Key terms lines, and no interview topic listed its key terms. Now every More important study part has both, every "In one minute" box lists every More important point of its section, and every More important interview topic shows 3 to 6 term cards under "Key terms".

### Cited Findings

- Format copied from the support sections (`site/data/guide/support-deploy.js`): a callout "Say it in 60 seconds" with the question and the answer, then a line "Key terms:" with each term and its meaning.
- The 14 new spoken answers run 139 to 160 words, about 56 to 64 seconds at 150 words a minute.
- No work stories were added to any spoken answer. The new Azure answer mentions Terraform on Azure at Volvo Cars, which other tracked answers already say.

### Inferences

- Term cards come from the shared `site/data/t/` files, so a card's wording can change under the guide. That's intended: one definition per term.

### Gaps

- The interview topics' model answers were not timed one by one again; the checker confirms each is 75 to 225 words.

## Added topics and tag changes

| Change | Old | New | Reason | Evidence |
|---|---|---|---|---|
| Interview topic `azure`, "Azure for a DevOps or platform job: AKS, Pipelines and Bicep" | none | More important | 31% of postings, 39% in Northern Virginia, 6 of 10 saved postings | Survey in note 23; Microsoft pages above |
| Interview topic `windows`, "Windows Server and PowerShell, for a Linux person" | none | Less important | 3 of 10 saved postings; no interview account | Saved postings; Microsoft pages above |
| Study part "Upgrading the cluster" in dev-k8s | none | Less important (More important for platform jobs, said in the text) | Platform jobs run upgrades; accounts rarely ask | Kubernetes, EKS and AKS pages above |
| Quiz k8s-12, support | More important | Less important | Helm 15% of postings; topic `helm` is Less important | Note 23 |
| Quiz k8s-12, devops | More important | Less important | Same | Note 23 |

Also added, without a tag change: deeper points on Ingress NGINX and AKS application routing (topic `ingress`), a cost follow-up (topic `scale`), two follow-ups and two deeper points on upgrades (topic `drain`), an express mode point (topic `cfn`), a BuildKit point (topic `image`), and four quick-review lines (Dockerfile order, exec format error, no stored cloud keys, Azure names).

## Top 5 topics to study first

1. **Pipelines: design one, and sort a failed build** (topics `pipe`, `failed`, `cisecret`; section dev-pipe). CI/CD is the most asked area in the vendor's count (50%) and in 63% of postings.
2. **Kubernetes: the four bad states and a Service that doesn't answer** (topics `pending`, `pull`, `crash`, `oomk`, `svc`; section dev-k8s). 66% of postings, 40% of the counted interviews, and the core of every live repair round.
3. **Monitoring and incidents: four signals, SLOs, burn-rate alerts, the first 30 minutes** (topics `signals`, `slo`, `alert`, `incident`; section dev-sre). Monitoring is in 76% of postings, and 5 of 12 accounts had it.
4. **Terraform state and a failed apply** (topics `state`, `apply`). Infrastructure as code is in 77% of Northern Virginia postings.
5. **A log script and Linux fault finding, out loud** (topic `script`, and `?guide=linux`). All 12 accounts had coding, and 8 had Linux.

Then Azure (topic `azure`) if the posting names Azure or AKS, which most local ones do.

## Files of other areas, listed and not edited

- `site/data/guide/data-ai.js`, section `dai-ops` (data-ai area): covers Azure cloud operations. The new DevOps topic `azure` links the same ideas from the DevOps side; the two don't repeat each other's text, but the coordinator may want the subject page to show both (see below).
- `site/data/q/obs.js` and `site/data/q/devsecops.js`: the items for the solutions role only were not reviewed.

## Shared file changes for the coordinator

1. `site/data/subjects.js`, subject `azure`. Now:
   `read: 'dai-ops', all: 'ops' }`
   Change to:
   `read: 'dai-ops devops#azure', all: 'ops' }`
2. `site/data/subjects.js`, subject `os`. Now:
   `read: 'sup-osbasics', deeper: 'dct-cli', also: 'web#code-cs', all: 'osbasics', rest: 'linuxnet' }`
   Change to:
   `read: 'sup-osbasics', deeper: 'dct-cli devops#windows', also: 'web#code-cs', all: 'osbasics', rest: 'linuxnet' }`
3. `site/data/paths.js`, job family `devops`, round `tools`. Now `less: [..., 'compute', 'azure']`. Proposed: move it to `more` with a reason:
   `more: ['k8s-bad', 'k8s', 'docker', 'pipeline', 'terraform', 'release', 'why-that', ['azure', 'Named in 39% of Northern Virginia DevOps postings and in 6 of the 10 saved ones.']], less: ['ecs-eks', 'cfn', 'git', 'net-run', 'iam', 'compute'],`
   If the coordinator prefers to keep `azure` in `less` for remote jobs (24% of remote postings), use `['azure', 'More important if the posting names Azure or AKS.']` in `less` instead.
4. Then run `node tools/subject-picks.js` and `node check-data.js`. The change of k8s-12's tags may also change `site/data/picks.js`.

`node check-data.js` now (2026-12-23) reports exactly the two problems that changes 1 and 2 fix:

```
2 problems:
  subjects: devops#azure belongs to no subject
  subjects: devops#windows belongs to no subject
```

Nothing else in this slice's files is reported.
