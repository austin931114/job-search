# Recidiviz, Impact Analytics Data Analyst (tracker #35): follow-up research

Researched 2026-12-23. Read this next to `recidiviz.md` (first round). It looks for the questions data analyst and data scientist candidates report, and how deep the follow-ups went, in the sources round 1 did not reach (Mandarin sources, Reddit, LeetCode Discuss).

Method limits: Glassdoor returns HTTP 403 and Interview Query returned HTTP 429 in round 1, so both were read only as search summaries. Reddit refuses automated reading in this setup; searches that asked for Reddit returned no Reddit threads.

## 1. What was searched, and how many new reports were found

### Takeaway
Nothing outside Glassdoor. Mandarin sources, Reddit and LeetCode Discuss have no Recidiviz posts. Glassdoor summaries add one report round 1 did not have (a Senior Manager whose role closed after a work sample), new detail on two it did have, and two aggregate figures.

### Cited Findings
- 1point3acres and other Mandarin sources, and Reddit, one combined search "Recidiviz interview reddit OR 面经": none found; every result was Glassdoor (as of 2026-12-23).
- LeetCode Discuss, one shared search for the small employers in this batch: none found (as of 2026-12-23).
- Blind and Indeed: not searched (budget).
- Glassdoor, through the searches above, "Recidiviz data scientist interview questions" and "Recidiviz data analyst interview SQL pandas live coding experience": 1 report round 1 did not list, new detail on 2 it did list, and two aggregate figures (as of 2026-12-23; [Glassdoor Recidiviz interviews](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm); results included [RVW104249013](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW104249013.htm), [RVW103307819](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW103307819.htm) and [RVW103018899](https://www.glassdoor.co.uk/Interview/Recidiviz-Interview-E4767885-RVW103018899.htm); search summaries).
- Aggregates: 58.8% positive interview experiences and a difficulty of 3.24 out of 5 (as of 2026-12-23; same Glassdoor search summaries).
- Data scientist: no question list for a Recidiviz data scientist role was found (as of 2026-12-23; search summary for "Recidiviz data scientist interview questions").

New candidate reports counted in this round: 1 (Glassdoor, Senior Manager, year not visible). From 2025 or 2026: 0 new (round 1's June 2026 report gains detail).

### Inferences
- Recidiviz is small and mission-driven; its candidates write on Glassdoor, not on forums. Expect no more public detail than this.

### Gaps
- No data scientist report at all.

## 2. Reported questions and follow-up depth (the open item)

### Takeaway
For data analysts, the reported content is: talk through one data analysis project, and two live technical interviews in SQL and Python, inside a run of seven one-on-one interviews. A third-party guide adds live cases such as analyzing criminal justice data trends or designing an ETL pipeline, and data cleaning and quality questions. No source records a follow-up chain. For data scientists, nothing was found.

### Cited Findings
Live rounds:
- Policy/Data Analyst, June 2026 (round 1's report, new detail): seven separate interviews, all one-on-one, two of them live technical interviews in SQL and Python; the one question shown is to talk about one data analysis project you did; no offer [candidate reports only] (as of 2026-06; [Glassdoor RVW104249013](https://www.glassdoor.com/Interview/Recidiviz-Interview-E4767885-RVW104249013.htm), search summaries).
- A third-party guide for the data analyst role: the process tests SQL and Python data manipulation, communicating actionable insights and solving open-ended analytical problems; candidates may present a data project, walk through their analytical process, or solve a live case, "such as analyzing criminal justice data trends or designing an ETL pipeline"; data cleaning and quality is listed as a topic; 3 to 5 weeks from application to offer [secondary, not a candidate report] (as of 2026; [Interview Query, Recidiviz Data Analyst](https://www.interviewquery.com/interview-guides/recidiviz-data-analyst), search summary).
- Follow-up depth: not reported in any source.

Work samples and assignments (other roles):
- Growth Analyst (round 1's report, new detail): a request for work samples, then a timed assignment with a manager, then another assignment with the Chief of Staff; the candidate found the assignments unclear and given with little notice [candidate reports only] (year not visible; Glassdoor search summary for "Recidiviz interview reddit OR 面经").
- Senior Manager (new): a phone screen and a work sample, then told the role was no longer available [candidate reports only] (year not visible; same search summary).

Postings (not candidate reports):
- Recidiviz data analyst postings seen in the search results (posting dates not shown) ask for "high familiarity with Python, specifically Pandas package" for statistical analysis and visualization, and "professional experience using SQL to work with large datasets, including writing efficient queries for data extraction and transformation"; stack: Google Cloud Platform, BigQuery, Looker, Jupyter notebooks and Python with pandas (as of 2026-12-23; search summary of Recidiviz postings on Greenhouse, which did not say which posting each line came from; results included [job 4657639006](https://job-boards.greenhouse.io/recidiviz/jobs/4657639006)).
- A live coding detail in the same search results (a 15-minute SQL or pandas test) belongs to a different employer, not Recidiviz (as of 2026-12-23; same search summary). Do not use it for Recidiviz.

### Inferences
- With seven one-on-one interviews, expect the project story to be asked several times; prepare one project in depth with the data, the method, a number, and what you would do differently.
- Add an ETL design case to practice: "Design a pipeline that loads monthly state corrections data into BigQuery and checks it" (built from the guide's example and the posting [inferred from JD]). Likely follow-ups: late or corrected records, schema changes between states, duplicate people across files, and the checks that run before a dashboard refreshes.
- Round 1's follow-up chains (12-month return rates, merges that repeat rows, denominators) remain the best preparation for the live SQL and pandas rounds.

### Gaps
- Follow-up depth in the live SQL and pandas rounds: no reports either way.
- Data scientist questions: no reports either way.

## 3. What changes the first-round notes

### Takeaway
Small additions only: the seven interviews were all one-on-one; a live case may be an ETL design, not only a data trend; data cleaning and quality questions are listed by a third-party guide; a work sample can end with the role closed; and Glassdoor rates difficulty 3.24 of 5 with 58.8% positive experiences.

### Cited Findings
- Round 1: "a made-up case about Recidiviz products" and "No source records how deep the follow-ups went" (`recidiviz.md` section 3). Both still hold; the ETL case is an addition (section 2 above).
- Round 1 already has the 23-day average over 17 interviews and the 42-day data analyst figure (`recidiviz.md` Coverage); the 58.8% and 3.24 figures are new (section 1 above).

### Inferences
- Card line: "Seven one-on-one interviews reported (June 2026), two live SQL and Python. Practice one ETL design case and data quality checks."

### Gaps
- None beyond those above.
