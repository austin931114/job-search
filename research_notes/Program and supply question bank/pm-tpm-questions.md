# Question bank: project, implementation project, program and technical program manager interviews, 2024 to 2026 (researched 2026-12-23, IN PROGRESS)

Status: first save, written early because researchers are being stopped by usage limits. More rows are being added. Read the "How the bank was built" note before using the counts.

How the bank was built:
- Each row is one question as a candidate or a prep vendor reported it, paraphrased. The same question from two different reports gets two rows only when the employer or role differs; otherwise the second report is noted in the first row.
- Dates: an exact month when the source shows one. Prepfully shows only relative dates ("9 months ago"); those were read on 2026-12-23 and turned into an approximate month, marked "about". "2 years ago" on Prepfully is marked "about 2024-12, borderline". Undated rows are marked "not shown" and are listed but do not count toward the 90.
- Source types: "candidate report" (Glassdoor snippet, Blind, Reddit, a personal write-up); "vendor (candidate-submitted)" (an experience a candidate posted on a prep vendor such as Exponent, now served at aced.io); "vendor list" (a prep vendor question page such as Prepfully). Vendor rows are weaker evidence than candidate reports.
- Glassdoor and 1point3acres refused automated reads (HTTP 403). Their rows come only from what search result summaries showed, and say so.
- Kind: technical, situational, behavioral, case. Behavioral questions are kept only when they carry a program skill (risk, scope, priorities, stakeholders), since another researcher covers behavioral questions.

## 1. What technical and functional questions are asked

### Takeaway
(Being written.) So far the technical questions at large tech employers fall into three groups: system design at the level of boxes and data flow (anomaly detection, streaming pipelines, hardware health monitoring, a data center part replacement system), program sense cases (plan a city road repair program, a project 25 percent done with 75 percent of resources spent), and role knowledge (design reviews, vendor selection, risk and metrics). Implementation roles add go-live, change requests and failed integrations, but so far mostly from vendor lists.

### Cited Findings

#### Question bank, part A: technical, functional and case questions

| # | Question | Kind | Role title | Employer | Round | Date | Source URL | Source type |
|---|---|---|---|---|---|---|---|---|
| 1 | How would you plan a program to repair a city's roads? | case | TPM | Google | not shown (tagged General Cognitive Ability, Program Management) | about 2026-11 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 2 | What is your framework for handling heavy requirement changes while keeping quality high? | situational | TPM | Google | not shown (tagged Program Sense) | about 2026-10 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 3 | Design the backend for an audio platform that records a listen once the user passes 30 seconds. | technical | TPM | Google | system design | about 2026-09 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 4 | Design a system that detects anomalies in system metrics in real time. | technical | TPM | Google | system design | about 2026-04 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 5 | Propose a design for an ad filtering engine that uses predictive models to block foreign election interference. | technical | TPM | Google | system design | about 2026-03 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 6 | Architect a streaming pipeline that processes viewing metrics near real time without losing data during traffic spikes. | technical | TPM | Google | system design | about 2026-03 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 7 | What makes a design review successful, and how often should a design be reviewed? | technical | Senior TPM (L5), device side | Google | hiring manager technical interview | interview about 2026-02 to 2026-03 (candidate posted April 2026) | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 8 | How would you take a product from concept to production and make sure the rollout succeeds? | case | Senior TPM (L5) | Google | final loop (leadership, GCA or RK video interview) | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 9 | Two vendors offer similar components with different distribution. How do you pick one? | situational | Senior TPM (L5) | Google | final loop | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 10 | Do you know the impedance formula? (then basic power relationships, then debugging a circuit board) | technical | Senior TPM (L5), device side | Google | final loop (role related knowledge) | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 11 | Design an airline booking system. | technical | TPM (L4) | Google | phone interview | about 2024 ("2 years ago" as posted in 2026) | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 12 | Design a data pipeline. | technical | TPM (L4), data management team | Google | phone interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 13 | Give an overview of master data management technologies. | technical | TPM (L4), data management team | Google | technical interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 14 | Write SQL stored procedures; also code a palindrome check. | technical | TPM (L4) | Google | technical interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 15 | What is your favorite Google product and how would you improve it? | case | TPM (L4) | Google | phone interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 16 | Walk through your quality control process for your products or services. | technical | Program Manager | Google | not shown (tagged Program Sense) | about 2024-12, borderline | https://prepfully.com/interview-questions/google/program-manager | vendor list |
| 17 | Design a recommendation based news feed like Facebook's. | technical | TPM | Microsoft | system design | about 2026-08 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 18 | Build an anomaly detection solution for Microsoft. | technical | TPM | Microsoft | system design | about 2026-07 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 19 | Explain the graph algorithms and real time data intake needed for an accurate arrival time estimate. | technical | TPM | Microsoft | system design | about 2026-04 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 20 | Design a service that monitors hardware health and triggers a physical replacement when a part fails. | technical | TPM | Microsoft | system design | about 2026-04 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 21 | Design a message system with persistence, replication and failure recovery. | technical | TPM | Microsoft | system design | about 2026-04 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 22 | How do you keep data governance rules from slipping when new data sources are added? | technical | TPM | Meta | not shown (tagged Program Management, Technical) | about 2026-12 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 23 | Walk through the technical design of a program you owned and why that design was chosen. | technical | TPM | Meta | technical retrospective | about 2026-12 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 24 | Design control software for elevators in a 100 story building; how would a hospital differ from a luxury condo? | technical | TPM | Meta | solution design | about 2026-11 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 25 | Design a communication model that keeps cross-functional teams aligned without flooding them with updates. | technical | TPM | Meta | not shown (tagged Program Management) | about 2026-10 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 26 | Build a programmatic ad exchange platform. | technical | TPM | Meta | system design | about 2026-09 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 27 | Design a live streaming platform for audio and video. | technical | TPM | Meta | system design | about 2026-05 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 28 | Design a travel website. | technical | Senior TPM (L5) | Meta | onsite, system design | 2025-09 | https://www.aced.io/guides/meta-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 29 | Walk through a complex program you managed: stakeholders, team, escalations and prioritization. | case | Senior TPM (L5) | Meta | phone screen | 2025-09 | https://www.aced.io/guides/meta-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 30 | What update would you ship next for WhatsApp, and how would you raise Meta Business Suite adoption in developing markets? (with follow-ups) | case | TPM | Meta | not shown | 2025-01 | https://www.glassdoor.co.in/Interview/Meta-Interview-RVW94570854.htm (link to detail not shown in the summary) | candidate report (Glassdoor, search summary only) |
| 31 | Program sense round on how you build roadmaps, manage budgets and resource use, and handle shifting goals. | case | TPM | Meta (Menlo Park) | onsite, program sense | 2026-01 | https://www.glassdoor.com.au/Interview/Meta-Interview-E40772-RVW102495053.htm (link to detail not shown in the summary) | candidate report (Glassdoor, search summary only) |
| 32 | How do you monitor production backends well (observability)? | technical | TPM | Salesforce | not shown (tagged System Design) | about 2026-07 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 33 | How do you do capacity planning and resource leveling with strict deadlines and limited engineering hours? | technical | TPM | Salesforce | not shown (tagged Program Management) | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 34 | How do you spread critical information across time zones and separate teams? | technical | TPM | Salesforce | not shown | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 35 | Give a case study of your best end-to-end program delivery, including team conflicts and the result. | case | TPM | Salesforce | not shown (tagged Technical Project Retrospective) | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |

Undated rows seen so far (listed, not counted toward the 90):
- Google TPM: design Google Street View with 1,000 cars mapping every address; design a system for doctors to upload X-rays and get ML results; how do you build metrics for a project and measure a program's success; how have you managed risk ([aced.io Google TPM experiences](https://www.aced.io/guides/google-technical-program-manager-interview/experiences)).
- Google TPM, Glassdoor summaries: plan the rollout of an ML feature in Google Photos; an ambiguous problem trading off scale, cost and reliability; walk through a program's lifecycle; explain a technical topic to an executive ([Glassdoor](https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW100920049.htm), search summary, link to detail not shown).
- Meta TPM: design a technical system that replaces faulty parts in a data center; walk through the architecture of your product, then the analytics you used for it; design Instagram ([aced.io Meta TPM experiences](https://www.aced.io/guides/meta-technical-program-manager-interview/experiences)).
- Meta TPM: if requirements change mid-design, how do you adapt and communicate ([Glassdoor](https://static.glassdoor.ca/Interview/Meta-Technical-Program-Manager-Interview-Questions-EI_IE40772.0,4_KO5,30.htm), search summary).
- Microsoft TPM: how would you scale application security work without growing the team, with a threat modeling exercise; the difference between IaaS, PaaS and SaaS; design a kitchen ([aced.io Microsoft TPM experiences](https://www.aced.io/guides/microsoft-technical-program-manager-interview/experiences)).
- Implementation manager (vendor lists, no employer): the CRM integration fails in final user acceptance testing a week before go-live; change requests arrive mid-sprint and threaten go-live; set a hard go-live date early, or tie it to exit criteria ([startup.jobs](https://startup.jobs/interview-questions/implementation-manager); [JOIN](https://join.com/en/job-guides/implementation-manager/interview-questions)).

### Inferences
(Being written.)

### Gaps
- Glassdoor and 1point3acres refuse automated reads (HTTP 403), so their questions come only from search summaries, which rarely tie a question to a date.

## 2. What situational questions are asked

### Takeaway
(Being written.)

### Cited Findings

#### Question bank, part B: situational questions, and behavioral questions that test a program skill

| # | Question | Kind | Role title | Employer | Round | Date | Source URL | Source type |
|---|---|---|---|---|---|---|---|---|
| 36 | You find a significant bug the day before a planned release. What do you do? | situational | Program Manager | Google | not shown (tagged Program Sense) | about 2024-12, borderline | https://prepfully.com/interview-questions/google/program-manager | vendor list |
| 37 | Stakeholders give you conflicting mandates. How do you align them and find the real priority? | situational | TPM | Google | not shown (tagged Partnership) | about 2026-04 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 38 | Tell me about raising a team's maturity by bringing in an agile method, reporting structure or communication protocol. | behavioral | TPM | Google | not shown | about 2026-08 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 39 | Tell me about taking over a critical workstream that had no owner. | behavioral | TPM | Google | not shown | about 2026-03 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 40 | Tell me about switching between programs and adjusting your technical depth for each. | behavioral | TPM | Google | not shown | about 2026-03 | https://prepfully.com/interview-questions/google/technical-program-manager | vendor list |
| 41 | How would you handle an underperforming teammate? | situational | Senior TPM (L5) | Google | final loop | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 42 | How do you prioritize competing priorities? | situational | Senior TPM (L5) | Google | final loop (also asked in the hiring manager screen per the list page) | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 43 | What do you do when you lack enough data to make a decision? | situational | Senior TPM (L5) | Google | final loop | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 44 | How do you work across time zones, communicate well and keep a project on schedule? | situational | Senior TPM (L5) | Google | final loop | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 45 | Your team faced a similar problem before. What would you do? | situational | Senior TPM (L5) | Google | hiring manager technical interview | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 46 | Tell me about a time you used technical judgment that changed a project's direction. | behavioral | Senior TPM (L5) | Google | hiring manager technical interview | about 2026-02 to 2026-03 | https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390 | vendor (candidate-submitted) |
| 47 | How do you handle saying no to stakeholders? | situational | TPM (L4) | Google | listed as online assessment round | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 48 | Tell me about a time data failed you. | behavioral | TPM (L4) | Google | technical interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 49 | Tell me about changing strategy when stakeholders disagreed. | behavioral | TPM (L4) | Google | technical interview | about 2024 | https://www.aced.io/experiences/google-technical-program-manager-interview-5be417 | vendor (candidate-submitted) |
| 50 | Tell me about handling a difficult stakeholder. | behavioral | TPM intern | Google (India) | onsite | 2026-08 | https://www.aced.io/guides/google-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 51 | Tell me about a conflict with engineers. | behavioral | TPM intern | Google (India) | onsite | 2026-08 | https://www.aced.io/guides/google-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 52 | How do you use AI in your own life? | behavioral | TPM intern | Google (India) | onsite | 2026-08 | https://www.aced.io/guides/google-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 53 | Business users push a new requirement while engineering keeps hitting the same bugs. What do you do? | situational | TPM | Microsoft | not shown (tagged Program Management) | about 2026-11 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 54 | Core deliverables change sharply after launch. How do you keep velocity and morale up? | situational | TPM | Microsoft | not shown (tagged Program Sense) | about 2026-10 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 55 | How do you put numbers on future threats? Give an example of acting on early data to protect a launch date. | situational | TPM | Microsoft | not shown (tagged Program Sense) | about 2026-09 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 56 | Tell me about a technical failure and how you diagnosed it with engineering. | behavioral | TPM | Microsoft | not shown (tagged Technical Project Retrospective) | about 2026-10 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 57 | Tell me about owning a project you were not first responsible for. | behavioral | TPM | Microsoft | not shown | about 2026-12 | https://prepfully.com/interview-questions/microsoft/technical-program-manager | vendor list |
| 58 | You must deliver a large feature set with half the headcount and rigid stakeholders. What do you do? | situational | TPM | Meta | program sense | about 2026-11 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 59 | Tell me about a major decision you made without consulting anyone. | behavioral | TPM | Meta | not shown | about 2026-09 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 60 | The hardest technical program you ran, and the technical decisions you made yourself. | behavioral | TPM | Meta | technical retrospective | about 2026-06 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 61 | How do you weigh a new business request against a stream of repeated engineering bugs? | situational | TPM | Meta | not shown (tagged Partnership) | about 2026-03 | https://prepfully.com/interview-questions/meta/technical-program-manager | vendor list |
| 62 | Tell me about the most complex project you have led. | behavioral | Senior TPM (L5) | Meta | onsite | 2025-10 | https://www.aced.io/guides/meta-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 63 | Tell me about working on a cross-functional team. | behavioral | Senior TPM (L5) | Meta | onsite | 2025-09 | https://www.aced.io/guides/meta-technical-program-manager-interview/experiences | vendor (candidate-submitted) |
| 64 | Tell me about negotiating a win-win outcome. | behavioral | TPM | Salesforce | not shown (tagged Partnership) | about 2026-06 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 65 | Tell me about a process change you drove from the ground up to improve speed or quality. | behavioral | TPM | Salesforce | not shown | about 2026-06 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 66 | Two departments are deadlocked over who owns a deliverable. How did you step in? | situational | TPM | Salesforce | not shown (tagged Partnership) | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 67 | A high-visibility project you ran missed its targets. What did you learn? | behavioral | TPM | Salesforce | not shown | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 68 | What frameworks keep stakeholder expectations realistic when core priorities change? | situational | TPM | Salesforce | not shown (tagged Partnership) | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 69 | Tell me about raising a group's standards on a complex hardware sync under a tight deadline. | behavioral | TPM | Salesforce | not shown | about 2026-03 | https://prepfully.com/interview-questions/salesforce/technical-program-manager | vendor list |
| 70 | Describe a major setback in a project and how you overcame it. | behavioral | Program Manager | Google | not shown | about 2024-12, borderline | https://prepfully.com/interview-questions/google/program-manager | vendor list |
| 71 | How do you handle difficult situations? | situational | Project Manager | Booz Allen Hamilton | not shown | 2024-09 | https://clear.glassdoor.nl/Interview/Booz-Allen-Hamilton-Project-Manager-Interview-Questions-EI_IE2735.0,19_KO20,35_IP4.htm | candidate report (Glassdoor, search summary only) |

Undated or older rows seen so far (listed, not counted):
- Google TPM: you join a project that is 25 percent complete but has used 75 percent of its resources, what next; you find an inefficiency midway; a project lacked key information; a release that hurt another team; run a remote project without meeting the team ([aced.io Google TPM experiences](https://www.aced.io/guides/google-technical-program-manager-interview/experiences)).
- Meta TPM: you join a program that has gone through many changes, how would you restructure it to get it back on track ([aced.io Meta TPM experiences](https://www.aced.io/guides/meta-technical-program-manager-interview/experiences)).
- Microsoft TPM: a calculated risk when speed mattered; an end-to-end program you managed ([aced.io Microsoft TPM experiences](https://www.aced.io/guides/microsoft-technical-program-manager-interview/experiences)).
- Booz Allen Program Manager, 2022 (older): balance project demands against client expectations when they conflict ([Glassdoor](https://clear.glassdoor.nl/Interview/Booz-Allen-Hamilton-Project-Manager-Interview-Questions-EI_IE2735.0,19_KO20,35_IP4.htm), search summary).
- Capital One Project Manager, dates not shown in the summary: which project management methods are you familiar with; why financial services ([Glassdoor](https://www.glassdoor.co.in/Interview/Capital-One-Project-Manager-Interview-Questions-EI_IE3736.0,11_KO12,27.htm), search summary).

### Inferences
(Being written.)

### Gaps
(Being written.)

## 3. What follow-ups did interviewers ask after the opening question

### Takeaway
(Being written.)

### Cited Findings
Chains found so far:
1. Google Senior TPM (L5), final loop, about 2026: take a product from concept to production and make sure rollout succeeds; then, how would you work with suppliers through that process ([aced.io](https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390)).
2. Same loop: how do you learn fast when things change; then, how do you keep up with fast-moving areas such as AI (same source).
3. Same loop: what do you do without enough data to decide; then, give an example of dealing with ambiguity (same source).
4. Same loop: do you know the impedance formula; then, basic power relationships such as power equals current times voltage; then, how would you troubleshoot a circuit board (same source).
5. Meta Senior TPM (L5), September 2025, technical retrospective: explain one architecture end to end; the interviewer kept the candidate on that one architecture rather than letting them move between projects ([aced.io](https://www.aced.io/guides/meta-technical-program-manager-interview/experiences)).
6. Meta TPM, undated: walk through the technical architecture of your product; later, tell me about the analytics you used for that product (same source).
7. Meta TPM, January 2025: what would you ship next for WhatsApp; how would you raise Meta Business Suite adoption in developing markets; "with follow-up questions and discussion" (the summary does not list them) ([Glassdoor](https://www.glassdoor.co.in/Interview/Meta-Interview-RVW94570854.htm), search summary).

### Inferences
(Being written.)

### Gaps
(Being written.)

## 4. Which rounds ask which kind

### Takeaway
(Being written.)

### Cited Findings
- Meta TPM, September 2025 (offer): recruiter screen; phone screen on a complex program, stakeholders and behavioral topics; onsite of five parts: system design, a 45-minute technical retrospective, program management, a partnership round with a product manager, and a behavioral round on Meta values ([aced.io](https://www.aced.io/guides/meta-technical-program-manager-interview/experiences)).
- Meta TPM, 2025 Glassdoor summaries: recruiter screen, technical phone screen, then a loop of 5 rounds of 45 minutes; the phone screen covers past program experience and very high-level system design ([Glassdoor](https://www.glassdoor.co.uk/Interview/Meta-Interview-E40772-RVW98351413.htm), search summary).
- Google Senior TPM, 2026 (offer): recruiter; hiring manager technical screen; three video interviews labeled leadership, general cognitive ability and role related knowledge, over two weeks ([aced.io](https://www.aced.io/experiences/google-senior-technical-program-manager-interview-ae5390)).
- Microsoft TPM, undated: recruiter outreach, hiring manager screen, then the hiring manager's manager and peers, focused on timelines, running programs and communication ([aced.io](https://www.aced.io/guides/microsoft-technical-program-manager-interview/experiences)).
- Booz Allen Project Manager: mostly conversational; some candidates had recruiter, manager and director rounds; a 2025 report describes a hiring event with one associate at a time ([Glassdoor](https://clear.glassdoor.nl/Interview/Booz-Allen-Hamilton-Project-Manager-Interview-Questions-EI_IE2735.0,19_KO20,35_IP4.htm), search summary).

### Inferences
(Being written.)

### Gaps
(Being written.)

## 5. How often does each topic come up

### Takeaway
(Being written. Rollup table, source list and limits will be added at the end of this section.)

### Cited Findings
(Being written.)

### Inferences
(Being written.)

### Gaps
(Being written.)
