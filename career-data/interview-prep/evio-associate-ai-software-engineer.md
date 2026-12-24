# Interview Intel: Evio, Associate AI Software Engineer

**URL:** https://job-boards.greenhouse.io/evio/jobs/4765515005
**Legitimacy:** High Confidence
**Report:** [049](../reports/049-evio-2026-12-18.md)
**Tracker:** #49, score 3.7/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews (the Glassdoor page "EVIO" belongs to another company in India; checked and excluded), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 12 employer pages, 6 news and other (0 candidate reports in all, 0 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Evio publishes no interview steps, and no candidate report exists for Evio Pharmacy Solutions (the Glassdoor page named "EVIO" belongs to another company); the round notes rest on the posting.
**Process in one line:** application review (AI-assisted tools, with people involved) in the first week of January, then a recruiter or HR call by phone or video, then a technical round on Python, SQL, APIs and tests [inferred from JD]; the number of rounds, any test and the time to offer are not reported.
**Study first:** [Practical code on messy data](../../site/subject.html?id=code-data), [SQL](../../site/subject.html?id=sql), [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api)
**Biggest risk:** no healthcare data or PHI work, and no API Gateway or Redshift in production (report 049).

**Timing (read first):** Evio accepts applications until January 4 and reviews them in the first week of January (as of 2026-12-17; [1]). The posting gives no year; it was published 2026-12-17, so expect any reply in January 2027. It was still open on 2026-12-23 ([2]). Evio never holds text-only interviews (its notice names Teams, SMS, WhatsApp and Telegram), and its real mail comes only from @evio.com addresses (as of 2026-12-23; [1], [3]).

## The 15-minute version (More important)

- What decides this loop [inferred from JD]: practical, checked work, not puzzles. The posting asks for Python REST APIs on Lambda behind API Gateway, parameterized read-only SQL validated against expected results, unit and integration tests for missing data and error responses, allowed and denied access tests at the API, and AI workflows tested against known answers (as of 2026-12-17; [1]). How Evio tests coding is not reported; no reports either way.
- The one thing to practice [inferred from JD]: a small Python endpoint that takes a drug code and a date, runs a parameterized SQL query, and returns the price in effect with its source and effective date as JSON. Write tests for a good call, a missing drug, a date with no price, a bad parameter, a caller with the wrong role (403) and a caller with no sign-in (401).
- AI in this job means tools and their tests: connecting approved APIs to enterprise AI tools, checking that answers contain only approved data fields, and reviewing code from Codex before it goes to review (as of 2026-12-17; [1]). Have one example of each from your own work.
- Biggest gap: no healthcare data or PHI work, and no API Gateway or Redshift in production (report 049). Honest answer: say so, then show the habits the posting asks for: synthetic or approved non-PHI data in AI tests and PHI only in approved AWS environments (as of 2026-12-17; [1]), and only the data a task needs, which is HIPAA's minimum necessary standard ([18]).
- Why us: Evio is owned by six Blue Cross plans and works on the cost of specialty drugs (as of 2026-12-23; [8]). Blue Cross Blue Shield of Michigan says its biosimilar work with Evio moved about 99% of members on Humira and Stelara to biosimilars and saved $80 million in 2025 (as of 2026-02-17; [15]). The posting's drug pricing tools, with sources and effective dates, serve that work (as of 2026-12-17; [1]).

## Interview steps, in order (More important)

Typical: not published, and no candidate report exists for Evio Pharmacy Solutions (as of 2026-12-23; [4] [17]). The Glassdoor employer page "EVIO" holds a sales manager report from Andheri, India (interview in 2019) and project engineer reports from India, so it is another company ([17]); Evio's team page lists no VP either ([10]). Time to offer: not reported. Applications close January 4 and are reviewed in the first week of January ([1]). The steps below come from Evio's own postings.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application review | Automated or AI-assisted tools may help review applications and detect fraud, with people involved; review in the first week of January | Recruiting team | Fit to the posting | employer page (as of 2026-12-17; [1]) |
| 2 | Recruiter or HR call | Phone or video, never text only; length not reported | Recruiter or HR | Fit, level, timing | employer pages (as of 2026-12-23; [1] [3]) |
| 3 | Technical round | Not reported: platform, length, and live or take-home are unknown | Engineers; Technology is led by a Head of Technology | Not reported; the posting points to Python, SQL, APIs and tests | employer pages ([1] [10]); no report |
| 4 | Final or leader round | Not reported | Not reported | Not reported | No source |
| 5 | Online test or take-home | Not reported | | | No source |

## What each round tests, and how to prepare (More important)

### Recruiter or HR call (More important)
- What they probe: not reported; no candidate report exists for Evio Pharmacy Solutions (as of 2026-12-23).
- Likely questions [inferred from JD]: Why Evio, and why drug costs? What have you built in Python and SQL? Have you used Lambda and API Gateway? How do you use AI coding tools, and how do you check what they write? This is an early-career role; why this level?
- Follow-up depth: not reported.
- What a strong answer shows:
  - A one-minute pitch that joins Python services, SQL that you check, and testing AI tools: the three things the posting leads with ([1]).
  - On level: the posting describes an early-career engineer who works with senior engineers (as of 2026-12-17; [1]). Say you want to ship tested code quickly in a small team, and ask what the step up to Software Engineer (AWS / Python) needs; that role asks for 5+ years (as of 2026-12-22; [5]).
  - If pay comes up: the posted base is $85,000 to $100,000 plus variable pay (as of 2026-12-17; [1]). The form had no salary question; name a figure inside that range.

### Technical round (More important)
- What they probe [inferred from JD]: Python REST APIs and Lambda functions behind API Gateway; SQL with joins and filters on Redshift or PostgreSQL, parameterized and read-only, checked against expected results; unit and integration tests, including missing data and error responses; HTTP, REST, JSON and Git; logs and monitoring when something fails (as of 2026-12-17; [1]). No reports either way on the format.
- Likely questions [inferred from JD and report 049]:
  - Build an endpoint that returns a drug's price in effect on a given date, with its source. How do you keep the query safe from SQL injection?
  - Which tests would you write for it, and what does each one prove?
  - A Lambda function behind API Gateway returns a 502. Where do you look first?
  - How do you prove that a user without the right role is refused at the API?
- Follow-up depth: not reported. Expect "how do you know it is right?" after each answer [inferred from JD].
- What a strong answer shows:
  - Placeholders for parameters, never strings glued together; a read-only database user; the result checked against a known answer, plus row counts, nulls and duplicates.
  - For a 502: the function failed or returned a response that API Gateway could not use, so read the function's CloudWatch log, then check its timeout and permissions; a 504 points to a timeout instead (the `apigw` and `lambda` subjects).
  - Access tests: 200 for the right role, 403 for the wrong role, 401 with no sign-in (report 049).
  - Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Automation] Validation automation at Stampin' Up!

### Final or leader round: AI testing and data care (More important)
- What they probe: not reported, and no candidate report exists. The posting's AI testing and PHI rules are the likeliest topics for any later round [inferred from JD].
- Likely questions [inferred from JD]:
  - How would you test an AI-assisted workflow before people rely on it?
  - How do you keep protected health information out of an AI tool?
  - Tell me about a time you raised a blocker early, or took hard feedback in a code review.
  - Explain a technical choice you made to someone who is not an engineer.
- Follow-up depth: not reported.
- What a strong answer shows:
  - A known-answer test set: real questions with checked answers, a score, a pass line that blocks a release, and a check that each answer holds only approved fields (as of 2026-12-17; [1]).
  - Synthetic or approved non-PHI data for AI tests; PHI stays in approved AWS environments (as of 2026-12-17; [1]); share only the minimum a task needs ([18]).
  - Stories: [Agentic] Human-in-the-loop LLM agent at Proptimal; [Deployment] Cancer-detection model on AWS.

### Online test or take-home (Less important)
- No source mentions one at Evio, and the posting names none; no reports either way (as of 2026-12-23; [1]). If the recruiter names a platform, practice that kind of task (the `tests` subject).
- Follow-up depth: not reported.

## Values and the behavioral round (More important)

- Stated values: Empathy, Diversity, Adventure, Relentless, Transparency, Excellence (as of 2026-12-23; [1], [8]). Evio explains Adventure as staying flexible in ambiguity, failing fast and changing course, and Relentless as challenging the usual way with evidence and data (as of 2026-12-23; [8]).
- What the round looks for: not published. The posting asks you to explain technical choices, raise blockers early and take review feedback (as of 2026-12-17; [1]); the team page says Evio celebrates people who show the values (as of 2026-12-23; [10]). Style: not reported; use short STAR answers with a number.
- Stories to have ready:
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI output checked by a person (Excellence, Transparency).
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: evidence before conclusions (Relentless).
  - [Deployment] Cancer-detection model on AWS: health data on AWS, handled with care (Empathy).
  - [Cost] Prompt caching at Proptimal: the same result for less money, which fits Evio's mission on drug costs (Adventure).

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: help with high-cost drugs for health plans: claims analytics (real-world evidence studies run on the Aetion Evidence Platform and delivered in the Evio Insights portal, and Evio Compass, which runs algorithms across medical and pharmacy claims to find high-risk patients), contracts with drug makers (direct purchase and value-based), Evio Connect advice inside the prescriber's EHR, and Evio Engage outcome, rebate and warranty reporting (as of 2026-12-23; [9]). Owned by six Blue Cross plans: Blue Cross Blue Shield of Massachusetts, Blue Cross Blue Shield of Michigan, Blue Shield of California, Highmark, Independence Blue Cross and Wellmark (as of 2026-12-23; [8]). Based in Denver; LinkedIn shows the 11 to 50 size band, with about 80 people listed (as of 2026-12-23; [16]).
- (More important) The team: the technology team builds cloud apps and AI-enabled tools in Python, SQL and AWS (as of 2026-12-17; [1]); the team page lists a Head of Technology and no CTO (as of 2026-12-23; [10]). Technology is hiring three roles at once: this one, Software Engineer (AWS / Python) and Systems Analyst (as of 2026-12-23; [4]). The sister engineer role works with Lambda, Step Functions, API Gateway, Glue, Redshift, S3 and Kinesis over HL7, medical claims and pharmacy claims, under HIPAA (as of 2026-12-22; [5]); it is #186 in the tracker, evaluated at 2.8/5 (as of 2026-12-23).
- (More important) News: Evio Access for drug makers launched (2025-02; [11]). Wellmark joined as the sixth owner, the first new investor in four years (2025-03; [13]). Owner-plan members gained access to an adalimumab biosimilar in January 2025 under a direct purchase deal announced in October 2024 (as of 2024-10-01; [14]) [2024 source, fact unchanged]. Blue Cross Blue Shield of Michigan credited Evio in its 2025 biosimilar savings (2026-02; [15]). The Systems Analyst posting says direct contracting with drug makers is growing (2026-10; [6]). Layoffs, new funding or acquisitions: none found (as of 2026-12-23).
- Drug data words you may hear: NDC and HCPCS codes, rebates and contract rules (Systems Analyst posting, as of 2026-10-26; [6]); NCPDP standards for e-prescribing, prior authorization and formularies, plus HL7 and FHIR (Product Analyst posting, as of 2026-12-23; [7]).
- Evio's public pages never say AI; they describe the analytics as data science algorithms and cloud dashboards (as of 2026-12-23; [8], [9], [12]). The AI work in this role is internal tools and their tests (as of 2026-12-17; [1]).

## Five questions to ask (More important)

1. For the drug reference and pricing tools, where do the prices and effective dates come from, and how do you test that an answer shows the right source and date? [1]
2. When you test AI-assisted workflows against known answers, who writes the known answers, and what result stops a release? [1]
3. Which enterprise AI tools do the approved APIs feed, and who keeps the list of approved data fields? [1]
4. How does a prototype get from GitHub into AWS here: which automated checks run, and who reviews the Terraform? [1]
5. Direct contracting with drug makers is growing. Which data will the team build for next: contracts, rebates or claims? [6], [9]

## Site topics to study for this job (More important)

Study sheet for the job family: [AI engineer](../../site/prepare.html?job=ai-eng)

In order of importance:
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: a practical Python task is the likeliest coding format [inferred from JD].
- More important: [Build a small program in stages](../../site/subject.html?id=code-build) `code-build`: the practice endpoint as a build: FastAPI with an ORM, a 404 for an unknown id, and fakes for a provider or a model call in tests.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: joins and filters, parameterized and read-only, checked against expected results.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: Python REST APIs, and approved APIs connected to AI tools.
- More important: [Lambda](../../site/subject.html?id=lambda) `lambda`, [Ship a Lambda function: packages, versions and limits](../../site/subject.html?id=lambda-ship) `lambda-ship` and [API Gateway](../../site/subject.html?id=apigw) `apigw`: the serverless stack the posting names.
- More important: [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: known-answer tests for AI workflows.
- More important: [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`: PHI, minimum necessary, HL7 and FHIR.
- More important: [Medicare claims, drug claims and payment checks](../../site/subject.html?id=hc-payment) `hc-payment`: the posting's drug reference and pricing tools: NDC and HCPCS codes, medical against pharmacy benefit, rebates, and the price in effect on a date.
- More important: [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin` and [Permissions: IAM, credentials and secrets](../../site/subject.html?id=iam) `iam`: role-based access, tested allowed and denied.
- More important: [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: HTTP, REST and JSON are named; 401 against 403.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` and [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: Codex output checked before review.
- More important: [CloudWatch, X-Ray and CloudTrail](../../site/subject.html?id=watch) `watch`: logs and monitoring to find failures.
- More important: [Terraform](../../site/subject.html?id=terraform) `terraform`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline` and [Git](../../site/subject.html?id=git) `git`: GitHub, automated checks and reviewed Terraform.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project` and [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the posting asks you to explain technical choices.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: API Gateway and Redshift.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` and [Hosting a web app on AWS](../../site/subject.html?id=hosting) `hosting`: Redshift and S3 are named; the work is read-only queries and files, so the basics are enough.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs` and [Frontend basics: a streamed AI answer, Angular, React and Node.js](../../site/subject.html?id=frontend) `frontend`: TypeScript and React are named as a plus: read the JavaScript and TypeScript part of the first subject and the React part of the second.
- More important: [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`: following Evio's AI governance rules is a named duty: who may use what data in AI tools.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: an early-career title.
- Less important: [AI and software engineer interviews, and the rules on AI tools](../../site/subject.html?id=rounds-ai) `rounds-ai`: how such loops run elsewhere; no Evio reports either way.
- Less important: [Online tests](../../site/subject.html?id=tests) `tests`, [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`, [Assistants over documents (RAG)](../../site/subject.html?id=rag) `rag`, [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: not named in the posting; no reports either way.
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health`: for "why Evio": health plans and who pays whom; Evio is owned by six Blue Cross plans.
- Less important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`: the one-minute pitch for the recruiter call.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Test design for an API: integration tests for missing data, error responses and allowed and denied access, and how to fake a database in a test. The site covers naming the cases first, a parametrized pytest test, and fakes for a provider or a model call.

## Gaps and how to answer them (Less important)

- Lambda and API Gateway in production (report 049): "I have built Python APIs and put a model behind an API on AWS; API Gateway itself I know from study, not from production." Then walk through the request path and the 502 checks. Do not claim API Gateway work.
- Redshift (report 049): "Redshift is based on PostgreSQL. The work here is read-only queries checked against expected results, and checking results is my habit": counts, nulls, duplicates and a known answer.
- Role-based access and PHI (report 049): describe the allowed and denied tests and synthetic test data; point to the human approval step in the [Agentic] story as careful handling of data.
- TypeScript: a plus, not required (as of 2026-12-17; [1]). Say plainly that you have not shipped TypeScript (report 049).
- Healthcare: none yet. The posting calls an interest in healthcare or pharmacy a plus (as of 2026-12-17; [1]); learn the drug data words above and the Michigan biosimilar result ([15]).
- Early-career title: one band below the level that report 049 estimates for you. Say you want depth in a small team, and ask what the next rung needs ([5]).

## Sources (Can skip)

1. Evio (Greenhouse), "Associate AI Software Engineer", https://job-boards.greenhouse.io/evio/jobs/4765515005, published and updated 2026-12-17, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Evio, Greenhouse job data for this posting, https://boards-api.greenhouse.io/v1/boards/evio/jobs/4765515005, read 2026-12-23. employer page
3. Evio, Greenhouse board introduction, https://boards-api.greenhouse.io/v1/boards/evio, read 2026-12-23. employer page
4. Evio, Greenhouse job list, https://boards-api.greenhouse.io/v1/boards/evio/jobs?content=true, read 2026-12-23. employer page
5. Evio (Greenhouse), "Software Engineer (AWS / Python)", https://job-boards.greenhouse.io/evio/jobs/4766664005, 2026-12-22, read 2026-12-23. employer page
6. Evio (Greenhouse), "Systems Analyst", https://job-boards.greenhouse.io/evio/jobs/4747846005, 2026-10-26, read 2026-12-23. employer page
7. Evio (Greenhouse), "Product Analyst, Digital Health", https://job-boards.greenhouse.io/evio/jobs/4759580005, read 2026-12-23. employer page
8. Evio, "About", https://www.evio.com/about, read 2026-12-23. employer page
9. Evio, "Solutions", https://www.evio.com/solutions, read 2026-12-23. employer page
10. Evio, "Team", https://www.evio.com/team, read 2026-12-23. employer page
11. Evio, "Announcing Evio Access", https://www.evio.com/article/announcingevioaccess, 2025-02-25, read 2026-12-23. employer page
12. Evio, "News", https://www.evio.com/news, read 2026-12-23. employer page
13. PR Newswire, Evio names Wellmark its newest health plan investor, https://www.prnewswire.com/news-releases/evio-pharmacy-solutions-announces-wellmark-as-its-newest-health-plan-investor-in-effort-to-address-high-cost-medications-302393207.html, 2025-03-06, read 2026-12-23. news
14. PR Newswire, Evio direct purchase agreement for an adalimumab biosimilar, https://www.prnewswire.com/news-releases/evio-announces-groundbreaking-direct-purchase-agreement-for-adalimumab-biosimilar-302263346.html, 2024-10-01, read 2026-12-23. news
15. MI Blues Perspectives (Blue Cross Blue Shield of Michigan), story on the 2025 biosimilar program, https://bcbsm.mibluedaily.com/stories/pharmacy/blue-cross-blue-shield-of-michigan-biosimilar-program-saves-members-customers-over-90-on-specialty-drugs-in-2025, 2026-02-17, read 2026-12-23. news
16. LinkedIn, Evio Pharmacy Solutions company page, https://www.linkedin.com/company/eviopharmacysolutions, read as a search summary 2026-12-23. news and other
17. Glassdoor, employer page "EVIO" (E1150032), review RVW77431437 (a sales manager interview in Andheri, India, in 2019; another company), https://www.glassdoor.co.nz/Interview/EVIO-Interview-E1150032-RVW77431437.htm, read 2026-12-23 as a search summary (the page returned 403). news and other (checked and excluded)
18. Cornell Legal Information Institute, 45 CFR 164.502, part (b), the minimum necessary standard, https://www.law.cornell.edu/cfr/text/45/164.502, read 2026-12-23. news and other
