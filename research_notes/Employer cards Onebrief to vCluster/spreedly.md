# Spreedly, Support Engineer (tracker #56): interview research notes

Researched 2026-12-23 for the card `spreedly-support-engineer.md`. The role: Support Engineer, Technical Support department, Remote USA (not open to people living in New York), pay not posted, posted 2026-12-15, applied 2026-12-22 ([report 056](../../career-data/reports/056-spreedly-2026-12-21.md), [JD summary](../../career-data/jds/056-2026-12-21_spreedly_support-engineer.md)).

Limits of this run: the web search budget shared by all researchers ran out partway through, so Reddit, Indeed, 1point3acres and the payments support archetype at Stripe, Adyen, Checkout.com, Braintree and Primer were not searched. Glassdoor (.com.au and .ie) and Comparably returned HTTP 403; PitchBook, support.spreedly.com and the Wayback Machine were rate-limited. Every Glassdoor fact below comes from search result text, not from an opened page.

## 1. Interview steps, number of rounds and time to offer

### Takeaway
No candidate report for Spreedly's Support Engineer loop exists in what I found. Best picture, from Spreedly's own older careers text and 2025 reports for other roles: an introductory recruiter call, then a work sample (take-home), then interviews (a hiring manager with an engineer, a culture-fit talk, a final hour with a director), then reference and background checks. About 4 to 5 conversations plus a work sample; the one 2025 report that gives a length says 2 weeks.

### Cited Findings
- Spreedly's live careers page ("Why Spreedly?") shows values, benefits and open roles, and describes no interview steps (as of 2026-12-23). [Spreedly careers page](https://www.spreedly.com/jobs)
- Search engine text from an older version of the same careers page, no longer visible on the live page, said: "Following our introductory call and assuming there's mutual agreement on moving forward, we will ask you to complete a work sample." Interviews came next, then a reference check and a background check before an offer (indexed date unknown; checked 2026-12-23). [Spreedly careers page, search text](https://spreedly.com/jobs)
- The Support Engineer posting has no interview paragraph. It says "finalist candidates must complete a successful background and reference check" (as of 2026-12-15, the posting date; apply before 2027-01-15). [Jobicy copy of the posting](https://jobicy.com/jobs/155268-support-engineer-2)
- The Wellfound copy of the posting has no interview paragraph either (as of 2026-12-23). [Wellfound copy of the posting](https://wellfound.com/jobs/5194800-support-engineer)
- Application quirk: the Rippling form asked no salary or "why" question, and it offers a Spreedly AI review of the application (as of 2026-12-22). [Report 056](../../career-data/reports/056-spreedly-2026-12-21.md)
- A 2025 Glassdoor report: applied online, the process took 2 weeks, interviewed in Durham, NC in July 2025; the recruiter was "timely, prompt and asked good questions" [candidate reports only] (as of 2025-07; search text only, page returned HTTP 403). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- A 2025 Glassdoor step list: a recruiter call, then an hour with a manager and an engineer, then a take-home coding assignment with a few days to do it, then a culture-fit interview, then a final hour with a director and another engineer. Two of three search summaries tie it to an April 2025 Senior Quality Engineer report (offer declined, positive experience, average difficulty); one ties it to the July 2025 report [candidate reports only] (as of 2025-04-16; search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Not re-read: a Glassdoor Technical Support review dated 2020-07-17, read on its page before 2026-12-23 and shown by no search summary, describes a quick introductory call, then a challenge of up to about 10 hours, then a rejection by email with no feedback [candidate reports only]. [Glassdoor interviews, page 4](https://www.glassdoor.co.uk/Interview/Spreedly-Interview-Questions-E1362343_P4.htm)
- 2023 Glassdoor reports: one second round was four interviewers back to back; another candidate felt "strung along for weeks" [candidate reports only] (as of 2023; search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Blind, Data Analyst: a behavioral interview, then a second interview "more technical but mostly behavioral", then a take-home the hiring manager said would follow; the thread has no replies [candidate reports only] (as of 2023-07-30). [Blind thread](https://www.teamblind.com/post/interview-with-company-called-spreedly-any-insights-1p2bbqe5)
- Blind: a candidate contacted by a Spreedly recruiter asked about the process; the replies describe no stages (as of 2023-11-19). [Blind thread](https://www.teamblind.com/post/anyone-work-spreedly-interview-help-qlcstycd)
- An older employer-written work sample brief for an engineering role: a multi-hour take-home in Ruby that adds a small piece of payments integration code, open book, with a simulated outside contact for questions, handed in privately, graded blind against a fixed checklist, and each grade confirmed by a second technical reviewer. Search text puts it at roughly 4 to 8 hours (older source, last active 2022-05-20; it shows how Spreedly grades work samples, not what the support exercise is). Link withheld: the brief sits on a personal account, and the exercise may still be in use. Card writer: describe it in these general words only.

### Inferences
- Likely order for this role: (1) introductory or recruiter call; (2) work sample; (3) hiring manager, perhaps with a senior support engineer or an engineer; (4) culture or values interview; (5) final hour with a director, probably the support leader; then references and a background check.
- For a support role the work sample is more likely a written investigation or escalation, or an API or SDK problem to reproduce and explain, than a coding project, because those are the JD's duties. Not confirmed.
- No online test platform (CodeSignal, HackerRank or similar) appears in any report found for any Spreedly role. For the support role there are no reports either way, so ask the recruiter.
- Time to offer: plan for 2 to 4 weeks; 2023 reports show it can drag.

### Gaps
- The support work sample: format, length, and whether it is code or writing.
- Whether a live troubleshooting or live coding round exists for support.
- Time to offer for support specifically.
- Search text says a recent Spreedly posting promises "blindly graded work samples, structured interviews, and diversity awareness training" to reduce bias. I could not tie it to a posting I could open, so it is unverified.

## 2. What each round tests

### Takeaway
Intel for the exact role is sparse: 0 Support Engineer reports. The JD is clear about the work: about 60% complex tickets for top-tier accounts; reading source code, logs, and API and SDK behavior; reproducing in a test environment; writing the escalation; helping run incidents; coaching teammates. Expect the rounds to test those, plus "What do you know about Spreedly?" and payments basics.

### Cited Findings
- Duties: own complex investigations, mainly for top-tier accounts, by reading source code, analyzing logs and inspecting API and SDK behavior; reproduce customer issues in test environments before escalating; write escalations that explain the problem, where it occurs and possible fixes, with engineering making the final decisions; be the troubleshooting expert for the Checkout SDK; help manage incidents and keep customers informed; spot recurring patterns, lead retrospectives and improve documentation; coach teammates; lead cross-functional projects; about 60% of the time on complex tickets (as of 2026-12-15). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer); [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)
- Requirements: a software development foundation (from work, coding education or another hands-on path); troubleshooting SDKs and APIs, including how integrations behave in web environments; customer-facing technical communication during long investigations; coaching and leading without formal authority; independent problem solving and project ownership. Payments experience is "strongly preferred", but candidates without it may be considered if they show strong technical depth and learning ability. Nice to have: Ruby on Rails; React, Android or iOS SDKs; support processes, tooling or applied AI in support; Zendesk, Jira or similar; Spanish (as of 2026-12-15). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer); [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)
- Team shape: an international support team serves customers, partners, prospects and colleagues. Tier 1 provides round-the-clock support, Tier 2 handles deeper technical investigations, and this role adds engineering depth and lays groundwork for a possible Tier 3 function that needs leadership approval (as of 2026-12-23). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer)
- Nearby roles: Account Manager candidates were asked "What do you know about Spreedly?" (October 2024 and July 2025). One candidate (role and date not shown) called about a dozen questions that needed in-depth product knowledge unreasonable. Other reports describe standard background, experience and motivation questions and a mostly conversational interview [candidate reports only] (search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- The support archetype, from this repository's own count of 15 support interview accounts at 7 companies (mostly India, 2020 to 2024): a round about the person in 14, networking in 11, the resume in 10, Linux in 10, a troubleshooting scenario in 8, databases or SQL in 6, a small coding task in 4, the interviewer playing the customer in 4 (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)
- Spreedly's docs show the tools a support engineer works with: a transaction transcript endpoint that shows the exchange with the outside service in readable text, an events API, gateway error code mapping, a test data guide, Spreedly's IP addresses, and signed requests. Calls use an environment key with an access secret (as of 2026-12-23). [Spreedly developer docs](https://developer.spreedly.com/)

### Inferences
Round by round. Every likely question here is [inferred from JD] unless marked otherwise.
- **Recruiter or introductory call** (`recruiter-screen`): why support, why payments, why Spreedly; location check (not New York); "What do you know about Spreedly?" (asked in 2024 and 2025 Account Manager reports [candidate reports only]). A good answer names the open payments platform, 140+ gateways, the vault, Composer 2.0, the Checkout SDKs and agentic commerce (section 3).
- **Work sample** (`peer-tech`): likely a written investigation or escalation from logs, a transcript or code, or an SDK problem to reproduce. Graded on evidence, a clear cause, and next steps.
- **Hiring manager with an engineer** (`hiring-manager`, `peer-tech`): walk through a hard bug from symptom to root cause; how you reproduce before you escalate; what a good escalation contains; reading HTTP status codes, request IDs and retries; a payments case such as "authorizations dropped on one gateway" or "the card form works in test but not in production".
- **Culture fit** (`panel-mixed`): the six values (section 4); coaching without authority; a time you disagreed.
- **Final with a director** (`hiring-manager`): owning a project from problem to rollout (retrospectives, documentation, the possible Tier 3); AI in support; a top-tier customer during an incident.
- **The candidate's angle** (from report 056): the lost-rows fix (40 rows to all 301) as a reproduce-then-fix story; the GPT classifier that cut support processing time 90% and the LangGraph support chatbot for "applied AI in support"; technical lead of 4 engineers and open-source pull request reviews for coaching without authority.

### Gaps
- Whether a live debugging or coding round exists for support, and whether Ruby code is read in it.
- The payments support archetype at Stripe, Adyen, Checkout.com, Braintree and Primer was not researched (search budget ran out).

## 3. Product knowledge the rounds expect

### Takeaway
Know the one-line pitch and five parts: the vault (PCI DSS Level 1 tokenization, network tokens, account updater), connectivity (140+ gateways by Spreedly's February 2026 count), Composer 2.0 (no-code routing, fraud and 3DS rules, built on the Dodgeball acquisition), the Checkout SDKs that replace the iFrame and Express, and 3DS2. Then the card lifecycle: authorize, capture, purchase, void, credit (refund), verify, and the three ways a payment fails.

### Cited Findings
- What it sells: a payment orchestration platform that connects businesses to different payment gateways, and a payments vault that stores and protects sensitive credentials; based in Durham, N.C., nearly two decades in payments (as of 2026-10-21). [CFO Dive](https://www.cfodive.com/news/spreedly-names-team-cymru-alum-cfo-ai-cyber/833645/)
- Scale: connectivity to 140+ payment gateways and 40+ payment methods; more than 400 customers in over 100 countries; over $60 billion in gross merchandise value. Named customers: BMW, CLEAR, HBO Max, Hopper, Lemonade, Getty, Warner, The New York Times and Priceline (as of 2026-02-23). [Spreedly and Paysafe release](https://www.spreedly.com/blog/paysafe-unveils-strategic-partnership-spreedly)
- The count differs by page: the Spring 2026 release says "120+ integrations" for Composer 2.0 and "120+ gateways" for Checkout Phase 2 (as of 2026-04-01) [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026); the standalone vault release says credentials work across more than 100 payment providers (as of 2026-07-15) [Standalone vault release](https://www.spreedly.com/blog/spreedly-launches-standalone-payment-vault).
- Security and compliance: "Spreedly is Level 1 PCI compliant"; SOC 2 Type 2 passed "with no exceptions"; the 3DS2 solution is "EMVCo certified including our iOS and Android SDKs"; a "vendor neutral Network Token Provider" certified with Visa and Mastercard; hosted on AWS across multiple availability zones and regions; "at least 99.9% uptime" for orchestration; TLS 1.2 required for the core API; each vault record encrypted with AES-256 under its own key, each key protected by RSA-2048; customer-impacting incidents and post-mortems posted at status.spreedly.com (as of 2026-12-23). [Spreedly security page](https://www.spreedly.com/security)
- Docs map. Ways to collect a card: Checkout SDKs for Web, Android, iOS and React Native, the iFrame, Spreedly Express, and the Direct API. Advanced Vault: account updater (lifecycle management), network tokenization, BIN metadata; import and export, third-party vaulting, fingerprints, redaction, stored credentials. Connect: marketplace, supported payment methods (Apple Pay, Google Pay, PayPal, Stripe APM, ACH, Click to Pay, Paze), payment method distribution (receivers), transaction sync, AFT. Protect: 3DS2 Global and gateway-specific 3DS. Optimize: transaction routing, Recover, gateway error code mapping. API v1 endpoints: authorize, capture, purchase, credit, void, verify, payment methods, transactions, gateways, environments, receivers, certificates, events, sub-merchants, network tokenization, protection, SCA. There is also an MCP and LLM integration guide (as of 2026-12-23). [Spreedly developer docs](https://developer.spreedly.com/)
- Spring 2026 release: Composer 2.0, a no-code orchestration platform that joins Dodgeball's logic engine to Spreedly's connectivity, with a drag-and-drop workflow builder, smart routing, automated 3DS and retry logic, stated as PCI Level 1; Checkout SDKs ("Checkout Phase 2"): headless fields, plugins and SDKs with full parity with the legacy iFrame, plus ACH, major wallets and Click to Pay, and legacy iFrame and Express customers move over step by step; Spreedly AI Analytics, a conversational analytics layer with anomaly detection and root cause analysis (as of 2026-04-01). [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026)
- Standalone vault: merchants can adopt the vault without the full orchestration platform and add more later without re-vaulting; Level 1 tokenization keeps raw card data out of merchant systems; network tokenization and account updater are built in. CEO Justin Benson and the CTO are quoted (as of 2026-07-15). [Standalone vault release](https://www.spreedly.com/blog/spreedly-launches-standalone-payment-vault)
- Dodgeball, a fraud orchestration company, was acquired; the deal closed in September 2025 (as of 2026-01-27). [Record growth release](https://www.spreedly.com/blog/spreedly-announces-record-growth). Search text adds: founded 2021 in San Francisco, terms not disclosed, Dodgeball customers keep service and gain Spreedly's global support (as of 2025-09; search text only). [PYMNTS](https://www.pymnts.com/acquisitions/2025/spreedly-acquires-dodgeball-bolster-fraud-prevention/)
- Agentic commerce: the CEO said Spreedly "began processing agentic commerce transactions on behalf of our customers in Q4 2025" (as of 2026-01-27). [Record growth release](https://www.spreedly.com/blog/spreedly-announces-record-growth). Spreedly says its infrastructure reaches most payment flows where an AI agent appears today, including connections for OpenAI's ChatGPT and Google's Gemini (a company claim, as of 2026-10-21). [CFO Dive](https://www.cfodive.com/news/spreedly-names-team-cymru-alum-cfo-ai-cyber/833645/)
- Card basics: an authorization holds the amount on the card and a capture collects it later. An online card authorization usually lasts 7 days (Visa merchant-initiated about 5). If it expires uncaptured, the funds are released and the payment is canceled. A partial capture releases the rest. An uncaptured authorization is canceled, not refunded (as of 2026-12-23). [Stripe docs: place a hold](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method)
- Payments fail in three ways that need different responses: issuer declines, blocked payments and invalid API calls. Decline codes, network decline codes and API error codes are separate lists (as of 2026-12-23). [Stripe docs: declines](https://docs.stripe.com/declines)

### Inferences
- One-line glossary for the card: **vault** keeps card data so the merchant stays out of most PCI scope; **payment method token** stands in for the stored card; **gateway** is the processor connection a transaction runs through; **receiver** (payment method distribution) sends stored card data on to a third-party API that is not a gateway (read from the docs' naming, not a definition I read); **network token** is a card network's substitute for the card number, which with account updater keeps stored cards current (the vault release says it improves authorization rates); **3DS2** checks the cardholder with the issuer before authorization; **purchase** is authorize and capture in one call; **verify** checks a card without charging it.
- A troubleshooting answer for Spreedly should start from the transaction token and its transcript, the gateway response and Spreedly's mapped error code, and test versus production environment; for a Checkout SDK problem, add the SDK version, the browser console and network tab, and the platform (Web, iOS, Android, React Native).
- Reading a few public post-mortems on status.spreedly.com before the interview shows how Spreedly writes about incidents (a study tip, not a sourced claim).

### Gaps
- What Recover does exactly, and how Express differs from the iFrame: not read.
- Whether the Checkout SDKs are generally available on every platform.
- Whether "PCI DSS Level 1" means a service provider validated at Level 1 (the usual meaning) is stated on a page I read: the security page says only "Level 1 PCI compliant".

## 4. Values and the behavioral round

### Takeaway
Spreedly lists six values on its careers page (checked 2026-12-23): Courageous Collaboration, Self-driven Leadership, Simplicity, Empathy & Mutual Respect, Culture of Transparency, and Diversity and Inclusivity. A 2025 report names a separate culture-fit interview; nothing says how it is scored.

### Cited Findings
- Exact value names and Spreedly's words (as of 2026-12-23). [Spreedly careers page](https://www.spreedly.com/jobs)
  - "Courageous Collaboration": "We share knowledge, push each other's ideas, delegate decisions to the right mind for the job".
  - "Self-driven Leadership": "Our team is made up of self-starters who believe in our shared vision and never accept the status quo."
  - "Simplicity": "From product design to process changes, we're all about simplifying complexity".
  - "Empathy & Mutual Respect": "We lead with empathy and mutual respect, listening first, practicing gratitude, and moving with patience and curiosity."
  - "Culture of Transparency": "Openness, communication, and accountability are our rules of engagement and the basis of a culture of trust."
  - "Diversity and Inclusivity": "The foundation of everything we do."
- The same page says Spreedly is "always looking to engage with people who have experience in payments or fintech", and mentions a "hybrid work environment" and a "Remote-friendly, flexible work environment*" (the asterisk is not explained) (as of 2026-12-23). [Spreedly careers page](https://www.spreedly.com/jobs)
- A 2025 report lists a "culture fit interview" between the take-home and the final round [candidate reports only] (as of 2025; search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Employee sentiment: Comparably shows a culture score of 3.2 out of 5 (date not shown; search text only) [Comparably](https://www.comparably.com/companies/spreedly/mission). A 2025 Glassdoor employee review by an Account Executive says the culture is "starting to show signs of cracking", citing layoffs from 2022 continuing on and off into 2024, while praising "many great people" (as of 2025; search text only) [Glassdoor employee review](https://www.glassdoor.ca/Reviews/Employee-Review-Spreedly-E1362343-RVW95662575.htm).

### Inferences
- Map one story to each value: Courageous Collaboration, pushing back on an engineer or a customer with evidence; Self-driven Leadership, owning a fix nobody assigned (the JD's "coach and lead without formal authority"); Simplicity, making a complex process simpler (the 90% support processing cut); Empathy & Mutual Respect, a frustrated customer during a long investigation; Culture of Transparency, giving bad news early or owning a mistake; Diversity and Inclusivity, working across teams and languages (English and Mandarin).
- Built In's Spreedly culture pages are AI-generated summaries that Spreedly did not review (search text), so they should not be used for values.

### Gaps
- What the culture-fit interview asks and who runs it.
- When the value list was last changed; the page shows no date.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
A private, growing payments infrastructure company in downtown Durham, NC, led by CEO Justin Benson. 2025 to 2026: record growth reported, the Dodgeball acquisition (September 2025), agentic commerce transactions from Q4 2025, Paysafe and Kushki partnerships, Composer 2.0 and Checkout SDKs (April 2026), a standalone vault (July 2026), and a new CFO (October 2026). No 2025 or 2026 layoffs found. Support sits in a tiered international team; the President's 2024 remit included support.

### Cited Findings
- Headquarters in downtown Durham, North Carolina; over $50 billion in annual transaction volume and hundreds of customers at the time (older source, 2024-03-05; the headquarters is still Durham per the 2026 careers page and CFO Dive). (PR Newswire release of 2024-03-05 on the new President; not linked, because its address names the person)
- A new President took over marketing, sales, partnerships, customer success and support, coming from Lightspeed Commerce (as of 2024-03-05; not confirmed for 2026). (PR Newswire release of 2024-03-05 on the new President; not linked, because its address names the person)
- A managing director of Spectrum Equity sits on Spreedly's board (as of 2024-03-05). (PR Newswire release of 2024-03-05 on the new President; not linked, because its address names the person)
- Record growth release: new business bookings doubled in the second half of 2025; the enterprise segment grew 54% year over year in Q3 2025; vault active cards grew nearly 50% year over year; gross merchant volume expected above $60 billion in 2025, up from $50 billion in 2024; about a third of new business came from partnerships; Europe and LATAM grew fastest; Adidas was named a new enterprise customer; 2025 partners included Visa, EBANX, Trustly and Checkout.com; the first net-new enterprise fraud orchestration customer was expected in Q1 2026; the CEO said Spreedly will keep investing in its people in 2026 (as of 2026-01-27). [Record growth release](https://www.spreedly.com/blog/spreedly-announces-record-growth)
- Paysafe was integrated as an acquirer for online credit and debit card processing in Europe, North America and other markets, with wallets and paysafecard planned later; already live for several online trading brokers and financial services companies (as of 2026-02-23). [Spreedly and Paysafe release](https://www.spreedly.com/blog/paysafe-unveils-strategic-partnership-spreedly)
- A March 2026 partnership with Kushki brings payments to Latin America (as of 2026-10-21). [CFO Dive](https://www.cfodive.com/news/spreedly-names-team-cymru-alum-cfo-ai-cyber/833645/)
- A new CFO was named, after six years as CFO of the cybersecurity firm Team Cymru, succeeding the CFO in place since June 2022 (as of 2026-10-21; the page was blocked on 2026-12-23, so not re-read). [CFO Dive](https://www.cfodive.com/news/spreedly-names-team-cymru-alum-cfo-ai-cyber/833645/)
- Product launches: Composer 2.0, Checkout SDKs and AI Analytics (as of 2026-04-01) [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026); the standalone vault (as of 2026-07-15) [Standalone vault release](https://www.spreedly.com/blog/spreedly-launches-standalone-payment-vault).
- Layoffs: searches on 2026-12-23 found no 2025 or 2026 layoff report. An aggregator page says layoffs in 2022 and early 2024 (as of 2026-12-23; search text only, aggregator). [Built In Montreal](https://builtinmontreal.com/company/spreedly/faq/stability-growth)
- The team: the department is Technical Support (as of 2026-12-15) [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2); Tier 1 runs round the clock, Tier 2 does deeper investigations, and this role adds engineering depth toward a possible Tier 3 (as of 2026-12-23) [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer).
- Benefits on the careers page: equity, open PTO, a 401(k) with match, 12 weeks of paid parental leave, LinkedIn Learning, company-paid professional coaching, medical and dental, company-paid life and disability insurance (as of 2026-12-23). [Spreedly careers page](https://www.spreedly.com/jobs). The posting adds a 401(k) match of 5% up to $5,000 a year, a $1,000 learning stipend, a home office stipend and visits to the Durham headquarters (as of 2026-12-21). [JD summary](../../career-data/jds/056-2026-12-21_spreedly_support-engineer.md)

### Inferences
- With Dodgeball folded into Composer 2.0 and legacy iFrame and Express customers moving to the Checkout SDKs, support is probably seeing migration questions in 2026; that fits the JD's focus on the Checkout SDK.
- Spreedly is growing and adding finance leadership, which reads as stable for a new hire, but layoffs in 2022 and 2024 (aggregator) mean it is fair to ask how the support team has changed.

### Gaps
- Total funding, latest round, valuation and headcount (PitchBook was rate-limited; no figure verified).
- Who leads Technical Support today, and whether support still reports to the President.
- Conflict: the January 2026 release says Europe and LATAM grew fastest; CFO Dive (October 2026) says North America and Europe.

## 6. Five questions to ask

### Takeaway
Ask about the Tier 3 plan, the Checkout SDK migration, Composer 2.0 in daily support, agentic commerce tickets, and how incidents and hours work for Tier 2.

### Cited Findings
- **Question 1:** "The posting says this role lays groundwork for a possible Tier 3. What would make leadership approve it, and how will you measure this role in its first six months?" [inferred from JD]. Rests on: Tier 1, Tier 2 and a possible Tier 3 that needs leadership approval (as of 2026-12-23). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer)
- **Question 2:** "With Checkout Phase 2 replacing the legacy iFrame and Express, how many escalations come from merchants migrating, and which platform (Web, iOS, Android or React Native) causes the most?" Rests on: Checkout SDKs with parity with the legacy iFrame, migrating step by step (as of 2026-04-01). [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026); platforms listed in the docs (as of 2026-12-23). [Spreedly developer docs](https://developer.spreedly.com/)
- **Question 3:** "Since Composer 2.0 brought in the Dodgeball logic engine, do support engineers debug customers' routing, retry and fraud rules, or only the calls to gateways?" Rests on: Composer 2.0 with smart routing, automated 3DS and retry logic (as of 2026-04-01). [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026)
- **Question 4:** "Spreedly began processing agentic commerce transactions in Q4 2025. Do those reach support yet, and how does an agent payment issue differ from a normal one?" Rests on: the CEO's statement (as of 2026-01-27). [Record growth release](https://www.spreedly.com/blog/spreedly-announces-record-growth)
- **Question 5:** "When a gateway has an outage, how do Tier 1's round-the-clock coverage and this role split the incident, and is there an on-call rotation or weekend coverage for Tier 2?" [inferred from JD]. Rests on: "help manage incidents and keep customers informed", Tier 1 round the clock (as of 2026-12-15) [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2); public post-mortems on status.spreedly.com (as of 2026-12-23) [Spreedly security page](https://www.spreedly.com/security).
- **Spare question:** "The posting lists applied AI in support as a plus, and Spreedly shipped AI Analytics with root cause analysis. How does the support team use AI today?" [inferred from JD]. Rests on: AI Analytics (as of 2026-04-01). [Spring 2026 release](https://www.spreedly.com/blog/spreedly-spring-release-2026)

### Inferences
- Question 1 or 5 suits the hiring manager; questions 2 to 4 suit the engineer or the director; the spare question plays to the candidate's AI support tooling.

### Gaps
- None beyond the facts each question rests on.

## 7. Site subjects for this job, and what the site lacks

### Takeaway
The site covers the support core well (APIs, retries and webhooks, HTTP, the browser, writing escalations, incidents) but has almost nothing on payments operations: its Payment networks subject has four analyst term cards. Card tokenization, vaults, PCI DSS, 3DS, network tokens, gateway decline codes, payment SDK debugging and Ruby on Rails are missing.

### Cited Findings
- The `payments` subject (Payment networks) has four term cards: interchange, four-party network, Regulation II and authorization, all tagged for the analyst role (as of 2026-12-23). [site/data/t/payments.js](../../site/data/t/payments.js)
- The `api` term cards include Idempotency key, Webhook, Webhook signature, Rate limit, Retry-After, API key, curl -v, Partial success and Polling (as of 2026-12-23). [site/data/t/api.js](../../site/data/t/api.js)
- No file under site/data mentions "PCI DSS", "3DS" or "3-D Secure"; "tokeniz" appears only in the LLM file (text tokens); "Ruby" appears only as AWS runtime dates; "Spreedly" appears nowhere (as of 2026-12-23, grep). [site/data](../../site/data/)
- Earlier notes already flagged a missing topic on debugging a customer's SDK or client library, named by the Spreedly posting (as of 2026-12-23). [Support infra web and API note](../Support%20infra%20prep%20verification/web-api.md); [coordinator note](../Support%20infra%20prep%20verification/coordinator.md)

### Inferences
Ordered for this job (subject ids from `site/data/subjects.js`):
- **More important**
  1. `api` (APIs: pages, limits, retries and webhooks): retries with idempotency keys keep a payment from being charged twice; webhooks and callbacks.
  2. `api-fault` (An API call fails, or is slow): compare a working call with a failing one, the core of a gateway ticket.
  3. `http` (HTTP: methods, headers and status codes): read a request and its answer.
  4. `browser` (The browser: cookies, CORS and developer tools): the Checkout SDK and the iFrame run in the merchant's page.
  5. `writing` (Written answers and ticket exercises): the escalation and the likely work sample.
  6. `method` (How to search for a fault, out loud).
  7. `reply` (First reply, updates and handover): long investigations for top-tier accounts.
  8. `rounds-support` (Support interviews, round by round).
  9. `code-read` (Read and repair code you did not write): the JD asks for reading source code.
  10. `incident` (Lead an incident): "help manage incidents".
- **Less important:** `payments` (the money flow and the authorization rate card); `patterns` (works in test, fails in production); `postmortem` (retrospectives); `roleplay` and `angry` (the customer on the line); `stories`, `why`, `recruiter`, `questions` (the talk rounds); `takehome` (the work sample); `ai-tools` (applied AI in support); `websec` and `tls` (encryption behind the vault, TLS 1.2); `mobile` (Android and iOS SDKs); `scripts` (log files and small scripts); `signin` (API keys and tokens, though not card tokens).
- **Less important, added in the recheck (2026-12-23):** `net-short`, `tcp` and `dns` (networking came up in 11 of 15 support accounts in research note 29, and the docs publish Spreedly's IP addresses for allow-listing, so blocked or misrouted calls are likely tickets [inferred from JD]); `sql` (SQL came up in 6 of 15 support accounts; no reports either way for Spreedly); `reconcile` (the docs list transaction sync, and "the gateway shows a charge that Spreedly does not" is a matching problem [inferred from JD]); `credit` (Credit and fraud risk: Composer 2.0 runs fraud rules from the Dodgeball engine); `pm-people` (Stakeholders and status reports: the JD's "lead cross-functional projects"); `code-puzzle` (no reports either way for support; the JD asks for a software development foundation, so one light session).
- **Can skip** (basis given for each): `vpc`, `hybrid`, `endpoints`, `lb`, `dns-aws` and `cdn` (AWS networking the JD does not name; no reports either way); the database operations subjects `db-locks`, `db-copies`, `db-change` and `db-server` (the JD does not name database work; no reports either way); `k8s` and `terraform` (not in the JD; no reports either way); the `dc` and `buying` groups and the rest of `pm` and `data` (not in the JD; no reports either way).
- **Not on the site yet:** payments orchestration and gateway routing; card tokenization and vaults (payment method tokens, third-party vaulting, redaction); PCI DSS scope for support staff; 3DS2 and SCA (frictionless and challenge flows); the transaction lifecycle in support terms (authorize, capture, purchase, void, refund, verify); decline codes and gateway error mapping, with when to retry; network tokens and account updater; debugging a payment SDK in the browser and on mobile (hosted fields, iFrames); reading a Ruby on Rails stack trace; reading a gateway transcript.

### Gaps
- I did not read every topic text inside `browser`, `api-fault` and `code-read`; whether they mention payment iFrames or SDK errors in passing is unchecked.

## 8. Risks for this candidate

### Takeaway
No clearance or citizenship wording. The real risks: payments and SDK depth, a level that may sit above entry (coaching, Tier 3 groundwork, Jobicy's "Senior" tag), a work sample whose format is unknown (engineering roles got take-home coding, older ones in Ruby), unknown incident or on-call hours, and occasional travel to Durham.

### Cited Findings
- Work authorization, in the Jobicy copy (2026-12-15) and the saved copy (2026-12-21) but not on the live page read 2026-12-23: "At this time Spreedly is unable to provide sponsorship for employment"; Spreedly is "not set up to support remote employees who reside in New York"; finalists need "a successful background and reference check"; no citizenship or clearance wording (as of 2026-12-15). [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)
- Wellfound shows "Visa Sponsorship: Not Available", relocation allowed, and a remote policy of "In office - WFH flexibility", which conflicts with "Remote, USA" on the other copies (as of 2026-12-23). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer)
- Level: Jobicy tags the experience level "Senior"; the title has no Senior word; the duties include coaching teammates and owning cross-functional projects; Jobicy's salary estimate (about $115,000 median) is Jobicy's own, not Spreedly's (as of 2026-12-15). [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)
- Payments experience is "strongly preferred"; Ruby on Rails, React, Android or iOS SDKs and Zendesk or Jira are nice to have (as of 2026-12-23). [Wellfound copy](https://wellfound.com/jobs/5194800-support-engineer)
- Hours and on-call: no hours or on-call for this role are stated; Tier 1 is round the clock, and the role helps manage incidents (as of 2026-12-15). [Jobicy copy](https://jobicy.com/jobs/155268-support-engineer-2)
- Travel: the benefits list includes visits to the Durham headquarters (as of 2026-12-21). [JD summary](../../career-data/jds/056-2026-12-21_spreedly_support-engineer.md)
- Coding: a 2025 engineering report had a take-home coding assignment with a few days to do it [candidate reports only] (search text only) [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm); the older engineering work sample was in Ruby (older source, 2022; employer-written brief, link withheld as in section 1). No timed algorithm test appears in any report found for any role; for support there are no reports either way.
- Pay is not posted (as of 2026-12-21). [Report 056](../../career-data/reports/056-spreedly-2026-12-21.md)

### Inferences
- Risk order: (1) payments and SDK knowledge, the most likely place to lose points, so learn section 3 before the first call; (2) the level, since coaching and Tier 3 groundwork suggest the team wants a few years of support behind the hire, so be honest about having no support title and lead with investigation stories; (3) the work sample, which may include reading or writing Ruby, so ask the recruiter what it is and how long it takes; (4) hours, since round-the-clock Tier 1 coverage may mean an escalation rotation; (5) travel to Durham, likely occasional.
- Clearance and citizenship: no wording in any copy. The sponsorship line is only in the Jobicy and saved copies; settle work authorization at the first call (as of 2026-12-23).

### Gaps
- On-call, weekend and holiday coverage; the time zone of the team; how often staff visit Durham; the pay range.

## 9. Reported questions and follow-up depth

### Takeaway
No question from a Spreedly support interview is on record. From other Spreedly roles, the only question reported in words is "What do you know about Spreedly?" (Account Manager, 2024 and 2025), and the only report on depth is one candidate's complaint about roughly a dozen questions that needed in-depth product knowledge [candidate reports only]. Everything else is round types: behavioral and motivation talks, a manager and engineer hour, a culture-fit talk, a director hour, and take-homes. 1point3acres, Reddit and Indeed could not be searched, so there are no reports either way for the support loop.

### Cited Findings
- "What do you know about Spreedly?", asked of Account Manager candidates in October 2024 and July 2025 [candidate reports only] (search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Depth: one candidate (role and date not shown) called about a dozen questions that needed in-depth product knowledge unreasonable; other reports describe standard background, experience and motivation questions in a mostly conversational interview [candidate reports only] (search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Round contents without question wording: an hour with a manager and an engineer, a culture-fit interview, and a final hour with a director and another engineer (April 2025, Senior Quality Engineer); four interviewers back to back (2023) [candidate reports only] (search text only). [Glassdoor interview page](https://www.glassdoor.com.au/Interview/Spreedly-Interview-Questions-E1362343.htm)
- Data Analyst, 2023: a behavioral interview, then a second one "more technical but mostly behavioral", then a promised take-home [candidate reports only] (as of 2023-07-30). [Blind thread](https://www.teamblind.com/post/interview-with-company-called-spreedly-any-insights-1p2bbqe5)
- Employer-side material: the older careers page text (an introductory call, a work sample, interviews, then reference and background checks) and the older engineering work sample brief described in section 1 (graded blind against a fixed checklist). Neither lists questions. No current Spreedly interview prep page was found (as of 2026-12-23). [Spreedly careers page](https://www.spreedly.com/jobs)
- How follow-ups run in support interviews elsewhere (archetype, not Spreedly): "Deeper each time" until the candidate reaches the end (3 of 15 accounts, plus three AWS sources); "Something is taken away", where the interviewer rules out the check you named (one Microsoft account, 2022) (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)

### Inferences
- Expect the product questions to go past the pitch: what the vault does for PCI scope, why a merchant uses more than one gateway, what Composer 2.0 adds, and how the Checkout SDKs differ from the iFrame (section 3).
- Example follow-up chains [inferred from JD]:
  - "A top-tier merchant says authorizations started failing on one gateway this morning", then "Where do you look first?" (the transaction transcript and the mapped error code), then "The transcript shows a timeout. Whose side is it?", then "The gateway says it never got the request. What now?", then "What do you tell the merchant while engineering looks?".
  - "The card form works in test but not in production", then "What do you check in the browser?" (console, network tab, the environment key), then "No error in the console. What next?" (the page's content security policy, the iFrame origin, the SDK version).
  - "A customer was charged twice", then "How would you prove it from the logs?", then "Why would a retry cause this?" (idempotency), then "What would you change so it cannot happen again?".
- Recheck of topics marked not tested or skippable (2026-12-23): `net-short`, `tcp`, `dns`, `sql`, `reconcile`, `credit`, `pm-people` and `code-puzzle` moved from Can skip, or from unlisted, to Less important (section 7). The statements that no online test or timed algorithm test exists now read "appears in no report found; no reports either way for support" (sections 1 and 8).

### Gaps
- Any question wording or follow-up depth from a Spreedly support round.
- 1point3acres ("Spreedly 面经", "Spreedly 面试"), Reddit, Indeed and LeetCode Discuss: not searched, because the shared search budget was used up.

## Coverage

- **Candidate reports counted: 8, of which 2 are from 2025 or 2026, and 0 are for the Support Engineer role.**
  - Glassdoor: about 6, all from search result text (no page opened; HTTP 403): 2025: 2 (April 2025 Senior Quality Engineer; July 2025 Durham, likely Account Manager); 2024: 1 (October 2024 Account Manager); 2023: 2 (four interviewers back to back; "strung along for weeks"); undated: 1 (a dozen in-depth product questions). Some may overlap.
  - Blind: 2, both 2023 (Data Analyst with a promised take-home; one thread with no process detail).
  - Reddit: 0 (not searched, budget). Indeed: 0 (not searched, budget). LeetCode Discuss: 0. 1point3acres: 0 (not searched, budget). Comparably: page blocked, 0.
  - Employer's own process descriptions (not counted as candidate reports): the older careers page text (search text, date unknown) and the employer-written work sample brief (last active 2022-05-20; link withheld because it sits on a personal account and may still be in use).
- **Employer pages used:** 7 (careers page, security page, developer docs, the record growth, Paysafe, Spring 2026 and standalone vault releases). **News:** 2 opened (CFO Dive 2026-10-21, PR Newswire 2024-03-05), plus search text from PYMNTS and Built In Montreal. **Reference docs:** 2 (Stripe docs on holds and on declines).
- **Where intel is sparse:** the whole Support Engineer loop; the support work sample; whether any live technical round exists; on-call and hours; pay; funding and headcount; who leads support. Jobicy's "sample interview questions" are generated by Jobicy from the JD, not by Spreedly; do not use them.
- **Disagreements:**
  - The earlier repo note ([web-api.md](../Support%20infra%20prep%20verification/web-api.md)) says one July 2025 report of an unnamed role had a take-home coding task. Today two of three search summaries tie the take-home step list to an April 2025 Senior Quality Engineer report instead, and the July 2025 report looks like an Account Manager one. Either way it is an engineering-style take-home, not a support exercise.
  - The older careers page text described the process (intro call, work sample, interviews, references); the live page on 2026-12-23 does not.
  - Gateway count: 140+ (2026-02-23) against 120+ (2026-04-01) and more than 100 providers (2026-07-15).
  - Fastest-growing regions: Europe and LATAM (2026-01-27 release) against North America and Europe (CFO Dive, 2026-10-21).
  - Work mode: "Remote, USA" (Jobicy, Rippling) against "In office - WFH flexibility" (Wellfound), and the careers page's "hybrid work environment".
  - The study site says nothing about Spreedly, so there is no direct disagreement with it; its Payment networks subject is analyst-level and does not serve this role.
- **Missing site topics:** payments orchestration and gateway routing; card tokenization and vaults; PCI DSS scope for support; 3DS2 and SCA; the transaction lifecycle in support terms (authorize, capture, purchase, void, refund, verify); decline codes and gateway error mapping; network tokens and account updater; payment SDK debugging in the browser and on mobile; reading a Ruby on Rails stack trace; reading a gateway transcript.
- **Recheck (2026-12-23):** every topic once marked Can skip was rechecked under the rule that a missing report is not evidence; eight moved to Less important (section 7), and section 9 records the reported questions and the little that is known about follow-up depth. The link to the work sample brief was removed from sections 1 and 8.
