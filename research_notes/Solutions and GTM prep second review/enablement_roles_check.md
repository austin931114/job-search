# Product and AI enablement engineer roles: what postings ask for, what they print about interviews, and three claims in the enablement topic (checked 2026-12-23)

Checked on 2026-12-23, read-only. This file is the only one written.

**What was checked.** Three claims in the topic "Product enablement engineer" (`enablement`) of `site/data/interview/se-topics-2.js` that the second review (`se_guide_changes_check.md` in this folder) marked Cannot verify: V-74 (what), V-76 (more, item 1) and V-78 (more, item 3). Also the topic's tag (More important) and the reason in its why field, and the round `enable` of the study sheet for the family `fde` in `site/data/paths.js`. The second review's rows V-70 to V-80 and V-143 and its fixes RE-23, RE-24 and RE-25 were read first, so that the fixes below work on top of them.

**How.** Postings were read through the employers' public job data: Ashby's posting API, and for a single posting the GraphQL endpoint that Ashby's own job pages use; Greenhouse's and Lever's board APIs; Workday's job search and job data endpoints; the page data of Conagra Brands' careers site; and the JazzHR job pages. Candidate postings came from the career-ops scan history in this repository (`career-data/data/scan-history.tsv`) and from web searches. Every posting below was opened on 2026-12-23. Sites that refused automated reads were not worked around: four Workday sites answered with a CAPTCHA page and HTTP 429, Reddit refused the fetch, and the Articulate community returned HTTP 403. Every count was recomputed with a short python3 script over two tables (the postings and the failed links). The fixes were applied to a scratch copy of the repository, where `node check-data.js` gave the same report as on an unchanged copy, except that the guide has 4 more sources. In the copy every [[key]] of the guide resolves, no table changes, no text has an em or en dash, and the model answer keeps its 176 words.

**Which postings count.** Open on 2026-12-23, in the US or remote, with a title for enablement as a technical job: product, AI, technical or automation enablement engineer, and close variants (AI enablement trainer, practice owner or manager; forward deployed enablement engineer; a software engineer on a team called AI Enablement). Postings where enablement means something else (chip design enablement, platform teams, sales enablement managers) were left out. 11 postings at 7 employers count. 8 more were read in full but fall outside: one in Canada, four sales and program manager titles at Harvey, and three in Europe at n8n.

**Conventions.** "coverage_fde" is `research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md`. Posting text is paraphrased, not quoted. In the tables, Y means the posting says it, P means it says part of it, and N means it does not. Item numbers count from 1.

## 1. Postings and pages read

### Enablement postings open on 2026-12-23 (11, at 7 employers)

| # | Employer | Title, place, date | URL | Builds AI or low-code flows for other teams (V-74) | Copilot Studio, low-code tools and their governance (V-78) | Interview steps printed (V-76, tag) | Teaching in the job (tag) |
|---|---|---|---|---|---|---|---|
| P1 | OVHcloud US | Product Enablement Engineer; Reston, VA; posted 2026-11-13; base $130,000 to $150,000 | https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer | N. Training content, demo environments, quizzes and practical exercises for the sales teams; no AI flows | None named | None (only a line on accommodations) | Y. Regular training sessions, webinars and workshops for go-to-market teams |
| P2 | Bitovi | AI Enablement Trainer/Engineer (Austin, TX); on site three days a week; posted 2026-11-25 | https://bitovi.applytojob.com/apply/a1tGI94aty/AI-Enablement-TrainerEngineer-Austin-TX | Y. After a training, it engineers AI harnesses, workflows and agent features for the client's teams | None. It names AI coding tools (Claude Code, Copilot, Cursor), not Copilot Studio | None | Y. Leads hands-on AI trainings at client sites, up to 100 people, with live demos and exercises |
| P3 | Bitovi | AI Enablement Trainer/Engineer (Detroit, MI); posted 2026-11-25 | https://bitovi.applytojob.com/apply/mIYrkEuauo/AI-Enablement-TrainerEngineer-Detroit-MI | Y. Same text as P2 | None | None | Y |
| P4 | Bitovi | 2026 AI Enablement Trainer; remote, with regular travel; posted 2026-10-28 | https://bitovi.applytojob.com/apply/UQadOYUNDL/2026-AI-Enablement-Trainer | Y. Same text as P2 | None | None | Y |
| P5 | Bitovi | AI Enablement Practice Owner; remote; posted 2026-10-28 | https://bitovi.applytojob.com/apply/c5sNbQqNp8/AI-Enablement-Practice-Owner | N. Builds the practice, its offers and its sales; does not build flows itself | None | None | P. May lead or support in-person trainings |
| P6 | Palantir | Forward Deployed Enablement Engineer - Customer Success; New York, NY; Lever posting created 2024-11-13; base $110,000 to $147,000 | https://jobs.lever.co/palantir/4cba9c95-d16f-440d-83e7-2352480f689f | P. Builds with Foundry and AIP to improve enablement operations, and unblocks customer engineers on the platform | None | None (a scam warning and an accommodations line) | N. Support and guidance; no training named |
| P7 | Palantir | Same title; Washington, D.C.; created 2025-10-16 | https://jobs.lever.co/palantir/a90eb029-19cc-413c-bd51-b8411053d7d4 | P. Same text as P6 | None | None | N |
| P8 | Socure | Technology Program and Strategy Specialist, with a text that describes an AI Enablement Engineer; New York hub; published 2026-09-09 | https://jobs.ashbyhq.com/socure/6c551fe0-67db-438a-a600-f2a2230a6cf0 | Y. Reusable prompt patterns, templates and content workflows for engineering leaders and the wider company | P. Prefers knowing cost governance for AI tools; no low-code tool | None (accommodations line) | Y. Light training, office hours, hack sessions |
| P9 | Affirm | Staff Software Engineer, Backend (AI Enablement); remote US; updated 2026-12-15 | https://job-boards.greenhouse.io/affirm/jobs/8223487003 | Y. Agent workflows that take engineers' changes from code review to deployment | None | None (a line on an inclusive process) | N |
| P10 | Conagra Brands | Senior Automation Enablement Engineer; Omaha, NE, three days a week in the office; posted 2026-11-27; $94,300 to $138,000 | https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer | Y. Copilots, chatbots and assistants, automation flows, and reusable templates and connectors so that teams deliver faster | Y. Copilot Studio, Power Platform, Power Automate, Power Apps and UiPath; leads governance of the Power Platform and UiPath environments, with data loss prevention policies | None | P. Internal training materials; mentors engineers, champions and power users |
| P11 | Patreon | AI Enablement Manager; San Francisco, CA, hybrid; published 2026-11-13 | https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28 | Y. Co-builds automations and agents with the teams that own the work, in no-code and low-code tools | Y. Zapier, Make, n8n and Replit; co-owns the rules on data, approval of connectors and agents, and audit logs; no Copilot Studio | None (accommodations line) | Y. Role-based enablement, office hours, demo days |

### Read in full, outside the scope (8)

| # | Employer | Title, place | URL | Why outside | Interview steps printed |
|---|---|---|---|---|---|
| O1 | Bitovi | AI Enablement Trainer/Engineer (Markham, ON); posted 2026-11-25 | https://bitovi.applytojob.com/apply/Vrkgk1TRTa/AI-Enablement-TrainerEngineer-Markham-ON | In Canada; same text as P2 | None |
| O2 | Harvey | GTM Product Enablement Manager; San Francisco | https://jobs.ashbyhq.com/harvey/963c030b-8f61-4fd9-bb4c-f3f45a4ed594 | Sales enablement manager | None. It says only that Harvey uses AI in its recruiting process |
| O3 | Harvey | GTM Product Enablement Manager; New York | https://jobs.ashbyhq.com/harvey/ec3d3b54-226c-450f-ac0a-842126d91309 | Same | None |
| O4 | Harvey | GTM Enablement Program Manager, Legal Engineering; New York | https://jobs.ashbyhq.com/harvey/10fe4390-382b-4e13-b8a4-ca812f1957dc | Program manager | None |
| O5 | Harvey | GTM Enablement Program Manager, Legal Engineering; San Francisco | https://jobs.ashbyhq.com/harvey/cc1fb7e1-f950-4117-951a-e2631b63e07b | Same | None |
| O6 | n8n | Talent Operations & Enablement Partner; Germany and other countries in Europe | https://jobs.ashbyhq.com/n8n/b220e418-7989-456b-a900-01bb9655992d | Europe; a recruiting job | None |
| O7 | n8n | Customer Success Programs & Enablement Manager; United Kingdom and Europe | https://jobs.ashbyhq.com/n8n/85792d42-b352-4b43-bf54-0945206c319f | Europe | None |
| O8 | n8n | Partner Enablement Manager (Remote EMEA) | https://jobs.ashbyhq.com/n8n/2e1ac6e2-90f7-4cb7-84b1-676465e76c79 | Europe | None |

### Other pages read

| Page | URL | What it says on the claims |
|---|---|---|
| OVHcloud careers FAQ, on how hiring works | https://careers.ovhcloud.com/en/faq/ | Five steps: a talk with a talent acquisition specialist, an interview with the team manager, a practical assessment if the role needs one, a meeting with a peer, a future teammate or a manager, and a debrief. No teaching session, presentation or length is named, and the page shows no date. |
| Bitovi blog post that its postings link to, on joining Bitovi (dated 2018-10-06) | https://www.bitovi.com/blog/hello-potential-bitovian | No interview steps. It describes two weeks of training after hire. |
| Microsoft Learn: Security and governance in Copilot Studio (updated 2026-11-17) | https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance | The product is called Microsoft Copilot Studio. Admins govern its agents with data policies in the Power Platform admin center (sign-in, knowledge sources, actions and connectors, HTTP requests, publishing to channels, triggers), and with environment routing, audit logs in Microsoft Purview and Microsoft Sentinel, and Microsoft Agent 365. |
| A hand copy of the QTS posting saved in this repository (not the live page, so not used for a verdict) | https://github.com/austin931114/job-search/blob/main/career-data/jds/034-2026-12-18_qts_enterprise-ai-enablement-engineer-ii.md | Enterprise AI Enablement Engineer II, R2026-2500, at Irving TX, Ashburn VA and Overland Park KS, copied by hand from Workday on 2026-12-18 with the duties shortened. It names low-code, Microsoft 365 Copilot, Copilot Studio, Power Platform and Power Automate, governance of AI and low-code solutions, data loss prevention policies, citizen-developer programs, workshops and office hours. It prints no interview steps. |

## 2. Verification table

| ID | Claim | Verdict | What the sources say | Source URLs | Date checked |
|---|---|---|---|---|---|
| V-74 | se-topics-2.js, enablement, what: "AI enablement titles add building AI or low-code flows for other teams." | Correct | The basis changes. Of 8 AI or automation enablement postings open on 2026-12-23 at 5 employers, 7 include building AI tools, workflows or agents that other teams use: Bitovi's three trainer postings (for client teams), Socure (prompt patterns, templates and content workflows for the engineering organization), Affirm (agent workflows for engineers), Conagra Brands (copilots, assistants, automation flows and reusable templates for teams) and Patreon (automations co-built with the teams that own the work). The eighth, Bitovi's practice owner, builds and sells the practice. 2 of the 8 name low-code tools: Conagra Brands (Power Platform, Power Automate, UiPath) and Patreon (Zapier, Make, n8n). The old basis, the QTS posting, could not be read: Workday answered with a CAPTCHA page (HTTP 429), and QTS's own job search listed no such job. | https://bitovi.applytojob.com/apply/a1tGI94aty/AI-Enablement-TrainerEngineer-Austin-TX ; https://jobs.ashbyhq.com/socure/6c551fe0-67db-438a-a600-f2a2230a6cf0 ; https://job-boards.greenhouse.io/affirm/jobs/8223487003 ; https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer ; https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28 ; https://bitovi.applytojob.com/apply/c5sNbQqNp8/AI-Enablement-Practice-Owner ; https://qtsdatacenters.wd5.myworkdayjobs.com/en-US/QTS/job/US-TX-Irving-DAL1/Enterprise-AI-Enablement-Engineer-II_R2026-2500-1 | 2026-12-23 |
| V-76 | se-topics-2.js, enablement, more, item 1: "In one report of a 15-minute session on a topic that you choose, the advice was to keep the topic small." | Cannot verify | The Reddit thread could not be fetched (the fetch tool refuses www.reddit.com). No readable source gives this advice. The one similar forum thread found, on a short training presentation for a trainer job, returned HTTP 403. None of the 11 postings, OVHcloud's FAQ or Bitovi's blog post gives a length or advice for a teaching session. | https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/ ; https://community.articulate.com/discussions/building-better-courses/interview-tip ; https://careers.ovhcloud.com/en/faq/ | 2026-12-23 |
| V-78 (a) | se-topics-2.js, enablement, more, item 3: "One AI enablement posting names Microsoft's Copilot Studio, and governing how it is used" | Correct | The basis changes. Conagra Brands' Senior Automation Enablement Engineer, open and readable, names Copilot Studio for building copilots and assistants, and asks the hire to lead governance of the Power Platform and UiPath environments, with data loss prevention policies. Patreon's AI Enablement Manager names low-code tools (Zapier, Make, n8n) and co-owning rules on connectors, agents and audit logs, but not Copilot Studio. The QTS posting behind the original text could not be read live (CAPTCHA); the hand copy saved on 2026-12-18 does name Copilot Studio, governance and data loss prevention policies. Microsoft Learn calls the product Microsoft Copilot Studio and lists data policies in the Power Platform admin center among its governance controls. | https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer ; https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28 ; https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance ; https://qtsdatacenters.wd5.myworkdayjobs.com/en-US/QTS/job/US-TX-Irving-DAL1/Enterprise-AI-Enablement-Engineer-II_R2026-2500-1 | 2026-12-23 |
| V-78 (b) | Same item: "No report tests it" | Cannot verify | A claim that something is absent. No readable interview report on Copilot Studio was found. coverage_fde (section 4, last table row) counts 0 reports and cites only a training vendor's unverified list. None of the 19 postings read prints interview steps. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md | 2026-12-23 |
| V-80 (again) | se-topics-2.js, enablement: tag More, and the reason in why (4 of 12 sources with a teaching session, 4 of 12 with an AI or low-code build) | Partly right | The tag follows the guide's quarter rule on the note's own counts (4 of 12, 33%), as V-80 found. But the 12 sources are review excerpts on Glassdoor and Reddit, which refuse automated reads, so the counts could not be checked again. Readable sources add no interview evidence: 0 of 11 postings and 0 of 2 employer hiring pages print a teaching session, a teach-back or a presentation; OVHcloud's FAQ prints a practical assessment if the role needs one, without saying what it is. Readable postings do show that teaching is part of the job: 8 of 11 include training other people. The fde sheet sends every enablement title to this topic first, so More stays right for those readers; the why should add what the postings show (RX2-2). | https://careers.ovhcloud.com/en/faq/ ; the 11 posting URLs in section 1 ; https://github.com/austin931114/job-search/blob/main/site/data/paths.js | 2026-12-23 |
| P-1 | paths.js, family fde, round enable: "In 12 sources about them, 4 have a teaching session and 4 an AI or low-code flow that you build and explain.", and time "30 to 60 minutes" | Cannot verify | The counts match coverage_fde section 4, as V-75 found for the topic, but rest on the same unreadable excerpts. No readable source gives a length for this round: the only length in the notes is the 15 minutes from the Reddit thread, and the notes give no basis for 30 to 60 minutes. No fix is proposed, because no source gives a better number. | https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md | 2026-12-23 |

### Answers to the key questions

#### Q1. Do open postings back the claim that AI enablement roles build AI or low-code flows for other teams?

**Takeaway.** Yes for AI tools and flows, less so for low-code: of 8 AI or automation enablement postings open on 2026-12-23 at 5 employers, 7 include building AI tools, workflows or agents for other teams, and 2 name low-code tools.

**Cited findings.**
- Bitovi's AI enablement trainer and engineer postings (Austin, Detroit, and a remote trainer) pair leading AI trainings with engineering AI harnesses, workflows and agent features for the client's teams: [Bitovi, Austin](https://bitovi.applytojob.com/apply/a1tGI94aty/AI-Enablement-TrainerEngineer-Austin-TX), [Bitovi, Detroit](https://bitovi.applytojob.com/apply/mIYrkEuauo/AI-Enablement-TrainerEngineer-Detroit-MI), [Bitovi, remote trainer](https://bitovi.applytojob.com/apply/UQadOYUNDL/2026-AI-Enablement-Trainer).
- Bitovi's AI enablement practice owner builds the practice and sells it, and does not build flows itself: [Bitovi, practice owner](https://bitovi.applytojob.com/apply/c5sNbQqNp8/AI-Enablement-Practice-Owner).
- Socure's posting, now titled Technology Program and Strategy Specialist, describes an AI enablement engineer who builds reusable prompt patterns, templates and content workflows for engineering leaders and the wider company: [Socure](https://jobs.ashbyhq.com/socure/6c551fe0-67db-438a-a600-f2a2230a6cf0).
- Affirm's staff engineer on its AI Enablement team builds agent workflows for engineers, from code review to deployment: [Affirm](https://job-boards.greenhouse.io/affirm/jobs/8223487003).
- Conagra Brands' senior automation enablement engineer builds copilots, assistants and automation flows on the Power Platform and UiPath, with reusable templates and connectors for teams: [Conagra Brands](https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer).
- Patreon's AI enablement manager co-builds automations and agents with the teams that own the work, in no-code and low-code tools such as Zapier, Make and n8n: [Patreon](https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28).
- OVHcloud's product enablement engineer builds training content, demo environments, quizzes and practical exercises, not AI flows: [OVHcloud US](https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer).
- Palantir's forward deployed enablement engineer builds with Foundry and AIP to improve enablement operations, and mostly supports customer engineers: [Palantir, New York](https://jobs.lever.co/palantir/4cba9c95-d16f-440d-83e7-2352480f689f).

**Inferences.**
- "AI or low-code" is right as written, but low-code is the smaller half. The engineer titles (Bitovi, Socure, Affirm) build for engineering teams with code and AI coding tools. Low-code tools come with roles that serve the whole company (Conagra Brands, Patreon).
- Most AI enablement engineer postings that a web search finds had closed by 2026-12-23: 17 links were closed and 9 more postings were no longer on the employer's board (section 4).

**Gaps.**
- The sample is small, and 4 of the 8 are Bitovi's, three of them with nearly the same text.
- Four Workday sites (QTS, Abbott, Edenred, Volaris Group) answered with a CAPTCHA page, so their postings could not be read.

#### Q2. Does any readable posting name Copilot Studio, or other low-code AI tools, and governance of their use?

**Takeaway.** Yes. One open posting names Copilot Studio and Power Platform governance (Conagra Brands), and one names Zapier, Make and n8n with governance rules (Patreon). The QTS posting, the original basis, could not be read live.

**Cited findings.**
- Conagra Brands: Copilot Studio, Azure OpenAI and the Power Platform for copilots and assistants; leading governance of the Power Platform and UiPath environments, with data loss prevention policies, ALM pipelines and tenant administration: [Conagra Brands](https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer).
- Patreon: co-owns, with engineering and security, the rules on data classification, permissions, approval of connectors and agents, audit logs and retention; names Zapier, Make, n8n, Claude, ChatGPT Enterprise and Replit: [Patreon](https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28).
- QTS: the job data request got a CAPTCHA page with HTTP 429, twice, and QTS's own job search for "enablement" (23 results) and "AI Enablement" (22 results) listed no such job earlier the same day: [QTS](https://qtsdatacenters.wd5.myworkdayjobs.com/en-US/QTS/job/US-TX-Irving-DAL1/Enterprise-AI-Enablement-Engineer-II_R2026-2500-1).
- Microsoft governs Copilot Studio agents through data policies in the Power Platform admin center, which cover knowledge sources, connectors and publishing to channels, among other controls: [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance).
- The hand copy of the QTS posting saved on 2026-12-18 names Copilot Studio, Power Automate, governance and data loss prevention policies: [saved copy](https://github.com/austin931114/job-search/blob/main/career-data/jds/034-2026-12-18_qts_enterprise-ai-enablement-engineer-ii.md).

**Inferences.**
- Copilot Studio appears where a company runs on Microsoft 365 and the Power Platform. It stays an item to learn only if the posting names it, as the topic says.

**Gaps.**
- No readable interview report on Copilot Studio or on low-code governance was found.

#### Q3. What interview steps do these postings or the employers' hiring pages print?

**Takeaway.** None of the 19 postings read prints interview steps, so none prints a teaching session, a teach-back or a presentation, or its length. Of 2 employer hiring pages read, OVHcloud's prints five general steps, one of them a practical assessment if the role needs one; Bitovi's prints none.

**Cited findings.**
- OVHcloud's FAQ lists a talk with talent acquisition, the team manager, a practical assessment if relevant, a meeting with a peer or manager, and a debrief: [OVHcloud careers FAQ](https://careers.ovhcloud.com/en/faq/).
- Bitovi's postings link to a blog post about joining Bitovi, which prints no interview steps: [Bitovi blog](https://www.bitovi.com/blog/hello-potential-bitovian).
- The postings mention interviews only in lines on accommodations, scams or an inclusive process (OVHcloud, Palantir, Socure, Affirm, Patreon), and Harvey says it uses AI in its recruiting: [Palantir](https://jobs.lever.co/palantir/4cba9c95-d16f-440d-83e7-2352480f689f), [Harvey](https://jobs.ashbyhq.com/harvey/963c030b-8f61-4fd9-bb4c-f3f45a4ed594).

**Inferences.**
- For OVHcloud, the practical assessment may well be a short teaching session or a demo, but no page says so. The employer card note `research_notes/Employer cards ElevenLabs to Oddball/g1-ai-and-deployment-roles.md` reaches the same view.

**Gaps.**
- The hiring pages of Palantir, Socure, Affirm, Conagra Brands and Patreon were not read. A search for Palantir's own page on its interviews found only third-party guides.

#### Q4. Is there a readable source for the advice to keep a short teaching topic small?

**Takeaway.** No. The Reddit thread could not be fetched, the one similar forum thread found returned HTTP 403, and no posting or employer page gives the advice.

**Cited findings.**
- The fetch tool refused the Reddit thread: [r/Training thread](https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/).
- A forum thread on a short training presentation for a trainer job returned HTTP 403: [Articulate community](https://community.articulate.com/discussions/building-better-courses/interview-tip).
- Neither OVHcloud's FAQ nor any of the 19 postings gives a length or topic advice for a teaching session: [OVHcloud careers FAQ](https://careers.ovhcloud.com/en/faq/).

**Inferences.**
- The advice is sound as our own advice, and it matches the topic's breaks and checks. RX2-3 keeps it and says that it is our advice.

**Gaps.**
- The 15-minute length used across the topic (table row 1, more item 1, breaks item 1, checks item 1, next item 1, the question and the model answer) rests on the same unreadable thread. No fix is proposed for it, because no readable source gives another length.

#### Q5. Does the tag More important, and the reason in why, follow from what was found?

**Takeaway.** Partly. The tag passes the guide's quarter rule on the note's counts, but those counts cannot be read again today, and the readable sources add no interview evidence. They do show that teaching is part of the job in 8 of 11 postings. Keep the tag, and add the postings finding to why (RX2-2).

**Cited findings.**
- The tag rule (More important if an item is in at least a quarter of N) and the 4 of 12 counts, nearly all from review excerpts: [coverage_fde](https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md).
- The study sheet's round enable sends enablement titles to this topic first: [paths.js](https://github.com/austin931114/job-search/blob/main/site/data/paths.js).
- 0 of 11 postings print interview steps; 8 of 11 include training other people (section 1).

**Inferences.**
- For a reader with an enablement interview, this topic is the main one, so More is the right tag even though the evidence on the rounds is thin.

**Gaps.**
- No first-hand, readable report of an interview for a product or AI enablement engineer was found.

## 3. Fixes needed

Every Current text below was copied from the file named in its heading. A script (node) confirmed that each one occurs exactly once in the live file at 14:09 on 2026-12-23, and again at the moment it was applied to a scratch copy, in the order RX2-1 to RX2-4. By then RE-23 had already been applied to the live file, so the Current text of RX2-1 is the sentence as RE-23 left it; RX2-1 replaces RE-23's version. RE-24 and RE-25 change nothing, so RX2-3 and RX2-4 replace the texts as they stand. RX2-1, RX2-2 and RX2-4 need the new sources of RX2-5 to RX2-7, so apply all seven together. Other sessions were editing `se-sources.js` during this check, so find the lines by their start, not by line number. Afterwards run `node tools/subject-picks.js`, then `node check-data.js`, as AGENTS.md asks.

### RX2-1: site/data/interview/se-topics-2.js, enablement, what (V-74)

Current:
```text
AI enablement titles add building AI or low-code flows for other teams. [[tally_fde]]
```

Replacement:
```text
AI enablement titles add building AI tools and flows for other teams. Of 8 AI and automation enablement postings open in December 2026, 7 include this, and 2 name low-code tools such as Power Automate or Zapier. [[enable_jobs patreon_aie conagra_aae]]
```

Why: The claim is right, but its only basis, the QTS posting, cannot be read, and tally_fde, which RE-23 added, points to the same unread posting. The new text rests on readable postings and says how often low-code comes up. If RE-23 has been undone, the Current text is the same sentence without " [[tally_fde]]", and the replacement is the same.

### RX2-2: site/data/interview/se-topics-2.js, enablement, why (tag check, V-80 again)

Current:
```text
Nearly all of these are short excerpts of reviews, so the counts are rough. These interviews look more like teaching and small builds than like forward deployed rounds.
```

Replacement:
```text
Nearly all of these are short excerpts of reviews, so the counts are rough. None of 11 enablement postings open in December 2026 prints its interview steps, but 8 include training other people: sessions, workshops, office hours or training materials. [[enable_jobs]] These interviews look more like teaching and small builds than like forward deployed rounds.
```

Why: The tag stays More, but its reason rested only on review excerpts that cannot be read again. The added sentence gives readable evidence that teaching is part of the job, and says plainly that no posting prints the rounds.

### RX2-3: site/data/interview/se-topics-2.js, enablement, more, item 1 (V-76)

Current:
```text
**Keep the teaching topic small.** In one report of a 15-minute session on a topic that you choose, the advice was to keep the topic small. [[tally_fde]]
```

Replacement:
```text
**Keep the teaching topic small.** Fifteen minutes holds one task, with one demo and one short exercise, not a tour of the product. This is our advice. Our notes cite one report with the same advice, but its page could not be opened in December 2026. [[tally_fde]]
```

Why: No readable source backs the report. The advice is kept as our own and says so. The rest of the item, " For explaining one idea at three levels, see Teach me something in three minutes.", stays as it is.

### RX2-4: site/data/interview/se-topics-2.js, enablement, more, item 3 (V-78)

Current:
```text
**Copilot Studio.** One AI enablement posting names Microsoft's Copilot Studio, and governing how it is used (product name as of December 2026; Microsoft's AI names and bundles changed often in 2025 and 2026). No report tests it, so learn it only if your posting names it. [[tally_fde]]
```

Replacement:
```text
**Copilot Studio.** A senior automation enablement posting open in December 2026 names Microsoft's Copilot Studio, and asks you to lead governance of the Power Platform, with data loss prevention policies. [[conagra_aae]] Microsoft's controls for Copilot Studio agents include data policies in the Power Platform admin center, which decide which connectors, knowledge sources and channels an agent may use. [[ms_cps_gov]] (Product names as of December 2026; Microsoft's AI names and bundles changed often in 2025 and 2026.) We found no report that tests it, so learn it only if your posting names it. [[tally_fde]]
```

Why: The posting behind the old text (QTS) cannot be read; an open, readable posting says the same, and Microsoft's own page says what governing it means. "No report tests it" becomes "We found no report that tests it", which is what the notes can show. The note on product names that V-143 checked is kept.

### RX2-5: site/data/interview/se-sources.js, block "Postings that say what the job is, or print one rule", two new lines

Where: right after the line that starts with `      ovh: { g: OWN,` (in that order: patreon_aie, then conagra_aae).

Lines to add:
```text
      patreon_aie: { g: OWN, t: "Patreon: AI enablement manager posting, with no-code and low-code tools and rules for governing them (December 2026)", u: "https://jobs.ashbyhq.com/patreon/f4b245f6-1ae7-4b9a-8866-76b7afe19a28" },
      conagra_aae: { g: OWN, t: "Conagra Brands: senior automation enablement engineer posting that names Copilot Studio and Power Platform governance (December 2026)", u: "https://careers.conagrabrands.com/us/en/job/Req-038116/Senior-Automation-Enablement-Engineer" },
```

Why: Needed by RX2-1 and RX2-4. Both postings were open and read on 2026-12-23 (Patreon published 2026-11-13; Conagra Brands posted 2026-11-27).

### RX2-6: site/data/interview/se-sources.js, block "Candidate reports", one new line

Where: right after the line that starts with `      tally_fde: { g: CAND,`.

Line to add:
```text
      enable_jobs: { g: CAND, t: "Our check of 11 enablement postings open in December 2026, at 7 employers: what the job includes, and whether the posting prints its interview steps", u: "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20second%20review/enablement_roles_check.md" },
```

Why: Needed by RX2-1 and RX2-2. It points to this file, the way tally_fde points to coverage_fde. The link works once this file is on GitHub.

### RX2-7: site/data/interview/se-sources.js, block "How the work is done", one new line

Where: right after the line that starts with `      psc_rfp: { g: HOW,`, the last line of that block.

Line to add:
```text
      ms_cps_gov: { g: HOW, t: "Microsoft Learn: security and governance in Copilot Studio (updated November 2026)", u: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance" },
```

Why: Needed by RX2-4. The page was updated on 2026-11-17 and read on 2026-12-23.

## 4. Counts

Recomputed with python3 over the postings table (19 rows) and the failed links table (32 rows), and with node over the verification table and the fixes above.

- **Postings read in full:** 19. In scope: 11, at 7 employers (Affirm, Bitovi, Conagra Brands, OVHcloud US, Palantir, Patreon, Socure). Outside the scope: 8.
- **AI or automation enablement postings in scope:** 8, at 5 employers. Build AI tools or flows for other teams: 7 of 8 (all 5 employers). Name low-code tools: 2 of 8 (Conagra Brands, Patreon). Name Copilot Studio: 1 of 8 (Conagra Brands). Govern the use of AI or low-code tools: 2 of 8, and 1 more in part (Socure, cost governance).
- **Teaching in the job, of 11:** yes 6, in part 2, no 3; yes or in part 8.
- **Postings that print interview steps:** 0 of 19. Employer hiring pages read: 2 (OVHcloud, Bitovi); pages that print a teaching session, a teach-back or a presentation: 0; lengths given: 0.
- **Other pages read:** 2 (Microsoft Learn, and the saved copy of the QTS posting, which is not the live page).
- **Claims checked:** 6 rows (V-74, V-76, V-78 (a), V-78 (b), V-80 again, P-1).
- **Verdicts:** Correct 2, Partly right 1, Wrong 0, Cannot verify 3.
- **Fixes needed:** 7 (RX2-1 to RX2-7): 4 text changes in se-topics-2.js, and 4 new sources in 3 places in se-sources.js.
- **Links that failed:** 32. Closed: 17. No longer in the employer's own board or search: 9. Refused automated reads: 6.

### Links that failed

| Kind | Posting or page | URL | What came back |
|---|---|---|---|
| Closed | Harvey, Senior AI Enablement Engineer, GTM | https://jobs.ashbyhq.com/harvey/d61a55d8-2480-40be-928d-e9f476ea76ce | Ashby returns no posting |
| Closed | Replicant, AI Enablement Engineer | https://jobs.ashbyhq.com/replicant/1c65232d-8c39-40c1-bba6-2ce35f65d5b8 | Ashby returns no posting |
| Closed | Taktile, AI Enablement Engineer | https://jobs.ashbyhq.com/taktile/84a12aa1-f18d-4521-beef-b142eaf31621 | Ashby returns no posting |
| Closed | Sprinter Health, AI Enablement Engineer (Senior / Staff) | https://jobs.ashbyhq.com/sprinter-health/a97cea90-07f6-4633-b797-f82587af4046 | Ashby returns no posting |
| Closed | Talkiatry, Staff AI Enablement Engineer | https://jobs.ashbyhq.com/talkiatry/9acb1175-2b0a-461b-b736-477de6e21c4a | Ashby returns no posting |
| Closed | Coder, AI Enablement Engineer | https://jobs.ashbyhq.com/coder/44d219cc-c54f-48f6-a118-17909461ed30 | Ashby returns no posting |
| Closed | LocalStack, AI Enablement Engineer | https://jobs.ashbyhq.com/localstack/15a768f8-c384-4e96-8284-739d57f19bbc | Ashby returns no posting |
| Closed | ID.me, AI Enablement Engineer, IT | https://job-boards.greenhouse.io/idme/jobs/7777672003 | Greenhouse API 404 |
| Closed | Chainguard, AI Enablement Engineer | https://job-boards.greenhouse.io/chainguard/jobs/4604248006 | Greenhouse API 404 |
| Closed | Clover Health, AI Enablement Engineer | https://job-boards.greenhouse.io/cloverhealth/jobs/7800167 | Greenhouse API 404 |
| Closed | Lantern Studios, a posting found in a search on Copilot Studio | https://job-boards.greenhouse.io/lanternstudiosinc/jobs/4973811008 | Greenhouse API 404 |
| Closed | BTSE, AI Enablement Engineer | https://jobs.lever.co/BTSE/f12d531b-7e24-4db8-bf27-60ef6a2c2ca2 | Lever API 404 |
| Closed | Jobgether (a job aggregator), Sr. AI Enablement Engineer | https://jobs.lever.co/jobgether/b2da47e5-d635-47f8-80f2-9944c6e228ba | Lever API 404 |
| Closed | Jobgether (a job aggregator), AI Enablement Engineer | https://jobs.lever.co/jobgether/e3ed9d9e-b98d-42e4-bfe3-66a3f316d9fe | Lever API 404 |
| Closed | enroute, AI Enablement Engineer | https://apply.workable.com/enroute/jobs/view/952C243043 | Workable 404 |
| Closed | McGraw Hill, AI Enablement Engineer (a job board's copy) | https://www.edtech.com/jobs/ai-enablement-engineer-69113 | HTTP 410, no longer available |
| Closed | Conagra Brands, Automation Enablement Engineer | https://careers.conagrabrands.com/us/en/job/Req-035780/Automation-Enablement-Engineer | HTTP 410 |
| Not listed | Fabletics, AI Enablement Engineer | https://fabletics.wd1.myworkdayjobs.com/en-US/fabletics/job/AI-Enablement-Engineer_R8529 | Its Workday search for the title returns 0 jobs |
| Not listed | Brooks Automation, AI Enablement Engineer | https://brooksauto.wd1.myworkdayjobs.com/en-US/Brooks_External_Site/job/AI-Enablement-Engineer_R9154-1 | Not in its Workday search (21 results) |
| Not listed | Stord, Forward Deployed Engineer, AI Enablement | https://stord.wd503.myworkdayjobs.com/stord_external_career/job/remote-united-states/forward-deployed-engineer--ai-enablement_jr102209 | Not in its Workday search (21 results) |
| Not listed | Topgolf, AI Enablement Engineer | https://topgolf.wd501.myworkdayjobs.com/topgolfcareers/job/tg---hq---dallas-office/ai-enablement-engineer_jr2023-23049 | Its search returns 1 other job |
| Not listed | Arlo, Senior Partner Enablement Engineer | https://arlo.wd12.myworkdayjobs.com/en-US/External_Careers/job/Senior-Partner-Enablement-Engineer_JR100367 | Not in its Workday search (16 results) |
| Not listed | Cato Networks, Product Enablement Engineer (a job board's copy, not opened) | https://builtin.com/job/product-enablement-engineer/9198242 | Not on Cato's Greenhouse board |
| Not listed | LiveKit, Technical Enablement Engineer (a job board's copy, not opened) | https://www.indexventures.com/startup-jobs/livekit/technical-enablement-engineer/ | Not on LiveKit's Ashby board |
| Not listed | LaunchDarkly, Technical and Agentic Enablement Lead (a job board's copy, not opened) | https://careers.redpoint.com/companies/launchdarkly/jobs/77540372-technical-and-agentic-enablement-lead | Not on its Greenhouse board (29 jobs) |
| Not listed | n8n, Internal AI Enablement Lead (a job board's copy, not opened) | https://www.workingnomads.com/jobs/internal-ai-enablement-lead-n8n | Not on n8n's Ashby board |
| Refused | QTS, Enterprise AI Enablement Engineer II | https://qtsdatacenters.wd5.myworkdayjobs.com/en-US/QTS/job/US-TX-Irving-DAL1/Enterprise-AI-Enablement-Engineer-II_R2026-2500-1 | HTTP 429 with a CAPTCHA page, twice; QTS's own search for enablement listed no such job |
| Refused | Abbott, Sr. AI Enablement Specialist | https://abbott.wd5.myworkdayjobs.com/en-US/abbottcareers2/job/Sr-AI-Enablement-Specialist_31166399 | HTTP 429 with a CAPTCHA page, 3 tries |
| Refused | Edenred, AI Enablement Engineer (all genders) | https://edenpeople.wd3.myworkdayjobs.com/en-US/Edenred_Careers/job/AI-Enablement-Engineer--all-genders-_JR020706 | HTTP 429 with a CAPTCHA page, 2 tries |
| Refused | Volaris Group, Technology Enablement Engineer | https://volarisgroup.wd3.myworkdayjobs.com/en-US/WynneNA/job/Technology-Enablement-Engineer_R67232 | HTTP 429 with a CAPTCHA page |
| Refused | Reddit r/Training thread | https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/ | The fetch tool refuses www.reddit.com |
| Refused | Articulate community thread on a trainer interview | https://community.articulate.com/discussions/building-better-courses/interview-tip | HTTP 403 |
