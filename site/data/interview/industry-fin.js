// Industry knowledge guide: fintech (payments, cards, BNPL and crypto; banks, credit unions, lending software, identity
// fraud vendors and home insurance). Facts from research/41-industry-knowledge-2026-12-23.md, checked 2026-12-23.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    // Regulators, laws and standards bodies
    fin_genius: { g: REG, t: "US Government Publishing Office: Public Law 119-27, the GENIUS Act, approved July 18, 2025", u: "https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm" },
    fin_occ: { g: REG, t: "OCC: Bulletin 2026-50, final rule implementing the GENIUS Act, October 21, 2026", u: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html" },
    fin_fdic_genius: { g: REG, t: "FDIC: Board approves final rule implementing the GENIUS Act, December 10, 2026", u: "https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act" },
    fin_fdic_affirm: { g: REG, t: "FDIC: Approval of the deposit insurance application of Affirm Bank, Henderson, Nevada, December 10, 2026", u: "https://www.fdic.gov/news/press-releases/2026/fdic-approves-deposit-insurance-application-affirm-bank-henderson-nevada" },
    fin_cfpb_bnpl: { g: REG, t: "CFPB: Buy Now, Pay Later products, compliance resources page, modified July 1, 2025", u: "https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/" },
    fin_withdraw: { g: REG, t: "Federal Register, 90 FR 20084: CFPB withdrawal of 67 guidance documents, May 12, 2025", u: "https://www.govinfo.gov/content/pkg/FR-2025-05-12/pdf/2025-08286.pdf" },
    fin_nydfs: { g: REG, t: "New York Department of Financial Services: draft Buy-Now-Pay-Later rules released, February 23, 2026", u: "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260223" },
    fin_nydfs_prop: { g: REG, t: "New York Department of Financial Services: proposed 3 NYCRR Part 423, Buy-Now-Pay-Later Lenders, text posted July 2026", u: "https://www.dfs.ny.gov/system/files/documents/2026/07/rp-bank-3nycrr-423-text.pdf" },
    fin_pci: { g: REG, t: "PCI Security Standards Council: Important updates for merchants validating to SAQ A, January 30, 2025", u: "https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a" },
    fin_vamp: { g: REG, t: "Visa: Visa Acquirer Monitoring Program (VAMP) fact sheet, May 2025", u: "https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf" },
    fin_sr262: { g: REG, t: "Federal Reserve, OCC and FDIC: SR 26-2, Revised Guidance on Model Risk Management, April 17, 2026", u: "https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm" },
    fin_sr262a: { g: REG, t: "Federal Reserve: SR 26-2 attachment, the text of the guidance, April 17, 2026", u: "https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf" },
    fin_regb_text: { g: REG, t: "Cornell Law School LII: 12 CFR 1002.9, notifications under Regulation B (adverse action notices)", u: "https://www.law.cornell.edu/cfr/text/12/1002.9" },
    fin_fcra: { g: REG, t: "Cornell Law School LII: 15 U.S.C. 1681m, duties of users taking adverse actions on the basis of consumer reports", u: "https://www.law.cornell.edu/uscode/text/15/1681m" },
    fin_regb26: { g: REG, t: "Federal Register, 91 FR 21620: CFPB final rule amending Regulation B, April 22, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-04-22/pdf/2026-07804.pdf" },
    fin_fincen_aml: { g: REG, t: "FinCEN: Proposed rule to reform anti-money laundering programs, April 7, 2026", u: "https://www.fincen.gov/news/news-releases/fincen-proposes-rule-fundamentally-reform-financial-institution-programs" },
    fin_boa: { g: REG, t: "FinCEN: Consent order with Bank of America, October 13, 2026", u: "https://www.fincen.gov/system/files/2026-10/BoA-Consent-Order-Execution-Final.pdf" },
    fin_sr265: { g: REG, t: "Federal Reserve and other agencies: SR 26-5, talking with customers about suspicious activity, September 2, 2026", u: "https://www.federalreserve.gov/supervisionreg/srletters/SR2605.htm" },
    fin_cip: { g: REG, t: "Code of Federal Regulations: 31 CFR 1020.220, Customer Identification Program rules for banks, 2025 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf" },
    fin_tin: { g: REG, t: "OCC, FDIC and NCUA, with FinCEN: order on taxpayer ID numbers from third-party sources, June 27, 2025", u: "https://www.fincen.gov/system/files/2025-06/CIP-TIN-Exemption-Order-final508.pdf" },
    fin_colorado: { g: REG, t: "Colorado General Assembly: SB26-189, which repeals and replaces the Colorado AI Act, signed May 14, 2026", u: "https://leg.colorado.gov/bills/SB26-189" },
    fin_naic_text: { g: REG, t: "NAIC: Model Bulletin on the Use of Artificial Intelligence Systems by Insurers, December 4, 2023", u: "https://content.naic.org/sites/default/files/inline-files/2023-12-4%20Model%20Bulletin_Adopted_0.pdf" },
    fin_naic: { g: REG, t: "NAIC: Adoption map of the AI model bulletin, December 3, 2026", u: "https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf" },
    fin_1071: { g: REG, t: "Federal Register, 91 FR 23530: Section 1071 small business lending final rule, May 1, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-05-01/pdf/2026-08494.pdf" },
    fin_sec_coin: { g: REG, t: "SEC: Release 2025-47 on dismissing the civil case against Coinbase, February 27, 2025", u: "https://www.sec.gov/newsroom/press-releases/2025-47" },
    fin_occ_coin: { g: REG, t: "OCC: Corporate Decision #1370, preliminary conditional approval of Coinbase National Trust Company, April 2, 2026", u: "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1370.pdf" },
    fin_fincen_cvc: { g: REG, t: "FinCEN: FIN-2019-G001, its rules applied to business models with convertible virtual currencies, May 9, 2019", u: "https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf" },
    fin_nfcu_order: { g: REG, t: "CFPB: Order terminating the Navy Federal Credit Union consent order, signed June 30, 2025 and filed July 1, 2025", u: "https://files.consumerfinance.gov/f/documents/cfpb_navy-federal-credit-union_termination-of-consent-order_2025-07.pdf" },
    fin_nfha: { g: REG, t: "US District Court for the District of Columbia: complaint in National Fair Housing Alliance v. CFPB, No. 1:26-cv-01820, filed May 27, 2026 (copy on NFHA's site)", u: "https://nationalfairhousing.org/wp-content/uploads/2026/05/1-NFHA-et-al-v.-CFPB-et-al.pdf" },
    fin_oliver: { g: REG, t: "US Court of Appeals for the Fourth Circuit: Oliver v. Navy Federal Credit Union, No. 24-1656, decided February 9, 2026", u: "https://www.ca4.uscourts.gov/opinions/241656.P.pdf" },
    // Employers' own filings, pages and postings
    fin_affirm_q1: { g: OWN, t: "Affirm: Fiscal Q1 2027 shareholder letter (quarter to September 30, 2026), November 5, 2026", u: "https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm" },
    fin_affirm_10k: { g: OWN, t: "Affirm: Form 10-K for fiscal 2026 (year to June 30, 2026)", u: "https://www.sec.gov/Archives/edgar/data/1820953/000162828026059279/afrm-20260630.htm" },
    fin_cof_q3: { g: OWN, t: "Capital One: Form 10-Q for the quarter to September 30, 2026", u: "https://www.sec.gov/Archives/edgar/data/927628/000092762826000152/cof-20260930.htm" },
    fin_cof_nov: { g: OWN, t: "Capital One: Monthly credit metrics for November 2026, Form 8-K exhibit", u: "https://www.sec.gov/Archives/edgar/data/927628/000092762826000166/ex991november2026creditmet.htm" },
    fin_cof_disc: { g: OWN, t: "Capital One: Capital One completes acquisition of Discover, May 18, 2025", u: "https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-discover/" },
    fin_cof_brex: { g: OWN, t: "Capital One: Capital One completes acquisition of Brex, April 7, 2026", u: "https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/" },
    fin_coin_q3: { g: OWN, t: "Coinbase: Form 10-Q for the quarter to September 30, 2026", u: "https://s27.q4cdn.com/397450999/files/content_files/Coinbase-Global_-Inc-Q3-2026-10Q.pdf" },
    fin_coin_call: { g: OWN, t: "Coinbase: Q3 2026 earnings call transcript, October 29, 2026", u: "https://s27.q4cdn.com/397450999/files/content_files/Q3_26-Earnings-Presentation-Transcript.pdf" },
    fin_coin_8k: { g: OWN, t: "Coinbase: Form 8-K on the theft of customer data, May 15, 2025", u: "https://www.sec.gov/Archives/edgar/data/1679788/000167978825000094/coin-20250514.htm" },
    fin_coin_10k: { g: OWN, t: "Coinbase: Form 10-K for 2025", u: "https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm" },
    fin_spreedly_price: { g: OWN, t: "Spreedly: Pricing page, no date on the page, read December 23, 2026", u: "https://www.spreedly.com/pricing" },
    fin_spreedly_about: { g: OWN, t: "Spreedly: About page, no date on the page, read December 23, 2026", u: "https://www.spreedly.com/about-us" },
    fin_spreedly_tok: { g: OWN, t: "Spreedly: How does payment tokenization work? (blog), December 3, 2026", u: "https://www.spreedly.com/blog/how-does-payment-tokenization-work" },
    fin_spreedly_winter: { g: OWN, t: "Spreedly: Winter Release, which introduced Composer, March 7, 2025", u: "https://www.spreedly.com/blog/spreedly-winter-release" },
    fin_spreedly_dodge: { g: OWN, t: "Spreedly: Spreedly acquires Dodgeball, September 15, 2025", u: "https://www.spreedly.com/blog/spreedly-acquires-dodgeball" },
    fin_spreedly_spring: { g: OWN, t: "Spreedly: Spring Release 2026, Composer 2.0, April 1, 2026", u: "https://www.spreedly.com/blog/spreedly-spring-release-2026" },
    fin_spreedly_composer: { g: OWN, t: "Spreedly: Introducing Composer, fraud and payment orchestration, October 21, 2026", u: "https://www.spreedly.com/blog/introducing-composer-fraud-and-payment-orchestration" },
    fin_dune_price: { g: OWN, t: "Dune: Pricing page, no date on the page, read December 23, 2026", u: "https://dune.com/pricing" },
    fin_bjak: { g: OWN, t: "BJAK: Malaysian site, home page, no date on the page, read December 23, 2026", u: "https://www.bjak.my/en" },
    fin_nfcu: { g: OWN, t: "Navy Federal Credit Union: About Navy Federal", u: "https://www.navyfederal.org/about.html" },
    fin_mlnk_10k: { g: OWN, t: "MeridianLink: Form 10-K for 2024", u: "https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm" },
    fin_mlnk_rel: { g: OWN, t: "MeridianLink: MeridianLink acquires Credit Mountain (press release, PDF), August 3, 2026", u: "https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf" },
    fin_socure_prod: { g: OWN, t: "Socure: Products page", u: "https://www.socure.com/products" },
    fin_socure_price: { g: OWN, t: "Socure: Pricing page, updated December 12, 2026", u: "https://www.socure.com/pricing" },
    fin_socure_q2: { g: OWN, t: "Socure: Q2 2026 results", u: "https://www.socure.com/resources/news-and-press/q2-2026-results" },
    fin_socure_qlarifi: { g: OWN, t: "Socure: Socure acquires Qlarifi, December 5, 2025", u: "https://www.socure.com/resources/news-and-press/socure-acquires-qlarifi" },
    fin_socure_effectiv: { g: OWN, t: "Socure on PR Newswire: Socure to acquire Effectiv for $136 million, October 24, 2024", u: "https://www.prnewswire.com/news-releases/socure-to-acquire-effectiv-for-136m-302286089.html" },
    fin_sentilink: { g: OWN, t: "SentiLink: Synthetic Fraud Score product page", u: "https://www.sentilink.com/product/synthetic" },
    fin_lendistry: { g: OWN, t: "Lendistry: About Lendistry", u: "https://lendistry.com/about/" },
    fin_socure_q3: { g: OWN, t: "Socure: Q3 2026 results, October 15, 2026", u: "https://www.socure.com/resources/news-and-press/q3-2026-results" },
    fin_kin_q3: { g: OWN, t: "Kin Insurance: Q3 2026 results, record policy sales, November 10, 2026", u: "https://www.kin.com/news/kin-q3-2026-record-policy-sales/" },
    fin_kin_webmcp: { g: OWN, t: "Kin Insurance: Kin becomes the first US home insurer to enable WebMCP for AI shopping, October 23, 2026", u: "https://www.kin.com/news/kin-enables-webmcp-ai-shopping/" },
    fin_sardine: { g: OWN, t: "Sardine: Home page", u: "https://www.sardine.ai/" },
    fin_job_cof: { g: OWN, t: "Capital One: Associate Data Scientist, US Card posting (McLean, Virginia), saved December 18, 2026", u: "https://www.capitalonecareers.com/job/mclean/associate-data-scientist-us-card/1732/103214378112" },
    fin_job_coin_dae: { g: OWN, t: "Coinbase: Data Analytics Engineer posting (remote, US), saved December 18, 2026", u: "https://www.coinbase.com/careers/positions/8447396?gh_jid=8447396" },
    fin_job_spreedly: { g: OWN, t: "Spreedly: Support Engineer posting, job board copy, saved December 21, 2026", u: "https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861" },
    fin_job_dune: { g: OWN, t: "Dune: Solutions Engineer posting, saved December 21, 2026", u: "https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5" },
    fin_job_bjak: { g: OWN, t: "BJAK: Applied AI Engineer, AI Finance Agent posting (remote, US), saved December 22, 2026", u: "https://jobs.ashbyhq.com/bjakcareer/b4b2a2a0-fe31-4ee8-9a41-dc4f87c62784" },
    fin_job_bjak_neo: { g: OWN, t: "BJAK: Applied AI Engineer posting for its AI neobank app (remote, US), saved December 21, 2026", u: "https://jobs.ashbyhq.com/bjakcareer/a88550fb-d5ce-4ecf-ba8a-9583629a02d7" },
    fin_job_socure: { g: OWN, t: "Socure: Data Scientist II, Client Analysis posting, saved December 22, 2026", u: "https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576" },
    fin_job_lendistry: { g: OWN, t: "Lendistry: AI Agentic Engineer posting, saved December 22, 2026", u: "https://lendistry.wd108.myworkdayjobs.com/en-US/Careers_Join_Us/job/Hybrid---Dallas-TX/AI-Agentic-Engineer_JR100208-1" },
    fin_job_kin: { g: OWN, t: "Kin Insurance: Revenue Operations Analyst, AI Agents posting, saved December 22, 2026", u: "https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc" },
    fin_job_nfcu_ai: { g: OWN, t: "Navy Federal Credit Union: Associate AI Engineer posting, read December 16, 2026", u: "https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/34618" },
    // Industry data and surveys
    fin_fdic_qbp: { g: DATA, t: "FDIC: Quarterly Banking Profile, third quarter 2026", u: "https://www.fdic.gov/quarterly-banking-profile/quarterly-banking-profile-third-quarter-2026.pdf" },
    fin_fed_del: { g: DATA, t: "Federal Reserve: Delinquency rates on loans at all commercial banks, seasonally adjusted", u: "https://www.federalreserve.gov/releases/chargeoff/delallsa.htm" },
    fin_ncua_q3: { g: DATA, t: "NCUA: Quarterly Credit Union Data Summary, 2026 Q3", u: "https://ncua.gov/files/publications/analysis/quarterly-data-summary-2026-Q3.pdf" },
    fin_iii_home: { g: DATA, t: "Insurance Information Institute: Facts and statistics, homeowners and renters insurance", u: "https://www.iii.org/fact-statistic/facts-statistics-homeowners-and-renters-insurance" },
    fin_fincen_id: { g: DATA, t: "FinCEN: Identity-Related Suspicious Activity Trends in Bank Secrecy Act Data between 2019 and 2025, December 18, 2026", u: "https://www.fincen.gov/sites/default/files/100/FTA-Fraud-Dominates-Threat-Landscape.pdf" },
    fin_ftc: { g: DATA, t: "FTC: FTC testifies to the Joint Economic Committee on its efforts to fight fraud, March 25, 2026", u: "https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-testifies-joint-economic-committee-agencys-efforts-combat-fraud" },
    fin_circle: { g: DATA, t: "Circle: Form 10-Q for the quarter to September 30, 2026", u: "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm" },
    fin_visa_10k: { g: DATA, t: "Visa: Form 10-K for fiscal 2026 (year to September 30, 2026), filed November 5, 2026", u: "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm" },
    fin_stripe: { g: DATA, t: "Stripe: Stripe Identity pricing page", u: "https://stripe.com/identity" },
    // News and trade press
    fin_gd: { g: PRESS, t: "Gibson Dunn: The GENIUS Act: OCC finalizes its payment stablecoin framework, November 9, 2026", u: "https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/" },
    fin_ab_clarity: { g: PRESS, t: "American Banker: Crypto market structure bill fails in Senate vote, 49 to 50, September 15, 2026", u: "https://www.americanbanker.com/news/crypto-market-structure-bill-fails-in-senate-vote-49-50" },
    fin_cfm_debit: { g: PRESS, t: "Consumer Finance Monitor, a law firm's blog: Federal Reserve seeks a new hearing on the debit card fee cap, December 24, 2026", u: "https://www.consumerfinancemonitor.com/2026/12/24/federal-reserve-seeks-en-banc-rehearing-of-eighth-circuit-decision-invalidating-debit-card-interchange-fee-cap/" },
    fin_bd_affirm: { g: PRESS, t: "Banking Dive: Affirm's charter application gets FDIC approval, December 11, 2026", u: "https://www.bankingdive.com/news/affirm-fdic-bank-charter-approval-nevada/877102/" },
    fin_block_fdic: { g: PRESS, t: "The Block: FDIC board approves final rule implementing GENIUS Act for payment stablecoins, December 11, 2026", u: "https://theblock.co/news/regulation/2026-12-11-fdic-board-approves-final-rule-genius-act-454693" },
    fin_bd_coin: { g: PRESS, t: "Banking Dive: Coinbase secures unconditional trust charter, November 9, 2026", u: "https://www.bankingdive.com/news/coinbase-secures-unconditional-trust-charter/874135/" },
    fin_bjak_bbg: { g: PRESS, t: "Insurance Journal, from Bloomberg News: Bjak founder weighs IPO as Malaysia insurtech seeks expansion into Europe, December 16, 2025", u: "https://www.insurancejournal.com/news/international/2025/12/16/851238.htm" },
    fin_mlnk_close: { g: PRESS, t: "Thoma Bravo, the seller: Centerbridge Partners completes acquisition of MeridianLink, October 24, 2025", u: "https://www.thomabravo.com/press-releases/centerbridge-partners-completes-acquisition-of-meridianlink" },
    fin_siliconangle: { g: PRESS, t: "SiliconANGLE: Socure raises $156M at a $5.2B valuation and acquires AI startup Fravity, August 27, 2026", u: "https://siliconangle.com/2026/08/27/socure-raises-156m-at-5-2b-valuation-and-acquires-ai-startup-fravity/" },
    fin_ib_kin: { g: PRESS, t: "Insurance Business: Kin posts profitable Q2 growth, August 13, 2026", u: "https://www.insurancebusinessmag.com/us/news/breaking-news/kin-posts-profitable-q2-growth-while-insurtech-peers-still-chase-breakeven-586122.aspx" },
    fin_ib_kinai: { g: PRESS, t: "Insurance Business: Kin Insurance opens its quoting to ChatGPT agents, October 25, 2026", u: "https://www.insurancebusinessmag.com/us/news/property/kin-insurance-opens-its-quoting-to-chatgpt-agents-594836.aspx" },
    fin_ib_reins: { g: PRESS, t: "Insurance Business: Property catastrophe rates fall up to 25% as reinsurance capital hits a record high, June 26, 2026", u: "https://www.insurancebusinessmag.com/reinsurance/news/breaking-news/propertycat-rates-fall-up-to-25-as-reinsurance-capital-hits-record-high-580411.aspx" },
    fin_goodwin: { g: PRESS, t: "Goodwin: Colorado enacts a law that repeals and replaces its AI Act, June 2026", u: "https://www.goodwinlaw.com/en/insights/publications/2026/06/alerts-technology-fs-colorado-enacts-law-repealing-replacing-landmark-ai-act" },
    fin_bs_johnson: { g: PRESS, t: "Ballard Spahr, Consumer Finance Monitor: Senate confirms Brian Johnson as CFPB Director, December 21, 2026", u: "https://www.consumerfinancemonitor.com/2026/12/21/senate-confirms-brian-johnson-as-cfpb-director-in-en-bloc-vote-with-102-other-nominees-what-happens-next/" },
    fin_hns: { g: PRESS, t: "Help Net Security: TransUnion report on synthetic identity fraud risks, October 26, 2026", u: "https://www.helpnetsecurity.com/2026/10/26/transunion-synthetic-identity-fraud-risks-report/" },
    fin_ab_fincen: { g: PRESS, t: "ABA Banking Journal: FinCEN identifies $319B in identity-related suspicious activity in 2025, December 18, 2026", u: "https://bankingjournal.aba.com/2026/12/fincen-identifies-in-319b-identity-related-suspicious-activity-in-2025/" },
    fin_ab_johnson: { g: PRESS, t: "ABA Banking Journal: Johnson confirmed as CFPB director, December 20, 2026", u: "https://bankingjournal.aba.com/2026/12/johnson-confirmed-as-cfpb-director/" },
    fin_ab_regb: { g: PRESS, t: "ABA Banking Journal: ABA files amicus brief supporting CFPB's ECOA final rule on disparate impact, December 1, 2026", u: "https://bankingjournal.aba.com/2026/12/aba-files-amicus-brief-supporting-cfpbs-ecoa-final-rule-on-disparate-impact/" }
  });

  G.ideas.push(
    { same: "industry#fin-lend", imp: "more", t: "Fintech: a small slice of huge volume, or a spread, minus losses", d: "Payments firms keep a small share of a very large flow: Affirm kept 4.3% of its $14.4 billion of quarterly volume as revenue less transaction costs. [[fin_affirm_q1]] Lenders earn a spread: Capital One's net interest margin was 8.41% in Q3 2026, against 3.39% for all US banks. [[fin_cof_q3 fin_fdic_qbp]] The price is losses: card loans were charged off at 3.84% a year in the first nine months of 2026, against 0.57% for all bank loans over the same nine months. [[fin_fdic_qbp]]" },
    { at: "ind-fin", imp: "more", t: "Fintech: identity fraud leads, and it is moving to existing accounts", d: "FinCEN reported on December 18, 2026 that about 46% of the roughly 5 million suspicious activity reports filed in 2025, worth about $319 billion, involved identity. Account takeover, a criminal getting into a real customer's account, grew fastest: up 425% in value since 2019, to $25.14 billion in 2025. [[fin_fincen_id fin_ab_fincen]] Card fraud lines got tighter too: since April 1, 2026, Visa flags a merchant whose fraud reports and disputes reach 1.5% of the number of its settled online card sales (and at least 1,500 in a month), down from 2.2%. [[fin_vamp]]" },
    { same: "industry#fin-rules", imp: "more", t: "Fintech: the rules were rewritten in 2025 and 2026, not removed", d: "On April 17, 2026 the bank regulators replaced their 2011 model risk guidance (SR 11-7) with SR 26-2, which keeps validation, generally before first use, but leaves generative and agentic AI to each bank's own governance. [[fin_sr262 fin_sr262a]] The 2026 Regulation B rule left adverse action notices, the letters that tell a declined applicant why, unchanged. [[fin_regb26]] The GENIUS Act's stablecoin rules, with 1 to 1 reserves and no interest paid to holders, take effect on January 18, 2027. [[fin_genius fin_occ fin_fdic_genius]]" }
  );

  G.topics.push(
    {
      id: "fin-pay",
      group: "fin",
      imp: "more",
      title: "Payments, cards, BNPL and crypto: how they make money",
      terms: ["rltc", "payment-stablecoin", "authorization", "interchange", "four-party"],
      see: "bi#t-case design#t-retries",
      what: "Payments companies keep a small slice of a very large flow: interchange on card purchases, merchant fees, trading fees or software fees. Card banks and BNPL (buy now, pay later) lenders also earn interest on loans, and stablecoin issuers earn interest on their reserves. So the numbers that matter are volume, the share kept as revenue, credit and fraud losses, and the approval rate.",
      why: "6 employers: Affirm, Capital One, Coinbase, Spreedly, Dune and BJAK. Their 9 postings name Python (6), SQL (4), LLMs or AI agents (4), and fraud, risk, compliance, stablecoins and payments (3 each), but no law and no card rule. [[count]]",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["GMV (gross merchandise volume)", "The value of purchases paid with the product", "Affirm: $14.4 billion in the quarter to September 30, 2026, up 34% [[fin_affirm_q1]]"],
          ["Take rate", "Revenue / GMV", "Affirm: 8.79% in that quarter [[fin_affirm_q1]]"],
          ["RLTC (revenue less transaction costs)", "Revenue minus the credit, funding and processing costs of the loans", "Affirm: $617.1 million, 4.3% of GMV; its target is 3.75% to 4.0% [[fin_affirm_q1]]"],
          ["Authorization (approval) rate", "Approved payment attempts / all attempts", "No public typical number, so don't quote one. Spreedly sells routing to raise it [[fin_spreedly_price]]"],
          ["VAMP ratio (Visa)", "(Fraud reports + disputes) / settled online card sales, per month, all counted by number, not by dollars", "A merchant is flagged at 1.5% and 1,500 counts since April 1, 2026 (it was 2.2%) [[fin_vamp]]"],
          ["Stablecoin reserve income", "Average reserves x the interest rate they earn", "Circle: $657.6 million at 3.5% in Q3 2026. Coinbase's share: $306.9 million [[fin_circle fin_coin_q3]]"],
          ["Non-trading revenue (Coinbase)", "Subscription and services revenue / net revenue", "49% of $1.16 billion in Q3 2026 [[fin_coin_q3]]"]
        ]
      },
      more: [
        "**How data, AI and support work here.** Affirm's new underwriting model, built on the same kind of neural network as LLMs, raised conversion by 3.4% with credit losses flat, and its decisions stay explainable. [[fin_affirm_q1]] Capital One's card data scientists build marketing, underwriting and fraud models in Python, SQL and PySpark. [[fin_job_cof]] Spreedly's support engineers spend about 60% of their time on complex tickets, working from logs, code and API behavior. [[fin_job_spreedly]] Coinbase's Data Analytics Engineer builds dbt and Airflow pipelines into Snowflake for leadership reporting. [[fin_job_coin_dae]] BJAK wants AI for KYC (know your customer identity checks), claims and payments, with evaluation and a fallback to rules or human review. [[fin_job_bjak_neo fin_job_bjak]]",
        "**A support lesson.** In May 2025 an attacker bribed Coinbase support staff and contractors outside the US to copy customer data from internal tools, and Coinbase paid $311.2 million in 2025 in customer refunds and legal costs. Give support staff only the data a ticket needs. [[fin_coin_8k fin_coin_10k]]",
        "Before a call, replace one company sentence in the spoken answer of this topic with your employer's line.",
        {
          title: "One sentence for each employer",
          head: ["Employer", "What it sells", "A sentence for your answer"],
          rows: [
            ["Affirm", "Pay-over-time loans and the Affirm Card: merchant fees, interest, loan sales and servicing [[fin_affirm_10k]]", "\"At Affirm, I would watch the approval, fraud and conversion rates in the funnel: 30-day delinquency was 2.9 percent and RLTC 4.3 percent of GMV last quarter, and the FDIC just approved Affirm Bank.\" [[fin_affirm_q1 fin_fdic_affirm fin_bd_affirm]]"],
            ["Capital One", "Cards and banking, plus the Discover, PULSE and Diners Club networks since May 18, 2025 [[fin_cof_q3 fin_cof_disc]]", "\"At Capital One, the card business now also runs its own network, with legacy debit cards reissued onto it, and it added Brex in April, so card data science spans lending risk, network economics and business payments.\" [[fin_cof_q3 fin_cof_brex]]"],
            ["Coinbase", "Crypto trading, custody and wallets, now also stocks, prediction markets and derivatives [[fin_coin_q3]]", "\"At Coinbase, almost half of net revenue now comes from subscriptions and services like USDC, staking and lending, so trustworthy data on balances matters as much as data on trades.\""],
            ["Spreedly", "A card vault, tokens and routing to 140-plus gateways (its About page; the pricing page says 150-plus), with fraud tools and 3-D Secure (a check of the online buyer with the card's bank) [[fin_spreedly_about fin_spreedly_price]]", "\"At Spreedly, the job is keeping payments flowing across more than 140 gateways, which means debugging tokens, 3-D Secure and decline codes, and keeping merchants under Visa's new 1.5 percent fraud and dispute line.\""],
            ["Dune", "Onchain (blockchain) data from 130-plus chains as SQL tables, by subscription, API, datashares and feeds [[fin_job_dune fin_dune_price]]", "\"At Dune, banks, asset managers and regulators need trusted onchain data on stablecoins and tokenized assets from 130-plus chains, delivered by API or straight into Snowflake or BigQuery.\""],
            ["BJAK", "Insurance comparison in Southeast Asia. Its home page says 9 million-plus users, with no date; its founder told Bloomberg 7 million in December 2025. Its US postings build an AI neobank app (an app-first bank account), not yet launched. Ask how it earns money [[fin_bjak fin_bjak_bbg fin_job_bjak_neo]]", "\"At BJAK, which already serves millions of insurance users, AI agents for KYC, claims and payments need evaluation, safety checks and a human review step wherever a wrong answer costs money.\""]
          ]
        }
      ],
      breaks: [
        "Quoting a \"typical\" approval or fraud rate. No primary source gives one, so quote the employer's own number.",
        "Mixing up GMV and revenue. Affirm's $14.4 billion is volume; its revenue was 8.79% of it.",
        "Calling Coinbase only a trading company, or saying that Spreedly moves the money. Half of Coinbase's revenue is not trading, and Spreedly is routing software."
      ],
      checks: [
        "Take one number with its date from the employer's newest report: RLTC at Affirm, card charge-offs at Capital One, the non-trading share at Coinbase.",
        "For Spreedly or Dune, prepare one debugging story: a sudden rise in declines, or a data feed that arrived late."
      ],
      next: [
        { q: "\"Our approval rate fell from 95% to 90% overnight. What do you check first?\"", a: "Split the declines by response code, issuer, card type and gateway, and look for a change made that day: a deploy, a routing rule, a 3-D Secure rule or a fraud threshold. Soft declines may pass on a retry; hard ones, such as a stolen card, will not." },
        { q: "\"How does a stablecoin make money for Coinbase?\"", a: "USDC reserves sit in cash and short Treasury bills and earned 3.5% in Q3 2026. Coinbase says it gets about 50% of the USDC economics, and it booked $306.9 million of stablecoin revenue that quarter. [[fin_circle fin_coin_call fin_coin_q3]]" }
      ],
      q: "\"What do you know about our industry?\" For payments, cards, BNPL and crypto employers.",
      a: "Here is how I see the industry. Payments companies earn small fees on huge volume, and lenders earn on credit, so everything depends on approving good customers and stopping fraud. A card issuer like Capital One earns interest and interchange; its net interest margin was 8.41 percent last quarter. A BNPL lender like Affirm earns merchant fees and interest, and tracks revenue less transaction costs, about 4.3 percent of volume. Orchestrators like Spreedly route each payment to the best gateway to lift approval rates. Crypto firms earn trading fees, but now about half of Coinbase's net revenue comes from stablecoins, staking and other services. Two shifts matter most. First, rules got clearer: the GENIUS Act's stablecoin rules take effect on January 18, 2027. Second, AI moved into core work, from Affirm's new AI underwriting model to AI agents in support and payments. My background in Python, SQL, data pipelines and LLM apps with careful evaluation fits right there.",
      short: "Payments companies earn small fees on huge volume, and lenders earn on credit, so everything depends on approving good customers and stopping fraud. In the third quarter of 2026, Affirm kept about 4.3 percent of its volume after transaction costs, and about half of Coinbase's net revenue came from stablecoins, staking and other services. Two shifts matter most: stablecoin rules take effect on January 18, 2027, and AI has moved into underwriting, support and payments.",
      points: ["**How they earn.** Payments firms take small fees on huge volume; card banks and BNPL lenders also earn interest.", "**What decides it.** Approving good customers while stopping fraud.", "**Key numbers.** In Q3 2026, Affirm kept about 4.3 percent of volume after transaction costs; Capital One's net interest margin was 8.41 percent.", "**Crypto beyond trading.** About half of Coinbase's net revenue in Q3 2026 came from stablecoins, staking and other services.", "**Two shifts.** Stablecoin rules take effect on January 18, 2027, and AI moved into core work."],
      basis: "sample",
      s: "fin_cof_q3 fin_affirm_q1 fin_spreedly_price fin_coin_q3 fin_genius",
      deep: [
        "Circle paid out about 62% of its reserve income as distribution and transaction costs in Q3 2026 ($409.2 million of $657.6 million). That is why distribution partners such as Coinbase matter so much in stablecoins. [[fin_circle]]"
      ]
    },
    {
      id: "fin-lend",
      group: "fin",
      imp: "more",
      title: "Lending, identity and insurance: how they make money",
      terms: ["net-charge-off", "synthetic-identity", "combined-ratio", "fico", "precision-recall", "score-cutoff"],
      see: "design#t-aieval",
      what: "Banks and credit unions earn the spread between what loans pay and what deposits cost, and they lose money on bad loans and fraud. Their vendors, such as loan software and identity checks, charge per application or per check, so they sell more fraud caught and more good customers approved. A home insurer earns when premiums beat claims and expenses.",
      why: "6 employers: Navy Federal, MeridianLink, SentiLink, Socure, Kin and Sardine, plus Lendistry, approved but not yet sent. Of the 12 postings for this group, Capital One's and Lendistry's included, 4 name credit unions, 4 AI agents, 4 governance, fairness or explainability, 4 fraud and 3 personal data (PII). [[count]]",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["Net interest margin (NIM)", "Net interest income / average earning assets, annualized", "All US banks 3.39% in Q3 2026; credit unions 3.53% of average assets (January to September 2026); Capital One 8.41% [[fin_fdic_qbp fin_ncua_q3 fin_cof_q3]]"],
          ["30+ day delinquency", "Loans 30 or more days late / all loans. Check the cutoff before you compare", "Cards at all banks 2.83% in Q3 2026; Capital One Domestic Card 3.94% in November 2026 [[fin_fed_del fin_cof_nov]]"],
          ["Net charge-off rate", "(Write-offs minus recoveries) / average loans, annualized", "All bank loans 0.55% in Q3 2026; cards 3.84% (first nine months of 2026); Capital One Domestic Card 4.64% in November 2026 [[fin_fdic_qbp fin_cof_nov]]"],
          ["Fraud capture rate", "Fraud flagged / all confirmed fraud, at a stated review rate (the same idea as recall)", "Vendor claims only: Socure said in October 2026 that its document check catches 98% of fraud in the riskiest 5% [[fin_socure_q3]]"],
          ["Cost per verification", "Fees per check plus the cost of each case a person reviews", "Socure from 80 cents per document check; Stripe Identity $1.50 per ID and selfie check [[fin_socure_price fin_stripe]]"],
          ["Combined ratio", "(Losses + claim costs) / earned premium, plus expenses / written premium", "US homeowners insurers 87.8% in 2025 [[fin_iii_home]]"]
        ]
      },
      more: [
        "**Credit unions** run the same engine as banks, but members own them, NCUA supervises them, and only a defined group may join: for Navy Federal, the military community and their families, more than 15 million member-owners. [[fin_nfcu]]",
        "**Vendors earn on volume.** MeridianLink charges a base fee plus fees per application, credit pull or closed loan; its 2024 data verification revenue fell $4.4 million on low mortgage volume. [[fin_mlnk_10k]] Socure charges per check and reported $364 million of annual recurring revenue in Q2 2026, up 63% (its own figure). [[fin_socure_q2]] In October it said it was on track for about $450 million by the end of 2026. [[fin_socure_q3]]",
        "**Data and AI work.** Socure's client data scientists run backtests, out-of-time tests (on a later period than the training data), threshold tuning and SHAP (each input's share of a score). [[fin_job_socure]] Lendistry and Navy Federal want AI agents with audit trails, human review and AI governance. [[fin_job_lendistry fin_job_nfcu_ai]]",
        "**Kin** manages reciprocal exchanges, insurers that carry the risk and collect the premiums, and it earns management fees: $63.7 million of revenue in Q3 2026, up 24% (its own figures). [[fin_ib_kin fin_kin_q3]]",
        "The kinds of identity fraud, and how each one shows up, are in \"Identity fraud types: how each shows up in an application\".",
        "Before a call, replace the bold sentence in the spoken answer of this topic with your employer's line.",
        {
          title: "One sentence for each employer",
          head: ["Employer", "What it sells", "A sentence for your answer"],
          rows: [
            ["Navy Federal Credit Union", "A member-owned credit union in Vienna, Virginia; it earns mainly net interest income [[fin_nfcu]]", "\"At Navy Federal, with over 15 million members from the military community, that means AI that protects member data and fits your governance and Bank Secrecy Act duties.\""],
            ["Capital One", "A card-led bank in McLean, Virginia: interest on loans, card fees and network revenue [[fin_cof_q3]]", "\"At Capital One, card is the engine: Domestic Card charge-offs were 4.64 percent in November 2026, so each model that separates good risk from bad moves real money.\" [[fin_cof_nov]]"],
            ["MeridianLink", "Loan and account opening software for more than 1,800 community financial institutions (August 2026); private since October 24, 2025 [[fin_mlnk_rel fin_mlnk_close]]", "\"At MeridianLink, your software sits in the middle of that flow for more than 1,800 community financial institutions, so a clean implementation turns into loan volume, volume fees and renewals.\""],
            ["SentiLink", "Identity fraud scores (synthetic, identity theft, first-party) and Social Security number checks; prices not published [[fin_sentilink]]", "\"At SentiLink, synthetic and stolen identities hit insurers as well as banks, and they often look like ordinary customers, so careful labeling and clear loss-avoided numbers matter.\""],
            ["Socure", "Identity verification and fraud checks, charged per check [[fin_socure_prod fin_socure_price]]", "\"At Socure, client analysis proves that on each client's own history: how much fraud you would have caught and how many good users you would have approved.\""],
            ["Kin Insurance", "Home insurance sold direct to consumers, through exchanges it manages for fees [[fin_ib_kin]]", "\"At Kin, AI sales agents are part of that, so they need testing and monitoring like any model.\" Also replace the sentence on lenders with: \"Insurers earn when premiums beat claims and expenses: US homeowners insurers ran an 87.8 percent combined ratio in 2025, and reinsurance (insurance for insurers) got 15 to 25 percent cheaper in Florida at the June 1, 2026 renewals.\" [[fin_iii_home fin_ib_reins]]"],
            ["Lendistry", "A CDFI (a lender certified to serve underserved communities) and SBA lender to small businesses [[fin_lendistry]]", "\"At Lendistry, that means AI that reads loan documents and flags risks for underwriters while keeping small business decisions fair, explained and auditable.\""],
            ["Sardine", "Fraud prevention, anti-money laundering and KYC software for banks, fintechs and merchants, using device and behavior signals (which device is used and how the person types and moves) and AI agents that review alerts [[fin_sardine]]", "\"At Sardine, which sells fraud and AML tools to banks and fintechs, IT support is part of that trust: secure devices, careful access and a record of every change.\""]
          ]
        }
      ],
      breaks: [
        "Comparing delinquency numbers with different cutoffs. Say whether a number counts 30, 60 or 90 days late.",
        "Quoting a vendor's capture rate as a fact. Say whose claim it is, and at which review rate.",
        "Calling a credit union a small bank, or saying that Kin keeps the premiums."
      ],
      checks: [
        "Take one number with its date: Domestic Card charge-offs at Capital One, the credit union margin for Navy Federal, Socure's recurring revenue, or the premium in force of Kin's exchanges ($740.5 million at September 30, 2026, up 22%). [[fin_kin_q3]]",
        "For Navy Federal, read the Bank Secrecy Act row in the topic \"Fintech rules: what each one changes in your work\"."
      ],
      next: [
        { q: "\"Why is Capital One's margin about 8.4% when banks average about 3.4%?\"", a: "Card loans pay high interest rates. The price is higher losses: Domestic Card charge-offs were 4.64% in November 2026, against 0.55% for all bank loans in Q3 2026. [[fin_cof_nov fin_fdic_qbp]]" },
        { q: "\"Card charge-offs rose last month. Is the model getting worse?\"", a: "Not always. Capital One's November 2026 report says that moving Discover accounts onto its platform temporarily added to charge-offs. Check for system and policy changes, and compare vintages at the same age, before you blame the model. [[fin_cof_nov]]" },
        { q: "\"How would you show a bank that a fraud score works on its own data?\"", a: "With a retro study: score its past applications as of each application date, so no later data leaks in. Report capture and false positives at a few review rates, such as the riskiest 1%, 3% and 5%, in dollars." }
      ],
      q: "\"What do you know about our industry?\" For banks, credit unions, lending software, identity checks and home insurance.",
      a: "I see your industry as deciding whom to trust, quickly and fairly, and proving why. Lenders earn the spread between loan yields and deposit costs; the pressure is on cards, with charge-offs near 3.8 percent against about half a percent for all loans. Vendors that serve lenders charge per application or per check, so they win by catching more fraud while approving more good customers. That is getting harder: FinCEN reported in December that 46 percent of 2025 suspicious activity reports involved identity, and account takeover grew fastest. **For a firm like yours, the test is the same: fewer losses, less friction for good customers, and decisions you can defend.** The rules are shifting, not disappearing: the CFPB has pulled back and bank regulators rewrote model risk guidance in April 2026, but turning a customer down still needs clear reasons and an audit trail. That is where I fit: I build data pipelines and AI tools that are measured, explainable and easy to audit.",
      short: "I see your industry as deciding whom to trust, quickly and fairly, and proving why. Lenders earn the spread between loan yields and deposit costs, and their vendors charge per application or per check, so they win by catching more fraud while approving more good customers. That is getting harder: FinCEN reported that 46 percent of 2025 suspicious activity reports involved identity. And turning a customer down still needs clear reasons and an audit trail.",
      points: ["**How they earn.** Lenders keep the spread between loan yields and deposit costs; vendors charge per application or check.", "**Where losses sit.** Card charge-offs ran near 3.8 percent in the first nine months of 2026, against about half a percent for all loans.", "**Identity fraud.** FinCEN reported that 46 percent of 2025 suspicious activity reports involved identity, and account takeover grew fastest.", "**The test.** Fewer losses, less friction for good customers, and decisions you can defend.", "**Rules shifted.** Model risk guidance was rewritten in April 2026, but declines still need clear reasons."],
      basis: "sample",
      s: "fin_fdic_qbp fin_fincen_id fin_sr262 fin_regb_text"
    },
    {
      id: "fin-rules",
      group: "fin",
      imp: "more",
      title: "Fintech rules: what each one changes in your work",
      terms: ["model-risk", "payment-stablecoin", "synthetic-identity"],
      see: "design#t-guardrails",
      what: "Most fintech rules shape data and AI work in three ways: every decline needs specific reasons, every model needs validation and monitoring, and suspicious activity must be reported without telling the customer. Stablecoins got their own federal law in 2025, which takes effect on January 18, 2027. Learn each rule as one or two sentences on what it changes in your work.",
      why: "Of the 9 payments postings and 12 lending postings, only 3 name a law: the Bank Secrecy Act, in a standard line in three Navy Federal postings. None names PCI DSS, the GENIUS Act, Regulation B, adverse action or SR 11-7. But expect questions on how you would explain a decision or keep an audit trail, and these rules are why. [[count]]",
      table: {
        head: ["Rule", "What it is", "What it means for you"],
        rows: [
          ["Adverse action reasons: Regulation B and the Fair Credit Reporting Act (More important)", "A declined applicant gets a notice within 30 days with the specific main reasons (or how to ask for them), plus the credit score and its key factors when a credit report was used. \"Internal standards\" is not a reason. [[fin_regb_text fin_fcra]]", "A credit model needs reason codes that are true to the model, in plain words such as \"too many recent credit inquiries\". Unchanged as of December 2026. [[fin_regb26]]"],
          ["SR 26-2, model risk guidance (More important)", "Guidance of April 17, 2026 from the Fed, the OCC and the FDIC that replaced SR 11-7 from 2011. It is aimed at banks with more than $30 billion in assets and is not enforceable on its own. [[fin_sr262 fin_sr262a]]", "Models still need documentation, validation (generally before first use), monitoring, an inventory and effective challenge (review by qualified people who did not build them). Generative and agentic AI are outside it. NCUA did not sign it."],
          ["Bank Secrecy Act and anti-money laundering (More important at Navy Federal)", "Banks and credit unions monitor transactions and file suspicious activity reports (SARs) with FinCEN, a Treasury bureau. A new program rule, proposed on April 7, 2026, is not final. [[fin_fincen_aml]]", "Monitoring is only as good as its data: on October 13, 2026 FinCEN fined Bank of America $1.2 billion, mainly for gaps in its monitoring. Never tell a customer that a SAR exists. [[fin_boa fin_sr265]]"],
          ["Customer identification and KYC (know your customer)", "A bank collects a name, date of birth, address and ID number before it opens an account, and it must verify the customer's identity within a reasonable time after the account is opened. Since June 27, 2025 it may take the taxpayer ID from a third-party source. [[fin_cip fin_tin]]", "This is what Socure and SentiLink sell into. The share of applicants verified with no extra step is a product metric."],
          ["GENIUS Act, payment stablecoins (More important at Coinbase and Dune)", "Only permitted issuers, reserves of at least 1 to 1, monthly reserve reports, the ability to freeze coins, and no interest paid to holders. The OCC and FDIC rules are final; all take effect on January 18, 2027. [[fin_genius fin_occ fin_fdic_genius fin_block_fdic]]", "The ban on interest is why USDC rewards at Coinbase are paid as Coinbase rewards. Per Gibson Dunn, the OCC judges reward deals case by case. [[fin_gd]]"],
          ["Crypto custody and transfers (More important at Coinbase custody)", "Coinbase's custody business sits in Coinbase Custody Trust Company, a limited purpose trust company chartered by New York's financial regulator. The OCC gave preliminary approval to Coinbase National Trust Company on April 2, 2026, and the business moves there over three years. [[fin_occ_coin]] Banking Dive reported final approval on November 9, 2026. [[fin_bd_coin]]", "For stablecoin reserves, coins held as collateral and issuing keys, the GENIUS Act makes a custodian keep clients' assets apart from its own and treat them as the clients' property. [[fin_genius]] For a crypto transfer of $3,000 or more, the sending firm must pass the sender's and recipient's details to the next firm (the Travel Rule, applied to crypto by FinCEN in 2019). [[fin_fincen_cvc]]"],
          ["PCI DSS v4.0.1, card data security (More important at Spreedly)", "Since March 31, 2025, payment pages need an inventory of approved scripts (requirement 6.4.3) and change detection (11.6.1). [[fin_pci]]", "A script change on a checkout page is a compliance event, not just a bug. Tokens shrink PCI scope. [[fin_spreedly_tok]]"],
          ["BNPL rules (More important at Affirm)","The CFPB, the federal consumer finance regulator, withdrew its 2024 BNPL dispute rule on May 12, 2025. New York issued draft BNPL rules on February 23, 2026 and posted the formal proposal in July 2026; it takes effect 180 days after adoption, and no adoption was found by December 23, 2026. [[fin_cfpb_bnpl fin_nydfs fin_nydfs_prop]]", "States fill the gap. Truth in Lending disclosures still apply to Affirm's loans. [[fin_affirm_10k]] New York's proposal sets a dispute clock (Less important): the customer has 60 days to report a billing error, and the lender must acknowledge it within 30 days and resolve it within two statement cycles, at most 90 days. [[fin_nydfs_prop]]"]
        ]
      },
      more: [
        "**Fair lending.** The Regulation B rule of April 22, 2026 says the credit law does not support disparate impact claims (that a neutral policy hurts a protected group); intentional discrimination is still illegal. [[fin_regb26]] Fair housing groups and two firms that test models for fairness sued to overturn it on May 27, 2026; no ruling was found by December 23, 2026, and the rule took effect on July 21, 2026. [[fin_nfha fin_ab_regb]] Colorado's new AI law, signed May 14, 2026, requires an explanation after an adverse automated decision from January 1, 2027. [[fin_colorado fin_goodwin]]",
        "**A fair lending case at Navy Federal (Less important).** A proposed class action says Navy Federal's semi-automated mortgage underwriting hurt minority applicants. On February 9, 2026 a federal appeals court let the class claims for a court order go on, without ruling on the merits. Know it as the reason fairness testing matters there; don't raise it yourself. [[fin_oliver]]",
        "**Insurance AI (More important at Kin).** By December 3, 2026, 30 jurisdictions had adopted the NAIC model bulletin on AI. It asks for a written AI program, testing, vendor oversight and records for examiners, like the QA work in the Kin posting. [[fin_naic fin_naic_text fin_job_kin]]",
        "**Small business data (More important at Lendistry).** The Section 1071 rule of May 1, 2026 starts on January 1, 2028, for lenders with 1,000 or more covered loans in each of two years. Lendistry's count is not public. [[fin_1071]]",
        "**The CFPB** pulled back in 2025 and got a confirmed director, Brian Johnson, on December 20, 2026. [[fin_bs_johnson fin_ab_johnson]] Sources disagree on the state of the court cases over its funding, so don't quote one.",
        "**Interest rate risk at a credit union, for a job in asset liability management.** NCUA, the regulator of credit unions, reads the net economic value (NEV), the value of the assets minus the value of the liabilities, after a shock: rates up by 3 percentage points (+300 basis points). Two measures get a class each, and the worse one counts. Low: an NEV ratio after the shock above 7%, and a sensitivity below 40%. Moderate: 4% to 7%, or 40% to 65%. High: below 4%, or above 65%. NCUA took the class Extreme away in September 2022 (Supervisory Letter 22-01), and a high class alone does not require a Document of Resolution or a plan of action. Every federally insured credit union with more than $50 million in assets needs a written interest rate risk policy and an effective program (12 CFR 741.3). In the CAMELS rating, the S stands for sensitivity to market risk, since April 2022. [[ncua-updates-interest-rate-risk-supervisory-fram ecfr-section-741]]"
      ],
      breaks: [
        "Reciting law names instead of their effect: \"Every decline needs specific reasons that the customer can read.\"",
        "Calling SR 11-7 current, or saying the adverse action rules were dropped. SR 26-2 replaced SR 11-7, and the notice rules are unchanged.",
        "Hinting to a customer that a suspicious activity report was filed. A joint statement of September 2, 2026, which the NCUA also signed, says staff may discuss the activity, but never the report. [[fin_sr265]]"
      ],
      checks: [
        "Pick the rule closest to the job and say its effect in one sentence: decline reasons for credit models, SR 26-2 for bank models, the Bank Secrecy Act at Navy Federal, GENIUS at Coinbase and Dune, custody and the Travel Rule on Coinbase's custody team, PCI DSS at Spreedly.",
        "Prepare how you would get reason codes from a model: the inputs that pushed the score down most, mapped to plain reasons."
      ],
      next: [
        { q: "\"Is an LLM chatbot covered by SR 26-2?\"", a: "No. SR 26-2 leaves generative and agentic AI out of its scope, so a chatbot falls under the bank's own AI governance: an inventory, testing, monitoring and a person in the loop where the stakes are high. [[fin_sr262a]]" },
        { q: "\"How would you explain a model's decline to a customer?\"", a: "With the inputs that hurt the score most, in plain words such as \"too many recent credit inquiries\", plus the credit score and its key factors when a credit report was used. \"The model said no\" is not a reason. [[fin_regb_text fin_fcra]]" }
      ],
      q: "\"Our models decline applicants. Which rules shape that work, and what do they mean for you?\"",
      a: "Three rules shape it. First, every decline needs specific reasons. Under Regulation B the lender sends a notice within 30 days with the main reasons, and under the Fair Credit Reporting Act it adds the credit score and its key factors when a credit report was used. So the model needs reason codes that are true to the model: the inputs that pushed the score down most, mapped to plain words such as \"too many recent credit inquiries\". \"The model said no\" does not count, and these rules did not change in 2026. Second, bank model risk guidance: SR 26-2 replaced SR 11-7 on April 17, 2026. It still expects documentation, validation (generally before first use), monitoring and an inventory, also for vendor models. Generative and agentic AI are outside it, so an LLM tool falls under the bank's own AI governance. Third, fair lending. The 2026 Regulation B rule dropped disparate impact, but intentional discrimination is still illegal, so I would still test and document fairness. In practice I keep an audit trail for each decision: the inputs, the model version, the score and the reasons sent.",
      short: "First, Regulation B: every decline needs a notice within 30 days with specific reasons, so the model needs reason codes in plain words. Second, bank model risk guidance, SR 26-2, still expects documentation, validation, monitoring and an inventory. Third, fair lending: intentional discrimination is still illegal, so I would test and document fairness. In practice I keep an audit trail for each decision: the inputs, the model version, the score and the reasons sent.",
      points: ["**Specific reasons.** A notice within 30 days gives the main reasons; \"the model said no\" does not count.", "**Score and factors.** When a credit report was used, add the credit score and its key factors.", "**SR 26-2.** It replaced SR 11-7 in 2026 and expects documentation, validation, monitoring and an inventory.", "**Fair lending.** Disparate impact was dropped, but intentional discrimination is still illegal, so test and document fairness.", "**Audit trail.** Keep the inputs, the model version, the score and the reasons sent for each decision."],
      basis: "know",
      s: "fin_regb_text fin_fcra fin_sr262a fin_regb26"
    },
    {
      id: "fin-new",
      group: "fin",
      imp: "more",
      title: "Fintech in 2025 and 2026: what changed",
      terms: ["payment-stablecoin", "synthetic-identity", "reg-ii"],
      what: "In 2025 the big deals closed and federal consumer protection pulled back: Capital One bought Discover, the CFPB withdrew dozens of guidance documents, and the GENIUS Act became law. In 2026 the rulebooks were rewritten (model risk, Regulation B, stablecoin rules), and new numbers showed identity fraud growing. The table gives each change with its exact date.",
      why: "Most of the 12 employers had a deal, a launch or a new rule in 2025 or 2026, and \"What changed this year?\" tests whether you follow the field. The postings name stablecoins (3 of 9 payments postings) and governance or explainability (4 of 12 lending postings), so those changes come first. [[count]]",
      table: {
        head: ["Date", "What happened", "Who it touches"],
        rows: [
          ["February 27, 2025", "The SEC drops its case against Coinbase", "Coinbase [[fin_sec_coin]]"],
          ["May 12, 2025", "The CFPB withdraws 67 guidance documents, including its BNPL rule and its circulars on decline notices for algorithms", "Affirm, all lenders [[fin_withdraw fin_cfpb_bnpl]]"],
          ["May 15, 2025", "Coinbase reports a theft of customer data through bribed support staff outside the US", "Coinbase, every support team [[fin_coin_8k]]"],
          ["May 18, 2025", "Capital One completes its purchase of Discover and its networks", "Capital One [[fin_cof_disc]]"],
          ["June 30, 2025", "The CFPB ends Navy Federal's 2024 consent order over overdraft fees", "Navy Federal [[fin_nfcu_order]]"],
          ["July 18, 2025", "The GENIUS Act on payment stablecoins is signed", "Coinbase, Dune [[fin_genius]]"],
          ["October 24, 2025", "Centerbridge Partners completes its purchase of MeridianLink, about $2.0 billion", "MeridianLink [[fin_mlnk_close]]"],
          ["April 1, 2026", "Spreedly ships Composer 2.0, its no-code canvas for routing, fraud checks and retries, built with the logic engine of Dodgeball, which it bought on September 15, 2025", "Spreedly [[fin_spreedly_spring fin_spreedly_dodge]]"],
          ["April 7, 2026", "Capital One completes its purchase of Brex, corporate cards and spend software", "Capital One [[fin_cof_brex]]"],
          ["April 17, 2026", "SR 26-2 replaces SR 11-7; generative and agentic AI are outside its scope", "Capital One, model vendors [[fin_sr262]]"],
          ["April 22, 2026", "The Regulation B rule drops disparate impact and keeps the adverse action rules (in effect July 21, 2026)", "All lenders, MeridianLink [[fin_regb26]]"],
          ["August 27, 2026", "Socure raises $156 million at a $5.2 billion valuation and buys Fravity, AI agents for fraud investigations", "Socure [[fin_siliconangle]]"],
          ["October 21, 2026", "The OCC finalizes its GENIUS Act rule. Spreedly presents Composer as one canvas for fraud checks, routing and retries; Composer itself first shipped in March 2025", "Coinbase, Spreedly [[fin_occ fin_spreedly_composer fin_spreedly_winter]]"],
          ["October 23, 2026", "Kin opens its quoting to ChatGPT through WebMCP, an open web standard, for ready-to-buy home quotes", "Kin [[fin_kin_webmcp fin_ib_kinai]]"],
          ["December 10, 2026", "The FDIC approves deposit insurance for Affirm Bank and finalizes its GENIUS Act rule", "Affirm, Coinbase [[fin_fdic_affirm fin_bd_affirm fin_fdic_genius fin_block_fdic]]"],
          ["December 18, 2026", "FinCEN's identity study: 46% of 2025 suspicious activity reports involved identity", "Socure, SentiLink, every fraud team [[fin_fincen_id fin_ab_fincen]]"],
          ["January 18, 2027", "The GENIUS Act and the OCC and FDIC rules take effect", "Coinbase, Dune [[fin_occ]]"]
        ]
      },
      more: [
        "**Socure's dates.** Socure announced its purchase of Effectiv, a real-time risk decision platform, on October 24, 2024, for $136 million, so it is not a 2025 deal. Its 2025 deal was Qlarifi, a BNPL credit database, on December 5, 2025. [[fin_socure_effectiv fin_socure_qlarifi]]",
        "**Crypto fell in 2026.** Coinbase's assets on platform were $376.6 billion at September 30, 2026, down from $515.9 billion a year earlier, mainly on lower prices, and it cut about 700 jobs in May 2026. [[fin_coin_q3]] Its prediction markets passed $200 million of annualized revenue. [[fin_coin_call]]",
        "**Fraud moved to existing accounts.** Help Net Security reported a TransUnion finding: 81% of suspected digital fraud in the first half of 2026 happened at logins and transactions, not at account opening. [[fin_hns]] Consumers reported $15.9 billion of fraud losses to the FTC for 2025, up from over $12 billion in 2024. [[fin_ftc]]",
        "**Debit fees (Can skip).** On October 26, 2026, the Eighth Circuit ruled against the debit fee cap in Regulation II. On December 10, the Federal Reserve asked the full court to hear the case again, so the cap still applies for now. [[fin_cfm_debit]] Visa's annual report of November 5, 2026 calls the court decisions conflicting. [[fin_visa_10k]]"
      ],
      breaks: [
        "Dating Socure's Effectiv deal to 2025. It was announced on October 24, 2024; the 2025 deal was Qlarifi.",
        "Saying the stablecoin rules are already in force. They take effect on January 18, 2027.",
        "Saying the CLARITY Act on crypto markets passed. It failed a procedural Senate vote (cloture), 49 to 50, on September 15, 2026. [[fin_ab_clarity]]"
      ],
      checks: [
        "Pick the one or two changes that touch your employer, and say what each means for the team: Affirm Bank, Discover and Brex, GENIUS, SR 26-2 or the FinCEN study.",
        "Check the employer's newsroom for anything after December 23, 2026, when these facts were checked."
      ],
      next: [
        { q: "\"What does Affirm Bank change?\"", a: "Affirm could fund loans with insured deposits, not only through partner banks and investors, and it would be supervised like a bank, data and controls included. The FDIC set a 15% minimum leverage ratio and gave the bank 12 months to open, unless it extends that. [[fin_fdic_affirm]] Banking Dive reported that Affirm still needs approval of its industrial loan company application and expects the bank to open in its fiscal 2028, which starts July 1, 2027. [[fin_bd_affirm]]" },
        { q: "\"Why does FinCEN's identity study matter to us?\"", a: "It is the newest official count: about 2.3 million of the roughly 5 million suspicious activity reports filed in 2025 involved identity, and account takeover grew fastest. Only about 2,000 reports were labeled synthetic identity, which suggests that most of it is never labeled and ends up booked as credit loss. [[fin_fincen_id]]" }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "Three changes stand out to me. First, the rules were rewritten, not removed. In April the bank regulators replaced their 2011 model risk guidance with SR 26-2, which keeps validation and monitoring but leaves generative and agentic AI to each bank's own governance. The CFPB pulled back, but a declined applicant still gets specific reasons. Second, stablecoins got a federal framework: the OCC and the FDIC finished their GENIUS Act rules in October and December 2026, and they take effect on January 18, 2027. Third, fraud keeps moving to identity. On December 18, FinCEN reported that 46 percent of 2025 suspicious activity reports involved identity, and account takeover grew fastest. On the business side, Capital One closed Brex in April, and the FDIC approved Affirm Bank on December 10. For this role, that means models that are explainable, data that can be audited, and fraud checks that keep working after an account is opened.",
      short: "First, the rules were rewritten, not removed: bank regulators replaced their model risk guidance in April 2026, but declined applicants still get specific reasons. Second, stablecoins got a federal framework that takes effect on January 18, 2027. Third, fraud keeps moving to identity: FinCEN says 46 percent of 2025 suspicious activity reports involved it. For this role, that means explainable models, auditable data, and fraud checks that keep working after an account is opened.",
      points: ["**Rules rewritten.** SR 26-2 replaced the 2011 model risk guidance in April 2026, and decline reasons stayed.", "**Stablecoin framework.** The OCC and FDIC finished their GENIUS Act rules, which take effect on January 18, 2027.", "**Identity fraud.** FinCEN says 46 percent of 2025 suspicious activity reports involved identity, and account takeover grew fastest.", "**Deals.** Capital One closed Brex in April 2026, and the FDIC approved deposit insurance for Affirm Bank on December 10.", "**For this role.** Explainable models, auditable data, and fraud checks that keep working after account opening."],
      basis: "sample",
      s: "fin_sr262 fin_regb26 fin_occ fin_fdic_genius fin_block_fdic fin_fincen_id fin_cof_brex fin_fdic_affirm fin_bd_affirm"
    }
  );

  G.practice.push(
    { at: "ind-fin", level: "easy", imp: "more", q: "Fintech: Affirm had $14.4 billion of GMV and $617.1 million of RLTC in one quarter. What share of GMV is that, and is it good?", a: "617.1 / 14,400 = 4.3%. Affirm's target is 3.75% to 4.0% of GMV, so the quarter was above target. [[fin_affirm_q1]]" },
    { at: "ind-fin", level: "easy", imp: "less", q: "Fintech: A merchant had 900 fraud reports and 700 disputes on 100,000 settled online card sales in one month. Would Visa flag it?", a: "(900 + 700) / 100,000 = 1.6%. That is above Visa's 1.5% line, and 1,600 counts is above the 1,500 minimum, so yes. Disputes resolved through pre-dispute tools are left out, so those tools lower the ratio. [[fin_vamp]]" },
    { at: "ind-fin", level: "easy", imp: "less", q: "Fintech: For each $100 of premium, a home insurer pays $61 in losses and claim costs and $27 in expenses (made-up numbers). What is its combined ratio, and did it make money on underwriting?", a: "61% + 27% = 88%. Under 100% is an underwriting profit, here about 12 cents per premium dollar. US homeowners insurers ran 87.8% in 2025. At Kin the exchanges carry this result, and Kin earns fees. [[fin_iii_home fin_ib_kin]]" },
    { at: "ind-fin", level: "medium", imp: "more", q: "Fintech: Three Navy Federal postings say that you must follow its Bank Secrecy Act policies. What does that mean for a data or AI engineer?", a: "Navy Federal must monitor transactions and report suspicious activity to FinCEN. Data engineers feed that monitoring, so missing or late data is a compliance failure: FinCEN fined Bank of America $1.2 billion in October 2026 mainly for gaps in its own monitoring system. A chatbot or a support tool must never reveal that a suspicious activity report exists. [[fin_boa fin_sr265]]" },
    { at: "ind-fin", level: "medium", imp: "more", q: "Fintech: In an AI finance agent like BJAK's, where should the AI not decide alone?", a: "Where an error costs money or breaks a rule: rejecting a KYC check, denying a claim, sending a payment above a limit, or any case where the model is unsure. Use rules or human review there, and measure accuracy, latency and cost with evaluations before and after launch. [[fin_job_bjak fin_job_bjak_neo]]" },
    { at: "ind-fin", level: "medium", imp: "more", q: "Fintech: You interview for Coinbase's Data Analytics Engineer job. How much crypto do you need to know?", a: "Less than you might think. The team is Governance and Analytics inside IT and builds a governed data layer for leadership with dbt, Airflow and Snowflake, so expect star schemas, tests and data trust. Know one line on how Coinbase earns money: about half its net revenue now comes from stablecoins, staking and services. [[fin_job_coin_dae fin_coin_q3]]" },
    { same: "ghr-score-bands", level: "hard", imp: "more", q: "Fintech: A fraud score sends the riskiest 5% of 200,000 applications to review. 1,000 applications were fraud, and 700 of them are in the reviewed group. Work out the capture rate, the false positive rate, and how many good applicants are reviewed for each fraud caught.", a: "Reviewed: 10,000. Capture rate: 700 / 1,000 = 70%. Good applicants reviewed: 10,000 minus 700 = 9,300, so the false positive rate is 9,300 / 199,000, about 4.7%, and about 13 good applicants are reviewed for each fraud caught (9,300 / 700). Vendors quote capture at a review rate like this one, so always ask which rate and which labels. [[fin_socure_prod]]" },
    { at: "ind-fin", level: "hard", imp: "more", q: "Fintech: How could the GENIUS Act change Coinbase's USDC revenue?", a: "Issuers may not pay holders interest just for holding, so rewards at Coinbase are paid as Coinbase rewards, and per Gibson Dunn the OCC judges reward deals case by case. Reserve income still depends on interest rates: Circle earned 3.5% on reserves in Q3 2026 and shares about half of the economics with Coinbase, which booked $306.9 million of stablecoin revenue. My reading: clearer rules could grow USDC use, while tighter limits on rewards could cut Coinbase's share. [[fin_genius fin_gd fin_circle fin_coin_q3]]" }
  );
})();
