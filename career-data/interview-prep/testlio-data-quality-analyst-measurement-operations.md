# Interview Intel: Testlio, Data Quality Analyst, Measurement Operations

**URL:** https://job-boards.greenhouse.io/testlio/jobs/8471257
**Legitimacy:** High Confidence, but a candidate pool for upcoming openings rather than one open seat
**Report:** [166](../reports/166-testlio-2026-12-23.md)
**Tracker:** #166, score 3.3/5, status Applied (as of 2026-12-23); applied 2026-12-23 ([2] [3])
**Researched:** 2026-12-23
**Sources:** about 10 Glassdoor reviews (7 read directly on 2026-12-23; the rest only as search summaries), 0 Blind posts, 0 Reddit threads and 0 LeetCode Discuss posts (none searched), 0 1point3acres or other Mandarin posts ("Testlio 面经" searched once; it returned a Chinese summary of Glassdoor and Trustpilot material), 0 other candidate reports (tester reviews on Trustpilot were seen only through that summary and are not counted), 12 employer pages, 1 news and other (about 10 candidate reports in all, 2 of them from 2025 or 2026; none for a data quality, analytics QA or Dedicated to Client role). Not searched: Blind, Reddit, LeetCode Discuss, Indeed, Trustpilot directly. Also 4 local files and checks.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: Testlio prints its six steps and "3-4 weeks" in the posting, but its about 10 candidate reports (2 from 2025 or 2026) are for testing, engineering and management roles, none for analytics QA.
**Process in one line:** printed in the posting: application, recruiter interview, hiring manager interview, stakeholder interview, reference checks, then offer and background check, which "typically takes 3-4 weeks"; no test is listed for this role, though two 2025 reports for other Testlio roles had online tests before the interviews.
**Study first:** [Data quality](../../site/subject.html?id=quality), [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser), [HTTP: methods, headers and status codes](../../site/subject.html?id=http), [TLS and certificates](../../site/subject.html?id=tls)
**Biggest risk:** this is an hourly contractor seat in a candidate pool, not a salaried job: weekly pay through PayPal or Payoneer, your own taxes, no benefits, your own MacBook and test device, through 2027-12-31, with pay not posted, so it may not meet your $80,000 salaried floor at all (as of 2026-12-23; [1] [2]).

## The 15-minute version (More important)

- Read the terms first. The form and posting describe an hourly contractor seat: paid weekly in USD through PayPal or Payoneer; contractors pay their own taxes and get no benefits; you supply your own 2023 or newer MacBook plus a test device such as a Chromecast, iPhone or Android phone; the contract runs through 2027-12-31 with a possible extension; and "This is a future opportunity: we're building a pool of candidates for upcoming openings" (as of 2026-12-23; [1] [2] [17]). Pay is not posted, and the form asks an hourly rate.
- What that means for you: you look for salaried jobs at $80,000 base or more, which is $38.46 an hour at 2,080 hours (as of 2026-12-23; [2]). A contractor also pays self-employment tax (15.3% on most net earnings, both halves of Social Security and Medicare) and their own health insurance ([15]), so a rate that matches your floor must be clearly above $38.46. The posting's benefits list (flexible paid time off, stock options, a learning stipend) seems to describe employees and conflicts with the form; ask which apply ([1]).
- What decides it, if you go on: proving that analytics events fire as specified on web, mobile and connected TV. The posting asks you to "Inspect network traffic and API calls with Charles Proxy, Postman, and browser dev tools", find "gaps, duplicates, and anomalies" in logs and session data and "trace each one to its root cause", and write bug reports "an engineer can reproduce without follow-up questions" (as of 2026-12-17; [1]).
- How Testlio tests: six printed steps over "3-4 weeks", with no test listed ([1]). But two 2025 reports for other roles had tests early: a testing task due in 24 hours, then TestGorilla logic, reading and personality tests with a required score, before the manager interviews (as of 2025-10-09; [13]); and a proctored multi-step exam before any interview, which Testlio's reply called a skills exercise unrelated to the job (as of 2025-02-08; [14]) [candidate reports only].
- The one exercise to practice: the iPhone "video start" check through Charles Proxy. Put the phone on the same Wi-Fi with the Mac as its proxy, install and trust the Charles root certificate, turn on SSL proxying for the analytics host, play a video, filter the calls, and check the event name, its parameters and that it fires once; then write the defect (title; device, OS and app version; steps; expected against actual; the request as evidence; how often; the metric affected) [inferred from JD]. Testlio's own example defect: a "Video_Start" call that arrived as "video_start" and undercounted unique viewers (undated page, read 2026-12-23; [7]).
- Biggest gap: no analytics tagging, measurement or streaming media work, and no Charles Proxy or network traffic reading, in your CV; Postman and other test tools are there (as of 2026-12-23; [2]). Answer with the lost-rows story: a count that looked wrong (40 rows read where there were 301), traced to its cause.
- Why Testlio: its analytics testing service checks event, video and ad tracking with Charles Proxy, Adobe, Segment and Amplitude ([6]), and its case study for a "Big-6" broadcaster covers 12,000 data calls each run and 150 data issues found in a quarter across 20+ apps on mobile, Roku and Apple TV (as of 2026-12-23, page undated; [7]).

## Interview steps, in order (More important)

Typical: "our interview process typically takes 3-4 weeks to complete" ([1]); reports for other roles run from 1 week (developer, 2025) to 2+ months (testing manager, May 2024) (as of 2026-12-23; [14]) [candidate reports only]. Because this is a pool, the first reply may come weeks later [inferred from JD].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application | Greenhouse form: hourly rate, equipment, contractor terms | Nobody | Fit, terms | [1] [2] |
| 2 | Recruiter interview | Not stated | A recruiter | Rate, terms, equipment, US hours | [1] |
| 3 | Hiring manager interview | Not stated | Probably the Testlio manager of the Dedicated to Client team | Testing skill, root cause, bug reports | [1] [4]; [inferred from JD] |
| 4 | Stakeholder interview | Not stated | Probably the client's Measurement Operations people | Fit with the client team | [1]; [inferred from JD] |
| 5 | Reference checks | Not stated | Your references | Track record | [1] |
| 6 | Offer and background check | Not stated | Not stated | Final checks | [1] |

## What each round tests, and how to prepare (More important)

### Recruiter interview (More important)
- Reported across Testlio roles: past experience, a self-introduction, why you fit, and time management; depth not described ([14]) [candidate reports only].
- Likely questions [inferred from JD]: your hourly rate; whether you own a 2023 or newer MacBook and a test device; US business hours; whether you accept contractor terms.
- Your angle: ask questions 1 and 2 below here, before you invest in later rounds. Ask for the hourly band first; any rate you name should cover your salaried floor after self-employment tax, insurance and unpaid time off (see `hire-agency` and `hire-pay`).

### Hiring manager interview (More important)
- Reported for other roles: testing assignments that need manual testing and bug-reporting knowledge (software tester, date not shown); a take-home, then a second technical interview "based on the take home assignment and task feedback" (software engineer, dated 2023-03-21) ([14]) [candidate reports only].
- Likely question [inferred from JD]: "How would you confirm that a video start event fires once, with the right parameters, on an iPhone app?" Likely chain: proxy setup and the trusted root certificate; SSL proxying for the analytics host; then "what if the app uses certificate pinning and no traffic shows?" (a pinned app accepts only one exact certificate, so it refuses the proxy's; ask the app team for a test build that trusts the proxy); then "how would you do it on a Roku or Chromecast?"
- Likely question [inferred from JD]: "The dashboard shows 20% fewer video starts on Android than last week. Walk me through it." Likely chain: is the drop real (a release, a change in traffic); reproduce on a device; compare the calls to the specification; check the case and spelling of event names; check for duplicate and missing calls in session logs; write the defect; retest after the fix.
- Your angle: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (root cause) and [Automation] Validation automation at Stampin' Up! (validation time cut 50%); name Postman, Pytest, Playwright and Cypress from your CV.

### Stakeholder interview (More important)
- No report describes it. The closest: a 2024 Testing Manager loop weighed client communication, stakeholder management and media projects, and asked why you picked Testlio (as of 2024-08-19; [14]) [candidate reports only].
- Likely question [inferred from JD]: "How do you find duplicates and gaps in session-level data?" Likely chain: a key per event (session, timestamp, event, sequence number); counts per session; the expected order (start before progress before complete); time gaps; SQL or a script to do it at scale.
- Likely question [inferred from JD]: "Where have you used AI tools in testing?" Likely chain: what you automated (parsing logs, comparing payloads with a specification) and how you checked the AI's output.
- Your angle: speak to the client in plain words: the metric affected, the cause, and what you need from them.

### A possible test (Less important)
- Not listed for this role ([1]). Format reported for a Software Test Engineer in Costa Rica, recruited in September 2025: a group information session, a testing task to finish in 24 hours, a recruiter interview, then TestGorilla logic, reading and personality tests with a required score, then manager interviews, references and a background check; content not described (as of 2025-10-09; [13]) [candidate reports only]. A software engineer was sent a multi-step proctored exam, with long questions on leadership and ethics, before any human contact (as of 2025-02-08; [14]) [candidate reports only]. An older report: a small online test, then a phone interview ([14]) [candidate reports only; older]. A Principal Software Architect posting lists a "Technical Exercise" step ([4]).
- Your angle: if the recruiter or an email names a test, ask its type, length, pass mark, and whether AI tools are allowed; on TestGorilla, a skipped question counts as wrong (as of 2026-12-23; [15]).

## Values and the behavioral round (Less important)

- Testlio's six values: Be kind, Fuel the team, Foster inclusion, Make an impact, Give a damn, Challenge forward; and a culture framework called ROAR: Relentless, Open, Adaptive, Resilient (about page, as of 2026-12-23; [5]).
- The posting's "human skills": "You write bug reports that an engineer can reproduce without follow-up questions"; "You explain technical data issues clearly in written and spoken English"; "You keep digging into a discrepancy until you find the root cause, not just the symptom"; "You manage your own priorities on a remote team and flag blockers as soon as you see them" (as of 2026-12-17; [1]). No report describes a values rubric ([14]).
- Stories to have ready (story bank): [Data Accuracy] Lost rows in the Proptimal extraction pipeline (root cause, not symptom); [Automation] Validation automation at Stampin' Up! (faster, more reliable checks); [Finance] Excel export verified against IronCalc (checking against a second source); [Community] Guiding the Aden/Hive open-source project (clear written reviews on a remote, asynchronous team).

## Company facts (Less important; the first three bullets More important)

- (More important) What it does: managed crowdsourced testing, "a 100% remote company" whose full-time and freelance teams work in "over 150 countries", with 80,000+ vetted freelance testers (as of 2026-12-23; [5] [9]). The posting calls it "growing, profitable, and cash-strong", with "a 4.7 rating on G2" (as of 2026-12-17; [1]).
- (More important) The team: the Greenhouse department is "200- Dedicated to Client (DTCs)", an embedded seat with "a major media and entertainment client whose streaming and digital products reach audiences worldwide"; the posting does not name the client, and this card does not guess (as of 2026-12-23; [1] [4]). The analytics service uses "bespoke parser technology" to check calls automatically, and tests geotargeted livestream ads on desktop, mobile and connected devices ([6]).
- (More important) Leaders: founded in 2012 by Kristel Kruustük (Founder and Board Director) and Marko Kruustük (Founder, Board Observer) ([5]). Summer Weisberg was named CEO on 2026-02-03 after serving as Chief Operating Officer and then interim CEO; she joined in 2020, and her stated focus is growth, the AI-driven platform and human-in-the-loop testing (as of 2026-02-03; [8]).
- Products: the LeoAI Engine (2025-09-09), built on 13+ years of testing data, with LeoMatch to match testers to projects ([10]); LeoInsights for QA reporting ([9]); end-to-end testing for AI products (2025-11-04; [11]); in 2026, testing for AI agents (2026-06-03), a new LeoCore platform (2026-07-20) and LeoSuccess, an AI copilot for test cases, plans and issues (2026-10-06) (as of 2026-12-23; [18]).
- Growth: 55% year-over-year bookings growth in the first half of 2026, and the first crowdsourced testing platform listed on the AWS and Microsoft marketplaces (as of 2026-07-29; [19]).
- Clients named in a growth note: Paramount, PayPal, Clari, Strava, Whatnot and Merck; Hallmark+ is credited with about $1.34 million a year in savings (as of 2026-02-25; [9]).
- Investors: Altos Ventures, Spring Lake Growth Equity Partners, Techstars Ventures and Vertex Ventures (as of 2026-12-23; [5]).
- Not found: revenue, and the number of employees as opposed to freelancers (searched 2026-12-23).

## Five questions to ask (More important)

1. How are hours set and paid, is there a weekly minimum or cap, and do any of the listed benefits (paid time off, stock options, the learning stipend) apply to contractors? [the form and the posting conflict; [1] [2]]
2. How many openings do you expect in the pool, and when? Can the contract convert to employment? [the posting's "future opportunity"; [1]]
3. How is the work split between Testlio and the client's Measurement Operations team: who writes the tracking specification, who triages defects, and who signs off a release? [[1]]
4. Which platforms take most of the time: web, iOS, Android, or connected TV such as Roku, Apple TV or Chromecast? [[1] [7]]
5. Which analytics tools and debuggers does the client use, and does a parser already check calls automatically? [[6]]
- Spare: how do you measure the validation team's quality: escaped defects, time to detect, coverage of the specification? [the posting asks for data quality reporting; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst) (its title match covers "data quality") ([15]).

- More important: [Data quality](../../site/subject.html?id=quality) `quality` and [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: gaps, duplicates and undercounts.
- More important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser` and [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: the network panel, and reading requests and payloads.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: Postman and reading calls and responses.
- More important: [TLS and certificates](../../site/subject.html?id=tls) `tls`: a proxy needs a trusted root certificate to read HTTPS; the "Certificate pinning" term explains why a pinned app hides its traffic ([15]).
- More important: [Mobile apps](../../site/subject.html?id=mobile) `mobile`: iPhone and Android testing.
- More important: [Ad tech: the auction, the impression and two counts that disagree](../../site/subject.html?id=adtech) `adtech`: media measurement and counts that disagree; the only site text that names Charles.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` and [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: reproducible bug reports, and the root cause, not the symptom.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts` and [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: raw logs and session data, and AI in testing.
- More important: [Staffing agency calls, contracts and rates](../../site/subject.html?id=hire-agency) `hire-agency`: hourly contractor terms; its "1099 contract" term covers self-employment tax and insurance ([15]).
- More important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`, [CoderPad, Karat, Codility and TestGorilla](../../site/subject.html?id=oa-code-other) `oa-code-other` and [Work style surveys, simulations and games](../../site/subject.html?id=oa-self) `oa-self`: two 2025 reports for other Testlio roles had tests before the interviews, one of them TestGorilla logic, reading and personality tests with a required score ([13], [14]).
- Less important: [SQL](../../site/subject.html?id=sql) `sql` and [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: finding duplicates in session data at scale.
- Less important: [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: events that fire only sometimes.
- Less important: [Improve a dashboard](../../site/subject.html?id=dash) `dash`, [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics` and [Statistics and experiments](../../site/subject.html?id=stats) `stats`: what a dashboard drop means.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: an hourly rate is asked.
- Less important: [Online tests](../../site/subject.html?id=tests) `tests` and [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed) `oa-speed`: no reports either way for this role; the 2025 logic and reading tests were TestGorilla's ([13]).
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [Why this job, and why them?](../../site/subject.html?id=why) `why`.
- Less important: [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad) `ind-ad`: CTV ad prices, the 24% of CTV spend that could not be measured in Q3 2026, video viewability and the Media Rating Council, for "What do you know about our industry?" at a media client (added to the site 2026-12-23).
- Can skip: none. No report shows that a Testlio round leaves any of these out.

Missing from the site (site search, 2026-12-23; [16]):
- Analytics tagging and event validation: tracking specifications, event names and parameters, case and spelling errors, missing calls, the expected order of video events. "Raw clickstream to dashboards" (`pipes`) now covers duplicate events (dedupe by event id) and a schema check, from the pipeline side.
- Charles Proxy setup: SSL proxying, installing and trusting the root certificate on iOS and Android, throttling. Only the "Certificate pinning" term touches it.
- Connected TV testing: Roku, Apple TV, Chromecast and Fire TV, and how to proxy them. "Connected TV" appears only in ad tech text (`adtech`, and `ind-ad` for CTV prices, unmeasured spend and consent dates), not in anything on testing.
- Media analytics platforms: Adobe Analytics and its media analytics, Google Analytics 4, Segment, Amplitude, Nielsen. An outside reference: Adobe's "Test 1: standard playback" validation page ([12]).
- Contractor pay through payment platforms such as PayPal and Payoneer: `hire-agency` covers W2, 1099 and self-employment tax, but not payment platforms.

## Gaps and how to answer them (Less important)

- Analytics and measurement on web, mobile and connected TV (core duty; missing; [2]): "I have not tagged media analytics. I validate data for a living: I find where a count goes wrong and why."
- Charles Proxy and network traffic (required; partial; [2]): Postman, Pytest, Playwright and Cypress are in your CV, and you build APIs with FastAPI; install Charles and run the exercise once before the hiring manager round.
- Raw logs or session data (required; partial; [2]): the lost-rows root cause, and Kubernetes services you ran with logging and metrics.
- Your own 2023 or newer MacBook and a test device (required; unknown; [2]): say plainly what you have, and ask which test devices the client work needs.
- Strengths to lead with ([2]): 4+ years with data validation (Great Expectations checks; validation time cut 50%), AI tools in daily work, clear written English in community code reviews, and automation scripts in C#, Bash and SQL.

## Sources (Can skip)

1. Testlio, "Data Quality Analyst, Measurement Operations" posting, Greenhouse job 8471257, https://job-boards.greenhouse.io/testlio/jobs/8471257, posted 2026-12-17, read 2026-12-23; saved copy ../jds/166-2026-12-23_testlio_data-quality-analyst-measurement-operations.md. employer page
2. Evaluation report 166, ../reports/166-testlio-2026-12-23.md, 2026-12-23, read 2026-12-23 (it quotes the contractor terms from the application form). local file
3. Tracker, ../data/applications.md, row 166, read 2026-12-23. local file
4. Testlio Greenhouse job board data with content, https://boards-api.greenhouse.io/v1/boards/testlio/jobs?content=true, read 2026-12-23. employer page
5. Testlio, About, https://testlio.com/about/, read 2026-12-23. employer page
6. Testlio, Analytics testing, https://testlio.com/analytics-testing/, read 2026-12-23. employer page
7. Testlio, case study "Big-6 media data quality testing", https://testlio.com/customers/big-6-media-data-quality-testing/, undated, read 2026-12-23 (the broadcaster may or may not be the client in the posting). employer page
8. Testlio blog, "Summer Weisberg appointed CEO", https://testlio.com/blog/summer-weisberg-appointed-ceo, 2026-02-03, read 2026-12-23. employer page
9. Testlio blog, "Testlio accelerates growth", https://testlio.com/blog/testlio-accelerates-growth, 2026-02-25, read 2026-12-23. employer page
10. Testlio blog, LeoAI launch announcement, https://www.testlio.com/blog/leoai-launch-announcement, 2025-09-09, seen through search results, then read 2026-12-23. employer page
11. Testlio blog, AI testing announcement, https://testlio.com/blog/ai-testing-announcement, 2025-11-04, seen through search results, then read 2026-12-23. employer page
12. Adobe Experience League, "Test 1: standard playback", https://experienceleague.adobe.com/en/docs/media-analytics/using/legacy-implementations/validation/test1-standard-playback, read 2026-12-23 (an outside reference on validating video events). other
13. Glassdoor, Testlio Software Test Engineer interview questions, https://www.glassdoor.ca/Interview/Testlio-Software-Test-Engineer-Interview-Questions-EI_IE1142764.0,7_KO8,30.htm, a report from Costa Rica, interviewed 2025-09, dated 2025-10-09, read as search summaries in English and Chinese, then read directly 2026-12-23. candidate report
14. Glassdoor, Testlio interview reviews, about 9 more reports (2025: 1; 2024: 2 or more; 2023: 1; 2022: 1; undated: about 4), first read as search summaries 2026-12-23; the Developer and Testing Manager pages were then read directly (Software Engineer dated 2025-02-08 and 2023-03-21, Developer dated 2017-10-20; Testing Manager dated 2024-08-21, 2024-08-19 and 2022-08-09), while the tester reports remain search summaries; pages include https://www.glassdoor.com/Interview/Testlio-Interview-E1142764-RVW100555135.htm, https://www.glassdoor.co.uk/Interview/Testlio-Developer-Interview-Questions-EI_IE1142764.0,7_KO8,17.htm and https://www.glassdoor.ca/Interview/Testlio-Testing-Manager-Interview-Questions-EI_IE1142764.0,7_KO8,23.htm. candidate reports
15. Study site data: the "1099 contract" term in `site/data/t/hiring.js`, the "Certificate pinning" term in `site/data/t/web.js`, `site/data/paths.js` (sheet `data-analyst`), and the topic "TestGorilla: short tests where a skip counts as wrong" (subject `oa-code-other`, in `site/data/picks.js`), read 2026-12-23. local file
16. Search of the study site's data files (site/data/) for tracking plan, dataLayer, SSL proxy, Charles, Roku, connected TV, Adobe Analytics, Amplitude, PayPal and Payoneer, 2026-12-23. local check
17. Testlio, Greenhouse job 8471257 with its application questions, https://boards-api.greenhouse.io/v1/boards/testlio/jobs/8471257?questions=true&pay_transparency=true, read 2026-12-23 (still open; no pay range; the form states weekly pay in USD via PayPal or Payoneer, contractors pay their own taxes, pensions and insurance, no benefits such as paid time off or equipment, and asks an hourly rate). employer page
18. Testlio, News, https://www.testlio.com/news, and its 2026 press releases on AI agent testing (2026-06-03), LeoCore (2026-07-20) and LeoSuccess (2026-10-06), read 2026-12-23. employer page
19. Testlio blog, "Testlio Accelerates Global Momentum Following Record First Half 2026 Growth, Becomes the First Crowdtesting Platform on AWS and Microsoft Marketplaces", https://www.testlio.com/blog/testlio-listed-on-aws-and-microsoft-marketplaces, 2026-07-29, read 2026-12-23. employer page

Searches with no result (2026-12-23): no candidate report for any Testlio data quality, analytics QA or Dedicated to Client role; no description of the stakeholder interview; no public hourly band for this role; "Testlio 面经" found no 1point3acres posts.
