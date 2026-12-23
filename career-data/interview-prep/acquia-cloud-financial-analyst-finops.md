# Interview Intel: Acquia, Cloud Financial Analyst (FinOps)

**URL:** https://job-boards.greenhouse.io/acquia/jobs/8488139
**Legitimacy:** High Confidence
**Report:** [148](../reports/148-acquia-2026-12-22.md)
**Tracker:** #148, score 3.5/5, status Applied, applied 2026-12-23 (as of 2026-12-23; [2] [16])
**Researched:** 2026-12-23
**Sources:** at least 11 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 1 other candidate report (a Comparably summary page), 10 employer pages, 4 news and other (at least 12 candidate reports in all, at least 1 of them from 2025 or 2026). Every candidate report was read as search summaries, because Glassdoor and Comparably refused automated reads; two Glassdoor searches on 2026-12-23 found about 9 reviews each, and they overlap; Blind, Reddit and LeetCode Discuss were not searched; none covers a finance role. Acquia's own page on its recruiting steps was read in full. Also 2 local files: the evaluation report and the tracker.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Acquia publishes its six recruiting steps, so the order is firm, but no candidate report covers a finance, FP&A or FinOps role, and the nearest reports are search summaries for customer-facing and engineering roles.

## The 15-minute version (More important)

- Acquia publishes its steps: recruiter conversations, a hiring manager meeting, role and culture meetings (a coding assessment, case studies or presentations, depending on the role), a final check-in with leadership, then the offer (undated page read 2026-12-23; [17]). For a finance role, expect the role step to be a case study or a presentation [inferred from source 17]. No candidate report covers a finance role; the nearest, for customer success in 2025, were behavioral and scenario based ([13]) [candidate reports only].
- What decides it: can you explain why the cloud bill moved and turn that into a recommendation. The posting names three tenets: diligence (accurate, on-time numbers traceable to one source of truth), curiosity (follow a cost through the architecture to its cause) and synthesis (a clear recommendation for executives) (as of 2026-12-21; [1]).
- The case to practice: the AWS bill rose 20 percent this month; find out why. Split the change by service, account, tag and usage type, find the part that moved, size it, and recommend one action, on one page that you could present [inferred from JD and source 17] ([1] [2]).
- The biggest gap: no GAAP accrual work (GAAP: the US accounting rules) or other finance work, and no CloudZero, Domo or AWS Cost Explorer (as of 2026-12-22; [2]). Honest answer: say so, explain an accrual in one sentence (book the cost in the month the usage happened, before the bill arrives), and lead with the cloud side you know: Azure architecture, Kubernetes autoscaling, and a 69 percent cut in uncached LLM prompt tokens ([2]).
- For "why us": Acquia launched Acquia AI in April 2026, so model and inference costs will likely join cost to serve, and its Cloud Next platform runs on Amazon EKS, where a shared cluster's cost has to be split across customers (as of 2026-04-28 and 2024-07-30; [4] [9]) [inferred from JD and source 4].

## Interview steps, in order (More important)

Typical: Acquia's page lists six steps: Apply; Recruiter Conversations; Hiring Manager Meeting; Role & Culture Meetings, which vary by role (its examples are a coding assessment, case studies or presentations); Final Check-In, described as leadership conversations; and the offer (undated page read 2026-12-23; [17]). It gives no round lengths, platforms or test names, and "Meetings" is plural, so the role step may hold several [inferred from source 17]. Reports for other roles add about 30 minutes a round and about 1 to 4 weeks from application to a decision (dated about 2018 to 2025; [13]). Comparably's undated figures: an average of 4 rounds, an answer within a week, medium difficulty for most respondents, an overall grade of B (76 out of 100), Finance respondents at 80 out of 100, and referrals as the most common way to a first interview ([12]). These figures rest on candidate reports only, and none describes a finance interview [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter conversations | About 30 minutes in other roles' reports; platform not reported | Recruiter or HR | Past experience; likely also why FinOps, the pay band and timing [inferred from JD] | [17] for the step; [13] other roles [candidate reports only] |
| 2 | Hiring manager meeting | About 30 minutes in other roles' reports; platform not reported | The Senior Director, FP&A, the manager named in the posting | Accruals, allocation, forecast, variance, one source of truth [inferred from JD] | [17] for the step; [1] for the manager; [13] [candidate reports only] |
| 3 | Role and culture meetings | Vary by role; Acquia's examples are a coding assessment, case studies or presentations; for finance, most likely a case or a presentation [inferred from source 17]; one candidate (role and date not shown) studied the company's documentation, then role played with five people | Peers or partners, perhaps the Financial Strategy Product Manager, Accounting or Engineering [inferred from JD] | A recommendation from cost data; scenarios such as a bill that moved [inferred from JD] | [17]; [13] [candidate reports only]; content [inferred from JD] |
| 4 | Final check-in with leadership | Leadership conversations; in a 2025 customer success loop a VP came last, behavioral and scenario based | A leader, such as a VP | Judgment, scenarios, fit | [17]; [13] [candidate reports only] |
| 5 | Identity check | CLEAR ID identity verification may be used; the application form asked for consent; timing not known | none | Identity only | [2] form seen 2026-12-23; timing [inferred from the form] |

Corrected on 2026-12-23: an earlier version of this card said that Acquia publishes no steps, put an online test second, before the hiring manager, and put a VP round before the exercise. Acquia's own page puts any test, case or presentation after the hiring manager meeting and the leadership talk last ([17]), so the steps above follow it, and the exercise is now More important because Acquia names it. The application form also says Acquia may use AI to help screen candidates (seen 2026-12-23; [2]).

## What each round tests, and how to prepare (More important)

### Recruiter conversations (More important)
- What they probe: past experience. Candidates in non-engineering roles describe questions about their experience that were not tricky, and one said recruiters often took days to answer simple scheduling emails (date not shown) (search summaries; [13]) [candidate reports only].
- Likely questions [inferred from JD]: why move from data and AI engineering toward FinOps (managing and explaining cloud spend) and FP&A (financial planning and analysis); comfort with the posted $90,000 to $100,000 band; working to month-end deadlines, since usage costs are allocated to divisions on the first business day of the month (as of 2026-12-21; [1]).
- Follow-up depth: not reported for finance. The summaries say only that the experience questions were not tricky ([13]) [candidate reports only].
- A strong answer: you already follow cost through cloud architecture, you have cut a real cost (69 percent fewer uncached LLM prompt tokens through prompt caching), and now you want to own the financial story of the spend ([2]). On pay: if the form asked for a number, give the same one (see the tracker note).

### Hiring manager meeting: the Senior Director, FP&A (More important)
- Reported for other roles: behavioral and scenario questions (Customer Success Manager, 2025; [13]) [candidate reports only].
- Likely questions [inferred from JD]: what an accrual is, and how to accrue AWS, GCP and Snowflake usage before the invoice arrives; how to allocate usage-based costs to divisions; a variance against plan and forecast; a driver-based cloud forecast (usage, customer growth, roadmap); how to keep numbers traceable to one source of truth ([1]).
- The gaps in the evaluation report (GAAP accruals, CloudZero, Domo, Cost Explorer) are the most likely probing points (as of 2026-12-22; [2]).
- Follow-up depth: not reported; no report covers a finance interview at Acquia.
- A strong answer defines each term in plain words before using it: accrual; showback (show each team its cost) and chargeback (bill the cost to the team); unit economics; Reserved Instances and Savings Plans (discounts for committing to a level of use); amortization of commitments; tagging coverage (term list from [2]). Then walk one month end to end: usage data, estimate, accrual, invoice, and the fix for any difference.
- For the forecast: cost per unit of usage times expected usage, with customer growth and roadmap items as the drivers, compared with plan each month [inferred from JD] ([1] [2]).

### Role and culture meetings: a case, a presentation or a test (More important)
- What Acquia says: this step varies by role, and its examples are a coding assessment, case studies or presentations (undated page read 2026-12-23; [17]). For a finance role, the two examples without code fit best [inferred from source 17].
- Reported for other roles (search summaries; [13]) [candidate reports only]: one candidate had to learn Acquia's documentation first, then role play with five people as if already working there, and called it the weirdest interview they had had (role and date not shown); a customer success candidate gave a final presentation to a group; a 2022 report (role not shown) mentions many example SQL questions; engineering reports describe an assessment, one of 50 questions in 15 minutes with the platform not named, and in India the assessment came first, so timing may differ by role and site.
- Likely case [inferred from JD] ([1]): the AWS bill rose 20 percent this month, so how do you find out why; how to split a shared Kubernetes cluster's cost across customers and products; how to judge Reserved Instance and Savings Plan coverage and utilization; what tagging coverage to aim for; how to catch third-party tool overages early; or turn a raw cost table into a short recommendation on cost to serve, margin by customer, or cost per customer, site or environment.
- Know the platform: Acquia Cloud Next, its Kubernetes-based Drupal hosting, runs on Amazon EKS with Amazon EFS for files and Aurora for databases, and uses the Kubernetes Cluster Autoscaler (blog dated 2024-07-30 and an AWS blog, search summaries; [9] [10]). Enterprise, Cloud Next and Site Factory subscriptions split high-availability infrastructure across two availability zones (docs, date not shown; [11]).
- Follow-up depth: not reported for finance. The role play was a sustained exercise in character with five people, after study of the company's documentation; the SQL report gives no follow-ups ([13]) [candidate reports only].
- A strong answer names likely causes before asking for data: cross-zone data transfer and autoscaling spikes are plausible, because Cloud Next spans two zones and autoscales [inferred from source 11 and JD]. Then say which cuts of the bill you would pull and what you would ask the engineer. A presentation fits on one page: the number, what drove it, the action and what it saves; check that the parts add up to the total. Read Acquia's public material before this step, as the role-play candidate had to [inferred from source 13].

### Final check-in with leadership (More important)
- Reported for other roles: a VP round came last, behavioral and scenario based (Customer Success Manager, 2025; [13]) [candidate reports only].
- Likely questions [inferred from JD] ([1]): what you would put in the monthly cloud cost review for leaders (leading indicators, unit economics, anomalies); which commitment you would recommend and why; how cost to serve and margin by customer should shape decisions.
- Follow-up depth: not reported. The 2025 customer success rounds were about 30 minutes each and scenario based, with no detail on follow-ups ([13]) [candidate reports only].
- A strong answer gives the number, the cause, the risk and one recommendation in a few sentences, as the posting's synthesis tenet asks ([1]).

### Identity check (Can skip)
- The application form asked for consent to CLEAR ID identity verification (seen 2026-12-23; [2]), so expect an identity step at some point [inferred from the form]. There is nothing to study for it.
- Follow-up depth: not applicable; no interviewer takes part in this step.

## Values and the behavioral round (Less important)

- Current values: the careers page centers on five Experience Pillars: Meaningful Work, Supportive Management, Positive Work Environment, Continuous Learning and Trust in Executive Leadership. It also names inclusion, the Give Back More mission, an ESG commitment and six employee resource groups (read 2026-12-23; [5]).
- Older values: the culture guide lists a Core DNA of Committed to Awesome; Do the Right Thing (integrity, honesty, respect); Give Back More; Jump in & Own It (never say it is not my job); Dare to be Different (as of 2024-07-30, older source; [6]). The current careers page does not list them, so it is not confirmed that they are still used.
- The same guide says performance runs on OKRs tied to company "Vital Few Objectives", with quarterly check-ins and managers acting as coaches, and that hiring looks for leadership from every seat (as of 2024-07-30; [6]).
- Style: very behavioral and scenario based (a 2025 report; [13]) [candidate reports only]. The posting also wants people open to learning new technologies and working with AI tools (as of 2026-12-21; [1]).
- Stories to have ready:
  - [Cost] Prompt caching at Proptimal: a cost you found, sized and cut.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: Do the Right Thing, finding and fixing missing data [inferred from JD].
  - [Finance] Excel export for a financial modeling platform: a formula-driven model checked against an independent recalculation ([2]).
  - [Reporting] KPI dashboards for Aden: one set of numbers that leaders use.
- Jump in & Own It and the posting's "follow a cost through the architecture" point to a story about owning a messy problem end to end [inferred from JD].

## Company facts (Less important)

- (More important) What it sells, and to whom: an open source Drupal digital experience platform (hosting, content management, digital asset management, website optimization and accessibility tools) for marketers, developers and IT teams; headquarters in Boston (as of 2026-12-21; [1] [3]). In April 2026 Acquia called itself the number one Drupal hosting provider, with Acquia Cloud Platform serving "thousands of organizations" (2026-04-28; [4]).
- (More important) Owner and leaders: Vista Equity Partners took a majority stake in September 2019, reported at about $1 billion (2019 sources; Acquia's Vista page is still live and nothing found says this changed; [7] [8]). Chris Tranquill became CEO on 2025-08-19, succeeding Steve Reny; a profile says he was CEO of Khoros from August 2022 to July 2025. Co-founder Dries Buytaert is Executive Chairman ([3] [15]).
- (More important) The team: FP&A, reporting to the Senior Director, FP&A, close to the Financial Strategy Product Manager, with Accounting, Product, Engineering, Pricing and Sales as partners. Scope: AWS, GCP, Snowflake and third-party tool spend; accruals and month-end bills; the monthly forecast and annual, quarterly and 3-year plans; a monthly cloud cost review for leaders with leading indicators and unit economics; anomalies; Reserved Instances and Savings Plans; Domo and CloudZero dashboards as the single source of truth; tagging; cost to serve and margin by customer. Remote US (as of 2026-12-21; [1]).
- April 2026 launches, at Acquia Engage in Denver: Acquia Source grew into one workspace for content, DAM, web governance, AI agents and analytics on Drupal CMS; Acquia AI added no-code AI agents with human review, audit trails and batch approval for high-risk actions; agent links that follow MCP (for Claude, Cursor and GitHub Copilot) were announced as coming soon (2026-04-28; [4]).
- Layoffs: none found for Acquia in 2025 or 2026. Vista said in November 2025 that it plans AI-driven headcount cuts across the firm and its portfolio, without naming Acquia (search summary; [14]).
- Size, older figures: 4,000+ customers, about 1,200 employees in 30+ countries, 25+ Fortune 100 customers; acquisitions named are Mautic, Cohesion, AgileOne and Widen (as of 2024-07-30; [6]). No revenue figures, because Acquia is private.
- Cloud history: Acquia has run on AWS since it launched as Acquia Hosting in 2009, and Cloud Next was first released in 2021 (search summaries; [9] [10] [11]).
- Margin focus: a private-equity owner plus a new CEO who talks about faster growth usually means close attention to margin, which fits the posting's push for margin by customer [inferred] ([1] [3]).

## Five questions to ask (More important)

1. Usage costs are allocated to divisions on the first business day of the month. Which parts of that close are still manual, and what would you automate first? [the posting's month-end duties; [1]]
2. Cloud Next runs on EKS across two availability zones with autoscaling. How is a shared cluster's cost split across customers today, and how complete is tagging? [the platform; [9] [11]]
3. Acquia AI launched in April 2026. Are model and inference costs tracked yet, and will they flow into cost to serve by customer? [the April 2026 launch; [4]]
4. Domo and CloudZero both appear in the posting. Which one is the single source of truth today, and where does Snowflake cost data land? [the posting's tools; [1]]
5. Since the CEO change in August 2025, what has leadership asked FP&A for most: margin by customer, forecast accuracy, or cost cuts? [the new CEO; [3]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst) (the site files financial analyst and FP&A titles here; its business case round fits the bill case)

In order of importance:
- More important: [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`: the case of the bill that rose 20 percent is exactly this skill.
- More important: [Capex, opex and budget tracking](../../site/subject.html?id=capex) `capex`: it explains an accrual and a budget variance, your biggest gap.
- More important: [Cost forecasting, billing and month-end](../../site/subject.html?id=pm-forecast) `pm-forecast`: the posting names accruals, month-end bills and the monthly forecast; its month-end part works an accrual for work done before the invoice and its reversal, and it explains budget against forecast, with construction examples rather than cloud bills.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: CloudZero, AWS Cost Explorer, Domo, Adaptive Insights and Salesforce are named, and none is on your CV; it shows how to answer for a tool you have not used, and has a Google Sheets section.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: the accrual against the invoice, and one dashboard against another.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: unit economics and one source of truth need one definition per number.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: Acquia names case studies and presentations for its role step ([17]); if the case comes ahead of time, plan the hours, hand in one page that works, and defend each number.
- More important: [Excel](../../site/subject.html?id=excel) `excel`: strong Excel and Google Sheets are required.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: the posting asks you to explain a cloud bill to an engineer, an accountant and an executive.
- More important: [Talk to leaders about risk and cost](../../site/subject.html?id=risk) `risk`: the monthly cost review and the commitment recommendations.
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: Acquia's last step is a final check-in with leadership ([17]), and a 2025 customer success candidate met a VP last ([13]) [candidate reports only]; say the number, the cause and the risk in a few sentences.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: the posting asks for margin by customer and unit economics; this explains gross margin, why AI features lower it, and how to report AI costs to finance with tags, unit costs and FOCUS billing data.
- More important: [AWS core services](../../site/subject.html?id=aws-core) `aws-core`: the posting asks for core cloud concepts (compute, storage, data transfer, tagging); say what each line on the bill is for.
- More important: [Improve a dashboard](../../site/subject.html?id=dash) `dash`: the posting asks for Domo and CloudZero dashboards for leaders.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Snowflake spend is in scope.
- More important: [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: GCP spend is in scope; the project, Google Cloud's unit of billing, is close to an AWS account.
- More important: [SQL](../../site/subject.html?id=sql) `sql`: the posting calls SQL a plus with Domo, and a 2022 Acquia report (role not shown) mentions many example SQL questions ([13]) [candidate reports only].
- More important: [Which model, how fast, how much](../../site/subject.html?id=aicost) `aicost`: the posting names AI foundation models and prompting; Acquia AI adds model costs, and your prompt caching story fits here.
- More important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`: candidates in non-engineering roles describe questions about their past experience at the recruiter step ([13]) [candidate reports only]; have a 60-second version for FinOps.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: the move from data and AI engineering into FinOps and FP&A is a likely recruiter question [inferred from JD]; give the pull toward finance, the cost work you have done (prompt caching), and a reason to stay.
- Less important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: one thing about Acquia you looked up, such as Acquia AI or Cloud Next on Amazon EKS.
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: no reports either way for finance; one Acquia candidate (role and date not shown) studied the company's documentation, then role played with five people ([13]) [candidate reports only].
- Less important: [Zones, Regions and disaster recovery](../../site/subject.html?id=survive) `survive`: what running across two availability zones costs.
- Less important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: no reports either way; the posting does not name Kubernetes, but Cloud Next runs on Amazon EKS ([9]), and its scaling topic asks why a cluster's cloud bill doubled (requests against real use).
- Less important: [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed) `oa-speed`: no reports either way for finance; an Acquia engineering report described a test of 50 questions in 15 minutes, platform not named ([13]) [candidate reports only], which is the length of the speed tests this covers [inferred].
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way; Acquia names a coding assessment as one example of its role step ([17]), but only engineering reports describe one, and the posting names no coding test.

Missing from the site:
- FinOps cost allocation, showback and chargeback, including how to split a shared Amazon EKS cluster's cost across customers and products: ind-saas answers in two sentences how to report AI costs to finance (allocate by tags, divide by a business unit), and k8s explains why a cluster's bill grows, but nothing covers showback, chargeback or splitting a shared cluster's cost (the site's chargebacks are card chargebacks).
- AWS commitments: Reserved Instances and Savings Plans, their coverage, utilization and amortization: no match for either; the site mentions Spot Instances only in passing, for EMR clusters and Auto Scaling groups.
- Cloud cost tools: AWS Cost Explorer, the AWS Cost and Usage Report and CloudZero, and Domo's own features: worktools shows how to answer for any tool you have not used and the three layers every BI tool shares, and it names Domo but checked no Domo product facts; ind-saas names FOCUS, the common format for cloud and SaaS charges; nothing covers the other three.
- Cost to serve and gross margin by customer and by subscription: ind-saas explains gross margin and how to raise an AI product's margin, bizcase works out a gross margin and has a term card for unit economics, and salesops defines the margin on a deal, but nothing covers cost to serve or margin by customer.
- Cloud cost anomalies and tagging coverage: bizcase teaches how to split a number that moved, but nothing covers cost anomaly alerts or how complete the cost tags are.
- Month-end cloud accruals: estimating AWS, GCP and Snowflake usage before the invoice and fixing the difference later: capex and pm-forecast explain accruing work done but not yet invoiced, and pm-forecast reverses the accrual when the invoice posts; metrics and reconcile have a term card for the period close; but nothing covers usage-based cloud bills, and the site never explains GAAP.
- A driver-based cloud cost forecast and a 3-year plan: pm-forecast and pm-budget forecast a project's final cost, pm-budget measures forecast error, dc-capacity forecasts a run-out date from a growth rate, and excel has FORECAST.ETS, but nothing builds a cloud cost forecast from usage, customer growth and the roadmap, or a plan for several years.

## Gaps and how to answer them (Less important)

- GAAP accruals, cost allocation and financial modeling basics (required; missing; [2]): "I have not booked accruals. I know the idea: record the cost in the month the usage happened, before the bill comes. I built the calculation engine and the Excel export of a financial modeling platform, so models are familiar, but that was software, not accounting. I would learn your close with Accounting first."
- 3 to 4 years in finance, FP&A, accounting, FinOps or a related analytical role (required; partial; [2]): "My 4+ years are analytical and data work: BI engineering, pipelines and dashboards. None of it was in a finance team."
- CloudZero, AWS Cost Explorer, Domo, Adaptive Insights and Salesforce (preferred; partial, since SQL and AI prompting are strong but none of these tools is on the CV; [2]): "I have not used them. I have built dashboards in Tableau and with SQL, and I know the AWS, Azure and GCP services behind the bill."
- Strong Excel and Google Sheets (required; partial; [2]): "My Excel work includes a formula-driven export checked against an independent recalculation. Google Sheets is not on my CV, but the formulas carry over."
- A degree in finance, accounting or computer science (required; partial; [2]): "My degrees are quantitative, not finance."

## Sources (Can skip)

1. Acquia, "Cloud Financial Analyst (FinOps)" posting, Greenhouse 8488139, https://job-boards.greenhouse.io/acquia/jobs/8488139, last updated 2026-12-21; saved copy ../jds/148-2026-12-22_acquia_cloud-financial-analyst-finops.md (fetched 2026-12-22), read 2026-12-23. employer page
2. Evaluation report 148, ../reports/148-acquia-2026-12-22.md, 2026-12-22 (status line 2026-12-23), read 2026-12-23. local file
3. Acquia press release, "Acquia Welcomes Chris Tranquill as Chief Executive Officer", https://www.acquia.com/newsroom/press-releases/acquia-welcomes-chris-tranquill-chief-executive-officer.md, 2025-08-19, read 2026-12-23. employer page
4. Acquia press release on Acquia Source updates and the Acquia AI launch, https://www.acquia.com/newsroom/press-releases/acquia-announces-significant-updates-acquia-source-and-launches-acquia-ai.md, 2026-04-28, read 2026-12-23. employer page
5. Acquia, People and Culture page, https://www.acquia.com/careers/culture.md, undated, read 2026-12-23. employer page
6. Acquia, "The Acquia Experience" culture guide (PDF), https://www.acquia.com/sites/default/files/careers/acquia-experience-guide.pdf, created 2023-06-21, modified 2024-07-30, read 2026-12-23. employer page (older)
7. Acquia, "Vista Equity Partners and Acquia", https://www.acquia.com/about-us/vista-equity-partners-acquia, undated, seen 2026-12-23 as a search summary. employer page
8. TechCrunch, "Vista Equity Partners buys Acquia for $1B", https://techcrunch.com/2019/09/24/vista-equity-partners-buys-acquia-for-1b/, 2019-09-24, seen 2026-12-23 as a search summary. news (older, fact unchanged as far as found)
9. Acquia blog, "Introducing Acquia Cloud Next", https://www.acquia.com/blog/introducing-acquia-cloud-next-kubernetes-native-drupal-hosting-platform, 2024-07-30 per the summary, seen 2026-12-23 as a search summary. employer page
10. AWS Partner Network blog, "How Acquia enables a highly scalable Drupal digital experience platform on AWS", https://aws.amazon.com/blogs/apn/how-acquia-enables-a-highly-scalable-drupal-digital-experience-platform-on-aws, date not seen, seen 2026-12-23 as a search summary. news and other (vendor page)
11. Acquia docs, "Cloud Platform architecture and key concepts", https://docs.acquia.com/md/acquia-cloud-platform/cloud-platform-architecture-and-key-concepts, date not seen, seen 2026-12-23 as a search summary. employer page
12. Comparably, "Acquia Interviews", https://www.comparably.com/companies/acquia/interviews, undated, seen 2026-12-23 as a search summary in two searches (the page refused reads). candidate report (summary of many)
13. Glassdoor, Acquia interview reports (employer E347852), dated about 2018 to 2025 where shown, seen 2026-12-23 as search summaries in two searches (the pages refused reads): https://www.glassdoor.com/Interview/Acquia-Interview-E347852-RVW68242681.htm, https://www.glassdoor.com/Interview/Acquia-Interview-E347852-RVW70379679.htm, https://www.glassdoor.com/Interview/Acquia-Interview-E347852-RVW70984828.htm, https://www.glassdoor.sg/Interview/Acquia-Interview-E347852-RVW99890684.htm, https://www.glassdoor.com/Interview/Acquia-Interview-E347852-RVW36468034.htm, https://www.glassdoor.ca/Interview/Acquia-Interview-E347852-RVW20086088.htm, https://www.glassdoor.co.nz/Interview/Acquia-Interview-E347852-RVW70562987.htm, https://www.glassdoor.co.uk/Interview/Acquia-Interview-E347852-RVW51616520.htm, https://www.glassdoor.com.au/Interview/Acquia-Interview-E347852-RVW48465093.htm, https://www.glassdoor.ca/Interview/Acquia-Interview-E347852-RVW64761413.htm and https://www.glassdoor.co.nz/Interview/Acquia-Interview-E347852-RVW67590703.htm; role pages https://www.glassdoor.co.uk/Interview/Acquia-Software-Engineer-Interview-Questions-EI_IE347852.0,6_KO7,24.htm and https://www.glassdoor.ca/Interview/Acquia-Associate-Developer-Interview-Questions-EI_IE347852.0,6_KO7,26.htm. The summaries seldom said which review a statement came from, so a link is one review of the group, not a confirmed match for a statement. candidate report
14. InvestmentNews, "$100B PE giant Vista Equity plots job cuts as AI layoffs continue spread", https://www.investmentnews.com/alternatives/100b-pe-giant-vista-equity-plots-job-cuts-as-ai-layoffs-continue-spread/263030, November 2025 per the summary, seen 2026-12-23 as a search summary. news
15. Unify, profile of Acquia's CEO, https://www.unifygtm.com/insights/executives/acquia-ceo, date not seen, seen 2026-12-23 as a search summary. news and other (third-party profile)
16. Tracker, ../data/applications.md, row 148 (Notes column), read 2026-12-23. local file
17. Acquia, Career Exploration page, section "What To Expect in Our Recruitment Process", https://www.acquia.com/careers/exploration (also read as https://www.acquia.com/careers/exploration.md), undated (its images sit in folders named 2026-09 to 2026-11, which suggests recent edits [inferred]), read in full 2026-12-23. It lists the six steps and gives no round lengths, platforms, test names or preparation advice. employer page
18. Acquia, Careers page, https://www.acquia.com/careers, undated, read in full 2026-12-23; no process content, with links to Career Exploration, Benefits and People and Culture. employer page
19. Two searches for Mandarin interview write-ups on Acquia, 2026-12-23: one with Mandarin terms on the open web returned only English Glassdoor and Comparably pages, and one limited to 1point3acres, Zhihu and Xiaohongshu returned only other employers' threads, for example https://www.1point3acres.com/bbs/thread-1091976-1-1.html. Search summaries, cited only to show what the searches returned. search record
