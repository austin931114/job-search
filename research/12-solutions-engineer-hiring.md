# Solutions, sales, customer success, and forward deployed engineer hiring

Research for eight customer-facing technical roles applied to in December 2026. It covers what each hiring process tests and what each role needs to know. Practice pages built from it are in `../solutions-prep/`.

Only GitLab publishes a detailed process for its roles. GitLab's Customer Success Engineer (CSE) process has seven stages: a written questionnaire before any team interview, and a 60-minute panel built around a live demonstration. Rescale and Schneider Electric publish generic stage lists. The other five employers publish values and postings but no interview stages. For those five, the only stage information comes from candidate reports, and it covers format only.

Each claim is labelled by source: **employer** (the employer's own site, handbook, or applicant system), **vendor docs** (product documentation), **candidate report** (Glassdoor or similar, format only), or **advice** (a judgment made in this note). All pages were read on 2026-12-16 unless a line says otherwise.

## How the research ran

- A deep-research workflow with 103 agents fetched 21 sources and pulled 80 claims from them. It verified the top 25 with three independent checks each: 21 were confirmed 3 to 0, none were refuted, and 4 were left unverified because the model's usage limit stopped their checks. Its synthesis step failed for the same reason, so this note was written from the verified claims and the raw extracted claims.
- One follow-up round with 2 agents filled the gaps on postings, values, and interview formats.
- 9 content agents read vendor documentation for the quiz, terms, and study guide. Each question cites the page its fact comes from. Their findings that change what to study are summarized under "What the product documentation showed".
- No search for leaked or copied interview questions was run. Candidate reports were read only for the number and kind of rounds. Glassdoor blocked direct reads, so the reports come from search-result snippets, most with no date.

## What the research could not answer

- The content and scoring of GitLab's CSE written questionnaire, and the demo guidance the recruiter sends before the CSE panel.
- Interview stages published by Sumo Logic, Dataiku, Outreach, Affirm, or Ramp. None of them has a hiring-process page.
- Candidate reports for the exact roles at Sumo Logic (PreSales Solutions Engineer), Affirm (Client Success Support Specialist II), Ramp (Technical Consultant, NetSuite), Rescale (Customer Success Engineer), or Schneider Electric (EOEM Strategic Account Specialist).
- How any employer except GitLab scores behavioral answers.
- Whether any of these roles has a SQL, API, or scripting screen. No candidate report for these customer-facing roles mentions one.
- The full text of Schneider Electric posting 144414. careers.se.com returned HTTP 403 to automated reads.
- Schneider Electric's value definitions. The six IMPACT names come from search-index text of the careers page, not from a page that was opened.
- Several GitLab handbook pages need a sign-in, including the Customer Success Manager and Technical Account Manager pages.

## The roles

| # | Employer | Role as posted | Kind | Base pay as posted | Source |
|---|---|---|---|---|---|
| 1 | Sumo Logic | PreSales Solutions Engineer, Remote US, req 4108 | Pre-sales, supports the MSSP account executive team | $114,000 to $133,000 | employer, https://job-boards.greenhouse.io/sumologic/jobs/8318216 |
| 2 | Dataiku | Sales Engineer (East), Remote US. No "Sales Engineer II" title was found | Pre-sales | $128,000 to $160,000 plus commission | employer, https://job-boards.greenhouse.io/dataiku/jobs/6275323004 |
| 3 | GitLab | Customer Success Engineer | Post-sale, technical | Not read | employer, https://handbook.gitlab.com/job-description-library/sales/customer-success-engineer/ |
| 4 | Outreach | Forward Deployed Engineer, Onboarding Services, US remote | Post-sale onboarding and implementation | $90,000 to $110,000 | employer, https://jobs.lever.co/outreach/752b3b1a-dcee-4c74-844d-c17705f46f37 |
| 5 | Affirm | Client Success Support Specialist II, Remote US, posted 2026-12-11 | Merchant support | $100,000 to $120,000 in CA, WA, NY, NJ, CT; $89,000 to $109,000 elsewhere. New hires usually start at the bottom | employer, https://job-boards.greenhouse.io/affirm/jobs/8219403003 |
| 6 | Ramp | Technical Consultant, NetSuite: a Commercial posting (2+ years) and a Strategic posting (4+ years, 3+ years of NetSuite OneWorld) | Post-sale implementation | Commercial: $124,560 to $171,270 nationwide plus equity. The Strategic posting states $219,600 to $335,500 with a "75/25 split", and its tier labels are inconsistent | employer, https://jobs.ashbyhq.com/ramp/178290e1-ee61-43e1-8781-b82d00f77218 and https://jobs.ashbyhq.com/ramp/741dde51-4691-4a65-9dd5-44d01a887779 |
| 7 | Rescale | Customer Success Engineer, Remote in the US, posted 2026-07-22. Requires being a U.S. Person | Post-sale, technical | $110,000 to $150,000 plus equity | employer, https://jobs.ashbyhq.com/rescale/f520b63c-fc7d-4667-85bb-bd7b591a4eab |
| 8 | Schneider Electric | EOEM Strategic Account Specialist, 144414, Remote US | Order management and account support in SAP and Salesforce | $86,400 to $129,600 including short-term incentives | `01-job-search-2026-12-14.md`, row 11. Not re-read today |

Inner Work's AI Engineer application is in the same list of applications. It is an engineering role, not a customer-facing one, so it is left out of this track.

Advice: confirm the base pay for Ramp's Strategic posting and for Schneider 144414 with the recruiter. Both ranges include variable pay.

## What each hiring process tests

### GitLab, Customer Success Engineer (employer)

Source: https://handbook.gitlab.com/job-description-library/sales/customer-success-engineer/ (the old `/job-families/` path redirects there; last modified 2026-09-24). Verified 3 to 0.

| Stage | Length | What it tests |
|---|---|---|
| 1. Recruiter screen | 30 minutes | Motivation, experience with each skill in the job description, STAR questions, simple skills questions, location, notice period, pay range (from the candidate FAQ, which gives 30 to 40 minutes) |
| 2. Written assessment | Not stated | A written questionnaire, sent after the recruiter screen and submitted before any team interview. Topics and scoring are not published |
| 3. Hiring manager | 30 minutes | Not described beyond the title |
| 4. Peer | 30 minutes | Not described beyond the title |
| 5. Panel | 60 minutes | A live demonstration prepared from guidance the recruiter sends, then discussion and questions. Usually the hiring manager and two CSE team members |
| 6. Executive | 30 minutes | With the Senior Director of Customer Success |
| 7. References and background check | | Three references, at least one a past manager |

What the CSE page asks for: experience with a GitLab use case (SCM, CI, CD, DevSecOps, Agile Planning), skill with DevSecOps or similar technical tools, development or systems engineering experience, and strong presentation and written communication. The Associate level needs only familiarity with the use cases. Its performance indicators are net ARR (retention and expansion) and customer success metrics. The page names no specific features such as runners, SAST, or DORA metrics.

The pre-sales counterpart shows how GitLab tests a demo. The Solutions Architect page (https://handbook.gitlab.com/job-description-library/sales/solutions-architect/, last modified 2026-05-08) links a Demo Guide (https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/, no date on the page). That guide describes a 60-minute mock customer meeting:

- 10 to 15 minutes of introductions and discovery, then a 20 to 30 minute tailored demo of 2 or 3 product areas, then 15 to 20 minutes of discussion and questions.
- The customer is fictional: a large financial services firm with several thousand developers and a recent security incident. Panelists play a DevOps director, an engineering and operations executive, and a CISO.
- The candidate gets a provisioned GitLab.com group at the Ultimate tier. Some features must be enabled first.
- It is scored on preparation, discovery skills, value articulation, customer engagement, industry application, demo effectiveness, and remote presence.

Advice: the CSE panel guidance is not public, so practice for the CSE panel as if it were this SA format, a short discovery followed by a tailored demo.

How GitLab scores interviews (employer, https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/, updated 2026-11-12):

- Interviewers ask "tell me about a time" questions and expect Situation, Task, Action, Result. They check that each story is clear, finished, and has a measured result. They also ask hypothetical questions.
- Each interviewer rates values alignment on the feedback form. Outside Engineering, scorecards use Strong Yes, Yes, No, Strong No, list pros and cons, and are due within 24 hours.
- An interview is about 5% introductions, 80 to 85% interviewer questions, and 5 to 10% candidate questions.
- Interviewers cannot see each other's scorecards. Interviews after the recruiter screen are on camera.

### Sumo Logic, PreSales Solutions Engineer

- Employer: the posting describes presentations, product demonstrations, and Proof of Value (POV) technical evaluations, and leading technical validation in the POV phase. Verified 3 to 0.
- Employer: hands-on security knowledge is required: SIEM and log management, IDS/IPS, network and endpoint security, threat detection, incident response, MSSP and MDR, threat feeds, CASB. Verified 3 to 0.
- Employer: preferred qualifications are open-source collectors (Telegraf, Fluent Bit, Fluentd, OpenTelemetry), Kubernetes, Docker, or Lambda, knowledge of competing tools (Splunk, Datadog, Elastic, New Relic), and leading POVs. AWS, GCP, or Azure experience is required. Verified 3 to 0.
- Employer: the posting names no sales method and no interview stages. Its only stated trait is "self-motivated and curious".
- Candidate report: only sales-side reports from 2014 and 2015 were found, each with a presentation late in the process. None is for a solutions engineer.

### Dataiku, Sales Engineer (East)

- Employer: the posting names AWS Bedrock, Vertex AI, LangChain, PyTorch, and RAG among the tools. It lists no interview stages, and the careers page publishes no process.
- Candidate report (4 reports, Glassdoor snippets, 2021 to May 2026): a recruiter call, a hiring manager call, a prepared exercise, then a leadership or culture round. For Sales Engineer the exercise is a role-play demo to a two-person panel. For Customer Success it is a mock quarterly business review, and for Solutions Consultant a platform case study.

### Outreach, Forward Deployed Engineer, Onboarding Services

- Employer: post-sale onboarding and implementation, not pre-sales. The engineer owns configuration and prompt engineering of five Outreach AI Agents (Research, Revenue, Personalization, Deal, Meeting Prep). Verified 3 to 0.
- Employer: performance is measured on on-time go-live, delivery within budget and margin, project utilization, customer sign-off and satisfaction, and AI Agent adoption at handoff. Verified 3 to 0.
- Employer: 3 to 5 years in a customer-facing technical role and hands-on AI agent experience are required. Sales engagement, CRM administration (Salesforce, Dynamics), and integrations are preferred. The posting mentions no SQL, scripting, REST APIs, webhooks, OAuth, SSO, or SCIM. Verified 3 to 0.
- Employer: the posting lists no stages. It says AI tools may help review applications and that humans make the final decisions.
- Candidate report (4 reports, Glassdoor snippets, undated): an HR call, a 30-minute hiring manager call, then a panel demo or mock presentation. Two reports say the candidate demos a product of their own choice. None is for this role.

### Affirm, Client Success Support Specialist II

- Employer: asks for 2+ years in account management or client success, and Salesforce. The careers page says AI tools help recruiters and that humans make all hiring decisions. No stages are published.
- Candidate report: only reports for analyst roles were found (a SQL case, a take-home, a presentation). Nothing for client success.

### Ramp, Technical Consultant, NetSuite

- Employer: neither posting lists stages. The careers page says "We only hire builders", and the only hiring test it names is whether you would join this person's company.
- Candidate report (3 reports, Glassdoor snippets, undated; Customer Success Manager, Customer Activation Manager, Product Operations): a prepared case presentation to a mock client, as an onboarding or kickoff deck. None is for the NetSuite role.

### Rescale, Customer Success Engineer

- Employer (https://rescale.com/company/careers/): a human reviews each resume, then a recruiter call, a 45-minute hiring manager interview, and a final stage with several team members that "may" include an assessment, then the offer. Rescale is the only employer here besides GitLab and Schneider that publishes stages.
- Employer: the posting asks for 2+ years in a customer-facing role, prefers HPC experience, and describes owning the technical relationship, leading deployment and user training, and onboarding new customer workflows.
- Candidate report: Solutions Architect and HPC Support reports mention a technical task and a long final panel (one says 5 hours). None is for CSE.

### Schneider Electric, EOEM Strategic Account Specialist

- Employer (https://careers.se.com/hiring-tips-processes, no date): application, then interviews with recruiters, hiring managers, and team members, with extra assessments for some roles, then an offer. It advises asking about the interview style in advance and preparing 4 or 5 project examples.
- Employer blog (2025-07-21, a US services role): two stages, first the hiring manager and then a second manager. Read only as a search snippet; the page returned 403.
- Candidate report (Glassdoor, a presales role in Malaysia, about 2020): 3 rounds, HR, hiring manager, and sales leader. Not the same role or country.

## Knowledge tested, by topic

The postings and the GitLab process set these depths. Advice: the practice track covers each topic at this depth.

| Topic | Who needs it | Depth | Evidence |
|---|---|---|---|
| Discovery and qualification | All pre-sales roles; CSE and onboarding roles for kickoffs and reviews | Run a short discovery: agenda, pain, impact, outcome, decision process, next step | GitLab SA Demo Guide (discovery is a scored area); GitLab Command of the Message and MEDDPPICC pages |
| Demo, POV, objections | Sumo Logic, Dataiku, GitLab, Outreach | A 20 to 30 minute demo tailored to discovered pains; POV success criteria | Sumo Logic posting; GitLab CSE panel and SA Demo Guide; Dataiku and Outreach candidate reports |
| Customer success and onboarding | GitLab, Outreach, Rescale, Ramp, Affirm | Health, adoption, escalation, go-live, renewal; NRR and GRR | GitLab CSE KPIs (net ARR); Outreach KPIs |
| APIs and integrations | All | REST, status codes, OAuth, SAML and SCIM, webhooks | Every product integrates: CRM sync (Outreach), checkout API (Affirm), ERP sync (Ramp), SSO (GitLab) |
| SQL and scripting | Dataiku, Ramp; any technical screen | Joins, NULLs, window functions; JSON and paginated API calls in Python | Not named in any posting here. Included because a technical screen may use it |
| Logs, SIEM, observability | Sumo Logic | Search language, collectors, Cloud SIEM concepts, OpenTelemetry | Sumo Logic posting |
| DevSecOps and CI/CD | GitLab | `.gitlab-ci.yml`, runners, security scanning, DORA metrics | GitLab CSE use cases |
| Data science platform | Dataiku | Flow, recipes, engines, scenarios, nodes, LLM Mesh | Dataiku posting tools |
| Sales engagement platform | Outreach | Sequences, CRM sync, AI agents | Outreach posting and support docs |
| BNPL merchant integration | Affirm | Checkout, authorize, capture, refund, Affirm.js | Affirm docs |
| NetSuite accounting integration | Ramp | NetSuite records, subsidiaries, sync errors | Ramp NetSuite overview; Ramp postings |
| HPC simulation | Rescale | Jobs, core types, licenses, scaling | Rescale posting (HPC preferred) |
| Order to cash in SAP and Salesforce | Schneider Electric | Sales order, delivery, billing, blocks, cases | Posting summary in `01-job-search-2026-12-14.md` |

## Stated values

| Employer | Values as named | Source |
|---|---|---|
| GitLab | Speed with Quality; Ownership Mindset; Customer Outcomes. Built on a baseline called Culture of Excellence (Excellence in Thought, Excellence in Action, Interpersonal Excellence) | employer, https://handbook.gitlab.com/handbook/company/operating-principles/ (revised 2026-11-02). Verified 3 to 0 |
| Sumo Logic | Win Together; Own It; Stay Hungry; Be Customer Champions | employer, https://www.sumologic.com/company/careers |
| Outreach | Trusted advisors; Win as one team; Take ownership. The posting names them too | employer, https://www.outreach.ai/company/values |
| Affirm | People come first; No fine print; It's on us; Simpler is better; Push the envelope | employer, https://www.affirm.com/careers |
| Dataiku | Diversity of people & perspective; Tolerance & open-mindedness; Accountable camaraderie; Work-life balance; Dedicated to learning; Conscious long-term responsibility | employer, https://www.dataiku.com/careers/ |
| Ramp | Grow without fear; We win when customers win; Amp it up; We're one team; Ramp is built for everyone; Take ownership | employer, https://ramp.com/about-us |
| Rescale | GRIT: Growth Mindset Gets to Great; Run Fast, Own The Outcome; Iterate to Innovate; Team Over Self | employer, https://rescale.com/company/about/ |
| Schneider Electric | IMPACT: Inclusion, Mastery, Purpose, Action, Curiosity, Teamwork | Not confirmed: search-index text of careers.se.com, which returned 403. Definitions for Mastery and Action come only from a third-party job board |

GitLab changed its values framework in mid-2026 (corrected 2026-12-16: the operating principles page was added on 2026-06-10, and the old values page was removed on 2026-10-30). The handbook says CREDIT (Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency) was set aside, "not because those values were wrong", in favor of the three operating principles. The old `/handbook/values/` URL now redirects to the operating principles page. Verified 3 to 0. Advice: preparation material that teaches CREDIT as GitLab's current framework is out of date.

The Ownership Mindset page says the people closest to the work make the decisions and own the result, and lists "It is never someone else's problem" among its behaviors. The Customer Outcomes principle measures success by what changes for the customer, not by activity.

Only GitLab says how behavioral answers are scored (see above). Advice: ownership, customer outcomes, and teamwork appear at almost every employer, so five or six real stories cover most prompts.

## What the product documentation showed

The content agents read vendor documentation on 2026-12-16. Points that change what to study:

- **GitLab DORA metrics** need the Ultimate tier. GitLab counts deployment frequency as the mean of successful production deployments per day, the only DORA metric it computes as a mean. It measures lead time for changes from merge to running in production. Its change failure rate is incidents divided by deployments, and time to restore service is the median time an incident was open. Verified 3 to 0 (https://docs.gitlab.com/user/analytics/dora_metrics/).
- **GitLab webhooks** now recommend a signing token (an HMAC-SHA256 `webhook-signature` header) over the older `X-Gitlab-Token` secret. A webhook is disabled for a while after 4 failures in a row and permanently after 40. GitLab SCIM does not update users, and deprovisioning removes group membership without deleting the account (vendor docs, docs.gitlab.com).
- **Outreach CRM sync** connects over OAuth. It polls the CRM for new records every 10 minutes by default and waits 60 seconds before pushing an update. Salesforce Professional Edition lacks the REST API access that Enterprise and Unlimited include. Tasks created only in the CRM do not sync down, and opportunity edits in Outreach do not sync up (vendor docs, https://support.outreach.io/hc/en-us/articles/204659768).
- **Affirm Direct API:** the merchant sends a checkout object. Affirm approves the customer and returns a `checkout_token` to the confirmation URL. The merchant authorizes with that token and stores the `transaction_id` for capture, void, and refund. Affirm.js starts checkout with `affirm.checkout()` and `affirm.checkout.open()`, in a modal or by redirect (vendor docs, https://docs.affirm.com/payments/docs/direct-api-overview; the first step was verified 3 to 0).
- **Ramp and NetSuite:** card transactions sync as credit card transactions. Reimbursements sync as vendor bills with the employee as the vendor, paid by one bill payment per batch. Accruals for unsynced card transactions sync as journal entries. Vendor sync is two-way, and the integration needs the Ramp Plus plan (vendor docs, https://support.ramp.com/hc/en-us/articles/4435677996947-NetSuite-overview; the research's verification of this page was stopped by the usage limit, and the content agent re-read it).
- **Dataiku scenarios** start manually, through the public API, or by triggers, and triggers run only when the scenario is active. There are five trigger types: time-based, dataset change, SQL query change, after another scenario, and Python. Dataset-change triggers see data changes only on filesystem-like datasets; SQL datasets need a SQL trigger. Several active triggers act as OR. Verified 3 to 0 (https://doc.dataiku.com/dss/latest/scenarios/triggers.html).
- **Sumo Logic search language** is organized into search operators, parse operators, group or aggregate operators, field expressions, math expressions, and transaction analytics. The docs also promote Mobot, an assistant that turns questions into log searches. Verified 3 to 0 (https://www.sumologic.com/help/docs/search/search-query-language/).
- **Idempotency-Key** is still an IETF Internet-Draft (version 09, updated 2026-11-21).

- **Recent changes that make older prep material wrong:** MITRE ATT&CK's Enterprise tactics page no longer lists Defense Evasion; it lists Stealth (TA0005) and Defense Impairment (TA0112). Sumo Logic's help docs moved from help.sumologic.com to www.sumologic.com/help, and Sumo now recommends its OpenTelemetry Collector for most log ingestion. GitLab added a Planner role in 17.7 and defaults new CI/CD variables to masked since 18.3. dora.dev now lists five metrics, while GitLab still shows four. Oracle allows no new token-based authentication integrations from NetSuite 2027.1, and Ramp's NetSuite connection uses it today. Affirm webhooks are configured by Affirm, not by the merchant, and are not resent.
- **Pages that could not be read:** support.gitlab.com and Affirm's merchant help center (businesshub.affirm.com) refused automated reads; the GitLab pages were read in a browser, and nothing in the track depends on the Affirm help center. GitLab's Command of the Message detail is now internal to GitLab.

Each quiz question links the page its fact comes from. Where a content agent could confirm a fact only in part, the question's explanation is limited to what the cited page states.

## How the practice track uses this

| Finding | Page in `../solutions-prep/` |
|---|---|
| GitLab CSE and SA panels are a live demo, with discovery scored | Scenarios: demo planning and discovery items; guide sections 1 and 2 |
| GitLab CSE has a written questionnaire before the team interviews | Scenarios: 4 written replies with model answers |
| Post-sale roles are measured on go-live, adoption, and net ARR | Guide section 3; scenario items on red health and blocked go-live |
| Each employer publishes values; GitLab scores STAR answers on a scorecard | Behavioral drill: value matching for 8 employers and a STAR story builder; guide section 5 |
| Each role's product | Quiz topics and guide sections 6 to 10 |

## Track contents and data check (2026-12-16)

134 quiz questions in 9 topics (discovery 13, demo 13, customer success 14, APIs 15, SQL and scripting 11, Sumo Logic 14, GitLab 14, Dataiku 13, other products 27), 25 scenarios (10 most and least effective, 7 planning, 4 ordering, 4 written replies), 244 term cards, a 10-section study guide, and a behavioral drill with 8 employers, 27 matching items, and 12 story prompts. A Node script loaded every data file and found no duplicate ids, no broken term links, and no question without 4 options, a reason for each option, and a source link.

## Sources

Employer pages: the GitLab handbook (customer success engineer, solutions architect, conducting a GitLab interview, candidate FAQ, operating principles) and the GitLab SA Demo Guide; the postings on Greenhouse (Sumo Logic, Dataiku, Affirm), Lever (Outreach), and Ashby (Ramp, Rescale); careers or values pages for Sumo Logic, Outreach, Affirm, Dataiku, Ramp, Rescale, and Schneider Electric. Vendor documentation: docs.gitlab.com, help.sumologic.com and sumologic.com/help, doc.dataiku.com, support.outreach.io, docs.affirm.com, support.ramp.com. Candidate reports: Glassdoor search snippets for Dataiku, Outreach, Ramp, Rescale, Schneider Electric, and Sumo Logic, used for format only.
