# Evaluation: Fairfax County Government - Statistical and Data Specialist II

**Date:** 2026-12-17
**Via:** direct application (no agency); the posting is on Fairfax County's own NEOGOV careers site (governmentjobs.com/careers/fairfaxcounty)
**Archetype:** Data, Analytics and Automation (rank 2), closest to "BI Engineer" and "Operations Analyst"; a county human-services analytics seat, not the data center flavor
**Score:** 3.4/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii
**Verification:** the coordinator read the posting in the built-in browser on 2026-12-17 (`fetch-jd.mjs` exits 1 on governmentjobs.com); this run worked from that saved text and did not re-check liveness.
**Job number:** 26-01265 (Department of Family Services, Domestic and Sexual Violence Services Division)
**Location and commute:** Pennino Building, 12011 Government Center Pkwy, Fairfax, VA. Fairfax is on your borderline list: **borderline commute** (roughly 18 to 22 miles from Aldie by road, my estimate; check a map at rush hour). Workplace type is not stated on the posting (no telework line): **remote status unclear, check before applying**.
**Closing date:** 12/18/2026 11:59 PM Eastern (tomorrow).
**Application access:** login_required: the "Apply" button on governmentjobs.com needs a governmentjobs.com (NEOGOV) account, which you create or sign into yourself. Not opened in this run.
**PDF:** output/020-fairfax-county-cv-yong-nan-chang-2026-12-17.pdf
**Batch ID:** 020

**Consider.** You meet the minimum bar (a Statistics degree plus 2 years of data work) and your data cleaning, SQL and dashboard work fits the duties, but the role is built around Power BI and grant reporting for a domestic violence services division, neither of which is in cv.md, and Fairfax County normally starts new hires at the bottom of the $76,983.71 to $134,721.60 range, below your $90,000 floor.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Data, Analytics and Automation (rank 2). "Statistical and Data Specialist" is not one of your `target_roles.primary` titles; the work (Power BI dashboards, data cleansing, queries, statistical analysis, grant reporting) sits nearest "BI Engineer" and "Operations Analyst". The Statistics degree also matches your rank 3 analyst profile. |
| Domain | County human services: the Domestic and Sexual Violence Services Division (DSVS) of the Department of Family Services. Program, grant and operations data. |
| Function | Analyze, clean and report: Power BI dashboards and automated reports, data cleansing and QA, queries and reporting pipelines, statistical analysis, grant and funder metrics, data consultation for program staff, presentations, co-leading data workgroups. |
| Seniority | "II" level, pay grade S26, minimum of a bachelor's degree "Plus two years of professional work experience". Individual contributor "Under general supervision of the Operations Manager". Entry to mid: on your level. |
| Remote | Not stated. The saved posting has no telework or remote line. Treat as on site in Fairfax until the county says otherwise. |
| Team size | Not stated. Reports to the DSVS Operations Manager. |
| Selection | "Panel Interview and may include exercise." |
| Culture screen | **pass.** Your `culture_screen.require` item is a practical interview process. The posting itself states a panel interview and possibly an exercise; no algorithm rounds. |
| TL;DR | A mid-level county data analyst seat in Fairfax that turns domestic violence program and grant data into Power BI dashboards and reports for leadership, staff and funders; the analysis skills fit, the tool (Power BI), the domain and the starting pay are the questions. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`, and `needs_sponsorship` is false. The posting has no sponsorship or citizenship sentence.

**Gates passed:** blacklist (Amazon and AWS only). Dealbreakers: Hard Limit 1, Fairfax is a borderline city (include, flag "borderline commute"). Hard Limit 2, the posting requires "a criminal background check and a Child Protective Services Registry check"; that is not a security clearance, clearance eligibility or a public trust designation, and there is no citizenship line, so it is not a hit (you answer the background questions yourself). Hard Limit 3, no 3+ year requirement in cloud architecture, program management or critical facilities. Hard Limit 4, "II" level; the top of the range is $134,721.60, below the $150,000 signal. Hard Limit 5, the physical line (lift up to 30 pounds) is general office wording, not technician work. Hard Limits 6 to 8: not a software development engineer role, no travel stated, not Amazon. Pay floor: the range top ($134,721.60) is above your $90,000 minimum, so the floor rule does not fire; the starting-pay risk is scored in Block D.

**GitHub evidence freshness:** not evaluated (the check is off in `config/profile.yml`, and this run had no runtime section for it).

## B) CV Match

Pass 1 (Importance from the JD alone) was written before cv.md was read; Importance was not revised in pass 2. `article-digest.md` does not exist.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Bachelor's degree in analytics, mathematics, statistics, data science or a related field, plus two years of professional data work | critical (stated) | ✅ Strong | "MINIMUM QUALIFICATIONS: ... bachelor's degree in analytics, informatics, mathematics, survey design, statistics, data science ... Plus two years of professional work experience in data research, quantitative analysis, statistics, data science or data analytics." | "B.S. Statistics (Data Science), Minor in IT" (GPA 3.99) and "M.Eng. Industrial Engineering & Operations Research" (UC Berkeley, GPA 4.00). Data work: Business Intelligence Engineer at Yatta Ops, Spark ETL and data quality at Stampin' Up!, Data Science Intern at CrowdStrike, AI & Platform Engineer at Volvo Cars, freelance ML and BI since Aug 2023. Two years is met on any count. |
| Criminal background check and Child Protective Services Registry check | critical (stated) | ➖ N/A | "The appointee to this position will be required to complete a criminal background check and a Child Protective Services Registry check." | A condition of hire, not a skill. Nothing in cv.md bears on it. Not a clearance or public trust position. |
| Power BI dashboards, automated reports and visualizations | critical (structural) | ⚠️ Partial | Named in About, the second and fourth illustrative duties, the KSA software list and the first preferred qualification | "Built interactive business intelligence dashboards for KPI tracking." (Aden); "Business Intelligence Engineer" (Yatta Ops); Tableau in the skills list. Power BI is not in cv.md. |
| Translate complex data findings for varied audiences (leadership, program staff, grant partners, community) | critical (structural) | ⚠️ Partial | First line of About, first KSA, first illustrative duty, and a preferred qualification | "Leads teams and presents to executives and stakeholders." (Summary); "turned requirements into specs" as product owner (Proptimal). No non-technical, community or public audience shown. |
| Data cleansing, transformation and quality assurance | high (structural) | ✅ Strong | Second illustrative duty; About ("data cleansing" three times) | "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks." (Stampin' Up!); the lost-rows fix "raised rows read from a 300-unit rent roll from 40 to all 301" (Proptimal). |
| Design and maintain data queries, datasets and reporting pipelines | high (structural) | ✅ Strong | Last illustrative duty; "query development" in About | "Improved data warehouse performance by 20% and built automated ETL pipelines for Microsoft SQL Server." (Yatta Ops); Spark ETL into Azure Synapse (Stampin' Up!); BigQuery CVE database (CrowdStrike). |
| Statistical analysis and modeling | high (structural) | ✅ Strong | In the title; KSA "Skills in statistical analysis techniques"; About ("statistical analysis and modeling") | B.S. Statistics; R and Scikit-learn in skills; "Raised patent classification accuracy from 62% to 71%" (Haas). Classic program statistics (tests, regression on program outcomes) are not named in cv.md. |
| Grant and funder reporting: metric development, outcome tracking, compliance with local, state and federal requirements | high (structural) | ❌ Missing | About paragraph 2; fourth illustrative duty ("maintaining formulas, grant catalogs, and Power BI dashboards") | No grant, funder or compliance reporting in cv.md. Adjacent: KPI dashboards (Aden); "a deterministic calculation engine computes every number" (Proptimal). |
| Software: Excel, SPSS, Power BI, ArcGIS or survey software (2 years preferred) | meaningful (structural) | ⚠️ Partial | KSA software line; preferred qualification "At least two years of experience ... Microsoft Excel, SPSS, Power BI, and ArcGIS" | Excel: "Developed a formula-driven Excel export verified against IronCalc recalculation" (Proptimal, 2026), a coded export, not years of analyst use. SPSS, Power BI, ArcGIS and survey software: not in cv.md. Alternatives you have: R, Python, SQL, Tableau. |
| Knowledge of DFS and DSVS mission, the Children's Services Act, and solving human service business problems | meaningful (structural) | ❌ Missing | KSA bullet 4; preferred qualification on human service business problems | No human services, social services or nonprofit work in cv.md. |
| Knowledge of equity principles, practices and outcomes | meaningful (structural) | ❌ Missing | KSA bullet 5 | Not shown in cv.md. |
| Present publicly; co-lead data workgroups and committees | meaningful (structural) | ⚠️ Partial | Fifth illustrative duty; preferred qualification on public speaking | Technical lead and product owner for a 4-engineer team (Proptimal); "reviewed community pull requests and set CI/CD best practices" on an 11,000+ star project (Aden). No public speaking shown. |

+3 lower-importance requirements not listed: documented data procedures and data governance (meaningful; ⚠️ data quality checks and CI/CD best practices, not formal governance), bilingual candidates encouraged (preferred; ✅ Mandarin, fluent), physical and office requirements (low signal).

### Gaps

**Power BI (critical, ⚠️ Partial).**
1. Blocker level: soft but visible. Power BI is a preferred qualification, not a minimum, but it is named in the duties and is supplemental question 6, which you must answer "None".
2. Interview risk: the "exercise" in the selection procedure may be a Power BI or Excel task. "Walk us through a dashboard you built. How would you build one for grant outcomes in Power BI?"
3. Adjacent evidence: BI dashboards for KPI tracking (Aden), Tableau, SQL Server and data modeling, BI Engineer title at Yatta Ops.
4. Mitigation: be plain that you have built BI dashboards in other tools, not Power BI. Before a panel, build one small Power BI report (data model, a measure or two in DAX, a slicer) on public data, so you can say what you did. Power BI Desktop is a free Microsoft download, which you install yourself.

**Communicating to varied audiences (critical, ⚠️ Partial).**
1. Blocker level: soft. It is the first thing the posting asks for, and a panel tests it directly.
2. Interview risk: "Explain a statistical finding to a program manager with no data background." or "Tell us about a time a stakeholder disagreed with your numbers." (also a Have Backbone; Disagree and Commit story).
3. Adjacent evidence: presenting to executives and stakeholders; product owner work turning requirements into specs; the Volvo Cars result (90% less processing time) is a good plain-language example.
4. Mitigation: prepare two short stories told without jargon: one result, one number, one decision it changed. Practice explaining the lost-rows fix to a non-technical listener.

**Grant and funder reporting (high, ❌ Missing).**
1. Blocker level: soft. Not in the minimum qualifications, but a large share of the duties.
2. Interview risk: "How would you make sure a quarterly grant report is accurate and auditable?" or "How would you develop an outcome metric for a shelter program?"
3. Adjacent evidence: recurring KPI dashboards; data quality checks; a calculation engine that computes every number deterministically.
4. Mitigation: learn the basics of outputs versus outcomes (people served versus change achieved), logic models, and why grant funders often ask for counts by quarter. Do not claim grant experience. Answer with how you would build a checked, repeatable report.

**Lower-importance gaps:** SPSS and ArcGIS (learnable; R and Python cover most SPSS work), human services and DSVS domain knowledge, equity principles (read the county's One Fairfax policy before a panel).

## C) Level and Strategy

1. **Level detected:** "II" at pay grade S26, a bachelor's plus 2 years, under general supervision. **Your natural level:** entry to mid. This is on level, possibly slightly below your best fit given the pay floor.
2. **Sell it without overselling:** lead with the Statistics degree (named in the minimum qualifications) and the M.Eng. in IEOR, then data quality (validation time cut 50%, rows 40 to all 301), SQL and warehouse work (+20%), and BI dashboards. Frame yourself as an analyst who can also build the pipelines behind a dashboard, which fits "reporting pipelines" and "automated reports". Mention Mandarin: the county says it encourages bilingual candidates. Be plain that Power BI and grant reporting are new.
3. **If they downlevel you or offer the minimum:** county rules usually start new hires at the pay-range minimum (Block D). Your qualifications go well past the minimum (a master's degree plus the preferred-qualification items you do meet), which is the county's stated reason for offering above minimum. Ask for a figure at or above $90,000; walk away below it.

## D) Compensation and Demand

- **Company type:** Government / academic / nonprofit (Fairfax County Government, a Virginia county with a published pay plan). High confidence.
- **Compensation reliability:** High for the range; the starting point inside it is the risk.

| Item | Figure | Source |
|---|---|---|
| Advertised | "$76,983.71 - $134,721.60 Annually", Pay Grade S26, Job Type "FT Salary W BN" | JD |
| County starting-pay rule | "normally appointments into merit service will start at the minimum pay rate"; an agency may go higher, "not to exceed the midpoint", for candidates whose qualifications go well past the minimum and preferred ones or for hard-to-fill jobs; "The agency cannot make a salary offer above midpoint without additional approvals." | [Fairfax County HR FAQ](https://www.fairfaxcounty.gov/hr/frequently-asked-questions-faqs), [Personnel Regulations Chapter 4](https://www.fairfaxcounty.gov/hr/sites/hr/files/Assets/documents/HR/Chap4.pdf) (search summary; the FAQ was opened) |
| Earlier Statistical and Data Specialist II posting (Sheriff's Office, 2024) | $69,324.74 - $115,540.88 | Search-result summary of a [career.com listing](https://wwwdelta.career.com/job/fairfax-county-government/statistical-and-data-specialist-ii/j202402042344103618523); not opened |
| Fairfax County IT posting at grade S29 (for scale) | $88,765.46 - $155,339.60 | Search-result summary; not opened |

- **Advertised range:** "$76,983.71 - $134,721.60 Annually".
- **Likely guaranteed base:** by the county's own rule, the minimum ($76,983.71) unless the agency justifies more, and not above the midpoint without extra approval. The arithmetic midpoint of the posted range is about $105,853; the county's published S26 midpoint was not checked. The posting gives no starting figure, so none is stated here.
- **Variable or conditional cash:** none stated.
- **Expected stable cash:** base only.
- **Non-cash benefits:** "W BN" means with benefits; the saved posting does not list them.
- **Fit with your targets:** the top of the range is above your $90,000 floor and the midpoint is above your $100,000 target, but the normal starting point ($76,983.71) is $13,016.29 under your floor. **Risk: an offer may land under $90,000.** Your form answer ($110,000 to $130,000) sits above the usual cap for a new hire (the midpoint) and would need extra approvals.
- **Demand:** Fairfax County posts many data and analyst roles (Data Analyst III at the Park Authority, Statistical and Data Specialist II at the Sheriff's Office in 2024). This posting is a re-advertisement.
- **Comp score:** 2.5/5 (the full range is market level for a county analyst, but the likely starting band, minimum to midpoint, sits partly below your floor).

HR verification questions:
1. Where in the S26 range would an offer land for a candidate with a master's degree and about 3 years full-time? Is above minimum possible here?
2. What is the S26 midpoint, and is approval above it ever sought for this class?
3. Is the role on site at the Pennino Building every day, or is telework allowed?
4. Is the position funded by a grant, and is that funding ongoing?
5. Which benefits come with "W BN" (retirement plan, health, leave)?
6. How long do the background and CPS Registry checks usually take?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Data Analyst \| Statistics, SQL, Data Quality and BI Dashboards" (used in the PDF) | Matches the role family with skills cv.md supports |
| 2 | Summary | Opens on GenAI and fine-tuning | Opens on the B.S. Statistics (Data Science) and M.Eng. IEOR, then BI dashboards, SQL Server ETL, warehouse +20%, data quality (50%, rows 40 to all 301), Tableau and R, presenting, Mandarin | The minimum qualifications ask for a statistics-type degree; the duties are cleansing, queries, dashboards and communication |
| 3 | Core competencies | None | Statistical Analysis (B.S. Statistics); SQL, Python and R; BI Dashboards; Tableau; Data Quality (Great Expectations); ETL Pipelines and Data Modeling; Presenting to Executives and Stakeholders; English and Mandarin | JD terms cv.md supports; bilingual candidates encouraged |
| 4 | Bullet order | AI bullets lead the freelance block | Aden dashboards, the lost-rows fix and the Excel export lead; fewer AI and infrastructure bullets | Puts dashboards, data accuracy and Excel on top |
| 5 | Skills order | AI/ML first | Languages (R moved up), Data Engineering, Databases, then Tableau first in its line; AI/ML near the end | A panel screener reads the top lines |
| 6 | NEOGOV work history | Not yet entered | Enter each job with its cv.md bullets, and make sure every year you claim in the supplemental questions is visible in the work history entries | County HR checks supplemental answers against the application |

Do not add Power BI, SPSS, ArcGIS, grant reporting or human services to the CV unless true.

LinkedIn: headline "Data and AI Engineer | SQL, Python, R, Tableau, BI Dashboards | B.S. Statistics, M.Eng. IEOR (UC Berkeley)"; pin SQL, Data Analysis, Statistics, Data Quality, Tableau.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Data cleansing and quality assurance | Lost rows (Proptimal) | Extraction read 40 rows of a 300-unit rent roll | Find the silent loss before numbers reached users | Traced it, moved to parallel 2-page PDF windows | 40 to all 301 rows; 22-page read 87s to 29s | Suggested: a source versus output row-count check is the habit a grant report needs |
| 2 | Data validation at scale | Validation automation (Stampin' Up!) | Data validation was slow | Speed it up without dropping checks | Parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Yours to fill: one real error a check caught |
| 3 | Dashboards and reports | KPI dashboards (Aden) | Aden needed KPI tracking | Build dashboards | Built interactive BI dashboards | No metric in cv.md | Yours to fill: tool, audience, one decision it informed |
| 4 | Queries and reporting pipelines | Warehouse tuning (Yatta Ops) | A SQL Server warehouse | Faster queries, automated loads | Built automated ETL pipelines for Microsoft SQL Server | Warehouse performance +20% | Yours to fill: what you changed |
| 5 | Communicate findings to varied audiences | Support classification (Volvo Cars) | Support requests needed triage | Cut processing time | Built a GPT-based text classification system | Processing time cut 90% | Tell it in plain words first, method second |
| 6 | Statistical analysis | Patent classification (UC Berkeley Haas) | Accuracy was low | Raise it | Transformer classifiers and summarization | 62% to 71% | Yours to fill: how you measured and validated it |
| 7 | Co-lead workgroups; defend ideas | Product owner (Proptimal) | Pre-launch platform, 4 engineers | Turn requirements into work | Turned requirements into specs, assigned work, reviewed code | Team delivered; no metric in cv.md | Yours to fill: a time you disagreed and then committed |
| 8 | Collaborate with community partners | Open-source review (Aden/Hive) | An 11,000+ star open-source project | Keep contributions in shape | Reviewed community pull requests and set CI/CD best practices | No metric in cv.md | Ties to "community partners": outside contributors with different backgrounds |

Stories stay in this block; not added to `interview-prep/story-bank.md`.

**Recommended case study:** take a public human-services dataset (for example a county or state open-data table of service counts by quarter), clean it in SQL or Python, and build a one-page Power BI report with one outcome measure, one trend and three plain-English findings. It covers Power BI, cleansing and communicating at once, and is honest.

**Panel prep:** public-sector panels often ask every candidate the same set of questions and score the answers. Likely topics: explain a finding to a non-technical audience; how you clean messy data; how you check a report is right; working with people whose views differ (the posting's own wording); why public service.

**Red-flag questions:**
- "You have no Power BI. How fast can you be productive?" You have built BI dashboards and know SQL data modeling; show the small Power BI report you built.
- "Your background is engineering and LLMs. Why a county data role?" You want your work to drive decisions with visible community impact; your data work runs from Yatta Ops BI to data quality checks at Stampin' Up!.
- "Why did the Volvo Cars role end?" The role ended March 2026; freelance since August 2023; available immediately. Do not mention a layoff.
- "This work involves sensitive domestic violence data." Talk about care with confidential data and accuracy; do not claim domain experience.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, invisible characters, instruction-shaped lines or look-alike words). No text in the posting is aimed at an AI or a reviewer.

**Assessment:** **High Confidence**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Opening Date 12/12/2026, Closing Date 12/18/2026 11:59 PM Eastern, read on 2026-12-17. Apply-button state and redirects: unverified (batch mode). | Positive |
| Description quality | Specific division (DSVS), named duties, realistic 2-year bar, posted pay and grade, selection procedure stated. Workplace type missing. | Positive |
| Company hiring signals | A county government with a published pay plan; many current data and analyst postings in search results. No hiring freeze found in this run (not searched in depth). | Positive |
| Reposting | The posting says "This job announcement is being re-advertised." `data/scan-history.tsv` first saw this URL on 2026-12-16 (one row). Its job ID (5450585) is lower than another Fairfax County posting scanned the same day (5564870), consistent with an earlier first posting (my inference). A different department posted the same title in 2024. Re-advertising is common in county hiring and often means the first pool was thin. | Neutral |
| Role-company fit | Program and grant reporting is a normal need for a county human services division. | Positive |
| Employment classification | not evaluated (batch) | - |
| AI-buzzword vs infrastructure | No AI or transformation claims; not flagged | Clear |

**Other signals:** 11: the US entry exists; the posting has no citizenship or immigration-status requirement, so nothing fires. 13 (range width): $134,721.60 - $76,983.71 = $57,737.89, more than half the floor ($38,491.86), so the range is wide; this is a general heuristic on the posting's own numbers, not a legal threshold. In practice the county's starting-pay rule (Block D) narrows what a new hire sees. 15 (a): no AI-screening statement in the saved text. 12, 15 (b), 19 and 22 (b): Virginia has no row in those tables. 19 (a): the posting does not state whether a vacancy exists beyond "re-advertised". 22 (a): no accommodation sentence in the saved text (some county boilerplate was omitted, so it may be on the live page). 8, 9, 10, 14, 16, 17, 18, 20, 21: triggers do not hold (no foreign terms, no job-board tag compared, direct employer posting, a range not a fixed amount, "FT Salary W BN" is not a fixed term, Fairfax needs no relocation, found by your own scan, paid role, no fee). Informational, not legal advice.

## Verdict (lead)

**Consider.** You meet the minimum bar (a Statistics degree plus 2 years of data work) and your data cleaning, SQL and dashboard work fits the duties, but the role is built around Power BI and grant reporting for a domestic violence services division, neither of which is in cv.md, and Fairfax County normally starts new hires at the bottom of the $76,983.71 to $134,721.60 range, below your $90,000 floor.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | - not evaluated |
| Culture screen | ✅ pass |
| Interview red flags | - no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | - not evaluated |
| Vacancy-status disclosure | - no jurisdiction match |
| Unpaid placement | - not evaluated |
| Candidate-paid fee | - not evaluated |
| Accommodation notice | - no jurisdiction match |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 3.5/5 | supported | Block B against cv.md: strong on degree, 2+ years, cleansing, queries and statistics; partial on dashboards (no Power BI), communication and software list; missing grant reporting and human services domain | How much the panel weighs Power BI |
| North Star alignment | 3/5 | partial | Rank 2 family but a county human-services analyst title not on your list; borderline commute; workplace type not stated | Is a Fairfax commute, possibly five days a week, acceptable to you? |
| Compensation | 2.5/5 | supported | JD range $76,983.71 - $134,721.60; county FAQ says new hires normally start at minimum, capped at midpoint without extra approvals | Whether DSVS would offer above minimum for your qualifications |
| Cultural signals | 3.5/5 | partial | Panel interview and possible exercise (posting); stable public employer | Telework; team size |
| Red flags | none | supported | Clean integrity check; no dealbreaker sentence; re-advertised but legitimate employer posting | - |
| **Global** | **3.4/5** | | | |

**Evidence confidence:** Medium - requirements, pay and CV match rest on the JD and cv.md; the starting-pay rule comes from the county HR FAQ, not the posting, and the workplace type is unknown.

Verification priorities:
1. Whether an offer could be at or above $90,000 (ask HR before investing in the panel).
2. Whether the role is fully on site at the Pennino Building.
3. Whether the position is grant-funded and ongoing.

**Positioning band:** target - the minimum bar is a statistics-type degree plus 2 years, which you meet, and the seat is an individual-contributor analyst role under an operations manager; Power BI and the human-services domain are the stretch, and the pay floor makes it closer to a safety net on money.

## Extracted Keywords

- Power BI
- Data Cleansing
- Statistical Analysis
- Statistics
- Data Queries
- Dashboards
- Data Visualization
- Business Intelligence
- Automated Reports
- Excel
- SPSS
- ArcGIS
- Survey Software
- Grant Reporting
- Program Performance
- Data Validation
- Data Governance
- Data Quality
- Stakeholders
- Data Analytics

## Keyword Coverage

**ATS coverage: 30%** (6/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (6):** Statistics, Dashboards, Business Intelligence, Excel, Data Quality, Stakeholders

**Missing (14):** Power BI, Data Cleansing, Statistical Analysis, Data Queries, Data Visualization, Automated Reports, SPSS, ArcGIS, Survey Software, Grant Reporting, Program Performance, Data Validation, Data Governance, Data Analytics

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience - reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

**Tailored CV:** 35% (7/20) in `output/020-fairfax-county-cv-yong-nan-chang-2026-12-17.html`, 2 pages. The tailoring added "Statistical Analysis (B.S. Statistics)" to the competencies. A "Data Validation" competency was tried and removed because `verify-cv-facts.mjs` flagged it as not in cv.md's wording. The other missing terms are real gaps (Power BI, SPSS, ArcGIS, survey software, grant reporting, program performance, data governance) or wordings cv.md does not use (data cleansing, data queries, data visualization, automated reports, data analytics), so none were added. Low coverage reflects the tool and domain gap, not formatting.

---

## Job Description (archived verbatim)

# Fairfax County Government: Statistical and Data Specialist II (26-01265)

Source: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii
Read 2026-12-17 in the built-in browser (fetch-jd.mjs exited 1 on this site). Copied from the page text.

- Salary: $76,983.71 - $134,721.60 Annually
- Location: PENNINO BUILDING, 12011 GOVERNMENT CENTER PKWY, FAIRFAX (EJ27), VA
- Job Type: FT Salary W BN
- Job Number: 26-01265
- Department: Family Services
- Opening Date: 12/12/2026
- Closing Date: 12/18/2026 11:59 PM Eastern
- Pay Grade: S26
- Posting Type: Open to General Public
- Workplace type: not stated (no telework or remote line on the page)

## Job Announcement

This job announcement is being re-advertised. Applicants who wish to revise their original application are encouraged to reapply with a revised application. Otherwise, all applicants who previously applied do not need to reapply to be considered.

(One Fairfax policy paragraph and links omitted.)

## ABOUT THIS POSITION

Under general supervision of the Operations Manager, serves as the Statistical and Data Specialist for the Domestic and Sexual Violence Services Division (DSVS), providing statistical analysis and business intelligence support to DSVS programs, grants, and operations. Serves as a subject matter expert in clearly and accessibly communicating data to diverse audiences, data cleansing, statistics, Power BI dashboard development, data queries, and mathematical formulas used to evaluate program performance, operational efficiency, and community impact in support of the DSVS mission.

The ideal candidate must be able to effectively translate complex data findings into accessible, compelling data insights tailored to audiences of varying technical ability, enabling stakeholders to understand key trends and make informed, data-driven decisions. They will cleanse data and develop Power BI dashboards, automated reports, and visualizations that convert complex DSVS program and grant data into clear, actionable insights for leadership, program staff, grant owners, and strategic planning. They will also provide analytical and technical support for DSVS grant and funder requirements including metric development, outcome tracking, data validation, and reporting to ensure accuracy, compliance, and the effective use of data to demonstrate program impact and strengthen evidence-based service delivery.

This role supports DSVS data cleansing, preparation, statistical analysis and modeling, and the deployment, monitoring, and documentation of results; effectively communicating data insights to varied stakeholders. Also supports data integrity, consistency, and standardization across DSVS data systems.

Key responsibilities include translating complex DSVS data into insights tailored for varied audiences; performing statistical analysis, data cleansing, and query development; maintaining dashboards and reports; supporting analytics projects; and collaborating with DSVS programs, staff, and the community to advance data-informed decision-making. Performs special projects and other duties as assigned.

## KNOWLEDGE, SKILLS AND ABILITIES

- Ability to effectively translate and communicate complex data findings to varied audiences and stakeholders in clear, accessible ways
- Knowledge of effective processes and techniques to clean, analyze data and assess program performance
- Knowledge of data management and process improvement
- Knowledge of the mission, goals, and objectives of Department of Family Services and Domestic & Sexual Violence Services and/or the Children Services Act
- Knowledge of equity related principles, practices, and outcomes
- Skills in effectively utilizing a variety of software and reporting solutions, such as Microsoft Excel, SPSS, Power BI, Arc GIS, and/or survey software to analyze and present data
- Skills in data management, analysis, research techniques and development of reporting solutions
- Skills in statistical analysis techniques
- Skills in brainstorming, presenting, sharing, discussing, and defending ideas
- Skills in problem-solving, with appreciation and respect for diversity of differing professional views

## ILLUSTRATIVE DUTIES

- Communicates complex data findings in clear, concise, and audience appropriate ways, tailoring insights to the needs of leadership, program staff, grant partners, and other stakeholders.
- Performs comprehensive DSVS data cleansing, transformation, and quality assurance activities, including identifying errors, troubleshooting workflows, and resolving functional issues in systems and reports.
- Develops and maintains DSVS business intelligence dashboards, automated reports, and visualizations to translate complex data into actionable insights for leadership, program staff, grant owners, and external stakeholders.
- Ensures compliance with local, state, and federal reporting and grant requirements by maintaining formulas, grant catalogs, and Power BI dashboards to support accurate, auditable reporting across the DSVS division and community wide.
- Participates in meetings, committees, and workgroups, serving as a co-lead for data-related initiatives. Contributes to process improvements, delivers presentations, and supports special projects aligned with divisional priorities.
- Provides DSVS division-wide data and statistical consultation, collaborating with leadership and program staff to coordinate data collection efforts, validate metrics, and recommend process and performance improvements.
- Develops and documents standardized data analysis and reporting procedures while strengthening data governance, quality monitoring, and outcomes aligned with strategic initiatives.
- Designs, validates, and maintains data queries, datasets, and reporting pipelines to ensure data consistency, accuracy, and reliability across DSVS operational, programmatic, and grant reporting systems.

## Employment Standards

MINIMUM QUALIFICATIONS: Any combination of education, experience, and training equivalent to the following:
Graduation from an accredited college or university with a bachelor's degree in analytics, informatics, mathematics, survey design, statistics, data science, computer science, healthcare administration, or a related field; Plus two years of professional work experience in data research, quantitative analysis, statistics, data science or data analytics.

NECESSARY SPECIAL REQUIREMENTS: The appointee to this position will be required to complete a criminal background check and a Child Protective Services Registry check.

PREFERRED QUALIFICATIONS:
- Data analysis experience creating dashboards/visualizations in Power BI.
- Experience speaking in public and presenting complex or technical data in clear, accessible ways tailored to varied audiences and stakeholders.
- Experience in using effective processes and techniques to analyze data and assess program performance.
- At least two years of experience effectively utilizing a variety of software and reporting solutions, such as Microsoft Excel, SPSS, Power BI, and ArcGIS to analyze and present data.
- Experience with processing and integrating complex data.
- Experience with identifying solutions for solving human service business problems and presenting solutions to staff and senior management.
- Experience working cooperatively and successfully with internal stakeholders, cross-functional groups, and community partners.
- Bachelor's or master's degree in a related field.

PHYSICAL REQUIREMENTS: Ability to communicate clearly and concisely, both orally and in writing. Ability to sit for extended periods, bend, stretch, reach, and lift up to 30 pounds. Ability to use automated technology.

SELECTION PROCEDURE: Panel Interview and may include exercise.

Fairfax County encourages candidates who are bilingual in English and another language to apply (the county lists Spanish, Asian/Pacific Islander, Indo-European and other languages spoken by residents).

## Supplemental questions (QUESTIONS tab, all shown as part of the application)

1. What is the highest level of education that you have completed? (Less than 12th grade / High school diploma or GED / Some college / Associate's degree / Bachelor's degree / Master's degree / Doctorate degree)
2. If you answered "Some college", number of quarter or semester hours completed (or Not applicable)
3. Please indicate all major(s) or minor(s) for your completed degree(s). Check all that apply. (Analytics / Informatics / Mathematics / Survey design / Statistics / Data science / Computer science / Healthcare administration / Other (related field) / Other (non-related field) / Not applicable)
4. If you answered "Other (related field)" or "Other (non-related field)", list the discipline of your degree, or "Not applicable."
5. How many years of full-time equivalent professional work experience do you have in data research, quantitative analysis, statistics, data science or data analytics? (None / Less than one year / One to less than two / Two to less than three / Three to less than four / Four to less than five / Five to less than six / Six or more)
6. How many years of full-time equivalent data analysis experience do you have creating dashboards/visualizations in Power BI? (None to Five or more)
7. How many years of full-time equivalent experience do you have in identifying solutions for solving human service business problems and presenting solutions to staff and senior management? (None to Five or more)
8. How many years of full-time equivalent experience do you have speaking in public and presenting complex or technical data in clear, accessible ways tailored to varied audiences and stakeholders? (None to Five or more)
9. How many years of full-time equivalent experience do you have using effective processes and techniques to analyze data and assess program performance? (None to Five or more)
10. Which of the following software and reporting solutions do you have at least two years of experience with building, analyzing, and presenting data? Check all that apply. (Excel / SPSS / Power BI / ArcGIS / None of the above)
11. How many years of full-time equivalent experience do you have processing and integrating complex data? (None to Five or more)
12. How many years of full-time equivalent experience do you have working with internal stakeholders, cross-functional groups, and community partners? (None to Five or more)

Apply button: "Apply" on the governmentjobs.com (NEOGOV) page; it needs a governmentjobs.com account that the owner creates or signs into.

---

## Machine Summary

```yaml
company: "Fairfax County Government"
role: "Statistical and Data Specialist II"
job_facts_cache: null
score: 3.4
legitimacy_tier: "High Confidence"
archetype: "Data, Analytics and Automation (rank 2)"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No Power BI in cv.md (named in duties, preferred qualifications and supplemental question 6)"
  - "No grant or funder reporting, metric development or compliance reporting in cv.md"
  - "Communicating to non-technical and community audiences shown only as presenting to executives and stakeholders"
  - "No SPSS, ArcGIS or survey software; Excel shown as a coded export, not years of analyst use"
  - "No human services, DSVS or Children's Services Act knowledge; equity principles not shown"
  - "County rule normally starts new hires at the range minimum ($76,983.71), below the $90,000 floor"
  - "Fairfax is a borderline commute; workplace type not stated"
top_strengths:
  - "B.S. Statistics (Data Science) and M.Eng. Industrial Engineering & Operations Research meet the degree line"
  - "Data quality: Great Expectations checks cut validation time 50%; rows read went from 40 to all 301"
  - "SQL: automated ETL for Microsoft SQL Server; data warehouse performance +20%"
  - "Interactive BI dashboards for KPI tracking; Tableau"
  - "Fluent Mandarin; the county encourages bilingual candidates"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "supported"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Whether an offer could be at or above $90,000"
  - "Whether the role is fully on site at the Pennino Building"
  - "Whether the position is grant-funded and ongoing"
positioning_band: "target"
positioning_band_reason: "The minimum bar is a statistics-type degree plus 2 years, both met, and the seat is an individual-contributor analyst role under an operations manager; Power BI and the human-services domain are the stretch."
positioning_band_evidence:
  role_family: "partial"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Decide today whether a Fairfax commute and a possible start near $76,984 are acceptable; if yes, create the governmentjobs.com account and apply before 12/18/2026 11:59 PM Eastern."
work_auth: "not_needed"
discard_reasons:
  - "salary_too_low"
  - "tech_stack_mismatch"
via: null
company_confidential: false
advertised_comp: "$76,983.71 - $134,721.60 Annually"
reports_to: "Operations Manager"
posting_location: "PENNINO BUILDING, 12011 GOVERNMENT CENTER PKWY, FAIRFAX (EJ27), VA"
requirement_importance:
  - requirement: "Bachelor's degree in a listed field plus two years of professional data work"
    jd_signal: "Graduation from an accredited college or university with a bachelor's degree in analytics, informatics, mathematics, survey design, statistics, data science, computer science, healthcare administration, or a related field; Plus two years of professional work experience in data research, quantitative analysis, statistics, data science or data analytics."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Criminal background check and Child Protective Services Registry check"
    jd_signal: "The appointee to this position will be required to complete a criminal background check and a Child Protective Services Registry check."
    evidence: "stated"
    importance: "critical"
    match: "na"
  - requirement: "Power BI dashboards, automated reports and visualizations"
    jd_signal: "About paragraphs, illustrative duties 3 and 4, KSA software line, preferred qualification 1"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Translate complex data findings for varied audiences"
    jd_signal: "About paragraph 2, KSA 1, illustrative duty 1, preferred qualification 2"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Data cleansing, transformation and quality assurance"
    jd_signal: "Illustrative duty 2; About"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Design and maintain data queries, datasets and reporting pipelines"
    jd_signal: "Illustrative duty 8; About"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Statistical analysis and modeling"
    jd_signal: "Title; KSA 8; About"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Grant and funder reporting, metric development, outcome tracking"
    jd_signal: "About paragraph 2; illustrative duty 4"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "Excel, SPSS, Power BI, ArcGIS or survey software"
    jd_signal: "KSA 6; preferred qualification 4"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Knowledge of DFS and DSVS mission and human service business problems"
    jd_signal: "KSA 4; preferred qualification 6"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Knowledge of equity principles, practices and outcomes"
    jd_signal: "KSA 5"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Present publicly; co-lead data workgroups"
    jd_signal: "Illustrative duty 5; preferred qualification 2"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
risk_summary:
  legitimacy: "high_confidence"
  classification: "not_evaluated"
  culture: "pass"
  interview_redflags: "not_evaluated"
  ai_infra: "consistent"
  ai_screening_disclosure: "no_match"
  fixed_term: "not_detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "no_match"
```
