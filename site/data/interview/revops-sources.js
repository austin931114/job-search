// Sales, revenue and GTM operations interview guide, part 1: the title, the headings this guide uses, and every source it
// cites. Each page was opened on 2026-12-21, 2026-12-22 or 2026-12-23. Load this file before the other revops-*.js files.
// In the texts, [[key]] points to one of these sources. g is the group on the page, from the strongest evidence to the weakest.
window.INTERVIEW = window.INTERVIEW || {};
(function () {
  var OWN = "Employers' own postings and hiring pages", TASK = "Practice tasks that are published",
    DOCS = "How the tools and the government data work", DATA = "Surveys and research",
    CAND = "Candidate reports and our count of them", PREP = "Recruiters, prep sites and vendors";
  var NOTES = "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/";
  var QB = "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20GTM%20question%20bank/";
  var SF = "https://help.salesforce.com/s/articleView?id=";
  window.INTERVIEW.revops = { id: "revops", roles: ["analyst", "solutions"], topic: "salesops", name: "Sales and revenue operations",
    title: "Sales, revenue and GTM operations interviews, round by round",
    lead: "What the case, the take-home and its walkthrough test, the pipeline and CRM work behind them, and answers to say out loud. It covers sales operations, revenue operations (RevOps), growth operations at a government contractor, and GTM engineers.",
    checked: "2026-12-23",
    sourceGroups: [OWN, TASK, DOCS, DATA, CAND, PREP],
    labels: {
      answerSub: "Six steps for a case, a walkthrough or a \"how would you\" question.",
      topicsSub: "What each round or subject is, how people fail it, how to prepare, and one likely question with an answer.",
      breaks: "How people fail it",
      checks: "How to prepare",
      steps: "What to do, in order",
      practiceSub: "{n} quick questions, easy to hard. Work the numbers on paper before you open the answer.",
      sourcesSub: "{n} sources, from the strongest evidence to the weakest. An employer's own page is the strongest. A candidate report is one person's experience. Each page was opened between 2026-12-21 and 2026-12-23.",
      sourcesTip: "Tap one to open the page.",
      footer: "Unofficial study notes. Every company, number and case in an answer here is made up for practice. Nothing is copied from an employer's assessment. Not affiliated with any employer, vendor or site named here."
    },
    sources: {
      // Employers' own postings and hiring pages
      clip_job: { g: OWN, t: "Clipboard: Sales Operations Analyst posting, with its interview steps", u: "https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3" },
      clip_hire: { g: OWN, t: "Clipboard blog: how we hire at Clipboard (February 2026)", u: "https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard" },
      kin_job: { g: OWN, t: "Kin Insurance: Revenue Operations Analyst, AI Agents posting", u: "https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc" },
      leidos_job: { g: OWN, t: "Leidos: Growth Operations Analyst posting", u: "https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824" },
      capture_job: { g: OWN, t: "Capture Analyst posting, Leesburg, Virginia (ClearanceJobs)", u: "https://www.clearancejobs.com/jobs/9348109/capture-analyst" },
      adaption_job: { g: OWN, t: "Adaption: GTM engineer posting", u: "https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3" },
      bluejay_job: { g: OWN, t: "Bluejay: GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer" },
      hud_job: { g: OWN, t: "HUD: GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer" },
      weave_job: { g: OWN, t: "Weave: Founding GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer" },
      folsom_job: { g: OWN, t: "Reason, listed before as Folsom AI: GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer" },
      lumana_job: { g: OWN, t: "Lumana: GTM Engineer posting, with its interview steps and its rule on AI", u: "https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c" },
      secfix_job: { g: OWN, t: "Secfix: GTM Engineer posting for recent graduates in India, with its interview steps", u: "https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf" },
      lemlist_job: { g: OWN, t: "lemlist: GTM Engineer posting, with its interview steps", u: "https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76" },
      clay_hire: { g: OWN, t: "Clay: how to hire a GTM engineer, advice to employers (April 2026)", u: "https://www.clay.com/blog/how-to-hire-a-gtm-engineer" },

      // Practice tasks that are published
      opus_ws: { g: TASK, t: "Opus, a hiring vendor: a RevOps CRM change-control work sample", u: "https://hireopus.com/blog/revops-crm-change-control-work-sample/" },

      // How the tools and the government data work
      sf_winrate: { g: DOCS, t: "Salesforce: what a win rate is", u: "https://www.salesforce.com/sales/win-rate/" },
      hs_coverage: { g: DOCS, t: "HubSpot for Startups: what pipeline coverage is", u: "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage" },
      sf_velocity: { g: DOCS, t: "Salesforce blog: sales velocity", u: "https://www.salesforce.com/blog/sales/sales-velocity/" },
      th_forecast: { g: DOCS, t: "Trailhead: configure forecasting in Salesforce", u: "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce" },
      sf_map: { g: DOCS, t: "Salesforce Help: stage to forecast category mappings", u: SF + "sales.faq_forecasts_category_mapping.htm&type=5" },
      sf_forecasting: { g: DOCS, t: "Salesforce Help: Salesforce Forecasting, also called Collaborative Forecasts", u: SF + "sales.forecasts3_intro.htm&type=5" },
      fpp: { g: DOCS, t: "Hyndman and Athanasopoulos, Forecasting: Principles and Practice, 5.8 forecast accuracy", u: "https://otexts.com/fpp3/toolbox.html#sec-accuracy" },
      hs_forecast: { g: DOCS, t: "HubSpot: set up the forecast tool", u: "https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool" },
      sf_quota: { g: DOCS, t: "Salesforce: what a sales quota is", u: "https://www.salesforce.com/sales/sales-quotas/" },
      sf_convert: { g: DOCS, t: "Trailhead: create and convert leads", u: "https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning" },
      sf_leadconvert: { g: DOCS, t: "Salesforce Apex Reference: the LeadConvert class", u: "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html" },
      th_dupes: { g: DOCS, t: "Trailhead: resolve and prevent duplicate data", u: "https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2" },
      sf_duprules: { g: DOCS, t: "Salesforce Help: duplicate rules", u: SF + "sales.duplicate_rules_overview.htm&type=5" },
      sf_dupheader: { g: DOCS, t: "Salesforce REST API: the duplicate rule header", u: "https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html" },
      sf_stdmatch: { g: DOCS, t: "Salesforce Help: the standard account matching rule", u: SF + "sales.matching_rules_standard_account_rule.htm&type=5" },
      sf_merge: { g: DOCS, t: "Salesforce Apex Developer Guide: merging records", u: "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html" },
      sf_mergeui: { g: DOCS, t: "Salesforce Help: merge duplicate accounts in Lightning Experience", u: SF + "sales.account_merge_lex.htm&type=5" },
      sf_account: { g: DOCS, t: "Salesforce Object Reference: Account, with MasterRecordId", u: "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html" },
      sf_required: { g: DOCS, t: "Salesforce Help: fields required on every save", u: SF + "platform.fields_about_universally_required_fields.htm&type=5" },
      th_validation: { g: DOCS, t: "Trailhead: create validation rules", u: "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules" },
      sf_owner: { g: DOCS, t: "Salesforce Object Reference: frequently occurring fields, with OwnerId", u: "https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html" },
      sf_upsert: { g: DOCS, t: "Salesforce REST API: upsert records by External ID", u: "https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html" },
      sf_ldv: { g: DOCS, t: "Salesforce: loading large amounts of data through the API", u: "https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-api-loading-data.html" },
      sf_sandbox: { g: DOCS, t: "Salesforce Help: sandbox types and templates", u: SF + "platform.create_test_instance.htm&type=5" },
      sf_soql: { g: DOCS, t: "Salesforce: SOQL relationship queries", u: "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html" },
      hs_dedupe: { g: DOCS, t: "HubSpot: deduplication of records", u: "https://knowledge.hubspot.com/records/deduplication-of-records" },
      hs_merge: { g: DOCS, t: "HubSpot: merge records", u: "https://knowledge.hubspot.com/records/merge-records" },
      sf_terr: { g: DOCS, t: "Salesforce Help: Sales Territories Concepts", u: SF + "sales.tm2_territory_mgmt_overview.htm&type=5" },
      th_terr: { g: DOCS, t: "Trailhead: manage territories", u: "https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals" },
      sf_assign: { g: DOCS, t: "Salesforce Help: guidelines for assignment rules", u: SF + "service.customize_leadrules.htm&type=5" },
      hs_rotate: { g: DOCS, t: "HubSpot: assign and rotate record owners with workflows", u: "https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows" },
      leandata: { g: DOCS, t: "LeanData, a routing vendor: lead routing software guide", u: "https://www.leandata.com/blog/lead-routing-software-guide/" },
      revhero: { g: DOCS, t: "RevenueHero, a routing vendor: weighted lead routing", u: "https://www.revenuehero.io/blog/weighted-lead-routing-explained" },
      gmail_rules: { g: DOCS, t: "Google: email sender guidelines for Gmail", u: "https://support.google.com/mail/answer/81126" },
      gmail_pm: { g: DOCS, t: "Google: Postmaster Tools dashboards, with how the spam rate is counted", u: "https://support.google.com/mail/answer/14668346" },
      shipley: { g: DOCS, t: "Shipley: color team reviews", u: "https://www.shipleywins.com/blogs/color-team-reviews" },
      shipley_capture: { g: DOCS, t: "Shipley: what a capture manager does", u: "https://www.shipleywins.com/blogs/cap-mgmt" },
      far_idiq: { g: DOCS, t: "FAR 16.504: indefinite-quantity contracts", u: "https://www.acquisition.gov/far/16.504" },
      sam_opps: { g: DOCS, t: "SAM.gov: contract opportunities", u: "https://sam.gov/content/opportunities" },
      sam_reg: { g: DOCS, t: "SAM.gov: entity registration", u: "https://sam.gov/entity-registration" },
      fpds: { g: DOCS, t: "SAM.gov: contract award data, formerly FPDS (the Federal Procurement Data System)", u: "https://sam.gov/fpds" },
      usaspending: { g: DOCS, t: "USAspending.gov: federal spending data", u: "https://www.usaspending.gov/" },
      govwin: { g: DOCS, t: "Deltek: GovWin IQ", u: "https://www.deltek.com/en/government-contracting/govwin" },

      // Surveys and research
      bridge: { g: DATA, t: "The Bridge Group: 2026 AE models, motions and metrics, a survey of 158 companies", u: "https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics" },
      bls_tenure: { g: DATA, t: "BLS: median tenure with the current employer was 4.1 years in January 2026", u: "https://www.bls.gov/opub/ted/2026/median-tenure-with-current-employer-was-4-1-years-in-january-2026.htm" },
      hbr_leads: { g: DATA, t: "Harvard Business Review: the short life of online sales leads (2011)", u: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
      forrester_quota: { g: DATA, t: "Forrester blog: sales success is not about hitting quota (May 2020)", u: "https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/" },

      // Candidate reports and our count of them
      count: { g: CAND, t: "Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings (research note, 2026-12-23)", u: NOTES + "coverage_sales_revops.md" },
      gtmcount: { g: CAND, t: "Our count: 8 printed GTM engineer loops and 20 employers' postings (research note, 2026-12-23)", u: NOTES + "coverage_se_presales.md" },
      g_rippling: { g: CAND, t: "Glassdoor: a Rippling revenue strategy and operations interview (June 2026)", u: "https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW104214580.htm" },
      g_linkedin: { g: CAND, t: "Glassdoor: LinkedIn Sales Operations Analyst interviews", u: "https://www.glassdoor.com/Interview/LinkedIn-Sales-Operations-Analyst-Interview-Questions-EI_IE34865.0,8_KO9,33.htm" },
      b_linkedin: { g: CAND, t: "Blind: a LinkedIn sales strategy and operations case interview (2021)", u: "https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn" },
      g_leidos: { g: CAND, t: "Glassdoor: a Leidos interview review", u: "https://www.glassdoor.com/Interview/Leidos-Interview-E730545-RVW74547314.htm" },

      // Recruiters, prep sites and vendors
      gtmsearch: { g: PREP, t: "GTM Engineer Search, a recruiter: the GTM engineer case study interview (August 2026)", u: "https://gtmengineersearch.com/gtm-engineer-case-study-interview/" },
      gtmsearch_ai: { g: PREP, t: "GTM Engineer Search, a recruiter: AI policy for GTM engineer interviews (August 2026)", u: "https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/" },
      gtmepulse: { g: PREP, t: "GTME Pulse, a career site: GTM engineer interview questions (March 2026)", u: "https://gtmepulse.com/insights/interview-questions-2026/" },
      varicent: { g: PREP, t: "Varicent, a seller of sales pay software: sales compensation terms", u: "https://www.varicent.com/blog/sales-comp-terms" }
    }
  };
})();
