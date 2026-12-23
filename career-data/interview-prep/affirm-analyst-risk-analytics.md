# Interview Intel: Affirm, Analyst (Risk & Analytics)

**URL:** https://job-boards.greenhouse.io/affirm/jobs/7808667003
**Legitimacy:** Medium-High Confidence (employer's own board; open since July)
**Report:** [087](../reports/087-affirm-2026-12-22.md)
**Tracker:** #87, score 3.6/5, status Applied, applied 2026-12-22 (as of 2026-12-23; [2] [18])
**Researched:** 2026-12-23
**Sources:** about 8 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (not searched; 2 1point3acres thread titles on Affirm data analyst and credit risk analyst interviews appeared in a search and were seen but not read or linked), 0 other candidate reports, 6 employer pages, 7 news and other (about 8 candidate reports in all, 2 of them from 2025 or 2026). Every candidate report was read as search summaries, because Glassdoor refused automated reads; a Glassdoor role page and engineering pages were used for context only; Blind, Reddit and LeetCode Discuss were not searched; none covers Trust and Safety. Also 3 local files: the evaluation reports, a research note and the tracker.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: about 8 search summaries for Affirm analyst roles, dated 2022 to May 2026, agree on the pattern (screen, SQL, case, take-home, panel), but none is for Trust and Safety and Affirm publishes no steps.

The other Affirm application has its own card: [Affirm, Client Success Support Specialist II](affirm-client-success-support-specialist-ii.md); the company facts are the same.

## The 15-minute version (More important)

- The evidence is medium, and thin for this team: about 8 search summaries for Affirm analyst roles describe a recruiter screen, a hiring manager interview with SQL, a SQL round at about LeetCode-medium level, a business or risk case, often a take-home of 24 to 48 hours, and a virtual panel: about 4 to 5 stages (2022 to May 2026; [12]) [candidate reports only, about 8 reports]. None is for Trust and Safety, so every fraud question below is inferred from the posting [inferred from JD].
- What decides it: SQL plus fraud judgment, explained in plain words to product partners [inferred from JD] ([1]).
- Practice two things: a SQL funnel (application, identity check, approval, loan) with conversion by cohort and segment; and choosing a cutoff on a fraud score with precision, recall, false positive rate, approval rate and fraud loss [inferred from JD] ([1] [2]).
- The biggest gap: no payments or fraud work, which the posting lists first, and no online experiment named on the CV (as of 2026-12-22; [2]). Honest answer: say fraud is new, then show the nearest work: classifiers you improved and measured (patent classification from 62 to 71 percent accuracy), a Llama-based threat classifier at CrowdStrike, and your statistics training ([2]).
- For "why us": Affirm reported that a transformer-based underwriting model lifted end-to-end conversion 3.4 percent with credit losses flat (2026-11-05; [4]), and this posting asks you to improve identity and fraud conversion with experiments and model cutoffs (as of 2026-12-22; [1]).
- This is one of your two Affirm applications allowed until 2027-01-21 unless you say yes to more (as of 2026-12-22; [2]).

## Interview steps, in order (More important)

Typical: about 4 to 5 stages after the application; the time to offer is not reported, and one Analyst report (October 2025) called the process tedious, with long waits between steps (search summaries; [12]) [candidate reports only]. The steps come from nearby Affirm titles (Analyst, Data Analyst, Senior Risk Analyst, Credit Risk Analyst and one fraud-titled role), not from Trust and Safety.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or HR screen | Call; length not reported | Recruiter or HR | not reported; likely background and fit [inferred from JD] | [12] [candidate reports only] |
| 2 | Hiring manager | Interview with SQL questions; length not reported | The hiring manager; here likely Trust and Safety analytics | SQL; for this team, a fraud or identity scenario | [12] [candidate reports only]; scenario [inferred from JD] |
| 3 | SQL or technical round | About LeetCode-medium SQL; one Credit Risk Analyst wrote SQL on a whiteboard; no report names a platform (HackerRank, CodeSignal, Karat or other) | not reported | SQL; Python likely too | [12] [candidate reports only]; Python [inferred from JD] |
| 4 | Case and take-home | A growth analytics or risk case; take-homes of 24 or 48 hours with SQL plus data analysis, one followed by presenting the findings one to one | not reported | Metric sense and analysis; a clear recommendation [inferred from JD] | [12] [candidate reports only] |
| 5 | Virtual panel | Virtual, after the take-home (Data Analyst, May 2026); length not reported | Partners named in the posting: ML, Product, Engineering, data engineering | Collaboration; possibly a take-home presentation [inferred from JD] | [12] [candidate reports only]; who [inferred from JD] |

Before any call, AI tools help review applications (Greenhouse Talent Matching, and for some roles Gem AI Application Review), and humans make every hiring decision. Genuine recruiting email comes only from affirm.com or us.greenhouse-mail.io (read 2026-12-23; [3]).

## What each round tests, and how to prepare (More important)

### Recruiter or HR screen (Less important)
- Not described in detail by any report. Likely questions [inferred from JD]: why fraud and identity analytics; remote work with an in-person onboarding; being responsive and available during high-intensity moments (as of 2026-12-22; [1]).
- Follow-up depth: not reported.
- A strong answer links your SQL, Python and classifier work to fraud decisions in one minute. This posting shows no pay ([1]); if the form asked for a number, give the same one (see the tracker note).

### Hiring manager with SQL (More important)
- Reported: hiring manager SQL questions (Analyst, October 2025); one fraud-titled report from 2022 said the manager's questions had little to do with the posting, so treat it as an outlier ([12]) [candidate reports only].
- Likely questions [inferred from JD]: fraud and identity terms (synthetic identity, account takeover, first-party fraud against credit loss, chargebacks, step-up verification); how you would turn an analysis into business logic that raises identity and fraud conversion ([1]).
- Context to use: an Affirm investor letter says fraud risk is assessed alongside the credit decision and the models keep learning from past decisions (March 2025, search summary; [17]). An Affirm fraud ML manager posting describes representation learning and transformer methods alongside gradient-boosted trees (date not seen; [14]). In 2019 Affirm described checking date of birth, email, name, phone and the last four Social Security digits against one identity, and sometimes asking for ID documents (2019 source; the method may have changed; [15]).
- Follow-up depth: not reported; the summaries name SQL questions but not how far the manager pushed ([12]) [candidate reports only].
- A strong answer ties each fraud type to a signal, a metric and a control, and says which step (block, review, step-up check) costs the fewest good customers.

### SQL and Python round (More important)
- Reported: SQL at about LeetCode-medium level; whiteboard SQL for a Credit Risk Analyst ([12]) [candidate reports only].
- Likely questions [inferred from JD]: joins, window functions, a funnel from application to identity check to approval to loan, conversion by cohort and segment, de-duplication, date logic; a pandas analysis of a transactions or applications table.
- Follow-up depth: not reported; the summaries give the level (about LeetCode medium), not the follow-ups ([12]) [candidate reports only].
- A strong answer says what one row means before joining, checks the total after, and talks through each step.

### Case and take-home (More important)
- Reported case: name three metrics that measure a company's health, then say which one best captures Affirm's success and how to measure it (Analyst, Toronto, date not shown; [12]) [candidate reports only]. Take-homes: SQL exercises plus a data analysis part in 48 hours (June 2024), or a 24-hour turnaround followed by presenting the findings one to one; one Senior Risk Analyst spent two days on a case deck and was turned down without feedback ([12]) [candidate reports only].
- Likely questions [inferred from JD]: design an A/B test for a new identity verification step (sample size, significance, guardrail metrics such as fraud loss and approval rate); choose a cutoff on a fraud score; set tiered cutoffs by segment (new against repeat users, merchant, product) and keep them maintained.
- Numbers to know: GMV (gross merchandise volume, the value of purchases paid with Affirm) $14.4 billion, up 34 percent; 30-plus-day delinquency 2.9 percent, up 35 basis points from the prior quarter (quarter ended 2026-09-30; [4]).
- Follow-up depth: not reported. One take-home was followed by presenting the findings one to one ([12]) [candidate reports only], so be ready to defend each number in your own analysis [inferred].
- A strong answer ends with one recommendation and the number behind it, and names the trade-off between conversion and fraud loss. Keep a take-home small and finished rather than large.

### Virtual panel with partners (Less important)
- Reported: a virtual panel after the take-home (Data Analyst, May 2026; [12]) [candidate reports only].
- Likely questions [inferred from JD]: present a recommendation to a non-technical product partner; how you would work with ML on fraud strategies for new products, markets and user segments ([1]).
- Follow-up depth: not reported.
- A strong answer uses one slide, one recommendation and the trade-off in plain words.

## Values and the behavioral round (More important)

- Affirm's five values (careers page read 2026-12-23; [3]; the same names were recorded locally on 2026-12-16; [16]): People come first (weigh the effect on people's lives first); No fine print (be open and honest with customers and each other); It's on us (own your actions, do not deflect); Simpler is better (make complicated things simple); Push the envelope (keep innovating, take calculated risks, raise the bar).
- Reported behavioral themes: teamwork and culture fit, from engineering reports ([13]) [candidate reports only]. No behavioral question for analyst roles was found.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: No fine print and It's on us, an uncomfortable finding told plainly and owned [inferred from source 3].
  - [Reporting] KPI dashboards for Aden: Simpler is better, one clear view for decisions [inferred from source 3].
  - [Fine-Tuning] Patent classification at UC Berkeley Haas: a model you measured and improved, from 62 to 71 percent accuracy ([2]).
  - [Standards] Normalized CVE database at CrowdStrike: risk data at a security company.

## Company facts (Less important)

- (More important) What it sells, and to whom: clear, predictable ways to pay over time with "no hidden fees, no surprises", online, in store, by telesales and in the Affirm app, plus the Affirm Card; customers are consumers and the merchants who offer Affirm (as of 2026-12-22; [1]). It is public on NASDAQ as AFRM ([4]).
- (More important) The team: Risk & Analytics, working in Trust and Safety (fraud and identity). The role explores data to improve Trust and Safety products, runs the analysis of online experiments, turns analysis into business logic for identity and fraud conversion or fraud rates, builds frameworks for tiered cutoffs on proprietary fraud ML models, evaluates new data sources with data engineering, owns metrics and dashboards, and partners with ML, Product and Engineering. It asks for 1 to 2 years in customer risk management at a payments or financial company and fluent SQL and Python. Remote US; pay not posted (as of 2026-12-22; [1]).
- (More important) Latest quarter (ended 2026-09-30, filed 2026-11-05; [4]): GMV $14.4 billion, up 34 percent, the twelfth straight quarter above 30 percent; revenue $1,262.2 million, up 35 percent; operating income $187.1 million; net income $164.2 million; 28.7 million active consumers; 620.8 thousand active merchants, up 48 percent; Card GMV $3.3 billion, up 117 percent, with 6.0 million active cardholders.
- Risk and AI news, same release: a new Card-specific risk model; a shared AI gateway for model routing; the transformer underwriting model above; down payments from connected bank accounts; first Affirm Edge pilots expected in the first half of calendar 2027 ([4]). On the fiscal Q3 2026 earnings call (about May 2026 [inferred]), CEO Max Levchin said Affirm is not planning AI-related layoffs, and a headline says Affirm targets a further 10x in engineering productivity (search summary and headline; [7] [8]).
- Outlook: fiscal 2027 GMV above $65.25 billion and operating margin above 14.75 percent; CFO Rob O'Hare called 30 percent growth the floor (2026-11-05; [4] [5]). Fiscal 2026 GMV was $50.2 billion, against $36.7 billion in fiscal 2025 (search summary; [6]).
- Partners, 2026 (search summaries): Stripe expansion (2026-03-03), Adyen (March), Google Gemini and Search (May), Crate & Barrel (2026-10-01), Antom (2026-10-07) and an exclusive multi-year Sam's Club deal (2026-10-22) ([9] [10]); the fiscal Q1 2027 letter adds AliExpress, Farfetch and J.Crew ([4]). A 2025 loss: Klarna replaced Affirm in Walmart's OnePay app in March 2025; Walmart had been about 5 percent of Affirm's GMV in the second half of 2024 ([11]).
- No Affirm layoffs were found for 2025 or 2026. Great Place to Work certified, April 2025 to April 2026 ([3]).

## Five questions to ask (More important)

1. The posting mentions tiered cutoffs for proprietary fraud models. How are cutoffs set and reviewed today, and by which segments? [the posting's duties; [1]]
2. The fiscal Q1 2027 letter says a transformer underwriting model lifted conversion 3.4 percent with flat losses. Is fraud scoring moving the same way, and how do analysts work with ML on it? [the 2026-11-05 results; [4]]
3. Which new product or market needs fraud and identity strategy first: the Affirm Card, with 6.0 million cardholders and a new Card risk model, Affirm Edge, or new partners such as AliExpress? [the 2026-11-05 results; [4]]
4. In identity verification experiments, which metric settles the trade-off between conversion and fraud loss? [the posting's experiment duty; [1]]
5. The posting asks for availability during high-intensity moments. What do those look like: fraud attacks, peak shopping seasons, launches? [the posting; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst)

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql`: SQL at about LeetCode-medium level is the most reported item; it includes a signup funnel query and approval rate by channel and month.
- More important: [Credit and fraud risk](../../site/subject.html?id=credit) `credit`: covers this posting's tiered fraud cutoffs and what a cutoff trades away.
- More important: [Statistics and experiments](../../site/subject.html?id=stats) `stats`: the posting's online experiments.
- More important: [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`: the reported metric case, plus a loan application funnel and a drop in approvals to break down by step and segment.
- More important: [Machine learning basics](../../site/subject.html?id=ml) `ml`: precision and recall for fraud model cutoffs.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: fluent Python is required.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: take-homes of 24 to 48 hours are reported.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: you would define and own success metrics, such as funnel conversion.
- More important: [Payment networks](../../site/subject.html?id=payments) `payments`: payment processing basics are in the posting; its deeper reading, Ecommerce basics, explains where a drop in checkout conversion points.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: the posting asks you to explain findings to technical and non-technical audiences.
- More important: [Improve a dashboard](../../site/subject.html?id=dash) `dash`: the posting asks for actionable dashboards and reports.
- More important: [Products of six employers: Outreach, Affirm, Ramp, NetSuite, Rescale, Schneider Electric](../../site/subject.html?id=products) `products`: the posting asks you to understand how the product works; this covers Affirm's checkout and money flow.
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: the posting names collaboration, influence and juggling priorities; have a true story for each, and for No fine print and It's on us.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: the posting asks you to help data engineering maintain the pipelines for core datasets.
- Less important: [Analyst interviews, employer by employer](../../site/subject.html?id=rounds-analyst) `rounds-analyst`: the site's own notes on analyst loops, Affirm included.
- Less important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: fraud counts that differ between sources.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way; about 8 short summaries for Affirm analyst roles describe SQL rounds and never mention a puzzle, which is too thin to rule one out ([12]) [candidate reports only], and the posting asks for fluent Python ([1]).

Missing from the site:
- Fraud and identity types at a lender: synthetic identity, account takeover, first-party fraud against credit loss, step-up verification, and the identity check as a step in the application funnel: credit covers cutoffs and losses, and bizcase covers the other funnel steps, but no text covers fraud types or the identity step; the site has no match for synthetic identity, first-party fraud or step-up checks.
- How fraud loss is measured: chargebacks, disputes and confirmed fraud labels, and how long the labels take to arrive: products explains a dispute from the merchant's side, and two exercises mention chargebacks in passing, but nothing covers how fraud loss is counted or how late the labels come.

## Gaps and how to answer them (Less important)

- 1 to 2 years in customer risk management at a payments or financial company (required; missing; [2]): "I have not worked in payments fraud. The closest work is risk-adjacent: a Llama-based threat classifier at CrowdStrike, and an AI agent on real-time crypto market data."
- Online experiments and conversion analysis (required; partial; [2]): "My statistics training covers test design, but no A/B test is on my CV. Here is how I would design one for a new identity check."
- Payment processing and risk trends (required; missing; [2]): "This is new to me." Then show the basics the report lists, learned for this interview: authorization, chargebacks, synthetic identity, account takeover.
- Also flagged in the report: a likely SQL or Python technical screen, pay not posted, and a posting open since July, which may mean an always-open requisition ([2]).

## Sources (Can skip)

1. Affirm, "Analyst" posting (Risk & Analytics), Greenhouse 7808667003, https://job-boards.greenhouse.io/affirm/jobs/7808667003, first published 2026-07-23, updated 2026-12-22; saved copy ../jds/087-2026-12-22_affirm_analyst.md (fetched 2026-12-22), read 2026-12-23. employer page
2. Evaluation reports 087 and 147, ../reports/087-affirm-2026-12-22.md and ../reports/147-affirm-2026-12-22.md, 2026-12-22, read 2026-12-23. local file
3. Affirm, Careers page, https://www.affirm.com/careers, undated, read 2026-12-23. employer page
4. Affirm Form 8-K, fiscal Q1 2027 results and shareholder letter (via last10k), https://last10k.com/sec-filings/afrm/0001628280-26-071005.htm, filed 2026-11-05, read 2026-12-23. employer page (investor filing)
5. Zacks, "Affirm Q1 earnings call highlights: 30% growth goal and credit risks", https://zacks.com/stock/news/3025879/affirm-q1-earnings-call-highlights-30-growth-goal-and-credit-risks, November 2026, seen 2026-12-23 as a search summary. news
6. Affirm Form 10-K for fiscal 2026, https://www.sec.gov/Archives/edgar/data/0001820953/000162828026059279/afrm-20260630.htm, fiscal year ended 2026-06-30, seen 2026-12-23 as a search summary. employer page (investor filing)
7. American Banker, "Affirm's Levchin rejects AI layoffs", https://www.americanbanker.com/payments/news/affirms-levchin-does-not-plan-ai-layoffs, about May 2026 (date not seen), seen 2026-12-23 as a search summary. news
8. Seeking Alpha, "Affirm targets 10x further engineering productivity as it rules out AI-related layoffs", https://seekingalpha.com/news/4589938-affirm-targets-10x-further-engineering-productivity-as-it-rules-out-ai-related-layoffs, 2026 (date not seen), headline only. news
9. Business Wire, "Affirm expands Stripe partnership", https://businesswire.com/news/home/20260303380950/en/Affirm-expands-Stripe-partnership, 2026-03-03, seen 2026-12-23 as a search summary. news
10. FF News, Affirm company page (news list), https://ffnews.com/companies/affirm, items dated March to October 2026, seen 2026-12-23 as a search summary. news
11. NBC News, "Klarna, nearing IPO, plucks lucrative Walmart fintech partnership from rival Affirm", https://www.nbcnews.com/business/business-news/klarna-nearing-ipo-plucks-lucrative-walmart-fintech-partnership-rival-rcna196764, March 2025, seen 2026-12-23 as a search summary. news
12. Glassdoor, Affirm analyst-family interview reports (employer E823564): https://www.glassdoor.co.uk/Interview/Affirm-Sr-Risk-Analyst-Interview-Questions-EI_IE823564.0,6_KO7,22.htm, https://www.glassdoor.com/Interview/Affirm-Interview-E823564-RVW92265702.htm and https://www.glassdoor.ca/Interview/Affirm-Interview-E823564-RVW99115576.htm, dated 2022 to May 2026 where shown, seen 2026-12-23 as search summaries. candidate report
13. Glassdoor, Affirm software engineer interview pages, https://www.glassdoor.com/Interview/Affirm-Software-Engineer-Machine-Learning-Interview-Questions-EI_IE823564.0,6_KO7,41.htm, dates not shown, seen 2026-12-23 as search summaries; context only. candidate report
14. Affirm, "Manager, Machine Learning Engineering (Fraud)" posting, https://job-boards.greenhouse.io/affirm/jobs/7710178003, date not seen, seen 2026-12-23 as a search summary. employer page
15. PYMNTS, "Inside Affirm's ID Verification And Fraud Prevention Techniques", https://www.pymnts.com/authentication/2019/affirm-id-verification-fraud-prevention-techniques/, 2019, seen 2026-12-23 as a search summary. news (older; the method may have changed)
16. Local research note, ../../research/12-solutions-engineer-hiring.md (Affirm values and client success findings), 2026-12-16, as cited in the group research notes of 2026-12-23. local file
17. Affirm investor letter (PDF), https://investors.affirm.com/node/11866/pdf, March 2025 per the summary, seen 2026-12-23 as a search summary. employer page (investor material)
18. Tracker, ../data/applications.md, row 87 (Notes column), read 2026-12-23. local file
