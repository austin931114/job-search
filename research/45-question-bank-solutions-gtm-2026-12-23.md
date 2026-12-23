# 45. Solutions, forward deployed, implementation and GTM interview questions from 2024 to 2026, scored against the site, 2026-12-23

This note checks the interview prep for customer-facing engineering and go-to-market jobs from the bottom up. The jobs are solutions, sales and presales engineers, partner solutions architects, forward deployed engineers and deployment strategists, implementation, integration, enablement and delivery roles, GTM engineers, and sales, revenue and growth operations analysts. [Note 36][n36] went through the site topic by topic. This pass started from the other end: it collected 417 questions that interviewers asked from 2024 to 2026, as candidates, employers and vendor lists report them, and scored each one against the site. Does a site item answer it, at the depth it was asked? Then it fixed the gaps in two rounds and scored those rows again. Before the fixes, 272 of the 417 were Covered. After them, 415 are. The evidence is in the folder [Solutions GTM question bank][bank], and this note sums it up.

**To study,** open the start page and type the job title, or open the study sheet of one of these five job families: Solutions engineer, Forward deployed engineer, Implementation, technical account and customer success, GTM engineer, and Business, sales or revenue operations. The guides are [`site/interview.html`](../site/interview.html) with `?guide=se`, `?guide=design` and `?guide=revops`. The study guide sections, such as `sol-api` and `sol-code`, are in [`site/guide.html`](../site/guide.html). Where this note and note 36 disagree on a tag, use this note and the site.

## The short version

- **What was scored:** 417 rows, one question each (390 when vendor and hiring-side rows count half), reported from 2024 to 2026. 69 are for solutions and presales jobs, 51 for partner and delivery jobs, 94 for forward deployed jobs (85 questions, and 9 rows that report only a format), 75 for implementation, integration and enablement jobs, 51 for GTM and operations jobs, and 77 come from forums, videos and vendor lists. Each row got one of 45 topic clusters and one score: Covered, Shallow or Missing.
- **Before the fixes:** 272 Covered, 131 Shallow, 14 Missing. Other sessions added items to the site while the scoring ran. Against the site as it was before those items, the 408 question rows (the 9 format rows left out) stood at 254 Covered, 137 Shallow and 17 Missing.
- **After two rounds of fixes:** 415 Covered, 1 Shallow, 1 Missing. Still open: FD-65, practice building a page in React (Shallow), and SE-42, Wi-Fi 7 against Wi-Fi 6 and 6E for a wireless seller (Missing).
- **After the review of 2026-12-23:** 416 Covered, 0 Shallow, 1 Missing. FD-65 is Covered by a new React exercise, and SE-42 stays Missing. See "Review 2026-12-23" below.
- **Where the gaps were:** 131 of the 145 gaps were Shallow, which means the topic was on the site but not the angle asked or its follow-ups. The weakest clusters were machine learning systems (0 of 5 Covered), AI and language models (6 of 16, with 4 Missing), the employer's own product (4 of 12), cloud (4 of 11), practical coding (10 of 21), and breaking down a vague problem (10 of 17).
- **What was added:** 4 guide topics, 2 design cases, 11 study guide parts, 24 exercises, 6 behavioral prompts and 2 answer frames, 33 quiz questions, 8 practice questions, 14 terms and 263 source entries. Every More important topic in the `se`, `design` and `revops` guides now has 3 or more follow-up questions with short answers.
- **Tags:** 9 items went from Can skip to Less important, 5 went from Less to More important, and 3 new topics came in as More important. On the study sheets, 20 subjects changed in 5 job families. The rule behind every change: a lack of reports is not evidence that a topic is untested, so Can skip needs evidence that interviews leave the topic out.
- **Study first:** the site items in the table of the 15 most asked topics, below. The three most asked are why this job and this company (32 rows), the take-home and how you defend it (25), and practical coding (21).

## Method, briefly

- **Question files.** Six files, one per source group. Each row is one question, or one reported format, with its employer, job title, round, date, source type and link:
  - [se_presales.md][q-se]: rows SE-1 to SE-69
  - [partner_delivery.md][q-pd]: rows PD-1 to PD-51
  - [fde_strategist.md][q-fd]: rows FD-1 to FD-94
  - [impl_integration_enablement.md][q-im]: rows IM-1 to IM-75
  - [gtm_revops.md][q-gt]: rows GT-1 to GT-51
  - [forums_videos_vendors.md][q-px]: rows PX-1 to PX-77

  Only rows dated 2024 to 2026 count. Older and undated rows sit in separate tables, with ids such as SE-O2, PXO-21 and GT-U1. They were used only as ideas for follow-up questions.
- **Posting depth.** [jd_depth.md][jd] reads the 44 saved postings in this family, sorts them into four groups, and marks each skill as required, preferred or a duty only. When a report names no follow-up question, the posting depth for that group sets how deep an answer must go. The section "Posting depth" below explains this.
- **The method.** [scoring_method.md][method] sets 45 clusters, C01 to C45. Each row gets one cluster, chosen by what the interviewer wanted to learn. Each row also gets one of three scores:
  - **Covered:** a site item answers the question at the depth it was asked, including the follow-ups that the report names. If the report names none, the item must also answer the follow-ups that the postings for that job group imply.
  - **Shallow:** the topic is on the site, but not this angle of it, or not the follow-ups.
  - **Missing:** no site item addresses it.
  - Special cases. A question about the employer's own product (C38) is scored against the site's method for learning a product, unless the site covers that employer. A behavioral question is Covered when a prompt on the same theme has a frame or a sample answer. A **format row** reports only how a round works, such as an online test or a take-home; it is Covered when the site describes the format and how to prepare for it.
  - **Weights.** A first-hand report counts 1, whether it was opened or seen only in a search **snippet** (the short text a search engine shows from a page that could not be opened; these rows are marked). An employer's own page counts 1. A hiring-side scorecard or a vendor list counts 0.5. The tables below give raw rows, and the weighted count where it differs.
- **Scoring.** Four files, each row with the site items that answer it and what is absent:
  - [scoring_se_partner.md][s-se]: the 120 SE and PD rows
  - [scoring_fde.md][s-fd]: the 94 FD rows
  - [scoring_impl_gtm.md][s-im]: the 126 IM and GT rows
  - [scoring_forums.md][s-px]: the 77 PX rows

  The whole site counted, the guides of other roles too, and the rows say when the best answer sits in another role's guide.
- **Two rounds of fixes.** Round 1 had five editors: [fixes_se1.md][f-se1], [fixes_se2.md][f-se2], [fixes_design.md][f-des], [fixes_revops.md][f-rv] and [fixes_solguide.md][f-sol]. Round 2 took the rows still Shallow: [fixes_round2_se.md][f2-se] and [fixes_round2_design.md][f2-des]. Each log lists the change, the rows it answers and the sources checked.
- **Scoring again.** The same scorers scored every Shallow and Missing row again, in the sections "After the fixes" (145 rows) and "After the second fixes" (13 rows, and SE-42 once more) of each scoring file. They opened each item in `site/data` and used the logs only as pointers. Rows that were Covered at first were not checked again.
- **Tallies.** A script counted the scores from the four scoring files: [tally_before.md][t-before], [tally_after_round1.md][t-r1] and [tally_after.md][t-after].

## How many questions, from where, for which jobs

| Group, and its question file | Rows | Weighted | What the rows are |
|---|---|---|---|
| Solutions and presales ([se_presales.md][q-se]) | 69 | 64.5 | 20 named employers. 50 rows have a firm date and 19 an uncertain one. 9 rows count half: a hiring-side scorecard (SE-63 to SE-69) and a vendor guide that names no source (SE-52, SE-53) |
| Partner and delivery ([partner_delivery.md][q-pd]) | 51 | 51 | 10 employers: 42 rows from candidates and 9 from employers' own pages (AWS, Shopify) |
| Forward deployed and deployment strategist ([fde_strategist.md][q-fd]) | 94 | 94 | 85 questions at 13 employers, and 9 format rows (FD-35, FD-39, FD-51, FD-55, FD-70, FD-75, FD-85, FD-87, FD-90) |
| Implementation, integration and enablement ([impl_integration_enablement.md][q-im]) | 75 | 75 | 32 employers. 61 rows have a printed date and 14 a date estimated from the Glassdoor review number |
| GTM and operations ([gtm_revops.md][q-gt]) | 51 | 48 | 18 named employers, about 45 different questions once repeats are merged. GT-40 to GT-45, HubSpot Community posts by people who describe the RevOps hiring they run, count half |
| Forums, videos and vendor lists ([forums_videos_vendors.md][q-px]) | 77 | 57.5 | 38 first-hand rows (35 opened, 3 from snippets) and 39 rows from vendor lists. No video could be counted, because no date or transcript could be read |
| All | 417 | 390 | |

By source, as the tally script sorted each row's link:

| Source | Rows | Weighted |
|---|---|---|
| Candidate report sites (Taro, Aced and others) | 153 | 153 |
| Glassdoor, read through search snippets | 153 | 153 |
| Employer pages and postings | 51 | 47.5 |
| Vendor lists and hiring-side lists | 44 | 23.5 |
| Blind | 8 | 8 |
| Forums (HubSpot Community and others) | 6 | 3 |
| Reddit | 1 | 1 |
| 1point3acres | 1 | 1 |

By job title ([tally_after.md][t-after]). The script reads each row's title and takes the first match in this order: forward deployed, deployment strategist, applied AI, partner, solutions architect, sales engineer, presales, solutions engineer, implementation, integration, enablement, delivery, account manager, GTM engineer, operations analyst, growth. So each row counts once.

| Job title | Rows | Covered after both rounds |
|---|---|---|
| Forward deployed engineer | 104 | 104 |
| Solutions architect | 70 | 70 |
| Implementation engineer, analyst or consultant | 40 | 40 |
| Solutions engineer | 38 | 37 |
| Integration engineer | 29 | 29 |
| Sales, revenue or business operations analyst | 26 | 26 |
| Other, or not stated | 18 | 18 |
| Applied AI or AI engineer (forward deployed style) | 18 | 17 |
| GTM engineer | 17 | 17 |
| Sales engineer | 16 | 16 |
| Delivery consultant or professional services | 12 | 12 |
| Partner solutions architect | 9 | 9 |
| Deployment strategist | 8 | 8 |
| Presales consultant | 7 | 7 |
| Product enablement engineer | 3 | 3 |
| Technical account manager or customer success | 2 | 2 |
| All | 417 | 415 |

What comes back most, from the frequency notes at the end of each question file:

- **Forward deployed:** "Why forward deployed and not a software engineer job?" in 8 Palantir reports from October 2024 to March 2026. Decomposition prompts (breaking down a vague problem) about an internal company system in 6 Palantir reports from June 2025 to March 2026. Palantir's learning round, where you learn an invented language like SQL, in 4 reports. At Mistral AI, a Python code review in 4 reports and, from 2026, a "vibe coding" round in 4, where you build with an AI assistant from a loose spec.
- **Solutions and presales:** discovery and then a tailored demo is the core round (GitLab, Databricks, PostHog). Objections come inside the demo. Explaining an API to someone who is not technical comes back, and so does working with the account executive. Snowflake tests SQL.
- **Partner and delivery:** Google Cloud customer engineer reports (12 rows), with design questions in 4 and a presentation round. AWS Professional Services (ProServe) asks Leadership Principle questions most. Some coding comes up in 3 of the 9 ProServe reports counted in `se#t-delivery` "Delivery consultant", while 4 of the 9 say there was no LeetCode or no coding question (second review, RE-19). In the bank, an associate's phone screen had a medium LeetCode problem (PD-1, Blind, April 2025), and a 2025 senior generative AI and machine learning loop had ML coding.
- **Implementation and integration:** a build against an API is the most common task. Role plays run as intake or onboarding calls (Stripe, Ashby, Agave, Epic). Some loops are software engineer loops (Tennr, and Govini in Arlington with a HackerRank test). Adyen asked how an API key, an HMAC key and a client key differ, and why you need a webhook when the app already has event handlers.
- **GTM and operations:** nearly every GTM engineer loop has a build or a take-home. Clay is asked about by name, at Improvado and Finout too. Excel came up more often than SQL. Clipboard prints its steps.

## Covered, Shallow and Missing, before and after

| State of the site | Covered | Shallow | Missing |
|---|---|---|---|
| Before the fixes, as scored | 272 | 131 | 14 |
| After round 1 ([tally_after_round1.md][t-r1]) | 403 | 13 | 1 |
| After both rounds ([tally_after.md][t-after]) | 415 | 1 | 1 |

Round 1 scored all 145 Shallow and Missing rows again: 131 became Covered, 13 were Shallow and 1 stayed Missing. Round 2 scored the 13 Shallow rows again, and 12 became Covered.

### The clean baseline

Other sessions added items to the site on the same day, while the scorers worked, and a few first scores already counted them. The baseline below undoes those moves, so that "before" means the site before that day's new items. It counts only the 408 question rows.

| Step | Covered | Shallow | Missing | Rows |
|---|---|---|---|---|
| As scored | 272 | 131 | 14 | 417 |
| Leave out the 9 format rows (5 Covered, 4 Shallow) | 267 | 127 | 14 | 408 |
| Undo 6 forward deployed moves ([scoring_fde.md][s-fd], "Site state and limits"): FD-67 from Missing to Covered (`psk-frameworks`), FD-76 and FD-89 from Shallow to Covered (`psk-review`, `psk-aicode`), FD-15 from Shallow to Covered (`hire#t-illegal`), FD-3 and FD-65 from Missing to Shallow (`hire#t-citizen`, `psk-langs`) | 263 | 128 | 17 | 408 |
| Undo 9 implementation and GTM moves from Shallow to Covered ([scoring_impl_gtm.md][s-im], "How the scoring was done"): IM-23, IM-33, IM-62, IM-66, IM-70, GT-18, GT-22, GT-25 and GT-28, answered by the new `hire` guide, the support guide's account topics, `support#t-g-how` and the shared prompts `all-b06` to `all-b15` | 254 | 137 | 17 | 408 |

After both rounds, the same 408 rows stand at 406 Covered, 1 Shallow and 1 Missing.

### By group

| Group | Rows | Weighted | Before: Covered / Shallow / Missing | After round 1 | After both rounds |
|---|---|---|---|---|---|
| Forward deployed | 94 | 94 | 50 / 38 / 6 | 87 / 7 / 0 | 93 / 1 / 0 |
| Implementation, integration, enablement | 75 | 75 | 56 / 19 / 0 | 75 / 0 / 0 | 75 / 0 / 0 |
| Solutions and presales | 69 | 64.5 | 49 / 17 / 3 | 68 / 0 / 1 | 68 / 0 / 1 |
| Forums, videos, vendor lists | 77 | 57.5 | 49 / 26 / 2 | 75 / 2 / 0 | 77 / 0 / 0 |
| Partner and delivery | 51 | 51 | 30 / 18 / 3 | 47 / 4 / 0 | 51 / 0 / 0 |
| GTM and operations | 51 | 48 | 38 / 13 / 0 | 51 / 0 / 0 | 51 / 0 / 0 |
| All | 417 | 390 | 272 / 131 / 14 | 403 / 13 / 1 | 415 / 1 / 1 |

### By source

| Source | Rows | Weighted | Before: Covered / Shallow / Missing | After round 1 | After both rounds |
|---|---|---|---|---|---|
| Candidate report sites | 153 | 153 | 87 / 60 / 6 | 146 / 7 / 0 | 152 / 1 / 0 |
| Glassdoor (snippets) | 153 | 153 | 109 / 39 / 5 | 150 / 2 / 1 | 152 / 0 / 1 |
| Employer pages and postings | 51 | 47.5 | 37 / 13 / 1 | 51 / 0 / 0 | 51 / 0 / 0 |
| Vendor and hiring-side lists | 44 | 23.5 | 28 / 15 / 1 | 42 / 2 / 0 | 44 / 0 / 0 |
| Blind | 8 | 8 | 5 / 2 / 1 | 6 / 2 / 0 | 8 / 0 / 0 |
| Forums | 6 | 3 | 5 / 1 / 0 | 6 / 0 / 0 | 6 / 0 / 0 |
| Reddit | 1 | 1 | 1 / 0 / 0 | 1 / 0 / 0 | 1 / 0 / 0 |
| 1point3acres | 1 | 1 | 0 / 1 / 0 | 1 / 0 / 0 | 1 / 0 / 0 |

### By cluster

Sorted by weighted rows, as in [tally_before.md][t-before]. The cluster names are those of [scoring_method.md][method].

| Code | Cluster | Rows | Weighted | Before: Covered / Shallow / Missing | After both rounds |
|---|---|---|---|---|---|
| C01 | Why this job, this company, this kind of work (also why FDE, why presales) | 32 | 30.5 | 24 / 8 / 0 | 32 / 0 / 0 |
| C34 | Take-home or build task (format and defense) | 25 | 23.5 | 21 / 4 / 0 | 25 / 0 / 0 |
| C28 | Practical coding (data work, parsing, calling an API) | 21 | 20.5 | 10 / 11 / 0 | 20 / 1 / 0 |
| C02 | Tell me about yourself, your background and fit | 20 | 19.5 | 16 / 4 / 0 | 20 / 0 / 0 |
| C03 | Presenting past work: project deep dive, technical presentation | 18 | 17.5 | 15 / 3 / 0 | 18 / 0 / 0 |
| C31 | Decomposing a vague problem | 17 | 16.5 | 10 / 7 / 0 | 17 / 0 / 0 |
| C24 | System or solution design | 19 | 16.5 | 15 / 4 / 0 | 19 / 0 / 0 |
| C25 | AI, LLMs, RAG, prompts and evals | 16 | 15 | 6 / 6 / 4 | 16 / 0 / 0 |
| C04 | Behavioral: a customer (difficult, said no, changed requirements, went faster) | 13 | 12.5 | 9 / 4 / 0 | 13 / 0 / 0 |
| C38 | Knowledge of the employer's product or domain | 12 | 12 | 4 / 7 / 1 | 12 / 0 / 0 |
| C35 | Online assessment or aptitude test | 12 | 12 | 8 / 4 / 0 | 12 / 0 / 0 |
| C21 | SQL | 12 | 12 | 9 / 3 / 0 | 12 / 0 / 0 |
| C11 | Mock demo and product pitch | 13 | 11.5 | 10 / 3 / 0 | 13 / 0 / 0 |
| C23 | Data modeling, warehouses, data pipelines and ETL | 12 | 10 | 7 / 5 / 0 | 12 / 0 / 0 |
| C05 | Behavioral: conflict, influence, working with sales or an account executive | 13 | 10 | 12 / 1 / 0 | 13 / 0 / 0 |
| C14 | Explain a technical concept simply | 10 | 9.5 | 7 / 3 / 0 | 10 / 0 / 0 |
| C43 | Values, culture fit and your questions for them | 9 | 9 | 4 / 2 / 3 | 9 / 0 / 0 |
| C19 | Cloud basics, AWS or other cloud services, migration, cost | 11 | 9 | 4 / 7 / 0 | 11 / 0 / 0 |
| C07 | Behavioral: ownership, end to end | 9 | 8.5 | 8 / 1 / 0 | 9 / 0 / 0 |
| C30 | Debugging code you did not write | 8 | 8 | 3 / 5 / 0 | 8 / 0 / 0 |
| C29 | Algorithm coding (LeetCode style) | 8 | 8 | 3 / 5 / 0 | 8 / 0 / 0 |
| C10 | Discovery role play and requirements gathering | 9 | 7.5 | 8 / 1 / 0 | 9 / 0 / 0 |
| C08 | Behavioral: ambiguity and prioritizing | 7 | 7 | 6 / 0 / 1 | 7 / 0 / 0 |
| C37 | Scope, project delivery, go-live, change management, escalation | 7 | 7 | 6 / 1 / 0 | 7 / 0 / 0 |
| C26 | AI agents | 8 | 7 | 6 / 2 / 0 | 8 / 0 / 0 |
| C15 | APIs and REST (REST vs SOAP vs GraphQL, status codes, versioning, pagination, rate limits) | 7 | 7 | 6 / 1 / 0 | 7 / 0 / 0 |
| C06 | Behavioral: failure or mistake | 6 | 6 | 3 / 3 / 0 | 6 / 0 / 0 |
| C09 | Behavioral: learning fast, or learning a tool live | 6 | 5.5 | 2 / 4 / 0 | 6 / 0 / 0 |
| C12 | Objections, competitors, pricing and negotiation | 7 | 5.5 | 5 / 2 / 0 | 7 / 0 / 0 |
| C33 | Business case study (GTM, funnel, market, operations) | 6 | 5.5 | 3 / 3 / 0 | 6 / 0 / 0 |
| C27 | ML system design, ML on the cloud, data science depth | 5 | 5 | 0 / 2 / 3 | 5 / 0 / 0 |
| C22 | Excel and spreadsheets | 5 | 5 | 3 / 2 / 0 | 5 / 0 / 0 |
| C36 | Teaching, training or an enablement session | 5 | 5 | 5 / 0 / 0 | 5 / 0 / 0 |
| C41 | GTM tooling: enrichment, signals, Clay, outbound, low-code automation | 4 | 4 | 2 / 2 / 0 | 4 / 0 / 0 |
| C18 | Networking and DNS, what happens when you load a page, CDN and caching | 4 | 4 | 3 / 0 / 1 | 3 / 0 / 1 |
| C32 | Troubleshooting a broken system or integration | 4 | 3.5 | 4 / 0 / 0 | 4 / 0 / 0 |
| C16 | Auth: API keys, HMAC, OAuth, SSO, authentication vs authorization | 3 | 2.5 | 0 / 3 / 0 | 3 / 0 / 0 |
| C39 | Funnel, pipeline and SaaS metrics, forecasting | 2 | 2 | 1 / 1 / 0 | 2 / 0 / 0 |
| C17 | Webhooks, events, retries and idempotency | 2 | 2 | 0 / 2 / 0 | 2 / 0 / 0 |
| C20 | Security and compliance | 3 | 2 | 1 / 2 / 0 | 3 / 0 / 0 |
| C44 | Dashboards and reporting to leaders | 2 | 1.5 | 1 / 1 / 0 | 2 / 0 / 0 |
| C13 | Proof of concept | 2 | 1.5 | 2 / 0 / 0 | 2 / 0 / 0 |
| C45 | Data formats and file transfer (JSON, CSV, XML, EDI, SFTP) | 1 | 1 | 0 / 1 / 0 | 1 / 0 / 0 |
| C42 | Partners and account growth | 1 | 1 | 0 / 1 / 0 | 1 / 0 / 0 |
| C40 | CRM objects, admin, automation and data quality | 1 | 0.5 | 0 / 0 / 1 | 1 / 0 / 0 |

Terms in the cluster names: an LLM is a large language model. RAG (retrieval-augmented generation) is an assistant that looks up documents and answers from them. Evals are test sets that grade a model's answers. ETL (extract, transform, load) is moving data from one system into another. HMAC is a keyed checksum that proves a message came from the sender. SSO (single sign-on) is one company login for many apps. A CDN (content delivery network) serves files from servers near the user. GTM (go-to-market) means the teams and systems that find and win customers.

Reading the table: before the fixes, five clusters had no Covered row at all (C27, C16, C17, C45 and C42), and most Shallow rows lacked the follow-ups rather than the topic. After both rounds, every cluster is fully Covered except C28 (FD-65) and C18 (SE-42).

## The 15 most asked topics

Ranked by weighted rows in [tally_before.md][t-before]. Every guide topic named here is More important unless the table says otherwise (checked in `site/data` on 2026-12-23); exercises, prompts and quiz items carry their own tags.

| Rank | Cluster | Rows (weighted) | Before: Covered / Shallow / Missing | Now | Main site items that answer it now |
|---|---|---|---|---|---|
| 1 | C01 Why this job, this company, this kind of work (also why FDE, why presales) | 32 (30.5) | 24 / 8 / 0 | Covered, 32 of 32 | `se#t-why` "Why this job, why us, why now" (new follow-up chains on what you care about, customers that people argue about, and how long you would stay; checks on the mission page, one critic, and a public company's risk factors); `se#t-loopfde` "The forward deployed engineer rounds, in order" ("The question that comes back most"); `se#t-recruiter` "The recruiter call"; `hire#t-switch` "Why this kind of job, after AI engineering?" |
| 2 | C34 Take-home or build task (format and defense) | 25 (23.5) | 21 / 4 / 0 | Covered, 25 of 25 | `se#t-takehome` "The take-home project" (optional parts and a running copy); `design#t-defense` "Present and defend: the debrief and the mock customer call"; `revops#t-kinds` "Two kinds of take-home: the analysis and the build"; `revops#t-walkthrough` "The walkthrough and the live change"; `revops#t-gtmloop` "GTM engineer rounds: founder, build, debrief, trial" (Clay's take-home) |
| 3 | C28 Practical coding (data work, parsing, calling an API) | 21 (20.5) | 10 / 11 / 0 | 20 of 21; FD-65 open | `se#t-coding` "Coding on messy data" (data frames at data and AI vendors, class diagrams, "Front-end tasks"); `sol-code` "Practical code with someone watching" (new parts "Serve a small API, in JSON or XML" and "Train and check a model", both Less important, More important for integration engineer postings and for the AWS AI and ML delivery consultant job); `se#t-aicoding` "Coding with an AI assistant"; exercises `sef-s12` to `sef-s14`, `sef-s20` and `sef-s22` |
| 4 | C02 Tell me about yourself, your background and fit | 20 (19.5) | 16 / 4 / 0 | Covered, 20 of 20 | `hire#t-intro` "Tell me about yourself: 60 seconds, one version for each job family"; `se#t-recruiter`; prompts `all-b02` (tell me about yourself), `all-b03` (a weakness), `all-b11` (strengths), `sef-p13` (where you will need the most help) and `sef-p15` (a coworker's habit) |
| 5 | C03 Presenting past work: project deep dive, technical presentation | 18 (17.5) | 15 / 3 / 0 | Covered, 18 of 18 | `se#t-present` "Presenting your own work" (a panel that wants more architecture); `se#t-manager` "The hiring manager, and your past work"; `design#t-ownproject` "Your own project as a design answer"; `revops#t-loop` "The rounds, in order" (part "Show your builds at the first step") |
| 6 | C31 Decomposing a vague problem | 17 (16.5) | 10 / 7 / 0 | Covered, 17 of 17 | `se#t-decomp` "Breaking down a vague problem" (shapes in recent reports; three causes, the tables, and the query that tests one); `sol-decomp` "A vague problem: from one sentence to a first version" (part "When the case starts from a dataset", Less important); exercises `sef-d07` to `sef-d14`; quiz `dec-15` to `dec-19` |
| 7 | C24 System or solution design | 19 (16.5) | 15 / 4 / 0 | Covered, 19 of 19 | `design#t-structure` "The answer structure: ask, trace, draw, break, choose"; `design#t-kinds` "Which round is this: eight shapes of the same interview"; cases `design#s-grocery` "The order page on one server" (a new last step for a national chain), `design#s-pos` and `design#s-feed` (both Less important); `design#t-ratelimits` "Rate limits: treat them as a budget" (Less important) |
| 8 | C25 AI, LLMs, RAG, prompts and evals | 16 (15) | 6 / 6 / 4 | Covered, 16 of 16 | `design#t-llmwork` "How a language model works" (new); `design#t-rag` "An assistant over a customer's documents (RAG)"; `design#t-aieval` "How do you know that the AI works: test sets and graders" (a new or retired model version); `design#t-production` "From a demo to real use: what is still missing?"; `se#t-screen` "The technical talk without code" (the code around a call to a model's API) |
| 9 | C04 Behavioral: a customer (difficult, said no, changed requirements, went faster) | 13 (12.5) | 9 / 4 / 0 | Covered, 13 of 13 | `se#t-upset` "The upset customer" (Less important); `se#t-stories` "Behavioral questions" (deciding for a client who is away); prompt `p05` (a frustrated customer); `se#t-integration` "Integration engineer" (Epic's long meeting of customer cases); quiz `sel-17` |
| 10 | C38 Knowledge of the employer's product or domain | 12 (12) | 4 / 7 / 1 | Covered, 12 of 12 | `se#t-why` (checks for learning a product fast; a product map with Databricks as the example); `se#t-sfdc` "Salesforce platform basics for consultants and forward deployed engineers" (new, Less important); `sol-devsecops` "DevSecOps and CI/CD (GitLab)"; `se#t-recruiter` with `industry#t-answer` "The industry question: what they listen for" |
| 11 | C35 Online assessment or aptitude test | 12 (12) | 8 / 4 / 0 | Covered, 12 of 12 | `se#t-assessment` "Online tests" (now More important: rows for timed code with hidden tests, an aptitude test and a take-home exam); `oa#t-hackerrank` "HackerRank: credit per hidden test case"; `oa#t-ccat` "Criteria CCAT and its shorter forms"; `oa#t-likely` "The five tests most likely to reach you" |
| 12 | C21 SQL | 12 (12) | 9 / 3 / 0 | Covered, 12 of 12 | `sol-sql` "SQL and scripting" (new part "Date arithmetic and date windows"); `revops#t-sqlops` "SQL on CRM data" (part "Rating yourself"); `se#t-learning` "Learning something new in front of them" with exercise `sef-l01` (an invented query language) |
| 13 | C11 Mock demo and product pitch | 13 (11.5) | 10 / 3 / 0 | Covered, 13 of 13 | `se#t-demo` "The mock demo" (two audiences on one call; devices you set up yourself); quiz `demo-14` and `demo-15`; `revops#t-enrich` "Enrichment, signals, scoring and routing" (describe Clay to a buyer in a minute) |
| 14 | C23 Data modeling, warehouses, data pipelines and ETL | 12 (10) | 7 / 5 / 0 | Covered, 12 of 12 | `design#t-pipeline` "A data pipeline: one row, three layers, tests, late data" (Less important; hourly files into Snowflake); `design#t-batch` "Batch or streaming: do you really need real time?" (Less important); `design#t-basics` "Quick questions: databases, storage, networks, servers" (warehouse, lake or lakehouse); `dataeng#t-sfchange` "Snowflake streams, tasks, Snowpipe, Time Travel, clones and sharing" |
| 15 | C05 Behavioral: conflict, influence, working with sales or an account executive | 13 (10) | 12 / 1 / 0 | Covered, 13 of 13 | `se#t-sales` "Working with the account executive" (part "When you are the seller"); prompts `sef-p01` (work with a salesperson), `sef-p12` (something you built or explained helped a customer say yes) and `p11` (persuading someone senior) |

## What was added

| Kind | Count | Items | Example rows they answer |
|---|---|---|---|
| Guide topics | 4 | `se#t-sfdc` "Salesforce platform basics for consultants and forward deployed engineers" (Less important); `design#t-llmwork` "How a language model works" (More important); `design#t-mlsystem` "A machine learning system: features, training, serving and drift" (More important); `revops#t-sheettest` "The live spreadsheet test" (More important) | PD-38, PD-39, PD-42, PX-62; FD-48, FD-59 to FD-61; PD-9, PD-29; IM-56, IM-57 |
| Design cases | 2 | `design#s-pos` "A point of sale for 30 bakeries, and a card payment in boxes"; `design#s-feed` "A social app: posts, follows and the home feed" (both Less important) | IM-19, IM-20; PD-15 |
| Study guide parts | 11, in 7 sections | `sol-api` "APIs and integrations": the three kinds of key (API key, HMAC key, client key) and "Active Directory, LDAP, and groups mapped to roles". `sol-sql` "SQL and scripting": date arithmetic and date windows. `sol-devsecops` "DevSecOps and CI/CD (GitLab)": DevSecOps at two levels, AI agents in software delivery, remote work. `sol-cs` "Customer success and onboarding": growing an account you already have. `sol-code`: serving a small API, and training and checking a model. `sol-decomp`: a case that starts from a dataset. `sol-dsml` "Data science platform (Dataiku)": model families and feature basics | IM-2, IM-10; IM-7; SE-2, SE-3, SE-5; PD-17; IM-49, IM-58, PD-10; PX-19; PD-11 |
| Exercises | 24 | `sef-s12` to `sef-s22` (11 coding tasks, two of them Hard), `sef-b05` and `sef-b06` (repair a route finder; review a pull request without AI), `sef-l01` and `sef-l02` (an invented query language; a research paper in fifteen minutes), `sef-d07` to `sef-d14` (8 vague problems), `sol-des-06` (a machine learning design for a chain of gyms) | FD-31, FD-33, FD-34, FD-52, FD-84; PX-18, FD-56; FD-26 to FD-28, FD-53; FD-17, FD-20, PX-75; PD-9 |
| Behavioral prompts and answer frames | 6 and 2 | Prompts `sef-p10` to `sef-p15` in `behavioral.js`; frames `se#sq-s10` and `se#sq-s11` in the story pattern | FD-86, IM-17, PX-56, PX-8, FD-94, FD-13 |
| Quiz questions | 33 | `api-sol-01` to `api-sol-06`, `sel-15` to `sel-17`, `demo-14` and `demo-15`, `dec-15` to `dec-19`, `design-54` to `design-57`, `so-44` to `so-50`, `ops-ex-01` to `ops-ex-06` | IM-2, FD-2, PX-46, PX-7, FD-61, GT-27, IM-56 |
| Practice questions in the guides | 8 | 2 in the design guide, and P44 to P49 in the revops guide; also 2 new key ideas in the revops review | FD-60, PD-9, GT-2, GT-27, GT-42, PX-62 |
| Terms | 14 | 6 in `t/api.js` (such as `client-key`, `hmac-key` and `ldap`) and 8 in `t/salesops.js` (such as `gtm-motion`, `data-credits` and `gross-margin`) | IM-2, IM-10, IM-58, GT-1, GT-27 |
| Source entries | 263 | Keys `qb1_` to `qb6_` in `se-sources.js`, `design-sources.js` and `revops-sources.js`: 41, 89, 59, 40, 20 and 14, counted in the site files on 2026-12-23. The study guide parts add their own Read more links | All |
| Follow-up questions | | Every More important topic of the `se` guide (28 topics), the `design` guide (30) and the `revops` guide (19) now has 3 or more follow-up questions with short answers, under "What they ask next" (checked by a script on 2026-12-23) | The chain rule of the fix logs |

Each fix log says how its facts were checked: on the vendor's or the standard's own page, opened on 2026-12-23, and employer facts on the report behind the row, with a note when a fact rests on one report. Code and SQL were run before they went in, except the code named under Caveats. No reported prompt was copied: the practice questions are new questions on the same themes. After the last edit, `node check-data.js` reported "No problems found" (run again for this note).

## Tag changes, and where the second review disagreed

The owner's rule decided every case below: a lack of reports is not evidence that a topic is untested, and Can skip needs evidence that interviews do not test it. A second review of note 36 ran on the same day and judged some of the older tags correct. The fix logs record both reasons. The second review's verdicts are in [se_guide_changes_check.md][rev-se] (the V rows), [revops_questions_check.md][rev-rq] (T-OKQ and T-OKP) and [fixes_applied_revops_questions_and_cards.md][rev-rqc] (RD-15).

| Item | Change | Evidence in the question bank | The second review, and why the bank's reading was kept |
|---|---|---|---|
| `se#t-teach` "Teach me something in three minutes" | Less to More important | 15 of 417 rows: 10 in C14 (explain a technical idea simply) and 5 in C36 (a teaching or training session). Elastic, Snowflake and MongoDB asked about AI ideas (SE-40, PD-28, SE-34). 6 of the 10 solutions postings name AI, most of them for someone who explains it. The tag rests on this bank count, not on the earlier count of a teaching session in 4 of 12 enablement sources, which the second review found were excerpts that nobody could open again. The 15-minute length of a teaching session comes from one report (IM-73) | V-110 judged Less correct: 0 of 20 solutions loops print a teaching round. That count is of printed rounds; the bank counts questions asked inside rounds. Both facts stay in the text ([fixes_se1.md][f-se1]) |
| `se#t-upset` "The upset customer" | Can skip to Less important | 7 of 417 rows ask about a difficult or unhappy customer or an escalation (IM-3, PD-14, PD-23, FD-79, IM-46, PX-51, PX-61). Ashby's open posting for a manager of implementations in Europe prints a 45-minute mock customer escalation call | V-88 and V-89 judged Can skip correct, from the earlier coverage note. Here there is positive evidence that interviews test it. Not More important, because none of the 20 solutions loops that print their steps has one |
| `se#t-rfp` "Security questionnaires and requests for proposal" | Can skip to Less important | 3 of the 10 solutions postings ask you to answer requests for proposal or for information (Appspace, SAI360, NICE). No source says that interviews leave it out | V-86 and V-87 judged Can skip correct (0 of 20 loops, 2% of postings, 5.8 of 10 in a managers' survey). Their facts stay in the text. Not More important, because it is seldom a round |
| `se#t-fit` "What fits into two weeks" | Can skip to Less important | FD-49 (a Databricks delivery architect asked for your own way to run a project) and PX-19 (Palantir: something that could ship within a week) | V-91 judged Can skip correct for the solutions family, and noted that the forward deployed count would give Less. The new rows are 2025 and 2026 reports in loops the owner applies to ([fixes_se2.md][f-se2]) |
| `se#t-change` "When they change the problem halfway" | Can skip to Less important | 6 of 417 rows add a rule or a part midway (Palantir learning and decomposition rounds, Scale AI, Rippling, a Google prep guide) | V-94 judged Can skip correct on the earlier count, which had no such rows |
| `se#t-assessment` "Online tests" | Less to More important | 12 of 417 rows, at AWS, Shopify, ElevenLabs, Palantir, Scale AI, Epic, Ramp and Govini. A required test comes before the interviews and can end the process | V-102 judged Less correct, and More "defensible". More was chosen on the bank count and the gate |
| `se#t-learning` "Learning something new in front of them" | Less to More important | 4 bank rows are Palantir learning rounds (FD-26, FD-27, FD-28, PX-17), and the new why cites 8 Palantir reports of that round from January 2025 to December 2026. Scale AI ran a research paper round (FD-53) | V-108 judged Less correct, from the earlier forward deployed note. More was chosen on the newer reports |
| `se#t-aicoding` "Coding with an AI assistant" | Less to More important | 8 of 417 rows (FD-40, PX-2, FD-62, FD-63, FD-72, FD-76, FD-81, PX-73), at OpenAI, Mistral AI, Stripe and in Google's guide | No verdict on the tag |
| `se#t-algo` "When the coding round is a puzzle" | Stays Less important, with a new why | 8 of 417 rows plus 4 online tests. The why now makes it More important for Palantir, Scale AI, Decagon and timed online tests, and says Tennr runs close to a full software engineer loop | V-100 judged the earlier why correct; no tag conflict |
| `design#t-basics` "Quick questions: databases, storage, networks, servers" | Less to More important | 8 of 417 rows ask exactly these basics (SE-9, SE-23, SE-30, SE-31, SE-36, SE-37, PD-22, PD-36) ([fixes_design.md][f-des]) | None |
| `design#t-modelcost` "Which model, how fast, how much" | Stays Less important | 3 of 417 rows (FD-61, FD-66, GT-12). The why keeps the exception for roles that serve models | None |
| `revops#t-leaveout` "What to keep short, and what you can leave out" | Can skip to Less important. Its rows on writing or pricing proposals and on the security clearance process stay Can skip | Four of its six rows rested only on absence: 0 of 21 process descriptions and 0 of 51 GTM bank rows. PX-62 asks about Salesforce limits. The two rows that stay Can skip rest on positive evidence in postings ([fixes_revops.md][f-rv]) | No second review row changed this topic's tag. The wording of RB-9 and RB-10 was kept |
| `so-11` (the Salesforce merge limit), practice P13 "What is OTE?", practice P23 (merges for 7 copies), review idea 19 "Keep commission math short" | Can skip to Less important | Absence was the only reason for Can skip. PX-62 asks about Salesforce limits, and the merge limit sets how many merges a duplicate cleanup needs | T-OKQ (so-11) and T-OKP (P13) judged Can skip correct, from the count note's "Salesforce product trivia" and "commission (OTE)" lines; RD-15 had moved P23 from Less to Can skip. Their reason was absence only, so the owner's rule wins |
| New: `design#t-llmwork`, `design#t-mlsystem`, `revops#t-sheettest` | More important | 4 rows on how a model works or is served (FD-48, FD-59, FD-60, FD-61) and 2 on AI against machine learning (SE-40, PD-28). 6 rows on machine learning systems (PD-9, PD-10, PD-11, PD-29, PD-32, SE-10). Excel in 3 counted GTM rows against SQL in 1, and two Excel tests for implementation analysts (IM-56, IM-57) | None |
| New: `se#t-sfdc`, `design#s-feed`, `design#s-pos` | Less important | Rows from Salesforce consultant, architect, forward deployed and AI engineer loops (PD-37 to PD-43, FD-66 to FD-69) and a list for Salesforce architects (PX-62); one Google customer engineer row (PD-15); two Stripe rows (IM-19, IM-20), both from one report | None |

Old copies of the earlier tags stay in note 36 and in its notes, because they record what was decided then. Note 36 now starts with a pointer to this note.

## Study sheet changes

Five job families in [`site/data/paths.js`][paths] changed on 2026-12-23 to follow this bank. A **study sheet** is the list of subjects for one round of one job family, and a **subject** is one unit of study with its own page. Each change below carries the reason that the sheet prints next to it.

- **Solutions engineer** (family `solutions`):
  - Recruiter round: `tests` added as Less important, "More important when the posting names a test". Shopify, AWS and Epic test early, and 12 of 417 rows are about tests.
  - Demo round: `explain` raised to More important. 10 of 417 rows ask you to explain a technical idea to a buyer who is not technical.
  - Design round: `design-cloud` raised to More important (cloud design and migration in 11 rows, most at Google, AWS and data platforms), and `pipes` raised to More important (warehouses, lakes and pipelines in 12 rows, 5 of them for solutions engineers at data companies).
  - Code round: `code-puzzle` and `code-read` raised from Can skip to Less important. For puzzles, a 2026 TikTok review (a search summary) describes two LeetCode-style rounds for a solutions engineer. For code reading, no report says solutions loops leave it out, and forward deployed and applied AI loops at Palantir, Scale AI and Mistral AI test it in 8 rows. The round's text now says that 6 of the 69 solutions and presales rows are code or SQL.
- **Forward deployed engineer** (family `fde`):
  - Recruiter round: `project` added as More important. Your own project is asked about in 18 of 417 rows, often in the first call.
  - Code round: `code-puzzle` raised to More important ("Palantir, Scale AI and Decagon ask classic problems, and at Palantir and ElevenLabs a timed online test can come right after the recruiter call"). `sql` raised to More important (Palantir's learning round can use a made-up language like SQL, and a 2025 Databricks loop asked SQL). `docker` and `k8s` added as Less important, because a 2026 Mistral AI report describes a live deployment round with Docker and Helm, the package tool for Kubernetes.
  - Case round: `explain` raised to More important. It includes the topic "Learning something new in front of them", and Palantir's learning round is in 4 reports.
  - Design round: `ml` added as Less important, and More important for applied AI titles. Databricks and Mistral AI asked how a transformer works, what the KV cache is (the memory of earlier tokens that a model keeps while it writes), and how latency trades against requests per second.
- **Implementation, technical account and customer success** (family `implementation`):
  - Technical round: `signin` raised to More important. Blend and Adyen asked about authentication against authorization and the kinds of API keys. This undoes a cut made in note 36.
  - API build round: `code-puzzle` added as Less important. Tennr asked algorithm problems and a rate limiter design, and Govini used a HackerRank test.
  - AWS Professional Services round: `code-puzzle` added as Less important ("A 2025 report describes a medium LeetCode-style problem in the associate phone screen, and a ProServe loop summary names two coding rounds and two behavioral ones"; in the site's count, 3 of 9 ProServe reports describe some coding), and `ml` added as Less important, More important for the AI and ML delivery consultant title.
- **GTM engineer** (family `gtm`):
  - Founder call: `worktools` added as Less important. Clay experience is asked about by name, also at companies other than Clay.
  - Take-home: `discovery` added as Less important. A 2026 Clay review (a search summary) describes a mock discovery call after the case, where you play the seller. The family's line on its evidence now says so too.
- **Business, sales or revenue operations** (family `bizops`):
  - Take-home: `excel` raised to More important. In the bank, Excel was tested more often than SQL: a live Excel test at Figment, Excel functions at Signifyd, and formulas and pivot tables at Salesforce.
- In all five families, the "sure" line (the line that says what the family's counts rest on) now cites this note.

In all: 8 subjects raised from Less to More important, 1 added as More important, 2 raised from Can skip to Less important, and 9 added as Less important (compared with the sheets just before these edits, in the repository history).

## What the evidence says is not tested

### Can skip tags that stay

- **`products` on the solutions demo round** (the subject "Products of six employers: Outreach, Affirm, Ramp, NetSuite, Rescale, Schneider Electric"). This tag does not rest on a lack of reports. The subject teaches six particular employers' products, and none of the owner's current solutions employers is among them ([note 36][n36]). The bank's 12 product rows (C38) each ask about the interviewing employer's own product, and they are answered by the method for learning a product, which is More important.
- **Writing or pricing proposals, and the security clearance process, in `revops#t-leaveout`.** These rest on positive evidence in postings: the Leidos growth operations posting lists no proposal work and needs no clearance, and a capture analyst posting names Pricing and Proposals as other teams ([fixes_revops.md][f-rv], section 2).
- **`se#t-leaveout` "What you can leave out"** in the solutions guide stays Can skip, but its rows on hard algorithm puzzles and on a 90-day plan no longer rest on absence alone. Puzzles now say "unless a round names them" (TikTok, Tennr, AWS Professional Services), and the 90-day plan row says the question exists, so have three lines ready ([fixes_se2.md][f-se2]).

### What sources say outright about one employer

These are statements by an employer, or by a candidate about one loop. None shows that a topic is untested in a whole job family, so none lowered a tag.

- Sierra says its engineering loops have had no algorithm interview since April 2026 (engineering jobs in general, not forward deployed ones). Two Databricks forward deployed candidates had no LeetCode-style round. An OpenAI forward deployed candidate called the coding screen an easy problem, and the take-home carried the weight, though another OpenAI candidate was turned down for too little backend experience ([fde_strategist.md][q-fd]). These agree with `se#t-algo` staying Less important in general. Palantir, Scale AI and Decagon go the other way, so it is More important for them.
- Anthropic allows no AI help in live interviews, Mistral AI's code review was done without AI, and Snowflake allows no AI tools in interviews. These are rules about rounds, not topics, and `se#t-aicoding` lists them.
- AWS says it uses no brain teasers. The scoring file also read two 2026 Amazon architect reports as having no online assessment ([scoring_forums.md][s-px], tag evidence). A check of those reports on 2026-12-23 found that both describe one: an online assessment on how you approach a problem, customers and behavior, and a test where you pick which of two statements fits you better. So that point is withdrawn, and the site says to ask the recruiter which kind of test comes.
- An Epic integration engineer candidate says there is no need to prepare for the aptitude test, but the same candidate says it carried about 95% of the weight (IM-38). `se#t-assessment` now has a row for it.
- No coding round is printed at GitLab, Backblaze, PostHog or Talkdesk, and a Samsara loop had behavioral questions only. But Databricks, Datadog, Arize AI, Snowflake and Fireworks AI ran coding or data tests ([se_presales.md][q-se]). So coding shows up at data and AI vendors, and the solutions code round says so.
- A vendor says Palantir deployment strategists have no separate behavioral round. Behavioral questions sit inside the other rounds instead, so `se#t-stories` stays More important.

### Topics with no report at all

These topics had no 2024 to 2026 report in the bank. That is absence, not proof. Each item kept its tag, mostly because postings name the skill.

- **Implementation and integration** ([scoring_impl_gtm.md][s-im], part 5a): pagination, rate limits as a client, retries and idempotency; OAuth, SSO or SAML (undated reports only); a case where an integration stopped syncing; data mapping or migration exercises (0 of 24 implementation engineer employers and 0 of 8 analyst employers); go-live checklists, cutover and the support period after go-live (hypercare); SFTP, CSV or EDI files; AI questions for AI enablement titles. Postings name most of them: migrating, mapping and checking data is the core skill of the implementation group, and all 19 of its postings name delivery.
- **GTM and operations:** territory, quota, capacity or lead routing; ARR, NRR, churn or coverage math (the one metric question was the margin on a deal); Salesforce or HubSpot objects, validation rules or flows; enrichment waterfalls, webhooks, deliverability or lead scoring (named only in a search firm's guide and an editorial guide); product trivia; and nothing at all for growth operations at Leidos.
- **Presales and partner:** no algorithm puzzle at a named presales employer (TikTok is the counterexample, read in a search summary); no buyer discovery or demo in partner loops; SageMaker and Bedrock named in no dated report.
- **What interviews leave out:** no source says what RevOps, implementation or GTM interviews leave out ([scoring_forums.md][s-px]).
- **Employers with no report:** five implementation employers among the saved postings have no report at all: Fieldguide, ECRS, Snowflake (Observe), Torc and Oddball ([impl_integration_enablement.md][q-im]).

## Posting depth

[jd_depth.md][jd] read the 44 saved postings in this family and marked each skill R (required), P (preferred) or D (a duty only, named in "what you'll do" but not screened for). It says plainly that "not named" is not proof that the interview skips a skill. Only 6 of the 44 postings describe their interview steps.

| Group | Postings | Depth the answers were held to |
|---|---|---|
| (a) Solutions, sales and presales engineers, partner architects | 10 | Demos and presentations are the core skill (8 of 10, 6 required). SQL at an everyday level (2 of 10). CRM at user level. AI in 6 of 10, mostly to explain it. Auth is not named |
| (b) Forward deployed engineers and deployment strategists | 6 | Code in all 6, at production level in 4. Working SQL in 3. Running your own service (Docker, CI/CD and some Kubernetes) in 4. When AI is named, it means building agents with evals and guardrails |
| (c) Implementation, integration, enablement and delivery, plus technical account managers | 19 | Delivery is the center (all 19). Moving and checking data is the core skill (9 of 19). APIs in 12 of 19: read a request and its response, and handle JSON, CSV and XML. Auth in 6, deepest at Keeper (Active Directory, LDAP, identity providers) |
| (d) GTM engineers and sales, revenue and growth operations | 9 | SQL in 6 of 9, the highest share. AI in 8 of 9. CRM at admin depth in 8 of 9. Excel and BI in all 9 |

Across all 44, AI is named in 25 postings, more than SQL (14) or code (20). Window functions are named in none. Auth (8) and networking (7) are rare.

How the depth was used: when a report named no follow-up, the scorers asked whether the site answered the follow-ups that the group's postings imply. Three examples:

- Blend asked about authentication and authorization with a "heavy focus" and no follow-up reported (IM-10). Group (c) postings ask you to set up an identity provider integration, so the row was Shallow until `sol-api` gained the part "Active Directory, LDAP, and groups mapped to roles".
- Verloop asked for a small REST wrapper around a public API that returns JSON or XML (IM-58). Group (c) asks you to handle JSON, CSV and XML, so `sol-code` gained "Serve a small API, in JSON or XML", tagged More important for integration engineer postings.
- A hiring-side post asked for a dashboard in a sandbox (GT-42). All 9 group (d) postings want a pipeline dashboard, so `revops#t-update` "The weekly leadership update" gained the part "A dashboard instead of a page", with follow-ups on a CRM dashboard.

The depth also backed tags. For example, `sql` on the forward deployed code round is now More important partly because 3 of the 6 group (b) postings require working SQL ([scoring_fde.md][s-fd], tag evidence).

## Caveats

- **Snippets.** All 153 Glassdoor rows were read through search snippets, because Glassdoor refuses automated reads. A snippet can cut a question short. These rows count at full weight and are marked in the question files.
- **Dates.** Some dates are inferred. 19 of the 69 presales rows are marked "date uncertain", 14 of the 75 implementation rows are dated from the Glassdoor review number, and GT-1 and GT-2 are dated 2024 to 2025 from the review numbers around them.
- **Half weight.** Vendor and hiring-side lists count 0.5. Some vendors rewrite reported questions into a template, as the forums file notes of Prepfully. The raw row counts in this note include these rows.
- **Left out.** No LockedIn AI page was counted; another session had flagged those pages as AI-generated. No video was counted, because no date or transcript could be read. Reddit refused automated reads, so the one row classed as Reddit (IM-73, a teaching session for a training specialist) comes from a search snippet and earlier notes, and one Google customer engineer report from Reddit came in through PracHub, a prep site that relays it (PD-25).
- **Nora.** A prep vendor's guide (Nora) that cites no sources was used only to back Clay rows that rest on a candidate's report: GT-1, GT-2 and GT-5, and to place GT-4 in a round. Its own rows (GT-U2, GT-U3) are undated and not counted.
- **A moving site.** Other sessions changed the site while the scoring ran, so some first scores already counted items added that day. The clean baseline above undoes those 15 moves.
- **The same scorers.** The same scorers scored before and after. Their "After the fixes" sections say that each item was opened in `site/data` and that the fix logs served only as pointers. A scorer who knows what was just added may still read it kindly.
- **No second look.** The 272 rows that were Covered at first were not checked again after the fixes.
- **Tag changes not reviewed.** The second review of note 36, which finished on 2026-12-23, checked none of this note's tag changes: not the 14 in the guides and the quiz, and not the 20 subject changes on the study sheets. Its verdicts in the table above are about the earlier tags. The coordinator proposed a separate review of this note.
- **What Covered means.** A site item answers the question at the depth needed. It does not mean that the owner can answer it yet.
- **Code not run.** The scikit-learn and pandas code in the `sol-code` part "Train and check a model" was checked against the scikit-learn 1.10.0 and pandas 3.1.2 documentation but not run, because neither library is installed on this computer. Each fix log says which other code was run. *Review 2026-12-23:* the review ran both parts in a scratch environment (scikit-learn 1.10.0, pandas 3.1.2, Python 3.14) on a made-up file of 1,000 customers with 20 cancels: no error and no warning. The site now says so, and adds one trap: with few cancels, the first time-ordered fold can hold none, and the fit stops with an error.
- **Pages not read again.** Palantir's hiring page did not load for the fetch tool, so two story frames rest on the question bank's reading of it. Taro answered "too many requests" in round 1, so facts from Taro reports rest on the question files, and the two Mistral AI reports behind FD-65 returned the same error in round 2. The Blind post behind PD-10 and PD-11 and the Taro report behind FD-88 were not opened again in round 2.

## Still open

### The two rows that were not Covered

*Review 2026-12-23:* FD-65 is Covered now; SE-42 is still Missing.

- **FD-65, Shallow** (Mistral AI applied AI engineer, two reports from 2026). The site answers the React state question ("Is setState synchronous?" in `se#t-coding`), and `sef-s22` "Orders on a page: loading, error, empty, then a filter" practices the same states in plain JavaScript. Still missing: React build practice, such as a chat page made of components, with `useState` for the messages and `useEffect` to load them. (React is a JavaScript library for building web pages from components; `useState` keeps a component's data, and `useEffect` runs work such as a fetch after the page draws.) Tag it Less important, and More important when the posting names React or front-end work, as `se#t-coding` already says for front-end tasks. *Review 2026-12-23:* filled. `sef-s23` "A chat page in React: send, wait, then stream the answer" (Less important, More important when the posting names React, as Chooch's forward deployed engineer posting does) builds the page with `useState`, an error with Try again, a colleague's version that loses the question (the setState question), and a streamed answer. It starts the call in the click handler, not in `useEffect`, because the click causes it. Its model ran with React 19.3.1 in jsdom. FD-65 is now Covered.
- **SE-42, Missing** (Wi-Fi 7 against Wi-Fi 6 and 6E, asked of a Cisco solution engineer). No page on the site covers wireless standards. Only a wireless seller asks this, and the tracker names no wireless seller among the owner's applications. The editors did not target it.

### Thin spots in rows scored Covered

| Row | What is thin | Where it would go |
|---|---|---|
| FD-33 | The grid version of the rainwater problem is described in two sentences, without its own code | `sef-s21` "Rainwater in the dips of a field" |
| GT-42 | CRM dashboards are written for Salesforce; HubSpot dashboards are not described | `revops#t-update` |
| PD-32 | MLflow at a basic level only, with no hands-on exercise | `design#t-mlsystem` or `sol-code` |
| PD-10 | No model written from scratch, such as k-means. (The scikit-learn code ran in the review of 2026-12-23.) | `sol-code` "Train and check a model" |
| FD-28 | Functional style gets one sentence and no practice | `se#t-learning` |
| FD-77 | The practice case is meal kits, without the two sides of a ride market | `sef-d10` |
| FD-3 | One short frame for work with government agencies | `se#t-why` |
| FD-93 | Work setup shows only through the must-haves | `se#t-why` |
| IM-7 | The new date part has its own check question, but no item in `q/sql.js` | `q/sql.js` (another session's file) |
| IM-17 | The delegation prompt `sef-p11` has a frame but no sample answer | `behavioral.js` |
| IM-31 | Where a rate limiter runs (a gateway or a middleware) is implied, not stated | `design#t-ratelimits` |
| IM-41 | No line points from Epic's long meeting of customer cases to the practice cases | `se#t-integration` |
| IM-66 | The mock onboarding plan lacks what data and access the customer must give, and a recap of the scope | `support#t-a-present` |
| IM-70 | No rule for ranking enablement requests themselves | `se#t-enablement` |
| SE-43 | The Arize line does not point to the data science topic | `se#t-coding` |
| PX-75 | No exercise of its own for highway traffic, music discovery or weapons sent by mail; related shapes are practiced | `sef-d07` to `sef-d14` |

### Found while writing this note

- **Shopify's Life Story.** The bank row PD-46 says it is written. `se#t-partner` "Partner solutions architect" calls it a talk, from the posting and Shopify's 2022 engineering blog, and says to use the same outline if the invitation asks for writing. The solutions recruiter round's note on `tests` said "a written Life Story" and now says "a Life Story talk", to match the posting. If an invitation asks for writing, follow the invitation.
- **The Excel quiz button.** The coordinator changed the button in `ana-excel` "Excel" ([`site/data/guide/analyst.js`](../site/data/guide/analyst.js)) from 16 to 21 questions, because six Excel items (`ops-ex-01` to `ops-ex-06`) were added at the end of [`q/excel.js`](../site/data/q/excel.js). Later the same afternoon another session added 12 more (`dai-ex-01` to `dai-ex-12`), so the file now holds 33 items whose main topic is Excel, all open to the analyst role, and the button now says 33.

### Suggestions in the scoring files that were not applied

The tags below were checked on 2026-12-23. These are suggestions, and no score depends on them.

- `dec-11` (how to tell whether a change worked when something else changed too): Less important for solutions. [scoring_forums.md][s-px] suggests More important (PX-7).
- `sel-12` (behavioral questions inside technical rounds): Less important. [scoring_fde.md][s-fd] suggests More important (FD-36, FD-94).
- `support#t-y-product` "Homework on the product": Less important. [scoring_se_partner.md][s-se] suggests More important for the solutions roles: 7 of its rows ask about the employer's product (12 in the whole bank), and all 10 solutions postings name the product or domain, often as a gate.
- `design#t-migrate` "Replace an old system: move, check, switch, and a way back": Less important. [scoring_impl_gtm.md][s-im] suggests More important on the implementation sheet, where postings call migrating data the core skill.
- Subject `dash`: Less important on the bizops interview and business case rounds, and absent from the gtm take-home. [scoring_impl_gtm.md][s-im] suggests More important on the bizops interview round and Less important on the gtm take-home (GT-10, GT-42).
- Not checked for this note: two more suggestions in part 5b of [scoring_impl_gtm.md][s-im], prompt `all-b11` (strengths) as More important for the solutions and revops roles (GT-18, GT-28), and a higher tag for the `ana-excel` heading "Cleaning imported data" for implementation analysts (IM-56).

### For other sessions' files

From the coordinator's hand-over; not done here:

- **Program behavioral session:** add the `solutions` role to prompt `cc-03` (working with someone whose style differs). It still lists only `data-ai`. FD-13 is answered for solutions by `sef-p15` meanwhile.
- **Posting skills session:** `psk-tools` "Tools in the posting that you have not used" could link `revops#t-enrich` and `revops#t-gtmloop` for Clay, instead of a second Clay text.
- **Data and AI session:** two SQL date-window quiz items in `q/sql.js` would back the new `sol-sql` part "Date arithmetic and date windows" (IM-7).
- **Support and networking session:** `network#t-vpc` "VPC" could link `design#t-network`, which now lays out networks across production, staging and development (PX-58).
- **Recent changes session:** the Amazon Bedrock data protection page no longer says that prompts are never stored: abuse detection keeps some models' traffic for up to 30 days. No sentence on the site says otherwise.

### Not updated

- `private/solutions-fde-guide/`, the longer guide with the owner's own answers, is not on this computer, so its text was not updated. Search it for the old tags and facts when it is available.
- The earlier tags still stand in the verification notes behind note 36, which record what was decided then: [se_guide_tags_and_topics.md][v-tags], [coverage_se_presales.md][v-cov-se] and [coverage_fde_implementation.md][v-cov-fde]. Each now opens with a dated line that points to this note, and so does note 36 ([fixes_se1.md][f-se1], section 5).

## Review 2026-12-23

A review on the same day tried to prove this note's site changes wrong. Its [findings.md][rev45] has one row per claim, with the source and the fix.

- **Counts.** 550 claims checked: 471 correct, 54 partly right, 11 wrong, 6 outdated, 2 that could not be checked (source lists that only Glassdoor holds), 1 not applicable, and 5 gaps. All 71 that were wrong, outdated or partly right are fixed, and the 5 gaps are filled.
- **Site test.** 53 pages showed no console error, and all 1,132 links between the site's own pages load. "Only More important" hides every tagged part on the three guides and the subject pages tested. In "APIs and integrations", 5 table rows and one paragraph carried their tag inline, where the filter could not read it; they now carry it on the row.
- **Code ran.** The scikit-learn, pandas and FastAPI code of "Train and check a model" ran with Python 3.14, scikit-learn 1.10.0, pandas 3.1.2 and FastAPI 0.168.4. Every Python, SQL and spreadsheet answer in the new exercises ran too (sqlite3, PostgreSQL 16.14, LibreOffice 25.8).
- **Main corrections.**
  - Amazon architect candidates: both 2026 reports had an online test, so the site now says to ask the recruiter. The point under "What sources say outright about one employer" above was withdrawn the same way.
  - Directory sign-in in "APIs and integrations": a search with too few rights returns no error and leaves out what the account may not read. New Windows Server 2025 domains require LDAP signing by default.
  - "A machine learning system": a split by time for a 30-day cancel label needs a gap as long as the label, or late training labels reach into the test months.
  - Salesforce duplicate rules: through the API an alert blocks the save too, so a nightly load needs a rule that allows the save and only reports.
  - Model answers with wrong numbers: the parking garage fee (rounding before the ceiling), the returns check (280 likely returns plus 20 at random, not 300 plus 20), and the spare train (one trip, not two).
  - Google's Gemini interview pilot was confirmed to Business Insider by a Google spokesperson in May 2026. This reverses G73 of the Recent changes review.
- **Tags.** The disputed tags above hold. The changes are these:
  - `se#t-rfp` is now More important when the posting names requests for proposal or for information, as Appspace's and NICE's postings do.
  - `revops#t-leaveout`, so-11, P13, P23 and review idea 19 stay at Less important, because their Can skip rested on absence only.
  - `se#t-learning` stays More important for forward deployed engineers, but its evidence is Palantir's learning round only. Its owner should confirm it.
- **Coverage.** Of 30 rows re-scored, half of them Covered from the start, 28 hold. SE-17 and FD-49 got one follow-up each.
  - FD-65 is Covered now. The exercise "A chat page in React: send, wait, then stream the answer" is Less important, and More important when the posting names React, as Chooch's does.
  - SE-42 (Wi-Fi 7) stays Missing.
- **Where the follow-ups show.** 90 of the 91 topics with new follow-ups were already in a subject's Read; the design round (`se#t-design`) is now in the Read of "Solutions engineer interviews, round by round".
  - The More important new parts of "APIs and integrations" and "SQL and scripting" sat only under "More, if there is time". Three follow-up chain sections for the solutions role now carry them, and the study sheets count them: "Follow-up chains: API keys and directory sign-in", "Follow-up chains: webhooks" and "Follow-up chains: date windows in SQL".
- **Follow-up check.** Later the same day the review checked 52 more claims, all against live sources: the last edits of the session "Verify solutions, sales, and GTM prep" (the customer success cards and Vultr's forward deployed engineer job, which is a 24/7 shift job) and 20 of the second review's site fixes drawn at random. 18 of the 20 fixes were right as applied. The 7 claims that were partly right or outdated are fixed, among them the Shopify partner architect card, a pipeline coverage definition left in the analyst guide, and Kin's card, which still said SQL was required.

## Sources

The six question files give one link for every row, and each lists the sites that could not be read. Representative links by source type:

| Source type | Rows (weighted) | Representative links |
|---|---|---|
| Employer pages and postings | 51 (47.5) | [GitLab: solutions architect candidate experience](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/); [Databricks: field engineering interview prep, April 2025](https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf); [PostHog: sales and customer success hiring](https://posthog.com/handbook/people/hiring-process/sales-cs-hiring); [Backblaze: solutions engineer posting](https://job-boards.greenhouse.io/backblaze/jobs/5456407008); [AWS: how we hire](https://aws.amazon.com/careers/how-we-hire/); [Shopify: partner solutions architect posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539); [Palantir: getting hired](https://www.palantir.com/careers/getting-hired/); [Sierra: the AI-native interview](https://sierra.ai/blog/the-ai-native-interview); [OpenAI: interview guide](https://openai.com/interview-guide/); [Anthropic: guidance on AI for candidates](https://www.anthropic.com/candidate-ai-guidance); [Ashby: implementation specialist posting](https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas); [Agave: customer solutions engineer posting](https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer); [Clipboard: job board](https://api.ashbyhq.com/posting-api/job-board/clipboard) and [hiring philosophy](https://www.clipboard.com/blog/our-philosophy-on-hiring); [Leidos: growth operations analyst posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824) |
| Candidate report sites | 153 | Taro: [Samsara enterprise sales engineer](https://www.jointaro.com/interviews/companies/samsara/experiences/enterprise-sales-engineer-chicago-il-february-1-2025-no-offer-neutral-b27c4335/), [Stripe integration engineer](https://www.jointaro.com/interviews/companies/stripe/experiences/integration-engineer-professional-services-engineer-ciudad-de-mexico-september-12-2025-no-offer-positive-ab55f154/), [Mistral AI applied AI engineer, June 2026](https://www.jointaro.com/interviews/companies/mistral-ai/experiences/applied-ai-engineer-june-16-2026-no-offer-neutral-ba1ef9a3/), [Mistral AI applied AI engineer, November 2026](https://www.jointaro.com/interviews/companies/mistral-ai/experiences/applied-ai-engineer-paris-ile-de-france-november-27-2026-no-offer-neutral-3f366468/), [Anthropic solutions architect](https://www.jointaro.com/interviews/companies/anthropic/experiences/solutions-architect-united-states-november-12-2026-accepted-offer-positive-5bf6837c/), [Clay GTM engineer](https://www.jointaro.com/interviews/companies/clay/experiences/gtm-engineer-united-states-may-27-2025-no-offer-neutral-dc0327fa). Aced: [Databricks forward deployed engineer](https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a), [OpenAI forward deployed engineer](https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-0b9c09). Naukri Code 360: [Tennr implementation engineer](https://www.naukri.com/code360/interview-experiences/tennr/interview-experience-implementation-engineer-sep-2025-exp-0-2-years) |
| Glassdoor, through search snippets | 153 | [Cisco solution engineer](https://www.glassdoor.com/Interview/Cisco-Solution-Engineer-Interview-Questions-EI_IE1425.0,5_KO6,23.htm); [Blend](https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm); [Adyen](https://www.glassdoor.ca/Interview/Adyen-Interview-E684495-RVW91203678.htm); [Google Cloud customer engineer](https://www.glassdoor.com/Interview/Google-Cloud-Customer-Engineer-Interview-Questions-EI_IE3162960.0,12_KO13,30.htm); [Clay GTM engineer](https://www.glassdoor.com.au/Interview/Clay-GTM-Engineer-Interview-Questions-EI_IE9850794.0,4_KO5,17.htm) |
| Blind | 8 | [Snowflake sales engineer, SQL depth](https://www.teamblind.com/post/Snowflake-Sales-Engineer-interview-SQL-depth-JQPVm8DR); [AWS Professional Services associate](https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh); [AWS senior delivery consultant in generative AI and ML](https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj) |
| Reddit, forums and 1point3acres | 1, 6 (3) and 1 | [r/Training: a training specialist interview](https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/) (read through a search snippet); [HubSpot Community: hiring RevOps team members](https://community.hubspot.com/t/how-do-you-hire-new-revenue-operations-team-members/51714); [1point3acres tag page](https://www.1point3acres.com/bbs/tag-847-1.html) |
| Vendor and hiring-side lists | 44 (23.5) | [Leading Presales: hiring scorecard](https://leadingpresales.com/blog/presales-hiring-scorecard); [Prepfully: solutions engineer questions](https://prepfully.com/interview-questions/r/solutions-engineer); Aced guides for [Palantir deployment strategists](https://www.aced.io/guides/palantir-deployment-strategist-interview) and [Google forward deployed engineers](https://www.aced.io/guides/google-forward-deployed-engineer-interview); [Nora: Clay GTM engineer guide](https://interview.norahq.com/interview-guides/clay-gtm-engineer-interview-guide-2026) (no sources cited; used only to back Clay rows) |

A Google customer engineer report posted on Reddit (PD-25) reached the bank through [PracHub](https://prachub.com/resources/google-customer-engineer-interview-rrk-scenarios-and-the-technical-presentation), a prep site that relays such posts.

Records: [the question bank folder][bank], with the six question files, [jd_depth.md][jd], [scoring_method.md][method], the four scoring files, the seven fix logs and the three tallies. The second review of note 36 is in [its own folder](../research_notes/Solutions%20and%20GTM%20prep%20second%20review/fixes_applied_summary.md).

[n36]: 36-solutions-gtm-verification-2026-12-23.md
[bank]: ../research_notes/Solutions%20GTM%20question%20bank/
[paths]: ../site/data/paths.js
[q-se]: ../research_notes/Solutions%20GTM%20question%20bank/se_presales.md
[q-pd]: ../research_notes/Solutions%20GTM%20question%20bank/partner_delivery.md
[q-fd]: ../research_notes/Solutions%20GTM%20question%20bank/fde_strategist.md
[q-im]: ../research_notes/Solutions%20GTM%20question%20bank/impl_integration_enablement.md
[q-gt]: ../research_notes/Solutions%20GTM%20question%20bank/gtm_revops.md
[q-px]: ../research_notes/Solutions%20GTM%20question%20bank/forums_videos_vendors.md
[jd]: ../research_notes/Solutions%20GTM%20question%20bank/jd_depth.md
[method]: ../research_notes/Solutions%20GTM%20question%20bank/scoring_method.md
[s-se]: ../research_notes/Solutions%20GTM%20question%20bank/scoring_se_partner.md
[s-fd]: ../research_notes/Solutions%20GTM%20question%20bank/scoring_fde.md
[s-im]: ../research_notes/Solutions%20GTM%20question%20bank/scoring_impl_gtm.md
[s-px]: ../research_notes/Solutions%20GTM%20question%20bank/scoring_forums.md
[f-se1]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_se1.md
[f-se2]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_se2.md
[f-des]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_design.md
[f-rv]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_revops.md
[f-sol]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_solguide.md
[f2-se]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_round2_se.md
[f2-des]: ../research_notes/Solutions%20GTM%20question%20bank/fixes_round2_design.md
[t-before]: ../research_notes/Solutions%20GTM%20question%20bank/tally_before.md
[t-r1]: ../research_notes/Solutions%20GTM%20question%20bank/tally_after_round1.md
[t-after]: ../research_notes/Solutions%20GTM%20question%20bank/tally_after.md
[rev-se]: ../research_notes/Solutions%20and%20GTM%20prep%20second%20review/se_guide_changes_check.md
[rev-rq]: ../research_notes/Solutions%20and%20GTM%20prep%20second%20review/revops_questions_check.md
[rev-rqc]: ../research_notes/Solutions%20and%20GTM%20prep%20second%20review/fixes_applied_revops_questions_and_cards.md
[v-tags]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/se_guide_tags_and_topics.md
[v-cov-se]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md
[v-cov-fde]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md
[rev45]: ../research_notes/Solutions%20and%20GTM%20question%20bank%20review/findings.md
