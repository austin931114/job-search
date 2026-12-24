# Missing data and business topics: plan and ranking (2026-12-23)

Working notes of the session "gaps-data-biz". The record of what was added is `research/50-gaps-data-biz-2026-12-23.md`. Each writer's notes are in the numbered files of this folder.

## Where the topics come from

The employer cards of 2026-12-23 end with a list "Missing from the site". Three indexes in `career-data/interview-prep/` collect the gaps that came up for more than one employer:

- `index-acquia-to-ellkay.md`, "Missing topics": items 2 (work tracking and no-code tools by name), 5 (iPaaS and managed ELT), 8 (feature engineering; corrected on 2026-12-23, only Capital One's bagging, random forests and XGBoost are left), 12 (Snowflake beyond SQL, data delivered by share), 17 (BI tools other than Power BI, Tableau and Looker) and 18 (running a live training session).
- `index-elevenlabs-to-oddball.md`: items 5 (sales and marketing systems from the builder's side), 7 (moving data off a legacy system), 10 (HR and benefits data), 12 (designing training and measuring adoption) and 14 (renewals and upsell across a book of accounts).
- `index-onebrief-to-vcluster.md`: enterprise integration platforms, CRM setup and administration, analytics event tracking, attribution, project tools, prioritization and intake, customer training sessions, time-to-event analysis, buying signals, and owning a book of accounts.

## Ranking: how many open applications need each topic

Counted from the cards, against the tracker `career-data/data/applications.md` on 2026-12-23 (every employer below has status Applied; a closed posting would not count). Ties are broken by the best tracker score. The tracker row number is in brackets.

| Rank | Topic | Open applications | Which |
|---|---|---|---|
| 1 | Integration platforms (iPaaS, managed ELT, system flows) | 8 | Boomi [159], Deepgram [158], Cordance customer support [174], Cordance onboarding [195], Torc [83], RFA [149], Salesforce FDE [17], RainFocus [203] |
| 2 | Work tracking, project tools, intake and prioritization | 8 | Alarm.com [69], ELLKAY [63], American Forests [88], Cordance onboarding [195], Vultr TPM [26], Tevora [95], Quest Analytics [200], Navy Federal [54] |
| 3 | CRM and sales systems from the builder's side | 6 | Lattice [178], Maven [172], Leidos [53], Shift5 [175], Roo [201], UserGems [141] |
| 4 | Running a training session, adoption | 6 | Beam [139], Cordance customer support [174], OVHcloud [28], Evolv [137], iManage [167], Solen [134] |
| 5 | Renewals and a book of accounts | 4 | Lone Wolf [176], Maven [172], Penn Foster [179], UserGems [141] |
| 6 | Moving data off a legacy system | 3 | Machinify [128], EverHealth [106], Oddball [130] |
| 7 | Analytics event tracking | 3 | Onebrief [78], RVO Health [50], Testlio [166] |
| 8 | Attribution | 3 | RVO Health [50], UserGems [141], Roo [201] |
| 9 | Snowflake beyond SQL, data shares | 2 | Bold Orange [84], Dune [59] |
| 10 | Buying signals | 2 | UserGems [141], Telnyx [156] |
| 11 | Other BI tools (Domo, Hex) | 2 | Acquia [148], Coinbase [51] |
| 12 | HR and benefits data | 2 | Hilton [68], Maven [172] |
| 13 | Time-to-event analysis | 2 | Recidiviz [35], Roo [201] |
| 14 | Tree models (bagging, random forests, XGBoost) | 1 | Capital One [42] (the Dataiku part is now covered by `sol-dsml`) |

The site files list the sections in this order.

## Job families of the cards (study sheet named in each card)

- implementation: Beam, Cordance onboarding, Evolv, iManage, Lone Wolf, Machinify, Maven, Oddball, Penn Foster, Solen, Torc, UserGems
- fde: OVHcloud, Salesforce, Telnyx
- solutions: Dataiku, Dune
- gtm: Lattice
- support: Cordance customer support, RainFocus, Vultr FDE
- devops: RFA
- pm: Alarm.com, Navy Federal, Quest Analytics, Tevora, Vultr TPM
- bizops: ELLKAY, Leidos, Roo, Shift5
- data-analyst: Acquia, Hilton, Recidiviz, RVO Health, Testlio
- data-sci: Capital One
- data-eng: American Forests, Bold Orange, Boomi, EverHealth
- ai-eng: Deepgram
- analytics-eng: Coinbase, Onebrief

Roles follow from the families: implementation, fde, solutions and gtm to `solutions`; support to `support`; devops to `devops`; pm to `pm`; bizops, data-analyst and data-sci to `analyst`; data-eng and ai-eng to `data-ai`; analytics-eng to `bi-ae`.

## Subjects

| Topic key | Quiz topic | Subject | Group |
|---|---|---|---|
| ipaas | ipaas | ipaas (new) | System and solution design, after "Connect two systems" |
| worktools | pmtools | pm-tools (new) | Projects and programs |
| intake | intake | pm-intake (new) | Projects and programs |
| crm | crmadmin | crm-admin (new) | Business knowledge, after "CRM data" |
| signals | salesops | gtm-build (existing) | Business knowledge |
| attrib | attribution | attribution (new) | Business knowledge |
| events | events | events (new) | Data and analytics, after "Data quality" |
| training | training | training (new) | Working with customers, after "Explain it in plain words" |
| renewals | renewals | renewals (new) | Working with customers, after the technical account manager subject |
| tte | timetoevent | time-to-event (new) | Data and analytics, after "Statistics and experiments" |
| hrdata | hrdata | hr-data (new) | Business knowledge |
| bitools | bitools | bi-other (new) | Data and analytics, after "Tableau and Looker" |
| snowflake | snowflake | snowflake-more (new) | Data and analytics, after "Warehouses: speed and cost" |
| legacy | legacymove | legacy-move (new) | Data and analytics |
| trees | dsml | ml (existing) | AI systems |

## How the work was split

Eight writers ran in parallel, one per group of topics, with one shared brief (kept outside the repository). Each wrote a draft part, checked by a script for shape and writing rules, and its own notes file here. A merge script turned the parts into the four site files, so every section has the same parts in the same order.

## Sibling sessions checked

- gaps-health-risk (research/51) takes healthcare claims, fraud, audits and privacy laws. It leaves eligibility files, benefits enrollment data and COBOL or mainframe files to this work.
- gaps-industries (research/52) takes the industry subjects (`ind-*`), shipping data and trade risk.
- No file name, id or subject clashes with either.

## State when the work finished (2026-12-23, evening)

All 14 topics are on the site: 24 sections, 114 quiz questions, 112 term cards and 19 exercises, in 13 new subjects and 2 existing ones (GTM engineering, and Machine learning basics). The first pass finished 5 topics before the account's weekly usage limit stopped 7 of the 8 writers at about 18:00; the other 9 were written when the work resumed that evening. Every section follows the study modes format of 2026-12-23. Note 50, `research/50-gaps-data-biz-2026-12-23.md`, records what was added, the tags, the checks and the changes that other texts need.

## Card items covered, per card

"Covered" means a section answers the item. "Partly" means a section answers some of it, and the rest stays missing, as the line says. The topic of each item is in brackets. In all: 74 items covered, 22 partly and 4 not covered, on 43 cards and 3 indexes.

- `acquia-cloud-financial-analyst-finops.md`:
  - Partly (other BI tools): Cloud cost tools (AWS Cost Explorer, the Cost and Usage Report, CloudZero) and Domo's own features. gdb-bitools covers Domo's features, credits and 2026 owner; the cloud cost tools are in cloud-cost, which the section links.
- `alarmcom-program-manager-corporate-it.md`:
  - Covered (work tracking tools): Jira across a whole program (epics, links between projects, one status view) and Confluence for plans and decisions.
- `american-forests-data-systems-administrator.md`:
  - Partly (work tracking tools): Airtable base design with linked records, lookups and rollups, views, interfaces, permissions, automations and synced tables. The Airtable how part and the grants base example cover all of it except permissions (only interfaces per audience) and the sync with Unanet and Raiser's Edge, which no primary source describes.
- `beam-customer-success-manager.md`:
  - Covered (customer training): How to run one training session for frontline staff who did not ask for a tool (an agenda, practice on their own cases, a follow-up visit).
- `bold-orange-snowflake-data-engineer.md`:
  - Covered (Snowflake): Cortex Search and Cortex AI Functions: search service setup, calling AI functions from SQL, checking retrieval quality.
  - Partly (Snowflake): Streamlit in Snowflake: a small data app inside Snowflake, and how it reads tables and secrets. gdb-snowflake covers what an app is, owner's rights, the two runtimes, packages, limits and a minimal app reading a table; secrets only in principle (attached to the app with an external access integration), without the code call.
- `boomi-data-engineer-i.md`:
  - Covered (integration platforms): iPaaS, and Rivery (Boomi Data Integration) connectors.
  - Covered (integration platforms): How Rivery and Boomi load Snowflake.
  - Covered (integration platforms): How loads split with Airflow.
  - Covered (integration platforms): Boomi Data Hub for master data.
- `capital-one-associate-data-scientist-us-card.md`:
  - Covered (tree models): Tree ensembles beyond gradient boosting: bagging and random forests against boosting, XGBoost by name, and how it handles missing values.
- `coinbase-data-analytics-engineer.md`:
  - Covered (other BI tools): Hex, one of the three BI tools the posting names.
- `cordance-customer-support-specialist.md`:
  - Covered (integration platforms): Distributor ecommerce tied to an ERP.
  - Partly (integration platforms): Epicor Prophet 21, TrulinX and Acumatica. What syncs with each, from Aldrich's pages; nothing on the ERPs' own screens, since Epicor's pages refused automated reads.
  - Covered (integration platforms): Online invoice payments and dunning.
  - Covered (customer training): Running a live remote customer training or webinar of 30 to 60 minutes: agenda, hands-on part in Teams or Zoom, checks, questions, recording, follow-up note.
- `cordance-onboarding-specialist.md`:
  - Covered (integration platforms): Distributor ecommerce tied to an ERP, with punchout and PIM.
  - Partly (integration platforms): Epicor Prophet 21, TrulinX and Acumatica. As for the support card.
  - Covered (integration platforms): Online invoice payments and dunning.
  - Covered (work tracking tools): Asana and Monday.com, two of the three project tools the posting names.
- `dataiku-sales-engineer-east.md`:
  - Not covered (tree models): TensorFlow and Hugging Face by name. Not tree models, so outside this topic; still open on the card.
  - Not covered (tree models): AI use cases for Life Sciences and Manufacturing. Outside this topic; still open on the card. gdb-trees only adds what Dataiku's visual ML offers for tree models.
- `deepgram-people-ai-operations-specialist.md`:
  - Covered (integration platforms): People systems and how a hire's record moves (Ashby, BambooHR, Lattice, Pave, Carta).
  - Partly (integration platforms): Onboarding and offboarding as one workflow. The data side is in gdb-ipaas-flows; the identity steps link to signin and it-desk, as the task asked.
- `dune-solutions-engineer.md`:
  - Covered (Snowflake): Data delivery by warehouse share (Snowflake, BigQuery, Databricks or S3) and what to check when a share is stale or missing rows.
- `ellkay-epmo-ai-business-analyst.md`:
  - Covered (work tracking tools): Asana rules (trigger, condition, action), custom fields, portfolios, reporting, AI Studio and AI Teammates.
- `everhealth-data-engineer.md`:
  - Covered (legacy moves): Moving a clinic's records from one EHR to another: matching patients on name and date of birth, and loads that cannot be undone.
- `evolv-customer-success-manager.md`:
  - Covered (customer training): Training delivery for frontline staff who change often.
- `hilton-analyst-workforce-insights-analytics.md`:
  - Covered (HR and benefits data): Recruiting funnel metrics (time to fill, offer acceptance, requisition aging).
  - Partly (HR and benefits data): Workforce forecasting (headcount plan versus actual). gdb-hrdata covers plan against actual, the variance split and a worked example; a forecasting method is left out.
  - Covered (HR and benefits data): Rules for hiding small groups in HR reports.
  - Covered (HR and benefits data): Oracle Recruiting Cloud basics.
- `imanage-customer-success-manager-closing-folders.md`:
  - Covered (customer training): Running a training or webinar: train-the-trainer and the webinar itself.
- `lattice-gtm-engineer-temporary.md`:
  - Covered (CRM setup): Salesforce for builders: main objects, reports, Flows and the APIs.
  - Partly (CRM setup): Weekly forecast call and executive business review as workflows to automate. gdb-crm-gong, two Less important how parts: the numbers and what a slipped deal looks like; who attends is not described.
  - Covered (CRM setup): Call recordings (Gong) as data.
- `leidos-growth-operations-analyst.md`:
  - Covered (CRM setup): WinIT and Deltek Vantagepoint CRM basics.
- `lone-wolf-customer-success-manager-mls-associations.md`:
  - Covered (renewals): Renewals in governance-driven customers: board approval, budget cycles, formal reviews and requests for proposals.
  - Partly (renewals): MLS and REALTOR association basics: what an MLS does, how associations govern it, why products are bought as member benefits. What an MLS is and that many are association committees or association-owned; member dues and member-benefit buying are left out.
- `machinify-migration-discovery-analyst.md`:
  - Covered (legacy moves): Discovery for a client migration after a merger: an inventory of how each client works on the legacy platform, mapped to the new one.
- `maven-clinic-client-success-operations-manager.md`:
  - Covered (CRM setup): HubSpot lists and segments, and email campaign numbers and what each misses.
  - Covered (HR and benefits data): Employee benefits terms: eligibility files, enrollment and engagement rates, open enrollment, benefits brokers, and HR, Benefits and Finance buyers.
  - Covered (renewals): Whitespace and upsell analysis across a book of clients: which clients lack which programs, and how a lead is qualified.
- `navy-federal-project-manager.md`:
  - Covered (work tracking tools): Smartsheet basics (task lists, dependencies, baselines).
- `oddball-integration-engineer.md`:
  - Covered (legacy moves): COBOL and mainframe data files and how their records map into modern formats.
- `onebrief-business-intelligence-analyst.md`:
  - Covered (event tracking): Product event tracking (what to log, who owns the spec, how events are tested).
- `ovhcloud-product-enablement-engineer.md`:
  - Covered (customer training): Design a full training program (learning goals, certification, completion and win-rate tracking); battle cards; short product videos.
- `penn-foster-group-client-success-manager-veterinary.md`:
  - Covered (renewals): A 30-60-90 day plan for a book of accounts.
  - Covered (renewals): Multi-threading (several contacts per account across business, operations, procurement and executives).
- `quest-analytics-product-operations-manager.md`:
  - Covered (intake): RICE scoring (WSJF and cost of delay are already on the site).
- `rainfocus-client-care-analyst.md`:
  - Partly (integration platforms): Marketing automation and CRM integrations: Marketo, Eloqua, Salesforce leads; why a sync silently stops. gdb-ipaas-flows, Marketo and Eloqua part; RainFocus's own registration connectors and Salesforce campaigns are not covered (no public RainFocus document read).
- `recidiviz-impact-analytics-data-analyst.md`:
  - Covered (time to event): Time-to-event analysis (return within a follow-up window, people still being followed).
  - Partly (time to event): Causal inference for staggered rollouts (event studies, synthetic control). gdb-tte compares each launch group with not-yet-launched states and lines results up by time since launch; synthetic control and event-study regressions are left out.
- `rfa-automation-engineer.md`:
  - Covered (integration platforms): Rewst, Azure Logic Apps and the Microsoft Graph API.
- `roo-revenue-operations-analyst.md`:
  - Partly (attribution): Two-sided marketplaces and placement funnels: the attribution across business units. Covers sourced against influenced, one owner per deal, asking how a shared placement fee is split, and holdouts. Matching, mutual interest and placement fees are not covered.
  - Covered (CRM setup): HubSpot deal pipeline setup: required properties per stage, one deal linked to two records.
  - Covered (time to event): Cohorts too young to read: marking young cohorts or a time-to-placement curve.
- `rvo-health-data-analyst.md`:
  - Partly (attribution): Health content and marketing analytics: the attribution part. Covers attribution models, the GA4 and Google Ads settings, UTM tags and lift tests. Search traffic and the article-to-coupon-to-claim funnel are not covered.
  - Covered (event tracking): Product event tracking (what to log, who owns the spec, how events are tested).
- `salesforce-forward-deployed-engineer.md`:
  - Covered (integration platforms): Informatica, one paragraph.
  - Not covered (integration platforms): Agentic Work Units, one paragraph. Not part of this topic.
- `shift5-revenue-operations-specialist.md`:
  - Partly (CRM setup): CRM move from Monday.com to Salesforce, and building a Salesforce org from nothing. gdb-crm-move and gdb-crm cover the move, contract vehicle objects and permission sets; the Administrator certification is not covered.
  - Partly (CRM setup): Federal sales tools other than GovWin, contract vehicles, federal year-end buying. TechnoMile's WinIt in gdb-crm-gov, contract vehicles in the gdb-crm example; Usul, Belisar and year-end buying not covered.
- `solen-trackit-customer-success-representative.md`:
  - Covered (customer training): Training non-technical staff: planning a session and recording a short how-to video.
- `telnyx-forward-deployed-engineer-gtm-revops.md`:
  - Covered (buying signals): Developer buying signals (sign-ups, API usage, docs visits).
- `testlio-data-quality-analyst-measurement-operations.md`:
  - Partly (event tracking): Analytics tagging and event validation: specs, names and parameters, case errors, missing calls, the order of video events. Specs, names, case errors, missing properties, repeats and order checks are covered, with the Video_Start case from its case study. The full sequence of video events is named only as an order check.
  - Partly (event tracking): Media analytics platforms: Adobe Analytics and its media analytics, GA4, Segment, Amplitude, Nielsen. GA4, Adobe Analytics, Segment and Amplitude in short. Adobe's media analytics and Nielsen are not covered.
  - Not covered (event tracking): Charles Proxy setup and connected TV testing. Only a pointer: a proxy needs a trusted certificate (tls), and certificate pinning can hide calls. The setup steps stay on the card.
- `tevora-project-manager.md`:
  - Covered (work tracking tools): MS Project practice: entering tasks and links.
- `torc-robotics-application-integration-engineer-1.md`:
  - Covered (integration platforms): Integration platforms (Workato, MuleSoft, Boomi) and patterns: point to point against a hub, batch against events.
  - Partly (integration platforms): HR to identity to finance flows. The HR side is in gdb-ipaas-flows; identity and finance steps are left to signin, design-access and it-desk.
- `usergems-customer-success-manager.md`:
  - Partly (attribution): Account review for a pipeline product: crediting pipeline when several tools touched a deal. Covers UserGems's own Sourced, Assisted and Suspected levels, the pipeline-to-spend ratio and the reply when a customer's tools disagree. The rest of the account review (adoption, risk, plan) is left to tam-account and renewals.
  - Covered (CRM setup): Salesforce for a CSM: renewal opportunities and the views a CSM works from.
  - Covered (renewals): Renewal and expansion talks against a net retention target, as the owner of the number.
  - Partly (renewals): Mutual action plans: named in the posting. Defined in the renewal part and as a term with an example; no full template.
  - Covered (buying signals): Account-based marketing (ABM) and buying signals: job changes and website visits.
  - Partly (buying signals): An account review for a pipeline product: meetings and pipeline sourced, ROI, crediting pipeline. gdb-signals' example and the case gdb-signals-x1 credit meetings and payers against a comparison group; ROI against the tool's cost and multi-touch credit are left to the attribution topic.
- `vultr-technical-program-manager-dc-architecture.md`:
  - Covered (intake): Running intake for a pooled team of specialists: intake forms, priority rules, allocation by specialty.
  - Covered (work tracking tools): Smartsheet and Jira Plans.
- `index-acquia-to-ellkay.md`:
  - Covered (integration platforms): Item 5: iPaaS and managed ELT, people systems, distributor web store.
  - Covered (Snowflake): Item 12: Snowflake beyond SQL, and data delivered by share (Bold Orange, Dune).
  - Covered (customer training): 18. Running a live training session (Beam; Cordance, Customer Support Specialist).
  - Covered (tree models): Item 8, what Capital One still lacks: bagging, random forests and XGBoost.
  - Partly (work tracking tools): Item 2, work tracking tools by name: Jira program view, Asana, Airtable, and Asana and Monday.com for Cordance. Every tool is covered; Airtable permissions and the sync with outside finance and donor systems are not.
  - Covered (other BI tools): Item 17: BI tools other than Power BI, Tableau and Looker (Domo for Acquia, Hex for Coinbase).
- `index-elevenlabs-to-oddball.md`:
  - Covered (legacy moves): Item 7: moving data off a legacy system (Machinify, EverHealth, Oddball).
  - Covered (renewals): 14. Renewals and upsell across a book of accounts (Lone Wolf: board-run renewals; Maven Clinic: whitespace and how a lead is qualified); no page mentions whitespace analysis.
  - Covered (customer training): 12. Designing training and measuring adoption (OVHcloud: program, battle cards, short videos; Evolv: frontline staff who change often); no page mentions battle cards.
  - Covered (CRM setup): Item 5: sales and marketing systems from the builder's side.
  - Covered (HR and benefits data): Item 10: HR and benefits data (Hilton, Maven).
- `index-onebrief-to-vcluster.md`:
  - Covered (intake): Prioritization and intake: RICE, and running intake for a shared team of specialists.
  - Covered (integration platforms): Enterprise integration platforms: MuleSoft, Workato, Boomi, Informatica, Logic Apps, Microsoft Graph, Rewst, Marketo and Eloqua syncs.
  - Covered (renewals): Owning a book of accounts and its renewals (Penn Foster, UserGems): a 30-60-90 day plan for a new book, and working several contacts per account.
  - Covered (customer training): Customer training sessions (iManage, Solen): planning and running a training session or webinar, and recording a short how-to video.
  - Covered (work tracking tools): Project tools: entering tasks and links in MS Project, Smartsheet and Jira Plans.
  - Covered (CRM setup): CRM setup and administration.
  - Covered (event tracking): Analytics event tracking.
  - Covered (attribution): Attribution.
  - Covered (time to event): Time-to-event analysis.
  - Covered (buying signals): Buying signals.
