# Analyst study material: fact check against primary sources, 2026-12-23

Scope: site/data/guide/analyst.js (12 sections); quiz files q/ba, govdata, excel, analysis, bi, case, stats, delivery, metrics, dashboards, looker (103 items); term files t/ba, govdata, excel, analysis, bi, case, stats, delivery, metrics, dashboards, looker (84 cards); scen/case.js and scen/calc.js items with role analyst or bi-ae (4 items, all in scen/case.js); research/11-analyst-hiring.md skimmed. No repo file was edited. Items whose only roles are pm or dc-capacity were checked lightly. Line formats: `FIX | file | item id | what is wrong | corrected text | source URL`, `OK | file | item id | claim checked | source URL`, `SOURCE | file | item id | dead or weak source | better URL`, and for question 3 `DATE | file | item id | fact | date to show | source URL`.

## 1. Are the answer keys right, and is any explanation wrong, outdated or misleading?

### Takeaway
No answer key was wrong in any item checked. Eight texts need a change: two are outdated (the Cisco RPO example from fiscal 2022, and the flat statement that a PivotTable never changes until you refresh it), and six are wrong, overstated or unclear (the NCUA "with" that should be "or", the color blindness figure, the regression units, Tableau's names for row-level security, the unsourced QRM sentence, and research/11's description of OPM and STAR).

### Cited Findings

Fixes:

- FIX | q/ba.js | ba-05 | The explanation says moderate is post-shock NEV 4% to 7% "with" sensitivity 40% to 65%, which reads as if both must hold. NCUA says either measure triggers a class, and examiners use the more severe of the two. The answer key (Moderate) is still right. | After NCUA Supervisory Letter 22-01 (September 2022), each measure gets its own class and the worse one applies. Low: post-shock NEV above 7% and sensitivity below 40%. Moderate: post-shock NEV from 4% to 7%, or sensitivity from 40% to 65%. High: post-shock NEV below 4%, or sensitivity above 65%. NCUA removed the extreme class. | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0
- FIX | q/ba.js | ba-04 | The explanation states as fact that "Navy Federal ... runs asset liability models in a vendor system such as QRM". The only basis in the repo is the System Analyst posting 34692, which named the QRM vendor system (research/01-job-search-2026-12-14.md). That posting has closed, and no source read here confirms how Navy Federal runs its models. | Navy Federal's System Analyst posting 34692 (closed in December 2026) named the QRM vendor system. | https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/34692 (closed; the record is research/01-job-search-2026-12-14.md)
- FIX | guide/analyst.js and t/excel.js | ana-excel (Common trap) and pivot (more; also.vs) | "A PivotTable does not change when the data changes until you refresh it" is going out of date. Microsoft's help page now says newer versions of Excel can refresh PivotTables built on data in the same workbook by themselves, with Auto Refresh on by default for new ones, and that the feature is currently available to Microsoft 365 Insider participants. | In most Excel versions a PivotTable does not change until you refresh it. Newer Microsoft 365 builds (only in the Insider program as of December 2026) add Auto Refresh for PivotTables built on data in the same workbook, so check whether it is on before you trust the numbers. | https://support.microsoft.com/en-us/excel/refresh-pivottable-data
- FIX | guide/analyst.js | ana-sales (RPO row) | The example "Cisco reported $31.5 billion at the end of fiscal 2022" is correct for 2022 (Cisco release of August 17, 2022) but four years old. Cisco's latest full year shows $46.7 billion. | RPO: contracted revenue not yet recognized. Cisco reported $46.7 billion at the end of fiscal 2026 (July 25, 2026), up 7% from a year earlier. | https://s21.q4cdn.com/812015656/files/doc_news/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2026-EARNINGS-2026.pdf
- FIX | q/dashboards.js | ae-dash-06 | "About 1 in 12 men have some form of color blindness" is broader than the evidence, and the cited WCAG page gives no prevalence figure at all. NIH's MedlinePlus gives 1 in 12 for red-green color vision deficiency in men of Northern European ancestry. | About 1 in 12 men of Northern European ancestry have red-green color vision deficiency. | https://medlineplus.gov/genetics/condition/color-vision-deficiency/
- FIX | t/stats.js | regression (ex) | "A slope of 2.1 on income means each extra $1,000 of income goes with 2.1 more units" leaves out that income must be measured in thousands. That is the exact trap quiz st-09 teaches. | If income is measured in thousands of dollars, a slope of 2.1 means each extra $1,000 of income goes with 2.1 more units of the outcome, on average, holding the other inputs fixed. | https://people.duke.edu/~rnau/regintro.htm
- FIX | guide/analyst.js | ana-bi (table row "Each user sees only their rows", Tableau column) | "User filters or row-level policies" is not Tableau's wording. Tableau lists user filters, a dynamic filter on a security field in the data, and data policies on virtual connections (since 2021.4, with Data Management). | User filters, a filter on a security field in the data, or data policies on virtual connections (needs Data Management) | https://help.tableau.com/current/online/en-us/rls_options_overview.htm
- FIX | research/11-analyst-hiring.md | Fairfax County, "Structured interviews" bullet | It says "OPM recommends STAR to candidates". OPM's structured interview training deck tells the people writing the questions to use the STAR model, and OPM's structured interview web page does not mention STAR. The guide's own sentence (ana-behav) is right. | OPM's structured interview training tells question writers to use the STAR model (Situation or Task, Action, Result). | https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf

Verified correct, guide (guide/analyst.js):

- OK | guide/analyst.js | ana-stats | A p-value is the probability of a result at least as extreme as the one observed if the null hypothesis is true; it is not the probability that the effect is real | https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm
- OK | guide/analyst.js | ana-stats | An interval that includes zero matches a two-sided test that does not reject at the same level | https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm
- OK | guide/analyst.js | ana-stats | Error table: Type I rate alpha, Type II rate beta, power = 1 - beta | https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm
- OK | guide/analyst.js | ana-excel | VLOOKUP defaults to approximate match; XLOOKUP defaults to exact and has if_not_found; MATCH 0 means exact | https://support.microsoft.com/en-us/excel/functions/vlookup-function
- OK | guide/analyst.js | ana-bi | One side of a one-to-many relationship is the dimension; Power BI has no table-type setting | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- OK | guide/analyst.js | ana-bi | Measure computed on demand in filter context; calculated column computed at refresh and stored | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options
- OK | guide/analyst.js | ana-bi | Tableau FIXED is computed before dimension filters; a context filter makes a filter apply to it | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- OK | guide/analyst.js | ana-case | Capital One: "a good deal of math"; mini case first, then a virtual Power Day with two to three more cases and a product strategy conversation | https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev
- OK | guide/analyst.js | ana-case | Capital One: no single right answer; answer is a recommendation on what the business owner should do and why; process matters as much; avoid talking about your resume | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
- OK | guide/analyst.js | ana-case and ana-hiring | Capital One: possible automated assessment, recruiter call, mini case about 30 minutes, one or two job fit interviews, hour-long exam for some positions, video required for virtual interviews | https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
- OK | guide/analyst.js | ana-pay | On October 26, 2026 the Eighth Circuit (No. 25-3000, Corner Post v. Board of Governors) affirmed the judgment that "vacates the current 21-cent cap" and remanded; the district court's vacatur had been stayed pending appeal; the decision takes effect only when the mandate issues | https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf
- OK | guide/analyst.js | ana-credit | Freddie Mac loan-level data: loans from January 1, 1999; about 56 million mortgages through June 30, 2026; free with Clarity registration; DTI above 65% disclosed as Not Available | https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset and https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf
- OK | guide/analyst.js | ana-credit | CRT: first STACR and ACIS deals in 2013; "$115+ Billion" risk transferred on "$3.5+ Trillion" of loans, as of July 2025 | https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf
- OK | guide/analyst.js | ana-credit | 2027 one-unit conforming loan limit $855,400, up $22,650 from $832,750, released 2026-11-24 (high-cost ceiling $1,283,100) | https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027
- OK | guide/analyst.js | ana-credit | Mental math: $300 million x 1.5% x 25% = $1.125 million | arithmetic
- OK | guide/analyst.js | ana-ba | Scrum: three accountabilities; Sprint one month or less; Definition of Done; the Scrum Guide is still the November 2020 version | https://scrumguides.org/scrum-guide.html
- OK | guide/analyst.js | ana-ba | NEV Test thresholds; extreme level removed in 2022; a DOR or plan of action is not required for a classification alone | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0
- OK | guide/analyst.js | ana-ba | The NEV Supervisory Test uses an instantaneous, parallel, sustained +300 basis point shock (seen in NCUA examiner material through search results; not fetched directly) | https://publishedguides.ncua.gov/examiner/Content/ExaminersGuide/SensitivityMarketRisk/EvaluatingIRR/Methods/NEV.htm
- OK | guide/analyst.js | ana-gov | ACS margins of error are at 90%; SE = MOE / 1.645; the Census Bureau says overlapping intervals are not a valid significance test, which matches the guide's trap | https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf
- OK | guide/analyst.js | ana-gov | HIPAA allows Safe Harbor or expert determination; Safe Harbor keeps the first 3 ZIP digits only where that area holds more than 20,000 people | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514
- OK | guide/analyst.js | ana-hiring | Fairfax: Referred List usually 10 to 15; no fewer than half plus one interviewed; usually a panel of three or more; some processes add an exercise; reference checks before an offer | https://www.fairfaxcounty.gov/hr/hiring-process-overview
- OK | guide/analyst.js | ana-behav | OPM: all candidates get the same questions in the same order; OPM's training deck tells question writers to use the STAR model | https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/ and https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf

Verified correct, quiz items:

- OK | q/ba.js | ba-02 | A Sprint is one month or less | https://scrumguides.org/scrum-guide.html
- OK | q/ba.js | ba-04 | The IRR rule covers federally insured credit unions with assets of more than $50 million (rule text unchanged in eCFR as of 2026-12-01) | https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3
- OK | q/ba.js | ba-06 | S is Sensitivity to Market Risk, in effect for exams and contacts starting on or after April 1, 2022 | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0
- OK | q/govdata.js | gv-01 | Screening, Referred List, half plus one, panel of three or more; human reviewers assess applications, not the software | https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips
- OK | q/govdata.js | gv-02 | "see attached resume" applications are not considered; supplemental answers are compared with the application | https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips
- OK | q/govdata.js | gv-03 | Safe Harbor 3-digit ZIP rule with the 20,000 people limit | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514
- OK | q/govdata.js | gv-04 | ACS margins are published at the 90% level | https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf
- OK | q/excel.js | ex-01 | VLOOKUP range_lookup defaults to TRUE, approximate | https://support.microsoft.com/en-us/excel/functions/vlookup-function
- OK | q/excel.js | ex-02 | XLOOKUP has separate lookup and return arrays, exact match by default, if_not_found | https://support.microsoft.com/en-us/excel/functions/xlookup-function
- OK | q/excel.js | ex-05 | MATCH: 1 or omitted is largest value less than or equal; 0 is first exact; -1 is smallest value greater than or equal | https://support.microsoft.com/en-us/excel/functions/match-function
- OK | q/excel.js | ex-06 | TRIM removes all spaces except single spaces between words (note for the owner: it does not remove the nonbreaking space, character 160, which web exports often contain) | https://support.microsoft.com/en-us/excel/functions/trim-function
- OK | q/excel.js | ex-08 | UNIQUE returns the unique values of a range and spills | https://support.microsoft.com/en-us/excel/functions/unique-function
- OK | q/excel.js | ae-ex-01 | XLOOKUP returns the item for the first match it finds | https://support.microsoft.com/en-us/excel/functions/xlookup-function
- OK | q/bi.js | bi-01, bi-02 | Facts record events; dimensions describe; the one side is always the dimension | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- OK | q/bi.js | bi-03 | Calculated column at refresh, stored; measure on demand, not stored; both DAX | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options
- OK | q/bi.js | bi-04, ae-bi-02 | CALCULATE overwrites existing filters on the same column; KEEPFILTERS keeps both | https://learn.microsoft.com/en-us/dax/calculate-function-dax
- OK | q/bi.js | bi-05 | Only an inactive relationship used through USERELATIONSHIP; a separate table per role is a common technique | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- OK | q/bi.js | bi-06 | Type 2 SCD keeps versions with a surrogate key | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- OK | q/bi.js | bi-07 | FIXED computes at the named dimensions, before dimension filters | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- OK | q/bi.js | bi-08, ae-bi-01 | DIVIDE returns BLANK or the alternate result on a zero or BLANK denominator; Microsoft recommends it when the denominator may be zero, and the / operator for a constant | https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator
- OK | q/bi.js | ae-bi-03 | 20 x 0.40 + 30 x 0.50 = 23; SUM takes one column | arithmetic; https://learn.microsoft.com/en-us/dax/sumx-function-dax
- OK | q/bi.js | ae-bi-04 | RLS restricts only Viewers; it does not apply to Admin, Member or Contributor (page updated 2026-11-24) | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
- OK | q/bi.js | ae-bi-05 | Performance Analyzer splits time into DAX query, visual display and other (also Direct query and Evaluated parameters) | https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer
- OK | q/bi.js | ae-bi-06 | "Distinct count totals are not additive" | https://learn.microsoft.com/en-us/dax/distinctcount-function-dax
- OK | q/bi.js | ae-bi-07 | Import is the default mode, data is compressed in memory, queries are very fast | https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand
- OK | q/bi.js | ae-bi-08 | "Sources without a query engine, such as CSV and Excel files, don't support query folding" | https://learn.microsoft.com/en-us/power-query/query-folding-basics
- OK | q/bi.js | ae-bi-09 | Schedule turned off after four consecutive failures, or at once for an unrecoverable error such as invalid or expired credentials (page updated 2026-05-06; it also pauses schedules after two months with no report views) | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh
- OK | q/bi.js | ae-bi-10 | Tableau's order of operations diagram puts top N filters (with FIXED) after context filters and before dimension filters, so the answer and explanation match it. Note: the same page's worked example says top N and general dimension filters "are applied simultaneously". Safer wording in an interview: "the top N is chosen from all the data, because the city filter does not apply to it; a context filter runs first." | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- OK | q/bi.js | ae-bi-11 | Direct Lake loads Delta tables from OneLake into memory; a refresh copies only metadata; it needs a Fabric capacity | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview
- OK | q/case.js | cs-01 | $120,000 / ($50 - $20) = 4,000 units; Capital One names break-even volume as a case example | https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev
- OK | q/case.js | cs-02 | Recommendation on what the business owner should do and why; no single right answer; avoid the resume | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
- OK | q/case.js | cs-03, cs-05, cs-06, cs-07 | Arithmetic re-done: profit with flat revenue; 5 points is a 25% relative rise; 1 / 0.25 = 4 years x $100 = $400; $0.80 / $12 = 6.7% | arithmetic
- OK | q/case.js | cs-04 | $15M x 20% = $3M; $15M x 4% = $0.6M; net $2.4M; Capital One warns about losing track of numbers early | https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev
- OK | q/case.js | cs-08 | Mini case about 30 minutes | https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
- OK | q/case.js | ae-case-01, ae-case-02 | 1,000 x 4.0 x $9.00 = $36,000 and 1,000 x 3.4 x $9.10 = $30,940; $0.56 and $0.50 averages | arithmetic
- OK | q/stats.js | st-01 | p-value definition | https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm
- OK | q/stats.js | st-02 | Test and interval correspondence | https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm
- OK | q/stats.js | st-03 | Type I, Type II, power | https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm
- OK | q/stats.js | st-04 | Interval width shrinks with the square root of N, so halving the margin needs 4 times the sample | https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm
- OK | q/stats.js | st-05 | Rates recomputed: A 93%, 73%, 78%; B 87%, 69%, 83% | arithmetic
- OK | q/stats.js | st-06 | "association does NOT imply causality" | https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm
- OK | q/stats.js | st-07 | Answer (median) is right; see the SOURCE line, the NIST page cited is weak | https://www.census.gov/library/publications/2026/demo/p60-289.html
- OK | q/stats.js | st-10 | Several interim tests inflate the Type I error probability | https://www.fda.gov/media/78495/download
- OK | q/stats.js | ae-st-02 | "One or two outliers can sometimes seriously skew the results of a least squares analysis"; extrapolation is risky | https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm
- OK | q/stats.js | ae-st-03 | 5,210 against 5,000 expected out of 10,000 is z = 4.2, two-sided p about 0.00003, about 3 in 100,000 | arithmetic
- OK | q/delivery.js | deliv-02, deliv-03, deliv-04, deliv-05, deliv-09, deliv-10 | Product Owner orders the backlog and is one person; timeboxes 8, 4, 3 hours and 15 minutes; undone items cannot be presented at the Sprint Review; scope renegotiated with the Product Owner; only the Product Owner cancels; teams on one product share one Definition of Done; Sprint Review is never a gate | https://scrumguides.org/scrum-guide.html
- OK | q/metrics.js | ae-met-01 | $53 / 110 kWh = $0.48; average of city rates = $0.45 | arithmetic
- OK | q/dashboards.js | ae-dash-03 | "Pie charts are best when there are fewer than eight categories" (page updated 2026-11-20) | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips
- OK | q/dashboards.js | ae-dash-04 | Tableau: symbol map for totals, area (filled) map for rates | https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm
- OK | q/dashboards.js | ae-dash-05 | Tableau: limit a dashboard to two or three views | https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm
- OK | q/dashboards.js | ae-dash-06 | Color must not be the only visual means of conveying information (the prevalence figure is fixed above) | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- OK | q/dashboards.js | ae-dash-08 | Usage metrics semantic model keeps the last 30 days only | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics
- OK | q/dashboards.js | ae-dash-09 | Amazon BIE prep: why you built it, design practices, interactive features, data source, impact | https://static.jobs.production.amazon-jobs.brightspot.cloud/bf/5d/07e4c33e47d6bbe40ddfb4754170/transcript-amazon-prep-video-business-intelligence-engineer.docx
- OK | q/looker.js | ae-look-02, ae-look-03 | relationship default is many_to_one | https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship
- OK | q/looker.js | ae-look-04 | primary_key "is required for the proper functioning of symmetric aggregates" | https://docs.cloud.google.com/looker/docs/reference/param-field-primary-key
- OK | q/looker.js | ae-look-06 | "The default cache retention policy is one hour"; datagroups reset the cache | https://docs.cloud.google.com/looker/docs/caching-and-datagroups
- OK | q/looker.js | ae-look-07 | Users without a value in the user attribute "will receive an error"; admins too | https://docs.cloud.google.com/looker/docs/reference/param-explore-access-filter

Verified correct, term cards and scenarios:

- OK | t/ba.js | nev | +300 bp shock; NEV 6.6% with a 42% decline is Moderate on both measures | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0
- OK | t/govdata.js | margin-of-error, acs, de-identification, referred-list | 90% margins and 1.645; Safe Harbor; Referred List of 10 to 15 | Census, eCFR and Fairfax URLs above
- OK | t/excel.js | index-match, xlookup | MATCH default 1; XLOOKUP exact by default; VLOOKUP default approximate | https://support.microsoft.com/en-us/excel/functions/match-function
- OK | t/bi.js | fact-table, dimension-table, measure, calculate, calculated-column, row-context | Star schema and DAX behavior as above | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- OK | t/bi.js | rls, pbi-workspace-role | RLS limits only Viewers; Desktop "View as" and service "Test as role" | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
- OK | t/bi.js | import-mode, directquery, direct-lake, performance-analyzer | As above | https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand
- OK | t/bi.js | query-folding | "Incremental refresh depends on it" is a fair short form: without folding, every refresh reads all rows, which Microsoft says "effectively" defeats the purpose | https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview
- OK | t/bi.js | tableau-extract | Since 2024.2 an incremental refresh can also re-extract a recent period, such as the previous two months | https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm
- OK | t/bi.js | context-filter, lod | Order: extract, data source, context, then top N and FIXED, then dimension filters, then INCLUDE and EXCLUDE | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- OK | t/case.js | break-even, unit-economics | $150,000 / $60 = 2,500 units; $240 - $180 = $60 | arithmetic
- OK | t/stats.js | p-value, confidence-interval, type-i-error, power, outlier-value | Definitions; 1.5 times the interquartile range fence | https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm
- OK | t/stats.js | median-value | (110 + 25,000) / 7 = 3,587 | arithmetic
- OK | t/delivery.js | definition-of-done, sprint-review, product-owner, sprint-goal | Scrum Guide 2020 wording | https://scrumguides.org/scrum-guide.html
- OK | t/delivery.js | cycle-time | Kanban Guide (2025 edition) lists four mandatory flow metrics: WIP, throughput, work item age, cycle time | https://www.prokanban.org/the-kanban-guide
- OK | t/metrics.js | metricflow | The new metrics YAML spec is in dbt Core 1.12, Fusion and the dbt platform Latest track | https://docs.getdbt.com/docs/build/latest-metrics-spec
- OK | t/dashboards.js | visual-hierarchy | Most important view at the top left (Tableau and Microsoft) | https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm
- OK | t/dashboards.js | bullet-chart, filled-map | Bullet: performance against a goal; area map for rates | https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm
- OK | t/looker.js | looker-datagroup, looker-access-filter, symmetric-aggregates, lookml | As above | https://docs.cloud.google.com/looker/docs/caching-and-datagroups
- OK | scen/case.js | ana-c01 | $240 - $180 = $60; $150 / $60 = 2.5 years | arithmetic
- OK | scen/case.js | ana-c02 | $65,000 / 0.0010 = $65 million, 30% growth | arithmetic
- OK | scen/case.js | ana-c03 | $1,125,000 - $675,000 = $450,000; break-even default rate $400,000 / ($300M x 10%) = 1.33% | arithmetic
- OK | scen/case.js | ana-c04 | 7 ramped equivalents; $1,714,286 quota; $6,857,143 pipeline; 69 deals | arithmetic

### Inferences
- The analyst and BI material is in good shape on substance: every answer key checked is right, and the Microsoft, Tableau, Looker, NIST, NCUA, FHFA and Scrum Guide claims match the current pages.
- The problems cluster in two places: dated examples (Cisco fiscal 2022, PivotTable refresh) and claims whose wording goes slightly past the evidence (NCUA "with", 1 in 12 men, QRM, OPM and STAR).
- Tableau's help page is not consistent with itself on top N filters (diagram versus example text). The site follows the diagram, which is defensible; giving the owner the "chosen from all the data" wording avoids an argument in an interview.

### Gaps
- Capital One 2025 Form 10-K wording (Global Payment Network parts, Consumer Banking segment, "issuer rate"): not re-read, because sec.gov refused automated requests (HTTP 403). The 2026-12-16 research reports a 3-0 confirmation.
- Not re-read in this pass, though most sources load: the SQL guide section (standard SQL facts), FHFA capital rule date (December 17, 2020), FHFA AB 2013-07, the FASB CECL summary, the Freddie Mac, Cisco and Navy Federal hiring pages, Salesforce forecast categories, the Microsoft SRM article, GitLab KPI handbook, Kimball, Snowflake and dbt semantic layer pages, Yale, Wharton, Stanford, Duke and data.europa.eu pages, the SUMIFS, IFERROR, FORECAST.ETS, absolute reference, Show Values As and Power Query help pages, PMC4877414, and the Atlassian, NASA, CSU and PostgreSQL pages behind pm and dc-capacity items.

## 2. Does each source URL still load and support the claim?

### Takeaway
All 84 unique URLs in the assigned files answered on 2026-12-23. 81 returned HTTP 200 to a script, and 3 (HHS, W3C, Wharton) refuse scripts with HTTP 403 but are live sites (the W3C page loaded through a fetch tool). 7 URLs redirect. No source is dead, but one redirect lands on a rewritten page, one NIST page does not back its claim, two pages lack the figure cited, and three sources are blogs or a vendor page.

### Cited Findings
- SOURCE | q/case.js | cs-02 | https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101 now redirects to a shorter "4 tips" page. The new page still supports the claims (one right answer, recommendation, process, no resume talk) | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
- SOURCE | scen/case.js | ana-c01 | Same redirect as cs-02 | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students
- SOURCE | q/case.js | ae-case-04 | dbt freshness URL redirects to a new path | https://docs.getdbt.com/reference/resource-configs/freshness
- SOURCE | q/excel.js and q/analysis.js | ae-ex-01, dcc-an-01, dcc-an-02, dcc-an-04, dcc-an-05, an-10 | Old support.microsoft.com/en-us/office/...-GUID links now redirect to new Excel help paths; update them before the redirects lapse | https://support.microsoft.com/en-us/excel/functions/xlookup-function, https://support.microsoft.com/en-us/excel/functions/sumifs-function, https://support.microsoft.com/en-us/excel/overview-of-pivottables-and-pivotcharts, https://support.microsoft.com/en-us/excel/functions/forecast-ets-function, https://support.microsoft.com/en-us/excel/functions/iferror-function
- SOURCE | q/stats.js | st-07 | Weak: the NIST measures of location page says that for skewed distributions "it is not at all obvious whether the mean, the median, or the mode is the more meaningful measure". It does not back "agencies report median household income" | https://www.census.gov/library/publications/2026/demo/p60-289.html (Census, Income in the United States: 2025, reports median household income of $87,460)
- SOURCE | q/dashboards.js | ae-dash-06 | The WCAG page gives no color blindness prevalence figure | https://medlineplus.gov/genetics/condition/color-vision-deficiency/
- SOURCE | q/ba.js | ba-04 | The NCUA letter is guidance; the rule itself is in the CFR. Add it | https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3
- SOURCE | q/govdata.js | gv-03 | The HHS page refuses scripts (HTTP 403) though it loads in a browser. Add the rule text as a stable second source | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514
- SOURCE | guide/analyst.js and research/11-analyst-hiring.md | ana-pay | Weak: a law firm summary (Venable) is cited for the mandate point. The court's own opinion says it in footnote 5. Suggested text: "On October 26, 2026 the Eighth Circuit (Corner Post v. Board of Governors, No. 25-3000) affirmed the judgment vacating the 21-cent cap and sent the rule back to the Fed. The opinion says it takes effect only when the court issues its mandate, 7 days after the 45-day rehearing deadline or an order denying rehearing. Check the docket before your interview." | https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf
- SOURCE | guide/analyst.js and research/11-analyst-hiring.md | ana-credit | "about 56 million loans ... per the July 2026 user guide": the figure is on the dataset web page, not in the user guide PDF | https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset
- SOURCE | guide/analyst.js and research/11-analyst-hiring.md | ana-behav | The OPM web page has no STAR wording; the STAR advice is in OPM's training deck | https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf
- SOURCE | q/metrics.js | ae-met-08 | Weak: a newsletter interview (Substack). Microsoft's dashboard guidance asks the same first question, "What key metrics help your audience make decisions?" | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips
- SOURCE | q/case.js | ae-case-01 | Weak: a training company blog (aced.io). The item is pure arithmetic | No outside source needed: mark the item as original, as scen files do with basis original
- SOURCE | scen/case.js | ana-c04 | Weak: a vendor blog (HubSpot) for pipeline coverage. The steps are arithmetic | No better primary source found: mark the item as original
- OK | all | 81 URLs | Returned HTTP 200 on 2026-12-23, including every Microsoft Learn, Tableau, Looker, NIST, NCUA, FHFA, Fairfax, Capital One, Census, Freddie Mac and Scrum Guide link | (see the list in the item files)
- OK | q/case.js, q/stats.js, q/dashboards.js | cs-06, gv-03 (HHS), ae-dash-06 (W3C) | Wharton, HHS and W3C return HTTP 403 to scripts only; W3C content confirmed through a fetch tool; Wharton content not checked | https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-online-insights/why-customer-lifetime-value-matters/

### Inferences
- The redirect on the Capital One case page is the one most likely to break: Capital One rewrote the page from 7 tips to 4, and the old slug may stop redirecting.
- Microsoft has moved Excel help to new paths. Links in the old /office/...-GUID form still redirect, but the site would be safer on the new form already used by most excel.js items.
- Several pages carry their own update dates (Microsoft Learn pages updated 2026-05-06, 2026-11-20 and 2026-11-24), which is useful evidence that the cited behavior is current.

### Gaps
- Content of sources marked "not re-read" in question 1 was not compared with the claims, only checked to load.
- The Eighth Circuit docket could not be read, so whether anyone asked for rehearing is unknown.

## 3. Which money, price, limit or date facts are time sensitive and need a date?

### Takeaway
The time-sensitive facts are in the payments, credit, NCUA and sales sections of the guide, plus a few tool behaviors. Most already carry a date. The ones to change now are the Regulation II status line (add the mandate rule and a "checked on" date) and the Cisco RPO year. The assigned files state no Power BI Pro, PPU or Fabric prices and no Tableau Cloud or Tableau Next names, so nothing there needs a date.

### Cited Findings
- DATE | guide/analyst.js | ana-pay | Regulation II status after the Eighth Circuit decision of October 26, 2026 | Add "checked December 23, 2026". By the court's own rule the mandate would issue about December 17, 2026 if no one sought rehearing by the 45-day deadline (December 10); no report of a rehearing petition or of the mandate was found | https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf
- DATE | guide/analyst.js | ana-pay | Rule text: 21 cents + 5 basis points + up to 1 cent fraud adjustment, issuers with $10 billion or more in assets | Say "rule text as of December 2026; vacated, effective when the mandate issues". The 2026-12-16 recheck found the Fed's 2023 proposal (14.4 cents + 4.0 basis points + 1.3 cents) still not final, listed as a long-term action | https://www.federalreserve.gov/apps/proposals/FR-0000-0095-01/details
- DATE | guide/analyst.js | ana-credit | 2027 conforming loan limit $855,400 (2026: $832,750); high-cost ceiling $1,283,100 | Already dated (FHFA, 2026-11-24); valid for loans in 2027 | https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027
- DATE | guide/analyst.js | ana-credit | About 56 million loans through June 30, 2026 | Already dated; the page is updated each quarter | https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset
- DATE | guide/analyst.js | ana-credit | CRT: $115+ billion on $3.5+ trillion of loans | Already dated "as of July 2025"; the handbook may be refreshed | https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf
- DATE | guide/analyst.js and q/ba.js | ana-ba, ba-04, ba-05, ba-06, t/ba.js nev | NEV thresholds and the $50 million IRR rule threshold | Add "(NCUA Supervisory Letter 22-01, September 2022; rule text current December 2026)"; S component since April 1, 2022 | https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3
- DATE | guide/analyst.js | ana-sales | Cisco RPO | Replace fiscal 2022 ($31.5 billion) with fiscal 2026 ($46.7 billion, July 25, 2026) | https://s21.q4cdn.com/812015656/files/doc_news/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2026-EARNINGS-2026.pdf
- DATE | guide/analyst.js | ana-pay | Capital One closed the Discover deal on May 18, 2025; details from the 2025 10-K | Already dated; the 2026 10-K arrives about February 2027 | https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm
- DATE | guide/analyst.js | ana-hiring, ana-case | Employer process pages (Capital One, Freddie Mac, Cisco, Navy Federal, Fairfax) carry no dates | Add "read 2026-12-23" (Capital One, Fairfax) or "read 2026-12-16" (others) | https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
- DATE | guide/analyst.js and t/excel.js | ana-excel, pivot | PivotTable Auto Refresh | "Insider program only as of December 2026" | https://support.microsoft.com/en-us/excel/refresh-pivottable-data
- DATE | q/bi.js | ae-bi-09 | Four consecutive failures turn off a refresh schedule; two months without views pause it | Microsoft page updated 2026-05-06 | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh
- DATE | q/dashboards.js | ae-dash-08 | Usage metrics keep 30 days (the report is still labeled preview) | Microsoft page updated 2026-11-20 | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics
- DATE | t/bi.js, t/metrics.js | tableau-extract, metricflow | Version facts: Tableau 2024.2 lookback; dbt 1.12 new metrics spec | Already carry version numbers | https://docs.getdbt.com/docs/build/latest-metrics-spec
- DATE | q/delivery.js, t/delivery.js | Scrum and Kanban items | Scrum Guide is the November 2020 version (still current December 2026); Kanban Guide is the 2025 edition | Name the edition | https://scrumguides.org/scrum-guide.html
- DATE | q/govdata.js | gv-04 | ACS testing instructions | The cited file is the 2025 edition; the Census Bureau publishes one per data year | https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf

### Inferences
- The mandate date is an inference from the opinion's footnote 5 and the appellate rules it cites (45 days to seek rehearing when a federal agency is a party, then 7 days). If the Fed or the bank groups asked for rehearing, the cap stays in place while that is pending.
- After the mandate issues, the district court's stay "pending the outcome of this appeal" no longer holds the vacatur back, so the 21-cent cap would stop applying until the Fed writes a new fee standard. This is a reading of the opinion, not a statement found in any source; the owner should say "check the status" in an interview, as the guide already does.

### Gaps
- No source found on whether a rehearing petition was filed in Corner Post or whether the mandate has issued as of 2026-12-23.
- Current Power BI Pro, PPU and Fabric prices were not checked, because no assigned file states one.

### Totals
- Claims checked: about 200 individual claims (an estimate), in 103 OK lines, 8 FIX lines and 14 SOURCE lines. Many OK lines cover several items, such as the Scrum, Looker and arithmetic lines. About 26 of the OK claims are arithmetic re-done by hand. Separately, all 84 source URLs were tested to see whether they load.
- Wrong or misleading: 6 (ba-05 "with" versus "or"; ba-04 QRM sentence; ae-dash-06 color blindness figure; regression card units; Tableau row-level security names in ana-bi; research/11 OPM and STAR).
- Outdated: 2 (Cisco RPO fiscal 2022 in ana-sales; PivotTable refresh in ana-excel and the pivot card).
- Answer keys wrong: 0.
- Sources replaced or added: 17 items (cs-02, ana-c01, ae-case-04, six old Excel links, st-07, ae-dash-06, ba-04, gv-03, ana-pay, ana-credit, ana-behav, ae-met-08), plus 2 items to mark as original instead of citing a blog (ae-case-01, ana-c04). Dead sources: 0.
- Not reached: see the Gaps under question 1.
