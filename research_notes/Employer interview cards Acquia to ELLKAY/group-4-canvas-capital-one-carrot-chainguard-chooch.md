# Interview research, group 4: Canvas Medical, Capital One, Carrot, Chainguard, Chooch (researched 2026-12-23)

Notes for the writer of the five 15-minute interview cards. Each employer has its own section with six key questions (steps, what each round tests, values, company and team, interview statistics, questions to ask). Each question has Takeaway, Cited Findings, Inferences and Gaps. After the five sections come the candidate report counts and the numbered source list.

How to read the tags and sources:
- `[S12]` is a web source and `[L3]` a file in this repository. Both are listed at the end with URL or path, date and type.
- `[candidate reports only]` marks a claim that rests only on anonymous candidate posts. `[inferred from JD]` marks a step or question guessed from the posting.
- Glassdoor refuses automated page reads (HTTP 403 on 2026-12-23). Every Glassdoor claim below therefore comes from search-result text, not from the review page itself.
- The shared web search limit ran out near the end of this run. One planned check (a Chainguard image signing change) could not be made. Indeed interview pages were not checked for any employer.
- No sign-ins were used. No online test questions are copied: only format, length, platform and topic areas. No recruiter or interviewer names are recorded.

---

## 1. Canvas Medical: Technical Support Specialist (tracker row 101, score 4.2)

Which company: Canvas Medical, the San Francisco EMR platform company (canvasmedical.com). The posting is on its own Ashby board. The Support team sits in Operations / Customer Success. The job is fully remote in the US and pays an estimated $80,000 to $100,000 plus equity. It was posted 2026-12-22 [S1][L1]. The report records "Applied 2026-12-22" [L2].

### 1.1 Interview steps, number of rounds, time to offer

#### Takeaway
Canvas publishes no interview process. No candidate report for any Canvas Medical role turned up on Glassdoor, Blind or Reddit. Every step below is inferred from the posting and its Ashby board. Expect a short loop of about three to five talks, with a hands-on troubleshooting part.

#### Cited Findings
- The posting lists no interview steps and mentions no coding test. The Ashby form asked only for name, email and resume (as of 2026-12-22) [L1][L2].
- Canvas's careers page has no values, process or remote-policy text (as of 2026-12-23) [S19].
- An older Canvas job board on Lever says Canvas may use AI tools to help screen applications, and that people make the final hiring decisions (search-result text, page date unknown, seen 2026-12-23) [S15]. The current posting is on Ashby, not Lever [S1].
- A Glassdoor search for Canvas Medical interviews returned only other companies (Canvas, Canva, Canvas Construction, Canvas Worldwide and others), and no Canvas Medical interview reviews (as of 2026-12-23) [S16]. A session on 2026-12-22 also found 0 reports [L16].

#### Inferences
- Likely steps [inferred from JD]:
  1. Recruiter or talent screen, about 30 minutes: background, why healthcare, remote setup, pay against the posted $80,000 to $100,000, start date.
  2. Hiring manager talk (support lead): triaging tickets from Slack, email and web forms; handling 10 to 20 open issues; writing for both clinicians and developers.
  3. A troubleshooting exercise, live or take-home: read a stack trace (Sentry style), query logs (Elastic ES|QL), write read-only SQL to check data, read REST or FHIR API responses (HTTP status codes, JSON), then write an escalation an engineer can act on. The posting asks for "co-pilot assisted stack tracing", so AI tools may be allowed. Ask first.
  4. A panel or talks with engineering, customer success or implementation.
  5. Possibly a last talk with a senior leader, as is common at a small company.
- Ashby is the applicant system, so scheduling links and any take-home will come through Ashby emails from a Canvas domain [S1].

#### Gaps
- No published process and no candidate reports. The time from application to offer is unknown.
- Unknown whether the exercise is live or take-home, and whether AI tools are allowed in it.

### 1.2 What each round tests

#### Takeaway
The posting is unusually specific. The technical round will most likely test the tools it names (SQL, Sentry, Elastic ES|QL, REST and FHIR APIs) and the clinical workflows it lists. No reported questions exist, so every question theme below is inferred.

#### Cited Findings
- Daily work named in the posting (as of 2026-12-22) [L1]:
  - triage tickets from Slack, email and web forms;
  - find root causes with Sentry, Elastic (ES|QL) and direct database queries;
  - read Django, React/TypeScript and GraphQL code with AI co-pilots;
  - reproduce issues and write escalations backed by evidence;
  - guide developers on the FHIR API and the SDK;
  - answer how-to questions on charting, prescribing (including EPCS), lab ordering, billing and claims, and patient portal setup;
  - account work (unlocks, staff provisioning, permissions) and onboarding setup (fee schedules, ePrescribing enrollment, lab interfaces, SSO);
  - check data with read-only SQL against customer databases;
  - write runbooks and knowledge base articles.
- Requirements (as of 2026-12-22) [L1]:
  - 2+ years in technical support or a "solutions builder" role;
  - 10 to 20 open issues at once;
  - SQL and REST APIs, meaning requests, docs, HTTP status codes and JSON;
  - Elastic and Sentry;
  - healthcare technology (clinical workflows, EMR) and FHIR, HL7 or CCDA;
  - healthcare billing (RCM, claims, eligibility).
- Success at 90 days: handle the full range of tickets with little escalation; at least 3 runbooks or knowledge base articles; confident use of SQL, Sentry and Elastic; escalation reports engineers can act on "without back-and-forth" (as of 2026-12-22) [L1].
- Canvas's support leader, in a vendor spotlight, said support staff are increasingly expected to work with APIs, SDKs, the application database and technical logs. The leader also stressed good documentation (as of 2025-01-15) [S14].
- Canvas Studio, in beta since 2026-05-21, lets clinicians and staff build custom EMR workflows that run as plugins on the Canvas platform. It is powered by Claude Code and the Canvas SDK [S2]. Hyperscribe, launched March 2025, is an open source AI copilot that turns ambient audio into clinical documentation and orders [S4][S5].

#### Inferences
- Likely question themes [inferred from JD]:
  - "A clinic says a lab order never reached the lab. Walk me through it." Check the interface status and logs, confirm the order rows with SQL, then escalate with evidence.
  - "A developer gets a 401, 403 or 422 from the FHIR API." Expect questions on authentication, permissions or scopes, and payload validation.
  - "Here are 15 open tickets. Put them in order." Patient care comes first: an ePrescribing or EPCS failure goes ahead of a report request.
  - "Explain to a clinician why a prescription or a claim was rejected", in plain words.
  - "Write the escalation for engineering": steps to reproduce, expected and actual results, a Sentry issue, an ES|QL query and the SQL rows.
  - "A customer's plugin broke after an update." This is likely now that Studio lets customers build plugins [S2].
  - Account work: unlocking an account, SSO setup, a permission change.
- The behavioral side will likely test the posting's "I don't know yet" attitude, and care for clinicians who "can't afford downtime" [L1].

#### Gaps
- No reported questions. Unknown whether there is a written exercise, or which FHIR resources the support team handles most.

### 1.3 Values and the behavioral round

#### Takeaway
No published Canvas values list could be verified. The safest guide for behavioral answers is the posting's mission and "Who you are" section, plus what the support leader says they value (documentation, empathy, curiosity).

#### Cited Findings
- Mission in the posting: "give care teams superpowers with software" (as of 2026-12-22) [L1].
- Glassdoor's overview page gives the mission as better human health through collaboration between clinicians and developers (search-result text, 2026-12-23) [S16].
- The posting's "Who you are" asks for (as of 2026-12-22) [L1]:
  - systematic debugging (check logs, query data and read code before forming a hypothesis);
  - turning technical complexity into clear, caring communication;
  - comfort saying "I don't know yet" and then working it out;
  - interest in healthcare.
- The support leader named high standards, empathy, curiosity, collaboration, continuous improvement and documentation (as of 2025-01-15) [S14].
- One search summary credited Canvas with four values from a Built In copy of a Canvas engineering posting: "Reliability Above All", "Customer Devotion", "Tension as a Teacher" and "Invest in One Another". That listing returned 404 on 2026-12-23, and no Canvas page or other source with these phrases was found. **Unverified: do not put these on the card as fact** [S17].

#### Inferences
- The behavioral round will likely look for calm under clinical urgency, owning a ticket until it closes, clear writing, fast learning in a new field (healthcare), and comfort working with engineers.

#### Gaps
- No official values list, and no sign of whether Canvas runs a separate values round.

### 1.4 Company, customers, 2025 to 2026 news, and the team

#### Takeaway
Canvas is a small, venture-backed EMR platform, founded in 2015 and led by CEO Adam Farren. Its customers are outpatient and digital health companies that build on its FHIR API and SDK. The 2025 to 2026 news is about AI (Hyperscribe; Canvas Studio, built on Claude Code) and a 2026 Best in KLAS award. No 2025 or 2026 funding round is confirmed.

#### Cited Findings
- **What it sells:** an EMR platform "built for healthcare automation", with tools for both developers and clinicians (as of 2026-12-22) [L1]. The platform is certified (CEHRT). Canvas was established in 2015, and its CEO is Adam Farren (as of 2026-05-21) [S2].
- **Customers:**
  - "telehealth startups to complex multi-site operations" (posting, 2026-12-22) [L1];
  - example practices are primary care, psychiatry and weight-loss clinics; Canvas says it works with multi-clinician businesses in all major outpatient specialties (2026-05-21) [S2];
  - customers named in 2022: Patina, UpLift, Circulo and Vivante (2022-02-07, older but historical) [S10];
  - the 2026 KLAS coverage reportedly listed respondents in cardiology, behavioral health, psychiatry, gastroenterology, chronic care, cardiometabolic, longevity, primary care and urgent care (search-result text; exact page not identified) [S6].
- **Funding:**
  - a $17M Series A with an Anthem partnership in 2021 [S9];
  - a $24M Series B led by M13 on 2022-07-14 [S8];
  - about $44M in total over 3 rounds, per CB Insights (aggregator, seen 2026-12-23) [S11];
  - PitchBook lists a Route 66 Ventures deal in "Canvas" dated 2026-04-01. This is a single aggregator entry with no amount and is unconfirmed [S12];
  - no 2025 round was found.
- **2025:** Hyperscribe launched in March 2025. It is an open source AI copilot that writes clinical documentation and orders from ambient audio, working alongside other AI agents (as of 2025-03-19) [S4][S5].
- **2026:**
  - Canvas was named 2026 Best in KLAS for Ambulatory Specialty EHR; the KLAS awards are dated 2026-02-04 [S6][S7];
  - Canvas's release says the platform's flexibility, ease of implementation and support earned an A in the KLAS Relationship category (search-result text of the release) [S6];
  - a 2025 KLAS report on Canvas has a title about customization and workflows (title only) [S18].
- **2026-05-21:** Canvas Studio entered beta at the Canvas BUILD Summit in San Francisco. It is a no-code interface powered by Claude Code and the Canvas SDK, and the workflows it builds run as plugins. Canvas also publishes open source reference plugins [S2][S3].
- **The team:**
  - the Support team sits within Operations / Customer Success (2026-12-22) [L1];
  - Canvas's help center runs on Pylon, a support tool (help center URL seen 2026-12-23) [S13];
  - tools named in the posting: Sentry, Elastic ES|QL, SQL, Django, React/TypeScript and GraphQL [L1].
- No 2025 to 2026 leadership change and no layoffs were found in the searches run.

#### Inferences
- Studio and Hyperscribe point to more tickets about customer-built plugins and AI-written notes. A candidate who can read Python plugin code with an AI co-pilot fits that well.
- Pylon is a support tool built around Slack, which matches the posting's "tickets from Slack" line. Ask about it.
- Headcount is unknown. Built In's "Canvas Medical" profile shows 73 employees, but its text describes a different company (drywall robots), so its numbers are not usable [S95].

#### Gaps
- Headcount, revenue and customer count. Whether the PitchBook Route 66 entry is a real 2026 round.

### 1.5 Interview statistics (Glassdoor, Indeed)

#### Takeaway
There are none to record.

#### Cited Findings
- No Glassdoor interview statistics for Canvas Medical were seen. The only matching Glassdoor page is the company overview (2026-12-23) [S16]. Indeed was not checked.

#### Inferences
- The card should say plainly: "no candidate reports; steps come from the posting".

#### Gaps
- Indeed interview pages.

### 1.6 Questions a prepared candidate could ask

#### Takeaway
Tie each question to Studio, KLAS, the posting's tools, or the Pylon help center.

#### Cited Findings
1. "Canvas Studio went into beta in May, with plugins built on Claude Code and the SDK. How much of the queue is now about customer-built plugins, and does Support debug them?" [S2]
2. "Your 2026 Best in KLAS release credits your support and implementation. Which support numbers does the team track to keep that rating?" [S6]
3. "Tickets come from Slack, email and web forms, and your help center runs on Pylon. How are tickets routed and ranked, and is there any after-hours cover?" [L1][S13]
4. "In the first month, what access does a new specialist get: read-only SQL on which databases, which Sentry projects, which Elastic indexes?" [L1]
5. "The posting mentions an AI-assisted flywheel for guidance. What exists today, and what would you want built in the first 90 days?" [L1]
6. "Do Hyperscribe tickets, about AI-written notes and orders, come to this team? How are clinical-safety issues escalated?" [S4]
7. "Which workflows have no runbook yet: EPCS enrollment, lab interfaces, claims?" [L1]

#### Inferences
- Questions 1, 3 and 4 also show the hands-on tool knowledge the posting asks for.

#### Gaps
- None beyond those above.

### Review 2026-12-23
- The posting: still open on 2026-12-23 in Ashby's public posting API (https://api.ashbyhq.com/posting-api/job-board/canvas-medical?includeCompensation=true), published 2026-12-22, Fully Remote, $80K to $100K, text unchanged from the saved copy. The board's other five jobs, and the Founding Security Engineer's note on a paired threat-modeling session, are as the second pass describes.
- Healthcare is not under the posting's required experience. Section 1.2 lists clinical workflows, EMR systems, FHIR, HL7 or CCDA and billing among the requirements, but the posting puts them under their own "Healthcare & domain knowledge" heading, apart from "Required experience & background", asks only for familiarity with the standards and billing, and elsewhere accepts a strong willingness to learn the domain fast instead of healthcare experience. The card now says "asks for", not "requires".
- The help center article [S13] was read on 2026-12-23 (https://canvas-medical.help.usepylon.com/articles/7194215286-canvas-patient-safety-scale, shown as last updated 2 years ago). It sets two patient safety levels by how likely people are to catch the harm. P1: users are unlikely to notice or prevent it, for example a code mismatch that sends the wrong medicine to the pharmacy. P2: people will likely catch it, for example a prescribe command that fails for every patient with an error on screen. The card now uses this scale in the ranking answer and in question 3.
- The Lever board [S15] (https://jobs.lever.co/canvasmedical) returns a not-found page, but on 2026-12-23 that page still carried Canvas's notice that it may use AI tools to support parts of the hiring process and that people make the final decisions; a board name that does not exist shows no such notice. The Lever API (https://api.lever.co/v0/postings/canvasmedical?mode=json) was read in full the same day: no interview steps.
- An earlier opening of this title: Upfront's listing (https://jobs.upfront.com/companies/canvas-medical/jobs/73239155-technical-support-specialist, read 2026-12-23) shows Technical Support Specialist, remote, USD 80k to 100k a year plus equity, posted 6+ months ago and no longer accepting applications. The remoterocketship listing returned 404, and neither page shows the 2026-04-03 date.
- Confirmed by reading in full on 2026-12-23: the Studio article [S2] (2026-05-21), the KLAS release [S6] (PR Newswire, 2026-02-04; it also reports an A rating in KLAS's Relationship category) and the HIT Consultant Hyperscribe article [S5] (2025-03-19). Not rechecked: Glassdoor (HTTP 403), the TechCrunch funding article (the site refused automated reads) and the vendor spotlight of the support leader [S14] (not found on the blog's first page).

---

## 2. Capital One: Associate, Data Scientist - US Card (row 42, score 3.7, applied 2026-12-18)

Which company: Capital One Financial, headquartered in McLean, VA. Requisition R1005289 is in the US Card Data Science organization. McLean is the only location, and the careers page tags the job "Not Remote". Pay is $116,600 to $133,100 plus incentive pay. It was posted 2026-12-17 [S20][L3]. Capital One's careers site says hybrid associates work three days a week in the office [S39][L4].

### 2.1 Interview steps, number of rounds, time to offer

#### Takeaway
For data science in 2025 and 2026, candidates most often report this order:
1. An online CodeSignal assessment: 90 minutes, four Python notebook tasks.
2. Sometimes a take-home Data Science Challenge, a hiring manager call, or a mini-case.
3. A virtual Power Day of three to four interviews: a statistics role play; one or two business cases; a technical code-review round or a deep dive on the data challenge; and a job fit or behavioral round.
4. Team matching.

Capital One's own pages confirm the outline: an assessment, a recruiter screen, a hiring manager call, a take-home for data science, and a Power Day on Zoom. They do not confirm the mix of rounds, which they say varies by job.

#### Cited Findings (Capital One's own pages; checked by an earlier session on 2026-12-16)
- **General process** (undated page, footer 2026) [S21][L13][L14]:
  - it may start with an automated assessment of communication, customer focus, leadership and problem solving;
  - then a recruiter phone screen;
  - for some jobs, an hour-long virtual exam;
  - then a 30-minute phone interview with the hiring manager;
  - for data science, a Data Science Challenge, described as "a take-home assignment" done before the Power Day;
  - Power Day interviews vary by job and may include job fit (every candidate has one or two), behavioral and case interviews;
  - mini-cases take about 30 minutes, and video is required.

  A search on 2026-12-23 summed up the same page's take-home as data and engineering analytics, written communication and predictive modeling [S21]. The page lists case interviews mainly for campus, business analyst, product manager and finance jobs [L13].
- **FAQ:** interviews are virtual, on Zoom. The online assessment is the Virtual Job Tryout, 20 to 45 minutes [S23][L13].
- **AI and machine learning engineering track.** This is not data science, but it is the nearest official page for a technical job [S22][L14]:
  - a recruiter screen;
  - a 70-minute coding assessment of four data structures and algorithms questions, pass or fail, done in one sitting and started within 10 days;
  - a resume review;
  - a 30-minute hiring manager interview;
  - a Power Day of four one-hour interviews: technical coding, system design, behavioral and a case.
- **Case basics:**
  - not every job has a case; the case is a made-up scenario like the work of the job, for example the profit of a bus route [S25];
  - the AI and machine learning case is built on Capital One products the public can see, and needs no financial background [S22];
  - strategy cases have a numbers part (break-even, arithmetic, market sizing, algebra), and calculators are allowed when appropriate [S26][L14].
- The posting accepts applications for at least 5 business days (posted 2026-12-17) [S20].

#### Cited Findings (candidate reports)
- A data scientist who got an offer (date unclear, probably 2025) [S40] [candidate reports only]:
  - a 90-minute CodeSignal assessment in Jupyter-style notebooks with four tasks: data cleaning and wrangling, summary statistics, and a basic model with a train and test split; pacing was the hard part;
  - then a remote Power Day of four interviews back to back;
  - about one month from start to end.
- August 2026, a data scientist (posted 2026-08-30) [S42] [candidate reports only]:
  - CodeSignal, 90 minutes, four tasks scored by hidden tests;
  - topic areas: merging CSV files and computing metrics; SQL-style table merges in Python; feature engineering (missing values, ordinal encoding, fitting versus transforming); a model on imbalanced data judged by precision and recall;
  - no reply after about two weeks.
- November 2026, a principal data scientist: the notebook did not load at the start, costing about 20 of the 90 minutes. The candidate still passed (search-result text only) [S44] [candidate reports only].
- An intern data scientist: four questions in 90 minutes, three of them pandas work on a table of real-world data. Then a hiring manager call and a Power Day of four rounds (search-result text only, date not shown) [S45] [candidate reports only].
- October 2025, a data scientist [S41] [candidate reports only]:
  - the Power Day ran in this order: a case (coding style), behavioral, a case on amusement park pricing and capacity, and a deep dive on the candidate's data challenge slides;
  - HR invited the candidate to team matching that same night.
- Another data scientist report (page dated 2026-08-25). The listed interview date, October 2025, does not fit the January and February steps it describes [S43] [candidate reports only]:
  - a recruiter call in early January;
  - a mini-case in mid-February, passed the same afternoon;
  - a Power Day the next week with three interviews back to back: a product and business round, a network economics case and an insurance case;
  - HR then shares results with hiring managers, and an interested team sets up a short get-to-know-you call.
- Glassdoor search-result text, 2024 to 2026 (pages not opened, most dates not visible) [S46] [candidate reports only]:
  - a Power Day of four interviews, about 45 minutes each: a data challenge presentation, two business cases and one behavioral;
  - a data challenge of merging or cleaning a dataset and presenting a recommendation on Power Day;
  - one reviewer says Power Day leaned heavily on statistics;
  - one case asked the candidate to brief a pretend client after 15 minutes with slides;
  - a Senior Data Scientist (August 2025) was rejected after team matching stalled.
- An earlier Glassdoor result: a case on a machine learning business problem, a statistics role play, a hiring manager round and a technical code round [S47][L4] [candidate reports only].
- Nearest family, a data analyst in July 2026 (read by an earlier session) [S49][L15] [candidate reports only]:
  - a mostly multiple-choice online test with a little SQL;
  - business cases with short SQL, and a technical round;
  - a final business case, the longest at about two hours, which the candidate felt decided the result. Rejected.
- Blind, a senior data analyst: a Power Day of one technical, one role play, one business case and one hiring manager job fit interview (search-result text only) [S48] [candidate reports only].

#### Inferences
- The most likely path for R1005289:
  1. an online assessment, probably the CodeSignal notebook (Python and pandas, about 90 minutes);
  2. possibly a recruiter call and a hiring manager or mini-case screen;
  3. a virtual Power Day of about four rounds;
  4. team matching inside US Card.

  Ask the recruiter which assessment applies: the Virtual Job Tryout, the CodeSignal notebook, or the take-home Data Science Challenge.
- Expect about 5 to 7 contacts in all. The time to offer was about one month in one report [S40] and six weeks or more in another [S43]. Two reports heard the Power Day result the same day or the next night [S41][S43].
- For a candidate who is weak at LeetCode-style coding: the data science assessment, as reported, is pandas and modeling work, not algorithm puzzles. The 70-minute algorithms test belongs to the AI and machine learning engineering track [S22]. One report describes the technical Power Day round as reading and reviewing code, not heavy live coding [S40]. Timed pandas practice still matters, because hidden tests decide the score [S42].

#### Gaps
- No Capital One page on data science interviews in 2025 to 2026 was found beyond the general page's take-home line.
- No 2025 to 2026 evidence of HireVue in data science hiring was found.
- Unknown whether the take-home Data Science Challenge still runs alongside the CodeSignal notebook, or has been replaced by it.

### 2.2 What each round tests

#### Takeaway
Power Day tests four things:
- explaining statistics to a business partner;
- reasoning through a business case heavy on numbers;
- reading or reviewing code, or defending your data challenge;
- job fit.

Reports say the statistics and the case are where interviewers push hardest.

#### Cited Findings
- **Statistics role play:** critique a flawed model and explain its problems to a non-technical stakeholder. Topics were how to encode variables, choosing a model that gives probabilities, and multicollinearity [S40] [candidate reports only].
- **Business cases** [candidate reports only]:
  - an interviewer-led case: estimate revenue from given assumptions and walk through an income statement [S40];
  - pricing and capacity for an amusement park [S41];
  - network economics: net value per customer, break-even with fixed and variable costs, and a graph of demand against price and profit [S43];
  - insurance: the target customer, the break-even claim rate, and choosing risk groups [S43].

  Official guidance: the case mirrors the job's work [S25]; it is built on Capital One products the public can see and needs no financial background [S22]; calculators are allowed in strategy cases [S26].
- **Technical round:** reading and reviewing code: basic shell scripting, explaining a Python class, judging unit test coverage, and finding maintainability problems in a script [S40]. Another report had a "coding-style case" [S41] [candidate reports only].
- **Data challenge deep dive:** walk through your slides. Follow-ups covered the choice of Python or R, the packages and charts used, how one variable was used, and which part the candidate enjoyed most [S41] [candidate reports only].
- **Hiring manager fit:** team preferences, and an ethics question about using AI to profile bank visitors [S40] [candidate reports only].
- **Behavioral:** helping others, handling a mistake, a personal achievement [S41] [candidate reports only]. Officially, behavioral interviewers assess skills such as problem solving, influence or results focus [S21][L13].
- **How interviewers act:** Capital One advises candidates to explain their process and work in feedback during the interview [S23][L14].
- **Older Glassdoor text** (mixed years, mostly before 2024): coding at LeetCode-easy level with harder SQL; a case with about ten follow-ups on machine learning, data processing and data problems; fraud detection modeling in a phone screen [S46] [candidate reports only].

#### Inferences
- What to practice:
  - one full machine learning story: the problem, the data, a baseline, the model, the metric, validation, the result, and what you would monitor;
  - one fraud case and one credit case: class imbalance, choosing a threshold, the cost of false positives and false negatives, precision and recall, AUC;
  - break-even and unit economics with a calculator;
  - p-values, A/B tests, overfitting and multicollinearity in plain words;
  - reading a short Python script and its tests, and naming what is wrong.

#### Gaps
- Which Power Day mix this US Card team uses, and whether the data challenge is part of it.

### 2.3 Values and the behavioral round

#### Takeaway
Capital One groups six values under two headings. The job fit and behavioral rounds look for problem solving, influence and results, plus ethical judgment.

#### Cited Findings
- Values from the "How we work" page, checked by an earlier session on 2026-12-16 [S24][L12]:
  - **Excellence:** Strategically Bold, Intellectually Rigorous and Responsible.
  - **Do the right thing:** Vulnerable, Teamwork Mindset and Respectful.

  The page files Responsible under Excellence, not under Do the right thing.
- What the values say [L12]:
  - Strategically Bold: breakout innovation and thinking like an entrepreneur, while respecting the strategic plan;
  - Responsible: act ethically and thoughtfully, whatever your role or level;
  - Vulnerable: framed as courage and strength;
  - Teamwork Mindset: share information, time and knowledge.
- Capital One's pages list no value called "Succeed Together" [L12].
- Every candidate has one or two job fit interviews on Power Day, and behavioral interviews assess problem solving, influence or results focus [S21][L13].
- Reported behavioral content: an ethics question about AI and customers [S40]; helping others, a mistake, an achievement [S41] [candidate reports only].

#### Inferences
- Stories to match to values. The titles come from the evaluation report's story table [L4]:
  - Intellectually Rigorous: the patent classifier, and how it was validated;
  - Responsible: the deterministic calculation engine that keeps financial numbers correct;
  - Teamwork Mindset: leading the four-engineer team;
  - Strategically Bold: fine-tuning local models at Haas.

#### Gaps
- No text was captured for Intellectually Rigorous or Respectful.

### 2.4 Company, the Discover deal, 2025 to 2026 news, and the team

#### Takeaway
Capital One now owns Discover and its payment networks:
- the deal closed on 2025-05-18;
- debit cards have moved to the Discover network;
- new credit cards were due on the Discover network by the end of Q3 2026, with the whole card base converted by Q1 2027.

It also bought Brex (closed 2026-04-07) and cut about 1,100 to 1,200 former Discover jobs in Illinois in 2026. Q3 2026 profit was $3.5 billion. The US Card data science team builds models for marketing, acquisitions, underwriting and fraud.

#### Cited Findings
- **Discover:**
  - an all-stock deal that closed 2025-05-18 (1.0192 Capital One shares per Discover share);
  - the 2025 10-K puts the Global Payment Network (Discover Network, PULSE, Diners Club International, Network Partners) in Consumer Banking;
  - 2025 net discount and interchange fees were $6,443 million (checked 2026-12-16) [S38][L11].
- **Moving cards to the Discover network** (search-result text):
  - debit was nearly done by the January 2026 earnings call [S34];
  - per the Q1 2026 results, all new Capital One cards were to be issued on the Discover network by the end of Q3 2026, with full conversion by Q1 2027; acceptance abroad was named as one issue [S32][S33];
  - business cards (Spark, Venture X Business) and co-branded cards stay off the Discover network for now [S33];
  - converting the older Discover card accounts is due to finish in Q1 2027 [S29].
- **Q3 2026 results**, released 2026-10-20 [S28]:
  - net income $3.5 billion, or $5.61 per diluted share; adjusted $6.69;
  - Q2 2026: $3.0 billion, or $4.73;
  - total net revenue up 3% to $16.3 billion; total net charge-offs $3.1 billion;
  - Credit Card loans at period end $276.4 billion, up $952 million;
  - CEO Richard Fairbank said the Discover integration "continues to go well";
  - $47 million of pre-tax Brex integration costs;
  - the release calls Capital One the only major US bank fully on the public cloud.

  Search-result text adds the following, which I did not confirm on the release: $338 million of Discover integration costs and $483 million of amortization in the quarter; a net interest margin of 8.41%; and about $1.8 billion of yearly Discover savings so far, ahead of plan [S28][S29].
- **Brex:**
  - announced 2026-01-22 for $5.15 billion: $2.75 billion in cash plus 10.6 million shares [S31];
  - closed 2026-04-07 [S30];
  - about $950 million of deal costs expected over three years (search-result text) [S30].

  Brex is business payments, not US Card.
- **Layoffs:**
  - a second round of Discover-related cuts in 2026 at the former Discover headquarters in Riverwoods, Illinois: about 1,139 to 1,161 jobs depending on the count, mostly by May 2026;
  - the cuts include 124 application engineers plus senior and principal application engineers;
  - Capital One said none of the jobs were customer-facing [S35][S36][S37].

  These cuts are not US Card data science and not McLean.
- **The team.** US Card Data Science builds and deploys models across the card lifecycle: marketing, acquisitions, underwriting and fraud prevention. It works with software engineers and product managers. The stack is Python, SQL or Databricks, and PySpark. Models go through design, training, evaluation, validation and implementation (2026-12-17) [S20].

#### Inferences
- Moving cards to the Discover network changes the data that fraud, authorization and spending models learn from (new network data, new decline patterns). Expect drift monitoring and model updates in 2026 to 2027. This makes a good topic for the case and for questions.
- The 2026 Riverwoods cuts and the Brex costs make cost discipline a theme. A case answer that weighs cost against risk fits the moment.

#### Gaps
- Which part of US Card this seat is in. US Card data science headcount.

### 2.5 Interview statistics (Glassdoor, Indeed)

#### Takeaway
One Glassdoor figure was seen, but only in search-result text, so it is low confidence.

#### Cited Findings
- A web search on 2026-12-23 returned text saying Glassdoor's Data Scientist applicants rated Capital One's interview 3.2 out of 5 for difficulty, with 53% positive experiences. The Glassdoor page itself was not opened (Glassdoor blocks automated reads), and the number of reports was not shown [S46].
- The aced.io report rated the process "Moderate" [S40]. The PracHub report rated it "Medium" [S43].

#### Inferences
- If used on the card, mark it "seen in search results, 2026-12-23, not checked on the page".

#### Gaps
- The Indeed interview page, and Glassdoor's count of reports, were not checked.

### 2.6 Questions a prepared candidate could ask

#### Takeaway
Tie the questions to the move to the Discover network, the team's stack, Power Day team matching, and the assessment type.

#### Cited Findings
1. "New cards were due on the Discover network by the end of Q3 2026, with the whole base converted by Q1 2027. How is US Card data science handling the change in transaction data for fraud and authorization models?" [S32][S29]
2. "The posting covers marketing, acquisitions, underwriting and fraud. Which of these is this seat in, and what decision does the team's main model drive?" [S20]
3. "Do you model in Databricks and PySpark today? What do validation and model risk review look like before a model goes live?" [S20]
4. "I've read that passing Power Day qualifies you for the job family, and team matching follows. How does matching work for this requisition?" [S40][S43]
5. "Which assessment applies here: the CodeSignal notebook, the take-home Data Science Challenge, or both?" [S21][S42]
6. "Capital One runs fully on the public cloud. How does a model get from a notebook to production on AWS here?" [S28][S20]
7. "How does the team explain credit decisions made by models, given your value of acting ethically whatever your role?" [S24][L12]

#### Inferences
- Question 5 is for the recruiter. The rest suit the hiring manager or the job fit round.

#### Gaps
- None beyond those above.

### Review 2026-12-23
- Removed from the opening paragraph: one sentence on the job's sponsorship terms, under the repository's rule on wording that could imply the owner's status. The saved posting keeps the employer's own text.
- The posting: live on 2026-12-23 (https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112, now shown as posted 2026-12-21), with the same McLean pay and Not Remote tag. Workday's public job data for R1005289-1 (https://capitalone.wd12.myworkdayjobs.com/Capital_One/job/McLean-VA/Associate--Data-Scientist---US-Card_R1005289-1) gives a start date of 2026-12-21 and "End Date: December 26, 2026".
- Evidence: the card moved from Strong to Medium. Of 10 candidate reports read in full, the three 2026 data science Power Days (an intern in May 2026, a data scientist with no level in March 2026, and the aced.io report, headed Data Science Manager) had a case, a technical round, a statistics role play and job fit; the loops with a data challenge are analyst ones; none is US Card or associate level.
- The aced.io report [S40] (https://www.aced.io/experiences/capital-one-data-scientist-interview-0056f8): on 2026-12-23 it showed the interview as 8 months ago and the post as 4 months ago, so about April 2026, not "probably 2025"; header Data Science Manager, position Data Scientist, level Mid Level / L4; offer.
- Read in full on 2026-12-23, where this note had search summaries: the PracHub intern report [S45] (interview May 2026, page 2026-11-12), with a 90-minute CodeSignal test of three pandas tasks and one model that had to reach a set score, a 30-minute hiring manager phone call about 8 days later on experience and recent projects, then a Power Day of a case, a code review of scikit-learn style fit and transform classes with tests and shell scripts, a statistics role play on an A/B test, p-values and regression output, and job fit that turned into LLM and agent design; the PracHub principal report [S44] (interview November 2026, page 2026-12-12): about 20 minutes lost to the notebook, passed; and the Blind post [S48] (2025-02-07): told to expect 2 case interviews, 1 technical round on the data challenge and 1 behavioral round, not a role play.
- Other report details, read again 2026-12-23: the case, BQ, case and DC report [S41] does not say its amusement park case was on pricing or capacity, and its team had a lot of data engineering work plus some software work; in the report waiting on team matching [S43], the recruiter shows the results to the HR partners it works with, not to hiring managers; in the SDA report, the test link was valid for one week.
- The Discover network move (sections 2.4 and 2.6, question 1): no source read in full supports "all new cards by the end of Q3 2026, the whole base by Q1 2027". PaymentsJournal [S33] (2026-03-03, read 2026-12-23): new Savor, Quicksilver and VentureOne cards go on the network, existing cards move as they expire, Venture X, business and co-branded cards stay off it for now, and no dates. The Q4 2025 call (2026-01-22, read): new credit cards could start on the network by mid-2026 and some existing ones early in 2027. The Q3 2026 call (The Motley Fool transcript, https://www.fool.com/earnings/call-transcripts/2026/10/20/capital-one-cof-q3-2026-earnings-call-transcript/, 2026-10-20, read 2026-12-23): no date for moving existing cards, no "big bang" as with debit, and the conversion of Discover's own card accounts onto Capital One's systems to finish in the first quarter of 2027.
- Layoffs (section 2.4): NBC Chicago (2026-03-05) and Banking Dive (2026-03-05 and 2026-04-13), all read 2026-12-23: at least 1,139 jobs in 302 Discover job titles, about 532 at Riverwoods, 69 remote in Illinois and 538 outside the state reporting there, most in May 2026. None of the three says the cuts were not customer-facing.
- Values (section 2.3): on 2026-12-23 the How we work page [S24] no longer had its values section, and the culture page (https://www.capitalonecareers.com/culture, read 2026-12-23) names two values, Excellence and Do the right thing. The six traits rest on the 2026-12-16 checks.
- Case pages: practicing full cases out loud with a partner, a structure with no overlaps and no gaps, and calculators when appropriate are on the strategy page [S26] (read 2026-12-23); the case tips page, read the same day, says not every job has case interviews. Also confirmed on 2026-12-23: the What to expect page, the FAQ, the AI and machine learning page, the hybrid page, the virtual interview page, the Q3 2026 release and the Brex closing (2026-04-07). Not rechecked: Glassdoor, 1point3acres and Zhihu (HTTP 403, and no search budget left for new summaries).

---

## 3. Carrot: Business Intelligence Analytics Engineer (row 55, score 4.4)

Which company: Carrot, also called Carrot Fertility, the fertility and family care benefits platform (get-carrot.com). The posting confirms it: "the leading global fertility and family care platform". The Greenhouse board is "carrotfertility". The job is in the BI function, fully remote, at $98,000 to $125,000 base plus equity, with no bonus. Greenhouse last updated it 2026-11-19 [S50][L5]. The report records "Applied 2026-12-22" [L6].

### 3.1 Interview steps, number of rounds, time to offer

#### Takeaway
Carrot publishes this job's loop:
1. A recruiter screen, 30 minutes.
2. A hiring manager interview, 45 minutes.
3. Cross-functional panel interviews, 45 minutes.
4. A performance task, 60 minutes.

No candidate report for this job was found. Reports for other Carrot jobs mention a take-home and some silence after interviews.

#### Cited Findings
- The posting lists the four steps with their lengths, and says Carrot will share context on the team, business priorities, customers and what success looks like (as of 2026-11-19) [S50].
- Carrot's candidate FAQ says every process starts with a recruiter talk. Other steps may include a hiring manager interview, a performance task, leadership and team interviews, and possibly a cross-functional interview (search-result text, 2026-12-23; the page returned 404 when opened the same day) [S51].
- Other Carrot postings use the same format, for example a 30-minute recruiter screen and then a 30- or 45-minute hiring manager interview (search-result text) [S69].
- The posting warns that real messages come only from @get-carrot.com addresses [S50].
- When the application was sent, Greenhouse said Carrot uses an AI talent matching tool (2026-12-22) [L6].
- Glassdoor reports for other Carrot jobs (search-result text only) [S68] [candidate reports only]:
  - June 2025, reported as a Data Engineer job: reached the hiring manager, then a respectful rejection;
  - a take-home assessment, then no final interview was set up (job and date not shown);
  - January 2026, a sales enablement candidate: the company went silent after offering a follow-up call;
  - July 2025: an OK process with a sour, unprofessional ending.

#### Inferences
- The likely order is recruiter, then hiring manager, then the panel and the task; the task may come before or after the panel. Live time adds up to about three hours.
- Follow up politely after each step. Two reports mention silence [S68].

#### Gaps
- The time from application to offer. The order of the panel and the task. Whether the task is live or take-home, and whether AI tools are allowed in it.

### 3.2 What each round tests

#### Takeaway
The loop tests SQL modeling depth (joins, CTEs, window functions), turning a vague request into a dashboard people trust, basic statistics, and explaining results to non-technical partners. dbt and healthcare data are pluses.

#### Cited Findings
- From the posting (as of 2026-11-19) [S50]:
  - "an executional role": gather requirements, handle ad hoc and recurring requests, build the dashboards leaders use;
  - SQL data models built for correctness, clarity and reuse;
  - data quality, documentation and self-service BI;
  - the BI team "sits alongside Data Engineering".
- Must-haves: intermediate to advanced SQL (joins, CTEs, window functions); a BI tool (Tableau, Looker, DOMO or Power BI); basic statistics (experiment design, hypothesis testing, significance, probability, distributions); turning stakeholder needs into technical work; explaining to non-technical people [S50].
- Nice to have: dbt, healthcare or other regulated data, high growth, Git, data modeling [S50].
- Success in 12 to 18 months: dashboards people trust, owning reporting requests on their own, strong partners, and faster, steadier reporting through reusable models and less manual work [S50].
- Carrot's data engineering postings name Snowflake, Fivetran, dbt, Prefect and AWS. None names the BI tool (search-result text, 2026-12-23) [S67].
- The posting's "A Note on AI" values curious people who use AI responsibly to improve quality and speed [S50].
- An earlier repository note covers general BI and analytics engineer rounds across employers [L15].

#### Inferences
- Likely content [inferred from JD]:
  - **Recruiter:** why Carrot's mission, remote setup, pay.
  - **Hiring manager:** walk through a data model you built, a dashboard leaders used, and how you check a metric before it ships.
  - **Panel:** partners from teams that use reports (finance, customer success, member or clinical operations) ask how you handle requests that conflict, define a metric, and deliver an urgent analysis.
  - **Performance task:** SQL on a dataset shaped like members or claims, a chart or small dashboard, and a short written or spoken summary.
- Health data context: Carrot says Carrot Intelligence uses only grouped, de-identified data, and that individual conversations are never shared with employers [S54][S56]. Expect privacy-aware reporting questions.

#### Gaps
- The task content. Which BI tool Carrot uses. Whether the BI team writes dbt models.

### 3.3 Values and the behavioral round

#### Takeaway
Five value names circulate, but only on a third-party page that may be machine-written. Treat them as unconfirmed. The mission (access to fertility and family-forming care) is the safe anchor for behavioral answers.

#### Cited Findings
- Built In lists five Carrot values: Customer Obsessed, Change the Game, Own It, Grow Together and Add Humanity (search-result text, 2026-12-23) [S64]. Carrot's careers page lists no values [S66]. Built In notes that some of these question-and-answer pages are written by AI and not reviewed by Carrot. **Unconfirmed.**
- The posting's culture words: mission-driven; "collaborative, inclusive, and values-driven"; Flexible Time Off and time to recharge [S50].
- Built In's summaries of employee views mention repeated layoffs, leadership changes, shifting priorities, and a gap between stated values and daily behavior. These come from a third party, may be machine-written, and are not verified [S64].

#### Inferences
- Stories to bring: owning a data problem from start to end (fits "Own It" if real); serving a stakeholder (fits "Customer Obsessed"); learning a new tool fast, such as dbt (fits "Grow Together"). Plus one sentence on why fertility and family care matters to you.

#### Gaps
- Carrot's own values page, and any 2025 to 2026 layoff news. None was found in the searches run.

### 3.4 Company, customers, 2025 to 2026 news, and the team

#### Takeaway
Carrot sells fertility and family care benefits to employers and health plans in 195+ countries. It has more than 500 staff in eight countries. Its 2025 to 2026 news is a run of new benefits and AI launches: Carrot Intelligence in April 2026, and the Good Answers agent in December 2026. No funding round, acquisition or layoff was found for 2025 to 2026.

#### Cited Findings
- **What it sells and to whom:** fertility, pregnancy, hormonal health (menopause, low testosterone), adoption and surrogacy support, sold to employers and large health plans. Founded in 2016 by CEO Tammy Sun. The current COO has held the role since 2023 (as of 2026-03-16) [S52].
- **Size:** care in 195+ countries [S50][S52]; more than 500 employees in eight countries (2026-03-16) [S52]; staff in 40+ US states and dozens of countries (careers page, 2026-12-23) [S66].
- **Customers:** "More than a thousand" multinational employers, health plans and health systems (posting, 2026-11-19) [S50]. Carrot's 2026 launch materials say more than 1,500 (search-result text) [S54]. The two figures conflict, which suggests either growth or different counting.
- **Funding:** about $114.9M in total through a Series C, per CB Insights (aggregator) [S65]. Healthcare Brew says "tens of millions" [S52]. No 2025 to 2026 round was found.
- **2025:**
  - virtual menopause care in early 2025, and Sprints (metabolic health and fertility) in July 2025 [S52];
  - a partnership using Oura and Dexcom wearable data (2025-11-14) [S60].
- **2026:**
  - Carrot Intelligence, a proprietary AI platform (2026-04-16). It includes a Global Price Monitoring System that runs AI over claims data to flag billing anomalies, price inflation and fraud [S54][S55][S56][S63];
  - a pelvic floor therapy partnership with Origin (2026-04-30) [S62];
  - OB/GYN visits for rural members (May 2026) [S61];
  - Sprints widened to menopause and metabolic care (2026-05-14) [S59];
  - also on Carrot's news page, undated: an HMA partnership for employer groups in the Pacific Northwest and Michigan; the CMO and co-founder, Dr. Asima Ahmad, named HHS Women's Health Ambassador; Blueberry Pediatrics telemedicine; a cycle-based fertility plan option; the Carrot Collective discount program [S53];
  - Good Answers, an AI agent that finds and grades clinical evidence, starting with pregnancy and postpartum (2026-12-01) [S57][S58].
- **Business climate:** the COO said tariffs hit some manufacturing clients, and federal policy changes created uncertainty for customers (2026-03-16) [S52].
- **The team:** the BI function is cross-functional, sits alongside Data Engineering, serves leaders across Carrot, and is scaling self-service BI (2026-11-19) [S50].

#### Inferences
- BI likely serves both internal leaders and reporting for customers (plan sponsors care about savings and use of care), plus measuring new products such as Carrot Intelligence and Good Answers.

#### Gaps
- Who BI reports to, team size, and which BI tool.

### 3.5 Interview statistics (Glassdoor, Indeed)

#### Takeaway
There are none to record.

#### Cited Findings
- No Glassdoor interview statistics for Carrot Fertility were seen in search-result text (2026-12-23) [S68]. Indeed was not checked.

#### Inferences
- The card should say there are no BI-specific reports.

#### Gaps
- Indeed interview pages.

### 3.6 Questions a prepared candidate could ask

#### Takeaway
Tie the questions to the performance task, the data stack, the new AI products and the customer count.

#### Cited Findings
1. "What does the 60-minute performance task look like: SQL, a dashboard or a write-up? Which tools, and may I use AI, as your note on AI encourages?" [S50]
2. "Your data engineering postings name Snowflake, Fivetran, dbt and Prefect. Which BI tool does this team use, and who owns the dbt models, BI or Data Engineering?" [S67][S50]
3. "Carrot Intelligence and the Global Price Monitoring System run on claims data. Does BI report on them, and how is de-identified data handled in dashboards?" [S54][S55]
4. "Carrot now cites more than 1,500 employer and health plan customers. Which recurring customer reports take the most BI time?" [S54][S50]
5. "How will you measure Good Answers, which launched this month?" [S57]
6. "The 12-to-18-month goals include less manual reporting. Which manual report would you most like gone first?" [S50]
7. "Your COO mentioned tariff pressure on some manufacturing customers. Has that changed which metrics leaders ask for?" [S52]

#### Inferences
- Question 1 is for the recruiter. Questions 2 and 6 suit the hiring manager. Questions 3 to 5 suit the panel.

#### Gaps
- None beyond those above.

### Review 2026-12-23
- Names: section 3.4 named the COO, who is not a founder (Healthcare Brew [S52], read 2026-12-23, describes the COO joining later as a senior vice president). The name was removed under the repository's rule on naming staff below the CEO and the founders.
- Glassdoor (search summaries only, 2026-12-23; the pages refused reads): there are 3 Carrot interview reviews, not 4. The take-home with no final interview and the sales enablement report are one review, RVW102072009 (Sales Enablement and Proposal Specialist, January 2026: a hiring manager call, a take-home with two days to finish it, then silence after a follow-up and a rejection more than a week later). The Data Engineer review RVW102167033 is dated January 2026 in that day's summaries, against June 2025 in this note and the second pass.
- The posting: still open on 2026-12-23, first published 2026-08-24, updated 2026-11-19, same four steps (https://boards-api.greenhouse.io/v1/boards/carrotfertility/jobs/6144245004). All 10 open Carrot postings were read that day (https://boards-api.greenhouse.io/v1/boards/carrotfertility/jobs?content=true); only this one has a performance task.
- Data stack: the open Sr. Data Engineer posting (updated 2026-09-17) names Python, dbt, Prefect or Airflow, Snowflake, AWS (S3, Redshift) and Google Cloud, but not Fivetran; Fivetran was in older, closed postings. Question 2 in 3.6 now names only Snowflake, dbt and Prefect in the card.
- Customers and privacy: the April 2026 Carrot Intelligence post [S54], read 2026-12-23, gives no customer count and says nothing on de-identified data. Both "more than 1,500" customers and "never shares individual conversations with employers" come from the Good Answers release (PR Newswire, 2026-12-01, read through https://www.webull.com/news/16018509791716352). More than 1,500 does not conflict with the posting's "more than a thousand".
- Values: the Built In culture page (https://builtin.com/company/carrot-fertility/faq/culture-values, updated 2026-09-08, read 2026-12-23) names no values, only the mission; the five value names in 3.3 came from a search summary and are not on the page, so the stories in 3.3 should not be tied to them.
- The posting's must-haves are SQL, a BI tool, basic statistics, turning needs into requirements and explaining to non-technical people; correct, reusable models and trusted dashboards are duties.

---

## 4. Chainguard: Technical Support Engineer, AMER - East (row 36, score 3.9, applied 2026-12-18)

Which company: Chainguard (chainguard.dev), the maker of secure container images. The posting is Greenhouse job 4728655006, Req ID POS-002071, remote in the United States, at $100,000 to $120,000 base. It was first published 2026-11-24 [S70][L7]. Applied 2026-12-18 [L8].

### 4.1 Interview steps, number of rounds, time to offer

#### Takeaway
Chainguard publishes no process. Two Glassdoor reports for this job describe:
1. a recruiter call;
2. a hiring manager interview, behavioral with some light technical questions;
3. a technical assessment;
4. a planned in-depth technical interview.

Both reports complain about follow-up.

#### Cited Findings
- The careers page describes no steps. It says recruiting email comes only from @chainguard.dev addresses and that Chainguard never asks for money (as of 2026-12-23) [S71].
- A TSE review posted 2025-12-24 (search-result text; its stated interview date, January 2024, does not fit the post date) [S79] [candidate reports only]:
  - a behavioral and light technical interview with the hiring manager, then a technical assessment;
  - the candidate was told they passed both and would get an in-depth technical interview;
  - two weeks later they were told the hiring manager had left the company, and then heard nothing more;
  - rated negative, no offer.
- A TSE review from March 2025 (search-result text): a recruiter call with "tell me about you" questions, then a generic rejection email. Rated easy and negative [S80] [candidate reports only].
- Other Chainguard jobs (search-result text) [S81] [candidate reports only]:
  - customer success: a peer interview with two CSMs, then the recruiter and the hiring manager; no presentation or case; about one to two hours of talks in all;
  - enterprise solutions engineer: explain Docker containers to a non-technical person, then to a technical one.
- A session on 2026-12-22 counted 2 Glassdoor reports for this job family [L16].

#### Inferences
- The likely loop, from candidate reports plus the posting:
  1. a recruiter call of about 30 minutes;
  2. the hiring manager (behavioral plus light technical);
  3. a technical assessment (hands-on container and Kubernetes troubleshooting; format unknown);
  4. an in-depth technical interview, probably with support engineers or engineering;
  5. perhaps a values or leadership talk.

  That makes about four to five steps.
- The time to offer is unknown. One report waited more than two weeks between steps [S79].

#### Gaps
- The format of the technical assessment (take-home or live, a hands-on lab or questions). Whether there is a written ticket exercise. The time to offer.

### 4.2 What each round tests

#### Takeaway
The rounds test troubleshooting containers and Kubernetes with Chainguard's minimal images, which often have no shell, plus customer communication and judgment about when to escalate.

#### Cited Findings
- Duties in the posting (2026-11-24) [S70]:
  - triage, investigate and reproduce complex customer issues with Chainguard Images;
  - escalate to Engineering, keep SLAs, and explain to technical and non-technical people;
  - write up new issues and knowledge base articles;
  - manage your own queue;
  - send bugs and feature requests to Engineering and the sales and customer teams;
  - join an on-call rotation for after hours, weekends and holidays.

  Requirements: 3+ years supporting enterprise customers; 3+ years of Linux, Docker and Kubernetes; CI/CD, GitHub, Helm and Terraform; AWS, Azure or GCP, with AWS EKS a plus. Bonus points for supply chain security, vulnerability scanning, and a KCNA or CKA certification.
- Reported question themes [candidate reports only]:
  - the difference between a container and an image (search-result text tying it to the TSE process) [S79];
  - explain containers to a non-technical and then a technical audience (solutions engineer job) [S81].
- The Senior TSE posting asks for 4+ years with Linux, containers and Kubernetes, including runtime debugging: images without a shell, permissions, package management, dynamic linking and entrypoints (search-result text, 2026-12-23) [S82].
- Changes in late 2026 that will shape tickets (changelog, read 2026-12-23) [S78]:
  - **2026-12-08:** the Chainguard Repository beta added private uploads, a temporary registry and virtual repositories. Before the first push of private images to cgruser.dev, an organization owner must accept the terms with chainctl.
  - **2026-11-30:** Chainguard's premium images arrived in Amazon ECR Public, with an active subscription checked on every pull.
  - **2026-12-09:** end-of-life notices come with grace periods; for example, py3-numpy 2.2 reached end of life on 2026-12-09, with grace until 2027-06-09.
  - **2026-12-10:** experimental "-theseus" image variants need a matching entitlement.

#### Inferences
- Likely scenarios [inferred from JD]:
  - a pod in CrashLoopBackOff after switching to a Chainguard base image: no shell, a non-root user, or a missing library;
  - ImagePullBackOff: registry authentication, pull tokens, entitlements;
  - multi-stage builds with the -dev variant;
  - `kubectl debug` with an ephemeral container;
  - Helm value overrides and Terraform;
  - two vulnerability scanners giving different counts;
  - checking image signatures and SBOMs.

  For communication: write a customer update and a knowledge base note, and escalate with steps to reproduce. This matches the evaluation report's plan [L8].

#### Gaps
- Whether the assessment is a live lab, a take-home or a quiz.

### 4.3 Values and the behavioral round

#### Takeaway
Chainguard publishes four values. The posting adds what the support culture expects: owning your queue, escalating wisely, sharing knowledge, and taking on-call shifts.

#### Cited Findings
- The four values, from the careers page (2026-12-23) [S71]:
  - "Customer obsessed";
  - "We do serious work without taking ourselves too seriously";
  - "Bias for intentional action" (prioritize, plan, test, fail, learn and grow);
  - "Trust each other and assume good intentions".

  The posting words two of them a little differently [S70].
- The company is fully remote and remote-first, with summits twice a year. The careers page refers to about 500 colleagues [S71].

#### Inferences
- The behavioral round will likely look for [inferred from JD]: calm with enterprise customers, a story about owning a hard issue until it was fixed, a good escalation, teaching others, comfort with startup pace, and real willingness to do on-call.

#### Gaps
- Whether a separate values round exists.

### 4.4 Company, customers, 2025 to 2026 news, and the team

#### Takeaway
Chainguard sells hardened, low-CVE builds of open source software: container images, libraries, OS packages and CI/CD workflows. Big companies such as OpenAI and Snowflake buy them. It raised $356M in April 2025 and $280M in October 2025, launched a wide set of products in 2026, and was named a Leader in Gartner's first Magic Quadrant for its field (June 2026). Support and Engineering are one organization.

#### Cited Findings
- **What it sells** (Assemble 2026 event, 2026-03-17) [S75]:
  - Chainguard container images and Libraries;
  - OS Packages;
  - Actions, a catalog of hardened CI/CD workflows;
  - Agent Skills, hardened skills for AI agents;
  - Repository, one endpoint for all of these;
  - Catalog Starter, free, with five images of your choice;
  - Commercial Builds, a program for software vendors (early partners include Elastic, GitLab and Grafana Labs);
  - The Guardener, an AI system that converts old Dockerfiles into minimal Chainguard images.
- A later London event added Workspaces (beta), Actions general availability, Go Libraries in early access, a GitHub App for migrating images, an MCP integration and a Compliance Dashboard (search-result text) [S76]. By October 2026, the changelog showed Actions and the Compliance Dashboard generally available, and .NET and Go Libraries in beta (search-result text) [S78].
- **Customers named in the posting:** Anduril, Canva, Fortinet, Hewlett Packard Enterprise, OpenAI, Snap and Snowflake [S70].
- **Funding:**
  - a $356M Series D at a $3.5B valuation (April 2025) [S72];
  - a $280M growth round from General Catalyst's Customer Value Fund (2025-10-23), tied to winning customers and recurring revenue;
  - about $892M raised in total, per Tracxn (search-result text) [S73][S74].

  The CEO is Dan Lorenc [S74].
- **2026 recognition:**
  - a Leader in Gartner's first Magic Quadrant for Software Supply Chain Security (Gartner report dated 2026-06-17; Chainguard post 2026-06-22) [S77];
  - Fast Company Most Innovative Companies 2026, and Fortune Best Workplaces in Technology 2025 and 2026 [S71].
- **Layoffs:** none reported (TrueUp, per the evaluation report of 2026-12-18) [L8].
- **The team** [S70]:
  - Support Engineering and Engineering are one organization with a single reporting chain;
  - support engineers have full access to the code;
  - "boomerang" stints of two weeks between support and engineering teams;
  - Support now makes 25% of the fixes that need engineering work;
  - a separate technical CSM team handles setup, onboarding, renewals and access;
  - an on-call rotation.

  Six support jobs were posted at the same time (AMER East, Senior AMER East, Senior AMER West, Staff AMER, India, UK), and 97 jobs were open on 2026-12-18 [L8]. Other support pay: TSE Pacific $95,000 to $115,000; Senior TSE $128,000 to $140,000 [S83][L8].

#### Inferences
- The fast product launches (Libraries, Actions, Repository, ECR Public) mean the support scope is growing fast. Six support jobs at once point to a team build-out after the growth round.

#### Gaps
- A February 2026 expansion of Libraries (Python, Java, JavaScript) appeared in a search summary with no link. Not used.
- A claimed change in image signing format (dual signing from 2026-11-16 to 2026-12-15, then the new format only) appeared in search-result text but could not be confirmed on the changelog before the search limit ran out. Verify before asking about it.

### 4.5 Interview statistics (Glassdoor, Indeed)

#### Takeaway
No overall figures were seen. Both TSE reviews are negative.

#### Cited Findings
- TSE reviews: March 2025, rated "easy", negative, no offer [S80]; posted 2025-12-24, rated "average", negative, no offer [S79]. Search-result text only. No overall difficulty or positive-experience figure was seen. Indeed was not checked.

#### Inferences
- The card can say: "Two TSE reports, both negative about follow-up; ask for a timeline at each step".

#### Gaps
- Indeed interview pages.

### 4.6 Questions a prepared candidate could ask

#### Takeaway
Tie the questions to the support model in the posting and to the 2026 product changes.

#### Cited Findings
1. "The posting says Support makes 25% of the fixes that need engineering work. What does a new engineer's first fix look like, and who reviews it?" [S70]
2. "When can a new hire do a boomerang stint, and with which teams?" [S70]
3. "How often does AMER East on-call come around, and how are weekends and holidays shared?" [S70]
4. "The Repository beta added private uploads on December 8, and premium images reached Amazon ECR Public on November 30. Which products bring the most tickets right now?" [S78]
5. "The Guardener converts Dockerfiles. Does Support use it during migrations, or do customers bring its output to you?" [S75]
6. "You posted six support jobs at once after the October 2025 growth round. How is the team split by region and level?" [L8][S73]
7. "Which ticketing system and SLAs do you use, and where does CSM work end and Support work begin?" [S70]

#### Inferences
- Questions 1 and 2 show interest in the engineering side of support, which the posting stresses.

#### Gaps
- None beyond those above.

### Review 2026-12-23
- The posting: still open on 2026-12-23 (https://boards-api.greenhouse.io/v1/boards/chainguard/jobs/4728655006). "AMER - East" is only in the title. The location is "United States - Remote", the offices are Remote - US and Remote - Canada, and the text names no time zone, working hours or shift; it does name an after-hours, weekend and holiday on-call rotation. Pay $100,000 to $120,000.
- Support jobs: on 2026-12-23 the Greenhouse list (https://boards-api.greenhouse.io/v1/boards/chainguard/jobs) had 87 jobs, not 97, and five support jobs; the Senior TSE, AMER - East posting was gone. The five were first published from 2026-09-30 to 2026-11-24, so "six support jobs were posted at the same time" in 4.4, the inference after it and question 6 in 4.6 do not hold.
- Senior pay: the open Senior TSE, AMER - West posting (https://boards-api.greenhouse.io/v1/boards/chainguard/jobs/4716831006, read 2026-12-23) pays $120,000 to $150,000, not $128,000 to $140,000, and asks 5+ years of support and 4+ years with Linux, containers and Kubernetes. Its runtime debugging line (shell-less images, permissions, package management, dynamic linking, entrypoints) is confirmed by that direct read.
- Gartner: Chainguard's post [S77], read 2026-12-23, is dated 2026-06-18, not 2026-06-22, and does not itself say "first"; the Gartner page refused the read.
- The TSE review RVW101963079 [S79] (search summaries, 2026-12-23): the same review carries the January 2024 interview date and the 2025-12-24 post date, so it is a late review of a January 2024 loop rather than a date error.
- The note research_notes/Support infra prep verification/web-api.md (line 101) ties the hiring manager and assessment account to RVW95797754; in the summaries of 2026-12-23 that account belongs to RVW101963079, and RVW95797754 is the March 2025 recruiter-call review. That file is outside this section and was not changed.
- Confirmed the same day: the four values and the @chainguard.dev and no-money lines on the careers page; the Assemble 2026 post (2026-03-17; eight early Commercial Builds partners); the December 2026 changelog entries; the $280M round (SiliconANGLE, 2025-10-23).

---

## 5. Chooch: Forward Deployed Engineer - Inventory Control Tower (row 146, score 3.5)

Which company: Chooch, also called Chooch AI, a computer vision company. Its Workable company description in December 2026 is only about hospital supply-room inventory [S85]. The FDE owns Inventory Control Tower [S84][L9]. The job is remote in the US with travel to customer sites, at $120,000 to $150,000 base. It was published 2026-12-20. The report records "Applied 2026-12-23", with a cover note [L10].

### 5.1 Interview steps, number of rounds, time to offer

#### Takeaway
No candidate report exists for this job or for Chooch's current engineering team. One 2022 Glassdoor report (an ML Ops job in Istanbul) describes a relaxed, conversational process of about two weeks. The steps below are inferred.

#### Cited Findings
- The posting lists no process. It says only that travel frequency "will be confirmed during the hiring process" [S84].
- Workable showed 11 open jobs on 2026-12-23 [S85]:
  - this FDE job;
  - Backend Software Engineer, Integrations; DevOps / Cloud Engineer; Frontend Engineer, Product UI (all remote US, 2026-12-17);
  - three on-site Field Deployment Technicians, in San Francisco, Los Angeles and Cary, NC;
  - a Healthcare Field Implementation Specialist, on-site in San Francisco;
  - a Healthcare Implementation Project Coordinator (remote, 2026-11-25);
  - a Machine Learning Engineer (Pleasanton, hybrid, 2026-10-20);
  - a Technical Operations Engineer (San Mateo, hybrid).
- 2022 Glassdoor, ML Ops Engineer in Istanbul (search-result text): a friendly team, more a conversation than an interview, about two weeks; the candidate declined the offer; rated positive, average difficulty [S92] [candidate reports only].

#### Inferences
- The likely loop [inferred from JD]:
  1. an intro call with a recruiter or the hiring manager;
  2. a technical deep dive: Django and Django REST Framework, PostgreSQL query plans and indexes, React and TypeScript, CI/CD, Helm on Kubernetes;
  3. a practical exercise: work in an existing codebase, fix or extend it safely, or review a pull request;
  4. a customer scenario: gather requirements from a hospital supply-chain lead, or handle an incident;
  5. a talk with the CEO or leadership, since the company is small.

  That makes three to five rounds. Raise travel early, because the posting says it is settled during hiring.

#### Gaps
- The real process and timeline. Whether there is a take-home or a paid trial.

### 5.2 What each round tests

#### Takeaway
The job has two halves. First: can you safely take over an existing Django, React, Celery and PostgreSQL platform, and ship on it with Helm releases? Second: can you work directly with hospital supply-chain and IT staff on requirements, PAR and ERP integration, and incidents?

#### Cited Findings
- **Stack** (posting, 2026-12-20) [S84]:
  - backend: Python, Django, Django REST Framework, Celery, PostgreSQL and uv;
  - an API contract in OpenAPI via drf-spectacular, with generated TypeScript types;
  - frontend: React, Vite, TypeScript, Ant Design and ECharts;
  - tenant configuration and feature flags;
  - GitHub Actions, Docker, Kubernetes, Helm, Azure Container Registry and preview environments;
  - daily rollups, Celery schedules, indexes and query tuning.
- **Plan in the posting** [S84]:
  - the platform is being consolidated into one repository (a monorepo) with a typed API contract and CI;
  - by day 30: run the full stack locally and ship a first fix;
  - by day 60: own releases end to end, take on-call, and deliver one feature a customer asked for;
  - by day 90: lead a customer rollout or integration, propose next quarter's roadmap, and retire one legacy area.
- **Must-haves** [S84]: 4+ years building and running production web apps; strong Python and Django, and PostgreSQL (query plans, indexing, data migrations); strong React and TypeScript; CI/CD and Docker with at least basic Kubernetes; taking over a codebase safely; experience facing operations or IT teams; clear writing; good production judgment; willingness to travel.
- **Product facts for a customer round:**
  - fixed cameras watch shelves and bins in supply rooms, closets and PAR locations;
  - the system shows stock against PAR or min/max levels and raises an alert when stock falls below PAR;
  - the data feeds the hospital's ERP and MMIS, which remain the system of record;
  - it is hosted in a dedicated Microsoft cloud;
  - no patient data is processed, and people in images are blurred [S87];
  - it drafts replenishment orders into the ERP [S91];
  - it uses large vision models and ensemble models on images taken on a schedule [S90].

#### Inferences
- Likely question themes [inferred from JD]:
  - roll out a change to one hospital behind a feature flag, with a staged rollout and customer sign-off;
  - a slow report page: read EXPLAIN ANALYZE and add the right index;
  - a nightly Celery rollup failed;
  - one hospital's camera feed went dark;
  - counts in the ERP do not match Chooch's counts;
  - write the incident note;
  - change a Django model and migrate the data safely.
- No evidence of a demo round was found. A customer-scenario talk is likely, because the posting makes customer work a must-have.

#### Gaps
- Whether a live coding test exists, and in which language or framework.

### 5.3 Values and the behavioral round

#### Takeaway
No published values were found. The posting's own words are the guide: production judgment, clear writing, improving code safely, and AI tools used with strong testing.

#### Cited Findings
- No values or culture statement appears on Workable or on the Chooch pages read (2026-12-23) [S85][S87]. chooch.com/about-us returned 404.
- The posting's behavioral signals: "good production judgment", clear written communication, taking over an existing codebase "and improve it safely", AI coding tools "with strong testing and review practices", and security awareness under HIPAA and SOC 2 [S84].

#### Inferences
- Bring stories about a production incident you handled and wrote up, a safe refactor or migration, and a time you turned customer feedback into a shipped change.

#### Gaps
- Company values. Who interviews: the CEO, or the hiring manager's title.

### 5.4 Company, customers, 2025 to 2026 news, and the team

#### Takeaway
Chooch now sells one thing: camera-based inventory tracking for hospital supply rooms. Its CEO is Anubhav Saxena. Henry Schein began offering it in October 2026, and Chooch is hiring field and implementation staff in several cities. Named hospital customers are not public.

#### Cited Findings
- **What it sells:**
  - Inventory Control Tower, sold to the supply chain, IT and clinical operations staff of hospitals and health systems [S87];
  - it "runs in production for several large healthcare customers", each with its own setup and integrations [S84];
  - security claims: ISO 27001, SOC 2 Type II, HIPAA aligned, NIST 800-171 and ISO 9001:2015 [S87].
- **Results Chooch claims (not checked by anyone else):**
  - in the first 6 months, up to 95% fewer stockouts and up to 40% inventory optimization [S87];
  - "a 98% reduction in stockouts and over 25% reduction in waste" (an award release FAQ) [S88].
- **Customers and partners:**
  - no customers are named; the page shows "Innovation Partners" logos (Kaiser Permanente, NVIDIA, EY, Intel, Cisco) and a webinar with Duke Health in its title;
  - Chooch says it shares its client list during a walkthrough [S87].
- **2026-10-06:** a Henry Schein agreement. Chooch's inventory technology became part of Henry Schein's fully managed Supply Chain Services for health systems, medical offices and labs, and the two companies manage onboarding together. Chooch's CEO, Anubhav Saxena, is quoted [S86].
- **2026-06-25:** Chooch won an AI Breakthrough "Decision Intelligence Innovation Award", with Saxena quoted as CEO [S88].
- **Leadership:**
  - a July 2025 press release also calls Saxena CEO [S93];
  - CB Insights still lists a co-founder, Emrah Gultekin, as CEO, which looks out of date [S94];
  - Chooch was founded in 2015 by the brothers Emrah and Hakan Gultekin (aggregator text) [S94].
- **Funding:** a $20M Series A on 2020-11-16, when TechCrunch called Chooch a computer vision startup [S89]. No 2025 to 2026 round was found.
- **The team:**
  - the FDE works directly with hospital supply-chain and IT teams, on site and remotely [S84];
  - Chooch is also hiring for integrations, DevOps, frontend, field deployment and implementation; hybrid jobs are listed in San Mateo and Pleasanton [S85].

#### Inferences
- The Henry Schein deal, plus three field technicians and two implementation jobs, points to more hospitals going live in 2027. That means more tenants and integrations for the FDE to configure, and maybe more travel.
- Chooch has moved from general computer vision to a single healthcare product. Ask how stable that focus is.

#### Gaps
- Headcount, revenue, named customers, and the travel share.

### 5.5 Interview statistics (Glassdoor, Indeed)

#### Takeaway
Only one old report exists, from another job.

#### Cited Findings
- One 2022 Glassdoor review (ML Ops Engineer): positive experience, average difficulty, about two weeks. Search-result text only [S92]. No overall statistics were seen. Indeed was not checked.

#### Inferences
- The card should say there are no reports for this job.

#### Gaps
- Indeed interview pages.

### 5.6 Questions a prepared candidate could ask

#### Takeaway
Tie the questions to the Henry Schein deal, travel, the new field team, ERP integration, the monorepo plan and on-call.

#### Cited Findings
1. "With the Henry Schein agreement from October, who leads onboarding for those customers, and how does it change the FDE's work?" [S86]
2. "How often is site travel, and to which customers or regions?" [S84]
3. "You are hiring field deployment technicians in three cities. Where does their work end and the FDE's begin?" [S85]
4. "Which ERP and MMIS systems do current customers use, and how are PAR levels kept in sync?" [S87]
5. "How far along is the monorepo with the typed API contract, and which legacy area would you retire first?" [S84]
6. "What does on-call look like from day 60: how many alerts, and what usually breaks: camera feeds, Celery jobs or integrations?" [S84]
7. "How does the FDE work with the machine learning engineer you are hiring, for example when the vision model misreads a shelf?" [S85][S90]

#### Inferences
- Question 2 matters most for the owner's travel limit [L10].

#### Gaps
- None beyond those above.

### Review 2026-12-23
- One product: the 5.4 takeaway says Chooch now sells one thing. The home page (https://www.chooch.com/, read 2026-12-23) leads with hospital inventory management, but its Solutions menu still lists vision AI for safety and security, vision AI for manufacturing, remote patient monitoring and medical inventory management, so "leads with" is the safe wording. The card was changed.
- Confirmed the same day: the posting is still published on Workable (published 2026-12-20; remote US; $120,000 to $150,000; the travel line as quoted; no interview steps, test or checks), through https://apply.workable.com/api/v2/accounts/chooch/jobs/9EB8AE3D06; 11 open jobs in the Workable widget data, with this posting the only one that mentions hiring; the hospital inventory page's product, security and results claims; and the Henry Schein release of 2026-10-06 (read from its PDF), which quotes the CEO named in 5.4 and says the two companies manage onboarding together.
- Dates in the job list: the Technical Operations Engineer was published 2026-12-17 and the Machine Learning Engineer 2026-10-20 (both first created in 2025).
- The application form had no salary question and no custom screening questions (application draft, 2026-12-22), so the card no longer points to a form answer for pay.
- Not re-checked: the Glassdoor review RVW85596663 (the search budget was used up) and the AI Breakthrough award page (aimagazine.com refused the read).

---

## Candidate report counts, by employer and platform (as of 2026-12-23)

"Read" means the report page was opened and read. "Snippet" means only search-result text was seen.

| Employer | Platform | Reports used | Read or snippet | Role family and dates |
|---|---|---|---|---|
| Canvas Medical | Glassdoor, Blind, Reddit, LeetCode Discuss, Indeed | 0 | Glassdoor searched; Indeed not checked | None found for any Canvas Medical role |
| Capital One | aced.io (formerly Exponent) | 1 | Read | Data scientist; date unclear (probably 2025) [S40] |
| Capital One | PracHub | 3 | Read | Data scientist: October 2025 [S41]; August 2026 [S42]; page dated 2026-08-25 with an inconsistent date [S43] |
| Capital One | PracHub | 2 | Snippet | Principal data scientist, November 2026 [S44]; intern data scientist, date not shown [S45] |
| Capital One | PracHub | 1 | Read by an earlier session | Data analyst, July 2026, nearest family [S49][L15] |
| Capital One | Glassdoor | about 6 | Snippet | Data scientist and data science intern, mostly 2024 to 2026, one dated August 2025 [S46][S47]; older reports seen in the statistics text not counted |
| Capital One | Blind | 1 | Snippet | Senior data analyst, nearest family [S48] |
| Capital One | Reddit, LeetCode Discuss | 0 | n/a | Searched; no 2025 to 2026 data science threads surfaced |
| Carrot | Glassdoor | 4 | Snippet | Data Engineer (June 2025), sales enablement (January 2026), job not shown (July 2025), job not shown (take-home) [S68]; none for BI or analytics engineer |
| Carrot | Blind, Reddit | 0 | n/a | No interview posts surfaced |
| Chainguard | Glassdoor | 2 | Snippet | Technical Support Engineer: March 2025 [S80]; posted 2025-12-24 [S79] |
| Chainguard | Glassdoor | 2 | Snippet | Nearest families: customer success, enterprise solutions engineer (dates not shown) [S81] |
| Chainguard | Reddit, Blind | 0 | n/a | Searched; none surfaced |
| Chooch | Glassdoor | 1 | Snippet | ML Ops Engineer, Istanbul, 2022, a different job [S92] |
| Chooch | Others | 0 | n/a | None found |

Total: 11 reports read in full (5 Capital One by this run; 1 Capital One by an earlier session; none for the others) and about 19 snippet-only reports.

---

## Sources

Read dates are 2026-12-23 unless marked otherwise. "Search-result text" means the page was not opened; the claim rests on the search tool's summary of it.

### Files in this repository
- L1. Canvas Medical job description, career-data/jds/101-2026-12-22_canvas-medical_technical-support-specialist.md (fetched 2026-12-22 from Ashby's public job API).
- L2. Canvas Medical evaluation report, career-data/reports/101-canvas-medical-2026-12-22.md (2026-12-22).
- L3. Capital One job description, career-data/jds/042-2026-12-18_capital-one_associate-data-scientist-us-card.md (fetched 2026-12-18).
- L4. Capital One evaluation report, career-data/reports/042-capital-one-ds-2026-12-18.md (2026-12-18).
- L5. Carrot job description, career-data/jds/055-2026-12-21_carrot_business-intelligence-analytics-engineer.md (fetched 2026-12-21 from the Greenhouse API).
- L6. Carrot evaluation report, career-data/reports/055-carrot-2026-12-21.md (2026-12-21, status line 2026-12-22).
- L7. Chainguard job description, career-data/jds/036-2026-12-18_chainguard_technical-support-engineer.md (fetched 2026-12-18).
- L8. Chainguard evaluation report, career-data/reports/036-chainguard-2026-12-18.md (2026-12-18).
- L9. Chooch job description, career-data/jds/146-2026-12-22_chooch_forward-deployed-engineer.md (fetched 2026-12-22 from Workable).
- L10. Chooch evaluation report, career-data/reports/146-chooch-2026-12-22.md (2026-12-22, status line 2026-12-23).
- L11. research/11-analyst-hiring.md (Capital One process and Discover facts, checked 2026-12-16).
- L12. research_notes/Employer values verification B/voter1-capitalone-do-the-right-thing-four-values.md, plus voter2-capitalone-two-headings.md and voter2-capitalone-strategically-bold.md (Capital One values, checked 2026-12-16).
- L13. research_notes/Employer values verification B/voter1-capitalone-interview-stages.md and voter1-capitalone-power-day-virtual-video.md (Capital One stages and Power Day, checked 2026-12-16).
- L14. research_notes/Role hiring research recheck/ files on Capital One: voter2-capitalone-aiml-assessment.md, voter1-capitalone-pre-powerday-steps.md, voter1-capitalone-aiml-case-no-finance-background.md, voter2-capitalone-faq-case-interview.md, voter2-capitalone-strategy-calculators.md (checked 2026-12-16).
- L15. research/32-bi-analytics-engineer-interviews-2026-12-22.md and research_notes/bi-ae-interviews-2026-12-22/accounts.tsv (2026-12-22).
- L16. research_notes/Support infra prep verification/web-api.md (Chainguard and Canvas report counts, 2026-12-22).

### Canvas Medical
- S1. Canvas Medical, Technical Support Specialist posting, Ashby, https://jobs.ashbyhq.com/canvas-medical/4e43e06d-0c63-41da-8a17-9d4a14df78ce, posted 2026-12-22 (text in L1). Employer page.
- S2. Canvas Medical, "Canvas Medical launches Studio", https://www.canvasmedical.com/articles/canvas-medical-launches-studio-to-enable-clinician, 2026-05-21, read. Employer page.
- S3. Fierce Healthcare, "Canvas Medical unveils Canvas Studio", https://www.fiercehealthcare.com/ai-and-machine-learning/canvas-medical-unveils-canvas-studio-customizable-emr-workflow-tool, 2026, search-result text. News.
- S4. Fierce Healthcare, "EMR company Canvas Medical launches Hyperscribe", https://www.fiercehealthcare.com/ai-and-machine-learning/emr-company-canvas-medical-launches-hyperscribe-open-source-ai-copilot, March 2025, search-result text. News.
- S5. HIT Consultant, "Canvas Medical launches Hyperscribe", https://hitconsultant.net/2025/03/19/canvas-medical-launches-hyperscribe-an-open-source-ai-copilot-for-clinicians, 2025-03-19, search-result text. News.
- S6. PR Newswire, "Canvas Medical named 2026 Best in KLAS for Ambulatory Specialty EHR", https://www.prnewswire.com/news-releases/canvas-medical-named-2026-best-in-klas-for-ambulatory-specialty-ehr-302679118.html, February 2026, search-result text. Employer press release.
- S7. HIT Consultant, "2026 Best in KLAS winners: full list", https://hitconsultant.net/2026/02/04/2026-best-in-klas-winners-full-list-software-services/, 2026-02-04, search-result text. News.
- S8. TechCrunch, "Canvas Medical raises a $24 million Series B", https://techcrunch.com/2022/07/14/canvas-medical-the-tesla-of-emrs-raises-a-24-million-series-b-round, 2022-07-14, search-result text (older, a fact that has not changed). News.
- S9. Fierce Healthcare, "EHR startup Canvas Medical lands $17M series A and new partnership with Anthem", https://www.fiercehealthcare.com/tech/ehr-startup-canvas-medical-lands-17m-series-a-and-new-partnership-anthem, 2021, search-result title (older). News.
- S10. Canvas Medical, "Partnerships with four leading digital health companies", https://www.canvasmedical.com/articles/canvas-medical-announces-partnerships-with-four-leading-digital-health-companies, 2022-02-07, search-result text (older). Employer page.
- S11. CB Insights, Canvas Medical financials, https://www.cbinsights.com/company/canvas-medical/financials, search-result text. Aggregator.
- S12. PitchBook, Route 66 Ventures investor profile, https://pitchbook.com/profiles/investor/64496-80, search-result text. Aggregator.
- S13. Canvas Medical help center on Pylon (an article URL seen in search results), https://canvas-medical.help.usepylon.com/articles/7194215286-canvas-patient-safety-scale, seen 2026-12-23. Employer page.
- S14. Pylon blog, "Spotlights" series, article on Canvas Medical's support leader, 2025-01-15, read. Vendor blog. The full URL is left out on purpose because it holds the person's name; it is listed at https://usepylon.com/blog. Keep the name off the card.
- S15. Canvas Medical job board on Lever (older board), https://jobs.lever.co/canvasmedical, search-result text, page date unknown. Employer page.
- S16. Glassdoor, Canvas Medical overview, https://www.glassdoor.com/Overview/-EI_IE2878430.htm, search-result text. Third party.
- S17. Built In, Canvas Medical "Full-stack Software Engineer" listing, https://builtin.com/job/full-stack-software-engineer/2040812, 404 on 2026-12-23; the values were seen only in search-result text. Third party.
- S18. KLAS Research, report "Canvas Medical EMR Platform 2025: Bridging Workflow Gaps Through Customization and Robust Workflows", https://klasresearch.com/report/canvas-medical-emr-platform-2025-bridging-workflow-gaps-through-customization-and-robust-workflows/3834, title only. Third party.
- S19. Canvas Medical careers page, https://www.canvasmedical.com/careers, read (no values or process text). Employer page.
- S95. Built In, "Canvas Medical" company profile, https://builtin.com/company/canvas-medical, read; its text describes a different company, so its numbers are not usable. Third party.

### Capital One
- S20. Capital One, Associate, Data Scientist - US Card posting R1005289, https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112, posted 2026-12-17 (text in L3). Employer page.
- S21. Capital One, "What to expect during your Capital One interview", https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101, undated with a 2026 footer; checked 2026-12-16 (L13, L14) and seen in search results 2026-12-23. Employer page.
- S22. Capital One, "Insider tips for AI and machine learning interviews", https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev, undated with a 2026 footer, checked 2026-12-16 (L14). Employer page.
- S23. Capital One careers FAQ, https://www.capitalonecareers.com/faq, checked 2026-12-16 (L13, L14). Employer page.
- S24. Capital One, "How we work", https://www.capitalonecareers.com/how-we-work, checked 2026-12-16 (L12). Employer page.
- S25. Capital One, "4 tips to ace your Capital One case interview", https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students, checked 2026-12-16 (L14). Employer page.
- S26. Capital One, "Strategy interviewing", https://www.capitalonecareers.com/strategy-interviewing, checked 2026-12-16 (L14). Employer page.
- S27. Capital One, "Cracking the business analyst interview", https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev, checked 2026-12-16 (L14). Employer page (nearest family; not cited above).
- S28. Capital One Q3 2026 earnings release, SEC Form 8-K Exhibit 99.1, https://www.sec.gov/Archives/edgar/data/0000927628/000092762826000142/ex991q32026earningsrelease.htm, 2026-10-20, read. Employer filing.
- S29. Zacks, "COF Q3 earnings call highlights integration and spending plans", https://www.zacks.com/stock/news/3011873/cof-q3-earnings-call-highlights-integration-and-spending-plans, October 2026, search-result text. News.
- S30. Capital One newsroom, "Capital One completes acquisition of Brex", https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/, 2026-04-07, search-result text. Employer page.
- S31. Business Wire, "Capital One to Acquire Brex", https://www.businesswire.com/news/home/20260122016437/en/Capital-One-to-Acquire-Brex, 2026-01-22, search-result text. Employer press release.
- S32. eMarketer, "Capital One Q1 2026 earnings reflect tightened underwriting, groundwork for Discover transition", https://www.emarketer.com/content/capital-one-q1-2026-earnings-reflect-tightened-underwriting--groundwork-discover-transition, April 2026, search-result text. News.
- S33. PaymentsJournal, "Capital One starts migrating core cards to Discover network", https://www.paymentsjournal.com/capital-one-starts-migrating-core-cards-to-discover-network/, 2026, search-result text. News.
- S34. The Motley Fool, Capital One Q4 2025 earnings call transcript, https://www.fool.com/earnings/call-transcripts/2026/01/22/capital-one-cof-q4-2025-earnings-call-transcript, 2026-01-22, search-result text. News.
- S35. NBC Chicago, "Capital One to lay off more than 1,100 in latest round of cuts at suburban facility", https://www.nbcchicago.com/news/local/capital-one-to-lay-off-more-than-1100-in-latest-round-of-cuts-at-suburban-facility/3903806/, 2026, search-result text. News.
- S36. Banking Dive, Discover application engineer jobs cut, https://www.bankingdive.com/news/discover-capital-one-jobs-disappearing-application-engineers/817334/, 2026, search-result text. News.
- S37. Banking Dive, Capital One Discover job cuts, https://www.bankingdive.com/news/capital-one-discover-job-cuts-layoffs/813908/, 2026 (cited in L4). News.
- S38. Capital One 2025 Form 10-K, https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm, filed 2026, checked 2026-12-16 (L11). Employer filing.
- S39. Capital One careers, "A hybrid work model at Capital One", https://www.capitalonecareers.com/a-hybrid-work-model-at-capital-one-101 (cited in L4). Employer page.
- S40. aced.io (formerly Exponent), Capital One Data Scientist interview experience, https://www.aced.io/experiences/capital-one-data-scientist-interview-0056f8, date unclear, read. Candidate report.
- S41. PracHub, "Capital One Data Scientist: a smooth Power Day of case, BQ, case and DC", https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-a-smooth-power-day-of-case-bq-case-and-dc, interview October 2025, page dated 2026-08-24, read. Candidate report.
- S42. PracHub, "Capital One Data Scientist: four CodeSignal tasks and no reply after nearly two weeks", https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-four-codesignal-tasks-and-no-reply-after-nearly-two-weeks, 2026-08-30, read (topic areas only recorded). Candidate report.
- S43. PracHub, "Capital One Data Scientist: passed Power Day, now waiting on team matching", https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-passed-power-day-now-waiting-on-team-matching, page dated 2026-08-25, read. Candidate report.
- S44. PracHub, "Capital One Principal Data Scientist: a CodeSignal notebook delay and a passing OA", https://prachub.com/interview-experiences/capital-one-principal-data-scientist-interview-experience-a-codesignal-notebook-delay-and-a-passing-oa, November 2026, search-result text. Candidate report.
- S45. PracHub, "Capital One Intern Data Scientist: CodeSignal, HM call and a four-round Powerday", https://prachub.com/interview-experiences/capital-one-intern-data-scientist-interview-experience-codesignal-hm-call-and-a-four-round-powerday, date not shown, search-result text. Candidate report.
- S46. Glassdoor, Capital One interview reviews (pooled search-result text; pages refused automated reads with 403), for example https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW99296445.htm, https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW102930612.htm and https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW103336353.htm. Candidate reports.
- S47. Glassdoor, Capital One review RVW92637009, https://www.glassdoor.com/Interview/Capital-One-Interview-E3736-RVW92637009.htm, search-result text (cited in L4). Candidate report.
- S48. Blind, "Capital One Power Day, senior data analyst", https://www.teamblind.com/post/capital-one-power-day-senior-data-analyst-tfhixyvg, search-result text. Candidate report.
- S49. PracHub, "Capital One data analyst interview: SQL and final business case", https://prachub.com/interview-experiences/capital-one-data-analyst-interview-sql-and-final-business-case-815590f1a8, July 2026, read by an earlier session (L15). Candidate report.

### Carrot
- S50. Carrot, Business Intelligence Analytics Engineer posting, Greenhouse, https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004, updated 2026-11-19 (text in L5). Employer page.
- S51. Carrot, Candidate FAQs, https://get-carrot.com/carrot-careers/candidate-faq, search-result text; 404 when opened on 2026-12-23. Employer page.
- S52. Healthcare Brew, interview with Carrot's COO, https://www.healthcare-brew.com/stories/2026/03/16/carrot-fertility-coo-fertility-benefits-company, 2026-03-16, read. News.
- S53. Carrot, news listing, https://web.get-carrot.com/press-and-media/news, read (items undated). Employer page.
- S54. Carrot blog, "Carrot unveils Carrot Intelligence", https://web.get-carrot.com/blog/carrot-intelligence, April 2026, search-result text. Employer page.
- S55. HIT Consultant, Carrot Intelligence launch, https://hitconsultant.net/2026/04/16/carrot-intelligence-launch-ai-fertility-fraud-clinical-care/, 2026-04-16, search-result text. News.
- S56. Fierce Healthcare, "Carrot launches proprietary AI platform", https://www.fiercehealthcare.com/digital-health/carrot-launches-proprietary-ai-platform-personalized-fertility-family-care, April 2026, search-result text. News.
- S57. MedCity News, "Carrot launches AI agent to support pregnancy and postpartum", https://medcitynews.com/2026/12/01/carrot-launches-ai-agent-to-support-pregnancy-and-postpartum/, 2026-12-01, search-result text. News.
- S58. HLTH, "Carrot launches evidence-graded AI agent for pregnancy and postpartum care", https://hlth.com/insights/news/carrot-launches-evidence-graded-ai-agent-for-pregnancy-and-postpartum-care, 2026-12-02, search-result title. News.
- S59. HIT Consultant, Carrot Sprints for menopause and metabolic health, https://hitconsultant.net/2026/05/14/carrot-fertility-sprints-menopause-metabolic-health/, 2026-05-14, search-result text. News.
- S60. HIT Consultant, "Carrot partners with Oura and Dexcom", https://hitconsultant.net/2025/11/14/carrot-partners-with-oura-and-dexcom-to-power-metabolic-fertility-health-with-biometric-data/, 2025-11-14, search-result title. News.
- S61. Carrot blog, rural OB/GYN integration, https://www.get-carrot.com/blog/carrot-tackles-rural-americas-fertility-care-access-crisis, May 2026, search-result text. Employer page.
- S62. Carrot blog, Origin partnership, https://www.get-carrot.com/blog/carrot-partners-with-origin-to-deliver-integrated-pelvic-floor-therapy, 2026-04-30, search-result text. Employer page.
- S63. Carrot blog, Global Price Monitoring System, https://www.get-carrot.com/blog/global-price-monitoring-system, 2026, search-result text. Employer page.
- S64. Built In, Carrot Fertility culture and values page, https://builtin.com/company/carrot-fertility/faq/culture-values, search-result text (possibly machine-written, not reviewed by Carrot). Third party.
- S65. CB Insights, Carrot Fertility, https://www.cbinsights.com/company/carrot-fertility, search-result text. Aggregator.
- S66. Carrot careers page, https://get-carrot.com/company/careers, read. Employer page.
- S67. Carrot data engineering postings on Greenhouse, for example https://job-boards.greenhouse.io/carrotfertility/jobs/5686409004, search-result text (stack named across several postings; not opened). Employer page.
- S68. Glassdoor, Carrot Fertility interview reviews (search-result text only): https://www.glassdoor.com/Interview/Carrot-Fertility-Interview-E2522490-RVW102167033.htm, https://www.glassdoor.com.hk/Interview/Carrot-Fertility-Interview-E2522490-RVW102072009.htm, https://www.glassdoor.com.mx/Entrevista/Carrot-Fertility-Entrevista-E2522490-RVW101999696.htm. Candidate reports.
- S69. Carrot job board on Greenhouse (other postings with the same step format), https://job-boards.greenhouse.io/carrotfertility, search-result text. Employer page.

### Chainguard
- S70. Chainguard, Technical Support Engineer, AMER - East posting, Greenhouse, https://job-boards.greenhouse.io/chainguard/jobs/4728655006, first published 2026-11-24 (text in L7). Employer page.
- S71. Chainguard careers page, https://www.chainguard.dev/careers, read. Employer page.
- S72. SecurityWeek, "Chainguard raises hefty $356M Series D at $3.5 billion valuation", https://www.securityweek.com/chainguard-raises-hefty-356m-series-d-at-3-5-billion-valuation/amp/, April 2025 (cited in L8). News.
- S73. SiliconANGLE, "Chainguard secures $280M", https://siliconangle.com/2025/10/23/chainguard-secures-280m-expand-trusted-open-source-software-platform/, 2025-10-23, search-result text. News.
- S74. GeekWire, "Chainguard lands $280M", https://www.geekwire.com/2025/chainguard-lands-280m-to-help-scale-cybersecurity-startups-open-source-software-protections/, 2025, search-result text (the CEO is named in a photo caption). News.
- S75. Chainguard blog, "Everything we announced at Chainguard Assemble 2026", https://www.chainguard.dev/unchained/everything-we-announced-at-chainguard-assemble-2026, 2026-03-17, read. Employer page.
- S76. Chainguard, Assemble London 2026 announcements, https://www.chainguard.dev/assemble26-london-announcements, date not shown, search-result text. Employer page.
- S77. Chainguard blog, "Chainguard is named a Leader in the 2026 Gartner Magic Quadrant for Software Supply Chain Security", https://chainguard.dev/unchained/chainguard-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-software-supply-chain-security, 2026-06-22, search-result text; Gartner abstract https://www.gartner.com/en/documents/8014069, dated 2026-06-17. Employer page and analyst page.
- S78. Chainguard products changelog, https://www.chainguard.dev/docs/chainguard/changelog, read (December 2026 entries; October entries from search-result text). Employer page.
- S79. Glassdoor, Chainguard TSE review posted 2025-12-24, https://www.glassdoor.ca/Interview/Chainguard-Interview-E8067937-RVW101963079.htm, search-result text. Candidate report.
- S80. Glassdoor, Chainguard TSE review from March 2025, https://www.glassdoor.co.uk/Interview/Chainguard-Interview-E8067937-RVW95797754.htm, search-result text. Candidate report.
- S81. Glassdoor, Chainguard interview questions page (other jobs), https://www.glassdoor.com.hk/Interview/Chainguard-Interview-Questions-E8067937.htm, search-result text. Candidate reports.
- S82. Chainguard, Senior Technical Support Engineer posting, https://www.chainguard.dev/all-careers/senior-technical-support-engineer, search-result text. Employer page.
- S83. Built In, Chainguard Technical Support Engineer, Pacific posting, https://builtin.com/job/technical-support-engineer-pacific/2928805 (cited in L8). Job board.

### Chooch
- S84. Chooch, Forward Deployed Engineer - Inventory Control Tower posting, Workable, https://apply.workable.com/chooch/j/9EB8AE3D06, published 2026-12-20 (text in L9). Employer page.
- S85. Workable job data for Chooch (all open jobs), https://apply.workable.com/api/v1/widget/accounts/chooch?details=true, read. Employer page.
- S86. Henry Schein press release, "Henry Schein and Chooch AI Bring Full-Service AI Inventory Management to Health Systems", https://s21.q4cdn.com/686911487/files/doc_news/2026/Oct/06/Henry_Schein_Press-Release_Chooch_10-6-26.pdf, 2026-10-06, read (text taken from the PDF). Partner press release.
- S87. Chooch, hospital inventory management page, https://chooch.com/solutions/hospital-inventory-management, read. Employer page.
- S88. AI Magazine (GlobeNewswire), "Chooch AI wins Decision Intelligence Innovation Award in 2026 AI Breakthrough Awards Program", https://aimagazine.com/globenewswire/3317689, 2026-06-25, search-result text. Employer press release.
- S89. TechCrunch, "Computer vision startup Chooch.ai scores $20M Series A", https://techcrunch.com/2020/11/16/computer-vision-startup-chooch-ai-scores-20m-series-a/, 2020-11-16, search-result text (older, a fact that has not changed). News.
- S90. Chooch, healthcare inventory management PDF, https://www.chooch.com/wp-content/uploads/2026/06/healthcare-inventory-management-v2.pdf, uploaded June 2026, search-result text. Employer page.
- S91. Chooch, product tour, https://www.chooch.com/product-tour/, search-result text. Employer page.
- S92. Glassdoor, Chooch interview review (ML Ops Engineer, Istanbul, 2022), https://www.glassdoor.com/Interview/Chooch-Interview-E4423806-RVW85596663.htm, search-result text. Candidate report.
- S93. Marquis Who's Who press release on Chooch's CEO, https://markets.financialcontent.com/fourptsmedia.kutv/article/accwirecq-2025-7-29-marquis-whos-who-honors-anubhav-saxena-for-creating-a-global-impact-through-technology-and-purpose, 2025-07-29, search-result text. Press release.
- S94. CB Insights, Chooch people page, https://www.cbinsights.com/company/chooch-intelligence-technologies/people, search-result text (lists a co-founder as CEO; likely out of date). Aggregator.

[L1]: <../../career-data/jds/101-2026-12-22_canvas-medical_technical-support-specialist.md>
[L2]: <../../career-data/reports/101-canvas-medical-2026-12-22.md>
[L3]: <../../career-data/jds/042-2026-12-18_capital-one_associate-data-scientist-us-card.md>
[L4]: <../../career-data/reports/042-capital-one-ds-2026-12-18.md>
[L5]: <../../career-data/jds/055-2026-12-21_carrot_business-intelligence-analytics-engineer.md>
[L6]: <../../career-data/reports/055-carrot-2026-12-21.md>
[L7]: <../../career-data/jds/036-2026-12-18_chainguard_technical-support-engineer.md>
[L8]: <../../career-data/reports/036-chainguard-2026-12-18.md>
[L9]: <../../career-data/jds/146-2026-12-22_chooch_forward-deployed-engineer.md>
[L10]: <../../career-data/reports/146-chooch-2026-12-22.md>
[L11]: <../../research/11-analyst-hiring.md>
[L12]: <../Employer values verification B/voter1-capitalone-do-the-right-thing-four-values.md>
[L13]: <../Employer values verification B/voter1-capitalone-interview-stages.md>
[L14]: <../Role hiring research recheck/voter2-capitalone-aiml-assessment.md>
[L15]: <../bi-ae-interviews-2026-12-22/accounts.tsv>
[L16]: <../Support infra prep verification/web-api.md>
[S1]: https://jobs.ashbyhq.com/canvas-medical/4e43e06d-0c63-41da-8a17-9d4a14df78ce
[S2]: https://www.canvasmedical.com/articles/canvas-medical-launches-studio-to-enable-clinician
[S3]: https://www.fiercehealthcare.com/ai-and-machine-learning/canvas-medical-unveils-canvas-studio-customizable-emr-workflow-tool
[S4]: https://www.fiercehealthcare.com/ai-and-machine-learning/emr-company-canvas-medical-launches-hyperscribe-open-source-ai-copilot
[S5]: https://hitconsultant.net/2025/03/19/canvas-medical-launches-hyperscribe-an-open-source-ai-copilot-for-clinicians
[S6]: https://www.prnewswire.com/news-releases/canvas-medical-named-2026-best-in-klas-for-ambulatory-specialty-ehr-302679118.html
[S7]: https://hitconsultant.net/2026/02/04/2026-best-in-klas-winners-full-list-software-services/
[S8]: https://techcrunch.com/2022/07/14/canvas-medical-the-tesla-of-emrs-raises-a-24-million-series-b-round
[S9]: https://www.fiercehealthcare.com/tech/ehr-startup-canvas-medical-lands-17m-series-a-and-new-partnership-anthem
[S10]: https://www.canvasmedical.com/articles/canvas-medical-announces-partnerships-with-four-leading-digital-health-companies
[S11]: https://www.cbinsights.com/company/canvas-medical/financials
[S12]: https://pitchbook.com/profiles/investor/64496-80
[S13]: https://canvas-medical.help.usepylon.com/articles/7194215286-canvas-patient-safety-scale
[S14]: https://usepylon.com/blog
[S15]: https://jobs.lever.co/canvasmedical
[S16]: https://www.glassdoor.com/Overview/-EI_IE2878430.htm
[S17]: https://builtin.com/job/full-stack-software-engineer/2040812
[S18]: https://klasresearch.com/report/canvas-medical-emr-platform-2025-bridging-workflow-gaps-through-customization-and-robust-workflows/3834
[S19]: https://www.canvasmedical.com/careers
[S20]: https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112
[S21]: https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
[S22]: https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev
[S23]: https://www.capitalonecareers.com/faq
[S24]: https://www.capitalonecareers.com/how-we-work
[S25]: https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
[S26]: https://www.capitalonecareers.com/strategy-interviewing
[S27]: https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev
[S28]: https://www.sec.gov/Archives/edgar/data/0000927628/000092762826000142/ex991q32026earningsrelease.htm
[S29]: https://www.zacks.com/stock/news/3011873/cof-q3-earnings-call-highlights-integration-and-spending-plans
[S30]: https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/
[S31]: https://www.businesswire.com/news/home/20260122016437/en/Capital-One-to-Acquire-Brex
[S32]: https://www.emarketer.com/content/capital-one-q1-2026-earnings-reflect-tightened-underwriting--groundwork-discover-transition
[S33]: https://www.paymentsjournal.com/capital-one-starts-migrating-core-cards-to-discover-network/
[S34]: https://www.fool.com/earnings/call-transcripts/2026/01/22/capital-one-cof-q4-2025-earnings-call-transcript
[S35]: https://www.nbcchicago.com/news/local/capital-one-to-lay-off-more-than-1100-in-latest-round-of-cuts-at-suburban-facility/3903806/
[S36]: https://www.bankingdive.com/news/discover-capital-one-jobs-disappearing-application-engineers/817334/
[S37]: https://www.bankingdive.com/news/capital-one-discover-job-cuts-layoffs/813908/
[S38]: https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm
[S39]: https://www.capitalonecareers.com/a-hybrid-work-model-at-capital-one-101
[S40]: https://www.aced.io/experiences/capital-one-data-scientist-interview-0056f8
[S41]: https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-a-smooth-power-day-of-case-bq-case-and-dc
[S42]: https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-four-codesignal-tasks-and-no-reply-after-nearly-two-weeks
[S43]: https://prachub.com/interview-experiences/capital-one-data-scientist-interview-experience-passed-power-day-now-waiting-on-team-matching
[S44]: https://prachub.com/interview-experiences/capital-one-principal-data-scientist-interview-experience-a-codesignal-notebook-delay-and-a-passing-oa
[S45]: https://prachub.com/interview-experiences/capital-one-intern-data-scientist-interview-experience-codesignal-hm-call-and-a-four-round-powerday
[S46]: https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW99296445.htm
[S47]: https://www.glassdoor.com/Interview/Capital-One-Interview-E3736-RVW92637009.htm
[S48]: https://www.teamblind.com/post/capital-one-power-day-senior-data-analyst-tfhixyvg
[S49]: https://prachub.com/interview-experiences/capital-one-data-analyst-interview-sql-and-final-business-case-815590f1a8
[S50]: https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004
[S51]: https://get-carrot.com/carrot-careers/candidate-faq
[S52]: https://www.healthcare-brew.com/stories/2026/03/16/carrot-fertility-coo-fertility-benefits-company
[S53]: https://web.get-carrot.com/press-and-media/news
[S54]: https://web.get-carrot.com/blog/carrot-intelligence
[S55]: https://hitconsultant.net/2026/04/16/carrot-intelligence-launch-ai-fertility-fraud-clinical-care/
[S56]: https://www.fiercehealthcare.com/digital-health/carrot-launches-proprietary-ai-platform-personalized-fertility-family-care
[S57]: https://medcitynews.com/2026/12/01/carrot-launches-ai-agent-to-support-pregnancy-and-postpartum/
[S58]: https://hlth.com/insights/news/carrot-launches-evidence-graded-ai-agent-for-pregnancy-and-postpartum-care
[S59]: https://hitconsultant.net/2026/05/14/carrot-fertility-sprints-menopause-metabolic-health/
[S60]: https://hitconsultant.net/2025/11/14/carrot-partners-with-oura-and-dexcom-to-power-metabolic-fertility-health-with-biometric-data/
[S61]: https://www.get-carrot.com/blog/carrot-tackles-rural-americas-fertility-care-access-crisis
[S62]: https://www.get-carrot.com/blog/carrot-partners-with-origin-to-deliver-integrated-pelvic-floor-therapy
[S63]: https://www.get-carrot.com/blog/global-price-monitoring-system
[S64]: https://builtin.com/company/carrot-fertility/faq/culture-values
[S65]: https://www.cbinsights.com/company/carrot-fertility
[S66]: https://get-carrot.com/company/careers
[S67]: https://job-boards.greenhouse.io/carrotfertility/jobs/5686409004
[S68]: https://www.glassdoor.com/Interview/Carrot-Fertility-Interview-E2522490-RVW102167033.htm
[S69]: https://job-boards.greenhouse.io/carrotfertility
[S70]: https://job-boards.greenhouse.io/chainguard/jobs/4728655006
[S71]: https://www.chainguard.dev/careers
[S72]: https://www.securityweek.com/chainguard-raises-hefty-356m-series-d-at-3-5-billion-valuation/amp/
[S73]: https://siliconangle.com/2025/10/23/chainguard-secures-280m-expand-trusted-open-source-software-platform/
[S74]: https://www.geekwire.com/2025/chainguard-lands-280m-to-help-scale-cybersecurity-startups-open-source-software-protections/
[S75]: https://www.chainguard.dev/unchained/everything-we-announced-at-chainguard-assemble-2026
[S76]: https://www.chainguard.dev/assemble26-london-announcements
[S77]: https://chainguard.dev/unchained/chainguard-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-software-supply-chain-security
[S78]: https://www.chainguard.dev/docs/chainguard/changelog
[S79]: https://www.glassdoor.ca/Interview/Chainguard-Interview-E8067937-RVW101963079.htm
[S80]: https://www.glassdoor.co.uk/Interview/Chainguard-Interview-E8067937-RVW95797754.htm
[S81]: https://www.glassdoor.com.hk/Interview/Chainguard-Interview-Questions-E8067937.htm
[S82]: https://www.chainguard.dev/all-careers/senior-technical-support-engineer
[S83]: https://builtin.com/job/technical-support-engineer-pacific/2928805
[S84]: https://apply.workable.com/chooch/j/9EB8AE3D06
[S85]: https://apply.workable.com/api/v1/widget/accounts/chooch?details=true
[S86]: https://s21.q4cdn.com/686911487/files/doc_news/2026/Oct/06/Henry_Schein_Press-Release_Chooch_10-6-26.pdf
[S87]: https://chooch.com/solutions/hospital-inventory-management
[S88]: https://aimagazine.com/globenewswire/3317689
[S89]: https://techcrunch.com/2020/11/16/computer-vision-startup-chooch-ai-scores-20m-series-a/
[S90]: https://www.chooch.com/wp-content/uploads/2026/06/healthcare-inventory-management-v2.pdf
[S91]: https://www.chooch.com/product-tour/
[S92]: https://www.glassdoor.com/Interview/Chooch-Interview-E4423806-RVW85596663.htm
[S93]: https://markets.financialcontent.com/fourptsmedia.kutv/article/accwirecq-2025-7-29-marquis-whos-who-honors-anubhav-saxena-for-creating-a-global-impact-through-technology-and-purpose
[S94]: https://www.cbinsights.com/company/chooch-intelligence-technologies/people
[S95]: https://builtin.com/company/canvas-medical
