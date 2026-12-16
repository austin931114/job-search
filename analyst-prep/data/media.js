// Official reading for each study guide section. Each link returned a page on 2026-12-16
// (a few sites block scripts and were opened in a browser instead).
window.MEDIA = {
  sql: { docs: [
    { title: 'Aggregate functions (WHERE and HAVING)', url: 'https://www.postgresql.org/docs/current/tutorial-agg.html' },
    { title: 'Joins between tables', url: 'https://www.postgresql.org/docs/current/tutorial-join.html' },
    { title: 'Window functions tutorial', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' },
    { title: 'Window function list (ROW_NUMBER, RANK, LAG)', url: 'https://www.postgresql.org/docs/current/functions-window.html' },
    { title: 'Subquery expressions (NOT IN and NULL)', url: 'https://www.postgresql.org/docs/current/functions-subquery.html' }
  ] },
  stats: { docs: [
    { title: 'NIST: critical values and p-values', url: 'https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm' },
    { title: 'NIST: confidence limits for the mean', url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm' },
    { title: 'NIST: scatter plots and cause', url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm' },
    { title: 'OpenIntro Statistics, a free textbook', url: 'https://www.openintro.org/book/os/' }
  ] },
  excel: { docs: [
    { title: 'XLOOKUP function', url: 'https://support.microsoft.com/en-us/excel/functions/xlookup-function' },
    { title: 'SUMIFS function', url: 'https://support.microsoft.com/en-us/excel/functions/sumifs-function' },
    { title: 'Show different calculations in PivotTable value fields', url: 'https://support.microsoft.com/en-us/excel/show-different-calculations-in-pivottable-value-fields' }
  ] },
  bi: { docs: [
    { title: 'Star schema and Power BI', url: 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema' },
    { title: 'Measures in Power BI Desktop', url: 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures' },
    { title: 'CALCULATE function', url: 'https://learn.microsoft.com/en-us/dax/calculate-function-dax' },
    { title: 'Tableau level of detail expressions', url: 'https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_overview.htm' },
    { title: 'Tableau order of operations', url: 'https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm' }
  ] },
  case: { docs: [
    { title: 'Capital One: 7 tips to ace your case interview', url: 'https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101' },
    { title: 'Capital One: cracking the business analyst interview', url: 'https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev' }
  ] },
  pay: { docs: [
    { title: 'Capital One 2025 Form 10-K (Global Payment Network)', url: 'https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm' },
    { title: 'Regulation II, 12 CFR Part 235', url: 'https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-235' },
    { title: 'Federal Reserve: about Regulation II', url: 'https://www.federalreserve.gov/paymentsystems/regii-about.htm' }
  ] },
  credit: { docs: [
    { title: 'Freddie Mac loan-level dataset general user guide', url: 'https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf' },
    { title: 'Freddie Mac single-family CRT handbook', url: 'https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf' },
    { title: 'FASB in Focus: credit losses (CECL)', url: 'https://storage.fasb.org/FASB_in_Focus_Credit_Losses_(6-16).pdf' },
    { title: 'FHFA 2027 conforming loan limit', url: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027' }
  ] },
  sales: { docs: [
    { title: 'Trailhead: configure sales forecasting', url: 'https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce' },
    { title: 'Salesforce: stage to forecast category mapping', url: 'https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5' },
    { title: 'Salesforce: report formats', url: 'https://help.salesforce.com/s/articleView?id=analytics.reports_changing_format.htm&type=5' }
  ] },
  ba: { docs: [
    { title: 'The Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html' },
    { title: 'Manifesto for Agile Software Development', url: 'https://agilemanifesto.org/' },
    { title: 'NCUA: interest rate risk supervisory framework', url: 'https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0' }
  ] },
  gov: { docs: [
    { title: 'Fairfax County: hiring process overview', url: 'https://www.fairfaxcounty.gov/hr/hiring-process-overview' },
    { title: 'Fairfax County: job application guidelines and tips', url: 'https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips' },
    { title: 'HHS: de-identification guidance', url: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html' },
    { title: 'Census: instructions for statistical testing of ACS estimates', url: 'https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf' }
  ] },
  hiring: { docs: [
    { title: 'Capital One: what to expect during your interview', url: 'https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101' },
    { title: 'Freddie Mac: understanding the recruitment process', url: 'https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process' },
    { title: 'Cisco: how we hire', url: 'https://careers.cisco.com/global/en/how-we-hire' },
    { title: 'OPM: structured interviews', url: 'https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/' }
  ] },
  behav: { docs: [
    { title: 'Freddie Mac: values and competencies', url: 'https://careers.freddiemac.com/us/en/values-and-competencies' },
    { title: 'Freddie Mac: competency-based interviewing', url: 'https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing' },
    { title: 'Capital One: how we work', url: 'https://www.capitalonecareers.com/how-we-work' }
  ] }
};
