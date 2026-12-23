# Pass 2, group 5: CircleCI, Coinbase, Comcast (FreeWheel) and Confiant

Researched 2026-12-23; facts are as of that date. This is a second pass on five interview cards. Before searching I read the first-pass notes (`group-5-circleci-coinbase-comcast-confiant.md`) and, in each card, the sections "Interview steps, in order" and "What each round tests" [56]. This pass adds only three things the first pass did not search: (a) the questions candidates report, by round, with how deep the follow-ups went; (b) Mandarin-language sources (1point3acres, Zhihu, Xiaohongshu, plus V2EX and Nowcoder where they came up); (c) the employers' own interview prep pages. Each employer section ends with what contradicts the card.

**Labels** (same as the first pass): [P] employer page. [C] candidate report. [S] prep site or aggregator. [SS] read only as a search-engine summary. [candidate reports only] the claim rests only on candidate reports. [inferred] my inference. [older source, year] used only for a count or for a fact that has not changed. "Read in full" means I opened the page. For 1point3acres, "summary read" means I opened the thread page, but the site shows only a title, tags, the interview period and its own short summary; the details sit behind a login, which I did not use. Numbers in square brackets point to the Sources list at the end.

**Reading limits today.**
- Glassdoor was not opened (it returns HTTP 403 to direct reads), so every Glassdoor item is a search summary.
- 1point3acres forum pages (`/bbs/`) returned HTTP 403. Its interview section (`/interview/`) was readable, but only as titles, dates, tags and a short summary per thread.
- Interview Query, DataInterview and TechPrep returned HTTP 429. hackingthecaseinterview returned HTTP 403. coinbase.com refuses automated reads, and the Wayback Machine was unavailable to my page reader today.
- No question wording from any online test is recorded here. No take-home submissions were looked for or linked. No recruiter names or emails are recorded.

## Search log

All 16 of my 16 WebSearch calls were used. Page reads are not counted here; each one is in the Sources list with how it was read.

1. `Coinbase 面经 data analyst analytics 数据`, limited to 1point3acres.com. 4 Coinbase data science or machine learning threads, 1 senior engineer thread, 5 tag pages.
2. `FreeWheel 面经 data engineer`, limited to 1point3acres.com. FreeWheel tag pages and company profile; no FreeWheel data engineer report; the rest were Meta data engineer threads.
3. `飞维美地 FreeWheel 面试 数据工程师`. A 2019 V2EX hiring post, two 1point3acres threads, Interview Query guides, the 2017 Glassdoor review.
4. `Coinbase 面试 经验 小红书 知乎 数据分析`. No Zhihu or Xiaohongshu page. Two more 1point3acres data science threads, Glassdoor reviews, DataInterview guides, a Coinbase data blog post.
5. `FreeWheel 北京 面试经验 大数据 牛客 知乎`. No Nowcoder or Zhihu page. Seven V2EX FreeWheel hiring posts and the 2022 1point3acres thread.
6. `Coinbase data analyst interview 2025 SQL case study rounds`. 1point3acres data analyst and analytics threads, two PracHub data scientist reports, a PracHub guide, Glassdoor reviews, prep guides.
7. `Coinbase analytics engineer interview prachub OR jointaro OR prepfully`. No PracHub, Jointaro or Prepfully page for analytics engineering; prep guides and the Blind post the card already uses.
8. `Coinbase operations specialist interview work trial presentation glassdoor 2025`. Glassdoor operations, analyst and strategy reviews, two Blind threads, Coinbase's guide.
9. `CircleCI support engineer interview questions 2025 2026`. Glassdoor reviews (newest support review 2023, per the summary), two 2026 prep guides, job listings.
10. `CircleCI hiring process candidates "how we hire" interview stages`. CircleCI's 2023 and 2020 posts, a 2019 Increment interview, TechPrep (2026), Glassdoor pages.
11. `Coinbase candidate interview prep guide 2026 non-engineering work trial tips careers`. Coinbase's 2024 guide, an older engineering post, prep sites; no newer Coinbase page.
12. `FreeWheel data engineer interview questions glassdoor 2025 Spark SQL`. Interview Query's 2025 guide and the 2017 review; nothing newer.
13. `Comcast data engineer interview 2025 HackerRank questions rounds reddit blind`. Glassdoor reviews and prep sites; no Reddit or Blind thread.
14. `Comcast careers interview tips hiring process what to expect candidates`. Third-party guides and Glassdoor; no Comcast prep page.
15. `Confiant interview process glassdoor support engineer OR detection engineer questions`. The same 3 Confiant reviews and a generic prep page.
16. `CircleCI 面试 OR Confiant 面试 面经 知乎 小红书`. No Zhihu or Xiaohongshu page for either employer; CircleCI English guides and Glassdoor only.

---

## 1. CircleCI, Support Engineer (tracker row 22)

### Takeaway

There is still no 2025 or 2026 report for any CircleCI support role, in English or Mandarin. What is new is about engineers: a 2026 prep-site retelling built on 6 candidate reports describes a 45-minute behavioral hiring manager screen, then either live coding and testing with two engineers or a 90-minute round building a product with AI tools [3] [SS]. 1point3acres lists 2 CircleCI software engineer posts (2022 and 2025) and none for support [4]. CircleCI's careers page has no hiring or prep page [6]; its only process guide is still the 2023 engineer post the card already uses. Two Glassdoor search summaries now disagree with the card's row 4, and one says the support page's reviews run to 2023, not 2021 [1].

### Reported questions by round

Support and customer-facing roles (nearest by title):
- Screen, round not named: describe your experience in a customer-facing support role (2019), and your experience with customers (2023) (Glassdoor Support Engineer page, read as a search summary, as of 2026-12-23; [1]) [candidate reports only]. The 2019 item is already in the card; the 2023 item is new.
- Customer engineer (January 2021): relaxed interviews about background, culture fit, HR topics and customer support background ([2], search summary) [candidate reports only; older source, already in the card].

Engineers (nearest recent, 2024 to 2026):
- A recruiter intro of about 30 minutes, a hiring manager screen of about 60 minutes, then deep-dive interviews; 1 to 6 weeks in all (Glassdoor reviews from 2024, read as a search summary; [2]) [candidate reports only]. Corrected on 2026-12-23 (review): the 30 and 60 minute figures are from a June 2024 engineering manager review, and the process lengths found for other roles are 2 to 6 weeks (2024 and 2025), once about two months; none gave 1 week (see the review below).
- A 45-minute behavioral hiring manager screen; then either a technical video interview with practical coding tasks, done live with two engineers and including tests, or a 90-minute round building a small product with AI tools. The site says CircleCI asks fewer LeetCode-style problems than many companies and cares more about practical engineering (TechPrep, 2026, based on 6 candidate reports; read as a search summary because the page returned HTTP 429 twice; [3]) [prep-site retelling; candidate reports only].
- Software engineer video interview, April to June 2025, titled as being about technical challenges; posted 2025-07-02; details behind a login (1point3acres; [4]) [candidate reports only].
- A 2026 guide claims a 60-minute medium algorithm phone screen, then a virtual onsite with 2 coding rounds, 1 system design round (multi-tenant build scheduling, log streaming with backpressure, caching), 1 deep-dive and 1 behavioral round on owning outages and incident communication (techinterview.org, updated 2026-07-12, read in full; [5]). It cites no candidate report and no employer page, and it conflicts with CircleCI's own rule against whiteboard puzzles and with [3] [prep site, unsourced].

### Follow-up depth

- Support: no source I found describes follow-up depth. The card's "not reported" stands.
- Engineers: no candidate-based source describes it. The unsourced 2026 guide says interviewers push on edge cases such as runaway jobs, log order after a container restarts, cache poisoning and how far a sandbox escape could reach ([5]) [prep site, unsourced; platform engineering roles].
- How decisions are made: each interviewer rates the candidate privately within 24 hours, then the group discusses ([9]) [SS; older source, 2019, used because CircleCI has published nothing newer on this].

### Mandarin sources

- 1point3acres: 2 posts, both software engineer, none for support: a full-time onsite (April to June 2022, posted 2022-04-26) and a video interview about technical challenges (April to June 2025, posted 2025-07-02). Titles and tags only; details behind a login ([4]).
- Zhihu and Xiaohongshu: none found (search 16).
- Count: 2 posts, 0 for support, 1 from 2025.

### Employer prep pages

- Careers page (read in full on 2026-12-23): no hiring process, no candidate advice and no FAQ. The only candidate link goes to open roles. It does not mention AI in hiring (the posting does) ([6]) [P].
- How we interview engineers at CircleCI (updated 2023-08-10): already in the card. Today's search summary repeats that CircleCI moved all applicants to a structured, behavior-based process and that the last step is a wrap-up with the hiring manager or a department director ([7]) [P, SS].
- What we've learned about hiring engineering managers (updated 2020-08-01; search summary): applicant review, a hiring manager phone screen, a product thinking and work breakdown discussion, then a final round. CircleCI removed a collaborative exercise stage and folded the product interview into product thinking to shorten the process ([8]) [P, SS; older source, 2020; engineering managers]. Corrected on 2026-12-23 (review): this line also listed a pairing exercise; read in full, the post's August 2020 update says that collaborative exercise was removed.
- Increment's interview with CircleCI's director of engineering (2019; search summary): CircleCI avoids whiteboard interviews; private ratings within 24 hours, then a group discussion ([9]) [SS; older source, 2019].
- Nothing from CircleCI on support hiring was found.

### Contradictions with the card

1. Card row 4 says Glassdoor's Support Engineer page lists a one-on-one interview and a presentation as common stages. Today's search summary of the same page (Dutch mirror) says its stage figure rests on 1 interview and names a phone interview ([1]). The two summaries disagree, and both rest on one or two old reviews, so the presentation step for support is weak evidence. Corrected on 2026-12-23 (review): a new summary gives the page's stage figures from 2 interviews, one-on-one 50% and presentation 50%; the "1 interview, a phone interview" reading was not found again. The conclusion stands: possible, not expected.
2. The card says the newest support reports date from about 2019 to 2021. Today's summary says the page holds reviews from 2019, 2021 and 2023 ([1]). If that is right, the newest support report is from 2023, and it adds only the "experience with customers" question.
3. The card gives about 1 to 3 weeks. 2024 Glassdoor reviews for other CircleCI roles give 1 to 6 weeks ([2]) [SS]. Corrected on 2026-12-23 (review): 2 to 6 weeks, once about two months, in 2024 and 2025 reviews for other roles; the support figures are still about 1 week (2019) and a 7-day average from 2 interviews.
4. No contradiction on the online test: none is reported for support. For engineers, a prep site now reports a 90-minute AI-assisted round ([3]).

### Coverage counts by source (this pass)

| Source | Items | How read | Roles and dates | From 2025 or 2026 |
|---|---|---|---|---|
| 1point3acres | 2 | Listing only; details behind login | Software engineer onsite 2022; software engineer video 2025 | 1 |
| Zhihu, Xiaohongshu | 0 | None found | | 0 |
| Glassdoor | 1 support page (reviews from 2019, 2021 and 2023, per the summary), plus about 15 review addresses for other roles seen through 2 summaries | Search summaries | Support; engineers 2024 | 0 for support |
| Prep sites | 2 (TechPrep, from 6 reports; techinterview.org, unsourced) | Search summary; read in full | Engineers, 2026 | 2 |
| Employer pages | 4 (careers page; 2023 and 2020 posts; 2019 interview) | 1 read in full, 3 summaries | | 0 |
| Blind, Reddit, LeetCode Discuss | 0 | None in any result | | 0 |

### Inferences

- CircleCI engineers now meet an AI-assisted build round (prep-site retelling), and the support posting makes AI agent work half the job. An AI-assisted practical exercise for this seat is plausible, but no source reports one [inferred].
- Both stage figures for support (a presentation, a phone interview) rest on one or two old reviews, so the card's step list stays a best guess.

### Gaps

- TechPrep's six reports could not be read (HTTP 429), so their dates and exact roles are unknown.
- 1point3acres thread details are behind a login.
- No Blind, Reddit or LeetCode Discuss item for CircleCI support appeared in any result.

**Review 2026-12-23.** Verdict on this pass's main correction ("a presentation round is now possible rather than expected, and the process can take up to 6 weeks, not 1 to 3"): partly confirmed. A presentation is possible, not expected: Glassdoor's Support Engineer page bases its stage figures on 2 interviews, one-on-one 50% and presentation 50%, and its newest support review is dated 2023-03-19 (difficulty 2 of 5, a 7-day average against 20 days company-wide). Up to 6 weeks is a fair allowance, but it comes from other roles: Toronto, December 2024, 2 weeks; an engineering manager, June 2024, about 3 weeks; a senior product manager in Seattle, May 2025, 5 weeks; a 2025 review, 6 weeks; and one review of about two months. These were seen only as search summaries on 2026-12-23 (addresses such as https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW40057247.htm and https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW97473184.htm). Also: the 2020 engineering manager post (https://circleci.com/blog/what-we-ve-learned-about-hiring-engineering-managers/, read in full 2026-12-23) removed the pairing exercise in its August 2020 update; TechPrep's two engineers were seen only as a 60-minute team interview with two engineers and as two engineers after a Karat round (search summaries, 2026-12-23; the page still returned HTTP 429); the 1point3acres count (2 software engineer posts, 2022-04-26 and 2025-07-02) and the Increment date (November 2019) are confirmed (https://www.1point3acres.com/interview/company/circleci and https://increment.com/teams/ask-an-expert-how-do-you-interview-an-engineer/, read 2026-12-23).

---

## 2. Coinbase (tracker rows 51 and 138)

### Takeaway

1point3acres is the one large Mandarin source, and for Coinbase it is almost all engineering: its Coinbase interview list runs to 29 pages, and the 99 entries posted from 2025-09-30 to 2026-12-21 include no post labeled as a data, analytics or operations role (one HR screen post is labeled only "Other") [22]. Search found 8 Coinbase data science and data analyst threads from 2021 to early 2025; the two 2025 data analyst threads describe the tests before the HR call and a 60-minute SQL and Python phone screen [13] [14]. In English, two 2025 PracHub data scientist reports give the clearest content and follow-ups: SQL on CoderPad with questions about definitions, A/B test cases with several "why" and "what if" follow-ups, a product case on falling trading volume during BTC volatility, and a live Python analysis of a dataset [10] [11]. For operations, 2025 Glassdoor summaries show that the work trial is not always the last step [26] [27]. Coinbase has published no newer or role-specific prep page; its 2024 guide is still the only one [34].

### 2a. Reported questions by round: Data Analytics Engineer (row 51)

No report for analytics engineering or an IT data team was found beyond the two Blind posts the card already uses. The nearest new material is data scientist and data analyst reports from 2025, plus older Mandarin threads. Read the product-analytics content (A/B tests, product cases) as the style of Coinbase's data interviewers, not as this role's subject matter.

| Round | What candidates report (paraphrased) | Role and date | Evidence |
|---|---|---|---|
| Recruiter or HR screen | Background, motivation and past data projects; how you work on vague problems with no standard answer; no technical questions; 30 minutes by phone | Senior Data Scientist, Risk and Product Analytics track, remote; interview March 2025 | [10] [candidate reports only; edited by the site] |
| Assessments | Taken before the HR call; topics not shown; marked as passed | Data Analyst, January to March 2025 | [13] [candidate reports only] |
| Assessments | Culture and numerical tests, then a technical phone screen, a case study and an onsite with coding and product research; asked how to explain an A/B test | Data Scientist, Singapore, date not shown | [31] [SS] [candidate reports only] |
| Technical screen | 60 minutes by phone on SQL and Python; having to write a Python function came as a surprise; the candidate had trouble with the software; did not pass | Data Analyst, January to March 2025 | [14] [candidate reports only] |
| Technical screen | SQL on CoderPad, 2 questions: the share of users who passed a trade-count threshold in a recent window (time filters, grouping, distinct counts, the right denominator), and 7-day retention from a users table and a trades table | Senior Data Scientist, March 2025 | [10] |
| Technical screen | Case study and statistics questions | Data Scientist: January to March 2024; April to June 2024 (moved on); July to September 2024 (with follow-up questions) | [15] [16] [17] [older source, 2024] |
| Technical screen | Python on data processing and statistical modeling: a dataset in a Jupyter notebook, from exploration to a model, then judging the model | Data Scientist, a reply in the 2024 thread | [15] [SS] |
| Onsite | Case: an A/B test of personalized emails to raise conversion (success metrics, sample size). SQL: a running total, then a three-part question on a transactions table (adoption and transaction rates, time from adoption to first transaction, transactions outside the user's first region). Python: live exploration of a given dataset, then a statistical model, its evaluation and improvements. The site rates it hard | Data Scientist, October 2025, onsite part 1 | [11] |
| Onsite | Statistics and experiments: an A/B test to raise new users' first-trade rate. Product case: falling retail trading volume during high BTC volatility, answered in four layers (market, user, product, compliance and risk). Hiring manager: a time data changed a decision, handling poor data quality, prioritizing unclear requests. Then a team-fit talk. About four weeks in all | Senior Data Scientist, March 2025 | [10] |
| Onsite | Case studies, SQL and Python | Data Science or Analytics, January to March 2023 | [18] [older source, 2023] |
| Any round | Case themes in 1point3acres data science threads: the Super Bowl, a revenue drop, and wallets | Thread and date not shown | [21] [SS] |
| SQL, round not stated | SQL at medium level; know window functions | Role and date not shown | [30] [SS] |
| Older (2021) | SQL screen: a running sum with a window function, and an analysis of flight records between two countries; did not pass. Senior screen: your proudest project, how you define metrics and the full A/B test process, with the interviewer pressing on A/B testing the candidate (about 3 years in risk) had not owned; did not pass | Data Science, July to September 2021; Senior Data Scientist, January to March 2021 | [19] [20] [older source, 2021; kept for the count and because the same topics recur in 2025] |

- Prep-site retelling: PracHub's Coinbase data scientist guide (updated 2026-11-26, built from 8 undated Coinbase reports and 58 questions) puts about 40% of its questions on analytics and experiments, 24% on SQL and Python data work, 17% on statistics, 9% on behavior, 7% on coding and 3% on machine learning. It also lists wallet and onboarding metrics and integrity-themed behavioral stories ([12]) [prep-site retelling].
- Not read: the DataInterview, Interview Query and Dataford guides for Coinbase data analysts. DataLemur's Coinbase SQL page offers practice questions the site wrote, not reports ([38]).

### 2b. Reported questions by round: Custody Product Operations (row 138)

No report for custody or Prime operations was found. The nearest are operations, analyst and strategy roles.

| Round | What candidates report (paraphrased) | Role and date | Evidence |
|---|---|---|---|
| Whole loop | Over 7 hours in all across interviews, presentations, personality assessments and preparation. After being told the work trial was the last step, the candidate was given one more interview. Rated difficult; no offer | Senior Operations Associate, interview October 2025 (posted 2025-11-08) | [26] [SS] [candidate reports only] |
| Whole loop | A hiring manager interview, then a case study and presentation, then a second manager interview; about 2 weeks | Analyst, Vancouver, July 2025 | [27] [SS] [candidate reports only] |
| Work trial | Several scenarios and a presentation | Role not shown, Los Angeles, March 2025 | [28] [SS] [candidate reports only] |
| Work trial | A take-home case study with a presentation | Strategy and Operations Associate, date not shown | [29] [SS] [candidate reports only] |
| Work trial (older) | An interviewer explained the problem for about 30 minutes; the candidate had about two hours to work on it, then gave a 30-minute presentation to the panel | Product manager, September 2021, update January 2022 | [32] [read in full; older source] |
| HR screen | One post titled as being about the HR screen and assessment process, for a non-engineering ("Other") role, posted 2026-02-11; not opened, details behind a login | Unknown | [22] |

- A business operations candidate's 2021 Blind thread asked about the work sample, but the replies describe other employers, so it adds nothing about Coinbase ([33]).
- Prep-site retellings (search summaries): work trial scenarios tie to live products such as trading, custody, staking and stablecoins; Coinbase tells you each interviewer's focus in advance, so prepare for each one separately; state your assumptions aloud; any stage can end the candidacy ([37]) [prep-site retelling].

### Follow-up depth (both roles)

- Experiments and product cases: several "why" and "what if" questions. In March 2025 the follow-ups were selection bias, users learning over time, and what to do if the result is not significant, with little interest in formulas ([10]). In October 2025 the follow-up asked why a large first lift shrank when the test was rerun, and what data to check; the candidate got stuck there ([11]). PracHub's guide adds one more: explain a 20% jump in conversion, and say whether a lift is relative or absolute ([12]). In 2021 the interviewer kept pressing on A/B testing ([20], [SS]).
- SQL: one clarifying follow-up on how to define retention (from the first trade or the first login). The candidate said the SQL was not very hard, but the interviewer cared about clear reasoning; code was expected, not numbers ([10]). In October 2025 the second SQL question grew over three parts ([11]).
- Python: several stages in one round (exploration, model, evaluation, improvements), with code and numbers expected ([11]). A 2025 data analyst had to write a Python function ([14]). A 2024 data scientist worked in a notebook from exploration to model ([15], [SS]).
- Hiring manager and team fit: open questions; depth not reported ([10]).
- Operations: how deep the panel's questions went after the work trial is not reported. Two 2025 reports had one more interview after it ([26] [27]).
- Process depth, engineering (one report): a Senior Software Engineer (October to December 2026, posted 2026-12-21) had a four-round onsite spread over more than one day: coding, hiring manager, a round titled "AI Enhanced Domain", and system design. After the first two rounds, a recruiter wrote the next morning that Coinbase would not go on, and the last two were canceled. In the coding round the interviewer was late, said little and promised extra time; the candidate advises learning the CodeSignal setup beforehand and confirming any promised extra time before the round ends ([23]; the late interviewer and CodeSignal details come from a search summary of the forum copy) [candidate reports only; engineering].

### Mandarin sources

- 1point3acres interview list for Coinbase: 29 pages. I read pages 1 to 4: 99 entries posted 2025-09-30 to 2026-12-21. None is labeled as a data science, data analysis, analytics engineering, data engineering or operations role. 4 are machine learning; at least 3 are about the HR screen or the cognitive and culture tests (posted 2025-12-15, 2025-12-19 and 2026-02-11); the rest are software engineer or frontend posts, except the HR screen post of 2026-02-11, whose role is labeled only "Other" ([22]). An April 2026 post in the list asks about an "AI Enhanced Pilot" domain role, which may be the same kind of round as the "AI Enhanced Domain" round below ([22]) [inferred].
- Data threads found by search (they sit on later pages I did not read): 8, all data science or data analyst: 2 from 2021, 1 from 2023, 3 from 2024 and 2 from January to March 2025 ([13] to [20]). Their content is in the table in 2a.
- Language: three of the eight show Chinese forum titles in search results, for example "Coinbase DS电面" and "Coinbase DS SQL 技术 面筋" in the data science forum (一亩三分地数科面经版), while the interview list shows English titles and summaries for the same thread numbers. So the interview list appears to show English summaries of Chinese posts [inferred].
- A forum help thread (date not shown) says Coinbase data engineer reports on the site are old and few ([21]) [SS].
- Engineering threads opened for process detail: 3. A Senior SDE (April to June 2025: coding, system design and behavioral rounds; [24]), the Senior Software Engineer above ([23]), and a 60-minute AI-based coding assessment for software engineers (April to June 2026; [25]), which the earlier assessment research also opened ([39]).
- Zhihu and Xiaohongshu: none found (search 4).
- Count for this pass: 8 data threads (2 from 2025, 0 from 2026), 0 for analytics engineering, 0 for operations or custody; plus 99 listed entries from late 2025 and 2026, all engineering, machine learning, or HR and test posts.

### Employer prep pages

- How to interview at Coinbase (2024-03-19) is still the only process guide found. A search snippet of the live page says the work trial is the final part of most interview panels, is meant to show how you apply your thinking to real Coinbase business problems, and that the presentation should take no more than half the time so there is room for questions; engineering roles use a different format ([34]) [P, SS]. This agrees with the card's 10 to 15 minutes in a 30-minute call.
- The marketing copy of the guide now redirects (HTTP 301) to coinbase.com, which refuses automated reads, and the Wayback Machine was unavailable to my reader today. So I could not check whether the page changed after the capture of 2026-07-26 that the card uses ([34]).
- An older post, How Coinbase interviews for engineering roles, appeared in results; not opened ([35]).
- No newer page for analytics, data or operations roles, and no candidate FAQ, was found as of 2026-12-23 (searches 8 and 11).
- A Coinbase blog post on how its data organization thinks about data appeared in results; not opened. It may help the "why us" answer for the data role ([36]).

### Contradictions with the cards

Data Analytics Engineer card:
1. Order of the first steps: the card puts the recruiter screen before the online assessment. A January to March 2025 data analyst took the assessments first, then the HR call ([13]). Coinbase says the order varies by role, so the card's order is not fixed [candidate reports only].
2. Card row 3 says no platform was named for the technical screen. A March 2025 Senior Data Scientist did SQL on CoderPad ([10]). This adds to the card rather than contradicting it.
3. Card row 4 says up to four 1:1s, often back to back. One late-2026 engineering report had them spread over more than one day and was stopped after two ([23]). One report, for engineering, but it shows a loop can end early.
4. The card's sources line says 0 1point3acres posts (not searched). There are 8 data science and data analyst threads (2021 to 2025), none for analytics engineering.

Custody Product Operations card:
1. The card's table ends with the work trial, then the offer review. Two 2025 reports had another interview after the case or work trial (operations, October 2025; analyst, July 2025) ([26] [27]) [SS].
2. The card describes the work trial as one scenario, prepared and presented in a 30-minute call. Reports also describe several scenarios (March 2025; [28]), a take-home case (strategy and operations; [29]) and, in 2021, a same-day format: a 30-minute briefing, about two hours of work, then a 30-minute presentation ([32]). The format varies; ask the recruiter which one applies.
3. The sources line's 0 Mandarin posts for operations is now a searched result (pages 1 to 4 of the list), with one unread non-engineering HR screen post ([22]).

### Coverage counts by source (this pass)

| Source | Items | How read | Roles and dates | From 2025 or 2026 |
|---|---|---|---|---|
| 1point3acres, interview list | 99 entries (pages 1 to 4 of 29) | Listing read | Engineering, machine learning, HR and test posts, 2025-09-30 to 2026-12-21 | 99 (0 data or operations) |
| 1point3acres, data threads | 8 | Thread summaries; details behind login | Data scientist and data analyst, 2021 to early 2025 | 2 |
| 1point3acres, engineering threads opened | 3 | Thread summaries | Senior SDE 2025; software engineer test 2026; Senior Software Engineer late 2026 | 3 |
| Zhihu, Xiaohongshu | 0 | None found | | 0 |
| PracHub | 2 reports and 1 guide | Read in full | Data scientist, March and October 2025; guide updated 2026-11-26 | 3 |
| Glassdoor | 6 items | Search summaries | Senior Operations Associate October 2025; Analyst July 2025; work trial March 2025; Strategy and Operations (undated); SQL review (undated); Singapore data scientist (undated) | 3 |
| Blind | 2 | Read in full | Product manager work trial 2021; business operations 2021 (replies about other employers) | 0 |
| Other prep sites | About 8 (DataInterview, Interview Query, Dataford, DataLemur, hackingthecaseinterview, Leland, Final Round AI, Exponent) | Search summaries or not read | Various | |
| Employer pages | 3 (2024 guide; older engineering post; data blog post) | 1 search snippet, 2 not opened | | 0 |

### Inferences

- What Coinbase's data interviewers do in practice: they make you define the metric before you write SQL (retention from the first trade or the first login), they grow one SQL question into several parts, and in case rounds they keep asking why a number moved. For the IT governance data role, the subject will more likely be data models and traceable metrics than product cases, but stating definitions and checks out loud carries over [inferred].
- Practice SQL in a plain shared editor such as CoderPad, and be ready to write a small Python function, since a 2025 data analyst was surprised by one [inferred from [10] [14]].
- For custody, plan for one more interview after the work trial, and keep a story ready for a final manager talk [inferred from [26] [27]].

### Gaps

- 1point3acres details are behind a login, so follow-up depth there is unknown.
- Glassdoor items are search summaries; several dates and roles are missing.
- Pages 5 to 29 of the 1point3acres list were not read; the older data threads were found only by search.
- The DataInterview, Interview Query and Dataford data analyst guides were not read (HTTP 429 or not opened).
- No analytics engineering report in Mandarin, and no custody report in any language.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) The 2025 data analyst's assessments thread does not say whether the assessments or the HR call came first; its visible summary lists both and a pass ([13], https://www.1point3acres.com/interview/thread/1117851, read 2026-12-23). So the Takeaway, table 2a's assessments row and contradiction 1 for the data card overstate it; the only source for a changed order is Coinbase's statement that the order can vary by role, and the Singapore data scientist's tests came before the technical phone screen, which is Coinbase's usual order. (2) In the March 2025 report, selection bias, users learning over time and a result that is not significant are points of the candidate's own answer, not the interviewer's follow-ups, and the report does not say that code was expected rather than numbers; it says the interviewer cared most about clear reasoning ([10], read in full 2026-12-23). The October 2025 follow-up is right: why a 20% lift, once launched to everyone, showed only 2% on a rerun ([11], read in full 2026-12-23). (3) The 2021 product manager's 30-minute presentation was the poster's guess before the interview (2021-09-27); the update of 2022-01-27 gives a briefing of about 30 minutes and about two hours to work, then a presentation to the panel with no length, and does not say the day ([32], read in full 2026-12-23). So table 2b's older work trial row and contradiction 2 for the custody card are corrected the same way. (4) The 2021 business operations thread is usable: the company shown beside each Blind reply is the poster's own employer, and the replies (2021-10-29 and 2021-11-02) describe Coinbase's work sample: a prompt that matches the job description, slides, a presentation and questions, and for an operations role a data set to turn into recommendations, with a script of points to cover ([33], https://www.teamblind.com/post/coinbase-interview-presentationwork-sample-sgvdqefw, read in full 2026-12-23). The Blind row of the coverage table should read 2 items, both about Coinbase. (5) The guide itself, not only a snippet, says the work trial is the final part of most panels and the presentation should take no more than half the time; the Wayback capture of 2026-07-26 is the newest capture of the page in 2026 (https://web.archive.org/web/20260726031724/https://www.coinbase.com/en-ca/blog/how-to-interview-at-coinbase, read 2026-12-23). It says the 1:1s may be scheduled back to back where possible, not often. (6) The late-2026 Senior Software Engineer's summary does not say the rounds were on more than one day; that comes from a recruiter's email the morning after the first two rounds, which canceled the other two ([23], https://www.1point3acres.com/interview/thread/1201296, read 2026-12-23). Confirmed on 2026-12-23: the 8 data threads exist with the periods given (https://www.1point3acres.com/interview/thread/ followed by 1117851, 1121750, 1049187, 1060580, 1082319, 1058182, 801220 and 708285); pages 1 to 4 of the list hold 21, 30, 27 and 21 entries, 99 in all, posted 2025-09-30 to 2026-12-21, none labeled a data or operations role; the two PracHub reports were published 2026-08-25 and the guide's figures match its page of 2026-11-26. The Jupyter notebook detail ([15]) and the 2021 pressing on A/B testing ([20]) are not in the visible summaries, so they stay search summaries of the forum copies.

---

## 3. Comcast (FreeWheel), Data Engineer 2, Reston, VA (tracker row 5)

### Takeaway

There is still no FreeWheel data engineer report from 2025 or 2026, in English or Mandarin. Mandarin sources are thin even though FreeWheel has a large Beijing office: 1point3acres shows 1 FreeWheel software engineer phone screen (2022: introductions, coding and debugging) and 1 Comcast new grad HR screen (2021), and its older FreeWheel forum posts (2017 to 2019) could not be opened [42] [44] [45]. FreeWheel's Beijing teams post jobs on V2EX, but the posts say nothing about interviews, and Zhihu, Nowcoder and Xiaohongshu returned nothing [46] [47]. New English items are Comcast data engineer Glassdoor summaries (HackerRank rated easy to medium in one review and medium to hard in another; four rounds over about three weeks; a project walkthrough and an ETL optimization story) and an unread prep guide that describes a take-home instead of an online test [40] [48]. Comcast's FAQ is the only employer page, and it has no process for experienced hires [51]. Corrected on 2026-12-23 (review): the two HackerRank difficulty ratings were not found again; see the review at the end of this section.

### Reported questions by round

| Round | What candidates report (paraphrased) | Role and date | Evidence |
|---|---|---|---|
| Online test | HackerRank: rated medium to hard on LeetCode in one review; an easy to medium problem with 30 minutes to an hour in another. Corrected on 2026-12-23 (review): neither rating was found again; the 30 to 60 minute item is a Chennai written first round with one LeetCode easy to medium problem, role not shown, platform not named | Comcast data engineer, dates not shown; many reviews from the Chennai and Bengaluru offices | [40] [SS] [candidate reports only] |
| Online test (older) | A recruiter screen, then HackerRank with one easy problem, one medium (one summary) or tough (another summary) problem, and one simple SQL question | FreeWheel, New York, 2017 | [41] [SS; older source] |
| Phone screen | Introductions, including the company's business, then a coding interview and debugging questions; most of the forum post needs forum points | FreeWheel software engineer, April to June 2022, posted 2022-06-03 | [42] [summary read; forum copy as SS; older source] |
| Technical rounds | SQL, ETL pipelines, data warehousing, Spark and Python; a Chennai report lists joins, slowly changing dimension types and window functions | Comcast data engineer, dates not shown | [40] [SS] [candidate reports only] |
| Project and behavioral | Walk through a recent project end to end; describe a time you optimized an ETL pipeline and what was hard | Comcast data engineer, dates not shown | [40] [SS] [candidate reports only] |
| Rounds and time | Four rounds over about three weeks (one 2026-12-23 summary credits this to an aggregator site, not Glassdoor) | One Comcast data engineer | [40] [SS] [candidate reports only] |
| HR screen | Title only | Comcast new grad software engineer, April to June 2021 | [45] [older source] |

- Prep-site retellings: Interview Query's 2025 FreeWheel data engineer guide describes a phone screen, a take-home assignment and an onsite, with database design and Python among the common topics ([48]) [SS; the page refused with HTTP 429]. DataDriven's Comcast guide gives a mix of Python and SQL problems that it calls a model estimate, not a report ([49]). Third-party guides for Comcast in general say the first interview is often a recruiter call or a HireVue video interview, and that hiring manager and team rounds run 45 to 60 minutes ([50]) [SS; all Comcast roles].

### Follow-up depth

Not reported in any source for FreeWheel or Comcast data engineers. The project walkthrough and the ETL optimization question point to a deep dive on one project, but no source says how far the questions went ([40]).

### Mandarin sources

- 1point3acres: FreeWheel has 1 post in the interview list (the 2022 software engineer phone screen; [42] [43]). The FreeWheel forum tag has at least 2 pages, which returned HTTP 403. A search summary says they hold posts from 2017 to 2019 (online tests, phone screens and onsites for software engineers, including a 2017 campus test where candidates chose 3 of 4 problems) and a 2025 referral post for a FreeWheel Software Engineer, Big Data, working on real-time and batch log processing with Scala, Spark, Flink, Databricks and Hadoop ([44]) [SS]. The referral post is a hiring post, not an interview report. Comcast has 1 post (the 2021 new grad HR screen; [45]). Thread 730997 showed no usable content ([52]).
- V2EX (a Chinese tech forum): 7 FreeWheel hiring post addresses came back; I read 2. A 2019 post from the Beijing core big data team hiring a senior big data engineer for customer-facing real-time and offline reporting (Spark, MapReduce, HBase, Presto) ([46]); and a 2022 summer intern referral that gives the Chinese name 飞维美地 and a stack of Kafka, Flink, Spark, Hadoop, HBase, Hive, ClickHouse, Presto and others ([47]). Neither describes the interview. In a 2022 reply the poster said a basic English self-introduction is enough preparation and that most roles do not need to talk with overseas colleagues ([47]) [employee hiring posts; Beijing; older sources].
- Zhihu, Nowcoder (牛客) and Xiaohongshu: none found (searches 3 and 5).
- Count: Mandarin interview reports for FreeWheel: 1 visible (2022), plus an unknown number of 2017 to 2019 forum posts; 0 for data engineering; 0 from 2025 or 2026. Comcast: 1 (2021).

### Employer prep pages

- Comcast careers FAQ (read in full on 2026-12-23): no process for experienced hires. Assessments appear only as a stage where accommodations apply, plus a support mailbox for locked assessment accounts. Interview accommodations include extended time, breaks between questions, interpreters, scribes or readers, text-based interviews and special equipment. The only preparation advice is to read the job description. No interview prep page is linked. Recruiters write only from @comcast.com or @cable.comcast.com addresses, Comcast does not hire through messaging apps, and it never asks candidates for payment ([51]) [P].
- FreeWheel: nothing beyond what the card already has.

### Contradictions with the card

1. Card row 1 says the 2017 test had one easy, one hard and one SQL question. Two search summaries of the same review now disagree: one says medium, the other tough ([41]). Better: one easy, one medium or hard, one SQL.
2. Card row 1 puts an online test first. Interview Query's 2025 guide describes a take-home instead ([48]). It is a prep site and was not read, so this is weak; ask the recruiter which it is.
3. The card does not mention HireVue. Third-party guides say Comcast's first interview is often a HireVue video ([50]); the earlier assessment research found nothing on HireVue at Comcast ([39]). This is about Comcast in general, not FreeWheel, and is weak.
4. The card's sources line says 0 Mandarin posts (not searched). There are now 2 on 1point3acres (FreeWheel 2022, Comcast 2021), none for data engineering.

### Coverage counts by source (this pass)

| Source | Items | How read | Roles and dates | From 2025 or 2026 |
|---|---|---|---|---|
| 1point3acres, FreeWheel | 1 listed, plus forum tag pages | Listing and thread summary; forum pages as search summary (HTTP 403) | Software engineer 2022; posts from 2017 to 2019; a 2025 referral post | 0 reports |
| 1point3acres, Comcast | 1 | Listing | New grad software engineer 2021 | 0 |
| V2EX | 7 hiring posts returned; 2 read | Read in full (2) | Beijing hiring, 2019 and 2022 | 0 |
| Zhihu, Nowcoder, Xiaohongshu | 0 | None found | | 0 |
| Glassdoor | Comcast data engineer page and about 10 review addresses; the FreeWheel 2017 review | Search summaries | Dates mostly not shown | Unknown |
| Prep sites | 3 (Interview Query FreeWheel 2025; DataDriven Comcast; general Comcast guides) | Search summaries | | 1 or more |
| Employer pages | 1 (Comcast FAQ) | Read in full | | |
| Blind, Reddit | 0 | None in any result | | 0 |

### Inferences

- The 2022 FreeWheel phone screen included debugging questions, so reading and fixing code may come up next to writing it [inferred; 1 old software engineer report].
- If the first step is a take-home rather than a timed test, the owner's batch Spark and SQL work fits it better; ask early [inferred].
- FreeWheel's Beijing data teams hire for the same log and reporting stack the card describes (Spark, Flink, Kafka, Databricks), which supports the card's streaming prep [inferred from [44] [46] [47]].

### Gaps

- The Comcast data engineer reviews' dates are not shown in the summaries, and many are from India.
- Interview Query's FreeWheel guide and the 1point3acres forum pages could not be read.
- No Blind or Reddit thread for FreeWheel appeared in any result.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) No search summary on 2026-12-23 rated a Comcast data engineer HackerRank test easy to medium or medium to hard. The 30 to 60 minute item is a written first round in a Chennai review with one LeetCode easy to medium problem, role not shown, platform not named (Glassdoor review summaries, for example https://www.glassdoor.co.in/Interview/Comcast-Interview-E1280-RVW74088056.htm, 2026-12-23). The only HackerRank-first Comcast loop found is on the Lead Data Engineer page (Philadelphia, January 2024, 4 weeks; https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm), though another summary gives the same steps for a data scientist in November 2020 (search summaries, 2026-12-23). (2) The four rounds over about three weeks is credited by one summary to an aggregator site (https://www.lockedinai.com/company-details/CMCSA/dac39620-bd6e-4814-9788-869fc4fa905a, not opened). (3) Interview Query's 2025 guide is still unreadable (HTTP 429); one 2026-12-23 summary says its take-home is a presentation on a technical topic followed by one-on-one meetings, and another says the page lists only topics. (4) Confirmed: the 2017 FreeWheel test was one easy, one tough and one SQL task in two 2017 reviews (July and August); the Mandarin counts (1point3acres: FreeWheel 1, posted 2022-06-03; Comcast 1, 2021; https://www.1point3acres.com/interview/company/freewheel and https://www.1point3acres.com/interview/company/comcast, read 2026-12-23); the two V2EX posts and their dates (https://v2ex.com/t/553341, 2019-04-09; https://v2ex.com/t/848948, 2022-04-24, read in full 2026-12-23); and the FAQ items (read in full 2026-12-23).

---

## 4. Confiant, Support Engineer (tracker row 73)

### Takeaway

Nothing new on Confiant's rounds or questions. The same three Glassdoor reviews (2023 to 2025, engineering roles, none for support) are all I could reach; today's summaries add that the 2023 Detection Engineer applied online and rated the interview easy, and that none of the three got an offer [53]. There is no Mandarin source: 1point3acres has no Confiant page, and Zhihu and Xiaohongshu returned nothing [55]. A prep site's Confiant page says its questions are inferred from job posts, not reported [54].

### Reported questions by round

- None reported in any source. The three reviews give process facts only: a Detection Engineer (October 2023) applied online, rated the interview easy, felt ignored and treated without respect, and got no offer; a Jr Engineer (May 2024) said the process took about six months and got no offer; a candidate whose role is not shown (May 2025) said about four weeks and got no offer. All three call the experience negative (Glassdoor, read as a search summary; [53]) [candidate reports only].
- Scoutify's Confiant page lists questions it says it inferred from Confiant's open roles and company profile, not from real interviews, so it is not used here ([54]) [S].

### Follow-up depth

Not reported in any source.

### Mandarin sources

- 1point3acres: 0 (no Confiant company page; HTTP 404) ([55]).
- Zhihu and Xiaohongshu: none found (search 16).
- Count: 0.

### Employer prep pages

None found. This pass ran no new search of Confiant's own site; the first pass found no process page and no values list.

### Contradictions with the card

None. The card says the three reports are all negative in tone; today's summaries agree, and add that none of the three got an offer and that the 2023 reviewer rated the interview easy ([53]).

### Coverage counts by source (this pass)

| Source | Items | How read | Roles and dates | From 2025 or 2026 |
|---|---|---|---|---|
| Glassdoor | 3 (the same as the card) | Search summaries | Detection Engineer October 2023; Jr Engineer May 2024; role not shown May 2025 | 1 |
| 1point3acres | 0 | No company page (HTTP 404) | | 0 |
| Zhihu, Xiaohongshu | 0 | None found | | 0 |
| Prep sites | 1 (Scoutify; inferred questions) | Search summary | | |
| Employer pages | 0 new | Not searched again | | |

### Gaps

- No support report and no question for any Confiant role exists in anything I could reach.
- Blind and Reddit were not searched by name for Confiant.

**Review 2026-12-23.** Nothing in this section was found wrong. The review found one claim in the card that no source supports: "optional monthly gatherings in New York City" is not in the posting text, and the card now drops it (Ashby posting API with compensation, https://api.ashbyhq.com/posting-api/job-board/confiant?includeCompensation=true, read 2026-12-23). The same API shows the job still listed, remote and published 2026-12-21, with two pay tiers: Support Engineer III $85K to $160K and Support Engineer IV $100K to $180K. The card's slow-contact line now gives the roles and dates of the two reviews behind it (Jr Engineer, May 2024; Detection Engineer, October 2023). The three Glassdoor reviews could not be re-read, because Glassdoor refused direct reads, and 1point3acres still returned HTTP 404 for Confiant (https://www.1point3acres.com/interview/company/confiant, 2026-12-23).

---

## 5. Not searched or not readable (all four employers)

- Not searched by name: LeetCode Discuss; Jointaro (named in search 7, which returned nothing from it); Blind for CircleCI support, FreeWheel and Confiant; Indeed interview pages; Nowcoder for Comcast; Maimai (脉脉) for FreeWheel Beijing. Xiaohongshu returned no result in any of the four searches that named it; search engines index it poorly, so "none found" is a statement about the search, not about the platform.
- Not readable: Glassdoor (HTTP 403, not attempted); 1point3acres forum pages (HTTP 403) and thread details (login); Interview Query, DataInterview and TechPrep (HTTP 429); hackingthecaseinterview (HTTP 403); coinbase.com (HTTP 403); the Wayback Machine (unavailable to my reader today); instant.1point3acres.com (redirects to a .cn address that returned HTTP 403).
- The search budget is spent (16 of 16), so none of the above can be retried in this run.

---

## Sources

Read dates are 2026-12-23 unless stated. "Read in full" means the page was opened. "Summary read" (1point3acres) means the thread page was opened but shows only the site's summary; details are behind a login. "Search summary" means only a search-engine summary was seen.

**CircleCI**
1. Glassdoor, CircleCI Support Engineer interview questions (Dutch mirror), https://clear.glassdoor.nl/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm (reviews from 2019, 2021 and 2023 per the summary). The first pass used the UK copy, https://static.glassdoor.co.uk/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm. Search summary. [C, SS]
2. Glassdoor, CircleCI reviews for other roles, including 2024 reviews and the customer engineer page (January 2021), seen through two search summaries; about 15 addresses returned, for example https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW67570575.htm, https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW68211193.htm, https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW64589218.htm, https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW99095802.htm, https://www.glassdoor.co.uk/Interview/CircleCI-Software-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,26.htm and https://www.glassdoor.co.nz/Interview/CircleCI-DevOps-Customer-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,33.htm (the summaries did not say which address holds which item). Search summary. [C, SS]
3. TechPrep, CircleCI's Interview Process (2026), https://www.techprep.app/blog/circleci-interview-process (based on 6 candidate reports, per the summary). HTTP 429 twice; search summary. [S, SS]
4. 1point3acres interview list, CircleCI, https://www.1point3acres.com/interview/company/circleci (2 entries, posted 2022-04-26 and 2025-07-02). Listing read. [C]
5. techinterview.org, CircleCI Interview Guide (2026), https://www.techinterview.org/companies/circleci-interview-guide/?format=md (updated 2026-07-12). Read in full. [S, unsourced]
6. CircleCI careers page, https://circleci.com/careers/. Read in full. [P]
7. CircleCI blog, How we interview engineers at CircleCI, https://circleci.com/blog/how-we-interview-engineers-at-circleci (updated 2023-08-10; already in the card). Search summary. [P, SS]
8. CircleCI blog, What we've learned about hiring engineering managers, https://circleci.com/blog/what-we-ve-learned-about-hiring-engineering-managers/ (updated 2020-08-01). Search summary. [P, SS; older source]
9. Increment, Ask an expert: How do you interview an engineer?, https://increment.com/teams/ask-an-expert-how-do-you-interview-an-engineer/ (2019). Search summary. [SS; older source]

**Coinbase**
10. PracHub, Coinbase Senior Data Scientist interview experience: SQL, A/B test design and a BTC volatility case, https://prachub.com/interview-experiences/coinbase-senior-data-scientist-interview-experience-sql-a-b-test-design-and-a-btc-volatility-case (interview March 2025, posted 2026-08-25; first-person account edited by the site). Read in full. [C]
11. PracHub, Coinbase Data Scientist interview experience: case study, SQL and a live Python EDA round, https://prachub.com/interview-experiences/coinbase-data-scientist-interview-experience-case-study-sql-and-a-live-python-eda-round (interview October 2025, posted 2026-08-25; edited by the site). Read in full. [C]
12. PracHub, Coinbase Data Scientist Interview Guide 2026, https://prachub.com/interview-guide/coinbase-data-scientist-interview-guide (updated 2026-11-26; 8 undated reports, 58 questions). Read in full. [S]
13. 1point3acres, Coinbase Data Analyst assessments and HR screening, https://www.1point3acres.com/interview/thread/1117851 (January to March 2025). Summary read. [C]
14. 1point3acres, Coinbase Data Analyst tech phone screen on SQL and Python, https://www.1point3acres.com/interview/thread/1121750 (January to March 2025). Summary read. [C]
15. 1point3acres, Coinbase Data Scientist technical phone interview, https://www.1point3acres.com/interview/thread/1049187 (January to March 2024). Summary read. Forum copy titled "Coinbase DS电面", https://www.1point3acres.com/bbs/thread-1049187-2-1.html (HTTP 403; its replies seen as a search summary). [C]
16. 1point3acres, Coinbase Data Science technical phone screen, https://www.1point3acres.com/interview/thread/1060580 (April to June 2024). Summary read. [C]
17. 1point3acres, Coinbase Data Science technical phone screen, https://www.1point3acres.com/interview/thread/1082319 (July to September 2024). Summary read. [C]
18. 1point3acres, Coinbase onsite for analytics and data science roles, https://www.1point3acres.com/interview/thread/1058182 (January to March 2023). Summary read. [C; older source]
19. 1point3acres, Coinbase Data Science SQL technical phone screen, https://www.1point3acres.com/interview/thread/801220 (July to September 2021). Summary read. Forum copy titled "Coinbase DS SQL 技术 面筋", https://www.1point3acres.com/bbs/thread-801220-1-1.html (search result only). [C; older source]
20. 1point3acres, Coinbase Senior Data Scientist tech phone screen, https://www.1point3acres.com/interview/thread/708285 (January to March 2021). Summary read. Forum copy titled "Coinbase Senior DS第一轮店面（求大米！）", https://www.1point3acres.com/bbs/interview/coinbase-data-science-708285.html (HTTP 403; seen as a search summary). [C; older source]
21. 1point3acres forum, Coinbase tag pages and a machine learning thread, seen only through the summary of search 1: https://www.1point3acres.com/bbs/tag-2869-3.html, https://www.1point3acres.com/bbs/tag/coinbase-2869-51.html, https://www.1point3acres.com/bbs/interview/coinbase-machine-learning-604907.html (case themes and the data engineer help thread; dates not shown). Search summary. [C, SS]
22. 1point3acres interview list, Coinbase, https://www.1point3acres.com/interview/company/coinbase, with https://www.1point3acres.com/interview/company/coinbase?page=2, ?page=3 and ?page=4 (29 pages; pages 1 to 4 hold 99 entries posted 2025-09-30 to 2026-12-21). Listing read. [C]
23. 1point3acres, Coinbase Senior Software Engineer, tech execution round, https://www.1point3acres.com/interview/thread/1201296 (October to December 2026, posted 2026-12-21). Summary read. Forum copy https://www.1point3acres.com/bbs/thread-1201296-1-1.html seen as a search summary (late interviewer, CodeSignal). [C]
24. 1point3acres, Coinbase Senior SDE interview and timeline, https://www.1point3acres.com/interview/thread/1127202 (April to June 2025). Summary read. [C]
25. 1point3acres, Coinbase AI assistant online assessment for software engineers, https://www.1point3acres.com/interview/thread/1177240 (April to June 2026). Summary read; also opened by the earlier assessment research [39]. [C]
26. Glassdoor, Coinbase Senior Operations Associate review, https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW101157534.htm (interview October 2025, posted 2025-11-08). Search summary. [C, SS]
27. Glassdoor, Coinbase Analyst interview questions (Vancouver, July 2025), https://www.glassdoor.co.nz/Interview/Coinbase-Analyst-Interview-Questions-EI_IE779622.0,8_KO9,16.htm. Search summary. [C, SS]
28. Glassdoor, Coinbase reviews returned with the March 2025 Los Angeles work trial item: https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW102531314.htm, https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW25594865.htm and https://www.glassdoor.com.au/Interview/Coinbase-Interview-E779622-RVW41674280.htm (the summary did not say which address holds the item). Search summary. [C, SS]
29. Glassdoor, Coinbase Strategy and Operations Associate interview questions, https://www.glassdoor.com/Interview/Coinbase-Strategy-and-Operations-Associate-Interview-Questions-EI_IE779622.0,8_KO9,42.htm (date not shown). Search summary. [C, SS]
30. Glassdoor, Coinbase review on SQL at medium level and window functions, https://www.glassdoor.com/Interview/Coinbase-Interview-E779622-RVW96274942.htm (role and date not shown). Search summary. [C, SS]
31. Glassdoor, Coinbase reviews returned with the Singapore data scientist item: https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW90693820.htm and https://static.glassdoor.ca/Interview/Coinbase-Interview-E779622-RVW91036820.htm (date not shown; the summary did not say which address). Search summary. [C, SS]
32. Blind, Work trial study presentation at Coinbase, https://www.teamblind.com/post/work-trial-study-presentation-at-coinbase-uzsstdxt (2021-09-27, update 2022-01-27; product manager). Read in full. [C; older source]
33. Blind, Coinbase interview presentation or work sample, https://www.teamblind.com/post/coinbase-interview-presentationwork-sample-sgvdqefw (2021-10-29; replies describe other employers). Read in full. [C; older source]
34. Coinbase blog, How to interview at Coinbase, https://coinbase.com/blog/how-to-interview-at-coinbase (2024-03-19). Search snippet; the marketing copy https://www-marketing.coinbase.com/en-gb/blog/how-to-interview-at-coinbase redirects (HTTP 301) to coinbase.com, which refuses automated reads. [P, SS]
35. Coinbase blog, How Coinbase interviews for engineering roles, https://www.coinbase.com/blog/how-coinbase-interviews-for-engineering-roles (date not seen). Not opened. [P]
36. Coinbase blog, How we think about data at Coinbase, https://www.coinbase.com/blog/how-we-think-about-data-at-coinbase (date not seen). Not opened. [P]
37. Prep-site retellings for Coinbase non-engineering interviews, seen through the summaries of searches 8 and 11: hackingthecaseinterview, https://www.hackingthecaseinterview.com/pages/coinbase-case-interview (2026; HTTP 403); Leland, https://site.joinleland.com/library/a/how-to-prepare-for-coinbase-product-management-case-interviews; Final Round AI, https://www.finalroundai.com/blog/coinbase-interview-process; Exponent, https://www.tryexponent.com/blog/coinbase-interview-process (the summaries did not say which site made which claim). Search summary. [S, SS]
38. Prep-site guides for Coinbase data analysts, not read: DataInterview, https://www.datainterview.com/blog/coinbase-data-analyst-interview (HTTP 429 twice); Interview Query, https://www.interviewquery.com/interview-guides/coinbase-data-analyst; Dataford, https://dataford.io/interview-guides/coinbase/data-analyst; DataLemur, https://datalemur.com/blog/coinbase-sql-interview-questions (practice questions written by the site). [S]
39. Local: `research_notes/Online assessments and screening tests/employers-a-to-e.md` (2026-12-23), which opened 1point3acres thread 1177240 and found nothing on HireVue at Comcast. [local]

**Comcast and FreeWheel**
40. Glassdoor, Comcast data engineer interview page and reviews, seen through one search summary: https://www.glassdoor.ie/Interview/Comcast-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,21.htm, https://www.glassdoor.ca/Interview/Comcast-Interview-E1280-RVW102571278.htm, https://www.glassdoor.co.nz/Interview/Comcast-Interview-E1280-RVW85780908.htm, https://www.glassdoor.com.au/Interview/Comcast-Interview-E1280-RVW72035293.htm and https://www.glassdoor.co.in/Interview/Comcast-Interview-E1280-RVW74088056.htm (dates mostly not shown; the summary did not say which address holds which item). Search summary. [C, SS]
41. Glassdoor, FreeWheel review (New York, 2017), https://www.glassdoor.ie/Interview/FreeWheel-Interview-E313920-RVW16200835.htm and https://www.glassdoor.ca/Interview/FreeWheel-Interview-E313920-RVW16200835.htm. Two search summaries that disagree on the second problem's difficulty. [C, SS; older source]
42. 1point3acres, FreeWheel software engineer tech phone screen, https://www.1point3acres.com/interview/thread/901040 (April to June 2022, posted 2022-06-03). Summary read. Forum copy https://www.1point3acres.com/bbs/thread-901040-1-1.html seen as a search summary. [C; older source]
43. 1point3acres interview list, FreeWheel, https://www.1point3acres.com/interview/company/freewheel (1 entry), and the company profile https://www.1point3acres.com/interview/companies/freewheel (no entries shown). Read. [C]
44. 1point3acres forum tag pages, FreeWheel, https://www.1point3acres.com/bbs/tag/freewheel-2086-1.html and https://www.1point3acres.com/bbs/tag/freewheel-2086-2.html (HTTP 403), and https://instant.1point3acres.com/tag/freewheel (redirects to a .cn address that returned HTTP 403). Contents seen as a search summary. [C, SS]
45. 1point3acres interview list, Comcast, https://www.1point3acres.com/interview/company/comcast (1 entry, new grad software engineer HR screen, April to June 2021). Listing read. [C; older source]
46. V2EX, FreeWheel Beijing core big data team hiring post, https://v2ex.com/t/553341 (2019-04-09). Read in full. [employee hiring post; older source]
47. V2EX, FreeWheel 2022 summer intern referral, https://v2ex.com/t/848948 (2022-04-24; replies to 2022-04-28). Read in full. Other FreeWheel hiring post addresses returned and not opened: https://v2ex.com/t/539710, https://v2ex.com/amp/t/447097, https://v2ex.com/amp/t/542560, https://v2ex.com/t/536679 and https://hk.v2ex.com/t/550785. [employee hiring post; older source]
48. Interview Query, FreeWheel Data Engineer interview guide (2025), https://www.interviewquery.com/interview-guides/freewheel-data-engineer. HTTP 429; two search summaries. [S, SS]
49. DataDriven, Comcast Data Engineer interview guide, https://datadriven.io/companies/comcast/interview (a model estimate, not reports). Search summary. [S, SS]
50. Third-party Comcast interview guides (all roles), seen through one search summary: The Interview Guys, https://blog.theinterviewguys.com/comcast-interview-questions/; Glassdoor answers, https://api.glassdoor.com/answers/how-to-prepare-for-a-comcast-interview; Indeed (Effectv), https://www.indeed.com/cmp/Effectv-1/interviews. Search summary. [S, SS]
51. Comcast careers FAQ, https://jobs.comcast.com/faqs. Read in full. [P]
52. 1point3acres forum thread 730997, https://www.1point3acres.com/bbs/thread-730997-1-1.html (no usable content in the summary). Search summary. [SS]

**Confiant**
53. Glassdoor, Confiant interview reviews (Detection Engineer October 2023; Jr Engineer May 2024; role not shown May 2025), seen through one search summary: https://www.glassdoor.co.in/Interview/Confiant-Interview-E2287138-RVW80592379.htm, https://www.glassdoor.com/Interview/Confiant-Interview-E2287138-RVW87805023.htm and https://www.glassdoor.ca/Interview/Confiant-Interview-E2287138-RVW97659092.htm (the summary did not say which address holds which review). Search summary. [C, SS]
54. Scoutify, Confiant interview page, https://scoutify.com/companies/confiant/interview/ (questions inferred by the site). Search summary. [S, SS]
55. 1point3acres interview list, Confiant, https://www.1point3acres.com/interview/company/confiant (HTTP 404). [checked]

**Local**
56. First-pass notes, `research_notes/Employer interview cards Acquia to ELLKAY/group-5-circleci-coinbase-comcast-confiant.md`, and the cards in `career-data/interview-prep/`: `circleci-support-engineer.md`, `coinbase-data-analytics-engineer.md`, `coinbase-custody-product-operations-specialist.md`, `comcast-freewheel-data-engineer-2.md` and `confiant-support-engineer.md` (all 2026-12-23). [local]
