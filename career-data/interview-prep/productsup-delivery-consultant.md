# Interview Intel: Productsup, Delivery Consultant

**URL:** https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f
**Legitimacy:** High Confidence
**Report:** [081](../reports/081-productsup-2026-12-22.md)
**Tracker:** #81, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([17])
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews, 0 Blind posts (searched), 0 Reddit threads (not searched: blocked), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched "Productsup 面经"), 0 other candidate reports, 7 employer pages, 6 news and other (4 candidate reports in all, 3 of them from 2025 or 2026; none for a delivery, implementation or customer success job); plus 1 question from a Glassdoor question list whose role and year are not shown, and 2 repository files. Indeed was not searched (HTTP 403).
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: the 3 reports from 2025 and 2026 are for sales and engineering jobs, and Glassdoor's 6 customer-side reports date from 2022 or earlier and could not be read.
**Process in one line:** a 30-minute talent acquisition screen with behavioral questions (the pay range is shared there), then a Professional Services hiring manager, likely a practical data task, then team or cross-functional conversations; about 3 to 4 rounds over 2 to 8 weeks.
**Study first:** [XSLT and XPath: turn one product feed into another](../../site/subject.html?id=ind-xslt), [Ecommerce: Shopify, product feeds and agentic commerce](../../site/subject.html?id=ind-commerce), [Practical code on messy data](../../site/subject.html?id=code-data), [Data quality](../../site/subject.html?id=quality)
**Biggest risk:** XSLT, the job's core tool, is not on your CV (the posting accepts the aptitude to pick it up quickly), and pay for this entry-level (IC1) job is not posted until the first interview.

## The 15-minute version (More important)

- What decides it: careful, hands-on data transformation. The IC1 Delivery Consultant handles managed-service and channel tickets, builds mappings and XSLT transformations, sets up and maintains channels, keeps internal tools and documentation current, and escalates anything outside the defined scope at once; CSMs own the accounts and revenue (as of 2026-12-22; [1]).
- The first screen is fast and scored. In April 2026 a 30-minute talent acquisition call opened with an elevator pitch and two behavioral questions (team communication, managing pushback, how peers see you), then asked for strengths; it ended at about 15 minutes with an automated rejection, and the candidate felt a strict scorecard was used (as of 2026-05-29; [7]) [candidate reports only]. Have a 60-second pitch and 2-minute stories ready.
- The one exercise: take a messy product file (CSV or XML), map it to Google Merchant Center's required attributes (id, title, description, link, image_link, availability, price) (as of 2026-12-23; [14]), fix bad values, and say how you checked every row. A practical task is likely but not reported for this job [inferred from JD]; a 2025 sales loop had a practical exercise or presentation tied to daily work (as of 2026-04-09; [6]) [candidate reports only].
- Learn XSLT basics before the hiring manager round: template rules that match patterns, and XPath to select nodes (as of 2026-12-23; [15]). The site's topic "XSLT and XPath: turn one product feed into another" has a worked feed and an exercise you can run on a Mac. The posting accepts familiarity with XSLT or the aptitude to pick it up quickly (as of 2026-12-22; [1]).
- Biggest gap: XSLT and e-commerce feed tools are not on your CV (as of 2026-12-22; [16]). Answer: "I have not written XSLT in production. I transform messy structured data all the time: in the Proptimal pipeline, rows read from a rent roll went from 40 to all 301 because I checked counts against the source. I have started on XSLT and XPath; here is a small transform I wrote." Say the last part only once it is true.
- Why us: Productsup sends product data for more than 1,000 companies to more than 2,500 channels, over two trillion products a month (as of 2026-12-23; [3]). In 2026 it shipped tools for AI shopping: AI Enrich, AI Visibility, Productsup Kai and Productsup Studio (as of 2026-12-23; [5]). Your data quality and LLM work fits where feeds are going.
- Confirm early: the IC1 pay range comes in the first interview, says the application form (as of 2026-12-23; [18]); the evaluation report estimates $60,000 to $85,000 for entry implementation jobs, which is not a sourced figure. The job is remote on the US East Coast, still open (as of 2026-12-23; [1], [18]).
- Frame the level: a planned step into delivery, using the posting's path to independent delivery or technical implementation roles (as of 2026-12-22; [1]).

## Interview steps, in order (More important)

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Talent acquisition screen | 30-minute video call, after AI-assisted resume matching with human review | Talent acquisition | Pitch, behavioral answers, pay | PHP engineer 2026 [7]; posting [1] |
| 2 | Hiring manager | Not reported for this job | Likely a Professional Services manager | Data skills, care, escalation | No reports either way |
| 3 | Practical task (likely) | Not reported for this job; a 2025 sales loop had a practical exercise or presentation | Not reported | Mapping, transforming and checking data | AE 2025 [6]; inferred from JD |
| 4 | Team or cross-functional conversations | Not reported for this job; a 2025 sales loop met cross-functional stakeholders | Likely a senior consultant or a CSM | Fit, communication | AE 2025 [6] |

Typical: 3 to 4 rounds. The 2025 and 2026 reports took 2 weeks (sales) to 2 months (infrastructure, three interviews); Glassdoor's company average is 21 days over 79 interviews, and one-on-one (27%), phone (19%), group panel (15%), presentation (14%) and skills test (11%) lead the named stages (as of 2026-12-23; [6], [8], [10]) [candidate reports only]. Glassdoor's customer-side pages (3 Implementation Consultant and 3 Client Success Manager reports) were last updated in 2022 and could not be read (as of 2026-12-23; [11], [12]). An older Berlin developer loop, kept only for its shape, had a phone screen, a team lead, a code challenge and team members over 2 weeks (as of August 2019; [9]) [candidate reports only].

## What each round tests, and how to prepare (More important)

### Talent acquisition screen (More important)
- Reported (1 report, April 2026, Senior PHP Engineer): an elevator pitch; two behavioral questions on team communication, managing pushback and how peers see you; "What are your strengths?"; follow-ups: none, the call ended after about 15 minutes (as of 2026-05-29; [7]) [candidate reports only].
- Reported (1 question, a customer-side role, year not shown): explain what Productsup is to an 80-year-old; follow-ups: not reported (as of 2026-12-23; [13]) [candidate reports only]. A plain answer: a shop has thousands of products, and every website it sells on wants the list in its own format; Productsup takes the list once, cleans it, and sends each site the version it accepts. One level deeper: what happens when a site rejects a product.
- The pay range is given in this interview (as of 2026-12-23; [16], [18]). Hear it first, then give a number inside it (`hire-pay`).
- Your angle: a data engineer who turns messy data into clean, checked output for clients, now moving into delivery.

### Hiring manager (More important)
- Reported: none for this job; no reports either way.
- The application form asked for one data transformation task: the goal and data formats, how you did it, and the biggest challenge (as of 2026-12-23; [18]). Re-read your answer in the private copy of the application draft (`private/application-drafts/`, not in git) before this round.
- Likely [inferred from JD]: Walk me through a data transformation you built: source format, target format, edge cases, how you checked it. What XSLT or XPath have you written, or how would you learn it this week? A client's feed was rejected by Google Shopping: how do you find out why? How do you double-check a mapping before it goes live? When did you escalate something outside your scope? How do you work with a team across time zones?
- Follow-up depth, on the pattern of the one technical question reported: a 2025 infrastructure loop asked why a web server was not responding, and the cause was DNS, not the server; the question was built so the first guess is wrong (as of 2026-01-12; [8]) [candidate reports only]. For a rejected feed: read the channel's error report first, then the attribute in the source data, then the transformation rule, and say why in that order.

### Practical task, if given (More important)
- No report for this job (no reports either way).
- Prepare [inferred from JD]: read a CSV, XML or JSON product file; map fields to a channel's required attributes; transform values (prices with currency, availability values, categories); flag rows a channel would reject, such as a missing GTIN where one is required or an image under the 500 x 500 pixel minimum that Google enforces from 2027-01-31 (as of 2026-12-23; [14]); and write a short note on what you changed and what you could not fix.
- Ask which tool the task uses (an XSLT editor, a spreadsheet, or the Productsup platform) and how long you have.

### Team or cross-functional conversations (Less important)
- Reported (1 report, 2025, Senior Account Executive): hiring managers and cross-functional stakeholders asked about past deals and how you set yourself up for success; follow-ups: not reported (as of 2026-04-09; [6]) [candidate reports only].
- Prepare [inferred from JD]: how you would work with the CSM who owns the account and the senior consultant who assigns your tasks, and a story about catching an error before the customer did.

## Values and the behavioral round (Less important)

- Values on the careers page: Achieve (a "get things done" attitude, reaching goals together), Build (learning from each other, sharing ideas, collaborating, innovating), Care (supporting and respecting each other) (as of 2026-12-23; [2]). The posting adds that diversity drives innovation, and gives one paid Impact Day a year for volunteer work (as of 2026-12-22; [1]).
- The 2026 screen asked behavioral questions at once, so keep each story under 2 minutes (as of 2026-05-29; [7]) [candidate reports only]. The posting asks for someone who double-checks details and knows when to ask for help or escalate edge cases, which invites stories about both ([1]) [inferred from JD].
- Stories: Achieve, [Data Accuracy] Lost rows in the Proptimal extraction pipeline; Build, [Community] Guiding the Aden/Hive open-source project (code reviews and CI/CD); Care, [Efficiency] Support processing time at Volvo Cars; double-checking, [Automation] Validation automation at Stampin' Up! (data quality checks on every load, validation time cut 50%).
- Needed, not in the story bank: managing pushback, and a time you escalated something outside your scope.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: a product content and feed platform that takes a brand's or retailer's product data, transforms it, and sends it to more than 2,500 marketing and retail channels, for more than 1,000 companies including Coca-Cola, Sephora and ALDI. Products include feed management, marketplace channel management, content syndication, supplier data onboarding, Smart Mapping, Rule Boxes, Channel Feedback, AI Visibility, Productsup MCP and agentic commerce channels (as of 2026-12-23; [3]).
- (More important) The team: Professional Services, in the Customer Experience department, is a technical, customer-facing group. Senior Implementation Consultants lead full enterprise implementations; the Delivery Consultant carries out structured tasks for senior colleagues and supports CSMs, who own accounts and net revenue retention (as of 2026-12-22; [1]).
- (More important) Funding and leaders: Productsup raised over $70 million in 2022 from Bregal Milestone and Nordwind Capital and bought World of Content the same year; these older facts are still the latest funding on its own page (as of 2026-12-23; [3]). It has about 200 employees from 40+ nationalities (as of 2026-12-23; [2]), and the posting calls it a profitable company (as of 2026-12-22; [1]). Johannis Hatt is co-founder and CEO; Marcel Hollerbach is co-founder and Chief Innovation Officer (as of 2026-12-23; [4]).
- News, newest first: Productsup Studio, to enrich product data for Google's AI shopping (2026-12-06); Productsup Kai, an AI assistant for feed management (2026-11-18); approved Walmart Marketplace solution provider (2026-09-01); a warning about people impersonating the Productsup brand (2026-08-11); a partnership with Glance on agentic commerce (2026-08-10); AI Visibility, for product discoverability in ChatGPT, Gemini, Google AI Mode and Perplexity (2026-07-08); AI Enrich (2026-05-21); AI channels (2026-03-22); Comparison Shopping Services for Google Shopping (2025-07-07). No layoffs, funding or leadership changes on the first news page (as of 2026-12-23; [5]).
- Because of the impersonation notice, check that any recruiter contact comes from Productsup's own domain or its HiBob site. The notice says official contact comes only from a productsup.com address, its HiBob system or its verified LinkedIn channels, that it never recruits through WhatsApp, text messages or personal phone numbers, and that it does not ask candidates for upfront payments (as of 2026-08-11; [5], [19]).

## Five questions to ask (More important)

1. For the first screen: "What is the pay range for IC1, and what does the step to the next level or to Implementation Consultant take?" ([1])
2. "How does a typical week split between managed-service tickets, channel maintenance and new channel setups?" ([1])
3. "Which channels do most US clients send to: Google, Walmart Marketplace, Amazon, TikTok Shop?" ([3], [5])
4. "How are Productsup Kai and AI Enrich changing mapping and XSLT work for Delivery Consultants?" ([5])
5. "How much overlap does an East Coast Delivery Consultant have with the rest of the globally distributed team, and who assigns and reviews my tasks?" ([1])

## Site topics to study for this job (More important)

Study sheet for the job family: [Implementation, technical account and customer success](../../site/prepare.html?job=implementation)

- More important: [XSLT and XPath: turn one product feed into another](../../site/subject.html?id=ind-xslt) `ind-xslt`: the posting's core task: templates, paths, loops, conditions and variables, with a worked product feed.
- More important: [Ecommerce: Shopify, product feeds and agentic commerce](../../site/subject.html?id=ind-commerce) `ind-commerce`: the daily work: mapping a client's data to a channel's feed rules, and why items are rejected; also marketplace listings, and AI shopping in plain words.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: mapping and transforming structured files.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: double-checking details, and counts against the source.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: APIs and feeds are named in the posting.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: the posting names data models twice.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` and [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: ticket work, escalation and internal documentation.
- More important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro` (the screen opens with a pitch), [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` (behavioral questions at once), [Explain it in plain words](../../site/subject.html?id=explain) `explain` (Productsup for an 80-year-old).
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit` and [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: an IC1 job whose pay comes in the first call.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Jira or Zendesk is a plus, and the page has cards for both.
- More important: [Ad tech: fees, privacy signals and the Google case](../../site/subject.html?id=ind-ad) `ind-ad`: the guide's Productsup line (the product feed is the ad: a price that does not match the landing page, or an invalid GTIN, breaks the channel's rules) and the dates of AI channels and AI Enrich, for "What do you know about our industry?" (added to the site 2026-12-23).
- More important: [Integration platforms: iPaaS, managed ELT and system flows](../../site/subject.html?id=ipaas) `ipaas`: ERP and PIM are named as a strong plus; what each holds, and how a web store syncs with an ERP.
- More important: [Retail item data, EDI and sell-through](../../site/subject.html?id=ind-retail) `ind-retail`: its EDI part: the messages that stores and suppliers exchange; the posting counts EDI exposure as a plus.
- Less important: [Related jobs: architect, implementation, integration, delivery](../../site/subject.html?id=rounds-similar) `rounds-similar`: its "Delivery consultant" topic is built on AWS Professional Services and says 3 of 4 similar delivery jobs at software companies have a case study you present. For this IC1 ticket and mapping job there are no reports either way, so do not count on one.
- Less important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`, [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`, [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`, [SQL](../../site/subject.html?id=sql) `sql`, [Excel](../../site/subject.html?id=excel) `excel`, [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`, [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`, [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`, [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`, [DNS](../../site/subject.html?id=dns) `dns` (the DNS question was for an infrastructure job), [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Your questions to them](../../site/subject.html?id=questions) `questions`, [Pay, references and the offer](../../site/subject.html?id=offer) `offer`.
- Can skip: none. No source shows a round that leaves a topic out. Kubernetes, Terraform and algorithm puzzles are left off because the posting does not ask for them (no reports either way).

Missing from the site: none.

## Gaps and how to answer them (Less important)

- XSLT: use the answer in the first section, and write one small transform (a product XML file to a Merchant Center feed) before the hiring manager round. The site's XSLT topic has one to type, run and break.
- E-commerce feeds: "I have not run product feeds, but the pattern is the one I use in data pipelines: a source, a target schema, rules, checks, and a rejection report."
- Over-qualified for IC1: a deliberate move into delivery with a clear path ([1]); you want to learn the platform from the tickets up.
- Pay: the range comes in the first interview (as of 2026-12-23; [16], [18]); hear it first, then give a number inside it (`hire-pay`).

## Sources (Can skip)

1. Productsup on HiBob, "Delivery Consultant", https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f, published 2026-12-22, read 2026-12-22 ([saved copy](../jds/081-2026-12-22_productsup_delivery-consultant.md)). employer page
2. Productsup, Careers, https://www.productsup.com/careers/, accessed 2026-12-23. employer page
3. Productsup, Company, https://www.productsup.com/about/company/, accessed 2026-12-23. employer page
4. Productsup, Leadership, https://www.productsup.com/about/leadership/, accessed 2026-12-23. employer page
5. Productsup, News, https://www.productsup.com/news/, accessed 2026-12-23. employer page
6. Glassdoor, review RVW103495384 (Senior Account Executive, November 2025), https://www.glassdoor.com/Interview/Productsup-Interview-E2066782-RVW103495384.htm, 2026-04-09. candidate report
7. Glassdoor, review RVW104172546 (Senior PHP Engineer, April 2026), https://www.glassdoor.com/Interview/Productsup-Interview-E2066782-RVW104172546.htm, 2026-05-29. candidate report
8. Glassdoor, review RVW102196340 (Junior Infrastructure Engineer, September 2025), https://www.glassdoor.com/Interview/Productsup-Interview-E2066782-RVW102196340.htm, 2026-01-12. candidate report
9. Glassdoor, review RVW28899433 (Full Stack Developer, Berlin, August 2019; older, used only for shape), https://www.glassdoor.com/Interview/Productsup-Interview-E2066782-RVW28899433.htm. candidate report
10. Glassdoor, Productsup interview summary (79 interviews, updated 2026-05-29), https://www.glassdoor.com/Interview/Productsup-Interview-Questions-E2066782.htm, accessed 2026-12-23. other
11. Glassdoor, Productsup Implementation Consultant interviews (3, updated 2022-10-05), https://www.glassdoor.com/Interview/Productsup-Implementation-Consultant-Interview-Questions-EI_IE2066782.0,10_KO11,36.htm, accessed 2026-12-23. other
12. Glassdoor, Productsup Client Success Manager interviews (3, updated 2022-06-10), https://www.glassdoor.com/Interview/Productsup-Client-Success-Manager-Interview-Questions-EI_IE2066782.0,10_KO11,33.htm, accessed 2026-12-23. other
13. Glassdoor, client success representative questions list (the Productsup question; role and year not shown), https://static.glassdoor.at/Interview/client-success-representative-interview-questions-SRCH_KO0,29_IP235.htm, seen as a search result title 2026-12-23. other
14. Google, Merchant Center product data specification, https://support.google.com/merchants/answer/7052112, accessed 2026-12-23. other
15. W3C, XSL Transformations (XSLT) Version 3.0, https://www.w3.org/TR/xslt-30/, 2017-06-08 (older source, still the current version). other
16. Evaluation report 081, [../reports/081-productsup-2026-12-22.md](../reports/081-productsup-2026-12-22.md), 2026-12-22. repository file
17. Tracker row #81, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
18. Productsup on HiBob, the job's live record and its application form, read through HiBob's job API (https://productsup.careers.hibob.com/api/job-ad), 2026-12-23: open, published 2026-12-22, Remote, site "Homeoffice US", no pay fields; a mandatory "Expected Annual Salary" field with the first-interview note. employer page
19. Productsup, "Important notice: Please protect yourself from Productsup brand impersonations", https://www.productsup.com/media/important-notice-please-protect-yourself-from-productsup-brand-impersonations/, 2026-08-11, read 2026-12-23. employer page
