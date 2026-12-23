# Recidiviz, Impact Analytics Data Analyst (tracker #35): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/recidiviz-impact-analytics-data-analyst.md`.

Inputs read: evaluation report `career-data/reports/035-recidiviz-2026-12-18.md` (it archives the full posting and the form's coding-interview line), the saved posting `career-data/jds/035-2026-12-18_recidiviz_impact-analytics-data-analyst.md`, `site/data/guide/analyst.js`, `site/data/paths.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-analyst.md`.

Method limits, read these first:
- Recidiviz's careers, about and team pages were read in full on 2026-12-23. Its updates list returned 404, and a later fetch of its site was rate-limited.
- Glassdoor answers automated reads with HTTP 403, and Interview Query answered with HTTP 429, so both were read as search-result summaries only.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "Recidiviz 面经", "Recidiviz 面试") could be searched. Those count as zero, which means "not searched", not "nothing exists".
- No Recidiviz post about its take-home was found; the search returned only the careers page.
- Quotes are kept to one short phrase per source; everything else is paraphrased.

Card facts: tracker #35, score 3.6/5, status Applied (2026-12-18), legitimacy High Confidence, URL https://job-boards.greenhouse.io/recidiviz/jobs/4713473006 (as of 2026-12-18; [report 035](../../career-data/reports/035-recidiviz-2026-12-18.md)). Suggested study sheet: `site/prepare.html?job=data-analyst` (`data-sci` is the second choice, for the impact models).

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
Recidiviz publishes its process, which it says varies by role (candidates get some or all of the stages): a 30-minute intro call with people operations, a technical stage (a 45-minute technical interview, or a take-home project with a follow-up interview), then 3 to 4 video experience interviews, with a decision after each stage. For this job the application says the technical part is live coding in SQL and Python with pandas. A June 2026 candidate for a nearby policy and data analyst job counted seven interviews in all. Glassdoor puts data analyst hiring at about 42 days.

### Cited Findings
- Stages, which Recidiviz says vary by role: Introduction, a 30-minute call with a member of the people operations team; Technical Interview, a 45-minute technical interview, or a take-home project and a follow-up interview; Experience Interview, 3 to 4 video interviews; Follow up, a decision "within a few days after each stage" (as of 2026-12-23; [Recidiviz careers](https://www.recidiviz.org/careers)).
- The same page says Recidiviz tries to answer candidates within a week after interviews (as of 2026-12-23; [Recidiviz careers](https://www.recidiviz.org/careers)).
- The application form for this job says: "This role will have technical live coding interviews in SQL & Python (Pandas library)." It also asks the applicant to confirm the fixed $97,000 salary (as of 2026-12-18; [report 035](../../career-data/reports/035-recidiviz-2026-12-18.md), Flags and section B).
- June 2026, Policy/Data Analyst: seven separate interviews, two of them live technical interviews in SQL and Python; rated difficult [candidate reports only] (as of 2026-06; [Glassdoor RVW104249013](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW104249013.htm), search summary).
- Glassdoor's summary: data analyst roles have Recidiviz's slowest hiring, about 42 days on average; across 17 reported interviews for all roles, about 23 days [candidate reports only] (as of 2026; [Glassdoor Recidiviz interviews](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm), search summaries).
- A third-party guide says the data analyst process takes 3 to 5 weeks from application to offer (as of 2026; [Interview Query](https://www.interviewquery.com/interview-guides/recidiviz-data-analyst), search summary; the page returned 429). Not an employer source.

### Inferences
- Expect 5 to 7 conversations: intro call, live SQL and pandas (possibly two sessions, as in the June 2026 report), a follow-up, and 3 to 4 experience interviews. Allow about 4 to 6 weeks.
- The careers page offers a take-home or a live interview, but this job's form says live coding. Ask the recruiter which applies, and whether there is also a take-home.

### Gaps
- No report for this exact job (Impact Analytics Data Analyst).
- Whether a take-home, if any, is paid is not stated.

## 2. What does each round test?

### Takeaway
Recidiviz says each interview targets skills the role needs, with structured questions, objective grading and no trick questions. For this job that means: SQL on large datasets, pandas for analysis and charts, impact estimation (statistical models, forecasting, causal inference), defining usage and impact metrics, and explaining results to funders and government staff.

### Cited Findings
- From the careers page, paraphrased: structured interview questions and objective grading are used to remove bias; several decision makers take part at every stage; each interview is built around skills important to the role; Recidiviz avoids trick questions; its hiring principles are named Relevant, Structured, Fast and Unbiased; all interviewers are trained, and accommodations are offered (as of 2026-12-23; [Recidiviz careers](https://www.recidiviz.org/careers)).
- From the posting, paraphrased (as of 2026-12-18; [Recidiviz posting](https://job-boards.greenhouse.io/recidiviz/jobs/4713473006), archived in [report 035](../../career-data/reports/035-recidiviz-2026-12-18.md)): build statistical models in Python and SQL that measure past impact and estimate future impact; work with the growth and fundraising team to explain findings to audiences with very different technical depth; build automated workflows that track progress over time; define product usage and impact measures through Recidiviz's aggregated metrics framework and Looker; help develop methods for experimental and quasi-experimental rollouts.
- Success after one year: a model that estimates Recidiviz's impact on the justice-involved population over the next several years (as of 2026-12-18; posting).
- Minimums include efficient SQL, strong Python with pandas for statistical analysis and charts, the habit of inspecting source data and results closely and reasoning about data models, and enthusiasm for working with government staff, researchers, journalists and practitioners (as of 2026-12-18; posting).
- Preferred: forecasting or causal inference; turning loose research questions into analysis plans; large public sector datasets, especially criminal justice data; the stack of Google Cloud Platform, BigQuery, Looker, Jupyter notebooks and Python with pandas (as of 2026-12-18; posting).
- A third-party guide says the data analyst process tests SQL and Python data work, explaining insights, and open-ended analysis problems (as of 2026; [Interview Query](https://www.interviewquery.com/interview-guides/recidiviz-data-analyst), search summary).

### Inferences
- Intro call: mission fit, the fixed salary, remote work, the live coding format.
- Live coding: SQL (joins, windows, date logic on people and events) and pandas (groupby, merge, pivot, a quick chart). Data work, not algorithm puzzles: the form names SQL and pandas, and the careers page rules out trick questions.
- Follow-up and experience interviews: impact estimation (counterfactuals, staggered rollouts, uncertainty), metric definitions, a past analysis project in depth, and how you work with government partners who may disagree with you.

### Gaps
- No source describes the scoring rubric or the length of each experience interview.

## 3. Reported questions and follow-up depth

### Takeaway
Reported questions are few and general: a prompt to talk about a data analysis project, a made-up case about Recidiviz products, live SQL and pandas, and take-homes that some candidates found vague or heavy. No source records how deep the follow-ups went, so prepare the follow-up chains below, which come from the posting.

### Cited Findings
- June 2026, Policy/Data Analyst: the only listed question was a general prompt to "talk about a data analysis project"; follow-ups not recorded [candidate reports only] (as of 2026-06; [Glassdoor RVW104249013](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW104249013.htm), search summary).
- One candidate said there was no talk about their past work, only an imagined scenario about Recidiviz products [candidate reports only] (year not visible; [Glassdoor Recidiviz interviews](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm), search summary).
- One candidate described a timed assignment, or an interview, with a manager [candidate reports only] (year not visible; same source).
- Take-homes for other roles: a Growth Analyst candidate felt the assignment was random and invented on the spot; another said it was a lot of unpaid work; a data analyst said the assignment was vague, with no guidance and no feedback [candidate reports only] (years not visible; read as a search summary of [Glassdoor Recidiviz interviews](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm), with review pages such as [RVW103307819](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW103307819.htm) in the results; the data analyst account is also in [coverage-analyst.md](../Data%20and%20AI%20interview%20verification/coverage-analyst.md), line 29). The content of these take-homes is not described, and none is linked here.

### Inferences
Likely questions with follow-ups [inferred from JD]:
1. SQL: "For people released in a given year, what share returned to prison within 12 months?" Follow-ups: which definition of return (new admission, revocation, new conviction); people released too recently to have 12 months of follow-up; people with several releases; how you check the denominator.
2. pandas: "Monthly rates by facility, then a chart." Follow-ups: a `merge` that repeats rows (check row counts, or use the `validate` argument); missing dates versus zero; `groupby` with the right denominator; how you would label the chart for a funder.
3. Impact: "Our early discharge tool launched in different states at different times. How many people did it help?" Follow-ups: the counterfactual (who would have been discharged anyway); difference-in-differences across staggered launches and the parallel trends check; ranges of uncertainty; other policy changes at the same time.
4. Forecast: "Project the impact over the next three years." Follow-ups: adoption and eligibility assumptions; low, middle and high scenarios; how you would update the model each quarter.
5. Metric definition: "Define a usage metric for a supervision officer tool." Follow-ups: the eligible population as the denominator; viewed versus acted on; how the metric fits the aggregated metrics framework and Looker.
6. Communication: "Explain this estimate to a funder in two minutes." Follow-ups: what you leave out; how you state uncertainty without losing the point.
7. Experience: "Tell me about a data analysis project end to end." Follow-ups: why that method; what you checked in the source data; what you would do differently.

### Gaps
- No report records follow-up depth for any Recidiviz round.

## 4. What are Recidiviz's stated values, and what does the behavioral round look for?

### Takeaway
Recidiviz lists five guiding principles on its careers page (its team page names three core values: humility, transparency and collaboration): "Assume good intent", "Be a person", "If you find a problem, you fix it", "Creatively unstick yourself" and "Grow from failure". The posting adds kindness, humility, listening, and close working ties with government staff, plus empathy both for them and for the people the mission serves, even when those two groups disagree. Experience interviews are structured, so give one full example per question.

### Cited Findings
- The careers page heads them "A few of our guiding principles": "Assume good intent", "Be a person", "If you find a problem, you fix it", "Creatively unstick yourself", "Grow from failure" (as of 2026-12-23; [Recidiviz careers](https://www.recidiviz.org/careers)). The team page says the team aligns on its core values of humility, transparency and collaboration (as of 2026-12-23; [Recidiviz team](https://www.recidiviz.org/team)).
- Posting, paraphrased: people who do well lead with kindness and humility, assume good intent, learn from failure and fix problems they see; they like working side by side with government leaders and staff; they listen well; and they build relationships and empathy with both the agencies and the people the mission serves, even when the two sides feel opposed (as of 2026-12-18; [Recidiviz posting](https://job-boards.greenhouse.io/recidiviz/jobs/4713473006)).
- Interviews use structured questions and objective grading with several decision makers (as of 2026-12-23; [Recidiviz careers](https://www.recidiviz.org/careers)).
- 93% of staff would recommend Recidiviz as a great place to work (as of a June 2025 anonymous survey; [Recidiviz careers](https://www.recidiviz.org/careers)).

### Inferences
Story to value map (the candidate picks the stories):
- "If you find a problem, you fix it": a data problem you found and fixed without being asked.
- "Creatively unstick yourself": a time you were blocked by missing data or access and found a way forward.
- "Grow from failure": a mistake in an analysis and what you changed afterward.
- "Assume good intent": a disagreement with a stakeholder that you handled without blame.
- "Be a person": working with people who see the problem differently, such as government staff and advocates.
- Also prepare a plain, honest answer to "why criminal justice". The posting values listening and empathy more than strong opinions.

### Gaps
- No report lists Recidiviz's structured experience questions.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Recidiviz is a nonprofit, independent since 2019 after starting as a volunteer project at Google in 2017, that builds software and data tools for state corrections departments. It works with about 19 to 20 state departments that hold almost half of the people in US prisons and on supervision, says it has helped over 250,000 people get home sooner, and was named to Fast Company's 2026 Most Innovative list. States pay for its work, and foundations fund it too. The job sits on the impact analytics team, beside the research and impact tracking leads.

### Cited Findings
- Mission: "We build technology that reduces the number of people in prison" (as of 2026-12-23; [Recidiviz about](https://www.recidiviz.org/about)).
- History: a volunteer project at Google in 2017, an independent 501(c)(3) nonprofit in 2019 (as of 2026-12-23; [Recidiviz llms.txt](https://www.recidiviz.org/llms.txt)); part of Y Combinator's 2019 class (as of 2026-12-18; posting). Co-founders: Clementine Jacoby, Andrew Warren and Joshua Essex (as of 2026-12-23; [Recidiviz team](https://www.recidiviz.org/team); [Recidiviz about](https://www.recidiviz.org/about)).
- Reach: 19 state corrections departments, responsible for almost 1 in 2 people in US prisons and on community supervision (as of 2026-12-23; [Recidiviz about](https://www.recidiviz.org/about)); 19 or more departments plus some city and county systems (as of 2026-12-23; [llms.txt](https://www.recidiviz.org/llms.txt)). The posting says over 20 state partners and over 46% of the incarcerated population (as of 2026-12-18; posting). The counts differ slightly; say "about 20 states" or use the current about page.
- Impact claims: over 250,000 people helped to return home sooner (as of 2026-12-23; [Recidiviz about](https://www.recidiviz.org/about)), which the 2026 year-end post raises to more than 350,000 (as of 2026-12-17; [Recidiviz, 2026, A Year of Milestones](https://www.recidiviz.org/updates/2026-a-year-of-milestones)); an estimated $1.5 billion saved for partner agencies since 2019 (as of 2026-03-24; [Recidiviz, Fast Company post](https://www.recidiviz.org/updates/most-innovative-2026)); projections of more than $2.35 billion in costs avoided and 245,000 life years given back (as of 2026-12-23; about page; these are projections, not results).
- Products: a modular Corrections Platform (presentence investigation, intake, classification, sentencing and time computation, a tablet app, restrictive housing, programming, case planning, supervision tasks, supervision classification and discharge) (as of 2026-12-23; [llms.txt](https://www.recidiviz.org/llms.txt)). The tablet app for incarcerated people launched in 2025 and nearly 40,000 people have logged in (the post says over half of people in US prisons lack basic facts about their own sentences, such as release dates); a new AI Case Planning Assistant saves case managers about an hour per first assessment and 20 minutes per reassessment in early results (as of 2026-03-24; [Fast Company post](https://www.recidiviz.org/updates/most-innovative-2026)).
- AI and data rules: AI with a person in the loop, checked for bias; partner data is not used to train outside models; controls aligned with SOC 2 Type 2, CJIS, NIST 800-53 and HIPAA; hosted on Google Cloud; code open source on GitHub (as of 2026-12-23; [llms.txt](https://www.recidiviz.org/llms.txt)).
- Recognition: Fast Company's World's Most Innovative Companies of 2026, not-for-profit category (as of 2026-03-24; [Recidiviz post](https://www.recidiviz.org/updates/most-innovative-2026)). Recidiviz gave 2025 Data-Driven Corrections Awards to states, including Tennessee's Department of Correction (as of 2025-12-01; [Recidiviz awards post](https://recidiviz.org/updates/2025-data-driven-corrections-awards-winners), search summary). Its careers page lists a Wall Street Journal item from June 18, 2026 as its latest press (as of 2026-12-23; careers page).
- Iowa, December 2026: Iowa paid Recidiviz $680,000 from October 2025 to July 2026, from US Department of Justice grants, to clean and standardize data from nine prisons; Iowa says it uses Recidiviz for "deterministic data aggregation, statistical reporting, and rules-based logic", such as flagging people who meet the criteria for early discharge; the department says the tools inform but people decide, and that Iowa's data is kept apart from other states' data, as the FBI requires; a social work professor and a defense attorney raised questions about whether officials understand the tools and about bias in risk tools (as of 2026-12-14; [KTTC, from Iowa Capital Dispatch](https://www.kttc.com/2026/12/14/iowas-prison-system-is-using-ai-try-reduce-recidivism/)).
- Funding: revenue from state partners plus foundations, including the Ford Foundation, MacKenzie Scott, Schmidt Futures, Arnold Ventures, the Chan Zuckerberg Initiative and the Mozilla Foundation (as of 2026-12-18; posting). A $3 million Gates Foundation general operating grant (older source, April 2024; [Gates Foundation](https://www.gatesfoundation.org/about/committed-grants/2024/04/inv-066846)). A funder says government revenue covers nearly 40% of costs (undated; [Pershing Square Philanthropies](https://pershingsquarephilanthropies.org/stories/transforming-justice-through-data), search summary), and another says state contracts take 12 to 24 months to win (undated; [DRK Foundation](https://www.drkfoundation.org/?p=21161), search summary). The evaluation report found no 2026 layoffs or funding cuts at Recidiviz (as of 2026-12-18; [report 035](../../career-data/reports/035-recidiviz-2026-12-18.md), section D).
- Size and teams: the team page shows about 109 people in six groups: State Engagement (14), Data Analysis and Data Science (18), Software and Implementation Engineering (39), Product and Design (21), Impact and Operations (14), Co-Founders (3) (as of 2026-12-23; [Recidiviz team](https://www.recidiviz.org/team), counted by the fetch tool, approximate).
- This job's team: the impact analytics team measures Recidiviz's interventions; the analyst works beside the research and impact tracking leads, consults the data analysis and data science team, and works with the growth and fundraising team (as of 2026-12-18; posting).
- The aggregated metrics framework is in Recidiviz's public code: the `recidiviz/aggregated_metrics` folder of the `pulse-data` repository holds configuration, models and query-building code, with modules for metric collections, view builders, assignment sessions and metric time periods (as of 2026-12-23; [GitHub, Recidiviz pulse-data](https://github.com/Recidiviz/pulse-data/tree/main/recidiviz/aggregated_metrics); file names only, contents not read).

### Inferences
- The impact analytics team probably sits in the Impact and Operations group on the team page, with the research and impact tracking leads.
- Because Recidiviz must prove impact to funders and states, expect questions on how careful you are with claims (counterfactuals and caveats), not just on code.
- Reading the public `aggregated_metrics` code before the interview would show how metrics are defined (assignments, time periods), which this job uses.

### Gaps
- No 2025 or 2026 annual report was found; a search summary says the press page lists only older year-in-review files.
- The team page lists three co-founders without titles; the CEO's own team profile names Clementine Jacoby as CEO (as of 2026-12-23; [Recidiviz team profile](https://www.recidiviz.org/team/cjacoby)), and the KTTC article calls her a founder.

## 6. Five questions to ask the interviewer

### Takeaway
Ask how impact is measured today, how rollouts support quasi-experiments, how metrics enter the framework, how unwelcome results are handled, and whether a background check applies.

### Cited Findings
These rest on the posting's duties (impact models, aggregated metrics, quasi-experimental rollouts, funders), the impact claims on the about page, and the CJIS-aligned controls in `llms.txt` (all cited above).

### Inferences
1. "Which impact numbers do you report today, such as people home sooner, life years or costs avoided, and how is the counterfactual built for each?"
2. "When a tool launches in states at different times, how do you use that for quasi-experimental analysis, and what data limits do partners set?"
3. "How does an analyst add a new metric to the aggregated metrics framework and Looker, and who reviews it?"
4. "What happens when an impact estimate comes out lower than funders or a state partner hoped?"
5. "Do any state partners require a background or fingerprint check for analysts who see their data, and for this role is the technical step live coding, a take-home, or both?"

### Gaps
- None beyond those above.

## 7. Which site topics should be studied, and what is missing?

### Takeaway
Study SQL, pandas, experiments and quasi-experiments, metric definitions and public sector data first. The site has nothing on criminal justice data, causal inference for staggered rollouts, counterfactuals, or time-to-event analysis (return to prison within a period).

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 in this session): "criminal justice" 0 hits; "recidivism" 0; "parole" 0; "probation" 0; "difference-in-differences" 0; "quasi-experiment" 0; "counterfactual" 0; "parallel trends" 0; "survival" 0; "causal" 1 (`t/stats.js`); "Jupyter" 2; "groupby" 70; "Looker" over 200.
- The site already cites Recidiviz for live SQL and pandas coding and for its published stages (as of 2026-12-23; `site/data/guide/analyst.js`; `site/data/paths.js`).

### Inferences
Ordered by importance:
- More important: `sql`; `code-data` (pandas on messy data, stated as live coding); `stats` (experiments; the site lacks quasi-experiments, see below); `metrics` (usage and impact metrics); `gov` (public sector data and denominators); `explain` (funders and government staff); `project` (the reported prompt about a data analysis project); `stories` (3 to 4 structured experience interviews); `rounds-analyst`; `recruiter`; `why`.
- Less important: `takehome` (the careers page offers it as an alternative; the form says live coding); `looker`; `warehouse` (BigQuery); `quality` and `reconcile` (inspect source data closely); `pipes` (automated tracking workflows); `dash`; `model`; `limit` (when causal questions go past what you know); `questions`; `offer` (fixed pay, no negotiation).
- Less important, with evidence that it is unlikely: `code-puzzle`. The form names SQL and pandas as the live coding languages, and the careers page says interviews avoid trick questions. Not marked Can skip, because no source rules out a small Python function.
- Can skip: none.
- Not on the site yet: criminal justice data basics (prison admissions and releases, parole and probation supervision, revocations, recidivism definitions, early discharge eligibility, sentence time computation); causal inference for staggered rollouts (difference-in-differences, parallel trends, event studies, synthetic control); counterfactuals and impact estimates with ranges; time-to-event analysis (return within a follow-up window, censoring); bias concerns in risk tools.

### Gaps
- None beyond the missing topics.

## 8. Risks for this candidate

### Takeaway
No hard blocker. The main risk is the stated live coding in SQL and pandas, for a candidate who is weaker in live coding and whose CV does not name pandas. Others: a fixed $97,000 salary, a long process, possible unpaid take-home work, the causal inference gap, and a possible background check.

### Cited Findings
- Live coding in SQL and Python (pandas) is stated on the form; pandas is not named in the CV (as of 2026-12-18; [report 035](../../career-data/reports/035-recidiviz-2026-12-18.md), Flags and Gaps).
- Pay is a fixed $97,000, and the posting says Recidiviz does not negotiate offers (as of 2026-12-18; posting).
- About 42 days for data analyst hiring, and up to seven interviews [candidate reports only] (as of 2026; Glassdoor sources in section 1).
- Take-homes for other roles were called vague or a lot of unpaid work [candidate reports only] (sources in section 3).
- Forecasting and causal inference are preferred and missing from the CV (as of 2026-12-18; report 035, section B).
- Controls aligned with CJIS (as of 2026-12-23; [llms.txt](https://www.recidiviz.org/llms.txt)); the evaluation report found no posting line on background checks but noted that some state corrections agencies require fingerprint checks for people who handle their data (as of 2026-12-18; report 035, dealbreaker gate).
- No citizenship or clearance wording; the posting says visa sponsorship is not available, and that applicants are considered regardless of criminal history (as of 2026-12-23; posting).
- Fully remote in the US is allowed, with offices in Oakland and New York (as of 2026-12-18; posting).

### Inferences
- Whether any background or fingerprint check applies, and what it covers, is not stated; ask the recruiter (question 5), and see the site subject `hire-auth` for work authorization questions.

### Gaps
- No source on whether any partner requires a fingerprint check for this role.

## Coverage

- Candidate reports counted: Glassdoor about 5 distinct interview reports (1 from June 2026, the rest undated) plus 2 Glassdoor summary figures (42 days for data analysts; 23 days over 17 interviews), read as search summaries. Interview Query 1 third-party guide (not a candidate report). Blind 0, Reddit 0, Indeed 0, 1point3acres 0 (not searched: the web search budget ran out). From 2025 or 2026: 1 interview report.
- Employer pages and own posts: 7 (the careers page with process and values, the posting and its form, the about page, the team page, `llms.txt`, the March 2026 Fast Company post, the December 2025 awards post), plus the public GitHub folder.
- News and other sources: 4 (KTTC from Iowa Capital Dispatch; the Gates Foundation grant record; Pershing Square Philanthropies; DRK Foundation).
- Where intel is sparse: this exact job's rounds; what the live SQL and pandas tasks look like; follow-up depth; the take-home's content and pay; the experience interview questions.
- The study site (corrected 2026-12-23): the analyst guide (`site/data/guide/analyst.js`) used to call live SQL and pandas coding Recidiviz's "first gate". Commit 14ebed9 changed it to live SQL and pandas coding after a 30-minute intro call, noting that other Recidiviz roles may get a take-home instead. That matches the careers page, which puts the people operations call first and offers a take-home as an alternative to the live technical interview (the form for this job does say live coding). The same guide's employer table (intro call, technical interview or take-home with follow-up, 3 to 4 video interviews, structured questions) matches the careers page. Writers can add the June 2026 report of seven interviews and the 42-day average.
- A source conflict outside the site: the posting says over 20 state partners, the about page says 19.
- Missing site topics: criminal justice data basics; causal inference for staggered rollouts; counterfactual impact estimates; time-to-event analysis; bias in risk tools.
- Topics marked skippable: none. `code-puzzle` stays as Less important, with the evidence cited.
