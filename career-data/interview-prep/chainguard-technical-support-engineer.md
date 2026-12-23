# Interview Intel: Chainguard, Technical Support Engineer, AMER - East

**URL:** https://job-boards.greenhouse.io/chainguard/jobs/4728655006
**Legitimacy:** High Confidence
**Report:** [036](../reports/036-chainguard-2026-12-18.md)
**Tracker:** #36, score 3.9/5, status Applied (as of 2026-12-23); applied 2026-12-18 ([4])
**Researched:** 2026-12-23
**Sources:** about 15 Glassdoor reviews (read as search summaries: 2 for this job; the rest for other Chainguard jobs, mostly pooled and not tied to single reviews), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 0 other candidate reports, 8 employer pages, 5 news and other (about 15 candidate reports in all, at least 2 of them from 2025 or 2026); plus 4 source entries that are files in this repository
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: Chainguard publishes no interview steps, the only reports for this job are 2 Glassdoor reviews posted in 2025 (one describes a January 2024 interview), seen as search summaries, that stop before the in-depth technical round, and pooled summaries for other roles add only the general shape of the loop.
**Process in one line:** a recruiter call, a hiring manager interview (behavioral with light technical questions), a technical assessment of unreported format, then an in-depth technical interview, perhaps a senior leader at the end [candidate reports only, 2 for this job, the fuller one from a January 2024 interview]; two to six weeks across other roles; Chainguard publishes no steps.
**Study first:** [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad), [Docker](../../site/subject.html?id=docker), [Kubernetes: how it works](../../site/subject.html?id=k8s)
**Biggest risk:** a screen-out on "how many years in support?" (no support title against 3+ years asked), followed by a hands-on assessment on minimal images, so lead with an honest count and the Volvo Cars support results, and practice breaking and fixing public Chainguard images first.

## The 15-minute version (More important)

- Evidence is thin. Two Glassdoor reviews for this job, posted in March and December 2025 and read only as search summaries, describe a recruiter call, a hiring manager interview (behavioral with light technical questions) and a technical assessment, with an in-depth technical interview planned after it ([15], [16]) [candidate reports only, 2]. The steps after the recruiter call come from the December review, which dates its interview January 2024, so that loop may have changed since. Across other Chainguard roles, search summaries describe a recruiter, then the hiring manager, then a practical step (a take-home, a mock call or a technical assessment), sometimes a senior leader at the end, over two to six weeks ([19]) [candidate reports only]. The assessment's format is not reported, so ask the recruiter.
- The one skill to practice: debugging containers built on minimal images that often have no shell [inferred from JD]. Cover CrashLoopBackOff after a base image switch (a non-root user, a missing library), ImagePullBackOff (registry sign-in, pull tokens, entitlements), and `kubectl debug` with an ephemeral container.
- Biggest gaps: no support title against 3+ years supporting enterprise customers, and about 1 year 7 months of Kubernetes and Helm against 3+ years with Linux, Docker and Kubernetes (as of 2026-12-18; [3]). Honest answer: "I have no support title. I ran Kubernetes and Helm platforms and built the classifier that cut support processing time 90% at Volvo Cars, and your posting asks people who are close to apply."
- Decide your on-call answer now: the job includes an after-hours, weekend and holiday rotation (as of 2026-11-24; [1]). Ask how often it comes around. The title says AMER - East, but the posting names no time zone or working hours; its location is remote in the United States, and it was still open on 2026-12-23 ([1]).
- For "why us": Support and Engineering are one organization with one reporting chain, support engineers can read the whole codebase, and Support already makes 25% of the fixes that need engineering work ([1]).
- Both reports are negative, one about silence after the hiring manager left and one about a generic rejection after the recruiter call, so ask for a timeline at each step ([15], [16]) [candidate reports only, 2 of 2]. A Glassdoor summary says 48% of Chainguard candidates, across all roles, rate their interview positive; seen only in search text and not checked on the page ([19]).

## Interview steps, in order (More important)

Typical: not published. Together the two reports show at least 4 steps after the application ([15], [16]), and a possible values talk would make 5 [inferred from JD]; time to offer not reported; one candidate waited more than two weeks between steps (interview January 2024, review posted 2025-12-24; [15]) [candidate reports only, 2]. Across other roles the loop runs two to six weeks, and some loops end with a senior leader, which supports the possible fifth step ([19]) [candidate reports only]. No hiring page exists: the careers page, this posting and the first 10 postings in Chainguard's Greenhouse feed have no interview text (as of 2026-12-23; [5], [1], [20]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | A call; length not reported | A recruiter | Your background, basic fit | [16] candidate report |
| 2 | Hiring manager interview | Behavioral with some light technical questions | The hiring manager | How you work; basic container knowledge | [15] candidate report |
| 3 | Technical assessment | Not reported: a lab, a take-home or a quiz | Not reported | Container and Kubernetes troubleshooting [inferred from JD] | [15] candidate report |
| 4 | In-depth technical interview | Planned in one report, never held | Probably support engineers or engineering [inferred from JD] | Deeper troubleshooting | [15] candidate report |
| 5 | Values or leadership talk | Possible; not reported for this job | A senior leader, as in some loops for other roles | The four values | [inferred from JD]; [19] candidate reports (other roles) |

- In the review posted 2025-12-24, the candidate passed the hiring manager interview and the assessment and was promised the in-depth technical interview; two weeks later the hiring manager had left the company, and nothing more came. Rated average, negative, no offer. The review dates the interview January 2024, almost two years before it was posted ([15]) [candidate reports only]. Corrected on 2026-12-23 (review): this line said the interview date does not fit the post date; search summaries of 2026-12-23 show both dates on the same review (RVW101963079), so read it as a late review of a January 2024 loop.
- In the March 2025 review, a recruiter call with questions about the candidate's background ended in a generic rejection email; rated easy, negative, no offer ([16]) [candidate reports only]. A session on 2026-12-22 also counted 2 Glassdoor reports for this job family ([18]).
- Other Chainguard jobs: customer success had a peer interview with two CSMs, then the recruiter and the hiring manager, with no presentation or case and about one to two hours of talks in all; an enterprise solutions engineer was asked to explain Docker containers to a non-technical person, then to a technical one (search summaries; one 2026-12-23 summary dates the container question May 2024, the other date is not shown; [17]) [candidate reports only, 2]. Pooled summaries for solutions engineer, sales engineer and customer success jobs add questions on handling a disagreement with an account executive and on a deal you closed; one sales loop had five rounds with account research and a mock discovery call, another about four weeks with five interviews and a panel presentation; experiences were mixed, from clear communication to ghosting, rushed interviews and a hiring manager who left mid-process (dates mostly not shown; [19]) [candidate reports only].
- dataford.io says its Chainguard guide rests on 45 interview reports, with role guides for account executive, customer success engineer, marketing analytics and solutions engineer, and none for support; the page refused reads, so this is search text only ([21]) [prep-site retelling].
- The careers page describes no steps. It says recruiting email comes only from @chainguard.dev addresses, and that Chainguard never asks for money (as of 2026-12-23; [5]).

## What each round tests, and how to prepare (More important)

### Recruiter call (Less important)
- Reported: questions about your background ([16]) [candidate reports only].
- Pay: the application form had no salary question ([3]); the posted base is $100,000 to $120,000 (as of 2026-11-24; [1]).
- Ask the AMER East working hours, and how often on-call comes around and whether it is paid, as the evaluation report suggests ([3]). The posting gives no hours or time zone: AMER - East appears only in the title, the location is remote in the United States, and the job's Greenhouse offices are Remote - US and Remote - Canada (read 2026-12-23; [1]). Also ask what the technical assessment includes, since no report gives its format.
- Follow-up depth: not reported.

### Hiring manager interview (More important)
- Reported: behavioral with some light technical questions ([15]) [candidate reports only]. A search summary ties the difference between a container and an image to this job's process ([15]) [candidate reports only].
- Likely questions [inferred from JD]: owning a hard issue until it was fixed; when and how you escalate; how you rank your own queue; how you explain a fix to someone who is not technical; on-call.
- Follow-up depth: not reported for support; the one report gives only the format ([15]). The nearest signal is the solutions engineer asked to explain containers first to a non-technical person, then to a technical one ([17]) [candidate reports only].
- A strong answer explains a container and an image in two plain sentences each, then tells [Capacity] Platform capacity at Volvo Cars for Kubernetes depth and [Efficiency] Support processing time at Volvo Cars for the support side.

### Technical assessment and in-depth technical interview (More important)
- Format: not reported ([15]).
- Follow-up depth: not reported, because no report reached the in-depth round. No reports either way on its topics, so the tag follows the posting, which names every tool below.
- What the posting asks you to do: triage, investigate and reproduce complex customer issues with Chainguard Images; escalate to Engineering; keep SLAs; write up new issues and knowledge base articles; manage your own queue; send bugs and feature requests to Engineering and the sales and customer teams; explain issues to technical and non-technical people (as of 2026-11-24; [1]).
- Requirements: Linux, Docker and Kubernetes; CI/CD, GitHub, Helm and Terraform; AWS, Azure or GCP, with EKS a plus; bonus points for supply chain security, vulnerability scanning, and a KCNA or CKA certification ([1]).
- The Senior TSE, AMER - West posting lists runtime debugging: images without a shell, permissions, package management, dynamic linking and entrypoints, and asks 5+ years of support and 4+ years with Linux, containers and Kubernetes (read 2026-12-23; [10]).
- Likely scenarios [inferred from JD]:
  - A pod in CrashLoopBackOff after a switch to a Chainguard base image: no shell, a non-root user, or a missing library.
  - ImagePullBackOff: registry sign-in, pull tokens, entitlements.
  - A multi-stage build that uses the -dev variant to build and the minimal image to run.
  - `kubectl debug` with an ephemeral container, because the image has no shell.
  - Helm value overrides and Terraform.
  - Two vulnerability scanners that report different counts for one image.
  - Checking an image's signature and its SBOM.
- Late 2026 changes that will shape tickets (changelog, read 2026-12-23; [9]):
  - 2026-11-30: premium images reached Amazon ECR Public, with an active subscription checked on every pull.
  - 2026-12-08: the Chainguard Repository beta added private uploads, a temporary registry and virtual repositories; an organization owner must accept the terms with chainctl before the first push of private images to cgruser.dev.
  - 2026-12-09: end-of-life notices now come with grace periods; for example, py3-numpy 2.2 reached end of life on 2026-12-09, with grace until 2027-06-09.
  - 2026-12-09 and 2026-12-10: experimental "-theseus" image variants, for test or staging use, need a matching entitlement.
- A strong answer says the order of checks out loud, changes one thing at a time, and ends with a customer update and a knowledge base note. Practice on public Chainguard images first, and present it as practice, as the evaluation report suggests ([3]).

### Values or leadership talk (Less important)
- Not reported for this job. Some Chainguard loops for other roles end with a senior leader ([19]) [candidate reports only]. Use the four values below [inferred from JD].
- Follow-up depth: not reported; no reports either way.

## Values and the behavioral round (More important)

- The four values on the careers page (as of 2026-12-23; [5]): Customer obsessed; We do serious work without taking ourselves too seriously; Bias for intentional action (prioritize, plan, test, fail, learn and grow); Trust each other and assume good intentions. The posting words two of them a little differently ([1]).
- The company is fully remote and remote-first, with summits twice a year; the careers page refers to about 500 colleagues ([5]).
- Round style: not reported, and whether a separate values round exists is not reported.
- What the behavioral side will likely look for [inferred from JD]: calm with enterprise customers, a hard issue owned until it was fixed, a good escalation, teaching others, comfort with startup pace, and real willingness to do on-call.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: find the cause, fix it, and check the count against the source, the same habits a support ticket needs.
  - [Community] Guiding the Aden/Hive open-source project: reviewing strangers' code and setting CI/CD practice, close to reading a customer's setup.
  - [Standards] Normalized CVE database at CrowdStrike: your link to vulnerability data.
  - [Leadership] Technical lead and product owner at Proptimal: a good escalation reads like a good spec.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: hardened, low-CVE builds of open source software. At Assemble 2026 it listed container images and Libraries, OS Packages, Actions (hardened CI/CD workflows), Agent Skills for AI agents, Repository (one endpoint for all of it), Catalog Starter (free, five images of your choice), Commercial Builds for software vendors (its eight early partners include Elastic, GitLab and Grafana Labs), and The Guardener, an AI system that converts old Dockerfiles into minimal Chainguard images (as of 2026-03-17; [6]). Customers named in the posting: Anduril, Canva, Fortinet, Hewlett Packard Enterprise, OpenAI, Snap and Snowflake (as of 2026-11-24; [1]).
- (More important) The team: Support Engineering and Engineering are one organization with a single reporting chain; support engineers have full access to the code; two-week boomerang stints move people between support and engineering teams; Support makes 25% of the fixes that need engineering work; a separate technical CSM team handles setup, onboarding, renewals and access; there is an on-call rotation (as of 2026-11-24; [1]). On 2026-12-18 six support jobs were open (AMER East, Senior AMER East, Senior AMER West, Staff AMER, India, UK) among 97 jobs ([3]); on 2026-12-23 five were, with no Senior AMER East, among 87 jobs, first published from 2026-09-30 to 2026-11-24 ([20]). Other support pay: Senior TSE, AMER - West $120,000 to $150,000 (read 2026-12-23; [10]); an earlier TSE Pacific posting $95,000 to $115,000 ([14], [3]). Corrected on 2026-12-23 (review): this said the six jobs were posted at once and gave $128,000 to $140,000 for the Senior TSE; the open Senior posting says otherwise.
- (More important) News from 2025 and 2026:
  - Funding: a $356M Series D at a $3.5B valuation (April 2025; [11]) and a $280M growth round from General Catalyst's Customer Value Fund (2025-10-23; [12]); about $892M raised in all, per Tracxn (search summary; [12], [13]). The CEO is Dan Lorenc ([13]).
  - Products: a later London event added Workspaces (beta), Actions general availability, Go Libraries in early access, a GitHub App for migrating images, an MCP integration and a Compliance Dashboard (search summary; [7]); by October 2026 the changelog showed Actions and the Compliance Dashboard generally available, and .NET and Go Libraries in beta (search summary; [9]).
  - Recognition: a Leader in the 2026 Gartner Magic Quadrant for Software Supply Chain Security (report dated 2026-06-17 in search text, which also calls it the first one; Chainguard post 2026-06-18, read 2026-12-23; [8]); Fast Company Most Innovative Companies 2026; Fortune Best Workplaces in Technology 2025 and 2026 ([5]).
  - Layoffs: none reported, per TrueUp (as of 2026-12-18; [3]).
- Competitors and market context: not reported.

## Five questions to ask (More important)

1. "The posting says Support makes 25% of the fixes that need engineering work. What does a new engineer's first fix look like, and who reviews it?" [the support model; [1]]
2. "How often does AMER East on-call come around, and how are weekends and holidays shared?" [the on-call duty; [1]]
3. "The Repository beta added private uploads on December 8, and premium images reached Amazon ECR Public on November 30. Which products bring the most tickets right now?" [the changelog; [9]]
4. "The Guardener converts Dockerfiles. Does Support use it during migrations, or do customers bring its output to you?" [Assemble 2026; [6]]
5. "Which ticketing system and SLAs do you use, and where does CSM work end and Support work begin?" [the CSM team and SLAs in the posting; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: CrashLoopBackOff and ImagePullBackOff are the likely core cases.
- More important: [Docker](../../site/subject.html?id=docker) `docker`: what a container is, exit codes, multi-stage builds, and image scanning, SBOMs and signing.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: Pods, Services and Helm, the posting's daily tools.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: one change at a time, said aloud.
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: your answer to "no support title": the pull toward support, and proof that you have done some of it.
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the one reported hiring manager round for this job mixed behavioral and light technical questions ([15]) [candidate reports only, 1].
- More important: [Processes, users and permissions](../../site/subject.html?id=process) `process`: non-root users and "Permission denied" in minimal images.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: a container and an image, for two audiences.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: write-ups of new issues and knowledge base articles.
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: updates that keep customers informed and SLAs met, and ranking your own queue.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: the after-hours, weekend and holiday on-call rotation.
- More important: [ECS, ECR and EKS](../../site/subject.html?id=ecs-eks) `ecs-eks`: EKS is a plus, and premium images are now in ECR Public.
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: CI/CD and GitHub, and scanner terms such as SBOM.
- More important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: supply chain security and vulnerability scanning are the posting's bonus points: fix flaws in CISA's KEV list first rather than by CVSS score alone, what an SBOM answers, what SOC 2 proves, and how security vendors earn renewals.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`: named in the requirements.
- More important: [Consulting, scope, and feedback to the product team](../../site/subject.html?id=advise) `advise`: bugs and feature requests passed on to Engineering with evidence.
- More important: [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`: Linux is a requirement; read its logs when a container will not start.
- More important: [Inside Linux: signals, open files and tracing](../../site/subject.html?id=linux-inside) `linux-inside`: the posting asks for 3+ years of Linux; why `docker stop` waits 10 seconds when the app runs as PID 1, and strace and /proc to see which file a process looks for and cannot open.
- More important: [Git](../../site/subject.html?id=git) `git`: GitHub is named in the posting.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to answer about EKS, a vulnerability scanner or a knowledge base tool you have not used.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: frontier models are among the tools the posting names.
- Less important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`: the usual rounds, since Chainguard publishes none.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: the technical assessment's format is not reported, so ask which test it is and what its rules are; no reports either way.
- Less important: [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: an image that runs on a laptop but not in the customer's cluster is the works-only-here shape; no reports either way, and the posting does not name it.
- Less important: [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`: both reports for this job end without a clear answer or with a generic rejection ([15], [16]).
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: Chainguard sells subscriptions, and an active subscription is checked on every pull of premium images ([9]); how subscription software earns renewals and expansion; no reports either way, and the posting does not name it.

Missing from the site:
- Package management and dynamic linking in minimal images: glibc versus musl, a binary that will not start because a shared library is missing, and the -dev variants that add a shell and a package manager. The Senior TSE posting names package management and dynamic linking ([10]); `linux-inside` shows strace finding a file that a program cannot open, but no subject covers shared libraries, glibc versus musl, or the -dev variants.
- Why two vulnerability scanners report different CVE counts for one image, and how to explain the difference to a customer: a likely ticket [inferred from JD]; `docker` covers what a scan finds and what a clean scan does not prove, and `ind-sec` now covers which flaws to fix first (KEV before a CVSS score) and what an SBOM answers, but no subject explains why two scanners disagree.

## Gaps and how to answer them (Less important)

- Support work on container issues (critical, partial; [3]): the tools match; the gap is the support role itself. Before the screen, pull a few public Chainguard images, break and fix them (no shell, a non-root user, a missing library, a -dev multi-stage build), and describe it as practice, not job experience. The report also suggests a one-page case study: move a small Python app to a Chainguard image, scan both images with a free scanner, and write up what broke and how you fixed it ([3]).
- 3+ years supporting enterprise customers (high, partial; [3]): no support title; client-facing work since August 2023; at Volvo Cars you built the classifier that cut support processing time 90% and a chatbot that answers support requests. Give the honest count; `hire-fit` shows how to frame a move into a new kind of job.
- 3+ years with Linux, Docker and Kubernetes (high, partial; [3]): about 1 year 7 months of Kubernetes and Helm at Volvo Cars, plus Docker and Linux across roles. Review image pull and signature failures, `imagePullSecrets`, debugging images without a shell, and Helm value overrides.
- On-call (missing; [3]): a willingness question, not a skill gap. You decide; ask how often it comes around and whether it is paid.
- Knowledge base writing, EKS, a vulnerability scanner, CKA (not in your CV; [3]): say so plainly, then describe only practice you have done (`worktools`). Your normalized CVE database at CrowdStrike is the nearest experience; `ind-sec` covers why a KEV flaw comes before a high CVSS score.

## Sources (Can skip)

Compiled from research_notes/Employer interview cards Acquia to ELLKAY/group-4-canvas-capital-one-carrot-chainguard-chooch.md and, for sources 19 to 21, pass-2-group-4-canvas-capital-one-carrot-chainguard-chooch.md in the same folder (both researched 2026-12-23). The second pass searched 1point3acres, Zhihu and Xiaohongshu, and the open web with Mandarin terms, and found nothing on Chainguard. Glassdoor refused automated page reads (HTTP 403) on 2026-12-23, so every Glassdoor claim rests on search-result text. A claimed change in Chainguard's image signing format appeared only in search text and could not be checked, so this card leaves it out. A review on 2026-12-23 re-read the posting, the careers page, the Senior TSE, AMER - West posting, the whole Greenhouse job list, the Assemble 2026 post, the Gartner post and the changelog, and corrected the card where they disagreed.

1. Chainguard, "Technical Support Engineer, AMER - East" (Greenhouse posting, Req ID POS-002071), https://job-boards.greenhouse.io/chainguard/jobs/4728655006, first published 2026-11-24, read 2026-12-23 through the saved copy in [2] and again live through the Greenhouse API on 2026-12-23 (open; location United States - Remote; offices Remote - US and Remote - Canada; no time zone or hours named). employer page
2. Repository file: career-data/jds/036-2026-12-18_chainguard_technical-support-engineer.md (saved copy of [1], fetched 2026-12-18), read 2026-12-23.
3. Repository file: career-data/reports/036-chainguard-2026-12-18.md (evaluation report, 2026-12-18), read 2026-12-23.
4. Repository file: career-data/data/applications.md, row 36 (tracker), read 2026-12-23.
5. Chainguard, careers page, https://www.chainguard.dev/careers, read 2026-12-23. employer page
6. Chainguard blog, "Everything we announced at Chainguard Assemble 2026", https://www.chainguard.dev/unchained/everything-we-announced-at-chainguard-assemble-2026, 2026-03-17, read 2026-12-23. employer page
7. Chainguard, Assemble London 2026 announcements, https://www.chainguard.dev/assemble26-london-announcements, date not shown, search-result text only, seen 2026-12-23. employer page
8. Chainguard blog, "Chainguard is named a Leader in the 2026 Gartner Magic Quadrant for Software Supply Chain Security", https://chainguard.dev/unchained/chainguard-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-software-supply-chain-security, 2026-06-18, read 2026-12-23 (the first pass gave 2026-06-22 from search text); Gartner abstract, https://www.gartner.com/en/documents/8014069, 2026-06-17, search-result text only (HTTP 403 on a read that day); seen 2026-12-23. employer page
9. Chainguard, products changelog, https://www.chainguard.dev/docs/chainguard/changelog, read 2026-12-23 (December 2026 entries; October entries from search-result text). employer page
10. Chainguard, "Senior Technical Support Engineer, AMER - West" (Greenhouse posting), https://job-boards.greenhouse.io/chainguard/jobs/4716831006, first published 2026-09-30, read 2026-12-23 through the Greenhouse API; the first pass saw the same text only in search results for https://www.chainguard.dev/all-careers/senior-technical-support-engineer. employer page
11. SecurityWeek, "Chainguard raises hefty $356M Series D at $3.5 billion valuation", https://www.securityweek.com/chainguard-raises-hefty-356m-series-d-at-3-5-billion-valuation/amp/, April 2025, cited in the evaluation report [3]. news
12. SiliconANGLE, "Chainguard secures $280M", https://siliconangle.com/2025/10/23/chainguard-secures-280m-expand-trusted-open-source-software-platform/, 2025-10-23, search-result text only, seen 2026-12-23. news
13. GeekWire, "Chainguard lands $280M", https://www.geekwire.com/2025/chainguard-lands-280m-to-help-scale-cybersecurity-startups-open-source-software-protections/, 2025, search-result text only (the CEO is named in a photo caption), seen 2026-12-23. news
14. Built In, Chainguard "Technical Support Engineer, Pacific" posting, https://builtin.com/job/technical-support-engineer-pacific/2928805, cited in the evaluation report [3]. news and other (job board)
15. Glassdoor, Chainguard Technical Support Engineer review posted 2025-12-24, https://www.glassdoor.ca/Interview/Chainguard-Interview-E8067937-RVW101963079.htm, search-result text only, seen 2026-12-23. candidate report
16. Glassdoor, Chainguard Technical Support Engineer review from March 2025, https://www.glassdoor.co.uk/Interview/Chainguard-Interview-E8067937-RVW95797754.htm, search-result text only, seen 2026-12-23. candidate report
17. Glassdoor, Chainguard interview questions page (2 reviews for other jobs: customer success and enterprise solutions engineer), https://www.glassdoor.com.hk/Interview/Chainguard-Interview-Questions-E8067937.htm, search-result text only, dates not shown, seen 2026-12-23. candidate reports
18. Repository file: research_notes/Support infra prep verification/web-api.md (counted 2 Glassdoor reports for this job family, 2026-12-22).
19. Glassdoor, Chainguard reviews pooled from second-pass searches (15 distinct review links, 2 of them [15] and [16]), for example https://www.glassdoor.com/Interview/Chainguard-Interview-E8067937-RVW87684104.htm, https://www.glassdoor.com/Interview/Chainguard-Interview-E8067937-RVW83666030.htm and https://www.glassdoor.ie/Interview/Chainguard-Interview-E8067937-RVW103660702.htm; search-result text only, claims not tied to single reviews, dates mostly not shown, seen 2026-12-23. candidate reports
20. Chainguard job board on Greenhouse, public API, https://boards-api.greenhouse.io/v1/boards/chainguard/jobs?content=true, first 10 postings (all sales and sales engineering, updated 2026-10-26 to 2026-12-16), read 2026-12-23 (first 100,000 of 1,007,808 characters); no interview text. The plain list, https://boards-api.greenhouse.io/v1/boards/chainguard/jobs, read the same day: 87 jobs, five of them support jobs (TSE AMER - East, Senior TSE AMER - West, Senior TSE UK, Staff TSE AMER, TSE India). employer page
21. dataford.io, Chainguard interview guide, https://dataford.io/interview-guides/chainguard, search-result text only; the page refused two reads (HTTP 429) on 2026-12-23. news and other (prep site)
