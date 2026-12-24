// Industry knowledge guide: B2B SaaS and developer tools. Facts from research_notes/Industry knowledge for interviews/saas-devtools.md, checked 2026-12-23.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    saas_sfprice: { g: OWN, t: "Salesforce: Agentforce Pricing, no date shown, read December 23, 2026", u: "https://www.salesforce.com/agentforce/pricing/" },
    saas_intercom: { g: OWN, t: "Intercom: Pricing, no date shown, read December 23, 2026", u: "https://www.intercom.com/pricing" },
    saas_zendesk: { g: OWN, t: "Zendesk: Pricing, page modified December 14, 2026", u: "https://www.zendesk.com/pricing/" },
    saas_twilio: { g: OWN, t: "Twilio: SMS Pricing in United States, current as of November 2026", u: "https://www.twilio.com/en-us/sms/pricing/us" },
    saas_circleci: { g: OWN, t: "CircleCI: Pricing, last updated December 22, 2026", u: "https://circleci.com/pricing/" },
    saas_honeycomb: { g: OWN, t: "Honeycomb: Pricing, no date shown, read December 23, 2026", u: "https://www.honeycomb.io/pricing" },
    saas_eleven: { g: OWN, t: "ElevenLabs: Pricing, no date shown, read December 23, 2026", u: "https://elevenlabs.io/pricing" },
    saas_sfq3: { g: OWN, t: "Salesforce: Salesforce Delivers Record Third Quarter Fiscal 2027 Results, December 2, 2026", u: "https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/" },
    saas_braze: { g: OWN, t: "Salesforce: Salesforce Signs Definitive Agreement to Acquire Braze, October 20, 2026", u: "https://www.salesforce.com/news/press-releases/2026/10/20/salesforce-signs-definitive-agreement-to-acquire-braze/" },
    saas_chatgptforce: { g: OWN, t: "Salesforce: Salesforce and OpenAI Introduce ChatGPTforce, December 2, 2026", u: "https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/" },
    saas_circleci_job: { g: OWN, t: "CircleCI: Support Engineer posting, saved December 17, 2026", u: "https://job-boards.greenhouse.io/circleci/jobs/8950379002" },
    saas_usergems_job: { g: OWN, t: "UserGems: Customer Success Manager posting, last updated December 18, 2026", u: "https://job-boards.greenhouse.io/usergems/jobs/5353624004" },
    saas_cj: { g: DATA, t: "Clouded Judgement (Jamin Ball): Clouded Judgement 12.18.26, Price Per Task, December 18, 2026", u: "https://cloudedjudgement.substack.com/p/clouded-judgement-121826-price-per" },
    saas_bvp: { g: DATA, t: "Bessemer Venture Partners: The State of AI 2025, August 13, 2025", u: "https://www.bvp.com/atlas/the-state-of-ai-2025" },
    saas_scap: { g: DATA, t: "SaaS Capital: 2025 B2B SaaS Retention Benchmarks (PDF, 2024 data), September 2025", u: "https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf" },
    saas_scapg: { g: DATA, t: "SaaS Capital: Private SaaS Company Growth Rate Benchmarks, 15th annual survey, no date shown (page copyright 2026)", u: "https://www.saas-capital.com/research/private-saas-company-growth-rate-benchmarks/" },
    saas_bmk: { g: DATA, t: "Benchmarkit: 2025 B2B SaaS Performance Metrics Benchmarks, 2025, no exact date shown", u: "https://www.benchmarkit.ai/2025benchmarks" },
    saas_iconiq: { g: DATA, t: "ICONIQ: The 2025 State of AI Report, survey fielded April 2025", u: "https://www.iconiq.com/growth/reports/2025-state-of-ai" },
    saas_finops: { g: DATA, t: "Linux Foundation: State of FinOps Survey, AI Value and Skills Top Priorities as FinOps Matures, February 19, 2026", u: "https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1" },
    saas_dora: { g: DATA, t: "Google Cloud Blog: Announcing the 2025 DORA Report, September 23, 2025", u: "https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" },
    saas_so: { g: DATA, t: "Stack Overflow: 2025 Developer Survey, AI section, 2025", u: "https://survey.stackoverflow.co/2025/ai" },
    saas_batch: { g: PRESS, t: "The Batch (DeepLearning.AI): Claude Cowork plugins trigger a SaaS stock selloff, but partnerships lead to slight rebound, February 27, 2026", u: "https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound" },
    saas_gibson: { g: PRESS, t: "Gibson Dunn: EU AI Act Omnibus Agreement, Postponed High-Risk Deadlines and Other Key Changes, May 27, 2026", u: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/" },
    saas_ap: { g: PRESS, t: "Arnold & Porter: Colorado Narrows Its AI Law, but the FTC Says That's Not Enough, July 23, 2026", u: "https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough" },
    saas_pragmatic: { g: PRESS, t: "The Pragmatic Engineer: What are Forward Deployed Engineers, and why are they so in demand?, August 12, 2025, with a 2026 update", u: "https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers" },
    saas_aicpa: { g: REG, t: "AICPA and CIMA: AICPA proposes update of SOC 2 Trust Services Criteria, October 28, 2026", u: "https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports" },
    saas_fedramp: { g: REG, t: "FedRAMP: Choosing a Certification Path, no date shown, read December 23, 2026", u: "https://fedramp.gov/2026/providers/start/path/" },
    saas_fedramp2: { g: REG, t: "FedRAMP: FedRAMP certification paths are heating up, July 30, 2026", u: "https://www.fedramp.gov/2026-07-30-fedramp-certification-paths-are-heating-up/" },
    saas_dataact: { g: REG, t: "European Commission: Data Act, last updated November 27, 2026", u: "https://digital-strategy.ec.europa.eu/en/policies/data-act" },
    saas_eurlex: { g: REG, t: "EUR-Lex: Regulation (EU) 2026/1744 of 8 July 2026, the Digital Omnibus on AI, Official Journal of July 24, 2026", u: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" },
    saas_gdpr: { g: REG, t: "EUR-Lex: Regulation (EU) 2016/679, the GDPR, Article 28 (Processor)", u: "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng" },
    saas_aicpasoc: { g: REG, t: "AICPA and CIMA: Maintaining high standards for SOC engagements (video page), December 6, 2023", u: "https://www.aicpa-cima.com/professional-insights/video/maintaining-high-standards-for-soc-engagements" },
    saas_cosb: { g: REG, t: "Colorado General Assembly: SB26-189, Automated Decision-Making Technology, governor signed May 14, 2026", u: "https://leg.colorado.gov/bills/SB26-189" },
    saas_coag: { g: REG, t: "Colorado Attorney General: cover letter to the final rules for SB 26-189 and HB 26-1263, December 11, 2026", u: "https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf" },
    saas_fedramp3: { g: REG, t: "FedRAMP: FedRAMP Certification, rules reference, changelog to December 3, 2026", u: "https://www.fedramp.gov/2026/reference/fedramp-certification/" },
    saas_focus: { g: REG, t: "FinOps Foundation: Introducing FOCUS 1.5, December 10, 2026", u: "https://www.finops.org/insights/introducing-focus-1-5/" },
    saas_mcp: { g: REG, t: "Model Context Protocol blog: The 2026-07-28 Specification, July 28, 2026", u: "https://blog.modelcontextprotocol.io/posts/2026-07-28/" },
    saas_reuters: { g: PRESS, t: "Reuters, via The Star: Selloff wipes out nearly $1 trillion from software and services stocks as investors debate AI's existential threat, February 4, 2026", u: "https://www.thestar.com.my/tech/tech-news/2026/02/04/us-software-stocks-hit-by-anthropic-wake-up-call-on-ai-disruption" },
    saas_sfagents: { g: OWN, t: "Salesforce: How Agents Will Work with Salesforce, and What It Will Cost, December 2, 2026", u: "https://www.salesforce.com/news/stories/agents-pricing-packaging-update/" },
    saas_futurum: { g: PRESS, t: "Futurum: Salesforce Agent Pricing Meters Outside AI, December 4, 2026", u: "https://futurumgroup.com/insights/salesforce-agent-pricing-meters-outside-ai/" },
    saas_constellation: { g: PRESS, t: "Constellation Research: news story on Salesforce's third quarter results, December 2, 2026", u: "https://www.constellationr.com/insights/news/salesforce-delivers-strong-q3-q4-outlook-hit-strong-us-dollar" },
    saas_cmswire: { g: PRESS, t: "CMSWire: Salesforce & OpenAI Launch ChatGPTforce Integration, December 3, 2026", u: "https://www.cmswire.com/customer-experience/salesforce-openai-launch-chatgptforce-integration/" },
    saas_finout: { g: PRESS, t: "Finout (a FinOps software vendor): FOCUS 1.5 for AI Costs, What Changes and How to Use It, December 17, 2026, updated December 22, 2026", u: "https://www.finout.io/blog/focus-1-5-for-ai-costs-what-changes-and-how-to-use-it" },
    saas_stripe: { g: OWN, t: "Stripe: Essential SaaS metrics, What your business should be tracking to optimize growth, last updated April 13, 2026", u: "https://stripe.com/resources/more/essential-saas-metrics" },
    saas_gitlab: { g: OWN, t: "GitLab Handbook: Customer Onboarding (customer success managers), no date shown, read December 23, 2026", u: "https://handbook.gitlab.com/handbook/customer-experience/csm/onboarding/" },
    saas_telnyx: { g: OWN, t: "Telnyx: home page, read December 23, 2026", u: "https://telnyx.com/" },
    saas_hologram: { g: OWN, t: "Hologram: home page, read December 23, 2026", u: "https://www.hologram.io/" },
    saas_boomi: { g: OWN, t: "Boomi: home page, read December 23, 2026", u: "https://boomi.com/" },
    saas_appfire: { g: OWN, t: "Appfire: Customer Success Manager posting, published December 23, 2026", u: "https://job-boards.greenhouse.io/appfire/jobs/4766281005" },
    saas_deepgram: { g: OWN, t: "Deepgram: home page, read December 23, 2026", u: "https://deepgram.com/" },
    saas_acquia: { g: OWN, t: "Acquia: home page, read December 23, 2026", u: "https://www.acquia.com/" },
    saas_nash: { g: OWN, t: "Nash: home page, read December 23, 2026", u: "https://www.nash.ai/" },
    saas_lattice: { g: OWN, t: "Lattice: home page, read December 23, 2026", u: "https://lattice.com/" },
    saas_rainfocus: { g: OWN, t: "RainFocus: home page, read December 23, 2026", u: "https://www.rainfocus.com/" },
    saas_roo: { g: OWN, t: "Roo: home page, read December 23, 2026", u: "https://roo.vet/" },
    saas_sovos: { g: OWN, t: "Sovos: home page, read December 23, 2026", u: "https://sovos.com/" },
    saas_fieldguide: { g: OWN, t: "Fieldguide: home page, read December 23, 2026", u: "https://www.fieldguide.com/" },
    saas_imanage: { g: OWN, t: "iManage: home page, read December 23, 2026", u: "https://imanage.com/" },
    saas_ecrs: { g: OWN, t: "ECRS: home page, read December 23, 2026", u: "https://www.ecrs.com/" },
    saas_trackit: { g: OWN, t: "Trackit: home page, read December 23, 2026", u: "https://www.trackittransit.com/" },
    saas_solen: { g: OWN, t: "Solen Software Group: home page, read December 23, 2026", u: "https://www.solensoftwaregroup.com/" },
    saas_cordance: { g: OWN, t: "Cordance: About us, read December 23, 2026", u: "https://cordance.co/about-us/" },
    saas_chooch: { g: OWN, t: "Chooch: home page, read December 23, 2026", u: "https://www.chooch.com/" },
    saas_lonewolf: { g: OWN, t: "Lone Wolf Technologies: home page, read December 23, 2026", u: "https://www.lwolf.com/" },
    saas_launchmetrics: { g: OWN, t: "Launchmetrics: home page, read December 23, 2026", u: "https://www.launchmetrics.com/" },
    saas_rfa: { g: OWN, t: "RFA (Richard Fleischman & Associates): home page, read December 23, 2026", u: "https://www.rfa.com/" },
    saas_testlio: { g: OWN, t: "Testlio: home page, read December 23, 2026", u: "https://testlio.com/" },
    saas_evio: { g: OWN, t: "Evio Pharmacy Solutions: home page, read December 23, 2026", u: "https://www.evio.com/" },
    saas_pennfoster: { g: OWN, t: "Penn Foster: home page, read December 23, 2026", u: "https://www.pennfoster.edu/" },
    saas_yipit: { g: OWN, t: "YipitData: home page, read December 23, 2026", u: "https://www.yipitdata.com/" },
    saas_databento: { g: OWN, t: "Databento: pricing page (usage-based or subscription plans), read December 23, 2026", u: "https://databento.com/pricing" },
    saas_torc: { g: OWN, t: "Torc Robotics: home page, read December 23, 2026", u: "https://torc.ai/" },
    saas_sereact: { g: OWN, t: "Sereact: home page, read December 23, 2026", u: "https://sereact.ai/" }
  });

  G.ideas.push(
    { imp: "more", t: "SaaS: pricing is moving from seats to actions and outcomes",
      d: "Salesforce charges 10 cents per agent action and $2 per conversation beside its seats [[saas_sfprice]], Zendesk $1.50 to $2.00 per automated resolution [[saas_zendesk]] and Intercom 99 cents per outcome [[saas_intercom]]. On the fear of fewer seats, the S&P 500 Software & Services index lost 25% between January 12 and February 23, 2026 [[saas_batch]]." },
    { imp: "more", t: "SaaS: retention is the number to know, and growth slowed",
      d: "Median net revenue retention was 109% for public software on December 18, 2026 [[saas_cj]] and 101% for private B2B companies on 2024 data, with gross retention of 88% to 91% [[saas_scap saas_bmk]]. Public companies expect 13% growth; private ones grew 22% in 2025 [[saas_cj saas_scapg]]." },
    { imp: "more", t: "SaaS: AI lowers gross margins and brings new laws",
      d: "Fast-growing AI products keep about 60% of revenue as gross margin, and the fastest about 25%, against a 76% median for public software [[saas_bvp saas_cj]]. The EU AI Act's transparency duty applies from August 2, 2026, while its stand-alone high-risk rules were moved to December 2, 2027 [[saas_gibson saas_eurlex]]." }
  );

  G.topics.push(
    {
      id: "saas-money",
      group: "saas",
      imp: "more",
      title: "How SaaS makes money: seats, usage and outcomes",
      terms: ["usage-pricing", "outcome-pricing", "saas-gross-margin", "nrr", "grr", "arr", "churn", "contraction", "expansion-mrr", "time-to-first-value"],
      see: "bi#t-saas se#t-value design#t-modelcost",
      what: "Business software sold as a service over the internet (SaaS) earns most of its money from subscriptions, often a price per user, called a **seat**, paid a year ahead. Since 2025, prices have moved toward **usage**, **credits** and **outcomes**, because AI agents now do work that used to need a paid seat. The two numbers to know are net revenue retention and gross margin.",
      why: "More important. The 44 saved postings of 41 employers in this group name the work: APIs at 33, demos at 22, Python at 16, AI agents and SQL at 15 each, implementation at 14 and MCP at 6. Revenue metrics are rare: Appfire's customer success posting names ARR and gross and net retention, Penn Foster's names net revenue retention and churn, and UserGems sets a net retention target; none names CAC or the Rule of 40 [[count saas_usergems_job]]. So the metrics matter most for customer success, sales operations, GTM and FinOps, and less for support and software jobs.",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["Net revenue retention (NRR)", "What last year's customers pay now, divided by what they paid then; new customers never count", "109% public median, December 18, 2026 [[saas_cj]]; 101% private B2B median, 2024 data [[saas_scap saas_bmk]]"],
          ["Gross revenue retention (GRR)", "The same without upgrades, so never above 100%", "91% (SaaS Capital) or 88% (Benchmarkit), private medians, 2024 data [[saas_scap saas_bmk]]"],
          ["Churn (More important for customer success)", "Customers who stop paying. Customer churn: customers lost / customers at the start. Revenue churn: their recurring revenue lost / recurring revenue at the start", "Stripe's example: 200 of 2,000 customers leave in a month, a 10% customer churn rate [[saas_stripe]]. 100% minus GRR is the year's loss to churn and downgrades, 9% to 12% at the private medians by our sum"],
          ["Expansion (More important for customer success)", "More revenue from customers you already have: more seats, a higher plan, more usage or another product. NRR counts it; GRR does not", "Appfire's customer success manager owns renewals and looks for cross-sell and upsell [[saas_appfire]]; UserGems sets a net retention target [[saas_usergems_job]]"],
          ["Onboarding and time to value (More important for customer success and implementation)", "Onboarding is the start-up work after the sale: kickoff, access, a success plan. Time to value is the days from the contract to the customer's first real result", "GitLab counts first value when at least 10% of the production licenses are active, with a goal of 30 days, and aims to finish onboarding in 45 days [[saas_gitlab]]"],
          ["Gross margin", "Revenue minus the cost of delivering it (hosting, AI model calls, support staff), divided by revenue", "76% public median, December 18, 2026 [[saas_cj]]; about 60% for fast-growing AI startups and 25% for the fastest, August 13, 2025 [[saas_bvp]]"],
          ["Growth", "Revenue against the year before", "13% expected for public companies, December 18, 2026 [[saas_cj]]; 22% for private ones in 2025 [[saas_scapg]]"],
          ["CAC payback", "Months to earn back the cost of winning a customer (CAC)", "41 months public median, December 18, 2026, on gross profit: last quarter's sales and marketing cost / (the quarter's net new ARR x gross margin) x 12 [[saas_cj]]; the rule of thumb is about 12 [[saas_bmk]]"],
          ["Rule of 40 (Can skip outside FinOps and sales ops)", "Growth % plus free cash flow margin %; 40 or more is healthy", "13% plus 22% for the public medians of December 18, 2026, about 35 by our sum [[saas_cj]]"]
        ]
      },
      more: [
        { title: "Four ways to charge, read on the companies' own pages", head: ["Model", "How it charges", "Example"], rows: [
          ["Seats", "Per user per month, usually paid yearly", "Zendesk: $19, $55 or $115 per agent [[saas_zendesk]]"],
          ["Usage or credits", "Measured use, or prepaid credits used up by each action", "Twilio: 0.83 cents per US text message part, plus carrier fees [[saas_twilio]]; CircleCI: 10 credits a minute on a Linux Medium machine [[saas_circleci]]"],
          ["Hybrid", "Seats or a base fee, plus usage", "Salesforce: seats, plus Flex Credits at 10 cents per agent action, plus $2 per conversation [[saas_sfprice]]"],
          ["Outcomes", "Only for a defined result", "Intercom: 99 cents per Fin outcome [[saas_intercom]]; Zendesk: $1.50 to $2.00 per automated resolution [[saas_zendesk]]"]
        ] },
        { title: "One sentence for each employer", head: ["Employer", "What it sells", "A sentence for your answer"], rows: [
          ["Software for developers and data: CircleCI, Honeycomb, Twilio, Telnyx, Hologram, Yugabyte, SingleStore, Boomi, Appian, Dataiku, vCluster Labs, Appfire", "Build and test services, observability, messaging and phone APIs and IoT SIM connectivity [[saas_telnyx saas_hologram]], databases, integration [[saas_boomi]], low-code and AI platforms, and apps for Atlassian tools such as Jira [[saas_appfire]]", "\"Pricing here already follows use, such as CircleCI's credits and Honeycomb's events, and 84 percent of developers use or plan to use AI tools, so the job is getting value without surprise charges.\" [[saas_honeycomb saas_so]]"],
          ["Customer experience and voice AI: Talkdesk, NICE, ElevenLabs, Deepgram", "Contact center software, AI voice agents and speech APIs [[saas_deepgram]]; ElevenLabs charges 1 credit per character of speech [[saas_eleven]]", "\"AI agents now take the simple calls and chats, vendors charge per resolution, and since August 2, 2026 the EU AI Act requires telling people they are talking to an AI.\" [[saas_gibson]]"],
          ["Sales, commerce and workplace software: Salesforce, UserGems, Adaption, Shopify, Nash, Acquia, RainFocus, Appspace, Lattice, Beam", "CRM, buying signals, online stores, delivery logistics [[saas_nash]], web content [[saas_acquia]], events [[saas_rainfocus]], workplace, HR [[saas_lattice]] and public sector AI tools", "\"AI agents now do research and outreach that once needed more sales seats, which is why Salesforce charges per agent action beside its seats.\" [[saas_sfprice]]"],
          ["Marketplaces: Clipboard Health, Roo", "Clipboard fills shifts at healthcare facilities, not a subscription business; Roo connects vets and vet techs with animal hospitals for relief shifts and jobs [[saas_roo]]", "\"For a marketplace, the numbers are fill rate, the share of posted shifts filled, and take rate, the share of each transaction the platform keeps.\""],
          ["Software for one industry or one set of rules: Sovos, Fieldguide, iManage, ECRS, Solen (Trackit), Cordance, Chooch, Lone Wolf, Launchmetrics", "Tax compliance [[saas_sovos]], and software for audit firms [[saas_fieldguide]], law firms [[saas_imanage]], grocery stores [[saas_ecrs]], transit agencies [[saas_trackit]], hospital supply rooms [[saas_chooch]], real estate brokers [[saas_lonewolf]] and fashion brands [[saas_launchmetrics]]. Solen buys such companies to keep, and Cordance works to grow them [[saas_solen saas_cordance]]", "\"The edge is deep knowledge of one industry's rules, so AI features must be accurate and easy to audit.\""],
          ["Services, not software: RFA, Testlio, Evio, Penn Foster", "RFA runs IT, security and cloud for financial firms such as hedge funds, as a managed services provider (MSP) [[saas_rfa]]; Testlio tests clients' apps with its platform and freelance testers [[saas_testlio]]; Evio works to lower health plans' spending on high-cost drugs [[saas_evio]]; Penn Foster sells online career training to students and employers [[saas_pennfoster]]", "\"These firms sell a service, so the proof is the result for the client: fewer tickets, fewer bugs, lower drug spending or staff trained.\""],
          ["Data for investors and traders: YipitData, Databento", "YipitData sells market intelligence to investors, brands and retailers, built from more than 40 sources such as consumer receipts and card transactions [[saas_yipit]]. Databento sells real-time and historical market data for futures, stocks and options, collected at the exchanges' own data centers and delivered through APIs, priced per gigabyte used or by monthly subscription [[saas_databento]]", "\"The product is the data, so the questions are where it comes from, how it is cleaned and checked, and how soon the client gets it.\""],
          ["Robots and self-driving trucks: Torc Robotics, Sereact", "Torc, owned by Daimler Truck, is building self-driving trucks for long-haul freight [[saas_torc]]; Sereact sells robots run by its own AI model that pick items in warehouses [[saas_sereact]]", "\"Revenue depends on machines doing real work safely, so testing and fitting into the customer's daily operations come first.\""]
        ] }
      ],
      breaks: [
        "Calling every recurring dollar ARR. Services fees are not ARR, and usage that swings needs a stated rule.",
        "Quoting NRR without GRR. Upgrades can hide heavy losses.",
        "Saying AI makes software cheaper to run. Every AI answer costs compute."
      ],
      checks: [
        "Read the employer's pricing page and say in one sentence how it charges.",
        "If it is a public company, find its latest retention figure and growth rate."
      ],
      next: [
        { q: "\"Why look at NRR and GRR together?\"", a: "GRR shows what you keep; NRR adds what existing customers grow. The gap shows how much growth covers losses." },
        { q: "\"How would AI pricing change your job?\"", a: "Under usage and outcome pricing, a wrong AI answer or a questioned outcome becomes a billing ticket, so support work moves revenue directly." },
        { q: "\"How would you shorten a new customer's time to value?\"", a: "Agree on one measurable first result, such as GitLab's 10% of licenses active within 30 days [[saas_gitlab]]. Then clear what blocks it, such as access, single sign-on, data and training, track it every week, and raise a slow start long before the renewal." }
      ],
      q: "\"What do you know about our industry?\"",
      a: "Here is how I see the industry. For years, business software was sold by the seat, a price per user per month. AI agents are changing that, because one agent can do work that used to need several users. Early this year that worry took about a quarter off software stock prices in six weeks. Companies are answering by charging for work done. Salesforce charges about ten cents per agent action, and Zendesk and Intercom charge for each conversation their AI resolves. So two numbers matter most. One is net revenue retention: what existing customers pay a year later. The median public software company is at about 109 percent. The other is gross margin, because every AI answer costs computing power. Fast-growing AI products keep about 60 percent of revenue, against about 76 for a typical software company. That is where my background helps: I build data pipelines and AI apps, and I measure whether they work.",
      short: "For years, business software was sold by the seat, a price per user per month. AI agents are changing that, so companies now charge for work done: Salesforce about ten cents per agent action, Zendesk and Intercom per resolved conversation. The two numbers that matter most are net revenue retention, about 109 percent at the median public company in December 2026, and gross margin, because every AI answer costs computing power.",
      points: ["**From seats to work.** Software was priced per user; AI agents now do work that needed several users.", "**New prices.** Salesforce charges about ten cents per agent action; Zendesk and Intercom charge per resolved conversation.", "**Net revenue retention.** What existing customers pay a year later: about 109 percent at the median public company in December 2026.", "**Gross margin.** Fast-growing AI products kept about 60 percent of revenue in 2025, against about 76 for a typical software company in 2026.", "**Your fit.** You build data pipelines and AI apps, and measure whether they work."],
      own: "Name one data pipeline or AI app you built, and the number that showed it worked.",
      basis: "sample",
      s: "saas_batch saas_sfprice saas_zendesk saas_intercom saas_cj saas_bvp",
      deep: [
        "**Why AI lowers gross margin.** Every AI answer runs a model, paid per token or per hour of GPU time, so cost grows with use. ICONIQ says that as AI products mature, cloud, inference and governance costs overtake staff as the largest cost; in its April 2025 survey, 37% of 300 software executives planned to change their pricing within a year [[saas_iconiq]].",
        "**How support work changes.** At CircleCI, AI agents answer customers first; support engineers write the agents' instructions, test their answers and take what the agents cannot solve [[saas_circleci_job]]. Honeycomb, ElevenLabs, Salesforce, Chooch and Telnyx hire forward deployed engineers, who build inside a customer's team [[count]]; a 2026 update to one article puts such listings up about 4 times in 12 months [[saas_pragmatic]]."
      ]
    },
    {
      id: "saas-rules",
      group: "saas",
      imp: "less",
      title: "SaaS deal rules: SOC 2, privacy and AI laws",
      terms: ["data-processing-agreement", "soc-2-report", "security-questionnaire", "data-residency", "fedramp", "business-associate-agreement"],
      see: "se#t-rfp design#t-security",
      what: "Before a large customer buys, its security and legal teams ask for proof: a **SOC 2** report, a signed **data processing agreement** for personal data, where the data is stored, and now how AI is used. In support, solutions and success roles you rarely own these documents, but you send them, explain what they cover, and route the hard questions.",
      why: "Less important: postings rarely name the rules. SOC 2 appears in the postings of 1 of the 41 employers (Chooch) and HIPAA in 2 (Chooch, Evio); none names GDPR, ISO 27001, FedRAMP or data residency. Security appears in the job text of 13 and privacy in 5; at 7 more, the word appears only in the employer's privacy notice [[count]]. The questions still come up in enterprise deals. AI laws matter more at ElevenLabs, NICE, Talkdesk, Dataiku, Sovos and vCluster Labs.",
      table: {
        head: ["Rule", "What it is", "What it means for you"],
        rows: [
          ["SOC 2", "A CPA firm's report on a vendor's controls against the AICPA Trust Services Criteria. Type I checks the controls as of one date; Type II also tests how they worked over a period [[saas_aicpasoc]]", "Send the latest Type II, often from a trust center after an NDA (non-disclosure agreement). As of December 2026, draft 2027 criteria are open for comment until January 15, 2027 [[saas_aicpa]]"],
          ["GDPR and the DPA", "The EU privacy law, and the contract on how the vendor handles personal data, with its subprocessors, the vendor's own vendors. GDPR Article 28 says what it must hold: use the data only on the customer's written instructions, keep it secure, add subprocessors only with the customer's written approval, help with people's requests, delete or return the data at the end, and allow audits [[saas_gdpr]]", "Sign the DPA, share the subprocessor list, confirm the hosting region, delete or export one person's data, add an AI model provider"],
          ["EU AI Act", "The EU's risk-based AI law. Article 50: tell people when they deal with an AI, and mark AI-generated content", "Article 50 from August 2, 2026. Stand-alone high-risk uses such as hiring from December 2, 2027; AI in regulated products from August 2, 2028 [[saas_gibson saas_eurlex]]"],
          ["Colorado SB 26-189", "Signed May 14, 2026 [[saas_cosb]]: a narrow law on automated decisions in 7 areas, among them employment, housing, lending and insurance", "From January 1, 2027: notice before use, and after a bad outcome the rights to correct data and ask for human review. Only the Attorney General enforces it [[saas_ap]]. The office's rules take effect January 14, 2027, and it said on December 11, 2026 that it will take no enforcement action for the first three months after that [[saas_coag]]"],
          ["FedRAMP 20x (Can skip outside federal sales)", "The US government's approval for cloud services, now called Certification, in classes A to D [[saas_fedramp]]", "Class A accepts a SOC 2 Type II, a FedRAMP readiness assessment or a GovRAMP certification from the past 12 months [[saas_fedramp3]]. Within 12 months of an agency using it, the provider must start moving to Class B or higher. Class A opened August 3, 2026 [[saas_fedramp2]]"]
        ]
      },
      more: [
        "**EU Data Act:** applies since September 12, 2025, with rules for data from connected products and for switching cloud providers [[saas_dataact]]. When asked for data residency, ask whether it covers backups, logs, support staff abroad and the AI model provider.",
        "**Colorado may change again:** on July 1, 2026 the FTC proposed a statement that federal law may override the Colorado law [[saas_ap]].",
        "**HIPAA** (More important at Evio and Chooch, whose postings name it [[count]]): a vendor that handles health data for a health company signs a business associate agreement."
      ],
      breaks: [
        "Saying a SOC 2 report proves the customer's setup is safe. It covers the vendor's controls only.",
        "Giving August 2, 2026 for the EU high-risk rules. Stand-alone high-risk uses now start December 2, 2027.",
        "Guessing on a security questionnaire. A wrong yes can become a contract problem."
      ],
      checks: [
        "Open the employer's trust center: which SOC 2 type, which subprocessors, which hosting regions.",
        "Find out whether it sells in Europe or to federal agencies, and which AI model providers it uses."
      ],
      next: [
        { q: "\"Does the EU AI Act apply to the chatbot we sell?\"", a: "Its transparency duty does, since August 2, 2026 [[saas_gibson]]. Heavier duties depend on the use, such as hiring." },
        { q: "\"How do SOC 2 and ISO 27001 differ?\"", a: "ISO 27001 is a certification, so the answer is yes or no. SOC 2 is an auditor's report that the customer reads." }
      ],
      q: "\"A prospect asks for your SOC 2 report and whether your AI provider sees their data. How do you answer?\"",
      a: "I would send our latest SOC 2 Type II report through our trust center, usually after they accept an NDA, a non-disclosure agreement. I would explain what it is: an independent auditor's report on how our controls worked over several months. It covers our controls, not their own settings. For the AI question, I would point to our data processing agreement and its list of subprocessors, the outside companies that handle their data, where our model provider should be listed. Then I would give only the facts we have in writing: what data is sent to the model, how long it is kept, and whether it is used for training. Anything I cannot confirm, I would take to our security team instead of guessing, and I would come back with a written answer the same week.",
      short: "I'd send our latest SOC 2 Type II report, usually after an NDA, and explain that it covers our controls, not their settings. For the AI question, I'd point to the data processing agreement and its subprocessor list, and give only what we have in writing: what data the model gets, how long it is kept and whether it is used for training. Anything I can't confirm goes to our security team.",
      points: ["**SOC 2 Type II.** Send the latest report through the trust center, usually after an NDA.", "**What it covers.** Our controls over several months, not the customer's own settings.", "**The AI provider.** Point to the data processing agreement and its list of subprocessors, which should name it.", "**Facts in writing.** What data goes to the model, how long it is kept, and whether it is used for training.", "**Never guess.** Take open questions to the security team and come back in writing the same week."],
      basis: "know",
      s: "saas_aicpa"
    },
    {
      id: "saas-new",
      group: "saas",
      imp: "more",
      title: "SaaS in 2025 and 2026: the selloff, prices, AI laws",
      terms: ["seat-compression", "mcp", "ai-agent"],
      see: "design#t-agents",
      what: "In early 2026 investors feared that AI agents would cut the number of paid seats, and software stocks fell hard. Vendors answered with prices for agent actions and outcomes. New laws and standards for AI followed: new EU dates, a draft of the next SOC 2 criteria, a new MCP version, and FOCUS billing data that covers AI.",
      why: "More important: seat compression touches every seat-priced employer in this group, such as Salesforce, NICE, Talkdesk, Appian, Appspace, UserGems and Acquia, and every renewal talk. AI agents appear in the postings of 15 of the 41 employers and MCP in 6 [[count]].",
      table: {
        head: ["Date", "What happened", "What it means"],
        rows: [
          ["January 12 to February 23, 2026", "Anthropic released Claude Cowork (January 12) and 11 Cowork plugins (January 30). On February 3, four days after the plugins, the S&P 500 Software & Services index fell nearly 4% in one day [[saas_batch saas_reuters]]; over the whole period it lost 25% [[saas_batch]]", "Investors priced in seat compression. New integrations on February 24 lifted stocks only partly [[saas_batch]]"],
          ["July 8 to 27, 2026", "The EU adopted the Digital Omnibus on AI as Regulation (EU) 2026/1744 of July 8, published it on July 24, and it came into force on July 27 [[saas_eurlex]]", "High-risk rules move to December 2, 2027; transparency stays at August 2, 2026 [[saas_eurlex]]. The May 2026 deal is dated May 6 or May 7, by source [[saas_gibson]]"],
          ["July 28, 2026", "MCP version 2026-07-28 replaced 2025-11-25; Roots, Sampling and Logging are deprecated, with at least 12 months before removal [[saas_mcp]]", "Check which version your customers' clients use"],
          ["October 20, 2026", "Salesforce agreed to buy Braze for $47.50 a share, about $5.66 billion in enterprise value [[saas_braze]]", "Messaging joins the CRM. Closing is expected in Salesforce's fiscal year 2028, which starts in February 2027"],
          ["October 28, 2026", "The AICPA released draft 2027 SOC 2 criteria with AI points of focus, such as model monitoring, prompt manipulation and data poisoning [[saas_aicpa]]", "If approved, they apply to engagements starting on or after December 31, 2027"],
          ["December 2 and 3, 2026", "Salesforce priced outside AI agents, such as Claude, Copilot and ChatGPT, that reach it through MCP servers or APIs instead of its own screens: an agent acting for one user comes with that user's seat, up to a monthly number of actions; an agent acting for the company will pay 1 or 10 cents per action, and nothing is charged before 30 days' written notice [[saas_sfagents saas_futurum]]. FOCUS 1.5, the common format for cloud and SaaS charges, was approved on December 3 with fields for AI models and tokens [[saas_focus saas_finout]]", "AI agents become paying users, and AI cost a line that finance tracks"],
          ["December 18, 2026", "The median public software company was valued at 4.2 times its revenue expected over the next 12 months; over 22% growth, 13.2 times; under 15%, 2.8 times [[saas_cj]]", "Investors pay far more for fast growth"]
        ]
      },
      more: [
        "**Salesforce, quarter ended October 31, 2026:** revenue $11.6 billion, up 13%, with $470 million from Informatica [[saas_sfq3 saas_constellation]]. Salesforce reported that the premium share of its licenses, led by the new Max Edition, grew nearly 30% from the previous quarter, to about 6% of Sales and Service Cloud licenses; no Agentforce ARR figure was given [[saas_sfq3]]. ChatGPTforce, launched with OpenAI the same day, puts Salesforce CRM inside ChatGPT [[saas_chatgptforce saas_cmswire]].",
        "**FinOps:** 98% of teams now manage AI spending, against 31% two years earlier (State of FinOps 2026, 1,192 respondents) [[saas_finops]].",
        "**Developers:** 84% use or plan to use AI tools, but 46% distrust their accuracy [[saas_so]]. DORA found in 2025 that AI use goes with faster delivery but less stable releases [[saas_dora]]."
      ],
      breaks: [
        "Saying AI will simply replace SaaS. The fear was about seats, and vendors answered by charging for agent work.",
        "Giving the old date, August 2, 2026, for the EU high-risk rules.",
        "Calling the Braze deal closed."
      ],
      checks: [
        "Read the employer's latest results or blog posts: how it prices AI agents, and how it talks about seats.",
        "If the job names MCP, read the 2026-07-28 changelog and note what is deprecated."
      ],
      next: [
        { q: "\"How does AI change our business?\"", a: "Name the risk, fewer seats, and the answer: pricing on usage and results. Give one number, such as Salesforce's 10 cents per agent action [[saas_sfprice]]." },
        { q: "\"How would you report AI costs to finance?\"", a: "Allocate cost by tags, divide by a business unit such as cost per resolved ticket, compare with the forecast, and build on FOCUS data, which since version 1.5 covers AI tokens [[saas_focus]]." }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "Three things changed. First, investors started to fear that AI agents would shrink the number of paid seats, and a broad software stock index lost about a quarter of its value between January 12 and February 23. Second, prices changed. Salesforce now charges per agent action and per conversation beside its seats, and on December 2 it published prices for outside AI agents that use its platform. Intercom and Zendesk charge for each conversation their AI resolves. Third, the rules moved. The EU AI Act's duty to tell people they are talking to an AI started on August 2, while the high-risk rules for uses like hiring moved to December 2, 2027. The AICPA proposed new SOC 2 criteria that add AI topics, and MCP, the standard that connects AI agents to products, released a new version in July. For this job, that means helping customers measure the work that agents do, not just count seats.",
      short: "Three things changed. Investors feared that AI agents would shrink the number of paid seats, and a broad software stock index lost about a quarter of its value between January 12 and February 23, 2026. Vendors changed their prices: Salesforce, Intercom and Zendesk now charge for work that AI does. And the rules moved: since August 2, 2026, the EU AI Act requires telling people they are talking to an AI.",
      points: ["**The selloff.** Fear of fewer paid seats cut a software stock index by about a quarter, January 12 to February 23, 2026.", "**New prices.** Salesforce charges per agent action and per conversation; Intercom and Zendesk per resolved conversation.", "**Outside agents.** On December 2, 2026, Salesforce published prices for outside AI agents that use its platform.", "**EU AI Act.** The duty to tell people they are talking to an AI started August 2, 2026; high-risk rules moved to December 2, 2027.", "**New standards.** Draft SOC 2 criteria add AI topics, and MCP released a new version in July 2026."],
      basis: "sample",
      s: "saas_batch saas_sfprice saas_sfq3 saas_intercom saas_zendesk saas_gibson saas_aicpa saas_mcp"
    }
  );

  G.practice.push(
    { level: "easy", imp: "more", q: "SaaS: Say which pricing model each one is: Zendesk at $55 per agent a month, Honeycomb by events with unlimited seats, Intercom at 99 cents per Fin outcome, and CircleCI's 30,000 free credits a month.",
      a: "Seats, usage, outcomes and credits. Zendesk charges per agent, paid yearly [[saas_zendesk]]. Honeycomb charges by data volume, free up to 20 million events a month, with no charge per seat [[saas_honeycomb]]. Intercom charges only for a defined result [[saas_intercom]]. CircleCI's machines use credits by the minute: 10 a minute for a Linux Medium machine [[saas_circleci]]. Many companies mix models: Salesforce sells both seats and Flex Credits [[saas_sfprice]]." },
    { level: "medium", imp: "more", q: "SaaS: A year ago a group of customers paid $2,000,000 a year. Since then they added $300,000 of upgrades and cut $100,000 in downgrades, and customers paying $150,000 left. New customers added $400,000. Work out NRR and GRR.",
      a: "NRR = (2,000,000 + 300,000 - 100,000 - 150,000) / 2,000,000 = 2,050,000 / 2,000,000 = **102.5%**. GRR = (2,000,000 - 100,000 - 150,000) / 2,000,000 = **87.5%**. The $400,000 from new customers is in neither. The GRR is below the private medians of 88% to 91% on 2024 data [[saas_scap saas_bmk]], so the losses need attention even though NRR is above 100%." },
    { level: "medium", imp: "less", q: "SaaS: Last quarter, sales and marketing cost $900,000 and won 30 customers, each paying $2,500 a month, at an 80% gross margin. Work out CAC and the CAC payback.",
      a: "CAC = 900,000 / 30 = **$30,000**. Simple payback = 30,000 / 2,500 = **12 months**. On gross profit: 30,000 / (2,500 x 0.80) = 30,000 / 2,000 = **15 months**. Say which version you used. The 41-month public median of December 18, 2026 uses the gross profit version, but divides a whole company's sales and marketing cost by its net new ARR after losses, so compare with care [[saas_cj]]." },
    { level: "easy", imp: "more", q: "SaaS: You start the year with 200 customers paying $4,000,000 a year in all. Ten small customers paying $100,000 in all leave, and one large customer cuts its plan by $200,000. Work out customer churn, revenue churn and GRR.",
      a: "Customer churn = 10 / 200 = **5%**. Revenue churn = 100,000 / 4,000,000 = **2.5%**. GRR = (4,000,000 - 100,000 - 200,000) / 4,000,000 = **92.5%**, because GRR also counts the downgrade. Customer churn looks worse here because the customers who left were small, so say which one you mean [[saas_stripe]]." },
    { level: "medium", imp: "less", q: "SaaS: A prospect's security team sends a 200-question security questionnaire and asks for your DPA. What do you do? (More important where the posting names security reviews or requests for proposal.)",
      a: "Send what already exists first: the latest SOC 2 Type II report, usually after an NDA, the DPA and its subprocessor list [[saas_aicpasoc saas_gdpr]]. Answer the questions from written sources, such as earlier answers the security team approved, the SOC 2 report and the policies. Mark what you cannot confirm and send it to the security team; never guess a yes. Note the deadline, because a late review can delay the deal." },
    { level: "easy", imp: "less", q: "SaaS: A company grows 18% a year with a 15% free cash flow margin. Does it pass the Rule of 40?",
      a: "No: 18 + 15 = 33, short of 40. It needs faster growth or a better margin. For comparison, the public software medians on December 18, 2026 were 13% expected growth and a 22% free cash flow margin [[saas_cj]]." },
    { level: "medium", imp: "more", q: "SaaS: A customer questions this month's charge for 4,000 AI outcomes and says many chats were not solved. How do you handle it?",
      a: "Start from the contract's definition of an outcome. At Intercom, for example, it is a confirmed answer, a customer who stops asking after the answer, or a finished workflow; each conversation is charged at most once, nothing is charged when the customer asks for a person, and a reopened conversation is refunded [[saas_intercom]]. Pull the logs for a sample of the charged chats, look for double charges, chats passed to a person and reopened chats, and answer in writing with what you confirmed. Then fix the cause: a vague definition, or AI answers that look final but are not." },
    { level: "medium", imp: "more", q: "SaaS: A customer plans to cut its seats by 30% at renewal because AI agents now do part of the work. As its customer success manager, what do you do?",
      a: "Find out which work moved to agents and what result it produced. Show value in results instead of seats: adoption, outcomes and cost per outcome. Offer an agent or usage plan if the product has one; Salesforce, for example, sells Flex Credits for agent actions beside its seats [[saas_sfprice]]. Look for teams that could grow, and bring the numbers to the renewal talk." },
    { level: "hard", imp: "more", q: "SaaS: Your AI support product runs at a 25% gross margin. What would you look at to raise it?",
      a: "Cost per completed task, not price per million tokens, because models with the same token price can use very different numbers of tokens for the same task [[saas_cj]]. Then send easy requests to a smaller model, cache repeated context, cut tokens in prompts and retrieved text, and price by use or outcome so that revenue rises with cost. For scale: about 25% is where Bessemer found the fastest-growing AI startups, against a 76% median for public software [[saas_bvp saas_cj]]." },
    { level: "hard", imp: "less", q: "SaaS: An EU customer will put your voice agent in front of its callers, and also wants to use your product to screen job applicants. What does the EU AI Act require?",
      a: "For the voice agent, the transparency duty: since August 2, 2026, callers must be told that they are talking to an AI, and AI-generated content must be marked; systems already on the market had until December 2, 2026 for the marking. Screening applicants is a high-risk use. After the 2026 Digital Omnibus, those duties start December 2, 2027, and they include risk management, data quality, logging and human oversight [[saas_gibson]]. Bring in legal before you promise anything." }
  );
})();
