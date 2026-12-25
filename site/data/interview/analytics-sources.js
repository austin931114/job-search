// Statistics, tests, metrics and cases, part 1: the title, the headings this guide uses, and every source it cites.
// A guide for data analyst, product analyst, business analyst and data scientist interviews (roles analyst and data-ai;
// bi-ae too, since review 2026-12-23, because BI rows BI-090 and BI-091 are answered best by ba-leaders and ba-push):
// business cases with numbers heard aloud, A/B tests, statistics explained out loud, product metrics, user stories and
// agile, and the rounds that ask them. Load this file before the other analytics-*.js files. In the texts, [[key]] points
// to one of these sources; g is its group on the page, from the strongest evidence to the weakest.
// The research behind it is in research_notes/Data AI interview question bank/ (stats-cases.md, coverage-stats-cases.md,
// the business analyst rows of bi-ba-employers.md and coverage-bi-ba.md, and job-postings-depth.md), and
// research/46-question-bank-data-ai-2026-12-23.md says what was checked. Every question here is an original practice
// question, written from the topics that candidates reported. None copies an online assessment, a take-home or a question
// marked confidential. Every number in an example is made up and was checked by hand or with python3 (tested).
// Pages were opened on 2026-12-23. A source in the last group is cited only as evidence that a topic was asked.
window.INTERVIEW = window.INTERVIEW || {};
(function () {
  var STAT = "Statistics courses and handbooks", RES = "Research papers and methods pages",
    FIN = "Finance and government pages", AGILE = "Agile, requirements and tool references",
    OWN = "Employers' own pages", BANK = "Where the questions were reported (candidate reports and prep sites)";
  var PSU = "https://online.stat.psu.edu/";
  window.INTERVIEW.analytics = { id: "analytics", roles: ["analyst", "data-ai", "bi-ae"], topic: "stats", name: "Statistics, tests and cases",
    title: "Statistics, tests, metrics and cases",
    checked: "2026-12-23",
    sourceGroups: [OWN, STAT, RES, FIN, AGILE, BANK],
    labels: {
      breaks: "Common wrong moves",
      checks: "How to prepare",
      steps: "Work through it"
    },
    sources: {
      // Employers' own pages
      "cap-ba": { g: OWN, t: "Capital One: Cracking the business analyst interview (break-even, \"a good deal of math\", the Power Day)", u: "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev" },
      "cap-expect": { g: OWN, t: "Capital One: What to expect during your interview (30-minute mini cases, the Data Science Challenge)", u: "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101" },
      "cap-tips": { g: OWN, t: "Capital One: 4 tips to ace your case interview (a recommendation, and no single right answer)", u: "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students" },
      fairfax: { g: OWN, t: "Fairfax County: hiring process overview (panels of three or more, exercises, 6 to 8 weeks)", u: "https://www.fairfaxcounty.gov/hr/hiring-process-overview" },
      opm: { g: OWN, t: "US Office of Personnel Management: structured interviews", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/" },
      "opm-merit": { g: OWN, t: "US Office of Personnel Management: Merit Hiring Plan, May 29, 2025 (federal hiring managers should conduct structured interviews)", u: "https://www.opm.gov/chcoc/latest-memos/merit-hiring-plan.pdf" },
      "opm-def": { g: OWN, t: "US Office of Personnel Management: what a structured interview is (the same questions in the same order, one rating scale)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/" },

      // Statistics courses and handbooks
      "psu-corr": { g: STAT, t: "Penn State STAT 501, Lesson 1: correlation, causation and R-squared", u: PSU + "stat501/Lesson01" },
      "psu-dummy": { g: STAT, t: "Penn State STAT 501, Lesson 8: categorical predictors and indicator variables", u: PSU + "stat501/Lesson08" },
      "psu-vif": { g: STAT, t: "Penn State STAT 501, Lesson 12: multicollinearity and the variance inflation factor", u: PSU + "stat501/Lesson12" },
      "psu-logit": { g: STAT, t: "Penn State STAT 501, Lesson 13: logistic regression, odds and odds ratios", u: PSU + "stat501/Lesson13" },
      "psu-bayes": { g: STAT, t: "Penn State STAT 414, Lesson 6: Bayes' theorem (the 1% disease example)", u: PSU + "stat414/Lesson06" },
      "psu-binom": { g: STAT, t: "Penn State STAT 414, Lesson 10: the binomial distribution, mean np and variance np(1-p)", u: PSU + "stat414/Lesson10" },
      "psu-clt": { g: STAT, t: "Penn State STAT 414, Lesson 27: the central limit theorem", u: PSU + "stat414/Lesson27" },
      "psu-emp": { g: STAT, t: "Penn State STAT 500, Lesson 3: the empirical rule (68, 95 and 99.7%)", u: PSU + "stat500/Lesson03" },
      "psu-ci": { g: STAT, t: "Penn State STAT 500, Lesson 5: confidence intervals and what 95% means", u: PSU + "stat500/Lesson05" },
      "psu-se": { g: STAT, t: "Penn State STAT 500, Lesson 4: sampling distributions and the standard error", u: PSU + "stat500/Lesson04" },
      "psu-test": { g: STAT, t: "Penn State STAT 500, Lesson 6: hypothesis tests, p-values, Type I and Type II errors, the one-mean t-test", u: PSU + "stat500/Lesson06" },
      "psu-twoprop": { g: STAT, t: "Penn State STAT 500, Lesson 7: comparing two proportions and two means", u: PSU + "stat500/Lesson07" },
      "psu-chisq": { g: STAT, t: "Penn State STAT 500, Lesson 8: the chi-square test for independence", u: PSU + "stat500/Lesson08" },
      "psu-anova": { g: STAT, t: "Penn State STAT 500, Lesson 10: one-way ANOVA and Tukey comparisons", u: PSU + "stat500/Lesson10" },
      "psu-size": { g: STAT, t: "Penn State STAT 509, Lesson 8: sample size and power, with unequal allocation", u: PSU + "stat509/Lesson08" },
      "psu-bonf": { g: STAT, t: "Penn State STAT 200, Lesson 6: multiple testing and the Bonferroni method", u: PSU + "stat200/Lesson06" },
      "nist-sd": { g: STAT, t: "NIST/SEMATECH e-Handbook 1.3.5.6: measures of scale (standard deviation)", u: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm" },
      "nist-arima": { g: STAT, t: "NIST/SEMATECH e-Handbook 6.4.4.5: Box-Jenkins (ARIMA) models", u: "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc445.htm" },
      "sas-freq": { g: STAT, t: "SAS 9.4 documentation: PROC FREQ, the TABLES statement", u: "https://support.sas.com/documentation/cdl/en/procstat/66703/HTML/default/procstat_freq_syntax08.htm" },
      "skl-rf": { g: STAT, t: "scikit-learn user guide 1.11: ensembles and random forests", u: "https://scikit-learn.org/stable/modules/ensemble.html" },
      "google-auc": { g: STAT, t: "Google Machine Learning Crash Course: ROC and AUC", u: "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc" },

      // Research papers and methods pages
      "asa-p": { g: RES, t: "American Statistical Association: statement on p-values (March 7, 2016)", u: "https://www.amstat.org/asa/files/pdfs/P-ValueStatement.pdf" },
      "em-mde": { g: RES, t: "Evan Miller: sample size calculator, with the minimum detectable effect and power defined", u: "https://www.evanmiller.org/ab-testing/sample-size.html" },
      miller: { g: RES, t: "Evan Miller: How not to run an A/B test (peeking, and a sample size rule of thumb)", u: "https://www.evanmiller.org/how-not-to-run-an-ab-test.html" },
      "ms-srm": { g: RES, t: "Microsoft Research: diagnosing sample ratio mismatch in A/B testing", u: "https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/" },
      novelty: { g: RES, t: "Novelty and primacy: a long-term estimator for online experiments (arXiv 2102.12893)", u: "https://arxiv.org/abs/2102.12893" },
      switchback: { g: RES, t: "Bojinov, Simchi-Levi and Zhao: Design and analysis of switchback experiments (arXiv 2009.00148)", u: "https://arxiv.org/abs/2009.00148" },
      "de-icc": { g: RES, t: "Rutterford, Copas and Eldridge: sample size methods for cluster randomized trials (Int J Epidemiol 2015)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4521133" },
      strat: { g: RES, t: "Kang, Ragan and Park: randomization techniques for clinical trials (J Athl Train 2008)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2267325/" },
      "did-cu": { g: RES, t: "Columbia Public Health: difference-in-difference estimation", u: "https://www.publichealth.columbia.edu/research/population-health-methods/difference-difference-estimation" },

      // Finance and government pages
      "sec-fs": { g: FIN, t: "US SEC: Beginners' guide to financial statements (the income statement)", u: "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements" },
      cfpb: { g: FIN, t: "CFPB: The consumer credit card market report, October 2023 (revolvers, transactors, interchange, rewards)", u: "https://files.consumerfinance.gov/f/documents/cfpb_consumer-credit-card-market-report_2023.pdf" },
      "psu-npv": { g: FIN, t: "Penn State EME 801: net present value", u: "https://courses.ems.psu.edu/eme801/node/557" },
      "psu-crf": { g: FIN, t: "Penn State EME 460: the capital recovery factor", u: "https://courses.ems.psu.edu/eme460/node/652" },

      // Agile and requirements references
      scrum: { g: AGILE, t: "The Scrum Guide (2020)", u: "https://scrumguides.org/scrum-guide.html" },
      "aa-story": { g: AGILE, t: "Agile Alliance glossary: user stories (not a use case, and no one-to-one mapping to one)", u: "https://www.agilealliance.org/glossary/user-stories/" },
      "aa-3c": { g: AGILE, t: "Agile Alliance glossary: the Three C's (Card, Conversation, Confirmation)", u: "https://agilealliance.org/glossary/three-cs/" },
      "aa-dor": { g: AGILE, t: "Agile Alliance glossary: Definition of Ready", u: "https://www.agilealliance.org/glossary/definition-of-ready/" },
      "jira-levels": { g: AGILE, t: "Atlassian: configure the work type hierarchy in Jira (epic, story, subtask, and levels above)", u: "https://support.atlassian.com/jira-cloud-administration/docs/configure-the-issue-type-hierarchy/" },
      "jira-types": { g: AGILE, t: "Atlassian: what are work types in Jira (epic, story, task, bug, subtask)", u: "https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types/" },
      "cfpb-dispute": { g: FIN, t: "CFPB: how do I dispute an error on my credit report? (the 30-day investigation)", u: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/" },
      "wiki-cod": { g: AGILE, t: "Wikipedia: cost of delay (the cost of getting something later, and CD3 in WSJF)", u: "https://en.wikipedia.org/wiki/Cost_of_delay" },
      "ms-fitgap": { g: AGILE, t: "Microsoft, Dynamics 365 implementation guide: fit-to-standard and fit-gap analysis", u: "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-fit-to-standard-fit-gap-analysis" },
      "safe-guide": { g: AGILE, t: "SAFe: PI Planning Facilitator's Guide (agenda, ROAM, the vote of confidence; PDF, March 2026)", u: "https://framework.scaledagile.com/wp-content/uploads/2026/03/SAFe-PI-Planning-Facilitators-Guide.docx.pdf" },
      "wiki-vsm": { g: AGILE, t: "Wikipedia: value-stream mapping (current state, future state, and waiting as waste)", u: "https://en.wikipedia.org/wiki/Value-stream_mapping" },
      "ms-refresh": { g: AGILE, t: "Microsoft Learn: configure scheduled refresh in Power BI (up to 8 a day on Pro)", u: "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh" },
      "jira-wf": { g: AGILE, t: "Atlassian: understand workflows in Jira (statuses and one-way transitions)", u: "https://support.atlassian.com/jira-cloud-administration/docs/work-with-issue-workflows/" },
      "wiki-elicit": { g: AGILE, t: "Wikipedia: requirements elicitation (interviews, workshops, user observation and other practices)", u: "https://en.wikipedia.org/wiki/Requirements_elicitation" },
      "safe-pi": { g: AGILE, t: "SAFe (Scaled Agile Framework): PI Planning", u: "https://framework.scaledagile.com/pi-planning" },
      "safe-int": { g: AGILE, t: "SAFe: the Planning Interval (PI), a timebox of 8 to 12 weeks (called a Program Increment before SAFe 6.0)", u: "https://framework.scaledagile.com/planning-interval" },
      "ms-freq": { g: AGILE, t: "Microsoft Learn: identify functional requirements (who, what and why, with good and bad examples)", u: "https://learn.microsoft.com/en-us/training/modules/work-with-requirements/3-functional-requirements" },
      "ms-nfreq": { g: AGILE, t: "Microsoft Learn: identify non-functional requirements (the kinds, good and bad examples, what is realistic)", u: "https://learn.microsoft.com/en-us/training/modules/work-with-requirements/4-non-functional-requirements" },
      "iiba-req": { g: AGILE, t: "IIBA: kinds of requirements on one page (business, stakeholder, solution, transition; PDF, 2021)", u: "https://www.iiba.org/contentassets/38e412c7b77d456297d953de5bf5ca61/requirement-types-infograph.pdf" },
      "nasa-req": { g: AGILE, t: "NASA Systems Engineering Handbook: how to write a good requirement, with words to avoid", u: "https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/" },
      "uark-uat": { g: AGILE, t: "University of Arkansas IT knowledge base: UAT exit criteria", u: "https://uark.teamdynamix.com/TDClient/33/Portal/KB/PrintArticle?ID=674" },

      // Where the questions were reported (cited only as evidence that a topic was asked)
      "pc-cap-stat": { g: BANK, t: "PracHub: Capital One data scientist, statistics and math questions (candidate reports)", u: "https://prachub.com/companies/capital-one/positions/data-scientist/categories/statistics-and-math" },
      "pc-cap-ab": { g: BANK, t: "PracHub: Capital One data scientist, analytics and experimentation questions (candidate reports)", u: "https://prachub.com/companies/capital-one/positions/data-scientist/categories/analytics-and-experimentation" },
      "pc-cap-ba": { g: BANK, t: "PracHub: Capital One business analyst questions (candidate reports)", u: "https://prachub.com/companies/capital-one/positions/business-analyst" },
      "pc-cap-da": { g: BANK, t: "PracHub: Capital One data analyst questions (candidate reports)", u: "https://prachub.com/companies/capital-one/positions/data-analyst" },
      "aced-cap-ds": { g: BANK, t: "Aced: a Capital One data scientist interview (candidate report)", u: "https://www.aced.io/experiences/capital-one-data-scientist-interview-0056f8" },
      "aced-cap-ba": { g: BANK, t: "Aced: a Capital One business analyst interview (candidate report)", u: "https://www.aced.io/experiences/capital-one-business-analyst-interview-5b94e9" },
      "gd-cap-sda": { g: BANK, t: "Glassdoor: Capital One senior data analyst interviews in McLean (candidate reports)", u: "https://static.glassdoor.es/Interview/Capital-One-Senior-Data-Analyst-Interview-Questions-EI_IE3736.0,11_KO12,31_IP4.htm" },
      "aced-st": { g: BANK, t: "Aced: statistics and experimentation questions, page 1 (prep vendor, says reported by candidates)", u: "https://www.aced.io/questions?type=statistics-and-experimentation" },
      "aced-st2": { g: BANK, t: "Aced: statistics and experimentation questions, page 2 (prep vendor)", u: "https://www.aced.io/questions?type=statistics-and-experimentation&page=2" },
      "gd-meta": { g: BANK, t: "Glassdoor: a Meta data scientist, product analytics interview (candidate report)", u: "https://www.glassdoor.com/Interview/Meta-Interview-E40772-RVW95061171.htm" },
      "aced-meta": { g: BANK, t: "Aced: a Meta staff data analyst interview (candidate report)", u: "https://www.aced.io/experiences/meta-facebook-staff-data-analyst-interview-181203" },
      "gd-meta2": { g: BANK, t: "Glassdoor: a Meta data scientist interview on North Star and guardrail metrics (candidate report)", u: "https://static.glassdoor.de/Interview/Meta-Interview-E40772-RVW95219147.htm" },
      "gd-affirm": { g: BANK, t: "Glassdoor: an Affirm analyst interview, one metric for the company (candidate report)", u: "https://www.glassdoor.com/Interview/Affirm-Interview-E823564-RVW92265702.htm" },
      "pc-meta-pa": { g: BANK, t: "PracHub: Meta product analyst questions (candidate reports)", u: "https://prachub.com/companies/meta/positions/product-analyst" },
      "pc-meta-l5": { g: BANK, t: "PracHub: a Meta data scientist screen with SQL and an A/B test (candidate report)", u: "https://prachub.com/interview-experiences/meta-senior-data-scientist-interview-experience-45-minute-sql-and-a-b-test-screen-for-l5-product-analytics" },
      "blind-meta": { g: BANK, t: "Blind: a Meta product data scientist interview, with the feedback (candidate thread)", u: "https://www.teamblind.com/post/need-meta-interview-feedback-after-a-rejection-xqy5lkvo" },
      "pc-network": { g: BANK, t: "PracHub: a question on experiments under network interference (prep site)", u: "https://prachub.com/interview-questions/design-experiments-under-network-interference" },
      "pc-search": { g: BANK, t: "PracHub: a question on a search change, power, peeking and novelty (prep site)", u: "https://prachub.com/interview-questions/a-b-testing-a-search-recommendation-change-power-peeking-mixed-metrics-novelty" },
      "pc-chime": { g: BANK, t: "PracHub: Chime data scientist questions (candidate reports)", u: "https://prachub.com/companies/chime/positions/data-scientist" },
      "pc-kikoff": { g: BANK, t: "PracHub: a Kikoff data scientist screen with a two-region email test (candidate report)", u: "https://prachub.com/interview-experiences/kikoff-data-scientist-interview-experience-sql-pandas-and-a-two-region-email-campaign" },
      "pc-kikoff4": { g: BANK, t: "PracHub: a Kikoff data scientist loop on experiments and credit disputes (candidate report)", u: "https://prachub.com/interview-experiences/kikoff-data-scientist-interview-experience-four-rounds-on-feedback-experiments-and-credit-disputes" },
      "pc-headway": { g: BANK, t: "PracHub: a Headway data scientist screen on a difference in differences notebook (candidate report)", u: "https://prachub.com/interview-experiences/headway-senior-data-scientist-interview-experience-technical-screen-on-a-diff-in-diff-notebook" },
      "pc-nda": { g: BANK, t: "PracHub: a data scientist product case on subscription metrics and p-values (candidate report)", u: "https://prachub.com/interview-experiences/data-scientist-interview-experience-wrestling-with-product-case-questions-on-subscription-metrics-and-p-values" },
      "pc-pa": { g: BANK, t: "PracHub: product analyst analytics and experimentation questions (candidate reports)", u: "https://prachub.com/positions/product-analyst/categories/analytics-and-experimentation" },
      "pc-coforge": { g: BANK, t: "PracHub: a Coforge business analyst interview, October 2026 (candidate report)", u: "https://prachub.com/interview-experiences/business-analyst-rounds-on-sql-apis-and-stakeholder-management-36503" },
      "pc-epsilon": { g: BANK, t: "PracHub: an Epsilon business systems analyst interview, February 2026 (candidate report)", u: "https://prachub.com/interview-experiences/epsilon-business-systems-analyst-interview-with-functional-and-business-rounds-2631" },
      "pc-booz": { g: BANK, t: "PracHub: a Booz Allen Hamilton business analyst interview, February 2026 (candidate report)", u: "https://prachub.com/interview-experiences/booz-allen-hamilton-business-analyst-panel-on-conflict-and-requirements-14957" },
      "pc-ms-ba": { g: BANK, t: "PracHub: a Morgan Stanley business analyst interview, December 2025 (candidate report)", u: "https://prachub.com/interview-experiences/morgan-stanley-business-analyst-three-round-interview-and-gap-analysis-9016" },
      "pc-da": { g: BANK, t: "PracHub: data analyst analytics and experimentation questions (candidate reports)", u: "https://prachub.com/positions/data-analyst/categories/analytics-and-experimentation" },
      "aced-google": { g: BANK, t: "Aced: a Google data analyst interview (candidate report)", u: "https://www.aced.io/experiences/google-data-analyst-interview-559812" },
      "aced-hd": { g: BANK, t: "Aced: a Home Depot data analyst interview (candidate report)", u: "https://www.aced.io/experiences/home-depot-data-analyst-interview-ef653f" },
      "gd-census": { g: BANK, t: "Glassdoor: a US Census Bureau mathematical statistician interview (candidate report)", u: "https://www.glassdoor.co.uk/Interview/US-Census-Bureau-Interview-E33473-RVW88159206.htm" },
      "gd-fairfax": { g: BANK, t: "Glassdoor: Fairfax County interviews (candidate reports)", u: "https://www.glassdoor.ca/Interview/Fairfax-County-Virginia-Interview-Questions-E253855.htm" },
      "meet-ba": { g: BANK, t: "MeetAssist: business analyst interview questions (prep vendor, says reported in interviews)", u: "https://meetassist.io/interview-questions/business-analyst" },
      "gd-navy": { g: BANK, t: "Glassdoor: a Navy Federal Credit Union interview (candidate report)", u: "https://www.glassdoor.ca/Interview/Navy-Federal-Credit-Union-Interview-E7281-RVW91337743.htm" },
      "meet-pbi": { g: BANK, t: "MeetAssist: Power BI interview questions (prep vendor, says reported in interviews)", u: "https://meetassist.io/interview-questions/power-bi" },
      "meet-da": { g: BANK, t: "MeetAssist: data analyst interview questions (prep vendor, says reported in interviews)", u: "https://meetassist.io/interview-questions/data-analyst" },
      "meet-agile": { g: BANK, t: "MeetAssist: agile and Scrum interview questions (prep vendor)", u: "https://meetassist.io/interview-questions/agile-scrum" },
      "itl-prc16": { g: "Statistics courses and handbooks", t: "NIST, outliers: What are outliers in the data?", u: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm" },
      "itl-pmd141": { g: "Statistics courses and handbooks", t: "NIST, regression: Linear least squares regression", u: "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm" },
      "ai-2009controlledexperimentsonthewebsurvey": { t: "Kohavi and coauthors", u: "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf" },
      "offerzen-14133944-interview-guide-for-business-a": { t: "OfferZen: Interviewing business analysts", u: "https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts" },
      "itl-prc131": { g: "Statistics courses and handbooks", t: "NIST: critical values and p-values", u: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm" },
      "itl-eda352": { g: "Statistics courses and handbooks", t: "NIST: confidence limits for the mean", u: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm" },
      "itl-scatterp": { g: "Statistics courses and handbooks", t: "NIST: scatter plots and cause", u: "https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm" },
      "openintro-os": { t: "OpenIntro Statistics, a free textbook", u: "https://www.openintro.org/book/os/" },
      "agilemanifesto-agilemanifesto": { t: "Manifesto for Agile Software Development", u: "https://agilemanifesto.org/" }
    }
  };
})();
