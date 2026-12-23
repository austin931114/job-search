# RVO Health, Data Analyst for Optum Perks (tracker #50): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/rvo-health-data-analyst.md`.

Inputs read: evaluation report `career-data/reports/050-rvo-health-2026-12-18.md` (it archives the full posting), the saved posting `career-data/jds/050-2026-12-18_rvo-health_data-analyst.md`, `site/data/guide/analyst.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-analyst.md`.

Method limits, read these first:
- Glassdoor answers automated reads with HTTP 403, and Dataford answered with HTTP 429, so both were read as search-result extracts only.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "RVO Health 面经", "RVO Health 面试") could be searched. Those count as zero, which means "not searched", not "nothing exists".
- RVO Health's press page shows no dates, so several release dates below come from third-party pages and are marked.

Card facts from the tracker and report: tracker #50, score 3.5/5, status Applied (2026-12-18), legitimacy High Confidence, URL https://job-boards.greenhouse.io/rvohealth/jobs/4765429005 (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md)).

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
One analyst report from April 2026 gives the best picture: recruiter call, hiring manager, team interview, a technical interview of "average" difficulty, then an executive interview, about 5 rounds. Another report (a marketing role) says about 4 rounds over more than a month. The application asks whether you can interview in person in Charlotte, NC, so one round may be on site.

### Cited Findings
- April 2026, an analyst role, offer accepted: recruiter phone call, hiring manager interview, team interview, technical interview of "average" difficulty, then executive interview [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm), search extract).
- A marketing role: about 4 rounds, which the candidate found a little long; the whole process took over a month [candidate reports only] (year not visible; [Glassdoor RVO Health interviews](https://www.glassdoor.com/Interview/RVO-Health-Interview-Questions-E7975232.htm), search extract).
- Dataford, an aggregator, rates RVO Health interviews 5.1 out of 10 for difficulty from 40 interview reports; its Marketing Analytics Specialist guide says about four rounds with people "from direct managers to cross-functional partners" and that the process is "designed to see how you think" (as of 2026; [Dataford RVO Health](https://dataford.io/interview-guides/rvo-health); [Dataford Marketing Analytics Specialist](https://dataford.io/interview-guides/rvo-health/marketing-analytics-specialist), search extracts; pages returned 429). This is a third-party summary, not individual reports.
- The application asks: "This role may involve an in-person interview process. Are you comfortable coming onsite to an office location (Charlotte, NC) to interview?" (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section A).
- The posting says the location is "Remote- US", carries the tags "#LI-Hybrid #LI-Remote", and says RVO "INTENDS TO FILL THIS POSITION BY FEBRUARY 18, 2027" (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005), archived in report 050).
- Same sector, not RVO (archetype only): a Ro data analyst candidate had a screen, then a technical round with several SQL questions and case questions [candidate reports only] (year not visible; [Glassdoor, Ro Health](https://www.glassdoor.co.uk/Interview/Ro-Health-Interview-E785590-RVW93846490.htm), search extract). A Health Catalyst candidate had SQL in every interview plus a SQL take-home [candidate reports only] (year not visible; [Glassdoor, Health Catalyst](https://www.glassdoor.com/Interview/Health-Catalyst-Interview-E746219-RVW21644156.htm), search extract).

### Inferences
- Plan for 4 to 5 rounds over 3 to 6 weeks: recruiter, hiring manager, team, technical (SQL and probably a case), executive. The February 18, 2027 fill date fits that pace.
- The technical round is most likely SQL plus a case on metrics or experiments, because the posting stresses both. A take-home: no reports either way.

### Gaps
- No report says what the technical round contained, its length, or its platform.
- The in-person Charlotte step is not described in any report.

## 2. What does each round test?

### Takeaway
The posting splits the job in two: building trusted reporting and models (SQL, dbt or a semantic layer, dashboards), and strategic analysis (decision engines, on-site tests and experiments, LTV, retention and churn). The candidate is strong on the first half and new to the second, which is where the hiring manager and executive rounds will push.

### Cited Findings
All from the posting (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005), archived in [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md)):
- "As a Data Analyst for Optum Perks, you won't be a ticket-taker"; the job "spans the entire analytical lifecycle": "single-source-of-truth reporting suites", automated workflows, "resilient data models (dbt/semantic layers)", and "designing and implementing decision engines, evaluating on-site testing and experiments, unpacking complex customer unit economics (like LTV, retention, and churn), and optimizing commercial growth strategies".
- "Sitting directly between technical engineering and executive business leadership, you will instrument tracking upstream, leverage AI tooling to accelerate delivery".
- Required: "2+ years of advanced proficiency in SQL"; "cleaning and shaping data with modeling tools (e.g. SQL, DBT, LookML)"; "data visualization tools (e.g., Tableau, Looker, Power BI)"; a cloud warehouse "(e.g. Big Query, Snowflake, Redshift)"; a quantitative bachelor's degree; communication.
- Preferred: Python or R for statistics and automation; dbt, LookML or modular SQL; "Strong statistical analysis skills"; comfort with ambiguity; AI coding assistants "without compromising accuracy or code quality".
- The evaluation report flags experiments, decision engines and unit economics as the main gap ("high, Missing") and dbt and LookML as partial (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section B).

### Inferences
- Recruiter: pay inside $70,000 to $95,000, remote versus hybrid, the Charlotte trip, start date.
- Hiring manager: one project end to end (requirements, milestones, result), and how you would set up retention and LTV for Optum Perks.
- Team: how you work with engineers on tracking, and how you keep one source of truth.
- Technical: SQL (cohorts, windows, ratios) and an experiment read-out; possibly dbt-style modeling talk.
- Executive: turning a finding into a business recommendation in plain words.

### Gaps
- No source says which warehouse or BI tool the Optum Perks team uses; the posting lists examples only.

## 3. Reported questions and follow-up depth

### Takeaway
No RVO Health report names a question or a follow-up. Everything below is built from the posting and labeled. Prepare the follow-up chains, because the April 2026 report shows five separate conversations, each a chance to go deeper.

### Cited Findings
- The April 2026 analyst report rates the technical interview "average" but the extract shows no questions [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)).
- The marketing-role report says the interview questions were not shown [candidate reports only] (year not visible; [Glassdoor RVO Health interviews](https://www.glassdoor.com/Interview/RVO-Health-Interview-Questions-E7975232.htm)).

### Inferences
Likely questions with follow-ups [inferred from JD]:
1. "Write SQL for monthly cohort retention of Optum Perks users." Follow-ups: what counts as retained for a free discount card (a second fill, a return visit, a login); how you handle users with no account; how you remove duplicates; how you check the cohort sizes add up to the total.
2. "How would you estimate LTV for a user?" Follow-ups: revenue per fill (the card is paid for by a pharmacy fee, see section 5); expected fills over a period; churn definition; cohorts; the uncertainty range you would show.
3. "We tested a new coupon page. Here are the results. Ship it?" Follow-ups: primary metric (claims per visitor); sample size and test length; guardrail metrics; novelty effect; uneven group sizes; looking at results too early.
4. "What is a decision engine, and how would you check one works?" Follow-ups: rules versus a model; a holdout group; which metric proves value.
5. "Two dashboards disagree on monthly users. What do you do?" Follow-ups: definitions, time zones, filters, the source table, documenting the winner in the semantic layer.
6. "Engineering is adding a feature. What tracking do you ask for?" Follow-ups: event names and properties, who owns the spec, how you test the events before launch.
7. Executive: "Prescription savings per user fell last month. Why?" Follow-ups: mix of drugs and pharmacies, seasonality, a tracking break, and what you would recommend.

### Gaps
- Follow-up depth for any RVO round is not reported in any source read.

## 4. What are RVO Health's stated values, and what does the behavioral round look for?

### Takeaway
RVO Health publishes five values: "Ask why first.", "Pave new roads.", "No one's an island.", "Act with conviction." and "Tend the soil." The posting adds its own picture of a good analyst: entrepreneurial, autonomous, not a ticket-taker. Prepare a story for each value, with the hiring manager and executive rounds as the likely place they come up.

### Cited Findings
- Values as named on RVO Health's company page, with its short definitions: "Ask why first." (question direction and ask hard questions, with confidence of being heard); "Pave new roads." (set bold expectations and cut new paths through the unknown); "No one's an island." (value team effort and diverse views, communicate directly and respectfully); "Act with conviction." (make bold bets, act decisively, share candid feedback); "Tend the soil." (grow people through personal and professional development and authenticity) (as of 2026-12-23; [RVO Health company page](https://www.rvohealth.com/company)).
- Posting: "We believe the best analysts are entrepreneurial: you are given the strategic opportunity (the 'what') and empowered with the autonomy to design, build, and execute the solution (the 'how')" (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005)).
- The April 2026 report includes an executive interview [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)).

### Inferences
Story to value map (the candidate picks the stories; the evaluation report's section F lists candidates):
- "Ask why first.": a time you questioned a request, or an output, before building on it or trusting it.
- "Pave new roads.": a time you built something with no spec or precedent.
- "No one's an island.": a time you worked with engineers upstream to get the data you needed.
- "Act with conviction.": a recommendation made with incomplete data, and a time you gave candid feedback.
- "Tend the soil.": a time you helped someone grow, or taught yourself a new tool such as dbt.

### Gaps
- No report describes RVO's behavioral questions.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
RVO Health is a joint venture of Red Ventures and UnitedHealth Group's Optum, formed in 2022, that runs consumer health brands (Healthline Media, Healthgrades, Optum Perks and others). In 2025 and 2026 it pushed into services for drug makers (a Digital Health Services division in August 2025, then Fullspan Health and its Healthline AI agent in June 2026) and bought Vincere Health. No news article reports layoffs, but employee reviews describe repeated cuts, and headcount estimates fell about 11%. The job sits with Optum Perks, the prescription discount card.

### Cited Findings
- Formation: UnitedHealth Group combined some Optum Health assets with Red Ventures' health portfolio to create RVO Health in July 2022 (older source, 2022, still true as history; [Axios Pro](https://www.axios.com/pro/health-tech-deals/2022/07/11/uhg-optum-red-ventures-rvo-joint-venture-healthline-healthgrades)). UnitedHealth Group said it would consolidate RVO Health in its financial statements (older source, 2022; [Becker's](https://www.beckershospitalreview.com/disruptors/optum-s-new-joint-venture-includes-healthgrades), search extract). The posting still calls it "a joint venture between Red Ventures and UnitedHealth Group's Optum" (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005)).
- Brands: Healthline Media (Healthline, Medical News Today, Psych Central, Greatist, Bezzy), Healthgrades, Optum Perks (prescription savings and virtual care for over 45 health needs), Wellos (weight health services), virtual coaching for weight loss, quitting smoking and wellbeing (as of 2026-12-23; [RVO Health company page](https://www.rvohealth.com/company)). The posting adds Fullspan Health and says RVO is "the #1 source for doctor search in the U.S." (as of 2026-12-18; posting).
- Audience: "over 40 million people every month" (posting and company page, as of 2026-12-23) versus "nearly 100MM people a month" in the undated Vincere release ([RVO Health press](https://rvohealth.com/press/rvo-health-acquires-vincere-health)). The figures conflict; the posting's number is the safer one to quote.
- August 7, 2025: RVO launched a Digital Health Services division to serve drug makers and other health organizations with direct-to-consumer tools (as of 2025-08-07; [RVO Health press](https://www.rvohealth.com/press/new-dtc-division), search extract).
- Fullspan Health: launched by RVO to offer direct-to-patient and patient services to life sciences companies (date not on the page; [PR Newswire](https://www.prnewswire.com/news-releases/rvo-health-launches-fullspan-health-to-power-patient-healthcare-solutions-for-life-sciences-302576942.html), search extract). The FULLSPAN trademark was filed October 9, 2025 ([Markinton trademark record](https://markinton.com/trademark/fullspan-99434687), search extract), and a jobs site dates the launch October 7, 2025 ([Simplify](https://simplify.jobs/c/RVO-Health), third party).
- October 21, 2025: Ada Health and Fullspan Health announced a partnership that adds Ada's clinical AI (as of 2025-10-21; [Ada Health](https://about.ada.com/?p=13649), search extract).
- June 4, 2026: Fullspan Health launched Healthline AI, a health-specific AI agent (as of 2026-06-04; [PR Newswire](https://www.prnewswire.com/news-releases/fullspan-health-launches-healthline-ai-a-health-specific-agent-for-trusted-answers-that-lead-to-action-302791774.html); [TMCnet](https://www.tmcnet.com/usubmit/2026/06/04/10394836.htm); [Fierce Healthcare headline](https://www.fiercehealthcare.com/ai-and-machine-learning/fullspan-health-debuts-healthline-ai-companion-users-find-verified-health), search extracts). Later in 2026 Fullspan announced an AI search visibility product for drug marketers and 2027 marketing solutions (as of 2026; [MarTech Edge](https://martechedge.com/news/fullspan-health-expands-healthcare-marketing-platform-for-2027), search extract).
- Vincere Health acquisition: a start-up with an engagement engine, an AI messaging tool for smoking and vaping cessation, and a financial-incentive engine, bought to reach people who "could most benefit from RVOH's core weight health and tobacco cessation programming" (release undated; [RVO Health press](https://rvohealth.com/press/rvo-health-acquires-vincere-health)); a jobs site dates it to 2026 ([Simplify](https://simplify.jobs/c/RVO-Health), third party).
- Layoffs and size: no news article on 2025 or 2026 RVO layoffs was found (as of 2026-12-23; searches in this session and [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section D). Employee reviews from September 2025 describe "hushed" layoffs, and 2026 reviews say quarterly layoffs are routine [employee reviews only] (as of 2026; [Glassdoor employee review](https://www.glassdoor.de/Bewertungen/Bewertungen-RVO-Health-E7975232-RVW100235093.htm), search extract). Revelio estimates 928 staff in 2025, down 10.8% from 2024 ([Revelio Labs](https://www.reveliolabs.com/companies/rvo-health/employees), search extract); Simplify cites 873 by March 2026 ([Simplify](https://simplify.jobs/c/RVO-Health)); Built In lists 1,689 ([Built In](https://builtin.com/company/rvo-health/faq/stability-growth)). The headcount figures conflict.
- How Optum Perks earns money: the card is free to users; "every time someone uses a discount card, the pharmacy pays the company" that negotiated the discount (as of 2026; [Optum Perks blog](https://perks.optum.com/blog/drug/discount-card-pharmacy), search extract), and Optum Perks uses the negotiating power of Optum Rx, a pharmacy benefit manager (as of 2026; [Optum Perks help](https://perks.optum.com/help/how-to-use), search extract).
- The team: "an embedded analytical partner driving end-to-end strategic problem-solving within a high-growth, fast-evolving business unit", "surrounded by a high-performing team of data practitioners and cross-functional leaders" (as of 2026-12-18; posting). RVO posts other analyst jobs by business unit, such as a People Analytics data analyst ([Wellfound](https://wellfound.com/jobs/5285580-data-analyst-people-analytics)) and a Senior Data Analyst for Weight and Wellness ([Built In](https://builtin.com/job/senior-data-analyst-weight-wellness/7748641)) (as of 2026; search extracts).
- RVO Health is based in Charlotte, North Carolina (as of 2026; [RVO Health press](https://www.rvohealth.com/press/new-dtc-division), search extract).

### Inferences
- Analysts sit inside business units (Optum Perks, Weight and Wellness, People), so the hiring manager is probably an analytics lead for Optum Perks, and the executive is probably the business unit leader.
- Revenue per user at Optum Perks comes from pharmacy-paid fees per fill, so LTV is about repeat fills, not subscriptions.
- The move into pharma services and AI agents means more event data and experiments, which matches the posting's "instrument tracking upstream" line.

### Gaps
- No source names RVO Health's current CEO; the press page names no CEO.
- No source describes the Optum Perks data stack.

## 6. Five questions to ask the interviewer

### Takeaway
Ask about the first decisions you would own, the retention and LTV definitions, the stack, how experiments run, and the Charlotte step.

### Cited Findings
These rest on the posting's two halves of the job, its tool list and its "decision engines" line, the Optum Perks fee model, and the Charlotte question on the form (all cited above).

### Inferences
1. "Which decisions would this analyst own first at Optum Perks: offer or pricing logic, on-site tests, or retention?"
2. "How are retention, churn and LTV defined for a free card user who may fill once a year, and who agreed those definitions?"
3. "What is the stack (warehouse, dbt, LookML or another semantic layer), and who owns the models?"
4. "How do experiments run here: the tool, the usual sample sizes, the guardrail metrics, and who reviews the read-out?"
5. "Is the in-person interview in Charlotte required, is travel covered, and what does the hybrid tag mean for this remote role?"

### Gaps
- None beyond those above.

## 7. Which site topics should be studied, and what is missing?

### Takeaway
Study SQL, statistics and experiments, metric definitions (LTV, retention, churn), data modeling and dbt first. The site has nothing on pharmacy discount card economics, health content or marketing analytics, or product event tracking.

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 in this session): "attribution" 0 hits; "SEO" 0; "event tracking" 0; "prescription" 0; "Healthline" 0; "consumer health" 0; "LTV" 33; "churn" 100; "cohort" 33; "sample size" 7; "power analysis" 1; "LookML" 70; "dbt" over 1,000.
- The site's analyst guide already cites the RVO posting for experiments and lists the April 2026 report (as of 2026-12-23; `site/data/guide/analyst.js`).

### Inferences
Ordered by importance:
- More important: `sql`; `stats` (experiments, sample size, guardrails); `metrics` (LTV, retention, churn, cohorts); `model`; `dbt` (single source of truth, tests); `bizcase` (why did this number move); `rounds-analyst`; `recruiter`; `why`; `project`; `stories`.
- Less important: `looker` (LookML is named); `warehouse` (BigQuery, Snowflake or Redshift); `dash`; `quality`; `reconcile`; `code-data` (Python or R is preferred); `aidata` and `ai-tools` (AI assistants with validation are preferred); `explain` and `leader` (executive round); `takehome` (no reports either way); `excel`; `questions`; `offer` (the pay answer).
- Can skip: none with evidence.
- Not on the site yet: pharmacy discount card economics (who pays, per-fill fees, the PBM link); health content and marketing analytics (search traffic, attribution, conversion to a coupon or a claim); product event tracking and instrumentation; decision engines (rules or models that pick an offer) and holdout tests; privacy rules for consumer health data in marketing.

### Gaps
- None beyond the missing topics.

## 8. Risks for this candidate

### Takeaway
No hard blocker. The risks are pay, a possible trip to Charlotte, the experiments and unit economics gap, and an employer with signs of repeated cuts.

### Cited Findings
- Pay is "Starting Salary: $70,000 - $95,000", so the top is under the owner's $100,000 target and the low end is under the $80,000 floor (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section D).
- The form asks about an in-person interview in Charlotte, NC (as of 2026-12-18; report 050).
- Experiments, decision engines, LTV, retention and churn are missing from the CV; dbt and LookML are partial (as of 2026-12-18; report 050, section B).
- An executive interview is part of the reported process [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)).
- Employee reviews describe repeated layoffs [employee reviews only], and headcount estimates fell about 11% (as of 2026; sources in section 5).
- No citizenship or clearance wording; the posting says only "We do not provide visa sponsorship for this role at this time", which does not affect a green card holder (as of 2026-12-18; report 050).

### Inferences
- No timed algorithm test is reported; the one technical round was called "average". No reports either way on a live coding format.

### Gaps
- Whether the Charlotte visit is required and paid.

## Coverage

- Candidate reports counted: Glassdoor 2 interview reports (1 from April 2026, 1 undated), read as search extracts; Glassdoor employee reviews 2 or more (September 2025 and 2026); Dataford 1 aggregate page (40 reports summarized, not counted individually); same-sector archetype reports 2 (Ro, Health Catalyst; undated). Blind 0, Reddit 0, Indeed 0, 1point3acres 0 (not searched: the web search budget ran out). From 2025 or 2026: 1 interview report and the employee reviews.
- Employer pages: 4 (the posting, the company page, the Vincere release, the August 2025 division release), plus 2 Optum Perks help and blog pages.
- News and other sources: 7 (Axios 2022, Becker's 2022, PR Newswire x2, TMCnet, Fierce Healthcare headline, Ada Health), plus MarTech Edge and third-party data pages (Revelio, Simplify, Built In, Markinton) used only where marked.
- Where intel is sparse: the technical round's content and platform, follow-up depth, the Charlotte step, the Optum Perks stack, and the current CEO.
- Disagreement with the study site: none. The site's RVO row (April 2026 account with five steps; the Charlotte question; the posting's asks) matches the sources. Writers can add that a second report describes about 4 rounds over more than a month, and that Dataford rates difficulty 5.1 of 10 from 40 reports.
- Missing site topics: pharmacy discount card economics; health content and marketing analytics; product event tracking; decision engines and holdout tests; consumer health data privacy in marketing.
- Topics marked skippable: none.
