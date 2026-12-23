# Map: DEVOPS rows (Kubernetes, Docker, CI/CD, Terraform, Ansible, clouds, Git, monitoring, SLOs, monitoring products), 2026-12-23

Status: before scores written first (step 1). After scores, edits and tags follow below.

## Before scores (step 1, written before any edit)

86 rows. Covered 39, Shallow 37, Missing 10.

| ID | Topic | Site item before | Before |
|---|---|---|---|
| DEV-07 | T1 CrashLoopBackOff | devops#crash | C |
| DEV-77 | T1 CrashLoopBackOff | devops#crash (one sentence on empty logs) | S |
| DEV-86 | T1 CrashLoopBackOff | devops#crash | C |
| DEV-87 | T1 CrashLoopBackOff | devops#probes, devops#crash table | C |
| SRE-23 | T1 CrashLoopBackOff | devops#oomk, devops#dexit | C |
| SRE-85 | T1 CrashLoopBackOff | devops#crash, live rounds | C |
| DEV-08 | T2 Services | devops#svc (three types in one line, no ExternalName) | S |
| DEV-31 | T2 Services | devops#svc | C |
| DEV-36 | T2 Services | devops#svc (no kube-proxy) | S |
| DEV-89 | T2 Services | devops#svc, devops#ingress | S |
| DEV-10 | T3 Architecture | devops#pods, devops#pending | C |
| DEV-19 | T3 Architecture | devops#pods (no "why Kubernetes") | S |
| DEV-27 | T3 Architecture | devops#probes, devops#pods (no control plane failure) | S |
| DEV-30 | T3 Architecture | devops#pods (four parts named) | S |
| DEV-88 | T3 Architecture | devops#pods deep | C |
| DEV-92 | T3 Architecture | devops#pods table | S |
| TSED-14 | T3 Architecture | devops#image next, dkr-09 | C |
| DEV-50 | T4 Resources | devops#res | C |
| DEV-90 | T4 Resources | devops#res | C |
| DEV-65 | T5 Autoscaling | devops#scale, devops#svc deep | S |
| DEV-79 | T5 Autoscaling | devops#scale, devops#pending | C |
| SRE-74 | T5 Autoscaling | devops#scale (one line) | S |
| DEV-62 | T6 General rounds | devops guide | C |
| DEV-64 | T6 General rounds | devops guide, network#apigw, design#migrate | C |
| DEV-66 | T6 General rounds | devops guide, devops#coding | C |
| DEV-75 | T6 General rounds | devops guide, devops#coding | C |
| TSED-53 | T6 General rounds | devops guide | C |
| DEV-48 | T7 Platform | devops#rbac | S |
| DEV-49 | T7 Platform | devops#res, devops#state | S |
| DEV-67 | T7 Platform | devops#design, devops#scale | S |
| DEV-51 | T8 GitOps | devops#gitops | S |
| DEV-78 | T9 K8s cases | devops round-1, cs-back | C |
| DEV-81 | T9 K8s cases | devops#dfail, sc-diff | C |
| DEV-05 | T10 Dockerfiles | devops#image, sup-dep-tools | S |
| DEV-09 | T10 Dockerfiles | devops wr-docker (Python only) | S |
| DEV-32 | T10 Dockerfiles | devops#image | C |
| DEV-43 | T10 Dockerfiles | devops#image deep, sup-dep-tools | C |
| DEV-61 | T10 Dockerfiles | devops Docker topics | C |
| DEV-20 | T11 Docker basics | none (Compose named in passing) | M |
| DEV-39 | T11 Docker basics | devops#pipe, sup-dep-basics | S |
| DEV-40 | T11 Docker basics | devops#dfail, devops#dexit | S |
| TSED-36 | T11 Docker basics | dev-docker, devops#image | C |
| DEV-37 | T12 Container exits | devops#dexit | C |
| DEV-12 | T13 Pipelines | devops wr-flow, devops#pipe | C |
| DEV-21 | T13 Pipelines | devops#pipe, devops#gha, devops#jenkins | C |
| DEV-45 | T13 Pipelines | devops#jenkins | C |
| DEV-46 | T13 Pipelines | devops#pipe (no definition) | S |
| DEV-58 | T13 Pipelines | devops#gha, devops#pipe | S |
| TAM-33 | T13 Pipelines | devops guide | C |
| DEV-28 | T14 Release safety | devops#cisecret, devops#rollout | C |
| SRE-19 | T14 Release safety | devops round-1, cs-back, devops#post | C |
| DEV-80 | T15 Slow pipeline | devops#slow | C |
| DEV-34 | T16 Azure | devops#azure | S |
| TSEC-01 | T16 Azure | dai-ops (Identity and secrets) | C |
| TSEC-06 | T16 Azure | none | M |
| TSEC-07 | T16 Azure | none (RDP named in devops#windows) | M |
| TAM-25 | T16 Azure | none | M |
| DEV-35 | T17 Terraform state | devops#state | C |
| DEV-03 | T18 Terraform code | devops#apply breaks (for_each named) | S |
| DEV-69 | T18 Terraform code | devops#state, devops#apply, devops#ansible | C |
| DEV-85 | T19 Terraform layout | sup-dep-terraform (Modules, Workspaces) | S |
| DEV-91 | T19 Terraform layout | sup-dep-terraform | S |
| DEV-59 | T20 Ansible | devops#ansible, sup-dep-tools | S |
| TSED-30 | T20 Ansible | devops#ansible, sup-dep-tools | S |
| DEV-42 | T21 Git | devops#git (no branch delete) | S |
| DEV-02 | T22 AWS networking | network#peer | C |
| DEV-13 | T22 AWS networking | web#s3-web, network#eip, network#records | S |
| DEV-14 | T22 AWS networking | network#route, network#subnet | C |
| DEV-15 | T22 AWS networking | network#peer, network#tgw | S |
| DEV-16 | T22 AWS networking | network#subnet, network#vpc, network#eip | S |
| DEV-17 | T23 IAM role | sup-core, web#iam | C |
| DEV-44 | T24 What to watch | devops#azure (Container insights), devops#res | S |
| SRE-33 | T24 What to watch | devops#signals, linux#memory, linux#oom | S |
| DEV-84 | T25 Alerts | devops#alert | C |
| SRE-84 | T26 SLO | devops#slo, devops#alert | S |
| SRE-94 | T27 Metrics design | devops#design, devops#mlt | S |
| SRE-95 | T27 Metrics design | none | M |
| TSED-02 | T28 Datadog | support s-agent | S |
| TSED-03 | T28 Datadog | none | M |
| TAM-11 | T28 Datadog | devops#mlt, devops#signals (no product) | S |
| TAM-05 | T29 New Relic | none | M |
| TAM-06 | T29 New Relic | none | M |
| TSED-35 | T29 New Relic | none | M |
| TAM-07 | T30 Splunk | sol-obs (Sumo Logic) | S |
| TSED-39 | T30 Splunk | none | M |
| TAM-41 | T31 Migration | design#migrate | C |
