# Interview Intel: Recidiviz, Impact Analytics Data Analyst

**URL:** https://job-boards.greenhouse.io/recidiviz/jobs/4713473006
**Legitimacy:** High Confidence
**Report:** [035](../reports/035-recidiviz-2026-12-18.md)
**Tracker:** #35, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-18 ([13])
**Researched:** 2026-12-23
**Sources:** 6 Glassdoor reviews (interview reports, read as search summaries), 0 Blind posts (not searched), 0 Reddit threads (searched; none returned), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 0 other candidate reports, 9 employer pages, 2 news and other (6 candidate reports in all, 1 of them from 2025 or 2026); plus 2 repository files. Blind and Indeed were not searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: Recidiviz publishes its stages, this job's form names live SQL and pandas coding, and a June 2026 report confirms two live technical rounds; no report covers this exact job or records follow-ups.
**Process in one line:** a 30-minute people operations call, then a 45-minute technical interview or a take-home with a follow-up (for this job, live SQL and pandas coding), then 3 to 4 video experience interviews; one June 2026 analyst counted seven one-on-one interviews; data analyst hiring averages about 42 days.
**Study first:** [SQL](../../site/subject.html?id=sql), [Practical code on messy data](../../site/subject.html?id=code-data), [Time to event: return within a window, and cohorts still in progress](../../site/subject.html?id=time-to-event), [A/B tests: design, pitfalls and the readout](../../site/subject.html?id=stats)
**Biggest risk:** live coding in SQL and pandas is stated on the form, pandas is not named on your CV, and live coding is your weaker format.

## The 15-minute version (More important)

- Recidiviz's own order, which it says varies by role (candidates get some or all of the stages): a 30-minute intro call with people operations; a technical stage (a 45-minute technical interview, or a take-home project with a follow-up interview); then 3 to 4 video experience interviews, with a decision within a few days after each stage (as of 2026-12-23; [3]). For this job the form says the technical part is live coding in SQL and Python with pandas, so it comes after the intro call, not first (as of 2026-12-23; [1] [2]).
- What decides it: correct data work done live, then careful impact claims. The job builds statistical models in Python and SQL that measure past impact and estimate future impact, defines usage and impact metrics in Recidiviz's aggregated metrics framework and Looker, and helps design experimental and quasi-experimental rollouts; the one-year goal is a model of Recidiviz's impact over the next several years (as of 2026-12-18; [1]).
- The one exercise, in SQL and then in pandas: "For people released in a given year, what share returned to prison within 12 months?" Define a return, leave out people released too recently to have 12 months of follow-up, handle people with several releases, and check the denominator; in pandas, check row counts after every merge [inferred from JD].
- Biggest gap and answer: pandas is not on your CV, and forecasting and causal inference are missing (as of 2026-12-18; [2]). Say: "My daily tools are Python, SQL and Spark, and pandas uses the same group, join and reshape steps. For impact, I would compare states that launched with states that had not launched yet, check that their trends matched before launch, and report a range, not one number."
- Values: the careers page lists five guiding principles, "Assume good intent", "Be a person", "If you find a problem, you fix it", "Creatively unstick yourself" and "Grow from failure" (as of 2026-12-23; [3]); the team page names three core values: humility, transparency and collaboration (as of 2026-12-23; [5]). Interviews use structured questions, objective grading, several decision makers and no trick questions (as of 2026-12-23; [3]).
- Pay is a fixed $97,000, and Recidiviz does not negotiate offers (as of 2026-12-18; [1] [2]). Do not plan a counteroffer.
- Why Recidiviz: it works with 19 state corrections departments that hold almost 1 in 2 people in US prisons and on supervision (as of 2026-12-23; [4]), and says its tools have helped more than 350,000 people earn release, early discharge or lighter supervision sooner, up from 250,000 a year earlier (as of 2026-12-17; [14]); Fast Company named it a 2026 Most Innovative Company, not-for-profit category (as of 2026-03-24; [7]).

## Interview steps, in order (More important)

Typical: the June 2026 Policy/Data Analyst counted seven interviews, all one-on-one, two of them live technical rounds in SQL and Python; rated difficult; no offer (as of 2026-06; [8]) [candidate reports only]. Glassdoor's figures: data analyst hiring is Recidiviz's slowest, about 42 days; 23 days on average across 17 interviews for all roles; 58.8% positive experiences; difficulty 3.24 of 5 (as of 2026-12-23; [9]) [candidate reports only]. A third-party guide says 3 to 5 weeks (as of 2026; [10]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Introduction | 30-minute call | A member of the people operations team | Fit, the fixed pay, remote work, logistics [inferred] | [3] |
| 2 | Technical interview | 45 minutes, or a take-home project; for this job, live coding in SQL and pandas | Not reported | SQL on large data; pandas analysis and charts | [3] [2]; [8] [candidate reports only] |
| 3 | Follow-up interview | After a take-home project, per the careers page; length not reported | Not reported | Likely your take-home, explained [inferred] | [3] |
| 4 | Experience interviews | 3 to 4 video interviews; structured questions, objective grading | Several decision makers | Past work, values, working with government partners | [3] |
| 5 | Decision | Within a few days after each stage; an answer within a week after interviews | No meeting | Not applicable | [3] |

Note: the live SQL and pandas round is the technical stage, after the people operations call, not the first step; other roles may get a take-home instead (as of 2026-12-23; [3]). The study site's analyst guide gives the same order since its correction on 2026-12-23.

## What each round tests, and how to prepare (More important)

### Introduction call (More important)
- Content not reported. Likely [inferred from JD]: why criminal justice, and why Recidiviz; the fixed $97,000; remote work; the live coding format.
- Your angle: confirm the fixed pay works for you. Ask whether the technical step is live coding, a take-home, or both, and whether any state partner requires a background or fingerprint check; report 035 notes that some corrections agencies require one for people who handle their data (as of 2026-12-18; [2]).

### Live SQL and pandas (More important)
- Reported (1 report, June 2026): two live technical interviews in SQL and Python; questions not shown; follow-ups: not reported (as of 2026-06; [8]) [candidate reports only].
- Recidiviz builds each interview around skills the role needs (as of 2026-12-23; [3]); the stack is Google Cloud, BigQuery, Looker, Jupyter notebooks and pandas (as of 2026-12-18; [1]).
- Chains to prepare [inferred from JD]:
  - SQL: the 12-month return rate. Follow-ups: which return counts (a new admission, a revocation, a new conviction); people released too recently; several releases per person; how you check the denominator.
  - pandas: "Monthly rates by facility, then a chart." Follow-ups: a merge that repeats rows (check counts, or use the merge's `validate` argument); missing months versus zero; the right denominator in a groupby; labeling the chart for a funder.
  - Metric: "Define a usage metric for a supervision officer tool." Follow-ups: the eligible population as the denominator; viewed versus acted on; how it fits the aggregated metrics framework.
- Algorithm puzzles: unlikely, since the form names SQL and pandas and the careers page rules out trick questions (as of 2026-12-23; [2] [3]); not ruled out.

### Take-home, if offered instead (Less important)
- The careers page offers a take-home project plus a follow-up interview as an alternative (as of 2026-12-23; [3]). For other roles, candidates called take-homes vague, invented on the spot, or a lot of unpaid work, and a Senior Manager candidate did a work sample and then heard the role had closed (years not visible; [9]) [candidate reports only]. Ask the scope, the time limit and whether it is paid.

### Follow-up and experience interviews (More important)
- Reported: "talk about a data analysis project" (as of 2026-06; [8]); one candidate had no talk about past work, only an imagined scenario about Recidiviz products; another had a timed assignment with a manager (years not visible; [9]) [candidate reports only]. Follow-ups: not reported.
- Live case themes, from a third-party guide and not from candidates: analyzing criminal justice data trends, or designing an ETL pipeline; data cleaning and quality (as of 2026; [10]).
- Chains to prepare [inferred from JD]:
  - Impact: "Our early discharge tool launched in different states at different times. How many people did it help?" Follow-ups: the counterfactual (who would have been discharged anyway); difference in differences across staggered launches and the parallel trends check; ranges of uncertainty; other policy changes at the same time.
  - Forecast: "Project the impact over the next three years." Follow-ups: adoption and eligibility assumptions; low, middle and high scenarios; how you update it each quarter.
  - Pipeline: "Load monthly state corrections data into BigQuery and check it." Follow-ups: late or corrected records; schema changes between states; one person in several files; checks before a dashboard refreshes.
  - Communication: "Explain this estimate to a funder in two minutes." Follow-ups: what you leave out; how you state uncertainty without losing the point.
- Your angle: with up to seven interviews, the project story may come up several times. Prepare one in depth (the data, the method, a number, what you would change): [Data Accuracy] Lost rows in the Proptimal extraction pipeline, where reading went from 40 rows to all 301 of a rent roll.

## Values and the behavioral round (More important)

Recidiviz's careers page lists five guiding principles (as of 2026-12-23; [3]), and its team page names three core values, humility, transparency and collaboration (as of 2026-12-23; [5]). Stories for the five principles:
- "If you find a problem, you fix it": [Data Accuracy] Lost rows in the Proptimal extraction pipeline (you compared counts with the source).
- "Creatively unstick yourself": [Agentic] Human-in-the-loop LLM agent at Proptimal (the model proposes edits; a deterministic engine computes every number).
- "Grow from failure": not in the story bank yet: a mistake of your own, who it reached and the check you added.
- "Assume good intent": not in the story bank yet: a disagreement with a coworker handled without blame.
- "Be a person": a plain, honest answer to "why criminal justice", plus [Community] Guiding the Aden/Hive open-source project for clear, kind feedback to people outside your team.

The posting adds kindness, humility, listening, working side by side with government staff, and empathy for both the agencies and the people the mission serves, even when the two disagree (as of 2026-12-18; [1]). Answers are graded against structured questions, so give one complete example per question ([3]). In a June 2025 survey, 93% of staff said they would recommend Recidiviz as a place to work (as of 2025-06; [3]).

## Company facts (Less important; the first three bullets More important)

- (More important) What it is: a nonprofit that builds software and data tools for state corrections departments. It began as a volunteer project at Google in 2017 and became an independent 501(c)(3) in 2019 (as of 2026-12-23; [6]). Co-founders: Clementine Jacoby, the CEO, Andrew Warren and Joshua Essex (as of 2026-12-23; [5] [15]). The posting says over 20 state partners, the about page 19 (as of 2026-12-23; [1] [4]); say "about 20 states".
- (More important) The team: the impact analytics team measures Recidiviz's interventions; the analyst works beside the research and impact tracking leads, consults the data analysis and data science team, and works with growth and fundraising (as of 2026-12-18; [1]). The team page shows about 109 people, 18 of them in Data Analysis and Data Science (as of 2026-12-23; [5]). The job is remote in the US, with offices in Oakland and New York ([1]).
- (More important) Products and claims: a modular Corrections Platform; an AI Case Planning Assistant that saves about an hour per first assessment in early results; an estimated $1.5 billion saved for partner agencies since 2019, by Recidiviz's own estimate (as of 2026-03-24; [7]). The Opportunities tablet app for incarcerated people grew in 2026 from two states to seven states and New York City, with more than 100,000 people logged in; New York City and the Federal Bureau of Prisons became the first city and federal partners, and staff passed 100 full-time employees (as of 2026-12-17; [14]). AI keeps a person in the loop; controls are aligned with SOC 2 Type 2, CJIS, NIST 800-53 and HIPAA; it runs on Google Cloud; its code is open source (as of 2026-12-23; [6]).
- Iowa: the state paid Recidiviz $680,000 from October 2025 to July 2026, from US Department of Justice grants, to clean and standardize data from nine prisons; officials say the tools inform and people decide, while critics questioned how well officials understand the tools and raised bias in risk tools (as of 2026-12-14; [11]).
- Code you can read: the aggregated metrics framework is public in the `pulse-data` repository (as of 2026-12-23; [12]). Its folder names show how metrics are built from assignments and time periods.
- Money: state partners pay, and foundations fund it, among them the Ford Foundation, MacKenzie Scott, Arnold Ventures and the Chan Zuckerberg Initiative (as of 2026-12-18; [1]). Report 035 found no 2026 layoffs or funding cuts ([2]).

## Five questions to ask (More important)

1. "Which impact numbers do you report today, such as people home sooner, life years or costs avoided, and how is the counterfactual built for each?" ([4])
2. "When a tool launches in states at different times, how do you use that for quasi-experimental analysis, and what data limits do partners set?" ([1])
3. "How does an analyst add a new metric to the aggregated metrics framework and Looker, and who reviews it?" ([1] [12])
4. "What happens when an impact estimate comes out lower than funders or a state partner hoped?" ([1])
5. "Do any state partners require a background or fingerprint check for analysts who see their data, and is this job's technical step live coding, a take-home, or both?" ([2] [3] [6])

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst); [Data scientist](../../site/prepare.html?job=data-sci) is the second choice, for the impact models.

- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: live coding, stated on the form; joins, windows and date logic on people and events.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: live pandas, stated on the form; groupby, merge, reshape and a quick chart.
- More important: [A/B tests: design, pitfalls and the readout](../../site/subject.html?id=stats) `stats` and [Statistics questions: p-values, spread and regression](../../site/subject.html?id=stats-basics) `stats-basics`: experimental rollouts, difference in differences and parallel trends.
- More important: [Time to event: return within a window, and cohorts still in progress](../../site/subject.html?id=time-to-event) `time-to-event`: the share of a release year that returned within 12 months, people still being followed, and rollouts that reached states at different times.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: usage and impact metrics, denominators and cohorts.
- More important: [Public sector data: rates, privacy and small counts](../../site/subject.html?id=gov) `gov`: government data and its limits.
- More important: [Public sector: budgets, contracts and deadlines](../../site/subject.html?id=ind-gov) `ind-gov`: its Recidiviz facts (agency revenue plus philanthropy, the Bureau of Prisons and New York City's jails added in 2026, no AI that classifies people, First Step Act time credits) for "What do you know about our industry?" (added to the site 2026-12-23).
- More important: [Employer market: Recidiviz](../../site/subject.html?id=market-recidiviz) `market-recidiviz`: how Recidiviz earns from agencies and gifts, and criminal justice data basics: admissions, releases, revocations, early discharge and sentence dates.
- More important: [Data quality](../../site/subject.html?id=quality) `quality` and [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: inspecting source data closely; automated tracking workflows; the ETL case.
- More important: [Data modeling](../../site/subject.html?id=model) `model` (reasoning about data models), [Tableau and Looker](../../site/subject.html?id=looker) `looker` (metrics defined in Looker), [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` (BigQuery) and [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: all named in the posting.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: funders and government staff.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project` (the reported prompt), [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` (3 to 4 structured interviews), [Analyst interviews: what each employer does](../../site/subject.html?id=rounds-analyst) `rounds-analyst`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`.
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` (the alternative to live coding), [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`, [Improve a dashboard](../../site/subject.html?id=dash) `dash`, [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit` (causal questions past what you know), [Your questions to them](../../site/subject.html?id=questions) `questions`, [Pay, references and the offer](../../site/subject.html?id=offer) `offer` (fixed pay).
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: unlikely, but not ruled out. The form names SQL and pandas, and the careers page rules out trick questions ([2] [3]); no source rules out a small Python function.
- Can skip: none.

Missing from the site:
- Causal inference for staggered rollouts: event-study regressions and synthetic control. The site covers difference in differences, parallel trends, and comparing groups by time since their own launch.
- Counterfactual impact estimates with ranges (people home sooner, life years, costs avoided).
- Bias in risk tools: checking a score for unequal error rates across groups.

## Gaps and how to answer them (Less important)

- pandas, live (required, not on the CV; as of 2026-12-18; [2]): practice groupby, merge with `validate`, pivot tables, date handling and one chart, saying each step aloud and checking row counts.
- Forecasting and causal inference (preferred, missing; as of 2026-12-18; [2]): use the 15-minute answer, and say plainly where your method would stop being valid.
- Criminal justice data (preferred, missing; as of 2026-12-18; [1]): "I have not worked with corrections data. I would start with the definitions, what counts as a release, a return and a revocation in each state, because those decide every rate."
- Live coding: say the plan first, write the simple version, then check it on a few rows.

## Sources (Can skip)

1. Recidiviz on Greenhouse, "Impact Analytics Data Analyst", https://job-boards.greenhouse.io/recidiviz/jobs/4713473006, posted 2026-10-26, read 2026-12-18, and again 2026-12-23 through Greenhouse's public API: still open, text, pay and form unchanged ([saved copy](../jds/035-2026-12-18_recidiviz_impact-analytics-data-analyst.md)). employer page
2. Evaluation report 035, [../reports/035-recidiviz-2026-12-18.md](../reports/035-recidiviz-2026-12-18.md), 2026-12-18 (form's live coding line, fixed pay, CV match). repository file
3. Recidiviz, Careers (stages, hiring principles, guiding principles), https://www.recidiviz.org/careers, accessed 2026-12-23. employer page
4. Recidiviz, About, https://www.recidiviz.org/about, accessed 2026-12-23. employer page
5. Recidiviz, Team, https://www.recidiviz.org/team, accessed 2026-12-23. employer page
6. Recidiviz, llms.txt (history, products, data rules), https://www.recidiviz.org/llms.txt, accessed 2026-12-23. employer page
7. Recidiviz, Fast Company Most Innovative Companies 2026, https://www.recidiviz.org/updates/most-innovative-2026, 2026-03-24. employer page
8. Glassdoor, review RVW104249013 (Policy/Data Analyst, June 2026), https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW104249013.htm, search summaries, 2026-12-23. candidate report
9. Glassdoor, Recidiviz interview questions and figures, https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm, with reviews RVW103307819 and RVW103018899, search summaries, 2026-12-23. candidate reports
10. Interview Query, Recidiviz Data Analyst guide (third party, not a candidate), https://www.interviewquery.com/interview-guides/recidiviz-data-analyst, 2026, search summary. other
11. KTTC, from Iowa Capital Dispatch, Iowa's prison system is using AI, https://www.kttc.com/2026/12/14/iowas-prison-system-is-using-ai-try-reduce-recidivism/, 2026-12-14. news
12. GitHub, Recidiviz `pulse-data`, aggregated_metrics folder, https://github.com/Recidiviz/pulse-data/tree/main/recidiviz/aggregated_metrics, accessed 2026-12-23. employer page
13. Tracker row #35, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
14. Recidiviz, "2026, A Year of Milestones", https://www.recidiviz.org/updates/2026-a-year-of-milestones, 2026-12-17. employer page
15. Recidiviz, team profile of the CEO, https://www.recidiviz.org/team/cjacoby, accessed 2026-12-23. employer page
