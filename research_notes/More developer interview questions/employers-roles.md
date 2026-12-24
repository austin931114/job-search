# Employers and less covered developer roles: interview reports

Collected 2026-12-23. Data: `employers-roles.jsonl` (95 reports, 87 with at least one question or task, 252 question rows).

How much to trust the rows:
- 31 rows are `read: snippet` from Glassdoor, which refused page reading. The search tool returns a summary across several pages, so the match between a question and the exact listing address is my inference from the page title. Treat these as weak.
- Rows from one FastPrep listing page share its address, told apart by `#01`, `#02` and so on (the entry number on the page). FastPrep is a prep company that retells candidates' posts. The Coinbase row from it is second-hand.
- interviewexperiences.in dates are posting dates. GeeksforGeeks dates are mostly "last updated" dates, so the interview may be older.
- Many GeeksforGeeks rows are campus hiring in India, not US mid level.

## 1. Which rounds do these employers use

### Takeaway
The usual path is a recruiter call, a test or coding screen, then coding, design and a manager or behavioral round. Capital One has a distinct "Power Day" with a case round, and in late 2026 an AI-assisted coding round. Several others add a take-home or an object design round.

### Cited Findings
- Capital One: system design, case, behavioral and an AI coding round with Claude, one hour each, for a level 4 full stack candidate (entry 11) — [FastPrep](https://www.fastprep.io/experience/capital-one-tip-agentic-coding-round-2026-16-experiences-3wxmoy0xvf)
- Capital One: the older form was a CodeSignal test, then banking system coding, a design, a case on software testing and a behavioral round (Sept 2024 interview) — [FastPrep](https://www.fastprep.io/experience/capital-one-interviews-2025-4a3rofj1r8)
- Workday: hiring manager screen, then a debugging round with failing backend tests; a second stage with product manager, system design and director rounds — [FastPrep](https://www.fastprep.io/experience/2026-workday-experienced-sde-ii-hiring-manager-phone-screen-1-experience-2c06nmh2n4)
- Workday India: object design and architecture rounds beside coding — [report](https://interviewexperiences.in/experience/workday/workday-sde-2sr-assoc-sde-offer-chennai-2025), [report](https://interviewexperiences.in/experience/workday/sr-associate-software-development-engineer-workday-rejected)
- Twilio L3: hiring manager, coding plus machine coding (write a small working program), DSA, high level design — [report](https://interviewexperiences.in/experience/twilio/twilio-software-engineer-l3-reject)
- Coinbase: a logic test and a CodeSignal test, behavioral, a coding round and a domain (API) round — [report](https://interviewexperiences.in/experience/coinbase/coinbase-ic4-india-offer)
- Cvent in Tysons Corner (interns): recruiter call, technical, behavioral — [FastPrep](https://www.fastprep.io/experience/cvent-swe-intern-interviews-9-experiences-62c97hwvoo)
- Zapier: recruiter, hiring manager, 2.5 hour timed take-home, review of it, director — [Glassdoor](https://www.glassdoor.com/Interview/Zapier-Senior-Software-Engineer-Interview-Questions-EI_IE1196705.0,6_KO7,31.htm) (snippet)
- Ad Hoc: recruiter call, homework, then a team discussion — [Glassdoor](https://www.glassdoor.com/Interview/Ad-Hoc-DC-Software-Engineer-Interview-Questions-EI_IE1508438.0,9_KO10,27.htm) (snippet)

### Inferences
- For government contractors (Booz, Leidos, SAIC, CGI, MITRE, Guidehouse, Accenture Federal) the reports show mostly fundamentals and resume talk, little hard coding. All of this is snippet-level.

### Gaps
- No dated 2024 or later question found for: Axiom, ID.me, Interos, Deloitte (US), GDIT, Nava, Oddball, MuleSoft, Plaid (one round only, no task), Navy Federal. These have no rows or only a round. Most got one search or none of their own, so this is not proof that nothing exists.
- Zendesk, HubSpot and Zapier gave very little on actual questions.

## 2. Which coding tasks and knowledge questions repeat

### Takeaway
Coding stays at easy and medium: hash maps, class design (bank system, LRU cache), strings, two pointers and stacks. Knowledge questions lean on SQL first, then Java or Python basics.

### Cited Findings
- Bank system or money transfer design and code at Capital One, several reports — [FastPrep 2025](https://www.fastprep.io/experience/capital-one-interviews-2025-4a3rofj1r8), [FastPrep 2026](https://www.fastprep.io/experience/capital-one-interviews-2026-62ntdyeqrj)
- LRU cache: Planview, and Twilio (snippet) — [report](https://interviewexperiences.in/experience/planview/planview-interview-experience-full-stack-python-developer), [Glassdoor](https://www.glassdoor.co.in/Interview/Twilio-Software-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,24.htm)
- SQL joins, GROUP BY and HAVING, second or maximum salary — [Volvo Cars](https://interviewexperiences.in/experience/volvo-cars/volvo-cars-full-stack-developer-interview-experience), [Truemeds](https://interviewexperiences.in/experience/truemeds/truemeds-sde-2-backend-mumbai-interview-experience), [Quadrant](https://www.geeksforgeeks.org/interview-experiences/quadrant-interview-experience-for-software-engineer/), [Lumen](https://www.geeksforgeeks.org/interview-experiences/lumen-technologiescenturylink-inc-interview-experience-on-campus/)
- "What happens when you type a URL": Cvent, Fynd, Workday — [Cvent](https://www.geeksforgeeks.org/interview-experiences/cvent-interview-experience-set-1-on-campus-for-sde/), [Fynd](https://www.geeksforgeeks.org/fynd-interview-experience-for-junior-python-engineer-1-years-experienced/), [Workday](https://www.fastprep.io/experience/2026-workday-experienced-sde-ii-hiring-manager-phone-screen-1-experience-2c06nmh2n4)
- Python and Django roles: list versus tuple, shallow versus deep copy, decorators, Django architecture and middleware, ORM — [DeHaat](https://www.geeksforgeeks.org/interview-experiences/dehaat-interview-experience-for-backend-developer/), [Fynd](https://www.geeksforgeeks.org/fynd-interview-experience-for-junior-python-engineer-1-years-experienced/), [Publicis Sapient](https://www.geeksforgeeks.org/interview-experiences/publicis-sapient-interview-experience-on-campus-associate-software-developer-engineer-l1/)

### Inferences
- A short SQL set (joins, grouping, second highest, pagination) plus one class design exercise covers much of what repeats.

### Gaps
- Online test tasks were left out on purpose; only kind, length and topics are recorded.

## 3. What integration, API and automation roles ask that general software roles do not

### Takeaway
Evidence is thin. What appears: build or design an endpoint, pagination, HTTP methods, REST versus SOAP, and work on the employer's own platform. No firsthand webhook question from an integration role was found.

### Cited Findings
- Coinbase domain round: design and code a transaction search API with filter operators, then add cursor pagination — [report](https://interviewexperiences.in/experience/coinbase/coinbase-ic4-india-offer)
- Twilio peer coding: REST API to store, update, delete and query stock prices — [report](https://interviewexperiences.in/experience/twilio/twilio-peer-coding-round)
- Associate integration engineer: HTTP methods, REST versus SOAP, SQL injection, hashing versus encryption — [Glassdoor](https://www.glassdoor.com/Interview/Sumerge-Associate-Integration-Engineer-Interview-Questions-EI_IE693032.0,7_KO8,38.htm) (snippet)
- Workato solutions consultant: take-home on APIs and integration tasks on the platform; how to apply a function to a field in a recipe — [Glassdoor](https://www.glassdoor.co.in/Interview/Workato-Solutions-Consultant-Interview-Questions-EI_IE1333040.0,7_KO8,28.htm) (snippet)

### Gaps
- No usable report for "automation engineer who writes Python" or "associate AI software engineer": searches returned only question lists.
- MuleSoft DataWeave tasks show up only in 2022 to 2023 or unattributable results, so no rows.

## 4. Which coding questions appear in support and solutions interviews

### Takeaway
Small programs (palindrome, factorial), basic SQL, HTTP and login troubleshooting. Much less algorithm work than developer loops.

### Cited Findings
- Salesforce Java support engineer: palindrome, factorial without recursion, joins, normalization, DELETE versus TRUNCATE, customer role play. Already held by another collector, so no row here — [GeeksforGeeks](https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-java-support-engineer/)
- Okta technical support: customer login problem, DNS, SAML and OAuth, REST and SOAP experience — [Glassdoor](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) (snippet)
- Zendesk technical support: API development take-home, troubleshooting, HTTP versus HTTPS — [Glassdoor](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) (snippet)
- Twilio technical support: a take-home test, networking protocols, APIs, SQL — [Glassdoor](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) (snippet)

### Gaps
- No report with a log-reading task, and none for implementation engineer or customer engineer.

## Sites that refused

| Site | What I tried | What happened |
|---|---|---|
| Glassdoor | one review page with WebFetch | 403; used search results only after that |
| Medium | two Twilio posts | 403 |
| leetcode.com | one Workday discuss post | 403 |
| interviewquery.com | one experience page | 429 |
| techprep.app | one experience page | 429 |
| AmbitionBox | one Lumen page | 403 |
| 1point3acres | two threads | details behind a login; no rows from them |
| Reddit | one domain-filtered search | the search tool cannot reach it |

enginebogie.com pages returned only a title, so no rows from them.
