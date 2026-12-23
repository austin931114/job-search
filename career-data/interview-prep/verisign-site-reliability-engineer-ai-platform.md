# Interview Intel: Verisign, Site Reliability Engineer, AI Platform

**URL:** https://job-boards.greenhouse.io/verisign/jobs/8010830003
**Legitimacy:** High Confidence (report 039; the posting was still live on 2026-12-23)
**Report:** [039](../reports/039-verisign-2026-12-18.md)
**Tracker:** #39, score 3.7/5, status Applied (as of 2026-12-23); applied 2026-12-18 (batch 1)
**Researched:** 2026-12-23
**Sources:** 93 Glassdoor interview reports (all read in full on 2026-12-23, posted 2010 to 2026, none for SRE), 2 Blind posts (2021), 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (two searches, none found), 0 other candidate reports (the Taro page copies a 2015 Glassdoor report), 11 employer pages, 10 news and other (95 candidate reports in all, 10 posted in 2025 or 2026, none for SRE or platform jobs). Not reachable: Reddit, Indeed.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: none of 93 Glassdoor reports is for an SRE or platform job; the steps come from software, data, analyst and intern loops, and the questions from the posting and its sister SRE postings. No report goes past DNS basics.
**Process in one line:** recruiter or HR screen, hiring manager, one or two technical rounds with engineers (a 2026 data loop added a pull request review), a director, then checks after the offer; 3 to 5 conversations over about 1 to 2 months, against Glassdoor's average of 20 days [candidate reports only].
**Study first:** [Kubernetes: how it works](../../site/subject.html?id=k8s), [Linux in short](../../site/subject.html?id=linux-short), [Terraform](../../site/subject.html?id=terraform), [DNS](../../site/subject.html?id=dns)
**Biggest risk:** Ansible is required and is not on your CV; build a small playbook before the screen.

## The 15-minute version (More important)

- What decides this job: running a new team's on-premises AI and LLM platform on Kubernetes: clusters in development, QA and production, maintenance under change management, user onboarding and access, runbooks, CI/CD, Ansible automation (required) and alert response with other teams (as of 2026-12-23; [1]). The bar is lower than the sister Kubernetes SRE posting's: 2+ years and $89,900 to $121,700 base plus bonus, against 8+ years ([1], [3]).
- No SRE report exists among Verisign's 93 Glassdoor reports, so every step is borrowed from other roles (as of 2026-12-23; [31]) [candidate reports only]. Ask the recruiter for this team's rounds; a 2015 report says the process differs by department ([23]).
- The one exercise to practice: fundamentals out loud. Reports asked how DNS or a resolver works (2016, 2020 and an intern in 2022), and a 2026 Reston security engineer got basic network security and Linux questions, ports and Kerberos among them, and advised reviewing the TCP handshake and OSI layers (as of 2026-12-23; [18], [24], [31]) [candidate reports only]. Practice: how a resolver finds an answer, from the root to the .com servers Verisign runs; then the deeper DNS chain no report shows but the employer invites: a zone transfer, a signed name that returns SERVFAIL, what breaks if a resolver misses a key rollover, how TTLs and negative caching hide a fix [inferred from JD].
- Ansible: required ([1]) and not on your CV ([2]). Before the screen, write a playbook that sets up a RHEL node (users, packages, a systemd service, an SELinux context), run it in check mode, then twice to show the second run changes nothing. Answer: "Not at work yet. I ran Kubernetes with Helm at Volvo Cars and wrote Terraform on Azure, and I built this playbook to learn Ansible."
- No citizenship, clearance or export-control wording appears in any of Verisign's 19 postings; checks come after an offer: references, criminal record and other background checks, and a credit check where the role needs it (as of 2026-12-23; [6], [7]).
- Hybrid in Reston: the form requires living within 70 driving miles (as of 2026-12-23; [1]), and the 10-K says most staff are in the office at least two days a week (as of 2026-02-05; [10]). On-call: both Kubernetes SRE postings (Reston and Switzerland) name a 24x7 tier 2/3 rotation; this one names only alert response (as of 2026-12-23; [1], [3], [4]). Ask.
- Timed coding: no reports either way for SRE; software, intern and campus loops from 2024 to 2026 used easy to medium LeetCode-style problems, and a 2026 data engineer loop added a pull request review for production readiness (as of 2026-12-23; [20], [21], [31]) [candidate reports only]. Do one light session.

## Interview steps, in order (More important)

Typical: 3 to 5 conversations over about 1 to 2 months for experienced hires (30 days for a 2024 software engineer, 60 days for a 2026 data engineer and a 2016 DDoS engineer); a 2024 university hire took about 3 months; Glassdoor's average across 93 reports is 20 days (as of 2026-12-23; [19], [20], [22], [31]) [candidate reports only]. Verisign publishes no hiring steps (as of 2026-12-23; [9]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or HR screen | Call | Recruiter | Office days, the 70-mile rule, pay, Ansible, why Verisign | Analyst 2025 [21]; posting [1] |
| 2 | Hiring manager | Online (software engineer, interviewed July 2024) | Hiring manager | Platform work, onboarding, runbooks, change windows | [19] |
| 3 | Technical, 1 or 2 rounds | Video or onsite | Engineers | Linux, Kubernetes, Ansible, networking, DNS; light coding or a pull request review possible | DNS basics, 2022 [18]; an hour of networking, 2016 [22]; a pull request review, 2026 [31] |
| 4 | Director | Not reported | A director | Technical and behavioral mix, projects, judgment | 2024 [19]; 2016 [22] |
| 5 | After the offer | Checks | None | References, criminal record, background, credit if required | Privacy notice [7] |

## What each round tests, and how to prepare (More important)

### Recruiter or HR screen (More important)
- Reported: a 2025 analyst loop opened with a recruiter screen; wording not reported ([21]) [candidate reports only]. Follow-up depth: not reported.
- What they probe [inferred from JD]: office days and the 70-mile rule; how much Ansible you have; why Verisign; pay. Ask for their range first and give a number inside the posted $89,900 to $121,700 (as of 2026-12-23; [1]).
- The form asks required yes or no disclosure questions (past US government work; ties to a non-US government official or a state-owned company) and does not say how answers are used (as of 2026-12-23; [1]). They read like conflict-of-interest screening, not eligibility rules [inference]; if asked, answer plainly.

### Hiring manager (More important)
- Reported: a software engineer loop (interviewed July 2024, posted 2025) began with an online hiring manager interview; wording not reported ([19]) [candidate reports only]. A 2014 report describes being drilled on the architecture of your most complex system (older; [24]) [candidate reports only]. Follow-up depth: why this design, then what broke, then how you knew, then what you would change [inferred from those reports].
- Likely questions [inferred from JD]: walk through the Kubernetes platform you ran; onboard a new engineer to an internal AI platform and remove access when they leave; what goes into a runbook; how you work inside change windows; how you report risks.
- Stories: [Capacity] Platform capacity at Volvo Cars (the system to be drilled on); [Automation] Validation automation at Stampin' Up! (50% less validation time); [Deployment] Cancer-detection model on AWS.

### Technical rounds (More important)
- Reported: how DNS works (intern, interviewed 2022; [18]); how a resolver works (2016; [24]) and how name resolution works (2020; [31]); about an hour of networking questions, BGP among them, from a senior engineer (DDoS engineer, 2016, older; [22]); a coding round, then a pull request review for tests, design patterns and passwords in plain text (data engineer, Fribourg, 2026; [31]); network security and Linux basics (security engineer, Reston, 2026; [31]) [candidate reports only]. Follow-up depth past basics: not reported.
- What they probe [inferred from JD]: Linux administration and production troubleshooting; Kubernetes and containers; Ansible; source control and CI/CD; foundational networking and access controls ([1]). The sister posting's house stack: bare-metal clusters across data centers, monthly patching in change windows, GitOps, Kyverno admission policies, Prometheus, Grafana and Splunk (as of 2026-12-23; [3]).
- Likely chains [inferred from JD]:
  - "A pod asking for a GPU is stuck Pending": what the scheduler needs to see on the node; the node shows no GPUs, so check the driver, the device plugin and the node's logs; fix every node without touching each one (Ansible).
  - "Your playbook changes a file on every run": why that is a problem (idempotency); test it first (check mode, a test group); take it through the change window.
  - "A service will not start after patching": `systemctl status`, `journalctl`; SELinux denies it; roll back inside the window.
- Elsewhere, 2025 and 2026 SRE loops favored troubleshooting real incidents and reviewing a pull request over live coding ([28]).
- Timed algorithm test: no reports either way for SRE. Software and intern loops: an easy round, then an easy to medium round (2024; [20]); a resume-based technical round, then harder technical rounds (intern, 2025; [21]); general AI questions, then easy to medium problems in 30 minutes (intern, 2026; [31]); Codility, three problems in 90 minutes (2015, older; [26]) (format only) [candidate reports only]. The posting desires Python or Bash ([1]).

### Director (Less important)
- Reported: the 2024 software loop and the 2016 DDoS engineer loop ended with a director; the older one mixed technical and behavioral questions ([19], [22]) [candidate reports only]. An April 2021 Blind thread is titled as a system design final (role not shown; [25]). Follow-up depth: not reported.
- Prepare: ownership and judgment stories, and a light design question, such as rolling a change across a fleet.

## Values and the behavioral round (Less important)

- Four values on the mission page (checked 2026-12-23; [8]): stewards of the internet and of the company; passion for technology and continuous improvement; respect and integrity; responsibility and a higher standard. The posting calls the role hands-on platform operations built on dependable execution, automation and continuous improvement ([1]).
- How it is scored: not published; an older director round mixed behavioral and technical questions ([22]) [candidate reports only].
- Story map: Stewardship and responsibility, a change you rolled back or a mistake you owned (the story bank still needs an own-mistake story; [29]); Improvement, [Automation] Validation automation at Stampin' Up!; Integrity, saying plainly that Ansible is new and showing the playbook; Higher standard, [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301).
- Mood: 2025 employee reviews complain about leadership and morale ([27]); Blind rates Verisign 3.7 of 5 (as of 2026-12-23; [25]). Expect "why Verisign"; mission and stability (average tenure about 11 years, as of 2026-02-05; [10]) are honest answers.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: .com and .net registry services, sold through registrars; it is the Root Zone Maintainer under an ICANN agreement that runs to 2032, and operates two of the 13 root server letters, A and J (as of 2026-02-05; [10], [13], [16]); the 13 letters run 2,060 instances worldwide (as of 2026-12-23; [16]). Verisign is the root zone signing key (ZSK) operator and ICANN the key signing key (KSK) operator (practice statement of July 2024; [14]); the new root KSK, KSK-2024, began signing on 2026-10-11, and ICANN reported the rollover completed as planned (as of 2026-10-15; [15]).
- (More important) The team: new; it establishes and operates the company's on-premises AI and LLM platform on Kubernetes, giving engineers secure AI tooling, and works with infrastructure, security and engineering teams; size and manager not stated (as of 2026-12-23; [1]).
- (More important) Numbers: Q3 2026 revenue $443.0 million, up 5.7%; 182.5 million .com and .net names, up 6.1%; 13.1 million new registrations in the quarter (as of 2026-10-22; [11]). 2026 guidance for domain growth rose from 1.5% to 3.5% in February to 6.5% to 7.0% in October, and the company credits AI website tools (as of 2026-10-23; [2], [17]). Full year 2025: revenue $1.66 billion, net income $826 million (as of 2026-02-05; [12]).
- Leader and people: Jim Bidzos is Executive Chairman, President and CEO; 928 employees at the end of 2025, about 93% in the US (as of 2026-02-05; [10]). No layoffs found (as of 2026-12-23; [2], [25]).
- AI in the 10-K: AI sharpens attacks and DDoS, and AI compute raises costs (as of 2026-02-05; [10]); an on-premises platform fits that view [inference].
- Hiring: 19 postings, two of them the Kubernetes SRE jobs in Reston and Switzerland (as of 2026-12-23; [4], [6]); a network management posting also names a 24x7 rotation ([5]).

## Five questions to ask (More important)

1. The Kubernetes SRE posting describes bare-metal clusters with Kyverno, GitOps and monthly patching. Does the AI platform share them or run its own GPU clusters, and what serves the models? [3]
2. Both Kubernetes SRE postings name a 24x7 tier 2/3 rotation; this one names alert response only. Will this role join a rotation, at what tier, and how is it paid? [1], [3], [4]
3. The 10-K says most staff are in the office at least two days a week. Which days does this team keep? [10]
4. This is a new team. What must the platform deliver in its first six months, who are its first users, and how will you know it works? [1] [inferred from JD]
5. Where does Ansible sit next to GitOps here (node builds, GPU drivers, RHEL settings), and how much is expected on day one? [1], [3]

Spare: what data may go into the platform, and how are models vetted before they run? [10]

## Site topics to study for this job (More important)

Study sheet for the job family: [DevOps, SRE or platform engineer](../../site/prepare.html?job=devops)

In order of importance:
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s` (RBAC) and [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad` (it has a pod Pending on a GPU request).
- More important: [Linux in short](../../site/subject.html?id=linux-short) `linux-short`, [Processes, users and permissions](../../site/subject.html?id=process) `process` (SELinux), [Boot, services and user data](../../site/subject.html?id=boot) `boot` (systemctl, journalctl, dnf), plus `disk`, `load`, `linux-logs` and `linux-net`: the posting requires Linux administration and desires RHEL.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`: it holds the site's Ansible topic. The site tags Ansible Less important overall; for this job it is More important.
- More important: [DNS](../../site/subject.html?id=dns) `dns`, with its section on DNS at a company that runs DNS (zone transfers, DNSSEC, anycast). That section names Verisign but predates the 2026 KSK rollover ([30]).
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`, [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`, [Lead an incident](../../site/subject.html?id=incident) `incident` and [After the incident](../../site/subject.html?id=postmortem) `postmortem`: alert response and problem isolation.
- More important: `pipeline` and `git` (CI/CD, GitOps); `rounds-devops`; `project` and `stories` (the architecture drill, the director).
- More important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: Verisign's line for "What do you know about our industry?": a registry paid a fee for each .com and .net name registered or renewed, 182.5 million names in Q3 2026, its renewal rate, and .web (added to the site 2026-12-23).
- Less important: `net-short`, `tcp`, `tls`, `lb`, `firewalls`, `net-tools` (foundational networking); `docker`; `release`; `design-infra` (rolling a change across a fleet); `iam` and `signin` (least privilege; both lean on AWS and web apps); `aicost` (what the platform's users weigh).
- Less important: `hw` and `hw-diag` (bare-metal servers, GPU hosts; no reports either way); `pm-risk` (change control, for projects); `explain` (onboarding engineers); `scripts`; `ai-tools`; `ready`; `why-that`; `why`; `recruiter`; `questions`; `hire-pay`; `aws-core` (lowest; a 2017 systems engineer report asked AWS security questions, [24]).
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way for SRE; one light session.
- Can skip: none with evidence. No report shows a Verisign SRE round that leaves a topic out; subjects the posting does not name are left off.

Missing from the site:
- Serving LLMs on your own hardware: device plugins, model storage for many teams, quotas per team. The site now has inference servers ("How a language model works" in `ml`: prefill, decode, the KV cache, batching and vLLM's settings), and two cases in `k8s-bad`: "The GPU job that nobody picks up" (a GPU node's taint, and a Pod asking for nvidia.com/gpu) and "The model server never finishes starting" (a model file loaded over the network).
- Change management for platform work: `it-desk` now covers change windows, approvals and a rollback plan, for IT desk changes ("Tickets, priorities and changes"); patch cycles, and the same steps for a platform, are still missing ([3]).
- Bare-metal Kubernetes upkeep: `k8s` now has version upgrades ("Drains, upgrades and disruption budgets") and when to restore etcd from a snapshot (a follow-up in "Pods, Deployments and what happens after apply"); certificate rotation and admission policies such as Kyverno are still missing ([3]).
- Access lifecycle for an internal platform: onboarding, access reviews, offboarding ([1]). The site has onboarding and offboarding only for company apps with single sign-on, in the case "Five thousand people, one sign-in" (`design-access`), and `ind-sec` only names access reviews as audit evidence.
- Reviewing a pull request for production readiness (tests, design, secrets), which a 2026 Verisign data engineer loop used ([31]).
- Registry and root zone primer: registry versus registrar (the site covers registrars only as where name servers are set, and `ind-sec` the registry's fee for each name), the root zone maintainer, KSK and ZSK, and the 2026 KSK rollover ([14], [15]).

## Gaps and how to answer them (Less important)

- RHEL administration: report 039 found Linux only as listed skills and Kubernetes work ([2]). Practice on a RHEL-compatible machine: `systemctl`, `journalctl`, `dnf`, SELinux contexts.
- GPUs and model serving: cite your self-hosted Qwen work; say how GPUs reach pods (a device plugin) and admit what you have not run.
- Change management: without a change-window story, describe how you would plan one: ticket, window, rollback plan, check after.

## Sources (Can skip)

All read 2026-12-23 unless stated; Glassdoor reports were read in full from the list pages ([31]).

1. Verisign (Greenhouse), "Site Reliability Engineer - AI Platform", Req ID 7889, https://job-boards.greenhouse.io/verisign/jobs/8010830003, and its API record with the form, https://boards-api.greenhouse.io/v1/boards/verisign/jobs/8010830003?questions=true; first published 2026-10-27, updated 2026-11-30. employer page
2. Repository file: career-data/reports/039-verisign-2026-12-18.md (evaluation report, 2026-12-18). other
3. Verisign (Greenhouse), "Site Reliability Engineer - Kubernetes", Reston, https://job-boards.greenhouse.io/verisign/jobs/8215249003, updated 2026-12-09. employer page
4. Verisign (Greenhouse), "Site Reliability Engineer - Kubernetes", Switzerland, https://job-boards.greenhouse.io/verisign/jobs/8235764003, updated 2026-12-16. employer page
5. Verisign (Greenhouse), "Network Management Systems Engineer", https://job-boards.greenhouse.io/verisign/jobs/8235837003. employer page
6. Verisign, Greenhouse job list with full text (19 jobs), https://boards-api.greenhouse.io/v1/boards/verisign/jobs?content=true. employer page
7. Verisign, privacy notice for job applicants (effective 2025-06-05), https://www.verisign.com/legal-center/privacy/privacy-job-applicants/. employer page
8. Verisign, Mission and values, https://www.verisign.com/about-us/mission-values/. employer page
9. Verisign, Careers, https://www.verisign.com/careers. employer page
10. Verisign, Form 10-K for 2025, filed 2026-02-05, https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm. employer page
11. Verisign, Q3 2026 earnings release, https://www.sec.gov/Archives/edgar/data/1014473/000101447326000038/q32026earningsrelease.htm, 2026-10-22. employer page
12. Verisign, Q4 2025 earnings release, https://www.sec.gov/Archives/edgar/data/1014473/000101447326000005/q42025earningsrelease.htm, 2026-02-05. employer page
13. IANA, .com record, https://www.iana.org/domains/root/db/com.html. other
14. IANA, DNSSEC practice statement for the root ZSK operator, version 2.2 (search summary), https://iana.org/dnssec/procedures/zsk-operator/dps-zsk-operator-v2.2.pdf. other
15. ICANN, root KSK rollover, https://www.icann.org/resources/pages/ksk-rollover. other
16. Root server operators, https://root-servers.org/. other
17. webhosting.today, Verisign's Q3 2026 results, https://webhosting.today/2026/10/23/verisign-record-13-1-million-new-com-and-net-names-as-growth-speeds-up/, 2026-10-23. news
18. Glassdoor, Software Engineer Intern, Reston, interviewed April 2022, posted 2024-12-19 (two rounds, a background check, how DNS works), https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm. candidate report
19. Glassdoor, Software Engineer, Herndon, interviewed July 2024, posted 2025-07-29, https://www.glassdoor.com/Interview/Verisign-Interview-E7492-RVW99024283.htm. candidate report
20. Glassdoor, Software Engineer, 2024, Reston, https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW92655012.htm. candidate report
21. Glassdoor, 2025 and 2026 reports: analyst, May 2025, https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW97727509.htm; interns, January and April 2025, RVW95098989 and RVW96889067; campus interns, 2026, RVW102074744 and RVW103225689. candidate report
22. Glassdoor, DDoS Engineer, networking-heavy loop, posted 2016-09-03, https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW11788176.htm. candidate report
23. Glassdoor, Verisign Reston interviews, https://www.glassdoor.sg/Interview/Verisign-Reston-Interview-Questions-EI_IE7492.0,8_IL.9,15_IC1130404.htm. candidate report
24. Glassdoor, older reports (systems engineer, 2017), https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW16695832.htm; the architecture drill, 2014, RVW5193795; the resolver question, 2016, RVW12785632; and the Software Developer page, https://www.glassdoor.com/Interview/Verisign-Software-Developer-Interview-Questions-EI_IE7492.0,8_KO9,27.htm. candidate report
25. Blind, Verisign company page, https://www.teamblind.com/company/Verisign/. candidate report
26. Taro, Software Engineer IV, Switzerland, 2015, https://www.jointaro.com/interviews/companies/verisign/experiences/software-engineer-iv-switzerland-september-22-2015-accepted-offer-positive-7a94ec80; the same report as Glassdoor RVW8038610 (posted 2015-09-22), counted once. candidate report
27. Glassdoor, 2025 employee reviews (search summaries), https://www.glassdoor.com.hk/Reviews/Verisign-upper-management-Reviews-EI_IE7492.0,8_KH9,25.htm. other
28. Repository file: research/30-devops-interview-experiences-2026-12-22.md. other
29. Repository file: career-data/interview-prep/story-bank.md. other
30. Repository file: site/data/guide/support.js (section sup-net). other
31. Glassdoor, Verisign interview reports, all 93 read in full on 2026-12-23 (page updated 2026-10-28; average 20 days; 67.1% positive), https://www.glassdoor.com/Interview/Verisign-Interview-Questions-E7492.htm, including the 2026 reports RVW104512559 (Data Engineer, Fribourg), RVW106116843 (Sr Information Security Engineer, Reston) and RVW106132124 (Technology Intern, Reston), and the 2020 Research Engineer report RVW33882241. candidate report

Searches with no result (2026-12-23): 1point3acres "Verisign 面经" and "Verisign 面试"; Glassdoor SRE and DevOps reports; LeetCode Discuss; Indeed.
