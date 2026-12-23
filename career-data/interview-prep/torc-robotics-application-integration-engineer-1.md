# Interview Intel: Torc Robotics, Application Integration Engineer 1

**URL:** https://job-boards.greenhouse.io/torcrobotics/jobs/8924000002
**Legitimacy:** High Confidence
**Report:** [083](../reports/083-torc-robotics-2026-12-22.md)
**Tracker:** #83, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([24])
**Researched:** 2026-12-23
**Sources:** about 73 Glassdoor reviews read directly, of 128 listed (2017 to 2026; 11 from 2025 or 2026; one for an IT Specialist, none for this role), 0 Blind posts (searched: the interview page has 6 posts and no interview content), 0 Reddit threads (searched; not reachable), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched "Torc Robotics 面经": only English Glassdoor results), 0 other candidate reports, 10 employer pages, 8 news and other (about 73 candidate reports in all, 11 of them from 2025 or 2026); plus 5 repository files. Indeed showed no results; a third-party guide (Dataford) was seen and not used.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: about 73 Glassdoor reviews were read directly, 11 from 2025 or 2026, and one is a 2025 IT Specialist loop; none is for this integration role, and Torc's only published process page dates from 2019.
**Process in one line:** Torc's 2019 page (an older source) lists a recruiter phone screen, a technical stage that depends on the role, then on-site or Zoom interviews with team leads; a 2025 IT Specialist had a recruiter video call, a one-hour hiring manager talk and two one-hour IT team interviews; about 3 to 4 rounds over 2 weeks to 2 months [candidate reports only]; expect nothing before January (the application records say Torc is closed December 24 to January 3).
**Study first:** [Connect two systems](../../site/subject.html?id=design-connect), [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api), [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin)
**Biggest risk:** HR, finance, CRM and identity system integrations and Ansible are core duties not on your CV, and a coding assessment of unknown format is possible.

## The 15-minute version (More important)

- The closest report is an IT Specialist loop: a recruiter video call, a one-hour conversational talk with the hiring manager, then two back-to-back one-hour interviews with IT team members, mostly situational and behavioral, over 4 weeks, with no feedback after a rejection (as of 2025-03-28; [10]) [candidate reports only]. Expect nothing before early January: the application records say Torc is closed December 24 to January 3, while the posting names only company-wide holiday closures (as of 2026-12-22; [1] [24] [25]). The posting has been up since 2026-11-02 ([2]).
- What decides it: whether you can design and support secure data flows between HR (HCM), finance (ERP), CRM and identity (IAM) systems, keep the data right, and look after IT's Ansible and GitHub tooling under a weekly change board (as of 2026-11-02; [1]).
- The one exercise [inferred from JD]: a new hire entered in the HR system needs accounts, groups and a cost center downstream. Design the flow; then handle a changed or late HR record; then remove access safely on the last day; then prove both systems agree. Torc asked a product manager how to turn a business request into a user story (as of 2022-06-15; [10]) [candidate reports only], so also state the flow as a user story with an acceptance test.
- Bring a project to present: a software loop included a presentation of past work (as of 2024-02-05; [10]) [candidate reports only], and Torc's page asks for work you are proud of (as of 2019-06-21; [4]). Use [Automation] Stampin' Up!: OAuth REST APIs into Azure Synapse, with checks that cut validation time 50 percent ([28]).
- Biggest gap: HCM, ERP, CRM and IAM integrations are missing from your CV, and Ansible is partial (GitHub Actions, Terraform, Crossplane) (as of 2026-12-22; [23]). Say so plainly, then bridge with your API integrations, ETL work and data integrity checks. Torc has posted Workday administration roles for finance and HR, so Workday is likely in scope (search summaries; as of 2026-12-23; [3]); confirm with the recruiter.
- Coding and AI: engineering roles may get a coding assessment (as of 2019-06-21; [4]); a Software Engineer 1 had an online test of multiple choice plus 4 LeetCode-style problems (as of 2025-02-25) and a Systems Engineer I loop had a coding round (as of 2026-12-04) ([10]) [candidate reports only]. The IT Specialist reported no test, so ask this role's format and language. Torc's Candidate AI Policy (updated 2026-12-14) covers only its own AI resume matching in Greenhouse, where people make every decision and you may opt out; it is silent on candidates using AI, so ask first (as of 2026-12-23; [5]).
- For "why us": Torc, part of Daimler Truck, builds software for self-driving heavy trucks; it opened its first autonomous truck hub near Fort Worth in May 2025 and aimed to run driverless trucks on public roads before the end of 2026, with paying freight in 2027 (as of 2026-09-30; [14] [15]). No source confirms the driverless public-road start as of 2026-12-23 ([9] [17]), so do not say it happened; ask what 2027 freight will need from Enterprise IT.
- Export and clearance: the only export question covers Cuba, Iran, North Korea, Syria and the Crimea, Donetsk and Luhansk regions, and the posting asks for no clearance (as of 2026-12-23; [1] [2]). If the job needs a clearance or U.S. citizenship, settle it at the first call (see [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`).

## Interview steps, in order (More important)

Typical: about 3 to 4 rounds over 2 weeks to 2 months; Glassdoor's average across 128 interviews is 26 days. An IT Specialist took 4 weeks (2025) and a Systems Engineer I 2 weeks (2026), and neither got feedback after a rejection (as of 2026-12-04; [10]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application review | Greenhouse; AI-assisted talent matching ranks resumes against requirements the team sets; people decide; opt-out gives a manual review | Recruiters, hiring manager | Fit to the posting | [5] |
| 2 | Recruiter screen | Phone, background and an elevator pitch (2019 page); a brief video call about skills (IT Specialist, 2025) | Talent acquisition | Background, interest in self-driving trucks | [4] (older source); [10] [candidate reports only] |
| 3 | Technical stage | Depends on role: a coding assessment, a live CodePair interview on HackerRank, a case presentation, or none (2019); multiple choice plus 4 LeetCode-style problems (Software Engineer 1, 2025); none reported for the IT Specialist (2025) | Not reported for IT | APIs, integrations, scripting [inferred from JD] | [4]; [10] [candidate reports only] |
| 4 | Hiring manager interview | One hour, conversational (IT Specialist, 2025) | Hiring manager | Situational and behavioral questions; integration design, data integrity, GitHub and Ansible [inferred from JD] | [10] [candidate reports only] |
| 5 | Team interviews and culture round | Two back-to-back one-hour interviews with IT team members, most questions repeated (IT Specialist, 2025); culture interviews and a project presentation in some engineering loops (2022 to 2023); team leads review technical scores first (2019) | IT team members; team leads | Fit, working style, willingness to learn, interest in self-driving | [4]; [10] [candidate reports only] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (Less important)
- Reported: a brief video call about your skills (IT Specialist; as of 2025-03-28; [10]) [candidate reports only]; Torc's page describes background and an elevator pitch (as of 2019-06-21; [4]).
- Likely [inferred from JD]: why Torc and trucks; your HCM, ERP, CRM and IAM work; remote work; pay, with a posted range of $89,600 to $107,500 ([1]); give a number inside it ([The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay)).
- Ask: the rounds, whether there is a coding assessment and in which language, whether AI tools may be used, and which systems come first.

### Technical assessment (More important until the recruiter rules it out)
- Reported (engineering roles only; [10]) [candidate reports only]: online multiple choice plus 4 LeetCode-style problems (Software Engineer 1, as of 2025-02-25); a coding round with the team (Systems Engineer I, as of 2026-12-04); a Python exercise on an interviewer's laptop (as of 2025-08-11); a 4-hour loop of behavioral, system design, managerial and coding rounds (as of 2025-09-21); 2 hours of JavaScript and system design for a co-op (as of 2023-05-10). The IT Specialist reported no test (as of 2025-03-28). Follow-ups: not recorded.
- For this role: no reports either way. Python and SQL data tasks seem more likely for an IT integration role than C++ puzzles, but that is unconfirmed [inferred].
- Prepare: a Python script that reads a paged REST API with retries and writes to a table; SQL joins and duplicate removal; one medium algorithm problem as a risk check.

### Hiring manager and technical interview (More important)
- Reported: the IT Specialist had a one-hour conversational talk with the hiring manager, then two IT team interviews of mostly situational and behavioral questions (as of 2025-03-28); software loops covered design patterns and in-depth C++ (as of 2025-09-21) ([10]) [candidate reports only].
- Likely [inferred from JD], each with the follow-up chain to prepare:
  - Walk through an integration you built. Then: how it authenticates, how it retries, how you would notice it silently dropping records, how you prove both systems agree.
  - Write API security standards for Torc. Then: token types and scopes, where secrets live, rotation, logging, and how you audit the integrations that already exist.
  - How would you organize GitHub repositories and approvals for IT automation? Then: branch protection, required reviews, audit trails, keeping secrets out of Ansible code.
  - An overnight integration failed and payroll data is missing. Then: who you tell, how you recover, what you change so it does not recur.
  - A vendor changed its API without notice, or a change at the weekly change board touches three downstream systems: what do you check?
- Your angle: [Data Accuracy] Lost rows (40 of 301 rows read, then all 301), told as "how I found a pipeline silently losing data" ([28]).

### Project presentation (Less important)
- Reported: a project presentation then a medium to hard coding question (software, Blacksburg, interviewed November 2023; as of 2024-02-05); a product manager's case presentation to a panel on prioritization, stakeholders and execution (as of 2026-05-29) ([10]) [candidate reports only].
- Prepare 10 minutes on one integration: a diagram, what failed and how you found it, the numbers.

### Culture and behavioral round (More important)
- Reported ([10]) [candidate reports only]: culture interviews in engineering loops (as of 2022-09-09); mostly situational and behavioral questions for the IT Specialist (as of 2025-03-28); difficulties with colleagues, for a senior software engineer (as of 2025-07-17); turning a business request into a user story, for a product manager (as of 2022-06-15). Follow-ups: not recorded.

## Values and the behavioral round (Less important)

- Torc's values are Hungry, Humble and People Smart, from a 2023 Torc blog post and Built In's profile (as of 2026-12-23; [8] [12]). In short: a drive to learn and act; ego kept out of teamwork; and clear, respectful communication with a diverse group ([8]). The current Careers, Torc Life and About pages do not show them (checked 2026-12-23; [6] [7]), so prepare a story for each but do not quote them as current Torc wording.
- One undated Blind employee review says leadership churn has hurt a culture it calls once humble and helpful (as of 2026-12-23; [11]) [candidate reports only].
- Stories from your story bank ([28]):
  - Hungry: [Automation] Validation automation at Stampin' Up! (cut 50 percent).
  - Humble: [Data Accuracy] Lost rows: you checked the counts against the source instead of trusting the report.
  - People Smart: [Community] Reviewing community pull requests for Aden/Hive, or [Leadership] Technical lead and product owner at Proptimal (4 engineers).
  - The disagreement question needs a conflict story, and the bank has none yet; write one only from a real event.

## Company facts (Less important; the first three bullets More important)

- (More important) What it does: software for automated heavy trucks, as part of Daimler Truck; it describes itself as the first self-driving software company that set out to partner directly with a truck maker (as of 2026-11-02; [1]). It has 28 open roles, mostly autonomy, data and simulation, fleet operations and validation, and this is the only Enterprise IT opening (as of 2026-12-23; [3]).
- (More important) The team: Enterprise IT. The role is technical steward of the integrations it supports: it writes API security standards, handles integration tickets and incidents, works with vendors, keeps diagrams, design reviews, runbooks and test plans, looks after IT's Ansible and GitHub tooling with the Developer Experience team, and joins a weekly change board (as of 2026-11-02; [1]). Torc's self-service virtual desktops for engineers on Amazon DCV (November 2025) are an example of internal tooling to mention (as of 2026-12-23; [9]).
- (More important) Where trucking stands: the first autonomous hub opened at AllianceTexas near Fort Worth on 2025-05-13 (as of 2025-05; [14]). The plan, as reported in September 2026: driverless runs on public roads before the end of 2026, paying freight in 2027, starting on Interstate 35 between Dallas-Fort Worth and Laredo; Daimler Truck's CEO made that timeline depend on the phased driver-out tests working (as of 2026-09-30; [13] [15]). Driver-out runs so far were on a closed course in Texas, validated in November 2024 at up to 65 mph, while public-road runs carry a safety driver (search summaries; as of 2026-12-23; [16] [18]). Supervised public-road testing includes Virginia and, since February 2026, Michigan (as of 2026-02-24; [15] [17]).
- 2025 and 2026 news: joined Auto-ISAC for vehicle cybersecurity (2026-08-05); an autonomous trucking partnership with the Mila AI institute (2026-05-26); lidar partners Aeva (samples delivered 2026-05-07) and Innoviz (chosen for series production, 2025-12-02); a GO Virginia workforce training effort (2026-03-10) (as of 2026-12-23; [9]). No layoff report was found for 2025 or 2026 (as of 2026-12-23; [26]).
- CEO: Dr. Peter Vaughan Schmidt, who replaced Michael Fleming as CEO in 2022 (as of 2026-12-23; [6]).
- Offices named on Torc Life: Blacksburg, Virginia; Montréal; Ann Arbor; Fort Worth (as of 2026-12-23; [7]). The role is remote; the nearest site is Blacksburg in southwest Virginia, and no travel is stated ([1]).

## Five questions to ask (More important)

1. Which systems would I own first: Workday for people and finance, the identity platform, the CRM? Do you build integrations on an integration platform or in code? [[1] [3]]
2. What are the most common integration tickets today, and how do you find a failure before a user does? [[1]]
3. How do Enterprise IT and Developer Experience split ownership of GitHub and Ansible: repository standards, approvals, audits? [[1]]
4. As Torc moves toward driverless freight in 2027, which new internal systems or integrations are coming, for example for hubs and fleet operations? [[13]]
5. What does the weekly change board look like, and what would a strong first six months in this role produce? [[1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Implementation, technical account and customer success](../../site/prepare.html?job=implementation). Its "API build, for integration engineers" round fits, though the sheet is written for customer-facing roles ([27]).

- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: keep systems in step and prove both agree, the heart of the job ([1]).
- More important: [Architect, partner, account manager, implementation, integration, delivery and enablement interviews](../../site/subject.html?id=rounds-similar) `rounds-similar`: its Integration engineer part is the site's closest round guide for this job (as of 2026-12-23).
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: integration tickets, errors and alerts ([1]).
- More important: [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin) `signin`: IAM integrations; its deeper reading covers SCIM ([27]).
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes` and [Data quality](../../site/subject.html?id=quality) `quality`: ETL tools and data integrity are required ([1]).
- More important: [SQL](../../site/subject.html?id=sql) `sql`: database best practices are required ([1]).
- More important: [Git](../../site/subject.html?id=git) `git` and [Terraform](../../site/subject.html?id=terraform) `terraform`: GitHub administration, and Terraform's page has the site's Ansible section ([27]).
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [Walk me through your project](../../site/subject.html?id=project) `project`: the disagreement question and the project presentation ([10]).
- Less important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline` (GitHub workflows); [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk` (its tickets section covers change approvals and the change advisory board, [27]); [Application analyst work: reports, audits, testing and records requests](../../site/subject.html?id=it-analyst) `it-analyst` (testing a change, account audits); [Permissions: IAM, credentials and secrets](../../site/subject.html?id=iam) `iam` (where integration secrets live); [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec` (API security standards); [Lead an incident](../../site/subject.html?id=incident) `incident`, [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns` and [How to search for a fault, out loud](../../site/subject.html?id=method) `method` (integration incidents); [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`; [Why this job, and why them?](../../site/subject.html?id=why) `why`; [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth` (the export question); [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (the pay question).
- Less important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`, [Online tests](../../site/subject.html?id=tests) `tests`, [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`, [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code` and [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: Torc gives engineering roles coding assessments and named HackerRank CodePair in 2019 ([4]); no reports either way for this role, so treat them as a risk check. Add [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` for the AI question.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Integration platforms and patterns: Workato, MuleSoft and Boomi; point to point against a hub; batch against events. The site has no text on these tools: Boomi appears only as the source of one integration question, MuleSoft as one row in a Salesforce topic, and Workato not at all (as of 2026-12-23; [27]).
- HR to identity to finance data flows: joiner, mover and leaver, and Workday feeding an identity platform through SCIM.
- GitHub organization administration: branch protection, rulesets, required reviews and audit logs; the site mentions them only in passing ([27]).
- Self-driving truck basics for "why Torc": Level 4, hub-to-hub lanes, safety drivers and driver-out, the safety case; the site has nothing on self-driving ([27]).

## Gaps and how to answer them (Less important)

- HCM, ERP, CRM and IAM integrations (core duty; missing; [23]): "I have not integrated Workday or an identity platform yet. I have built OAuth REST API integrations into Azure Synapse, with checks on every load."
- Ansible (core duty; partial; [23]): "I automate infrastructure with Terraform, Crossplane and GitHub Actions. I have not used Ansible yet."
- A formal change board (partial; [23]): "I wrote specs and reviewed code as a product owner; I have not sat on a change advisory board."
- Level and pay: Engineer 1 tops out at $107,500, and with 4 years you may sit at the top of the band ([1] [23]).
- Export or clearance: the posting asks for no clearance ([1]). If the job needs a clearance or U.S. citizenship, settle it at the first call (see [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`).

## Sources (Can skip)

1. Torc Robotics on Greenhouse, "Application Integration Engineer 1" (Job ID 103063), https://job-boards.greenhouse.io/torcrobotics/jobs/8924000002, published 2026-11-02, updated 2026-11-30, read 2026-12-23 ([saved copy](../jds/083-2026-12-22_torc-robotics_application-integration-engineer-1.md)). employer page
2. Greenhouse job API for this posting, https://boards-api.greenhouse.io/v1/boards/torcrobotics/jobs/8924000002, with `?questions=true` for the application questions, accessed 2026-12-23. employer page
3. Torc Robotics Greenhouse board, https://job-boards.greenhouse.io/torcrobotics, accessed 2026-12-23 (28 open roles), with two closed Workday postings seen as search summaries, https://job-boards.greenhouse.io/torcrobotics/jobs/7649617002 and https://job-boards.greenhouse.io/torcrobotics/jobs/8077236002. employer page
4. Torc, "Applying to Torc: navigating the interview process", https://torc.ai/applying-to-torc-navigating-the-interview-process/, 2019-06-21 (older; the only process Torc has published). employer page
5. Torc, Candidate AI Policy, https://torc.ai/candidate-ai-policy/, updated 2026-12-14, read 2026-12-23. employer page
6. Torc, About and Leadership pages, https://torc.ai/about-us/ and https://torc.ai/about-us/leadership/, accessed 2026-12-23. employer page
7. Torc, Torc Life, https://torc.ai/careers/torc-life/, accessed 2026-12-23. employer page
8. Torc blog, "Becoming an autonomous vehicle engineer, part 3: beyond coding", https://torc.ai/becoming-an-autonomous-vehicle-engineer-part-3-beyond-coding, 2023-01-18 (older). employer page
9. Torc newsroom, https://torc.ai/news/, accessed 2026-12-23 (newest item 2026-08-05). employer page
10. Glassdoor, TORC Robotics interview reviews, https://www.glassdoor.com/Interview/TORC-Robotics-Interview-Questions-E1027022.htm and its pages `_P2` to `_P26` (pages 15 and 17 blocked), read directly 2026-12-23 (updated 2026-12-04; 128 interviews; 26 days on average). The IT Specialist report (2025-03-28) is on `_P3`. Single reviews read: https://www.glassdoor.com/Interview/TORC-Robotics-Interview-E1027022-RVW95314561.htm (Software Engineer 1, 2025-02-25), https://www.glassdoor.co.uk/Interview/TORC-Robotics-Interview-E1027022-RVW99296333.htm (Software Engineer, 2025-08-11), https://www.glassdoor.co.nz/Interview/TORC-Robotics-Interview-E1027022-RVW102276886.htm (Staff Engineer, 2026-01-15), https://www.glassdoor.com.au/Interview/TORC-Robotics-Interview-E1027022-RVW98758013.htm (Senior Software Engineer, 2025-07-17) and https://www.glassdoor.com/Interview/TORC-Robotics-Interview-E1027022-RVW65588132.htm (Technical Product Manager, 2022-06-15). candidate reports
11. Blind, Torc interview page, https://www.teamblind.com/company/Torc-Robotics/posts/torc-robotics-interview, and an employee review, https://www.teamblind.com/company/Torc-Robotics/review/fQXT_Qu1VqK, accessed 2026-12-23. other
12. Built In, Torc Robotics profile, https://builtin.com/company/torc-robotics/teams/welcome-torc-robotics, search summary 2026-12-23. other
13. FreightWaves, Daimler Truck and Torc's autonomous system plans, https://www.freightwaves.com/news/daimler-truck-torc-autonomous-system, 2026-09-30. news
14. Trucking Dive, Torc opens autonomous hub in Texas, https://www.truckingdive.com/news/torc-robotics-opens-autonomous-hub-texas/749139/, May 2025, and Torc's release, https://torc.ai/torc-opens-first-autonomous-hub-fort-worth-celebrates-commercialization-era/, search summaries. news
15. Driverless.news, Torc and Daimler driver-out in the U.S. in 2026, https://www.driverless.news/article/torc-daimler-driver-out-us-2026, search summary 2026-12-23. news
16. Daimler Truck, Torc driver-out validation milestone, https://www.daimlertruck.com/en/newsroom/pressrelease/autonomous-driving-daimler-truck-subsidiary-torc-robotics-achieves-driver-out-validation-milestone-52897342, November 2024 (older), search summary. news
17. Daimler Truck newsroom, https://www.daimlertruck.com/en/newsroom, checked 2026-12-23 (no Torc driver-out release through 2026-12-21); and Business Wire, Torc testing in Michigan, https://www.businesswire.com/news/home/20260224569173/en, 2026-02-24, search summary. news
18. CCJ, a ride in a Torc autonomous truck, https://www.ccjdigital.com/equipment-controls/autonomous/article/15303330/torc-robotics-autonomous-truck-delivers-a-safe-impressive-and-mostly-boring-ride, search summary (which trade article gave the safety driver detail is not confirmed). news
19. eCFR, 22 CFR 120.62, ITAR "U.S. person", https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?part=120&section=120.62, read 2026-12-23. other
20. eCFR, 15 CFR 772.1, EAR "foreign person", https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=772&section=772.1, read 2026-12-23 (amended 2026-12-21 for space items only). other
21. BIS, Deemed Export FAQs, answers A.5 and A.6, https://www.bis.gov/media/documents/deemed-exports-faqs.pdf, last updated before 2013 (older; matches the current rule text). other
22. eCFR, 32 CFR 117.10, NISPOM, https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-32?subtitle=A&chapter=I&subchapter=D&part=117&section=117.10, read 2026-12-23. other
23. Evaluation report 083, [../reports/083-torc-robotics-2026-12-22.md](../reports/083-torc-robotics-2026-12-22.md), 2026-12-22. repository file
24. Tracker row #83, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
25. Job search report for 2026-12-22, `research_notes/job-search-2026-12-22/REPORT.md` (Torc closed December 24 to January 3). repository file
26. Research notes, `research_notes/Employer cards Onebrief to vCluster/torc-robotics.md`, `torc-robotics-followup.md` and `export-rules.md`, 2026-12-23, and `research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md`. repository file
27. Site data, `site/data/subjects.js`, `site/data/paths.js` and a search of `site/data/` for integration and self-driving terms, 2026-12-23. repository file
28. Story bank, [story-bank.md](story-bank.md), accessed 2026-12-23. repository file
