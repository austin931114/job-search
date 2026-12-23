# 36. Solutions, forward deployed, implementation and GTM interview prep: a verification pass, 2026-12-23

This pass checked the interview prep for the customer-facing engineering and go-to-market jobs: solutions and sales engineers (junior ones too), presales consultants, partner solutions architects, forward deployed engineers and deployment strategists, implementation, integration, enablement and delivery roles, GTM engineers, and sales, revenue and growth operations analysts. This note holds the evidence: what was checked, each fix and its source, what was added, and which tags changed. The study material is on the site.

**To study,** open the start page and type the job title. The guides are `site/interview.html` with `?guide=se` (solutions and forward deployed), `?guide=design` (the light design round) and, new in this pass, `?guide=revops` (sales, revenue and GTM operations).

## The short version

- **Facts checked:** 709 claims in the material that was already on the site (the solutions and design guides, the study guides, and the sales operations questions and terms), and 166 more in the new sales and revenue operations guide (101 rows) and its new questions and terms (65 rows). A row is one claim or a group of related claims. Each was checked against a primary source where one exists.
- **Facts fixed:** 58 in the existing material (4 in the design round, 23 in the solutions guide, 31 in the study guides and the sales operations material), plus 7 smaller improvements and 4 old links. The new guide got 90 corrections before this note was written: 65 from its claim check and 25 from the check of its questions and terms. No answer key changed. Where the same fact stood in a research note, it was fixed there too.
- **Topics added:** 32 guide topics (27 in the new guide `?guide=revops`, and 5 in the solutions guide for associate solutions engineers, partner solutions architects, integration engineers, delivery consultants and product enablement engineers), 18 quiz questions, 30 terms, 6 subjects, a GTM engineer study sheet with 5 rounds, and 6 new rounds on the existing sheets.
- **Tags changed:** 18 (8 in the solutions guide, 9 on the study sheets, 1 quiz question). New tags were also given to 12 rows of a table, to 14 items added to existing rounds and to 5 new questions.
- **What moved most:** sales and revenue operations went from one study guide section and 25 questions to a full guide built around the case, the take-home and the walkthrough with a live change. Proofs of concept, algorithm puzzles outside forward deployed jobs, security questionnaires and code reading for solutions engineers went down. Working in code you did not write, and implementation and onboarding, went up, and three new topics came in as More important: integration engineer, delivery consultant and product enablement engineer.
- **Study first:** the 10 topics at the end of this note, starting with the take-home or case and how to defend it in a walkthrough.

## What was checked, and how

| Area | Files | Claims checked | Result | Notes file |
|---|---|---|---|---|
| The design round | `site/data/interview/design-*.js`, research notes 20 and 33 | 109 | 101 correct, 4 partly right, 4 could not be confirmed | [design_round_facts.md][n-design] |
| The solutions guide, first half | `se-topics-1.js`, `se-review.js`, `se-sources.js` | 158 | 143 correct, 1 out of date, 12 partly right, 2 could not be confirmed | [se_guide_part1_facts.md][n-se1] |
| The solutions guide, second half | `se-topics-2.js` and the rest of the `se` guide | 159 | 138 correct, 6 partly right, 15 could not be confirmed | [se_guide_part2_facts.md][n-se2] |
| The study guides | `site/data/guide/solutions.js`, `solutions-rounds.js`, and the quiz, case and term files they use | 201 | 160 correct, 12 partly right, 29 could not be confirmed | [solutions_study_guide_facts.md][n-study] |
| The sales operations material | `site/data/q/salesops.js` (25 questions), `site/data/t/salesops.js` (11 terms), the study guide section `ana-sales` | 82 | 55 correct, 19 partly right, 3 wrong, 2 out of date, 3 could not be confirmed. All 25 answer keys are right | [revops_facts_and_salesops_check.md][n-revops] |
| The new sales and revenue operations guide | `site/data/interview/revops-*.js`, questions so-26 to so-43, 29 new terms | 101 rows of claims in the guide, and 65 in its questions and terms | The guide: 54 correct, 36 partly right, 3 out of date, 8 could not be confirmed, none wrong. The questions and terms: 39 correct, 12 partly right, 7 wrong (all of them notes on wrong answer options), 2 out of date, 5 could not be confirmed. No answer key changed | [revops_guide_verification.md][n-rv], [fixes_applied_revops_guide.md][n-fix-rv] |
| What interviews test | Three coverage passes: solutions and presales, forward deployed and implementation, sales and revenue operations | Counts per round and per employer | See the sections below | [coverage_se_presales.md][n-cov-se], [coverage_fde_implementation.md][n-cov-fde], [coverage_sales_revops.md][n-cov-rev] |

**How each claim was checked.** Against a primary source where one exists: the employer's own page or posting, the vendor's documentation (Salesforce, HubSpot, Google, AWS), or the government page (FAR, SAM.gov). Each row in the notes files gives the claim, a verdict, the corrected statement, the source and the date checked. Counts that come from candidate reports or from search summaries of review sites say so, and should be read as a rough guide. The new guide's 68 facts on pipeline math, CRM data, territories and federal capture were gathered from documentation first ([revops_facts_and_salesops_check.md][n-revops], part 1), and then the finished guide was checked again by a separate reviewer.

**What was not checked.** The private copies of the guides (`private/solutions-fde-guide/` and the others) are not on this computer, so a fact corrected here may still be wrong there. Search them for the old words.

## Facts fixed

Each fix below is in the site, with the same wording in the research note where the fact also stands. The notes files hold the old and the new wording in full.

### The design round (4)

| Fix | Where | What changed | Source |
|---|---|---|---|
| D-32 | `design-topics-3.js`, the queue topic, first follow-up | The age metric of an SQS queue leaves out messages received three or more times only on standard queues | [AWS: SQS CloudWatch metrics](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html) |
| D-31 | `design-topics-3.js`, the queue topic, deep part; research note 20 | A dead-letter queue keeps the first send time of a message, and its age metric starts again when the message moves | [AWS: dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) |
| D-94 | `design-topics-1.js`, the graded round, deep part; research note 33 | Ramp names drive first. It does not say that the other traits decide | [Ramp: forward deployed engineering](https://builders.ramp.com/post/forward-deployed-engineering) |
| D-97 | `design-topics-4.js`, the debugging topic, why | The round name "System Design Debugging" comes from one candidate's blog, not from Cohere | [One candidate's account](https://gaijineer.co/cohere-forward-deployed-engineer-interview-process) |

### The solutions guide (23 in the site, 4 of them also in research note 31)

The full old and new wording is in [fixes_applied_se_guide.md][n-fix-se].

| Fix | Where | What changed | Source |
|---|---|---|---|
| A-1, A-3 | `se-topics-1.js`, "The solutions engineer rounds, in order" | "Nearly all" became counts: of 22 printed loops, 15 have a recruiter call and 13 a hiring manager, with who runs each | The 22 printed loops behind research note 31 |
| A-4, A-40 | `se-topics-1.js`, the rounds table and "The hiring manager, and your past work" | GitLab and Databricks print an hour for the manager round, Mistral 30 minutes | [GitLab](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/hm_instructions/), [Databricks](https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf), [Mistral](https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7) |
| A-52 | `se-topics-1.js`, "Behavioral questions" | GitLab set its six CREDIT values aside in 2026. Its page now shows three operating principles | [GitLab: operating principles](https://handbook.gitlab.com/handbook/company/operating-principles/) |
| A-94 | `se-topics-1.js`, "Planning a proof of concept" | GitLab's playbook names three outcomes, and its sales record keeps only two | [GitLab: proof of value playbook](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/solutions-architects/playbooks/pov/_index.md) |
| A-106 | `se-topics-1.js`, "Working with the account executive" | Sourcegraph's three account executives are for each customer engineer, its name for the job | [Sourcegraph handbook](https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md) |
| A-114 | `se-topics-1.js`, "Security questionnaires and requests for proposal" | The 5.8 of 10 rating is for requests for proposal, second lowest of nine parts of the job. The survey did not ask about security questionnaires | [Bright Dynamics presales hiring survey](https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf) |
| A-116 | `se-topics-1.js`, same topic, checks | The answer first, then the context, and be honest about any gap | [PreSales Collective](https://www.presalescollective.com/content/the-presales-playbook-for-rfis-rfqs-and-rfps-what-to-do-at-every-stage) |
| A-127 | `se-review.js`, "The customer is several people" | "One judges how it works, one pays, and one doubts." | [Quota Crushers](https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/) |
| A-131, A-132 | `se-review.js`, "Rules on AI tools differ"; research note 31 | Google's hiring page allows no AI, but in May 2026 Google said it would test Gemini in one round for some software engineers. Anthropic and Snowflake are now stated apart | [Google](https://www.google.com/about/careers/applications/how-we-hire/), [report of the test](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews), [Anthropic](https://www.anthropic.com/candidate-ai-guidance), [Snowflake](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview) |
| A-135 | `se-review.js`, "Ask what the pay rests on" | Ask how the team did against its targets this year and last | [PreSales Collective: pay plans](https://www.presalescollective.com/content/what-to-know-about-compensation-plans) |
| A-145 | `se-sources.js`, title of `amir`; research note 31 | "A loop that they passed". The post does not say an offer followed | [Big Tech Careers](https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience) |
| A-146 | `se-sources.js`, title of `c_dbx` | "Offer (2026)": the month could not be confirmed | [aced.io report](https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a) |
| B-18 | `se-topics-2.js`, "Coding with an AI assistant"; research note 31 | In January 2026, Amazon said its technical assessments for software development engineers now let candidates work with an AI assistant, so ask what your round allows | [About Amazon](https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon) |
| B-62 | `se-topics-2.js`, "Solutions architect"; research note 31 | At AWS the account solutions architect advises the customer from the first meeting through production and after. Microsoft's architect sits in its customer success organization | [AWS posting](https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket), [Microsoft](https://careers.microsoft.com/v2/global/en/locations/dc-metro.html) |
| B-73 | `se-topics-2.js`, "Technical account manager and customer success", MongoDB row | A use case sent before a peer interview, then a mock onboarding meeting that you plan and lead | [MongoDB blog](https://www.mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb) |
| B-85 | `se-topics-2.js`, "Deployment strategist and deployment manager", Mistral row; source title | Most 2026 postings: 45 minutes on business sense, 60 deep on LLMs, a panel on work prepared at home, a 30-minute talk on values, then references | [Mistral posting](https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7), [Mistral jobs](https://jobs.ashbyhq.com/mistral.ai) |
| B-86 | `se-topics-2.js`, same topic | Mistral prints its steps, but Palantir prints none for deployment strategists | [Mistral jobs](https://jobs.ashbyhq.com/mistral.ai) |
| B-96 | `se-topics-2.js`, "Pay" | The Cresta row is a senior forward deployed posting for AI agents, US remote, cited to the posting itself | [Cresta posting](https://job-boards.greenhouse.io/cresta/jobs/4759347008) |
| B-49 | `se-topics-2.js`, "Breaking down a vague problem" | Palantir's name for the round is cited to Palantir's own page | [Palantir: students and early talent](https://www.palantir.com/careers/students-and-early-talent/) |
| B-55 | `se-topics-2.js`, "Learning something new in front of them" | Palantir's timeline names the learning round | Same page |
| B-63 | `se-sources.js`, title of `ms_csa` | A DC Metro jobs page with several postings, not one posting | [Microsoft](https://careers.microsoft.com/v2/global/en/locations/dc-metro.html) |
| Coverage | `se-sources.js`, title of `meridian` | A careers page with a hiring FAQ, not interview questions and answers | [MeridianLink](https://www.meridianlink.com/careers/) |

### The study guides and the sales operations material (31, plus smaller improvements)

The full old and new wording is in [fixes_applied_study_guides.md][n-fix-study]. Fixes C-n come from [solutions_study_guide_facts.md][n-study], fixes G-n from [revops_facts_and_salesops_check.md][n-revops].

| Fix | Where | What changed | Source |
|---|---|---|---|
| C-7 | `guide/solutions.js`, discovery section | GitLab's list of discovery pitfalls also names not tying the talk to the biggest problem, and not finding what doing nothing will cost | [GitLab: discovery](https://handbook.gitlab.com/handbook/sales/playbook/discovery/) |
| C-29 | `guide/solutions.js`, demo section, summary and Check yourself | Run a proof of value only after you qualify it: a confirmed pain and its impact, a champion, the decision process and date, and written success criteria | [GitLab: proof of value](https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/) |
| C-31 | `guide/solutions.js`, demo section, objections | Listen, think (choose a technique such as LACE), handle, then check, and lead with facts. LACE is explained in one line | [GitLab: objection handling](https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/) |
| C-38 | `guide/solutions.js`, customer success section | Adds GitLab's own stage names: Onboarding, Implementation, Adoption, and Optimize and Grow | [GitLab: customer success](https://handbook.gitlab.com/handbook/customer-experience/customer-success-vision/) |
| C-60 | `guide/solutions.js`, API section | PUT and DELETE are idempotent, so a retry after a lost reply does no harm. In HTTP, "safe" means read-only | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) |
| C-74 | `guide/solutions.js`, API section; `t/api.js`; `q/api.js` api-14 | GitLab sends the webhook-signature header only when a signing token is set, new in GitLab 19.0 | [GitLab: webhooks](https://docs.gitlab.com/user/project/integrations/webhooks/) |
| C-89 | `guide/solutions.js`, products section, Outreach table; research note 17 | Outreach's own pages differ on the sync error window: 90 days in one, 30 in another | [Outreach: auditing CRM sync errors](https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors) |
| C-91 | `guide/solutions.js`, products section, forecasting | Built on Salesforce, and Outreach also has a forecasting guide for Microsoft Dynamics, so ask which CRM they use | [Outreach: forecasting setup](https://support.outreach.io/support/solutions/articles/159000425745-crm-configuration-guide-for-forecasting-and-pipeline-management) |
| C-107 | `guide/solutions.js`, products section, Affirm | Refunds are made in the Affirm Merchant Dashboard | [Affirm docs](https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions) |
| C-184 | `q/demo.js`, demo-11 | The explanation cites GitLab's RFP guidance for telling the truth about a missing feature, and its objection guidance for leading with facts | [GitLab: RFP process](https://handbook.gitlab.com/handbook/solutions-architects/processes/rfp/) |
| C-188 | `q/saas.js`, ae-saas-06 | ARR annualizes the subscriptions active today and assumes they carry on | [Stripe: ARR](https://stripe.com/resources/more/what-is-arr-and-how-do-you-calculate-it) |
| C-193 | `t/demo.js`, proof-of-concept | GitLab's sales stage definitions (updated December 2026) still say POC | [GitLab: GTM resources](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/) |
| G-2 | `q/salesops.js`, so-01 | When a deal's stage changes, its forecast category changes to the one mapped to the new stage, and an owner can override it | [Salesforce: category mapping](https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5) |
| G-7 | so-03 | Adjustments live only in the forecast, which is one reason the totals differ | [Trailhead: forecasting](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) |
| G-10 | so-04 | Coverage is open pipeline divided by the target, and partway through a period, by what is left to close | [HubSpot: pipeline coverage](https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage) |
| G-12, G-13 | so-05 | Cisco's ARR definition is dated to its fiscal 2022 release. Its release of November 12, 2026 no longer reports ARR | [Cisco, fiscal 2022](https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx), [Cisco, November 2026](https://investor.cisco.com/news/news-details/2026/CISCO-REPORTS-FIRST-QUARTER-EARNINGS/default.aspx) |
| G-17 | so-07 | Forecast error is cited to a forecasting textbook, not to a page that does not cover it | [Forecasting: Principles and Practice](https://otexts.com/fpp3/accuracy.html) |
| G-19 | so-08 | Salesforce's standard account matching rule counts Website only together with Phone or Billing Street | [Salesforce: standard account rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5) |
| G-25 | so-12 | That the opportunity is optional at lead conversion is cited to the Apex LeadConvert reference | [Salesforce: LeadConvert](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html) |
| G-28, G-29 | so-15 | Rehearse in a Partial Copy or Full sandbox, because a Developer sandbox copies only the setup. Changing OwnerId through the API changes only that record | [Salesforce: sandbox types](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5) |
| G-32 | so-17 | Win rate is cited to HubSpot's formula, won divided by won plus lost, which the question's key uses, not to an article that never mentions it. G-32 had moved the link to Salesforce's own page, but that page divides won deals by all opportunities, so the second review moved it to HubSpot (RD-7) | [HubSpot: how to measure your sales process](https://blog.hubspot.com/sales/how-to-measure-your-sales-process) |
| G-35, G-36 | so-19 | A source that returned 404 is replaced, and one option's note is made exact | [Salesforce: Account object](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html) |
| G-39 | so-20 | The source now has an OwnerId entry | [Salesforce: frequently occurring fields](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html) |
| G-46, G-48 | so-24 | CMS warns that Excel removes leading zeros when it opens CSV files. When a facility changes owner, its provider agreement normally passes on, so the CCN usually stays the same | [CMS data dictionary](https://data.cms.gov/provider-data/sites/default/files/data_dictionaries/nursing_home/NH_Data_Dictionary.pdf), [42 CFR 489.18](https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-489/subpart-A/section-489.18) |
| G-52 | `t/salesops.js`, forecast-category | With cumulative rollups, Commit includes Closed deals | [Trailhead: forecasting](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) |
| G-59, G-60 | term matching-rule | A duplicate rule blocks the save, or allows it with an alert and an optional report, and it checks records as they are created or edited | [Salesforce: duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5) |
| G-62, G-63 | term round-robin | A ramping rep at half weight gets half as many new records. Running after the owner, parent and territory rules is a typical design, not a fixed rule | [RevenueHero](https://www.revenuehero.io/blog/weighted-lead-routing-explained), [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/) |
| G-66, G-67 | term upsert | Update needs the Salesforce Id unless you upsert with updateOnly, and a rerun is safe only if the External ID is unique | [Salesforce: upsert](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html) |
| G-69, G-70 | term sandbox | A Developer sandbox copies only the setup. Partial Copy and Full sandboxes copy records | [Salesforce: sandbox types](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5) |
| G-71 | `guide/analyst.js`, ana-sales; research note 11 | The Cisco posting was closed by 2026-12-23. It names software licensing, building quotes and tracking orders | [Cisco job 2023574](https://careers.cisco.com/global/en/job/2023574) |
| G-72 | same section, posting details; research note 11 | The same posting, now described in the past tense | Same page |

**Also changed in this part:**
- **7 smaller improvements** from the same check: G-80 (Best Case already includes Commit and Closed with cumulative rollups), G-16 (the actual is the usual base of percentage error), G-22 (in a merge the main record's values win, even blank ones), G-50 (a 95% Wilson interval for 19 of 20 runs from about 76% to 99%), G-34 (merged-away records keep the survivor's ID in MasterRecordId), G-38 (Salesforce sets OwnerId on insert, so it is never blank) and G-51 (the Omitted forecast category).
- **4 old Salesforce links** now point to the current pages (so-10, so-11, so-20, so-21). so-16 still uses an old link. On 2026-12-23 that address refused automated reads (HTTP 403), so the redirect was not checked again.
- **3 more reading links** for the study guide section on sales operations (HubSpot on coverage, the Cisco fiscal 2022 release, a16z on metrics), in `site/data/media.js`.
- **11 hard-to-read places** were rewritten in `guide/solutions.js` and `q/products.js`: long cells split into rows, chains of names turned into small tables, and two answer options in pa-05 and pa-11 that said the same thing as another option. No fact changed in them except where the log names a source.
- **The status code table** in the API section now tags each row: 400, 401, 403, 404, 429 and the 5xx rows More important; 200, 301 and 302, 409, 415 and 422 Less important (the check's item 12, extended to every row).

### The new sales and revenue operations guide (90: 65 from the claim check, and 25 from the check of its questions and terms)

The claim check of the new guide is in [revops_guide_verification.md][n-rv]: 101 rows, each one claim or a group of related claims, which together cover every cited claim, every number and every link in its five files. The fixes, with the old and the new text of each, are in [fixes_applied_revops_guide.md][n-fix-rv]. That log also checks the 18 new questions and the 29 new terms (65 rows). No answer key changed.

| What was wrong | Fixes | What it says now | Source |
|---|---|---|---|
| FPDS is out of date: its award data moved into SAM.gov, and FPDS.gov sends you there | F-7, F-42, F-43, L-1, L-2 | The source, the FPDS table row, the model answer on federal data, the term `fpds` and question so-41 say that the award data is in SAM.gov | [SAM.gov, contract award data](https://sam.gov/fpds) |
| The SAM.gov row cited only the page of opportunities | F-6, F-41 | A second source, for registration | [SAM.gov, entity registration](https://sam.gov/entity-registration) |
| The spam rate counts spam reports against email delivered to the inbox, not against all delivered email. "One careless campaign can send all of a company's email to spam" overstated Google's warning | F-5, F-11, F-29, F-30, P2-15, P2-21 | Google's own wording: frequent spam reports lower the domain's reputation, and then more of its email can land in spam | [Google, sender guidelines](https://support.google.com/mail/answer/81126); [Google, Postmaster Tools](https://support.google.com/mail/answer/14668346) |
| Clipboard does not say that its rounds are scored, and its take-home is the second of five published steps, not "the main step" | F-14, F-16, F-19 | "A published step" | [Clipboard posting](https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3) |
| A dropped minus sign: with the forecast as the base, the error is minus 15.0% | F-47, F-58, and PM-9 in the fact bank | "Minus 15.0%" | [Forecasting: Principles and Practice, 5.8](https://otexts.com/fpp3/accuracy.html) |
| Duplicate rules: only a rule set to block or alert misses records saved together. A rule set to report still lists them | F-51, F-59, P2-8 | Names the rule actions that miss them | [Salesforce Help, duplicate rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5) |
| Sandboxes: only Partial Copy and Full sandboxes hold a copy of the data | F-52 | Rehearse a bulk change there. A Developer sandbox copies only the setup | [Salesforce Help, sandboxes](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5) |
| Bottom-up quotas were described wrongly | F-53 | Managers and sellers set quotas they believe they can reach, and these go up to the leaders | [Salesforce, sales quotas](https://www.salesforce.com/sales/sales-quotas/) |
| "If only 3 of 20 sellers reach quota" was our own inference, cited as the survey's | F-54 | The survey's figure first (48% of account executives reached quota in 2026), then the inference | [Bridge Group, 2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics) |
| Over-assignment of quota had no citation | O-2, O-3 | Quotas of $11M under a $10M target are 10% over-assigned | [Forrester, May 2020](https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/) |
| Weighted routing: the vendor never says "half" | F-55 | 10% to 15% of the team's leads at first, raised as the seller ramps | [RevenueHero](https://www.revenuehero.io/blog/weighted-lead-routing-explained) |
| Speed to lead: that "many teams" set a first reply within minutes could not be confirmed | F-56, P2-25 | A routing vendor's claim, named as such, next to the older study | [LeanData](https://www.leandata.com/blog/lead-routing-software-guide/); [HBR, 2011](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) |
| A clawback was defined too narrowly | F-10, F-45 | Commission already paid is taken back, for example when the money is not collected or a signed contract changes | [Varicent, pay terms](https://www.varicent.com/blog/sales-comp-terms) |
| Color teams: Pink checks compliance and the win strategy, not "an early draft". Gates decide whether a pursuit goes on, while color reviews strengthen the proposal. That the colors vary between companies, and who leads the reviews, could not be confirmed | F-35, F-37, F-38, F-39, F-40, F-60, P2-13, P2-14, P2-22, P2-23 | Shipley's wording, and "companies may use other colors, so ask which ones this company uses" | [Shipley, color team reviews](https://www.shipleywins.com/blogs/color-team-reviews) |
| Capture words that went past their sources: the CGO title, "awards lag submissions by months", the recompete, the order of pursuit stages, "PWin in 2 of 8", and who prices proposals | F-31, F-32, F-33, F-34, F-36, F-44, O-1 | "Most likely the chief growth officer", "one common way to name the stages", "PWin or competitive intelligence in 3 of 8", a fuller definition of a recompete, proposal and pricing teams, and a citation for "0 of 4 reports and 0 of 8 postings" | [Leidos posting](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824); [capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst); [coverage_sales_revops.md][n-cov-rev] |
| GTM engineer loops: 6 founders or CEOs and a VP at a seventh, not "how fast you learn"; the take-home's hours and deadlines; the debrief; the job is often an internal builder; and the AI rule for take-homes | F-9, F-23 to F-28, P2-16, P2-17, P2-18 | Numbers and citations that match the 8 printed loops. The AI rule now comes from the recruiter's AI policy page: assume candidates use AI in take-homes, say whether it is allowed, and ask for a short account of the tools | [coverage_se_presales.md][n-cov-se]; [GTM Engineer Search, AI policy](https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/); [Bluejay posting](https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer); [Adaption posting](https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3) |
| Kin's posting says test and control "environments", not groups | F-22, P2-12 | Kin's word | [Kin posting](https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc) |
| Counts and citations: the 21 descriptions include 3 postings, so there are 18 candidate reports. Three Glassdoor citations needed the count note beside them, because Glassdoor refuses automated reads. A vendor's rubric is meant to guide a talk, not to give a score | F-8, F-12, F-13, F-15, F-17, F-18, F-20, F-21, F-46, F-48, F-50, F-57 | "18 candidate reports in our count", each Glassdoor page cited with the count note, and the rubric described as the vendor describes it | [coverage_sales_revops.md][n-cov-rev]; [hiring vendor's rubric](https://hireopus.com/blog/revops-crm-change-control-work-sample/) |
| Contacts change jobs every year: no citation | F-49 | Cites the median time with an employer | [BLS, January 2026](https://www.bls.gov/opub/ted/2026/median-tenure-with-current-employer-was-4-1-years-in-january-2026.htm) |
| Sources out of date or misleading | F-1, F-2, F-3, F-4 | Clipboard's hiring page moved. Folsom AI now posts as Reason. The Secfix posting is for recent graduates in India. The SOQL source pointed at the SELECT page, which does not mention joins, and now points at relationship queries | [Clipboard, how we hire](https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard); [Reason posting](https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer); [Secfix posting](https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf); [Salesforce, relationship queries](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html) |
| Notes on wrong answer options whose numbers did not match the arithmetic | P2-1 to P2-7, P2-10 | Five wrong options got new values, so that their notes are true (so-28, so-29, so-30, and so-31 twice). No answer key changed | The arithmetic, worked again by a script |
| A merge question whose answer was true only for Apex | P2-9 | so-33 now says "with the Apex merge statement". On Salesforce's merge screen, a person picks the values to keep | [Salesforce Apex, merge](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html) |
| A reply rate question cited Google's sender rules, which say nothing about replies | P2-11 | so-36 now cites HubSpot, which counts replies out of the people who received the email | [HubSpot, email performance](https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance) |
| Three terms said a little more than their sources | P2-19, P2-20, P2-24 | Intent signal: whether an account may be ready to buy now. Lead scoring: test on a past period that the model was not built on. Weighted pipeline: set weights from your own close rates, not only from the stage's default | [Google, dividing a data set](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets); [Salesforce Trailhead, forecasting](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) |

**The same facts elsewhere,** fixed on 2026-12-23 as well:
- `coverage_se_presales.md`: Folsom AI is now Reason, and the AI rule for take-homes comes from the recruiter's AI policy page, not from its case study page.
- `coverage_sales_revops.md`: Kin's word is "environments", and the claim that colors vary between firms is marked as not confirmed.
- The fact bank, `revops_facts_and_salesops_check.md`, PM-9: minus 15.0%.
- The solutions guide: the source `folsom` and the topic "The trial day" name Reason, listed before as Folsom AI.

## Topics added

### A new guide: sales, revenue and GTM operations (`?guide=revops`)

The sales and revenue operations material was one study guide section and 25 questions. It is now a guide of its own with 27 topics in 8 groups, 19 key ideas, a method in 6 steps, and 43 practice questions with model answers. It serves the roles `analyst` and `solutions`. Its files are `site/data/interview/revops-sources.js`, `revops-review.js`, `revops-topics-1.js`, `revops-topics-2.js` and `revops-practice.js`. Every number in it was worked out again by script, and every source is a page that was opened on 2026-12-23, except 3 Glassdoor pages that refuse automated reads.

Each topic has one tag, and the reason for it:

| Group | Topic | Tag | Why this tag |
|---|---|---|---|
| The rounds, the take-home and the walkthrough | The rounds, in order (`loop`) | More important | Knowing the rounds tells you what to practice, and the case is in most of them. Our count of 21 process descriptions is small, and most come from search summaries of review sites, so read the numbers as a rough guide. |
| The rounds, the take-home and the walkthrough | Two kinds of take-home: the analysis and the build (`kinds`) | More important | A take-home is in 9 of 21 descriptions, and a case of some kind in 16. The build kind is the one at Clipboard, where it is the second of five published steps, before the walkthrough. |
| The rounds, the take-home and the walkthrough | The walkthrough and the live change (`walkthrough`) | More important | A walkthrough or presentation is in 7 of 21 descriptions. The live change is printed only by Clipboard, but it is a published step there, and it shows quickly whether you understand what you built. The minutes in the table are our suggestion. Clipboard does not publish a plan for the call. |
| The rounds, the take-home and the walkthrough | The manager round: ownership and judgment (`ownership`) | More important | Clipboard prints it as a step of its own, and the posting asks for someone "comfortable being the last line of defense before changes affect production systems and large datasets". Kin's values include acting like an owner. A manager round is named in 3 of 21 descriptions, which probably under-counts it, because the reports focus on the case. |
| The rounds, the take-home and the walkthrough | AI at work: specs, agents and checking the output (`aiwork`) | More important | AI work is in 3 of 3 of the postings we read, and in none of the 18 candidate reports in our count, which are mostly older than these postings. Expect at least one question on how you check AI output. |
| GTM engineering | GTM engineer rounds: founder, build, debrief, trial (`gtmloop`) | More important | 7 of the 8 printed loops have a take-home, a timed task or a multi-day trial, and 6 of 8 include a founder or the CEO. The sample is small and comes from startups, so read it as a pattern, not a rule. |
| GTM engineering | Enrichment, signals, scoring and routing (`enrich`) | More important | In 30 GTM engineer postings read on 2026-12-23, 20 name enrichment, 22 APIs or webhooks, 22 signals and 17 scoring or routing (list in research_notes/Solutions and GTM prep second review/gtm_postings_recount.md). Adaption asks for enrichment across several providers. |
| GTM engineering | Measure GTM work, and keep email out of spam (`gtmmeasure`) | More important | Adaption measures the job in meetings booked, pipeline and hours saved. Clay's guide lists ignoring deliverability or data quality as a red flag, and a GTM career site names not tying the work to revenue as a common reason for a no. |
| Growth operations at a government contractor | Pipeline reviews: submissions, awards and win rate (`govpipe`) | More important | Pipeline reporting is named in 7 of 8 growth operations postings, and it is the first duty in the Leidos posting. |
| Growth operations at a government contractor | Capture words: gates, bid or no bid, the Win Plan and PWin (`capture`) | More important | Gate reviews or the Win Plan are named in 4 of 8 growth operations postings, and PWin or competitive intelligence in 3 of 8. Leidos asks the analyst to coordinate the sector gate reviews. A capture analyst posting in Leesburg asks for capture briefings, gate review materials and PWin assessments. |
| Growth operations at a government contractor | Color team reviews (`colors`) | Less important | Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items; in the other, the analyst supports them with content reviews and input coordination. Neither posting says who leads them. Know the words, but don't spend long on them. |
| Growth operations at a government contractor | Federal market data: SAM.gov, FPDS, USAspending and GovWin (`feddata`) | Less important | Federal market research is named in 4 of 8 growth operations postings, two of them for capture roles, but not among the duties in the Leidos growth operations posting. A capture analyst posting names SAM.gov, GovWin IQ and USAspending.gov among its tools. |
| Growth operations at a government contractor | The weekly leadership update (`update`) | More important | Executive reporting is named in 3 of 8 growth operations postings, and it is a main duty at Leidos, together with automating it. |
| What you can leave out | What you can leave out (`leaveout`) | Can skip | Each row has no interview evidence in our count. If a recruiter names one of them, it moves up. |
| Pipeline and forecast numbers | The funnel and stage conversion (`funnel`) | More important | A case on go-to-market data is the most common kind of case content: 5 of 21 descriptions ask you to analyze sales or go-to-market data and recommend, for example by finding a bottleneck or saying where sales should focus. The funnel is the usual first cut. |
| Pipeline and forecast numbers | Win rate, by count and by value (`winrate`) | More important | Win rate sits inside most cases, and it is the number behind pipeline coverage and capacity plans. Pipeline reviews, with numbers such as bookings, awards and win rate, are named in 7 of 8 growth operations postings. Salesforce calls 20% to 30% a good baseline for qualified opportunities, but gives no source, so use it as a rule of thumb only. |
| Pipeline and forecast numbers | Pipeline coverage and sales velocity (`coverage`) | Less important | A forecast is the main task in only 1 of 21 descriptions, but coverage comes up inside cases and with leaders, so know the formula and its limits. |
| Pipeline and forecast numbers | Forecast categories, rollups and forecast error (`forecast`) | Less important | Only 1 of 21 descriptions has a forecast as the case, so this is Less important. Growth operations at Leidos includes forecasts in its pipeline reviews. |
| CRM data: clean records and safe changes | Leads, contacts, accounts and opportunities (`objects`) | Less important | Salesforce is named in 2 of 3 postings we read, and Clipboard lists its data model as a nice-to-have, but only 1 of the 18 candidate reports in our count describes an interview built around a CRM. Know the words well enough to read the data in a case. |
| CRM data: clean records and safe changes | Duplicates: match, choose a survivor, merge (`dupes`) | More important | Clipboard's posting names merges, deduplication, account mapping and enrichment as duties. No description in our count names cleanup as the task (0 of 21), but duplicates break the counts in an analysis case, and one hiring vendor's practice task plants a possible duplicate among its problems. |
| CRM data: clean records and safe changes | Keeping data clean: required fields, validation rules and owners (`hygiene`) | More important | Clipboard wants someone who guards data quality before changes reach production. Leidos asks its analyst to improve CRM data quality and user adoption. CRM data quality is named in 5 of 8 growth operations postings. |
| CRM data: clean records and safe changes | Bulk changes without breaking production (`bulk`) | More important | Clipboard's posting asks for someone "comfortable being the last line of defense before changes affect production systems and large datasets", and names data sync pipelines among the systems the analyst owns. One hiring vendor's published practice task asks for a dry-run change list, a test plan, a staged rollout and recovery limits. |
| Territories, routing and quota | Quota and capacity: how many sellers do we need? (`capacity`) | Less important | Capacity, headcount or resource allocation is the case in 2 of 21 descriptions. Know the arithmetic and its inputs. |
| Territories, routing and quota | Territories and fair account distribution (`territory`) | Less important | Territory design is the case in none of the 21 descriptions, but Clipboard's analysts own an account distribution system, so know how fairness is judged. |
| Territories, routing and quota | Lead routing: match first, then rotate (`routing`) | Less important | Routing is the case in none of the 21 descriptions, but Clipboard names account distribution among the systems its analysts own. If you apply there, give it more time. |
| The analysis case | Find the bottleneck, and recommend one thing (`bottleneck`) | More important | A case of some kind is in 16 of 21 descriptions, and 5 of 21 ask you to analyze go-to-market data and recommend. Rippling's case asked for bottlenecks in go-to-market data. Advice from a sales strategy case: focus on structure, thought process and data mindset. |
| The analysis case | SQL on CRM data (`sqlops`) | More important | SQL is named in 2 of 3 postings: a strong plus at Clipboard, and basic SQL is on Kin's list of what you'll bring. An older Clipboard posting asked for joins, CTEs and window functions. Only 1 of 21 descriptions has a timed SQL or Excel test, so expect SQL inside a case more than as a test. |

### New quiz questions and terms

- **18 questions,** `so-26` to `so-43` in `site/data/q/salesops.js`: stage conversion, win rate by count and by value, sales velocity, weighted pipeline, capacity, a forecast from history, duplicates in the same batch, which value survives a merge, a field required only on the layout, the owner field through the API, reply rate on delivered mail, a fair A/B test of prompts, win rate in government work, IDIQ contracts, Red Team reviews, SAM.gov, the spam rate limit, and what a GTM loop leaves out. Questions on federal capture and the spam limit are tagged Less important.
- **29 terms** in `site/data/t/salesops.js`, among them stage conversion, sales velocity, weighted pipeline, forecast error, validation rule, record owner, ramp time, quota attainment, speed to lead, SOQL, GTM engineer, enrichment waterfall, intent signal, lead scoring, spam rate, PWin, IDIQ, capture plan, gate review, color team, SAM.gov, FPDS and USAspending.

### Five new topics in the solutions guide (`?guide=se`)

Five titles in scope had no topic of their own. They are in the group for similar jobs, after "Deployment strategist and deployment manager", and their model answers run 168 to 203 words. The log is [se_guide_tags_and_topics.md][n-se-tags].

| Topic | Tag | Evidence |
|---|---|---|
| Associate or junior solutions engineer (`junior`) | Less important | 0 of 5 junior employers print their steps. Reports for 2 employers (Talkdesk, Salesforce) both had a recruiter, a hiring manager, a panel demo or case, and help from a current solutions engineer. Neither had a coding or design round. Part of the Salesforce reports is from 2017 and 2018 ([coverage_se_presales.md][n-cov-se], section 2) |
| Partner solutions architect (`partner`) | Less important, and More important when you apply for the title | 2 of 24 partner employers print their steps (Databricks in 1 of its 4 partner postings, Glean one step), and Shopify prints its steps on its own site. None of these has a mock discovery call or a demo to a buyer. The claim that AWS partner loops are about 80% behavioral rests on one reply from 2022 ([coverage_se_presales.md][n-cov-se], section 4) |
| Integration engineer (`integration`) | More important | A build against an API at 5 of 7 integration employers, plus 4 reports with no employer named. A recruiter screen at 3 of 7, a presentation at 2 of 7. SQL, Excel, a mock call and a trial day at 0 of 7 ([coverage_fde_implementation.md][n-cov-fde], section 3c) |
| Delivery consultant (`delivery`) | More important | 9 AWS Professional Services reports with a link, only 2 of them from 2024 to 2026: Leadership Principles in 7 of 9, a phone screen on cloud basics in 6 of 9, some coding in 3 of 9 (4 of the 9 say there was no LeetCode or no coding question), online tests in 2 of 9. At software companies, 3 of 4 similar jobs have a case that you present ([coverage_fde_implementation.md][n-cov-fde], section 5) |
| Product enablement engineer (`enablement`) | More important | No report was found for the two enablement postings that were read. In 12 sources for similar jobs: a teaching session in 4, an AI or low-code build that you explain in 4, a training plan in 2 ([coverage_fde_implementation.md][n-cov-fde], section 4) |

Also new: 31 sources in `se-sources.js`, from postings and pages read again on 2026-12-23, and the term card `partner-solutions-architect`. The subject `rounds-similar` now reads the partner, integration, delivery and enablement topics, and `rounds-solutions` reads the junior one.

### New subjects and study sheets

**Subjects** (`site/data/subjects.js`). The subject `salesops` is now "Pipeline and forecast numbers", and six subjects are new:

| Subject | What it holds |
|---|---|
| `crm-data` | Duplicates, clean records and safe bulk changes, with 16 questions |
| `routing` | Territories, lead routing and sales capacity |
| `ops-case` | The sales operations case: find the bottleneck, and SQL on CRM data |
| `gtm-build` | GTM engineering: enrichment, scoring, outbound and how to measure it |
| `growth-ops` | Growth operations at a government contractor: pipeline reviews, capture words, color teams and federal data |
| `rounds-revops` | The sales, revenue and growth operations rounds, the two kinds of take-home, and the live change in the walkthrough |

The subject `ai-tools` now also reads the new guide's topic on AI at work.

**Study sheets** (`site/data/paths.js`):

- **A new job family, GTM engineer,** with five rounds: a founder or executive call, a take-home or timed use case, a live build or technical talk, a work trial, and the final round. Before this pass the title "GTM Engineer" landed on the business operations sheet, whose rounds did not fit ([coverage_se_presales.md][n-cov-se], gap 1).
- **Business, sales or revenue operations:** new rounds for the walkthrough with a live change, and for the panel at a government contractor. The take-home names its two kinds. The titles "business development operations" and "capture analyst" now find this sheet, and the counts on it replace the old "Weak: one employer page and general advice. No count of reports".
- **Implementation:** the sheet sent three different jobs to one place. It now has a round for integration engineers (a build against an API, 5 of 7 employers), one for implementation analysts (a SQL and Excel test: SQL at 6 of 8 employers, Excel at 4 of 8), and one for AWS Professional Services (Leadership Principles in 7 of 9 reports, cloud basics in 6 of 9) ([coverage_fde_implementation.md][n-cov-fde], gaps 2 to 7). The integration and AWS rounds start with the new topics "Integration engineer" and "Delivery consultant".
- **Forward deployed:** the timed online test is on the coding round (3 of 10 named employers), and a new round covers the teaching session or low-code build that enablement titles get (4 of 12 sources each) (gaps 1 and 8). That round starts with the new topic "Product enablement engineer".
- **Solutions engineer:** written answers on application forms (4 of 7 forms read) and the data take-home for analyst titles are on the sheet now. Partner solutions architect titles are sent to the new topic "Partner solutions architect".

## Tags changed

### Topics in the solutions guide

Each changed topic now has a "Why this tag" line with its count. The log is [se_guide_tags_and_topics.md][n-se-tags].

| Topic | Was | Now | Evidence |
|---|---|---|---|
| Planning a proof of concept (`pilot`) | More important | Less important | 2 of 20 solutions engineer loops ask about a proof of concept that you ran (Backblaze, Deepgram). The counts for 10 forward deployed and 24 implementation employers found none. 60% of postings name proofs of concept as a duty, so the text keeps it More important for Backblaze and for strategist jobs ([coverage_se_presales.md][n-cov-se]) |
| Security questionnaires and requests for proposal (`rfp`) | Less important | Can skip | 0 of 20 loops have a round on it, 2% and 3% of postings name it, and managers rate it 5.8 of 10 ([coverage_se_presales.md][n-cov-se]) |
| The upset customer (`upset`) | Less important | Can skip | 0 of 20 solutions engineer loops and no implementation or integration report. The text keeps it for customer success jobs and for the role plays at 3 of 24 implementation employers ([coverage_se_presales.md][n-cov-se], [coverage_fde_implementation.md][n-cov-fde]) |
| What fits into two weeks (`fit`) | Less important | Can skip | 1 of 10 named forward deployed employers (Stripe, from a prep guide), and no solutions, partner, presales or GTM source ([coverage_fde_implementation.md][n-cov-fde]) |
| When they change the problem halfway (`change`) | Less important | Can skip | 3 of 76 reports, 0 of 20 solutions engineer loops and 0 of 8 GTM loops (research note 31, [coverage_se_presales.md][n-cov-se]) |
| Working in code you did not write (`unfamiliar`) | Less important | More important | 5 of 10 named forward deployed employers (Palantir, Scale AI, Honeycomb, Ramp, Anthropic) and at least 6 of 45 reports. 0 of 20 solutions engineer loops, so the text says that solutions engineer candidates can leave it for later ([coverage_fde_implementation.md][n-cov-fde]) |
| Implementation and onboarding (`impl`) | Less important | More important | Engineers and consultants at 24 employers: a case, take-home or work sample at 12, presenting a case, a topic or a demo at 7, a mock customer call at 3. Analysts at 8 employers: SQL at 6, Excel at 4 ([coverage_fde_implementation.md][n-cov-fde], section 3) |
| Quick review idea "A pilot needs an end" | More important | Less important | Follows its topic, "Planning a proof of concept" |

**Kept at Less important, with a "Why this tag" line and new text:**
- "When the coding round is a puzzle": 0 of 20 solutions engineer loops, 0 of 24 architect reports and 0 of 8 GTM loops, so skip it outside forward deployed jobs.
- "Online tests": ElevenLabs' 60-minute CodeSignal test, Veeva's personality test (on 2026-12-23, 19 of its 32 solution consultant postings print their steps, and all 19 include the test; an earlier count of 22 did not reproduce) and Shopify's online assessment.
- "Deployment strategist and deployment manager": Palantir's printed steps for students and new graduates, what strategists report, its posted pay in Chicago, and that "Foundry deployment strategist" is a title some partner firms use.
- "Learning something new in front of them" and "The trial day": 3 of 8 GTM loops have a work trial, and Clay expects your skill with its product to grow during the interviews.
- "Teach me something in three minutes" (move it up for enablement jobs, 4 of 12 sources) and "Testing an AI feature" (skip it unless the employer sells AI).

**Other text.** "The technical talk without code" gained a point on the balance between technical depth and selling, one of the two most common reasons for a no in the presales count. "Coding with an AI assistant" gained a Less important point on recorded interviews and AI notetakers. The model answer of "What you can leave out" was a plan by days; it is now an order of priority.

### Study sheets

| Sheet and round | Item | Was | Now | Evidence |
|---|---|---|---|---|
| Solutions engineer, demo | `pilot` (proof of concept) | More important | Less important | 2 of 20 printed loops test a past proof of concept, though 60% of postings name proofs of concept as a duty ([coverage_se_presales.md][n-cov-se]) |
| Solutions engineer, demo | `products` | Less important | Can skip | None of the owner's current solutions employers is among the six whose products it covers ([coverage_se_presales.md][n-cov-se]) |
| Solutions engineer, live coding | `code-puzzle` | Less important | Can skip | 0 of 20 printed loops, 0 of 24 architect reports and 0 of 8 GTM loops have a puzzle ([coverage_se_presales.md][n-cov-se]) |
| Solutions engineer, live coding | `code-read` | More important | Can skip | 0 of 20 printed loops and 0 of 24 architect reports have work in code that you did not write. It stays More important on the forward deployed sheet ([coverage_se_presales.md][n-cov-se]) |
| Implementation, technical interview | `method`, `design-live`, `signin` | More important | Less important | 0 of 24 implementation and 0 of 7 integration employers have a troubleshooting case or questions on going live. Sign-in comes up at 1 of 7 integration employers ([coverage_fde_implementation.md][n-cov-fde]) |
| Implementation, customer case | `angry` | More important | Less important | No report names an angry customer. Role plays are at 3 of 24 ([coverage_fde_implementation.md][n-cov-fde]) |
| Business operations, recruiter | `rounds-analyst` | More important | Less important | Its place goes to `rounds-revops`, which covers these rounds. `rounds-analyst` is about analyst employers such as Capital One |
| Business operations, take-home | `project` (walk me through your project) | Less important | Moved to the new walkthrough round, still Less important | The walkthrough is where you present your own work: 7 of 21 descriptions ([coverage_sales_revops.md][n-cov-rev]) |

**Items added to rounds that already existed.** These were not on the sheet before. The new rounds and the new GTM engineer family are described under "New subjects and study sheets".

| Sheet and round | Item added | Tag | Evidence |
|---|---|---|---|
| Solutions engineer, recruiter | `writing` (written answers) | Less important | 4 of 7 application forms that were read ask for written answers before any call ([coverage_se_presales.md][n-cov-se]) |
| Solutions engineer, take-home | `excel` | Less important | For analyst titles such as Solutions Engineering Analyst, the take-home can be data in Excel or SQL ([coverage_se_presales.md][n-cov-se]) |
| Forward deployed, coding | `tests` (online tests) | More important | An automated online coding test comes up at 3 of 10 named employers; at ElevenLabs, according to a prep site, it comes right after the recruiter call ([coverage_fde_implementation.md][n-cov-fde]) |
| Implementation, technical interview | `monitoring` | Less important | Only for observability companies such as Honeycomb and Observe ([coverage_fde_implementation.md][n-cov-fde]) |
| Implementation, customer case | `project` (walk me through your project) | Less important | A hiring manager talk is at 9 of 24 implementation employers, and past work comes up there ([coverage_fde_implementation.md][n-cov-fde]) |
| Business operations, recruiter and hiring manager | `rounds-revops` | More important | The new subject that describes these rounds |
| Business operations, take-home | `ops-case`, `crm-data` | More important | A case is in 16 of 21 descriptions, and Clipboard's posting says its analysts "Handle merges, deduplication, account mapping, enrichment" ([coverage_sales_revops.md][n-cov-rev]) |
| Business operations, technical interview | `crm-data`; `routing` | More important; Less important | CRM data quality is in 5 of 8 growth operations postings. Routing is the case in none of 21 descriptions, but Clipboard names account distribution among its systems ([coverage_sales_revops.md][n-cov-rev]) |
| Business operations, case | `ops-case`, `salesops`; `routing` | More important; Less important | A case is in 16 of 21 descriptions, and 5 of 21 ask you to analyze go-to-market data and recommend ([coverage_sales_revops.md][n-cov-rev]) |

### Quiz questions

- **so-11** (the Salesforce merge limit): Less important became Can skip for the analyst role. No interview in the 21 process descriptions asks for Salesforce limits ([coverage_sales_revops.md][n-cov-rev]).
- Of the 18 new questions, the four on federal capture and the one on the spam rate limit are tagged Less important for the analyst role. The other 13 carry no tag, so they count as normal questions.

## Ease of study

Every More important topic in the three guides has a spoken model answer, the key terms and a short summary in plain English:

| Guide | Topics | More important | With a spoken answer | With terms | Words in the spoken answers |
|---|---|---|---|---|---|
| `se` | 44 | 24 | all | all but "The questions you ask them", which needs none | 139 to 205 |
| `design` | 41 | 27 | all | all | 136 to 215 |
| `revops` | 27 | 18 | all | all | 120 to 162 |

The page shows the speaking time of each answer at 150 words a minute. No More important answer runs past 90 seconds (225 words). These run past 165 words, about 66 seconds, so shorten them while you practice if they feel long:
- `se` (14): "The hiring manager, and your past work" (169), "The talk with a founder, a senior leader or a salesperson" (187), "The discovery round" (178), "The mock demo" (171), "Presenting your own work" (168), "Objections and competitors" (170), "Coding on messy data" (166), "Working in code you did not write" (185), "The design round" (182), "Breaking down a vague problem" (205), "Implementation and onboarding" (180), "Integration engineer" (203), "Delivery consultant" (194), "Product enablement engineer" (176).
- `design` (12): "Numbers: size, load, cost and value" (167), "Connect a customer's CRM to a product" (190), "Webhooks and events: accept fast, work later" (171), "Many customers, one product: nobody sees another's data" (189), "The security review: what data, where, who, how long" (174), "Queues: let the sender finish before the receiver starts" (178), "Retries: what, how long, and when to stop" (187), "An assistant over a customer's documents (RAG)" (175), "An AI agent that acts: tools, steps, limits" (215), "Safe actions: limits in code, and a person who approves" (188), "Find the fault in a design: who, since when, what changed, one record" (175), "From a demo to real use: what is still missing?" (185).
- `revops`: none. Its answers run 120 to 165 words.

## The 10 topics to study first for this family

Ranked by how often the interviews of this family test them, across all its titles. Each line names the subject to open on the site (`site/subject.html?id=...`) and the guide topic behind it.

1. **The take-home or case, and defending it in a walkthrough.** Subjects `takehome` and `rounds-revops`; topics "The take-home project" (`se`) and "The walkthrough and the live change" (`revops`). A case or work at home is in 10 of 22 solutions engineer loops, a take-home in 12 of 45 forward deployed reports, a case or take-home at 12 of 24 implementation employers, a take-home in 9 of 21 sales operations descriptions with a walkthrough in 7, and a take-home or timed use case in 4 of 8 GTM loops.
2. **The demo.** Subject `demo`; topic "The mock demo" (`se`). 15 of 22 solutions engineer loops have a demo or a presentation. Presentations are at 7 of 24 implementation employers and 5 of 7 customer success jobs.
3. **Discovery: asking the customer the right questions.** Subject `discovery`; topic "The discovery round" (`se`). It is the first half of most demos and role plays, a mock customer call is at 3 of 24 implementation employers, and ElevenLabs grades forward deployed candidates on their discovery questions.
4. **Behavioral stories, with your own part and a number.** Subject `stories`; topic "Behavioral questions" (`se`). In a survey, 95% of 103 managers who hire solutions engineers use a manager talk. Values come up in 13 of 45 forward deployed reports, Leadership Principles in 7 of 9 AWS Professional Services reports, and 3 of 4 Leidos reports describe a panel with behavioral or resume questions.
5. **Why this job, and the founder or senior leader talk.** Subjects `why` and `leader`; topics "Why this job, why us, why now" and "The talk with a founder, a senior leader or a salesperson" (`se`). A founder or senior leader is named in 18 of 25 forward deployed jobs, 10 of 22 solutions engineer loops and 6 of 8 GTM loops. It is the first call in 6 of the 25 forward deployed jobs, 4 of the 22 solutions engineer loops and at least 3 of the 8 GTM loops.
6. **Breaking down a vague customer problem.** Subject `vague`; topic "Breaking down a vague problem" (`se`). In 14 of 25 forward deployed jobs and at 5 of 10 named employers.
7. **Practical code on messy data, and calling an API.** Subjects `code-data` and `api`; topic "Coding on messy data" (`se`). Practical coding is at 8 of 10 named forward deployed employers and in 14 of 45 reports, and 5 of 7 integration engineer employers have you build against an API. Classic puzzles are rare: 4 of those 14 reports, and none of 20 printed solutions engineer loops.
8. **Designing an AI system: retrieval and agents.** Subjects `rag` and `agents`; the `design` guide. 18 of 56 design reports and exercises are about an AI system, and AI models or agents are named in 49% of solutions engineer postings and in the postings of all 20 GTM employers.
9. **The sales operations case: pipeline numbers and the bottleneck.** Subjects `ops-case` and `salesops`; topics "Find the bottleneck, and recommend one thing", "The funnel and stage conversion" and "Win rate, by count and by value" (`revops`). A case is in 16 of 21 sales and revenue operations descriptions, and 7 of 8 growth operations postings ask for pipeline reviews or pipeline reporting.
10. **SQL on business data.** Subjects `sql` and `ops-case`; topic "SQL on CRM data" (`revops`). SQL is tested at 6 of 8 implementation analyst employers, named in 18 of 30 GTM engineer postings read on 2026-12-23, on Kin's list of what you'll bring (basic SQL) and a strong plus at Clipboard.

**Can skip for this family:** algorithm puzzles outside forward deployed jobs (0 of 20 solutions engineer loops, 0 of 24 architect reports, 0 of 8 GTM loops), commission math (0 of 21 descriptions), and sales methods spelled out letter by letter (2 of 32 employers).

## What is still open

- **The private copies of the guides** (`private/solutions-fde-guide/`, `private/design-round/` and the others) are not on this computer. Search them for the old wording of each fix in this note.
- **GitLab Support's first response times** (C-53) could not be read, because the support page refuses automated reads. Open it once by hand to confirm the times in the customer success section. On 2026-12-23, 10 more links in this note refused automated reads (HTTP 403): 6 developer.salesforce.com pages, 2 Cisco investor releases, the CMS nursing home data dictionary and a BLS article. They are not broken; open them by hand to check them again.
- **The products section of the study guide** (`sol-products`, about 23,000 characters on six employers' products) is still one section. It should become one section per employer, or a short "know their product" checklist. It is now Can skip on the solutions engineer sheet.
- **Smaller items from the checks, not done:** row tags for the NetSuite table in `sol-products`; shorter stems for questions pa-02, pa-06, pb-03, pb-04 and pb-11; the old Salesforce link on so-16 (on 2026-12-23 it refused automated reads, so the redirect was not checked again); two optional new facts (G-20 on so-09, G-40 on so-21).
- **Evidence that stays thin.** Most counts of sales operations interviews come from search summaries of review sites. Clay's own loop and take-home are not public, and no GTM loop from a large company was found. No report of a Leidos growth or business development operations interview was found: the 4 Leidos reports are for other jobs: 2 are from 2017 and 2018, and 2 have no date. The implementation counts come from search snippets, not opened pages.
- **The staffing firm's exercise** in research note 31 (an email asking for a 90-day trial without a goal) was reread only through a summary of the page, because the fetch cut the page text. The new wording follows that summary.
- **Two optional items from the support session:** the AWS technical account manager loop as a deep point in "Technical account manager and customer success" was not added, and the Bar Raiser card still says "a trained interviewer", which Amazon's readable pages neither confirm nor deny.
- **Two tag leftovers in the solutions guide:** the proof of concept items in `se-patterns.js` and `se-scenarios.js` keep their own tags, and most topics that kept their tag still have "Why this tag" inside `more` instead of in the `why` field.
- **The analyst role profile** (`site/roles/analyst.js`, owned by the data and AI session) still lists the quiz topic on sales operations as Less important, with Cisco as the example employer. The Cisco posting is closed, and the owner's current applications in this area are Clipboard, Kin and Leidos. The hand-over note suggests the change to that session.
- **Claims in the new guide that no source confirms,** now worded as uncertain or cited to our count: the three Glassdoor pages (they refuse automated reads), that color names and meanings vary between companies, who leads color reviews, the names of the federal pursuit stages, that awards often come months after submissions, and how fast teams reply to new leads. The definition of a recompete rests on search summaries of glossaries that were not opened.

[n-design]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/design_round_facts.md
[n-se1]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/se_guide_part1_facts.md
[n-se2]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/se_guide_part2_facts.md
[n-study]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/solutions_study_guide_facts.md
[n-revops]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/revops_facts_and_salesops_check.md
[n-rv]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/revops_guide_verification.md
[n-cov-se]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md
[n-cov-fde]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md
[n-cov-rev]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md
[n-fix-se]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/fixes_applied_se_guide.md
[n-fix-study]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/fixes_applied_study_guides.md
[n-se-tags]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/se_guide_tags_and_topics.md
[n-fix-rv]: ../research_notes/Solutions%20and%20GTM%20prep%20verification/fixes_applied_revops_guide.md
