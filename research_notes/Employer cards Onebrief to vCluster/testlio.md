# Testlio, Data Quality Analyst, Measurement Operations (tracker #166): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/testlio-data-quality-analyst-measurement-operations.md`. Inputs read: evaluation report `career-data/reports/166-testlio-2026-12-23.md`, JD file `career-data/jds/166-2026-12-23_testlio_data-quality-analyst-measurement-operations.md`, the shared brief, `site/data/subjects.js`, `site/data/paths.js` (study sheet `data-analyst`) and a grep of `site/data/` (the site says nothing about Testlio). Repo notes that mention Testlio: `research_notes/Online assessments and screening tests/employers-p-to-z.md` (Testlio prints its stages; no test named for this role).

- Posting: Greenhouse job 8471257, requisition 308, department "200- Dedicated to Client (DTCs)" ([Greenhouse API](https://boards-api.greenhouse.io/v1/boards/testlio/jobs?content=true)); "Remote in AMER", US business hours; full-time contract through 2027-12-31 with possible extension; pay not posted, the form asks an hourly rate, and contractors are paid weekly in USD through PayPal or Payoneer, pay their own taxes and get no benefits; your own 2023 or newer MacBook and a test device; "This is a future opportunity: we're building a pool of candidates for upcoming openings on this team"; posted 2026-12-17 (as of 2026-12-23; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257), report 166).
- The client is "a major media and entertainment client whose streaming and digital products reach audiences worldwide"; the posting does not name it, and these notes do not guess.
- Legitimacy: High Confidence, but a candidate pool rather than one open seat (report 166).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Testlio prints the steps in the posting: application, recruiter interview, hiring manager interview, stakeholder interview, reference checks, then offer and background check; the process "typically takes 3-4 weeks to complete". No test is listed for this role. But Testlio has used tests in other hiring: a 2025 Costa Rica report describes a test due within 24 hours and "gorilla" logic, reading and personality tests (likely TestGorilla) before the later interviews, a 2025 software engineer was sent a proctored multi-step exam before any interview, and testers report hands-on testing assignments. Because this is a pool, the first reply may come weeks later.

### Cited Findings
- Process as printed, six steps in this order: Application, Recruiter interview, Hiring Manager Interview, Stakeholder Interview, Reference checks, Offer & background check; "our interview process typically takes 3-4 weeks to complete"; it "includes conversations with several team members" (as of 2026-12-17; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257)).
- Software Test Engineer, Costa Rica, September 2025, applied through a recruiter, 3 weeks, accepted offer, positive: a role information session; a test with 24 hours to complete it; if passed, a recruiter interview; then logical, reading and personality "gorilla" tests (likely TestGorilla), and after a required score, interviews with the different managers; then references and a background check [candidate reports only] ([Glassdoor Software Test Engineer page](https://www.glassdoor.ca/Interview/Testlio-Software-Test-Engineer-Interview-Questions-EI_IE1142764.0,7_KO8,30.htm), first seen as search summaries in English and Chinese; read once with a tool 2026-12-23, not re-read: blocked. A search summary of 2026-12-23 confirms the review date 2025-10-09, Costa Rica, 3 weeks, the 24-hour test, the recruiter interview, the "gorilla" tests and the required score; its quote stops at "interviews with the different", so "managers" and the references step are not confirmed).
- Software engineer (dated 2023-03-21): recruiter screen, hiring manager technical interview, a take-home assignment, a second technical interview on the take-home with feedback, then a CTO interview [candidate reports only] (Glassdoor Developer page, read once with a tool 2026-12-23, not re-read: blocked; a search summary that day mentions a 2023 software engineer report with an accepted offer, but not the take-home; Testlio review pages found include [RVW100555135](https://www.glassdoor.com/Interview/Testlio-Interview-E1142764-RVW100555135.htm)).
- Software engineer (dated 2025-02-08, 1 week, no offer): a multi-step proctored exam sent before any human contact, with long questions on leadership and ethics; Testlio replied that it had changed its instructions to explain why it runs a "non-related skills exercise before conducting any interviews" [candidate reports only] (Glassdoor Developer page, read once with a tool 2026-12-23, not re-read: blocked; a search summary that day confirms the February 2025 interview, the proctored multi-step exam with no human contact, no offer and the reply, but not the exact date or the leadership and ethics questions).
- Software tester (date not shown): "The interview process has testing assignments to be completed. It requires manual testing knowledge and bug reporting knowledge." Senior candidates: reference checks and a talk with senior leadership [candidate reports only] (Glassdoor search summary).
- Older: a small online test, then a phone interview, then an on-site interview with an algorithm assignment [candidate reports only; older] (Glassdoor search summary).
- Timing: a 2025 developer process took 1 week; a May 2024 testing manager process took 2+ months, and Testlio replied that it was working to shorten the process [candidate reports only] ([Glassdoor Developer page](https://www.glassdoor.co.uk/Interview/Testlio-Developer-Interview-Questions-EI_IE1142764.0,7_KO8,17.htm), [Glassdoor Testing Manager page](https://www.glassdoor.ca/Interview/Testlio-Testing-Manager-Interview-Questions-EI_IE1142764.0,7_KO8,23.htm), search summaries, which a search of 2026-12-23 confirms; both pages were also read once with a tool that day, not re-read: blocked). The same Testing Manager page has a Córdoba report (from that tool read only, not re-read: blocked) (dated 2024-08-19, referral, 2 months): a screening, several interviews on technical skills, problem solving and culture fit with weight on client communication, stakeholder management and media projects, then references and senior leadership; one question was why you picked Testlio [candidate reports only].

### Inferences
- Likely loop for this seat: recruiter (hourly rate, contract terms, equipment, US hours), the Testlio hiring manager for the Dedicated to Client team, a stakeholder interview that is probably with the client's Measurement Operations people, then references. A short practical check (read a network capture, or write a bug report from a scenario) is plausible given Testlio's testing-assignment habit, but the posting does not list one. No reports either way for this role.
- The 24-hour test and the logic, reading and personality tests come from a different role and country. Do not assume them here; be ready if the recruiter sends one.

### Gaps
- No report for a data quality, analytics QA or Dedicated to Client role. Who runs the stakeholder interview is not stated.

## 2. What each round tests (reports counted in Coverage)

### Takeaway
The JD tests one skill end to end: prove that analytics events fire as specified on web, mobile and connected TV. That means reading network traffic in Charles Proxy, Postman and browser dev tools, comparing events, parameters and payloads to a specification, finding gaps, duplicates and anomalies in logs and session data, tracing each one to its root cause, and writing a bug report an engineer can reproduce. Reports for testers at Testlio show hands-on testing and bug-reporting assignments.

### Cited Findings
- JD duties: "Validate analytics and measurement implementations across web, mobile, and connected TV"; "Inspect network traffic and API calls with Charles Proxy, Postman, and browser dev tools to confirm events, parameters, and payloads fire as specified"; "Analyze logs and session-level data to find gaps, duplicates, and anomalies, and trace each one to its root cause"; "Document defects with reproducible steps, evidence, and expected vs. actual behavior"; "Build and improve test plans, validation checklists, and data quality reporting, using automation and AI tools" (as of 2026-12-17; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257)).
- JD requirements: "2+ years of experience in QA, data validation, or analytics operations"; "hands-on API testing with Charles Proxy, Postman, or similar tools"; "analyzed raw logs or session-level data to find and explain data discrepancies"; "used AI tools to speed up your testing or analysis work"; "You write bug reports that an engineer can reproduce without follow-up questions"; "You keep digging into a discrepancy until you find the root cause, not just the symptom" (same source).
- Other Testlio postings: a QA Analyst pool posting says "Familiarity with API testing tools like Charles, Insomnia, and Postman is a strong plus". Across the 11 jobs on the board, Adobe Analytics, Google Analytics, Segment, Amplitude, mParticle, Nielsen and Conviva appear in none, and "connected TV" only in this job (as of 2026-12-23; [Greenhouse API with content](https://boards-api.greenhouse.io/v1/boards/testlio/jobs?content=true)).
- Testlio's analytics testing service: testers watch clicks and interactions on event pages, video and ad tracking; tools named are Charles Proxy, Adobe, Segment, Amplitude, TestRail and Jira; testers hold "analytics certifications"; "bespoke parser technology" grabs logs to check calls automatically; geotargeted livestream ad testing; desktop, mobile and connected devices (as of 2026-12-23; [Testlio analytics testing](https://testlio.com/analytics-testing/)).
- Testlio's case study of an unnamed "Big-6 broadcast media corporation": data calls to Google Analytics and Adobe Analytics tested on mobile, Roku and Apple TV across 20+ apps; "12,000 data calls covered each run"; "150 data issues discovered last quarter"; teams of 10 to 50 testers with set roles (for example live playback or short-form video); an example defect where a "Video_Start" call arrived as "video_start", which undercounted unique viewers (as of 2026-12-23, page undated; [Testlio case study](https://testlio.com/customers/big-6-media-data-quality-testing/)). This may or may not be the client in the posting.

### Inferences
- The hiring manager will likely walk a scenario: "the video start count dropped on the iOS app after a release; how do you find out why?" Expect to set up a proxy on a phone, reproduce, read the call, compare to the spec, and write the defect.
- The Big-6 case study shows what "a data issue" means here: wrong name or case, missing or wrong parameter, duplicate firing, missing call, wrong order.

### Gaps
- No report shows the questions a Testlio hiring manager or a client stakeholder asks for this kind of role.

## 3. Reported questions and follow-up depth

### Takeaway
Reported Testlio questions are general (past experience, self-introduction, fit, time management) plus hands-on testing assignments, and for automation roles, Selenium and page-object questions. The only follow-up chain reported is a take-home followed by a second technical interview on it. A Mandarin-language search returned a Chinese summary of the same Glassdoor and Trustpilot material, not new posts.

### Cited Findings
- Common questions: past experience, self-introduction, why you fit, time management [candidate reports only] (Glassdoor search summary in Chinese, 2026-12-23).
- Testing assignments needing manual testing and bug reporting (software tester, date not shown). Depth: not described [candidate reports only] (Glassdoor search summary).
- Take-home, then a second technical interview "based on the take home assignment and task feedback" (software engineer). Depth: one full round of follow-up on your own work [candidate reports only] (Glassdoor search summary).
- June 2023, automation role: questions on the Page Object Model, and a task to automate a Google search with Selenium; HR had said the interview would use Java, but the interviewer used another language; Testlio replied it would improve candidate experience [candidate reports only; older] (Glassdoor search summary in Chinese).
- A 24-hour test, then logical, reading and personality tests (Costa Rica, September 2025). Content not described; only the format is recorded here [candidate reports only] (Glassdoor search summaries).
- Mandarin sources: "Testlio 面经" searched once (2026-12-23); it returned a Chinese summary of Glassdoor and Trustpilot reviews from 2022 to 2026; no 1point3acres posts.

### Inferences (questions [inferred from JD], with likely follow-up chains)
- "How would you confirm that a video start event fires once, with the right parameters, on an iPhone app?" Likely chain: put the phone behind Charles (same Wi-Fi, proxy settings, install and trust the Charles root certificate, turn on SSL proxying for the analytics host); play the video; filter the calls; check name, parameters and count; what if the app uses certificate pinning and no traffic shows; how you would do it on a Roku or Chromecast [inferred from JD].
- "The dashboard shows 20% fewer video starts on Android than last week. Walk me through it." Likely chain: check if the drop is real (app release, traffic mix); reproduce on a device; compare calls to the spec; check case and spelling of event names; check duplicates and missing calls in session logs; write the defect; retest after the fix [inferred from JD and the Big-6 case study].
- "Write a bug report for this." Likely chain: title, environment (device, OS, app version, build), steps, expected against actual, evidence (the request and response), frequency, impact on the metric [inferred from JD].
- "How do you find duplicates and gaps in session-level data?" Likely chain: a key per event (session, timestamp, event, sequence number); count per session; expected order (start before progress before complete); time gaps; SQL or a script to do it at scale [inferred from JD].
- "Where have you used AI tools in testing?" Likely chain: what you automated (parsing logs, comparing payloads to a spec), how you checked the AI's output [inferred from JD].

### Gaps
- No reported question for an analytics or measurement QA role at Testlio.

## 4. Values and the behavioral round

### Takeaway
Testlio's about page names six values: Be kind, Fuel the team, Foster inclusion, Make an impact, Give a damn and Challenge forward, plus a culture framework called ROAR (Relentless, Open, Adaptive, Resilient). The JD's "human skills" are the practical version: reproducible bug reports, clear writing in English, digging to the root cause, managing your own priorities remotely and flagging blockers early.

### Cited Findings
- Values and ROAR (as of 2026-12-23; [Testlio about](https://testlio.com/about/)).
- JD human skills: "You write bug reports that an engineer can reproduce without follow-up questions"; "You explain technical data issues clearly in written and spoken English"; "You keep digging into a discrepancy until you find the root cause, not just the symptom"; "You manage your own priorities on a remote team and flag blockers as soon as you see them"; "You suggest and try out changes that make the team's validation work faster or more reliable" (as of 2026-12-17; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257)).
- Culture claims in the posting: fully remote and asynchronous; "female-founded"; "half of our team identifies as women" in one place and "46%" in another (same source).

### Inferences
- Stories to have: a discrepancy you traced to a root cause (the candidate's lost-rows story fits); a bug report that got fixed fast because it was clear; a time you flagged a blocker early on a remote team; an automation that made checks faster.

### Gaps
- No report describes a values rubric or a separate behavioral round.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Testlio, founded in 2012 (its CEO announcement carries an Austin, Texas dateline), is a fully remote managed crowdsourced testing company with 80,000+ vetted freelance testers. Summer Weisberg became CEO in February 2026 after serving as interim CEO. Testlio launched its LeoAI Engine in September 2025 and testing for AI products in November 2025, and says it is growing and profitable. This job is an embedded "Dedicated to Client" seat on a media client's Measurement Operations team.

### Cited Findings
- Founders: Kristel Kruustük (Founder and Board Director) and Marko Kruustük (Founder, Board Observer); founded 2012; "a 100% remote company" whose full-time and freelance teams work in "over 150 countries"; investors Altos Ventures, Spring Lake Growth Equity Partners, Techstars Ventures and Vertex Ventures (as of 2026-12-23; [Testlio about](https://testlio.com/about/)).
- CEO: Summer Weisberg named CEO on 2026-02-03 (Austin, TX), after a six-month board search of more than a dozen candidates; she had been Chief Operating Officer and then interim CEO, and has been at Testlio since 2020 (the earlier "October 2020 as Head of Services, Chief Client Officer from July 2021" is not in the announcement; corrected 2026-12-23); her stated focus is growth, the AI-driven platform and human-in-the-loop testing (as of 2026-02-03; [Testlio blog](https://testlio.com/blog/summer-weisberg-appointed-ceo)).
- 2025 to 2026 growth note: 80,000+ vetted testers; the Testlio Apex Partner Program with Innowave, BrowserStack and Bugcrowd as founding partners; clients named include Paramount, PayPal, Clari, Strava, Whatnot and Merck, and an unnamed "artificial intelligence safety and research" company was added; Hallmark+ credited with an estimated $1.34 million a year in savings; no revenue figures (as of 2026-02-25; [Testlio blog](https://testlio.com/blog/testlio-accelerates-growth)).
- Products: LeoAI Engine, built on 13+ years of testing data, 2.6M+ test cases and 600,000+ devices, with LeoMatch (matches testers to projects on 100+ signals) (as of 2025-09-09; [Testlio blog](https://www.testlio.com/blog/leoai-launch-announcement)); LeoInsights (executive QA reporting) is named in the 2026-02-25 growth note, not in the LeoAI release (as of 2026-12-23; [Testlio blog](https://testlio.com/blog/testlio-accelerates-growth)); end-to-end testing for AI products (as of 2025-11-04; [Testlio blog](https://testlio.com/blog/ai-testing-announcement)); and LeoSuccess, described on the about page as an AI copilot for managing test cases, plans and issues through conversation (as of 2026-12-23; [Testlio about](https://testlio.com/about/)).
- JD business claims: "growing, profitable, and cash-strong"; "a 4.7 rating on G2"; several of the largest clients have stayed 7+ years and many spend $500K+ a year; global coverage of 600,000+ devices, 800+ payment methods, 150+ countries and 100+ languages (as of 2026-12-17; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257)).
- 2026 news, added by the 2026-12-23 review pass: an AI chatbot testing service (2026-04-16), testing for AI agents with humans in the loop (2026-06-03), a next-generation LeoCore platform (2026-07-20), 55% year-over-year bookings growth in the first half of 2026 and the first crowdsourced testing listings on the AWS and Microsoft marketplaces, with payments clients such as Adyen (2026-07-29), and the LeoSuccess AI copilot (2026-10-06); a new Chief Technology and Product Officer was also appointed (2026-05-06) (as of 2026-12-23; [Testlio news](https://www.testlio.com/news); [marketplace release](https://www.testlio.com/blog/testlio-listed-on-aws-and-microsoft-marketplaces)). No layoffs, acquisition or 2026 funding round were found (search, 2026-12-23).
- Customer logos on the about page include PayPal, Paramount+, NBCUniversal, NBA, BBC and athenahealth, read from the logo file names (as of 2026-12-23; [Testlio about](https://testlio.com/about/)); the posting's client is not named.
- The team: the Greenhouse department is "200- Dedicated to Client (DTCs)"; 11 jobs on the board; a Principal Software Architect posting lists a "Technical Exercise" step, so Testlio uses exercises for some roles (as of 2026-12-23; [Greenhouse API with content](https://boards-api.greenhouse.io/v1/boards/testlio/jobs?content=true)).

### Inferences
- The "future opportunity" wording plus a contract through 2027 suggests Testlio staffs a client team that grows in waves; the stakeholder interview is likely where the client decides.

### Gaps
- No public revenue or headcount for employees (as opposed to freelancers). The client's identity, team size and tool stack are not public.

## 6. Contract terms to understand before the recruiter call

### Takeaway
This is an hourly contractor seat, not employment: weekly USD pay through PayPal or Payoneer, your own taxes, no benefits, your own MacBook and test device, through 2027-12-31. The posting's general benefits section (paid time off, stock options, learning stipend) seems to describe employees, which conflicts with the contractor wording on the form.

### Cited Findings
- Form and posting: hourly rate asked; weekly USD payment via PayPal or Payoneer; contractors pay their own taxes and get no benefits; equipment is your own (as of 2026-12-23; report 166; [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257)).
- The same posting lists "flexible paid time off", "stock options" and "an annual learning stipend" under "Why will you love being a part of Testlio?" (same source).

### Inferences
- Ask the recruiter which benefits, if any, apply to this contract, how hours are logged and capped, and whether the role can convert to employment.

### Gaps
- The hourly band for this role is not public.

## 7. Five questions to ask

1. "How is the work split between Testlio and the client's Measurement Operations team: who writes the tracking specification, who triages defects, and who signs off a release?" (JD.)
2. "Which platforms take most of the time: web, iOS, Android, or connected TV such as Roku, Apple TV or Chromecast?" (JD; [case study](https://testlio.com/customers/big-6-media-data-quality-testing/).)
3. "Which analytics tools and debuggers does the client use, and is there a parser or automation that checks calls already?" ([Testlio analytics testing](https://testlio.com/analytics-testing/).)
4. "How many openings do you expect in the pool, and when?" (JD: "a future opportunity".)
5. "How are hours set and paid, and do any of the listed benefits apply to contractors?" (form and posting conflict, section 6.)
- Spare: "How do you measure a validation team's quality: escaped defects, time to detect, coverage of the spec?" (JD: data quality reporting.)

## 8. Site topics to study, and topics the site does not have

Study sheet: `site/prepare.html?job=data-analyst` (Data analyst; its title match covers "data quality").

More important, in order:
- `quality` (Data quality) and `reconcile` (When two numbers disagree): gaps, duplicates and undercounts.
- `browser` (The browser: cookies, CORS and developer tools): the network panel.
- `http` (HTTP: methods, headers and status codes): reading requests and payloads.
- `api` (APIs: pages, limits, retries and webhooks) and `api-fault` (An API call fails, or is slow): Postman and call-response analysis.
- `tls` (TLS and certificates): a proxy must install a trusted root certificate to read HTTPS; pinned apps hide traffic.
- `mobile` (Mobile apps): iPhone and Android testing.
- `adtech` (Ad tech: the auction, the impression and two counts that disagree): media measurement and counts that disagree; the only site text that names Charles.
- `writing` (Written answers and ticket exercises): bug reports an engineer can reproduce.
- `method` (How to search for a fault, out loud): root cause, not symptom.
- `scripts` (Log files and small scripts): raw logs and session data.
- `tests` (Online tests): a 24-hour test and logic, reading and personality tests were reported in 2025 for another Testlio role; the site's BI guide (`site/interview.html?guide=bi`) mentions TestGorilla tests.
- `hire-agency` (Staffing agency calls, contracts and rates): hourly contractor terms.
- `ai-tools` (AI tools, in the interview and at work).

Less important:
- `sql`, `code-data` (Practical code on messy data): finding duplicates in session data at scale.
- `patterns` (It stops halfway, fails sometimes, or works only here): events that fire only sometimes.
- `dash`, `metrics`, `stats`.
- `hire-pay` (The pay question, Virginia): an hourly rate is asked.
- `stories`, `why`.

Can skip: none. No report shows that a Testlio round leaves any of these out.

Missing from the site (grep of `site/data/`, 2026-12-23):
- Analytics tagging and event validation: tracking plans or specifications, event names and parameters, case and spelling errors, duplicate or missing calls, the expected order of video events. "Tracking plan" and "dataLayer" appear nowhere.
- Charles Proxy setup: SSL proxying, installing and trusting the root certificate on iOS and Android, certificate pinning, throttling. "SSL proxy" appears nowhere; Charles appears only in the ad tech text.
- Connected TV testing: Roku, Apple TV, Chromecast and Fire TV, and how to proxy them. None appears except one "connected TV" mention in the ad tech text.
- Analytics platforms used in media: Adobe Analytics and its media analytics, Google Analytics 4, Segment, Amplitude, Nielsen. Only one Google Analytics mention appears. Adobe's public "Test 1: standard playback" validation page is a good outside reference ([Adobe Experience League](https://experienceleague.adobe.com/en/docs/media-analytics/using/legacy-implementations/validation/test1-standard-playback)).
- Contractor pay maths for an hourly rate paid through PayPal or Payoneer, with no benefits. `hire-agency` covers W2 and 1099; nothing covers payment platforms.

## 9. Risks for this candidate

- Contractor terms: hourly, weekly PayPal or Payoneer pay, own taxes, no benefits; pay not posted (report 166).
- A candidate pool, not one open seat; replies may be slow (report 166).
- Own 2023 or newer MacBook and a test device required (report 166).
- No analytics tagging or connected TV experience in the CV (report 166).
- A test may appear even though the posting lists none: Testlio has used a 24-hour test, logic, reading and personality tests, and testing assignments for other roles [candidate reports only].

## Coverage

- Candidate reports counted: Glassdoor about 10 distinct reports, first seen only as search-result summaries; on 2026-12-23 the review pass read the Software Test Engineer, Developer and Testing Manager pages once with a tool (not re-read: blocked under the review's rules, which allow no tool reads of Glassdoor), which showed 7 of them (2025: 2, a developer in February and a software test engineer in Costa Rica in September; 2024: 2 or more, including a testing manager in May and reports from Córdoba; 2023: 1; 2022: 1; undated: about 4). Of these, 2 are from 2025 or 2026. None is for a data quality, analytics QA or Dedicated to Client role. Trustpilot reviews by testers were seen only through a Chinese search summary and are not counted.
- Mandarin sources: "Testlio 面经" searched once; it returned a Chinese summary of Glassdoor and Trustpilot material; no 1point3acres posts.
- Not searched: Blind, Reddit, LeetCode Discuss, Indeed, Trustpilot directly, LinkedIn posts. Testlio Glassdoor pages were not opened in the first pass (Glassdoor refused automated reads for other employers in this research), so report details came from search summaries; the 2026-12-23 review pass opened three of them before its rules stopped tool reads of Glassdoor, so those reads are not re-read: blocked (the company overview page stayed blocked).
- Employer pages read: about, careers, the posting, the Greenhouse board with content, the analytics testing page, the Big-6 media case study, and two Testlio blog posts (CEO, growth). Two more blog posts (LeoAI launch, AI testing) were seen through search results only.
- Other sources: Adobe Experience League validation page (reference only).
- Sparse: any interview report for analytics QA; who runs the stakeholder round; the hourly band.
- Missing site topics: analytics tagging and event validation; Charles Proxy setup and certificate pinning; connected TV testing; media analytics platforms; contractor pay through payment platforms.
