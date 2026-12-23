# Group 7 interview research: Deepgram, Boomi, Databento, Cordance (two roles) and Appfire (researched 2026-12-23)

Notes for the writer of six interview study cards, one per role. Facts are as of 2026-12-23 unless a line gives another date. Each role section has a Takeaway, Cited Findings (steps, what each round tests, values, company facts, statistics, coverage, questions to ask), Inferences and Gaps. The two Cordance roles serve the same business unit, so section 5 points back to section 4 for the shared facts. The last two sections give the report counts and method notes, and the numbered source list.

## Search log

I used 54 of the 55 WebSearch calls allowed; 1 was left unused. Queries, in the order run:

1. `Deepgram interview process questions glassdoor`
2. `Boomi data engineer interview questions`
3. `Databento interview process`
4. `Cordance acquires software company Aldrich`
5. `Appfire customer success manager interview questions`
6. `Deepgram raises funding 2026`
7. `Boomi 2026 announces acquisition OR layoffs OR CEO`
8. `Databento funding round 2026`
9. `Cordance vertical SaaS acquisition 2026`
10. `Appfire 2026 news CEO acquisition`
11. `"Aldrich" WebAlliance ERP ecommerce distributors Cordance`
12. `Deepgram interview experience reddit OR blind 2025 OR 2026`
13. `Deepgram 面经 OR 面试 OR 一亩三分地`
14. `Boomi interview process rounds glassdoor 2025 2026 difficulty`
15. `Boomi 面经 OR 面试 OR 一亩三分地 data engineer`
16. `Databento support engineer interview glassdoor OR reddit OR blind`
17. `Appfire careers values "hiring process" interview steps`
18. `Appfire Technologies interview process glassdoor customer success 2025 OR 2026`
19. `Atlassian Data Center end of life 2029 announcement Marketplace apps`
20. `Cordance interview glassdoor OR indeed customer support OR onboarding`
21. `Databento glassdoor interview review 2025 2026 take-home round`
22. `Deepgram Revenue Operations Analyst interview questions glassdoor`
23. `Deepgram operating principles "compress before you communicate"`
24. `Boomi completes Rivery acquisition data integration`
25. `Boomi layoffs 2025 OR 2026 employees`
26. `Appfire "show us your craft" hiring`
27. `Deepgram Singapore APAC headquarters EDBI` plus an executive's name and `2026` (the name, an executive below the CEO, removed on 2026-12-23 in review)
28. `Deepgram recruiter OR "people operations" OR talent interview glassdoor`
29. `Boomi data analyst OR "business intelligence" OR "data engineer" interview SQL assessment glassdoor 2025`
30. `Databento 面经 OR 一亩三分地 OR 面试`
31. `Appfire company values culture "Appfire" values list`
32. `Deepgram interview questions glassdoor "interviews" difficulty rating positive experience`
33. `Boomi interview questions glassdoor difficulty rating "interview experience" positive percent`
34. `Matt Dircks named Appfire CEO`
35. `Appfire layoffs OR restructuring 2025 OR 2026`
36. `Cordance Aquiline Caroline Morris CEO vertical software`
37. `Deepgram layoffs OR "laid off" 2025 2026`
38. `Deepgram announces launch 2026 Flux Saga voice agent new model`
39. `Appfire acquires app 2025 OR 2026 announcement`
40. `Appfire OR Cordance 面试 OR 面经 OR 一亩三分地`
41. `Boomi interview indeed OR prepfully OR jointaro data engineer questions`
42. `Deepgram acquires Daily Pipecat`
43. `"Deepgram" "People AI Operations" OR "AI Operations Specialist"`
44. `Aldrich Web Solutions interview OR reviews glassdoor indeed Marion Illinois`
45. `Databento interview reddit OR teamblind OR levels.fyi candidate experience`
46. `Appfire customer success manager interview glassdoor final round CRO renewal questions`
47. `Cordance Group interview questions glassdoor rated difficulty experience`
48. `Databento OR Deepgram 知乎 OR 小红书 面试 经验`
49. `Boomi interview 2026 HackerRank OR CodeSignal OR "online assessment" SQL Python`
50. `Appfire Data Center to Cloud migration customers apps program 2026`
51. `Appfire owned by TA Associates investors employees apps Atlassian Marketplace largest`
52. `Deepgram customer success OR operations interview glassdoor 2026 questions take-home`
53. `Deepgram "AI-first" company Scott Stephenson employees build agents internal operations`
54. `aldrichsolutions kayako OR "Aldrich Solutions" support ticket WebAlliance help`

Other reads: 43 WebFetch calls; downloads of the public job board APIs (Ashby for Deepgram; Greenhouse for Boomi, Databento, Cordance and Appfire); and downloads of seven Aldrich Web Solutions pages. The source list gives each page's date and read type.

## How to read the tags

- `[candidate reports only]`: the claim rests only on anonymous candidate reports.
- `[inferred from JD]`: my inference from the posting or the employer's own pages, not reported by anyone. `[inferred]` marks an inference from the other evidence named in the same line.
- "read as a search summary" (or "search summary"): I saw only the search tool's summary of the page, not the page. Treat these facts as weaker. The Glassdoor summaries often did not say which review URL held which claim, so the source list gives URL sets.
- `[general term]`: a plain definition from general knowledge, not from a source. Check it before use.
- Source numbers: S = web page, L = local file in this repository. "Search N" points to the search log above. Every page was read or seen on 2026-12-23 unless the source list says otherwise.

## How the search went (read before trusting any count)

- Glassdoor: not fetched, because it refuses automated reads (HTTP 403, seen earlier today). Every Glassdoor fact here was read as a search summary. No Glassdoor report was read in full.
- Appfire.com: WebFetch got HTTP 429 twice, and a plain download got a "Vercel Security Checkpoint" page, which is bot detection. I did not try to get past it. Appfire's join, careers and culture pages are search summaries only.
- Comparably returned 403 for Deepgram, Boomi and Appfire. Databento's help center careers article returned 404. cordance.co/press_releases returned 404, so I used the news list on Cordance's home page. aldrichweb.com failed with a certificate error, so I used aldrichsolutions.com, the domain SourceForge gives [S58].
- Reddit and Blind: searched for Deepgram and Databento (searches 12, 16 and 45); nothing surfaced, and neither was read directly. Not searched for Boomi, Cordance or Appfire. Indeed: one combined search each for Boomi and Cordance found nothing; not searched for the others. LeetCode Discuss: not searched for any (none of these roles is a coding-puzzle role, and the budget was short).
- Mandarin sources: 5 searches (13, 15, 30, 40 and 48) covered all five employers (Deepgram 2, Boomi 1, Databento 2, Appfire 1, Cordance 1). They found 0 Mandarin interview posts. Search 40 returned 1point3acres threads about other companies only.
- Posting checks, 2026-12-23 at about 14:03 local, through the public APIs: all six postings were still open, and none had changed since its evaluation. Details are in each section.
- Nothing in this file copies an online test question or links a take-home submission. No recruiter or interviewer is named; only public executives are.

## 1. Deepgram: People AI Operations Specialist, remote US (row 158, score 4.2, applied 2026-12-23)

For the card header: URL https://jobs.ashbyhq.com/Deepgram/dbf72159-6a8f-4825-ae7c-124cfda76de4; legitimacy High Confidence; report career-data/reports/158-deepgram-2026-12-23.md; tracker row 158, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
Deepgram publishes no interview steps for this role, and no candidate report exists for any People, HR or People-tools role there. The employer does say what the interview asks: all 35 postings on its board (checked 2026-12-23) tell candidates to expect to walk through a workflow they built and where they drew the line between AI and their own judgment. Deepgram's only published process (a solutions engineer role, posted 2026-12-02) has five steps: recruiter, hiring manager, a practical assessment, a cross-functional panel, and a demo of a past win. Expect the same shape here, led by the Director of People Operations [inferred from JD]. Prepare a 5-minute walk-through of one agent with human approval built in, the first People workflow you would automate and how you would measure it, and how you would keep employee data safe. The biggest gaps are the People tools (Ashby, BambooHR, Lattice) and no-code automation platforms; the biggest process risk is slow follow-up, which four 2026 reports describe.

### Cited Findings

#### Steps in order
- The posting lists no steps. Its "AI-first by default" block tells candidates to expect to "walk us through a workflow you built" and to explain where they drew the line between AI and their own judgment (published 2026-11-18, still listed 2026-12-23) [S1], [L1]. The same block, with the same interview line, is in all 35 postings on Deepgram's Ashby board (checked 2026-12-23) [S1].
- The application form asks for a short description of a tool you built (2026-12-23) [L2].
- Deepgram's only published process, for a Senior Pre-Sales Solutions Engineer in Singapore (published 2026-12-02): a recruiter screen on experience, motivation and logistics; a hiring manager talk on technical depth and customer impact; a practical assessment with discovery, solution design and a short hands-on exercise; panel interviews with cross-functional partners; and a live demo and architecture walk-through of a past technical win [S1]. An earlier repo note recorded the same pattern [L13].
- The careers page gives no steps, only a candidate-safety warning about fake recruiters (no date shown) [S2]. Real recruiting mail comes only from an @deepgram.com address (posting, 2026-12-23) [L1].
- Candidate reports for other Deepgram roles (Glassdoor, read as search summaries):
  - Revenue Operations Analyst, San Francisco, interviewed January 2026, review dated 2026-04-30: asked about background and interest in the role; the interviewer joined late and seemed disengaged; the candidate called it a formality; no offer [S9] [candidate reports only].
  - Engineering, about 2024: recruiter screen; a technical screen with no coding (past work and data structure basics); a take-home to build a basic app; a 2.5-hour virtual onsite [S11] [candidate reports only].
  - Engineering, undated: a senior engineer, a product owner, a take-home, then a 90-minute demo in which the candidate added features [S11] [candidate reports only].
  - Sales, undated: recruiter, sales manager, a sales rep, the COO, and a presentation; repeated questions about the candidate's sales process; one candidate found the COO round stressful [S11] [candidate reports only].
  - Customer Success, 2021 to 2024: recruiter, Head of CS, senior leadership and a client case review about churn; another: 30-minute calls with managers and team leads, then a final panel presentation [S11] [candidate reports only; older sources].
- Timing: none found for this role. A third-party guide for engineering roles says 3 to 5 weeks (aggregator, not counted) [S14]. In 2026, one candidate was ghosted after the hiring manager call, another got a templated rejection after 10 days without updates, a March 2026 candidate said a recruiter did not know the policy on hiring from the candidate's country, and another said the recruiter running their process did not respond. Other reports, undated, praise feedback within 48 hours of each interview and a helpful head of talent [S10] [candidate reports only].
- The nearest open role: the board also lists a Revenue Operations Analyst in the Customer Success department (published 2026-10-20) [S1]. The January 2026 report above must come from an earlier opening of that title [inferred].
- Likely steps for this role [inferred from JD]: (1) recruiter screen; (2) the Director of People Operations, the stated partner; (3) a practical exercise or a live walk-through of a workflow you built, possibly designing an automation for a People process; (4) a panel with Talent, IT, Security or Finance, the groups the posting names [L1].
- Posting check (2026-12-23): listed, People department, "USA - Remote", pay unchanged [S1], [L2].

#### What each round tests, and reported questions
- The posting's stated interview content: a workflow you built, and the line between AI and your judgment. The same block says staff stay accountable for anything an agent produces for them, and that AI is judged by what it helps deliver, not by how often it is used (2026-12-23) [S1], [L1]. Follow-up depth: none found for any non-engineering role.
- Reported questions at Deepgram (other roles, search summaries): background and experience; describe a previous project; your approach to a technical problem; how you deal with difficult stakeholders; for CS roles: past churn, CS style, at-risk customers, and explaining things to stakeholders at different technical levels [S9], [S11] [candidate reports only].
- Coding: one engineering candidate described a coding task whose six test cases conflicted, with an unclear prompt (date not shown) [S11] [candidate reports only]. Whether this role has any coding round: none found. The posting requires working Python and SQL and comfort with REST APIs, webhooks and JSON [L1], so a light hands-on task is possible [inferred from JD].
- Hiring manager round [inferred from JD]: which People process you would automate first and why; how you would measure time saved and the employee experience; human-in-the-loop controls, escalation paths and permissions for sensitive workflows; working with Engineering and IT on security and on turning a prototype into a production tool; documenting so others can maintain it [L1].
- Tools to know at a basic level [inferred from JD]: Ashby (workflows, webhooks, API), Slack, Metaview, BambooHR, Lattice, Pave and Carta; also OysterHR, SequoiaOne and Ethena; the collaboration and identity stack Slack, Notion, Glean, Google Workspace and Okta; automation platforms such as Zapier, Workato and n8n. The posting says the specific People tools can be learned on the job [L1].
- Dashboards: the posting's examples are ARR per employee and manager-facing performance insights, shared with care for sensitive employee data [L1].
- How Deepgram runs AI inside the company (Anthropic's customer story about Deepgram; vendor-published; no date, 2026 footer) [S8]: an effort called DG2 to rebuild as an agentic company; all engineers moved to Claude Enterprise in mid-2026; reusable solutions become SKILL.md files in a shared deepgram/agents repository; Slack messages turn into Asana tickets or incident investigations; a multi-agent support system (Deephive) in which anything sent or changed needs human approval and sub-agents are read-only; recruiting used Claude Code during an applicant surge; every production change needs human sign-off. This is useful vocabulary for the walk-through; its figures are self-reported.

#### Values and the behavioral round
- Four operating principles, listed in every posting: Compress before you communicate (think first, lead with the bottom line); Resist entropy (question what exists before adding process or tools); Solve the category (fix recurring problems at the source); Work at the frontier (go after unsolved problems). The posting says the principles shape how Deepgram grows and evaluates its team (2026-12-23) [S1]. A search for the first principle's wording found it on no page outside the postings (search 23).
- Careers page values (no date shown): Stay flexible; Build together ("remote-first, not remote-only"); Be heard; AI-native, always building [S2].
- No scoring method is published [S1], [S2]. Stories to have ready [inferred from JD]: a recurring problem fixed at its source; a tool or process you removed instead of adding one; a bottom-line-first update to a non-technical partner; a time you caught and corrected an agent's output before it reached anyone.

#### Company, customers, recent news and the team
- What it sells: speech-to-text (Nova-3), text-to-speech (Aura-2), conversational speech recognition (Flux), the Voice Agent API and Saga, through cloud APIs or self-hosted deployments (2026-01-13) [S3], [L1].
- Scale (the counts differ by source and date): more than 1,300 organizations and 200,000 developers build with its APIs, and it has processed over 50,000 years of audio (2026-01-13) [S3]; 1,400 organizations (2026-08-18) [S4]; the posting says more than 5,000 organizations run it in production (2026-12-23) [L1].
- Funding and leadership: a $130 million Series C at a $1.3 billion valuation, led by AVP, with Twilio, ServiceNow Ventures, SAP and Citi Ventures among the new investors (2026-01-13) [S3]. CEO and co-founder Scott Stephenson [S3]. eWeek reported that he said the company was already cash-flow positive (search summary) [S19]. A careers-page blog headline introduces a new Chief Product Officer (date not shown) [S2].
- News, 2025 and 2026:
  - July 2025: Saga, described as a voice operating system for developers (search summary) [S17].
  - January 2026: bought OfOne, a voice AI platform for restaurant drive-thrus, now Deepgram for Restaurants [S3].
  - April 2026: Flux Multilingual generally available in 10 languages (search summary) [S16].
  - August 2026: Flux TTS generally available (2026-08-12, search summary) [S15]. A strategic investment from EDBI extended the Series C and funds an APAC headquarters in Singapore, led by a new Vice President and General Manager for APAC; APAC API requests grew 96% year over year, with customers in more than 20 APAC markets (2026-08-18) [S4].
  - October 2026: agreed to acquire Daily, maker of the open-source Pipecat voice agent framework; terms not disclosed; Pipecat stays open source; a new Real-Time Context Standard (2026-10-29) [S5]. Other coverage says a Daily co-founder becomes Head of Open Source and an independent Pipecat Foundation is planned (search summary) [S20]. No report of the deal closing was found (as of 2026-12-23).
  - Layoffs: none found for 2025 or 2026. Third-party trackers list a 2023 cut of about 20 people, unverified (search summary) [S18].
- The team: the role sits in People Operations, partners directly with the Director of People Operations, and works with Talent, IT, Security, Finance and Engineering (2026-12-23) [L1]. It is the only People-department posting among the 35 (2026-12-23) [S1]. Two earlier People postings, both closed, describe the team: a Director, People (posted 2026-07-17) to manage the People Ops Manager and the HRBP team, which it called lean, with AI-native execution and M&A due diligence among the duties [S7]; and a People AI & Automation Engineer (posted 2026-09-12), early career, partnering with the Head of People to build AI agents, an AI-first onboarding experience, and HRIS and Slack integrations [S6].
- Pay (unchanged since the evaluation): the tier for everywhere else in the US is $110,000 to $133,000; the SF, NYC and Seattle tier is $123,000 to $150,000; equity and a bonus in both (2026-12-23) [S1], [L2].

#### Glassdoor or Indeed statistics (seen)
- Glassdoor, search summary (2026-12-23): the Sales Engineer page shows difficulty 3 of 5 and 100% positive for its small sample, against a company average of 46.1% positive [S12]. No total count of Deepgram interview reviews appeared in the summaries.
- Comparably, search summary (the page refused automated reads with 403): most respondents call Deepgram's questions difficult and rate the experience highly; no numbers seen [S13].
- Indeed: not read.

#### Coverage: candidate reports used
- Glassdoor, read as search summaries: 13 reports, all for other roles. 5 are from 2026 (the Revenue Operations Analyst report, and four about follow-up: ghosting, a templated rejection, a recruiter unsure of a country policy, an unresponsive recruiter) [S9], [S10]. The other 8 are from 2021 to 2024 or undated: 2 engineering, 1 sales, 2 customer success, 1 coding task, and 2 positive notes on speed and the talent team [S10], [S11].
- Glassdoor read in full: 0. Blind 0 and Reddit 0 (search 12; nothing surfaced). LeetCode Discuss: not searched. Indeed: not searched. 1point3acres and other Mandarin posts: 0 (searches 13 and 48). Third-party guides: 1, not counted [S14].
- Reports for this exact role, or for any People role: 0.

#### Questions to ask
1. Which People workflow costs the team the most time today, recruiting in Ashby and Metaview or onboarding, and which should the first agent take on? [L1]
2. With OfOne and Daily joining in 2026 and a new Singapore office, how many new hires and countries will the onboarding experience need to cover in its first year? [S3], [S4], [S5]
3. The Claude case study describes a shared deepgram/agents repository of skills and human sign-off on every production change. Will People automations live in the same repository and go through the same review? [S8]
4. Which employee data may an agent read, and which actions always need a person's approval, such as offers, compensation in Pave or equity in Carta? [L1]
5. How will you judge the first 90 days: hours saved, fewer questions reaching the People team, or new-hire survey scores? [L1]
6. After launch, who owns an integration when a vendor changes its API: People Operations, IT or Engineering? [L1]

### Inferences
- The loop is most likely built around a demo or walk-through of a real build, not a LeetCode round: the posting says so in its own words, and Deepgram's one published process ends with a demo of a past win.
- The four principles are named as evaluation criteria in every posting, so at least one round will probably score answers against them. Have one short story per principle.
- Two acquisitions in 2026, a new APAC office and 35 open roles suggest that onboarding volume is a pain point the role is meant to fix. An onboarding agent that escalates to a person is a strong example to bring.
- Follow-up may be slow (four 2026 reports). Ask the recruiter for the timeline at the first call.
- Suggested tags for the card: the workflow walk-through, human-in-the-loop controls and employee data protection: More important (named in the posting). Python, SQL, REST APIs, webhooks and JSON: More important (named). Ashby, BambooHR, Lattice and the other named People tools: More important at a basic level (named, and a stated gap [L2]). Slack, Notion, Glean, Google Workspace and Okta: More important at a basic level (named as a plus). Algorithm puzzles: Less important (not named; no reports either way). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Medium for what the interview asks (the employer states it), Low for the steps (no report for this role).

### Gaps
- No report for this role or for any People role; no steps published for it; whether it has a take-home, a live build or a presentation is unknown; timing is unknown.
- Glassdoor was not read in full; Comparably was blocked; Blind and Reddit gave nothing; Indeed was not searched.
- Whether the Daily acquisition has closed is unconfirmed.

### Review 2026-12-23
Checked again on 2026-12-23 against the Ashby API (all 35 postings re-read), Deepgram's own pages and search summaries. Confirmed: the posting's pay, location, People department and 2026-11-18 publish date; the walk-through line in all 35 postings; the four principles; the people systems the card names (Ashby, BambooHR, Lattice, Pave and Carta are all in the posting's duty to integrate AI with existing tools and in its list of People systems that are a plus); the Singapore process; the Series C, APAC and Daily facts; and the AI engineer sheet as the right first sheet. Corrected: (1) follow-up: a search summary of Glassdoor's Deepgram interview pages (https://www.glassdoor.com/Interview/Deepgram-Interview-Questions-E1404455.htm and its page 2, read 2026-12-23) adds an October 2026 Marketing report of a rejection more than two weeks after the second round, so five of the six 2026 reports seen describe slow or no follow-up, not four of five; the same summaries give 40.4% positive with difficulty 3 of 5 (an earlier snapshot 50% and 3.28) and 22 days on average to hire. (2) The positive report of feedback within 48 hours is from 2022, not undated (search summary, 2026-12-23). (3) The APAC release says more than 1,400 organizations, not 1,400 [S4]. (4) The Director, People posting called the whole People team lean, not the HRBP team [S7]. (5) Staff below the CEO and founders are no longer named in this section; use their titles. Not re-found: the January 2026 Revenue Operations Analyst report [S9], kept as a search summary flagged as a candidate report. The shared search log (search 27) still names an executive; that is left to the coordinator.

## 2. Boomi: Data Engineer I, remote US (row 159, score 3.9, applied 2026-12-23)

For the card header: URL https://job-boards.greenhouse.io/boomilp/jobs/6303431004; legitimacy High Confidence; report career-data/reports/159-boomi-2026-12-23.md; tracker row 159, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
Boomi publishes no interview steps (careers page and posting, 2026-12-23), but the posting's accommodation note mentions extra time on assessments, so some Boomi hiring uses an assessment. Reports for data and BI roles (Glassdoor, search summaries, 2023 and 2024) describe a recruiter or HR screen, a timed SQL test (three questions, HackerRank style) or 30 to 45 minutes of coding with three SQL and three programming questions, then a group interview with two team members; OLAP versus OLTP came up. No report exists for Data Engineer I, or for any data role in 2025 or 2026. Prepare timed SQL (joins, window functions, deduplication), a short Python task, and clear answers on Airflow, dbt in Snowflake, cost tuning and a root-cause data quality fix. The biggest gaps are Snowflake, dbt and Airflow, the core of the team's stack [L4].

### Cited Findings

#### Steps in order
- The posting lists no steps (first published and updated 2026-12-22, open 2026-12-23). Greenhouse department IT; the Data Warehouse team in Data Engineering; workplace type Remote, with base locations Austin and Conshohocken; requisition JR106480 [S21], [L3].
- The form asks for a short answer, in full sentences, on what excites you most about Boomi; whether you used AI on your resume or application; which languages you can communicate in professionally; any relationship with a Boomi employee; and accommodations, where the help text gives "extra time on assessments" as an example (2026-12-23) [S21]. An earlier repo note drew the same conclusion: Boomi uses assessments for some roles, platform not named [L14].
- The careers page has no steps, tips or FAQ (2026-12-23) [S22].
- Candidate reports, data and BI roles (Glassdoor, read as search summaries):
  - Sr Data Engineer, June 2023: 30 to 45 minutes of coding rounds with three SQL questions and three programming questions; OLAP versus OLTP; the recruiter focused on skills and seemed to want a close match to the posting; the candidate called the overall experience not great [S30] [candidate reports only; 2023 source].
  - Sr Data Engineer, Philadelphia, May 2024: a casual interview built on pre-written questions about the candidate's unique experiences rather than right or wrong answers; a question on handling conflict [S30] [candidate reports only].
  - Senior Advisor, Business Intelligence (2024 in one summary; no date in another): a HackerRank-style SQL assessment of three questions, which HR reviewed, and a group interview with two team members [S30] [candidate reports only].
- Candidate reports, other roles (search summaries) [S31] [candidate reports only]: SDE, Bengaluru, late 2025: four rounds, the first an online test of multiple-choice questions of medium difficulty. Software engineering: an HR call, a talk with someone in the department, then a technical interview with two senior developers. Another engineering report: an SQL query and a question on join types, plus Java coding. Customer Success: a recruiter, then two CS managers. SDR, Vancouver: a phone screen, a take-home, two SDR managers, then the VP of Sales.
- The 2025 and 2026 experiences in the summaries skew negative: slow processes, a hiring freeze after several rounds, a rushed interviewer [S31] [candidate reports only].
- An aggregator page (2026) says technical roles may include HackerRank, an assignment or a presentation (not a candidate report; not counted) [S32].
- Likely steps for this role [inferred from JD and reports]: (1) recruiter screen; (2) an online SQL test, possibly with Python, probably on HackerRank; (3) a technical interview with data engineers on SQL, pipeline design and the named tools; (4) a hiring manager or team interview on behavior and stakeholders.
- Posting check (2026-12-23): open; pay still not posted [S21], [L4].

#### What each round tests, and reported questions
- SQL test: three questions, HackerRank style; or three SQL plus three programming questions in 30 to 45 minutes; one engineering report asked about join types [S30], [S31] [candidate reports only]. Depth: the 2023 summary called the programming questions easy LeetCode-style ones [S30] [candidate reports only]. Question wording is not recorded here, by rule.
- Concepts reported: OLAP versus OLTP [S30] [candidate reports only].
- Behavioral prompts reported: a complex data integration project you worked on; handling conflict [S30] [candidate reports only].
- Follow-up depth: the 2023 candidate struggled because they lacked pure ETL experience, and felt the recruiter wanted a close match to the posting. Expect questions on each tool the posting names [S30] [candidate reports only].
- From the posting [inferred from JD]: build, test and monitor pipelines with Airflow, Python, Rivery and Boomi; develop dbt models in Snowflake and tune them for performance and cost; fix data quality and pipeline issues at the root cause; AWS and Terraform; CI/CD for data code; AI tools for development, documentation and analysis; triage requests to the team [L3]. Likely questions: an incremental load design, safe reruns, dbt tests and sources, Snowflake warehouse sizing and credits, Airflow retries and backfills, and how you found the root cause of a data quality bug [inferred from JD].
- A closed Sr. Data Engineer posting for Boomi's IT Data Management team (shown as "6+ months ago" on an investor's job board) named Boomi, Boomi Data Hub and MDM, Snowflake, dbt, Airflow (a bonus), Rivery, Python, SQL, AWS, Azure, Tableau and Power BI (a bonus), and asked for 7+ years [S28]. It is probably the same IT data group [inferred], so Boomi's own MDM product (Data Hub) may come up.

#### Values and the behavioral round
- Values: Be Bold (pursue the vision, think beyond limits, own results); Be You (show up as yourself, value others' strengths); Be Boomi (commit to excellence, stay focused and united, own the experience for customers and partners) (careers page, 2026-12-23) [S22]. The posting closes with the same three [L3].
- Style: pre-written questions about unique experiences, and a conflict question (Sr Data Engineer, 2024) [S30] [candidate reports only]. Stories to have ready [inferred from JD]: a data quality issue fixed at the root cause; a pipeline made faster or cheaper; a new tool learned quickly; a disagreement with a business partner over a metric definition.

#### Company, customers, recent news and the team
- What it sells: the Boomi Enterprise Platform: integration (iPaaS), API management, Data Integration (formerly Rivery), Data Hub, managed file transfer (Thru) and Agentstudio for AI agents (2026-02-04 and 2026-10-19) [S23], [S26]. A September 2026 release calls Boomi the data activation company for AI [S25]. 30,000+ customers, over a quarter of the Fortune 500, 800+ partners (2026-02-04) [S23]. A Gartner Magic Quadrant Leader for iPaaS for the 12th year in a row (2026-02-04) [S23].
- Ownership and leadership: Francisco Partners and TPG agreed to buy Boomi from Dell for $4 billion on 2021-05-02 [S27] [2021 source; no later ownership change found]. Steve Lucas has been Chairman and CEO since December 2022 [S27], [S25]. Headquarters: Conshohocken, Pennsylvania [S27]. More than 2,200 employees (2026-09-24) [S25].
- News, 2024 to 2026:
  - December 2024: the Rivery deal (Business Wire release dated 2024-12-12; MergerLinks dates the agreement 2024-12-17; search summaries) [S29].
  - May 2025: Thru, a managed file transfer company, announced [S27]; Boomi later said Thru adoption rose more than 270% after the deal [S23].
  - 2026-02-04: a momentum release: 75,000 agents in production in the body but 90,000+ in the subtitle (do not quote either); the Vancouver team grew to 250+; headcount up nearly 40% over three years [S23].
  - 2026-05-13: a letter of intent to acquire Lunar.dev, an AI and MCP gateway company, to become part of Boomi Connect [S24]. BoomiWorld 2026 was in Chicago that week, and Reworked later described the purchase as made in July (search summaries) [S33].
  - 2026-09-24: a new CFO named, after seven and a half years at Proofpoint [S25].
  - 2026-10-19: agreed to acquire Elementary Data, a data observability company that began as an open source project, offers an MCP server and is used by 1,500+ data teams; terms not disclosed; Boomi's second acquisition of 2026 [S26].
  - Layoffs: no official announcement found for 2025 or 2026. Anonymous employee reviews claim repeated cuts, without dates or numbers (search summary, unverified) [S34].
- The team: the Data Warehouse team in Data Engineering serves internal business users in every department and owns ELT from planning to testing; its stack is Airflow, Snowflake, dbt, AWS, Rivery, Boomi, Python and Terraform (2026-12-23) [L3].
- Pay: not posted for this job, while 28 of the 47 postings on Boomi's board show a pay figure (2026-12-23) [S21]. The closed senior posting said base pay at headquarters began at $159,016 for 7+ years [S28]; that is no guide to an entry title [inferred].

#### Glassdoor or Indeed statistics (seen)
- Glassdoor, search summaries (2026-12-23): the SDE 1 page shows difficulty 3 of 5 and 100% positive from one rating; the company average was 34.8% positive on one page and 39.6% on another [S31]. The two averages disagree; do not quote either.
- Indeed: search 41 (Indeed, Prepfully and Jointaro) returned only Glassdoor pages.

#### Coverage: candidate reports used
- Glassdoor, read as search summaries: 3 reports for data or BI roles (2023, 2024, 2024) [S30], and 7 for other roles (one late 2025 SDE report, two 2025 or 2026 complaints about a freeze and a rushed interviewer, and four undated or older reports for software engineering, CS and SDR roles); some of the 7 may be the same review [S31]. From 2025 or 2026: 3, none for a data role.
- Glassdoor read in full: 0. Indeed, Prepfully and Jointaro: 0 (search 41). Blind and Reddit: not searched. LeetCode Discuss: not searched. 1point3acres and other Mandarin posts: 0 (search 15). Aggregators: hyring.com, not counted [S32]; the Dataford summary listed no Boomi data engineer guide (search 29).
- Reports for Data Engineer I: 0.

#### Questions to ask
1. The team runs Rivery, which Boomi now sells as Boomi Data Integration. Does the warehouse team use Boomi's own products first and feed problems back to Product? [S23], [L3]
2. Elementary Data is joining Boomi. Will the team use it for tests and monitoring on the dbt and Snowflake stack? [S26], [L3]
3. How is Snowflake cost tracked per dbt model, and what does cost tuning look like from week to week? [L3]
4. Which loads run in Airflow and which in Rivery or Boomi, and who owns each? [L3]
5. How do requests from other departments reach the team, and how are they triaged and prioritized? [L3]
6. What would a strong first 90 days look like for a Data Engineer I? [L3]

### Inferences
- A timed SQL test is the most likely technical gate: three data and BI reports describe one, and the posting asks for "very strong SQL" [S30], [L3].
- Expect each named tool to be checked, since the 2023 report says the recruiter wanted a close match to the posting.
- Boomi bought data integration and data observability companies in 2024 and 2026. A "why Boomi" answer can tie the internal data team to those products.
- The posting asks for 1 to 2 years and the evaluation flags the level [L3], [L4]; prepare a short answer on why this level and this team.
- Suggested tags for the card: timed SQL (joins, window functions, deduplication): More important (posting and 3 reports). Python coding: More important (posting; 1 report of programming questions). dbt, Snowflake and Airflow basics: More important (named; a stated gap [L4]). OLAP versus OLTP and data modeling: More important (reported). Terraform, AWS, Rivery and the Boomi platform: More important at a basic level (named as desirable). Algorithm puzzles beyond the easy level: Less important (not named; no reports either way for data roles). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Low to Medium. The reports agree on a SQL test, but none is for this title or from 2025 or 2026.

### Gaps
- No report for this title or for any data role since 2024; the assessment platform for this role is unknown; pay is not posted; Indeed, Blind and Reddit were not read; Glassdoor was not read in full.

### Review 2026-12-23
Checked again on 2026-12-23 against the Greenhouse API, Boomi's own pages and search summaries. Confirmed: title, requisition JR106480, location United States of America with workplace type Remote, first published and updated 2026-12-22, still open, no pay posted (28 of 47 postings show pay), 1 to 2 years asked, and the form's questions [S21]; Rivery is now Boomi Data Integration (2026-02-04) [S23]; the closed senior posting [S28]. Wrong, and corrected in the card: (1) Boomi does publish its steps. Its blog post "What to Expect During the Interview Process at Boomi" (https://boomi.com/blog/boomi-interview-what-to-expect/, published 2023-03-16, read in full 2026-12-23) lists a recruiter review of the application, a phone call of about 30 minutes with a recruiter, a first round of up to about an hour usually with the hiring manager, then 1 to 3 interviews with peers, a cross-functional partner or the manager's manager; technical roles may have a technical interview on HackerRank, and candidates may be asked to prepare a presentation on an assignment; no timeline. The aggregator [S32] repeats that page. So the Takeaway's "publishes no interview steps" and the evidence grade Weak are out of date; the card now says Medium to Weak. (2) Elementary Data is acquired, not only agreed: Constellation Research says Boomi "has acquired" it (2026-10-19) [S26], and Boomi lists it as a product (https://boomi.com/platform/elementary-data/, read 2026-12-23). (3) Boomi Data Hub is confirmed as Boomi's lightweight master data management product (https://boomi.com/platform/data-hub/, no date shown, read 2026-12-23). (4) The card stated the owner's answer to the form's AI question; it now points to the application draft instead. Not re-checked, because the search budget ran out: the Glassdoor data and BI reports [S30] and other-role reports [S31], kept as search summaries flagged as candidate reports. The shared source list (S25) still carries the CFO's name in its title and address; that is left to the coordinator.

## 3. Databento: Technical Support Engineer (L1/Frontline Support), remote US (row 161, score 4.0, applied 2026-12-23)

For the card header: URL https://job-boards.greenhouse.io/databento/jobs/7676362; legitimacy High Confidence (an old listing; see G in the report); report career-data/reports/161-databento-2026-12-23.md; tracker row 161, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
Databento publishes its hiring process in a job applicant FAQ (2023-10-01; no newer version found): a human reads every application; only selected candidates hear back; usually 3 to 4 rounds of 30 to 60 minutes on Zoom or Google Meet, including a behavioral interview of about an hour; most roles no longer have a take-home, and where one exists it takes about an hour and is graded on writing, organization, correctness and research; two references, usually former managers, near the offer; about 3 to 4 weeks in all. No candidate report from 2025 or 2026 exists for any Databento role, and none for support. Prepare to troubleshoot a customer's API problem out loud (authentication, a missing or unexpected record, the wrong schema, a size or rate limit), to explain market data basics and Databento's schemas, and to write a clear escalation and a short doc fix. The biggest gaps: no Databento API or trading experience (strongly preferred) and the Linux and network tools listed [L6].

### Cited Findings

#### Steps in order
- Employer FAQ (published 2023-10-01; page footer 2026; read 2026-12-23) [S35]: apply on Databento's own site; a human reviews every application, not AI; only selected candidates are contacted, with no feedback or informational calls before the first round; typically 3 to 4 rounds of 30 to 60 minutes each, usually on Zoom or Google Meet; a behavioral interview of about an hour; take-homes are no longer used for most roles, and where used they take about an hour, with grading criteria printed at the bottom (generally writing, organization, correctness and research under a time limit); two professional references, usually former managers, near the offer; about 3 to 4 weeks on average; titles may change at the offer to match experience; no external recruiters; rejected candidates may reapply after 6 to 12 months. [2023 source; the 2023 company reply below fits it, and no newer statement was found.]
- Help center careers article (seen only as a search summary; it returned 404 on 2026-12-23): after the resume review, the first step is a first-round interview; two references; 3 to 4 weeks [S44].
- The posting lists no steps (first published 2026-03-23, updated 2026-12-18, open 2026-12-23). Beyond the standard fields, the form asks for a start date, a few words on why you are interested, and sponsorship [S41], [L5]. 20 of the 22 Databento postings show the same 2026-12-18 update date, so that date likely reflects a board-wide update, not a change to this job [S41] [inferred]. Official emails come only from @databento.com or us.greenhouse-mail.io [L5].
- Candidate reports (Glassdoor, read as search summaries; none from 2025 or 2026) [S43] [candidate reports only]:
  - October 2023: a take-home described as 30 to 60 minutes took the candidate 5 to 6 hours. Databento replied that it had changed the process so that the first round is an actual interview.
  - December 2023, a TAM or CSM role: the assignment asked for an analysis of the company's selling points and a cold email pitch. The candidate warned that the company gathers leads and sales information from candidates it does not plan to hire. In its reply to the October 2023 review, Databento said it had revised the process so that assignments cannot be used to gather leads, starting with an interview instead.
  - One summary says a candidate's process took 4 weeks (role and date not shown; possibly one of the reports above).
  - Operations Associate, undated (French Glassdoor page): write a LinkedIn post about a fictional partnership, and explain how you would roll out an internal process.
- Likely steps for this role [inferred from JD and FAQ]: (1) a first-round interview with the hiring manager or a support lead; (2) a technical or troubleshooting interview on APIs, Python and logs, possibly with the docs open; (3) the behavioral interview of about an hour; (4) possibly a short written task, such as answering a sample ticket or improving a doc; then references.
- Posting check (2026-12-23): open; pay range unchanged ($65,000 to $150,000) [S41], [L6].

#### What each round tests, and reported questions
- What Databento says it weighs (FAQ, 2023-10-01) [S35]: the quality of work over the number of jobs or titles; hands-on practice over theory; staying in jobs over frequent changes; attention to detail, since errors in public work are costly and resume consistency can matter; concise and honest remote communication, judged apart from English fluency; individual contributor experience; experience at companies of a similar size.
- Written work, if any: graded on writing, organization, correctness and research [S35].
- Reported questions for support: none found. Reported tasks for other roles: a sales assignment, a LinkedIn post, a rollout plan [S43] [candidate reports only]. Follow-up depth: not reported.
- From the posting [inferred from JD]: first contact on API usage, onboarding, authentication, integration and billing; escalation to L2/L3 support or engineering with ticket status, reproduction steps and logs; docs, FAQ and onboarding improvements; occasional tutorials and blog posts; the Slack and Reddit communities; Python; troubleshooting tools Wireshark, tcpdump, ss, nc, telnet, strace, gdb, perf, eBPF, lsof, curl, xxd, jq and SQL; observability tools Grafana, Prometheus, Loki and Sentry [L5].
- What customers ask, from the docs FAQ (read 2026-12-23; no dates on the articles) [S39]: client libraries versus calling the API directly; streaming versus batch download for historical data; usage-based pricing and credits; product versus instrument versus listing; venue versus publisher; the MBP-1, TBBO and BBO schemas. The docs navigation also covers authentication and API keys, rate and size limits, live versus historical data, the MBO, MBP-10, OHLCV and trades schemas, symbology, the DBN encoding and timestamps [S39].
- Plain-English glosses for the card [general term; check each against the docs, S39]: MBO is every order book event, order by order; MBP-1 is the best bid and ask with each update; MBP-10 is the top ten price levels; TBBO pairs each trade with the best bid and ask just before it; BBO samples the best bid and ask at fixed intervals; OHLCV is open, high, low, close and volume bars; trades is every trade. DBN is Databento's binary file format. Symbology maps tickers and contract names to numeric instrument IDs.
- Support channels (support page, 2026-12-23): live chat through Intercom, a Slack community, support@databento.com, the docs, and a status page at status.databento.com; no hours, response targets or support tiers are stated [S38].
- On-call: one search summary said the role includes an on-call rotation, but the US, Europe and APAC postings and the Built In copy say nothing about on-call (checked 2026-12-23), so treat that claim as unsupported [S41], [S42]. The Europe and APAC L1 postings say they cover their regions' business hours [S41]. Ask about US hours.
- Products and events to know (careers and about pages, 2026-12-23): live and historical data, corporate actions, a security master, packet captures (PCAPs) and dedicated connectivity; CTA and UTP SIP PCAPs (2026-11-20); changes to support 23/5 US equities trading (2026-11-23) [S36], [S37].

#### Values and the behavioral round
- No named values list was found. The FAQ's list of what it weighs (above) is the closest thing [S35]. The careers page describes a culture that is easygoing and driven, mixing startup energy with a quant firm's curiosity, on a team spread across eight time zones [S36].
- The behavioral interview runs about an hour [S35]. Stories to have ready [inferred from FAQ and JD]: an error you caught before it reached a customer; bad news you told someone early and plainly; a short written explanation that unblocked a user; a document you fixed because the same question kept coming. Expect questions on job changes, since the FAQ says frequent changes count against a candidate [S35].

#### Company, customers, recent news and the team
- What it sells: market data through one API, live and historical, for futures, options, equities and indices, plus corporate actions, a security master, PCAPs and dedicated connectivity; pay-as-you-go pricing was its founding idea (about page; Series C post, 2026-11-12) [S37], [S40].
- Size and growth (careers page, 2026-12-23): $235 million raised to date; revenue up 6.65 times year over year; 140,000+ users; 70+ venues [S36]. Just under 40 employees (2026-11-12) [S40].
- Founded in February 2019; CEO and co-founder Christina Qi [S37].
- Customers: quantitative trading firms, brokerages, asset managers, commodities firms and digital asset companies; enterprise contracts with five of the six largest frontier AI labs (2026-11-12) [S40].
- News: a $97 million Series B led by NEA (July 2026; coverage says the round drew more than $300 million of interest, search summaries) [S37], [S45]; a $100 million Series C at a $1.1 billion valuation, led by Fifth Down Capital, with Fitch Ventures joining as a strategic investor (2026-11-12) [S40]. The Series C post says revenue more than doubled since the Series B and announces buildouts at nine data centers, including ASX, HKEX, JPX, LSE and Equinix LD4, as a first phase of global expansion [S40]. December 2025: the CEO received the UBS Female Founder Award [S37]. Layoffs: none found.
- The team: L1 is the first point of contact and escalates to L2/L3 support or engineering [L5]. Databento has three L1 postings: Remote US ($65,000 to $150,000), Europe ($65,000 to $150,000) and APAC ($45,000 to $115,000); the last two were published 2026-06-02 for regional business hours. It also posted a Lead Developer Advocate and a Content Engineer on 2026-12-16 [S41]. Those roles may share the docs, tutorial and community work [inferred].

#### Glassdoor or Indeed statistics (seen)
- Glassdoor, all Databento roles (search summary; page updated 2024-02-28): 9 ratings, 25% positive, difficulty 3.13 of 5 [S43]. Old and small.
- Indeed: not searched.

#### Coverage: candidate reports used
- Glassdoor, read as search summaries: 3 reports (October 2023, December 2023, one undated) plus the page's statistics [S43]. From 2025 or 2026: 0. Glassdoor read in full: 0.
- Blind 0, Reddit 0 and Levels.fyi 0 (searches 16 and 45; none surfaced). LeetCode Discuss: not searched. Indeed: not searched. 1point3acres and other Mandarin posts: 0 (searches 30 and 48).
- Reports for any support role: 0.

#### Questions to ask
1. The Europe and APAC L1 roles cover their regions' business hours. Which hours does the US L1 cover, and is there any weekend or on-call duty? [S41]
2. Which ticket types reach L1 most often: authentication, billing and credits, symbology, or missing or unexpected data? [S39], [L5]
3. With 23/5 US equities trading and the new SIP PCAPs, which customer questions do you expect to grow in 2027? [S36]
4. How will L1, the new Lead Developer Advocate and the Content Engineer split the docs, the tutorials and the Slack community? [S41]
5. What must a good escalation to L2 or engineering contain here? [L5]
6. Do the frontier AI labs you now serve get a separate support path or response target? [S40], [S38]

### Inferences
- Writing quality will likely be judged in every round: the FAQ grades written work on writing and organization and values concise remote communication.
- A practical support exercise (a sample ticket or a doc fix) is plausible but not reported for this role.
- The listing has been open since March 2026 with a wide pay band; it may be a standing opening [L6].
- Suggested tags for the card: API troubleshooting and a clear escalation: More important (posting). Market data basics, Databento's schemas, symbology and DBN: More important (the posting strongly prefers API and market data experience). Python: More important (posting). Linux and network tools (curl, jq, lsof, ss, tcpdump, strace and the rest): More important at a basic level (named as a plus; no reports either way). Observability tools (Grafana, Prometheus, Loki, Sentry): More important at a basic level (named as a plus). Writing a short tutorial or doc fix: More important (posting and FAQ). Algorithm puzzles: Less important (not named; no reports either way). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Medium for the steps (published by the employer, but in 2023), Low for what each round contains.

### Gaps
- No report for a support role; no report from 2025 or 2026; the FAQ dates from 2023; whether this role has a written exercise is unknown; US hours and on-call are unknown; Glassdoor was not read in full; Indeed was not searched.

### Review 2026-12-23
- Wrong: the applicant FAQ is not only a 2023 source. Its page data gives datePublished 2023-10-01 and dateModified 2026-06-05, and its text says most roles dropped the take-home in the era of AI, so it describes the current process (https://databento.com/blog/job-applicant-faq, read in full 2026-12-23). The FAQ also says the take-home used to stand in for a live technical round, that the title changes at the offer only on rare occasions, and that its applicant tracking system may flag as spam someone who applies to many jobs at once or too often. "How sure" for the steps can rise to Medium to high; the content of each round stays Low.
- Confirmed: job 7676362 was first published 2026-03-23, updated 2026-12-18 and still open at 16:18 EST on 2026-12-23, about 9 months (https://boards-api.greenhouse.io/v1/boards/databento/jobs/7676362?questions=true, read 2026-12-23); the posting's phishing notice (official email only from @databento.com or us.greenhouse-mail.io; scammers offer fake interviews and ask for purchases); the Series B ($97 million led by NEA, demand past $300 million; SiliconANGLE, https://siliconangle.com/2026/07/09/market-data-platform-startup-databento-closes-97m-round-drawing-300m-investor-demand/, 2026-07-09, read in full 2026-12-23); the MBP-1, TBBO and BBO glosses (https://databento.com/docs/faqs/difference-between-mbp-and-tbbo, read in full 2026-12-23).
- Added: a second search summary of the help center careers article (HTTP 404) gives an older shape, a first round, often a take-home, then talks with 2 to 3 team members, and says the article was last updated more than two years ago. One Glassdoor search summary dates the review of the 5-to-6-hour take-home December 2023, not October 2023; the summaries disagree [candidate reports only].
- The card now has the three new header lines, puts the API case and the written work first in its study list, moves `hire-fit` to Less important and adds `ind-how` and `oa-ai`.

## 4. Cordance: Onboarding Specialist, for Aldrich Web Solutions, remote US (row 195, score 3.6, applied 2026-12-23)

For the card header: URL https://job-boards.greenhouse.io/cordance/jobs/5513675008; legitimacy High Confidence (employer's own board; the business it serves is not named); report career-data/reports/195-cordance-2026-12-23.md; tracker row 195, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
The role almost certainly serves Aldrich Web Solutions: the Greenhouse department is "Customer Success - Aldrich", and Aldrich's site calls itself a business unit of Cordance Operations LLC (2026-12-23). Aldrich sells WebAlliance, ecommerce that plugs into a distributor's ERP (Epicor Prophet 21, TrulinX or Acumatica), plus a Service & Invoice Portal. Its pricing page promises a 12-week onboarding with an integration and project plan, training and an implementation manager. Neither Cordance nor Aldrich publishes interview steps, and no report exists for an onboarding, implementation or Aldrich role. Cordance Group reports from 2026 (search summaries) describe short loops: an HR screen, then a manager, then an executive, with questions on background, the approach to customer success, and change management when teams resist. Prepare a 12-week launch plan for a distributor, a data import and mapping story (catalog, customer-specific pricing and inventory from the ERP), how you handle a change request outside scope, and basic ERP and B2B ecommerce terms. The biggest gaps: formal onboarding years; Salesforce, HubSpot or NetSuite; project management tools [L8].

### Cited Findings

#### Steps in order
- The posting lists no steps (posted 2026-12-17, open 2026-12-23; requisition 406). The final candidate must pass a background check. The form asks for salary expectations and whether you meet the employment requirements: US work authorization, a pre-employment background check, and no contractual restrictions [S46], [L7]. Give the same salary answer you gave on the form (see the tracker note) [L15].
- Cordance's careers page gives no steps; it links to the Greenhouse board and applicant notices (2026-12-23) [S49]. Aldrich's own careers page says "Currently, no openings." (2026-12-23) [S53], so hiring for the Aldrich team runs through Cordance's board [S46] [inferred].
- Cordance Group reports (Glassdoor, read as search summaries) [S61] [candidate reports only]:
  - A customer success role, Boston, interviewed April 2026: one HR interview, scheduled within a week of applying; the interviewer knew little beyond the company and the general role; no follow-up.
  - Customer Success Manager, Boston, review dated 2026-06-09: a positive experience, average difficulty. The summaries report questions on background and the approach to customer success, probably from this review.
  - A President-level role in Raleigh, through a hiring agency (date not shown): a recruiter phone screen, a General Manager call, then a final call with the COO; prompt scheduling, well organized; asked how you approach change management when teams are resistant or unsure.
  - A recruiter-sourced report from January 2026: negative, no offer, no details.
- Aldrich itself: 0 reports (search 44).
- Likely steps for this role [inferred from JD and reports]: (1) an HR or recruiter screen; (2) the hiring manager, probably Aldrich's customer success or implementation lead; (3) a talk with the business unit leader or a short panel with support, product or sales, possibly with a scenario such as a launch plan; then the background check.
- Posting check (2026-12-23): open, no pay posted, unchanged since the evaluation [S46], [L8].

#### What each round tests, and reported questions
- HR screen: background, motivation and pay [S61], [S46] [candidate reports only for the first two].
- Reported questions: background; the approach to customer success; change management when teams resist new processes [S61] [candidate reports only]. Follow-up depth: not reported.
- From the posting [inferred from JD] [L7]: owning onboarding from requirements to the post-launch review; several implementations at once; the use cases, workflows and success criteria that drive configuration; data imports, integrations and configuration; troubleshooting with product, engineering and support; implementation metrics, customer satisfaction and launch readiness; scope control and change requests; early risk escalation; helping customers adopt new workflows. AI literacy is a listed competency: check AI-generated technical steps before advising a customer.
- The product you would onboard customers to (Aldrich pages, read 2026-12-23):
  - WebAlliance is built in-house and syncs directly with the ERP: customer-specific pricing, real-time inventory, order tracking and history, account statements, and online invoices with partial payments imported into the ERP; also sponsored search and automated emails [S55].
  - The Prophet 21 integration: pricing changes in P21 flow to the website; inventory syncs; online orders are processed in the ERP automatically; customer ship-tos come from P21. Aldrich contrasts its US-based support with Epicor's outsourced P21 support [S56].
  - The Service & Invoice Portal: 24/7 customer access to real-time ERP data; online invoice payments (scheduled ahead, or anonymous with no login), automated dunning emails, customizable fees, order tracking, purchase history, and search across invoices, quotes and orders [S57]. The Prophet 21 page adds web statements and open backorders [S56].
  - Pricing page: WebAlliance onboarding takes 12 weeks and includes an integration and project plan with training, and an implementation manager; the Service & Invoice Portal onboards in 1 week; support promises a ticket turnaround of 30 minutes or less, help documentation and 24/7 site monitoring; AI features include AI content generation, AI auto ordering and an AI product finder; the plans also list a PIM and punchout integration (2026-12-23) [S54].
  - Home page: guided implementation, with a goal of running in 90 days or less; US-based customer service (2026-12-23) [S51].
- Terms for the card [general term]: an ERP is the distributor's system of record for orders, pricing, inventory and invoices; a PIM holds product descriptions, images and attributes; punchout lets a buyer shop the distributor's site from inside the buyer's own purchasing system; a ship-to is a delivery address on a customer account.

#### Values and the behavioral round
- Cordance values (about page, 2026-12-23): Long-term partnership; Growth orientation; Commitment; Accountability and transparency [S48].
- Aldrich values (about page, 2026-12-23): Integrity with Every Step; Dedication to our People and Partners; Embracing Accountability (owning mistakes and going further to fix them for clients); Commitment to Quality; Delivering Results with Purpose [S52]. Its careers page names owning failure, getting things done, producing quality, treating others as you want to be treated, and giving and expecting respect [S53].
- No interview style is published. Stories to have ready [inferred from JD]: a mistake you owned and fixed for a customer; a project kept on schedule through a scope change; teaching a non-technical user a new workflow; a data mapping problem caught before go-live.

#### Company, customers, recent news and the team
- Cordance: "a North Carolina-based holding company, formed by Aquiline" to buy founder-owned vertical software companies, based in Raleigh (Aquiline page, 2026-12-23) [S50]; formed in 2021 per directory pages (search summary) [S62]. Executives: Caroline Morris (CEO), with a CFO, a Chief Strategy Officer, a General Counsel, a Chief Revenue Officer and a Head of People (about page, 2026-12-23) [S48]. Corrected on 2026-12-23 (review): the names below the CEO were removed, under the public repository rule.
- Cordance news on its home page (read 2026-12-23) [S47]: its SPOL business acquired Weave's Institutional Effectiveness product (2026-10-08); it acquired RT Systems, distribution software (2026-06-18); a strategic investment in Royal 4, industrial software (2026-03-19); a partnership with pearldive, AI workflow tools for secondhand retail (2026-03-11). Aggregators also list AppsAnywhere (October 2025) and McCreadie Group, pharmacy software (October 2026); neither is on the home page, so both are unverified (search summaries) [S62]. Corrected on 2026-12-23 (review): AppsAnywhere is confirmed by its own release of 2025-10-09, and the McCreadie Group purchase dates from 2022-04-04, so it is not recent news (sources in the review paragraph under section 4's Gaps). Layoffs: none found.
- Cordance's board (2026-12-23): 8 jobs. 5 are in Pune, India (4 in a department named GCC, likely a global capability center [inferred]), and 3 are remote US: these two Aldrich jobs and a President - Business Unit posted 2025-08-06. None shows pay [S46].
- Aldrich Web Solutions (about page, 2026-12-23) [S52]: founded in 1995 as a part-time venture; building sites with Prophet 21 and Acclaim integrations since 2004; moved from Oklahoma to Marion, Illinois in 2011; a mobile app in 2018; online invoice payments in 2019; an online customer service portal in 2020; a SalesRep app in 2022; the Acumatica integration and the purchase by Cordance Operations LLC in 2023. A deal record dates the purchase 2023-09-07 (search summary) [S59]. The site's address is now 16 W Martin Street, Raleigh [S53]. Tribute, maker of the TrulinX ERP, named Aldrich its ecommerce partner in 2019 (search summary) [S60] [2019 source, fact unchanged as far as found].
- Customers: wholesale distributors and light manufacturers in fasteners; pipes, valves and fittings; electrical; janitorial; medical supplies; safety; fluid power; HVAC (2026-12-23) [S56]. Named customers include Masterman's, Austin Hose, Memco Safety Supply, ALP Supply, Texcel Rubber and Southern Lock (a case study) [S51], [S55].
- The team: Customer Success - Aldrich; the specialist works with the product, engineering and support teams [S46], [L7].

#### Glassdoor or Indeed statistics (seen)
- None seen for Cordance Group; a search for its ratings found only single reviews (search 47). Cordant Group is a different company; ignore its figures.

#### Coverage: candidate reports used
- Glassdoor (Cordance Group), read as search summaries: 4 reports (interviewed April 2026; review dated 2026-06-09; January 2026; one undated Raleigh report) [S61]. From 2025 or 2026: 3. Glassdoor read in full: 0.
- Aldrich Web Solutions: 0 on any site (search 44). Indeed: 0 in the one search that named it (search 20). Blind, Reddit and LeetCode Discuss: not searched. 1point3acres and other Mandarin posts: 0 (search 40).
- Reports for onboarding, implementation or support roles: 0.

#### Questions to ask
1. Confirm early: is this role on the Aldrich Web Solutions team, onboarding WebAlliance customers? [S46], [S51]
2. The pricing page sets a 12-week onboarding. Where do launches slip most: ERP data mapping, pricing, design or the customer's own content? [S54]
3. Which ERP do most new customers run, Prophet 21, TrulinX or Acumatica, and does each have its own playbook? [S51], [S56]
4. How many implementations does one specialist run at once, and how is launch readiness measured? [L7]
5. How do new customers set up the AI features (content generation, auto ordering, product finder) during onboarding? [S54]
6. How does onboarding hand a customer to support after launch, given the 30-minute ticket turnaround promise? [S54]

### Inferences
- The loop will likely be short and conversational: the Cordance reports show one to three calls and no test.
- A scenario on a slipping launch or a scope change is plausible, given the competencies the posting stresses.
- Both Cordance applications (this one and row 174) went to the same Aldrich group on the same day (tracker, 2026-12-23) [L15]. The same people may see both; be ready to say which role fits better and why.
- Suggested tags for the card: the 12-week launch plan, data imports and mapping, and scope and change requests: More important (posting). ERP and B2B ecommerce basics (Prophet 21, pricing, inventory, invoices): More important (the product the team onboards). Salesforce, HubSpot and NetSuite: More important at a basic level (named; a stated gap [L8]). Asana, Jira and Monday.com: More important at a basic level (named as preferred). PMP or CSM certificates: Less important (a plus; nothing to study for an interview). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Low. The business unit is inferred, and no report covers this kind of role.

### Gaps
- The posting does not name Aldrich; the link rests on the department name and Aldrich's site. No report for onboarding, implementation or Aldrich roles; pay not posted; Glassdoor not read in full; Blind and Reddit not searched; Indeed checked in one combined search only.

### Review 2026-12-23
- Wrong: four executives below the CEO were named in this section and in both Cordance cards; titles replace the names (public repository rule). AppsAnywhere was marked unverified, but its own release confirms it: "AppsAnywhere joins Cordance to accelerate innovation in software access and delivery for Higher Education IT", PR Newswire, 2025-10-09 (https://www.prnewswire.com/news-releases/appsanywhere-joins-cordance-to-accelerate-innovation-in-software-access-and-delivery-for-higher-education-it-302579409.html, read in full 2026-12-23). McCreadie Group was listed for October 2026, but its deal record dates the purchase 2022-04-04 (https://www.privsource.com/acquisitions/deal/4dSXwN, read in full 2026-12-23). The 2026-10-08 item is titled as Cordance buying Weave's Institutional Effectiveness product for SPOL (home page, read 2026-12-23).
- Glassdoor [candidate reports only; search summaries, 2026-12-23]: two more summaries describe the April 2026 Boston interview and the review dated 2026-06-09 as one Customer Success Manager report, whose only call was an HR interview that asked about background and the approach to customer success; so probably 3 reports, not 4. One summary dates a Raleigh President-level review 2026-01-22, with three phone interviews and an accepted offer; the summaries disagree on which Raleigh report asked the change-management question.
- Searched now: Reddit and Blind, in one combined search on 2026-12-23: no Cordance posts. Levels.fyi has one thread, "Cordance group interview process" (https://www.levels.fyi/community/thread/nfV8VB/cordance-group-interview-process, date not shown, read in full 2026-12-23): a question with no answers.
- Confirmed: the Greenhouse departments "Customer Success - Aldrich" (job 5513675008, requisition 406) and "Customer Support - Aldrich" (job 5513751008, requisition 407), both first published 2026-12-17 (https://boards-api.greenhouse.io/v1/boards/cordance/jobs?content=true, read 2026-12-23); Aldrich's footer calls it a business unit of Cordance Operations LLC, and its About timeline lists the purchase in 2023 (https://www.aldrichsolutions.com/about, read 2026-12-23); the products and ERPs (WebAlliance, the Service & Invoice Portal, Prophet 21, TrulinX and Acumatica). The posting texts name Aldrich only in the department field, and Cordance's own pages do not mention Aldrich. The Aldrich deal record [S59], seen before as a search summary, was read in full on 2026-12-23: dated 2023-09-07.
- The limit: both Cordance applications went in on 2026-12-23 (tracker rows 174 and 195), which reaches the owner's limit of 2 per employer in any 30 days (career-data/modes/_custom.md). No other Cordance job before 2027-01-22 without the owner's yes.

## 5. Cordance: Customer Support Specialist, for Aldrich Web Solutions, remote US (row 174, score 3.1, Consider, applied 2026-12-23)

For the card header: URL https://job-boards.greenhouse.io/cordance/jobs/5513751008; legitimacy High Confidence; report career-data/reports/174-cordance-2026-12-23.md; tracker row 174, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
Same business unit as section 4: the Greenhouse department is "Customer Support - Aldrich" (posted 2026-12-17). The specialist answers distributors who run WebAlliance and the Service & Invoice Portal by ticket (Kayako or similar), help center, CRM, phone and email; leads virtual trainings and webinars; writes knowledge base articles, FAQs, newsletters and training documents; and tests new releases. Aldrich advertises a ticket turnaround of 30 minutes or less and US-based support. No steps are published, and no report exists for a support or Aldrich role; Cordance reports describe short loops that start with an HR screen. Prepare: how you triage a queue; one root-cause troubleshooting story told for a non-technical customer; a 10-minute training outline on one WebAlliance feature, such as online invoice payments; and support terms (SLA, CSAT, escalation, knowledge base). The biggest gaps: 3+ years in a support role and live training delivery, both required [L10].

### Cited Findings

#### Steps in order
- The posting lists no steps (posted 2026-12-17, open 2026-12-23; requisition 407). Background check for the final candidate; the same form questions as section 4 (salary expectations; employment requirements) [S46], [L9]. Give the same salary answer you gave on the form (see the tracker note) [L15].
- The Cordance and Aldrich careers pages give no steps, and Aldrich lists no openings of its own [S49], [S53].
- Cordance Group reports: the same four as in section 4 (an HR screen within a week; a CSM review dated 2026-06-09; a recruiter, General Manager and COO loop; a negative January 2026 report) [S61] [candidate reports only]. None is for support.
- Likely steps [inferred from JD and reports]: an HR screen; the support manager; possibly a short scenario (a mock ticket or a mini training) or a talk with customer success; then the background check.
- Posting check (2026-12-23): open, no pay posted, unchanged since the evaluation [S46], [L10].

#### What each round tests, and reported questions
- Reported questions (other Cordance roles): background; the approach to customer success; change management with resistant teams [S61] [candidate reports only]. Follow-up depth: not reported.
- From the posting [inferred from JD] [L9]: support through tickets (Kayako or similar), the help center, CRM, phone and email; virtual training sessions and webinars; product expertise; prompt, courteous handling for high satisfaction; work with Customer Success, Product and Development; knowledge base articles, FAQs, newsletters and training documents; testing new features and releases; tracking open issues with follow-up. Required: 3+ years in customer support, customer success or technical support; many tickets at once; remote or live training with Teams or Zoom; training delivery and self-service resources. Preferred: SaaS or B2B support; Kayako, Zendesk or Freshdesk; Salesforce or HubSpot; knowledge base work; ITIL or help desk coursework. The "Foundational AI Literacy" competency has no text in the posting.
- Support promises to know (Aldrich, 2026-12-23): a ticket turnaround of 30 minutes or less, help documentation and dedicated 24/7 site monitoring on every WebAlliance plan [S54]; US-based support, set against Epicor's outsourced Prophet 21 support [S56]; the home page links to "Aldrich Insights" articles and webinars [S51].
- Likely customer issues [inferred from the Aldrich product pages]: a customer-specific price on the site that does not match the ERP; inventory that has not synced; an online invoice payment that did not post to the ERP; an online order that did not reach the ERP; a missing ship-to; search or product data (PIM) problems; SalesRep app access [S55], [S56], [S57].
- Ticketing tool: the posting names Kayako as an example [L9]; whether Aldrich actually uses Kayako was not found (search 54).

#### Values and the behavioral round
- Same as section 4: Cordance's four values [S48], and Aldrich's five values and careers-page principles [S52], [S53]. Aldrich's Embracing Accountability is about owning mistakes and fixing them for clients, a good fit for support stories [S52].
- Stories to have ready [inferred from JD]: a frustrated user you calmed and helped; a root cause you found that others missed, explained in plain words; a document or FAQ you wrote that cut repeat questions; a time you juggled several urgent issues at once.

#### Company, customers, recent news and the team
- See section 4 for the Cordance and Aldrich facts [S46] to [S60]. In short: Cordance is an Aquiline-formed holding company in Raleigh that buys vertical software businesses [S50]; Aldrich (founded 1995, bought by Cordance in 2023) sells ERP-integrated ecommerce to wholesale distributors on Prophet 21, TrulinX and Acumatica [S51], [S52].
- The Service & Invoice Portal, which support also covers: customers pay invoices online (scheduled ahead, or anonymously with no login), get automated dunning emails, track orders and search invoices, quotes and orders, 24/7, from real-time ERP data [S57]. Its onboarding takes 1 week [S54].
- The team: Customer Support - Aldrich, working with Customer Success, Product and Development [S46], [L9].

#### Glassdoor or Indeed statistics (seen)
- None seen (as in section 4).

#### Coverage: candidate reports used
- The same pool as section 4: Glassdoor (Cordance Group), 4 reports read as search summaries, 3 from 2026 [S61]; Aldrich 0; Indeed 0 (search 20); Blind, Reddit and LeetCode Discuss not searched; 1point3acres and other Mandarin posts 0 (search 40). Reports for support roles: 0.

#### Questions to ask
1. Is the 30-minute ticket turnaround measured to the first response or to resolution, and what does a typical day's queue look like? [S54]
2. Which ticket types are most common: ERP sync, pricing, invoice payments, or site content? [S55], [S56], [S57]
3. How often are the webinars and trainings, and who attends: the distributor's staff or their buyers? [L9]
4. Which ticketing tool and help center do you use today? [L9]
5. How does a customer move from onboarding to support after launch? [S54], [L7]
6. How are new releases tested and announced to customers? [L9]

### Inferences
- The interviews will likely test communication and customer handling more than technical depth. The technical background is a plus; the gaps are the required support years and training delivery.
- Plan one short live mini-training: the posting requires training delivery, and a demonstration is a fair way to test it [inferred from JD].
- Suggested tags for the card: ticket triage, escalation and clear customer writing: More important (posting). Running a remote training or webinar: More important (required). WebAlliance and ERP basics: More important (the product). Kayako, Zendesk, Freshdesk, Salesforce and HubSpot: More important at a basic level (named as preferred). ITIL basics (incident, problem, SLA): More important at a basic level (named as a plus). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Low.

### Gaps
- As in section 4. Also: no evidence on the ticketing tool or support hours; pay not posted and possibly low (evaluation) [L10].

### Review 2026-12-23
- As in section 4's review: the leaders' names, the AppsAnywhere and McCreadie Group news, the Glassdoor pool (probably 3 reports), Reddit, Blind and Levels.fyi, the Aldrich link and the limit of 2 Cordance applications in 30 days apply to this card too.
- Wrong in the card: the question on the approach to customer success was placed in a support manager round, but two search summaries (2026-12-23) place it in an HR interview [candidate reports only]; the card's manager and scenario steps are now marked inferred.
- Added: WebAlliance has an "Emulate Users" feature for troubleshooting a user's account (https://www.aldrichsolutions.com/solutions/weballiance, read 2026-12-23 [S55]); the card's mock ticket now uses it.
- Study list: `demo` and `explain` moved up (training delivery is required and is a gap); `pm-implement` and `leader` moved to Less important; `ind-saas` and `hire-follow` were added.

## 6. Appfire: Customer Success Manager, remote US (row 202, score 3.3, Consider, applied 2026-12-23)

For the card header: URL https://job-boards.greenhouse.io/appfire/jobs/4766281005; legitimacy High Confidence; report career-data/reports/202-appfire-2026-12-23.md; tracker row 202, status Applied (as of 2026-12-23) [L15], [L16].

### Takeaway
Appfire publishes its hiring steps on its join page (read only as a search summary; the site blocks automated reads): six steps, with a promise of no surprises: a first conversation, meeting the hiring manager, "show us your craft", meeting the team, a background check and offer, and the first week. What the craft step contains is not described. CSM reports (Glassdoor, search summaries, 2025 and 2026) describe about two weeks; a talent acquisition screen, then customer success staff at several levels; one 2026 loop in Málaga added a VP of Partnerships and a final, personal conversation with the CRO. Reported questions include a time a customer was struggling and how you handled it, and what made you apply. Prepare a renewal plan for a mid-market account (90, 60 and 30 days out), GRR, NRR and ARR with a worked example, how you would steer a Data Center customer to Cloud before Atlassian's Data Center end of life on 2029-03-28, and a craft piece such as an account plan or a short business review [inferred]. The biggest gaps: no CSM title, renewals, forecasting, Salesforce or Atlassian work [L12].

### Cited Findings

#### Steps in order
- Appfire's join page (search summary, seen 2026-12-23): six steps: first conversation; meet the hiring manager; show us your craft; meet the team; background check and offer; first week [S64]. The careers-page summary placed the craft step right before the background check and offer, without a separate team step, so the order may vary by role (search summary) [S65].
- The posting lists no steps (first published and updated 2026-12-23; requisition 916; rolling applications) [S63], [L11]. A twin CSM posting for Canada was published the same day [S63]. The form asks for desired compensation in fixed bands, a start date, your time zone, whether you have worked with channel or partner-led accounts, whether you have worked in a technical SaaS environment, your years in customer success or account management, a privacy notice acknowledgment, and your location and eligibility without sponsorship [S63]. Give the same band you chose on the form; it is recorded in the application draft (../../career-data/application-drafts/202-appfire-2026-12-23.md), not in the tracker note (corrected 2026-12-23, review).
- Candidate reports (Glassdoor, read as search summaries) [S70] [candidate reports only]:
  - CSM, review dated 2025-04-22, through an employee referral: about two weeks, well organized; asked about a time a customer was struggling and how you handled it, and what motivated you to apply; a positive experience, no offer. (The summaries may merge two April 2025 reviews.)
  - CSM, March 2026: an uncomfortable interview; one interviewer seemed disengaged.
  - Málaga, April 2026 (one summary says May; it may be the same review), role not shown but the interviewers were CS staff: about six rounds (another summary says seven): talent acquisition, CS people at several levels, the VP of Partnerships, and last the CRO, whose talk was personal (family and way of life) rather than commercial; a positive experience with professional interviewers.
  - Senior CSM, Barcelona, March 2026, through a referral: a very positive experience.
  - Role and date not shown: four virtual interview stages (a recruiter screen, then technical and hiring manager interviews) and a fifth step to verify credentials.
- Appfire's Glassdoor page: 34 interview ratings, a mixed experience, average difficulty (search summary, 2026-12-23) [S70].
- A third-party guide for Customer Success Engineer (not CSM) says 4 steps and 67% behavioral questions (aggregator; not counted) [S71].
- Likely steps for this role [inferred from JD and the join page]: a recruiter screen; the CS hiring manager; a craft exercise, probably an account plan, a renewal-risk review or a mock business review; meetings with CSMs, Sales or Partnerships; possibly a senior leader. Since April 2026 the CRO has led customer success [S68].
- Posting check (2026-12-23): open; pay unchanged [S63], [L12].

#### What each round tests, and reported questions
- Reported: a time a customer was struggling; what made you apply; a personal conversation with the CRO [S70] [candidate reports only]. Follow-up depth: not reported.
- The craft step: its content was not found. Ask the recruiter at the first call.
- From the posting [inferred from JD] [L11]: a mid-market portfolio with accountability for retention, recurring revenue and growth; renewal cycles and risk; cross-sell and upsell with Sales; business reviews; support through Data Center to Cloud migrations; health, engagement and adoption monitoring; escalations with Support, Product and Engineering; channel and solution partners; weekly renewal forecasts; GRR, NRR, ARR, the renewal pipeline and adoption trends in Salesforce and Sigma, with Salesforce as the source of truth.
- Terms for the card [general term]: ARR is annual recurring revenue; GRR is the share of starting recurring revenue kept after churn and downgrades, before any expansion, so it cannot exceed 100%; NRR adds expansion, so it can exceed 100%.
- Data Center to Cloud (Atlassian developer blog, 2025-09-08) [S72]: no new Data Center app submissions after 2025-12-16; no new Data Center subscriptions or apps for new customers after 2026-03-30; existing customers' last purchases of new licenses, apps and expansions on 2028-03-30; end of life on 2029-03-28, when Data Center licenses and their app licenses expire and become read-only; Bitbucket Data Center apps are exempt.
- Appfire's migration offers (search summaries) [S73]: the Cloud Advantage Alliance for solution partners (launched April 2025); a Cloud Ready program for customers on the migration page; the Configuration Manager Cloud Migration Tool retires on 2027-01-27, with Atlassian's Jira Cloud Migration Assistant recommended for project migrations, while the Configuration Manager for Jira apps stay supported; a June 2026 Appfire blog says most enterprise migrations take 12 to 24 months.
- Products named in the posting: JXL, Comala Document Management, 7Pace Time Tracker, Jira Misc Workflow Extensions and BigPicture [L11]. Appfire also bought Flow (software engineering intelligence) from Pluralsight in February 2025 (search summary) [S74].

#### Values and the behavioral round
- Five values on the careers page (search summary, 2026-12-23): Move as one; Lead with integrity; Stay grounded and stay curious; Create with purpose; Own the outcome [S65]. The culture page calls the values character-forward (search summary) [S66]. An older list of seven values on The Muse, such as "be human", is probably out of date (search summary) [S67].
- Style: the reports describe behavioral questions about customers, and one final round was personal [S70] [candidate reports only].
- Stories to have ready [inferred from JD]: winning back an unhappy user; spotting a risk in usage data and acting before it became churn; working across teams to close an escalation; an outcome you owned when it went wrong.

#### Company, customers, recent news and the team
- What it sells: apps for Atlassian and other work platforms. The CRO release names the Atlassian, Microsoft and Salesforce ecosystems and says more than 27,000 organizations use Appfire (2026-04-01) [S68]. Its sentence on the Fortune 500 is garbled (as written, it says more than half of those 27,000 organizations come from the Fortune 500), so do not quote a Fortune 500 figure [S68].
- Size: 700+ employees in 28 countries; remote-first, with a Nomad (work from anywhere) policy (posting, 2026-12-23) [L11].
- Leadership: CEO Matt Dircks since January 2025, when founder Randall Ward became CEO Emeritus (Appfire release dated 2025-01-16, search summary) [S69]. A Chief Revenue Officer since 2026-04-01, formerly CRO at CloudBees, who leads sales, channel, customer success and revenue operations [S68].
- Investors: Silversmith Capital Partners ($49 million, 2020) and TA Associates ($100 million, 2021) (search summary) [S75] [2021 source; current ownership not confirmed].
- News: Flow acquired (February 2025) [S74]; the Cloud Advantage Alliance (April 2025) [S73]; the new CRO (April 2026) [S68]. No 2026 acquisition was found (search 39). Layoffs: none found (search 35). A 7pace acquisition item dated 2025-12-07 is unverified, and 7Pace already appears in the posting as a flagship product [L11].
- The team: the Customer Success department; a mid-market portfolio; works with Sales, Support, Product, Engineering, Marketing and channel partners [L11], [S63].
- Pay (posting, unchanged since the evaluation): base $71,925 to $102,750; on-target earnings with commission $95,900 to $139,000 (2026-12-23) [S63], [L12].

#### Glassdoor or Indeed statistics (seen)
- Glassdoor (search summary, 2026-12-23): 34 interview ratings, a mixed experience, average difficulty [S70]. No percentages seen.
- Comparably: blocked (403). Indeed: not searched.

#### Coverage: candidate reports used
- Glassdoor, read as search summaries: 5 reports with some detail (CSM, 2025-04-22; CSM, March 2026; Málaga, April 2026; Senior CSM, Barcelona, March 2026; one undated four-stage report), plus 1 note of an accepted offer in April 2026 with no detail [S70]. From 2025 or 2026: 5 (4 with detail, plus the accepted-offer note). For the CSM title: 2, plus 1 Senior CSM.
- Glassdoor read in full: 0. Blind, Reddit and LeetCode Discuss: not searched. Indeed: not searched. 1point3acres and other Mandarin posts: 0 (search 40; its 1point3acres results were about other companies). Third-party guides: 1, not counted [S71].

#### Questions to ask
1. What does the craft step look like for a CSM: an account plan, a renewal review or a mock business review? [S64]
2. How many accounts are in a mid-market portfolio, and what share still run on Data Center? [L11], [S72]
3. With Data Center sales to new customers closed since 2026-03-30 and end of life on 2029-03-28, how does the team choose which accounts to move first? [S72], [S73]
4. Now that the CRO runs customer success together with sales and channel, how do CSMs and Sales split renewals and expansion? [S68], [L11]
5. Which signals in Salesforce and Sigma best predict a renewal at risk? [L11]
6. How much of the portfolio comes through channel or solution partners, and how does the CSM work with them? [L11], [S63]

### Inferences
- The employer's six steps are the best guide. The craft step is the one to prepare most, and its content is unknown; for a CSM, a renewal or account plan is the most likely exercise [inferred].
- The work is commercial (renewals, forecasts, upsell, commission), so expect behavioral and scenario questions on renewals and risk, even though no report records one.
- Technical depth is a fair differentiator on Data Center to Cloud migrations and with developer-tool customers.
- Suggested tags for the card: renewal and risk plans, GRR, NRR, ARR and forecasting: More important (posting). The Data Center to Cloud timeline: More important (posting). Salesforce: More important at a basic level (named; a stated gap [L12]). Sigma: More important at a basic level (named). Atlassian basics (Jira, Confluence, Marketplace apps): More important at a basic level (named as a bonus). A business review outline: More important (posting). Nothing qualifies for Can skip.
- Suggested "How sure" for the card: Medium for the steps (the employer lists them, though read only through a search summary), Low for what each round contains.

### Gaps
- Appfire's own pages could not be read directly (a Vercel checkpoint and HTTP 429), so the six steps and the values rest on search summaries. The craft step's content is unknown. Only the April 2025 CSM report gives questions. Glassdoor was not read in full; Blind, Reddit and Indeed were not searched.

### Review 2026-12-23
Checked again on 2026-12-23 against the Greenhouse API, Appfire's release list and search summaries (appfire.com still refuses direct reads with HTTP 429). Confirmed: requisition 916, United States, published 2026-12-23, base $71,925 to $102,750 and on-target earnings $95,900 to $139,000, rolling applications, the twin Canada posting, 22 postings on the board, and the form's questions as listed above [S63]; the six steps; the Data Center dates [S72]; the CEO and CEO Emeritus [S69]; the Configuration Manager retirement date [S73]. Wrong, and corrected in the card: (1) the craft step's content is published. Search summaries of https://appfire.com/careers (searched on appfire.com only, 2026-12-23) show the same six steps in the same order, with "meet the team" as the fourth, and describe the craft step as a case study, a technical assessment or an interview deep-dive depending on the role, with Appfire telling you which one and how to prepare; the first conversation is with a Talent Acquisition Partner about the role, your experience and what you want next. So the Takeaway's "not described", the claim that the careers page dropped the team step, and "The craft step: its content was not found" are out of date. (2) The third value is written "Stay grounded, stay curious" on the careers page. (3) The 7pace item: Appfire's release list (https://www.prnewswire.com/news/appfire/, read in full 2026-12-23) has no 7pace acquisition; its 7pace item is a 2025-01-15 release bringing 7pace Timetracker to the Atlassian Marketplace. The same list gives 2026 releases on BigPicture Advanced Edition (2026-08-04), new AI-native apps (2026-10-05) and a Deloitte Technology Fast 500 listing (2026-11-18), and an older one on passing $200 million in annual recurring revenue (2024-01-30). (4) Ownership: Reuters reported on 2024-08-16 that TA Associates and Silversmith own Appfire and were weighing the sale of a stake of up to 60% (https://www.aol.com/news/appfires-owners-explore-sale-stake-184210871.html, read in full 2026-12-23); no completed sale was found. (5) Glassdoor statistics were seen after all (search summaries, 2026-12-23): 37 to 39 interviews depending on the page, 50% to 51.3% positive, difficulty 2.66 to 2.68 of 5, 27 days on average; the same summaries showed a Manager, Customer Success loop in May 2026 (offer declined), a CSM process of about 3 weeks and an HR, hiring manager, team and area manager sequence, not counted because they may repeat reports above. Not re-found: the undated four-stage report and the April 2026 accepted-offer note, kept as flagged search summaries. The shared source list (S68) still carries the CRO's name in its title and address; that is left to the coordinator.

## Candidate report counts and method notes

Counts per employer and platform. All Glassdoor counts are reports seen in search summaries; none was read in full.

| Employer and role | Glassdoor, read in full | Glassdoor, search summaries | Indeed | Blind | Reddit | LeetCode Discuss | 1point3acres or other Mandarin | From 2025 or 2026 | For this exact role |
|---|---|---|---|---|---|---|---|---|---|
| Deepgram, People AI Operations Specialist | 0 (not fetched) | 13 | not searched | 0 (search 12) | 0 (search 12) | not searched | 0 (searches 13, 48) | 5 | 0 |
| Boomi, Data Engineer I | 0 | 10 (3 data or BI; 7 other roles, some may overlap) | 0 (search 41) | not searched | not searched | not searched | 0 (search 15) | 3 | 0 |
| Databento, Technical Support Engineer L1 | 0 | 3, plus page statistics | not searched | 0 (searches 16, 45) | 0 (searches 16, 45) | not searched | 0 (searches 30, 48) | 0 | 0 |
| Cordance, Onboarding Specialist and Customer Support Specialist (one pool) | 0 | 4 (Cordance Group) | 0 (search 20) | not searched | not searched | not searched | 0 (search 40) | 3 | 0 |
| Appfire, Customer Success Manager | 0 | 5 with detail, plus 1 with none | not searched | not searched | not searched | not searched | 0 (search 40) | 5 (4 with detail) | 2 CSM, plus 1 Senior CSM |

- Levels.fyi for Databento: 0 (search 45). Aldrich Web Solutions on any site: 0 (search 44).
- Third-party interview guides (techinterview.org, hyring.com, Dataford) are aggregators, not candidate reports, and are not counted. They appear in the sources only to show what they claim [S14], [S32], [S71].
- Glassdoor statistics were seen only in search summaries. Boomi's two company averages disagree. Databento's page was last updated 2024-02-28.
- Employer pages and news read per employer (for the card's Sources line):
  - Deepgram: employer pages and releases S1 to S4, S15 to S17; old People postings S6, S7; vendor case study S8; news and trackers S5, S18 to S20.
  - Boomi: employer pages and releases S21 to S25; news S26, S29, S33; reference S27; old posting S28; employee reviews S34.
  - Databento: employer pages and releases S35 to S41, S44; posting copy S42; news S45.
  - Cordance: employer pages S46 to S49 and the Aldrich pages S51 to S57; owner page S50; directories and deal records S58, S59, S62; partner release S60.
  - Appfire: employer pages and releases S63 to S66, S68, S69, S73; profile S67; Atlassian's timeline S72; news and investor releases S74, S75.
- Search budget: 54 of 55 searches used. Not searched for lack of budget: LeetCode Discuss for all five employers; Blind and Reddit for Boomi, Cordance and Appfire; Indeed for Deepgram, Databento and Appfire; Zhihu and Xiaohongshu for Boomi, Cordance and Appfire.
- Nothing in this file copies an online test question or links a take-home submission. No recruiter or interviewer is named; only public executives are.

## Numbered source list

Types: employer page, employer release, docs, candidate report, news, third-party guide, local file. "Read" is 2026-12-23 unless stated.

Web sources
1. S1. Ashby public job board API, Deepgram (35 postings, with pay), https://api.ashbyhq.com/posting-api/job-board/Deepgram?includeCompensation=true, read in full 2026-12-23 (downloaded and parsed; the People AI Operations Specialist posting was published 2026-11-18, the Singapore solutions engineer posting 2026-12-02). Employer page. The public posting is https://jobs.ashbyhq.com/Deepgram/dbf72159-6a8f-4825-ae7c-124cfda76de4
2. S2. Deepgram, Careers, https://deepgram.com/careers, no date shown, read in full. Employer page.
3. S3. Deepgram, press release on the Series C and OfOne, https://deepgram.com/learn/press-release-deepgram-raises-series-c, published 2026-01-13, read in full. Employer release.
4. S4. Deepgram, release on the APAC headquarters in Singapore and the EDBI investment, https://deepgram.com/learn/voice-ai-infrastructure-leader-deepgram-to-establish-apac-headquarters-in-singapore-following-strategic-investment-from-edbi, published 2026-08-18, read in full. Employer release.
5. S5. TechCrunch, Deepgram acquires Pipecat maker Daily, https://techcrunch.com/2026/10/29/deepgram-acquires-pipecat-maker-daily-to-bolster-its-voice-ai-infrastructure/, published 2026-10-29, read in full. News.
6. S6. purpose.jobs, Deepgram People AI & Automation Engineer (closed), https://www.purpose.jobs/discover/companies/deepgram/jobs/93031888-people-ai-automation-engineer, posted 2026-09-12, read in full. Old posting copy.
7. S7. Madrona job board, Deepgram Director, People (closed), https://jobs.madrona.com/companies/deepgram/jobs/86675741-director-people, posted 2026-07-17, read in full. Old posting copy.
8. S8. Anthropic, Claude customer story on Deepgram, https://claude.com/customers/deepgram, no date shown (2026 footer), read in full. Vendor case study.
9. S9. Glassdoor, Deepgram Revenue Operations Analyst interview (interviewed January 2026, review dated 2026-04-30), https://www.glassdoor.co.nz/Interview/Deepgram-Revenue-Operations-Analyst-Interview-Questions-EI_IE1404455.0,8_KO9,35.htm and https://www.glassdoor.ca/Interview/Deepgram-Interview-E1404455-RVW103784754.htm, read as a search summary. Candidate report.
10. S10. Glassdoor, Deepgram interview reviews from 2026 on follow-up and recruiting, https://www.glassdoor.co.uk/Interview/Deepgram-Interview-E1404455-RVW103514471.htm, https://www.glassdoor.sg/Interview/Deepgram-Interview-E1404455-RVW103023293.htm, https://clear.glassdoor.nl/Interview/Deepgram-Interview-E1404455-RVW103761340.htm, https://www.glassdoor.co.uk/Interview/Deepgram-Applied-Engineer-Interview-Questions-EI_IE1404455.0,8_KO9,25.htm and https://www.glassdoor.ca/Interview/Deepgram-Software-Engineer-Interview-Questions-EI_IE1404455.0,8_KO9,26.htm, read as search summaries; the summaries did not tie each claim to one URL. Candidate reports.
11. S11. Glassdoor, older Deepgram interview reviews (engineering, sales, customer success, a coding task), for example https://www.glassdoor.com/Interview/Deepgram-Interview-E1404455-RVW76160368.htm, https://www.glassdoor.ca/Interview/Deepgram-Interview-E1404455-RVW59464300.htm, https://www.glassdoor.ca/Interview/Deepgram-Interview-E1404455-RVW84879365.htm, https://www.glassdoor.ca/Interview/Deepgram-Interview-E1404455-RVW84081818.htm and https://www.glassdoor.com.au/Interview/Deepgram-Interview-E1404455-RVW42895822.htm, 2021 to 2024 or undated, read as search summaries. Candidate reports.
12. S12. Glassdoor, Deepgram Sales Engineer interview page (statistics), https://clear.glassdoor.nl/Interview/Deepgram-Sales-Engineer-Interview-Questions-EI_IE1404455.0,8_KO9,23.htm, read as a search summary. Candidate statistics.
13. S13. Comparably, Deepgram interviews, https://www.comparably.com/companies/deepgram/interviews, HTTP 403; read as a search summary only. Candidate statistics.
14. S14. techinterview.org, Deepgram interview guide (2026), https://www.techinterview.org/companies/deepgram-interview-guide/, read as a search summary. Third-party guide (not counted).
15. S15. Business Wire, Deepgram Flux TTS launch, https://secure.businesswire.com/news/home/20260812602613/en/Text-to-Speech-Comes-of-Age-Deepgram-Launches-Conversation-Native-Speech, published 2026-08-12, read as a search summary. Employer release.
16. S16. Business Wire, Deepgram Flux Multilingual launch, https://secure.businesswire.com/news/home/20260429043418/en/Deepgram-Launches-Flux-Multilingual-The-Worlds-First-Multilingual-Conversational-Speech-Recognition-Model, published 2026-04-29, read as a search summary. Employer release.
17. S17. Business Wire, Deepgram Saga launch, https://secure.businesswire.com/news/home/20250708869510/en/Deepgram-Launches-Saga-The-Voice-OS-for-Developers, published 2025-07-08, read as a search summary. Employer release.
18. S18. Layoff trackers 6figr and TrueUp, https://6figr.com/layoffs/deepgram and https://trueup.io/co/deepgram, read as search summaries. Third-party trackers.
19. S19. TechCrunch on the Series C and OfOne, https://techcrunch.com/2026/01/13/deepgram-raises-130m-at-1-3b-valuation-and-buys-a-yc-ai-startup, and eWeek, https://www.eweek.com/de/news/deepgram-voice-ai-funding/, January 2026, read as search summaries. News.
20. S20. Other coverage of the Daily deal: Unite.AI, https://www.unite.ai/deepgram-acquires-daily-commits-to-keeping-pipecat-open-source/, and audioXpress, https://audioxpress.com/news/deepgram-acquires-daily-to-build-open-conversational-voice-ai-platform-around-pipecat, late October 2026, read as search summaries. News.
21. S21. Greenhouse public boards API, Boomi (board boomilp, 47 postings) and job 6303431004 with its form, https://boards-api.greenhouse.io/v1/boards/boomilp/jobs?content=true and https://boards-api.greenhouse.io/v1/boards/boomilp/jobs/6303431004?questions=true, read in full. Employer page. The public posting is https://job-boards.greenhouse.io/boomilp/jobs/6303431004
22. S22. Boomi, Careers, https://boomi.com/company/careers/, read in full. Employer page.
23. S23. Boomi, market momentum release, https://boomi.com/resources/resources-library/boomi-market-momentum-enterprises-standardize-ai-activation-platform/, published 2026-02-04, read in full. Employer release.
24. S24. Boomi, intent to acquire Lunar.dev, https://boomi.com/resources/resources-library/lunar-dev-boomi/, published 2026-05-13, read in full. Employer release.
25. S25. Boomi, release naming a new CFO, on boomi.com's resources library, published 2026-09-24, read in full. Employer release. Title and address left out on 2026-12-23 (review): both name the CFO, an executive below the CEO.
26. S26. Constellation Research, Boomi acquires Elementary Data, https://www.constellationr.com/insights/news/boomi-acquires-elementary-data-adds-data-observability-quality-governance-layer, published 2026-10-19, read in full. News.
27. S27. Wikipedia, Boomi, LP, https://en.wikipedia.org/wiki/Boomi,_LP, read in full (the article is flagged for promotional tone). Reference.
28. S28. Francisco Partners job board, Boomi Sr. Data Engineer (closed; shown as "6+ months ago"), https://careers.franciscopartners.com/companies/boomi/jobs/66477935-sr-data-engineer, read in full. Old posting copy.
29. S29. Business Wire, Boomi's Rivery acquisition release, https://www.businesswire.com/news/home/20241212909154/en/Boomi-Boosts-Data-Management-Capabilities-With-Acquisition-of-Modern-Data-Integration-Provider-Rivery (URL dated 2024-12-12), and MergerLinks, https://app.mergerlinks.com/transactions/2024-12-17-rivery, read as search summaries. Employer release and deal record [2024 source, fact unchanged].
30. S30. Glassdoor, Boomi data and BI interview reviews (Sr Data Engineer, 2023 and 2024; Senior Advisor, Business Intelligence), https://www.glassdoor.co.uk/Interview/Boomi-Interview-E2977934-RVW77791881.htm and https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW85258258.htm (the May 2024 report's URL was not shown), read as search summaries. Candidate reports.
31. S31. Glassdoor, Boomi reviews and statistics for other roles, for example https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW97486511.htm, https://www.glassdoor.com/Interview/Boomi-Interview-E2977934-RVW99802544.htm, https://www.glassdoor.co.in/Interview/Boomi-Software-Development-Engineer-SDE-1-Interview-Questions-EI_IE2977934.0,5_KO6,41.htm, https://www.glassdoor.co.in/Interview/Boomi-Software-Development-Engineer-SDE-Interview-Questions-EI_IE2977934.0,5_KO6,39.htm and https://static.glassdoor.co.uk/Interview/Boomi-Sales-Development-Representative-SDR-Interview-Questions-EI_IE2977934.0,5_KO6,42.htm, read as search summaries. Candidate reports.
32. S32. hyring.com, Boomi interview process page (2026), https://hyring.com/jobseeker-toolkit/interview-questions/company/boomi, read as a search summary. Aggregator (not counted).
33. S33. Reworked, Boomi buys Elementary Data, https://www.reworked.co/information-management/boomi-buys-elementary-data-to-govern-ai-agents/, and a BusinessWorld photo caption on BoomiWorld 2026 in Chicago, https://www.bworldonline.com/?p=749640, read as search summaries. News.
34. S34. Glassdoor, Boomi employee reviews that mention layoffs, for example https://static.glassdoor.be/Reviews/Employee-Review-Boomi-E2977934-RVW79729280.htm and https://www.glassdoor.ca/Reviews/Employee-Review-Boomi-E2977934-RVW85877169.htm, read as search summaries. Employee reviews (unverified).
35. S35. Databento, job applicant FAQ, https://databento.com/blog/job-applicant-faq, published 2023-10-01 (footer 2026), read in full. Employer page [2023 source].
36. S36. Databento, Careers, https://databento.com/careers, read in full. Employer page.
37. S37. Databento, About, https://databento.com/about, read in full. Employer page.
38. S38. Databento, Support, https://databento.com/support, read in full. Employer page.
39. S39. Databento docs, FAQs, https://databento.com/docs/faqs, no dates on the articles, read in full. Docs.
40. S40. Databento blog, Series C, https://databento.com/blog/series-c, published 2026-11-12, read in full. Employer release.
41. S41. Greenhouse public boards API, Databento (22 postings) and job 7676362 with its form, https://boards-api.greenhouse.io/v1/boards/databento/jobs?content=true and https://boards-api.greenhouse.io/v1/boards/databento/jobs/7676362?questions=true, read in full. Employer page. The public posting is https://job-boards.greenhouse.io/databento/jobs/7676362
42. S42. Built In, copy of the posting (shown as "Reposted 4 Months Ago"), https://builtin.com/job/technical-support-engineer-l1-frontline-support/8840841, read in full. Posting copy.
43. S43. Glassdoor, Databento interview page and reviews, https://www.glassdoor.com/Interview/Databento-Interview-Questions-E5650624.htm, https://www.glassdoor.com.ar/Entrevista/Databento-Entrevista-E5650624-RVW82776296.htm and https://www.glassdoor.fr/Entretien/Databento-Entretien-E5650624-RVW84842828.htm, page updated 2024-02-28, read as search summaries. Candidate reports.
44. S44. Databento help center, careers article, https://help.databento.com/en/articles/8924910-careers, HTTP 404; read as a search summary only. Employer page.
45. S45. SiliconANGLE on the Series B, https://siliconangle.com/2026/07/09/market-data-platform-startup-databento-closes-97m-round-drawing-300m-investor-demand/, and Fortune, https://fortune.com/2026/07/09/christina-qi-left-a-hedge-fund-trading-7-billion-a-day-for-a-farm-in-utah-startup-raised-97-million-to-rival-bloomberg-lseg-databento/, published 2026-07-09, read as search summaries. News.
46. S46. Greenhouse public boards API, Cordance (8 postings) and jobs 5513675008 and 5513751008 with their forms, https://boards-api.greenhouse.io/v1/boards/cordance/jobs?content=true, https://boards-api.greenhouse.io/v1/boards/cordance/jobs/5513675008?questions=true and https://boards-api.greenhouse.io/v1/boards/cordance/jobs/5513751008?questions=true, read in full. Employer page. The public postings are https://job-boards.greenhouse.io/cordance/jobs/5513675008 and https://job-boards.greenhouse.io/cordance/jobs/5513751008
47. S47. Cordance, home page with news, https://cordance.co/, items 2026-03-11 to 2026-10-08, read in full. Employer page.
48. S48. Cordance, About Us, https://cordance.co/about-us/, read in full. Employer page.
49. S49. Cordance, Careers, https://cordance.co/careers/, read in full. Employer page.
50. S50. Aquiline, Cordance portfolio page, https://aquiline.com/portfolio/cordance, read in full. Owner's page.
51. S51. Aldrich Web Solutions, home page, https://www.aldrichsolutions.com/, read in full. Employer page (business unit).
52. S52. Aldrich Web Solutions, About, https://www.aldrichsolutions.com/about, read in full (downloaded). Employer page.
53. S53. Aldrich Web Solutions, Careers, https://www.aldrichsolutions.com/careers, read in full (downloaded). Employer page.
54. S54. Aldrich Web Solutions, Plans and Pricing, https://www.aldrichsolutions.com/pricing, read in full (downloaded). Employer page.
55. S55. Aldrich Web Solutions, WebAlliance, https://www.aldrichsolutions.com/solutions/weballiance, read in full (downloaded). Employer page.
56. S56. Aldrich Web Solutions, Prophet 21 integration, https://www.aldrichsolutions.com/integrations/p21, read in full (downloaded). Employer page.
57. S57. Aldrich Web Solutions, Service & Invoice Portal, https://www.aldrichsolutions.com/solutions/serviceinvoiceportal, read in full (downloaded). Employer page.
58. S58. SourceForge, Aldrich Web Solutions listing, https://www.sourceforge.net/software/product/Aldrich-Web-Solutions, read in full (used to find the company's domain). Directory.
59. S59. PrivSource, Cordance acquires Aldrich Web Solutions, https://www.privsource.com/acquisitions/deal/cordance-acquires-aldrich-web-solutions-ane_mwSB0d, deal dated 2023-09-07, read as a search summary. Deal record.
60. S60. Tribute, e-commerce partnership with Aldrich Web Solutions, https://tribute.com/distribute/posts/tribute-inc-announces-e-commerce-partnership-with-aldrich-web-solutions, 2019, read as a search summary. Partner release [2019 source].
61. S61. Glassdoor, Cordance Group interview reviews, https://www.glassdoor.com/Interview/Cordance-Group-Interview-E7727303-RVW104318768.htm, https://www.glassdoor.com/Interview/Cordance-Group-Interview-E7727303-RVW102210165.htm, https://www.glassdoor.co.uk/Interview/Cordance-Group-Interview-E7727303-RVW102418739.htm and https://www.glassdoor.ca/Interview/Cordance-Group-Interview-Questions-E7727303.htm, read as search summaries. Candidate reports.
62. S62. Directory and deal pages on Cordance, https://yespress.io/cordance, https://www.privco.com/company/cordance, https://app.mergerlinks.com/companies/cordance/team, https://privateequityinfo.com/directory/private-equity-portfolio-company/2/cordance and, for McCreadie Group, https://www.privsource.com/acquisitions/deal/4dSXwN, read as search summaries; some dates conflict. Directories and deal records.
63. S63. Greenhouse public boards API, Appfire (22 postings) and job 4766281005 with its form, https://boards-api.greenhouse.io/v1/boards/appfire/jobs?content=true and https://boards-api.greenhouse.io/v1/boards/appfire/jobs/4766281005?questions=true, read in full. Employer page. The public posting is https://job-boards.greenhouse.io/appfire/jobs/4766281005
64. S64. Appfire, join page (hiring steps), https://appfire.com/join/, read as a search summary (direct reads blocked). Employer page.
65. S65. Appfire, Careers (values and steps), https://appfire.com/careers, read as a search summary (HTTP 429 to WebFetch; a Vercel Security Checkpoint page to a plain download). Employer page.
66. S66. Appfire, Culture, https://appfire.com/culture, read as a search summary. Employer page.
67. S67. The Muse, Appfire profile (older values), https://www.themuse.com/profiles/appfire, read as a search summary. Profile.
68. S68. PR Newswire, Appfire release naming a new Chief Revenue Officer, published 2026-04-01, read in full. Employer release. Title and address left out on 2026-12-23 (review): both name the Chief Revenue Officer, an executive below the CEO. Appfire's release list (https://www.prnewswire.com/news/appfire/) leads to it.
69. S69. Appfire newsroom, the founder and board appoint Matt Dircks as CEO, https://appfire.com/newsroom/appfire-founder-randall-ward-and-board-of-directors-appoint-matt-dircks-as-ceo-to-lead-the-company-into-its-next-growth-chapter, dated 2025-01-16, read as a search summary. Employer release.
70. S70. Glassdoor, Appfire Technologies interview page and reviews, https://www.glassdoor.com/Interview/Appfire-Technologies-Interview-Questions-E912880.htm, https://www.glassdoor.co.uk/Interview/Appfire-Technologies-Interview-E912880-RVW96850737.htm, https://www.glassdoor.com/Interview/Appfire-Technologies-Interview-E912880-RVW103439043.htm, https://www.glassdoor.ie/Interview/Appfire-Technologies-Interview-E912880-RVW104350000.htm and https://fr.glassdoor.ca/Entretien/Appfire-Technologies-Entretien-E912880-RVW104334974.htm, read as search summaries. Candidate reports.
71. S71. Dataford, Appfire Technologies guide, https://dataford.io/interview-guides/appfire-technologies, read as a search summary. Third-party guide (not counted).
72. S72. Atlassian developer blog, from Data Center to Cloud, the next chapter for Marketplace apps, https://www.atlassian.com/blog/developer/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps, published 2025-09-08, read in full. Platform owner's page.
73. S73. Appfire migration page, https://appfire.com/migration, and the Cloud Advantage Alliance launch, https://appfire.com/newsroom/appfire-cloud-advantage-alliance-launch, read as search summaries. Employer pages.
74. S74. DevOps Digest, Appfire acquires Flow, https://devopsdigest.com/appfire-acquires-flow, February 2025, read as a search summary. News.
75. S75. TA Associates, $100 million strategic investment in Appfire, https://www.ta.com/news/ta-associates-makes-a-100-million-strategic-investment-in-appfire-to-partner-with-silversmith-capital-partners-to-accelerate-companys-growth/, March 2021, read as a search summary. Investor release [2021 source].

Local files (paths from the repository root)
1. L1. career-data/jds/158-2026-12-23_deepgram_people-ai-operations-specialist.md, Deepgram posting fetched 2026-12-23 from Ashby.
2. L2. career-data/reports/158-deepgram-2026-12-23.md, evaluation report, 2026-12-23.
3. L3. career-data/jds/159-2026-12-23_boomi_data-engineer-i.md, Boomi posting fetched 2026-12-23 from Greenhouse.
4. L4. career-data/reports/159-boomi-2026-12-23.md, evaluation report, 2026-12-23.
5. L5. career-data/jds/161-2026-12-23_databento_technical-support-engineer-l1.md, Databento posting fetched 2026-12-23 from Greenhouse.
6. L6. career-data/reports/161-databento-2026-12-23.md, evaluation report, 2026-12-23.
7. L7. career-data/jds/195-2026-12-23_cordance_onboarding-specialist.md, Cordance posting fetched 2026-12-23 from Greenhouse.
8. L8. career-data/reports/195-cordance-2026-12-23.md, evaluation report, 2026-12-23.
9. L9. career-data/jds/174-2026-12-23_cordance_customer-support-specialist.md, Cordance posting fetched 2026-12-23 from Greenhouse.
10. L10. career-data/reports/174-cordance-2026-12-23.md, evaluation report, 2026-12-23.
11. L11. career-data/jds/202-2026-12-23_appfire_customer-success-manager.md, Appfire posting fetched 2026-12-23 from Greenhouse.
12. L12. career-data/reports/202-appfire-2026-12-23.md, evaluation report, 2026-12-23.
13. L13. research/31-solutions-and-forward-deployed-interviews-2026-12-22.md, solutions and forward deployed interview research, 2026-12-22 (the Deepgram row).
14. L14. research_notes/Online assessments and screening tests/employers-a-to-e.md, online assessment notes, 2026-12-23 (the Boomi and Databento rows).
15. L15. career-data/data/applications.md, the tracker, rows 158, 159, 161, 174, 195 and 202, read 2026-12-23.
16. L16. research_notes/Employer interview cards Acquia to ELLKAY/_roles.md, the role list for this card set, read 2026-12-23.

[S1]: https://api.ashbyhq.com/posting-api/job-board/Deepgram?includeCompensation=true
[S2]: https://deepgram.com/careers
[S3]: https://deepgram.com/learn/press-release-deepgram-raises-series-c
[S4]: https://deepgram.com/learn/voice-ai-infrastructure-leader-deepgram-to-establish-apac-headquarters-in-singapore-following-strategic-investment-from-edbi
[S5]: https://techcrunch.com/2026/10/29/deepgram-acquires-pipecat-maker-daily-to-bolster-its-voice-ai-infrastructure/
[S6]: https://www.purpose.jobs/discover/companies/deepgram/jobs/93031888-people-ai-automation-engineer
[S7]: https://jobs.madrona.com/companies/deepgram/jobs/86675741-director-people
[S8]: https://claude.com/customers/deepgram
[S9]: https://www.glassdoor.co.nz/Interview/Deepgram-Revenue-Operations-Analyst-Interview-Questions-EI_IE1404455.0,8_KO9,35.htm
[S10]: https://www.glassdoor.co.uk/Interview/Deepgram-Interview-E1404455-RVW103514471.htm
[S11]: https://www.glassdoor.com/Interview/Deepgram-Interview-E1404455-RVW76160368.htm
[S12]: https://clear.glassdoor.nl/Interview/Deepgram-Sales-Engineer-Interview-Questions-EI_IE1404455.0,8_KO9,23.htm
[S13]: https://www.comparably.com/companies/deepgram/interviews
[S14]: https://www.techinterview.org/companies/deepgram-interview-guide/
[S15]: https://secure.businesswire.com/news/home/20260812602613/en/Text-to-Speech-Comes-of-Age-Deepgram-Launches-Conversation-Native-Speech
[S16]: https://secure.businesswire.com/news/home/20260429043418/en/Deepgram-Launches-Flux-Multilingual-The-Worlds-First-Multilingual-Conversational-Speech-Recognition-Model
[S17]: https://secure.businesswire.com/news/home/20250708869510/en/Deepgram-Launches-Saga-The-Voice-OS-for-Developers
[S18]: https://6figr.com/layoffs/deepgram
[S19]: https://techcrunch.com/2026/01/13/deepgram-raises-130m-at-1-3b-valuation-and-buys-a-yc-ai-startup
[S20]: https://www.unite.ai/deepgram-acquires-daily-commits-to-keeping-pipecat-open-source/
[S21]: https://boards-api.greenhouse.io/v1/boards/boomilp/jobs/6303431004?questions=true
[S22]: https://boomi.com/company/careers/
[S23]: https://boomi.com/resources/resources-library/boomi-market-momentum-enterprises-standardize-ai-activation-platform/
[S24]: https://boomi.com/resources/resources-library/lunar-dev-boomi/
[S25]: https://boomi.com/resources/resources-library/boomi-cfo-mike-hickman/
[S26]: https://www.constellationr.com/insights/news/boomi-acquires-elementary-data-adds-data-observability-quality-governance-layer
[S27]: https://en.wikipedia.org/wiki/Boomi,_LP
[S28]: https://careers.franciscopartners.com/companies/boomi/jobs/66477935-sr-data-engineer
[S29]: https://www.businesswire.com/news/home/20241212909154/en/Boomi-Boosts-Data-Management-Capabilities-With-Acquisition-of-Modern-Data-Integration-Provider-Rivery
[S30]: https://www.glassdoor.co.uk/Interview/Boomi-Interview-E2977934-RVW77791881.htm
[S31]: https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW97486511.htm
[S32]: https://hyring.com/jobseeker-toolkit/interview-questions/company/boomi
[S33]: https://www.reworked.co/information-management/boomi-buys-elementary-data-to-govern-ai-agents/
[S34]: https://static.glassdoor.be/Reviews/Employee-Review-Boomi-E2977934-RVW79729280.htm
[S35]: https://databento.com/blog/job-applicant-faq
[S36]: https://databento.com/careers
[S37]: https://databento.com/about
[S38]: https://databento.com/support
[S39]: https://databento.com/docs/faqs
[S40]: https://databento.com/blog/series-c
[S41]: https://boards-api.greenhouse.io/v1/boards/databento/jobs?content=true
[S42]: https://builtin.com/job/technical-support-engineer-l1-frontline-support/8840841
[S43]: https://www.glassdoor.com/Interview/Databento-Interview-Questions-E5650624.htm
[S44]: https://help.databento.com/en/articles/8924910-careers
[S45]: https://siliconangle.com/2026/07/09/market-data-platform-startup-databento-closes-97m-round-drawing-300m-investor-demand/
[S46]: https://boards-api.greenhouse.io/v1/boards/cordance/jobs?content=true
[S47]: https://cordance.co/
[S48]: https://cordance.co/about-us/
[S49]: https://cordance.co/careers/
[S50]: https://aquiline.com/portfolio/cordance
[S51]: https://www.aldrichsolutions.com/
[S52]: https://www.aldrichsolutions.com/about
[S53]: https://www.aldrichsolutions.com/careers
[S54]: https://www.aldrichsolutions.com/pricing
[S55]: https://www.aldrichsolutions.com/solutions/weballiance
[S56]: https://www.aldrichsolutions.com/integrations/p21
[S57]: https://www.aldrichsolutions.com/solutions/serviceinvoiceportal
[S58]: https://www.sourceforge.net/software/product/Aldrich-Web-Solutions
[S59]: https://www.privsource.com/acquisitions/deal/cordance-acquires-aldrich-web-solutions-ane_mwSB0d
[S60]: https://tribute.com/distribute/posts/tribute-inc-announces-e-commerce-partnership-with-aldrich-web-solutions
[S61]: https://www.glassdoor.com/Interview/Cordance-Group-Interview-E7727303-RVW104318768.htm
[S62]: https://yespress.io/cordance
[S63]: https://boards-api.greenhouse.io/v1/boards/appfire/jobs/4766281005?questions=true
[S64]: https://appfire.com/join/
[S65]: https://appfire.com/careers
[S66]: https://appfire.com/culture
[S67]: https://www.themuse.com/profiles/appfire
[S68]: https://www.prnewswire.com/news-releases/appfire-appoints-marc-gemassmer-as-chief-revenue-officer-302730817.html
[S69]: https://appfire.com/newsroom/appfire-founder-randall-ward-and-board-of-directors-appoint-matt-dircks-as-ceo-to-lead-the-company-into-its-next-growth-chapter
[S70]: https://www.glassdoor.com/Interview/Appfire-Technologies-Interview-Questions-E912880.htm
[S71]: https://dataford.io/interview-guides/appfire-technologies
[S72]: https://www.atlassian.com/blog/developer/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps
[S73]: https://appfire.com/migration
[S74]: https://devopsdigest.com/appfire-acquires-flow
[S75]: https://www.ta.com/news/ta-associates-makes-a-100-million-strategic-investment-in-appfire-to-partner-with-silversmith-capital-partners-to-accelerate-companys-growth/
[L1]: ../../career-data/jds/158-2026-12-23_deepgram_people-ai-operations-specialist.md
[L2]: ../../career-data/reports/158-deepgram-2026-12-23.md
[L3]: ../../career-data/jds/159-2026-12-23_boomi_data-engineer-i.md
[L4]: ../../career-data/reports/159-boomi-2026-12-23.md
[L5]: ../../career-data/jds/161-2026-12-23_databento_technical-support-engineer-l1.md
[L6]: ../../career-data/reports/161-databento-2026-12-23.md
[L7]: ../../career-data/jds/195-2026-12-23_cordance_onboarding-specialist.md
[L8]: ../../career-data/reports/195-cordance-2026-12-23.md
[L9]: ../../career-data/jds/174-2026-12-23_cordance_customer-support-specialist.md
[L10]: ../../career-data/reports/174-cordance-2026-12-23.md
[L11]: ../../career-data/jds/202-2026-12-23_appfire_customer-success-manager.md
[L12]: ../../career-data/reports/202-appfire-2026-12-23.md
[L13]: ../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md
[L14]: ../Online%20assessments%20and%20screening%20tests/employers-a-to-e.md
[L15]: ../../career-data/data/applications.md
[L16]: _roles.md
