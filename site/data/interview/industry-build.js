// Industry knowledge guide: construction and engineering. Facts from research/41-industry-knowledge-2026-12-23.md, checked 2026-12-23.
// The site already teaches the mechanics (earned value, float, P6, change orders, delays, data center builds) in the study
// guide subjects named in the texts. This part adds what those subjects leave out: contract types, margins, backlog,
// safety rates, the standards behind the methods, and the market of 2025 and 2026.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    build_census: { g: REG, t: "US Census Bureau: Value of private construction put in place, seasonally adjusted annual rate (October 2026 data), released 2026-12-01", u: "https://www.census.gov/construction/c30/pdf/privsa.pdf" },
    build_census_all: { g: REG, t: "US Census Bureau: Construction spending, current release, 2026-12-01", u: "https://www.census.gov/construction/c30/current/index.html" },
    build_bls_rates: { g: REG, t: "US Bureau of Labor Statistics: Incidence rates of nonfatal occupational injuries and illnesses by industry and case type, 2024 data", u: "https://www.bls.gov/web/osh/table-1-industry-rates-national.htm" },
    build_bls_calc: { g: REG, t: "US Bureau of Labor Statistics: How to compute nonfatal incidence rates, undated", u: "https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm" },
    build_bls_elec: { g: REG, t: "US Bureau of Labor Statistics: Occupational Outlook Handbook, Electricians, modified 2026-11-30", u: "https://www.bls.gov/ooh/construction-and-extraction/electricians.htm" },
    build_scotus: { g: REG, t: "Supreme Court of the United States: Learning Resources, Inc. v. Trump, No. 24-1287, decided 2026-02-20", u: "https://www.supremecourt.gov/opinions/slipopinion/25" },
    build_loudoun: { g: REG, t: "Loudoun County: Data center standards and locations, undated", u: "https://www.loudoun.gov/datacenterstandards" },
    build_dg: { g: REG, t: "Court of Appeals of Virginia: opinion on the Prince William Digital Gateway rezonings, 2026-03-31", u: "https://www.vacourts.gov/opinions/opncavwp/1584254.pdf" },
    build_scva: { g: REG, t: "Supreme Court of Virginia: Retail Energy Advancement League v. State Corporation Commission, No. 260277, 2026-12-23", u: "https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf" },
    build_va_gov: { g: REG, t: "Office of the Governor of Virginia: M.C. Dean expansion in Caroline County, 2026-10-13", u: "https://www.governor.virginia.gov/newsroom/news-releases/2026/october-releases/name-1124740-en.html" },
    build_noaa: { g: REG, t: "NOAA: FY2027 Congressional Justification, April 2026", u: "https://noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf" },
    build_far36: { g: REG, t: "Acquisition.gov: FAR Overhaul, Part 36, construction and architect-engineer contracts, updated 2026-07-28", u: "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36" },
    build_omb: { g: REG, t: "The White House, Office of Management and Budget: formal publication of the FAR overhaul's regulatory changes, 2026-06-25", u: "https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/" },
    build_dfars: { g: REG, t: "Acquisition.gov: DFARS Part 234, section 234.201 on earned value management systems, change effective 2026-05-07", u: "https://www.acquisition.gov/dfars/part-234-major-system-acquisition" },
    build_evdev: { g: REG, t: "Defense Department: class deviation 2026-O0011, DFARS Part 234 with the new earned value limits, in effect 2026-02-01 (PDF)", u: "https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-34.pdf" },
    build_evdev2: { g: REG, t: "Defense Department: class deviation 2026-O0011, Revision 1, August 2026 (PDF)", u: "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-234/2026-O0011_Rev1_TAB_A_Deviation_Memo.pdf" },
    build_cbp_metals: { g: REG, t: "US Customs and Border Protection: message 68855869 with the lists for the steel, aluminum and copper duties, 2026-06-05", u: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d" },
    build_dol: { g: REG, t: "US Department of Labor, Wage and Hour Division: Davis-Bacon and Related Acts, undated", u: "https://www.dol.gov/agencies/whd/government-contracts/construction" },
    build_epa: { g: REG, t: "US EPA: Build America, Buy America Act overview, updated 2026-06-04", u: "https://www.epa.gov/baba/build-america-buy-america-baba-act-overview" },
    build_heat_agenda: { g: REG, t: "Reginfo.gov: RIN 1218-AD39, the OSHA heat rule in the regulatory agenda labeled 2026", u: "https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1218-AD39" },
    build_aace: { g: REG, t: "AACE International: list of current recommended practices, live list", u: "https://www.pathlms.com/aace/courses/2928" },
    build_holder_dc: { g: OWN, t: "Holder Construction: Data and Telecom, undated", u: "https://www.holderconstruction.com/data-telecom" },
    build_holder_pce: { g: OWN, t: "Holder Construction: Project Controls Engineer posting, Manassas, updated 2026-12-02", u: "https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009" },
    build_holder_sched: { g: OWN, t: "Holder Construction: Construction Scheduler posting, Herndon, updated 2026-12-02", u: "https://job-boards.greenhouse.io/holderconstruction/jobs/4182958009" },
    build_mcd_ps2: { g: OWN, t: "M.C. Dean: Project Scheduler 2 posting, Tysons, posted 2026-11-07", u: "https://mcdean.dejobs.org/tysons-va/project-scheduler-2-tysons-va/0052C2E1426149A09120784ADFF027F1/job/" },
    build_mcd_pce: { g: OWN, t: "M.C. Dean: Project Controls Engineer 2 posting, Aldie, posted 2026-06-25", u: "https://mcdean.dejobs.org/aldie-va/project-controls-engineer-2/F52ABED5B88D435391D07D21DC55C83D/job/" },
    build_mcd_proc: { g: OWN, t: "M.C. Dean: Procurement Agent 2 posting, Tysons, posted 2026-12-16", u: "https://mcdean.dejobs.org/tysons-va/procurement-agent-2/7B5F0338F43D4F2BB05426C9F86EF0AA/job/" },
    build_mcd_qts: { g: OWN, t: "M.C. Dean: Celebrating modular power milestones with QTS, undated (about October 2026)", u: "https://www.mcdean.com/celebrating-modular-power-milestones-with-qts/" },
    build_mcd_news: { g: OWN, t: "M.C. Dean: Extreme Steel joint venture, December 2, 2026", u: "https://www.mcdean.com/m-c-dean-and-extreme-steel-launch-strategic-joint-venture/" },
    build_mcd_bells: { g: OWN, t: "M.C. Dean: Majority acquisition of Bells Power Group, 2026-01-15", u: "https://www.mcdean.com/m-c-dean-announces-strategic-majority-acquisition-of-bells-power-group/" },
    build_woolpert_rank: { g: OWN, t: "Woolpert: Woolpert ranks No. 36 on ENR Top 500 Design Firms list, 2026-04-23", u: "https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/" },
    build_woolpert_bg: { g: OWN, t: "Woolpert: Woolpert acquires B-Global Tech, 2026-11-17", u: "https://woolpert.com/news/woolpert-acquires-b-global-tech/" },
    build_woolpert_noaa: { g: OWN, t: "Woolpert: Selected by NOAA for a hydrographic survey contract, 2025-01-14", u: "https://woolpert.com/news/woolpert-selected-by-noaa-for-hydrographic-survey-idiq-contract-supporting-safety-of-navigation/" },
    build_woolpert_job: { g: OWN, t: "Woolpert: Business Intelligence Developer posting, first published 2026-12-17", u: "https://job-boards.greenhouse.io/woolpert/jobs/4541376009" },
    build_hilton_10k: { g: OWN, t: "Hilton Worldwide Holdings: Form 10-K for 2025, filed 2026-02-11", u: "https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/hlt-20251231.htm" },
    build_hilton_job: { g: OWN, t: "Hilton: Associate, Global Capital Projects posting, posted 2026-12-22", u: "https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/235031" },
    build_nyu: { g: DATA, t: "NYU Stern, Aswath Damodaran: Operating and net margins by sector (US), January 2026", u: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html" },
    build_abc_backlog: { g: DATA, t: "Associated Builders and Contractors: Construction Backlog Indicator rebounds in November, 2026-12-15", u: "https://www.abc.org/News-Media/News-Releases/abcs-construction-backlog-indicator-rebounds-in-november-confidence-slips" },
    build_abc_prices: { g: DATA, t: "Associated Builders and Contractors: Construction materials prices in November, 2026-12-15", u: "https://www.abc.org/News-Media/News-Releases/abc-fuel-prices-drive-construction-materials-prices-down-in-november" },
    build_abc_2025: { g: DATA, t: "Associated Builders and Contractors: Tariffs drive construction materials prices up 2.8% in 2025, 2026-01-30", u: "https://www.abc.org/News-Media/News-Releases/abc-tariffs-drive-construction-materials-prices-up-28-in-2025" },
    build_abc_labor: { g: DATA, t: "Associated Builders and Contractors: Construction industry must attract 349,000 workers in 2026, 2026-01-15", u: "https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-349000-workers-in-2026-despite-macroeconomic-headwinds" },
    build_abc_labor25: { g: DATA, t: "Associated Builders and Contractors: Construction industry must attract 439,000 workers in 2025, 2025-01-24", u: "https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-439000-workers-in-2025" },
    build_agc_outlook: { g: DATA, t: "Associated General Contractors of America and Sage: 2026 construction outlook survey, 2026-01-08", u: "https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about" },
    build_agc_work: { g: DATA, t: "Associated General Contractors of America and NCCER: 2026 Workforce Survey Analysis, survey of July and August 2026, released 2026-09-03", u: "https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf" },
    build_agc_cancel: { g: DATA, t: "Associated General Contractors of America: Input costs climb 8.9% from August 2025 to August 2026, with a member survey, 2026-09-10", u: "https://www.agc.org/news/2026/09/10/construction-input-costs-climb-89-between-august-2025-and-august-2026-association-survey-finds-war" },
    build_agc_prices: { g: DATA, t: "Associated General Contractors of America: Construction input costs rise 11.5% from November 2025 to November 2026, 2026-12-15", u: "https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel" },
    build_agc_metro: { g: DATA, t: "Associated General Contractors of America: Construction employment expands in 53 percent of metro areas, 2026-12-22", u: "https://www.agc.org/news/2026/12/22/construction-employment-expands-53-percent-metro-areas-between-november-2025-last-month-association" },
    build_cbre: { g: DATA, t: "CBRE: North America Data Center Trends H1 2026, 2026-08-27", u: "https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026" },
    build_deloitte: { g: DATA, t: "Deloitte: 2027 Engineering and Construction Industry Outlook, 2026-11-17", u: "https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html" },
    build_cwlead: { g: DATA, t: "CRE Daily: Data center construction costs jump 21% since 2024, August 27, 2026, on a guide by Cushman & Wakefield", u: "https://www.credaily.com/briefs/data-center-construction-costs-jump-21-since-2024/" },
    build_crefc: { g: DATA, t: "CRE Finance Council: Data Centers E-Primer, February 2026", u: "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf" },
    build_woodmac: { g: DATA, t: "Wood Mackenzie: Supply shortages give rise to high power transformer lead times, 2024-04-02", u: "https://www.woodmac.com/news/opinion/supply-shortages-and-an-inflexible-market-give-rise-to-high-power-transformer-lead-times/" },
    build_lci: { g: DATA, t: "Lean Construction Institute: Last Planner System, undated", u: "https://leanconstruction.org/lean-topics/last-planner-system/" },
    build_dbia: { g: DATA, t: "Design-Build Institute of America: What is design-build, undated", u: "https://dbia.org/what-is-design-build/" },
    build_enr400: { g: PRESS, t: "ENR: 2026 Top 400 Contractors, preview, issue of about 2026-05-25", u: "https://www.enr.com/toplists/2026-Top-400-Contractors-1-preview" },
    build_forbes: { g: PRESS, t: "Forbes: Holder Construction company profile, updated 2026-11-18", u: "https://www.forbes.com/companies/holder-construction/" },
    build_eenews: { g: PRESS, t: "E&E News: Data center construction delays grow, 2026-02-24", u: "https://www.eenews.net/articles/data-center-construction-delays-grow-report/" },
    build_procore: { g: PRESS, t: "Procore: Procore AI product page, undated (copyright 2026)", u: "https://www.procore.com/ai" },
    build_nplan: { g: PRESS, t: "nPlan: home page, undated", u: "https://www.nplan.io/" },
    build_wiki_gmp: { g: PRESS, t: "Wikipedia (secondary): Guaranteed maximum price, live article", u: "https://en.wikipedia.org/wiki/Guaranteed_maximum_price" },
    build_wiki_cm: { g: PRESS, t: "Wikipedia (secondary): Construction management, reached from \"Construction manager at risk\", live article", u: "https://en.wikipedia.org/wiki/Construction_manager_at_risk" },
    build_wiki_ccpm: { g: PRESS, t: "Wikipedia (secondary): Critical chain project management, live article", u: "https://en.wikipedia.org/wiki/Critical_chain_project_management" },
    build_wiki_est: { g: PRESS, t: "Wikipedia (secondary): Cost estimate, citing AACE 17R-97, live article", u: "https://en.wikipedia.org/wiki/Cost_estimate" },
    build_wiki_emr: { g: PRESS, t: "Wikipedia (secondary): Experience modifier, live article", u: "https://en.wikipedia.org/wiki/Experience_modifier" },
    build_wiki_pmbok: { g: PRESS, t: "Wikipedia (secondary): Project Management Body of Knowledge, live article", u: "https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge" },
    build_fr36: { g: REG, t: "Federal Register: FAR overhaul proposed rule for Parts 14, 28, 36 and 52, published 2026-09-18", u: "https://www.federalregister.gov/documents/2026/09/18/2026-19158/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-14-28-36" },
    build_agc_dbra: { g: DATA, t: "Associated General Contractors of America: Davis-Bacon expansion vacated by a federal court, 2026-06-24", u: "https://www.agc.org/news/2026/06/24/biden-era-effort-expand-davis-bacon-rules-beyond-construction-vacated-federal-court-after-agc-and" },
    build_achr_dbra: { g: PRESS, t: "ACHR News: Federal court rolls back key Davis-Bacon expansion, 2026-06-25", u: "https://www.achrnews.com/articles/166365-federal-court-rolls-back-key-davisbacon-expansion-drawing-new-lines-around-construction-work" },
    build_232_st25: { g: REG, t: "The White House: Proclamation adjusting imports of steel, signed 2025-02-10, effective 2025-03-12", u: "https://www.whitehouse.gov/presidential-actions/2025/02/adjusting-imports-of-steel-into-the-united-states/" },
    build_232_al25: { g: REG, t: "The White House: Proclamation adjusting imports of aluminum, signed 2025-02-10, effective 2025-03-12", u: "https://www.whitehouse.gov/presidential-actions/2025/02/adjusting-imports-of-aluminum-into-the-united-states/" },
    build_232_jun25: { g: REG, t: "The White House: Proclamation adjusting imports of aluminum and steel, signed 2025-06-03, effective 2025-06-04", u: "https://www.whitehouse.gov/presidential-actions/2025/06/adjusting-imports-of-aluminum-and-steel-into-the-united-states/" },
    build_232_cu: { g: REG, t: "The White House: Proclamation adjusting imports of copper, signed 2025-07-30, effective 2025-08-01", u: "https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/" },
    build_232_apr26: { g: REG, t: "Federal Register: Proclamation 11021 on aluminum, steel and copper, signed 2026-04-02, effective 2026-04-06", u: "https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm" },
    build_232_jun26: { g: REG, t: "Federal Register: Proclamation 11032, further adjusting the tariffs on aluminum, steel and copper, signed 2026-06-01, effective 2026-06-08", u: "https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm" },
    build_bls_ppi: { g: REG, t: "US Bureau of Labor Statistics: Producer Price Index, steel mill products (WPU1017), November 2026 preliminary", u: "https://data.bls.gov/timeseries/WPU1017" },
    build_bls_ppi_cu: { g: REG, t: "US Bureau of Labor Statistics: Producer Price Index, copper and brass mill shapes (WPU102502), November 2026 preliminary", u: "https://data.bls.gov/timeseries/WPU102502" },
    build_aace18r: { g: REG, t: "AACE International: Recommended Practice 18R-97, estimate classes for the process industries, revision of 2011-11-29, copy posted by the Government of Canada", u: "https://canadabuys.canada.ca/documents/pub/att/2021/10/28/2305b22cf3ce2931a9ca532a8274cba4/appendix_e_-_annex_7.2_-_classification_system_cost_estimate_matrix.pdf" },
    build_va_cm: { g: REG, t: "Code of Virginia, section 2.2-4382: design-build or construction management contracts for local public bodies, live text", u: "https://law.lis.virginia.gov/vacode/title2.2/chapter43.1/section2.2-4382/" },
    build_woodmac25: { g: DATA, t: "Wood Mackenzie and American Clean Power: Making the connection, executive summary, September 2025, copy posted by POWER magazine", u: "https://www.powermag.com/wp-content/uploads/2026/01/making-the-connection-executive-summary-september-2025.pdf" },
    build_bechtel: { g: OWN, t: "Bechtel: Our Services, updated October 22, 2026", u: "https://www.bechtel.com/services/" },
    build_bdc: { g: PRESS, t: "Building Design+Construction: The average US contractor has 8.6 months of work in the pipeline, 2026-12-18", u: "https://www.bdcnetwork.com/market-data/article/55426275/the-average-us-contractor-has-86-months-worth-of-construction-work-in-the-pipeline-as-of-november-2026" },
    build_vabiz_steel: { g: PRESS, t: "Virginia Business: M.C. Dean and a steel fabricator launch a joint venture for data center parts, 2026-12-03", u: "https://virginiabusiness.com/m-c-dean-steel-fabricator-launch-jv-for-data-center-parts/" },
    build_wtop_dg: { g: PRESS, t: "WTOP, from InsideNoVa: report that QTS withdrew its Digital Gateway appeals, 2026-07-02", u: "https://wtop.com/virginia/2026/07/digital-gateway-data-center-project-dies-after-final-developer-withdraws-appeal/" },
    build_vabiz_dg: { g: PRESS, t: "Virginia Business: Prince William Digital Gateway data center project officially dies, 2026-07-06", u: "https://virginiabusiness.com/prince-william-digital-gateway-data-center-project-officially-dies/" }
  });

  G.ideas.push(
    { same: "industry#con-new", imp: "less", t: "Construction: data center building nearly doubled in a year", d: "The Census Bureau put US data center construction at a seasonally adjusted annual rate of $105.186 billion in October 2026, up 93.9% from October 2025 [[build_census]]. Northern Virginia had 2,420.2 MW (megawatts) under construction in the first half of 2026, up 16.5% in a year [[build_cbre]]." },
    { same: "industry#con-new", imp: "less", t: "Construction: electrical gear and electricians set the pace", d: "Deloitte, citing Reuters, says some critical equipment takes about 150 weeks to procure, and owners now buy the longest-lead items, such as transformers, themselves [[build_deloitte]]. In a 2026 survey by the Associated General Contractors of America (AGC), 81% of firms with electrician openings had trouble filling them, the most of any craft [[build_agc_work]]. Primavera P6, the program that holds the schedule together, is named in 5 of the 9 saved postings [[count]]." },
    { same: "industry#con-new", imp: "less", t: "Construction: costs are rising, and margins are thin", d: "From November 2025 to November 2026, AGC counted steel mill products up 38.9% and copper and brass mill shapes up 18.7%, figures that the Bureau of Labor Statistics' preliminary data match [[build_agc_prices build_bls_ppi build_bls_ppi_cu]], and 40% of the firms in its outlook survey had raised bid prices because of tariffs [[build_agc_outlook]]. Listed US engineering and construction firms keep a net margin of about 6% [[build_nyu]]." }
  );

  G.topics.push(
    {
      id: "con-money",
      group: "build",
      imp: "less",
      title: "How builders make money: contracts, margins, backlog",
      terms: ["guaranteed-maximum-price", "design-build", "construction-backlog", "firm-fixed-price", "change-order"],
      see: "hire#t-switch bi#t-powerbi",
      what: "A builder is paid by the building owner but buys most of the work from trade subcontractors and suppliers, so it keeps a thin margin. The **contract type** decides who pays when costs run over. Profit then depends on pricing every change, billing accurately and keeping the schedule.",
      why: "Less important: 3 employers in the tracker (Holder, Woolpert and Hilton), plus M.C. Dean jobs approved but, as of December 2026, not yet sent [[count]]. The nine saved postings name P6 (5), procurement or lead times, bids and cost loading (4 each) and change orders (3), but no GMP [[count]].",
      table: {
        head: ["Metric", "Formula or meaning", "A real number, with its date"],
        rows: [
          ["Net margin", "Profit after all costs and taxes, divided by revenue", "5.94% for 48 listed US engineering and construction firms, against 9.74% for the whole market (January 2026) [[build_nyu]]"],
          ["Backlog", "Signed work not yet done, in months of revenue", "8.6 months in November 2026; 11.2 at firms with data center work, 8.1 at the rest [[build_abc_backlog build_bdc]]"],
          ["Total recordable incident rate (TRIR) and DART rate", "Cases x 200,000 / hours worked (200,000 hours is 100 full-time workers for a year); DART counts only cases with days away, restricted work or a transfer [[build_bls_calc]]", "2024: construction 2.2 and 1.3, electrical contractors 1.8 and 1.1 [[build_bls_rates]]"]
        ]
      },
      more: [
        { title: "Who pays when costs run over", head: ["Contract", "How the builder is paid, and who pays an overrun"], rows: [
          ["Lump sum, or fixed price", "One price for a set scope, so the builder pays any overrun. Federal construction is generally firm fixed price [[build_far36]]."],
          ["Guaranteed maximum price (GMP)", "Actual cost plus a fee, up to a cap. Above the cap the builder pays, unless a change order raises it; savings usually go back to the owner [[build_wiki_gmp]]."],
          ["Design-build", "One contract for design and construction, instead of two [[build_dbia]]. M.C. Dean designs, builds, operates and maintains its systems [[build_mcd_ps2]]."],
          ["Cost plus fee, or time and materials", "Costs, or hourly rates and materials, plus a fee; the owner pays any overrun."]
        ] },
        "**Data and AI.** Schedules live in Primavera P6; Woolpert's job is Power BI on Snowflake for project financials [[build_woolpert_job]]. Procore, a construction platform, now sells AI agents that draft RFIs (requests for information), but no saved posting names such tools [[build_procore count]].",
        { title: "One sentence for each employer", head: ["Employer", "What it sells", "A sentence for your answer"], rows: [
          ["Holder Construction", "General contracting; it calls itself the nation's leading data center builder [[build_holder_dc]]", "\"I would help the project team keep subcontractor changes, MEP (mechanical, electrical and plumbing) billing and owner billing accurate.\" [[build_holder_pce]]"],
          ["M.C. Dean", "Power and building systems that it designs, builds and maintains, and now factory-built power modules [[build_mcd_news build_mcd_qts]]", "\"You are adding 1,950 jobs at your Caroline County factory [[build_va_gov]], so I would tie vendor lead times, factory output and field work into one schedule.\" For procurement, end with \"so I would build pricing trends and lead times into every plan.\""],
          ["Woolpert", "Architecture, engineering and geospatial work, with revenue over $750 million in 2025 [[build_woolpert_rank]]", "\"You keep adding data center designers [[build_woolpert_bg]], and I would build Power BI models that show project profitability, budgets and forecasts.\""],
          ["Hilton", "Hotel brands, paid mostly in fees: $2,780 million in franchise and licensing fees in 2025 [[build_hilton_10k]]", "\"This team runs your own office projects [[build_hilton_job]], so I would keep each move or renovation on budget and on schedule, with numbers ready for capital approval.\""],
          ["Bechtel", "An EPC (engineering, procurement and construction) contractor for energy, infrastructure, manufacturing and defense [[build_bechtel]]; No. 2 on ENR's 2026 Top 400 Contractors, listed in Reston, Virginia [[build_enr400]]", "\"On projects this size, supplier dates and subcontract terms drive the schedule, so I would keep both in one plan.\""]
        ] }
      ],
      breaks: [
        "Calling a GMP a fixed price. Under a GMP the owner pays the actual cost plus a fee, up to the cap.",
        "Preparing only scheduling for Holder's controls job. It is cost and change work: subcontractor changes, MEP billing and owner billing [[build_holder_pce]].",
        "Calling the Hilton job hotel construction. It is the owner's side of corporate office projects [[build_hilton_job]]."
      ],
      checks: [
        "Sort the posting's duties into cost, schedule and buying, and review the matching topic: \"Change orders and cost reports\", \"Primavera P6 schedules\" or \"Vendors and buying: sourcing, bids, contracts and negotiation\".",
        "Prepare one question back, such as \"Are most of your jobs GMP or lump sum?\""
      ],
      next: [
        { q: "\"Why does project controls matter so much here?\"", a: "Margins are thin: listed engineering and construction firms net about 6% [[build_nyu]]. On a GMP job the builder earns a fee on top of its actual costs, and costs above the cap come out of that fee unless a change order raises the cap [[build_wiki_gmp]], so one unpriced change or one late delivery can take much of a job's profit. Holder and M.C. Dean publish no margins." },
        { q: "\"Why construction, after AI engineering?\"", a: "One reason from your work, such as data that drives real decisions, and one from the industry, such as the data center build-out. \"Why this kind of job, after AI engineering?\" in First calls and final steps has the frame." }
      ],
      q: "\"What do you know about our industry?\"",
      a: "From the outside, I see an industry that is busy, short on time, and driven by data centers. The Census Bureau put US data center construction at about 105 billion dollars a year in October 2026, almost double the rate a year before, and Northern Virginia had about 2,400 megawatts under construction in the first half of the year. Owners care most about the day the power comes on, so long-lead electrical gear and labor sit at the center of every schedule: Deloitte says some critical equipment takes about 150 weeks to procure; electricians are the hardest trade to hire, and steel and copper prices are up sharply. Margins are thin, about 6% net for listed firms, so a missed change order or a late delivery hurts fast. My background is [your background, such as data pipelines and analysis, and any training that fits, such as industrial engineering], and I like turning schedule updates, cost reports and procurement logs into early, clear warnings.",
      short: "I see a busy industry, short on time and driven by data centers, whose construction ran at about 105 billion dollars a year in October 2026, almost double a year before. Owners care most about the day the power comes on, so long-lead electrical gear and electricians set the schedule. Margins are thin, about 6% net for listed firms as of January 2026, so a missed change order or a late delivery hurts fast.",
      points: ["**Data centers lead.** US data center construction ran at about 105 billion dollars a year in October 2026, almost double a year before.", "**Power sets the date.** Deloitte says some critical equipment takes about 150 weeks to procure.", "**Labor.** Electricians are the hardest trade to hire.", "**Thin margins.** About 6% net for listed firms as of January 2026, so a missed change order hurts fast.", "**Your fit.** Turn schedule updates, cost reports and procurement logs into early, clear warnings."],
      basis: "sample",
      s: "build_census build_cbre build_deloitte build_agc_work build_agc_prices build_nyu",
      deep: [
        "**Construction manager at risk (CMAR).** A delivery method [[build_wiki_cm]] in which the construction manager joins during design, then builds for a fixed or not-to-exceed price, such as a GMP, through trade subcontracts. Virginia's local public bodies must sign that contract by the end of schematic design, and, except on infrastructure, the manager may do at most 10% of the work with its own crews [[build_va_cm]].",
        "**Design-build's share.** The Design-Build Institute of America cites an FMI forecast that design-build will be over 47% of US construction spending by 2028 [[build_dbia]].",
        "**Tools.** M.C. Dean's Project Scheduler 2 posting adds Smartsheet and in-house systems such as PM Online and eCMS to P6 [[build_mcd_ps2]]. nPlan says it learns from more than 780,000 past schedules to give each activity a probability range; that is its own claim [[build_nplan]].",
        "**Hilton's mix.** About 95% of Hilton's 2025 adjusted EBITDA, counted by business line, came from management and franchise, and only 46 of its 9,158 properties were in its ownership line [[build_hilton_10k]]."
      ]
    },
    {
      id: "con-rules",
      group: "build",
      imp: "less",
      title: "Standards, methods and rules: what each one changes",
      terms: ["critical-chain", "look-ahead-schedule", "time-impact-analysis", "earned-value"],
      what: "Most of what a scheduler or a controls engineer follows is a published practice, not a law: AACE's practices for delays and estimates, Critical Chain, and the Last Planner System. Laws reach these jobs through prices, such as tariffs, and through federal work.",
      why: "Less important, federal rules included: no saved posting names OSHA, the FAR, Davis-Bacon, PMI or AACE [[count]], but no source shows that the rounds leave them out, so none is tagged Can skip. The methods come first because postings ask for them: time impact analysis or schedule fragments in 4 of 9, look-aheads in 4, Critical Chain in 1 [[count]].",
      table: {
        head: ["Rule", "What it is", "What it means for you"],
        rows: [
          ["AACE delay practices", "Guidelines from AACE International, the cost engineering society: 52R-06 (2017-05-04) for a time impact analysis (TIA) before the fact, 29R-03 (2011-04-25) for forensic analysis after it, and the new 141R-25 (2026-10-13) for jobs with several prime contractors [[build_aace]]", "The basis of TIA reports and schedule fragments. The steps are in \"Delays and recovery schedules\"."],
          ["AACE estimate classes", "From Class 5, a screening estimate with 0% to 2% of the project defined, to Class 1, the bid or check estimate, at 65% to 100% in AACE's own table for process plants (18R-97); Class 3, the budget estimate, is at 10% to 40% [[build_aace18r build_wiki_est]]. Buildings have their own version, 56R-08 (2020-08-07). The generic 17R-97 had an editorial revision on 2025-02-17 [[build_aace]]", "\"Class 3\" tells an owner, such as Hilton, how far the number can still move. Accuracy ranges differ by industry version, so name the class, not a range."],
          ["Critical Chain", "Eliyahu Goldratt's method (1997): plan around resources as well as logic, pool each task's safety time into buffers, and track buffer use instead of earned value [[build_wiki_ccpm]]", "Only M.C. Dean's Project Controls Engineer 2 names it [[build_mcd_pce]]."],
          ["Last Planner System", "The Lean Construction Institute's method: clear constraints ahead of time (make-ready), plan each week, and learn each week [[build_lci]]", "The method behind look-aheads; Holder lists 6-week look-aheads among its monthly deliverables [[build_holder_sched]]."],
          ["Section 232 tariffs", "Tariffs on steel, aluminum, copper and their products, under the Trade Expansion Act of 1962 [[build_232_apr26]]", "The M.C. Dean procurement job asks for pricing trends and changing compliance rules in every plan [[build_mcd_proc]]. Rates: \"What changed in 2025 and 2026: demand, prices, lead times\"."]
        ]
      },
      more: [
        "M.C. Dean's Project Scheduler 2 asks for float analysis and schedule quality metrics [[build_mcd_ps2]]. The 14 DCMA checks, with their limits, are in \"Primavera P6: build, update and check a schedule\"."
      ],
      breaks: [
        "Calling an AACE practice or the DCMA 14-point schedule checks a law. They are guidelines, binding only when a contract requires them.",
        "Saying Critical Chain is the critical path with a new name. It also plans around resources, and it tracks buffers, not earned value.",
        "Mixing up the estimate classes. Class 5 is the rough screening estimate, and Class 1 the bid or check estimate."
      ],
      checks: [
        "For a scheduler or controls job, reread \"Delays and recovery schedules\" and \"Primavera P6 schedules\": the AACE practices and the DCMA checks sit behind them.",
        "For the M.C. Dean procurement job, look up the current Section 232 rates in the newest official notice, and say its date."
      ],
      next: [
        { q: "\"Have you worked under EIA-748?\"", a: "Say the truth, then the rule: since February 2026, Defense cost or incentive contracts of $50 million or more need an earned value system that complies with it [[build_evdev]]. Then say which metrics you can compute." },
        { q: "\"How do you run a look-ahead?\"", a: "Break the next weeks of the master schedule into crew-level tasks, clear each task's constraints before it is due, and measure the share finished as promised each week [[build_lci]]." }
      ],
      q: "\"Our posting asks for Critical Chain Methodology. What would change in the way you schedule?\"",
      a: "Critical Chain starts from the same logic network as the critical path method, but it changes three things. First, it plans around resources as well as logic, so the chain that sets the finish date can run through a scarce crew, such as the electricians, and not only through the longest path of linked activities. Second, it takes the safety time out of each task estimate and pools it: a project buffer before the finish date, and feeding buffers where other chains join the critical chain. Third, status reporting changes. Instead of earned value, the team tracks how much of each buffer has been used. In practice I would still build the WBS and the logic in P6, then agree with the project team on how task estimates are cut and how large the buffers are. I would report buffer use every week, next to the look-ahead, so a problem shows up while there is still time to act. The method comes from Eliyahu Goldratt, in 1997.",
      short: "Critical Chain starts from the same logic network as the critical path, but it changes three things. It plans around scarce resources, such as the electricians, as well as logic. It takes the safety time out of each task and pools it in buffers before the finish date and where other chains join. And the team tracks how much of each buffer is used, instead of earned value.",
      points: ["**Resources count.** The chain that sets the finish can run through a scarce crew, not only linked activities.", "**Pooled safety time.** It moves out of each task into a project buffer and feeding buffers.", "**New reporting.** Track how much of each buffer is used, instead of earned value.", "**Still in P6.** Build the WBS and logic there, then agree how task estimates are cut and how large the buffers are.", "**Weekly report.** Show buffer use next to the look-ahead, while there is still time to act."],
      basis: "know",
      s: "build_wiki_ccpm build_mcd_pce",
      deep: [
        "**ANSI/EIA-748 and DFARS 234.201 (Less important).** EIA-748 is the US standard for earned value management (EVM) systems. Since 2026-02-01, under a class deviation (2026-O0011), Defense cost or incentive contracts and subcontracts of $50 million or more need a system that complies with it, and at $100 million or more one that the agency has found compliant; below $50 million it is optional [[build_evdev build_evdev2]]. The printed DFARS 234.201 still shows the old limits, $20 million and $50 million [[build_dfars]]. Private data center jobs use the same metrics without the formal system. The current revision letter of EIA-748 was not checked.",
        "**OSHA records and the experience modification rate (Less important).** Employers record injuries on the OSHA 300 log and the 300A summary, which feed the TRIR and DART rates [[build_bls_calc]]. The experience modification rate adjusts workers' compensation premiums by about three years of the employer's losses, not counting the latest year: 1.0 is what was expected, and below 1.0 is better and lowers premiums [[build_wiki_emr]].",
        "**PMBOK Guide, 8th edition (Less important).** Reported by Wikipedia, citing PMI's launch article of 2025-11-13, and not checked on PMI's own site: six principles and seven performance domains, against 12 principles in the 7th edition of 2021 [[build_wiki_pmbok]]. Say \"8th edition\" if asked which is current.",
        "**Davis-Bacon (Less important).** Federally funded or assisted construction contracts over $2,000 must pay at least the local prevailing wages and fringe benefits that the Department of Labor sets [[build_dol]]. As of December 2026 the 2023 rule is in force, except three parts (some material suppliers, truck drivers' time on site, and clauses read into contracts that left them out). A federal court in Texas blocked them nationwide on 2024-06-24 and vacated them on 2026-06-24, as AGC and ACHR News report [[build_agc_dbra build_achr_dbra]]; the Labor Department's page still describes only the 2024 order [[build_dol]]. It reaches federal work, such as some of M.C. Dean's, and not private data centers without federal money.",
        "**The FAR overhaul (Less important).** In the rewrite of the Federal Acquisition Regulation, the Part 36 text generally requires firm fixed price for construction and requires project labor agreements at $35 million or more [[build_far36]]. OMB announced the first of three sets of proposed rules on 2026-06-25 [[build_omb]]; the second set, published on 2026-09-18, includes Part 36 [[build_fr36]]. As of December 2026 no final rule was found.",
        "**Build America, Buy America (Less important).** Iron, steel, manufactured products and construction materials in infrastructure paid for with federal financial assistance must be made in the United States. EPA's page, updated 2026-06-04, names no 2025 or 2026 change [[build_epa]]. It does not reach private data centers.",
        "**OSHA's heat rule (Less important).** Still a proposal as of December 2026. The regulatory agenda labeled 2026 plans a supplemental proposal for December 2026 and a final action for October 2027 [[build_heat_agenda]]."
      ]
    },
    {
      id: "con-new",
      group: "build",
      imp: "less",
      title: "What changed in 2025 and 2026: demand, prices, lead times",
      terms: ["construction-backlog", "long-lead", "lead-time", "ofci"],
      what: "Three things changed for builders. Data center work nearly doubled in a year while total US construction fell slightly. Metal prices and tariffs moved bids, and long-lead electrical gear and electricians now set the pace of many schedules.",
      why: "Less important: 3 employers in the tracker (Holder, Woolpert and Hilton) and 5 approved M.C. Dean jobs [[count]]. These facts answer \"What do you know about our industry?\", and the same 4 of the 9 postings ask about procurement, lead times and bids, which these changes drive [[count]].",
      table: {
        head: ["Date", "What changed", "What it means for the job"],
        rows: [
          ["2025-03-18", "Loudoun County: a new data center needs a special exception; it is no longer allowed by right [[build_loudoun]]", "M.C. Dean's Ashburn and Aldie jobs are in Loudoun. Ask how the rule changes the flow of work."],
          ["2026-02-20", "The Supreme Court held that IEEPA, the International Emergency Economic Powers Act, does not let the President impose tariffs [[build_scotus]]", "The metal tariffs rest on Section 232, a different law."],
          ["2026-09-03", "AGC, the Associated General Contractors of America: 81% of firms with electrician openings struggle to fill them, the most of any craft [[build_agc_work]]", "Crews, not only equipment, can set the critical path."],
          ["2026-11-17", "Deloitte, citing Reuters: some critical equipment takes about 150 weeks to procure, and owners buy transformers and other longest-lead items directly [[build_deloitte]]", "Owner-furnished gear needs its own activities and need dates."],
          ["2026-12-01", "Census Bureau: data center construction at a $105.186 billion annual rate in October, up 93.9% in a year; all US construction about flat (1.1% lower, within the margin of error) [[build_census build_census_all]]", "Say \"data centers\", not \"construction\"."],
          ["2026-12-15", "AGC reports inputs to new nonresidential construction up 11.5% in a year [[build_agc_prices]]; steel mill products 38.9% and copper and brass 18.7%, as BLS data also show [[build_bls_ppi build_bls_ppi_cu]]; ABC, Associated Builders and Contractors, reports 9.4% [[build_abc_prices]]", "The two groups' overall measures differ, so quote a named material and say whose number it is."],
          ["2026-12-15", "ABC: backlog of 8.6 months in November; 11.2 at firms with data center work, 8.1 at the rest [[build_abc_backlog build_bdc]]", "Data center builders are booked further ahead."]
        ]
      },
      more: [
        "**Tariff rates, from the proclamations.** On 2025-03-12 aluminum rose from 10% to 25% and steel lost its country exemptions [[build_232_al25 build_232_st25]]; both rose to 50% on 2025-06-04, with the UK at 25% [[build_232_jun25]]; and semi-finished copper products and copper-heavy derivatives got 50% on their copper content from 2025-08-01 [[build_232_cu]]. Since 2026-04-06 the duty is charged on the full value of listed goods: 50% or 25% depending on the list [[build_232_apr26]]. It is 10% for copper goods and for goods made of steel or aluminum if at least 85% of the metal is from the US, but not for basic steel and aluminum products. It is 15% in all through 2027 for the goods in Annex III, which include liquid-filled transformers over 10,000 kVA, dry ones over 500 kVA, and transformer parts. Switchgear is on no list [[build_cbp_metals]]. Proclamation 11032, effective 2026-06-08, added another list at 25%, with lower rates for some trade partners [[build_232_jun26]]. In AGC's outlook of 2026-01-08, 40% of firms had raised bid prices because of tariffs [[build_agc_outlook]].",
        "**Lead times, reported by CRE Finance Council and not checked, since it gives no source for them:** transformers 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52 [[build_crefc]]. A Cushman & Wakefield guide, as the trade press reported it in August 2026, has 68 to 113 weeks for pad-mounted transformers, 38 to 63 for medium-voltage switchgear and 60 to 100 for generators [[build_cwlead]]. Wood Mackenzie put power transformers at about 120 weeks on average in 2024, against about 50 in 2021 [[build_woodmac]], and at 128 weeks in the second quarter of 2025, with generator step-up transformers, which connect power plants to the grid, at 143 [[build_woodmac25]]. How to plan around them is in the topic \"Data center construction and commissioning\"."
      ],
      breaks: [
        "Saying \"construction is booming\". All US construction was about flat in a year; the growth is in data centers [[build_census_all]].",
        "Saying the Supreme Court ended the metal tariffs. Its ruling was about IEEPA, and Section 232 is a different law [[build_scotus]].",
        "Quoting a lead time from 2024, or a tariff rate from memory, as today's. Say the date and the source of each number."
      ],
      checks: [
        "Before the call, open the newest Census construction spending release and ABC's newest backlog release, and note the month of each number.",
        "For the M.C. Dean procurement job, bring two current prices or lead times, each with its source and date [[build_mcd_proc]]."
      ],
      next: [
        { q: "\"Is the data center boom a bubble?\"", a: "Give both sides with numbers. Spending nearly doubled in a year [[build_census]], but Sightline Climate expected 30% to 50% of the 140 US data center projects planned for 2026 to slip, because of power limits, local opposition and grid equipment shortages, E&E News reported [[build_eenews]]. Then say you would watch backlog at data center firms [[build_abc_backlog]]. Skip AGC's 55% of firms with a canceled or postponed project: it leaves out data centers [[build_agc_work build_agc_cancel]]." },
        { q: "\"How do tariffs reach our projects?\"", a: "Through supplier quotes. In AGC's outlook survey, 40% of firms raised bid prices, 20% added price-sharing terms, 35% passed most or all tariff costs to owners, and 11% absorbed most or all [[build_agc_outlook]]." }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "Three things stand out. First, data centers. The Census Bureau put data center construction at about 105 billion dollars a year in October 2026, almost double a year earlier, while total US construction was slightly down. So the growth is in one market, and Northern Virginia alone had about 2,400 megawatts under construction in the first half of the year. Second, the supply chain. Deloitte says some critical equipment now takes about 150 weeks to procure, and owners buy items such as transformers themselves. That moves order dates to the start of a project. Third, cost and labor. Steel mill products were up about 39% in the year to November, and in AGC's survey 40% of contractors raised bid prices because of tariffs. Electricians are the hardest trade to hire. For a scheduler or a controls engineer, that means the biggest risks sit in procurement and labor, not only in the field. I'd like to hear how your team builds lead times and price changes into the schedule.",
      short: "Data center construction ran at about 105 billion dollars a year in October 2026, almost double a year earlier, while total US construction was slightly down. Deloitte says some critical equipment now takes about 150 weeks to procure, so order dates move to the start of a project. And costs rose: steel mill products were up about 39% in the year to November 2026, and electricians are the hardest trade to hire.",
      points: ["**Data centers.** Spending almost doubled in the year to October 2026, while total US construction was slightly down.", "**Supply chain.** Deloitte says some critical equipment takes about 150 weeks to procure, so order dates move to the start.", "**Prices.** Steel mill products rose about 39% in the year to November 2026; in AGC's survey, 40% of contractors raised bid prices because of tariffs.", "**Labor.** Electricians were the hardest trade to hire in AGC's 2026 survey.", "**For this job.** The biggest risks sit in procurement and labor, not only in the field."],
      basis: "sample",
      s: "build_census build_census_all build_cbre build_deloitte build_agc_prices build_agc_outlook build_agc_work",
      deep: [
        "**Northern Virginia.** CBRE, a real estate firm, counted 2,420.2 MW (megawatts) under construction in the first half of 2026, up 16.5% in a year, with vacancy at 0.2% [[build_cbre]]. Behind the boom is demand for power: in its opinion of 2026-12-23, the Supreme Court of Virginia wrote that Dominion had executed service agreements with data center customers for more than 40 GW (gigawatts) as of July 2025, more than twice its current system need [[build_scva]].",
        "**Approvals undone.** On 2026-03-31 the Court of Appeals of Virginia affirmed that the three Prince William Digital Gateway rezonings, for up to 37 data centers, were void for a defective hearing notice [[build_dg]]. The project ended on 2026-07-02, when QTS withdrew its appeals to the Supreme Court of Virginia, as WTOP and Virginia Business reported [[build_wtop_dg build_vabiz_dg]].",
        "**Holder.** Forbes' revenue estimate rose from $5 billion on its 2024 list to $8.1 billion in 2025 and $10.2 billion in 2026 [[build_forbes]].",
        "**M.C. Dean.** A majority stake in Bells Power Group, a UK backup power firm, on 2026-01-15 [[build_mcd_bells]]; a $412.5 million expansion of its Caroline County factory campus with 1,950 new jobs, announced 2026-10-13 [[build_va_gov]]; and Dean Extreme Steel, a joint venture to secure steel for its factory-built data center products, on 2026-12-02 [[build_mcd_news build_vabiz_steel]].",
        "**Woolpert.** It bought B-Global Tech, a Barcelona data center designer, on 2026-11-17, and now counts more than 1,200 data center staff [[build_woolpert_bg]]. It was picked for a NOAA hydrographic survey contract with a shared $450 million ceiling on 2025-01-14 [[build_woolpert_noaa]]; NOAA's FY2027 budget shows that contracts line at $31.5 million enacted for FY2026 and proposes $27.0 million for FY2027 [[build_noaa]].",
        "**Contractors.** ENR, the trade magazine Engineering News-Record, says its Top 400 contractors raised revenue 11.8% to $671.4 billion in 2025, pushed by data center projects [[build_enr400]]. AGC's outlook of 2026-01-08 gave data centers the highest net reading of any market, +57, against -14 for private office [[build_agc_outlook]].",
        "**Delays.** E&E News reported on 2026-02-24 that Sightline Climate expects 30% to 50% of the 140 US data center projects planned for 2026 to slip, and that 26% of those planned for 2025 were not finished [[build_eenews]]. CBRE says shortages of mechanical, electrical and plumbing equipment pushed fit-out dates out by months [[build_cbre]].",
        "**Labor.** ABC said on 2026-01-15 that the industry must add 349,000 workers in 2026 and 456,000 in 2027; a year earlier it had projected 499,000 for 2026, so the two estimates disagree [[build_abc_labor build_abc_labor25]]. The Bureau of Labor Statistics puts electricians' median pay at $63,190 in May 2025 and expects 9% job growth from 2025 to 2035, naming data centers as a reason [[build_bls_elec]].",
        "**Prices.** ABC said tariffs drove input prices up 2.8% in 2025, with copper wire and cable up more than 22% [[build_abc_2025]]. Since 2026-04-06, Section 232 duties are charged on the full value of listed goods, not only on their metal, at up to 50% [[build_232_apr26]].",
        "**Next year.** AGC says its 2027 outlook comes out on 2027-01-06 [[build_agc_metro]]. Deloitte expects announced digital infrastructure spending to grow about 40% in 2027, to more than $1.1 trillion, after about 75% in 2026; the buildings take 2 to 3 years, but the power and grid work 4 to 8 years [[build_deloitte]]."
      ]
    }
  );

  G.practice.push(
    { at: "ind-build", level: "easy", imp: "less", q: "Construction: On a $400 million GMP job, costs reach $410 million with no approved changes. Who pays the extra $10 million? And if the job finishes at $390 million, who keeps the $10 million saved?",
      a: "The builder pays the $10 million, because only a signed change order raises the cap. The savings go back to the owner in the usual form of a GMP contract, unless the contract splits them [[build_wiki_gmp]]. On a real job, read the savings clause before you answer." },
    { at: "ind-build", level: "easy", imp: "less", q: "Construction: Give three numbers, each with its date and source, that show what the data center market is doing.",
      a: "Census: $105.2 billion a year in October 2026, up 93.9% in a year [[build_census]]. ABC: 11.2 months of backlog at firms with data center work in November 2026, against 8.1 at the rest [[build_abc_backlog build_bdc]]. CBRE: 2,420.2 MW under construction in Northern Virginia in the first half of 2026 [[build_cbre]]." },
    { at: "ind-build", level: "medium", imp: "less", q: "Construction: Crews worked 800,000 hours with 4 recordable cases, 2 of them with days away, restricted work or a transfer. What are the TRIR and the DART rate, and how do they compare?",
      a: "TRIR = 4 x 200,000 / 800,000 = 1.0. DART = 2 x 200,000 / 800,000 = 0.5. The 200,000 is 100 full-time workers for a year [[build_bls_calc]]. In 2024, construction averaged 2.2 and 1.3, and electrical contractors 1.8 and 1.1, so this job is better than both [[build_bls_rates]]." },
    { at: "ind-build", level: "medium", imp: "less", q: "Construction: In the 6-week look-ahead, a task in week 3 needs a transformer that has not shipped and the answer to an open RFI. What do you do now?",
      a: "Treat both as constraints to clear before the task is due (make-ready, in the Last Planner System): give each an owner and a date, chase the ship date and the RFI answer, and put the task in a weekly work plan only once both are cleared [[build_lci]]. If the transformer will be late, measure what that does to the finish date in a copy of the schedule, as in the topic \"Delays and recovery schedules\"." },
    { same: "industry#con-rules", level: "medium", imp: "less", q: "Construction: Your project moves from the critical path method to Critical Chain. Name three things that change in how you build and report the schedule.",
      a: "Task estimates lose their safety time, which is pooled into a project buffer before the finish and feeding buffers where other chains join. The plan follows who does the work as well as the logic. Status reports show how much of each buffer is used, instead of earned value [[build_wiki_ccpm]]." },
    { at: "pm-budget", level: "medium", imp: "less", q: "Construction: A cable pull cost code has a $300,000 budget for 60,000 feet. By the status date the plan was 30,000 feet; 24,000 feet are pulled, at a cost of $135,000. Give EV, PV, CPI, SPI and EAC.",
      a: "EV = 24,000 / 60,000 x 300,000 = $120,000. PV = 30,000 / 60,000 x 300,000 = $150,000. CPI = 120,000 / 135,000 = 0.89. SPI = 120,000 / 150,000 = 0.80. EAC = BAC / CPI = 300,000 x 135,000 / 120,000 = $337,500, so the code ends $37,500 over. The cost is $5.63 a foot against $5.00 budgeted." },
    { at: "pm-budget", level: "hard", imp: "less", q: "Construction: A $2,000,000 fit-out at month 6 has PV $900,000, EV $800,000 and AC $1,000,000. Give CV, SV, CPI, SPI, EAC, ETC, VAC and TCPI, and say whether the budget is realistic.",
      a: "CV = 800,000 - 1,000,000 = -$200,000 (over budget). SV = 800,000 - 900,000 = -$100,000 (behind). CPI = 0.80. SPI = 0.89. EAC = 2,000,000 / 0.80 = $2,500,000. ETC = 2,500,000 - 1,000,000 = $1,500,000. VAC = 2,000,000 - 2,500,000 = -$0.5 million. TCPI = (2,000,000 - 800,000) / (2,000,000 - 1,000,000) = 1.20. The rest of the work would have to run 20% better than plan while the job runs at 80%, so the budget is not realistic. The formulas are in the topic \"Budget, earned value and cost forecasts\"." },
    { at: "ind-build", level: "hard", imp: "less", q: "Construction: A switchgear quote is valid for 30 days and leaves tariff changes to the buyer. What goes into the procurement plan?",
      a: "The quote date, the validity window and the tariff assumption; a request for a price-adjustment or price-sharing clause, which 20% of contractors in AGC's survey added because of tariffs [[build_agc_outlook]]; an order date checked against both the need date and the validity window; an alternative product or source; and a watch on the rules, since the Section 232 tariffs changed in June 2025, August 2025, April 2026 and June 2026 [[build_232_jun25 build_232_cu build_232_apr26 build_232_jun26]]." }
  );
})();
