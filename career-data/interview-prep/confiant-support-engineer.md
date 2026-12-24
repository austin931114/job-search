# Interview Intel: Confiant, Support Engineer

**URL:** https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b
**Legitimacy:** High Confidence
**Report:** [073](../reports/073-confiant-2026-12-22.md)
**Tracker:** #73, score 3.7/5, status Applied (as of 2026-12-23); applied 2026-12-22 in the owner-approved no-cap batch of that day ([2] [12])
**Researched:** 2026-12-23 (second pass the same day)
**Sources:** 3 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (none found), 0 other candidate reports, 8 employer pages, 1 news and other, a prep site that was not used (3 candidate reports in all, 1 of them from 2025 or 2026). Glassdoor refused every direct read, so all 3 were read as search summaries, twice; none was read in full, and all 3 are for engineering roles, not support. A second search on 2026-12-23, in English and Mandarin, found the same 3 reviews and nothing else: 1point3acres has no Confiant page, and Zhihu and Xiaohongshu returned nothing. Reddit could not be searched, and Blind was not searched by name.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no published process and no named values, and the only three candidate reports are Glassdoor snippets for engineering roles (2023 to 2025), none for support; a second search in English and Mandarin on 2026-12-23 found nothing more.
**Process in one line:** no report covers a Confiant support role, so every step is inferred from the posting: a recruiter screen, a hiring manager from Customer Operations, a practical investigation (a redirect, a HAR file, ad markup), a written update, a product demo or whiteboard, perhaps a talk with Security (inferred); engineering reports give about four weeks to six months, with no offer in any of them [candidate reports only].
**Study first:** [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech), [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad), [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser)
**Biggest risk:** ad operations or ad tech experience is required and missing from your CV: learn how a header-bidding auction and a forced redirect work, practice one HAR walkthrough in Chrome DevTools, and say plainly that ad tech is new to you.

## The 15-minute version (More important)

- The evidence is thin. Confiant publishes no interview process and no list of values. The only three reports are Glassdoor snippets for engineering roles, all negative in tone, none for support, and none of the three got an offer ([10] [11]). A second search in English and Mandarin found nothing more ([13] [14]). Every step and question below is [inferred from JD].
- What decides it: the practical work the posting describes. Practice one written walkthrough of a redirect investigation: the ad markup, the network waterfall in a HAR file (a saved recording of every request a page made), the redirect chain, the root cause and the customer update [inferred from JD]. Report 073 says to practice reading a HAR file in Chrome DevTools before the interview ([2]).
- The biggest gap: ad operations or ad tech (required, missing), with DevTools and HAR analysis also missing from your CV ([2]). Honest answer: "Ad tech is new to me. I know how a header-bidding auction runs: Prebid, the SSP, the DSP and the ad server." Say the second sentence only after you have studied it; report 073 advises saying plainly that ad tech is new and showing you can learn it fast ([2]).
- For "why us": Confiant's own security research. With Citizen Lab it traced ads aimed at Al Jazeera staff that were meant to install Candiru spyware, which Confiant calls the first documented chain from an ad to on-device malware (2026-12-11; [7]). Tie it to your CrowdStrike work: a threat classifier and a database of normalized CVE data.
- Level and pay: hiring is at Support Engineer III ($85,000 to $160,000) or IV ($100,000 to $180,000), the two pay tiers on the posting (as of 2026-12-23; [1] [3]). Report 073 says aim for III, and expects an offer in the lower half of III ([2]). The form had no salary question ([12]); decide your number before the first call.
- Contact may be slow: older Glassdoor reports describe a six-month process (a Jr Engineer, May 2024) and being ignored (a Detection Engineer, October 2023) ([10]) [candidate reports only, 2 of 3, read as search summaries]. A polite follow-up after one or two weeks of silence is reasonable. Corrected on 2026-12-23 (review): added the roles and dates the rule requires.

## Interview steps, in order (More important)

Typical: not reported for support. Glassdoor snippets give six months (a Jr Engineer, May 2024) and about four weeks (role not shown, May 2025); the third, a Detection Engineer (October 2023), applied online and rated the interview easy; none of the three got an offer (as of 2026-12-23; [10]) [candidate reports only]. No report covers this title or any support role, so every step below is [inferred from JD].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Not reported | Recruiter | Background, level III or IV, time zone, on-call | [inferred from JD] |
| 2 | Hiring manager | Not reported | A manager from Customer Operations | Support experience, the queue, incidents | [inferred from JD] |
| 3 | Practical exercise | Not reported; live or take-home: reproduce a malvertising redirect, read a HAR file and ad markup, judge a flagged creative | Team members | Investigation and judgment | [inferred from JD] |
| 4 | Written update | Not reported; a customer or incident update | Not reported | Clear, calm writing | [inferred from JD] |
| 5 | Demo or whiteboard | The posting asks that you can demonstrate and whiteboard Confiant's products; the format is not reported | Not reported | Explaining the product | [1]; format [inferred from JD] |
| 6 | Talk with Security | Possible, since the posting names Security as the escalation partner | Security team | Security judgment | [inferred from JD] |

- AI in hiring: Confiant may use AI and machine learning tools to help screen applications against the job's criteria; people review, and the tools make no decisions. A New York City notice gives residents 10 business days to decide whether to go on (as of 2026-12-22; [1]).
- On 2026-12-23 this was the only job on Confiant's job board, published 2026-12-21, in Customer Operations, team Technical Escalations ([3]).

## What each round tests, and how to prepare (More important)

### Recruiter and hiring manager screens (More important)
- No questions are reported. Likely [inferred from JD]: your 3+ years in support, technical support, trust and safety or security operations; any ad operations exposure; working a high-volume queue; communicating during a live incident; occasional on-call; III versus IV.
- Follow-up depth: not reported.
- A strong answer: the support classifier that cut processing time 90% and the support chatbot at Volvo Cars, the lost-rows fix, and the CrowdStrike security data; then a plain "ad tech is new to me" (report 073's advice; [2]).

### Practical investigation (More important)
- Likely tasks [inferred from JD]: reproduce a forced redirect a publisher reports (device, browser, geo, network trace, ad markup); find the creative and the demand path behind it; explain cloaking (showing analysts a clean ad and users a bad one); explain an impression count that differs between Confiant's monitoring and an ad server report; write a regular expression for a blocklist; run basic SQL.
- Tools the posting names: Chrome DevTools, HAR analysis, and debugging with an AI assistant such as Claude (as of 2026-12-22; [1]).
- Follow-up depth: not reported.
- A strong answer: say your plan, change one thing at a time (device, browser, location, network), save the HAR, follow the redirect chain to the creative, and name the demand path. Report 073 rates your Python, SQL and Claude use as strong ([2]).

### Ad tech basics (More important)
- Likely [inferred from JD]: how a header-bidding auction works (a Prebid wrapper, SSPs, DSPs, an ad server such as Google Ad Manager), where Confiant's script sits, and VAST for video. The posting lists integrations for display, video and in-app, with wrappers, Prebid, APS and APIs ([1]).
- Follow-up depth: not reported.
- Product fact to use: Confiant blocks a harmful ad before it renders and lets an eligible ad take the slot through an automatic re-auction (as of 2026-12-23; [5]).

### Judgment and communication (More important)
- Likely [inferred from JD]: a blocking decision on a flagged creative; a false-positive dispute with a platform; a calm update to a publisher during a live incident; a root cause explained without jargon.
- Context: a platform customer quoted on Confiant's site says most of its cases are now requests to adjust ad quality filters, with almost no malware reports (as of 2026-12-23; [5]).
- Follow-up depth: not reported.
- A strong answer: [Data Accuracy] Lost rows in the Proptimal extraction pipeline, told for a non-technical listener (report 073 rates "root cause explained" strong; [2]).

### Demo or whiteboard (More important)
- The posting asks that you can demonstrate and whiteboard Confiant's products ([1]). Prepare a 5-minute drawing: the publisher page, the auction, where Confiant checks the ad, and what happens when it blocks one (the re-auction) [inferred from JD].
- Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- No named values list was found; the careers page needs JavaScript and showed no text (as of 2026-12-23; [4]).
- The About page invites people who think in systems and work from evidence, and says Confiant protects people by serving businesses (as of 2026-12-23; [4]).
- Traits the posting asks for: calm judgment during escalations, a customer-first mindset, organization, attention to detail, accountability, transparency, an investigative mindset, entrepreneurial spirit, and a passion for web technology and malvertising trends (as of 2026-12-22; [1]).
- Behavioral style: not reported.
- Stories to have ready:
  - [Standards] Normalized CVE database at CrowdStrike: security data.
  - [Efficiency] Support processing time at Volvo Cars: support automation, a 90% cut.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: a root cause explained plainly.
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI with checks, which fits "debugging with Claude".
- Report 073 also suggests a live incident you handled calmly ([2]). No story-bank story covers a live customer incident, so use one only if it is true.

## Company facts (Less important)

- (More important) What it sells: security for the ad economy, for publishers and platforms (SSPs and DSPs). It blocks harmful ads before they render and lets an eligible ad take the slot, classifies ads by brand and category, offers creative search, incident reports and quality controls, and links the ad, landing page and demand path to trace risk to its source. It covers display, native and video, and pricing is not per scan (as of 2026-12-23; [5]).
- (More important) The team: Technical Escalations in Customer Operations, the front line when a malicious or disruptive ad (forced redirects, scareware, malware, scams) reaches a publisher or platform partner. It reviews flagged creatives, refines blocking rules, settles false-positive and false-negative disputes, verifies integrations and feeds findings to Product and Security. Fully remote in your own time zone with occasional on-call (as of 2026-12-23; [1] [3]). Corrected on 2026-12-23 (review): the card also said optional monthly gatherings in New York City, but the posting text (re-read through the Ashby API) says nothing about gatherings; that line came from the saved posting's summary header. Its only New York items are the company address and a notice for New York City residents.
- (More important) Recent research: the Discover-Tech case (2026-12-11; [7]). After a coordinated shutdown, the operators came back as a new company with new domains, then went dark about a week later. Confiant asks DSPs to adopt buyers.json and the DemandChain object (both show who sold an ad). Its briefing page says the ad was found in April, and the takedown came four months later (undated; [8]). SourTrade (2026-07-28; [9]): malvertising that poses as crypto and trading brands and assembles its malware inside the browser, so each file differs and hash-based detection fails. It also cloaks itself from analysts.
- Leadership: co-founder and CEO Louis-David (LD) Mangin; co-founder and CTO Jerome Dangu. The site says more than 1,000 brands trust Confiant (as of 2026-12-23; [4] [5]); its case studies page lists 13 items, among them Complex Media, Equativ and Insider Inc., and also Gannett, Freestar, Raptive and Fandom (as of 2026-12-23; [15]).
- Other 2026 posts: scam operations built to rebuild (September), uncertainty as an ad management problem (August), verification steps after Google's expanded verification and Ofcom's proposed scam ad rules (July), and a piece on Ogury's ad quality (May). 2025 posts include a partnership with AdPushup (October) and a holiday scam warning (November) (as of 2026-12-23; [6]).
- Funding, headcount and revenue: none found.

## Five questions to ask (More important)

1. During the Discover-Tech case, how did Technical Escalations work with Security Research and with the affected publishers? [Discover-Tech; [7] [8]]
2. SourTrade cloaks itself and assembles its payload in the browser. How does the team reproduce a cloaked redirect that a publisher reports: devices, locations, VPNs, emulators? [SourTrade; [9]]
3. A platform customer says most cases are now ad quality filter changes. What does the queue look like today by ticket type, and what are the response targets? [the customer quote; [5] [1]]
4. How are blocking decisions and false-positive disputes kept consistent across analysts and platforms? [the posting's dispute duty; [1]]
5. The posting lists debugging with Claude as a plus. How does the team use AI in investigations, and what are the rules for customer data and creatives? [the nice-to-have list; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: ad tech is required and your biggest gap; it covers the auction, header bidding, VAST and impression counts that differ.
- More important: [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad) `ind-ad`: the posting requires ad tech experience and staying current with malvertising and industry trends; this subject gives Confiant's malvertising rate for 2025, a practice answer on a forced redirect, who keeps which fee, and the privacy strings each ad request carries.
- More important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser`: DevTools and HAR analysis are required, and both are gaps.
- More important: [Proxy and SDK debugging on web and mobile](../../site/subject.html?id=proxy-debug) `proxy-debug`: reading ad tags and iframes in DevTools, and in-app SDK ad debugging with Charles, a nice to have in the posting.
- More important: [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: redirects are status codes and headers.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: reproducing a report step by step.
- More important: [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: cloaked ads show up only for some users and places.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: live malvertising incidents and timely updates.
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: a high-volume queue and clear updates during live incidents are required.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: root causes for non-technical publishers.
- More important: [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`: false-positive disputes and calm judgment during escalations are named.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: excellent written communication is required; the written incident update.
- More important: [The mock demo](../../site/subject.html?id=demo) `demo`: the posting asks for a product demo or whiteboard.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Google Ad Manager, Prebid.js and APS are named and new to you.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: Python or PHP scripting and regular expressions for blocklists are nice to haves.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: basic SQL for discrepancy analysis is a nice to have.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: debugging with Claude is a nice to have.
- More important: [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec`: security concepts are a nice to have; this covers web app attacks such as XSS, not ad attacks.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: a gap is that you have never held a support desk title.
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: a likely way to test the escalation work; no reports either way.
- Less important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: Confiant sells security, and this subject explains how security vendors keep customers (trust, fast fixes and proof); the posting's security items (malware, phishing, cloaking, redirects) are attacks it does not teach, and the posting names none of its audits or flaw lists; no reports either way.
- Less important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`: how support loops usually run, since Confiant publishes none.

Missing from the site (`adtech` covers the auction, header bidding with Prebid.js, Google Ad Manager line items, VAST, ads.txt, sellers.json and impression counts, and `ind-ad` the industry; checked again on 2026-12-23 against site/data, including the 22 subjects and the 9 industry subjects added that day):
- Malvertising and ad security, narrowed on 2026-12-23: `ind-ad` now gives Confiant's malvertising rate for 2025, the sessions that forced redirects hijacked that year, and one practice answer on handling a forced redirect. Still missing: how forced redirects, scareware, scam and prohibited creatives and cloaking work, and reproducing a report across device, browser, location and network: no subject teaches it; no match for cloaking or scareware (`websec` covers attacks on web apps).
- Tracing a redirect chain through ad tags and creative JavaScript to the creative, narrowed on 2026-12-23: Proxy and SDK debugging on web and mobile (`proxy-debug`) now covers iframes and their frame context in DevTools, reading an ad tag in Elements, DOM change breakpoints and the Network Initiator column, and `ind-ad`'s practice answer names the step, but no subject shows how to follow the chain from the ad markup to the creative.
- Creative review as trust and safety work: blocking rules, false-positive and false-negative disputes with platforms, consistent decisions: no match (`ml` covers precision and recall only as model metrics).
- Buy-side transparency: buyers.json and the DemandChain object that Confiant asks DSPs to adopt: no match for either (`adtech` covers sellers.json only).

## Gaps and how to answer them (Less important)

- Ad operations or ad tech (required, missing; [2]): "Ad tech is new to me. My nearest work is security data at CrowdStrike." Then show what you learned about the auction and Prebid.
- Chrome DevTools, HAR and network analysis (required, missing; [2]): not named in your CV. Practice reading a HAR file before the interview, and say you practiced it rather than used it at work.
- 3+ years of support, technical support or security operations (required, partial; [2]): "I have 4+ years, and my support work was building the tools: the support classifier and chatbot at Volvo Cars. I have not held a support desk title."
- JavaScript and ad markup (required, partial; [2]): React, Next.js, Playwright and Cypress are on your CV; ad markup is not.
- High-volume queue and incident communication (required, partial; [2]): you present to executives and ran Kubernetes logging and metrics, but no queue work is on your CV. Say so.
- Security and trust and safety concepts (nice to have, partial; [2]): the CrowdStrike threat classifier and CVE data; cloaking and phishing are new.

## Sources (Can skip)

1. Confiant, "Support Engineer" posting, Ashby, https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b; saved copy ../jds/073-2026-12-22_confiant_support-engineer.md (2026-12-22), read 2026-12-23. employer page
2. Evaluation report 073, ../reports/073-confiant-2026-12-22.md, 2026-12-22, read 2026-12-23. local file
3. Ashby job board API, Confiant, https://api.ashbyhq.com/posting-api/job-board/confiant, read 2026-12-23, and again in the review the same day with compensation (still listed and open; workplace Remote; pay tiers Support Engineer III $85K to $160K and Support Engineer IV $100K to $180K; no text on gatherings). employer page
4. Confiant, "About us", https://www.confiant.com/about-us, read 2026-12-23. employer page
5. Confiant, customers page, https://www.confiant.com/customers, read 2026-12-23. employer page
6. Confiant, news page and RSS feed, https://www.confiant.com/news and https://www.confiant.com/news/rss.xml, read 2026-12-23. employer page
7. Confiant, "After Discover-Tech, an Existential Crisis for Online Advertising", https://www.confiant.com/news/an-existential-crisis-for-online-advertising, 2026-12-11, read 2026-12-23. employer page
8. Confiant, "Not business as usual" (Discover-Tech briefing), https://www.confiant.com/not-business-as-usual, undated, read 2026-12-23. employer page
9. Confiant, "Understanding SourTrade", https://www.confiant.com/news/understanding-sourtrade, 2026-07-28, read 2026-12-23. employer page
10. Glassdoor, Confiant interview reviews (Detection Engineer, October 2023; Jr Engineer, May 2024; role not shown, May 2025), two search summaries read 2026-12-23 (the second adds that none of the three got an offer and that the 2023 reviewer applied online and rated the interview easy); addresses returned: https://www.glassdoor.com/Interview/Confiant-Interview-E2287138-RVW78850799.htm, https://www.glassdoor.co.uk/Interview/Confiant-Interview-E2287138-RVW80592379.htm (also https://www.glassdoor.co.in/Interview/Confiant-Interview-E2287138-RVW80592379.htm), https://www.glassdoor.com/Interview/Confiant-Interview-E2287138-RVW87805023.htm and https://www.glassdoor.ca/Interview/Confiant-Interview-E2287138-RVW97659092.htm (the summaries did not say which address is which role). candidate report
11. Local research: ../../research/29-support-interview-experiences-2026-12-22.md and ../../research_notes/Support infra prep verification/web-api.md (2026-12-22 to 2026-12-23; they found 0 Confiant support reports), read 2026-12-23. local file
12. Tracker, ../data/applications.md, row 73 (Notes column), read 2026-12-23. local file
13. Scoutify, Confiant interview page, https://scoutify.com/companies/confiant/interview/, seen as a search summary 2026-12-23. Not used: the site says its questions are inferred from Confiant's open roles and company profile, not reported by candidates. news and other (prep site)
14. 1point3acres, Confiant interview list, https://www.1point3acres.com/interview/company/confiant, checked 2026-12-23: no such page (HTTP 404). Searches of Zhihu and Xiaohongshu the same day returned nothing. checked, no source
15. Confiant, case studies page, https://www.confiant.com/case-studies, read 2026-12-23 (review): 13 items, one of them (PubMatic) a blog post. employer page
