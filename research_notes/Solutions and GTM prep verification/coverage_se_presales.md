# What interviews test for presales and partner technical roles, and how the site covers them (2026-12-23)

> **Later the same day (2026-12-23):** [research note 45](../../research/45-question-bank-solutions-gtm-2026-12-23.md) scored 417 questions reported from 2024 to 2026 against the site and changed some tags recorded here: `rfp`, `upset`, `fit` and `change` went from Can skip to Less important, and `teach`, `assessment`, `learning` and `aicoding` from Less to More important. Where this file and note 45 differ, use note 45 and the site.

Scope: Solutions Engineer and Sales Engineer, Junior or Associate Sales Engineer, Presales Consultant, Partner Solutions Architect, Solutions Engineering Analyst and GTM Engineer. Priority examples are the owner's own employers in this family: Dataiku, Backblaze, Talkdesk, Shopify, Appspace, YipitData, Dune, Adaption, Wildix and SAI360.

How the evidence was gathered, and how far to trust it:

- **Employer-printed steps.** I read the public job boards (Ashby, Greenhouse and Lever APIs, no sign-in) of about 300 tech companies on 2026-12-23 and kept 1,251 postings with presales or partner titles. Only a few print their interview steps: 6 of 104 employers with solutions or sales engineer titles (Attio, Databricks, Deepgram, Fivetran, Socket, Veeva), 3 of 20 with GTM Engineer titles below director level (lemlist, Lumana, Secfix), and 2 of 24 with partner titles (Databricks, Glean). I added the 22 jobs with printed steps from [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) (its table `research_notes/se-fde-interviews-2026-12-22/steps.tsv`), five GTM Engineer postings on the Y Combinator job board that I opened, the owner's saved postings in `career-data/jds/`, and the application forms read for the owner's drafts in `career-data/application-drafts/`.
- **Candidate reports.** Glassdoor returned HTTP 403 on every page, and jointaro returned HTTP 429, so neither could be opened. What they say comes only from search-result excerpts. I could not tie each excerpt to one review, so I count those by **employer** (does any report for this employer name the round), never by report. Blind threads could be opened, but most are from 2019 to 2022. Reddit gave no results. The 76 Aced reports (24 for solutions architects) counted in note 31 are reused, not re-read.
- **The hiring side.** A survey of 103 presales managers ([Bright Dynamics PDF](https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf), mostly late 2022; numbers as read in note 31), its write-up on [PreSales Collective](https://www.presalescollective.com/content/inside-the-presales-hiring-process) (July 2023), Clay's guide to hiring GTM engineers (April 2026), and a few recruiter and vendor pages.
- Every count is a lower limit. Postings often write only "technical interview", and the later rounds of most candidate reports cannot be read.
- No leaked or copied interview questions were looked for or used. Question themes from reports are described in general terms only. No candidate's take-home is linked.

## 1. Solutions Engineer and Sales Engineer (direct, mid-level)

### Takeaway
The loop goes from talking to doing: recruiter, hiring manager, a technical talk, then a demo or a presentation to a panel, and often a founder or senior leader. A demo or presentation is printed in 13 of 20 presales jobs and named for all 7 large employers whose candidate reports I could see. Live coding is rare (3 of 20), with Databricks the big exception.

### Cited Findings

The 20 printed loops are the 18 presales rows of note 31's table (Databricks, Attio, Deepgram, Gigaton, Parloa, an agency's AI infrastructure architect, GrowthBook, SuperTokens, Backblaze, Donorbox, Engine by Starling, Mistral, Mercura, Finto, SalesJack, Terminal, Sourcegraph, GitLab) plus two new ones: [Socket](https://jobs.ashbyhq.com/socket/f09edeac-1ae3-448d-b56e-55e7f608fb9b) (4 postings) and [Wildix](https://wildix.bamboohr.com/careers/378). Post-sale and implementation rows (Fivetran, Roboflow, Agave, one agency job) are left out. The 7 large employers with candidate reports in search excerpts are Datadog, Snowflake, MongoDB, HashiCorp, Salesforce, Google Cloud and Dataiku.

| Item | n of N | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Recruiter or talent screen | 14 of 20 printed. The other 6 start with a founder (4), with a functional interview (1), or print one round only (1) | 30 minutes: background, pay, location, dates, why this company | Motivation and logistics | [GitLab](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/), [Attio](https://jobs.ashbyhq.com/attio/eef50b66-c092-4018-bff5-08b81889a4f4), [Snowflake sales page](https://careers.snowflake.com/us/en/sales-team) (30 min for AEs) |
| Hiring manager | 11 of 20 printed. 95% of 103 managers use it | 30 to 60 minutes on past work and why this job | Managers weight motivation 9.3 of 10 and hard skills 6.1. 53% call this talk a strong signal, more than any other step | [survey](https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf), [PreSales Collective](https://www.presalescollective.com/content/inside-the-presales-hiring-process) |
| Technical talk or peer interview, no code | 12 of 20 printed. Named for 5 of 7 large employers in reports (Datadog technical assessment, Snowflake SQL-heavy round, MongoDB technical round, a HashiCorp technical interview in a 2022 Blind post, Google role-related knowledge) | 45 to 60 minutes. Attio: a 45-minute technical case. Backblaze: a principal architect | Explaining clearly, depth when pressed | [Backblaze](https://job-boards.greenhouse.io/backblaze/jobs/5456407008), [Snowflake reports](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW97862067.htm), [Google CE reports](https://www.glassdoor.co.in/Interview/Google-Cloud-Interview-E3162960-RVW87632649.htm) |
| Demo or presentation to a panel | 13 of 20 printed (a product demo in 6, other presentations in 7). Named for 7 of 7 large employers in reports. 81% of managers use a demo, 82% a panel | 20 to 45 minutes of demo or slides, then 15 to 45 minutes of questions. GitLab: 10 to 15 of discovery, 20 to 30 of demo, 15 to 20 of discussion. Salesforce: a case sent ahead, 30 to 45 minutes to executives who play the customer (prep guide and a 2025 report). HashiCorp: build a demo with their tools plus slides. Datadog (Blind, 2022): pitch a technology or a past project | GitLab: preparation, discovery, value, engagement, industry fit, demo effectiveness, remote presence. An apparent HashiCorp employee on Blind (2022): demo ability, objection handling, switching between technical and executive language, handling what you cannot answer. A Datadog commenter: engagement over technical depth | [GitLab panel](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/), [Blind HashiCorp](https://www.teamblind.com/post/solutions-engineer-technical-interview-at-hashicorp-derawkoo), [Blind Datadog](https://www.teamblind.com/post/datadog-sales-engineer-interview-presentation-pdjsqkv5), [Salesforce prep guide](https://prepfully.com/interview-guides/salesforce-solution-engineer), [Salesforce reports](https://www.glassdoor.com/Interview/Salesforce-Interview-RVW64630934.htm), [HashiCorp reports](https://www.glassdoor.ca/Interview/HashiCorp-Interview-E1359860-RVW68176942.htm) |
| Mock discovery, or a buyer played by the panel | 4 of 20 printed name discovery or a customer scenario (GitLab, Sourcegraph, Deepgram, SalesJack). Executive personas named for 3 of 7 large employers (Salesforce, Dataiku, HashiCorp). 42% of managers use a separate discovery exercise | Mostly inside the demo round, before any screen is shown. Sourcegraph builds it from account-team notes | Questions before the demo, and a demo that follows the answers. A 2026 scorecard turns people down for weak discovery alone | [Sourcegraph](https://app.notion.com/p/sourcegraph/Technical-Success-interview-process-902069565e1147b89ac98054179eb676), [Deepgram](https://jobs.ashbyhq.com/Deepgram/d28f0a61-4a59-4817-b101-3457077b01b7), [scorecard](https://leadingpresales.com/blog/presales-hiring-scorecard) |
| Objection handling | 0 of 20 print it as a round. Graded inside the demo at HashiCorp, Dataiku and Salesforce (reports and guides). Managers rate it 8.55 of 10 in the job | Panel members raise price, integration and competitor worries | Calm, specific, honest answers | [Dataiku guide](https://dataford.io/interview-guides/dataiku/solutions-engineer), [Blind HashiCorp](https://www.teamblind.com/post/solutions-engineer-technical-interview-at-hashicorp-derawkoo) |
| Case, live or prepared | 7 of 20 printed (Attio, Deepgram, Gigaton, Parloa, the agency job, SalesJack, Terminal) | 45 minutes live, up to 72 hours to prepare plus a 60-minute presentation (Terminal) | Getting from a problem to a plan | note 31 table |
| Take-home | 5 of 20 printed (Parloa, Donorbox, Mistral, Mercura, Terminal). For 1 of 7 large employers in reports (Datadog, open book) | Work at home, then a presentation or panel | The defense in the call | [Datadog reports](https://www.glassdoor.com/Interview/Datadog-Interview-E762009-RVW77160862.htm) |
| Design or whiteboard | 6 of 20 printed (Databricks, Deepgram, Engine, Mistral, Finto, SalesJack). 5 of 24 architect reports (note 31) | About 60 minutes. Engine: 90 with a small presentation | Trade-offs tied to the customer's limits | [Databricks](https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002) |
| Live coding or SQL | 3 of 20 printed (Databricks, Finto, SalesJack). 0 of 24 architect reports. 1 of 7 large employers in reports (MongoDB, one 2026 report with a coding task) | Databricks prints "Live Coding Assessment" in most of its 67 postings with steps. 9 of the 67, all in Tokyo, name a "vibe coding" interview instead | Working code on data problems | [Databricks Tokyo posting](https://databricks.com/company/careers/open-positions/job?gh_jid=8813844002), [MongoDB reports](https://www.glassdoor.com/Interview/MongoDB-Interview-E433703-RVW60949316.htm) |
| Founder, executive or senior leader | 11 of 20 printed. 89% of managers. For 3 of 7 large employers in reports (MongoDB SA director and sales executive, Dataiku global director, Datadog director), and Snowflake reports add a talk with an account executive | 30 minutes, usually last. First at small companies | Would they send you to their best customer | [survey](https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf) |
| Panel or team interviews | 12 of 20 printed. 82% of managers. Peers 79% | 2 to 5 people, often with an account executive. Socket meets its sales team | Interpersonal skill and technical depth | [Socket](https://jobs.ashbyhq.com/socket/f368c67e-109e-4608-a780-90812432bb47) |
| Behavioral stories, values round | Values or culture as a round: 5 of 20 printed (Gigaton, GrowthBook, Mistral, Terminal, Wildix). STAR questions named for 3 of 7 large employers (HashiCorp, Google, Snowflake) | 30 minutes, or questions inside other rounds | GitLab rates each story for a measured result and rates values on every scorecard | [Wildix](https://wildix.bamboohr.com/careers/378), [note 12](../../research/12-solutions-engineer-hiring.md) |
| References | 7 of 20 printed. 60% of managers check formal references, 67% call people the candidate did not name | After the final round | Whether the story holds | [survey](https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf) |
| A proof of concept or technical win from your past | 2 of 20 printed (Backblaze: a proof of concept with a result the customer did not hope for; Deepgram: a past win with success criteria and trade-offs) | Walkthrough inside a talk | Success criteria, trade-offs, outcome, how bad news was told | [Backblaze](https://job-boards.greenhouse.io/backblaze/jobs/5456407008), [Deepgram](https://jobs.ashbyhq.com/Deepgram/d28f0a61-4a59-4817-b101-3457077b01b7) |
| AI exercise or discussion | Glean prints it in all 12 of its solutions postings | Brief | How you design and use AI | [Glean](https://job-boards.greenhouse.io/gleanwork/jobs/4549192005) |
| Work trial | 1 of 20 printed (Finto) | Build and ship a feature with the team | | note 31 table |
| Online or personality test | 0 of 20 printed. AWS architects: 10 of 24 reports (7 at Amazon or AWS). Just under 20% of managers use a personality or a thinking test | Before the first call | | [AWS](https://aws.amazon.com/careers/how-we-hire/) |

What the large employers publish themselves:

| Employer | What its own pages print for this family |
|---|---|
| GitLab | Recruiter 30, manager 60, peer 60, panel with discovery and demo (60 or 90 on two pages), director sometimes. The panel guide lists what is graded ([guide](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/)) |
| Databricks | Recruiter, manager, design and architecture, live coding, "Build, Demo, Pitch!" presentation, references, in 67 of 196 postings read ([posting](https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002)) |
| Datadog | Six general steps: screen, face-to-face rounds or panels (one in person), a take-home for some roles, an executive for some roles. Misuse or hidden use of AI tools may disqualify ([page](https://careers.datadoghq.com/candidate-experience/)) |
| Snowflake | Only engineering and account executive processes. The AE loop has a mock discovery deck for commercial roles, a meeting with a solutions engineering manager for some enterprise roles, and a 20-minute standard assessment ([sales page](https://careers.snowflake.com/us/en/sales-team), [engineering page](https://careers.snowflake.com/us/en/gethired)) |
| AWS | Online assessment for some roles, phone interviews, final interviews on the Leadership Principles ([page](https://aws.amazon.com/careers/how-we-hire/)) |
| MongoDB, HashiCorp, Salesforce, Google Cloud | No page found that prints the steps for these roles. Reports only (see the table) |

Candidate reports by employer, from search excerpts:

- **Datadog:** recruiter and manager screens, a technical assessment, a demo or presentation, often a panel and a director; one open-book take-home; one in-office day with a demo ([excerpts](https://www.glassdoor.com/Interview/Datadog-Interview-E762009-RVW77160862.htm)). A 2022 Blind poster's final round was a pitch of a technology or a past project, with no coding ([Blind](https://www.teamblind.com/post/datadog-sales-engineer-interview-presentation-pdjsqkv5)).
- **Snowflake:** manager, a technical round heavy on SQL and databases, an account executive, then a final panel or mock presentation; one process took two months ([excerpts](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW97862067.htm)).
- **MongoDB (solutions architect):** a 2024 report lists HR, manager, technical, a demo of a known product, an SA director, a sales executive and a final challenge, four weeks in all. A 2026 report from Zurich names a coding task, solution design and databases ([excerpts](https://www.glassdoor.com/Interview/MongoDB-Interview-E433703-RVW60949316.htm)).
- **HashiCorp:** a presentation round where you build a demo with its tools and slides, a scenario panel, STAR questions; four weeks to two months ([excerpts](https://www.glassdoor.ca/Interview/HashiCorp-Interview-E1359860-RVW68176942.htm)).
- **Salesforce:** a case about two weeks ahead and a 30 to 45 minute demo to an executive panel ([prep guide, August 2024](https://prepfully.com/interview-guides/salesforce-solution-engineer)); a 2025 report describes executives with different worries and a 40-minute demo ([excerpts](https://www.glassdoor.com/Interview/Salesforce-Interview-RVW64630934.htm)). A [Salesforce blog article](https://www.salesforce.com/blog/sales/what-is-a-sales-engineer/) (May 2024, note 31) says the usual last round is 30 to 45 minutes of slides and demo with the sales leader as the customer.
- **Google Cloud customer engineer:** general cognitive ability, role-related knowledge, and Googleyness and leadership, plus a presentation or live demo in some reports; Glassdoor's average is 39 days from 5 reports ([guide](https://igotanoffer.com/en/advice/google-cloud-interview-questions), [excerpts](https://www.glassdoor.co.in/Interview/Google-Cloud-Interview-E3162960-RVW87632649.htm)).
- **Dataiku:** a recruiter, a manager, a prepared exercise (for sales engineers a role-play demo to a two-person panel), then a leadership or culture round, in 4 report snippets from 2021 to May 2026 ([note 12](../../research/12-solutions-engineer-hiring.md)). A prep site calls the role-play the most important part and describes a skeptical client ([Dataford](https://dataford.io/interview-guides/dataiku/solutions-engineer)). Dataiku itself prints no steps ([posting](https://job-boards.greenhouse.io/dataiku/jobs/6275323004)). The Bravado summary cited in `career-data/reports/004-dataiku-2026-12-15.md` (HR screen, manager and peer, a second-level manager with a demo, a global director) could not be opened again (DNS failure).
- **Backblaze, Wildix, Dune (owner's employers):** Backblaze prints four talks and the proof-of-concept question ([posting](https://job-boards.greenhouse.io/backblaze/jobs/5456407008)). Wildix prints a talent screen, a technical and role-specific interview with the manager, and a final talk with leadership or other teams about values and mission ([posting](https://wildix.bamboohr.com/careers/378)). Dune prints no steps; its form asks why Dune, and the job asks for SQL, Python and APIs ([posting](https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5)). One Dune software engineer report (October 2024) had four calls with engineers and founders and no recruiter ([excerpt](https://www.glassdoor.com/Interview/Dune-Analytics-Interview-E6746061-RVW92252915.htm)).

Whole-process length: the middle of 59 reports was 21 days (note 31). Datadog enterprise sales engineers average 26 days on Glassdoor (excerpt), Google customer engineers 39 days, HashiCorp reports four weeks to two months.

### Inferences
- For a direct SE job, the demo or presentation round is the one to practice most: it is the most widely printed active round and the one reports name for every large employer.
- Discovery is rarely its own round but is graded inside the demo, so practicing a demo without the first 10 minutes of questions misses what panels score.
- SQL and live coding matter at data platforms (Databricks, Snowflake, MongoDB) and at a few startups. Elsewhere a technical talk is the norm.

### Gaps
- Glassdoor and jointaro could not be opened, so report counts are by employer, from excerpts, and cannot be split by year or outcome.
- No official SE loop page was found for MongoDB, HashiCorp (now part of IBM), Salesforce or Google Cloud.
- How the panels weight each part is published only by GitLab (as a list, without weights).

## 2. Junior or Associate Sales Engineer: what is lighter or different

### Takeaway
The demo or case presentation to a panel stays. What is lighter: no coding or design round was reported, questions center on motivation and learning, and both employers with reports give candidates a current SE to help them prepare. Postings print almost nothing: 0 of 5 junior employers in the board pull print their steps.

### Cited Findings

| Item | n of N | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Printed steps in junior postings | 0 of 5 employers (Talkdesk, Appspace, MongoDB Associate Solutions Architect, Commvault Associate Sales Engineer, Rubrik sales engineering intern) | Talkdesk's careers page gives general steps: recruiter, manager and team, then a "Challenge/Panel" in many roles | | [Talkdesk hiring process](https://careers.talkdesk.com/hiring-process) |
| Recruiter screen | 2 of 2 employers with reports (Talkdesk, Salesforce) | Phone. Why SE, what an SE does, how you would present to a non-technical audience | Understanding of the job, motivation | [Salesforce Associate SE reports](https://www.glassdoor.com/Interview/Salesforce-Associate-Solutions-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,39.htm) |
| Hiring manager | 2 of 2 | About an hour on background and resume (Salesforce) | | same |
| Second manager or director | 1 of 2 (Talkdesk: phone, manager, director, panel) | | | [Talkdesk excerpts](https://www.glassdoor.ca/Interview/Talkdesk-Interview-E999845-RVW79512374.htm) |
| Panel demo or case presentation | 2 of 2 | Talkdesk: set up a Talkdesk instance and demo it to a made-up client's pains; one report describes a 90-minute case with a presentation and a custom demo. Salesforce: behavioral interview, then a demo or presentation to a panel, then questions | Presentation skill, tying the demo to the client's pain | same, and [Salesforce prep guide](https://prepfully.com/interview-guides/salesforce-solution-engineer) |
| A current SE assigned to help you prepare, with a dry run | 2 of 2 (Talkdesk gave a partner in the role; Salesforce a mentor and a dry run with feedback) | One or two calls before the panel | Taking feedback well. The 2026 scorecard in note 31 calls coachability the best single predictor | excerpts above, [scorecard](https://leadingpresales.com/blog/presales-hiring-scorecard) |
| Technical round, design or coding | 0 of 2 reported | | | |
| Questions about learning fast | 1 of 2 (Salesforce: learning something just before a meeting) | Behavioral | | Salesforce excerpts |
| Screeners on the form | Appspace: yes or no on researching unfamiliar software alone, explaining technical ideas to customers, and at least one year of experience. Talkdesk: consent to record and transcribe interviews with BrightHire | At application | | `career-data/application-drafts/038-appspace-2026-12-18.md`, `023-talkdesk-2026-12-17.md`, [Appspace posting](https://job-boards.greenhouse.io/appspace/jobs/6268604004) |

- Talkdesk's associate role supports the solutions engineering team and works with account executives on discovery, demos and technical documentation ([posting](https://job-boards.greenhouse.io/talkdesk2/jobs/8249947)). Reports put the process at four weeks to more than two months, and one reviewer called it long for the pay (excerpts above).
- GitLab's associate level of a customer success engineer needs only familiarity with the use cases, where the regular level needs experience ([note 12](../../research/12-solutions-engineer-hiring.md)).

### Inferences
- A junior candidate is judged on presenting, learning and taking feedback, not on depth. Asking for the dry run, and using it, is part of the test.
- Product knowledge is expected to be learned before the panel, from the instance or the case they send.

### Gaps
- Only two employers had readable report excerpts for associate titles, and the Salesforce program reports are partly from 2017 and 2018.
- No report for Appspace's junior sales engineer was found.

## 3. Presales Consultant and Solutions Consultant

### Takeaway
Thin evidence. The one employer that prints a loop, Veeva, uses a required personality test, a manager talk, a practical case and a senior leader. Older reports for Oracle and SAP presales roles center on a presentation or a case. SAI360 screens with four long written answers on the form before any call.

### Cited Findings

| Item | n of N | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Printed steps | 1 of 16 employers with consultant titles in the pull (Veeva prints the same steps in 22 of its 35 postings; the 13 without steps are all in Asia) | | | [Veeva Presales Solution Consultant](https://jobs.lever.co/veeva/28657ea2-6fa4-4d40-a5d3-6570d87bbc23) |
| Personality assessment before interviews | Veeva: required, about 30 minutes, within 3 days | Third-party online test | Not stated | [Veeva Site Solutions](https://jobs.lever.co/veeva/3bb312b3-4c8a-4afe-b656-e15d53b0e6ed) |
| Hiring manager | Veeva | Conversation | | Veeva |
| Practical case exercise | Veeva. Case studies in SAP reports (one prepared ahead, one solved in a group with other candidates) | Not described by Veeva | | Veeva, [SAP excerpts](https://www.glassdoor.co.in/Interview/SAP-Interview-E10471-RVW27470414.htm) |
| Senior leader (or a professional services leader) | Veeva | Final conversation | | Veeva |
| Presentation to a group | Oracle presales: presentation 27%, phone 27%, group panel 13% in Glassdoor's summary of only 5 reports; one final presentation to about 10 people; one process took 5 months. SAP: a 10-minute presentation, then two 40-minute interviews | Dates mostly unknown or old | | [Oracle excerpts](https://www.glassdoor.com/Interview/Oracle-Interview-E1737-RVW9658232.htm), SAP excerpts |
| Written answers on the application | SAI360: four required long answers (configuring a business software demo or proof of concept, a demo and a request for proposal due at once, explaining a regulation to a client and tying it to the product, and discovery with vague needs and the hand-off to implementation), plus an optional story about a demo that went wrong, which the form says is checked for AI writing | Before any call | Real presales stories | [SAI360 posting](https://sai360.bamboohr.com/careers/224), `career-data/application-drafts/072-sai360-2026-12-22.md` |
| Domain knowledge | SAI360: governance, risk and compliance software, 3 to 5 years of demos in a 6 to 12 month sales cycle. Wildix (sales engineer): voice networks and PBX | Postings | | SAI360 and Wildix postings |

### Inferences
- A presales consultant loop looks like a sales engineer loop with more weight on a prepared case and on the domain, and less on code.
- Expect a written screen at enterprise software vendors: it decides who gets the first call.

### Gaps
- No 2024 to 2026 candidate report for a presales consultant title could be read. OneTrust and Vanta consultant postings print nothing.

## 4. Partner Solutions Architect: how the loop differs from a direct SE loop

### Takeaway
Partner loops replace the buyer role-play with your own past integration work, architecture and, at AWS, the Leadership Principles. No partner source names a mock discovery call or a buyer demo. The technical bar does not drop: Databricks keeps design and live coding for its partner architects, and Shopify may explore data with SQL.

### Cited Findings

| Item | n of N | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Printed steps | 2 of 24 partner employers in the pull (Databricks in 1 of its 4 partner postings, Glean one step), plus Shopify on its own site | | | below |
| Career story interview ("Life Story") | Shopify | A conversation about the themes of your career: problems solved, decisions, lessons. Search excerpts of Shopify's own pages give 60 to 75 minutes; I could not open that text | Shopify's engineering blog, as quoted in search results, lists impact, readiness, trust, engagement and self-awareness | [Shopify posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539), [Shopify Engineering](https://shopify.engineering/nail-your-technical-shopify-interview) |
| Online assessment, then a craft assessment | Shopify | Online test first | Path toward mastery of the craft | Shopify posting |
| Craft interviews | Shopify | May include a deep dive on past projects, a design critique, exploring a dataset with SQL, and problem-solving done together | Technical aptitude, experience | Shopify posting |
| Written domain answer and a candidate NDA | Shopify form: a required answer about the most complex cross-border or tax project, and a required checkbox to agree to a candidate NDA | At application | | `career-data/application-drafts/024-shopify-2026-12-17.md` |
| Recruiter, manager, design and architecture, live coding, presentation, references | Databricks senior partner architect (the presentation is not "Build, Demo, Pitch" as in direct roles) | Same technical bar as direct roles | | [Databricks partner posting](https://databricks.com/company/careers/open-positions/job?gh_jid=8807797002) |
| Leadership Principles, with one system design round | AWS partner architect: one reply in a 2022 Blind thread puts it at about 80% behavioral and 20% technical. A Glassdoor excerpt for a partner role had no technical challenge, but expected talk about application architectures | Four or five interviews in the final loop | Leadership Principles, solutioning | [Blind AWS PSA](https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj), [AWS excerpts](https://www.glassdoor.com/Interview/Amazon-Web-Services-Interview-E7470741-RVW75284046.htm) |
| AI exercise or discussion | Glean partner solutions engineer | Brief | | [Glean](https://job-boards.greenhouse.io/gleanwork/jobs/4549192005) |
| Mock discovery call or demo to a buyer | 0 of these partner sources | | | |

How the job differs, which explains the loop:

- Shopify's partner architect advises cross-border and tax partners during their builds without necessarily building it, keeps them on a timeline to adoption and activation, and works with product, engineering, risk and legal ([posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539)).
- A former AWS partner architect in the same Blind thread says success depends on explaining technical ideas, working with a partner manager on sell-to and sell-through goals, and building the partner relationship ([Blind](https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj)).

### Inferences
- Prepare one deep story about advising another company's engineers on an integration you did not own, and one architecture you can draw and defend. These replace the buyer demo.
- For Shopify, the Life Story is the first gate, and the NDA means its interview content should not be written down anywhere public.

### Gaps
- No report on Shopify's partner architect loop itself, and no Google Cloud, Snowflake or MongoDB partner loop, could be read.
- The AWS split of 80% behavioral rests on one 2022 reply.

## 5. Solutions Engineering Analyst (YipitData)

### Takeaway
No steps are printed and no report for this title was found. YipitData reports for other roles show a data take-home in Excel, SQL or Python and interviews that review it, so expect a data exercise plus client-facing questions. Its form asks two motivation questions and confirms that reference calls will be arranged.

### Cited Findings
- The posting asks for 1 to 4 years in sales engineering, client-facing data analysis, technical customer success or account management, and describes scoping solutions with sales and data product teams; no steps are printed ([posting](https://job-boards.greenhouse.io/yipitdata/jobs/8164264)). The form asks why this role and why now, and asks the applicant to acknowledge reference calls (`career-data/application-drafts/060-yipitdata-2026-12-21.md`).
- YipitData reports for other roles, from search excerpts: a short screening assignment, a one-hour recorded information session, a week-long Excel assignment on a larger dataset, then interviews with a review of the assignment and informal cases; a 2025 data analyst process with a Python take-home; another with two model projection tests and a day of 3 to 4 interviews ([excerpts](https://www.glassdoor.com/Interview/YipitData-Interview-E423131-RVW6577451.htm)). Glassdoor's summary for data specialists (88 reports) lists one-on-one interviews 25%, presentation 17%, skills test 15%, phone 13% (excerpt).

| Item | n of N | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Data take-home (Excel, SQL or Python) | Named in YipitData reports for 3 other roles | Days to a week | Correct analysis, and following the expected method (one reviewer says a different method led to a no) | excerpts above |
| Review of the take-home and informal cases | Same | Interviews | | excerpts above |
| Motivation questions on the form | 2 required | Short text | | form |
| References | Required acknowledgment on the form | Calls | | form |

### Inferences
- This is closer to an analyst loop than to an SE loop. The study path should borrow the analyst sheets (Excel, SQL, a business case) and add discovery with a client.

### Gaps
- No report for the Solutions Engineering Analyst title, and none from 2026 for any YipitData role that could be dated with confidence.

## 6. GTM Engineer: what its interviews test, and the take-homes

### Takeaway
GTM Engineer loops are founder-led and hands-on: 7 of 8 printed loops have a take-home, a timed use case or a multi-day work trial, and 6 of 8 put a founder or CEO in the loop. No printed loop has a mock discovery call or a product demo. The work samples build or plan a real GTM system (enrichment, scoring, outbound), and the grading is about trade-offs and the effect on pipeline. The title means two jobs: an internal builder (Adaption) and, at Clay, a customer-facing technical seller.

### Cited Findings

Printed loops opened (8): [Bluejay](https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer), [HUD](https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer), [Weave](https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer), [Harper](https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer), [Reason, listed before as Folsom AI](https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer), [Lumana](https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c), [Secfix](https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf), [lemlist](https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76). Four more Y Combinator GTM postings named in search results (WarpBuild, Prox, Humwork, Mercura) returned 404 and are not counted. The Y Combinator ones were found by searching for "interview process", so they over-represent postings that print one.

| Item | n of 8 printed loops | Typical form | What it is graded on | Sources |
|---|---|---|---|---|
| Founder, CEO or executive call | 6 (Bluejay, Weave, Harper, Reason, Secfix, lemlist), plus a VP at Lumana | 15 to 60 minutes, usually first | Fit with the mission and pace | postings above |
| Talent or recruiter screen | 2 (Lumana, Secfix) | 30 minutes | | Lumana, Secfix |
| Take-home or timed use case | 4 (Bluejay paid, a few hours with a bounded prompt; lemlist 48 hours; Lumana 3 business days; Secfix about 8 to 10 hours with 7 days) | A real or close-to-real GTM problem | Clay's guide: break the problem down, state assumptions and fallback logic, name the levers | postings, [Clay guide](https://www.clay.com/blog/how-to-hire-a-gtm-engineer) |
| Walkthrough of the take-home | 2 say so (Bluejay 30 minutes, lemlist), and Lumana's panel follows it | Call with the team | Explaining design choices and tool use | Bluejay, lemlist, [GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/) |
| Work trial, days long | 3 (HUD 5 days; Weave 3 to 5 days, paid; Reason 1 to 3 days in person, paid) | Real work with the team | | HUD, Weave, Reason |
| Live build or live coding | 3 (Bluejay live session on another systems problem; Reason a 45-minute live sprint; Secfix 90 minutes with live coding) | Live | Bluejay: thinking out loud and reasoning through trade-offs | Bluejay, Reason, Secfix |
| Technical conversation | 3 (HUD two technical interviews; Harper a walk through analysis you did; Weave a CTO interview) | 30 to 60 minutes | | HUD, Harper, Weave |
| Team, panel or fit talk | 4 (Bluejay team meetup, Lumana panel, Harper on-site, lemlist fit check) | | | postings |
| References | 2 (Bluejay, lemlist) | | | |
| Mock discovery call or product demo | 0 | | | |

What GTM postings ask for, in the 20 employers with GTM Engineer titles in the pull (sales manager, account executive and director titles left out; my count, by pattern): enrichment 18, APIs or webhooks 17, SQL 16, intent or signals 16, Clay 14 (Clay's own postings included), lead scoring or routing 14, Salesforce 13, outbound 13, Python 12, TypeScript or JavaScript 10, data warehouse 10, experiments 10, HubSpot 8, n8n 6, Zapier or Make 3, deliverability 3. AI models or agents appear in all 20 (a broad pattern). Only 3 of the 20 employers print their steps. A vendor that read 38 GTM postings in October 2026 found 3 with a process, at 31 employers, covering at least four different jobs ([Hirezen](https://hirezen.io/guides/emerging-roles-2026-q4)).

- **Clay's own guide (April 2026)** is advice to other employers, not Clay's loop. It recommends a behavioral interview, several interviews on "hacker mentality" and ambiguity, and a take-home. Sample tasks: find what drives reply rates in an outbound dataset; build a campaign from GTM data in 60 minutes; form a target-account hypothesis and find matches through enrichment, AI or scraping; find who converts among inbound leads. Themes: diagnosing a drop in reply rates, starting an experiment with no playbook, doubling pipeline without more people, past automations. Red flags: tunnel vision, chasing new tools, ignoring deliverability or data quality, over-engineering, no commercial sense. Clay, n8n, Zapier, Python, TypeScript and SQL are "nice to have" next to a willingness to learn by tinkering ([Clay](https://www.clay.com/blog/how-to-hire-a-gtm-engineer)).
- **Clay's own postings** print no steps, but say that hires without Clay experience will show growing skill during the interviews ([posting](https://jobs.ashbyhq.com/claylabs/6b17834a-f98b-47e7-a87a-303a705b6618)). At Clay a "GTME" is also a customer-facing technical seller: its sales manager for GTMEs coaches people who mix technical depth with consultative selling, and owns discovery methods, demo structures and qualification ([posting](https://jobs.ashbyhq.com/claylabs/0bfc4016-f5b2-4957-a305-ec5dd96d4fa4)).
- **Clay candidate reports**, seen only as search excerpts of [jointaro](https://www.jointaro.com/interviews/companies/clay/experiences/gtm-engineer-united-states-may-27-2025-no-offer-neutral-dc0327fa/) and [Glassdoor](https://www.glassdoor.com.au/Interview/Clay-GTM-Engineer-Interview-Questions-EI_IE9850794.0,4_KO5,17.htm), 2025: the take-home is the main filter; one unpaid take-home took one person more than 40 hours; deadlines of 3 or 4 days; scoring felt unclear and some got no feedback; the task seemed to assume product skill; an offer holder called it a refreshing process that rewarded creativity and humor. A prep guide adds a mock discovery call and a founder round for Clay, which I could not confirm.
- **GTME Pulse** (March 2026, a career site citing its own survey of 228 GTM engineers and 3,342 postings): 3 to 4 rounds; a live Clay exercise is most common and a 2 to 4 hour take-home second; about 30% of postings require Python or SQL; it names failing to tie the work to revenue as a common reason for a no ([GTME Pulse](https://gtmepulse.com/insights/interview-questions-2026/)). Its 30% conflicts with my 16 of 20 for SQL; my sample is AI and developer-tool startups, theirs is larger and mixed.
- **A GTM recruiter's guide** (August 2026): live cases of 30 to 60 minutes graded on framing, asking for context and revising decisions; take-homes of a few hours with about four days, judged on the artifact and the follow-up about authorship and tool use ([GTM Engineer Search](https://gtmengineersearch.com/gtm-engineer-case-study-interview/)).
- **The owner's employer, Adaption,** prints no steps and asks only for basics on the form. Its posting asks for Clay waterfall enrichment across providers, SQL plus Python or TypeScript, APIs, webhooks, Postgres or Supabase, daily building with Claude Code, agents and MCP servers, and measuring work in meetings booked, pipeline and hours saved ([posting](https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3)).
- **AI rules differ:** Lumana forbids real-time AI help in interviews without permission ([posting](https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c)); the recruiter guide above asks candidates to use their usual AI tools in live exercises, not in take-homes. For take-homes, the same recruiter's [AI policy page](https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/) (updated 27 August 2026) tells employers to assume that candidates use AI, to say whether that is allowed, and to ask for a short account of the tools used. (Corrected 2026-12-23.)

### Inferences
- The practice that matters for a GTM loop is a timed build with a debrief: take a list of target accounts, enrich it, score and route it, draft the outreach, and say how you would measure meetings and pipeline. Clay's four sample tasks are a good list to rehearse.
- Expect to learn the tool during the process. Saying what you tried and what broke counts.
- For a customer-facing GTME role at Clay, the SE material (discovery, demo, proof of concept) applies as well.

### Gaps
- Clay's actual loop and take-home brief are not public, and no Clay report could be opened in full.
- No GTM loop from a large company was found.

## 7. What candidates most often say caused a rejection

### Takeaway
Two causes lead: a missing experience the job needed, and the wrong balance between technical depth and selling (too technical for the listener, or not convincing on the sales side). Demo mistakes come next. For GTM roles, not tying the work to revenue.

### Cited Findings

| Reason, in the candidate's or recruiter's words | Where | Count |
|---|---|---|
| A specific experience was missing (presales work, one cloud, hands-on Linux) | Aced reports, note 31 | 6 of 16 rejected people who say why |
| Weak answers about themselves (no figures, too long, a gap in the CV, why this company) | Aced reports, note 31 | 5 of 16 |
| Not enough code, or not in time | Aced reports, note 31 (mostly forward deployed) | 4 of 16 |
| Good on technical questions, weak on the sales questions | Google customer engineer, [Blind 2019](https://www.teamblind.com/post/google-customer-engineer-interview-rejected-ln0eoskf) | 1 poster |
| Too technical in the role-related round; they want messages for executives, depth only when asked | Google customer engineer, [Blind 2020](https://www.teamblind.com/post/gcp-rrk-round-results-gijuisdi) | 1 poster and 2 repliers |
| "Not technical enough", given as vague feedback | Zscaler sales engineer, [Glassdoor excerpt](https://www.glassdoor.com/Interview/Zscaler-Sales-Engineer-Interview-Questions-EI_IE359434.0,7_KO8,22.htm) | 1 report |
| A customer example that was too generic | HashiCorp, [Glassdoor excerpt](https://www.glassdoor.ca/Interview/HashiCorp-Interview-E1359860-RVW68176942.htm) | 1 report |
| Skipping the sales steps of a demo: an agenda, questions during it, and a next step at the end | Cox Automotive SE final pitch, [Blind 2021](https://www.teamblind.com/post/solutions-engineer-interview-what-to-focus-on-for-the-final-pitch-interview-round-kjeajsgu) | 1 reply |
| Solutions engineers fail forward deployed technical rounds, because demos need little code | Cresta recruiter, [November 2026](https://richcareers.substack.com/p/an-engineer-passed-the-technical) (note 31) | Recruiter view |
| Not connecting technical work to revenue | GTM engineers, [GTME Pulse](https://gtmepulse.com/insights/interview-questions-2026/) | Site claim, no count |
| No GTM or sales operations experience is a concern | Two hiring leaders quoted in [Clay's guide](https://www.clay.com/blog/how-to-hire-a-gtm-engineer) | 2 leaders |

The hiring side agrees on the demo: at Eightfold, people who were flawless in the interviews often failed the presentation ([PreSales Collective](https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates), note 31), and a 2026 scorecard turns people down for a weak demo or weak discovery alone ([scorecard](https://leadingpresales.com/blog/presales-hiring-scorecard)). Many feedback messages are vague or missing (Zscaler voicemail; Clay take-homes without feedback; Blind threads).

### Inferences
- The best single check before a panel: can you say the same point once for an engineer and once for an executive, and switch when the listener changes.

### Gaps
- No source counts rejection reasons at scale; all counts above are small.

## Recommended tag

More important means most loops test it, Less important means some do, Can skip means rare or never. Counts are from the sections above.

| Item | Tag | The count behind it |
|---|---|---|
| Demo or presentation to a panel (SE, associate, presales) | More important | 13 of 20 printed SE loops; 7 of 7 large employers in reports; 2 of 2 associate employers; 81% of managers use a demo |
| Discovery inside the demo | More important | Printed in 4 of 20, but graded inside the demo at GitLab, Sourcegraph, Deepgram; executive personas at 3 of 7 large employers; 42% of managers test it on its own |
| Objection handling inside the demo | More important | Graded at 3 of 7 large employers' panels (reports and guides); rated 8.55 of 10 in the job |
| Recruiter screen | More important | 14 of 20 printed; first step in all associate reports |
| Hiring manager: past work and why this job | More important | 11 of 20 printed; 95% of managers; strongest signal for 53% |
| Technical talk without code | More important | 12 of 20 printed; 5 of 7 large employers |
| Founder or senior leader | More important | 11 of 20 SE; 6 of 8 GTM; 89% of managers |
| Behavioral stories and values | More important | Values round in 5 of 20, but STAR questions at 3 of 7 large employers, GitLab scores every story, AWS partner loops are mostly Leadership Principles |
| GTM take-home, timed use case or work trial | More important (GTM) | 7 of 8 printed GTM loops |
| GTM build skills: enrichment, APIs, SQL, scoring and routing | More important (GTM) | 18, 17, 16 and 14 of 20 GTM employers' postings |
| Clay hands-on | More important (GTM, if named) | 14 of 20 postings name Clay; Clay expects growing skill during the process |
| Case, live or prepared | Less important | 7 of 20 printed; Veeva's practical case |
| Take-home for SE | Less important | 5 of 20 printed; 1 of 7 large employers |
| Design or whiteboard | Less important (More important at Databricks, AWS, Google and for partner architects) | 6 of 20 printed; 5 of 24 architect reports; Databricks prints it in 67 postings |
| A proof of concept or technical win from your past | Less important (More important at Backblaze) | 2 of 20 printed; proofs of concept in 60% of SE postings (note 31) |
| Live coding or SQL | Less important (More important at data platforms) | 3 of 20 printed; 0 of 24 architect reports; 1 of 8 GTM loops live, more inside take-homes |
| References | Less important | 7 of 20 printed SE; 2 of 8 GTM; YipitData form |
| Online or personality test | Less important | Veeva requires one; Shopify online assessment; AWS (10 of 24 architect reports) |
| Shopify Life Story | Less important (More important for Shopify) | 1 employer |
| Written answers on the application | Less important | 4 of the 7 owner's forms read ask for free text beyond the basics (SAI360 four essays, Shopify a domain answer, YipitData two, Dune one) |
| A current SE as prep partner, dry run | Less important (associate roles) | 2 of 2 associate employers |
| Data take-home in Excel or SQL (SE analyst) | Less important (More important for YipitData) | YipitData reports for 3 other roles |
| Work trial for SE | Less important | 1 of 20 printed SE |
| AI exercise or discussion | Less important | Glean, 12 postings |
| Mock discovery call for a GTM engineer | Can skip | 0 of 8 printed GTM loops |
| Algorithm puzzles (SE family) | Can skip | 0 of 20 printed SE; 0 of 24 architect reports; GrowthBook says none |
| Working in code someone else wrote (SE family) | Can skip | 0 of 20 printed SE; 0 of 24 architect reports |
| A plan for your first 90 days | Can skip | 0 of 54 jobs (note 31); none in these sources |
| Request for proposal as a round | Can skip | 0 of 20 printed; only as an application essay (SAI360) and a duty (Appspace) |
| Sales methods letter by letter (MEDDPICC) | Can skip | 2 of 32 employers in note 31 |

## Gaps in the site

Items that interviews test and the site does not cover, or covers in the wrong place.

1. **GTM Engineer has no study path.** In `site/data/paths.js` the title "GTM Engineer" matches the family `bizops` (business, sales or revenue operations), whose rounds are a business-data take-home, a CRM and process interview and a business case. No file under `site/data` mentions Clay, lead scoring or GTM engineering. Add a GTM sheet, or GTM rounds in the `solutions` family, with: founder call; take-home or timed use case with a debrief (7 of 8); work trial (3 of 8); live build (3 of 8). New topics, all with counts from section 6: a GTM take-home and live build (More important); the GTM data stack: enrichment, signals, scoring and routing (More important); measuring GTM work in meetings, pipeline and hours saved (More important); data quality and deliverability limits (Less important); Clay and n8n basics (More important where named). The subject `salesops` (pipeline, stages, forecast, duplicates) covers only part of it.
2. **Partner solutions architect.** The `similar` group in `se-topics-2.js` has `sa`, `tam`, `impl` and `strategist`, but no partner architect. Add a topic: whom you serve (a partner's engineers and sellers), what replaces the buyer demo (past integration deep dive, architecture, design critique), Databricks' unchanged technical bar, and AWS's Leadership Principles weight (Less important; More important when applying).
3. **Shopify's Life Story and craft interviews.** Not on the site. Add to the partner topic or to `why`/`stories`: a career narrative of decisions and lessons (Less important; More important for Shopify).
4. **Junior and associate SE.** No topic says what is lighter. Add a short one (Less important): the panel demo stays, no coding or design reported, ask for and use the dry run, be ready to explain what an SE does.
5. **Written answers on the application.** SAI360's four essays, Shopify's domain answer, and the why fields at YipitData and Dune come before any call. The subject `writing` sits in the take-home round's Less list. Add an item to the recruiter round (Less important) on writing short, real presales stories for forms.
6. **Personality and online tests.** The topic `leaveout` (Can skip) says personality and thinking tests are used by just under 20% of managers, and `assessment` (Less important) is built around AWS. Add Veeva (required in all 22 of its postings that print steps), Shopify's online assessment, and Google's cognitive ability round.
7. **Solutions Engineering Analyst.** The title matches the `solutions` family, but the evidence points to a data take-home. Add an "also" round to the take-home step for analyst titles, pointing to `excel`, `sql`, `bizcase` and `reconcile`.
8. **The technical and sales balance.** The most common reported reason for a no at Google is the wrong level for the listener. The subject `practice` (why people get a no) and the topic `screen` should name it, with the Google and Zscaler examples.
9. **Recorded interviews and AI notetakers.** Talkdesk asks for consent to record and transcribe interviews with BrightHire; Lumana forbids real-time AI help. Add both to `ai-tools` (Less important).

## Site items interviews do not test

To tag Can skip for the solutions family, or to cut. Topic ids are from `se-topics-1.js` and `se-topics-2.js`; subject ids from `paths.js` are marked as subjects.

| Site id (title) | Now | Evidence | Recommendation |
|---|---|---|---|
| `algo` (When the coding round is a puzzle) | Less important | 0 of 20 printed SE loops, 0 of 24 architect reports, 0 of 8 GTM loops; GrowthBook says no puzzles. Only forward deployed reports have it (4 of 45) | Can skip for SE, partner and GTM; keep Less important for forward deployed |
| `unfamiliar` (Working in code you did not write) | Less important | 0 of 20 SE, 0 of 24 architect reports, 0 of 8 GTM; 6 of 45 forward deployed reports | Can skip for the SE family |
| `fit` (What fits into two weeks) | Less important | Its only source is a Stripe forward deployed round; nothing in the SE, partner, presales or GTM sources | Can skip for the SE family |
| `change` (When they change the problem halfway) | Less important | 3 of 76 reports (2 architects); none of the 20 SE or 8 GTM loops print it | Can skip, or fold into `design` as one line |
| `upset` (The upset customer) | Less important | Forward deployed and customer success sources only; 0 of 20 SE | Can skip for SE; keep for customer success |
| `evals` (Testing an AI feature) | Less important | 0 of 20 SE loops; 11% of SE postings, mostly Anthropic and OpenAI (note 31) | Can skip for SE unless the employer sells AI |
| `rfp` (Security questionnaires and requests for proposal) | Less important | 0 of 20 printed as a round; only an SAI360 form essay and an Appspace duty; 2% of postings | Can skip for SE; keep Less important for enterprise presales consultants |
| `teach` (Teach me something in three minutes) | Less important | 0 of 20 printed; one hiring guide and GitLab's line about explaining at different levels | Merge into the subject `explain`; Can skip as its own topic |
| `fit`, `decomp`, `learning`, `trial` as SE items | Less important or More important | `decomp` (More important) is a forward deployed round; for SE it shows only as a case (7 of 20). `learning` has no SE source, but Clay's GTM loop measures learning. `trial` is 1 of 20 SE, but 3 of 8 GTM | Tag `decomp` Less important on the SE sheet; keep `learning` and `trial` Less important and point them at GTM |
| `products` (subject: products of six employers: Outreach, Affirm, Ramp, NetSuite, Rescale, Schneider Electric) | Less important in the demo round | None of the owner's current SE-family employers (Dataiku, Backblaze, Talkdesk, Shopify, Appspace, YipitData, Dune, Adaption, Wildix, SAI360) is on it | Cut from the `solutions` sheet, or replace with a short "know their product" checklist |
| `code-puzzle` (subject, in the `code` round's Less list) | Less important | As for `algo` | Can skip on the `solutions` sheet |
| `leaveout` (What you can leave out) | Can skip | Correct as a list, but its line on personality tests is now too broad (Veeva requires one) | Keep; fix that line |
