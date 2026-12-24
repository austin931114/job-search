# Interview Intel: Databento, Technical Support Engineer (L1/Frontline Support)

**URL:** https://job-boards.greenhouse.io/databento/jobs/7676362
**Legitimacy:** High Confidence (an old listing; see G in the report): the employer's own Greenhouse board, posted pay and specific duties, but first posted 2026-03-23 and still open in December, so it may be an always-open listing or hard to fill ([13]). Checked again 2026-12-23 at 16:18 EST: still open, 9 months after it was first posted ([1] [2])
**Report:** [161](../reports/161-databento-2026-12-23.md)
**Tracker:** #161, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-23 in the owner-approved batch 5 of that day ([13] [14])
**Researched:** 2026-12-23
**Sources:** 3 Glassdoor reviews (late 2023, role not stated, dated October 2023 in one search summary and December 2023 in another; December 2023, a TAM or CSM role; an undated Operations Associate report; plus the page's statistics; read as search summaries, none in full), 0 Blind posts and 0 Reddit threads (searched 2026-12-23; none surfaced), LeetCode Discuss posts not searched, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 0 other candidate reports (Levels.fyi searched, none found; Indeed not searched), 9 employer pages, 2 news and other (3 candidate reports in all, 0 of them from 2025 or 2026). Glassdoor refuses automated reads, and Databento's help center careers article returned HTTP 404, so both were seen only as search summaries. Also 3 local sources: the evaluation report, the tracker and the research notes.
**Audiences covered:** hiring-manager, peer-tech, panel-mixed (all inferred from the FAQ and the posting; the FAQ names a behavioral interview of about an hour); a recruiter screen is not described, and Databento says it uses no external recruiters ([3])
**Evidence strength:** Weak: Databento publishes its steps in an applicant FAQ (first published 2023-10-01, last changed 2026-06-05), but no candidate report from 2025 or 2026 exists for any Databento role and none exists for support; the 3 reports (2023 and undated) were read as search summaries.
**Process in one line:** employer FAQ (last changed 2026-06-05): a human reviews the application, then 3 to 4 video rounds of 30 to 60 minutes, among them a behavioral hour and probably a live technical round (inferred); a take-home only in some roles; 2 references near the offer; about 3 to 4 weeks in all.
**Study first:** [How to search for a fault, out loud](../../site/subject.html?id=method), [An API call fails, or is slow](../../site/subject.html?id=api-fault), [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api)
**Biggest risk:** the posting strongly prefers experience with Databento's API and market data, and you have neither, so learn the schemas, symbology and API limits from the docs before the first call and give the honest answer in the 15-minute version.

## The 15-minute version (More important)

- The best source is Databento's own applicant FAQ (first published 2023-10-01, last changed 2026-06-05; [3]): a human reads every application; 3 to 4 rounds of 30 to 60 minutes on Zoom or Google Meet, including a behavioral interview of about an hour; take-homes dropped for most roles; 2 references, usually former managers; about 3 to 4 weeks in all ([3]). Still ask whether this role follows it (question 5). The evidence on content is thin: 0 candidate reports from 2025 or 2026 and 0 for any support role ([12]). How sure: Medium to high on the number and length of rounds, Low on what each round asks.
  - Corrected on 2026-12-23 (review): the card treated the FAQ as a 2023 source. Its page data gives a last change on 2026-06-05, and its text says take-homes were dropped "in the era of AI", so it describes the current process ([3]).
- What Databento says it weighs ([3]): quality of work over titles, hands-on practice over theory, staying in jobs, attention to detail (errors in public work are costly, and resume consistency can matter), and concise, honest remote communication, judged apart from English fluency. Keep every answer short, exact and consistent with your resume dates.
- The case to practice [inferred from JD]: a customer's API problem, troubleshot out loud: an API key rejected, a symbol that returns no data, a request over a size or rate limit, an unexpected record or schema, a bill higher than expected. Then write the escalation (what you saw, the steps to reproduce, the logs) and a two-line fix to the docs ([1] [7]).
- Learn market data basics and Databento's schemas (MBO, MBP-1, MBP-10, TBBO, BBO, OHLCV, trades), symbology and the DBN format before the first call; the docs FAQ lists what customers ask ([7] [13]). The site now covers the market basics, the schemas and symbology in Employer market: Databento; the DBN format is still missing (see Missing from the site).
- Biggest gap: no Databento API or trading experience, which the posting strongly prefers ([1] [13]). Honest answer: "I haven't used Databento's API or worked in trading. I built an AI agent on real-time crypto market data APIs, with an MCP server and RAG, so live feeds and rate limits are familiar." Then say what you learned from the docs.
- Why us: a $100 million Series C at a $1.1 billion valuation (2026-11-12) with just under 40 employees; revenue more than doubled since the Series B; enterprise contracts with five of the six largest frontier AI labs ([8]). L1 is the first point of contact for all of those customers ([1]).

## Interview steps, in order (More important)

Typical: 3 to 4 rounds of 30 to 60 minutes each, usually on Zoom or Google Meet, and about 3 to 4 weeks on average (FAQ, first published 2023-10-01, last changed 2026-06-05; [3]). A help center careers article, seen only as a search summary because it returned 404, also gives a first-round interview after the resume review, then often a take-home and talks with 2 to 3 team members, 2 references and 3 to 4 weeks; a summary says it was last updated more than two years ago, so its take-home step is the older process ([9]). One candidate summary says a process took 4 weeks (role and date not shown; [12]) [candidate reports only]. No report covers support, so the order of rounds 2 to 4 below is inferred from the FAQ and the posting.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | First-round interview | 30 to 60 minutes on Zoom or Google Meet; the first step after the resume review | Not stated; probably the hiring manager or a support lead [inferred] | Not stated; background, why Databento [inferred] | [3] [9] employer pages |
| 2 | Technical or troubleshooting interview (inferred) | Not stated for this role; one of the 3 to 4 rounds of 30 to 60 minutes. The FAQ says the take-home used to stand in for a live technical round, so expect a live one [inferred from the FAQ] | Not stated; the older help article names talks with 2 to 3 team members ([9]) | API troubleshooting, Python, logs and the docs [inferred from JD] | [3] [9]; [1] |
| 3 | Behavioral interview | About an hour | Not stated | Attention to detail, concise and honest communication, staying in jobs (the FAQ's criteria for applications [inferred]) | [3] employer page |
| 4 | Written exercise (take-home) | Dropped for most roles; where used, about an hour, graded on writing, organization, correctness and research under a time limit. Not known for this role | None | A clear written answer or a doc fix [inferred from JD] | [3]; [12] [candidate reports only, other roles, 2023 or undated] |
| 5 | References and offer | 2 professional references, usually former managers, near the offer; on rare occasions the title changes at the offer to match experience | Your former managers | Your track record | [3] employer page |

- Corrected on 2026-12-23 (review): step 2 now rests on the FAQ's line that the take-home replaced a live technical round, and the help article's older shape (a first round, a take-home, then 2 to 3 team members) is added; neither names this role's rounds ([3] [9]).
- Before round 1: apply on Databento's own site; a human, not AI, reviews every application; only selected candidates are contacted, with no feedback or informational calls before the first round; no external recruiters; rejected candidates may reapply after 6 to 12 months; its applicant tracking system may flag as spam someone who applies to many jobs at once or too often ([3]).
- The form asked for a start date, a few words on why you are interested, and sponsorship ([2]). Official email comes only from @databento.com or us.greenhouse-mail.io; the posting warns of fake interviews that ask you to buy things ([1]).
- Online test: not reported for any Databento role ([12]).
- Posting check: open on 2026-12-23, pay range unchanged ([2] [13]). 20 of the 22 postings show the same 2026-12-18 update date, which likely reflects a board-wide update, not a change to this job ([2]) [inferred].

## What each round tests, and how to prepare (More important)

### First-round interview (More important)
- Not described beyond its length and platform ([3]). The form asked why you are interested ([2]), so expect it again [inferred].
- What Databento weighs, from its FAQ (as of 2026-06-05, the FAQ's last change; [3]): quality of work over the number of jobs or titles; hands-on practice over theory; staying in jobs over frequent changes; attention to detail; concise and honest remote communication; individual contributor experience; experience at companies of a similar size.
- Reported questions for support: none found. Follow-up depth: not reported.
- A strong answer shows: a short why tied to the product (one API for live and historical market data; [5]); your resume told with consistent dates; plain, short answers.

### Technical or troubleshooting interview (More important)
- Not reported for any role. From the posting [inferred from JD]: first contact on API usage, onboarding, authentication, integration and billing; escalation to L2/L3 support or engineering with accurate ticket status, reproduction steps and logs; working Python; the tools Wireshark, tcpdump, ss, nc, telnet, strace, gdb, perf, eBPF, lsof, curl, xxd, jq and SQL; the observability tools Grafana, Prometheus, Loki and Sentry ([1]).
- What customers ask, from the docs FAQ (no dates on the articles; [7]): client libraries versus calling the API directly; streaming versus batch download for historical data; usage-based pricing and credits; product versus instrument versus listing; venue versus publisher; the MBP-1, TBBO and BBO schemas. The docs also cover authentication and API keys, rate and size limits, live versus historical data, the MBO, MBP-10, OHLCV and trades schemas, symbology, the DBN encoding and timestamps ([7]).
- Plain-English glosses [general term; MBP-1, TBBO and BBO checked against the docs FAQ article on 2026-12-23; check the rest against the docs, [7]]:
  - MBO: every order book event, order by order. MBP-1: the best bid and ask with each update. MBP-10: the top ten price levels.
  - TBBO: each trade with the best bid and ask just before it. BBO: the best bid and ask sampled at fixed intervals.
  - OHLCV: open, high, low, close and volume bars. Trades: every trade.
  - DBN: Databento's binary file format. Symbology: maps tickers and contract names to numeric instrument IDs.
- Likely cases [inferred from JD]: an API key rejected; a request over a size or rate limit; a symbol that returns nothing; an unexpected record or the wrong schema; a live session that drops; a bill higher than expected. For each: reproduce it with curl or the client library, read the error, check the docs, then fix it or escalate.
- Follow-up depth: not reported.
- A strong answer shows: a plan said out loud, one change at a time (`method`); a reproduction an engineer can run; what the escalation would contain. Ask what a good escalation to L2 or engineering must contain at Databento.

### Behavioral interview, about an hour (More important)
- The FAQ gives it about an hour ([3]). It also says frequent job changes count against a candidate, so expect questions on why you moved [inferred from FAQ].
- Reported questions: none found for any Databento role. Follow-up depth: not reported.
- A strong answer shows: true stories with a number; plain, honest answers; your freelance period told in a few true sentences (`hire-leaving`).

### Written exercise, if any (Less important)
- The FAQ says take-homes are no longer used for most roles; where one is used, it takes about an hour, its grading criteria are printed at the bottom, and it is generally graded on writing, organization, correctness and research under a time limit ([3]) [employer page].
- Reported for other roles [candidate reports only; 2023 or undated] ([12]): a take-home described as 30 to 60 minutes took one candidate 5 to 6 hours (October 2023 in one search summary, December 2023 in another), and Databento replied that the first round is now an actual interview; a TAM or CSM assignment (December 2023) asked for an analysis of the company's selling points and a cold email pitch, and the candidate warned that it gathered sales leads, which Databento said its revised process prevents; an Operations Associate (undated) was asked for a LinkedIn post about a fictional partnership and a plan to roll out an internal process.
- Whether this role has one: unknown. If it does, a sample ticket answer or a doc fix fits the duties [inferred from JD].
- Follow-up depth: not reported.

### References and offer (More important)
- Two professional references, usually former managers, near the offer; on rare occasions the title changes at the offer to match experience ([3]). Line up two former managers early [inferred].
- The posted base range is wide, $65,000 to $150,000, and an L1 offer may land in the lower half ([1] [13]). See the pay line under Gaps.
- Follow-up depth: not reported; the FAQ does not say what the reference calls ask ([3]).

## Values and the behavioral round (More important)

- No named list of values was found. The FAQ's list of what Databento weighs (under the first round) is the closest thing ([3]). The careers page describes a culture that is easygoing and driven, mixing startup energy with a quant firm's curiosity, on a team spread across eight time zones (as of 2026-12-23; [4]).
- Style: a behavioral interview of about an hour ([3]); no scoring method is published.
- Stories to have ready (headings from story-bank.md):
  - Attention to detail: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (an error caught and traced to its cause).
  - Support work with a number: [Efficiency] Support processing time at Volvo Cars.
  - Community work: [Community] Guiding the Aden/Hive open-source project (reviewing community pull requests; [13]).
  - Not in the bank: bad news told early and plainly, and a doc you fixed because the same question kept coming. Do not invent either; see "Stories still needed" in story-bank.md.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: market data through one API, live and historical, for futures, options, equities and indices, plus corporate actions, a security master, packet captures (PCAPs, recorded network traffic from the exchange [general term]) and dedicated connectivity; pay-as-you-go pricing was its founding idea (as of 2026-11-12; [5] [8]). Customers: quantitative trading firms, brokerages, asset managers, commodities firms and digital asset companies, and enterprise contracts with five of the six largest frontier AI labs (2026-11-12; [8]). $235 million raised; revenue up 6.65 times year over year; 140,000+ users; 70+ venues (careers page, as of 2026-12-23; [4]). Just under 40 employees (2026-11-12; [8]). Founded in February 2019; CEO and co-founder Christina Qi ([5]).
- (More important) The team: L1 is the first point of contact and escalates to L2/L3 support or engineering ([1]). Databento has three L1 postings: Remote US ($65,000 to $150,000), Europe ($65,000 to $150,000) and APAC ($45,000 to $115,000); the last two were published 2026-06-02 and cover their regions' business hours. It also posted a Lead Developer Advocate and a Content Engineer on 2026-12-16 (as of 2026-12-23; [2]); those roles may share the docs, tutorial and community work [inferred]. Support runs through live chat (Intercom), a Slack community, a support email address, the docs and a status page; no hours, response targets or support tiers are stated ([6]). On-call: no posting mentions it, and the one search summary that claimed it is unsupported ([2] [10]); ask about US hours.
- (More important) News, 2025 and 2026:
  - December 2025: the CEO received the UBS Female Founder Award ([5]).
  - July 2026: a $97 million Series B led by NEA; coverage says the round drew more than $300 million of interest (SiliconANGLE, read in full 2026-12-23; [5] [11]).
  - 2026-11-12: a $100 million Series C at a $1.1 billion valuation, led by Fifth Down Capital, with Fitch Ventures as a strategic investor. Revenue more than doubled since the Series B, and the post announces buildouts at nine data centers, including ASX, HKEX, JPX, LSE and Equinix LD4, as a first phase of global expansion ([8]).
  - 2026-11-20: CTA and UTP SIP PCAPs; 2026-11-23: changes to support 23/5 US equities trading ([4] [5]).
  - Layoffs: none found.
- Interview statistics (search summary): Glassdoor, all Databento roles: 9 ratings, 25% positive, difficulty 3.13 of 5, page updated 2024-02-28 ([12]). Old and small.

## Five questions to ask (More important)

1. The Europe and APAC L1 roles cover their regions' business hours. Which hours does the US L1 cover, and is there any weekend or on-call duty? [[2]]
2. Which ticket types reach L1 most often: authentication, billing and credits, symbology, or missing or unexpected data? [[7] [1]]
3. With 23/5 US equities trading and the new SIP PCAPs, which customer questions do you expect to grow in 2027? [[4]]
4. How will L1, the new Lead Developer Advocate and the Content Engineer split the docs, the tutorials and the Slack community? [[2]]
5. Your applicant FAQ describes 3 to 4 rounds with a behavioral hour. Does this role follow it, is one round a live troubleshooting round, and is there a written exercise? [[3]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: L1 resolves common cases and escalates the rest with reproduction steps ([1]); searching for a fault out loud is the core of the job [inferred from JD].
- More important: [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: comparing a call that works with one that fails is daily L1 work ([1]) [inferred from JD].
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: API usage is the first named issue, and the docs cover rate and size limits ([1] [7]).
- More important: [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: an API error starts with its status code ([1]) [inferred from JD].
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: accurate ticket status and escalations with context are named duties ([1]).
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: docs, FAQ and onboarding improvements and occasional tutorials are duties ([1]), and the FAQ grades written work on writing, organization, correctness and research ([3]).
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: Databento weighs concise and honest communication ([3]), and the posting asks for strong technical communication ([1]).
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: the behavioral interview runs about an hour ([3]).
- More important: [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin) `signin`: authentication is a named L1 issue, and the docs cover API keys ([1] [7]).
- More important: [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: a download that stops halfway, a live session that drops sometimes, a script that works on one machine only; troubleshooting is the named duty ([1]) [inferred from JD].
- More important: [Why you left, and what you have done since](../../site/subject.html?id=hire-leaving) `hire-leaving`: the FAQ says frequent job changes count against a candidate and resume consistency can matter ([3]).
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: Databento weighs the quality of your work and hands-on practice over titles ([3]); bring the market data agent ([13]).
- More important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: the form asked why you are interested ([2]).
- More important: [Employer market: Databento](../../site/subject.html?id=market-databento) `market-databento`: what Databento sells and to whom, its rivals, and the market data basics behind its schemas: the order book, MBO to OHLCV, venues, symbology and timestamps.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: working Python is preferred ([1]).
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: jq is named, and a small script often reproduces a fault ([1]).
- More important: [Network commands](../../site/subject.html?id=net-tools) `net-tools`: curl, nc, ss, tcpdump and telnet are named ([1]).
- More important: [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`: tcpdump and Wireshark show the handshake, and refused versus timed out separates the causes of a failed connection ([1]) [inferred].
- More important: [Networking on a Linux server](../../site/subject.html?id=linux-net) `linux-net`: ss and lsof show whether a process holds a connection, and on which address ([1]).
- More important: [Inside Linux: signals, open files and tracing](../../site/subject.html?id=linux-inside) `linux-inside`: strace and lsof are named; it covers /proc and tracing ([1]).
- More important: [SQL](../../site/subject.html?id=sql) `sql`: SQL is in the named tools list ([1]).
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: Grafana and Prometheus are named as a plus ([1]).
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: gdb, perf, eBPF, Wireshark, Loki and Sentry are named and not in your CV ([13]).
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: customer onboarding is a named L1 issue, and onboarding materials are a named duty ([1]).
- More important: [Pay, references and the offer](../../site/subject.html?id=offer) `offer`: two references, usually former managers, come near the offer ([3]), and an L1 offer may land low in a wide range ([1] [13]).
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: an L1 title sits below your engineering level ([13]); the posting does not name it; no reports either way.
- Less important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`: the usual support rounds at other employers; no reports either way for Databento.
- Less important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the first round is probably with the hiring manager or a support lead [inferred]; no reports either way.
- Less important: [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`: Databento uses no external recruiters ([3]), but the one-minute introduction and "which rounds come next" still apply; no reports either way.
- Less important: [What do you know about our industry?](../../site/subject.html?id=ind-how) `ind-how`: the posting prefers familiarity with trading and market data ([1]); no industry subject covers market data, but Employer market: Databento does, so use its one-minute shape with those facts and the ones under Company facts; no reports either way.
- Less important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: market data and the deeper tools (gdb, perf, eBPF) can pass what you know; no reports either way.
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: plausible for a first point of contact, but not reported; no reports either way.
- Less important: [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`: not reported; no reports either way.
- Less important: [Lead an incident](../../site/subject.html?id=incident) `incident`: Databento runs a status page ([6]), but incidents are not named in the posting; no reports either way.
- Less important: [TLS and certificates](../../site/subject.html?id=tls) `tls`: a broken certificate chain is a common cause of a failed API call [inferred]; not named; no reports either way.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: billing is a named L1 issue and Databento prices by usage with credits ([1] [7]); this subject explains usage pricing for the industry, not a billing ticket; no reports either way.
- Less important: [AI tools, proctoring and disclosure in tests](../../site/subject.html?id=oa-ai) `oa-ai`: the FAQ says most take-homes were dropped because of AI ([3]), so if a written exercise or test comes, ask its AI rule first; no reports either way.
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: the FAQ says most roles no longer have one; where used, about an hour ([3]).
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: not named; no reports either way.
- Less important: [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`: only selected candidates are contacted, with no feedback before the first round ([3]), so a note before then gets no answer.

Changed on 2026-12-23 (review): `api-fault`, `api`, `http`, `reply`, `writing`, `explain` and `stories` moved above `signin` and `patterns`, since the API case and the written work decide the loop; `hire-fit` moved to Less important, because the posting does not name it; `ind-how` and `oa-ai` were added.

Missing from the site (checked 2026-12-23 with greps of site/data/subjects.js, the subject id list and the texts in site/data):
- Reading binary data: Databento's DBN format, hex dumps with xxd, and byte order. No match for xxd, endian or hex dump.
- gdb, perf and eBPF, named in the tools list: `linux-inside` covers strace and /proc; eBPF appears only in one line of a what-changed note, and gdb and perf commands appear nowhere.
- Developer community and DevRel work: answering in Slack and Reddit communities, and writing tutorials and blog posts for developers. No match for DevRel, developer advocate or Discord; `writing` covers help articles, runbooks and READMEs.
- Sentry and Loki, named as a plus: `monitoring` covers Prometheus and Grafana; Sentry has no match, and Loki appears only in a what-changed note about Promtail.

## Gaps and how to answer them (Less important)

- Databento's API, trading and market data are partial: the crypto AI agent on real-time market data APIs with an MCP server and RAG, but no Databento API or trading work ([13]). Read the public docs before the first call, then give the honest answer in the 15-minute version and say what you learned.
- Troubleshooting tools are partial: SQL, Linux, Bash and Postman, but Wireshark, tcpdump, ss, nc, strace, gdb, perf, eBPF, lsof, xxd and jq are not in your CV ([13]). Say which you have used, and what question each tool answers (`net-tools`, `linux-inside`).
- Observability is partial: Kubernetes services with logging and metrics at Volvo Cars, but Grafana, Prometheus, Loki and Sentry are not named in your CV ([13]). Say exactly that.
- DevRel is partial: you reviewed community pull requests for an 11,000+ star project, but have no blog posts or videos ([13]). Say so; tutorials are an occasional duty ([1]).
- Level: an L1 title sits below your engineering level ([13]). Lead with support automation (the 90% cut in support processing time), the market data agent, Python and API debugging ([13]); see `hire-fit`.
- An old listing, first posted 2026-03-23 ([13]): it may be always open. Ask how many people they plan to hire.
- Pay: the posted base is $65,000 to $150,000, benchmarked to Tier 1 locations, plus possible bonuses, commissions and equity ([1]); an L1 offer may land in the lower half ([13]). The form did not ask for pay ([13]). If asked for a number, give the one in report 161, section D, and keep it the same in every round.

## Sources (Can skip)

1. Databento on Greenhouse, "Technical Support Engineer (L1/Frontline Support)", https://job-boards.greenhouse.io/databento/jobs/7676362, first published 2026-03-23, updated 2026-12-18, open 2026-12-23 (saved copy: ../jds/161-2026-12-23_databento_technical-support-engineer-l1.md). employer page
2. Greenhouse public boards API, Databento (22 postings) and job 7676362 with its form, https://boards-api.greenhouse.io/v1/boards/databento/jobs?content=true and https://boards-api.greenhouse.io/v1/boards/databento/jobs/7676362?questions=true, read in full 2026-12-23 (read again at 16:09 EST: 22 postings, this job open). employer page
3. Databento, "Job applicant FAQ", https://databento.com/blog/job-applicant-faq, first published 2023-10-01; the page's structured data gives a last change (dateModified) of 2026-06-05; read in full 2026-12-23. employer page
4. Databento, "Careers", https://databento.com/careers, read in full 2026-12-23. employer page
5. Databento, "About", https://databento.com/about, read in full 2026-12-23. employer page
6. Databento, "Support", https://databento.com/support, read in full 2026-12-23. employer page
7. Databento docs, "FAQs", https://databento.com/docs/faqs, no dates on the articles, read in full 2026-12-23; and its article "MBP-1 vs. TBBO vs. BBO schemas", https://databento.com/docs/faqs/difference-between-mbp-and-tbbo, read in full 2026-12-23. employer page (docs)
8. Databento blog, Series C, https://databento.com/blog/series-c, published 2026-11-12, read in full 2026-12-23. employer page (release)
9. Databento help center, careers article, https://help.databento.com/en/articles/8924910-careers, HTTP 404 on 2026-12-23; read as a search summary only (a second summary on 2026-12-23 adds a take-home after the first round, then talks with 2 to 3 team members, and says the article was last updated more than two years ago). employer page
10. Built In, copy of the posting (shown as "Reposted 4 Months Ago"), https://builtin.com/job/technical-support-engineer-l1-frontline-support/8840841, read in full 2026-12-23. news and other (posting copy)
11. SiliconANGLE on the Series B, https://siliconangle.com/2026/07/09/market-data-platform-startup-databento-closes-97m-round-drawing-300m-investor-demand/, and Fortune, https://fortune.com/2026/07/09/christina-qi-left-a-hedge-fund-trading-7-billion-a-day-for-a-farm-in-utah-startup-raised-97-million-to-rival-bloomberg-lseg-databento/, published 2026-07-09; SiliconANGLE read in full 2026-12-23 (the $97 million, NEA as lead and the more than $300 million of demand), Fortune read as a search summary 2026-12-23. news
12. Glassdoor, Databento interview page and reviews (3 reports: late 2023, dated October 2023 in one search summary and December 2023 in another; December 2023; and one undated; plus statistics), https://www.glassdoor.com/Interview/Databento-Interview-Questions-E5650624.htm, https://www.glassdoor.com.ar/Entrevista/Databento-Entrevista-E5650624-RVW82776296.htm and https://www.glassdoor.fr/Entretien/Databento-Entretien-E5650624-RVW84842828.htm, page updated 2024-02-28, read as search summaries 2026-12-23. candidate report
13. Evaluation report 161, ../reports/161-databento-2026-12-23.md, 2026-12-23. local file
14. Tracker, ../data/applications.md, row 161 (Notes column), read 2026-12-23. local file
15. Research notes, ../../research_notes/Employer interview cards Acquia to ELLKAY/group-7-deepgram-boomi-databento-cordance-appfire.md, section 3, the search log and the method notes, 2026-12-23. local file

Mandarin sources: two searches on 2026-12-23 (search 30, Databento with Chinese terms for interview write-ups and 1point3acres; search 48, Databento with Zhihu and Xiaohongshu) found 0 interview posts ([15]). None found is a fact about these searches, not proof that no post exists.
