# Interview Intel: OpenX, Support Engineer II

**URL:** https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4
**Legitimacy:** High Confidence
**Report:** [048](../reports/048-openx-2026-12-18.md)
**Tracker:** #48, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-18 (batch 1, approved by the owner in chat)
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews (search summaries, engineering roles, 2025 and 2026; Glassdoor's all-roles page was read earlier and is not re-read), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 4 1point3acres posts (engineering, 2016 to 2019; search summaries, the pages are blocked), 0 other candidate reports, 11 employer pages, 11 news and other (8 candidate reports in all, 4 of them from 2025 or 2026, none for support). Not reachable: Reddit, Indeed, Comparably, Taro, Dataford, 1point3acres pages, and full Glassdoor text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no recent report exists for any OpenX support, solutions or account role, so the steps are inferred from the posting, two closed 2025 OpenX support postings, the posting for the team's new leader and 2025 to 2026 engineering loops.
**Process in one line:** inferred: recruiter, hiring manager, one or two technical rounds, perhaps a partner email or mock call, then a senior leader; about 4 to 5 remote conversations, time to offer unknown.
**Study first:** [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech), [When two numbers disagree](../../site/subject.html?id=reconcile), [SQL](../../site/subject.html?id=sql)
**Biggest risk:** the posting asks for 3 to 5 years of technical support, support engineering or technical operations, and working knowledge of programmatic ads; you have neither a support title nor ad tech work.

## The 15-minute version (More important)

- What decides this job [inferred from JD]: taking a partner's complaint (missing revenue, a deal that does not deliver, a page with no bids) to root cause on your own with SQL, browser developer tools and HTTP, then writing an email that needs little review (as of 2026-12-23; [1]).
- No OpenX support interview has been published; the 8 reports found in search summaries are engineering, so every step here is inferred (as of 2026-12-23; [20] to [24]). Ask the recruiter for the steps, any exercise, and the hours.
- The one exercise to practice: "A publisher's report shows 15% fewer impressions than their ad server." Agree on the metric and time zone, compare by day, ad unit and demand partner in SQL, then check filtered traffic, timeouts and where each system counts; then answer "the time zones match" and "you cannot get their logs" [inferred from JD]. The `adtech` subject works this case.
- Second exercise: "A deal is not delivering." Check the deal ID setup in the buyer's DSP, the deal floor against the bids, the allowed buyer seats (`wseat`), `private_auction`, and the blocks (`bcat`, `badv`) (as of 2026-12-23; [17]).
- Biggest gap and the answer: the posting asks for 3 to 5 years of technical support, support engineering or technical operations, and 2 or more years facing customers (as of 2026-12-23; [1]). Say: "My titles were engineering, but I built support tooling and chased wrong numbers to their cause. Ad tech is new; I have studied the OpenRTB auction, Prebid and deals." On pay, ask for the range at the recruiter screen and give a number inside the posted base, $89,000 to $105,000, plus bonus and equity (as of 2026-12-23; [1]).
- The posting bans "AI slop" in code and customer answers (as of 2026-12-23; [1]): have one story of AI output you checked.
- Why OpenX: a new CEO, Robert Horler, since 2026-11-02, and a new Global Head of Customer Success Engineering asked to build discrepancy and reporting tools (as of 2026-12-23; [3], [8]). This seat helps build them.

## Interview steps, in order (More important)

Typical [inferred]: 4 to 5 remote conversations, time to offer unknown. The only loops on record are engineering: recruiter, manager, one technical round (February 2026); HR, hiring manager, a technical round with coding, 3 weeks (Krakow, February 2025) (as of 2026-12-23; [20], [23]) [candidate reports only]. Not re-read: Glassdoor's average for all roles is 20 days from 87 interviews (as of 2026-12-10; [28]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Call; length not reported | Recruiter | Support years, ad tech, pay, hours | All 2025 to 2026 engineering loops opened with one [20] to [23]; posting [1] |
| 2 | Hiring manager | Video call | A Support Engineering manager | Queue work against SLAs, a hard case, tools you built | Engineering loops [20], [23]; topics inferred from JD [1] |
| 3 | Technical round, maybe two | Video call; live SQL or browser work not reported | Support engineers or solutions architects [inferred] | SQL, discrepancies, HTTP, developer tools, ad tech | One coding round in 2025 [23]; JD [1]; 2025 posting [6] |
| 4 | Partner email or mock call | Not reported | Not reported | Writing and calls with partners | Inferred from JD only [1] |
| 5 | Final | Not reported | A senior leader [inferred] | Values, ownership, learning speed | Inferred [1], [3] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: years in technical support, support engineering or technical operations (3 to 5 asked) and customer-facing work (2 or more); ad tech; pay; hours across time zones (as of 2026-12-23; [1]).
- Reported: in 2025 and 2026 engineering loops, one recruiter asked only general questions, and two candidates felt their background went unread (as of 2026-12-23; [20] to [22]) [candidate reports only]. Say your two best facts first. Not re-read: a 2025 Pasadena engineer was offered only European-hours interview slots, 3 to 7 AM local time ([22]); if that happens, ask for a US-hours slot.
- Follow-up depth: not reported.
- What a strong answer shows: an honest count of support-like work, then what you have learned about OpenRTB and Prebid.

### Hiring manager (More important)
- What they probe [inferred from JD]: running the queue to root cause without escalation, SLAs and KPIs, tools and dashboards, knowledge base articles (as of 2026-12-18; [1]). The closed 2025 Director posting named the KPIs: response and resolution times, client satisfaction, efficiency (as of 2025-12-01, when removed; [5]).
- Likely questions [inferred from JD]: a hard case from report to fix; which ticket comes first; a tool that cut resolution time; saying no to a partner.
- Reported (engineering, older source): the interviewer drilled into a resume claim: MySQL, then the cost of different joins, then how to avoid a Cartesian product (posted late 2018; [24]) [candidate reports only]. Kept as the only follow-up chain on record at OpenX; none for support.
- Stories: [Efficiency] Support processing time at Volvo Cars (90% less time); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read to all 301); [Automation] Validation automation at Stampin' Up! (50% less validation time).

### Technical round (More important)
- What they probe [inferred from JD]: SQL for reports and discrepancies; HTTP codes, JSON, web servers; developer tools, Charles, logs; reading and editing JavaScript, including the DOM; RTB, header bidding, deal IDs, ad quality (as of 2026-12-18; [1]). The posting's nice-to-have list adds Google Cloud services such as BigQuery, Logs Explorer and Cloud Storage (as of 2026-12-18; [1]), and the closed 2025 buy-side Support Engineer II posting added log-level data and strong Python (as of 2025-07-26, when removed; [6]).
- Likely questions with follow-ups [inferred from JD]:
  - "15% fewer impressions than the ad server": then the SQL, then "the time zones match", then "no ad server logs".
  - "Which join finds impressions with no matching bid?", then "what if the key repeats?", then "how would you spot a Cartesian product?" (mirrors the 2018 chain [24]).
  - "A deal is not delivering": the checks in the 15-minute version; `private_auction` set to 1 accepts only deal bids (as of 2026-12-23; [17]).
  - "204s and timeouts from the exchange": a 204 is a no-bid; late bids are dropped, so check `tmax` and the Prebid timeout, then the adapter's `unit` and `delDomain` (as of 2026-12-23; [15] to [17]).
  - "Find the bug in this ad tag": read the console error, find the line, check that the target element exists.
- Follow-up depth: not reported for support. Timed algorithm test: no reports either way since 2016, when an engineering online test had 4 easy problems in 90 minutes (format only; [24]) [candidate reports only].
- A strong answer gives the hypothesis, the check, what it rules out, and a figure on each cause.

### Partner email or mock call (Less important)
- Not reported; the posting wants partner emails with minimal review and troubleshooting calls (as of 2026-12-18; [1]) [inferred from JD]. Follow-up depth: not reported.
- Practice an email in four parts (what we saw, what we checked, what we changed, when you hear next) and a call with a publisher losing revenue, since the new leader will own incident response for revenue-impacting issues (as of 2026-12-23; [3]).

### Final with a senior leader (Less important)
- Not reported. Expect the values below, ownership, and how fast you learn a new field [inferred from JD]. Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- Five values, named on the careers page (checked 2026-12-23; [7]) and explained in the posting (as of 2026-12-18; [1]): WE ARE ONE (one team, no exceptions); WE ARE CUSTOMER CENTRIC (listen, set expectations honestly); OPENX IS OURS (owners who drive results); WE ARE AN OPEN BOOK (teach and ask); WE EVOLVE FAST (responsible risks, learn from mistakes). Three traits: HUMBLE, DRIVEN, SMART.
- How the behavioral round runs: not reported. One 2025 engineering loop was friendly and discussion-style (as of 2026-12-23; [23]) [candidate reports only].
- Stories: We Are One, [Community] Guiding the Aden/Hive open-source project; Customer Centric and the AI line, [Agentic] Human-in-the-loop LLM agent at Proptimal; OpenX Is Ours, [Data Accuracy] Lost rows in the Proptimal extraction pipeline; Evolve Fast, a mistake of your own and the check you added (still needed in the story bank; [27]).

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: an independent supply side platform (SSP), "The Intelligent SSP": OpenXExchange, OpenXSelect (curation and deals), OpenXControl (yield), OpenXBuild (APIs) (as of 2026-12-23; [9]). The posting names OpenX Exchange, DSP Connection and OpenAudience across web, mobile, video and CTV (as of 2026-12-18; [1]); the homepage drops the last two.
- (More important) The team: Technology Operations, US remote, $89,000 to $105,000 base plus bonus and equity, a global support team working with QA, Product, Engineering, Sales, Solutions Architects and Account Management across time zones (as of 2026-12-18; [1]). The new Global Head (posted 2026-10-29) will lead Solutions Architects, Support Engineering and Deal Operations, report to the VP, Commercial Operations, push AI into troubleshooting, and close gaps in discrepancy and reporting tools; it and this job are the only two Technology Operations postings (as of 2026-12-23; [2], [3]).
- (More important) Leadership: CEO John Gentry died in January 2026; Matt Sattel, named CEO on 2026-02-05, left by mid-2026; the chief legal officer served as interim CEO; Robert Horler became CEO on 2026-11-02 ([8], [10], [12], [13]). Horler founded and sold the agency Diffiniti, ran Dentsu Aegis Network in the US and Northern Europe, led Whalar, and worked at the Financial Times and News Corp; co-founder Tim Cadogan is chairman (as of 2026-11-02; [8]).
- Launches: OpenXSelect 2025-07-16 and OpenXBuild 2026-01-06; 200,000+ publisher domains (company figures; as of 2026-02-09; [12]); OpenX IQ, a machine learning layer, 2026-06-23 (as of 2026-08; [13]); a CTV attention test claiming 47% lower cost per acquisition (company claim, as of 2026-11-19; [11]). OpenX claims 15 straight quarters of revenue growth (as of 2026-11-02; [8]).
- OpenX sued Google for antitrust damages on 2025-08-04 in the Eastern District of Virginia (one secondary source; as of 2026-08; [13]).
- Stability: last reported layoffs 2018 to 2019 (older, still the latest found; [12]); about 400 to 600 staff by outside estimates (as of 2026-12-18; [4]); Blind 3.3 from 9 reviews (as of 2026-12-23; [25]). The careers page warns of scams: no offer without an interview (as of 2026-12-23; [7]).

## Five questions to ask (More important)

1. The new Global Head will be measured by net revenue and cloud cost. How is Support Engineering measured today, and will that change? [3]
2. That posting names gaps in discrepancy and reporting tools. What do you use today, and what would you build first? [1], [3]
3. How does the queue split between publisher integrations (Prebid, OpenRTB, VAST and CTV) and buyer work such as OpenXSelect deals? Have OpenXBuild and OpenX IQ brought new tickets? [13], [14]
4. What hours does the US remote engineer keep, and is there weekend or incident duty? [1], [3] [inferred from JD]
5. Your docs list an MCP server with a "Troubleshoot a Deal" skill. How are AI-written answers checked before they reach a partner? [1], [14]

Spares: what changes under the new CEO [8]; how this seat differs from the 2025 buy-side one [6].

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: the auction, OpenRTB fields, Prebid, the discrepancy case. The site now tags its ads.txt, sellers.json and VAST part Less important (as of 2026-12-23); read it anyway, because this posting names VAST and CTV and OpenX's docs list ads.txt ([1], [14]).
- More important: [Connected TV and video ads](../../site/subject.html?id=ind-ctv) `ind-ctv`: the posting names VAST and CTV integrations: the response and its events, ad pods, server-side insertion, and testing on TV devices.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile` and [SQL](../../site/subject.html?id=sql) `sql`: discrepancies and custom reports.
- More important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser`, [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http` and [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: reproducing issues, response codes, timeouts.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: reading and changing scripts on your own is a required skill.
- More important: [Proxy and SDK debugging on web and mobile](../../site/subject.html?id=proxy-debug) `proxy-debug`: Charles and editing JavaScript and the DOM are named in the posting; SSL proxying, DOM change breakpoints and the Console's frame context.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`, [First reply, updates and handover](../../site/subject.html?id=reply) `reply`, [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`.
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: engineering titles for a seat that asks for 3 to 5 years of support work ([1]).
- More important: [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad) `ind-ad`: the guide's OpenX line, the 2026 Google remedies, the CEO change and OpenX's lawsuit (stay neutral), plus fee, ad quality and CTV numbers, for "What do you know about our industry?" (added to the site 2026-12-23).
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`, [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`, [Improve a dashboard](../../site/subject.html?id=dash) `dash`, [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` and [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: scripts for reporting needs, AI tools that speed up troubleshooting, dashboards that save time, BigQuery, and Salesforce, Jira and Charles are all named in the posting.
- More important: [Networking in short](../../site/subject.html?id=net-short) `net-short`: basic TCP/IP is named in the posting, and networking came up in 11 of 15 support accounts elsewhere ([26]).
- More important: [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: the posting asks for BigQuery, Logs Explorer and Cloud Storage; this gives BigQuery and Cloud Storage next to the AWS services you know.
- Less important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: its JavaScript part (the event loop and promises); the posting asks for one language, and Python counts.
- Less important: [Linux quick review](../../site/subject.html?id=linux-short) `linux-short`: shell scripting is named, Linux itself is not.
- Less important: [Lead an incident](../../site/subject.html?id=incident) `incident`, [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Your questions to them](../../site/subject.html?id=questions) `questions`, [Pay, references and the offer](../../site/subject.html?id=offer) `offer`, [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (the pay question).
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way; the posting asks for scripts, not algorithms.
- Can skip: none with evidence; no source shows an OpenX round that leaves a topic out. Subjects the posting does not name are left off.

Missing from the site:
- Why a deal does not deliver. A deal has an ID, a floor in CPM and a list of allowed buyer seats; bcat and badv block categories and advertiser domains (as of 2026-12-23; [17]). The site names only a deal's place in the bid request and floors.
- Ad quality and invalid traffic controls, which the posting requires: how an exchange filters invalid traffic and screens creatives.
- Looker Studio (two lines on the site) and GCP Logs Explorer (named once).

## Gaps and how to answer them (Less important)

- Support years: "My titles were engineering, but much of the work was support: a classifier that cut support processing time 90% and a support chatbot at Volvo Cars, and data problems I chased until the numbers matched."
- Ad tech: "Not yet in a job. I have read the OpenRTB 2.6 spec and Prebid's OpenX adapter page." Say only what you read.
- JavaScript: "I read it more often than I write it; I start from the console error."
- Salesforce, Jira, Confluence, Charles, Looker Studio: none is in your CV. Say so, and tie each to a tool you have used.

## Sources (Can skip)

All read 2026-12-23 unless stated.

1. OpenX (Lever), "Support Engineer II", https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4, created 2026-12-16, read 2026-12-18 and again 2026-12-23 through Lever's postings API ([2]); copy in career-data/jds/. employer page
2. OpenX, Lever postings API, https://api.lever.co/v0/postings/openx?mode=json (14 postings). employer page
3. OpenX (Lever), "Global Head of Customer Success Engineering", https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3, created 2026-10-29. employer page
4. Repository file: career-data/reports/048-openx-2026-12-18.md (evaluation report, 2026-12-18). other
5. Built In, copy of OpenX "Director, Support Engineering", https://builtin.com/job/director-support-engineering/7445999, removed 2025-12-01. employer page
6. Built In, copy of OpenX "Support Engineer II (adtech buy side and data partners)", https://builtin.com/job/support-engineer-ii-adtech-buy-side-and-data-partners/6549393, removed 2025-07-26. employer page
7. OpenX, Careers, https://www.openx.com/company/careers/. employer page
8. OpenX, release on Robert Horler as CEO, https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/, 2026-11-02. employer page
9. OpenX homepage, https://www.openx.com/. employer page
10. OpenX newsroom, https://www.openx.com/news-press/. employer page
11. OpenX, release on CTV attention targeting, https://www.openx.com/press-releases/openx-attention-targeting-cuts-ctv-cost-per-acquisition-47-in-head-to-head-test/, 2026-11-19. employer page
12. PPC Land, Matt Sattel named CEO after John Gentry's death, https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/, 2026-02-09. news
13. PPC Land, "Explaining OpenX", https://ppc.land/explaining-openx/, undated (status as of August 2026). news
14. OpenX partner docs, navigation only (articles need a sign-in), https://docs.openx.com/. employer page
15. Prebid.org, OpenX bid adapter, https://docs.prebid.org/dev-docs/bidders/openx.html. other
16. Prebid.org, introduction, https://docs.prebid.org/overview/intro.html. other
17. IAB Tech Lab, OpenRTB 2.6, https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md. other
18. IAB Tech Lab, ads.txt, https://iabtechlab.com/ads-txt/, updated 2026-09-14. other
19. IAB Tech Lab, VAST, https://iabtechlab.com/standards/vast/, updated 2026-12-17. other
20. Glassdoor, OpenX review (Software Development Engineer, February 2026), https://www.glassdoor.co.in/Interview/OpenX-Interview-E424191-RVW102612852.htm, search summary (mapping to this page not confirmed). candidate report
21. Glassdoor, OpenX review (SDET, November 2025), https://www.glassdoor.ie/Interview/OpenX-Interview-E424191-RVW101140626.htm, search summary (mapping not confirmed). candidate report
22. Glassdoor, OpenX Engineer interviews (Pasadena, March 2025), https://www.glassdoor.ca/Interview/OpenX-Engineer-Interview-Questions-EI_IE424191.0,5_KO6,14.htm, search summary. candidate report
23. Glassdoor, OpenX Staff Test Automation Engineer (Python) interviews (Krakow, February 2025), https://www.glassdoor.co.in/Interview/OpenX-Staff-Test-Automation-Engineer-Python-Interview-Questions-EI_IE424191.0,5_KO6,43.htm, search summary. candidate report
24. 1point3acres, OpenX tag page (4 engineering posts, 2016 to 2019), https://www.1point3acres.com/bbs/tag-1074-1.html, search summaries; the page is blocked (2026-12-23). candidate report
25. Blind, OpenX company page (no interview threads), https://www.teamblind.com/company/OpenX/. other
26. Repository file: research/29-support-interview-experiences-2026-12-22.md. other
27. Repository file: career-data/interview-prep/story-bank.md. other
28. Glassdoor, OpenX interviews, all roles (87 interviews, average 20 days, page updated 2026-12-10; read on the page earlier and not re-read), https://www.glassdoor.com/Interview/OpenX-Interview-Questions-E424191.htm. candidate report

Searches with no result (2026-12-23): Glassdoor summaries for OpenX support, account and ad operations roles; 1point3acres "OpenX 面经" and "openx 电面 一亩三分地"; LeetCode Discuss; Blind's interview search.
