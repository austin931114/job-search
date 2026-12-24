// Term cards for the data, analytics and business systems topics that the employer cards of 2026-12-23 found missing
// (the "Missing from the site" lists and the three indexes in career-data/interview-prep/). Written 2026-12-23; the sources, the tags and
// what was left out are in research/50-gaps-data-biz-2026-12-23.md, the working notes in research_notes/Missing data and business topics/.
// Tags: More important when the rounds of an open application test the topic (the cards' process sections), Less important when only a posting
// names it. Original practice: every question, company, table and number in the exercises is made up, and each SQL and Python answer was run.
// Fields: id, term, full, topic, topics, roles, imp, match (spellings), short, more, ex, vs, test, see, from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
   "topic": "ipaas",
   "topics": [
    "ipaas"
   ],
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
   "id": "ipaas",
   "term": "iPaaS",
   "full": "integration platform as a service",
   "match": [
    "iPaaS",
    "integration platform as a service",
    "integration platforms as a service"
   ],
   "short": "A cloud service that connects applications through ready-made connectors and runs flows between them.",
   "more": "A flow starts on a trigger (a schedule, a webhook or polling), maps fields from one system to another, and the platform handles retries, logs and alerts. Boomi, MuleSoft, Workato and Informatica are examples.",
   "ex": "When a deal closes in Salesforce, a Workato recipe creates the customer in the ERP and posts a message in Slack.",
   "vs": "Managed ELT (Fivetran, Boomi Data Integration) copies whole tables into a warehouse for analysis; an iPaaS moves single records between working systems.",
   "test": "Say what you would build in the platform and what in code, and how you make reruns safe.",
   "see": [
    "webhook",
    "field-map",
    "idempotency-key"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:ipaas"
   ]
  },
  {
   "topic": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "less",
    "solutions": "less"
   },
   "id": "golden-record",
   "term": "Golden record",
   "full": "golden record (master data management)",
   "match": [
    "golden record",
    "golden records"
   ],
   "short": "The single trusted version of a customer, product or employee, built from what several systems hold.",
   "more": "A master data hub such as Boomi Data Hub matches incoming records, keeps the most trusted value for each field and sends corrections back to each source. Records it cannot match safely wait for a data steward.",
   "ex": "A customer exists in the CRM as \"ACME Inc\" and in the ERP as \"Acme Incorporated\"; the hub links both to one golden record and takes the billing address from the ERP.",
   "vs": "A merge in a CRM keeps one record inside that CRM; a golden record sits in a hub and links the records of every system.",
   "test": "Explain match rules, which source wins each field, and who resolves the records that land in quarantine.",
   "see": [
    "record-matching",
    "survivorship-rule",
    "system-of-record"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:golden-record"
   ]
  },
  {
   "topic": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "less",
    "solutions": "less"
   },
   "id": "punchout",
   "term": "Punchout",
   "full": "punchout catalog (cXML PunchOut or SAP OCI)",
   "match": [
    "punchout",
    "PunchOut",
    "punchout catalog",
    "punchout catalogs"
   ],
   "short": "A way for a business buyer to shop a supplier's website from inside their own purchasing system and bring the cart back.",
   "more": "The returned cart becomes a requisition in the buyer's system, like a quote; after approval, the buyer's system sends the purchase order. cXML and SAP's Open Catalog Interface are the two common formats.",
   "ex": "A hospital buyer opens the distributor's catalog from their purchasing system, sees contract prices, returns a cart of 20 items, and the purchase order arrives the next day after approval.",
   "vs": "A normal web order is placed and paid on the store; a punchout cart is only a request until the buyer's approved purchase order arrives.",
   "test": "Know the steps: setup request, shopping, cart returned, approval, purchase order.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:punchout"
   ]
  },
  {
   "topic": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "id": "dunning",
   "term": "Dunning",
   "full": "dunning (reminders for past-due invoices)",
   "match": [
    "dunning",
    "dunning email",
    "dunning emails"
   ],
   "short": "Reminders sent to a customer about unpaid invoices, usually firmer as the invoice ages.",
   "more": "Billing systems and invoice portals send them on a schedule; Aldrich's invoice portal sends automated dunning emails and lets customers pay online. A reminder is only as right as the invoice status behind it.",
   "ex": "An invoice due on 2026-12-01 gets a friendly reminder at 7 days past due and a firmer one at 30 days.",
   "vs": "A statement lists every open invoice on an account; a dunning email asks for payment of the past-due ones.",
   "test": "When a customer who paid gets a reminder, check whether the payment posted before the reminder ran.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:dunning"
   ]
  },
  {
   "topic": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "id": "api-led-connectivity",
   "term": "API-led connectivity",
   "full": "API-led connectivity (MuleSoft)",
   "match": [
    "API-led connectivity",
    "API-led"
   ],
   "short": "MuleSoft's way of organizing integrations as reusable APIs in three layers: system, process and experience.",
   "more": "System APIs unlock each back-end system, process APIs combine them for a business process, and experience APIs shape the data for one channel such as a mobile app. A new project reuses the lower layers instead of wiring systems directly.",
   "ex": "A mobile app's order status API (experience) calls an order tracking API (process), which calls system APIs for the ERP and the shipping carrier.",
   "vs": "Point to point integration wires each pair of systems directly; API-led connectivity puts reusable APIs between them.",
   "test": "Name the three layers and say why reuse cuts the cost of the next project.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:api-led-connectivity"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "id": "jira-plans",
   "term": "Jira Plans",
   "full": "plans in Jira Premium and Enterprise, old name Advanced Roadmaps",
   "match": [
    "Jira Plans",
    "Advanced Roadmaps"
   ],
   "short": "Jira's planning view on the Premium and Enterprise plans: it pulls work from several boards, spaces and filters onto one timeline.",
   "more": "It can add levels above epic, such as initiatives, show dependencies across spaces, plan by team capacity, and keep changes in the plan until you save them to Jira. One plan holds up to 10,000 work items from up to 200 spaces.",
   "ex": "A program plan pulls in the PLAT and WEB spaces and shows that PLAT-3 blocks WEB-4 on one timeline.",
   "vs": "A space's own timeline shows one space and only Blocks links. A dashboard shows lists and counts from a saved filter, on any plan.",
   "test": "Asked for one view across teams: a filter on a dashboard on any plan, or a plan in Jira Plans on Premium. Know that a plan counts every link type as a dependency until an admin picks the types.",
   "see": [
    "raid-log"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:jira-plans"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "linked-record",
   "term": "Linked record field (Airtable)",
   "full": "",
   "match": [
    "linked record field",
    "link to another record"
   ],
   "short": "An Airtable field that links one record to records in another table, like a foreign key that both tables can see.",
   "more": "Creating it adds a matching field to the other table, so the link shows on both sides. A setting decides whether one record or several can be linked.",
   "ex": "Each Allocations record links to one agreement and one project.",
   "vs": "A text field with a project's name is only text: rename the project and nothing follows. A linked record follows the record itself.",
   "test": "For many to many with a number per pair, such as trees per agreement per project, add a join table with two link fields.",
   "see": [
    "bridge-table",
    "airtable-rollup"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:linked-record"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "airtable-rollup",
   "term": "Lookup and rollup fields (Airtable)",
   "full": "",
   "match": [
    "rollup field",
    "lookup field"
   ],
   "short": "Fields that read through a linked record field: a lookup shows each linked value, and a rollup combines them into one result.",
   "more": "Both need a link first. A rollup uses a formula such as `SUM(values)` or `COUNTALL(values)`, and it can count only the linked records that meet a condition.",
   "ex": "On Agreements, a rollup `SUM(values)` of Trees in the linked Allocations gives the total trees for each agreement.",
   "vs": "XLOOKUP in Excel searches a range for a key. An Airtable lookup follows a link that already exists.",
   "test": "Keep the numbers on the join table's records and roll them up; never type a total by hand.",
   "see": [
    "linked-record",
    "xlookup"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:airtable-rollup"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "id": "manually-scheduled",
   "term": "Manually scheduled task (MS Project)",
   "full": "",
   "match": [
    "manually scheduled",
    "manual scheduling"
   ],
   "short": "A task that MS Project does not move when its predecessor changes. New tasks start this way by default.",
   "more": "A new link places it once; later changes to its predecessor do not move it. Set Task Mode to Auto Schedule on the Task tab, and the links, durations and calendars drive the dates.",
   "ex": "You lengthen Build the API from 10 to 13 days and Connect the screens does not move: it is still manually scheduled.",
   "vs": "An auto scheduled task is placed by its links, its duration, the calendar and any constraint.",
   "test": "If a task does not move when its predecessor slips, check Task Mode first.",
   "see": [
    "critical-path",
    "summary-task"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:manually-scheduled"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "id": "summary-task",
   "term": "Summary task (MS Project)",
   "full": "",
   "match": [
    "summary task"
   ],
   "short": "A row that groups the tasks indented under it. Its start, finish and duration come from those subtasks.",
   "more": "You do not type its dates; change the subtasks instead. Link the work tasks under it rather than the summary row, so each link stands for one real dependency (common scheduling advice).",
   "ex": "Web team (summary task) runs from day 0 to day 22, because its last subtask, Test end to end, finishes on day 22.",
   "vs": "Smartsheet calls the same idea a parent row; in Jira, an epic groups the work items under it.",
   "test": "Asked how you structure a plan: summary tasks for phases or teams, linked work tasks under them, and milestones at the gates.",
   "see": [
    "wbs",
    "milestone",
    "manually-scheduled"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:summary-task"
   ]
  },
  {
   "topic": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "asana-ai-studio",
   "term": "Asana AI Studio",
   "full": "",
   "match": [
    "Asana AI Studio"
   ],
   "short": "Asana's no-code builder for AI steps in a workflow: on a trigger, such as a form submission, an AI step follows plain-language instructions.",
   "more": "It can sort and route requests, check that they are complete and flag likely duplicates. An admin turns it on, and it spends monthly credits by plan. AI Teammates are Asana's separate, ready-made AI agents for larger work.",
   "ex": "A new request arrives; an AI step reads the description, suggests a request type, and marks Needs review when the deadline is missing.",
   "vs": "A plain automation (a rule, before 2026-09-21) does exactly what it is told every time. Use AI only for steps that need reading free text.",
   "test": "Say where a person reviews the AI's output, and what you measure before and after.",
   "see": [
    "triage"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:asana-ai-studio"
   ]
  },
  {
   "topic": "intake",
   "topics": [
    "intake"
   ],
   "roles": [
    "pm",
    "analyst"
   ],
   "imp": {
    "pm": "more",
    "analyst": "more"
   },
   "id": "rice",
   "term": "RICE score",
   "full": "reach, impact, confidence, effort",
   "match": [
    "RICE score",
    "RICE scoring",
    "RICE"
   ],
   "short": "A score for comparing ideas: reach times impact times confidence, divided by effort.",
   "more": "Intercom published it in 2018. Reach is people or events per period, impact runs from 3 (massive) to 0.25 (minimal), confidence is 100%, 80% or 50%, and effort is person-months.",
   "ex": "Reach 1,200 users a quarter, impact 1, confidence 100%, effort 2 person-months: 1,200 x 1 x 1 / 2 = 600.",
   "vs": "WSJF divides cost of delay by job size, so a deadline raises its score. RICE has no term for timing.",
   "test": "Say that the score starts the discussion: deadlines, dependencies and must-do work can go first, with the reason written down.",
   "see": [
    "wsjf",
    "moscow"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:rice"
   ]
  },
  {
   "topic": "intake",
   "topics": [
    "intake"
   ],
   "roles": [
    "pm",
    "analyst"
   ],
   "imp": {
    "pm": "more",
    "analyst": "more"
   },
   "id": "wsjf",
   "term": "WSJF",
   "full": "Weighted Shortest Job First",
   "match": [
    "WSJF",
    "Weighted Shortest Job First"
   ],
   "short": "A way to order work by cost of delay divided by job size, so small urgent jobs go first.",
   "more": "In SAFe, cost of delay adds up three relative scores: user and business value, time criticality, and risk reduction or opportunity enablement. Others use money lost per week of waiting, divided by weeks of work, which is called CD3.",
   "ex": "Two requests each lose about 6,000 dollars a week while they wait. One takes 1 week and the other 3, so WSJF puts the 1-week job first: it stops a loss sooner.",
   "vs": "RICE weighs how many people gain per month of effort and ignores timing. MoSCoW sorts the scope of one release and gives no order inside a group.",
   "test": "Ask what happens if the work waits two weeks; the answer is its cost of delay.",
   "see": [
    "rice",
    "moscow"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:wsjf"
   ]
  },
  {
   "topic": "intake",
   "topics": [
    "intake"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "less"
   },
   "id": "service-level-expectation",
   "term": "Service level expectation (SLE)",
   "full": "",
   "match": [
    "service level expectation"
   ],
   "short": "The Kanban Guide's forecast of how long an item should take from start to finish, given with a probability.",
   "more": "It comes from the team's past cycle times and is shown with the team's definition of its workflow. It is a forecast for planning, not a contract.",
   "ex": "In past data, 85% of data requests finished within 8 working days of the start, so the team's SLE is 8 days at 85%.",
   "vs": "An SLA is a promise in a contract, often with penalties. A first-answer target covers only the wait for a reply, not the work.",
   "test": "Quote it with its probability, and say which clock it uses: from start to finish, not from the request.",
   "see": [
    "cycle-time",
    "service-level-agreement"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:service-level-expectation"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "record-type",
   "term": "Record type (Salesforce)",
   "match": [
    "record type",
    "record types"
   ],
   "short": "A variant of one Salesforce object with its own stages, picklist values and page layout.",
   "more": "Each opportunity record type can have its own sales process, the list of stages it may use, so new business and renewals share one object but follow different steps.",
   "ex": "Opportunity record types New Business and Renewal, each with its own stages.",
   "vs": "Not a DNS record type such as A or CNAME: this is how Salesforce splits one object into variants.",
   "test": "Say record types when two teams sell differently but must report together.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:record-type"
   ],
   "local": true
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "report-type",
   "local": true,
   "term": "Report type",
   "match": [
    "report type",
    "report types",
    "custom report type",
    "custom report types"
   ],
   "short": "In Salesforce, the template that sets which objects and fields a report can use.",
   "more": "A custom report type has a primary object plus related objects, and says whether parent records without related records stay in ('with or without').",
   "ex": "Accounts with or without Opportunities lists the accounts that have no deals too.",
   "vs": "A report format (tabular, summary, matrix) sets the layout; the report type sets the data.",
   "test": "If records are missing from a report, check its report type first.",
   "see": [
    "dynamic-dashboard"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:report-type"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "permission-set",
   "local": true,
   "term": "Permission set",
   "match": [
    "permission set",
    "permission sets",
    "permission set group",
    "permission set groups"
   ],
   "short": "A bundle of Salesforce permissions added to users on top of their profile.",
   "more": "Permission set groups bundle several sets by job. Salesforce recommends minimal profiles with access from permission sets and groups; it has cancelled its planned end of permissions on profiles.",
   "ex": "A Finance permission set gives read access to Opportunity and its Margin field.",
   "vs": "A profile: every user has exactly one, while permission sets add to it and a user can have many.",
   "test": "Grant access with permission sets, and keep profiles minimal.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:permission-set"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "salesforce-flow",
   "term": "Salesforce Flow",
   "match": [
    "Salesforce Flow",
    "Flow Builder",
    "record-triggered flow",
    "record-triggered flows",
    "schedule-triggered flow",
    "schedule-triggered flows",
    "screen flow",
    "screen flows"
   ],
   "short": "Salesforce's point-and-click automation tool, which replaced Workflow Rules and Process Builder.",
   "more": "A record-triggered flow runs when records of its object are created, edited or deleted; a schedule-triggered flow runs at a time and frequency you set; a screen flow guides a user through screens. Salesforce ended support for Workflow Rules and Process Builder on 2025-12-31.",
   "ex": "A nightly schedule-triggered flow creates renewal opportunities 120 days before contracts end.",
   "vs": "Apex: code, for logic a flow cannot handle or for very busy objects.",
   "test": "In December 2026, say Flow for new automation, never Process Builder.",
   "see": [
    "validation-rule"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:salesforce-flow"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "sf-change-set",
   "term": "Change set (Salesforce)",
   "match": [
    "change set",
    "change sets",
    "outbound change set",
    "outbound change sets",
    "inbound change set",
    "inbound change sets"
   ],
   "short": "Salesforce's built-in way to move setup changes from a sandbox to its production org.",
   "more": "You add components to an outbound change set in a sandbox and upload it, then validate and deploy it as an inbound change set in production. Flows arrive switched off, so activate the right version.",
   "ex": "A new validation rule and a flow move together in one change set.",
   "vs": "Not an AWS CloudFormation change set, which previews changes to a stack.",
   "test": "A deployment connection comes first, and flows deploy inactive.",
   "see": [
    "sandbox"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:sf-change-set"
   ],
   "local": true
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "custom-object",
   "term": "Custom object",
   "match": [
    "custom object",
    "custom objects"
   ],
   "short": "A table added to Salesforce for something the business tracks that no standard object covers.",
   "more": "Its API name ends in `__c`, like custom fields. Use one for things with their own records and life, such as contract vehicles; for a few facts about an existing record, add fields instead.",
   "ex": "A Contract Vehicle object, linked to many opportunities.",
   "vs": "A standard object such as Account or Opportunity, which forecasting, reports and integrations already expect.",
   "test": "Prefer standard objects; add a custom one only when nothing fits.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:custom-object"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "deal-pipeline",
   "term": "Deal pipeline (HubSpot)",
   "match": [
    "deal pipeline",
    "deal pipelines"
   ],
   "short": "An ordered set of stages for one kind of HubSpot deal, shown as a board.",
   "more": "Each stage has a probability that HubSpot uses for the weighted amount. Teams usually keep one pipeline per sales motion, such as new business and renewals.",
   "ex": "A placement pipeline: relief match, interest from one side, interest from both sides, closed placement.",
   "vs": "A Salesforce sales process: the list of stages that one record type may use.",
   "test": "One pipeline per motion, with stages that describe the buyer's progress.",
   "see": [
    "conditional-stage-property"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:deal-pipeline"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "conditional-stage-property",
   "term": "Conditional stage property",
   "match": [
    "conditional stage property",
    "conditional stage properties"
   ],
   "short": "A HubSpot property shown, and optionally required, when a user puts a deal or other record into a pipeline stage.",
   "more": "It acts when a person creates or moves the record by hand and, since API version 2026-09, on API writes. Check workflows, imports and older integrations yourself. Read-only properties cannot be stage properties.",
   "ex": "A fee and a start date are required to enter Interest from both sides.",
   "vs": "A Salesforce validation rule, which checks every save from every source.",
   "test": "Name the gap: it stops people and current API writes, not workflows.",
   "see": [
    "validation-rule",
    "required-field",
    "deal-pipeline"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:conditional-stage-property"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "association-label",
   "term": "Association label",
   "match": [
    "association label",
    "association labels"
   ],
   "short": "A HubSpot name for the role of a link between two records.",
   "more": "One deal can link to several companies and contacts, each link labeled (up to 50 labels per object pair), and segments, workflows and custom reports can filter on the labels.",
   "ex": "A placement deal linked to a company labeled Hospital and a contact labeled Relief vet.",
   "vs": "A property holds a value on one record; a label describes the link between two.",
   "test": "Use labels to link one deal to both sides instead of making two deals.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:association-label"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "hubspot-segment",
   "term": "Segment (HubSpot)",
   "match": [
    "active segment",
    "active segments",
    "static segment",
    "static segments"
   ],
   "short": "HubSpot's name, since 2025, for what it used to call a list: a group of records chosen by filters.",
   "more": "An active segment updates itself as records meet or stop meeting its filters; a static segment keeps its members until someone changes them. Contact segments can receive marketing email and enroll in workflows.",
   "ex": "Active: employees of a client who have not enrolled. Static: the holdout group of one campaign.",
   "vs": "A Salesforce list view, which filters records; a user can send a list email from it by hand.",
   "test": "Use a static segment for test and holdout groups, so they do not shift.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:hubspot-segment"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "open-rate",
   "term": "Open rate",
   "match": [
    "open rate",
    "open rates"
   ],
   "short": "The share of delivered emails that were opened; HubSpot counts an open when images load or a link is clicked.",
   "more": "Since Apple's Mail Privacy Protection (2021), many opens are machines loading images, so an unfiltered open rate overstates reading. HubSpot says it filters these out by default.",
   "ex": "4,410 opens out of 9,800 delivered emails is a 45% open rate.",
   "vs": "Click rate: clicks out of delivered emails, a more reliable sign of interest.",
   "test": "Never judge a campaign by its open rate alone.",
   "see": [
    "mail-privacy-protection",
    "click-to-open-rate"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:open-rate"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "click-to-open-rate",
   "term": "Click-to-open rate",
   "full": "CTOR; HubSpot calls it the click-through rate",
   "match": [
    "click-to-open rate",
    "CTOR"
   ],
   "short": "Clicks out of opens: how many people who opened an email went on to click.",
   "more": "HubSpot calls this the click-through rate, and defines its click rate as clicks out of delivered emails. Because its base is opens, it inherits their errors.",
   "ex": "490 clicks out of 4,410 opens is 11.1%.",
   "vs": "Click rate: clicks out of delivered emails.",
   "test": "Say which base you used, delivered or opens.",
   "see": [
    "open-rate"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:click-to-open-rate"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "hard-bounce",
   "term": "Hard bounce",
   "match": [
    "hard bounce",
    "hard bounces",
    "soft bounce",
    "soft bounces"
   ],
   "short": "An email that could not be delivered, usually for a permanent reason such as an address that does not exist.",
   "more": "HubSpot stops marketing email to a contact after a hard bounce, to protect the sender's reputation. A soft bounce is a temporary problem; HubSpot retries for up to 72 hours first, and the contact stays eligible.",
   "ex": "A typo in the name, such as jnoes@ for jones@, usually gives an unknown user hard bounce.",
   "vs": "Soft bounce: temporary, and the contact still gets future emails.",
   "test": "Many bounces mean a list problem: fix the source of the bad addresses.",
   "see": [
    "bounce-email"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:hard-bounce"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "mail-privacy-protection",
   "term": "Mail Privacy Protection",
   "full": "Apple Mail Privacy Protection",
   "match": [
    "Mail Privacy Protection",
    "Apple Mail Privacy Protection"
   ],
   "short": "An Apple Mail setting, announced in June 2021, that hides from senders whether an email was opened and the reader's IP address.",
   "more": "Apple says it stops senders from using invisible pixels to collect information. It does not cover links, so clicks still count, but opens from Apple Mail users no longer show real reading.",
   "ex": "With bot filtering off, an open rate jumps after a list gains many iPhone users, while clicks stay flat.",
   "vs": "Bot filtering: HubSpot's removal of suspected machine opens and clicks. It is on by default and counts Mail Privacy Protection as bot activity.",
   "test": "Opens are unreliable since 2021; use clicks and outcomes.",
   "see": [
    "open-rate"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:mail-privacy-protection"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "renewal-opportunity",
   "term": "Renewal opportunity",
   "match": [
    "renewal opportunity",
    "renewal opportunities"
   ],
   "short": "An opportunity, created before a contract ends, to keep that customer.",
   "more": "It is marked by a Renewal type or record type, has its own stages, is created on a schedule a set number of days before the end date, and links to the contract it renews, so it shows in pipeline reviews and the forecast.",
   "ex": "A $40,000 renewal created 120 days before its contract ends on 2027-02-28.",
   "vs": "An expansion opportunity: new revenue from an existing customer, on top of the renewal.",
   "test": "Report the contracts ending soon that have no renewal opportunity.",
   "see": [
    "forecast-category"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:renewal-opportunity"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "id": "gong",
   "term": "Gong",
   "match": [
    "Gong"
   ],
   "short": "A Revenue AI platform that records and transcribes sales calls and links them to CRM deals.",
   "more": "It matches calls to CRM contacts by email address or phone number, then to accounts by website domain, then to deals open around the call date. Its API allows 3 requests per second and 10,000 per 24 hours by default.",
   "ex": "A weekly report flags Commit deals with no call with the buyer in 14 days.",
   "vs": "A dialer or a meeting tool makes or hosts calls; Gong records and analyzes them.",
   "test": "Check how calls were matched to deals before trusting per-deal numbers.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:gong"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "deltek-vantagepoint",
   "term": "Deltek Vantagepoint",
   "match": [
    "Deltek Vantagepoint",
    "Vantagepoint"
   ],
   "short": "Deltek's ERP for architecture, engineering and consulting firms, with CRM and pipeline features.",
   "more": "It joins clients and pursuits to projects, staffing and billing. Deltek's ERP for government contractors is Costpoint.",
   "ex": "An engineering firm tracks a pursuit in Vantagepoint and turns the win into a project.",
   "vs": "Costpoint: Deltek's ERP for government contracting, aerospace and defense.",
   "test": "Know what it is; the CRM ideas are the same as in Salesforce.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:deltek-vantagepoint"
   ]
  },
  {
   "topic": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "winit",
   "term": "WinIT",
   "match": [
    "WinIT",
    "WinIt"
   ],
   "short": "A CRM name at government contractors; TechnoMile sells a Salesforce-based CRM called WinIt for small contractors.",
   "more": "TechnoMile describes WinIt as a GovCon CRM made for small businesses, with opportunity and market intelligence. A large contractor's WinIT may be that product, TechnoMile's Growth CRM, or its own system, so ask.",
   "ex": "Leidos names a Sector WinIT CRM in its growth operations posting.",
   "vs": "GovWin IQ: Deltek's market data on government opportunities, not a CRM.",
   "test": "Speak to the data model (gates, PWin, vehicles), not the screens.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:winit"
   ]
  },
  {
   "topic": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "battle-card",
   "term": "Battle card",
   "full": "competitive battle card",
   "match": [
    "battle card",
    "battle cards",
    "battlecard",
    "battlecards"
   ],
   "short": "A one-screen guide to one competitor: what the rival claims, how to answer, and what proof to show.",
   "more": "Klue, which sells software for them, lists card types such as why we win, why we lose, trap-setting questions and pricing. It advises writing each point as fact, impact and what to do.",
   "ex": "\"They say they're 30% cheaper. Their price leaves out setup and training; ask the buyer to compare total cost for year 1.\"",
   "vs": "A sales script says what to say, in order. A battle card is a reference a seller checks when a competitor comes up.",
   "test": "Name its parts (their claim, our answer, traps to set, proof points, when we lose) and how you would measure it: views first, then win rate against that competitor.",
   "see": [
    "trap-setting-question",
    "proof-point",
    "fud"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:battle-card"
   ]
  },
  {
   "topic": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "support": "less"
   },
   "id": "kirkpatrick-model",
   "term": "Kirkpatrick Model",
   "full": "Kirkpatrick's four levels of training evaluation",
   "match": [
    "Kirkpatrick Model",
    "Kirkpatrick's four levels",
    "Kirkpatrick levels",
    "Kirkpatrick Level"
   ],
   "short": "A four-level way to judge training: reaction, learning, behavior and results.",
   "more": "Kirkpatrick Partners says to plan from Level 4, the business result, and work back. The levels are linked but not a straight line, so a good reaction does not guarantee results.",
   "ex": "Level 3 for a payment portal training: the share of trained staff who set up a customer payment plan in the 30 days after.",
   "vs": "A completion rate counts who finished the course. The Kirkpatrick levels ask what changed afterward.",
   "test": "Say the four levels in order with one number for each, and say that you plan from Level 4.",
   "see": [
    "time-to-first-value",
    "use-case-adoption"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:kirkpatrick-model"
   ]
  },
  {
   "topic": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "learning-objective",
   "term": "Learning objective",
   "match": [
    "learning objective",
    "learning objectives"
   ],
   "short": "A task the learner must be able to do after the training, written so that someone can check it.",
   "more": "A good one names the task, the condition and the standard. Words such as \"understand\" or \"know\" can't be checked, so they can't be measured.",
   "ex": "\"Given an open invoice, schedule a payment for its due date in under 2 minutes.\"",
   "vs": "A learning objective is what one learner can do. A business goal is what the customer's numbers should show.",
   "test": "Turn \"understand the dashboard\" into a task with a condition and a standard.",
   "see": [
    "kirkpatrick-model"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:learning-objective"
   ]
  },
  {
   "topic": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "train-the-trainer",
   "term": "Train the trainer",
   "match": [
    "train the trainer",
    "train-the-trainer",
    "train the trainers"
   ],
   "short": "Teaching a few of the customer's own people to train everyone else, so that training goes on after you leave.",
   "more": "It suits large groups and staff who change often. You give the trainers the materials, watch them run one session, and check their crews' usage afterward.",
   "ex": "A venue gets new event crews each week, so you train its 8 shift leads, and they train each crew with 5-minute modules.",
   "vs": "A champion promotes the product and helps peers informally. A trainer runs the sessions.",
   "test": "Say whom you would pick (people who stay and are respected) and how you would check the quality of their sessions.",
   "see": [
    "champion"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:train-the-trainer"
   ]
  },
  {
   "topic": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "lms",
   "term": "LMS",
   "full": "learning management system",
   "match": [
    "LMS",
    "learning management system",
    "learning management systems"
   ],
   "short": "A site that hosts courses, assigns them to people, and records who finished and passed.",
   "more": "Customers and enablement teams use one to give each role its own path of modules and to report completion. OVHcloud's posting names an LMS among the tools to choose.",
   "ex": "A new support hire gets 6 modules in the LMS; the manager sees 4 done and 1 failed check.",
   "vs": "A knowledge base holds articles anyone can search. An LMS tracks who took which course and how they did.",
   "test": "Say what you would track in it (completion and check scores) and why that is not yet adoption.",
   "see": [
    "kirkpatrick-model"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:lms"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "book-of-business",
   "term": "Book of business",
   "match": [
    "book of business",
    "books of business",
    "book of accounts"
   ],
   "short": "The set of customer accounts one person owns, with their contract values and renewal dates.",
   "more": "A CSM or account manager who owns a book is often measured on its renewals or its net retention. Its size is given as a number of accounts and their total ARR.",
   "ex": "\"A book of 40 accounts worth $3.2 million in ARR, with 9 renewing next quarter.\"",
   "vs": "A territory is the set of prospects a seller may sell to. A book is the customers you already have.",
   "test": "Say how you would sort a new book (renewal date, revenue, health) and which accounts you would meet first.",
   "see": [
    "arr",
    "nrr",
    "territory",
    "health-score"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:book-of-business"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "multi-threading",
   "term": "Multi-threading (accounts)",
   "full": "multi-threaded relationships",
   "match": [
    "multi-threaded relationships",
    "multi-threaded relationship",
    "multi-threading an account",
    "multithreading an account",
    "multi-threaded account",
    "multithreaded account"
   ],
   "short": "Having working relationships with several people at a customer, so that the account doesn't depend on one person.",
   "more": "A typical map covers the champion, the economic buyer, daily users and procurement. Penn Foster's posting scores the depth of multi-threaded relationships.",
   "ex": "Before a renewal you know the operations director (champion), the CFO (signs), two team leads (users) and the buyer in procurement.",
   "vs": "Not the programming term: multithreading in code means running several threads of work at once.",
   "test": "Name the four roles you would map, and what you would do the week a champion leaves.",
   "see": [
    "champion",
    "economic-buyer",
    "executive-sponsor"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:multi-threading"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "whitespace-analysis",
   "term": "Whitespace analysis",
   "match": [
    "whitespace analysis",
    "white space analysis",
    "whitespace table",
    "whitespace map"
   ],
   "short": "A table of your accounts against the products or programs you sell; each empty cell is something a client could buy and doesn't.",
   "more": "You size each gap in dollars, usually client size times list price for a year, then qualify the biggest before anyone counts them. No standard defines the method.",
   "ex": "A client with 5,000 employees lacks three programs that together list at $8 per employee per month: 5,000 x 8 x 12 = $480,000 a year.",
   "vs": "Whitespace is potential at list price. Pipeline is qualified interest with a person and a date.",
   "test": "Build the table, price the gaps, and say why the total is not a forecast.",
   "see": [
    "expansion-mrr",
    "csql"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:whitespace-analysis"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "csql",
   "term": "CSQL",
   "full": "customer success qualified lead",
   "match": [
    "CSQL",
    "CSQLs",
    "customer success qualified lead",
    "customer success qualified leads"
   ],
   "short": "A chance to sell more that customer success found in an existing account and passed to sales.",
   "more": "Gainsight, a customer success software vendor, uses the term and makes a sales counterpart the lead owner. Agree with sales beforehand how such leads are routed and when they become opportunities.",
   "ex": "On a call, a client says it is adding 1,200 employees in two new states; you log a CSQL for the parenting program and introduce the account executive.",
   "vs": "A marketing qualified lead comes from campaigns and website visits. A CSQL comes from someone who already works with the customer.",
   "test": "Say what you would ask before you hand it over (need, who decides, budget, timing) and who owns it afterward.",
   "see": [
    "lead-conversion",
    "account-executive",
    "bant"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:csql"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "mls",
   "term": "MLS",
   "full": "multiple listing service",
   "match": [
    "MLS",
    "MLSs",
    "multiple listing service",
    "multiple listing services"
   ],
   "short": "A shared database in which the real estate brokers of an area share their listings, under common rules.",
   "more": "NAR says there are hundreds in the US. Many are committees of REALTOR associations or companies owned by them, so a board often approves what they buy.",
   "ex": "Lone Wolf's CSM for MLS and association customers works with their staff, executives and boards.",
   "vs": "An MLS is run by and for brokers. A public listing site shows the listings that MLSs send out to it.",
   "test": "Say why an MLS renewal can need board approval, and what that does to your timeline.",
   "see": [
    "request-for-proposal"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:mls"
   ]
  },
  {
   "topic": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "mutual-action-plan",
   "term": "Mutual action plan",
   "full": "mutual action plan (MAP)",
   "match": [
    "mutual action plan",
    "mutual action plans",
    "mutual close plan"
   ],
   "short": "A shared list of the steps to a decision, such as a renewal signature, each with an owner on both sides and a date.",
   "more": "You build it with the customer, backward from their date, and both sides review it. UserGems' CSM posting names it; sales software vendors describe it, and no standard defines it.",
   "ex": "Renewal on June 30: usage review May 4 (CSM and champion), security review May 18 (customer IT), quote May 25 (account executive), signature June 22 (CFO).",
   "vs": "A success plan covers the customer's goals over the year. A mutual action plan covers the steps to one decision.",
   "test": "Write one with four steps, owners on both sides and dates, working back from the signature date.",
   "see": [
    "success-plan",
    "paper-process"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:mutual-action-plan"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "copybook",
   "term": "Copybook (COBOL)",
   "full": "COBOL copybook",
   "match": [
    "copybook",
    "COBOL copybook"
   ],
   "short": "The COBOL text that describes the layout of one record: each field's name, position, length and type.",
   "more": "A mainframe file has no commas or header row, so the copybook is the only way to cut each record into fields. Many programs share one copybook, so it is also the best documentation of the file.",
   "ex": "`05 PAID-AMT PIC S9(5)V99 COMP-3.` says the field holds 7 signed digits, 2 after an implied decimal point, packed into 4 bytes.",
   "vs": "A field map says where each field goes in the new system; the copybook says where each field sits in the old file.",
   "test": "Ask for the copybook, the record length and the code page before you read any mainframe file.",
   "see": [
    "field-map"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:copybook"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "ebcdic",
   "term": "EBCDIC",
   "full": "Extended Binary Coded Decimal Interchange Code",
   "match": [
    "EBCDIC"
   ],
   "short": "IBM's character code for mainframes, different from ASCII: the letter A is byte C1, the digit 0 is F0 and a space is 40.",
   "more": "It comes in code pages, versions for different languages: 037 for the US and Canada, 500 international, 1140 with the euro sign, 1047 for z/OS UNIX. Decode only text fields with it, never packed or binary numbers.",
   "ex": "In Python, `b'\\xc1\\xc2'.decode('cp037')` gives `AB`.",
   "vs": "ASCII puts A at 41 and a space at 20, so an EBCDIC file read as ASCII shows almost no readable text.",
   "test": "Ask which code page, and move the file in binary so that the conversion happens field by field in your code.",
   "see": [
    "copybook"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:ebcdic"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "packed-decimal",
   "term": "Packed decimal (COMP-3)",
   "full": "",
   "match": [
    "packed decimal",
    "COMP-3",
    "PACKED-DECIMAL"
   ],
   "short": "A number stored two digits per byte, with the sign in the last half byte: C for plus, D for minus, F for unsigned.",
   "more": "COBOL declares it with `COMP-3` or `PACKED-DECIMAL`. A field of 7 digits takes 4 bytes and one of 4 digits takes 3: half the digits, rounded down, plus 1. An implied decimal point (the V in the PIC clause) takes no space.",
   "ex": "+1234 in `PIC S9999 COMP-3` is the 3 bytes `01 23 4C`; -1234 is `01 23 4D`.",
   "vs": "Zoned decimal (DISPLAY) stores one digit per byte, F0 to F9, with the sign in the last byte; binary (COMP) stores a plain binary integer.",
   "test": "Never convert packed fields as text. Split each byte into two digits, read the sign, then apply the implied decimals.",
   "see": [
    "copybook",
    "ebcdic"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:packed-decimal"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "patient-matching",
   "term": "Patient matching",
   "full": "",
   "match": [
    "patient matching",
    "deterministic matching",
    "probabilistic matching"
   ],
   "short": "Deciding whether two records describe the same person, by exact rules or by a score over name, date of birth, sex, address, phone and identifiers.",
   "more": "Deterministic matching links records that agree exactly on chosen fields; probabilistic matching adds a weight for each agreeing field and compares the total with thresholds. Pairs between the thresholds go to a person.",
   "ex": "Two records agree on last name, date of birth, address and phone but not on first name: possibly twins, so the pair goes to review instead of being merged.",
   "vs": "A false positive links two different people (a patient overlay); a false negative leaves one person as two records (a duplicate).",
   "test": "Say how you set the thresholds, who reviews the middle, and what happens to the records an import skips.",
   "see": [
    "golden-record"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:patient-matching"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "empi",
   "term": "EMPI",
   "full": "enterprise master patient index",
   "match": [
    "EMPI",
    "enterprise master patient index",
    "master patient index"
   ],
   "short": "The system that keeps one identity for each patient and links the record numbers that each hospital or clinic system gives that patient.",
   "more": "It runs patient matching when a new record arrives and keeps the possible matches for people to review. HL7 FHIR offers a Patient `$match` operation for asking such a service for candidates, each with a score from 0 to 1.",
   "ex": "A patient is MRN 448812 at the clinic and 99-1734 at the hospital; the EMPI links both numbers to one person.",
   "vs": "An MRN (medical record number) is one system's number for a patient; the EMPI links many MRNs to one person.",
   "test": "In a migration, find out whether an EMPI or the target's own import decides merges, before the load.",
   "see": [
    "patient-matching"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:empi"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "patient-overlay",
   "term": "Overlay (patient record)",
   "full": "",
   "match": [
    "patient overlay",
    "record overlay"
   ],
   "short": "One person's information written into another, different person's record, because the two were wrongly matched.",
   "more": "The Sequoia Project's glossary gives the example of John Smith's record being updated with the details of Jane Jones. Fixing it means finding every field and document that went to the wrong chart.",
   "ex": "Twins with the same birthday, surname and address are merged, so one child's allergy list now shows in the other's chart.",
   "vs": "A duplicate is the opposite error: one person split across two records. Both harm care, and an overlay also shows one patient's data to the wrong family.",
   "test": "Name the cause: a false positive in patient matching produces an overlay.",
   "see": [
    "patient-matching"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:patient-overlay"
   ]
  },
  {
   "topic": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more"
   },
   "id": "data-profiling",
   "term": "Data profiling",
   "full": "",
   "match": [
    "data profiling"
   ],
   "short": "Measuring what each column really holds before you map or load it: counts, empty values, distinct values, ranges and odd formats.",
   "more": "Run it on a staging copy of the old data. Every surprise becomes a rule in the field map or a question for the client.",
   "ex": "A `status` column documented as A, C or X also holds P in 3% of rows and blanks in 1%: two questions for the client before the load.",
   "vs": "Data quality tests run on every load and stop it when they fail; profiling is a one-time study that tells you which tests to write.",
   "test": "Measure the old data before you trust any document about it.",
   "see": [
    "field-map"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:data-profiling"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "more"
   },
   "id": "tracking-plan",
   "term": "Tracking plan",
   "match": [
    "tracking plan",
    "tracking specification",
    "tracking spec"
   ],
   "short": "The written spec for analytics events: each event's name, its properties and their types, why it exists, and who owns it.",
   "more": "It is the contract between the people who ask the questions and the engineers who write the tracking code. Tools such as Segment Protocols and Amplitude Data store it and check incoming events against it.",
   "ex": "Account Created: user_id (string, required), method (email or google, required), plan (free or pro, required); sent from the server; feeds the sign-up count.",
   "vs": "A data contract covers a table or a stream between data teams; a tracking plan covers the events an app or site sends.",
   "test": "Name the owner, the version and the metric each event feeds, and test every event before launch.",
   "see": [
    "dbt-contract",
    "metric-definition"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:tracking-plan"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "less",
    "bi-ae": "less"
   },
   "id": "tag-manager",
   "term": "Tag manager",
   "match": [
    "tag manager",
    "Google Tag Manager",
    "tag management system"
   ],
   "short": "A tool that loads analytics and ad tags on a site from one place, so tags can change without a code release.",
   "more": "Google Tag Manager reads the facts a page pushes into its data layer (`window.dataLayer`) and fires tags when a trigger matches. Its preview mode also turns on GA4's DebugView.",
   "ex": "The page runs `dataLayer.push({'event': 'sign_up', 'method': 'google'})`, and a trigger on sign_up sends the GA4 event.",
   "vs": "An SDK is code developers ship in the site or app; a tag manager lets analysts change tags on the site without a release.",
   "test": "Data layer names are case sensitive: keep one spelling per variable, and declare the data layer before the container code.",
   "see": [
    "cookie"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:tag-manager"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "more"
   },
   "id": "server-side-tracking",
   "term": "Server-side tracking",
   "match": [
    "server-side tracking",
    "client-side tracking",
    "server-side events"
   ],
   "short": "Sending analytics events from your own server, not from the user's browser or app.",
   "more": "It is complete for what the server knows, such as a paid order or a saved account, and no blocker or closed tab can stop it. It cannot see what the user looked at, so most plans mix both kinds.",
   "ex": "Account Created goes from the server once the database row exists; Signup Form Viewed goes from the browser.",
   "vs": "Client-side tracking sees clicks and screens, but it loses events to denied consent, blockers and closed pages.",
   "test": "Send each event from one place only, or give both copies one event id so the pipeline can drop one.",
   "see": [
    "pipe-idempotency"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:server-side-tracking"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "less"
   },
   "id": "debugview",
   "term": "DebugView (GA4)",
   "match": [
    "DebugView"
   ],
   "short": "GA4's live view of the events coming from devices in debug mode.",
   "more": "Turn on debug mode with Tag Assistant, Tag Manager preview or the debug_mode parameter, then pick the device. It hides events sent without analytics consent, and GA4 advises filtering developer traffic out of reports.",
   "ex": "Sign up once on a test phone and watch sign_up arrive with method set to google.",
   "vs": "A proxy such as Charles shows the raw call the app sent; DebugView shows what GA4 received.",
   "test": "Setting debug_mode to false does not turn debug mode off: remove the parameter.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:debugview"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "less",
    "bi-ae": "less"
   },
   "id": "segment-protocols",
   "term": "Segment Protocols",
   "match": [
    "Segment Protocols"
   ],
   "short": "Segment's add-on that stores the tracking plan, flags events that break it, and can block them.",
   "more": "It works in four steps: agree on a plan, validate incoming calls (violations), enforce it by blocking unplanned events or properties, and fix data with transformations. It is a paid add-on for the Business tier.",
   "ex": "The plan has Subscription Cancelled, so a call named subscription_cancelled is flagged as unplanned and, if blocking is on, dropped.",
   "vs": "A schema check in the warehouse catches bad events after they land; Protocols can block them earlier, but device-mode tools still get events with invalid properties.",
   "test": "Blocked events that are not forwarded to a quarantine source are discarded for good, so forward them while you tune the plan.",
   "see": [
    "pipe-schema-evolution"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:segment-protocols"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "id": "evar",
   "term": "eVar (Adobe Analytics)",
   "match": [
    "eVar"
   ],
   "short": "An Adobe Analytics custom dimension that keeps its value and credits it to later success events.",
   "more": "By default an eVar keeps the last value it was given until the visit ends. A prop, the other kind of custom dimension, counts only the hit it arrived on. There are up to 250 eVars and 75 props.",
   "ex": "eVar1 holds the internal search term, and an order later in the visit is credited to that term.",
   "vs": "A success event is the metric (an order, a sign-up); an eVar is the dimension it is credited to.",
   "test": "Adobe's upgrade guide calls props and eVars a legacy concept for Customer Journey Analytics, so expect both names in interviews.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:evar"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "less",
    "bi-ae": "less"
   },
   "id": "ga4-key-event",
   "term": "Key event (GA4)",
   "match": [
    "GA4 key event"
   ],
   "short": "A GA4 event marked as important to the business, called a conversion in GA4 until 2024.",
   "more": "'Conversion' now means a Google Ads conversion action, often built from a key event and used for bidding. GA4's attribution reports credit key events to channels.",
   "ex": "Marking sign_up as a key event makes GA4 credit sign-ups to channels in its attribution reports.",
   "vs": "GA4's standard reports show key events; a conversion is shared by Google Ads and GA4's Advertising section, and steers bidding.",
   "test": "Older dashboards still say conversions, so check which one a number means.",
   "see": [
    "attribution-model"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:ga4-key-event"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "less"
   },
   "id": "anonymous-id",
   "term": "Anonymous ID",
   "match": [
    "anonymous id",
    "anonymousId",
    "anonymous_id"
   ],
   "short": "An id set on the device for a visitor who has not signed in, so their events can be tied together.",
   "more": "Segment's web and mobile libraries create one automatically. After sign-in, events carry the user id from your database; keep the anonymous id too, so the visits before sign-in can be joined to the person.",
   "ex": "A visitor reads 3 pages as anonymous id a7f3, signs up, and becomes user u1029; joining the two ids credits the sign-up to the first visit.",
   "vs": "A user id comes from your database and never changes; an anonymous id lives on one device and is gone when its storage is cleared.",
   "test": "Segment recommends a database id as the user id, not an email address, because database ids never change.",
   "see": [
    "cookie",
    "sessionization"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:anonymous-id"
   ]
  },
  {
   "topic": "events",
   "topics": [
    "events"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "less",
    "bi-ae": "less"
   },
   "id": "consent-mode",
   "term": "Consent mode (Google)",
   "match": [
    "consent mode",
    "Consent Mode v2"
   ],
   "short": "Google's way for a site to pass the user's consent choices on to its tags.",
   "more": "It has 4 signals: ad_storage, analytics_storage, ad_user_data and ad_personalization. In basic mode tags wait for consent; in advanced mode they send cookieless pings while consent is denied, which Google uses for modeling.",
   "ex": "A visitor in France says no to analytics cookies, so analytics_storage is denied and no analytics cookie is set.",
   "vs": "A consent banner collects the choice; consent mode passes it on to Google's tags.",
   "test": "Since early March 2024, Google's ads features need consent signals for users in the EEA. Consent mode v2 added ad_user_data and ad_personalization.",
   "see": [
    "cookie",
    "third-party-cookie"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:consent-mode"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "attribution-model",
   "term": "Attribution model",
   "match": [
    "attribution model",
    "multi-touch attribution",
    "first-touch attribution",
    "last-touch attribution"
   ],
   "short": "The rule that splits the credit for a conversion across the touches before it.",
   "more": "Single-touch models give 100% to one touch (first or last). Multi-touch models split it (linear, time decay, U-shaped, W-shaped), and data-driven models learn the split from many paths.",
   "ex": "A $60,000 deal with 4 touches gives its first touch $60,000 under first touch, $15,000 under linear and $24,000 under U-shaped.",
   "vs": "An incrementality test measures what a channel adds; a model only divides credit among the touches that happened.",
   "test": "Name the model and the window with every number, and expect each rule to pick a different winner.",
   "see": [
    "funnel-conversion",
    "sales-pipeline"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:attribution-model"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "id": "data-driven-attribution",
   "term": "Data-driven attribution",
   "match": [
    "data-driven attribution",
    "data-driven model",
    "algorithmic attribution"
   ],
   "short": "A model that learns each touch's share of the credit from paths that did and did not convert.",
   "more": "Since 2023 it is one of only two kinds of model left in GA4 and Google Ads, next to last click, and the default for most Google Ads conversion actions. Google says it compares users who saw an ad with similar users in a holdback group.",
   "ex": "A path of 2 search keywords before a key event shows fractional credit, such as 0.6 and 0.4, which adds up to 1.",
   "vs": "Rule-based models (linear, U-shaped) apply a fixed split you can work out by hand; a data-driven split changes as the data changes.",
   "test": "It still credits only recorded touches: an offline partner call gets nothing, and it does not replace a lift test.",
   "see": [
    "attribution-model"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:data-driven-attribution"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "more"
   },
   "id": "sourced-pipeline",
   "term": "Sourced pipeline",
   "match": [
    "sourced pipeline",
    "influenced pipeline",
    "marketing-sourced pipeline",
    "sales-sourced pipeline"
   ],
   "short": "Pipeline a team created: each deal has exactly one source, so sourced pipeline adds up to the total.",
   "more": "Influenced pipeline is every deal a team touched, so several teams can claim one deal and the influenced totals pass 100%. Report both, label influenced as overlapping, and never add it up.",
   "ex": "One $60,000 deal: marketing sourced $60,000, while marketing, the SDRs and a partner each influenced $60,000, or $180,000 in all.",
   "vs": "Influenced answers 'who helped?'; sourced answers 'who started it?' and is the only one that adds up.",
   "test": "Write the sourced rule before the quarter, show an unattributed line, and never sum influenced pipeline.",
   "see": [
    "sales-pipeline",
    "weighted-pipeline"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:sourced-pipeline"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "less",
    "solutions": "less"
   },
   "id": "campaign-influence",
   "term": "Campaign Influence (Salesforce)",
   "match": [
    "Campaign Influence",
    "Customizable Campaign Influence",
    "Primary Campaign Source"
   ],
   "short": "The Salesforce feature that links campaigns to the opportunities they influenced and splits the credit by a model.",
   "more": "The default model, Primary Campaign Source, gives 100% to one campaign per opportunity. Admins can add custom models with set percentages; first touch, last touch and even distribution come with Account Engagement (formerly Pardot).",
   "ex": "A webinar campaign whose member holds a contact role on an open opportunity gets an influence record on that opportunity.",
   "vs": "Primary Campaign Source is single-touch, one campaign gets everything; a custom model can split the credit across several campaigns.",
   "test": "Once an opportunity closes, won or lost, no new influence records are added, so a later campaign gets no credit.",
   "see": [
    "sales-pipeline"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:campaign-influence"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "incrementality-test",
   "term": "Incrementality test",
   "full": "lift test",
   "match": [
    "incrementality test",
    "incrementality",
    "lift test",
    "Conversion Lift",
    "iROAS"
   ],
   "short": "A test that holds a channel back from part of the audience to measure the sales it adds.",
   "more": "The held-back users or regions show what would have happened anyway, and the difference is the lift. Incremental ROAS (iROAS) is the incremental conversion value divided by the cost.",
   "ex": "Ads off in half of the regions for 4 weeks: $30,000 of extra sales against $60,000 of cost is an iROAS of 0.5.",
   "vs": "An attribution model splits credit among touches that happened; a lift test measures whether the touches changed anything.",
   "test": "Fix the holdout and the length before launch, and report the confidence interval, not one number.",
   "see": [
    "ab-test",
    "comparison-group"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:incrementality-test"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "id": "conversion-window",
   "term": "Conversion window",
   "match": [
    "conversion window",
    "click-through window",
    "view-through window",
    "attribution window"
   ],
   "short": "How long after a click or an ad view a conversion can still be credited to it.",
   "more": "Google Ads defaults to 30 days after a click and 1 day after a view. GA4 calls it a lookback window, 90 days by default for most key events. In both, a change applies only going forward.",
   "ex": "With a 7-day click window, a purchase 10 days after the click is not credited to the ad.",
   "vs": "The window decides which touches can count; the model decides how the credit is split among them.",
   "test": "Say the window with each number, and don't compare periods across a change of window.",
   "see": [
    "attribution-model"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:conversion-window"
   ]
  },
  {
   "topic": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "id": "utm-parameters",
   "term": "UTM parameters",
   "match": [
    "UTM parameters",
    "UTM parameter",
    "UTM tag",
    "utm_source",
    "utm_medium",
    "utm_campaign"
   ],
   "short": "Tags added to a link, such as `utm_source=linkedin`, that tell analytics which campaign sent the visit.",
   "more": "GA4 asks for utm_source, utm_medium and utm_campaign on every tagged link. Missing values show as '(not set)', and values are case sensitive.",
   "ex": "A LinkedIn ad link ending in `?utm_source=linkedin&utm_medium=paid_social&utm_campaign=q4_webinar`.",
   "vs": "UTM tags describe the link that brought a visit; tracked events describe what the visitor did after arriving.",
   "test": "Agree on one lowercase spelling for each source and medium, or one source splits into several.",
   "see": [
    "session-web"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:utm-parameters"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "cortex-ai-functions",
   "term": "Cortex AI Functions",
   "full": "Snowflake Cortex AI Functions",
   "match": [
    "Cortex AI Functions",
    "Cortex AISQL"
   ],
   "short": "Snowflake SQL functions, such as AI_COMPLETE, AI_CLASSIFY and AI_FILTER, that send each row to a language model and return the answer as a column.",
   "more": "They bill by tokens on top of the warehouse. Snowflake announced them as Cortex AISQL in June 2025; older names such as COMPLETE and CLASSIFY_TEXT still run but are due to be deprecated by the end of 2026.",
   "ex": "`SELECT AI_CLASSIFY(body, ['billing', 'login', 'other']) FROM tickets;` tags every ticket with one of 3 labels.",
   "vs": "Cortex Search finds passages for a question; AI functions transform or judge the rows you give them.",
   "test": "Know the cost (tokens plus warehouse), who may call them (USE AI FUNCTIONS and CORTEX_USER, granted to PUBLIC by default), and when a SQL function beats an app.",
   "see": [
    "llm-token"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:cortex-ai-functions"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "cortex-search",
   "term": "Cortex Search",
   "full": "",
   "match": [
    "Cortex Search"
   ],
   "short": "Snowflake's managed search service over a text column, mixing vector search, keyword search and reranking.",
   "more": "One CREATE CORTEX SEARCH SERVICE statement names the column, the filter attributes, the warehouse and how far the index may fall behind its source, and the service then refreshes itself. It answers with its owner's rights.",
   "ex": "A support assistant sends each question to the service, filtered to `product = 'portal'`, and passes the top 5 chunks to the model.",
   "vs": "A vector store you run yourself needs your own embedding jobs and refreshes; Cortex Search does both inside Snowflake and bills serving per GB per month, even when idle unless you set AUTO_SUSPEND.",
   "test": "Say how you test it (a golden set and recall at 5) and who can see what (owner's rights).",
   "see": [
    "hybrid-search",
    "recall-at-k"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:cortex-search"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "id": "streamlit-in-snowflake",
   "term": "Streamlit in Snowflake",
   "full": "",
   "match": [
    "Streamlit in Snowflake"
   ],
   "short": "Small Python data apps, built with the Streamlit library, that are stored and run inside a Snowflake account.",
   "more": "Apps run with the owner's rights, either on a warehouse with one instance per viewer or, since 2026-03-09, on a container runtime shared by all viewers.",
   "ex": "A page where operations staff pick a date and see failed loads, with no data leaving Snowflake.",
   "vs": "A Streamlit app you host yourself needs its own server, sign-in and database credentials; inside Snowflake the account handles all three.",
   "test": "Viewers need USAGE on the app, its database and its schema, and the queries run as the owner's role.",
   "see": [],
   "from": [
    "gaps-data-biz-2026-12-23:streamlit-in-snowflake"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "secure-data-sharing",
   "term": "Secure Data Sharing",
   "full": "",
   "match": [
    "Secure Data Sharing"
   ],
   "short": "Snowflake's way to give another account read-only access to your tables or secure views, with nothing copied.",
   "more": "The consumer creates a database from the share and pays only for its own queries; the provider pays for storage. A direct share works within one region; across regions, use a listing with Cross-Cloud Auto-Fulfillment.",
   "ex": "A data vendor shares a secure view of daily prices, and each customer can query new rows the moment the vendor loads them.",
   "vs": "An export is a set of files that ages at once; a share is live. A reader account serves a consumer without its own Snowflake account.",
   "test": "Share secure views, not tables, and preview what a consumer sees with SIMULATED_DATA_SHARING_CONSUMER.",
   "see": [
    "reader-account",
    "snowflake-listing"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:secure-data-sharing"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "reader-account",
   "term": "Reader account",
   "full": "",
   "match": [
    "reader account"
   ],
   "short": "A Snowflake account that a provider creates for a consumer with no Snowflake account, so that it can query what is shared with it.",
   "more": "The provider owns it and pays for its compute as well as the storage, and it can only query shared data. Snowflake's 2025 to 2026 phases that end password-only sign-in do not apply to reader accounts.",
   "ex": "A small clinic network with no Snowflake contract gets a reader account to query its monthly claims share.",
   "vs": "A normal consumer account belongs to the customer, who pays for its own compute.",
   "test": "Who pays: the provider, for everything a reader account does.",
   "see": [
    "secure-data-sharing"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:reader-account"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "snowflake-listing",
   "term": "Listing (Snowflake)",
   "full": "",
   "match": [
    "Snowflake listing",
    "Snowflake Marketplace",
    "Cross-Cloud Auto-Fulfillment"
   ],
   "short": "A share wrapped with a description and terms, offered privately to chosen accounts or publicly on Snowflake Marketplace.",
   "more": "With Cross-Cloud Auto-Fulfillment, Snowflake copies the data to consumers in other regions on a schedule from 1 minute to 8 days; the provider pays and can check LISTING_REFRESH_HISTORY.",
   "ex": "A provider in AWS US East lists a dataset for a customer in Azure West Europe, refreshed every hour.",
   "vs": "A direct share is live but limited to one region; a listing across regions is a copy, as fresh as its last refresh.",
   "test": "For a stale share in another region, check the refresh schedule and the refresh history first.",
   "see": [
    "secure-data-sharing"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:snowflake-listing"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "bigquery-sharing",
   "term": "BigQuery sharing",
   "full": "formerly Analytics Hub",
   "match": [
    "BigQuery sharing",
    "Analytics Hub",
    "linked dataset"
   ],
   "short": "Google Cloud's way to publish BigQuery datasets in data exchanges, so that subscribers query them in place through linked datasets.",
   "more": "Analytics Hub was renamed BigQuery sharing on 2025-04-09. The publisher pays for storage, the subscriber pays for its queries, and egress controls can block copying or exporting.",
   "ex": "A bank subscribes to a listing and gets a linked dataset in its own project that always shows the publisher's current tables.",
   "vs": "Snowflake's equivalent is a share or a listing; Databricks has OpenSharing.",
   "test": "A linked dataset is a read-only pointer to the publisher's data, not a copy.",
   "see": [
    "secure-data-sharing"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:bigquery-sharing"
   ]
  },
  {
   "topic": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "opensharing",
   "term": "OpenSharing (Delta Sharing)",
   "full": "",
   "match": [
    "OpenSharing",
    "Delta Sharing"
   ],
   "short": "Databricks' open protocol for sharing live tables with another Databricks workspace or another platform, without copying them.",
   "more": "It was called Delta Sharing until Databricks announced the OpenSharing name on 2026-06-10. Databricks-to-Databricks sharing goes through Unity Catalog; open sharing uses a bearer token or OIDC federation.",
   "ex": "Dune shares its tables into a customer's Unity Catalog and applies changes every 5 minutes by default.",
   "vs": "Snowflake shares and BigQuery sharing stay inside one vendor's platform; open sharing can reach recipients on other platforms.",
   "test": "Egress fees may apply across clouds or regions, and time travel on shared tables needs history sharing.",
   "see": [
    "unity-catalog",
    "bearer-token"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:opensharing"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "job-change-signal",
   "term": "Job-change signal",
   "match": [
    "job-change signal",
    "job-change signals",
    "job change signal",
    "job change signals",
    "past champion",
    "past champions"
   ],
   "short": "An alert that a known contact changed jobs: a past buyer or user joined a new company, someone was promoted, or a key contact left a customer.",
   "more": "UserGems lists past champions, role changes, past evaluators, departures from customers and new hires among its signals. A departure is two signals at once: churn risk where the person left, and a warm lead where the person landed.",
   "ex": "A former power user becomes head of operations at a company that fits, and a seller writes a note about their past work together.",
   "vs": "An intent signal about a company, such as a pricing page visit: a job change is about a known person.",
   "test": "Name both sides of a departure: the risk and the lead.",
   "see": [
    "intent-signal",
    "champion"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:job-change-signal"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "reverse-ip-lookup",
   "term": "Reverse IP lookup",
   "match": [
    "reverse IP lookup",
    "reverse IP"
   ],
   "short": "Matching a website visitor's IP address to the company that owns or uses it.",
   "more": "HubSpot calls its matches probabilistic: shared office networks, VPNs and internet providers can surface an unrelated company. It names a company, not a person.",
   "ex": "40 visits matched to a freight company may be its staff, or anyone on a shared network.",
   "vs": "Person-level identification, which some vendors sell and which raises privacy law questions, such as under the GDPR.",
   "test": "Never treat a matched visit as a named person.",
   "see": [
    "intent-signal",
    "ip-address"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:reverse-ip-lookup"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "first-party-intent",
   "term": "First-party intent",
   "match": [
    "first-party intent",
    "first-party intent data"
   ],
   "short": "Signs of interest seen in your own channels: your website, your emails and your product.",
   "more": "It is more reliable than third-party intent because you see the account or the person directly, such as a known contact on the pricing page or an account whose product use grows.",
   "ex": "A contact who clicked your email then reads three pricing pages.",
   "vs": "Third-party intent: research seen on other websites.",
   "test": "When the two disagree, trust first-party signals more.",
   "see": [
    "third-party-intent",
    "intent-signal"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:first-party-intent"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "third-party-intent",
   "term": "Third-party intent",
   "match": [
    "third-party intent",
    "research intent"
   ],
   "short": "Signs that a company is researching a topic on websites you do not own, collected and shared through a data network.",
   "more": "HubSpot's research intent draws on a network of more than 200,000 websites that share visit data, matches visits to companies by IP address, and rates research against the previous 30 days.",
   "ex": "Research on call center software from a logistics company rises.",
   "vs": "First-party intent: activity in your own channels.",
   "test": "Use it to rank a target list, not to trigger a sales call alone.",
   "see": [
    "first-party-intent",
    "reverse-ip-lookup"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:third-party-intent"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "abm",
   "term": "Account-based marketing",
   "full": "ABM",
   "match": [
    "account-based marketing",
    "ABM"
   ],
   "short": "Sales and marketing working one agreed list of target accounts, with plans matched to each account's value.",
   "more": "Programs are often tiered: one-to-one for single big accounts, one-to-few for clusters of 5 to 15 similar accounts, one-to-many for hundreds of named accounts. It is judged by engagement, meetings and pipeline in the target accounts.",
   "ex": "40 healthcare and logistics accounts in clusters of about 10, each cluster with its own message.",
   "vs": "Lead-based marketing, which counts leads from anyone and passes the qualified ones to sales.",
   "test": "Report results by account, not by lead.",
   "see": [
    "ideal-customer-profile",
    "intent-signal"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:abm"
   ]
  },
  {
   "topic": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "pql",
   "term": "Product-qualified lead",
   "full": "PQL",
   "match": [
    "product-qualified lead",
    "product qualified lead",
    "PQL"
   ],
   "short": "An account or user whose use of a free or trial product crossed a line that predicts buying.",
   "more": "Each company sets its own line from its own data, such as traffic that grows for weeks across several API keys. It is the product-led version of a marketing qualified lead (MQL), which rests on marketing activity.",
   "ex": "A developer team's calls grow 4 weeks in a row across 3 keys, and the account goes to a seller with those facts.",
   "vs": "MQL (marketing qualified lead): based on downloads, form fills and email clicks.",
   "test": "Prove the line on past data before sellers use it.",
   "see": [
    "lead-scoring"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:pql"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "less"
   },
   "id": "beast-mode",
   "term": "Beast Mode",
   "match": [
    "Beast Mode",
    "Beast Modes"
   ],
   "short": "Domo's calculated field, written as a SQL-like formula inside a card.",
   "more": "It is built in Analyzer, Domo's card editor; saved to the DataSet, it serves every card on that DataSet. It runs only when a card loads, and it cannot be certified.",
   "ex": "A field that turns a due date into weeks overdue.",
   "vs": "Magic ETL changes the data before it is stored; a Beast Mode calculates while a card loads.",
   "test": "Put logic that many cards share in a DataFlow, not in a Beast Mode on each card.",
   "see": [
    "magic-etl"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:beast-mode"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "less"
   },
   "id": "magic-etl",
   "term": "Magic ETL",
   "match": [
    "Magic ETL"
   ],
   "short": "Domo's drag-and-drop tool that turns input DataSets into new output DataSets.",
   "more": "Tiles join, filter, group and pivot; the Add Formula tile works row by row, and Group By does the sums. A DataFlow runs by hand until you schedule it on a trigger.",
   "ex": "A DataFlow that splits a shared cluster's cost across teams and writes allocated_cost.",
   "vs": "A Beast Mode calculates inside one card; Magic ETL writes a stored DataSet that every card can use.",
   "test": "Each completed run uses a credit for each output table, so schedule it no more often than decisions need.",
   "see": [
    "beast-mode"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:magic-etl"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "id": "personalized-data-permissions",
   "term": "PDP",
   "full": "Personalized Data Permissions",
   "match": [
    "Personalized Data Permissions"
   ],
   "short": "Domo's rules that limit which rows of a DataSet each person sees.",
   "more": "Inputs to a DataFlow cannot be restricted by PDP, because every row must pass through, so policies go on the DataFlow's output DataSets.",
   "ex": "Each team lead sees only their own team's rows in allocated_cost.",
   "vs": "A card filter changes one view; a PDP policy limits the data itself.",
   "test": "Apply PDP to outputs, not inputs.",
   "see": [
    "rls"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:personalized-data-permissions"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "bi-ae",
    "solutions"
   ],
   "imp": {
    "bi-ae": "less",
    "solutions": "less"
   },
   "id": "hex-threads",
   "term": "Hex Threads",
   "match": [
    "Hex Threads"
   ],
   "short": "Hex's chat for business users: ask a question and get an answer built on the company's data.",
   "more": "It prefers endorsed data and semantic models, can be limited to them, and shows the tool calls behind each answer. It is on all plans for the Explorer role and up.",
   "ex": "A sales leader asks for Q3 revenue by region, then opens the steps to see the tables used.",
   "vs": "The Notebook Agent writes code for people who can check it; Threads is for people who will not read code.",
   "test": "Check which tables an answer used before you trust it.",
   "see": [
    "notebook-agent",
    "semantic-layer"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:hex-threads"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "bi-ae",
    "solutions"
   ],
   "imp": {
    "bi-ae": "less",
    "solutions": "less"
   },
   "id": "notebook-agent",
   "term": "Notebook Agent",
   "match": [
    "Notebook Agent"
   ],
   "short": "Hex's AI agent that writes SQL, Python, charts and notes in a notebook.",
   "more": "It is meant for people who can read and check the code it writes. Hex launched it in 2025; its AI features were once called Hex Magic.",
   "ex": "Asked why churn rose, it writes the SQL, a pivot and a chart for you to review.",
   "vs": "Hex Threads answers business users in a chat; the Notebook Agent builds the analysis itself.",
   "test": "Read its SQL before you share the result.",
   "see": [
    "hex-threads"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:notebook-agent"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "less"
   },
   "id": "spotter",
   "term": "Spotter",
   "match": [
    "Spotter"
   ],
   "short": "ThoughtSpot's AI analyst: type a question and it answers from your data.",
   "more": "It turns a question into search tokens, or AgentQL for complex ones, built on the semantic model, then into SQL. ThoughtSpot's December 2026 documentation lists Spotter 3, which also reads unstructured data, and Spotter Classic.",
   "ex": "Revenue by region last quarter, answered as a chart with the tokens it used.",
   "vs": "A Liveboard is a dashboard someone built ahead of time; Spotter builds an answer for each question.",
   "test": "The semantic model decides what words like revenue mean.",
   "see": [
    "liveboard",
    "semantic-layer"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:spotter"
   ]
  },
  {
   "topic": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "less"
   },
   "id": "liveboard",
   "term": "Liveboard",
   "match": [
    "Liveboard",
    "Liveboards"
   ],
   "short": "ThoughtSpot's interactive dashboard.",
   "more": "People filter and drill into it, and Spotter can work beside it in a side panel.",
   "ex": "A cost Liveboard that leaders open before the monthly review.",
   "vs": "A Spotter answer is built for one question; a Liveboard is built ahead of time for many readers.",
   "test": "Liveboard is ThoughtSpot's word for a dashboard.",
   "see": [
    "spotter"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:liveboard"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "job-requisition",
   "term": "Job requisition",
   "match": [
    "job requisition",
    "job requisitions"
   ],
   "short": "An approved request to hire for a job, with a number of openings.",
   "more": "Recruiting metrics hang on it: time to fill starts when it opens, and aging counts the days it stays open. Oracle Recruiting blocks offers beyond its openings unless a user has the privilege to ignore the limit.",
   "ex": "One requisition for 3 customer service agents has 3 openings.",
   "vs": "A purchase requisition asks to buy something; a job requisition asks to hire someone.",
   "test": "Leave cancelled and pipeline requisitions out of fill and aging numbers.",
   "see": [
    "time-to-fill",
    "requisition-aging"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:job-requisition"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "time-to-fill",
   "term": "Time to fill",
   "match": [
    "time to fill",
    "time-to-fill"
   ],
   "short": "Days from a requisition opening to its being filled.",
   "more": "Oracle's analytics also offer a version that subtracts the time a requisition was suspended. Some teams start the clock at the posting date instead, so write down which you use.",
   "ex": "Opened 2026-09-01 and filled 2026-10-13: 42 days.",
   "vs": "Applicant time to hire starts at the application, so it measures the candidate's wait. Oracle's plain time to hire starts at the requisition opening too.",
   "test": "Name both ends of the clock.",
   "see": [
    "time-to-hire",
    "job-requisition"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:time-to-fill"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "time-to-hire",
   "term": "Time to hire",
   "match": [
    "time to hire",
    "time-to-hire"
   ],
   "short": "Days to a hire, with no single standard for where the clock starts.",
   "more": "Oracle's analytics count from the requisition opening to the latest date an application entered the HR Processed state, and offer an applicant version from the application to the move into the HR phase. OPM's federal standard is 80 calendar days from a validated hiring need to the first day at work.",
   "ex": "Applied 2026-09-20 and moved to HR 2026-10-13: 23 days of applicant time to hire.",
   "vs": "Time to fill is the requisition's clock; applicant time to hire is the candidate's.",
   "test": "Always say where your clock starts and stops.",
   "see": [
    "time-to-fill"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:time-to-hire"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "offer-acceptance-rate",
   "term": "Offer acceptance rate",
   "match": [
    "offer acceptance rate",
    "offer acceptance rates"
   ],
   "short": "Offers accepted divided by offers extended.",
   "more": "Pending offers sit in the denominator until they are decided, so show them next to the rate.",
   "ex": "18 accepted of 25 extended: 72%, with 3 still pending.",
   "vs": "A hire rate divides hires by applicants; offer acceptance starts at the offer.",
   "test": "The denominator is offers extended, not applicants.",
   "see": [
    "job-requisition"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:offer-acceptance-rate"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "requisition-aging",
   "term": "Requisition aging",
   "full": "requisition open since (days)",
   "match": [
    "requisition aging"
   ],
   "short": "How many days each open requisition has been waiting.",
   "more": "Oracle's analytics count it for requisitions not filled, deleted or cancelled. Old requisitions point at hard roles, slow approvals or roles nobody needs any more.",
   "ex": "Opened 2026-09-21 and still open on 2026-12-01: 71 days.",
   "vs": "Time to fill measures finished requisitions; aging measures the ones still open.",
   "test": "Leave cancelled requisitions out.",
   "see": [
    "time-to-fill"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:requisition-aging"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "minimum-group-size",
   "term": "Minimum group size",
   "match": [
    "minimum group size"
   ],
   "short": "The smallest number of people a report may show as a group.",
   "more": "Smaller groups are merged or hidden so that no one can be picked out. Microsoft's Viva Insights requires at least 5.",
   "ex": "A team of 4 is shown inside its department, not on its own.",
   "vs": "Small cell suppression in public data does the same for counts; in HR the risk is a coworker recognizing a colleague.",
   "test": "Check that totals do not give a hidden number back.",
   "see": [
    "small-cell",
    "complementary-suppression"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:minimum-group-size"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "eligibility-file",
   "term": "Eligibility file",
   "match": [
    "eligibility file",
    "eligibility files"
   ],
   "short": "The employer's list of people allowed to use a benefit, sent to the vendor.",
   "more": "Maven asks for a weekly CSV file over SFTP that holds the full eligible population, one row per employee, with leavers removed on their last day. Registration matches name, work email and date of birth against it.",
   "ex": "A new hire can't register until the file with their row has been processed.",
   "vs": "The X12 834 transaction tells a health plan who is covered; an eligibility file tells a vendor who may sign up.",
   "test": "A stale file breaks the enrollment rate's denominator.",
   "see": [
    "enrollment-rate"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:eligibility-file"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "enrollment-rate",
   "term": "Enrollment rate",
   "match": [
    "enrollment rate",
    "enrollment rates"
   ],
   "short": "Members enrolled divided by eligible employees.",
   "more": "Use the eligible population from a current eligibility file, not all employees. Engagement is a separate rate: members who did a named activity in a period, divided by enrolled members.",
   "ex": "300 enrolled of 1,520 eligible: 19.7%.",
   "vs": "Engagement divides by enrolled members, not by eligible employees.",
   "test": "Ask which denominator the client uses before you compare numbers.",
   "see": [
    "eligibility-file"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:enrollment-rate"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "id": "open-enrollment",
   "term": "Open enrollment",
   "match": [
    "open enrollment"
   ],
   "short": "The yearly window when employees choose benefits for the next plan year.",
   "more": "Outside it, a change needs a qualifying life event: for a group health plan, the employee must ask within 30 days of a marriage, a birth, an adoption or the loss of other coverage.",
   "ex": "A November window for a plan year that starts on January 1.",
   "vs": "Special enrollment is the exception for life events during the year.",
   "test": "Eligibility files change most around it, so ask for weekly files.",
   "see": [
    "eligibility-file"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:open-enrollment"
   ]
  },
  {
   "topic": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "id": "benefits-broker",
   "term": "Benefits broker",
   "full": "benefits broker or consultant",
   "match": [
    "benefits broker",
    "benefits brokers",
    "benefits consultant",
    "benefits consultants"
   ],
   "short": "An adviser who helps an employer choose and renew its benefits.",
   "more": "Paid by the employer, by commissions from vendors and insurers, or both. Since the Consolidated Appropriations Act, 2021, one who expects $1,000 or more from an ERISA group health plan must disclose that pay.",
   "ex": "A consultant runs the request for proposals when an employer adds a family health benefit.",
   "vs": "A channel partner offers a vendor's product to its own customers; a broker advises the buyer.",
   "test": "Advisers shape the shortlist at renewal, so vendors work with them.",
   "see": [
    "open-enrollment"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:benefits-broker"
   ]
  },
  {
   "topic": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "right-censoring",
   "term": "Right-censoring",
   "full": "right-censored observation",
   "match": [
    "right-censoring",
    "right-censored"
   ],
   "short": "The event had not happened when you stopped watching, so you know only that its time is longer than what you saw.",
   "more": "A person released 4 months before the data date with no return is right-censored at 4 months. They count as at risk until then and never as an event.",
   "ex": "A deal still open on the data date is censored at its current age.",
   "vs": "A missing value is unknown. A censored time is partly known: at least this long.",
   "test": "Censored means 'no event yet', not 'no event'.",
   "see": [
    "kaplan-meier",
    "follow-up-window"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:right-censoring"
   ]
  },
  {
   "topic": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "kaplan-meier",
   "term": "Kaplan-Meier curve",
   "full": "Kaplan-Meier (product-limit) estimator",
   "match": [
    "Kaplan-Meier",
    "product-limit estimator"
   ],
   "short": "A survival curve: at each event time, the share still event-free among the people still watched, multiplied step by step.",
   "more": "It uses everyone for as long as you watched them, so people with short follow-up are neither dropped nor counted as events.",
   "ex": "8 of 10 out after month 3, then 5 of 6 after month 6: 0.8 x 5/6 = 0.667 still out.",
   "vs": "A plain share uses one denominator for the whole window; Kaplan-Meier changes the denominator at every step.",
   "test": "The median time is where the curve first reaches 50%; it may not be reached yet.",
   "see": [
    "right-censoring"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:kaplan-meier"
   ]
  },
  {
   "topic": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "follow-up-window",
   "term": "Follow-up window",
   "full": "follow-up period",
   "match": [
    "follow-up window",
    "follow-up period"
   ],
   "short": "The fixed time after each start, such as 12 months after release, inside which you count an event.",
   "more": "Only people with the whole window behind them can show the full chance of the event, so report the window with every rate.",
   "ex": "A 3-year return rate for people released in 2023 needs return data through the end of 2026.",
   "vs": "A reporting period is when events happened on the calendar; a follow-up window is measured from each person's own start.",
   "test": "Name the event, the clock start and the window before any number.",
   "see": [
    "right-censoring"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:follow-up-window"
   ]
  },
  {
   "topic": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "staggered-rollout",
   "term": "Staggered rollout",
   "full": "staggered adoption",
   "match": [
    "staggered rollout",
    "staggered rollouts",
    "staggered adoption"
   ],
   "short": "A launch that reaches different groups at different times.",
   "more": "Compare each launch group with groups that have not launched yet, at the same time since launch, then average the results.",
   "ex": "A tool live in one state in 2023, a second in 2024 and a third in 2025.",
   "vs": "A 2-group difference in differences has one launch date for everyone treated.",
   "test": "A late group shows only its first years; say so.",
   "see": [
    "comparison-group"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:staggered-rollout"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "decision-tree",
   "term": "Decision tree",
   "full": "",
   "match": [
    "decision tree"
   ],
   "short": "A model that asks yes or no questions about one input at a time and gives each final group (a leaf) its own prediction.",
   "more": "Each split is chosen to make the 2 groups as pure as possible: Gini impurity or entropy for classes, squared error for numbers. Grown without limits, it memorizes its training rows.",
   "ex": "Is utilization over 80%? If yes, were there 2 or more late payments? Each path ends in a leaf that predicts the share of bad accounts among its training rows.",
   "vs": "A random forest or a boosted model combines hundreds of trees: harder to read than one tree, but more accurate and more stable.",
   "test": "Know why one deep tree overfits, and the limits that stop it: max_depth, min_samples_leaf and pruning.",
   "see": [
    "gini-impurity",
    "random-forest",
    "overfitting"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:decision-tree"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "gini-impurity",
   "term": "Gini impurity",
   "full": "",
   "match": [
    "Gini impurity"
   ],
   "short": "How mixed a group is: 1 minus the sum of each class's share squared, so 0 for a single class and 0.5 for a 50/50 mix of 2 classes.",
   "more": "A decision tree tries every input and cut point and keeps the split with the biggest drop in the weighted impurity of the 2 groups. It is the default criterion of scikit-learn's RandomForestClassifier.",
   "ex": "100 applicants, 20 of them bad: 1 - 0.2 x 0.2 - 0.8 x 0.8 = 0.32. A group of 30 with 15 bad scores 0.5.",
   "vs": "Entropy, also called log loss in scikit-learn, is the other split measure for classes.",
   "test": "Be able to compute it for one group, and say that the split with the biggest weighted drop wins.",
   "see": [
    "decision-tree"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:gini-impurity"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "bagging",
   "term": "Bagging",
   "full": "bootstrap aggregating",
   "match": [
    "bagging",
    "bootstrap aggregating",
    "bootstrap sample"
   ],
   "short": "Training many copies of a model, each on a bootstrap sample of the rows, and averaging their predictions to cut variance.",
   "more": "A bootstrap sample draws as many rows as the data has, at random with replacement, so some rows repeat and about 37% are left out. Averaging helps most for models that change a lot with the data, such as deep trees.",
   "ex": "100 trees, each grown on its own bootstrap sample of 50,000 applications: the forest's prediction is the average of their 100 probabilities.",
   "vs": "Boosting trains its models one after another, each on the errors of the ones before; bagging trains them independently.",
   "test": "Bagging cuts variance and boosting cuts bias. A random forest is bagging plus a random subset of inputs at each split.",
   "see": [
    "random-forest",
    "out-of-bag",
    "gradient-boosting"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:bagging"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "random-forest",
   "term": "Random forest",
   "full": "",
   "match": [
    "random forest",
    "RandomForestClassifier",
    "RandomForestRegressor"
   ],
   "short": "Many deep decision trees, each grown on a bootstrap sample and choosing from a random subset of inputs at each split, averaged together.",
   "more": "The random inputs make the trees differ, so their errors partly cancel. scikit-learn's defaults are 100 trees and, for classification, the square root of the number of inputs at each split. Adding trees does not make it overfit.",
   "ex": "A first fraud model: RandomForestClassifier(n_estimators=500, oob_score=True) gives a solid baseline with little tuning, and a free out-of-bag score.",
   "vs": "Gradient boosting builds shallow trees in sequence and needs more tuning; a forest builds deep trees independently.",
   "test": "Name both random parts (rows and inputs), say why they help, and know that its probabilities rarely reach 0 or 1.",
   "see": [
    "bagging",
    "out-of-bag",
    "decision-tree"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:random-forest"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "out-of-bag",
   "term": "Out-of-bag error",
   "full": "OOB error",
   "match": [
    "out-of-bag",
    "OOB error",
    "OOB score"
   ],
   "short": "A forest's error measured on each row with only the trees whose bootstrap sample left that row out.",
   "more": "About a third of the rows miss each tree's sample, so every row gets predictions from trees that never saw it. It estimates the error on new data without a separate test set; scikit-learn computes it with oob_score=True.",
   "ex": "A row was left out by 37 of 100 trees, so its out-of-bag prediction is the average of those 37 trees only.",
   "vs": "The training error uses every tree, including the ones that memorized the row, so it is close to 0 and tells you little.",
   "test": "About 37% of rows (1/e) miss each bootstrap sample. For data in time order, still test on a later period.",
   "see": [
    "bagging",
    "random-forest",
    "data-splits"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:out-of-bag"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "gradient-boosting",
   "term": "Gradient boosting",
   "full": "",
   "match": [
    "gradient boosting",
    "gradient boosted trees",
    "gradient-boosted trees",
    "GradientBoostingClassifier",
    "HistGradientBoostingClassifier"
   ],
   "short": "Building small trees one after another, each fitted to what the trees so far still get wrong, and adding a fraction of each.",
   "more": "What is wrong is the negative gradient of the loss: for squared error, actual minus predicted. The learning rate sets the fraction, and early stopping on a validation set sets the number of trees.",
   "ex": "Start at the average spend, 5. Tree 1 fits the misses -4, -2, 0 and +6, and with a learning rate of 0.5 each prediction moves halfway to its leaf.",
   "vs": "Bagging grows independent trees and averages them; boosting grows dependent trees and adds them up, so it can overfit if it runs too long.",
   "test": "Say the loop in 4 steps: predict, measure the misses, fit a small tree to them, add a fraction of it.",
   "see": [
    "xgboost",
    "learning-rate",
    "early-stopping"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:gradient-boosting"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "xgboost",
   "term": "XGBoost",
   "full": "",
   "match": [
    "XGBoost"
   ],
   "short": "An open-source library for gradient boosted trees, with penalties against overfitting and built-in handling of missing values.",
   "more": "Its objective adds a penalty for each leaf (gamma) and for large leaf values (lambda, default 1) to the loss. Defaults in version 3.5, December 2026: eta 0.3, max_depth 6, min_child_weight 1, and the hist tree method, the default since 2.0.",
   "ex": "XGBClassifier(learning_rate=0.05, max_depth=4, n_estimators=2000, early_stopping_rounds=50), fitted with an eval_set of validation rows, stops when the validation score has not improved for 50 rounds.",
   "vs": "scikit-learn's HistGradientBoostingClassifier does the same job inside scikit-learn, also with native missing values and categories.",
   "test": "For any XGBoost model you name, have 2 follow-ups ready: missing values (a learned direction at each split) and overfitting (eta, depth, early stopping).",
   "see": [
    "gradient-boosting",
    "scale-pos-weight",
    "early-stopping"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:xgboost"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "id": "scale-pos-weight",
   "term": "scale_pos_weight",
   "full": "",
   "match": [
    "scale_pos_weight"
   ],
   "short": "An XGBoost setting that multiplies the weight of the positive rows, such as fraud, to balance a rare class.",
   "more": "XGBoost suggests negatives divided by positives. Its tuning notes say it helps the ranking (AUC), but if you need true probabilities you should not rebalance. Since version 3.5.0 (December 2026) it applies only to logistic objectives.",
   "ex": "990,000 good payments and 10,000 fraud: scale_pos_weight = 990,000 / 10,000 = 99.",
   "vs": "scikit-learn's class_weight='balanced' weights every class by all rows divided by (classes x rows of that class); scale_pos_weight weights only the positive class.",
   "test": "Reweighting changes what the score means: pick the threshold on validation rows, and calibrate before you use the score as a chance of default.",
   "see": [
    "class-imbalance",
    "xgboost",
    "score-cutoff"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:scale-pos-weight"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "feature-importance",
   "term": "Feature importance",
   "full": "",
   "match": [
    "feature importance",
    "feature_importances_",
    "impurity-based importance"
   ],
   "short": "A score for how much a model relies on each input; for trees, the built-in score adds up how much each input's splits improved the fit in training.",
   "more": "scikit-learn warns that the built-in (impurity-based) score favors inputs with many distinct values and is computed on training data. XGBoost's version counts the splits on an input (weight) or averages their gain or cover.",
   "ex": "In scikit-learn's Titanic example, a column of random numbers ranks among the most important inputs by the built-in score.",
   "vs": "Permutation importance measures the drop in a held-out score when one input is shuffled, so a useless input scores near 0.",
   "test": "Never show built-in importance alone; confirm it with permutation importance on held-out rows.",
   "see": [
    "permutation-importance",
    "shap-values",
    "overfitting"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:feature-importance"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "permutation-importance",
   "term": "Permutation importance",
   "full": "",
   "match": [
    "permutation importance",
    "permutation feature importance"
   ],
   "short": "How much a model's score drops on held-out rows when the values of one input are shuffled.",
   "more": "It works for any model and shows what the model relies on for new data. Inputs that move together share the credit, so both can look unimportant, and it shows what the model uses, not what causes the outcome.",
   "ex": "Shuffling utilization drops the validation AUC from 0.82 to 0.74; shuffling a column of random numbers changes it by 0.001.",
   "vs": "Built-in (impurity-based) importance comes from training splits and favors inputs with many distinct values.",
   "test": "Compute it on held-out rows, repeat the shuffle a few times, and watch for inputs that move together.",
   "see": [
    "feature-importance",
    "shap-values"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:permutation-importance"
   ]
  },
  {
   "topic": "dsml",
   "topics": [
    "dsml"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "id": "shap-values",
   "term": "SHAP values",
   "full": "Shapley additive explanations",
   "match": [
    "SHAP",
    "SHAP values",
    "Shapley values"
   ],
   "short": "A split of one prediction into a share for each input, so that the shares and a base value add up to the model's raw score.",
   "more": "They come from Shapley values in game theory. XGBoost computes them with pred_contribs=True, and for a yes or no model they add up to the log odds, not the probability. Dataiku explains single predictions with Shapley values too.",
   "ex": "An applicant's raw score: base -3.0, utilization +0.9, 2 late payments +0.7, a long history -0.3, total -1.7 in log odds, which is about a 15% chance of default.",
   "vs": "Feature importance ranks inputs across all rows; SHAP values explain one row.",
   "test": "They explain the model, not the world. For a decline reason, the lender must still check that the reasons are accurate.",
   "see": [
    "feature-importance",
    "permutation-importance"
   ],
   "from": [
    "gaps-data-biz-2026-12-23:shap-values"
   ]
  }
 ]);
