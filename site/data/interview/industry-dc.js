// Industry knowledge guide: cloud, data centers and chips. Facts from research/41-industry-knowledge-2026-12-23.md, checked 2026-12-23.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    // Courts, laws, grid rules, local government and standards bodies
    dc_gs5: { g: REG, t: "Supreme Court of Virginia: Retail Energy Advancement League v. State Corporation Commission, Record No. 260277, on Dominion's GS-5 rate class, December 23, 2026", u: "https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf" },
    dc_pjm2627: { g: REG, t: "PJM Inside Lines: \"PJM Auction Procures 134,311 MW of Generation Resources\" (the 2026/2027 auction), July 22, 2025", u: "https://insidelines.pjm.com/pjm-auction-procures-134311-mw-of-generation-resources-supply-responds-to-price-signal/" },
    dc_pjm2728: { g: REG, t: "PJM Inside Lines: \"PJM Auction Procures 134,479 MW of Generation Resources\" (the 2027/2028 auction), December 17, 2025", u: "https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/" },
    dc_pjm2829: { g: REG, t: "PJM Inside Lines: results of the 2028/2029 capacity auction, July 14, 2026", u: "https://insidelines.pjm.com/pjm-capacity-auction-procures-138318-mw-of-generation-resources-as-work-continues-to-address-growing-electricity-demand/" },
    dc_pjm2930: { g: REG, t: "PJM Inside Lines: \"PJM Capacity Auction Underscores Urgent Need for New Electricity Supply\" (the 2029/2030 auction), December 22, 2026", u: "https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/" },
    dc_pjmplan: { g: REG, t: "PJM Inside Lines: stakeholders begin work on the PJM Board's plan to integrate large loads, February 25, 2026", u: "https://insidelines.pjm.com/pjm-stakeholders-begin-work-on-boards-plan-to-reliably-integrate-large-loads/" },
    dc_pjmamend: { g: REG, t: "PJM Inside Lines: \"PJM Files Amended Reliability Backstop Proposal\", October 29, 2026", u: "https://insidelines.pjm.com/pjm-files-amended-reliability-backstop-proposal/" },
    dc_pjmload: { g: REG, t: "PJM Inside Lines: new rules proposed for large computational loads, November 16, 2026", u: "https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/" },
    dc_lcstd: { g: REG, t: "Loudoun County: Data Center Standards and Locations (undated page; Phase 2 materials of September 2026)", u: "https://www.loudoun.gov/datacenterstandards" },
    dc_lcland: { g: REG, t: "Loudoun County: Data Centers: Land Use (undated page)", u: "https://www.loudoun.gov/6410/Land-Use-Considerations" },
    dc_lcpause: { g: REG, t: "Loudoun County News Flash: \"Loudoun Board Pauses Legislative Data Center & Substation Applications\", November 18, 2026", u: "https://www.loudoun.gov/m/newsflash/Home/Detail/10993" },
    dc_lcenergy: { g: REG, t: "Loudoun County: Data Centers: Energy Issues and Considerations (undated page, items to late July 2026)", u: "https://www.loudoun.gov/6404/Energy-Issues-Considerations" },
    dc_lcdash: { g: REG, t: "Loudoun County: Data Center Dashboard (undated page; its user guide is dated November 16, 2026)", u: "https://www.loudoun.gov/6439/Data-Center-Dashboard" },
    dc_eo22: { g: REG, t: "Office of the Governor of Virginia: Executive Order 22, the Virginia Data Center Accountability Framework, September 18, 2026", u: "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf" },
    dc_siting: { g: REG, t: "Code of Virginia § 15.2-2209.5: siting of data centers and the site assessment (2026 Acts, chapters 567 and 568)", u: "https://law.lis.virginia.gov/vacode/title15.2/chapter22/section15.2-2209.5/" },
    dc_flex: { g: REG, t: "Code of Virginia § 56-596.7: demand flexibility programs for high energy demand customers (2026 Acts, chapters 377 and 378)", u: "https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/" },
    dc_pwc: { g: REG, t: "Court of Appeals of Virginia: Board of County Supervisors of Prince William County v. Oak Valley Homeowners Association (the Digital Gateway rezonings), March 31, 2026", u: "https://www.vacourts.gov/opinions/opncavwp/1584254.pdf" },
    dc_pwcpage: { g: REG, t: "Prince William County: PW Digital Gateway (county page, update of August 5, 2026)", u: "https://www.pwcva.gov/department/planning-office/pw-digital-gateway" },
    dc_sccgs5: { g: REG, t: "Virginia State Corporation Commission: news release on its order in Dominion's 2025 biennial review (GS-5), November 25, 2025", u: "https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html" },
    dc_sccfacts: { g: REG, t: "Virginia State Corporation Commission: SCC Data Center Initiatives fact sheet, posted February 24, 2026", u: "https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/fact-sheets/scc-data-center-initiatives-02-2026.pdf" },
    dc_sccmerger: { g: REG, t: "Virginia State Corporation Commission: Dominion and NextEra merger updates, updated December 8, 2026", u: "https://www.scc.virginia.gov/about-the-scc/dominion-nextera-merger-updates/" },
    dc_dhcd: { g: REG, t: "Virginia Department of Housing and Community Development: Codes (undated page)", u: "https://www.dhcd.virginia.gov/codes" },
    dc_uptier: { g: REG, t: "Uptime Institute: Tier Certification (undated page)", u: "https://uptimeinstitute.com/tier-certification" },
    dc_soc2: { g: REG, t: "AICPA and CIMA: SOC Suite of Services page, with items to December 7, 2026", u: "https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services" },
    dc_p11002: { g: REG, t: "Federal Register: Proclamation 11002 on semiconductors, signed January 14, 2026, published January 20, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm" },
    dc_p11021: { g: REG, t: "Federal Register: Proclamation 11021 on aluminum, steel and copper, signed April 2, 2026, published April 9, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm" },
    dc_p11032: { g: REG, t: "Federal Register: Proclamation 11032 on aluminum, steel and copper, signed June 1, 2026, published June 4, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm" },
    dc_ieepa: { g: REG, t: "Supreme Court of the United States: Learning Resources, Inc. v. Trump, No. 24-1287, decided February 20, 2026 (list of the term's opinions)", u: "https://www.supremecourt.gov/opinions/slipopinion/25" },
    dc_salestax: { g: REG, t: "Code of Virginia § 58.1-609.3: sales and use tax exemptions, items (18) and (19) for data center equipment (current text)", u: "https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/" },
    dc_electax: { g: REG, t: "Commonwealth of Virginia: Item 3-5.24 of House Bill 30, the data center electricity consumption tax (2026 Special Session I)", u: "https://budget.lis.virginia.gov/item/2026/2/HB30/Chapter/3/3-5.24/" },
    dc_taxslides: { g: REG, t: "Virginia General Assembly, Joint Subcommittee on Tax Policy: 2026 budget language on data centers and background (staff slides), August 19, 2026", u: "https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No2_Overview%20Jt.%20Tax%20Sub%20Data%20Center.pdf" },
    dc_genlaw: { g: REG, t: "Code of Virginia § 10.1-1322.6: permits for data centers and emission limits for their generators (2026 Acts, chapter 397)", u: "https://law.lis.virginia.gov/vacode/title10.1/chapter13/section10.1-1322.6/" },
    dc_cbpchip: { g: REG, t: "US Customs and Border Protection: message 67400472 on the duty on certain advanced chips, January 14, 2026", u: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318" },
    dc_cbpmetal: { g: REG, t: "US Customs and Border Protection: message 68855869 with the lists for the steel, aluminum and copper duties, June 5, 2026", u: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d" },
    dc_cbp301: { g: REG, t: "US Customs and Border Protection: message 69326983 on the Section 301 forced labor duties, July 2026", u: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887" },
    dc_china301: { g: REG, t: "Federal Register: Continuation of Actions, the older Section 301 duties on China, October 7, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20510.htm" },
    dc_canada338: { g: REG, t: "Federal Register: Proclamation 11076 on the additional duties on products of Canada, signed October 23, 2026, published October 30, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-10-30/html/2026-22292.htm" },
    // Employers' and other companies' own results, pages and postings
    dc_amzn: { g: OWN, t: "Amazon: Third Quarter 2026 Results, October 29, 2026", u: "https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx" },
    dc_amzn10q: { g: OWN, t: "Amazon: Form 10-Q for the quarter ended September 30, 2026 (performance obligations), filed October 30, 2026", u: "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm" },
    dc_awsprice: { g: OWN, t: "AWS: Pricing (undated page, read December 23, 2026)", u: "https://aws.amazon.com/pricing/" },
    dc_msft: { g: OWN, t: "Microsoft Investor Relations: fiscal 2027 first quarter earnings call, October 28, 2026", u: "https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1" },
    dc_meta: { g: OWN, t: "Meta: Third Quarter 2026 Results, October 21, 2026", u: "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx" },
    dc_amt: { g: OWN, t: "American Tower: third quarter 2026 earnings release (Form 8-K, Exhibit 99.1), October 27, 2026", u: "https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm" },
    dc_coresite: { g: OWN, t: "CoreSite: newsroom, with items from September 25, 2025 to September 1, 2026", u: "https://www.coresite.com/news" },
    dc_vantage: { g: OWN, t: "Vantage Data Centers: home page (undated)", u: "https://vantage-dc.com/" },
    dc_nbprice: { g: OWN, t: "Nebius: prices (undated page, read December 23, 2026)", u: "https://nebius.com/prices" },
    dc_nbms: { g: OWN, t: "Nebius Group: Form 6-K on the Microsoft agreement, September 8, 2025", u: "https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_6k.htm" },
    dc_nbq3: { g: OWN, t: "Nebius: third quarter 2026 financial results, November 12, 2026", u: "https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results" },
    dc_crwv: { g: OWN, t: "CoreWeave: third quarter 2026 results, November 10, 2026", u: "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx" },
    dc_ovh: { g: OWN, t: "OVHcloud: fiscal 2026 annual results, October 20, 2026", u: "https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf" },
    dc_lumen: { g: OWN, t: "Lumen Technologies: third quarter 2026 results, November 4, 2026", u: "https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx" },
    dc_lumensale: { g: OWN, t: "Lumen Technologies: sale of the consumer fiber business to AT&T completed, February 2, 2026", u: "https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx" },
    dc_blze: { g: OWN, t: "Backblaze: third quarter 2026 financial results, November 2, 2026", u: "https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx" },
    dc_b2price: { g: OWN, t: "Backblaze: B2 Cloud Storage pricing (undated page, read December 23, 2026)", u: "https://www.backblaze.com/cloud-storage/pricing" },
    dc_mu: { g: OWN, t: "Micron: record results for the first quarter of fiscal 2027, December 17, 2026", u: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx" },
    dc_murem: { g: OWN, t: "Micron: prepared remarks for the fiscal first quarter 2027 earnings call, December 17, 2026", u: "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf" },
    dc_mu10q: { g: OWN, t: "Micron: Form 10-Q for the quarter ended December 3, 2026 (product descriptions), signed December 17, 2026", u: "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf" },
    dc_mumanassas: { g: OWN, t: "Micron: manufacturing expansion in Manassas, Virginia, May 22, 2026", u: "https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx" },
    dc_crucial: { g: OWN, t: "Micron: exit from the Crucial consumer business, December 3, 2025", u: "https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx" },
    dc_legrand9m: { g: OWN, t: "Legrand: results for the first nine months of 2026, November 5, 2026", u: "https://www.legrand.com/en/news/release-first-nine-months-2026" },
    dc_girtz: { g: OWN, t: "Legrand: acquisition of Girtz Industries, June 10, 2026", u: "https://www.legrand.com/en/news/legrand-announces-acquisition-girtz-industries-us" },
    dc_jobcoresite: { g: OWN, t: "CoreSite: Data Center Capacity Analyst posting, Reston, saved December 15, 2026", u: "https://jobs.coresite.com/jobs/18297412-data-center-capacity-analyst" },
    dc_jobvantage: { g: OWN, t: "Vantage Data Centers: Data Infrastructure and Systems Specialist posting (saved copy of December 15, 2026)", u: "https://github.com/austin931114/job-search/blob/main/career-data/jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md" },
    dc_jobvultr: { g: OWN, t: "Vultr: Forward Deployed Engineer posting, saved December 22, 2026", u: "https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180" },
    dc_jobnebius: { g: OWN, t: "Nebius: Logistics Planning Specialist posting, saved December 22, 2026", u: "https://careers.nebius.com/job?gh_jid=5032878101" },
    dc_jobmsft: { g: OWN, t: "Microsoft: Site Procurement Manager posting, saved December 22, 2026", u: "https://apply.careers.microsoft.com/careers/job/1970393557070157" },
    // Industry data
    dc_cbre: { g: DATA, t: "CBRE: North America Data Center Trends H1 2026, August 27, 2026", u: "https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026" },
    dc_jll: { g: DATA, t: "JLL: North America data centers report, midyear 2026, August 11, 2026", u: "https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers" },
    dc_tfdram: { g: DATA, t: "TrendForce: global DRAM revenue rises 24.5% in the third quarter of 2026, December 1, 2026", u: "https://www.trendforce.com/presscenter/news/20261201-13333.html" }
  });

  G.ideas.push(
    { same: "industry#dc-rules", imp: "more", t: "Data centers: power, not land, limits growth in Northern Virginia",
      d: "Loudoun County's data centers draw at least 3 gigawatts (GW); since March 18, 2025 new ones need a vote of the county board, and on November 17, 2026 the board paused those votes for up to 12 months [[dc_lcenergy dc_lcstd dc_lcpause]]. PJM's base capacity auctions cleared at the price cap four times in a row, and the latest, posted December 22, 2026, came up 16,313 megawatts (MW) short [[dc_pjm2627 dc_pjm2728 dc_pjm2829 dc_pjm2930]]. From January 1, 2027, Dominion's GS-5 rate bills customers of 25 MW or more for at least 85% of the demand they contract for transmission and distribution and 60% for generation, even if they draw less [[dc_sccgs5]]; the Supreme Court of Virginia upheld it in an opinion of December 23, 2026 (the court's own text; no news report yet) [[dc_gs5]]." },
    { same: "industry#dc-new", imp: "more", t: "Data centers: AI spending is enormous, and long contracts back it",
      d: "For 2026, Amazon expects about $220 billion of cash capital spending and Microsoft about $170 billion [[dc_amzn dc_msft]]. Much of the demand is under long contracts: Nebius has about $17.4 billion from Microsoft through 2031, and CoreWeave had about $132.5 billion of backlog on September 30, 2026 [[dc_nbms dc_crwv]]. Microsoft said its estimate came in lower because capacity leased from others was delayed, so the risk now sits in delivery: power, equipment and memory [[dc_msft]]." },
    { imp: "more", t: "Data centers: memory is the other bottleneck",
      d: "Micron's revenue for the quarter that ended December 3, 2026 was $63.61 billion, up 366% from a year earlier, at an 87.0% gross margin on its adjusted (non-GAAP) basis, and its HBM is sold out for 2027 [[dc_mu dc_murem]]. TrendForce forecast conventional DRAM contract prices up another 10% to 15% in the fourth quarter of 2026 [[dc_tfdram]]. Prices downstream rose too: OVHcloud adjusted its prices for rising memory and storage costs, and Backblaze raised its pay-as-you-go storage price from May 1, 2026 [[dc_ovh dc_blze]].",
      same: "industry#dc-money" }
  );

  G.topics.push(
    {
      id: "dc-money",
      group: "dc",
      imp: "more",
      title: "How the money flows: landlords, clouds, networks and chips",
      terms: ["neocloud", "take-or-pay", "colo-pricing", "flat-rate-power", "cross-connect", "vacancy", "ana-rpo"],
      see: "support#t-y-product hire#t-manager",
      what: "Everyone here sells scarce capacity that is slow to build, mostly on long contracts: power in a building (CoreSite, Vantage), GPUs (Vultr, Nebius), cloud servers and storage (OVHcloud, Backblaze), fiber (Lumen), and memory and electrical equipment (Micron, Legrand). The **hyperscalers**, the largest cloud companies, such as Amazon and Microsoft, set the pace.",
      why: "This group has 11 employers in the tracker, including the AWS Support Engineer II interview. Of its 15 saved postings, 10 name AI, 10 data centers, 8 Python, 6 supply chain, 5 SQL, 5 capacity and 4 GPUs, and none names a standard. So the industry question here is about the business: who pays whom, and what limits growth. [[count]]",
      table: {
        head: ["Metric", "Formula or meaning", "A real number, with its date"],
        rows: [
          ["Vacancy", "Empty MW / all MW in a market (1 MW = 1,000 kW)", "Northern Virginia 0.2%, first half of 2026 (CBRE), when 80.4% of the capacity under construction in CBRE's main markets was already committed [[dc_cbre]]; North America 1%, midyear 2026 (JLL) [[dc_jll]]"],
          ["Colocation revenue", "Monthly fees for reserved power and space, plus cross connects", "American Tower's data centers (CoreSite): $313 million in the third quarter of 2026, up 17.4%, at a 53% operating margin [[dc_amt]]"],
          ["GPU allocation", "GPU hours rented / GPU hours available", "Nebius on-demand list price per GPU hour, December 23, 2026: H100 $4.50, B200 $8.50 [[dc_nbprice]]"],
          ["Backlog (remaining performance obligations)", "Signed revenue not yet earned", "Amazon about $578 billion, mostly AWS, September 30, 2026 [[dc_amzn10q]]; CoreWeave about $132.5 billion, same date, which also counts other committed amounts [[dc_crwv]]; Micron about $172 billion, with 29 take-or-pay agreements, December 2026 [[dc_murem]]"],
          ["Capital spending (capex)", "Money spent on buildings and equipment", "Plans for 2026: Amazon about $220 billion in cash, not counting finance leases (long equipment and building leases) [[dc_amzn]]; Microsoft about $170 billion for the calendar year, finance leases included [[dc_msft]]; Meta $135 billion to $145 billion, finance lease payments included [[dc_meta]]"]
        ]
      },
      more: [
        "**How data, AI and support work here.** Data jobs make records agree: Vantage turns meter readings stored in PostgreSQL and SQL Server into monthly power bills [[dc_jobvantage]], and CoreSite keeps its space and power inventory with Tableau or Power BI reports [[dc_jobcoresite]]. Vultr's forward deployed engineers answer strategic customers within 5 minutes, around the clock [[dc_jobvultr]].",
        "**DRAM, HBM and NAND (More important at Micron).** DRAM is fast working memory that loses its data when the power goes off; HBM (high-bandwidth memory) is DRAM stacked in layers for AI chips. NAND is flash storage that keeps data without power, used in SSDs (solid-state drives) [[dc_mu10q]]. In the quarter that ended December 3, 2026, DRAM was 73% of Micron's revenue, $46.5 billion, and NAND 26%, $16.6 billion [[dc_murem]].",
        "To fit the spoken answer to one employer, put its sentence from \"One sentence for each employer\" in place of the sentence that starts \"That money flows\".",
        {
          title: "One sentence for each employer",
          head: ["Employer", "What it sells", "A sentence for your answer"],
          rows: [
            ["CoreSite", "Colocation and interconnection, 11 US markets", "\"At CoreSite, customers stay for interconnection, the cross connects and cloud on-ramps inside the building, and data center revenue grew 17% in the third quarter of 2026.\" [[dc_amt]]"],
            ["Vantage", "Hyperscale campuses, 64 MW to over 1 GW [[dc_vantage]]", "\"At Vantage, campuses of hundreds of megawatts are leased to hyperscalers, so accurate meter data and monthly power bills are the core of the customer relationship.\" [[dc_jobvantage]]"],
            ["Vultr", "Cloud servers and GPUs, 33 locations", "\"At Vultr, strategic customers run thousands of GPUs, so catching a failing GPU node within minutes is what keeps them.\" [[dc_jobvultr]]"],
            ["Nebius", "GPU hours and dedicated clusters [[dc_nbprice]]", "\"At Nebius, a deal like the 17.4 billion dollar Microsoft contract depends on getting hardware from Taiwan to the right site in the right week.\" [[dc_nbms dc_jobnebius]]"],
            ["OVHcloud US", "Private cloud, public cloud, web hosting", "\"At OVHcloud, public cloud grew 18.9% in fiscal 2026 with solid traction in the US, and prices were adjusted for rising memory and storage costs.\" [[dc_ovh]]"],
            ["Lumen", "Fiber networks for business customers [[dc_lumen]]", "\"At Lumen, since it sold its consumer fiber business to AT&T, growth comes from fiber routes for cloud and AI companies, with over 13.5 billion dollars of deals signed.\" [[dc_lumensale dc_lumen]]"],
            ["Backblaze", "B2 cloud storage, Computer Backup", "\"At Backblaze, storage costs 6.95 dollars per terabyte per month with free downloads up to three times the data stored, and B2 revenue grew 47% in the third quarter.\" [[dc_b2price dc_blze]]"],
            ["Micron, industrial engineer (Manassas)", "Memory chips; Manassas makes DDR4 and LPDDR4 [[dc_mumanassas]]", "\"At Micron, Manassas serves car, defense and industrial customers and has started 1-alpha DRAM production, so throughput and cycle time there matter.\""],
            ["Micron, AI product engineer", "DRAM, HBM and NAND memory chips [[dc_mu]]", "\"At Micron, record demand makes every engineering and planning decision worth more, so AI tools that teams actually adopt pay off quickly.\""],
            ["Legrand", "Electrical and digital building infrastructure", "\"At Legrand, data center sales grew close to 40% in the first nine months of 2026, not counting acquisitions or currency changes, so getting orders to data center customers on time is the job.\" [[dc_legrand9m]]"],
            ["Microsoft (site procurement)", "Azure; builds and runs its data centers [[dc_jobmsft]]", "\"At Microsoft, about 170 billion dollars of capital spending in 2026 means every campus, including Dulles and Manassas, needs materials bought and delivered on the construction schedule.\" [[dc_msft]]"],
            ["AWS (Support Engineer II)", "Cloud services that customers rent [[dc_amzn]]", "\"At AWS, sales grew 39% in the third quarter of 2026 to 46 billion dollars, so I expect support and delivery teams to keep growing with customers' AI workloads.\" [[dc_amzn]]"]
          ]
        }
      ],
      breaks: [
        "Talking only about buildings and land. Growth here is limited by power, equipment and memory.",
        "Mixing up reserved (contracted) power with used (drawn) power. Bills, capacity reports and GS-5 all turn on that gap.",
        "Quoting a market number without its firm and date: CBRE's 0.2% is Northern Virginia, and JLL's 1% is all of North America [[dc_cbre dc_jll]].",
        "Calling Nebius or Vultr a hyperscaler. They are neoclouds, and Microsoft is a Nebius customer [[dc_nbms]]."
      ],
      checks: [
        "Read the employer's newest quarterly release, or a private company's newsroom, and note one number with its date.",
        "Go deeper where the job needs it: \"Data center power and cooling\", \"Capacity planning\", \"Lead times, stock, MRP and shortages\", \"Data center construction and commissioning\" or \"Industrial engineering and chip fabs\"."
      ],
      next: [
        { q: "\"How does a cloud like AWS earn its money?\"", a: "It rents computing, storage and other services from data centers it builds or leases. Most are pay-as-you-go, and Savings Plans charge less for committed use [[dc_awsprice]]. In Q3 2026, AWS sales were $46.0 billion, up 39% in a year, and operating income $17.8 billion, up from $11.4 billion [[dc_amzn]]. Amazon's backlog, mostly AWS, was about $578 billion on September 30, 2026, over about 6 years on average [[dc_amzn10q]]; it expects about $220 billion of 2026 cash capital spending [[dc_amzn]]." },
        { q: "\"Why does interconnection matter to us?\"", a: "Cross connects and cloud on-ramps make a building hard to leave, because a customer that moves loses its direct links. Most of CoreSite's 2026 news is new links, such as AWS 400G Direct Connect in Chicago [[dc_coresite]]." }
      ],
      q: "\"What do you know about our industry?\"",
      a: "Here is my view. AI now drives the demand for computing, and the hardest limits are power and memory, not land. In Loudoun County, Virginia, data centers draw at least 3 gigawatts, and the county board, which now votes on each new data center, paused those votes in November 2026. PJM, which runs the regional grid, cleared four base capacity auctions in a row at the price cap, and the latest, in December 2026, fell about 16 gigawatts short of its target. Amazon expects about 220 billion dollars of capital spending in 2026, and Microsoft about 170 billion. That money flows to campus builders, colocation providers, GPU clouds, fiber networks and memory makers. Memory is the other tight link: Micron's quarterly revenue more than quadrupled in a year, and its HBM is sold out for 2027. So the work that matters is forecasting capacity, buying long-lead equipment early, and billing and supporting customers well. That is where my data and AI skills fit.",
      short: "AI now drives the demand for computing, and the hardest limits are power and memory, not land. Amazon expects about 220 billion dollars of capital spending in 2026, while the regional grid's December 2026 capacity auction fell about 16 gigawatts short and Micron's high-bandwidth memory is sold out for 2027. So the work that matters is forecasting capacity, buying long-lead equipment early, and billing and supporting customers well.",
      points: ["**The limits.** AI drives demand, and power and memory, not land, hold it back.", "**Power.** PJM's last four base capacity auctions cleared at the price cap, and the December 2026 one fell about 16 gigawatts short.", "**The money.** Amazon expects about 220 billion dollars of 2026 capital spending, and Microsoft about 170 billion.", "**Memory.** In the quarter to December 3, 2026, Micron's revenue more than quadrupled in a year, and its HBM is sold out for 2027.", "**Where you fit.** Forecast capacity, buy long-lead equipment early, and bill and support customers well."],
      basis: "sample",
      s: "dc_lcenergy dc_lcpause dc_pjm2627 dc_pjm2728 dc_pjm2829 dc_pjm2930 dc_amzn dc_msft dc_mu dc_murem"
    },
    {
      id: "dc-rules",
      group: "dc",
      imp: "more",
      title: "The rules: Virginia power and land first, standards second",
      terms: ["minimum-demand-charge", "capacity-auction", "contracted-capacity", "tier", "pue", "soc-2-report"],
      what: "Rules matter in this order: first Northern Virginia's power and land rules, which decide when capacity can be sold and what reserved power costs; then the audit reports customers ask for, such as SOC 2; then facility words, such as Uptime tiers. The last two need only two sentences each.",
      why: "None of the 15 saved postings for the 11 employers in this group names a standard, while 10 name data centers, 5 capacity and 4 electrical power. So study time goes to the power and land rules, which change every few months, and the standards get two sentences each. [[count]]",
      table: {
        head: ["Rule", "What it is, as of December 2026", "What it means for you"],
        rows: [
          ["Dominion's GS-5 rate class (More important)", "From January 1, 2027, Dominion customers of 25 MW or more with a load factor (average use / peak use) of 75% or more pay for the higher of actual demand or a share of contracted demand: 85% for transmission and distribution and 60% for generation, under the State Corporation Commission's (SCC) order of November 25, 2025 [[dc_sccgs5]]. The minimum covers existing customers too, except those served since before 2016; new customers sign 14-year contracts [[dc_sccfacts]]. The Supreme Court of Virginia upheld the order on December 23, 2026 (the court's own opinion; no news report found yet) [[dc_gs5]].", "Reserved but unused power costs money, so power forecasts matter more."],
          ["PJM capacity auctions (More important)", "PJM, which runs the grid for 13 states including Virginia, buys power plant capacity for future years, priced per MW-day. Four base auctions in a row cleared at the price cap; the latest, posted December 22, 2026, was 16,313 MW short [[dc_pjm2627 dc_pjm2728 dc_pjm2829 dc_pjm2930]].", "Power costs rise, and new sites may wait for power."],
          ["Loudoun County zoning (More important)", "Since March 18, 2025, a new data center needs a special exception, a Board of Supervisors vote, instead of being allowed by right [[dc_lcstd]]. On November 17, 2026 the Board paused votes on data center and substation applications for up to 12 months, until new standards pass, expected in summer 2027 [[dc_lcpause]].", "Each new site needs a public vote, which adds time."]
        ]
      },
      more: [
        "**Standards (Less important).** Uptime tier certification covers a design (TCDD), a finished building (TCCF) or how a site is run (TCOS), so \"designed to Tier III\" may mean drawings only [[dc_uptier]]. SOC 2 is an auditor's report on a provider's controls, with draft 2027 criteria dated November 16, 2026 [[dc_soc2]]. For Tiers, PUE and the 80% rule, see \"Data center power and cooling\".",
        "**Background check (Less important).** Microsoft's posting asks for one [[dc_jobmsft]]."
      ],
      breaks: [
        "Reciting standards when the question is about power or approvals; no saved posting names one [[count]].",
        "Quoting 80% for GS-5 transmission and distribution. One witness in the court opinion used 80%, but the SCC's order set 85% [[dc_gs5 dc_sccgs5]].",
        "Calling the Loudoun pause a moratorium. The county says state law allows none; the pause delays votes within the 12 months that the law allows [[dc_lcland dc_lcpause]]."
      ],
      checks: [
        "Read PJM's newest auction post and Loudoun's newest data center news, and note one date from each [[dc_pjm2930 dc_lcpause]].",
        "For a billing or capacity job, work the GS-5 example aloud: 100 MW contracted and 50 MW drawn is billed on 60 MW for generation and 85 MW for transmission and distribution [[dc_sccgs5]]."
      ],
      next: [
        { q: "\"What does GS-5 change for a colocation provider like us?\"", a: "From 2027 the utility bills a large site for most of the power it reserves [[dc_sccgs5]]: the same contracted-versus-drawn gap the provider already manages with its customers." },
        { q: "\"Why doesn't PJM just buy more power?\"", a: "It is trying: a one-time backstop purchase of about 6,800 MW of new supply, on contracts of up to 15 years, has results due May 10, 2027 [[dc_pjmamend]], if FERC approves it in time for a March start [[dc_pjm2930]]." }
      ],
      q: "\"What does Dominion's new GS-5 rate mean for this role?\"",
      a: "GS-5 is Dominion's new rate class for customers of 25 megawatts or more that run at a load factor of 75% or more. Load factor is average use divided by peak use, and data centers run nearly flat, so most of them qualify. It starts on January 1, 2027, and in an opinion dated December 23, 2026 the Supreme Court of Virginia upheld the order that created it. Each month, a customer pays for the higher of its actual demand or a set share of the demand it contracted: 85% for transmission and distribution, and 60% for generation. New customers also sign 14-year contracts. So power that is reserved but not used now costs money. For this role, that makes the forecast behind every power contract worth more. In billing, I would check that each minimum charge matches the contract. In capacity planning, I would track contracted against drawn power for each site, and flag any site whose draw stays far below what it reserved.",
      short: "It makes reserved but unused power cost money, so power forecasts matter more. GS-5 is Dominion's rate class for customers of 25 megawatts or more that run nearly flat, as data centers do. From January 1, 2027, they pay for the higher of actual demand or a share of contracted demand: 85% for transmission and distribution, 60% for generation. So I'd track contracted against drawn power and check each minimum charge against the contract.",
      points: ["**Who it covers.** Dominion customers of 25 megawatts or more with a load factor of 75% or more.", "**When.** It starts January 1, 2027, and the Supreme Court of Virginia upheld it on December 23, 2026.", "**What they pay.** The higher of actual demand or 85% (transmission and distribution) and 60% (generation) of contracted demand.", "**What it means.** Power reserved but not used costs money, so the forecast behind each contract is worth more.", "**In this job.** Match each minimum charge to its contract, and flag sites that draw far below what they reserved."],
      basis: "know",
      s: "dc_sccgs5 dc_sccfacts dc_gs5",
      deep: [
        "**The four base auctions at the cap:** 2026/2027 at $329.17 per MW-day (posted July 22, 2025); 2027/2028 at $333.44, 6,623 MW short (December 17, 2025); 2028/2029 at $325, 6,831 MW short (July 14, 2026); and 2029/2030 at $337.83, 16,313 MW short, with a 7.1% reserve margin against a 20.4% target (December 22, 2026). The cap differed each year [[dc_pjm2627 dc_pjm2728 dc_pjm2829 dc_pjm2930]].",
        "**Why Dominion asked for GS-5:** by July 2025 it had signed agreements with data center customers asking for over 40 GW, more than twice the current need of its whole system, and it expects about $40 billion of infrastructure costs over five years. The minimum charges protect other customers from paying for grid built for a customer that then uses less or leaves [[dc_gs5]].",
        "**Shopping customers:** customers above 5 MW may buy power from a competitive supplier. They still pay the minimum demand charges, but the PJM capacity costs that they already pay through that supplier come off the generation charge [[dc_gs5]].",
        "**PJM's rules for large loads (Less important):** the PJM Board's plan of January 16, 2026 would connect large new loads that bring no power of their own on the condition that they can be cut off in emergencies [[dc_pjmplan]]. Rules filed on November 16, 2026 would make loads of 50 MW or more ride through voltage and frequency dips, meaning stay connected, from January 16, 2027 if approved [[dc_pjmload]].",
        "**Virginia's 2026 laws (Less important):** a locality must require a site assessment, including sound at homes and schools within five hundred feet, before it approves a facility that needs 100 MW or more [[dc_siting]]. By January 15, 2027, Dominion and Appalachian Power must file voluntary programs in which customers of 25 MW or more, with a load factor of 75% or more, cut their load at peak times. Payment is optional [[dc_flex]].",
        "**Virginia's rules on water and noise (Less important):** under the state's 2026 budget, new data centers in the Eastern Virginia groundwater area, and all data centers in areas that are short of cooling water, have to show that they use as little water for cooling as they can. The Department of Environmental Quality has to write noise rules for data centers, and the State Corporation Commission collects data on their energy, water and generators [[dc_taxslides]].",
        "**Executive Order 22 of September 18, 2026 (Less important):** state agencies may not sign new secrecy agreements that hide material facts about a proposed data center, and the state's economic development agency gives no site-readiness or fast-permit help to new projects of 25 MW or more. Most of its other parts are studies and rules due in 2027 [[dc_eo22]].",
        "**Virginia's sales tax exemption (Less important):** a qualifying data center pays no state or local sales tax on computer equipment, chillers and backup generators. The standard test is $150 million of new investment and 50 new jobs, and the exemption runs through June 30, 2035. A company that invests $35 billion and creates 1,000 jobs can keep it to 2040, and one with $100 billion and 2,500 jobs to 2050 [[dc_salestax]]. It was worth $1.94 billion in fiscal 2025, state and local tax together, up from $903.5 million in fiscal 2023 [[dc_taxslides]].",
        "**Virginia's data center electricity tax (More important):** from July 1, 2026 to June 30, 2028, data centers in Virginia pay $0.011 for each kilowatt-hour they use. It is a line of its own on the power bill. A steady 100 MW costs about $9.6 million a year. The first collection was in September 2026. The state's general fund keeps at most $600 million a year, and the rest is paid back in proportion [[dc_electax dc_taxslides]].",
        "**Generator Tiers are not Uptime tiers (Less important):** Tier 4 is an emission standard for engines. For a data center that applies for an air permit on or after July 1, 2026, Virginia law requires the emission limit of each generator to be at or below that of a Tier 4 equivalent engine [[dc_genlaw]].",
        "**What the Loudoun pause covers:** it is retroactive to September 15, 2026 and could affect 33 active applications. It does not cover the Route 28 Tax District or applications that county staff decide, and developers can still apply while staff keep reviewing [[dc_lcpause]].",
        "**Why Loudoun moves carefully:** data centers paid $1.2 billion of property tax in fiscal 2026, 39% of the county budget [[dc_lcdash]].",
        "**An approval can be undone:** on March 31, 2026 the Court of Appeals of Virginia agreed that three Prince William County rezonings for up to 37 data centers, the Digital Gateway, were void from the start, because the county's notice for the public hearing broke state law [[dc_pwc]]. The county says that after a further Court of Appeals order of July 29, 2026, the land went back to the zoning it had before the vote [[dc_pwcpage]].",
        "**Code editions (Less important):** Virginia still enforces the 2020 National Electrical Code through its 2021 building code, in effect since January 18, 2024 [[dc_dhcd]]."
      ]
    },
    {
      id: "dc-new",
      group: "dc",
      imp: "more",
      title: "What changed: AI money, memory and power, 2025 to 2026",
      terms: ["hbm", "capacity-auction", "minimum-demand-charge", "hts"],
      what: "Three things changed in 2025 and 2026: AI spending kept climbing, memory became a bottleneck, and power became the hard limit in Northern Virginia, where approvals slowed and reserved power began to cost money. Tariffs and a few deals changed costs and some employers.",
      why: "These changes reach all 11 employers in this group: the clouds buy memory and power, the landlords sell power, and the suppliers ship into the build-out. AI is named in 10 of the 15 saved postings and supply chain in 6, so have one change ready, with its date and what it means for the employer. [[count]]",
      table: {
        head: ["Date", "What changed", "What it means"],
        rows: [
          ["March 18, 2025", "Loudoun: new data centers need a board vote instead of being allowed by right [[dc_lcstd]]", "A public vote for each site"],
          ["January 15, 2026", "A 25% tariff on advanced chips in two narrow ranges of performance; chips for US data centers with more than 100 MW of new load for AI are exempt [[dc_p11002 dc_cbpchip]]", "Check the chip, the site and the use before pricing"],
          ["February 2, 2026", "Lumen completed the $5.75 billion sale of its consumer fiber business to AT&T [[dc_lumensale]]", "Lumen now sells mainly to businesses"],
          ["April 6, 2026", "Section 232 tariffs (import taxes for national security) on steel, aluminum and copper now apply to the full value of listed goods [[dc_p11021]]", "Metal-heavy gear costs more to import"],
          ["July 1, 2026", "Virginia's data center electricity tax began: $0.011 per kilowatt-hour, until June 30, 2028 [[dc_electax]]", "A steady 100 MW costs about $9.6 million a year"],
          ["October 28 and 29, 2026", "Microsoft expects about $170 billion of 2026 capital spending, lower than planned because leased capacity was late; Amazon about $220 billion [[dc_msft dc_amzn]]", "Delivery, not demand, is the limit"],
          ["November 17, 2026", "Loudoun paused votes on data center and substation applications for up to 12 months [[dc_lcpause]]", "Few new approvals before summer 2027"],
          ["December 17, 2026", "Micron: $63.61 billion of quarterly revenue, up 366%, and HBM sold out for 2027 [[dc_mu dc_murem]]", "Memory stays scarce and costly"],
          ["December 22, 2026", "PJM's 2029/2030 auction cleared at the cap, 16,313 MW short [[dc_pjm2930]]", "Power for new sites stays scarce"],
          ["December 23, 2026", "The Supreme Court of Virginia upheld the SCC order that set Dominion's GS-5 rate, which starts January 1, 2027 (the court's own opinion; no news report found yet) [[dc_gs5]]", "Unused reserved power costs money"]
        ]
      },
      more: [
        "**Why memory got scarce (More important).** Each HBM3E bit takes about 3 times the wafer area of a standard DRAM bit, so HBM squeezes ordinary memory [[dc_murem]], and long-term agreements with price ceilings cover nearly half of DRAM purchases [[dc_tfdram]].",
        "**Dates to watch in 2027:** GS-5 bills start January 1 [[dc_sccgs5]]; the State Corporation Commission's final order on the proposed NextEra and Dominion merger is due January 11 [[dc_sccmerger]]; PJM's backstop results are due May 10 [[dc_pjmamend]]; Loudoun's new standards are expected in the summer [[dc_lcpause]]."
      ],
      breaks: [
        "Reading Microsoft's lower estimate as weak demand: it named delays in leased capacity, and Azure grew 48% that quarter [[dc_msft]].",
        "Adding up the three capital spending figures: Amazon gives cash spending, and Meta's figure includes finance lease payments [[dc_amzn dc_meta]].",
        "Treating the February 20, 2026 ruling on IEEPA, an emergency powers law, as the end of tariffs. The Section 232 tariffs rest on a different law [[dc_ieepa]]."
      ],
      checks: [
        "Look for news after December 23, 2026: the employer's newest results, PJM's next post and Micron's next quarter.",
        "Pick the one change that touches this employer most, and say what it means for them in one sentence."
      ],
      next: [
        { q: "\"Does the memory shortage touch a cloud like ours?\"", a: "Yes, because every server holds memory. OVHcloud adjusted its prices for rising RAM and storage costs and secured the parts it needs for fiscal 2027 [[dc_ovh]]." },
        { q: "\"Which tariffs touch our equipment?\"", a: "It depends on the part and on where it comes from. Under the metal duty, Section 232, large transformers pay 15% in all, and smaller ones and power cable 25% [[dc_p11021 dc_p11032 dc_cbpmetal]]. Switchgear, UPS, batteries, diesel generator sets and empty cabinets mostly pay the forced labor duty of 10% or 12.5%, which spares servers, network gear, and goods that enter duty-free from Mexico or Canada under the USMCA [[dc_cbp301]]. No item pays both. Goods from China also pay the older Section 301 duties, and some panels and network gear from Canada 50% [[dc_china301 dc_canada338]]. I'd confirm the code and the origin with the customs broker before I quote." }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "Three things stand out to me. First, AI spending kept climbing. Amazon expects about 220 billion dollars of capital spending in 2026 and Microsoft about 170 billion, and Microsoft said its estimate came in lower because capacity leased from others was delayed. Second, memory became a bottleneck. Micron's revenue for the quarter that ended in early December was 63.6 billion dollars, more than four times a year earlier, and its HBM is sold out for 2027. Third, power became the hard limit in Northern Virginia. PJM's latest capacity auction, posted on December 22, 2026, came up about 16 gigawatts short, Loudoun paused its votes on new data centers in November, and in an opinion dated December 23, 2026 the Supreme Court of Virginia upheld Dominion's GS-5 rate, so from January 2027 large customers pay for most of the power they reserve. So I'd like to ask: how have those limits changed the way your team plans capacity?",
      short: "AI spending kept climbing, with Amazon expecting about 220 billion dollars for 2026. Memory became a bottleneck: in the quarter to early December 2026, Micron's revenue was more than four times a year earlier, and its HBM is sold out for 2027. And power became the hard limit in Northern Virginia: Loudoun paused votes on new data centers in November, and from January 2027 large customers will pay for most of the power they reserve.",
      points: ["**AI spending climbed.** Amazon expects about 220 billion dollars of 2026 capital spending, and Microsoft about 170 billion.", "**Delivery, not demand.** Microsoft's estimate came in lower because capacity leased from others was delayed.", "**Memory.** In the quarter to early December 2026, Micron's revenue more than quadrupled in a year, and its HBM is sold out for 2027.", "**Power.** PJM's December 2026 auction came up about 16 gigawatts short, and Loudoun paused votes on new data centers in November.", "**GS-5.** From January 2027 large Dominion customers pay for most of the power they reserve."],
      basis: "sample",
      s: "dc_amzn dc_msft dc_mu dc_murem dc_pjm2930 dc_lcpause dc_gs5 dc_sccgs5",
      deep: [
        "**Nebius and Microsoft (September 8, 2025):** a five-year contract worth about $17.4 billion through 2031, up to about $19.4 billion with more services, from Nebius's Vineland, New Jersey site [[dc_nbms]].",
        "**A support story from PJM:** on July 22 (the post gives no year; the context points to 2026), nearly 3.9 GW of data centers unexpectedly switched from the grid to their backup generators during a routine transmission disturbance, the largest such transfer in PJM's history, and it caused voltage swings. PJM serves about 10 GW of large computational load today and forecasts up to 30 GW more by 2030 [[dc_pjmload]].",
        "**Neocloud results:** Nebius had $980.8 million of revenue in the third quarter of 2026, up 571%, and spent $15.43 billion on capital projects in the first nine months [[dc_nbq3]]. CoreWeave had $3.66 billion of revenue, 1.7 GW of active power and 4.6 GW contracted, and expects $37 billion to $39 billion of 2026 capital spending [[dc_crwv]].",
        "**Micron's year:** on December 3, 2025 it said it would leave the Crucial consumer business to focus supply on large strategic customers [[dc_crucial]]. On May 22, 2026 it announced more than $2 billion for Manassas, where 1-alpha DRAM production has started [[dc_mumanassas]]. On December 16, 2026 Apple committed about $8.5 billion for 1-alpha LPDDR5X memory from Manassas, starting in 2028 [[dc_murem]].",
        "**Suppliers and storage:** Legrand bought Girtz Industries, which makes power pods and backup and behind-the-meter (on-site) generator systems for data centers, on June 10, 2026 [[dc_girtz]]. Backblaze raised its pay-as-you-go storage price from May 1, 2026 [[dc_blze]]."
      ]
    }
  );

  G.practice.push(
    { same: "industry#dc-money", level: "easy", imp: "more", q: "Data centers: What limits data center growth in Northern Virginia right now?",
      a: "Power delivery, not land. Loudoun's data centers already draw at least 3 GW [[dc_lcenergy]], and PJM's latest capacity auction came up 16,313 MW short [[dc_pjm2930]]. Space is nearly gone too: CBRE put Northern Virginia vacancy at 0.2% in the first half of 2026 [[dc_cbre]]." },
    { at: "ind-dc", level: "easy", imp: "more", q: "Data centers: A customer reserves 2 MW of colocation power at a made-up price of $150 per kW per month. What is the monthly charge, and does it fall if the servers draw only 1.2 MW?",
      a: "2 MW is 2,000 kW, and 2,000 x $150 = $300,000 a month. On a flat-rate contract it does not fall, because the customer pays for what it reserved. On a metered contract, the energy part of the bill follows the power actually used. The topic \"Capacity planning\" explains both models." },
    { at: "ind-dc", level: "medium", imp: "more", q: "Data centers: A GPU cloud has 1,000 GPUs and rents 612,000 GPU hours in a 30-day month. What is its allocation, and what does that number not tell you?",
      a: "1,000 GPUs x 720 hours = 720,000 GPU hours available, so 612,000 / 720,000 = 85% allocation. It counts rented hours, not how hard the customer's jobs use each GPU, which is a separate measure. Also ask how many GPUs were out of service for faults." },
    { same: "industry#dc-rules", level: "medium", imp: "more", q: "Data centers: Under Dominion's GS-5, a customer contracts 100 MW and draws 50 MW. On how many MW is it billed?",
      a: "On the higher of actual demand or a set share of contracted demand, figured separately: 85 MW for transmission and distribution (85% of 100) and 60 MW for generation (60% of 100), because 50 MW is below both minimums. Those are the shares in the State Corporation Commission's order of November 25, 2025 [[dc_sccgs5]]." },
    { at: "ind-dc", level: "medium", imp: "more", q: "Data centers: PJM's 2027/2028 capacity price was $333.44 per MW-day. What is that per MW-year, and who pays it?",
      a: "$333.44 x 366 = about $122,000 per MW-year, because the delivery year from June 2027 to May 2028 has a February 29 [[dc_pjm2728]]. The cost flows through utilities into power bills, and how much reaches one data center's bill depends on its utility and its contract." },
    { at: "ind-dc", level: "medium", imp: "more", q: "Data centers: Why did memory prices rise in 2025 and 2026?",
      a: "AI servers need far more DRAM and HBM, and each HBM3E bit takes about 3 times the wafer area of a standard DRAM bit, so HBM squeezes ordinary DRAM [[dc_murem]]. Big buyers locked in long-term agreements, which cover nearly half of purchase volume, and TrendForce forecast DRAM contract prices up another 10% to 15% in the fourth quarter of 2026 [[dc_tfdram]]." },
    { at: "ind-dc", level: "hard", imp: "less", q: "Data centers: Backblaze B2 charges $6.95 per TB per month, with free downloads up to 3 times the average data stored and 1 cent per GB after that. A customer stores 200 TB on average and downloads 800 TB in a month. What is the bill?",
      a: "Storage: 200 x $6.95 = $1,390. Free downloads: 3 x 200 = 600 TB, so 200 TB is billed. Taking 1 TB as 1,000 GB, that is 200,000 GB x 1 cent = $2,000. Total: $3,390, plus any paid API calls [[dc_b2price]]." },
    { same: "industry#dc-new", level: "hard", imp: "more", q: "Data centers: Microsoft lowered its 2026 capital spending estimate to about $170 billion. Does that mean demand for AI is falling?",
      a: "No. Microsoft named delays in capacity leased from third parties, and Azure grew 48% in the same quarter [[dc_msft]]. The risk has moved from demand to delivery: power, equipment, memory and approvals. That is why capacity, logistics and procurement jobs matter so much right now." }
  );
})();
