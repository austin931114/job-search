# Evaluation: Loudoun County Government - Data Analyst

**Date:** 2026-12-18
**Via:** direct application (no agency); the posting is on Loudoun County's own NEOGOV careers site (governmentjobs.com/careers/loudoun)
**Archetype:** Data, Analytics and Automation (rank 2); "Data Analyst" is one of your `target_roles.primary` titles. A county behavioral-health program evaluation seat, not the data center flavor.
**Score:** 3.6/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst
**Verification:** fetched with curl on 2026-12-18 (`fetch-jd.mjs` cannot read governmentjobs.com): HTTP 200, the full posting with Salary, Closing Date "Continuous" and an "Apply" button was served. Saved as `jds/041-2026-12-18_loudoun-county_data-analyst.md`.
**Job number:** 27-00843 (Department of Mental Health, Substance Abuse and Developmental Services, Quality Assurance Program)
**Location and commute:** Leesburg, VA; the employer address on the posting is 1 Harrison Street SE, Leesburg (county government center). The department's own office is at 906 Trailview Boulevard SE, Leesburg (county website). Leesburg is on your OK list: roughly 13 to 17 miles from Aldie, about 25 to 35 minutes by car (my estimate; check at rush hour). Workplace type is not stated: **remote status unclear, check before applying** (likely on site most days).
**Closing date:** none stated ("Continuous"; opened 10/05/2026). Open-until-filled postings can close without notice, so apply soon.
**Application access:** login_required: the "Apply" button on governmentjobs.com needs a governmentjobs.com (NEOGOV) account, which you create or sign into yourself. The posting says "ALL SECTIONS OF THE APPLICATION MUST BE COMPLETED IN ITS ENTIRETY. THE RESUME IS CONSIDERED SUPPLEMENTAL INFORMATION ONLY." Not opened in this run.
**PDF:** output/041-loudoun-county-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 041

**Apply.** "Data Analyst" is a title on your list, the job is in Leesburg, you meet the minimum bar (a related bachelor's plus 2 years of data work), and your SQL, statistics, data quality and dashboard work fits the duties; the gaps are program evaluation, Power BI and behavioral health, and pay may start near the $74,222.61 bottom of the range, under your $80,000 floor.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Data, Analytics and Automation (rank 2). The title "Data Analyst" is in your target list. The work (reports, dashboards, SQL, data cleaning, statistics, outcomes measurement) sits nearest "BI Analyst" and "Data Analyst". |
| Domain | County behavioral health: the Quality Assurance Program of the Department of Mental Health, Substance Abuse and Developmental Services (MHSADS). Program outcome and quality-of-care data. |
| Function | Collect, analyze and report data; recurring and ad hoc data requests; reports, dashboards and presentations for internal and external stakeholders; maintain reporting manuals; program evaluation and Continuous Quality Improvement (CQI) projects; act as a "data consultant and technical expert" to department management and staff. |
| Seniority | Grade 126, FLSA exempt. Minimum: a bachelor's degree "and at least two (2) years of related work experience". Individual contributor "Under the supervision of the O&E Program Manager". Entry to mid: on your level. |
| Remote | Not stated. Treat as on site in Leesburg until the county says otherwise. |
| Team size | Not stated. Reports to the O&E Program Manager. |
| Selection | Not stated on the posting. Five supplemental questions (years of data analysis or program evaluation, Power BI, SQL, healthcare or government settings, criminal history). |
| Culture screen | **pass.** Your `culture_screen.require` item is a practical interview process. County hiring is typically a structured panel interview; nothing points to algorithm rounds. |
| TL;DR | A mid-level county analyst seat in Leesburg that turns behavioral health program data into reports, dashboards and outcome measures for a quality assurance team. The SQL, statistics and reporting skills fit; program evaluation, Power BI and the clinical domain are new. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`, and `needs_sponsorship` is false. The posting has no sponsorship or citizenship sentence.

**Gates passed (rules of 2026-12-18):** Hard Limit 1, Leesburg is on the OK list (no penalty). Hard Limit 2, the posting requires a "pre-employment background check to include fingerprinting, credit, NCIC, DMV, and TB test"; that is a local government background check, not a security clearance, clearance eligibility, polygraph or public trust designation, and there is no citizenship line, so it is not a hit. Hard Limit 3, not senior; the range top is $129,889.56, below the $150,000 signal. Hard Limit 4, not Amazon. Hard Limit 5, office analyst work. Travel: none stated. Pay floor: the range top is above $80,000, so the "tops out below $80,000" rule does not fire; the risk that a start lands under $80,000 is scored in Block D, with the long-term potential judgment the owner asked for.

**Other condition of hire:** "Must have a good driving record and a valid driver's license in Virginia or regional state of residence." cv.md and the profile do not say whether you hold one: **OWNER CONFIRMS.**

**GitHub evidence freshness:** not evaluated (the check is off in `config/profile.yml`, and this run had no runtime section for it).

## B) CV Match

Pass 1 (Importance from the JD alone) was written before cv.md was read; Importance was not revised in pass 2. `article-digest.md` does not exist.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Bachelor's in Public Health, Business, Data Analytics, Program Evaluation or a related field, plus 2 years of related work | critical (stated) | ✅ Strong | "Bachelor's degree from an accredited college or university in Public Health, Business, Data Analytics, Program Evaluation or a related field, and at least two (2) years of related work experience" | "B.S. Statistics (Data Science), Minor in IT" (GPA 3.99), a related field. Data work: Business Intelligence Engineer at Yatta Ops, Spark ETL and data quality at Stampin' Up!, Data Science Intern at CrowdStrike, AI & Platform Engineer at Volvo Cars, freelance since Aug 2023. Two years is met on any count. The "preferably ... community-based programs or social sciences" part is not met. |
| Background check (fingerprinting, credit, NCIC, DMV, TB) and a valid driver's license with a good driving record | critical (stated) | ➖ N/A | "Employment is contingent upon successfully passing pre-employment background check to include fingerprinting, credit, NCIC, DMV, and TB test. Must have a good driving record and a valid driver's license in Virginia or regional state of residence." | Conditions of hire, not skills. cv.md says nothing about a license: owner confirms. |
| Program evaluation and outcomes measurement (outcomes development, CQI projects, process and outcome evaluations) | critical (structural) | ❌ Missing | Job Summary paragraphs 1 and 2; first "ideal candidate" bullet; preferred "Experience evaluating program outcomes"; supplemental question 1 | No program evaluation or CQI work in cv.md. Adjacent: "Built interactive business intelligence dashboards for KPI tracking" (Aden); measured accuracy gains such as "Raised patent classification accuracy from 62% to 71%" (Haas); statistics degree and IEOR master's. |
| Reports, dashboards and presentations; Power BI or similar reporting tools | critical (structural) | ⚠️ Partial | Job Summary ("create reports, dashboards, and presentations"); ideal candidate "Power BI or similar reporting tools"; supplemental question 2 | "Built interactive business intelligence dashboards for KPI tracking" (Aden); "Business Intelligence Engineer" (Yatta Ops); Tableau in skills. The JD says "or similar", so Tableau counts, but Power BI itself is not in cv.md. |
| SQL, relational databases and query tools | high (structural) | ✅ Strong | Ideal candidate "relational databases and query tools such as SQL"; supplemental question 3 | "Improved data warehouse performance by 20% and built automated ETL pipelines for Microsoft SQL Server" (Yatta Ops); SQL validation scripts (Stampin' Up!); "Relational Databases (PostgreSQL, Microsoft SQL Server)", BigQuery, SparkSQL in skills. |
| Statistics and analytical skills; trend analysis | high (structural) | ✅ Strong | Ideal candidate "Strong analytical skills, knowledge of statistics"; Job Summary "trend analysis" | B.S. Statistics (Data Science); M.Eng. IEOR (GPA 4.00); R and Scikit-learn in skills. Classic program statistics (pre/post comparisons, trend tests) are not named in cv.md. |
| Clean and transform data; clear, organized reports | high (structural) | ✅ Strong | Ideal candidate "The ability to clean and transform data and create clear, organized reports and dashboards" | "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks" (Stampin' Up!); lost-rows fix that "raised rows read from a 300-unit rent roll from 40 to all 301" (Proptimal); Spark ETL into Azure Synapse. |
| Present findings clearly; act as data consultant to management and staff | high (structural) | ⚠️ Partial | Job Summary "data consultant and technical expert"; ideal candidate "ability to present ideas and findings clearly" | "Leads teams and presents to executives and stakeholders" (Summary); product owner who "turned requirements into specs" (Proptimal). No clinical or non-technical staff audience shown. |
| Microsoft Office (Word, Excel, PowerPoint) | meaningful (structural) | ⚠️ Partial | Ideal candidate "Proficiency with Microsoft Office, including Word, Excel, and PowerPoint" | Only "Developed a formula-driven Excel export verified against IronCalc recalculation" (Proptimal). Word and PowerPoint not in cv.md (common, but not shown). |
| Healthcare, behavioral health, public health, human services or government experience | meaningful (structural) | ❌ Missing | Supplemental question 4; preferred "community behavioral health settings" | No such employer in cv.md. Closest: "Trained a semantic segmentation model for cancer detection (91% accuracy)" (other clients), and a university client (UC Berkeley Haas). |
| Federal and state laws and regulations (know or learn) | meaningful (structural) | ❌ Missing | Ideal candidate "Knowledge of, or the ability to learn and apply, applicable federal and state laws and regulations" | Not in cv.md. The JD accepts "ability to learn". |
| Master's degree in a related field | preferred (stated) | ✅ Strong | "Master's degree in Public Health, Business, Data Analytics, Program Evaluation or a related field." | "M.Eng. Industrial Engineering & Operations Research", UC Berkeley, GPA 4.00. |
| Electronic health record (EHR) systems | preferred (stated) | ❌ Missing | "Familiarity with navigating electronic health record systems." | Not in cv.md. |

+2 lower-importance requirements not listed: Power BI for data cleaning and transformation (preferred; ❌ not in cv.md, adjacent Spark and SQL cleaning), maintaining reporting manuals (low signal; ⚠️ no documentation work named in cv.md beyond "set CI/CD best practices").

### Gaps

**Program evaluation and outcomes measurement (critical, ❌ Missing).**
1. Blocker level: soft. It is not in the minimum qualifications (which accept any "related work experience"), but it is the core of the Job Summary and supplemental question 1.
2. Interview risk: "How would you measure whether a substance use treatment program is working?" or "Walk us through an outcome evaluation you designed."
3. Adjacent evidence: statistics degree, IEOR master's, KPI dashboards, measuring model accuracy before and after a change (62% to 71%).
4. Mitigation: learn the basics before a panel: a logic model (inputs, activities, outputs, outcomes), process versus outcome evaluation, a PDSA cycle (Plan, Do, Study, Act, the usual CQI loop), and common behavioral health outcome measures (for example readmissions, wait times, symptom scores). Do not claim evaluation experience; explain how you would apply your statistics and data quality habits to it.

**Power BI and dashboards (critical, ⚠️ Partial).**
1. Blocker level: soft. "Power BI or similar" is in the ideal-candidate list, so Tableau and BI dashboards count, but supplemental question 2 asks directly.
2. Interview risk: "Show us a dashboard you built. How would you build one in Power BI?"
3. Adjacent evidence: BI dashboards for KPI tracking (Aden), Tableau, SQL Server warehouse work, a BI Engineer title.
4. Mitigation: be plain that your dashboards were in other tools. Build one small Power BI report on public behavioral health data (for example a state open-data table) before a panel. Power BI Desktop is a free Microsoft download, which you install yourself.

**Presenting to department staff (high, ⚠️ Partial).**
1. Blocker level: soft, but a panel tests it directly.
2. Interview risk: "Explain a finding to a clinical supervisor with no data background." or "Tell us about a time someone disagreed with your numbers." (a Have Backbone; Disagree and Commit story, your weakest area in practice).
3. Adjacent evidence: presenting to executives and stakeholders; product owner work; the Volvo Cars result (90% less processing time) as a plain-language story.
4. Mitigation: prepare two short stories told without jargon: one result, one number, one decision it changed.

**Lower-importance gaps:** behavioral health domain and EHR systems (learnable on the job; read the department's service lines on loudoun.gov), federal and state rules (the JD accepts "ability to learn"; HIPAA and 42 CFR Part 2 confidentiality for substance use records are the likely ones, my inference), Word and PowerPoint (common, but not in cv.md).

## C) Level and Strategy

1. **Level detected:** grade 126, a bachelor's plus 2 years, under a program manager. **Your natural level:** entry to mid. On level.
2. **Sell it without overselling:** lead with the Statistics degree and the M.Eng. in IEOR (a preferred qualification), then data accuracy (validation time cut 50%, rows 40 to all 301), SQL and warehouse work (+20%), and BI dashboards. Frame yourself as an analyst who also builds the pipelines and checks behind a report, which fits "clean and transform data" and "recurring and ad hoc data requests". Be plain that program evaluation, Power BI and behavioral health are new. Mandarin is not asked for but is a fair mention in a county with a large Asian American population (my inference, not stated in the JD).
3. **If they downlevel you or offer the bottom of the range:** ask for a figure at or above $80,000 (your floor), citing the master's degree (preferred) and SQL and statistics depth. See Block D for why $80,000 to $90,000 is reasonable here.

## D) Compensation and Demand

- **Company type:** Government (Loudoun County Government, a Virginia county with a published general workforce pay plan). High confidence.
- **Compensation reliability:** High for the range; the starting point inside it is not stated.

| Item | Figure | Source |
|---|---|---|
| Advertised | "$74,222.61 - $129,889.56 Annually", Grade 126, FLSA Exempt, Job Type "FT Salary W BN" | JD |
| Data Analyst, Parks, Recreation and Community Services (Loudoun, earlier posting) | $72,767.26 - $127,342.70 | WebSearch summary of a findroles/other listing; not opened |
| HR Data Analyst (Loudoun, range effective July 3, 2025) | $75,314.40 - $131,799.69, "hiring salary commensurate with experience" | WebSearch summary; not opened |
| Systems Analyst, Commissioner of the Revenue (Loudoun) | $76,820.39 - $134,435.69 | WebSearch summary; not opened |
| Human Resources Program Manager (Loudoun) | full range $77,950 - $136,412 with an "anticipated hiring range" of $105,000 - $125,000 | [ICMA posting](https://icma.org/job-posts/148210) search summary; not opened |

- **Advertised range:** "$74,222.61 - $129,889.56 Annually".
- **Likely guaranteed base:** not stated. Loudoun HR approves new-hire salary offers for county-wide consistency (search summary of a county HR posting). Some Loudoun postings print a narrower "anticipated hiring range"; this one does not. Without one, an offer could start anywhere from the minimum ($74,222.61) upward. The arithmetic midpoint of the range is about $102,056.
- **Variable or conditional cash:** none stated.
- **Expected stable cash:** base only.
- **Non-cash benefits:** "W BN" means with benefits; the posting links to the county's benefits page without listing them.
- **Fit with your targets:** the range top is above your $90,000 to $130,000 band and the midpoint is near your $100,000 target, but the bottom ($74,222.61) is $5,777.39 under your $80,000 floor. **Risk: an offer may land under $80,000.** Your form answer ($110,000 to $130,000) sits in the upper half of the range and may be read as high for a new hire.
- **Long-term potential (owner's question for $80,000 to $90,000 starts): good, with one caveat.** For: "Data Analyst" is on your target list; a stable public employer named a Forbes 2025 Best Large Employer (posting); a 15 to 30 minute commute; a pay range that reaches $129,889.56 in the same grade; Loudoun posts many analyst, systems analyst and management analyst roles, so there is an internal ladder; the skills (Power BI, SQL, outcome measures, presenting to leaders) carry to any analyst job. Caveat: the domain is behavioral health program evaluation, which moves you away from your rank 1 (customer-facing technical) and from data center or infrastructure analytics. As a solid analyst job close to home it is worth taking at $80,000 or more; below $80,000, decline or negotiate.
- **Demand:** the posting has been open since 10/05/2026 as "Continuous", which often means a hard-to-fill role or a pool for repeated openings (my inference). Loudoun County posts many data roles (several in search results).
- **Comp score:** 3/5 (market level for a county analyst; the range is wide and the start is unknown, with the bottom under your floor).

HR verification questions:
1. What is the anticipated hiring range for this position, and where would a candidate with a master's degree and about 3 years full-time land?
2. Is this role on site every day, or is telework allowed in MHSADS?
3. Is the position grant-funded, and is that funding ongoing?
4. How does pay progress within grade 126 (merit increases, steps)?
5. Which benefits come with "W BN" (Virginia Retirement System, health, leave)?
6. Is the opening one seat, or is the "Continuous" posting used for several openings?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Data Analyst \| Statistics, SQL, Dashboards and Data Quality" (used in the PDF) | Matches the title with skills cv.md supports |
| 2 | Summary | Opens on GenAI and fine-tuning | Opens on the B.S. Statistics and M.Eng. IEOR, then BI dashboards, SQL Server ETL, warehouse +20%, data quality (50%, rows 40 to all 301), SQL, Python, R and Tableau with relational databases, presenting, Mandarin | The ideal-candidate list asks for statistics, SQL and relational databases, cleaning data and reports |
| 3 | Core competencies | None | Statistical Analysis (B.S. Statistics); SQL and Relational Databases; Business Intelligence Dashboards; Tableau, Python and R; Data Quality (Great Expectations); ETL Pipelines and Data Modeling; Presenting to Executives and Stakeholders; English and Mandarin | JD terms cv.md supports |
| 4 | Bullet order | AI bullets lead the freelance block | Aden dashboards, the lost-rows fix and the Excel export lead; the cancer detection model added (the only health-related item in cv.md) | Puts dashboards, accuracy and the health item on top |
| 5 | Skills order | AI/ML first | Languages (R moved up), Data Engineering, Databases, then Tableau first in its line; AI/ML near the end | A screener reads the top lines |
| 6 | NEOGOV work history | Not yet entered | Enter each job with its cv.md bullets; the posting says the resume is "supplemental information only" and "see resume" entries are rejected | Incomplete applications are not considered |

Do not add Power BI, program evaluation, EHR, behavioral health or Word and PowerPoint to the CV unless true.

LinkedIn: headline "Data and AI Engineer | SQL, Python, R, Tableau, BI Dashboards | B.S. Statistics, M.Eng. IEOR (UC Berkeley)"; pin SQL, Data Analysis, Statistics, Data Quality, Tableau.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Clean and transform data | Lost rows (Proptimal) | Extraction read 40 rows of a 300-unit rent roll | Find the silent loss before numbers reached users | Traced it, moved to parallel 2-page PDF windows | 40 to all 301 rows; 22-page read 87s to 29s | Suggested: a source versus output row-count check is the habit a quality assurance report needs |
| 2 | Best practices in data analysis processes | Validation automation (Stampin' Up!) | Data validation was slow | Speed it up without dropping checks | Parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Yours to fill: one real error a check caught |
| 3 | Reports and dashboards | KPI dashboards (Aden) | Aden needed KPI tracking | Build dashboards | Built interactive BI dashboards | No metric in cv.md | Yours to fill: tool, audience, one decision it informed |
| 4 | SQL and relational databases | Warehouse tuning (Yatta Ops) | A SQL Server warehouse | Faster queries, automated loads | Built automated ETL pipelines for Microsoft SQL Server | Warehouse performance +20% | Yours to fill: what you changed |
| 5 | Measure outcomes; recommend improvements | Patent classification (UC Berkeley Haas) | Accuracy was low | Raise it and show it | Transformer classifiers and summarization | 62% to 71% | Frame as before and after measurement: the same logic as an outcome evaluation |
| 6 | Present findings clearly | Support classification (Volvo Cars) | Support requests needed triage | Cut processing time | Built a GPT-based text classification system | Processing time cut 90% | Tell it in plain words first, method second |
| 7 | Health-related data | Cancer detection model (other clients) | A health imaging use case | Build and deploy a model | Trained a semantic segmentation model, deployed as an API on AWS | 91% accuracy | Yours to fill: how the data was checked; do not overstate clinical experience |
| 8 | Collaborate with management and staff; disagree well | Product owner (Proptimal) | Pre-launch platform, 4 engineers | Turn requirements into work | Turned requirements into specs, assigned work, reviewed code | Team delivered; no metric in cv.md | Yours to fill: a time you disagreed and then committed |

Stories stay in this block; not added to `interview-prep/story-bank.md`.

**Recommended case study:** take a public behavioral health dataset (for example a state open-data table of service counts or wait times by quarter), clean it in SQL or Python, and build a one-page Power BI report with one outcome measure, one trend and three plain-English findings plus one improvement recommendation. It covers Power BI, outcomes measurement and presenting at once, and is honest.

**Panel prep:** public-sector panels often ask every candidate the same questions and score the answers. Likely topics: how you clean messy data; how you check a report is right; how you would measure a program's outcomes; explaining a finding to non-technical staff; handling confidential health data; why public service.

**Red-flag questions:**
- "You have no program evaluation or behavioral health experience." Say so; describe how your statistics training and data quality habits apply, and show the small case study.
- "Your background is engineering and LLMs. Why a county data role?" You want your data work to drive decisions with visible community impact, close to home in Loudoun.
- "Why did the Volvo Cars role end?" The role ended March 2026; freelance since August 2023; available immediately. Do not mention a layoff.
- "This work involves sensitive health records." Talk about care with confidential data and accuracy; do not claim HIPAA training.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, invisible characters, instruction-shaped lines or look-alike words). No text in the posting is aimed at an AI or a reviewer.

**Assessment:** **High Confidence**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Opening Date 10/05/2026, Closing Date "Continuous", fetched live on 2026-12-18 with an Apply button in the page. About 10 weeks old. Apply-button behavior: unverified (batch mode). | Neutral |
| Description quality | Named program (Quality Assurance), named supervisor title, realistic 2-year bar, posted pay and grade, five specific supplemental questions, background check stated. Workplace type missing. | Positive |
| Company hiring signals | A county government with a published pay plan; many current analyst postings in search results. No hiring freeze found in this run (not searched in depth). | Positive |
| Reposting | `data/scan-history.tsv` has this URL once (2026-12-17, skipped for location by the scanner). No other Loudoun "Data Analyst" row in the scan history. The 10-week "Continuous" status is normal for county open-until-filled postings. | Neutral |
| Role-company fit | Outcome reporting and quality improvement is a standard need for a community services board. | Positive |
| Employment classification | not evaluated (batch) | - |
| AI-buzzword vs infrastructure | No AI or transformation claims; not flagged | Clear |

**Other signals:** 11: the posting has no citizenship or immigration-status requirement, so nothing fires. 13 (range width): $129,889.56 - $74,222.61 = $55,666.95, more than half the floor ($37,111.31), so the range is wide; this is a general heuristic on the posting's own numbers, not a legal threshold. 15 (a): no AI-screening statement in the posting. 22 (a): the posting states accommodation is available: "Applicants who wish to request a reasonable accommodation during the recruitment process should call Human Resources directly at 703-777-0213 or email Human Resources." 12, 15 (b), 19 and 22 (b): Virginia has no row in those tables. 19 (a): the posting does not state whether one vacancy or a pool exists. 8, 9, 10, 14, 16, 17, 18, 20, 21: triggers do not hold (no foreign terms, no job-board tag compared, direct employer posting, a range not a fixed amount, no fixed term, Leesburg needs no relocation, not recruiter outreach, paid role, no fee). Informational, not legal advice.

## Verdict (lead)

**Apply.** "Data Analyst" is a title on your list, the job is in Leesburg, you meet the minimum bar (a related bachelor's plus 2 years of data work), and your SQL, statistics, data quality and dashboard work fits the duties; the gaps are program evaluation, Power BI and behavioral health, and pay may start near the $74,222.61 bottom of the range, under your $80,000 floor.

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
| Accommodation notice | ℹ️ states accommodation available: "Applicants who wish to request a reasonable accommodation during the recruitment process should call Human Resources directly" |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 3.5/5 | supported | Block B against cv.md: strong on degree, 2+ years, SQL, statistics, data cleaning and the preferred master's; partial on dashboards (no Power BI), presenting and Office; missing program evaluation, behavioral health and EHR | How much the panel weighs program evaluation experience |
| North Star alignment | 3.5/5 | partial | "Data Analyst" is a target title (rank 2) in an OK city; the domain is behavioral health, not infrastructure; workplace type not stated | Telework or fully on site? |
| Compensation | 3/5 | partial | JD range $74,222.61 - $129,889.56; no hiring range printed; Loudoun HR approves offers | Where an offer would start |
| Cultural signals | 3.5/5 | partial | Stable public employer, Forbes 2025 Best Large Employers (posting); no coding test signal | Team size; telework |
| Red flags | none | supported | Clean integrity check; no dealbreaker sentence; direct employer posting | - |
| **Global** | **3.6/5** | | | |

**Evidence confidence:** Medium - requirements, pay and CV match rest on the JD and cv.md; the starting salary and workplace type are not stated.

Verification priorities:
1. The anticipated hiring range (ask HR whether an offer can be $80,000 or more).
2. Whether the role is fully on site in Leesburg.
3. Whether you hold a valid Virginia driver's license with a good record (a condition of hire).

**Positioning band:** target - the minimum bar is a related bachelor's plus 2 years, which you meet, and the seat is an individual-contributor analyst role under a program manager; program evaluation and the behavioral health domain are the stretch.

## Extracted Keywords

- Data Analysis
- Program Evaluation
- Outcomes Measurement
- Trend Analysis
- Quality Improvement
- Dashboards
- Reports
- Presentations
- Power BI
- SQL
- Relational Databases
- Statistics
- Microsoft Office
- Excel
- PowerPoint
- Clean and Transform Data
- Electronic Health Records
- Behavioral Health
- Public Health
- Stakeholders

## Keyword Coverage

**ATS coverage: 30%** (6/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (6):** Dashboards, SQL, Relational Databases, Statistics, Excel, Stakeholders

**Missing (14):** Data Analysis, Program Evaluation, Outcomes Measurement, Trend Analysis, Quality Improvement, Reports, Presentations, Power BI, Microsoft Office, PowerPoint, Clean and Transform Data, Electronic Health Records, Behavioral Health, Public Health

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience - reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

---

## Job Description (archived verbatim)

# Data Analyst: Loudoun County Government

- **Title:** Data Analyst
- **Department:** MH Substance Abuse & Developmental Services (Quality Assurance Program)
- **Employer:** Loudoun County Government
- **URL:** https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst
- **Location:** Leesburg, VA (1 Harrison Street SE, Leesburg, Virginia, 20175)
- **Pay:** $74,222.61 - $129,889.56 Annually (Grade 126, FLSA Exempt, FT Salary W BN)
- **Job Number:** 27-00843
- **Opening (posted) date:** 10/05/2026
- **Closing date:** Continuous
- **Fetched:** 2026-12-18 with curl from the employer's governmentjobs.com page (HTTP 200, Apply button present). Text below is the posting body as served, including the supplemental questions tab.

---

Data Analyst

Print

Apply

Data Analyst

Salary

$74,222.61 - $129,889.56 Annually

Location

Leesburg, VA

Job Type

FT Salary W BN

Job Number

27-00843

Department

MH Substance Abuse & Developmental Services

Opening Date

10/05/2026

Closing Date

Continuous

FLSA

Exempt

Grade

126

-
Description

-
Benefits

-
Questions

Loudoun County Government has been named one of Forbes' 2025 Best Large Employers! We’re proud to be recognized nationally for our commitment to employee satisfaction and excellence in public service. At Loudoun County, we bring together talented professionals from all backgrounds to make a meaningful impact in a dynamic, growing community — that’s The Loudoun Difference.

Welcome and thank you for your interest in employment with Loudoun County Government!

ALL SECTIONS OF THE APPLICATION MUST BE COMPLETED IN ITS ENTIRETY.  THE RESUME IS CONSIDERED SUPPLEMENTAL INFORMATION ONLY.  APPLICATIONS THAT ARE INCOMPLETE OR INDICATE 'SEE RESUME' WILL NOT BE TAKEN INTO CONSIDERATION.

_________________________________________________________________________________________

Introduction

The Loudoun County Department of Mental Health, Substance Abuse and Developmental Services is seeking a talented and motivated individual to serve as an Data Analyst in the Quality Assurance Program. In this role, you will work with a trusted and reputable team that has a history of success connecting individuals and their families with person-centered, recovery-oriented services and support.We welcome new teammates who approach their professional careers with enthusiasm and dedication to our diverse and fast-growing county. Come be a part of something that matters.

Job Summary

Under the supervision of the O&E Program Manager, the Data Analyst will perform duties including data collection, analysis, reporting, outcomes measurement, trend analysis, technical support, program evaluation and quality improvement functions.
This person will analyze, prepare, and present data for recurring and ad hoc data requests. This person will create reports, dashboards, and presentations to support data-driven decision making for both internal and external stakeholders. The Data Analyst will be responsible for maintaining reporting manuals and will be committed to best practices in data analysis processes. This person will assist in program evaluation through outcomes development, assistance in Continuous Quality Improvement (CQI) projects, and process and outcome evaluations. The Data Analyst will use data to make recommendations for improvement initiatives, Department goals, and increasing the quality of care.
The Data Analyst will serve as a data consultant and technical expert, collaborating with Department management and staff to provide support related to data collection, analysis, data interpretation, outcomes measurement, and software utilization.

The ideal candidate will possess:
- Strong analytical skills, knowledge of statistics, and experience conducting analyses and evaluating program outcomes.
- Proficiency with Microsoft Office, including Word, Excel, and PowerPoint; Power BI or similar reporting tools and relational databases and query tools such as SQL.
- The ability to clean and transform data and create clear, organized reports and dashboards.
- Effective verbal and written communication skills, including the ability to present ideas and findings clearly.
- Strong organizational skills, flexibility, and the ability to manage multiple priorities and collaborate effectively.
- Knowledge of, or the ability to learn and apply, applicable federal and state laws and regulations.

Minimum Qualifications

Bachelor's degree from an accredited college or university in Public Health, Business, Data Analytics, Program Evaluation or a related field, and at least two (2) years of related work experience preferably in conducting data analysis or program evaluation and managing outcomes for community-based programs or social sciences or equivalent combination of education and experience.

Preferred Qualifications:
- Master’s degree in Public Health, Business, Data Analytics, Program Evaluation or a related field.
- Experience evaluating program outcomes.
- Experience using Power BI for data cleaning and transformation.
- Familiarity with navigating electronic health record systems.
- Knowledge of or practical experience in community behavioral health settings.

Job Contingencies and Special Requirements

Employment is contingent upon successfully passing pre-employment background check to include fingerprinting, credit, NCIC, DMV, and TB test. Must have a good driving record and a valid driver's license in Virginia or regional state of residence.

_________________________________________________________________________________________

Equal Employment Opportunity

Loudoun County Government prides itself on fostering a diverse and inclusive workplace that promotes employee wellness and work-life balance. As an equal opportunity employer, we consider all qualified applicants regardless of age, color, disability, gender identity, genetic information, national origin, political affiliation, race, religion, sex, sexual orientation or other non-merit factors.

Reasonable Accommodation

Applicants who wish to request a reasonable accommodation during the recruitment process should call Human Resources directly at

703-777-0213 or email Human Resources.

Loudoun County Government offers a variety of benefits to both regular full time and part time employees. To view the comprehensive benefits package we have to offer you when you join our team, please click here.

Employees hired into Regular Part-Time Intermittent positions are eligible for limited County employee benefit programs, based on the position’s regularly scheduled hours. Benefits eligibility for temporary employees are dependent on duration of assignment and number of scheduled hours.

01

How many years of data analysis/program evaluation experience do you have?

02

What experience do you have with Power BI or similar tools?

---

## Machine Summary

```yaml
company: "Loudoun County Government"
role: "Data Analyst"
job_facts_cache: null
score: 3.6
legitimacy_tier: "High Confidence"
archetype: "Data, Analytics and Automation"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "No program evaluation, outcomes measurement or CQI experience in cv.md"
  - "Power BI not in cv.md (JD accepts 'or similar'; Tableau and BI dashboards shown)"
  - "No behavioral health, human services or government experience; no EHR systems"
  - "Starting salary not stated; range bottom $74,222.61 is under the $80,000 floor"
  - "Workplace type not stated (remote status unclear)"
  - "Valid Virginia driver's license required; not confirmed in profile"
top_strengths:
  - "B.S. Statistics (Data Science) plus M.Eng. IEOR (preferred master's met)"
  - "SQL Server ETL and warehouse performance +20%; relational databases"
  - "Data quality: validation time cut 50%; lost rows 40 to all 301"
  - "BI dashboards for KPI tracking and Tableau"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "partial"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Anticipated hiring range for an offer"
  - "Telework or fully on site in Leesburg"
  - "Owner holds a valid Virginia driver's license"
positioning_band: "target"
positioning_band_reason: "A related bachelor's plus 2 years is the bar, which is met, for an individual-contributor analyst under a program manager; program evaluation and the behavioral health domain are the stretch."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "partial"
evidence_freshness: "not_evaluated"
next_action: "Owner confirms the driver's license and pay floor, then creates or signs into the NEOGOV account and applies with the drafted supplemental answers."
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: "$74,222.61 - $129,889.56 Annually"
reports_to: "O&E Program Manager"
posting_location: "Leesburg, VA"
requirement_importance:
  - requirement: "Bachelor's in a related field plus 2 years of related work"
    jd_signal: "Bachelor's degree from an accredited college or university in Public Health, Business, Data Analytics, Program Evaluation or a related field, and at least two (2) years of related work experience"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Background check and valid driver's license"
    jd_signal: "Employment is contingent upon successfully passing pre-employment background check to include fingerprinting, credit, NCIC, DMV, and TB test. Must have a good driving record and a valid driver's license in Virginia or regional state of residence."
    evidence: "stated"
    importance: "critical"
    match: "na"
  - requirement: "Program evaluation and outcomes measurement"
    jd_signal: "Job Summary paragraphs 1 and 2; first ideal-candidate bullet; preferred qualification; supplemental question 1"
    evidence: "structural"
    importance: "critical"
    match: "missing"
  - requirement: "Reports, dashboards and presentations; Power BI or similar"
    jd_signal: "Job Summary; ideal-candidate bullet 2; supplemental question 2"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "SQL, relational databases and query tools"
    jd_signal: "Ideal-candidate bullet 2; supplemental question 3"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Statistics and analytical skills; trend analysis"
    jd_signal: "Ideal-candidate bullet 1; Job Summary"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Clean and transform data; clear reports"
    jd_signal: "Ideal-candidate bullet 3"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Present findings; data consultant to management and staff"
    jd_signal: "Job Summary paragraph 3; ideal-candidate bullet 4"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Microsoft Office (Word, Excel, PowerPoint)"
    jd_signal: "Ideal-candidate bullet 2"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Healthcare, behavioral health, public health, human services or government experience"
    jd_signal: "Supplemental question 4; preferred qualification"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Federal and state laws and regulations"
    jd_signal: "Ideal-candidate bullet 6"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Master's degree in a related field"
    jd_signal: "Master's degree in Public Health, Business, Data Analytics, Program Evaluation or a related field."
    evidence: "stated"
    importance: "preferred"
    match: "strong"
  - requirement: "Electronic health record systems"
    jd_signal: "Familiarity with navigating electronic health record systems."
    evidence: "stated"
    importance: "preferred"
    match: "missing"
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
  accommodation_notice: "states_accommodation"
```
