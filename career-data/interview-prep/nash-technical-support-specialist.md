# Interview Intel: Nash, Technical Support Specialist, US East Coast

**URL:** https://jobs.ashbyhq.com/Nash/48e32fea-837b-4c7c-8246-c347543d1861
**Legitimacy:** High Confidence
**Report:** [085](../reports/085-nash-2026-12-22.md)
**Tracker:** #85, score 4.2/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 1 1point3acres post (a backend engineer report in English; visible summary only, the rest needs a sign-in), 0 other candidate reports, 8 employer pages, 2 news and other (1 candidate report in all, 1 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: no candidate report for a Nash support role was found, only one 1point3acres post for a backend engineer (late 2025) whose round details need a sign-in, and Nash publishes no interview steps; the posting and Nash's developer documentation describe the work in detail. Zhihu and Xiaohongshu searched 2026-12-23, none found.
**Process in one line:** not reported for any Nash support role; expect a recruiter screen, a technical interview, a ticket or incident exercise and a final interview, about 4 rounds [inferred from JD]; a backend engineer reported video interviews with coding, system design and a take-home [candidate reports only, late 2025]; time to offer not reported.
**Study first:** [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api), [An API call fails, or is slow](../../site/subject.html?id=api-fault), [Last-mile delivery platforms](../../site/subject.html?id=last-mile)
**Biggest risk:** no job titled technical support, and Datadog and ticketing tools are not in your record (report 085), with no candidate report to show how Nash tests support skills.

## The 15-minute version (More important)

- No one has reported a Nash support interview (the one report found is a backend engineer's, late 2025; [11]), so every round below is prepared from the posting and Nash's own documentation [inferred from JD]. Ask the recruiter which rounds come and whether there is a ticket or troubleshooting exercise.
- What decides this loop: second-line support for enterprise merchants on a delivery orchestration platform. You investigate API, webhook and integration problems, escalate with reproduction steps, impact and severity, coordinate P1 incidents, and watch Datadog (as of 2026-10-20; [1]).
- The one case to practice: "A merchant says our webhooks stopped." Nash sends webhooks through Svix with signature headers; any 2xx counts as delivered; after a network error, a 5xx or a 408, 409 or 429, Svix tries again, up to 8 tries in all, the last about 27.5 hours after the event; 410 disables the endpoint; duplicates happen, and failed messages can be replayed (as of 2026-12-23, date read; [7]).
- Second case: triage an API error from its envelope. Read error.code, the message and details, and log the RequestID. A 404 means check the ID, the environment and the Nash-Org-Id header; 429 means back off; on 5xx retry only idempotent requests; after a timeout on a write, check the resource's state before writing again (as of 2026-12-23, date read; [8]).
- Biggest gap: no job titled technical support, and Datadog and ticketing tools are not in your record (report 085). Honest answer: show one problem you diagnosed end to end, and how you would learn Datadog's dashboards, monitors and log search in the training weeks.
- Know the schedule: Friday to Tuesday, 8 AM to 5 PM Eastern, after 4 weeks of Monday to Friday training; living in the Eastern time zone is a hard requirement because of customer data access contracts (as of 2026-10-20; [1]).

## Interview steps, in order (More important)

Typical: not reported for this role. No candidate report for a Nash support role was found (as of 2026-12-23; [10], [11]). One 1point3acres post for a backend engineer at "Nash AI" (probably this Nash) names video interviews with a coding problem, a system design discussion and a take-home project, but its round details need a sign-in (interview October to December 2025, listed 2025-12-22; [11]) [candidate reports only, 1 of 1]. The careers page lists no steps (as of 2026-12-23; [3]). The rows show the usual support steps, all unconfirmed for Nash.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Not reported | Not reported | Not reported | No source |
| 2 | Technical interview | Not reported for support; a backend engineer had video interviews with coding and system design (2025) | Not reported | Not reported | No source for support; [11] candidate report (backend engineer, 2025) |
| 3 | Ticket, troubleshooting or incident exercise | Not reported for support; a backend engineer had a take-home project (2025) | Not reported | Not reported | No source for support; [11] candidate report (backend engineer, 2025) |
| 4 | Final or hiring manager interview | Not reported | Not reported | Not reported | No source |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: residence in the Eastern time zone (no exceptions), the Friday to Tuesday shift, the 4 training weeks, and years in SaaS support or a related technical role (as of 2026-10-20; [1]).
- Likely questions [inferred from JD]: Why technical support at a logistics platform? Walk me through a hard problem you diagnosed. Are you comfortable with weekend shifts?
- Follow-up depth: not reported.
- What a strong answer shows: a plain yes on location and schedule, and one diagnosis story with a number. The posted pay is $75K to $95K plus equity (as of 2026-10-20; [1]). The form had only 3 fields (report 085), so no number was given yet; if one was given later, give the same number (see `private/career-profile/pay-answers-by-employer.md`, which is not in git).

### Technical interview (More important)
- What they probe [inferred from JD]: configuration questions, known error patterns, API and webhook issues and account-specific behavior; judgment on when to investigate further and when to escalate; Datadog dashboards, alerts and logs (as of 2026-10-20; [1]).
- Likely questions [inferred from JD and Nash's docs]:
  - A merchant's orders sit with no courier assigned. Where do you look? (Nash's error codes include NO_ELIGIBLE_PROVIDERS and AUTODISPATCH_FAILURE; as of 2026-12-23, date read; [8].)
  - A merchant sees duplicate orders after a timeout. Why, and what do you tell them? (ORDER_DUPLICATE_EXTERNAL_ID exists, and writes may have completed despite an error; as of 2026-12-23, date read; [8].)
  - What is the difference between a 401, a 403 and a 404 from our API?
  - Webhooks show "delivered" but the merchant's system never updated. What next?
  - A Datadog alert fires at 6 AM on Saturday: errors are up for one delivery provider. What do you do first?
- Reported at Nash for another role (the post says "Nash AI"; probably this Nash, see [11]): a backend engineer's video interviews had a coding problem on a game grid, a system design discussion about scale, and a take-home project on transportation management; the candidate did not pass (interview October to December 2025, listed 2025-12-22; [11]) [candidate reports only, 1 of 1]. The rest of the post needs a sign-in and was not read. It shows Nash gives engineers a take-home; no reports either way for support.
- Follow-up depth: not reported; the backend engineer's post keeps its round details behind a sign-in ([11]). Expect "what if that check is fine?" until you reach the escalation.
- What a strong answer shows:
  - A method: compare a call that works with one that fails, use the RequestID, reproduce in the sandbox (api.sandbox.usenash.com) (as of 2026-12-23, date read; [6]).
  - Webhook judgment: a 2xx only means the endpoint said yes; the merchant's code must handle duplicates and full-snapshot payloads (the documentation says nothing about delivery order), and some providers send pickup_complete or dropoff_complete before the delivery is done (as of 2026-12-23, date read; [7]).
  - Stories that fit: [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Capacity] Platform capacity at Volvo Cars.

### Ticket, escalation or written exercise (More important)
- Not reported. The posting asks for clear, calm writing during incidents and with frustrated customers, and escalations that are "actionable on arrival": reproduction steps, investigation performed, impact and severity (as of 2026-10-20; [1]).
- Practice [inferred from JD]: a first reply to a frustrated merchant (what you know, what you are checking, when you will write next), and an escalation note for Engineering with those four parts.
- Follow-up depth: not reported.

### Incident role play (More important)
- Not reported. The team is the active shift for P1 incidents: it coordinates communication, engages Engineering at once, and keeps customers and internal teams informed until resolution (as of 2026-10-20; [1]).
- Practice [inferred from JD]: set severity, send the first update, agree the update interval, and hand over cleanly at shift end.
- Follow-up depth: not reported.

### Final or hiring manager interview (Less important)
- Not reported. The posting looks for people who enjoy the detective work of ambiguous problems, communicate clearly under pressure and take ownership (as of 2026-10-20; [1]).
- Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- Stated values: no formal list found. The careers page stresses remote-first work, trusting people to work from anywhere, and equity because "You are building this" (as of 2026-12-23; [3]).
- Style: not reported.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: detective work from symptom to cause.
  - [Efficiency] Support processing time at Volvo Cars: knowing how support work really flows.
  - [Capacity] Platform capacity at Volvo Cars: services watched with logs and metrics.
  - Needed, not in the story bank: a time you kept people informed during an outage, and a clean handoff to another team.

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: an "autonomic logistics platform" for delivery, with Orchestrate, Planning, Fleet and Experience products, 250+ delivery providers plus a company's own fleets, the Nash API, webhooks, an MCP server for AI agents, and Nash Agent, AI agents that watch operations and resolve exceptions (as of 2026-12-23; [4]). Customers named: Walmart, Urban Outfitters, 7-Eleven and Woolworths, and platforms such as Shopify and Toast (as of 2026-10-20; [1]).
- (More important) The team: the global 24/7 Technical Support team in Customer Experience, the intake and stabilization layer for everything beyond high-volume delivery questions, and overflow for Delivery Support at peaks (as of 2026-10-20; [1]). Nash also lists Engagement Manager, Customer Success (2026-11-13); the Technical Support Specialist, AU posting (2026-06-18) was no longer on the board at 16:12 (as of 2026-12-23; [2]).
- (More important) The company: founded in 2021 by Mahmoud Ghulman and Aziz Alghunaim, backed by Y Combinator (Summer 2021) and a16z, based in San Francisco (as of 2026-12-23; [1], [9]). A $20M Series A in July 2022, with no later round listed (as of 2026-12-23; [5]). YC lists a team of 40, which may be out of date (as of 2026-12-23; [9]).
- News: Nash AI agents for delivery operations (2025-01); Pick & Deliver for in-store fulfillment (2025-09); named a representative vendor in a Gartner Market Guide (2026-01); autonomous delivery in Texas with Autolane and a restaurant partner (2026-07); a Flytrex partnership (2026-07); a Busy Beaver customer story (2026-10); expanding operations in Charleston (2026-10, headline only) ([5]). No layoffs found.

## Five questions to ask (More important)

1. Which issues reach Technical Support most often: webhook delivery, provider behavior, or merchant configuration? [1], [7]
2. When a provider sends pickup_complete before the delivery is done, how does support explain it to the merchant? [7]
3. What does an escalation that is "actionable on arrival" look like here; is there a template? [1]
4. Which Datadog dashboards and monitors does the weekend shift watch, and who owns each alert? [1]
5. With autonomous delivery partners such as Autolane and Flytrex joining in 2026, what new support problems do you expect? [5]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: webhook and API issues are the first duty.
- More important: [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: compare a working call with a failing one.
- More important: [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: 401, 403, 404, 409, 429 and 5xx all have set meanings in Nash's API.
- More important: [Last-mile delivery platforms](../../site/subject.html?id=last-mile) `last-mile`: the product's own steps: quotes, dispatch, courier events, webhooks and proof of delivery, and which step a ticket belongs to.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [Three shapes of a fault: halfway, sometimes, only here](../../site/subject.html?id=patterns) `patterns`: the detective work the posting asks for.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: P1 coordination is a named duty.
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect` and [After the incident](../../site/subject.html?id=postmortem) `postmortem`: integration issues are the daily work, and post-mortem experience is a nice-to-have.
- More important: [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply`: calm writing and clean escalations.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: Datadog dashboards and alerts are named.
- More important: [OpenTelemetry by hand, sampling and tools by name](../../site/subject.html?id=otel) `otel`: Datadog dashboards and log search, which the posting names.
- More important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: frustrated customers are named.
- More important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`: how support loops usually run.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Datadog is named, and Datadog and ticketing tools are not in your record; it covers how to answer, and Zendesk-style ticketing tools.
- Less important: [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin` and [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts`: not named in the posting; no reports either way.
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, why them, and why you?](../../site/subject.html?id=why) `why` and [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`: no job titled technical support; say why support, and why now.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: Nash is in its row for sales, commerce and workplace software, as delivery logistics (the vertical software row until the 2026-12-23 review); for "why Nash".
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site: none.

## Gaps and how to answer them (Less important)

- No job titled technical support: "My support work sat inside engineering roles: I built support tooling and diagnosed production data problems end to end. I can show one diagnosis step by step."
- Datadog and ticketing tools (Pylon, Zendesk): "I have run services with logs and metrics; Datadog's monitors and log search are the same ideas in another tool, and the 4 training weeks are when I would learn them."
- Incident communication: "I have not held an incident role. I would set severity, send a first update with the next update time, and keep one owner for the customer."
- Logistics platforms: "New domain. I have read Nash's API, webhook and error documentation, so I know the order, quote and dispatch flow at a basic level."

## Sources (Can skip)

1. Nash (Ashby), "Technical Support Specialist, US East Coast", https://jobs.ashbyhq.com/Nash/48e32fea-837b-4c7c-8246-c347543d1861, published 2026-10-20, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Nash, Ashby job list, https://api.ashbyhq.com/posting-api/job-board/Nash?includeCompensation=true, read 2026-12-23. employer page
3. Nash, careers page, https://www.nash.ai/careers, read 2026-12-23. employer page
4. Nash, home page, https://www.nash.ai/, read 2026-12-23. employer page
5. Nash, press page, https://www.nash.ai/press, read 2026-12-23. employer page
6. Nash developer documentation, overview and API, https://docs.usenash.com/, read 2026-12-23. employer page
7. Nash developer documentation, webhooks, https://docs.usenash.com/reference/webhooks.md, read 2026-12-23. employer page
8. Nash developer documentation, errors, https://docs.usenash.com/reference/errors.md, read 2026-12-23. employer page
9. Y Combinator, Nash company page, https://www.ycombinator.com/companies/nash, read 2026-12-23. other
10. This repository, research note on web and API support interviews (Nash: nothing found), ../../research_notes/Support%20infra%20prep%20verification/web-api.md, read 2026-12-23. other
11. 1point3acres, "Nash AI Fulltime Backend Engineer Video Interview Experience", https://www.1point3acres.com/interview/thread/1158894 (listed on https://www.1point3acres.com/interview/company/Nash%20AI), interview October to December 2025, listed 2025-12-22, visible summary read 2026-12-23 (written in English; the round details need a sign-in; the page names the company only as "Nash AI", and its take-home topic, transportation management, fits Nash's delivery business, so it is probably this Nash, not confirmed). candidate report

Searches with no result: no candidate report for Nash in earlier research ([10]); a 1point3acres search covering Nash found no thread about it (2026-12-23). No new Glassdoor, Zhihu or Xiaohongshu search could be run in the first pass because the shared web search budget ran out. A second pass on 2026-12-23 searched 1point3acres (Nash 面经 technical support), Xiaohongshu (Nash 配送 面经 面试) and Zhihu (Nash AI 物流 面试 面经); only the 1point3acres search found anything, the company page behind [11]. No Glassdoor search was run in the second pass (details in [research_notes/Employer cards ElevenLabs to Oddball/g10-gap-fill-b.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20ElevenLabs%20to%20Oddball/g10-gap-fill-b.md)). A fetched Nash documentation page contained instructions aimed at AI tools; they were ignored. In the review on 2026-12-23, both documentation pages read ([7], [8]) and the home page ([4]) again held text aimed at AI tools (on the documentation pages: use a search API, use the sandbox, read an index file first; on the home page: how AI agents should handle credentials); it was ignored, and nothing in this card comes from it.
