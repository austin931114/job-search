# Analyst changes from the 2026-12-23 verification

Inputs: `facts-analyst.md` (FIX, SOURCE and DATE lines) and `coverage-analyst.md` (counts, ADD and TAG lines) in this folder, plus two fixes the coordinator passed on from the BI worker. Files edited: `site/data/guide/analyst.js`, `site/roles/analyst.js`, the analyst quiz, term and scenario files listed below, and `research/11-analyst-hiring.md`. Nothing was committed by this worker; the sync hook commits.

Compared with the files as they stood before this work (commit `4082fc4^`). Two changes in these files came from other sessions, not from this one: `deliv-05` in `q/delivery.js` and the `sprint-review` card in `t/delivery.js`, and the dc-capacity tags in `q/analysis.js` and on `ex-01`.

## Facts fixed

| File | Item id | Old claim | New claim | Source URL |
|---|---|---|---|---|
| q/ba.js | ba-05 | Moderate is post-shock NEV 4% to 7% "with" sensitivity 40% to 65% (read as both) | Since NCUA Supervisory Letter 22-01 (September 2022) each measure gets its own class and the worse applies; Low, Moderate and High thresholds joined by "or"; checked 2026-12-23 | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0 |
| q/ba.js | ba-04 | Navy Federal "runs asset liability models in a vendor system such as QRM" | Navy Federal's System Analyst posting 34692 (closed in December 2026) named the QRM vendor system; the rule is 12 CFR 741.3, for credit unions over $50 million; rule text checked 2026-12-23 | https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3 |
| q/ba.js | ba-06 | S component date with no check date | Adds "(NCUA, checked 2026-12-23)" | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0 |
| t/ba.js | nev (ex) | +300 bp example without the class rule | Each measure gets its own class and the worse one applies (NCUA Supervisory Letter 22-01, checked 2026-12-23) | same NCUA page |
| guide/analyst.js | ana-ba (NCUA part) | "Moderate: 4% to 7% or 40% to 65%" with no letter or date | Letter 22-01, each measure its own class, worse applies, full thresholds, checked 2026-12-23 | same NCUA page |
| guide/analyst.js | ana-excel (Common trap) | "A PivotTable does not change when the data changes until you refresh it." | In most Excel versions a PivotTable does not change until you refresh it. Newer Microsoft 365 builds (only in the Insider program as of December 2026, checked 2026-12-23) add Auto Refresh for PivotTables built on data in the same workbook | https://support.microsoft.com/en-us/excel/refresh-pivottable-data |
| guide/analyst.js | ana-sales (RPO row) | Cisco reported $31.5 billion at the end of fiscal 2022 | Cisco reported $46.7 billion at the end of fiscal 2026 (July 25, 2026), up 7% from a year earlier | https://s21.q4cdn.com/812015656/files/doc_news/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2026-EARNINGS-2026.pdf |
| q/dashboards.js | ae-dash-06 | About 1 in 12 men have some form of color blindness | MedlinePlus says about 1 in 12 men of Northern European ancestry have red-green color vision deficiency | https://medlineplus.gov/genetics/condition/color-vision-deficiency/ (named in the text; `s` stays on the WCAG page, which supports the answer) |
| t/stats.js | regression (ex) | A slope of 2.1 on income means each extra $1,000 goes with 2.1 more units | If income is measured in thousands of dollars, a slope of 2.1 means each extra $1,000 of income goes with 2.1 more units of the outcome, on average, holding the other inputs fixed | https://people.duke.edu/~rnau/regintro.htm |
| guide/analyst.js | ana-bi (Tableau row-level security cell) | "User filters or row-level policies" | User filters, a filter on a security field in the data, or data policies on virtual connections (needs Data Management) | https://help.tableau.com/current/online/en-us/rls_options_overview.htm |
| t/bi.js | rls (more) | No Tableau names | Same three Tableau options added | same Tableau page |
| q/bi.js | ae-bi-10 (option 0, e, w) | Tableau applies top N filters before ordinary dimension filters | The top N filter and the city filter are both dimension filters and run at the same time, each on all the rows; a context filter runs before them | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm (page says the two filters are "executing simultaneously") |
| t/bi.js | context-filter (more) | Top N and FIXED come after context filters and before ordinary dimension filters | FIXED is worked out after context filters and before dimension filters; a top N filter and a general dimension filter run at the same time | same Tableau page |
| research/11-analyst-hiring.md | Fairfax, Structured interviews | OPM recommends STAR to candidates | OPM's structured interview training tells question writers to use the STAR model (Situation or Task, Action, Result); dated correction line | https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf |
| guide/analyst.js | ana-pay (Regulation II) | A law firm summary says the ruling waits for the mandate | Rule text as of December 2026; Eighth Circuit (Corner Post v. Board of Governors, No. 25-3000) affirmed the vacatur and remanded; effective only when the mandate issues, 7 days after the 45-day rehearing deadline or an order denying rehearing; no report of a petition or mandate found; Fed 2023 proposal still not final; checked 2026-12-23 | https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf, https://www.federalreserve.gov/apps/proposals/FR-0000-0095-01/details |
| guide/analyst.js | ana-credit | 56 million loans "per the July 2026 user guide" | Per the dataset page, which is updated each quarter | https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset |
| guide/analyst.js | ana-credit (loan limit) | (FHFA, 2026-11-24) | (FHFA, announced 2026-11-24; checked 2026-12-23). FHFA sets a new limit each November | https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027 |
| q/credit.js | cr-15 | Loan limit with no check date | Adds "(checked 2026-12-23; FHFA sets a new limit each November)" | same FHFA page |
| q/bi.js | ae-bi-09 | Refresh schedule facts undated | "(Microsoft page updated 2026-05-06, checked 2026-12-23)" | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh |
| q/dashboards.js | ae-dash-08 | Usage metrics 30 days, undated | "(Microsoft page updated 2026-11-20, checked 2026-12-23)" | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics |
| q/govdata.js | gv-04 | Census testing file, edition not named | "The instructions cited here are the 2025 edition; the Census Bureau publishes one for each data year." | https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf |
| q/stats.js | st-07 | "Agencies report median household income" on a NIST page that does not say so | Ends "which is why the Census Bureau's yearly income report leads with median household income" | https://www.census.gov/library/publications/2026/demo/p60-289.html |
| guide/analyst.js | ana-hiring (Navy Federal) | "Not confirmed", from search snippets | FAQ and interview guidance read directly 2026-12-23: assessment named in the posting, panel picked by the hiring team, several rounds possible, opinion, hypothetical and behavioral questions, STAR, elevator pitch, avoid AI tools | https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs, https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance |
| research/11-analyst-hiring.md | Summary, Verification status, Navy Federal, Could not confirm | Navy Federal from search snippets; 34692 probably closed | Dated corrections: both pages read directly; 34692 closed | same two Navy Federal pages |
| research/11-analyst-hiring.md | Capital One, Regulation II, Freddie Mac, Cisco | 7 tips link; Venable summary; 56 million per the user guide; FY2022 RPO only | Dated corrections: 4 tips page plus the FAQ facts; court opinion and Fed proposal; dataset page; FY2026 RPO | links as above |
| roles/analyst.js | plan "nf", plan "sql" (why) | "NCUA interest rate risk. The posting says an assessment may be required."; "Do the 6 SQL exercises" | NCUA marked Can skip unless the job is in asset liability management; Navy Federal names any assessment in the posting; 11 SQL exercises | Navy Federal FAQ |

## Sources replaced

| File | Item id | Old URL | New URL |
|---|---|---|---|
| q/case.js | cs-02 | https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101 | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students |
| scen/case.js | ana-c01 | same 7 tips page | same 4 tips page |
| q/case.js | ae-case-04 | https://docs.getdbt.com/reference/resource-properties/freshness | https://docs.getdbt.com/reference/resource-configs/freshness (final, no redirect, checked 2026-12-23) |
| q/excel.js | ae-ex-01 | https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 | https://support.microsoft.com/en-us/excel/functions/xlookup-function |
| q/analysis.js | dcc-an-01 | same old XLOOKUP page | https://support.microsoft.com/en-us/excel/functions/xlookup-function |
| q/analysis.js | dcc-an-02 | https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b | https://support.microsoft.com/en-us/excel/functions/sumifs-function |
| q/analysis.js | dcc-an-04 | https://support.microsoft.com/en-us/office/overview-of-pivottables-and-pivotcharts-527c8fa3-02c0-445a-a2db-7794676bce96 | https://support.microsoft.com/en-us/excel/overview-of-pivottables-and-pivotcharts |
| q/analysis.js | dcc-an-05 | https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41 | https://support.microsoft.com/en-us/excel/functions/forecast-ets-function |
| q/analysis.js | an-10 | https://support.microsoft.com/en-us/office/iferror-function-c526fd07-caeb-47b8-8bb6-63f3e417f611 | https://support.microsoft.com/en-us/excel/functions/iferror-function |
| q/stats.js | st-07 | https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm | https://www.census.gov/library/publications/2026/demo/p60-289.html |
| q/ba.js | ba-04 | https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0 | https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3 (the NCUA letter is still cited by ba-05 and ba-06) |
| q/govdata.js | gv-03 | https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514 |
| q/metrics.js | ae-met-08 | the interview of April 8, 2026 in a data newsletter (https://getthedataoffer.substack.com/archive; its own address names the guest) | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips |
| q/case.js | ae-case-01 | https://www.aced.io/blog/data-analyst-case-study-interview | https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev. The SOURCE line said to mark the item original, but `check-data.js` requires a URL in `s` for quiz items, so it now cites Capital One's advice to expect math and stay organized, with one added sentence in `e`. |
| scen/case.js | ana-c04 | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | none: `"basis": "original"` |
| q/dashboards.js | ae-dash-06 | WCAG page kept | MedlinePlus named in `e` (a quiz item holds one source, and WCAG supports the answer) |
| q/credit.js and guide ana-credit | ana-cr-03 | https://docs.stripe.com/radar/risk-evaluation (new this run; now redirects) | https://docs.stripe.com/radar/transaction-risk-prevention (read 2026-12-23: 0 to 99 score, 65 elevated, 75 high, high blocked by default) |
| q/stats.js, q/case.js | ana-st-05, ana-st-06, ana-cs-02 | https://www.microsoft.com/en-us/research/uploads/prod/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf (redirects) | https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf |
| guide/analyst.js | ana-pay, ana-credit, ana-behav | law firm summary; user guide; no OPM link | court opinion and Fed proposal; dataset page; OPM training deck |

Every link in `guide/analyst.js` (36) returned HTTP 200 on 2026-12-23. Every `s` and `src` in the quiz and scenario files above was followed to its final address: none redirects now except a host-only redirect on cr-12 (www.fhfa.gov to fhfa.gov). Four pages refuse scripts but load in a browser: cs-06 (Wharton), ana-met-03 and ana-met-04 (BLS), ae-dash-06 (W3C).

## Items added

Quiz items (45). All have role analyst, `from` "analyst-interview:<id>", and a reason for every wrong option.

| File | Id | Topic | Imp (analyst) | What it asks | Source URL |
|---|---|---|---|---|---|
| q/stats.js | ana-st-01 | stats | less | Sample size with 16 x variance / change squared | https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf |
| q/stats.js | ana-st-02 | stats | less | What 80% power means | same Kohavi paper |
| q/stats.js | ana-st-03 | stats | more | Chi-square test for counts, t-test for averages | https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html |
| q/stats.js | ana-st-04 | stats | less | Expected count under 5: Fisher's exact test | same SciPy page |
| q/stats.js | ana-st-05 | stats | less | 20 metrics at 5%: about 1 false positive | https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf |
| q/stats.js | ana-st-06 | stats | less | A guardrail metric got much worse | same Microsoft paper |
| q/stats.js | ana-st-07 | stats | less | Analyze only users who reached the changed page | Kohavi paper |
| q/stats.js | ana-st-08 | stats | more | Confidence interval against a decision threshold | Kohavi paper |
| q/excel.js | ana-ex-01 | excel | less | XLOOKUP match mode -1 for tiers | https://support.microsoft.com/en-us/excel/functions/xlookup-function |
| q/excel.js | ana-ex-02 | excel | more | SUMIFS with ">="&F1 | https://support.microsoft.com/en-us/excel/functions/sumif-function |
| q/excel.js | ana-ex-03 | excel | less | Mixed references in =$A2*B$1 | https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references |
| q/excel.js | ana-ex-04 | excel | more | PivotTable on a fixed range misses new rows; use a table | https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data |
| q/excel.js | ana-ex-05 | excel | more | Numbers stored as text; COUNT against COUNTA | https://support.microsoft.com/en-us/excel/convert-numbers-stored-as-text-to-numbers-in-excel |
| q/excel.js | ana-ex-06 | excel | less | 3.6 million rows: Power Query and the Data Model | https://support.microsoft.com/en-us/excel/excel-specifications-and-limits |
| q/case.js | ana-cs-01 | case, metrics | more | Which funnel step broke | https://support.google.com/analytics/answer/9327974 |
| q/case.js | ana-cs-02 | case | more | A drop at an app release: check tracking first | Microsoft paper |
| q/case.js | ana-cs-03 | case | less | Sizing yearly use of a card alert | https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students |
| q/case.js | ana-cs-04 | case | more | Net value of a fraud rule | same 4 tips page |
| q/case.js | ana-cs-05 | case, metrics | less | Three numbers for a short-loan lender's health | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf |
| q/case.js | ana-cs-06 | case | more | Pooled rate 38%, not the 57.5% average | https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section1.html |
| q/ba.js | ana-ba-01 | ba | more | Given, When, Then acceptance criteria | https://cucumber.io/docs/gherkin/reference/ |
| q/ba.js | ana-ba-02 | ba | more | INVEST checks on a story | https://xp123.com/invest-in-good-stories-and-smart-tasks/ |
| q/ba.js | ana-ba-03 | ba | more | BPMN lanes and gateways | https://camunda.com/bpmn/reference/ |
| q/ba.js | ana-ba-04 | ba | more | Why map the as-is process first | https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts |
| q/ba.js | ana-ba-05 | ba | less | Who runs UAT, against what | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy |
| q/ba.js | ana-ba-06 | ba | less | Traceability matrix | same Microsoft page |
| q/ba.js | ana-ba-07 | ba | less | MoSCoW: Must Haves about 60% of effort | https://www.agilebusiness.org/resource/what-is-moscow-prioritization/ |
| q/ba.js | ana-ba-08 | ba | less | A testable requirement for an AI feature | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ |
| q/govdata.js | ana-gv-01 | govdata | more | Rates per 1,000 residents | CDC lesson 3 |
| q/govdata.js | ana-gv-02 | govdata | less | Complementary suppression | https://apps.bea.gov/icsp/fcsm/assets/docs/SPWP22_rev.pdf |
| q/govdata.js | ana-gv-03 | govdata | less | Safe Harbor: ages 90 and over grouped | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514 |
| q/govdata.js | ana-gv-04 | govdata | less | ACS difference test | Census 2025 instructions |
| q/govdata.js | ana-gv-05 | govdata | more | Fairfax panel and exercises (page read 2026-12-23) | https://www.fairfaxcounty.gov/hr/hiring-process-overview |
| q/govdata.js | ana-gv-06 | govdata | more | How to answer a structured panel | https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf |
| q/credit.js | ana-cr-01 | credit | less | Profit at three score cutoffs | OCC credit card handbook |
| q/credit.js | ana-cr-02 | credit | less | Precision 20%, recall 80% | https://scikit-learn.org/stable/modules/model_evaluation.html |
| q/credit.js | ana-cr-03 | credit | less | Why tiered cutoffs | https://docs.stripe.com/radar/transaction-risk-prevention |
| q/credit.js | ana-cr-04 | credit | less | Compare vintages at the same age | OCC credit card handbook |
| q/metrics.js | ana-met-01 | metrics | less | Open against closed funnels | https://support.google.com/analytics/answer/9327974 |
| q/metrics.js | ana-met-02 | metrics | more | Cohort retention 30% | https://support.google.com/analytics/answer/9670133 |
| q/metrics.js | ana-met-03 | metrics | less | JOLTS separations: quits, layoffs and discharges, other | https://www.bls.gov/jlt/jltdef.htm |
| q/metrics.js | ana-met-04 | metrics | less | Turnover 7 / 210 = 3.3% | https://www.bls.gov/opub/hom/jlt/calculation.htm |
| q/delivery.js (end) | ana-dl-01 | delivery, ba | less | Refinement is ongoing, not a meeting (Scrum Guide November 2020 edition, current December 2026) | https://scrumguides.org/scrum-guide.html |
| q/delivery.js (end) | ana-dl-02 | delivery, ba | less | Artifact commitments | same Scrum Guide |
| q/delivery.js (end) | ana-dl-03 | delivery, ba | less | The Sprint Review is a working session | same Scrum Guide |

Calculation scenarios (2, `scen/calc.js`): ana-k01 (stats, less): users and days for an A/B test, including 90% power and whole weeks, Kohavi paper. ana-k02 (case and metrics, more): step rates of a loan funnel and the weak step, GA4 funnel help.

Existing items now shared with analyst (role added, tag set): ae-st-03 (less), ae-ex-01 (less), ae-ex-02 (less), ae-case-01 (more), ae-case-03 (less), ae-case-04 (more).

Term cards added (25): t/stats.js oec (less), guardrail-metric (less), chi-square-test (more), two-sample-t-test (more), multiple-testing (less), triggered-filtering (less); t/excel.js mixed-reference (less), excel-table (more), numbers-stored-as-text (more); t/case.js sizing-estimate (less); t/ba.js given-when-then (more), invest (more), bpmn (more), as-is-to-be (more), traceability-matrix (less), moscow (less); t/govdata.js rate-per-population (more), complementary-suppression (less), structured-interview (more); t/credit.js score-cutoff (less), precision-recall (less); t/metrics.js funnel-conversion (more), cohort-retention (more), separations (less), turnover-rate (less). Role analyst added to 5 cards: mix-shift (more), metric-tree (more), metric-definition (more), ratio-metric (more), power-query (less).

## Tags changed

Topic tiers and minutes in `site/roles/analyst.js` (ids unchanged):

| Topic | Old | New | Evidence |
|---|---|---|---|
| case | tier less, who Capital One, no minutes | tier more, who "Capital One, Affirm", 40 minutes | Cases are 2 of 4 Power Day rounds in 4 Capital One accounts and appear in 4 of 9 Affirm accounts |
| stats | 35 minutes | 45 minutes | Experiment design added (coverage ADD) |
| excel | 20 minutes | 30 minutes | Hilton requires pivot tables and VLOOKUP |
| credit | name "Mortgage credit risk", who Freddie Mac, 50 minutes | name "Credit and fraud risk", who "Freddie Mac, Affirm", 60 minutes | Affirm posting: tiered cutoffs on fraud models |
| payments | who Capital One | who "Card network jobs only" (tier stays less; see Needs the coordinator) | Coverage TAG: Can skip unless the job is at a card network |
| salesops | who Cisco | who "Cisco, sales operations" | Cisco job closed |
| ba | who Navy Federal, 25 minutes | who "Navy Federal, business analysts", 35 minutes | OfferZen guide; Navy Federal 32243; ELLKAY posting |
| govdata | who Fairfax County, 20 minutes | who "Fairfax County, public sector", 30 minutes | Fairfax hiring overview |

Item tags (`imp.analyst`; old value was none in every case):

| File | Items | New | Evidence |
|---|---|---|---|
| q/stats.js | st-01, st-02, st-04, st-05, st-07 | more | Reading a result: CodeSignal inference, Capital One accounts |
| q/stats.js | st-03, st-06, st-08, st-09, st-10, ae-st-03 | less | Beyond basic inference |
| q/excel.js | ex-01, ex-02, ex-04, ex-07 | more | Hilton and Fairfax postings |
| q/excel.js | ex-05, ex-06, ex-08, ae-ex-01, ae-ex-02 | less | Less often asked |
| q/bi.js | bi-01, bi-03 | more | Model and measures |
| q/bi.js | bi-02, bi-04, bi-05, bi-06, bi-07, bi-08 | less | Tool depth beyond the postings |
| q/case.js | cs-01, cs-02, cs-03, cs-04, cs-05, ae-case-01, ae-case-04 | more | Capital One and Affirm cases |
| q/case.js | cs-06, cs-07, cs-08, ae-case-03 | less | Less common case types |
| q/credit.js | cr-01, cr-02, cr-03, cr-05, cr-06, cr-14, cr-15 | less | Freddie Mac jobs only |
| q/credit.js | cr-04, cr-07 to cr-13 | skip | CRT, capital and model risk: no posting or account asks |
| q/ba.js | ba-02 | less | Scrum basics |
| q/ba.js | ba-04, ba-05, ba-06 | skip | NCUA interest rate risk; job 34692 closed |
| q/govdata.js | gv-01 | more | Fairfax hiring process |
| q/govdata.js | gv-02, gv-03, gv-04 | less | |
| scen/case.js | ana-c01 more, ana-c02 skip, ana-c03 less, ana-c04 less | as listed | Capital One case format; payments and CRT Can skip |
| t/stats.js | p-value, confidence-interval, simpsons-paradox | more | as quiz |
| t/stats.js | type-i-error, power, confounder, sample-ratio-mismatch, regression | less | |
| t/excel.js | absolute-reference more; index-match less | | |
| t/case.js | break-even, unit-economics, mix-shift, metric-tree more; mece less | | |
| t/ba.js | user-story more; product-backlog less; nev, alm skip | | |
| t/govdata.js | referred-list more; margin-of-error, acs, small-cell, de-identification less | | |
| t/credit.js | ltv, dti, fico, vintage, roll-rate, pd-lgd-ead, cecl less; crt, model-risk skip | | |
| t/metrics.js | metric-definition, ratio-metric more | | |
| t/bi.js | fact-table, dimension-table, measure more; calculate, filter-context, lod, rls, power-query less | | |

In all: 62 existing quiz items, 43 existing term cards and 4 scenarios were given an analyst tag. No existing analyst item in q/metrics.js, q/dashboards.js or q/looker.js needed one.

## Guide changes

| Section | What changed |
|---|---|
| all 12 | Every content h3 has a tier tag and an Evidence line; every More important part has a "Say it in 60 seconds" answer (124 to 141 words) and a Key terms line; Quiz me counts updated: SQL 18 (exercises 11), statistics 19, Excel 16, cases 17, credit 19, sales ops 43, requirements 17, public sector 10 |
| ana-sql | New parts Joins and grain (more), How to work a live SQL question (more, Recidiviz and CodeSignal evidence); window functions less; sub names Recidiviz and the Capital One test |
| ana-stats | New part Designing a test (more): sample size, which test, who to analyze, whole weeks, OEC and guardrails; time 45 minutes; sub rewritten |
| ana-excel | Split into Lookups and conditional sums (more), References, tables and PivotTables (more), Cleaning imported data (less); PivotTable trap fixed; time 30 minutes |
| ana-bi | New part Model and measures (more); Tableau row-level security names fixed; dashboard part tagged more with Microsoft's audience question |
| ana-case | How to run a case (more), When a number drops: funnels and segments (more), Mental math (less), Which numbers show a business is healthy (less); Capital One FAQ and 4 tips links |
| ana-pay | Both parts Can skip; Regulation II rewritten from the court opinion with the mandate rule and check date |
| ana-credit | Title "Credit and fraud risk"; new parts Core credit measures and Fintech fraud and credit cutoffs (less); CRT and limits Can skip; 56 million cited to the dataset page; loan limit dated; time 60 minutes |
| ana-sales | RPO now Cisco fiscal 2026; posting part Can skip |
| ana-ba | Requirements in practice (more) with INVEST, Given When Then, BPMN, UAT, traceability, MoSCoW; Scrum basics (less, edition named); NCUA Can skip with letter and date; time 35 minutes |
| ana-gov | The Fairfax panel and exercise (more), Rates, small counts and privacy (more), Survey estimates (less); time 30 minutes |
| ana-hiring | Rewritten: In one minute, The common core (more), Employer by employer (less: Capital One, Affirm, Recidiviz, RVO Health, Freddie Mac, Fairfax County, Navy Federal, Hilton, each with source, read date and how sure), Rules that differ by employer (more: AI tools, cases, panels, recorded video). No question text from review sites, no recruiter names, no links to candidates' work |
| ana-behav | Build a STAR answer (more, OPM deck linked, example marked as one to replace with your own story), Stories to prepare (less) |

## Needs the coordinator

1. `t/analysis.js` pivot card (FIX line 16; the fact file says t/excel.js but the card is in t/analysis.js): `more` "Refresh it after the source data changes." and `also.vs` "A PivotTable does not update until you refresh it." Suggested: "In most Excel versions a PivotTable does not change until you refresh it. Newer Microsoft 365 builds (only in the Insider program as of December 2026) add Auto Refresh for PivotTables built on data in the same workbook." Source https://support.microsoft.com/en-us/excel/refresh-pivottable-data.
2. Old wording outside my files: `t/salesops.js` line 93 (Cisco RPO fiscal 2022; fiscal 2026 is $46.7 billion); `guide/bi-ae.js` lines 1009 and 1086 and `interview/bi-topics-3.js` line 347 ("1 in 12 men"; say red-green, Northern European ancestry, MedlinePlus); `q/payments.js` lines 241 and 248 (law firm summary and Venable link; use the court opinion and "checked 2026-12-23"); `t/payments.js` Regulation II status lines; `media.js` line 1082 (7 tips URL), lines 1801 and 1807 (old /office/ URLs), line 1145 (Cisco fiscal 2022 title), and the ana-pay, ana-credit and ana-behav lists lack the court opinion, dataset page and OPM deck; `interview/bi-sources.js` old /office/ URLs; `scen/bi-ae.js` line 1250 (aced.io source); `behavioral.js` Navy Federal "search snippets" text.
3. `roles/analyst.js` background (not a topic text, so left alone): says Navy Federal's format comes from search snippets and job 34692 could not be found; Regulation II and loan limit lines have no check date. The study plan minutes (stats 35, excel 20) and the tierNotes total ("About 2 hours 10 minutes") were left as they are; the topic minutes are now 45 and 30.
4. Payments as a whole topic should be Can skip, but `guide.html` shows no tier label for a topic tier "skip", so the tier stays less with who "Card network jobs only".
5. Topic and subject names: `topics.js` and `subjects.js` still call `credit` "Mortgage credit risk"; the analyst role and guide now say "Credit and fraud risk". Coverage ADD line 254 suggests a `risk` subject or a fintech part of `credit`.
6. Analyst items with no `imp.analyst`, all in files I may not change: q/sql.js 15, q/payments.js 8 (suggest skip), q/salesops.js 20 (suggest less), q/delivery.js deliv-02 and deliv-04, q/analysis.js dcc-an-02; terms in t/sql (8), t/databases (2), t/vendors acceptance-criteria, t/delivery definition-of-done, t/payments (4, suggest skip), t/salesops (40), t/cs arr, t/modeling (3), t/analysis xlookup, sumifs, pivot; scenarios in scen/sql.js (6), judge.js (3), mc.js (6), rank.js (2), write.js (2).
7. Scrum and Kanban editions (DATE line 193) in existing q/delivery.js and t/delivery.js items: name the Scrum Guide November 2020 edition and the Kanban Guide 2025 edition. My three new delivery items and the guide already name the Scrum edition.
8. `paths.js` TAG lines from coverage-analyst.md lines 295 to 325: code-data and tests less to more in the data-analyst test round; pm-agile less in data-analyst tech; a public sector round with gov more; explain more in takehome; bizops pm-agile more and salesops more to less; payments Can skip; aidata more for analytics-eng when AI-written SQL is named; the sure line counts.
9. Roles to add on cards outside my files so the guide's terms resolve for analyst: user-acceptance-test (t/design.js), ml-precision and ml-recall (t/aiml.js, local), customer-cohort (t/saas.js), churn (t/cs.js), star.
10. Coverage ADD lines not done because they need other files: 246 and 268 (online test mock and one-way video drill, `tests`), 248 (pandas drills, `code-data`), 252 (funnel SQL exercise, scen/sql.js), 256 (written memo exercise, scen/write.js), 260 (timed Excel workbook), 264 (presenting a take-home), 270 (`ai-tools` subject), 272 (SQL items), 274 (logistic regression output).
11. `check-data.js` has no way to mark a quiz item original, which is why ae-case-01 cites Capital One instead.
12. The one remaining `check-data.js` problem is not in my files: `data/scen/code.js` is not listed in `data/files.js`.

## Totals

- Facts checked by the verifier: about 200 claims, in 103 OK lines, 8 FIX lines and 14 SOURCE lines; 84 URLs tested.
- FIX lines: 8 of 8 applied in my files, except the t/analysis.js half of the PivotTable fix (item 1 above). Two more fixes from the coordinator applied (ae-bi-10 and the context-filter card).
- SOURCE lines: 14 of 14 handled (ae-case-01 and ae-dash-06 by the workarounds noted). Extra: 5 more redirected links fixed (ana-cr-03 and the guide's Stripe link, three Microsoft paper links).
- DATE lines: applied in my files (ana-pay, ana-credit, cr-15, NCUA items, Cisco RPO, read dates on employer pages, PivotTable Auto Refresh, ae-bi-09, ae-dash-08, gv-04, Scrum edition in new items); existing delivery items left to the coordinator.
- Quiz items added: 45 (stats 8, ba 8, excel 6, case 6, govdata 6, credit 4, metrics 4, delivery 3), plus 2 calculation scenarios. 6 existing items shared with analyst.
- Term cards added: 25; role analyst added to 5; 4 card texts fixed (regression, nev, rls, context-filter).
- Tags: 62 quiz items, 43 term cards, 4 scenarios; 8 topics changed in roles/analyst.js (1 tier, 6 minutes, 6 who lines, 1 name).
- Guide: 12 sections, 36 tagged parts (16 More important, 14 Less important, 6 Can skip), 16 spoken answers, one for each More important part.
- Analyst role now: 179 questions, 30 scenarios, 131 terms, 12 guide sections.
- Final `node tools/subject-picks.js` then `node check-data.js`: 1 problem, not in my files (`data/scen/code.js` not listed in `data/files.js`).
