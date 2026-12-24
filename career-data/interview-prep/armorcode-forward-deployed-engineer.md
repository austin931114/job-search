# Interview Intel: ArmorCode, Forward Deployed Engineer (US)

**URL:** https://job-boards.greenhouse.io/armorcode/jobs/5312352007
**Legitimacy:** High Confidence
**Report:** [140](../reports/140-armorcode-2026-12-22.md)
**Tracker:** #140, score 3.4/5, status Applied (as of 2026-12-23); applied 2026-12-23 in the owner-approved batch 4 of that day; Consider (the owner chose to apply)
**Researched:** 2026-12-23
**Sources:** about 6 Glassdoor reviews (customer support engineer, security engineer, engineer, director of customer success; none for this role; a second search on 2026-12-23 found no new one with content), 0 Blind posts (no Blind-specific search was run), 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 1 to 3 other candidate reports (AmbitionBox, engineering roles in India; the summary did not say how many), 12 employer pages (7 of them other ArmorCode postings: 6 seen as search summaries, 1 read through Greenhouse's job API), 4 news and other, including 1 prep-site guide that is not counted as a report (about 7 to 9 candidate reports in all, at least 2 of them from 2025 or 2026). All candidate reports were read as search summaries: Glassdoor and AmbitionBox showed a sign-in wall or HTTP 403 on 2026-12-23, so no report was read in full.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no report exists for forward deployed, solutions or sales engineer roles at ArmorCode; about 6 Glassdoor reports for support, security, engineering and customer success roles (2024 to 2026) and 1 to 3 AmbitionBox engineering reports from India were seen only as search summaries.
**Process in one line:** no FDE or solutions report; other roles [candidate reports only]: a recruiter or hiring manager call, 2 to 4 technical rounds (engineering loops in India open with a coding test), a task in the last technical round, a CEO round (CTO or director for engineers), then HR; about 26 days on average, 3 weeks to 3 months.
**Study first:** [Practical code on messy data](../../site/subject.html?id=code-data), [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api), [SQL](../../site/subject.html?id=sql)
**Biggest risk:** the posting asks for 7 or more years in a customer-facing technical role and the CV shows 4+ years in all, so the first call may stop there; answer the years question the same way as on the form, then move straight to the agent and API builds and the CrowdStrike security data work.

## The 15-minute version (More important)

- The evidence is thin. After two searches, nobody has reported an FDE or solutions loop at ArmorCode (as of 2026-12-23; [8], [14]). Reports for other roles describe 3 to 5 rounds, mostly technical, plus HR; a task in the last technical round; and a round with the CEO, reported in 2024 and again in 2026 ([9], [11], [8]). Engineering loops in India add a coding test first, a system design round and a database round with the CTO ([14]) [candidate reports only], so ask the recruiter whether the FDE loop uses that test. Everything about the FDE rounds below is inferred from the posting.
- What decides it: a hands-on build. Expect to pull data from a REST API, clean the JSON, remove duplicates and push the result somewhere, plus a design talk about an AI agent and how you would check its answers [inferred from JD]. The posting asks for Python or JavaScript, REST APIs, JSON, webhooks, SQL and building with LLMs (as of 2026-11-30; [1]).
- The one test to practice: a short Python script against a paginated API with auth and rate limits, said out loud, then the same data sent on as tickets through a webhook [inferred from JD].
- Biggest gap: the posting asks for 7 or more years in a customer-facing technical role, and the CV shows 4+ years in all ([13]). The form asks it as a required Yes or No question: give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git). Honest answer: "I have 4+ years in all, and I have worked with clients as a solution engineer since October 2024. What I can show is the work itself: LLM agents, API integrations and production code built for clients, plus security data work at CrowdStrike."
- Why us: on 2026-03-03 ArmorCode raised $16M, partly to scale customer success with more solution architects and AI security specialists ([3]). Its Anya Agents (2026-05-19) run inside the platform or outside it through APIs and MCP, and customers can build their own ([4]): that is the agent work this job does.
- Travel is up to 25% and pay is not posted ([1]). Some candidates report slow or missing replies from HR ([8]) [candidate reports only], so polite follow-ups after each round are normal here.

## Interview steps, in order (More important)

Typical: 4 to 5 rounds [inferred from JD and candidate reports]. Time: Glassdoor's overall average is 26 days, and single reports range from 3 weeks to 3 months; the 3-month process was for a Team Lead role, probably the October 2024 Gurgaon loop that came through a recruiter and ended with an onsite with a director and a senior QA manager, and no offer ([8], [12]) [candidate reports only]. A prep site says about 2 to 4 weeks ([15]) [prep-site retelling]. The steps come from reports for a customer support engineer, a security engineer, an engineer and a director of customer success, 2024 to 2026, plus engineering loops in India ([14]) [candidate reports only]. Likely loop: a recruiter or hiring manager screen; 2 or 3 technical rounds (an API integration or scripting exercise, AppSec and DevSecOps concepts, maybe an AI agent design); a take-home or live build in the last technical round; a customer-facing scenario such as a workshop or CISO readout; a leadership or CEO round; then HR [inferred from JD and candidate reports].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | A call; candidates came through a recruiter (2024) or a referral (2026); length not reported | A recruiter | Background; for this job, the years question [inferred from JD] | [9] [10] [8] [candidate reports only] |
| 2 | Online test | Not reported for customer-facing roles; engineering loops in India report a coding test first | None | Coding; data structures and algorithms in engineering loops | [14] [candidate reports only]; [15] prep-site retelling |
| 3 | Hiring manager screen | An informal call (director of customer success, March 2026), then a third-party consultant | The hiring manager; an outside consultant | Fit and customer work | [8] [candidate reports only] |
| 4 | Technical rounds | 4 technical rounds then HR (support engineer, March 2024); problem solving, system design and a project discussion with an engineering manager (engineer, probably Team Lead, Gurgaon, October 2024); a system design round after the coding test (engineering, India) | Engineers; an engineering manager | AppSec, operating systems, networking, Linux, APIs, deadlocks, microservices; for FDE, an integration exercise and AppSec concepts [inferred from JD] | [9] [12] [14] [candidate reports only] |
| 5 | Take-home | A task given in the last technical round (2024); its content is unknown | | Building something that works | [11] [candidate reports only] |
| 6 | Panel or final round | A CEO round (2024 and 2026); a CTO round on databases in engineering loops; a final onsite with a director and a senior QA manager (October 2024); HR came last in the 2024 support loop; a customer scenario is plausible [inferred from JD] | The CEO, or the CTO or a director for engineers; HR | Leadership fit, values, judgment; databases for engineers | [11] [8] [12] [9] [14] [candidate reports only] |

Added 2026-12-23 (review): a review search showed the October 2024 report ([12]) as a Gurgaon loop that came through a recruiter, took about 3 months and ended with an onsite with a director and a senior QA manager, so it is probably the Team Lead report in [8]. The same search confirmed the engineering order in India: simple to medium LeetCode problems first, then system design, then a CTO round on databases ([14]).

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe [inferred from JD]: whether 4 years with strong agent and API work can stand in for the 7+ years the posting asks; travel; pay. The form did not ask for salary ([13]).
- Reported: candidates came through a recruiter in 2024, and one security engineer said HR explained the whole process clearly ([10]) [candidate reports only].
- The nearest customer-facing posting, Customer Success Engineer - CSE / Sr. CSE (US), asks 7 or more years in a technical customer-facing role with a cybersecurity background, the same bar as this job (remote; first published 2026-11-19; [17]), so expect the years question in any customer-facing loop here [inferred]. Corrected on 2026-12-23 (review): this said the Customer Success Engineer posting asks 6 or more years; that figure came from older postings seen in search summaries, and their Greenhouse and Built In addresses are now closed ([16]).
- Follow-up depth: not reported.
- A strong answer shows:
  - The security link in the first lines: the agent builds, the solution engineer client work and the CrowdStrike CVE and threat work, as the evaluation advises ([13]).
  - The years answered straight, the same way as on the form, followed by what you have built.
  - Pay: ask for their range, since it is not posted.

### Online test (Less important)
- Changed 2026-12-23: this card said no ArmorCode role reported an online test. That is now wrong. An AmbitionBox report for a senior engineering analyst in India (date not shown) had a coding test as the first round, with Java and Spring as prep topics ([14]) [candidate reports only]. A prep site says engineering loops start with a technical assessment on data structures, algorithms and high-level design, and labels its round formats unconfirmed ([15]) [prep-site retelling]. Topics and depth only; no wording is recorded here.
- For customer-facing roles and this FDE job, none is reported. It stays Less important because the posting names no test, but ask the recruiter in the first call whether the FDE loop uses the engineering coding test.
- Follow-up depth: not reported for the test itself; the prep site says standard data structure operations must be coded without library shortcuts ([15]) [prep-site retelling].

### Hiring manager screen (More important)
- Reported: for a director of customer success in March 2026, an informal call with the hiring manager, then a third-party consultant; the hiring manager rescheduled four times, and the candidate called the experience negative ([8]) [candidate reports only].
- Likely questions [inferred from JD]: when do you write custom code, and when do you push for configuration or a product change; a customer escalates on a Friday and the Customer Success Manager is out, so walk through the first hour.
- Follow-up depth: not reported.
- A strong answer shows: judgment about build versus configure, and a calm, ordered first hour (what you check, who you tell, when you update them).

### Technical rounds (More important)
- Reported [candidate reports only]: a customer support engineer was asked AppSec, operating system and networking questions, called fair for the posting, plus Linux and security questions and how to inspect an API call in Chrome's developer tools (March 2024; [9]). An engineer, probably for a Team Lead role in Gurgaon, had problem solving in Spring Boot, system design and a project deep dive with an engineering manager (October 2024; [12]).
- Added 2026-12-23, engineering loops on AmbitionBox [candidate reports only]: deadlocks, specifically the circular wait condition, in a one-on-one round (January 2025); why microservices matter, with real cases from your own work (date not shown); a system design round after the coding test (senior engineering analyst, India) ([14]). Added 2026-12-23 (review): one engineering report had a low-level design question to code in about 30 minutes (date not shown; [14]) [candidate reports only].
- A prep site's topic list for ArmorCode engineering [prep-site retelling; it cites no sources]: what happens when you enter a URL, and how a DNS lookup works; diagnosing out-of-memory errors; slow performance in a distributed system; reversing a linked list several ways; comparing sorting algorithms; searching a large unsorted dataset; Spring JDBC against Spring JPA; database transactions under high concurrency; and SQL on keyset pagination and join fan-out ([15]).
- Likely questions [inferred from JD]:
  - Build or design an integration: pull findings from a scanner's REST API (pagination, auth, rate limits), normalize the JSON, remove duplicates, and push tickets to Jira or ServiceNow through webhooks.
  - Design a triage agent on the platform's API: how you check its output, catch made-up answers, and keep customer data out of third-party models.
  - SAST, DAST, SCA, CSPM and ASPM: what each finds and where each runs in a CI/CD pipeline. In short: SAST reads source code without running it; DAST tests a running app from outside; SCA checks open-source packages for known flaws; CSPM checks cloud account settings; ASPM gathers the findings from all of them in one place and ranks them.
- Follow-up depth: engineering loops asked for both code and design: a coding test, a system design round and a database round with the CTO ([14]) [candidate reports only]. A prep site says interviewers probe every claim down to internals (Java memory, Spring data access, transactions) and expect you to explain anything on your resume at that level ([15]) [prep-site retelling; unverified]. One support engineer called the questions fair for the posting ([9]) [candidate reports only]. No FDE or customer-facing report gives depth.
- A strong answer shows:
  - Internals for everything on your resume, in case the FDE loop borrows this habit: Kubernetes, Crossplane, REST APIs and OAuth, and LLM agents [inferred].
  - Working Python with retries and paging, tied to a pipeline you built that loads JSON from OAuth REST APIs (Stampin' Up!; [13]).
  - The CrowdStrike database of normalized CVE data as proof you can clean security findings ([13]).
  - AI judgment: human approval for risky actions and a deterministic engine for every number, as in your Proptimal agent ([13]).

### Take-home (More important)
- Reported: a task came in the last technical round (2024; [11]) [candidate reports only]. Its content is unknown, and the notes would not record it if found.
- Follow-up depth: not reported; the task's content is unknown.
- A strong answer shows: something small that works, with a few tests and a short README, and a defense of every choice.

### Panel or final round (More important)
- Reported: a round with the CEO in 2024, and a final interview with the CEO in 2026 ([11], [8]) [candidate reports only]. Engineering loops in India report a round with the CTO focused on databases ([14]), and the October 2024 Gurgaon loop ended with an onsite with a director and a senior QA manager ([12]) [candidate reports only], so a technical hire's leadership round may be with the CTO or a director [inferred].
- Likely [inferred from JD]: a workshop, enablement session or executive readout, since the posting says FDEs run them and present to CISOs ([1]); for example, explain a risk reduction result to a CISO in two minutes.
- Follow-up depth: not reported.
- A strong answer shows: results, cost and risk in a few sentences, in the 5H vocabulary below; and, for a CTO round, one practice pass on SQL and data modeling for findings data: keys that remove duplicates, joins and pagination [inferred, weak].

## Values and the behavioral round (More important)

- Values: the 5 H's: "Hungry. Humble. Hardworking. Honest. Human." The careers page glosses them: always pushing for the next achievement; results belong to the whole team; full effort so the team wins; plain, trustworthy communication; keep people's humanity central (page updated 2026-05-29; [2]). The posting repeats them ([1]).
- What the round looks for: reports mention a CEO round in both 2024 and 2026 ([8], [11]) [candidate reports only]. The posting stresses ownership ("treat a customer's outcome as your own"), working with little oversight, and judgment about AI ([1]). Bring stories that show hunger and humility together, for example shipping fast and then crediting the team [inferred from JD].
- Stories to have ready (headings from story-bank.md):
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: judgment about AI limits.
  - [Standards] Normalized CVE database at CrowdStrike: security data and the cybersecurity link.
  - [Efficiency] Support processing time at Volvo Cars: an AI result with a number.
  - [Community] Guiding the Aden/Hive open-source project: production code standards and code review.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: finding a root cause in a data pipeline.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: a platform it calls the Agentic Control Plane for Unified Exposure Management. It takes in findings from 400+ security tools, links them to business context in its Context Risk Graph, and uses Anya AI agents to prioritize, route and verify fixes. The posting claims more than 400 billion findings a year and names Visa, PayPal, Volvo Group and Johnson Controls as users (as of 2026-11-30; [1]); the May 2026 release said over 200 billion a year, so the figure grew or the wording changed ([4]). Founded 2020, headquartered in Palo Alto ([7], search summary only). Gartner Peer Insights lists 51 to 200 employees, a 4.6 rating from 84 ASPM reviews and a 2026 Customers' Choice badge ([6], search summary only). Founder and CEO: Nikhil Gupta ([3]).
- (More important) The team: the FDE is the technical embed on ArmorCode's most strategic accounts and writes production code when configuration is not enough: custom integrations with scanners, CI/CD, ticketing, cloud and data sources; automations; reporting; and AI agents such as triage assistants and remediation workflows. The FDE sits between Customer Success, Engineering and Product, next to the Customer Success Manager (who owns the relationship) and the Customer Success Engineer (who owns adoption). Success is measured by time to first value and to production, customer health and CSAT or NPS, net revenue retention and expansion, reusable integrations and playbooks, and field builds hardened into product. Remote in the US, travel up to 25%, pay not posted, posted 2026-11-30 (as of 2026-12-22; [1]). Team size: not reported.
- (More important) Recent news, 2025 and 2026:
  - 2026-03-03: $16M in new strategic funding led by Cheyenne Ventures, $81M raised in all. The release says ArmorCode "has doubled year over year" but gives no figure and does not say what doubled. A former CISO of Google Cloud and Goldman Sachs joined the board. The money is for the agentic platform, sales and channel growth in North America and EMEA, AI Exposure Management, and scaling customer success with more solution architects and AI security specialists ([3]). Corrected on 2026-12-23 (review): this said revenue doubled, which the release does not say, and named the new board member, whom this public card names only by past roles.
  - 2026-05-19: Anya Agents launched: Remediation, Zero-Day Exposure Hunting, Finding Overview and Risk Analyzer. They run inside ArmorCode or outside it through APIs and MCP servers, and customers can build custom agents. Two US patents were announced ([4]).
  - 2025-09-09: named a Leader in the IDC MarketScape: Worldwide ASPM 2025 Vendor Assessment ([5]).
  - Acquisitions or layoffs: none found (search summaries only).
- (Less important) Interview statistics: Glassdoor's overall hiring process average is 26 days, with no overall difficulty or percent-positive figure seen; one 2024 report was labeled positive and average difficulty ([8]) [candidate reports only].

## Five questions to ask (More important)

1. The March 2026 funding is partly for more solution architects and AI security specialists. How many FDEs are there today, and where does the FDE line sit next to Solutions Architects and Customer Success Engineers? [[3]]
2. Anya Agents can run outside the platform through APIs and MCP, and customers can build their own. On a typical engagement, how much FDE time goes to customer-specific agents versus integrations and reporting? [[4]]
3. The posting says field builds that several customers need become product features. What is the path for that, and what was the last field build that became one? [[1]]
4. FDE code runs against customer security data and may use AI coding tools. What review and data-handling rules apply, and which AI tools are approved? [[1]]
5. Success is measured partly by time to first value. What is today's baseline for a strategic deployment, and what usually slows it down? [[1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Forward deployed engineer](../../site/prepare.html?job=fde)

In order of importance:
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: the likely build exercise on scanner findings.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: REST APIs, JSON and webhooks are required.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: SQL is required with the APIs.
- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: triage assistants and remediation workflows are named duties.
- More important: [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: judgment about AI limits and checking outputs is required.
- More important: [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`: building customer-specific AI use cases and protecting customer data when using AI tools are named; when an LLM is the wrong tool, and what a risky use needs reviewed.
- More important: [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec`: application security is required; the common web app flaws that AppSec scanners find.
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: CI/CD pipelines and DevSecOps are named; its DevSecOps topic covers SAST, DAST and dependency scanning.
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: keeping findings and Jira or ServiceNow tickets in step.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: a task came in the last technical round in 2024, and the posting asks for tested, documented code.
- More important: [Consulting, scope, and feedback to the product team](../../site/subject.html?id=advise) `advise`: choosing between custom code, configuration and a product change, and turning field builds into product features, are named duties.
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: an informal hiring manager call came first in the March 2026 director of customer success loop ([8]); walk through one integration or agent build in depth and say why this team.
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: a CEO round is reported in 2024 and 2026.
- More important: [Talk to leaders about risk and cost](../../site/subject.html?id=risk) `risk`: executive readouts and presenting to CISOs.
- More important: [Break down a vague problem](../../site/subject.html?id=vague) `vague`: scoping in ambiguous settings with little oversight is required.
- More important: [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access`: protecting customer data in every build is a named duty.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: the posting expects AI coding tools, with every line reviewed.
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: time to first value, CSAT or NPS and net revenue retention are the success measures.
- More important: [Technical account manager rounds: accounts, reviews and presentations](../../site/subject.html?id=tam-account) `tam-account`: supporting renewals, executive readouts and customer health are named; its account at risk, business review and presentation topics fit; no reports either way.
- More important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: renewals, remediation SLAs, net revenue retention and presenting to a CISO are named ([1]); it gives ArmorCode's pitch in one sentence, the NRR and remediation SLA formulas, and how to rank flaws (KEV first, then exposed or critical systems, then CVSS), which it marks More important for ArmorCode; no reports either way.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: net revenue retention is named ([1]); it adds gross margin and why prices moved from seats to usage and outcomes in 2026. ArmorCode's own line is in `ind-sec`.
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: the posting names the 5H values; tell stories that show them.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Jira, ServiceNow and Jenkins are named and none is in your CV; it explains Jira issues, workflows and JQL, and how to answer about a tool you have not used.
- Less important: [Forward deployed interviews, round by round](../../site/subject.html?id=rounds-fde) `rounds-fde`: how FDE loops run elsewhere, since ArmorCode has no FDE report.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: ArmorCode engineering loops in India start with a coding test ([14]); none is reported for customer-facing roles, and the posting names no test.
- Less important: [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: the same engineering coding test; its platform is not named ([14]).
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: data structures and algorithms in the engineering coding test ([14], [15]); the FDE build is closer to `code-data`.
- Less important: [Locks and transactions](../../site/subject.html?id=db-locks) `db-locks`: engineering loops report a database round with the CTO ([14]), and a prep site lists transactions under high concurrency ([15]); the posting names only SQL.
- Less important: [Operating system basics](../../site/subject.html?id=os) `os`: a January 2025 engineering round asked about deadlocks and circular wait ([14]), and a 2024 support loop asked operating system questions ([9]); its guide gives the four conditions for a deadlock.
- Less important: [Pushback, changes and proof](../../site/subject.html?id=design-defend) `design-defend`: an engineering loop asked why microservices matter ([14]); it has the question on one application against microservices.
- Less important: [The browser: cookies, CORS and developer tools](../../site/subject.html?id=browser) `browser`: inspecting an API call in Chrome's developer tools was asked in a 2024 support loop.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: pay is not posted and the form did not ask; ask for the range first.
- Less important: [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`: candidates report slow or missing replies from HR, and one 2026 process ended with no formal response ([8]).

Missing from the site:
- ASPM and CSPM: what an application security posture platform does with findings from many scanners (remove duplicates, link each finding to an asset and an owner, rank by business context), and what cloud posture tools check. The `pipeline` subject's DevSecOps topic covers SAST, DAST, dependency and container scanning from GitLab's side, and `ind-sec` gives ArmorCode's pitch in one sentence; no page mentions ASPM or CSPM.
- EPSS (the chance a flaw will be exploited) and where it fits beside KEV and CVSS when ranking findings. Narrowed 2026-12-23: `ind-sec` now covers CVSS, CISA's KEV catalog with its due dates, remediation SLAs by severity, and a practice question on ranking 2,000 findings; no page mentions EPSS.

## Gaps and how to answer them (Less important)

- 7+ years in a customer-facing technical role is missing: 4+ years in all, solution engineer for a client since October 2024 ([13]). The form asks it as a required Yes or No question: give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git). Do not stretch the years. Answer it once, plainly, then move to what you have built.
- AppSec and vulnerability management are partial: at CrowdStrike you built a Llama threat classifier and a BigQuery database of normalized CVE data, but you have not run SAST, DAST or SCA scanners ([13]). Learn the terms and say where your work stops.
- Jira, ServiceNow, Jenkins and scanners are partial: GitHub Actions, Azure, AWS, GCP, Kubernetes and Terraform are in the CV; the named tools are not ([13]). Say so, and show how their APIs look like the ones you have used.
- Cybersecurity domain is partial: a data science internship at CrowdStrike, August 2023 to May 2024 ([13]).
- Security certifications are missing (a nice-to-have): none ([13]). Say so without apology.
- Pay is not posted and the form did not ask ([13]): ask for the range.
- Travel up to 25% ([1]): the form asks about it. Give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git), and keep it the same in every round.

## Sources (Can skip)

1. ArmorCode on Greenhouse, "Forward Deployed Engineer (US)", https://job-boards.greenhouse.io/armorcode/jobs/5312352007, posted 2026-11-30, fetched 2026-12-22 (saved copy: career-data/jds/140-2026-12-22_armorcode_forward-deployed-engineer.md). Employer page.
2. ArmorCode, careers page, https://www.armorcode.com/careers.md, updated 2026-05-29, read 2026-12-23 and read again in full in a second search the same day (nothing on the hiring process, rounds, tests or preparation, and no FAQ). Employer page.
3. ArmorCode, "ArmorCode Doubles Growth, Boosts AI Security Governance with New Funding and Board Appointment", https://www.armorcode.com/news/armorcode-doubles-growth-new-funding-and-board-appointment, 2026-03-03, read 2026-12-23. Employer release.
4. ArmorCode, "ArmorCode Launches Anya Agents and New Patents ...", https://www.armorcode.com/news/introducing-anya-agents, 2026-05-19, read 2026-12-23. Employer release.
5. ArmorCode, "ArmorCode Named a Leader in IDC MarketScape for ASPM", https://armorcode.com/news/idc-marketscape-aspm-2025-vendor-assessment, 2025-09-09, seen 2026-12-23 as a search summary and read in the review the same day (the IDC MarketScape: Worldwide ASPM 2025 Vendor Assessment, IDC document US53001925). Employer release.
6. Gartner Peer Insights, ArmorCode in ASPM tools, https://www.gartner.com/reviews/market/application-security-posture-management-aspm-tools/vendor/armorcode, undated, seen 2026-12-23 as a search summary only. Aggregator.
7. CB Insights, ArmorCode profile, https://www.cbinsights.com/company/armorcode, undated, seen 2026-12-23 as a search summary only. Aggregator.
8. Glassdoor, "ArmorCode Interview Questions", https://www.glassdoor.ca/Interview/ArmorCode-Interview-Questions-E6836558.htm, seen 2026-12-23 as search summaries only (sign-in wall); a second search the same day named the Team Lead role behind the 3-month process; in a review search that day one summary dated the director of customer success report May 2026 rather than March 2026. Candidate reports (including the March 2026 director of customer success report and the overall figures).
9. Glassdoor, "ArmorCode Customer Support Engineer II Interview Questions", https://www.glassdoor.ca/Interview/ArmorCode-Customer-Support-Engineer-II-Interview-Questions-EI_IE6836558.0,9_KO10,38.htm, seen 2026-12-23 as a search summary only. Candidate report (March 2024).
10. Glassdoor, "ArmorCode Senior Security Engineer Interview Questions", https://www.glassdoor.ca/Interview/ArmorCode-Senior-Security-Engineer-Interview-Questions-EI_IE6836558.0,9_KO10,34.htm, seen 2026-12-23 as a search summary only. Candidate report (May 2024).
11. Glassdoor, review RVW87127176, https://www.glassdoor.com/Interview/ArmorCode-Interview-E6836558-RVW87127176.htm, seen 2026-12-23 as a search summary only. Candidate report (2024).
12. Glassdoor, review RVW103824282, https://www.glassdoor.co.nz/Interview/ArmorCode-Interview-E6836558-RVW103824282.htm, seen 2026-12-23 as a search summary only; a review search the same day showed it as a Gurgaon loop that came through a recruiter, took about 3 months, had a project discussion with an engineering manager and a final onsite with a director and a senior QA manager, and ended with no offer and a negative experience (probably the Team Lead report in [8]). Candidate report (October 2024).
13. Evaluation report 140, https://github.com/austin931114/job-search/blob/main/career-data/reports/140-armorcode-2026-12-22.md, 2026-12-22. Local file.
14. AmbitionBox, ArmorCode interview questions, https://ambitionbox.com/interviews/armorcode-interview-questions and https://ambitionbox.com/interviews/armorcode-interview-questions/sde, undated (one question dated January 2025), HTTP 403, seen 2026-12-23 as a search summary only; the summary did not say which report each question came from. A review search the same day showed simple to medium LeetCode problems first, then a system design round, then a CTO round around databases, and a low-level design question coded in about 30 minutes in one report. Candidate reports (engineering roles, India).
15. PracHub, "ArmorCode Software Engineer Interview Questions Guide 2026", https://prachub.com/interview-guide/armorcode-software-engineer-interview-questions-guide-2026, updated 2026-10-02, read in full 2026-12-23. Prep site; cites no candidate reports or official page, and labels its round formats unconfirmed.
16. ArmorCode customer-facing postings, dates not shown, seen 2026-12-23 as search summaries only: Customer Success Engineer on Built In, https://builtin.com/job/customer-success-engineer/2552437, and on Seedtable, https://seedtable.com/jobs/245329; Solutions Architect, Customer Success, on Built In, https://builtin.com/job/solutions-architect-customer-success/7835963 and https://builtin.com/job/solutions-architect/4686180; and Greenhouse, https://job-boards.greenhouse.io/armorcode/jobs/4979653007, https://job-boards.greenhouse.io/armorcode/jobs/4952258007 and https://job-boards.greenhouse.io/armorcode/jobs/4704814007. On 2026-12-23 the three Greenhouse jobs returned HTTP 404 from Greenhouse's job API and the Built In Customer Success Engineer page returned HTTP 404, so those postings are closed; the 6 or more years figure came from the postings in this entry. Employer postings, some through job boards.
17. ArmorCode on Greenhouse, "Customer Success Engineer - CSE / Sr. CSE (US)", https://job-boards.greenhouse.io/armorcode/jobs/5302528007, remote, first published 2026-11-19, updated 2026-12-14, read 2026-12-23 through Greenhouse's job API (asks 7 or more years in a technical customer-facing role with a cybersecurity background). Employer page.

Glassdoor summaries did not always tie a claim to one review address, so a cited Glassdoor address may be one of several pages that carried the same snippet.

Mandarin sources: on 2026-12-23 one search with Chinese interview terms, aimed at Zhihu and Xiaohongshu and shared with Alarm.com and Appspace, returned no ArmorCode post from any site. 1point3acres was not searched by site for ArmorCode. Most reports found come from India, so Mandarin posts may simply be rare [inferred]. None found is a fact about this search, not proof that no post exists.
