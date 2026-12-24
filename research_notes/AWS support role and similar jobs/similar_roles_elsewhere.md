# Similar roles elsewhere: first-hand accounts and official facts, compared with AWS Support Engineer II (research as of Dec 16, 2026)

Reference role: Amazon job 10624392, Support Engineer II (L5), AWS Support Engineering. Base pay is $95,600–$160,000. The work combines hands-on troubleshooting across several AWS services with advisory work for designated customers (Well-Architected reviews, game days, executive briefings) on a follow-the-sun model. The posting requires experience building with AI and AI agents. The official facts are verified in the sibling note `official_findings_workflow.md` in this folder.

How to read these notes:
- **Source labels:**
  - **[Independent]** is an employee's or candidate's own account.
  - **[Customer]** is a customer describing the service.
  - **[Employer]** covers careers pages, job postings, company blogs and company videos.
  - **[Press]** covers news reports and analyst commentary.
  - **[Pay data]** covers Levels.fyi figures and posted pay ranges.
- **"Snippet"** means I read the item only through a search-result snippet or a search-engine summary, because the page blocked automated access. Glassdoor, Fishbowl and Redmond Magazine returned HTTP 403, an essay site returned 429, and I did not fetch Reddit. Snippets can mix text from neighboring reviews, so they are weaker evidence than fetched pages.
- **Blind** shows the employer a poster lists, not a verified job title. Dates are the post dates. **Older** marks anything before 2023, and non-US accounts are flagged.
- **Terms used below:**
  - **TSE:** technical solutions engineer, Google's support-engineer title.
  - **TAM:** technical account manager, a named technical advisor for a few large customers.
  - **CE:** customer engineer. At Google this is a pre-sales technical role; at Microsoft it is a delivery role in the Customer Success Unit (CSU).
  - **CSA:** cloud solution architect.
  - **DSE:** designated support engineer, a support engineer assigned to specific premium customers.
  - **FDE:** forward-deployed engineer, a software engineer embedded with customers who builds production systems.
  - **P1:** the highest-priority case. **MTTR:** mean time to resolution.
  - **CSAT or CCR:** customer ratings of case handling or replies.
  - **PIP:** performance improvement plan.
  - **Follow-the-sun:** teams in several time zones hand work to each other, so coverage runs 24 hours without anyone working nights.

## 1. Microsoft: Azure support engineers (Microsoft staff vs vendor staff), Escalation Engineers and Technical Advisors

### Takeaway
I found almost no readable 2023–2026 first-hand testimony from Microsoft's own Azure support employees. What exists says the experience depends heavily on team and manager, and that moving from support into software engineering is hard. The stronger 2023–2026 signal concerns vendor staffing. Customers and vendor employees both describe much front-line Azure support as run by outsourcing vendors; accounts name Accenture, Mindtree, TeKnowledge and Apex Systems. Customers call that layer slow and reluctant to escalate. Microsoft-employed Escalation Engineers and Technical Advisors sit above it and handle complex, sensitive cases and the link to product teams.

### Cited Findings
**Microsoft employees (independent)**
- [Independent, older] Blind thread, May 2020 (replies to Feb 2022): the only substantive answer, from a Microsoft-listed commenter, was that support engineers follow up on production tickets. Questions about balance, growth and moving into development went unanswered. — [Blind](https://www.teamblind.com/post/how-is-support-engineer-role-at-microsoft-kuvbhzvu)
- [Independent, snippet, undated] Fishbowl thread on Microsoft "level 58" (entry-level) support roles: one reply said pressure in support is high. Another said it depends on team and manager, and that not every support team is swamped. The page returned 403 and shows no location. — [Fishbowl](https://www.fishbowlapp.com/post/dear-microsoft-fishes-how-is-work-pressure-in-level-58-support-engineer-roles-please-put-some-light-on-the-culture-and)
- [Independent, snippet, older] A 2015 Glassdoor review by a Senior Support Escalation Engineer was positive about work-life balance. An undated Microsoft review in the same results said the difference between a good team and a poor one is like night and day. — [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-Microsoft-E1651-RVW8990247.htm)
- [Independent, snippet, undated] Blind threads on moving from support to software engineering (SWE) say:
  - The longer someone stays in support, the harder the switch gets.
  - Internal teams rarely call support engineers back.
  - One poster took a Microsoft support role (about $95K) as a way in, with SWE as the goal.
  — [Blind](https://www.teamblind.com/post/support-engineer-to-swe-transition-oruivqba)

**Vendor-staffed Azure support (independent accounts by vendor employees)**
- [Independent, snippets] Glassdoor reviews by people doing Microsoft Azure support for TeKnowledge (formerly Tek Experts):
  - Mar 2026 (3.0/5): a good place to start an IT career. — [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-TeKnowledge-E985594-RVW103113766.htm)
  - Undated: a good place to gain experience. — [Glassdoor](https://www.glassdoor.sg/Reviews/Employee-Review-TeKnowledge-E985594-RVW96468555.htm)
  - Mar 2021 (1.0/5): criticized both the vendor's management and Microsoft's. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-TeKnowledge-E985594-RVW44036505.htm)
  - Undated: a review title calls Azure support a "carrot chase". — [Glassdoor](https://www.glassdoor.com.au/Reviews/Employee-Review-TeKnowledge-E985594-RVW31511367.htm)
  - Locations are not shown in the snippets.
- [Independent, snippet] Glassdoor, Mar 2025 (3.0/5): a contractor in a Microsoft Azure Support Engineer role through Apex Systems complained about mandatory training that had nothing to do with the job. The employer's reply mentioned layoffs of several internal teams. — [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-Everforth-Apex-Systems-E13916-RVW96278409.htm)

**Customers describing vendor-staffed support**
- [Customer] Blind, Apr 12, 2023: the poster said front-line Azure support is outsourced to Accenture and that an urgent case got about one reply a day. An American Airlines-listed commenter also said support is outsourced. A VMware-listed commenter called working inside Azure chaotic. — [Blind](https://www.teamblind.com/post/dealing-with-azure-support-is-horrendous-dmc250qw)
- [Customer, snippet] r/AZURE, Jun 2024: an offshore third-party contractor would not escalate a case until the poster rebooted servers. Replies said outside suppliers often lack experience; one added that good engineers exist but are rare. — [Reddit](https://www.reddit.com/r/AZURE/comments/1d9hn08/)
- [Customer, snippets] Microsoft Q&A: one user asked whether Microsoft checks the quality of support outsourced to Mindtree (undated). A Nov 2025 post said support is outsourced in practice and meaningful help is nearly impossible to get. I could not tell which of these two URLs carries which post. — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/a/12439230); [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5638943/struggle-with-getting-technical-support)
- [Independent, snippets, undated] Glassdoor interview reports for Microsoft Azure support roles: one Azure Networking candidate got scenario questions on networking, TCP and VPN; another candidate was asked how DNS works, about the OSI model, and how to troubleshoot connectivity. The mapping of report to URL is approximate. — [Glassdoor](https://www.glassdoor.com/Interview/Microsoft-Interview-RVW79952507.htm); [Glassdoor](https://www.glassdoor.ca/Interview/Microsoft-Interview-E1651-RVW71373967.htm)
- [Press/opinion, snippet] Redmond Magazine column (Jul 3, 2024) by an independent SQL Server consultant: outsourcing firms care more about their own profits than about training engineers. The page returned 403. — [Redmond Magazine](https://redmondmag.com/articles/2024/07/03/why-is-microsoft-support-so-bad.aspx)

**Employer content (Microsoft postings, mostly aggregator copies)**
- Azure support engineer posting: requires a CS or IT degree plus 1+ year of technical support, consulting or IT experience, or equivalent experience. It lists the AZ-104, AZ-700 and AZ-305 certifications as useful. The team works to response-time service levels (SLAs). — [Posting copy](https://jobs.anitab.org/companies/microsoft/jobs/68750880-technical-support-engineer-azure)
- A Customer Service & Support (CSS) posting offers up to 50% work from home and describes a culture that supports work-life balance. That is recruiting language. — [Microsoft Careers, snippet](https://jobs.careers.microsoft.com/global/en/job/1813476)
- Escalation Engineer, Azure Databricks support (posted Oct 2025, closed Nov 8, 2025):
  - US pay range $106,400–$203,600.
  - Advises customers on complex, repeat or politically charged cases.
  - Coaches other support engineers and works with product groups.
  - An "Embedded Escalation Engineer" variant sits in CSS but acts as a virtual member of a product group.
  — [Posting copy, snippet](https://jobs.anitab.org/companies/microsoft/jobs/60172133-escalation-engineer); [Embedded EE posting, snippet](https://work180.com/en-us/for-women/employer/microsoft/job/457525/embedded-escalation-engineer---power-bi)
- Technical Advisor postings: coordinate the most challenging and sensitive situations and represent Microsoft to customers and partners. — [Posting copy, snippet](https://jobs.anitab.org/companies/microsoft/jobs/61229939-partner-technical-advisor)

**Pattern tally**
- **Front line staffed by vendors, with quality complaints:**
  - Five separate customer-side sources: Blind 2023, Reddit 2024, Redmond Magazine 2024, a Microsoft Q&A post (undated) and a Microsoft Q&A post (Nov 2025).
  - Five vendor-employee reviews (2021–2026).
  - Accounts name different vendors (Accenture, Mindtree, TeKnowledge, Apex). None of the sources I found has Microsoft confirming a vendor.
- **Depends on team and manager:** two accounts (Fishbowl, Glassdoor, both undated). No contrary account found.
- **Hard to move from support to SWE:** one Microsoft-specific Blind snippet (undated). It matches the Google TSE accounts in section 3.
- **Disagreement:** vendor-employee reviews split. Two (2025–2026) call it a good place to start or learn; two (2021 and undated) criticize management.

### Inferences
- At Microsoft, the closest match to an AWS-employed SE II on designated customers appears to be the Microsoft-employed Escalation Engineer or Technical Advisor, not the front-line support engineer. Much front-line work appears to sit with vendors, judging from customer and vendor-employee accounts and the escalation-focused postings. This is an inference: no source states Microsoft's mix of employees and vendors.
- The Escalation Engineer range ($106,400–$203,600) matches the IC4 range in Microsoft CSA postings (section 2). The role is probably IC4, with a base ceiling about $44K above the AWS SE II ceiling (inference).
- For someone leaving AWS SE II, a vendor-staffed Azure support job would be a step down. A Microsoft Escalation Engineer job is the realistic lateral move.

### Gaps
- I found no readable 2023–2026 account from a US Microsoft employee in support covering case load, shift or weekend patterns, metrics or on-call. Glassdoor and Fishbowl blocked fetching, and Reddit was not fetched.
- Microsoft support-engineer levels and Levels.fyi pay were not checked.
- Technical Advisor is covered only by posting language.

## 2. Microsoft: Customer Engineer (CSU) and Cloud Solution Architect (CSA)

### Takeaway
I found no readable 2023–2026 first-hand accounts of Microsoft Customer Engineer work; the one 2022 Blind question went unanswered. CSA accounts on Blind are mostly 2018–2021 snippets. They describe a mainly pre-sales, customer-facing architect role that is hard to enter without customer-facing experience. Its 2025 postings tie it to Azure consumption targets. Both roles sit in an organization reshaped by layoffs (about 15,000 in 2025, about 4,800 in Jul 2026) and by a Jul 2026 push to embed Microsoft engineers with customers ("Frontier Company") and send more work to partners.

### Cited Findings
**Customer Engineer**
- [Independent, older] Blind, Mar 2, 2022: someone asked about CE work-life balance and daily hours and got no substantive replies. — [Blind](https://www.teamblind.com/post/microsoft-customer-engineer-review-ihsikcli)
- [Independent, snippet, undated] A Glassdoor CE review said balance is hard to manage despite unlimited PTO and that standing out and moving up is very hard. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Microsoft-RVW50990558.htm)
- [Independent, snippet, older] A Senior Premier Field Engineer (PFE) review titled "Stay Away" says performance is judged on objective metrics such as utilization (billable delivery time), labor logging and "case wellness". It gives no target number. — [Glassdoor](https://static.glassdoor.com.mx/Reviews/Employee-Review-Microsoft-E1651-RVW5032143.htm)
- [Press, snippet] Fortune, Jul 24, 2025: Microsoft had cut more than 15,000 positions since January 2025, about 9,000 of them in July. — [Fortune](https://fortune.com/2025/07/24/satya-nadella-memo-microsoft-layoffs-enigma-of-success-artificial-intelligence/)
- [Press] Computerworld/CIO, Jul 6, 2026:
  - Microsoft cut about 4,800 jobs (about 2.1%), mostly in commercial sales and Xbox.
  - Days earlier it launched a $2.5B "Frontier Company" initiative that embeds Microsoft engineers in customer environments to build AI tools.
  - It is steering customers to partners for AI, cloud, security and managed services in FY27.
  - The Chief People Officer's memo described the work as putting engineering experts alongside customers.
  - An analyst (opinion) expects leaner routine licensing and support and deeper engagement only for top accounts.
  - The article does not name the CE or CSA roles.
  — [Computerworld](https://www.computerworld.com/article/4193532/microsoft-bets-that-enterprise-ai-needs-engineers-not-bigger-sales-teams-2.html)

**Cloud Solution Architect (independent; Blind snippets, mostly 2018–2021 per the search summary)**
- **Nature of the role:** some posters call it mostly pre-sales; others describe a pre-sales and post-sales mix. One poster could not tell whether it resembles an AWS TAM or a pre-sales SA and asked whether CSAs handle outage escalations or on-call; no answer appeared in the snippet. — [Blind CSA topic](https://www.teamblind.com/browse/CSA-13286?page=1)
- **Interviews:** hard for deeply technical people who have never faced customers; manageable for people from customer-facing, sales or professional-services work. — [Blind](https://www.teamblind.com/post/microsoft-cloud-solutions-architect-interview-prep-xngeshpa)
- **Experience (2018):** some CSAs have about 15 years in IT, but some subsidiaries also hire new graduates into CSA roles. — [Blind](https://www.teamblind.com/post/whats-the-average-yoe-of-csa-bkshknft)
- **Pay (undated Blind snippets):** one poster heard about $175K at level 65 from a recruiter, then got a $160K offer at level 64. Another, at level 62, reported total pay of about $200K and worried about a pay ceiling. A long-tenured CSA said exits exist into solution engineer (SE), technical specialist (TS) or solution sales professional (SSP) roles. One poster described CSA work as advanced ("L400-500") architecture and implementation. — [Blind CSA topic](https://www.teamblind.com/browse/CSA-13286?page=1); [Blind](https://www.teamblind.com/post/transition-from-microsoft-cloud-solution-architect-to-ds-or-pm-tufbbpp4)

**Cloud Solution Architect (employer; 2025 postings, mostly aggregator snippets)**
- **Metrics:** postings tie the role to Azure consumption. Duties include driving Azure consumption, Databricks adoption and customer-success metrics across assigned accounts. A senior posting covers consumption planning, protecting and growing Azure consumed revenue (ACR), and enabling renewals of Microsoft Azure Consumption Commitments (MACC) and Unified Support (Microsoft's paid enterprise support contract). These are snippets, and which posting says what is approximate. — [Posting copy](https://www.dice.com/job-detail/e65d3d83-f5e2-4474-b44e-ae6489f62c67); [Posting copy](https://jobs.anitab.org/companies/microsoft/jobs/59614565-cloud-and-ai-solution-architect-csa)
- **Pay:** typical US base is $106,400–$203,600 at IC4 and $130,900–$251,900 at IC5. — [Posting copy](https://jobs.anitab.org/companies/microsoft/jobs/57293090-cloud-solution-architect-csa-cloud-ai)
- **Experience:** one posting asks for 6+ years in a customer-facing role; another asks for 4+ years on technical projects. Specialties include Data & AI, Cloud & AI Apps/Infrastructure, Security and FinOps. This comes from a search summary of several CSA postings; the linked posting is one example, and the exact source posting for each figure was not identified. — [Example CSA posting](https://jobs.anitab.org/companies/microsoft/jobs/63481491-cloud-solution-architecture-data-ai)

**Pattern tally**
- **CSA is sales-adjacent and judged on consumption:** three or more Blind snippets (2018–2021) plus two or more 2025 postings. Disagreement exists only on the pre-sales/post-sales mix.
- **Customer Engineer:** only one usable independent snippet (undated) and one older PFE review. Not enough to call a pattern.

### Inferences
- CSA success is measured against consumption and revenue targets (ACR, MACC). That makes it closer to an AWS Solutions Architect or TAM than to the AWS SE II's support and incident work. The SE II's advisory duties (Well-Architected reviews, executive briefings) are the bridge.
- The Jul 2026 Frontier Company initiative is Microsoft's version of forward-deployed engineering. It may create embedded-engineer roles while classic account-management and support roles shrink. That is an inference built on press reporting and analyst opinion.

### Gaps
- I found no 2023–2026 first-hand accounts of CE or CSA workload, travel, utilization targets, on-call or management. Blind dates for the CSA snippets were not visible.
- I found no CE pay data.

## 3. Google Cloud: Technical Solutions Engineer (TSE)

### Takeaway
The most detailed account is a 2021 Blind review by a former L4 TSE, which a Google-listed commenter endorsed in Sep 2023 as "more relevant now". It describes a heavily measured case queue (8+ cases a day, hourly P1 updates, third-party quality checks) with little time for the non-case work that promotion needs. Moving to SWE is described as nearly impossible, and pay is about one level below SWE. Google cut some TSE roles and moved work to vendors in Mar 2022, and a Dec 2025 Googler says outsourcing continues to erode support quality. One former AWS support engineer nonetheless found Google's TSE pay higher than AWS's (Dublin, 2021).

### Cited Findings
**Independent accounts (one Blind thread, Sep 2021 with replies to Aug 2024)**
- A poster who said they were a Google L4 TSE with about 4 years' experience and about $250K total pay, and who later moved internally to SRE (site reliability engineering), described the job this way:
  - **Load:** about two years earlier a TSE handled 1–2 cases a day while on the queue 4 days a week. By 2021 the expectation was at least 8 cases a day, 5 days a week.
  - **Update cadence:** P1 updates moved from every 2 hours to every hour, even with nothing new to report. The update targets were P1 every hour, P2 every 2 hours, and P3/P4 every 8 hours.
  - **Monitoring:** tools and a third-party quality team track performance. Negative customer feedback now creates real risk for the engineer.
  - **Scope:** TSEs often support two or more products.
  - **Escalations:** an unresolved issue becomes an engineering bug, with 24 hours for an SWE/SRE response on P1 and a week on P2. Meanwhile the TSE has to keep facing the customer.
  - **Growth:** TSEs get no 20% time, and rotations need manager approval that is hard to get. Reaching L5 needs non-case work that the queue crowds out. There are about 6–7 TSEs per manager.
  - **Pay and moves:** pay runs about one level below SWE. Moving to SWE takes interviews and is "nearly impossible", per the poster's Sep 26, 2021 reply.
  — [Blind](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp)
- A Google-listed commenter (Sep 4, 2023) agreed and called the review more relevant now. They said job descriptions are misleading, engineering content is shrinking, customer-facing work dominates, there is no defined career path and sub-specialties change often. They also said hiring standards have dropped, transfers have been harder since 2022 with fewer postings after layoffs, and median pay is below same-level SWE/SRE even though their own pay was fine. Their advice: avoid the role if you qualify for SWE or SRE. — [Blind](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp)
- A second Google-listed commenter (Sep 25, 2021) confirmed moving from TSE to SWE and advised avoiding the role. — [Blind](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp)
- [Older, non-US] An Amazon-listed AWS Cloud Support Engineer (Dec 19, 2021) had accepted a Google L4 TSE offer in Dublin: €83.5K base, 15% bonus and $91K in stock over 4 years. They felt underpaid but would still earn more than at AWS, and said Google recruiters told them Google would not require metric-chasing. — [Blind](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp)
- [Independent, snippet, undated] A Glassdoor TSE review is titled "Not exactly a 'technical' role". — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Google-E9079-RVW65901488.htm)

**Outsourcing and layoffs**
- [Independent, older] Blind, Mar 4, 2022: a post said Google Cloud had laid off its entire US support (TSE) team, with the work going to vendors (described as an internal rumor). A Google-listed commenter disputed the scope, saying only roles whose work could be outsourced were cut. — [Blind](https://www.teamblind.com/post/are-you-concern-entry-swe-will-be-outsource-next-b6kgpvow)
- [Press, snippet, older] Mar 2022: Google cut TSEs in California, Austin, Zurich and Sydney, including Looker support. It said it would consolidate teams in select regions and shift some work to support hubs and vendors, and declined to comment on cost motives. Looker support had already added Infosys contractors in 2021. — [DCD](https://datacenterdynamics.com/en/news/google-restructuring-and-laying-off-google-cloud-support-staff-as-it-buys-mandiant-for-54-billion); [Tech Brew](https://www.techbrew.com/stories/2022/03/21/before-layoffs-hit-google-owned-looker-workers-unknowingly-trained-their-replacements)
- [Independent] Blind, Dec 15, 2025 (in a GCP TAM thread): a Google-listed commenter said Google Support quality is declining as more work moves to cheaper outsourced vendors, leaving TAMs to fill the gaps. — [Blind](https://www.teamblind.com/post/gcp-tam-role-evaluation-and-wlb-fr6uqcwp)

**Employer content**
- Google careers pages say TSEs lead and own large customer issues in addition to providing level-two support. An Oct 2025 Boulder posting (Infrastructure, Compute) describes a consultant and subject-matter expert who helps engineering, sales and customer teams clear technical deployment obstacles. — [Google Careers, snippet](https://google.com/about/careers/applications/jobs/results/138280387280282310-technical-solutions-engineer-i); [Boulder posting copy, snippet](https://www.careerbuilder.com/job-details/technical-solutions-engineer-infrastructure-compute-google-cloud-boulder-co--d4fddd81-6adb-4256-8a6b-9ee3c14505d3)

**Pay data**
- [Pay data] Levels.fyi "Solutions Engineer" at Google (US), page generated Dec 16, 2026:
  - Median total pay $155,720.
  - L3 average $154,860; L5 average $245,500.
  - No sample size or base/stock/bonus split shown.
  - The page does not say whether TSE reports are included.
  — [Levels.fyi](https://www.levels.fyi/companies/google/salaries/solutions-engineer)

**Pattern tally**
- **Heavy, metric-driven queue with a weak career path and hard transfers:** three Google-listed accounts in one thread (two in 2021, one in 2023) plus one undated Glassdoor title. No Googler in the thread disagreed.
- **Shift toward vendors:** three sources (news Mar 2022, Blind Mar 2022, Blind Dec 2025).
- **Disagreement on pay:** the 2021 AWS commenter found Google pay above AWS (in Dublin). The 2023 Googler said TSE pay trails SWE/SRE.

### Inferences
- Google TSE is the closest Google peer to AWS support case work, but the 2021–2023 accounts describe tighter case metrics than any AWS account found here. AWS's figure of about 40 cases a month (2020) works out to roughly 2 a day; Google's 2021 figure is 8 or more a day. The two counts may not be comparable, because case size and channels differ.
- A move from AWS SE II to Google TSE would probably be lateral on duties and possibly better on pay, but the 2023–2025 accounts point to shrinking scope and outsourcing risk.

### Gaps
- I found no 2024–2026 first-hand account from a US TSE about case load, shifts or on-call, and no US Levels.fyi data specific to TSE (the TSE page I found showed only Swiss data).

## 4. Google Cloud: Technical Account Manager (TAM) and Customer Engineer (CE)

### Takeaway
The only recent TAM account (Dec 2025, from a Google-listed commenter) is strongly negative: weak tooling that TAMs build themselves, a hiring freeze leaving the organization "a few hundred" TAMs short, and TAMs covering for declining outsourced support. Google's CE is a pre-sales, quota-driven sales-engineering role. Accounts from 2018 to 2024 split on work-life balance, and a 2026 Glassdoor title says Cloud's sales culture differs from the rest of Google's.

### Cited Findings
**TAM**
- [Independent] Blind, Dec 15, 2025: an AWS Enterprise Support TAM weighing a GCP TAM role asked about KPIs, on-call and sustainability.
  - A Google-listed reply called the role unpleasant. TAMs built much of the tooling because no SWEs support it, and leadership no longer wants TAMs maintaining it. Leadership capped the TAM organization and stopped hiring before efficiency gains arrived, leaving it a few hundred TAMs short. Outsourced support is declining and TAMs fill the gaps. The commenter suggested treating the job as a one-year resume line.
  - A second reply (no company shown) read the setup as one person doing the work of three or four.
  - KPIs, on-call and pay were not answered.
  — [Blind](https://www.teamblind.com/post/gcp-tam-role-evaluation-and-wlb-fr6uqcwp)
- [Independent, snippets] Glassdoor interview reports for TAM roles (2025 and earlier): one 2025 candidate said Randstad ran the recruiting process for Google and called it horrible. A Toronto candidate described 4–6 rounds over 2–3 months. These reports concern hiring, not the job itself, and which report is on which page is approximate. — [Glassdoor](https://www.glassdoor.co.in/Interview/Google-Cloud-Interview-E3162960-RVW89269401.htm); [Glassdoor](https://www.glassdoor.com/Interview/Google-Interview-E9079-RVW25826142.htm)
- [Employer] The Google Cloud Customer Experience TAM helps customers adopt Google Cloud products. It requires 3 years in a customer-facing role and prefers experience migrating workloads to public cloud. — [Posting copy, snippet](https://builtin.com/job/sales/technical-account-manager-google-cloud-customer-experience/719812)

**Customer Engineer (pre-sales)**
- [Independent, older] Blind, Oct–Nov 2018: the candidate described CE as sales engineering without hands-on coding. A commenter who had been a CE at another company said hours can be long because customers sit in other time zones, CE can lead to PM or TPM roles but returning to development is hard, and layoff risk is higher than for developers. — [Blind](https://www.teamblind.com/post/google-customer-engineer-role-feedback-mf0ryvtn)
- [Independent] Blind thread started Feb 2019, with replies through 2025:
  - Microsoft-listed commenter (Mar 2019): CE means hustling for sales because Google Cloud was #3 in the market, though quotas looked attainable.
  - Google-listed commenter (Sep 6, 2022): balance depends on team and customers; US leadership supports balance and mental health; quota pressure makes it busy; their own balance was good.
  - Unlisted commenter (Sep 28, 2024): Google Cloud balance is "zero", with no detail.
  - The candidate noted that CE work is mostly proofs of concept, not running production systems.
  — [Blind](https://www.teamblind.com/post/work-life-balance-at-google-cloud-rtkqylax)
- [Independent, snippet] A 2026 Glassdoor review by a Google Cloud CE is titled "Google Cloud Sales culture is NOT the same as Google's culture". The search summary also reports a 2026 CE review listing excellent work-life balance as a pro, possibly the same review. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Google-Cloud-E3162960-RVW103207665.htm)

**Pattern tally**
- **GCP TAM is understaffed and poorly tooled:** one account with one supporting reply (Dec 2025). This is thin, but it is the most recent.
- **CE is sales-driven and quota-bound:** four accounts (2018, 2019, 2022, 2026).
- **Disagreement on CE work-life balance:** good (2019, 2022, possibly 2026) versus "zero" (2024).

### Inferences
- An AWS SE II's advisory duties map most directly onto the GCP TAM role. The only recent insider account warns against it, so it is a weaker alternative than the Databricks or Snowflake designated-support roles (section 6). This rests on one account.
- Google CE is a different career track (pre-sales, quota) from AWS support. It suits someone who wants to move toward solutions architecture or sales engineering, not deeper support.

### Gaps
- I found no TAM account counts, on-call rules or pay, and no Levels.fyi data for GCP TAM or CE in this pass.

## 5. Oracle: Oracle Cloud Infrastructure (OCI) support engineers

### Takeaway
Evidence specific to OCI support is thin and mixed. One 2023 Glassdoor reviewer, a Senior Cloud Support Engineer, praised a 5-day week and supportive OCI support managers. Other Oracle support reviews mention night and weekend rotations. Postings show weekend rotations and, for at least one India posting, five days a week in the office. The loud negative Blind threads about OCI on-call mostly concern OCI's software engineers, not support.

### Cited Findings
- [Independent, snippet] Glassdoor, Jul 2023 (4.0/5), Senior Cloud Support Engineer: work-life balance is very good, with five working days and two days off, and OCI support managers are always supportive. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Oracle-E1737-RVW78658052.htm)
- [Independent, snippets, mixed dates] Oracle support reviews more generally:
  - Some support positions require night or weekend shifts, which hurts balance.
  - A reviewer in Mississauga, Canada (non-US) lists weekend and night rotation as a downside while praising the training.
  - Oracle's Glassdoor "Support Engineer" page shows 3.0/5 from 30 reviews, including one complaint of no work-life balance.
  — [Glassdoor Support Engineer reviews](https://static.glassdoor.it/Reviews/Oracle-Support-Engineer-Reviews-EI_IE1737.0,6_KO7,23_IP2.htm)
- [Independent, snippet] Oracle's broader "Senior Principal Technical Support Engineer" title, not specific to OCI, shows 3.4/5 from 1,222 reviews, with 57% recommending Oracle to a friend. — [Glassdoor](https://static.glassdoor.com.mx/Reviews/Oracle--Senior-Principal-Technical-Support-Engineer-Reviews-EI_IE1737.0,6_KO7,51_IP7.htm)
- [Independent, snippet, undated] A Tech Support Engineer review is titled "Tech Drone full speed ahead". — [Glassdoor](https://www.glassdoor.sg/Reviews/Employee-Review-Oracle-E1737-RVW96046186.htm)
- [Independent, snippets; adjacent role] Blind threads about OCI engineering (developer on-call, not support):
  - Weekend on-call happens.
  - New hires should expect heavy operations work and on-call; one commenter described the job as mostly ticketing, ops and round-the-clock support.
  - Several posts call the culture toxic; one says it varies by team.
  - One commenter found OCI on-call less hectic than Amazon's.
  - A 2023 post title asks whether OCI's on-call rotation is illegal.
  — [Blind](https://www.teamblind.com/post/do-oracle-oncalls-happen-on-weekends-wvde6yvb); [Blind](https://www.teamblind.com/post/oci-on-call-rotation-is-illegal-cuhp3ct1); [Blind](https://www.teamblind.com/post/do-not-join-oci-enjhknf8); [Blind](https://www.teamblind.com/post/why-did-i-join-oci-i-regret-joining-oci-3rcjrjhk)
- [Employer] Principal Cloud Support Engineer, OCI Multicloud Support (India, non-US): 8+ years in infrastructure or cloud, office five days a week, and a weekend rotation. Oracle postings describe the role as the technical point of contact for customers, OEMs (original equipment manufacturers) and VARs (value-added resellers) on problem resolution. — [Posting copy](https://jobs.anitab.org/companies/oracle-2-2edaf908-7a2f-4ec2-a440-aed90715dc36/jobs/56105075-principal-cloud-support-engineer-oci-multicloud-support)
- [Press, context] Computerworld (Jul 2026) reports, in passing, that Oracle cut 21,000 jobs. — [Computerworld](https://www.computerworld.com/article/4193532/microsoft-bets-that-enterprise-ai-needs-engineers-not-bigger-sales-teams-2.html)

**Pattern tally**
- **Weekend or night rotations in Oracle support:** three or more snippets (reviews of mixed date, one of them in Canada) plus an India posting. No US OCI-support account confirms the exact pattern.
- **Disagreement:** a positive 2023 OCI-support review versus negative general support reviews and OCI developer threads.

### Inferences
- OCI support looks closest in structure to AWS case-queue support, with weekend rotations. The available signals (mixed reviews, office mandates in some postings, large 2026 layoffs) make it a weaker alternative to AWS SE II than the data-platform companies.

### Gaps
- I found no US first-hand OCI support account from 2024–2026, no case-load figures and no reliable pay. One search summary mentioned an Oracle support posting with $64,200–$141,200 and on-call duty, but I could not tie it to a specific posting, so it is unverified.

## 6. Data platforms: Databricks Designated Support Engineer (DSE) and Snowflake Senior Support Engineer

### Takeaway
Both companies run designated-support tracks that closely resemble the AWS SE II's designated-customer work. Databricks' Sr DSE pays more on paper ($141.7K–$250.8K) but asks for 5+ years in customer-facing roles plus 3 years of coding. First-hand accounts of the support organizations are few. Databricks support reviews call the culture metric-driven and even toxic (about 2024–2025). Snowflake support reviews (2024–2025) praise pay and benefits but cite micromanagement. Snowflake postings explicitly require pager rotations on nights, weekends and holidays.

### Cited Findings
**Databricks**
- [Employer] Sr Designated Support Engineer (first posted Jan 2025, updated Dec 11, 2026):
  - Requires 5+ years in customer-facing technical roles such as Premier/Designated Support Engineer, TAM, Solutions Architect or Senior Escalation Engineer.
  - Requires a record of advising customer managers, directors and lead architects, and 3 years building applications in Python, Java or Scala.
  - About 20% travel.
  - US range $141,700–$250,800 plus bonus eligibility and equity.
  — [Databricks Careers](https://databricks.com/company/careers/engineering/sr-designated-support-engineer-7839474002) (verified in the sibling note, F10 and F13)
- [Independent, snippet, about 2024–2025] A Technical Support Engineer review titled "Be careful…" says the support organization's culture is very toxic and that leaders care daily about metrics and productivity, not people or work-life balance. — [Glassdoor](https://static.glassdoor.es/Reviews/Employee-Review-Databricks-E954734-RVW92685292.htm)
- [Independent, snippet] Databricks' Glassdoor "Technical Support Engineer" page shows 2.7/5 from 5 reviews, a tiny sample. — [Glassdoor](https://static.glassdoor.es/Reviews/Databricks-Technical-Support-Engineer-Reviews-EI_IE954734.0,10_KO11,37.htm)
- [Independent, snippet, older, possibly non-US] A 2021 Senior Technical Support Engineer review calls the team motivating but says balance can get hectic. — [Glassdoor](https://www.glassdoor.de/Bewertungen/Bewertungen-Databricks-E954734-RVW42058510.htm)
- [Independent] Blind, Jul 15, 2025: an Amazon-listed poster considering a senior Databricks Support role asked whether the work is firefighting or building, and about the relationship with Engineering. Only clarifying questions came back. — [Blind](https://www.teamblind.com/post/databricks-support-org-feedback-f7h3hz1t)

**Snowflake**
- [Employer] Senior and Staff Cloud Support Engineer postings require pager-duty rotations on nights, weekends and holidays, plus holiday and weekend coverage as business needs require. Some postings are fixed shifts: India night shift 10 PM–7 AM IST, and a Riyadh shift pattern that rotates quarterly (both non-US). — [Posting copy](https://builtin.com/job/senior-staff-cloud-support-engineer-sql/3366156); [Posting copy](https://themuse.com/jobs/snowflake/senior-cloud-support-engineer-data-platform-night-shift-10-pm-7-am)
- [Employer] A Designated Support Engineer is assigned to one or more Snowflake Priority Support customers and needs strong enterprise-support experience. — [Posting copy, snippet](https://events.hiringourheroes.org/job/international/designated-support-engineer/45870/90164759824)
- [Independent, snippet] Glassdoor, Jul 2025, Senior Cloud Support Engineer – Data Platform. Pros: good pay, transport and food for shift workers, above-average medical benefits, hybrid hours. Con: some micromanagement hurts the culture. The shift-transport perk suggests an India-based reviewer (inference). — [Glassdoor](https://www.glassdoor.ie/Reviews/Employee-Review-Snowflake-E928471-RVW98440198.htm)
- [Independent, snippet] Glassdoor, May 2024, Cloud Support Engineer: flexible remote work, phone and gym reimbursement for remote staff, decent pay, and a company that looks viable. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Snowflake-E928471-RVW87694713.htm)
- [Independent, snippet, uncertain attribution] A Spanish-language copy of the 2025 page carries a harsh account. It says even support staff in solutions engineering face "toxic tactics" and that long-tenured principal engineers were let go. It may belong to a different review. — [Glassdoor](https://www.glassdoor.es/Opiniones/Opinión-empleado-Snowflake-E928471-RVW98440198.htm)
- [Independent, snippets] Interview reports for Cloud Support Engineer describe medium-to-hard SQL questions (LeetCode or HackerRank style), troubleshooting scenarios, and OLAP vs OLTP questions. — [Glassdoor](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW87694935.htm)
- [Pay data] A Blind post title (Feb 2025) gives a Senior Cloud Support Engineer offer of $142K base plus 15% bonus; the thread had no answers. — [Blind](https://www.teamblind.com/post/interview-for-the-role-senior-cloud-support-engineer-any-interview-tips-base-142k-15-bonus-rseewnqk)

**Pattern tally**
- **Databricks support is metric-heavy with a poor culture:** one detailed review (about 2024–2025) plus a 2.7/5 page from 5 reviews. A 2021 review is milder. The sample is too small to generalize.
- **Snowflake support pays well with management friction:** two reviews (2024, 2025) plus one uncertain harsh account.
- **Snowflake requires night, weekend and holiday on-call:** several postings (employer, consistent).

### Inferences
- Databricks Sr DSE is the most direct "next rung" for an AWS SE II who wants the designated-customer side: similar duties, a higher pay ceiling, a modest travel requirement (about 20%), and a coding bar the AWS posting does not set.
- Snowflake's support base (about $142K in one 2025 offer) sits near the top of the AWS SE II band. Its explicit pager duty is comparable to or heavier than AWS's follow-the-sun model.

### Gaps
- I found no US first-hand DSE account (Databricks or Snowflake) describing accounts per engineer, travel in practice, on-call or promotion. I found no Snowflake DSE pay.

## 7. Observability, database and network companies: Datadog, MongoDB, Cloudflare

### Takeaway
All three run global support teams with weekend coverage. Their first-hand reviews (2022–2026) share a pattern: good for early-career learning, then strain as the companies scaled.
- **Datadog:** metric pressure, MTTR targets and "quality to quantity".
- **MongoDB:** long ramp-up, and one 2024 account of micromanagement and a PIP.
- **Cloudflare:** a small team with a high workload, plus recent layoffs.

The Datadog title has changed. Its support engineers now carry the "Technical Support Engineer" title inside the Technical Solutions organization; "Technical Solutions Engineer" shows up mainly in 2022–2023 reviews.

### Cited Findings
**Datadog**
- [Employer] Datadog's Technical Solutions organization covers pre-sales (Sales Engineering), post-sales (Support Engineering, Technical Account Management, Services Architects, Technical Enablement) and operations. The careers page never uses the title "Technical Solutions Engineer". — [Datadog Careers](https://careers.datadoghq.com/technical-solutions/)
- [Employer] Support postings (Technical Support Engineer 1–3, including "Premier" versions):
  - Work comes through tickets, live chat and screen-share.
  - A Level 1 posting (Dublin, non-US) requires weekend availability on a rotating schedule.
  - Level 3 Premier handles Premier customers by phone, chat and ticket, takes escalations and mentors others, and asks for 5+ years of multi-channel support at a PaaS, IaaS or SaaS company.
  - A separate Technical Escalations Engineer track exists.
  — [Datadog Careers L1](https://careers.datadoghq.com/detail/7979808/); [L3 Premier copy](https://www.indexventures.com/startup-jobs/datadog/technical-support-engineer-3-premier-san-francisco/); [Escalations Engineer](https://careers.datadoghq.com/detail/6891394)
- [Pay data, employer] Level 2 Premier in Denver: $81,000–$119,000. Level 3: $96,000–$128,000. — [Posting copy](https://www.indexventures.com/startup-jobs/datadog/technical-support-engineer-2-premier-denver-1/); [Greenhouse](https://boards-api.greenhouse.io/v1/boards/datadog/jobs/7758574)
- [Independent, snippets, reviews dated 2022–2026 per the search summary]:
  - Constant pressure to jump on customer calls and resolve issues quickly.
  - The culture shifted "from quality to quantity" as the company grew ("A changing culture", Technical Solutions Engineer).
  - Management leans heavily on metrics, and the role suits newer engineers better than experienced ones ("Great for new engineers, not so great for experienced ones", Senior Technical Support Engineer).
  - Advice to leaders: stop setting unachievable MTTR targets.
  - Frequent departures, with concerns acknowledged but not acted on (2023).
  - Growth depends on the person's own initiative.
  - Pay is called low by some reviewers; others say stock and perks are the draw.
  - Other titles: "TSE's are hurting", "Terrible Growing Pains", "Great people/Management needs a lot of work", "Your mileage may vary" (TSE II).
  - No snippet mentions on-call.
  — [Glassdoor](https://www.glassdoor.com.au/Reviews/Employee-Review-Datadog-E762009-RVW77255765.htm); [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-Datadog-E762009-RVW89804302.htm); [Glassdoor](https://www.glassdoor.co.uk/Reviews/Employee-Review-Datadog-E762009-RVW80395270.htm); [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-Datadog-E762009-RVW68626423.htm); [Glassdoor](https://www.glassdoor.ie/Reviews/Employee-Review-Datadog-E762009-RVW69148234.htm); [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-Datadog-E762009-RVW84693257.htm)

**MongoDB (Technical Services Engineer)**
- [Employer, older] MongoDB blog, Jan 21, 2021 (a VP of Technical Services interviewed):
  - TSEs give customers on-demand expertise across the server, drivers and Atlas.
  - The team is global, and issues pass between regions.
  - Engineers build internal tools, such as telemetry visualization and pipelines that propose diagnoses.
  - The team mixes early-career hires with 20–30-year veterans, including former startup CTOs and founders.
  - Average tenure is about 5 years.
  - Training includes a learning platform, internal talks, paid courses and conference stipends.
  — [MongoDB blog](https://mongodb.com/blog/post/how-mongodbs-technical-services-team-solves-customers-complex-problems)
- [Employer, snippets] Postings ask for 5+ years of cloud and on-premises administration (one) or 7+ years in databases (senior), and one mentions working weekends or outside business hours. — [Posting copy](https://builtin.com/job/technical-services-engineer/9861611); [Posting copy](https://builtin.com/job/engineer/senior-technical-services-engineer/334617)
- [Independent, snippets]
  - 2024 (1.0/5): "Micromanagement, PIP, very stressful environment", with extra hours expected as normal. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-MongoDB-E433703-RVW90149981.htm)
  - 2024: plenty of resources, training sessions and mentorship. — [Glassdoor](https://www.glassdoor.com/Reviews/Employee-Review-MongoDB-E433703-RVW93547525.htm)
  - 2025 (Technical Support Engineer): high stress and heavy workload. Which page carries this review is approximate. — [Glassdoor](https://www.glassdoor.co.in/Reviews/Employee-Review-MongoDB-E433703-RVW99962077.htm)
  - 2026 (Technical Services manager): trustworthy leadership and a collaborative culture. — [Glassdoor](https://www.glassdoor.co.in/Reviews/Employee-Review-MongoDB-E433703-RVW102165771.htm)
  - Older (2017–2020): reviews call it a career-changing move and a flexible, challenging place. — [Glassdoor](https://www.glassdoor.ie/Reviews/Employee-Review-MongoDB-E433703-RVW31361030.htm)
  - Interview reports mention Linux, databases and troubleshooting scenarios such as a slow database or network issues; one older (2016) candidate felt the process suited juniors more than seniors. — [Glassdoor](https://www.glassdoor.com/Interview/MongoDB-Interview-E433703-RVW77396361.htm); [Glassdoor](https://www.glassdoor.ca/Interview/MongoDB-Interview-E433703-RVW9249515.htm)

**Cloudflare (Customer Support Engineer, Solutions Engineer)**
- [Employer, older (about 2021)] Cloudflare TV "Between Two Clouds":
  - The customer support team had about 120 people worldwide, ran 24/7 follow-the-sun, and worked mostly through email tickets.
  - Managers value Bash, the command line and curl, and train heavily on curl and dig.
  - Support engineers went on to start support teams in new offices.
  — [Cloudflare TV, the show's archived page](https://web.archive.org/web/20260716074329/https://cloudflare.tv/shows/between-two-clouds-a-look-inside-cloudflare-support) (the link is the show and not one episode, because the episode's address names an employee)
- [Employer, snippet] A Cloudflare blog post by a former security consultant turned Solutions Engineer describes self-directed work with its own pipeline and objectives, and early months that took a lot of energy to keep pace. — [Cloudflare blog](https://blog.cloudflare.com/1-year-and-3-months-working-at-cloudflare-how-is-it-going-so-far)
- [Independent, snippets]
  - Technical Support Engineer review titled "High workload, low number of people on the team" (date not shown). — [Glassdoor](https://www.glassdoor.ca/Reviews/Employee-Review-Cloudflare-E430862-RVW97222267.htm)
  - Solution Engineer review (2024): flexible work from home, but a political sales side with heavy turnover. — [Glassdoor](https://www.glassdoor.com.au/Reviews/Employee-Review-Cloudflare-E430862-RVW89216385.htm)
  - Engineering reviews (about 2026): "uncertain future after layoffs", with balance possibly worsening after engineering layoffs. — [Glassdoor](https://www.glassdoor.co.in/Reviews/Employee-Review-Cloudflare-E430862-RVW104080168.htm)
  - Blind's company-wide balance score is 3.7/5 from 334 reviews, described as very dependent on the organization. — [Blind reviews](https://www.teamblind.com/company/cloudflare/reviews)

**Pattern tally**
- **Metric pressure and growing pains (Datadog):** about six separate reviews (2022–2026). The disagreement is that some see it as good for early-career learning.
- **MongoDB:** about three negative reviews (two 2024, one 2025) against about three positive ones (2024–2026). The split is roughly even.
- **Cloudflare:** two support or SE reviews (2024 and undated) point to workload and politics. Layoff concerns appear in at least two engineering reviews (about 2026).

### Inferences
- Support at these companies is narrower than AWS SE II: one product family rather than several AWS services. Datadog's posted support pay ($81K–$128K for L2–L3) is at or below the AWS SE II band. These jobs are lateral or downward moves on pay but can give deep product expertise.
- Cloudflare's Solutions Engineer and Datadog's Sales Engineer are pre-sales, quota-adjacent roles, a track change rather than a support step.

### Gaps
- I found no MongoDB or Cloudflare pay data, no Cloudflare support account from 2024–2026 with dates, and no on-call details from independent Datadog or MongoDB accounts.

## 8. Forward-deployed engineers: Palantir, OpenAI, Anthropic and Google Cloud applied AI

### Takeaway
FDE work is software engineering done with and at customers: scoping, building and shipping production systems. In 2025–2026 it is AI-agent work at OpenAI, Anthropic and Google.
- **Travel:** postings put it at 25–50% (Palantir ranges from 25% up to 70–90% for some teams).
- **Hours:** one 2025 account says 50–60 hours a week while deployed.
- **Pay:** most posted ranges run above AWS SE II: $162K–$280K at OpenAI NYC, $174K–$252K for Google FDE III, and $200K–$400K at Anthropic depending on level. The exception is Google's May 2026 New York and Atlanta applied AI FDE range of $127K–$183K, which overlaps the AWS band. Blind and the Pragmatic Engineer say FDE pay runs at or below SWE pay.

First-hand accounts of the job itself are scarce for OpenAI, Anthropic and Google. Most evidence is employer content.

### Cited Findings
**Cross-company (secondary)**
- [Press/secondary] The Pragmatic Engineer, Aug 12, 2025 (free since Nov 2026):
  - FDEs embed with customers, scope problems and build on customer infrastructure.
  - Palantir FDEs alternate between debugging and configuration at customer sites, back-office code and planning, and internal communication.
  - Palantir expects about 25% of time onsite and hires people about a year out of college.
  - OpenAI's scoping phase involves a couple of days onsite, and delivery a few days a week.
  - Pay is about the same as or slightly below SWE pay, per a compensation coach at a defense-tech startup, as cited by a Levels.fyi co-founder.
  - Alumni paths: many Palantir FDEs moved into core product engineering, product leadership, running enterprise verticals, or founding companies.
  - A 2026 update says FDE listings rose about fourfold in 12 months, most FDEs now do little platform work, and the role has drifted toward a blend of AI-focused solutions architect and product engineer.
  - The article does not mention Anthropic, hours or on-call.
  — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)

**Palantir**
- [Employer, snippets] Forward Deployed Software Engineer postings: travel up to 25% (Denver), 25–50% preferred (another posting), 25–75% (Tactical Edge), and 70–90% across Europe (NATO). New-graduate US Government postings exist. — [Lever](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37); [Lever](https://jobs.lever.co/palantir/3d0d9d92-0321-4459-a17d-fa1a76636a43); [Lever](https://jobs.lever.co/palantir/73d1a90c-162d-4cb6-9e0c-4c8de9561ad0)
- [Independent] Blind, Apr 30–May 1, 2025, about a commercial-side role: a commenter listing Torc Robotics, not clearly a Palantir insider, said hours depend on the project, averaging about 50–60 a week while deployed and about 40 otherwise, and to "expect to grind". — [Blind](https://www.teamblind.com/post/palantir-fde-wlb-otxwnkyj)
- [Independent, older] Blind, May 2022 (several Palantir-listed commenters):
  - Learning on the job is expected and asking questions is encouraged; recommended skills are Spark, SQL, Java and TypeScript.
  - Travel is optional and available on request, including relocations of a few months to places such as Japan or Korea. One Palantir commenter said such relocations are harder to arrange now.
  - One commenter called the role fun.
  — [Blind](https://www.teamblind.com/post/new-grad-fdse-palantir-what-to-expect-b7uazit2)
- [Independent, snippet] A DC-area thread says travel is mostly local, and work-life balance is worse on cleared (security-clearance) work. — [Blind](https://www.teamblind.com/post/palantir-forward-deployed-software-engineer-dc-psrx4hzm)

**OpenAI**
- [Employer] OpenAI page, Oct 22, 2026, by its Head of Forward Deployed Engineering (who founded the team in early 2025):
  - FDEs close the "deployment gap" between what models seem able to do and what customers can rely on. They make successes repeatable with the Product team and take model shortfalls to Research.
  - Examples: about 15 FDEs took 10+ use cases at a semiconductor customer to production in 3–6 months. Moving to a shared Codex-based setup removed about 90% of the custom code per project, and extending one deployment to a second team took a day. A telecom voice agent improved from about 60% to 90%+ on evaluations over six months.
  - Teams mix generalists and domain experts.
  - The page says nothing on hours, travel share or career paths.
  — [OpenAI](https://openai.com/index/forward-deployed-engineering-means/)
- [Employer, snippets] OpenAI postings:
  - Customer onsite time is often 25–50%, sometimes more.
  - San Francisco is hybrid with up to 50% travel.
  - The New York range is $162K–$280K plus equity.
  - Scope runs from discovery and scoping through production rollout, with hands-on coding.
  - Related tracks include FDE Platform, Technical Deployment Lead, Forward Deployed Software Engineer and FDE manager.
  — [OpenAI Careers](https://openai.com/careers/forward-deployed-engineer-%28fde%29-sf-san-francisco/); [OpenAI Careers](https://openai.com/careers/forward-deployed-engineer-%28fde%29-nyc-new-york-city/)
- [Independent] Blind (Jul 30–Oct 16; the year is not shown but must be 2025 or later because the team formed in 2025): an Apple-listed SWE with 7 years' experience and about $325K total pay was steered from a filled backend SWE opening to FDE. They said reviews online are mixed and that FDE pays about $50K less than SWE (unverified). An Amazon-listed user reported recruiter outreach for the role. — [Blind](https://www.teamblind.com/post/openai-forward-deployed-engineer-vs-backend-software-engineer-8o6oiblj)
- [Press] CIO Dive (May 14, 2026) reports that OpenAI acquired Tomoro, bringing about 150 FDEs into a standalone AI consulting business formed with Bain, Capgemini and McKinsey. — [CIO Dive](https://www.ciodive.com/news/google-cloud-forward-deployed-engineering-jobs/820233/)

**Anthropic**
- [Employer] An FDE posting on the Applied AI team (Munich, non-US, undated):
  - FDEs embed with strategic customers to build production applications with Claude inside customer systems.
  - Deliverables include MCP servers, sub-agents and agent skills. FDEs also codify repeatable patterns and feed insights back to Product and Engineering.
  - Travel to customer sites is 25–50%.
  - Requirements: 8+ years in a technical customer-facing role, production work with large language models (LLMs), including prompting, agents, evaluations and deployment at scale, and strong Python.
  — [Greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/5391016008)
- [Employer, aggregator snippets] US-related postings:
  - Requirements: 4+ years in a technical customer-facing role, or SWE with consulting experience. Former technical founders are encouraged. FDE or professional-services experience and financial-services or healthcare backgrounds are pluses.
  - Pay: one FDE posting lists $200K–$300K; Staff FDE $280K–$320K; FDE, Custom Agents $280K–$400K.
  — [Built In](https://builtin.com/job/forward-deployed-engineer/7698230); [Index Ventures](https://www.indexventures.com/startup-jobs/anthropic/staff-forward-deployed-engineer/); [General Catalyst](https://jobs.generalcatalyst.com/companies/anthropic/jobs/69414582-forward-deployed-engineer-custom-agents)
- [Independent, snippets, dates not shown] Blind candidate threads:
  - One candidate interviewing for Applied AI Engineer (pre-sales) received an FDE offer (post-sales) instead.
  - A commenter said Anthropic has many made-up titles.
  - Candidates also interviewed for FDE roles at Sierra and Harvey.
  - One candidate passed the technical round and was rejected.
  - An unverified third-party site claims FDE hiring was paused as of Jul 2026.
  - These accounts describe hiring, not the job.
  — [Blind](https://www.teamblind.com/post/anthropic-interview-applied-ai-forward-deployed-type-role-yepbq8wa); [Blind](https://www.teamblind.com/post/anthropic-applied-ai-fde-n2wq4ncf); [Blind](https://www.teamblind.com/post/anthropic-fde-interview-r4ooaqug)

**Google Cloud applied AI FDE**
- [Press] CIO Dive, May 14, 2026:
  - Google Cloud is building an AI-focused FDE unit inside its go-to-market organization to move enterprises from AI pilots to production.
  - It had 59 distinct roles open, including about a dozen applied AI FDE roles in New York and Atlanta at a base of $127K–$183K.
  - Google Cloud's CEO said Google is investing in more FDEs to scale customer AI transformation.
  - An analyst (opinion) said FDEs are typically on site for at most a month.
  — [CIO Dive](https://www.ciodive.com/news/google-cloud-forward-deployed-engineering-jobs/820233/)
- [Employer, snippets] 2026 postings (Apr–Aug):
  - The FDE is the "Agent Engineer" and main driver of customers' key AI initiatives on Gemini and Vertex AI. They provide "white-glove" deployment and feed field insights into the product roadmap.
  - Levels I–IV. II asks for 2 years of Python development; IV asks for about 8 years.
  - III pays $174K–$252K plus equity. II involves travel up to 50%.
  - Skills include Terraform-based agent deployment, multi-agent systems and MCP servers.
  — [Posting copy III](https://jobs.anitab.org/companies/google-24698/jobs/79917555-forward-deployed-engineer-iii-google-cloud-applied-ai); [Posting copy II](https://jobs.anitab.org/companies/google-24698/jobs/76651256-forward-deployed-engineer-ii-applied-ai-cloud)

**Pattern tally**
- **Heavy travel and onsite time:** many employer postings (Palantir, OpenAI, Anthropic, Google; 2025–2026) and the Pragmatic Engineer (2025). The disagreement: a 2022 Palantir account calls travel optional, and an analyst says stints usually last at most a month.
- **Long hours while deployed:** one 2025 account, not clearly from an insider. Thin.
- **FDE pay at or below SWE pay:** two sources (Blind, 2025 or later; the Pragmatic Engineer's cited coach, 2025). Posted FDE ranges are still far above the AWS SE II band.

### Inferences
- The AWS SE II posting's required AI-agent building and its preference for FDE backgrounds point toward this market. For an AWS support engineer, FDE is a realistic move only with solid production coding (Python), LLM or agent projects in production, and tolerance for 25–50% travel. Google FDE I/II (2 years of Python) and Palantir's new-grad-level hiring set the lowest bars found. Anthropic's postings ask for 4–8+ years.
- The FDE label covers different jobs: Palantir's data-platform deployment, OpenAI's eval-driven agent delivery and consulting arm, and Google's go-to-market-embedded "Agent Engineer". Accounts from one company should not be applied to the others.

### Gaps
- I found no first-hand day-to-day account from a current OpenAI, Anthropic or Google FDE. A widely circulated former-Palantir essay was rate-limited (429) and not read. On-call expectations for FDEs are not documented anywhere I found.
- Levels.fyi's FDE title page reported no FDE pay page when fetched on Dec 16, 2026. The sibling note cites a Dec 15, 2026 reading of a US median of $227,910 from 176 reports, and third-party Palantir medians near $211K–$213K. Neither was re-verified here (sibling note F13).

## 9. Comparison with AWS Support Engineer II: workload, on-call, culture, skills and where people go next

### Takeaway
The peer jobs that look most like AWS support (Google TSE, Microsoft and vendor-staffed Azure support, Oracle OCI support, and support at Snowflake, Datadog, MongoDB and Cloudflare) report the same pressures employees describe at AWS: case metrics, weekend or night rotations, and a hard road into software engineering. Outsourcing and layoffs add insecurity at Google, Microsoft and Oracle.

The designated or advisory jobs pay more on paper and are the natural next step from the SE II's advisory duties: Databricks and Snowflake DSE, Microsoft Escalation Engineer, Technical Advisor and CSA, and Google TAM (the one recent account of GCP TAM is negative). FDE jobs pay the most and match the posting's AI requirement, but they demand production coding and 25–50% travel.

### Cited Findings
**AWS baseline (older and partly non-US; employee testimony on AWS is thin)**
- [Employer] SE II posting: follow-the-sun model; 24x7 business-critical incident experience preferred; Well-Architected reviews, game days and executive briefings; building with AI and AI agents required; base $95,600–$160,000. — [Amazon](https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering) (see sibling note F1, F7, F8)
- [Independent, older, non-US] Blind, Apr 19, 2022 (an AWS India Cloud Support Engineer II, CSE-2, with 15 months' tenure):
  - About 60% of the day goes to cases, calls and chats; afternoons go to projects, certifications, internal tools, interviewing and articles.
  - Engineers are not called back after their shift if high-severity cases are handed over properly.
  - Work-life balance is "pretty nice" but depends on team and manager.
  — [Blind](https://www.teamblind.com/post/how-is-work-life-balance-as-an-aws-cloud-support-engineer-mkctm3d4)
- [Independent, older] Blind, Sep 2020: an Amazon-listed commenter put expectations at about 40 cases a month and a CCR of 4.7 or higher, and said PIPs exist across all Amazon orgs. — [Blind](https://www.teamblind.com/post/does-pip-happen-at-aws-cloud-support-roles-kcm4nmkd)
- [Independent, older, non-US] Dec 2021: an AWS CSE taking a Google TSE offer found it paid more than AWS and said Google's recruiters promised no metric-chasing. — [Blind](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp)
- [Press, context] Amazon has cut about 30,000 jobs since fall 2025 (Computerworld, Jul 2026). — [Computerworld](https://www.computerworld.com/article/4193532/microsoft-bets-that-enterprise-ai-needs-engineers-not-bigger-sales-teams-2.html)

**Workload and metrics**
- Case metrics are the common thread in support jobs:
  - AWS (2020): about 40 cases a month and CCR at or above 4.7.
  - Google TSE (2021): 8+ cases a day, hourly P1 updates and third-party quality checks; a 2023 Googler said it had gotten worse.
  - Datadog (2022–2026): MTTR targets and quantity over quality.
  - Databricks support (about 2024–2025): metrics and productivity over people.
  - MongoDB (2024): micromanagement and a PIP. Snowflake (2025): micromanagement.
  - Sources are in sections 3, 6 and 7. — [Blind Google TSE](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp); [Glassdoor Datadog](https://www.glassdoor.com/Reviews/Employee-Review-Datadog-E762009-RVW89804302.htm); [Glassdoor Databricks](https://static.glassdoor.es/Reviews/Employee-Review-Databricks-E954734-RVW92685292.htm)
- Advisory and designated roles carry fewer accounts but broader scope. A Google TAM (Dec 2025) describes one person doing the work of three or four. Microsoft CSAs are judged on consumption and ACR. — [Blind GCP TAM](https://www.teamblind.com/post/gcp-tam-role-evaluation-and-wlb-fr6uqcwp); [Microsoft CSA posting copy](https://www.dice.com/job-detail/e65d3d83-f5e2-4474-b44e-ae6489f62c67)

**On-call, shifts and travel**
- Support jobs:
  - Snowflake requires pager rotations on nights, weekends and holidays.
  - Datadog L1 requires a rotating weekend schedule (Dublin posting).
  - Oracle OCI support has a weekend rotation (India posting), and general Oracle support reviews mention night and weekend rotations.
  - MongoDB postings mention weekends.
  - Cloudflare ran 24/7 follow-the-sun (about 2021).
  - Sources: [Snowflake posting copy](https://builtin.com/job/senior-staff-cloud-support-engineer-sql/3366156); [Datadog L1](https://careers.datadoghq.com/detail/7979808/); [Oracle posting copy](https://jobs.anitab.org/companies/oracle-2-2edaf908-7a2f-4ec2-a440-aed90715dc36/jobs/56105075-principal-cloud-support-engineer-oci-multicloud-support); [Cloudflare TV, the show's archived page](https://web.archive.org/web/20260716074329/https://cloudflare.tv/shows/between-two-clouds-a-look-inside-cloudflare-support)
- Advisory and pre-sales jobs: Databricks Sr DSE involves about 20% travel. Google CE hours stretch across time zones (2018). — [Databricks](https://databricks.com/company/careers/engineering/sr-designated-support-engineer-7839474002); [Blind](https://www.teamblind.com/post/google-customer-engineer-role-feedback-mf0ryvtn)
- FDE jobs:
  - Travel is 25–50% at OpenAI, Anthropic and Google, and 25–90% at Palantir depending on the team.
  - One 2025 account gives 50–60 hours a week while deployed.
  - No FDE on-call is documented.
  — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers); [Blind Palantir](https://www.teamblind.com/post/palantir-fde-wlb-otxwnkyj); [Anthropic posting](https://job-boards.greenhouse.io/anthropic/jobs/5391016008)

**Culture and management**
- "Depends on team and manager" recurs for AWS (2022), Microsoft (undated), Google CE (2022), Cloudflare (company-wide) and OCI (developer threads). — [Blind AWS](https://www.teamblind.com/post/how-is-work-life-balance-as-an-aws-cloud-support-engineer-mkctm3d4); [Fishbowl Microsoft](https://www.fishbowlapp.com/post/dear-microsoft-fishes-how-is-work-pressure-in-level-58-support-engineer-roles-please-put-some-light-on-the-culture-and); [Blind Google Cloud](https://www.teamblind.com/post/work-life-balance-at-google-cloud-rtkqylax); [Blind Cloudflare reviews](https://www.teamblind.com/company/cloudflare/reviews)
- Outsourcing is reported at Microsoft (2023–2025) and Google (2022, 2025). — [Blind Azure](https://www.teamblind.com/post/dealing-with-azure-support-is-horrendous-dmc250qw); [Blind GCP TAM](https://www.teamblind.com/post/gcp-tam-role-evaluation-and-wlb-fr6uqcwp)
- Layoffs are reported at Microsoft (2025–2026), Google support (2022), Oracle (2026), Amazon (2025–2026) and Cloudflare (about 2026). — [Computerworld](https://www.computerworld.com/article/4193532/microsoft-bets-that-enterprise-ai-needs-engineers-not-bigger-sales-teams-2.html); [DCD](https://datacenterdynamics.com/en/news/google-restructuring-and-laying-off-google-cloud-support-staff-as-it-buys-mandiant-for-54-billion); [Glassdoor Cloudflare](https://www.glassdoor.co.in/Reviews/Employee-Review-Cloudflare-E430862-RVW104080168.htm)

**Skills and backgrounds**
- Support jobs test troubleshooting fundamentals:
  - DNS, the OSI model, TCP and VPN for Azure support.
  - SQL and OLAP vs OLTP for Snowflake.
  - Linux, databases and slow-database or network scenarios for MongoDB.
  - curl, dig and Bash for Cloudflare.
  - Sources are in sections 1, 6 and 7.
- Designated and advisory jobs add advising executives and architects. Databricks also requires 3 years of application coding.
- FDE jobs require production software engineering, mostly Python, plus LLM or agent production experience (Anthropic, Google, OpenAI).
- The AWS SE II requires AI-agent building, an overlap with FDE hiring (sibling note F8).

**Where people go next**
- From Google TSE, SWE is described as nearly impossible. SRE is possible through an interview or Mission Control; one poster did it (2021).
- From Microsoft support, SWE is reported as hard (undated). From Microsoft CSA, people move to SE, TS or SSP roles (undated).
- From Google CE, the exits are PM or TPM; returning to development is hard (2018).
- MongoDB TSE tenure averages about 5 years, with skills portable to other roles (employer, 2021).
- From Palantir FDE, people go to product engineering, leadership and founding companies (2025 secondary).
- One Google Cloud insider suggests treating GCP TAM as a one-year resume line (Dec 2025).
- Sources: [Blind Google TSE](https://www.teamblind.com/post/google-tsetechnical-solutions-engineer-review-a1p0htjp); [Blind Microsoft](https://www.teamblind.com/post/support-engineer-to-swe-transition-oruivqba); [Blind CSA](https://www.teamblind.com/browse/CSA-13286?page=1); [MongoDB blog](https://mongodb.com/blog/post/how-mongodbs-technical-services-team-solves-customers-complex-problems); [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers); [Blind GCP TAM](https://www.teamblind.com/post/gcp-tam-role-evaluation-and-wlb-fr6uqcwp)

**Pay (posted base unless noted; levels, locations and dates differ, so this is not like for like)**
| Role | Pay | Source |
| --- | --- | --- |
| AWS SE II | $95.6K–$160K | Amazon posting |
| Datadog support L2 / L3 | $81K–$119K / $96K–$128K | Postings |
| Microsoft Escalation Engineer / CSA IC4 | $106.4K–$203.6K | Postings |
| Microsoft CSA IC5 | $130.9K–$251.9K | Posting |
| Snowflake Sr Cloud Support Engineer | $142K + 15% bonus (one 2025 offer) | Blind |
| Databricks Sr DSE | $141.7K–$250.8K | Posting |
| Google FDE (applied AI, NY/Atlanta) | $127K–$183K (May 2026) | CIO Dive |
| Google FDE III | $174K–$252K | Posting |
| OpenAI FDE (NYC) | $162K–$280K | Posting |
| Anthropic FDE | $200K–$300K | Aggregator |
| Anthropic Staff FDE | $280K–$320K | Aggregator |
| Google "Solutions Engineer" (Levels.fyi) | $155.7K median total pay | No sample size shown |

All sources are cited in the sections above.

### Inferences
**Synthesis of sections 1–8: realistic moves from AWS SE II**
- **Lateral moves (similar duties, similar or slightly better pay):**
  - Microsoft Escalation Engineer or Technical Advisor (Microsoft-employed): the best like-for-like match, with a higher IC4 ceiling.
  - Snowflake Senior Cloud Support Engineer: pay near the top of the AWS band, with explicit pager duty.
  - Google TSE: possibly better pay, but recent accounts describe tight metrics, shrinking scope and outsourcing.
  - Oracle OCI support: thin evidence, mixed reviews and large 2026 layoffs.
- **Lateral or down:**
  - Datadog, MongoDB and Cloudflare support: narrower product scope; Datadog's posted pay is at or below the AWS band.
  - Vendor-staffed Azure support: lower status and quality complaints.
- **Step up (designated or advisory):**
  - Databricks Sr DSE: the closest match to the SE II's designated-customer advisory work, at higher pay. It needs 5+ years customer-facing and 3 years of coding.
  - Snowflake DSE.
  - Microsoft CSA IC4/IC5: sales-adjacent and judged on consumption metrics.
  - Google TAM: treat with caution given the Dec 2025 account.
  - AWS's own TAM (L6) and SE III (L6) ladders, per the sibling note F5 and F14.
- **Stretch (track change toward engineering):**
  - Google FDE I/II, OpenAI, Anthropic and Palantir FDE. These fit the posting's AI-agent requirement best and pay most. They need a strong Python and production-coding record, LLM or agent work in production, and 25–50% travel. Accounts suggest longer hours while deployed. FDE is also the route out of support that accounts describe as most open; the alternative routes into SWE are described as hard.
- **Different track (pre-sales):**
  - Google CE, Cloudflare Solutions Engineer and Datadog Sales Engineer. These carry quota or sales pressure and suit someone heading toward solutions architecture or sales engineering.

**Workload comparison caution:** the per-case figures (AWS 2020 vs Google 2021) are from single accounts and older. They show tighter metrics at Google TSE in 2021, not a current comparison.

### Gaps
- I found no level-matched total-pay comparison with sample sizes, and no data on how often AWS support engineers move to any of these roles.
- I found no 2024–2026 US first-hand accounts for Microsoft support (employees), Microsoft CE or CSA, Google TSE or CE, OCI support, Databricks or Snowflake DSE, or the FDE job itself at OpenAI, Anthropic or Google.
- These sources were blocked: Glassdoor, Fishbowl and Redmond Magazine (403) and the former-Palantir essay (429). Reddit was not fetched, and YouTube day-in-the-life videos were not reviewed, so their accounts are missing.
- Several Blind CSA, Microsoft and Anthropic items are search snippets with no visible date.
