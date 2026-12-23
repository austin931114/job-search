# Interview Intel: Optum (UnitedHealth Group), Associate AI/ML Engineer

**URL:** https://careers.unitedhealthgroup.com/job/eden-prairie/associate-ai-ml-engineer/34088/104401357872 (returns HTTP 404 as of 2026-12-23)
**Legitimacy:** High Confidence
**Report:** [047](../reports/047-optum-2026-12-18.md)
**Tracker:** #47, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-18
**Researched:** 2026-12-23
**Sources:** about 23 Glassdoor reviews (mostly search snippets; 5 review pages read in full on 2026-12-23; some may repeat), 1 Blind post, 0 Reddit threads (searches found none), 4 LeetCode Discuss posts, 2 1point3acres posts (2019 and 2022, search summaries), 1 other candidate report (Jointaro), 11 employer pages, 14 news and other (31 candidate reports in all, about 14 of them from 2025 or 2026). Indeed was searched and had none.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: UnitedHealth Group publishes its hiring steps and 31 candidate reports exist, but almost all come from Optum's India technology centers, none is for this title in the US, and the closest is one October 2026 US AI/ML Engineer report.
**Process in one line:** posting closed as of 2026-12-23; if the application moves: maybe an online assessment (a proctored CodeSignal round in one October 2026 report), a review of days to weeks, maybe a recorded video screen, a recruiter call, one or two technical interviews (basic coding, ML and LLM concepts, an AI design), then a manager or HR round.
**Study first:** [Assistants over documents (RAG)](../../site/subject.html?id=rag), [Agents that act, and their limits](../../site/subject.html?id=agents), [Walk me through your project](../../site/subject.html?id=project)
**Biggest risk:** the posting is closed (HTTP 404, and UHG's job search finds no requisition 2394474, as of 2026-12-23), so this loop may never start; if it does, the posting requires 2+ years of Java with Spring Boot and Kafka, which you do not have, and a 2025 Optum Java loop went from each concept straight to "now write it" [candidate reports only].

## The 15-minute version (More important)

- **Status first.** The posting (remote anywhere in the US, $77,000 to $137,600) is closed: its link returns HTTP 404 and UHG's job search finds no requisition 2394474 (as of 2026-12-23; [5] [6]); it was live on 2026-12-18 ([32]). Review "can take several days or weeks" ([1]), so the application may still be under review; the tracker stays as it is. No repost was found; the closest open US remote job is Associate Software Engineer, requisition 2397898 (Python AI work with LangGraph, RAG and evals; $60,200 to $107,400; posted 2026-11-06) (as of 2026-12-23; [34]). The same hiring steps apply across UHG and Optum ([1]).
- **What decides it:** your AI work. A July 2026 Associate AI/ML Engineer loop had basic coding, then a design for a system that ingests a company's internal documents (as of 2026-07; [15]); another had easy stack-based coding, then an agentic application design (as of 2025-11, date uncertain; [16]). A senior India candidate passed the technical rounds but lost at the manager round for lacking "Agent Development Kit or related AI tooling" experience (as of 2026-05-23; [14]) [candidate reports only].
- **Steps UHG prints, and a timed test flag:** an online assessment for some positions, before recruiter review; recorded answers of up to 3 minutes each, in most cases with up to 3 takes, "reviewed by a human"; a drug test before you start (as of 2026-12-23; [1] [2]). Candidates name HireVue for the recording ([16]). A US AI/ML Engineer candidate in October 2026 began with a proctored CodeSignal round rated hard: "basic MCP questions followed by live coding", with no outside help (as of 2026-11-02; [35]). Earlier: a "LeetCode-style coding quiz" (as of 2025-11; [16]) and an Optum India "AI-based coding round" that built features (as of 2026-03-30; [13]) [candidate reports only]. Practice easy to medium array, stack and hash map problems in Python under a timer, with no help, and ask which test applies.
- **The one exercise:** a 5-minute walk through the Proptimal agent, ready for two follow-ups Optum interviewers used: "how did you prove it?" (a 2025 interviewer asked how a candidate ensured "100% accuracy" in a data migration) and "now ship it" (a December 2025 task grew from cleaning a dataset to an API, a Dockerfile, then a GitHub Actions workflow) (as of 2025-03-30 and 2025-12-20; [12] [11]) [candidate reports only].
- **Biggest gap and the answer:** the posting requires 2+ years of Java with Spring Boot, REST APIs and event-driven design such as Kafka (as of 2026-12-18; [5]). Say you have none in production, that your typed language is C# (.NET) and your services are Python (FastAPI), map the API and microservice ideas across, and say how you are learning Spring Boot. Do not claim Java ([32]).
- **Best "why us" fact:** UnitedHealth plans $3.6 billion of AI spending across 2026 and 2027, with about $8 billion of returns expected through 2028 (as of 2026-12-16; [25]), and more than 80% of its 22,000 software engineers already use AI to write code or build agents (as of 2026-04-06; [22]). This team, Optum Health Financial Tech, builds "GenAI, Agentic AI, LLM, and RAG-based solutions" (as of 2026-12-18; [5]).

## Interview steps, in order (More important)

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Online assessment (some positions) | Before recruiter review; platform not printed. Reported: HackerRank (2019, 2020), a coding quiz (2025), a feature-building round in India (2026), a proctored CodeSignal round for a US AI/ML Engineer (October 2026) | Nobody | "skills and competencies" | [1]; [13] [16] [17] [35] [candidate reports only] |
| 2 | Application review | "several days or weeks depending on applicant volume" | Recruiter | Qualifications | [1] |
| 3 | Recorded video (if used) | Preset questions, up to 3 minutes each, in most cases up to 3 takes, a practice question; a person reviews it; candidates name HireVue | Nobody live | You, your projects, why Optum | [1] [2] [3]; [16] [candidate reports only] |
| 4 | Recruiter screen | Phone; a prep blog says 15 to 30 minutes for US roles | Recruiter | Fit, interest | [3]; [20] secondary |
| 5 | Technical interviews, 1 or 2 | Live video; about 1.5 hours, then 1 hour, in a December 2025 Mumbai report | Engineers, or a panel of three | Resume deep dive, basic coding, ML and LLM concepts, an AI design, some behavioral questions | [11] [12] [15] [16] [candidate reports only] |
| 6 | Manager or HR round | Live video | Manager or HR | Fit, agent tooling | [11] [14] [16] [candidate reports only] |
| 7 | Offer, then drug test | The recruiter guides onboarding | Recruiter | Not a test | [1] |

Typical: 2 to about 5 rounds in AI and ML reports (as of 2025 to 2026; [15] [16] [21]) [candidate reports only]. An Optum-tagged reply on Blind says "There is no standardized interview process" (as of 2025-11-13; [18]) [candidate reports only]. Time to offer: not published; one December 2025 Mumbai loop went from recruiter contact to a rejection in four days (as of 2025-12-20; [11]) [candidate reports only].

## What each round tests, and how to prepare (More important)

### Online assessment (More important)
- Format only, no items. UHG: "Some positions require an online assessment" (as of 2026-12-23; [1]). Reported: a coding quiz, then a recorded video (as of 2025-11; [16]); the February 2026 feature-building round (as of 2026-03-30; [13]); a proctored CodeSignal first screen rated hard, "basic MCP questions" then live coding, only basic syntax given for reference (US AI/ML Engineer, as of 2026-11-02; [35]); HackerRank with coding, SQL and multiple choice, and 6 easy coding questions in 170 minutes (older sources, 2019 and 2020; [17]) [candidate reports only].
- Other 2026 UHG postings with this title ask for "basic software engineering concepts, data structures, and algorithms" (as of 2026-12-23; [33]).
- Prepare: easy to medium problems in Python against a 45-minute timer with no outside help, and one practice of adding a feature to code you did not write.

### Recorded HireVue answers (More important)
- Topics only: yourself, your projects, why Optum, why you would be a great candidate (undated; [16]); a 2022 UHG recorded interview asked for a self-introduction and the hardest feedback you had received (older source, 2022-10, the only dated recorded-question report; [19]) [candidate reports only]. It is one-way, so there are no follow-ups.
- Practice four 90-second answers aloud on camera, each with one real situation and a number.

### Recruiter screen (More important)
- UHG recruiters say to bring "prior work examples" for each responsibility and qualification in the posting (as of 2026-12-23; [3]).
- Expect [inferred from JD]: your Java level; remote work; why healthcare; and, per report 047, why your last full-time role ended in March 2026 ([32]). Pay: give a number inside the posted $77,000 to $137,600 ([5]; see [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`).
- Ask: is requisition 2394474 still being filled, or is there a sister posting? Which test applies? May you use AI in any round? Follow-up depth: not reported.

### Technical: coding and your resume (More important)
- Reported (2 reports, 2025): a December 2025 Mumbai data engineering round of about 1.5 hours began with "resume grilling" on projects, stack and design choices; then one task grew: clean a dataset, then serve it through an API endpoint, then write a Dockerfile, then (optional) a GitHub Actions workflow. Round 2 asked Kubernetes nodes, pods and clusters, then to "draw and explain" where they sit (as of 2025-12-20; [11]). A March 2025 Java full stack loop asked a one-transaction stock profit problem on an array, then the largest product of two numbers with negatives, with O(n) time as the follow-up (as of 2025-03-30; [12]) [candidate reports only].
- The same Java loop went from concept to code: dependency injection and how Spring Boot supports it; Spring Boot exception handling, then "write an exception handler class"; Java streams for word counts (as of 2025-03-30; [12]) [candidate reports only]. That was a Java role, but this posting requires Java too.
- AI and ML reports: Python and pandas coding, SQL coding (as of 2025; [16]) [candidate reports only].

### Technical: ML and LLM concepts (More important)
- Reported (4 reports): binomial probability (Bengaluru, as of 2025-05; [16]); case studies with ML and deep learning concepts (Bengaluru, interviewed December 2024; [16]); LLMs, LoRA, GRPO, QLoRA and transformer architecture right after live coding (undated; [16]); bias and variance, overfitting, imbalanced data and deployment (UHG, Minnetonka, older source, 2024-07, kept as a US report; [17]) [candidate reports only].
- Follow-up depth: the one chain went from code into model internals ([16]). Expect [inferred from JD]: what LoRA changes, why QLoRA saves memory, when fine-tuning beats RAG. You fine-tuned with QLoRA and Unsloth ([32]), so they may push here.

### Technical: AI design (More important)
- Reported: design a system that ingests a company's internal documents (as of 2026-07; [15]); design an agentic application (as of 2025-11, date uncertain; [16]) [candidate reports only]. Follow-up depth: not reported.
- Likely follow-ups [inferred from JD]: how documents are split and embedded; how access rules carry over so a user sees only allowed documents; how updates reach the index; how answers are tested.
- Your angle: UHG's AI platform gives secure model access for protected health information and a gateway for licensed models (as of 2026-08; [8]), so design around an internal model gateway, not a public API.

### Manager or HR round (More important)
- Reported: behavioral questions on decisions and collaboration closed the second engineer round, with an HR round planned third (as of 2025-12-20; [11]); a rejection for lacking agent tooling (as of 2026-05-23; [14]); one reviewer felt the team cared more about the person and culture fit than engineering skill (undated; [16]) [candidate reports only].
- Prepare: name the agent framework you used (LangGraph), the agent's tools, how you tested it, and where a person approved its actions.

## Values and the behavioral round (More important)

- Mission: to help people live healthier lives and make the health system work better for everyone. Values: Integrity ("We do the right thing and follow through on our commitments."), Compassion, Inclusion, Relationships, Innovation, Performance (as of 2026-12-23; [4]).
- What it looks for: a work example per posting responsibility (as of 2026-12-23; [3]) and questions on decisions and collaboration (as of 2025-12-20; [11]) [candidate reports only]; UHG's pages do not mention STAR.
- Stories (story bank tags): [Agentic] for Integrity (a deterministic engine computes every number, not the model); [Data Accuracy] for Performance (40 rows read, then all 301); [Efficiency] for Compassion (support processing time down 90%); [Fine-Tuning] for Innovation; [Leadership] for Relationships; [Deployment] for healthcare (a cancer detection model on AWS).

## Company facts (Less important; the first three bullets More important)

- (More important) UnitedHealth Group runs UnitedHealthcare (insurance) and Optum (care, pharmacy, data and technology, financial services). Q3 2026 revenue was $112.7 billion, Optum's $66.9 billion (as of 2026-10-13; [23] [24]); for 2027 it guides revenue above $457 billion and no Medicare Advantage growth (as of 2026-12-16; [25] [26]).
- (More important) The team: UHG's careers site shows about 28 Optum Health Financial Tech openings, mostly AI/ML engineering, architecture and software (as of 2026-12-23; [7]). Optum Financial uses AI to flag high-risk and deepfake callers in member support and is exploring AI for payment reconciliation (undated and as of 2026-07; [9] [10]). The team's tie to Optum Financial is likely, not confirmed.
- (More important) Scrutiny: STAT reported AI use in fraud detection, clinical notes, claims and billing codes, and that patients may not know when AI shapes their care (as of 2026-04-06; [22]). UHG disclosed criminal and civil DOJ investigations of its Medicare business in July 2025 ([28]); in a ruling reported on 2026-12-15, a judge dismissed with prejudice the DOJ civil case over about $2.1 billion of Medicare Advantage billing ([27]). The criminal probe's status was not found (as of 2026-12-23).
- Leadership: Stephen Hemsley returned as CEO in May 2025 after Andrew Witty stepped down (as of 2025-05; [29]).
- Cost pressure: 2026 raises were capped at 0% to 2% amid layoffs (as of 2026-02-27; [30]); New Jersey WARN notices covered 572 Optum roles, mostly Optum Care (as of 2025-10; [31]). No cut was found in this team (as of 2026-12-18; [32]).

## Five questions to ask (More important)

1. "How much of the daily work is Java and Spring Boot versus Python, and which service would I touch first?" [inferred from JD] ([5])
2. "Which Optum Financial or Optum Health products use this team's GenAI work: member support, call centers, or payments?" ([9] [10])
3. "When data includes PHI, how does the team reach models, and what does the AI governance review check before launch?" ([8]; "AI governance standards" in [5])
4. "How do you decide a RAG or agent feature is good enough to ship: a test set, human review, or business numbers after launch?" [inferred from JD]
5. "With the AI investment expected to pay back through 2028, how is this team's impact measured: hours saved or cost per case?" ([25])

## Site topics to study for this job (More important)

Study sheet for the job family: [AI engineer](../../site/prepare.html?job=ai-eng)

- More important: [Assistants over documents (RAG)](../../site/subject.html?id=rag) `rag`: a 2026 associate loop asked for a design that ingests internal documents.
- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: agentic design reported; a manager round screened on agent tooling.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: resume grilling in every detailed report.
- More important: [Machine learning basics](../../site/subject.html?id=ml) `ml`: probability, bias and variance, LoRA and QLoRA reported.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`, [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: Python and pandas coding, the clean-then-serve task, and easy array and stack problems under time.
- More important: [Online tests](../../site/subject.html?id=tests) `tests`, [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`, [Recorded video and AI interviewers](../../site/subject.html?id=oa-video) `oa-video`: an assessment for some positions, a proctored CodeSignal screen in an October 2026 report, HackerRank in older UHG reports, and recorded interviews; the HireVue topic cites UHG's rules.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: the honest answer to "do you know Java?" and Java's core ideas.
- More important: [SQL](../../site/subject.html?id=sql) `sql`, [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: SQL coding reported; PHI rules at a health company; six values and preset video questions.
- More important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health`: it names Optum throughout: claims and the medical loss ratio, the January 2027 FHIR API deadline, the rule that a licensed clinician makes the medical call when AI assists a coverage decision, and a ready Optum sentence for "why us".
- Less important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`, [Docker](../../site/subject.html?id=docker) `docker`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`, [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: the API, Dockerfile, GitHub Actions and Kubernetes steps of a December 2025 data engineering loop.
- Less important: [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [CoderPad, Karat, Codility and TestGorilla](../../site/subject.html?id=oa-code-other) `oa-code-other` (its Codility topic counts one Optum report), [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` (the 2026 feature round), [Why you left, and what you have done since](../../site/subject.html?id=hire-leaving) `hire-leaving` (the March 2026 question).
- Less important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`, [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`, [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access`, [Which model, how fast, how much](../../site/subject.html?id=aicost) `aicost`, [Azure operations](../../site/subject.html?id=azure) `azure`, [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream`: named in the posting; no reports either way.
- Can skip: none. No evidence shows a round leaves out a topic the posting names.

Missing from the site:
- Spring Boot basics (dependency injection, REST controllers, exception handlers) and Java collections and streams: required, and a 2025 Optum loop asked each, then asked for code. `langs` covers Java's core ideas but not Spring.
- Angular basics: named in the posting; the site has no text on it.
- Health savings accounts and Optum Financial's payment products: not in `ind-health`.

## Gaps and how to answer them (Less important)

- Java, Spring Boot, Kafka: answer as in the 15-minute version. Report 047 suggests building a small Spring Boot REST service that calls an LLM and publishes to Kafka, and naming it only once it exists ([32]).
- Front end: React and Next.js are in your skills list with no project bullet ([32]). Say what you built, and no more.
- Healthcare: no healthcare employer. Use the cancer detection model, and know PHI terms from `health`.
- The gap since March 2026: freelance AI engineer since August 2023, available now ([32]).

## Sources (Can skip)

1. UnitedHealth Group, "Hiring process", https://www.unitedhealthgroup.com/careers/en/hiring-process.html, accessed 2026-12-23.
2. UnitedHealth Group, "Digital video interviewing", https://unitedhealthgroup.com/careers/en/hiring-process/advice/digital-video-interviewing.html, which now opens the "Interview tips" page (up to 3 minutes per answer, up to 3 takes in most cases, a practice question; it does not name HireVue), read 2026-12-23.
3. UnitedHealth Group careers blog, "Preparing for the hiring process at UHG", https://www.unitedhealthgroup.com/careers/en/job-seeker-resources/blog/preparing-for-the-hiring-process-at-uhg.html, undated, accessed 2026-12-23.
4. UnitedHealth Group, "Mission and values", https://www.unitedhealthgroup.com/mission, accessed 2026-12-23.
5. UnitedHealth Group, "Associate AI/ML Engineer" (requisition 2394474), the URL above, posted 2026-12-16, archived in report 047 on 2026-12-18; HTTP 404 on 2026-12-23.
6. UHG careers search for "2394474", https://careers.unitedhealthgroup.com/search-jobs/2394474, 0 results on 2026-12-23.
7. UHG careers, division "Optum Health Financial Tech", https://careers.unitedhealthgroup.com/business/custom_fields.division/optum%20health%20financial%20tech/34088/5, search summary 2026-12-23.
8. UHG, "Principal AI/ML Engineer" posting, https://careers.unitedhealthgroup.com/job/eden-prairie/principal-ai-ml-engineer/34088/99401201328, 2026-08, search summary.
9. Optum, "AI-powered member support", https://business.optum.com/en/insights/ai-powered-member-support.html, undated, search summary.
10. Optum, "Advancing the future of healthcare payments with AI", https://business.optum.com/en/insights/advancing-future-healthcare-payments-with-ai.html, 2026-07, search summary.
11. LeetCode Discuss, Optum data engineering interview (Mumbai), https://leetcode.com/discuss/post/7426368/optum-data-engineering-role-interview-ex-fm4r/, 2025-12-20.
12. LeetCode Discuss, Optum SDE-1 Java full stack (Hyderabad), https://leetcode.com/discuss/post/6596203/optum-sde-1-java-full-stack-hyderabad-ma-8bab/, 2025-03-30.
13. LeetCode Discuss, Optum Senior Software Developer, https://leetcode.com/discuss/post/7564051/optum-interview-senior-software-develope-eobt/, February 2026, comments to 2026-03-30.
14. LeetCode Discuss, job switch 2025 to 2026, https://leetcode.com/discuss/post/8289157/job-switch-attempt-2025-26-4-years-exp-s-bo7h/, 2026-05-23.
15. Jointaro, Optum Associate AI/ML Engineer, Pune, July 2026, https://www.jointaro.com/interviews/companies/optum/experiences/associate-aiml-engineer-pune-maharashtra-july-1-2026-no-offer-negative-f037b5d2/, search summary.
16. Glassdoor, Optum interview reviews, for example https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW96975056.htm (AI/ML Engineer, Bengaluru, interviewed December 2024) and reviews RVW97407563, RVW102158211, RVW101426440, RVW71780700 (a 2022 US candidate whose first step was HireVue), search snippets; these five pages read in full 2026-12-23.
17. Glassdoor, UnitedHealth Group interview reviews, for example https://www.glassdoor.com/Interview/UnitedHealth-Group-Interview-E1991-RVW14690211.htm and reviews RVW24908692, RVW101066681, search snippets.
18. Blind, "United Health Group (Optum) Lead AI/ML engineer interview", https://www.teamblind.com/post/united-health-group-optum-lead-ai-ml-engineer-interview-ziafzgzy, 2024-06-28, reply 2025-11-13.
19. 1point3acres, thread 529185 (2019) and an October 2022 thread, https://www.1point3acres.com/bbs/thread-529185-1-1.html, search summaries.
20. techprep.app, "Optum interview process", https://www.techprep.app/blog/optum-interview-process, 2026, search summary.
21. Interview Query, "Optum ML engineer interview guide", https://www.interviewquery.com/guides/optum-ml-engineer, search summary.
22. STAT News, UnitedHealth Group's AI push, https://www.statnews.com/2026/04/06/unitedhealth-group-massive-artificial-intelligence-push-patient-implications/, 2026-04-06.
23. UnitedHealth Group, Q3 2026 earnings release, https://www.sec.gov/Archives/edgar/data/0000731766/000073176626000255/earningsrelease3q26unh.htm, 2026-10-13, search summary.
24. Healthcare Finance News, UnitedHealth Q3 2026, https://www.healthcarefinancenews.com/news/unitedhealth-targets-growth-q3-profit-rises, 2026-10, search summary.
25. Bloomberg Government, UnitedHealth's 2027 outlook, https://news.bgov.com/mergers-and-acquisitions/unitedhealths-initial-2027-profit-view-tops-estimates-by-a-hair, 2026-12-16, search summary.
26. Becker's Payer, Optum pharmacy reorganization and 2027 outlook, https://www.beckerspayer.com/payer/unitedhealth-to-reorganize-optum-pharmacy-business-projects-no-medicare-advantage-growth-in-2027/, 2026-12, search summary.
27. Bloomberg Government, DOJ civil case dismissed, https://news.bgov.com/insurance/unitedhealth-defeats-dojs-2-1-billion-medicare-fraud-case-1, 2026-12-15, search summary.
28. NBC News, DOJ investigation disclosed, https://www.nbcnews.com/business/business-news/unitedhealth-says-facing-doj-investigation-medicare-billing-practices-rcna220768, 2025-07.
29. Star Tribune, UnitedHealth CEO change, https://www.startribune.com/unitedhealth-group-lost-half-its-value-in-6-months-what-the-ceo-shakeup-may-mean-for-its-future/601350918, 2025-05, search summary.
30. Becker's Payer, raises capped at 2% amid layoffs, https://www.beckerspayer.com/workforce/unitedhealth-pay-raises-not-to-exceed-2-amid-layoffs-bloomberg, 2026-02-27.
31. Becker's Payer, Optum New Jersey layoffs, https://www.beckerspayer.com/workforce/optum-to-lay-off-572-across-new-jersey/, 2025-10.
32. This repository, evaluation report 047, [047](../reports/047-optum-2026-12-18.md), 2026-12-18.
33. This repository, `research_notes/Data and AI interview verification/coverage-ai-eng.md` (other 2026 UHG postings with this title), read 2026-12-23.
34. UHG, "Associate Software Engineer" (requisition 2397898), Minneapolis, telecommute anywhere in the US, posted 2026-11-06, https://careers.unitedhealthgroup.com/job/minneapolis/associate-software-engineer/34088/102958121536, read 2026-12-23.
35. Glassdoor, Optum AI/ML Engineer review posted 2026-11-02 (interviewed October 2026, location given in Virginia; a proctored CodeSignal first round), on the page https://www.glassdoor.com/Interview/Optum-Interview-E2409113-RVW97407563.htm, read 2026-12-23.
