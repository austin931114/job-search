// Study guide sections for the data, analytics and business systems topics that the employer cards of 2026-12-23 found missing
// (the "Missing from the site" lists and the three indexes in career-data/interview-prep/). Written 2026-12-23; the sources, the tags and
// what was left out are in research/50-gaps-data-biz-2026-12-23.md.
// Tags: More important when the rounds of an open application test the topic (the cards' process sections), Less important when only a posting
// names it. Original practice: every question, company, table and number in the exercises is made up, and each SQL and Python answer was run.
// Sections are in blocks, as the study modes format note of 2026-12-23 sets: short (with ask), points, who (the evidence for the
// tag), followups, trap, then deep (what it is, why the job needs it, how it works, worked examples, common mistakes, more
// follow-ups, what other topics add). The quick-review blocks carry the section's tag, the deep blocks Less important.
window.GUIDE = (window.GUIDE || []).concat([
  {
   "id": "gdb-ipaas",
   "title": "Integration platforms and managed ELT: how a flow is built, and the tools by name",
   "roles": [
    "solutions",
    "data-ai",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "devops": "less"
   },
   "topics": [
    "ipaas"
   ],
   "order": 81,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "What an iPaaS, a managed ELT tool and a master data hub each do, how a flow is built and fails, and Boomi, MuleSoft, Workato, Informatica, Logic Apps, Rewst, Fivetran and Airbyte compared.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What is an iPaaS, and how is it different from a managed ELT tool?",
     "p": "An iPaaS (integration platform as a service) moves records between working applications through ready-made connectors: a trigger starts a flow, steps map and route each record, and the platform retries, logs and alerts. A managed ELT (extract, load, transform) tool such as Fivetran or Boomi Data Integration (formerly Rivery) copies whole tables into a warehouse such as Snowflake. There dbt or SQL reshapes them, and Airflow decides the order.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Every flow has the same parts in every tool: a connection, a trigger (schedule, polling, webhook or change data capture), steps with a field map, error handling with retries, a place where failed records wait for a rerun, and separate test and production environments.",
      "Where it runs matters: in the vendor's cloud for cloud apps, or as an agent inside the customer's network for systems behind a firewall; Workato's on-prem agent and Informatica's Secure Agent connect outward on port 443, so no inbound port has to open.",
      "Pick by job: Boomi, MuleSoft, Workato and Informatica connect business systems; Azure Logic Apps fits Microsoft-centered automation; Rewst automates a managed service provider's work across client companies; Fivetran, Boomi Data Integration and Airbyte load warehouses.",
      "Managed ELT runs one initial sync, then incremental syncs by cursor or change data capture, stages rows and merges them on the primary key, and marks deleted rows instead of removing them.",
      "Retries and reruns can send the same record twice (Microsoft and Airbyte say so in their docs), so make every write an upsert on a stable key; then any rerun is safe."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Eight open applications need this topic (tracker, 2026-12-23), and five of them need this question. Boomi Data Engineer I (data engineer family): the team runs Rivery (now Boomi Data Integration), Boomi, Airflow, Snowflake and dbt, and a 2023 candidate for the team reported that tools were checked closely against the posting, so its technical interview makes this More important for data-ai. Torc Application Integration Engineer I (implementation): its technical interview, More important in its card, is expected to ask how an integration retries and how you prove that two systems agree (inferred from the posting). Salesforce forward deployed engineer: Salesforce owns MuleSoft and completed its purchase of Informatica on 2025-11-18. Deepgram People AI Operations Specialist names Workato beside Zapier and n8n. RFA Automation Engineer (DevOps family) lists Rewst, Azure Logic Apps and Microsoft Graph among its missing topics, but no interview reports exist for RFA, so this is Less important for devops.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**When would you use an iPaaS instead of writing code?** When connectors exist and the logic is mostly mapping and routing: run history, retries and reruns come built in. Write code for heavy logic, very large volume or no connector.",
      "**A flow failed overnight. What do you check first?** The run history: failed step, error text, record count. Then where failed records wait for a rerun, and what changed in the source, such as a new required field.",
      "**Where does Airflow stop and Fivetran start?** Fivetran extracts and loads, on its own schedule or when triggered. Airflow decides the order: run or wait for the sync, then dbt, then tests and alerts.",
      "**What is API-led connectivity?** MuleSoft's pattern of three reusable API layers: system APIs unlock back-end systems, process APIs combine them for a business process, experience APIs suit one channel, such as a mobile app.",
      "**Point to point or a hub?** Point to point wires each pair directly: quick for 2 systems, but 5 systems can need 10 links. A hub connects each system once, so replacing one changes one connection."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"The platform retries, so no record is lost.\" Retries stop after a set count (Boomi's Try/Catch step allows up to 5, the default Logic Apps policy 4), and then the record waits as a failure until someone reruns it.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Fivetran and Airflow do the same job.\" Fivetran copies data; Airflow orders tasks. Running dbt on a fixed clock instead of after the sync finishes is the usual result of mixing them up.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"The agent in the customer's network needs an inbound firewall rule.\" These agents connect outward to the vendor's cloud; Workato and Informatica document outbound port 443 only.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Boomi Data Hub and HubSpot's Data Hub are the same thing.\" HubSpot's Data Hub syncs and cleans data for HubSpot; Boomi Data Hub is a master data hub that builds golden records across systems.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Three kinds of tools move data between business systems, and interviews mix them up.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**An iPaaS** (integration platform as a service: a cloud service that moves data between applications through ready-made connectors) runs flows. A flow starts on a trigger, reads records from one system, maps their fields and writes them to another, usually one record or a small batch at a time and often within minutes. Boomi, MuleSoft Anypoint, Workato, Informatica Intelligent Data Management Cloud (IDMC), Azure Logic Apps and Rewst are examples. Connect two systems explains the design questions behind any sync: who owns each field, how changes are detected and how loops are avoided.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**A managed ELT tool** (extract, load, transform: copy the raw data first and reshape it later inside the warehouse) copies whole tables from applications and databases into a warehouse such as Snowflake. Fivetran, Boomi Data Integration (formerly Rivery) and Airbyte are examples. The transforms then run in the warehouse with dbt or SQL: Data pipelines: load, schedule, repair covers schedules, retries and repairs, and dbt the transforms.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**A master data hub** keeps one trusted record per customer, product or employee, built from several sources, and sends corrections back to them. This is master data management (MDM); Boomi Data Hub is one such hub, and Technical basics for TPM interviews explains master data in general.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Two pairs of pattern words come up as well. **Point to point** wires each pair of systems directly, while a **hub** connects each system once to a platform that routes between them. **Batch** moves records on a schedule, while **events** move each record as it changes, through a webhook or a message.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Five open applications name these tools (as of 2026-12-23). Boomi's data warehouse team runs Rivery (now sold as Boomi Data Integration), Boomi, Airflow, Snowflake and dbt, and a candidate for the team in 2023 reported that the tools were checked closely against the posting. Torc's Application Integration Engineer builds and supports flows between HR, finance, CRM and identity systems. Salesforce owns MuleSoft and completed its purchase of Informatica on 2025-11-18, so a Salesforce forward deployed engineer should know where each fits. Deepgram's People AI role names Workato beside Zapier and n8n, and RFA, a managed service provider (MSP: a company that runs IT for client companies), automates with tools such as Rewst and Azure Logic Apps.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The flows that support and implementation jobs troubleshoot every day (marketing to CRM, a new hire to the HR systems, a web store to the ERP) have their own section in this subject: \"Three business syncs: marketing to CRM, new hire to HR systems, web store to ERP\".",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how a flow is built, in any of these tools",
     "ol": [
      "**Connection.** Where and as whom: the address, the account and its secret. Boomi splits a connector into a connection (where) and an operation (what to do, such as query or upsert), so many flows share one login.",
      "**Trigger.** What starts a run: a schedule, polling (asking the source for changes since the last check), a webhook (the source calls the platform when something changes) or change data capture (reading a database's change log). Workato polls as often as every 5 minutes, and most of its real-time triggers add a backup poll, for example once an hour, to catch events that never arrived.",
      "**Steps and map.** Each record passes through steps that filter, look up, branch and map source fields to target fields, converting formats such as dates, codes and currencies. A field renamed on either side can leave the target empty without any error, so test the map after every change on either side.",
      "**Error handling.** A try and catch block around risky steps decides whether one bad record stops the run or is set aside: Boomi's Try/Catch step, a Logic Apps scope followed by an action that runs after Failed, Workato's Monitor (handle errors) block, or MuleSoft's On Error Continue (the flow counts as a success) and On Error Propagate (the error goes up to the caller).",
      "**Retries.** Wait and try again for errors that pass: time-outs, HTTP 429 (too many requests) and 5xx server errors. The default Logic Apps policy retries HTTP 408, HTTP 429 and 5xx answers up to 4 times with growing waits; Boomi's Try/Catch step retries a failed document up to 5 times. A 400-type error, such as a missing required field, fails the same way every time, so do not retry it.",
      "**Failed records and reruns.** After the last retry a person decides. Boomi keeps failed documents, which can be rerun from process reporting or by a retry schedule, even from past runs; MuleSoft's Anypoint MQ moves a message to a dead letter queue after a set number of deliveries; Workato reruns a failed job from its job report, with the newest version of the recipe (Workato's word for a flow).",
      "**Monitoring.** Run history per execution, counts in and out, and an alert to a person or a channel. Alert on \"no successful run in 2 hours\" as well as on failures, because a flow that silently stops does more harm than one that fails loudly.",
      "**Environments and promotion.** Build in development, test against sandbox accounts, then promote a versioned package. Boomi deploys a packaged component (a versioned copy) to a test or production environment; Workato deploys projects from Development to Test and Production, and each environment needs its own connections.",
      "**Where it runs.** Cloud to cloud flows run in the vendor's cloud. For a database or file share behind a firewall, the customer installs a runtime or agent: a Boomi runtime on its own server (Boomi has called this \"local\" since March 2025), a Mule runtime on Runtime Fabric or as a hybrid standalone runtime, an Informatica Secure Agent, or a Workato on-prem agent."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the tools side by side, as of December 2026",
     "p": "Know one sentence on each and when you would pick it. Names and owners changed often since 2024, so the table gives the date of each change.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Tool",
       "Owner and names",
       "A flow is called, and runs on",
       "Pick it when"
      ],
      "rows": [
       [
        "Boomi Enterprise Platform",
        "Boomi. Called AtomSphere until March 2025, when an Atom became a basic runtime and a Molecule a runtime cluster. Rivery, bought in December 2024, is now Boomi Data Integration.",
        "A process made of steps; on Boomi's runtime cloud or on a local runtime",
        "Many business applications to connect with a low-code builder, plus master data in Data Hub"
       ],
       [
        "MuleSoft Anypoint Platform",
        "Salesforce",
        "A Mule application; on CloudHub 2.0 (run by MuleSoft), Runtime Fabric (the customer's infrastructure) or a hybrid standalone runtime",
        "APIs built as reusable products, in system, process and experience layers"
       ],
       [
        "Workato",
        "Workato",
        "A recipe: one trigger and its actions; in Workato's cloud, with an on-prem agent for local systems",
        "Business and IT teams automating across cloud applications quickly"
       ],
       [
        "Informatica Intelligent Data Management Cloud (IDMC)",
        "Salesforce, which completed the purchase on 2025-11-18",
        "A mapping, run by a mapping task and chained in taskflows; on a Secure Agent or an agent hosted by Informatica",
        "Large data integration, quality and governance programs; Salesforce pairs it with Data 360 and MuleSoft"
       ],
       [
        "Azure Logic Apps",
        "Microsoft",
        "A workflow: one trigger and its actions; Consumption (shared, pay per run) or Standard (single tenant, private networks, a hybrid option on premises)",
        "Microsoft-centered automation with 1,400+ connectors, and B2B messages such as X12 and EDIFACT"
       ],
       [
        "Rewst",
        "Rewst",
        "A workflow of actions joined by transitions and started by a trigger; ready-made sets are called crates",
        "An MSP automating ticket work and Microsoft 365 user onboarding across client companies"
       ],
       [
        "Power Automate",
        "Microsoft",
        "A flow; Tools in the posting that you have not used covers it",
        "Business users automating their own Microsoft 365 work"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Microsoft Graph** is the REST API for Microsoft Entra ID (the identity service once called Azure AD) and Microsoft 365 data: users, groups, licenses, mail and Teams. Rewst's Microsoft user onboarding crate works through it. Microsoft ended the last extended access to the older Azure AD Graph API on 2025-08-31, and the MSOnline PowerShell module stopped working between early April and late May 2025; Microsoft names Microsoft Graph PowerShell and Microsoft Entra PowerShell as the replacements. A script or flow built on either old path fails today, so identity automation goes through Graph.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Graph can also call your endpoint when a user or group changes (a change notification). That subscription lasts under 29 days for users and groups and must be renewed before it expires, or the flow goes quiet without an error.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: managed ELT into Snowflake: Fivetran, Boomi Data Integration and Airbyte",
     "ol": [
      "**Initial sync.** The first run copies every row of each selected table. It can take hours, and each connector creates and manages its own schema in the warehouse.",
      "**Incremental syncs.** Later runs fetch only changes, either by a cursor (a saved position, such as the newest `updated_at` seen) or by log-based change data capture. A change that does not update the cursor column is missed; Airbyte's docs say so, and say a source should rather send a row twice than miss it.",
      "**Stage, then merge.** Rows land in a staging table and are merged into the target on the primary key, so a row sent twice is updated, not doubled. Boomi Data Integration loads Snowflake with COPY and then MERGE in its default Merge mode, and fails the run with a key duplication error if one batch holds two rows with the same key.",
      "**Schema changes.** A new column in the source can be added for you or blocked: Fivetran's setting allows all changes, new columns only, or none. Boomi Data Integration's Merge mode adds new columns, keeps removed ones (filled with nulls) and widens a column type, but fails if a type narrows.",
      "**Deletes and history.** Fivetran keeps a deleted row and sets `_fivetran_deleted` to true; in history mode it keeps every version, with `_fivetran_start`, `_fivetran_end` and `_fivetran_active`. Filter on these in dbt, or deleted customers come back in reports.",
      "**Failures.** Fivetran retries a failed sync more often in the first 24 hours, then at the sync frequency up to 72 hours, then daily, and pauses the connection after 14 days. Its default sync frequency is every 6 hours.",
      "**Where Airflow and dbt come in.** Airflow orders the work: run the sync and wait for it, then dbt, then tests. Fivetran's provider has a `FivetranOperator` that can wait for completion and a `FivetranSensor`; the official Airbyte provider has `AirbyteTriggerSyncOperator` and `AirbyteJobSensor`. Airflow's Airbyte docs warn that triggering a sync again is not guaranteed to be idempotent, so a blind Airflow retry can start a second sync."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Boomi Data Integration does the same job inside the Boomi platform: Boomi's page lists managed API and change data capture replication into a lake or warehouse, SQL or Python transforms, orchestration and reverse ETL (sending warehouse data back to applications). Fivetran grew the same way: Census, which sends warehouse data back to applications, joined Fivetran in 2025 and is now Fivetran Activations, and Fivetran and dbt Labs, whose merger was announced on 2025-10-13, completed it on 2026-06-01 and operate as Fivetran + dbt Labs.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Boomi Data Hub: one trusted record",
     "p": "A **golden record** is the single trusted version of a customer, product or employee, built from what several systems send. In Boomi Data Hub each source system contributes its records, and the hub takes each incoming batch through validation, enrichment (data quality steps; any record that fails goes to quarantine) and incorporation (match, then create or update).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Match rules** run in order, and the first rule that finds a match wins: for example the same email, then the same name and postal code. Any record that matches several golden records goes to quarantine with a matching error instead of being guessed. **Source ranking** settles each field: a field is updated only if the source sending it is more trusted for that field, so HR can own the job title while the CRM owns the phone number.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Data stewards** (the people who own data quality for a domain) work the quarantine: they create a new golden record, merge the record into an existing one, approve it or reject it. Corrections then flow back to each source through its own channel, and Boomi leaves empty fields out of those updates so that two systems do not send the same change back and forth forever. CRM data: duplicates, clean records and safe bulk changes covers matching, survivor rules and merges inside a CRM.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: the dashboard that ran before the data arrived",
     "p": "A team loads Salesforce into Snowflake with Fivetran every 6 hours, at 00:00, 06:00, 12:00 and 18:00. Airflow starts dbt every day at 06:30, because the 06:00 sync usually takes 20 minutes. On Monday the Opportunity table has to be loaded again in full, and the 06:00 sync takes 95 minutes.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Time",
       "What happened",
       "Result"
      ],
      "rows": [
       [
        "06:00",
        "The sync starts; the Opportunity table loads in full",
        "Data still arriving"
       ],
       [
        "06:30",
        "Airflow starts dbt on its clock",
        "Revenue models built from a half-loaded table"
       ],
       [
        "07:35",
        "The sync finishes",
        "Fresh data unused until the next day's run"
       ],
       [
        "09:00",
        "Sales leaders open the dashboard",
        "1,180 fewer open deals than on Friday"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The fix makes dbt depend on the load, not on the clock: an Airflow task triggers the sync and waits for it (or a sensor waits for a sync that completed after 06:00), then dbt runs, then a freshness test fails the run if the newest `_fivetran_synced` value is more than 7 hours old. The same order works with any loader: load, wait, transform, test, publish.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Retrying a plain insert instead of making the write an upsert on a stable key, so every retry adds a copy.",
      "Running transforms on a clock instead of after the load has finished.",
      "Retrying errors that can never pass, such as a missing required field, until the retry queue is full.",
      "Building straight in production, with no sandbox accounts and no versioned package to go back to.",
      "Alerting only on failures, so a flow that stopped running or a webhook subscription that expired goes unnoticed for days.",
      "Keeping an old script on the retired Azure AD Graph API or MSOnline PowerShell module."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**How does a managed ELT tool handle a deleted row?** Usually it keeps the row and marks it: Fivetran sets `_fivetran_deleted` to true. A sync by cursor cannot see a hard-deleted row at all; log-based change data capture can.",
      "**What is Microsoft Graph, and why does it matter for automation?** The REST API for Microsoft Entra ID and Microsoft 365 data: users, groups, mail, Teams. Microsoft ended the older Azure AD Graph API on 2025-08-31 and the MSOnline PowerShell module in 2025, so identity automation now goes through Graph."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Connect two systems:** Sync design: field owners, change detection, webhooks and reconciliation",
      "**Queues, retries, limits and caches:** Queues, retries, idempotency and dead letter queues in general",
      "**Data pipelines: load, schedule, repair:** Schedules, Airflow retries, change data capture and repairs",
      "**dbt:** The transforms that run after the load",
      "**Warehouses and Snowflake: speed, cost and sharing:** Snowflake load options and cost",
      "**Related jobs: architect, implementation, integration, delivery:** Integration engineer and Salesforce platform rounds",
      "**Tools in the posting that you have not used:** Power Automate, and how to answer for a tool you have not used",
      "**CRM data: duplicates, clean records and safe bulk changes:** Matching and merging duplicates inside a CRM",
      "**Technical basics for TPM interviews:** Master data, golden records and data stewards in general"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What parts does every flow have, in any integration tool?",
     "a": "A connection, a trigger, steps with a field map, error handling with retries, a place where failed records wait for a rerun, and separate test and production environments."
    },
    {
     "q": "Why should every write in a flow be an upsert on a stable key?",
     "a": "Retries and reruns can send the same record twice. An upsert on a stable key updates the existing record instead of adding a copy, so any rerun is safe."
    },
    {
     "q": "What does a master data hub such as Boomi Data Hub do?",
     "a": "It keeps one trusted record, a golden record, per customer, product or employee, built from several sources, and sends corrections back to each source."
    }
   ],
   "sources": [
    {
     "title": "Boomi terminology changes, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_terminology_changes",
     "why": "March 2025 renames: Boomi Enterprise Platform, basic runtime, runtime cluster, local"
    },
    {
     "title": "Boomi core concepts, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Platform/atm-core_concepts_4b20131f-8460-4a0c-935f-5f32320ed6ad",
     "why": "Processes, steps, connections and operations, packaged components, environments"
    },
    {
     "title": "Boomi Try/Catch step, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Integration/Process%20building/r-atm-Try_Catch_shape_7b3dd8df-426e-4ed7-824a-40cc0b5dc68d",
     "why": "Retry count up to 5 and catching document errors (read as a search summary)"
    },
    {
     "title": "Boomi retry schedules, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Integration/Integration%20management/c-atm-Retry_execution_schedules_aebf64ee-0cdc-4985-9263-2dff0a463d56",
     "why": "Rerunning failed documents, including those from past runs"
    },
    {
     "title": "Rivery is now Boomi Data Integration, read 2026-12-23",
     "url": "https://boomi.com/rivery-is-now-boomi-data-integration/",
     "why": "Boomi acquired Rivery in December 2024; what the product does"
    },
    {
     "title": "Boomi Boosts Data Management Capabilities With Acquisition of Modern Data Integration Provider Rivery, read 2026-12-23",
     "url": "https://boomi.com/resources/resources-library/boomi-acquires-rivery-data-management/",
     "why": "Boomi's release of 2024-12-17 announcing the agreement"
    },
    {
     "title": "Boomi Data Integration: Snowflake as a target, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Data_Integration/Targets/Snowflake/snowflake-as-a-target",
     "why": "COPY then MERGE, load modes, schema changes"
    },
    {
     "title": "Boomi Data Integration: upsert-merge method overview, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Data_Integration/Targets/upsert-merge-method-overview",
     "why": "Staging table, MERGE, key duplication failure"
    },
    {
     "title": "Boomi Data Hub: incoming source entity processing, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Hub%20system/c-mdm-Incoming_source_entity_processing_b6b546d4-bf5c-4fe8-9591-5591541fe010",
     "why": "Validation, enrichment and incorporation; match rules; source ranking"
    },
    {
     "title": "Boomi Data Hub: quarantines, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Stewardship/c-mdm-Quarantines_749b4fe5-48b5-4e96-b0be-2893c182d204",
     "why": "What stewards do with quarantined records"
    },
    {
     "title": "Boomi Data Hub: source record updates, read 2026-12-23",
     "url": "https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Hub%20system/c-mdm-Source_record_Updates_52e84b83-20e5-43a0-a60b-53c37135f7aa",
     "why": "Channels back to sources; empty fields left out to stop loops"
    },
    {
     "title": "MuleSoft hosting options, read 2026-12-23",
     "url": "https://docs.mulesoft.com/hosting-home/",
     "why": "CloudHub 2.0, Runtime Fabric, hybrid standalone runtimes"
    },
    {
     "title": "Mule error handling, read 2026-12-23",
     "url": "https://docs.mulesoft.com/mule-runtime/latest/error-handling",
     "why": "On Error Continue and On Error Propagate"
    },
    {
     "title": "Anypoint MQ FAQ, read 2026-12-23",
     "url": "https://docs.mulesoft.com/mq/mq-faq",
     "why": "Dead letter queue after a set number of deliveries"
    },
    {
     "title": "Trailhead: Explore API-led connectivity, read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/application-networks-and-api-led-connectivity-in-mulesoft/explore-api-led-connectivity",
     "why": "System, process and experience APIs"
    },
    {
     "title": "Workato triggers, read 2026-12-23",
     "url": "https://docs.workato.com/en/recipes/triggers.html",
     "why": "Polling every 5 minutes, real-time triggers with a backup poll, seen events"
    },
    {
     "title": "Workato on-prem agent, read 2026-12-23",
     "url": "https://docs.workato.com/en/on-prem.html",
     "why": "Outbound TLS tunnel on port 443"
    },
    {
     "title": "Workato environments, read 2026-12-23",
     "url": "https://docs.workato.com/features/environments.html",
     "why": "Development, Test and Production; deploying projects (read as a search summary)"
    },
    {
     "title": "Salesforce completes acquisition of Informatica, read 2026-12-23",
     "url": "https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/",
     "why": "Completed 2025-11-18; Data 360 and MuleSoft"
    },
    {
     "title": "Trailhead: Deploy the Secure Agent, read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/informatica-data-management-cloud-ecosystem-navigation/deploy-the-secure-agent",
     "why": "Informatica's agent, outbound on port 443"
    },
    {
     "title": "What is Azure Logic Apps?, read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview",
     "why": "Workflows, connectors, Consumption and Standard, B2B, at-least-once delivery"
    },
    {
     "title": "Handle errors and exceptions in Azure Logic Apps, read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling",
     "why": "Default retry policy, run after Failed, scopes"
    },
    {
     "title": "Migrate from Azure AD Graph to Microsoft Graph, read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-overview",
     "why": "Extended access to Azure AD Graph ended 2025-08-31"
    },
    {
     "title": "Action required: MSOnline and AzureAD PowerShell retirement, 2025, read 2026-12-23",
     "url": "https://techcommunity.microsoft.com/blog/microsoft-entra-blog/action-required-msonline-and-azuread-powershell-retirement---2025-info-and-resou/4364991",
     "why": "MSOnline stopped working between early April and late May 2025; replacements"
    },
    {
     "title": "Microsoft Graph change notifications, read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/graph/change-notifications-overview",
     "why": "Subscriptions for users and groups last under 29 days"
    },
    {
     "title": "Rewst workflows, read 2026-12-23",
     "url": "https://docs.rewst.help/documentation/automations/workflows",
     "why": "Workflows of actions and triggers for MSPs, data from PSA and RMM tools"
    },
    {
     "title": "Rewst task transitions, read 2026-12-23",
     "url": "https://docs.rewst.help/documentation/automations/workflows/task-transitions",
     "why": "On success, on failure, always, custom conditions"
    },
    {
     "title": "Fivetran sync overview, read 2026-12-23",
     "url": "https://fivetran.com/docs/core-concepts/syncoverview",
     "why": "Initial and incremental syncs, retries, default 6-hour frequency"
    },
    {
     "title": "Fivetran system columns and tables, read 2026-12-23",
     "url": "https://fivetran.com/docs/core-concepts/syncoverview/system-columns-and-tables",
     "why": "Soft delete and history mode columns"
    },
    {
     "title": "Fivetran REST API: modify connection schema config, read 2026-12-23",
     "url": "https://fivetran.com/docs/developer-resources/rest-api/api-reference/connection-schema/modify-connection-schema-config",
     "why": "Schema change handling: allow all, columns only, block all"
    },
    {
     "title": "Fivetran and dbt Labs complete merger, read 2026-12-23",
     "url": "https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents",
     "why": "Completed 2026-06-01; announced 2025-10-13"
    },
    {
     "title": "Fivetran Activations: Census migration FAQ, read 2026-12-23",
     "url": "https://fivetran.com/docs/activations/census-migration-faq",
     "why": "Census joined Fivetran in 2025 and is now Fivetran Activations"
    },
    {
     "title": "Airbyte: Incremental Append + Deduped, read 2026-12-23",
     "url": "https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append-deduped",
     "why": "Cursor fields, deletes only through change data capture, re-sending rows"
    },
    {
     "title": "Airflow Airbyte provider: AirbyteTriggerSyncOperator, read 2026-12-23",
     "url": "https://airflow.apache.org/docs/apache-airflow-providers-airbyte/stable/operators/airbyte.html",
     "why": "Trigger and sensor; re-triggering is not guaranteed to be idempotent"
    },
    {
     "title": "airflow-provider-fivetran-async, read 2026-12-23",
     "url": "https://pypi.org/project/airflow-provider-fivetran-async/",
     "why": "FivetranOperator and FivetranSensor (version 2.4.0, 2026-04-17)"
    },
    {
     "title": "HubSpot Data Hub, read 2026-12-23",
     "url": "https://www.hubspot.com/products/data",
     "why": "HubSpot's own Data Hub product, not Boomi's"
    }
   ]
  },
  {
   "id": "gdb-ipaas-flows",
   "title": "Three business syncs: marketing to CRM, new hire to HR systems, web store to ERP",
   "roles": [
    "support",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "solutions": "more",
    "data-ai": "more"
   },
   "topics": [
    "ipaas"
   ],
   "order": 82,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How records move and break between Marketo or Eloqua and Salesforce, from Ashby to BambooHR, Lattice, Pave and Carta, and between a distributor's web store and its ERP, with punchout and online invoice payments.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How do you troubleshoot a broken sync between two business systems, such as Marketo and Salesforce?",
     "p": "Each sync has three things to know: the system of record that owns each field, the key that links the copies, and the timing. When one breaks, I find the record in both systems, compare the key, check when the last cycle ran and read the sync's error log before changing any data. Then I fix it in the system of record, or the next sync writes the old value back.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Name the system of record for each field, for example Salesforce for the account owner, BambooHR for the job title and the ERP for prices, stock and invoices, and fix data there.",
      "Every sync links records by a key: the Marketo and Salesforce IDs on a person, an Ashby application ID stored on the employee, the ERP's customer and item numbers on the web store.",
      "Most broken syncs are one of five things: a field map or required field, a duplicate rule, timing (the next cycle has not run), the sync user's permissions, or a filter that left the record out on purpose.",
      "Webhooks are retried and can arrive twice, so a flow that creates an employee from a hire event must first check whether that hire already exists.",
      "A punchout cart comes back to the buyer's purchasing system as a priced request, not an order; the purchase order arrives later, after the buyer's approval."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Five open applications (tracker, 2026-12-23). RainFocus Client Care Analyst (support): its card expects the hiring manager round, More important, to ask why a Salesforce or Marketo sync stopped creating leads (inferred from the posting). Cordance Customer Support Specialist (support) and Onboarding Specialist (implementation, so solutions): both sit in Aldrich teams, whose WebAlliance store syncs prices, stock, orders and invoice payments with Prophet 21, TrulinX or Acumatica; their cards expect a mock ticket or training and a 12-week launch plan (inferred, as reports exist only for other Cordance roles). Deepgram People AI Operations Specialist (AI engineer family, so data-ai): the posting names Ashby, BambooHR, Lattice, Pave and Carta and requires REST APIs and webhooks; its practical exercise is inferred from another Deepgram role's reported process. Torc's integration role connects HR, finance and identity systems. The punchout part is Less important: only Cordance's materials mention punchout.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**A client says Marketo stopped creating leads in Salesforce. What do you check?** Marketo's Sync Errors tab (kept 5 days), whether a Sync Person to SFDC step sent them, Salesforce duplicate and validation rules, what the sync user can see, and the backlog.",
      "**Why would Marketo create a lead for someone who is already a Salesforce contact?** A Sync Person to SFDC step that assigns a lead queue can create a lead for an existing contact. Adobe's fix is a filter: SFDC Type is not Contact.",
      "**Which system should own a new hire's job title?** The HR system of record, BambooHR in this chain. Ashby supplies the offer once; later changes are made in BambooHR and flow to Lattice, Pave and Carta.",
      "**How do you make onboarding and offboarding one workflow?** One trigger per event (hire, start date, termination), one ID followed through every system, steps in a fixed order with a check after each, and one readable log.",
      "**A buyer sees list price instead of the contract price on the web store. Where do you look?** Which customer account and ship-to the buyer is logged in under, that customer's contract price for the item in the ERP with its dates, and when prices last synced."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"Fix the record in the system where the user saw the problem.\" If that system is not the system of record for the field, the next sync writes the old value back.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"The sync is broken.\" Often the next cycle has not run yet: Marketo cycles about every 5 minutes and Eloqua's Salesforce imports every 15 minutes by default, so check the last run time first.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Delete the duplicate by hand in every tool.\" Fix it in the system of record and let the sync carry the fix; deletes made downstream come back on the next sync.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Terminations sync like any other field.\" Carta holds HRIS terminations as pending until a company admin reviews them.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Most business data lives in more than one system. A person can be a lead in Marketo and in Salesforce, a candidate in Ashby and an employee in BambooHR, a buyer on a web store and a customer in the ERP (enterprise resource planning: the system for orders, stock, prices and invoices). A sync keeps those copies in step.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Each sync has three things to know: **who owns each field** (the system of record), **the key** that links the copies (an ID from one system stored in the other) and **the timing** (every few minutes, on a webhook, or once a night). Almost every support question about a sync comes back to one of the three. Connect two systems covers the design rules; the three flows here are the ones that open applications name.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "RainFocus runs event registration for its clients, and its card expects the hiring manager to ask why a Salesforce or Marketo sync stopped creating leads. Cordance's two Aldrich roles support and launch WebAlliance, a distributor's web store tied to the ERP, where tickets are about wrong prices, missing stock, orders that never reached the ERP, and payments. Deepgram's People AI role automates the People team's tools (Ashby, BambooHR, Lattice, Pave and Carta) through APIs and webhooks. Torc's integration engineer connects HR, finance and identity systems.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: six checks for any broken sync",
     "ol": [
      "**Find the record in both systems** and write down both IDs. If the field that links them is empty, the sync never matched the two.",
      "**Read the sync's error log for that record**: Marketo's Sync Errors tab, BambooHR's webhook logs (the last 14 days) or the integration's own log. The message often comes straight from the receiving system, such as a Salesforce duplicate or validation rule.",
      "**Check the timing**: when the last cycle ran and whether a backlog is waiting. A change made 3 minutes ago may simply be in the next cycle.",
      "**Check the filter and the map**: whether the record is meant to sync at all, and whether every required field has a value in the format the target accepts, such as a country written \"USA\" where Salesforce expects \"United States\".",
      "**Check duplicates and permissions**: a duplicate rule in the target can block a create, and a field that the sync user cannot see is not synced.",
      "**Fix it in the system of record, then rerun or wait one cycle**, and confirm that the change arrived. Write the cause in the ticket so that a pattern shows up."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: marketing automation and Salesforce: Marketo and Eloqua",
     "p": "Marketo Engage (Adobe's marketing automation product) syncs with Salesforce continuously: it syncs, waits 5 minutes and syncs again. Leads and contacts sync both ways; if both sides change the same data at the same moment, Marketo wins; only fields the Salesforce sync user can see are synced. Its Sync Person to SFDC (Salesforce) flow step creates a Salesforce lead if none exists and forces a sync at once.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Sync errors show under Admin, Salesforce, Sync Errors, for the last 5 days, as job-level or record-level errors with both IDs; the record-level message often comes straight from Salesforce, such as `DUPLICATES_DETECTED` from a duplicate rule. Marketo does not dedupe people who arrive through the CRM sync, so duplicates created in Salesforce (imports, web-to-lead forms) arrive in Marketo as duplicates too.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Oracle Eloqua connects through its Salesforce Integration app. Imports from Salesforce run every 15 minutes by default (the delay can be set from 15 minutes to 24 hours) and match on a unique identifier mapped in each import, usually the email address. Data goes to Salesforce through actions placed on a campaign or program canvas, and a disabled action is not shown on any canvas, so check that the action is enabled when a flow seems to do nothing.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Why a sync stops without anyone noticing: the sync user lost a permission or was deactivated, a new required field or validation rule in Salesforce rejects records, the Salesforce API limit runs out (Adobe says the default 5-minute check alone uses 7,200 API calls a day, or about 1,000 at a 30-minute interval), or the records never entered the sync because a filter left them out.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Question",
       "Marketo Engage",
       "Oracle Eloqua (Salesforce Integration app)"
      ],
      "rows": [
       [
        "How often",
        "Continuously: sync, wait 5 minutes, sync again",
        "Imports every 15 minutes by default; 15 minutes to 24 hours"
       ],
       [
        "Which way",
        "Leads and contacts both ways; Marketo wins a same-moment conflict",
        "Imports from Salesforce; data goes back through canvas actions"
       ],
       [
        "Matched on",
        "Marketo and Salesforce IDs on each person",
        "A unique identifier mapped in each import, usually the email address"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: people systems: one hire, five systems",
     "p": "The Deepgram posting names Ashby (an applicant tracking system: candidates, interviews and offers), BambooHR (an HR information system, or HRIS: the employee record), Lattice (reviews and goals), Pave (pay planning) and Carta (equity). A typical chain: a hire in Ashby creates the employee in BambooHR, and Lattice, Pave and Carta read from BambooHR.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "System",
       "Holds",
       "How data moves",
       "Watch for"
      ],
      "rows": [
       [
        "Ashby",
        "Candidates, applications, offers",
        "Webhooks such as `candidateHire`, with the application and the latest accepted offer, signed in the `Ashby-Signature` header",
        "A hire on a confidential job fires too; store the application ID to ignore a repeat"
       ],
       [
        "BambooHR",
        "The employee record: job, department, manager, status, pay rate",
        "REST API (OAuth 2.0 since March 2025); webhooks on chosen fields, signed with an HMAC SHA-256 header and retried up to 5 times",
        "A 400-type reply is not retried; one delivery can hold several employees"
       ],
       [
        "Lattice",
        "Reviews, goals, org chart",
        "Reads from the HRIS into Lattice; only Workday and Rippling get some review data back",
        "Pick one main source of employee data; read the Import Log after a sync"
       ],
       [
        "Pave",
        "Pay bands and pay planning",
        "Reads pay, job and location data from the HRIS; equity comes from the cap table (for Carta, two reports you upload)",
        "A wrong HRIS field shows in pay planning; Carta grants stay as old as the last upload"
       ],
       [
        "Carta",
        "Equity: grants, vesting, the cap table",
        "One-way sync from the HRIS; with auto updates on, HRIS values overwrite Carta's",
        "Terminations wait as pending for an admin; name, email and date of birth always need manual review"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Onboarding and offboarding as one workflow.** Treat each event as one run with one ID. On `candidateHire`, look up the Ashby application ID in BambooHR and create the employee only if it is not there; HR completes the record; Lattice, Pave and Carta pick it up on their next sync. For a leaver, the termination in BambooHR is the one trigger; Carta's pending termination needs an admin, and removing accounts and access follows \"How sign-in works: Google login, company login and tokens\" and Windows accounts, PCs and the IT service desk.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Rehires and late changes break these flows most. A rehire already exists in BambooHR as a former employee, so decide in advance whether to reactivate the old record (history kept) or create a new one (two records to explain). A change made in Ashby after the hire event, such as a new start date, does not reach BambooHR unless the flow also listens for updates.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: a distributor's web store and its ERP",
     "p": "Aldrich Web Solutions, a Cordance business unit, sells WebAlliance: a web store for distributors, built in-house and tied directly to the ERP. Its pages name three ERPs: Epicor Prophet 21 (P21), TrulinX (Tribute Software) and Acumatica. The ERP is the system of record; the store shows its data and sends orders and payments back.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Data",
       "Which way",
       "What the ticket sounds like"
      ],
      "rows": [
       [
        "Customer-specific prices",
        "ERP to store: a price change in P21 shows on the site",
        "\"My price is wrong\": the wrong account or ship-to, or a change after the last sync"
       ],
       [
        "Stock",
        "ERP to store, shown as quantities or in-stock flags",
        "\"The site said in stock, the warehouse says no\""
       ],
       [
        "Ship-tos and customers",
        "ERP to store; some ship-tos can be limited to certain users",
        "\"I can't pick our new delivery address\""
       ],
       [
        "Web orders",
        "Store to ERP, processed there automatically",
        "\"The order was confirmed online but is not in P21\""
       ],
       [
        "Invoices and payments",
        "Invoices to the store; payments, including partial ones, back to the ERP",
        "\"I paid, but I still got a reminder\""
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Aldrich's Service & Invoice Portal lets customers pay invoices without logging in, schedule payments ahead and pay by card or ACH (bank transfer); it sends automated **dunning** emails (reminders about past-due invoices) and syncs payments to the ERP (on the Enterprise plan only, as are the emails and payment without a login). So the first question on \"I paid but still got a reminder\" is whether the payment had posted to the ERP before the reminder ran.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **PIM** (product information management: the system that holds descriptions, images, attributes and categories) feeds the store's catalog; WebAlliance includes one, and Aldrich's pricing page lists punchout on the Professional and Enterprise plans and a 12-week onboarding on every WebAlliance plan (1 week for the invoice portal). Aldrich says sync frequencies can be adjusted, so check a customer's settings before promising \"real time\".",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: punchout: shopping from the buyer's purchasing system",
     "ol": [
      "The buyer opens a requisition in their procurement application (the purchasing system where requests are approved) and clicks the supplier's catalog.",
      "With **cXML** (commerce XML, a purchasing standard published at cxml.org), the procurement application sends a `PunchOutSetupRequest` naming the buyer and the operation: create, edit, inspect or source. The supplier answers with a `PunchOutSetupResponse` holding a start URL, and the buyer lands on the supplier's site, logged in to their own account at their own prices.",
      "The buyer shops as usual. At checkout the site sends the cart back through the buyer's browser as an HTML form that carries a `PunchOutOrderMessage`. In the cXML guide's words this is effectively a quote: the supplier has no purchase order yet.",
      "The requisition goes through the buyer's approvals. Once approved, the procurement application turns it into a purchase order and sends it to the supplier (a cXML `OrderRequest`), and it should reach the ERP like any web order.",
      "**SAP's Open Catalog Interface (OCI)** makes the same exchange with plain form fields: SAP calls the catalog's URL with a return address (usually a parameter named `HOOK_URL`), and the catalog posts the chosen items back to that address as fields named `NEW_ITEM-...`, which become shopping cart items in SAP."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Tickets to expect: the cart came back empty or at the wrong prices (the session matched the wrong account); the buyer changed quantities in their own system (cXML expects changes to go through the supplier's site again, as an edit session); or the approved order never arrived (the purchase order step failed, not the punchout).",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a contract price ticket, from first reply to fix",
     "p": "A buyer at a plumbing supply customer writes: \"The site shows $14.20 for this valve. Our contract says $11.85.\" The store shows the ERP's prices for the account the buyer is logged in under.",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "Ask for the item number, the account and ship-to they order under, and a screenshot. The screenshot shows ship-to \"Branch 2\", which belongs to a second customer account in the ERP.",
      "Look up the item's price for both accounts in the ERP: the $11.85 contract price exists only on the main account, and the Branch 2 account gets list price, $14.20.",
      "Decide who fixes what: prices belong to the distributor's ERP, so the reply explains the cause and asks the distributor's pricing team to add the Branch 2 account to the contract or to move the ship-to under the main account.",
      "After the ERP change, check the store after the next price sync and confirm with the buyer. Note the orders already placed at $14.20 (3 orders, 40 valves, $2.35 too much on each, $94 in total) so that the distributor can credit them."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The fix was made in the system of record. A price typed into the store alone would not match the invoice, which the ERP produces.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Fixing data in the system that showed the problem instead of in the system of record.",
      "Creating the record from an event without checking whether it already exists, so a repeated webhook makes a duplicate.",
      "Calling a sync broken before checking when its last cycle ran.",
      "Deleting a leaver instead of recording the termination, which loses history in every tool that reads from the HR system.",
      "Treating a punchout cart as an order, or blaming punchout for an order that was never approved.",
      "Promising a fix on the web store for prices or stock that belong in the customer's ERP."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What is punchout, in two sentences?** The buyer starts in their own purchasing system, shops the supplier's site at their own prices, and the cart comes back as a requisition. After approval, the purchasing system sends the purchase order, in cXML an OrderRequest.",
      "**What is dunning?** Reminders about unpaid invoices, sent on a schedule as invoices age. Aldrich's invoice portal sends automated dunning emails, so a payment that has not posted to the ERP yet can produce a reminder for a paid invoice."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Connect two systems:** Field owners, change detection, webhooks and reconciliation",
      "**APIs: pages, limits, retries and webhooks:** Webhook signatures, retries and pagination",
      "**CRM data: duplicates, clean records and safe bulk changes:** Duplicates, matching and merges in Salesforce and HubSpot",
      "**How sign-in works: Google login, company login and tokens:** Accounts and access when people join and leave",
      "**Windows accounts, PCs and the IT service desk:** New hire accounts and groups in Microsoft 365",
      "**Products of six employers: Outreach, Affirm, Ramp, NetSuite, Rescale, Schneider Electric:** Order to cash in SAP: sold-to, ship-to, pricing and credit blocks",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** launching a customer: plans and success measures"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What are the six checks for any broken sync, in order?",
     "a": "Find the record in both systems; read its error log; check timing; check filter and map; check duplicates and permissions; fix it in the system of record and confirm."
    },
    {
     "q": "Why must a flow that creates an employee from a hire event check first whether the hire exists?",
     "a": "Webhooks are retried and can arrive twice, so creating without a check makes a duplicate employee. Store the Ashby application ID on the employee and look it up before creating."
    },
    {
     "q": "What comes back to the buyer's purchasing system at the end of a punchout session?",
     "a": "A priced cart (in cXML, a PunchOutOrderMessage, effectively a quote) that becomes a requisition. The purchase order arrives only after the buyer's approval."
    }
   ],
   "sources": [
    {
     "title": "Marketo: SFDC Sync, lead sync, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/salesforce-sync/sfdc-sync-details/sfdc-sync-lead-sync",
     "why": "5-minute cycle, both directions, Marketo wins conflicts, Sync Person to SFDC"
    },
    {
     "title": "Marketo: Salesforce sync errors, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/salesforce-sync/salesforce-sync-errors",
     "why": "Where errors show, job and record level, 5 days kept"
    },
    {
     "title": "Adobe: SFDC sync error DUPLICATES_DETECTED, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29297",
     "why": "Salesforce duplicate rules block the sync (read as a search summary)"
    },
    {
     "title": "Adobe: Working with duplicate leads, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28262",
     "why": "Marketo does not dedupe against the CRM sync (read as a search summary)"
    },
    {
     "title": "Adobe: Duplicate lead created in Salesforce when contact already exists, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29531",
     "why": "The lead queue cause and the SFDC Type filter (read as a search summary)"
    },
    {
     "title": "Adobe: How Marketo uses the Salesforce API, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28190",
     "why": "7,200 API calls a day at the default 5 minutes, about 1,000 at 30 minutes"
    },
    {
     "title": "Adobe: Data hygiene for Salesforce CRM sync with Marketo Engage, read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/perspectives/mastering-data-hygiene-for-salesforce-crm-sync-with-marketo-engage",
     "why": "Country values that differ between the systems (read as a search summary)"
    },
    {
     "title": "Oracle Eloqua Salesforce Integration app: creating imports, read 2026-12-23",
     "url": "https://docs.oracle.com/en/cloud/saas/marketing/eloqua-user/Help/Apps/SalesforceApp/Tasks/CreatingImports.htm",
     "why": "15-minute default, schedule options, unique identifier"
    },
    {
     "title": "Oracle Eloqua Salesforce Integration app FAQs, read 2026-12-23",
     "url": "https://docs.oracle.com/en/cloud/saas/marketing/eloqua-user/Help/Apps/SalesforceApp/SalesforceAppFAQs.htm",
     "why": "Canvas actions; disabled actions are not shown"
    },
    {
     "title": "Ashby: setting up webhooks, read 2026-12-23",
     "url": "https://developers.ashbyhq.com/docs/setting-up-webhooks",
     "why": "Ashby-Signature header; disabled webhook after a failed ping"
    },
    {
     "title": "Ashby: candidateHire webhook, read 2026-12-23",
     "url": "https://developers.ashbyhq.com/reference/candidatehirewebhook",
     "why": "Payload with the application and the latest accepted offer; confidential jobs"
    },
    {
     "title": "BambooHR webhooks, read 2026-12-23",
     "url": "https://documentation.bamboohr.com/docs/webhooks",
     "why": "Monitored fields, HMAC signature, retries at 5 to 80 minutes, batching"
    },
    {
     "title": "BambooHR: historical changes to the API, read 2026-12-23",
     "url": "https://documentation.bamboohr.com/docs/past-changes-to-the-api",
     "why": "OAuth 2.0 from 2025-03-31; real-time webhooks from 2025-08-05"
    },
    {
     "title": "Lattice: types of integrations, read 2026-12-23",
     "url": "https://help.lattice.com/en-us/articles/18441995-types-of-integrations-in-lattice",
     "why": "HRIS data flows into Lattice; one main source; Import Log"
    },
    {
     "title": "Pave Help Center: HRIS integrations, read 2026-12-23",
     "url": "https://support.pave.com/articles/hris-integrations-AFbgKlxVH5",
     "why": "Fields Pave reads from the HRIS, and the ways to connect one"
    },
    {
     "title": "Carta: how to review HRIS updates to stakeholder information, read 2026-12-23",
     "url": "https://support.carta.com/kb/guide/en/how-to-review-hris-updates-to-stakeholder-information-on-carta-2LR96HKOHq/Steps/3724564",
     "why": "HRIS as source of truth, auto updates, pending terminations, fields needing review"
    },
    {
     "title": "Aldrich Web Solutions: WebAlliance, read 2026-12-23",
     "url": "https://www.aldrichsolutions.com/solutions/weballiance",
     "why": "ERP-fed prices, stock, orders, invoices and partial payments; PIM; the three ERPs"
    },
    {
     "title": "Aldrich Web Solutions: Prophet 21 integration, read 2026-12-23",
     "url": "https://www.aldrichsolutions.com/integrations/p21",
     "why": "What flows each way with P21; adjustable sync frequency"
    },
    {
     "title": "Aldrich Web Solutions: Service & Invoice Portal, read 2026-12-23",
     "url": "https://www.aldrichsolutions.com/solutions/serviceinvoiceportal",
     "why": "Payments without login, scheduled payments, dunning emails, payment sync"
    },
    {
     "title": "Aldrich Web Solutions: pricing, read 2026-12-23",
     "url": "https://www.aldrichsolutions.com/pricing",
     "why": "12-week onboarding, punchout on the Professional and Enterprise plans, PIM"
    },
    {
     "title": "cXML User's Guide, version 1.2.037, read 2026-12-23",
     "url": "https://xml.cxml.org/current/cXMLUsersGuide.pdf",
     "why": "The PunchOut event sequence, operations, the cart as a quote, OrderRequest"
    },
    {
     "title": "SAP Open Catalog Interface (OCI) 5.0, read 2026-12-23",
     "url": "https://help.sap.com/doc/srm/1.0/en-US/attachments/3362936504/OCI_50_EN20130121.pdf",
     "why": "Return URL (HOOK_URL), items returned by HTML form as shopping cart items"
    },
    {
     "title": "Pave Help Center: Connect Carta, read 2026-12-23",
     "url": "https://support.pave.com/articles/connect-carta-fYfL4fi0i8",
     "why": "Equity comes from two Carta reports uploaded by hand"
    }
   ]
  },
  {
   "id": "gdb-worktools",
   "title": "Work tracking tools by name: Jira, Confluence, Asana, Monday.com, Airtable, Smartsheet and MS Project",
   "roles": [
    "pm",
    "analyst",
    "data-ai",
    "solutions"
   ],
   "imp": {
    "pm": "more",
    "analyst": "more",
    "data-ai": "more",
    "solutions": "less"
   },
   "topics": [
    "pmtools"
   ],
   "order": 83,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How the tools name an item, a link, an automation and a report, how to show one program across two teams in Jira and in a schedule, and what changed in 2025 and 2026.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you track one program across two teams, in Jira and in a schedule tool such as MS Project?",
     "p": "For a program in Jira, I give each team its own space and epics, and link each dependency between the teams with a blocks link. For one view across spaces I use a saved filter and a dashboard on any plan, or a plan in Jira Plans on Premium. In MS Project or Smartsheet, I enter durations and predecessors, check that the tasks are auto scheduled, and read the critical path.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Jira Cloud renamed issues to work items (announced 2024-11-13) and projects to spaces (September to November 2025); JQL still accepts `project`, and Jira Work Management became part of Jira (announced 2024-05-01).",
      "A space's own timeline shows only Blocks links inside that one space, so a view across teams needs a saved filter on a dashboard, or a plan in Jira Plans (old name Advanced Roadmaps) on Premium or Enterprise.",
      "Asana renamed rules to automations on 2026-09-21: a trigger, conditions and actions. With custom fields, portfolios (Advanced plan and up) and AI Studio steps they make an intake flow, with a person reviewing the exceptions.",
      "In Airtable, make a join table when two things link many to many with a number for each pair, then roll the numbers up; plans cap records per base (50,000 on Team, 125,000 on Business).",
      "In MS Project, new tasks are manually scheduled by default, so a new link places a task once, and later changes do not move it until you switch to Auto Schedule; type predecessors as ID, link type and lag, such as `3FS+2d`."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Program manager: Alarm.com's Corporate IT program manager posting (applied 2026-12-22) requires Jira and Confluence, and its card expects the hiring manager round to probe them; Tevora's project manager posting (applied 2026-12-22) requires MS Project, and its card expects the hiring manager to ask how strong you are in it. Analyst: ELLKAY's EPMO AI business analyst posting (applied 2026-12-22) asks for advanced Asana (rules, custom fields, portfolios, reporting, AI Studio, AI Teammates), and its card expects the hiring manager round to ask how you would automate project intake in Asana. Data and AI: American Forests' data systems administrator posting (applied 2026-12-22) asks for Airtable base design, linked records, interfaces and automations, and its card expects the hiring manager round to ask for a base design. Solutions: Cordance's onboarding specialist posting (applied 2026-12-23) names Asana, Jira and Monday.com, but no round is known to test them, so Less. Smartsheet and Jira Plans appear only in postings (Vultr's postings for delivery technical program managers, next to the architecture job applied to on 2026-12-18, and Navy Federal's project manager posting), and no round is known to test them, so those parts are Less.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**The company runs Jira Data Center. Does that change anything?** Atlassian stopped selling Data Center to new customers on 2026-03-30, and it reaches end of life on 2029-03-28, so a move to Cloud is likely.",
      "**How would you set up project intake in Asana?** A form creates a task with required custom fields; an automation routes it by request type; an AI Studio step only for free text; a person reviews its flags.",
      "**Why would an Airtable base of funding agreements and planting projects need a join table?** Agreements fund several projects and projects have several funders, so the tree count belongs to the pair. One record per pair holds it, and rollups add it up both ways.",
      "**In MS Project, how do you let task 7 start 2 days before task 4 finishes?** Type `4FS-2d` in task 7's Predecessors field. A negative lag is a lead. A percentage works too: `4FS-50%` starts task 7 when task 4 is half done.",
      "**The posting names Project Online. Is that still current?** No. Microsoft retired Project Online on 2026-09-30, and Project for the web, whose plans now open in Planner, in August 2025. The desktop app continues; ask which they use."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"Jira can't show dependencies between teams.\" Blocks links work across spaces, and a plan on Premium shows them on one timeline; only a space's own timeline is limited to that space.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"I typed the links, so the dates are right.\" In MS Project a manually scheduled task moves once, when you add the link, and not when its predecessor changes. New tasks start that way. Check Task Mode.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"I'd let an AI step approve the requests.\" Keep a person on the exceptions and measure how often the AI is right; the ELLKAY posting asks for both.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Airtable is a spreadsheet, so I'd add a column for each month.\" What grows should grow as records: a new month is a new record in a linked table.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Every work tracking tool stores the same five things under different names: **items** (the unit of work), **fields** (facts about each item, such as owner, status or due date), **views** (a list, a board, a timeline or a Gantt chart of the same items), **automations** (a trigger, an optional condition and an action) and **reports** (counts and charts, often on a dashboard). Learn a new tool by finding those five, then the way it links items and adds numbers up across a link.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "How to answer when you have not used a tool, and the basics of Jira work items, workflows and JQL, are in Tools in the posting that you have not used. Link types, lags and the critical path are in Scope, schedule and critical path. MS Project's critical path view, slack, baselines and status date are in Primavera P6 schedules.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Tool",
       "An item, and what holds it",
       "Links and roll-ups",
       "Automations and reports"
      ],
      "rows": [
       [
        "Jira",
        "A work item (an issue before the rename) in a space (a project before 2025), grouped under an epic",
        "Work item links such as blocks; Jira Plans adds levels above epic",
        "Automation rules (trigger, condition, action); dashboards of gadgets built on saved filters"
       ],
       [
        "Asana",
        "A task, with subtasks, in a project; projects in portfolios",
        "Custom fields that a portfolio shows across its projects",
        "Automations (called rules before 2026-09-21); project and portfolio dashboards"
       ],
       [
        "Monday.com",
        "An item (a row) in a group on a board",
        "A Connect Boards column, with Mirror columns that show the linked item's values",
        "Automations (when this happens, then do this); dashboards of widgets from several boards"
       ],
       [
        "Airtable",
        "One record in a table, in a base",
        "Linked record fields, with lookup and rollup fields across the link",
        "Automations (a trigger and actions); interfaces built for each audience"
       ],
       [
        "Smartsheet",
        "A row in a sheet, indented under a parent row",
        "Predecessors by row number; reports that combine rows from many sheets",
        "Workflows (trigger, condition, action); dashboards"
       ],
       [
        "MS Project",
        "A task, indented under a summary task",
        "Predecessors by task ID, with link type and lag",
        "Gantt views, the critical path and built-in reports"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "The postings name the tools outright. Alarm.com requires Jira and Confluence for its Corporate IT programs, Tevora requires MS Project, and Navy Federal's and Vultr's program postings name Smartsheet, Jira Plans or MS Project. ELLKAY wants advanced Asana, AI Studio included, to automate project intake and reporting, and American Forests wants an Airtable base kept in step with its finance and donor systems. Cordance lists Asana, Jira and Monday.com as examples of project tools.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Interviewers rarely ask for menu paths. They ask how you would show one status across teams, how you would track a dependency, or how you would automate intake, and they listen for the tool's own words: a work item and a blocks link, a portfolio and a custom field, a linked record and a rollup, a predecessor and the critical path.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Jira across a whole program, and Confluence for plans and decisions",
     "p": "**Names as of December 2026.** Jira Cloud calls an issue a **work item** (announced 2024-11-13) and a project a **space** (rolled out from September to November 2025). Both renames are in Jira Cloud, and JQL and saved filters still accept `project`. Jira Work Management, the old product for business teams, became part of Jira (announced 2024-05-01), so business and software teams now use one product with different kinds of space. A Jira space is not a Confluence space: Confluence has always used the word for its own areas.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Structure.** Give each team its own space, so it keeps its board and workflow. Put each big deliverable in an epic, with its stories and tasks under it. For each dependency between teams, add a **blocks** link from the item that must finish first to the item that waits. The link shows on both items, so each team sees what it waits for and who waits for it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**One status view on any plan.** Save a filter across the spaces, such as `project in (PLAT, WEB) AND statusCategory != Done ORDER BY duedate ASC`, and put it on a dashboard. Gadgets such as Filter Results and Two Dimensional Filter Statistics show the list, and the counts by status and space. A space's own timeline is not enough for a program: it shows only Blocks links, and only between items of that one space.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Jira Plans** (old name Advanced Roadmaps) comes with the Premium and Enterprise plans. A plan pulls work from boards, spaces and filters onto one timeline, up to 10,000 work items from up to 200 spaces. It can add levels above epic, such as initiatives, show dependencies across spaces, plan by team capacity, and keep your changes in the plan until you choose to save them to Jira. By default a plan counts every link type as a dependency, so a plain \"relates to\" link shows up as one too, unless an admin picks the link types that count. That setting applies to every plan on the Jira site.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Confluence for plans and decisions.** Keep the plan, the decisions and the meeting notes on pages next to the work. The decision template records the driver, the approver, the contributors and the people to inform (DACI), the options with their pros and cons, and the outcome. The Decision report macro lists decisions from many pages, filtered by label, which gives you a decision log without a second document. The Jira work items macro (type `/jira`) shows a live list from a JQL search, so a status page never holds a stale copy.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**AI and the platform.** Rovo, Atlassian's AI, comes with the Standard, Premium and Enterprise plans of Jira Cloud and can break work into tasks and draft status updates; its full set of features, with search, chat and agents, needs Premium or Enterprise. Atlassian stopped selling Data Center to new customers on 2026-03-30. Existing customers can still buy until 2028-03-30, and Data Center reaches end of life on 2029-03-28, when its licenses expire and the products turn read-only.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Asana: automations, custom fields, portfolios, reporting and AI",
     "p": "**Items.** A task, with subtasks, lives in a project, which can show it as a list, a board or a timeline. A **portfolio** groups projects, and other portfolios, to show their status, progress and owners in one place; it needs the Advanced plan or higher.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Custom fields** (Starter plan and up) add typed facts to tasks: text, number, date, single select, multi select, people, or a formula. Put shared fields, such as Request type and Priority, in the organization's field library, so every project uses the same field and reports can count across projects.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Automations.** On 2026-09-21 Asana renamed rules to **automations** and moved them into a new builder. An automation has a trigger (a task is added, a field changes, a form is submitted), conditions that check fields, with an otherwise branch, and actions (set a field, assign a person, move the task to a section or to another project). Existing rules kept running, and the developer API still calls them rules.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Reporting.** Project dashboards come with Starter; portfolio dashboards and reporting across projects need Advanced or higher. A chart counts tasks by any field, so a well kept Request type field gives you the intake report almost for free.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**AI.** **AI Studio** adds AI steps to a workflow: on a trigger, such as a form submission, it follows plain-language instructions to sort and route a request, check that it is complete, or flag a likely duplicate. An admin has to turn it on, and it spends monthly credits that depend on the plan. **AI Teammates** are Asana's ready-made AI agents for larger pieces of work, with 5 included requests per user each month, up to a limit per account, and more for sale. Use a plain automation wherever a field can decide, and AI only where someone would otherwise read free text.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "An intake flow on paper, the kind ELLKAY's posting describes:",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "A form on an Intake project creates one task per request, with required custom fields: requester, team, request type, needed-by date and budget owner.",
      "An automation triggered by the form routes the task by Request type: it moves the task to that team's section and assigns the team's lead. If Priority is Urgent, it also notifies the person who runs triage.",
      "An AI Studio step reads the description, checks that it names the system, the deadline and how success is measured, and flags likely duplicates. It writes its finding into a Needs review field; a person confirms or corrects it.",
      "At the weekly triage, accepted tasks move to the delivery team's project, and a portfolio shows the status of every delivery project.",
      "Measure before and after: the days from request to first answer, and the share of requests that arrive complete."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Monday.com: boards, items, columns and automations",
     "p": "A **board** is a table of **items** (rows) in groups, with typed **columns**, such as status, person, date, timeline and numbers; an item can hold subitems. The **Connect Boards** column links items on different boards, and a **Mirror** column shows a field of the linked item. That is how one board of projects can show the status of the tasks on each team's own board.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "An automation is a recipe: when something happens, and only if a condition holds, then do something. You cannot change an automation's trigger once it exists, so duplicate it and edit the copy. Automations can act across boards, for example by creating an item on another board and connecting the two. **Dashboards** collect widgets, such as charts and counts, from several boards.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Plans cap automation actions each month: 250 on Standard and 25,000 on Pro as of December 2026, with a separate cap of the same size for integrations. Count the runs a design needs before you promise it on a small plan.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Airtable: a base with linked records, rollups, interfaces and sync",
     "p": "A **base** is one database. It holds **tables**; each row is a **record** and each column a **field** of one type. A **linked record** field connects one record to records in another table, and Airtable adds the matching field to the other table, so the link shows on both sides. A **lookup** field shows values from the linked records. A **rollup** field combines them into one result with a formula, such as `SUM(values)` or `COUNTALL(values)`, and can count only the linked records that meet a condition.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Airtable's own modeling guide gives two rules that settle most design questions. What grows should grow as records, not as fields, so a new month or a new stage is a new record. And when a combination carries its own numbers, such as spend per project per month, it becomes its own table. That second rule is the **join table** (a bridge table, in data modeling).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Automations** pair one trigger with one or more actions. Triggers include new records, records that come to match conditions, a form submission, a set time and an incoming webhook; actions include updating records, sending an email and running a script (not on the Free plan). Every time a trigger fires counts as a run, even when an action fails, and runs are capped each month per workspace: 100 on Free, 25,000 on Team, 100,000 on Business and 500,000 on Enterprise Scale.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Interfaces** are pages built on the base for one audience, such as a request form for program staff or a dashboard for finance, so people see what they need without editing the raw tables. **Sync** copies a shared view of one base, or data from another app, into a synced table in another base. It is one-way by default; two-way sync needs Business or Enterprise Scale. Sync is not on the Free plan, and a base can hold 10 synced tables on Team and 20 on Business.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Records per base are capped too: 1,000 on Free, 50,000 on Team and 125,000 on Business, counted across all the base's tables. A base that logs every gift or every tree may need a bigger plan, or a second base for old records.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Smartsheet: predecessors, baselines, workflows and reports",
     "p": "A **sheet** is a grid of rows with typed columns. Indent rows under a **parent row**, and the parent shows the earliest start, the latest end, the duration and the percent complete of its children; you cannot type over them. To schedule, turn on dependencies in the project settings. The sheet then needs start date, end date, duration and predecessors columns, and the end date follows from the start and the duration on the working-day calendar.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In the **Predecessors** column, type the row numbers of the rows that must come first, separated by commas. Finish to start is the default; you can also choose start to start, finish to finish or start to finish, and add a lag in working days, where a negative lag is a lead. The Gantt view can highlight the critical path.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **baseline** (Business or Enterprise plan; the help page also lists Pro, but the pricing table does not; set by the sheet's owner or an admin from the Baselines button in the Gantt view) adds three columns you cannot edit: Baseline Start, Baseline Finish and Variance, the gap between the actual end date and the baseline end date. A project sheet holds one baseline, while MS Project keeps up to 11.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Workflows** automate a sheet: a trigger (a date arrives, rows are added or changed), conditions, and actions such as an alert, an update or approval request, a changed cell, or rows moved or copied. A change made by a cross-sheet formula does not trigger a workflow that changes the sheet, such as moving or copying a row. **Reports** combine rows from many sheets, and an edit in a report changes the source sheet; on the Pro plan a report can draw on only one sheet. Dashboards show reports and charts.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Ownership: Blackstone and Vista Equity Partners completed their purchase of Smartsheet on 2025-01-22, for about 8.4 billion dollars, so it is a private company and no longer listed on the New York Stock Exchange.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: MS Project: enter tasks, durations and links",
     "p": "As of December 2026, \"MS Project\" in a posting usually means the Project desktop app or Microsoft Planner. Microsoft retired Project for the web in August 2025 and opened its plans in Planner, and retired Project Online on 2026-09-30, after it stopped selling it to new customers on 2025-10-01. The desktop app continues, and Microsoft's Planner FAQ says the Planner and Project Plan 3 license includes it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "**Switch to Auto Schedule first.** New tasks are manually scheduled by default, and Project does not move a manually scheduled task when its predecessor changes, so a longer duration would move nothing after it. Set Task Mode to Auto Schedule on the Task tab, for new tasks too.",
      "**Enter each task with a duration**, such as `5d`. A task with a duration of `0d` is a milestone.",
      "**Indent** the tasks of each phase or team under a summary task. A summary task's start, finish and duration come from its subtasks, so you never type them.",
      "**Type the links in the Predecessors column**: the predecessor's task ID, the link type (FS, SS, FF or SF) and the lag, such as `3FS+2d`, which starts the task 2 days after task 3 finishes. An ID alone, such as `3`, means finish to start with no lag. Separate several predecessors with commas.",
      "**A lead is a negative lag**, in days or as a percentage: `3FS-50%` lets the task start when task 3 is half done.",
      "**Read the result**: find the critical path and the slack with the view in Primavera P6 schedules, which also sets the baseline and the status date."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: one program, two teams: the same tasks in MS Project and in Jira (made up, checked in python3)",
     "p": "A made-up customer portal. The Platform team designs an API, builds it and has it reviewed for security. The Web team designs the screens, builds them on test data, connects them to the real API and tests the whole thing end to end. Durations are in working days. Two dependencies cross the teams: the API build must finish before the screens can be connected, and the security review must finish before the end to end test.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "ID",
       "Task Name",
       "Duration",
       "Predecessors"
      ],
      "rows": [
       [
        "1",
        "Platform team (summary task)",
        "18d",
        ""
       ],
       [
        "2",
        "Design the API",
        "5d",
        ""
       ],
       [
        "3",
        "Build the API",
        "10d",
        "2"
       ],
       [
        "4",
        "Security review of the API",
        "3d",
        "3"
       ],
       [
        "5",
        "Web team (summary task)",
        "22d",
        ""
       ],
       [
        "6",
        "Design the screens",
        "4d",
        ""
       ],
       [
        "7",
        "Build the screens on test data",
        "8d",
        "6"
       ],
       [
        "8",
        "Connect the screens to the API",
        "4d",
        "7,3"
       ],
       [
        "9",
        "Test end to end",
        "3d",
        "8,4"
       ],
       [
        "10",
        "Launch",
        "0d",
        "9"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "The same program in Jira\n\nSpace PLAT (Platform team)          Space WEB (Web team)\nPLAT-1  Epic: API for the portal    WEB-1  Epic: Portal screens\nPLAT-2  Design the API              WEB-2  Design the screens\nPLAT-3  Build the API               WEB-3  Build the screens on test data\nPLAT-4  Security review of the API  WEB-4  Connect the screens to the API\n                                    WEB-5  Test end to end\n\nLinks across the spaces:  PLAT-3 blocks WEB-4,  PLAT-4 blocks WEB-5\n\nSaved filter \"Portal program, open work\", shown on a dashboard:\nproject in (PLAT, WEB) AND statusCategory != Done ORDER BY duedate ASC",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The critical path is Design the API, Build the API, Connect the screens to the API, Test end to end and Launch: 5 + 10 + 4 + 3 = 22 days. The link from Build the API to Connect the screens is on it, so the Web team's connect date depends on the Platform team's build, and that is the dependency to watch in every status meeting.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The screens have 3 days of float (slack, in MS Project's words) and the security review has 1. If the API build grows from 10 to 13 days, launch moves from day 22 to day 25. If the screens take 11 days instead of 8, launch stays on day 22, but now both chains into Connect the screens are critical, and the next slip on either moves launch.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In Jira the same facts live in the links. On Premium, a plan shows both epics on one timeline with the dependencies between them; on any plan, the saved filter feeds a dashboard, and each blocks link tells a team what it waits for. Smartsheet takes the same Predecessors column, with row numbers instead of task IDs; with the rows in the same order, the numbers match.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: an Airtable base for grants and tree planting (made up)",
     "p": "A made-up nonprofit funds tree planting through agreements with funders. One agreement can pay for several projects, and one project can draw on several agreements, so the number of trees and the money belong to each pair of agreement and project.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Table",
       "One record is",
       "Links",
       "Rollups, lookups and formulas"
      ],
      "rows": [
       [
        "Agreements",
        "One signed agreement with a funder",
        "Allocations (many), Deliverables (many)",
        "Total trees: rollup `SUM(values)` of Trees in Allocations. Open deliverables: rollup `COUNTALL(values)` of Deliverables, counting only those not done"
       ],
       [
        "Projects",
        "One planting project in one place and season",
        "Allocations (many)",
        "Trees planned: rollup `SUM(values)` of Trees in Allocations. Agreements: lookup of the agreement names through Allocations"
       ],
       [
        "Allocations",
        "One agreement's share of one project: the join table",
        "One agreement, one project",
        "Trees and Amount are typed here. Funder: lookup from the agreement"
       ],
       [
        "Deliverables",
        "One report or other deliverable owed to a funder",
        "One agreement",
        "Days left: a formula on the due date"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The numbers live on the Allocations records and roll up both ways, so one change updates the agreement and the project at once. A new reporting period is a new Deliverables record, not a new field. A request for a new view gets an interface page for that audience, not a change to the tables. If the finance or donor system needs these numbers, connect it with an integration tool, and read Connect two systems for what happens when a step fails.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Tracking a dependency between teams in a comment or a chat message instead of a blocks link, so no filter, plan or dashboard can see it.",
      "Merging two teams into one Jira space to get one board, which breaks each team's workflow. Join the spaces with a filter or a plan instead.",
      "Leaving \"relates to\" links counted as dependencies in Jira Plans, so the plan shows waits that do not exist.",
      "Linking tasks in MS Project while they are still manually scheduled, then trusting dates that stay put when a predecessor slips.",
      "Linking summary tasks instead of the work under them, which hides which piece of work really drives the date (common scheduling advice, not a Microsoft rule).",
      "Showing a vendor's delivery time as a lag instead of its own task; Scope, schedule and critical path explains why.",
      "Adding a field for every month or stage in Airtable instead of records in a linked table.",
      "Using an AI step where a plain automation can decide, which spends credits and adds output that someone has to check.",
      "Expecting a Smartsheet workflow to move, copy or lock a row when a cross-sheet formula changes a cell. It does not."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**How do you track a dependency between two teams in Jira?** A blocks link from the item that must finish first to the item that waits; it shows on both items. For one view across spaces, a saved filter on a dashboard, or a plan in Jira Plans on Premium."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Tools in the posting that you have not used:** how to answer about a tool you have not used, and Jira work items, workflows and JQL",
      "**Primavera P6 schedules:** MS Project's critical path view, slack, baselines and status date",
      "**Scope, schedule and critical path:** link types, lags and leads, and finding the critical path by hand",
      "**Agile basics and writing a user story:** Jira's levels, epics and Kanban",
      "**Connect two systems:** no-code automation with Zapier, Make and n8n, and what to do when a step fails",
      "**Stakeholders, priorities and status reports:** the intake and scoring process that these tools hold"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What five things does every work tracking tool store, under different names?",
     "a": "Items, fields, views, automations and reports. Learn a new tool by finding those five, then how it links items and adds numbers up across a link."
    },
    {
     "q": "Why is a Jira space's own timeline not enough for a program across teams?",
     "a": "It shows only Blocks links, and only between items of that one space. A program needs a saved filter on a dashboard, or a plan in Jira Plans."
    },
    {
     "q": "Where do you record decisions in Confluence so they are not reopened?",
     "a": "On a Confluence decision page: driver, approver, contributors, people to inform, options and outcome. The Decision report macro lists decisions by label: a decision log without a second document."
    }
   ],
   "sources": [
    {
     "title": "Atlassian Support: What are plans in Jira Premium?, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-roadmaps/",
     "why": "Plans only on Premium and Enterprise; work from boards, spaces and filters; levels above epic; dependencies; capacity; changes kept in the plan until saved"
    },
    {
     "title": "Atlassian Support: Limits on plan size, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-software-cloud/docs/limits-on-plan-size-in-advanced-roadmaps/",
     "why": "Up to 10,000 work items and 200 spaces per plan"
    },
    {
     "title": "Atlassian Support: Configure dependencies in Jira for your plan, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-software-cloud/docs/configure-dependencies-in-jira-for-advanced-roadmaps/",
     "why": "By default every link type counts as a blocks dependency; an admin picks the types, for all plans"
    },
    {
     "title": "Atlassian Support: Create or remove dependencies on your timeline, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-software-cloud/docs/create-or-remove-dependencies-on-your-timeline/",
     "why": "A space's timeline shows only Blocks links, between items of one space"
    },
    {
     "title": "Atlassian Support: Use dashboard gadgets, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-cloud-administration/docs/use-dashboard-gadgets/",
     "why": "Filter Results and Two Dimensional Filter Statistics gadgets built on filters (read as a search summary; the page did not render)"
    },
    {
     "title": "Atlassian blog: Work, your way (2024-11-13), read 2026-12-23",
     "url": "https://www.atlassian.com/blog/jira/work-your-way",
     "why": "Issues renamed to work items in Jira Cloud"
    },
    {
     "title": "Atlassian Cloud changes, Nov 3 to Nov 10, 2025, read 2026-12-23",
     "url": "https://confluence.atlassian.com/cloud/blog/2025/11/atlassian-cloud-changes-nov-3-to-nov-10-2025",
     "why": "Work as the collective term, and plan updates; the projects to spaces rollout dates were read in search summaries of Atlassian's announcement"
    },
    {
     "title": "Atlassian Community: Jira Work Management is now part of Jira, read 2026-12-23",
     "url": "https://community.atlassian.com/forums/discussion/2683620/jira-work-management-is-now-part-of-jira",
     "why": "Atlassian's announcement (2024-05-01) that Jira Work Management merged into Jira"
    },
    {
     "title": "Atlassian blog: Ascend to the cloud (2025-09-08), read 2026-12-23",
     "url": "https://www.atlassian.com/blog/company-news/atlassian-ascend",
     "why": "Data Center end of sale for new customers 2026-03-30, last purchases 2028-03-30, end of life 2029-03-28"
    },
    {
     "title": "Atlassian: Rovo in Jira, read 2026-12-23",
     "url": "https://www.atlassian.com/software/jira/ai",
     "why": "Rovo on Standard, Premium and Enterprise; full features on Premium and Enterprise; breaking work down and drafting updates"
    },
    {
     "title": "Atlassian: Confluence decision template, read 2026-12-23",
     "url": "https://www.atlassian.com/software/confluence/templates/decision",
     "why": "DACI roles, options with pros and cons, outcome"
    },
    {
     "title": "Atlassian Support: Insert the decision report macro, read 2026-12-23",
     "url": "https://support.atlassian.com/confluence-cloud/docs/insert-the-decision-report-macro/",
     "why": "Lists decisions from pages in one or more spaces, filtered by label"
    },
    {
     "title": "Atlassian Support: Insert the Jira work items macro, read 2026-12-23",
     "url": "https://support.atlassian.com/confluence-cloud/docs/insert-the-jira-issues-macro/",
     "why": "A live list or count from a JQL search on a Confluence page, typed as /jira"
    },
    {
     "title": "Asana Forum, product announcement: Rules are now Automations (2026-09-21), read 2026-12-23",
     "url": "https://forum.asana.com/t/rules-are-now-automations-meet-the-new-automation-builder/1155613",
     "why": "The rename, the new builder, existing rules kept running"
    },
    {
     "title": "Asana developers: Rules, read 2026-12-23",
     "url": "https://developers.asana.com/reference/rules",
     "why": "Rules are now called automations; the API keeps the rules name"
    },
    {
     "title": "Asana pricing, read 2026-12-23",
     "url": "https://asana.com/pricing",
     "why": "Which plan has custom fields, portfolios, dashboards, AI Studio and AI Teammates"
    },
    {
     "title": "Asana: Custom fields, read 2026-12-23",
     "url": "https://asana.com/features/project-management/custom-fields",
     "why": "Field types, the organization library, Starter and up"
    },
    {
     "title": "Asana: Portfolios, read 2026-12-23",
     "url": "https://asana.com/features/goals-reporting/portfolios",
     "why": "Portfolios of projects and of portfolios, status and progress; Advanced and up"
    },
    {
     "title": "Asana: Reporting dashboards, read 2026-12-23",
     "url": "https://asana.com/features/goals-reporting/reporting-dashboards",
     "why": "Project dashboards on Starter; portfolio dashboards and universal reporting on Advanced"
    },
    {
     "title": "Asana: AI Studio, read 2026-12-23",
     "url": "https://asana.com/product/ai/ai-studio",
     "why": "AI steps on a trigger for intake, routing, completeness and duplicates; admin control; AI Teammates"
    },
    {
     "title": "monday.com Support: Get started with monday automations, read 2026-12-23",
     "url": "https://support.monday.com/hc/en-us/articles/360001222900-Get-started-with-monday-automations",
     "why": "When, only if, then; a trigger cannot be changed; automations across boards (read as a search summary)"
    },
    {
     "title": "monday.com Support: The Connect Boards column, read 2026-12-23",
     "url": "https://support.monday.com/hc/en-us/articles/360000635139-The-Connect-Boards-Column",
     "why": "Links items across boards (read as a search summary)"
    },
    {
     "title": "monday.com Support: The Mirror column, read 2026-12-23",
     "url": "https://support.monday.com/hc/en-us/articles/360001733859-The-Mirror-Column",
     "why": "Shows a linked item's column values (read as a search summary)"
    },
    {
     "title": "monday.com pricing, read 2026-12-23",
     "url": "https://monday.com/pricing",
     "why": "Automation actions per month by plan"
    },
    {
     "title": "Airtable Support: Airtable plans, read 2026-12-23",
     "url": "https://support.airtable.com/articles/2277136852-airtable-plans-overview",
     "why": "Records per base and automation runs by plan"
    },
    {
     "title": "Airtable Support: Getting started with automations, read 2026-12-23",
     "url": "https://support.airtable.com/articles/3669392397-getting-started-with-airtable-automations",
     "why": "Triggers, actions, how runs are counted, limits"
    },
    {
     "title": "Airtable Support: Linking records, read 2026-12-23",
     "url": "https://support.airtable.com/articles/3370222027-linking-records-in-airtable",
     "why": "Link fields show on both tables; lookups"
    },
    {
     "title": "Airtable Support: Rollup field overview, read 2026-12-23",
     "url": "https://support.airtable.com/articles/7497685062-rollup-field-overview",
     "why": "Rollup formulas and conditions"
    },
    {
     "title": "Airtable Support: Choosing how to model your data, read 2026-12-23",
     "url": "https://support.airtable.com/articles/6341452677-choosing-how-to-model-your-data-in-airtable",
     "why": "Growth as records; a combination with its own numbers becomes a table; interfaces per audience"
    },
    {
     "title": "Airtable Support: Getting started with Airtable sync, read 2026-12-23",
     "url": "https://support.airtable.com/articles/2849803278-getting-started-with-airtable-sync",
     "why": "One-way by default, two-way on Business, synced tables per base, not on Free"
    },
    {
     "title": "Smartsheet Help: Activate dependencies in Gantt view, read 2026-12-23",
     "url": "https://help.smartsheet.com/articles/765727-enabling-dependencies-using-predecessors",
     "why": "Required columns, predecessors by row number, link types, lag in working days, parent rows, critical path"
    },
    {
     "title": "Smartsheet Help: Set baselines on a sheet, read 2026-12-23",
     "url": "https://help.smartsheet.com/articles/2482093-baselines",
     "why": "Plans, who can set it, the three columns, one baseline per project sheet"
    },
    {
     "title": "Smartsheet Help: Automate processes with workflows, read 2026-12-23",
     "url": "https://help.smartsheet.com/articles/2479061-automate-processes-end-to-end-with-visual-workflows",
     "why": "Trigger, condition and action blocks; cross-sheet formula changes do not trigger actions that change the sheet"
    },
    {
     "title": "Smartsheet Help: Report on data from multiple sheets, read 2026-12-23",
     "url": "https://help.smartsheet.com/articles/2482077-report-on-data-from-multiple-sheets",
     "why": "Reports across sheets edit the source; Pro allows one source sheet"
    },
    {
     "title": "Vista Equity Partners: Blackstone and Vista complete acquisition of Smartsheet (2025-01-22), read 2026-12-23",
     "url": "https://www.vistaequitypartners.com/news/blackstone-and-vista-equity-partners-complete-acquisition-of-smartsheet/",
     "why": "Smartsheet taken private, about 8.4 billion dollars, no longer on the NYSE"
    },
    {
     "title": "Microsoft Support: Predecessors task field, read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/project/predecessors-task-field",
     "why": "ID, link type and lag, such as 14FS+3d; an ID alone is finish to start; negative numbers are leads"
    },
    {
     "title": "Microsoft Support: Add lead or lag time to a task, read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/project/add-lead-or-lag-time-to-a-task",
     "why": "Lag and lead in days or as a percentage"
    },
    {
     "title": "Microsoft Support: Task Mode task field, read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/project/task-mode-task-field",
     "why": "New tasks are manually scheduled by default, and how to switch the mode"
    },
    {
     "title": "Microsoft Support: How Project schedules tasks behind the scenes, read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/project/how-project-schedules-tasks-behind-the-scenes",
     "why": "Summary task dates come from subtasks; what manual tasks ignore"
    },
    {
     "title": "Microsoft Lifecycle: Project Online, read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/lifecycle/products/project-online",
     "why": "Retirement on 2026-09-30"
    },
    {
     "title": "Microsoft Planner blog: Project Online is retiring (2025-09-05), read 2026-12-23",
     "url": "https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558",
     "why": "End of sale 2025-10-01; Project desktop and Project Server Subscription Edition not affected"
    },
    {
     "title": "Microsoft Planner blog: Retiring Project for the web (2025-05-02), read 2026-12-23",
     "url": "https://techcommunity.microsoft.com/blog/plannerblog/transitioning-to-microsoft-planner-and-retiring-microsoft-project-for-the-web/4410149",
     "why": "Project for the web retired in August 2025; its plans open in Planner"
    },
    {
     "title": "Microsoft Support: Frequently asked questions about Microsoft Planner, read 2026-12-23",
     "url": "https://support.microsoft.com/en-US/Planner/frequently-asked-questions-about-microsoft-planner",
     "why": "Project Online retired on 2026-09-30; the Planner and Project Plan 3 license includes Project desktop"
    },
    {
     "title": "Alarm.com: Program Manager, Corporate IT (posting), read 2026-12-23 (saved copy)",
     "url": "https://job-boards.greenhouse.io/alarmcom/jobs/8967031002",
     "why": "Requires Jira and Confluence"
    },
    {
     "title": "Tevora: Project Manager (posting), read 2026-12-23 (saved copy)",
     "url": "https://jobs.lever.co/tevora/da5652da-afe8-4e3e-8a96-690a31dfe134",
     "why": "Asks for MS Project"
    },
    {
     "title": "ELLKAY: EPMO AI Business Analyst (posting), read 2026-12-23 (saved copy)",
     "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=5154a6eb-14d1-4663-b31c-c91a4fc4a51a&ccId=19000101_000001&lang=en_US&jobId=9201884565329_123",
     "why": "Advanced Asana with rules, custom fields, portfolios, reporting, AI Studio and AI Teammates; intake automation with exceptions reviewed"
    },
    {
     "title": "American Forests: Data Systems Administrator (posting), read 2026-12-23 (saved copy)",
     "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45",
     "why": "Airtable base design, linked records, formulas, views, interfaces and automations"
    },
    {
     "title": "Cordance: Onboarding Specialist (posting), read 2026-12-23 (saved copy)",
     "url": "https://job-boards.greenhouse.io/cordance/jobs/5513675008",
     "why": "Names Asana, Jira and Monday.com"
    },
    {
     "title": "Smartsheet Help: Create cross-sheet references, read 2026-12-23",
     "url": "https://help.smartsheet.com/articles/2482644-create-cross-sheet-references",
     "why": "Cross-sheet formulas do not trigger actions that change the sheet"
    }
   ]
  },
  {
   "id": "gdb-intake",
   "title": "Prioritization and intake: RICE scoring and one front door for a shared team",
   "roles": [
    "pm",
    "analyst",
    "data-ai"
   ],
   "imp": {
    "pm": "more",
    "analyst": "more",
    "data-ai": "less"
   },
   "topics": [
    "intake"
   ],
   "order": 84,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to score requests with RICE, how it compares with WSJF and MoSCoW, and how to run intake for a pooled team of specialists: one form, a fixed triage day, a capacity budget, a first-answer promise and the measures that show it works.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How do you prioritize and take in requests for a team that many other teams share?",
     "p": "Every request comes through one front door, a short form, and I triage on a fixed day each week. I score them with RICE, reach times impact times confidence divided by effort, to start the discussion, not to end it. I split the team's time between planned work, accepted requests and a slice for urgent surprises. When the answer is no, I say \"not now\" with the date we will look again.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "RICE comes from Intercom (2018): reach is people or events per period, impact runs from 3 (massive) to 0.25 (minimal), confidence is 100%, 80% or 50%, and effort is person-months; the score is reach times impact times confidence, divided by effort.",
      "WSJF divides cost of delay by job size, so it puts small urgent work first; RICE rewards wide reach for little effort and has no term for deadlines; MoSCoW sorts the scope of one release. Pick the method by the question in front of you.",
      "For a shared team of specialists, run one form, one weekly triage with the person who owns the priorities, and a capacity budget split between planned work, accepted requests and urgent surprises.",
      "Promise a first answer, not a finish date: for example, a triage answer within 5 working days and the same day for urgent work (made-up targets). Then track time to first answer, cycle time, the age of open items and the share of planned work.",
      "Say no with a reason and a date. When two teams clash, bring both cases and a suggested order to the person who owns the priorities, then confirm the decision in writing."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Program manager: Quest Analytics' product operations manager posting (applied 2026-12-23) asks you to run product planning, portfolio reviews and prioritization discussions, and its card expects the hiring manager round to ask how you would run quarterly planning with a scoring method, and the panel to ask what you do when two product managers both say their project comes first. Vultr's technical program manager posting for data center architecture (applied 2026-12-18) asks you to own the intake of design requests, keep a prioritized design queue and assign a shared pool of architects by capacity and specialty, and its card expects the hiring manager and peer rounds to test it. Analyst: ELLKAY's EPMO AI business analyst posting (applied 2026-12-22) asks you to automate project intake and keep a prioritized backlog of automation ideas, and its card expects the hiring manager round to ask about it. Data and AI: American Forests' data systems administrator posting (applied 2026-12-22) asks you to answer requests for new fields, views and reports, but no round is known to test intake itself, so Less.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Two teams both say their request is urgent, and they need the same architect next week. What do you do?** Ask each what breaks if it waits two weeks. Take both cases, with my suggested order, to the person who owns the priorities, and confirm the decision in writing.",
      "**How does RICE differ from WSJF?** RICE: how much good each month of effort buys, counting people reached. WSJF: what waiting costs per unit of size, so deadlines raise it; use it when timing matters most.",
      "**What goes on the intake form?** The requester and their decider, the problem and the decision it supports, the needed-by date and why, how many people or sites it affects, the specialty. Few fields, all required.",
      "**How much time do you keep back for urgent work?** As much as last quarter's actuals show, reviewed quarterly. Google's SRE book aims to keep operational work under 50% of each engineer's time and puts one person on ticket duty.",
      "**How do you know intake is working?** Time to first answer, cycle time once work starts, the age of open requests, how much work skips the form, and the share of hours on planned work."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"I'd do whatever is due soonest.\" A date without a reason is not urgency. Ask what happens if it waits.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"The RICE score decides.\" The inputs are guesses. Dependencies, deadlines and must-do work can go first, with the reason written down.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Everything goes through the queue, no exceptions.\" Outages and legal deadlines need a fast lane. Keep a slice of time for them, or the process breaks the first time one arrives.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Saying no without a date. People go around a queue they think is a black hole; \"not before the March planning, and here is why\" keeps them in it.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "**Prioritization** is choosing the order of work when more is asked than the people can do. **Intake** is the path a request takes from the moment someone asks to the moment it is scheduled, declined or done. For a team of specialists that many teams share, such as data center architects or analysts, intake decides who gets the scarce people first, so it is where most of the conflict starts.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Cost of delay, WSJF with a worked example, and the answer when every manager says theirs is urgent are in \"Pushing back: urgent requests, conflicting dashboards, and Excel habits\". MoSCoW and Kanban are in \"Agile basics and writing a user story\", and scoring AI ideas is in AI at work: use cases, value and rules. This part adds RICE and the mechanics of one front door for a shared team; building that front door in Asana or Jira is in Work tracking tools by name: Jira, Asana, Airtable, Smartsheet, MS Project.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Vultr's posting asks its program manager to own the intake of design requests, turn them into a prioritized design queue, and assign a pooled team of architects by capacity and specialty, and it asks for experience doing that for a shared team with limited time. Quest Analytics asks its product operations manager to run planning, portfolio reviews and prioritization discussions. ELLKAY wants project intake automated and a prioritized backlog of automation ideas kept up. American Forests' data administrator answers requests for new fields, views and reports.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The rounds test judgment more than formulas. Expect to be asked how you prioritize, what you do when two teams both say they come first, and how you would set up intake so that requests arrive complete. A good answer names a method, who decides, how you say no, and what you measure.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: RICE, step by step",
     "ol": [
      "**Reach**: how many people or events the idea touches in one fixed period, such as users per quarter. Use the same period for every idea, and real numbers from your data where you can.",
      "**Impact**: how much it helps each one, on Intercom's scale: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal.",
      "**Confidence**: how sure you are of the other numbers: 100% high, 80% medium, 50% low. Below 50%, Intercom calls the idea a moonshot, so test it with research or a small trial before you score it high.",
      "**Effort**: the total person-months of everyone who works on it, such as product, design and engineering. Use whole numbers, or 0.5 for anything well under a month.",
      "**Score**: `reach * impact * confidence / effort`, the total impact per month of work. Sort by score, then check dependencies, deadlines and must-do work, and write down every reason to break the order. Intercom's own article says a lower score can go first."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: RICE, WSJF and MoSCoW compared",
     "table": {
      "head": [
       "Method",
       "What it computes or sorts",
       "Good for",
       "Watch out for"
      ],
      "rows": [
       [
        "RICE (Intercom)",
        "Reach x impact x confidence, divided by effort",
        "Many product ideas that compete for one team; it makes reach and doubt visible",
        "It has no term for deadlines, and it favors broad features over a fix that one large customer needs"
       ],
       [
        "WSJF (SAFe)",
        "Cost of delay divided by job size; SAFe builds cost of delay from user and business value, time criticality, and risk reduction or opportunity enablement",
        "A backlog where timing matters: a deadline, a lost sale, a growing risk",
        "Relative scores are easy to game, and SAFe updates priorities continuously, so rescore as facts change"
       ],
       [
        "MoSCoW",
        "Sorts scope into Must, Should and Could have, and Won't have this time",
        "Fixing the scope of one release with a fixed date",
        "Everything turns into a Must, and it does not order requests from many teams"
       ],
       [
        "Cost of delay in money (CD3)",
        "Money lost per week of waiting, divided by weeks of work",
        "Cases where you can put a trusted money figure on waiting",
        "It needs numbers that people believe; the worked example is in \"Pushing back: urgent requests, conflicting dashboards, and Excel habits\""
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In an interview, pick by the question. \"Which ideas give the most for the effort?\" is RICE. \"What do we lose by waiting?\" is WSJF or cost of delay. \"What must be in this release?\" is MoSCoW. Teams often mix them (common practice, not a rule): MoSCoW for the release, and a score to order the Shoulds and Coulds.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: running intake for a shared team of specialists",
     "p": "These practices are common advice from program and service management, not a standard. Where a primary source backs one, it is named.",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "**One front door.** One form, or one Jira or Asana intake project, instead of email and chat. Ask who requests and who decides on their side, the problem and the decision it supports, the needed-by date and what happens if it is late, how many sites, customers or people it affects, a rough size, the specialty it needs (for example electrical, mechanical or network design), and links. Make those fields required, so each request arrives complete.",
      "**Triage on a fixed day.** A short weekly meeting, such as 30 minutes every Tuesday, with the person who owns the priorities and the lead specialist. Each new request leaves with one outcome: accepted with a start window, needs more information, declined with a reason, or urgent and started now.",
      "**A capacity budget.** Split the team's hours between planned project work, accepted requests and a slice held back for urgent surprises. Set the split from last quarter's actuals and review it every quarter. Google's SRE book does the same with its own numbers: it aims to keep operational work under 50% of each engineer's time, and it puts one person on ticket duty at a time so the rest can focus on projects.",
      "**Assign by specialty.** Keep a simple grid of specialists against weeks. A request that needs the electrical architect waits for that person's free week, so name the bottleneck specialty in triage, and plan cross-training where one person holds up many requests.",
      "**A first-answer promise.** Promise when the requester hears back, not when the work ends: for example, a triage answer within 5 working days, and the same day for urgent work (made-up targets). Jira Service Management can time such a goal with an SLA that starts, pauses and stops on conditions you set. The Kanban Guide's service level expectation is a different promise: a forecast, from past cycle times, of how long an item takes from start to finish.",
      "**Say \"not now\" with a date.** \"Not this quarter. We will look at it again in planning on 2027-03-15, and a signed customer would change the answer.\" The requester can plan around a date and a reason.",
      "**A backlog that everyone can see.** One list with the order and the reasons, such as a Jira filter or an Asana project, so nobody needs a side deal to learn where they stand. Don't let specialists quietly take requests on the side: Google's SRE book warns that this hides the real load."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: measures that show whether intake works",
     "table": {
      "head": [
       "Measure",
       "What it shows",
       "Where to get it"
      ],
      "rows": [
       [
        "Time to first answer",
        "Whether the front door keeps its promise",
        "An SLA in Jira Service Management, or the time from creation to the first change of status"
       ],
       [
        "Cycle time",
        "How long work takes once someone starts it",
        "Jira's Control Chart report (company-managed spaces), or the start and done dates"
       ],
       [
        "Lead time",
        "What the requester feels, from asking to done",
        "The created date and the done date"
       ],
       [
        "Age of open items",
        "What is stuck now; the Kanban Guide calls it work item age",
        "A filter of open items, sorted by start date"
       ],
       [
        "Share of planned work",
        "Whether urgent work is eating the plan",
        "Hours or items tagged planned, request or urgent"
       ],
       [
        "Work outside the front door",
        "Whether people trust the process",
        "Items logged after they started, or found later"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Cycle time counts only finished items, so it cannot show what is stuck today; that is why the age of open items sits next to it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: scoring five requests with RICE (made up, checked in python3)",
     "p": "A made-up health data software company. Reach is users per quarter, and effort is person-months.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Request",
       "Reach x impact x confidence / effort",
       "Score",
       "Rank"
      ],
      "rows": [
       [
        "Fix duplicate provider matches",
        "1,200 x 1 x 100% / 2",
        "600",
        "1"
       ],
       [
        "Mobile app redesign",
        "5,000 x 1 x 50% / 12",
        "208",
        "2"
       ],
       [
        "Bulk upload of provider records",
        "400 x 2 x 80% / 4",
        "160",
        "3"
       ],
       [
        "Single sign-on for one large customer",
        "50 x 3 x 100% / 1",
        "150",
        "4"
       ],
       [
        "New analytics dashboard",
        "3,000 x 0.5 x 50% / 6",
        "125",
        "5"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The score is where the talk starts. Single sign-on ranks fourth because it reaches only 50 users, but it is in the contract of a large customer whose renewal comes in March: the kind of must-do work that Intercom's article says may go ahead of higher scores. Schedule it by the date, and write down why.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The redesign ranks second on a 50% guess. Before you commit 12 person-months, spend a week or two to raise or lower that confidence: at 80% it would score 333 and stay second, well ahead of the rest; at 25% it would score 104 and drop to last.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a week of the capacity budget (made up)",
     "p": "Five architects with 40 hours each give 200 hours a week. The budget: 60% for planned design work (120 hours), 25% for accepted requests (50 hours) and 15% held back for urgent work (30 hours).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "This week, two urgent site problems took 45 hours, 15 more than the slice. The 15 hours come out of requests, which drop from 50 to 35 hours. The accepted requests were two jobs of 30 and 20 hours, so the 30-hour job stays and the 20-hour job moves to next week. Planned work keeps its 120 hours, because that is what the business committed to.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Tell the requester of the 20-hour job on the same day, with the new date and the reason. If urgent work runs over its slice three weeks in a row, the slice is wrong: raise it at the next review, and look for the cause of the urgent work.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Taking requests by chat and email as well as the form, so the list never shows the real load.",
      "Scoring once and never again. Reach, effort and confidence change, so rescore at each planning cycle.",
      "Hiding behind the score instead of deciding: the person who owns the priorities still has to choose.",
      "Keeping no slice for urgent work, so the first outage wrecks the plan and people stop trusting it.",
      "Promising finish dates at intake, before anyone has sized the work.",
      "Mixing units in RICE: users per month for one idea and per quarter for another, or effort in weeks for one and in months for another.",
      "Treating the loudest or most senior requester as the most urgent.",
      "Setting the order yourself; the person who owns the priorities decides, and you bring the options, the scores and the trade-offs."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**Why not just follow the RICE score?** Its inputs are estimates, and it ignores deadlines, dependencies and work the business must do anyway. Intercom says a lower score can go first for such reasons. I use it to make the trade-offs visible; the owner of the priorities decides.",
      "**A director skips the form and asks an engineer directly. What do you do?** I don't block the director. I log the request myself, triage it the same day if it is urgent, and show the director what it pushes back, so the cost of skipping the line is visible."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Pushing back: urgent requests, conflicting dashboards, and Excel habits:** cost of delay, WSJF with a worked example, and the answer when every manager says theirs is urgent",
      "**Agile basics and writing a user story:** MoSCoW, Kanban and the backlog",
      "**AI at work: use cases, value and rules:** an intake form and scoring for AI use cases",
      "**Work tracking tools by name: Jira, Asana, Airtable, Smartsheet, MS Project:** building the front door in Asana, Jira or Airtable",
      "**Scope, schedule and critical path:** resource leveling when one specialist is booked twice",
      "**Stories: mistakes, conflict, bad news:** a true story about saying no, or about two teams in conflict"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What are RICE's four inputs, and the scales Intercom gives impact and confidence?",
     "a": "Reach per period, impact from 3 (massive) to 0.25 (minimal), confidence 100%, 80% or 50%, and effort in person-months."
    },
    {
     "q": "What outcomes can a new request leave the weekly triage with?",
     "a": "Accepted with a start window, needs more information, declined with a reason, or urgent and started now."
    },
    {
     "q": "In a capacity budget, urgent work overruns its slice by 15 hours. Which work gives up the hours, and why?",
     "a": "Accepted requests, not planned work, because planned work is what the business committed to. The requester whose job moves hears the new date and the reason that day."
    }
   ],
   "sources": [
    {
     "title": "Intercom: RICE, simple prioritization for product managers (2018-01-05), read 2026-12-23",
     "url": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
     "why": "The four factors, the impact and confidence scales, effort in person-months, the formula, and that a lower score may go first"
    },
    {
     "title": "Scaled Agile Framework: WSJF, read 2026-12-23",
     "url": "https://framework.scaledagile.com/wsjf",
     "why": "Cost of delay divided by job duration; the parts of cost of delay; continuous reprioritization (public summary; the full article needs a login)"
    },
    {
     "title": "The Kanban Guide (May 2025), read 2026-12-23",
     "url": "https://kanbanguides.org/english/",
     "why": "Work item age, cycle time, and the service level expectation as a forecast from past cycle times"
    },
    {
     "title": "Google, Site Reliability Engineering, chapter: Dealing with Interrupts, read 2026-12-23",
     "url": "https://sre.google/sre-book/dealing-with-interrupts/",
     "why": "One person on ticket duty so others can focus; quietly working the queue hides the load; the cost of switching tasks"
    },
    {
     "title": "Google, Site Reliability Engineering, chapter: Eliminating Toil, read 2026-12-23",
     "url": "https://sre.google/sre-book/eliminating-toil/",
     "why": "The goal of keeping operational work below 50% of each engineer's time"
    },
    {
     "title": "Atlassian Support: Create service level agreements (SLAs), read 2026-12-23",
     "url": "https://support.atlassian.com/jira-service-management-cloud/docs/create-service-level-agreements-slas/",
     "why": "SLA goals with start, pause and stop conditions and working-hours calendars (read as a search summary; the page did not render)"
    },
    {
     "title": "Atlassian Support: View and understand the control chart, read 2026-12-23",
     "url": "https://support.atlassian.com/jira-software-cloud/docs/view-and-understand-the-control-chart/",
     "why": "Cycle time and lead time as Jira measures them; company-managed spaces only"
    },
    {
     "title": "Vultr: Technical Program Manager, Data Center Architecture (posting), read 2026-12-23 (saved copy)",
     "url": "https://jobs.ashbyhq.com/Vultr/d1b05cb1-b44e-4995-baa5-347a2f236ba5",
     "why": "Intake of design requests, a prioritized queue, a pooled team of architects assigned by capacity and specialty"
    },
    {
     "title": "Quest Analytics: Product Operations Manager (posting), read 2026-12-23 (saved copy)",
     "url": "https://jobs.lever.co/questanalytics/2e79439f-d92b-4977-aaad-76c1844df445",
     "why": "Product planning, portfolio reviews and prioritization discussions"
    },
    {
     "title": "ELLKAY: EPMO AI Business Analyst (posting), read 2026-12-23 (saved copy)",
     "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=5154a6eb-14d1-4663-b31c-c91a4fc4a51a&ccId=19000101_000001&lang=en_US&jobId=9201884565329_123",
     "why": "Automating project intake; a prioritized backlog of automation ideas"
    },
    {
     "title": "American Forests: Data Systems Administrator (posting), read 2026-12-23 (saved copy)",
     "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45",
     "why": "Answering requests for new fields, views and reports"
    }
   ]
  },
  {
   "id": "gdb-crm",
   "title": "Salesforce as an admin: objects, stage rules, access, reports and Flow",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 85,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How you would set up or fix a Salesforce org for a sales team, and the product names to use in December 2026.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you set up Salesforce for a sales team as its admin?",
     "p": "I start from the sales process, not the tool: the stages a deal passes and what must be true to leave each one. In Salesforce that becomes standard objects (Lead, Account, Contact, Opportunity), record types where teams sell differently, validation rules for each stage's required fields, and permission sets for access. Automation goes in Flow, because Workflow Rules and Process Builder lost support on 2025-12-31. I test every change in a sandbox first.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Use a standard object when one fits, because forecasting, reports and integrations expect it; a custom object (its API name ends in `__c`) is for something the business tracks that Salesforce does not, such as a contract vehicle.",
      "Each record type gives one object its own stages (through a sales process), picklist values and page layout, so new business and renewals can share Opportunity but follow different steps.",
      "Path shows the key fields and tips for each stage, but it does not block a save; a validation rule does, so a stage's required fields need both.",
      "Grant access with permission sets and permission set groups on top of a minimal profile: Salesforce still recommends this in December 2026, although it dropped its plan to remove permissions from profiles.",
      "Build automation in Flow, test it in a sandbox, and move it with a change set or a source control tool; change sets deploy flows switched off."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Shift5 (bizops, card read 2026-12-23): the posting wants 'the architect of our Salesforce CRM' and strongly prefers Salesforce Administrator experience, and the card expects the hiring manager to ask how to move off Monday.com. Lattice (gtm): the posting asks for hands-on Salesforce, and the card expects a take-home built from an export of opportunities. UserGems (implementation): the posting asks for a year of Salesforce, and the card expects the hiring manager to ask what you have done in it. Leidos (bizops) names Salesforce among its CRMs.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**When would you create a custom object instead of adding fields?** When the business tracks a thing with its own life and many records per account, such as contract vehicles or installed devices. Extra facts about an existing record are fields.",
      "**Our org still runs Workflow Rules. Is that a problem?** They still run, but support ended on 2025-12-31, so bugs stay unfixed, and Salesforce does not help with them in a support case. List them, rebuild each with Migrate to Flow, test it in a sandbox, then turn the rule off.",
      "**How do you let finance read opportunity amounts without changing the sales profile?** Create a permission set with read access to Opportunity and the fields finance needs, and assign it to them. Sharing settings still decide which records they see, so check those.",
      "**How does a change get from a sandbox to production?** Upload an outbound change set from the sandbox, then validate and deploy the inbound change set in production. Flows arrive switched off, so activate the right version and test again.",
      "**How would you automate something in Salesforce today?** With a record-triggered flow. For example, when a deal is saved as Closed Won, the flow creates a follow-up task for the account owner. For a busy object with complex logic I use Apex, Salesforce's own programming language. I do not start a new Workflow Rule or Process Builder process.",
      "**An integration stopped working for new users in September 2025. What changed?** Users can no longer use a connected app that the org has not installed. People who had already authorized it keep it, unless it uses the OAuth device flow. Users with the permission Approve Uninstalled Connected Apps can still use it, but Salesforce wants only highly trusted users to have that permission. Since December 2025, Use Any API Client no longer helps. An admin installs the app and sets who may use it."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Saying you would automate with Process Builder or Workflow Rules. Both lost support on 2025-12-31, and Salesforce points all new automation to Flow.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Treating Path as enforcement. Path guides reps with key fields and tips; a validation rule can block a save that lacks a required field.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Building a custom 'Deal' object because Opportunity looks too complex. The copy loses forecasting, standard reports and the integrations that expect Opportunity.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Changing production directly because the change is small. A sandbox test is where you find the new validation rule that blocks an integration before sellers find it.",
     "tier": "more",
     "part": "trap"
    },
    {
      "h": "Trap",
      "trap": "\"The integration works for me, so the connected app is fine.\" People who had authorized the app keep it. New users can be blocked until an admin installs it.",
      "tier": "more",
      "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **Salesforce org** is one company's copy of Salesforce: its objects, fields, users and automation. An **admin** shapes it with setup tools rather than code. The building blocks are **objects** (tables of records), **fields** (columns), **record types** (variants of one object), **validation rules** (checks that block a save), **profiles and permission sets** (what each user may do), **report types** (which objects a report can join) and **Flow** (Salesforce's automation tool).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "CRM data: duplicates, clean records and safe bulk changes explains the records themselves (leads, accounts, contacts, opportunities and lead conversion) and safe bulk changes. \"Related jobs: architect, implementation, integration, delivery\" goes deeper on Apex, governor limits, permission sets and the sharing model for platform engineer rounds. This section is the admin's view: how the pieces fit when you build or fix an org.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Shift5 wants someone to become the architect of its Salesforce CRM while it still runs on Monday.com, and strongly prefers Salesforce Administrator experience or certifications. Lattice asks for hands-on Salesforce from a GTM engineer who builds forecast and pipeline tools from its data. UserGems asks for a year of Salesforce, and Leidos names it among its CRMs. Each round tests the same thing: can you turn a sales process into a data model that stays clean.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: set up an opportunity process",
     "ol": [
      "**Write the stages and their exit tests first.** For each stage, write what must be true to leave it (for example, a named economic buyer, the person who approves the spending, before Proposal) and which fields prove it.",
      "**Pick objects.** Use Lead, Account, Contact and Opportunity, Campaign for marketing programs and Case for support. Add a custom object only for a thing with its own records, such as a contract vehicle; its API name ends in `__c`.",
      "**Add record types where processes differ.** Each opportunity record type can have its own sales process (the stages it may use), picklist values and page layout, such as New Business and Renewal.",
      "**Require fields by stage with validation rules.** Salesforce's own example blocks a save when the stage is Negotiation/Review or Closed Won and the delivery date is blank: `AND(OR(ISPICKVAL(StageName, \"Closed Won\"), ISPICKVAL(StageName, \"Negotiation/Review\")), ISBLANK(Delivery_Date__c))`. Show the same fields as key fields on Path, so reps see them before the error.",
      "**Grant access.** Give each user a minimal profile and add permission sets, bundled into permission set groups by job, such as Sales Rep or Sales Ops.",
      "**Build reports from report types.** A report type sets the primary object and its related objects; a custom report type can keep records 'with or without' related records.",
      "**Automate in Flow.** Record-triggered flows run when records of their object are created, edited or deleted; schedule-triggered flows run at a time and frequency you set, such as a nightly check; screen flows walk a user through a form.",
      "**Test in a sandbox, then deploy.** Also test as the Salesforce user that each integration runs as, because a new validation rule can block an integration that never fills the new field."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: report formats and dashboards",
     "p": "Salesforce has three main report formats. **Tabular** is a plain list, good for exports and call lists. **Summary** groups rows, with subtotals and charts. **Matrix** groups by rows and by columns, such as stage down the side and close quarter across the top. Summary and matrix reports can feed report charts and dashboards; a tabular report can feed a dashboard only with a row limit. A dashboard that shows each viewer their own numbers is a dynamic dashboard, which \"Pipeline and award numbers at a government contractor\" covers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: names to use in December 2026",
     "table": {
      "head": [
       "Old name",
       "Name in December 2026",
       "Changed",
       "Say in an answer"
      ],
      "rows": [
       [
        "Workflow Rules, Process Builder",
        "Flow (built in Flow Builder)",
        "Support ended 2025-12-31; old ones still run, without fixes",
        "New automation goes in Flow; old rules move with Migrate to Flow"
       ],
       [
        "Data Cloud",
        "Data 360",
        "October 2025, with Agentforce 360",
        "Salesforce's customer data layer"
       ],
       [
        "Pardot",
        "Marketing Cloud Account Engagement",
        "April 2022 (date from trade press)",
        "Salesforce's B2B marketing automation"
       ],
       [
        "DevOps Center",
        "Lifecycle Center",
        "Trailhead uses the new name; the date is not given",
        "Release changes through source control"
       ],
       [
        "HubSpot Operations Hub",
        "Data Hub",
        "September 2025, in HubSpot's fall launch",
        "HubSpot's data sync and cleaning hub"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Integration platforms: iPaaS, managed ELT and system flows covers how marketing tools such as Marketo sync with Salesforce.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: APIs and limits a builder meets",
     "p": "Salesforce's limits guide calls any data operation over 2,000 records a good candidate for Bulk API 2.0, and smaller jobs should use batched REST or SOAP calls. Calls count against an allocation per 24 hours: an Enterprise Edition org gets 100,000 plus 1,000 per Salesforce license, so 15 licenses give 115,000. Past the limit, Salesforce lets some calls through up to a hard cap, and warns not to rely on that. Connect two systems covers the Salesforce users that integrations run as, field maps and external IDs.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: federal and commercial deals in one org",
     "p": "A company sells to agencies through contract vehicles (existing agreements, such as a GSA schedule, that let agencies order without running a new full competition) and to companies directly. One Opportunity object, two record types:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Piece",
       "Federal record type",
       "Commercial record type"
      ],
      "rows": [
       [
        "Stages (sales process)",
        "Identify, Qualify, Capture, Proposal, Submitted, Awarded or Lost",
        "Discovery, Demo, Proposal, Negotiation, Closed Won or Lost"
       ],
       [
        "Required before Proposal",
        "Contract vehicle, agency, solicitation number",
        "Amount, close date, economic buyer"
       ],
       [
        "Custom object",
        "Contract Vehicle: one record per vehicle, linked to many opportunities",
        "None"
       ],
       [
        "Main report",
        "Pipeline by vehicle and government fiscal year",
        "Pipeline by stage and quarter"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Both record types share Opportunity, so one pipeline report and one forecast still work. Each validation rule checks the record type as well as the stage, so a federal rule never blocks a commercial deal.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Copying the old tool's statuses as stages, so 'Waiting' and 'Follow up' become stages that say nothing about the buyer.",
      "Adding a required field without filling it on old records, so the next bulk update fails on thousands of rows.",
      "Cloning a whole profile for one extra permission instead of adding a permission set.",
      "Building a report on a report type that requires related records, so accounts without opportunities silently drop out.",
      "Deploying a flow with a change set and forgetting to activate it."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**A report must list every account with its opportunities, including accounts that have none. How?** Use a custom report type with Accounts as the primary object and Opportunities related 'with or without' records. A report type that requires related opportunities drops the accounts without any."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**CRM data: duplicates, clean records and safe bulk changes:** the records, duplicates, clean data and safe bulk changes",
      "**Related jobs: architect, implementation, integration, delivery:** Apex, governor limits, permission sets and sharing for platform engineer rounds",
      "**Connect two systems:** the users that integrations run as, field maps and API limits",
      "**Pipeline and award numbers at a government contractor:** dynamic dashboards and the weekly leadership update",
      "**Pipeline and forecast numbers:** forecast categories and pipeline numbers"
     ],
     "tier": "less",
     "part": "deep"
    },
    {
      "h": "Agentforce 360",
      "p": "Agentforce 360 (October 2025) is Salesforce's agent product. It added a builder where you describe the agent you want. Agents read the records, so clean records without duplicates matter more.",
      "tier": "more",
      "part": "deep"
    },
    {
      "h": "What agents cost in December 2026",
      "p": "Agentforce costs $2 per conversation, or Flex Credits at $500 for 100,000, which is about $0.10 per standard action, or a price per user. Since September 3, 2026 the Core, Advanced and Max editions ($195, $395 and $550 per user per month) include Agentforce, Slack and Flex Credits.",
      "tier": "more",
      "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What do you write down before you build anything in the org?",
     "a": "The stages a deal passes and, for each, what must be true to leave it, such as a named economic buyer before Proposal, and which fields prove it."
    },
    {
     "q": "What can each record type give an object?",
     "a": "Its own stages (through a sales process), picklist values and page layout, so new business and renewals can share Opportunity but follow different steps."
    },
    {
     "q": "Why does a stage's required field need both Path and a validation rule?",
     "a": "Path shows each stage's key fields and tips but does not block a save. A validation rule blocks it; Path lets reps see the fields before the error."
    }
   ],
   "sources": [
    {
     "title": "Understand Custom and Standard Objects (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/objects_intro",
     "why": "Standard and custom objects; the __c suffix"
    },
    {
     "title": "Get to Know Opportunity Record Types (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/projects/create-an-opportunity-record-type-for-npsp/get-to-know-opportunity-record-types",
     "why": "Record types, sales processes, picklists and page layouts"
    },
    {
     "title": "Optimize Salesforce for Selling (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/sales_admin_optimize_salesforce_for_selling/sales_admin_optimize_for_selling_unit_1",
     "why": "Path: key fields and guidance for each stage"
    },
    {
     "title": "Examples of Validation Rules (Salesforce), read 2026-12-23",
     "url": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_useful_validation_formulas.pdf",
     "why": "The rule that requires a field by opportunity stage"
    },
    {
     "title": "Permissions in Profiles Retirement Cancelled (Salesforce Help, 2026-06-06), read 2026-12-23",
     "url": "https://help.salesforce.com/s/articleView?id=003834041&language=en_US&type=1",
     "why": "Profiles keep their permissions; a permission-set-led model is still recommended"
    },
    {
     "title": "Choose a Report Format (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_report_formats",
     "why": "Tabular, summary and matrix reports, and which can feed dashboards"
    },
    {
     "title": "Build a Custom Data 360 Report (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/introduction-to-data-cloud-reports/build-a-custom-data-cloud-report",
     "why": "Custom report types with 'with' or 'with or without' related records (read as a search result summary)"
    },
    {
     "title": "Get Started with Flows (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/flow-basics/get-started-with-flows",
     "why": "Flow types and when each one runs"
    },
    {
     "title": "Workflow Rules & Process Builder End of Support (Salesforce Help, 2026-09-29), read 2026-12-23",
     "url": "https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1",
     "why": "Support ended 2025-12-31; old ones still run, without fixes; the Migrate to Flow tool"
    },
    {
     "title": "Deploy Your Flow to Production (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/flow-implementation-2/deploy-your-flow-to-production",
     "why": "Outbound and inbound change sets; flows deploy switched off"
    },
    {
     "title": "Say Hello to DevOps Center (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/devops-center-quick-look/say-hello-to-devops-center",
     "why": "Now named Lifecycle Center, previously DevOps Center"
    },
    {
     "title": "Salesforce Developer Limits and Allocations Quick Reference, read 2026-12-23",
     "url": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf",
     "why": "API calls per 24 hours, the hard cap, Bulk API 2.0 above 2,000 records"
    },
    {
     "title": "Data 360 (formerly Data Cloud), Salesforce, read 2026-12-23",
     "url": "https://www.salesforce.com/data/",
     "why": "Data 360 is the new name of Data Cloud"
    },
    {
     "title": "Agentforce 360 announcement, 2025-10-13 (Salesforce), read 2026-12-23",
     "url": "https://www.salesforce.com/news/press-releases/2025/10/13/agentic-enterprise-announcement/",
     "why": "Date of the Data 360 name"
    },
    {
     "title": "Marketing Cloud Account Engagement (Salesforce), read 2026-12-23",
     "url": "https://www.salesforce.com/marketing/b2b-automation/",
     "why": "Pardot is the legacy name of Account Engagement"
    },
    {
     "title": "HubSpot Fall 2025 Spotlight, read 2026-12-23",
     "url": "https://www.hubspot.com/company-news/fall-2025-spotlight",
     "why": "Data Hub replaces Operations Hub"
    },
    {
     "title": "Revenue Operations Specialist (Shift5 posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/shift5/jobs/6261970004",
     "why": "Salesforce architect and Administrator wording (saved copy)"
    },
    {
      "title": "Salesforce Admins: connected app usage restrictions",
      "url": "https://admin.salesforce.com/blog/2025/get-ready-for-changes-to-connected-app-usage-restrictions"
    },
    {
      "title": "Salesforce Help: Use Any API Client no longer opens uninstalled connected apps (from December 8, 2025), read 2026-12-24",
      "url": "https://help.salesforce.com/s/articleView?id=005228838&language=en_US&type=1"
    },
    {
      "title": "Salesforce: Agentforce pricing",
      "url": "https://www.salesforce.com/agentforce/pricing/"
    },
    {
      "title": "Salesforce: new editions for 2026",
      "url": "https://www.salesforce.com/news/stories/salesforce-simplifies-editions-2026/"
    }
   ]
  },
  {
   "id": "gdb-crm-hubspot",
   "title": "HubSpot as an admin: a deal pipeline with required properties per stage",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 86,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to build a HubSpot deal pipeline whose stages match the funnel, require the right properties, and link one deal to both sides of a match.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you set up a HubSpot deal pipeline so every deal has the data it needs?",
     "p": "A HubSpot pipeline is an ordered set of stages for one kind of deal; I match them to the buyer's real steps. Conditional stage properties keep a deal out of a stage until its required properties are filled. Workflows and older API versions can skip that rule, so I also report on deals with gaps. Association labels link one deal to two records with named roles, such as the clinic and the vet.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Use one pipeline per sales motion (new business, renewals, placements), not one per team or rep, so stage reports compare like with like.",
      "Conditional stage properties appear, and can be required, when a user creates a deal in a stage or moves it there; read-only properties cannot be stage properties.",
      "The rule acts on manual moves and, since API version 2026-09, on API writes; check deals from workflows, imports and older integrations yourself.",
      "Association labels name the role of each link (up to 50 labels per object pair), and segments, workflows and custom reports can filter on them.",
      "Set stage probabilities from past win rates by stage, because the weighted amount on the board multiplies by them."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Roo (bizops, card read 2026-12-23): the posting asks for a pipeline with stages that match the funnel, data standards so every deal has an owner, a stage and a next step, one deal per hospital-provider pair linked to both records, and hands-on HubSpot or Salesforce administration. The card expects the hiring manager to ask how to move placements into the CRM. Maven Clinic (implementation) works in HubSpot, but no round is known to test pipeline setup there, so solutions is Less important.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**An integration moved 40 deals to a stage that requires a fee, and none has one. How?** It likely uses an API version older than 2026-09, which ignores stage rules; the new version rejects such writes. Upgrade it, and run a daily report of deals with gaps.",
      "**Why not make a separate pipeline for each sales rep?** A pipeline describes a process, not a person. The owner property already splits deals by rep, and one pipeline per motion keeps stage reports, probabilities and win rates comparable.",
      "**How do you link one placement to both the hospital and the vet?** Associate one deal with the hospital's company record and the vet's contact record, labeling each link, such as Hospital and Relief vet. Reports and segments can filter by label.",
      "**How would you retire the spreadsheet the team tracks placements in?** Load the open placements into the pipeline, run both in parallel for two weeks while checking that counts match, then make the sheet read-only and run every review from HubSpot."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Naming a stage 'Waiting on client'. A stage should mark progress in the buyer's decision; waiting is a next step or a task.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Trusting stage requirements to keep the data clean. They stop a person in the HubSpot screen and, since API version 2026-09, an API write, but not a workflow.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Leaving the default stage probabilities in place. The weighted amount then reflects sample numbers, not your own history.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **deal pipeline** in HubSpot is an ordered set of **stages** for one kind of deal, shown as columns on a board. Each stage has a **deal probability**, and HubSpot multiplies amounts by it to show the weighted amount. **Conditional stage properties** are properties HubSpot shows when a user creates a deal in a stage or moves it there; marked required, they block the change until filled. An **association** links two records, such as a deal and a company, and an **association label** names the role of that link.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "HubSpot objects, properties and workflows in general are in Tools in the posting that you have not used; this section is the admin work of building one pipeline well.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Roo's posting describes a Relief-to-Hire funnel (relief match, interest from one side, interest from both sides, closed placement), asks for data standards so every deal has an owner, a stage and a next step, wants one deal per hospital-provider pair linked to both records, and wants manual tracking retired as the CRM takes over. An interviewer will ask how you would build that and what stops it from going stale. The answer is the pipeline design, the stage rules, and a check for what the rules miss.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works, step by step",
     "ol": [
      "Write the funnel as stages a buyer passes, each with an exit test, and agree them with the people who will use them.",
      "Create the pipeline in the deal pipeline settings, add the stages in order, and give each stage a probability from past data.",
      "For each stage, add its conditional stage properties and mark the must-haves required: owner and next step from the first stage, amount and expected start date later.",
      "Create association labels for the roles each deal links to, such as Hospital and Relief vet.",
      "Build a report of deals missing required properties, and a workflow that gives the owner a task, to catch deals that a workflow, an import or an older integration moved.",
      "Build the reports the team needs (deals by stage, stage conversion, time in stage) before go-live, so the old spreadsheet has no reason to live."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a placement pipeline",
     "table": {
      "head": [
       "Stage",
       "Probability",
       "Required to enter",
       "Exit test"
      ],
      "rows": [
       [
        "Relief match",
        "10%",
        "Owner, next step, hospital and vet linked",
        "Both sides have worked a relief shift"
       ],
       [
        "Interest from one side",
        "25%",
        "Which side, date of interest",
        "The other side has been asked"
       ],
       [
        "Interest from both sides",
        "60%",
        "Proposed start date, fee",
        "An offer is made"
       ],
       [
        "Closed placement",
        "100%",
        "Start date, fee, hire type",
        "The vet starts"
       ],
       [
        "Closed lost",
        "0%",
        "Lost reason",
        "None"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The probabilities are examples; set yours from how often deals in each stage closed last year. One deal per hospital and vet pair, linked to both records with labels, lets you report by hospital, by vet and by stage without counting a placement twice.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Building stages from the team's to-do list instead of the buyer's decisions.",
      "Requiring ten properties at the first stage, so reps type 'n/a' to get past the rule.",
      "Linking a deal only to a contact, so company reports miss it.",
      "Creating a second pipeline for the same motion when a property, such as sales territory, would do."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Tools in the posting that you have not used:** HubSpot objects, properties and workflows",
      "**CRM data: duplicates, clean records and safe bulk changes:** owners, required fields and clean records",
      "**Pipeline and forecast numbers:** stage conversion and weighted pipeline",
      "**Database changes:** rehearsals and cutover when you move records into the new pipeline"
     ],
     "tier": "less",
     "part": "deep"
    },
    {
      "h": "HubSpot Credits",
      "p": "HubSpot Credits (June 2025) pay for usage-based AI, such as Customer Agent and Data Agent. Included credits that are not used expire each month.",
      "tier": "more",
      "part": "deep"
    }
   ],
   "check": [
    {
     "q": "How do you set each stage's probability, and why does it matter?",
     "a": "From past win rates by stage, such as how often deals in each stage closed last year, because HubSpot multiplies amounts by it to show the weighted amount."
    },
    {
     "q": "What goes wrong if you require ten properties at the first stage?",
     "a": "Reps type 'n/a' to get past the rule. Require the must-haves early, such as owner and next step, and amount and expected start date later."
    },
    {
     "q": "Which reports should exist before go-live, and why?",
     "a": "Deals by stage, stage conversion and time in stage, built before go-live so the old spreadsheet has no reason to live."
    }
   ],
   "sources": [
    {
     "title": "Set up and manage object pipelines (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines",
     "why": "Stages, deal probability and the weighted amount, conditional stage properties"
    },
    {
     "title": "Create and use association labels (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/object-settings/create-and-use-association-labels",
     "why": "Labels, the limit of 50 per object pair, use in segments, workflows and reports"
    },
    {
     "title": "Revenue Operations Analyst (Roo posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/roo/jobs/5519107008",
     "why": "The Relief-to-Hire stages and the data standards (saved copy)"
    },
    {
     "title": "CRM API write validation enforcement (HubSpot developer changelog, 2026-08-11), read 2026-12-23",
     "url": "https://developers.hubspot.com/changelog/crm-api-write-validation-enforcement",
     "why": "API version 2026-09 rejects writes that miss a conditionally required property"
    },
    {
     "title": "Set up conditional logic for enumeration properties (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/properties/set-up-conditional-logic-for-enumeration-properties",
     "why": "Conditional logic applies to manual edits, not to edits by workflows"
    },
    {
      "title": "HubSpot: Credits and billing",
      "url": "https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing"
    },
    {
      "title": "HubSpot: credits for Breeze Customer Agent",
      "url": "https://ir.hubspot.com/news-releases/news-release-details/hubspot-credits"
    }
   ]
  },
  {
   "id": "gdb-crm-email",
   "title": "Email campaign numbers: what each one counts and what it misses",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 87,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "HubSpot's definitions of delivery, open, click and bounce numbers, why opens have been unreliable since 2021, who gets the email, and how to judge a campaign.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How do you judge whether a HubSpot email campaign worked?",
     "p": "Not by opens: an open counts when the images load, and since 2021 Apple's Mail Privacy Protection hides from senders whether a person really opened the email. I look at delivery, clicks, unsubscribes and spam reports, and above all at the action the campaign was sent for, such as webinar registrations per delivered email. I compare that with a holdout group or with past sends to the same segment.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Open and click rates are out of delivered emails, not sent, so bounces do not hide in the base.",
      "A hard bounce is usually permanent and HubSpot stops marketing email to that contact; a soft bounce is temporary and the contact stays eligible.",
      "Apple's Mail Privacy Protection prevents senders from seeing whether a message was opened, but it does not cover links, so clicks still carry information.",
      "HubSpot filters suspected bot activity by default (security scanners, privacy filters such as Apple's, corporate screeners), so its rates can look lower than another tool's.",
      "Every campaign has a goal after the click; count that action per delivered email and compare it with a baseline."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Maven Clinic (implementation, card read 2026-12-23): the posting asks the hire to own HubSpot employer-led campaigns and to analyze engagement numbers from monthly employee webinars, and the card expects the hiring manager to ask how to judge a HubSpot campaign beyond its open rate. The card lists HubSpot lists, segments and email campaign numbers as missing from the site.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Our open rate jumped from 22% to 41% after we changed audiences. Good news?** Not yet. Check whether bot filtering is off, Apple Mail's share, then clicks and registrations per delivered email. If those did not move, the jump is mostly machine opens.",
      "**What is the difference between click rate and click-through rate in HubSpot?** Click rate divides people who clicked by people who received the email. HubSpot's click-through rate divides them by people who opened it, so it inherits the errors in opens.",
      "**When do you stop emailing a contact?** After a hard bounce, which HubSpot already handles, or an unsubscribe. I would also stop mailing people who have not clicked for months: unwanted mail leads to spam reports."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Reporting opens as reading. Since 2021 many opens are a privacy proxy or a security scanner loading the images.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Comparing open rates across tools. HubSpot removes suspected bot activity by default and another tool may keep it, so one campaign can show two rates.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling a soft bounce a lost contact. It is a temporary problem, and the contact still gets future emails.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "These are HubSpot's definitions as of December 2026. Other tools use the same names with small differences, so say whose definition you mean.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Number",
       "What HubSpot counts",
       "What it misses"
      ],
      "rows": [
       [
        "Delivered",
        "Emails sent, minus those that bounced",
        "Whether the email reached the inbox or the spam folder"
       ],
       [
        "Open rate",
        "Recipients who opened, out of those who received it; an open counts when images load or a link is clicked",
        "Real opens with images blocked; it also counts machine opens when not filtered"
       ],
       [
        "Click rate",
        "Recipients who clicked a link, out of those who received it",
        "Clicks by security scanners, when not filtered"
       ],
       [
        "Click-through rate",
        "Recipients who clicked, out of those who opened (elsewhere called click-to-open rate)",
        "It inherits the errors in opens"
       ],
       [
        "Hard bounce",
        "Usually a permanent error; HubSpot stops marketing email to the contact",
        "A strict spam filter at the receiving server can also cause one"
       ],
       [
        "Soft bounce",
        "A temporary problem; HubSpot retries for up to 72 hours before it records one",
        "Repeated soft bounces still point to a bad address"
       ],
       [
        "Unsubscribes, spam reports",
        "People who opted out or marked the email as spam",
        "A low count can mean people ignore the mail"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Maven Clinic's posting asks the hire to own HubSpot campaigns aimed at its employer clients and to analyze engagement numbers from monthly webinars. A candidate who reports open rates as success will be asked what the number means. The answer that lands names what each number counts, which one is broken, and the outcome that matters.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: why opens broke in 2021",
     "p": "Apple announced Mail Privacy Protection on 2021-06-07. In Apple's words, it stops senders from using invisible pixels to collect information about the user, hides the user's IP address, and prevents senders from seeing whether a message was opened. It does not extend to links, so clicks still carry information, although security scanners can click too.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "HubSpot treats privacy filters like Apple's as bot activity. By default it filters suspected bots out of marketing email numbers, using IP address lists and how quickly the interactions happen, and each email's page shows the numbers with and without bot activity.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: who gets the email: segments",
     "p": "HubSpot now calls lists **segments**; its help pages say 'segments (previously called lists)', and trade press dates the rename to 2025. An **active segment** updates itself: records join when they meet its filters and leave when they stop. A **static segment** keeps its members until someone changes it. Use an active segment for an ongoing program (every employee of a client who has not enrolled) and a static one for a single send or for a test and holdout split that must not shift. Contact segments can receive marketing email and enroll in workflows, and segment membership can filter custom reports.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: two webinar invitations compared",
     "table": {
      "head": [
       "Number",
       "Invite A",
       "Invite B"
      ],
      "rows": [
       [
        "Sent",
        "10,000",
        "10,000"
       ],
       [
        "Bounced",
        "200",
        "800"
       ],
       [
        "Delivered",
        "9,800",
        "9,200"
       ],
       [
        "Opens, bots filtered",
        "4,410 (45%)",
        "3,680 (40%)"
       ],
       [
        "Clicks",
        "490 (5.0%)",
        "644 (7.0%)"
       ],
       [
        "Registrations",
        "196 (2.0%)",
        "368 (4.0%)"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Every rate uses delivered as the base, as HubSpot does for open rate and click rate. Invite A wins on opens and loses on everything that matters: B's registrations per delivered email are twice A's. B's bounces (8% of sent) are a list problem to fix before the next send, because bounces hurt the sender's reputation.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Picking the subject line with the higher open rate when Apple Mail users fill the list.",
      "Comparing an open rate with bots kept in against HubSpot's bot-filtered one.",
      "Reporting a campaign without the action it was meant to cause.",
      "Cleaning hard bounces by hand, which HubSpot already does, while the form that adds bad addresses stays open."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**How do you show a webinar campaign worked?** Count registrations and attendance per delivered email, against a similar segment that did not get it or past webinars. Then follow attendees to the outcome the client cares about, such as sign-ups for the program."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Building lead tools: enrich, score, send:** spam rate, SPF, DKIM and DMARC, and comparison groups for outbound email",
      "**A/B tests: design, pitfalls and the readout:** holdouts, and whether a difference is real",
      "**Tools in the posting that you have not used:** HubSpot objects, properties and workflows",
      "**Metric definitions and SaaS numbers:** writing a metric definition that people agree on"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Does Apple's Mail Privacy Protection hide clicks too?",
     "a": "No. It does not extend to links, so clicks still carry information, although security scanners can click too."
    },
    {
     "q": "When do you use an active segment, and when a static one?",
     "a": "Active segments update themselves: use one for an ongoing program. Static segments keep their members: use one for a single send or a test and holdout split."
    },
    {
     "q": "In the example of two webinar invitations, which invite won, and why?",
     "a": "Invite B. A had more opens, but B's registrations per delivered email were twice A's: 4.0% against 2.0%."
    }
   ],
   "sources": [
    {
     "title": "Analyze marketing email performance (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance",
     "why": "Open rate, click rate and click-through rate, and how an open is counted"
    },
    {
     "title": "Understand bot filtering in marketing email analytics (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/marketing-email/understand-bot-filtering-in-marketing-email-analytics",
     "why": "Bot filtering on by default; Apple's privacy filter counted as bot activity"
    },
    {
     "title": "Hard bounces and soft bounces (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/marketing-email/what-is-the-difference-between-a-hard-bounce-and-a-soft-bounce",
     "why": "Bounce types, what happens to future sends, the 72-hour retry"
    },
    {
     "title": "Create active or static segments (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/segments/create-active-or-static-lists",
     "why": "Segments, previously called lists; active and static; what segments are used for"
    },
    {
     "title": "The best HubSpot updates from August 2025 (MarTech, trade press), read 2026-12-23",
     "url": "https://martech.org/beyond-inbound-the-16-best-hubspot-updates-from-august-2025/",
     "why": "Lists renamed to segments in 2025; no HubSpot page gives the date (read as a search result summary)"
    },
    {
     "title": "Use Mail Privacy Protection on iPhone (Apple), read 2026-12-23",
     "url": "https://support.apple.com/guide/iphone/use-mail-privacy-protection-iphf084865c7/ios",
     "why": "Hides opens and the IP address; does not cover links"
    },
    {
     "title": "Apple advances its privacy leadership (Apple Newsroom, 2021-06-07), read 2026-12-23",
     "url": "https://www.apple.com/newsroom/2021/06/apple-advances-its-privacy-leadership-with-ios-15-ipados-15-macos-monterey-and-watchos-8/",
     "why": "Date of Mail Privacy Protection; no invisible pixels"
    },
    {
     "title": "Client Success Operations Manager (Maven Clinic posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/mavenclinic/jobs/8981446002",
     "why": "HubSpot campaigns and webinar engagement numbers (saved copy)"
    }
   ]
  },
  {
   "id": "gdb-crm-renewal",
   "title": "Renewal opportunities: how the CRM tracks a renewal before it is due",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 88,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "Renewals as their own opportunities, created a set number of days before a contract ends, with their own stages, a link to the contract and an honest forecast.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How should the CRM track a renewal before the contract ends?",
     "p": "A renewal should be its own opportunity, created by a nightly automation a set number of days before the contract ends, so pipeline reviews and the forecast see it months ahead. I mark it with a type or a Renewal record type, give it its own stages, and link it to the contract it renews. Its amount starts at the current annual value, with upsell or downsell recorded apart, so the CRM can report retention.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Mark renewals with a type or a Renewal record type, so renewal and new business pipeline never mix.",
      "Create each renewal on a schedule (a schedule-triggered flow in Salesforce, a workflow in HubSpot) a fixed number of days before the end date, and link it to the contract it renews.",
      "Give renewals their own stages, such as usage check, value review, proposal, verbal yes and signed, because the buyer's decision differs from a first purchase.",
      "Start the amount at the current annual value and record expansion or contraction separately, so the forecast shows growth and risk instead of one blended number.",
      "A report of contracts ending soon with no renewal opportunity is the first check that the process works."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "UserGems (implementation, card read 2026-12-23): the posting's customer success manager drives renewals and account expansions and needs at least a year of Salesforce, and the card expects the hiring manager to ask what you have done in Salesforce and what you do when usage drops 90 days before a renewal. The card lists renewal opportunities and the views a CSM works from as missing.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Why not track renewals as a date field on the account?** A date has no owner, stage, amount or forecast category. An opportunity puts the renewal into the pipeline review, shows risk early, and records wins and losses like other deals.",
      "**Which automation creates renewals 120 days ahead?** A nightly schedule-triggered flow that creates a renewal for each contract ending within 120 days without one. A record-triggered flow needs a scheduled path, and misses contracts saved before it.",
      "**Usage fell 40% and the renewal is 90 days out. What changes in the CRM?** The renewal's forecast category comes down, the risk and the save plan go into its next step, and the account owner is told.",
      "**Where does an upsell found during the renewal go?** Into its own expansion opportunity, or as a separate line on the renewal, but with one rule for everyone, so expansion is neither missed nor counted twice."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Creating renewals by hand when someone remembers. The ones nobody remembers are the ones that churn quietly.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Linking the renewal only to the account. An account with two contracts then looks covered when one of them is not.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Counting renewal amounts as new business, which inflates new bookings and hides churn.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **renewal opportunity** is an opportunity to keep an existing contract when it ends. The original deal stays closed; the renewal is a new record. CRMs model it in two common ways: a field such as Type set to Renewal on the normal opportunity, or its own record type with a sales process (in Salesforce, the list of stages that record type may use) and page layout. In HubSpot the same idea is a separate renewals pipeline. Either way, the renewal links to the account and to the contract it renews.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "UserGems' customer success managers drive renewals and account expansions, and the posting asks for Salesforce experience. A renewal that appears in the CRM 120 days early can be reviewed, forecast and saved; one that appears in the last week cannot. Interviewers check that you know where the renewal lives and which views a CSM works from.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works, step by step",
     "ol": [
      "Store each contract's start date, end date and annual value on a contract record (or on the closed opportunity, if there is no contract object).",
      "Run a scheduled automation every night: for each contract ending within 120 days with no renewal linked to it, create one.",
      "Set the renewal's owner (the CSM or account manager), amount (the current annual value), close date (the end date) and its link to the contract.",
      "Move it through the renewal stages, and keep the forecast category honest as usage and the customer's mood change.",
      "When it closes won, create the next contract record, which starts the cycle again; when it closes lost, record the reason."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the views a CSM works from",
     "ul": [
      "Renewals closing this quarter, by forecast category and amount.",
      "Renewals in the next 120 days with falling usage or open escalations (this needs product usage in the CRM, or a report joined to it).",
      "Contracts ending soon with no renewal opportunity: the process check.",
      "Expansion pipeline per account against the retention target, which \"Keeping a customer: onboarding, accounts at risk, renewals\" explains."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: one account, two contracts",
     "table": {
      "head": [
       "Contract",
       "Ends",
       "Annual value",
       "Renewal opportunity"
      ],
      "rows": [
       [
        "Platform (C-1)",
        "2027-02-28",
        "$40,000",
        "Created 2026-10-31, stage Value review"
       ],
       [
        "Add-on (C-2)",
        "2027-03-20",
        "$12,000",
        "None: the account looked covered"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A check by account says the account has a renewal. A check by contract finds the $12,000 gap. The practice exercise 'Contracts ending soon with no renewal opportunity' writes this check in SQL.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "No link between the renewal and its contract, so nobody can tell which contract is covered.",
      "Lowering the renewal amount to the expected price after a discount, so the forecast hides the downsell.",
      "Closing lost renewals without a reason, so churn reasons cannot be reported.",
      "An automation that creates a second renewal when a contract is amended."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Keeping a customer: onboarding, accounts at risk, renewals:** the renewal talks, a book of accounts, the retention target, and account reviews before a renewal",
      "**Pipeline and forecast numbers:** forecast categories and forecast error",
      "**B2B SaaS: seats, usage and outcome prices:** net and gross revenue retention"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What stages suit a renewal, and why not reuse the new business stages?",
     "a": "Stages such as usage check, value review, proposal, verbal yes and signed, because the buyer's decision differs from a first purchase."
    },
    {
     "q": "What is the first check that the renewal process works?",
     "a": "A report of contracts ending soon with no renewal opportunity, checked by contract, not by account, so an account's second contract cannot hide."
    },
    {
     "q": "What happens to the forecast if you lower a renewal's amount to the expected price after a discount?",
     "a": "The forecast hides the downsell. Start at the current annual value and record expansion or contraction separately, so growth and risk show instead of one blended number."
    }
   ],
   "sources": [
    {
     "title": "Get to Know Opportunity Record Types (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/projects/create-an-opportunity-record-type-for-npsp/get-to-know-opportunity-record-types",
     "why": "Each record type has its own sales process, picklists and page layout"
    },
    {
     "title": "Get Started with Flows (Trailhead), read 2026-12-23",
     "url": "https://trailhead.salesforce.com/content/learn/modules/flow-basics/get-started-with-flows",
     "why": "Schedule-triggered and record-triggered flows"
    },
    {
     "title": "Set up and manage object pipelines (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines",
     "why": "Separate pipelines for separate processes"
    },
    {
     "title": "Customer Success Manager (UserGems posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/usergems/jobs/5353624004",
     "why": "Renewals, expansions and Salesforce (saved copy)"
    }
   ]
  },
  {
   "id": "gdb-crm-move",
   "title": "Moving a team to a new CRM: from spreadsheets or Monday.com to Salesforce or HubSpot",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 89,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "Decide whether to move, map the data, keep the old IDs, cut over on a set date, check the numbers, and get people to use it.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you move a sales team from Monday.com or spreadsheets to Salesforce or HubSpot?",
     "p": "First I decide whether to move, by listing needs the current tool cannot meet, such as forecasting or integrations. If we move, I map every field, keep each record's old ID in an external ID field, and rehearse the load in a sandbox. On a set cutover date the old tool goes read-only, the final load runs, and counts and pipeline totals must match. Training and a month of usage reports decide whether it worked.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Decide with a short audit: the reports, automations and integrations the team needs, and what the current tool cannot do.",
      "Map objects and fields in a sheet: old field, new field, type, value mapping for picklists, and an owner for each decision.",
      "Keep the old ID on every record in an external ID field, so reloads update instead of duplicating and anyone can trace each record back.",
      "Rehearse in a sandbox, then freeze, load, reconcile counts and amounts, and switch; stage history from the old tool arrives only as today's values unless you load it as records of its own.",
      "Adoption is the finish line: train by role on their own records, retire the old tool, and report weekly on who updates deals."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Shift5 (bizops, card read 2026-12-23): the posting asks the hire to maintain the CRM in Monday.com while assessing, auditing and implementing the CRM stack for scale, and the card expects the hiring manager round to ask whether and how to move to Salesforce. Roo (bizops) wants manual tracking retired as the CRM takes over.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Salesforce's Data Import Wizard or Data Loader?** Salesforce's guide suggests the wizard for under 50,000 records on supported objects with fewer than 50 fields, and Data Loader for bigger or repeated loads, other objects, or complex mappings.",
      "**Do you bring everything across?** No. Open deals, accounts and contacts in use, closed deals for the years reporting needs, and recent activity. The rest stays in an archive export, not the new CRM.",
      "**Total deal counts match, but open pipeline is 3% lower than in the old tool. Where do you look?** At statuses mapped to the wrong stage (an open status mapped to closed), amounts and currencies mapped or rounded differently, and the error file of rows that failed to load.",
      "**How do you get sellers to use the new CRM?** Run every pipeline review from it and nowhere else, keep required fields few, train people on their own deals, and fix the first complaints fast."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Moving everything as it is. Old unused fields and duplicate accounts become the new CRM's first data quality problem.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Loading without the old IDs. The second load then duplicates every record, and nobody can match a complaint to the old tool.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Cutting over without a freeze. Edits made in the old tool on load day are lost.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **CRM move** (a migration) takes a team's records, history and habits from one tool to another, such as from Monday.com boards or spreadsheets to Salesforce or HubSpot. The data part is a load: map, clean, load, check. The bigger part is people: agreeing the new process, training, and retiring the old tool. Database changes covers rehearsals, cutover and a way back for any system move; this section is the sales team's version.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Shift5's posting asks the hire to keep the Monday.com CRM running while assessing, auditing and implementing a CRM stack for scale, and to become the architect of its Salesforce CRM. Roo wants manual tracking retired as the CRM takes over. A plan that names the audit, the mapping, the cutover and the adoption numbers is what these rounds look for.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works, step by step",
     "ol": [
      "**Audit.** List the objects, fields, automations, reports and integrations in the old tool, who uses each, and the pains. Decide what to drop.",
      "**Design the target.** Objects, record types, stages and required fields, as in 'Salesforce as an admin' and 'HubSpot as an admin'.",
      "**Map.** One row per field: source, target, type, change, picklist mapping, owner. Map users to owners by email address.",
      "**Clean before loading.** Merge duplicate companies, fix email addresses and agree survivorship rules; CRM data: duplicates, clean records and safe bulk changes covers them.",
      "**Rehearse in a sandbox.** Load in order (users, accounts, contacts, opportunities, then activities and files), so each child finds its parent by the old ID. Data Loader can load files and attachments too.",
      "**Cut over.** Announce the date, make the old tool read-only, run the final load, and reconcile.",
      "**Reconcile.** Compare counts by object and owner, and open pipeline by stage, between the export and the new CRM. Every failed row goes on an error list with its reason.",
      "**Adopt.** Train by role, run the first pipeline review only from the new CRM, and report usage weekly for a month."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: reconcile after the load",
     "table": {
      "head": [
       "Check",
       "Old tool export",
       "New CRM",
       "Action"
      ],
      "rows": [
       [
        "Accounts",
        "1,240",
        "1,238",
        "2 rows failed for a missing owner: fix and reload"
       ],
       [
        "Open deals",
        "312",
        "308",
        "Find the 4 missing deals"
       ],
       [
        "Open pipeline",
        "$8,450,000",
        "$8,195,000",
        "Find the $255,000 gap"
       ],
       [
        "Closed won, last 2 years",
        "640",
        "644",
        "Find the 4 extra deals"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The $255,000 gap is 3.0% of $8,450,000. Here it came from 4 deals whose old status 'Contract sent' was mapped to Closed Won, so they left the open pipeline. Fix the stage map, reload those deals by their old IDs, and run the checks again.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Loading opportunities before accounts, so they arrive without parents.",
      "Mapping every old status to a new stage one for one, including statuses that were really tasks.",
      "Leaving the old tool open for edits 'just in case', so two versions of the truth grow.",
      "Declaring success at go-live instead of after the first month of use."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**CRM data: duplicates, clean records and safe bulk changes:** duplicates, survivorship rules, upsert on external IDs and sandboxes",
      "**Database changes:** rehearsals, cutover and a way back for system moves",
      "**Explain it in plain words, and train a customer:** running training sessions and proving adoption",
      "**When two numbers disagree:** finding why two totals disagree"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "In what order do you load records, and why?",
     "a": "Users, accounts, contacts, opportunities, then activities and files, so each child finds its parent by the old ID."
    },
    {
     "q": "Does the old tool's stage history come across in the load?",
     "a": "Only as today's values, unless you load the history as records of its own."
    },
    {
     "q": "When is a CRM move finished?",
     "a": "After the first month of use, not at go-live: people are trained by role, the old tool is retired, and weekly reports show who updates deals."
    }
   ],
   "sources": [
    {
     "title": "Data Loader Guide (Salesforce), read 2026-12-23",
     "url": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf",
     "why": "When to use Data Loader or the Data Import Wizard; loading files and attachments"
    },
    {
     "title": "Salesforce Developer Limits and Allocations Quick Reference, read 2026-12-23",
     "url": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf",
     "why": "Bulk API 2.0 for operations over 2,000 records"
    },
    {
     "title": "Revenue Operations Specialist (Shift5 posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/shift5/jobs/6261970004",
     "why": "Monday.com today, a CRM stack for scale (saved copy)"
    },
    {
     "title": "Revenue Operations Analyst (Roo posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/roo/jobs/5519107008",
     "why": "Retire manual tracking as the CRM takes over (saved copy)"
    }
   ]
  },
  {
   "id": "gdb-crm-gong",
   "title": "Call recordings as data: Gong, and automating the forecast call and the business review",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 90,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "What Gong records and how its data joins the CRM, the limits of its API, and two sales meetings a GTM engineer is asked to automate.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What is Gong, and how would you use its data as a GTM engineer?",
     "p": "Gong records and transcribes sales calls and links each one to CRM contacts, accounts and opportunities by matching participants' emails and phone numbers. For a builder that is data: when a deal last had a call, who joined, and transcripts a model can summarize. I would pull it through Gong's API and flag deals with no recent buyer contact. Because matching works by email address and domain, I check the links before trusting a flag.",
     "tier": "less",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Gong links a call to a CRM contact by email address or phone number, falls back to an account whose website matches the email domain, then picks among deals open around the call date.",
      "The API returns call data (participants, topics, trackers and Gong AI's summary), scorecards and transcripts; detailed call data comes from `POST /v2/calls/extensive`.",
      "All of a company's API keys and OAuth integrations share one limit, and Gong rejects requests over it with HTTP 429 and a Retry-After header.",
      "Useful deal-risk facts from calls are simple: days since the last call, whether a decision maker joined, and whether a next step was agreed.",
      "Transcripts hold what customers said, so send a tool only the parts it needs. Recording also needs consent: some US states require everyone's, others one party's."
     ],
     "tier": "less",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Lattice (gtm, card read 2026-12-23): the posting lists Gong among preferred GTM tools, and gives weekly forecasting risk analysis and executive business review generation as examples of work to automate. The card only infers questions on them from the posting, and no round is known to test Gong, so this is Less important.",
     "tier": "less",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**A call shows up on the wrong opportunity. Why?** Gong links the call to the account's open deals whose owner joined, or to all of them if none did. With two open deals, check before trusting counts.",
      "**A sync that pulls every call each night starts failing with HTTP 429. Why?** The default limit is 3 requests per second and 10,000 per 24 hours, shared by every key. Pull only calls started since the last run, and wait the Retry-After seconds.",
      "**What goes in a weekly forecast pre-read?** Changes since last week: slipped close dates, stage moves, amount or category changes, and deals with no call or email in 14 days, each linked with a one-line reason."
     ],
     "tier": "less",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Treating talk time as deal health. A long call with the wrong person says little; who joined and what was agreed say more.",
     "tier": "less",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Sending whole transcripts to a model for every deal every week. It is slow, costly and spreads customer words further than needed; send the facts and short quotes behind each flag.",
     "tier": "less",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "**Gong** calls itself a Revenue AI platform: it records sales calls and meetings, transcribes them, and finds topics and phrases with what it calls trackers. It reads the CRM to attach each call to contacts, accounts and opportunities. Through its API a builder can pull call data and transcripts, user activity and interaction statistics, and can upload CRM data and calls from other phone systems.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Lattice names Gong among the GTM tools in its posting, and gives weekly forecasting risk analysis and executive business review generation as examples of work to automate. Call data is the part of a deal's story that CRM fields miss: whether the buyer is still talking to you.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how Gong matches calls to the CRM",
     "ol": [
      "Contact: a participant's email address or phone number matches a CRM contact, and the call joins that contact's account.",
      "Lead: if no contact matches, a lead with the same email address.",
      "Domain: if no participant is a CRM contact, an account whose website has the same domain as a participant's email address.",
      "Opportunity: among the account's deals open around the call, those whose owner joined it, or all of them if no owner did. An admin can add filters and tie breakers."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Each step can go wrong: a shared domain, such as a parent company's, attaches a call to the wrong account.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: automate the weekly forecast call",
     "ol": [
      "Every Monday, save a copy of open opportunities: stage, amount, close date, forecast category, owner and last activity.",
      "Compare it with last week's copy: close date pushed (and how many times), stage moved back, amount or category changed.",
      "Join the call data: days since the last call, and whether a decision maker joined in the last 30 days.",
      "Flag deals by rules the sales leader agrees, such as pushed twice, no activity in 14 days, or too long in one stage.",
      "Have a language model draft one line per flagged deal from those facts only, with a link to the record; the rep confirms or corrects it before the call.",
      "After the call, record the changes to commit and best case, so next week's comparison starts from the agreed numbers."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: automate the executive business review",
     "p": "An executive business review (EBR) is a regular meeting where the vendor and the customer's leaders review results against goals and agree next steps; \"The service or business review role play\" covers running one. To automate the preparation, pull product usage against the goals set at signing, support tickets and their response times, open opportunities and the renewal date from the CRM, and themes from recent calls. Generate a draft deck with the numbers filled in and a short summary, and leave the story and the requests to the account owner.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: three flags from one week",
     "table": {
      "head": [
       "Deal",
       "What changed",
       "Call data",
       "Flag"
      ],
      "rows": [
       [
        "Delta Freight, $120,000, Commit",
        "Close date pushed for the 2nd time",
        "Last call 19 days ago",
        "At risk: ask for a dated next step"
       ],
       [
        "Elm Health, $45,000, Best case",
        "Stage moved back to Discovery",
        "A new executive joined the last call",
        "Check: new buyer, new criteria"
       ],
       [
        "Fjord Labs, $80,000, Commit",
        "None",
        "Weekly calls, the buyer joins",
        "No flag"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Two deals out of three need a question at the forecast call, and each flag names the fact behind it. The $120,000 Commit deal is the one to raise first.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Flagging every deal with no call in 14 days, including deals that are only waiting for a signature.",
      "Letting the model write a risk reason without the facts behind it.",
      "Pulling every call every night instead of only the new ones, and running into the daily limit."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Pipeline and forecast numbers:** forecast categories and forecast error",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** running a business review with a customer",
      "**APIs: pages, limits, retries and webhooks:** rate limits, paging and retries",
      "**Agents that act, and their limits:** where an AI step helps, and where it must not decide",
      "**Building lead tools: enrich, score, send:** GTM engineer rounds and builds"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "In what order does Gong try to match a call's participants to Salesforce records?",
     "a": "A contact with the same email address or phone number, then a lead, then an account whose website matches the participant's email domain."
    },
    {
     "q": "Which deal-risk facts from calls are most useful?",
     "a": "Simple ones: days since the last call, whether a decision maker joined, and whether a next step was agreed."
    },
    {
     "q": "In an automated forecast pre-read, what may the language model write, and from what?",
     "a": "One line per flagged deal, drafted only from the facts behind the flag, with a link to the record; the rep confirms or corrects it before the call."
    }
   ],
   "sources": [
    {
     "title": "Gong API introduction (Gong), read 2026-12-23",
     "url": "https://help.gong.io/apidocs",
     "why": "3 requests per second and 10,000 per 24 hours by default, shared limit, 429 and Retry-After, the extensive calls endpoint"
    },
    {
     "title": "What the Gong API provides (Gong), read 2026-12-23",
     "url": "https://help.gong.io/docs/what-the-gong-api-provides",
     "why": "Call data, transcripts, user activity and statistics, CRM and call uploads"
    },
    {
     "title": "Default CRM entity association (Gong, updated 2026-12-22), read 2026-12-23",
     "url": "https://help.gong.io/docs/default-crm-entity-association",
     "why": "How calls are matched to contacts, leads, accounts and opportunities"
    },
    {
     "title": "GTM Engineer, temporary (Lattice posting), read 2026-12-23",
     "url": "https://lattice.com/job?gh_jid=8979936002",
     "why": "Forecast risk analysis and executive business reviews to automate; Gong preferred (saved copy)"
    },
    {
     "title": "About recording consent (Gong), read 2026-12-23",
     "url": "https://help.gong.io/docs/about-recording-consent",
     "why": "Whose consent a recording needs"
    }
   ]
  },
  {
   "id": "gdb-crm-gov",
   "title": "CRMs at a government contractor: WinIT, Vantagepoint and what a capture CRM holds",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "topics": [
    "crmadmin"
   ],
   "order": 91,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "What WinIT and Deltek Vantagepoint are, what a government contractor's CRM tracks, and how to talk about its data quality, adoption, reporting and links to other systems.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What does a government contractor's CRM hold, and what would you watch as its focal point?",
     "p": "A government contractor's CRM, whether WinIT, Salesforce or Deltek Vantagepoint, tracks each opportunity from the first sign of need, through gate reviews, to award or loss. It holds the agency, contract vehicle, solicitation number, win probability (PWin) and whether we are prime or subcontractor. As its focal point I would watch data quality at each gate, who keeps records current, the reviews that run from it, and links to finance, proposal and market data systems.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "TechnoMile sells a CRM named WinIt, built on the Salesforce platform for small government contractors; its enterprise CRM is called Growth CRM, so ask whether a large contractor's WinIT is a TechnoMile product or its own system.",
      "Deltek Vantagepoint is an ERP for architecture, engineering and consulting firms, with CRM and pipeline features; Deltek's ERP for government contractors is Costpoint.",
      "A capture CRM's key fields are the agency, the contract vehicle, the solicitation and its dates, PWin, the capture stage and gate decisions, and the team of prime and subcontractors.",
      "Data quality means every field a gate needs is filled and current before the gate review, so the review runs from the CRM instead of from slides.",
      "Integration usually means market data coming in (such as GovWin IQ or SAM.gov) and awards going out to finance and project systems."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Leidos (bizops, card read 2026-12-23): the posting makes the analyst the Sector WinIT CRM focal point, improving data quality, user adoption, reporting and integration with other enterprise systems, and names WinIT, Salesforce and Deltek Vantagepoint; the card expects the panel to probe the CRM. Shift5 (bizops): the card expects a case on tracking a federal opportunity from capture to award in the CRM.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**How would you raise adoption of a CRM that people see as reporting overhead?** Run the weekly pipeline review from the CRM only, prefill records from market data so people type less, show each capture manager their own numbers, and cut fields nobody uses.",
      "**What data quality report would you build first?** Opportunities due for a gate review in the next 30 days with a gate field missing or not updated in 30 days, by owner, sent before each review.",
      "**Finance's award numbers and the CRM disagree. What do you check?** Whether both count the same thing (ceiling or funded value, the whole contract or our share), the dates, and awards never closed out in the CRM."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Treating a federal opportunity like a commercial deal with a close date. Awards move with the agency's schedule, so stage and gate dates matter more than a guessed close date.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Claiming WinIT experience you do not have. Say you have run Salesforce-style pipelines and would learn its screens quickly, because the data model is the same idea.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "**WinIT** is the name Leidos uses for its sector CRM. TechnoMile sells a CRM called WinIt: its page calls it a GovCon CRM made for small businesses, with AI opportunity and market intelligence, delivered on the Salesforce platform, and TechnoMile's CRM for larger companies is called Growth CRM. Whether a large contractor's WinIT is one of these or an internal system is not public, so it is a fair question to ask the panel.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Deltek Vantagepoint** is Deltek's ERP (enterprise resource planning: one system for projects, people and money) for architecture, engineering and consulting firms. Its CRM and pipeline part tracks clients, pursuits and pipeline forecasts next to project planning, staffing and billing. Deltek's ERP for government contracting, aerospace and defense is **Costpoint**, whose capture and contracts module links an opportunity to project financials.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "\"Pipeline and award numbers at a government contractor\" covers the capture process itself: gates, PWin, win plans and the weekly leadership update.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Leidos asks the analyst to be the focal point of its sector CRM for data quality, user adoption, reporting and integration with other enterprise systems, and its panel is expected to probe that. Shift5's card expects a case on tracking a federal opportunity from capture to award. Both need someone who can say what the CRM must hold and how to keep it true.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: what a capture CRM holds",
     "table": {
      "head": [
       "Field group",
       "Examples",
       "Why it matters"
      ],
      "rows": [
       [
        "Opportunity",
        "Agency, office, solicitation number, release and due dates",
        "Ties the record to the government's own documents"
       ],
       [
        "Vehicle and role",
        "Contract vehicle, prime or subcontractor, teammates",
        "Decides who can bid and our share of the revenue"
       ],
       [
        "Capture",
        "Stage, gate decisions and dates, PWin, capture manager",
        "Feeds the gate reviews and the weighted pipeline"
       ],
       [
        "Value",
        "Total value, our share, expected award date",
        "Feeds the forecast and finance's plans"
       ],
       [
        "Outcome",
        "Award or loss, winner, award amount, debrief notes",
        "Feeds win rate and lessons learned"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: four measures for a CRM focal point",
     "ul": [
      "**Data quality**: the share of opportunities with every field their gate needs, and the share updated in the last 30 days.",
      "**Adoption**: active users per week, and the share of pipeline changes made in the CRM rather than in slides.",
      "**Reporting**: the reviews that run straight from CRM reports, and the hours spent each week building them by hand.",
      "**Integration**: market data loaded without retyping, and awards matched to finance and project records."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a gate review check",
     "p": "Before a monthly gate review, 40 opportunities are due. A report finds 9 missing a field the gate needs (most often the vehicle or the PWin) and 6 more not updated in 30 days.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "So 15 of 40 (37.5%) are not ready. Sending each capture manager their own list 5 days before the review, and tracking that share every month, turns data quality into a number leadership can watch.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Adding fields to every gate until nobody fills them.",
      "Reporting pipeline at full value when the company is a subcontractor with a 30% share.",
      "Leaving lost opportunities open past their award date, which inflates the pipeline."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Pipeline and award numbers at a government contractor:** capture gates, PWin, win plans and federal award data",
      "**Public sector: budgets, contracts and deadlines:** how agencies fund, buy and set deadlines",
      "**Data quality and event tracking:** measuring data quality",
      "**When two numbers disagree:** when the CRM and finance disagree"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What is Deltek Vantagepoint, and what is Deltek's ERP for government contractors?",
     "a": "Vantagepoint is an ERP for architecture, engineering and consulting firms, with CRM and pipeline features. Deltek's ERP for government contracting is Costpoint."
    },
    {
     "q": "What should you ask the panel about WinIT, and why?",
     "a": "Whether it is a TechnoMile product or an internal system, which is not public. TechnoMile sells WinIt, on the Salesforce platform, to small contractors and Growth CRM to larger ones."
    },
    {
     "q": "How would you measure adoption and reporting as the CRM focal point?",
     "a": "Adoption: weekly active users and share of pipeline changes made in the CRM, not slides. Reporting: reviews run straight from CRM reports, and weekly hours spent building them by hand."
    }
   ],
   "sources": [
    {
     "title": "Growth Suite: Growth CRM and WinIt CRM (TechnoMile), read 2026-12-23",
     "url": "https://technomile.com/products/growth-suite",
     "why": "WinIt as a GovCon CRM for small businesses on the Salesforce platform; Growth CRM for larger firms"
    },
    {
     "title": "Deltek Vantagepoint (Deltek), read 2026-12-23",
     "url": "https://www.deltek.com/products/erp/vantagepoint/",
     "why": "ERP for architecture, engineering and consulting firms, with CRM and pipeline features"
    },
    {
     "title": "Costpoint capture and contracts management (Deltek), read 2026-12-23",
     "url": "https://www.deltek.com/products/erp/costpoint/contract-management/",
     "why": "Costpoint is Deltek's ERP for government contractors; capture linked to project financials"
    },
    {
     "title": "Growth Operations Analyst (Leidos posting), read 2026-12-23",
     "url": "https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824",
     "why": "The Sector WinIT CRM focal point; WinIT, Salesforce, Deltek Vantagepoint (saved copy)"
    }
   ]
  },
  {
   "id": "gdb-training",
   "title": "Customer training: one live session, a program, and proof of adoption",
   "roles": [
    "solutions",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "support": "more"
   },
   "topics": [
    "training"
   ],
   "order": 92,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to plan and run a 30 to 60 minute remote session on the learners' own cases, teach staff who never asked for the tool or who change often, build short modules, videos and battle cards, and measure the result with Kirkpatrick's four levels and product usage.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you plan and run a live training session for a customer's team, and how would you know it worked?",
     "p": "I plan from the customer's goal and run a 45-minute session: a short demo on their own case, 20 minutes of practice, and checks where everyone does a step. Within a day I send the recording and one task for the week, then come back two weeks later. I measure with Kirkpatrick's four levels: did they like it, can they do it, do they do it at work, and did the business number move.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Plan backward: the business result first, then what people must do to get it, then the session; Kirkpatrick Partners says to start with Level 4, Results.",
      "Give at least half the time to practice on the learners' own cases, and check by having everyone do a step, not by asking \"any questions?\"",
      "For staff who never asked for the tool, start from their own problem and the time it saves; for staff who change often, train their leads and keep 5-minute modules and a recorded library.",
      "Pick a format where people can talk and share screens: a Teams or Zoom meeting, not a Teams town hall or a Zoom webinar, where attendees join to watch.",
      "Prove adoption with usage, not attendance: active users of the trained feature, time to first value and tickets on that feature, before and after."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Solutions (implementation and fde families): OVHcloud's Product Enablement Engineer posting (read 2026-12-23) asks for webinars and workshops, short how-to videos, competitive battle cards, quizzes, and tracking of video views, battle card downloads and module completion, then impact on win rates; the group's hiring steps include a practical assessment if relevant to the role, and 4 of 12 similar enablement sources, most read only as search results, had a teaching session. Beam's Customer Success Manager posting (2026-12-22) names training among the levers for frontline staff, and its hands-on exercise is probably an adoption plan [inferred]. Evolv (posted 2026-12-18), iManage (2026-12-22) and Solen (2026-12-15) ask for live or virtual end-user training, Solen also for short training videos, and Maven Clinic (2026-12-10) for monthly employee webinars and a video library. Support: Cordance's Customer Support Specialist posting (2026-12-17) requires remote or live training in Teams or Zoom, and its card lists a mini training as a possible step [inferred]. Reports are thin either way, so the tags follow the postings.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Isn't a good survey score enough to show it worked?** No, a survey is Level 1, reaction. Level 2 is tasks in the session, Level 3 use of the trained feature 30 days later, Level 4 the customer's own number.",
      "**What if nobody turns on a camera or speaks?** Give tasks, not questions: \"Schedule a payment on practice invoice 1001 and post the confirmation number in chat.\" A poll works too. Silence after \"any questions?\" tells you nothing.",
      "**Someone asks a question you can't answer. What do you do?** Say I don't know yet, add it to a list everyone can see, and give a date: \"I'll answer in the follow-up note by Thursday.\" Then do it.",
      "**How would you train part-time staff who change from event to event?** Train the shift leads, who stay, to train each new crew. Give them 5-minute modules, one per task, a one-page guide at the work station, and track completion by person.",
      "**What goes on a battle card?** One competitor per card: their claim, our honest answer, trap-setting questions, proof points, and when we usually lose. One screen long, with an owner and a review date."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Running the whole session as a demo. People leave knowing what the tool can do, not how to do their own task.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Reporting attendance and a survey score as success. That is Kirkpatrick Level 1; the customer bought the tool for Level 4 results.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Choosing a Teams town hall or a Zoom webinar for a hands-on class. Attendees there can't share their screens or speak freely, so they can't practice with you.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Training once and leaving. Without a follow-up visit people slip back to the old way, and staff who join later never get trained.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Customer training teaches a customer's staff to do their own work in your product. A **session** is one live class, often 30 to 60 minutes on Teams or Zoom. A **program** is the set of sessions, short modules, videos and checks that a group goes through, often in an LMS (learning management system, a site that hosts courses and records who finished them). **Enablement** is the same work aimed at your own sellers, support and success staff, and it adds battle cards, short guides to competitors.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Training is the means and **adoption** is the goal: people use the product in their daily work, so the result the customer paid for happens. So you plan from that result, and you measure use afterward, not only how people liked the class. \"Teach me something in three minutes\" covers teaching rounds of 3 to 15 minutes, and \"Related jobs: architect, implementation, integration, delivery\" the enablement interview round; this subject covers a full session and a program.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Seven open applications name training. OVHcloud's Product Enablement Engineer posting asks for live or recorded webinars and workshops, short feature walk-throughs, battle cards, quizzes and practical exercises, and tracking of video views, battle card downloads and module completion, then impact such as win rates. Cordance's Customer Support Specialist posting asks you to lead virtual trainings and webinars and wants experience in Teams or Zoom. Beam, Evolv, iManage and Solen want success staff who train end users, from executives to frontline supervisors, remotely and on site; Solen also wants short training videos, and Evolv wants customers to finish its Evolv Academy learning paths and certifications. Maven Clinic runs monthly webinars for its clients' employees and a video library.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In the rounds it shows up three ways: a teaching session for a panel (enablement roles), a case or take-home that plans a rollout with training as one lever (likely at Beam [inferred]), and questions such as \"how would you train people who never asked for the tool?\"",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: plan and run one 45-minute remote session",
     "ol": [
      "Agree the goal with the customer's lead: the one or two tasks people must be able to do at the end, and the number that will show it worked, such as the share of invoices paid online.",
      "Learn the audience: their roles, what they do today and in which tool, and what annoys them. Ask for 3 real cases, with private data removed, to practice on.",
      "Set up a practice account with those cases loaded, a Teams or Zoom meeting (so people can talk and share their screens), a co-host to watch the chat, and the recording, which you announce at the start.",
      "Run the agenda in the table, and talk for no more than a third of the time.",
      "Check about every 10 minutes with a task: \"Pay invoice 1001 in the practice account, then post the confirmation number in chat.\" See who is missing and help them in a breakout room or right after.",
      "Park questions you can't answer on a list everyone can see, and promise each answer in the follow-up note, with a date.",
      "Within one working day, send the follow-up note: the recording, a one-page guide, the answers, the one task for this week, and the date of your follow-up visit.",
      "Two weeks later, look at usage by person, then visit or call: fix what blocks people, and help the few who never started."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Minutes",
       "Part",
       "What happens"
      ],
      "rows": [
       [
        "0 to 5",
        "Why",
        "Their problem in their words, what it costs them, and what they will be able to do by the end"
       ],
       [
        "5 to 15",
        "Show",
        "One task from start to end, on one of their own cases; no tour of every menu"
       ],
       [
        "15 to 35",
        "Do",
        "Everyone does the task on a practice case; results go in the chat; small groups in breakout rooms"
       ],
       [
        "35 to 42",
        "Ask",
        "Questions from the group, and the list of questions to answer later"
       ],
       [
        "42 to 45",
        "Next",
        "The one task for this week, where the guide is, and the follow-up date"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Teams and Zoom features that matter, as of December 2026",
     "table": {
      "head": [
       "Need",
       "Microsoft Teams",
       "Zoom"
      ],
      "rows": [
       [
        "People talk and practice",
        "A meeting: everyone can use voice, video, chat and screen sharing. Town hall attendees can watch and use Q&A, and chat if the organizer turns it on, but can't turn on mics or cameras",
        "A meeting: all participants can share their screens. Webinar attendees join view-only, in listen-only mode"
       ],
       [
        "Small-group practice",
        "Breakout rooms in a meeting, up to 50, set up by the organizer or a breakout rooms manager",
        "Breakout rooms in meetings; in webinars only with a Zoom Webinars Plus or Zoom Events license, which an admin turns on"
       ],
       [
        "Quick checks",
        "Polls (Microsoft Forms) added to the meeting, including quiz questions with a correct answer; results can be exported",
        "Polls and Q&A, with poll and Q&A reports after a webinar"
       ],
       [
        "Who came",
        "Attendance report for organizers and co-organizers: join and leave times, plus reactions, raised hands and cameras on; complete only after the meeting",
        "Attendee report with join and leave times and time in session; webinar reports go back 15 months"
       ],
       [
        "The recording",
        "Saved to the organizer's OneDrive, or SharePoint for a channel meeting; expires after 120 days by default unless the admin changes it",
        "Cloud recording captures the main session, not the breakout rooms"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Microsoft retired Teams live events on June 30, 2026, and moved large broadcasts to town halls; live events scheduled before then are supported through February 28, 2027. So if a customer's old guide says \"live event\", read it as town hall, and for hands-on training use a meeting.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Because a recording link can stop working, put a copy where the customer keeps its training, such as its LMS or SharePoint, and say where in the follow-up note.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: staff who never asked for the tool, and staff who change often",
     "p": "Frontline staff, the people who serve the public or the customer directly (caseworkers, nurses, venue screeners), are busy and were often told to use the tool. Start from their problem, not the product: \"You write up each visit at night; this drafts the note while you talk.\" Show the time saved on one of their own cases, let them try it on another, and come back within two weeks, in person if you can, when the first real problems show up. Ask their manager to open the session and say why it matters, and pick one respected person per team as a champion. Implementation delivery: test, go live, hand over covers users who resist a new system, as part of the rollout plan.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "When staff change often (part-time, seasonal or event crews), one big class doesn't last. Train the people who stay, such as shift leads, to train each new crew (train the trainer). Cut the content into modules of about 5 minutes, one per task, keep a recorded library, and put a one-page guide where the work happens. Track completion by person, in the LMS or a sheet, and watch a few people on the job, because a finished module doesn't prove they can do it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: design a program: objectives you can check, short modules, short videos",
     "ol": [
      "Write each learning objective as a task someone could watch the learner do, with a condition and a standard: \"Given an open invoice, schedule a payment for its due date in under 2 minutes.\" \"Understand payments\" can't be checked, so it can't be measured.",
      "Build one module per objective, 5 to 10 minutes: why it matters, a demo, an exercise and a 2 or 3 question check. Put the modules in the LMS so that completion is recorded.",
      "For a short how-to video, write a script first (the task, each click, what you say), keep it to one task and a few minutes, record with sample data at a readable size, and add captions.",
      "Check the captions before you publish. WCAG 2.2 (the W3C's web accessibility standard) makes captions for recorded video a Level A requirement; captions should show who is speaking and the sounds needed to follow, and captions that leave out dialogue count as a failure.",
      "End with a practical check, doing the task on a fresh case, not only a multiple-choice quiz. That is what OVHcloud's posting means by practical exercises to validate readiness, and what certifications such as Evolv Academy's record.",
      "Give each module an owner and a review date, and change it when the product changes; \"Related jobs: architect, implementation, integration, delivery\" covers keeping training current in its enablement topic."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: battle cards for sellers",
     "p": "A battle card is a short guide, one per competitor, that a seller or solutions engineer reads before or during a call. Klue, a company that sells software for making them, lists common card types: quick dismiss, why we win, why we lose, trap-setting questions, objection handling, feature comparison, pricing and company overview. It advises writing each point as fact, impact, act (the fact about the rival, why it matters to the buyer, what to do or say), and it calls keeping cards current the most important thing. That is vendor guidance, not a standard.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Part",
       "What to write",
       "Example (made up)"
      ],
      "rows": [
       [
        "Their claim",
        "What the competitor tells buyers",
        "\"We're 30% cheaper.\""
       ],
       [
        "Our answer",
        "A true reply tied to the buyer's need",
        "Their price leaves out setup and training; ours includes both"
       ],
       [
        "Traps to set",
        "Questions that make our strength matter",
        "\"Who will train your 200 new staff each season?\""
       ],
       [
        "Proof points",
        "Evidence a buyer can check",
        "A customer case study with the setup time in weeks"
       ],
       [
        "When we lose",
        "Deals not worth chasing",
        "Buyers who must run everything on their own servers"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Keep each card to one screen, with an owner and a review date, because a stale card gives sellers wrong answers in front of a buyer. Measure it the way OVHcloud's posting does: views or downloads first, then win rate in deals against that competitor. Objections, competitors and salespeople covers answering the objection in the call itself.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: measure it: Kirkpatrick's four levels, tied to usage",
     "p": "The Kirkpatrick Model, from Kirkpatrick Partners, judges training at four levels. It says to start planning with Level 4 and work back, and that the four levels are linked but not a straight line: a good Level 1 doesn't guarantee Level 4. Its Level 2 counts confidence and commitment as well as knowledge and skill. In 2026 it added the performance environment: conditions at work that help or block each level.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Level",
       "It asks",
       "What to measure"
      ],
      "rows": [
       [
        "1 Reaction",
        "Did they find it useful and relevant?",
        "A quick pulse check during the session and a 3-question survey at the end; attendance and time in session from the meeting report"
       ],
       [
        "2 Learning",
        "Can they do it, and are they confident and committed to doing it?",
        "Task results in the session; a practical check; one confidence question"
       ],
       [
        "3 Behavior",
        "Do they do it at work?",
        "Active users of the trained feature, by person, 30 days later; work still done the old way"
       ],
       [
        "4 Results",
        "Did the business number move?",
        "The customer's own number: time saved, invoices paid on time, renewal"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Product usage gives Levels 3 and 4 a number and a date: time to first value (days from the start until real use), weekly active users of the feature, and support tickets about it, each compared with the weeks before. Read tickets with care: in the first days, more how-to tickets can simply mean that people started. Kirkpatrick Partners also recommends leading indicators (early signs, such as weekly use) next to the lagging result (such as a quarter's numbers), so you can act before the quarter ends.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a 45-minute session for a billing team, and the numbers 30 days later",
     "p": "A made-up distributor starts an online invoice payment portal. Its 12-person accounts receivable team (the people who collect customer payments) took the session. The goal agreed with the finance manager: 40% of invoices paid online within 60 days, up from 10%.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Measure",
       "Level",
       "Before",
       "30 days after"
      ],
      "rows": [
       [
        "Survey: useful for my work (1 to 5)",
        "1",
        "none",
        "4.4"
       ],
       [
        "Scheduled a payment in the session",
        "2",
        "none",
        "11 of 12"
       ],
       [
        "Set up at least 1 customer payment plan at work",
        "3",
        "0 of 12",
        "9 of 12"
       ],
       [
        "Invoices paid online",
        "4",
        "10%",
        "27%"
       ],
       [
        "How-to tickets about payments, per week",
        "4",
        "6",
        "3"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Read it this way: they liked it and could do it (Levels 1 and 2), 9 of 12 now do it at work (Level 3), and the result is moving but short of 40% (Level 4). The follow-up visit goes to the 3 who haven't started, and to why some customers still pay by check. That report says more than \"training complete, 4.4 out of 5\".",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Teaching every feature instead of the one or two tasks people need this week.",
      "Practicing on an empty account, or on real customer data that should not be shown to a group.",
      "Recording without saying so at the start, or against the customer's rules.",
      "A follow-up note that is a wall of text, sent a week later.",
      "Counting completed modules as adoption; a finished module is not a changed habit.",
      "Putting only a Teams link in the note, which stops working when the recording expires.",
      "Using \"any questions?\" as the only check; silence is not understanding, least of all with cameras off."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**How long should a remote session be?** 30 to 60 minutes, for one or two tasks. If there is more to teach, I'd run two 45-minute sessions a week apart, so people practice on real work in between, rather than one long class.",
      "**What goes in the follow-up note?** Within a day: the recording link, the one-page guide, answers to the parked questions, the one task to do this week, and the date of the follow-up visit. Short enough to read on a phone."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Teach me something in three minutes:** teaching rounds of 3 to 15 minutes",
      "**Related jobs: architect, implementation, integration, delivery:** the enablement round: a teaching session, quizzes for sellers, keeping training current",
      "**Implementation delivery: test, go live, hand over:** train the trainers and users who resist, inside a rollout plan",
      "**AI at work: use cases, value and rules:** rollout in waves and enabled versus active users for an AI tool",
      "**Objections, competitors and salespeople:** answering a competitor's claim in the call",
      "**The mock demo:** the show part of a session",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** time to first value and use-case adoption"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Where does planning a training start, according to Kirkpatrick Partners?",
     "a": "With Level 4, Results: the business result first, then what people must do to get it, then the session itself."
    },
    {
     "q": "How do you win over frontline staff who never asked for the tool?",
     "a": "Start from their problem and the time it saves on one of their cases. Have their manager open the session, name a champion per team, and return within two weeks."
    },
    {
     "q": "How do you write a learning objective that can be checked?",
     "a": "As a task someone could watch the learner do, with a condition and a standard, such as scheduling a payment for its due date in under 2 minutes."
    }
   ],
   "sources": [
    {
     "title": "The Kirkpatrick Model (Kirkpatrick Partners), read 2026-12-23",
     "url": "https://www.kirkpatrickpartners.com/the-kirkpatrick-model/",
     "why": "The four levels, start with Level 4, linked but not linear, leading indicators"
    },
    {
     "title": "Switch from Microsoft Teams live events to town halls (Microsoft Support), read 2026-12-23",
     "url": "https://support.microsoft.com/en-US/teams/meetings/switch-from-microsoft-teams-live-events-to-town-halls",
     "why": "Live events retired June 30, 2026; town hall attendees can't use mics or cameras"
    },
    {
     "title": "Overview of meetings and events in Microsoft Teams (Microsoft Learn, updated 2026-07-16), read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/microsoftteams/overview-meetings-events",
     "why": "Meetings are for interaction by voice, video and chat; event types and sizes"
    },
    {
     "title": "Manage meeting attendance reports in Microsoft Teams (Microsoft Support), read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/teams/meetings/manage-meeting-attendance-reports-in-microsoft-teams",
     "why": "Who can see the report, what it holds, when it is complete"
    },
    {
     "title": "Manage Teams recording expiration policy (Microsoft Learn, updated 2026-08-31), read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-recording-expiration-policy",
     "why": "Recordings expire after 120 days by default; where they are stored"
    },
    {
     "title": "Manage breakout rooms in Microsoft Teams (Microsoft Support), read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/teams/meetings/manage-breakout-rooms-in-microsoft-teams",
     "why": "Up to 50 breakout rooms, created by organizers or breakout rooms managers (read as a search result summary)"
    },
    {
     "title": "Poll attendees during a Teams meeting (Microsoft Support), read 2026-12-23",
     "url": "https://support.microsoft.com/en-us/forms/poll-attendees-during-a-teams-meeting",
     "why": "Polls app, quiz questions with a correct answer, exportable results (read as a search result summary)"
    },
    {
     "title": "Comparing meeting and webinar licenses (Zoom Support), read 2026-12-23",
     "url": "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062404",
     "why": "Meeting participants can share screens; webinar attendees are view-only and listen-only"
    },
    {
     "title": "Enabling or disabling webinar breakout rooms (Zoom Support), read 2026-12-23",
     "url": "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057840",
     "why": "Webinar breakout rooms need certain licenses and an admin setting"
    },
    {
     "title": "Generating webinar reports (Zoom Support), read 2026-12-23",
     "url": "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066245",
     "why": "Attendee, polling, Q&A and survey reports; 15 months kept"
    },
    {
     "title": "Understanding Success Criterion 1.2.2: Captions (Prerecorded) (W3C WCAG 2.2), read 2026-12-23",
     "url": "https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html",
     "why": "Captions for recorded video are Level A; speakers and sounds; omissions fail"
    },
    {
     "title": "Sales Battlecards 101 (Klue, 2026-04-01), read 2026-12-23",
     "url": "https://klue.com/blog/competitive-battlecards-101",
     "why": "Vendor guidance: card types, fact, impact, act, keeping cards current"
    },
    {
     "title": "Product Enablement Engineer (OVHcloud US posting), read 2026-12-23",
     "url": "https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer",
     "why": "Webinars, videos, battle cards, quizzes, adoption and impact tracking"
    },
    {
     "title": "Customer Support Specialist (Cordance posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/cordance/jobs/5513751008",
     "why": "Virtual training and webinars in Teams or Zoom"
    },
    {
     "title": "Customer Success Manager (US) (Beam posting), read 2026-12-23",
     "url": "https://jobs.ashbyhq.com/beam-up/66ffad68-9106-4a5b-a6a6-278d51a1cae1",
     "why": "Training as a lever for frontline staff, remote and on site"
    },
    {
     "title": "Customer Success Manager, Sports & Entertainment (Evolv posting), read 2026-12-23",
     "url": "https://apply.workable.com/evolv-technology/j/761ECA3985",
     "why": "Virtual and onsite training, Evolv Academy learning paths and certifications"
    },
    {
     "title": "Customer Success Representative (Solen Software Group posting), read 2026-12-23",
     "url": "https://solen-software-group.breezy.hr/p/3e0823d67f0b-customer-success-representative",
     "why": "Train customer staff; write how-to guides and record short training videos"
    },
    {
     "title": "Customer Success Manager, Closing Folders (iManage posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/imanage/jobs/4563437009",
     "why": "Webinars, demos and training for end users"
    }
   ]
  },
  {
   "id": "gdb-renewals",
   "title": "Owning a book of accounts: the first 90 days, renewals, whitespace and board-run customers",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "renewals"
   ],
   "order": 93,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to take over a book with a 30-60-90 day plan, keep several contacts per account, run renewal, price increase and downsell talks against a retention target you own, find and size whitespace, hand a qualified lead to sales, and renew customers that decide through boards and budget cycles.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What would you do in your first 90 days with a new book of accounts?",
     "p": "In my first 30 days I sort the book by renewal date, revenue and health, meet the largest and riskiest accounts first and log every risk. By day 60 every renewal due within 120 days has a plan, and each key account has at least three contacts, including the signer. By day 90 I start expansion talks, build a whitespace table of products clients don't own yet, and report a forecast I'd defend.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Sort the book on renewal date, revenue and health, and spend time where the most revenue is at risk soonest.",
      "Multi-thread each key account: the champion, the economic buyer, daily users and procurement, so that one departure doesn't end the relationship.",
      "Work back from the renewal date: a risk check at about 120 days, a plan and any price talk at 90, the quote at 60, signature by 30; these are company and vendor practices, not a standard.",
      "Whitespace is a table of accounts by the products or programs they own; size each gap in dollars, then qualify it before you call it pipeline.",
      "Customers run by boards, such as REALTOR associations and the MLSs they own, decide on their board calendar and budget year, so plan the renewal from that calendar."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Implementation family (role solutions): UserGems' Customer Success Manager posting (updated 2026-12-18) wants a new CSM managing the book against a net retention target by day 60, finding whitespace and upsell, and building mutual action plans; a 2026 candidate reported a mock account review as the work sample. Penn Foster's Client Success Manager posting (2026-11-12) scores net revenue retention, renewal performance, churn exposure, multi-threaded relationships, account plans and forecast accuracy; a mock business review or 30-60-90 plan is possible [inferred]. Lone Wolf's CSM, MLS and Associations posting (2026-11-11) asks for renewal risks surfaced early, with governance processes, budget cycles and formal reviews in mind, and for presenting to boards; its hiring manager round probably tests portfolio work [inferred]. Maven Clinic's Client Success Operations Manager posting (2026-12-10) asks you to surface qualified leads across the book, partner with Sales on whitespace and carry a revenue target; its hiring manager round probably tests commercial sense [inferred].",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**How do you raise a price increase?** In a call about 90 days out, before the quote, with the reason and value in their numbers. Offer a choice, such as a longer term for a smaller increase.",
      "**A customer asks to drop to a cheaper tier at renewal. Do you fight it?** Find out why first: fewer staff, low use or budget. If the higher tier sits unused, a smaller renewal beats losing them; agree what would bring them back up.",
      "**Which number do you own, NRR or GRR?** It depends, so I ask. UserGems gives its CSMs a net retention target, which includes upsell; where sales owns upsell, a CSM may carry only gross retention, the revenue kept.",
      "**How would you know that a key contact left?** Bounced emails and a silent sponsor are late signs. Check the contacts on your top accounts every month; UserGems sells a tool that alerts the owner when a champion leaves.",
      "**When do you hand an opportunity to sales?** When it is qualified: a need in their words, a person who wants to talk, a time frame. Then I log it and introduce the account executive with my notes."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Treating every account the same. A $400,000 account renewing in 70 days needs more of your time this month than a small, happy one renewing next year.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Knowing only the champion. When that person leaves, nobody at the customer knows you or the value you bring.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Starting the renewal 30 days out with a quote. Any risk or price change found then has no time to be fixed, and a board-run customer may have set its budget months ago.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling whitespace pipeline. Whitespace is what clients could buy at list price; pipeline is qualified interest with a person and a date.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **book of business** (or book of accounts) is the set of customer accounts one person owns, with their contract values and renewal dates. A customer success manager (CSM) who owns a book usually carries a number: a renewal rate or a retention target, sometimes with an upsell target. The work has three parts: keep the accounts (renewal), help them use and buy more (expansion), and find what else they could buy (whitespace).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Net and gross revenue retention (NRR and GRR) measure how the book did; B2B SaaS: seats, usage and outcome prices and Metric definitions and SaaS numbers define them and give benchmarks. \"An account at risk: low adoption, a quiet customer, a lost champion\" covers one account at risk and a lost champion, \"Many accounts at once: where your week goes\" covers your week, and \"Customer success and onboarding\" gives GitLab's renewal timeline. This text adds the first 90 days with a new book, contact maps, the renewal talks themselves, whitespace, passing a lead to sales, and customers run by boards.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Four open applications put a number on this work. UserGems expects a new CSM to take over some customers by day 30 and, by day 60, to manage the book against a net retention target and find whitespace and upsell; the posting also names mutual action plans. Penn Foster's score sheet lists net revenue retention and renewal performance, churn exposure, multi-threaded relationships, account plans and forecast accuracy. Maven Clinic wants someone to surface qualified leads across its book of employer clients, work with marketing and sales on whitespace, and carry a revenue target. Lone Wolf sells to MLSs and REALTOR associations and wants renewal risks surfaced early, with their governance, budget cycles and formal reviews in mind, and presentations to boards.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The rounds test it with a mock account review or presentation (UserGems, reported in 2026), probably a hiring manager who probes portfolio work or commercial sense (Lone Wolf, Maven [inferred]), and probably a mock business review or a 30-60-90 plan (Penn Foster [inferred]). Expect \"walk me through your first 90 days with our book\" and \"how would you hit your retention number?\"",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the first 90 days with a new book",
     "p": "No standard sets this plan. UserGems' posting gives its own ramp (some customers by day 30, the book and its target by day 60), and vendor guides work back from renewal dates in the same spirit. A plan with an output and a number for each period is what a presentation round can judge.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Days",
       "Do",
       "Output"
      ],
      "rows": [
       [
        "1 to 30",
        "Read every account: contract value, renewal date, health score, open tickets, the last meeting notes. Sort by renewal date, revenue and health. Meet the largest and the riskiest first, with the previous owner if you can.",
        "A ranked list, and a risk log: account, risk, evidence, next step, date"
       ],
       [
        "31 to 60",
        "Make a plan for every renewal in the next 120 days. Add contacts until each key account has at least three, including the person who signs. Agree goals with each top account.",
        "Renewal plans, a contact map per account, a first forecast"
       ],
       [
        "61 to 90",
        "Start expansion talks where use is high. Build the whitespace table. Report the retention forecast, the risks and the openings you found.",
        "A forecast you would stand behind, and qualified leads for sales"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In a presentation round, show the ranked list and two or three accounts in depth rather than all of them, and say what you would hand to a shared program, such as webinars, if the book grew.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: several contacts per account, and when the champion leaves",
     "p": "Multi-threading an account means having working relationships with several people at the customer, not one. For each key account keep a contact map: the **champion** (who wants you to succeed and argues for you inside), the **economic buyer** (who signs and controls the money), daily users (who know whether it works) and, where they matter, procurement, IT or security, and an executive sponsor. Note for each what they care about, when you last talked, and whether they are for you, neutral or against.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Role",
       "What they need from you",
       "Talk about"
      ],
      "rows": [
       [
        "Champion",
        "Wins to show their boss",
        "Results, plans, problems before they spread"
       ],
       [
        "Economic buyer",
        "Proof the money was well spent",
        "The business result in their numbers, once or twice a year"
       ],
       [
        "Daily users",
        "A tool that works for their task",
        "Training, fixes and tips"
       ],
       [
        "Procurement",
        "Clean paperwork on time",
        "Contract dates, terms and approval steps"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "When a champion leaves, act that week; \"An account at risk: low adoption, a quiet customer, a lost champion\" gives the steps. UserGems, one of the employers, sells a tool that alerts the account owner when a champion leaves a customer or a new executive arrives, and that finds missing stakeholders to add to the CRM (customer relationship management system, where accounts and contacts live). Two lessons for the interview: build the map before anyone leaves, and follow the former champion to the new company, where they may buy again.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: renewal and expansion talks against a number you own",
     "p": "Work back from the renewal date. GitLab's public handbook (see \"Customer success and onboarding\") starts planning 4 months ahead, and Vitally's renewal template has the CSM ask \"would you renew today?\" of accounts within 90 days of renewal, then flags the account if no answer is recorded within 30 days. Those are company and vendor practices, not a standard, so use your employer's calendar if it has one.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Days before renewal",
       "Step"
      ],
      "rows": [
       [
        "120",
        "Risk check: usage, health, contacts, open problems. Ask the champion early how the renewal looks"
       ],
       [
        "90",
        "Renewal plan with the account executive or renewals manager: who signs, what paperwork, any price change. Raise a price increase now, in a call. Start a mutual action plan"
       ],
       [
        "60",
        "Proposal and quote; agree the terms and the steps to signature with the customer"
       ],
       [
        "30",
        "Signature, purchase order and approvals. Nothing new should come up now"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **mutual action plan** is a shared list of the steps to the signature, each with an owner on both sides and a date, built backward from the customer's date. Sales software vendors describe it. UserGems' posting uses the term more broadly, for plans that drive customer success.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Price increase.** Say it before the quote, in a call, with the reason and the value in their numbers (\"your team paid 2,400 invoices online this year\"). Offer a choice where you can, such as a longer term for a smaller increase. A surprise increase in a quote 30 days out invites a delay or a request for proposals.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Downsell.** When a customer wants fewer seats or a lower tier, find out why first: fewer staff, low use, budget, or, in 2026, AI tools doing part of the work (B2B SaaS: seats, usage and outcome prices explains seat compression). If the seats are unused, a smaller renewal keeps the customer: it costs gross retention only the cut, where churn would cost all of it. Agree what would bring the seats back, such as a second team going live.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Expansion.** Bring it as a fix for something they told you, with numbers, and let the account executive or the expansion team handle the price. If you own a net retention target, expansion is part of your number, so track it like the renewals.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: whitespace: who lacks what, in dollars",
     "p": "Whitespace analysis is a table of your accounts against the products or programs you sell. Each empty cell is whitespace: something the client could buy and doesn't. Maven Clinic's and UserGems' postings both ask for it, but no standard defines the method, so say how you sized it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "List the accounts in rows and the products or programs in columns, and mark what each one owns.",
      "Price each empty cell: the client's size (seats, employees or members) times the list price per unit, for a year.",
      "Sort the gaps by dollars, then check fit: does the client have the need, a budget date, and a person who would want it?",
      "Qualify the top ones before they count. Whitespace is potential at list price, not pipeline.",
      "Bring the top few to sales, and the rest to marketing for a campaign."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: qualify a lead you find, and hand it to sales",
     "p": "A lead that customer success finds is often called a CSQL (customer success qualified lead). Gainsight, a customer success software vendor, defines it as potential expansion identified by customer success, and its lead owner is usually a sales counterpart. Its documentation also says to agree with sales and marketing, before you start, how leads are routed and how they become opportunities. That is one vendor's setup, but the idea is common.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Qualify before you hand off, in plain words: what problem would this solve, who would use it, who decides and pays, and when? \"Discovery call and mock demo\" covers BANT and MEDDPICC for deeper qualification. Hand it off when there is a real need, a person who wants to talk and a time frame. Then log it, introduce the account executive with your notes, and stay close, because a new product that the customer doesn't use becomes next year's renewal risk. CRM data: duplicates, clean records and safe bulk changes covers converting a lead in Salesforce, and Territories, lead routing and sales capacity who gets it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: customers run by boards: MLSs and REALTOR associations",
     "p": "A multiple listing service (MLS) is a shared database in which real estate brokers in an area share their listings under common rules; NAR (the National Association of REALTORS) says there are hundreds of them. NAR's 2024 handbook on MLS policy is written for MLSs that are committees of REALTOR associations and for MLSs owned by one or more associations, so many MLS customers answer to an association board. Lone Wolf, one of the employers, sells to both.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "That changes the renewal. Staff may not be able to sign alone: a board or committee approves, often only at set meetings, inside a budget set before the fiscal year starts, and some contracts go through a formal review or a request for proposals (an RFP, a formal call for bids from vendors, which Proof of concept, business case and questionnaires covers).",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "Learn the calendar at the start: the fiscal year, the month the budget is set, board and committee meeting dates, and whether the contract requires a formal review or an RFP.",
      "Plan back from the budget meeting, not from the contract end date. If the board sets the budget in March for a year that starts in July, the case must reach staff by February.",
      "Give staff a board-ready pack: results for members (use, time saved, support), next year's price and why, and the risks of a change.",
      "Remember the members: Lone Wolf's posting says these customers are judged both by their own health and by the value they deliver to their members.",
      "If an RFP comes anyway, treat it as a renewal you can still win: answer every requirement and show the results already delivered."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: clients that buy for their employees: Maven Clinic",
     "p": "Maven Clinic sells women's and family health programs to employers and health plans, more than 2,300 of them, its posting says. Its employer page lists Fertility & Family Building, Maternity & Newborn Care, Parenting & Pediatrics, and Menopause & Midlife Health, plus program extensions such as Maven Wallet. The posting names the client stakeholders as HR, Benefits and Finance, and two of the four testimonials on its employer page come from benefits directors.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "So the book is a set of employers, the users are their employees, and the numbers a client watches are about its people: the enrollment rate (employees enrolled divided by employees eligible) and engagement, such as attendance at the monthly webinars that Maven's posting asks you to analyze. Whitespace is the programs a client doesn't offer yet. Ask each client when its benefits year starts and when it decides on changes, because a new program has to fit that calendar, as a renewal at an association has to fit the board's.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: whitespace for five employer clients, in dollars (made up)",
     "p": "A made-up family health benefits vendor sells four programs to employers, priced per eligible employee per month. The prices are invented: Fertility $4, Maternity $3, Parenting $2, Menopause $2.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Client (employees)",
       "Owns",
       "Lacks",
       "Whitespace per year"
      ],
      "rows": [
       [
        "Acme Foods (2,000)",
        "Fertility, Maternity",
        "Parenting, Menopause",
        "2,000 x $4 x 12 = $96,000"
       ],
       [
        "Birch Bank (5,000)",
        "Maternity",
        "Fertility, Parenting, Menopause",
        "5,000 x $8 x 12 = $480,000"
       ],
       [
        "Cedar Health Plan (1,500)",
        "All four",
        "None",
        "$0"
       ],
       [
        "Delta Tools (800)",
        "Fertility",
        "Maternity, Parenting, Menopause",
        "800 x $7 x 12 = $67,200"
       ],
       [
        "Elm School District (3,000)",
        "Fertility, Maternity, Parenting",
        "Menopause",
        "3,000 x $2 x 12 = $72,000"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Total whitespace: $715,200 a year at list price. Birch Bank is two thirds of it, so it comes first, but only after a fit check: do its employees fit the programs, when does its benefits year start, and who on its benefits team would want to talk? Elm's gap is one program; if menopause support came up in a client meeting, it is the easiest lead to qualify. Say that the total is potential, not pipeline.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "A 30-60-90 plan with activities but no outputs or numbers.",
      "Letting the previous owner leave before a call to hand over the top accounts.",
      "Quoting retention without saying gross or net, and over which period.",
      "Pushing an upsell at an account with low use; fix adoption first, or this year's upsell becomes next year's downsell.",
      "Assuming the person you meet can sign. Ask early who approves, and when.",
      "Fighting every downsell; losing a customer over 20 unused seats turns a small contraction into churn."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What's in your 30-60-90 day plan for a new book?** Days 1 to 30: read every account, meet the largest and riskiest, log risks. Days 31 to 60: plans for renewals due within 120 days, three contacts per key account. Days 61 to 90: expansion talks and a forecast I'd defend.",
      "**How is renewing an association different?** Staff often can't sign alone. A board or committee approves at set meetings, inside a budget set months ahead, sometimes after a formal review or an RFP. So I learn their calendar first and give staff what the board needs."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**In the same topic:** one account at risk, a lost champion, many accounts at once, business reviews",
      "**Customer success and onboarding:** GitLab's renewal timeline and its expansion signals",
      "**B2B SaaS: seats, usage and outcome prices:** NRR and GRR definitions, medians and seat compression",
      "**Metric definitions and SaaS numbers:** retention formulas and the kinds of churn",
      "**HR and benefits data: recruiting funnels, headcount plans and enrollment:** the eligibility file behind enrollment numbers, how enrollment and engagement rates are counted, and when open enrollment moves them",
      "**Discovery call and mock demo:** qualifying with BANT and MEDDPICC",
      "**CRM data: duplicates, clean records and safe bulk changes:** leads, contacts, accounts and converting a lead",
      "**Territories, lead routing and sales capacity:** who gets a new lead",
      "**Proof of concept, business case and questionnaires:** requests for proposal and security questionnaires"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "On what timeline do you work back from a renewal date?",
     "a": "A risk check at about 120 days, a plan and any price talk at 90, the quote at 60, signature by 30: company and vendor practice, not a standard."
    },
    {
     "q": "How do you put a dollar figure on whitespace?",
     "a": "For each product or program a client lacks, multiply the client's size (seats, employees or members) by the list price per unit, for a year."
    },
    {
     "q": "Why does a renewal with a board-run customer, such as a REALTOR association, start from its calendar?",
     "a": "Staff may not be able to sign alone: a board approves, often only at set meetings, within a budget set before the fiscal year. Plan back from the budget meeting."
    }
   ],
   "sources": [
    {
     "title": "Customer Success Manager (UserGems posting, updated 2026-12-18), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/usergems/jobs/5353624004",
     "why": "Ramp plan, net retention target, whitespace, mutual action plans, several decision makers"
    },
    {
     "title": "Client Success Manager, Veterinary Vertical (Penn Foster Group posting), read 2026-12-23",
     "url": "https://jobs.dayforcehcm.com/en-US/pennfostercarrus/PENNFOSTERGROUPCAREERSITE/jobs/4688",
     "why": "Scorecard: NRR, renewals, churn exposure, multi-threaded relationships, account plans, forecast"
    },
    {
     "title": "Customer Success Manager, MLS and Associations (Lone Wolf posting), read 2026-12-23",
     "url": "https://jobs.lever.co/lwolf/fea7dc03-ad94-4b84-91f7-8e2f93b50ace",
     "why": "Governance, budget cycles, formal reviews, boards, member value"
    },
    {
     "title": "Client Success Operations Manager (Maven Clinic posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/mavenclinic/jobs/8981446002",
     "why": "Qualified leads, whitespace, revenue target, HR, Benefits and Finance stakeholders, 2,300+ clients"
    },
    {
     "title": "Maven for employers (Maven Clinic), read 2026-12-23",
     "url": "https://www.mavenclinic.com/for-employers",
     "why": "Program names, program extensions, client testimonials"
    },
    {
     "title": "Overview of CSQL (Gainsight Support, updated 2026-12-01), read 2026-12-23",
     "url": "https://support.gainsight.com/docs/overview-of-csql",
     "why": "Definition of a CSQL, the sales lead owner, agreeing routing with sales first (vendor guidance)"
    },
    {
     "title": "Would you renew today? playbook (Vitally), read 2026-12-23",
     "url": "https://www.vitally.io/product/blueprint-templates/would-you-renew-today",
     "why": "Accounts within 90 days of renewal; risk flag if no answer in 30 days (vendor guidance)"
    },
    {
     "title": "UserGems for customer success (UserGems), read 2026-12-23",
     "url": "https://www.usergems.com/solutions/customer-success",
     "why": "Alerts when champions leave or new executives arrive; finding missing stakeholders"
    },
    {
     "title": "MLS and online listings: how they work (National Association of REALTORS), read 2026-12-23",
     "url": "https://www.nar.realtor/mls-online-listings",
     "why": "What an MLS is; hundreds of MLSs; common rules"
    },
    {
     "title": "Handbook on Multiple Listing Policy, 2024 (National Association of REALTORS), read 2026-12-23",
     "url": "https://www.nar.realtor/sites/default/files/documents/handbook-on-mls-policy-2024-06-28.pdf",
     "why": "MLSs as association committees or association-owned companies (read as a search result summary)"
    },
    {
     "title": "The Sales Team's Guide to Using Mutual Action Plans (Salesforce blog), read 2026-12-23",
     "url": "https://www.salesforce.com/blog/sales/mutual-action-plan/",
     "why": "What a mutual action plan holds (vendor guidance, read as a search result summary)"
    }
   ]
  },
  {
   "id": "gdb-legacy",
   "title": "Moving data off a legacy system: discovery, field maps, patient matching and mainframe files",
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more"
   },
   "topics": [
    "legacymove"
   ],
   "order": 94,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How a migration runs as a project, from the inventory of what the old system does to the proof that nothing was lost, with two special cases: clinic records moving between EHRs, and COBOL mainframe files.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you approach moving a client's data off a legacy system?",
     "p": "A migration is a project: inventory the old system, write a field map, check the old data, rehearse loads until they reconcile, then switch over with a way back. Prove nothing was lost with row counts and money sums by key on both sides, plus a hand-checked sample. Clinic records add patient matching, where a wrong merge mixes two people's charts. Mainframe files add decoding: the COBOL copybook gives each field's position and type.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Discovery comes first: for each client, list the features, settings, custom fields, reports, files, integrations, letters and volumes it uses on the old platform, and give each a status on the new one: same, different, workaround or gap.",
      "The field map is the contract between the teams: for every target field, the source field, the rule, the value to use when the source is empty, the code map, an owner and any question still unanswered.",
      "Reconcile at three levels: row counts, sums of every money field by key or month, and 20 to 50 records that someone who knows the old system checks by hand, because counts can match while rows are wrong.",
      "When the target cannot undo an import, as with DrChrono's, rehearse the whole load on a test copy, load from a staging area with keys that make a rerun safe, and agree the point of no return in advance.",
      "Match patients with exact rules or a score over name, date of birth, sex, address, phone and old identifiers, and send the uncertain middle to a person: a false match writes one patient's data into another's chart."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Machinify, Migration Discovery Analyst, applied by 2026-12-23 (report dated 2026-12-22), family implementation: the job moves the merged companies' clients from their legacy platforms onto the Machinify Platform, and the card marks the hiring manager round (discovery and requirements), a possible work sample (such as mapping legacy fields) and migration and data readiness as More important [inferred from the posting, read 2026-12-18]. Oddball, Integration Engineer, applied by 2026-12-23, family implementation: the card's technical interview covers integrations, REST and data files, and the posting asks for data mapping and ingestion of CMS data files to help replace legacy Medicare claims processing, with COBOL or mainframe experience a plus [inferred from the posting, read 2026-12-23]. So More important for solutions. EverHealth, Data Engineer, applied by 2026-12-23, family data-eng: the card's likely technical question is the design of a load for a new practice's export from its old EHR, with pushes on a file sent twice, two patients who share a name and date of birth, and an import that cannot be undone [inferred from the posting and DrChrono's import FAQ, last modified 2025-01-14]. So More important for data-ai. The REDEFINES and OCCURS part and the decoding exercise are Less important: only Oddball names COBOL, as a plus, and no round is known to ask for code on mainframe files.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**The contract and the legacy data disagree. Which one wins?** Neither, yet. Record both with their sources, and log a client question with an owner and a date. Data shows what happens, the contract what was promised; the client decides.",
      "**How do you prove the migration lost nothing?** Counts per table and client, money sums by month, keys on one side only or more than once, then 20 to 50 records someone who knows the old system checks.",
      "**The import cannot be undone. How do you protect the clinic?** Rehearse the whole load in a test account, get the clinic's sign-off, back up first, load in small identifiable batches, and stop at the first batch that fails reconciliation.",
      "**Two patients share a name and a date of birth. Merge them?** Not on those two fields alone. Compare sex, address, phone and the old chart number; if the evidence is mixed, put the pair on the clinic's review list.",
      "**What do you ask for before you read a mainframe file?** The copybook, the record format and length, the code page (such as 037), a sample file with known totals, and someone who can explain each kind of record and code.",
      "**How do you find the gaps between the old system and the new one?** I go through the old system with the people who use it, step by step: as it runs today (as-is) and as it should run in the new one (to-be). Each step and feature gets a status: the same, different, a workaround or a gap. For a gap, the product team adds the feature, or we change the process. Each decision gets an owner."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"Counts match, so the data is right.\" A missing row and a duplicated row cancel out in a count. Compare sums and keys as well.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Convert the whole file from EBCDIC to ASCII first.\" That corrupts packed decimal and binary fields. Decode each field by its type, and only the text fields with a code page.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Match patients on name and date of birth.\" Twins, common names and typing errors make false matches. Use more fields, and send unclear pairs to a person.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"We can clean it up after go-live.\" When the target cannot remove an import, a bad load stays. Rehearse, reconcile and get sign-off before the real load.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **legacy system** is an old system that still runs part of the business. A **migration** moves its data, and the way people work with it, to a new system, and then turns the old one off. The data move is the visible part. Most of the risk sits in what nobody wrote down: a custom field that drives a letter, a nightly file another team depends on, a code that means two things.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The three applications here show three versions of the same project. After a merger, one company moves many clients from several old platforms onto its own (Machinify). A clinic moves its records from one EHR to another (EverHealth, whose DrChrono EHR imports new practices). A team replacing legacy Medicare claims processing for CMS (the Centers for Medicare and Medicaid Services) has to read old files and map their records into modern formats (Oddball).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Other topics cover the neighbors: Database changes moves a database between engines, A web app that stays up plans the switch of a running system with a rehearsal and a way back, and Implementation delivery: test, go live, hand over covers test plans, go-live and hand-over. This subject adds what comes before and around the data: the inventory, the field map, reconciliation, patient matching and old file formats.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Machinify's posting describes this work closely: discovery from questionnaires, contracts, written procedures, legacy system data and meetings; catching what is missing or contradicts another source; writing client, data engineering and configuration requirements; finding what the platform cannot do yet and writing a workaround; and Jira tickets for configuration, data engineering, defects and feature requests, each linked to a client requirement. It also asks for mail room readiness and checks of letters after go-live. Expect to be asked how you run discovery and how you turn two sources that disagree into a requirement.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Oddball's posting asks for data mapping and ingestion of CMS data files, REST APIs, pipelines on AWS and troubleshooting of data issues during testing, to help replace legacy Medicare claims processing. COBOL or mainframe experience is a plus. If you have never read a copybook, knowing how one works turns that gap into a short, honest answer.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "EverHealth's posting asks for pipelines that take in data from EHR systems and other sources. DrChrono's import FAQ sets hard rules: some data types cannot move, likely duplicates are skipped, and imported records cannot be removed. A load design that ignores those rules fails the follow-up questions.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the project, step by step",
     "ol": [
      "**Inventory.** For each client or site, list what the old system does for it: features and settings in use, custom fields, reports, files and integrations in and out, letters and templates, schedules, volumes and who uses each. Sources: questionnaires, contracts, written procedures, the old system's data and configuration, and meetings. Note where each fact came from.",
      "**Fit and gap.** Give every item a status on the new platform: the same, different (a setting or training), a workaround (a manual step for now) or a gap (a feature request to the product team). Machinify's posting asks for exactly this, plus early requirements for Product.",
      "**Field map.** For every target field, write the source, the rule and an owner, and keep unanswered questions in the same document. Every engineer builds from it and every tester tests against it.",
      "**Check the old data.** Count rows, empty values, distinct values, ranges and duplicates per field before you trust the field map. The old data shows what really happens, which is often not what the documents say.",
      "**Test loads.** Load a copy into a test environment, reconcile, fix the map and repeat. The last rehearsal, often called a mock cutover, runs the real steps on full data with the real timings.",
      "**Cutover.** Freeze changes in the old system, back up the target, run the final load, reconcile, and decide go or no-go against limits agreed in advance. Until the point of no return (the step after which going back costs more than going on), the way back is to keep using the old system.",
      "**After go-live.** Watch the first run of each file, report and letter (Machinify's posting asks for letters to be checked for accuracy after go-live), keep the old system read-only for questions, and close the open items before it is turned off."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the field map: one row per target field",
     "p": "A **field map** (also called a mapping document or source-to-target map) says, for every field in the new system, where its value comes from and how. It is the contract between the analyst, the engineers who build the load and the client who signs off.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Column",
       "What it holds",
       "Example"
      ],
      "rows": [
       [
        "Target",
        "Table and field in the new system, with type and length",
        "`claim.paid_amount`, decimal with 2 places"
       ],
       [
        "Source",
        "File or table and field; for a fixed-length file, the byte positions",
        "`PAID-AMT`, bytes 19 to 22 of the claim record"
       ],
       [
        "Rule",
        "The transformation, in words a tester can check",
        "Packed decimal with 2 implied decimal places"
       ],
       [
        "Empty or bad value",
        "The value to use, or reject the row to an error report",
        "Empty: reject. Never default money to 0"
       ],
       [
        "Code map",
        "Each old code and its new value",
        "A to open, C to closed, X to void; blank is still unanswered"
       ],
       [
        "Owner and status",
        "Who decides, and draft, agreed or tested",
        "Client finance lead; agreed 2026-12-10"
       ],
       [
        "Unanswered question",
        "What is not known yet, with a due date",
        "Does status P mean pending or paid? Due 2026-12-30"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Write rules a tester can check. \"Clean up the status\" cannot be tested; \"A to open, C to closed, X to void, anything else to the error report\" can. Keep an ID mapping table (old ID to new ID) for every record you load, so anyone can trace a new record back to the old one.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: check the old data, load it, and reconcile",
     "p": "**Data profiling** means measuring what each column really holds before you map it: row count, share of empty values, number of distinct values, the 10 most common values, minimum and maximum, and values that break the expected format (text in a number field, dates in the future, codes missing from the code map). Run it in SQL on a staging copy. Each surprise becomes a rule in the field map or a question for the client.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Load in layers.** Land the files untouched in a staging area (a holding place that keeps files and raw tables exactly as they arrived), validate them against the spec, transform, and only then load the target. Give every row its old ID and a batch ID. Make the load safe to run twice: insert or update on the old ID (an upsert) instead of a plain insert, so a rerun after a failure updates rows instead of adding them again. Data pipelines: load, schedule, repair explains reruns and backfills.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Reconcile** at three levels. Counts: rows per table, per client and per month on both sides. Sums: every money column, by the same groups. Keys: IDs found on only one side, or more than once on one side. Then a sample: 20 to 50 records that a person who knows the old system opens on both sides and compares field by field, including the hard cases (refunds, merged patients, records with long notes). When two numbers disagree covers how to explain a gap.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Tools work the same way. AWS DMS validation, for example, compares each source row with its target row by primary key and reports rows that differ, rows missing from the target and rows missing from the source. It needs a primary key or a unique index, and it does not support consolidating several databases into one, which is what a merger often does. So expect to write your own reconciliation queries.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: EHR to EHR: patients first",
     "p": "In an EHR move, two kinds of data travel. **Discrete data** sits in fields: demographics and insurance, problems, medications, allergies, immunizations, appointments and structured lab results. **Documents** are whole files: scanned PDFs, images, clinical notes and C-CDA documents (an XML summary of a patient's record, explained in Healthcare: who pays whom, health data and the 2027 deadlines). Discrete data can be matched, checked and counted field by field; documents are attached to a patient and checked by count.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "DrChrono's import FAQ (last modified 2025-01-14) shows the rules a target can set. Demographics, medications, allergies and problems can come as CSV, Excel, delimited text or XML and C-CDA; appointments and immunizations as CSV, Excel or text; notes, documents and images as PDF, JPEG, TIFF or PNG. Billing data (claims, patient payments, ERAs and EOBs, credits and balances) cannot be brought in from any outside source. Two or more records with the same first name, last name and date of birth are treated as duplicates and skipped by default. An incoming record whose name and/or date of birth matches an existing patient updates that patient; otherwise a new patient is created. Imported records cannot be removed, so the practice must finish its review first. The transfer takes about three weeks after the data arrives.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Those rules shape the design. Match patients in your own staging area before the load, so that you, not the import, decide which rows are the same person. Return the skipped duplicates to the clinic as a list to review; never drop them silently. Report the billing balances to the clinic, because they will not move. Keep protected health information to what each step needs, as Healthcare data and privacy rules explains.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: patient matching: rules, scores and the two errors",
     "p": "**Patient matching** decides whether two records describe the same person. The Sequoia Project's framework (2018) splits it into three steps: prepare the data (standardize names, dates, addresses and phone numbers), search for candidates, and match. Comparing every record with every other is too slow: 10,000 records against 10,000 is 100 million comparisons. So matchers use **blocking**: they compare only records that share a key, such as last name plus phone number.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Deterministic matching** links records that agree exactly on chosen fields, such as name, date of birth and Social Security number. It is easy to explain, but one typo breaks it. **Probabilistic matching** gives each agreeing field a weight and adds the weights into a score. A pair at or over the upper threshold is linked automatically, a pair between the thresholds goes to a person, and a pair under the lower threshold stays apart.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "There are two errors. A **false positive** links two different people, so one person's information lands in another's record: Sequoia calls the result a patient overlay. A **false negative** leaves one person split across two records, a duplicate. Both harm care: an overlay puts another person's allergies or medicines in a chart, and a duplicate hides part of a patient's history. Lowering the upper threshold links more pairs automatically, which means fewer duplicates, more overlays and a shorter review list.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Watch for values that look real but are not, such as a placeholder Social Security number like 111-11-1111 or a newborn entered as \"Baby Jones\". Sequoia's glossary lists both as default values, which match far too many records. Fields also differ in stability: a date of birth does not change, an address does, so standardize addresses before comparing them; ONC's Project US@ specification (2022) gives a common way to write US addresses, partly to improve matching. HL7 FHIR's Patient `$match` operation asks a master patient index for candidates and returns each with a score from 0 to 1, where 1 is the most certain, and a grade such as certain or possible.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Field",
       "Why it helps",
       "Why it misleads"
      ],
      "rows": [
       [
        "Date of birth",
        "It never changes",
        "Twins share it; day and month get swapped"
       ],
       [
        "Last name",
        "A rare name is strong evidence",
        "Marriage, hyphens and typing errors"
       ],
       [
        "First name",
        "Strong together with last name and date of birth",
        "Nicknames (Bob for Robert) and initials"
       ],
       [
        "Address and phone",
        "Strong once standardized",
        "People move, and family members share them"
       ],
       [
        "Old chart number (MRN, medical record number)",
        "Exact within the old system",
        "Means nothing to the new system or another clinic"
       ],
       [
        "Social Security number",
        "Nearly unique",
        "Often missing, or a placeholder such as 111-11-1111"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: mainframe files: copybook, EBCDIC and packed decimal",
     "p": "Old mainframe systems, many written in COBOL, keep data in files of **fixed-length records**: every record has the same length and each field sits at fixed byte positions, with no commas, quotes or header row. The **copybook** is the COBOL text that describes that layout: field names, order, lengths and types. Without it the file is a stream of bytes. In IBM's z/OS, record formats F and FB are fixed length (FB packs several records into each disk block). Formats V and VB are variable length: each record starts with a 4-byte record descriptor word (RDW), whose first 2 bytes hold the record's length, the RDW included.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Text is in **EBCDIC**, not ASCII: the letter A is byte C1, the digit 0 is F0 and a space is 40. EBCDIC comes in code pages (versions for different languages): 037 for the US and Canada, 1140 (037 with the euro sign), 500 for international use, and 1047 for z/OS UNIX and C programs, which places some characters, such as the square brackets, differently from 037. Ask which one the file uses. Python's standard library decodes 037, 500 and 1140 (`cp037`, `cp500`, `cp1140`) but has no codec for 1047.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Numbers come in three storage forms, set by the field's USAGE. IBM's own examples, for +1234 and -1234 in a 4-digit signed field:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Copybook clause",
       "Bytes",
       "How it is stored",
       "+1234 and -1234"
      ],
      "rows": [
       [
        "`PIC S9999` (DISPLAY, also called zoned decimal)",
        "4",
        "One digit per byte; the sign is the left half of the last byte",
        "`F1 F2 F3 C4` and `F1 F2 F3 D4`"
       ],
       [
        "`PIC S9999 COMP-3` (packed decimal)",
        "3",
        "Two digits per byte; the last half byte is the sign: C plus, D minus, F unsigned",
        "`01 23 4C` and `01 23 4D`"
       ],
       [
        "`PIC S9999 BINARY` (also COMP or COMP-4)",
        "2",
        "A binary integer, high byte first",
        "`04 D2` and `FB 2E`"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "`PIC` gives the picture of the field: `X(10)` is 10 characters of text, `9(5)` is 5 digits, `S` means signed, and `V` marks an **implied decimal point**, which IBM notes takes no storage. So `S9(5)V99 COMP-3` holds 7 digits, 2 of them after the point, in 4 bytes: packed decimal needs one byte for every two digits, and the last byte holds one digit and the sign. The bytes `01 23 45 6C` mean +1,234.56.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Move the file in **binary** mode, byte for byte. A text-mode transfer translates every byte from EBCDIC to ASCII, which suits text but ruins packed and binary fields: through Python's cp037 and Latin-1 tables, the packed bytes `01 23 45 6C` come out as `01 83 E1 25`, which is no longer a number. Then decode each field by its type, and keep money as an exact decimal, never a floating-point number.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "To map each record into a modern format, write one CSV row or JSON object per record: field names from the copybook, text decoded and trailing spaces trimmed, numbers with the sign kept and the implied decimals applied, and dates written as 2026-12-23 once you know how the old system stored them. Keep the record's position in the file next to each row, so a tester can go back to the source bytes.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: REDEFINES and OCCURS: one record, several shapes",
     "p": "`REDEFINES` gives the same bytes a second layout. A claims file may hold header, detail and trailer records of the same length, with a type field at the start of each record that says which layout applies. The decoder reads the type first, then picks the layout. Reading a header with the detail layout gives nonsense, and often a packed decimal error, which makes a useful check.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "`OCCURS` repeats a field or group, like an array: `OCCURS 12 TIMES` for twelve monthly amounts. In JSON it becomes a list; in tables, a child table with one row per item and its position. `OCCURS ... DEPENDING ON` makes the count depend on another field in the same record, so the record length varies, and you must read the count before you can find the fields after the table.",
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "       01  CLAIM-REC.\n           05  REC-TYPE          PIC X.\n           05  CLAIM-ID          PIC X(8).\n           05  LINE-COUNT        PIC 9(2).\n           05  CLAIM-LINE OCCURS 1 TO 20 TIMES\n                   DEPENDING ON LINE-COUNT.\n               10  PROC-CODE     PIC X(5).\n               10  LINE-PAID     PIC S9(5)V99 COMP-3.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Each claim line takes 9 bytes (5 for the code and 4 for the packed amount), so one record with 3 lines is 1 + 8 + 2 + 27 = 38 bytes long, and one with 20 lines is 191. In JSON, each record becomes one object with a `claim_lines` list.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: discovery for one client after a merger",
     "p": "A made-up client, Northwind Health Plan, used a legacy recovery platform, and the discovery sources disagree in places. The inventory gives each item its sources, a status and a next step:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Item on the old platform",
       "What the sources say",
       "Status on the new platform",
       "Next step"
      ],
      "rows": [
       [
        "Monthly recovery report",
        "Contract: monthly. Send log: every Monday since 2024",
        "Same report, different schedule",
        "Question to the client, due 2026-12-30; keep weekly until answered"
       ],
       [
        "Custom field \"recovery reason\"",
        "Old data: free text, 1,412 distinct values",
        "Different: the new platform uses a code list",
        "Map the 20 most common values (92% of rows) and send the rest to a review list"
       ],
       [
        "Overpayment letter",
        "Written procedure: 1 template. Old platform: 2 versions, chosen by state",
        "Gap: no rule to pick a template by state",
        "Feature request to Product, and a manual step until it ships"
       ],
       [
        "Nightly file to the plan's data warehouse",
        "Meeting notes only",
        "Missing from every document",
        "Confirm the layout and the receiver, and add it to the integration list"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Every row has a source, and every disagreement has an owner and a date. The nightly file is the kind of item that only a meeting or the old system's job schedule reveals: nobody listed it, and it would have stopped silently at go-live. Each row then becomes a requirement and a ticket linked to it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: scoring 4 candidate pairs of patients",
     "p": "A made-up scheme, to show how thresholds work; real systems learn their weights from pairs that people have labeled. Points when a field agrees: date of birth 4, last name 3, first name 2 (1 for a known nickname), phone 2, standardized address 2, sex 1. Link automatically at 11 or more, send 6 to 10 to a person, keep apart under 6.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Pair",
       "What agrees",
       "Score",
       "Decision"
      ],
      "rows": [
       [
        "1",
        "Date of birth, last name, first name, phone, address, sex",
        "14",
        "Link"
       ],
       [
        "2",
        "Date of birth, last name, nickname (Bob and Robert), sex; no phone or address on one side",
        "9",
        "Review"
       ],
       [
        "3",
        "Last name, first name, phone; date of birth with day and month swapped",
        "7",
        "Review"
       ],
       [
        "4",
        "Date of birth, last name, sex, address, phone; first names Ana and Eva",
        "12",
        "Link, wrongly"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Pair 4 is twins: the same birthday, surname, home and phone. A scheme that only adds points for agreement links them, and one child's record is written over the other's. Real schemes also subtract when a field clearly disagrees: with minus 3 for different first names, pair 4 scores 9 and goes to review. Pair 3 shows why a near miss on the date of birth should earn part of its points, not none. Count the review list too: if the clinic cannot review every pair before the load, change the thresholds or the blocking, not the deadline for the reviewers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: reading one 24-byte record by hand",
     "p": "The copybook says `CLAIM-ID PIC X(8)`, `PATIENT-LAST PIC X(10)`, `PAID-AMT PIC S9(5)V99 COMP-3` and `UNITS PIC S9(3) COMP-3`: 8 + 10 + 4 + 2 = 24 bytes. One record, field by field:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Field and bytes",
       "Hex",
       "How to read it",
       "Value"
      ],
      "rows": [
       [
        "CLAIM-ID, 1 to 8",
        "`C3 F0 F0 F0 F9 F3 F1 F0`",
        "EBCDIC text, code page 037",
        "C0009310"
       ],
       [
        "PATIENT-LAST, 9 to 18",
        "`D5 C7 E4 E8 C5 D5 40 40 40 40`",
        "EBCDIC text; 40 is a space, so trim it",
        "NGUYEN"
       ],
       [
        "PAID-AMT, 19 to 22",
        "`00 08 81 0C`",
        "Digits 0008810, sign C, 2 implied decimals",
        "+88.10"
       ],
       [
        "UNITS, 23 to 24",
        "`00 3C`",
        "Digits 003, sign C",
        "+3"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The bytes were checked with Python's `cp037` codec. As JSON: `{\"claim_id\": \"C0009310\", \"last_name\": \"NGUYEN\", \"paid\": \"88.10\", \"units\": 3}`, with money written as a string so that no tool turns it into a floating-point number.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Starting the load before the inventory is done, so a file or letter nobody listed breaks after go-live.",
      "Writing rules nobody can test, such as \"clean up the status values\".",
      "Signing off on row counts alone.",
      "Letting the target system's import decide which patients are the same person.",
      "Dropping the rows the import skipped instead of returning them to the client as a list.",
      "Converting a mainframe file to ASCII before decoding it, or reading money into floating-point numbers.",
      "Assuming code page 037 without asking.",
      "Turning the old system off before every question is answered and the reconciliation is signed.",
      "Treating discovery as reading the contract: contracts, questionnaires and legacy data often disagree, so check what the data shows and turn each disagreement into a question for the client, with an owner."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What goes into a migration inventory after a merger?** For each client: the features and settings it uses, custom fields, reports, files and integrations in and out, letters and templates, schedules and volumes. Then each item gets a status on the new platform: same, different, workaround or gap.",
      "**Why must a mainframe file move in binary mode?** A text-mode transfer converts every byte from EBCDIC to ASCII. That suits text fields but breaks packed decimal and binary fields, whose bytes are numbers. Move the bytes unchanged, then decode each field by its type."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Database changes:** moving a database between engines, with DMS and the cutover",
      "**A web app that stays up:** switching a running system over, with a rehearsal and a way back",
      "**Implementation delivery: test, go live, hand over:** test plans, go or no-go, and the weeks after go-live",
      "**When two numbers disagree:** how to explain a gap between two numbers",
      "**Healthcare: who pays whom, health data and the 2027 deadlines:** C-CDA documents and the health data rules",
      "**Healthcare data and privacy rules:** HL7, FHIR and privacy rules for patient data",
      "**Discovery call and mock demo:** how to run the discovery conversation itself",
      "**Written answers and ticket exercises:** written requirements and ticket exercises",
      "**Data pipelines: load, schedule, repair:** loads that are safe to rerun, and backfills",
      "**Practical code on messy data:** Python on messy files"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What does one row of a field map hold?",
     "a": "The target field, the source field, the rule, the value to use when the source is empty or bad, the code map, the owner and status, and any unanswered question."
    },
    {
     "q": "Why match patients in your own staging area before a DrChrono import?",
     "a": "So you, not the import, decide who is the same person: by default it skips rows sharing first name, last name and date of birth, and imports cannot be removed."
    },
    {
     "q": "How is +1234 stored in a `PIC S9999 COMP-3` field?",
     "a": "In 3 bytes, `01 23 4C`: two digits per byte, and the last half byte is the sign: C plus, D minus, F unsigned."
    }
   ],
   "sources": [
    {
     "title": "Machinify: Migration Discovery Analyst (job posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009",
     "why": "discovery sources, requirement documents, workarounds, Jira tickets linked to requirements, mail room and letter checks after go-live"
    },
    {
     "title": "Oddball: Integration Engineer (job posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/oddball/jobs/8213812003",
     "why": "data mapping and ingestion of CMS data files to replace legacy Medicare claims processing; COBOL or mainframe experience a plus"
    },
    {
     "title": "DrChrono: Importing Data into DrChrono, Official FAQ (last modified 2025-01-14), read 2026-12-23",
     "url": "https://support.drchrono.com/home/360024272832-importing-data-into-drchrono-official-faq",
     "why": "file formats per data type, no billing data, duplicates skipped, name or date of birth matches update a patient, imports cannot be removed, about three weeks"
    },
    {
     "title": "The Sequoia Project: A Framework for Cross-Organizational Patient Identity Management (2018), read 2026-12-23",
     "url": "https://sequoiaproject.org/wp-content/uploads/2018/06/The-Sequoia-Project-Framework-for-Patient-Identity-Management-v31.pdf",
     "why": "the three matching steps, blocking, deterministic and probabilistic matching, false positives and negatives, overlays, default values, thresholds"
    },
    {
     "title": "HL7 FHIR R4: Patient $match operation, read 2026-12-23",
     "url": "https://hl7.org/fhir/R4/patient-operation-match.html",
     "why": "a master patient index returns candidates with a score from 0 to 1 and a match grade"
    },
    {
     "title": "ONC Health IT Buzz: Today's the day for Project US@ (2022-01-07), read 2026-12-23",
     "url": "https://healthit.gov/blog/health-data/todays-the-day-for-project-us/",
     "why": "a common specification for US patient addresses, which supports patient matching"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: Examples of numeric data and internal representation, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari20e.html",
     "why": "the bytes of +1234 and -1234 as DISPLAY, COMP-3 and BINARY"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: Formats for numeric data, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari09.html",
     "why": "packed decimal takes one byte per two digits, with one digit and the sign in the last byte"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: Sign representation of zoned and packed-decimal data, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/ref/rpari25.html",
     "why": "C and F mean plus, D means minus"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: Controlling how numeric data is stored, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=arithmetic-controlling-how-numeric-data-is-stored",
     "why": "COMP-3 is PACKED-DECIMAL; COMP and COMP-4 are BINARY"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: Defining numeric data, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=arithmetic-defining-numeric-data",
     "why": "the V marks an implied decimal point and takes no storage (read as a search summary)"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: REDEFINES clause, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=entry-redefines-clause",
     "why": "two descriptions of the same storage (read as a search summary)"
    },
    {
     "title": "IBM Enterprise COBOL 6.4: OCCURS clause, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/cobol-zos/6.4.0?topic=entry-occurs-clause",
     "why": "repeated items, and DEPENDING ON for a variable count (read as a search summary)"
    },
    {
     "title": "IBM z/OS Basic Skills: Data set record formats, read 2026-12-23",
     "url": "https://www.ibm.com/docs/en/zos-basic-skills?topic=set-data-record-formats",
     "why": "F, FB, V and VB record formats, and the 4-byte RDW with the record length in its first 2 bytes"
    },
    {
     "title": "AWS DMS: Data validation, read 2026-12-23",
     "url": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html",
     "why": "row-by-row comparison by primary key, the three failure types, and no support for consolidating several databases into one"
    }
   ]
  },
  {
   "id": "gdb-events",
   "title": "Analytics event tracking: tracking plans, the four tools, and proving each event fires",
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "more"
   },
   "topics": [
    "events"
   ],
   "order": 95,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "What to log and who owns the spec, where events are sent from, how to prove each one fires as specified, and GA4, Adobe Analytics, Segment and Amplitude in short.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What goes into a tracking plan, and how do you prove each event fires as specified?",
     "p": "A tracking plan is the spec for each event: its object-action name, typed properties, the metric it feeds and the owner who approves changes. Events come from the browser or app, or the server, and each way loses or doubles events differently. Prove each event fires as specified three ways: a debug view or proxy on each platform, a build check against the plan, and daily warehouse checks for missing properties, repeats and volume drops.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Name events as an object and an action in the past tense (Account Created), keep one case style everywhere, and put changing values such as a plan name in a property, not in the name.",
      "Each event in the plan names the question it answers, its required properties with types and allowed values, the ids it carries, and an owner who approves changes.",
      "Client-side events see what the user did on a page or screen but are lost when consent is denied, a blocker stops the tag or the page closes first; server-side events are complete for what the server knows, such as a paid order.",
      "Prove each event three ways: watch it fire once with the right properties in a debug view or a proxy, fail the build when the code and the plan disagree, and compare daily counts with a baseline in the warehouse.",
      "Case and spelling matter: GA4 counts `sign_up` and `Sign_Up` as two events, so one capital letter can split a metric in two."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Testlio Data Quality Analyst, Measurement Operations (card 2026-12-23): the posting asks you to confirm that 'events, parameters, and payloads fire as specified' with Charles Proxy, Postman and browser dev tools, and to find gaps and duplicates in session data; the card expects both in the hiring manager and stakeholder rounds [inferred]. Onebrief Business Intelligence Analyst (card 2026-12-22): closing instrumentation gaps is a named duty, and its technical step likely covers data quality [inferred]. RVO Health Data Analyst (card 2026-12-18): the posting says 'instrument tracking upstream', and the team round likely covers tracking with engineers [inferred].",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Product ships team invites next sprint. What goes in the tracking plan?** Start from the questions (invite rate, acceptance rate). Then Invite Sent and Invite Accepted, with typed required properties, where each is sent from, the owner, and a test before launch.",
      "**Who should own the tracking plan?** One named owner, usually the analytics team, approves every change; engineering implements, and product names the questions. Changes go through a request, a review and a new version.",
      "**How do you prove an event fires exactly once on a mobile app?** Route the phone through a Charles proxy, do the action once, and expect one call to the analytics host with the planned name and properties. Retry on a slow network.",
      "**Sign-up events fell 40% overnight, but the users table shows normal sign-ups. Where do you look?** At tracking, not users: split the count by platform and app version, then check the latest release for a renamed event, a case change, or consent or tag manager changes.",
      "**Client side or server side for a purchase event?** Server side, from the payment record, so it is complete and fires once per order. Keep a client-side click event for the path if needed, joined on an order id."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Tracking everything just in case: unplanned events cost review time, and nobody trusts a metric without an owner. Segment's own guidance is to start with a few core events tied to business goals.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Checking only that an event arrived: an event with the wrong case, a missing property or a second copy also arrives, and each one breaks a metric.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Hiding duplicates in the dashboard: remove them in the pipeline with an event id, as Data pipelines: load, schedule, repair shows, and fix the code that sent two.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Trusting the debug view as the full picture: GA4's DebugView shows only devices in debug mode, and it hides events sent without analytics consent.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "An **event** is one record that something happened: a sign-up form was submitted, a video started. **Properties** describe it (GA4 calls them parameters): the method used, the plan picked. **User properties** describe the person and apply to the events that come after, such as the plan someone is on.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **tracking plan** is the spec that lists every event, its properties and their types, why it exists and who owns it. It is the contract between the people who ask the questions (product, analytics) and the people who write the tracking code (engineering). Segment Protocols and Amplitude Data store the plan and check the incoming events against it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Two ids tie events to people. An **anonymous id** is set on the device before sign-in, and Segment's web and mobile libraries create one automatically. A **user id** is the person's id in your database. Segment's identify call needs one of the two, and its docs recommend a database id over an email address, because database ids never change.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "**Testlio** (Data Quality Analyst, Measurement Operations): the job is checking analytics for media clients on web, mobile and connected TV. The posting asks you to inspect network traffic with Charles Proxy, Postman and browser dev tools to confirm that 'events, parameters, and payloads fire as specified', and to find gaps, duplicates and anomalies in logs and session data.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Onebrief** (Business Intelligence Analyst): the posting asks you to 'close instrumentation gaps' with Engineering, Product, Finance and Customer Relations, and asks for a track record of catching duplicates and schema drift before they reach stakeholders.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**RVO Health** (Data Analyst): the posting asks you to 'instrument tracking upstream' and to tell engineers the tracking requirements, so you write the spec yourself.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: write the tracking plan",
     "ol": [
      "Start from the questions and the metrics (sign-up conversion, activation), not from the screens.",
      "Name each event as an object and an action in the past tense. Segment recommends Title Case for event names (Account Created) and snake_case for properties (account_tier). A plan for GA4 alone follows its rule: letters, numbers and underscores, starting with a letter (sign_up).",
      "For each property, give its type, whether it is required, its allowed values (a list, or a pattern), and an example.",
      "Say which ids each event carries: the anonymous id, the user id after sign-in, and a session id.",
      "Map each event to the metric or report it feeds, and name the owner who approves changes.",
      "Version the plan: a change request, a review, a new version and a release note. Mobile apps run several releases at once, so old versions stay valid for a while: Segment supports a version key in the event, and Amplitude marks events that match an old version as Out of Date."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Keep changing values out of names and keys: 'Clicked Pro Plan' becomes a new event for every plan, while 'Plan Selected' with `plan: pro` stays one event. Segment's guidance says the same.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: where events are sent from",
     "table": {
      "head": [
       "Way",
       "How it works",
       "What goes wrong"
      ],
      "rows": [
       [
        "Client side, with a library",
        "Code in the page or app (gtag.js, Segment's analytics.js, Amplitude's library, Adobe's Web SDK) sends events from the device",
        "Lost when consent is denied or a blocker stops the tag; late when the phone is offline, and ignored by GA4 after about 2 days; sent twice on a retry or a double click"
       ],
       [
        "Tag manager and data layer",
        "The page pushes facts into `window.dataLayer`, and Google Tag Manager tags read them and send events",
        "Names are case sensitive, so one renamed variable breaks a tag without any error"
       ],
       [
        "Server side",
        "Your server sends the event, such as with GA4's Measurement Protocol or a backend source in Amplitude",
        "Complete for what the server knows, but it needs the device's client id and a session id to join the user's session"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "GA4's Measurement Protocol adds server and offline events to what the tag collects; it does not replace the tag. It has a validation server. For new server-to-server work, Google now recommends its Data Manager API (page updated June 2026). Google's data layer rules: declare `window.dataLayer = window.dataLayer || [];` before the container code, never reset it with `dataLayer = []`, and spell each variable the same way everywhere (`visitorType`, not `visitor_type`).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Consent sets what may be sent at all. Google's consent mode passes 4 signals (ad_storage, analytics_storage, ad_user_data, ad_personalization). In basic mode tags wait for consent; in advanced mode they send calls without cookies while consent is denied, which Google uses for modeling. Since early March 2024, Google's ads features need consent signals for users in the European Economic Area; consent mode v2 added the last two. Ad tech: the auction, the fees and the 2026 rules covers consent strings and browser privacy signals.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: prove each event fires as specified",
     "ol": [
      "Write a test plan per event: the action, the expected call (the name, every property and value, sent once), the platforms (web, iOS, Android, TV) and the edge cases (refresh, back button, slow network, signed out).",
      "Watch it live. In GA4, turn on debug mode (with Tag Assistant, Tag Manager preview or `debug_mode` in the tag) and open DebugView. On the web, the browser's Network tab shows each call; for apps and TVs, a proxy such as Charles shows the calls once the device trusts its certificate.",
      "Check the code in the build. Amplitude's `ampli status` scans the code for tracking calls, compares them with the plan, and returns a nonzero exit code when planned events are missing, so a CI job can fail.",
      "Check the data as it arrives. Segment Protocols reports each violation of the plan and can block unplanned events and properties; Amplitude's Observe marks each event Valid, Invalid, Unexpected or Out of Date.",
      "Check the warehouse every day with SQL: required properties present, no repeats from one action (the same user and event under a second apart), the expected order (a video start before its complete), and counts against the same weekday, as \"Data quality checks\" shows."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Removing duplicates in the pipeline, and a schema check with a quarantine table, are in Data pipelines: load, schedule, repair.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the four tools in short",
     "table": {
      "head": [
       "Tool",
       "Its data model",
       "Checking and export"
      ],
      "rows": [
       [
        "GA4",
        "Events with parameters, recommended events (sign_up, login, purchase), user properties, and key events for the ones that matter most",
        "DebugView, and the BigQuery export of raw events"
       ],
       [
        "Adobe Analytics",
        "Success events (the metrics), eVars (custom dimensions that persist) and props (that don't)",
        "Adobe's upgrade path leads to its Web SDK and Customer Journey Analytics"
       ],
       [
        "Segment",
        "Six calls: Track, Identify, Page, Screen, Group and Alias",
        "Protocols: the tracking plan, violations and blocking (an add-on for the Business tier)"
       ],
       [
        "Amplitude",
        "Events, event properties, user properties and groups",
        "Amplitude Data holds the plan, Ampli checks the code, and Observe checks the live data"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**GA4**: names are case sensitive and up to 40 characters, with up to 25 parameters per event and 100 characters per value (more for page titles and addresses); data over the limits is not logged. Recommended events such as `sign_up` and `purchase` are not sent automatically, and `purchase` needs a `transaction_id`. GA4 renamed conversions to **key events** in 2024. The daily BigQuery export of a standard property is limited to 1 million events a day, and the streaming export is best effort.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Adobe Analytics**: an eVar keeps its value and credits it to the success events that come later, such as a search term credited with an order; a prop counts only the hit it arrived on. There are up to 250 eVars and 75 props. Adobe's upgrade guide (updated November 2026) calls props and eVars a legacy concept, recommends a new Web SDK setup to move to Customer Journey Analytics, and advises running Adobe Analytics alongside for a while; it gives no end date for Adobe Analytics.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Segment**: `track` records what the user did, `identify` who they are, and `page` and `screen` where they are. Protocols compares each call with the plan; a call that breaks it raises a violation, and blocked events that are not forwarded are discarded for good.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Amplitude**: the plan lists events, properties with types and required flags, and sources (iOS, Android, Web, Backend). Changes can go through branches (on higher price tiers) and approved merge requests, and each merge makes a new version of the plan.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: what checking measurement means at Testlio",
     "p": "Testlio's analytics testing service checks event, page, video and ad tracking on desktop, mobile and connected devices, with tools such as Charles Proxy, Segment, Adobe and Amplitude, plus its own parser that checks whether each call meets expectations.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Its case study for a large broadcaster (undated) covers 20+ apps on Roku, Apple TV and mobile in 12 metro markets: about 12,000 data calls each run and about 150 data issues a quarter. Engagement managers turn the client's call specs into a test plan. Its example of an error that is hard to catch: 'Video_Start' sent as 'video_start' undercounts unique viewers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "So the job is the loop of proving each event fires as specified, done on real devices: capture the call, compare it with the spec field by field, and file a defect with the captured call as evidence. Certificate pinning can hide an app's calls from a proxy; certificates are in TLS and certificates.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a tracking plan for a sign-up flow, 4 events",
     "p": "Version 1.0, owned by the analytics team. Every event also carries the anonymous id, and the user id once the account exists. Names are Title Case and properties snake_case.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Event",
       "Required properties (type)",
       "Sent from",
       "Feeds"
      ],
      "rows": [
       [
        "Signup Form Viewed",
        "source_page (string)",
        "Client",
        "Sign-up conversion, step 1"
       ],
       [
        "Signup Form Submitted",
        "method (string: email or google)",
        "Client",
        "Conversion, step 2; the method mix"
       ],
       [
        "Account Created",
        "user_id (string), method (email or google), plan (free or pro)",
        "Server, after the account row is saved",
        "Sign-ups, the main count; the plan mix"
       ],
       [
        "Email Verified",
        "user_id (string)",
        "Server",
        "Activation, step 1"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Account Created comes from the server because the server knows for sure that the account exists, so the count matches the users table and fires once per account.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: the 3 faults a check finds",
     "table": {
      "head": [
       "Fault",
       "How it shows",
       "Fix"
      ],
      "rows": [
       [
        "A web release also sends Account Created from the browser",
        "Two Account Created events per user under a second apart; web sign-ups about double",
        "Send it from the server only, and drop copies by event id in the pipeline"
       ],
       [
        "The Android app sends account_created",
        "A second event name; Android sign-ups look like zero",
        "Fix the name in the app, block unplanned names, and map the old name for the days in between"
       ],
       [
        "Google sign-ups send no method",
        "A required property missing or empty; the method mix is wrong",
        "Fix the code, and alert on violations of required properties"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The practice exercise 'Find events missing a required property or fired twice' finds the first and third fault in raw rows; the second needs a check for names that are not in the plan.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Renaming an event in place: every chart on the old name drops to zero. Add the new name, map old to new, and note the date.",
      "Putting changing values in names (Clicked Pro Plan): each new value makes a new event, so use a property (plan: pro).",
      "Sending one event from both client and server without a shared event id: the two copies can't be matched and removed.",
      "Testing only the happy path: refresh, the back button and retries are where repeats come from.",
      "Leaving test traffic in reports: GA4's own advice is to filter developer traffic out.",
      "Going over GA4's limits without noticing: a 26th parameter, or a value over 100 characters, is not logged."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What does the GA4 BigQuery export give you that reports do not?** Raw events with every parameter, one row per event, so you can write your own checks and models in SQL. A standard property's daily export is limited to 1 million events a day, and the streaming export has no completeness guarantee."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Data pipelines: load, schedule, repair:** removing duplicate events with an event id, and a schema check with a quarantine table",
      "**Attribution: who gets credit for pipeline and revenue:** how tracked touches become credit for pipeline",
      "**The browser: cookies, CORS and developer tools:** the Network tab and cookies, where you watch web events",
      "**When a mobile app fails:** app releases that stay in use for months",
      "**TLS and certificates:** certificates, which a proxy needs to read app traffic",
      "**Ad tech: the auction, the fees and the 2026 rules:** consent strings and browser privacy signals"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "How should events be named, and where do changing values go?",
     "a": "As an object and an action in the past tense, such as Account Created, in one case style; changing values such as a plan name go in a property."
    },
    {
     "q": "What loses client-side events, and what are server-side events complete for?",
     "a": "Denied consent, a blocker that stops the tag, or a page that closes first. Server-side events are complete for what the server knows, such as a paid order."
    },
    {
     "q": "What does `ampli status` do in a build?",
     "a": "It scans the code for tracking calls, compares them with the plan, and returns a nonzero exit code when planned events are missing, so a CI job can fail."
    }
   ],
   "sources": [
    {
     "title": "Data Collection Best Practices (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/protocols/tracking-plan/best-practices",
     "why": "Title Case names and snake_case properties, object and action, no changing values in names, start with a few core events"
    },
    {
     "title": "Protocols Overview (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/protocols",
     "why": "Align, validate, enforce and resolve; an add-on for the Business tier"
    },
    {
     "title": "Protocols Tracking Plan (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/protocols/tracking-plan/create",
     "why": "Property types, required properties, allowed values, event versioning"
    },
    {
     "title": "Customize Schema Controls (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/protocols/enforce/schema-configuration",
     "why": "Blocking unplanned events and properties; blocked events not forwarded are discarded"
    },
    {
     "title": "Spec Overview (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/connections/spec",
     "why": "The six calls"
    },
    {
     "title": "Spec: Identify (Segment docs), read 2026-12-23",
     "url": "https://www.twilio.com/docs/segment/connections/spec/identify",
     "why": "A user id or an anonymous id on every identify call; database ids over emails"
    },
    {
     "title": "Create a tracking plan (Amplitude Docs), read 2026-12-23",
     "url": "https://amplitude.com/docs/data/create-tracking-plan",
     "why": "Events, properties with types and required flags, user properties, sources"
    },
    {
     "title": "Planning and instrumentation workflow (Amplitude Docs), read 2026-12-23",
     "url": "https://amplitude.com/docs/data/data-planning-workflow",
     "why": "Branches, merge requests with approvals, a new version on each merge"
    },
    {
     "title": "Ampli CLI (Amplitude Docs), read 2026-12-23",
     "url": "https://amplitude.com/docs/sdks/ampli/ampli-cli",
     "why": "ampli status compares the code with the plan and fails when planned events are missing"
    },
    {
     "title": "Monitor your data with observe (Amplitude Docs), read 2026-12-23",
     "url": "https://amplitude.com/docs/data/validate-events",
     "why": "Valid, Invalid, Unexpected and Out of Date"
    },
    {
     "title": "Event naming rules (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/13316687",
     "why": "Names are case sensitive; allowed characters; reserved names"
    },
    {
     "title": "Event collection limits (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/9267744",
     "why": "Name and value lengths, 25 parameters per event, data over the limits not logged"
    },
    {
     "title": "[GA4] Recommended events (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/9267735",
     "why": "Recommended events are not sent automatically"
    },
    {
     "title": "Recommended events (Google Analytics, Google for Developers), read 2026-12-23",
     "url": "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag",
     "why": "The parameters of sign_up and purchase, including transaction_id"
    },
    {
     "title": "Monitor events in DebugView (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/7201382",
     "why": "Turning on debug mode, what DebugView hides, filtering developer traffic"
    },
    {
     "title": "BigQuery Export (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/9358801",
     "why": "Raw events, the 1 million events a day limit for standard properties, best-effort streaming"
    },
    {
     "title": "The data layer (Tag Platform, Google for Developers), read 2026-12-23",
     "url": "https://developers.google.com/tag-platform/tag-manager/datalayer",
     "why": "dataLayer.push, declaring it before the container, case sensitivity"
    },
    {
     "title": "Measurement Protocol (Google Analytics, Google for Developers), read 2026-12-23",
     "url": "https://developers.google.com/analytics/devguides/collection/protocol/ga4",
     "why": "Server events that add to the tag, client id, validation server"
    },
    {
     "title": "Consent mode overview (Tag Platform, Google for Developers), read 2026-12-23",
     "url": "https://developers.google.com/tag-platform/security/concepts/consent-mode",
     "why": "The 4 consent signals, basic and advanced mode"
    },
    {
     "title": "Updates to consent mode for traffic in European Economic Area (EEA) (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/13695607",
     "why": "Consent for EEA users must be collected and passed to Google; consent mode v2"
    },
    {
     "title": "[GA4] Verify and update consent settings in Google Analytics (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/14275483",
     "why": "The early March 2024 date for EEA users"
    },
    {
     "title": "Conversions vs. key events in Google Analytics (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/13965727",
     "why": "Key events in GA4, conversions in Google Ads"
    },
    {
     "title": "Changelog (Google Analytics Admin API), read 2026-12-23",
     "url": "https://developers.google.com/analytics/devguides/config/admin/v1/changelog",
     "why": "Key event resources available from 2024-05-06, which dates the rename to 2024"
    },
    {
     "title": "eVar (dimension) (Adobe Analytics), read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/analytics/components/dimensions/evar",
     "why": "eVars persist, props do not, 250 against 75, success events"
    },
    {
     "title": "Upgrade from Adobe Analytics to Customer Journey Analytics (Adobe, updated 2026-11-23), read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/upgrade-to-cja/cja-upgrade-recommendations",
     "why": "Web SDK as the preferred collection method, props and eVars as legacy, running both for a while"
    },
    {
     "title": "Analytics Testing Services (Testlio), read 2026-12-23",
     "url": "https://www.testlio.com/solutions/analytics-testing",
     "why": "The employer's service: event, page, video and ad tracking, its tools and its parser"
    },
    {
     "title": "Media Data Quality Testing Case Study (Testlio), read 2026-12-23",
     "url": "https://testlio.com/customers/big-6-media-data-quality-testing/",
     "why": "20+ apps, 12,000 calls a run, 150 issues a quarter, the Video_Start case error"
    }
   ]
  },
  {
   "id": "gdb-attrib",
   "title": "Attribution: crediting pipeline and revenue across channels, tools and teams",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "topics": [
    "attribution"
   ],
   "order": 96,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "The rules that split the credit for a deal, what GA4, Google Ads, Salesforce and HubSpot offer in December 2026, how to report sourced and influenced pipeline honestly, and the test that shows whether a channel adds anything.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How do you credit pipeline across channels and teams, and how do you know a channel really works?",
     "p": "Attribution splits a deal's credit across earlier touches, such as an ad, a webinar and a sales call. Each model is a choice, not a fact: first touch, last touch and linear split the same $60,000 deal differently. Give each deal one sourced owner so sourced pipeline sums to the total, and show influenced pipeline beside it, never added. Only a holdout or geographic test measures lift: sales that happen only because of the channel.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Single-touch rules give 100% to one touch: first touch credits what found the buyer, last touch credits what came just before the conversion.",
      "Multi-touch rules split the credit: linear evenly, time decay toward the latest touches, U-shaped 40% to the first and 40% to the last (or lead-creating) touch, W-shaped 30% each to the first, lead-creating and deal-creating touches.",
      "Since 2023, GA4 and Google Ads offer only data-driven and last click models: Google removed first click, linear, time decay and position-based.",
      "Team credits pass 100% because every team counts each deal it touched: label that influenced, and keep one sourced owner per deal from a rule written before the quarter.",
      "A model only moves credit between the touches it saw; a holdout or geographic test measures the lift, the sales that would not have happened without the channel."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Roo Revenue Operations Analyst (card 2026-12-23): the posting asks that placement revenue be 'attributed correctly across the business units that share it', and the card expects the hiring manager round to probe double counting across those units [inferred from the posting]. UserGems Customer Success Manager (card 2026-12-22): the work sample is a presentation or a mock account review (candidate reports from 2024 and 2026), and the card expects a follow-up on crediting pipeline that the customer's other tools also touched [inferred]. RVO Health Data Analyst (card 2026-12-18): attribution is listed as missing, and its technical round probably includes a metrics case [inferred].",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Marketing, the SDR team and a partner each claim the same $60,000 deal. What do you report?** Sourced: one owner from a written rule, such as the team whose touch created the lead, so it adds up to $60,000. Influenced: $60,000 per team, labeled overlapping, never added.",
      "**A customer says your product's sourced pipeline is too low, because their marketing tool claims the same deals. What do you say?** Both can be right: sourced means our contact started the deal, while their tool may credit any touch. Show both rules, compare pipeline with annual cost, and call each directional.",
      "**How do you know a channel works at all?** Hold it back from a random group of users or some geographic areas, keep all else equal, and compare conversions: the difference is the lift. A model only moves credit.",
      "**What is a conversion window, and why does it matter?** How long after a click or view a conversion counts. Google Ads defaults to 30 days after a click and 1 day after a view; changes apply only going forward.",
      "**The demo form asks 'How did you hear about us?' Is that better than the CRM model?** A different view: it catches what tracking cannot see, like a podcast or a colleague's advice, but rests on memory. Report it beside the tracked model; read gaps as questions."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Calling last touch accurate because it is simple: it ignores every touch that found the buyer. GA4's models even refuse credit to a direct visit unless the whole path was direct.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Adding each team's influenced pipeline into one total: a deal that three teams touched is counted three times.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling a data-driven model proof that a channel works: it splits credit among the touches it recorded, while only a holdout shows what the channel added.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Comparing months across a change of model or window without saying so: GA4 restates past data under a new model, while a new window applies only going forward.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Attribution is the rule that decides which touches get credit for a conversion. A **touch** (or touchpoint) is one recorded interaction: an ad click, a webinar visit, an email click, a sales call. The **conversion** is the result you credit: a lead, an opportunity (a deal in the CRM), a sale, or a closed deal's revenue.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The same deal gives a different answer under each rule, so a model is a choice the business makes, not a fact in the data. That is why the tools let you switch: GA4 has an Attribution models report that compares them, and HubSpot's report builder has an attribution model menu and a Compare model button.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Sales teams add two words. **Sourced** pipeline is pipeline a team created, and each deal has one source. **Influenced** pipeline is every deal a team touched, even one that someone else created, so one deal can be influenced by many teams.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "**Roo** (Revenue Operations Analyst): the posting asks you to make sure placement revenue 'is attributed correctly across the business units that share it', and the card expects the hiring manager to probe double counting between those units. The same posting asks for tests on fees and outreach with 'the holdout defined before launch'.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**UserGems** (Customer Success Manager): the posting says the product 'proves what drove pipeline', and the CSM measures customer adoption and ROI. The likely work sample is a mock account review: you show pipeline sourced and the return on cost, and you must answer how you credit pipeline that the customer's other tools also touched.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**RVO Health** (Data Analyst): the card lists marketing analytics as missing, from search traffic and articles to a coupon or a claim. Attribution is how you credit those channels.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the rules, one line each",
     "table": {
      "head": [
       "Model",
       "Rule",
       "Who it favors"
      ],
      "rows": [
       [
        "First touch",
        "100% to the first touch",
        "What found the buyer"
       ],
       [
        "Last touch",
        "100% to the last touch before the conversion",
        "What came just before it"
       ],
       [
        "Last non-direct click",
        "Last touch, but a visit typed in or from a bookmark is skipped",
        "The last marketing channel"
       ],
       [
        "Linear",
        "An equal share to every touch",
        "No one: every touch counts the same"
       ],
       [
        "Time decay",
        "A touch's weight halves for every half-life between it and the conversion (7 days in HubSpot, and Adobe's default)",
        "The latest touches"
       ],
       [
        "U-shaped (position-based)",
        "40% to the first touch, 40% to the last (in HubSpot, to the touch that created the lead), 20% split among the rest",
        "The opener and the closer"
       ],
       [
        "W-shaped",
        "30% each to the first touch, the touch that created the lead and the one that created the deal; 10% split among the rest",
        "Three key touches"
       ],
       [
        "Data-driven (Adobe: algorithmic)",
        "Learned from paths that did and did not convert",
        "Whatever the data shows; needs volume"
       ],
       [
        "Participation (Adobe)",
        "100% to every touch",
        "Every channel; totals pass 100% on purpose"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Adobe Analytics offers 11 models, including J curve (20% first, 60% last, 20% to the rest) and inverse J (60% first, 20% last). HubSpot adds full path, which gives 22.5% each to the first touch, lead creation, deal creation and the closing touch and 10% to the rest, and uses it only in revenue reports.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: sourced, influenced and totals over 100%",
     "p": "A CRM often starts with one source per deal. In Salesforce, the default Campaign Influence model is **Primary Campaign Source**: 100% of the opportunity goes to the campaign in its Primary Campaign Source field. Admins can add custom models with their own percentages, and the first touch, last touch and even distribution models come only with Account Engagement (formerly Pardot).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "UserGems defines three levels of its own: **Sourced** when a contact it found was the first contact added to the opportunity, **Assisted** when its contact joined an open opportunity that already had contacts, and **Suspected** when a contact it found was active on the account before the opportunity but was never added to it. Its help article calls Sourced and Assisted conservative, says models will always disagree, and asks you to treat the numbers as directional. Two of its pages give different thresholds for Suspected (5 activities in one, 10 or more in the other), so ask which one the product uses before you quote it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Its dashboard turns this into a **pipeline-to-spend ratio**: influenced pipeline divided by what the customer pays a year, so $400,000 on $40,000 is 10 to 1. UserGems's own marketing team credits several teams for the same account on purpose, and its blog says so: credit there means influence, not origin.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Influenced totals pass 100% because each team counts every deal it touched. That is fine if you say so. The honest report:",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "Write the sourced rule before the quarter starts, such as 'the team whose touch created the lead', and apply it to every deal.",
      "Report sourced pipeline per team. It must add up to total pipeline, with an 'unattributed' line for deals no rule claims.",
      "Report influenced pipeline per team next to it, labeled as overlapping, and never add it up.",
      "Use the same deals, dates and window for every team, and show the rule on the slide."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: what the tools offer in December 2026",
     "table": {
      "head": [
       "Tool",
       "Models now",
       "What changed, and when"
      ],
      "rows": [
       [
        "GA4",
        "Data-driven; paid and organic last click; Google paid channels last click",
        "First click, linear, time decay and position-based were removed in November 2023"
       ],
       [
        "Google Ads",
        "Data-driven (the default for most conversion actions) and last click",
        "The other 4 could not be picked from June 2023; actions still on them moved to data-driven from September 2023"
       ],
       [
        "Salesforce Customizable Campaign Influence",
        "Primary Campaign Source (the default) and custom models; first touch, last touch and even distribution with Account Engagement",
        "The older Campaign Influence 1.0 works only in Salesforce Classic"
       ],
       [
        "HubSpot attribution reports",
        "First, last, linear, U-shaped, W-shaped, time decay, full path, J-shaped, inverse J",
        "Deal create and revenue attribution reports need Marketing Hub Enterprise"
       ],
       [
        "Adobe Analytics",
        "11 models, including participation and algorithmic",
        "Adobe's upgrade path leads to Customer Journey Analytics, covered in Analytics event tracking: tracking plans, the four tools, and proving each event"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Two GA4 details change the numbers. Its models give no credit to a direct visit unless every touch on the path was direct, so GA4's last click already skips direct visits. And GA4 renamed conversions to **key events** in 2024: 'conversion' now means the Google Ads action built from a key event and used for bidding.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "In Google Ads the model also steers automated bidding such as Target CPA and Target ROAS, so a model change moves spend, not only reports.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Cookies and consent decide how many touches get recorded at all. Chrome kept third-party cookies: Google dropped its plan to remove them in July 2024. Google's ads features need consent signals for users in the European Economic Area (EEA) since early March 2024. Ad tech: the auction, the fees and the 2026 rules covers the later cookie and consent steps.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: windows, self-reported answers and lift tests",
     "p": "A **conversion window** (GA4 calls it a lookback window) is how long after a touch a conversion can still be credited to it. Google Ads defaults to 30 days after a click (up to 90), 3 days after an engaged video view and 1 day after an ad view (up to 30), and a change applies only to conversions from then on. GA4 looks back 30 days for first visits and app first opens and 90 days for other key events by default.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Meta changed its windows in 2026: since January 12, 2026, its Ads Insights API no longer returns the 7-day view and 28-day view windows. The 1-day, 7-day and 28-day click windows, 1-day engaged view and 1-day view remain. But in March 2026 Meta also narrowed what counts as a click. For website and in-store conversions, only link clicks do. Shares, saves and other clicks moved to engaged view, now called engage-through attribution. So neither the view numbers nor the click numbers of 2025 match 2026 like for like.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Self-reported attribution** asks the buyer, usually with a 'How did you hear about us?' field on the demo form. UserGems's own marketing team uses an optional free-text field, next to UTM tags and a quarterly review of the touches on closed-won deals in the CRM. It catches what tracking cannot see, such as a podcast or a colleague's advice, but it rests on memory.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**UTM parameters** are tags on a link (`utm_source`, `utm_medium`, `utm_campaign`) that tell analytics which campaign sent the visit. In GA4 their values are case sensitive, so `LinkedIn` and `linkedin` become two sources.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "An **incrementality test** (lift test) measures what a channel adds: hold the ads back from a random part of the audience and compare. Google Ads offers Conversion Lift based on users (a holdback of 1% to 50% of users) and based on geography (areas that do and do not see the ads). Both report incremental conversions and **iROAS**, the incremental conversion value divided by the cost. The geography report gives a confidence interval with it. Designing and sizing the holdout is in \"A/B tests: design, pitfalls and the readout\".",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: one $60,000 deal under the single-touch rules",
     "p": "A buyer saw a LinkedIn ad on day 1, joined a webinar on day 9 (its sign-up form created the lead), clicked a nurture email on day 22, and on day 30 typed the site address and booked a demo, which created a $60,000 opportunity.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Touch",
       "First touch",
       "Last touch",
       "Last non-direct click"
      ],
      "rows": [
       [
        "Day 1, LinkedIn ad",
        "$60,000",
        "$0",
        "$0"
       ],
       [
        "Day 9, webinar (lead created)",
        "$0",
        "$0",
        "$0"
       ],
       [
        "Day 22, email click",
        "$0",
        "$0",
        "$60,000"
       ],
       [
        "Day 30, direct visit (deal created)",
        "$0",
        "$60,000",
        "$0"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Three rules, three different winners for one deal. In GA4 the direct visit gets nothing under any model, so GA4's last click answer is the email's.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: the same deal under the multi-touch rules",
     "table": {
      "head": [
       "Touch",
       "Linear",
       "Time decay, 7-day half-life",
       "U-shaped, first and last"
      ],
      "rows": [
       [
        "Day 1, LinkedIn ad",
        "$15,000",
        "$2,078",
        "$24,000"
       ],
       [
        "Day 9, webinar",
        "$15,000",
        "$4,589",
        "$6,000"
       ],
       [
        "Day 22, email click",
        "$15,000",
        "$16,624",
        "$6,000"
       ],
       [
        "Day 30, direct visit",
        "$15,000",
        "$36,709",
        "$24,000"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Time decay: a touch d days before the deal was created weighs `2^(-d/7)`, so the 4 weights are 0.057, 0.125, 0.453 and 1, which add up to 1.634 before rounding. Each share is its weight divided by that sum, times $60,000.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "W-shaped gives 30% ($18,000) each to the ad (first touch), the webinar (lead created) and the direct visit (deal created), and the last 10% ($6,000) to the email. HubSpot's U-shaped puts its second 40% on the touch that created the lead, so there the webinar, not the direct visit, gets $24,000.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Data-driven cannot be worked out from one deal: it learns from many paths, including the ones that never converted.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: three teams claim the same deal",
     "p": "Now the same $60,000 opportunity in a team report. Marketing ran the ad and the webinar, an SDR (a sales development rep, who books first meetings) sent the email, and a partner had introduced the buyer's company before day 1, offline, so no web tracking saw it. The sourced rule, written before the quarter: the team whose touch created the lead gets the deal.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Team",
       "Its touch",
       "Influenced",
       "Sourced"
      ],
      "rows": [
       [
        "Marketing",
        "Ad and webinar (lead created)",
        "$60,000",
        "$60,000"
       ],
       [
        "SDR team",
        "Email before the demo",
        "$60,000",
        "$0"
       ],
       [
        "Partner",
        "Introduction before day 1",
        "$60,000",
        "$0"
       ],
       [
        "Sum",
        "",
        "$180,000 (overlapping)",
        "$60,000"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The influenced column is true for each team and still counts one deal 3 times. The sourced column follows one rule and adds up to the real $60,000. At Roo the same logic applies to a placement fee that two business units share: ask how the fee is split today, and who disputes the split, before you propose a rule.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Quoting a channel's credit without naming the model and the window: in the example, the LinkedIn ad's credit ran from $0 to $60,000 across the rules.",
      "Adding up what each ad platform reports: each one credits itself, as the question with two ad platforms and one store in \"Ad tech: the auction, the fees and the 2026 rules\" shows.",
      "Comparing periods across a change: in GA4 a new model rewrites past data, while a new lookback window, like a new Google Ads conversion window, applies only going forward.",
      "Leaving out touches the tracking never saw, such as a partner call or an event booth: log them in the CRM, or the model gives their credit to someone else.",
      "Mixing tag spellings: GA4 counts `utm_source=LinkedIn` and `utm_source=linkedin` as two sources, so write one naming rule for tags.",
      "Changing the sourced rule after the numbers come in: write it before the quarter, and keep it for the year."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**Why did the channel numbers in GA4 move when you switched from last click to data-driven?** Data-driven gives fractional credit to earlier touches, so channels that open the journey gain and the closing channel loses. GA4 applies a new reporting model to past data too, but a new lookback window only going forward."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Data quality and event tracking:** the tracking that records each touch",
      "**Ad tech: the auction, the fees and the 2026 rules:** ad platforms that each claim the same sale, cookies and consent",
      "**A/B tests: design, pitfalls and the readout:** designing and sizing the holdout",
      "**Building lead tools: enrich, score, send:** proving your own GTM project moved pipeline",
      "**Pipeline and forecast numbers:** the pipeline and stage numbers that attribution splits",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** the account review where you show a customer its pipeline"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "How does a U-shaped rule split the credit, and how does HubSpot's version differ?",
     "a": "40% to the first touch, 40% to the last and 20% split among the rest; HubSpot puts its second 40% on the touch that created the lead."
    },
    {
     "q": "What is Salesforce's default Campaign Influence model?",
     "a": "Primary Campaign Source: 100% of the opportunity goes to the campaign in its Primary Campaign Source field. First touch, last touch and even distribution need Account Engagement."
    },
    {
     "q": "How does UserGems tell Sourced from Assisted pipeline?",
     "a": "Sourced: a contact it found was the first contact added to the opportunity. Assisted: its contact joined an open opportunity that already had contacts."
    }
   ],
   "sources": [
    {
     "title": "Get started with attribution (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/10596866",
     "why": "GA4's 3 models, no credit to direct visits, how data-driven works, the Attribution models and paths reports"
    },
    {
     "title": "Select attribution settings (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/10597962",
     "why": "4 models removed in November 2023; a model change restates past data; lookback windows, their defaults, and that changes apply going forward"
    },
    {
     "title": "About attribution models (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/6259715",
     "why": "Last click and data-driven remain; data-driven is the default for most conversion actions; the model steers bidding"
    },
    {
     "title": "First click, linear, time decay, and position-based attribution models are going away (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/13427716",
     "why": "The 2023 removal: no new choices from June 2023, a switch to data-driven from September 2023"
    },
    {
     "title": "About conversion windows (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/3123169",
     "why": "Defaults of 30 days after a click, 3 after an engaged view and 1 after a view; changes apply going forward"
    },
    {
     "title": "Set up Conversion Lift based on users (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/12005564",
     "why": "A holdback of 1% to 50% of users and the incremental results reported"
    },
    {
     "title": "Understand your Conversion Lift based on geography measurement data (Google Ads Help), read 2026-12-23",
     "url": "https://support.google.com/google-ads/answer/14102986",
     "why": "Regions with and without ads, iROAS as incremental value over cost, the confidence interval"
    },
    {
     "title": "Understand attribution reporting (HubSpot Knowledge Base, updated 2026-12-04), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/reports/understand-attribution-reporting",
     "why": "HubSpot's models and percentages, the model menu in the report builder, the Marketing Hub Enterprise limits"
    },
    {
     "title": "Campaign Influence Implementation Guide (Salesforce, Winter '27), read 2026-12-23",
     "url": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/campaign_influence_implementation_guide.pdf",
     "why": "Primary Campaign Source as the default, custom models, the Account Engagement models, Campaign Influence 1.0 in Classic only"
    },
    {
     "title": "UserGems Attribution (UserGems Help Center), read 2026-12-23",
     "url": "https://help.usergems.com/article/usergems-attribution",
     "why": "Sourced, Assisted and Suspected, and attribution as directional"
    },
    {
     "title": "UserGems Dashboard Homepage: Overview, read 2026-12-23",
     "url": "https://help.usergems.com/article/usergems-dashboard-homepage-overview",
     "why": "Influenced pipeline and the pipeline-to-spend ratio"
    },
    {
     "title": "Marketing Attribution: The UserGems way (UserGems blog, updated 2026-12-17), read 2026-12-23",
     "url": "https://www.usergems.com/blog/usergems-approach-to-marketing-attribution",
     "why": "The employer's own practice: a free-text field, UTM tags, a quarterly review, shared credit on purpose"
    },
    {
     "title": "Ads Insights API Metric Availability Updates (Meta for Developers, 2025-10-16), read 2026-12-23",
     "url": "https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/",
     "why": "7-day view and 28-day view windows no longer returned from January 12, 2026, and the windows that remain"
    },
    {
     "title": "Simplifying Ad Measurement for a Social-First World (Meta, 2026-03-03), read 2026-12-24",
     "url": "https://business.meta.com/news/click-attribution/?locale=en_US",
     "why": "Only link clicks count as clicks for website and in-store conversions, and engaged view became engage-through attribution"
    },
    {
     "title": "Attribution Components (Adobe Analytics), read 2026-12-23",
     "url": "https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models",
     "why": "Adobe's 11 models, U-shaped 40/20/40, participation, the time decay half-life"
    },
    {
     "title": "URL builders: Collect campaign data with custom URLs (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/10917952",
     "why": "The UTM parameters, and that their values are case sensitive"
    },
    {
     "title": "Conversions vs. key events in Google Analytics (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/13965727",
     "why": "Key event in GA4 against conversion in Google Ads"
    },
    {
     "title": "A new path for Privacy Sandbox on the web (Google, 2024-07-22), read 2026-12-23",
     "url": "https://privacysandbox.google.com/blog/privacy-sandbox-update",
     "why": "Google dropped its plan to remove third-party cookies from Chrome"
    },
    {
     "title": "[GA4] Verify and update consent settings in Google Analytics (Analytics Help), read 2026-12-23",
     "url": "https://support.google.com/analytics/answer/14275483",
     "why": "Consent signals for EEA users in Google ads features from early March 2024"
    }
   ]
  },
  {
   "id": "gdb-snowflake",
   "title": "Snowflake beyond SQL: Cortex AI Functions, Cortex Search, Streamlit and data shares",
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "topics": [
    "snowflake"
   ],
   "order": 97,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to call a language model from a SQL query, set up and test a Cortex Search service, run a small app inside Snowflake, and receive data through a share, with what to check when a share is stale or missing rows.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What do Cortex AI Functions, Cortex Search and data shares do, and how would you check a share a customer says is stale?",
     "p": "Cortex AI Functions such as AI_CLASSIFY call a language model from SQL and bill tokens on top of the warehouse. Cortex Search is managed search over a text column, tested with a golden set: questions whose right passages you know. A share lets another account read your tables without a copy. If a customer says a share is stale or short, check the provider's last load, then compare daily counts on both sides in UTC.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Cortex AI Functions keep the data in Snowflake, and by default every role may call them, because Snowflake grants the USE AI FUNCTIONS privilege and the CORTEX_USER database role to PUBLIC; an admin can revoke both.",
      "Their cost is tokens (AI credits per million, by function or model) plus the warehouse, so run a new prompt on 1,000 rows, read the usage view, and multiply before you run a whole table.",
      "Cortex Search mixes vector search, keyword search and reranking, and it answers with its owner's rights: whoever may query the service sees what it indexed, even rows the source table hides from them.",
      "A Streamlit in Snowflake app also runs with its owner's rights by default: a viewer needs only USAGE on the app, its database and its schema, and every query runs as the owner's role.",
      "A stale share is usually the provider's pipeline, a listing refresh across regions or a replication lag; rows missing for one consumer usually mean a filter in a secure view, a time zone cut or late data."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Bold Orange, Snowflake Data Engineer, applied 2026-12-22, family data-eng: the posting's GenAI duties name Cortex Search, Cortex AI Functions, retrieval quality evaluation and building and deploying Streamlit in Snowflake apps, and the card expects a round on RAG and GenAI on Snowflake, with no AI help allowed in any interview [inferred from the posting; card researched 2026-12-23]. So More important for data-ai. Dune, Solutions Engineer, applied 2026-12-22, family solutions: the posting names datashares in Snowflake, BigQuery, Databricks and S3 (S3 now carries only a customer's own tables), and the card expects a practical exercise such as a mock call that onboards a bank to a BigQuery datashare or debugs a missing-data complaint [inferred from the posting]. So More important for solutions, for the share parts; the Cortex and Streamlit parts matter for data-ai only.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**When would you call AI_CLASSIFY in SQL instead of building a separate app?** When the input is a table and the output one more column, such as tagging 50,000 tickets nightly in dbt, with the data governed in Snowflake. Build apps for conversations.",
      "**How do you know Cortex Search retrieves the right passages?** Write 30 to 50 real questions with the chunk that answers each, and count how often that chunk is in the top 5 (recall at 5). Rerun after every change.",
      "**Why does a user see passages through search that they cannot SELECT?** The service searches with its owner's rights. Index only what every querying role may see, filter on an attribute column, or build one service per audience.",
      "**Can a direct share reach an account in another region?** No, only within one region. Publish a listing with Cross-Cloud Auto-Fulfillment, which copies the data there on a schedule, or replicate the database to your own account there.",
      "**A bank says yesterday's rows are missing from the share. What do you check first?** The provider's last load, the share's last refresh in the bank's region, then counts by day on both sides in UTC. Only then look for a filter or late data."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "\"A share copies the data to the consumer.\" Within a region a share is read access to the provider's storage, so the consumer sees each change at once and pays no storage. Only listings across regions copy, on a schedule.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"AI functions are free because they run in SQL.\" Calls bill tokens on top of the warehouse, so a prompt over 10 million rows bills 10 million rows of tokens.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"Search returned something, so retrieval works.\" Only a golden set of questions with known right passages shows whether the right ones come back.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "\"The share is broken\" because daily counts differ. Often the two sides group by different time zones, or late rows are not loaded yet. Compare by day in UTC first.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "Snowflake started as a SQL warehouse (credits, Time Travel and loading are in the other questions of this topic). Four newer features come up in data engineering and solutions interviews. **Cortex AI Functions** are SQL functions that send each row to a language model to classify, filter, summarize, extract, translate or answer a prompt. **Cortex Search** is a managed search service over a text column, used as the retrieval step of a RAG app (an assistant that answers from your documents, explained in Assistants over documents (RAG)). **Streamlit in Snowflake** runs small Python data apps inside the account. **Secure Data Sharing** lets another Snowflake account query your tables without a copy, and BigQuery and Databricks have their own versions.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Names changed often in 2025 and 2026. The state in December 2026:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Name in December 2026",
       "What it is",
       "Dates",
       "Earlier name"
      ],
      "rows": [
       [
        "Cortex AI Functions (AI_COMPLETE, AI_CLASSIFY, AI_FILTER, AI_AGG and others)",
        "Language model calls from SQL",
        "Preview 2025-06-02; AI_CLASSIFY and others generally available (GA) 2025-11-04, AI_COMPLETE 2025-11-21, AI_FILTER and AI_AGG 2026-01-22",
        "Cortex AISQL; before that, LLM functions such as COMPLETE and CLASSIFY_TEXT"
       ],
       [
        "Cortex Search",
        "Managed hybrid search over a text column",
        "GA 2024-10-04; the CORTEX_SEARCH_RETRIEVE SQL function GA 2026-11-18",
        "None"
       ],
       [
        "Snowflake CoWork",
        "A chat agent that answers questions about company data from semantic views, Cortex Search services and tools",
        "GA 2025-11-04; renamed in June 2026",
        "Snowflake Intelligence"
       ],
       [
        "Openflow",
        "An integration service, built on Apache NiFi, that connects data sources and destinations",
        "GA 2025-05-30; deployments hosted by Snowflake GA 2025-11-04",
        "None"
       ],
       [
        "BigQuery sharing",
        "Google's data exchanges, listings and linked datasets",
        "Renamed 2025-04-09",
        "Analytics Hub"
       ],
       [
        "OpenSharing (Databricks)",
        "An open protocol for sharing tables without copies",
        "Announced 2026-06-10, now hosted by the Linux Foundation",
        "Delta Sharing"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Openflow and managed ELT tools move data into Snowflake, which Integration platforms: iPaaS, managed ELT and system flows covers. CoWork and Cortex Agents read semantic views, which Metric definitions and SaaS numbers covers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Bold Orange's posting asks for RAG and GenAI work on Snowflake: chunking, embeddings, Cortex Search, Cortex AI Functions and checks of retrieval quality, plus Streamlit in Snowflake apps, and it requires at least one RAG or GenAI build. Expect questions on when a SQL function is enough, how you know search results are good, and who can see what through an app. Its card also notes that no AI help is allowed in the interviews, so practice the setup steps out loud without notes.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Dune sells its onchain data as datashares into Snowflake, BigQuery or Databricks, or through an Iceberg catalog. A solutions engineer onboards a customer to a share and answers when something looks wrong, so expect a mock call: a bank's analyst says the share is a day behind, or a table is missing rows. The skill tested is a calm order of checks that separates the provider's pipeline from the delivery and from the customer's own query.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Cortex AI Functions: calling a model from SQL",
     "p": "Each function takes text (or a file, for some) and returns a value per row, so it fits anywhere SQL does: a SELECT, a WHERE clause, a dbt model, a scheduled task. The main ones:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Function",
       "Returns",
       "Use it for",
       "Note"
      ],
      "rows": [
       [
        "`AI_COMPLETE`",
        "Text, or JSON in a shape you give",
        "Any prompt: summarize, rewrite, answer",
        "The updated version of `SNOWFLAKE.CORTEX.COMPLETE`, GA 2025-11-21"
       ],
       [
        "`AI_CLASSIFY`",
        "An object with the chosen labels",
        "Sorting tickets or reviews into your own categories, one or several labels each",
        "Replaces `CLASSIFY_TEXT`; more than 20 labels can lower accuracy"
       ],
       [
        "`AI_FILTER`",
        "TRUE or FALSE",
        "Keeping rows that meet a condition written in words",
        "Snowflake says a built-in optimization can make qualifying queries 2 to 10 times faster"
       ],
       [
        "`AI_AGG`",
        "One text for many rows",
        "One summary per group, such as all tickets for a product",
        "Works over more rows than fit in one model context"
       ],
       [
        "`AI_SENTIMENT`",
        "Positive, negative, neutral, mixed or unknown, overall and per aspect",
        "Which parts of a product people like or dislike, up to 10 aspects",
        "GA 2025-07-25; `SENTIMENT` still gives one quick score"
       ],
       [
        "`AI_EXTRACT`",
        "Fields pulled from text or a document",
        "Invoice numbers, dates and amounts",
        "GA 2025-10-16"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "-- 1. Tag each new ticket with one label from your own list\nSELECT ticket_id,\n       AI_CLASSIFY(body, ['billing', 'login', 'data delay', 'other']):labels[0]::string AS topic\nFROM support.tickets\nWHERE created_at >= '2026-12-01';\n\n-- 2. Keep only the reviews that complain about late delivery\nSELECT review_id, review_text\nFROM shop.reviews\nWHERE AI_FILTER(PROMPT('This review complains about late delivery: {0}', review_text));\n\n-- 3. One summary per product, over all its tickets\nSELECT product,\n       AI_AGG(body, 'List the 3 most common problems, one line each') AS top_problems\nFROM support.tickets\nGROUP BY product;",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Checked against Snowflake's function pages, not run. `PROMPT` fills `{0}` with the column value, which keeps the instruction and the data apart. Run a new prompt on a sample of 100 to 1,000 rows first, read the results, and only then schedule it over the whole table.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: access, cost and region",
     "p": "**Who may call them.** A role needs the account privilege USE AI FUNCTIONS (added 2026-02-20), or since 2026-05-13 USE AI FUNCTION for a single function, and a database role: SNOWFLAKE.CORTEX_USER, or SNOWFLAKE.AI_FUNCTIONS_USER (GA 2026-04-02), which covers every AI function except AI_AGG and AI_SUMMARIZE_AGG. USE AI FUNCTIONS and CORTEX_USER are granted to PUBLIC by default, so every user can call the functions until an admin narrows that; AI_FUNCTIONS_USER is not. Which models a role may use is set with privileges on the model objects in SNOWFLAKE.MODELS, or with an older account parameter, CORTEX_MODELS_ALLOWLIST.",
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "-- limit AI functions to one role (run as ACCOUNTADMIN)\nREVOKE USE AI FUNCTIONS ON ACCOUNT FROM ROLE PUBLIC;\nGRANT USE AI FUNCTIONS ON ACCOUNT TO ROLE analyst;\nREVOKE DATABASE ROLE SNOWFLAKE.CORTEX_USER FROM ROLE PUBLIC;\nGRANT DATABASE ROLE SNOWFLAKE.CORTEX_USER TO ROLE analyst;",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**What they cost.** Billing is by tokens, about 4 characters of text each. Functions that write text bill input and output tokens; AI_EMBED and AI_SIMILARITY bill input only. The AI credits per million tokens depend on the function, and for AI_COMPLETE on the model; Snowflake's Service Consumption Table lists them. The warehouse that runs the query bills as usual, and Snowflake advises one no larger than MEDIUM for these queries. AI_COUNT_TOKENS counts tokens without a token charge. Hourly usage per function, model, query and user is in the ACCOUNT_USAGE view CORTEX_AI_FUNCTIONS_USAGE_HISTORY (data from 2026-01-05, updated within about 5 minutes); account totals show in METERING_DAILY_HISTORY under the service type AI_FUNCTIONS or AI_SERVICES (Snowflake's pages differ, so check both).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Where the model runs.** Not every model is offered in every region, and Snowflake says its newest models need cross-region inference. The account parameter CORTEX_ENABLED_CROSS_REGION, which only ACCOUNTADMIN can set, lets requests run in another region: ANY_REGION, a group such as AWS_US or AWS_EU, or DISABLED. Accounts in organizations created after 2026-03-09 start with ANY_REGION; other accounts start with their own cloud and geography, such as AWS_US or AZURE_EU. Check it with `SHOW PARAMETERS LIKE 'CORTEX_ENABLED_CROSS_REGION' IN ACCOUNT;`. Snowflake says data at rest stays in the home region and only the prompt and response travel, credits are charged in the requesting region (an AI credit costs $2.00 with global routing and $2.20 with regional routing), and there is no egress charge. A client with data residency rules, such as an EU bank, needs to know this setting.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Cortex Search: set it up, query it, test it",
     "ol": [
      "**Prepare the rows.** One row per chunk of text (a passage of a few hundred words, as Assistants over documents (RAG) explains), with a text column to search and attribute columns to filter on, such as product, language or audience.",
      "**Create the service.** One statement names the search column, the attributes, the warehouse that builds and refreshes the index, and `TARGET_LAG`, the most the index may fall behind the source. The default embedding model is snowflake-arctic-embed-m-v1.5, and it cannot be changed after creation, so a new model means a new service. Refresh is incremental by default and needs change tracking (a log of row changes) on the source tables, which Snowflake tries to turn on itself.",
      "**Grant access.** Querying roles need USAGE on the service, its database and its schema. The service answers with its owner's rights: a role that may query it sees what it indexed, even rows it cannot SELECT in the source table.",
      "**Query it.** For testing, the SQL function SNOWFLAKE.CORTEX.SEARCH_PREVIEW (string literals only, and slower). For an app, the Python API or the REST endpoint (`.../cortex-search-services/kb_search:query` for the service named kb_search) with `query`, `columns`, `filter` and `limit` (default 10, at most 1,000). Since 2026-11-18 the CORTEX_SEARCH_RETRIEVE table function runs searches from SQL in production, one query at a time or one per input row with a LATERAL join (a join that runs the function once for each row).",
      "**Test it** with a golden set of questions, as in the example Testing a search service with 6 questions, and rerun the set after every change to chunks, filters or the model."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "CREATE OR REPLACE CORTEX SEARCH SERVICE kb_search\n  ON chunk_text\n  ATTRIBUTES product, language\n  WAREHOUSE = search_wh\n  TARGET_LAG = '1 hour'\nAS SELECT chunk_id, chunk_text, product, language, doc_url\n   FROM kb.public.article_chunks;\n\n-- try one question\nSELECT SNOWFLAKE.CORTEX.SEARCH_PREVIEW(\n  'kb.public.kb_search',\n  '{\"query\": \"reset a locked account\",\n    \"columns\": [\"chunk_id\", \"chunk_text\", \"doc_url\"],\n    \"filter\": {\"@eq\": {\"product\": \"portal\"}},\n    \"limit\": 5}');",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Checked against Snowflake's CREATE CORTEX SEARCH SERVICE and query pages, not run. Search is hybrid: vector search finds passages with a similar meaning, keyword search finds exact strings such as an error code, and a reranker orders the top results. Scoring can be tuned with boosts, time decay and weights.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**What it costs.** The warehouse runs each refresh (no credits when nothing changed), embeddings bill tokens when rows are added or changed, and serving bills per GB per month of indexed data while the service is available, even with no queries. Since May 2026 AUTO_SUSPEND (preview, off by default) can pause idle serving; set it, or drop unused services. Limits to know: the source query must return fewer than 400 million rows, and a service takes 20 queries per second (140 per account), so clients should retry HTTP 429 answers with backoff.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Streamlit in Snowflake: who runs what",
     "p": "A Streamlit in Snowflake app is a Python script, using the open source Streamlit library, stored as an object in a schema and opened from Snowsight, Snowflake's web interface. It runs with **owner's rights**: its queries run as the role that owns the app, on the owner's warehouse, and viewers can do through the app whatever that role may do. A viewer needs only USAGE on the app and on its database and schema (`GRANT USAGE ON STREAMLIT my_app TO ROLE viewer_role;`), and sharing an app from Snowsight usually grants the database and schema part too. So give each app its own narrow owner role, and never let a powerful admin role own one.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "There are two runtimes:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Question",
       "Warehouse runtime",
       "Container runtime (GA 2026-03-09)"
      ],
      "rows": [
       [
        "Who runs the app",
        "Each viewer gets a personal instance on the warehouse",
        "One shared app for all viewers, on a node of a compute pool (a group of machines that run containers)"
       ],
       [
        "Where queries run",
        "The app's warehouse",
        "A query warehouse that you name"
       ],
       [
        "Python packages",
        "Snowflake's Conda channel, listed in environment.yml",
        "PyPI, through requirements.txt or pyproject.toml and an external access integration (the object that allows calls out to the internet)"
       ],
       [
        "Python and caching",
        "Python 3.9 to 3.11; a cache per session",
        "Python 3.11; a cache shared by all viewers"
       ],
       [
        "When it stops costing",
        "When the warehouse suspends",
        "It suspends after 3 days with no viewers"
       ],
       [
        "Whose rights",
        "The owner only",
        "The owner, with restricted caller's rights available"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "import streamlit as st\nfrom snowflake.snowpark.context import get_active_session\nfrom snowflake.snowpark.functions import col\n\nsession = get_active_session()   # runs as the app owner's role\nday = st.date_input(\"Load date\")\ndf = (session.table(\"ops.load_runs\")\n      .filter(col(\"LOAD_DATE\") == day)\n      .group_by(\"STATUS\").count()\n      .to_pandas())\nst.bar_chart(df, x=\"STATUS\", y=\"COUNT\")",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A minimal app for the warehouse runtime, not run. Secrets, such as a key for an outside API, are attached to the app object together with an external access integration, never written into the code.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Limits for both runtimes: a content security policy blocks scripts from outside sites, external stages are not supported, and file uploads are capped at 200 MB (adjustable on containers). Replicating an app to another account copies the app but not its compute pool, warehouse, external access integrations, secrets or roles. Showing an app on a web page outside Snowflake (GA 2026-09-15) needs a privilege of its own, separate from viewing.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: data delivered by share: Snowflake, BigQuery, Databricks and files",
     "p": "In every version the **provider** owns the data and grants read access, and the **consumer** (also called the recipient or subscriber) queries it. Within a region nothing is copied, so the consumer sees changes as soon as the provider makes them. Providers usually share **secure views** (views that hide their definition and the tables behind them) rather than tables.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Kind",
       "What the consumer gets",
       "Who pays",
       "Watch out for"
      ],
      "rows": [
       [
        "Snowflake direct share",
        "A read-only database created from the share (`CREATE DATABASE ... FROM SHARE`)",
        "Provider: storage. Consumer: its own warehouse",
        "Same region only. Snowflake strongly recommends sharing secure views, not tables"
       ],
       [
        "Snowflake reader account",
        "An account the provider creates for a consumer without Snowflake",
        "Provider: storage and the reader account's compute",
        "It can only query what is shared with it"
       ],
       [
        "Snowflake listing, private or on Snowflake Marketplace",
        "A share with a description and terms; across regions, Cross-Cloud Auto-Fulfillment copies the data there",
        "Provider: storage and the copies. Consumer: its warehouse",
        "Copies refresh on a schedule, from 1 minute to 8 days"
       ],
       [
        "BigQuery sharing (formerly Analytics Hub)",
        "A linked dataset: a read-only pointer to the shared dataset, live, not copied",
        "Publisher: storage. Subscriber: its queries",
        "Egress controls can block copying or exporting the data"
       ],
       [
        "Databricks OpenSharing (formerly Delta Sharing)",
        "Shared tables in the recipient's Unity Catalog, or read by another platform with a bearer token or OIDC federation",
        "Provider: storage; egress fees may apply across clouds or regions",
        "Time travel on shared tables needs history sharing"
       ],
       [
        "Files in S3",
        "Files the provider writes, such as Parquet, or tables in Apache Iceberg, an open table format",
        "Each side pays its own storage and reads",
        "Half-written files: read only complete batches; Iceberg readers see only committed versions"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Dune is a real example. It delivers its tables into Snowflake (Snowflake Marketplace or a direct share, in any region), BigQuery (a copy in the customer's region, US Central 1 or EU West 2), Databricks (Delta Sharing into the customer's Unity Catalog, with changes applied every 5 minutes by default as of October 2026) and an Iceberg catalog that the customer's own query engine reads. Its S3 export carries only a customer's own tables, and only for existing customers of an older plan. Dune asks only for an identifier, such as the Snowflake data sharing account identifier or the Databricks sharing identifier, never a password or key. Its stated freshness: within 24 hours for most tables on the standard plan, hourly on enterprise plans, and every few minutes for some key tables. Since February 2026 Dune's status page has a Datashare section per target warehouse, and since November 2026 enterprise teams can see each shared table's sync status and recent syncs in the app.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Signing in on the consumer side.** A consumer's people query the share from their own Snowflake account, so Snowflake's end of password-only sign-in applies to them. Phase 1 (September 2025 to January 2026) required MFA for people signing in to Snowsight with a password. Phase 2 (May to July 2026) required a second factor for new human users and the type SERVICE for new non-human users. Phase 3 (August to October 2026) ends sign-in with a password alone for human users, blocks passwords for non-human users and moves LEGACY_SERVICE users to SERVICE. So a consumer's nightly job that read the share as a user with a password needs a service user with key-pair or OAuth sign-in. Snowflake says the dates can change by account, and the phases do not apply to reader accounts or trial accounts. The rest of this change is in What changed in 2025 and 2026: Snowflake, Databricks and table formats.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: when a share is stale or missing rows: the order of checks",
     "ol": [
      "**Pin down the claim.** Which table, which dates, which counts, in which time zone, and when the data last looked right. Ask for the query they ran.",
      "**Check the provider's side.** Did the provider's pipeline run? Look at its last load time, the newest timestamp in the source table and the provider's status page. A direct share shows changes at once, so a stale direct share means stale source data.",
      "**Check the delivery.** For a listing in another region, check the refresh schedule and the provider's LISTING_REFRESH_HISTORY (14 days per target region; failed refreshes also trigger a daily email to the provider). For a replication group, check its last refresh. For Databricks, the sync interval. For files, the newest complete batch.",
      "**Compare counts by day on both sides**, with the same filters and in UTC. A gap only on the latest day is usually lateness; the same gap on every day points to a filter or a join; totals that match while days differ point to a time zone.",
      "**Look for a filter.** A secure view that keeps rows where an account column equals `CURRENT_ACCOUNT()` returns nothing to a consumer missing from its mapping table, or listed by account name: `CURRENT_ACCOUNT()` returns the account locator (a short system ID such as XY12345), and `CURRENT_ACCOUNT_NAME()` the name. The provider can preview what a consumer sees with the session parameter SIMULATED_DATA_SHARING_CONSUMER.",
      "**Look for late data.** Rows that arrive after their day was loaded, such as corrections or slow sources, are missed by a consumer job that reads only new days. Reload a trailing window, such as the last 3 days, on every run, as Data pipelines: load, schedule, repair explains.",
      "**Report back with numbers:** what was wrong, since when, what was fixed, and how the customer can check it."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "-- provider side: one secure view, filtered per consumer account\nCREATE SECURE VIEW share_db.public.trades_v AS\nSELECT t.*\nFROM raw.trades t\nJOIN raw.customer_accounts a ON a.customer_id = t.customer_id\nWHERE a.snowflake_account = CURRENT_ACCOUNT();",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The mapping table must hold each consumer's account locator, the value `CURRENT_ACCOUNT()` returns in that consumer's session. Checked against Snowflake's secure view and CURRENT_ACCOUNT pages, not run.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: testing a search service with 6 questions",
     "p": "A made-up golden set for a support assistant: 6 questions, each with the chunk that answers it, run through the service with `limit` 5.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Question",
       "Right chunk",
       "Rank it came back at",
       "In the top 5?"
      ],
      "rows": [
       [
        "How do I reset a locked account?",
        "KB-112, chunk 2",
        "1",
        "Yes"
       ],
       [
        "Why is my export stuck at 99%?",
        "KB-405, chunk 1",
        "3",
        "Yes"
       ],
       [
        "Error E1043 when uploading",
        "KB-377, chunk 4",
        "1",
        "Yes"
       ],
       [
        "Can I change the billing contact?",
        "KB-210, chunk 1",
        "Not returned",
        "No"
       ],
       [
        "Does the API return deleted rows?",
        "KB-518, chunk 3",
        "7",
        "No"
       ],
       [
        "How long are logs kept?",
        "KB-090, chunk 2",
        "2",
        "Yes"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Recall at 5 is 4 of 6, or 67%. Read the two misses before changing anything. The billing question finds nothing because its answer sits in a PDF that was never chunked: a content gap, not a search problem. The API question finds the right article but a neighboring chunk, which suggests chunks too small to hold a question's answer in one piece. Fix one cause, rerun all 6 (in real life 30 to 50), and keep the set for every later change. The error code came back at rank 1 because keyword search catches exact strings that vector search alone can miss. Does the AI work? Test sets and graders covers graders and larger test sets.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: estimating the token cost before tagging 2 million tickets",
     "p": "AI_CLASSIFY has one rate: 1.62 AI credits per million tokens in Snowflake's Service Consumption Table of 2026-12-18. AI_COMPLETE's rate differs by model. The method:",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Step",
       "Numbers"
      ],
      "rows": [
       [
        "Average ticket length",
        "1,600 characters, about 400 tokens at 4 characters per token"
       ],
       [
        "Instructions and labels sent with each ticket",
        "About 100 tokens"
       ],
       [
        "Output",
        "One label, about 5 tokens"
       ],
       [
        "Tokens per ticket",
        "About 505"
       ],
       [
        "Tokens for 2 million tickets",
        "About 1,010 million, so 1,010 times the rate per million tokens"
       ],
       [
        "Check with a sample",
        "Run 1,000 tickets, read CREDITS in CORTEX_AI_FUNCTIONS_USAGE_HISTORY, and multiply by 2,000"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "At 1.62 AI credits per million tokens, the first full run costs about 1,636 AI credits, or about $3,300 at $2.00 each, plus the warehouse. After that, an incremental model that tags only the 20,000 new tickets of a day costs about 1% of that each day. The sample run matters more than the arithmetic, because real prompts carry more text than people expect.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Running a new prompt over a whole table before testing it on a sample.",
      "Indexing data in Cortex Search that some querying roles must not see.",
      "Judging search by eye on a few questions instead of a fixed golden set.",
      "Letting a powerful admin role own a Streamlit app, so every viewer acts with its rights.",
      "Telling a customer the share is broken before comparing counts by day in one time zone.",
      "Filtering a secure view on account names when `CURRENT_ACCOUNT()` returns the account locator.",
      "Forgetting that a listing in another region is a copy, only as fresh as its last refresh.",
      "Leaving unused search services running: serving bills per GB per month even with no queries, unless AUTO_SUSPEND is set.",
      "Writing new code with SNOWFLAKE.CORTEX.COMPLETE: it still runs, but AI_COMPLETE has been its updated version since 2025-11-21, and Snowflake says the old one will be deprecated by the end of 2026."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**Who pays when a consumer queries a share?** The provider pays for storage, the consumer for the warehouse that runs its queries. A reader account is the exception: the provider owns it and pays its compute too.",
      "**Does Snowflake's end of password-only sign-in affect a consumer?** Yes for its own users: from August to October 2026 people lose password-only sign-in, and jobs need a service user with key-pair or OAuth. Reader accounts are not covered."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Assistants over documents (RAG):** chunking, embeddings and hybrid search around Cortex Search",
      "**Does the AI work? Test sets and graders:** golden sets, recall and graders for testing retrieval",
      "**Metric definitions and SaaS numbers:** semantic views, which CoWork and Cortex Agents read",
      "**AI tools, in the interview and at work:** how to check SQL that AI wrote, and how to get tables ready for AI",
      "**Google Cloud for an AWS person:** Google Cloud access for a BigQuery share",
      "**Integration platforms: iPaaS, managed ELT and system flows:** managed ELT into Snowflake with Fivetran and Boomi Data Integration",
      "**Data pipelines: load, schedule, repair:** reloading a trailing window for late data",
      "**Tools in the posting that you have not used:** how to answer about a tool you have not used"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "How do you estimate the token cost before running AI_CLASSIFY over a big table?",
     "a": "Run the prompt on 1,000 rows, read CREDITS in CORTEX_AI_FUNCTIONS_USAGE_HISTORY, and multiply up to the full row count, plus the warehouse."
    },
    {
     "q": "What does a viewer need to open a Streamlit in Snowflake app, and whose rights do its queries use?",
     "a": "USAGE on the app, its database and its schema; every query runs as the owner's role, so give each app its own narrow owner role."
    },
    {
     "q": "A direct share looks a day behind. What does that tell you?",
     "a": "Within a region nothing is copied, so the consumer sees changes at once: a stale direct share means stale source data, so check the provider's pipeline first."
    }
   ],
   "sources": [
    {
     "title": "Snowflake: Cortex AI Functions (including LLM functions), read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql",
     "why": "the function list, and that functions not marked preview are generally available"
    },
    {
     "title": "Snowflake release note, 2025-06-02: Cortex AI Functions preview, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-06-02-cortex-aisql-public-preview",
     "why": "the first AI_ functions, announced as Cortex AISQL"
    },
    {
     "title": "Snowflake release note, 2025-11-04: Cortex AI Functions GA, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-11-04-cortex-aisql-operators-ga",
     "why": "which functions became generally available, and which already were"
    },
    {
     "title": "Snowflake release note, 2025-11-21: AI_COMPLETE GA, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-11-21-ai-complete-ga",
     "why": "AI_COMPLETE is the updated version of SNOWFLAKE.CORTEX.COMPLETE"
    },
    {
     "title": "Snowflake: COMPLETE (legacy), read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/functions/complete-snowflake-cortex",
     "why": "start new work with AI_COMPLETE; the legacy function will be deprecated by the end of 2026"
    },
    {
     "title": "Snowflake: CLASSIFY_TEXT (legacy), read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/functions/classify_text-snowflake-cortex",
     "why": "AI_CLASSIFY is the function going forward; deprecation by the end of 2026"
    },
    {
     "title": "Snowflake release note, 2025-07-25: AI_SENTIMENT, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-07-25-cortex-aisql-ai-sentiment",
     "why": "aspect-based sentiment, its categories, and SENTIMENT for a quick overall score"
    },
    {
     "title": "Snowflake: AI_FILTER, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/functions/ai_filter",
     "why": "syntax, Boolean result and the built-in optimization"
    },
    {
     "title": "Snowflake: AI_AGG, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/functions/ai_agg",
     "why": "syntax, and support for more rows than one model context"
    },
    {
     "title": "Snowflake: Cortex AI Functions privileges and access, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-privileges-and-access",
     "why": "USE AI FUNCTIONS, CORTEX_USER and AI_FUNCTIONS_USER, the PUBLIC defaults, and model access control"
    },
    {
     "title": "Snowflake: Cortex AI Functions cost, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-cost",
     "why": "token billing, the warehouse advice and AI_COUNT_TOKENS"
    },
    {
     "title": "Snowflake: CORTEX_AI_FUNCTIONS_USAGE_HISTORY view, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/account-usage/cortex_ai_functions_usage_history",
     "why": "hourly usage columns, latency and data from 2026-01-05"
    },
    {
     "title": "Snowflake: Cross-region inference, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cross-region-inference",
     "why": "CORTEX_ENABLED_CROSS_REGION, its defaults and what travels"
    },
    {
     "title": "Snowflake: Cortex Search overview, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview",
     "why": "hybrid search, query options, cost parts and limits"
    },
    {
     "title": "Snowflake: CREATE CORTEX SEARCH SERVICE, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/sql/create-cortex-search",
     "why": "syntax, defaults, the fixed embedding model, change tracking and privileges"
    },
    {
     "title": "Snowflake: Query a Cortex Search service, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/query-cortex-search-service",
     "why": "the REST endpoint, request fields, filters, limits and owner's rights"
    },
    {
     "title": "Snowflake release note, 2026-11-18: Retrieve Cortex Search GA, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2026/other/2026-11-18-cortex-search-retrieve-ga",
     "why": "CORTEX_SEARCH_RETRIEVE runs searches from SQL, per query or per row with LATERAL"
    },
    {
     "title": "Snowflake: About Streamlit in Snowflake, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/developer-guide/streamlit/about-streamlit",
     "why": "what an app is, and the two runtimes"
    },
    {
     "title": "Snowflake: Owner's rights and Streamlit in Snowflake apps, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/developer-guide/streamlit/object-management/owners-rights",
     "why": "apps run as the owner's role on the owner's warehouse"
    },
    {
     "title": "Snowflake: Runtime environments for Streamlit apps, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/developer-guide/streamlit/app-development/runtime-environments",
     "why": "warehouse and container runtimes, packages and suspension"
    },
    {
     "title": "Snowflake: Limitations of Streamlit in Snowflake, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/developer-guide/streamlit/limitations",
     "why": "Python versions, upload size, content security policy and replication"
    },
    {
     "title": "Snowflake: Privileges to create and use a Streamlit app, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/developer-guide/streamlit/object-management/privileges",
     "why": "USAGE on the app, database and schema (read as a search summary)"
    },
    {
     "title": "Snowflake: Introduction to Secure Data Sharing, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/data-sharing-intro",
     "why": "no copies, who pays, reader accounts, and direct shares limited to one region"
    },
    {
     "title": "Snowflake: Use secure objects to control data access, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/data-sharing-secure-views",
     "why": "share secure views, filter per consumer with CURRENT_ACCOUNT(), test with SIMULATED_DATA_SHARING_CONSUMER"
    },
    {
     "title": "Snowflake: CURRENT_ACCOUNT, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/sql-reference/functions/current_account",
     "why": "returns the account locator; CURRENT_ACCOUNT_NAME returns the name"
    },
    {
     "title": "Snowflake: Cross-Cloud Auto-Fulfillment, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/collaboration/provider-listings-auto-fulfillment",
     "why": "copies to other regions on a 1 minute to 8 day schedule, provider pays, LISTING_REFRESH_HISTORY and failure emails"
    },
    {
     "title": "Snowflake: Share data across regions and cloud platforms, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/secure-data-sharing-across-regions-platforms",
     "why": "listings or replication groups for consumers in other regions"
    },
    {
     "title": "Snowflake: MFA rollout, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/security-mfa-rollout",
     "why": "the three phases, their dates, and the exemption for reader and trial accounts"
    },
    {
     "title": "Snowflake release note, 2025-11-04: Snowflake CoWork GA, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-11-04-snowflake-intelligence",
     "why": "what CoWork does; the page is filed under its earlier name, Snowflake Intelligence"
    },
    {
     "title": "Snowflake release note, 2025-05-30: Openflow GA, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/release-notes/2025/other/2025-05-30-openflow",
     "why": "general availability, with some connectors still in preview"
    },
    {
     "title": "Snowflake: About Openflow, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/data-integration/openflow/about",
     "why": "an integration service built on Apache NiFi, with two deployment types"
    },
    {
     "title": "Google Cloud: Introduction to BigQuery sharing, read 2026-12-23",
     "url": "https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction",
     "why": "formerly Analytics Hub; exchanges, listings, linked datasets, who pays and egress controls"
    },
    {
     "title": "Google Cloud: BigQuery release notes, read 2026-12-23",
     "url": "https://docs.cloud.google.com/bigquery/docs/release-notes",
     "why": "Analytics Hub renamed BigQuery sharing on 2025-04-09"
    },
    {
     "title": "Databricks: What is OpenSharing?, read 2026-12-23",
     "url": "https://docs.databricks.com/aws/en/opensharing",
     "why": "the protocol, Databricks-to-Databricks and open sharing, history sharing and egress fees"
    },
    {
     "title": "Databricks press release, 2026-06-10: OpenSharing, read 2026-12-23",
     "url": "https://www.databricks.com/company/newsroom/press-releases/databricks-announces-opensharing",
     "why": "the new name for Delta Sharing, hosted by the Linux Foundation"
    },
    {
     "title": "Dune: Datashare, read 2026-12-23",
     "url": "https://dune.com/docs/datashare/datashare",
     "why": "the delivery targets and the identifiers each needs"
    },
    {
     "title": "Dune: Datashare FAQs, read 2026-12-23",
     "url": "https://dune.com/docs/datashare/datashare-faqs",
     "why": "freshness by plan, regions and storage cost"
    },
    {
     "title": "Dune: Changelog, read 2026-12-23",
     "url": "https://dune.com/docs/changelog.md",
     "why": "the Datashare status page section (February 2026), table health in the app (November 2026) and the 5-minute Databricks default (October 2026)"
    },
    {
     "title": "Snowflake: Service Consumption Table, effective 2026-12-18, read 2026-12-23",
     "url": "https://www.snowflake.com/legal-files/CreditConsumptionTable.pdf",
     "why": "AI credits per million tokens: 1.62 for AI_CLASSIFY"
    },
    {
     "title": "Snowflake: Cortex pricing, read 2026-12-23",
     "url": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/pricing",
     "why": "An AI credit costs $2.00 with global routing and $2.20 with regional routing"
    }
   ]
  },
  {
   "id": "gdb-signals",
   "title": "Buying signals: job changes, website visits and account-based marketing",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "salesops"
   ],
   "order": 98,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "Which events say an account may buy soon, how job changes and website visits are found and where they mislead, and how account-based marketing picks and measures target accounts.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "What is a buying signal, and which kinds do you trust most?",
     "p": "A buying signal is an event suggesting an account may buy soon. The strongest are about people: a past champion (someone who bought or loved your product at another company) joins a new company, a new decision maker arrives at a target account, or a key contact leaves a customer, a churn risk. Website visits are weaker, because reverse IP lookup names a company, not a person, and shared networks make even that a guess.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Job-change signals come in four kinds: past buyers and users who move to a new company, contacts promoted or moved inside an account, new decision makers at target accounts, and key contacts who leave your customers.",
      "One departure is two signals: a churn risk at the customer the person left, and a warm lead at the company the person joined.",
      "Reverse IP lookup matches a visitor's IP address to a company; HubSpot calls its matches probabilistic, because offices, VPNs and internet providers share addresses.",
      "First-party intent comes from your own website, emails and product; third-party intent comes from research on other sites, such as the more than 200,000 sites in HubSpot's intent network, and is noisier.",
      "ABM sorts target accounts into tiers (one-to-one, one-to-few, one-to-many), so the effort per account matches its value."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "UserGems (implementation, card read 2026-12-23): UserGems sells buyer signals and says teams use it to run ABM and outbound programs; candidate reports give a presentation or a mock account review as the work sample, and the card lists ABM and buying signals (job changes and website visits) as missing from the site. Telnyx (fde): the posting asks the hire to detect developer buying signals, and the card expects a design round on a signal engine.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**A past champion joined a company outside your ideal customer profile. Do you reach out?** Yes, lightly. A short personal note from the account owner keeps a real relationship warm. A full sequence and a seller's hours go to champions who joined companies that fit.",
      "**How would you show a customer that job-change signals produced pipeline?** Compare meetings and pipeline per 100 signal accounts with similar accounts without one, over the same months and by segment: champions often move to bigger companies that convert better anyway.",
      "**Can we identify the person behind a website visit?** Some vendors say so. The GDPR names IP addresses and cookie identifiers as online identifiers that can identify people, so naming EU visitors needs a lawful basis. Ask legal first.",
      "**What does an ABM program report instead of MQLs (marketing qualified leads)?** The share of target accounts engaged, meetings with people in their buying groups, and pipeline, win rate and deal size in target accounts compared with similar accounts outside the list."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Treating a company-level visit as a person. Reverse IP names a company at best, and a VPN or a shared office can name the wrong one.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Counting alerts instead of outcomes. A tool that fires 500 alerts a week has helped only if meetings and pipeline in those accounts rise against a comparison group.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling a list upload ABM. Without agreed target accounts, tiers and sales follow-up, it is only advertising to a list.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **buying signal** (also called an intent signal) is an event that suggests an account may be ready to buy now. The topic Enrichment, signals, scoring and routing covers outside events such as funding rounds and job postings, and how a score adds fit to intent. This section adds the signals built on people and visits, and the marketing model that uses them.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Signal",
       "What happened",
       "Why it matters",
       "Where it misleads"
      ],
      "rows": [
       [
        "Past champion joined a new company",
        "A former buyer or keen user of your product starts at another company",
        "A known person who already trusts the product",
        "The new company may not fit, or the person may have no say there"
       ],
       [
        "New decision maker at a target account",
        "A new executive or manager joins the buying group",
        "New leaders may change tools",
        "A title alone does not show interest"
       ],
       [
        "Key contact left a customer",
        "The champion or main user at a paying customer leaves",
        "A churn risk at the customer, and a lead where the person lands",
        "The account may be fine if others use the product"
       ],
       [
        "Company-level website visit",
        "Reverse IP matches visits to a company",
        "Pricing and docs pages viewed over several days suggest a real evaluation",
        "Shared IP addresses, VPNs and internet providers can name the wrong company"
       ],
       [
        "Third-party research intent",
        "Research on your topics rises across other websites",
        "Helps rank a long target list",
        "Broad topics; you cannot see the visits themselves"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "UserGems sells these signals: its pages list past champions, role changes, past evaluators, departures from customers, new hires and contact-level website visits among more than 30 signals. Its customer success managers show customers what the signals produced, and candidate reports describe a presentation or a mock account review in the loop. Telnyx wants an engineer to detect developer buying signals, which 'Developer buying signals: sign-ups, API use and docs visits' covers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: act on a job change",
     "ol": [
      "**Match.** The signal tool compares your past buyers, users and evaluators with new job data and flags each move.",
      "**Check fit.** Is the new company in your ideal customer profile (ICP), the kind of company that already buys from you? Is it already a customer, or owned by a seller?",
      "**Route.** An owned account goes to its owner, a new account goes by the routing rules, and a move into a current customer goes to its account manager as a new contact; Territories, lead routing and sales capacity covers the rules.",
      "**Reach out as a person.** Name the past work together and what it did for the old team, instead of starting a generic sequence.",
      "**Protect the customer that was left.** Find the next champion and check usage; \"An account at risk: low adoption, a quiet customer, a lost champion\" covers what to do when a champion leaves.",
      "**Measure by signal type.** Count meetings, pipeline and wins per 100 signals of each type, against similar accounts without a signal."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: read a website visit",
     "p": "HubSpot's buyer intent tools match a visitor's IP address to a company (reverse IP lookup). HubSpot calls the match probabilistic: an office network, a VPN or an internet provider can be shared, so an unrelated company can appear, and the tools identify the company, not the person. Visits by known contacts, who filled in a form or clicked a tracked email, are first-party and far more reliable. Read any visit with three questions: which pages (pricing and docs pages count more than the blog), how many visits over how many days, and whether the company fits.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Some vendors, UserGems among them, offer person-level website visits. Recital 30 of the GDPR (the EU's data protection law) names IP addresses and cookie identifiers as online identifiers that can be used to profile and identify people, and HubSpot's tools honor cookie opt-outs. Ask legal before identifying people, and avoid outreach that reveals tracking the person did not expect.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: run account-based marketing",
     "ol": [
      "**Agree the target account list with sales:** companies that fit the ICP, ranked by intent and by the likely size of the deal.",
      "**Tier it.** A 2021 MarTech article written with ITSMA, a B2B marketing research group, describes one-to-one programs for single big accounts, one-to-few programs for clusters of 5 to 15 accounts with similar problems, and one-to-many programs for several hundred or more named accounts (a third-party source).",
      "**Map the buying group** in each account: who decides, who approves the spending, who could block. HubSpot's ABM tools add a Target account property, an ICP tier and a Buying role property for this; \"Discovery call and mock demo\" covers the roles.",
      "**Coordinate the touches:** ads and email from marketing, outreach from sales, with signals deciding the timing.",
      "**Measure by account:** engaged accounts, meetings, pipeline and win rate in target accounts, against similar accounts outside the list."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: do job-change signals pay off? Check the mix first",
     "p": "A customer asks whether accounts with a job-change signal booked more meetings last quarter. All numbers are made up.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Group",
       "Accounts",
       "Meetings",
       "Per 100 accounts"
      ],
      "rows": [
       [
        "Signal, enterprise",
        "200",
        "40",
        "20"
       ],
       [
        "Signal, mid-market",
        "100",
        "5",
        "5"
       ],
       [
        "Signal, all",
        "300",
        "45",
        "15"
       ],
       [
        "No signal, enterprise",
        "400",
        "40",
        "10"
       ],
       [
        "No signal, mid-market",
        "1,600",
        "64",
        "4"
       ],
       [
        "No signal, all",
        "2,000",
        "104",
        "5.2"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Overall, 15 against 5.2 looks like nearly 3 times as many meetings. But two thirds of the signal accounts are enterprise, which book more meetings anyway. Within segments the lift is 2 times for enterprise (20 against 10) and 1.25 times for mid-market (5 against 4). At the no-signal rates of their own segments, the 300 signal accounts would have booked 24 meetings (200 x 10% plus 100 x 4%), so the signal added about 21 meetings, not 29. Report the 21, segment by segment. A gap that disappears or flips once you split by group is called Simpson's paradox; here the gap only shrinks.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Comparing signal accounts with all other accounts, when the signal accounts are bigger or already further along.",
      "Sending the same sequence for every signal type, so a past champion gets the message written for a stranger.",
      "Forgetting the customer side: a champion who leaves is a churn risk that someone must own.",
      "Letting a website visit alone trigger a sales call."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**Which do you act on first: a pricing page visit, a funding round, or a past champion who just joined?** The past champion: a known person who trusts the product, at a company I can check. Funding says money may exist; an anonymous visit may be a student or competitor."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Discovery call and mock demo:** the roles in a buying group",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** what to do when a champion leaves a customer, and account reviews that show a customer what the product produced",
      "**Territories, lead routing and sales capacity:** sending each signal to the right owner",
      "**A/B tests: design, pitfalls and the readout:** comparison groups, and differences that come from the mix"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Why is one departure from a customer two signals?",
     "a": "It is a churn risk at the customer the person left, and a warm lead at the company they joined."
    },
    {
     "q": "How do first-party and third-party intent differ?",
     "a": "First-party: your own website, emails and product. Third-party: research on other sites, such as the more than 200,000 sites in HubSpot's intent network, and it is noisier."
    },
    {
     "q": "What is account-based marketing (ABM), and how is it judged?",
     "a": "Sales and marketing aim at an agreed list of target accounts, sorted into tiers. It is judged by meetings and pipeline in those accounts, not by lead counts."
    }
   ],
   "sources": [
    {
     "title": "Signals (UserGems), read 2026-12-23",
     "url": "https://www.usergems.com/product/signals",
     "why": "Past champions, role changes, past evaluators, departures from customers, new hires, contact-level website visits"
    },
    {
     "title": "UserGems home page, read 2026-12-23",
     "url": "https://www.usergems.com/",
     "why": "More than 30 signals, including job changes, contact-level intent and website visits"
    },
    {
     "title": "Buyer intent, intent signals and custom signals FAQ (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/data-management/buyer-intent-intent-signals-and-custom-signals-frequently-asked-questions",
     "why": "Reverse IP names a company, not a person; matches are probabilistic; shared networks; cookie opt-outs"
    },
    {
     "title": "Use research intent (HubSpot), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/reports/use-research-intent",
     "why": "Third-party research intent from a network of more than 200,000 websites"
    },
    {
     "title": "Get started with account-based marketing in HubSpot, read 2026-12-23",
     "url": "https://knowledge.hubspot.com/branding/get-started-with-account-based-marketing-in-hubspot",
     "why": "Target account, ICP tier and buying role properties"
    },
    {
     "title": "The next wave of ABM: a blended approach (MarTech, 2021-09-07), read 2026-12-23",
     "url": "https://martech.org/next-wave-abm-blended-approach-part-1/",
     "why": "One-to-one, one-to-few and one-to-many ABM; a third-party source written with ITSMA"
    },
    {
     "title": "General Data Protection Regulation (EUR-Lex), read 2026-12-23",
     "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
     "why": "Recital 30: IP addresses and cookie identifiers as online identifiers"
    },
    {
     "title": "Customer Success Manager (UserGems posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/usergems/jobs/5353624004",
     "why": "UserGems' product and the customer success role (saved copy)"
    },
    {
     "title": "Simpson's paradox (Stanford Encyclopedia of Philosophy), read 2026-12-23",
     "url": "https://plato.stanford.edu/entries/paradox-simpson/",
     "why": "An overall difference can disappear or reverse inside groups; in the job-change example it only shrinks"
    }
   ]
  },
  {
   "id": "gdb-signals-dev",
   "title": "Developer buying signals: sign-ups, API use and docs visits",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "salesops"
   ],
   "order": 99,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How a usage-based developer platform finds accounts ready for sales in its own product data, what a product-qualified lead is, and how to prove that a signal finds buyers.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you find buying signals on a self-serve developer platform such as Telnyx?",
     "p": "On a self-serve developer platform, the best buying signals come from product use: sign-up, API key created, first successful call and usage growth. A product-qualified lead (PQL) is an account whose use crosses a line that predicted paying or growing in the past, such as traffic rising week after week across several keys. Before sellers trust a signal, I test it on last year's accounts and keep a holdout group to see what it adds.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "Follow the funnel: sign-up, API key created, first successful call, steady use, growing use, then a paid plan or a contract.",
      "Use changes, not totals: use that grows for weeks and spreads to more keys or users says more than one big burst, which may be a load test.",
      "Combine use with fit: an engineer at a large company testing on a free account is a different lead from a hobby project.",
      "With usage-based pricing, as at Telnyx, use is revenue, so a sudden drop is a churn signal that needs an owner too.",
      "Two numbers from the past prove a signal: the share of flagged accounts that paid, and the share of paying accounts it flagged (precision and recall)."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Telnyx (fde, card read 2026-12-23): the posting asks the hire to detect developer buying signals across third-party platforms, build the internal signal engine for agents to query, and measure the impact on pipeline and revenue. The card expects the system design round to ask for that engine (sources, scoring, routing and proof that a signal predicts pipeline) and lists developer buying signals as missing from the site.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**What goes into a PQL score for a voice and messaging API?** First successful call, days with traffic, 4-week growth, more keys or users, phone numbers bought, verified business, pricing or enterprise docs visits: each weighted by how well it predicted paying.",
      "**Sales says PQLs are junk. What do you check?** Meetings and deals from PQLs against other leads, which rule fired for the bad ones, and their fit. Often the line is too low, or test and student accounts remain.",
      "**Docs visits spiked from one company's network. Is that a signal?** A weak one alone: it may be one engineer reading. Together with a new API key, signed-in docs use and growing calls from that company, it is strong.",
      "**How would an AI agent use the signal engine?** It queries an account's signals, with facts and dates, then drafts outreach or a note to the owner; a person approves before sending. The engine, not the model, computes scores."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Scoring sign-ups. Many sign-ups never make a call; the first successful call and repeat use separate builders from browsers.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Alerting sales on every usage spike. A load test or a bug in the customer's code can spike traffic for an hour, so look for growth that lasts.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Judging a signal by the deals it touched. Accounts that would have bought anyway touch it too; only a holdout group shows what it adds.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **product-qualified lead (PQL)** is an account, or a user, whose use of a free or trial product has crossed a line that predicts buying. It is the product-led cousin of a marketing qualified lead (MQL), which rests on marketing activity such as downloads and form fills. Each company sets its own line from its own data.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Telnyx shows how the funnel starts on such a platform. Its site says to start with an API key, developers create keys in its Mission Control Portal, its docs suggest a read-only first request (`GET /v2/balance`) to confirm that the key works, and its rates are usage-based and published. Every step, from the first key to growing traffic, leaves data the company owns.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Telnyx asks this hire to detect developer buying signals, build the signal engine its agents query, and measure the effect on pipeline and revenue. A design round on that engine is a likely question. A good answer names the signals, the score, the routing and the proof.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: design a developer signal engine",
     "ol": [
      "**Define the outcome**, such as a paid plan or a contract within 90 days of the signal. Without it, nothing can be tested.",
      "**Collect events per account:** sign-up, key created, first successful call, daily calls or messages, numbers bought, users added, docs and pricing page views, and any outside sources.",
      "**Tie users to accounts** by company email domain, leaving out free email domains, and add company facts by enrichment, as the topic Enrichment, signals, scoring and routing describes.",
      "**Build weekly features:** days active, growth over 4 weeks, number of keys and users, product areas used.",
      "**Set the line from the past.** Score last year's accounts and pick the rule with the best pair of proof numbers: the share of flagged accounts that paid (what machine learning calls precision) and the share of paying accounts it flagged (recall).",
      "**Route with context.** Send each PQL to its owner, or by territory, with the facts that fired; small accounts get self-serve help instead of a seller. Territories, lead routing and sales capacity covers the rules.",
      "**Serve it to agents.** A query by account returns the signals with their facts and dates; an agent may draft a note, and a person approves before anything is sent. Agents that act, and their limits covers the limits.",
      "**Keep a holdout group.** Leave a random part of flagged accounts without outreach and compare how often each group pays, as the topic Measure GTM work, and keep email out of spam explains."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: two rules tested on last year's accounts",
     "p": "Last year 4,000 accounts made a first successful call, and 200 of them (5%) paid within 90 days. All numbers are made up.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Rule",
       "Accounts flagged",
       "Of those, paid",
       "Paying accounts found"
      ],
      "rows": [
       [
        "A: 1,000 or more calls in any one day",
        "600",
        "90 (15%)",
        "90 of 200 (45%)"
       ],
       [
        "B: calls grew 3 weeks in a row, on 2 or more API keys",
        "300",
        "105 (35%)",
        "105 of 200 (52.5%)"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Rule B wins on both numbers: a flagged account pays 7 times as often as the average account (35% against 5%), and the rule finds more of the payers. Rule A's one-day bursts include load tests and bugs. The practice exercise 'Is the usage signal worth a seller's time?' adds the holdout group and the cost of the calls.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Building the score before agreeing what outcome it predicts.",
      "Counting a company once per user, so one busy team looks like five leads.",
      "Leaving test and student accounts in the data, which lowers every rate.",
      "Keeping a rule after the product or the pricing changes, without testing it again."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**The posting mentions signals on third-party platforms. Which would you look at?** I would ask which they use today. Examples are public code that uses its libraries and questions in developer forums; each needs a tie to a company, and a test."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Territories, lead routing and sales capacity:** who gets each lead, and how fast",
      "**A/B tests: design, pitfalls and the readout:** holdouts, and whether a difference is real",
      "**Agents that act, and their limits:** agents that act, with a person approving",
      "**APIs: pages, limits, retries and webhooks:** reading usage data through APIs with limits and retries",
      "**Keeping a customer: onboarding, accounts at risk, renewals:** a drop in use as a churn risk"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What should a developer signal engine define before anything else, and why?",
     "a": "The outcome, such as a paid plan or a contract within 90 days of the signal. Without it, nothing can be tested."
    },
    {
     "q": "Why does a rule like 'calls grew 3 weeks in a row, on 2 or more API keys' beat '1,000 or more calls in any one day'?",
     "a": "In last year's made-up test, its flagged accounts paid 35% of the time against 15%, and it found more payers, 52.5% against 45%. One-day bursts include load tests and bugs."
    },
    {
     "q": "With usage-based pricing, as at Telnyx, why does a sudden drop in use matter?",
     "a": "Use is revenue, so a sudden drop is a churn signal, and it needs an owner too."
    }
   ],
   "sources": [
    {
     "title": "Telnyx home page, read 2026-12-23",
     "url": "https://telnyx.com/",
     "why": "Start with an API key; voice, messaging, numbers and AI products"
    },
    {
     "title": "API authentication (Telnyx docs), read 2026-12-23",
     "url": "https://developers.telnyx.com/docs/development/api-fundamentals/authentication",
     "why": "API keys from the Mission Control Portal; GET /v2/balance as a safe first request"
    },
    {
     "title": "Telnyx developer documentation index (llms.txt), read 2026-12-23",
     "url": "https://developers.telnyx.com/llms.txt",
     "why": "One bill with usage-based rates published openly"
    },
    {
     "title": "Forward Deployed Engineer, GTM and RevOps (Telnyx posting), read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/telnyx54/jobs/8240985003",
     "why": "Detect developer buying signals; build the signal engine for agents to query (saved copy)"
    },
    {
     "title": "Precision, recall and F-measures (scikit-learn), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/model_evaluation.html",
     "why": "Precision and recall, the two numbers that prove a rule"
    }
   ]
  },
  {
   "id": "gdb-bitools",
   "title": "Other BI tools: Domo, Hex, Sigma and ThoughtSpot, piece by piece",
   "roles": [
    "analyst",
    "bi-ae",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "less",
    "solutions": "less",
    "data-ai": "less"
   },
   "topics": [
    "bitools"
   ],
   "order": 100,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "The BI tools the owner's postings name besides Power BI, Tableau and Looker: how Domo, Hex and ThoughtSpot load, shape and show data, where shared logic belongs, what uses Domo credits, and what changed in 2025 and 2026.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How does Domo work, where should shared logic live, and what are Hex and ThoughtSpot?",
     "p": "Domo stores data in DataSets, reshapes it in Magic ETL DataFlows, and shows it in cards with Beast Mode calculations. Logic many cards share belongs in one DataFlow with a certified output, since a Beast Mode runs separately in every card. Domo sells credits, not seats, and since 2026-09-22 it belongs to Progress Software. Hex is a notebook of SQL and Python cells published as apps; ThoughtSpot answers typed questions from a semantic model.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "A Domo **DataSet** is a stored table loaded by a connector (Domo lists more than 1,000), a file, an API or Workbench (a Windows app that uploads data), or a federated link that runs each query in your own warehouse.",
      "**Magic ETL** turns input DataSets into output DataSets with drag-and-drop tiles, and a DataFlow runs only by hand until you schedule it on a trigger.",
      "**Beast Mode** is a calculated field in a card; saved to the DataSet it serves other cards, but it cannot be certified, and Domo advises moving heavy calculations into a DataFlow.",
      "Domo credits pay for data loads, DataFlow runs, stored rows and AI features, while card views count against a yearly allowance, so refresh schedules are the main cost lever.",
      "Hex's AI features, once called Hex Magic, are now agents such as the Notebook Agent and Hex Threads, and they work best on endorsed data (tables an admin marked as trusted) and semantic models."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "More important for analyst: Acquia, Cloud Financial Analyst (FinOps) (applied 2026-12-23) asks for Domo and CloudZero dashboards that serve as the one trusted source for cloud cost, and its card expects the hiring manager meeting to probe Domo as a gap. Less important for bi-ae: Coinbase, Data Analytics Engineer (applied 2026-12-18) names Hex, Looker or Tableau; Carrot (applied 2026-12-22) names DOMO among four BI tools; BaubleBar (applied 2026-12-22) names Sigma among four. Less important for solutions: Lattice, GTM Engineer (applied 2026-12-23) names Looker, Tableau, Hex or Sigma, and Appfire, Customer Success Manager (applied 2026-12-23) names Salesforce and Sigma. Less important for data-ai: Bold Orange, Snowflake Data Engineer (applied 2026-12-22) names Sigma or ThoughtSpot among five BI tools. No card describes a round that tests Hex, Sigma or ThoughtSpot. Cards researched 2026-12-23.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Where do you split a shared cost in Domo, such as a cluster many teams use?** In one Magic ETL DataFlow writing an allocated cost DataSet, with a written rule and a certified output. Every card reads the same numbers, not its own Beast Mode math.",
      "**How would you lower a Domo bill without losing dashboards?** Run DataFlows only as often as decisions need, drop unused outputs, keep fewer old rows, and use views (half the storage credits). Users are free, so removing them saves nothing.",
      "**The Domo dashboard and the CloudZero dashboard disagree for October. What do you check?** Whether both use the same cost basis (billed or amortized), dates (usage or invoice) and shared-cost split. Then whether the Domo DataFlow ran after the last data load.",
      "**A Hex Threads answer and the published Hex app show different revenue. What do you do?** Open the answer's steps to see its tables and filters, and compare with the app's SQL. Point Threads at endorsed data or the semantic model, so both use one definition.",
      "**What are Spotter and a Liveboard in ThoughtSpot?** A Liveboard is ThoughtSpot's interactive dashboard. Spotter is its AI analyst: it turns a typed question into search tokens, or AgentQL for complex ones, on the semantic model, then SQL."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Saying Domo charges per user: its pricing page offers unlimited users with no per-seat fees, and credits pay for data loads, DataFlow runs, storage and AI.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Copying a shared-cost split into a Beast Mode on every card: the math runs separately in each card, cannot be certified, and drifts when someone edits one card.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Putting Domo's row permissions on a DataFlow's inputs: inputs cannot be restricted, so the policy belongs on the output DataSet.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling Hex a dashboard tool only: it is a notebook of SQL and Python cells, and its apps are cells picked from a notebook and published.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "The owner's postings name seven BI tools (business intelligence tools, for dashboards and reports). Power BI has a topic of its own. Tableau and Looker are in this topic. Tools in the posting that you have not used explains the three layers every BI tool shares (a connection to the data, a model where joins and metric definitions live, and what people look at) and how to answer for a tool you have not used. This subject puts the other four tools on those layers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Tool",
       "Where the data comes from",
       "Where shared logic lives",
       "What people look at"
      ],
      "rows": [
       [
        "Domo",
        "DataSets loaded by connectors, files, APIs or Workbench, or federated links to your warehouse",
        "Magic ETL and SQL DataFlows; Beast Mode inside cards",
        "Cards on pages"
       ],
       [
        "Hex",
        "A connection to the warehouse, queried by SQL cells",
        "SQL and Python cells, and semantic models",
        "Apps published from a notebook, and Hex Threads answers"
       ],
       [
        "ThoughtSpot",
        "Your data platforms",
        "Semantic models, from your platform or built in ThoughtSpot",
        "Liveboards and Spotter answers"
       ],
       [
        "Sigma",
        "The cloud data warehouse, queried live",
        "A grid that looks like a spreadsheet",
        "Covered in Tools in the posting that you have not used"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Acquia's Cloud Financial Analyst will build Domo and CloudZero dashboards that serve as the one trusted source for cloud cost, and the posting lists Domo as its BI tool, with SQL a plus (posting read 2026-12-22). Its card expects the hiring manager, who leads FP&A (financial planning and analysis), to probe Domo among the gaps. The cloud cost side of that job (allocation, commitments, CloudZero and AWS Cost Explorer) is in Cloud cost: allocation, commitments and egress.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Coinbase's Data Analytics Engineer prepares and checks the datasets behind dashboards in Hex, Looker or Tableau. Lattice's GTM Engineer names Looker, Tableau, Hex or Sigma; Carrot names DOMO among four tools; BaubleBar and Appfire name Sigma; Bold Orange names Sigma or ThoughtSpot (postings read 2026-12-18 to 2026-12-23). No card describes a round that tests these four tools, so outside Acquia a clear sentence on each is enough.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Domo, piece by piece",
     "table": {
      "head": [
       "Piece",
       "What it is",
       "Watch for"
      ],
      "rows": [
       [
        "DataSet",
        "A stored table, loaded by a connector, a file, an API or Workbench; or a federated link, where Domo sends each query to your warehouse instead of copying the data",
        "Every load of a table uses a credit; a federated card is only as fast as the warehouse"
       ],
       [
        "Magic ETL DataFlow",
        "Drag-and-drop tiles from input DataSets to output DataSets; the Add Formula tile works row by row, and Group By does the sums",
        "It runs by hand until you schedule it on a trigger; each completed run uses a credit for each output table"
       ],
       [
        "Beast Mode",
        "A calculated field built in Analyzer, the card editor; saved to the DataSet, it serves every card on that DataSet; FIXED functions compute totals at a chosen level, such as a percent of total",
        "It runs only when a card loads, it cannot be certified, and Domo advises moving heavy calculations into a DataFlow"
       ],
       [
        "Cards and pages",
        "A card is one chart or table; a page holds cards",
        "Each load, refresh, drill or filter of a card counts against the card-load allowance in the contract"
       ],
       [
        "PDP and certification",
        "PDP (Personalized Data Permissions) limits which rows each person sees; certification gives reviewed cards and DataSets a company or department badge",
        "Inputs to a DataFlow cannot be restricted by PDP, so put policies on its output DataSets; certification is off until an admin sets up an approval process"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "For one trusted source of numbers, load each source once, do the shared logic in one DataFlow, certify its output DataSet, put PDP on that output, and build every card on it. Keep Beast Modes for display math that belongs to one card.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Domo's credits, AI features and owner in December 2026",
     "p": "Domo's pricing page offers unlimited users and credit-based pricing with no per-seat fees (checked 2026-12-23). Its consumption terms, last updated 2026-10-07, say what uses credits; the price of a credit is set in each contract.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Activity",
       "Credits, by Domo's terms of 2026-10-07"
      ],
      "rows": [
       [
        "Loading data (connector, file, API, Workbench)",
        "1 for each table created or updated"
       ],
       [
        "A Magic ETL run",
        "1 for each output table created or updated (2 with data science, R or Python tiles)"
       ],
       [
        "Many runs in one day",
        "Billed runs per table per day are capped: 10 to 24 runs bill as 10, 25 to 39 as 15, 40 to 96 as 20, 97 or more as 25"
       ],
       [
        "Stored rows",
        "1 per million rows a month; rows in views, 1 per 2 million"
       ],
       [
        "Card loads",
        "No credits: a yearly allowance set in the contract"
       ],
       [
        "AI",
        "AI Pro features use credits since 2025-10-01; AI chat joined AI Pro on 2026-11-01"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The AI helpers that write a Beast Mode, a SQL query or a Magic ETL formula stayed free when AI Pro pricing began. The owner changed too: Progress Software completed its purchase of substantially all of Domo's AI and data platform business on 2026-09-22, for $400 million, and the product still carries the Domo name on domo.com (checked 2026-12-23).",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Hex, cell by cell",
     "p": "Hex is a data notebook: a project is a list of cells. A SQL cell runs on a warehouse connection, and its result can be used downstream as a Pandas dataframe (a table in Python), so a Python cell picks up where the SQL left off. An app is a set of cells picked from a project and published as a dashboard, a report or an interactive data app.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Hex's AI features were once called Hex Magic, first released in February 2023. Hex's documentation now names them as agents. The **Notebook Agent** (launched in 2025) writes SQL, Python, charts and notes for people who can check the code. **Hex Threads** answers business users in a chat: it went into public beta on 2025-10-01, is now on all plans for the Explorer role and up, prefers endorsed data and semantic models, and can be limited to them. The Modeling Agent builds semantic models, and in Context Studio admins and managers review what the agents did and manage what they may use.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "On 2026-10-27 Hex announced Hex 4.0, a rewrite built for AI agents, together with a $100 million funding round.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: ThoughtSpot and Sigma in brief",
     "p": "ThoughtSpot is built on search over data. Its AI analyst, **Spotter**, turns a simple typed question into search tokens and, since 2026, a complex one into AgentQL (its own query language). Both are built on the semantic model and become SQL, so the model decides what a word like revenue means. ThoughtSpot's December 2026 documentation lists Spotter 3, which also reads unstructured data (text such as documents), next to Spotter Classic. A **Liveboard** is ThoughtSpot's interactive dashboard, and Spotter can work beside it in a side panel.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Sigma looks like a spreadsheet but queries the cloud data warehouse live; Tools in the posting that you have not used covers it.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a shared cluster's cost split once in a DataFlow",
     "p": "A made-up company's October cloud bill has $60,000 of costs that belong to one team each, plus a $12,000 Kubernetes cluster (a group of servers whose containers many teams share). The rule, agreed with Finance: split the cluster by each team's share of its CPU hours. In Magic ETL, Group By tiles add up CPU hours by team and for the whole cluster, a join puts the two next to each other, an Add Formula tile computes each team's share times $12,000, and the output DataSet, allocated_cost, is certified.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Team",
       "Own costs",
       "Cluster cost, by CPU hours",
       "Fully loaded"
      ],
      "rows": [
       [
        "A",
        "$30,000",
        "50%: $6,000",
        "$36,000"
       ],
       [
        "B",
        "$18,000",
        "30%: $3,600",
        "$21,600"
       ],
       [
        "C",
        "$12,000",
        "20%: $2,400",
        "$14,400"
       ],
       [
        "Total",
        "$60,000",
        "$12,000",
        "$72,000"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "code": "-- A check anyone can run on the same rows (Domo also has SQL DataFlows)\nSELECT u.team,\n       d.direct_cost,\n       ROUND(1.0 * s.amount * u.cpu_hours / t.hours, 0) AS shared_cost,\n       d.direct_cost + ROUND(1.0 * s.amount * u.cpu_hours / t.hours, 0) AS fully_loaded\nFROM cluster_usage u\nJOIN direct_costs d ON d.team = u.team\nCROSS JOIN (SELECT SUM(cpu_hours) AS hours FROM cluster_usage) t\nCROSS JOIN shared_cost s\nORDER BY u.team;",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The three cluster shares add back to the $12,000 bill, which is the first check to show a Finance reviewer. Every card reads allocated_cost, so the Finance page, the engineering page and the leaders' page agree. A percent-of-total label on one card is display math, so a Beast Mode with a FIXED function is fine there.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Run once a day, the DataFlow bills 1 credit a day for its one output table, about 30 a month. Run hourly, it would bill 10 a day under the daily cap, about 300 a month, and a monthly cost review does not need hourly numbers.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Copying the same cost split into a Beast Mode on every card.",
      "Leaving a DataFlow on manual runs, so the dashboard quietly shows old data.",
      "Putting PDP on a DataFlow's inputs instead of its outputs.",
      "Comparing Domo and CloudZero totals without checking the cost basis, the dates and the shared-cost rule.",
      "Treating an answer from Hex Threads or Spotter as checked because it came from the BI tool."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What changed at Domo in 2025 and 2026?** AI Pro features began to use credits on 2025-10-01, Progress Software bought Domo's AI and data platform business on 2026-09-22, and AI chat moved into AI Pro on 2026-11-01."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Tools in the posting that you have not used:** the three layers of any BI tool, Sigma and Metabase, and how to answer for a tool you have not used",
      "**Power BI:** Power BI and DAX",
      "**Cloud cost: allocation, commitments and egress:** the cloud cost side of Acquia's job: allocation, commitments, CloudZero and Cost Explorer",
      "**Improve a dashboard:** making a dashboard that leaders use",
      "**Metric definitions and SaaS numbers:** defining a metric once so every dashboard agrees"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "When is a Beast Mode the right place for a calculation?",
     "a": "For display math that belongs to one card, such as a percent-of-total label with a FIXED function; shared logic goes in a DataFlow."
    },
    {
     "q": "How many Domo credits does a completed Magic ETL run use?",
     "a": "1 per output table created or updated (2 with data science, R or Python tiles), with a daily cap: 10 to 24 runs bill as 10."
    },
    {
     "q": "What are Hex's AI features called now, and what data do they work best on?",
     "a": "Agents, such as the Notebook Agent and Hex Threads, once called Hex Magic; they work best on endorsed data and semantic models."
    }
   ],
   "sources": [
    {
     "title": "Domo: Glossary (last modified 2026-05-27), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360043427453",
     "why": "DataSet, DataFlow, card, page, Analyzer, Data Center, connector and Workbench"
    },
    {
     "title": "Domo: Getting Started for Data Engineers, read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/Getting-Started-for-Data-Engineers",
     "why": "Ways to connect data: files, more than 1,000 connectors, Workbench and federated sources; certification and SQL DataFlows"
    },
    {
     "title": "Domo: Manage Your Federated Data Connection (last modified 2026-11-24), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360042932974",
     "why": "Queries run in your own database, without copying the data into Domo"
    },
    {
     "title": "Domo: Create a Magic ETL DataFlow (last modified 2026-11-06), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360055259234",
     "why": "Input and output DataSets, tiles, manual runs until a trigger is set, and PDP on outputs only"
    },
    {
     "title": "Domo: Write Formulas in Magic ETL (last modified 2026-11-10), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360044258533",
     "why": "The Add Formula tile works row by row; aggregates go in Group By"
    },
    {
     "title": "Domo: Create a Beast Mode Calculation (last modified 2026-12-04), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360043429913",
     "why": "Calculated fields in Analyzer, saving to the DataSet, and moving heavy calculations into a DataFlow"
    },
    {
     "title": "Domo: Beast Mode FAQs (last modified 2026-11-13), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360043430053",
     "why": "Beast Modes run only in cards, cannot be certified, and are shared through the DataSet"
    },
    {
     "title": "Domo: Beast Mode FIXED Functions (last modified 2026-05-27), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/4408174643607",
     "why": "Totals at a chosen level and percent of total inside a card"
    },
    {
     "title": "Domo: Certify Cards and DataSets (last modified 2026-11-24), read 2026-12-23",
     "url": "https://www.domo.com/docs/s/article/360043430613",
     "why": "Company and department badges, approval processes, off by default"
    },
    {
     "title": "Domo: Pricing, read 2026-12-23",
     "url": "https://www.domo.com/pricing",
     "why": "Unlimited users and credit-based pricing with no per-seat fees"
    },
    {
     "title": "Domo: Consumption Supplemental Terms (last updated 2026-10-07), read 2026-12-23",
     "url": "https://www.domo.com/consumption-terms",
     "why": "Credits for data loads, DataFlow runs and stored rows, daily caps, card-load allowance, and AI chat in AI Pro from 2026-11-01"
    },
    {
     "title": "Domo: Domo AI Pro (September 2025), read 2026-12-23",
     "url": "https://www.domo.com/product/new-features/domo-ai-pro",
     "why": "AI Pro priced by consumption from 2025-10-01; the Beast Mode, SQL and Magic ETL formula assistants stay free"
    },
    {
     "title": "Progress Software: Completes Acquisition of Domo's AI and Data Platform Business (2026-09-22), read 2026-12-23",
     "url": "https://investors.progress.com/news-releases/news-release-details/progress-software-completes-acquisition-domos-ai-and-data",
     "why": "The purchase, its date and the $400 million price"
    },
    {
     "title": "Hex: AI overview, read 2026-12-23",
     "url": "https://learn.hex.tech/docs/getting-started/ai-overview",
     "why": "The former Hex Magic name and today's agents: Notebook Agent, Threads, Modeling Agent and Context Studio"
    },
    {
     "title": "Hex: Threads, read 2026-12-23",
     "url": "https://learn.hex.tech/docs/explore-data/threads",
     "why": "On all plans for Explorers and up, governed to endorsed data or semantic models, tool calls shown"
    },
    {
     "title": "Hex: SQL cells, read 2026-12-23",
     "url": "https://learn.hex.tech/docs/explore-data/cells/sql-cells/sql-cells-introduction",
     "why": "SQL results used downstream as a Pandas dataframe"
    },
    {
     "title": "Hex: Apps, read 2026-12-23",
     "url": "https://learn.hex.tech/docs/share-insights/apps/apps-introduction",
     "why": "Apps are curated cells published as a dashboard, report or data app"
    },
    {
     "title": "Hex: Fall 2025 launch (2025-10-01), read 2026-12-23",
     "url": "https://hex.tech/blog/fall-2025-launch/",
     "why": "Notebook Agent launched weeks earlier; Threads in public beta"
    },
    {
     "title": "Hex: A new era for Hex and data (2026-10-27), read 2026-12-23",
     "url": "https://hex.tech/blog/hex-new-era/",
     "why": "Hex 4.0 as a rewrite for agents, the $100 million round, and Magic features first released in February 2023"
    },
    {
     "title": "ThoughtSpot documentation: Spotter (version 26.12.0.cl), read 2026-12-23",
     "url": "https://docs.thoughtspot.com/cloud/26.12.0.cl/spotter",
     "why": "Spotter as an AI analyst built on search, its versions, and the Liveboard side panel"
    },
    {
     "title": "ThoughtSpot: Liveboard, read 2026-12-23",
     "url": "https://www.thoughtspot.com/glossary/liveboard",
     "why": "A Liveboard is ThoughtSpot's interactive dashboard"
    },
    {
     "title": "Acquia: Cloud Financial Analyst (FinOps) posting, read 2026-12-22",
     "url": "https://job-boards.greenhouse.io/acquia/jobs/8488139",
     "why": "Domo and CloudZero dashboards as the single source of truth for cloud cost; Domo named, SQL a plus"
    },
    {
     "title": "ThoughtSpot documentation: AgentQL (version 26.12.0.cl), read 2026-12-23",
     "url": "https://docs.thoughtspot.com/cloud/26.12.0.cl/agentql",
     "why": "Search tokens for simple questions, AgentQL for complex ones"
    }
   ]
  },
  {
   "id": "gdb-hrdata",
   "title": "HR data: recruiting funnels, headcount against plan, and small groups",
   "roles": [
    "analyst",
    "data-ai"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "less"
   },
   "topics": [
    "hrdata"
   ],
   "order": 101,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "The recruiting and workforce numbers an HR analyst reports, with exact definitions from Oracle, OPM and the Bureau of Labor Statistics, the basics of Oracle Recruiting Cloud, the rules for hiding small groups, and what changed in 2025 and 2026.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How would you report time to fill, offer acceptance and headcount against plan?",
     "p": "Write down each metric's start, end and population first. In Oracle's analytics, time to fill runs from the day a job requisition (an approved request to hire) opens to the day it is filled, and offer acceptance is offers accepted divided by offers extended. Explain a gap to the headcount plan as hires behind plan, exits ahead of plan and start dates next month, and merge any group too small to keep people anonymous.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "A **job requisition** is an approved request to hire, with a number of openings; time to fill and aging are counted per requisition, not per candidate.",
      "Name the clock: Oracle's time to hire runs from requisition open to the HR Processed state, its applicant version starts at the application, and the federal standard from OPM (the Office of Personnel Management) is 80 calendar days from a validated hiring need to the first day at work.",
      "An average time to fill covers finished requisitions only, while the slow ones are still open, so show aging beside it.",
      "Variance to plan is actual minus plan; split it into hires behind plan, exits ahead of plan and accepted offers that start next month.",
      "Merge or hide any group smaller than a minimum size, often 5, and check that totals cannot give the hidden number back."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "More important for analyst: Hilton, Analyst, Workforce Insights & Analytics (applied 2026-12-22) delivers weekly and monthly workforce and recruiting reports, and candidate reports on Hilton analyst and HR data roles from 2023 to 2026 describe a small data set analyzed and presented to the team; the posting requires Excel and names SQL, Oracle Recruiting Cloud and OTBI. Less important for data-ai: Deepgram, People AI Operations Specialist (applied 2026-12-23) names an applicant tracking system and an HR system, and its card only guesses at a SQL task on a people metric. Cards researched 2026-12-23.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**A leader wants turnover by location every month. What do you build?** Define it first: separations in the month divided by average headcount, voluntary and involuntary apart, employees only. Then monthly and rolling 12-month rates, merging locations under the minimum group size.",
      "**Time to fill rose by 10 days. What do you check first?** Whether the definition or mix changed: suspended requisitions, a new requisition type, harder roles, or one team's old backlog closing at once. Then split the days by phase.",
      "**The recruiting system and the HR system disagree on November hires. Why?** The recruiting system counts the move to its HR step; the HR system counts the hire date on the worker record, often weeks later. Pick one; match records by ID.",
      "**Why not show turnover for a team of 3?** One exit is 33%, and everyone knows who left. Merge the team into its department, or hide it and one more cell so that the total cannot give it back.",
      "**You have not used Oracle Recruiting. What do you say?** Say so, then name what you would read first: requisitions, the candidate selection process and its phases, and the OTBI recruiting subject areas, checked against the recruiting screens' counts."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Starting time to fill at the posting date: Oracle's clock starts when the requisition opens, which can be days or weeks earlier.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Dividing offers accepted by applicants: the denominator is offers extended.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Putting cancelled requisitions in the aging report: nothing is waiting for them, and they make the backlog look older.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Joining offers to requisitions before averaging time to fill: a requisition with two offers is counted twice.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "HR data comes from two kinds of systems. An **applicant tracking system** runs job postings, applications, interviews and offers; Hilton's job pages run on Oracle Recruiting Cloud. The HR system of record holds each worker: job, team, location, hire date and exit. Integration platforms: iPaaS, managed ELT and system flows shows how a hire moves from one system to the next.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **job requisition** is an approved request to hire, with a number of openings. Oracle Recruiting treats a requisition as full when its openings are the same as or fewer than the people hired plus those holding an extended or accepted offer, and it then blocks new offers unless a user has the privilege to ignore the limit.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Candidates move through a **candidate selection process**: phases, each made of states. In Oracle, every selection process except a pipeline one has an Offer phase and an HR phase, the HR phase comes last, and every phase ends with the states Rejected by Employer and Withdrawn by Candidate. Most recruiting metrics count moves between these steps.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Hilton's Workforce Insights & Analytics analyst delivers weekly and monthly reporting on key workforce and recruiting metrics, maintains data definitions and quality checks, and audits the data. The posting requires Excel with pivot tables and VLOOKUP, and would like SQL, Power BI or Tableau, Oracle HCM, Oracle Recruiting Cloud and OTBI, and familiarity with headcount, hiring, turnover and workforce forecasting (posting read 2026-12-22).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Hilton analyst and HR data reports from 2023 to 2026 describe a case on a small data set, presented to the team with follow-up questions, and one 2024 HR report asked about DAX in Power BI. The posting calls the data confidential, which is why the small-group rules matter.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: recruiting metrics, with their exact definitions",
     "p": "Most rows use the definitions in Oracle's Fusion HCM Analytics talent acquisition metrics; the last row is OPM's. Other systems differ, so write yours into the report's data definitions.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Metric",
       "Starts",
       "Ends, or the formula",
       "Watch for"
      ],
      "rows": [
       [
        "Time to fill",
        "Requisition opened",
        "Requisition filled",
        "Oracle also offers a version that subtracts the time a requisition was suspended"
       ],
       [
        "Time to hire",
        "Requisition opened",
        "The latest date an application entered the HR Processed state",
        "Oracle's applicant version runs from the application to the move into the HR phase"
       ],
       [
        "Offer acceptance rate",
        "Offers extended",
        "Offers accepted divided by offers extended",
        "Pending offers stay in the denominator, so show them"
       ],
       [
        "Requisition open since (aging)",
        "Requisition opened",
        "Days until the last data load, for requisitions not filled, cancelled or deleted",
        "Cancelled requisitions do not belong"
       ],
       [
        "Drop-off rate",
        "All applications",
        "Applications withdrawn or rejected, divided by all applications",
        "Split withdrawn (the candidate left) from rejected (you said no)"
       ],
       [
        "Hires by source",
        "Hires",
        "New, internal, external, referral and rehire counts",
        "Say which lists overlap: a referral hire can also be external"
       ],
       [
        "Federal time to hire (OPM)",
        "Validated hiring need",
        "Entry on duty, within 80 calendar days",
        "OPM's target dates: a tentative offer by day 66, the first day within 14 days of acceptance"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A pass-through rate is the share of candidates who move from one phase to the next, such as screen to interview. Count it for one cohort of requisitions, such as those opened in a quarter, so that slow requisitions do not drift between months.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Open requisitions are like people not yet followed long enough: Time to event: return within a window, and cohorts still in progress explains why an average over finished cases only looks too fast.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the headcount plan against actual",
     "ol": [
      "Plan: the approved headcount for each team and month, from the budget or the workforce plan.",
      "Actual: employees on the payroll on the last day of the month, with one written rule for part-time staff, contractors and people on leave.",
      "Open: approved positions with no one in them. They should match the open requisitions; any difference is a data question for HR Technology.",
      "Variance: actual minus plan. Split it into hires behind plan, exits ahead of plan, and accepted offers that start next month.",
      "Rates: turnover is separations divided by average headcount. The Bureau of Labor Statistics (BLS) computes a job openings rate as openings divided by employment plus openings, times 100, a fair model for a share of open roles."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The BLS counts an opening only when a specific position exists with work available, the job could start within 30 days, and the employer is recruiting from outside the location. A requisition on hold fails the last test, so say whether held requisitions count as open.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: small groups in HR reports",
     "p": "HR data is confidential, and a small group can name a person: if a team of 3 shows one exit, everyone knows who left. Set a **minimum group size** and merge or hide any group smaller than that. Microsoft's Viva Insights, which reports on how employees work, requires a minimum group size of at least 5 and applies it to its Power BI reports and group comparisons.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Hiding one cell is not enough when totals are shown, because a reader can subtract the visible cells from the total. Hide one more cell or merge groups; \"Public sector data: rates, privacy and small counts\" explains this, complementary suppression, for public data, and it works the same way for HR.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Write the rule into the report's data definitions, apply it before anyone sees the data, and say on the report that small groups are merged.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Oracle Recruiting Cloud and OTBI, for Hilton's posting",
     "p": "Four facts carry most questions: requisitions with a number of openings; the candidate selection process, with its required Offer and HR phases; the offer check against openings; and OTBI (Oracle Transactional Business Intelligence), the reporting built into Oracle's cloud applications, which groups data into subject areas.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A company can set up different selection processes by context: location, organization, job family, job function or recruiting type. A process set as the default for a recruiting type is picked automatically for its requisitions. A pipeline requisition gathers candidates without hiring anyone, so its process has no Offer or HR phase: leave pipeline requisitions out of time to fill and offer counts.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: HR reporting rules that changed in 2025 and 2026",
     "table": {
      "head": [
       "Rule",
       "What changed",
       "When",
       "What it means for HR data"
      ],
      "rows": [
       [
        "Executive Order 11246, which required federal contractors to keep affirmative action plans",
        "Executive Order 14173 revoked it, with a wind-down until 2025-04-21. A Labor Department rule rescinding its regulations, including the affirmative action programs of title 41 of the Code of Federal Regulations, part 60-2, took effect later",
        "Revoked 2025-01-21; rule effective 2026-10-26",
        "Affirmative action plans for women and minorities are no longer required under it. Section 503 (people with disabilities) and VEVRAA (protected veterans) remain in effect, the Labor Department says. But since 2026-09-21, a rule under Section 503 no longer has the question about disability and the target share of employees"
       ],
       [
        "EEO-1 Component 1: the yearly count of employees by job category, sex and race or ethnicity, from private employers with 100 or more employees and some federal contractors with 50 or more",
        "The 2024 collection, open 2025-05-20 to 2025-06-24, offered only male or female. A final rule of the EEOC (Equal Employment Opportunity Commission), published 2026-12-11, rescinds the EEO-1 to EEO-6 reports",
        "Rule effective 2027-02-09",
        "No EEO-1 report for 2025 or later; the EEOC has not opened a 2025 collection. Its general rules on keeping personnel records stay"
       ],
       [
        "Federal time to hire",
        "An OPM memo: manage hiring within 80 calendar days, from a validated hiring need to entry on duty",
        "2026-09-30",
        "A public benchmark with exact start and end points"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Earlier EEO-1 instructions offered an optional way to report non-binary employees, law firms' summaries say; in its 2026 rule the EEOC declined requests to restore one. If an older extract has a non-binary column, there is no federal report for it to feed now. Form 1095-C is covered with the benefits data, in 'Benefits data: eligibility files, enrollment and open enrollment'.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: December headcount against plan for one team",
     "p": "A made-up team planned 120 people for December 31. On that day 112 are on the payroll.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Line",
       "People",
       "What it means"
      ],
      "rows": [
       [
        "Plan for December 31",
        "120",
        "Approved headcount"
       ],
       [
        "Actual on December 31",
        "112",
        "Employees on the payroll that day"
       ],
       [
        "Variance",
        "-8",
        "Actual minus plan"
       ],
       [
        "Accepted offers starting January 5",
        "5",
        "Timing: hired, not started"
       ],
       [
        "Open requisitions without an offer",
        "2",
        "Hiring behind plan"
       ],
       [
        "An exit with no requisition yet",
        "1",
        "Turnover ahead of plan, not yet replaced"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "5 + 2 + 1 = 8, so the whole gap is explained. Say it like this: 'We are 8 under plan. 5 people have accepted and start January 5, 2 roles are still being filled, and 1 exit has no requisition yet.' The last line is the one to act on.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Reporting a metric without its start, end and population in the data definitions.",
      "Counting pipeline requisitions in time to fill or offer counts.",
      "Averaging time to fill over finished requisitions only, with no aging beside it.",
      "Treating the recruiting system's hire count and the HR system's as the same number.",
      "Hiding one small cell while the total still gives it back.",
      "Showing a small team, such as one of 4, in a turnover chart because the rate looks harmless: one exit is 25%, and the team knows who left."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**When does a job opening count as open?** For the Bureau of Labor Statistics: a specific position with work available, a start within 30 days, and active recruiting from outside the location. A requisition on hold fails the last test."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Metric definitions and SaaS numbers:** turnover with a named denominator, and how to define any metric",
      "**Excel:** pivot tables and exact-match lookups for a timed HR case",
      "**Power BI:** an HR model with employee and event tables, and DAX measures",
      "**Public sector data: rates, privacy and small counts:** small cell and complementary suppression in public data",
      "**Time to event: return within a window, and cohorts still in progress:** why an average over finished cases looks too fast",
      "**Integration platforms: iPaaS, managed ELT and system flows:** how a hire moves from the recruiting system to the HR system"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Why show requisition aging next to an average time to fill?",
     "a": "The average covers finished requisitions only, while the slow ones are still open, so it looks too fast. Aging counts the days each open requisition has waited."
    },
    {
     "q": "What is variance to plan, and how do you split it?",
     "a": "Actual minus plan. Split it into hires behind plan, exits ahead of plan, and accepted offers that start next month."
    },
    {
     "q": "Where does Oracle's time to hire start and end, and how does its applicant version differ?",
     "a": "From requisition open to the latest date an application entered the HR Processed state. The applicant version starts at the application and stops at the move into HR."
    }
   ],
   "sources": [
    {
     "title": "Oracle Fusion HCM Analytics: HCM Talent Acquisition metrics (release 26R2), read 2026-12-23",
     "url": "https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html",
     "why": "Time to fill, time to hire, applicant time to hire, offer acceptance rate, requisition open since, drop-off rate and hires by source"
    },
    {
     "title": "Oracle Recruiting: Create a Candidate Selection Process, read 2026-12-23",
     "url": "https://docs.oracle.com/en/cloud/saas/talent-management/faimh/create-a-candidate-selection-process.html",
     "why": "Phases and states, the required Offer and HR phases, HR last, the required end states, pipeline processes and contexts"
    },
    {
     "title": "Oracle Recruiting: Configure Job Offers to Respect Requisition Headcount, read 2026-12-23",
     "url": "https://docs.oracle.com/en/cloud/saas/talent-management/faimh/configure-job-offers-to-respect-requisition-headcount.html",
     "why": "When a requisition is full, and the privilege to ignore the limit"
    },
    {
     "title": "OPM: Guidance on Time-to-Hire Under the Merit Hiring Plan (memo, 2026-09-30), read 2026-12-23",
     "url": "https://www.opm.gov/chcoc/latest-memos/guidance-memorandum-on-time-to-hire-under-the-merit-hiring-plan.pdf",
     "why": "The 80-calendar-day standard and its milestones"
    },
    {
     "title": "BLS: Job Openings and Labor Turnover Survey, technical note, read 2026-12-23",
     "url": "https://www.bls.gov/news.release/jolts.tn.htm",
     "why": "How the job openings, hires and separations rates are computed"
    },
    {
     "title": "BLS: JOLTS definitions, read 2026-12-23",
     "url": "https://www.bls.gov/jlt/jltdef.htm",
     "why": "The three conditions for a job opening"
    },
    {
     "title": "Microsoft Learn: Customize Viva Insights privacy settings (updated 2025-11-20), read 2026-12-23",
     "url": "https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings",
     "why": "A minimum group size of at least 5 for reports and group comparisons"
    },
    {
     "title": "U.S. Department of Labor: Office of Federal Contract Compliance Programs, read 2026-12-23",
     "url": "https://www.dol.gov/agencies/ofccp",
     "why": "Executive Order 14173 revoked Executive Order 11246 on 2025-01-21, the wind-down date, and Section 503 and VEVRAA still in effect"
    },
    {
     "title": "Federal Register, 2026-08-21: Modifications to the Regulations Implementing Section 503 of the Rehabilitation Act, read 2026-12-24",
     "url": "https://www.federalregister.gov/documents/2026/08/21/2026-17115/modifications-to-the-regulations-implementing-section-503-of-the-rehabilitation-act-of-1973-as",
     "why": "What the rule under Section 503 no longer asks, and the effective date, 2026-09-21"
    },
    {
     "title": "Federal Register, 2026-08-21: Rescission of Executive Order 11246 Implementing Regulations, read 2026-12-23",
     "url": "https://www.govinfo.gov/content/pkg/FR-2026-08-21/html/2026-17114.htm",
     "why": "The rescinded parts of 41 CFR and the effective date, 2026-10-26"
    },
    {
     "title": "Federal Register, 2026-12-11: EEOC final rule, Removal of Reporting Requirements, read 2026-12-23",
     "url": "https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25183.pdf",
     "why": "EEO-1 to EEO-6 rescinded effective 2027-02-09, no 2025 collection, general record rules kept, a non-binary option not restored"
    },
    {
     "title": "EEOC: 2024 EEO-1 Component 1 instruction booklet (copy hosted by Seyfarth), read 2026-12-23",
     "url": "https://www.seyfarth.com/a/web/5p8SE85PZxuSHPYsL444XG/2024eeo1component1instructionbookletrevised.pdf",
     "why": "Only male or female offered, and the 2025-05-20 to 2025-06-24 window"
    },
    {
     "title": "Hilton: Analyst, Workforce Insights & Analytics posting, read 2026-12-22",
     "url": "https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/232177",
     "why": "Weekly and monthly workforce and recruiting reporting, data definitions, Excel, SQL, Oracle Recruiting Cloud and OTBI"
    }
   ]
  },
  {
   "id": "gdb-hrdata-benefits",
   "title": "Benefits data: eligibility files, enrollment and open enrollment",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "hrdata"
   ],
   "order": 102,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "What a benefits vendor such as Maven receives from each employer, how enrollment and engagement are counted on top of it, when those numbers move, and who advises the buyer.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "At a benefits vendor such as Maven, how do you measure enrollment and engagement?",
     "p": "A benefits vendor counts enrollment against the eligibility file, the employer's list of who may use the benefit; a stale file breaks every rate. Maven asks for the full eligible population weekly and matches name, work email and date of birth at registration. Define enrollment as members enrolled divided by eligible employees, engagement as a named activity among enrolled members, and expect the numbers to move around open enrollment, the yearly window to pick benefits.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "An **eligibility file** has one row per eligible employee; Maven wants the full file weekly, not only the changes, with leavers removed on their last day.",
      "Enrollment rate divides by eligible employees from a current file; engagement divides a named activity by enrolled members, for a named period.",
      "**Open enrollment** is the yearly window to choose benefits for the next plan year; outside it, a change needs a life event.",
      "Most employers choose and renew benefits with a **benefits broker** or consultant, so the adviser shapes the vendor's shortlist.",
      "When someone can't register, check the file before the person: Maven's FAQ says new additions can take up to a week."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "More important for solutions: Maven Clinic, Client Success Operations Manager (applied 2026-12-23). The posting drives enrollment toward annual targets, owns quarterly reporting for every client in the book and analyzes engagement with monthly webinars. The card expects the hiring manager video interview to probe that reporting, and lists Analytics among the partners in the three cross-functional interviews (inferred from the posting). The card, researched 2026-12-23, lists eligibility files, enrollment and engagement rates, open enrollment and benefits brokers as missing.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Enrollment has stopped growing at many mid-size clients. Where do you start?** The denominator: is each client's file current? Then split the rate by client, size and months since launch, and line it up with each client's open enrollment and launch campaigns.",
      "**Why does open enrollment matter to a benefits vendor?** It is when employees choose benefits for the next plan year, so eligibility files change most and employers are already talking about benefits. Ask each client when theirs runs.",
      "**A new hire says they can't register. What do you check?** Whether their row is in a processed file: new additions can take up to a week. Then whether name, work email and date of birth match the file exactly.",
      "**Who are benefits brokers and consultants?** Advisers helping employers choose and renew benefits, paid by the employer, commissions or both. Since 2021 they must disclose expected pay of $1,000 or more to ERISA group health plans."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Dividing enrollment by all employees: people who are not eligible, such as those outside the company health plan, pull the rate down.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Reading a trend from a file that is weeks old: new hires are missing and leavers are still counted.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Calling engagement one standard number: define the activity and the period every time.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Assuming people can change benefits at any time: outside open enrollment they need a qualifying life event.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "An **eligibility file** is the employer's list of people allowed to use a benefit. Maven asks for a CSV file with a header row, with fields such as employee_id, work_email, date_of_birth, first_name and last_name, and one row per employee. It prefers a weekly file holding the full population of eligible employees each time, sent over SFTP (a secure way to send files), often straight from the HR system, and it says employers should take people off the file on their last day of employment. Its FAQ adds that where an employer offers Maven through COBRA (the federal right to keep group health coverage for a time after leaving a job), an employee who elects it should stay on the file to keep access.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "When someone registers, Maven matches their name, work email and date of birth against the file. The common failures are a mismatch in those fields, a file not yet processed (new additions can take up to a week) and the wrong program. When the benefit comes through a health plan, the plan may supply eligibility instead.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Between employers and health plans, the same job is done by the X12 834 enrollment transaction, which Healthcare: who pays whom, health data and the 2027 deadlines explains. \"Keeping a customer: onboarding, accounts at risk, renewals\" covers who buys a benefit like Maven's (HR, Benefits and Finance), the basic enrollment rate and whitespace. Each of those rests on the eligibility file.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Maven sells women's and family health benefits to employers and health plans. Its Client Success Operations Manager drives enrollment toward annual targets, owns quarterly reporting for every client in the book, analyzes engagement with monthly employee webinars, and works with channel and payer partners (posting read 2026-12-23). Every one of those numbers rests on the eligibility file.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: enrollment and engagement, defined so two people get the same number",
     "ol": [
      "Eligible: the people in the employer's latest processed file on the last day of the period. Put the file's date in the report.",
      "Enrolled: eligible people who have registered for the benefit by that day. A leaver who had already enrolled keeps the program until the end of its track, Maven's FAQ says, so decide whether to count them.",
      "Enrollment rate: enrolled divided by eligible. Count partners separately: many can join, but the file lists employees. Split it by client, client size, program and months since launch.",
      "Engagement: enrolled members who did a named activity in the period, such as a visit or a webinar, divided by enrolled members. Name the activity and the period, because there is no single standard.",
      "Before you compare with a client's own number, ask which denominator they use: all employees and eligible employees give very different rates."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: open enrollment, life events and the file",
     "p": "**Open enrollment** is the yearly window when employees choose their benefits for the next plan year. Outside it, a change needs a qualifying life event. For a group health plan, the Department of Labor says the employee must ask within 30 days of a marriage, a birth, an adoption or the loss of other coverage, or within 60 days of losing Medicaid or CHIP coverage (CHIP is the Children's Health Insurance Program).",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Maven's FAQ says weekly files matter most during open enrollment, while new hires are onboarding and when people leave. Where eligibility depends on health plan enrollment, open enrollment moves the denominator, so a rate can change in January without anyone joining or leaving the benefit.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: brokers, consultants and partners",
     "p": "Most employers choose and renew benefits with an adviser: a **benefits broker** or **consultant**, paid by the employer, by commissions from vendors and insurers, or both. Since the Consolidated Appropriations Act, 2021, a broker or consultant to an ERISA group health plan (ERISA is the federal law that governs most employer benefit plans) who expects $1,000 or more in direct or indirect pay must disclose it to the plan; the Department of Labor's Field Assistance Bulletin 2021-03 gives 2021-12-27 as the effective date.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Advisers shape the shortlist when a plan is chosen or renewed, so Maven has a page for consultants. It leads with design options, from standalone care management to full carve-out administration, and with outcome claims such as savings per member, the evidence a finance buyer asks for. Maven's posting also names channel partners, companies that offer Maven to their own customers, and payers, the health plans that offer it to their members.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: Form 1095-C since the 2024 law",
     "p": "Form 1095-C is the yearly statement of the health coverage that an employer with 50 or more full-time employees (or the equivalent) offered each full-time employee. Since the Paperwork Burden Reduction Act (Public Law 118-167, 2024-12-23), an employer may instead post a clear notice on its website that people can ask for their form, then send it by January 31 or within 30 days of a request, whichever is later. IRS Notice 2025-15 applies this to statements for 2024 onward; for 2026 forms the notice must be up by 2027-03-02. The returns still go to the IRS, so the HR data behind them is unchanged.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: enrollment rate for one employer, before and after fixing the file",
     "p": "A made-up employer has 2,000 employees. Its benefit covers employees in the company health plan, and its last eligibility file lists 1,500 people. 300 members are enrolled. The file was sent 6 weeks ago: since then 60 eligible people were hired and 40 left, and none of the 40 had enrolled.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Version",
       "Enrolled",
       "Denominator",
       "Enrollment rate"
      ],
      "rows": [
       [
        "Divided by all employees",
        "300",
        "2,000",
        "15.0%, the wrong population"
       ],
       [
        "Divided by the old file",
        "300",
        "1,500",
        "20.0%"
       ],
       [
        "Divided by today's eligible people",
        "300",
        "1,520",
        "19.7%"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Report 19.7% and say the file was 6 weeks old, then ask for the weekly full file Maven's FAQ recommends before reading any trend. If the client quotes 15%, it is dividing by all employees: agree on the definition before you argue about the rate.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Using all employees as the denominator because the client's HR system reports that number.",
      "Reading a trend across a month in which the file changed format or stopped arriving.",
      "Counting leavers who are still on an old file as eligible.",
      "Defining engagement differently in each quarterly report."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What is in an eligibility file?** One row per eligible employee: an ID, name, date of birth and work email, plus fields the employer's rules use, such as location. Maven asks for the full population weekly, as a CSV file over SFTP (a secure way to send files).",
      "**How is an eligibility file different from an 834?** The X12 834 is the standard file under HIPAA (the federal health data law) for telling a health plan who is covered. Plans must accept it, but employers need not use it. Maven's eligibility file is a CSV with a header row, agreed with each employer."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Keeping a customer: onboarding, accounts at risk, renewals:** Maven's employer buyers, whitespace, the renewal calendar, and the numbers of adoption and customer success",
      "**Healthcare: who pays whom, health data and the 2027 deadlines:** who pays whom in US healthcare, and the X12 834 enrollment transaction",
      "**Healthcare data and privacy rules:** privacy rules for health data",
      "**Metric definitions and SaaS numbers:** defining a metric so two people get the same number"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What is an eligibility file, and how often does Maven want it?",
     "a": "The employer's list of who may use the benefit, one row per eligible employee. Maven wants the full file weekly, not only changes, with leavers removed on their last day."
    },
    {
     "q": "How do you define engagement so two people get the same number?",
     "a": "Enrolled members who did a named activity in the period, such as a visit or a webinar, divided by enrolled members. Name the activity and the period."
    },
    {
     "q": "Outside open enrollment, when can an employee change group health coverage?",
     "a": "After a qualifying life event, asking within 30 days of a marriage, birth, adoption or loss of other coverage, or within 60 days of losing Medicaid or CHIP."
    }
   ],
   "sources": [
    {
     "title": "Maven Clinic: Maven Eligibility Access + Company Utilization FAQ, read 2026-12-23",
     "url": "https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf",
     "why": "File format and fields, weekly full files, SFTP, leavers removed on the last day, COBRA, eligibility rules"
    },
    {
     "title": "Maven Clinic: Member Access and Eligibility, Employer FAQ, read 2026-12-23",
     "url": "https://info.mavenclinic.com/hubfs/Client%20Success/Digital%20CS-%20Employer%20Resource%20Hub/Employer%20Hub%202.0%20FAQs_AccessEligibility.pdf",
     "why": "Matching at registration, common errors, up to a week for new additions, weekly files around open enrollment"
    },
    {
     "title": "Maven Clinic: Client Success Operations Manager posting, read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/mavenclinic/jobs/8981446002",
     "why": "Enrollment targets, quarterly client reporting, webinar engagement, channel and payer partners"
    },
    {
     "title": "Maven Clinic: Maven for Consultants, read 2026-12-23",
     "url": "https://www.mavenclinic.com/lp/mc/for-consultants",
     "why": "Design options from care management to carve-out administration, and the outcome claims it leads with"
    },
    {
     "title": "U.S. Department of Labor: Field Assistance Bulletin 2021-03 (2021-12-30), read 2026-12-23",
     "url": "https://www.dol.gov/agencies/ebsa/employers-and-advisers/guidance/field-assistance-bulletins/2021-03",
     "why": "Broker and consultant pay disclosure to group health plans: $1,000 threshold, effective 2021-12-27"
    },
    {
     "title": "U.S. Department of Labor: FAQs on HIPAA Portability and Nondiscrimination Requirements for Workers, read 2026-12-23",
     "url": "https://www.dol.gov/sites/dolgov/files/EBSA/about-ebsa/our-activities/resource-center/faqs/hipaa-consumer-faqs.pdf",
     "why": "Special enrollment: at least 30 days, or 60 days after losing Medicaid or CHIP coverage"
    },
    {
     "title": "IRS Notice 2025-15, read 2026-12-23",
     "url": "https://www.irs.gov/pub/irs-drop/n-25-15.pdf",
     "why": "The alternative way to furnish Form 1095-C under Public Law 118-167, for statements for 2024 onward"
    },
    {
     "title": "IRS: Instructions for Forms 1094-C and 1095-C (2026), read 2026-12-23",
     "url": "https://www.irs.gov/instructions/i109495c",
     "why": "Post the notice by 2027-03-02 and send a requested form by 2027-02-01 or within 30 days of the request, whichever is later"
    },
    {
     "title": "45 CFR 162.925 (Cornell Legal Information Institute), read 2026-12-23",
     "url": "https://www.law.cornell.edu/cfr/text/45/162.925",
     "why": "Health plans must accept standard transactions"
    }
   ]
  },
  {
   "id": "gdb-tte",
   "title": "Time to event: return within a window, and cohorts still in progress",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "topics": [
    "timetoevent"
   ],
   "order": 103,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How to report 'returned within 1 year' or 'placed within 60 days' when some people or deals have not been followed that long, and how to compare groups that started at different times.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "Some people released last year have not had a full year yet. How do you report the share who returned within 1 year?",
     "p": "When some people have not been followed for the whole window, a plain share is too low, because they have not had time to have the event yet. Either keep only the people with the full window behind them, or draw a survival curve, which uses everyone for as long as you watched them. Compare a cohort still in progress with older ones only at the same age, and say what it cannot show yet.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "**Right-censoring** (you stopped watching before the event could happen) means 'no event yet', not 'no event'.",
      "Fix 1, the full-window rule: count only people who started at least one window before the data date, and say how many recent people that leaves out.",
      "Fix 2, a **Kaplan-Meier curve**: at each event time, take the share of people still being watched who did not have the event, and multiply those shares together.",
      "Fix the definition first: the event (re-arrest, reconviction or return to prison), the clock start and the window, because each choice moves the number.",
      "For a staggered rollout, line each group up by time since its own launch and compare it with groups that have not launched yet; a late group shows only its first months."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "More important for analyst, from two open applications. Recidiviz, Impact Analytics Data Analyst (applied 2026-12-18): the technical stage is live SQL and pandas, the card's practice exercise is the share of a release year that returned to prison within 12 months, and the posting asks for quasi-experimental rollout analysis. Roo, Revenue Operations Analyst (applied 2026-12-23): every recent business or analytics loop in candidate reports, which were not read again, had a case study, and the card's likely prompt is a new cohort with a lower placement rate. Both cards, researched 2026-12-23, list time-to-event analysis as missing.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**Why not divide returns by everyone released last year?** People released in December have had a few weeks to return, so counting them as 'did not return' pulls the rate down. The newest cohort then always looks best.",
      "**Many deals are still open. How do you report win rate by quarter?** Group deals by the quarter they were created. Show won, lost and open as shares of all deals created, and compare quarters at the same age, such as 90 days.",
      "**When can you call a cohort?** When it is older than the age by which older cohorts had made almost all of their placements, read from their curves. Before that, report it as in progress.",
      "**What does a Kaplan-Meier curve assume?** That people you stopped watching had the same chances as those still watched. If people leave the data because they moved to another state, that may be false: say so.",
      "**Three states launched a tool in 2023, 2024 and 2025. How do you estimate its effect?** Compare each launch group with states not yet launched, line results up by years since launch, then average. In 2025 no comparison state is left unless some never launched."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Dropping recent people from the denominator but keeping their quick returns in the numerator: the rate comes out too high.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Saying the newest cohort improved because its 1-year rate is lower, when it has only six months of data.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Reading an open deal's close date in HubSpot as an event: for an open deal it is the expected date, and HubSpot fills in the end of the month when none is given.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Pooling a staggered rollout into one before-and-after number: early launchers then serve as the comparison for late ones, which can hide or even flip the effect.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "**Time-to-event analysis** (also called survival analysis) asks how long it takes until something happens: a return to prison after release, a deal closing after it was created, a match turning into a placement. Each row needs a start date, an event date if the event happened, and the **data date**, the last day your data is complete.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "For a person with no event by the data date, you know only that their time is longer than what you watched. NIST's statistics handbook says that when not all units fail during a test, the data are censored. This kind is **right-censoring**, because the unknown part lies to the right of the last date on a timeline.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A **follow-up window** is a fixed time after each person's own start, such as 12 months or 3 years, inside which you count the event. A cohort is a group that started in the same period, such as everyone released in 2024 or every deal created in the third quarter of 2026.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "Recidiviz builds tools for state corrections departments and measures their impact. Its posting asks for statistical models in Python and SQL, impact metrics in Looker, and help designing 'experimental and quasi-experimental rollout analysis methodologies' (posting read 2026-12-18). The card's practice exercise is the share of a release year that returned to prison within 12 months, done live in SQL and then in pandas, leaving out people released too recently.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Roo runs a veterinary staffing marketplace whose placements take time to convert, so last month's matches have not had time to place. Every recent business or analytics loop at Roo in candidate reports had a case study, and the card's likely prompt is a new cohort with a lower placement rate. The card's suggested question for the interviewer is how long a typical match takes to become a placement: that is a time-to-event question.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The definition comes before any method. The National Institute of Justice says recidivism is often measured by rearrest, reconviction or return to incarceration during a set follow-up period after release. Public sector: budgets, contracts and deadlines has the practice question on defining recidivism, with the Bureau of Justice Statistics numbers. Recidiviz's public pages, read 2026-12-23, give no single definition, so ask how each state counts a return.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: the full-window rule for a return rate",
     "ol": [
      "Write the definition: the event (such as return to prison for a new sentence or a violation), the clock start (the release date) and the window (365 days).",
      "Find the data date: the last day the return data is complete, which is often weeks before today.",
      "Keep a person only if they were released at least one window before the data date: release date on or before the data date minus 365 days.",
      "Count a return only if it falls within 365 days of that release. A return on day 400 counts in a 2-year window, not this one.",
      "Report the rate with its count, and say how many recent people the rule left out. If people have several releases, say whether each release or each person is a row."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: a survival curve in plain words (Kaplan-Meier)",
     "p": "The Kaplan-Meier method, also called the product-limit estimator, uses everyone for as long as you watched them. NIST's handbook works a 20-unit example the same way: a censored unit counts as at risk up to its last time and never as a failure.",
     "tier": "less",
     "part": "deep"
    },
    {
     "ol": [
      "List the event times (the day, week or month of each return) in order.",
      "At each event time, count the people **at risk**: still being watched and still without the event.",
      "The share that gets through that step is 1 minus events divided by people at risk.",
      "Multiply the shares of every step so far. The product is the share still event-free at that time, and 1 minus it is the share with the event by then.",
      "A censored person stays in the at-risk count until their last watched day, then leaves without counting as an event.",
      "The median time is the first time the curve reaches 50% or less. If it never does within the data, the median is not reached yet."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: cohorts still in progress, open deals and time to placement",
     "p": "A cohort still in progress always looks better than it will end, because its later events have not happened yet. Line cohorts up by age (time since their start), not by calendar month, and compare them at one fixed age that every cohort in the comparison has reached. Metric definitions and SaaS numbers explains comparing cohorts at the same age; this part adds what to do with the young ones.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "For a new cohort with a lower placement rate: compute the placement rate at a fixed age, such as within 60 days of the match, for every cohort at least 60 days old. Draw the time-to-placement curve for all cohorts, stopping each line where its data ends, and mark the younger cohorts as in progress. Call a cohort once it is older than the age by which older cohorts made almost all of their placements.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "For deals, HubSpot sets the Create date when a deal is made and sets the Close date to the day the deal moves to closed won or closed lost. For a new open deal without a close date, it fills in the last day of the month, which is a forecast, not an event. Its Days to close property is the time from create date to close date, so filter it to closed deals first. A survival curve treats each open deal as censored at the data date.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Win rate by the quarter a deal was created: report won, lost and still open as shares of all deals created, and compare quarters at the same age. Won divided by won plus lost is fine for a quarter whose deals have all closed; for a young quarter it describes only the deals that closed fast. Pipeline and forecast numbers has the basic win rate.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: staggered rollouts, compared at the same time since launch",
     "p": "A staggered rollout reaches different places at different times, such as a tool going live in one state in 2023, a second in 2024 and a third in 2025. The plain 2-group difference in differences in \"A/B tests: design, pitfalls and the readout\" assumes one launch date for everyone treated.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Callaway and Sant'Anna's method, in their R package `did`, groups units by the period they were first treated. It estimates an effect for each group in each period, comparing the group with units never treated or not yet treated, and then averages those effects by length of exposure (time since launch). Their guide says this avoids the 'negative weights' problem of one regression with unit and year effects.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "What a later group cannot show yet is its effect after 2 or 3 years. An average at year 3 since launch contains only the early groups, so the mix changes from year to year: say so, or report only the years every group has reached.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: return within 3 years by release year, read on 2026-12-31",
     "p": "A made-up state, with return data complete through 2026-12-31. A person released in 2024 has had 2 to 3 years so far, and a 2025 release 1 to 2 years.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Release year",
       "Released",
       "Returned within 3 years so far",
       "Can you report the 3-year rate?"
      ],
      "rows": [
       [
        "2021",
        "400",
        "168 (42.0%)",
        "Yes: everyone has 3 full years"
       ],
       [
        "2022",
        "420",
        "172 (41.0%)",
        "Yes"
       ],
       [
        "2023",
        "410",
        "160 (39.0%)",
        "Yes: the last releases reach 3 years on 2026-12-31"
       ],
       [
        "2024",
        "430",
        "150 (34.9%)",
        "No: in progress"
       ],
       [
        "2025",
        "450",
        "108 (24.0%)",
        "No: in progress"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Pooling all five years gives 758 of 2,110, or 35.9%, and the falling rates look like progress. The honest report is three complete years at 42.0%, 41.0% and 39.0%, with 2024 and 2025 shown as in progress, or a survival curve that uses all 2,110 people.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: a Kaplan-Meier curve for 10 matches",
     "p": "Ten made-up matches are followed week by week for a placement. One is placed in week 2. The data for 2 others ends in week 3, unplaced. Two are placed in week 4 and one in week 6. The data ends in week 8.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Week",
       "At risk",
       "Placed that week",
       "Share still unplaced"
      ],
      "rows": [
       [
        "2",
        "10",
        "1",
        "9/10 = 90.0%"
       ],
       [
        "4",
        "7",
        "2",
        "90.0% x 5/7 = 64.3%"
       ],
       [
        "6",
        "5",
        "1",
        "64.3% x 4/5 = 51.4%"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Counting 4 placements out of 10 says 40%. The curve says 48.6% placed by week 6, because 2 matches were watched for only 3 weeks. The median time to placement is not reached yet: the curve is still above 50%.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Using today's date as the data date when the return data lags by a month or more.",
      "Counting a return on day 400 inside a 1-year window.",
      "Treating people with several releases as several people without saying so.",
      "Calling a cohort before it reaches the reporting age.",
      "Reporting one pooled rate over cohorts of different ages.",
      "Comparing a late-launch state with states that had already launched.",
      "Counting everyone released in the year, last month's releases included, as 'did not return', which makes the rate too low."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What is the median time to return?** The first time at which the survival curve reaches 50% or less. If fewer than half have returned by the end of the data, the median is not reached yet, and you say so.",
      "**How do you show young cohorts on a chart?** Plot every cohort by months since its start, stop each line where its data ends, and mark the cohorts that have not reached the reporting age as in progress."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Metric definitions and SaaS numbers:** cohorts compared at the same age, and how to define a metric",
      "**A/B tests: design, pitfalls and the readout:** difference in differences, parallel trends and staged rollouts",
      "**Pipeline and forecast numbers:** win rate with open deals left out, and pipeline stages",
      "**SQL:** date math and window functions for these queries",
      "**Practical code on messy data:** the same steps in pandas, with row counts checked after each merge",
      "**Public sector: budgets, contracts and deadlines:** defining recidivism, with the Bureau of Justice Statistics numbers"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "What does right-censoring mean for a person with no event by the data date?",
     "a": "You stopped watching before the event could happen, so it means 'no event yet', not 'no event'. You know only that their time is longer than what you watched."
    },
    {
     "q": "For a 1-year return rate, which people does the full-window rule keep, and what do you report with the rate?",
     "a": "People released on or before the data date minus 365 days. Report the rate with its count, and say how many recent people the rule left out."
    },
    {
     "q": "How is a Kaplan-Meier curve computed, and where do censored people go?",
     "a": "At each event time, multiply the running share by 1 minus events divided by people at risk. Censored people stay at risk until their last watched day, never as events."
    }
   ],
   "sources": [
    {
     "title": "NIST/SEMATECH e-Handbook of Statistical Methods: 8.1.3.1, censoring, read 2026-12-23",
     "url": "https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm",
     "why": "What censored data are, and right censoring"
    },
    {
     "title": "NIST/SEMATECH e-Handbook of Statistical Methods: 8.2.1.5, the Kaplan-Meier approach, read 2026-12-23",
     "url": "https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm",
     "why": "The product-limit method, how censored units count as at risk, and a worked 20-unit example"
    },
    {
     "title": "National Institute of Justice: Recidivism, read 2026-12-23",
     "url": "https://nij.ojp.gov/topics/corrections/recidivism",
     "why": "Recidivism measured by rearrest, reconviction or return to incarceration within a set follow-up period"
    },
    {
     "title": "Callaway and Sant'Anna: Getting Started with the did Package, read 2026-12-23",
     "url": "https://bcallaway11.github.io/did/articles/did-basics.html",
     "why": "Groups by first treated period, never treated and not yet treated comparisons, averages by length of exposure, and the negative weights problem"
    },
    {
     "title": "HubSpot: HubSpot's default deal properties (updated September 29, 2026), read 2026-12-23",
     "url": "https://knowledge.hubspot.com/properties/hubspots-default-deal-properties",
     "why": "Create date, close date (set at closed won or lost, end of month for new open deals) and Days to close"
    },
    {
     "title": "Recidiviz: Impact Analytics Data Analyst posting, read 2026-12-23",
     "url": "https://job-boards.greenhouse.io/recidiviz/jobs/4713473006",
     "why": "Quasi-experimental rollout analysis, impact models in Python and SQL, and Looker"
    }
   ]
  },
  {
   "id": "gdb-trees",
   "title": "Tree models: one tree, random forests, gradient boosting and XGBoost",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "topics": [
    "dsml"
   ],
   "order": 104,
   "from": "research/50-gaps-data-biz-2026-12-23.md",
   "sub": "How a tree picks its splits, how bagging and boosting fix its weak spots, what XGBoost's settings and missing values do, the traps in feature importance, and rare classes in credit and fraud models.",
   "blocks": [
    {
     "h": "Short answer",
     "ask": "How do a decision tree, a random forest and gradient boosting, such as XGBoost, differ?",
     "p": "A decision tree splits rows with yes or no questions, and grown deep it memorizes its training rows. A random forest averages hundreds of deep trees, each grown on a bootstrap sample and choosing from a random subset of inputs at each split, to cut variance. Gradient boosting, as in XGBoost, adds small trees one at a time, each fitted to the errors so far; a small learning rate and early stopping prevent overfitting.",
     "tier": "more",
     "part": "short"
    },
    {
     "h": "Key points",
     "ul": [
      "One deep tree fits its training rows almost perfectly but changes a lot when the data changes (high variance), so limit its depth or, better, use many trees.",
      "Bagging and random forests grow deep trees independently and average them to cut variance; adding trees does not make a forest overfit, and the out-of-bag rows give a free error estimate.",
      "Boosting grows shallow trees in sequence, each fitted to the current misses, so it can overfit: XGBoost answers with a small eta, early stopping, depth limits and leaf penalties, and it learns at each split where rows with a missing value go.",
      "Built-in importance comes from training splits and favors inputs with many distinct values, so check permutation importance on held-out rows, and use SHAP values to explain one score.",
      "On rare fraud or default, class weights and scale_pos_weight help the ranking but distort the probabilities, so choose the threshold from the cost of each error on validation rows."
     ],
     "tier": "more",
     "part": "points"
    },
    {
     "h": "Who asks this",
     "p": "Capital One, Associate Data Scientist (US Card), applied 2026-12-18, family data-sci: in a March 2026 report the Power Day technical round asked at least 2 follow-ups on XGBoost, a model the candidate named: how it handles missing values, then how to prevent overfitting. Pooled Glassdoor snippets, mostly from senior roles, list boosting against bagging, an undated Zhihu summary says one round pressed hard on regression and tree models, and the 2026 CodeSignal notebook test ends with a basic model on imbalanced data, judged by precision and recall [candidate reports only; interview card researched 2026-12-23]. So More important for analyst. Dataiku, Sales Engineer (East), applied about 2026-12-15, family solutions: the posting names model training and scikit-learn, and Dataiku's visual machine learning offers random forests and XGBoost, but no reported round asks about tree models, so Less important for solutions.",
     "tier": "more",
     "part": "who"
    },
    {
     "h": "Follow-up questions",
     "ul": [
      "**How does XGBoost handle missing values?** At each split it learns a default direction in training and sends missing values that way. NaN counts as missing; a code like -999 does not, unless you pass `missing=-999`.",
      "**How do you keep XGBoost from overfitting?** Early stopping on a validation set, with a small eta such as 0.05 and many rounds. Limit complexity with `max_depth`, `min_child_weight`, `gamma` and `reg_lambda`; add randomness with `subsample` and `colsample_bytree`.",
      "**Bagging against boosting: what is the difference?** Bagging averages deep trees trained independently on bootstrap samples, cutting variance. Boosting trains shallow trees in sequence, each on the errors so far, cutting bias; run too long, it overfits.",
      "**Which inputs matter most in your model?** Not built-in importance, which favors inputs with many values. I use permutation importance on held-out rows and SHAP values for one score: they show what the model uses, not causes.",
      "**Why not use XGBoost for every credit decision?** Each decline needs specific reasons true to the model, which must be validated. Logistic regression or a points score sheet gives reasons directly; boosted models' SHAP reasons must be checked."
     ],
     "tier": "more",
     "part": "followups"
    },
    {
     "h": "Trap",
     "trap": "Judging a forest on its training rows. Its deep trees memorize them: in scikit-learn's Titanic example a forest scores 1.000 on its training rows and 0.814 on held-out rows.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Saying more boosting rounds always help. Each round fits the training rows more closely, and past a point the validation score gets worse, which is why early stopping exists.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Reading built-in importance as the truth. It is measured on training splits and favors inputs with many values: in scikit-learn's example, a column of random numbers ranks near the top.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Trap",
     "trap": "Using a reweighted score as a probability. With scale_pos_weight the outputs run high, so a score of 0.4 is not a 40% chance of fraud; recalibrate before it feeds expected loss.",
     "tier": "more",
     "part": "trap"
    },
    {
     "h": "Deep dive: what it is",
     "p": "A **decision tree** asks a yes or no question about one input at a time, such as \"is the balance over 80% of the credit limit?\", and sends each row left or right until it reaches a leaf. The leaf predicts the share of bad accounts among its training rows, or the average amount when the target is a number.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "An **ensemble** combines many trees. **Bagging** (bootstrap aggregating) and the **random forest** grow trees independently of each other on resampled rows and average them. **Gradient boosting** grows trees one after another, each correcting the ones before it; scikit-learn calls it an excellent model for tabular data. **XGBoost** is an open-source library for gradient boosting with extra penalties against overfitting; its current version in December 2026 is 3.5.0.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The model families table in \"Data science platform (Dataiku)\" gives one line each on a single tree and on gradient boosting in scikit-learn, plus the feature steps. This section adds what an interviewer asks next: why forests and boosting work, XGBoost's settings and missing values, importance, and rare classes.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: why the job needs it",
     "p": "**Capital One, Associate Data Scientist (US Card).** In a March 2026 report, the Power Day technical round asked about a model the candidate named, XGBoost. The follow-ups were how it handles missing values, then how to keep it from overfitting. Pooled Glassdoor snippets, mostly from senior roles, list boosting against bagging. The CodeSignal notebook test ends with a basic model on imbalanced data, judged by precision and recall [candidate reports only]. The team builds models for marketing, acquisitions, underwriting and fraud, so expect a credit or fraud framing.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Capital One's own page for AI and machine learning engineers, a nearby track, says candidates who can describe only what happened in a project, and not why, tend to struggle. So for any model you name, have the reason ready: why boosting and not a forest, why that depth, why that threshold.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Dataiku, Sales Engineer (East).** Dataiku's visual machine learning (DSS 15) trains random forests, gradient boosted trees, XGBoost, LightGBM and CatBoost next to logistic regression, uses early stopping for XGBoost, LightGBM and CatBoost, and explains single predictions with Shapley values. In a demo, be ready to say in 2 sentences why the boosted model won. No reported round asks more, so this is Less important there.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: one tree: splits, impurity and depth",
     "ol": [
      "For every input and every cut point, the tree measures how mixed the 2 groups would be. For a yes or no target the usual measure is **Gini impurity**: 1 minus the sum of each class's share squared. A 50/50 group scores 0.5 and a pure group 0.",
      "It keeps the split with the biggest drop. Made-up example: 100 applicants, 20 of them bad, score 1 - 0.04 - 0.64 = 0.32. Splitting on \"balance over 80% of the credit limit\" gives 30 applicants with 15 bad (0.5) and 70 with 5 bad (0.13). The weighted average is 0.3 x 0.5 + 0.7 x 0.13 = 0.24, a drop of 0.08. Every other input and cut point is scored the same way, and the biggest drop wins.",
      "It repeats inside each group. With no limit (max_depth=None in scikit-learn), it splits until every leaf is pure, so a leaf can hold a single applicant. The tree has memorized its training rows, noise included: that is overfitting. scikit-learn also warns that a small change in the data can give a completely different tree.",
      "The fixes for one tree are limits: max_depth, min_samples_leaf (the fewest rows a leaf may hold) or pruning with ccp_alpha. The fix that works better is many trees.",
      "Trees need no scaling, because a split only asks whether a value is past a cut point. In scikit-learn 1.10, decision trees and random forests also accept missing values (NaN) and learn which side they go to."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: bagging and random forests",
     "ol": [
      "Draw a **bootstrap sample**: as many rows as the data has, picked at random with replacement. Some rows come 2 or more times and about 37% (1/e, on large data) not at all; Breiman and Cutler say about one-third.",
      "Grow a deep tree on it. A random forest adds one rule: at each split, the tree may choose only from a random subset of the inputs (max_features). scikit-learn's default is the square root of the number of inputs for classification and all inputs for regression, with 100 trees.",
      "Repeat for hundreds of trees and combine them. scikit-learn averages the trees' probabilities; Breiman's original forest lets each tree vote.",
      "Why it works: deep trees vary a lot with the data, and when the trees differ, their errors partly cancel in the average. The random inputs make them differ more. Breiman and Cutler name the trade-off: fewer inputs per split makes the trees less alike, which helps, but also weaker, which hurts.",
      "Adding trees does not make a forest overfit; it only costs time, and scikit-learn says the results stop getting much better beyond a critical number. The trees are grown deep on purpose, which can use a lot of memory.",
      "**Out-of-bag (OOB) error**: score each row with only the trees whose sample left it out. It estimates the error on new data without a separate test set (oob_score=True in scikit-learn). Those rows come from the same months as the training rows, so for data in time order, also test on a later period.",
      "Forest probabilities rarely reach 0 or 1, because averaging pulls them in, as scikit-learn's calibration guide shows. If the number itself matters, as a chance of default does in expected loss, check **probability calibration** (among rows given 0.8, about 80% should be positive) and fix it with CalibratedClassifierCV."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: gradient boosting and XGBoost",
     "ol": [
      "Start with one guess for every row: the constant that fits best, which for squared error is the average (scikit-learn's default).",
      "Measure what the model gets wrong on each row. For squared error that is the residual, actual minus predicted. In general it is the negative gradient of the loss; for a yes or no target that works out to the actual 0 or 1 minus the predicted probability.",
      "Fit a small tree to those misses. scikit-learn's GradientBoostingClassifier uses depth 3 by default, XGBoost depth 6, and HistGradientBoostingClassifier up to 31 leaves.",
      "Add the tree's output times the learning rate (XGBoost's eta, default 0.3; scikit-learn's learning_rate, default 0.1). scikit-learn's guide recommends 0.1 or less, with enough trees that early stopping decides the count.",
      "Repeat, and stop when the validation score has not improved for a set number of rounds: early_stopping_rounds in XGBoost, n_iter_no_change in scikit-learn (on by default in HistGradientBoosting when there are more than 10,000 rows).",
      "XGBoost's objective adds a penalty for model size to the loss: gamma for each leaf and `reg_lambda` for large leaf values. For squared error, each leaf's value is then the sum of its misses divided by (rows + `reg_lambda`), so small leaves shrink the most.",
      "Missing values: at each split, XGBoost learns a default direction in training and sends rows with the value missing that way. NaN counts as missing; with a sparse matrix, entries that are not stored count as missing, not as 0."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Setting (default in 3.5)",
       "What it does",
       "Against overfitting"
      ],
      "rows": [
       [
        "eta, also learning_rate (0.3)",
        "The share of each new tree's output that is added",
        "Lower it, such as to 0.05, and allow more rounds"
       ],
       [
        "max_depth (6)",
        "The levels in each tree",
        "Lower it"
       ],
       [
        "min_child_weight (1)",
        "The least weight each new node needs; for squared error, its number of rows",
        "Raise it"
       ],
       [
        "gamma, also min_split_loss (0)",
        "The smallest drop in loss a split must bring",
        "Raise it"
       ],
       [
        "`reg_lambda` (1)",
        "A penalty on large leaf values; alpha (default 0) is the L1 version",
        "Raise it"
       ],
       [
        "subsample, colsample_bytree (1)",
        "The share of rows, and of columns, each tree sees",
        "Lower it"
       ],
       [
        "early_stopping_rounds (off)",
        "Rounds without a better validation score before training stops",
        "Set it, with a validation set"
       ],
       [
        "scale_pos_weight (1)",
        "The weight on the positive class",
        "Not an overfitting setting: it balances a rare class"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Version notes, as of December 2026. Since XGBoost 2.0 (2023), hist is the default tree method, GPU training is `device='cuda'` (it replaced `gpu_hist` and `gpu_id`), and base_score, the starting guess, is estimated from the labels for selected objectives. Version 3.0 came out on 2025-03-15. Version 3.5.0, in December 2026, made one-hot splits the default for categories (`max_cat_to_onehot=4` restores the old behavior) and limited scale_pos_weight to logistic objectives.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Categories: XGBoost can split on a pandas category column itself (`enable_categorical=True`, with the hist or approx method), and since 3.1 its Python package re-codes new data to match the training categories. In scikit-learn 1.10, HistGradientBoosting handles missing values itself and, since 1.6, treats pandas category columns as categories by default (`categorical_features='from_dtype'`).",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: which model, and why a lender may still choose logistic regression",
     "table": {
      "head": [
       "Model",
       "Choose it when",
       "Watch out for"
      ],
      "rows": [
       [
        "Logistic regression or a points score sheet",
        "Each input's effect must be explained, decline reasons must come straight from the model, or you need a baseline",
        "Each input moves the log odds along a straight line, so curves need binning or extra terms"
       ],
       [
        "One decision tree",
        "People must read and follow the rules",
        "Overfits when deep, and changes a lot with the data"
       ],
       [
        "Random forest",
        "A strong baseline with little tuning, plus a free out-of-bag score",
        "Deep trees use a lot of memory, and probabilities rarely reach 0 or 1"
       ],
       [
        "Gradient boosting (XGBoost, HistGradientBoosting)",
        "Tables of numbers and categories where accuracy matters most",
        "More settings, overfits without early stopping, and needs SHAP values to explain one score"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A lender must be able to tell each declined applicant the specific main reasons, drawn from factors the model actually scored (Fintech: payments, lending, identity and insurance covers Regulation B and SR 26-2, the model risk guidance). Regulation B's official commentary describes one way to pick them with a score sheet, in which each factor adds points: the factors where the applicant's points fell furthest short of the average for applicants who just passed.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "With logistic regression or a score sheet that is direct, because each input adds a fixed amount (\"Statistics questions: p-values, spread, regression and time to event\" reads a coefficient as odds). A boosted model needs a method such as SHAP values to split a score among inputs. The CFPB's 2022 circular on complex algorithms said such after-the-fact explanations approximate the model and must be checked for accuracy. The CFPB withdrew that circular on 2025-05-12, with 66 other guidance documents, but the duty to give specific reasons is in Regulation B itself.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "A boosted model is easier to defend with XGBoost's monotone_constraints, which can force predicted risk never to fall as missed payments rise, and with the validation that SR 26-2 expects of bank models. Credit and fraud risk shows how a cutoff on the score trades approvals against losses.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: feature importance and its traps",
     "ul": [
      "**Built-in importance** comes from the training splits: scikit-learn's feature_importances_ adds up each input's drop in impurity, and XGBoost's get_score counts its splits (weight) or averages their gain or cover. scikit-learn warns that it favors inputs with many distinct values and says nothing about held-out data: in its Titanic example, a column of random numbers ranks among the most important inputs.",
      "**Permutation importance** shuffles one input in held-out rows and measures the drop in score. In the same example, the random columns score close to 0. 2 traps remain: when 2 inputs move together, shuffling one leaves the other, so both look less important; and importance shows what this model relies on, not what causes default.",
      "**SHAP values** split one prediction into a share for each input, using Shapley values from game theory. XGBoost's Booster returns them with `predict(..., pred_contribs=True)`; the shares plus a bias term add up to the raw score, which for a yes or no model is the log odds, not the probability. Use them to explain one applicant's score, such as the top reasons for a decline."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: how it works: rare fraud or default: weights, scale_pos_weight and the threshold",
     "ol": [
      "Judge the model on the rare class: precision, recall and PR AUC, not accuracy. \"Machine learning basics: trees, metrics and an ML system\" explains the measures, and Practical code on messy data has the code, with class_weight='balanced' for logistic regression and a tuned threshold.",
      "Weights: scikit-learn's forests take class_weight='balanced', or 'balanced_subsample', which computes the weights again in each tree's bootstrap sample. XGBoost takes scale_pos_weight, and its docs suggest negatives divided by positives: 990,000 good payments and 10,000 fraud give 99.",
      "The catch: weights help the ranking (AUC) but distort the probabilities. XGBoost's tuning notes say that if you need the right probability, do not rebalance, and set max_delta_step (to 1, say) instead. Elkan's paper on cost-sensitive learning gives the same advice for decision trees: train on the data as it is, then decide from the probabilities.",
      "The threshold: scikit-learn says the default of 0.5 is most likely not optimal. With calibrated probabilities, flag a row when p x (cost of a miss) is more than (1 - p) x (cost of a false alarm). Without them, choose the threshold on validation rows by total cost. scikit-learn's TunedThresholdClassifierCV does this with a cost scorer. In its German credit example, approving a bad loan costs 5 times as much as refusing a good one.",
      "**Fit against transform, in 2 lines.** fit learns numbers from the training rows (an imputer's median, an encoder's categories, each tree's splits), and transform or predict applies them to new rows. Fit every step on the training rows only, inside a pipeline: the feature steps table in \"Data science platform (Dataiku)\" has the details, and trees can skip the scaling step."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: 2 boosting rounds on 4 customers, by hand",
     "p": "A card team predicts next year's spend, in thousands of dollars, from income. 4 made-up customers: A earns $40K and spends 1, B earns $50K and spends 3, C earns $70K and spends 5, and D earns $110K and spends 11. Each tree has 1 split (a stump), and the learning rate is 0.5.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Start.** Predict the average, 5, for everyone. The misses (spend minus prediction) are -4, -2, 0 and +6.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Tree 1** fits the misses, not the spend. Its best split is income under $90K: the leaf for A, B and C holds their average miss, -2, and D's leaf holds +6. Each prediction moves by half its leaf: A, B and C go to 4, and D to 8. The misses are now -3, -1, +1 and +3.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "**Tree 2** fits the new misses, and now the best split is income under $60K: A and B get -2, and C and D get +2. Half of that moves A and B to 3, C to 5 and D to 9. The misses are -2, 0, 0 and +2.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Stage",
       "Predictions for A, B, C, D",
       "Misses",
       "Mean squared error"
      ],
      "rows": [
       [
        "Start: the average",
        "5, 5, 5, 5",
        "-4, -2, 0, +6",
        "14"
       ],
       [
        "After tree 1",
        "4, 4, 4, 8",
        "-3, -1, +1, +3",
        "5"
       ],
       [
        "After tree 2",
        "3, 3, 5, 9",
        "-2, 0, 0, +2",
        "2"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Each tree learned only what the trees before it got wrong, so tree 2 split in a new place, and the error fell from 14 to 5 to 2. Run it longer and the error keeps falling toward 0 on these 4 rows; on real data that means it has started to learn the noise, so early stopping on a validation set decides when to stop.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "The learning rate halved each step. Real models use 0.1 or less, with hundreds of trees.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "XGBoost adds a brake. With its default `reg_lambda` of 1, a leaf's value is the sum of its misses divided by (rows + 1). Tree 1's leaf for A, B and C becomes -6 / 4 = -1.5 instead of -2, and D's leaf +6 / 2 = +3 instead of +6. The single-row leaf shrinks most, and after 2 trees the training error is 4.9 instead of 2: less fit to the training rows, which is the point when they are noisy. Every number here was checked in python3.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: a worked example: choosing a fraud threshold from the cost of each error",
     "p": "Made-up numbers: a missed fraudulent payment costs $500 (the chargeback and fees), and blocking a good payment costs $20 (a lost sale and a support call). The model's probabilities were checked for calibration on validation rows.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Block when letting the payment through costs more than blocking it: p x 500 is more than (1 - p) x 20. The 2 are equal at p = 20 / (20 + 500) = 0.038, so block from about a 3.8% chance of fraud, far from 50%.",
     "tier": "less",
     "part": "deep"
    },
    {
     "table": {
      "head": [
       "Chance of fraud",
       "Expected cost if allowed",
       "Expected cost if blocked",
       "Decision"
      ],
      "rows": [
       [
        "3%",
        "0.03 x $500 = $15.00",
        "0.97 x $20 = $19.40",
        "Allow"
       ],
       [
        "4%",
        "0.04 x $500 = $20.00",
        "0.96 x $20 = $19.20",
        "Block"
       ],
       [
        "10%",
        "0.10 x $500 = $50.00",
        "0.90 x $20 = $18.00",
        "Block"
       ]
      ]
     },
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "If the model was trained with scale_pos_weight, its outputs run high and this rule would block too much. Then choose the threshold on validation rows by total cost instead, and recalibrate before the score feeds expected loss.",
     "tier": "less",
     "part": "deep"
    },
    {
     "p": "Credit and fraud risk applies the same idea to an approval cutoff: compare the profit at each cutoff, not the approval rate.",
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: common mistakes",
     "ul": [
      "Reporting a forest's training score. Its deep trees memorized those rows; quote held-out or out-of-bag numbers.",
      "Training with xgb.train and early stopping, then predicting with every tree. The native interface returns the model from the last round, so pass iteration_range=(0, best_iteration + 1); the scikit-learn interface uses the best round by itself.",
      "Coding a gap as -999 or 0 and expecting XGBoost to treat it as missing. Leave it as NaN, or pass missing=-999.",
      "Tuning eta, depth or the threshold on the test set. Every choice uses validation rows, and the test set is scored once.",
      "Treating SHAP values or importance as proof of cause, or calling a boosted model impossible to explain. Both explain this model's score; for a decline, the lender still has to check that the reasons are accurate."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: more follow-up questions",
     "ul": [
      "**What is the out-of-bag error?** Each bootstrap sample leaves out about a third of the rows. Score each row with only the trees that never saw it, and you get an estimate of the error on new data without a separate test set."
     ],
     "tier": "less",
     "part": "deep"
    },
    {
     "h": "Deep dive: what other topics add",
     "ul": [
      "**Machine learning basics: trees, metrics and an ML system:** data splits, leakage, and the table of feature steps in \"Data science platform (Dataiku)\"",
      "**Statistics questions: p-values, spread, regression and time to event:** logistic regression, odds and multicollinearity",
      "**Credit and fraud risk:** score cutoffs, and the profit at each cutoff",
      "**Fintech: payments, lending, identity and insurance:** Regulation B decline reasons and the SR 26-2 model risk guidance",
      "**Practical code on messy data:** the code for a model with a split, a baseline, class weights and a tuned threshold",
      "**Explain it in plain words, and train a customer:** explaining a model's result to a business partner"
     ],
     "tier": "less",
     "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Why does one deep decision tree overfit, and how do you limit it?",
     "a": "With no limit it splits until every leaf is pure, memorizing its training rows, noise included. Limit `max_depth` or `min_samples_leaf`, prune with `ccp_alpha`, or better, use many trees."
    },
    {
     "q": "Why does a random forest let each split choose only from a random subset of inputs?",
     "a": "To make the trees differ more, so their errors partly cancel in the average. Fewer inputs per split makes trees less alike, which helps, but also weaker, which hurts."
    },
    {
     "q": "How do you choose a fraud threshold from the cost of each error?",
     "a": "With calibrated probabilities, flag when p x (cost of a miss) exceeds (1 - p) x (cost of a false alarm). Without them, choose on validation rows by total cost."
    }
   ],
   "sources": [
    {
     "title": "Ensembles: gradient boosting, random forests, bagging, voting, stacking (scikit-learn 1.10.0 user guide), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/ensemble.html",
     "why": "bagging cuts variance; bootstrap samples and max_features defaults; probabilities averaged, not votes; n_estimators; out-of-bag scores; impurity importance warnings; negative gradients, learning rate 0.1 or less with early stopping; the mean as first guess; missing values in HistGradientBoosting; GBDT an excellent model for tabular data"
    },
    {
     "title": "Decision Trees (scikit-learn 1.10.0 user guide), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/tree.html",
     "why": "overfitting, instability, the limits and pruning, Gini and entropy formulas, missing value support"
    },
    {
     "title": "RandomForestClassifier (scikit-learn 1.10.0), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html",
     "why": "defaults (100 trees, gini, sqrt), max_depth=None, class_weight balanced_subsample, native missing values"
    },
    {
     "title": "GradientBoostingClassifier (scikit-learn 1.10.0), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html",
     "why": "defaults: learning rate 0.1, 100 trees, depth 3; n_iter_no_change for early stopping"
    },
    {
     "title": "HistGradientBoostingClassifier (scikit-learn 1.10.0), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingClassifier.html",
     "why": "31 leaves, early stopping auto, native missing values, categorical_features from_dtype as default since 1.6"
    },
    {
     "title": "Permutation feature importance (scikit-learn 1.10.0 user guide), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/permutation_importance.html",
     "why": "definition, held-out data, bias of impurity importance, correlated inputs, importance for the model and not intrinsic"
    },
    {
     "title": "Permutation Importance vs Random Forest Feature Importance (MDI) (scikit-learn example), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance.html",
     "why": "random column ranked high by impurity importance and near 0 by permutation importance; train accuracy 1.000 against test accuracy 0.814"
    },
    {
     "title": "Probability calibration (scikit-learn 1.10.0 user guide), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/modules/calibration.html",
     "why": "meaning of calibration; random forest probabilities rarely near 0 or 1; CalibratedClassifierCV"
    },
    {
     "title": "Post-tuning the decision threshold for cost-sensitive learning (scikit-learn example), read 2026-12-23",
     "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html",
     "why": "German credit costs of 5 to 1, TunedThresholdClassifierCV with a cost scorer, 0.5 most likely not optimal"
    },
    {
     "title": "Random forests: classification description (Leo Breiman and Adele Cutler, UC Berkeley), read 2026-12-23",
     "url": "https://www.stat.berkeley.edu/~breiman/RandomForests/cc_home.htm",
     "why": "bootstrap samples, m inputs per split, no pruning, does not overfit with more trees, about one-third out of bag, correlation and strength trade-off"
    },
    {
     "title": "XGBoost Parameters (stable docs, version 3.5), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/parameter.html",
     "why": "defaults of eta, gamma, max_depth, min_child_weight, subsample, colsample_bytree, lambda, alpha, scale_pos_weight, max_delta_step, tree_method and device"
    },
    {
     "title": "Notes on Parameter Tuning (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/tutorials/param_tuning.html",
     "why": "controlling overfitting; imbalanced data: scale_pos_weight for AUC, no rebalancing for the right probability, max_delta_step"
    },
    {
     "title": "Introduction to Boosted Trees (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/tutorials/model.html",
     "why": "objective as loss plus regularization, gamma and lambda, leaf weight -G / (H + lambda), adding one tree at a time"
    },
    {
     "title": "Frequently Asked Questions (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/faq.html",
     "why": "missing values: directions learned in training; sparse entries treated as missing by the tree booster"
    },
    {
     "title": "Python Package Introduction (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/python/python_intro.html",
     "why": "early_stopping_rounds, the last item of evals, the native model from the last round, iteration_range"
    },
    {
     "title": "Using the Scikit-Learn Estimator Interface (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/python/sklearn_estimator.html",
     "why": "early_stopping_rounds on the estimator; predict uses the best model automatically"
    },
    {
     "title": "Python API Reference (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/python/python_api.html",
     "why": "pred_contribs returns SHAP values that add up to the raw margin with a bias column; get_score importance types"
    },
    {
     "title": "Monotonic Constraints (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/tutorials/monotonic.html",
     "why": "monotone_constraints with 1, -1 and 0"
    },
    {
     "title": "Categorical Data (XGBoost), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/tutorials/categorical.html",
     "why": "enable_categorical with hist or approx; re-coding of new data since 3.1"
    },
    {
     "title": "XGBoost 3.5.0 release notes (2026-12-18), read 2026-12-23",
     "url": "https://xgboost.readthedocs.io/en/stable/changes/v3.5.0.html",
     "why": "scale_pos_weight only for logistic objectives; one-hot categorical splits by default"
    },
    {
     "title": "XGBoost NEWS, 2.0.0 section, read 2026-12-23",
     "url": "https://github.com/dmlc/xgboost/blob/master/NEWS.md",
     "why": "device parameter replaced gpu_hist and gpu_id; hist the default tree method; base_score estimated from the labels"
    },
    {
     "title": "The Foundations of Cost-Sensitive Learning (Charles Elkan, IJCAI 2001), read 2026-12-23",
     "url": "https://cseweb.ucsd.edu/~elkan/rescale.pdf",
     "why": "predict the class with the lowest expected cost; learn from the data as given and decide from the probabilities"
    },
    {
     "title": "CFPB Circular 2022-03: Adverse action notification requirements and complex algorithms (2022-05-26), read 2026-12-23",
     "url": "https://www.consumerfinance.gov/compliance/circulars/circular-2022-03-adverse-action-notification-requirements-in-connection-with-credit-decisions-based-on-complex-algorithms/",
     "why": "complex models no excuse for vague reasons; post-hoc explanations approximate models and must be validated"
    },
    {
     "title": "CFPB withdrawal of interpretive rules, policy statements and advisory opinions (90 FR 20084, 2025-05-12), read 2026-12-23",
     "url": "https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm",
     "why": "Circular 2022-03 is item 14 of the withdrawn guidance, applicable 2025-05-12"
    },
    {
     "title": "Regulation B (12 CFR 1002), Supplement I, official interpretation of 9(b)(2) (Cornell LII copy), read 2026-12-23",
     "url": "https://www.law.cornell.edu/cfr/text/12/appendix-Supplement_I_to_part_1002",
     "why": "reasons must relate to factors actually scored; one method for picking reasons with a scoring system"
    },
    {
     "title": "Dataiku DSS 15: in-memory Python algorithms, read 2026-12-23",
     "url": "https://doc.dataiku.com/dss/latest/machine-learning/algorithms/in-memory-python.html",
     "why": "random forests, gradient boosted trees, XGBoost, LightGBM, CatBoost; early stopping for XGBoost, LightGBM and CatBoost"
    },
    {
     "title": "Dataiku DSS 15: individual prediction explanations, read 2026-12-23",
     "url": "https://doc.dataiku.com/dss/latest/machine-learning/supervised/explanations.html",
     "why": "Shapley and ICE methods for single predictions"
    },
    {
     "title": "Insider tips for AI and machine learning interviews (Capital One), read 2026-12-23",
     "url": "https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev",
     "why": "candidates who can describe only what happened, and not why, tend to struggle"
    }
   ]
  }
 ]);
