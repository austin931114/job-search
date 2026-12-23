# Interview Intel: Machinify, Migration Discovery Analyst

**URL:** https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009
**Legitimacy:** High Confidence
**Report:** [128](../reports/128-machinify-2026-12-22.md)
**Tracker:** #128, score 3.8/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 14 employer pages, 8 news and other (0 candidate reports in all, 0 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no candidate report was found for any Machinify role (Indeed refused the read, and the Glassdoor, Blind, Reddit and Mandarin searches could not run); Machinify's candidate notice describes how its interviews are run.

**Location (read first):** the visible posting says only "US", but the job data behind it lists the office as Dallas, TX and the work arrangement as On-site (as of 2026-12-23; [2]). It is the only Dallas on-site job on the board, and it lacks the "Work from anywhere in the US!" line that 34 of 54 Machinify jobs carry ([3]). Under the location rule in the tracker note, an on-site Dallas job means withdrawing unless the recruiter confirms remote work. Machinify's tags are not fully consistent (an onsite DRG Reviewer job near Nashville is coded "Remote - US"; [5]), so ask before deciding.

## The 15-minute version (More important)

- First, settle the location in the recruiter call (see above). Everything else depends on it.
- What decides this loop [inferred from JD]: careful discovery for client migrations after the mergers. The analyst works with the Director, Value Creation and Integration, reads questionnaires, contracts, playbooks, legacy system data and meeting notes, catches what is missing or contradicts another source, and writes the Client, Data Engineering and Configuration Requirements and a Customer Service template, plus feature requirements for Product with the client's volumes as evidence (as of 2026-12-18; [1]). No reports either way on how this is tested.
- The one thing to practice [inferred from JD]: take two sources that disagree (a contract says one thing, the legacy data shows another) and turn them into a requirement, an open question with an owner and a date, and a Jira ticket linked to the requirement. Machinify may use work samples, and you may not use AI tools in an interview unless the interviewer allows it (as of 2026-12-01; [6]).
- Biggest gap: no payment integrity or claims work (DRG, APC), no Jira, Notion, Smartsheet or Miro in your CV, and engineering titles rather than analyst ones (report 128). Honest answer: say so, then show requirements turned into specs, gaps you caught, and AI skills you built.
- Why us: Machinify combined The Rawlings Group, Apixio's payment integrity business and VARIS under one name in 2025 ([13]), then bought Performant for about $670 million, closing on 2025-10-21 ([15], [16]). This job moves those clients from the legacy platforms onto the Machinify Platform ([1]).

## Interview steps, in order (More important)

Typical: not reported; no candidate report was found. Machinify's candidate notice says interviews are on video with the camera on and the background visible, some are in person, recordings or transcripts may be kept, online assessments, coding exercises and work samples may be used, and AI may help prepare questions and evaluate answers while a person makes the decision (as of 2026-12-01; [6]). Time to offer: not reported. After an offer is accepted: background checks, drug tests where lawful, credit history for some roles, and screening against regulatory and exclusion lists ([6]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application questions | Referral, US work authorization, sponsorship, US residence; no salary question | None | Eligibility | [2] employer page |
| 2 | Recruiter screen | Video, camera on; length not reported | Recruiter | Fit and location | [6] employer page (format only) |
| 3 | Hiring manager interview | Video; content not reported | Likely the Director, Value Creation and Integration [inferred from JD] | Not reported | [1] employer page |
| 4 | Work sample or assessment | Possible; kind and length not reported | Not reported | Not reported | [6] employer page (says they may be used) |
| 5 | Panel or final round | Not reported | | | No source |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe: not reported.
- Likely questions [inferred from JD]: Can you work from Dallas? Why payment integrity? Walk me through requirements you have written. Which AI tools do you use every day? Have you used Jira?
- Follow-up depth: not reported.
- What a strong answer shows:
  - You ask about the work location first, and decide by the location rule in the tracker note.
  - Pay: posted $110,000 to $130,000 plus an annual bonus ([1]); the form had no salary question. Machinify hires for several levels and may offer a different role or range ([1]).

### Hiring manager: discovery and requirements (More important)
- What they probe [inferred from JD]: discovery from questionnaires, contracts, playbooks, legacy data and meetings; catching gaps and contradictions; structured requirement documents; running, recording and transcribing meetings and following each action item to closure; workarounds when the platform cannot yet do something; Jira tickets for configuration, data engineering, defects and feature requests ([1]).
- Likely questions [inferred from JD and report 128]:
  - A client's questionnaire says eligibility files come weekly, but the legacy data shows daily files. What do you do?
  - How do you run and document a discovery meeting so nothing is lost?
  - How do you write a requirement that Data Engineering can build and test?
  - The platform cannot do something a client needs at go-live. How do you make the case to Product, and what workaround do you design?
- Follow-up depth: not reported.
- What a strong answer shows:
  - A requirement with an ID, its source, and an acceptance test; open items with an owner and a date; a log of risks, assumptions, issues and dependencies, the RAID log the Implementation Manager posting names ([12]).
  - The client's real process and volumes as the evidence for a feature request ([1]).
  - Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Leadership] Technical lead and product owner at Proptimal.

### Work sample or assessment (More important)
- What they probe: Machinify says it may use online technical assessments, coding exercises and work samples, without saying which roles get them ([6]). No reports either way.
- Likely tasks [inferred from JD]: turn a contract excerpt and a data file into requirements and open questions; write a short client meeting recap with action items; map legacy fields to the new platform; check a sample letter against the client's requirements.
- Follow-up depth: not reported.
- What a strong answer shows: ask whether AI tools are allowed, and work by hand if not ([6]); a checklist, a mapping table and a one-paragraph summary a client can read.

### Migration and data readiness (More important)
- What they probe [inferred from JD]: legacy system data review, data readiness, testing, go-live, mail room readiness, and checking letters for accuracy after go-live ([1]). The Core Migrations engineers reverse-engineer undocumented SSIS packages and SQL Server stored procedures, rebuild them as Airflow and Spark jobs, check the migrated output against the source row by row, and drive user acceptance testing to sign-off, expecting dozens of future migrations (as of 2026-06-30; [11]).
- Likely questions [inferred from JD]: How do you know a migrated client is ready to go live? How would you check that letters from the new platform match the old ones? What would you compare between the old and new outputs?
- Follow-up depth: not reported.
- What a strong answer shows: a parallel run on the same claims; counts and totals compared; letter samples checked field by field; sign-off criteria agreed before testing starts (the `reconcile` and `quality` subjects).

### Domain words: claims and payment integrity (More important)
- What they probe: DRG and APC claims auditing is a preferred qualification ([1]); no reports either way.
- What to know: an MS-DRG groups an inpatient stay by its principal diagnosis, other diagnoses and procedures, and Medicare pays a per-discharge rate times the DRG's weight ([19]). APCs belong to Medicare's payment system for hospital outpatient care ([20]). Machinify's products cover coordination of benefits, third-party liability (subrogation), audits before and after payment, claims editing and pricing, and pharmacy ([8]).
- Likely question [inferred]: What is payment integrity, and why does a health plan pay for it?
- Follow-up depth: not reported.
- What a strong answer shows: a plain two-sentence answer, and an honest note that claims work is new to you and what you learned for this interview.

## Values and the behavioral round (More important)

- Stated values: Ask Why; Think Big; Be Humble; Optimize for Customer Impact; Deliver Results (as of 2026-12-23; [7]).
- What the round looks for: not published. AI may help prepare questions and evaluate answers against the role's criteria, and a person decides ([6]), so answers that hit the posting's duties directly should score best [inferred]. Style: not reported; use STAR.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: catching what did not match (Ask Why).
  - [Leadership] Technical lead and product owner at Proptimal: requirements turned into specs (Deliver Results).
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: reusable AI with a human check (Think Big).
  - [Reporting] KPI dashboards for Aden: evidence for decisions (Optimize for Customer Impact).

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: payment integrity software and services for health plans: Coordinate (coordination of benefits), Subrogate (third-party liability), Audit (chart and claim review before and after payment, including DRG, inpatient, outpatient and itemized bills), Pay (claims editing and repricing) and Pharmacy (as of 2026-12-23; [8]). The home page claims 90+ customers including 18 of the top 20 health plans, 270 million lives, and more than $7 billion a year in savings and recoveries ([9]); the posting says 85+ health plans ([1]). Head office: 8333 Douglas Ave., Dallas ([6]). Owned by New Mountain Capital since 2025 ([13]).
- (More important) The team: the Support department ([2]). The job moves clients from the legacy platforms onto the Machinify Platform and standardizes processes across the merged companies, working with Product, Engineering, Operations, Training, Client Success and the mail room ([1]). Performant's Lathrop, CA office handles mail and correspondence on-site ([4]).
- (More important) Mergers and news: on 2025-01-10 New Mountain agreed to buy Machinify and combine it with The Rawlings Group, Apixio's payment integrity business and VARIS: more than $500 million in revenue, more than 2,000 employees and more than 60 health plans ([13]). A new brand followed on 2025-02-20 ([14]). The Performant deal was announced on 2025-08-01 at $7.75 a share, about $670 million ([15]), and closed on 2025-10-21, when Performant left Nasdaq ([16]). Genetic testing review was added, building on InformedDNA's payment integrity business (2026-07-13; [17]). Axios Pro reported on 2026-07-24 that New Mountain is looking to sell Machinify ([18]); read only as a search summary of a paywalled page, so unconfirmed. Layoffs: no search could run.
- Leadership: CEO David Pierre; CTO Prasanna Ganesan; a Chief Product Officer and a Chief Transformation Officer (as of 2026-12-23; [10]).

## Five questions to ask (More important)

1. The job data lists Dallas and on-site, while the page says US. Is the role remote, and if not, how many days a week in the office? [2], [3]
2. Which legacy platform moves first: Rawlings, VARIS, Apixio or Performant, and how many clients are in the current wave? [1], [13], [16]
3. How do the discovery documents hand off to the Core Migrations engineers who check output row by row? [11]
4. Where does the mail room sit, and how are letters checked after go-live? [1], [4]
5. Which reusable AI skills has the team built in Claude or Copilot so far, and how are they reviewed? [1]

## Site topics to study for this job (More important)

Study sheet for the job family: [Implementation, technical account and customer success](../../site/prepare.html?job=implementation)

In order of importance:
- More important: [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`: the location question comes first.
- More important: [Discovery: what does the customer need?](../../site/subject.html?id=discovery) `discovery`: discovery is in the job title.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: structured requirements and templates.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: sources that contradict each other; old and new outputs compared.
- More important: [Agile, Scrum and requirements](../../site/subject.html?id=pm-agile) `pm-agile`: requirements that can be tested, and Jira tickets.
- More important: [Risk, issues and change control](../../site/subject.html?id=pm-risk) `pm-risk`: open items, workarounds and changes.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: data readiness and letter checks.
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: training and go-live.
- More important: [Consulting, scope, and feedback to the product team](../../site/subject.html?id=advise) `advise`: feature requests to Product with evidence.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: plain-language explanations are named.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: Claude and Copilot daily, and the rule against AI in interviews unless allowed.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Jira; Notion, Smartsheet and Miro.
- More important: [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`: HIPAA and claims data basics.
- Less important: [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change`: migration plans with a way back.
- Less important: [Scope, schedule and critical path](../../site/subject.html?id=plan) `plan` and [Stakeholders and status reports](../../site/subject.html?id=pm-people) `pm-people`: go-live dates and updates.
- Less important: [SQL](../../site/subject.html?id=sql) `sql` and [Excel](../../site/subject.html?id=excel) `excel`: not named in the posting; this site's implementation sheet counts SQL tests in 6 of 8 and Excel tests in 4 of 8 implementation analyst loops at other employers ([21]).
- Less important: [Architect, partner, account manager, implementation, integration, delivery and enablement interviews](../../site/subject.html?id=rounds-similar) `rounds-similar` and [Analyst interviews, employer by employer](../../site/subject.html?id=rounds-analyst) `rounds-analyst`: how such loops run elsewhere.
- Less important: [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks`: background, drug, credit and exclusion list checks after an offer.
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Payment integrity basics: DRG and APC audits, coordination of benefits and subrogation. No site text mentions them.
- Letters and the mail room: letter templates, print and mail readiness, and checking letters after go-live. No site text covers correspondence checks.
- Discovery for a client migration after a merger: an inventory of how each client works on the legacy platform, mapped to the new one. `discovery` is about a first sales or customer talk, not a migration.

## Gaps and how to answer them (Less important)

- Remote or on-site: the job data says on-site in Dallas ([2]). Ask, and withdraw if on-site work is required (tracker note).
- Analyst title (report 128): "My titles were in engineering, but as technical lead and product owner I turned requirements into specs and caught the gaps between sources."
- Jira, Notion, Smartsheet and Miro (report 128): not in your CV. GitHub reviews and issues are the closest; say so, then explain how Jira issues, workflows and links work (the `worktools` subject).
- Payment integrity, DRG and APC (report 128): none. Learn the domain words above and say what you learned.
- Client meeting capture (report 128): not named in your CV. Describe how you would run, record and summarize a meeting, and track each action item to closure ([1]).

## Sources (Can skip)

1. Machinify (Greenhouse), "Migration Discovery Analyst", https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009, first published 2026-12-18, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Machinify, Greenhouse job data with the application questions, https://boards-api.greenhouse.io/v1/boards/machinifyinc/jobs/4559279009?questions=true, read 2026-12-23. employer page
3. Machinify, Greenhouse job list, https://boards-api.greenhouse.io/v1/boards/machinifyinc/jobs?content=true, read 2026-12-23. employer page
4. Machinify (Greenhouse), Lathrop, CA operations job, https://job-boards.greenhouse.io/machinifyinc/jobs/4467347009, read 2026-12-23. employer page
5. Machinify (Greenhouse), "DRG Reviewer", https://job-boards.greenhouse.io/machinifyinc/jobs/4110479009, read 2026-12-23. employer page
6. Machinify, "Candidate Privacy Notice", https://www.machinify.com/candidate-privacy-notice/, updated 2026-12-01, read 2026-12-23. employer page
7. Machinify, "Careers", https://www.machinify.com/careers/, read 2026-12-23. employer page
8. Machinify, "Products", https://www.machinify.com/products/, read 2026-12-23. employer page
9. Machinify, home page, https://www.machinify.com/, read 2026-12-23. employer page
10. Machinify, "About", https://www.machinify.com/about/, read 2026-12-23. employer page
11. Machinify (Greenhouse), "Staff Data Engineer, Core Migrations", https://job-boards.greenhouse.io/machinifyinc/jobs/4303034009, 2026-06-30, read 2026-12-23. employer page
12. Machinify (Greenhouse), "Implementation Manager", https://job-boards.greenhouse.io/machinifyinc/jobs/4173762009, read 2026-12-23. employer page
13. New Mountain Capital, release on acquiring Machinify and combining it with a payment platform, https://www.newmountaincapital.com/new-mountain-capital-to-acquire-machinify-and-combine-with-leading-healthcare-intelligence-and-payment-platform/, 2025-01-10, read 2026-12-23. news
14. Machinify, "Machinify Unveils New Brand Identity", https://www.machinify.com/resources/machinify-unveils-new-brand-identity/, 2025-02-20, read 2026-12-23. employer page
15. Performant Financial, Form 8-K exhibit 99.1 on the merger agreement (SEC), https://www.sec.gov/Archives/edgar/data/1550695/000155069525000061/exhibit9911.htm, 2025-08-01, read 2026-12-23. news
16. Machinify, "Machinify Completes Acquisition of Performant Healthcare", https://www.machinify.com/resources/machinify-completes-acquisition-of-performant-healthcare/, 2025-10-21, read 2026-12-23. news
17. Business Wire (via FinancialContent), Machinify adds genetic testing expertise, https://www.financialcontent.com/article/bizwire-2026-7-13-machinify-adds-genetic-testing-expertise-to-its-comprehensive-payment-intelligence-platform, 2026-07-13, read 2026-12-23. news
18. Axios Pro, New Mountain Capital selling Machinify, https://www.axios.com/pro/health-tech-deals/2026/07/24/new-mountain-capital-selling-machinify, 2026-07-24, read as a search summary of a paywalled page 2026-12-23. news
19. Centers for Medicare and Medicaid Services, MS-DRG classifications and software, https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software, read 2026-12-23. news and other
20. Centers for Medicare and Medicaid Services, Hospital Outpatient PPS, https://www.cms.gov/medicare/payment/prospective-payment-systems/hospital-outpatient, modified 2026-11-05, read 2026-12-23. news and other
21. This site, implementation study sheet in site/data/paths.js, https://github.com/austin931114/job-search/blob/main/site/data/paths.js, read 2026-12-23. news and other
