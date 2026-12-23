# RVO Health, Data Analyst for Optum Perks (tracker #50): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/rvo-health-data-analyst.md`.

Inputs read: evaluation report `career-data/reports/050-rvo-health-2026-12-18.md` (it archives the full posting), the saved posting `career-data/jds/050-2026-12-18_rvo-health_data-analyst.md`, `site/data/guide/analyst.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-analyst.md`.

Method limits, read these first:
- Glassdoor answers automated reads with HTTP 403, and Dataford answered with HTTP 429, so both were read as search-result summaries only.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "RVO Health 面经", "RVO Health 面试") could be searched. Those count as zero, which means "not searched", not "nothing exists".
- RVO Health's press pages show no dates, so several release dates below come from third-party pages and are marked.
- Quotes are kept to one short phrase per source; everything else is paraphrased.

Card facts: tracker #50, score 3.5/5, status Applied (2026-12-18), legitimacy High Confidence, URL https://job-boards.greenhouse.io/rvohealth/jobs/4765429005 (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md)). Suggested study sheet: `site/prepare.html?job=data-analyst`.

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
One analyst report from April 2026 gives the best picture: recruiter call, hiring manager, team interview, a technical interview of average difficulty, then an executive interview, about 5 rounds. Another report (a marketing role) says about 4 rounds over more than a month. The application asks whether you can interview in person in Charlotte, NC, so one round may be on site.

### Cited Findings
- April 2026, an analyst role, offer accepted: recruiter phone call, hiring manager interview, team interview, a technical interview the candidate rated "average", then an executive interview [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm), search summary).
- A marketing role: about 4 rounds, which the candidate found a little long; the whole process took over a month [candidate reports only] (as of 2026-06-02, the date a later search showed for review RVW104220754; [Glassdoor RVO Health interviews](https://www.glassdoor.com/Interview/RVO-Health-Interview-Questions-E7975232.htm), search summary).
- Dataford, an aggregator, rates RVO Health interviews 5.1 out of 10 for difficulty from 40 interview reports; its Marketing Analytics Specialist guide describes about four rounds with people from direct managers to partner teams, built to see how you think (as of 2026; [Dataford RVO Health](https://dataford.io/interview-guides/rvo-health); [Dataford Marketing Analytics Specialist](https://dataford.io/interview-guides/rvo-health/marketing-analytics-specialist), search summaries; the pages returned 429). This is a third-party summary, not individual reports.
- The application asks whether you are comfortable coming on site to an office in Charlotte, NC to interview, since the process may be in person (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section A).
- The posting lists the location as remote in the US, carries both hybrid and remote LinkedIn tags, and says RVO plans to fill the job by February 18, 2027 (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005), archived in report 050).
- Same sector, not RVO (shape only): a Ro data analyst candidate had a screen, then a technical round with several SQL questions and case questions [candidate reports only] (year not visible; [Glassdoor, Ro Health](https://www.glassdoor.co.uk/Interview/Ro-Health-Interview-E785590-RVW93846490.htm), search summary). A Health Catalyst candidate had SQL in every interview plus a SQL take-home [candidate reports only] (year not visible; [Glassdoor, Health Catalyst](https://www.glassdoor.com/Interview/Health-Catalyst-Interview-E746219-RVW21644156.htm), search summary).

### Inferences
- Plan for 4 to 5 rounds over 3 to 6 weeks: recruiter, hiring manager, team, technical (SQL and probably a case), executive. The February 18, 2027 fill date fits that pace.
- The technical round is most likely SQL plus a case on metrics or experiments, because the posting stresses both. A take-home: no reports either way.

### Gaps
- No report says what the technical round contained, how long it was, or which platform it used.
- No report describes the in-person Charlotte step.

## 2. What does each round test?

### Takeaway
The posting splits the job in two: building trusted reporting and models (SQL, dbt or a semantic layer, dashboards), and strategic analysis (decision engines, on-site tests and experiments, LTV, retention and churn). The candidate is strong on the first half and new to the second, which is where the hiring manager and executive rounds will push.

### Cited Findings
All from the posting, paraphrased (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005), archived in [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md)):
- The analyst for Optum Perks is told "you won't be a ticket-taker" and works across the whole cycle: single-source-of-truth reporting, automated workflows, sturdy data models in dbt or a semantic layer, and the design of decision engines, review of on-site tests and experiments, customer unit economics (LTV, retention, churn), and commercial growth strategy.
- The job sits between engineering and executive business leaders; it sets up tracking upstream and uses AI tools to deliver faster.
- Required: 2+ years of advanced SQL; cleaning and shaping data with modeling tools such as SQL, dbt or LookML; a visualization tool such as Tableau, Looker or Power BI; a cloud warehouse such as BigQuery, Snowflake or Redshift; a quantitative bachelor's degree; clear communication.
- Preferred: Python or R for statistics and automation; dbt, LookML or modular SQL; strong statistics; comfort with ambiguity; AI coding assistants used without losing accuracy or code quality.
- The evaluation report marks experiments, decision engines and unit economics as the main gap (high importance, missing) and dbt and LookML as partial (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section B).

### Inferences
- Recruiter: pay inside the posted range, remote versus hybrid, the Charlotte trip, start date.
- Hiring manager: one project end to end (needs, steps, result), and how you would set up retention and LTV for Optum Perks.
- Team: how you work with engineers on tracking, and how you keep one source of truth.
- Technical: SQL (cohorts, windows, ratios) and an experiment read-out; possibly dbt-style modeling talk.
- Executive: turning a finding into a business recommendation in plain words.

### Gaps
- No source says which warehouse or BI tool the Optum Perks team uses; the posting lists examples only.

## 3. Reported questions and follow-up depth

### Takeaway
No RVO Health report names a question or a follow-up. Everything below is built from the posting and labeled. Prepare the follow-up chains, because the April 2026 report shows five separate conversations, each a chance to go deeper.

### Cited Findings
- The April 2026 analyst report rates the technical interview average but the summary shows no questions [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)).
- The marketing-role report showed no interview questions [candidate reports only] (as of 2026-06-02; [Glassdoor RVO Health interviews](https://www.glassdoor.com/Interview/RVO-Health-Interview-Questions-E7975232.htm)).

### Inferences
Likely questions with follow-ups [inferred from JD]:
1. "Write SQL for monthly cohort retention of Optum Perks users." Follow-ups: what counts as retained for a free discount card (a second fill, a return visit, a login); how you handle users with no account; how you remove duplicates; how you check that the cohort sizes add up to the total.
2. "How would you estimate LTV for a user?" Follow-ups: revenue per fill (the card earns a pharmacy-paid fee, see section 5); expected fills over a period; the churn definition; cohorts; the range of uncertainty you would show.
3. "We tested a new coupon page. Here are the results. Ship it?" Follow-ups: the main metric (claims per visitor); sample size and test length; guardrail metrics; the novelty effect; uneven group sizes; looking at results too early.
4. "What is a decision engine, and how would you check that one works?" Follow-ups: rules versus a model; a holdout group; which metric proves value.
5. "Two dashboards disagree on monthly users. What do you do?" Follow-ups: definitions, time zones, filters, the source table, recording the winner in the semantic layer.
6. "Engineering is adding a feature. What tracking do you ask for?" Follow-ups: event names and properties, who owns the spec, how you test the events before launch.
7. Executive: "Prescription savings per user fell last month. Why?" Follow-ups: mix of drugs and pharmacies, season, a tracking break, and what you would recommend.

### Gaps
- Follow-up depth for any RVO round is not reported in any source read.

## 4. What are RVO Health's stated values, and what does the behavioral round look for?

### Takeaway
RVO Health publishes five values: "Ask why first.", "Pave new roads.", "No one's an island.", "Act with conviction." and "Tend the soil." The posting adds its own picture of a good analyst: entrepreneurial, independent, not a ticket-taker. Prepare a story for each value; the hiring manager and executive rounds are the likely place they come up.

### Cited Findings
- Values as named on the company page, with its meanings paraphrased: "Ask why first." (question the direction and ask hard questions, confident of being heard); "Pave new roads." (set bold goals and find new paths through the unknown); "No one's an island." (value team effort and different views, and speak directly and with respect); "Act with conviction." (make bold bets, act decisively, give candid feedback); "Tend the soil." (help people grow, personally and professionally, and be authentic) (as of 2026-12-23; [RVO Health company page](https://www.rvohealth.com/company)).
- Posting: the best analysts are described as entrepreneurial: they are handed the business question and trusted to design and run the solution themselves (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005)).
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
RVO Health is a joint venture of Red Ventures and UnitedHealth Group's Optum, formed in 2022 and based in Charlotte, that runs consumer health brands (Healthline Media, Healthgrades, Optum Perks and others). In 2025 and 2026 it pushed into services for drug makers (a Digital Health Services division in August 2025, then Fullspan Health and its Healthline AI agent in June 2026) and bought Vincere Health. No news article reports layoffs, but employee reviews describe repeated cuts, and one headcount estimate fell about 11% in 2025. The job sits with Optum Perks, the prescription discount card.

### Cited Findings
- Formation: UnitedHealth Group combined some Optum Health assets with Red Ventures' health brands to create RVO Health in July 2022 (older source, 2022, still true as history; [Axios Pro](https://www.axios.com/pro/health-tech-deals/2022/07/11/uhg-optum-red-ventures-rvo-joint-venture-healthline-healthgrades)). UnitedHealth Group said it would consolidate RVO Health in its financial statements (older source, 2022; [Becker's](https://www.beckershospitalreview.com/disruptors/optum-s-new-joint-venture-includes-healthgrades), search summary). The posting still calls it a joint venture of Red Ventures and Optum (as of 2026-12-18; [RVO Health posting](https://job-boards.greenhouse.io/rvohealth/jobs/4765429005)). Based in Charlotte, North Carolina (as of 2026; [RVO Health press](https://www.rvohealth.com/press/new-dtc-division), search summary).
- Brands: Healthline Media (Healthline, Medical News Today, Psych Central, Greatist, Bezzy), Healthgrades, Optum Perks (prescription savings and virtual care for over 45 health needs), Wellos (weight health services), and virtual coaching for weight loss, quitting smoking and wellbeing (as of 2026-12-23; [RVO Health company page](https://www.rvohealth.com/company)). The posting adds Fullspan Health and calls RVO the top US source for doctor search (as of 2026-12-18; posting).
- Audience: over 40 million people a month (posting and company page, as of 2026-12-23) versus nearly 100 million a month in the undated Vincere release ([RVO Health press](https://rvohealth.com/press/rvo-health-acquires-vincere-health)). The figures conflict; the posting's number is the safer one to quote.
- August 7, 2025: RVO launched a Digital Health Services division that offers direct-to-consumer tools to drug makers and other health organizations (as of 2025-08-07; [RVO Health press](https://www.rvohealth.com/press/new-dtc-division), search summary).
- Fullspan Health: launched by RVO to offer direct-to-patient and patient services to life sciences companies (no date on the release; [PR Newswire](https://www.prnewswire.com/news-releases/rvo-health-launches-fullspan-health-to-power-patient-healthcare-solutions-for-life-sciences-302576942.html), search summary). The FULLSPAN trademark was filed October 9, 2025 ([Markinton trademark record](https://markinton.com/trademark/fullspan-99434687), search summary), and a jobs site dates the launch October 7, 2025 ([Simplify](https://simplify.jobs/c/RVO-Health), third party).
- October 21, 2025: Ada Health and Fullspan Health announced a partnership that adds Ada's clinical AI (as of 2025-10-21; [Ada Health](https://about.ada.com/?p=13649), search summary).
- June 4, 2026: Fullspan Health launched Healthline AI, a health-specific AI agent (as of 2026-06-04; [PR Newswire](https://www.prnewswire.com/news-releases/fullspan-health-launches-healthline-ai-a-health-specific-agent-for-trusted-answers-that-lead-to-action-302791774.html); [TMCnet](https://www.tmcnet.com/usubmit/2026/06/04/10394836.htm); [Fierce Healthcare headline](https://www.fiercehealthcare.com/ai-and-machine-learning/fullspan-health-debuts-healthline-ai-companion-users-find-verified-health), search summaries). Later in 2026 Fullspan announced AIQ, a product that shows drug marketers how visible they are in AI search, and its 2027 marketing solutions (as of 2026; [MarTech Edge](https://martechedge.com/news/fullspan-health-expands-healthcare-marketing-platform-for-2027), search summary).
- Vincere Health acquisition: a startup with an engagement engine, an AI messaging tool for quitting smoking and vaping, and a financial-incentive engine, bought to reach people who would gain most from RVO's weight health and tobacco programs (release undated; [RVO Health press](https://rvohealth.com/press/rvo-health-acquires-vincere-health)); a jobs site dates it to 2026 ([Simplify](https://simplify.jobs/c/RVO-Health), third party).
- Layoffs and size: no news article on 2025 or 2026 RVO layoffs was found (as of 2026-12-23; searches in this session and [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section D). In a search summary of Glassdoor employee reviews, a September 2025 review describes repeated, quiet layoffs, and 2026 reviews call quarterly layoffs routine [employee reviews only] (as of 2026; reviews in the results include [RVW100235093](https://www.glassdoor.de/Bewertungen/Bewertungen-RVO-Health-E7975232-RVW100235093.htm) and [RVW104648182](https://www.glassdoor.nl/Reviews/Werknemer-review-RVO-Health-E7975232-RVW104648182.htm), search summary). Revelio estimates 861 staff in June 2026, down from 955 in 2025 and 1,088 in 2024; the page's own percentages do not all match these counts (as of 2026-12-23; [Revelio Labs](https://www.reveliolabs.com/companies/rvo-health/employees), read 2026-12-23; an earlier search summary gave 928 for 2025); Simplify cites 873 by March 2026 ([Simplify](https://simplify.jobs/c/RVO-Health)); Built In lists 1,689 ([Built In](https://builtin.com/company/rvo-health/faq/stability-growth)). The headcount figures conflict.
- How Optum Perks earns money: the card is free to users; each time a discount card is used, the pharmacy pays the company that arranged the discount (as of 2026-12-23; [Optum Perks blog, how prescription discount cards work](https://perks.optum.com/blog/how-do-prescription-discount-cards-work); the earlier link, the discount-card-pharmacy post, does not say this), and Optum Perks uses the negotiating skills of Optum Rx, a pharmacy benefit manager (as of 2026-12-23; [Optum Perks help](https://perks.optum.com/help/how-to-use)). The discount-card-pharmacy post says about 18.6 million people have used the card, saving over $1.7 billion (as of 2026-12-23; [Optum Perks blog](https://perks.optum.com/blog/drug/discount-card-pharmacy)).
- The team: the analyst is an embedded partner inside a fast-growing business unit, working with other data staff and leaders from other functions (as of 2026-12-18; posting). RVO posts other analyst jobs by business unit, such as a People Analytics data analyst ([Wellfound](https://wellfound.com/jobs/5285580-data-analyst-people-analytics)) and a Senior Data Analyst for Weight and Wellness ([Built In](https://builtin.com/job/senior-data-analyst-weight-wellness/7748641)) (as of 2026; search summaries).

### Inferences
- Analysts sit inside business units (Optum Perks, Weight and Wellness, People), so the hiring manager is probably an analytics lead for Optum Perks, and the executive is probably the business unit leader.
- Revenue per user at Optum Perks comes from pharmacy-paid fees per fill, so LTV is about repeat fills, not subscriptions.
- The move into drug-maker services and AI agents means more event data and experiments, which matches the posting's line about setting up tracking upstream.

### Gaps
- No source names RVO Health's current CEO; the press pages read name none.
- No source describes the Optum Perks data stack.

## 6. Five questions to ask the interviewer

### Takeaway
Ask about the first decisions you would own, the retention and LTV definitions, the stack, how experiments run, and the Charlotte step.

### Cited Findings
These rest on the posting's two halves of the job, its tool list and its decision engine line, the Optum Perks fee model, and the Charlotte question on the form (all cited above).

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
- Less important: `looker` (LookML is named); `warehouse` (BigQuery, Snowflake or Redshift); `dash`; `quality`; `reconcile`; `code-data` (Python or R is preferred); `aidata` and `ai-tools` (AI assistants with checking are preferred); `explain` and `leader` (the executive round); `takehome` (no reports either way); `excel`; `questions`; `offer` (the pay answer).
- Can skip: none with evidence.
- Not on the site yet: pharmacy discount card economics (who pays, per-fill fees, the PBM link); health content and marketing analytics (search traffic, attribution, conversion to a coupon or a claim); product event tracking; decision engines (rules or models that pick an offer) and holdout tests; privacy rules for consumer health data in marketing.

### Gaps
- None beyond the missing topics.

## 8. Risks for this candidate

### Takeaway
No hard blocker. The risks are pay, a possible trip to Charlotte, the gap in experiments and unit economics, and an employer with signs of repeated cuts.

### Cited Findings
- Starting pay is $70,000 to $95,000, so the top is under the owner's $100,000 target and the low end is under the $80,000 floor (as of 2026-12-18; [report 050](../../career-data/reports/050-rvo-health-2026-12-18.md), section D).
- The form asks about an in-person interview in Charlotte, NC (as of 2026-12-18; report 050).
- Experiments, decision engines, LTV, retention and churn are missing from the CV; dbt and LookML are partial (as of 2026-12-18; report 050, section B).
- An executive interview is part of the reported process [candidate reports only] (as of 2026-04; [Glassdoor RVW103531738](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)).
- Employee reviews describe repeated layoffs [employee reviews only], and one headcount estimate fell about 11% in 2025 (as of 2026; sources in section 5).
- No citizenship or clearance wording; the posting only says RVO does not sponsor visas for this job (as of 2026-12-23; posting; report 050).

### Inferences
- No timed algorithm test is reported; the one technical round was called average. No reports either way on a live coding format.

### Gaps
- Whether the Charlotte visit is required and paid.

## Coverage

- Candidate reports counted: Glassdoor 2 interview reports (1 from April 2026, 1 undated), read as search summaries; Glassdoor employee reviews 2 or more (September 2025 and 2026), read as one search summary; Dataford 1 aggregate page (40 reports summarized, not counted one by one); same-sector shape reports 2 (Ro, Health Catalyst; undated). Blind 0, Reddit 0, Indeed 0, 1point3acres 0 (not searched: the web search budget ran out). From 2025 or 2026: 1 interview report plus the employee reviews.
- Employer pages: 4 (the posting, the company page, the Vincere release, the August 2025 division release), plus 2 Optum Perks help and blog pages.
- News and other sources: 7 (Axios 2022, Becker's 2022, PR Newswire x2, TMCnet, Fierce Healthcare headline, Ada Health), plus MarTech Edge and third-party data pages (Revelio, Simplify, Built In, Markinton) used only where marked.
- Where intel is sparse: the technical round's content and platform, follow-up depth, the Charlotte step, the Optum Perks stack, and the current CEO.
- Disagreement with the study site: none. The site's RVO row (the April 2026 account with five steps; the Charlotte question; the posting's asks) matches the sources. Writers can add that a second report describes about 4 rounds over more than a month, and that Dataford rates difficulty 5.1 of 10 from 40 reports.
- Missing site topics: pharmacy discount card economics; health content and marketing analytics; product event tracking; decision engines and holdout tests; consumer health data privacy in marketing.
- Topics marked skippable: none.
