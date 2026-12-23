# CRM setup, sales systems and buying signals: working notes (2026-12-23)

Notes for the session gaps-data-biz, written by the writer of these two topics. The drafts are `parts/crm.json` and `parts/signals.json` in the session's scratch folder; the part checker prints "No problems found." for both, and the lead's build script renders both without errors (tested into a scratch folder). Every source was read on 2026-12-23. Postings were read in the saved copies in `career-data/jds/`, and the cards in `career-data/interview-prep/`. Every company, person and number in the worked examples and exercises is made up. Both SQL answers were run in sqlite3 3.54.0 on exactly the exhibit rows, and 30 arithmetic checks of the examples and the case ran in python3, all correct.

## CRM setup and sales systems from the builder's side

- Subject: `crm-admin` (new, group biz, after `crm-data`), "CRM setup and sales systems from the builder's side". It can: Set up a Salesforce or HubSpot pipeline with the right objects, required fields, access and reports, read email and call data with care, and plan a move between CRMs.
- Quiz topic: `crmadmin`, "CRM and marketing systems from the builder's side".
- Section `gdb-crm`, "Salesforce as an admin: objects, stage rules, access, reports and Flow": analyst More important, solutions More important. 17 sources.
  - Its how parts: Set up an opportunity process (More important); Report formats and dashboards (Less important); Names to use in December 2026 (Less important); APIs and limits a builder meets (Less important).
- Section `gdb-crm-hubspot`, "HubSpot as an admin: a deal pipeline with required properties per stage": analyst More important, solutions Less important. 3 sources.
- Section `gdb-crm-email`, "Email campaign numbers: what each one counts and what it misses": solutions More important. 8 sources.
  - Its how parts: Why opens broke in 2021 (More important); Who gets the email: segments (More important).
- Section `gdb-crm-renewal`, "Renewal opportunities: how the CRM tracks a renewal before it is due": solutions More important. 4 sources.
  - Its how parts: The views a CSM works from (Less important).
- Section `gdb-crm-move`, "Moving a team to a new CRM: from spreadsheets or Monday.com to Salesforce or HubSpot": analyst More important. 4 sources.
- Section `gdb-crm-gong`, "Call recordings as data: Gong, and automating the forecast call and the business review": solutions Less important. 4 sources.
  - Its how parts: How Gong matches calls to the CRM (Less important); Automate the weekly forecast call (Less important); Automate the executive business review (Less important).
- Section `gdb-crm-gov`, "CRMs at a government contractor: WinIT, Vantagepoint and what a capture CRM holds": analyst More important. 4 sources.
  - Its how parts: What a capture CRM holds (More important); Four measures for a CRM focal point (More important).
- Questions: `gdb-crm-01` (analyst More important, solutions More important), `gdb-crm-02` (analyst More important, solutions More important), `gdb-crm-03` (analyst More important, solutions More important), `gdb-crm-04` (analyst More important, solutions More important), `gdb-crm-05` (analyst More important, solutions Less important), `gdb-crm-06` (analyst More important, solutions Less important), `gdb-crm-07` (analyst More important, solutions Less important), `gdb-crm-08` (solutions More important), `gdb-crm-09` (solutions More important), `gdb-crm-10` (solutions More important), `gdb-crm-11` (solutions More important), `gdb-crm-12` (solutions More important), `gdb-crm-13` (solutions More important), `gdb-crm-14` (solutions More important, analyst Less important), `gdb-crm-15` (analyst More important), `gdb-crm-16` (analyst More important), `gdb-crm-17` (analyst More important), `gdb-crm-18` (solutions Less important), `gdb-crm-19` (solutions Less important), `gdb-crm-20` (solutions Less important), `gdb-crm-21` (analyst More important), `gdb-crm-22` (analyst More important), `gdb-crm-23` (analyst More important).
- Terms: `record-type`, `report-type`, `permission-set`, `salesforce-flow`, `sf-change-set`, `custom-object`, `deal-pipeline`, `conditional-stage-property`, `association-label`, `hubspot-segment`, `open-rate`, `click-to-open-rate`, `hard-bounce`, `mail-privacy-protection`, `renewal-opportunity`, `gong`, `deltek-vantagepoint`, `winit`. `record-type` and `sf-change-set` are local cards, because the DNS card `dns-record` already matches "record type" and the CloudFormation card `change-set` matches "change set".
- Exercises: `gdb-crm-x1` (SQL: open deals missing a field their stage requires, read from a rules table) and `gdb-crm-x2` (SQL: contracts ending in the next 90 days with no renewal opportunity linked to them; matching on the account is the trap). Both analyst More important, solutions Less important: the bizops technical round tests SQL, and no solutions round is known to.

### Why the tags

- `gdb-crm`: Shift5 (bizops, card read 2026-12-23): the posting wants 'the architect of our Salesforce CRM' and strongly prefers Salesforce Administrator experience, and the card expects the hiring manager to ask how to move off Monday.com. Lattice (gtm): the posting asks for hands-on Salesforce, and the card expects a take-home built from an export of opportunities. UserGems (implementation): the posting asks for a year of Salesforce, and the card expects the hiring manager to ask what you have done in it. Leidos (bizops) names Salesforce among its CRMs.
- `gdb-crm-hubspot`: Roo (bizops, card read 2026-12-23): the posting asks for a pipeline with stages that match the funnel, data standards so every deal has an owner, a stage and a next step, one deal per hospital-provider pair linked to both records, and hands-on HubSpot or Salesforce administration. The card expects the hiring manager to ask how to move placements into the CRM. Maven Clinic (implementation) works in HubSpot, but no round is known to test pipeline setup there, so solutions is Less important.
- `gdb-crm-email`: Maven Clinic (implementation, card read 2026-12-23): the posting asks the hire to own HubSpot employer-led campaigns and to analyze engagement numbers from monthly employee webinars, and the card expects the hiring manager to ask how to judge a HubSpot campaign beyond its open rate. The card lists HubSpot lists, segments and email campaign numbers as missing from the site.
- `gdb-crm-renewal`: UserGems (implementation, card read 2026-12-23): the posting's customer success manager drives renewals and account expansions and needs at least a year of Salesforce, and the card expects the hiring manager to ask what you have done in Salesforce and what you do when usage drops 90 days before a renewal. The card lists renewal opportunities and the views a CSM works from as missing.
- `gdb-crm-move`: Shift5 (bizops, card read 2026-12-23): the posting asks the hire to maintain the CRM in Monday.com while assessing, auditing and implementing the CRM stack for scale, and the card expects the hiring manager round to ask whether and how to move to Salesforce. Roo (bizops) wants manual tracking retired as the CRM takes over.
- `gdb-crm-gong`: Lattice (gtm, card read 2026-12-23): the posting names Gong among the GTM tools a candidate should know, and gives weekly forecasting risk analysis and executive business review generation as examples of work to automate. The card only infers questions on them from the posting, and no round is known to test Gong, so this is Less important.
- `gdb-crm-gov`: Leidos (bizops, card read 2026-12-23): the posting makes the analyst the Sector WinIT CRM focal point, improving data quality, user adoption, reporting and integration with other enterprise systems, and names WinIT, Salesforce and Deltek Vantagepoint; the card expects the panel to probe the CRM. Shift5 (bizops): the card expects a case on tracking a federal opportunity from capture to award in the CRM.
- The forecast call and business review parts of `gdb-crm-gong` are Less important as the coordinator asked. Note that the Lattice card lists "How would you automate an executive business review?" as a likely hiring manager question, inferred from the posting, so they could be raised later if a report confirms it.

### Names as of December 2026 (the coordinator's checks)

| Old name | Name in December 2026 | When | How sure |
|---|---|---|---|
| Workflow Rules, Process Builder | Flow | Support ended 2025-12-31; active rules keep running without fixes | Confirmed: the Trailhead project says both tools are now disabled and Flow is the main automation tool; the site's changes section cites Salesforce Help article 001096524, which loads by script and could not be read here; third-party reports agree on the date |
| Data Cloud | Data 360 | October 2025 (Agentforce 360 announcement of 2025-10-13; the site's changes section gives 2025-10-14 from a Salesforce Help note) | Confirmed on salesforce.com/data ("formerly known as Data Cloud") |
| Pardot | Marketing Cloud Account Engagement | April 2022 | The name is confirmed on Salesforce's page (Pardot is "the legacy product name"); the date comes from trade press only |
| HubSpot Operations Hub | Data Hub | September 2025, at HubSpot's fall launch | Confirmed on HubSpot's Fall 2025 Spotlight page (updated 2025-10-06); the month follows the site's changes section |
| DevOps Center | Lifecycle Center | Not found | The Trailhead unit uses the new name and says "previously known as DevOps Center" |
| HubSpot lists | Segments | 2025 | HubSpot's help says "segments (previously called lists)"; the year comes from trade press |

### Sources

- [Understand Custom and Standard Objects (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/data_modeling/objects_intro), read 2026-12-23: Standard and custom objects; the __c suffix
- [Get to Know Opportunity Record Types (Trailhead)](https://trailhead.salesforce.com/content/learn/projects/create-an-opportunity-record-type-for-npsp/get-to-know-opportunity-record-types), read 2026-12-23: Record types, sales processes, picklists and page layouts
- [Optimize Salesforce for Selling (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/sales_admin_optimize_salesforce_for_selling/sales_admin_optimize_for_selling_unit_1), read 2026-12-23: Path: key fields and guidance for each stage
- [Examples of Validation Rules (Salesforce)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_useful_validation_formulas.pdf), read 2026-12-23: The rule that requires a field by opportunity stage
- [Permissions on profiles: end-of-life date not enforced (Salesforce post, 2023-11-29)](https://trailhead.salesforce.com/trailblazer-community/feed/0D54V00007Sq3WPSAZ), read 2026-12-23: Profiles keep their permissions; a permission-set-led model is still recommended
- [Choose a Report Format (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_report_formats), read 2026-12-23: Tabular, summary and matrix reports, and which can feed dashboards
- [Build a Custom Data 360 Report (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/introduction-to-data-cloud-reports/build-a-custom-data-cloud-report), read 2026-12-23: Custom report types with 'with' or 'with or without' related records (read as a search result summary)
- [Get Started with Flows (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/flow-basics/get-started-with-flows), read 2026-12-23: Flow types and when each one runs
- [Understand Automation Changes (Trailhead)](https://trailhead.salesforce.com/content/learn/projects/migrate-workflows-and-processes-to-flows/understand-automation-changes), read 2026-12-23: Workflow Rules and Process Builder are disabled; the Migrate to Flow tool
- [Deploy Your Flow to Production (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/flow-implementation-2/deploy-your-flow-to-production), read 2026-12-23: Outbound and inbound change sets; flows deploy switched off
- [Say Hello to DevOps Center (Trailhead)](https://trailhead.salesforce.com/content/learn/modules/devops-center-quick-look/say-hello-to-devops-center), read 2026-12-23: Now named Lifecycle Center, previously DevOps Center
- [Salesforce Developer Limits and Allocations Quick Reference](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf), read 2026-12-23: API calls per 24 hours, the hard cap, Bulk API 2.0 above 2,000 records
- [Data 360 (formerly Data Cloud), Salesforce](https://www.salesforce.com/data/), read 2026-12-23: Data 360 is the new name of Data Cloud
- [Agentforce 360 announcement, 2025-10-13 (Salesforce)](https://www.salesforce.com/news/press-releases/2025/10/13/agentic-enterprise-announcement/), read 2026-12-23: Date of the Data 360 name
- [Marketing Cloud Account Engagement (Salesforce)](https://www.salesforce.com/marketing/b2b-automation/), read 2026-12-23: Pardot is the legacy name of Account Engagement
- [HubSpot Fall 2025 Spotlight](https://www.hubspot.com/company-news/fall-2025-spotlight), read 2026-12-23: Data Hub replaces Operations Hub
- [Revenue Operations Specialist (Shift5 posting)](https://job-boards.greenhouse.io/shift5/jobs/6261970004), read 2026-12-23: Salesforce architect and Administrator wording (saved copy)
- [Set up and customize pipelines (HubSpot)](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines), read 2026-12-23: Stages, deal probability and the weighted amount, conditional stage properties
- [Create and use association labels (HubSpot)](https://knowledge.hubspot.com/object-settings/create-and-use-association-labels), read 2026-12-23: Labels, the limit of 50 per object pair, use in segments, workflows and reports
- [Revenue Operations Analyst (Roo posting)](https://job-boards.greenhouse.io/roo/jobs/5519107008), read 2026-12-23: The Relief-to-Hire stages and the data standards (saved copy)
- [Analyze marketing email performance (HubSpot)](https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance), read 2026-12-23: Open rate, click rate and click-through rate, and how an open is counted
- [Understand bot filtering in marketing email analytics (HubSpot)](https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics), read 2026-12-23: Bot filtering on by default; Apple's privacy filter counted as bot activity
- [Hard bounces and soft bounces (HubSpot)](https://knowledge.hubspot.com/marketing-email/what-is-the-difference-between-a-hard-bounce-and-a-soft-bounce), read 2026-12-23: Bounce types, what happens to future sends, the 72-hour retry
- [Create active or static segments (HubSpot)](https://knowledge.hubspot.com/segments/create-active-or-static-lists), read 2026-12-23: Segments, previously called lists; active and static; what segments are used for
- [The best HubSpot updates from August 2025 (MarTech, trade press)](https://martech.org/beyond-inbound-the-16-best-hubspot-updates-from-august-2025/), read 2026-12-23: Lists renamed to segments in 2025; no HubSpot page gives the date (read as a search result summary)
- [Use Mail Privacy Protection on iPhone (Apple)](https://support.apple.com/guide/iphone/use-mail-privacy-protection-iphf084865c7/ios), read 2026-12-23: Hides opens and the IP address; does not cover links
- [Apple advances its privacy leadership (Apple Newsroom, 2021-06-07)](https://www.apple.com/newsroom/2021/06/apple-advances-its-privacy-leadership-with-ios-15-ipados-15-macos-monterey-and-watchos-8/), read 2026-12-23: Date of Mail Privacy Protection; no invisible pixels
- [Client Success Operations Manager (Maven Clinic posting)](https://job-boards.greenhouse.io/mavenclinic/jobs/8981446002), read 2026-12-23: HubSpot campaigns and webinar engagement numbers (saved copy)
- [Customer Success Manager (UserGems posting)](https://job-boards.greenhouse.io/usergems/jobs/5353624004), read 2026-12-23: Renewals, expansions and Salesforce (saved copy)
- [Data Loader Guide (Salesforce)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf), read 2026-12-23: When to use Data Loader or the Data Import Wizard; loading files and attachments
- [Gong API introduction (Gong)](https://help.gong.io/apidocs), read 2026-12-23: 3 requests per second and 10,000 per 24 hours by default, shared limit, 429 and Retry-After, the extensive calls endpoint
- [What the Gong API provides (Gong)](https://help.gong.io/docs/what-the-gong-api-provides), read 2026-12-23: Call data, transcripts, user activity and statistics, CRM and call uploads
- [Associating Salesforce accounts and leads to calls (Gong)](https://help.gong.io/docs/associating-salesforce-accounts-and-leads-to-calls), read 2026-12-23: How calls are matched to contacts, leads, accounts and opportunities
- [GTM Engineer, temporary (Lattice posting)](https://lattice.com/job?gh_jid=8979936002), read 2026-12-23: Forecast risk analysis and executive business reviews to automate; Gong preferred (saved copy)
- [Growth Suite: Growth CRM and WinIt CRM (TechnoMile)](https://technomile.com/products/growth-suite), read 2026-12-23: WinIt as a GovCon CRM for small businesses on the Salesforce platform; Growth CRM for larger firms
- [Deltek Vantagepoint (Deltek)](https://www.deltek.com/products/erp/vantagepoint/), read 2026-12-23: ERP for architecture, engineering and consulting firms, with CRM and pipeline features
- [Costpoint capture and contracts management (Deltek)](https://www.deltek.com/products/erp/costpoint/contract-management/), read 2026-12-23: Costpoint is Deltek's ERP for government contractors; capture linked to project financials
- [Growth Operations Analyst (Leidos posting)](https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824), read 2026-12-23: The Sector WinIT CRM focal point; WinIT, Salesforce, Deltek Vantagepoint (saved copy)
- https://www.postgresql.org/docs/current/tutorial-join.html, read 2026-12-23: source of question gdb-crm-14

### Could not be confirmed, so hedged or left out

- Salesforce Help pages load by script, and developer.salesforce.com and admin.salesforce.com answered 403, so Salesforce facts rest on Trailhead units and the PDF guides on resources.docs.salesforce.com.
- Custom report types that keep records "with or without" related records: confirmed only through the search summary of a Trailhead unit on Data 360 reports, so the text stays general.
- Joined reports: not in the report formats unit that was read, so they were dropped from the text and from question 04.
- Whether Leidos's "Sector WinIT CRM" is TechnoMile's WinIt, its Growth CRM or an internal system: not public. The text says so and suggests asking the panel.
- Gong's transcript endpoint path came from a search summary only, so the text names only the extensive calls endpoint, which the API introduction shows.
- What HubSpot does with future sends after a spam report: not confirmed, so not stated.
- Apple's way of hiding opens (loading images through its servers): the Apple pages read say only that senders cannot see whether a message was opened and that invisible pixels stop working; HubSpot counts Apple's privacy filter as bot activity. The text keeps to those words.
- That validation rules apply to imports and the API while page layout requirements do not: not in the sources read here; the site's existing card `required-field` already states it, and question 01 relies on that card.
- The search budget of the brief (15 to 25) ran over, to about 28 searches; the last checks used page fetches only.

### Left out

- The Salesforce Administrator exam (format, cost, topics): Shift5 prefers the certification, but no round tests the exam and its guide was not read.
- Usul and Belisar, federal sales tools in the Shift5 posting: no primary pages read. GovWin IQ is in growth-ops.
- Salesforce CPQ and Revenue Cloud renewal automation: product specific and named by no posting, so the renewal section stays tool-neutral.
- HubSpot's pipeline counts per subscription tier, Path field limits and Dynamic Forms: trivia that changes, or not confirmed in a primary source.
- Gong features beyond the API (deal boards, forecasting): not read, and the topic is Less important.
- The date DevOps Center became Lifecycle Center: the Trailhead unit uses the new name without a date, so the table says so.
- Salesforce Help pages could not be read (they load by script), so the Workflow Rules and Process Builder date rests on Trailhead, the site's existing changes section and third-party reports that agree.

## Buying signals (added to `gtm-build`)

- Subject: `gtm-build` (existing). Quiz topic: `salesops` (existing).
- Section `gdb-signals`, "Buying signals: job changes, website visits and account-based marketing": solutions More important. 9 sources.
  - Its how parts: Act on a job change (More important); Read a website visit (More important); Run account-based marketing (More important).
- Section `gdb-signals-dev`, "Developer buying signals: sign-ups, API use and docs visits": solutions More important. 5 sources.
  - Its how parts: Design a developer signal engine (More important).
- Questions: `gdb-signals-01` (solutions More important), `gdb-signals-02` (solutions More important), `gdb-signals-03` (solutions More important), `gdb-signals-04` (solutions More important), `gdb-signals-05` (solutions More important), `gdb-signals-06` (solutions More important), `gdb-signals-07` (solutions More important), `gdb-signals-08` (solutions More important), `gdb-signals-09` (solutions More important), `gdb-signals-10` (solutions More important).
- Terms: `job-change-signal`, `reverse-ip-lookup`, `first-party-intent`, `third-party-intent`, `abm`, `pql`.
- Exercise: `gdb-signals-x1` (case: a usage signal tested on last year's accounts, then a live test with a held-out group; it separates how well the rule finds buyers from what the seller calls added, and ends with the cost of the calls). Solutions More important.
- The sections name the existing gtm-build topics "Enrichment, signals, scoring and routing" and "Measure GTM work, and keep email out of spam" by title instead of repeating them.

### Why the tags

- `gdb-signals`: UserGems (implementation, card read 2026-12-23): UserGems sells buyer signals and says teams use it to run ABM and outbound programs; candidate reports give a presentation or a mock account review as the work sample, and the card lists ABM and buying signals (job changes and website visits) as missing from the site. Telnyx (fde): the posting asks the hire to detect developer buying signals, and the card expects a design round on a signal engine.
- `gdb-signals-dev`: Telnyx (fde, card read 2026-12-23): the posting asks the hire to detect developer buying signals across third-party platforms, build the internal signal engine for agents to query, and measure the impact on pipeline and revenue. The card expects the system design round to ask for that engine (sources, scoring, routing and proof that a signal predicts pipeline) and lists developer buying signals as missing from the site.

### Sources

- [Signals (UserGems)](https://www.usergems.com/product/signals), read 2026-12-23: Past champions, role changes, past evaluators, departures from customers, new hires, contact-level website visits
- [UserGems home page](https://www.usergems.com/), read 2026-12-23: More than 30 signals, including job changes, contact-level intent and website visits
- [Buyer intent, intent signals and custom signals FAQ (HubSpot)](https://knowledge.hubspot.com/data-management/buyer-intent-intent-signals-and-custom-signals-frequently-asked-questions), read 2026-12-23: Reverse IP names a company, not a person; matches are probabilistic; shared networks; cookie opt-outs
- [Use research intent (HubSpot)](https://knowledge.hubspot.com/reports/use-research-intent), read 2026-12-23: Third-party research intent from a network of more than 200,000 websites
- [Get started with account-based marketing in HubSpot](https://knowledge.hubspot.com/branding/get-started-with-account-based-marketing-in-hubspot), read 2026-12-23: Target account, ICP tier and buying role properties
- [The next wave of ABM: a blended approach (MarTech, 2021-09-07)](https://martech.org/next-wave-abm-blended-approach-part-1/), read 2026-12-23: One-to-one, one-to-few and one-to-many ABM; a third-party source written with ITSMA
- [General Data Protection Regulation (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng), read 2026-12-23: Recital 30: IP addresses and cookie identifiers as online identifiers
- [Customer Success Manager (UserGems posting)](https://job-boards.greenhouse.io/usergems/jobs/5353624004), read 2026-12-23: UserGems' product and the customer success role (saved copy)
- [Simpson's paradox (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/paradox-simpson/), read 2026-12-23: An overall difference can shrink or reverse inside groups, as in the job-change example
- [Telnyx home page](https://telnyx.com/), read 2026-12-23: Start with an API key; voice, messaging, numbers and AI products
- [API authentication (Telnyx docs)](https://developers.telnyx.com/docs/development/api-fundamentals/authentication), read 2026-12-23: API keys from the Mission Control Portal; GET /v2/balance as a safe first request
- [Telnyx developer documentation index (llms.txt)](https://developers.telnyx.com/llms.txt), read 2026-12-23: One bill with usage-based rates published openly
- [Forward Deployed Engineer, GTM and RevOps (Telnyx posting)](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003), read 2026-12-23: Detect developer buying signals; build the signal engine for agents to query (saved copy)
- [Precision, recall and F-measures (scikit-learn)](https://scikit-learn.org/stable/modules/model_evaluation.html), read 2026-12-23: Precision and recall, the two numbers that prove a rule

### Left out

- Named intent data and ABM platforms: no posting names one, and their methods were not read.
- How person-level website identification works: the vendor pages read do not explain it, so the text only raises the privacy question.
- UserGems' published return figures: vendor claims, not checked.
- Which third-party platforms Telnyx watches for developer signals: not public; the text gives examples and says to ask.
- US state privacy laws on website tracking: not read; the text cites the GDPR only and says to ask legal.

## Sheet recommendations

For `crm-admin`:
- bizops, round `tech`: More important. Shift5 and Roo hiring managers are expected to ask how to build or move the CRM: stages, required fields, access.
- bizops, round `panel`: More important. Leidos's panel probes its WinIT CRM: data quality, adoption, reporting and integration.
- bizops, round `takehome`: Less important. Shift5's likely case asks how to track a federal opportunity from capture to award in the CRM.
- gtm, round `takehome`: More important. Lattice's likely take-home builds a forecast risk report from an export of opportunities; know the Salesforce objects and fields.
- gtm, round `live`: Less important. Lattice's posting asks for Salesforce plus APIs, SQL and Python; a live build may read Salesforce or Gong data.
- implementation, round `customer`: More important. UserGems' mock account review uses renewal views; Maven's hiring manager asks how to judge a HubSpot campaign beyond opens.
- implementation, round `tech`: Less important. UserGems asks for a year of Salesforce; expect questions on the records and views a CSM uses.

For `gtm-build` (it is already More important on the gtm take-home, live build and trial sheets):
- implementation, round `customer`: More important. UserGems' mock account review: which job-change and website signals produced meetings and pipeline for the customer.
- fde, round `design`: More important. Telnyx's design round is expected to ask for a developer signal engine: sources, scoring, routing and proof.

## Card items

| Card | Missing item | Covered | Where |
|---|---|---|---|
| lattice-gtm-engineer-temporary | Salesforce for builders: main objects, reports, Flows and the APIs | yes | gdb-crm (objects, record types, report types and formats, Flow, API limits); opportunity history as data in gdb-crm-gong |
| lattice-gtm-engineer-temporary | Weekly forecast call and executive business review as workflows to automate | partly | gdb-crm-gong, two Less important how parts: the numbers and what a slipped deal looks like; who attends is not described |
| lattice-gtm-engineer-temporary | Call recordings (Gong) as data | yes | gdb-crm-gong: matching to the CRM, API limits, deal-risk facts, care with transcripts |
| maven-clinic-client-success-operations-manager | HubSpot lists and segments, and email campaign numbers and what each misses | yes | gdb-crm-email |
| leidos-growth-operations-analyst | WinIT and Deltek Vantagepoint CRM basics | yes | gdb-crm-gov; whether Leidos's WinIT is TechnoMile's product is not public, and the text says to ask |
| shift5-revenue-operations-specialist | CRM move from Monday.com to Salesforce, and building a Salesforce org from nothing | partly | gdb-crm-move and gdb-crm cover the move, contract vehicle objects and permission sets; the Administrator certification is not covered |
| shift5-revenue-operations-specialist | Federal sales tools other than GovWin, contract vehicles, federal year-end buying | partly | TechnoMile's WinIt in gdb-crm-gov, contract vehicles in the gdb-crm example; Usul, Belisar and year-end buying not covered |
| roo-revenue-operations-analyst | HubSpot deal pipeline setup: required properties per stage, one deal linked to two records | yes | gdb-crm-hubspot, with Roo's own stages in the example |
| usergems-customer-success-manager | Salesforce for a CSM: renewal opportunities and the views a CSM works from | yes | gdb-crm-renewal and the SQL exercise gdb-crm-x2 |
| usergems-customer-success-manager | Account-based marketing (ABM) and buying signals: job changes and website visits | yes | gdb-signals |
| usergems-customer-success-manager | An account review for a pipeline product: meetings and pipeline sourced, ROI, crediting pipeline | partly | gdb-signals' example and the case gdb-signals-x1 credit meetings and payers against a comparison group; ROI against the tool's cost and multi-touch credit are left to the attribution topic |
| telnyx-forward-deployed-engineer-gtm-revops | Developer buying signals (sign-ups, API usage, docs visits) | yes | gdb-signals-dev and the case gdb-signals-x1 |

Not in this topic, and left to other writers: Maven's employee benefits terms and whitespace analysis, Shift5's sales enablement and its operational technology basics, Roo's young cohorts, marketplaces and veterinary basics, UserGems' mutual action plans and renewal talks, and Telnyx's telecom and voice AI basics. The Salesforce forward deployed engineer card lists Flow as missing; `gdb-crm` covers the flow types, the end of Workflow Rules and Process Builder, and deployment, but not Agentforce or Data 360 in depth.

## Changes an existing site text needs

- site/data/interview/revops-topics-1.js, topic revops#gtmmeasure (subject gtm-build), breaks list: 'Counting emails sent instead of delivered, so the rates look better than they are.' True for the spam rate (sent is a bigger base, so it looks lower), wrong for the reply rate, which the same table divides by delivered and which looks worse over sent. Suggest: 'Dividing by emails sent instead of delivered, so the spam rate looks safer than it is and bounces hide inside the reply rate.' Sources: the topic's own table (Postmaster Tools counts the spam rate on delivered mail) and HubSpot's email analytics help, which divides open and click rates by emails delivered (https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance, read 2026-12-23).
- site/data/t/linux.js, card cgroup: its spellings include 'control group' and it is not local, so every 'control group' in study text shows the Linux cgroup card, including revops#gtmmeasure in gtm-build ('Compare with a control group'), the canary text in interview/devops-topics-5.js and the A/B test text in interview/aieng-topics-2.js. Suggest dropping 'control group' from that card (keep 'cgroup'); the comparison-group card already lists the spelling. Source: site/gloss.js, which links a spelling to a card that is not local on every page.
- site/data/t/networking.js, card a-record: its spelling 'A record' also matches 'a record' (the first letter matches either case in site/gloss.js), so phrases such as 'when a record is created' link to the DNS A record card. Suggest marking the card local to its DNS topics, or making the first letter case-sensitive for one-letter words. Source: site/gloss.js pattern().

