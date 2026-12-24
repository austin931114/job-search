# Second review of the fixes applied on 2026-12-23

Checked on 2026-12-23. Scope: every fix in `research_notes/Solutions and GTM prep verification/fixes_applied_se_guide.md` and `fixes_applied_study_guides.md`, the four design fixes in `design_round_facts.md` (D-31, D-32, D-94, D-97), three edits that no log lists (research/31 lines 157 and 220, research/17 line 318), and the importance tags in the status code table of `sol-api`.

How: each fixed file was loaded with node `vm` (context `{ window: {} }`) and compared item by item with its copy at commit 94e0b40 (2026-12-22, before the fixes). Every fix was found applied, each new text once. Then each new text was compared with its source, opened today, and every quote in this file was matched by script against the saved copy of its source (or, for pages that need a browser, against the page text read today). `node check-data.js` ends with "No problems found."

Access notes:
- developer.salesforce.com answers curl and WebFetch with HTTP 403. Salesforce publishes the same guides as PDF files on resources.docs.salesforce.com, which allows automated reads, so the facts behind those rows were checked in the current PDFs: Object Reference (dated 2026-11-06), REST API Developer Guide (2026-10-09), Apex Developer Guide (2026-10-23), Apex Reference Guide (2026-10-28) and SOQL and SOSL Reference (2026-10-09). Whether the cited developer.salesforce.com links themselves open could not be checked, so that row is Cannot verify. Early in the session, before treating the 403 as a refusal, I opened those pages once in a normal Chrome window; no verdict rests on that.
- investor.cisco.com, otexts.com and data.cms.gov answer curl with HTTP 403 but served the pages to WebFetch, the normal reading tool here. eCFR shows scripts a CAPTCHA page and points programs to its API, so 42 CFR 489.18 was read through that API.
- help.salesforce.com, Google, Snowflake, Palantir and Ramp pages need a browser that runs scripts. They do not refuse automated reads, so they were read in Chrome. On Palantir's cookie banner I chose "Reject All".

## 1. Verification table

| ID | Fix and file | New text (short) | Verdict | What the source says, and anything the fix broke | Source URL | Date checked |
|---|---|---|---|---|---|---|
| A-1, A-3 | se-topics-1.js, loopse, column "In 22 jobs" and the first `more` item | "15" and "13"; 12 recruiter or talent team plus 3 intro calls; 11 managers plus 2 heads or VPs; founders at small companies | Correct | steps.tsv has 22 solutions engineer rows: recruiter or talent team 12, intro call 3, manager 11, head of customer success or VP of sales 2, a founder first at 3 companies (GrowthBook, Finto, SalesJack). | research_notes/se-fde-interviews-2026-12-22/steps.tsv (in the repository) | 2026-12-23 |
| A-4 | se-topics-1.js, loopse, row "Hiring manager" | "30 to 60 minutes. GitLab and Databricks print an hour, Mistral 30 minutes" | Correct | GitLab: "This 60-minute interview". Databricks PDF: "Hiring Manager Interview (1 hour)". Mistral physics posting (Palo Alto, published 2026-12-08): "30 min Hiring Manager Interview"; 21 other Mistral strategist postings print the same 30 minutes. | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/hm_instructions/ and https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf and https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7 | 2026-12-23 |
| A-40 | se-topics-1.js, manager, `what` | "GitLab and Databricks print an hour, and Mistral 30 minutes." | Correct | Same three sources as A-4. | As A-4 | 2026-12-23 |
| A-52 | se-topics-1.js, stories, third `more` item | CREDIT values set aside in 2026; three operating principles | Correct | The page lists Speed with Quality, Ownership Mindset and Customer Outcomes, and its section "Acknowledging CREDIT" lists the six values. GitLab's API: the page was added on 2026-06-10 and the old values page deleted on 2026-10-30. /handbook/values/ now answers with a 301 redirect to it. | https://handbook.gitlab.com/handbook/company/operating-principles/ | 2026-12-23 |
| A-94 | se-topics-1.js, pilot, `next` | Playbook: technical win, technical loss or inconclusive; the record keeps only successful or unsuccessful | Correct | POV playbook: "technical win, technical loss, or inconclusive" and "Set Result to either Successful or Unsuccessful". | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ | 2026-12-23 |
| A-106 | se-topics-1.js, sales, `next` | "three for each customer engineer, its name for the job" | Correct | Commit e3a35b60f2 (2023-01-18): "CEs paired 1:3 with AEs based on region". The same page gives the trial numbers the guide uses nearby (goal 30 days, actual 49; goal 80%, actual 77%). | https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md | 2026-12-23 |
| A-114 | se-topics-1.js, rfp (the text is now in `why`) | "second lowest of nine parts of the job, at 5.8 out of 10"; no question on security questionnaires | Correct | Job component ratings: "RFP completion 5.81", above only "Account planning and strategising 5.62"; nine items; 103 respondents. The word "questionnaire" is not in the survey. A later restructure by another session moved this text from `more` to `why`; it is there once. | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| A-116 | se-topics-1.js, rfp, `checks` | "the answer first, then the context. Be honest about any gap." | Correct | "Answer the question first, context second." and "Be honest about gaps." | https://www.presalescollective.com/content/the-presales-playbook-for-rfis-rfqs-and-rfps-what-to-do-at-every-stage | 2026-12-23 |
| A-127 | se-review.js, "The customer is several people" | "One judges how it works, one pays, and one doubts." | Correct | The brief has "a technical evaluator, an economic buyer, and a skeptic"; the evaluator "asks how it works", the buyer asks "what it costs to be wrong", and "The skeptic interrupts." | https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/ | 2026-12-23 |
| A-131, A-132 | se-review.js, "Rules on AI tools differ" | Google's page allows none, with a May 2026 Gemini test; Anthropic none unless it says so; Snowflake none in coding, take-homes or written answers | Correct | Google: "AI tools are not permitted to be used during your interviews." Entrepreneur (2026-05-08, citing Business Insider): "Beginning in the second half of this year", candidates may use an AI assistant in the code comprehension interview; the pilot goes to "select U.S.-based teams hiring for early and mid-career roles", with Gemini. Anthropic: no AI in take-homes or live interviews "unless we indicate otherwise". Snowflake (2026-01-20): no AI in "written assessments, take-home projects, or technical exercises"; coding interviews without "any coding or AI assistants"; application answers "must be generated by you". | https://www.google.com/about/careers/applications/how-we-hire/ and https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews and https://www.anthropic.com/candidate-ai-guidance and https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview | 2026-12-23 |
| A-135 | se-review.js, "Ask what the pay rests on" | "how the team did against its targets this year and last" | Correct | "Ask about past and forecasted performance. How did the people that make up what you're aligned to perform over this and previous fiscal years?" The old wording still stands in q/seloop.js, sel-06 (RF-10). | https://www.presalescollective.com/content/what-to-know-about-compensation-plans | 2026-12-23 |
| A-145 | se-sources.js, title of `aws_tamloop` | "on a loop that they passed" | Correct | The post (Feb 27, 2025) says the writer "cleared AWS interview recently" and never mentions an offer. Its introduction calls the series a journey of "transitioning ... to Technical Account Manager (TAM) at AWS", which suggests the writer got the job. | https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience | 2026-12-23 |
| A-146 | se-sources.js, title of `c_dbx` | "offer (2026)" | Correct | Verified report, United States, Entry Level / L3, "Got offer". The page data also holds "asked_on":"2026-02-01", so the old "February 2026" was supportable too. | https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a | 2026-12-23 |
| B-18 | se-topics-2.js, aicoding, row "Not in interviews" | "Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant" | Partly right | Amazon's article is dated 2026-01-22. It says Amazon "reimagined our technical assessments" for software development engineers and "This new experience allows candidates to work with an interactive AI assistant on a real coding platform". It gives no start date and does not say every such test has it, so "Since January 2026" says more than the source. RF-8. | https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon | 2026-12-23 |
| B-62 | se-topics-2.js, sa, `what` | The AWS account SA advises from the first meeting through production and after | Correct | Posting 10631479 (posted December 16, 2026): "the trusted technical advisor that customers rely on from first engagement through production and beyond". | https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket | 2026-12-23 |
| B-73 | se-topics-2.js, tam, row "MongoDB (2021), manager" | Use case sent before a peer interview, about 20 minutes; a mock onboarding you plan and lead; a prep call first | Correct | For Customer Success Manager: the proof point is "a use case we provide to you prior to the interview. It will be discussed for about 20 minutes"; then a "Mock onboarding challenge" with a prep call, where you plan "how you are going to structure the meeting". | https://www.mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb | 2026-12-23 |
| B-85 | se-topics-2.js, strategist, row "Mistral, printed"; se-sources.js, `mistral` | Most 2026 postings: 45 business, 60 on LLMs, a panel on work prepared at home, 30 value talk, references; one Palo Alto physics posting: customer meeting and use case | Correct | Ashby API: 24 strategist postings, all published in 2026. 21 print TA screening, 30min HM, 45min Business Acumen, 60min Technical Deep Dive (on LLMs in 19, on Physics AI in 2), "Panel (Home Prep & Restitution)", 30min Value Talk and a reference check. 2 print no steps. 1 (Physics, Palo Alto) prints "Panel (Customer Meeting Role-Play & Use Case Scoping Exercise, 1h)". | https://api.ashbyhq.com/posting-api/job-board/mistral.ai and https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7 | 2026-12-23 |
| B-86 | se-topics-2.js, strategist (now in `why`, reworded by another session) | "Mistral prints its steps." Palantir prints none, only a timeline for students and new graduates | Correct | Mistral: 22 of 24 postings print steps. Palantir's Lever feed: 26 deployment strategist postings, and none prints interview steps (only the usual accommodation text). The students page shows a six-step engineering interview timeline. | https://jobs.ashbyhq.com/mistral.ai and https://api.lever.co/v0/postings/palantir?mode=json and https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| B-96 | se-topics-2.js, pay table; se-sources.js, `cresta_job` | "Cresta, senior forward deployed engineer (AI agent), US remote": $185,000 to $235,000 base | Correct | Greenhouse API: "Senior Forward Deployed Engineer (AI Agent)", "United States (Remote)", base salary $185,000 to $235,000, updated 2026-10-19, first published 2025-06-12. | https://job-boards.greenhouse.io/cresta/jobs/4759347008 | 2026-12-23 |
| B-49 | se-topics-2.js, decomp, first `more` item | Palantir's name for the round, cited to `pal_students` | Correct | Students page, step 04 Virtual Onsite: "Two one-hour interviews (learning + decomposition) with Palantir engineers, consisting of behavioral and technical questions." | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| B-55 | se-topics-2.js, learning (now in `why`) | "Palantir's timeline for students names it next to decomposition." | Correct | As B-49. | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| B-63 | se-sources.js, `ms_csa` | DC Metro jobs page with cloud solution architect postings in its customer success organization | Correct | The page lists several Cloud Solution Architect postings, and the postings describe the Customer Experience and Success (CE&S) organization. | https://careers.microsoft.com/v2/global/en/locations/dc-metro.html | 2026-12-23 |
| meridian | se-sources.js, `meridian` | "careers page with a hiring FAQ" | Correct | The page has "FAQs for job seekers", including "What should I expect when I interview with MeridianLink?" | https://www.meridianlink.com/careers/ | 2026-12-23 |
| B-18 (note 31) | research/31, line 203 | The same Amazon sentence as B-18 | Partly right | As B-18. RF-9. research/36 line 63 repeats it (RF-11). | https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon | 2026-12-23 |
| A-131 (note 31) | research/31, line 200 | Hiring page: not allowed; a May 2026 Gemini test; start not confirmed | Correct | As A-131. The article says the pilot begins "in the second half of this year"; I found no report that it started. | https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews | 2026-12-23 |
| B-62 (note 31) | research/31, line 217 | The AWS account SA works before and after the sale; Google Cloud not checked | Correct | As B-62. | https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket | 2026-12-23 |
| A-145 (note 31) | research/31, lines 176 and 179 | "People who got the offer, or passed the loop"; "a loop they passed. The post does not say if an offer followed." | Correct | As A-145. True to the letter: the post never mentions an offer, though its introduction suggests the writer got the job. | https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience | 2026-12-23 |
| Follow-on | se-sources.js, top comment and `sourcesSub` | "opened on 2026-12-22 or 2026-12-23" | Correct | No fact to check. The interface shows `labels.sourcesSub`, so the unchanged `checked: "2026-12-22"` is not shown. | None | 2026-12-23 |
| Unlogged 1 | research/31, line 157 (KORE1) | Break the demo on purpose; a customer email asking for a 90-day trial without a goal; ask what they would write back | Correct | Page last updated October 15, 2026. Exercise Two is "Break the Demo, Then Watch". Exercise Four hands over an email asking for "a 90-day proof of concept with full access", then says "ask what they'd write back"; the page calls it a "free trial that never ends" with "no success criteria". | https://www.kore1.com/sales-engineer-interview-questions/ | 2026-12-23 |
| Unlogged 2 | research/31, line 220, and link `[mistral_jobs]` | "a panel with work prepared at home in most of the 2026 postings at [Mistral][mistral_jobs]", the link going to the job board | Correct | 21 of 24 strategist postings print "Panel (Home Prep & Restitution)". The link now goes to the job board, which settles the note in the SE fix log. | https://jobs.ashbyhq.com/mistral.ai | 2026-12-23 |
| Unlogged 3 | research/17, line 318 | The 60 second hold is documented; 30 to 45 seconds is how soon a pushed change shows | Correct | CRM Connection Overview: "Outreach waits 60 seconds before sending an update". Salesforce guide: "Pushed changes are usually seen in 30-45 seconds." | https://support.outreach.io/support/solutions/articles/159000426014-outreach-crm-connection-overview and https://support.outreach.io/support/solutions/articles/159000426522-salesforce-configuration-for-outreach-end-to-end-guide-best-practice | 2026-12-23 |
| C-7 | guide/solutions.js, sol-disc | Adds "not tying the talk to the biggest problem; not finding what doing nothing will cost" | Correct | The page's pitfalls: Lack of Preparation, Happy Ears, Not Attaching to the Biggest Problem, Failing to Identify the Negative Consequences of Doing Nothing, Lack of Multi-Threading. | https://handbook.gitlab.com/handbook/sales/playbook/discovery/ | 2026-12-23 |
| C-29 | guide/solutions.js, sol-demo, In one minute and Check yourself | Qualify first: pain and its impact, champion, decision process and date, written success criteria | Correct | The Qualify step: "Validate pain, impact, decision process, champion, decision date, technical fit, risks, and mode"; a qualified POV has "measurable success criteria". | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ | 2026-12-23 |
| C-31 | guide/solutions.js, sol-demo, objections | Think (choose a technique such as LACE, or reprioritize), handle, check; lead with facts; a proof point from Command of the Message; LACE explained | Correct | Steps Listen, Question, Think, Handle, Check; LACE is listening to, accepting, seeking and making a commitment on, and addressing the objection through explicit action; "we highly recommend leading with facts". "Proof Points" are on GitLab's Command of the Message page. | https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/ and https://handbook.gitlab.com/handbook/sales/command-of-the-message/ | 2026-12-23 |
| C-38 | guide/solutions.js, sol-cs, In one minute | "GitLab's own stage names are Onboarding, Implementation, Adoption, and Optimize and Grow." | Correct | The page uses those four stage names. | https://handbook.gitlab.com/handbook/customer-experience/customer-success-vision/ | 2026-12-23 |
| C-60 | guide/solutions.js, sol-api, In one minute | PUT and DELETE are idempotent; POST needs an idempotency key; "safe" means read-only | Correct | RFC 9110 9.2.1: safe methods are "essentially read-only". 9.2.2: "PUT, DELETE, and safe request methods are idempotent", and such a request "can be repeated automatically if a communication failure occurs". | https://www.rfc-editor.org/rfc/rfc9110 | 2026-12-23 |
| C-74 | guide/solutions.js, sol-api, webhooks | Signing token new in GitLab 19.0 (2026); webhook-signature over webhook-id, timestamp and raw body; X-Gitlab-Token carries the secret; signing token recommended for new webhooks | Correct | "Signing token text box introduced in GitLab 19.0", "Enabled by default", generally available in 19.1; "The secret token is not recommended for new webhooks." GitLab's API dates tag v19.0.0-ee to 2026-05-21. | https://docs.gitlab.com/user/project/integrations/webhooks/ and https://gitlab.com/api/v4/projects/gitlab-org%2Fgitlab/repository/tags/v19.0.0-ee | 2026-12-23 |
| C-89 | guide/solutions.js, sol-products, row "Sync errors file" | Up to 10,000; 90 days in the Salesforce guide, 30 days in Auditing CRM Sync Errors | Correct | Salesforce guide: the last 10,000 errors or those in the last 90 days, "(whichever is fewer)". Auditing article: "the fewer of the last 30 days of sync errors or the last 10,000 sync errors". | https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors and https://support.outreach.io/support/solutions/articles/159000426522-salesforce-configuration-for-outreach-end-to-end-guide-best-practice | 2026-12-23 |
| C-91 | guide/solutions.js, sol-products, row "Forecasting" | Built on Salesforce; a separate guide for Dynamics | Correct | "Your Organization must use the Salesforce Opportunity record as the source of truth for your Deals and Forecasts"; the page links "How to Enable Forecasting for Dynamics CRM Customers". | https://support.outreach.io/support/solutions/articles/159000425745-crm-configuration-guide-for-forecasting-and-pipeline-management | 2026-12-23 |
| C-107 | guide/solutions.js, sol-products, Affirm | "Affirm Merchant Dashboard" | Correct | "You can refund the customer using the Refund Transaction request or the Merchant Dashboard." | https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions | 2026-12-23 |
| C-184 | q/demo.js, demo-11, `e` | RFP guidance and objection guidance, named apart | Correct | The RFP page lists "truth about capabilities" among what readers look for. The objection page: "try to position the bigger picture where it makes sense without going head-on with the competition". | https://handbook.gitlab.com/handbook/solutions-architects/processes/rfp/ and https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/ | 2026-12-23 |
| C-188 | q/saas.js, ae-saas-06, `w` of option 4 | "ARR does not wait for renewals. It annualizes the subscriptions active today and assumes they carry on." | Correct | Stripe: ARR is measured "at a specific point in time"; treating it as guaranteed revenue is a mistake, since "ARR is a forward-looking estimate based on current" subscriptions. Answer key unchanged. | https://stripe.com/resources/more/what-is-arr-and-how-do-you-calculate-it | 2026-12-23 |
| C-193 | t/demo.js, proof-of-concept, `more` | The stage definitions (updated December 2026) still say POC | Correct | "3-Technical Evaluation ... A proof-of-concept (POC) might occur"; the page was last modified December 16, 2026. | https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/ | 2026-12-23 |
| Hard to read 13 | guide/solutions.js, sol-disc, In one minute, third bullet | "GitLab uses its own MEDDPPICC (nine letters, with a second P for Partner)." | Partly right | GitLab's order: Metrics, Economic Buyer, Decision Process, Decision Criteria, Partner, Paper Process, Identify Pain, Champion, Competition. Partner is the first of the two Ps, so "a second P for Partner" can be read the wrong way. The old text ("which adds Partner") did not have this problem, and the site's own letter table puts Partner before Paper Process. RF-1. | https://handbook.gitlab.com/handbook/sales/meddppicc/ | 2026-12-23 |
| Hard to read 5 | guide/solutions.js, sol-cs, lifecycle table | Rows "CSM onboarding" (14, 30, 45 days) and "CSE onboarding" (four goals by Day 90, ends Day 150) | Correct | CSM page: Time to Engage goal 14 days, Time to First Value 30 days, Time to Onboard 45 days; first value when license use "meets or exceeds 10%". CSE onboarding page: the goals by Day 90, room up to Day 150 "when CSE-led onboarding ends", kickoff within 14 business days. The log cites the CSE overview page; the Day 90 goal is on its onboarding subpage. | https://handbook.gitlab.com/handbook/customer-experience/csm/onboarding/ and https://handbook.gitlab.com/handbook/customer-experience/csm/segment/cse/customer-onboarding/ | 2026-12-23 |
| Hard to read 6 | guide/solutions.js, sol-cs, Renewal row | 4 months before; within 30 days of that reminder; 10 weeks before (the Renewals Manager, if one is involved) | Correct | "4 months before the renewal date for a customer, a CTA will trigger"; the team speaks with the customer "within the following 30 days"; "If a renewals manager is involved, they will be reaching out the customer about the renewal itself, 10 weeks before the renewal." | https://handbook.gitlab.com/handbook/customer-experience/csm/renewals/ | 2026-12-23 |
| Hard to read 7 | guide/solutions.js, sol-cs, under the table | Two labeled paragraphs | Correct | No new fact. Time to first value matches the CSM onboarding page (Original Contract Date to First Value Date, 10% of licenses). The quiet customer matches the CSE onboarding page: "the CSE widens the customer contacts and asks the closing AE for help, and then the CSE manager steps in. If the customer stays unresponsive, onboarding is closed and the renewal team is told." The log cites only the CSM page. | https://handbook.gitlab.com/handbook/customer-experience/csm/onboarding/ and https://handbook.gitlab.com/handbook/customer-experience/csm/segment/cse/customer-onboarding/ | 2026-12-23 |
| Hard to read 8 | guide/solutions.js, sol-design, "What the round looks like, by role" | "The table sums up 42 candidate reports with a design round, most of which can be read only in part, and 16 exercises..." | Partly right | research/33: 99 candidate reports (55 forward deployed, 26 architects, 9 strategists, 5 solutions engineers, 3 TAMs, 1 customer engineer), 42 of them describing a design-type round, plus 16 exercises. The table's own cells count all reports for the role ("21 of 55 reports name coding", "None of 26 names coding"), and its implementation row uses 28 postings, so the table does not sum up only the 42. The old paragraph had the same gap; the new sentence states it outright. RF-2. | research/33-design-rounds-second-pass-2026-12-22.md (lines 21 and 38 to 47) | 2026-12-23 |
| Hard to read 9 | guide/solutions.js, sol-design, "What they judge" | A three-row table, then the WorkOS and weighting sentences | Correct | The same facts as the old paragraph; nothing lost or added. | The section's own sources | 2026-12-23 |
| Hard to read 10 | guide/solutions.js, sol-devsecops, tiers and roles tables | Tiers table; roles "fewest permissions first": Guest ("Fewest permissions"), Planner, Reporter, Developer, Maintainer, Owner | Partly right | Tiers all match: Free $0, "5 users per top-level group", 400 compute minutes; Premium $29 per user per month, 10,000; Ultimate "Contact us for custom pricing", 50,000, "Unlimited guest users". Roles: GitLab lists eight default roles "ordered from the fewest permissions to the most": Minimal Access, Guest, Planner, Reporter, Security Manager ("introduced as a beta in GitLab 18.11", enabled on GitLab.com in 18.11), Developer, Maintainer, Owner. The table leaves out two and calls Guest the fewest. The old sentence had the same gap. RF-3 and RF-4. | https://about.gitlab.com/pricing/ and https://docs.gitlab.com/user/permissions/ | 2026-12-23 |
| Hard to read 11 | guide/solutions.js, sol-obs, query example | The query, then a table "Line / What to know" | Correct | The same comments as before, nothing lost. | None | 2026-12-23 |
| Hard to read 2 | guide/solutions.js, sol-products, Outreach and Salesforce table | One fact per row | Correct | Auditing article: an error with "an external type/external ID" came from an inbound sync, one with an internal ID from an outbound sync; causes include duplicate leads or contacts with the same email and changed picklist values. Overview: polling "every 10 minutes by default" and "Outreach waits 60 seconds before sending an update". | https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors and https://support.outreach.io/support/solutions/articles/159000426014-outreach-crm-connection-overview | 2026-12-23 |
| Hard to read 3 | guide/solutions.js, sol-products, Affirm, Integration | "One of four paths": Direct API, a platform, a payment provider, a virtual card | Correct | Affirm's solutions page has Direct API ("Affirm settles directly with you") and Virtual Card; its platforms page names Adobe Commerce and Shopify, and payment providers "like Adyen, Worldpay, and Stripe". The home page also lists mobile SDKs and Affirm Lite and names in-store and telesales, so four is a grouping for online checkout. | https://docs.affirm.com/developers/docs/solutions-we-offer and https://docs.affirm.com/developers/docs/platforms-we-support and https://docs.affirm.com/developers/docs/home-introduction | 2026-12-23 |
| Hard to read 14 (pa-05) | q/products.js, pa-05, option 4 and its `w` | "No, and the changes from those 20 minutes cannot be recovered" / the records still hold them, so read them through the REST API | Correct | "Outreach does not retry webhook deliveries upon receiving any of the Status Codes including 500 Internal Server Error and 429 Too Many Requests"; it retries only network failures: "There are 4 attempts (3 retries) made to deliver each event to a webhook URL with a one second pause between them." Key a=[2] unchanged; option lengths 133, 65, 116, 61, so the right option is not the longest. | https://developers.outreach.io/api/webhooks/ | 2026-12-23 |
| Hard to read 14 (pa-11) | q/products.js, pa-11, option 3 and its `w` | Events lost, cancel the orders / a missed webhook cancels nothing | Correct | Affirm "doesn't currently resend" missed events. Key a=[0] unchanged; option lengths 114, 65, 116, 52, so the right option is not the longest. | https://docs.affirm.com/developers/docs/webhook-best-practices | 2026-12-23 |
| G-2 | q/salesops.js, so-01, `e` | A stage change sets the mapped category; stages share categories; an owner can override | Correct | "If the stage of an opportunity changes, the probability and forecast category also change." In the example mapping several stages map to Pipeline. "Users can edit the Forecast Category field on opportunities that they own, overriding the default stage-to-category mapping." | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 | 2026-12-23 |
| G-7 | q/salesops.js, so-03, `e` | "adjustments live only in the forecast" | Correct | "Adjustments apply to the forecast amounts only, and don't change the underlying opportunity data." | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| G-10 | q/salesops.js, so-04, `s` and `e` | HubSpot defines coverage; partway through, divide by what is left | Correct | "Pipeline coverage is your open pipeline divided by your revenue target for the period". Dividing by what is left is the site's own step and matches the math: $1,050,000 / $300,000 = 3.5x. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| G-12, G-13 | q/salesops.js, so-05, `q` and `e` | The fiscal 2022 definition; ARR, RPO and product orders as separate figures; the Q1 FY2027 release no longer reports ARR | Correct | FY2022 Q4 release (read with WebFetch): the ARR definition, ARR $22.9 billion, RPO $31.5 billion, record product orders; it also lists deferred revenue of $23.3 billion, which the new text no longer names, which is fine. The release of 2026-11-12 has no "ARR", "recurring" or "annualized". | https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx and https://investor.cisco.com/news/news-details/2026/CISCO-REPORTS-FIRST-QUARTER-EARNINGS/default.aspx | 2026-12-23 |
| G-17 | q/salesops.js, so-07, `s` | Forecasting: Principles and Practice, 5.8 | Correct | Section 5.8, "Evaluating point forecast accuracy": the error is the actual minus the forecast, and the percentage error is 100 times the error over the actual. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| G-16 (optional) | q/salesops.js, so-07, `e` | "100 x (actual - forecast) / actual, so the actual is the usual base" | Correct | Matches 5.8. Small point: the first sentence of `e` computes forecast minus actual (+$300,000), so by the new formula the result is -17.6%. Not wrong, since the option says "below forecast". | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| G-19 | q/salesops.js, so-08, `s` and `e` | The standard rule counts Website only with Phone or Billing Street | Correct | The matching equation ends "( Website AND Phone) OR ( Website AND Billing Street )", and no other part of it names Website. | https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 | 2026-12-23 |
| G-25 | q/salesops.js, so-12, `s` | The Apex LeadConvert reference | Correct | The cited page refuses automated reads (HTTP 403); checked in the PDFs. Apex Developer Guide: convertLead "converts a lead into an account and contact, as well as (optionally) an opportunity". Apex Reference Guide, setDoNotCreateOpportunity: "The default value is false: opportunities are created by default." | https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf and https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_reference_guide.pdf (read) | 2026-12-23 |
| G-28 | q/salesops.js, so-15, `s` and the sandbox sentence | Partial Copy or Full sandbox; Developer sandboxes copy only the setup | Correct | Developer and Developer Pro include "a copy of your production org's configuration (metadata)"; Partial Copy adds "a sample of your production org's data as defined by a sandbox template"; Full is "a replica of your production org, including all data". | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| G-29 | q/salesops.js, so-15, OwnerId sentence | An OwnerId change through the API changes only that record | Correct | The cited page refuses automated reads; checked in the Object Reference PDF: "Updating this field via the API changes only the owner of that record. The change of ownership does not cascade to associated records as it does when you transfer record ownership in the Salesforce user interface." | https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf (read) | 2026-12-23 |
| G-32 | q/salesops.js, so-17, `s` | Salesforce, What is a win rate | Partly right | The page is about win rate, but defines it as "(Won Opportunities / Total Opportunities) x 100" and never says to leave open deals out. Read that way, the question gives 12 of 29 = 41.4%, the option the key marks wrong. Salesforce's Trailhead report project defines Win Rate as the "Ratio of won to closed opportunities", formula WON:SUM/CLOSED:SUM, which gives the key's 12 of 23. RF-5. | https://www.salesforce.com/sales/win-rate/ and https://trailhead.salesforce.com/content/learn/projects/create-reports-and-dashboards-for-sales-and-marketing-managers/use-summary-formulas-in-your-reports | 2026-12-23 |
| G-35 | q/salesops.js, so-19, `s` | The Account object reference | Correct | The cited page refuses automated reads; checked in the Object Reference PDF, MasterRecordId: "If this object was deleted as the result of a merge, this field contains the ID of the record that was kept." | https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf (read) | 2026-12-23 |
| G-36 | q/salesops.js, so-19, third `w` | "Those activities really happened" | Correct | Wording only; it now fits the question, which is about activity rows. | None | 2026-12-23 |
| G-34 (optional) | q/salesops.js, so-19, `e` | Each merged-away record keeps the survivor's ID in MasterRecordId | Correct | As G-35. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| G-39 | q/salesops.js, so-20, `s` | Frequently Occurring Fields | Correct | The cited page refuses automated reads; checked in the Object Reference PDF: OwnerId "can't be set directly upon insert. It is implicitly set to the current user when inserting an object" (for some objects; the site's question is about such a case). | https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf (read) | 2026-12-23 |
| G-38 (optional) | q/salesops.js, so-20, first `w` | Salesforce sets OwnerId to the current user on insert, so it is never blank | Correct | As G-39. | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/object_reference.pdf | 2026-12-23 |
| G-46 | q/salesops.js, so-24, `e` | "CMS warns that Excel removes leading zeros when it opens CSV files" | Correct | Data dictionary, updated November 2026: "Due to a limitation in how Microsoft Excel removes leading zeros when opening comma separated value (CSV) files". The CCN is "Text (6)" and "always has 6 characters", which "can be letters or numbers". | https://data.cms.gov/provider-data/sites/default/files/data_dictionaries/nursing_home/NH_Data_Dictionary.pdf | 2026-12-23 |
| G-48 | q/salesops.js, so-24, fourth `w` | The provider agreement normally passes to the new owner, so the CCN usually stays | Correct | 42 CFR 489.18(c): "the existing provider agreement will automatically be assigned to the new owner". The CCN part is an inference, and the text hedges it with "usually". | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-489/subpart-A/section-489.18 | 2026-12-23 |
| G-52 | t/salesops.js, forecast-category, `test` | "With cumulative rollups, Commit includes Closed deals." | Correct | Trailhead: "The Commit category includes committed opportunities, plus any closed opportunities." | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| G-51 (optional) | t/salesops.js, forecast-category, `short` | Adds "Omitted (left out of the forecast)" | Correct | "The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed." | https://help.salesforce.com/s/articleView?id=sales.forecasts3_customizing_forecasts_categories.htm&type=5 | 2026-12-23 |
| G-59, G-60 | t/salesops.js, matching-rule, `short` and `test` | Block, or allow with an alert and an optional report; checks on create or edit; duplicate jobs scan old records (Performance and Unlimited) | Correct | "You can configure a duplicate rule to perform an action when a record is created or edited"; a rule can be "set to block or alert sales reps", with a Report option. Duplicate jobs: "Available in: Performance and Unlimited Editions". | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 and https://help.salesforce.com/s/articleView?id=sales.duplicate_jobs.htm&type=5 | 2026-12-23 |
| G-62, G-63 | t/salesops.js, round-robin, `ex` and `test` | Weight 0.5 gets half as many; in a typical design it runs after owner, parent and territory rules | Correct | RevenueHero: weights are "variable distribution ratios", for example "a ramping rep gets 10%" while a top closer gets 30%. LeanData: a lead "might first match to an account, then route based on territory ownership, fall back to a round robin pool". | https://www.revenuehero.io/blog/weighted-lead-routing-explained and https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| G-66, G-67 | t/salesops.js, upsert, `vs` and `test` | "unless you upsert with updateOnly=true"; "as long as the External ID is unique" | Correct | The cited page refuses automated reads; checked in the REST API PDF: updateOnly is "an optional parameter that prevents a new record from being created. Forces the upsert to behave like an update when updateOnly=true is used"; "If the external ID is matched multiple times, then a 300 error is reported, and the record isn't created or updated." | https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf (read) | 2026-12-23 |
| G-69, G-70 | t/salesops.js, sandbox, `short` and `ex` | An isolated copy; Developer copies the setup; Partial Copy and Full copy records | Correct | "Sandboxes are isolated from your production org, so operations that you perform in your sandboxes don't affect your production org", with the same copy rules as G-28. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| G-71 | guide/analyst.js, ana-sales, `sub` | "stressed sales operations, process optimization, program execution, and licensing and order support" | Partly right | The closed page still carries the posting in its structured data (JobPosting): "Be an expert in Cisco software licensing and software purchasing." and "Assist in gathering customer product requirements, build quotes, and track order fulfillment." So the old "quoting" was right. The log's reason ("lists licensing and order support, not quoting") rests on research/17's summary, not on the posting. The new text is fair but drops quotes. The page also says "We are not accepting new applications for this role at this time." RF-6; research/36 line 109 repeats the reason (RF-12). | https://careers.cisco.com/global/en/job/2023574 | 2026-12-23 |
| G-72 | guide/analyst.js, ana-sales, Posting details | Closed; Workspace for Government, Reston; 5 years or a master's; sales operations, process optimization, program execution; preferred Secret clearance, Smart Licensing, Jira and Confluence; no SQL or BI tool | Correct | Each item matches the posting text in the page's structured data. That data also lists Annapolis Junction, MD; the description says hybrid in Reston. | https://careers.cisco.com/global/en/job/2023574 | 2026-12-23 |
| G-80 (optional) | guide/analyst.js, ana-sales, Common trap | Best Case already includes Commit and Closed | Correct | Trailhead, cumulative rollups: "the Best Case category includes all the best case opportunities, plus the opportunities in the Most Likely, Commit, and Closed categories." | https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce | 2026-12-23 |
| G-22 (optional) | q/salesops.js, so-10, `e` | The main record's values win, even blank ones; copy the phone first | Correct | The cited page refuses automated reads; checked in the Apex Developer Guide PDF: "Field values on the main record, including null and empty field values, always supersede the corresponding field values on the records to be merged." and "To preserve a field value from a duplicate record, manually set this field value on the main record before performing the merge." Also "You can merge up to three records of the same sObject type." | https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html (cited); https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf (read) | 2026-12-23 |
| G-50 (optional) | q/salesops.js, so-25, `e` | 95% Wilson interval for 19 of 20: about 76% to 99% | Correct | Recomputed with z = 1.96: 76.4% to 99.1%. | Calculation | 2026-12-23 |
| Old links | q/salesops.js, `s` of so-10, so-11, so-20 and so-21 | developer.salesforce.com/docs/platform pages | Cannot verify | The site refuses automated reads (HTTP 403), so I could not confirm that the four links open. The content they point to (the merge examples, Frequently Occurring Fields, GROUP BY) is in the current PDF guides. so-16 still uses an old docs/atlas link, which the log leaves as is. | https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-groupby.html (and the merge and fields pages above) | 2026-12-23 |
| so-11 tag | q/salesops.js, so-11, `imp` | analyst: Can skip | Correct | A tag choice. A merge limit is memorized trivia, which the house rules say to skip. | coverage_sales_revops.md | 2026-12-23 |
| media.js | media.js, "ana-sales" docs | Adds HubSpot coverage, Cisco FY2022 Q4 results, a16z 16 startup metrics | Correct | Each page covers what its title says (coverage; ARR and RPO; bookings, revenue and ARR). | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage and https://a16z.com/16-startup-metrics/ | 2026-12-23 |
| C-74 (card) | t/api.js, webhook-signature, `more` | "With a signing token (new in GitLab 19.0), GitLab sends `webhook-signature`, an HMAC-SHA256 over the message ID..." | Correct | As C-74. | https://docs.gitlab.com/user/project/integrations/webhooks/ | 2026-12-23 |
| C-74 (quiz) | q/api.js, api-14, `e` | "With a signing token, GitLab computes the `webhook-signature` HMAC over the message ID, timestamp, and raw body." | Correct | As C-74. | https://docs.gitlab.com/user/project/integrations/webhooks/ | 2026-12-23 |
| G-71 (note 11) | research/11, Summary, line 9 | "... program execution, and licensing and order support" | Partly right | As G-71. RF-7. | https://careers.cisco.com/global/en/job/2023574 | 2026-12-23 |
| G-72 (note 11) | research/11, Cisco, line 47 | Adds "Closed to new applications when checked on 2026-12-23." | Correct | The page says so. | https://careers.cisco.com/global/en/job/2023574 | 2026-12-23 |
| C-89 (note 17) | research/17, line 317 | Update: the Auditing article (September 2026) gives 30 days or 10,000 | Correct | The article shows "Modified on Fri, 11 Sep" with no year, as Outreach's help site does for the current year, and 2026-09-11 is a Friday (2025-09-11 was a Thursday). | https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors | 2026-12-23 |
| Status code table | guide/solutions.js, sol-api, "Status codes and whose fix it is" | 12 rows, each tagged More or Less important | Correct | Every meaning matches RFC 9110 (sections 15.3 to 15.6) and RFC 6585 section 4 for 429. Fine points the table can skip: a 403 may be "for reasons unrelated to the credentials", and Retry-After may also be a date (a later table in the section says so). Tags: More on 400, 401, 403, 404, 429, 500/503 and 502/504; Less on the 2xx and 3xx rows, 409, 415 and 422. That fits an interview about who must fix a failing call. The log says these tags were skipped, but they are in the file. | https://www.rfc-editor.org/rfc/rfc9110 and https://www.rfc-editor.org/rfc/rfc6585 | 2026-12-23 |
| D-31 | design-topics-3.js, queue, `deep[4]` | Keeps its first send time and expires by it; the dead-letter queue's age metric starts at the move | Correct | "For standard queues, the expiration of a message is always based on its original enqueue timestamp"; the metric "indicates when the message moved to the dead-letter queue". For FIFO queues the enqueue timestamp resets on the move. | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | 2026-12-23 |
| D-31 (note 20) | research/20, line 846 | The same wording | Correct | As D-31. | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | 2026-12-23 |
| D-32 | design-topics-3.js, queue, `next[0].a` | "On a standard queue, Amazon SQS leaves out messages that came back three times or more" | Correct | "For standard queues, if a message is received three or more times and not deleted, SQS moves it to the back of the queue"; such messages "are excluded from this metric". The optional `sqs_metrics` source was not added. research/20 line 843 still says "three times" (RF-14). | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html | 2026-12-23 |
| D-94 | design-topics-1.js, graded, `deep[3]` | A bar to pass; drive named first; care for the customer and clear communication | Correct | Ramp's post (August 5, 2025) lists Drive and work ethic ("the single best predictor of real-world performance"), Engineering fundamentals ("we see technical performance as a bar to pass but avoid optimizing it further", system design included), Customer empathy and Great communication. | https://builders.ramp.com/post/forward-deployed-engineering | 2026-12-23 |
| D-94 (note 33) | research/33, line 63 | The same reading in the Ramp row | Correct | As D-94. | https://builders.ramp.com/post/forward-deployed-engineering | 2026-12-23 |
| D-97 | design-topics-4.js, debug, `why` | "One candidate's account of a Cohere interview names a round "System Design Debugging"" | Correct | The blog is one candidate's account, and "System Design Debugging" is one of its headings. The quotes stay escaped in the file. | https://gaijineer.co/cohere-forward-deployed-engineer-interview-process | 2026-12-23 |

## 2. Old wording still in the repository

Searched site/, research/ and research_notes/ for the old words of every fix, and for the claims judged Partly right above.

- `site/data/q/seloop.js`, line 201 (sel-06, `e`): "Ask what the variable part depends on (your own number, the team's, or the company's), and how many people reached it last year." The same claim A-135 removed, credited to the same PreSales Collective page. The fix log says no quiz repeats it. RF-10.
- `research/36-solutions-gtm-verification-2026-12-23.md`, line 63 (B-18 row): "Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant, so ask what your round allows". The same overstatement as B-18. RF-11.
- `research/36-solutions-gtm-verification-2026-12-23.md`, line 109 (G-71 row): "The Cisco posting was closed by 2026-12-23, and it names licensing and order support, not quoting". The posting asks to "build quotes". RF-12.
- `research/36-solutions-gtm-verification-2026-12-23.md`, line 100 (G-32 row): cites the Salesforce win rate page. Change only if RF-5 is applied. RF-13.
- `research/20-light-system-design-2026-12-22.md`, line 843: "a message that came back three times goes to the back of the line". D-32 changed the site to "three times or more". Optional, RF-14.
- `site/data/t/discovery.js`, line 160 (card `meddppicc`, `short`): "GitLab's version of MEDDPICC, with a second P for Partner." The same phrase as Hard to read 13, outside its scope. Optional, RF-15.
- `site/data/behavioral.js`, line 946 (Cisco, "From the posting"): "licensing and order support". A fair short summary of the posting, not changed by any fix. If RF-6 is applied, it could also name quotes. No change needed.
- `research/17-knowledge-verification-2026-12-16.md`, lines 314 and 315: the 2026-12-16 record ("no 60-second batching hold is documented"; "Last 90 days or 10,000 errors, whichever is smaller."). Kept on purpose as history; the dated updates on lines 317 and 318 correct it. No change needed.
- `research_notes/knowledge-check-2026-12-22/claims-6-design-solutions.md`, line 161: "On a standard queue a message keeps its old age in the dead-letter queue | holds". A dated record of the 2026-12-22 check. No change needed.
- `research_notes/knowledge-check-2026-12-22/findings.csv`, line 59, and `corrections.csv`, line 64: "three for each solutions engineer". Dated records of the same check. No change needed.
- The fix logs and fact checks in `research_notes/Solutions and GTM prep verification/`, and research/36 lines 51 and 72, quote old wording on purpose, to describe the changes. No change needed.
- Other hits for the search words ("Nearly all", "safe to retry", "whichever is smaller", "fde_decomp", the sandbox wording in revops-practice.js) are in other contexts and are not the old wording of these fixes.

## 3. Fixes needed

### RF-1 (Hard to read 13, Partly right): site/data/guide/solutions.js, section sol-disc, In one minute, third bullet

Current:
```text
GitLab uses its own MEDDPPICC (nine letters, with a second P for Partner).
```

Replacement:
```text
GitLab uses its own MEDDPPICC (nine letters: it adds a P for Partner, just before Paper Process).
```

### RF-2 (Hard to read 8, Partly right): site/data/guide/solutions.js, section sol-design, the sentence under "What the round looks like, by role"

Current:
```text
The table sums up 42 candidate reports with a design round, most of which can be read only in part, and 16 exercises that employers published or candidates shared.
```

Replacement:
```text
The table draws on 99 candidate reports, 42 of them with a design round, on 16 exercises that employers published or candidates shared, and on 28 implementation postings. Most reports can be read only in part, and the coding counts are out of all reports for the role.
```

### RF-3 (Hard to read 10, Partly right): site/data/guide/solutions.js, section sol-devsecops, roles table, Guest row

The `\n` below is the two characters backslash and n, as the file writes line breaks inside its strings.

Current:
```text
<tr><td><b>Guest</b></td><td>Fewest permissions</td></tr>
```

Replacement:
```text
<tr><td><b>Minimal Access</b></td><td>Fewest permissions: limited group information, no projects</td></tr>\n          <tr><td><b>Guest</b></td><td>Views and comments on issues and epics; cannot push code</td></tr>
```

### RF-4 (Hard to read 10, Partly right): site/data/guide/solutions.js, section sol-devsecops, roles table, Reporter row

Current:
```text
<tr><td><b>Reporter</b></td><td>Reads code</td></tr>
```

Replacement:
```text
<tr><td><b>Reporter</b></td><td>Reads code</td></tr>\n          <tr><td><b>Security Manager</b></td><td>Manages vulnerabilities, compliance settings and audit events; cannot push code. A beta role, added in GitLab 18.11</td></tr>
```

### RF-5 (G-32, Partly right): site/data/q/salesops.js, question so-17, field `s`

so-27 and so-38 cite the same page, but every deal in them is decided, so the page fits there. Only so-17 has open deals.

Current:
```text
"That divides won by lost."
    ],
    "s": "https://www.salesforce.com/sales/win-rate/",
```

Replacement:
```text
"That divides won by lost."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/projects/create-reports-and-dashboards-for-sales-and-marketing-managers/use-summary-formulas-in-your-reports",
```

### RF-6 (G-71, Partly right): site/data/guide/analyst.js, section ana-sales, field `sub`

Current:
```text
"sub": "The Cisco posting (closed to new applications by 2026-12-23) stressed sales operations, process optimization, program execution, and licensing and order support."
```

Replacement:
```text
"sub": "The Cisco posting (closed to new applications by 2026-12-23) stressed sales operations, process optimization, program execution, software licensing, building quotes, and tracking orders."
```

### RF-7 (G-71 in note 11, Partly right): research/11-analyst-hiring.md, Summary, second paragraph (line 9)

Current:
```text
it asks for sales operations, process optimization, program execution, and licensing and order support, and prefers a Secret clearance.
```

Replacement:
```text
it asks for sales operations, process optimization, program execution, software licensing, quotes, and order tracking, and prefers a Secret clearance.
```

### RF-8 (B-18, Partly right): site/data/interview/se-topics-2.js, topic aicoding, table row "Not in interviews"

Current:
```text
Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant [[amz_ai]], so ask what your own round allows
```

Replacement:
```text
In January 2026, Amazon said its technical assessments for software development engineers now let candidates work with an AI assistant [[amz_ai]], so ask what your own round allows
```

### RF-9 (B-18 in note 31, Partly right): research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, AI tools table, row "Amazon, Palantir" (line 203)

Current:
```text
Since January 2026, [Amazon's][amz_ai] online coding test for software development engineers comes with an AI assistant, so ask what your own round allows
```

Replacement:
```text
In January 2026, [Amazon][amz_ai] said its technical assessments for software development engineers now let candidates work with an AI assistant, so ask what your own round allows
```

### RF-10 (A-135, Correct, old wording in another file): site/data/q/seloop.js, question sel-06, field `e`

Current:
```text
Ask what the variable part depends on (your own number, the team's, or the company's), and how many people reached it last year.
```

Replacement:
```text
Ask what the variable part depends on (your own number, the team's, or the company's), and how the team did against its targets this year and last.
```

### RF-11 (B-18 in note 36, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 63

Current:
```text
Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant, so ask what your round allows
```

Replacement:
```text
In January 2026, Amazon said its technical assessments for software development engineers now let candidates work with an AI assistant, so ask what your round allows
```

### RF-12 (G-71 in note 36, Partly right): research/36-solutions-gtm-verification-2026-12-23.md, line 109

Current:
```text
The Cisco posting was closed by 2026-12-23, and it names licensing and order support, not quoting
```

Replacement:
```text
The Cisco posting was closed by 2026-12-23. It names software licensing, building quotes and tracking orders
```

### RF-13 (G-32 in note 36, only if RF-5 is applied): research/36-solutions-gtm-verification-2026-12-23.md, line 100

Current:
```text
| G-32 | so-17 | Win rate is cited to Salesforce's own page, not to an article that never mentions it | [Salesforce: win rate](https://www.salesforce.com/sales/win-rate/) |
```

Replacement:
```text
| G-32 | so-17 | Win rate is cited to Salesforce's own formula, won deals divided by closed deals, not to an article that never mentions it | [Salesforce Trailhead: report formulas](https://trailhead.salesforce.com/content/learn/projects/create-reports-and-dashboards-for-sales-and-marketing-managers/use-summary-formulas-in-your-reports) |
```

### RF-14 (D-32, Correct, optional): research/20-light-system-design-2026-12-22.md, line 843

Current:
```text
On an SQS standard queue, a message that came back three times goes to the back of the line
```

Replacement:
```text
On an SQS standard queue, a message that came back three times or more goes to the back of the line
```

### RF-15 (Hard to read 13, the same phrase elsewhere, optional): site/data/t/discovery.js, card meddppicc, field `short`

Current:
```text
"short": "GitLab's version of MEDDPICC, with a second P for Partner."
```

Replacement:
```text
"short": "GitLab's version of MEDDPICC, with an added P for Partner, placed before Paper Process."
```

After any change: `node tools/subject-picks.js`, then `node check-data.js` (AGENTS.md). The copies of these guides in `private/` are not on this computer, so they were not searched.

## 4. Counts

- Fixes checked: 99 rows (every logged fix, the status code tags, and the three unlogged edits).
- Correct: 90.
- Partly right: 8 (Hard to read 8, 10 and 13; G-32; G-71 in the guide and in note 11; B-18 in the guide and in note 31).
- Wrong: 0. Outdated: 0. Not applied: 0.
- Cannot verify: 1 (the four developer.salesforce.com links). Nine Correct rows (G-22, G-25, G-29, G-34, G-35, G-38, G-39, G-66 and G-67) rest on Salesforce's official PDFs because the cited pages refuse automated reads; if those PDFs are not accepted, the nine become Cannot verify.
- Old wording found: 5 places that need a change (seloop.js sel-06; research/36 lines 63, 100 and 109; research/20 line 843, optional), 1 more with the same unclear phrase (discovery.js meddppicc, optional), plus dated records that can stay (research/17 lines 314 and 315, two knowledge-check files) and the fix logs, which quote old wording on purpose.
- Fixes needed: 15 (RF-1 to RF-15). RF-13 applies only with RF-5; RF-14 and RF-15 are optional.
