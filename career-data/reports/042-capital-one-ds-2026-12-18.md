# Evaluation: Capital One - Associate, Data Scientist - US Card

**Date:** 2026-12-18
**Via:** direct application (no agency); posting read on Capital One's own careers site, apply link goes to Capital One's Workday
**Archetype:** Data, Analytics and Automation (rank 2) with Applied AI (rank 4): an entry-level data scientist seat building ML models on card data
**Score:** 3.7/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://capitalone.wd12.myworkdayjobs.com/Capital_One/job/McLean-VA/Associate--Data-Scientist---US-Card_R1005289-1
**Posting read:** https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112 (same requisition R1005289; page live on 2026-12-18 with an Apply link to the Workday URL above)
**Requisition:** R1005289 (job code DSSI35)
**Location and commute:** McLean, VA only. The posting does not say on-site or hybrid; the careers page tags it "Not Remote". **Borderline commute** (roughly 30 miles from Aldie by road, my estimate, not a measured route).
**Pay as posted:** "McLean, VA: $116,600 - $133,100 for Assoc, Data Science", plus performance based incentive pay
**Closing date:** none stated ("This role is expected to accept applications for a minimum of 5 business days"); posted 2026-12-17
**PDF:** output/042-capital-one-ds-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 042
**Flags:** borderline commute; office schedule not stated in the posting; **likely coding test** (Capital One's Power Day for data science usually includes a coding exercise and a case)

**Apply.** An entry-level data scientist seat whose only basic qualification (a quantitative Bachelor's) you exceed, with ML model work, Python, SQL and Spark that match the core of the job and McLean pay of $116,600 to $133,100 above your target; the costs are a borderline commute, a likely three-day office week, a Power Day with a coding exercise and a case, and no credit card or Databricks experience.

---

## A) Role Summary

| Field | Value |
|---|---|
| Detected archetype | Data, Analytics and Automation (rank 2), with Applied AI (rank 4). "Data Scientist" is not on your target title list, but the work (Python, SQL, Spark, ML models) sits between your rank 2 and rank 4 families. |
| Domain | Consumer credit cards: marketing, acquisitions, underwriting and fraud prevention ("across the entire credit card lifecycle") |
| Function | Build ML models "through all phases of development, from design through training, evaluation, validation, and implementation"; analyze large numeric and text data; explain results to business partners |
| Seniority | Associate: Capital One's entry data science level. Basic qualification is only a quantitative Bachelor's (current students may apply). Preferred: 1 year each of analytics, Python/Scala/R, ML and SQL. Not senior. |
| Remote / work mode | Not stated in the text. Careers page metadata: "Not Remote". Capital One's careers site describes hybrid associates as in the office three days a week ([capitalonecareers.com](https://www.capitalonecareers.com/a-hybrid-work-model-at-capital-one-101)); third-party trackers say Tuesday to Thursday ([Flex Index](https://www.flexindex.com/company/capital-one)). Treat as hybrid, three days, until the recruiter confirms. |
| Team size | Not stated. Team is the US Card Data Science organization; you partner with "data scientists, software engineers, and product managers". |
| Reports to | Not stated |
| TL;DR | Entry-level ML modeling job on the credit card business at Capital One HQ. You meet the bar on paper with room to spare; the hurdles are the interview (Power Day: coding plus case) and the commute. |
| Profile caps and overrides | Hard limits checked, none hit: McLean is on your borderline list (allowed, flagged); no citizenship, clearance or public trust wording; title is Associate, not Senior; top of pay $133,100 is below $150,000; not Amazon; not technician work; no travel stated. Flags applied under the 2026-12-18 rules: borderline commute, likely coding test. |
| Culture screen | **caution.** Your `culture_screen.require` item is a practical interview process. Anonymous reports describe Capital One's data science Power Day as a case on an ML business problem, a stats role play, a hiring manager round and a technical code round (one report: "a technical code review"; another: "coding from scratch") ([Glassdoor](https://www.glassdoor.com/Interview/Capital-One-Interview-E3736-RVW92637009.htm), [Exponent](https://www.tryexponent.com/blog/capital-one-interview-process)). The case parts are practical; the coding part is the risk. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`, and `needs_sponsorship` is false. The JD says: "At this time, Capital One will not sponsor a new applicant for employment authorization, or offer any immigration related support for this position". That refusal does not affect you as a green card holder. No citizenship, clearance or public trust wording.

**Triage note re-judged:** the triage note scored this 3.7 under the old rules. Under today's rules nothing in it is a hard limit: McLean is borderline (flag), and a coding exercise is a flag, not a skip.

## B) CV Match

Pass 1 (Requirement, JD signal, Importance) was written from the JD alone before cv.md was read; pass 2 added Match and Evidence.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Work authorization without sponsorship | critical (stated) | ✅ Strong | "Capital One will not sponsor a new applicant for employment authorization, or offer any immigration related support for this position" | US lawful permanent resident (config/profile.yml); no sponsorship needed now or later |
| Bachelor's degree in a quantitative field | critical (stated) | ✅ Strong | "A Bachelor's Degree in a quantitative field (Data Science, Analytics, Statistics, Physics, Economics, Engineering, Operations Research, Mathematics, Computer Science, or a related quantitative field)" | B.S. Statistics (Data Science), Brigham Young University, GPA 3.99; also M.Eng. Industrial Engineering & Operations Research, UC Berkeley, GPA 4.00 |
| Build ML models through all phases: design, training, evaluation, validation, implementation | critical (structural) | ✅ Strong | Role Description bullet 3; the title | "Raised patent classification accuracy from 62% to 71% with Transformer classifiers and summarization"; "Trained a semantic segmentation model for cancer detection (91% accuracy) and deployed it as an API on AWS"; "Cut customer support processing time by 90% with a GPT-based text classification system"; Llama-based threat classifier at CrowdStrike |
| Python, SQL or Databricks, PySpark | high (structural) | ⚠️ Partial | Role Description bullet 2: "Python, SQL or Databricks, PySpark and more" | Python and SQL throughout; "Built Spark ETL pipelines that load JSON from OAuth REST APIs into Azure Synapse Analytics"; Spark platform on Azure. cv.md does not name PySpark or Databricks. |
| Statistical modeling: model building, validation and evaluation; clustering, classification, sentiment analysis | high (structural) | ⚠️ Partial | Ideal Candidate, "Statistically-minded" bullet | B.S. Statistics; classification is strong (three classifiers above); NLP and Scikit-learn in skills. Clustering and sentiment analysis are not named in cv.md. |
| Big data: retrieve, combine and analyze data from many sources and structures | high (structural) | ✅ Strong | Ideal Candidate, "A data guru" bullet; Role Description "huge volumes of numeric and textual data" | Spark ETL from REST API JSON into Synapse and ADLS; GCP BigQuery database of normalized CVE data; SQL Server warehouse +20%; "backend API and data pipelines to handle high-throughput enterprise data" |
| Translate complex work into business goals; partner across data science, engineering and product | high (structural) | ✅ Strong | Role Description bullets 1 and 4 | "Leads teams and presents to executives and stakeholders"; technical lead and product owner who "turned requirements into specs" for a 4-engineer team |
| Credit card lifecycle domain (marketing, acquisitions, underwriting, fraud) | meaningful (structural) | ❌ Missing | Team Description paragraph | No credit, lending or card work in cv.md. Nearest: Proptimal, an AI financial modeling platform for commercial real estate; a crypto AI agent on market data |
| Research and apply state-of-the-art methods; open to time series and deep learning | meaningful (structural) | ✅ Strong | Ideal Candidate, "Innovative" and "Statistically-minded" bullets | Transformers, PyTorch, QLoRA fine-tuning, local LLM inference, RAG; deep learning shown by the segmentation model. Time series not shown. |
| Experience working with AWS | preferred (structural) | ✅ Strong | Preferred Qualifications bullet 1 | AWS (S3, EC2, Lambda, SageMaker); model deployed as an API on AWS |
| Command-line interface | preferred (structural) | ✅ Strong | Preferred Qualifications bullet 2 | Bash, Linux, automation scripts in Bash |
| At least 1 year each of data analytics, Python/Scala/R, ML and SQL | preferred (structural) | ✅ Strong | Preferred Qualifications bullets 3 to 6 | Python and SQL since Yatta Ops (Dec 2021); ML since Aug 2023 (CrowdStrike, Haas, Volvo Cars); BI dashboards and warehouse work |

### Gaps and mitigation

**Python, SQL or Databricks, PySpark (high, Partial)**
1. Soft gap. The basic qualification is only a degree; this is a "how you will work" line.
2. Adjacent: Spark ETL pipelines and an Azure Spark platform; Python everywhere.
3. Proof: Stampin' Up! Spark ETL into Synapse and ADLS.
4. Interview risk: the coding round may be in Python with pandas or PySpark, and a question like "have you used Databricks?" Mitigation: say plainly you have used Spark and SparkSQL but not Databricks; spend an hour on a Databricks community notebook so you can describe it honestly. Only say PySpark on the form if your Stampin' Up! pipelines were written in PySpark (cv.md does not say).

**Statistical modeling: clustering and sentiment analysis (high, Partial)**
1. Soft gap. Classification is the center of your ML work and the JD lists clustering and sentiment as examples, not musts.
2. Adjacent: NLP and text classification (Volvo GPT classifier, patent classifiers), B.S. Statistics.
3. Proof: patent classification 62% to 71%.
4. Interview risk: the stats role play and the case usually ask you to pick a model, choose a metric, explain validation (train, validation, test split, cross-validation, leakage), and read results (precision and recall for fraud, AUC for credit). Mitigation: rehearse one full model story (Haas patent classifier: data, baseline, model choice, metric, validation, result 62% to 71%) and one fraud or credit case aloud, covering class imbalance, threshold choice and cost of false positives.

**Credit card domain (meaningful, Missing):** learn the basics before the case: card revenue (interest, interchange, fees), losses (charge-offs), response rate in marketing, approval rate in acquisitions, and fraud precision versus customer friction.

## C) Level and Strategy

1. **JD level vs your natural level.** Associate is Capital One's entry data science level (the ladder runs Associate, Senior Associate, Principal Associate, then Manager). Your natural level is entry to mid. You meet everything asked and more (Master's plus about 3 years full-time). Your rule against "Senior" titles rules out Senior Associate, so Associate is the right seat for you at Capital One.
2. **How to sell it without lying.** Lead with ML models you built end to end, which is exactly the job description's core bullet: patent classifiers (62% to 71%), the GPT text classifier (90% less support processing time), the segmentation model deployed on AWS. Add the two degrees, then Spark and SQL data work. Do not call yourself a data scientist by title; you held "Data Science Intern" at CrowdStrike and engineering titles since.
3. **If they downlevel or uplevel.** There is no level below Associate except intern. If a recruiter suggests Senior Associate instead, that is your decision (your rule says no Senior titles; Capital One's Senior Associate is still an individual contributor rung). Pay at Associate already covers your target.

## D) Compensation and Demand

- **Company type:** Enterprise / traditional corporate (large public bank with structured levels). High confidence.
- **Compensation reliability:** High. The JD states the figure as the full-time annual salary range for McLean.

| Item | Figure | Source |
|---|---|---|
| Advertised, McLean | "McLean, VA: $116,600 - $133,100 for Assoc, Data Science" | JD |
| Levels.fyi, Associate Data Scientist, Northern Virginia and DC | About $132K base and total | Search-result summary of [levels.fyi](https://www.levels.fyi/companies/capital-one/salaries/data-scientist/locations/northern-virginia-washington-dc); not opened, few or no individual entries at this level |
| Capital One Principal Associate, Data Science, McLean (two levels up, for scale) | "$161,800 - $184,600 for Princ Associate, Data Science" | Search-result summary of a [Capital One posting](https://www.capitalonecareers.com/en/job/mclean/principal-associate-data-scientist-ai-foundations/1732/89564469440); not opened |

- **Advertised range:** "McLean, VA: $116,600 - $133,100 for Assoc, Data Science"
- **Likely guaranteed base:** inside that range.
- **Variable or conditional cash:** "eligible to earn performance based incentive compensation, which may include cash bonus(es) and/or long term incentives (LTI)". No target stated.
- **Expected stable cash:** base only; treat the bonus as upside.
- **Non-cash benefits:** "health, financial and other benefits", not itemized.
- **Fit with your targets:** the whole range is above your $100,000 target; your form answer ($110,000 to $130,000) sits inside it; the top is far below $150,000, so no over-level signal.
- **Demand:** your scan on 2026-12-16 saw dozens of Capital One data science postings at every level (Senior Associate, Principal Associate, Manager and above in US Card, Applied AI, Credit Risk and others). This is the only Associate-level one seen so far, so it may draw many applicants.
- **Comp score:** 4.5/5 (posted base above your target and at the market figure found).

HR verification questions:
1. Where in $116,600 - $133,100 would an offer land for a Master's plus about 3 years full-time?
2. What is the incentive target at Associate, cash and LTI?
3. Is the role hybrid, how many office days, and which McLean building?
4. Which part of US Card is the team in (marketing, acquisitions, underwriting or fraud)?
5. What does the Power Day include for this team: coding language, a take-home, or a case?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Machine Learning and Data Engineer \| Python, SQL, Spark" (used in the PDF) | The job is ML models on Python, SQL and Spark; no "Data Scientist" title claim |
| 2 | Summary | Opens on GenAI and fine-tuning | Opens on B.S. Statistics (Data Science) and the M.Eng., then three model results (62% to 71%, 90%, 91% on AWS), then Spark and SQL data work | The only basic qualification is the degree; the core bullet is model building |
| 3 | Core competencies | None | Text Classification and NLP; Python and SQL; Apache Spark and SparkSQL; Scikit-learn and PyTorch; Transformers and Fine-Tuning (QLoRA); Data Quality (Great Expectations); ETL Pipelines and Data Warehousing; AWS (S3, EC2, Lambda, SageMaker) | JD terms that cv.md supports |
| 4 | Bullet order | Proptimal bullets lead the freelance block | Haas patent classifier, Haas fine-tuning and the AWS segmentation model first; Volvo's 90% classifier first in Volvo | Puts model-building proof on top |
| 5 | Skills order | Frameworks before AI/ML | Languages, then AI/ML, then Data Engineering and Databases | A recruiter reads the top lines |

Do not add Databricks, PySpark, clustering, sentiment analysis, time series, Scala or credit card work to the CV.

LinkedIn: headline "Machine Learning and Data Engineer | Python, SQL, Spark | B.S. Statistics, M.Eng. IEOR (UC Berkeley)"; pin Machine Learning, Python, SQL, Apache Spark, NLP; Open to work (recruiters only) with "Data Scientist" and Northern Virginia.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Build ML models from design to validation | Haas patent classifier | UC Berkeley Haas needed patents sorted into classes | Improve classification accuracy | Built Transformer classifiers with summarization of long patent texts | Accuracy from 62% to 71% | Say how you validated (held-out set) and what you would try next |
| 2 | Model implementation, AWS | Segmentation model deployed | A client needed cancer detection from images | Train and ship a model | Trained a semantic segmentation model, deployed it as an API on AWS | 91% accuracy | Shows the "implementation" step most entry candidates lack |
| 3 | Classification, business impact | Volvo GPT text classification | Customer support at Volvo Cars handled requests by hand | Speed up processing | Built a GPT-based text classification system | Support processing time cut by 90% | Tie the metric to a business goal, as the JD asks |
| 4 | Big data from many sources | Stampin' Up! Spark ETL | Data came as JSON from OAuth REST APIs | Load it into Azure Synapse Analytics and ADLS | Built Spark ETL pipelines | Data available in the warehouse; validation time cut 50% with Great Expectations checks | Understanding the data is half of data science |
| 5 | Data quality and debugging | Proptimal lost rows | A 300-unit rent roll read only 40 rows | Find the silent data loss | Traced it and moved to parallel 2-page PDF windows | All 301 rows read; 22-page read from 87s to 29s | Check row counts before trusting a model's input |
| 6 | Translate work into business goals | Presenting to executives and leading Proptimal | Pre-launch product with a 4-engineer team | Turn requirements into specs | Led as technical lead and product owner, assigned work, reviewed code | Team delivered the agent and extraction features | Good for "tell me about explaining a technical result" |
| 7 | Research state-of-the-art methods | Fine-tuning and local LLMs at Haas | Long patent texts had to stay secure | Run models locally and improve them | Deployed local LLMs; fine-tuned GPT and Llama with QLoRA and Unsloth | Secure inference on long texts | Shows you pick up new methods |
| 8 | Disagreeing about a model choice | Deterministic calculation engine | At Proptimal the LLM could have computed numbers | Keep financial numbers correct | Designed the agent so the model proposes edits and a deterministic engine computes every number | Every number traceable | A model is not always the right tool; say why |

**Recommended case study:** the Haas patent classifier, told as a full ML lifecycle: problem, data, baseline, model, metric, validation, result (62% to 71%), and what you would monitor after launch. Capital One's case round reportedly asks for exactly this lifecycle on a business problem.

**Interview prep (Power Day, from anonymous reports, not team-specific):**
- **Likely coding test (flag).** Reports mention a timed online coding test (CodeSignal) before the Power Day, and a Power Day round of either coding from scratch or reviewing and fixing code. For data science expect Python and pandas or SQL, easy to medium. Practice 10 to 15 easy and medium Python and SQL problems under time.
- **Case:** an ML business problem (for example, a fraud model or a marketing response model): pick the target, features, model, metric and validation, and explain the business trade-off.
- **Stats role play:** explain a statistical idea (p-value, A/B test, overfitting, precision versus recall) to a non-technical partner.
- **Behavioral / hiring manager:** why Capital One, why data science, a disagreement story.

**Likely red-flag questions:**
- "Your titles are engineering, not data science. Why this role?" Your model work (three classifiers, a deployed segmentation model) is data science work; you want to spend more time on modeling and its business use.
- "You have a Master's and about 3 years. Why Associate?" It is the level that matches the posting's work and your goal of modeling full time; the pay range fits.
- "Why did the Volvo Cars role end?" The role ended March 2026; freelance since August 2023; available immediately. Do not mention a layoff.
- "Can you be in McLean three days a week?" Decide before the screen; McLean is a borderline commute for you.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, invisible characters, instruction-shaped lines or look-alike words). On the raw careers page HTML, the hidden blocks it lists are site chrome (search form, email field), not job text. No text in the posting is aimed at an AI or a reviewer.

**Assessment:** **High Confidence**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Careers page shows "Posted 12/17/2026" (datePosted 2026-12-17); read 2026-12-18. Workday page itself and its apply-button state: unverified (batch mode). | Positive |
| Apply path | Careers page Apply link points to the Workday requisition R1005289; the form sits behind a Capital One candidate sign-in. application_access: login_required (the apply link is a Workday `/apply` path; Capital One's Workday asks for a candidate account), not tested. | Neutral |
| Description quality | Specific stack (Python, SQL or Databricks, PySpark), clear basic and preferred qualifications, pay by location, a team description naming the card lifecycle stages. Shared Capital One data science template text in places. | Positive |
| Layoffs / hiring freeze | Capital One cut more than 1,100 roles in 2026 tied to the Discover integration, mostly at the former Discover headquarters in Riverwoods, Illinois ([Banking Dive](https://www.bankingdive.com/news/capital-one-discover-job-cuts-layoffs/813908/)), as found for report 015. Not this team or McLean. | Neutral |
| Reposting | `data/scan-history.tsv`: R1005289 first seen 2026-12-17, again 2026-12-18; no earlier Associate, Data Scientist - US Card posting. Other US Card data science requisitions (Manager, Senior Manager, Director) seen 2026-12-16. | Neutral |
| Role-company fit | Capital One is a data-driven card issuer with a large US Card data science organization; many sibling postings open | Positive |
| Employment classification | not evaluated (batch) | - |
| AI-buzzword vs infrastructure | No transformation claims beyond normal ML language; not flagged | Clear |

**Other signals:** 13 (range width): $133,100 - $116,600 = $16,500, below half the floor ($58,300); not flagged (a general heuristic on the posting's own numbers, not a legal threshold). 15 (a): no AI-screening statement. 19 (a): "This role is expected to accept applications for a minimum of 5 business days" is a posting-window note, not a vacancy statement. 22 (a): the JD states accommodation is available: "If you have visited our website in search of information on employment opportunities or to apply for a position, and you require an accommodation, please contact Capital One Recruiting". 11: the JD's refusal to sponsor is a work-authorization statement, which is lawful screening and not flagged. 12, 15 (b), 19 (b) and 22 (b): Virginia has no row in those tables. 8, 9, 10, 14, 16, 17, 18, 20, 21: triggers do not hold (no foreign terms, no job-board tag compared, "No agencies please", a range not a fixed amount, no fixed term, McLean needs no relocation, found in your own scan, paid role, no fee). Informational, not legal advice.

## Verdict (lead)

**Apply.** An entry-level data scientist seat whose only basic qualification (a quantitative Bachelor's) you exceed, with ML model work, Python, SQL and Spark that match the core of the job and McLean pay of $116,600 to $133,100 above your target; the costs are a borderline commute, a likely three-day office week, a Power Day with a coding exercise and a case, and no credit card or Databricks experience.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | - not evaluated |
| Culture screen | ⚠️ caution - Power Day reportedly includes a coding round beside the practical case rounds |
| Interview red flags | - no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | - not evaluated |
| Vacancy-status disclosure | - no jurisdiction match |
| Unpaid placement | - not evaluated |
| Candidate-paid fee | - not evaluated |
| Accommodation notice | ℹ️ states accommodation available - "If you have visited our website in search of information on employment opportunities or to apply for a position, and you require an accommodation, please contact Capital One Recruiting" |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 4.0/5 | supported | Block B against cv.md: both critical stated requirements met; model building end to end strong; Python, SQL, Spark strong; Databricks, PySpark by name, clustering, sentiment and card domain missing | Were the Stampin' Up! Spark pipelines written in PySpark? |
| North Star alignment | 3.0/5 | partial | "Data Scientist" is not on your target title list; the work sits between rank 2 (data) and rank 4 (applied AI); not customer-facing; strong long-term employer in your area | Do you want a modeling career path? |
| Compensation | 4.5/5 | supported | JD: McLean $116,600 - $133,100 base plus incentive pay; above your $100,000 target, contains your form range | Incentive target |
| Cultural signals | 3.0/5 | partial | Borderline commute; hybrid three days per careers site but not stated in this posting; Power Day reportedly mixes case rounds (good fit) with a coding round (flag) | Office days; team's coding round format |
| Red flags | -0.3 | partial | Likely coding test (flag); entry level may draw many new-grad applicants; no hard limit hit | None material |
| **Global** | **3.7/5** | | | |

**Evidence confidence:** Medium - qualifications, pay and CV match rest on the JD and cv.md; the work mode and the interview format rest on Capital One's general careers page and anonymous reports.

Verification priorities:
1. The office schedule for this team (posting is silent; careers site says three days for hybrid roles).
2. The Power Day format for this team (coding language, take-home or not).
3. Whether your Stampin' Up! Spark work was PySpark, before you say so on a form.

**Positioning band:** target - the only basic qualification is a quantitative Bachelor's, which you exceed, the scope is an individual-contributor entry modeling seat, and the pay sits on your form range; Associate is the highest Capital One data science rung your no-Senior rule allows.

## Extracted Keywords

- Data Scientist
- Machine Learning
- Python
- SQL
- Databricks
- PySpark
- Model Validation
- Model Evaluation
- Clustering
- Classification
- Sentiment Analysis
- Time Series
- Deep Learning
- Big Data
- AWS
- Command-Line Interface
- Statistics
- Open-Source Tools
- Data Analytics
- Scala

## Keyword Coverage

**ATS coverage: 30%** (6/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (6):** Machine Learning, Python, SQL, Classification, AWS, Statistics

**Missing (14):** Data Scientist, Databricks, PySpark, Model Validation, Model Evaluation, Clustering, Sentiment Analysis, Time Series, Deep Learning, Big Data, Command-Line Interface, Open-Source Tools, Data Analytics, Scala

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience: reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

Note: the tailored CV also scores 6/20 on this check. Most missing terms are ones cv.md does not support (Databricks, PySpark, Scala, clustering, sentiment analysis, time series), so they were not added. Deep learning is shown by PyTorch, Transformers and the segmentation model; big data and data analytics by the Spark, BigQuery and warehouse work; the command line by Bash and Linux.

---

## Job Description (archived verbatim)

<!-- The employer's em dashes are written here as "--" (house rule: no em or en dashes in reports). Everything else is the JD file text unchanged (jds/042-2026-12-18_capital-one_associate-data-scientist-us-card.md), as read from capitalonecareers.com on 2026-12-18. -->

Associate, Data Scientist - US Card

Data is at the center of everything we do. As a startup, we disrupted the credit card industry by individually personalizing every credit card offer using statistical modeling and the relational database, cutting edge technology in 1988! Fast-forward a few years, and this little innovation and our passion for data has skyrocketed us to a Fortune 100 company and a leader in the world of data-driven decision-making.

As a Data Scientist at Capital One, you’ll be part of a team that’s leading the next wave of disruption at a whole new scale, using the latest in computing and machine learning technologies and operating across billions of customer records to unlock the big opportunities that help everyday people save money, time and agony in their financial lives.

Team Description:
The US Card Data Science organization at Capital One leverages our massive wealth of customer data to drive business strategy and deliver world-class customer experiences. Our team builds and deploys sophisticated data science and machine learning models across the entire credit card lifecycle--including marketing, acquisitions, underwriting, and fraud prevention. In this role, you will turn complex insights into real-world impact, shaping financial products that serve and protect millions of cardholders daily. 

Role Description
In this role, you will:
- Partner with a cross-functional team of data scientists, software engineers, and product managers to deliver a product customers love
- Leverage a broad stack of technologies -- Python, SQL or Databricks, PySpark and more -- to reveal the insights hidden within huge volumes of numeric and textual data
- Build machine learning models through all phases of development, from design through training, evaluation, validation, and implementation
- Flex your interpersonal skills to translate the complexity of your work into tangible business goals
The Ideal Candidate is:
- Innovative. You continually research and evaluate emerging technologies. You stay current on published state-of-the-art methods, technologies, and applications and seek out opportunities to apply them.
- Creative. You thrive on bringing definition to big, undefined problems. You love asking questions and pushing hard to find answers. You’re not afraid to share a new idea.
- Technical. You’re comfortable with open-source languages and are passionate about developing further. You have hands-on experience developing data science solutions using open-source tools.
- Statistically-minded. You have a solid foundation in model building, validation, and evaluation. You have experience applying core techniques like clustering, classification, and sentiment analysis, with an openness to learning advanced methods like time series and deep learning.
- A data guru. “Big data” doesn’t faze you. You have the skills to retrieve, combine, and analyze data from a variety of sources and structures. You know understanding the data is often the key to great data science.

Basic Qualifications:
- Currently has, or is in the process of obtaining the following with an expectation that the required degree will be obtained on or before the scheduled start date:- A Bachelor's Degree in a quantitative field (Data Science, Analytics, Statistics, Physics, Economics, Engineering, Operations Research, Mathematics, Computer Science, or a related quantitative field) 

Preferred Qualifications:
- Experience working with AWS
- Experience with a command-line interface
- At least 1 year of experience performing data analytics
- At least 1 year experience in Python, Scala, or R
- At least 1 year experience with machine learning
- At least 1 year experience with SQL 

At this time, Capital One will not sponsor a new applicant for employment authorization, or offer any immigration related support for this position (e.g. H1B, F-1 OPT, F-1 STEM OPT, F-1 CPT, J-1, TN, E-3, and O-1, or any other forms of work authorization that require immigration support from an employer).

The minimum and maximum full-time annual salaries for this role are listed below, by location. Please note that this salary information is solely for candidates hired to perform work within one of these locations, and refers to the amount Capital One is willing to pay at the time of this posting. Salaries for part-time roles will be prorated based upon the agreed upon number of hours to be regularly worked.

McLean, VA: $116,600 - $133,100 for Assoc, Data Science

Candidates hired to work in other locations will be subject to the pay range associated with that location, and the actual annualized salary amount offered to any candidate at the time of hire will be reflected solely in the candidate’s offer letter.

This role is also eligible to earn performance based incentive compensation, which may include cash bonus(es) and/or long term incentives (LTI). Incentives could be discretionary or non discretionary depending on the plan.
Capital One offers a comprehensive, competitive, and inclusive set of health, financial and other benefits that support your total well-being. Learn more at theCapital One Careers website. Eligibility varies based on full or part-time status, exempt or non-exempt status, and management level.

This role is expected to accept applications for a minimum of 5 business days.

No agencies please. Capital One is an equal opportunity employer (EOE, including disability/vet) committed to non-discrimination in compliance with applicable federal, state, and local laws.  Capital One promotes a drug-free workplace.  Capital One will consider for employment qualified applicants with a criminal history in a manner consistent with the requirements of applicable laws regarding criminal background inquiries, including, to the extent applicable, Article 23-A of the New York Correction Law; San Francisco, California Police Code Article 49, Sections 4901-4920; New York City’s Fair Chance Act; Philadelphia’s Fair Criminal Records Screening Act; and other applicable federal, state, and local laws and regulations regarding criminal background inquiries.

If you have visited our website in search of information on employment opportunities or to apply for a position, and you require an accommodation, please contact Capital One Recruiting at 1-800-304-9102 or via email at RecruitingAccommodation@capitalone.com. All information you provide will be kept confidential and will be used only to the extent required to provide needed reasonable accommodations.

For technical support or questions about Capital One's recruiting process, please send an email to Careers@capitalone.com

Capital One does not provide, endorse nor guarantee and is not liable for third-party products, services, educational tools or other information available through this site.

Capital One is a global organization comprised of many legal entities. The employer for this position will be listed in any offer of employment or employment agreement(s), and will depend on the location and function of the role. Any recruitment or placement activity in the Philippines is limited to the roles and jobs available in Capital One Philippines only. If you have a question regarding the legal entity employer for this position, please contact careers@capitalone.com.

---

## Machine Summary

```yaml
company: "Capital One"
role: "Associate, Data Scientist - US Card"
job_facts_cache: null
score: 3.7
legitimacy_tier: "High Confidence"
archetype: "Data, Analytics and Automation (rank 2) with Applied AI (rank 4)"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Borderline commute to McLean; office schedule not stated in the posting (careers site says three days for hybrid)"
  - "Likely coding test: Power Day reportedly includes a coding round and a case"
  - "No Databricks; PySpark not named in cv.md"
  - "Clustering and sentiment analysis not named in cv.md"
  - "No credit card or lending domain experience"
top_strengths:
  - "B.S. Statistics (Data Science) and M.Eng. IEOR exceed the only basic qualification"
  - "End-to-end ML models: patent classification 62% to 71%, GPT text classification cut support processing time 90%, segmentation model deployed on AWS"
  - "Python, SQL and Spark data pipelines at scale"
  - "Presents to executives and stakeholders"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "supported"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Office schedule for this team"
  - "Power Day format for this team"
  - "Whether the Stampin' Up! Spark work was PySpark"
positioning_band: "target"
positioning_band_reason: "The only basic qualification is a quantitative Bachelor's, which the candidate exceeds, and the scope is an individual-contributor entry modeling seat paying inside the form range."
positioning_band_evidence:
  role_family: "partial"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Owner decides on the McLean commute and office days, reviews the application draft, then applies on Capital One's Workday with the tailored CV; practice Python and SQL coding plus one ML case before a Power Day."
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: "McLean, VA: $116,600 - $133,100 for Assoc, Data Science"
reports_to: null
posting_location: "McLean, Virginia"
requirement_importance:
  - requirement: "Work authorization without sponsorship"
    jd_signal: "Capital One will not sponsor a new applicant for employment authorization, or offer any immigration related support for this position"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Bachelor's degree in a quantitative field"
    jd_signal: "A Bachelor's Degree in a quantitative field (Data Science, Analytics, Statistics, Physics, Economics, Engineering, Operations Research, Mathematics, Computer Science, or a related quantitative field)"
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Build ML models through all phases: design, training, evaluation, validation, implementation"
    jd_signal: null
    evidence: "structural"
    importance: "critical"
    match: "strong"
  - requirement: "Python, SQL or Databricks, PySpark"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Statistical modeling: model building, validation and evaluation; clustering, classification, sentiment analysis"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Big data: retrieve, combine and analyze data from many sources and structures"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Translate complex work into business goals; partner across data science, engineering and product"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Credit card lifecycle domain (marketing, acquisitions, underwriting, fraud)"
    jd_signal: null
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Research and apply state-of-the-art methods; open to time series and deep learning"
    jd_signal: null
    evidence: "structural"
    importance: "meaningful"
    match: "strong"
  - requirement: "Experience working with AWS"
    jd_signal: null
    evidence: "structural"
    importance: "preferred"
    match: "strong"
  - requirement: "Command-line interface"
    jd_signal: null
    evidence: "structural"
    importance: "preferred"
    match: "strong"
  - requirement: "At least 1 year each of data analytics, Python/Scala/R, ML and SQL"
    jd_signal: null
    evidence: "structural"
    importance: "preferred"
    match: "strong"
risk_summary:
  legitimacy: "high_confidence"
  classification: "not_evaluated"
  culture: "caution"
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
