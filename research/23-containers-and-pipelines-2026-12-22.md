# Containers and delivery pipelines: what DevOps, platform and support interviews test

Checked on 2026-12-22, for entry and mid level roles in Northern Virginia and remote US.

## The short version

- **Three things are the core: Kubernetes, CI/CD and Terraform.** 66%, 63% and 58% of the 721 DevOps and platform postings I counted name them, and 36% name all three ([survey](#posting-survey)).
- **Troubleshooting is what all these roles share.** 61% of DevOps and platform postings name it, and 93% of support postings do. So practice finding a fault out loud. That's what [Part 6](#part-6-22-troubleshooting-scenarios) is for.
- **Support roles need far less of this.** Only 29% of the 135 support postings name Kubernetes or containers at all. For those roles, learn topics [4](#4-docker-build-and-run-errors) and [10](#10-the-four-bad-pod-states-crashloopbackoff-imagepullbackoff-pending-oomkilled), and give the rest of your time to Linux, networking, SQL and writing to customers.
- **Most repeated questions ask you to explain something.** One collection of 134 recorded DevOps interviews lists 47 questions with counts. 34 of them ask about a concept, 6 describe a problem to solve, 5 are about using a tool, and one each asks for a design or for code. ([MeetAssist (vendor)][e-meet]) So the 60-second answers come first. The topics that came up most were pipeline design, deployment strategies, multi-stage builds and ConfigMaps.
- **The sources disagree about coding rounds.** Coding tasks came up in 7 of those 134 interviews. ([MeetAssist (vendor)][e-meet]) An experienced engineer who interviewed with about 32 companies in 2025 says that many wanted LeetCode-style problems solved. ([Reliability Whisperer (blog)][e-rw]) Ask the recruiter what the technical round looks like.
- **Northern Virginia leans harder on the same tools.** Kubernetes is in 76% of the postings there, CI/CD in 73%, and older tools such as Ansible (34%) and Jenkins (22%) show up more than elsewhere. 78% mention a security clearance in some form.

## How to read this

Every topic and question has one tag:

- **More important:** the most likely to come up.
- **Less important:** asked sometimes.
- **Can skip:** rare.

**How I set the tags.** More important means that two things are true. First, about half or more of the DevOps and platform postings name the tool, or a third or more of the recorded interviews cover the area. Second, the interviews also show this specific topic. Less important means some evidence: roughly 10 to 50% of postings, or one part of a big tool. Can skip means under about 10% of postings, and nothing in the interviews. No topic reaches "asked in most interviews" in the only data I found with counts. CI/CD comes closest, with half of them. The tag on a single question or scenario is my judgment on top of its topic.

(Added 2026-12-23: the DevOps guide on the site now also follows the owner's rule that the postings decide where interview reports are thin. A tool that two of the 35 saved support and infrastructure postings name, or that one requires, is More important there. That raised Helm, GitOps, GitHub Actions, Ansible, RBAC, Ingress, cluster upgrades and drift. The tags in this note are the ones from 2026-12-22. The counts are in section 1.7 of [the posting count](<../research_notes/Support infra question bank/depth-certs-and-postings.md>).)

**Three levels.** Level 1 is the idea and an answer you can say in 60 seconds. Level 2 is what follow-up questions need. Level 3 is internals and exact numbers, so read it last. Start with Level 1 of the More important topics, then the scenarios, then Level 2.

**Sources.** Facts have a link. "(blog)", "(forum)", "(vendor)" and "(news)" mark claims that don't rest on official pages. A sentence with no link is my own reasoning or arithmetic. All practice questions are original.

**What was tested.** I checked the command flags against kubectl 1.36 and Docker 29.9 on the computer used for these checks. (Reworded 2026-12-23: this said "on this computer", but the computer that read this note on 2026-12-23 has kubectl client 1.34.1 and Docker client 29.1.3.) Nothing ran on a real cluster. The Helm, Terraform, GitHub Actions and Jenkins examples were checked against the documentation and not run.

**For AWS Support interviews in the Deployment area,** start with the Deployment guide on the practice site (`site/guide.html?role=support`, explained in research note 19). Then use topics [5](#5-pods-deployments-and-rollouts), [10](#10-the-four-bad-pod-states-crashloopbackoff-imagepullbackoff-pending-oomkilled), [16](#16-terraform-plan-apply-and-partial-failure) and [17](#17-terraform-compared-with-cloudformation-rollback) here for more depth.

## Contents

| Topic | DevOps and platform | Support | What the tag rests on |
|---|---|---|---|
| [1. Images, layers and the build cache](#1-images-layers-and-the-build-cache) | More important | Less important | Containers in 55% of postings. Multi-stage builds came up in 5 interviews, image basics in 3 |
| [2. Docker networking](#2-docker-networking) | Less important | Less important | Networking in 53% of postings, but no repeated interview question about Docker's own network |
| [3. Docker volumes](#3-docker-volumes) | Less important | Less important | Volumes or StatefulSets in 1.5% of postings |
| [4. Docker build and run errors](#4-docker-build-and-run-errors) | More important | More important | Troubleshooting in 61% of postings, and in 93% for support |
| [5. Pods, Deployments and rollouts](#5-pods-deployments-and-rollouts) | More important | Less important | Kubernetes in 66% of postings. Deployment strategies came up in 6 interviews, rolling updates in 4 |
| [6. Services, DNS and Ingress](#6-services-dns-and-ingress) | More important | Less important | Services came up in 4 interviews, a Service without traffic in 2 |
| [7. ConfigMaps and Secrets](#7-configmaps-and-secrets) | More important | Less important | ConfigMaps came up in 5 interviews |
| [8. Probes](#8-probes) | Less important | Less important | Health checks in 2% of postings. A common cause of restarts and stuck rollouts |
| [9. Requests, limits and autoscaling](#9-requests-limits-and-autoscaling) | More important | Less important | The autoscaler came up in 4 interviews, its settings in 2 more |
| [10. The four bad Pod states: CrashLoopBackOff, ImagePullBackOff, Pending, OOMKilled](#10-the-four-bad-pod-states-crashloopbackoff-imagepullbackoff-pending-oomkilled) | More important | More important, if they name containers | Crashing Pods came up in 3 interviews, Pending in 2 |
| [11. Helm basics](#11-helm-basics) | Less important | Can skip | 15% of postings, 2 interviews, and on your CV |
| [12. Pipelines and failed builds](#12-pipelines-and-failed-builds) | More important | Less important | CI/CD in 50% of interviews and 63% of postings |
| [13. GitHub Actions: secrets and caching](#13-github-actions-secrets-and-caching) | Less important | Can skip | 18% of postings, and on your CV |
| [14. Jenkins](#14-jenkins) | Less important | Can skip | 14% of postings, 22% in Northern Virginia, 2 interviews |
| [15. Terraform state and locking](#15-terraform-state-and-locking) | More important | Less important | Terraform in 58% of postings. State came up in 4 interviews |
| [16. Terraform plan, apply and partial failure](#16-terraform-plan-apply-and-partial-failure) | More important | Less important (AWS Support, Deployment area: More important) | Terraform in 58% of postings. Where to run apply came up in 2 interviews |
| [17. Terraform compared with CloudFormation rollback](#17-terraform-compared-with-cloudformation-rollback) | Less important | Can skip (AWS Support, Deployment area: More important) | CloudFormation in 10% of postings, 17% in Northern Virginia |
| [18. Drift and import](#18-drift-and-import) | Less important | Can skip | Drift in 6% of postings, import in under 1% |

- [Part 6: 22 troubleshooting scenarios](#part-6-22-troubleshooting-scenarios)
- [What you can skip](#what-you-can-skip), [Your experience, matched to the topics](#your-experience-matched-to-the-topics), [What I could not confirm](#what-i-could-not-confirm)
- [The 20 things to learn first](#the-20-things-to-learn-first)

## What the evidence says

### Posting survey

On 2026-12-22 I read the live postings of 5,565 company job boards, a random sample of the 12,038 Greenhouse, Lever and Ashby boards in this repository's scanner. That gave 856 different US postings from 496 companies: 721 for DevOps, platform, SRE, infrastructure, cloud and release engineers, and 135 for support engineers. I counted how many name each tool.

| Named in the posting | DevOps and platform (721) | Of these, not senior (344) | Remote US (209) | Northern Virginia and DC (88) | Support (135) |
|---|---|---|---|---|---|
| Monitoring | 76% | 72% | 83% | 67% | 43% |
| Any infrastructure as code | 68% | 64% | 67% | 77% | 11% |
| **Kubernetes** | 66% | 62% | 66% | 76% | 25% |
| Python | 66% | 66% | 69% | 69% | 56% |
| AWS | 64% | 60% | 58% | 69% | 29% |
| **CI/CD**, any tool | 63% | 60% | 61% | 73% | 9% |
| Troubleshooting | 61% | 66% | 53% | 59% | 93% |
| **Terraform** | 58% | 52% | 58% | 61% | 9% |
| **Containers**, any wording | 55% | 53% | 50% | 75% | 24% |
| On-call or incidents | 55% | 53% | 61% | 34% | 52% |
| Networking | 53% | 55% | 52% | 53% | 41% |
| Linux | 40% | 46% | 30% | 52% | 43% |
| Azure | 31% | 31% | 24% | 39% | 24% |
| Docker by name | 28% | 31% | 22% | 41% | 16% |
| Ansible | 23% | 28% | 14% | 34% | 5% |
| GitOps, Argo CD or Flux | 22% | 22% | 19% | 26% | 1% |
| SQL | 22% | 19% | 24% | 22% | 39% |
| GitHub Actions | 18% | 17% | 18% | 7% | 2% |
| GitLab | 17% | 19% | 8% | 27% | 0% |
| Helm | 15% | 12% | 12% | 24% | 5% |
| Jenkins | 14% | 15% | 10% | 22% | 2% |
| CloudFormation | 10% | 11% | 6% | 17% | 1% |
| Service mesh | 7% | 6% | 11% | 5% | 0% |
| A clearance, in any form | 22% | 29% | 7% | 78% | 8% |

How far to trust the numbers:

- For all DevOps and platform postings, they're good to about 4 or 5 points either way. For support it's about 9 points. The Northern Virginia and DC group is small (88 postings, 38 companies), so read it as a hint.
- These boards are mostly used by technology companies. Many large employers use other systems, such as Workday. So I also read 27 Northern Virginia postings from nine of them: Capital One, Comcast, ICF, Leidos, GDIT, Guidehouse, Amentum, Cisco and Fannie Mae. CI/CD was in 25 of the 27, Kubernetes in 22, Terraform in 21, Jenkins in 9 and CloudFormation in 8. I found them by searching for words like "devops" and "kubernetes", so those counts run high.
- "Clearance" counts every mention, including "able to obtain". Only 19 of the 88 local postings don't mention one.
- A tool in a posting isn't a question in an interview.

Two outside counts point the same way. InterviewStack counted 6,645 DevOps and platform postings worldwide, 38% of them in the US: CI/CD 69%, Kubernetes 59%, Python 58%, AWS 53%, Terraform 51%. ([InterviewStack (blog)][e-istack]) An analysis of 182,485 DevOps Engineer postings from April to June 2026 found Jenkins in 36%, down from a year before, and secrets management growing fast. ([Draup in SD Times (news)][e-draup])

The method, the counts and the list of postings are in [`research_notes/containers-and-pipelines-2026-12-22/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/containers-and-pipelines-2026-12-22).

### What came up in recorded interviews

The best counts I found come from MeetAssist: 134 DevOps interviews with 67 candidates, from November 2025 to November 2026. ([MeetAssist (vendor)][e-meet]) Treat them with care. The company sells an "undetectable" AI assistant that listens in on interviews, and the data comes from people who used it. Its own page says that the shares describe these interviews and not every DevOps interview. I used only the topic counts. None of its questions are repeated here.

| Area | Share of the 134 interviews |
|---|---|
| CI/CD | 50% |
| Kubernetes | 40% |
| Monitoring and logging | 36% |
| Debugging and production troubleshooting | 32% |
| Reliability and incidents | 30% |
| System design | 29% |

### What employers and candidates say about the rounds

| Source | What it says |
|---|---|
| GitLab, support engineer | A written take-home, then a 90-minute technical interview with live break-fix work on a server and customer scenarios. You may use a search engine. ([GitLab guide][e-gl-sup], [GitLab job description][e-gl-supjd]) |
| GitLab, infrastructure | A 90-minute technical interview that differs by team. For applications they look for Linux, CI/CD, scripting, monitoring, containers and on-call experience. ([GitLab guide][e-gl-infra]) |
| GitLab, site reliability levels | The first level lists basic Terraform syntax, CI/CD configuration, and a basic understanding of Kubernetes and its command line. ([GitLab job levels][e-gl-sre]) |
| PostHog, support engineer | 45 minutes of realistic support scenarios with no live coding, then a paid trial day. ([PostHog handbook][e-posthog]) |
| Fly.io | Work samples taken from real work, and no classic interviews. ([Fly.io hiring page][e-fly]) |
| Cisco ThousandEyes, May 2025 | A practical coding task, questions on reliability, a round with shell access to a cluster and a crashing Pod to fix, and system design. One anonymous report. ([candidate report (blog)][e-te]) |
| About 32 companies, 2025 | "Wildly inconsistent" processes and many LeetCode-style rounds. One experienced engineer's account. ([Reliability Whisperer (blog)][e-rw]) |
| DesignGurus, a prep site | Coding appeared in all nine detailed reports it reviewed, all for reliability or production engineer roles. ([DesignGurus (vendor)][e-dg]) |
| A hiring team, December 2025 | Uses broken practice servers to test candidates. One comment. ([Hacker News comment (forum)][e-hn]) SadServers sells that kind of test, with Docker and Kubernetes cases. ([SadServers (vendor)][e-sad]) |

So prepare for three formats: explain it out loud, fix it in a terminal, and design it on a whiteboard.

### What the exams weigh

Exam outlines give a second opinion on what matters in the job. The Kubernetes administrator exam gives troubleshooting 30%, cluster setup 25%, services and networking 20%, workloads and scheduling 15%, and storage 10%. ([CKA exam outline][e-cka]) The AWS DevOps exam gives delivery automation 22%, and configuration with infrastructure as code 17%. ([AWS DevOps exam guide][e-dop]) The Terraform Associate exam lists state, locking, drift and import. ([Terraform exam list][t-exam])

---

## Part 1: Docker

### 1. Images, layers and the build cache

**Tag: More important.** For support roles: Less important.
**Evidence:** 55% of DevOps and platform postings name containers and 28% name Docker ([survey](#posting-survey)). In the recorded interviews, multi-stage builds came up in 5 of 134, image basics in 3 and layers in 2. ([MeetAssist (vendor)][e-meet])

**Key terms**

- **Image:** a read-only template with the files and settings needed to start a container. ([Docker overview][d-overview])
- **Container:** a running copy of an image, with a thin writable layer on top. ([storage drivers][d-drv])
- **Layer:** the file changes made by one build step. ([storage drivers][d-drv])
- **Build context:** the files a build is allowed to read, usually your project folder. ([build context][d-ctx])
- **Build cache:** saved results of earlier build steps, reused while their inputs stay the same. ([build cache][d-cache])
- **Multi-stage build:** a Dockerfile with several `FROM` lines, where the last stage copies in only what it needs. ([multi-stage builds][d-multi])
- **Tag and digest:** a tag (`1.4`) is a name that can be moved to a new image. A digest (`sha256:...`) always means one exact image. ([build best practices][d-best])
- **Registry:** a server that stores images, such as Docker Hub or Amazon ECR. ([Docker overview][d-overview])

#### Level 1: the core idea

An image is a stack of read-only layers. When you rebuild, Docker reuses the layers up to the first step that changed, then runs everything after it again. ([build cache][d-cache])

60-second answer:

> "An image is a stack of read-only layers plus some settings, like which command to run. A container is that image with a thin writable layer on top. So ten containers from the same image share the same read-only layers.
>
> The part I think about most is the build cache. Docker goes through the Dockerfile from top to bottom and reuses a step when nothing it depends on has changed. After the first changed step, everything below it runs again. So I copy the requirements file and install packages first, and I copy my code last. Then a one-line code change doesn't reinstall every package.
>
> To keep the image small, I use a multi-stage build. I install or compile in one stage and copy only the result into a slim final stage. And I keep secrets out of the build steps, because a file I delete later is still sitting in the earlier layer."

Sources: [storage drivers][d-drv], [cache invalidation][d-inval], [cache tips][d-opt], [multi-stage builds][d-multi], [build secrets][d-secrets]

#### Level 2: working depth

How the cache decides:

- **`COPY` and `ADD`** are checked by a checksum of the files. A new modification time alone doesn't break the cache. ([cache invalidation][d-inval])
- **`RUN`** is checked by the text of the command, plus the build arguments declared above it and any files it bind-mounts. Docker doesn't check for newer packages. So `RUN apt-get update` can reuse a months-old result until that line or an earlier step changes, or you build with `--no-cache`. ([cache invalidation][d-inval])
- **Only steps that change files add a layer.** A line like `LABEL` changes settings and adds none. ([storage drivers][d-drv])

An example for a Python API:

```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.13-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.13-slim
WORKDIR /app
COPY --from=build /install /usr/local
COPY . .
USER 1000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Common follow-ups:

- **"Why is this image so big?"** Run `docker history IMAGE` and find the big step. Usual causes are a full base image, build tools left in the final stage, and files deleted in a later step. ([image history][d-history], [storage drivers][d-drv], [multi-stage builds][d-multi])
- **"How do you give a build step a token?"** With a secret mount: `RUN --mount=type=secret,id=token ...`. Build arguments and environment variables can stay in the final image. ([build secrets][d-secrets])
- **"Tag or digest in production?"** Pin the digest when you need to know exactly what runs, because a publisher can move a tag. ([build best practices][d-best])
- **"What is `.dockerignore` for?"** It keeps files such as `.git` and local data out of the build context. The build sends less, and unrelated files can't break the cache. ([build context][d-ctx], [cache tips][d-opt])

#### Level 3: deep dive

- **Copy-on-write.** The first time a container writes to a file that came from the image, the overlay driver copies the whole file into the writable layer, even for a tiny change. Write-heavy files belong on a volume. ([overlay driver][d-overlay])
- **Image store.** Docker Engine 29 and later uses the containerd image store by default on fresh installs. Upgraded machines keep the old one until you switch. ([containerd image store][d-ctrd])
- **Cache in CI.** Each GitHub-hosted job starts on a new machine, so there is no local cache. Save it with `cache-to: type=gha,mode=max` and read it with `cache-from: type=gha` on the `docker/build-push-action` step. Put a `docker/setup-buildx-action` step before it, because the default builder on GitHub's machine can't export this cache. The default, `mode=min`, saves only the layers of the final image. `mode=max` also saves the earlier stages. ([Actions overview][g-understand], [GitHub Actions cache][d-gha], [cache backends][d-backends], [GitHub's Ubuntu image][g-runimg])
- **Cache mounts** (`RUN --mount=type=cache`) aren't kept in the GitHub Actions cache by default. ([cache in GitHub Actions][d-cicache])
- **CPU architectures.** One tag can hold builds for several CPU types: `docker buildx build --platform linux/amd64,linux/arm64 -t REGISTRY/app:TAG --push .` A machine that was upgraded from an older Docker needs the containerd image store, or a separate builder, for this. ([multi-platform builds][d-plat], [containerd image store][d-ctrd])
- **Clean-up.** `docker image prune` removes only dangling images (no tag, not used by a container). Add `-a` to remove every image that no container uses. ([pruning][d-prune])

#### Practice questions

**Q1. You change one line of Python and rebuild. Which steps run again, and why?** (More important)

- **Short:** "Everything from the step that copies my code downward. The base image and the package install come from the cache, because the requirements file didn't change."
- **Detail:** This only holds if the requirements file is copied and installed before the rest of the code. If `COPY . .` comes first, any changed file invalidates it, and the install below it runs again. ([cache tips][d-opt], [cache invalidation][d-inval])

**Q2. This service's image is 3 GB. How would you get it down?** (More important)

- **Short:** "I'd run docker history to see which step is big. Then I'd move the build tools into their own stage and start the final stage from a slim image."
- **Detail:** Measure first, then: multi-stage build, slim base, download and clean up in the same `RUN`, and a `.dockerignore`. Clean-up in a separate `RUN` doesn't help, because the files are still in the earlier layer. For an ML image, look at the GPU libraries: a CPU-only service may not need them. ([image history][d-history], [multi-stage builds][d-multi], [build best practices][d-best], [storage drivers][d-drv])

**Q3. An image sets both ENTRYPOINT and CMD. A teammate adds arguments to `docker run`. What executes?** (Less important)

- **Short:** "The entrypoint, with the teammate's arguments. What they typed replaces CMD, which only holds the default arguments."
- **Detail:** That is true for the exec form, `ENTRYPOINT ["app"]`. The shell form, `ENTRYPOINT app`, ignores CMD and the extra arguments, and the app usually doesn't receive stop signals. `--entrypoint` replaces the entrypoint itself. ([Dockerfile reference][d-ref], [docker run][d-runref])

**Q4. A key was copied into an image and deleted two lines later. Is the image safe to push?** (Less important)

- **Short:** "No. The key is still in the earlier layer, and anyone who can pull the image can get it out. I'd replace the key first, then rebuild with a secret mount."
- **Detail:** Deleting a file only hides it in the layers above. Treat the key as leaked if the image was pushed anywhere. ([storage drivers][d-drv], [build secrets][d-secrets])

#### Common wrong answers

- **"A container is a small virtual machine."** Containers share the host's kernel. That is also why the image must match the host's CPU type, unless the host uses emulation, as Docker Desktop does. ([multi-platform builds][d-plat])
- **"Every line in a Dockerfile adds a layer."** Only steps that change files do. ([storage drivers][d-drv])
- **"`latest` is the newest version."** It is only the tag you get when you don't name one. ([images][k-images])
- **"I'll delete the files in a later step to shrink the image."** They still count in the earlier layer. ([storage drivers][d-drv])

#### Worked scenario: a 14-minute build on every commit

*Every push takes 14 minutes to build. 12 of them are `pip install`, even when only a comment changed.*

1. Read the build log and look for steps marked `CACHED`. There are none.
2. Open the Dockerfile. `COPY . .` sits above `pip install`, so any changed file forces the install to run again. Move `COPY requirements.txt .` and the install above `COPY . .`. ([cache tips][d-opt])
3. The next CI build is still slow, because every job gets a new machine with an empty cache. Add a `docker/setup-buildx-action` step, and put `cache-from: type=gha` and `cache-to: type=gha,mode=max` on the `docker/build-push-action` step. ([GitHub Actions cache][d-gha], [Actions overview][g-understand])
4. Test it: push a one-line change and check that the install step now says `CACHED`.
5. Say what could undo it: the cache limit is 10 GB per repository by default, and the entries used longest ago are removed first. ([dependency caching][g-cache])

---

### 2. Docker networking

**Tag: Less important.** For support roles: Less important.
**Evidence:** 53% of DevOps and platform postings and 41% of support postings name networking ([survey](#posting-survey)), but none of the most repeated questions in the recorded interviews is about Docker's own network. ([MeetAssist (vendor)][e-meet])

**Key terms**

- **Bridge network:** a private network on one Docker host. ([bridge network][d-bridge])
- **Default bridge:** the network you get when you name none. Containers on it reach each other by IP address only. ([bridge network][d-bridge])
- **User-defined bridge:** a network you create. Containers on it find each other by name. ([bridge network][d-bridge])
- **Published port:** a host port that forwards to a container port, set with `-p HOST:CONTAINER`. ([port publishing][d-port])
- **`EXPOSE`:** a note in the Dockerfile about which port the app uses. It publishes nothing. ([Dockerfile reference][d-ref])
- **Host network:** the container uses the host's network directly. ([host network][d-host])

#### Level 1: the core idea

Containers on the same user-defined network talk to each other by name. The outside world gets in only through a published port. ([bridge network][d-bridge], [port publishing][d-port])

60-second answer:

> "Each container gets its own network stack, and by default it sits on a private bridge network on the host. If I create a network and put two containers on it, they can reach each other by name, because Docker runs a small DNS server for them. The default bridge doesn't do that, so I always create a network.
>
> From outside, nothing gets in until I publish a port with dash p. The host port comes first, then the container port.
>
> When someone says the container is running but they can't reach it, I check 3 things. Is the port published? Is the app listening on 0.0.0.0 inside the container? And are both sides on the same network? The second one is easy to miss: if the app listens on 127.0.0.1, only processes in that same container can reach it."

Sources: [networking][d-net], [bridge network][d-bridge], [port publishing][d-port]

#### Level 2: working depth

- **Commands:** `docker ps` shows published ports, `docker network inspect NAME` shows who is on a network, and `docker logs NAME` often shows the address the app listens on. ([networking][d-net], [docker run][d-runref])
- **Compose** puts all services of a project on one network, and the service name is the host name. Between services, use the container port, for example `db:5432`, even if the host port is different. ([Compose networking][d-composenet])
- **Restrict a port to the machine itself:** `-p 127.0.0.1:8080:80`. Without the address, Docker publishes on all of the host's addresses. ([port publishing][d-port])

Common follow-ups:

- **"How does a container reach a service on my laptop?"** With Docker Desktop, use the name `host.docker.internal`. `localhost` would be the container itself. ([Docker Desktop networking][d-hostint])
- **"When would you use the host network?"** When you want no separate network for the container, for example for speed or for many ports. Published ports are then ignored. ([host network][d-host])
- **"Two Compose services can't talk. What do you check?"** Same network, service name spelled right, container port and not the host port, and whether the other service is ready yet. ([Compose networking][d-composenet], [startup order][d-compose])

#### Level 3: deep dive

- On a user-defined network, containers use Docker's embedded DNS server at `127.0.0.11`. It passes outside names on to the host's DNS servers. ([networking][d-net])
- Docker and Ubuntu's `ufw` firewall don't work together. Traffic to a published port is redirected before it reaches the chains that `ufw` uses, so a port you blocked in `ufw` can still be open. ([Docker and firewalls][d-pf])
- With the host network, `-p` is discarded and Docker prints a warning. ([host network][d-host])
- "Not published" means closed to the outside. The Docker host itself, and containers on the same network, can still reach every port of a container on a bridge network. ([port publishing][d-port])
- Old tutorials connect containers with `--link`. On the default bridge it is deprecated and due to be removed in Docker 30. ([deprecated features][d-depr])
- In Kubernetes the model differs: every Pod has its own IP address, and containers in the same Pod share it and reach each other on `localhost`. ([Pods][k-pods])

#### Practice questions

**Q1. The container is running, but the browser says "connection refused". What do you check?** (More important)

- **Short:** "First docker ps, to see whether the port is published and on which host port. Then the logs, to see which address the app listens on. If it says 127.0.0.1, I change it to 0.0.0.0."
- **Detail:** Then test from the inside: `docker exec NAME curl -s localhost:8000`. If that works and the outside doesn't, the app is fine and the address or the port mapping is wrong. Slim images may not have `curl`, so a one-line Python request also works. If you test from the Docker host itself, an app that listens only on 127.0.0.1 can give an empty reply or a reset in place of "refused", because Docker's own proxy accepts the connection first. I read that part in the source code and haven't tried it. ([port publishing][d-port], [writing a Dockerfile][d-concept], [Docker source: port proxy][d-src-proxy])

**Q2. A Dockerfile says `EXPOSE 8080`, but nothing answers on the host. Why?** (Less important)

- **Short:** "EXPOSE only documents the port. I still have to publish it with dash p when I run the container."
- **Detail:** `-P` (capital) publishes every exposed port to a random host port. ([Dockerfile reference][d-ref], [docker run][d-runref])

**Q3. Is it safe to run a database container with `-p 5432:5432` on a cloud server?** (Less important)

- **Short:** "I wouldn't. That opens it on every address of the server, and a ufw rule may not stop it. I'd leave the port unpublished and put the app on the same Docker network."
- **Detail:** If you need it for an admin tool, bind it to `127.0.0.1` and use an SSH tunnel. Check the cloud firewall as well. ([port publishing][d-port], [Docker and firewalls][d-pf])

#### Common wrong answers

- **"`EXPOSE` opens the port."** It publishes nothing. ([Dockerfile reference][d-ref])
- **"`-p 80:8080` sends traffic to port 80 in the container."** It is host first, then container, so it goes to 8080. ([port publishing][d-port])
- **"I'll use the container's IP address."** It can change when the container is recreated. Use the name on a user-defined network. ([bridge network][d-bridge], [Compose networking][d-composenet])

#### Worked scenario: the API can't find the database

*`api` and `db` both run with plain `docker run`. The API logs say it can't resolve the name `db`.*

1. The error is about the name, so the first suspect is DNS. A wrong password or port would give a different error.
2. Check the networks: `docker inspect -f '{{json .NetworkSettings.Networks}}' api`. Both containers are on `bridge`, the default network, which has no name lookup. ([bridge network][d-bridge], [docker inspect][d-inspect])
3. Create a network and attach both: `docker network create app`, `docker network connect app api`, `docker network connect app db`. ([bridge network][d-bridge])
4. Test: `docker exec api getent hosts db` prints an address.
5. Make it last: put both in a Compose file, which creates the shared network for you. ([Compose networking][d-composenet])

---

### 3. Docker volumes

**Tag: Less important.** For support roles: Less important.
**Evidence:** thin. 1.5% of DevOps and platform postings name persistent volumes or StatefulSets ([survey](#posting-survey)). Storage is 10% of the CKA exam, the lightest domain. ([CKA exam outline][e-cka])

**Key terms**

- **Volume:** storage that Docker manages and that outlives the container. ([volumes][d-vol])
- **Bind mount:** a folder on the host that you map into the container. ([bind mounts][d-bind])
- **tmpfs mount:** a mount kept in the host's memory. It is gone when the container stops. ([tmpfs mounts][d-tmpfs])
- **Named and anonymous volumes:** a named volume has a name you chose. An anonymous one gets a random name and is easy to lose track of. ([volumes][d-vol])

#### Level 1: the core idea

Files written inside a container live in its writable layer, and they are gone when the container is removed. Anything you want to keep goes on a volume. ([storage][d-storage])

60-second answer:

> "A container's own files disappear when the container is removed. So anything that has to last goes on a volume, which Docker manages separately from the container. I can delete the container, start a newer version, mount the same volume, and the data is still there.
>
> A bind mount is the other option. It maps a folder on the host into the container. I use that in development, so my code changes show up right away. For data, I prefer a named volume, because it doesn't depend on the folder layout of one machine.
>
> One thing to watch: if I mount a host folder, or a volume that already has files, over a folder in the image, it hides the image's files. The app can't see them. A new, empty volume is different. Docker first copies the image's files into it."

Sources: [storage][d-storage], [volumes][d-vol], [bind mounts][d-bind]

#### Level 2: working depth

- **Two ways to write it:** `-v app-data:/data` or `--mount type=volume,source=app-data,target=/data`. With a bind mount, `-v` creates a missing host folder. `--mount` stops with an error, which catches typos. ([bind mounts][d-bind])
- **Look and clean:** `docker volume ls`, `docker volume inspect NAME`, `docker system df`. Docker doesn't remove volumes by itself, with one exception: `docker run --rm` deletes the container's anonymous volumes when it exits. `docker volume prune` removes only unused anonymous ones unless you add `-a`. ([pruning][d-prune], [volumes][d-vol])
- **Compose:** `docker compose down` keeps named volumes. `docker compose down -v` deletes them. ([compose down][d-down])

Common follow-ups:

- **"Volume or bind mount for a production database?"** A named volume, plus real backups. A volume protects you from losing the container. It doesn't protect you from losing the disk. ([volumes][d-vol])
- **"How do you back up a volume?"** Start a short-lived container that mounts the volume and a host folder, and write a `tar` file. For a live database, use the database's own dump tool. ([volumes][d-vol])

#### Level 3: deep dive

- **Empty or not matters.** If you mount an empty volume over a folder that has files in the image, Docker copies those files into the volume. If the volume already has files, they win and the image's files are hidden. A bind mount always hides them. ([volumes][d-vol], [bind mounts][d-bind])
- That causes a classic surprise: the volume was filled by version 1, so version 2's new files in that folder never show up.
- **In Kubernetes** you ask for storage with a PersistentVolumeClaim. `ReadWriteOnce` means one *node* can mount it for writing, so two Pods on that node both can. `ReadWriteOncePod` limits it to one Pod. ([persistent volumes][k-pv])
- A StorageClass set to `WaitForFirstConsumer` creates the disk only when a Pod needs it, so the disk lands in the right zone. The default, `Immediate`, doesn't wait. ([storage classes][k-sc])

#### Practice questions

**Q1. A database container was updated and all its data is gone. What happened, and how do you stop it from happening again?** (Less important)

- **Short:** "The data was never on a volume I named, so the new container started empty. With an image like Postgres, the old data is often still in an anonymous volume, so I'd look there first. Then I'd put the data folder on a named volume and test it by recreating the container."
- **Detail:** The official Postgres image declares a volume for its data folder, so a container without a named volume gets an anonymous one. `docker volume ls -f dangling=true` lists the volumes that no container uses. If the old container was only stopped (`docker ps -a`), its data is still there, and `docker cp` can copy it out. ([Postgres image][d-pgimg], [docker volume ls][d-volls], [storage][d-storage])

**Q2. The new release has new template files, but the running app still shows the old ones. The image is correct. Why?** (Less important)

- **Short:** "I'd suspect a volume mounted over that folder. It was filled by the old version, and its files hide the new ones in the image."
- **Detail:** Compare `docker inspect -f '{{json .Mounts}}' NAME` with the folder where the templates live. Fix it by mounting only the folder that holds user data. ([volumes][d-vol], [docker inspect][d-inspect])

**Q3. What is a tmpfs mount good for?** (Can skip)

- **Short:** "Scratch files I don't want to keep, like temporary work files or a short-lived token."
- **Detail:** It lives in memory, disappears when the container stops, and works only with Docker on Linux. Docker warns that the data can still be written to swap. ([tmpfs mounts][d-tmpfs])

#### Common wrong answers

- **"Stopping the container deletes the data."** Removing it does. A stopped container still has its writable layer. ([storage][d-storage])
- **"A volume is a backup."** It is one copy on one machine.
- **"`docker system prune` cleans everything."** It skips volumes unless you add `--volumes`, and then it takes only unused anonymous ones. ([pruning][d-prune])

#### Worked scenario: the site loses its styling after a deploy

*The image works on a laptop. On the server the pages load with no CSS.*

1. Same image, different result, so compare how it is started. The server's Compose file has `./app:/app`, and the laptop's `docker run` doesn't.
2. That bind mount puts the server's `./app` folder over `/app`. The CSS was built during `docker build`, so it exists only in the image, and the mount hides it. ([bind mounts][d-bind])
3. Prove it: `docker run --rm IMAGE ls /app/static` shows the files, and `docker compose exec web ls /app/static` doesn't.
4. Fix: remove the bind mount in production. If the app needs to save uploads, mount only `/app/uploads`.
5. Prevent it: keep the development mount in `compose.override.yaml`. Compose loads that file automatically, so on the server name the file yourself: `docker compose -f compose.yaml up -d`. ([merging Compose files][d-merge])

---

### 4. Docker build and run errors

**Tag: More important.** For support roles: More important.
**Evidence:** troubleshooting is named in 61% of DevOps and platform postings and 93% of support postings ([survey](#posting-survey)). Production troubleshooting came up in 32% of the recorded interviews. ([MeetAssist (vendor)][e-meet]) GitLab's support interview includes live break-fix work in a terminal. ([GitLab job description][e-gl-supjd])

**Key terms**

- **Main process:** the program started by `ENTRYPOINT` and `CMD`. When it ends, the container stops. ([main process][d-multisvc], [docker run][d-runref])
- **Exit code:** the number a process returns. 0 means success. ([Bash exit status][bash-exit])
- **Daemon:** the background service (`dockerd`) that builds and runs containers. The `docker` command only talks to it. ([Docker Engine][d-engine])
- **Restart policy:** the rule for restarting a container that stopped, such as `on-failure` or `unless-stopped`. ([restart policies][d-restart])
- **OOM kill:** Linux ends a process because memory ran out. ([resource limits][d-mem])

#### Level 1: the core idea

Ask which stage failed: the build, the start, or the running app. Each stage leaves its evidence in a different place.

60-second answer:

> "I start by asking which stage failed, because the evidence is in a different place each time.
>
> If the build failed, I read the first error in the build output. Often a file is missing from the build context or a package won't install.
>
> If the container never started, docker run itself prints an error. Exit code 125 is Docker's own problem, like a port that's already taken. 126 means the command was found but can't be run, and 127 means it wasn't found.
>
> If it started and then stopped, I look at docker logs and the exit code. Zero means the main process simply finished. 137 means it was killed, and memory is my first guess. Then I reproduce it with a shell in the same image, fix it, and run it again the same way."

Sources: [docker run exit status][d-exit], [Bash exit status][bash-exit], [resource limits][d-mem]

#### Level 2: working depth

Errors worth recognizing on sight:

| What you see | What it means | First check |
|---|---|---|
| `failed to compute cache key: ... "/main.c": not found` | `COPY` can't find the file in the build context ([build context][d-ctx]) | The path, the folder you build from, and `.dockerignore` |
| `Cannot connect to the Docker daemon`, or in Docker 29 `failed to connect to the docker API` | The client can't reach `dockerd` ([daemon troubleshooting][d-trouble]) | Is it running? Is `DOCKER_HOST` set by mistake? |
| `pull access denied`, or `requested access to the resource is denied` | Wrong image name, or you aren't logged in ([registry error codes][oci-err]) | Spelling first, then `docker login` |
| `toomanyrequests: You have reached your pull rate limit` | Docker Hub's pull limit: as of December 2026, 100 pulls per 6 hours without logging in and 200 with a free account ([Docker Hub limits][d-hub], [registry error codes][oci-err]) | Log in, or pull through a cache or your own registry |
| A bare `429 Too Many Requests` | Docker Hub's separate abuse limit, which is the same for every account ([Docker Hub limits][d-hub]) | Slow the requests down. Logging in doesn't help |
| `Bind for 0.0.0.0:8080 failed: port is already allocated` | Another container holds that host port ([Docker source][d-src-port]) | `docker ps`, then stop it or pick another port |
| Exit 127, `executable file not found` | The command isn't in the image ([docker run exit status][d-exit]) | Typo, wrong base image, or no shell in the image |
| Exit 126 | The command exists but can't be run ([docker run exit status][d-exit]) | Execute permission on the script |
| `exec format error` | The program is built for another CPU type ([Linux manual: execve][man-execve], [multi-platform builds][d-plat]) | `docker image inspect -f '{{.Architecture}}' IMAGE` |
| Exits at once with code 0 | The main process finished ([docker run][d-runref]) | Run the server in the foreground |
| Exit 137 | Killed by signal 9 (128 + 9) ([Bash exit status][bash-exit]) | `docker inspect -f '{{.State.OOMKilled}}' NAME` ([Docker API definition][d-src-api]) |
| Exit 143 | Ended by signal 15 (128 + 15), a normal stop request ([Bash exit status][bash-exit], [docker stop][d-stop]) | Who or what stopped it |
| `no space left on device` | Images, build cache, volumes or logs filled the disk ([pruning][d-prune]) | `docker system df`, then log sizes |

Common follow-ups:

- **"How do you get into a container that keeps exiting?"** Start the same image with a shell in place of its command: `docker run -it --entrypoint sh IMAGE`. ([docker run][d-runref])
- **"It works on my laptop and fails on the server. What's different?"** CPU type, environment variables, mounted folders, network access, memory limit, and whether both really run the same image digest.
- **"What do restart policies do for a crashing app?"** They restart it, so a crashing app can look healthy in `docker ps`. The logs of earlier runs stay until the container is removed. But each start resets the exit code and the OOMKilled flag, so also check `docker inspect -f '{{.RestartCount}}' NAME`. ([restart policies][d-restart], [Docker source: container state][d-src-state])

#### Level 3: deep dive

- **128 plus a signal number** usually means the process was ended by that signal: 137 is 9 (`SIGKILL`), 143 is 15 (`SIGTERM`). A program can also return a high number itself, such as 255, so read the logs too. ([Bash exit status][bash-exit], [docker run exit status][d-exit])
- **Exit code 1 can come from Docker too.** When the client can't reach the daemon, it ends with 1, not 125. I tested this with Docker 29.9.2 on the computer used for these checks. So read the message as well as the number.
- **137 has two common causes:** an out-of-memory kill, or `docker stop` running out of patience. `docker stop` sends `SIGTERM`, waits 10 seconds on Linux, then sends `SIGKILL`. ([docker stop][d-stop])
- **PID 1 is special.** Linux ignores signals for process 1 unless the program handles them. With the shell form of `ENTRYPOINT`, your app runs under a shell, and the Docker docs say it won't get `SIGTERM`. Some shells replace themselves with a single simple command, so the behavior can vary. Use the exec form, or start the app with `exec`. `--init` solves a different problem: it helps when your app itself is process 1 and doesn't handle signals. It passes a signal only to its direct child, so it doesn't fix the shell form. ([Dockerfile reference][d-ref], [docker run][d-runref], [tini][tini])
- **Restart timing.** The wait doubles from 100 milliseconds up to 1 minute, and it resets once the container has run for 10 seconds. ([docker run][d-runref])
- **Memory.** A container has no memory limit unless you set one. ([resource limits][d-mem])
- **Logs.** The default `json-file` driver doesn't rotate logs, so one chatty container can fill the disk. Set `max-size` and `max-file`. ([logging][d-log], [json-file logs][d-json])
- The `exec format error` meaning comes from the Linux manual and Docker's platform page. I found no Docker page that explains the message itself.

#### Practice questions

**Q1. A container exits a second after it starts. How do you find out why?** (More important)

- **Short:** "I check the exit code with docker ps dash a and read docker logs. Code 0 means the process finished, so it probably went to the background. Any other code, I match the code to the last log lines."
- **Detail:** If the logs are empty, the command probably never ran: look for 126 or 127, or start the image with `--entrypoint sh` and run the command by hand. A classic case is `service nginx start`: it returns at once, so the container stops. Run `nginx -g 'daemon off;'` instead. ([docker run][d-runref])

**Q2. What does exit code 137 tell you, and what doesn't it tell you?** (More important)

- **Short:** "It tells me the process got a kill signal. It doesn't tell me who sent it. I check the OOMKilled flag. If it's true, it ran out of memory. If it's false, something else stopped it, often a stop that timed out."
- **Detail:** Compare peak memory with the limit before you raise anything. Without a container limit, the host's own memory may have run out. ([Bash exit status][bash-exit], [docker stop][d-stop], [resource limits][d-mem])

**Q3. `docker stop` always takes 10 seconds for one service. Why, and does it matter?** (Less important)

- **Short:** "The app isn't handling SIGTERM, so Docker waits 10 seconds and kills it. It matters because requests or writes in progress get cut off."
- **Detail:** Check for a shell-form `ENTRYPOINT` or a wrapper script that starts the app without `exec`. ([docker stop][d-stop], [Dockerfile reference][d-ref], [build best practices][d-best])

**Q4. The same Dockerfile builds on your laptop and fails in CI. What do you compare?** (More important)

- **Short:** "The inputs. CI has a clean checkout, an empty cache and maybe a different CPU. So I look for a file that isn't in Git, a cached step that hides a broken command, or a package with no build for that CPU."
- **Detail:** Reproduce it with a fresh clone and `docker build --no-cache`. If that fails too, it was never a CI problem. ([cache invalidation][d-inval], [multi-platform builds][d-plat])

#### Common wrong answers

- **"I'd restart it and see."** A restart resets the exit code and the OOMKilled flag, and removing the container deletes its logs. Copy them first. ([Docker source: container state][d-src-state])
- **"137 means out of memory."** Often, but a stop that timed out gives the same code. ([docker stop][d-stop])
- **"I'd set the restart policy to always."** That repeats the crash and hides it. ([restart policies][d-restart])

#### Worked scenario: it only crashes on the server

*An image built on an Apple silicon laptop runs there. On the cloud server the container stops at once with `exec format error`.*

1. "Exec format error" means Linux can't run this file on this CPU. So the app's own code never started. ([Linux manual: execve][man-execve])
2. Compare: `docker image inspect -f '{{.Architecture}}' IMAGE` says `arm64`. `uname -m` on the server says `x86_64`. Depending on how the image was built, the server may refuse it earlier, at the pull: `no matching manifest for linux/amd64`. It's the same mistake. ([Docker source: pull][d-src-pull])
3. Containers share the host's kernel, so the image has to match its CPU. ([multi-platform builds][d-plat])
4. Fix now: `docker buildx build --platform linux/amd64 -t REGISTRY/app:TAG --push .`
5. Fix for good: build in CI for the CPU types you deploy to, and stop pushing images from laptops. ([multi-platform builds][d-plat])
6. If the same error appears with the right CPU type, check the first line of the start script. A missing `#!/bin/sh` gives the same message.

## Part 2: Kubernetes

### 5. Pods, Deployments and rollouts

**Tag: More important.** For support roles: Less important.
**Evidence:** 66% of DevOps and platform postings name Kubernetes, against 25% of support postings ([survey](#posting-survey)). It came up in 40% of the recorded interviews. The most repeated questions were deployment strategies (6 of 134), what Kubernetes is (5) and ConfigMaps (5). The control plane, rolling updates, the autoscaler and Services came up in 4 each. ([MeetAssist (vendor)][e-meet])

**Key terms**

- **Pod:** the smallest thing you run: one or more containers that share an IP address and storage. ([Pods][k-pods])
- **Node:** a machine, virtual or physical, that runs Pods. ([nodes][k-nodes])
- **Deployment:** keeps a set number of identical Pods running and updates them step by step. ([Deployments][k-deploy])
- **ReplicaSet:** the object a Deployment creates for each version, which keeps the Pod count right. ([Deployments][k-deploy])
- **StatefulSet:** like a Deployment, but each Pod keeps its own name and its own storage. ([StatefulSets][k-sts])
- **DaemonSet:** runs one Pod on every matching node, for example a log collector. ([workloads][k-workloads])
- **Job and CronJob:** run something to completion, once or on a schedule. ([workloads][k-workloads])
- **Control plane:** the parts that manage the cluster: API server, etcd, scheduler and controllers. ([components][k-comp])
- **kubelet:** the agent on each node that starts containers and checks on them. ([components][k-comp])

#### Level 1: the core idea

You declare the state you want. Controllers keep comparing it with what is running, and they fix the difference. ([components][k-comp], [Deployments][k-deploy])

60-second answer:

> "Kubernetes keeps what's running equal to what I declared. The smallest unit is a Pod, which is one or more containers sharing an IP address. I almost never create Pods directly. I create a Deployment. It creates a ReplicaSet, and that keeps the right number of Pods alive. If a node dies, new Pods start on another node.
>
> When I change the image, the Deployment makes a new ReplicaSet and moves over a few Pods at a time. By default, up to a quarter of the Pods can be down and up to a quarter extra can be running. If the new Pods never become ready, the rollout stalls and the old ones keep serving.
>
> Kubernetes won't roll back on its own. I run kubectl rollout undo, or my pipeline does it. At Volvo Cars I managed clusters with microservices deployed through Helm, so that's the setup I know best."

Sources: [Pods][k-pods], [Deployments][k-deploy], [taints][k-taint]

#### Level 2: working depth

**From `kubectl apply` to serving traffic** ([components][k-comp], [scheduler][k-sched], [Deployments][k-deploy], [probes][k-probes])

1. The API server checks the request and stores the object in etcd.
2. The Deployment controller creates a ReplicaSet, which creates the Pods.
3. The scheduler picks a node for each Pod: first it filters out nodes that can't run it, then it scores the rest.
4. The kubelet on that node pulls the image and starts the containers.
5. When the readiness probe passes, the Service starts sending traffic.

**Deployment strategies** ([Deployments][k-deploy], [managing workloads][k-manage], [rolling][a-rolling], [canary][a-canary], [blue/green][a-bluegreen])

| Strategy | How it works | Going back | Watch out for |
|---|---|---|---|
| Rolling (the default) | Replace a few Pods at a time | Another rolling update, in reverse | Old and new run side by side, so both must work with the same database |
| Recreate | Stop all old Pods, then start new ones | The same, with downtime again | Downtime |
| Blue/green | Run two full environments and switch the traffic | Switch back, which is fast | Double capacity while both run |
| Canary | Send a small share of traffic to the new version first | Send it back to the old version | You need metrics good enough to judge the canary |

**Commands to know** ([Deployments][k-deploy], [rollout restart][k-restart])

```bash
kubectl rollout status deployment/orders --timeout=5m   # waits, and fails if the rollout does
kubectl rollout history deployment/orders
kubectl rollout undo deployment/orders                  # back to the previous Pod template
kubectl rollout restart deployment/orders               # same version, fresh Pods
```

Common follow-ups:

- **"What starts a rollout?"** Only a change to the Pod template, such as the image or an environment variable. Changing the replica count doesn't. ([Deployments][k-deploy])
- **"What does undo restore?"** The Pod template only. Database changes and ConfigMaps stay as they are. ([Deployments][k-deploy])
- **"What is a sidecar?"** A helper container in the same Pod, such as a log shipper. Kubernetes supports it as an init container with `restartPolicy: Always`. ([sidecars][k-sidecar])

#### Level 3: deep dive

- **The rounding rule.** `maxUnavailable` rounds down and `maxSurge` rounds up, both from 25%. With 10 replicas, at least 8 stay available and at most 13 run, not counting old Pods that are still shutting down. With 1 replica, the new Pod must be ready before the old one stops. ([Deployments][k-deploy])
- **Stalled rollouts.** After 600 seconds without progress, the Deployment is marked `ProgressDeadlineExceeded`. Kubernetes takes no other action. `kubectl rollout status` then returns an error, which is how a pipeline notices. ([Deployments][k-deploy])
- **History.** The last 10 old ReplicaSets are kept by default, and those are what you can undo to. ([Deployments][k-deploy])
- **Shutdown.** Two things happen at the same time: the kubelet runs the `preStop` hook and sends `SIGTERM`, and the Pod is marked not ready for its Services. So a few requests can still arrive after `SIGTERM`. After 30 seconds, by default, the container is killed. ([Pod termination][k-term])
- **Dead nodes.** Pods get a default 300-second toleration for an unreachable node, so a Deployment's replacements can take about 5 minutes. A StatefulSet's Pod stays `Terminating` and isn't replaced until the node is removed from the cluster or somebody force-deletes the Pod. ([taints][k-taint], [node shutdown][k-nodeshut], [force-deleting StatefulSet Pods][k-forcedel])
- **Node drains.** A PodDisruptionBudget limits how many Pods a drain may take down. `maxUnavailable: 0` blocks the drain completely. ([disruption budgets][k-pdb])
- A Deployment's label selector can't be changed after it is created. ([Deployments][k-deploy])

#### Practice questions

**Q1. You apply a new Deployment. What has to happen before the first user request is served?** (More important)

- **Short:** "The API server stores it, a controller creates the Pods, the scheduler picks nodes, the kubelet pulls the image and starts the container, and the readiness probe has to pass. Then the Service sends traffic."
- **Detail:** Use the 5 steps above. The strong version adds where each step can fail: no node fits (Pending), the image won't pull (ImagePullBackOff), the app dies (CrashLoopBackOff), or readiness never passes (Running, but 0/1 ready).

**Q2. A rollout has sat at 2 of 4 new Pods for 15 minutes. Users see no errors. What do you do?** (More important)

- **Short:** "Users are fine because the old Pods still serve, so I have time to look. I describe one of the new Pods and read its events and logs. If I can't fix it quickly, I roll back and keep looking without the pressure."
- **Detail:** `kubectl get rs` shows both versions. The new Pods' status tells you which stage failed. Roll back with `kubectl rollout undo`, or with Helm if Helm deployed it, so the release record stays right. ([Deployments][k-deploy], [helm rollback][h-rb])

**Q3. You're shipping a risky change to a payment service. Which strategy do you pick, and why?** (More important)

- **Short:** "A canary, if we have the metrics to judge it. A small share of users sees the change first, and I watch the error rate and payment success before I send more."
- **Detail:** Without good metrics, blue/green is the safer choice, because switching back is quick. For both, the database has to work with the old and the new version at the same time. Plain Kubernetes can approximate a canary with two Deployments behind one Service, where the replica counts set the share of traffic. ([managing workloads][k-manage], [canary][a-canary], [blue/green][a-bluegreen])

**Q4. Pick a workload type for each: a web API, a log collector, a nightly export, a database.** (Less important)

- **Short:** "Deployment for the API, DaemonSet for the log collector, CronJob for the export, StatefulSet for the database."
- **Detail:** For the database, add that a managed service such as RDS is often less work than running it in the cluster. ([workloads][k-workloads], [StatefulSets][k-sts])

#### Common wrong answers

- **"Kubernetes rolls back a bad release."** It only marks the rollout as stalled. ([Deployments][k-deploy])
- **"I'd delete the Pod."** The replacement comes from the same template and fails the same way.
- **"A Pod is a container."** A Pod can hold several, and they share one network address. ([Pods][k-pods])

#### Worked scenario: the release that never finishes

*A release of `orders` (4 replicas) hangs. `kubectl rollout status` waits. Users see no errors.*

1. No errors means old Pods still serve. With 4 replicas and the defaults, at least 3 stay available. ([Deployments][k-deploy])
2. `kubectl get pods -l app=orders` shows 3 old Pods ready and 2 new Pods `Running` but `0/1` ready.
3. `kubectl describe pod NEW_POD` ends with this event: `Readiness probe failed: HTTP probe failed with statuscode: 404`.
4. The app runs, but the probe asks for a path that doesn't exist. The new version moved its health page from `/health` to `/healthz`.
5. Roll back, or fix the path and deploy again. Nobody is affected, so either is fine. Say which one you choose and why.
6. Prevent it: let the pipeline run `kubectl rollout status --timeout=5m` and fail on an error, and test the probe path in staging.

---

### 6. Services, DNS and Ingress

**Tag: More important.** For support roles: Less important.
**Evidence:** 53% of DevOps and platform postings name networking ([survey](#posting-survey)). Services came up in 4 of 134 recorded interviews, and a Service with no traffic in 2. ([MeetAssist (vendor)][e-meet]) Services and networking are 20% of the CKA exam. ([CKA exam outline][e-cka])

**Key terms**

- **Service:** one stable name and address in front of a changing set of Pods. ([Services][k-svc])
- **ClusterIP, NodePort, LoadBalancer:** Service types for traffic inside the cluster, through a port on every node, and through a cloud load balancer. ([Services][k-svc])
- **Selector:** the labels a Service uses to find its Pods. ([Services][k-svc])
- **EndpointSlice:** the list of Pod addresses behind a Service, each marked ready or not. ([EndpointSlices][k-slices])
- **Ingress:** rules that send web traffic to Services by host name and path. ([Ingress][k-ing])
- **Ingress controller:** the program that carries out those rules. Without one, an Ingress does nothing. ([Ingress][k-ing])
- **Gateway API:** the newer replacement for Ingress. ([Gateway API][k-gw])
- **NetworkPolicy:** a firewall rule between Pods. ([network policies][k-netpol])

#### Level 1: the core idea

Pods come and go, and their addresses change. A Service gives them one fixed name and sends traffic only to Pods that match its labels and are ready. ([Services][k-svc], [probes][k-probes])

60-second answer:

> "Pods come and go, and each new one gets a new IP address. A Service puts one stable name in front of them. It finds Pods by label, and it only sends traffic to the ones that are ready.
>
> Inside the cluster, other apps call it by name, like orders, or orders dot shop when it's in another namespace. The default type, ClusterIP, only works inside the cluster. For traffic from outside, I'd use a load balancer, or an Ingress, which routes web traffic to several Services by host name and path. An Ingress needs a controller running in the cluster to do anything.
>
> When a Service doesn't answer, I first check whether it has any ready endpoints. If there are none, the labels don't match or no Pod is ready. If there are some, I check the port numbers."

Sources: [Services][k-svc], [DNS][k-dns], [Ingress][k-ing], [debug Services][k-dbgsvc]

#### Level 2: working depth

- **Three port fields.** `port` is what callers use. `targetPort` is where the container listens. `nodePort` is opened on every node. A wrong `targetPort` gives "connection refused" even though everything looks healthy. ([Services][k-svc], [debug Services][k-dbgsvc])
- **Names.** `orders` works inside the same namespace. From another one, use `orders.shop`. The full name is `orders.shop.svc.cluster.local`. ([DNS][k-dns])

**Work from the Pod outward.** ([debug Services][k-dbgsvc], [port forwarding][k-portfwd])

```bash
kubectl get pods -n shop -l app=orders -o wide          # ready? do the labels match?
kubectl port-forward -n shop pod/POD 8080:8080          # does the app answer without the Service?
kubectl describe svc orders -n shop                     # selector, ports, and Endpoints: the ready Pods
kubectl get endpointslices -n shop -l kubernetes.io/service-name=orders   # matching Pods, ready or not, first 3 per slice
kubectl run tmp -n shop --rm -it --image=busybox:1.28 --restart=Never -- nslookup orders
```

Common follow-ups:

- **"What does a load balancer's 502, 503 or 504 tell you?"** On an AWS Application Load Balancer, 502 usually means the target closed or reset the connection. 503 means that no targets are registered, or none of them is in use. If all targets are unhealthy, the load balancer still sends them requests, so that alone doesn't give a 503. 504 means the target didn't accept the connection within 10 seconds, or didn't answer in time. ([load balancer errors][a-alb], [load balancer health checks][a-albhc])
- **"Ingress or Gateway API?"** Ingress still works but gets no new features. Kubernetes recommends Gateway API. ([Ingress][k-ing])
- **"A NetworkPolicy exists but changes nothing. Why?"** The cluster's network plugin has to support it. Without that, the rule has no effect. ([network policies][k-netpol])

#### Level 3: deep dive

- **kube-proxy** writes the forwarding rules on every node. `iptables` is the default mode on Linux. The `ipvs` mode is deprecated: off by default from v1.40, removed in v1.43. ([virtual IPs][k-vip])
- **EndpointSlices** hold up to 100 endpoints each by default. The older Endpoints API has been deprecated since v1.33. ([EndpointSlices][k-slices])
- **Two commands, two answers.** `kubectl describe svc` lists only ready Pods. `kubectl get endpointslices` lists matching Pods, ready or not, and shows `<unset>` when there are none. It prints only the first 3 addresses per slice and doesn't say which are ready, so use `-o yaml` for the full list. Addresses there don't prove that the Service has a usable Pod. The Kubernetes docs say that an unready Pod is removed from the list. In the v1.38 source code it stays there, marked as not ready. Either way it gets no traffic. I read this in the code and haven't tried it on a cluster. ([Kubernetes source: describe][k-src-desc], [Kubernetes source: output][k-src-print], [Kubernetes source: endpoints][k-src-eps])
- **`ndots:5`.** A name with fewer than 5 dots is first tried with the cluster's own suffixes. So a lookup of `api.example.com` causes several failed lookups before the real one. ([DNS][k-dns])
- **Headless Services** (`clusterIP: None`) return the Pod addresses themselves. StatefulSets use them to give each Pod a fixed name. ([Services][k-svc], [StatefulSets][k-sts])
- **Ingress NGINX**, the widely used community controller, was retired in March 2026. It gets no more releases or security fixes. The Ingress API itself still exists. ([Ingress NGINX retirement][k-ingretire], [Ingress][k-ing])
- **NetworkPolicies add up within one direction.** One policy that allows the traffic is enough. But the sender's outgoing rules and the receiver's incoming rules must both allow it. A policy that blocks all outgoing traffic also blocks DNS, so everything seems broken at once. ([network policies][k-netpol])

#### Practice questions

**Q1. All Pods are Running, but calls to the Service fail. Walk me through it.** (More important)

- **Short:** "I check whether the Service has endpoints. If there are none, I compare its selector with the Pod labels and check readiness. If there are some, I compare targetPort with the port the app really uses."
- **Detail:** Then test one layer at a time. `port-forward` to a Pod reaches the app through localhost. The Pod's own IP address, from another Pod, shows whether the app listens on it. The Service's IP address adds the forwarding rules, and the Service's name adds DNS. The first layer that fails is where the problem is. Check for a NetworkPolicy too. ([debug Services][k-dbgsvc], [containerd source][ctrd-pf])

**Q2. Why not call a Pod by its IP address?** (More important)

- **Short:** "Because the address belongs to that one Pod. When it's replaced, the address is gone. The Service name stays the same and also skips Pods that aren't ready."
- **Sources:** [Services][k-svc], [Pods][k-pods]

**Q3. Some requests get a 502 and others a 504. What does each point to?** (Less important)

- **Short:** "For a 502, I look for connections being closed: a crash, a restart during a deploy, or a keep-alive that's shorter than the load balancer's. For a 504, I look for slowness: a long query or an overloaded Pod."
- **Detail:** Compare the times with deploys and restarts. On AWS, one cause of 502s is an app whose keep-alive timeout is shorter than the load balancer's idle timeout. ([load balancer errors][a-alb])

**Q4. Your cluster still runs Ingress NGINX. What do you tell the team?** (Less important)

- **Short:** "It stopped getting security fixes in March 2026, and it sits at the edge of the cluster, so I'd plan the move now. I'd list our Ingress rules and special annotations first, because those are the hard part."
- **Detail:** Options are another controller that keeps the Ingress rules, or Gateway API. Run the new one next to the old one and move one host name at a time. ([Ingress NGINX retirement][k-ingretire], [Gateway API][k-gw])

#### Common wrong answers

- **"Ingress is a type of Service."** It is a separate object that points to Services. ([Ingress][k-ing])
- **"The Pods are Running, so it must be DNS."** Running doesn't mean ready, and the endpoints are quicker to check.
- **"I created the Ingress, so it works."** It needs a controller. ([Ingress][k-ing])

#### Worked scenario: healthy Pods, dead Service

*After a label clean-up, every call to `payments` fails. All Pods are Running and ready.*

1. The Pods are healthy, so look between the caller and the Pods.
2. `kubectl get endpointslices -l kubernetes.io/service-name=payments` shows no addresses at all. So no Pod matches. Pods that match but aren't ready would still be listed there. ([Kubernetes source: output][k-src-print])
3. `kubectl describe svc payments` shows the selector `app=payments`. `kubectl get pods --show-labels` shows `app.kubernetes.io/name=payments`. The clean-up gave the Pods a new label and missed the Service. A Deployment's selector can't be changed, so the team had recreated the Deployment for that. ([debug Services][k-dbgsvc], [Deployments][k-deploy])
4. Fix the Service's selector and watch the addresses appear.
5. Prevent it: use one shared template for the labels in both places, and have CI check that every Service matches at least one Pod template.

---

### 7. ConfigMaps and Secrets

**Tag: More important.** For support roles: Less important.
**Evidence:** ConfigMaps came up in 5 of 134 recorded interviews, one of the most repeated Kubernetes topics. ([MeetAssist (vendor)][e-meet]) 18% of DevOps and platform postings name secrets management ([survey](#posting-survey)).

**Key terms**

- **ConfigMap:** plain settings stored in the cluster, kept apart from the image. ([ConfigMaps][k-cm])
- **Secret:** the same idea for passwords, tokens and keys. ([Secrets][k-secret])
- **Base64:** a way to write bytes as text. Anyone can reverse it, so it protects nothing. ([Secrets][k-secret])
- **Encryption at rest:** storing data encrypted on disk. Plain Kubernetes leaves it off for Secrets. EKS turns it on. ([encryption at rest][k-encrypt], [EKS encryption][a-eksenc])
- **RBAC:** rules for who may do what in the cluster. ([RBAC][k-rbac])
- **External secret store:** a vault outside the cluster, such as Azure Key Vault or AWS Secrets Manager. ([good practices for Secrets][k-secgood])

#### Level 1: the core idea

Both keep settings out of the image, so the same image runs in test and in production. A Secret is meant for sensitive values, but by default it is only encoded. ([ConfigMaps][k-cm], [Secrets][k-secret])

60-second answer:

> "Both keep settings out of the image, so I can run the same image in test and in production. A ConfigMap holds plain settings. A Secret holds passwords, tokens and certificates.
>
> The question I'd expect next is how safe a Secret is. By default it's base64 text, and anyone can turn that back. Anyone who can read the Secret, or create a Pod in that namespace, can get the value. So I'd check that encryption at rest is on, keep access tight, and keep the important ones in a vault outside the cluster.
>
> The other thing to know is when a change takes effect. If the app reads the value as an environment variable, it keeps the old value until the Pod restarts. If the value is mounted as a file, the file updates by itself after a short delay."

Sources: [ConfigMaps][k-cm], [Secrets][k-secret], [encryption at rest][k-encrypt], [good practices for Secrets][k-secgood]

#### Level 2: working depth

| How the app gets the value | When you change the ConfigMap or Secret |
|---|---|
| Environment variable | Nothing changes until the Pod restarts ([ConfigMaps][k-cm]) |
| Mounted folder | The files update by themselves after a delay. The app has to read them again ([ConfigMaps][k-cm]) |
| Single file mounted with `subPath` | Never updates ([ConfigMaps][k-cm]) |

- **Restart to pick up a change:** `kubectl rollout restart deployment/NAME`. With Helm, put a hash of the config in a Pod annotation, so a config change becomes a rollout. ([rollout restart][k-restart], [chart tips][h-tips])
- **Missing reference:** if a required Secret or key doesn't exist, the container doesn't start. If an environment variable needs it, the Pod shows `CreateContainerConfigError`. If it's mounted as a volume, the Pod stays in `ContainerCreating`, and the events show `FailedMount`. ([Secrets][k-secret], [Kubernetes source: containers][k-src-ctr], [Kubernetes source: Pod setup][k-src-mount])
- **Namespaces:** a Pod can only use ConfigMaps and Secrets from its own namespace. ([ConfigMaps][k-cm], [Secrets][k-secret])

Common follow-ups:

- **"How do you keep secrets out of Git?"** Keep them in an external store, and commit only a reference to them. ([good practices for Secrets][k-secgood])
- **"Who can read a Secret?"** Anyone whose role allows it, plus anyone who can create a Pod in that namespace, because a Pod can mount it. ([Secrets][k-secret])

#### Level 3: deep dive

- Each ConfigMap or Secret can hold up to 1 MiB. ([ConfigMaps][k-cm], [Secrets][k-secret])
- In plain Kubernetes, Secrets sit unencrypted in etcd unless encryption at rest is configured. So a backup of etcd contains them in readable form. EKS encrypts them by default from version 1.28. ([Secrets][k-secret], [encryption at rest][k-encrypt], [EKS encryption][a-eksenc])
- Mounted files update within the kubelet's sync period (1 minute by default) plus a cache delay. ([ConfigMaps][k-cm], [kubelet settings][k-kubelet])
- `immutable: true` blocks changes and lowers the load on the API server. To change one, you create a new one. ([ConfigMaps][k-cm])
- `kubectl get secret NAME -o jsonpath='{.data.KEY}' | base64 -d` prints the value. Don't run it on a shared screen.

#### Practice questions

**Q1. A teammate commits a Secret manifest to Git and says it's fine because the value is encoded. What do you say?** (More important)

- **Short:** "Base64 isn't protection, so I'd treat that credential as leaked. We replace it first, then take it out of the repository, and then agree on a better place for it."
- **Detail:** Replacing the credential comes first, because clones and forks still have the old commit. GitHub puts that step first too, and says that after it you generally don't need to rewrite the history. So removing the file in a new commit is enough. ([Secrets][k-secret], [removing sensitive data][g-remove])

**Q2. You changed a ConfigMap 10 minutes ago and the app still uses the old value. Why?** (More important)

- **Short:** "Most likely the app reads it as an environment variable, and those are set once, when the container starts. I'd restart the rollout and check a new Pod."
- **Detail:** If it's a mounted file, check for `subPath`, then whether the app ever reads the file again. Also check that you changed the one in the right namespace. ([ConfigMaps][k-cm])

**Q3. How would you change a database password with no downtime?** (Less important)

- **Short:** "I'd make both the old and the new one valid for a while. Create a second database user, update the Secret, roll the Pods, check that nothing uses the old user, then remove it."
- **Detail:** The order matters. If you revoke first, every running Pod fails at its next connection. This is my recommended sequence, not a quote from a guide.

#### Common wrong answers

- **"Kubernetes Secrets are encrypted."** Not in plain Kubernetes, until someone turns it on. EKS does it by default. Either way, anyone allowed to read the Secret gets the value. ([Secrets][k-secret], [encryption at rest][k-encrypt], [EKS encryption][a-eksenc])
- **"I updated the ConfigMap, so the change is live."** That depends on how the app reads it. ([ConfigMaps][k-cm])

#### Worked scenario: the flag works in half the Pods

*You switched a feature flag on in a ConfigMap an hour ago. About half the requests behave as if it were off.*

1. Half and half suggests two kinds of Pods. `kubectl get pods` shows 4 Pods that are 3 days old and 4 that are 40 minutes old.
2. The autoscaler added the 4 new Pods after the change. They read the new value at start. The old ones still hold the old one, because the flag is an environment variable. ([ConfigMaps][k-cm])
3. Prove it: `kubectl exec POD -- printenv FEATURE_X` in an old and a new Pod.
4. Fix: `kubectl rollout restart deployment/web`. ([rollout restart][k-restart])
5. Prevent it: add the config hash annotation, so the next change rolls all the Pods. ([chart tips][h-tips])

---

### 8. Probes

**Tag: Less important.** For support roles: Less important.
**Evidence:** none of the most repeated questions in the recorded interviews is about probes ([MeetAssist (vendor)][e-meet]), and only 2% of DevOps and platform postings mention health checks ([survey](#posting-survey)). Learn them anyway: a bad probe is a common reason behind the restarts and stuck rollouts that interviewers do ask about.

**Key terms**

- **Startup probe:** "Have you finished starting?" The other probes wait until it passes. ([probes][k-probes])
- **Readiness probe:** "Can you take traffic now?" If not, the Pod gets none. ([probes][k-probes])
- **Liveness probe:** "Are you stuck?" If yes, the container is restarted. ([probes][k-probes])
- **Failure threshold:** how many failures in a row count as a real failure. ([probes][k-probes])

#### Level 1: the core idea

Probes are questions the kubelet keeps asking a container. Readiness controls traffic. Startup and liveness control restarts. ([probes][k-probes])

60-second answer:

> "Probes are how Kubernetes asks a container how it's doing. There are 3 of them.
>
> The startup probe asks: have you finished starting? The other two wait until it passes. The readiness probe asks: can you take traffic right now? If it fails, the Pod stops getting traffic, and nothing is restarted. The liveness probe asks: are you stuck? If it fails, the container is restarted.
>
> The mistake I watch for is a liveness probe that checks the database. If the database gets slow, every Pod restarts at once, and a small problem turns into an outage. So liveness should check only the process itself. Readiness can check what a request really needs.
>
> For an app that starts slowly, like a model server loading weights, I'd add a startup probe with enough time."

Sources: [probes][k-probes]

#### Level 2: working depth

| Setting | Default | Meaning |
|---|---|---|
| `initialDelaySeconds` | 0 | Wait before the first check |
| `periodSeconds` | 10 | Time between checks |
| `timeoutSeconds` | 1 | How long one check may take |
| `failureThreshold` | 3 | Failures in a row before Kubernetes acts |
| `successThreshold` | 1 | Passes needed after a failure |

Source: [probes][k-probes]

```yaml
startupProbe:                 # up to 30 x 10 = 300 seconds to start
  httpGet: { path: /healthz, port: 8000 }
  periodSeconds: 10
  failureThreshold: 30
readinessProbe:
  httpGet: { path: /ready, port: 8000 }
  periodSeconds: 5
livenessProbe:                # restarts after about 30 seconds of failures
  httpGet: { path: /healthz, port: 8000 }
```

Common follow-ups:

- **"What happens with no probes?"** The kubelet treats a missing probe as passed. So without a readiness probe, a Pod gets traffic as soon as its container runs, even if the app is still loading. ([probes][k-probes])
- **"What kinds of checks are there?"** An HTTP request, a TCP connection, a command inside the container, or a gRPC health call. ([probes][k-probes])
- **"Should readiness check the database?"** Only if the app can't answer anything without it. If all Pods share the database, they all go unready together, and users get the load balancer's error in place of yours. ([probes][k-probes])

#### Level 3: deep dive

- An HTTP probe passes on any status from 200 to 399. So a redirect to a login page counts as healthy. ([probes][k-probes])
- The 1-second default timeout is short. A busy app that needs 1.5 seconds to answer fails its liveness probe while it still works.
- Command (`exec`) probes start new processes every time, which adds up on nodes with many Pods. ([probes][k-probes])
- The kubelet runs the probes from the node. A passing probe says nothing about the Service, DNS or Ingress in front of the Pod. ([probes][k-probes])
- When a Pod is being deleted, it is marked not ready for its Services even if its readiness probe still passes. ([Pod termination][k-term])

#### Practice questions

**Q1. A Pod shows `Running` but `0/1` ready. What does that mean for users, and what do you check?** (Less important)

- **Short:** "Users don't reach that Pod, because it's out of the Service. I'd describe it and read the readiness failure: a wrong path or port, a timeout, or a dependency that's down."
- **Detail:** If every Pod is in that state, the Service has no usable endpoints and the outage is total. ([probes][k-probes], [debug Services][k-dbgsvc])

**Q2. Your API calls an outside language model. What goes in its liveness probe?** (Less important)

- **Short:** "Only a check that my own process answers. If the model provider goes down, restarting my Pods doesn't help and drops the requests they're handling."
- **Detail:** Handle the provider's outage with timeouts, retries and a clear error, and alert on it separately. ([probes][k-probes])

**Q3. How do you choose the numbers for a startup probe?** (Less important)

- **Short:** "I measure the slowest normal start, add a margin, and make failure threshold times period cover it. If the model loads in 3 minutes, I'd allow 5."
- **Detail:** 30 failures x 10 seconds = 300 seconds. A long `initialDelaySeconds` on the liveness probe is the older workaround. It doesn't slow the start. But after every start, even a fast one, a hang goes unnoticed until the delay is over. ([probes][k-probes])

#### Common wrong answers

- **"Readiness restarts the Pod."** It only stops the traffic. ([probes][k-probes])
- **"Use the same deep health check everywhere."** That turns a slow dependency into restarts. ([probes][k-probes])

#### Worked scenario: a slow database takes down the whole API

*At 09:02 the database slows down. At 09:03 all 12 API Pods restart, then again and again. The database is healthy by 09:10, but the API isn't fully back until about 09:15.*

1. All Pods restarting within a minute points to something shared. `kubectl describe pod` shows `Liveness probe failed: ... context deadline exceeded`.
2. The liveness path `/health` runs a query against the database. The slow query took longer than 1 second, so 3 checks failed and the kubelet restarted every container. ([probes][k-probes])
3. Each restart opened new database connections and cold caches, which kept the database busy. The restart delay grew each time, up to 5 minutes, so the API came back late. ([Pod lifecycle][k-life])
4. Stop the bleeding: remove the liveness probe or point it at a path that checks only the process.
5. Fix for good: liveness checks the process, readiness checks the database with a sensible timeout, and the app retries its connections with increasing waits.
6. Learn from it: test what happens when the database answers slowly. That is a different test from the database being down.

---

### 9. Requests, limits and autoscaling

**Tag: More important.** For support roles: Less important.
**Evidence:** the Horizontal Pod Autoscaler came up in 4 of 134 recorded interviews, and its settings in 2 more. ([MeetAssist (vendor)][e-meet]) Postings rarely go into this detail: 7% name autoscaling and 4% name requests, limits or quotas ([survey](#posting-survey)). It is also the reason behind two of the four Pod states in topic 10.

**Key terms**

- **Request:** the amount the scheduler reserves for a container. ([requests and limits][k-res])
- **Limit:** the most a container may use. ([requests and limits][k-res])
- **Millicore:** a thousandth of a CPU core. `500m` is half a core. ([requests and limits][k-res])
- **Throttling:** slowing a container down when it reaches its CPU limit. ([requests and limits][k-res])
- **OOMKilled:** the container was killed because it went over its memory limit. ([memory limits][k-mem])
- **HPA (Horizontal Pod Autoscaler):** changes the number of Pods based on a metric. ([autoscaling][k-hpa])
- **ResourceQuota:** a cap on the total for a namespace. ([resource quotas][k-quota])

#### Level 1: the core idea

A request decides where a Pod can run. A limit decides what happens when it uses too much: CPU gets slowed down, memory gets it killed. ([requests and limits][k-res])

60-second answer:

> "A request is what the Pod reserves. The scheduler uses it to find a node, and it adds up requests, even if real use is much lower. A limit is the ceiling while the Pod runs.
>
> CPU and memory behave differently at that ceiling. Over the CPU limit, the container is slowed down. Over the memory limit, it's killed, and you see OOMKilled. So a memory limit that's too low shows up as restarts, and a CPU limit that's too low shows up as slow responses.
>
> I'd set both from measured use. The request goes near normal use, and the memory limit goes above the real peak with some room. It matters for autoscaling too, because the usual CPU target is a percentage of the request. If the request is missing, the autoscaler can't work out the percentage and does nothing."

Sources: [requests and limits][k-res], [memory limits][k-mem], [autoscaling][k-hpa]

#### Level 2: working depth

- **Units.** `Mi` and `Gi` are powers of two. `m` means thousandths, so `memory: 400m` asks for 0.4 bytes. The person meant `400Mi`. ([requests and limits][k-res])
- **If you set only one.** Limit without request: the request becomes the same as the limit. Request without limit: no ceiling. ([requests and limits][k-res])
- **The autoscaler's sum:** Pods wanted = current Pods x (measured / target), rounded up. 4 Pods at 90% CPU with a 60% target: 4 x 1.5 = 6 Pods. ([autoscaling][k-hpa])
- **Commands:** `kubectl top pod --containers` for use now, `kubectl describe node NODE` for what is reserved, `kubectl describe hpa NAME` for why it did or didn't scale. ([kubectl top][k-top], [autoscaling][k-hpa])

Common follow-ups:

- **"The nodes look idle, but Pods won't schedule. Why?"** The scheduler counts requests. A node can be 90% reserved and 20% used. ([requests and limits][k-res])
- **"Should every container have a CPU limit?"** People disagree. A limit protects the neighbors, but it also slows the container down while the node has CPU to spare. Say which you prefer and why. Memory limits are less disputed. ([requests and limits][k-res])
- **"Where do the numbers in `kubectl top` come from?"** From metrics-server, which the autoscaler also needs for CPU and memory. ([metrics pipeline][k-metrics])

#### Level 3: deep dive

- **CPU limits work in short slices.** The kernel enforces the limit per period, 100 milliseconds by default. An app with many threads can use up its share early in some slices and then wait, while the average still looks low. ([requests and limits][k-res], [kubelet settings][k-kubelet])
- **Memory limits work after the fact.** The kernel steps in when it sees memory pressure, so a container can go over for a moment before it is killed. ([requests and limits][k-res])
- **What gets killed.** On cgroup v2 (the newer Linux system for limits), all processes in the container are killed together. On older clusters with cgroup v1, one child process could die while the container kept running. Since v1.35, the kubelet doesn't start on those nodes by default. ([kubelet settings][k-kubelet], [cgroups][k-cgroups])
- **When a node runs low,** Pods can be evicted. Default triggers: less than 100 MiB of memory, less than 10% of the node's disk, less than 15% of the image disk (often the same disk, and then this limit comes first), or less than 5% of inodes left. Pods using more than they requested go first, then lower priority, then the largest overuse. ([node-pressure eviction][k-evict])
- **Quality of service classes.** Guaranteed: every container has requests equal to limits for CPU and memory. BestEffort: none are set. Burstable: everything else. ([Pod QoS][k-qos])
- **Autoscaler timing.** It checks every 15 seconds, ignores differences under 10%, and looks back 5 minutes before scaling down. ([autoscaling][k-hpa])
- **GPUs** go under `limits`. If you set a request as well, it must be the same number. ([GPUs][k-gpu])

#### Practice questions

**Q1. What do users notice when a service hits its CPU limit, and when it hits its memory limit?** (More important)

- **Short:** "At the CPU limit, it gets slow but keeps running. At the memory limit, it's killed and restarted, so requests in progress fail."
- **Detail:** That is why the alerts differ. For CPU, watch throttling and response times. For memory, watch use against the limit and the restart count. ([requests and limits][k-res], [memory limits][k-mem], [cAdvisor metrics][cadvisor])

**Q2. The autoscaler shows `<unknown>` for CPU and never scales. What do you check?** (More important)

- **Short:** "Two things first: is metrics-server working, and do all the containers have a CPU request? Without a request there's no percentage to work out."
- **Detail:** Test with `kubectl top pod`. If that fails, it's the metrics. If it works, look for a container with no request, often a sidecar. If the number shows but nothing happens, check whether it is already at its maximum. ([autoscaling][k-hpa], [metrics pipeline][k-metrics])

**Q3. A new service has no usage history. How do you pick its first numbers?** (Less important)

- **Short:** "I run a load test, set the request near normal use and the memory limit above the peak, and look again after a week of real traffic."
- **Detail:** Leave out the CPU limit or set it high at first, so you can see what the service really wants. This is my advice, and teams differ.

**Q4. One team's Pods keep pushing others off a shared node. What do you set up?** (Less important)

- **Short:** "Requests that match real use for everyone, a quota for each namespace, and default limits, so a Pod without settings can't take over a node."
- **Detail:** A ResourceQuota caps the namespace and rejects Pods over the cap with a 403 error. A LimitRange fills in defaults for containers that set nothing. ([resource quotas][k-quota], [LimitRange][k-limitrange])

#### Common wrong answers

- **"The limit is what gets reserved."** The request is. ([requests and limits][k-res])
- **"CPU overuse gets the Pod killed."** It gets slowed down. ([requests and limits][k-res])
- **"More replicas fix OOMKilled."** Only if memory grows with traffic. A leak kills every replica in turn.

#### Worked scenario: slow at 40% CPU

*Response times double at peak. The dashboard shows average CPU at only 40% of the limit.*

1. A low average can hide short bursts, because the limit is enforced in slices of 100 milliseconds. ([requests and limits][k-res], [kubelet settings][k-kubelet])
2. Check throttling: compare `container_cpu_cfs_throttled_periods_total` with `container_cpu_cfs_periods_total`. 35% of the periods are throttled. ([cAdvisor metrics][cadvisor])
3. Why: the app starts 16 worker threads with a limit of 1 core. In the busy slices, 16 threads use up the 100 milliseconds of CPU in about 6 and then all wait. In the quiet slices they use little, so the average stays at 40%.
4. Fix: raise or remove the CPU limit, keep the request, and match the number of threads to the CPU the Pod gets.
5. Check the result with the same two metrics and the response times at the next peak.
6. If throttling had been near zero, I'd look at the database and other calls next. Slow with low CPU often means waiting on something else.

---

### 10. The four bad Pod states: CrashLoopBackOff, ImagePullBackOff, Pending, OOMKilled

**Tag: More important.** For support roles that name containers: More important.
**Evidence:** crashing Pods came up in 3 of 134 recorded interviews and Pending Pods in 2. ([MeetAssist (vendor)][e-meet]) Troubleshooting is the largest part of the CKA exam, at 30%. ([CKA exam outline][e-cka]) One candidate report from May 2025 describes a round with shell access to a cluster and a crashing Pod to fix. ([candidate report (blog)][e-te]) That report is one anonymous blog post.

**Key terms**

- **Status and phase:** the word `kubectl get pods` prints is a summary for people. The real phases are Pending, Running, Succeeded, Failed and Unknown. ([Pod lifecycle][k-life])
- **Event:** a short record of something Kubernetes did or tried, shown at the end of `kubectl describe`. ([debug Pods][k-dbgpod])
- **Last State:** the part of `describe` that shows how the previous container ended: reason and exit code. ([reason for Pod failure][k-termmsg])
- **Back-off:** a wait that gets longer after each failure. ([Pod lifecycle][k-life])
- **Ephemeral container:** a temporary debug container added to a running Pod. ([ephemeral containers][k-ephem])

#### Level 1: the core idea

The status tells you which stage failed. Each stage leaves its evidence in one place: events for placing the Pod and pulling the image, logs and exit codes for crashes.

60-second answer:

> "I let the status tell me which stage failed, and then I look where that stage leaves its evidence.
>
> Pending usually means no node has taken the Pod yet. There are no logs, so I read the events in kubectl describe. It's often a request that's too big, a taint, or a volume that isn't ready.
>
> ImagePullBackOff means a node was picked but it can't get the image. The event says why: a wrong tag, no permission, or a rate limit.
>
> CrashLoopBackOff means the container starts and keeps dying, and Kubernetes waits longer before each new try, up to 5 minutes. I want the exit code and the logs of the previous container.
>
> OOMKilled means it went over its memory limit. I compare real use with the limit before I change anything, because raising the limit on a leak only delays the next crash."

Sources: [Pod lifecycle][k-life], [images][k-images], [requests and limits][k-res], [memory limits][k-mem], [debug Pods][k-dbgpod]

#### Level 2: working depth

**The first four commands, for any state** ([debug Pods][k-dbgpod], [debug running Pods][k-dbgrun], [kubectl events][k-events])

```bash
kubectl get pod POD -o wide                       # status, restarts, age, node
kubectl describe pod POD                          # State, Last State, Exit Code, Events
kubectl logs POD -c CONTAINER --previous          # output of the container that died
kubectl events --for pod/POD                      # what Kubernetes tried, in order
```

**CrashLoopBackOff: it starts, dies, and Kubernetes keeps waiting longer** ([Pod lifecycle][k-life])

| Evidence | Likely cause | What to do |
|---|---|---|
| Exit 1 with an error in the previous logs | App error, or a missing setting | Fix the setting or the code |
| Exit 128, reason `StartError` | The program named in `command` doesn't exist or can't be run, so the container never started ([containerd source: start errors][ctrd-start]) | Read the message in `describe`, then fix `command` or the image |
| Exit 127 or 126 | A shell or start script in the container called a program that is missing or not executable ([Bash exit status][bash-exit]) | Read the previous logs. The shell usually names the program |
| Exit 0 again and again | The process finishes, and a Deployment always restarts it ([Pod lifecycle][k-life]) | Rule out a failed liveness probe in the events first, because an app that shuts down cleanly also exits 0. Then keep it in the foreground, or use a Job |
| Exit 137, reason `OOMKilled` | Memory ([memory limits][k-mem]) | See OOMKilled below |
| Exit 137 or 143, events say `Liveness probe failed` | Kubernetes is restarting it ([probes][k-probes]) | Fix the probe, or add a startup probe |

**ImagePullBackOff: the node can't get the image** ([images][k-images])

`ErrImagePull` shows first, then `ImagePullBackOff` while Kubernetes waits to try again. The exact wording in the event depends on the registry.

| The event mentions | Likely cause | What to do |
|---|---|---|
| `not found` or `manifest unknown` | Wrong name or tag, or the image was never pushed ([registry error codes][oci-err]) | Check the exact tag in the registry |
| `unauthorized`, `denied` or `403` | No permission to pull, or the image name is wrong ([registry error codes][oci-err], [containerd source: pull errors][ctrd-resolver]) | Check the name first. Then check `imagePullSecrets` in the Pod's own namespace. On EKS, check the node's role, or the Pod execution role on Fargate ([images][k-images], [ECR with EKS][a-ecrpull], [Fargate pod role][a-fargatepull]) |
| `429` or `toomanyrequests` | The registry's pull limit. On Docker Hub, as of December 2026: 100 pulls per 6 hours without logging in and 200 with a free account ([Docker Hub limits][d-hub], [registry error codes][oci-err]) | Log in for pulls, or use your own registry |
| The platform or architecture | The image wasn't built for this CPU ([multi-platform builds][d-plat]) | Build for the node's CPU type |
| A timeout or `no such host` | The node can't reach the registry | Check DNS, proxy and firewall from the node |

**Pending: the Pod has no node yet, or is still being set up** ([Pod lifecycle][k-life])

| Evidence | Likely cause | What to do |
|---|---|---|
| `Insufficient cpu` or `Insufficient memory` | No node has that much left to reserve ([requests and limits][k-res]) | Lower a request that's too high, or add nodes |
| An untolerated taint | The nodes are reserved for other work ([taints][k-taint]) | Add a toleration, if the Pod belongs there |
| A node selector or affinity that doesn't match | No node has that label | Fix the selector or label the node |
| An unbound PersistentVolumeClaim | The storage isn't there ([persistent volumes][k-pv]) | `kubectl describe pvc NAME`, then the StorageClass |
| No new Pod at all | A quota blocks it ([resource quotas][k-quota]) | `kubectl describe rs NAME`, then `kubectl get resourcequota` |

**OOMKilled: the container used more memory than its limit** ([memory limits][k-mem])

| Evidence | Likely cause | What to do |
|---|---|---|
| Memory climbs for hours, drops at the restart, climbs again | A leak | Fix the leak. A higher limit only buys time |
| Killed during startup | The limit is below what the app loads | Raise the limit, or load less |
| Killed on certain inputs | A batch or file is too large | Process it in pieces |
| The heap has room, the container still dies | Memory outside the heap: Python workers, native libraries | Leave room above the heap |
| The status says `Evicted` | Usually the whole node ran low, which is a different problem. Or the Pod passed its own storage limit ([node-pressure eviction][k-evict], [local ephemeral storage][k-eph]) | Read the message on the Pod. Set realistic requests, and check the node |

Common follow-ups:

- **"The image has no shell. How do you look inside?"** Add a debug container: `kubectl debug -it POD --image=busybox:1.28 --target=CONTAINER`. ([debug running Pods][k-dbgrun])
- **"It dies too fast to exec into."** Make a copy with a different command: `kubectl debug POD -it --copy-to=POD-debug --container=CONTAINER -- sh`. ([debug running Pods][k-dbgrun])
- **"What does OOMKilled look like in `describe`?"** Last State: Terminated, Reason: OOMKilled, Exit Code: 137. ([memory limits][k-mem])

#### Level 3: deep dive

- **Restart waits:** 10, 20, 40 seconds and so on, up to 300 seconds. The count resets after the container has run cleanly for 10 minutes. ([Pod lifecycle][k-life])
- **Which log you get.** While a crashed container waits to restart, plain `kubectl logs` already shows its last output. Once the new container runs, you need `--previous`. I read this in the source code. ([Kubernetes source: logs][k-src-logs])
- **Image pull waits** also grow to 300 seconds. After you fix the cause, delete the Pod if you don't want to wait. ([images][k-images])
- **Events are kept for 1 hour by default.** For last night's crash you need your logging system. ([API server flags][k-api])
- **Exit 137** is 128 + 9, a kill signal. If the reason isn't OOMKilled, look for a liveness failure or a shutdown that took too long. ([Bash exit status][bash-exit], [Pod termination][k-term])
- **`imagePullPolicy`.** With `:latest` or no tag, the default is to check the registry at every start. With any other tag, a copy already on the node is used, as long as the Pod's credentials have pulled that image before (since v1.35). So a re-pushed tag can give you two versions at the same time. ([images][k-images])
- **Related states worth recognizing:**
  - `CreateContainerConfigError`: an environment variable needs a ConfigMap, Secret or key that is missing. ([Kubernetes source: containers][k-src-ctr], [Secrets][k-secret])
  - `ContainerCreating` with a `FailedMount` event: a volume can't be mounted, for example because its Secret is missing. ([Kubernetes source: Pod setup][k-src-mount])
  - `Init:CrashLoopBackOff` or `Init:0/1`: an init container is failing or still running. Use `kubectl logs POD -c INIT_CONTAINER`. ([debug init containers][k-dbginit])
  - `InvalidImageName`: the image name can't be parsed. ([Kubernetes source: images][k-src-img])
  - `Terminating` for a long time: often a finalizer (a clean-up step that has to finish first) or a node that's gone. ([debug Pods][k-dbgpod], [force-deleting StatefulSet Pods][k-forcedel])

#### Practice questions

**Q1. A Pod restarts every few minutes, and `kubectl logs` shows a clean start with no error. What next?** (More important)

- **Short:** "I'm looking at the new container. I add dash dash previous to see the one that died, and I read Last State in describe for the exit code and the reason."
- **Detail:** If the previous logs are empty too, the exit code decides. 128 with reason `StartError` means the command itself doesn't exist, and 137 means something killed it. Then check the events for liveness failures. ([debug running Pods][k-dbgrun], [reason for Pod failure][k-termmsg], [containerd source: start errors][ctrd-start])

**Q2. How do you tell whether the app crashed or Kubernetes restarted it?** (More important)

- **Short:** "By the events and the exit code. Liveness probe failed in the events means Kubernetes did it. OOMKilled means the kernel did. An exit code 1 with an error in the logs means the app did it."
- **Sources:** [probes][k-probes], [memory limits][k-mem], [Pod lifecycle][k-life]

**Q3. A Pod has been Pending for 20 minutes, and the dashboard says the nodes are half empty. Explain.** (More important)

- **Short:** "Half empty by usage can still be full by requests. I'd read the scheduling event, then compare the Pod's request with what's left to reserve on each node."
- **Detail:** `kubectl describe node` lists Allocated resources. Also check whether one Pod asks for more than any single node has. In that case adding more of the same nodes never helps. ([requests and limits][k-res])

**Q4. Only the Pods on one node show ImagePullBackOff. What does that suggest?** (Less important)

- **Short:** "Something about that node: its network path to the registry, its credentials, its disk or its CPU type. But first I'd check that the other nodes aren't just running from a copy they pulled earlier."
- **Detail:** Test by starting a Pod with a tag none of the nodes has. If it fails everywhere, the registry or the credentials broke, and the other nodes only looked healthy. ([images][k-images])

**Q5. A container is OOMKilled. A teammate wants to double the limit. Do you agree?** (More important)

- **Short:** "Maybe, after I've seen the memory graph. If it climbs forever, it's a leak, and doubling only moves the crash to later. If it peaks at the same level every time, the limit is too low, and I'd raise it."
- **Detail:** In an incident, doubling the limit first is fine if you say it's temporary and write down the follow-up. ([memory limits][k-mem])

#### Common wrong answers

- **"I'd check the logs of the Pending Pod."** Nothing has started, so there are none. Read the events. ([Pod lifecycle][k-life])
- **"CrashLoopBackOff is the error."** It only says Kubernetes is waiting before the next try. The cause is in the exit code and the logs. ([Pod lifecycle][k-life])
- **"OOMKilled means the node ran out of memory."** Usually the container passed its own limit. A full node shows up as evictions. ([memory limits][k-mem], [node-pressure eviction][k-evict])
- **"I'd delete the Pod and see."** You lose the previous logs and the exit code.

#### Worked scenario: Spark executors die every night at the same step

*A nightly Spark job on Kubernetes loses executors at the same stage every night. The Pods show `OOMKilled`.*

1. `kubectl describe pod EXECUTOR` shows Reason `OOMKilled`, exit code 137, and a memory limit of about 8.8 GiB.
2. The job sets `spark.executor.memory=8g`. Spark adds overhead on top, 10% by default for JVM jobs. So 8 GiB plus 0.8 GiB is the whole container. ([Spark on Kubernetes][spark-k8s], [Spark settings][spark-conf])
3. This stage calls a Python library. Its memory sits outside the Java heap, so it has to fit into that 0.8 GiB. (For jobs submitted as Python, Spark's default overhead is 40%.) ([Spark on Kubernetes][spark-k8s])
4. It is always the same stage, because one customer has far more rows than the others and lands in one huge partition.
5. Fix: raise `spark.executor.memoryOverhead`, run fewer tasks per executor, and split the large key.
6. Check: peak memory stays below the limit with room to spare for a week of runs.

## Part 3: Helm

### 11. Helm basics

**Tag: Less important.** For support roles: Can skip.
**Evidence:** 15% of DevOps and platform postings name Helm, and 5% of support postings ([survey](#posting-survey)). The most repeated Helm question came up in 2 of 134 recorded interviews. ([MeetAssist (vendor)][e-meet]) The CKA exam lists it by name. ([CKA exam outline][e-cka]) It is on your CV, so expect a question about it even where the posting doesn't mention it.

**Key terms**

- **Chart:** a package of Kubernetes manifests with placeholders. ([using Helm][h-using])
- **Values:** the settings that fill the placeholders, from `values.yaml`, `-f` files or `--set`. ([using Helm][h-using])
- **Release:** one installed copy of a chart, with a name. ([using Helm][h-using])
- **Revision:** a numbered version of a release. Each install, upgrade and rollback adds one. ([using Helm][h-using])
- **Hook:** a job that runs at a set moment, such as before an upgrade. ([chart hooks][h-hooks])

#### Level 1: the core idea

Helm fills in a set of Kubernetes manifests from your settings, installs them as one unit, and remembers each version so you can go back. ([using Helm][h-using])

60-second answer:

> "Helm is a package manager for Kubernetes. A chart is a set of manifests with placeholders, and a values file fills them in. So I keep one chart and a small values file for each environment.
>
> When I install a chart, Helm creates a release, and every upgrade adds a numbered revision. If an upgrade goes wrong, helm history shows the revisions and helm rollback goes back to a good one. A rollback also gets a new number.
>
> In a pipeline, I'd use helm upgrade with dash dash install, so one command covers the first install and every upgrade. I'd add the flag that rolls back on failure, and a timeout. Before a risky change, I'd render the templates and read what will change.
>
> I deployed services to Kubernetes with Helm at Volvo Cars, so this is familiar ground."

Sources: [using Helm][h-using], [helm upgrade][h-up], [helm rollback][h-rb], [helm history][h-hist], [helm template][h-tmpl]

#### Level 2: working depth

```bash
helm template orders ./chart -f values-prod.yaml      # render locally, check nothing in the cluster
helm lint ./chart -f values-prod.yaml                 # find mistakes in the chart
helm upgrade --install orders ./chart -n shop -f values-prod.yaml \
  --rollback-on-failure --timeout 5m                  # Helm 3 calls the flag --atomic
helm history orders -n shop                           # revisions and their status
helm rollback orders 13 -n shop                       # go back to revision 13
helm get values orders -n shop --all                  # every value in effect; without --all, only yours
helm get manifest orders -n shop                      # what Helm sent to the cluster
```

Sources: [helm template][h-tmpl], [helm lint][h-lint], [helm upgrade][h-up], [helm history][h-hist], [helm rollback][h-rb], [get values][h-getval], [get manifest][h-getman]

- **Which value wins:** `--set` beats the `-f` files, and among the files the last one wins. ([using Helm][h-using], [helm upgrade][h-up])
- **The first install:** add `--create-namespace` if the namespace may not exist yet. ([helm upgrade][h-up])
- **A config change that doesn't restart the Pods:** add a hash of the ConfigMap as a Pod annotation (`checksum/config`). When the config changes, the Pod template changes too, and that starts a rollout. ([chart tips][h-tips])

Common follow-ups:

- **"The upgrade failed. What state are you in?"** Without the rollback flag, some objects can be new and some old, and the release is marked `failed`. With it, Helm goes back to the last good revision. If the first install fails, there is none, so Helm removes the release. ([helm upgrade][h-up], [helm install][h-instcmd], [Helm source: status][h-status])
- **"What doesn't a rollback bring back?"** Data. If the release changed the database, the old code meets the new schema. Custom resource definitions in the `crds/` folder aren't upgraded or removed by Helm either. ([charts][h-charts])
- **"What changed in Helm 4?"** `--atomic` became `--rollback-on-failure` and `--force` became `--force-replace`. The old names still work with a warning. ([Helm 4 overview][h-v4])

#### Level 3: deep dive

- Helm keeps each revision as a Secret in the release's namespace. The Kubernetes limit of about 1 MB applies, so a very large chart can fail to install for that reason alone. ([advanced Helm][h-adv])
- Defaults: 10 revisions kept, 5-minute timeout. ([helm upgrade][h-up])
- Without `--wait`, Helm 4 waits only for hooks. The release can say `deployed` while the Pods are still crashing. ([helm upgrade][h-up])
- `--reuse-values` keeps the values of the last release. If the new chart version adds a default, `--reset-then-reuse-values` is the one that picks it up. ([helm upgrade][h-up])
- Hooks run in order of weight. A failed hook fails the release. Helm doesn't manage the objects that hooks create, so clean them up with a delete policy. ([chart hooks][h-hooks])
- Helm 3 got its last bug fixes on September 9, 2026. Security fixes end on February 10, 2027. ([Helm 3 end of life][h-eol])

#### Practice questions

**Q1. You run the same service in 3 environments. What does Helm save you?** (Less important)

- **Short:** "Copies. I keep one chart and 3 small values files, and Helm tracks which version is installed where. Without it, I'd have 3 sets of manifests that slowly drift apart."
- **Detail:** Kustomize is the other common answer: it patches plain manifests and has no templates and no release history. Knowing why your team picked one is worth more than defending either.

**Q2. A Helm upgrade reports success, but users see errors. Why can that happen?** (Less important)

- **Short:** "Helm may only have checked that the cluster accepted the manifests. Unless I ask it to wait, it doesn't check that the Pods became ready."
- **Detail:** Use `--wait` or `--rollback-on-failure` with a timeout, and have real readiness probes for it to check. ([helm upgrade][h-up])

**Q3. How do you review what an upgrade will change?** (Less important)

- **Short:** "I render the new version with helm template, compare it with helm get manifest for the running release, and read the difference before I deploy."
- **Detail:** For a clean comparison, use `helm template orders ./chart -n shop --is-upgrade --no-hooks -f values-prod.yaml`, because `helm get manifest` leaves hooks out. `helm template` doesn't ask the cluster. `helm upgrade --dry-run=server` does, so it catches more. But it stops before it sends the objects, so admission policies, quotas and fields that can't change can still fail in the real upgrade. Its output includes Secrets unless you add `--hide-secret`. ([helm template][h-tmpl], [get manifest][h-getman], [helm upgrade][h-up], [Helm source: upgrade][h-src-up])

**Q4. How do hooks decide their order?** (Can skip)

- **Short:** "By weight, lowest first, then by kind and name."
- **Sources:** [chart hooks][h-hooks]

#### Common wrong answers

- **"Rollback restores everything."** It restores the manifests. Data stays as it is.
- **"`helm template` proves it will work."** It only proves that the templates render. ([helm template][h-tmpl])
- **"A rollback goes back to the old revision number."** It adds a new revision with the old content. ([using Helm][h-using], [helm rollback][h-rb])

#### Worked scenario: every deploy says another operation is in progress

*A CI job was cancelled in the middle of `helm upgrade`. Since then every deploy fails with `another operation (install/upgrade/rollback) is in progress`.*

1. Helm reads the last revision's status and refuses to start while it is pending. The cancelled job never finished the record. ([Helm source][h-action], [Helm source: status][h-status])
2. Make sure nobody is deploying right now: check running pipelines and ask the team.
3. `helm history orders -n shop` shows revision 14 as `pending-upgrade` and 13 as `deployed`. ([helm history][h-hist])
4. `helm rollback orders 13 -n shop` creates revision 15 from the good one, and deploys work again. This is common field practice. Helm's own docs describe the pending states but not this fix.
5. Check the Pods, then run the failed deploy again.
6. Prevent it: allow one deploy at a time, and don't let a newer run cancel a deploy that has started. ([concurrency][g-conc])

## Part 4: CI/CD

### 12. Pipelines and failed builds

**Tag: More important.** For support roles: Less important.
**Evidence:** the strongest topic in the data. CI/CD came up in 50% of the recorded interviews, more than anything else. Pipeline design came up in 7 of 134 and CI/CD definitions in 5. ([MeetAssist (vendor)][e-meet]) 63% of DevOps and platform postings name it, against 9% of support postings ([survey](#posting-survey)).

**Key terms**

- **Continuous integration (CI):** every change is merged often, and built and tested automatically. ([AWS on continuous integration][aws-ci])
- **Continuous delivery:** every change that passes is ready to release, and a person approves production. ([AWS on continuous delivery][aws-cd])
- **Continuous deployment:** every change that passes goes to production by itself. ([AWS on continuous delivery][aws-cd])
- **Artifact:** a file that a build produces and keeps, such as a package or a test report. ([Jenkins glossary][j-glossary], [artifacts][g-artifacts])
- **Runner or agent:** the machine that runs a job. ([Actions overview][g-understand], [managing nodes][j-nodes])
- **Flaky test:** a test that sometimes fails with no change in the code.
- **GitOps:** a program in the cluster keeps the cluster equal to what is in Git. ([Argo CD][argo])

#### Level 1: the core idea

A pipeline takes every change through the same steps: check, build, test, release. Build the artifact once, then promote that same artifact from staging to production. ([AWS: build once][aws-once])

60-second answer:

> "A pipeline takes every change through the same steps, so a release doesn't depend on who runs it. On a pull request, it runs the quick checks: lint, unit tests, a build. After the merge, it builds one artifact, usually a container image, tags it with the commit, and deploys it to staging. Then that same image goes to production. If production got a new build, I'd be shipping something I never tested.
>
> At Proptimal I set up the whole process for a team of 4. Checks ran on every pull request, a push to main deployed to staging, and publishing a GitHub release deployed to production. So a person decided when to release, and every production deploy had a version name.
>
> When a build fails, I read the first error, and I ask what changed since the last build that passed. Sometimes nothing in our code did."

Sources: ([AWS on continuous integration][aws-ci], [AWS on continuous delivery][aws-cd], [AWS: build once][aws-once]). The Proptimal details come from your own notes in the Deployment guide on the practice site.

#### Level 2: working depth

**Sort a failed build into a group before you fix it.** The grouping is mine, not from a source.

| Group | The clue | First move |
|---|---|---|
| The code | The same test fails every time | Run that test at that commit on your machine |
| A dependency moved | Nothing changed in Git | Compare package and base image versions with the last good build, then pin them |
| The environment | Passes locally, fails in CI | Compare versions, variables, CPU type, and files missing from Git |
| Access | 401, 403, or an empty value | Find out which identity the job used and what it may do |
| The machine | Killed, disk full, timed out | Check memory, disk and run time |
| An outside service | A timeout or a 5xx from a registry or API | Retry with a wait, and cache what you can |
| Chance | Passes on a re-run with no change | Treat it as a flaky test and record it |

Common follow-ups:

- **"The pipeline is slow. What do you do?"** Measure which step takes the time. Then cache dependencies, run independent jobs in parallel, and run the slowest tests later or only when the code they cover changes.
- **"How do you deal with a flaky test?"** Take it out of the required checks, give it an owner and a date, and fix the cause, which is often timing or shared data. Blind retries hide real bugs.
- **"How do database changes fit in?"** Make them work with both the old and the new version of the app: add the new column first, switch the code, and remove the old column later. This pattern is called parallel change, or expand and contract. ([Martin Fowler (blog)][fowler-pc]) (Source: Martin Fowler's site, a blog.)

#### Level 3: deep dive

- **Exit codes run everything.** A step fails when its command returns something other than 0. ([workflow syntax][g-syntax], [sh step][j-sh]) In a pipe such as `pytest | tee log.txt`, the shell reports the last command, so a failed test run looks like a success. `set -o pipefail` fixes that. ([Bash set][bash-set])
- **In GitHub Actions**, a `run` step on Linux without a `shell` setting uses `bash -e`, with no `pipefail`. Writing `shell: bash` turns it on. ([workflow syntax][g-syntax])
- **Tags and digests.** Promote by digest, or by a tag you never reuse, such as the commit hash. A reused tag can point to something you didn't test. ([build best practices][d-best])
- **DORA metrics.** Five numbers for delivery performance: change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate. Older material lists four. ([DORA metrics][dora])
- **GitOps with Argo CD.** It compares the cluster with Git and marks differences `OutOfSync`. Automatic sync doesn't delete resources you removed from Git unless you turn pruning on. ([Argo CD][argo], [Argo CD auto sync][argo-sync]) 22% of DevOps and platform postings name GitOps, Argo CD or Flux ([survey](#posting-survey)).

#### Practice questions

**Q1. Design a delivery pipeline for a Python API that runs in containers.** (More important)

- **Short:** "Pull request: lint, type checks, unit tests and a test build. Merge: build the image once, tag it with the commit, scan it, push it, deploy to staging and run a few end-to-end tests. Then an approval, and the same image goes to production in steps, with health checks and a quick way back."
- **Detail:** Ask before you draw: how many deploys a week, how bad is a failure, who approves? Name what stops a bad release at each step. Then add where secrets come from, who may deploy, and how a database change ships. ([AWS: build once][aws-once], [environments][g-env])

**Q2. Nobody changed the code, but today's build fails. Where do you look?** (More important)

- **Short:** "At everything outside the code: a new package version, a moved base image, an updated runner image, an expired token, or a service that's down. I compare today's log with the last good one, line by line, until they differ."
- **Detail:** Then remove the cause of the surprise: a lock file for packages, a digest for the base image, and an alert before tokens expire. ([build best practices][d-best], [secure use][g-secure])

**Q3. A release is causing errors. Do you roll back or fix forward?** (More important)

- **Short:** "Roll back first, if the old version still works with the current data. It's the fastest way to stop the harm. At Proptimal a user's app crashed on a data type error. I rolled production back, restored the data, ran a migration, and then we added strict type checks."
- **Detail:** Fix forward when going back is worse, for example when a database change can't be undone. Either way, keep the logs before you change anything. The incident details come from your notes in the Deployment guide.

**Q4. Merges deploy to staging automatically, and a person starts each production release. What is that called, and when would you take the person out?** (More important)

- **Short:** "Continuous delivery. I'd move to continuous deployment when the tests catch what the person was catching, releases are small, and rolling back is quick and practiced."
- **Sources:** [AWS on continuous delivery][aws-cd]

#### Common wrong answers

- **"I'd re-run it until it's green."** One re-run to test for chance is fine. After that you're hiding a problem.
- **"CI/CD is Jenkins."** (Or any other tool.) It is the practice. Tools come after.
- **"We rebuild for production, it's the same code."** The base image or a package may have moved in between. ([AWS: build once][aws-once])

#### Worked scenario: green build, broken tests

*A bug reaches production. The test that covers it exists, and it had been failing for 2 weeks. Every build was green.*

1. Open the log of a green build and search for the test's name. It says `FAILED`, and the step still passed.
2. The step runs `pytest -q | tee test.log`. The shell reports the exit code of `tee`, which is 0. ([Bash set][bash-set])
3. Somebody added `tee` two weeks ago, to keep the log. That matches the date of the first failure.
4. Fix: set `shell: bash` for the step, or put `set -o pipefail` at the top of the script. ([workflow syntax][g-syntax])
5. Prove it: push a branch with a test that must fail, and check that the build goes red.
6. Look for the same mistake elsewhere: search all workflows for a pipe in a `run` step.

---

### 13. GitHub Actions: secrets and caching

**Tag: Less important.** For support roles: Can skip.
**Evidence:** 18% of DevOps and platform postings name GitHub Actions and 2% of support postings do ([survey](#posting-survey)). None of the most repeated recorded questions is about it by name. ([MeetAssist (vendor)][e-meet]) But it is on your CV, and it is the easiest tool to use as your example when CI/CD comes up.

**Key terms**

- **Workflow, job, step:** a YAML file in the repository; a set of steps on one machine; one command or action. ([Actions overview][g-understand])
- **Action:** a reusable step, such as `actions/checkout`. ([Actions overview][g-understand])
- **`GITHUB_TOKEN`:** a short-lived token that GitHub creates for each job. ([GITHUB_TOKEN][g-token])
- **Environment:** a named target, such as production, with its own secrets and approval rules. ([environments][g-env])
- **OIDC:** the job proves who it is with a signed token, and the cloud gives it short-lived access. Nothing is stored. ([OIDC reference][g-oidc])
- **Cache:** files saved to make later runs faster. It can be missing at any time. ([dependency caching][g-cache])
- **Artifact:** an output you want to keep or pass to another job. ([artifacts][g-artifacts])

#### Level 1: the core idea

On GitHub's own machines, every job starts clean. So it needs access and speed from outside: secrets or OIDC for access, a cache for speed. A self-hosted machine can keep files from earlier jobs. ([Actions overview][g-understand], [OIDC reference][g-oidc], [dependency caching][g-cache], [secure use][g-secure])

60-second answer:

> "A workflow is a YAML file in the repository. An event like a push starts it, and it has jobs that run on fresh machines. Jobs run in parallel unless one needs another.
>
> For secrets, my first step is to have fewer of them. For cloud access I'd use OIDC. The job gets a signed token from GitHub, the cloud checks which repository and branch it came from, and it gives back access that expires by itself. So there's no long-lived key to leak. What's left goes into environment secrets, with an approval for production.
>
> For caching, the key is what matters. I put a hash of the lock file in it. When the dependencies change, the key changes and I get a fresh cache. Everything else reuses the old one.
>
> And I keep caches and artifacts apart. A cache saves time and may be gone tomorrow. An artifact is an output I need."

Sources: [Actions overview][g-understand], [OIDC reference][g-oidc], [environments][g-env], [dependency caching][g-cache], [artifacts][g-artifacts]

#### Level 2: working depth

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]          # also fills the cache that new branches can read

permissions:
  contents: read              # the smallest useful default

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.13"
          cache: pip          # the key includes a hash of requirements.txt
      - run: pip install -r requirements.txt
      - run: pytest -q

  deploy:
    if: github.ref == 'refs/heads/main'
    needs: test
    runs-on: ubuntu-latest
    environment: production   # its own secrets and approvals
    concurrency: production   # one deploy at a time, in no guaranteed order (scenario 14)
    permissions:
      contents: read
      id-token: write         # lets the job ask for an OIDC token
    steps:
      - uses: actions/checkout@v7
      - uses: aws-actions/configure-aws-credentials@v6   # lock this one to a commit, see level 3
        with:
          role-to-assume: ${{ vars.DEPLOY_ROLE_ARN }}
          aws-region: us-east-1
      - run: ./deploy.sh "$GITHUB_SHA"
```

Sources: [workflow syntax][g-syntax], [OIDC with AWS][g-oidcaws], [concurrency][g-conc], [environments][g-env], [setup-python][setuppy], [AWS login action][awscreds]

The action versions above (`actions/checkout@v7`, `actions/setup-python@v7`, `aws-actions/configure-aws-credentials@v6`) are the current ones as of December 2026. `ubuntu-latest` has meant Ubuntu 26.04 since November 2026, so write `ubuntu-24.04` or `ubuntu-26.04` to avoid a surprise move ([runner images](https://github.com/actions/runner-images), [GitHub changelog](https://blog.github.com/changelog/2026-09-17-ubuntu-26-generally-available-and-latest-migration/)).

- **Which secret wins:** environment over repository over organization. An unset secret is an empty string, with no error. ([secrets reference][g-secrets], [using secrets][g-usesecrets])
- **How the cache looks for a match:** the exact key, then caches that start with the key, then the `restore-keys` prefixes. It searches the current branch first and then the default branch. A pull request can also read the caches of its base branch. A cache is never changed after it is saved. ([dependency caching][g-cache])

Common follow-ups:

- **"Why is my secret empty?"** Usual causes: the run came from a fork or from Dependabot, the secret belongs to an environment the job doesn't name, or a reusable workflow wasn't given it. ([using secrets][g-usesecrets], [secrets reference][g-secrets])
- **"How do you debug a failing workflow?"** Read the first failed step, re-run with debug logging turned on, then run the same commands in the same container on your machine. ([debug logging][g-debug], [re-running jobs][g-rerun])
- **"Cache or artifact?"** Dependencies go in a cache. Test reports and builds are artifacts. ([artifacts][g-artifacts])

#### Level 3: deep dive

- **Limits (as of December 2026).** 10 GB of cache per repository by default, and an owner can raise it and pay for the extra. By default, a cache that isn't read for 7 days is removed. Secrets can be up to 48 KB, with 100 per repository. A job on GitHub's machines stops after 6 hours, and one matrix can create 256 jobs. ([dependency caching][g-cache], [secrets reference][g-secrets], [Actions limits][g-limits])
- **The OIDC subject changed.** For repositories created, renamed or transferred after July 15, 2026, it includes numeric IDs: `repo:my-org@123456/my-repo@456789:ref:refs/heads/main`. A trust policy written the old way doesn't match. ([OIDC reference][g-oidc])
- **An environment changes the subject too.** If the job names an environment, the subject ends in `:environment:production` and the branch isn't in it. ([OIDC reference][g-oidc])
- **`pull_request_target`** runs with your secrets, so code from a fork must never run there. Since December 2, 2026, GitHub blocks this trigger by default in public repositories on GitHub.com (not on GitHub Enterprise Server), and an owner can allow it again with an Actions event policy. And `actions/checkout` refuses to fetch a fork's code under it. ([secure use][g-secure], [pull_request_target change][g-prt], [actions/checkout][g-checkout])
- **Lock outside actions to an exact commit.** A tag can be moved to different code. GitHub now recommends a lockfile for this (as of December 2026, GitHub's page does not say whether the lockfile is a preview or generally available). Where you can't use one, write the full commit hash. ([secure use][g-secure])
- **Masking isn't a guarantee.** GitHub hides the exact value of a secret in logs, and a few common encodings of it, such as base64. A value that was changed in another way, for example split or reversed, can slip through. ([secrets reference][g-secrets], [secure use][g-secure], [GitHub runner source: masking][g-src-mask])
- **Approvals.** On the Free, Pro and Team plans, required reviewers work only in public repositories. ([environments][g-env])
- **Concurrency** keeps one running and one waiting run per group by default. A newer waiting run replaces the older one. ([concurrency][g-conc])
- Actions that use `GITHUB_TOKEN` don't start other workflows, with a few exceptions. That surprises people whose bot commits don't trigger a build. ([GITHUB_TOKEN][g-token])

#### Practice questions

**Q1. A workflow deploys to AWS with an access key saved as a secret. What would you change?** (Less important)

- **Short:** "I'd replace the key with OIDC. AWS trusts tokens from our repository, and only for the main branch or the production environment. Then the job gets access that expires, and I delete the old key."
- **Detail:** Steps: add GitHub as an identity provider in AWS, create a role with only the permissions the deploy needs, limit the trust policy by `sub` and `aud`, give the job `id-token: write`, test, and then remove the key. ([OIDC with AWS][g-oidcaws], [OIDC reference][g-oidc])

**Q2. A pull request from a fork fails because a token is empty. A teammate suggests `pull_request_target`. What do you say?** (Less important)

- **Short:** "The empty token is on purpose, because anyone can open a fork. That trigger runs with our secrets, so a fork's code must never run there. GitHub now blocks it by default in public repositories, and I wouldn't switch that off. I'd split the work: tests without secrets for the fork, and the step that needs the token after a maintainer has reviewed it."
- **Sources:** [using secrets][g-usesecrets], [secure use][g-secure], [pull_request_target change][g-prt]

**Q3. Every new pull request starts with an empty cache, although the repository has plenty of cache entries. Why?** (Less important)

- **Short:** "Caches belong to a branch. A new branch can read its own and the default branch's. If the workflow only runs on pull requests, the main branch never saves one."
- **Detail:** Run the workflow on pushes to main as well. ([dependency caching][g-cache])

**Q4. When would you use a matrix?** (Can skip)

- **Short:** "To run the same job against several versions, like 3 Python versions, without copying the job 3 times."
- **Detail:** By default, one failure cancels the rest of the matrix. Set `fail-fast: false` to see all the results. ([workflow syntax][g-syntax])

#### Common wrong answers

- **"Secrets can't leak, GitHub masks them."** Masking covers the exact value and a few encodings of it. Any other form can slip through. ([secure use][g-secure], [GitHub runner source: masking][g-src-mask])
- **"I'll put the build output in the cache."** It can disappear. Use an artifact. ([artifacts][g-artifacts], [dependency caching][g-cache])
- **"I'll give the workflow write access to everything, it's simpler."** Then one bad action can change your repository. Start with read. ([secure use][g-secure])

#### Worked scenario: the cache that never helps

*`pip install` takes 6 minutes in every pull request. The log says `Cache not found`, but the Caches page in the Actions tab shows 9 GB.*

1. Compare the keys. The entries belong to old pull requests. A cache made in one pull request can't be read by another. ([dependency caching][g-cache])
2. The workflow runs on `pull_request` only, so the main branch has no cache for new branches to use.
3. The key contains `${{ github.sha }}`. Every commit gets a new key, so even the same pull request misses, and the 10 GB fill up. ([dependency caching][g-cache])
4. Fix the key: `pip-${{ runner.os }}-${{ hashFiles('requirements.txt') }}`, with `pip-${{ runner.os }}-` as a restore key.
5. Run the workflow on pushes to main too.
6. Check: open a new pull request and look for `Cache restored` and a short install.

---

### 14. Jenkins

**Tag: Less important.** For support roles: Can skip.
**Evidence:** 14% of DevOps and platform postings in my survey name Jenkins, and 22% of those in Northern Virginia and DC. Among 27 postings from large local employers it was 9 ([survey](#posting-survey)). An outside count of 182,485 DevOps Engineer postings from April to June 2026 has it at 36%, and falling. That page doesn't say which countries it covers. ([Draup in SD Times (news)][e-draup]) The most repeated Jenkins question came up in 2 of 134 recorded interviews. ([MeetAssist (vendor)][e-meet]) **It isn't on your CV, so prepare an honest answer.**

**Key terms**

- **Controller:** the server that holds the settings and plans the work. ([Jenkins glossary][j-glossary])
- **Agent (or node):** a machine that runs builds. ([managing nodes][j-nodes])
- **Executor:** one slot for one build at a time on a node. ([Jenkins glossary][j-glossary])
- **Label:** a tag that sends a build to the right kind of agent. ([Jenkins glossary][j-glossary])
- **Jenkinsfile:** the pipeline as code, kept in the repository. ([using a Jenkinsfile][j-file])
- **Declarative and Scripted:** two ways to write it. Declarative is the simpler one, with a fixed structure. ([Jenkins Pipeline][j-pipe])
- **Shared library:** pipeline code that several projects reuse. ([shared libraries][j-shared])

#### Level 1: the core idea

Jenkins is a CI server that you run yourself. The controller plans, agents build, and a Jenkinsfile in the repository describes the pipeline. ([managing nodes][j-nodes], [using a Jenkinsfile][j-file])

60-second answer:

> "I haven't run Jenkins at work. I've worked with GitHub Actions, and most ideas carry over. The controller holds the settings and plans the work, and agents run the builds. The pipeline is a Jenkinsfile in the repository, with stages and steps.
>
> The differences I'd prepare for are the upkeep and the secrets. You patch the server and its plugins yourself, and agents can go offline or run out of disk. Secrets come from the credentials store. I'd pass them to the shell in single quotes, because with double quotes Groovy writes the value into the command line, where other processes on that machine can see it.
>
> When a build fails, the method is the same: read the console output from the first error. At Volvo Cars I learned Terraform, Helm and Kubernetes in two weeks, so I'm comfortable picking up a tool like this quickly."

Sources: [managing nodes][j-nodes], [using a Jenkinsfile][j-file], [using credentials][j-creds]

#### Level 2: working depth

```groovy
pipeline {
  agent { label 'linux' }
  options {
    timeout(time: 20, unit: 'MINUTES')
    disableConcurrentBuilds()
  }
  stages {
    stage('Test') {
      steps {
        sh 'python3 -m venv .venv && .venv/bin/pip install -r requirements.txt'
        sh '.venv/bin/pytest --junitxml=report.xml'
      }
    }
    stage('Deploy') {
      when { branch 'main' }    // needs a multibranch Pipeline; otherwise this stage is skipped
      steps {
        withCredentials([string(credentialsId: 'deploy-token', variable: 'TOKEN')]) {
          sh './deploy.sh'      // the script reads TOKEN from its environment
        }
      }
    }
  }
  post {
    always  { junit 'report.xml' }
    failure { echo 'Tell the team here' }
  }
}
```

Sources: [pipeline syntax][j-syntax], [using a Jenkinsfile][j-file], [using credentials][j-creds]

| GitHub Actions | Jenkins |
|---|---|
| Workflow file | `Jenkinsfile` |
| Job and step | Stage and step |
| Runner | Agent with an executor |
| `runs-on` | `agent { label '...' }` |
| Secret | Credential, used with `withCredentials` or `credentials()` |
| Reusable workflow | Shared library |
| `if: always()` | `post { always { ... } }` |

Common follow-ups:

- **"What's the difference between unstable and failed?"** Failed means a step returned an error. Unstable means the build ran to the end, but something marked it down, usually a test report. In the example above, a failing test makes the `sh` step fail, so the build is failed. To get unstable, let the test step pass and have `junit` set the result. ([using a Jenkinsfile][j-file], [pipeline syntax][j-syntax])
- **"Where should builds run?"** On agents. Jenkins recommends 0 executors on the controller, because a build there can reach the controller's own files. ([controller isolation][j-iso])
- **"How do you cache dependencies?"** Keep a folder on the agent or mount one into the build container, for example `args '-v $HOME/.m2:/root/.m2'`. ([Docker with Pipeline][j-docker])

#### Level 3: deep dive

- **Groovy code always runs on the controller.** Only steps such as `sh` run on the agent. Reading a large file with Groovy uses the controller's memory. ([pipeline best practices][j-best])
- **Masking only prevents accidents.** Jenkins replaces the value with `****`, and base64 copies of it too. Anyone who can change the Jenkinsfile can still get the secret out. Limit who can use each credential. ([using a Jenkinsfile][j-file], [using credentials][j-creds], [Jenkins masking source][j-b64])
- **Agents go offline by themselves** when disk space, temporary space or response time passes a limit. Low swap and a wrong clock are only reported. ([managing nodes][j-nodes], [Jenkins source: node monitors][j-src-mon])
- **`post` conditions:** `always`, `success`, `failure`, `unstable`, `changed`, `fixed`, `aborted`, `cleanup` and a few more. They are part of Declarative pipelines. In Scripted ones, use `try` and `finally`. ([pipeline syntax][j-syntax], [using a Jenkinsfile][j-file])
- **`disableConcurrentBuilds(abortPrevious: true)`** stops the older build when a new one starts. Use it for tests, never for deploys. ([pipeline syntax][j-syntax])

#### Practice questions

**Q1. We use Jenkins and you've used GitHub Actions. What will feel different?** (Less important)

- **Short:** "The pipeline ideas are the same. What's new for me is that you run the server: upgrades, plugins, agents and backups. I'd want to know who looks after that today."
- **Sources:** [managing nodes][j-nodes], [using a Jenkinsfile][j-file]

**Q2. The console shows `****`, but the token still leaked. How is that possible?** (Less important)

- **Short:** "Masking only hides the value in the log, and a few encodings of it. The value could have leaked through the process list, a file, or a form Jenkins doesn't know, like hex. I'd replace the token first and then look for the path."
- **Detail:** Check for `sh "..."` with double quotes around a secret. Groovy fills it in before the shell starts, so it becomes part of the command. Also check for scripts that take the token as an argument, because arguments show up in the process list. Let the script read it from its environment. ([using a Jenkinsfile][j-file], [using credentials][j-creds])

**Q3. Builds sit in the queue and never start. What do you check?** (Less important)

- **Short:** "Whether any agent with the right label is online and has a free executor. Then why not: disk space, a lost connection, or one stuck build holding the slot."
- **Detail:** The node's page shows why Jenkins took it offline. ([managing nodes][j-nodes])

**Q4. How do you write a shared library?** (Can skip)

- **Short:** "I know what it's for: common steps in one repository that many Jenkinsfiles load. I haven't written one."
- **Sources:** [shared libraries][j-shared]

#### Common wrong answers

- **"I've used Jenkins"** when you haven't. The next question is about your Jenkinsfile. Say what you've used and how it maps.
- **"Add more executors to the controller."** That is the thing to avoid. ([controller isolation][j-iso])

#### Worked scenario: Monday morning, nothing builds

*20 builds are waiting. No pipeline has changed since Friday.*

1. The queue says the builds are waiting for an agent labeled `linux`. The node page shows both `linux` agents offline.
2. The reason on the page is free disk space below the limit. Jenkins takes a node offline by itself when that happens. ([managing nodes][j-nodes])
3. On the agent, `du -xh / --max-depth=2 | sort -h | tail` points to old workspaces and unused Docker images.
4. Clean up: `docker system prune -a` and the old workspaces. Without `-a` it removes only untagged images, so the old tagged ones would stay. With it, the next builds have to pull their images again. Read what a command will delete before you confirm it, and leave volumes alone. ([pruning][d-prune], [docker system prune][d-sysprune])
5. Bring the agents back online and watch the queue drain.
6. Prevent it: clean the workspace after each build, prune images every night, and send an alert at 80% disk use.

## Part 5: Terraform and CloudFormation

### 15. Terraform state and locking

**Tag: More important.** For support roles: Less important.
**Evidence:** 58% of DevOps and platform postings name Terraform, against 9% of support postings ([survey](#posting-survey)). The state file came up in 4 of 134 recorded interviews, and Terraform or infrastructure as code in general in 3 each. ([MeetAssist (vendor)][e-meet]) The Terraform Associate exam lists state, locking, remote state and drift. ([Terraform exam list][t-exam])

**Key terms**

- **Provider:** the plug-in that talks to one platform, such as AWS or Azure. ([terraform init][t-init])
- **Resource address:** the name of a thing in your code, such as `aws_s3_bucket.reports`. ([state commands][t-statecmd])
- **State:** the record that links each address to one real object. ([purpose of state][t-purpose])
- **Backend:** where the state is stored. ([state][t-state])
- **Lock:** a mark that stops two runs from changing the state at once. ([state locking][t-lock])
- **Workspace:** a second state for the same code. ([workspaces][t-ws])

#### Level 1: the core idea

State is Terraform's record of which real object belongs to which line of code. On a team, it lives in one shared, locked and protected place. ([purpose of state][t-purpose], [state][t-state], [state locking][t-lock])

60-second answer:

> "State is the record that links my code to the real things in the cloud. The code says I want a database called orders. The state says which actual database that is. Terraform compares the code, the state and the cloud to work out what to change.
>
> On a team, the state has to live in one shared place, like a storage bucket with versioning and encryption. It also has to be locked, so two runs can't change it at the same moment. If a second run says the state is locked, that's the protection working.
>
> State can hold passwords in plain text. So I limit who can read it, and I never commit it to Git.
>
> I used Terraform for our Azure infrastructure at Volvo Cars. The rules are the same on AWS: an S3 bucket with versioning, and the lock file option turned on."

Sources: [purpose of state][t-purpose], [state][t-state], [state locking][t-lock], [sensitive data][t-sens], [S3 backend][t-s3]

#### Level 2: working depth

```hcl
terraform {
  backend "s3" {
    bucket       = "acme-tf-state"
    key          = "orders/prod.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true        # writes orders/prod.tfstate.tflock while a run is active
  }
}
```

- The run needs permission to read, write and delete the lock file. Locking through DynamoDB still works but is deprecated (still so in Terraform 1.17, December 2026). ([S3 backend][t-s3])
- On Azure, the `azurerm` backend locks with a built-in feature of Blob Storage. ([azurerm backend][t-azurerm])
- **Commands:** `terraform state list`, `terraform state show ADDRESS`, and `terraform state pull > backup.tfstate` before anything risky. ([state commands][t-statecmd], [recover state][t-recover])

Common follow-ups:

- **"Why not keep state in Git?"** No lock, old copies everywhere, and secrets in plain text in the history. ([state][t-state], [sensitive data][t-sens])
- **"One state or many?"** Many. Split by environment and by things that change together. A mistake then reaches less, and plans run faster.
- **"Are workspaces enough to separate production from test?"** Not if they need different access rights, because workspaces share one backend. HashiCorp says so in its docs. ([workspaces][t-ws], [when to use workspaces][t-cliws])

#### Level 3: deep dive

- **Read the whole lock error.** Every failure to lock starts with `Error acquiring the state lock`, including a missing permission. If the message has a `Lock Info` part (ID, who, when), someone holds the lock or a dead run left it. If it says access was denied, the run wasn't allowed to write the lock file. That tells you nothing about whether someone else holds the lock, so fix the permission and look again. ([Terraform source: lock][t-src-lock], [Terraform source: S3 backend][t-src-s3])
- **`terraform force-unlock LOCK_ID`** removes a lock and changes nothing else. Use it only for your own lock, when Terraform failed to release it. ([force-unlock][t-force])
- **Safety checks.** Each state has a lineage (which history it belongs to) and a serial (a counter). `terraform state push` refuses a state from another history or with a lower counter. ([state push][t-push])
- **If the state can't be saved** at the end of an apply, Terraform writes `errored.tfstate` to the working folder. Fix the access problem, then run `terraform state push errored.tfstate`. A CI job that throws its folder away loses that file. ([Terraform source: apply][t-src-apply])
- **Keeping secrets out.** `sensitive = true` only hides a value on screen. Ephemeral values (from 1.10) and write-only arguments (from 1.11) are never stored. ([sensitive data][t-sens], [ephemeral values][t-ephemeral])
- **Two different "locks".** `.terraform.lock.hcl` records provider versions, and you do commit that one. ([dependency lock file][t-lockfile])

#### Practice questions

**Q1. Why does Terraform need a state file? Couldn't it look at the cloud every time?** (More important)

- **Short:** "The cloud doesn't know which object belongs to which line of my code. State holds that link. It also remembers the order things depend on each other, which Terraform needs when it deletes something I've removed from the code."
- **Sources:** [purpose of state][t-purpose]

**Q2. The pipeline stops with `Error acquiring the state lock`. What do you do?** (More important)

- **Short:** "I read who holds the lock and since when. If it's a run that's still going, I wait. If that run is dead, I check what it managed to change, unlock with the ID from the message, and run a plan."
- **Detail:** If the message is about access, unlocking doesn't help: the job's role is missing a permission on the lock file. If every run leaves a lock behind, the role probably can't delete the file. ([force-unlock][t-force], [Terraform source: S3 backend][t-src-s3], [S3 backend][t-s3])

**Q3. Someone deleted the state file. The infrastructure still runs. What now?** (Less important)

- **Short:** "First, nobody runs apply, because Terraform would think nothing exists and try to create it all again. Then I bring back the last version from the bucket's history and check it with a plan."
- **Detail:** With no older version, import the resources one by one or with import blocks. That is why versioning on the state bucket matters. ([S3 backend][t-s3], [recover state][t-recover], [import][t-import])

**Q4. How would you split the state for 3 environments and 5 teams?** (Less important)

- **Short:** "One state per environment and per team's area, each with its own access rights. Shared things like the network get their own state, and others read its outputs."
- **Detail:** Reading another state's outputs needs read access to that whole state, secrets included. Publishing the few shared values somewhere else is often safer. ([remote state data][t-remote], [when to use workspaces][t-cliws])

#### Common wrong answers

- **"I'd run force-unlock."** Not before you know the run is dead. Two writers can damage the state. ([force-unlock][t-force])
- **"The values are marked sensitive, so the state is safe."** They're still in the file. ([sensitive data][t-sens])
- **"Delete the state and apply again, Terraform will find everything."** It will try to create everything a second time. ([purpose of state][t-purpose])

#### Worked scenario: the lock nobody holds

*Every Terraform job has failed for 3 hours with `Error acquiring the state lock`.*

1. Read the message to the end. It has a `Lock Info` part, so a lock really exists. Who: `runner@ci-7`. Created: 10:14 UTC today, which is when that run took the lock. ([Terraform source: lock][t-src-lock], [Terraform source: lock info][t-src-locker])
2. Find that run. The CI history shows an apply that started at 10:14 UTC, and that someone cancelled a few minutes later. Nothing else is running.
3. A cancelled apply may have changed things already. Read its log to see how far it got.
4. Tell the team, then run `terraform force-unlock LOCK_ID` with the ID from the message. ([force-unlock][t-force])
5. Run `terraform plan`. It shows what the cancelled run left undone. Review it before you apply.
6. Prevent it: run one apply at a time, and don't let a newer run cancel one that has started. ([concurrency][g-conc])

---

### 16. Terraform plan, apply and partial failure

**Tag: More important.** For support roles: Less important. For AWS Support interviews in the Deployment area: More important.
**Evidence:** 58% of DevOps and platform postings name Terraform, and 68% name some form of infrastructure as code ([survey](#posting-survey)). Where to run `apply` in a pipeline came up in 2 of 134 recorded interviews. ([MeetAssist (vendor)][e-meet])

**Key terms**

- **Plan:** a preview of what Terraform would create, change or destroy. ([terraform plan][t-plan])
- **Apply:** carries out a plan. ([terraform apply][t-apply])
- **Saved plan:** a plan written to a file, so that apply does exactly what was reviewed. ([terraform plan][t-plan])
- **Replacement:** destroying an object and creating a new one, because the change can't be made in place. ([lifecycle][t-life])
- **Tainted:** marked as damaged, so the next apply replaces it. ([terraform taint][t-taint])
- **Dependency graph:** the order Terraform works out from references between resources. ([resource graph][t-graph])

#### Level 1: the core idea

Plan shows the change, apply makes it. If apply fails partway, the finished part stays and is recorded. Terraform doesn't roll back. ([terraform plan][t-plan], [apply tutorial][t-applytut])

60-second answer:

> "Plan compares my code, the state and the real cloud, and shows what it would create, change or destroy. Apply does it. In a pipeline, people review a plan on the pull request. After the merge, a fresh plan is saved and approved, and apply runs exactly that file.
>
> If an apply fails halfway, Terraform doesn't undo anything. What finished stays in the cloud and is recorded in the state. What depended on the failed piece never started. So the environment is half done, but Terraform knows which half.
>
> Then I read the errors, fix the cause, and run plan again. The new plan shows only what's left. If something exists in the cloud but isn't in the state, I import it, because creating it again would fail or leave me with two. Then I apply, and I plan once more to check there's nothing left to change.
>
> I used Terraform for our Azure infrastructure at Volvo Cars, and that's the habit I'd bring: after a failure, read the plan before you touch anything."

Sources: [terraform plan][t-plan], [terraform apply][t-apply], [apply tutorial][t-applytut], [import][t-import]

#### Level 2: working depth

**Reading a plan** ([change infrastructure][t-manage])

| Sign | Meaning | How careful to be |
|---|---|---|
| `+` | Create | Check names and sizes |
| `~` | Change in place | Check whether it causes a restart |
| `-` | Destroy | Stop and make sure |
| `-/+` | Destroy, then create again | Stop. On a database, this loses the data |

**The usual pipeline** ([Terraform in automation][t-auto], [terraform apply][t-apply])

```bash
terraform init -input=false
terraform plan -input=false                 # on the pull request: a person reads it, nobody applies it

# after the merge, on the main branch:
terraform plan -out=tfplan -input=false     # a fresh plan, because things may have changed since
terraform apply -input=false tfplan         # after approval: runs exactly this plan, asks nothing
```

**After a partial failure** ([apply tutorial][t-applytut], [terraform apply][t-apply], [import][t-import])

1. Read all the errors. Terraform prints none for the things it skipped, so each one is a failure of its own. Several can still share one cause, such as a missing permission. ([Terraform source: graph walk][t-src-walk])
2. Check that the state was saved and the lock was released.
3. Fix the cause: a permission, a quota, a name that's taken, a bad value.
4. Plan again. Expect only the missing part.
5. If an object exists but isn't in the state, import it.
6. Apply, then plan once more. It should say there is nothing to change.

Common follow-ups:

- **"How do you protect a production database from a bad plan?"** Set `prevent_destroy`, turn on deletion protection in the cloud, and have a person review every plan with a destroy in it. `prevent_destroy` doesn't help if somebody deletes the whole resource block. ([lifecycle][t-life])
- **"When do you use `-target`?"** For emergencies and recovery only. It skips the rest of the plan, so differences pile up unseen. ([terraform plan][t-plan])
- **"What does tainted mean?"** Terraform marked an object as damaged, for example because its setup failed halfway. The next apply replaces it. To force a replacement yourself, use `-replace=ADDRESS`. ([terraform taint][t-taint], [provisioners][t-prov])

#### Level 3: deep dive

- **Only dependent resources are skipped.** Everything that doesn't depend on the failed one still runs, even what hadn't started yet. Terraform works on 10 at a time by default. ([Terraform source: graph walk][t-src-walk], [resource graph][t-graph], [terraform apply][t-apply])
- **A provider can fail after the object exists.** For example, creating a database can time out while Terraform waits for it. The object is then usually in the state, marked as tainted, and the next plan wants to replace it. Look before you apply. ([Terraform source: apply step][t-src-taint], [terraform taint][t-taint])
- **Stale plans.** If the state changed after you saved the plan, apply refuses with `Saved plan is stale`. Make a new one. ([Terraform source: plan][t-src-stale])
- **Saved plans can hold secrets** and a full copy of the configuration. Treat the file like the state. ([Terraform in automation][t-auto])
- **Exit codes for scripts:** `terraform plan -detailed-exitcode` returns 0 for no changes, 1 for an error and 2 for changes. ([terraform plan][t-plan])
- **`create_before_destroy`** turns the order around, so the new object exists before the old one goes. It needs names that can exist twice. ([lifecycle][t-life])
- **`count` or `for_each`.** `count` numbers its objects. Remove one from the middle, and every later one gets a new number, so the plan touches all of them. `for_each` uses keys that don't move. ([count][t-count], [for_each][t-foreach])

#### Practice questions

**Q1. An apply fails on resource 14 of 20. Describe the state of the world.** (More important)

- **Short:** "13 or more are done and recorded. Number 14 may not exist, or may exist half-built. Anything that depends on it wasn't started. Nothing was rolled back. A new plan tells me exactly what's left."
- **Detail:** "Or more" because Terraform works in parallel, so resources after number 14 that don't depend on it still run. ([apply tutorial][t-applytut], [Terraform source: graph walk][t-src-walk])

**Q2. The plan for a tiny change says it will replace the production database. What do you do?** (More important)

- **Short:** "I stop. I look for the line that says it forces replacement, because that names the setting. Then I check whether I can avoid it, and if I can't, it becomes a planned migration with a backup."
- **Detail:** A rename in the code looks different. The plan shows one database to destroy, "because it is not in configuration", and a new one to create. A `moved` block fixes that, and nothing is replaced. ([terraform plan][t-plan], [moved block][t-moved])

**Q3. Where should `terraform apply` run, and with whose permissions?** (More important)

- **Short:** "In the pipeline, from the main branch, after a review of the plan. It uses a role that gets short-lived access, and only one apply runs at a time. People can plan, but they can't apply."
- **Detail:** The plan step can be read-only in the cloud account. But it also takes the lock, so it must read the state, and write and delete the lock file. Keep the plan file private between the two steps. ([Terraform in automation][t-auto], [Terraform source: run start][t-src-be], [S3 backend][t-s3], [OIDC reference][g-oidc])

**Q4. You remove one server from the middle of a list, and the plan changes 6 others. Why?** (Less important)

- **Short:** "The servers are made with count, so they're numbered. Taking one out shifts all the later numbers. I'd switch to for_each with names, and use moved blocks so nothing gets rebuilt."
- **Sources:** [for_each][t-foreach], [moved block][t-moved]

#### Common wrong answers

- **"Terraform rolls back a failed apply."** It never does. ([apply tutorial][t-applytut])
- **"I'd destroy it all and start again."** The finished part is fine. Plan and carry on.
- **"I'd delete the half-made thing in the console."** The next plan would notice and create it again, but nobody reviewed your deletion. Let Terraform replace it. ([apply tutorial][t-applytut])

#### Worked scenario: 9 of 14, then access denied

*The apply for a new service stops with `AccessDenied` while creating a load balancer rule. The log shows 9 resources finished.*

1. Say what's true now: 9 resources exist and are recorded, the rule doesn't exist, and what depends on it wasn't started. ([apply tutorial][t-applytut])
2. The error names the missing permission. The pipeline's role was never allowed to create listener rules, because no service needed one before.
3. Don't click the rule together in the console. The next apply would then try to create a second one.
4. Add the permission to the role through its own reviewed change.
5. Plan again: 5 to add, 0 to change, 0 to destroy. If it shows more, find out why first.
6. Apply, plan once more, and expect no changes.
7. Prevent it: apply every change in a test account first, with the same role permissions as production.

---

### 17. Terraform compared with CloudFormation rollback

**Tag: Less important.** For support roles: Can skip. For AWS Support interviews in the Deployment area: More important.
**Evidence:** 10% of DevOps and platform postings name CloudFormation, 17% of those in Northern Virginia and DC, and 8 of 27 from large local employers. Only 1% of support postings do ([survey](#posting-survey)). None of the most repeated recorded questions is about it. ([MeetAssist (vendor)][e-meet]) **It isn't on your CV, so prepare an honest bridge.** For the AWS side in depth, use the Deployment guide on the practice site (research note 19).

**Key terms**

- **Template and stack:** the template describes the resources. The stack is the group that CloudFormation created from it. ([what CloudFormation is][a-what])
- **Change set:** a preview of an update. ([change sets][a-change])
- **Rollback:** going back to the last working state after a failure. ([stack failure options][a-fail])
- **`UPDATE_ROLLBACK_FAILED`:** the update failed, and the way back failed too. ([continue a rollback][a-cont])
- **DeletionPolicy:** what happens to a resource when it leaves the stack: delete it, keep it, or take a snapshot first. ([DeletionPolicy][a-del])

#### Level 1: the core idea

When a change fails, CloudFormation goes back by default. Terraform doesn't. It finishes what doesn't depend on the failed piece, and keeps all of it. ([stack failure options][a-fail], [Terraform source: graph walk][t-src-walk], [apply tutorial][t-applytut])

60-second answer:

> "I haven't run CloudFormation in production. I used Terraform for Azure at Volvo Cars, so I compare the two.
>
> The big difference is what happens when a change fails. CloudFormation goes back by default. A failed update returns to the last working state, and a failed first create is cleaned up. Terraform never goes back. It finishes whatever doesn't depend on the failed piece, keeps it, and leaves the next step to me.
>
> So they get stuck in different ways. In CloudFormation, the state to know is UPDATE_ROLLBACK_FAILED. The update failed, and then the rollback failed too. You can't update the stack until you've fixed the cause and continued the rollback. In Terraform, it's usually a lock that was never released, or something that exists but isn't in the state.
>
> And neither one undoes changes to the rows in a table."

Sources: [stack failure options][a-fail], [continue a rollback][a-cont], [apply tutorial][t-applytut], [state locking][t-lock], [UpdateReplacePolicy][a-updrep]

**If they ask about a replaced database:** CloudFormation creates the new one first, and deletes the old one only after the update has succeeded. So if the update fails, the old database is normally still there with its data. Terraform destroys the old one first, unless you set `create_before_destroy`. Once either change has succeeded, the old copy is gone, unless you kept it or took a snapshot. ([stack status codes][a-status2], [RDS database in CloudFormation][a-rdsdb], [UpdateReplacePolicy][a-updrep], [lifecycle][t-life])

#### Level 2: working depth

| Question | Terraform | CloudFormation |
|---|---|---|
| Who keeps the record? | You do, in a state file ([state][t-state]) | AWS does, for each stack ([what CloudFormation is][a-what]) |
| A change fails halfway | It finishes what doesn't depend on the failed piece, then ends with an error. You fix it and apply again ([apply tutorial][t-applytut], [Terraform source: graph walk][t-src-walk]) | It rolls back to the last working state ([stack failure options][a-fail]) |
| Can you keep the finished part? | That is the normal behavior | Yes, if you choose to preserve successful resources ([stack failure options][a-fail]) |
| Preview | `terraform plan` | A change set. It doesn't promise success ([change sets][a-change]) |
| Manual changes (drift) | Every plan compares what it manages ([terraform plan][t-plan]) | You start drift detection, and it only reports. To undo drift, run a drift-aware change set ([drift detection][a-drift], [drift-aware change sets][a-driftcs]) |
| Existing resources | `import` block or command ([import][t-import]) | Import into a stack. Each needs a DeletionPolicy ([import resources][a-importman]) |
| Protect a database | `prevent_destroy` and the cloud's own deletion protection ([lifecycle][t-life]) | `DeletionPolicy` and `UpdateReplacePolicy` ([DeletionPolicy][a-del], [UpdateReplacePolicy][a-updrep]) |

**Stack states worth knowing** ([stack status codes][a-status2], [continue a rollback][a-cont])

- `ROLLBACK_COMPLETE`: the first create failed and was cleaned up. You can only delete this stack and create it again.
- `UPDATE_ROLLBACK_COMPLETE`: the update failed, and the old version is back. You can try again.
- `UPDATE_ROLLBACK_FAILED`: stuck. Fix the cause, then continue the rollback.

Common follow-ups:

- **"Where do you find the reason for a rollback?"** In the stack events. Scroll back to the first `FAILED` line. It says why the update failed. If the rollback failed too, read that failure separately, because it can have its own cause. ([CloudFormation troubleshooting][a-trouble])
- **"What makes a rollback fail?"** Someone changed or deleted a resource outside CloudFormation, a permission was removed, a quota was hit, or a resource didn't become stable in time. ([continue a rollback][a-cont], [CloudFormation troubleshooting][a-trouble])

#### Level 3: deep dive

- **Getting out of `UPDATE_ROLLBACK_FAILED`.** Fix the cause and run `aws cloudformation continue-update-rollback --stack-name NAME`. If one resource can't be fixed, skip it with `--resources-to-skip`. Or use `--force-rollback` to skip everything that failed to roll back. You can't use both options together. CloudFormation marks a skipped resource `UPDATE_COMPLETE` without touching it, so you must make it match the template before the next update. Drift detection for the stack reports skipped resources as `NOT_CHECKED`. ([continue a rollback][a-cont])
- **Keeping the finished part.** With "preserve successfully provisioned resources" (`--disable-rollback`), the stack stops in a failed state, and you can retry, update or roll back. It isn't available for updates that replace a resource. ([stack failure options][a-fail])
- **Express mode,** a newer option for development, doesn't wait until resources are ready, and rollback is off by default. ([express mode][a-express], [stack failure options][a-fail])
- **Replacing a resource.** `UpdateReplacePolicy` can keep or snapshot the old copy. The stack still gets a new, empty one. ([UpdateReplacePolicy][a-updrep])
- **`DeletionPolicy: Snapshot`** takes a snapshot and then deletes the database. To keep the database itself, use `Retain`. ([DeletionPolicy][a-del])
- **A stack policy** guards against updates through the stack. It doesn't stop somebody in the console. ([stack policy][a-stackpolicy])
- A template can hold up to 500 resources. ([CloudFormation limits][a-quotas])

#### Practice questions

**Q1. A stack update fails. Minutes later the stack is back to normal. What happened, and where is the cause?** (Less important)

- **Short:** "CloudFormation rolled back on its own. The cause is in the stack events: I scroll back to the first line that says failed and read its reason. The later lines only show the rollback."
- **Sources:** [stack failure options][a-fail], [CloudFormation troubleshooting][a-trouble]

**Q2. The first create of a stack failed, and now every update is refused. Why?** (Less important)

- **Short:** "The stack is in ROLLBACK_COMPLETE. There's no working version to go back to, so the only thing left is to delete it and create it again."
- **Detail:** Read the events before you delete it. For the next try, preserve the successful resources, so you can fix and retry without starting over. ([stack status codes][a-status2], [stack failure options][a-fail])

**Q3. Which behavior would you rather have during an outage: Terraform's or CloudFormation's?** (Less important)

- **Short:** "It depends on the change. Going back by itself is good when the old state was fine and nobody is watching. Keeping what worked helps when 40 minutes of work succeeded and one small thing failed."
- **Detail:** Then name the weak spot of each: a rollback can fail too, and a half-finished apply needs a person who reads the plan. ([continue a rollback][a-cont], [apply tutorial][t-applytut])

#### Common wrong answers

- **"Terraform rolls back like CloudFormation."** It doesn't. ([apply tutorial][t-applytut])
- **"I'd delete the stuck stack."** In production that can delete the resources too. Continue the rollback. ([continue a rollback][a-cont])
- **"Rollback gets the data back."** It restores settings. Rows that a release changed, for example in a migration, stay changed.

#### Worked scenario: stuck in UPDATE_ROLLBACK_FAILED

*A release is waiting, and the stack `shop-prod` refuses every update. Its status is `UPDATE_ROLLBACK_FAILED`.*

1. No update can start from this state, so the release has to wait until the rollback finishes. ([continue a rollback][a-cont])
2. In the stack events, find the first `UPDATE_FAILED` (why the update failed) and then the failure during the rollback (why it's stuck).
3. The second one says that a security group doesn't exist. CloudTrail shows that somebody deleted it by hand last week.
4. AWS's general advice is to create the missing resource again with the same name. That doesn't help here, because a new security group in a VPC gets a new ID. It works for resources that you name yourself, such as an IAM role. ([CloudFormation troubleshooting][a-trouble], [security group in CloudFormation][a-sg])
5. So run `continue-update-rollback` with `--resources-to-skip` and the logical ID of the resource that shows `UPDATE_FAILED` in the rollback. That may be the service that used the group. ([continue a rollback][a-cont])
6. Before the next update, make the template and reality match again. A skipped resource looks fine in the list and isn't.
7. Run drift detection on the stack. Check the skipped resource by hand, because it only shows as `NOT_CHECKED`. Then release. ([drift detection][a-drift], [continue a rollback][a-cont])
8. Prevent it: people get read-only access in the console, and changes go through the template.

---

### 18. Drift and import

**Tag: Less important.** For support roles: Can skip.
**Evidence:** 6% of DevOps and platform postings mention drift, and under 1% mention importing resources ([survey](#posting-survey)). The recorded-interview page suggests preparing for drift but doesn't list it as a repeated question. ([MeetAssist (vendor)][e-meet]) The Terraform Associate exam covers both. ([Terraform exam list][t-exam])

**Key terms**

- **Drift:** the real object no longer matches the code. ([drift tutorial][t-drift])
- **Refresh:** Terraform reads the real settings before it compares. ([terraform plan][t-plan])
- **Refresh-only:** a mode that updates the state to match reality and changes nothing in the cloud. ([terraform refresh][t-refresh])
- **Import:** adding an existing object to the state. ([import][t-import])
- **`moved` and `removed` blocks:** tell Terraform that something has a new address, or should no longer be managed. ([moved block][t-moved], [removed block][t-removed])

#### Level 1: the core idea

Drift is a manual change that the code doesn't know about. Import is the way to bring something that already exists under the code's control. ([drift tutorial][t-drift], [import][t-import])

60-second answer:

> "Drift means the real thing no longer matches the code, usually because someone changed it by hand. Terraform checks for that on every plan. It reads the real settings and shows the difference.
>
> Then there's a decision to make. If the manual change was a mistake, I apply, and Terraform puts the old setting back. If it was right, say a fix made during an incident, I put it into the code first, so the next apply doesn't undo it.
>
> Import is for things that exist but that Terraform doesn't know. I write the resource and an import block, then plan, and fix the code until the plan says it will import one thing and change nothing. Then I apply. The order matters, because the apply that imports also makes every other change in the plan.
>
> To catch drift early, I'd run a plan every night and send an alert when it isn't empty."

Sources: [drift tutorial][t-drift], [terraform plan][t-plan], [import][t-import]

#### Level 2: working depth

```hcl
import {
  to = aws_s3_bucket.reports
  id = "acme-reports-prod"
}

resource "aws_s3_bucket" "reports" {
  bucket = "acme-reports-prod"
}
```

Run `terraform plan`. The goal is "1 to import, 0 to add, 0 to change, 0 to destroy". Any change it lists is a difference between your code and the real bucket. ([import][t-import])

| You want to | Use |
|---|---|
| Undo a manual change | A normal `apply` ([drift tutorial][t-drift]) |
| Keep a manual change | Put it in the code. The next plan should be empty ([drift tutorial][t-drift]) |
| Accept reality into the state and nothing else | `terraform apply -refresh-only` ([terraform refresh][t-refresh]) |
| Let another tool own one setting | `ignore_changes` in the `lifecycle` block ([lifecycle][t-life]) |
| Rename a resource in the code | A `moved` block ([moved block][t-moved]) |
| Stop managing something and keep it | A `removed` block with `destroy = false` ([removed block][t-removed]) |

Common follow-ups:

- **"Is import safe on production?"** Only if the plan shows 1 to import and 0 to add, change or destroy. With an import block, the apply that imports also makes every other change in the plan, so it can change or even destroy the object. The older `terraform import` command writes only to the state. There, the danger is the next apply. ([import tutorial][t-stimport], [import command][t-importcmd])
- **"What drift doesn't Terraform see?"** Things it doesn't manage. If someone adds a second server by hand, no plan will show it. ([purpose of state][t-purpose])

#### Level 3: deep dive

- **Security group rules** are a trap. With rules written inside the group's own block, Terraform sees an extra rule and removes it. With one resource per rule, which the AWS provider recommends, an extra rule isn't managed by anyone, so the plan stays empty. ([AWS provider: security group][tf-sg])
- **A `removed` block destroys by default.** Without `lifecycle { destroy = false }`, Terraform deletes the real object. ([removed block][t-removed])
- **One object, one address.** Importing the same object into two states means two owners who undo each other's changes. ([purpose of state][t-purpose], [import command][t-importcmd])
- **`terraform refresh`** is deprecated. With broken credentials it can decide that everything is gone and drop it from the state. `-refresh-only` shows you first. ([terraform refresh][t-refresh])
- **Import blocks** need Terraform 1.5 or later. `-generate-config-out=FILE` writes a first draft of the code, and HashiCorp still calls it experimental. ([import tutorial][t-stimport], [generating configuration][t-gencfg])
- **CloudFormation's drift detection** marks resource types it can't check as `NOT_CHECKED`, and nested stacks need their own check. Drift-aware change sets compare the template, the last deployment and reality, and can bring drifted resources back in line with the template. ([drift detection][a-drift], [drift-aware change sets][a-driftcs])

#### Practice questions

**Q1. During an incident, someone opened a port by hand. The next release closed it, and the service broke again. What went wrong in the process?** (Less important)

- **Short:** "The fix never made it into the code, so Terraform did its job and put the old setting back. An incident isn't over until the manual change is in the code or undone on purpose."
- **Detail:** This happens when the rules are written inside the security group's own block. With one resource per rule, Terraform wouldn't have noticed the port, and it would still be open. Either way, add a step to the incident checklist: list all the manual changes, open a pull request for each, and check that the plan is empty. ([AWS provider: security group][tf-sg], [drift tutorial][t-drift])

**Q2. Bring a hand-made storage bucket under Terraform with no risk to its data. How?** (Less important)

- **Short:** "I write the block, add an import block, and plan. I keep adjusting the code until the plan says it only imports. I also set prevent_destroy before the first apply."
- **Detail:** If any line says "forces replacement", stop. Settings such as encryption and versioning are separate resources in the AWS provider, so import those too. ([import][t-import], [lifecycle][t-life])

**Q3. How would you find drift before it hurts?** (Less important)

- **Short:** "A nightly plan with the detailed exit code. 2 means there are changes, so the job opens a ticket. It doesn't apply anything by itself."
- **Sources:** [terraform plan][t-plan]

#### Common wrong answers

- **"Import writes the code for me."** It fills the state. You write the code, or check the generated draft. ([import][t-import])
- **"Drift is always bad, so apply right away."** You might undo last night's fix.

#### Worked scenario: the change that comes back every night

*The nightly drift job reports the same thing every day: the number of servers in an Auto Scaling group is 7, and the code says 4.*

1. A difference that comes back daily means that something keeps changing it. Here it's the autoscaler, doing its job.
2. If somebody applied this plan at peak time, Terraform would cut the group from 7 servers to 4.
3. Decide who owns the number. It should be the autoscaler. The code should own the minimum and the maximum.
4. Add `lifecycle { ignore_changes = [desired_capacity] }` to the group. ([lifecycle][t-life])
5. Plan again: no changes. Now an alert from this job means something.
6. Keep the list of ignored settings short. Each entry is something Terraform will no longer warn you about.

## Part 6: 22 troubleshooting scenarios

All of these are original, and the companies in them are invented. Cover everything below the symptom, talk for two minutes, then compare.

**The method behind every answer.** This is my advice, not a quote from a guide.

1. Ask who is affected, since when, and what changed just before.
2. Say which layer you suspect, and why.
3. Run one check that rules out half of the possibilities.
4. Stop the harm first, then fix the cause.
5. Prove that it works again, and say how you'd stop it from coming back.

The tag says how likely that kind of problem is in an interview. It rests on the topic's evidence above. The choice for each single scenario is my judgment.

| Area | Scenarios |
|---|---|
| Kubernetes and containers | 1 to 10 |
| Docker | 11 and 12 |
| CI/CD | 13 to 16 |
| Terraform, CloudFormation and rollbacks | 17 to 20 |
| Support, with a written reply | 21 and 22 |

### Scenario 1: image pulls stop after half a day

**Tag: More important** (ImagePullBackOff)

*A cluster outside AWS pulls its images from Amazon ECR. It worked all Monday. On Tuesday every new Pod shows `ImagePullBackOff`, while Monday's Pods still run.*

**Say first:** "Something expired overnight. The old Pods only run because their image is already on the node. An ECR login lasts 12 hours, and I think somebody put one into a Secret by hand. I'd confirm that in the events, refresh the Secret to get pulls working, and then replace it with something that renews itself."

**Check:**

1. `kubectl describe pod POD`: the last event says access was denied or the login expired.
2. `kubectl get secret -n shop`: the pull secret is one day old.

**Fix:** create the Secret again with a fresh login, then delete the stuck Pods if you don't want to wait for the next try. For good, use a kubelet credential provider, which asks for new credentials when it needs them. On EKS, the node's role does this for you.

**Prevent:** keep a list of every credential with an end date, and send an alert on failed pulls.

Sources: [ECR login][a-ecr], [images][k-images], [credential provider][k-credprov], [ECR with EKS][a-ecrpull]

### Scenario 2: the model server that never finishes starting

**Tag: More important** (CrashLoopBackOff)

*A text model runs fine in the test cluster. In production it goes to `CrashLoopBackOff` and never answers a request.*

**Say first:** "I'd compare how long it needs to start with how long it's allowed. With the default settings, a liveness probe gives up after about 30 seconds. In production the model file comes over the network, so loading takes longer. Kubernetes stops it, it starts over, and it never gets there. I'd add a startup probe that allows 5 minutes."

**Check:**

1. `kubectl logs POD --previous` ends at "loading weights", with no error.
2. `kubectl describe pod POD` shows `Liveness probe failed` in the events and exit code 137 or 143.
3. Time the start. In test it takes 20 seconds, because the file is already on the node. In production it takes 100.

**Fix:** a startup probe with 30 tries, 10 seconds apart. Leave the liveness probe as it is.

**Prevent:** keep the model file in the image or on a volume, and log the load time. Faster starts also help when you scale up.

Sources: [probes][k-probes], [Pod lifecycle][k-life]

### Scenario 3: fine in tests, OOMKilled under load

**Tag: More important** (OOMKilled)

*An API serves a small model with a memory limit of 8 GiB. All tests pass. With 50 users, the containers die with `OOMKilled`.*

**Say first:** "I'd add up the memory. The server runs 4 worker processes, and each one loads its own copy of the model. That's 6 gigabytes before the first request. A large request needs about 0.7 more, so four at once bring it to 8.8. The limit is 8. In tests there was only one request at a time. I'd run fewer workers per Pod, and more Pods."

**Check:**

1. `kubectl describe pod POD`: reason `OOMKilled`, exit code 137.
2. `kubectl top pod --containers` with no traffic: already 6 GiB.
3. The start command has `--workers 4`. Each worker is its own process. ([Uvicorn deployment][uvicorn])

**Fix:** if each worker handles one large request at a time, 2 workers per Pod need 2 x 1.5 + 2 x 0.7 = 4.4 GiB at the peak. Double the number of Pods. Cap the size of a request, and also how many a worker handles at once, because Uvicorn sets no limit by default.

**Prevent:** test with as many users as production has, and send an alert at 80% of the limit.

Sources: [memory limits][k-mem], [kubectl top][k-top], [Uvicorn deployment][uvicorn], [Uvicorn server behavior][uvi-beh]

### Scenario 4: ten seconds of errors in every deploy

**Tag: More important** (rolling updates)

*Every release of `checkout` gives users about ten seconds of 502 errors. All Pods look healthy before and after.*

**Say first:** "I'd look at the old Pods on their way out. When a Pod is deleted, two things start at the same time: the app is told to stop, and the Service is told to stop sending traffic. If the app stops first, the last requests find nobody there. I'd let the app keep serving for a few seconds, and then finish the requests it already has."

**Check:**

1. Compare the error times with the rollout. They match the moments when old Pods stop.
2. Read the old Pod's log. The app exits right after `SIGTERM`. If it never logs `SIGTERM`, look for a shell-form `ENTRYPOINT`.
3. Make sure that the new Pods have a readiness probe. Without one, they get traffic too early, and that looks the same to users.

**Fix:**

```yaml
spec:
  terminationGracePeriodSeconds: 45     # the wait below, plus time to finish requests
  containers:
    - name: checkout
      lifecycle:
        preStop:
          sleep: { seconds: 10 }        # keep serving while the Service catches up
```

**Prevent:** send steady traffic during a staging deploy, and fail the pipeline if any request fails.

Sources: [Pod termination][k-term], [lifecycle hooks][k-hooks], [probes][k-probes], [Dockerfile reference][d-ref]

### Scenario 5: port-forward works, the Service doesn't

**Tag: More important** (a Service that doesn't answer)

*A new API answers through `kubectl port-forward`. Every call through its Service gets "connection refused". The endpoints are there, and the port numbers match.*

**Say first:** "That combination is a strong hint. Port-forward connects to localhost inside the Pod. The Service connects to the Pod's IP address. An app that listens only on 127.0.0.1 passes the first test and fails the second. I'd check the listen address and change it to 0.0.0.0."

**Check:**

1. `kubectl logs POD` shows "running on http://127.0.0.1:8000".
2. From another Pod, `curl POD_IP:8000` is refused too. So the Service isn't the problem.

**Fix:** start the app with `--host 0.0.0.0`.

**Prevent:** add a readiness probe. It calls the Pod's IP address, so this Pod would never have become ready, and the rollout would have stopped.

Sources: ([containerd source][ctrd-pf], [debug Services][k-dbgsvc], [probes][k-probes]). That port-forward uses localhost comes from the source code of containerd, a common container runtime.

### Scenario 6: empty nodes, and the database Pod stays Pending

**Tag: Less important** (Pending, but storage is rarely asked)

*A node fails and is removed from the cluster. After that, `postgres-0` stays `Pending`, although three of the six remaining nodes are almost empty.*

**Say first:** "I read the whole scheduling message, because each part of it describes different nodes. Here, three nodes don't have enough memory, and the other three can't attach the disk. The disk belongs to one zone, and it can't follow the Pod to another. So the empty nodes don't help. I need room in the right zone."

**Check:**

1. The event says `0/6 nodes are available: 3 Insufficient memory, 3 node(s) didn't match PersistentVolume's node affinity.` Older versions word the second part differently.
2. `kubectl describe pv NAME` shows the zone the disk belongs to.
3. `kubectl get nodes -L topology.kubernetes.io/zone` shows which nodes are there. While the dead node was still listed, `postgres-0` would have stayed `Terminating`, because a StatefulSet can't start a second Pod with the same name.

**Fix:** add a node in that zone, or move something less important out of it.

**Prevent:** use one node group per zone, so new nodes appear where they're needed. Keep a copy of the database in a second zone.

Sources: [Kubernetes source: volumes][k-src-vol], [persistent volumes][k-pv], [storage classes][k-sc], [node shutdown][k-nodeshut]

### Scenario 7: the GPU job that nobody picks up

**Tag: Less important** (Pending; more likely for ML platform roles)

*A training job has been `Pending` for an hour. The cluster has two GPU nodes, and both are idle.*

**Say first:** "GPU nodes usually carry a taint, so that ordinary Pods stay off them. The scheduling message tells me whether that's it. The job then needs two things: a toleration, which allows it onto those nodes, and a GPU under limits, which makes it need one."

**Check:**

1. The event says `0/8 nodes are available: 2 node(s) had untolerated taint(s), 6 Insufficient nvidia.com/gpu.` Versions before 1.35 also name the taint.
2. `kubectl describe node GPU_NODE` shows the taint, and whether the GPUs are already reserved.

**Fix:**

```yaml
spec:
  tolerations:
    - key: nvidia.com/gpu
      operator: Exists
      effect: NoSchedule
  containers:
    - name: train
      image: REGISTRY/train:TAG
      resources:
        limits: { nvidia.com/gpu: 1 }
```

**Prevent:** give the team a job template that has both parts. A toleration only allows the Pod onto the node. It doesn't send it there.

Sources: [taints][k-taint], [GPUs][k-gpu], [Kubernetes source: taints][k-src-taint]

### Scenario 8: one policy, and nothing works

**Tag: Less important** (4% of DevOps and platform postings name network policies or the network plugin)

*The security team adds a "deny all" network policy to the `shop` namespace. A minute later, every app in it logs "could not resolve host".*

**Say first:** "The policy blocks outgoing traffic, and a DNS lookup is outgoing traffic. So the apps can't find anything by name. I'd allow DNS first, and then the few connections that each app needs. I'd work that out with the security team and not just delete their policy."

**Check:**

1. `kubectl get networkpolicy -n shop`: created one minute before the first error.
2. `nslookup orders.shop.svc.cluster.local` fails from a Pod in `shop` and works from a Pod in another namespace.

**Fix:**

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: allow-dns, namespace: shop }
spec:
  podSelector: {}
  policyTypes: [Egress]
  egress:
    - to:
        - namespaceSelector:
            matchLabels: { kubernetes.io/metadata.name: kube-system }
      ports:
        - { protocol: UDP, port: 53 }
        - { protocol: TCP, port: 53 }
```

**Prevent:** put the "allow" rules in before the "deny" rule, and try both in staging.

Sources: [network policies][k-netpol]

### Scenario 9: more Pods, more errors

**Tag: Less important** (autoscaling)

*At peak time the autoscaler goes from 4 to 12 Pods, and the error rate jumps. The errors say that the database refuses new connections.*

**Say first:** "Scaling the app moved the limit to the database. Each Pod opens up to 10 connections, so 12 Pods want 120. Postgres usually allows 100, and it keeps 3 of those for administrators. I'd lower the autoscaler's maximum right away. Then I'd make each Pod's pool smaller, or put a connection pooler in front of the database."

**Check:**

1. The errors start when the tenth Pod arrives.
2. `SHOW max_connections;` says 100. `SELECT count(*) FROM pg_stat_activity WHERE backend_type = 'client backend';` says 97, and the last 3 are reserved.

**Fix:** set `maxReplicas` to 7 for now, then change the pool. During a rollout, 7 replicas can mean 9 Pods, which is 90 connections.

**Prevent:** write the rule down: the largest number of Pods, including the extra ones in a rollout, times the pool size has to stay under the database's limit. Then test at the maximum number of Pods.

Sources: [PostgreSQL connections][pg-conn], [PostgreSQL activity view][pg-stat], [autoscaling][k-hpa], [Deployments][k-deploy]

### Scenario 10: evicted in the middle of the night

**Tag: Less important** (often confused with OOMKilled)

*Three nights a week an export job dies. Its Pod shows `Evicted`, and the memory graph looks normal.*

**Say first:** "Evicted usually means that the node ran low on something, so I read the message on the Pod. It says the node was low on disk, and that this container used 38 gigabytes it never asked for. The export writes its files to its own folder first. I'd give it a volume, or let it write straight to object storage."

**Check:**

1. `kubectl get pod POD -o jsonpath='{.status.message}'` says `The node was low on resource: ephemeral-storage`, and names the container.
2. The node's disk graph fills up while the export runs.

**Fix:** move the files to a persistent volume or to object storage, and set a request and a limit for `ephemeral-storage`. An `emptyDir` volume doesn't help, because it still uses the node's disk. And once there's a limit, a Pod that goes over it is evicted too, even on a healthy node.

**Prevent:** send an alert at 80% disk use. By default, eviction starts when less than 10% of the node's disk or less than 15% of the image disk is free. If both are the same disk, the 15% comes first.

Sources: [node-pressure eviction][k-evict], [Kubernetes source: eviction][k-src-evict], [local ephemeral storage][k-eph]

### Scenario 11: the server that fills up every ten days

**Tag: Less important** (Docker, with a lot of Linux)

*A server with 5 containers stops every ten days with `no space left on device`. Deleting old images buys one more day.*

**Say first:** "A steady fill points to something that only grows, like logs. Docker's default log driver keeps everything, with no limit. So I'd look at the log files before I delete anything. Then I'd recreate the noisy container with a size limit."

**Check:**

1. `df -h` shows which disk is full.
2. `docker system df` shows that images and build cache are small.
3. `sudo sh -c 'ls -lhS /var/lib/docker/containers/*/*-json.log' | head -3` shows one file with 61 GB.

**Fix:** recreate that container with `--log-opt max-size=10m --log-opt max-file=3`. Docker advises against touching the log files by hand. Deleting one while the container runs doesn't free the space either, because Docker still has the file open.

**Prevent:** set both limits in `/etc/docker/daemon.json`, with the values in quotes, and restart Docker. Only containers created after the restart use them.

Sources: [json-file logs][d-json], [logging][d-log], [Linux manual: unlink][man-unlink], [pruning][d-prune]

### Scenario 12: no space left, but only in CI

**Tag: Less important** (failed builds; more likely for ML roles)

*The image for a model service builds on a laptop. On GitHub's machine the build ends with `no space left on device`.*

**Say first:** "GitHub's standard machine has 14 gigabytes of disk, so I'd look at what the image pulls in. For a model service, it's often the GPU build of the framework. If the service runs on CPU, the CPU-only build is much smaller. Then I'd use a multi-stage build, and keep the model file out of the image."

**Check:**

1. Run `df -h` before the build step, and again after it in a step with `if: always()`. GitHub skips later steps once one fails.
2. Run `docker history IMAGE` on the laptop. One step of several gigabytes installs the framework.

**Fix:** install the CPU-only build. PyTorch has a separate package index for it. If the service does need a GPU, use a larger machine for the build.

**Prevent:** let the build fail when the image grows past a size you agreed on.

Sources: [hosted runners][g-runref], [GitHub expressions][g-expr], [image history][d-history], [PyTorch versions][torch-prev], [multi-stage builds][d-multi]

### Scenario 13: the test that only fails at night

**Tag: Less important** (failed builds, flaky tests)

*A test passes all day. In the nightly run at 01:00 UTC it fails: "expected 1 order for today, found 0".*

**Say first:** "It always fails at the same hour, so I don't think it's random. At 1 a.m. UTC it's still 8 p.m. the day before in Virginia. One part of the code uses the UTC date, and another part uses the local date. So I'd expect a real bug: in winter, users would see the wrong day every evening from 7 to midnight."

**Check:**

1. List the failures by hour. They're all between 00:00 and 05:00 UTC.
2. Freeze the clock at 01:00 UTC and set the time zone to `America/New_York`. Now it fails every time.
3. Look for a date made in Eastern time, such as `datetime.now(ZoneInfo("America/New_York")).date()`, next to a UTC date from the database. `date.today()` does the same only if the machine itself runs on Eastern time.

**Fix:** store times in UTC, convert to the user's time zone in one place, and give the test a fixed time.

**Prevent:** add a test on each side of midnight. Marking this one as flaky would have hidden the bug.

Sources: scheduled workflows run in UTC by default ([workflow events][g-events]), and `date.today()` returns the machine's local date ([Python datetime][py-dt]). The rest is my reasoning.

### Scenario 14: the old version comes back

**Tag: Less important** (pipelines)

*Two pull requests are merged two minutes apart. Both deploys are green. An hour later, users see the version from the first one.*

**Say first:** "The older run probably finished last and put the old version back. I'd compare the deploy times. To fix it now, I re-run the newer deploy. Then I'd make each deploy check that it still has the newest commit. A lock on the deploy job stops two deploys from overlapping, but it doesn't put them in order."

**Check:**

1. Run A was merged at 14:02 and deployed at 14:13, because its cache missed. Run B was merged at 14:04 and deployed at 14:09.
2. The image that's running has the tag of commit A.

**Fix:** re-run run B. A re-run uses the same commit as the first time.

**Prevent:** let the deploy step check that its commit is still the newest on main, and stop if it isn't. Also put the `concurrency` group on the whole workflow for pushes to main, and don't turn on `cancel-in-progress`, so no deploy is stopped halfway. The group usually keeps the order, but GitHub doesn't guarantee it.

Sources: [concurrency][g-conc], [workflow syntax][g-syntax], [re-running jobs][g-rerun]

### Scenario 15: access denied after a rename

**Tag: Less important** (7% of DevOps and platform postings name OIDC or workload identity)

*A repository was renamed last week. Since then, its deploys to AWS fail with `Not authorized to perform sts:AssumeRoleWithWebIdentity`.*

**Say first:** "AWS got the token and refused it. So I compare what the token says with what the role trusts. The subject contains the repository's name, and the name changed. GitHub also puts ID numbers into the subject of renamed repositories now. I'd update the role's trust policy to the exact new value."

**Check:**

1. The trust policy still says `repo:acme/shop:ref:refs/heads/main`.
2. The new subject is `repo:acme@123456/shop-api@456789:ref:refs/heads/main`. The first part of it is shown in the repository's settings. (Added 2026-12-23: GitHub uses this form for repositories created, renamed or transferred after July 15, 2026 ([OIDC reference][g-oidc]).)

**Fix:** change the `sub` condition to the new value. Don't use a wildcard just because it's quicker.

**Prevent:** keep the trust policy in Terraform, and add "update the cloud roles" to the steps for renaming a repository.

Sources: [AWS login action][awscreds], [OIDC reference][g-oidc], [OIDC with AWS][g-oidcaws]

### Scenario 16: the Jenkins build that fails now and then

**Tag: Less important** (Jenkins)

*The same commit usually passes. Now and then it fails with `python3.13: command not found`.*

**Say first:** "Same code, different result, so I look at where it ran. By default, Jenkins prefers the same agent for the same job. When that one is busy, it picks another agent with the right label. If one of those is set up differently, the build fails only when it lands there. I'd take that agent out for now. Then I'd run the build in a container, so the tools come with the pipeline."

**Check:**

1. The top of each console log names the agent. All the failed builds ran on `linux-3`.
2. On that agent, `which python3.13` finds nothing.

**Fix:**

```groovy
agent {
  docker {
    image 'python:3.13-slim'
    label 'linux'
  }
}
```

**Prevent:** build all the agents from the same image, or keep only Docker on them. The `docker` agent needs the Docker Pipeline plugin.

Sources: [Jenkins agent choice][j-lb], [Docker with Pipeline][j-docker], [pipeline syntax][j-syntax], [managing nodes][j-nodes]

### Scenario 17: the plan wants to create everything again

**Tag: More important** (Terraform state)

*A pull request that should change one tag shows `Plan: 43 to add, 0 to change, 0 to destroy`. The environment has been running for a year.*

**Say first:** "Nobody applies this. Terraform is looking at an empty state, so it thinks that nothing exists. The real resources are fine. I'd find out which state it opened: the backend key, the workspace and the folder."

**Check:**

1. `terraform state list` says `No state file was found!`
2. The pull request also "tidied up" the backend key, from `orders/prod.tfstate` to `orders-prod.tfstate`.
3. CI gave no warning, because every job starts with a fresh folder. It has no memory of the old key. On a laptop, `terraform init` would have noticed the change.

**Fix:** put the key back and plan again: 0 to add, 1 to change. If you do want the new name, do it from one folder, in a change of its own: run `terraform init` with the old key, change the key, run `terraform init -migrate-state`, and check that the plan still shows 0 to add. The old file stays at the old key until you delete it.

**Prevent:** let CI stop any plan that creates or destroys more than a few resources, until a person confirms it.

Sources: [terraform init][t-init], [state][t-state], [terraform plan][t-plan], [Terraform source: state list][t-src-list]

### Scenario 18: it exists, but Terraform doesn't know it

**Tag: More important** (partial failure)

*A CI job hit its time limit in the middle of `terraform apply`. The next run fails with `EntityAlreadyExists: Role with name orders-task already exists`.*

**Say first:** "The first run created the role, but it was killed before it could record that. So the role is real, and the state doesn't know it. I'd make sure that nobody else manages the role, import it, and plan again. Then the apply can finish."

**Check:**

1. The first job's log shows `aws_iam_role.task: Creating...`, and then nothing.
2. Ask how the second run got past the lock. A killed run normally leaves its lock behind. So either someone has already removed it, or locking isn't turned on.
3. Search your other Terraform code for that role name, so it doesn't end up with two owners.

**Fix:**

```hcl
import {
  to = aws_iam_role.task
  id = "orders-task"
}
```

Plan again. It should import the role without changing it, and create only what's missing.

**Prevent:** give the apply step more time than its slowest run needs, and allow one apply at a time.

Sources: [IAM CreateRole][iam-role], [import][t-import], [recover state][t-recover], [Terraform source: S3 backend][t-src-s3], [apply tutorial][t-applytut]

### Scenario 19: the rollback worked, and the app is still broken

**Tag: More important** (rollbacks)

*Release 2.8 causes errors. `helm rollback` brings back 2.7, all Pods are healthy, and now there are more errors: `column "fullname" does not exist`.*

**Say first:** "The rollback brought back the old code, but the database stayed new. The release had renamed a column, and 2.7 asks for the old name. I'd pick the quickest safe way out. Usually that means putting the old column back, or going forward with a small fix. And I'd stop other releases while we do it."

**Check:**

1. The migration log shows that the rename ran before the upgrade.
2. Find out what was written since then, so you don't lose it.

**Fix:** rename the column back, check that 2.7 works, and tell the team that 2.8 is on hold.

**Prevent:** spread such a change over several releases. Add the new column, write to both, copy the old rows over, move the readers, and drop the old one at the end.

**From your work:** at Proptimal, a user's app crashed on a data type error. You rolled back, and you also had to restore data and run a migration. That's the same lesson: code goes back in a minute, and data needs its own plan.

Sources: [Deployments][k-deploy], [helm rollback][h-rb]), and Martin Fowler's site, a blog, for the last step ([Martin Fowler (blog)][fowler-pc]

### Scenario 20: same mistake, two tools

**Tag: Less important** (for AWS Support interviews in the Deployment area: More important)

*Two teams deploy the same new service: a network, a database and a load balancer. Both lack one permission, so the last load balancer rule fails. One team uses Terraform, the other uses CloudFormation. It's the first deploy for both. What does each team find an hour later?*

**Say first:** "The Terraform team still has the network, the database and the load balancer, and the state knows them. They add the permission, plan, and create the one missing rule. The CloudFormation team has a stack in ROLLBACK_COMPLETE, and what it built has been removed. They read the events, fix the permission, delete the stack and create it again. Next time they could choose to keep the resources that worked."

**What to add if they ask for more:**

- Terraform leaves a half-built environment that costs money until someone finishes it or removes it.
- CloudFormation cleans up by itself, and it costs the time to build the database twice. Check for a leftover snapshot too, because `Snapshot` is the default deletion policy for RDS databases.
- For an update of a stack that already works, the rollback is the better default. Users get the last working version back without anybody typing a command.

Sources: [apply tutorial][t-applytut], [stack failure options][a-fail], [stack status codes][a-status2], [DeletionPolicy][a-del]

### Scenario 21: "Your platform keeps killing our Pods"

**Tag: More important for support roles** (GitLab's support interview includes customer scenarios ([GitLab job description][e-gl-supjd]))

*A customer writes: "Since yesterday our Pods restart every few minutes. Your platform is broken. We need this fixed today." They attach this:*

```text
Last State:     Terminated
  Reason:       OOMKilled
  Exit Code:    137
Restart Count:  41
Limits:
  memory:  512Mi
```

**Say first:** "The output answers most of it. The containers use more than the 512 mebibytes they're allowed, so they get stopped and started again. I'd tell the customer that in one sentence, give them a way to keep running today, and ask what changed yesterday. I wouldn't argue about whose fault it is."

**The reply:**

> Hello Dana,
>
> Thank you for the output, it shows what is happening. Your containers use more memory than the 512 MiB limit set for them. When that happens they are stopped and started again, which is the restart you see every few minutes.
>
> To keep the service running today, you can raise the memory limit to 1 GiB. Please treat that as a stopgap. If memory keeps climbing, the restarts will come back later.
>
> To find the cause, two questions:
>
> 1. What changed yesterday? A new version, more traffic, larger files?
> 2. Does memory climb slowly or jump? `kubectl top pod --containers`, run every few minutes, will show it.
>
> I'm checking the platform side in the meantime, and I'll write again by 3 p.m. today.

**Why it works:** it says what happened in plain words, gives a safe next step, asks two questions, and promises a time.

Sources: ([memory limits][k-mem], [kubectl top][k-top]). The reply is my own.

### Scenario 22: "Our new domain shows 404"

**Tag: Less important** (support, and platform roles that own the Ingress)

*A customer moved an app to `shop.example.com`. DNS works, and HTTPS ends at a load balancer in front of the cluster, with a valid certificate. But every page is a 404. The old address still works.*

**Say first:** "A 404 means that something answered, so the network path is fine. The question is who sent it: the app, or the layer in front of it. If the app's log has no request for the new domain, the answer came from the Ingress, because no rule matches that host name."

**Check:**

1. The app's log has no requests for the new domain.
2. `kubectl get ingress -A` lists only the old host name.

**Fix:** add a rule for the new host. If the Ingress handled HTTPS itself, the new host would also have to go into its `tls` section.

**The reply:**

> Hello Sam,
>
> We found it. Your new domain reaches the cluster, but the routing rules only know the old address. So the request gets a 404 before it reaches your app. We added a rule for shop.example.com at 14:20. Could you reload the page and tell us what you see? The old address keeps working.

**Prevent:** use one checklist for a new domain: DNS, certificate, routing rule.

Sources: ([Ingress][k-ing]). The reply is my own.

## What you can skip

The counts are from the 721 DevOps and platform postings in the [survey](#posting-survey).

| Skip this | Named in | Unless |
|---|---|---|
| Docker Swarm | 1 posting | Never needed here |
| Nomad, Spinnaker, Buildkite, CircleCI | Under 2% each | The posting names it |
| Gateway API and `etcd` internals | About 1% or less each | You interview for a team that runs its own clusters |
| Kustomize | 2% | Know in one sentence that it patches plain manifests and has no templates |
| Writing Kubernetes operators | 4% | Platform teams. Your Crossplane work is a good answer there |
| AWS CDK and Pulumi | 4% and 6% | The posting names it |
| Service mesh | 7% | Remote roles, where it is 11% |
| Jenkins shared libraries, Helm hook order, Terraform workspaces in depth | Not counted | You'll own that tool |
| Long lists of default values | Not counted | Keep the few in the "60-second" answers |

## Your experience, matched to the topics

Use these in place of made-up examples. They come from your CV and from the notes that are already public in this repository.

| Your work | Use it for |
|---|---|
| **Proptimal releases:** checks on every pull request, main to staging, a GitHub release to production | Topic 12: pipeline design, delivery or deployment, who approves |
| **Proptimal incident:** a type error crashed a user's app. You rolled back, restored data, ran a migration, and the team added strict type checks | Topic 12, scenario 19: roll back or fix forward, and why data needs its own plan |
| **Volvo Cars, Kubernetes:** clusters with services deployed through Helm, autoscaling, logs and metrics | Topics 5, 9 and 11 |
| **Volvo Cars, Terraform:** the Azure design for a Spark platform | Topics 15 and 16 |
| **Volvo Cars, container registry:** your best story for image pulls | Topic 10. The details are in `private/deployment-guide/README.md` on your computer, because you haven't cleared them for this public repository |
| **Volvo Cars, Crossplane:** self-service APIs for developer teams | Platform roles. Only 2% of the postings name it (7% in Northern Virginia), but the platform engineer exam lists it ([platform engineer exam outline][e-cnpe]) |
| **Aden:** reviewed community pull requests and set CI/CD practices | Topics 12 and 13 |
| **Models and Spark:** serving, large images, memory | Scenarios 2, 3, 7 and 12, and the Spark case in topic 10 |

**Gaps, and what to say.**

- **Jenkins:** "I haven't run Jenkins at work. I've used GitHub Actions, and here's how the ideas map." Then use the table in [topic 14](#14-jenkins).
- **CloudFormation:** "I haven't run it in production. I used Terraform for Azure, and the main difference is what happens when a change fails." Then use [topic 17](#17-terraform-compared-with-cloudformation-rollback).
- **Ansible:** it isn't on your CV, and 23% of the postings name it (34% locally). Know that it configures existing machines over SSH, with no agent to install. ([Ansible introduction][ansible]) This guide doesn't cover it.
- **Monitoring:** it was outside this brief, but 76% of the postings and 36% of the recorded interviews cover it. It deserves its own guide.
- **Linux and networking:** use the Linux guide on the practice site (`site/interview.html?guide=linux`).

## What I could not confirm

- **How often one question is asked.** No employer publishes that. The only counts come from the one vendor described above.
- **Pages I couldn't open.** Glassdoor, Reddit and Medium block automated readers, so candidate reports are few. I read no Glassdoor report directly.
- **Behavior I read only in source code,** and didn't see on a running system:
  - how `kubectl` lists Pods that aren't ready behind a Service
  - which log you get from a container that waits to restart
  - that port-forward connects to localhost in the Pod
  - what Docker's port proxy answers for an app that listens only on 127.0.0.1
  - that the image-disk limit comes first when a node has one disk
  - the exact wording of Terraform's "stale plan", lock and `state list` errors
- **The rollback fix for a stuck Helm release** is common practice. Helm's documentation doesn't describe it.
- **How the facts were checked.** Three rounds. First, an automated research run tested 25 claims about Docker, the four Pod states and GitLab's interview, with three votes each. 21 held up, and the other 4 are left out or worded differently here. Second, I checked the rest against the linked pages while writing. Third, four AI reviewers who hadn't seen the text tried to prove it wrong, one each for Docker, Kubernetes, Helm with CI/CD, and Terraform with CloudFormation. They found 76 problems, 11 of them plainly wrong statements. I confirmed the ones that mattered at the source and corrected the text. A fresh reader could still find more, so if an interviewer contradicts something here, check the linked page.

## The 20 things to learn first

Ranked for DevOps, platform and support roles together. The order follows the evidence above, and then how much the later items build on the earlier ones.

1. **A way to find a fault, out loud.** Who is affected, since when, what changed, which layer, one check that splits the options. ([Part 6](#part-6-22-troubleshooting-scenarios))
2. **The four bad Pod states** and the first command for each: events for Pending and image pulls, previous logs and exit code for crashes, the memory graph for OOMKilled. ([Topic 10](#10-the-four-bad-pod-states-crashloopbackoff-imagepullbackoff-pending-oomkilled))
3. **A pipeline you can draw in two minutes:** check, build once, staging, approval, production, and the way back. ([Topic 12](#12-pipelines-and-failed-builds))
4. **What Terraform state is,** where a team keeps it, and what the lock protects. ([Topic 15](#15-terraform-state-and-locking))
5. **What a failed apply leaves behind:** finished work stays, nothing rolls back, plan again. ([Topic 16](#16-terraform-plan-apply-and-partial-failure))
6. **Reading a plan,** and stopping at `-` and `-/+`. ([Topic 16](#16-terraform-plan-apply-and-partial-failure))
7. **Deployments and rollouts:** ReplicaSets, a few Pods at a time, readiness as the gate, and undo. ([Topic 5](#5-pods-deployments-and-rollouts))
8. **The path of a request:** DNS name, Service, selector, ready Pod, target port. ([Topic 6](#6-services-dns-and-ingress))
9. **Requests and limits:** the request places the Pod, CPU gets slowed down, memory gets it killed. ([Topic 9](#9-requests-limits-and-autoscaling))
10. **Docker layers and the build cache,** and why the order of the Dockerfile matters. ([Topic 1](#1-images-layers-and-the-build-cache))
11. **Exit codes on sight:** 0, 1, 126, 127, 137 and 143. ([Topic 4](#4-docker-build-and-run-errors))
12. **Sorting a failed build:** code, dependency, environment, access, machine, outside service, or chance. ([Topic 12](#12-pipelines-and-failed-builds))
13. **Roll back or fix forward,** and why the database needs its own plan. ([Topic 12](#12-pipelines-and-failed-builds), [scenario 19](#scenario-19-the-rollback-worked-and-the-app-is-still-broken))
14. **ConfigMaps and Secrets:** what base64 does and doesn't do, and why a changed value needs a restart. ([Topic 7](#7-configmaps-and-secrets))
15. **Deployment strategies:** rolling, blue/green and canary, with one reason to pick each. ([Topic 5](#5-pods-deployments-and-rollouts))
16. **The three probes,** and why liveness must not check the database. ([Topic 8](#8-probes))
17. **Helm in one minute:** chart, values, release, upgrade, rollback. ([Topic 11](#11-helm-basics))
18. **Pipeline access without stored keys:** OIDC, and secrets that never reach an image or a log. ([Topic 13](#13-github-actions-secrets-and-caching))
19. **Terraform next to CloudFormation when a change fails,** with an honest bridge. ([Topic 17](#17-terraform-compared-with-cloudformation-rollback))
20. **Jenkins in one minute,** matched to GitHub Actions. ([Topic 14](#14-jenkins))

**For DevOps roles alone,** move number 3 to the top. CI/CD came up in more of the recorded interviews than anything else.

**For support roles,** take 1, 2, 11, 8 and 3 from this list, and spend the rest of your time on Linux, networking, SQL and written replies.

**If you have an hour before a call,** say the 60-second answers of topics 10, 12, 16 and 5 out loud, and then do scenarios 1, 5 and 18.

## Verification, 2026-12-23

A second check of this note and of the DevOps pages on the site, against the primary pages as they stood on December 23, 2026. The full list is in `research_notes/Support infra prep verification/devops-sre-platform.md`.

- **Still true.** Docker: exit codes 125, 126 and 127; `docker stop` waits 10 seconds on Linux; names resolve only on a network you created; `on-failure` doesn't restart after the daemon restarts; the `json-file` driver rotates only with `max-size`; the cache ignores file times. BuildKit has been the default builder on Linux since Engine 23.0 of February 1, 2023 ([release notes](https://docs.docker.com/engine/release-notes/23.0/), [BuildKit](https://docs.docker.com/build/buildkit/)). Kubernetes: 1.38 came out on December 16, 2026, and 1.38, 1.37 and 1.36 are maintained ([releases](https://kubernetes.io/releases/)). A minor version gets about 14 months of patches, 12 standard and 2 in maintenance mode ([patch releases](https://kubernetes.io/releases/patch-releases/)). Added 2026-12-23: 1.35 enters maintenance mode on December 28, 2026, with only critical fixes until its end of life on February 28, 2027. Upgrades go one minor version at a time, control plane first, and a kubelet may be up to three minor versions older than the API server ([version skew](https://kubernetes.io/releases/version-skew-policy/), [kubeadm upgrade](https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/)). The CrashLoopBackOff and image pull waits, the Deployment defaults, the 1 MiB ConfigMap limit, Job and CronJob defaults, and the Ingress NGINX retirement all still match. EKS: one minor version at a time, a control plane rollback within 7 days, envelope encryption by default from 1.28 ([EKS update](https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html)). GitHub: the 10 GB cache, the OIDC subject with IDs for repositories created or renamed after July 15, 2026, `pull_request_target` blocked by default in public repositories since December 2, 2026, and checkout's refusal of fork code under that trigger, also under floating major tags since July 20, 2026. Helm 3 gets security fixes until February 10, 2027. CloudFormation express mode turns rollback off by default and is meant for development ([express mode](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html)). The SRE workbook's burn-rate table and PagerDuty's 30-minute updates still match.
- **Made precise.** The site said that since 1.35 a changed login can "make the other nodes pull again". The Kubernetes page says that the kubelet now checks the credentials for every image that needs them, even when the image is already on the node, and pulls again when this Pod's credentials haven't pulled it before ([images](https://kubernetes.io/docs/concepts/containers/images/)). The sentence in topic 10 of this note already said it that way. Fixed in `site/data/q/k8s.js` (k8s-02) and in the deeper level of the ImagePullBackOff topic.
- **Added.** An Azure topic (AKS, ACR, Workload ID, Azure Pipelines, service connections with workload identity federation, Bicep and Azure Monitor), tagged More important, because 31% of the postings counted above name Azure, and 39% in Northern Virginia. A Windows Server and PowerShell topic, Less important. Cluster upgrades in the study section `dev-k8s`, Less important. A 60-second answer and a line of key terms for each of the 14 More important parts of the four study sections.
- **The saved postings.** Of the 10 DevOps, SRE, platform and cloud operations postings saved for this search, Azure appears in 6, Kubernetes, Terraform and AWS in 4 each, AKS, PowerShell and Windows in 3 each, Ansible and Jenkins in 2, Helm and GitHub Actions in 1. Ten postings are few, so these counts only show what this search found.

[a-alb]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
[a-albhc]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
[a-bluegreen]: https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/bluegreen-deployments.html
[a-canary]: https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/canary-deployments.html
[a-change]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html
[a-cont]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html
[a-del]: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html
[a-drift]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html
[a-driftcs]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/drift-aware-change-sets.html
[a-ecr]: https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html
[a-ecrpull]: https://docs.aws.amazon.com/AmazonECR/latest/userguide/ECR_on_EKS.html
[a-eksenc]: https://docs.aws.amazon.com/eks/latest/userguide/envelope-encryption.html
[a-express]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html
[a-fail]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html
[a-fargatepull]: https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html
[a-importman]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
[a-quotas]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html
[a-rdsdb]: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-rds-dbinstance.html
[a-rolling]: https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/rolling-deployments.html
[a-sg]: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-securitygroup.html
[a-stackpolicy]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html
[a-status2]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html
[a-trouble]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html
[a-updrep]: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html
[a-what]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html
[ansible]: https://docs.ansible.com/ansible/latest/getting_started/introduction.html
[argo]: https://argo-cd.readthedocs.io/en/stable/
[argo-sync]: https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/
[aws-cd]: https://aws.amazon.com/devops/continuous-delivery/
[aws-ci]: https://aws.amazon.com/devops/continuous-integration/
[aws-once]: https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/anti-patterns-for-continuous-delivery.html
[awscreds]: https://github.com/aws-actions/configure-aws-credentials
[bash-exit]: https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html
[bash-set]: https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html
[cadvisor]: https://github.com/google/cadvisor/blob/master/docs/storage/prometheus.md
[ctrd-pf]: https://github.com/containerd/containerd/blob/main/internal/cri/server/sandbox_portforward_linux.go
[ctrd-resolver]: https://github.com/containerd/containerd/blob/main/core/remotes/docker/resolver.go
[ctrd-start]: https://github.com/containerd/containerd/blob/main/internal/cri/server/container_start.go
[d-backends]: https://docs.docker.com/build/cache/backends/
[d-best]: https://docs.docker.com/build/building/best-practices/
[d-bind]: https://docs.docker.com/engine/storage/bind-mounts/
[d-bridge]: https://docs.docker.com/engine/network/drivers/bridge/
[d-cache]: https://docs.docker.com/build/cache/
[d-cicache]: https://docs.docker.com/build/ci/github-actions/cache/
[d-compose]: https://docs.docker.com/compose/how-tos/startup-order/
[d-composenet]: https://docs.docker.com/compose/how-tos/networking/
[d-concept]: https://docs.docker.com/build/concepts/dockerfile/
[d-ctrd]: https://docs.docker.com/engine/storage/containerd/
[d-ctx]: https://docs.docker.com/build/concepts/context/
[d-depr]: https://docs.docker.com/engine/deprecated/
[d-down]: https://docs.docker.com/reference/cli/docker/compose/down/
[d-drv]: https://docs.docker.com/engine/storage/drivers/
[d-engine]: https://docs.docker.com/engine/
[d-exit]: https://docs.docker.com/engine/containers/run/#exit-status
[d-gha]: https://docs.docker.com/build/cache/backends/gha/
[d-history]: https://docs.docker.com/reference/cli/docker/image/history/
[d-host]: https://docs.docker.com/engine/network/drivers/host/
[d-hostint]: https://docs.docker.com/desktop/features/networking/networking-how-tos/
[d-hub]: https://docs.docker.com/docker-hub/usage/
[d-inspect]: https://docs.docker.com/reference/cli/docker/inspect/
[d-inval]: https://docs.docker.com/build/cache/invalidation/
[d-json]: https://docs.docker.com/engine/logging/drivers/json-file/
[d-log]: https://docs.docker.com/engine/logging/configure/
[d-mem]: https://docs.docker.com/engine/containers/resource_constraints/
[d-merge]: https://docs.docker.com/compose/how-tos/multiple-compose-files/merge/
[d-multi]: https://docs.docker.com/build/building/multi-stage/
[d-multisvc]: https://docs.docker.com/engine/containers/multi-service_container/
[d-net]: https://docs.docker.com/engine/network/
[d-opt]: https://docs.docker.com/build/cache/optimize/
[d-overlay]: https://docs.docker.com/engine/storage/drivers/overlayfs-driver/
[d-overview]: https://docs.docker.com/get-started/docker-overview/
[d-pf]: https://docs.docker.com/engine/network/packet-filtering-firewalls/
[d-pgimg]: https://github.com/docker-library/postgres/blob/master/17/bookworm/Dockerfile
[d-plat]: https://docs.docker.com/build/building/multi-platform/
[d-port]: https://docs.docker.com/engine/network/port-publishing/
[d-prune]: https://docs.docker.com/engine/manage-resources/pruning/
[d-ref]: https://docs.docker.com/reference/dockerfile/
[d-restart]: https://docs.docker.com/engine/containers/start-containers-automatically/
[d-runref]: https://docs.docker.com/reference/cli/docker/container/run/
[d-secrets]: https://docs.docker.com/build/building/secrets/
[d-src-api]: https://github.com/moby/moby/blob/docker-v29.9.2/api/swagger.yaml
[d-src-port]: https://github.com/moby/moby/blob/master/daemon/libnetwork/portallocator/portallocator.go
[d-src-proxy]: https://github.com/moby/moby/blob/docker-v29.9.2/cmd/docker-proxy/tcp_proxy_linux.go
[d-src-pull]: https://github.com/moby/moby/blob/docker-v29.9.2/daemon/containerd/image_pull.go
[d-src-state]: https://github.com/moby/moby/blob/docker-v29.9.2/daemon/container/state.go
[d-stop]: https://docs.docker.com/reference/cli/docker/container/stop/
[d-storage]: https://docs.docker.com/engine/storage/
[d-sysprune]: https://docs.docker.com/reference/cli/docker/system/prune/
[d-tmpfs]: https://docs.docker.com/engine/storage/tmpfs/
[d-trouble]: https://docs.docker.com/engine/daemon/troubleshoot/
[d-vol]: https://docs.docker.com/engine/storage/volumes/
[d-volls]: https://docs.docker.com/reference/cli/docker/volume/ls/
[dora]: https://dora.dev/guides/dora-metrics/
[e-cka]: https://github.com/cncf/curriculum/blob/main/CKA_Curriculum.pdf
[e-cnpe]: https://github.com/cncf/curriculum/blob/main/CNPE_Curriculum.pdf
[e-dg]: https://www.designgurus.io/course-play/grokking-devops-and-sre-interviews/doc/how-devops-interview-loops-test-the-job
[e-dop]: https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html
[e-draup]: https://sdtimes.com/devops/the-devops-skills-ai-cant-touch-and-the-ones-it-already-has
[e-fly]: https://fly.io/docs/hiring/hiring/
[e-gl-infra]: https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/
[e-gl-sre]: https://handbook.gitlab.com/job-description-library/engineering/infrastructure/site-reliability-engineer/
[e-gl-sup]: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/
[e-gl-supjd]: https://handbook.gitlab.com/job-description-library/engineering/support-engineer/
[e-hn]: https://news.ycombinator.com/item?id=46111118
[e-istack]: https://interviewstack.io/blog/devops-engineer-skills-companies-want-2026
[e-meet]: https://meetassist.io/interview-questions/devops-engineer
[e-posthog]: https://posthog.com/handbook/people/hiring-process/support-hiring
[e-rw]: https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews
[e-sad]: https://sadservers.com/faq
[e-te]: https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production
[fowler-pc]: https://martinfowler.com/bliki/ParallelChange.html
[g-artifacts]: https://docs.github.com/en/actions/tutorials/store-and-share-data
[g-cache]: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
[g-checkout]: https://github.com/actions/checkout
[g-conc]: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
[g-debug]: https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging
[g-env]: https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments
[g-events]: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
[g-expr]: https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
[g-limits]: https://docs.github.com/en/actions/reference/limits
[g-oidc]: https://docs.github.com/en/actions/reference/security/oidc
[g-oidcaws]: https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws
[g-prt]: https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/
[g-remove]: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
[g-rerun]: https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs
[g-runimg]: https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md
[g-runref]: https://docs.github.com/en/actions/reference/runners/github-hosted-runners
[g-secrets]: https://docs.github.com/en/actions/reference/security/secrets
[g-secure]: https://docs.github.com/en/actions/reference/security/secure-use
[g-src-mask]: https://github.com/actions/runner/blob/main/src/Runner.Common/HostContext.cs
[g-syntax]: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
[g-token]: https://docs.github.com/en/actions/concepts/security/github_token
[g-understand]: https://docs.github.com/en/actions/get-started/understand-github-actions
[g-usesecrets]: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets
[h-action]: https://github.com/helm/helm/blob/main/pkg/action/upgrade.go
[h-adv]: https://helm.sh/docs/topics/advanced/
[h-charts]: https://helm.sh/docs/topics/charts/
[h-eol]: https://helm.sh/blog/helm-v3-end-of-life
[h-getman]: https://helm.sh/docs/helm/helm_get_manifest/
[h-getval]: https://helm.sh/docs/helm/helm_get_values/
[h-hist]: https://helm.sh/docs/helm/helm_history/
[h-hooks]: https://helm.sh/docs/topics/charts_hooks/
[h-instcmd]: https://helm.sh/docs/helm/helm_install/
[h-lint]: https://helm.sh/docs/helm/helm_lint/
[h-rb]: https://helm.sh/docs/helm/helm_rollback/
[h-src-up]: https://github.com/helm/helm/blob/v4.3.3/pkg/action/upgrade.go
[h-status]: https://github.com/helm/helm/blob/main/pkg/release/common/status.go
[h-tips]: https://helm.sh/docs/howto/charts_tips_and_tricks/
[h-tmpl]: https://helm.sh/docs/helm/helm_template/
[h-up]: https://helm.sh/docs/helm/helm_upgrade/
[h-using]: https://helm.sh/docs/intro/using_helm/
[h-v4]: https://helm.sh/docs/overview/
[iam-role]: https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateRole.html
[j-b64]: https://github.com/jenkinsci/credentials-binding-plugin/blob/master/src/main/java/org/jenkinsci/plugins/credentialsbinding/masking/Base64SecretPatternFactory.java
[j-best]: https://www.jenkins.io/doc/book/pipeline/pipeline-best-practices/
[j-creds]: https://www.jenkins.io/doc/book/using/using-credentials/
[j-docker]: https://www.jenkins.io/doc/book/pipeline/docker/
[j-file]: https://www.jenkins.io/doc/book/pipeline/jenkinsfile/
[j-glossary]: https://www.jenkins.io/doc/book/glossary/
[j-iso]: https://www.jenkins.io/doc/book/security/controller-isolation/
[j-lb]: https://javadoc.jenkins.io/hudson/model/LoadBalancer.html
[j-nodes]: https://www.jenkins.io/doc/book/managing/nodes/
[j-pipe]: https://www.jenkins.io/doc/book/pipeline/
[j-sh]: https://www.jenkins.io/doc/pipeline/steps/workflow-durable-task-step/
[j-shared]: https://www.jenkins.io/doc/book/pipeline/shared-libraries/
[j-src-mon]: https://github.com/jenkinsci/jenkins/tree/master/core/src/main/java/hudson/node_monitors
[j-syntax]: https://www.jenkins.io/doc/book/pipeline/syntax/
[k-api]: https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/
[k-cgroups]: https://kubernetes.io/docs/concepts/architecture/cgroups/
[k-cm]: https://kubernetes.io/docs/concepts/configuration/configmap/
[k-comp]: https://kubernetes.io/docs/concepts/overview/components/
[k-credprov]: https://kubernetes.io/docs/tasks/administer-cluster/kubelet-credential-provider/
[k-dbginit]: https://kubernetes.io/docs/tasks/debug/debug-application/debug-init-containers/
[k-dbgpod]: https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/
[k-dbgrun]: https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/
[k-dbgsvc]: https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/
[k-deploy]: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
[k-dns]: https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/
[k-encrypt]: https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/
[k-eph]: https://kubernetes.io/docs/concepts/storage/ephemeral-storage/
[k-ephem]: https://kubernetes.io/docs/concepts/workloads/pods/ephemeral-containers/
[k-events]: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_events/
[k-evict]: https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/
[k-forcedel]: https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/
[k-gpu]: https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
[k-gw]: https://kubernetes.io/docs/concepts/services-networking/gateway/
[k-hooks]: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/
[k-hpa]: https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/
[k-images]: https://kubernetes.io/docs/concepts/containers/images/
[k-ing]: https://kubernetes.io/docs/concepts/services-networking/ingress/
[k-ingretire]: https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/
[k-kubelet]: https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/
[k-life]: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
[k-limitrange]: https://kubernetes.io/docs/concepts/policy/limit-range/
[k-manage]: https://kubernetes.io/docs/concepts/workloads/management/
[k-mem]: https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/
[k-metrics]: https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-metrics-pipeline/
[k-netpol]: https://kubernetes.io/docs/concepts/services-networking/network-policies/
[k-nodes]: https://kubernetes.io/docs/concepts/architecture/nodes/
[k-nodeshut]: https://kubernetes.io/docs/concepts/cluster-administration/node-shutdown/
[k-pdb]: https://kubernetes.io/docs/tasks/run-application/configure-pdb/
[k-pods]: https://kubernetes.io/docs/concepts/workloads/pods/
[k-portfwd]: https://kubernetes.io/docs/tasks/access-application-cluster/port-forward-access-application-cluster/
[k-probes]: https://kubernetes.io/docs/concepts/workloads/pods/probes/
[k-pv]: https://kubernetes.io/docs/concepts/storage/persistent-volumes/
[k-qos]: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/
[k-quota]: https://kubernetes.io/docs/concepts/policy/resource-quotas/
[k-rbac]: https://kubernetes.io/docs/reference/access-authn-authz/rbac/
[k-res]: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/
[k-restart]: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_restart/
[k-sc]: https://kubernetes.io/docs/concepts/storage/storage-classes/
[k-sched]: https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/
[k-secgood]: https://kubernetes.io/docs/concepts/security/secrets-good-practices/
[k-secret]: https://kubernetes.io/docs/concepts/configuration/secret/
[k-sidecar]: https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/
[k-slices]: https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/
[k-src-ctr]: https://github.com/kubernetes/kubernetes/blob/master/pkg/kubelet/kuberuntime/kuberuntime_container.go
[k-src-desc]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/staging/src/k8s.io/kubectl/pkg/describe/describe.go
[k-src-eps]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/staging/src/k8s.io/endpointslice/utils.go
[k-src-evict]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/eviction/helpers.go
[k-src-img]: https://github.com/kubernetes/kubernetes/blob/master/pkg/kubelet/images/types.go
[k-src-logs]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet_pods.go
[k-src-mount]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet.go
[k-src-print]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/printers/internalversion/printers.go
[k-src-taint]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/plugins/tainttoleration/taint_toleration.go
[k-src-vol]: https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/plugins/volumebinding/binder.go
[k-sts]: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/
[k-svc]: https://kubernetes.io/docs/concepts/services-networking/service/
[k-taint]: https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/
[k-term]: https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/
[k-termmsg]: https://kubernetes.io/docs/tasks/debug/debug-application/determine-reason-pod-failure/
[k-top]: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_top/kubectl_top_pod/
[k-vip]: https://kubernetes.io/docs/reference/networking/virtual-ips/
[k-workloads]: https://kubernetes.io/docs/concepts/workloads/
[man-execve]: https://man7.org/linux/man-pages/man2/execve.2.html
[man-unlink]: https://man7.org/linux/man-pages/man2/unlink.2.html
[oci-err]: https://github.com/opencontainers/distribution-spec/blob/main/spec.md
[pg-conn]: https://www.postgresql.org/docs/current/runtime-config-connection.html
[pg-stat]: https://www.postgresql.org/docs/current/monitoring-stats.html
[py-dt]: https://docs.python.org/3/library/datetime.html
[setuppy]: https://github.com/actions/setup-python
[spark-conf]: https://spark.apache.org/docs/latest/configuration.html
[spark-k8s]: https://spark.apache.org/docs/latest/running-on-kubernetes.html
[t-apply]: https://developer.hashicorp.com/terraform/cli/commands/apply
[t-applytut]: https://developer.hashicorp.com/terraform/tutorials/cli/apply
[t-auto]: https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform
[t-azurerm]: https://developer.hashicorp.com/terraform/language/backend/azurerm
[t-cliws]: https://developer.hashicorp.com/terraform/cli/workspaces
[t-count]: https://developer.hashicorp.com/terraform/language/meta-arguments/count
[t-drift]: https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
[t-ephemeral]: https://developer.hashicorp.com/terraform/language/manage-sensitive-data/ephemeral
[t-exam]: https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-review-004
[t-force]: https://developer.hashicorp.com/terraform/cli/commands/force-unlock
[t-foreach]: https://developer.hashicorp.com/terraform/language/meta-arguments/for_each
[t-gencfg]: https://developer.hashicorp.com/terraform/language/import/generating-configuration
[t-graph]: https://developer.hashicorp.com/terraform/internals/graph
[t-import]: https://developer.hashicorp.com/terraform/language/import
[t-importcmd]: https://developer.hashicorp.com/terraform/cli/commands/import
[t-init]: https://developer.hashicorp.com/terraform/cli/commands/init
[t-life]: https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle
[t-lock]: https://developer.hashicorp.com/terraform/language/state/locking
[t-lockfile]: https://developer.hashicorp.com/terraform/language/files/dependency-lock
[t-manage]: https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-manage
[t-moved]: https://developer.hashicorp.com/terraform/language/block/moved
[t-plan]: https://developer.hashicorp.com/terraform/cli/commands/plan
[t-prov]: https://developer.hashicorp.com/terraform/language/provisioners
[t-purpose]: https://developer.hashicorp.com/terraform/language/state/purpose
[t-push]: https://developer.hashicorp.com/terraform/cli/commands/state/push
[t-recover]: https://developer.hashicorp.com/terraform/cli/state/recover
[t-refresh]: https://developer.hashicorp.com/terraform/cli/commands/refresh
[t-remote]: https://developer.hashicorp.com/terraform/language/state/remote-state-data
[t-removed]: https://developer.hashicorp.com/terraform/language/block/removed
[t-s3]: https://developer.hashicorp.com/terraform/language/backend/s3
[t-sens]: https://developer.hashicorp.com/terraform/language/manage-sensitive-data
[t-src-apply]: https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_apply.go
[t-src-be]: https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_local.go
[t-src-list]: https://github.com/hashicorp/terraform/blob/main/internal/command/state_list.go
[t-src-lock]: https://github.com/hashicorp/terraform/blob/main/internal/command/clistate/state.go
[t-src-locker]: https://github.com/hashicorp/terraform/blob/main/internal/states/statemgr/locker.go
[t-src-s3]: https://github.com/hashicorp/terraform/blob/main/internal/backend/remote-state/s3/client.go
[t-src-stale]: https://github.com/hashicorp/terraform/blob/main/internal/backend/local/backend_local.go
[t-src-taint]: https://github.com/hashicorp/terraform/blob/main/internal/terraform/node_resource_apply_instance.go
[t-src-walk]: https://github.com/hashicorp/terraform/blob/main/internal/dag/walk.go
[t-state]: https://developer.hashicorp.com/terraform/language/state
[t-statecmd]: https://developer.hashicorp.com/terraform/cli/commands/state
[t-stimport]: https://developer.hashicorp.com/terraform/tutorials/state/state-import
[t-taint]: https://developer.hashicorp.com/terraform/cli/commands/taint
[t-ws]: https://developer.hashicorp.com/terraform/language/state/workspaces
[tf-sg]: https://github.com/hashicorp/terraform-provider-aws/blob/main/website/docs/r/security_group.html.markdown
[tini]: https://github.com/krallin/tini
[torch-prev]: https://pytorch.org/get-started/previous-versions/
[uvi-beh]: https://github.com/Kludex/uvicorn/blob/main/docs/server-behavior.md
[uvicorn]: https://github.com/encode/uvicorn/blob/master/docs/deployment/index.md
