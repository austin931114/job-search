# Interview Intel: Spreedly, Support Engineer

**URL:** https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861
**Legitimacy:** High Confidence (report 056, corrected 2026-12-23: the Rippling posting was live when you applied on 2026-12-22 and was read live again on 2026-12-23)
**Report:** [056](../reports/056-spreedly-2026-12-21.md)
**Tracker:** #56, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-22 (Top 10 batch; the tracker's date column shows 2026-12-21)
**Researched:** 2026-12-23
**Sources:** 8 Glassdoor reviews (7 in search summaries, 2019 to 2025; 1 Technical Support review from 2020, read on its page earlier and not re-read), 2 Blind posts (2023, search summaries, one with no process detail), 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched, none found), 0 other candidate reports, 16 employer pages, 8 news and other (10 candidate reports in all, 2 of them from 2025 or 2026, none for the Support Engineer title). Not reachable: Reddit, Indeed, Comparably's interview page, full Glassdoor and Blind text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no report for the Support Engineer title; one 2020 Technical Support report (not re-read) had an introductory call and a challenge of up to about 10 hours; the other steps come from 2019 to 2025 reports for engineering, account and analyst roles, Spreedly's older careers text and the posting.
**Process in one line:** introductory call, a work sample, an hour with a manager and an engineer, a culture-fit talk or a block of back-to-back interviews, a final hour with a director, then reference and background checks; 2 to 3 weeks in 2023 and 2025 reports [candidate reports only].
**Study first:** [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api), [An API call fails, or is slow](../../site/subject.html?id=api-fault), [Payment networks](../../site/subject.html?id=payments), [Proxy and SDK debugging on web and mobile](../../site/subject.html?id=proxy-debug)
**Biggest risk:** payments and SDK depth: the posting strongly prefers payments experience and wants the Checkout SDK expert, and the site has only a little payments operations material (in `ind-fin`, the `payments` quiz, and the Spreedly card form and gateway transcript parts of "Proxy and SDK debugging on web and mobile").

## The 15-minute version (More important)

- What decides this job [inferred from JD]: owning complex investigations for top-tier merchants by reading source code, logs, and API and SDK behavior, reproducing the issue in a test environment before escalating, and writing an escalation engineering can act on; about 60% of the time goes to complex tickets (as of 2026-12-23; [1]).
- Expect a work sample. Spreedly's older careers text puts one right after the introductory call ([5]); a 2025 engineering loop had a take-home with a few days to do it, and a 2024 account project billed at 30 minutes took longer ([19], [29]); a 2020 Technical Support report (not re-read) put its challenge at up to about 10 hours ([27]) [candidate reports only]. Ask for its scope and time in writing.
- The one exercise to practice [inferred from JD]: "Authorizations started failing on one gateway this morning." Pull the transaction's transcript (Spreedly's readable record of the exchange with the gateway), read the gateway response and Spreedly's mapped error code, check test versus production; then "the transcript shows a timeout, whose side is it?", "the gateway never got the request", and "what do you tell the merchant?" ([9]).
- Know the pitch, because "What do you know about Spreedly?" was asked in a July 2025 Account Manager screen, and a 2024 project asked about a dozen questions on its products ([29]) [candidate reports only]: an open payments platform with a vault, 140+ gateways, Composer 2.0 routing rules and Checkout SDKs; on average 7.9% of failed transactions succeed at once when retried on a second gateway (as of 2026-12-23; [1], [6]).
- Biggest gaps: payments, Ruby on Rails and mobile SDKs. Answer: "Not in a payments job yet. I have learned the card lifecycle, tokens and 3DS, and I debug from the request, the response and the logs. A Rails stack trace reads like a Python one: find the first frame in the app's own code."
- Pay, place and checks: pay is not posted, so ask for the range first ([The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay)); the live page says "Remote, United States", with no level tag (as of 2026-12-23; [1], [26]). The saved copy and a Jobicy copy add no sponsorship, no remote staff living in New York, and background and reference checks, and Jobicy adds a "Senior" tag (as of 2026-12-21 and 2026-12-15; [4], [2]); the live page lacks those lines. Hours and on-call are not stated ([1]).
- Why Spreedly: the support team is tiered (Tier 1 round the clock, Tier 2 deeper investigations), and this seat adds engineering depth and lays groundwork for a possible Tier 3 (as of 2026-12-23; [1], [3]). A chance to shape that tier.

## Interview steps, in order (More important)

Typical: 2 weeks (Account Manager, July 2025, Durham) to 3 weeks (Partner Manager, 2023, who felt strung along for weeks); a search summary of Glassdoor gives about 36 days on average from 25 interviews, date not shown ([19], [28], [29]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Introductory call | Call | Recruiter | Why support, why payments, why Spreedly; location | Older careers text [5]; 2024 and 2025 reports [19], [29] |
| 2 | Work sample | Take-home; up to about 10 hours in a 2020 support report (not re-read) | None during the work | Investigation and written escalation, perhaps code | Older careers text [5]; 2024 and 2025 project and take-home [19], [29]; 2020 support report [27] |
| 3 | Manager and engineer | About an hour, video | Hiring manager and an engineer | A hard bug, reproduce before escalating | 2025 Senior Quality Engineer report [19] |
| 4 | Culture fit, or a back-to-back block | Four people back to back (2023); four 45-minute talks in a 3-hour slot (2019) | Team members | Values, broad experience | 2025, 2023, 2019 [19], [28] |
| 5 | Final | About an hour | A director and an engineer | Ownership, projects, judgment | 2025 Senior Quality Engineer report [19] |
| 6 | References and background check | After the final | None | Checks | Saved and Jobicy copies [2], [4]; older careers text [5] |

## What each round tests, and how to prepare (More important)

### Introductory call (More important)
- Reported: "What do you know about Spreedly?" from a recruiter reading a script (Account Manager, July 2025); standard questions about background, experience and motivation (2024) ([29]) [candidate reports only]. Follow-up depth: not reported.
- Likely questions [inferred from JD]: why support after engineering work; why payments; where you live (not New York); hours.
- A strong answer: the pitch in four parts (vault, connectivity, Composer 2.0, Checkout SDKs), then one investigation story with a number.

### Work sample (More important)
- Employer evidence: an older employer-written brief for an engineering role (last active 2022-05-20): a Ruby take-home of roughly 4 to 8 hours that adds a small payments integration, open book, graded blind against a fixed checklist of 20+ criteria, each grade confirmed by a second reviewer ([24]). It shows how Spreedly grades, not the support exercise; it sits on a personal account, so it is not linked.
- Reported: a 2025 engineering take-home with a few days to do it ([19]); a 2024 Account Manager project billed at 30 minutes, with about a dozen questions on Spreedly's products, that took longer ([29]); a quick process with a single take-home technical interview ([19]); in 2023 a Data Analyst had two mostly behavioral interviews before a promised take-home ([20]; a second 2023 thread has no process detail, [21]) [candidate reports only]. Not re-read: a 2020 Technical Support challenge of up to about 10 hours ([27]).
- Likely for support [inferred from JD]: a written investigation from logs, a transcript or code, or an SDK problem to reproduce and explain. A blind checklist rewards evidence, a clear cause, next steps and a customer update.
- Follow-up depth: not reported. Timed algorithm test: none in any report found, for any role.

### Hiring manager with an engineer (More important)
- What they probe [inferred from JD]: source code, logs, and API and SDK behavior; reproducing in test before escalating; escalations that say what fails, where, and possible fixes; the Checkout SDK; incidents (as of 2026-12-23; [1]). The platform: Ruby, Rails, Puma, Sidekiq, CockroachDB, PostgreSQL, Redis, Kafka, GraphQL, Docker and AWS, traced with Datadog and Sentry; exposure helps but is not required ([1]).
- Reported: a 2025 hour with a manager and an engineer, with a question on API testing practices; basic software and DevOps questions for a 2023 engineering candidate in Raleigh ([19]) [candidate reports only].
- Likely chains [inferred from JD]:
  - "The card form works in test but not in production": console, network tab, environment key; then "no console error": the page's content security policy, the iFrame origin, the SDK version.
  - "A customer was charged twice": prove it from the logs; why a retry causes it (no idempotency key); what you change so it cannot recur.
- Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301); [Efficiency] Support processing time at Volvo Cars (applied AI in support); [Agentic] Human-in-the-loop LLM agent at Proptimal.

### Culture fit or back-to-back interviews (Less important)
- Reported: four people back to back, mostly conversational, with broad questions about experience (Partner Manager, 2023; [28]); a separate culture-fit interview in the 2025 Senior Quality Engineer loop; four 45-minute interviews in a 3-hour slot, mostly cultural, for a 2019 senior software engineer ([19]) [candidate reports only]. Follow-up depth: not reported.
- Prepare one story per value (below), plus coaching without authority, which the posting asks for ([1]).

### Final with a director (Less important)
- Reported: a final hour with a director and another engineer (2025; [19]) [candidate reports only]. Follow-up depth: not reported.
- Likely [inferred from JD]: owning a project from problem to rollout (retrospectives, documentation, the Tier 3 groundwork); AI in support, such as when Intercom's Fin AI agent should hand a case to a person ([1]); a top-tier merchant during an incident.

## Values and the behavioral round (Less important)

- Six values on the careers page (checked 2026-12-23; [5]): Courageous Collaboration (share knowledge, push each other's ideas); Self-driven Leadership (self-starters who question the status quo); Simplicity (simplify complexity); Empathy & Mutual Respect (listen first, patience, curiosity); Culture of Transparency (openness and accountability); Diversity and Inclusivity.
- Scoring is not reported; the 2025 Senior Quality Engineer loop had a separate culture-fit interview ([19]) [candidate reports only]. Comparably shows a culture score of 3.2 of 5 (date not shown; [23]).
- Story map: Courageous Collaboration, a disagreement argued with evidence (still needed in the story bank; [25]); Self-driven Leadership, [Leadership] Technical lead and product owner at Proptimal; Simplicity, [Efficiency] Support processing time at Volvo Cars; Transparency, a mistake of your own, told early; Diversity, [Community] Guiding the Aden/Hive open-source project.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: a payment orchestration platform and a payments vault; 140+ gateway integrations, $50B+ annual transaction volume, 200+ experts, businesses in 100+ countries (as of 2026-12-23; [6], [7]); 400+ customers, among them BMW, HBO Max, Hopper and Priceline (as of 2026-02-23; [11]). Founded 2007 in Durham, NC ([1]). Say 140+ gateways, as the About page does; the posting says 150+ in one place and 140+ in another, and the docs' 163 entries count variants and a test gateway ([1], [10]).
- (More important) The team: department "COGS - Support"; Tier 1 round the clock, Tier 2 deeper investigations, and this role toward a possible Tier 3 that needs leadership approval; tools Zendesk, Intercom with the Fin AI agent, Jira, the Spreedly API and the Checkout SDK, with SDK work on React, Android and iOS (as of 2026-12-23; [1], [3]). Pay is not posted (as of 2026-12-23; [1], [26]).
- (More important) 2025 and 2026: the Dodgeball fraud orchestration deal closed in September 2025, and Spreedly began processing agentic commerce transactions in Q4 2025 (as of 2026-01-27; [12], [22]); Composer 2.0 (no-code routing), the Checkout SDKs that replace the legacy iFrame and Express, and AI Analytics (as of 2026-04-01; [13]); a standalone vault (as of 2026-07-15; [14]); a new CFO (as of 2026-10-21; [15]); Riskified fraud decisions, including on orders by AI agents, as a Composer step (as of 2026-11-10; [30]). CEO Justin Benson is quoted in the vault release ([14]).
- Security: PCI Level 1; SOC 2 Type 2; EMVCo-certified 3DS2; a network token provider certified with Visa and Mastercard; at least 99.9% uptime; TLS 1.2; post-mortems at status.spreedly.com (as of 2026-12-23; [8]).
- Product lines in the posting: Protect, fraud checks from partners such as Forter and Kount in the same request, with built-in 3DS; agentic selling inside ChatGPT, Gemini and other agent platforms (as of 2026-12-23; [1]).
- Stability: layoffs in 2022 and early 2024 per an aggregator; none found for 2025 or 2026 (as of 2026-12-23; [16]).

## Five questions to ask (More important)

1. The posting says this role lays groundwork for a possible Tier 3. What would make leadership approve it, and how will you judge this role in six months? [1]
2. With the Checkout SDKs replacing the iFrame and Express, how many escalations come from merchants migrating, and which platform causes the most? [13]
3. Since Composer 2.0, do support engineers debug merchants' routing, retry and fraud rules, or only the calls to gateways? [13]
4. Spreedly began processing agentic commerce transactions in Q4 2025. Do those reach support yet, and how do they differ? [12]
5. When a gateway has an outage, how do Tier 1 and this role split the incident, and is there on-call or weekend coverage for Tier 2? [1], [8] [inferred from JD]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: retries with idempotency keys keep a payment from being charged twice; webhooks.
- More important: [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault` and [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: compare a failing call with a working one.
- More important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser`: the Checkout SDK and the iFrame run in the merchant's page.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` and [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: the escalation, the work sample, long investigations.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`, [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read` and [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: helping run incidents and keeping customers informed.
- More important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`: leading retrospectives is a named duty.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: Spreedly's older careers text and 2024 and 2025 reports include a work sample ([5], [19], [29]).
- More important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: pay is not posted.
- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: a Spreedly sentence for "What do you know about our industry?", a falling approval rate (soft and hard declines), 3-D Secure, tokens and PCI scope.
- More important: [Payment networks](../../site/subject.html?id=payments) `payments`: payments experience is strongly preferred: authorization, capture, void, refund and expiry.
- More important: [Proxy and SDK debugging on web and mobile](../../site/subject.html?id=proxy-debug) `proxy-debug`: the Checkout SDK and iFrame in the browser, seeing what a phone app sends, and reading a gateway transcript to tell a decline from a setup error.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`, [When a mobile app fails](../../site/subject.html?id=mobile) `mobile` and [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: Ruby on Rails, the Android and iOS SDKs, and AI in support are nice-to-haves in the posting.
- Less important: [Security frameworks: PCI DSS, HITRUST, CMMC and FedRAMP](../../site/subject.html?id=sec-frameworks) `sec-frameworks`: what PCI DSS keeps in scope when a product stores card tokens, the vault included.
- Less important: [Three shapes of a fault: halfway, sometimes, only here](../../site/subject.html?id=patterns) `patterns` (works in test, fails in production), [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring` (Datadog).
- Less important: [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec`, [TLS and certificates](../../site/subject.html?id=tls) `tls`, [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin` and [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: not named in the posting; no reports either way.
- Less important: [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks` (the background and reference check), [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth` (the sponsorship line in the Jobicy copy), [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit` (support after engineering titles).
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`, [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`, [Credit and fraud risk](../../site/subject.html?id=credit) `credit` (fraud rules), [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`, [SQL](../../site/subject.html?id=sql) `sql`, [Networking in short](../../site/subject.html?id=net-short) `net-short`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [DNS](../../site/subject.html?id=dns) `dns`, [Stakeholders and status reports](../../site/subject.html?id=pm-people) `pm-people`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way for support; one light session.
- Can skip: none with evidence. No report shows a support round that leaves a topic out; subjects the posting does not name are left off.

Missing from the site:
- Orchestration and routing: how routing rules work, and a retry on a second gateway ([1]). The site says only that an orchestrator routes each payment to the best gateway.
- The vault: how it keeps the card and passes it to a gateway ([9]). The site compares network tokens with vault tokens and says the vault stays in PCI scope.
- 3DS2: the frictionless and challenge flows, and strong customer authentication. The site defines 3-D Secure in one line.
- Declines and error mapping: blocked payments need a response of their own, and decline codes and API errors are separate lists (as of 2026-12-23; [18]). The site covers soft and hard declines, and how to tell a decline from a setup error.
- Account updater, which refreshes stored cards when a bank reissues them ([14]).
- Payment SDK debugging inside the mobile Checkout SDKs (iOS, Android, React Native). The site covers the browser side, what a phone app sends, and a gateway transcript.
- Ruby on Rails and Sidekiq stack traces, and Sentry errors.

## Gaps and how to answer them (Less important)

- Payments: "Not in a payments job yet. An authorization holds the amount and a capture collects it; an uncaptured authorization is canceled, not refunded ([17]); a purchase does both in one call; verify checks a card without charging it ([9])."
- No support title and coaching: technical lead of 4 engineers at Proptimal, and pull request reviews on an 11,000+ star open-source project.
- Mobile SDKs: not in your CV; debug from the network calls the SDK makes.

## Sources (Can skip)

All read 2026-12-23 unless stated. Glassdoor and Blind facts come from search summaries, except [27], which was read on its page earlier and is not re-read.

1. Spreedly (Rippling), "Support Engineer", https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861, live on 2026-12-23; its text was read through Rippling's public job record ([26]). employer page
2. Jobicy, copy of the posting, https://jobicy.com/jobs/155268-support-engineer-2, posted 2026-12-15. employer page
3. Wellfound, copy of the posting, https://wellfound.com/jobs/5194800-support-engineer. employer page
4. Repository files: career-data/reports/056-spreedly-2026-12-21.md and career-data/jds/056-2026-12-21_spreedly_support-engineer.md. other
5. Spreedly, careers page (values; older process text seen in search results, date unknown), https://www.spreedly.com/jobs. employer page
6. Spreedly, About, https://www.spreedly.com/about-us. employer page
7. Spreedly, Connect, https://www.spreedly.com/products/connect. employer page
8. Spreedly, Security, https://www.spreedly.com/security. employer page
9. Spreedly, developer docs, https://developer.spreedly.com/. employer page
10. Spreedly docs, supported gateways (163 entries, updated 2026-12-14), https://developer.spreedly.com/docs/supported-gateways. employer page
11. Spreedly, release on the Paysafe partnership, https://www.spreedly.com/blog/paysafe-unveils-strategic-partnership-spreedly, 2026-02-23. employer page
12. Spreedly, record growth release, https://www.spreedly.com/blog/spreedly-announces-record-growth, 2026-01-27. employer page
13. Spreedly, Spring 2026 release, https://www.spreedly.com/blog/spreedly-spring-release-2026, 2026-04-01. employer page
14. Spreedly, standalone vault release, https://www.spreedly.com/blog/spreedly-launches-standalone-payment-vault, 2026-07-15. employer page
15. CFO Dive, Spreedly's new CFO, https://www.cfodive.com/news/spreedly-names-team-cymru-alum-cfo-ai-cyber/833645/, 2026-10-21. news
16. Built In, Spreedly stability page (aggregator, updated 2026-04-01; the Built In Montreal address cited before now returns an error), https://builtin.com/company/spreedly/faq/stability-growth. other
17. Stripe docs, place a hold on a payment method, https://docs.stripe.com/payments/place-a-hold-on-a-payment-method. other
18. Stripe docs, declines, https://docs.stripe.com/declines. other
19. Glassdoor, Spreedly interviews, all roles (search summaries: about 36 days on average from 25 interviews, 44% positive, difficulty 2.92, date not shown; reviews from 2019 to 2025), https://www.glassdoor.com/Interview/Spreedly-Interview-Questions-E1362343.htm. candidate report
20. Blind, thread on a Spreedly Data Analyst loop, https://www.teamblind.com/post/interview-with-company-called-spreedly-any-insights-1p2bbqe5, 2023-07-30. candidate report
21. Blind, thread on a Spreedly recruiter contact, https://www.teamblind.com/post/anyone-work-spreedly-interview-help-qlcstycd, November 2023 (one line, no process detail). candidate report
22. PYMNTS, Spreedly acquires Dodgeball, https://www.pymnts.com/acquisitions/2025/spreedly-acquires-dodgeball-bolster-fraud-prevention/, 2025-09, search summary. news
23. Comparably, Spreedly, https://www.comparably.com/companies/spreedly/mission, search summary. other
24. Spreedly, employer-written work sample brief for an engineering role, last active 2022-05-20; it sits on a personal account, so it is described in words and not linked. employer page
25. Repository file: career-data/interview-prep/story-bank.md. other
26. Rippling, Spreedly job board and the job's public record (department "COGS - Support", "Remote, United States", created 2026-11-11, no pay range), https://ats.rippling.com/api/v2/board/spreedly/jobs and https://api.rippling.com/platform/api/ats/v1/board/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861. employer page
27. Glassdoor, Spreedly interviews, page 4 (a Technical Support review dated 2020-07-17; read on the page before 2026-12-23 and not re-read; no search summary shows it), https://www.glassdoor.co.uk/Interview/Spreedly-Interview-Questions-E1362343_P4.htm. candidate report
28. Glassdoor, Spreedly Partner Manager review, 2023 interview (search summaries), https://www.glassdoor.com/Interview/Spreedly-Interview-E1362343-RVW96539331.htm. candidate report
29. Glassdoor, Spreedly Account Manager reviews, July 2025 and October 2024 (search summaries), https://www.glassdoor.ca/Interview/Spreedly-Interview-E1362343-RVW99051407.htm. candidate report
30. Spreedly, release on the Riskified partnership, https://www.spreedly.com/blog/preedly-riskified-team-up-fraud, 2026-11-10. employer page

Searches with no result (2026-12-23): 1point3acres "Spreedly 面经"; LeetCode Discuss; a Glassdoor report for the Support Engineer title.
