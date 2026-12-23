# Interview Intel: Alarm.com, DevOps Engineer (JR106244)

**URL:** https://job-boards.greenhouse.io/alarmcom/jobs/8936184002
**Legitimacy:** High Confidence
**Report:** [110](../reports/110-alarmcom-2026-12-22.md)
**Tracker:** #110, score 3.8/5, status Applied (as of 2026-12-23); applied 2026-12-22 in the owner-approved no-cap batch 3 of that day
**Researched:** 2026-12-23
**Sources:** about 28 Glassdoor reviews seen for Alarm.com (about 19 in a first search and about 9 more in a second on 2026-12-23, plus about 6 more process reports in a review search the same day; none for this role or any DevOps, build, SRE, network or systems role with content; 1 Build and Release Engineer report with no content is the nearest), 0 Blind posts (not searched directly), 0 Reddit threads (2 searches), 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 0 other candidate reports (Indeed showed only overall figures), 6 employer pages, 5 news and other (about 28 candidate reports in all, at least 3 of them from 2025 or 2026 and 1 more probably from 2025). All candidate reports were read as search summaries: Glassdoor showed a sign-in wall or HTTP 403 and Indeed HTTP 403 on 2026-12-23, so no page was read in full.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: after two searches, no DevOps, build, SRE or platform report with questions exists at Alarm.com; one Build and Release Engineer report (September 2024) shows no content, and the rest are software, device, embedded and quality engineer reports from 2019 to 2026, all read as search summaries.
**Process in one line:** no DevOps report; Alarm.com engineering reports [candidate reports only] show possibly a HackerRank test, a recruiter or HR screen, a phone or video interview with an engineer or the hiring manager, 2 or 3 technical interviews ending in an onsite day in Tysons, and sometimes a final behavioral round with directors; about 2 to 5 weeks.
**Study first:** [Pipelines: build, test, release](../../site/subject.html?id=pipeline), [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad), [Kubernetes: how it works](../../site/subject.html?id=k8s)
**Biggest risk:** the build and release tools the posting names and the CV lacks (Jenkins, Bamboo, ArgoCD, RKE2, Grafana, PowerShell, Windows Server), in a loop where coding can come early; map each one to a tool you have run, and practice a short log-parsing script out loud.

Same employer, other card: [Alarm.com, Program Manager, Corporate IT](alarmcom-program-manager-corporate-it.md), applied the same day.

## The 15-minute version (More important)

- The evidence is thin. After two searches, no DevOps report exists at Alarm.com (as of 2026-12-23; [10]). The nearest, a Build and Release Engineer report from September 2024, says positive experience and average difficulty, offer declined, and shows no questions ([11]) [candidate reports only]. The loop below is pieced together from software, device, embedded and quality engineer reports and the posting.
- What decides it: pipeline and troubleshooting depth. The posting reads like build and release work more than SRE work: CI/CD pipelines, Terraform, Kubernetes on RKE2 and AKS with ArgoCD, Grafana alerts, escalations from engineering teams, and on-call after ramp-up (as of 2026-12-22; [1]). Pipeline design and troubleshooting stories matter more than algorithm practice [inferred from JD].
- The one test to practice: a short script, out loud, because code can come early. A 2024 Tysons technical interview with two interviewers asked how the internet works and one coding problem from each interviewer, the first in C++ (probably a device engineer intern loop; [18]), and HackerRank appears in Alarm.com software and device engineer loops from 2019 to 2025, once as a timed 90-minute test rated difficult ([10], [13]) [candidate reports only]. No DevOps report confirms a test, so ask the recruiter, and practice parsing a log in Bash and in Python. Corrected on 2026-12-23 (review): this bullet said a May 2024 phone screen held the two coding questions; the review text has one problem from each of two interviewers and the month March 2024, so it was not a recruiter screen ([18]).
- Biggest gap: Jenkins, Bamboo, ArgoCD, RKE2, Grafana, PowerShell and Windows Server are not in the CV (as of 2026-12-22; [17]). Honest answer: "I build CI/CD in GitHub Actions and run Kubernetes with Helm and Terraform on Azure. I have not run Jenkins or ArgoCD in production, and here is how what I know maps onto them."
- Why us: there are two openings for this exact job, posted 2026-10-19 and 2026-12-02 ([2], [1]), so the Tooling Team is likely growing [inferred from JD]. The team serves 1,150 research and development staff (as of 2025-12-31; [4]), and the acquired businesses (OpenEye, CHeKT, CellGate) run on their own for now, with integration planned later ([6]). The job is in Tysons, 4 days a week in the office ([1]); the application form asks you to agree to that, so give the same answer you gave on the form (see the tracker note).
- Plan for a behavioral last round: a Software Engineer II loop ended with behavioral questions from some company directors on culture fit and leadership potential (the page shows both March 2024 and May 2025; [12]), another loop ended with a video interview with a director on your resume and behavioral questions (date not shown; [25]), and a web development loop also ended with a behavioral interview ([20]) [candidate reports only, 3]. Bring one story about leading without authority and one about a hard call [inferred from these reports].

## Interview steps, in order (More important)

Typical: 3 to 5 steps over 2 to 5 weeks [inferred from JD and candidate reports]. Indeed says the process usually takes about two weeks (from 29 interviews; its medium difficulty comes from 36 and its favorable experience from 26, so the three counts belong to three measures; [16]), Glassdoor's Software Engineer page gives an average of 29 days against 27 for Alarm.com overall ([10]), and single reports say 3 to 5 weeks ([15]) [candidate reports only]. Software Engineer stage mix (not company-wide), from Glassdoor's summary of 65 Software Engineer interviews: phone interview 30%, one-on-one 24%, skills test 13%, presentation 11%; 55% positive, difficulty 3 of 5 ([10]) [candidate reports only]. One software engineer report gives the order as an online test, an HR screen, a phone interview, then 3 in-person interviews back to back; another had an onsite in Tysons of 5 interviews of about 30 minutes each (dates not shown; [25]) [candidate reports only]. After each interview the recruiter calls to schedule the next one, per one report ([24]). Likely loop: a recruiter or phone screen, possibly with an engineer, a hiring manager screen from the Tooling Team, possibly a HackerRank or scripting test, two or three technical interviews (one could be onsite in Tysons), a behavioral final round, then an offer [inferred from JD and candidate reports].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or phone screen | Phone; 15 minutes in a 2024 device engineer intern report; 30 minutes with a software engineering team lead in another (date not shown) | A recruiter, or an engineer | Background, office rule, pay; possibly high-level technical questions and how you use AI | [12] software engineer, Tysons, 2022; [13]; [19]; [25] [candidate reports only] |
| 2 | Online test | HackerRank, timed (90 minutes in a June 2025 software engineer report), or online coding at LeetCode easy to medium level; language set by role, such as C++ for a device intern | None | Coding | [10] [13] [20] [candidate reports only]; not confirmed for DevOps |
| 3 | Hiring manager screen | Not reported | Likely the Tooling Team manager [inferred from JD] | Pipelines you built, troubleshooting, working with other teams | [inferred from JD] |
| 4 | Technical rounds | 2 or 3 interviews; software engineers report online interviews with team members, then an onsite day; embedded and intern loops used a whiteboard and back-to-back interviews, one with a coding problem from each of two interviewers (2024) | Tooling Team engineers [inferred from JD] | CI/CD, Terraform, Kubernetes, ArgoCD, Grafana, scripting, troubleshooting [inferred from JD]; threads and concurrency, and how the internet works, in other loops | [11] software engineer, Tysons, 2024 or 2025; [18] [20] [21] [candidate reports only] |
| 5 | Take-home | Not reported; the research could not confirm one either way | | | none found |
| 6 | Panel or final round | Possibly the onsite day in Tysons; a Software Engineer II loop (March 2024 or May 2025) and a web development loop ended with a behavioral interview, and another loop with a video interview with a director; an intern loop had a behavioral and a technical interview back to back, 45 minutes each | Team members; directors in two reported final rounds | Behavior, culture fit, leadership potential, communication | [12] [20] [25] [11] [10] [candidate reports only] |

Corrected on 2026-12-23 (review): row 1 no longer says a May 2024 phone screen held two coding questions. That review ([18]) describes an interview with two interviewers, one coding problem from each, dated March 2024 in its text, so it belongs to the technical rounds. Row 6 now says "some company directors" asked the last behavioral questions, as the Software Engineer II review does, and adds a second director round ([25]). The stage mix is Glassdoor's Software Engineer figure, not a company-wide one.

## What each round tests, and how to prepare (More important)

### Recruiter or phone screen (More important)
- Changed 2026-12-23 from Less to More important: this card treated the first call as a short recruiter chat, and the second pass cited a May 2024 phone screen with two coding questions ([18]).
- Corrected on 2026-12-23 (review): that review describes an interview with two interviewers, each asking one coding problem (the first in C++), plus how the internet works, embedded systems and a resume review, dated March 2024 in its text and probably for a device engineer intern ([18]) [candidate reports only]. It shows code comes early in engineering loops, not that the recruiter screen holds code. The screen stays More important: it is the gate for the office rule and pay, and it can be with an engineer, such as a 30-minute phone screen with a software engineering team lead, which that candidate found easier than the HackerRank before it (date not shown; [25]) [candidate reports only].
- Other reported screens [candidate reports only]: basic questions plus how you use AI (role and date not shown, probably 2025, perhaps an intern; [19]); a Device Engineer screen mixing behavioral and high-level technical questions, such as something you learned recently and a recent project (March 2020, older; [13]); a brief interview that included a riddle (date not shown; [24]). Alarm.com engineering loops start with a phone screen ([12], [13]).
- Ask: is there a HackerRank or scripting test for this team, in which language, how many technical rounds, and is one onsite?
- If asked why you applied to two Alarm.com jobs: both build on the same Azure and platform work; give one consistent answer in both loops. Pay: give the same number you gave on the form (see the tracker note). One engineering report warned that some offers came in well below the posted range ([20]) [candidate reports only].
- Follow-up depth: not reported for the screen itself; code comes early in engineering loops, with one coding problem from each of two interviewers in a 2024 technical interview ([18]).
- A strong answer shows: the path from typing an address to a page (DNS, TCP, TLS, HTTP) in a minute; a short coding answer said out loud; and two sentences on how you use AI at work, from your AI & Platform Engineer job at Volvo Cars ([17]).

### Online test (More important)
- Reported format: HackerRank, timed (90 minutes in one June 2025 software engineer report, rated difficult), language set by role (C++ for a device intern in 2024, basic C questions in a 2019 report) ([10], [13]); online coding questions at LeetCode easy to medium level, and a web development loop with an online coding assessment right after the recruiter call (dates not shown; [20]) [candidate reports only]. No DevOps report confirms a test, and the problems are not recorded here.
- Practice [inferred from JD]: a log-parsing or file task in Bash and in Python; easy array, string and hash map problems; stacks and queues.
- Follow-up depth: not reported; reports give only the platform, the time limit, the level and how hard it felt.
- A strong answer shows: working code first, then a cleaner version, with one sentence on its cost.

### Hiring manager screen (More important)
- What they probe [inferred from JD]: a pipeline you built end to end; a production problem you drove to resolution with limited direction; clear writing and talking with engineers outside the DevOps organization (the last two are named in the posting; [1]).
- Reported across engineering roles: describe a recent project ([13]) [candidate reports only].
- Follow-up depth: not reported.
- A strong answer shows: the CI/CD best practices you set and the pull requests you reviewed for the Aden/Hive open-source project, and the Crossplane XRD APIs that gave developer teams self-service infrastructure ([17]).

### Technical rounds (More important)
- Reported in engineering loops [candidate reports only]: Linux and writing a script, plus a recent project (device engineer, 2019 to 2020; [13]); graph traversal with pseudo-code for each question (software engineer, 2025; [11]); questions called basic and simple (software engineer, March 2026; [14]); object-oriented basics such as abstract classes and interfaces, stack and queue exercises, Linux scripting, and SQL or Python (platform not stated; [16], [10]).
- Added 2026-12-23 [candidate reports only]: two back-to-back interviews with two engineers, one on data structure exercises such as a queue built from two stacks, the other on object-oriented programming and threads (software engineering intern, May 2024; [21]); whiteboard questions mostly on thread safety or streaming data (embedded software engineer, 5-week process, date not shown; [20]); how you would test a smart door lock or a video doorbell, plus SQL and Python (quality engineer, Tysons; one search summary dated the door lock report May 2026; [22]); "pretty standard technical questions" (software engineer, Tysons, in person, date not shown; [23]); a full onsite day whose content ranged from hardware and behavioral to software design, by interviewer (device engineer, 2019 or 2020, older; [24]).
- Added 2026-12-23 (review) [candidate reports only]: how the internet works, embedded systems, a resume review and one coding problem from each of two interviewers, the first in C++ (Tysons, March 2024 in the review text, probably a device engineer intern; [18]); one way to run out of stack memory (software engineer, date not shown; [10]).
- Likely topics [inferred from JD]:
  - CI/CD: walk through a pipeline you built; make builds repeatable and fast (caching, artifacts, versioning); a Jenkinsfile versus GitHub Actions versus Bamboo plans.
  - Terraform: remote state and locking, plan in a pull request and apply in CI, modules, drift.
  - Kubernetes: debug a failed rollout (kubectl describe, events, logs, CrashLoopBackOff, ImagePullBackOff), roll back, Helm values. RKE2 is Rancher's Kubernetes that you run yourself; AKS is managed by Azure.
  - ArgoCD and GitOps: Git as the source of truth, sync and self-heal, drift, promoting a release between environments.
  - Grafana: which alerts you would set for a build system, and how to avoid alert noise.
  - Scripting: a short PowerShell or Bash task (parse a log, rotate files, call an API).
  - Windows Server and Linux administration basics, since the posting names both and lists C#.
  - On-call: triage an escalation from an engineering team, write a runbook, run a blameless review.
  - Concurrency, since threads came up twice in other loops: a race between two pipeline jobs that write the same file or state, and how a lock (such as Terraform state locking) prevents it [inferred, weak].
- Follow-up depth: whiteboard work on thread safety in an embedded loop ([20]) and pseudo-code for each graph question in a 2025 loop ([11]); otherwise shallow, with questions described as standard ([23]) or basic and simple ([14]). No Alarm.com report describes a chain of why or what if follow-ups [candidate reports only].
- A strong answer shows:
  - Depth where you have it: Terraform infrastructure as code, Kubernetes clusters with Helm-deployed services, Azure architecture, Crossplane, GitHub Actions and Bash ([17]).
  - A calm order of checks for a failed deployment: pipeline logs, kubectl describe and events, then a rollback.
  - Honest mapping for the tools you lack: ArgoCD pulls the desired state from Git into the cluster; a Jenkinsfile is a pipeline written as code, like a GitHub Actions workflow.
  - If a quality engineer asks how to test a device: tie it to the pipeline, which test runs at which stage, and how a firmware or app release reaches devices in stages [inferred from the quality engineer reports].

### Take-home (Less important)
- Not reported, and the research could not confirm whether the DevOps loop includes one: no reports either way. Ask the recruiter.
- Follow-up depth: not reported.

### Panel or final round (More important)
- Changed 2026-12-23 from Less to More important: a Software Engineer II loop of four rounds (an introduction to the role, a technical interview, an onsite on higher-level topics) ended with behavioral questions from some company directors, on culture fit and leadership potential (the page shows both March 2024 and May 2025; [12]), and a web development loop also ended with a behavioral interview ([20]) [candidate reports only]. The last round tests something the earlier ones do not.
- Added 2026-12-23 (review) [candidate reports only, dates not shown]: one process ended with a video interview with a director, on your resume and behavioral questions; another had a 3-hour virtual panel with the team and a director after a manager interview ([25]).
- Also reported [candidate reports only]: a final round with one easy to medium coding problem, then a discussion of embedded systems concepts (the search summary did not tie it to one review or date; [18]); online interviews with team members, then an onsite day (software engineer, Tysons, 2024 or 2025; [11]); for an intern, a behavioral then an easy to medium technical interview, 45 minutes each, 3 weeks in all (2024; [10]).
- Likely questions [inferred from JD]: a production incident you drove to resolution, and a time you helped another team fix their pipeline.
- Follow-up depth: code, then a discussion of concepts, in one final round ([18]); not reported for the directors' behavioral rounds.
- A strong answer shows: one story about leading without authority, such as the [Community] Aden/Hive story, and one about a hard call you made, from real work only [inferred from the director round reports].

## Values and the behavioral round (More important)

- Alarm.com's postings name "Keep It Fun" as a core value, described as a strong sense of community, and say employees work in the office 4 days a week (as of 2026-12-22; [1]).
- The careers page uses three themes (solve problems that matter, make your mark, grow with the best), a people-first culture, and the Alarm.com Impactful Manager Program (AIM) for leaders; it lists no formal values and no hiring steps (as of 2026-12-23; [3]).
- What the round looks for: the posting stresses clear communication with engineers outside the DevOps organization and fixing production problems with limited direction ([1]). Expect behavioral questions on a production incident you drove to resolution and on helping another team [inferred from JD]. Reports describe mostly resume and behavioral questions plus a project discussion, with no fixed framework named ([14]); one loop's last round was behavioral questions from some company directors on culture fit and leadership potential ([12]); a reported behavioral question is a time you disagreed with the direction your team was taking a project, and how you resolved it (senior software engineer, date not shown; [15]) [candidate reports only].
- Stories to have ready (headings from story-bank.md):
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: finding a root cause with limited direction.
  - [Capacity] Platform capacity at Volvo Cars: running Kubernetes for other teams.
  - [Community] Guiding the Aden/Hive open-source project: CI/CD standards and reviews for engineers outside your team.
  - [Automation] Validation automation at Stampin' Up!: cutting manual toil.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: a cloud platform for connected properties (security, video, access control, automation, energy management) for homes, multifamily buildings, small businesses, large commercial sites and energy markets, sold mainly through service provider partners who resell it and pay monthly fees. More than 170 million connected devices and 365 billion data points processed in 2025. 2,058 full-time staff, 1,150 of them (about 56%) in research and development; headquarters in Tysons, Virginia; two redundant network operations centers, in Phoenix and Ashburn, each able to run the full platform (as of 2025-12-31; [4]). Traded on Nasdaq as ALRM (as of 2026-12-22; [1]).
- (More important) The team: the Tooling Team, part of the DevOps organization, supports CI/CD and platform tooling across Alarm.com engineering. The job is build and release work: pipelines, deployments and the infrastructure behind them, with Engineering, Quality Engineering, Operations and Release Management. It asks 3 to 5 years; base $90,000 to $135,000; posted 2026-12-02 (as of 2026-12-22; [1]). A second opening with the same text, JR106154, was posted 2026-10-19 ([2]). Team size and leaders: none found (as of 2026-12-23).
- (More important) Recent news, 2025 and 2026:
  - Q3 2026 (released 2026-11-05): SaaS and license revenue $191.2M, up 9.0%; total revenue $279.4M, up 9.0%; 2026 guidance raised to SaaS and license revenue of $756.1M to $756.3M ([5]).
  - Acquisitions: 81% of CHeKT on 2025-02-10; through EnergyHub, Bridge to Renewables (2025-08-15) and the assets of Resideo Grid Services (2025-11-21) ([4]). CellGate (cellular gate access and video intercoms) on 2026-10-30 for $61.7M cash at closing; it will run on its own, like OpenEye and CHeKT, with platform links planned later, and is expected to add $15M to $20M of SaaS and license revenue in 2027 ([6], the price seen in a search summary of the 10-Q; the deal is confirmed in [5]).
  - Products in Q3 2026: a battery video doorbell, two indoor cameras and AI Video Clip Summaries ([5]).
  - Leadership: CEO Steve Trundle bought shares on 2025-11-18 ([8], search summary only); the longtime CFO announced in February 2025 that he would retire on 2025-06-02 ([7]), and the board promoted an internal finance leader to CFO, effective 2025-03-14 ([26]). No CEO change found. Corrected on 2026-12-23 (review): this bullet named the new CFO, which this public card does not do for staff below the CEO, and cited [7] for the appointment, which [7] does not report.
  - Layoffs: none found for 2025 or 2026; a tracker lists one employee-reported layoff in October 2024 ([9], search summary only).
- (Less important) For "why us": acquired businesses that run on their own now may later move onto shared build and release pipelines, which is Tooling Team work [inferred from JD and the filings].

## Five questions to ask (More important)

1. The posting names both RKE2 and AKS, and the 10-K describes network operations centers in Phoenix and Ashburn. Which workloads run on self-managed RKE2 and which on AKS, and is anything moving between them? [[1]; [4]]
2. Jenkins, Bamboo and GitHub Actions are all listed. Which are live today, and is there a plan to consolidate? [[1]]
3. With ArgoCD and a separate Release Management group, who approves promotion to production, and how does that show up in Git? [[1]]
4. On-call starts after ramp-up. How long is ramp-up, how many people share the rotation, and what were the most common escalations last quarter? [[1]]
5. CellGate, OpenEye and CHeKT run on their own for now. Does the Tooling Team expect to bring their build and release work onto the shared pipelines? [[6]]

## Site topics to study for this job (More important)

Study sheet for the job family: [DevOps, SRE or platform engineer](../../site/prepare.html?job=devops)

In order of importance:
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: the core of build and release work; it includes the Jenkins, GitHub Actions and GitOps (Argo CD) topics.
- More important: [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: debugging a failed rollout.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: RKE2 and AKS clusters; it includes Helm and node drains.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`: state, plan and apply in CI, drift.
- More important: [Release strategies and rollback](../../site/subject.html?id=release) `release`: deployments and the way back.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: Grafana dashboards and alerts.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: Bash or PowerShell scripting, and the likely test.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: troubleshooting escalations with limited direction.
- More important: [Linux in short](../../site/subject.html?id=linux-short) `linux-short`: Windows Server or Linux administration is required, and Alarm.com engineering loops report Linux questions.
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: the posting asks for a programming language, HackerRank tests appear in Alarm.com engineering loops, and one 2024 technical interview held a coding problem from each of two interviewers ([18]).
- More important: [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: HackerRank is the test platform named in Alarm.com engineering reports from 2019 to 2025 ([10], [13]).
- More important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: ask which test this team sends and its rules; one reported test ran 90 minutes ([10]).
- More important: [What happens when you open a website](../../site/subject.html?id=open) `open`: a 2024 Alarm.com technical interview, probably for a device engineer intern, asked how the internet works ([18]).
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: engineering loops end with a behavioral round, held by directors in two reports ([12], [20], [25]).
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: Alarm.com reports describe a call or interview with the hiring manager before the final rounds ([25]); walk through one pipeline you built in depth and say why the Tooling Team.
- More important: [Docker](../../site/subject.html?id=docker) `docker`: containers in build and release environments.
- More important: [Azure operations](../../site/subject.html?id=azure) `azure`: Azure and AKS are named; its Azure topic covers AKS, ACR and Azure Pipelines.
- More important: [Operating system basics](../../site/subject.html?id=os) `os`: Windows Server and PowerShell are named, with a topic on them for a Linux person; it also covers threads and race conditions, which came up in Alarm.com intern and embedded loops ([21], [20]).
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: the on-call rotation.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: a recent Alarm.com phone screen asked how you use AI ([19]); the posting does not name AI.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to answer about Jenkins, Bamboo, ArgoCD, RKE2 and Grafana, which the posting names and your CV does not; its worked examples are support and sales tools, not build tools.
- Less important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`: blameless reviews.
- Less important: [Git](../../site/subject.html?id=git) `git`: GitOps starts with Git; the GitOps topics themselves are in `pipeline`.
- Less important: [Why did you build it that way?](../../site/subject.html?id=why-that) `why-that`: defending tool choices.
- Less important: [Inside Linux: signals, open files and tracing](../../site/subject.html?id=linux-inside) `linux-inside`: the posting asks for Linux administration and troubleshooting, which `linux-short` covers first; no Alarm.com report goes down to signals, file descriptors or strace; no reports either way.
- Less important: [Infrastructure design for SRE rounds](../../site/subject.html?id=design-infra) `design-infra`: the posting asks you to design pipelines, not systems; a 2024 onsite covered higher-level topics ([12]), but no report names an infrastructure design prompt.
- Less important: [DevOps and platform interviews, round by round](../../site/subject.html?id=rounds-devops) `rounds-devops`: how these loops run elsewhere.
- Less important: [CloudFormation and CDK](../../site/subject.html?id=cfn) `cfn`: the posting names Terraform for infrastructure as code and Azure or AWS as clouds, not CloudFormation; no reports either way.
- Less important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: for "why us": its practice question written for a DevOps engineer works out that 68% of Alarm.com's Q3 2026 revenue was SaaS and license revenue, so an outage or a bad release reaches many dealers' customers at once. The posting names no security industry topic; no reports either way.

Missing from the site:
- RKE2, Rancher's Kubernetes that you run yourself, next to AKS: who runs the control plane, upgrades and etcd backups on RKE2. The site covers AKS in its Azure topic but never names RKE2 or Rancher; `worktools` gives only the way to answer about a tool you have not used.
- Atlassian Bamboo: build plans, stages and deployment projects. The posting lists it next to Jenkins and GitHub Actions; `pipeline` teaches those two and its terms cover GitLab CI, but no page covers Bamboo, and `worktools` does not cover build tools.
- .NET builds on Windows build agents (dotnet build or MSBuild, NuGet packages), if their builds are .NET, as the C#, PowerShell and Windows Server lines suggest [inferred from JD]. The site's Windows topic covers PowerShell commands and service checks, not builds.
- Test design for a connected device: how you would test a smart door lock or a video doorbell (normal use, battery and network loss, a firmware update, security), asked in Alarm.com quality engineer loops ([22]) [candidate reports only]; the Tooling Team works with Quality Engineering ([1]). `pipeline` covers the test stages of a pipeline, and no page covers test design for a product.

## Gaps and how to answer them (Less important)

- CI/CD with Jenkins or Bamboo, and no dedicated build and release role ([17]): "I have built pipelines in GitHub Actions and set CI/CD best practices for an open-source project. Jenkins and Bamboo are new to me; stages, agents, artifacts and credentials carry over."
- ArgoCD, GitOps and RKE2 are missing ([17]): "I have deployed with Helm and Terraform, not ArgoCD. I would learn your ArgoCD setup and how promotion works here first."
- Grafana is partial ([17]): you set up logging and metrics on Kubernetes, but Grafana is not named in the CV. Say exactly that.
- Windows Server and PowerShell are partial or missing ([17]): Linux and Bash are in the CV, Windows Server is not. Say so, and say how you would learn the Windows side.
- On-call after ramp-up (a risk in the evaluation; [17]): decide before the screen how you feel about it, and ask how the rotation works (question 4).
- Office 4 days a week in Tysons: the form asks you to agree to it. Give the same answer you gave on the form (see the tracker note), and keep it the same in every round.

## Sources (Can skip)

1. Alarm.com on Greenhouse, "DevOps Engineer" (JR106244), https://job-boards.greenhouse.io/alarmcom/jobs/8936184002, posted 2026-12-02, fetched 2026-12-22 (saved copy: career-data/jds/110-2026-12-22_alarmcom_devops-engineer.md). Employer page.
2. Alarm.com on Greenhouse, "DevOps Engineer" (JR106154, the second opening), https://job-boards.greenhouse.io/alarmcom/jobs/8828043002, posted 2026-10-19, fetched 2026-12-22. Employer page.
3. Alarm.com, careers page, https://www.alarm.com/about/careers.aspx, read 2026-12-23. Employer page.
4. Alarm.com, Form 10-K for FY2025, SEC, https://www.sec.gov/Archives/edgar/data/1459200/000145920026000005/alrm-20251231.htm, filed February 2026, read 2026-12-23 (first 200,000 characters). Employer filing.
5. Alarm.com, Q3 2026 earnings release (8-K exhibit 99.1), SEC, https://www.sec.gov/Archives/edgar/data/0001459200/000145920026000018/ex991earningsreleaseseptem.htm, released 2026-11-05, read 2026-12-23. Employer filing.
6. Alarm.com, Form 10-Q for Q3 2026 (CellGate terms), SEC, https://www.sec.gov/Archives/edgar/data/0001459200/000145920026000019/alrm-20260930.htm, filed November 2026, seen 2026-12-23 as a search summary only (the fetched text held no deal terms); also SecurityInfoWatch, "Alarm.com Reports 9% Revenue Growth, Acquires CellGate", https://www.securityinfowatch.com/alarms-monitoring/news/55417602/alarmcom-alarmcom-reports-9-revenue-growth-acquires-cellgate, 2026-11-09, read 2026-12-23 (CellGate will operate independently like OpenEye and CHeKT, with later platform integrations, and $15M to $20M of SaaS and license revenue expected in 2027). Employer filing and news.
7. Security Systems News, "Longtime Alarm.com CFO to retire", https://securitysystemsnews.com/article/longtime-alarm-com-cfo-to-retire, updated 2025-02-26, read 2026-12-23 (retirement effective 2025-06-02; it names no successor). News.
8. InsiderTrades, Alarm.com CEO share purchase, https://www.insidertrades.com/alerts/nasdaq-alrm-insider-buying-and-selling-2025-11-21, 2025-11-21, seen 2026-12-23 as a search summary only. News.
9. TrueUp, Alarm.com company page (layoff tracker), https://api.trueup.io/co/alarm-com, undated, seen 2026-12-23 as a search summary only. Aggregator.
10. Glassdoor, "Alarm.com Interview Questions", https://www.glassdoor.com/Interview/Alarm-com-Interview-Questions-E268820.htm, page said "Updated Dec 9, 2026", seen 2026-12-23 as search summaries only (sign-in wall). Candidate reports (summary figures).
11. Glassdoor, review RVW90918791 (Build and Release Engineer, September 2024; the researcher also saw snippets of a 2024 or 2025 software engineer onsite report and a 2025 graph traversal report under the same address), https://www.glassdoor.com/Interview/Alarm-com-Interview-E268820-RVW90918791.htm, seen 2026-12-23 as a search summary only. Candidate report.
12. Glassdoor, "Alarm.com Software Engineer II Interview Questions", https://www.glassdoor.co.nz/Interview/Alarm-com-Software-Engineer-II-Interview-Questions-EI_IE268820.0,9_KO10,30.htm, seen 2026-12-23 as a search summary only; a second search the same day showed a loop of four rounds ending with a director's behavioral interview, and a review search that day showed it as a Software Engineer II review whose last round was behavioral questions from some company directors, dated March 2024 in one place and May 2025 in another. Candidate reports.
13. Glassdoor, "Alarm.com Device Engineer Interview Questions", https://www.glassdoor.co.in/Interview/Alarm-com-Device-Engineer-Interview-Questions-EI_IE268820.0,9_KO10,25.htm, seen 2026-12-23 as a search summary only; the second search added a March 2020 screen with behavioral and high-level technical questions. Candidate reports.
14. Glassdoor, review RVW103347721 (Software Engineer, March 2026), https://www.glassdoor.ie/Interview/Alarm-com-Interview-E268820-RVW103347721.htm, seen 2026-12-23 as a search summary only. Candidate report.
15. Glassdoor, "Alarm.com Senior Software Engineer Interview Questions", https://www.glassdoor.co.in/Interview/Alarm-com-Senior-Software-Engineer-Interview-Questions-EI_IE268820.0,9_KO10,34.htm, seen 2026-12-23 as a search summary only. Candidate reports.
16. Indeed, "Alarm.com interviews", https://www.indeed.com/cmp/Alarm.com/interviews, HTTP 403 on 2026-12-23, seen as search summaries only; a review search the same day showed difficulty medium from 36 interviews, about two weeks from 29, and a favorable experience, 7 of 10, from 26: three counts for three measures, not one count that moves. Candidate report summary.
17. Evaluation report 110, https://github.com/austin931114/job-search/blob/main/career-data/reports/110-alarmcom-2026-12-22.md, 2026-12-22. Local file.
18. Glassdoor, review RVW87109821 (Tysons; the second pass read it as a May 2024 phone screen; review searches on 2026-12-23 showed its text as a March 2024 interview with how the internet works, embedded systems, a resume review and one coding problem from each of two interviewers, the first in C++, and one summary called it a 45-minute back-to-back technical interview for a device engineer intern), https://www.glassdoor.ca/Interview/Alarm-com-Interview-E268820-RVW87109821.htm, seen 2026-12-23 as search summaries only. Candidate report.
19. Glassdoor, review RVW98128571 (role and date not shown, probably 2025 by its review number; a phone screen with a question on how you use AI), https://www.glassdoor.ca/Interview/Alarm-com-Interview-E268820-RVW98128571.htm, seen 2026-12-23 as a search summary only. Candidate report.
20. Glassdoor, "Alarm.com Embedded Software Engineer Interview Questions" (online coding at LeetCode easy to medium level; a web development loop; whiteboard questions on thread safety; a warning about offers below the posted range; dates not shown), https://www.glassdoor.ca/Interview/Alarm-com-Embedded-Software-Engineer-Interview-Questions-EI_IE268820.0,9_KO10,36.htm, seen 2026-12-23 as a search summary only. Candidate reports.
21. Glassdoor, "Alarm.com Software Engineering Intern Interview Questions" (May 2024), https://www.glassdoor.co.in/Interview/Alarm-com-Software-Engineering-Intern-Interview-Questions-EI_IE268820.0,9_KO10,37.htm, seen 2026-12-23 as a search summary only; it may be the same 2024 intern loop as in [10]. Candidate reports.
22. Glassdoor, review RVW95352801 (quality engineer reports, Tysons, dates not shown), https://www.glassdoor.com.au/Interview/Alarm-com-Interview-E268820-RVW95352801.htm, seen 2026-12-23 as a search summary only. Candidate reports.
23. Glassdoor, review RVW103321679 (Software Engineer, Tysons, in person, date not shown), https://www.glassdoor.ie/Interview/Alarm-com-Interview-E268820-RVW103321679.htm, seen 2026-12-23 as a search summary only. Candidate report.
24. Glassdoor, review RVW30302472 (device engineer, 2019 or 2020: three stages and a full-day onsite; a recruiter call after each interview; a riddle in one brief interview), https://www.glassdoor.ca/Interview/Alarm-com-Interview-E268820-RVW30302472.htm, seen 2026-12-23 as a search summary only (older source). Candidate reports.
25. Glassdoor, Alarm.com interview reviews seen in review searches on 2026-12-23 as search summaries only, claims not tied to one review, roles and dates mostly not shown: a 30-minute phone screen with a software engineering team lead after a HackerRank; an online test, an HR screen, a phone interview, then 3 in-person interviews back to back (software engineer); an onsite in Tysons of 5 interviews of about 30 minutes each; a final video interview with a director on the resume and behavioral questions; a 3-hour virtual panel with the team and a director after a manager interview; a hiring manager call, then an interview with the function's director. Result pages included https://www.glassdoor.ca/Interview/Alarm-com-Interview-E268820-RVW99488203.htm and https://www.glassdoor.co.uk/Interview/Alarm-com-Interview-E268820-RVW103457309.htm. Candidate reports.
26. Alarm.com, Form 8-K on the CFO appointment (board action 2025-03-13, effective 2025-03-14), SEC, https://www.sec.gov/Archives/edgar/data/1459200/000110465925025565/tm259716d1_8k.htm, dated 2025-03-19, read 2026-12-23. Employer filing.

Glassdoor summaries did not always tie a claim to one review address, so a cited Glassdoor address may be one of several pages that carried the same snippet.

Mandarin sources: on 2026-12-23, two searches with Chinese interview terms on 1point3acres, Zhihu and Xiaohongshu returned only English Glassdoor pages for Alarm.com, and 1point3acres' own search returned HTTP 403. The nickname "ADC" was not tried. None found is a fact about these searches, not proof that no post exists.
