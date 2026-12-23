# Second review: the customer-facing and GTM study sheets, their subjects, and research note 36

Checked on 2026-12-23, read-only. This file is the only one written. Repository commit when the fixes were last checked against the files: d4c1633 13:59.

**Scope.** In `site/data/paths.js`, the job families `solutions`, `fde`, `implementation`, `bizops` and `gtm`: about, sure, every round's name, time and what, every item tag and every reason. In `site/data/subjects.js`, the subjects rounds-solutions, rounds-similar, rounds-revops, salesops, crm-data, routing, ops-case, gtm-build, growth-ops and ai-tools. Where 17 job titles land, with `findJobs` in `site/map.js`. Every number and claim in `research/36-solutions-gtm-verification-2026-12-23.md`.

**How.** The site files were loaded with node's vm module and a context of `{ window: {} }`. Every count was recomputed with node or python3 from the count notes, `research_notes/se-fde-interviews-2026-12-22/steps.tsv` and `reports.tsv`, and the 170 saved postings in `career-data/jds`. Topic titles, tags and reasons in the guide and question files were read before commit 5d20b09 (13:57), when fixers started on those files. The fixes were tried on a copy of the site outside the repository, and `check-data.js` gave the same problems there as on the unchanged copy. Every link in note 36 was tried with curl, and the spot checks (rows W) were opened on 2026-12-23. No Glassdoor page was read. No take-home or assessment was opened.

**The sheets changed while this check ran.** Other sessions edited `paths.js` at 13:20, 13:41 and about 13:45. The 13:45 changes add counts from a "2026 question bank" (research note 45, which is not in `research/` yet) to the sure texts and to many reasons. Those added sentences and reasons are listed in section 4 and were not checked. Where a row quotes the text as it read at 13:35 rather than now, the row says so. Before applying a fix, confirm that its Current text is still in the file.

## 1. Verification table

| ID | File and place | Claim as written | Verdict | What the source or file says | Source | Date checked |
|---|---|---|---|---|---|---|
| P-01 | paths.js, job solutions, about | You work with salespeople: find out what the customer needs, show the product, and win the technical side of the deal. | Correct | In the posting count of note 31, discovery is named in 59% of 552 solutions postings, demos in 59% and account executives in 31%. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 76 to 100 | 2026-12-23 |
| P-02 | paths.js, job solutions, sure, first sentence | Counted in 22 jobs that print their steps, 24 reports by solutions architects and 552 postings, and checked again in 20 printed loops. | Correct | steps.tsv has 22 rows in the SE group and reports.tsv 24 SA reports; the posting table counts 552 solutions postings; the presales count note checks 20 printed loops. The new second sentence on the 2026 question bank is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/se-fde-interviews-2026-12-22/steps.tsv; research_notes/se-fde-interviews-2026-12-22/reports.tsv; research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, line 76; research_notes/Solutions and GTM prep verification/coverage_se_presales.md | 2026-12-23 |
| P-03 | paths.js, job solutions, round recruiter, items and reasons | more: recruiter, why, rounds-solutions. less: rounds-similar ("For a partner solutions architect title, start with the topic "Partner solutions architect"."), writing ("Some forms ask for written answers before any call: 4 of 7 forms that were read did.") | Correct | The se topic `partner` is titled exactly "Partner solutions architect". The count note gives 4 of 7 forms read with free text beyond the basics, before any call, and tags it Less important. The new Less item `tests` with its reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | site/data/interview/se-topics-2.js, topic partner; research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 281 | 2026-12-23 |
| P-04 | paths.js, job solutions, round manager, what | In a survey, 95% of 103 managers who hire for this job use this talk. They gave motivation 9.3 of 10 points, and hard skills 6.1. | Correct | Chart on PDF page 7: the hiring manager interview has about 5% "No use", so about 95% use it. PDF page 5: motivation 9.32, hard skills 6.05, 103 respondents. The PDF was made in May 2023 and the survey ran mostly in late 2022, so the figures are three years old. | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| P-05 | paths.js, job solutions, round manager, time (kind) and items | Time "30 to 60 minutes". more: why, project. less: discovery, objections. | Correct | Count note: a hiring manager in 11 of 20 printed loops, 30 to 60 minutes. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 25 | 2026-12-23 |
| P-06 | paths.js, job solutions, round demo, what, first sentence | 15 of 22 jobs have a demo or a presentation, and 4 a talk with somebody who plays the customer. | Correct | Step table: a demo or a presentation 15 of 22 solutions jobs; acting with a customer 4 of 22. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49 | 2026-12-23 |
| P-07 | paths.js, job solutions, round demo, what, GitLab | At GitLab: 10 to 15 minutes of questions, 20 to 30 of demo, then a discussion. | Partly right | GitLab's panel page gives 60 minutes as "only a guideline": introductions and brief discovery 10 to 15 minutes, a tailored demo 20 to 30, then discussion and questions 15 to 20. The first part is introductions and discovery, not only questions. | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ | 2026-12-23 |
| P-08 | paths.js, job solutions, round demo, time | 45 to 90 minutes | Partly right | The count note gives 20 to 45 minutes of demo or slides and then 15 to 45 minutes of questions, and a Salesforce demo of 30 to 45 minutes. GitLab's panel is 60 minutes. The shortest printed length is 30 minutes. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 27; https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ | 2026-12-23 |
| P-09 | paths.js, job solutions, round demo, items | more: discovery, demo, objections. less: pilot, roleplay, leader. skip: products. | Correct | Count note tags: demo and discovery More important; acting with a customer (4 of 22) Less important. The item `explain`, moved to More with a reason, is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, lines 262 to 291 | 2026-12-23 |
| P-10 | paths.js, job solutions, round design, what (first three sentences) and items | 6 of 22 jobs have a design round, and 6 a case. The task can be an integration, an AI system, a cloud app, a broad problem or a fault to find. Ask the recruiter which one it is. | Correct | Step table: system or solution design 6 of 22, a case 6 of 22. The new sentence on Google customer engineers and the moves of `design-cloud` and `pipes` to More are not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49 | 2026-12-23 |
| P-11 | paths.js, job solutions, round tech, time | 30 to 60 minutes | Correct | Count note: 45 to 60 minutes. Note 12 has a GitLab peer interview of 30 minutes. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 26; research/12, line 55 | 2026-12-23 |
| P-12 | paths.js, job solutions, round tech, what | Postings name AI models or agents (49%), a cloud (41%) and Kubernetes (23%). SQL counts mostly at companies that sell databases or data platforms. | Correct | Posting table: 49%, 41% and 23% of 552. SQL is in 41%, but 216 of those 229 postings come from three companies that sell databases or data platforms. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 83, 86, 90 and 238 | 2026-12-23 |
| P-13 | paths.js, job solutions, round tech, items and the gcp reason | less: ... gcp ("Google Cloud is named in 20 of the 170 saved postings.") | Correct | Recounted by script: 20 of the 170 files in career-data/jds name Google Cloud or GCP. The other items match the count note tags. | career-data/jds (script); research_notes/Solutions and GTM prep verification/coverage_se_presales.md, lines 262 to 291 | 2026-12-23 |
| P-14 | paths.js, job solutions, round takehome, what | 6 of 22 jobs have one. You explain it afterwards. One employer adds a mock call with a customer. | Correct | Step table: work at home 6 of 22. Note 33: an Algolia solutions engineer take-home is followed by a debrief and a separate 45-minute mock call with a customer. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49; research/33-design-rounds-second-pass-2026-12-22.md, line 59 | 2026-12-23 |
| P-15 | paths.js, job solutions, round takehome, items | more: takehome, design-defend, demo. less: design-live, code-data, writing, excel ("For analyst titles such as Solutions Engineering Analyst, the take-home can be data in Excel or SQL.") | Correct | Count note: the data take-home for analyst titles is Less important. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 283 | 2026-12-23 |
| P-16 | paths.js, job solutions, round code, what, first sentence | Less common than for forward deployed jobs: 3 of 22 jobs print it. | Correct | Step table: live coding or SQL in 3 of 22 solutions jobs and 5 of 25 forward deployed jobs. At 13:35 this text read "Rare: 3 of 22 jobs print it, and none of the 24 reports by architects had it", which was also right (count note: 0 of 24 architect reports). The second sentence and the new reasons on code-puzzle and code-read are not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49; research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 33 | 2026-12-23 |
| P-17 | paths.js, job solutions, round final, what and items | 10 of 22 jobs name a founder or another senior leader, 6 a round on values, and 6 a reference check. | Correct | Step table: 10, 6 and 6 of 22 solutions jobs. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49 | 2026-12-23 |
| P-18 | paths.js, job fde, about | You sit with a customer, turn a vague problem into software, and make it work in their systems. | Correct | Posting table for 274 forward deployed postings: working at or inside the customer 50%, ambiguity 41%, Python 79%. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 76 to 100 | 2026-12-23 |
| P-19 | paths.js, job fde, sure, first sentence | Counted in 25 jobs that print their steps, 45 and 55 reports (two counts), 274 postings, and 10 named employers. | Correct | steps.tsv has 25 FDE rows and reports.tsv 45 FDE reports; note 33 counts 55 forward deployed reports; the posting table counts 274; the count note names 10 employers. The new second sentence is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/se-fde-interviews-2026-12-22/steps.tsv; research_notes/se-fde-interviews-2026-12-22/reports.tsv; research/33-design-rounds-second-pass-2026-12-22.md, line 14; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 62 | 2026-12-23 |
| P-20 | paths.js, job fde, round recruiter, items | more: recruiter, why, rounds-fde. less: leader. | Correct | Count note: motivation and fit screens in candidate reports; the founder or senior leader comes later in most loops. The new More item `project` with its reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 170 | 2026-12-23 |
| P-21 | paths.js, job fde, round code, time | up to 90 minutes | Correct | Count note: 45 to 60 minutes is usual, and ElevenLabs's online test is 60 minutes. Provectus prints a 1.5 hour live building session. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 62 and 70; research_notes/Solutions and GTM prep verification/se_guide_part2_facts.md, line 97 | 2026-12-23 |
| P-22 | paths.js, job fde, round code, what, first two sentences | In 14 of 45 reports there is live code or debugging, and 4 of those 14 describe a classic puzzle. The usual tasks: read a messy file, call an API, repair code that somebody else wrote. | Correct | Count note: 14 of 45 reports; 4 of the 14 a classic algorithm problem; read data, build a small feature, call an API. The new third sentence is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 62 | 2026-12-23 |
| P-23 | paths.js, job fde, round code, reason of tests | A timed online test comes first at 3 of 10 named employers, such as ElevenLabs. | Partly right | Count note: an automated online coding test at 3 of 10 employers (Palantir as one option, ElevenLabs, Salesforce in one report). It does not come first: at ElevenLabs a 30-minute recruiter call comes first and, according to a prep site, the 60-minute CodeSignal test right after it. The ElevenLabs posting prints no steps. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 50 and 70; https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview; https://jobs.ashbyhq.com/ElevenLabs/6c4c57c1-ec72-42ba-af3a-eb7aebbde2e6 | 2026-12-23 |
| P-24 | paths.js, job fde, round code, reason of code-puzzle (added at about 13:45) | and Palantir and ElevenLabs start with a timed online test. | Partly right | Both start with a recruiter call. At Palantir the technical screen after it is live coding or a HackerRank test; at ElevenLabs the CodeSignal test comes right after the recruiter call, according to a prep site. The first half of the reason (classic problems at Palantir, Scale AI and Decagon) comes from the 2026 question bank and is not checked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 44 and 50; https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview | 2026-12-23 |
| P-25 | paths.js, job fde, round code, reason of sql, first part | Palantir's learning round can use a made-up language like SQL | Correct | Count note: technical comprehension in an invented language like SQL, in the learning interview. The second part (a 2025 Databricks loop) comes from the 2026 question bank and is not checked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 76 and 169 | 2026-12-23 |
| P-26 | paths.js, job fde, round case, time | 75 minutes to 2 hours | Partly right | Count note: 45 to 90 minutes of talk. Note 31: two hours at Zymbly, 75 minutes at Turing Labs and 90 minutes at Provectus. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 63; research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 139 and 140 | 2026-12-23 |
| P-27 | paths.js, job fde, round case, what and items | 14 of 25 jobs have a case, or an exercise close to the job. You ask, choose a small first version, and say how you would measure it. less: advise ("Scope, saying no with options, and feedback to the product team.") | Correct | Step table: a case or an exercise close to the job in 14 of 25 forward deployed jobs. The advise reason describes the subject. The move of `explain` to More with a reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49 | 2026-12-23 |
| P-28 | paths.js, job fde, round design, what and items | AI systems lead the list: 18 of 56 reports and exercises are about one. Questions about your choices come next, with 14. | Correct | Note 33: 18 of 56; trade-offs or pushback next with 14. | research/33-design-rounds-second-pass-2026-12-22.md, line 10 | 2026-12-23 |
| P-29 | paths.js, job fde, round takehome, what and items | 12 of 45 reports had one, and 6 of 25 jobs print it. You explain it afterwards. | Correct | Count note: take-home in 12 of 45 reports and 6 of 25 jobs, then a review. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 69 | 2026-12-23 |
| P-30 | paths.js, job fde, round enable, time | 30 to 60 minutes | Partly right | Count note: a teaching session of about 15 minutes in 4 of 12 sources; the 4 builds are take-homes (HappyRobot, Voyado). No source gives 30 to 60 minutes. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 430 to 445 | 2026-12-23 |
| P-31 | paths.js, job fde, round enable, what and items | In 12 sources about them, 4 have a teaching session and 4 an AI or low-code flow that you build and explain. more: rounds-similar ("Start with the topic "Product enablement engineer".") | Correct | Count note: 4 of 12 and 4 of 12. The se topic `enablement` is titled exactly "Product enablement engineer". | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 430 to 445; site/data/interview/se-topics-2.js | 2026-12-23 |
| P-32 | paths.js, job fde, round trial | Time "half a day or more". 8 of 25 jobs have one: you work with the team on something real or close to it. | Correct | Step table: a trial of half a day or more in 8 of 25 forward deployed jobs. Count note: half a day to two days. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 74 | 2026-12-23 |
| P-33 | paths.js, job fde, round final | 18 of 25 jobs name a founder or another senior leader. Sometimes it is the first call, so prepare it early. | Correct | Step table: 18 of 25. In steps.tsv the first step is a founder, the CEO or the CTO in 6 of the 25 forward deployed jobs (Parambil, Mercura, Tesora, Arini, Oway, Clicks Health). | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, line 10; research_notes/se-fde-interviews-2026-12-22/steps.tsv | 2026-12-23 |
| P-34 | paths.js, job implementation, about | You bring a customer from the contract to daily use, and keep it working. | Correct | Of 28 implementation postings, 50% name going live and 57% troubleshooting. | research/33-design-rounds-second-pass-2026-12-22.md, line 47 | 2026-12-23 |
| P-35 | paths.js, job implementation, sure, first two sentences | Counted per employer, mostly from search snippets of review sites: 24 employers for implementation engineers, 8 for implementation analysts, 7 for integration engineers, and 9 reports on AWS Professional Services. Also 7 customer success jobs that print their steps, and 28 postings. | Correct | Count note: N = 24, N = 8 and N = 7 employers, and 9 AWS reports, mostly from search snippets; step table: 7 customer success jobs; note 33: 28 postings. The new third sentence is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, sections 3 to 5; research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49; research/33-design-rounds-second-pass-2026-12-22.md, line 47 | 2026-12-23 |
| P-36 | paths.js, job implementation, round recruiter, items | more: recruiter, why, rounds-similar. | Correct | Count note: the recruiter screen at 11 of 24 implementation employers and 3 of 7 integration employers (More important). | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 358 to 385 | 2026-12-23 |
| P-37 | paths.js, job implementation, round tech, what, first and third sentences | Of 28 postings for implementation, 71% name APIs or integrations, 57% troubleshooting, 50% going live, and 39% SQL or data models. ... No dated report has a troubleshooting case. | Correct | Note 33: 71%, 57%, 50% and 39% of 28 postings. Count note: 0 of 24 implementation employers ask about troubleshooting. At 13:35 the second sentence read "SQL and API work at 2 of 24 implementation employers each, and going live at none", which matched the count note; its new bank counts are not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research/33-design-rounds-second-pass-2026-12-22.md, line 47; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 375 | 2026-12-23 |
| P-38 | paths.js, job implementation, round tech, More items | more: api, design-connect (and signin, moved to More with a reason at about 13:45) | Correct | More fits the job: 71% of implementation postings name APIs or integrations. The count note tags API work Less for implementation engineers (2 of 24 employers), but the 2026 question bank added today counts 10 of 75 questions on APIs, keys, webhooks or data formats. No change proposed. The signin reason (Blend and Adyen) is not checked here. | research/33-design-rounds-second-pass-2026-12-22.md, line 47; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 369 | 2026-12-23 |
| P-39 | paths.js, job implementation, round tech, Less items and reasons | less: method, design-live, pm-implement, sql, patterns, api-fault, http, reconcile, db-change, limit, monitoring ("For observability companies such as Honeycomb and Observe."), health ("If the customer is in healthcare: 34 of the 170 saved postings name it, 7 of them implementation jobs.") | Correct | Count note: going live and troubleshooting 0 of 24, SQL 2 of 24 (Less). Recount by script: 34 saved postings name healthcare; 8 of them land first on implementation, one of them a data engineer consultant, so 7 implementation jobs is fair. Honeycomb and Observe sell observability software. `pm-implement` was added by another session at 13:41; Less fits the 0 of 24 on going live. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 365 to 376; career-data/jds (script) | 2026-12-23 |
| P-40 | paths.js, job implementation, round customer, what | A case study or take-home is the main item, at 12 of 24 implementation employers, and 7 of 24 have you present it. A mock customer call appears at 3 of 24, and 5 of 7 customer success jobs have a presentation. | Partly right | 12 of 24 and 3 of 24 are right. The 7 of 24 is "a presentation of a case, of a topic you choose, or a demo", so "present it" is narrower than the count. In the step table, 5 of 7 customer success jobs have "a demo or a presentation". | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 267 to 284; research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, lines 36 to 49 | 2026-12-23 |
| P-41 | paths.js, job implementation, round customer, tag of roleplay | more: ... roleplay ... | Partly right | Count note: a mock customer call is Less important for implementation engineers (3 of 24, but a whole round of 30 to 60 minutes where it appears) and Can skip for integration engineers (0 of 7). Agave prints a 30-minute mock onboarding call. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 367 and 391; https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer | 2026-12-23 |
| P-42 | paths.js, job implementation, round customer, tag of tam-account (added by another session at 13:20) | more: ... 'tam-account' ... | Partly right | Note 28: for technical account managers, a presentation in 3 of 5 processes that employers publish, and a presentation or role play in 6 of 17 candidate texts (5 of them at one company); account management in 2 of 5 and 0 of 17. That supports More for TAM titles, but this round serves every title on the sheet, and the implementation counts have no account review. | research/28-support-interview-topics-2026-12-22.md, lines 161 to 173 | 2026-12-23 |
| P-43 | paths.js, job implementation, round customer, reason of advise | Consulting is named in 28 of the 170 saved postings, and feedback to the product team in 26, most of them implementation jobs. | Partly right | Recount by script: "consulting" or "consultative" in 28 files, 10 of which land first on implementation, so not most. The 26 for feedback could not be reproduced: five search patterns give 16, 17, 23, 29 and 6 files, and implementation is the largest family each time (10, 10, 8, 13 and 3). | career-data/jds (script) | 2026-12-23 |
| P-44 | paths.js, job implementation, round customer, other items | more: onboarding, explain, discovery. less: angry, project, vague, plan, pm-people, demo, writing, products, metrics. | Correct | Count note: presenting a case or a topic 7 of 24 (More); product knowledge, project plan and priorities 2 of 24 each (Less). | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 358 to 376 | 2026-12-23 |
| P-45 | paths.js, job implementation, round takehome, items | more: takehome, onboarding. less: writing, reconcile, tam-account. | Correct | Count note: a case study or take-home at 12 of 24 (More). Less fits tam-account, which matters for TAM titles only. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 360 | 2026-12-23 |
| P-46 | paths.js, job implementation, round build, time and what | time: a take-home, or 1 to 2 hours live. what: 5 of 7 integration engineer employers have you build against an API, as a take-home or live: ... | Partly right | Count note: the 5 builds are a Blend take-home, a small API task at Heidi, a Stripe case with a working demo, an InsideTrack exercise and an Unqork take-home. No source gives a live build of 1 to 2 hours. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 291 to 302 | 2026-12-23 |
| P-47 | paths.js, job implementation, round build, items | more: rounds-similar ("Start with the topic "Integration engineer"."), api, code-data, design-connect, api-fault. less: signin, takehome, scripts, ai-tools. | Correct | Count note: a build against an API 5 of 7 (More); authentication 1 of 7 (Less). The se topic `integration` is titled exactly "Integration engineer". The new Less item code-puzzle with its reason (Tennr, Govini) is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 378 to 391; site/data/interview/se-topics-2.js | 2026-12-23 |
| P-48 | paths.js, job implementation, round test | Time "15 to 60 minutes". For implementation analysts, timed tests are most of the evidence: SQL at 6 of 8 employers and Excel at 4 of 8. | Correct | Count note: SQL test 6 of 8, Excel test 4 of 8; Enforce about 15 minutes, ContactEngine a 1-hour questionnaire. The new second sentence is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 248 to 252 | 2026-12-23 |
| P-49 | paths.js, job implementation, round aws, time | 45 to 60 minutes each | Partly right | Count note: the phone screen is about 1 hour, and each loop interview about 1 hour, 5 to 7 hours in all. AWS gives 10 to 20 minutes for the work style test and 20 to 60 minutes for the work sample, and no length for the interviews. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 511 and 512; https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| P-50 | paths.js, job implementation, round aws, what and items | For delivery consultants at AWS Professional Services, 7 of 9 reports describe Leadership Principle questions and 6 of 9 a phone screen on cloud basics. AWS also prints work style and work sample tests. more: rounds-similar ("Start with the topic "Delivery consultant"."), stories, aws-core, net-short, tests. | Correct | Count note: 7 of 9 and 6 of 9. AWS prints both tests. The se topic `delivery` is titled exactly "Delivery consultant". The new Less items code-puzzle and ml with reasons are not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 510 and 511; https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| P-51 | paths.js, job implementation, round final | 6 of 7 customer success jobs name a founder or another senior leader. | Correct | Step table: 6 of 7. | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, line 10 | 2026-12-23 |
| P-52 | paths.js, job bizops, about | You keep the numbers, the tools and the processes of a sales or business team in order. | Correct | The Clipboard and Kin postings and the Leidos posting describe pipeline data, CRM data quality and reporting. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc; https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| P-53 | paths.js, job bizops, sure, counts | Counted in 21 process descriptions: a case in 16, a take-home in 9, a walkthrough or presentation in 7, and a timed SQL or Excel test in 1. Most come from summaries of review sites. Clipboard prints its steps. For growth operations at a government contractor: 8 postings | Correct | Count note: 16, 9, 7 and 1 of 21; 8 growth operations postings. The new sentence on the 2026 question bank is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 16, 20 and 56 to 59 | 2026-12-23 |
| P-54 | paths.js, job bizops, sure, Leidos reports | and 4 Leidos reports for other jobs, mostly from before 2024. | Partly right | Count note: L1 is from 2018 and L2 from 2017; L3 and L4 have no date. So 2 of 4 are from before 2024, and the other 2 cannot be dated. The count note's own summary (line 207) has the same overstatement. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 175 and 207 | 2026-12-23 |
| P-55 | paths.js, job bizops, round recruiter, items | more: recruiter, why, rounds-revops. less: rounds-analyst. | Correct | Matches the count note tags for sales and revenue operations. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 300 to 330 | 2026-12-23 |
| P-56 | paths.js, job bizops, round takehome, what | In 9 of 21 descriptions. An analysis is a file of deals or accounts and a question. A build is a small working system on a fictional company: at Clipboard about 2 hours within 48 hours, with AI tools encouraged. | Correct | Count note: 9 of 21. Clipboard (live posting and saved copy): a practical assessment of about 2 hours on a fictional company, a mock website and a CRM, 48 hours to finish it, AI tools encouraged; the walkthrough then demos what you built. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, line 57; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; career-data/jds/058 | 2026-12-23 |
| P-57 | paths.js, job bizops, round takehome, items | more: takehome, ops-case, crm-data, reconcile, quality, ai-tools, salesops. less: sql, explain. | Correct | Matches the count note tags. The move of `excel` to More with a reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 300 to 330 | 2026-12-23 |
| P-58 | paths.js, job bizops, round walkthrough | Time "about 30 minutes". In 7 of 21 descriptions you present or walk through your work. At Clipboard you demo what you built, explain your decisions, and make a small live change to your system. | Correct | Count note: 7 of 21. Clipboard: a 30-minute technical walkthrough with a demo, your decisions and a small live change to your system. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, line 58; https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| P-59 | paths.js, job bizops, round tech, what, Kin | Clipboard calls SQL and Python strong pluses, and Kin requires basic SQL. | Partly right | Clipboard: SQL and Python experience are strong pluses. Kin lists basic SQL and familiarity with Looker or a similar reporting platform, "or the ability to pick them up quickly", among what you will bring; SQL with joins and aggregation is a bonus. So "requires" is too strong. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc; career-data/jds/070, lines 74 and 83 | 2026-12-23 |
| P-60 | paths.js, job bizops, round tech, items and the pm-agile reason | more: salesops, crm-data, sql, excel, reconcile, pm-agile ("For business analyst titles: user stories, acceptance criteria and process maps."). less: routing, metrics, dash, design-connect, powerbi, quality. | Correct | Saved postings: acceptance criteria in 2 business analyst postings, user stories and acceptance criteria in a technical product analyst posting (note 11, line 52), and process maps or flows in 3 analyst or consultant postings. Excel: the count note tags it Less (More for Leidos, whose posting asks for advanced Excel), but the 2026 question bank added today finds Excel tested more often than SQL, so More is fair. | career-data/jds (script); research/11-analyst-hiring.md, line 52; research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, line 316; https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| P-61 | paths.js, job bizops, round case, what and items | A case is in 16 of 21 descriptions. A number moved or a team wants to grow: find where the deals get lost, and end with one recommendation and the number behind it. | Correct | Count note: 16 of 21; analyze a data set and recommend in 5 of 21. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 56 and 60 | 2026-12-23 |
| P-62 | paths.js, job bizops, round case, reason of pm-agile | More important for business analyst titles: the case can be a set of requirements to write. | Cannot verify | No source in the notes describes a case where you write requirements. The Leidos business analyst report (L3) has a group case, a behavioral panel on the resume, Agile and Scrum questions and basic Excel, but does not say what the case was. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, line 174 | 2026-12-23 |
| P-63 | paths.js, job bizops, round manager | At Clipboard: 30 minutes on communication, ownership, judgment, and how you work when the task is unclear. | Correct | Clipboard: a 30-minute talk with the manager on communication, ownership, judgment and how you operate under ambiguity. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; career-data/jds/058 | 2026-12-23 |
| P-64 | paths.js, job bizops, round panel, time | about 45 minutes | Correct | L4: a panel of about 45 minutes. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, line 175 | 2026-12-23 |
| P-65 | paths.js, job bizops, round panel, what, first sentence | All 4 Leidos reports we found, for other jobs, describe a panel of two to four people with behavioral questions and questions on your resume. | Partly right | L1 (2018, intern): two panels of two, four interviewers in all, behavioral. L2 (2017): "straightforward and behavioral", no panel. L3 (business analyst): a behavioral panel on the resume. L4 (business analyst): a panel of 3 or more, from the resume to domain knowledge. So 3 of 4 describe a panel. The next two sentences (group case and basic Excel in one; no take-home) are right. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 175 | 2026-12-23 |
| P-66 | paths.js, job bizops, round panel, items | more: stories, growth-ops, project. less: salesops, crm-data, ai-tools. | Correct | The panels ask behavioral and resume questions; growth operations postings name pipeline reviews. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 196 | 2026-12-23 |
| P-67 | paths.js, job gtm, about | You build the systems that find possible customers, add facts about them, rank them and reach them, often with Clay, APIs and AI. At Clay the same title is also a customer-facing technical seller. | Correct | Count note: enrichment 18, APIs or webhooks 17, Clay 14 and AI in all 20 of the GTM employers; at Clay a GTM engineer is also a customer-facing technical seller. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, lines 189 and 208 | 2026-12-23 |
| P-68 | paths.js, job gtm, sure | Counted in 8 startup postings that print their steps, and in the postings of 20 employers. None of the 8 prints a mock discovery call or a product demo ... No loop from a large company was found. | Correct | The 8 loops read today: none has a mock discovery call or a product demo. The added clause on a 2026 Clay review and the sentence on the question bank are not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, lines 189 to 208; the 8 posting links in W-13 to W-20 | 2026-12-23 |
| P-69 | paths.js, job gtm, round founder, time | 15 to 60 minutes | Correct | Bluejay CEO 15 minutes, Harper founder 15, Reason founders 25, Weave CEO 30 and 60, Lumana VP 45. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer; https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer; https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c | 2026-12-23 |
| P-70 | paths.js, job gtm, round founder, what | 6 of 8 printed loops have a call with a founder, the CEO or another executive, usually first, and one more has a vice president. | Partly right | The 6: Bluejay, Harper, Reason, Weave, Secfix (the co-founder, last step) and lemlist (the CEO, after a first talk with its VP Growth); Lumana has its VP of GTM Engineering. The founder or CEO call is the first step at Bluejay, Harper and Reason; Weave's first 15-minute call does not say who leads it. So it is first in at least 3 of the 6, which does not show "usually". | the 8 posting links in W-13 to W-20 | 2026-12-23 |
| P-71 | paths.js, job gtm, round founder, items | more: why, project, leader. less: recruiter, questions. | Correct | Matches the GTM tags in the count note. The new Less item worktools with its reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, lines 262 to 291 | 2026-12-23 |
| P-72 | paths.js, job gtm, round takehome, what | 4 of 8 printed loops have a take-home or a timed use case, from a few hours to about 10, and 2 say a walkthrough with the team follows. | Correct | Bluejay: a paid take-home of a few hours, then a 30-minute review. lemlist: a 48-hour use case and a debrief. Lumana: 3 business days. Secfix: about 8 to 10 hours within 7 days. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76; https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c; https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf | 2026-12-23 |
| P-73 | paths.js, job gtm, round takehome, items | more: gtm-build, takehome, ai-tools. less: crm-data, api, scripts. | Correct | Count note: GTM build skills More important. The new Less item discovery with its reason is not checked here. Added by another session at about 13:45 from the 2026 question bank (research note 45, not yet in research/); that part was not rechecked here. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 271 | 2026-12-23 |
| P-74 | paths.js, job gtm, round live, time | 30 to 90 minutes | Correct | Bluejay: a 30-minute review plus a live session; Reason: a 45-minute live sprint; Secfix: about 90 minutes with live coding; Weave: a 30-minute CTO talk. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer; https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf; https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer | 2026-12-23 |
| P-75 | paths.js, job gtm, round live, what | 3 of 8 printed loops have a live build or live coding, and 3 a technical talk with an engineer or the CTO. | Partly right | The 3 live parts: Secfix live coding, Bluejay a live session on a different systems problem, and Reason a 45-minute live distribution and video sprint, which is neither a build nor coding. The 3 technical talks: Weave's CTO, Harper's technical conversation and HUD's 2 technical interviews; only Weave names who leads it. | https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf; https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer; https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer; https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | 2026-12-23 |
| P-76 | paths.js, job gtm, round live, items | more: api, code-data, gtm-build. less: sql, scripts, routing, crm-data. | Correct | APIs or webhooks in 17 of 20 GTM employers; live coding at Secfix. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 208 | 2026-12-23 |
| P-77 | paths.js, job gtm, round trial | Time "1 to 5 days". 3 of 8 printed loops have a work trial with the team, and 2 of the 3 say it is paid. | Correct | Reason: a paid trial of 1 to 3 days. Weave: a paid trial of 3 to 5 days. HUD: a 5-day work trial, pay not stated. | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer; https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer; https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | 2026-12-23 |
| P-78 | paths.js, job gtm, round final | 4 of 8 printed loops have a team meeting, a panel or a fit talk, and 2 ask for references. | Correct | Bluejay: a 30-minute team meetup and references. lemlist: a fit check and references. Lumana: a 45-minute onsite panel. Harper: an on-site. Reason asks for no references. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76; https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| T-01 | site/map.js findJobs, the 17 titles in the task | Each title lands first on its family. | Correct | Solutions Engineer, Sales Engineer, Junior Sales Engineer, Associate Solutions Engineer and Partner Solutions Architect: solutions. Presales Consultant: solutions, implementation. Forward Deployed Engineer, Foundry Deployment Strategist and Product Enablement Engineer: fde. Implementation Engineer, Implementation Analyst, Integration Engineer and Delivery Consultant: implementation. GTM Engineer: gtm, bizops. Sales Operations Analyst, Revenue Operations Analyst and Growth Operations Analyst: bizops. | site/map.js, function findJobs; site/data/paths.js (script) | 2026-12-23 |
| T-02 | paths.js, the also lists of the five families | 20 titles in the also lists | Correct | 19 of 20 land first on their own family. Customer Engineer gives solutions, support, implementation. The miss is GTM Systems Engineer (T-04). | site/data/paths.js (script) | 2026-12-23 |
| T-03 | paths.js, the also lists, Customer Engineer | Customer Engineer on the solutions sheet | Correct | It lands first on solutions, then support and implementation. | site/data/paths.js (script) | 2026-12-23 |
| T-04 | paths.js, job devops, match | release engineer\|systems engineer\|observability | Partly right | GTM Systems Engineer, a title in the gtm also list, matches "systems engineer" in the devops pattern and lands first on devops (devops, gtm, bizops). With the change, it lands on gtm, bizops; no other of 372 test titles changes family. | site/data/paths.js; scratch test of 372 titles | 2026-12-23 |
| T-05 | paths.js, job implementation, match | integration (engineer\|specialist\|analyst) | Partly right | The plural form common in postings (Integrations Engineer, Integrations Specialist) matches no family. These were test titles, not titles in the saved postings. | site/data/paths.js (script) | 2026-12-23 |
| T-06 | paths.js, job dc-tech, match | data ?cent(er\|re) (technician\|operations tech)\|break | Partly right | A test title, Data Center Field Engineer, lands only on fde, because the fde pattern has "field engineer". With the change it lands on dc-tech first. | site/data/paths.js (script) | 2026-12-23 |
| T-07 | paths.js, job bizops, match | business development operations\|\bbd operations\|capture analyst\| | Partly right | Test titles such as Sales Strategy and Operations Analyst, Revenue Strategy & Operations Analyst and Business Strategy and Operations Manager match no family. | site/data/paths.js (script) | 2026-12-23 |
| S-01 | site/data/subjects.js, subject rounds-solutions | Solutions engineer interviews, round by round. read: se#loopse se#junior; deeper: sol-loop se#leaveout; all: seloop | Correct | Every key resolves: se topics loopse, junior and leaveout, the study guide section sol-loop and the term set seloop. | site/data/subjects.js (script) | 2026-12-23 |
| S-02 | site/data/subjects.js, subject rounds-similar | Architect, partner, account manager, implementation, integration, delivery and enablement interviews | Correct | Every read key resolves, including the five new se topics junior, partner, integration, delivery and enablement. | site/data/subjects.js (script) | 2026-12-23 |
| S-03 | site/data/subjects.js, subject rounds-revops | read: revops#loop revops#kinds revops#walkthrough revops#ownership; deeper: revops#leaveout | Correct | All five keys are revops topics; the can text matches the walkthrough and take-home topics. | site/data/subjects.js; site/data/interview/revops-topics-1.js (script) | 2026-12-23 |
| S-04 | site/data/subjects.js, subject salesops | read: revops#funnel revops#winrate revops#coverage revops#forecast; deeper: ana-sales; rest: salesops | Correct | All keys resolve, and the four topics cover win rate, stage conversion, coverage and forecast error, as the can text says. | site/data/subjects.js (script) | 2026-12-23 |
| S-05 | site/data/subjects.js, subject crm-data | read: revops#dupes revops#bulk revops#hygiene revops#objects, and 16 questions | Correct | All keys resolve; the 16 questions are about duplicates, data entry and bulk changes. | site/data/subjects.js; site/data/q/salesops.js (script) | 2026-12-23 |
| S-06 | site/data/subjects.js, subject routing | read: revops#routing revops#territory revops#capacity; q: so-13 so-14 so-30 | Correct | so-13 is on lead routing, so-14 on a ramping rep and so-30 on capacity. | site/data/subjects.js; site/data/q/salesops.js | 2026-12-23 |
| S-07 | site/data/subjects.js, subject ops-case | read: revops#bottleneck revops#sqlops; q: so-18 so-21 so-25 | Correct | The three questions are on the case, SOQL and the bottleneck. | site/data/subjects.js; site/data/q/salesops.js | 2026-12-23 |
| S-08 | site/data/subjects.js, subject gtm-build | read: revops#gtmloop revops#enrich revops#gtmmeasure; q: so-36 so-37 so-42 so-43 | Correct | so-36 is on reply rate, so-37 on A/B tests of prompts, so-42 on spam rate and so-43 on GTM rounds. | site/data/subjects.js; site/data/q/salesops.js | 2026-12-23 |
| S-09 | site/data/subjects.js, subject growth-ops | Explain pipeline reviews, win rate by count and by value, PWin, gate reviews, color teams and federal award data. q: so-38 so-39 so-40 so-41 | Correct | The five read topics (govpipe, capture, update, colors, feddata) cover each part of the can text; so-38 is on win rate by count and value, so-39 on IDIQ, so-40 on Red team against a gate, so-41 on opportunities. | site/data/subjects.js; site/data/interview/revops-topics-1.js; site/data/q/salesops.js | 2026-12-23 |
| S-10 | site/data/subjects.js, subject ai-tools | read: support#y-ai incident#ai-work devops#ai se#aicoding revops#aiwork psk-aicode | Correct | All six keys resolve. | site/data/subjects.js (script) | 2026-12-23 |
| N-01 | research/36-solutions-gtm-verification-2026-12-23.md, line 9 | 709 claims ... and 166 more in the new sales and revenue operations guide (101 rows) and its new questions and terms (65 rows). | Correct | 109 + 158 + 159 + 201 + 82 = 709 and 101 + 65 = 166, as in the area table. | research/36-solutions-gtm-verification-2026-12-23.md, lines 18 to 26 (script) | 2026-12-23 |
| N-02 | research/36-solutions-gtm-verification-2026-12-23.md, lines 20 to 25, results per area | design 101 correct, 4 partly right, 4 cannot verify; solutions first half 143, 12, 2, 1 out of date; second half 138, 6, 15; study guides 160, 12, 29; sales operations material; new guide 54, 36, 3, 8 and 39, 12, 7, 2, 5 | Correct | Recounted from the notes files by script. In the sales operations material, the 55 correct include 1 row marked correct for fiscal 2022. | the notes files named in the table (script) | 2026-12-23 |
| N-03 | research/36-solutions-gtm-verification-2026-12-23.md, line 10 | 58 = 4 + 23 + 31 fixes, 7 smaller improvements, 4 old links; 90 corrections = 65 + 25 | Correct | The fix logs add up to these totals. | the fix logs in research_notes/Solutions and GTM prep verification/ (script) | 2026-12-23 |
| N-04 | research/36-solutions-gtm-verification-2026-12-23.md, lines 11 and 12 | 32 topics (27 and 5), 18 quiz questions, 30 terms, 6 subjects, a GTM sheet with 5 rounds, 6 new rounds; 18 tags changed; 12 table rows, 14 items and 5 questions tagged | Correct | Counted in the site files: 27 revops topics, 5 new se topics, questions so-26 to so-43, 29 terms plus 1, the gtm job with 5 rounds. | site/data (script) | 2026-12-23 |
| N-05 | research/36-solutions-gtm-verification-2026-12-23.md, line 28 and the sources | 68 facts; 31 new sources | Correct | The facts file has 68 rows; se-sources now has 161 sources. | research_notes/Solutions and GTM prep verification/revops_facts_and_salesops_check.md; site/data/interview/se-sources.js (script) | 2026-12-23 |
| N-06 | research/36-solutions-gtm-verification-2026-12-23.md, line 160, structure | 19 key ideas, a method in 6 steps, and 43 practice questions with model answers. It serves the roles analyst and solutions. | Correct | revops-review.js: 19 ideas and a method of 6 steps; revops-practice.js: 43 questions; roles analyst and solutions; 69 sources. | site/data/interview/revops-*.js (script) | 2026-12-23 |
| N-07 | research/36-solutions-gtm-verification-2026-12-23.md, line 160, groups | 27 topics in 7 groups | Wrong | The revops guide has 8 topic groups. | site/data/interview/revops-topics-1.js and revops-topics-2.js (script) | 2026-12-23 |
| N-08 | research/36-solutions-gtm-verification-2026-12-23.md, line 160, sources | and every source is a page that was opened on 2026-12-23. | Partly right | Three sources are Glassdoor pages, which refuse automated reads; line 142 of the same note says they needed the count note beside them. | research/36-solutions-gtm-verification-2026-12-23.md, line 142; site/data/interview/revops-sources.js | 2026-12-23 |
| N-09 | research/36-solutions-gtm-verification-2026-12-23.md, line 142 | the 21 descriptions include 3 postings, so there are 18 candidate reports. Three Glassdoor citations needed the count note beside them | Correct | 21 - 3 = 18; the three Glassdoor sources are g_rippling, g_linkedin and g_leidos. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md; site/data/interview/revops-sources.js | 2026-12-23 |
| N-10 | research/36-solutions-gtm-verification-2026-12-23.md, lines 166 to 192, the topic table | Group, topic, tag and reason for the 27 topics | Correct | Compared by script with revops-topics-1.js and revops-topics-2.js: every group, title, tag and reason matches the site. The counts inside some reasons are judged in the rows below. | site/data/interview/revops-topics-*.js (script) | 2026-12-23 |
| N-11 | research/36-solutions-gtm-verification-2026-12-23.md, line 171, gtmloop | and 6 of 8 include a founder. | Wrong | A founder is in 5 of the 8 loops; a founder or the CEO in 6 of 8, because lemlist's step is with its CEO, who is not its founder. Agrees with I-25 and GL-7b in revops_rounds_gtm_check.md. | research_notes/Solutions and GTM prep second review/revops_rounds_gtm_check.md; https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76 | 2026-12-23 |
| N-12 | research/36-solutions-gtm-verification-2026-12-23.md, line 174, govpipe | Pipeline reporting is named in 6 of 8 analyst postings for growth or business development operations | Partly right | G7, read today, asks for pipeline tracking, pipeline dashboards and win and loss analyses, so by the note's rule the count is 7 of 8. Same fix as RX-2 in revops_growth_and_terms_check.md. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-13 | research/36-solutions-gtm-verification-2026-12-23.md, line 175, capture | and PWin or a competitive assessment in 2 of 8. | Partly right | G7 names competitor intelligence. Same fix as RX-3. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-14 | research/36-solutions-gtm-verification-2026-12-23.md, line 176, colors, first sentence | Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions. | Partly right | G7 has the analyst schedule Pink, Red and Gold reviews and track action items; the other posting (G6) has the analyst support the reviews. Same fix as RX-4. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-15 | research/36-solutions-gtm-verification-2026-12-23.md, line 176, colors, second sentence | Who leads them differs by company. | Cannot verify | No source says who leads the reviews; G7 has the analyst work with capture and proposal managers. Line 337 of this note lists "who leads color reviews" among claims no source confirms. T-34 in revops_growth_and_terms_check.md accepts the sentence as a hedge; I would state only what the postings say. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research/36-solutions-gtm-verification-2026-12-23.md, line 337 | 2026-12-23 |
| N-16 | research/36-solutions-gtm-verification-2026-12-23.md, line 177, feddata | Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns. | Partly right | G7 has a section on lead generation and federal market intelligence (procurement portals, RFIs, RFPs, Sources Sought, agency budgets). Same fix as RX-5; its second half rests on that file's reading of the other postings. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-17 | research/36-solutions-gtm-verification-2026-12-23.md, line 178, update | Executive reporting is named in 2 of 8 growth operations postings | Partly right | G7 asks for executive briefings and QBR presentations, and the analyst reports to the Chief Growth Officer. Same fix as RX-6. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-18 | research/36-solutions-gtm-verification-2026-12-23.md, line 181, winrate | Pipeline reviews, with numbers such as bookings, awards and win rate, are named in 6 of 8 growth operations postings. | Partly right | By the same rule as line 174, G7 (pipeline dashboards, win and loss analyses, QBR presentations) makes it 7 of 8. The site's winrate why in revops-topics-2.js has the same sentence; V-12 in revops_pipeline_crm_check.md marked it Correct against the count note. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_pipeline_crm_check.md | 2026-12-23 |
| N-19 | research/36-solutions-gtm-verification-2026-12-23.md, line 192, sqlops | SQL is named in 2 of 3 postings: a strong plus at Clipboard and required at Kin. | Partly right | Kin lists basic SQL among what you will bring, with "or the ability to pick them up quickly"; SQL with joins is a bonus. Same wording as RC-23 in revops_pipeline_crm_check.md, which fixes the site. | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc; career-data/jds/070, lines 74 and 83; research_notes/Solutions and GTM prep second review/revops_pipeline_crm_check.md | 2026-12-23 |
| N-20 | research/36-solutions-gtm-verification-2026-12-23.md, line 201 | They are in the group for similar jobs, after "Deployment strategist and deployment manager"; words in the spoken answers 168 to 203 | Correct | The five topics follow strategist in se-topics-2.js; answers have 191 (junior), 168 (partner), 203 (integration), 194 (delivery) and 176 (enablement) words. | site/data/interview/se-topics-2.js (script) | 2026-12-23 |
| N-21 | research/36-solutions-gtm-verification-2026-12-23.md, lines 205 to 207 and 209 | The tags and evidence of junior, partner, integration and enablement | Correct | Tags match the site (junior Less, partner Less, integration More, enablement More) and the counts match the count note; the two enablement postings are saved. | site/data/interview/se-topics-2.js; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md | 2026-12-23 |
| N-22 | research/36-solutions-gtm-verification-2026-12-23.md, line 208, delivery, coding | some coding in 4 of 9 (3 of them say no LeetCode) | Wrong | R8, read today, is a reply from someone in ProServe who says there were no specific coding questions and nothing like LeetCode, only one whiteboard session. So some coding is in 3 of 9 (R1, R5, R10), and 4 of the 9 say there was no LeetCode or no coding question (R1 for the loop, R2, R3, R8). Of the reports with coding, only R1 says no LeetCode, so "3 of them" is wrong too. Agrees with V-60 and V-72 in se_guide_changes_check.md. | https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 497 to 513; research_notes/Solutions and GTM prep second review/se_guide_changes_check.md | 2026-12-23 |
| N-23 | research/36-solutions-gtm-verification-2026-12-23.md, line 208, the other numbers | only 2 of them from 2024 to 2026: Leadership Principles in 7 of 9, a phone screen on cloud basics in 6 of 9, online tests in 2 of 9. At software companies, 3 of 4 similar jobs have a case that you present | Correct | R1 (April 2025) and R10 (October 2025) are the only recent ones; 7, 6 and 2 of 9 match; Akeneo, Salesforce Professional Services and New Relic have a presented case. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 497 to 520 | 2026-12-23 |
| N-24 | research/36-solutions-gtm-verification-2026-12-23.md, line 231 | the counts on it replace the old "Weak: no count of reports". | Partly right | The old text, in commit 6526b47, was "Weak: one employer page and general advice. No count of reports. Ask the recruiter which round comes next." The quote shortens it. | git show 6526b47:site/data/paths.js | 2026-12-23 |
| N-25 | research/36-solutions-gtm-verification-2026-12-23.md, lines 232 and 233 | (gaps 2 to 7) and (gaps 1 and 8) | Correct | They match the numbered gaps in the count notes. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md; research_notes/Solutions and GTM prep verification/coverage_se_presales.md | 2026-12-23 |
| N-26 | research/36-solutions-gtm-verification-2026-12-23.md, line 250, impl | a case, take-home or work sample at 12, presenting it at 7, a mock customer call at 3. | Partly right | The 7 of 24 is presenting a case, a topic you choose, or a demo. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 267 to 284 | 2026-12-23 |
| N-27 | research/36-solutions-gtm-verification-2026-12-23.md, lines 266 to 285, tag changes and items added | The rows on tags and new items | Correct | Each row matches paths.js as of 13:35, except the counts judged in the rows on lines 270 and 281. | site/data/paths.js (script) | 2026-12-23 |
| N-28 | research/36-solutions-gtm-verification-2026-12-23.md, line 270 | 0 of 24 implementation and 0 of 7 integration reports have a troubleshooting case or questions on going live. | Partly right | Both counts are of employers, not reports (N = 24 and N = 7 employers); the integration count also has 4 reports with no employer named. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 267 and 291 | 2026-12-23 |
| N-29 | research/36-solutions-gtm-verification-2026-12-23.md, line 279 | 4 of 7 application forms that were read ask for written answers before any call | Correct | Count note: 4 of 7 forms read ask for free text beyond the basics. | research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 281 | 2026-12-23 |
| N-30 | research/36-solutions-gtm-verification-2026-12-23.md, line 281 | A timed online test comes first at 3 of 10 named employers, such as ElevenLabs | Partly right | As the tests reason on the site: an automated online coding test at 3 of 10, and at ElevenLabs it comes right after the recruiter call, according to a prep site. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, lines 50 and 70; https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview | 2026-12-23 |
| N-31 | research/36-solutions-gtm-verification-2026-12-23.md, lines 296 to 307, the ease table | se 44 topics, 24 More, 139 to 205 words, 14 over 165; design 41, 27 More, 136 to 215, 12 over 165; revops 27, 18 More, 120 to 165, none over 165 | Correct | Recounted from the guide files by script. | site/data/interview (script) | 2026-12-23 |
| N-32 | research/36-solutions-gtm-verification-2026-12-23.md, lines 312 to 322, top 10, items 1, 2, 3, 6, 7 and 8 | The counts in these items | Correct | Each count matches its source (note 31, note 33 and the count notes). | research/31-solutions-and-forward-deployed-interviews-2026-12-22.md; research/33-design-rounds-second-pass-2026-12-22.md; the count notes | 2026-12-23 |
| N-33 | research/36-solutions-gtm-verification-2026-12-23.md, line 316, item 4 | and all 4 Leidos reports describe a behavioral panel. | Partly right | 3 of the 4 describe a panel; L2 calls the interview straightforward and behavioral, with no panel. The other counts in the item (95% of 103, 13 of 45, 7 of 9) are right. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 175; research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 67 | 2026-12-23 |
| N-34 | research/36-solutions-gtm-verification-2026-12-23.md, line 317, item 5 | 18 of 25 forward deployed jobs, 10 of 22 solutions engineer loops and 6 of 8 GTM loops, often as the first call. | Partly right | The counts are right. In steps.tsv the leader is the first step in 6 of the 25 forward deployed jobs and 4 of the 22 solutions jobs (GrowthBook, Finto, SalesJack, Terminal); in the GTM loops, in at least 3 of 8 (Bluejay, Harper, Reason). "Often" is vague for a third of the loops. | research_notes/se-fde-interviews-2026-12-22/steps.tsv; https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| N-35 | research/36-solutions-gtm-verification-2026-12-23.md, line 321, item 9 | and 6 of 8 growth operations postings ask for pipeline reviews. | Partly right | With G7, 7 of 8 ask for pipeline reviews or pipeline reporting, as for line 174. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| N-36 | research/36-solutions-gtm-verification-2026-12-23.md, line 322, item 10 | SQL is tested at 6 of 8 implementation analyst employers, named in the postings of 16 of 20 GTM employers, required at Kin and a strong plus at Clipboard. | Partly right | 6 of 8 and 16 of 20 are right. Kin lists basic SQL among what you will bring, with "or the ability to pick them up quickly", so "required" is too strong. | research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, line 248; research_notes/Solutions and GTM prep verification/coverage_se_presales.md, line 208; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| N-37 | research/36-solutions-gtm-verification-2026-12-23.md, line 332 | the 4 Leidos reports are for other jobs, mostly from before 2024. | Partly right | L1 is from 2018 and L2 from 2017; L3 and L4 have no date. | research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 175 | 2026-12-23 |
| N-38 | research/36-solutions-gtm-verification-2026-12-23.md, line 114 | so-16 still uses an old link that redirects. | Cannot verify | On 2026-12-23 the so-16 address answered automated reads with HTTP 403, so the redirect could not be seen. | site/data/q/salesops.js, so-16 (curl) | 2026-12-23 |
| N-39 | research/36-solutions-gtm-verification-2026-12-23.md, line 331 | the old Salesforce link on so-16, which still redirects; | Cannot verify | As for line 114: HTTP 403 on 2026-12-23. | site/data/q/salesops.js, so-16 (curl) | 2026-12-23 |
| L-01 | research/36-solutions-gtm-verification-2026-12-23.md, all web links | 85 distinct web links | Correct | 73 answered HTTP 200 on the first try, 8 of them after a redirect. | research/36-solutions-gtm-verification-2026-12-23.md (curl) | 2026-12-23 |
| L-02 | research/36-solutions-gtm-verification-2026-12-23.md, the Affirm link | https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions | Correct | HTTP 404 on the first try, then it opened on a second try. | curl | 2026-12-23 |
| L-03 | research/36-solutions-gtm-verification-2026-12-23.md, the otexts link | https://otexts.com/fpp3/accuracy.html | Correct | No answer on the first try; it opens through its redirect. | curl | 2026-12-23 |
| L-04 | research/36-solutions-gtm-verification-2026-12-23.md, relative links | 13 relative links to notes in the repository | Correct | All 13 point to files that exist. | research/36-solutions-gtm-verification-2026-12-23.md (script) | 2026-12-23 |
| L-05 | research/36-solutions-gtm-verification-2026-12-23.md, 10 links refused | 6 developer.salesforce.com pages, 2 Cisco investor releases, the CMS nursing home data dictionary and a BLS article | Cannot verify | Each answered automated reads with HTTP 403 on 2026-12-23. They are not broken, but this check could not read them. revops_growth_and_terms_check.md read 4 of the Salesforce pages in the built-in browser. | curl; research_notes/Solutions and GTM prep second review/revops_growth_and_terms_check.md | 2026-12-23 |
| W-01 | solutions, GitLab panel instructions | Cited for the demo times at GitLab | Correct | Opened: 60 minutes, introductions and brief discovery 10 to 15, a tailored demo 20 to 30, discussion and questions 15 to 20, "only a guideline". The site wording is fixed in the GitLab row of the demo round. | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ | 2026-12-23 |
| W-02 | solutions, Bright Dynamics survey PDF | Cited for 95% of 103 managers, motivation 9.3 and hard skills 6.1 | Correct | Opened; the chart pages were rendered to images to read the shares. Made in May 2023. | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| W-03 | fde, Aced guide to ElevenLabs | Cited for the ElevenLabs loop | Correct | Opened: recruiter about 30 minutes, then a 60-minute CodeSignal test right after it, live coding, a customer case and a founder round, 4 to 5 weeks. A prep site, not the employer. | https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview | 2026-12-23 |
| W-04 | fde, ElevenLabs posting | The employer page for the ElevenLabs loop | Correct | Opened through the Ashby API: it prints the job, but no interview steps, so the order rests on the prep site. | https://jobs.ashbyhq.com/ElevenLabs/6c4c57c1-ec72-42ba-af3a-eb7aebbde2e6 | 2026-12-23 |
| W-05 | fde, Ramp post on forward deployed engineering | Cited for "a bar to pass, not a contest" | Correct | Opened: Ramp grades on four axes and calls the coding round a bar to pass. | https://builders.ramp.com/post/forward-deployed-engineering | 2026-12-23 |
| W-06 | implementation, AWS how we hire | Cited for the AWS online tests | Correct | Opened: a work style test of 10 to 20 minutes and a work sample of 20 to 60 minutes; no length for the phone or loop interviews. | https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| W-07 | implementation, Agave posting | Cited for a mock onboarding call | Correct | Opened: a 30-minute mock onboarding call with a team member as the customer. | https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer | 2026-12-23 |
| W-08 | implementation, AWS ProServe report R8 | R8 in the count note: a 2020 thread on a DevOps consultant interview at AWS ProServe | Correct | Opened: a reply from someone in ProServe says there were no specific coding questions and nothing like LeetCode; the loop had one whiteboard session. So R8 belongs with the reports without coding (see the row for line 208 of note 36). | https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2 | 2026-12-23 |
| W-09 | bizops, Clipboard posting | Cited for the take-home, walkthrough and manager rounds | Correct | Opened through the Ashby API; the steps match the saved copy (about 2 hours within 48 hours, a 30-minute walkthrough with a live change, a 30-minute manager talk). | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| W-10 | bizops, Kin posting | Cited for SQL at Kin | Correct | Opened through the Ashby API; it matches the saved copy (basic SQL in what you will bring, with an alternative; SQL with joins as a bonus). | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| W-11 | bizops, Leidos Growth Operations Analyst posting | Cited for pipeline reviews and Excel | Correct | Opened: posted December 16, 2026; monthly sector and annual CGO pipeline reviews, CRM data quality, sector gate reviews, and advanced proficiency in Excel and AI tools. No color teams. | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| W-12 | bizops, G7 sales operations analyst posting | Counted among the 8 growth operations postings | Correct | Opened (closed December 15, 2026): pipeline tracking and dashboards, win and loss analyses, QBR presentations, federal market intelligence, competitor intelligence, Pink, Red and Gold reviews that the analyst schedules, reports to the Chief Growth Officer. No gate reviews or PWin. | https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz | 2026-12-23 |
| W-13 | gtm, Bluejay posting | One of the 8 printed GTM loops | Correct | Opened: a 15-minute call with the CEO first, a paid take-home of a few hours, a 30-minute review and a live session on another systems problem, a 30-minute team meetup, references. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer | 2026-12-23 |
| W-14 | gtm, Reason posting | One of the 8 printed GTM loops | Correct | Opened: a 25-minute founders call first, a 45-minute live distribution and video sprint, a paid trial of 1 to 3 days, no references. | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| W-15 | gtm, Harper posting | One of the 8 printed GTM loops | Correct | Opened: a 15-minute founder call first, a technical conversation, an on-site. | https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer | 2026-12-23 |
| W-16 | gtm, HUD posting | One of the 8 printed GTM loops | Correct | Opened: 2 technical interviews and a 5-day work trial; it does not say who leads them or whether the trial is paid. | https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | 2026-12-23 |
| W-17 | gtm, Weave posting | One of the 8 printed GTM loops | Correct | Opened: a 15-minute intro call, the CEO for 30 minutes, the CTO for 30, the CEO for 60, a paid trial of 3 to 5 days. | https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer | 2026-12-23 |
| W-18 | gtm, Secfix posting | One of the 8 printed GTM loops | Correct | Opened through the Ashby API: a talent call of about 30 minutes, a take-home of about 8 to 10 hours within 7 days, about 90 minutes with live coding, a final with the co-founder. | https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf | 2026-12-23 |
| W-19 | gtm, lemlist posting | One of the 8 printed GTM loops | Correct | Opened through the Ashby API: a first talk with the VP Growth, a 48-hour use case and a debrief, a fit check, the CEO, references. | https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76 | 2026-12-23 |
| W-20 | gtm, Lumana posting | One of the 8 printed GTM loops | Correct | Opened through the Ashby API: a 30-minute talent call, 45 minutes with the VP of GTM Engineering, a take-home in 3 business days, a 45-minute onsite panel, 30 minutes with HR. | https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c | 2026-12-23 |

## 2. Fixes needed

Each Current occurs exactly once in its file. This was checked by script at the commit above, and again after the fixes before it in this list were applied, so the fixes can be applied in order. In `paths.js` the replacements keep single quotes and the form `['subject-id', 'Reason.']`. In note 36 they keep the tables valid: no fix adds or removes a cell.

### RG-1 (P-07, Partly right): site/data/paths.js, job solutions, round demo, what

Current:
```text
At GitLab: 10 to 15 minutes of questions, 20 to 30 of demo, then a discussion.
```

Replacement:
```text
At GitLab: 10 to 15 minutes of introductions and discovery, 20 to 30 of demo, then a discussion.
```

### RG-2 (P-08, Partly right): site/data/paths.js, job solutions, round demo, time

Current:
```text
short: 'Demo or role play', time: '45 to 90 minutes'
```

Replacement:
```text
short: 'Demo or role play', time: '30 to 90 minutes'
```

### RG-3 (P-23, Partly right): site/data/paths.js, job fde, round code, reason of tests

Current:
```text
['tests', 'A timed online test comes first at 3 of 10 named employers, such as ElevenLabs.']
```

Replacement:
```text
['tests', 'An automated online coding test comes up at 3 of 10 named employers. At ElevenLabs, according to a prep site, it comes right after the recruiter call.']
```

### RG-4 (P-24, Partly right): site/data/paths.js, job fde, round code, reason of code-puzzle

Current:
```text
and Palantir and ElevenLabs start with a timed online test.
```

Replacement:
```text
and at Palantir and ElevenLabs a timed online test can come right after the recruiter call.
```

This text was added by another session at about 13:45. Check that it is still there before applying.

### RG-5 (P-26, Partly right): site/data/paths.js, job fde, round case, time

Current:
```text
short: 'Case', time: '75 minutes to 2 hours'
```

Replacement:
```text
short: 'Case', time: '45 minutes to 2 hours'
```

### RG-6 (P-30, Partly right): site/data/paths.js, job fde, round enable, time

Current:
```text
short: 'Enablement', time: '30 to 60 minutes'
```

Replacement:
```text
short: 'Enablement', time: 'a lesson of about 15 minutes, or a take-home build'
```

### RG-7 (P-40, Partly right): site/data/paths.js, job implementation, round customer, what

Current:
```text
and 7 of 24 have you present it. A mock customer call appears at 3 of 24, and 5 of 7 customer success jobs have a presentation.
```

Replacement:
```text
and 7 of 24 have you present a case, a topic you choose or a demo. A mock customer call appears at 3 of 24, and 5 of 7 customer success jobs have a demo or a presentation.
```

### RG-8 (P-41, Partly right): site/data/paths.js, job implementation, round customer, more and less

Current:
```text
'roleplay', 'explain', 'discovery'], less: ['angry',
```

Replacement:
```text
'explain', 'discovery'], less: [['roleplay', 'A mock customer call is at only 3 of 24 implementation employers, but where it appears it is a whole round of 30 to 60 minutes.'], 'angry',
```

### RG-9 (P-42, Partly right): site/data/paths.js, job implementation, round customer, more

Current:
```text
more: ['onboarding', 'tam-account',
```

Replacement:
```text
more: ['onboarding', ['tam-account', 'For technical account manager titles: 3 of 5 processes that employers publish have a presentation.'],
```

This keeps the tag and says whom it is for. The other way is Less with the reason "More important for technical account manager titles: ...". Its author may prefer to decide.

### RG-10 (P-43, Partly right): site/data/paths.js, job implementation, round customer, reason of advise

Current:
```text
['advise', 'Consulting is named in 28 of the 170 saved postings, and feedback to the product team in 26, most of them implementation jobs.']
```

Replacement:
```text
['advise', 'Consulting is named in 28 of the 170 saved postings, 10 of them implementation jobs, and feedback to the product team comes up most often in implementation jobs.']
```

### RG-11 (P-46, Partly right): site/data/paths.js, job implementation, round build, time and what

Current:
```text
time: 'a take-home, or 1 to 2 hours live', what: '5 of 7 integration engineer employers have you build against an API, as a take-home or live:
```

Replacement:
```text
time: 'often a take-home', what: '5 of 7 integration engineer employers have you build against an API, often as a take-home:
```

### RG-12 (P-49, Partly right): site/data/paths.js, job implementation, round aws, time

Current:
```text
short: 'AWS Professional Services', time: '45 to 60 minutes each'
```

Replacement:
```text
short: 'AWS Professional Services', time: 'about 1 hour each'
```

### RG-13 (P-54, Partly right): site/data/paths.js, job bizops, sure

Current:
```text
and 4 Leidos reports for other jobs, mostly from before 2024.
```

Replacement:
```text
and 4 Leidos reports for other jobs: 2 from 2017 and 2018, and 2 with no date.
```

### RG-14 (P-59, Partly right): site/data/paths.js, job bizops, round tech, what

Current:
```text
and Kin requires basic SQL.
```

Replacement:
```text
and basic SQL is on the list of what Kin wants you to bring.
```

No apostrophe, so the single-quoted string needs no escape.

### RG-15 (P-62, Cannot verify): site/data/paths.js, job bizops, round case, reason of pm-agile

Current:
```text
['pm-agile', 'More important for business analyst titles: the case can be a set of requirements to write.']
```

Replacement:
```text
['pm-agile', 'More important for business analyst titles: a Leidos business analyst report names Agile and Scrum questions.']
```

### RG-16 (P-65, Partly right): site/data/paths.js, job bizops, round panel, what

Current:
```text
All 4 Leidos reports we found, for other jobs, describe a panel of two to four people with behavioral questions and questions on your resume.
```

Replacement:
```text
Of the 4 Leidos reports we found, all for other jobs, 3 describe a panel with behavioral questions or questions on your resume, and the fourth calls the interview straightforward and behavioral.
```

### RG-17 (P-70, Partly right): site/data/paths.js, job gtm, round founder, what

Current:
```text
6 of 8 printed loops have a call with a founder, the CEO or another executive, usually first, and one more has a vice president.
```

Replacement:
```text
6 of 8 printed loops have a call with a founder, the CEO or another executive, and in at least 3 of them it is the first call. One more has a vice president.
```

### RG-18 (P-75, Partly right): site/data/paths.js, job gtm, round live, what

Current:
```text
3 of 8 printed loops have a live build or live coding, and 3 a technical talk with an engineer or the CTO.
```

Replacement:
```text
3 of 8 printed loops have a live exercise: live coding, a live session on a systems problem, or a live sprint. 3 have a technical talk, one of them with the CTO.
```

### RG-19 (T-04, Partly right): site/data/paths.js, job devops, match

Current:
```text
release engineer|systems engineer|observability
```

Replacement:
```text
release engineer|^(?!.*\\bgtm\\b).*systems engineer|observability
```

The file writes a regex backslash as two backslashes, as in the bizops pattern.

### RG-20 (T-05, Partly right): site/data/paths.js, job implementation, match

Current:
```text
integration (engineer|specialist|analyst)
```

Replacement:
```text
integrations? (engineer|specialist|analyst)
```

### RG-21 (T-06, Partly right): site/data/paths.js, job dc-tech, match

Current:
```text
data ?cent(er|re) (technician|operations tech)|break
```

Replacement:
```text
data ?cent(er|re) (technician|operations tech|field engineer)|break
```

### RG-22 (T-07, Partly right): site/data/paths.js, job bizops, match

Current:
```text
business development operations|\\bbd operations|capture analyst|
```

Replacement:
```text
business development operations|\\bbd operations|(sales|revenue|business|commercial) strategy (and|&) operations|capture analyst|
```

### RG-23 (N-07, Wrong): research/36-solutions-gtm-verification-2026-12-23.md, line 160

Current:
```text
27 topics in 7 groups
```

Replacement:
```text
27 topics in 8 groups
```

### RG-24 (N-08, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 160

Current:
```text
and every source is a page that was opened on 2026-12-23.
```

Replacement:
```text
and every source is a page that was opened on 2026-12-23, except 3 Glassdoor pages that refuse automated reads.
```

### RG-25 (N-11, Wrong): research/36-solutions-gtm-verification-2026-12-23.md, line 171, topic table, gtmloop row

Current:
```text
and 6 of 8 include a founder.
```

Replacement:
```text
and 6 of 8 include a founder or the CEO.
```

Same wording as the site fix in revops_rounds_gtm_check.md (I-25, GL-7b).

### RG-26 (N-12, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 174, topic table, govpipe row

Current:
```text
Pipeline reporting is named in 6 of 8 analyst postings for growth or business development operations, and it is the first duty in the Leidos posting.
```

Replacement:
```text
Pipeline reporting is named in 7 of 8 growth operations postings, and it is the first duty in the Leidos posting.
```

Identical to RX-2 in revops_growth_and_terms_check.md. Apply it once.

### RG-27 (N-13, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 175, topic table, capture row

Current:
```text
and PWin or a competitive assessment in 2 of 8. Leidos asks
```

Replacement:
```text
and PWin or competitive intelligence in 3 of 8. Leidos asks
```

Identical to RX-3. Apply it once.

### RG-28 (N-14, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 176, topic table, colors row

Current:
```text
Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions.
```

Replacement:
```text
Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items; in the other, the analyst supports them with content reviews and input coordination.
```

Identical to RX-4. Apply it once.

### RG-29 (N-15, Cannot verify): research/36-solutions-gtm-verification-2026-12-23.md, line 176, topic table, colors row

Current:
```text
Who leads them differs by company.
```

Replacement:
```text
Neither posting says who leads them.
```

The site's colors why in revops-topics-1.js has the same sentence; change both or neither. T-34 in revops_growth_and_terms_check.md keeps it.

### RG-30 (N-16, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 177, topic table, feddata row

Current:
```text
Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns.
```

Replacement:
```text
Federal market research is named in 4 of 8 growth operations postings, two of them for capture roles, but not among the duties in the Leidos growth operations posting.
```

Identical to RX-5. Apply it once.

### RG-31 (N-17, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 178, topic table, update row

Current:
```text
Executive reporting is named in 2 of 8 growth operations postings
```

Replacement:
```text
Executive reporting is named in 3 of 8 growth operations postings
```

Identical to RX-6. Apply it once.

### RG-32 (N-18, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 181, topic table, winrate row

Current:
```text
are named in 6 of 8 growth operations postings.
```

Replacement:
```text
are named in 7 of 8 growth operations postings.
```

The site's winrate why in revops-topics-2.js has the same sentence; change both or neither.

### RG-33 (N-19, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 192, topic table, sqlops row

Current:
```text
SQL is named in 2 of 3 postings: a strong plus at Clipboard and required at Kin.
```

Replacement:
```text
SQL is named in 2 of 3 postings: a strong plus at Clipboard, and basic SQL is on Kin's list of what you'll bring.
```

Same wording as RC-23 in revops_pipeline_crm_check.md, which fixes the site.

### RG-34 (N-22, Wrong): research/36-solutions-gtm-verification-2026-12-23.md, line 208, delivery row

Current:
```text
some coding in 4 of 9 (3 of them say no LeetCode)
```

Replacement:
```text
some coding in 3 of 9 (4 of the 9 say there was no LeetCode or no coding question)
```

Matches the change se_guide_changes_check.md proposes for the site and the count note.

### RG-35 (N-24, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 231

Current:
```text
the counts on it replace the old "Weak: no count of reports".
```

Replacement:
```text
the counts on it replace the old "Weak: one employer page and general advice. No count of reports".
```

### RG-36 (N-26, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 250, impl row

Current:
```text
presenting it at 7
```

Replacement:
```text
presenting a case, a topic or a demo at 7
```

### RG-37 (N-28, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 270

Current:
```text
0 of 7 integration reports
```

Replacement:
```text
0 of 7 integration employers
```

### RG-38 (N-30, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 281

Current:
```text
A timed online test comes first at 3 of 10 named employers, such as ElevenLabs (
```

Replacement:
```text
An automated online coding test comes up at 3 of 10 named employers; at ElevenLabs, according to a prep site, it comes right after the recruiter call (
```

### RG-39 (N-33, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 316, top 10, item 4

Current:
```text
and all 4 Leidos reports describe a behavioral panel.
```

Replacement:
```text
and 3 of 4 Leidos reports describe a panel with behavioral or resume questions.
```

### RG-40 (N-34, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 317, top 10, item 5

Current:
```text
and 6 of 8 GTM loops, often as the first call.
```

Replacement:
```text
and 6 of 8 GTM loops. It is the first call in 6 of the 25 forward deployed jobs, 4 of the 22 solutions engineer loops and at least 3 of the 8 GTM loops.
```

### RG-41 (N-35, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 321, top 10, item 9

Current:
```text
and 6 of 8 growth operations postings ask for pipeline reviews.
```

Replacement:
```text
and 7 of 8 growth operations postings ask for pipeline reviews or pipeline reporting.
```

### RG-42 (N-36, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 322, top 10, item 10

Current:
```text
required at Kin and a strong plus at Clipboard.
```

Replacement:
```text
on Kin's list of what you'll bring (basic SQL) and a strong plus at Clipboard.
```

### RG-43 (N-37, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 332

Current:
```text
the 4 Leidos reports are for other jobs, mostly from before 2024.
```

Replacement:
```text
the 4 Leidos reports are for other jobs: 2 are from 2017 and 2018, and 2 have no date.
```

### RG-44 (N-38, Cannot verify): research/36-solutions-gtm-verification-2026-12-23.md, line 114

Current:
```text
so-16 still uses an old link that redirects.
```

Replacement:
```text
so-16 still uses an old link. On 2026-12-23 that address refused automated reads (HTTP 403), so the redirect was not checked again.
```

### RG-45 (N-39, Cannot verify): research/36-solutions-gtm-verification-2026-12-23.md, line 331

Current:
```text
the old Salesforce link on so-16, which still redirects;
```

Replacement:
```text
the old Salesforce link on so-16 (on 2026-12-23 it refused automated reads, so the redirect was not checked again);
```

### RG-46 (L-05, Cannot verify): research/36-solutions-gtm-verification-2026-12-23.md, line 329

Current:
```text
Open it once by hand to confirm the times in the customer success section.
```

Replacement:
```text
Open it once by hand to confirm the times in the customer success section. On 2026-12-23, 10 more links in this note refused automated reads (HTTP 403): 6 developer.salesforce.com pages, 2 Cisco investor releases, the CMS nursing home data dictionary and a BLS article. They are not broken; open them by hand to check them again.
```

## 3. Counts

- Rows checked: 159 (78 P rows, 7 T rows, 10 S rows, 39 N rows, 5 L rows, 20 W rows).
- Rows per verdict: Correct 113; Partly right 38; Wrong 3; Outdated 0; Cannot verify 5.
- Fixes needed: 46 (RG-1 to RG-46): 22 in `site/data/paths.js` and 24 in note 36. Five of the note 36 fixes are copied word for word from RX-2 to RX-6 in `revops_growth_and_terms_check.md`, so apply each only once.
- Links checked: the 85 distinct web links and 13 relative links in note 36 (98), the so-16 address, and the 20 pages of the spot checks (rows W).
- Links that failed: none is broken. 10 web links in note 36 and the so-16 address refused automated reads (HTTP 403). The Affirm link opened on a second try, and the otexts link through its redirect.

## 4. Notes

**Added by other sessions during the check, not verified here.** In `paths.js`: the second sentences of the five sure texts that cite the 2026 question bank and research note 45. In solutions: the Less item `tests` in the recruiter round, `explain` moved to More in the demo round, the new sentence on Google customer engineers and `design-cloud` and `pipes` moved to More in the design round, and the new code round text with reasons for `code-puzzle` and `code-read`. In fde: `project` in the recruiter round, the new third sentence of the code round, the first half of the code-puzzle reason, the Databricks part of the sql reason, and `explain` moved to More in the case round. In implementation: `pm-implement` (13:41), `signin` moved to More with a reason, the new second sentence of the tech round, the code-puzzle reasons in the build and aws rounds, `ml` in the aws round, and the new sentence in the test round. In bizops: `excel` moved to More in the take-home round. In gtm: the Clay review clause in sure, `worktools` in the founder round and `discovery` in the take-home round. `tam-account` (13:20) is judged in its row. Research note 45, which these texts cite, does not exist yet.

**Agreement with the other second-review notes.** RX-2 to RX-6, T-06 and T-33 (revops_growth_and_terms_check.md): agree, and G7, read again today, supports each. I-25 and GL-7b (revops_rounds_gtm_check.md): agree on "a founder or the CEO". RC-23 and V-109 (revops_pipeline_crm_check.md): agree on Kin. V-60 and V-72 (se_guide_changes_check.md): agree that R8 has no coding. T-34: disagree, as it keeps "Who leads them differs by company." as a hedge. V-12 marks the winrate count of 6 of 8 Correct against the count note, while the G7 recount makes it 7 of 8. RX-1 was not rechecked here.

**Outside the scope, for whoever fixes the count notes and shared parts.** `coverage_sales_revops.md` lines 84 and 312 say SQL is "required" at Kin, line 196 says "4 of 4" Leidos panels and line 207 "mostly from before 2024". `coverage_se_presales.md` line 197 says the founder call is "usually first". `coverage_fde_implementation.md` line 513 counts R8 as a report with coding. The shared round kinds (the hire items, and the worktools reason of 52 of 170, which a pattern count here put at 43) were not checked. Product Enablement Specialist and Integration Developer land on no family. The fde pattern's "field engineer" also catches field engineers outside forward deployed work; only the data center case is fixed here. The presales survey dates from 2022 and 2023, and the ElevenLabs order rests on a prep site.

