# Interview Intel: OpenX, Support Engineer II

**URL:** https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4
**Legitimacy:** High Confidence
**Report:** [048](../reports/048-openx-2026-12-18.md)
**Tracker:** #48, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-18 (batch 1, approved by the owner in chat)
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews (read as search summaries, all engineering roles), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 4 1point3acres or other Mandarin posts (engineering, 2016 to 2019), 0 other candidate reports, 11 employer pages, 11 news and other (8 candidate reports in all, 4 of them from 2025 or 2026; none for a support role). Not reachable: Reddit, including r/adops (blocked), Indeed and Comparably (HTTP 403), Taro and Dataford (HTTP 429), and the full text of Glassdoor reviews (sign-in wall).
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no candidate report exists for any OpenX support, solutions, account or ad operations role. The 8 reports found are for engineering roles, so every support step below is inferred from the posting, two closed 2025 OpenX support postings, and the posting for the team's new leader.
**Process in one line:** inferred, not reported: recruiter screen, hiring manager, one or two technical rounds (SQL and a reporting discrepancy, HTTP and browser debugging, ad tech basics), perhaps a partner email or a mock partner call, then a senior leader; about 4 to 5 conversations, all remote, time to offer unknown.
**Study first:** [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech), [When two numbers disagree](../../site/subject.html?id=reconcile), [SQL](../../site/subject.html?id=sql)
**Biggest risk:** the posting asks for 3 to 5 years of technical support and working knowledge of programmatic ads; you have no support title and told OpenX on the form that ad tech is new to you, so the screen turns on how well you show your discrepancy work and how fast you learn ad tech.

## The 15-minute version (More important)

- What decides this job [inferred from JD]: can you take a partner's complaint (missing revenue, a deal that does not deliver, a page that gets no bids) from first report to root cause on your own, using SQL, browser developer tools and HTTP, and then write the partner an email that needs little review (as of 2026-12-18; [1]).
- No one has published an OpenX support interview. The 8 reports found are all engineering, so every step on this card is an inference (as of 2026-12-23; [20] to [24]). In the first call, ask the recruiter for the steps, whether there is a SQL or browser exercise, and the hours.
- The one exercise to practice: "A publisher's report shows 15% fewer impressions than their ad server." Agree on the metric and the time zone, compare by day, ad unit and demand partner in SQL, then check filtered traffic, timeouts and where each system counts. Then answer the follow-ups "The time zones match. What next?" and "You cannot get the ad server's logs. What next?" [inferred from JD]. The site's `adtech` subject works through this case.
- The second exercise: "A deal is not delivering." Check the deal ID setup in the buyer's DSP, the deal floor against the bids, the allowed buyer seats (`wseat`), whether `private_auction` limits bids to deals, and the category and advertiser blocks (`bcat`, `badv`) (as of 2026-12-23; [17]).
- Biggest gaps: years in a support title (3 to 5 asked) and ad tech, which the posting requires as working knowledge (as of 2026-12-18; [1]). Answer: "My titles were engineering, but I built support tooling and chased wrong numbers to their cause. Ad tech is new to me; I have studied the OpenRTB auction, Prebid and deals, and I can show you how I would debug a no-bid." Give the same base target as on the form, $100,000 (as of 2026-12-18; [4]).
- AI is in the posting twice, and it says AI output must never reach the code base or a customer as "AI slop" (as of 2026-12-18; [1]). Have one story of AI output you checked before anyone relied on it.
- Why OpenX: a new CEO, Robert Horler, since 2026-11-02, and a new Global Head of Customer Success Engineering being hired to lead support, solutions architects and deal operations, measured on net revenue and cloud cost and asked to build discrepancy and reporting tools (as of 2026-12-23; [3], [8]). This seat helps build those tools.

## Interview steps, in order (More important)

Typical [inferred]: about 4 to 5 conversations, all remote, time to offer unknown. The only OpenX loops on record are engineering ones: a recruiter call, a manager call and one technical round (February 2026); an HR call, a hiring manager and a technical round with coding over 3 weeks (Krakow, February 2025) (as of 2026-12-23; [20], [23]) [candidate reports only, 2 of 8].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Call; length not reported | Recruiter | Support years, ad tech, the base target, hours, why OpenX | All four 2025 to 2026 engineering loops opened with one [20] to [23] candidate reports; topics inferred from the form and posting [1], [4] |
| 2 | Hiring manager | Video call | A Support Engineering manager; the team's new leader is still being hired [3] | Queue ownership against SLAs, a hard case end to end, tools you built | Engineering loops had a manager call [20], [23]; topics inferred from JD [1] |
| 3 | Technical round, maybe two | Video call; whether it holds live SQL, a browser exercise or a JavaScript snippet is not reported | Support engineers or solutions architects [inferred] | SQL and discrepancies, HTTP and developer tools, JavaScript, ad tech basics | One technical round with coding in 2025 [23]; topics inferred from JD [1] and the 2025 buy-side support posting [6] |
| 4 | Written exercise or mock partner call | Not reported | Not reported | A partner email, a troubleshooting call | Inferred from JD only [1] |
| 5 | Final | Not reported | A senior leader in Technology Operations or Commercial Operations [inferred] | Values, traits, ownership, learning speed | Inferred [1], [3] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: years in technical support (3 to 5 asked) and in customer-facing work (2 or more); what you know about programmatic ads (the form asked); your base target (the form asked); hours across several offices and time zones (as of 2026-12-18; [1], [4]).
- Reported: in 2025 and 2026 engineering loops, one recruiter asked only a few very general questions, and two candidates felt their background was not read (as of 2026-12-23; [20], [21], [22]) [candidate reports only]. Say your two strongest facts in the first minute instead of waiting to be asked.
- Follow-up depth: not reported.
- What a strong answer shows: an honest count of support-like work (the support classifier and chatbot at Volvo Cars, data problems debugged for stakeholders), then one sentence on what you have learned about the OpenRTB auction and Prebid.

### Hiring manager (More important)
- What they probe [inferred from JD]: running the queue every day (assignment, triage, reproduction, diagnosis, resolution), meeting SLAs and KPIs, owning a case to root cause without escalation, building tools and dashboards, and writing knowledge base articles (as of 2026-12-18; [1]). The closed 2025 Director, Support Engineering posting named the KPIs: response and resolution times, client satisfaction and efficiency, with Salesforce, Jira and Confluence, and a focus on video and CTV (as of 2025-12-01, when it was removed; [5]).
- Likely questions [inferred from JD]: Walk me through a hard case from first report to fix. Which ticket do you take first, and why? What tool did you build that cut resolution time? How do you check AI output before it reaches a partner? Tell me about saying no to a partner.
- Reported pattern (engineering, older source): the interviewer takes a claim from the resume and drills into it: MySQL experience, then the cost of the different joins, then how to avoid a Cartesian product (2019 intern loop, posted late 2018; [24]) [candidate reports only]. Older source, kept because it is the only follow-up chain on record at OpenX.
- Follow-up depth: the one chain above; none recorded for support.
- What a strong answer shows: numbers. Stories: [Efficiency] Support processing time at Volvo Cars (90% less processing time); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (from 40 rows read to all 301, reproduced before it was fixed); [Automation] Validation automation at Stampin' Up! (50% less validation time).

### Technical round (More important)
- What they probe [inferred from JD]: SQL against MySQL or a similar database for custom reports; reporting discrepancies; HTTP response codes, JSON, HTML, CSS and web servers; browser developer tools, proxy tools such as Charles, and log analysis; reading, debugging and editing JavaScript, including DOM manipulation; RTB basics, header bidding, deal IDs and ad quality (as of 2026-12-18; [1]). The closed 2025 buy-side Support Engineer II posting adds log-level data, BigQuery, SQL and strong Python for discrepancy and delivery problems (as of 2025-07-26, when it was removed; [6]).
- Likely questions with follow-ups [inferred from JD]:
  - "15% fewer impressions than the ad server": then "show me the SQL", then "the time zones match", then "you cannot get the ad server's logs".
  - "Which join finds impressions with no matching bid?", then "what happens to the row count if the key repeats?", then "how would you spot a Cartesian product in a report?" This mirrors the 2018 OpenX chain [24].
  - "A deal is not delivering": the deal ID is not set up or targeted in the DSP; the deal `bidfloor` is above the bids; the buyer seat is missing from `wseat`; `private_auction` set to 1 accepts only deal bids; `bcat` or `badv` blocks the advertiser (as of 2026-12-23; [17]).
  - "A page gets 204s and timeouts from the exchange": a 204 is a no-bid; check `tmax` and the Prebid timeout, then the OpenX adapter's `unit` and `delDomain` parameters (as of 2026-12-23; [15], [17]).
  - "Find the bug in this ad tag": read the console error, find the line, check that the element the script writes into exists.
- Follow-up depth: not reported for support. A timed algorithm test: no reports either way for 2025 or 2026; OpenX's 2016 engineering online test was 4 problems in 90 minutes, rated easy (format only, older source; [24]) [candidate reports only]. The posting asks for scripts, not algorithms (as of 2026-12-18; [1]).
- What a strong answer shows: the hypothesis, the check, and what the check rules out; a figure on each cause of a gap; and what you would tell the partner.

### Written exercise or mock partner call (Less important)
- Not reported. The posting asks for partner emails with minimal review and partner troubleshooting calls with limited support (as of 2026-12-18; [1]), so prepare both [inferred from JD].
- Practice: an email in four parts (what we saw, what we checked, what we changed, when you hear next); a call with a publisher losing revenue during an incident, since the new leader will own incident response for revenue-impacting issues (as of 2026-12-23; [3]).
- Follow-up depth: not reported.

### Final with a senior leader (Less important)
- Not reported. Expect the values and traits below, ownership, and how fast you learn a new field [inferred from JD].
- Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- The five values, named on the careers page (checked 2026-12-23; [7]) and explained in the posting (as of 2026-12-18; [1]):
  - WE ARE ONE: one team, no exceptions.
  - WE ARE CUSTOMER CENTRIC: listen to customers and manage their expectations honestly.
  - OPENX IS OURS: everyone is an owner and drives results, not just "doing our jobs".
  - WE ARE AN OPEN BOOK: teach what you know, ask what you do not.
  - WE EVOLVE FAST: take responsible risks, learn from mistakes, adapt quickly.
- Three traits in the posting: HUMBLE, DRIVEN and SMART (as of 2026-12-18; [1]).
- How the behavioral round runs: not reported. One 2025 engineering loop was friendly and discussion-style rather than question and answer (as of 2026-12-23; [23]) [candidate reports only].
- Stories to have ready:
  - We Are One, Humble: [Community] Guiding the Aden/Hive open-source project (pull request reviews and CI practices).
  - Customer Centric, the AI line: [Agentic] Human-in-the-loop LLM agent at Proptimal (AI output checked before anyone relied on it).
  - OpenX Is Ours: [Data Accuracy] Lost rows in the Proptimal extraction pipeline.
  - Open Book: say plainly that ad tech is new, and what you have read.
  - Evolve Fast: a mistake of your own and the check you added. The story bank lists this kind as still needed; the lost rows story serves only if the cause was your own earlier work (as of 2026-12-23; [27]).

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: an independent supply side platform (SSP) that calls itself "The Intelligent SSP", with OpenXExchange (the real-time marketplace), OpenXSelect (curation and deals), OpenXControl (yield) and OpenXBuild (APIs) (as of 2026-12-23; [9]). The posting names OpenX Exchange, DSP Connection and OpenAudience across web, mobile, video and CTV (as of 2026-12-18; [1]); the homepage no longer names the last two, so use the posting's names when you talk about the queue.
- (More important) The team: Technology Operations, US remote, $89,000 to $105,000 base plus bonus and equity, in a global support team working with QA, Product, Engineering, Sales, Solutions Architects and Account Management across several offices and time zones (as of 2026-12-18; [1]). Its new leader, the Global Head of Customer Success Engineering (posted 2026-10-29), will lead Solutions Architects, Support Engineering and Deal Operations, report to the VP, Commercial Operations, measure success by net revenue and cloud cost, push AI into monitoring and troubleshooting, build monitoring of integration health, traffic and revenue, close gaps in discrepancy and reporting tools, and own incident response for revenue-impacting issues (as of 2026-12-23; [3]).
- (More important) Leadership in 2026: CEO John Gentry died in January 2026; Matt Sattel was named CEO on 2026-02-05 and left by mid-2026; the chief legal officer served as interim CEO; Robert Horler became CEO on 2026-11-02 (as of 2026-11-02; [8], [12], [13]). Horler founded and sold the agency Diffiniti, ran Dentsu Aegis Network in the US and Northern Europe, led the creator agency Whalar, and worked at the Financial Times and News Corp. Co-founder Tim Cadogan is chairman (as of 2026-11-02; [8]).
- Scale and launches, as company figures reported by PPC Land: more than 200,000 publisher domains and over 100,000 advertisers; OpenXSelect launched 2025-07-16; Amazon Ads' Dynamic Traffic Engine integrated in December 2025; OpenXBuild launched 2026-01-06 (as of 2026-02-09; [12]). The rebrand to The Intelligent SSP came on 2026-04-13 and OpenX IQ, a machine learning layer, on 2026-06-23 (as of 2026-08; [13]). OpenX claims 15 straight quarters of year-over-year revenue growth and a fully cloud-based stack (company claims, as of 2026-11-02; [8]).
- CTV news: an attention targeting test through OpenXSelect claimed 47% lower cost per acquisition (company claim, as of 2026-11-19; [11]); a Samba TV partnership followed (as of 2026-11-23; [10]).
- OpenX sued Google for antitrust damages on 2025-08-04 in the Eastern District of Virginia (one secondary source, not checked against the docket; as of 2026-08; [13]).
- Stability: the last reported layoffs were in 2018 to 2019, when OpenX left the ad server business (older events, still the latest found; [12], [13]). Report 048 cites a 38% drop in OpenX job postings in 2026 and outside headcount estimates of about 400 to 600 (as of 2026-12-18; [4]). Blind rates OpenX 3.3 from 9 reviews, with work-life balance 4.6 and career growth 2.8 (as of 2026-12-23; [25]).
- The careers page warns of recruiting scams: OpenX makes no offer without an interview and never asks for money (as of 2026-12-23; [7]).

## Five questions to ask (More important)

1. The posting for the new Global Head says success will be measured by net revenue and cloud cost. How is Support Engineering measured today, and will that change? [3]
2. That posting names gaps in discrepancy and reporting tools. What do support engineers use today to investigate a discrepancy, and what would you want built first? [1], [3]
3. How does the queue split between publisher integrations (Prebid, server-to-server OpenRTB, VAST and CTV) and buyer or curation work such as OpenXSelect deals? Have OpenXBuild and OpenX IQ brought new kinds of tickets? [13], [14]
4. What hours does the US remote engineer keep, and is there weekend or incident duty for revenue-impacting issues? [1], [3] [inferred from JD]
5. Your docs list an MCP server with a "Troubleshoot a Deal" skill, and the posting warns against AI slop. How are AI-written answers checked before they reach a partner? [1], [14]

Spares: what changes for Technology Operations under the new CEO [8]; how this seat differs from the 2025 buy-side Support Engineer II seat [6].

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: the auction, the OpenRTB fields, Prebid and the discrepancy case. The site tags its ads.txt, sellers.json and VAST part Can skip, because no report it found asks about them; for OpenX keep that part, because the posting names VAST and CTV and OpenX's docs list ads.txt, app-ads.txt and the supply chain object ([1], [14]).
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: the discrepancy duty.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: custom reports, joins and row counts.
- More important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser` and [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: reproducing issues and reading response codes.
- More important: [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: timeouts and no-bids.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`, [First reply, updates and handover](../../site/subject.html?id=reply) `reply` and [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: partner emails and calls.
- Less important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read` and [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: JavaScript you did not write; `langs` covers the event loop and promises.
- Less important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`, [Linux in short](../../site/subject.html?id=linux-short) `linux-short` and [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: log analysis, the Unix command line, Python scripts.
- Less important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: BigQuery is a nice-to-have, and the team's leader is measured on cloud cost.
- Less important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`, [Improve a dashboard](../../site/subject.html?id=dash) `dash`, [Data quality](../../site/subject.html?id=quality) `quality` and [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools` (Salesforce, Jira, Charles).
- Less important: [Networking in short](../../site/subject.html?id=net-short) `net-short`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [DNS](../../site/subject.html?id=dns) `dns` and [TLS and certificates](../../site/subject.html?id=tls) `tls`: TCP/IP is a nice-to-have, and networking came up in 11 of 15 support accounts at other companies ([26]).
- Less important: [Lead an incident](../../site/subject.html?id=incident) `incident`, [Angry customers, and saying no](../../site/subject.html?id=angry) `angry` and [Explain it in plain words](../../site/subject.html?id=explain) `explain`.
- Less important: [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Walk me through your project](../../site/subject.html?id=project) `project`, [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`, [Your questions to them](../../site/subject.html?id=questions) `questions` and [Pay, references and the offer](../../site/subject.html?id=offer) `offer`.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way for an OpenX support loop; the posting asks for scripts, not algorithms.
- Can skip: none with evidence. No source shows an OpenX round that leaves a topic out; subjects the posting does not name (database administration, Kubernetes, cloud infrastructure) are left off this list.

Missing from the site:
- Why a deal does not deliver: the `adtech` page names `pmp.deals` and floors only. In short: a deal carries an ID, a floor in CPM and an allowed list of buyer seats; with `private_auction` set to 1 only deal bids count; `bcat` and `badv` block categories and advertiser domains (as of 2026-12-23; [17]).
- Ad quality and invalid traffic controls: required by the posting ([1]); the site mentions invalid traffic only as a cause of discrepancies.
- Video and CTV: VAST is the XML that tells a video player which ad to play; VAST 4 split media files from verification and interactive code and added a file for server-side ad insertion; SIMID replaces the deprecated VPAID; a VAST CTV addendum exists (as of 2026-12-17; [19]). OpenRTB 2.6 added CTV features and ad pods (as of 2026-12-23; [17]). The site has none of the CTV part.
- ads.txt and the supply chain: ads.txt lists the companies a publisher authorizes to sell its inventory, app-ads.txt does the same for apps and CTV, and the `schain` object shows every seller on the path (as of 2026-09-14; [18]). A missing line makes buyers skip the inventory [inferred].
- JavaScript and DOM debugging: reading an ad tag, console errors, breakpoints, editing the DOM. The site's "DOM" pages mean optical monitoring.
- Proxy tools such as Charles: the site names Charles only as a key term.
- Looker Studio and GCP Logs Explorer: the site has one line on Looker Studio and nothing on Logs Explorer.

## Gaps and how to answer them (Less important)

- Support years: "My titles were engineering, but much of the work was support: a classifier that cut support processing time 90% and a support chatbot at Volvo Cars, and data problems I chased for stakeholders until the numbers matched."
- Ad tech: "Not yet in a job. I have read the OpenRTB 2.6 spec, Prebid's docs and the OpenX adapter page. For example, a 204 is a no-bid, and a deal with `private_auction` set takes only deal bids." Say only what you have read.
- JavaScript and the DOM: "I read JavaScript more often than I write it. I start from the console error, find the line, and check that the element the tag writes into exists."
- Salesforce, Jira, Confluence, Charles, Looker Studio: none is in your CV. Say so, and tie each to a tool you have used, as `worktools` shows.
- Hours and on-call: not in the posting (as of 2026-12-18; [1]). Ask in the screen.

## Sources (Can skip)

1. OpenX (Lever), "Support Engineer II", https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4, created 2026-12-16, read 2026-12-18 (saved copy: career-data/jds/048-2026-12-18_openx_support-engineer-ii.md). employer page
2. OpenX, Lever postings API, https://api.lever.co/v0/postings/openx?mode=json, read 2026-12-23 (14 postings, 2 in Technology Operations). employer page
3. OpenX (Lever), "Global Head of Customer Success Engineering", https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3, created 2026-10-29, read 2026-12-23. employer page
4. Repository file: career-data/reports/048-openx-2026-12-18.md (evaluation report, 2026-12-18) and career-data/application-drafts/048-openx-2026-12-18.md (form questions and answers, 2026-12-18), read 2026-12-23. other
5. Built In, copy of OpenX's "Director, Support Engineering" posting, https://builtin.com/job/director-support-engineering/7445999, removed 2025-12-01, read 2026-12-23. employer page
6. Built In, copy of OpenX's "Support Engineer II (adtech buy side and data partners)" posting, https://builtin.com/job/support-engineer-ii-adtech-buy-side-and-data-partners/6549393, removed 2025-07-26, read 2026-12-23. employer page
7. OpenX, "Careers", https://www.openx.com/company/careers/, read 2026-12-23. employer page
8. OpenX press release, Robert Horler appointed CEO, https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/, 2026-11-02, read 2026-12-23. employer page
9. OpenX homepage, https://www.openx.com/, read 2026-12-23. employer page
10. OpenX newsroom, https://www.openx.com/news-press/, read 2026-12-23. employer page
11. OpenX press release, attention targeting in CTV, https://www.openx.com/press-releases/openx-attention-targeting-cuts-ctv-cost-per-acquisition-47-in-head-to-head-test/, 2026-11-19, read 2026-12-23. employer page
12. PPC Land, article on Matt Sattel named CEO after John Gentry's death, https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/, 2026-02-09, read 2026-12-23. news
13. PPC Land, "Explaining OpenX", https://ppc.land/explaining-openx/, undated (latest status line August 2026), read 2026-12-23. news
14. OpenX partner docs, navigation only (article pages need a partner sign-in), https://docs.openx.com/, read 2026-12-23. employer page
15. Prebid.org, OpenX bid adapter, https://docs.prebid.org/dev-docs/bidders/openx.html, read 2026-12-23. other
16. Prebid.org, introduction to Prebid, https://docs.prebid.org/overview/intro.html, read 2026-12-23. other
17. IAB Tech Lab, OpenRTB 2.6 specification, https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md, read 2026-12-23. other
18. IAB Tech Lab, ads.txt, https://iabtechlab.com/ads-txt/, page updated 2026-09-14, read 2026-12-23. other
19. IAB Tech Lab, VAST, https://iabtechlab.com/standards/vast/, page updated 2026-12-17, read 2026-12-23. other
20. Glassdoor, OpenX interview review (Software Development Engineer, February 2026), https://www.glassdoor.co.in/Interview/OpenX-Interview-E424191-RVW102612852.htm, read as a search summary 2026-12-23 (mapping of the summary to this page not confirmed). candidate report
21. Glassdoor, OpenX interview review (SDET, November 2025), https://www.glassdoor.ie/Interview/OpenX-Interview-E424191-RVW101140626.htm, read as a search summary 2026-12-23 (mapping not confirmed). candidate report
22. Glassdoor, OpenX Engineer interview questions (Pasadena, March 2025), https://www.glassdoor.ca/Interview/OpenX-Engineer-Interview-Questions-EI_IE424191.0,5_KO6,14.htm, read as a search summary 2026-12-23. candidate report
23. Glassdoor, OpenX Staff Test Automation Engineer (Python) interview questions (Krakow, February 2025), https://www.glassdoor.co.in/Interview/OpenX-Staff-Test-Automation-Engineer-Python-Interview-Questions-EI_IE424191.0,5_KO6,43.htm, read as a search summary 2026-12-23. candidate report
24. 1point3acres, OpenX tag page (4 engineering posts, 2016 to 2019), https://www.1point3acres.com/bbs/tag-1074-1.html, read as search summaries 2026-12-23 (the page refused a direct fetch). candidate report
25. Blind, OpenX company page (no interview threads; ratings), https://www.teamblind.com/company/OpenX/, read 2026-12-23. other
26. Repository file: research/29-support-interview-experiences-2026-12-22.md (15 support interview accounts at 7 other companies), read 2026-12-23. other
27. Repository file: career-data/interview-prep/story-bank.md (stories still needed, 2026-12-23), read 2026-12-23. other

Searches with no result (2026-12-23): Glassdoor summaries for OpenX support engineer, technical account manager, account manager and ad operations roles; 1point3acres searches "OpenX 面经" and "openx 电面 一亩三分地" (only the four old engineering posts); one LeetCode Discuss search; Blind's OpenX interview search (it returns OpenAI posts). The study site's own text on the same subjects is in site/data/guide/posting-skills.js (section psk-adtech), read 2026-12-23.
