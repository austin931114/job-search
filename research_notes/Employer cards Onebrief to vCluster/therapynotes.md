# TherapyNotes, Cloud Systems Engineer, Infrastructure (tracker #91): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/therapynotes-cloud-systems-engineer.md`. Inputs read: evaluation report `career-data/reports/091-therapynotes-2026-12-22.md`, JD file `career-data/jds/091-2026-12-22_therapynotes_cloud-systems-engineer-infrastructure.md`, the application draft `career-data/application-drafts/091-therapynotes-2026-12-22.md` (form question topics only), tracker row 91 (status Applied 2026-12-22, no-cap batch 2), the repo notes `research_notes/Online assessments and screening tests/employers-p-to-z.md` and `research/30-devops-interview-experiences-2026-12-22.md`.

- Posting: Workable job E280D07E6D, posted 2026-12-21, text dated 12/18/26; remote, listed under Philadelphia, PA; cannot hire people whose main work location is in AK, CA, HI, MN, MT, ND, OK, PR, DC, WA or WY (Virginia allowed); must live in the US; $110,000 to $130,000 plus annual profit sharing (as of 2026-12-22; [posting](https://apply.workable.com/j/E280D07E6D), JD file, report 091).
- Legitimacy: High Confidence (report 091, section G).

**Intel is very sparse for this employer.** No published hiring process, no candidate report read, and the company's own site renders with JavaScript that this run could not read. Most of what follows is the job description plus the DevOps and platform interview pattern at other companies, clearly marked.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
TherapyNotes publishes no hiring steps. The only known step is automated: the application required consent to verification and automated screening by Tofu Technologies, used to verify qualifications and detect fraud, plus knock-out questions on years of experience, hands-on cloud work and Kubernetes with Infrastructure as Code. After that, expect the usual platform engineering pattern (a recruiter or HR call, the hiring manager, one or two technical interviews, maybe a team panel), but no source confirms it for TherapyNotes.

### Cited Findings
- The form's required questions included: 3+ years in cloud, systems, platform, SRE, DevOps, build and release, or software engineering; hands-on experience with Azure, AWS or Google Cloud; a short text (at most 127 characters) on hands-on experience deploying and supporting Kubernetes with IaC tools; work authorization without sponsorship; living in the US; working outside the excluded states (as of 2026-12-22; `career-data/application-drafts/091-therapynotes-2026-12-22.md`, read from Workable's public form data).
- The form required acknowledging Tofu Technologies' verification and automated screening, which it calls "a mandatory condition of consideration for employment" (form text read 2026-12-23 from the [Workable form API](https://apply.workable.com/api/v1/jobs/E280D07E6D/form); earlier written here as a quote of "automated screening and fraud checks", which is a paraphrase, not the form's words).
- No test or AI rule was found on the posting or the careers page (as of 2026-12-23; `research_notes/Online assessments and screening tests/employers-p-to-z.md`, which opened [the posting](https://apply.workable.com/j/E280D07E6D) and [the careers page](https://www.therapynotes.com/careers/) on 2026-12-23).
- After hire: an "Extensive 2-week onboarding plan" and a "Comprehensive mentorship program" (as of 2026-12-18; JD file).
- The pattern at other employers for DevOps and platform jobs (not TherapyNotes): in 12 accounts from experienced candidates, all had coding of some kind, 7 an algorithm puzzle, 4 a practical script described in detail (3 more only say "scripting"), 11 a round about behavior or with the manager, 8 Linux or operating systems, 7 system design, 7 a troubleshooting problem, 5 monitoring or incidents, 4 networking, 4 containers or Kubernetes. 9 of the 12 are about Apple, Meta, Google or Bloomberg, so puzzles may be less common at a mid-size SaaS company (as of 2026-12-22; `research/30-devops-interview-experiences-2026-12-22.md`, repo research note from 19 candidate accounts).

### Inferences
- Likely loop: automated screen, a recruiter or HR call, the hiring manager (infrastructure lead), one or two technical interviews (Azure and networking, Terraform, troubleshooting, scripting), and a talk with partner teams or a panel. About 3 to 5 conversations. This is a guess from the role archetype.
- Time to offer: unknown.

### Gaps
- Every step after the form is unconfirmed. No candidate report was read (see Coverage).

## 2. What each round tests

### Takeaway
No TherapyNotes reports. The JD's "What You Will Own" and "How We Work" lists, and the Kubernetes plus IaC knock-out question, are the best guide: Infrastructure as Code with review and pipelines, Azure networking and private connectivity, Windows Server and RHEL operations, backup and restore tests, patching, incidents and on-call, and HIPAA-minded security.

### Cited Findings
- What the role owns: standardized cloud environments and governance; compute, storage, managed infrastructure and shared platform services; "networking, private connectivity, naming, addressing, and resource discovery"; "infrastructure backup, recovery, restoration tests, and retention"; provisioning with IaC, reusable modules and self-service patterns; "patching, upgrades, capacity, performance, costs, incidents, and technology lifecycles"; integrations with operations, delivery, database, security and application teams (as of 2026-12-18; JD file).
- Tools: Microsoft Azure ("compute, storage, VWAN, Azure Firewall, etc."); Terraform/OpenTofu and Spacelift; Packer and Ansible; Windows Server and RHEL; PowerShell, Bash and Python; Kubernetes and AKS; Git and GitHub; Datadog (as of 2026-12-18; JD file).
- Level: "Independently deliver scoped improvements through validation and operational readiness"; "Resolve routine issues and implement lasting corrective actions"; "Strong systems troubleshooting skills across multiple layers of a technology stack"; "participating in operational or on-call support" (as of 2026-12-18; JD file).
- At other companies, interviewers for these jobs want reasons: why this tool, what it cost, what broke, what you would do differently (as of 2026-12-22; `research/30-devops-interview-experiences-2026-12-22.md`).

### Inferences
- The hiring manager round will probably test the troubleshooting method and IaC habits; a technical round will probably include an Azure network or a Terraform design discussion, and maybe a small script. [inferred from JD]

### Gaps
- No report confirms any of this.

## 3. Reported questions and follow-up depth

### Takeaway
(Out of date: the follow-up note and search summaries on 2026-12-23 found about 15 Glassdoor reports; see [therapynotes-followup.md](therapynotes-followup.md).) None reported for TherapyNotes. The run's shared web search budget ran out before TherapyNotes could be searched, and before the Mandarin-source rule arrived (1point3acres not searched). Everything below is [inferred from JD] and must not be presented as reported.

### Cited Findings
- None.

### Inferences
Likely questions and follow-ups, all [inferred from JD]:
- "How do you structure Terraform modules, and how does a change reach production through Spacelift?" Follow-ups: where state lives and how it is locked, who approves a plan, how drift is found and fixed, what a policy check blocks.
- "Draw the Azure network: hubs in Virtual WAN, Azure Firewall, spokes. How does an AKS workload reach a private database?" Follow-ups: private endpoints and private DNS, routes that force traffic through the firewall, how you debug a connection that times out, layer by layer.
- "How do you patch a fleet of Windows Server and RHEL machines without an outage?" Follow-ups: images built with Packer versus patching in place, rolling order, reboots, how Datadog shows it worked, rollback.
- "How do you know the backups work?" Follow-ups: restore tests on a schedule, recovery point and recovery time targets (RPO and RTO), retention rules for health data, who signs off.
- "An alert fires at night: the app is slow. Walk me through it." Follow-ups: first checks, who you tell and when, roll back or fix forward, what the post-incident review changes.
- "Give a pipeline the right to deploy, with least privilege." Follow-ups: scoped roles, secrets out of code, audit logs (the JD's "auditability").
- "Write a small PowerShell, Bash or Python script," for example to list machines missing a tag or a patch. Follow-up: how you would run it on a schedule and alert on the result.

### Gaps
- All of it. Follow-up depth: no reports either way.

## 4. Rules on AI tool use during interviews

### Takeaway
No candidate rule found. TherapyNotes itself uses an automated screening and fraud-check vendor on applications.

### Cited Findings
- "None found" for AI rules on the posting and careers page (as of 2026-12-23; `research_notes/Online assessments and screening tests/employers-p-to-z.md`).
- Automated screening and fraud checks by Tofu Technologies, consent required (as of 2026-12-22; application draft; report 091).

### Inferences
- Do not use AI tools in any live round unless the interviewer says you may. Expect identity checks, given the fraud-check vendor (inference).

### Gaps
- No rule found.

## 5. Values and the behavioral round

### Takeaway
The JD's "How We Work" section lists six working principles. They are the best available stand-in for company values. No report describes a behavioral round.

### Cited Findings
- "How We Work", exact names and summaries, in JD order (as of 2026-12-18; JD file):
  1. Design Securely by Default: least privilege, secure configurations, fixing vulnerabilities, auditability, HIPAA requirements.
  2. Automate and Deliver as Code: IaC, source control, peer review, testing and automated pipelines over manual changes.
  3. Operate with a Product Mindset: balance customer needs, business value, reliability, risk, usability, lifecycle and cost.
  4. Collaborate and Communicate: document decisions, share knowledge, clarify ownership, support partner teams.
  5. Deliver as a Team: iterative Agile work, visible progress, shared responsibility for outcomes.
  6. Continuously Improve: learn from incidents, metrics, retrospectives and experiments to fix recurring problems.
- The company's mission line: software that handles "scheduling, billing, documenting, telehealth, and more so clinicians can focus on awesome patient care" (as of 2026-12-18; JD file).

### Inferences
- Stories to prepare, one per principle: a manual change you replaced with code; a security default you set; an incident you learned from; a decision you documented for another team. Report 091 section E and F name the work to draw on.

### Gaps
- No values page could be read on therapynotes.com (JavaScript-rendered).

## 6. Company facts and recent news (2025 to 2026)

### Takeaway
TherapyNotes LLC sells practice management and electronic health record (EHR) software for behavioral health clinicians, as a SaaS product: scheduling, billing, notes and telehealth. It handles patient health data, so HIPAA shapes the infrastructure. Its public site shows signs of a Microsoft web stack. Size, ownership and 2025 to 2026 news could not be found in this run.

### Cited Findings
- "TherapyNotes is the go-to superhero for behavioral health Practice Management and EHR software!"; a SaaS product for "scheduling, billing, documenting, telehealth, and more" (as of 2026-12-18; JD file).
- Legal name: TherapyNotes LLC (as of 2026-12-18; JD equal opportunity statement).
- Listed under Philadelphia, PA on Workable (as of 2026-12-22; [posting](https://apply.workable.com/j/E280D07E6D)).
- Benefits include "Annual company profit sharing" and a "Retirement plan with company contribution" (as of 2026-12-18; JD file).
- The site's robots.txt lists error pages ending in ".aspx" and app paths "/app/" and "/app2/" (as of 2026-12-23; [therapynotes.com robots.txt](https://www.therapynotes.com/robots.txt)). ".aspx" pages belong to Microsoft's ASP.NET, which fits the JD's Windows Server and Azure (inference).

### Inferences
- Profit sharing suggests a profitable, privately held company, but no source says who owns it.

### Gaps
- Ownership, founding year, headquarters address, employee count, number of clinicians served, leadership, and any 2025 or 2026 news (funding, acquisitions, layoffs, product launches): not found. Reasons: the web search budget was used up; therapynotes.com pages render with JavaScript; LinkedIn and an about-us guess returned 404, Comparably returned 403, Built In returned 404.

## 7. The team for this role

### Takeaway
The Infrastructure Platform team: it gives TherapyNotes' technology teams "secure, reliable cloud and infrastructure foundations", works with operations, delivery, database, security and application teams, runs in Agile teams, and shares on-call.

### Cited Findings
- "The Cloud Systems Engineer - Infrastructure improves the Infrastructure Platform providing secure, reliable cloud and infrastructure foundations for TherapyNotes technology teams." (as of 2026-12-18; JD file).
- Partners: "operations, delivery, database, security, and application teams" (as of 2026-12-18; JD file).

### Inferences
- A separate database team exists, so this role probably owns the machines and network under the databases, not the databases themselves (inference from the partner list).

### Gaps
- Team size, manager title, on-call rotation size and the Windows versus Linux split.

## 8. Five questions to ask the interviewer

### Takeaway
Ask about the platform mix, the network, the IaC workflow, restore tests and on-call.

### Cited Findings
- Bases: the JD's tools, ownership list, "How We Work" and on-call lines (JD file); the 2-week onboarding plan and mentorship program (JD file).

### Inferences
1. "What is the split today between Windows Server and RHEL, and between virtual machines and AKS? Where is the platform heading in the next year?" [inferred from JD]
2. "How is the Azure network laid out (Virtual WAN hubs, Azure Firewall), and what was the hardest connectivity problem the team solved recently?"
3. "How do Terraform or OpenTofu changes flow through Spacelift: who approves a plan, and how do you catch drift?"
4. "How often do you run restore tests, and what recovery targets do you hold for patient data?"
5. "What does on-call look like: how many people share it, how often does it page, and how do incidents turn into backlog work?"
- Spare: "What does the 2-week onboarding plan cover for this team, and who would my mentor be?" [inferred from JD]

### Gaps
- None.

## 9. Site topics to study, ordered by importance, and topics the site lacks

### Takeaway
Terraform, Azure, Kubernetes, networking (mapped from AWS to Azure), backup and restore, incidents and monitoring, Linux and Windows basics, scripting and pipelines. The site lacks Packer, Spacelift and OpenTofu, Azure networking specifics, fleet patching and Azure backup.

### Cited Findings
- Site text search on 2026-12-23: "Packer" 0 hits, "Spacelift" 0, "OpenTofu" 0, "Virtual WAN" 0, "Azure Firewall" 0, "hub-and-spoke" 0, "Azure Backup" 0, "WSUS" 0, "Update Manager" 0, "Managed Identit" 0, "golden image" 0; "Ansible" 127 hits in 13 files; "PowerShell" 13 hits in 7 files; "Windows Server" 7 hits in 5 files; "RHEL" 5 hits in 3 files; "Datadog" 45 hits in 25 files; "NSG" 15 hits in 3 files; "private endpoint" 17 hits in 7 files (`grep` over `site/data/`). The `azure` subject's goal: "Name the Azure parts that match the AWS ones you know." (`site/data/subjects.js`). The site has no text about TherapyNotes.

### Inferences
More important, in order:
1. `rounds-devops` (DevOps and platform interviews, round by round): no TherapyNotes reports, so learn the usual pattern.
2. `terraform` (Terraform): IaC with modules, review and pipelines is the core of the job; the form screened on Kubernetes plus IaC.
3. `azure` (Azure operations): the whole platform is on Azure.
4. `k8s` and `k8s-bad` (Kubernetes): AKS.
5. `vpc`, `firewalls`, `hybrid`, `endpoints`, `dns` (networking): "networking, private connectivity, naming, addressing, and resource discovery". These pages are written for AWS; map each part to Azure (virtual networks, network security groups, Azure Firewall, Virtual WAN, private endpoints, private DNS).
6. `survive` (Zones, Regions and disaster recovery) and `db-copies` (Replicas, failover and backups): backup, recovery, restoration tests and retention.
7. `incident`, `postmortem`, `monitoring`: on-call, Datadog, and "learn from incidents".
8. `method` and `patterns`: "troubleshooting skills across multiple layers".
9. `linux-short`, `process`, `disk`, `load`, `linux-logs`, `boot` (Linux): RHEL servers.
10. `os` (Operating system basics): Windows Server alongside Linux.
11. `scripts` (Log files and small scripts): PowerShell, Bash and Python; practical scripts are common in these interviews.
12. `pipeline` and `git`: "source control, peer review, testing, and automated pipelines".
13. `iam` (Permissions, credentials and secrets): least privilege and auditability.
14. `why-that` (Why did you build it that way?), `project`, `stories`: interviewers want reasons; "How We Work" stories.

Less important:
- `release`, `deploy`, `docker`: delivery and containers around AKS (no reports either way).
- `ready` and `risk`: lifecycle, capacity and cost talk with leaders.
- `design-cloud` (A web app that stays up): high availability SaaS experience is required.
- `websec`, `tls`, `lb`, `net-tools`: security defaults and network debugging.
- `it-desk` (Windows accounts, PCs and the IT service desk): Windows identity basics only.
- `recruiter`, `why`, `questions`.
- `code-puzzle`: no reports either way. At other companies, puzzles came up in 7 of 12 experienced DevOps accounts, mostly at very large tech companies (`research/30-devops-interview-experiences-2026-12-22.md`), so do some easy practice.

Can skip: none. No evidence shows any round leaves out a topic that the JD names.

Not on the site yet: Packer (building machine images); Spacelift and OpenTofu (running IaC as a managed workflow); Azure networking specifics (Virtual WAN, Azure Firewall, hub-and-spoke, private DNS zones); patching a Windows Server and RHEL fleet; Azure backup and restore testing; Azure managed identities; HIPAA technical safeguards for infrastructure (the site mentions HIPAA in design and analyst topics, but has no infrastructure subject for it).

### Gaps
- None beyond the missing topics.

## 10. Risks for this candidate

### Takeaway
No clearance or citizenship wording, and Virginia is allowed. The risks are the tool gaps (Windows Server, PowerShell, Packer, Ansible, Spacelift, Datadog, Azure networking), on-call, and an unknown loop.

### Cited Findings
- No clearance or citizenship line; asks for US work authorization without sponsorship and US residence (as of 2026-12-22; report 091; JD file).
- On-call: "participating in operational or on-call support" (as of 2026-12-18; JD file).
- Gaps named in report 091: Windows Server, PowerShell, Packer, Ansible, Spacelift and Datadog not in the CV; networking, private connectivity and backup partly covered; no on-call history (as of 2026-12-22; report 091 sections B and Risk Summary).
- HIPAA environment (as of 2026-12-18; JD file).
- "3+ years"; scoped, independent work; title not senior (as of 2026-12-18; JD file).

### Inferences
- Timed algorithm test: none reported; no reports either way. Flag it as possible but not likely to be the main filter for a mid-level infrastructure role, based on the pattern note.
- On-site: none stated; fully remote.

### Gaps
- Loop, test and on-call details.

## Coverage

- **Candidate reports counted: 0.** Glassdoor 0, Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0, 1point3acres 0. **From 2025 or 2026: 0.** Reason: the run's shared web search budget (200 calls) ran out before TherapyNotes could be searched. The role pattern instead comes from the repo note `research/30-devops-interview-experiences-2026-12-22.md` (19 accounts from other employers, counted there, not here).
- **Employer sources: 4** (the JD on Workable, the application form's questions as saved in the draft, the careers page as opened by another session on 2026-12-23, and robots.txt).
- **News: 0.**
- **Where intel is sparse:** everything about the process, the company's size, ownership and news.
- **Search and fetch limits in this run:** therapynotes.com pages render with JavaScript; apply.workable.com was rate-limited twice (stopped as instructed); LinkedIn and therapynotes.com/about-us/ returned 404; Comparably returned 403; builtin.com/company/therapynotes returned 404; Glassdoor and Indeed return 403. A follow-up run should search Glassdoor ("TherapyNotes interview"), Reddit (r/sysadmin, r/devops, r/therapists for company context), Blind and 1point3acres ("TherapyNotes 面试"), and news on ownership.
- **Agreement with the study site:** the site has no text about TherapyNotes, so there is nothing to disagree with.
- **Missing site topics:** Packer; Spacelift and OpenTofu; Azure networking specifics (Virtual WAN, Azure Firewall, hub-and-spoke, private DNS zones); fleet patching for Windows Server and RHEL; Azure backup and restore tests; Azure managed identities; HIPAA safeguards for infrastructure.
- **Unverified definitions for the card writer (general knowledge, not checked against a source in this run; verify before use):** Packer builds machine images from a template; Spacelift is a hosted service that runs Terraform or OpenTofu plans and applies, with approvals and policy checks; OpenTofu is an open-source fork of Terraform, started after Terraform's license changed in 2023; Azure Virtual WAN connects virtual networks, VPNs and branches through Microsoft-managed hubs; Azure Firewall is a managed, stateful network firewall.
