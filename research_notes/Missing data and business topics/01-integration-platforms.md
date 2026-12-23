# Integration platforms and system flows: working notes (2026-12-23)

Notes for the session gaps-data-biz. The writer of this topic stopped at the account's weekly usage limit before it wrote its own notes, so the coordinator wrote this file from the draft part on 2026-12-23. The site files are `site/data/guide/gaps-data-biz.js`, `site/data/q/gaps-data-biz.js`, `site/data/t/gaps-data-biz.js` and `site/data/scen/gaps-data-biz.js`. The coordinator fetched every link on 2026-12-23; all opened except Pave's help page, which answered 429 (too many requests). The draft has no SQL or arithmetic exercise.

## Integration platforms and managed ELT

- Subject: `ipaas` (new, "Integration platforms: iPaaS, managed ELT and system flows"). Quiz topic: `ipaas`.
- Section `gdb-ipaas`, "Integration platforms and managed ELT: how a flow is built, and the tools by name": solutions More important, data-ai More important, devops Less important. 36 sources.
- Section `gdb-ipaas-flows`, "Three business syncs: marketing to CRM, new hire to HR systems, web store to ERP": support More important, solutions More important, data-ai More important. 22 sources.
- Questions: `gdb-ipaas-01` (solutions More important, data-ai More important), `gdb-ipaas-02` (data-ai More important), `gdb-ipaas-03` (data-ai More important), `gdb-ipaas-04` (solutions More important, devops Less important), `gdb-ipaas-05` (devops Less important, solutions Less important), `gdb-ipaas-06` (devops Less important), `gdb-ipaas-07` (support More important), `gdb-ipaas-08` (data-ai More important, solutions Less important), `gdb-ipaas-09` (data-ai More important, solutions Less important), `gdb-ipaas-10` (support Less important, solutions Less important), `gdb-ipaas-11` (support More important, solutions Less important).
- Terms: `ipaas`, `golden-record`, `punchout`, `dunning`, `api-led-connectivity`.
- Exercises: `gdb-ipaas-x1` (judge).

### Why the tags: gdb-ipaas

Eight open applications need this subject (tracker, 2026-12-23), and five of them need this section. Boomi Data Engineer I (data engineer family): the team runs Rivery (now Boomi Data Integration), Boomi, Airflow, Snowflake and dbt, and a 2023 candidate for the team reported that tools were checked closely against the posting, so its technical interview makes this More important for data-ai. Torc Application Integration Engineer I (implementation): its technical interview, More important in its card, is expected to ask how an integration retries and how you prove that two systems agree (inferred from the posting). Salesforce forward deployed engineer: Salesforce owns MuleSoft and completed its purchase of Informatica on 2025-11-18. Deepgram People AI Operations Specialist names Workato beside Zapier and n8n. RFA Automation Engineer (DevOps family) lists Rewst, Azure Logic Apps and Microsoft Graph among its missing topics, but no interview reports exist for RFA, so this is Less important for devops.

### Why the tags: gdb-ipaas-flows

Five open applications (tracker, 2026-12-23). RainFocus Client Care Analyst (support): its card expects the hiring manager round, More important, to ask why a Salesforce or Marketo sync stopped creating leads (inferred from the posting). Cordance Customer Support Specialist (support) and Onboarding Specialist (implementation, so solutions): both sit in Aldrich teams, whose WebAlliance store syncs prices, stock, orders and invoice payments with Prophet 21, TrulinX or Acumatica; their cards expect a mock ticket or training and a 12-week launch plan (inferred, as reports exist only for other Cordance roles). Deepgram People AI Operations Specialist (AI engineer family, so data-ai): the posting names Ashby, BambooHR, Lattice, Pave and Carta and requires REST APIs and webhooks; its practical exercise is inferred from another Deepgram role's reported process. Torc's integration role connects HR, finance and identity systems. The punchout part is Less important: only Cordance's materials mention punchout.

### Sources

- [Boomi terminology changes](https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_terminology_changes), read 2026-12-23: March 2025 renames: Boomi Enterprise Platform, basic runtime, runtime cluster, local
- [Boomi core concepts](https://help.boomi.com/docs/Atomsphere/Platform/atm-core_concepts_4b20131f-8460-4a0c-935f-5f32320ed6ad), read 2026-12-23: Processes, steps, connections and operations, packaged components, environments
- [Boomi Try/Catch step](https://help.boomi.com/docs/Atomsphere/Integration/Process%20building/r-atm-Try_Catch_shape_7b3dd8df-426e-4ed7-824a-40cc0b5dc68d), read 2026-12-23: Retry count up to 5 and catching document errors (read as a search summary)
- [Boomi retry schedules](https://help.boomi.com/bundle/integration/page/c-atm-Retry_execution_schedules.html), read 2026-12-23: Rerunning failed documents, including those from past runs
- [Rivery is now Boomi Data Integration](https://boomi.com/rivery-is-now-boomi-data-integration/), read 2026-12-23: Boomi acquired Rivery in December 2024; what the product does
- [Boomi Boosts Data Management Capabilities With Acquisition of Modern Data Integration Provider Rivery](https://boomi.com/resources/resources-library/boomi-acquires-rivery-data-management/), read 2026-12-23: Boomi's release of 2024-12-17 announcing the agreement
- [Boomi Data Integration: Snowflake as a target](https://help.boomi.com/docs/Atomsphere/Data_Integration/Targets/Snowflake/snowflake-as-a-target), read 2026-12-23: COPY then MERGE, load modes, schema changes
- [Boomi Data Integration: upsert-merge method overview](https://help.boomi.com/docs/Atomsphere/Data_Integration/Targets/upsert-merge-method-overview), read 2026-12-23: Staging table, MERGE, key duplication failure
- [Boomi Data Hub: incoming source entity processing](https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Hub%20system/c-mdm-Incoming_source_entity_processing_b6b546d4-bf5c-4fe8-9591-5591541fe010), read 2026-12-23: Validation, enrichment and incorporation; match rules; source ranking
- [Boomi Data Hub: quarantines](https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Stewardship/c-mdm-Quarantines_749b4fe5-48b5-4e96-b0be-2893c182d204), read 2026-12-23: What stewards do with quarantined records
- [Boomi Data Hub: source record updates](https://help.boomi.com/docs/Atomsphere/Master%20Data%20Hub/Hub%20system/c-mdm-Source_record_Updates_52e84b83-20e5-43a0-a60b-53c37135f7aa), read 2026-12-23: Channels back to sources; empty fields left out to stop loops
- [MuleSoft hosting options](https://docs.mulesoft.com/hosting-home/), read 2026-12-23: CloudHub 2.0, Runtime Fabric, hybrid standalone runtimes
- [Mule error handling](https://docs.mulesoft.com/mule-runtime/latest/error-handling), read 2026-12-23: On Error Continue and On Error Propagate
- [Anypoint MQ FAQ](https://docs.mulesoft.com/mq/mq-faq), read 2026-12-23: Dead letter queue after a set number of deliveries
- [Trailhead: Explore API-led connectivity](https://trailhead.salesforce.com/content/learn/modules/application-networks-and-api-led-connectivity-in-mulesoft/explore-api-led-connectivity), read 2026-12-23: System, process and experience APIs
- [Workato triggers](https://docs.workato.com/en/recipes/triggers.html), read 2026-12-23: Polling every 5 minutes, real-time triggers with a backup poll, seen events
- [Workato on-prem agent](https://docs.workato.com/en/on-prem.html), read 2026-12-23: Outbound TLS tunnel on port 443
- [Workato environments](https://docs.workato.com/features/environments.html), read 2026-12-23: Development, Test and Production; deploying projects (read as a search summary)
- [Salesforce completes acquisition of Informatica](https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/), read 2026-12-23: Completed 2025-11-18; Data 360 and MuleSoft
- [Trailhead: Deploy the Secure Agent](https://trailhead.salesforce.com/content/learn/modules/informatica-data-management-cloud-ecosystem-navigation/deploy-the-secure-agent), read 2026-12-23: Informatica's agent, outbound on port 443
- [What is Azure Logic Apps?](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview), read 2026-12-23: Workflows, connectors, Consumption and Standard, B2B, at-least-once delivery
- [Handle errors and exceptions in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling), read 2026-12-23: Default retry policy, run after Failed, scopes
- [Migrate from Azure AD Graph to Microsoft Graph](https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-overview), read 2026-12-23: Extended access to Azure AD Graph ended 2025-08-31
- [Action required: MSOnline and AzureAD PowerShell retirement, 2025](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/action-required-msonline-and-azuread-powershell-retirement---2025-info-and-resou/4364991), read 2026-12-23: MSOnline stopped working between early April and late May 2025; replacements
- [Microsoft Graph change notifications](https://learn.microsoft.com/en-us/graph/change-notifications-overview), read 2026-12-23: Subscriptions for users and groups last under 29 days
- [Rewst workflows](https://docs.rewst.help/documentation/automations/workflows), read 2026-12-23: Workflows of actions and triggers for MSPs, data from PSA and RMM tools
- [Rewst task transitions](https://docs.rewst.help/documentation/automations/workflows/task-transitions), read 2026-12-23: On success, on failure, always, custom conditions
- [Fivetran sync overview](https://fivetran.com/docs/core-concepts/syncoverview), read 2026-12-23: Initial and incremental syncs, retries, default 6-hour frequency
- [Fivetran system columns and tables](https://fivetran.com/docs/core-concepts/system-columns-and-tables), read 2026-12-23: Soft delete and history mode columns
- [Fivetran REST API: modify connection schema config](https://fivetran.com/docs/developer-resources/rest-api/api-reference/connection-schema/modify-connection-schema-config), read 2026-12-23: Schema change handling: allow all, columns only, block all
- [Fivetran and dbt Labs complete merger](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents), read 2026-12-23: Completed 2026-06-01; announced 2025-10-13
- [Fivetran Activations: Census migration FAQ](https://fivetran.com/docs/activations/census-migration-faq), read 2026-12-23: Census joined Fivetran in 2025 and is now Fivetran Activations
- [Airbyte: Incremental Append + Deduped](https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append-deduped), read 2026-12-23: Cursor fields, deletes only through change data capture, re-sending rows
- [Airflow Airbyte provider: AirbyteTriggerSyncOperator](https://airflow.apache.org/docs/apache-airflow-providers-airbyte/stable/operators/airbyte.html), read 2026-12-23: Trigger and sensor; re-triggering is not guaranteed to be idempotent
- [airflow-provider-fivetran-async](https://pypi.org/project/airflow-provider-fivetran-async/), read 2026-12-23: FivetranOperator and FivetranSensor (version 2.4.0, 2026-04-17)
- [HubSpot Data Hub](https://www.hubspot.com/products/data), read 2026-12-23: HubSpot's own Data Hub product, not Boomi's
- [Marketo: SFDC Sync, lead sync](https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/salesforce-sync/sfdc-sync-details/sfdc-sync-lead-sync), read 2026-12-23: 5-minute cycle, both directions, Marketo wins conflicts, Sync Person to SFDC
- [Marketo: Salesforce sync errors](https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/salesforce-sync/salesforce-sync-errors), read 2026-12-23: Where errors show, job and record level, 5 days kept
- [Adobe: SFDC sync error DUPLICATES_DETECTED](https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29297), read 2026-12-23: Salesforce duplicate rules block the sync (read as a search summary)
- [Adobe: Working with duplicate leads](https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28262), read 2026-12-23: Marketo does not dedupe against the CRM sync (read as a search summary)
- [Adobe: Duplicate lead created in Salesforce when contact already exists](https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29531), read 2026-12-23: The lead queue cause and the SFDC Type filter (read as a search summary)
- [Adobe: How Marketo uses the Salesforce API](https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28190), read 2026-12-23: About 1,000 API calls a day at a 30-minute interval (read as a search summary)
- [Adobe: Data hygiene for Salesforce CRM sync with Marketo Engage](https://experienceleague.adobe.com/en/perspectives/mastering-data-hygiene-for-salesforce-crm-sync-with-marketo-engage), read 2026-12-23: Country values that differ between the systems (read as a search summary)
- [Oracle Eloqua Salesforce Integration app: creating imports](https://docs.oracle.com/en/cloud/saas/marketing/eloqua-user/Help/Apps/SalesforceApp/Tasks/CreatingImports.htm), read 2026-12-23: 15-minute default, schedule options, unique identifier
- [Oracle Eloqua Salesforce Integration app FAQs](https://docs.oracle.com/en/cloud/saas/marketing/eloqua-user/Help/Apps/SalesforceApp/SalesforceAppFAQs.htm), read 2026-12-23: Canvas actions; disabled actions are not shown
- [Ashby: setting up webhooks](https://developers.ashbyhq.com/docs/setting-up-webhooks), read 2026-12-23: Ashby-Signature header; disabled webhook after a failed ping
- [Ashby: candidateHire webhook](https://developers.ashbyhq.com/reference/candidatehirewebhook), read 2026-12-23: Payload with the application and the latest accepted offer; confidential jobs
- [BambooHR webhooks](https://documentation.bamboohr.com/docs/webhooks), read 2026-12-23: Monitored fields, HMAC signature, retries at 5 to 80 minutes, batching
- [BambooHR: historical changes to the API](https://documentation.bamboohr.com/docs/past-changes-to-the-api), read 2026-12-23: OAuth 2.0 from 2025-03-31; real-time webhooks from 2025-08-05
- [Lattice: types of integrations](https://help.lattice.com/en-us/articles/18441995-types-of-integrations-in-lattice), read 2026-12-23: HRIS data flows into Lattice; one main source; Import Log
- [Pave Help Center: HRIS integrations](https://support.pave.com/articles/hris-integrations-AFbgKlxVH5), read 2026-12-23: Fields Pave reads; one HRIS and one cap table; no manual uploads (read as a search summary)
- [Carta: how to review HRIS updates to stakeholder information](https://support.carta.com/kb/guide/en/how-to-review-hris-updates-to-stakeholder-information-on-carta-2LR96HKOHq/Steps/3724564), read 2026-12-23: HRIS as source of truth, auto updates, pending terminations, fields needing review
- [Aldrich Web Solutions: WebAlliance](https://www.aldrichsolutions.com/solutions/weballiance), read 2026-12-23: ERP-fed prices, stock, orders, invoices and partial payments; PIM; the three ERPs
- [Aldrich Web Solutions: Prophet 21 integration](https://www.aldrichsolutions.com/integrations/p21), read 2026-12-23: What flows each way with P21; adjustable sync frequency
- [Aldrich Web Solutions: Service & Invoice Portal](https://www.aldrichsolutions.com/solutions/serviceinvoiceportal), read 2026-12-23: Payments without login, scheduled payments, dunning emails, payment sync
- [Aldrich Web Solutions: pricing](https://www.aldrichsolutions.com/pricing), read 2026-12-23: 12-week onboarding, punchout in the Enterprise plan, PIM
- [cXML User's Guide, version 1.2.037](https://xml.cxml.org/current/cXMLUsersGuide.pdf), read 2026-12-23: The PunchOut event sequence, operations, the cart as a quote, OrderRequest
- [SAP Open Catalog Interface (OCI) 5.0](https://help.sap.com/doc/srm/1.0/en-US/attachments/3362936504/OCI_50_EN20130121.pdf), read 2026-12-23: Return URL (HOOK_URL), items returned by HTML form as shopping cart items

Question sources: <https://help.boomi.com/docs/Atomsphere/Integration/Process%20building/r-atm-Try_Catch_shape_7b3dd8df-426e-4ed7-824a-40cc0b5dc68d>, <https://pypi.org/project/airflow-provider-fivetran-async/>, <https://fivetran.com/docs/core-concepts/system-columns-and-tables>, <https://docs.workato.com/en/on-prem.html>, <https://docs.rewst.help/documentation/automations/workflows>, <https://techcommunity.microsoft.com/blog/microsoft-entra-blog/action-required-msonline-and-azuread-powershell-retirement---2025-info-and-resou/4364991>, <https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29297>, <https://documentation.bamboohr.com/docs/webhooks>, <https://support.carta.com/kb/guide/en/how-to-review-hris-updates-to-stakeholder-information-on-carta-2LR96HKOHq/Steps/3724564>, <https://xml.cxml.org/current/cXMLUsersGuide.pdf>, <https://www.aldrichsolutions.com/solutions/serviceinvoiceportal>.

### Study sheets

- data-eng, round tech: More important. Boomi's data engineer interview checks the named tools: Rivery, now Boomi Data Integration, plus Boomi, Airflow and loading Snowflake.
- implementation, round tech: More important. Torc's integration engineer and Cordance's onboarding role connect HR, ERP and CRM systems; retries and platforms are likely questions.
- implementation, round build: Less important. Build rounds use code; knowing what a platform would do instead helps explain your design choices.
- fde, round design: Less important. Salesforce owns MuleSoft and Informatica; its FDE rounds probe the platform, and data loading questions are inferred.
- ai-eng, round tech: Less important. Deepgram's People AI role names Ashby, BambooHR, Lattice, Pave, Carta and Workato; its exercise may handle a webhook (inferred).
- support, round tech: Less important. RainFocus and Cordance support Marketo and Salesforce syncs and a web store tied to an ERP; questions are inferred.
- devops, round tools: Less important. RFA's card lists Rewst, Logic Apps and Microsoft Graph, but no RFA interview reports exist.

### Card items

- `boomi-data-engineer-i.md`: iPaaS, and Rivery (Boomi Data Integration) connectors. Covered: yes. gdb-ipaas: what an iPaaS is, how a flow is built, the tools table and the managed ELT part
- `boomi-data-engineer-i.md`: How Rivery and Boomi load Snowflake. Covered: yes. gdb-ipaas, managed ELT part: initial and incremental syncs, COPY then MERGE, schema changes, deletes; question gdb-ipaas-03
- `boomi-data-engineer-i.md`: How loads split with Airflow. Covered: yes. gdb-ipaas: the hand-off step, the worked example and question gdb-ipaas-02; how Airflow triggers Boomi Data Integration is left out (no primary source)
- `boomi-data-engineer-i.md`: Boomi Data Hub for master data. Covered: yes. gdb-ipaas, Data Hub part (Less important): golden records, match rules, source ranking, quarantine, stewards; term golden-record
- `deepgram-people-ai-operations-specialist.md`: People systems and how a hire's record moves (Ashby, BambooHR, Lattice, Pave, Carta). Covered: yes. gdb-ipaas-flows, people systems part and table; questions gdb-ipaas-08 and 09; scenario gdb-ipaas-x1
- `deepgram-people-ai-operations-specialist.md`: Onboarding and offboarding as one workflow. Covered: partly. The data side is in gdb-ipaas-flows; the identity steps link to signin and it-desk, as the task asked
- `cordance-customer-support-specialist.md`: Distributor ecommerce tied to an ERP. Covered: yes. gdb-ipaas-flows: the web store and ERP part, the contract price example and the punchout part
- `cordance-customer-support-specialist.md`: Epicor Prophet 21, TrulinX and Acumatica. Covered: partly. What syncs with each, from Aldrich's pages; nothing on the ERPs' own screens, since Epicor's pages refused automated reads
- `cordance-customer-support-specialist.md`: Online invoice payments and dunning. Covered: yes. gdb-ipaas-flows, web store part; question gdb-ipaas-11; term dunning
- `cordance-onboarding-specialist.md`: Distributor ecommerce tied to an ERP, with punchout and PIM. Covered: yes. gdb-ipaas-flows, web store and punchout parts; term punchout
- `cordance-onboarding-specialist.md`: Epicor Prophet 21, TrulinX and Acumatica. Covered: partly. As for the support card
- `cordance-onboarding-specialist.md`: Online invoice payments and dunning. Covered: yes. gdb-ipaas-flows, web store part
- `torc-robotics-application-integration-engineer-1.md`: Integration platforms (Workato, MuleSoft, Boomi) and patterns: point to point against a hub, batch against events. Covered: yes. gdb-ipaas: patterns in the what part, how a flow is built, the tools table; term api-led-connectivity
- `torc-robotics-application-integration-engineer-1.md`: HR to identity to finance flows. Covered: partly. The HR side is in gdb-ipaas-flows; identity and finance steps are left to signin, design-access and it-desk
- `rfa-automation-engineer.md`: Rewst, Azure Logic Apps and the Microsoft Graph API. Covered: yes. gdb-ipaas: tools table and the Microsoft Graph paragraph; questions gdb-ipaas-05 and 06; overview depth, Less important for devops
- `salesforce-forward-deployed-engineer.md`: Informatica, one paragraph. Covered: yes. gdb-ipaas tools table: IDMC, the completed purchase on 2025-11-18, the Secure Agent, Data 360 and MuleSoft
- `salesforce-forward-deployed-engineer.md`: Agentic Work Units, one paragraph. Covered: no. Not part of this topic
- `rainfocus-client-care-analyst.md`: Marketing automation and CRM integrations: Marketo, Eloqua, Salesforce leads; why a sync silently stops. Covered: partly. gdb-ipaas-flows, Marketo and Eloqua part; RainFocus's own registration connectors and Salesforce campaigns are not covered (no public RainFocus document read)
- `index-onebrief-to-vcluster.md`: Enterprise integration platforms: MuleSoft, Workato, Boomi, Informatica, Logic Apps, Microsoft Graph, Rewst, Marketo and Eloqua syncs. Covered: yes. Both sections
- `index-acquia-to-ellkay.md`: Item 5: iPaaS and managed ELT, people systems, distributor web store. Covered: yes. Both sections

### Left out

- The identity half of onboarding and offboarding (SCIM, SSO, access reviews, joiner, mover and leaver steps): signin, design-access and it-desk cover it, as the task asked.
- Zapier, Make and n8n are already in design-connect, and Power Automate in worktools; linked, not repeated.
- RainFocus's own Marketo and Eloqua connectors and its registration sync: no public RainFocus document was read, so only the Marketo and Eloqua side is covered.
- How Airflow triggers Boomi Data Integration, and its incremental and delete modes: Boomi's help page on incremental modes returned 404, so only the Snowflake target is described.
- Epicor's own Prophet 21 pages refused automated reads (403), so P21 is described only through Aldrich's integration page. Acumatica's owner was not confirmed and is left out. TrulinX's maker is given as Aldrich names it (Tribute Software); the DCi name in the task was not confirmed.
- Vendor prices and license tiers: trivia for these rounds.
- A SQL scenario: no round in these cards tests SQL on integration data, so the scenario is a judge item.
- Agentic Work Units (Salesforce card): not part of this topic.

### Changes other texts need

- career-data/interview-prep/boomi-data-engineer-i.md, line 99 and source 7: the card dates Boomi's Rivery release by its Business Wire URL (2024-12-12), but Boomi's own copy of the release is dated 2024-12-17 and announced a definitive agreement (https://boomi.com/resources/resources-library/boomi-acquires-rivery-data-management/), and Boomi's page "Rivery is now Boomi Data Integration" says Boomi acquired Rivery in December 2024 (https://boomi.com/rivery-is-now-boomi-data-integration/). Use these; the Business Wire page now refuses automated reads (403).
