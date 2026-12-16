# Evaluation: Vantage Data Centers - Data Infrastructure and Systems Specialist, NA

**Date:** 2026-12-15
**Via:** none (direct application)
**Archetype:** Data, Analytics and Automation (target rank 2), in data center operations
**Score:** 4.2/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648
**PDF:** output/003-vantage-data-centers-cv-yong-nan-chang-2026-12-15.pdf
**Verification:** active (check-liveness.mjs, 2026-12-15); JD text read from the public Workday API record (canApply: true)
**Requisition:** R25648
**Location note:** the posting header says Denver, CO, but the body lists Ashburn, VA among four hybrid sites (3 days on site, 2 flexible). Confirm Ashburn with the recruiter.

**Apply.** The core of the role (SQL, Python, Bash, and data validation for a data center operator) matches cv.md and the candidate's second-ranked archetype, with no hard stops and High Confidence legitimacy.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Data, Analytics and Automation (rank 2 in modes/_profile.md), in the sub-case the profile marks as best: data center or infrastructure operations |
| Domain | Enterprise operational data: energy metering and utility billing data at a data center operator |
| Function | Build and run SQL, data pipelines, and automation; support monthly billing cycles and new-building onboarding |
| Seniority | Mid-level (stated), 3 to 6 years |
| Remote | Hybrid: 3 days on site, 2 flexible. Sites: Denver, CO; Ashburn, VA; New Albany, OH; Santa Clara, CA |
| Team size | Not stated. The role supports the Utility Billing team inside Business Operations and works with DBA, GSD, Construction, Site Operations, and Automation teams |
| Culture screen | pass. The one required criterion is a practical interview. Glassdoor interview reviews found in one search describe an HR chat, a hiring manager conversation, sometimes a technical screen, and questions about past experience; none of the reviews read mention algorithm rounds. Not confirmed for this role |
| TL;DR | A mid-level SQL and Python role that keeps Vantage's meter and billing data correct from building systems to monthly customer bills, hybrid from one of four sites including Ashburn |

**Location check (modes/_profile.md, Hard Limit 1):** Ashburn is on the candidate's OK list, so the hybrid schedule passes if the hire is based there. The ATS record backs the body text: Workday lists additional locations VA11, OH11 and CA11, and a [Data Center Frontier article](https://www.datacenterfrontier.com/cloud/article/11429747/vantage-data-centers-powers-up-new-campus-in-ashburn) names VA11 as the first building of Vantage's Ashburn campus. The posted pay uses Colorado market data. Flag: confirm Ashburn with the recruiter.

**Work authorization:** ➖ Not needed. The role is in the United States, which is in `authorized_in`, and the JD says nothing about sponsorship, citizenship, or clearances.

**Dealbreaker gate:** no hit. All eight hard rules were checked against the JD text. The Ashburn site is inside the commute limit. There is no citizenship or clearance language. The 3+ year requirement covers PostgreSQL, MySQL, MariaDB or SQL Server, which is outside the three excluded areas (cloud architecture, program management, critical facilities engineering). The level is mid with a $110,000 - $115,000 base. The work is data and software, with generic physical demands (occasional lifting up to 25 pounds). No LeetCode signal. Travel is not stated. The employer is not Amazon or AWS.

**Geo-mismatch:** no flag. The location field names an office city, so the remote-versus-attendance check does not apply.

## B) Match with CV

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| 3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server | critical (structural) | ⚠️ Partial | Job Requirements, bullet 2 (bold): "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server." | Dated work on these engines is under 3 years: "Improved data warehouse performance by 20% and built automated ETL pipelines for Microsoft SQL Server." (Yatta Ops, Dec 2021 to Apr 2022); Azure Synapse Analytics loads at Stampin' Up! (May 2022 to Aug 2023); PostgreSQL appears only under Skills |
| Intermediate to advanced SQL for reporting, validation, troubleshooting, and reconciliation | critical (structural) | ✅ Strong | Job Requirements, bullet 3, repeated across Essential Job Functions, e.g. "Develop and optimize complex SQL queries for high-volume interval meter-data analysis" | "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks." Also SQL Server ETL (Yatta Ops) and SparkSQL (Skills) |
| 3 to 6 years supporting production databases, data systems, or data-intensive applications | critical (structural) | ✅ Strong | Job Requirements, bullet 2 (bold): "3 to 6 years of relevant experience" | At the floor of the range: Yatta Ops and Stampin' Up! (Dec 2021 to Aug 2023), the Volvo Cars Spark platform (Aug 2024 to Mar 2026), and Aden: "Developed the backend API and data pipelines to handle high-throughput enterprise data." Summary: "4+ years of experience" |
| Python and Bash for automation and backend services | critical (structural) | ✅ Strong | Job Requirements, bullet 5: "Working proficiency in Python and Bash"; Software Development and Automation section | "Built a tool-calling LLM agent in Python (FastAPI, LiteLLM, Claude and GPT)"; "parallel automation scripts in C#, Bash, and SQL" |
| Pipeline monitoring, validation, discrepancy investigation, and root-cause analysis | critical (structural) | ✅ Strong | Data Pipeline Monitoring and Quality Assurance section (5 bullets); Job Requirements, bullet 7 | "troubleshooting lost rows led to parallel 2-page PDF windows, which raised rows read from a 300-unit rent roll from 40 to all 301"; Great Expectations checks (Stampin' Up!) |
| Hybrid: 3 days on site at one of four sites | critical (stated) | ➖ N/A | "(3 days on site required, 2 days flexible)" | Ashburn is on the OK list in modes/_profile.md (Hard Limit 1). The header says Denver, CO: confirm Ashburn |
| Experience in Golang and/or Java | high (structural) | ❌ Missing | Job Requirements, bullet 5: "with experience in Golang and/or Java" | Not in cv.md. Closest: C# and .NET (Skills; Stampin' Up! scripts) |
| GitHub, Azure DevOps, Azure Data Lake, CI/CD, and Liquibase | high (structural) | ⚠️ Partial | Job Requirements, bullet 6; "Maintain GitHub-hosted tools and automations, including Azure Data Lake integrations" | Azure Data Lake Storage: "into Azure Synapse Analytics and Azure Data Lake Storage"; CI/CD: "reviewed community pull requests and set CI/CD best practices"; Skills: GitHub Actions, SQLAlchemy, Alembic. Missing: Azure DevOps, Liquibase |
| Database tables, views, stored procedures, and functions | high (structural) | ⚠️ Partial | Data Infrastructure and Database Support section, bullet 1 | "a GCP BigQuery database of normalized CVE vulnerability data" (CrowdStrike); SQL Server warehouse work (Yatta Ops); Skills: Data Modeling, Data Warehousing. Views and stored procedures are not named |
| Monthly billing cycle support and mock bill verification | high (structural) | ⚠️ Partial | Billing Operations Support section; sample/mock billing verification named three times | No billing work in cv.md. Adjacent: "a deterministic calculation engine computes every number"; "Developed a formula-driven Excel export verified against IronCalc recalculation" (Proptimal) |
| Communication with technical and non-technical stakeholders | high (structural) | ✅ Strong | Job Requirements, bullet 10; Governance and Cross-Functional Collaboration section | Summary: "Leads teams and presents to executives and stakeholders."; "Led a 4-engineer team as technical lead and product owner: turned requirements into specs, assigned work, and reviewed code." |
| Facility data systems: BMS, Ignition, Historian, new-building commissioning | meaningful (structural) | ❌ Missing | Named in the Position Overview and in several Essential Job Functions; absent from Job Requirements | No BMS, Ignition, metering, or data center commissioning in cv.md |

+7 lower-importance requirements not listed: Microsoft Excel (met: "Developed a formula-driven Excel export verified against IronCalc recalculation"), the degree (met: B.S. Statistics (Data Science); M.Eng. Industrial Engineering & Operations Research), analytical problem solving (met), accuracy and attention to detail, handling multiple priorities, and the JD's "Results-oriented and proactive approach" line (all low signal), and the physical demands (low signal).

**Automated skill-gap check (`jd-skill-gap.mjs`):** it pulled only five capitalized words from the degree line (Data, Engineering, Science, Statistics, Computer), so its single "gap" (Computer) is noise. The table above comes from reading the JD directly. Real gaps: Golang, Java, Azure DevOps, Liquibase, BMS, Ignition, Historian, and utility billing.

### Gaps

1. **3+ years in PostgreSQL, MySQL, MariaDB or SQL Server (critical, partial).**
   - Blocker? Probably not on its own. The candidate meets the overall 3 to 6 year bar, and the posting says "Don't meet all the requirements? Please still apply". A strict recruiter screen could still filter on it.
   - Adjacent evidence: SQL Server ETL and warehouse work at Yatta Ops; Azure Synapse Analytics loads at Stampin' Up!; a BigQuery database at CrowdStrike; PostgreSQL, SQLAlchemy and Alembic under Skills.
   - Interview risk: "How many years have you worked hands-on in SQL Server or PostgreSQL?" A short dated answer reads as below the bar, and the screen can end there.
   - Mitigation: give the honest dated history, then go straight to depth (the 20% warehouse gain, the Great Expectations checks, the lost-rows fix) and offer a live SQL exercise. Before applying, ask the candidate how much PostgreSQL work the freelance projects involved, since cv.md lists PostgreSQL only under Skills. Cover-letter phrase: "I've written SQL for ETL, warehouse performance work, and data validation on Microsoft SQL Server, Azure Synapse Analytics, and BigQuery."
   - Optional project: a small public repo with a PostgreSQL schema for interval meter readings and a set of reconciliation queries (gaps, duplicates, out-of-range values).
2. **Golang and/or Java (high, missing).**
   - Blocker? Unlikely. It sits next to Python and Bash, and the services are internal tools.
   - Adjacent evidence: C# and .NET (Stampin' Up! scripts; Skills).
   - Interview risk: "Have you built anything in Go or Java?" The honest answer is no, and a hiring manager who needs Go on day one may stop there.
   - Mitigation: say no plainly, name C# as the closest typed language, and walk through Python and Bash automation in depth. Never list Go or Java on the CV. Optional: a small Go command-line tool that flags gaps in a CSV of meter intervals.
3. **Azure DevOps and Liquibase (high row, partial).**
   - Blocker? No. The JD says "such as Liquibase" and "where applicable".
   - Adjacent evidence: GitHub Actions and CI/CD practice (Aden); Azure Data Lake Storage (Stampin' Up!); Alembic schema migrations (Skills).
   - Interview risk: a question on changelogs, rollbacks, or release pipelines in Azure DevOps.
   - Mitigation: map Alembic migration files to Liquibase changelogs in the answer, and read the Liquibase basics (changesets, rollback, contexts) before the interview.
4. **Views, stored procedures, and functions (high, partial).**
   - Blocker? No. The JD says "Support the design", and the DBA team keeps administration.
   - Adjacent evidence: the normalized CVE database in BigQuery (CrowdStrike); SQL Server warehouse work (Yatta Ops); Data Modeling and Data Warehousing under Skills.
   - Interview risk: a request to write a view or a stored procedure for a billing report on a whiteboard.
   - Mitigation: practice T-SQL and PL/pgSQL views and stored procedures, and prepare to explain the CVE table design.
5. **Monthly billing cycle support (high, partial).**
   - Blocker? No. The domain is learnable, and the JD frames it as support work.
   - Adjacent evidence: "a deterministic calculation engine computes every number" and the formula-driven Excel export "verified against IronCalc recalculation" (Proptimal).
   - Interview risk: "How would you verify a mock bill for a new building?"
   - Mitigation: a 4-step answer. Confirm every meter tag maps to the right customer and table; check interval completeness for the billing period; recompute the charges independently; compare line by line with the statement and log each difference.
6. **Facility data systems: BMS, Ignition, Historian, commissioning (meaningful, missing).** Learnable on the job. Read Ignition and historian basics before the interview, and ask how meter tags flow from site to database.

## C) Level and Strategy

1. **Level detected:** the JD says mid-level with 3 to 6 years. modes/_profile.md places the candidate at entry to mid level, with about 3 full-time years (Yatta Ops, Stampin' Up!, Volvo Cars) plus freelance work since August 2023. That puts the candidate at the low end of the band, which fits the profile's "pitch one level below the ceiling" rule.
2. **Sell mid-level without stretching:**
   - "I build and check data pipelines: Spark ETL into Azure Synapse and Data Lake Storage, SQL Server ETL, and Great Expectations checks that cut validation time 50%."
   - "When data goes missing, I trace it. A rent-roll extraction was losing rows; I found the cause and got from 40 rows to all 301."
   - "I've run a 4-engineer team as technical lead and product owner, so I'm used to turning business requirements into specs."
   - Frame the freelance work as owning client data end to end, with the same review and CI/CD habits (Aden/Hive pull request reviews).
3. **If they downlevel:** accept a lower title if the base stays at or above about $100,000 (the candidate's target; the walk-away is $90,000), and ask for a 6-month review with written promotion criteria.

## D) Comp and Demand

- **Company type:** Enterprise / traditional corporate. A private data center developer and operator hiring through Workday; the hiring entity in the Workday record is Vantage Data Centers Management Company LLC. Medium confidence: formal benefits and a posted base range, no public pay bands.
- **Compensation reliability:** High for the stated Colorado base. The JD labels it "Base", lists the bonus separately, and the $5,000 range sits close to Vantage's own mid-level data engineer postings. The Virginia base is not stated, so the Ashburn figure stays unconfirmed.

| Source | Figure | Notes |
|---|---|---|
| Advertised (JD) | $110,000 - $115,000 Base + Bonus (this range is based on Colorado market data and may vary in other locations) | JD |
| Vantage mid-level data engineer postings (Denver) | $100K - $115K | Built In and The Ladders listings, per search results |
| Vantage senior data engineer postings | $130K - $160K | Built In listings, per search results |
| Salary.com, Vantage average (all roles, US) | $107,801 | Company-wide average |
| Payscale, mid-career software engineer with SQL, Ashburn | about $108.7K average; $101K - $112K (25th to 75th percentile) | Software engineer category, not data |
| Payscale, mid-career data engineer, Arlington, VA | about $117K average; $97K - $134K (10th to 90th percentile) | Neighboring market |
| ReadySetHire, data engineer, Ashburn | $132,373 average | All levels |
| Dice, mid-level data engineer, Springfield, VA (other employer) | $119,700 - $140,000 | One posting |

- **Advertised range:** $110,000 - $115,000 base plus bonus, on Colorado market data.
- **Likely guaranteed base:** $110,000 - $115,000 if the Colorado range holds for Virginia; the JD says it "may vary in other locations".
- **Variable / conditional cash:** a bonus with no stated target or basis.
- **Expected stable cash:** the base alone, about $110,000 - $115,000 before tax, until Virginia is confirmed.
- **Non-cash benefits:** medical, dental and vision; life and AD&D; short and long-term disability; paid time off; employee assistance; 401k with company match; voluntary benefits.

**Read:** the base sits above the candidate's target (about $100,000), inside the acceptable range ($90,000 to $130,000), and at the bottom of the form range ($110,000 to $130,000). Against Northern Virginia data roles it sits near the middle of the market. Comp scores about 3.5/5.

**HR verification questions:**
1. What is the base range if the role is based at the Ashburn site, since the posted range uses Colorado data?
2. What is the bonus target as a percent of base, and what drives it (company results, individual results, or both)?
3. Is Ashburn (VA11) open for this requisition today, or does the team sit in Denver?
4. What is the 401k match formula and vesting schedule?
5. Is "mid-level" tied to a defined grade with a published band?

**Demand trend:** Vantage keeps adding capacity in Virginia: a $2 billion VA4 campus in Stafford County (three data centers on 82 acres), announced in November 2025, and a five-year revolving credit facility for development assets (the search snippet carries no date). Each new building needs metering and billing onboarding, which is this role's work. Mid-level SQL and Python data roles are common in Northern Virginia.

Sources: [Built In: Vantage mid-level data engineer](https://builtin.com/job/mid-level-data-engineer/9264984), [The Ladders: Vantage mid-level data engineer](https://www.theladders.com/job/mid-level-data-engineer-vantage-data-centers-denver-co_86834036), [Built In: Vantage senior data engineer](https://builtin.com/job/senior-data-engineer-global/8784962), [Salary.com: Vantage Data Centers](https://www.salary.com/tools/company-salary-wizard/vantage-data-centers-salary), [Payscale: mid-career software engineer with SQL, Ashburn](https://www.payscale.com/research/US/Job=Software_Engineer/Salary/d9ea1356/Mid-Career-Ashburn-VA-SQL), [Payscale: mid-career data engineer, Arlington](https://www.payscale.com/research/US/Job=Data_Engineer/Salary/447664ed/Mid-Career-Arlington-VA), [ReadySetHire: data engineer, Ashburn](https://www.readysethire.com/job-search/position-salary-in-city/data-engineer-salary-in-ashburn-va/), [Dice: mid-level data engineer](https://www.dice.com/job-detail/804b439c-bf33-42ee-b84c-35624c91f62d), [VEDP: Vantage in Stafford County](https://vedp.org/press-release/2025-11/vantage-stafford), [Baxtel: Vantage news](https://baxtel.com/news/data-centers/vantage-va37).

## E) Customization Plan

| # | Section | Current status | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Data Engineer \| SQL, Python, Data Pipelines" | Puts the JD's core stack in the first line a recruiter reads |
| 2 | Professional Summary | Leads with GenAI, ML, and multi-agent LLM systems | Lead with SQL, Python, Bash, and Spark pipelines; SQL Server, Synapse, and Azure Data Lake Storage; the 50% validation cut and the 40-to-301 rows fix | The JD's critical rows are SQL, pipelines, and validation |
| 3 | Core Competencies | None | 8 tags: SQL Server and PostgreSQL, ETL and Data Pipelines, Data Validation and Data Quality, Troubleshooting and Root-Cause Analysis, Python and Bash Automation, Azure Data Lake Storage and Synapse, CI/CD and GitHub Actions, Data Modeling and Warehousing | Mirrors JD wording with cv.md-backed skills only |
| 4 | Experience bullets | AI bullets lead at Volvo Cars and in the freelance work | Lead with the platform bullets at Volvo Cars; lead the freelance work with the extraction pipeline, the verified Excel export, and the Aden data pipelines; put the validation bullet first at Stampin' Up! | Puts data and validation proof first in every role |
| 5 | Skills | AI/ML line first; databases fifth | Databases first (Microsoft SQL Server, PostgreSQL, Azure Synapse Analytics, BigQuery); add Excel (formula-driven exports) from the Proptimal bullet; move SQLAlchemy and Alembic next to the databases | Matches the database and Excel requirements without adding claims |

**Applied in the tailored CV** (output/003-vantage-data-centers-cv-yong-nan-chang-2026-12-15.pdf, 2 pages, letter):
- Role order: Volvo Cars (started Aug 2024) sits above the freelance work (started Aug 2023), because `generate-pdf.mjs` requires newest-first by start date. cv.md lists the freelance work first, so `verify-cv-structure.mjs` warns about the order. Titles and dates match cv.md (`cv-title-check.mjs`: no drift).
- Fact gate (`verify-cv-facts.mjs`): passed with advisory warnings on three competency tags that reword cv.md: "Data Validation" (from "Cut validation time 50%"), "Root-Cause Analysis" (from "troubleshooting lost rows"), and "Bash Automation" (from "automation scripts in C#, Bash, and SQL"). The candidate should confirm these wordings before sending.
- Keyword coverage of the tailored CV: 60% (12/20), up from 45% for cv.md. Still missing, and left out on purpose because cv.md does not support them: Golang, Java, Azure DevOps, Liquibase, data reconciliation, data lineage, stored procedures, Ignition.

**LinkedIn, top 5 changes:**
1. Headline: "Data Engineer \| SQL Server, PostgreSQL, Python \| Data pipelines, validation and automation \| Northern Virginia".
2. About: open with the pipeline and validation work (Stampin' Up!, Yatta Ops, the Proptimal lost-rows fix) and the interest in data center operations.
3. Skills: pin Microsoft SQL Server, PostgreSQL, SQL, Python, Azure Data Lake Storage, ETL, and Data Quality.
4. Experience: carry the Stampin' Up! and Yatta Ops bullets in full, since they hold the SQL Server and Synapse proof.
5. Open to Work: add Data Engineer, Analytics Engineer, BI Engineer, and Operations Analyst with Northern Virginia hybrid (recruiter-only visibility if preferred).

## F) Interview Plan

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | "Investigate meter and data discrepancies, perform root-cause analysis" | Lost rows in a rent-roll extraction (Proptimal) | A pre-launch AI financial modeling platform for commercial real estate, fed by a PDF and spreadsheet extraction pipeline | Rows from a 300-unit rent roll were going missing | Troubleshot where the rows were lost and moved to parallel 2-page PDF windows | Rows read went from 40 to all 301; a 22-page read went from 87s to 29s | Compare row counts with the source on every run; for meter data, check counts per interval and per tag |
| 2 | "Identify recurring manual validation, correction, and reconciliation tasks" | Validation automation (Stampin' Up!) | Data loads into Azure Synapse Analytics and Azure Data Lake Storage | Cut the time spent validating loads | Wrote parallel automation scripts in C#, Bash, and SQL and added Great Expectations data quality checks | Validation time fell 50% | Checks pay off most when they run on every load and fail loudly |
| 3 | "Maintain GitHub-hosted tools and automations, including Azure Data Lake integrations" | Spark ETL into Synapse and ADLS (Stampin' Up!) | Source data sat behind OAuth REST APIs as JSON | Land it in Azure Synapse Analytics and Azure Data Lake Storage | Built Spark ETL pipelines that load the JSON into Synapse and ADLS | Pipelines delivered (cv.md gives no metric; add one only if true) | Name the failure modes of each source API up front |
| 4 | "Investigate slow or inefficient queries" | SQL Server warehouse (Yatta Ops) | A Microsoft SQL Server data warehouse | Make it faster and automate loading | Built automated ETL pipelines for SQL Server and improved the warehouse (candidate to name the exact changes) | Data warehouse performance improved 20% | Measure before and after on the same workload so the gain holds up |
| 5 | "statement generation, billing-data validation, sample/mock bill verification, accuracy review" | Verified Excel export (Proptimal) | The platform's financial model had to export to Excel | Produce a workbook whose numbers could be checked | Built a formula-driven Excel export and verified it against IronCalc recalculation; a deterministic calculation engine computes every number | Workbook builds got 35% faster (2.4s to 1.5s) | Independent recalculation is the same idea as mock-bill verification |
| 6 | "Communicate investigation findings ... to technical and non-technical stakeholders" | Technical lead and product owner (Proptimal) | A 4-engineer team on a pre-launch product | Turn requirements into delivered work | Turned requirements into specs, assigned work, and reviewed code | Led the team as technical lead and product owner (cv.md gives no metric) | Write the spec before the first ticket |
| 7 | "approved version-control and CI/CD practices" | Pull request review and CI/CD (Aden/Hive) | An 11,000+ star open-source AI project | Keep community contributions reliable | Reviewed community pull requests and set CI/CD best practices | Practices set for the project (cv.md gives no metric) | Automate the checks reviewers repeat by hand |
| 8 | "Support the design and implementation of database tables" | Normalized CVE database (CrowdStrike) | Cybersecurity threat data | Make vulnerability data queryable | Built a GCP BigQuery database of normalized CVE vulnerability data | Database delivered (cv.md gives no metric) | Agree on keys and normal form before loading anything |
| 9 | "Monitor end-to-end data pipelines" | Platform operations (Volvo Cars) | An enterprise-scale distributed Spark platform on Azure | Keep services available and observable | Designed the Azure architecture with Terraform; managed Kubernetes clusters and Helm-deployed microservices with high availability, autoscaling, logging, and metrics | Platform ran with logging and metrics in place (cv.md gives no metric) | Alerts matter only when someone owns them |

Reflections are suggested wording for the candidate to confirm or replace.

**Recommended case study:** the rent-roll extraction fix (Proptimal). It maps to "Investigate meter and data discrepancies, perform root-cause analysis" and "Trace data lineage": data went missing between source and output, the candidate traced it, fixed the cause, and proved completeness (all 301 rows). Tell it as symptom (40 rows), trace (where rows were lost), fix (parallel 2-page windows), proof (301 rows; 87s to 29s), and the check you would add next time.

**Red-flag questions:**
- "Do you have 3+ years in SQL Server or PostgreSQL?" Give the dated history honestly, then the depth (Gap 1).
- "Have you used Go or Java?" No. C# is the closest; Python and Bash are daily tools.
- "Your recent work is AI. Why billing data?" "My AI work ran on data pipelines, and the data side is where I want to work, at a data center operator."
- "Why did the Volvo Cars role end?" "The role ended in March 2026. I've freelanced since August 2023, and I'm available immediately." Do not raise a layoff unless the candidate chooses to.
- "Have you worked with BMS or Ignition?" No. Explain how you would learn it: follow one meter tag from site to table to bill.
- "Can you be on site 3 days a week?" Yes, at Ashburn.

## G) Posting Legitimacy

**Integrity:** clean. `posting-guard.mjs` found no hidden blocks, no instruction-shaped lines, and no invisible or mixed-script characters.

**Assessment:** High Confidence

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Workday record: postedOn "Posted Today", startDate 2026-12-15. Liveness log: active at 2026-12-15T19:52:20-05:00 | Positive |
| Apply button | canApply: true in the public Workday record | Positive |
| Tech specificity | Names PostgreSQL, Microsoft SQL Server, Historian, Ignition, BMS, Liquibase, Azure Data Lake, Azure DevOps, GitHub, Python, Golang, Java, Bash, and CoreDB | Positive |
| Requirements realism | Mid-level, 3 to 6 years; the duties fit the level | Positive |
| Org context | Utility Billing team in Business Operations; named partner teams (DBA, GSD, Construction, Site Operations, Digital Products) | Positive |
| Salary transparency | Base range and bonus stated | Positive |
| Location consistency | Header "Denver, Colorado"; body names four sites; Workday lists additional locations VA11, OH11, CA11. Consistent multi-site posting | Neutral |
| Writing quality | Two slips: "monthly customer electivity bills" and "The coordinates with cross-functional teams" (a missing word) | Neutral |
| Layoffs or hiring freeze | One search found no 2026 layoffs or hiring freeze at Vantage; results showed expansion and financing news | Positive |
| Reposting | No Vantage rows in data/scan-history.tsv; company-history.mjs reports postingChurn none-detected | Neutral (no history) |
| Role-company fit | Billing customers for power is core to a data center operator | Positive |
| Application window | "We’ll be accepting applications for at least one week from the date this role is posted." | Positive |

**Context notes:** the two writing slips read as editing errors, which are common in real postings. The "Posted Today" date matches the scan. Hiring for this role should follow new-building demand.

**Employment classification (Signal 6):** clear. Employee benefits, a 401k with match, and paid time off; no contractor language.

**AI-buzzword vs. infrastructure (Signal 7):** not flagged. The JD uses no AI or transformation language.

**Conditional signals 8 to 22:**
- 8, 9, 10, 11, 14, 16, 18, 20, 21: triggers do not hold (US benefits terms with a US location; the employer's own Workday posting; no agency; no citizenship demand; a range, not one fixed amount; no fixed term; found by scan, not recruiter outreach; paid role; no fees).
- 12 (prohibited content): not triggered. The table has no row for the candidate's jurisdiction (US-VA).
- 13 (range width): the range is stated with a bare "$" and no currency code or pay period, so the rule skips it. For context only: the range is $5,000 wide.
- 15 (AI screening): not triggered. The JD has no AI or automated-screening language, and the disclosure table has no row for the candidate's jurisdiction (US-VA).
- 17 (relocation): not triggered. The Ashburn site is in the candidate's own state.
- 19 (vacancy status): the posting makes no explicit statement either way. It says applications stay open "for at least one week" and that the team "will keep the role open until we do". No table row for US-VA, so no note.
- 22 (accommodation): the only accommodation sentence, "Reasonable accommodations may be made to enable individuals with disabilities to perform the essential functions.", covers job duties, not the recruitment process. No table row for US-VA. No interview invitation yet.

**Anomalies:** none. No text in the posting is aimed at an AI or a reviewer.

**Prior contact:** none on record (company-history.mjs: no-history).

### Role-clarity check (advisory, non-scoring)

| Point | Status | Helper evidence |
|---|---|---|
| Direct supervisor and department | partial | "Business Operations Department" |
| Scope of work | present | "The Specialist develops and supports scalable data solutions, owns the data, validates meter readings and configurations, investigates discrepancies affecting billing and reporting, ..." |
| Deliverables and their format | missing | none found |
| Success measure in the first 3-6 months | missing | none found |
| Teams or people the role coordinates with | present | "The coordinates with cross-functional teams like Construction, Site Operations, Automation, IT Development, Systems Support, and Utility Billing Operations ..." |
| Delivery cadence | present | "producing monthly customer electivity bills, generating regular reports, and supporting Operational Effectiveness." |

Soft verbs: heavy (5 hits): "support" three times, "contribute to", and "assist", e.g. "Assist with approved schema changes and database deployments for internal SQL environments using established change-management and CI/CD processes, including Liquibase where applicable." Two points are missing, below the helper's threshold of three, so no "Ask before you commit" list.

## Verdict (lead)

**Apply.** The core of the role (SQL, Python, Bash, and data validation for a data center operator) matches cv.md and the candidate's second-ranked archetype, with no hard stops and High Confidence legitimacy.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | ✅ clear |
| Culture screen | ✅ pass |
| Interview red flags | no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | not evaluated |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | not evaluated |
| Vacancy-status disclosure | no jurisdiction match |
| Unpaid placement | not evaluated |
| Candidate-paid fee | not evaluated |
| Accommodation notice | no jurisdiction match |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 3.8/5 | supported | JD Job Requirements and duties against cv.md lines (Yatta Ops SQL Server, Stampin' Up! Synapse, ADLS and Great Expectations, the Proptimal lost-rows fix) | Will the recruiter count Synapse and project PostgreSQL toward "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server"? |
| North Star alignment | 4.5/5 | supported | modes/_profile.md archetype 2, "best in data center or infrastructure operations"; JD says mid-level; Ashburn is on the OK list | none |
| Compensation | 3.5/5 | partial | JD: "$110,000 - $115,000 Base + Bonus", based on Colorado data; Northern Virginia market figures from Payscale, ReadySetHire, and Dice | Virginia base and bonus target not stated |
| Cultural signals | 4.0/5 | partial | JD hybrid policy (3 on site, 2 flexible) and values text; anonymous Glassdoor interview reviews | Interview format for this role (SQL exercise or coding round) unconfirmed |
| Red flags | minor | partial | No 2026 layoffs or freeze found (one search); no reposting in scan history; posting live today | Is Ashburn (VA11) a real hiring site for this requisition? |

**Global:** 4.2/5. Strong archetype and logistics fit with pay above target; held below 4.5 by the partial 3+ year database requirement, the missing Go or Java, and no billing or metering domain.

**Evidence confidence:** Medium. Pay for Virginia, the interview format, and the Ashburn site are only partly confirmed.

Verification priorities:
1. Confirm with the recruiter that the role can be based at Ashburn (VA11), and get the Virginia base range.
2. Ask whether "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server" is a hard screen and whether Go or Java is needed from day one.
3. Ask for the interview format (SQL exercise or coding round) and the bonus target.

**Positioning band:** target - a mid-level data role in the candidate's rank-2 archetype; total experience sits at the floor of the 3 to 6 year band, and the gaps are tools (Go, Java, Liquibase) and domain (BMS, billing) rather than level.

---

## Keywords extracted

- SQL
- PostgreSQL
- Microsoft SQL Server
- Python
- Bash
- Golang
- Java
- GitHub
- Azure DevOps
- Azure Data Lake
- CI/CD
- Liquibase
- data pipelines
- data validation
- data reconciliation
- root-cause analysis
- data lineage
- stored procedures
- Ignition
- Microsoft Excel

## Keyword Coverage

**ATS coverage: 45%** (9/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (9):** SQL, PostgreSQL, Microsoft SQL Server, Python, Bash, GitHub, Azure Data Lake, CI/CD, data pipelines

**Missing (11):** Golang, Java, Azure DevOps, Liquibase, data validation, data reconciliation, root-cause analysis, data lineage, stored procedures, Ignition, Microsoft Excel

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience: reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

## Cover Letter Draft

> Draft generated at evaluation time. Complete via `/career-ops cover vantage-data-centers` to fill in angles, confirm research, and generate the PDF.
> Gaps flagged below: address them during the cover flow.

---

**Opening** *(placeholder: refine with your "why this role" angle)*
I'm applying for the Data Infrastructure and Systems Specialist role on Vantage's Utility Billing team. Getting meter data from BMS and Ignition into PostgreSQL and SQL Server, then proving it's complete before customers are billed each month, is the data work I want to own.

**Profile introduction**
I'm an AI and data engineer with 4+ years of experience, including Volvo Cars and CrowdStrike. My data work includes Spark ETL into Azure Synapse Analytics and Azure Data Lake Storage, automated ETL pipelines for Microsoft SQL Server, and data quality checks with Great Expectations. I write Python, SQL, and Bash, use CI/CD on Azure and AWS, and I present to executives and stakeholders.

**Key achievements** *(selected from cv.md, exact wording preserved)*
- **Built a PDF and spreadsheet extraction pipeline;** troubleshooting lost rows led to parallel 2-page PDF windows, which raised rows read from a 300-unit rent roll from 40 to all 301 and cut a 22-page read from 87s to 29s.
- **Cut validation time 50%** with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks.
- **Improved data warehouse performance by 20%** and built automated ETL pipelines for Microsoft SQL Server.
- **Built Spark ETL pipelines** that load JSON from OAuth REST APIs into Azure Synapse Analytics and Azure Data Lake Storage.

**Problems I will solve** *(placeholder: requires company research + your input)*
> To be completed: what challenges does Vantage Data Centers face that you'd address? How would you approach them?

**Closing**
I am happy to discuss further at your convenience.

---

**Gaps flagged:**
- Domain: no utility billing, BMS, Ignition, Historian, or data center commissioning in cv.md.
- Requirement: "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server" is only partly covered by dated work.
- Requirement: no Golang or Java in cv.md (C# is the closest).
- Tools: Azure DevOps and Liquibase are not in cv.md (GitHub Actions and Alembic are).
- Location and pay: the header says Denver, CO; confirm the Ashburn, VA site, and ask for the Virginia range (the posted range uses Colorado data).
- Start date: none (available immediately). Language requirement: none.

**JD keywords to mirror** *(extracted for ATS + human read)*
"complex SQL queries", "data reconciliation", "root-cause analysis", "data lineage", "billing-data validation", "Azure Data Lake integrations", "CI/CD practices", "data quality controls", "technical and non-technical stakeholders", "PostgreSQL and Microsoft SQL Server"

---
*Run `/career-ops cover vantage-data-centers` to complete angles, confirm company research, and generate the PDF.*

## Job Description (archived verbatim)

<!-- One em dash in the employer's closing sentence is written here as "--" (house rule: no em dashes in reports). The byte-exact capture is jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md. -->

Posted: Posted Today (Workday startDate 2026-12-15)
Title: Data Infrastructure and Systems Specialist, NA
Location: Denver, Colorado (additional locations: VA11, OH11, CA11)
Time type: Full time
Job requisition ID: R25648

About Vantage

Vantage powers, cools, protects and connects the technology of the world’s well-known hyperscalers, cloud providers and large enterprises. Developing and operating across North America, EMEA and Asia Pacific, Vantage has evolved data center design in innovative ways to deliver dramatic gains in reliability, efficiency and sustainability in flexible environments that can scale as quickly as the market demands.
Business Operations Department 
As a part of the Vantage Operations team, the Business Operations department is responsible for ensuring standards for operation performance, maintaining customer leases, producing monthly customer electivity bills, generating regular reports, and supporting Operational Effectiveness.  The Business Operations department also works closely with all Vantage departments to ensure customer success from the construction process through daily operations and delivery activities. 

Position Overview
Vantage is seeking a mid-level Data Infrastructure and Systems Specialist to support the Utility Billing team within Business Operations. This role helps ensure the reliability, accuracy, traceability, and automation of energy metering and billing data across North American facilities. The coordinates with cross-functional teams like Construction, Site Operations, Automation, IT Development, Systems Support, and Utility Billing Operations to enable accurate ingestion, processing, validation, and delivery of physical meter data from Building Management Systems (BMS) and Ignition into internal PostgreSQL and Microsoft SQL Server environments. The Specialist develops and supports scalable data solutions, owns the data, validates meter readings and configurations, investigates discrepancies affecting billing and reporting, develops automation solutions, automates critical workflows, and contributes to monthly billing activities to improve billing readiness, compliance, maintainability, and operational efficiency for new and existing facilities.

This role will be based in: Denver, CO, Ashburn, VA , New Albany, OH or Santa Clara, CA and is in alignment with our flexible work policy. (3 days on site required, 2 days flexible).

Essential Job Functions

Data Infrastructure and Database Support
Support the design and implementation of database tables, views, stored procedures, and functions used by reporting tools and downstream applications, in coordination with the responsible DBA and Global Software Development (GSD) teams.

Assist with approved schema changes and database deployments for internal SQL environments using established change-management and CI/CD processes, including Liquibase where applicable.

Maintain accurate, version-controlled documentation for CoreDB, configuration designs, data structures, and implemented changes.

Support database access requests in accordance with approved DBA processes and security guidelines; database access administration remains with the responsible DBA team.

Develop and optimize complex SQL queries for high-volume interval meter-data analysis, reporting, validation, reconciliation, and troubleshooting.

Investigate slow or inefficient queries, unexpected data behavior, and discrepancies between source and downstream systems.

Trace data lineage from source meter tags to identify gaps, incorrect mappings, and processing issues.

Software Development and Automation
Develop and maintain backend services and automation solutions using Python, Golang, Java, Bash, and SQL to support utility billing operations, sustainability tracking, scheduled processes, and approved GSD initiatives.

Build and optimize internal tools that streamline billing workflows, statement generation, data reconciliation, scheduled jobs, and other repeatable activities.

Maintain GitHub-hosted tools and automations, including Azure Data Lake integrations, using approved version-control and CI/CD practices to promote reliability, repeatability, and scalability.

Identify recurring manual validation, correction, and reconciliation tasks; develop documented and reusable solutions with appropriate testing, monitoring, and error handling.

Data Pipeline Monitoring and Quality Assurance
Monitor end-to-end data pipelines from site metering systems and BMS/Ignition through acquisition layers and into PostgreSQL and Microsoft SQL Server/Historian databases.

Validate data flow, configuration uploads, and meter readings to confirm completeness, accuracy, and availability for billing and reporting.

Perform data reconciliation and approved interpolation or correction activities for missing, corrupted, or inconsistent readings, and automate error handling where appropriate.

Investigate meter and data discrepancies, perform root-cause analysis across the Site, BMS, acquisition, and database layers, and coordinate corrective actions with the responsible teams.

Review meter anomalies and support the resolution of metering issues using Ignition and other approved tools; retain supporting data required for audit and operational review.

Billing Operations Support
Support monthly utility billing cycles, including statement generation, billing-data validation, sample/mock bill verification, accuracy review, and timely invoice preparation.

Serve as a primary technical contact for sample/mock billing verification and data-related questions during commissioning activities.

Fulfill approved ad hoc data requests from management and cross-functional teams to support business and customer requirements.

New Building Onboarding and Commissioning
Coordinate the data and system activities required to onboard new buildings, including configuration uploads, approved database provisioning requests, data validation, and billing-readiness verification.

Partner with Construction, Automation Systems, and other responsible teams to support end-to-end sample/mock billing testing and verification.

Support commissioning and customer build-out activities to help ensure that metering data and related systems are operable, maintainable, billable, and suitable for required reporting.

Governance and Cross-Functional Collaboration
Review critical incidents, work orders, changes, releases, and related processes within the role’s area of responsibility to confirm data accuracy, control compliance, and operational readiness.

Partner with Application Support, Development, Site Operations, Construction, Digital Products, DBA, and GSD teams to resolve issues and improve data-correction workflows, automation, and system performance.

Identify process and control gaps and implement or recommend improvements that reduce errors, increase efficiency, and strengthen the reliability of billing data and supporting systems.

Provide timely support for urgent metering, integration, pipeline, and billing-data issues within the role’s scope.

Communicate investigation findings, business impact, risks, dependencies, and resolution status clearly to technical and non-technical stakeholders.

Job Requirements
Bachelor's degree in Computer Science, Data Engineering, Data Science, Statistics, Engineering, or a related quantitative field, or equivalent relevant experience.

3 to 6 years of relevant experience supporting production databases, data systems, or data-intensive applications using one or more of the following: 3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server.

Intermediate to advanced SQL skills, including the ability to create queries for reporting, data validation, troubleshooting, and reconciliation.

Intermediate to advanced Microsoft Excel skills for data analysis and reporting.

Working proficiency in Python and Bash, with experience in Golang and/or Java; ability to develop and support automation and backend services.

Experience with GitHub, Azure DevOps, Azure Data Lake, CI/CD practices, and database change-management tools such as Liquibase.

Understanding of database structures, system integrations, data pipelines, data quality controls, and performance considerations. 

Strong analytical and problem-solving skills, with the ability to investigate issues methodically and translate findings into practical corrective actions.

High level of accuracy, thoroughness, organization, and attention to detail.

Strong written and verbal communication skills and the ability to collaborate effectively with technical and non-technical stakeholders.

Ability to manage multiple priorities and contribute effectively in a fast-paced, dynamic environment.

Results-oriented and proactive approach, with a commitment to customer success, continuous improvement, and professional growth.

Physical Demands and Special Requirements

The physical demands described below are representative of those that must be met by an employee to perform the essential functions of this position successfully. Reasonable accommodations may be made to enable individuals with disabilities to perform the essential functions. 
While performing the duties of this role, the employee is occasionally required to stand, walk, sit, use hands to handle or feel objects, reach with hands and arms, climb stairs, balance, stoop, kneel, speak, and hear. The employee must occasionally lift and/or move up to 25 pounds.

Additional Details
Salary Range: $110,000 - $115,000 Base + Bonus (this range is based on Colorado market data and may vary in other locations)
This position is eligible for company benefits including but not limited to medical, dental, and vision coverage, life and AD&D, short and long-term disability coverage, paid time off, employee assistance, participation in a 401k program that includes company match, and many other additional voluntary benefits.
Compensation for the role will depend on a number of factors, including your qualifications, skills, competencies, and experience and may fall outside of the range shown.

#LI-Hybrid
#LI-AG1
We operate with No Ego and No Arrogance. We work to build each other up and support one another, appreciating each other’s strengths and respecting each other’s weaknesses. We find joy in our work and each other, actively seeking opportunities to inject fun into what we do. Our hard and efficient work is rewarded with an above market total compensation package. We offer a comprehensive suite of health and welfare, retirement, and paid leave benefits exceeding local expectations.

Throughout the year, the advantage of being part of the Vantage team is evident with an array of benefits, recognition, training and development, and the knowledge that your contribution adds value to the company and our community.

Don't meet all the requirements? Please still apply if you think you are the right person for the position. We are always keen to speak to people who connect with our mission and values.

Vantage is an Equal Opportunity Employer.
Vantage does not accept unsolicited resumes from search firm agencies. Fees will not be paid in the event a candidate submitted by a recruiter without an agreement in place is hired; such resumes will be deemed the sole property of Vantage.

We’ll be accepting applications for at least one week from the date this role is posted. If you're interested, we encourage you to apply soon--we’re excited to find the right person and will keep the role open until we do!

## Machine Summary

```yaml
company: "Vantage Data Centers"
role: "Data Infrastructure and Systems Specialist, NA"
job_facts_cache: null
score: 4.2
legitimacy_tier: "High Confidence"
archetype: "Data, Analytics and Automation (rank 2), data center operations"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server only partly covered by dated cv.md work"
  - "No Golang or Java in cv.md"
  - "Azure DevOps and Liquibase not in cv.md (GitHub Actions and Alembic are)"
  - "Views and stored procedures not named in cv.md"
  - "No utility billing, BMS, Ignition, Historian, or commissioning experience"
top_strengths:
  - "SQL with ETL into Microsoft SQL Server, Azure Synapse Analytics, and Azure Data Lake Storage"
  - "Validation automation: parallel C#, Bash, and SQL scripts plus Great Expectations cut validation time 50%"
  - "Data troubleshooting: the lost-rows fix raised rows read from 40 to all 301"
  - "Python and Bash automation and backend data pipelines"
  - "Leads teams and presents to executives and stakeholders"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "partial"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Confirm Ashburn (VA11) as a hiring site for R25648 and get the Virginia base range"
  - "Ask whether 3+ years in PostgreSQL or SQL Server is a hard screen and whether Go or Java is needed on day one"
  - "Confirm the interview format (SQL exercise or coding round) and the bonus target"
positioning_band: "target"
positioning_band_reason: "Mid-level data role in the candidate's rank-2 archetype at a data center operator; total experience meets the 3 to 6 year floor, and the gaps are tools and domain rather than level."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "partial"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Ask the recruiter to confirm the Ashburn, VA site and the Virginia base range, then apply with the tailored CV."
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: "$110,000 - $115,000 Base + Bonus (this range is based on Colorado market data and may vary in other locations)"
reports_to: null
posting_location: "Denver, CO, Ashburn, VA , New Albany, OH or Santa Clara, CA"
requirement_importance:
  - requirement: "3+ years in PostgreSQL, MySQL, MariaDB or Microsoft SQL Server"
    jd_signal: "Job Requirements, bullet 2 (bold)"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Intermediate to advanced SQL for reporting, validation, troubleshooting, and reconciliation"
    jd_signal: "Job Requirements, bullet 3; repeated across Essential Job Functions"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "3 to 6 years supporting production databases, data systems, or data-intensive applications"
    jd_signal: "Job Requirements, bullet 2 (bold)"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Python and Bash for automation and backend services"
    jd_signal: "Job Requirements, bullet 5; Software Development and Automation section"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Pipeline monitoring, validation, discrepancy investigation, and root-cause analysis"
    jd_signal: "Data Pipeline Monitoring and Quality Assurance section (5 bullets); Job Requirements, bullet 7"
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Hybrid: 3 days on site at one of four sites"
    jd_signal: "(3 days on site required, 2 days flexible)"
    evidence: "stated"
    importance: "critical"
    match: "na"
  - requirement: "Experience in Golang and/or Java"
    jd_signal: "Job Requirements, bullet 5"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "GitHub, Azure DevOps, Azure Data Lake, CI/CD, and Liquibase"
    jd_signal: "Job Requirements, bullet 6; Software Development and Automation section"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Database tables, views, stored procedures, and functions"
    jd_signal: "Data Infrastructure and Database Support section, bullet 1"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Monthly billing cycle support and mock bill verification"
    jd_signal: "Billing Operations Support section; sample/mock billing verification named three times"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Communication with technical and non-technical stakeholders"
    jd_signal: "Job Requirements, bullet 10; Governance and Cross-Functional Collaboration section"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Facility data systems: BMS, Ignition, Historian, new-building commissioning"
    jd_signal: "Position Overview and several Essential Job Functions; absent from Job Requirements"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
risk_summary:
  legitimacy: "high_confidence"
  classification: "clear"
  culture: "pass"
  interview_redflags: "not_evaluated"
  ai_infra: "consistent"
  ai_screening_disclosure: "not_evaluated"
  fixed_term: "not_detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "no_match"
```
