# Research run on containers and delivery pipelines

An automated run on 2026-12-22: 5 search angles, 26 sources read, 130 claims taken from them. The 25 most important claims each went to three independent votes. 21 held up, 4 did not. Three of the 75 votes could not be cast, so three claims rest on two votes each.

It covers only Docker, the four Pod states and one employer. The rest of the guide was researched separately from the official documentation.

## Summary

This evidence answers only part of the question: it covers Docker, the four pod states you named, CPU and memory limits, and how one employer interviews. GitLab's Support Engineer technical interview is 90 minutes of live break-fix work on a server over SSH plus customer scenarios, so practice diagnosing broken systems, not just reciting definitions. The Docker facts that held up are about image layers, the build cache, volumes, bridge networks and exit codes. The Kubernetes ones show how to use `kubectl describe` and `kubectl logs` to tell scheduling, image pull, crash and memory failures apart. None of the confirmed claims covers Helm, GitHub Actions, Jenkins, Terraform, CloudFormation, Services, Ingress, ConfigMaps, Secrets or how probes work, and one employer is too little evidence for the importance tags or the top 20 list, so those parts still need research.

## Findings that held up

### 1. GitLab's Support Engineer technical interview is a 90-minute live session of break-fix and bug-fix scenarios plus customer scenarios. Candidates connect to a server over SSH from a Bash-style terminal. This describes one employer and one role, not support interviews in general.

Confidence: high. Votes: 3-0.

GitLab's candidate guide and its Support Engineer job description give the same format. The guide says 'Bash or similar' and suggests a cloud provider's free tier for people who cannot install software. Extra detail, read in the cited source but not voted on: the other stages are a take-home assessment with 6 calendar days to finish it, a 40-minute recruiter call, a 60-minute behavioral panel, and a 60-minute interview with a senior manager or director. The guide says you may use Google during the interview. It does not mention an algorithm or LeetCode-style coding round, although the take-home tells you to check that your scripts run. Confirm the stages with the recruiter.

Sources: <https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md>, <https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/>, <https://handbook.gitlab.com/job-description-library/engineering/support-engineer/>

### 2. To prepare for that interview, GitLab tells candidates to review Linux commands, SSH commands, PostgreSQL and Git, and to get hands-on practice with GitLab itself. CI/CD appears once in the guide, in the list of six areas GitLab looks for in applications: customer support, Linux administration, Git, CI/CD, the Rails/PostgreSQL console (or MVC framework or scripting experience), and DevOps methodologies. The guide's own text never names Docker, Kubernetes, Helm, Terraform or Jenkins, which does not show that they go untested.

Confidence: high. Votes: 3-0 and 3-0 (two merged claims).

The linked job description asks for experience with Git and CI/CD, and for candidates who appreciate the value of technologies like Kubernetes. The PostgreSQL study link opens a page on using PostgreSQL with the Docker executor in GitLab CI/CD. Extra detail, read in the cited source but not voted on: GitLab's separate infrastructure guide, which covers Site Reliability Engineer roles, lists CI/CD and 'cloud technologies and container orchestration' among the six areas it looks for in applications. It says the 90-minute technical interview varies by team. This is the only employer evidence available for the importance tags. It supports 'GitLab asks for this', not 'asked in most interviews'.

Sources: <https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md>, <https://handbook.gitlab.com/job-description-library/engineering/support-engineer/>, <https://docs.gitlab.com/ci/services/postgres/>, <https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/>

### 3. CrashLoopBackOff is a value kubectl shows in its Status field, not a Pod phase. The documented phases are Pending, Running, Succeeded, Failed and Unknown. The Pending phase covers both the wait to be scheduled and the time spent downloading container images.

Confidence: high. Votes: 3-0.

The Kubernetes lifecycle page states this and warns readers not to confuse the two. Wrong answer to avoid: 'CrashLoopBackOff exists only in kubectl.' A verifier found that the kubelet (the Kubernetes agent on each node) also records it in the Pod API as the container's waiting reason. Extra detail, read in the cited source but not voted on: in the v1.38.0 source, the STATUS column starts from the phase and is then replaced by the container's waiting or terminated reason if it has one. That is why CrashLoopBackOff, ImagePullBackOff and OOMKilled show up there. A Kubernetes docs example shows a Pod with reason ImagePullBackOff and phase Pending at the same time.

Sources: <https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/>, <https://kubernetes.io/docs/tasks/job/pod-failure-policy/>, <https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/printers/internalversion/printers.go>

### 4. CrashLoopBackOff means a container keeps failing and Kubernetes is waiting before the next restart. By default the wait grows 10s, 20s, 40s and so on, is capped at 300 seconds, and resets once the container has run for 10 minutes without problems. To debug it, the Kubernetes docs list `kubectl logs <pod>` first, then `kubectl describe pod <pod>` for events, then a review of the configuration, the resource limits and the application. Causes they list include application errors, bad configuration, too little memory or CPU, and failing liveness or startup probes.

Confidence: high. Votes: 3-0 and 3-0 (two merged claims).

The docs and the kubelet source for v1.38.0 agree on all three numbers. The first restart is immediate, so the 10-second wait starts with the second crash. Since v1.35 an administrator can lower the cap on a node. A faster schedule (1 second rising to 60 seconds) exists only as an alpha feature that is off by default. Extra detail, read in the cited source but not voted on: the Debug Running Pods page says to use `kubectl logs <pod> -c <container> --previous` to read a crashed container's log. In the kubelet source, plain `kubectl logs` also returns that log while the container is waiting to restart. Once a new container is running, you need `--previous`. This was read in the code, not tested on a cluster.

Sources: <https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/>, <https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/>, <https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet.go>, <https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet_pods.go>

### 5. A Pod that stays at Pending in `kubectl get pods` has usually not been scheduled onto a node, generally because the cluster lacks enough of some resource. The scheduler's messages in `kubectl describe pod <pod>` explain why.

Confidence: medium. Votes: 3-0.

The vote was 3-0, but confidence is medium because two official pages differ. The debug page says a stuck Pending Pod cannot be scheduled, while the lifecycle page says the Pending phase also includes image downloads. Talking about the STATUS column settles it, because kubectl normally shows the image pull reason there instead. That point comes from source code, not a cluster test. If `describe` shows that a node is already assigned, read the kubelet's events instead of the scheduler's. Extra detail, read in the cited source but not voted on: look for a FailedScheduling event such as '0/42 nodes available: insufficient cpu'. Kubernetes docs also point to hostPort use, taints the Pod does not tolerate, a label selector that matches no node, and a Pod larger than any node. Microsoft's AKS page adds affinity and topology spread rules, unschedulable nodes, volume count limits and unbound PersistentVolumeClaims. `kubectl describe nodes` shows what each node can offer and what is already requested.

Sources: <https://kubernetes.io/docs/tasks/debug/debug-application/_print/>, <https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/>, <https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/>, <https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/>, <https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/>, <https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/availability-performance/troubleshoot-pod-scheduler-errors>, <https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/printers/internalversion/printers.go>

### 6. A Pod stuck in Waiting has already been assigned to a node but cannot run there. The Kubernetes docs say the most common cause is a failed image pull, and list three checks: the image name is correct, the image was pushed to the registry, and the image can be pulled by hand.

Confidence: high. Votes: 3-0.

The debug page describes this failure without naming it. 'Most common' is the docs' own statement, with no data behind it. Waiting is a container state, not a Pod phase, and it has other causes such as CrashLoopBackOff. Extra detail, read in the cited source but not voted on: the Kubernetes Images page gives the name. ImagePullBackOff means Kubernetes could not pull the image, for example because the name is invalid or a private registry has no `imagePullSecret`, and it keeps retrying with a delay that grows to 300 seconds. So check registry credentials as a fourth step. Use `kubectl describe pod` to see the error. For a container that has never started, `kubectl logs` returns only an error ('trying and failing to pull image'), according to the kubelet source.

Sources: <https://kubernetes.io/docs/tasks/debug/debug-application/_print/>, <https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/>, <https://kubernetes.io/docs/concepts/containers/images/>, <https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet_pods.go>

### 7. On Linux nodes, a container at its CPU limit is throttled, meaning slowed down, and is not killed for using too much CPU. A container over its memory limit can be killed by the kernel's out-of-memory (OOM) killer, and that kill may not be immediate.

Confidence: high. Votes: 3-0.

The Kubernetes resource page says this, and the Linux kernel docs agree: the OOM killer runs when a control group (the kernel's limit on a set of processes) reaches its memory limit and the usage cannot be reduced. The limit that matters is the container's own, so a container can be killed on a node with plenty of free memory. The Pod QoS page still says any container over a limit 'will be killed and restarted by the kubelet'. Treat that as loose wording: the kernel does the killing and the kubelet does the restarting. Extra detail, read in the cited source but not voted on: the resource page shows the sign to look for in `kubectl describe pod`, which is Last State: Terminated, Reason: OOMKilled, Exit Code: 137. It suggests checking for a memory leak first, then raising the memory limit if the usage is expected.

Sources: <https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/>, <https://kubernetes.io/docs/concepts/configuration/_print/>, <https://docs.kernel.org/admin-guide/cgroup-v2.html>, <https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/>

### 8. Dockerfile instructions that change the filesystem, such as COPY and RUN, create image layers. Metadata-only instructions such as LABEL and CMD do not. Deleting files in a later RUN does not shrink the image, because the files stay in the earlier layer and still count toward the total size.

Confidence: high. Votes: 3-0.

Docker's storage driver page states both points. A verifier confirmed them against the OCI image specification, BuildKit source and the published configs of three official images. The usual fixes are to delete the files in the same RUN that created them, or to use a multi-stage build and copy only what you need into the final stage. Follow-up details from the verifier: WORKDIR also creates a small layer for any path other than `/`, and BuildKit records a layer for every RUN, even one that changes nothing. Docker Engine 29.0 and later uses the containerd image store by default on fresh installs, and Docker says these layer concepts still apply.

Sources: <https://docs.docker.com/engine/storage/drivers/>, <https://docs.docker.com/build/building/multi-stage/>

### 9. Once one Dockerfile instruction misses the build cache, the later instructions in that stage run again by default, so Docker advises ordering them from least to most often changed. A plain RUN is matched on its command text, given the same earlier layers and the same ARG and ENV values. Docker does not check whether newer packages exist, so a cached `RUN apk add curl` gives the same packages a week later. To force a fresh run, change an earlier layer, clear the cache with `docker builder prune`, or build with `--no-cache` or `--no-cache-filter`.

Confidence: high. Votes: 3-0, 2-0 and 3-0 (three merged claims).

This merges three claims from Docker's cache page, with the verifiers' limits built into the wording. The main exception is `COPY --link`, whose files stay cached when earlier layers change. Independent stages in a multi-stage build also keep their own cache, but the only explicit statement found for that is a vendor blog (Depot), backed by a verifier's reading of the source code. Details for follow-up questions: `--no-cache-filter` takes a stage name, `--no-cache` does not fetch a newer base image (that needs `--pull`), and `docker builder prune` without `--all` removes only dangling cache, so `--no-cache` is the safer choice. Extra detail, read in the cited source but not voted on: COPY and ADD are matched on file metadata, ignoring modification time. Docker also says to put `apt-get update` and `apt-get install` in the same RUN, so that changing the package list also refreshes the package index.

Sources: <https://docs.docker.com/build/cache/invalidation/>, <https://docs.docker.com/build/cache/optimize/>, <https://docs.docker.com/reference/dockerfile/>, <https://docs.docker.com/build/building/best-practices/>, <https://docs.docker.com/reference/cli/docker/builder/prune/>

### 10. Data written inside a container goes to a writable layer that is deleted when the container is removed, while the image stays unchanged. Data in a volume survives the container's removal, and Docker does not delete a volume automatically just because no running container uses it. Docker calls volumes the preferred way to persist container data, and recommends bind mounts when the host and the container both need the same files.

Confidence: high. Votes: 3-0 on each of four merged claims.

Three Docker pages say this, across four claims that each passed 3-0. Wrong answer to avoid: 'stopping a container loses its data.' Removal does that, not stopping. The exception is anonymous volumes (volumes with no name), which are deleted with the container if it was started with `--rm` or removed with `docker rm -v`. `docker compose down -v` also deletes named volumes declared in the Compose file. Docker recommends volumes for write-heavy data, data that must outlive the container and data shared between containers. Bind mounts depend on the host's directory layout and operating system.

Sources: <https://docs.docker.com/engine/containers/run/>, <https://docs.docker.com/engine/storage/volumes/>, <https://docs.docker.com/engine/storage/drivers/>, <https://docs.docker.com/reference/cli/docker/container/rm/>, <https://docs.docker.com/reference/cli/docker/compose/down/>

### 11. Mounting a volume that already holds data over a container directory hides the files that were there. Mounting an empty volume copies those files into the volume by default. If the named volume does not exist, Docker creates an empty one with no error. A bind mount made with `--mount type=bind` behaves differently by default: it fails if the host path does not exist.

Confidence: high. Votes: 2-0 and 3-0 (two merged claims).

Docker's volumes, bind mounts and `docker run` pages say this, and verifiers found the same behavior in the engine source. The older `-v` syntax is the trap: if the host path is missing, Docker creates it as an empty directory, so a mistyped path gives you an empty folder instead of an error. With Compose, a volume marked `external: true` does return an error if it is missing. These rules are for Linux containers. A verifier found that Windows containers behave differently.

Sources: <https://docs.docker.com/engine/storage/volumes/>, <https://docs.docker.com/engine/storage/bind-mounts/>, <https://docs.docker.com/engine/containers/run/>, <https://docs.docker.com/reference/compose-file/volumes/>

### 12. On a user-defined Docker bridge network, containers can find each other by name and reach each other's ports without publishing them. On the default bridge network they can reach each other only by IP address, unless the legacy `--link` option is used. By default, a port needs `-p` (publish) only to be reached from outside the Docker host or by containers on other networks.

Confidence: high. Votes: 2-0 and 3-0 (two merged claims).

Docker's bridge network and port publishing pages both support this. Name lookup is the real difference, because containers on the default bridge can also reach each other's ports by IP address. `--link` on the default bridge is deprecated and due for removal in Engine 30.0, which had not been released by 22 December 2026. With Linux containers on Docker Desktop for Mac or Windows, your machine cannot reach the bridge network directly, so local testing needs `-p` too. Extra detail, read in the cited source but not voted on: `-p 8080:80` opens the port on every host address, while `-p 127.0.0.1:8080:80` limits it to the host.

Sources: <https://docs.docker.com/engine/network/drivers/bridge/>, <https://docs.docker.com/engine/network/port-publishing/>, <https://docs.docker.com/engine/deprecated/>, <https://docs.docker.com/desktop/features/networking/networking-how-tos/>

### 13. Docker documents three `docker run` exit codes for a container that could not be run: 125 for an error from Docker itself, 126 when the container command cannot be invoked, and 127 when it cannot be found. Other codes are normally the exit code of the command inside the container, but exit code 1 can also come from the Docker command line tool, so read the error message too.

Confidence: medium. Votes: 2-1.

This was the only confirmed claim with a vote against it. The weak point is the docs' statement that any other code belongs to the container's command. On Docker CLI 29.9.2, a verifier got exit code 1 with no container created, for example when the Docker daemon (the background service) was unreachable. That test was repeated for this step on the same version: an unreachable daemon gave 1, and an unknown flag gave 125. The 126 and 127 cases rest on Docker's docs, source and tests, and were not run here. Because Docker passes through the container's own exit code, a shell inside the container can also return 126 or 127.

Sources: <https://docs.docker.com/engine/containers/run/>

## Claims that failed the vote

Do not repeat these as worded. The caveats below say what is wrong with each.

- By default none of a container's ports are exposed to the host, so a port must be published to be reached from there: `-p` maps a chosen container port or range, while `-P` publishes only ports marked by the Dockerfile `EXPOSE` instruction or the `--expose` flag, each to a random host port. Separately, containers attached to the same custom network can reach each other using the container name as a DNS hostname. (vote 0-3, <https://docs.docker.com/engine/containers/run/>)
- The three probe types have different failure effects. A liveness probe that fails more times than its tolerance makes the kubelet restart the container. A failed startup probe makes the kubelet kill the container, which then follows its restart policy. A failed readiness probe removes the Pod's IP from the EndpointSlices of all matching Services. If a startup probe is configured, liveness and readiness probes do not run until it succeeds. (vote 0-3, <https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/>)
- When a container has already crashed, the logs of the crashed instance are read with kubectl logs plus the --previous flag, not with plain kubectl logs, which targets the current container. (vote 0-3, <https://kubernetes.io/docs/tasks/debug/debug-application/_print/>)
- If a Service's EndpointSlice shows <none> in the ENDPOINTS column, the check to make is whether the Service's spec.selector matches the metadata.labels on the Pods. (vote 1-2, <https://kubernetes.io/docs/tasks/debug/debug-application/_print/>)

## Caveats

Coverage: this is not the full report that was asked for. None of the 21 confirmed claims covers Helm, GitHub Actions, Jenkins, Terraform, CloudFormation, Deployments, Services, Ingress, ConfigMaps, Secrets or how probes work. Those topics are unverified, not unimportant. The importance tags, the three depth levels, the 15 scenarios and the top 20 list were not produced here either. The findings above can support scenarios on Docker and on the four pod states only.

Importance evidence: the only employer evidence is GitLab's. Glassdoor blocked the verifiers (HTTP 403), so no candidate report was read directly, and the evidence includes no job postings from other employers. Any tag such as 'asked in most interviews' would be a judgment and should be labeled as one.

Refuted claims: four claims failed the vote and should not be repeated as worded. The reasons were not passed on, so the notes below are checks made for this step and were not voted on.
(1) Unpublished ports: Docker's run page says the host cannot reach them, but its port publishing page says the Docker host can (https://docs.docker.com/engine/network/port-publishing/).
(2) Probes: the lifecycle page says a failed readiness probe removes the Pod's IP from EndpointSlices, the lists of Pod addresses behind a Service. In the v1.38.0 source the entry stays and is marked not ready (https://github.com/kubernetes/kubernetes/blob/v1.38.0/staging/src/k8s.io/endpointslice/utils.go).
(3) Crash logs: `--previous` is documented, but it is not the only way to read them, as the CrashLoopBackOff finding explains.
(4) Missing Service endpoints: the docs do say to compare the Service selector with the Pod labels (https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/). However, they describe an empty ENDPOINTS column as `<none>`, while the v1.38.0 source prints `<unset>` for EndpointSlices. The Debug Pods page also says to check that `containerPort` matches `targetPort`.

Method: the facts come mainly from official Docker, Kubernetes and GitLab pages, read on 22 December 2026. Text marked 'Extra detail' was read directly in the cited source but did not go through the three-vote check. No container or cluster was run, so try anything described as coming from source code in a local lab before relying on it.

Time limits: the current versions were Docker Engine 29.10.2 and Kubernetes v1.38.0. Check exit codes, `--link` and the image store again when Docker Engine 30 ships. Only one statement leans on a blog: that independent build stages keep their own cache.

## Questions left open

- Which container and delivery pipeline topics come up most often in DevOps, platform and support interviews? Answering this needs a sample of current job postings in Northern Virginia and remote US, interview guides from more employers, and candidate reports from 2025 and 2026.
- What do the official docs say about Helm, GitHub Actions, Jenkins, and Terraform state, locking, drift, import and partial failure, and how does a failed `terraform apply` compare with a CloudFormation rollback?
- What is the accurate, current wording for probes, Services, Ingress, ConfigMaps and Secrets, given that the claims on probes and Service endpoints failed the vote?
- Do the behaviors that were only read in source code hold on a running system? Examples are plain `kubectl logs` during a crash back-off, `docker builder prune` without `--all` leaving a RUN step cached, and a Pod staying in the Running phase while a later image pull fails.

## Sources read

- <https://interviewstack.io/blog/devops-engineer-skills-companies-want-2026> (blog)
- <https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md> (primary)
- <https://www.kore1.com/devops-engineer-interview-questions/> (blog)
- <https://sdtimes.com/devops/the-devops-skills-ai-cant-touch-and-the-ones-it-already-has> (blog)
- <https://docs.docker.com/engine/containers/run/> (primary)
- <https://docs.docker.com/build/cache/invalidation/> (primary)
- <https://docs.docker.com/engine/network/drivers/bridge/> (primary)
- <https://docs.docker.com/engine/storage/volumes/> (primary)
- <https://docs.docker.com/engine/storage/drivers/> (primary)
- <https://sadservers.com/labs/docker/troubleshooting> (blog)
- <https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/> (primary)
- <https://kubernetes.io/docs/tasks/debug/debug-application/_print/> (primary)
- <https://kubernetes.io/docs/concepts/configuration/_print/> (primary)
- <https://kubernetes.io/docs/concepts/containers/images/> (primary)
- <https://helm.sh/docs/helm/helm_upgrade/> (primary)
- <https://www.jenkins.io/doc/book/pipeline/jenkinsfile/> (primary)
- <https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets> (primary)
- <https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching> (primary)
- <https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs> (primary)
- <https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws> (primary)
- <https://developer.hashicorp.com/terraform/tutorials/cli/apply> (primary)
- <https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html> (primary)
- <https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html> (primary)
- <https://developer.hashicorp.com/terraform/language/backend/s3> (primary)
- <https://developer.hashicorp.com/terraform/language/state/locking> (primary)
- <https://developer.hashicorp.com/terraform/tutorials/state/resource-drift> (primary)
