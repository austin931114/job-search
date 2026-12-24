# Interview Intel: Hologram, Solutions Engineer I

**URL:** https://job-boards.greenhouse.io/hologram/jobs/8233166003
**Legitimacy:** High Confidence
**Report:** [163](../reports/163-hologram-2026-12-23.md)
**Tracker:** #163, score 3.8/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 2 Glassdoor reviews (read as search summaries; the pages returned HTTP 403), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 17 employer pages, 5 news and other (2 candidate reports in all, 0 of them from 2025 or 2026)
**Audiences covered:** hiring-manager, take-home, peer-tech, cross-team, leadership, executive
**Evidence strength:** Medium: Hologram prints all six steps and their lengths for this posting, but no candidate has reported a solutions engineer loop; the 2 Glassdoor reports found are for data engineering (2022 and 2023). Mandarin sources searched 2026-12-23, none found.
**Process in one line:** six printed steps: a 15-minute hiring manager intro, a 45 to 60 minute take-home, a 60-minute peer technical interview, a 30-minute cross-team interview, a 60-minute area leadership interview and a 30-minute executive interview, with no recruiter screen printed and time to offer not reported (as of 2026-12-11; [1]).
**Study first:** [Take-home work and trial days](../../site/subject.html?id=takehome), [How to search for a fault, out loud](../../site/subject.html?id=method), [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns)
**Biggest risk:** the posting asks for hands-on cellular networks, IoT devices, radio access technologies, eUICC, TCP/IP, UDP and MQTT, which you have not used (report 163), and the take-home and the 60-minute peer technical interview come right after the 15-minute intro.

## The 15-minute version (More important)

- What decides this loop: whether you can get a customer's devices online and keep them there: SIM provisioning, device configuration, connectivity troubleshooting from logs, API responses and device configs, Level 2 escalations, runbooks and Help Center articles, and AI-driven support tooling (as of 2026-12-11; [1]).
- The take-home comes second, right after a 15-minute intro with the hiring manager, and takes 45 to 60 minutes (as of 2026-12-11; [1]). Its content is not public; no reports either way. Expect it to look like the job [inferred from JD].
- The one case to practice: "A customer's tracker shows as connected but sends no data." Follow Hologram's own order: SIM state in the dashboard, coverage and radio technology, roaming, the APN, an SMS test (SMS does not use the APN, so it proves the device is registered), a data test, the SIM in an unlocked phone, the status page, then modem diagnostics with AT commands (as of 2026-12-23, date read; [8]). A zero-byte session means the device attached but passed no data; a wrong APN is one cause, and many of them in a row can mean a device stuck reconnecting (as of 2026-12-23, date read; [9]).
- Biggest gap: hands-on cellular networks, IoT devices, radio access technologies (RATs), eUICC, TCP/IP, UDP and MQTT (report 163). Honest answer: "I have not deployed cellular devices. I have debugged data systems from logs and API responses, and I have learned how a Hologram SIM connects: profile, APN, registration, data session."
- Your strongest card: AI tooling in real support work, which the posting requires (as of 2026-12-11; [1]): [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%).
- Why Hologram: Conductor (April 2026) switches eUICC profiles over the air with rules-based failover ([16]), and 2G and 3G networks are shutting down across 2025 and 2026, so many fleets must move ([14]).

## Interview steps, in order (More important)

Typical: the six steps printed on the posting, with no recruiter screen printed (as of 2026-12-11; [1]). Time to offer is not reported. Earlier Solutions Engineer I postings printed other loops, one with a CEO interview, a reference check and a background check (dates not shown, as of 2026-12-23, date read; [3], [4], [5]); the current posting names none of these. Hologram's sales postings add an email Q&A with the CEO; this loop does not (as of 2026-12-23; [2]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Hiring Manager Intro | 15 min; platform not stated | Hiring manager | Motivation, customer-facing work, fit | [1] employer page (as of 2026-12-11) |
| 2 | Take-Home Technical Assessment | 45 to 60 min; platform and tasks not stated | No live person | Troubleshooting and a written answer [inferred from JD] | [1] employer page (as of 2026-12-11) |
| 3 | Peer Technical Interview | 60 min | Solutions engineers (peers) | Connectivity, protocols, scripting, SQL, APIs | [1] employer page (as of 2026-12-11) |
| 4 | Cross-Team Interview | 30 min | Another team (not named) | Working with product, engineering and sales | [1] employer page (as of 2026-12-11) |
| 5 | Area Leadership Interview | 60 min | Leader of the area (not named) | Escalations, onboarding, priorities | [1] employer page (as of 2026-12-11) |
| 6 | Executive Interview | 30 min | An executive (not named) | Values and motivation | [1] employer page (as of 2026-12-11) |

## What each round tests, and how to prepare (More important)

### Hiring Manager Intro (More important)
- What they probe [inferred from JD]: in 15 minutes, why IoT connectivity, the customer-facing technical work you have done, and how fast you learn new technology.
- Questions reported: none. Likely: why Hologram; tell me about a deployment or onboarding you guided; what do you know about cellular IoT.
- Follow-up depth: not reported.
- What a strong answer shows:
  - A 60-second story: client-facing solution engineering, support automation, Python, SQL and APIs.
  - One sentence on what you have already learned (SIM profiles, the APN, Conductor).
  - Pay: the posted range is $100,000 to $120,000 plus RSUs, for a job listed in the United States at a remote-first company (as of 2026-12-11; [1]); the form did not ask for salary (report 163). If asked, give a number inside the range.

### Take-Home Technical Assessment (More important)
- Format: 45 to 60 minutes; the posting gives no platform, number or kind of tasks (as of 2026-12-11; [1]). The only Hologram take-home a candidate has described was in a 2022 data engineering loop, and the candidate found the task unclear ([20]) [candidate reports only, 1 of 2]. No reports either way for this title.
- What it likely tests [inferred from JD]: reading logs, API responses or device configs; finding a root cause; writing a clear reply to a customer with next steps; perhaps a small Python or SQL step.
- Follow-up depth: not reported. Solutions engineer loops elsewhere usually ask you to explain your take-home afterwards (site sheet, below); here the peer technical interview is the likely place [inferred].
- Prepare:
  - Practice a timed scenario: read a device log or a JSON API response, then write a short customer note (what you saw, the likely cause, what you need from them, the next step).
  - If the task is unclear, write down your assumptions at the top.
  - Ask the hiring manager whether AI tools are allowed in the take-home; the posting does not say.

### Peer Technical Interview (More important)
- What they probe [inferred from JD]: cellular networks, IoT devices, RATs and eUICC; TCP/IP, UDP and MQTT; Python or Ruby, SQL and REST APIs; troubleshooting from logs, API responses and device configs (as of 2026-12-11; [1]).
- Facts from Hologram's docs to know:
  - A Hologram SIM can support several mobile cores, which the dashboard shows as connectivity profiles, but most Hologram SIMs have a single installed profile; multi-core Hyper SIMs hold several, and only one is active at a time; eUICC SIMs can take new profiles over the air; with Outage Protection a SIM moves to a backup profile after a fallback event, by default after 15 minutes (as of 2026-12-23, date read; [10]).
  - The default APN is "hologram"; APNs are set per profile and in rare cases differ (as of 2026-12-23, date read; [10]). The APN (access point name) tells the carrier which data network the device joins.
  - The IMEI identifies the device's modem and its first digits (the TAC) give the modem model; networks do not always send it, so the dashboard shows the last known one (as of 2026-12-23, date read; [10]).
  - LTE-M (also called Cat-M1) is a radio technology built for IoT; NB-IoT is a low-power wide-area technology; carriers usually favor ordinary 4G and 5G traffic over both ([11], [12]).
- Questions reported: none. Likely [inferred from JD]:
  - SMS works but data does not. What does that tell you, and what next?
  - 500 devices in one country went offline at 2 a.m. How do you tell a carrier outage from a device problem?
  - When would a battery device use UDP instead of TCP? What is MQTT, and what do its QoS levels change?
  - Write a SQL query that lists devices with repeated zero-byte sessions in the last 24 hours.
  - An API call that changes a SIM's state returns an error. What do you check?
- Follow-up depth: not reported. Expect them to push down the layers: radio and coverage, registration, APN and data session, transport, then the application.
- What a strong answer shows:
  - A method said out loud: compare a working device with a failing one, change one thing at a time, confirm with data.
  - Honest limits: "I have not run AT commands on a real modem; I would use them to check signal, network registration and the SIM, then send the results to engineering."
  - Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 to 301 rows); [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%).

### Cross-Team Interview (Less important)
- What they probe [inferred from JD]: advocating for customers inside the company, raising product gaps with product and engineering, and partnering with engineering on systemic issues (as of 2026-12-11; [1]).
- Questions reported: none. Likely: tell me about a time you turned repeated customer problems into a fix in the product or the docs.
- Follow-up depth: not reported.
- Stories: [Leadership] Technical lead and product owner at Proptimal; [Community] Guiding the Aden/Hive open-source project.

### Area Leadership Interview (More important)
- 60 minutes, as long as the peer technical round. The role sits in the Customer Solutions Engineering department, under Revenue (as of 2026-12-23; [2]), so the area leader is probably that department's head [inferred].
- What they probe [inferred from JD]: owning Level 2 escalations to resolution while keeping the customer relationship; onboarding from first order to production; improving AI-driven support tooling; runbooks and Help Center articles.
- Questions reported: none. Likely: how would you onboard a customer shipping 10,000 trackers into three countries; how have you used AI in support, and how did you check its answers; when do you escalate to engineering.
- Follow-up depth: not reported.
- Stories: [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%); [Agentic] Human-in-the-loop LLM agent at Proptimal.

### Executive Interview (Less important)
- 30 minutes; the executive is not named. Hologram's CEO is Ben Forgan; the same article also names the CTO (as of 2026-04-29; [16]). An earlier Solutions Engineer I posting had a CEO interview (date not shown, as of 2026-12-23, date read; [5]).
- What they probe [inferred]: values, motivation and judgment.
- Follow-up depth: not reported.
- Prepare: why IoT connectivity now; one view on Conductor and eUICC; one question on where the business is going.

## Values and the behavioral round (More important)

- Stated values (careers page headings, paraphrased): ownership and follow-through; steadiness under pressure; amplifying impact through collaboration, inclusion and judgment; simplicity (fix problems at the root, measure success by what you remove); relentless excellence (experiment and learn from failure) (as of 2026-12-23; [7]). The posting wants people who "dig deeper when things break" and ask why before how (as of 2026-12-11; [1]). Older blog posts named ownership, transparency and mindfulness (undated, as of 2026-12-23, date read; [15]).
- Style: not reported. The cross-team, area leadership and executive steps are the likely places [inferred].
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 to 301 rows): finding the root cause and following through (ownership, simplicity).
  - [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%): AI in a real support workflow.
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI with a human check before it acts.
  - [Capacity] Platform capacity at Volvo Cars: staying steady with production under pressure.
  - Needed, not in the story bank: a customer rollout or onboarding you guided from start to production.

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: cellular IoT connectivity: SIMs (Hyper eUICC SIMs), a dashboard and an API, for over 8,000 customers in more than 190 countries, through over 550 carrier partners; more than 3 TB of data a day (as of 2026-12-23; [24]). The guaranteed 99.95% uptime comes with Outage Protection: an enabled Hyper SIM falls back to a second mobile core by itself (as of 2026-12-23, date read; [25]). An April 2026 article still said 6,000 businesses ([16]). The posting cites more than 5 billion transactions a month (as of 2026-12-11; [1]).
- (More important) The team: Customer Solutions Engineering, under Revenue (as of 2026-12-23; [2]); post-sales; remote-first, with a $1,000 hiring bonus and a $250 monthly home-office stipend (as of 2026-12-11; [1]). A staff solutions engineer described customers whose devices have no Wi-Fi or Ethernet (e-scooters, remote patient monitors, container trackers), each different by country, carrier and modem ([17]) [2022 source, fact unchanged].
- (More important) Conductor (April 2026): policy-based SIM orchestration that provisions, switches and audits eUICC profiles over the air, with rules-based failover and profile switches triggered by API; in alpha on current Hyper SIMs; new SGP.32 Hyper SIMs in limited supply, with full Conductor API support expected in summer 2026 ([16]). Hologram's own Conductor guide still said "available now in alpha", with full API support "expected this summer" and a dashboard view "later in 2026", when read on 2026-12-23 (page undated; [23]). The product page says Conductor is available with Hyper SIMs and offers early access on request (read 2026-12-23; [26]), so ask what has shipped before you talk about it. SGP.32 is the GSMA's eSIM standard, first published in July 2023, for loading SIM profiles over the air onto IoT devices with limited networks or screens ([22]).
- News: a May 2026 product update (proactive alerts, cleaner billing, coverage visibility, faster device setup) ([13]); Hologram's 2026 trends post counts 37 operators phasing out 2G and 39 retiring 3G during 2025 and 2026 ([14]); customers quoted include Verkada and Farmer's Fridge, which cut connectivity cost 50% across 2,000 smart fridges (as of 2026-04-29; [16]).
- Funding and size: a $65 million Series B in 2021 ([18]); headquarters Chicago, founded 2013 (as of 2026-12-23; [19]). No 2025 or 2026 funding, layoff, acquisition or leadership change found (search 2026-12-23).

## Five questions to ask (More important)

1. Your product page offers Conductor for early access, and an older guide still calls it alpha. How much of onboarding is now setting up profile policies and failover, and how does the team learn it? [Conductor, [16], [23], [26]]
2. With 2G and 3G shutting down in 2025 and 2026, how many escalations are migrations of older devices? [trends post, [14]]
3. Which AI-driven support tools does the team run today, and what should a new solutions engineer improve first? [posting, [1]]
4. Of your Level 2 escalations, how many turn out to be device or firmware problems rather than SIM or carrier problems? [troubleshooting guides, [8], [9]]
5. How do you measure a successful onboarding: time to the first data session, devices live, or tickets in the first 90 days? [posting: first order to production, [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Solutions engineer](../../site/prepare.html?job=solutions). The work is post-sales, so also read [Implementation, technical account and customer success](../../site/prepare.html?job=implementation).

In order of importance:
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: step 2 of 6.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: the core of the peer technical round.
- More important: [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp` and [Layers, IP addresses and subnet math](../../site/subject.html?id=ip) `ip`: TCP/IP and UDP are named requirements.
- More important: [Employer market: Hologram](../../site/subject.html?id=market-hologram) `market-hologram`: cellular networks, radio technologies and eUICC are named requirements ([1]): SIM and device numbers, registration and the data session, the APN, roaming profiles, LTE-M and NB-IoT, the 2G and 3G shutdowns, SGP.32 and AT commands.
- More important: [Queues, events and workflows](../../site/subject.html?id=messages) `messages`: has MQTT, under AWS IoT Core.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`.
- More important: [SQL](../../site/subject.html?id=sql) `sql`, [Log files and small scripts](../../site/subject.html?id=scripts) `scripts` and [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: AI tooling in support is a named requirement.
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: first order to production.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`, [First reply, updates and handover](../../site/subject.html?id=reply) `reply` and [Explain it in plain words](../../site/subject.html?id=explain) `explain`: runbooks, Help Center articles, customer replies.
- More important: [Solutions engineer interviews, round by round](../../site/subject.html?id=rounds-solutions) `rounds-solutions`.
- More important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the 15-minute hiring manager intro, step 1 of 6.
- More important: [Implementation delivery: test, go live, hand over](../../site/subject.html?id=pm-implement) `pm-implement`: onboarding from first order to production is named; an onboarding plan.
- Less important: [Lead an incident](../../site/subject.html?id=incident) `incident`: a fleet outage case; no reports either way.
- Less important: [Assistants over documents (RAG)](../../site/subject.html?id=rag) `rag` and [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: for the AI support tooling.
- Less important: [Network commands](../../site/subject.html?id=net-tools) `net-tools`, [DNS](../../site/subject.html?id=dns) `dns`, [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`.
- Less important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Objections, competitors and salespeople](../../site/subject.html?id=objections) `objections`: the role is post-sales and the printed loop has no sales step, but the cross-team interview's team is not named, so a customer objection or a handoff with Sales could still come up; no reports either way (as of 2026-12-11; [1]).
- Less important: [AI tools, proctoring and disclosure in tests](../../site/subject.html?id=oa-ai) `oa-ai`: the posting does not say whether AI tools are allowed in the take-home; ask.
- Less important: [What do you know about our industry?](../../site/subject.html?id=ind-how) `ind-how`: for "why IoT connectivity now?" in the executive round.
- Less important: [The mock demo](../../site/subject.html?id=demo) `demo`: no step is named a demo, but the posting lists the steps by name and length only and does not rule one out (as of 2026-12-11; [1]); the peer technical or area leadership interview could ask you to walk through your take-home or show how you would set up a customer's devices [inferred].
- Can skip: none. The posting names the steps without saying what happens in them, so no source shows a round that leaves one of these out.

Missing from the site:
- MQTT on unreliable links: brokers, topics, QoS levels, keep-alive and reconnects (the site covers MQTT only inside AWS IoT Core).

## Gaps and how to answer them (Less important)

- Cellular networks, IoT devices, RATs and eUICC (missing): "This is new to me. I have learned Hologram's own troubleshooting order and how profiles and failover work, and I have picked up a new stack at each freelance client."
- TCP/IP, UDP and MQTT (partial): "I have built and debugged REST APIs and services over HTTP and TCP; I know why IoT devices often pick UDP or MQTT to save power and data."
- A deployment, rollout or onboarding beyond tickets (partial): "I have deployed services and models to production; I have not run a customer onboarding program, and I would follow your onboarding playbook from day one."
- Ruby (not needed): the posting accepts Python or Ruby (as of 2026-12-11; [1]).

## Sources (Can skip)

1. Hologram (Greenhouse), "Solutions Engineer I", https://job-boards.greenhouse.io/hologram/jobs/8233166003, published 2026-12-11, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Hologram, public Greenhouse job feed, https://boards-api.greenhouse.io/v1/boards/hologram/jobs?content=true, read 2026-12-23. employer page
3. Hologram, earlier Solutions Engineer I posting (closed), https://job-boards.greenhouse.io/hologram/jobs/7650749003, read as a search summary 2026-12-23. employer page
4. Hologram, earlier Solutions Engineer I posting (closed), https://job-boards.greenhouse.io/hologram/jobs/6528469003, read as a search summary 2026-12-23. employer page
5. Hologram, earlier Solutions Engineer I posting (closed, with a CEO interview, reference and background checks), https://job-boards.greenhouse.io/hologram/jobs/7520417003, read as a search summary 2026-12-23. employer page
6. Hologram, Sales Engineer posting (closed), https://job-boards.greenhouse.io/hologram/jobs/7536237003, read as a search summary 2026-12-23. employer page
7. Hologram, "Careers", https://hologram.io/careers/, read 2026-12-23. employer page
8. Hologram Docs, "Troubleshooting connecting to the Hologram network", https://docs.hologram.io/guides/troubleshooting/troubleshooting-connecting-to-the-hologram-network, undated, read 2026-12-23. employer page
9. Hologram Docs, "Find and troubleshoot zero-byte sessions", https://docs.hologram.io/guides/troubleshooting/find-and-troubleshoot-zero-byte-sessions, read as a search summary 2026-12-23. employer page
10. Hologram Docs, "SIM connectivity overview", https://docs.hologram.io/guides/get-started/sim-connectivity-overview, undated, read 2026-12-23. employer page
11. Hologram, "IoT glossary", https://hologram.io/iot-glossary, read as a search summary 2026-12-23. employer page
12. Hologram Docs, "Cat-M1 and NB-IoT coverage", https://docs.hologram.io/guides/get-started/catm1-and-nbiot-coverage, read as a search summary 2026-12-23. employer page
13. Hologram, "Hologram product update", https://www.hologram.io/blog/hologram-product-update/, May 2026, read as a search summary 2026-12-23. employer page
14. Hologram, "Cellular IoT trends", https://hologram.io/blog/cellular-iot-trends/, 2026, read as a search summary 2026-12-23. employer page
15. Hologram, "Hologram's value of ownership", https://www.hologram.io/blog/holograms-value-of-ownership/, and "How we act on our value of transparency", https://www.hologram.io/blog/how-we-act-on-our-value-of-transparency/, undated, read as search summaries 2026-12-23. employer page
16. IoT M2M Council, "Hologram Conductor helps IoT teams manage fleets", https://iotm2mcouncil.org/iot-library/news/iot-newsdesk/hologram-conductor-helps-iot-teams-manage-fleets/, 2026-04-29, read 2026-12-23. news
17. Built In Chicago, Hologram team article (sponsored), https://www.builtinchicago.org/articles/hologram-team-members-iot-interview, 2022-12-15, read 2026-12-23. news and other
18. citybiz, Hologram Series B, https://www.citybiz.co/?p=120092, 2021, read as a search summary 2026-12-23. news
19. CB Insights, "Hologram", https://www.cbinsights.com/company/hologram, read as a search summary 2026-12-23. news and other
20. Glassdoor, Hologram interview review (Senior Data Engineer, Chicago, April 2022, take-home), https://www.glassdoor.com.au/Interview/Hologram-Interview-E2083338-RVW80630125.htm, read as a search summary 2026-12-23. candidate report
21. Glassdoor, Hologram interview questions page (Senior Data Engineer, 2023-10-03, no detail), https://www.glassdoor.com/Interview/Hologram-Interview-Questions-E2083338.htm, read as a search summary 2026-12-23. candidate report
22. GSMA, "SGP.32 v1.0.1, eSIM IoT technical specification", https://www.gsma.com/solutions-and-impact/technologies/esim/gsma_resources/sgp-32-v1-0/, July 2023 (later versions to v1.3, 2026-05-22), read as a search summary 2026-12-23. news and other
23. Hologram Docs, "Conductor", https://docs.hologram.io/guides/sims/conductor, undated, read 2026-12-23. employer page
24. Hologram, About, https://www.hologram.io/about/, undated, read 2026-12-23. employer page
25. Hologram, Outage Protection, https://www.hologram.io/products/outage-protection/, undated, read 2026-12-23. employer page
26. Hologram, Conductor product page, https://www.hologram.io/products/conductor/, undated, read 2026-12-23. employer page

Notes: neither candidate report is from 2025 or 2026 or for a solutions engineer. Searches for Reddit, Blind, LeetCode Discuss and Mandarin posts (面经, 面试) on Hologram interviews found none (2026-12-23). The take-home's content was not sought from leaked sources.
