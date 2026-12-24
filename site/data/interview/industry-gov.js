// Industry knowledge guide: public sector. Facts from research_notes/Industry knowledge for interviews/public-sector.md, checked 2026-12-23.
// Two counties, three federal contractors, two nonprofits and one Palantir partner. None of the 9 saved postings names a
// federal or state rule, so the money facts come first and the rules are tagged lower. Dates are written as December 23, 2026.
// The CMMC source gov_hunton has a twin, sec_hunton, in industry-sec.js, so each file stands alone on a subject page.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    gov_ffx: { g: OWN, t: "Fairfax County: FY 2027 Adopted Budget Plan, Overview (PDF), adopted May 5, 2026", u: "https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf" },
    gov_ffx_job: { g: OWN, t: "Fairfax County: Statistical and Data Specialist II posting (26-01265), saved December 17, 2026", u: "https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii" },
    gov_ldnrev: { g: OWN, t: "Loudoun County: FY 2026 Proposed Budget, General Fund Revenue and Trends (PDF), early 2025", u: "https://www.loudoun.gov/DocumentCenter/View/213184/General-Fund-Revenue-and-Trends-PDF" },
    gov_ldn27: { g: OWN, t: "Loudoun County: FY 2027 Adopted Budget (PDF), adopted April 7, 2026", u: "https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document" },
    gov_ldnstory: { g: OWN, t: "Loudoun County: Data Centers, The Loudoun Story, no date shown", u: "https://www.loudoun.gov/6408/Data-Centers-The-Loudoun-Story" },
    gov_ldnpause: { g: OWN, t: "Loudoun County: News Flash on the board's pause of data center and substation applications, November 18, 2026", u: "https://www.loudoun.gov/m/newsflash/Home/Detail/10993" },
    gov_ldn_job: { g: OWN, t: "Loudoun County: Data Analyst posting (Mental Health, Substance Abuse and Developmental Services), opened October 5, 2026", u: "https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst" },
    gov_ldnit_job: { g: OWN, t: "Loudoun County: IT Technician posting (Parks, Recreation and Community Services), opened December 16, 2026, closed December 21, 2026", u: "https://www.governmentjobs.com/careers/loudoun/jobs/5583384/it-technician" },
    gov_leidos: { g: OWN, t: "Leidos: third quarter 2026 results release (Form 8-K, Exhibit 99.1, on SEC EDGAR), November 3, 2026", u: "https://www.sec.gov/Archives/edgar/data/1336920/000133692026000290/ldos100226q3pressreleaseex.htm" },
    gov_leidos10q: { g: OWN, t: "Leidos: Form 10-Q for the quarter ended October 2, 2026, with revenues by contract type in Note 2 (SEC EDGAR), November 3, 2026", u: "https://www.sec.gov/Archives/edgar/data/1336920/000133692026000293/ldos-20261002.htm" },
    gov_leidos_job: { g: OWN, t: "Leidos: Growth Operations Analyst posting, December 16, 2026", u: "https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824" },
    gov_oddball: { g: OWN, t: "Oddball: home page, opened December 23, 2026", u: "https://oddball.io/" },
    gov_oddball_job: { g: OWN, t: "Oddball: Integration Engineer posting (CMS team), updated December 4, 2026", u: "https://job-boards.greenhouse.io/oddball/jobs/8213812003" },
    gov_onebrief: { g: OWN, t: "Onebrief: Media Center, items to November 24, 2026", u: "https://www.onebrief.com/media-center" },
    gov_onebrief_job: { g: OWN, t: "Onebrief: Business Intelligence Analyst posting, December 17, 2026", u: "https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f" },
    gov_rcdz_np: { g: OWN, t: "Recidiviz: The Same Side of the Table, Why Recidiviz is a Nonprofit, July 9, 2026", u: "https://www.recidiviz.org/updates/the-same-side-of-the-table-why-recidiviz-is-a-nonprofit" },
    gov_rcdz26: { g: OWN, t: "Recidiviz: 2026, A Year of Milestones, December 17, 2026", u: "https://www.recidiviz.org/updates/2026-a-year-of-milestones" },
    gov_rcdz_ai: { g: OWN, t: "Recidiviz: Why We Don't Use AI to Classify People in Prisons, November 2, 2026", u: "https://www.recidiviz.org/updates/why-we-dont-use-ai-to-classify-people-in-prisons" },
    gov_rcdz_job: { g: OWN, t: "Recidiviz: Impact Analytics Data Analyst posting, saved December 18, 2026", u: "https://job-boards.greenhouse.io/recidiviz/jobs/4713473006" },
    gov_ethic: { g: OWN, t: "Ethicrithm: home page, opened December 23, 2026", u: "https://www.ethicrithm.com/" },
    gov_ethic_job: { g: OWN, t: "Ethicrithm: Foundry Deployment Strategist posting, December 22, 2026", u: "https://ethicrithm.bamboohr.com/careers/44" },
    gov_af: { g: OWN, t: "American Forests: About Us, opened December 23, 2026", u: "https://www.americanforests.org/about-us/" },
    gov_af990: { g: OWN, t: "American Forests: Form 990 for the year October 1, 2023 to September 30, 2024 (PDF, copy on Candid)", u: "https://docs.candid.org/990/530/530196544/530196544_2024_202531929349300508_990.pdf" },
    gov_af_job: { g: OWN, t: "American Forests: Data Systems Administrator posting, December 21, 2026", u: "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45" },
    gov_crfb26: { g: DATA, t: "Committee for a Responsible Federal Budget: Appropriations Watch, FY 2026, updated June 11, 2026", u: "https://crfb.org/blogs/appropriations-watch-fy-2026" },
    gov_crfb27: { g: DATA, t: "Committee for a Responsible Federal Budget: Appropriations Watch, FY 2027, updated December 14, 2026", u: "https://www.crfb.org/blogs/appropriations-watch-fy-2027" },
    gov_bjs: { g: DATA, t: "Bureau of Justice Statistics: Recidivism of Prisoners Released in 34 States in 2012, a 5-Year Follow-Up, July 29, 2021", u: "https://bjs.ojp.gov/library/publications/recidivism-prisoners-released-34-states-2012-5-year-follow-period-2012-2017" },
    gov_bjs_pp: { g: DATA, t: "Bureau of Justice Statistics: Probation and Parole in the United States, 2024, April 29, 2026", u: "https://bjs.ojp.gov/library/publications/probation-and-parole-united-states-2024" },
    gov_bjs_cc: { g: DATA, t: "Bureau of Justice Statistics: Community corrections (probation and parole), topic page, no date shown", u: "https://bjs.ojp.gov/topics/corrections/community-corrections" },
    gov_va2503: { g: REG, t: "Code of Virginia: section 15.2-2503, the deadline for a county budget", u: "https://law.lis.virginia.gov/vacode/title15.2/chapter25/section15.2-2503/" },
    gov_foia: { g: REG, t: "Code of Virginia: section 2.2-3704, records requests and charges under the Virginia Freedom of Information Act, last amended 2023", u: "https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/" },
    gov_vcdpa: { g: REG, t: "Code of Virginia: section 59.1-576, scope and exemptions of the Consumer Data Protection Act", u: "https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/" },
    gov_eo22: { g: REG, t: "Governor of Virginia: Executive Order 22, data center accountability and AI initiatives (PDF), September 18, 2026", u: "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf" },
    gov_ada: { g: REG, t: "Federal Register (govinfo): extension of compliance dates for the ADA Title II web and mobile accessibility rule, April 20, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm" },
    gov_cr26: { g: REG, t: "FedRAMP: Propelling Change, FedRAMP Launches Consolidated Rules for 2026, June 25, 2026", u: "https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/" },
    gov_phase4: { g: REG, t: "FedRAMP: The latest on FedRAMP 20x Phase 4, no date shown", u: "https://www.fedramp.gov/20x/phase4/" },
    gov_cjis: { g: REG, t: "California Department of Justice: Information Bulletin 2026-ISRS-001 on CJIS Security Policy 6.1 (PDF), July 24, 2026", u: "https://oag.ca.gov/system/files/media/2026-isrs-001.pdf" },
    gov_m2521: { g: REG, t: "OMB: Memorandum M-25-21, Accelerating Federal Use of AI through Innovation, Governance and Public Trust (PDF), April 3, 2025", u: "https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf" },
    gov_far16: { g: REG, t: "Acquisition.gov: Revolutionary FAR Overhaul, Part 16, Types of Contracts, with Executive Order 14402 of April 30, 2026", u: "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16" },
    gov_eo14402: { g: REG, t: "Federal Register: Executive Order 14402, Promoting Efficiency, Accountability, and Performance in Federal Contracting, signed April 30, 2026, published May 5, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-05-05/html/2026-08900.htm" },
    gov_gsa: { g: REG, t: "GSA: GSA Expands OneGov AI Offerings with Discounted, Consumption-Based Access to OpenAI's ChatGPT, September 10, 2026", u: "https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026" },
    gov_bop: { g: REG, t: "Federal Bureau of Prisons: First Step Act, no date shown", u: "https://www.bop.gov/inmates/fsa/" },
    gov_hr1520: { g: REG, t: "Senate Appropriations Committee: section-by-section summary of the continuing resolution through March 19, 2027 (PDF), December 2026", u: "https://www.appropriations.senate.gov/wp-content/uploads/media/doc/further_continuing_appropriations_act_2027_section_by_section.pdf" },
    gov_crs_cr: { g: REG, t: "Congressional Research Service: Continuing Resolutions, Overview of Components and Practices (R46595, copy on EveryCRSReport), March 27, 2025", u: "https://www.everycrsreport.com/files/2025-03-27_R46595_a87c245d29ebbdcae251ab0d5a9708d2748f28fd.html" },
    gov_crs_shut: { g: REG, t: "Congressional Research Service: Government Shutdowns and Executive Branch Operations, Frequently Asked Questions (R47693, PDF copy on EveryCRSReport), January 15, 2026", u: "https://www.everycrsreport.com/files/2026-01-15_R47693_336145b4dd3f1f4523107f43c6c33c13aeaaa294.pdf" },
    gov_crs_dhs: { g: REG, t: "Congressional Research Service: Lapses in DHS Appropriations, History and Plans (R49105, copy on EveryCRSReport), August 7, 2026", u: "https://www.everycrsreport.com/reports/R49105.html" },
    gov_crs_cmmc: { g: REG, t: "Congressional Research Service: CMMC Assessment Grants for Small Businesses, FY2027 NDAA Proposals (Insight IN12766, copy on EveryCRSReport), December 18, 2026", u: "https://www.everycrsreport.com/reports/IN12766.html" },
    gov_fdrclass: { g: REG, t: "FedRAMP: Marketplace designations, the certification classes A to D, no date shown", u: "https://www.fedramp.gov/brand/fedramp-marketplace/marketplace-designations/" },
    gov_vawa: { g: REG, t: "34 U.S.C. 12291(b)(2): the confidentiality rule for Violence Against Women Act grantees (Cornell Legal Information Institute)", u: "https://www.law.cornell.edu/uscode/text/34/12291" },
    gov_hunton: { g: PRESS, t: "Hunton Andrews Kurth: CMMC Phase 2 Remains Paused, What's Next, November 10, 2026", u: "https://www.hunton.com/government-contracts-intelligence-briefing/cmmc-phase-2-remains-paused-whats-next" },
    gov_fox5: { g: PRESS, t: "FOX 5 DC: DOGE's official July 4 expiration date leaves a lasting legacy, July 5, 2026", u: "https://www.fox5dc.com/news/doge-july-4-expiration" },
    gov_onebrief_d: { g: PRESS, t: "SiliconANGLE: report on Onebrief's $200 million Series D and its purchase of Battle Road Digital, January 13, 2026", u: "https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital" }
  });

  G.ideas.push(
    { same: "industry#gov-new", imp: "more", t: "Public sector: money follows two calendars, July 1 and October 1", d: "Virginia counties budget from July 1, the federal government from October 1. After a 43-day shutdown of the whole government (October 1 to November 12, 2025) and a 76-day one at Homeland Security (February 14 to April 30, 2026), the longest on record, most federal agencies now run on a continuing resolution through March 19, 2027. A continuing resolution keeps last year's level and usually blocks new programs, so new awards wait. [[gov_ffx gov_crfb26 gov_crfb27 gov_hr1520 gov_crs_cr]]" },
    { same: "industry#gov-money", imp: "more", t: "Public sector: Northern Virginia's counties are under budget pressure", d: "Northern Virginia lost 12,400 federal jobs from December 2024 to December 2025. Fairfax gets 64.6% of its General Fund revenue from real estate taxes and cut 105 positions in its FY2027 budget. Loudoun leans on data center taxes, $879.1 million of computer equipment tax alone in its FY2027 budget and about $1.3 billion with their real property tax, and paused votes on new data centers on November 17, 2026. [[gov_ffx gov_ldn27 gov_ldnpause]]" },
    { same: "industry#gov-rules", imp: "less", t: "Public sector: rule deadlines that touch data work", d: "Fairfax and Loudoun must make web pages, dashboards and PDFs meet WCAG 2.1 AA by April 26, 2027. FedRAMP's consolidated rules become mandatory on January 1, 2027, the CMMC requirement for third-party assessments has been paused since July 13, 2026, and federal agencies must apply minimum safeguards to high-impact AI. No saved posting names any of these rules, so know each in one sentence. [[gov_ada gov_cr26 gov_hunton gov_crs_cmmc gov_m2521 count]]" }
  );

  G.topics.push(
    {
      id: "gov-money",
      group: "gov",
      imp: "more",
      title: "Public sector money: taxes, budgets and contracts",
      terms: ["fiscal-year", "continuing-resolution", "public-grant", "outcome-measure", "book-to-bill", "idiq", "arr"],
      see: "revops#t-govpipe revops#t-feddata bi#t-saas",
      what: "Counties live on local property taxes and a **fiscal year** that starts July 1. Federal contractors live on contracts paid from yearly spending laws, on a year that starts October 1. Nonprofits mix agency contracts, grants and donations.",
      why: "More important: the money calendar and the county budget facts touch all 8 employers. The postings name money and proof, not rules: outcomes in 5 of the 9, Power BI in 4, grants in 2. [[count]]",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["Real estate tax share", "Real estate tax / General Fund revenue", "Fairfax: 64.6%, FY2027 [[gov_ffx]]"],
          ["Data center tax share", "Data center taxes / General Fund revenue. Name the base", "Loudoun, FY2027 adopted: $879.1 million of $3.22 billion (27.3%) from computer equipment tax alone; about $1.3 billion (40%) with data centers' real property tax [[gov_ldn27]]"],
          ["Backlog and funded backlog", "Work won but not yet done, with options and some expected orders. Funded: the customer has committed money to it", "Leidos: $49.6 billion, $11.1 billion funded, November 3, 2026 [[gov_leidos]]"],
          ["Book-to-bill", "Net bookings / revenue in the same period. Above 1.0, backlog grows", "Leidos, Q3 2026: $5.5 billion / $4.63 billion = 1.2 [[gov_leidos]]"],
          ["Revenue by contract type", "Revenue from one contract type / all revenue. Under fixed price the contractor carries any overrun", "Leidos, nine months to October 2, 2026: 45% cost-reimbursement or incentive fee, 40% firm fixed price, 14% time and materials [[gov_leidos10q]]"]
        ]
      },
      more: [
        "**How data, AI and support work here.** Data work is proof for funders, such as Fairfax's grant metrics [[gov_ffx_job]]. Support runs on tickets; Loudoun's parks IT posting asks for ServiceNow [[gov_ldnit_job]]. AI drafts with a person checking: Recidiviz has staff approve every AI draft, and never uses AI to classify people. [[gov_rcdz_ai]]",
        "**Two budget calendars.** Fairfax's County Executive proposed the FY2027 budget on February 17, 2026; the board held hearings April 14 to 16, marked it up April 28 and adopted it May 5, and the year began July 1. Loudoun proposed its budget on February 11 and adopted it on April 7, 2026. [[gov_ffx gov_ldn27]] Congress funds most agencies through 12 yearly appropriations acts, due by October 1. When they are late, a continuing resolution keeps money flowing for a set time, usually at a rate based on last year's funding, and bars new activities that last year's laws did not fund. [[gov_crs_cr]]",
        "**What a shutdown does to contract work.** An agency generally cannot sign new awards, exercise options or add money to incrementally funded cost-reimbursement contracts, except for work such as protecting life and property. Work already paid for can go on, but furloughed staff may not accept deliveries, invoices can be paid late, and government sites may close. The 2019 back pay law covers federal employees, not contractors, so contractors may move staff to other work, put them on unpaid leave or let them go. [[gov_crs_shut]]",
        "**The outcome measures they report.** Fairfax lines up its Key County Metrics under 10 Community Outcome Areas and has dashboards for 8 of them; Empowerment and Support for Residents Facing Vulnerability is not yet among the 8. Its budget also says caseloads keep rising in Family Services, including for victims of domestic and sexual violence. [[gov_ffx]] Loudoun's analyst posting names outcomes measurement and quality improvement projects. [[gov_ldn_job]] Recidiviz counts people whose release, early discharge or lower supervision level its tools helped bring about, more than 350,000 since its founding, and more than 1.2 million hours of staff time saved. [[gov_rcdz26]] American Forests is building an Impact Hub to show funders what their money did. [[gov_af_job]]",
        {
          title: "One sentence for each employer",
          head: ["Employer", "What it sells", "A sentence for your answer"],
          rows: [
            ["Fairfax County", "Services for 1.2 million residents, paid mostly by real estate taxes [[gov_ffx]]", "\"Your FY2027 budget cut 105 positions, so programs must prove their impact to grant funders.\" [[gov_ffx_job]]"],
            ["Loudoun County", "Services paid mostly by property taxes, much from data centers [[gov_ldn27 gov_ldnstory]]", "\"With so much of your tax base in data centers, and new ones paused, programs like behavioral health must show which services work.\" [[gov_ldnpause gov_ldn_job]]"],
            ["Recidiviz", "Software for corrections agencies; agency revenue plus philanthropy [[gov_rcdz_np]]", "\"You added the Bureau of Prisons and New York City's jails in 2026, and measuring impact well keeps both kinds of funders.\" [[gov_rcdz26]]"],
            ["Oddball", "Federal digital services, from the platform under VA.gov to CMS work [[gov_oddball]]", "\"This team replaces legacy Medicare claims processing, work that agencies keep funding.\" [[gov_oddball_job]]"],
            ["Onebrief", "Planning software for military staffs; venture-backed [[gov_onebrief]]", "\"After a $200 million Series D and an Army contract for Next Generation Command and Control in 2026, your numbers look like a SaaS company's, with a defense customer.\" [[gov_onebrief_d gov_onebrief]]"],
            ["Leidos", "Federal contract work; about 50,000 people [[gov_leidos]]", "\"Your Homeland sector lived through the DHS lapse of February to April 2026, and you still hold $49.6 billion of backlog.\" [[gov_crfb26 gov_leidos]]"],
            ["Ethicrithm", "Palantir Foundry and AIP delivery for commercial clients [[gov_ethic]]", "\"A deployment counts only when it moves the client's own numbers.\""],
            ["American Forests", "Conservation, paid for by gifts and grants; government grants were about 30% of its $26.3 million revenue in the year to September 30, 2024 [[gov_af gov_af990]]", "\"Your Impact Hub shows funders what their money did, so the systems behind it must agree.\" [[gov_af_job]]"]
          ]
        }
      ],
      breaks: [
        "Using the federal fiscal year for a county. Fairfax and Loudoun budget from July 1.",
        "Treating backlog as revenue. It becomes revenue only as the work is delivered.",
        "Treating a nonprofit as if it only asks for money. Recidiviz earns revenue from agency partners. [[gov_rcdz_np]]"
      ],
      checks: [
        "Read the employer's newest budget, quarterly release or yearly update, and note one number with its date.",
        "Ask which fiscal year and which funders the team reports to."
      ],
      next: [
        { q: "\"Why does book-to-bill matter if revenue grew?\"", a: "Revenue shows this year; book-to-bill shows the years after. Then ask how much of the backlog is funded." },
        { q: "\"What does a grant change in your data work?\"", a: "The funder sets the measures and dates. Agree on definitions first, and count the same way every quarter." }
      ],
      q: "\"What do you know about our industry?\" (a county government such as Fairfax or Loudoun)",
      a: "Counties like yours run on a July 1 fiscal year, and most of the money is local. In Fairfax, real estate taxes are about 65 percent of General Fund revenue, so the budget follows home values, and the board adopts it each spring. In Loudoun, data centers pay about 40 percent of General Fund revenue, and the board has paused new data center votes while it writes standards for where and how they are built. The last two years were hard on this region. The 43-day federal shutdown in 2025 and about 12,400 lost federal jobs in Northern Virginia slowed the local economy, and federal changes to SNAP and Medicaid add work for human services staff. So budgets are careful, and every program has to show results. That is where data work matters: clear performance measures, grant reports that hold up, dashboards that meet the new accessibility rule, and records requests answered on time. I want to help you show what each dollar achieves.",
      short: "Counties like yours run on a July 1 fiscal year, and most of the money is local: in FY2027, real estate taxes are about 65 percent of Fairfax's General Fund revenue, and data centers pay about 40 percent of Loudoun's. Budgets are careful after 2025's 43-day federal shutdown and about 12,400 lost federal jobs in Northern Virginia. So every program must show results, which is where clear measures, solid grant reports and accessible dashboards help.",
      points: ["**Fiscal year.** The county's year starts July 1, and the board adopts the budget each spring.", "**Local money.** In FY2027, real estate taxes are about 65 percent of General Fund revenue in Fairfax; data centers pay about 40 percent in Loudoun.", "**Regional pressure.** In 2025, the 43-day shutdown and about 12,400 lost federal jobs slowed the local economy.", "**Results matter.** Careful budgets mean every program has to show what it achieves.", "**Where data helps.** Clear measures, grant reports that hold up, accessible dashboards and records requests on time."],
      basis: "sample",
      s: "gov_ffx gov_ldn27 gov_ldnpause gov_crfb26 gov_ada gov_foia",
      deep: [
        "Virginia law requires a county board to approve its budget and set its tax rate no later than the day the fiscal year begins. [[gov_va2503]]",
        "Fairfax lowered its real estate rate from $1.1225 to $1.12 per $100 of assessed value for FY2027. One cent of the rate raises about $35.15 million. [[gov_ffx]]",
        "Loudoun's real property tax was 74% of its local tax revenue in FY2013 and 51.5% in FY2022. County staff want it near 60%, so that one industry does not carry the budget. [[gov_ldnrev]]",
        "Loudoun's data analyst works in quality assurance for behavioral health services and should know electronic health record systems. [[gov_ldn_job]]",
        "Onebrief's posting asks for ARR, retention, unit economics and pricing analysis. Its own numbers are not public. [[gov_onebrief_job]]",
        "Leidos reports four business lines: Intelligence and Digital, Health, Homeland, and Defense. [[gov_leidos]]",
        "Loudoun's 27.3% is the FY2027 General Fund share of the computer equipment tax alone. Add the $417.7 million of real property tax on data centers and it is about $1.3 billion, or 40%; a share of the total budget or of local taxes comes out different. [[gov_ldn27]]",
        "Loudoun keeps a Revenue Stabilization Fund for shortfalls in data center taxes, with a target of 10% of the real and business personal property tax that data centers pay. (Less important) [[gov_ldn27]]",
        "Revenue per employee at Leidos is about $362,000: the $18.1 billion midpoint of its 2026 revenue guidance divided by about 50,000 people. (Less important) [[gov_leidos]]"
      ]
    },
    {
      id: "gov-rules",
      group: "gov",
      imp: "less",
      title: "Public sector rules: checks, records, access and security",
      terms: ["foia", "fedramp", "cmmc", "public-grant", "contrast-ratio", "small-cell"],
      see: "hire#t-auth design#t-security",
      what: "No saved posting names a federal or state rule; they name duties, such as Fairfax's \"local, state, and federal reporting and grant requirements\" [[gov_ffx_job]]. The rules that change daily work are few: web accessibility and public records at the counties, security programs for cloud and defense sellers, and limits on AI that decides about people.",
      why: "Less important: 0 of the 9 postings name FedRAMP, CMMC, CJIS, NIST, Section 508, WCAG, FOIA, HIPAA or the Privacy Act, and across all 170 saved postings FedRAMP and FOIA appear once each. [[count]]",
      table: {
        head: ["Rule", "What it is, as of December 2026", "What it means for you"],
        rows: [
          ["ADA Title II web rule (More important for the counties)", "County web pages, apps, dashboards and PDFs must meet WCAG 2.1 AA, an accessibility standard, by April 26, 2027 [[gov_ada]]", "Alt text, contrast, keyboard use, a table behind each chart"],
          ["Virginia Freedom of Information Act (More important for the counties)", "Records requests: an answer in 5 working days, or 7 more with a reason, at actual cost [[gov_foia]]", "You may pull the data, on that clock"],
          ["VAWA confidentiality (More important for Fairfax)", "Programs paid by Violence Against Women Act grants may not release a victim's personally identifying information, even encrypted or hashed, without informed, written, time-limited consent. Data in the aggregate, with nothing that identifies anyone, may be shared for reports [[gov_vawa]]", "In a domestic violence division, ask which grants pay for it, report in counts, and check before any record leaves it"],
          ["FedRAMP", "The federal security check of a cloud service, now called a certification; each agency still grants its own authority to operate. Its new rules become mandatory January 1, 2027 [[gov_cr26 gov_fdrclass]]", "Cloud sellers such as Onebrief"],
          ["CMMC 2.0", "The Pentagon's check on how contractors protect sensitive unclassified data. Phase 2, which would have required third-party assessments in new contracts, was suspended July 13, 2026; the review of the program was still unpublished on December 18, 2026 [[gov_hunton gov_crs_cmmc]]", "Leidos and Onebrief bids; self-assessments still apply"],
          ["OMB memo M-25-21", "Federal agencies must apply minimum safeguards to high-impact AI: AI whose output is a principal basis for decisions about rights or safety [[gov_m2521]]", "Drafting with a person checking is the easy case"],
          ["First Step Act (More important for Recidiviz)", "A 2018 federal law that had the Bureau of Prisons build a risk and needs tool, PATTERN, and lets people in federal prison earn time credits toward release [[gov_bop gov_rcdz26]]", "Recidiviz will support the Bureau's time credit calculations; the Bureau, its first federal partner, holds more than 150,000 people [[gov_rcdz26]]"]
        ]
      },
      more: [
        {
          title: "Clearance and citizenship, as the postings state them",
          items: [
            "**Read the clearance and citizenship lines first.** A job that needs a clearance is open only to people who can get one, so those lines settle fit before any industry answer does.",
            "**Leidos:** \"Clearance: None\". **Onebrief:** not required, eligibility preferred. If asked, answer plainly and briefly, then ask about the work, for example: \"[One sentence: whether you hold a clearance, could get one, or cannot.] Will this role need one later on?\" [[gov_leidos_job gov_onebrief_job]]",
            "**Oddball:** \"certain roles may\" need citizenship and a federal background investigation. [[gov_oddball_job]]",
            "**Recidiviz:** no visa sponsorship. **Ethicrithm:** Canada travel \"without the need for Visas\". [[gov_rcdz_job gov_ethic_job]]",
            "The counties' background checks are in \"County IT jobs: the panel and the checks\"."
          ]
        }
      ],
      breaks: [
        "Leading with FedRAMP or CMMC at a county, where accessibility, records and privacy touch the work.",
        "Saying that Virginia's consumer privacy law covers the county. It exempts counties, state agencies and nonprofits. [[gov_vcdpa]]",
        "Assuming that HIPAA covers every county data set; a domestic violence program may follow other confidentiality rules, such as VAWA's. [[gov_vawa]]"
      ],
      checks: [
        "Open one of the team's public dashboards and check alt text, contrast, keyboard use and the tables.",
        "At a contractor, ask early which contract the role is on and how long it runs."
      ],
      next: [
        { q: "\"What would you do with a public records request for raw case data?\"", a: "Note the 5-working-day clock, ask the records officer what may be withheld, and send the rest. [[gov_foia]]" },
        { q: "\"Can we use AI on case notes?\"", a: "For drafting, with a person approving every draft, as Recidiviz does; not for decisions about people. [[gov_rcdz_ai]]" }
      ],
      q: "\"Our dashboards are public. What does the new accessibility rule mean for your work?\"",
      a: "It means every public report I build has to work for people with disabilities, and there's a date on it now. The Justice Department's rule says that county web content, apps and documents must meet WCAG 2.1 Level AA. For a county the size of Fairfax or Loudoun, the deadline moved to April 26, 2027. For a Power BI dashboard, that means a text alternative for each chart, colors with enough contrast, a page that works with only a keyboard, and a table behind each chart, so that a screen reader can read the numbers. Grant reports in PDF need the same care. The Justice Department also said that AI tools can't yet fix inaccessible content reliably at scale, so I'd build it in from the start rather than repair it later. And the duty to serve residents with disabilities already applies today, before the deadline.",
      short: "Every public report I build has to work for people with disabilities, by a set date: April 26, 2027 for a county the size of Fairfax or Loudoun. The standard is WCAG 2.1 Level AA. For a Power BI dashboard, that means a text alternative for each chart, enough contrast, keyboard use and a table behind each chart. And I'd build it in from the start, not repair it later.",
      points: ["**The rule.** County web pages, apps and documents must meet WCAG 2.1 Level AA.", "**The date.** April 26, 2027 for counties the size of Fairfax or Loudoun, but the duty to serve residents with disabilities already applies today.", "**In a dashboard.** A text alternative for each chart, enough contrast, keyboard use and a table behind each chart.", "**PDF reports.** Grant reports need the same care.", "**Build it in.** The Justice Department said AI tools can't yet fix inaccessible content reliably at scale, so design for access from the start."],
      basis: "know",
      s: "gov_ada",
      deep: [
        "The ADA deadline moved on April 20, 2026: from April 24, 2026 to April 26, 2027 for governments of 50,000 people or more, and to April 26, 2028 for smaller ones. The standard did not change. [[gov_ada]]",
        "**FBI CJIS Security Policy (Less important).** The security rules for criminal justice information, such as criminal histories, for anyone who handles it. Version 6.1 took effect June 26, 2026, with corrections to the rewritten policy, such as encryption of that data at alternate work sites. Keep such data only in systems the agency has approved. [[gov_cjis]]",
        "FedRAMP's 20x path collects security evidence automatically, like a data pipeline, which is a bridge from data engineering. [[gov_cr26]]",
        "M-25-21 set April 3, 2026 as the date for those AI safeguards, a year after the memo, and agencies must keep a yearly inventory of their AI use cases. [[gov_m2521]]",
        "**Probation and parole (Less important).** Probation is supervision in the community that a court orders, usually instead of prison; parole is supervised release from prison for the rest of a sentence. [[gov_bjs_cc]] At the end of 2024, about 3.68 million adults were on probation or parole in the US, 3.03 million of them on probation. [[gov_bjs_pp]]"
      ]
    },
    {
      id: "gov-new",
      group: "gov",
      imp: "less",
      title: "Public sector in 2025 and 2026: shutdowns, cuts, new rules",
      terms: ["continuing-resolution", "fiscal-year", "firm-fixed-price", "cost-reimbursable", "time-and-materials"],
      see: "revops#t-govpipe",
      what: "In 2025 the federal government shrank and stopped for 43 days. In 2026 it lapsed again for the Department of Homeland Security (DHS) and moved to stopgap funding for fiscal 2027. Northern Virginia lost federal jobs, Fairfax cut positions, and Loudoun paused data center votes.",
      why: "Less important: most of these dates matter to one or two employers. The shutdowns and the continuing resolution matter to almost all of them. [[count]]",
      table: {
        head: ["Date", "What happened", "Who it touches"],
        rows: [
          ["October 1 to November 12, 2025", "A shutdown of the whole government, 43 days [[gov_crfb26]]", "Every employer here (More important)"],
          ["December 2024 to December 2025", "Northern Virginia lost 12,400 federal jobs (13.1%); more than 260,000 federal employees left in 2025 [[gov_ffx gov_fox5]]", "Both counties and the contractors (More important)"],
          ["February 14 to April 30, 2026", "A DHS shutdown of 76 days, the longest on record, over funding for immigration enforcement and the border; for the Border Patrol and ICE it lasted 116 days, to June 10 [[gov_crfb26 gov_crs_dhs]]", "Leidos's Homeland sector [[gov_leidos_job]]"],
          ["April 30, 2026", "Executive Order 14402: a contract that is not fixed price needs agency head approval at $10 million or more; at DoD the limit is $100 million, at NASA $35 million and at Homeland Security $25 million [[gov_far16 gov_eo14402]]", "Leidos's bids"],
          ["May 5, 2026", "Fairfax adopts FY2027 with 105 fewer positions [[gov_ffx]]", "Fairfax (More important)"],
          ["October 1, 2026", "SNAP administrative costs shift to states and localities under H.R. 1; with Medicaid renewals every six months, Fairfax expects more work [[gov_ffx]]", "Fairfax human services"],
          ["November 17, 2026", "Loudoun pauses votes on data center and substation applications for up to 12 months, which could affect 33 of them [[gov_ldnpause]]", "Loudoun (More important)"],
          ["December 12, 2026", "A continuing resolution, H.R. 1520, funds most agencies through March 19, 2027 [[gov_crfb27 gov_hr1520]]", "Every federal seller (More important)"]
        ]
      },
      more: [
        {
          title: "Coming up",
          items: [
            "January 1, 2027: FedRAMP's consolidated rules become mandatory. [[gov_cr26]]",
            "March 19, 2027: the continuing resolution ends. [[gov_crfb27]]",
            "April 26, 2027: the ADA web deadline for Fairfax and Loudoun. [[gov_ada]]",
            "June 11, 2027: FedRAMP stops taking new applications on its older Rev5 path. [[gov_cr26]]",
            "Summer 2027: Loudoun expects to adopt its data center standards, which ends the pause. [[gov_ldnpause]]"
          ]
        }
      ],
      breaks: [
        "Saying that the government is \"funded for the year\". Most agencies run on a continuing resolution. [[gov_crfb27]]",
        "Blaming a slow pipeline on weak bids alone. Shutdowns and stopgap funding delayed awards, however good the bids were.",
        "Telling the story of the Department of Government Efficiency (DOGE) as politics. Say what it changed: fewer federal staff, tighter budgets."
      ],
      checks: [
        "The day before the interview, check the newest state of federal funding.",
        "For Loudoun, read the newest board news on data centers; for Leidos, its newest quarterly release."
      ],
      next: [
        { q: "\"What do you see coming next?\"", a: "The continuing resolution ends March 19, 2027, the counties' accessibility deadline is April 26, 2027, and Loudoun expects its data center standards in summer 2027. [[gov_crfb27 gov_ada gov_ldnpause]]" },
        { q: "\"How did DOGE change this market?\"", a: "It closed in November 2025, but more than 260,000 federal employees left in 2025, and buyers now default to fixed price. [[gov_fox5 gov_far16]]" }
      ],
      q: "\"What changed in our industry this year?\" (a company or nonprofit that sells to government)",
      a: "Selling to government means the money arrives on the customer's calendar. Federal agencies start their year on October 1, and right now most of them run on a continuing resolution through March 19, 2027, after a 43-day shutdown of the whole government in 2025 and a 76-day one at Homeland Security in 2026, the longest on record. That slows new awards, so companies watch bookings, backlog and book-to-bill closely; Leidos reported a book-to-bill of 1.2 last quarter. The buyers changed too. More than 260,000 federal employees left in 2025, the rewrite of the federal buying rules makes fixed price the default, and GSA's OneGov deals give agencies one low price for AI tools. Security is the price of entry: FedRAMP's consolidated rules become mandatory in January, and defense work adds CMMC, though its third-party assessments are paused. Virginia counties budget on a July 1 year and often pay nonprofits through contracts and grants. What wins now is proof: measured outcomes, clean data, and software that people actually use.",
      short: "The money slowed down: after a 43-day shutdown in 2025 and a 76-day one at Homeland Security in 2026, most federal agencies run on a stopgap, a continuing resolution, through March 19, 2027, and that slows new awards. The buyers changed too: fewer federal staff, and fixed price is the default. Security is the price of entry, with FedRAMP's new rules mandatory in January 2027. What wins now is proof: measured outcomes and software that people use.",
      points: ["**Stopgap money.** Most agencies run on a continuing resolution through March 19, 2027, which slows new awards.", "**Numbers to watch.** Bookings, backlog and book-to-bill, which was 1.2 at Leidos in Q3 2026.", "**The buyers.** More than 260,000 federal employees left in 2025, and fixed price is now the default.", "**Security.** FedRAMP's consolidated rules become mandatory in January 2027, and CMMC's third-party assessments are paused.", "**Proof wins.** Measured outcomes, clean data, and software that people actually use."],
      basis: "sample",
      s: "gov_crfb26 gov_crs_dhs gov_crfb27 gov_leidos gov_fox5 gov_far16 gov_gsa gov_cr26 gov_hunton gov_ffx",
      deep: [
        "The Fairfax budget gives 12,400 lost federal jobs (13.1%) in one place and 13,300 (13.9%) in an earlier section, from older data. Use 12,400, and say that it comes from the adopted FY2027 budget. [[gov_ffx]]",
        "Fairfax's FY2027 budget: $5.97 billion of General Fund spending, positions down 105 to 13,755, and more money in reserve for lost federal funding, which it says it can no longer replace with county money. [[gov_ffx]]",
        "A short partial shutdown ran from January 31 to February 3, 2026, until H.R. 7148 funded Defense, Labor-HHS-Education and other bills. [[gov_crfb26]]",
        "**OneGov.** GSA's OneGov deals give every agency one price for AI and software. GSA says its AI deals reached about 3.5 million federal employees and $1.4 billion of its $1.68 billion in savings. On September 10, 2026 it announced a 27-month OpenAI offer, starting October 1, 2026, that state, local and tribal governments can use too. [[gov_gsa]]",
        "Virginia's Executive Order 22 of September 18, 2026 sets a Data Center Accountability Framework and creates an AI Task Force. It binds state agencies, not counties, but it touches Loudoun's largest taxpayers. [[gov_eo22]]",
        "Leidos on November 3, 2026: Q3 revenue of $4.63 billion, up 4%, or 0.6% without acquisitions such as ENTRUST Solutions, bought March 27, 2026. It lowered its 2026 revenue guidance to $18.0 to $18.2 billion after moving its Security Enterprise Solutions and Industrial Automation businesses into a joint venture with Altaris on October 5, and raised its earnings guidance. [[gov_leidos]]",
        "Onebrief's 2026 headlines: the $200 million Series D at a $2.15 billion valuation and the purchase of Battle Road Digital, announced January 13 (Onebrief's own copy is dated January 23), authorizations up to Top Secret for AtomEngine (July 8), and an Army contract for the Next Generation Command and Control application ecosystem (October 19). [[gov_onebrief gov_onebrief_d]]",
        "Onebrief lists a FedRAMP \"Class D (High)\" certification through Second Front Systems on July 23, 2026. Class D is FedRAMP's new name for the High level; the Class D pilot that starts in January 2027 is for the faster 20x path. [[gov_onebrief gov_fdrclass gov_phase4]]",
        "Recidiviz in 2026: under Colorado's updated earned time policy, which Recidiviz supports with a course catalog in its app, more than 16,000 people's release dates moved earlier; seven state agencies launched its tool that drafts case notes; and it grew past 100 staff with a new forward-deployed engineering team. [[gov_rcdz26]]"
      ]
    }
  );

  G.practice.push(
    { same: "industry#gov-new", level: "easy", imp: "more", q: "Public sector: A federal customer says that new work must wait until spring. Why spring?",
      a: "Most agencies run on a continuing resolution, H.R. 1520, signed December 12, 2026, which funds them at about last year's level through March 19, 2027. New programs usually wait for full-year bills. [[gov_crfb27 gov_hr1520 gov_crs_cr]]" },
    { at: "ind-gov", level: "easy", imp: "more", q: "Public sector: A Fairfax grant report covers \"FY2027\". Which months is that, and why might a federal funder count differently?",
      a: "July 1, 2026 to June 30, 2027. The federal FY2027 began on October 1, 2026, so the two years overlap but don't match. Say which year each number uses. [[gov_ffx gov_crfb27]]" },
    { at: "ind-gov", level: "medium", imp: "more", q: "Public sector: Leidos booked $5.5 billion on $4.63 billion of revenue in Q3 2026. What is the book-to-bill, and what do you ask next?",
      a: "5.5 / 4.63 = 1.19, about 1.2. It signed more work than it delivered, so backlog grew. Next, ask how much of the new work is funded, and whether any award is under protest. [[gov_leidos]]" },
    { at: "ind-gov", level: "medium", imp: "more", q: "Public sector: In Fairfax, one cent of the real estate rate raises about $35.15 million. A supervisor proposes a cut of 2 cents. How much revenue is that?",
      a: "2 x $35.15 million = about $70.3 million a year, before any change in home values. FY2027 General Fund spending is $5.97 billion, so that is about 1.2% of it. [[gov_ffx]]" },
    { at: "ind-gov", level: "medium", imp: "more", q: "Public sector: Loudoun's FY2027 adopted budget shows $879.1 million of data center computer equipment tax in a $3.218 billion General Fund. What share is that, and how do you say it?",
      a: "879.1 / 3,218 = 27.3%. Say the base and what it leaves out: this is the General Fund and the computer equipment tax alone. Add the $417.7 million of real property tax on data centers and it is about 40%, so a share on another base will differ. [[gov_ldn27]]" },
    { at: "ind-gov", level: "medium", imp: "less", q: "Public sector: A resident asks the county for a spreadsheet under Virginia's Freedom of Information Act on a Monday. What is your clock, and what are the options?",
      a: "5 working days, so by the next Monday if there is no holiday. Send it, withhold parts and cite the code section, say that it doesn't exist, or take 7 more working days with a stated reason. The county may charge its actual cost, must offer a cost estimate, and may ask for a deposit above $200. [[gov_foia]]" },
    { at: "ind-gov", level: "hard", imp: "less", q: "Public sector: How would you define recidivism for an impact study at Recidiviz?",
      a: "Fix three choices before you count: the event (rearrest, reconviction, or return to prison, which can be for a new crime or a violation), the window (1, 3 or 5 years) and the starting group (such as everyone released in one year). In the Bureau of Justice Statistics study of people released in 34 states in 2012, 62% were arrested within 3 years and 71% within 5, and 46% returned to prison within 5. [[gov_bjs]]" },
    { same: "industry#gov-rules", level: "hard", imp: "more", q: "Public sector: A county wants AI to draft case notes and to flag which clients need help first. Which part is safe, and where do you stop?",
      a: "Drafting is the safe part, if a person approves every draft and you review the outputs closely at first; Recidiviz reviewed every output by hand early on. Ranking clients is where to stop: Recidiviz never uses AI to classify people, and for federal agencies M-25-21 calls AI that is a principal basis for decisions about people's rights high-impact. [[gov_rcdz_ai gov_m2521]]" }
  );
})();
