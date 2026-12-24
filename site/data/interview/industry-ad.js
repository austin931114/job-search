// Industry knowledge guide: adtech and marketing technology. Facts from research_notes/Industry knowledge for interviews/adtech.md, checked 2026-12-23.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    ad_openx_job: { g: OWN, t: "OpenX: Support Engineer II posting, saved December 18, 2026", u: "https://jobs.lever.co/openx/7d625db5-f42d-44ed-94c3-f345b7affed4" },
    ad_freestar_job: { g: OWN, t: "Freestar: Data Support Engineer posting, saved December 18, 2026", u: "https://freestar.com/careers/?gh_jid=8989841002" },
    ad_confiant_job: { g: OWN, t: "Confiant: Support Engineer posting, posted December 21, 2026", u: "https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b" },
    ad_freewheel_job: { g: OWN, t: "Comcast: Data Engineer 2, Reston, FreeWheel posting, job record start December 14, 2026", u: "https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1" },
    ad_productsup_job: { g: OWN, t: "Productsup: Delivery Consultant posting, posted December 22, 2026", u: "https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f" },
    ad_boldorange_job: { g: OWN, t: "Bold Orange: Snowflake Data Engineer posting, fetched December 22, 2026", u: "https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c" },
    ad_baublebar_job: { g: OWN, t: "BaubleBar: Analytics Engineer posting, posted October 20, 2026", u: "https://job-boards.greenhouse.io/baublebar/jobs/8303479" },
    ad_freestar_home: { g: OWN, t: "Freestar: Home page, no date shown, read December 23, 2026", u: "https://freestar.com/" },
    ad_maq: { g: OWN, t: "Confiant: MAQ Index 2026, covering 2025, read December 23, 2026", u: "https://www.confiant.com/maq-index" },
    ad_stagwell: { g: OWN, t: "Stagwell: Form 10-Q for the quarter ended September 30, 2026 (SEC), filed October 29, 2026", u: "https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm" },
    ad_productsup_ai: { g: OWN, t: "Productsup: Productsup launches AI channels, March 22, 2026", u: "https://www.productsup.com/media/productsup-launches-AI-channels-to-power-product-discovery-in-AI/" },
    ad_productsup_enrich: { g: OWN, t: "Productsup: Productsup AI Enrich, May 21, 2026", u: "https://www.productsup.com/media/productsup-ai-enrich-news-page/" },
    ad_iab: { g: DATA, t: "IAB: Digital Ad Revenue Climbs to Nearly $300B as IAB Celebrates 30 Year Anniversary, April 16, 2026", u: "https://www.iab.com/news/digital-ad-revenue-climbs-to-nearly-300b-as-iab-celebrates-30-year-anniversary/" },
    ad_ias: { g: DATA, t: "IAS: IAS's 21st Media Quality Report, July 9, 2026", u: "https://integralads.com/news/ias-21st-media-quality-report/" },
    ad_ttd: { g: DATA, t: "The Trade Desk: The Trade Desk Reports Third Quarter 2026 Financial Results, November 9, 2026", u: "https://www.thetradedesk.com/press-room/the-trade-desk-reports-third-quarter-2026-financial-results" },
    ad_google_safety: { g: DATA, t: "Google: 2025 Ads Safety Report, April 16, 2026", u: "https://blog.google/products/ads-commerce/2025-ads-safety-report/" },
    ad_mstate: { g: DATA, t: "MultiState: Twenty-four states now have comprehensive consumer privacy laws, October 28, 2026", u: "https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws" },
    ad_mstate_feb: { g: DATA, t: "MultiState: All of the comprehensive privacy laws that take effect in 2026, February 4, 2026", u: "https://multistate.us/insider/2026/2/4/all-of-the-comprehensive-privacy-laws-that-take-effect-in-2026" },
    ad_tag: { g: DATA, t: "TAG on PR Newswire: US ad industry extends success in fight against fraud with fourth straight year of sub-1% IVT in TAG Certified Channels, October 29, 2024", u: "https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html" },
    ad_digiday: { g: PRESS, t: "Digiday: Ad tech briefing, CTV ad costs rose nearly 20% in Q3 after adjusting for quality, December 1, 2026", u: "https://digiday.com/media-buying/ad-tech-briefing-ctv-ad-costs-rose-nearly-20-in-q3-after-adjusting-for-quality/" },
    ad_digiday_amazon: { g: PRESS, t: "Digiday: Amazon's ads near $20 billion in Q3 as it bets on agentic AI to fuel further growth, October 30, 2026", u: "https://digiday.com/media-buying/amazons-ads-nears-20-billion-in-q3-as-it-bets-on-agentic-ai-to-fuel-further-growth/" },
    ad_ppc_ttd: { g: PRESS, t: "PPC Land: Trade Desk beat Q1 estimates, Wall Street downgraded it anyway, May 10, 2026", u: "https://ppc.land/trade-desk-beat-q1-estimates-wall-street-downgraded-it-anyway/" },
    ad_ppc_openx: { g: PRESS, t: "PPC Land: Robert Horler becomes OpenX's third CEO since January, November 2, 2026", u: "https://ppc.land/robert-horler-becomes-openxs-third-ceo-since-january/" },
    ad_itbrief: { g: PRESS, t: "IT Brief Australia: OpenX rebrands as the Intelligent SSP to cut ad complexity, April 15, 2026", u: "https://itbrief.com.au/story/openx-rebrands-as-the-intelligent-ssp-to-cut-ad-complexity" },
    ad_ppc_comcast: { g: PRESS, t: "PPC Land: Comcast exits NBCUniversal and Sky in 12-month tax-free spin, June 29, 2026", u: "https://ppc.land/comcast-exits-nbcuniversal-and-sky-in-12-month-tax-free-spin/" },
    ad_adx_roundup: { g: PRESS, t: "AdExchanger: Daily News Roundup, October 27, 2026", u: "https://adexchanger.com/daily-news-roundup/tuesday-27102026" },
    ad_reuters: { g: PRESS, t: "The Star (Reuters): Google to appeal against part of US court's decision in monopoly case, April 18, 2025", u: "https://www.thestar.com.my/tech/tech-news/2025/04/18/google-to-appeal-against-part-of-us-court039s-decision-in-monopoly-case" },
    ad_techcrunch: { g: PRESS, t: "TechCrunch: Google spared from ad business breakup, but judge orders changes to how it operates, September 2, 2026", u: "https://techcrunch.com/2026/09/02/google-spared-from-ad-business-breakup-but-judge-orders-changes-to-how-it-operates/" },
    ad_adx_remedy: { g: PRESS, t: "AdExchanger: The Court Just Unsealed Judge Brinkema's Remedies Decision In The Google Ad Tech Antitrust Case, September 16, 2026", u: "https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/" },
    ad_eufine: { g: PRESS, t: "Euronews: EU Commission hits Google with hefty €2.95 billion fine, September 5, 2025", u: "https://www.euronews.com/2025/09/05/eu-commission-hits-google-with-hefty-295-billion-fine" },
    ad_chartbeat: { g: PRESS, t: "Android Headlines: Google search publisher traffic declines 40 percent, on Chartbeat data, October 1, 2026", u: "https://androidheadlines.com/2026/10/google-search-publisher-traffic-declines-40-percent.html" },
    ad_privsandbox: { g: DATA, t: "Google Privacy Sandbox blog: Update on Plans for Privacy Sandbox Technologies, October 17, 2025", u: "https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies" },
    ad_ps_apr25: { g: DATA, t: "Google Privacy Sandbox blog: Next steps for Privacy Sandbox and tracking protections in Chrome, April 22, 2025", u: "https://privacysandbox.google.com/blog/privacy-sandbox-next-steps" },
    ad_gpp: { g: PRESS, t: "TV Technology: IAB Tech Lab Expands Global Privacy Frameworks With GPP Updates and DDRF V2 Release, October 23, 2025", u: "https://www.tvtechnology.com/news/iab-tech-lab-expands-global-privacy-frameworks-with-gpp-updates-and-ddrf-v2-release" },
    ad_foley: { g: PRESS, t: "Foley: Updated CCPA Regulations Approved by California Office of Administrative Law, September 23, 2025", u: "https://www.foley.com/insights/publications/2025/09/updated-ccpa-regulations-approved-by-california-office-of-administrative-law/" },
    ad_benesch: { g: PRESS, t: "Benesch: The privacy patchwork grows, Alabama, Louisiana, Oklahoma and Vermont join the compliance landscape, October 12, 2026", u: "https://www.beneschlaw.com/insight/the-privacy-patchwork-grows-alabama-louisiana-oklahoma-and-vermont-join-the-compliance-landscape/" },
    ad_schain: { g: PRESS, t: "PPC Land: Ad buyers face longer supply chains under IAB Tech Lab's schain 1.1, November 19, 2026", u: "https://ppc.land/ad-buyers-face-longer-supply-chains-under-iab-tech-labs-schain-1-1/" },
    ad_ftc: { g: REG, t: "FTC: FTC, States Sue Amazon Over Secret Ad Surcharge Scheme, August 31, 2026", u: "https://ftc.gov/news-events/news/press-releases/2026/08/ftc-states-sue-amazon-over-secret-ad-surcharge-scheme" },
    ad_doj: { g: REG, t: "US Department of Justice: Department of Justice Again Wins Substantial Relief Against Google, September 16, 2026", u: "https://www.justice.gov/opa/pr/department-justice-again-wins-substantial-relief-against-google" },
    ad_mrc: { g: REG, t: "Media Rating Council: Home page, news items to October 16, 2026, read December 23, 2026", u: "https://mediaratingcouncil.org/" },
    ad_gpc: { g: REG, t: "Global Privacy Control: Home page, no date shown, read December 23, 2026", u: "https://globalprivacycontrol.org/" },
    ad_tcf23: { g: REG, t: "IAB Europe: All you need to know about the transition to TCF v2.3, December 15, 2025", u: "https://iabeurope.eu/all-you-need-to-know-about-the-transition-to-tcf-v2-3/" },
    ad_tcf24: { g: REG, t: "IAB Europe: TCF Policies v5.0.b and Specifications v2.4, confirmation of the timeline (letter), July 16, 2026", u: "https://iabeurope.eu/wp-content/uploads/TCF_V-CMP_comms_TCFpoliciesV5.0.bAndSpecificationsV2.4ConfirmationOf-theTimeline_160726_IABEurope.pdf" },
    ad_coppa: { g: REG, t: "Federal Register (govinfo.gov copy): Children's Online Privacy Protection Rule, final rule, April 22, 2025", u: "https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm" },
    ad_viewability: { g: REG, t: "Google Ad Manager Help: Overview of Viewability and Active View, no date shown, read December 23, 2026", u: "https://support.google.com/admanager/answer/4524488" },
    ad_gmc: { g: REG, t: "Google Merchant Center Help: Product data specification, no date shown, read December 23, 2026", u: "https://support.google.com/merchants/answer/7052112" },
    ad_doj_2025: { g: REG, t: "US Department of Justice: Department of Justice Prevails in Landmark Antitrust Case Against Google, April 17, 2025", u: "https://www.justice.gov/opa/pr/department-justice-prevails-landmark-antitrust-case-against-google" },
    ad_cppa_ab566: { g: REG, t: "California Privacy Protection Agency: Governor Signs Groundbreaking Privacy Bill Making It Easier for Californians to Protect Their Personal Data, October 8, 2025", u: "https://cppa.ca.gov/announcements/2025/20251008_2.html" },
    ad_ortb_release: { g: REG, t: "IAB Tech Lab on GitHub: OpenRTB v2.6-202611 release notes, November 18, 2026", u: "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/releases/tag/2.6-202611" },
    ad_goog10q: { g: DATA, t: "Alphabet: Form 10-Q for the quarter ended September 30, 2026 (SEC), filed October 29, 2026", u: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm" },
    ad_amzn_q3: { g: DATA, t: "Amazon: Amazon.com Announces Third Quarter Results, October 29, 2026", u: "https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx" },
    ad_fiducia: { g: DATA, t: "Fiducia (ANA benchmark partner): Always-On Measurement Separates the Leaders: ANA Q3 2026 Benchmark Shows Performance Gap Widening to 23.6 Points, November 19, 2026", u: "https://www.fiducia.eco/post/always-on-measurement-separates-the-leaders-ana-q3-2026-benchmark-shows-performance-gap-widening-to" },
    ad_isba: { g: DATA, t: "ISBA and PwC: Programmatic supply chain transparency study II, summary, January 18, 2023", u: "https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20(summary)-%2018%20January%202023.pdf" },
    ad_comcast: { g: OWN, t: "NBCUniversal: Comcast Announces Plans to Separate Media and Technology Businesses into Two Leading Public Companies, June 29, 2026", u: "https://nbcuniversal.com/article/comcast-announces-plans-separate-media-and-technology-businesses-two-leading-public-companies" },
    ad_openx_ceo: { g: OWN, t: "OpenX: OpenX Appoints Robert Horler as Chief Executive Officer to Lead The Intelligent SSP's Next Phase of Growth, November 2, 2026", u: "https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/" },
    ad_launchmetrics: { g: OWN, t: "Launchmetrics: Home page, no date shown, read December 23, 2026", u: "https://www.launchmetrics.com/" },
    ad_launchmetrics_miv: { g: OWN, t: "Launchmetrics: What is MIV, edited June 9, 2026", u: "https://www.launchmetrics.com/resources/blog/what-is-miv" },
    ad_adx_judgment: { g: PRESS, t: "AdExchanger: Google And The DOJ Filed Their Proposed Final Judgments In The Ad Tech Case, October 5, 2026", u: "https://www.adexchanger.com/publishers/google-and-the-doj-filed-their-proposed-final-judgments-in-the-ad-tech-case-heres-what-theyre-still-arguing-about/" }
  });

  G.ideas.push(
    { same: "industry#ad-money", imp: "less", t: "Adtech: the money path carries a big fee stack",
      d: "In the ANA benchmark for Q3 2026, transaction costs took 28.5% of programmatic spend before agency fees, and only 43.1% of spend reached a quality impression [[ad_digiday ad_fiducia]]. Programmatic buying reached $162.4 billion in 2025 by the IAB and PwC count [[ad_iab]]." },
    { same: "industry#ad-new", imp: "less", t: "Adtech: Google keeps AdX but must open up to Prebid",
      d: "On September 2, 2026 the court in the US ad tech case rejected a sale of AdX. It ordered Prebid integrations, AdX bids into rival ad servers, published auction rules and bid data for publishers, under a court-appointed monitor for six years [[ad_techcrunch ad_adx_remedy]]. None of it applies until the judge signs a final judgment [[ad_adx_judgment]], and Google says it will appeal after that [[ad_goog10q]]." },
    { same: "industry#ad-new", imp: "less", t: "Adtech: cookies stayed, so privacy runs on laws and signals",
      d: "Google decided on April 22, 2025 to keep third-party cookies in Chrome [[ad_ps_apr25]], and on October 17, 2025 it said it would retire most of the tools it had built to replace them [[ad_privsandbox]]. MultiState counted 24 states with comprehensive privacy laws on October 28, 2026, counting Florida's narrow one [[ad_mstate]], and ad requests carry each user's choices as GPP or TCF strings [[ad_gpp ad_tcf23]]." }
  );

  G.topics.push(
    {
      id: "ad-money",
      group: "ad",
      imp: "less",
      title: "How adtech makes money: fees, quality and CTV",
      terms: ["dsp", "ecpm", "reporting-discrepancy", "reconciliation", "join-fan-out"],
      see: "bi#t-reconcile",
      what: "Every company between advertiser and publisher keeps a fee, so the publisher gets much less than the advertiser paid. Know two or three numbers: how much the middle keeps, how much spend reaches a quality impression, and what connected TV (CTV, streaming watched on a TV) costs. How one ad is sold, shown and counted is in the topic \"Ad tech: the auction, the impression and two counts that disagree\"; this topic covers who earns what.",
      why: "8 employers are in this group: OpenX, Freestar, Confiant, FreeWheel, Productsup, Launchmetrics, Bold Orange and BaubleBar. Their postings name SQL (6), AI tools (5) and discrepancies or reconciliation (4), and none names CPM, page RPM or viewability [[count]]. Each employer's row is More important for its own interview.",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["Take rate and transaction costs", "The share of ad spend that the companies in the middle keep", "28.5% of programmatic spend in Q3 2026, up from 23.7% at the end of 2025; the figure leaves out agency, ad-serving and managed-service fees [[ad_digiday ad_fiducia]]"],
          ["Quality share", "The share of spend that reached impressions that were measurable, viewable, free of detected fraud and outside made-for-advertising sites", "43.1% in Q3 2026, down from 45.1% in Q2: about $431,000 of each $1 million reached publishers for quality impressions [[ad_digiday ad_fiducia]]"],
          ["CTV cost per 1,000 impressions (CPM)", "The raw price, and the price counting only quality impressions", "$20.37 raw (up from $19.97) and $32.26 adjusted (up from $26.97) in Q3 2026; 24% of CTV spend could not be measured [[ad_digiday]]"],
          ["Page RPM and session RPM", "Revenue per 1,000 pageviews, or per 1,000 sessions (visits)", "No benchmark found; Freestar's case studies report changes, such as a 123% rise in session RPM [[ad_freestar_home]]"],
          ["Viewability", "Viewable divided by measured impressions; viewable means 50% of the pixels on screen for 1 second (display) or 2 seconds (video)", "2025 global rates: display 67.9%, video 79.7% [[ad_ias ad_viewability]]"],
          ["ROAS (More important at BaubleBar and Bold Orange)", "Return on ad spend: revenue credited to ads divided by ad spend", "No benchmark found. Each platform credits itself, so keep one written definition, as BaubleBar's posting asks [[ad_baublebar_job]]"],
          ["Malvertising rate (More important at Confiant)", "Dangerous or highly disruptive impressions divided by all impressions", "1 in 133 premium impressions in 2025, about 0.75% [[ad_maq]]"]
        ]
      },
      more: [
        "**The money runs back along the chain.** The advertiser pays its agency and DSP, the DSP pays the SSP, and the SSP pays the publisher, each keeping its cut.",
        "**Who keeps what.** In the benchmark of the ANA (Association of National Advertisers), DSP \"other\" costs rose 1 point and SSP fees fell 0.3 points in Q3 2026 [[ad_digiday]]. PPC Land reported DSP fees of about 1 to 2% at Amazon DSP against the 12 to 15% typically associated with The Trade Desk; neither company confirmed them [[ad_ppc_ttd]]. The classic \"how much reaches the publisher\" figure is older and British: in the 2022 study by ISBA (the UK advertisers' body) and PwC, published January 2023, 65% of advertiser spend reached publishers, against 57% in its 2020 study counted the same way, and the \"unknown delta\", spend no one could trace, fell from 17% to 3%. Both figures leave out agency fees, verification and ad serving [[ad_isba]].",
        "**Where the money is.** By the IAB and PwC count for 2025: digital advertising $294.6 billion, up 13.9%; programmatic $162.4 billion, up 20.5%; video including CTV $78 billion, up 25.4%; commerce media, the ads that retailers sell, $63.4 billion [[ad_iab]]. Amazon's ad revenue was $19.64 billion in Q3 2026, up 11%, or 12% without currency changes [[ad_amzn_q3]].",
        "**Data and AI at work.** OpenX asks for BigQuery and Logs Explorer [[ad_openx_job]]; Freestar for payout and invoice reconciliation [[ad_freestar_job]]. 5 of the 8 postings ask for AI skills [[count]], and Freestar wants AI output checked before any number is shared.",
        { title: "One sentence for each employer", head: ["Employer", "What it sells", "A sentence for your answer"], rows: [
          ["OpenX", "An independent SSP and exchange, \"The Intelligent SSP\" since April 2026 [[ad_itbrief]]", "\"At OpenX, I want to be the person who can show a publisher or a DSP, from the exchange logs and SQL, why a deal did not deliver or a bid lost.\""],
          ["Freestar", "Ad revenue for publishers, with its Flex header bidding product [[ad_freestar_home]]; bought by Stagwell on October 23, 2026 [[ad_stagwell]]", "\"At Freestar, that means following a publisher's revenue from partner feeds through Airflow and BigQuery to the payout, which matters even more now that Stagwell owns the company.\""],
          ["Confiant", "Security for advertising: it detects and blocks malicious ads and scams [[ad_confiant_job]]", "\"At Confiant, the same chain is where attackers hide: in 2025 about one in 133 premium impressions was dangerous or highly disruptive, and support has to decide fast what to block.\" [[ad_maq]]"],
          ["FreeWheel (Comcast)", "Ad platforms for premium video; Buyer Cloud is its DSP [[ad_freewheel_job]]", "\"At FreeWheel, Buyer Cloud turns billions of ad events a day into logs and reports that buyers have to trust, and that work continues as FreeWheel moves with NBCUniversal.\" [[ad_adx_roundup]]"],
          ["Productsup", "Product feeds for shopping, ad and marketplace channels and, since March 22, 2026, AI channels [[ad_productsup_job ad_productsup_ai]]", "\"At Productsup, the product feed is the ad: if a price does not match the landing page or a GTIN, the barcode number, is invalid, the product breaks the channel's rules.\" [[ad_gmc]]"],
          ["Bold Orange", "A customer experience agency; the role builds Snowflake pipelines and AI apps for clients [[ad_boldorange_job]]", "\"At Bold Orange, a client's data from Salesforce, HubSpot or Braze lands in Snowflake, where it has to be clean enough for campaign reporting and for the AI tools built on it.\""],
          ["BaubleBar", "An accessories brand sold direct and in 8,500+ stores: the advertiser [[ad_baublebar_job]]", "\"At BaubleBar I would sit on the advertiser side, where the question is which spend brought in profitable orders, so ROAS has to tie back to Shopify, store sales and finance numbers.\""],
          ["Launchmetrics", "Software used by 1,700+ fashion, lifestyle and beauty brands and agencies, including MIV (Media Impact Value), a money value it puts on press and social mentions [[ad_launchmetrics ad_launchmetrics_miv]]. Renewals and churn: see the B2B SaaS topics", "\"At Launchmetrics, a brand renews when it can show what a show or a launch was worth, so I would make sure each client trusts its MIV reports and uses them.\""]
        ] }
      ],
      breaks: [
        "Quoting a typical eCPM, page RPM or fill-rate figure. No reliable 2025 or 2026 benchmark was found, so talk about changes and causes.",
        "Saying the middlemen take a small cut: transaction costs alone took 28.5% in Q3 2026 [[ad_digiday]].",
        "Sharing a number from an AI tool before checking it against a known total."
      ],
      checks: [
        "Read the employer's product page and last three news posts, and say where it sits between advertiser and publisher.",
        "Prepare one sentence on how you would trace a payout from the logs to the invoice."
      ],
      next: [
        { q: "\"How does an SSP make money?\"", a: "It keeps a fee on each sale through its exchange. OpenX publishes neither its fee rate nor its revenue [[ad_ppc_openx]]." },
        { q: "\"Why does CTV matter?\"", a: "Video including CTV grew 25.4% to $78 billion in 2025 [[ad_iab]], but 24% of CTV spend could not be measured in Q3 2026 [[ad_digiday]]." },
        { q: "\"A publisher says our report shows fewer impressions than theirs. What do you tell them?\"", a: "Say what you will check and by when. Then explain: each system counts at a different moment and filters bots its own way, so some gap is normal, and the contract says which count is billed. Send both counts side by side for the same dates, time zone and deal, say where the gap sits, and keep confirmed facts apart from open questions. More important at OpenX, Freestar and Confiant, whose postings name such gaps [[ad_openx_job ad_freestar_job ad_confiant_job]]." }
      ],
      q: "\"What do you know about our industry?\"",
      a: "Digital advertising is a marketplace that runs in a fraction of a second. When a web page, an app or a streaming show has an ad slot, the publisher's ad server and header bidding code such as Prebid offer it through supply-side platforms like OpenX. Demand-side platforms like The Trade Desk or Amazon bid for advertisers, and each company in the chain keeps a fee. By the IAB's count, programmatic buying reached about 162 billion dollars in 2025, and video, including connected TV, grew about 25 percent. Three changes matter now. In September 2026 a federal judge told Google to open its ad tools to Prebid and rival ad servers instead of selling AdX. Chrome kept third-party cookies, so privacy now runs through state laws and consent signals. And AI is changing how ads are bought, checked and found, while AI search sends publishers less traffic. For someone in data or support, that means following each number from the logs to the invoice and explaining any gap clearly.",
      short: "Digital advertising is a marketplace that runs in a fraction of a second: publishers offer each ad slot, advertisers bid, and every company in the chain keeps a fee. By the IAB's count, programmatic buying reached about 162 billion dollars in 2025. A judge told Google to open its ad tools, Chrome kept third-party cookies, and AI is changing how ads are bought. So I'd follow each number from the logs to the invoice.",
      points: ["**How an ad sells.** Publishers offer the slot through supply-side platforms, and demand-side platforms bid for advertisers.", "**Everyone keeps a fee.** So the publisher gets less than the advertiser paid.", "**The size.** By the IAB's count, programmatic buying reached about 162 billion dollars in 2025, and video grew about 25 percent.", "**Three changes.** A judge told Google to open its ad tools, Chrome kept third-party cookies, and AI changes buying and search traffic.", "**Your part.** Follow each number from the logs to the invoice, and explain any gap clearly."],
      own: "Name one log, SQL or reconciliation task you did, and the gap it explained.",
      basis: "sample",
      s: "ad_iab ad_adx_remedy ad_ps_apr25 ad_chartbeat"
    },
    {
      id: "ad-rules",
      group: "ad",
      imp: "less",
      title: "Adtech rules: consent, state privacy laws and audits",
      terms: ["ssp", "cookie"],
      what: "Each ad request carries the user's privacy choices as coded strings, and every company in the chain must respect them. In the US the rules come from state privacy laws; in Europe from GDPR, through IAB Europe's consent framework. Two industry bodies check the numbers: the Media Rating Council audits how media is counted, and TAG certifies companies against fraud.",
      why: "Less important: none of the 8 postings names TCF, GPP, GPC, GDPR, CCPA, COPPA, the Media Rating Council or TAG [[count]], and these are US jobs. Know each in a sentence or two: they explain revenue drops in one state or country, and they show that you know what an ad request carries.",
      table: {
        head: ["Rule", "What it is", "What it means for you"],
        rows: [
          ["US state privacy laws", "Laws that let people see and delete their data and opt out of its sale and of targeted ads. Indiana, Kentucky and Rhode Island started January 1, 2026 [[ad_mstate_feb]]", "MultiState counted 24 on October 28, 2026, counting Florida's narrow one [[ad_mstate]]. The four passed in 2026 start later: Oklahoma and Louisiana on January 1, 2027, Alabama on May 1, 2027 and Vermont on January 1, 2028 [[ad_benesch]]. That leaves 19 in force at the end of 2026, or 20 counting Florida: a count worked out from these sources, not a published one"],
          ["GPP (Global Privacy Platform)", "IAB Tech Lab's one string for privacy choices, with a US National section and state sections", "The late-2025 update added Maryland, Indiana, Kentucky and Rhode Island, and from 2026 GPP gets two updates a year [[ad_gpp]]"],
          ["GPC (Global Privacy Control)", "A browser setting that tells every site \"do not sell or share my data\"; on by default in Brave and DuckDuckGo, a setting in Firefox [[ad_gpc]]", "Treat it as an opt-out, even with no consent pop-up; the GPC site names the CCPA as requiring it [[ad_gpc]]. Not every state does: Louisiana's new law requires such signals, Oklahoma's and Alabama's do not [[ad_benesch]]. From January 2027 California's Opt Me Out Act makes browsers there offer one, which may mean more opt-outs [[ad_cppa_ab566]]"],
          ["COPPA", "The FTC rule for sites and apps aimed at children under 13", "Compliance with the 2025 changes, including separate parental consent before sharing children's data with third parties such as ad networks, was due April 22, 2026 [[ad_coppa]]"],
          ["CCPA rules", "California's rules on automated decisions, risk assessments and cybersecurity audits", "In effect since January 1, 2026; duties for automated decisions from January 1, 2027 [[ad_foley]]. Sources differ on the later audit dates"],
          ["TCF (for European traffic)", "IAB Europe's consent system under GDPR: the user's choices travel as a TC string with each request", "The move to v2.3 ended February 28, 2026 [[ad_tcf23]]. Consent tools had to move to version 2.4 on the web by October 23, 2026, and must in apps and CTV by February 23, 2027 [[ad_tcf24]]"]
        ]
      },
      more: [
        "**Media Rating Council**: a non-profit body, set up in 1963 at the request of the US Congress, that audits and accredits how media is measured. On July 8, 2026 it published guidance on AI in media measurement [[ad_mrc]]. When two counts disagree, ask whether either one comes from an accredited system.",
        "**TAG** (the Trustworthy Accountability Group) certifies companies that follow its anti-fraud rules. It reported invalid traffic, such as bots, under 1% in TAG-certified US channels for a fourth straight year, in its study of January to June 2024, published October 29, 2024 [[ad_tag]]."
      ],
      breaks: [
        "Giving legal advice about a privacy string. Say what the string says, and send legal questions to the legal team.",
        "Talking about one US privacy law. There are many state laws, with different start dates.",
        "Ignoring GPC: a browser can send an opt-out with no consent pop-up at all."
      ],
      checks: [
        "Find out which states and countries the employer serves, and whether its logs carry GPP and TC strings.",
        "Know the count of state laws and the trio that started January 1, 2026."
      ],
      next: [
        { q: "\"How does GDPR show up in your logs?\"", a: "As TC strings in the ad requests. A missing or invalid string can make vendors skip a European request, which shows up as fewer bids or less revenue for EU traffic." },
        { q: "\"What does Media Rating Council accreditation mean?\"", a: "The council's auditors found that a company measures that metric to the council's standards [[ad_mrc]]. In a dispute, ask whether either count is accredited." }
      ],
      q: "\"Revenue from one US state dropped after a new privacy law started. How would you investigate?\"",
      a: "First I would confirm the drop: the same metric, date range and time zone, compared with the weeks before the start date and with other states. Then I would check what changed in the requests. Under a new state law, more users may opt out, through the consent pop-up or a browser signal like Global Privacy Control, so fewer requests carry data for targeted ads. I would parse the GPP string in a sample of log rows and check that the state's section is present and correct. Next I would look at the buyers: if they bid less often or lower on requests from users who opted out, revenue per thousand impressions falls even when impressions hold. Finally I would separate the expected effect of the law from errors, such as a missing section or a consent tool that drops the string, and report what is confirmed and what is not.",
      short: "First I'd confirm the drop with the same metric, dates and time zone, against the weeks before and other states. Then I'd check the requests: more users may opt out, so I'd parse the GPP string, which carries those choices, and check that the state's section is present and correct. Next I'd see whether buyers bid less on opted-out users. Finally I'd separate the law's expected effect from errors, such as a dropped string.",
      points: ["**Confirm the drop.** Same metric, dates and time zone, against earlier weeks and other states.", "**Check the requests.** More users may opt out, through the consent pop-up or a signal like Global Privacy Control.", "**Read the GPP string.** Check in sample log rows that the state's section is present and correct.", "**Look at the buyers.** Fewer or lower bids on opted-out users cut revenue per thousand impressions.", "**Separate law from error.** Report the expected effect apart from mistakes, such as a consent tool dropping the string."],
      basis: "know",
      s: "ad_gpp ad_gpc ad_mstate_feb"
    },
    {
      id: "ad-new",
      group: "ad",
      imp: "less",
      title: "Adtech in 2025 and 2026: Google, cookies, owners",
      terms: ["header-bidding", "third-party-cookie"],
      see: "web#t-web-cookies",
      what: "Google lost the US ad tech case on liability in 2025, and in 2026 the court ordered it to open up instead of selling AdX. Chrome kept third-party cookies. Several employers in this group changed owners or leaders, and AI started to change ad buying, ad safety and publisher traffic.",
      why: "Less important: no posting names these events [[count]], but an interviewer may ask what changed this year, and the court order touches companies that compete with Google's ad tools, such as OpenX, or build on Prebid, such as Freestar.",
      table: {
        head: ["Date", "What happened", "What it means"],
        rows: [
          ["April 17, 2025", "Judge Leonie Brinkema (Eastern District of Virginia) found Google liable for willfully acquiring and keeping monopoly power in publisher ad servers and ad exchanges; the claims about its advertiser tools and its DoubleClick and AdMeld purchases failed [[ad_doj_2025 ad_reuters]]", "The basis for the 2026 remedies; Google said it would appeal part of it [[ad_reuters]]"],
          ["April 22, 2025", "Google said Chrome would keep its current third-party cookie choices and would not add a new cookie prompt [[ad_ps_apr25]]", "Third-party cookies still work in Chrome unless the user blocks them"],
          ["October 17, 2025", "Google said it would retire most Privacy Sandbox tools, the planned cookie replacements such as Topics (the browser shares a few interest topics instead of an ID) and Protected Audience (retargeting auctions run inside the browser) [[ad_privsandbox]]", "Don't build on Topics or Protected Audience: on December 23, 2026 the Privacy Sandbox site said the Chrome versions have been removed and the Android ones are scheduled for removal [[ad_privsandbox]]"],
          ["June 29, 2026", "Comcast announced a tax-free spin-off of NBCUniversal and Sky, expected to take about a year [[ad_comcast ad_ppc_comcast]]", "FreeWheel goes with NBCUniversal when it lists in 2027, AdExchanger reported [[ad_adx_roundup]]"],
          ["August 31, 2026", "The FTC and 22 states sued Amazon, alleging that it called its Sponsored Products auctions second-price while a hidden \"soft reserve price\", used since 2019, made advertisers pay their own bid about 80% of the time by 2024 [[ad_ftc]]", "Auction rules and fees draw regulators too"],
          ["September 2, 2026", "Remedies, with no sale of AdX: AdX and DFP, Google's publisher ad server, must work with Prebid; AdX must bid into rival ad servers on terms \"functionally equivalent\" to DFP; Google must publish how DFP picks a winner and share bid data with publishers, worldwide, under a court-appointed monitor for six years [[ad_techcrunch ad_adx_remedy ad_doj]]", "Prebid-based sellers and rival SSPs may compete with Google's demand on more equal terms. Nothing applies until the judge signs a final judgment: the two sides' drafts of October 2, 2026 still differed, for example 6 or 12 months for the Prebid work, AdExchanger reported [[ad_adx_judgment]]. Google says it will appeal once the judgment is entered [[ad_goog10q]]; no signed judgment or appeal was reported as of December 23, 2026"],
          ["October 23, 2026", "Stagwell bought Freestar for $50.0 million, plus up to $60.0 million more if targets are met [[ad_stagwell]]", "A new owner for a publisher-side employer"],
          ["November 2, 2026", "Robert Horler became CEO of OpenX [[ad_openx_ceo]], its third since January, PPC Land counted [[ad_ppc_openx]]", "Be tactful about the leadership changes"]
        ]
      },
      more: [
        "**OpenX v. Google:** on August 4, 2025 OpenX sued Google in the same court for triple damages; no later ruling was reported [[ad_ppc_openx]]. Stay neutral about it in an OpenX interview.",
        "**EU:** the European Commission fined Google 2.95 billion euros on September 5, 2025 for favoring AdX [[ad_eufine]]. Google's own filing rounds it to 3.0 billion and says Google appealed in November 2025; the appeal was still pending in October 2026 [[ad_goog10q]].",
        "**Buyers:** The Trade Desk's Q3 2026 revenue was $736 million, down 0.5% from a year earlier [[ad_ttd]]. Amazon showed an \"Amazon Ads Agent\" that plans campaigns from plain-language instructions [[ad_digiday_amazon]].",
        "**Ad safety:** Google blocked or removed 8.3 billion ads in 2025 and suspended 24.9 million advertiser accounts [[ad_google_safety]]. Confiant saw forced redirects with stolen Adobe and Google creatives hijack 59 million sessions [[ad_maq]].",
        "**Publisher traffic:** by Chartbeat's data, Google Search referrals to publishers fell 40.2% between July 2025 and July 2026, and AI chatbots sent 0.01% of publisher traffic [[ad_chartbeat]]. Fewer pageviews mean fewer impressions to sell.",
        "**Standards and feeds:** OpenRTB 2.6-202611 (November 18, 2026) is the first release with SupplyChain 1.1, which can list every company that handled a bid request, not only those in the payment chain [[ad_ortb_release ad_schain]]. Productsup added AI channels (March 22, 2026) and AI Enrich, product details written for AI assistants (May 21, 2026) [[ad_productsup_ai ad_productsup_enrich]]."
      ],
      breaks: [
        "Saying Chrome dropped third-party cookies. Google kept them [[ad_ps_apr25]].",
        "Saying the court ordered Google to sell AdX. It rejected a sale.",
        "Dating the liability ruling to 2024. It came on April 17, 2025.",
        "Taking a side on OpenX's lawsuit in an interview."
      ],
      checks: [
        "Read the employer's last three news posts.",
        "Prepare two sentences on what the remedies mean for a publisher that uses Prebid."
      ],
      next: [
        { q: "\"Do the Google remedies help us?\"", a: "For a Prebid-based seller or an SSP, they could: AdX must work with Prebid and bid into rival ad servers [[ad_adx_remedy]]. The rules start 60 days after the judge signs the final judgment [[ad_adx_judgment]], which was not reported as signed by December 23, 2026, and Google says it will appeal then [[ad_goog10q]]." },
        { q: "\"Is a cookieless web coming?\"", a: "Not in Chrome for now: Google kept third-party cookies [[ad_ps_apr25]]. Privacy depends on state laws, consent strings and signals like GPC." }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "The biggest change is the Google case. In April 2025 a federal judge in Virginia found that Google illegally kept monopoly power in publisher ad servers and ad exchanges. On September 2, 2026 the same judge chose not to force a sale of AdX. Instead, Google must make AdX work with Prebid, send its bids to rival ad servers, publish how its ad server picks a winner, and share bid data with publishers, under a court-appointed monitor for six years. Google says it will appeal once the final judgment is entered. Second, money is under pressure: in the third quarter only about 43 percent of programmatic spend reached a quality impression, and fees took 28.5 percent. Third, owners changed: Stagwell bought Freestar in October, and FreeWheel will move with NBCUniversal in 2027. For a data or support role, that means more partners in the chain and more numbers to reconcile.",
      short: "The biggest change is the Google case. On September 2, 2026 a federal judge chose not to force a sale of AdX, but ordered Google to make it work with Prebid and to share bid data with publishers; Google says it will appeal. Money is also under pressure: only about 43 percent of programmatic spend reached a quality impression in the third quarter of 2026. And owners changed: Stagwell bought Freestar in October.",
      points: ["**Google lost.** In April 2025 a federal judge found it illegally kept monopoly power in publisher ad servers and exchanges.", "**The September 2026 remedy.** No sale of AdX; it must work with Prebid and bid into rival ad servers.", "**Not in force yet.** Google says it will appeal once the final judgment is entered.", "**Fees bite.** In Q3 2026 about 43 percent of programmatic spend reached a quality impression; fees took 28.5 percent.", "**New owners.** Stagwell bought Freestar in October 2026, and FreeWheel goes with NBCUniversal in 2027, AdExchanger reported."],
      basis: "sample",
      s: "ad_reuters ad_techcrunch ad_adx_remedy ad_goog10q ad_digiday ad_stagwell ad_adx_roundup"
    }
  );

  G.practice.push(
    { at: "ind-ad", level: "medium", imp: "less", q: "Adtech: A site earned $1,260 yesterday from 840,000 impressions. It sent 1,050,000 ad requests and had 300,000 pageviews. Work out eCPM, fill rate and page RPM.",
      a: "eCPM = 1,260 / 840,000 x 1,000 = **$1.50**. Fill rate = 840,000 / 1,050,000 = **80%**. Page RPM = 1,260 / 300,000 x 1,000 = **$4.20**. Page RPM is higher than eCPM because the site showed 2.8 ads per pageview (840,000 / 300,000)." },
    { at: "ind-ad", level: "medium", imp: "less", q: "Adtech: The ad server counts 1,250,000 impressions for a deal last week, the buyer's report counts 1,150,000, and the buyer asks for a credit. What do you do?",
      a: "The gap is 100,000, or 8% of the ad server's count. Before agreeing to anything, ask which count the contract bills on and what gap it allows. Then find the cause: line up time zones and dates, compare by deal and creative hour by hour, check where each side counts, and match log rows for one hour. Size any credit only on what you confirm, and write up what is confirmed and what is not, as Freestar's posting asks [[ad_freestar_job]]." },
    { at: "ind-ad", level: "medium", imp: "less", q: "Adtech: Last month Meta reported $50,000 in sales from $10,000 of ad spend, Google reported $40,000 from $8,000, and Shopify shows $70,000 of online sales in total. How do you report ROAS?",
      a: "Each platform's own ROAS is 5.0 (50,000 / 10,000 and 40,000 / 8,000), but together they claim $90,000 of a $70,000 total, so they count some orders twice. Show those as platform-reported. Add a blended figure from the warehouse: 70,000 / 18,000 = about 3.9, which still includes sales that would have happened without ads. Then pick one written rule for the warehouse view, such as last click on UTM-tagged Shopify orders (UTM tags are labels added to ad links), and keep it the same every month. BaubleBar's posting asks for consistent metric definitions [[ad_baublebar_job]]." },
    { at: "ind-ad", level: "easy", imp: "less", q: "Adtech: An advertiser pays $10.00 per 1,000 impressions. The DSP keeps 15%, and the SSP keeps 15% of what is left. What reaches the publisher?",
      a: "$10.00 x 0.85 = $8.50 after the DSP, and $8.50 x 0.85 = about $7.23 after the SSP. This is an illustration, not industry data. The ANA benchmark put transaction costs at 28.5% of programmatic spend in Q3 2026, before agency fees [[ad_digiday]]." },
    { same: "industry#ad-new", level: "medium", imp: "less", q: "Adtech: What did the court order Google to do in September 2026, and why would an SSP or a Prebid-based company care?",
      a: "No sale of AdX. Instead: AdX and DFP integrations with Prebid, AdX bids into rival publisher ad servers on functionally equivalent terms, published rules for how DFP picks a winner, bid data for publishers, and a court-appointed monitor for six years [[ad_adx_remedy ad_doj]]. That could let Prebid setups and rival exchanges compete with Google's demand on more equal terms, once the judge signs the final judgment; Google says it will appeal then [[ad_goog10q]]." },
    { at: "ind-ad", level: "hard", imp: "less", q: "Adtech: A publisher reports that an ad on its site sends phones to a fake virus warning. What do you do?",
      a: "Collect the page address, device, location, time and a screenshot or a HAR capture, the browser's record of network calls. Reproduce it with DevTools or a proxy, follow the redirect chain through the ad code to the creative and the buyer, block the creative or its domain, and tell the SSP or DSP that served it. Record the case and check for false positives, which Confiant's posting names [[ad_confiant_job]]. In 2025 Confiant saw forced redirects using stolen Adobe and Google creatives hijack 59 million sessions [[ad_maq]]." },
    { same: "industry#ad-new", level: "easy", imp: "less", q: "Adtech: Did Google get rid of third-party cookies?",
      a: "No. On April 22, 2025 Google decided to keep third-party cookies in Chrome [[ad_ps_apr25]], and on October 17, 2025 it said it would retire most of the tools meant to replace them, such as Topics and Protected Audience [[ad_privsandbox]]. Privacy now depends on state laws, consent strings such as GPP and TCF, and signals like GPC." },
    { at: "ind-ad", level: "medium", imp: "less", q: "Adtech: How do you use an AI coding tool on revenue data without sharing a wrong number?",
      a: "Let it draft the SQL or the script, then check the result against a known total, check row counts and the grain of each join, test on a small date range, keep customer data out of tools that are not approved, and say what you confirmed. Freestar's posting asks for this habit [[ad_freestar_job]]. Do not use AI in a Bold Orange interview: its posting says AI is not welcome there [[ad_boldorange_job]]." }
  );
})();
