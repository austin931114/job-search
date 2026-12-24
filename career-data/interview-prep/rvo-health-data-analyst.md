# Interview Intel: RVO Health, Data Analyst (Optum Perks)

**URL:** https://job-boards.greenhouse.io/rvohealth/jobs/4765429005
**Legitimacy:** High Confidence
**Report:** [050](../reports/050-rvo-health-2026-12-18.md)
**Tracker:** #50, score 3.5/5, status Applied (as of 2026-12-23); applied 2026-12-18 ([20])
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews (interview reports, read as search summaries) plus 2 Glassdoor reports from other health employers used for shape only, 0 Blind posts (not searched), 0 Reddit threads (searched; none returned), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 0 other candidate reports, 7 employer pages, 8 news and other (6 candidate reports in all, 2 of them from 2025 or 2026); plus 2 repository files. Blind and Indeed were not searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: one April 2026 analyst report gives the steps but no questions; the other reports are for other roles (marketing in June 2026, UX research in 2023) or undated.
**Process in one line:** recruiter call, hiring manager, team interview, a technical interview rated average, then an executive interview, about 5 rounds (1 analyst report, April 2026); a June 2026 marketing candidate's 4 rounds took over a month; one round may be in person in Charlotte, NC.
**Study first:** [SQL](../../site/subject.html?id=sql), [A/B tests: design, pitfalls and the readout](../../site/subject.html?id=stats), [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics)
**Biggest risk:** the strategic half of the job (experiments, decision engines, LTV, retention and churn) is missing from your CV, and the hiring manager and executive rounds are where it will be tested.

## The 15-minute version (More important)

- What decides it: the posting says "you won't be a ticket-taker". The Optum Perks analyst builds single-source-of-truth reporting and models in dbt or a semantic layer, and also designs decision engines, reviews on-site tests and experiments, and owns LTV, retention and churn (as of 2026-12-18; [1]). Show both halves: trusted data, then decisions made with it.
- The steps: recruiter, hiring manager, team, a technical interview the candidate rated average, then an executive (as of 2026-04; [4]) [candidate reports only]. The form says the process may include an in-person interview and asks whether you can come to an office in Charlotte, NC (as of 2026-12-23; [1] [2]). Ask early whether that trip is required and paid.
- The one exercise: SQL for monthly cohort retention of Optum Perks users. Define "retained" first (a second fill, a return visit), build cohorts by first-use month, and check that cohort sizes add up to the total. Then read an A/B test of a coupon page and say ship or not, with reasons [inferred from JD].
- Biggest gap and answer: experiments and unit economics (as of 2026-12-18; [2]). Say: "I have not run product experiments. I have built and checked the data that decisions rest on. To read a test, I fix one main metric in advance, size the sample from the smallest change worth acting on, watch guardrail metrics, and do not stop early because the result looks good."
- How Optum Perks earns money: the card is free to users, and each time a discount card is used, the pharmacy pays the company that arranged the discount (as of 2026-12-23; [16]); the card draws on the price negotiations of Optum Rx, a pharmacy benefit manager (as of 2026-12-23; [17]). So LTV here rests on repeat fills, not subscriptions [inferred].
- Values: use the exact names: "Ask why first.", "Pave new roads.", "No one's an island.", "Act with conviction." and "Tend the soil." (as of 2026-12-23; [3]). Have one story for each.
- Pay, place and timing: $70,000 to $95,000 by location, so the low end is under your $80,000 floor and the top under your usual target; the posting is tagged both "Remote- US" and "#LI-Hybrid"; RVO plans to fill the job by 2027-02-18 (as of 2026-12-23; [1]). Ask for the Northern Virginia band and whether the job is fully remote at the first call.
- Why RVO Health: consumer health at scale (Healthline Media, Healthgrades, Optum Perks; over 40 million people a month, as RVO's own pages and this posting say as of 2026-12-23; [1] [3]) and a push into AI, such as the Healthline AI agent launched on 2026-06-04 (as of 2026-06-04; [12]).

## Interview steps, in order (More important)

Typical: about 4 to 5 rounds; a marketing candidate's process took about four rounds over more than a month and felt a little long (as of 2026-06; [5]), and a Senior UX Researcher had interviews cancelled several times before hearing that someone else was hired (as of 2023-07; [6]) [candidate reports only]. Dataford, an aggregator, rates RVO Health interviews 5.1 out of 10 for difficulty from 40 reports (as of 2026; [9]). RVO plans to fill this job by 2027-02-18 (as of 2026-12-18; [1]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | Phone; length not reported | Recruiter | Background, pay, remote or hybrid, the Charlotte trip, start date | [4] [candidate reports only]; form [2] |
| 2 | Hiring manager | Not reported | Likely the Optum Perks analytics lead [inferred] | One project end to end; how you would set up retention and LTV | [4]; [inferred from JD] |
| 3 | Team interview | Not reported | Other data staff and partners [inferred] | Tracking with engineers; one source of truth | [4]; [inferred from JD] |
| 4 | Technical interview | Rated average; length and platform not reported | Not reported | SQL, and probably a metrics or experiment case [inferred from JD] | [4] |
| 5 | Executive interview | Not reported | A business leader [inferred] | A finding turned into a recommendation; values | [4] |

Which round, if any, happens in Charlotte is not reported (as of 2026-12-23; [2] [4]).

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Reported: basic screening questions (year not visible; [5]) [candidate reports only]. A 2026 prep guide for RVO software engineers says to have a two-minute resume summary, a reason for RVO, pay expectations and a start date (as of 2026; [10]); it is a prep site, not a candidate.
- Likely [inferred from JD]: Can you interview in Charlotte? Which warehouse and BI tools have you used? Why a consumer health company?
- Your angle: the posted pay is $70,000 to $95,000 and depends on location (as of 2026-12-18; [1]). Ask for the band for a remote hire in Northern Virginia and aim at the upper part. Ask what the "#LI-Hybrid" tag beside "Remote- US" means (as of 2026-12-18; [1]).

### Hiring manager (More important)
- Reported (1 report, marketing role): how you multitask and set priorities; follow-ups: not reported (as of 2026-06; [5]) [candidate reports only].
- Likely [inferred from JD]: "Walk me through one project end to end." "How would you define retention and LTV for Optum Perks?" Follow-ups: what counts as retained for a free card that some people use once a year; revenue per fill; the churn window; cohorts; the range of uncertainty you would show.
- Your angle: lead with the [Data Accuracy] Lost rows in the Proptimal extraction pipeline story (40 to all 301 rows). For priorities, a story is not in the story bank yet: a week when requests competed, the rule you used and who you told.

### Team interview (Less important)
- No reports of its content. Likely [inferred from JD]: "Engineering is adding a feature. What tracking do you ask for?" Follow-ups: event names and properties; who owns the spec; how you test the events before launch. "Two dashboards disagree on monthly users." Follow-ups: definitions, time zones, filters, the source table, and recording the agreed definition in the semantic layer.
- Your angle: [Automation] Validation automation at Stampin' Up! (checks on every load) and [Standards] Normalized CVE database at CrowdStrike (one consistent form).

### Technical interview (More important)
- Reported: rated average; questions, length and platform not reported (as of 2026-04; [4]) [candidate reports only]. At other health employers, a Ro data analyst had SQL and case questions, and a Health Catalyst candidate had SQL in every interview plus a SQL take-home (years not visible; [7]) [candidate reports only].
- Chains to prepare [inferred from JD]:
  - Cohort retention in SQL. Follow-ups: users with no account; duplicate users; proving cohort sizes add up to the total.
  - "We tested a new coupon page. Ship it?" Follow-ups: the main metric (claims per visitor); sample size and test length; guardrails; a novelty effect; groups of uneven size; looking at results too early.
  - "What is a decision engine, and how would you check that one works?" Follow-ups: rules versus a model; a holdout group that does not get it; which metric proves value.
- A take-home: no reports either way. Python or R is preferred, not required (as of 2026-12-18; [1]); both are on your CV.

### Executive interview (More important)
- Reported: it is the last step; content not reported (as of 2026-04; [4]) [candidate reports only].
- Likely [inferred from JD]: "Prescription savings per user fell last month. Why?" Follow-ups: the mix of drugs and pharmacies, the season, a tracking break, and what you would recommend. Also why RVO, and one story per value.
- Your angle: answer first, then the evidence, then the next step and its risk, in plain words. Expect repeated questions across rounds; one candidate said the third round repeated many earlier ones (year not visible; [5]) [candidate reports only]. Answer fully again rather than pointing back.

## Values and the behavioral round (More important)

RVO Health's company page names five values; meanings are paraphrased (as of 2026-12-23; [3]):
- "Ask why first.": question the direction and ask hard questions. Story: [Data Accuracy] Lost rows in the Proptimal extraction pipeline, where you compared counts with the source before trusting the output.
- "Pave new roads.": set bold goals and find new paths through the unknown. Story: [Agentic] Human-in-the-loop LLM agent at Proptimal, built with no precedent, where the model proposes and a deterministic engine computes every number.
- "No one's an island.": value team effort and different views, and speak directly and with respect. Story: [Community] Guiding the Aden/Hive open-source project (clear feedback on outside pull requests).
- "Act with conviction.": make bold bets, act decisively, give candid feedback. Story: [Leadership] Technical lead and product owner at Proptimal; add a real decision you made before all the facts were in, which the story bank still needs.
- "Tend the soil.": help people grow and be authentic. Not in the story bank yet: a person who was stuck and what you did, or how you taught yourself a new tool.

The posting adds its own picture: the best analysts are entrepreneurial, are handed the business question, and are trusted to design and run the answer themselves (as of 2026-12-18; [1]). No report describes RVO's behavioral questions (as of 2026-12-23; [4] [5]).

## Company facts (Less important; the first three bullets More important)

- (More important) What it is: a joint venture of Red Ventures and UnitedHealth Group's Optum, formed in July 2022 (older source, 2022, still true as history; [15]), based in Charlotte, NC. Brands: Healthline Media (Healthline, Medical News Today, Psych Central, Greatist, Bezzy), Healthgrades, Optum Perks, Wellos and virtual coaching (as of 2026-12-23; [3]). RVO's monthly audience figures differ by date. What it states now, on its home and company pages and in this posting, is over 40 million people a month (as of 2026-12-23; [1] [3]); a June 2026 release said nearly 63 million (as of 2026-06-04; [12]). Quote the 40 million figure. (Review 2026-12-23: this said the June 2026 figure was the newest; the posting read 2026-12-18 and the pages read 2026-12-23 are newer.)
- (More important) The team: an embedded analyst inside the Optum Perks business unit, between engineering and executive business leaders, setting up tracking upstream and using AI tools to work faster (as of 2026-12-18; [1]). Optum Perks offers prescription savings and virtual care for over 45 health needs (as of 2026-12-23; [3]); its site says about 18.6 million people have used the discount card, saving over $1.7 billion (as of 2026-12-23; [21]).
- (More important) Leaders and direction: the CEO is Jeff Hallock according to business directories (CB Insights, ZoomInfo); no RVO Health page read names him (as of 2026-12-23; [18]). RVO launched a Digital Health Services division for drug makers and other health organizations (as of 2025-08-07; [11]). Its B2B platform, Fullspan Health, partnered with Ada Health on clinical AI (as of 2025-10-21; [13]) and launched Healthline AI, a health-specific AI agent (as of 2026-06-04; [12]). RVO bought Vincere Health, whose engagement and incentive tools support its tobacco and weight programs (release undated; [14]).
- Stability: no news of RVO layoffs was found (as of 2026-12-18; [2]), and a new search on 2026-12-23 found none either. Employee reviews from September 2025 and 2026 describe repeated quiet layoffs (as of 2026; [8]) [employee reviews only]. Revelio estimates 861 staff in June 2026, down from 955 in 2025 and 1,088 in 2024 (as of 2026-06; [19]); other headcount figures conflict.

## Five questions to ask (More important)

1. "Which decisions would this analyst own first at Optum Perks: offer logic, on-site tests, or retention?" ([1])
2. "How are retention, churn and LTV defined for a free card user who may fill once a year, and who agreed those definitions?" ([1] [16])
3. "What is the stack (warehouse, dbt, LookML or another semantic layer), and who owns the models?" ([1])
4. "How do experiments run here: the tool, typical sample sizes, guardrail metrics, and who reviews the read-out?" ([1])
5. "Is the in-person interview in Charlotte required, is travel covered, and what is the pay band for a remote hire in Northern Virginia?" ([1] [2])

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst).

- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: 2+ years of advanced SQL is the first requirement; cohorts, windows and ratios.
- More important: [A/B tests: design, pitfalls and the readout](../../site/subject.html?id=stats) `stats`: test design, sample size, guardrails and holdouts; the main gap.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: LTV, retention, churn and cohorts.
- More important: [Data modeling](../../site/subject.html?id=model) `model` and [dbt](../../site/subject.html?id=dbt) `dbt`: models in dbt or a semantic layer; dbt is partial on your CV.
- More important: [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`: the likely executive question.
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: the executive round.
- More important: [Analyst interviews: what each employer does](../../site/subject.html?id=rounds-analyst) `rounds-analyst` (it has an RVO row), [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Walk me through your project](../../site/subject.html?id=project) `project`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- More important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health`: a ready RVO Health sentence for "What do you know about our industry?", and the consumer health privacy laws beyond HIPAA, such as Washington's My Health My Data Act (added to the site 2026-12-23).
- More important: [Health plans, networks and the numbers behind them](../../site/subject.html?id=hc-plans) `hc-plans`: how Optum Perks earns per fill through the pharmacy benefit manager, and the funnel and per-fill numbers behind LTV.
- More important: [Analytics event tracking: the tracking plan and proving each event fires](../../site/subject.html?id=events) `events`: the posting asks you to set up tracking upstream: what to log, who owns the spec, how events are tested.
- More important: [Privacy laws beyond HIPAA](../../site/subject.html?id=privacy-laws) `privacy-laws`: what consumer health privacy laws require of marketing data from health sites and apps.
- More important: [Tableau and Looker](../../site/subject.html?id=looker) `looker` (LookML, Tableau, Looker and Power BI are named), [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` (BigQuery, Snowflake or Redshift), [Practical code on messy data](../../site/subject.html?id=code-data) `code-data` (Python or R), [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata` and [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` (AI assistants with checking): all named in the posting.
- Less important: [Improve a dashboard](../../site/subject.html?id=dash) `dash`; [Data quality](../../site/subject.html?id=quality) `quality`; [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`; [Explain it in plain words](../../site/subject.html?id=explain) `explain`; [Break down a vague problem](../../site/subject.html?id=vague) `vague`; [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` (no reports either way); [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`; [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` and [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit` (the posted top is below your target); [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Attribution: who gets credit for pipeline and revenue](../../site/subject.html?id=attribution) `attribution`: the attribution part of marketing analytics for RVO's brands.
- Can skip: none; no source shows a round that leaves out a posting topic.

Missing from the site:
- Health content and marketing analytics, the core of RVO's brands: search traffic, and conversion from an article to a coupon. The site covers the steps from a drug search to a fill.
- Decision engines, a named duty: rules or models that pick an offer, and how to prove they work.

## Gaps and how to answer them (Less important)

- Experiments, decision engines and unit economics (high importance, missing; as of 2026-12-18; [2]): use the 15-minute answer, then show you can define LTV for a per-fill business on the spot.
- dbt and LookML (partial; as of 2026-12-18; [2]): describe the modular SQL, tests and shared definitions you have built, and say dbt and LookML are the tools you would adopt; do not claim production dbt you have not done.
- Pay and level: the job asks 2+ years and pays $70,000 to $95,000 by location (as of 2026-12-18; [1]). If asked why you want it, say what draws you (owning decisions on a growing consumer health product), and ask for the Northern Virginia band at the recruiter screen ([2]).

## Sources (Can skip)

1. RVO Health on Greenhouse, "Data Analyst", https://job-boards.greenhouse.io/rvohealth/jobs/4765429005, read 2026-12-18, and again 2026-12-23 through Greenhouse's public API: still open, text, pay and form unchanged ([saved copy](../jds/050-2026-12-18_rvo-health_data-analyst.md)). employer page
2. Evaluation report 050, [../reports/050-rvo-health-2026-12-18.md](../reports/050-rvo-health-2026-12-18.md), 2026-12-18 (form questions, CV match, news search). repository file
3. RVO Health, Company, https://www.rvohealth.com/company, accessed 2026-12-23. employer page
4. Glassdoor, review RVW103531738 (analyst, April 2026), https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm, search summary, 2026-12-23. candidate report
5. Glassdoor, RVO Health interview questions (marketing role; a basic screen with a repeating third round), https://www.glassdoor.com/Interview/RVO-Health-Interview-Questions-E7975232.htm, with review RVW104220754 (marketing, 2026-06-02, about four rounds over more than a month), https://www.glassdoor.co.uk/Interview/RVO-Health-Interview-E7975232-RVW104220754.htm, search summaries, 2026-12-23. candidate reports
6. Glassdoor Italy, review RVW78166195 (Senior UX Researcher, interviews cancelled several times), https://www.glassdoor.it/Colloquio/RVO-Health-Colloquio-E7975232-RVW78166195.htm, 2023-07-12, search summary. candidate report
7. Glassdoor, Ro Health RVW93846490 and Health Catalyst RVW21644156 (other employers, shape only), https://www.glassdoor.co.uk/Interview/Ro-Health-Interview-E785590-RVW93846490.htm and https://www.glassdoor.com/Interview/Health-Catalyst-Interview-E746219-RVW21644156.htm, search summaries. candidate reports
8. Glassdoor, RVO Health employee reviews RVW100235093 and RVW104648182, https://www.glassdoor.de/Bewertungen/Bewertungen-RVO-Health-E7975232-RVW100235093.htm and https://www.glassdoor.nl/Reviews/Werknemer-review-RVO-Health-E7975232-RVW104648182.htm, search summary. other
9. Dataford, RVO Health interview guide (aggregate of 40 reports), https://dataford.io/interview-guides/rvo-health, 2026, search summary. other
10. PracHub, RVO Health software engineer guide 2026, https://prachub.com/interview-guide/rvo-health-software-engineer-interview-questions-guide-2026, search summary. other
11. RVO Health press, Digital Health Services division, https://www.rvohealth.com/press/new-dtc-division, 2025-08-07, search summary. employer page
12. PR Newswire, Fullspan Health launches Healthline AI, https://www.prnewswire.com/news-releases/fullspan-health-launches-healthline-ai-a-health-specific-agent-for-trusted-answers-that-lead-to-action-302791774.html, 2026-06-04. news
13. Ada Health, partnership with Fullspan Health, https://about.ada.com/?p=13649, 2025-10-21, search summary. news
14. RVO Health press, RVO Health acquires Vincere Health, https://rvohealth.com/press/rvo-health-acquires-vincere-health, undated. employer page
15. Axios Pro, UnitedHealth Group, Optum and Red Ventures form RVO Health, https://www.axios.com/pro/health-tech-deals/2022/07/11/uhg-optum-red-ventures-rvo-joint-venture-healthline-healthgrades, 2022-07-11, older source. news
16. Optum Perks blog, how prescription discount cards work, https://perks.optum.com/blog/how-do-prescription-discount-cards-work, 2026, accessed 2026-12-23. employer page
17. Optum Perks help, how to use, https://perks.optum.com/help/how-to-use, accessed 2026-12-23. employer page
18. CB Insights, RVO Health people, https://www.cbinsights.com/company/rvo-health/people, and ZoomInfo, RVO Health leadership, https://www.zoominfo.com/executives/rvo-health/566158356, search summaries, 2026-12-23. other
19. Revelio Labs, RVO Health employees, https://www.reveliolabs.com/companies/rvo-health/employees, data as of June 2026, accessed 2026-12-23. other
20. Tracker row #50, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
21. Optum Perks blog, discount cards and pharmacies, https://perks.optum.com/blog/drug/discount-card-pharmacy, accessed 2026-12-23. employer page
