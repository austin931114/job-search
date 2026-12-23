# Spreedly, Support Engineer (tracker #56): follow-up research (round 2)

Researched 2026-12-23. Read next to [spreedly.md](spreedly.md) (round one).

Access limits this round, for every employer: Reddit could not be read at all (the search tool refuses reddit.com as a domain, the fetch tool cannot fetch it, and the built-in browser refused it). Glassdoor refused fetches (HTTP 403) and showed a sign-in wall in the browser, so Glassdoor facts are search-result summaries, not opened pages. The Rippling posting blocks fetch tools, so I read it once in the built-in browser (no sign-in needed) and closed the tab. Spreedly used 3 of the shared 60 searches, plus one shared LeetCode search.

## 1. Sources searched this round

### Takeaway
No Mandarin, LeetCode or new Blind source exists for Spreedly. Glassdoor summaries add detail to the July 2025 report and describe a 2025 Account Manager project stage that may belong to it. The big gains are from Spreedly's own pages: the posting itself, the About page, the Connect page and the developer docs.

### Cited Findings
- 1point3acres: searched "Spreedly 面经"; none found (2026-12-23).
- Glassdoor: 2 searches (support engineer; 2025 take-home); found at most 1 new report and new detail on 1 known report; no Support Engineer report (search summaries, 2026-12-23). [Glassdoor, Spreedly interviews](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- LeetCode Discuss: one domain-limited search covering Spreedly, Torc Robotics and SingleStore; nothing for Spreedly (2026-12-23).
- Blind: no new thread beyond round one's two 2023 threads (search results, 2026-12-23). [Blind thread, 2023](https://www.teamblind.com/post/interview-with-company-called-spreedly-any-insights-1p2bbqe5)
- Reddit: not reachable. Indeed: no Indeed result in any search (2026-12-23).
- Employer pages read: the Rippling posting, the About page, the Connect product page, the careers page and the supported gateways docs page (2026-12-23). Two job-board copies are gone: Index Ventures (HTTP 404) and Remotive (HTTP 410).

### Inferences
- Spreedly is too small for Mandarin forum posts; "searched, none found" is the right line for the card.

### Gaps
- Full Glassdoor text and Reddit.

## 2. New reports counted, by site and year

### Takeaway
0 to 1 new report (Glassdoor, 2025, Account Manager, which may be round one's July 2025 Account Manager report) and new detail on the July 2025 Durham loop. Still 0 Support Engineer reports. Round one's total of 8 becomes 8 or 9, 2 or 3 of them from 2025 or 2026.

### Cited Findings
- Glassdoor, July 2025, Durham, NC: about 2 weeks; the second round was four interviewers back to back, about 30 minutes each; mostly conversational, with broad questions about the candidate's experience; the candidate was told Spreedly chose someone else [candidate reports only] (search summary, 2026-12-23). [Glassdoor, Spreedly interviews](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Glassdoor, 2025, Account Manager: the third stage was a project the candidate was told would take no more than 30 minutes, which they called misleading; negative experience; no offer [candidate reports only] (search summary, 2026-12-23). Same source; review pages seen but not readable include [RVW96539331](https://www.glassdoor.com/Interview/Spreedly-Interview-E1362343-RVW96539331.htm) and [RVW99051407](https://www.glassdoor.ie/Interview/Spreedly-Interview-E1362343-RVW99051407.htm).

### Inferences
- Search summaries keep tying different step lists to the July 2025 Durham report (round one tied "four interviewers back to back" to 2023, and the take-home step list to an April 2025 Senior Quality Engineer). Treat the mapping as unreliable; the safe reading is that 2025 loops had a recruiter call, a block of short back-to-back interviews, and a take-home or project stage.

### Gaps
- Which review holds which step list.

## 3. Reported questions and follow-up depth

### Takeaway
Still no question from a support round. The 2025 reports describe conversational interviews with broad experience questions, and a project stage that ran longer than promised. No follow-up chain is recorded.

### Cited Findings
- July 2025: broad questions about past experience in short back-to-back interviews [candidate reports only] (section 2 source).
- 2025 Account Manager: a project billed at 30 minutes took longer [candidate reports only] (section 2 source).
- Round one's only worded question, "What do you know about Spreedly?" (Account Manager, 2024 and 2025), still stands [candidate reports only]. [spreedly.md](spreedly.md)

### Inferences
- When the work sample arrives, ask for its scope and expected time in writing, and budget more than the stated time [inferred from the 2025 Account Manager report].
- The posting now names the tools (section 4), so expect questions on reading Datadog traces and Sentry errors, and on when Intercom's Fin AI agent should hand a case to a person [inferred from JD].

### Gaps
- Any support question or follow-up chain.

## 4. Open items from round one

### Takeaway
Gateways: say "140+ payment gateways". That figure is on Spreedly's About page, its Connect page and the posting's product section (as of 2026-12-23). The posting's company intro says 150+, and the developer docs list 163 entries, but those counts include variants, a test gateway and older entries. Work mode: the job is remote in the United States; the careers page's "hybrid" wording describes the company in general.

### Cited Findings
- About page counters: 140+ payment gateway integrations; $50B+ in annual transaction volume; 200+ experts; 100+ countries where businesses use Spreedly (counter values in the page source, read 2026-12-23). [Spreedly About](https://www.spreedly.com/about-us)
- Connect page counters: 140+ global payment services connected; 100+ countries supported for expansion; 70% reduction in integration time (read 2026-12-23). [Spreedly Connect](https://www.spreedly.com/products/connect)
- The posting (read 2026-12-23): its company intro says Spreedly connects merchants to "150+ payment gateways and 40+ payment methods across 100+ countries"; its Connect product line says "140+ payment gateways, processors, digital wallets, and alternative payment methods". [Rippling posting](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861)
- Developer docs: 163 direct gateway entries and 7 offsite ones, all 7 also in the direct list; page data updated 2026-12-14. The list counts provider variants separately (for example Adyen and Adyen Checkout; WorldPay, WorldPay US and Worldpay REST), includes "Spreedly Test", and keeps older names such as Wirecard (counted from the page HTML, 2026-12-23). [Supported gateways](https://developer.spreedly.com/docs/supported-gateways)
- Work mode: the posting's location line is "Remote, United States", department "COGS - Support"; its page text has no hybrid, office, New York or sponsorship wording (read 2026-12-23). [Rippling posting](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861)
- The careers page still describes a hybrid work environment and a remote-friendly, flexible one, with an asterisk that has no footnote; it lists Durham, NC as the location (read 2026-12-23). [Spreedly careers](https://www.spreedly.com/careers)
- The Jobicy copy (2026-12-15) said Spreedly is not set up for remote employees living in New York and cannot sponsor (round one). [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)

### Inferences
- The New York and sponsorship lines may sit in the application form or a removed paragraph; the live page read on 2026-12-23 does not show them, so confirm both at the first call.
- The 120+ (April 2026) and "more than 100" (July 2026) figures in round one describe narrower scopes (Composer and Checkout integrations; vault providers), so they do not conflict with 140+.

### Gaps
- None for these two items.

## 5. What changes the round-one notes

### Takeaway
Settle the two disagreements (use 140+; the job is remote) and add the posting's tools and platform list, which round one did not have.

### Cited Findings
- Posting facts new to these notes (read 2026-12-23) [Rippling posting](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861):
  - Founded in 2007, headquartered in Durham, NC.
  - Support tools: Zendesk, Intercom including the Fin AI agent, Jira, the Spreedly API and Checkout SDK, with SDK troubleshooting on React, Android and iOS.
  - The platform you investigate: Ruby, Rails, Puma, Sidekiq, CockroachDB, PostgreSQL, Redis, Kafka, GraphQL, Docker and AWS, traced with Datadog and Sentry; the wider platform also runs Elixir, Phoenix and Vue.js. The posting says exposure helps but is not required.
  - Optimize: on average 7.9% of failed transactions succeed at once when retried on a second gateway.
  - Protect: fraud checks from partners such as Forter and Kount in the same request as the payment, and built-in 3DS for SCA.
  - Agentic: one integration to sell inside ChatGPT, Gemini and other agent platforms, with the merchant staying merchant of record.
- About page: 200+ experts and $50B+ annual volume (2026-12-23), next to round one's "over $60 billion GMV" (February 2026 release). [Spreedly About](https://www.spreedly.com/about-us)

### Inferences
- The 7.9% retry figure is a strong "why us" fact and a natural lead-in to a routing question.
- CockroachDB and PostgreSQL in Spreedly's stack overlap with the distributed SQL study for Yugabyte; one study session serves both cards.
- Headcount of roughly 200+ answers round one's gap on size.
- Card Sources line: Glassdoor about 6 or 7 (search summaries), Blind 2 (2023), 1point3acres 0 (searched, none found), LeetCode Discuss 0, Indeed 0, Reddit 0 (not reachable); 0 Support Engineer reports.

### Gaps
- Hours, incident duty and on-call for Tier 2 remain unknown; ask the recruiter.
