# Interview Intel: Fieldguide, Implementation Analyst

**URL:** https://jobs.ashbyhq.com/fieldguide/90964e57-fed2-457b-9119-dd09f4249d35
**Legitimacy:** High Confidence (when evaluated on 2026-12-18; the posting has since come down, see below)
**Report:** [037](../reports/037-fieldguide-2026-12-18.md)
**Tracker:** #37, score 3.7/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews (read as search summaries), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 1 1point3acres post (in English; visible summary only, the rest needs a sign-in), 0 other candidate reports, 9 employer pages, 8 news and other (5 candidate reports in all, 4 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, panel-mixed
**Evidence strength:** Weak: Fieldguide publishes no interview steps; 4 Glassdoor reports read as search summaries and 1 1point3acres post read as its visible summary, all for engineering, recruiting or forward deployed roles, none for implementation. Zhihu and Xiaohongshu searched 2026-12-23, none found.
**Process in one line:** not known for this title; for this job expect a first screen, a hiring manager or team interview on the Director of Implementation's team, and perhaps a SQL or Excel test, about 3 rounds [inferred from JD and other employers]; engineering reports add a coding round and once a CTO call [candidate reports only, 2024 to 2026], and one engineer's process took about 1 week.
**Study first:** [Onboarding and customer success](../../site/subject.html?id=onboarding), [Data quality](../../site/subject.html?id=quality), [When two numbers disagree](../../site/subject.html?id=reconcile)
**Biggest risk:** the posting came down by 2026-12-23 (HTTP 404), so the role may be closed, and if it is open, no implementation title and no financial audit work are the gaps the form already asked about.

**Posting status (read first):** the posting is no longer listed. On 2026-12-23 it is missing from Fieldguide's Ashby job list of 30 jobs, and its page returns HTTP 404 while other Fieldguide job pages load (as of 2026-12-23; [1], [2]). When it was listed, it was remote in the US (San Francisco or Remote (USA), with Salt Lake City also named), asked for 2+ years, and paid $84K to $99K plus equity; it was published 2026-12-11 (as of 2026-12-18; [1]; pay from report 037). The application sent on 2026-12-18 may still be in review. The same title was also posted in April 2026 ([4]), so it may come back.

## The 15-minute version (More important)

- If Fieldguide calls, first confirm the opening is still active. Related open roles on 2026-12-23: Implementation Consultant, Audit, which asks for 3+ years leading financial statement audits including SOX testing, and Product Support Representative, posted 2026-12-22 (as of 2026-12-23; [2]).
- What decides this loop [inferred from JD]: careful setup and data migration. Engagement templates, user roles and permissions; importing trial balances and control matrices; mapping fields; QA before anything reaches the customer; building AI coding agents for repetitive setup (as of 2026-12-18; [1]).
- The one thing to practice: talk through a trial balance import. Fieldguide's help pages say the column headings must use the template's names (case does not matter, and a heading that does not match is a common import error), each account number must be unique, Fieldguide AI suggests a group from the firm's chart of accounts for each account for you to review, and a replaced trial balance keeps the mappings of accounts that are in both files (as of 2026-12-23, date read; [7], [8]). Add your own checks: row counts, duplicates, totals that tie out.
- Biggest gap: no implementation title and no financial audit work; the form asked about audit experience (report 037). Honest answer: say both plainly, then show data migration and validation you have done, and what you learned about SOC 2 and financial audits for this interview.
- Why us: a $75M Series C in February 2026 and a fast run of AI agent launches in 2026 (Field Orchestrator, Field Financials, Fieldguide MCP, Field Auditor for SOX). Implementation analysts are the people who put those into firms' daily work ([12], [15], [16], [18]).

## Interview steps, in order (More important)

Typical: not known for this title. A senior software engineer's process took about 1 week (late 2025; [10]) [candidate reports only, 1 of 5]. No report covers implementation; the rows below come from engineering, recruiting and forward deployed reports (one of them on 1point3acres), and from the posting.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | First screen | Call; length not reported | Recruiter or interviewer | Role fit; time for your questions | [9] candidate report (forward deployed engineer, 2026) |
| 2 | Hiring manager or team interview | Not reported | The role reports to the Director of Implementation | Not reported | [1] employer page (reporting line only, as of 2026-12-18) |
| 3 | SQL or Excel test | Not reported at Fieldguide | | | No Fieldguide source; see the round notes |
| 4 | Coding round | Engineers only: one LeetCode-style medium problem (2025); an onsite coding round in CoderPad on a provided code repository (2026) | Engineer | Coding | [10] candidate report (senior software engineer, 2025); [21] 1point3acres post (staff AI engineer, 2026) |
| 5 | Founder or leader call | Not reported for this title; a CTO reference call before applying (senior engineer, 2024) | CTO | Not reported | [11] candidate report |

## What each round tests, and how to prepare (More important)

### First screen (More important)
- What they probe: a forward deployed engineer's screen (San Francisco, June 2026) was informative about the role and left plenty of time for the candidate's questions ([9]) [candidate reports only, 1 of 5].
- Likely questions [inferred from JD]: Why implementation, and why audit software? Do you have financial audit experience (the form asked)? How do you handle several projects at once?
- Follow-up depth: not reported.
- What a strong answer shows:
  - A plain "no" on audit experience, followed by what you learned: what a trial balance and a control matrix are, and how a SOC 2 or SOX engagement runs.
  - The form asked no salary question. Before any call, read the salary note in [the application draft](../application-drafts/037-fieldguide-2026-12-18.md); the posted range was $84K to $99K plus equity (as of 2026-12-18; report 037) (the tracked draft is now a short stub; the full draft is in `private/application-drafts/037-fieldguide-2026-12-18.md`, not in git).

### Hiring manager or implementation team (More important)
- What they probe [inferred from JD]: configuring engagement templates, user roles and permissions; data migration and validation; translating documented requirements into configuration; QA; testing cycles and issue write-ups for Support, Product and Engineering; go-live prep; customer calls; AI "vibe coding" agents (as of 2026-12-18; [1]).
- Likely questions [inferred from JD and report 037]:
  - How would you set up user roles and permissions for a 200-person audit firm?
  - A firm sends its control matrix in Excel with merged cells and control IDs that do not match. How do you import it?
  - Tell me about a client you brought onto a software product. What went wrong?
  - Show how you would use an AI coding agent to automate one repetitive setup step, and how you would check its work.
- Follow-up depth: not reported. Expect "how would you know it is right?" after each answer.
- What a strong answer shows:
  - A field mapping table and a validation checklist: row counts, required fields, duplicates, and totals that tie out to the source.
  - Least privilege roles by job (partner, manager, staff, client), as report 037 suggests.
  - AI for speed, a person's check before the customer sees anything.
  - Stories that fit: [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Automation] Validation automation at Stampin' Up!; [Agentic] Human-in-the-loop LLM agent at Proptimal; [Finance] Excel export for a financial modeling platform.

### SQL or Excel test (More important)
- No Fieldguide source mentions a test, so this is preparation, not a reported step. At other employers, this site's implementation sheet counts a timed SQL test in 6 of 8 implementation analyst loops and an Excel test in 4 of 8 (as of 2026-12-23; [20], other employers). The posting names spreadsheets and structured data (as of 2026-12-18; [1]).
- Follow-up depth: not reported.
- What a strong answer shows: XLOOKUP, SUMIFS and a pivot table done calmly; a SQL join and grouping with a check of the total.

### Coding round (Less important)
- Reported for engineers only. A senior software engineer had one LeetCode-style medium problem; the candidate felt the interviewer was not engaged and got no feedback (late 2025; [10]) [candidate reports only, 1 of 5]. No reports either way for implementation roles, and the posting names no coding test.
- Reported on 1point3acres for a Staff AI Engineer: an onsite whose visible part names one coding round in CoderPad, worked in a provided code repository; the post's title says the subject was evaluation and raising output quality step by step ("hill climb"); the candidate did not pass (interview October to December 2026, listed 2026-12-16; [21]) [candidate reports only, 1 of 5]. The rest of the post needs a sign-in and was not read.
- Follow-up depth: not reported. The 1point3acres post keeps its round details behind a sign-in ([21]).

### Founder or leader call (Less important)
- A senior engineer had a reference call with the CTO, who suggested applying (2024; [11]) [candidate reports only, 1 of 5]. The site's implementation sheet notes that 6 of 7 customer success jobs at other employers include a founder or senior leader (as of 2026-12-23; [20]). Fieldguide's CEO and co-founder spent five years at EY in audit and advisory (as of 2026-12-23; [19]).
- Follow-up depth: not reported.

## Values and the behavioral round (More important)

- Stated values: Fearless, Fast, Lovable, Owners, Win-win, Inclusive (as of 2026-12-18; [1], [3]).
- Style: not reported for any role.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: quality before go-live (Owners).
  - [Automation] Validation automation at Stampin' Up!: making a repetitive check fast and reliable (Fast).
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI with a human check (Fearless, with care).
  - Needed, from your own work: one real client conversation about a missed date or a wrong requirement (report 037 asks for it) (Win-win).

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: an AI platform for audit and advisory firms in cybersecurity, privacy and financial audit. More than half of the top 100 CPA firms are customers, including several Big 4 firms (as of 2026-12-23; [3]); clients reportedly include Baker Tilly, BDO, CBIZ, Forvis Mazars, Grant Thornton, KPMG and RSM (as of 2026-02-02; [12], [13]). Remote-friendly and globally distributed by its careers page (the posting says remote-first), headquartered in San Francisco, 14 locations listed (as of 2026-12-23; [3]; as of 2026-12-18; [1]).
- (More important) The team: go-to-market. The analyst reports to the Director of Implementation, works beside Implementation Consultants, and is meant to grow into an Implementation Consultant (as of 2026-12-18; [1]). Onboarding runs through Fieldguide Accelerator: a kick-off call, then launch team workshops, with one person on the firm's side managing the project (as of 2026-12-23, date read; [5]); Fieldguide says a first engagement can launch in as little as two weeks, a vendor claim (as of 2026-12-23, date read; [6]).
- (More important) Funding: a $75M Series C led by Growth Equity at Goldman Sachs Alternatives, at a $700M valuation, $125M raised in all (2026-02-02; [12], [13]).
- Launches in 2026: AIUC-1 certification for Field Agents, audited by Schellman (2026-05; [14]); Field Orchestrator, a long-horizon agent for audit testing (2026-06; [15]); Field Financials and Fieldguide MCP, rolling out since July (2026-08; [16]); a MindBridge partnership (2026-08; [17]); Field Auditor for SOX and Fieldguide for Tax in beta, with a phased rollout from 2027 (2026-12-08; [18]). No layoffs found.
- Other open roles: Implementation Consultant, Audit ($115K to $130K plus equity and bonus, up to 25% travel); Customer Success Engineer, Audit, and Customer Success Engineer, Advisory ($146K to $163K each); Product Support Representative ($52K to $75K) (as of 2026-12-23; [2]). An April 2026 Implementation Analyst posting listed $84K to $108K plus equity ([4]).

## Five questions to ask (More important)

1. The posting came off the job board this week. Is the role still open, or has the work moved into another team? [1], [2]
2. In Fieldguide Accelerator, which steps does an analyst own, and how long does a typical launch take? [5], [6]
3. In trial balance and control matrix imports, what fails most often: header mismatches, duplicate account numbers, or mapping to the firm's chart of accounts? [7], [8]
4. Which repetitive setup tasks do analysts automate with AI agents today, and how is that output checked before a customer sees it? [1], [14]
5. With Field Auditor for SOX and Fieldguide for Tax rolling out from 2027, how will implementation work change? [18]

## Site topics to study for this job (More important)

Study sheet for the job family: [Implementation, technical account and customer success](../../site/prepare.html?job=implementation)

In order of importance:
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: the job is onboarding firms onto the platform.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: "quality gatekeeper" is a named duty.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: validating migrated data against the source.
- More important: [Excel](../../site/subject.html?id=excel) `excel`: spreadsheets are named; Excel tests are common at other employers.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: not named in the posting, but timed SQL tests appear in 6 of 8 implementation analyst loops elsewhere (as of 2026-12-23; [20]).
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: AI coding agents with checked output are named.
- More important: [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access`: the roles and access parts, since roles and permissions are named.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` and [Explain it in plain words](../../site/subject.html?id=explain) `explain`: clear writing and client calls are named.
- More important: [Architect, partner, account manager, implementation, integration, delivery and enablement interviews](../../site/subject.html?id=rounds-similar) `rounds-similar`: how implementation loops usually run.
- More important: [Implementation delivery: test, go live, hand over](../../site/subject.html?id=pm-implement) `pm-implement`: testing cycles and go-live prep are named duties.
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the hiring manager or team round, step 2.
- Less important: [Online tests](../../site/subject.html?id=tests) `tests`, [CRM data: duplicates, clean records and safe bulk changes](../../site/subject.html?id=crm-data) `crm-data`, [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`, [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`; no reports either way.
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: no implementation title and no audit work; "why implementation?" is a likely question.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: the site files Fieldguide under software for one industry, and explains SOC 2 reports.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Audit data basics: trial balance, chart of accounts mapping, control matrix, and how SOC 2 and SOX engagements are organized. No subject mentions trial balances or control matrices.
- Setting up a customer's account in a SaaS product: engagement templates and role-based permissions for a firm's own staff (`design-access` covers keeping customers apart, not this). Now on the site: a short glossary entry on role-based access (rights belong to a role, taken from the customer's sign-in groups) in [How to answer a design question](../../site/subject.html?id=design-how); engagement templates are still missing.

## Gaps and how to answer them (Less important)

- Implementation or onboarding experience: "Implementation was not my job title. I have taken client requirements, turned them into specs, built, checked and handed over, which is the same loop."
- Configuring a customer's SaaS environment: "I would set roles by job, partner, manager, staff and client, with the least access each needs, and test each role before go-live."
- Client-facing communication: prepare one real client story about a missed date or a wrong requirement; the posting says direct client contact grows over time (as of 2026-12-18; [1]).
- Financial audit experience: "None yet. I prepared by learning how a trial balance and a control matrix are used, and I learn domains fast by tracing the data first-hand."

## Sources (Can skip)

1. Fieldguide (Ashby), "Implementation Analyst", https://jobs.ashbyhq.com/fieldguide/90964e57-fed2-457b-9119-dd09f4249d35, read 2026-12-18 (saved copy in career-data/jds/); returned HTTP 404 on 2026-12-23. employer page
2. Fieldguide, Ashby job list, https://api.ashbyhq.com/posting-api/job-board/fieldguide?includeCompensation=true, read 2026-12-23. employer page
3. Fieldguide, "Careers", https://www.fieldguide.com/careers, read 2026-12-23. employer page
4. 8VC job board, Fieldguide "Implementation Analyst" (April 2026 posting), https://jobs.8vc.com/companies/fieldguide/jobs/73821294-implementation-analyst, read as a search summary 2026-12-23. employer page
5. Fieldguide, "Fieldguide Accelerator" (PDF), https://info.fieldguide.io/hubfs/Fieldguide/Files/618281072788ef2d8242e326_fieldguide-accelerator.pdf, undated, read as a search summary 2026-12-23. employer page
6. Fieldguide, "Introducing Fieldguide Accelerator", https://www.fieldguide.io/blog/introducing-fieldguide-accelerator, undated, read as a search summary 2026-12-23. employer page
7. Fieldguide Help Center, "Set up a trial balance sheet", https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet, read as a search summary 2026-12-23, then read directly 2026-12-23 (page shows only "updated over 3 weeks ago"). employer page
8. Fieldguide Help Center, "Replace a trial balance", https://help.fieldguide.io/en/articles/9893814-replace-a-trial-balance, page dated 2026-11-20, read as a search summary 2026-12-23, then read directly 2026-12-23. employer page
9. Glassdoor, Fieldguide interview review (forward deployed engineer, San Francisco), https://www.glassdoor.com/Interview/Fieldguide-Interview-E7738290-RVW104453383.htm, 2026-06, read as a search summary 2026-12-23. candidate report
10. Glassdoor, Fieldguide interview review (senior software engineer), https://www.glassdoor.fr/Entretien/Fieldguide-Entretien-E7738290-RVW103402874.htm, late 2025, read as a search summary 2026-12-23 (the summary did not confirm which review sits at this address). candidate report
11. Glassdoor, Fieldguide interview review (senior engineer, CTO reference call), https://www.glassdoor.ca/Interview/Fieldguide-Interview-E7738290-RVW83880476.htm, 2024-06, read as a search summary 2026-12-23 (same caveat). A fourth report, a senior technical recruiter in March 2026 who called the process fairly standard, appeared in the same summaries without its address. candidate report
12. SiliconANGLE, article on Fieldguide's $75M raise at a $700M valuation, https://siliconangle.com/2026/02/02/fieldguide-raises-75m-700m-valuation-scale-agentic-ai-audit-advisory-firms/, 2026-02-02, read as a search summary 2026-12-23. news
13. CPA Practice Advisor, article on Fieldguide's $75M Series C, https://www.cpapracticeadvisor.com/2026/02/02/fieldguide-raises-75m-series-c-round-to-boost-audit-and-advisory-firms-agentic-ai-capabilities/177323, 2026-02-02, read as a search summary 2026-12-23. news
14. GlobeNewswire (Fieldguide release), AIUC-1 certification of Fieldguide's Field Agents, https://www.globenewswire.com/news-release/2026/05/06/3288862/0/en/Fieldguide-Becomes-First-AI-Platform-for-Audit-and-Advisory-to-Achieve-AIUC-1-Certification.html, 2026-05-06, read as a search summary 2026-12-23. employer page
15. CPA Practice Advisor, "Fieldguide Rolls Out Long-Horizon Agent for Audit Testing", https://www.cpapracticeadvisor.com/2026/06/08/fieldguide-rolls-out-long-horizon-agent-for-audit-testing/184778/, 2026-06-08, read as a search summary 2026-12-23. news
16. CPA Practice Advisor, Field Financials and Fieldguide MCP, https://www.cpapracticeadvisor.com/?p=188469, 2026-08, read as a search summary 2026-12-23. news
17. CPA Practice Advisor, "MindBridge and Fieldguide Partner to Modernize Audits", https://www.cpapracticeadvisor.com/2026/08/20/mindbridge-and-fieldguide-partner-to-modernize-audits/188860/, 2026-08-20, read as a search summary 2026-12-23. news
18. CPA Practice Advisor, "Fieldguide Launches Field Auditor for SOX, Brings AI Agents to Tax", https://www.cpapracticeadvisor.com/2026/12/08/fieldguide-launches-field-auditor-for-sox-brings-ai-agents-to-tax/195446/, 2026-12-08, read as a search summary 2026-12-23. news
19. Y Combinator, "Fieldguide", https://ycombinator.com/companies/fieldguide, read as a search summary 2026-12-23. other
20. This repository's study site, implementation sheet (round "SQL and Excel test, for implementation analysts"), site/data/paths.js, read 2026-12-23. other (research on other employers, not Fieldguide)
21. 1point3acres, "Fieldguide Staff AI Engineer Interview: Eval and Hill Climb Quality", https://www.1point3acres.com/interview/thread/1200819 (listed on https://www.1point3acres.com/interview/company/Fieldguide), interview October to December 2026, listed 2026-12-16, visible summary read 2026-12-23 (written in English; the round details need a sign-in; the page gives no company details, so the match to this Fieldguide rests on the name and the AI engineering title). candidate report

Searches with no result: no Glassdoor report for implementation roles at Fieldguide; a 1point3acres search covering Fieldguide found no thread about it (2026-12-23). Separate Zhihu and Xiaohongshu searches were not run in the first pass because the shared web search budget ran out. A second pass on 2026-12-23 ran them (Zhihu: Fieldguide 面试; Xiaohongshu: Fieldguide 面经 面试) and a 1point3acres search of its own (Fieldguide 面经): all three found nothing about Fieldguide. The one 1point3acres post [21] was found by opening 1point3acres's Fieldguide company page directly (details in research_notes/Employer cards ElevenLabs to Oddball/g10-gap-fill-b.md).
