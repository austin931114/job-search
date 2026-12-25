# 32. Interviews for analytics engineers and BI roles, 2026-12-22

What employers, hiring managers and candidates say about interviews for analytics engineers, BI engineers, BI developers and BI analysts, and for the jobs next to them: data analyst, product analyst and data analytics engineer. Which rounds there are, what each one is judged on, how take-homes are graded, and how six people prepared.

Two earlier notes cover close ground: [11](11-analyst-hiring.md) on analysts and [13](13-data-ai-engineer-hiring.md) on data and AI engineers. This one adds the tools (dbt, Power BI, Tableau, Looker), take-homes, candidate reports and a count of job postings.

## The short version

- **SQL comes first for both titles.** 43 of 46 postings name it. After that the title decides: dbt is in 16 of 21 analytics engineer postings and 4 of 25 BI ones. Power BI is in 18 of 25 BI postings and 7 of 21 analytics engineer ones.
- **After SQL, much of the process is talking.** Project walkthroughs, business cases, and role-plays with a pretend stakeholder. A list made from tools alone misses these rounds.
- **Noticing that something is wrong is a test of its own.** 13 of 46 postings name reconciling numbers or discrepancies. A recruiting firm built its 2026 guides for BI analysts and Tableau developers around that exercise. One manager plants broken joins in the homework to see who notices.
- **Take-homes are graded on judgment.** Of ten published grading guides, all ten score how you explain your work, nine the data model or what one row means, and eight tests or data checks.
- **Hard algorithm rounds look uncommon.** No employer page we read describes one. Short, easy Python tasks do come up, and one candidate met a hard one.
- **There is no shared rule on AI tools.** Some employers forbid them live and allow them for take-homes. Some now expect them. Near Washington, the five employers whose rule we found all rule out or advise against AI help during the interview. Ask before each round.
- **On the site:** the role `bi-ae`, and the [interview guide](../site/interview.html) with `?guide=bi`.

## How this was researched

1. **A first round the same day** read official documentation, job postings, employers' interview pages, and take-homes that employers have published. It left the talking rounds thin.
2. **A second research run** looked for real experiences and similar roles. It opened 27 sources and took 115 statements from them. The 25 most important went to a vote by checkers who tried to prove them wrong: 24 held, none was rejected, and one could not be checked. None of the 24 comes from a candidate's own report, so what candidates say below is reported, not confirmed. The findings, with their votes: [research-run.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/research-run.md).
3. **46 US job postings, read and counted.** 21 analytics engineer titles and 25 BI titles from 36 employers. One row per posting: [postings.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/postings.tsv). [count.py](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/count.py) makes every number in the table below.
4. **26 candidate reports, six interviews with hiring managers, and five people who describe how they prepared.** One row each, with how it was read: [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/accounts.tsv).
5. **Employers' own pages:** interview stages or AI rules from Monzo, GitLab, Amazon, incident.io, Capital One, Recidiviz, Elastic, Hilton, Datadog and Anthropic. For the area around Washington: Booz Allen, Deloitte, Navy Federal, Peraton, BAE Systems and ICF.
6. **18 take-homes that employers published themselves:** 17 for analytics engineers and similar data roles, and one for a BI analyst. Ten of the 17 say how they grade. This note and the site describe the formats and the grading. They do not name the take-homes or link to them, because some may still be in use.

**How far to trust it.** 46 postings is a small sample, four of them come from one consultancy, and a posting shows what an employer wants, not what it asks. The six manager interviews are on one coach's blog. 15 of the 26 candidate reports were seen only as search summaries, because the site refuses automated readers. The other 11 were read by the research run's page reader. Vendor counts come from companies that sell interview tools.

**Left alone.** No leaked questions were looked for or used. Every question on the site is new. Reddit could not be searched or opened.

## What the postings name

| Skill | All 46 | Analytics engineer, 21 | BI, 25 |
|---|---|---|---|
| SQL | 93% | 90% | 96% |
| Stakeholders | 78% | 67% | 88% |
| Data modeling | 76% | 86% | 68% |
| Dashboards | 72% | 52% | 88% |
| Data quality | 67% | 67% | 68% |
| Python | 63% | 81% | 48% |
| Power BI | 54% | 33% | 72% |
| Metric definitions or a semantic layer | 48% | 38% | 56% |
| dbt | 43% | 76% | 16% |
| Tableau | 43% | 43% | 44% |
| Snowflake | 43% | 71% | 20% |
| Faster queries, models or reports | 43% | 33% | 52% |
| Git | 41% | 43% | 40% |
| Looker | 33% | 33% | 32% |
| DAX | 30% | 10% | 48% |
| Star schema or Kimball | 30% | 24% | 36% |
| Statistics or experiments | 28% | 38% | 20% |
| Reconciling numbers | 28% | 19% | 36% |
| Finance teams or data | 24% | 33% | 16% |
| AI tools in the work | 22% | 33% | 12% |
| Airflow, Dagster or Prefect | 20% | 43% | 0% |
| Power Query | 20% | 0% | 36% |
| Data that AI tools can query | 15% | 33% | 0% |
| Subscription or customer-value metrics | 13% | 19% | 8% |
| Row-level security | 11% | 0% | 20% |

Larger counts by others agree on the order for SQL and dbt: in 1,061 analytics engineer ads, SQL is in 91% and dbt in 70% ([Skillenai][skill-ae]). They disagree on whether Tableau or Power BI leads for analysts ([InterviewStack][istack], [RealAnalystJobs][raj]).

## The rounds

**What employers describe**

| Employer | Steps |
|---|---|
| [Monzo][monzo], analytics engineer | Recruiter call, 45 minutes on one or two of your projects, take-home, one-hour case study, one-hour behavioral |
| [GitLab][gitlab], analytics engineer (same steps since at least March 2023) | Recruiter, data manager or director, take-home, data team, business partners |
| [Amazon][amazon], BI engineer | Online assessment (two SQL parts and a work styles part), one or two phone screens of an hour, five interviews of 55 minutes |
| [incident.io][incident], data (2022, older) | Call, one-hour talk about past work, take-home, skills interview (the take-home and a made-up case), culture interview |
| Capital One, business analyst ([steps][capone] and [advice][capone-ba], both written for students) | For some positions an online test of about an hour, a mini-case of about 30 minutes, then a day of interviews: two or three more cases, a product strategy talk, and one or two job fit interviews |
| [Recidiviz][recidiviz], any role | 30-minute intro, a technical interview or a take-home, then three or four video interviews |
| [Elastic][elastic], most roles | Recruiter, several interviews, possibly a panel presentation |
| [Booz Allen][bah], any role | A recruiter may contact you, a skills-based technical test for some roles, then technical screens plus individual or panel interviews |
| [Deloitte US][dt], any role | Two to three rounds: behavioral, technical and case-based, depending on the role |
| [Navy Federal][nf], any role | A test only if the posting says so, maybe a talk with a recruiter, then a panel that the hiring team picks |
| [Peraton][per], experienced hires | A first screening with the hiring team, then more interviews with the same team |

**What candidates add** (each one is a single anonymous person): the talking rounds often decide. One Capital One candidate says that the final business case was the round they failed, not SQL. An Amazon candidate felt that the manager and the senior interviewer from another team counted most. A Coinbase candidate describes a first screen run by AI, tests of culture and reasoning, and a presentation at the end. The addresses are in [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/accounts.tsv).

**Near Washington.** We found eleven short reports about government contractors: four from Booz Allen ([data scientist][cbah], [research data scientist][crds]), three from Guidehouse ([data analyst][cgda], [analyst][cgan], [data scientist][cgds]), two from Deloitte's [government practice][cdgps], and one each from [SAIC][csaic] and [CACI][ccaci]. Where they give a number, there were one to three talks. Six were about the person's own resume or past work. Both at Deloitte had a case, one at Guidehouse asked about Excel and Power BI, and one there in 2022 had a live Python round. At [MITRE in McLean][cmit], several people describe a technical talk to a panel, often 20 minutes long and on a topic they could choose. We read all of these only as search summaries, so they are hints, and they are not among the 26 reports counted above.

AI help during the interview: Booz Allen prohibits it unless it gave permission ([posting][jbah]), and so does [Deloitte][dai], for assessments too. [BAE Systems][bae] and ICF ([posting][jicf]) prohibit it. [Navy Federal][ng] asks candidates to avoid it.

**What hiring managers say they look for** (six interviews on one coach's blog, 2026):

- Ask what the question means before you write code. One manager turns down people who start typing at once, and plants a test that fails to see who reads the tests.
- Notice what is wrong. The homework for analysts at one company has faults in it on purpose.
- Be honest about what went badly, and say what you changed.
- Use AI openly, and be able to defend every choice. Three managers warn against hiding it. One would still give you a coding task without it.
- Use a simple loop when a simple loop is enough. In more than 35 interviews with a basic Python task, 29 people went straight to pandas and got stuck.

## How take-homes are graded

Counted from the ten published grading guides:

- 10 of 10 score how you explain or document the work.
- 9 of 10 score the data model, or what one row means.
- 8 of 10 score tests or data checks.
- The costliest mistake is a number that looks fine and is wrong. Two guides say so in their own words: a green test run does not help if the total is off, and work that names its own gaps beats work that hides them.
- Of all 17 take-homes, nine give a time in hours. The range is 1 to 6, and the middle upper limit is 3.

## How six people prepared

Five wrote about it themselves, and one left a candidate report. Five of the six report an offer, and none of them can prove that their way of studying caused it. Three put SQL practice first, two of them under time pressure, and the same three gave experiments, metrics or cases their own time. Two say the weak spot was how they answered, not how much they knew: one rebuilt the weak answers, and one practiced explaining out loud. One was allowed to use an AI assistant in the live round, wrote the SQL without it, and used it openly for Python syntax.

## What was missing on the site, and where it is now

| Gap | Now on the site |
|---|---|
| dbt, star schemas and history were one page for data engineers | Topics `dbt` and `modeling`, with more questions, terms and cases tagged for this role |
| Two numbers that disagree | New topic `reconcile`, with cases that end in an amount for every cause |
| Metric definitions, and numbers you cannot add up | New topic `metrics` |
| Critiquing a dashboard | New topic `dashboards` |
| Take-homes, walkthroughs, live rounds and AI rules | New topic `birounds` |
| Subscription and finance metrics | New topic `saas` |
| Looker | New topic `looker` |
| Data for AI tools, and checking AI-written SQL | New topic `aidata` |
| Model answers in depth | Interview guide `?guide=bi`: 25 topics, each with a spoken answer, the working detail and a deeper level |

## How it was checked

- **Four reviewers.** Four AI reviewers who had not written the material each took one part and tried to prove it wrong, against the cited pages and by running the code. They came back with 81 points. 11 statements were plainly wrong. The others were misleading, out of date, unclear, or had a source that did not carry the sentence. Each point was checked again before the text changed, and all are corrected: [fact-check.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/bi-ae-interviews-2026-12-22/fact-check.md).
- **A blind quiz.** One of them answered all 105 quiz questions without the key, and all 105 answers matched. Eight questions were reworded, because the setup was unclear or a second option could be defended.
- **Options of similar length.** In 45 of the 122 older quiz questions that this role shows, and in 4 older cases, the right option was clearly the longest, so the length gave it away. They have new options. A fifth reviewer answered the 45 questions without the key, and all 45 answers matched. The same review found ten wordings that were wrong or open to a second reading. They are corrected.
- **Runs.** The SQL, the Python and the dbt examples were run. DAX, Tableau, Looker, Snowflake, BigQuery and Airflow were compared with their documentation, and nobody ran them.

## What stays unknown

- How live SQL rounds run in detail. Amazon gives a length (60 minutes) and tells candidates to expect a live code link. No employer page says how many SQL questions there are.
- Whether BI titles get take-homes as often as analytics engineers do. We found one take-home, one online assessment and one timed task.
- How often "critique this dashboard" is asked. Only two reports mention something like it, and one has no date.
- Whether a way of studying works.
- What government contractors ask people with these titles. Four employers publish their steps. Of the eleven short reports, two are for a data analyst and none is for a BI title, and nobody describes the SQL or BI questions.
- Whether published take-homes match what those employers send today. Nine of the 17 are from before 2026.

## Added 2026-12-24

One line in `bi#quality` names the topic on data contracts, as `64-check-developer-data.md` asks (number 15).

[skill-ae]: https://skillenai.com/data/role/analytics-engineer
[istack]: https://interviewstack.io/blog/business-intelligence-analyst-skills-companies-want-2026
[raj]: https://realanalystjobs.com/research/power-bi-vs-tableau-job-postings-2026
[monzo]: https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
[gitlab]: https://handbook.gitlab.com/job-description-library/marketing/enterprise-data/analytics-engineer/
[amazon]: https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
[incident]: https://incident.io/blog/our-data-interview-process
[capone]: https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
[capone-ba]: https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev
[recidiviz]: https://www.recidiviz.org/careers
[elastic]: https://www.elastic.co/careers/how-we-hire
[bah]: https://www.boozallen.com/careers/candidate-resources.html
[dt]: https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips.html
[nf]: https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs
[ng]: https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance
[per]: https://www.careers.peraton.com/experienced-professionals
[bae]: https://jobs.baesystems.com/global/en/faq
[dai]: https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/using-ai-tools-in-recruitment-process.html
[jbah]: https://www.dice.com/job-detail/b9bc83fd-db35-4d3b-8bdc-6ff1789434f9
[jicf]: https://builtin.com/job/senior-data-analyst-databricks-remote-usa/9847035
[cbah]: https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Data-Scientist-Interview-Questions-EI_IE2735.0,19_KO20,34.htm
[crds]: https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Research-Data-Scientist-Interview-Questions-EI_IE2735.0,19_KO20,43.htm
[csaic]: https://www.glassdoor.com/Interview/SAIC-Analyst-Interview-Questions-EI_IE41130.0,4_KO5,12.htm
[ccaci]: https://www.glassdoor.com/Interview/CACI-International-Interview-Questions-E1201_P2.htm
[cdgps]: https://www.glassdoor.com/Interview/Deloitte-GPS-Analyst-Interview-Questions-EI_IE2763.0,8_KO9,20.htm
[cgda]: https://www.glassdoor.ie/Interview/Guidehouse-Data-Analyst-Interview-Questions-EI_IE2188107.0,10_KO11,23.htm
[cgan]: https://www.glassdoor.com/Interview/Guidehouse-Analyst-Interview-Questions-EI_IE2188107.0,10_KO11,18.htm
[cgds]: https://www.glassdoor.com/Interview/Guidehouse-Data-Scientist-Interview-Questions-EI_IE2188107.0,10_KO11,25.htm
[cmit]: https://www.glassdoor.com/Interview/MITRE-McLean-Interview-Questions-EI_IE3976.0,5_IL.6,12_IC1158535.htm
