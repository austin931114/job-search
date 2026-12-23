# Second review of the 2026-12-23 changes to the solutions and forward deployed guide

Checked on 2026-12-23, read-only. This file is the only one written.

**What was checked.** The parts of `window.INTERVIEW.se` that changed or were added on 2026-12-23, against the baseline commit ff7403d:

- `site/data/interview/se-topics-1.js` and `se-topics-2.js`: every field of the topics junior, partner, integration, delivery and enablement; the why field of pilot, rfp, upset, fit, change, unfamiliar, impl, algo, assessment, strategist, learning, teach, evals and trial; the new text in impl, strategist, assessment, trial, screen, aicoding and leaveout.
- `site/data/interview/se-sources.js`: the lead and the 31 sources named in the task.
- `site/data/interview/se-review.js`: the idea "A pilot needs an end".
- `site/data/t/seloop.js`: the card partner-solutions-architect.

**How.** The data was loaded with node's vm module and a context of `{ window: {} }`, in the order of `site/data/files.js`. Every cited page was fetched on 2026-12-23. Pages built with JavaScript were read through their public APIs (Ashby, Lever, Greenhouse, amazon.jobs search) or with WebFetch. Every number was recomputed with python3 or node, including the counts in `research_notes/se-fde-interviews-2026-12-22/` (count.py, reports.tsv, steps.tsv, postings.tsv). Counts were compared with the two count notes and research/31, and the notes with the sources they cite where these open. Sites that refused automated reads (Glassdoor, IGotAnOffer, Reddit, dataford.io, an aggregator copy of one posting, one Blind post) were not worked around; those claims are marked Cannot verify. The earlier verdict files in the verification folder were not opened before the verdicts below were written. A second pass on the same day checked the verdicts again against the saved copies of the pages, or the live pages, and changed V-63, V-72, V-93, V-114, V-116, V-137 and V-140. One edit to the guide landed at 13:11, after this review began; it is checked in V-143.

**Conventions.** Row and item numbers count from 1; a table's heading row is not counted. "coverage_se" is `research_notes/Solutions and GTM prep verification/coverage_se_presales.md` and "coverage_fde" is `coverage_fde_implementation.md` in the same folder. "The 31 sources" are the keys named in the task. A model answer was counted in words with every [[key]] removed.

## 1. Verification table

| ID | File and place | Claim as written | Verdict | What the source says | Source URL | Date checked |
|---|---|---|---|---|---|---|
| V-01 | se-sources.js, lead | "It covers solutions engineers (SE), associate ones included, forward deployed engineers (FDE) and the jobs next to them: solutions architect, partner solutions architect, technical account manager, implementation and integration engineer, delivery consultant, product enablement engineer and deployment strategist." | Correct | Every job it names has a topic: junior, sa, partner, tam, impl, integration, delivery, enablement, strategist. All 44 topics load. | The guide's own data | 2026-12-23 |
| V-02 | se-sources.js, checked | checked: "2026-12-22" | Outdated | The parts reviewed here changed on 2026-12-23, and the file's header says its pages were opened on 2026-12-22 or 2026-12-23. Minor. | The guide's own data | 2026-12-23 |
| V-03 | se-sources.js, amz_loop; delivery, more, item 1 | Title "Amazon: the interview loop"; "Its page on the loop says that each interviewer looks at different aspects of you." | Correct | The page (read with WebFetch, as it is built with JavaScript) says each person will assess different aspects. It gives no number or length of interviews. | https://atoz.amazon/en-us/jobs/hiring-process/interview-loop | 2026-12-23 |
| V-04 | se-sources.js, amz_lp; delivery, more, item 1 | "Amazon lists 16 Leadership Principles." | Correct | The page lists 16 principles. | https://atoz.amazon/en-us/discover/leadership-principles | 2026-12-23 |
| V-05 | se-sources.js, aws_rec; delivery, more, item 1, and breaks, item 2 | Title "AWS: recruiters share 10 ways to excel in an in-person interview"; "the principles are judged at every role and level"; "one story for each principle, with data"; "name rambling and reading from notes as mistakes" | Correct | The page, 10 ways to excel in your AWS in-person interview, quotes named technical recruiters. In every interview, regardless of role or level, candidates are assessed on the principles. It advises one narrative per principle with data and specifics, says not to ramble, and warns against falling back to notes. | https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview | 2026-12-23 |
| V-06 | se-sources.js, honeycomb (used in unfamiliar, why) | Title "Honeycomb: talk slides by its VP of Engineering on how it hires, with a work sample in older code (2021)", with a link to a PDF on leaddev.com | Outdated | The PDF returns HTTP 404, and so does Honeycomb's blog post on hiring. An archived copy of the blog post (captured 2026-01-23; the post is dated 2018-01-23 and was updated 2022-08-18) says the coding exercise extends or improves existing code at home, the night before, and that you then talk through your pull request with a couple of engineers. Honeycomb's 13 current Greenhouse postings, 3 of them forward deployed, print no steps. | https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf ; https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring ; https://boards-api.greenhouse.io/v1/boards/honeycomb/jobs?content=true | 2026-12-23 |
| V-07 | se-sources.js, talkdesk_job; junior, what; aicoding, more, item 2 | Title "Talkdesk: associate solutions engineer posting, with a consent question on recorded interviews (December 2026)"; "you support the team and work with account executives on discovery, demos and technical documents"; the form "asks if you agree that it records and transcribes interviews with a tool called BrightHire, and says that saying no will not affect your candidacy" | Correct | Job 8249947, Associate Solutions Engineer, Mixed Industries (West), remote in the United States, on-target pay $124,000 to $164,000. Its text says that it was posted on 10/02/2026 (Greenhouse lists it from 2026-10-13). It supports the solutions engineering team and works with account executives on discovery, demos and technical documentation. The form asks for consent to record and transcribe interviews with BrightHire, and says that declining will not affect candidacy. | https://job-boards.greenhouse.io/talkdesk2/jobs/8249947 | 2026-12-23 |
| V-08 | se-sources.js, lumana; aicoding, more, item 2 | "Lumana asks you to answer on your own, without real-time AI help, transcription or answer prompts, unless it has allowed them first." | Correct | The posting's rule on AI in interviews forbids real-time AI help, transcription or answer prompts without authorization. | https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c | 2026-12-23 |
| V-09 | se-sources.js, aws_psa; partner, what | Title "AWS: senior partner solutions architect posting, public sector (2026)"; "At AWS, partner teams own the strategy, recruiting, development and growth of partners." | Correct | The posting says partner teams own the strategy, recruiting, development and growth of key technology and consulting partners. Title matches. | https://www.amazon.jobs/en/jobs/10593744/senior-public-sector-partner-solutions-architect-applied-ai-partner-solutions-architecture | 2026-12-23 |
| V-10 | se-sources.js, aws_proml (used in delivery, more, item 2) | Link to job 2774442, "AI/ML consultant posting in Professional Services" | Outdated | HTTP 404. Live postings that prefer SageMaker and Bedrock: 10626473 (Vancouver, posted 2026-12-10), 10625948 (Milan, posted 2026-12-10) and 10578465 (Atlanta, posted 2026-10-14). | https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services ; https://www.amazon.jobs/en/jobs/10626473/consultant-machine-learning-proserve-shared-delivery-team-data-ai ; https://www.amazon.jobs/en/jobs/10625948/senior-delivery-consultant-ai-ml-professional-services ; https://www.amazon.jobs/en/jobs/10578465/sr-delivery-consultant-genai-ml-data-science-professional-services-aws-industries | 2026-12-23 |
| V-11 | se-sources.js, pal_fdse_pay; strategist, more, item 2 | "forward deployed software engineers $135,000 to $200,000" ... "may add restricted stock" | Correct | Lever posting 7ea66860, Forward Deployed Software Engineer, Chicago, created 2026-06-16: $135,000 to $200,000, and it may include restricted stock units. | https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37 | 2026-12-23 |
| V-12 | se-sources.js, pal_ds_pay; strategist, more, items 1 and 2 | Title "Palantir: deployment strategist posting with its pay, Chicago (2026)"; "pay deployment strategists $110,000 to $170,000 a year" | Correct | Lever posting bc087dba, Deployment Strategist, Chicago: $110,000 to $170,000, with restricted stock units. It was created on 2022-04-27 and is still open. Other titles in the guide give the month they were read, so (2026) follows that habit. | https://jobs.lever.co/palantir/bc087dba-1e41-49e0-83bd-36832122363d | 2026-12-23 |
| V-13 | se-sources.js, unit8; strategist, table row 3 and more, items 1 and 2 | Title "Unit8, a Palantir partner firm: deployment strategist posting for Foundry work, United States (removed in October 2026)"; "asked for skill with Foundry and with AIP"; "paid $130,000 to $180,000 before it was removed in October 2026" | Correct | The Built In copy of Deployment Strategist (USA) says it was removed on 2026-10-28, gives a base of $130,000 to $180,000, asks for proficiency in Palantir Foundry and AIP, and names partnerships with Palantir. | https://builtincharlotte.com/job/deployment-strategist-usa/10661305 | 2026-12-23 |
| V-14 | se-sources.js, clay_job, title | "Clay: a posting that expects your skill with Clay to grow during the interviews (2026)" | Partly right | The posting (GTM Engineer, Systems and Infrastructure, New York, published 2026-12-21) says Clay experience is not required but highly preferred, and that successful candidates with no Clay experience will show increasing proficiency through the process. The title leaves out that condition. | https://jobs.ashbyhq.com/claylabs/6b17834a-f98b-47e7-a87a-303a705b6618 ; https://api.ashbyhq.com/posting-api/job-board/claylabs?includeCompensation=true | 2026-12-23 |
| V-15 | se-sources.js, ovh; enablement, what | "One posting for this title includes building quizzes and practical exercises to check that salespeople are ready." | Correct | The posting (dated 2026-11-13) asks to create assessment or certification materials, quizzes and practical exercises, to validate sales readiness. | https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer | 2026-12-23 |
| V-16 | se-sources.js, veeva; assessment, table row 1; leaveout, table row 6 | "How you like to work. About 30 minutes, done within 3 days of getting the link, before any interview"; "Veeva, required" | Correct | Solution Consultant, Site Solutions, Raleigh (created 2026-11-23): complete the Rembrandt Personality Assessment within 3 days of receiving it, about 30 minutes, required for consideration. The interview process is listed after it. | https://jobs.lever.co/veeva/3bb312b3-4c8a-4afe-b656-e15d53b0e6ed | 2026-12-23 |
| V-17 | se-sources.js, shopify_psa; partner, what, why, table row 2, more, item 2, checks, item 3; assessment, table row 6; leaveout, table row 6 | "A Life Story talk about the themes of your career, an online assessment, then a craft assessment. The craft interviews may include technical deep dives, a design critique, exploring data with SQL, and solving a problem together"; "advises tax and cross-border partners during their builds, without necessarily doing the build, and keeps them on a timeline to adoption"; "Not described in the posting" | Correct | The page prints these three steps in this order with these contents. The job leads the onboarding of cross-border and tax partners, acts as a trusted advisor during their build without necessarily building, and works along an established timeline to adoption. It does not describe the online assessment. | https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539 | 2026-12-23 |
| V-18 | se-sources.js, dbx_partner; partner, table row 1, more, item 2, breaks, item 3 | "Recruiter, hiring manager, design and architecture, live coding, a presentation, then references. The posting adds a platform build during the interviews" | Correct | Sr. Partner Solutions Architect, Customer Lake and Lakewatch (first published 2026-11-03, updated 2026-12-22): recruiter screen, hiring manager screen, design and architecture interview, live coding assessment, presentation, reference check; it names a live coding assessment and a platform build. 1 of Databricks's 4 partner postings prints steps. | https://databricks.com/company/careers/open-positions/job?gh_jid=8807797002 ; https://boards-api.greenhouse.io/v1/boards/databricks/jobs?content=true | 2026-12-23 |
| V-19 | se-sources.js, ashby_impl, title | "Ashby: implementation consultant posting that prints its steps (a copy on a job board)" | Outdated | The copy says the job no longer accepts applications and was posted more than 6 months ago. Its steps: recruiter, hiring manager, a take-home exercise, a 30-minute take-home deep dive with 2 strategic implementation specialists, then a final round. | https://jobs.foundationcapital.com/companies/ashby/jobs/74791210-implementation-consultant-americas | 2026-12-23 |
| V-20 | se-sources.js, ashby_spec, title | "Ashby: implementation specialist posting with a mock customer call (a copy on a job board)" | Outdated | The copy (posted 2026-11-07) no longer accepts applications. Its steps include a 60-minute mock call with an implementation specialist and a customer success manager, and no take-home. Ashby's own board has two open implementation postings (published 2026-12-09 and 2026-12-11): one with a 60-minute mock call, one with a 45-minute mock customer escalation call, neither with a take-home. | https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas ; https://jobs.ashbyhq.com/Ashby ; https://api.ashbyhq.com/posting-api/job-board/Ashby?includeCompensation=true | 2026-12-23 |
| V-21 | se-sources.js, hud; trial, why | "HUD's lasts 5 days" | Correct | The posting prints 2 technical interviews and a 5-day work trial. | https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | 2026-12-23 |
| V-22 | se-sources.js, weave; trial, why | "Weave's 3 to 5 paid days" | Correct | The posting prints a paid work trial of 3 to 5 days. | https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer | 2026-12-23 |
| V-23 | se-sources.js, folsom; trial, why | Title "Reason, listed before as Folsom AI: GTM engineer posting that prints its steps"; "Reason's (listed before as Folsom AI) 1 to 3 paid days in person" | Correct | Reason's posting prints a paid, in-person work trial in San Francisco of 1 to 3 days, after an intro chat and an exercise. A web search shows a job board listing for a GTM engineer at Folsom AI that names Reason Machines and the same two founders as Reason's page. | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| V-24 | se-sources.js, clay_hire; learning, why | Title "Clay: how to hire a GTM engineer (April 2026)"; "looks for people who learn by tinkering" | Correct | Dated 2026-04-14. It calls the willingness to learn by tinkering the real signal. | https://www.clay.com/blog/how-to-hire-a-gtm-engineer | 2026-12-23 |
| V-25 | se-sources.js, tally_se, title | "20 solutions engineer loops that print their steps, 24 partner employers, 8 GTM engineer loops (December 2026)" | Correct | The link opens, and the note's counts and date match. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md | 2026-12-23 |
| V-26 | se-sources.js, tally_fde, title | "10 named forward deployed employers, 39 implementation and integration employers, 12 enablement sources, 9 AWS Professional Services reports (December 2026)" | Correct | The link opens. 39 is the note's 8 analyst, 24 implementation and 7 integration employers. The other numbers match. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md | 2026-12-23 |
| V-27 | se-sources.js, c_gce19, link and title | "Google customer engineer, no offer (Blind, 2019)" | Correct | A Blind post of 2019-06-10; the candidate was turned down after the hiring manager talk. The claim that cites it is in V-128. | https://www.teamblind.com/post/google-customer-engineer-interview-rejected-ln0eoskf | 2026-12-23 |
| V-28 | se-sources.js, c_gce20, link and title | "Google customer engineer, the role-related round (Blind, 2020)" | Correct | A thread of 2020-09-22 on the role-related round. The claim that cites it is in V-129. | https://www.teamblind.com/post/gcp-rrk-round-results-gijuisdi | 2026-12-23 |
| V-29 | se-sources.js, c_awspsa; partner, why, table row 3, breaks, item 4 | Title "Preparing for an AWS partner solutions architect interview (Blind, 2022)"; "Mostly the Leadership Principles, with one design round. One reply in a 2022 thread put it at about 80% behavioral and 20% technical"; "The split at AWS rests on one reply from 2022." | Correct | A reply of 2022-06-04 gives about 80% behavioral and 20% technical, with one round on design. The claim in partner, more, item 3 is in V-46. | https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj | 2026-12-23 |
| V-30 | se-sources.js, ac_eleven; assessment, table row 5 | "ElevenLabs, 60 minutes on CodeSignal" | Correct | The guide describes an automated, timed set of 60 minutes on CodeSignal. | https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview | 2026-12-23 |
| V-31 | se-sources.js, ac_palds, link and title | "Aced: Palantir deployment strategist guide" | Correct | The page opens and the title matches. The claims that cite it are in V-119 and V-124. | https://www.aced.io/guides/palantir-deployment-strategist-interview | 2026-12-23 |
| V-32 | se-sources.js, sc_sf; assessment, table row 5 | Title "Scaler: Salesforce forward deployed engineer guide (October 2026)"; "Salesforce, on HackerRank in one report" | Correct | The guide (updated 2026-10-28) relays one Glassdoor account of five rounds that include a HackerRank test, and says each such account is a single report. | https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/ | 2026-12-23 |
| V-33 | se-sources.js, iga_gce; leaveout, table row 6 | "Google's customer engineer loop has a general cognitive ability interview [[iga_gce]]." | Cannot verify | IGotAnOffer returns HTTP 403 to automated reads; not worked around. Google's own hiring page shows no text without JavaScript. A reply of 2020-10-06 in the c_gce20 thread says its GCA and leadership interviews were cleared, so a candidate report supports it. | https://igotanoffer.com/en/advice/google-cloud-interview-questions ; https://www.teamblind.com/post/gcp-rrk-round-results-gijuisdi | 2026-12-23 |
| V-34 | se-topics-2.js, junior, what | "In Talkdesk's associate posting, you support the team and work with account executives on discovery, demos and technical documents." "The loop is lighter on technical depth, but the demo to a panel stays." | Correct | The posting's duties match (V-07). coverage_se has a demo or case for a panel at 2 of 2 employers, and no coding or design round. | https://job-boards.greenhouse.io/talkdesk2/jobs/8249947 ; coverage_se, lines 85 to 100 | 2026-12-23 |
| V-35 | se-topics-2.js, junior, why | "None of the 5 junior employers whose postings we read prints its steps. Reports exist for 2 employers, Talkdesk and Salesforce. ... Neither had a coding or design round." "part of the Salesforce reports is from 2017 and 2018" | Correct | Matches coverage_se: 0 of 5 print steps; 2 of 2 have a recruiter, a hiring manager, a demo or case for a panel and a current solutions engineer to help; Salesforce reports from 2017 and 2018. | coverage_se | 2026-12-23 |
| V-36 | se-topics-2.js, junior, why | "Talkdesk's own page gives the general order for many roles: a recruiter, the manager and the team, then a challenge or a panel." | Correct | Talkdesk's hiring page: a recruiter, then the manager and/or the team, then a challenge or panel. | https://careers.talkdesk.com/hiring-process | 2026-12-23 |
| V-37 | se-topics-2.js, junior, table | Five steps with 2, 2, 2, 2 and 0 of 2; "About an hour at Salesforce" | Correct | Matches coverage_se, lines 86 to 92 (the hiring manager is about an hour at Salesforce; a current solutions engineer helps, with a dry run and feedback at Salesforce). | coverage_se | 2026-12-23 |
| V-38 | se-topics-2.js, junior, more, items 1 to 3 | "A published scorecard calls coachability the best single sign of later success." "Reports put Talkdesk's process at four weeks to more than two months." | Correct | The scorecard calls coachability the single best predictor. coverage_se (line 96) gives four weeks to more than two months. | https://leadingpresales.com/blog/presales-hiring-scorecard ; coverage_se | 2026-12-23 |
| V-39 | se-topics-2.js, junior, breaks, checks, next | Advice on the dry run, a demo built on three problems, and stories about learning and feedback | Correct | Advice, in line with coverage_se's inference (line 100). No fact is given without a source. | coverage_se | 2026-12-23 |
| V-40 | se-topics-2.js, junior, tag Less | "The evidence is thin ... so it stays Less important." | Correct | Only 2 employers have reports. coverage_se tags the associate items Less (line 282) and asks for a short topic tagged Less (line 300). | coverage_se | 2026-12-23 |
| V-41 | junior: the reports behind the counts | The Talkdesk and Salesforce reports | Cannot verify | They are Glassdoor excerpts in the note. Glassdoor refuses automated reads (HTTP 403, as the note says); not reopened. | coverage_se | 2026-12-23 |
| V-42 | se-topics-2.js, junior, model answer | 191 words | Correct | Between 75 and 225 words. A made-up sample in the first person, not a real person's story. Its numbers (two minutes, a week, one minute) are parts of the sample's plan, not facts. | The guide's own data | 2026-12-23 |
| V-43 | se-topics-2.js, partner, what | AWS partner teams; Shopify's advisory role | Correct | See V-09 and V-17. | See V-09 and V-17 | 2026-12-23 |
| V-44 | se-topics-2.js, partner, why | "Only 2 of the 24 partner employers in our pull of job boards print their steps: Databricks, in 1 of its 4 partner postings, and Glean, which prints one step. Shopify, outside that pull, prints its steps on its own site. None of these partner sources has a mock discovery call or a demo to a buyer." | Correct | Matches coverage_se (2 of 24; Databricks 1 of 4; Glean one step; Shopify outside the pull; no mock discovery call). Databricks's count was redone from the Greenhouse API. | coverage_se ; https://boards-api.greenhouse.io/v1/boards/databricks/jobs?content=true | 2026-12-23 |
| V-45 | se-topics-2.js, partner, table rows 1 to 4 | Databricks, Shopify and AWS rows; Glean: "A short exercise or talk about AI, as in all 12 of its solutions postings" | Correct | See V-18, V-17 and V-29. On Glean's Greenhouse board all 12 solutions postings print the AI-focused exercise (in fact all 113 postings do); job 4755859005 is one of them. | https://job-boards.greenhouse.io/gleanwork/jobs/4755859005 ; https://boards-api.greenhouse.io/v1/boards/gleanwork/jobs?content=true | 2026-12-23 |
| V-46 | se-topics-2.js, partner, more, item 3 | "**Half of the job is selling with the partner.** ... on working with a partner manager toward goals for what the partner uses and what it sells on, and on building the relationship." | Partly right | The reply (2022-06-01, from someone who held the job) says to articulate technical concepts, work with an account manager on sell-to and sell-through goals, maintain relationships and help accelerate the partner. It says account manager, and no source gives a half. | https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj | 2026-12-23 |
| V-47 | se-topics-2.js, partner, more, items 1, 2 and 4 | "Our advice: two things replace the buyer demo"; "Databricks keeps design and live coding"; "Shopify may ask you to explore a dataset with SQL"; the principles carry most of the loop at AWS | Correct | Item 1 is marked as our advice. The rest: V-18, V-17, V-29. | See V-17, V-18, V-29 | 2026-12-23 |
| V-48 | se-topics-2.js, partner, breaks, checks, next | Databricks still has you design and code; most of the AWS loop is on the principles; Shopify's Life Story | Correct | The sourced items match V-18, V-29 and V-17. The rest is advice. | See V-17, V-18, V-29 | 2026-12-23 |
| V-49 | se-topics-2.js, partner, tag Less | "So it stays Less important. When you apply for this title, treat it as More important." | Correct | Thin evidence: 2 of 24 print steps, and one reply covers AWS. In line with coverage_se. | coverage_se | 2026-12-23 |
| V-50 | se-topics-2.js, partner, model answer | 168 words | Correct | Within the limits; a sample; "three customers using it by the end of the quarter" is an example goal, not a fact. | The guide's own data | 2026-12-23 |
| V-51 | se-topics-2.js, integration, what, why and table | "5 of the 7 integration employers with reports had a build against an API, at home or live: Blend, Heidi Health, Stripe, InsideTrack and Unqork. Four more reports without an employer's name describe the same."; table 5, 3, 2, 1, 1 and 0 of 7; "One take-home needed more than 16 hours of training first" | Correct | Matches coverage_fde section 3: a build at 5 of 7, a recruiter at 3, a demo at 2, sign-in and access at 1 (Blend), an online test at 1, nothing for SQL, Excel, a mock call or a trial; 4 reports without a name; titles not confirmed at 3; Unqork's training of more than 16 hours. | coverage_fde | 2026-12-23 |
| V-52 | se-topics-2.js, integration, more, item 1 | "Postings and prep pages name rate limits, written messages to the client and troubleshooting, but no report with an employer's name tests them yet." | Partly right | coverage_fde has rate limits on prep pages only (line 300), written messages at 0 of 7 plus 1 take-home without a name (line 299), and troubleshooting at 0 of 7 with nearby evidence only (line 301). It gives no integration postings for any of the three. | coverage_fde | 2026-12-23 |
| V-53 | se-topics-2.js, integration, more, items 2 and 3 | "Four integration candidates got no offer and no reason." "Health care jobs may use HL7 ... as one take-home did." | Correct | coverage_fde, line 573 (4 for integration jobs), and its HL7 row. | coverage_fde | 2026-12-23 |
| V-54 | se-topics-2.js, integration, breaks, checks, next | Sign-in, pages and limits; waiting after a 429; skipping a webhook event already handled | Correct | Standard practice, given as advice. | The guide's own data | 2026-12-23 |
| V-55 | se-topics-2.js, integration, tag More | Tag More | Correct | 5 of 7 (71%) passes the note's rule of at least a quarter. | coverage_fde, line 18 | 2026-12-23 |
| V-56 | se-topics-2.js, integration, model answer | 203 words | Correct | Within the limits; a sample; 429 is the standard HTTP status for too many requests. | The guide's own data | 2026-12-23 |
| V-57 | integration, impl, enablement and strategist table row 3: the reports behind the counts | The excerpt-based counts | Cannot verify | Glassdoor excerpts (and one Reddit thread). Glassdoor refuses automated reads; not reopened. The site's numbers match the note. | coverage_fde | 2026-12-23 |
| V-58 | se-topics-2.js, delivery, what | Paid projects under a statement of work; ProServe follows Amazon's steps; close to implementation at software companies | Correct | In line with coverage_fde's sections on ProServe and on delivery jobs at software companies. | coverage_fde | 2026-12-23 |
| V-59 | se-topics-2.js, delivery, why | "Of 9 ProServe reports with a link, 7 had Leadership Principle questions, 6 a phone screen that mixed cloud basics with the principles, 4 a loop of 4 or 5 interviews, and 4 some coding. Only 2 of the 9 are from 2024 to 2026." "AWS itself prints the assessments, the phone interview and the loop, and tells every candidate to prepare stories for the principles." "3 of 4 similar delivery jobs have a case study that you present." | Correct | coverage_fde, lines 470 to 513: 7, 6, 4 and 4 of 9, and 2 of 9 recent; 3 of 4 at software companies. AWS's page prints the assessments, a phone interview and loops, and asks candidates to consider their successes and failures in relation to the principles, using STAR. The site matches the note; the note's own coding count is checked against its reports in V-72. | coverage_fde ; https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| V-60 | se-topics-2.js, delivery, table rows 1, 2, 4 and 5 | "A work style test of 10 to 20 minutes and a work sample of 20 to 60 minutes", "2 of 9 reports"; phone screen, "About an hour", "6 of 9 reports"; principles, "7 of 9 reports"; coding, "3 of the 9 say that there was no LeetCode", "4 of 9 reports" | Correct | AWS's page gives 10 to 20 minutes for the work style assessment and 20 to 60 for the work sample. coverage_fde (lines 510 to 513) gives the counts and about 1 hour. The site matches the note; row 5's count is checked against the reports in V-72. | https://aws.amazon.com/careers/how-we-hire/ ; coverage_fde | 2026-12-23 |
| V-61 | se-topics-2.js, delivery, table row 3 (The loop) | "4 or 5 interviews of about an hour, 5 to 7 hours in all, with a bar raiser from outside the team [[aws_hire]]" | Partly right | AWS's page gives no number or length of interviews. It backs only the bar raiser: loops include neutral parties called bar raisers, an objective third party. The count, the hour and the 5 to 7 hours come from reports (coverage_fde, line 512): R1 was told that its loop would take 5 to 7 hours, R6 had 5 interviewers, R8 was told 4 or 5, and a reply in R6 describes 6 rounds. | https://aws.amazon.com/careers/how-we-hire/ ; coverage_fde | 2026-12-23 |
| V-62 | se-topics-2.js, delivery, more, item 1 | The principles, the loop page and the recruiters' advice | Correct | See V-03, V-04 and V-05. | See V-03 to V-05 | 2026-12-23 |
| V-63 | se-topics-2.js, delivery, more, item 2 | "None of the 9 names SageMaker or Bedrock as a topic, although machine learning postings in ProServe prefer hands-on skill with them." | Partly right | None of the 9: none of the 7 reports that open names them (V-72). But of 48 AI/ML consultant postings in the United States returned by an amazon.jobs search, 14 name SageMaker or Bedrock (11 SageMaker, 8 Bedrock, 5 both), nearly all under preferred qualifications, and 34 name neither, among them three opened by hand (10628151, 10468627, 10568760). | https://www.amazon.jobs/en/search.json?base_query=professional%20services%20machine%20learning%20consultant&normalized_country_code%5B%5D=USA&result_limit=100&sort=recent (and offset=100) | 2026-12-23 |
| V-64 | se-topics-2.js, delivery, more, item 2 | "None has the 10-minute presentation that one prep site claims." | Cannot verify | The prep site returned HTTP 429, as it did for the note. That 0 of 9 reports have it matches coverage_fde (line 517). | https://dataford.io/interview-guides/amazon-web-services/consultant | 2026-12-23 |
| V-65 | se-topics-2.js, delivery, more, item 3 | "In at least 2 reports, the recruiter said that Amazon gives no feedback. The one stated reason in these reports, from 2021, was stories with too little data to decide." | Partly right | The two Blind posts the note cites: 2022-07-01, an L6 marketing job, where a caller the candidate had not worked with had no feedback to share; 2024-02-05, job not stated, told that AWS as a rule cannot give feedback. Neither is a ProServe report. The 2021 post (R6, 2021-07-16, ProServe, L6) was turned down for not enough data to decide, tied to data points about the principles. | https://www.teamblind.com/post/aws-interview-experience-no-feedback-no-communication-2jvzwap8 ; https://www.teamblind.com/post/amazons-no-interview-feedback-is-garbage-bjeydntk ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr | 2026-12-23 |
| V-66 | coverage_fde, reasons for a no, the AWS row (line 592) | "2 or more (2024 to 2025, roles not confirmed)" | Wrong | The two posts are from 2022 and 2024, and one names its job (marketing). | Same two Blind posts as V-65 | 2026-12-23 |
| V-67 | se-topics-2.js, delivery, more, item 4 | "A case study that you present is the usual round: 60 minutes at one employer, and a take-home case about a made-up client at another." | Correct | Matches coverage_fde (3 of 4; Akeneo 60 minutes; a Salesforce take-home case). | coverage_fde | 2026-12-23 |
| V-68 | se-topics-2.js, delivery, breaks, item 1 | "Stories without numbers. The one stated reason for a no in these reports was too little data." | Partly right | In that post, data means data points about the principles, not numbers inside a story. | https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr | 2026-12-23 |
| V-69 | se-topics-2.js, delivery, breaks, items 2 to 4, checks, next | Rambling and notes; "Include failures, as AWS asks"; "Do the Work styles drill (Amazon)" | Correct | See V-05. AWS's page asks for successes and failures. The drill exists (site/workstyles.html). | https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| V-70 | se-topics-2.js, delivery, tag More | Tag More | Correct | 7 of 9 reports have questions on the principles, well above a quarter. | coverage_fde | 2026-12-23 |
| V-71 | se-topics-2.js, delivery, model answer | 194 words | Correct | Within the limits; a sample; no number is given as fact. | The guide's own data | 2026-12-23 |
| V-72 | coverage_fde, ProServe section (lines 470 to 516), against the reports it cites; the same counts in delivery, why and table row 5 | 9 reports: principle questions in 7, a phone screen that mixes cloud basics with the principles in 6, a loop of 4 or 5 interviews in 4, some coding in 4 (R1, R5, R8, R10) while 3 say no LeetCode (R1 for the loop, R2, R3); only 2 from 2024 to 2026 | Partly right | 7 of the 9 open, all on Blind: R1 (2025-04-01), R2 (2022-08-04), R3 (2022-09-21), R4 (2022-09-21), R6 (2021-07-16), R7 (2021-07-21), R8 (2020-01-23). Their dates, principle questions, phone screens and loops match the note. But R8's only account of an interview, a reply by a ProServe consultant, says that there were no specific coding questions and nothing like LeetCode. So coding is 3 of 9 (R1, R5, R10), and no LeetCode or coding 4 of 9. The phone screens mix technical questions with the principles in R1, R2, R3 and R4; R6 does not say what was asked, R8 calls it technical fundamentals, and R1's technical part was a medium coding problem. R5 (Glassdoor) and R10 (Blind, HTTP 202 with an empty page) could not be opened. | https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh ; https://www.teamblind.com/post/technical-phone-screen-associate-cloud-app-dev-a2c-proserve-zlbzhbro ; https://www.teamblind.com/post/aws-proserve-w5fcxwtk ; https://www.teamblind.com/post/amazon-associate-security-consultant-interview-advice-oi7xgwkg ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr ; https://www.teamblind.com/post/aws-proserve-virtual-loop-5bdicuhk ; https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2 ; https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj | 2026-12-23 |
| V-73 | se-topics-2.js, enablement, what | The OVHcloud posting | Correct | See V-15. | See V-15 | 2026-12-23 |
| V-74 | se-topics-2.js, enablement, what | "AI enablement titles add building AI or low-code flows for other teams." | Cannot verify | No key. The note's only basis is one AI enablement posting, and its own line 25 says that page could not be read. A search found a copy on an aggregator, which returned HTTP 403. | https://www.choppingblock.ai/jobs/enterprise-ai-enablement-engineer-i-at-qts | 2026-12-23 |
| V-75 | se-topics-2.js, enablement, why and table | "We found no report for the two enablement postings that we looked at."; 4, 4, 2, 1 and 1 of 12; "Make or n8n, an AI sales agent built at home, or a talk about a prompt sent ahead" | Correct | Matches coverage_fde section 4 (lines 409 to 456, with Bitovi, HappyRobot, Voyado and HackerOne in the row on building). | coverage_fde | 2026-12-23 |
| V-76 | se-topics-2.js, enablement, more, item 1 | "In one report of a 15-minute session on a topic that you choose, the advice was to keep the topic small." | Cannot verify | The Reddit thread behind it returned an empty page to an automated read. | https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/ | 2026-12-23 |
| V-77 | se-topics-2.js, enablement, more, item 2 | Low-code: "Make, n8n and Zapier are examples." | Correct | A general definition; these are low-code automation tools. | The guide's own data | 2026-12-23 |
| V-78 | se-topics-2.js, enablement, more, item 3 | "One AI enablement posting names Microsoft's Copilot Studio, and governing how it is used. No report tests it" | Cannot verify | coverage_fde (line 416) says only that posting names it; the posting was not opened (see V-74). That no report tests it matches the note. | coverage_fde | 2026-12-23 |
| V-79 | se-topics-2.js, enablement, breaks, checks, next | Advice on a 15-minute session, a small flow and measuring training | Correct | Advice. | The guide's own data | 2026-12-23 |
| V-80 | se-topics-2.js, enablement, tag More | Tag More | Correct | Teaching at 4 of 12 and building at 4 of 12 (33%) pass the quarter rule. | coverage_fde | 2026-12-23 |
| V-81 | se-topics-2.js, enablement, model answer | 176 words | Correct | Within the limits; a sample; "two hours on average" sits inside a made-up example ("Say it's how to set up a rule"), not a fact. | The guide's own data | 2026-12-23 |
| V-82 | se-topics-1.js, pilot, why | "2 of the 20 solutions engineer loops that print their steps ask about a proof of concept that you ran. Backblaze wants one whose result the customer did not hope for, and Deepgram a past win with its success criteria and trade-offs." | Partly right | 2 of 20 matches coverage_se. Backblaze asks you to walk through a proof of concept that you ran, including a result the customer did not hope for. Deepgram asks about a past technical win with its success criteria and trade-offs, not about a proof of concept as such. | https://job-boards.greenhouse.io/backblaze/jobs/5456407008 ; https://jobs.ashbyhq.com/Deepgram/d28f0a61-4a59-4817-b101-3457077b01b7 | 2026-12-23 |
| V-83 | se-topics-1.js, pilot, why | "Our count of 10 named forward deployed employers and 24 implementation employers found no such question." "proofs of concept are named in 60% of solutions engineer postings and in 19% of forward deployed ones" | Correct | coverage_fde, line 749 (0 of 10, 0 of 24). postings.tsv: 60% and 19%. | coverage_fde ; research/31 | 2026-12-23 |
| V-84 | se-topics-1.js, pilot, why | "and for deployment strategist jobs that ask you to defend a pilot's result, as Cursor does" | Partly right | The Cursor guide is for its AI deployment manager job: teach a group with a live demo, then defend the result of a pilot to executives. | https://www.aced.io/guides/cursor-ai-deployment-manager-interview | 2026-12-23 |
| V-85 | se-topics-1.js, pilot, tag Less (was More) | Tag Less | Correct | 2 of 20 SE loops, 0 of 10 forward deployed employers, 0 of 24 implementation employers. Both notes recommend Less. | coverage_se ; coverage_fde | 2026-12-23 |
| V-86 | se-topics-2.js, rfp, why | "None of the 20 ... It shows up only as one essay on an application form and as a duty in one posting." "named in 2% of solutions engineer postings, and security reviews in 3%" "second lowest of nine parts of the job, at 5.8 out of 10. The survey did not ask about security questionnaires." | Correct | coverage_se (SAI360's essay, Appspace's duty); postings.tsv (2% and 3%). The survey PDF rates filling in requests for proposal at 5.81, second lowest of nine (account planning is 5.62), and has no item on security questionnaires. | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf ; coverage_se ; research/31 | 2026-12-23 |
| V-87 | se-topics-2.js, rfp, tag Can skip (was Less) | Tag Can skip | Correct | Both notes recommend Can skip. | coverage_se ; coverage_fde | 2026-12-23 |
| V-88 | se-topics-2.js, upset, why | 0 of 20; "no implementation or integration report names one"; "at least 4 of the 76 reports, and in 9 of the 54 jobs"; Stripe; Ethyca; "3 of 24 implementation employers" | Correct | coverage_se; coverage_fde (no report names an angry customer; role plays at 3 of 24); reports.tsv (4 role plays); steps.tsv (9 of 54); the Stripe guide (system design with a customer support simulation); Ethyca's exercise (write a customer email that explains the problem and your solution). Outside the reports, Ashby's open implementation manager posting for Europe prints a 45-minute mock customer escalation call. | https://www.aced.io/guides/stripe-forward-deployed-engineer-interview ; https://github.com/ethyca/fde-takehome ; notes | 2026-12-23 |
| V-89 | se-topics-2.js, upset, tag Can skip (was Less) | Tag Can skip | Correct | coverage_se: Can skip for SE, keep for customer success. | coverage_se | 2026-12-23 |
| V-90 | se-topics-2.js, fit, why | Stripe "choose what a team can deliver in two weeks"; "1 of 10"; "Nothing in the solutions engineer, partner, presales or GTM sources has it"; "48% of forward deployed postings and 18% of solutions engineer ones" | Correct | The Stripe guide's scoping round asks what a team can deliver in 2 weeks; coverage_fde; coverage_se; postings.tsv. | https://www.aced.io/guides/stripe-forward-deployed-engineer-interview ; notes ; research/31 | 2026-12-23 |
| V-91 | se-topics-2.js, fit, tag Can skip (was Less) | Tag Can skip | Correct | coverage_se: Can skip for the SE family. Under coverage_fde's rule it would be Less (1 of 10 employers), but the site sends the reader to Breaking down a vague problem, which covers the skill. | coverage_se ; coverage_fde | 2026-12-23 |
| V-92 | se-topics-2.js, change, why | "3 of the 76 reports show a change in the middle: 2 for solutions architects and 1 of the 45 forward deployed ones." "None of the 20 solutions engineer loops and none of the 8 GTM engineer loops" | Correct | reports.tsv (change: 2 SA, 1 FDE); coverage_se. | research/31 ; coverage_se | 2026-12-23 |
| V-93 | se-topics-2.js, change, why | "A former hiring manager at AWS changed the problem on purpose. Good candidates adapted their design, and did not start again with another one." | Correct | The post (2025-11-27) says that its author was a principal solutions architect at AWS for two years, then sat on hiring panels as a manager for three years and made hire or no-hire decisions; its summary says five years of interviewing solutions architect candidates at AWS. So a former hiring manager is a fair short name. The author tweaked the problem: the good candidate pivots in real time, keeps the design and adjusts it, and is still hired (adapted correctly); the weak one falls back on memorized migration strategies, lists services and is rejected. The source title and leaveout table row 4 use the same name. | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o | 2026-12-23 |
| V-94 | se-topics-2.js, change, tag Can skip (was Less) | Tag Can skip | Correct | coverage_se: Can skip, or one line inside design. | coverage_se | 2026-12-23 |
| V-95 | se-topics-2.js, unfamiliar, why, first sentence, and the tag More | "Debugging code that somebody else wrote is in the loops of 5 of 10 named forward deployed employers." | Partly right | coverage_fde's row (line 64) is debugging, or code you did not write: Palantir, Scale AI, Honeycomb, Ramp and Anthropic. Ramp and Anthropic check debugging in general. Code written by somebody else is at 3 of 10, or 2 of 10 without Honeycomb's removed pages. The More tag follows the note's recommendation (line 733) and its quarter rule if debugging in general counts. | coverage_fde | 2026-12-23 |
| V-96 | se-topics-2.js, unfamiliar, why | "Honeycomb's work sample asks for small fixes in older code, then a talk about your change." | Outdated | See V-06. The pages are from 2018 and 2021 and are gone, the current postings print no steps, and the evidence was for engineers in general (coverage_fde, line 135). | https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring | 2026-12-23 |
| V-97 | se-topics-2.js, unfamiliar, why | "Anthropic has it inside its coding rounds, says a prep guide." | Partly right | The guide lists a debugging instinct, passing tests and handling edge cases, in a coding round where requirements are added to your own solution. It does not describe code written by somebody else. | https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview | 2026-12-23 |
| V-98 | se-topics-2.js, unfamiliar, why, the other claims | Palantir's "several hundred lines with faults in them"; Scale AI's "very large code base"; "Ramp checks debugging as a bar to pass"; "at least 6 of 45 forward deployed reports"; 0 of 20 and 0 of 24 | Correct | The Palantir guide: several hundred lines, perhaps with deliberate distractions. The Scale AI report: debugging a giant repo. Ramp: it validates fundamentals including debugging, and technical performance is a bar to pass. reports.tsv: existing_code 6, all forward deployed. coverage_se. | https://www.aced.io/guides/palantir-forward-deployed-engineer-interview ; https://www.aced.io/experiences/scale-ai-forward-deployed-engineer-interview-f232b4 ; https://builders.ramp.com/post/forward-deployed-engineering | 2026-12-23 |
| V-99 | se-topics-2.js, impl, why and tag More (was Less) | "12 of 24 employers, and 7 of the 24 ... A mock customer call is rarer, at 3 of 24. For implementation analysts, a SQL test ... 6 of 8 employers, and an Excel test in 4 of 8." | Correct | Matches coverage_fde section 3. 12 of 24 is half, and the note recommends More (line 735). | coverage_fde | 2026-12-23 |
| V-100 | se-topics-2.js, algo, why and tag Less | "14 forward deployed reports have code, and 4 of them describe a puzzle. It was easy at OpenAI, medium at Cresta and hard at Scale AI. At Palantir it was the first technical screen."; Cresta "did not get through"; Databricks; Google "in July 2026"; 0 of 20, 0 of 24, 0 of 8; GrowthBook | Correct | reports.tsv: code 14, puzzles 4 (Cresta, OpenAI, Palantir, Scale AI). OpenAI: basically an easy LeetCode problem. Cresta: LeetCode mediums, not cleared, more prep needed. Scale AI: a hard LeetCode-style question. Palantir: a LeetCode-style technical screen after the intro call. FastPrep: an associate with two hard coding rounds. fdeprep: July 2026, Google, about LeetCode medium. GrowthBook: no leetcode problems. 4 of 45 is under a quarter. | https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-0b9c09 ; https://www.aced.io/experiences/cresta-senior-forward-deployed-engineer-interview-77fb8e ; https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-2d15ae ; https://www.fastprep.io/experience/databricks-forward-deployed-engineer-interviews-7-experiences-2iy56qg6in ; https://fdeprep.dev/forward-deployed-engineer-interview ; https://www.ycombinator.com/companies/growthbook/jobs/cu5k8va-founding-solutions-engineer | 2026-12-23 |
| V-101 | se-topics-2.js, assessment, why, counts | "19 of the 76 reports have one, and 8 of those are at Amazon or AWS." "3 of 10 named employers use a timed coding test: ElevenLabs, Palantir and Salesforce." "None of the 20 solutions engineer loops that print their steps has one." | Correct | reports.tsv: 19 (10 architect, 7 forward deployed, 2 customer success), 8 of them at Amazon or AWS (7 architect, 1 forward deployed). research/31's text prints 7, for its architect column only. coverage_fde: 3 of 10. coverage_se: 0 of 20. | research/31 ; notes | 2026-12-23 |
| V-102 | se-topics-2.js, assessment, tag Less | "So it stays Less important in general. If you apply to one of these employers, treat it as More important." | Correct | coverage_fde (line 734) recommends More for ElevenLabs, Palantir, Salesforce and AWS; coverage_se has Less. Since 3 of 10 passes the quarter rule, More for forward deployed jobs as a whole would also be defensible. | notes | 2026-12-23 |
| V-103 | se-topics-2.js, assessment, why; coverage_se, line 116 | "But Veeva requires a personality test in all 22 of its presales consultant postings that print their steps." | Partly right | Two reads of Veeva's Lever board on 2026-12-23: 32 postings with solution consultant titles, 19 of them with printed steps, and all 19 with the test; the 13 without steps are all in Asia. The note's 22 of 35 did not reproduce with any title filter tried. "All" holds. | https://api.lever.co/v0/postings/veeva?mode=json | 2026-12-23 |
| V-104 | se-topics-2.js, strategist, why | "Mistral prints its steps." "Palantir prints none for its deployment strategists" | Correct | 22 of Mistral's 24 strategist postings print steps. None of Palantir's 26 deployment strategist postings on Lever prints steps; they name the hiring process only in standard notices on fraud and accommodations. | https://jobs.ashbyhq.com/mistral.ai ; https://api.lever.co/v0/postings/palantir?mode=json | 2026-12-23 |
| V-105 | se-topics-2.js, strategist, tag Less | "If you apply to Palantir or to one of its partner firms, treat it as More important." | Correct | Matches coverage_fde, line 736. | coverage_fde | 2026-12-23 |
| V-106 | se-topics-2.js, strategist, why | "only a timeline for students and new graduates" | Partly right | Palantir heads that timeline as its engineering interview process, for forward deployed software engineers and software engineers. | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| V-107 | se-topics-2.js, learning, why | "1 of 10 named forward deployed employers"; "Palantir's timeline for students names it next to decomposition"; the infrastructure candidate; the invented query language; Clay's guide | Correct | coverage_fde. The timeline names learning next to decomposition. The infrastructure report: learning, decomposition and Python debugging. Prepfully: an invented query language, and fluency in SQL first. Clay's guide: V-24. | https://www.palantir.com/careers/students-and-early-talent/ ; https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-2d15ae ; https://prepfully.com/interview-guides/palantir-deployment-strategist | 2026-12-23 |
| V-108 | se-topics-2.js, learning, tag Less | "So it stays Less important. For Palantir, treat it as More important." | Correct | Matches coverage_fde, line 737. | coverage_fde | 2026-12-23 |
| V-109 | se-topics-2.js, learning, why | "a Clay posting expects your skill with Clay to grow during the interviews" | Partly right | See V-14: the expectation is for candidates with no Clay experience. | https://jobs.ashbyhq.com/claylabs/6b17834a-f98b-47e7-a87a-303a705b6618 | 2026-12-23 |
| V-110 | se-topics-2.js, teach, why and tag Less | 0 of 20; "a standard question ... a small version of the whole job"; GitLab; Sauna "in the first call"; "4 of 12 sources" | Correct | Quota Crushers: teach me something technical in three minutes, the whole job in miniature. GitLab: explain technical concepts at different levels of complexity. Sauna's intro call: explain something technical as if they were not technical. coverage_fde: 4 of 12. | https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/ ; https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/peer_instructions/ ; https://jobs.ashbyhq.com/sauna.ai/aa78d487-4a6d-4445-8a6c-380e1eca0aec | 2026-12-23 |
| V-111 | se-topics-2.js, evals, why and tag Less | "named in 23% of forward deployed postings, by 12 employers. In solutions engineer postings it is 11%, and most of those are at Anthropic and OpenAI." "Nine of the 76 reports" "None of the 20" | Correct | postings.tsv: 59 of 552 solutions postings (11%), 47 of them at Anthropic (27) and OpenAI (20); 23% of forward deployed postings, at 12 employers. reports.tsv: AI topics in 9. coverage_se: 0 of 20. | research/31 ; coverage_se | 2026-12-23 |
| V-112 | se-topics-2.js, trial, why and tag Less | "8 of the 25 forward deployed jobs ... and 1 of 22 solutions jobs. All of them are small companies." "None of the 10 named forward deployed employers"; "3 of the 8"; "Among 24 implementation employers, 2" | Correct | steps.tsv: 8 of 25 (Sauna, Tesora, Bemlo, Zymbly, The Prompting Company, Arini, Comena, Clicks Health) and 1 of 22 (Finto). coverage_fde: 0 of 10, and PostHog and PERQ at 2 of 24. coverage_se: 3 of 8. See V-21 to V-23. | research/31 ; notes | 2026-12-23 |
| V-113 | se-topics-2.js, impl, more, items 1 and 2 (count by title and its table) | 8 analyst employers and 24 of engineers and consultants; SQL 6 and 2; Excel 4 and 0; case 0 and 12; presenting 0 and 7; recruiter 3 and 11; behavioral 2 and 6; mock call 0 and 3; paid or shadow day 0 and 2; mapping, going live or troubleshooting 0 and 0 | Correct | Matches coverage_fde section 3, including MeridianLink's possible exercise for analysts. | coverage_fde | 2026-12-23 |
| V-114 | se-topics-2.js, impl, more, item 3 | "Agave prints a mock onboarding call of 30 minutes, with a team member as the customer." "MeridianLink says that its video interview may include an exercise for the job." | Partly right | Agave's posting prints a 30-minute mock onboarding call in which a team member plays the customer. MeridianLink's hiring page says that its talent team schedules a virtual interview, which may include a skills-based exercise relevant to the position. It says virtual, not video. Minor. | https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer ; https://www.meridianlink.com/careers/ | 2026-12-23 |
| V-115 | se-topics-2.js, impl, more, item 3 | "Ashby gives a take-home, then a 30-minute deep dive on it with two implementation specialists. In 2 of its 4 postings it also has a 60-minute mock customer call." | Outdated | The take-home posting is closed (V-19). The postings with a mock call print no take-home, so "also" is wrong. Of the 4 postings: 1 closed with a take-home, 2 with a 60-minute mock call (1 closed, 1 open) and 1 open with a 45-minute mock customer escalation call (V-20). | See V-19 and V-20 | 2026-12-23 |
| V-116 | se-topics-2.js, impl, more, items 4 and 5, and checks | "Postings name mapping data, going live and troubleshooting often, but no report for these titles asks about them."; one take-home in full; "Give each about 15 minutes." | Partly right | coverage_fde, line 375, says that 0 of 24 interviews ask about mapping data, going live and troubleshooting, while 50% to 71% of postings name them. But the count it cites (paths.js, research/33 line 47, and the note's own line 687) gives 57% for troubleshooting, 50% for going live, 71% for APIs or integrations and 39% for SQL or data models; mapping data has no share of its own. Enforce's SQL and Excel tests take about 15 minutes each. The take-home is neither named nor linked, as the site says; it was not opened here. | coverage_fde | 2026-12-23 |
| V-117 | se-topics-2.js, strategist, table row 1, second cell | "A coding test on HackerRank, a 30-minute recruiter chat, a 30 to 45 minute technical interview with an engineer, then two one-hour interviews, learning and decomposition, and a hiring manager interview based on them" | Correct | The timeline on Palantir's page shows these steps in this order. | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| V-118 | se-topics-2.js, strategist, table row 1, first cell | "Palantir, printed for students and new graduates" | Partly right | See V-106: it is the engineering timeline. | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| V-119 | se-topics-2.js, strategist, table row 2 | "A talk about motivation, a vague problem, a new query language or a data case [[pf_pal]]. Lately some candidates build a demo in Foundry at home and record a short video about it. A prep guide calls this recent and not universal" | Partly right | The Prepfully part is right. The Aced guide gives about a week to build a working demo in Foundry and AIP, then a recorded video walkthrough or a live presentation, and says this surfaced only recently and is not universal. The live option is left out. | https://www.aced.io/guides/palantir-deployment-strategist-interview ; https://prepfully.com/interview-guides/palantir-deployment-strategist | 2026-12-23 |
| V-120 | se-topics-2.js, strategist, table row 3 | "Firms that deliver Foundry projects for clients, such as Unit8, hire deployment strategists too, and run their own interviews. Two reports from partner firms, both for engineering titles, had live coding or a coding project in Foundry" | Correct | V-13. coverage_fde: Unit8 (live coding, for a Foundry engineer) and Deloitte (a coding project in Foundry), single excerpts. | https://builtincharlotte.com/job/deployment-strategist-usa/10661305 ; coverage_fde | 2026-12-23 |
| V-121 | se-topics-2.js, strategist, table row 7 (Mistral, printed) | "Most 2026 postings: 45 minutes on business sense, 60 minutes deep on LLMs, a panel on work that you prepare at home, a 30 minute value talk, then references. One Palo Alto posting for physics uses the panel for a customer meeting to play and a use case to scope" | Partly right | 24 strategist postings, all published in 2026; 22 print steps. 19 have the deep dive on LLMs, 2 a deep dive on physics AI, and 1 Palo Alto physics posting the role play and scoping panel. All 22 start with a recruiter screening call and a 30-minute hiring manager interview, which the row leaves out. | https://jobs.ashbyhq.com/mistral.ai ; https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7 ; https://api.ashbyhq.com/posting-api/job-board/mistral.ai?includeCompensation=true | 2026-12-23 |
| V-122 | se-topics-2.js, strategist, more, item 1 | "Palantir's own postings say deployment strategist." "'Foundry deployment strategist' is a title that some of its partner firms use." "Unit8's posting for the United States asked for skill with Foundry and with AIP" | Partly right | The first and third parts are right (V-104, V-13). coverage_fde (line 187) shows one partner firm with that title. Unit8's title is Deployment Strategist (USA). A second listing found by search returned HTTP 410. | coverage_fde ; https://talents.vaia.com/companies/pvm/foundry-deployment-strategist-accelerate-impact-67952337/ | 2026-12-23 |
| V-123 | se-topics-2.js, strategist, more, item 2 (pay) | The three pay ranges and the removal date | Correct | See V-11, V-12 and V-13. | See V-11 to V-13 | 2026-12-23 |
| V-124 | se-topics-2.js, strategist, checks, item 4 | "be ready to build a small demo in Foundry over about a week, and to show it in a short recorded video" | Partly right | The guide allows a recorded video or a live presentation. The part on partner firms matches coverage_fde (line 215). | https://www.aced.io/guides/palantir-deployment-strategist-interview | 2026-12-23 |
| V-125 | se-topics-2.js, assessment, what and table rows 1, 5 and 6 | "It can be a personality test"; the personality row; "Scale AI, Palantir. ElevenLabs, 60 minutes on CodeSignal. Salesforce, on HackerRank in one report"; the Shopify row | Correct | See V-16, V-30, V-32 and V-17. The Scale AI report and the Palantir guide describe timed code. | See those rows | 2026-12-23 |
| V-126 | se-topics-2.js, trial, more, item 2 | Zymbly paid and at a customer; Arini two days on one project; The Prompting Company pays for a short real task; PostHog's paid day, without real customers in customer success "because it calls that risky" | Correct | Zymbly: an in-person paid work trial on site with a customer, speaking to users. Arini: a 2-day end-to-end project on site in San Francisco. The Prompting Company: a paid work trial on a short real-world task. PostHog: a paid SuperDay for sales and customer success; customer success candidates do not work with real customers, which it calls risky. | https://www.ycombinator.com/companies/zymbly/jobs/ueWPYCh-forward-deployed-engineer ; https://www.ycombinator.com/companies/arini/jobs/UatrDy5-forward-deployed-engineer ; https://www.ycombinator.com/companies/the-prompting-company/jobs/BulSAbS-forward-deployed-engineer ; https://posthog.com/handbook/people/hiring-process/sales-cs-hiring | 2026-12-23 |
| V-127 | se-topics-2.js, screen, breaks, item 4 | "With a missing experience, it is one of the two reasons for a no that come up most in our second count, though every count there is small." | Partly right | coverage_se's takeaway says so, but in its table missing experience is 6 of 16 and weak answers about yourself 5 of 16, in one set of reports, while the balance adds up to about 5 people across three other sources (1 Google post of 2019, up to 3 people in a Google thread of 2020 to 2022, 1 Zscaler report). So the balance ties with weak answers about yourself for second place. | coverage_se, lines 228 to 254 | 2026-12-23 |
| V-128 | se-topics-2.js, screen, breaks, item 4 | "One Google customer engineer did well on the technical questions and poorly on the sales ones." | Partly right | The recruiter said the candidate did well on the technical questions but was still a bit lacking on the sales questions. | https://www.teamblind.com/post/google-customer-engineer-interview-rejected-ln0eoskf | 2026-12-23 |
| V-129 | se-topics-2.js, screen, breaks, item 4 | "Another was too technical in the role-related round: the panel wanted a short message for executives, and depth only when it asked." | Partly right | A reply of 2020-10-06: rejected as too technical in the role-related round; the replier thinks they look for messages at the executive level with a technical deep dive only when needed. A reply of 2022 in the same thread thinks it went too technical too. Nobody says short, and the panel does not speak in the thread. | https://www.teamblind.com/post/gcp-rrk-round-results-gijuisdi | 2026-12-23 |
| V-130 | se-topics-2.js, screen, checks, item 1 | "Say the same point twice, once for an engineer and once for an executive." | Correct | Advice; it matches coverage_se's inference. | coverage_se | 2026-12-23 |
| V-131 | se-topics-2.js, aicoding, more, item 2 | "Some employers record the interview themselves." Talkdesk and Lumana; "So do not run a notetaker of your own unless the employer has said yes." | Correct | See V-07 and V-08. The advice follows from them. | See V-07 and V-08 | 2026-12-23 |
| V-132 | se-topics-2.js, aicoding, table row 2 (new text outside the listed scope) | "Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant" | Correct | Amazon's article, published 2026-01-22, says its reimagined technical assessments for software development engineers let candidates work with an interactive AI assistant on a real coding platform. | https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon | 2026-12-23 |
| V-133 | se-topics-2.js, leaveout, table row 6 | "Each was used by just under 20% of managers"; Veeva; Shopify; "AWS has a work style test" | Correct | In the survey's chart, psychometric personality tests are at about 19.5% and cognitive tests at about 18.5% (read from the rendered page). The respondents are 103 presales leaders, so managers is a plain word for them. See V-16, V-17 and aws_hire. The Google part is in V-33. | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| V-134 | se-topics-2.js, leaveout, model answer | 158 words | Correct | Within the limits; the day plan is gone; a sample; no number is given as fact. | The guide's own data | 2026-12-23 |
| V-135 | se-review.js, idea "A pilot needs an end" (tag now Less, was More) | "Two to four weeks, three or four written tests, one named judge, and a date for the decision. [[kore1]] Without them it is a free trial that never ends." | Correct | KORE1 (2026-10-15): two to four weeks, three or four written success criteria the buyer agrees to in advance, a named technical evaluator, and a date for a decision meeting; otherwise a free trial that never ends. "Tests" stands for success criteria. The tag now matches the pilot topic. | https://www.kore1.com/sales-engineer-interview-questions/ | 2026-12-23 |
| V-136 | seloop.js, card partner-solutions-architect, other fields | "A technical advisor who works with partner companies ... more than with buyers."; "You help the partner's engineers build on the product, and help the partner sell what it builds to its own customers."; example, contrast and test | Correct | In line with aws_psa, shopify_psa and c_awspsa. The example and the test are illustrations. | See V-09, V-17, V-29 | 2026-12-23 |
| V-137 | seloop.js, card partner-solutions-architect, more | "A partner manager owns the business side of the relationship." | Partly right | No source in the guide says so. AWS partner development manager postings give that role the strategic growth of a partner portfolio and joint selling (for example job 10630750, London, posted 2026-12-16), and the aws_psa posting lists business development as its own team, so the sentence holds at AWS. Shopify's partner architect posting says that its job combines technical consulting with partner and project management, so it does not hold there. A posting found by an earlier search (job 2651080) returned HTTP 404. | https://www.amazon.jobs/en/jobs/10630750/senior-partner-manager-system-integrators ; https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539 ; https://www.amazon.jobs/en/jobs/10593744/senior-public-sector-partner-solutions-architect-applied-ai-partner-solutions-architecture ; https://amazon.jobs/en/jobs/2651080/amer-partner-development-manager-aws-marketplace-amer-awsmp-consulting-scale | 2026-12-23 |
| V-138 | coverage_se, line 154 | "working with a partner manager on sell-to and sell-through goals" | Partly right | The reply says account manager. The site copied the note's wording (V-46). | https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj | 2026-12-23 |
| V-139 | research/31 and its data, against the numbers that the site cites to [[tally]] | 76 reports, 54 jobs, 826 postings, and the shares quoted in V-83, V-86, V-88, V-90, V-92, V-98, V-100, V-101, V-111 and V-112 | Correct | count.py and the three tables give every number checked: online tests 19, existing code 6, change 3, role plays 4, AI topics 9, trials 8 and 1, acting with a customer 9 of 54, and postings at 60%, 19%, 18%, 48%, 11%, 23%, 2% and 3%. | research/31 ; research_notes/se-fde-interviews-2026-12-22/ | 2026-12-23 |
| V-140 | coverage_fde, line 493 | "**ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR" | Outdated | The cited posting returns 404. Of 48 AI/ML consultant postings in the United States on 2026-12-23, 14 name SageMaker or Bedrock and 9 name EMR (V-63). | See V-10 and V-63 | 2026-12-23 |
| V-141 | coverage_fde, line 574 | "**AWS:** the recruiter often says that Amazon gives no feedback." | Partly right | Two posts: in 2024 the candidate was told that AWS cannot give feedback as a rule; in 2022 the caller only had none to share. Neither is a ProServe report. | Same two Blind posts as V-65 | 2026-12-23 |
| V-142 | coverage_fde, line 52, and the rows on debugging and take-homes that cite the same links | Honeycomb's blog and its 2021 talk slides | Outdated | Both links return 404; the archived copy of the blog opens (V-06). | https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring | 2026-12-23 |
| V-143 | se-topics-2.js, enablement, more, item 3: text added at 13:11 on 2026-12-23, after this review began | "(product name as of December 2026; Microsoft's AI names and bundles changed often in 2025 and 2026)" | Correct | Microsoft's product page is titled Microsoft Copilot Studio on 2026-12-23. The remark on frequent changes has no source, but it is a caution and no other claim rests on it. | https://www.microsoft.com/en-us/copilot/products/copilot-studio | 2026-12-23 |

## 2. Fixes needed

One entry for each row that is not Correct; a row can have more than one entry. Every Current text below was copied from the file named in its heading, and a script (python3) confirmed that each one occurs exactly once in that file on 2026-12-23. All 51 replacements were then applied to a scratch copy of the repository, where `node check-data.js` gave the same report as on an unchanged copy, except that the guide has 162 sources instead of 161 (the new `ashby_jobs`). In the copy, every [[key]] resolves, no table has more than 4 columns or a key in its heading, every row keeps its number of cells, no text has an em or en dash, and the six model answers keep their word counts (junior 191, partner 168, integration 203, delivery 194, enablement 176, leaveout 158).

Entries RE-8, RE-11, RE-14, RE-24, RE-25 change nothing: they are listed because their rows are Cannot verify, and the text already hedges or the source cannot be read. Entry RE-1 is optional. Entries RE-16, RE-20, RE-21, RE-22, RE-32, RE-38, RE-48, RE-49, RE-50, RE-51 change the count notes, not the site.

### RE-1 (V-02, Outdated): site/data/interview/se-sources.js, the guide's checked date

Current:
```text
checked: "2026-12-22",
```

Replacement:
```text
checked: "2026-12-23",
```

Why: Optional and minor. The parts reviewed here were changed and their pages opened on 2026-12-23, as the file's own header says. Change it only if the date is meant to show the last day of checking.

### RE-2 (V-06, Outdated): site/data/interview/se-sources.js, source honeycomb, title and link

Current:
```text
Honeycomb: talk slides by its VP of Engineering on how it hires, with a work sample in older code (2021)", u: "https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf"
```

Replacement:
```text
Honeycomb: blog post on how it hires engineers, with a take-home in existing code and a talk about your pull request (2018, archived copy of January 2026)", u: "https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring"
```

Why: Both the slides and the live blog post return 404. The archived copy opens (HTTP 200) and backs the two facts that the site uses. Honeycomb's 13 current Greenhouse postings, 3 of them forward deployed, print no steps.

### RE-3 (V-10, Outdated): site/data/interview/se-sources.js, source aws_proml, title and link

Current:
```text
AWS: AI/ML consultant posting in Professional Services", u: "https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services"
```

Replacement:
```text
AWS: machine learning consultant posting in Professional Services that prefers SageMaker and Bedrock, Vancouver (December 2026)", u: "https://www.amazon.jobs/en/jobs/10626473/consultant-machine-learning-proserve-shared-delivery-team-data-ai"
```

Why: Job 2774442 returns 404. Job 10626473 (posted December 10, 2026) lists SageMaker and Bedrock among preferred AWS services. A United States alternative is job 10578465 (Atlanta, posted October 14, 2026, a senior title): https://www.amazon.jobs/en/jobs/10578465/sr-delivery-consultant-genai-ml-data-science-professional-services-aws-industries

### RE-4 (V-14, Partly right): site/data/interview/se-sources.js, source clay_job, title

Current:
```text
Clay: a posting that expects your skill with Clay to grow during the interviews (2026)
```

Replacement:
```text
Clay: a GTM engineer posting that expects candidates new to Clay to show growing skill with it during the interviews (December 2026)
```

Why: The posting (GTM Engineer, Systems and Infrastructure, published 2026-12-21) says Clay experience is not required but highly preferred, and that successful candidates with no Clay experience show growing proficiency through the process.

### RE-5 (V-19, Outdated): site/data/interview/se-sources.js, source ashby_impl, title

Current:
```text
Ashby: implementation consultant posting that prints its steps (a copy on a job board)
```

Replacement:
```text
Ashby: implementation consultant posting with a take-home, now closed (a copy on a job board)
```

Why: The copy says that the job no longer accepts applications, and that it was posted more than 6 months ago.

### RE-6 (V-20, Outdated): site/data/interview/se-sources.js, source ashby_spec, whole line, plus a new source line after it

Current:
```text
      ashby_spec: { g: OWN, t: "Ashby: implementation specialist posting with a mock customer call (a copy on a job board)", u: "https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas" },
```

Replacement:
```text
      ashby_spec: { g: OWN, t: "Ashby: implementation specialist posting with a mock customer call, now closed (a copy on a job board, November 2026)", u: "https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas" },
      ashby_jobs: { g: OWN, t: "Ashby: job board, with two open implementation postings that print a mock call and no take-home (December 2026)", u: "https://jobs.ashbyhq.com/Ashby" },
```

Why: The copy, posted November 7, 2026, no longer accepts applications. The second line adds the new source ashby_jobs, right after ashby_spec. Ashby's board (HTTP 200) has two implementation postings, published 2026-12-09 and 2026-12-11: one with a 60-minute mock call, one with a 45-minute mock customer escalation call. Neither prints a take-home.

### RE-7 (V-33, Cannot verify): site/data/interview/se-topics-2.js, leaveout, table row 6 (personality and thinking tests), second cell

Current:
```text
Google's customer engineer loop has a general cognitive ability interview [[iga_gce]].
```

Replacement:
```text
Google's customer engineer loop has had a general cognitive ability interview, says a prep guide, and a 2020 candidate names one [[iga_gce c_gce20]].
```

Why: IGotAnOffer returns HTTP 403 to automated reads, so its page was not read. A reply in the c_gce20 thread (October 2020) says that its GCA and leadership interviews were cleared. Google's own hiring page shows no text without JavaScript.

### RE-8 (V-41, Cannot verify): site/data/interview/se-topics-2.js, junior, why

Current:
```text
The evidence is thin, and part of the Salesforce reports is from 2017 and 2018, so it stays Less important.
```

Replacement:
```text
The evidence is thin, and part of the Salesforce reports is from 2017 and 2018, so it stays Less important.
```

Why (no change): No change. The Talkdesk and Salesforce reports behind the counts are Glassdoor excerpts, which refuse automated reads. The text already says that the evidence is thin. Recheck by hand in a browser if needed.

### RE-9 (V-46, Partly right): site/data/interview/se-topics-2.js, partner, more, item 3

Current:
```text
**Half of the job is selling with the partner.** A former AWS partner architect in the same thread says that success depends on explaining technical ideas, on working with a partner manager toward goals for what the partner uses and what it sells on, and on building the relationship. [[c_awspsa]]
```

Replacement:
```text
**Selling with the partner is part of the job.** A former AWS partner architect in the same thread says that success depends on explaining technical ideas, on working with an account manager toward goals for what the partner uses and what it resells, and on building the relationship. [[c_awspsa]]
```

Why: The Blind reply (June 1, 2022) names an account manager and sell-to and sell-through goals. No source gives a half.

### RE-10 (V-52, Partly right): site/data/interview/se-topics-2.js, integration, more, item 1

Current:
```text
Postings and prep pages name rate limits, written messages to the client and troubleshooting, but no report with an employer's name tests them yet. One take-home without a name was mostly emails to a client. [[tally_fde]]
```

Replacement:
```text
Prep pages name rate limits, and one take-home without an employer's name was mostly emails to a client. No report with an employer's name tests rate limits, written messages or troubleshooting yet. [[tally_fde]]
```

Why: The note gives rate limits as prep pages only, written messages as 1 report with no employer named, and troubleshooting as 0 of 7 with only nearby evidence. It gives no integration postings for any of the three.

### RE-11 (V-57, Cannot verify): site/data/interview/se-topics-2.js, integration, why

Current:
```text
All of this comes from short excerpts of reviews, and the title is not confirmed at three of the employers.
```

Replacement:
```text
All of this comes from short excerpts of reviews, and the title is not confirmed at three of the employers.
```

Why (no change): No change. The integration, implementation, analyst and enablement reports, and the two partner firm reports in the strategist table, are Glassdoor excerpts, which refuse automated reads. The site's numbers match the note. The text already says that it rests on excerpts.

### RE-12 (V-61, Partly right): site/data/interview/se-topics-2.js, delivery, table row 3 (The loop), second cell

Current:
```text
4 or 5 interviews of about an hour, 5 to 7 hours in all, with a bar raiser from outside the team [[aws_hire]]
```

Replacement:
```text
4 or 5 interviews of about an hour, and one candidate was told 5 to 7 hours in all [[tally_fde]]. Loops include a bar raiser, a neutral third party [[aws_hire]]
```

Why: AWS's page gives no number or length of interviews. It says that loops include neutral parties called bar raisers, an objective third party. The note gives about 1 hour each and 5 to 7 hours in all, which one candidate (R1) was told.

### RE-13 (V-63, Partly right): site/data/interview/se-topics-2.js, delivery, more, item 2

Current:
```text
although machine learning postings in ProServe prefer hands-on skill with them.
```

Replacement:
```text
although some machine learning postings in ProServe prefer hands-on skill with them.
```

Why: Of 48 AI/ML consultant postings in the United States that an amazon.jobs search returned on 2026-12-23, 14 name SageMaker or Bedrock (11 SageMaker, 8 Bedrock, 5 both), nearly all under preferred qualifications, and 34 name neither, among them three opened by hand.

### RE-14 (V-64, Cannot verify): site/data/interview/se-topics-2.js, delivery, more, item 2

Current:
```text
None has the 10-minute presentation that one prep site claims.
```

Replacement:
```text
None has the 10-minute presentation that one prep site claims.
```

Why (no change): No change. The prep site (dataford.io) returned HTTP 429, as it did for the note. That none of the 9 reports has it matches the note.

### RE-15 (V-65, Partly right): site/data/interview/se-topics-2.js, delivery, more, item 3

Current:
```text
**Feedback is rare.** In at least 2 reports, the recruiter said that Amazon gives no feedback. The one stated reason in these reports, from 2021, was stories with too little data to decide. [[tally_fde]]
```

Replacement:
```text
**Feedback is rare.** In 2 AWS reports for other jobs, from 2022 and 2024, the candidate got no feedback, and one was told that AWS gives none as a rule. The one stated reason in the ProServe reports, from 2021, was too little data, meaning evidence about the principles, to decide. [[tally_fde]]
```

Why: The two Blind posts are dated July 1, 2022 (a marketing role; the caller had no feedback to share) and February 5, 2024 (role not stated; told that AWS as a rule cannot give feedback). Neither is a ProServe report. The 2021 ProServe post says the team lacked enough data to decide, and links it to data points about the principles.

### RE-16 (V-66, Wrong): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, section on reasons for a no, row on AWS feedback

Current:
```text
2 or more (2024 to 2025, roles not confirmed)
```

Replacement:
```text
2 (one from July 2022, for a marketing role, and one from February 2024, role not stated)
```

Why: Dates and roles as the two Blind posts show them.

### RE-17 (V-68, Partly right): site/data/interview/se-topics-2.js, delivery, breaks, item 1

Current:
```text
Stories without numbers. The one stated reason for a no in these reports was too little data. [[tally_fde]]
```

Replacement:
```text
Stories too thin to judge. The one stated reason for a no in these reports was too little data, meaning evidence about the principles. [[tally_fde]]
```

Why: In the 2021 post, data means data points about the Leadership Principles, not numbers inside a story.

### RE-18 (V-72, Partly right): site/data/interview/se-topics-2.js, delivery, why

Current:
```text
Of 9 ProServe reports with a link, 7 had Leadership Principle questions, 6 a phone screen that mixed cloud basics with the principles, 4 a loop of 4 or 5 interviews, and 4 some coding.
```

Replacement:
```text
Of 9 ProServe reports with a link, 7 had Leadership Principle questions, and 6 a phone screen, which in 4 of them mixed technical questions with the principles. 4 describe the loop, and 3 had some coding.
```

Why: Seven of the 9 reports (all on Blind) open. In R8 the only account of an interview, by a ProServe consultant replying, says there were no specific coding questions and nothing like LeetCode, so R8 belongs with the reports that had no coding. The phone screens in R1, R2, R3 and R4 mix technical questions with the principles (R1's technical part was a medium coding problem); R6 does not say what its phone interview asked, and R8 calls its screen technical fundamentals. R1 gives the loop in hours, not interviews.

### RE-19 (V-72, Partly right): site/data/interview/se-topics-2.js, delivery, table row 5 (Some coding)

Current:
```text
"One medium problem, or an online coding exam. 3 of the 9 say that there was no LeetCode", "4 of 9 reports"
```

Replacement:
```text
"One medium problem, or an online coding exam. 4 of the 9 say that there was no LeetCode or no coding question", "3 of 9 reports"
```

Why: Same reason: R8 moves from some coding to no coding question.

### RE-20 (V-72, Partly right): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, ProServe takeaway, phone screen line

Current:
```text
- a one-hour phone screen that mixes cloud basics with LPs in 6;
```

Replacement:
```text
- a phone screen in 6, with technical questions and LPs in 4 of them;
```

Why: R1, R2, R3 and R4 describe both; R6 does not say what was asked, and R8 calls it technical fundamentals. Only R2 and R3 give its length, one hour.

### RE-21 (V-72, Partly right): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, ProServe takeaway, coding line

Current:
```text
- some coding in 4, while 3 say there was no LeetCode;
```

Replacement:
```text
- some coding in 3, while 4 say there was no LeetCode or no coding question;
```

Why: R8's reply says that there were no specific coding questions.

### RE-22 (V-72, Partly right): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, ProServe table, row Some coding, count cell

Current:
```text
4 of 9 (R1, R5, R8, R10). 3 of 9 say no LeetCode or no live coding (R1 for the loop, R2, R3)
```

Replacement:
```text
3 of 9 (R1, R5, R10). 4 of 9 say no LeetCode or no live coding (R1 for the loop, R2, R3, R8)
```

Why: Same reason. R5 (Glassdoor) and R10 (Blind returned HTTP 202 with an empty page) could not be opened and are kept as the note gives them.

### RE-23 (V-74, Cannot verify): site/data/interview/se-topics-2.js, enablement, what

Current:
```text
AI enablement titles add building AI or low-code flows for other teams.
```

Replacement:
```text
AI enablement titles add building AI or low-code flows for other teams. [[tally_fde]]
```

Why: The note's only basis is one AI enablement posting, and its own line 25 says that page could not be read. A search on 2026-12-23 found a third-party copy of such a posting, but it returned HTTP 403. Adding the key at least shows where the claim comes from.

### RE-24 (V-76, Cannot verify): site/data/interview/se-topics-2.js, enablement, more, item 1

Current:
```text
In one report of a 15-minute session on a topic that you choose, the advice was to keep the topic small. [[tally_fde]]
```

Replacement:
```text
In one report of a 15-minute session on a topic that you choose, the advice was to keep the topic small. [[tally_fde]]
```

Why (no change): No change. The Reddit thread behind it returned an empty page to an automated read.

### RE-25 (V-78, Cannot verify): site/data/interview/se-topics-2.js, enablement, more, item 3

Current:
```text
No report tests it, so learn it only if your posting names it. [[tally_fde]]
```

Replacement:
```text
No report tests it, so learn it only if your posting names it. [[tally_fde]]
```

Why (no change): No change. The posting that names Copilot Studio was not opened (see V-74). That no report tests it matches the note.

### RE-26 (V-82, Partly right): site/data/interview/se-topics-1.js, pilot, why

Current:
```text
ask about a proof of concept that you ran.
```

Replacement:
```text
ask about a proof of concept or a technical win of yours.
```

Why: Deepgram asks about a past technical win, with its success criteria and trade-offs, not about a proof of concept as such.

### RE-27 (V-84, Partly right): site/data/interview/se-topics-1.js, pilot, why

Current:
```text
and for deployment strategist jobs that ask you to defend a pilot's result, as Cursor does.
```

Replacement:
```text
and for deployment jobs that ask you to defend a pilot's result, as Cursor does for its deployment managers.
```

Why: The Cursor guide is for its AI deployment manager job, not a deployment strategist.

### RE-28 (V-95, Partly right): site/data/interview/se-topics-2.js, unfamiliar, why

Current:
```text
Debugging code that somebody else wrote is in the loops of 5 of 10 named forward deployed employers. [[tally_fde]]
```

Replacement:
```text
Debugging is in the loops of 5 of 10 named forward deployed employers, and at 3 of them it is in code that somebody else wrote. [[tally_fde]]
```

Why: The note's row is debugging, or code you did not write. Ramp and Anthropic check debugging in general. Palantir, Scale AI and, in old pages, Honeycomb use code that the candidate did not write.

### RE-29 (V-96, Outdated): site/data/interview/se-topics-2.js, unfamiliar, why

Current:
```text
Honeycomb's work sample asks for small fixes in older code, then a talk about your change. [[honeycomb]]
```

Replacement:
```text
Honeycomb described a take-home in existing code, then a talk about your pull request, in a 2018 blog post that is no longer online. [[honeycomb]]
```

Why: Goes with the new honeycomb source line in V-06.

### RE-30 (V-97, Partly right): site/data/interview/se-topics-2.js, unfamiliar, why

Current:
```text
Anthropic has it inside its coding rounds, says a prep guide. [[ac_anth]]
```

Replacement:
```text
Anthropic checks debugging inside its coding round, in code that you write as the task grows, says a prep guide. [[ac_anth]]
```

Why: The guide lists debugging instinct as passing tests and handling edge cases while requirements are added to your own solution.

### RE-31 (V-103, Partly right): site/data/interview/se-topics-2.js, assessment, why

Current:
```text
But Veeva requires a personality test in all 22 of its presales consultant postings that print their steps.
```

Replacement:
```text
But Veeva requires a personality test in every one of its presales consultant postings that print their steps, 19 of its 32 on 2026-12-23.
```

Why: Two reads of Veeva's Lever board on 2026-12-23 found 32 postings with solution consultant titles, 19 of them with printed steps, and all 19 with the test. The 13 without steps are all in Asia, as the note says.

### RE-32 (V-103, Partly right): research_notes/Solutions and GTM prep verification/coverage_se_presales.md, consultant table, row on printed steps

Current:
```text
Veeva prints the same steps in 22 of its 35 postings
```

Replacement:
```text
Veeva prints the same steps in 19 of its 32 postings (recount on 2026-12-23; an earlier read gave 22 of 35)
```

Why: Same recount. Line 302 of the note repeats the 22.

### RE-33 (V-106, Partly right): site/data/interview/se-topics-2.js, strategist, why

Current:
```text
only a timeline for students and new graduates
```

Replacement:
```text
only an engineering timeline for students and new graduates
```

Why: Palantir heads that timeline as its engineering interview process, for forward deployed software engineers and software engineers.

### RE-34 (V-109, Partly right): site/data/interview/se-topics-2.js, learning, why

Current:
```text
a Clay posting expects your skill with Clay to grow during the interviews.
```

Replacement:
```text
a Clay posting expects candidates who have not used Clay to show growing skill with it during the interviews.
```

Why: See V-14.

### RE-35 (V-114, Partly right): site/data/interview/se-topics-2.js, impl, more, item 3 (What employers print)

Current:
```text
MeridianLink says that its video interview may include an exercise for the job. [[meridian]]
```

Replacement:
```text
MeridianLink says that its virtual interview may include a skills-based exercise for the job. [[meridian]]
```

Why: Minor. MeridianLink's page says that its talent team schedules a virtual interview, which may include a skills-based exercise relevant to the position. It does not say video.

### RE-36 (V-115, Outdated): site/data/interview/se-topics-2.js, impl, more, item 3

Current:
```text
Ashby gives a take-home, then a 30-minute deep dive on it with two implementation specialists. [[ashby_impl]] In 2 of its 4 postings it also has a 60-minute mock customer call. [[ashby_spec tally_fde]]
```

Replacement:
```text
In one Ashby posting, now closed, a take-home came first, then a 30-minute deep dive on it with two implementation specialists. [[ashby_impl]] Two other Ashby postings, one of them still open, have a 60-minute mock call instead, and a fourth has a 45-minute mock call about a customer escalation. [[ashby_spec ashby_jobs tally_fde]]
```

Why: Needs the new source ashby_jobs from V-20. The postings with a mock call print no take-home, so also is wrong.

### RE-37 (V-116, Partly right): site/data/interview/se-topics-2.js, impl, more, item 4 (The job and the interview differ)

Current:
```text
Postings name mapping data, going live and troubleshooting often, but no report for these titles asks about them. [[tally_fde]]
```

Replacement:
```text
Of 28 implementation postings, more than half name troubleshooting and half name going live, but no report for these titles asks about them, or about mapping data. [[tally_fde]]
```

Why: The count behind it (paths.js, research/33 and the note) is 57% troubleshooting, 50% going live, 71% APIs or integrations and 39% SQL or data models. Mapping data has no share of its own, so often is not shown for it.

### RE-38 (V-116, Partly right): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, implementation section, line on what postings name

Current:
```text
0 of 24 interviews ask about them, but 50% to 71% of postings name them, according to the `implementation` round in [paths.js](../../site/data/paths.js).
```

Replacement:
```text
0 of 24 interviews ask about them. Of 28 postings, 57% name troubleshooting and 50% going live, according to the `implementation` round in [paths.js](../../site/data/paths.js); its 71% is for APIs or integrations, and mapping data has no share of its own there.
```

Why: The note's own line on the tech round gives the same four shares; 71% is not one of these three.

### RE-39 (V-118, Partly right): site/data/interview/se-topics-2.js, strategist, table row 1, first cell

Current:
```text
Palantir, printed for students and new graduates
```

Replacement:
```text
Palantir, printed for engineering students and new graduates
```

Why: See V-106. The details in the second cell match the timeline.

### RE-40 (V-119, Partly right): site/data/interview/se-topics-2.js, strategist, table row 2, second cell

Current:
```text
Lately some candidates build a demo in Foundry at home and record a short video about it.
```

Replacement:
```text
Lately some candidates build a demo in Foundry at home over about a week, then record a short video about it or present it live.
```

Why: The Aced guide gives about a week, then a recorded video walkthrough or a live presentation.

### RE-41 (V-121, Partly right): site/data/interview/se-topics-2.js, strategist, table row 7 (Mistral, printed), second cell

Current:
```text
Most 2026 postings: 45 minutes on business sense, 60 minutes deep on LLMs,
```

Replacement:
```text
Most 2026 postings: a recruiter call, 30 minutes with the hiring manager, 45 minutes on business sense, 60 minutes deep on LLMs (on physics AI in two of them),
```

Why: Of 24 deployment strategist postings, 22 print steps, and all 22 start with a recruiter screening call and a 30-minute hiring manager interview. 19 have the deep dive on LLMs and 2 one on physics AI.

### RE-42 (V-122, Partly right): site/data/interview/se-topics-2.js, strategist, more, item 1

Current:
```text
is a title that some of its partner firms use.
```

Replacement:
```text
is a title that at least one of its partner firms uses.
```

Why: The note shows one firm with that title. Unit8's title is Deployment Strategist (USA). A second listing found by search returned HTTP 410.

### RE-43 (V-124, Partly right): site/data/interview/se-topics-2.js, strategist, checks, item 4

Current:
```text
and to show it in a short recorded video. Partner firms
```

Replacement:
```text
and to show it in a short recorded video or live. [[ac_palds]] Partner firms
```

Why: See V-119.

### RE-44 (V-127, Partly right): site/data/interview/se-topics-2.js, screen, breaks, item 4

Current:
```text
With a missing experience, it is one of the two reasons for a no that come up most in our second count, though every count there is small. [[tally_se]]
```

Replacement:
```text
With a missing experience and weak answers about yourself, it is among the reasons for a no that come up most in our second count, though every count there is small. [[tally_se]]
```

Why: The note's table has a missing experience at 6 of 16, weak answers about yourself at 5 of 16, and the balance in single posts from separate sources (about 5 in all). Its takeaway names only the first and the balance.

### RE-45 (V-128, Partly right): site/data/interview/se-topics-2.js, screen, breaks, item 4

Current:
```text
One Google customer engineer did well on the technical questions and poorly on the sales ones. [[c_gce19]]
```

Replacement:
```text
One Google customer engineer was told by the recruiter that they did well on the technical questions but were a bit lacking on the sales ones. [[c_gce19]]
```

Why: The 2019 post says a bit lacking, not poorly.

### RE-46 (V-129, Partly right): site/data/interview/se-topics-2.js, screen, breaks, item 4

Current:
```text
Another was too technical in the role-related round: the panel wanted a short message for executives, and depth only when it asked. [[c_gce20]]
```

Replacement:
```text
Another, replying in a 2020 thread, was turned down as too technical in the role-related round, and thought that the interviewers wanted messages for executives, with depth only when needed. [[c_gce20]]
```

Why: It is a reply of October 2020, not the post. The wish for executive messages is the replier's guess. Nobody says short.

### RE-47 (V-137, Partly right): site/data/t/seloop.js, card partner-solutions-architect, more

Current:
```text
A partner manager owns the business side of the relationship.
```

Replacement:
```text
At AWS a partner development manager owns the business side, such as the partner's growth and joint selling. At Shopify the architect also manages the partner and the project.
```

Why: True at AWS, not everywhere. AWS partner development manager postings give that role the strategic growth of a partner portfolio and joint selling (for example job 10630750, London, posted 2026-12-16: https://www.amazon.jobs/en/jobs/10630750/senior-partner-manager-system-integrators), and the AWS architect posting (aws_psa) lists business development as a separate team. Shopify's partner architect posting says that its job combines technical consulting with partner and project management. The Blind reply in c_awspsa says that the AWS architect works with an account manager on sell-to and sell-through goals.

### RE-48 (V-138, Partly right): research_notes/Solutions and GTM prep verification/coverage_se_presales.md, partner section, AWS reply

Current:
```text
working with a partner manager on sell-to and sell-through goals
```

Replacement:
```text
working with an account manager on sell-to and sell-through goals
```

Why: The note mis-quotes the Blind reply, and the site copied it.

### RE-49 (V-140, Outdated): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, ProServe section, postings

Current:
```text
**ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR ([posting](https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services)).
```

Replacement:
```text
**Some ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR: of 48 AI/ML consultant postings in the United States on 2026-12-23, 14 named SageMaker or Bedrock and 9 named EMR ([posting](https://www.amazon.jobs/en/jobs/10578465/sr-delivery-consultant-genai-ml-data-science-professional-services-aws-industries)).
```

Why: The cited posting returns 404, and one posting does not show what postings in general prefer. The new link is a United States posting (Atlanta, October 2026) that names all three services.

### RE-50 (V-141, Partly right): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, reasons for a no, takeaway on AWS

Current:
```text
**AWS:** the recruiter often says that Amazon gives no feedback.
```

Replacement:
```text
**AWS:** two candidates for other AWS jobs got no feedback, and one was told that AWS gives none as a rule.
```

Why: See V-65 and V-66.

### RE-51 (V-142, Outdated): research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md, forward deployed table, Honeycomb row, sources

Current:
```text
Employer: [blog](https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring) and [talk slides by its VP of Engineering, 2021](https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf).
```

Replacement:
```text
Employer: [blog, 2018, archived copy](https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring). The live blog page and the 2021 talk slides both returned 404 on 2026-12-23.
```

Why: The note's rows on debugging and take-homes cite the same two dead links.

## 3. Counts

- Rows checked: 143 (V-01 to V-143).
- Rows per verdict: Correct 98; Partly right 28; Wrong 1; Outdated 9; Cannot verify 7.
- Fixes needed: 51 entries for the 45 rows that are not Correct. Of these, 36 change site files (1 of them optional), 10 change the count notes, and 5 change nothing.
- New source lines: 1 (`ashby_jobs`, in RE-6). Two source lines get a new title and link (honeycomb, aws_proml), and three get a new title (clay_job, ashby_impl, ashby_spec).
- Links checked: 73 cited sources. The 71 sources cited in the reviewed text, the 31 named in the task among them, were fetched with curl: 68 opened (HTTP 200) and 3 failed: aws_proml (HTTP 404), honeycomb (HTTP 404) and iga_gce (HTTP 403, a block, not worked around). Two more cited sources were opened: amz_ai (HTTP 200) and google (HTTP 200, but no text without JavaScript).
- Other pages opened to check the notes or to find replacements: 9 Blind posts behind the notes (the ProServe reports R1, R2, R3, R4, R6, R7 and R8, and the two posts on feedback), the archived Honeycomb blog post, Ashby's job board, 7 amazon.jobs postings (10626473, 10625948, 10578465, 10628151, 10468627, 10568760 and 10630750), the amazon.jobs search, Microsoft's Copilot Studio page, and the public APIs of Ashby (Ashby, Clay, Deepgram, Lumana, Mistral, Sauna), Lever (Palantir, Veeva) and Greenhouse (Databricks, Glean, Honeycomb, Talkdesk).
- Links that failed: 9 in all. Besides the 3 cited sources above, 6 other pages: the Reddit thread behind enablement (an empty page), dataford.io (HTTP 429), an aggregator copy of an AI enablement posting (HTTP 403), a partner firm listing found by search (HTTP 410), an AWS partner development manager posting found by search (HTTP 404), and the ProServe report R10 on Blind (HTTP 202 with an empty page). The Glassdoor pages behind the notes were not tried again (HTTP 403 in the notes).

## 4. Disagreements with the earlier review

Written after the verdicts above were final. The earlier files are `se_guide_part1_facts.md`, `se_guide_part2_facts.md`, `se_guide_tags_and_topics.md` and `fixes_applied_se_guide.md` in `research_notes/Solutions and GTM prep verification/`. The two facts files reviewed the guide before most of the 2026-12-23 changes, so they overlap with this review only in places. `se_guide_tags_and_topics.md` is the log of the changes, with the counts behind them, rather than a review.

- **The former AWS hiring manager (V-93).** The earlier review called it Correct (B-40 and B-54 in `se_guide_part2_facts.md`). The first draft of this review called it Partly right, because the post never uses the words hiring manager. Rereading the post showed that its author sat on hiring panels as a manager for three years and made hire or no-hire decisions, so this review now agrees with the earlier one, and the four fixes it had drafted were dropped.
- **MeridianLink (V-114).** The earlier review marked the same sentence Cannot verify, as not opened (B-81; the sentence was then in the topic tam). The careers page opens: it says a virtual interview, not a video interview, that may include a skills-based exercise. A small wording fix.
- **Prep guides behind the strategist rows (V-84, V-119, V-124).** The earlier review did not open the prep sites behind the strategist table (B-84). This review opened the ones in its scope. Cursor's guide is for its AI deployment manager job and never says strategist, and the Aced guide on Palantir deployment strategists allows a recorded video or a live presentation of the demo.
- **Counts in the change log that did not reproduce on 2026-12-23.**
  - Veeva: the log says that all 22 of its presales consultant postings with steps require the personality test. Veeva's board now has 32 solution consultant postings, 19 of them with steps, and all 19 with the test (V-103).
  - Delivery consultant: the log gives some coding in 4 of 9 ProServe reports. R8's only account of an interview says that there were no specific coding questions, so it is 3 of 9 (V-72).
  - Implementation: the log says that postings name mapping data, going live and troubleshooting. The shares it rests on are 57% for troubleshooting and 50% for going live, and mapping data has no share of its own (V-116).
  - Sources: the log lists honeycomb as talk slides from 2021 and aws_proml as an AWS posting. Both links now return HTTP 404 (V-06, V-10), and both Ashby copies are closed (V-19, V-20).
- **Where the reviews agree.** The survey figures (personality and thinking tests each just under 20%, B-107; requests for proposal at 5.8, second lowest of nine parts of the job, A-114), Palantir's two pay ranges, Unit8's pay and the date its posting was removed, Talkdesk's consent question, Lumana's rule on AI, and the AWS partner posting's sentence on partner teams all match what this review found.
