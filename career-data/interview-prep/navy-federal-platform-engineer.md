# Interview Intel: Navy Federal Credit Union, Platform Engineer

**URL:** https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33977
**Legitimacy:** High Confidence
**Report:** [040](../reports/040-navy-federal-platform-2026-12-18.md)
**Tracker:** #40, score 3.7/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 5 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 7 employer pages, 5 news and other (5 candidate reports in all, 3 of them from 2025 or 2026; older reports on branch and contact-center tests not counted)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Navy Federal publishes its hiring steps and an interview guide, but no report covers a platform, DevOps or SRE interview there; the round content comes from the posting and from 5 general technical reports read as search summaries.
**Process in one line:** Navy Federal's own steps: apply (a test only if a link came after you applied), a recruiter screen, interviews with the hiring manager and team (several rounds possible; the stage takes about 2 to 3 weeks), then a verbal offer, a letter and a background check. 2025 reports for other Vienna technical jobs describe a recruiter call, sometimes a video call with one team member, then a panel of three or four mixing technical and behavioral questions, up to about 3 months in all (candidate reports only; none for a platform job). The posting has closed; your application is in.
**Study first:** [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad), [Kubernetes: how it works](../../site/subject.html?id=k8s), [Azure operations](../../site/subject.html?id=azure)
**Biggest risk:** the core duty is running and repairing AKS clusters, and report 040 finds cluster administration depth and scale numbers the weakest part of the match, so the question whether your past clusters were AKS, and how big they were, needs a true and exact answer.

## The 15-minute version (More important)

- The posting stopped taking applications at the end of 2026-12-22, Eastern time: its end time was 2026-12-23 05:00 UTC, and on 2026-12-23 the job feed had no record of it and the job page said the job is no longer available (as of 2026-12-23; [4]). Your application from 2026-12-18 is already in.
- What decides it: a recruiter screen, then interviews with the hiring manager and team, often a panel of three or four mixing technical and behavioral questions (as of 2026-12-23; [1] [2]; 2025 reports in [11]) [candidate reports only, 3 of 5].
- Practice this, out loud: "After an AKS upgrade, some pods are Pending and users get 502 errors through the ingress." Give your checks in order (events, node status, resource requests, ingress logs, DNS), what each result would mean, and how you would roll back.
- Biggest gaps (report 040; [10]): cluster administration depth, scale numbers, Kubernetes networking and storage, RBAC, Azure DevOps, Bicep, Prometheus and Grafana. Honest answer: name the clusters you ran and at what size, only as they were, then show you know the AKS way of doing each task.
- Rule for every round: Navy Federal asks candidates to avoid AI tools or other outside help during interviews (as of 2026-12-23; [1]).
- "Why us": the platform runs "large-scale, business-critical applications" for more than 15 million members (as of 2026-12; [4]; as of 2026-05; [5]), and Navy Federal ranked No. 4 among large employers on Computerworld's 2026 Best Places to Work in IT (as of 2026-01; [6]).

## Interview steps, in order (More important)

Typical: a recruiter screen, then one or two interviews (as of 2025; [11]) [candidate reports only, 3 of 5]; the employer says the interview stage "can typically take about 2-3 weeks" and may have several rounds (as of 2026-12-23; [2]); 2025 reports from Vienna ran up to about 3 months (as of 2025; [11]) [candidate reports only, 1 of 5].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Online assessment | Only if the posting needs one; the link comes after you apply and must be done before the application counts | Nobody | Not reported for technical jobs | [2] [4] employer pages |
| 2 | Recruiter screen | Phone | Talent Acquisition recruiter | Qualifications, interest, schedule | [1] [2] employer pages; [11] candidate reports |
| 3 | Team or hiring manager interview | Microsoft Teams video or phone | Hiring manager or one team member | Your Kubernetes and cloud work | [1] employer page; [11] [candidate reports only, 1 of 5] |
| 4 | Panel | Teams or on site in Vienna; "multiple rounds" possible | Hiring manager and team; 3 or 4 people in reports | Technical and behavioral, mixed | [1] [2] employer pages; [11] [candidate reports only, 3 of 5] |
| 5 | Offer and background check | Verbal offer, then a letter by email; check of employment, education, criminal and credit history | Recruiter, onboarding team | Not a test | [2] employer page |

Live coding or a hands-on lab: no reports either way at Navy Federal. Take-home: not reported.

## What each round tests, and how to prepare (More important)

### Online assessment (Less important)
- The posting says an assessment "may be required" (as of 2026-12; [4]); the FAQ says the link arrives after you apply and must be done before the application counts (as of 2026-12-23; [2]). Reported assessments are for branch and contact-center jobs (as of 2016 to 2024; [11]) [candidate reports only].
- If no link came after you applied, this step is most likely not in your loop [inferred from the FAQ].

### Recruiter screen (More important)
- Prepare the elevator pitch the guide asks for: who you are, your goals, what you add (as of 2026-12-23; [1]).
- Expect your Kubernetes years, AKS or not, Azure or another cloud, the hybrid schedule in Vienna or Pensacola, Monday to Friday 8:00 to 4:30 (as of 2026-12; [4]). The posting gives no number of office days. If asked about pay, give the same number you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git).
- Follow-up depth: not reported.

### Technical interview: Kubernetes and AKS operations (More important)
- What they probe (the posting): administer and troubleshoot Kubernetes clusters, preferably AKS; upgrades, patching, node pools, scaling; pods, nodes, deployments, ingress controllers, networking, DNS and resource use; autoscaling and scheduling; incidents and root cause; load balancing, identity and security controls; automation with Azure DevOps, Bicep, Terraform, Helm and GitOps; Azure Monitor, Log Analytics, Prometheus, Grafana or Dynatrace; RBAC and vulnerability fixes (as of 2026-12; [4]).
- Reported at Navy Federal: technical panels mix technical and behavioral questions; one report had questions mostly on past projects plus some Python coding problems (role not named) (as of 2025 and undated; [11]) [candidate reports only, 4 of 5]. No report names a Kubernetes question.
- Likely questions [inferred from JD]:
  - A pod is in CrashLoopBackOff. What do you check, in what order?
  - Pods stay Pending after a deploy. A node shows NotReady.
  - Plan an AKS version upgrade with no downtime: node pools, surge, cordon and drain, PodDisruptionBudgets.
  - Users see 502 errors through the NGINX ingress. DNS fails inside the cluster.
  - The pod autoscaler against the cluster autoscaler; requests and limits.
  - Give one team access to one namespace only (RBAC, Entra ID groups).
  - Terraform against Bicep; a bad Helm release and its rollback; what GitOps changes.
- Know the news, because the posting names ingress controllers: the community Ingress NGINX project planned to end its maintenance in March 2026, and Microsoft said the NGINX in the AKS application routing add-on gets only critical security patches through November 2026, pointing users to the Gateway API (as of 2025-11; [13]). Expect "what would you move to, and how?"
- Follow-up depth: not reported at Navy Federal. In DevOps rounds elsewhere you say your next check and the interviewer tells you what it shows [12]. Expect two or three "and then?" steps per problem [inferred from JD].
- What a strong answer shows:
  - A calm order of checks with the signal each one gives (events, describe, logs, metrics).
  - Safe change habits: a plan, a test cluster first, a rollback.
  - Real numbers from clusters you ran. Report 040 warns that you may be asked whether past clusters were AKS; answer only with what is true.

### Panel with the hiring manager and team (More important)
- The guide warns of "opinion-based, hypothetical and behavioral-style questions" and asks for concise STAR answers (as of 2026-12-23; [1]).
- Reported: a panel of three to four, technical and behavioral in one sitting (as of 2025; [11]) [candidate reports only, 3 of 5]. One reviewer found a STAR-only panel robotic and advised preparing for a conversation as well (date not shown; [11]) [candidate reports only, 1 of 5].
- Likely questions [inferred from JD]: opinion (managed AKS against self-run clusters), hypothetical (an application team blames the platform for an outage), behavioral (an incident you led, and what changed after it).
- Follow-up depth: not reported.

### Offer and background check (Less important)
- Verbal offer from the recruiter, then a letter; the start waits on a background check of employment, education, criminal and credit history (as of 2026-12-23; [2]). The FAQ says most checks finish within several business days (as of 2026-12-23; [2]).

## Values and the behavioral round (More important)

- Values: Service ("We Serve With Compassion"), Integrity ("We Put Members First"), Community ("We Champion Community"); tagline "Our Members Are the Mission" (as of 2026-12-23; [3]). The careers FAQ adds "Mission first, people always" (as of 2026-12-23; [2]).
- Style: STAR answers, mixed with opinion and hypothetical questions (as of 2026-12-23; [1]).
- Stories to have ready:
  - [Capacity] Platform capacity at Volvo Cars (scaling a platform).
  - [Deployment] Cancer-detection model on AWS (shipping and running a service in the cloud).
  - [Performance] Warehouse performance at Yatta Ops (finding a bottleneck).
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline (root cause of a quiet failure).

## Company facts (Less important; first three bullets More important)

- (More important) Navy Federal is a not-for-profit credit union for the military community, founded in 1933, with more than 15 million members, a workforce of over 25,000 and 383 locations (as of 2026-05; [3] [5]).
- (More important) The team: platform engineering for Kubernetes, preferably AKS, working with application development, infrastructure and operations teams, in Vienna or Pensacola; 2 to 5 years asked; pay range $79,200 to $124,500 (as of 2026-12; [4]).
- (More important) Technology workplace: No. 4 among large employers on Computerworld's 2026 Best Places to Work in IT; Navy Federal's EVP and CIO was quoted (as of 2026-01; [6]).
- Leadership: CEO Dietrich Kuhlmann, a retired Navy rear admiral, since 2024; assets $203.58 billion on March 31 (as of 2026-08; [8]).
- Regulators: the CFPB's November 2024 overdraft order (more than $95 million) was terminated on 2025-07-01 (as of 2026-12-23; [9]).
- Other 2026 news: Fortune's 100 Best Companies to Work For for the 15th year in a row (April) and support for members during federal shutdowns (as of 2026-12-23; [5] [7]). No layoffs found.

## Five questions to ask (More important)

1. How many AKS clusters and nodes does the team run, and how do you roll an upgrade across them? [posting: upgrades and node pools, [4]]
2. Is GitOps in place today, or do changes still go through Azure DevOps pipelines with Helm? [4]
3. Which monitoring is primary: Azure Monitor and Log Analytics, Prometheus and Grafana, or Dynatrace? [4]
4. What was the last major platform incident, and what changed after the review? [posting: incidents and root cause, [4]]
5. How is the work split between Vienna and Pensacola, and is there an on-call rotation? [two locations in the posting, [4]; on-call inferred from JD]

## Site topics to study for this job (More important)

Study sheet for the job family: [DevOps, SRE or platform engineer](../../site/prepare.html?job=devops)

In order of importance:
- More important: [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: troubleshooting pods and nodes is the core duty.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: architecture, scheduling, storage and networking are named.
- More important: [Running Kubernetes yourself: RKE2, controllers and support bundles](../../site/subject.html?id=k8s-self) `k8s-self`: upgrades, patching and node pools are named; its AKS column says who runs upgrades and that node images come weekly and must be applied within 90 days.
- More important: [Azure operations](../../site/subject.html?id=azure) `azure`: AKS, Azure networking and Azure Monitor are named.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`: named with Bicep.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: Prometheus, Grafana and Azure Monitor are named.
- More important: [OpenTelemetry by hand, sampling and tools by name](../../site/subject.html?id=otel) `otel`: Dynatrace, which the posting names among its monitoring tools.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident` and [After the incident](../../site/subject.html?id=postmortem) `postmortem`: incidents and root cause are named.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: the way to answer every troubleshooting question.
- More important: [Load balancers, health checks, 502, 503 and 504](../../site/subject.html?id=lb) `lb` and [DNS](../../site/subject.html?id=dns) `dns`: ingress, load balancing and DNS are named.
- More important: [Networking on a Linux server](../../site/subject.html?id=linux-net) `linux-net`: node and pod networking.
- More important: [Docker](../../site/subject.html?id=docker) `docker`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline` and [Release strategies and rollback](../../site/subject.html?id=release) `release`: containers, CI/CD and safe upgrades are named.
- More important: [Permissions: IAM, credentials and secrets](../../site/subject.html?id=iam) `iam`: RBAC and identity are named.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: scripting is named.
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [DevOps and platform interviews, round by round](../../site/subject.html?id=rounds-devops) `rounds-devops`.
- More important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`: the guide asks for an elevator pitch about you, your goals and how you will contribute.
- More important: [What do you know about our industry?](../../site/subject.html?id=ind-how) `ind-how`: the guide's top tip is to know what sets Navy Federal apart from other financial firms.
- Less important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: Navy Federal asks you to avoid AI tools in interviews.
- Less important: [Git](../../site/subject.html?id=git) `git`: GitOps is named; know branches and pull requests.
- Less important: [CPU, memory and load](../../site/subject.html?id=load) `load`, [A web app that stays up](../../site/subject.html?id=design-cloud) `design-cloud`, [Zones, Regions and disaster recovery](../../site/subject.html?id=survive) `survive`, [ECS, ECR and EKS](../../site/subject.html?id=ecs-eks) `ecs-eks`.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way at Navy Federal.
- Less important: [Infrastructure design for SRE rounds](../../site/subject.html?id=design-infra) `design-infra`: rolling a change across a fleet in waves, as for an AKS upgrade across many clusters.
- Less important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: how a member-owned credit union earns money, with a sentence for Navy Federal; the facts for "why us" and for `ind-how`.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: only if a test link came after you applied; the FAQ says it must be done before the application counts.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: the posting gives the range; give the same number as on the form.
- Less important: [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`: the guide asks for a thank-you email to the recruiter the next day.
- Less important: [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks`: the start waits on a check of employment, education, criminal and credit history.
- Can skip: none.

Missing from the site: the steps of an AKS node image upgrade and node surge settings, because the posting names upgrades, patching and node pools. Now on the site: Azure Pipelines (stages, jobs, agents, service connections), Bicep (no state file, what-if), AKS system and user node pools, AKS version support and its automatic upgrades from June 1, 2027, Azure Monitor with Log Analytics and managed Prometheus and Grafana, and the end of Ingress NGINX patches on AKS, in the topic "Azure for a DevOps or platform job: AKS, Pipelines and Bicep" in [Azure operations](../../site/subject.html?id=azure); drains, version skew and PodDisruptionBudgets in the topic "Drains, upgrades and disruption budgets" in [Kubernetes: how it works](../../site/subject.html?id=k8s).

## Gaps and how to answer them (Less important)

- Cluster administration depth and scale: give the real sizes you ran; then explain how you would run the same tasks on AKS.
- Networking and storage: practice the ingress, DNS and persistent volume cases above.
- RBAC: explain namespace roles, role bindings and Entra ID groups.
- Azure DevOps and Bicep: if unused, say so, and compare them with the tools you used (Terraform, other CI systems).
- Prometheus and Grafana: say what you monitored and how you set alerts; name the tools you actually used.

## Sources (Can skip)

1. Navy Federal Careers, "Your Guide to Interview Success", https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance, no date shown, read in a browser 2026-12-23. employer page
2. Navy Federal Careers, "FAQs", https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs, no date shown, read in a browser 2026-12-23. employer page
3. Navy Federal, "About Us", https://www.navyfederal.org/about.html, no date shown, read 2026-12-23. employer page
4. Navy Federal, "Platform Engineer" (job 33977), https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33977, posted 2026-12-09, ended 2026-12-23 05:00 UTC (the end of 2026-12-22 Eastern); saved copy from the public job feed in career-data/jds/040 read 2026-12-23; on 2026-12-23 the feed returned no record and the job page said the job is no longer available. employer page
5. Navy Federal, "Annual Report 2026" (press release on the 2025 annual report), https://www.navyfederal.org/about/press-releases/2026-press-releases/Annual-Report-2026.html, 2026-05-12, read 2026-12-23. employer page
6. Navy Federal, "Navy Federal Named #4 on Computerworld's 2026 Best Places to Work in IT List", https://www.navyfederal.org/about/press-releases/2026-press-releases/best-place-to-work-in-it-2026.html, 2026-01-12, read 2026-12-23. employer page
7. Navy Federal, "2026 Press Releases", https://www.navyfederal.org/about/press-releases/2026-press-releases/, read 2026-12-23. employer page
8. Virginia Business, "Banking | Finance 2026: Dietrich Kuhlmann", https://virginiabusiness.com/banking-finance-2026-dietrich-kuhlmann/, 2026-08-30, read 2026-12-23. news
9. CFPB, "Navy Federal Credit Union" (enforcement action, overdraft, 2024), https://www.consumerfinance.gov/enforcement/actions/navy-federal-credit-union-overdraft-2024/, order of 2024-11-07, terminated 2025-07-01, read 2026-12-23. news
10. This repository, evaluation report 040, ../reports/040-navy-federal-platform-2026-12-18.md, 2026-12-18, read 2026-12-23. other
11. Glassdoor, "Navy Federal Credit Union Interview Questions", https://www.glassdoor.com/Interview/Navy-Federal-Credit-Union-Interview-Questions-E7281.htm, 5 reports used, read as search summaries 2026-12-23 (the page itself could not be opened). candidate report
12. This repository, study sheet "DevOps, SRE or platform engineer", ../../site/prepare.html?job=devops (12 reports at other employers, research notes 23 and 30), read 2026-12-23. other
13. AKS Engineering Blog (Microsoft), "Update on the Azure Kubernetes Service (AKS) Application Routing add-on, the Ingress API, and Ingress-NGINX", https://blog.aks.azure.com/2025/11/13/ingress-nginx-update, 2025-11-13, read 2026-12-23. other
