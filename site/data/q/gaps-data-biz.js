// Quiz questions for the data, analytics and business systems topics that the employer cards of 2026-12-23 found missing
// (the "Missing from the site" lists and the three indexes in career-data/interview-prep/). Written 2026-12-23; the sources, the tags and
// what was left out are in research/50-gaps-data-biz-2026-12-23.md, the working notes in research_notes/Missing data and business topics/.
// Tags: More important when the rounds of an open application test the topic (the cards' process sections), Less important when only a posting
// names it. Original practice: every question, company, table and number in the exercises is made up, and each SQL and Python answer was run.
// Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
   "id": "gdb-ipaas-01",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more"
   },
   "q": "A Boomi process writes web shop orders into an ERP. A time-out made the Try/Catch step retry, and 12 orders now exist twice in the ERP. Which change prevents this next time?",
   "o": [
    "Raise the step's retry count from 2 to 5 so the write succeeds sooner",
    "Remove the Try/Catch step so that a time-out stops the whole run",
    "Make the write an upsert keyed on the web shop's order number",
    "Move the process from Boomi's runtime cloud to a local runtime"
   ],
   "a": [
    2
   ],
   "e": "A time-out does not prove the first write failed: the ERP may have saved the order before the reply was lost. An upsert keyed on a stable ID, such as the shop's order number, turns the repeated write into an update, so retries and reruns are safe.",
   "w": [
    "More retries give more chances to write the same order again.",
    "Stopping the run leaves the other orders waiting and still does not tell you whether the first write landed.",
    "",
    "Where the process runs does not change whether a repeated write creates a copy."
   ],
   "s": "https://help.boomi.com/docs/Atomsphere/Integration/Process%20building/r-atm-Try_Catch_shape_7b3dd8df-426e-4ed7-824a-40cc0b5dc68d",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-01"
   ]
  },
  {
   "id": "gdb-ipaas-02",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "Airflow starts dbt at 06:30 every day. The Fivetran sync that feeds it starts at 06:00 and usually takes 20 minutes, but on some days it takes over an hour. What is the best fix?",
   "o": [
    "Have Airflow trigger the sync and wait for it, then run dbt",
    "Move the dbt run to 08:00 so the sync always has time",
    "Change the Fivetran sync frequency from 6 hours to 1 hour",
    "Add a retry to the dbt task in case it fails"
   ],
   "a": [
    0
   ],
   "e": "Order the work by dependency, not by clock: Fivetran's Airflow provider can trigger a sync and wait for it to finish, or a sensor can wait for a sync that completed after a given time, and only then does dbt run. A later fixed time still fails on the slowest day.",
   "w": [
    "",
    "A later time fails on the day the sync takes 2 hours, and delays every normal day.",
    "More syncs do not make dbt wait for the one it needs.",
    "dbt succeeds on half-loaded data, so there is no failure to retry."
   ],
   "s": "https://pypi.org/project/airflow-provider-fivetran-async/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-02"
   ]
  },
  {
   "id": "gdb-ipaas-03",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "A customer deleted in Salesforce still shows in your dbt revenue model, which reads a table that Fivetran loads. The raw table holds the row in the exhibit. What is the cause?",
   "x": "customer_id | name | _fivetran_deleted | _fivetran_synced\n4417 | Harbor Tools | true | 2026-12-22 06:14",
   "o": [
    "Fivetran has not synced since the customer was deleted",
    "Snowflake shows deleted rows until Time Travel expires",
    "Fivetran does not copy deletes from Salesforce",
    "The model does not filter out rows where `_fivetran_deleted` is true"
   ],
   "a": [
    3
   ],
   "e": "In soft delete mode Fivetran keeps a deleted row and sets `_fivetran_deleted` to true, so the raw table still holds it. Every model that reads the table must filter on that column, or in history mode on `_fivetran_active`.",
   "w": [
    "The row's flag and its sync time show that a sync already recorded the delete.",
    "Time Travel keeps old versions for recovery queries; normal queries do not show rows deleted in Snowflake.",
    "The flag shows that Fivetran did record the delete.",
    ""
   ],
   "s": "https://fivetran.com/docs/core-concepts/system-columns-and-tables",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-03"
   ]
  },
  {
   "id": "gdb-ipaas-04",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "q": "A client's database sits in its own data center behind a firewall that allows no inbound connections. How does an integration platform such as Workato or Informatica usually reach it?",
   "o": [
    "The client opens an inbound port for the vendor's cloud",
    "An agent inside the client's network connects out to the vendor's cloud",
    "The client emails a nightly export for the platform to read",
    "The vendor joins the client's VPN with a shared login"
   ],
   "a": [
    1
   ],
   "e": "Workato's on-prem agent and Informatica's Secure Agent run inside the customer's network and open outbound connections on port 443 to the vendor's cloud, so no inbound rule is needed. Boomi (a local runtime) and MuleSoft (Runtime Fabric or a hybrid standalone runtime) follow the same idea.",
   "w": [
    "Opening an inbound port is what the agent design avoids, and many security teams refuse it.",
    "",
    "Emailed exports are slow and fragile, and unsafe for customer data.",
    "A shared VPN login gives the vendor wide network access and is hard to audit."
   ],
   "s": "https://docs.workato.com/en/on-prem.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-04"
   ]
  },
  {
   "id": "gdb-ipaas-05",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "solutions": "less"
   },
   "q": "A managed service provider wants one place to create Microsoft 365 users and update tickets in its PSA (the ticketing and billing tool) for 60 client companies. Which tool fits best?",
   "o": [
    "Fivetran",
    "Boomi Data Hub",
    "Rewst",
    "dbt"
   ],
   "a": [
    2
   ],
   "e": "Rewst is built for managed service providers: workflows start from PSA tickets, forms or alerts, and ready-made crates such as Microsoft user onboarding work through Microsoft Graph. Fivetran and dbt load and model warehouse data, and Boomi Data Hub keeps master records.",
   "w": [
    "Fivetran loads data into a warehouse; it does not act in Microsoft 365 or a PSA.",
    "Data Hub keeps golden records; it does not run ticket or user automation.",
    "",
    "dbt transforms tables inside a warehouse."
   ],
   "s": "https://docs.rewst.help/documentation/automations/workflows",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-05"
   ]
  },
  {
   "id": "gdb-ipaas-06",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "less"
   },
   "q": "An MSP's old PowerShell script creates users with the MSOnline module. It has failed for every client since mid 2025. What is the right fix?",
   "o": [
    "Rewrite it with the Microsoft Graph PowerShell SDK or Microsoft Entra PowerShell",
    "Reinstall the MSOnline module from the PowerShell Gallery",
    "Give the script's account the Global Administrator role",
    "Point the script at the Azure AD Graph API instead"
   ],
   "a": [
    0
   ],
   "e": "Microsoft retired MSOnline PowerShell between early April and late May 2025 and named the Microsoft Graph PowerShell SDK and Microsoft Entra PowerShell as its replacements. The older Azure AD Graph API is gone too: its last extended access ended on 2025-08-31.",
   "w": [
    "",
    "Reinstalling does not help: the module itself was retired and stopped working.",
    "Permissions are not the problem; the module no longer works for any tenant.",
    "Azure AD Graph was retired as well, so the script would fail again."
   ],
   "s": "https://techcommunity.microsoft.com/blog/microsoft-entra-blog/action-required-msonline-and-azuread-powershell-retirement---2025-info-and-resou/4364991",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-06"
   ]
  },
  {
   "id": "gdb-ipaas-07",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "support"
   ],
   "imp": {
    "support": "more"
   },
   "q": "An event client says people who registered yesterday are in Marketo but not in Salesforce. Marketo's Sync Errors tab shows `DUPLICATES_DETECTED` for each of them. What is the cause?",
   "o": [
    "Marketo's 5-minute sync cycle has not reached them yet",
    "Marketo merged the people into one record by email",
    "The Salesforce sync user lost access to the Lead object",
    "A Salesforce duplicate rule blocked the new leads"
   ],
   "a": [
    3
   ],
   "e": "`DUPLICATES_DETECTED` is Salesforce's own error, returned when a duplicate rule blocks a create. Ask the Salesforce admin which rule fired, then merge with the existing records or change the rule, as Adobe's guidance says.",
   "w": [
    "A record that is waiting for the next cycle shows no sync error.",
    "A merge inside Marketo would not produce a Salesforce error.",
    "Lost access gives an access error on every lead, not a duplicate error.",
    ""
   ],
   "s": "https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-29297",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-07"
   ]
  },
  {
   "id": "gdb-ipaas-08",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "q": "Your endpoint for BambooHR webhooks returned HTTP 500 for 1 hour during a deploy. What happens to the changes BambooHR sent in that hour?",
   "o": [
    "They are lost, because BambooHR sends each change once",
    "BambooHR retries them up to 5 times, waiting 5 to 80 minutes",
    "BambooHR retries them every minute until the endpoint answers",
    "BambooHR switches the webhook to a daily scheduled batch"
   ],
   "a": [
    1
   ],
   "e": "BambooHR retries time-outs, network errors and 500-level replies up to 5 times, after 5, 10, 20, 40 and 80 minutes, so an outage of 1 hour is usually recovered. A 400-level reply is not retried, and anything that fails all 5 tries needs a catch-up read through the API.",
   "w": [
    "500-level replies are retried, so most of that hour comes back.",
    "",
    "The waits grow from 5 to 80 minutes, and stop after 5 tries.",
    "Scheduled webhooks were removed on 2025-08-05; delivery is now event-based."
   ],
   "s": "https://documentation.bamboohr.com/docs/webhooks",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-08"
   ]
  },
  {
   "id": "gdb-ipaas-09",
   "t": "ipaas",
   "topics": [
    "ipaas"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "q": "An employee left last week. BambooHR shows the termination, but Carta still lists the person as an active employee. Which explanation fits Carta's HRIS sync?",
   "o": [
    "Carta never receives terminations from an HRIS",
    "Carta reads terminations from Lattice, not from BambooHR",
    "The termination is waiting as pending for a Carta admin to review",
    "Carta needs the person's equity to vest before it can sync"
   ],
   "a": [
    2
   ],
   "e": "Carta treats the HRIS as the source of truth but holds terminations as pending until a company admin reviews them, because a termination changes equity. Check the pending terminations before you suspect the sync itself.",
   "w": [
    "Carta does receive terminations; it holds them for review.",
    "Carta and Lattice each read from the HRIS; they do not feed each other.",
    "",
    "Vesting has nothing to do with whether the sync runs."
   ],
   "s": "https://support.carta.com/kb/guide/en/how-to-review-hris-updates-to-stakeholder-information-on-carta-2LR96HKOHq/Steps/3724564",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-09"
   ]
  },
  {
   "id": "gdb-ipaas-10",
   "t": "ipaas",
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
   "q": "A buyer used punchout from their purchasing system, filled a cart on the distributor's store and returned it. Two days later they ask why nothing has shipped. What do you check first?",
   "o": [
    "Whether the approved purchase order ever reached the distributor",
    "Whether the cart's prices matched the buyer's contract",
    "Whether the store's punchout start page still loads",
    "Whether the items were in stock while the buyer shopped"
   ],
   "a": [
    0
   ],
   "e": "Returning the cart only puts a priced request into the buyer's requisition. The order arrives later, after the buyer's approval, as a purchase order (in cXML an OrderRequest), so first check whether it was approved, sent and received.",
   "w": [
    "",
    "A wrong price would not stop an order that never arrived.",
    "The start page worked: the buyer shopped and returned a cart.",
    "Stock affects shipping only once an order exists."
   ],
   "s": "https://xml.cxml.org/current/cXMLUsersGuide.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-10"
   ]
  },
  {
   "id": "gdb-ipaas-11",
   "t": "ipaas",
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
   "q": "A distributor's customer paid an invoice in the online invoice portal this morning, and an hour later received an automated reminder for the same invoice. What is the most likely cause?",
   "o": [
    "Payments made in the portal never reach the ERP",
    "A payment counts only if the customer logged in first",
    "Every online payment triggers a reminder as a receipt",
    "The payment had not posted to the invoice in the ERP when the reminder ran"
   ],
   "a": [
    3
   ],
   "e": "The portal syncs payments to the ERP, and a reminder is meant for an invoice that still looks open. A reminder within hours of a payment usually means the payment had not posted when the reminder list was built, so check the payment's sync time and the invoice status in the ERP.",
   "w": [
    "The portal does sync payments to the ERP; the question is when.",
    "The portal accepts payments without a login.",
    "A receipt is a different email; a reminder means the invoice still looked open.",
    ""
   ],
   "s": "https://www.aldrichsolutions.com/solutions/serviceinvoiceportal",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-11"
   ]
  },
  {
   "id": "gdb-worktools-01",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm",
    "solutions"
   ],
   "imp": {
    "pm": "more",
    "solutions": "less"
   },
   "q": "A program has work in two Jira spaces, PLAT and WEB, and the company is on Jira's Standard plan. The director wants one page with every open item of both teams, counted by status. What do you build?",
   "o": [
    "A plan in Jira Plans that pulls in both spaces and shows them on one timeline",
    "The timeline of the WEB space, with blocks links added from the PLAT items",
    "A saved filter across both spaces, shown on a dashboard with filter gadgets",
    "A new shared space for both teams, with every open item moved into it"
   ],
   "a": [
    2
   ],
   "e": "A saved filter such as `project in (PLAT, WEB) AND statusCategory != Done` works on any plan, and dashboard gadgets show its list and its counts by status. Jira Plans would also do it, but it needs Premium or Enterprise. A space's own timeline shows one space only.",
   "w": [
    "Jira Plans needs the Premium or Enterprise plan, and this company is on Standard.",
    "A space's timeline shows only the work items of that one space, so the PLAT items stay out of view.",
    "",
    "Moving the items breaks each team's board and workflow, and a filter gives the same view without moving anything."
   ],
   "s": "https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-roadmaps/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-01"
   ]
  },
  {
   "id": "gdb-worktools-02",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "less"
   },
   "q": "In a new plan in Jira Plans, dozens of dependencies appear between work items that the teams only linked with \"relates to\". What is the likely cause?",
   "o": [
    "The teams chose the wrong kind of space, so Jira turned their links into blocks links",
    "By default a plan counts every link type as a dependency, until an admin picks the types",
    "A relates to link always means a dependency in Jira, in plans and on space timelines",
    "The plan copied links from Confluence pages that mention the same work items"
   ],
   "a": [
    1
   ],
   "e": "Plans treat every work item link type as a blocks dependency by default. An admin can choose which link types count, and the setting applies to every plan on the Jira site. Fix it before the program review, or the plan shows waits that do not exist.",
   "w": [
    "The kind of space does not change link types; the plans' dependency setting does.",
    "",
    "A space's timeline shows only blocks links, so relates to links are not dependencies there.",
    "Confluence pages do not create links in a plan; the plan reads the work items' own links."
   ],
   "s": "https://support.atlassian.com/jira-software-cloud/docs/configure-dependencies-in-jira-for-advanced-roadmaps/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-02"
   ]
  },
  {
   "id": "gdb-worktools-03",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "q": "In MS Project you typed durations and predecessors for eight new tasks. Then you lengthen task 3 from 10 to 13 days, and none of the tasks after it move. What do you check first?",
   "o": [
    "Whether a baseline was set, because a baseline freezes the dates",
    "Whether the links should be start to start instead of finish to start",
    "Whether the status date falls before the start of task 3",
    "Whether the tasks are manually scheduled, the default for new tasks"
   ],
   "a": [
    3
   ],
   "e": "New tasks in MS Project are manually scheduled by default, and Project never moves the dates of a manually scheduled task. Switch them to Auto Schedule, and the links and durations drive the dates. A baseline only stores a copy of the plan for comparison.",
   "w": [
    "A baseline is a stored copy for comparison; it does not stop Project from rescheduling.",
    "With start to start links, a longer task 3 would not move the tasks after it at all, so the link type neither explains nor fixes this.",
    "The status date marks how far progress is recorded; it does not stop later tasks from moving.",
    ""
   ],
   "s": "https://support.microsoft.com/en-us/project/task-mode-task-field",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-03"
   ]
  },
  {
   "id": "gdb-worktools-04",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "q": "Task 7 may start 2 days after task 4 starts. What do you type in task 7's Predecessors field in MS Project?",
   "o": [
    "`4SS+2d`",
    "`4FS+2d`",
    "`4SS-2d`",
    "`4FF+2d`"
   ],
   "a": [
    0
   ],
   "e": "The entry is the predecessor's ID, then the link type, then the lag. Start to start (SS) ties task 7's start to task 4's start, and +2d adds 2 days of lag. A negative number would be a lead.",
   "w": [
    "",
    "Finish to start waits until task 4 finishes, then 2 days more.",
    "A negative lag is a lead: task 7 could start 2 days before task 4 starts.",
    "Finish to finish ties the two finish dates, not the starts."
   ],
   "s": "https://support.microsoft.com/en-us/office/predecessors-task-field-5a5ea9c2-14e6-4be7-9a3d-d8b6cba10cab",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-04"
   ]
  },
  {
   "id": "gdb-worktools-05",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "In an Airtable base, each funding agreement pays for trees in several projects, and each project draws on several agreements. Where do you store how many trees each agreement funds in each project?",
   "o": [
    "In a number field on Agreements, with one field for each project",
    "In a lookup field on Projects that reads each agreement's total",
    "In a join table with one record per agreement and project, linked to both",
    "In a long text field on Projects that lists each funder and its trees"
   ],
   "a": [
    2
   ],
   "e": "The number belongs to the pair, so it needs one record per pair: a join table linked to one agreement and one project. Rollup fields then add up the trees on both sides. Airtable's modeling guide says a combination with its own numbers becomes its own table.",
   "w": [
    "A field per project grows the table sideways, so every new project means a new field. Growth belongs in records.",
    "A lookup only shows values from linked records; it cannot hold a number for each pair.",
    "",
    "Text cannot be added up or checked, so totals would be typed by hand and drift."
   ],
   "s": "https://support.airtable.com/articles/6341452677-choosing-how-to-model-your-data-in-airtable",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-05"
   ]
  },
  {
   "id": "gdb-worktools-06",
   "t": "pmtools",
   "topics": [
    "pmtools"
   ],
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "q": "Requests arrive through an Asana form into an Intake project. You want each request routed to the right team, and unclear ones held for a person. Which design fits best?",
   "o": [
    "A portfolio that groups the requests by team and sends each team its own",
    "An automation that routes by Request type, and an AI step that flags unclear ones",
    "An AI Teammate that reads, approves and assigns every request on its own",
    "A weekly meeting where an analyst reads every request and assigns it by hand"
   ],
   "a": [
    1
   ],
   "e": "An automation on a field decides the routine cases the same way every time. The AI step handles what needs reading free text, and a person reviews what it flags, so a human still checks the exceptions. A portfolio groups projects, not incoming tasks.",
   "w": [
    "Portfolios group projects to show their status; they do not route tasks.",
    "",
    "With no person in the loop, mistakes go straight to the teams, and nobody measures how often the AI is right.",
    "It works, but it is slow, and it spends a person's time on sorting that an automation does at once."
   ],
   "s": "https://asana.com/product/ai/ai-studio",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-06"
   ]
  },
  {
   "id": "gdb-intake-01",
   "t": "intake",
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
   "q": "Request A reaches 2,000 users a quarter, with impact 0.5, confidence 80% and effort 2 person-months. Request B reaches 300 users a quarter, with impact 3, confidence 100% and effort 1 person-month. What are their RICE scores?",
   "o": [
    "A 800 and B 900, so B goes first by a little",
    "A 400 and B 900, so B goes first",
    "A 1,000 and B 900, so A goes first",
    "A 400 and B 300, so A goes first"
   ],
   "a": [
    1
   ],
   "e": "A is 2,000 x 0.5 x 0.8 / 2 = 400. B is 300 x 3 x 1 / 1 = 900. B reaches far fewer users but helps each one much more, for half the effort.",
   "w": [
    "800 forgets to divide A by its effort of 2 person-months.",
    "",
    "1,000 leaves out both A's confidence of 80% and its effort.",
    "300 leaves out B's impact of 3."
   ],
   "s": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-01"
   ]
  },
  {
   "id": "gdb-intake-02",
   "t": "intake",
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
   "q": "A sales leader is sure that a new feature will win deals, but there is no data yet. Reach and impact look high. What confidence do you give it in RICE?",
   "o": [
    "100%, because the sales leader knows the market best",
    "80%, the middle value, since nobody can know for sure",
    "None: leave confidence out until there is data",
    "50% or less, and plan a quick test to raise or lower it"
   ],
   "a": [
    3
   ],
   "e": "Confidence says how well the reach and impact numbers are backed. With no data it is low: 50% at most, and below that Intercom calls the idea a moonshot. A quick test, such as calls with five customers or a prototype, is the cheapest way to change the number.",
   "w": [
    "Certainty from one person is not evidence; 100% is for numbers backed by data.",
    "80% is for ideas with some data behind them; picking the middle hides that this is a guess.",
    "Without confidence, RICE treats the guess like a measured fact and scores it too high.",
    ""
   ],
   "s": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-02"
   ]
  },
  {
   "id": "gdb-intake-03",
   "t": "intake",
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
   "q": "A change that a new state rule requires by 2027-03-01 reaches few users, and RICE ranks it last of ten requests. What do you do?",
   "o": [
    "Schedule it by the deadline as must-do work outside the RICE order, and write down why",
    "Keep it last, because the score already weighs how many users gain from it",
    "Raise its impact to 3, so that it scores high enough to make the cut",
    "Ask the team that raised it to find more users, so that its reach grows"
   ],
   "a": [
    0
   ],
   "e": "RICE has no term for deadlines, so must-do work sits outside the score. Intercom says a lower score may go first for reasons like this. Changing the inputs to force a result spoils the scores of everything else.",
   "w": [
    "",
    "Missing a legal deadline costs far more than the score shows; the score has no term for dates.",
    "Bending an input to get the answer you want makes every other score less trustworthy.",
    "Reach is how many people it touches; more users do not change a legal duty."
   ],
   "s": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-03"
   ]
  },
  {
   "id": "gdb-intake-04",
   "t": "intake",
   "topics": [
    "intake"
   ],
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "q": "Last quarter, urgent unplanned work took 30% of the team's hours, but the plan held back only 10% for it. What makes next quarter's plan believable?",
   "o": [
    "Keep 10%, and ask the team to say no to more of the urgent work",
    "Drop all requests for the quarter, to protect the planned work",
    "Hold back about 30% now, and work on the causes of urgent work",
    "Hold back nothing, and move planned work whenever urgent work comes"
   ],
   "a": [
    2
   ],
   "e": "A budget that ignores what really happened fails in the first month. Set the slice from the actuals, then cut the causes of urgent work, such as repeat failures, and lower the slice as they shrink. Google's SRE book plans its 50% limit on operational work in the same way: on purpose, not by hope.",
   "w": [
    "The urgent work still comes; a 10% slice only means the plan slips every month.",
    "Requests are part of the team's job; stopping them all pushes people to go around the process.",
    "",
    "With nothing held back, every surprise moves the plan, and no date can be trusted."
   ],
   "s": "https://sre.google/sre-book/eliminating-toil/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-04"
   ]
  },
  {
   "id": "gdb-intake-05",
   "t": "intake",
   "topics": [
    "intake"
   ],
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
   "q": "What should a shared team of specialists promise when a request comes in?",
   "o": [
    "A finish date for every request, on the day it arrives",
    "A first answer by a set time: accepted, needs information, declined or urgent",
    "Nothing until the work is scheduled, to avoid broken promises",
    "First come, first served, so that the order is always fair"
   ],
   "a": [
    1
   ],
   "e": "At intake nobody has sized the work, so a finish date would be a guess. A first answer by a set time can be kept every time, and it tells the requester what happens next. Once a request is accepted, give a start window, and a finish date when the work is sized.",
   "w": [
    "Without sizing, a finish date is a guess that will break.",
    "",
    "Silence makes people go around the process, and a short promise costs almost nothing.",
    "Arrival order ignores cost of delay and size; an urgent request would wait behind small ones."
   ],
   "s": "https://support.atlassian.com/jira-service-management-cloud/docs/create-service-level-agreements-slas/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-05"
   ]
  },
  {
   "id": "gdb-intake-06",
   "t": "intake",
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
   "q": "Which number best shows what is stuck in the team's queue right now?",
   "o": [
    "The average cycle time of the items finished last month",
    "The number of requests that arrived this week",
    "The share of hours spent on planned work",
    "The age of each open item, oldest first"
   ],
   "a": [
    3
   ],
   "e": "Cycle time counts only finished items, so a request stuck for 40 days does not show in it until it ends. The age of open items, which the Kanban Guide calls work item age, shows it today. Review the oldest items at every triage.",
   "w": [
    "Cycle time counts only finished items; an item stuck today is not in it yet.",
    "Arrivals show demand, not what is stuck.",
    "The share of planned work shows where the hours go, not which item waits.",
    ""
   ],
   "s": "https://kanbanguides.org/english/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-06"
   ]
  },
  {
   "id": "gdb-crm-01",
   "t": "crmadmin",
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
   "q": "A sales leader wants deals blocked from entering Proposal unless the amount and close date are filled. Reps also edit deals in the mobile app, and an integration updates stages. What do you build?",
   "o": [
    "Mark both fields required on the opportunity page layout",
    "Add both as key fields on Path for the Proposal stage",
    "A report every Friday of Proposal deals missing either field",
    "A validation rule that checks the stage and both fields"
   ],
   "a": [
    3
   ],
   "e": "A validation rule checks every save, including saves from the mobile app, imports and the API, and it can test the stage. Path only guides, a page layout requirement does not cover imports or the API and cannot depend on the stage, and a report finds the gap after the fact. Show the same fields on Path too, so reps see them before the error.",
   "w": [
    "A page layout requirement does not cover imports or the API, and it cannot depend on the stage.",
    "Path shows key fields and tips but does not block a save.",
    "A weekly report finds the gaps after the fact; it does not stop them.",
    ""
   ],
   "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_useful_validation_formulas.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-01"
   ]
  },
  {
   "id": "gdb-crm-02",
   "t": "crmadmin",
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
   "q": "It is December 2026. An interviewer asks how you would create a task for the account owner whenever an opportunity is won. Which answer is current?",
   "o": [
    "A Workflow Rule with a task action",
    "A record-triggered flow on Opportunity",
    "A Process Builder process on Opportunity",
    "An Apex trigger that an admin writes"
   ],
   "a": [
    1
   ],
   "e": "Salesforce ended support for Workflow Rules and Process Builder on 2025-12-31; old ones still run but get no fixes, and new automation belongs in Flow. A record-triggered flow runs when records of its object are created, edited or deleted, so it can create the task when the stage becomes Closed Won. Apex is code, kept for logic a flow cannot handle.",
   "w": [
    "Workflow Rules lost support on 2025-12-31, and Salesforce points new automation to Flow.",
    "",
    "Process Builder lost support on 2025-12-31 as well.",
    "Apex is code for cases Flow cannot handle; a task on a won deal is a plain flow."
   ],
   "s": "https://trailhead.salesforce.com/content/learn/projects/migrate-workflows-and-processes-to-flows/understand-automation-changes",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-02"
   ]
  },
  {
   "id": "gdb-crm-03",
   "t": "crmadmin",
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
   "q": "Finance needs to read opportunity amounts and a new Margin field that sales reps must not see. Which setup matches Salesforce's advice in December 2026?",
   "o": [
    "Clone the sales profile for finance and edit the clone",
    "Give the finance team the System Administrator profile for now",
    "Keep profiles minimal and add a finance permission set",
    "Remove the Margin field from the reps' page layout"
   ],
   "a": [
    2
   ],
   "e": "In 2023 Salesforce said it would not enforce its planned end of permissions on profiles, but it still recommends a permission-set-led model: minimal profiles, with access from permission sets and groups. Field access in a permission set controls the Margin field everywhere, including reports and the API. Taking a field off a layout hides it on one page only.",
   "w": [
    "Cloned profiles multiply, and every later change must be made in each copy.",
    "System Administrator gives far more than read access, including all of setup.",
    "",
    "A field off the layout still shows in reports, list views and the API when the user has access to it."
   ],
   "s": "https://trailhead.salesforce.com/trailblazer-community/feed/0D54V00007Sq3WPSAZ",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-03"
   ]
  },
  {
   "id": "gdb-crm-04",
   "t": "crmadmin",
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
   "q": "A manager wants open pipeline grouped by stage down the side and by close quarter across the top, shown as a dashboard chart. Which report format fits?",
   "o": [
    "Matrix",
    "Summary",
    "Tabular"
   ],
   "a": [
    0
   ],
   "e": "A matrix report groups by rows and by columns, which gives stage by quarter, and it can feed report charts and dashboards. A summary report groups one way only. A tabular report is a plain list that can feed a dashboard only with a row limit.",
   "w": [
    "",
    "A summary report groups by rows only, so it cannot put quarters across the top.",
    "A tabular report is a plain list with no groupings."
   ],
   "s": "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_report_formats",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-04"
   ]
  },
  {
   "id": "gdb-crm-05",
   "t": "crmadmin",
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
   "q": "A HubSpot pipeline requires a Fee property to enter the stage 'Interest from both sides'. The next morning, 40 deals sit in that stage with no fee. What most likely happened?",
   "o": [
    "HubSpot dropped the rule during an overnight update",
    "The Fee property is read-only, so HubSpot ignores the rule for it",
    "The rule covers only deals created after it was set",
    "An import or integration set the stage, which the rule skips"
   ],
   "a": [
    3
   ],
   "e": "HubSpot shows and requires conditional stage properties when a user creates a deal in a stage or moves it there by hand. Imports, workflows and API calls can set the stage without them. Catch those with a report or workflow that flags deals in the stage with the property empty.",
   "w": [
    "Rules do not vanish overnight; 40 deals at once points to a bulk move.",
    "A read-only property cannot be made a stage property at all, so this rule could not exist.",
    "The rule applies to any deal a user moves into the stage, however old the deal is.",
    ""
   ],
   "s": "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-05"
   ]
  },
  {
   "id": "gdb-crm-06",
   "t": "crmadmin",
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
   "q": "A placement involves one hospital and one relief vet. How should it be recorded so reports count placements per hospital and per vet without double counting?",
   "o": [
    "Two deals, one on the hospital and one on the vet",
    "One deal linked to both records, each link labeled by role",
    "One deal on the hospital, with the vet's name in a text field",
    "One deal on the vet, copied to the hospital each week"
   ],
   "a": [
    1
   ],
   "e": "One deal per pair counts each placement once. Associations link that deal to the hospital's company and the vet's contact, and association labels name each link's role, which segments, workflows and custom reports can filter on. Two deals double the pipeline, and a typed name cannot be joined to the vet's record.",
   "w": [
    "Two deals count one placement twice in pipeline and win rates.",
    "",
    "A typed name breaks when spelled differently and cannot be joined to the vet's record.",
    "Copies drift apart and double the pipeline."
   ],
   "s": "https://knowledge.hubspot.com/object-settings/create-and-use-association-labels",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-06"
   ]
  },
  {
   "id": "gdb-crm-07",
   "t": "crmadmin",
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
   "q": "A new HubSpot pipeline still has the default stage probabilities. Why does that matter?",
   "o": [
    "They only set the colors and order of the board's columns",
    "HubSpot ignores them once a deal is closed",
    "The weighted amount uses them, so it reflects guesses",
    "They decide which rep owns each new deal"
   ],
   "a": [
    2
   ],
   "e": "HubSpot multiplies each stage's total by its probability to show the weighted amount. With made-up probabilities the weighted pipeline is made up too. Set each stage's probability from the share of past deals in that stage that closed won.",
   "w": [
    "Probabilities drive the weighted amount, not the look of the board.",
    "Closed stages sit at 100% or 0%; the problem is the open stages.",
    "",
    "Owners come from the owner property or a rotation, not from probabilities."
   ],
   "s": "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-07"
   ]
  },
  {
   "id": "gdb-crm-08",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Campaign A went to 10,000 people: 9,800 were delivered, 4,410 opened and 490 clicked. In HubSpot's terms, what are its open rate, click rate and click-through rate?",
   "o": [
    "44%, 4.9% and 11%",
    "45%, 5% and 11%",
    "45%, 11% and 5%",
    "45%, 5% and 5%"
   ],
   "a": [
    1
   ],
   "e": "HubSpot divides open rate and click rate by emails delivered: 4,410 / 9,800 = 45% and 490 / 9,800 = 5%. Its click-through rate divides clicks by opens: 490 / 4,410 = 11.1%. Other tools call that last one the click-to-open rate.",
   "w": [
    "These divide by emails sent; HubSpot uses emails delivered for open rate and click rate.",
    "",
    "Click rate and click-through rate are swapped.",
    "HubSpot's click-through rate uses opens as its base, not delivered emails."
   ],
   "s": "https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-08"
   ]
  },
  {
   "id": "gdb-crm-09",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "After a list change, the open rate rises from 22% to 41%, but clicks per delivered email stay at 2%. What is the best first explanation?",
   "o": [
    "Click tracking broke during the list change",
    "HubSpot's bot filtering was switched on",
    "The new subject lines are far more interesting",
    "More recipients now use Apple Mail, which hides real opens"
   ],
   "a": [
    3
   ],
   "e": "Apple's Mail Privacy Protection keeps senders from seeing whether a message was opened, and images loaded by a privacy proxy or a scanner count as opens. If people were really reading more, clicks would usually move too. Check the share of Apple Mail recipients and whether bot filtering settings changed.",
   "w": [
    "Broken click tracking would drop clicks toward zero, not hold them at 2%.",
    "Bot filtering removes machine opens, so the open rate would fall, not rise.",
    "Subject lines that win real readers usually lift clicks as well.",
    ""
   ],
   "s": "https://support.apple.com/guide/iphone/use-mail-privacy-protection-iphf084865c7/ios",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-09"
   ]
  },
  {
   "id": "gdb-crm-10",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Which contact is still eligible for the next HubSpot marketing email?",
   "o": [
    "One whose last email hard bounced",
    "One who unsubscribed from all marketing email",
    "One whose last email soft bounced",
    "One that HubSpot lists as a global bounce"
   ],
   "a": [
    2
   ],
   "e": "HubSpot treats a soft bounce as a temporary problem, and the contact stays eligible. After a hard bounce, HubSpot drops the contact from future marketing emails to protect the sender's reputation, and a global bounce (hard bounces in 3 or more HubSpot accounts) blocks it in every account. An unsubscribed contact has opted out.",
   "w": [
    "A hard bounce usually means a permanent error, so HubSpot stops marketing email to that contact.",
    "An unsubscribe is an opt-out; sending again ignores the person's choice.",
    "",
    "A global bounce blocks the contact across all HubSpot accounts."
   ],
   "s": "https://knowledge.hubspot.com/marketing-email/what-is-the-difference-between-a-hard-bounce-and-a-soft-bounce",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-10"
   ]
  },
  {
   "id": "gdb-crm-11",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A webinar invitation went to 10,000 people. Which number best shows whether it worked?",
   "o": [
    "Registrations per delivered email, against a past invite",
    "Open rate out of delivered emails",
    "Clicks out of opens, which HubSpot calls click-through rate",
    "Total emails sent that day"
   ],
   "a": [
    0
   ],
   "e": "The invitation's job is registrations, so count them per delivered email and compare with a baseline, such as a similar past invite or a holdout. Opens are unreliable since Apple's privacy change, and clicks out of opens inherit that error. Emails sent measure effort, not effect.",
   "w": [
    "",
    "Opens include machine opens, so they overstate interest.",
    "With opens as its base, this rate inherits the errors in opens.",
    "The number sent says nothing about whether people came."
   ],
   "s": "https://knowledge.hubspot.com/marketing-email/analyze-your-marketing-email-campaign-performance",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-11"
   ]
  },
  {
   "id": "gdb-crm-12",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "You want a renewal opportunity created for every contract 120 days before it ends. Which kind of flow fits?",
   "o": [
    "A record-triggered flow on the contract",
    "A screen flow that a CSM runs",
    "A platform event-triggered flow",
    "A schedule-triggered flow that runs nightly"
   ],
   "a": [
    3
   ],
   "e": "A schedule-triggered flow runs at a time and frequency you set, so each night it can find contracts ending in 120 days with no renewal and create one. A record-triggered flow runs only when its records are created, edited or deleted, and nothing edits a contract as its end date nears. A screen flow depends on someone remembering to run it.",
   "w": [
    "It fires only when the contract is created, edited or deleted, not as time passes.",
    "It needs a person to run it, which is the step that gets forgotten.",
    "It runs when a platform event message arrives, and no event marks 120 days before an end date.",
    ""
   ],
   "s": "https://trailhead.salesforce.com/content/learn/modules/flow-basics/get-started-with-flows",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-12"
   ]
  },
  {
   "id": "gdb-crm-13",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Renewals and new business follow different stages but must still appear in one pipeline report. What do you set up in Salesforce?",
   "o": [
    "A second custom object named Renewal, linked to Account",
    "A Renewal record type with its own sales process",
    "A separate Salesforce org for renewals",
    "A text field where reps type 'renewal'"
   ],
   "a": [
    1
   ],
   "e": "Each record type gives one object its own sales process (the stages it may use), picklist values and page layout. Renewals stay opportunities, so pipeline reports, forecasts and integrations still see them. A custom object or a second org would split the pipeline, and free text cannot drive stages.",
   "w": [
    "A custom object leaves forecasting and opportunity reports, so the pipeline splits.",
    "",
    "A second org splits every report and doubles the admin work.",
    "Free text gets misspelled and cannot change which stages are allowed."
   ],
   "s": "https://trailhead.salesforce.com/content/learn/projects/create-an-opportunity-record-type-for-npsp/get-to-know-opportunity-record-types",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-13"
   ]
  },
  {
   "id": "gdb-crm-14",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions",
    "analyst"
   ],
   "imp": {
    "solutions": "more",
    "analyst": "less"
   },
   "q": "To find contracts ending in the next 90 days that have no renewal opportunity, which approach is right?",
   "o": [
    "Check for a renewal naming that contract",
    "Check for a renewal on the same account",
    "List renewals that close in the next 90 days",
    "Inner join contracts to their renewals"
   ],
   "a": [
    0
   ],
   "e": "The test must be per contract: keep each contract ending in the window for which no renewal opportunity names it, with NOT EXISTS or a LEFT JOIN that keeps unmatched rows. Checking by account hides an account's second contract. Listing renewals shows what exists, not what is missing, and an inner join drops exactly the contracts you are looking for.",
   "w": [
    "",
    "An account with two contracts looks covered when only one has a renewal.",
    "That lists renewals that exist, not the contracts that have none.",
    "An inner join keeps only contracts that have a renewal, the opposite of what you need."
   ],
   "s": "https://www.postgresql.org/docs/current/tutorial-join.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-14"
   ]
  },
  {
   "id": "gdb-crm-15",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "You will load 180,000 opportunities with 60 fields into Salesforce, and reload them twice during testing. Which tool fits Salesforce's own guidance?",
   "o": [
    "The Data Import Wizard in Setup",
    "One REST API call per record",
    "Data Loader using Bulk API 2.0",
    "Inline edits in a list view"
   ],
   "a": [
    2
   ],
   "e": "Salesforce's guide points to the import wizard for under 50,000 records on supported objects with fewer than 50 fields, and to Data Loader for bigger, repeated or complex loads. Its limits guide calls any operation over 2,000 records a good candidate for Bulk API 2.0. One REST call per record would spend 180,000 API calls on each load.",
   "w": [
    "The wizard is meant for under 50,000 records and fewer than 50 fields.",
    "One call per record burns the daily API allocation; bulk jobs batch the work.",
    "",
    "List views edit a few records by hand; they cannot load 180,000."
   ],
   "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-15"
   ]
  },
  {
   "id": "gdb-crm-16",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Why keep each record's old ID in an external ID field during a CRM move?",
   "o": [
    "Reloads update matches instead of adding duplicates",
    "Salesforce requires one on every object",
    "It makes each load several times faster",
    "It hides old data from users"
   ],
   "a": [
    0
   ],
   "e": "With the old ID stored as an external ID, an upsert (update a match, insert the rest) makes a second or third load safe, and child records such as contacts can find their parent account by the old ID. It also lets anyone trace each record back to the old tool. It is a design choice, not a Salesforce rule.",
   "w": [
    "",
    "Salesforce does not require external IDs; they are a design choice.",
    "Speed comes from bulk loading, not from the ID field.",
    "The field shows the old ID; it hides nothing."
   ],
   "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-16"
   ]
  },
  {
   "id": "gdb-crm-17",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "After the final load, record counts match, but open pipeline is $255,000 lower than in the old tool. Which cause fits best?",
   "o": [
    "Users have not logged in to the new CRM since the cutover",
    "The new report uses a summary format",
    "Some old statuses were mapped to a closed stage",
    "The new CRM rounds every amount down"
   ],
   "a": [
    2
   ],
   "e": "Matching counts with a lower open total point to deals that arrived, but not as open: a status such as 'Contract sent' mapped to Closed Won leaves the open pipeline. Check the stage map against the old statuses, fix it, and reload those deals by their old IDs. Rounding would not explain a 3% gap.",
   "w": [
    "Logins do not change stored amounts.",
    "The format changes the layout, not the total.",
    "",
    "Rounding moves totals by cents per record, not by $255,000."
   ],
   "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_data_loader.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-17"
   ]
  },
  {
   "id": "gdb-crm-18",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "q": "Gong attached a call to the wrong opportunity on an account with two open deals. Why does this happen?",
   "o": [
    "It picks the open deal with activity nearest the call",
    "It always picks the opportunity created most recently",
    "It attaches calls to closed deals first",
    "It asks the rep to choose the deal each time"
   ],
   "a": [
    0
   ],
   "e": "Gong's help says that once a call is linked to an account, it looks at the account's open opportunities and picks the one with an activity date closest to the call date. With two open deals, the call can land on the wrong one. Check the link before trusting per-deal call counts.",
   "w": [
    "",
    "Gong uses activity dates, not the date a deal was created.",
    "Gong looks at open opportunities only.",
    "The matching is automatic; no one is asked."
   ],
   "s": "https://help.gong.io/docs/associating-salesforce-accounts-and-leads-to-calls",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-18"
   ]
  },
  {
   "id": "gdb-crm-19",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "q": "A nightly job pulls every Gong call one by one and starts failing with HTTP 429 after a few hours. What is the fix?",
   "o": [
    "Add more API keys, because each one gets its own limit",
    "Retry each failed request at once, in a loop",
    "Pull transcripts instead of call records",
    "Pull only what changed, and wait as Retry-After says"
   ],
   "a": [
    3
   ],
   "e": "By default Gong allows 3 requests per second and 10,000 per 24 hours, shared by all of the company's keys and integrations, and it rejects requests over the limit with 429 and a Retry-After header. Pulling only what changed cuts the requests, and waiting the Retry-After seconds avoids more rejections.",
   "w": [
    "All keys share one company limit, so more keys do not help.",
    "Retrying at once keeps hitting the limit and wastes the day's quota.",
    "Transcripts count against the same limit and are larger.",
    ""
   ],
   "s": "https://help.gong.io/apidocs",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-19"
   ]
  },
  {
   "id": "gdb-crm-20",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "q": "For a weekly forecast pre-read, which flag from call data helps a sales manager most?",
   "o": [
    "Total minutes talked this quarter, by rep",
    "Average call length across all open deals",
    "A Commit deal with no call with the buyer in 14 days",
    "Number of words the rep spoke per call"
   ],
   "a": [
    2
   ],
   "e": "A Commit deal with no recent buyer contact is a concrete risk the manager can act on in the call. Totals and averages of talk time mix good and bad deals and do not say what to do. Tie each flag to a rule the sales leader agreed, and link it to the record.",
   "w": [
    "Talk time by rep says nothing about any one deal.",
    "An average across deals hides the deal at risk.",
    "",
    "Word counts measure style, not the deal's chances."
   ],
   "s": "https://lattice.com/job?gh_jid=8979936002",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-20"
   ]
  },
  {
   "id": "gdb-crm-21",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "A posting lists 'WinIT, Salesforce, or Deltek Vantagepoint'. Which statement about Vantagepoint is right?",
   "o": [
    "An ERP for architecture, engineering and consulting firms",
    "Deltek's ERP for government contracting, aerospace and defense",
    "A free federal database of contract awards",
    "A Salesforce-based CRM for small federal sellers"
   ],
   "a": [
    0
   ],
   "e": "Deltek describes Vantagepoint as an ERP built for architecture, engineering and consulting firms, with CRM and pipeline features next to projects, staffing and billing. Deltek's ERP for government contracting is Costpoint, and the Salesforce-based CRM for small contractors is TechnoMile's WinIt.",
   "w": [
    "",
    "That describes Costpoint.",
    "That describes public award databases, which are not Deltek products.",
    "That describes TechnoMile's WinIt."
   ],
   "s": "https://www.deltek.com/products/erp/vantagepoint/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-21"
   ]
  },
  {
   "id": "gdb-crm-22",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Leadership wants the monthly gate review to run straight from the CRM. Which first report helps most?",
   "o": [
    "Average PWin across the whole pipeline",
    "Logins per user over the last year",
    "All opportunities ever created, by agency",
    "Due opportunities with a missing or stale gate field, by owner"
   ],
   "a": [
    3
   ],
   "e": "The review fails when records are incomplete or out of date, so a list of what is missing, sent to each owner before the review, fixes the cause. Averages and totals do not say which records to fix, and logins measure presence, not data quality.",
   "w": [
    "An average hides which records are incomplete.",
    "Logins show who visited, not whether records are right.",
    "A list of everything says nothing about readiness.",
    ""
   ],
   "s": "https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-22"
   ]
  },
  {
   "id": "gdb-crm-23",
   "t": "crmadmin",
   "topics": [
    "crmadmin"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Your company is a subcontractor with a 30% share of a $10 million opportunity at 50% PWin. What should it count in its weighted pipeline?",
   "o": [
    "$5,000,000",
    "$1,500,000",
    "$3,000,000",
    "$10,000,000"
   ],
   "a": [
    1
   ],
   "e": "Our share is 30% of $10 million, which is $3 million, and weighting it by a 50% PWin gives $1.5 million. Weighting multiplies an amount by a probability, as a stage probability does in a CRM. Counting the whole opportunity overstates the pipeline more than 6 times.",
   "w": [
    "That weights the whole value by PWin but ignores the 30% share.",
    "",
    "That is our share before weighting by PWin.",
    "That is the whole opportunity, unweighted and not our share."
   ],
   "s": "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-23"
   ]
  },
  {
   "id": "gdb-training-01",
   "t": "training",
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
   "q": "After a training on a new invoice approval screen, which measure tells you about Kirkpatrick Level 3, behavior?",
   "o": [
    "An average of 4.6 out of 5 on the survey at the end of the session",
    "92% of answers correct on the quiz at the end of the session",
    "Trained approvers who used the new screen at work in the next 30 days",
    "Days to collect a payment fell from 48 to 41 in the quarter after the training ended"
   ],
   "a": [
    2
   ],
   "e": "Level 3 asks whether people do the new thing at work, and use of the trained feature by the trained people, after the session, measures that. The survey is Level 1 (reaction), the quiz Level 2 (learning), and days to collect a payment is Level 4 (results).",
   "w": [
    "A survey measures reaction, Level 1: whether they found it useful.",
    "A quiz measures learning, Level 2: whether they can recall it or do it in class.",
    "",
    "That is a business result, Level 4, and things other than the training can move it."
   ],
   "s": "https://www.kirkpatrickpartners.com/the-kirkpatrick-model/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-01"
   ]
  },
  {
   "id": "gdb-training-02",
   "t": "training",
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
   "q": "A customer asks you to \"train all 60 caseworkers on the new note tool next month.\" Following the Kirkpatrick model, what do you agree on first?",
   "o": [
    "The agenda, the slides, the breaks and the length of each of the sessions",
    "The result they want, such as less time on notes, and what staff must do",
    "The survey questions to ask people at the end of each session",
    "The video tool and the folder for the recordings"
   ],
   "a": [
    1
   ],
   "e": "Kirkpatrick Partners says to start with Level 4, the results, and plan back to the behaviors and the training that produce them. Knowing the result also tells you which tasks to teach first and what to measure afterward.",
   "w": [
    "The agenda comes from the goal; without the goal you may teach the wrong tasks.",
    "",
    "A survey measures reaction only, and you write it once you know what you are teaching.",
    "Tools matter, but they don't decide what the session must achieve."
   ],
   "s": "https://www.kirkpatrickpartners.com/the-kirkpatrick-model/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-02"
   ]
  },
  {
   "id": "gdb-training-03",
   "t": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "support": "more"
   },
   "q": "Twenty minutes into a remote session, you have shown how to schedule a payment. Which check tells you best that people can do it?",
   "o": [
    "Ask \"Any questions so far?\" and wait ten seconds before you go on",
    "Run a poll that asks \"Do you feel ready to do this on your own?\"",
    "Ask the most senior person in the room to sum up all the steps for the group",
    "Have everyone schedule a payment on a practice invoice, then post its number"
   ],
   "a": [
    3
   ],
   "e": "Doing the task is the only check that shows skill, and the chat shows you who hasn't finished, so you can help them. It also lets quiet people show progress without speaking.",
   "w": [
    "Silence after \"any questions?\" tells you nothing, least of all with cameras off.",
    "A confidence poll is useful, but it measures how people feel, not whether they can do it.",
    "One person summing up shows only that one person followed.",
    ""
   ],
   "s": "https://www.kirkpatrickpartners.com/the-kirkpatrick-model/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-03"
   ]
  },
  {
   "id": "gdb-training-04",
   "t": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "support": "more"
   },
   "q": "You will run a hands-on training in Microsoft Teams for 25 customer staff, who must talk, share their screens and practice in small groups. Which format fits, as of December 2026?",
   "o": [
    "A Teams meeting, with breakout rooms for the practice",
    "A Teams town hall, so the session is easy to record",
    "A Teams live event, the format built for large trainings",
    "A Zoom webinar, with the attendees in listen-only mode"
   ],
   "a": [
    0
   ],
   "e": "A meeting lets everyone use voice, video, chat and screen sharing, and it has breakout rooms. Town hall attendees can't turn on their mics or cameras or chat with each other. Teams live events retired on June 30, 2026, and town halls replaced them.",
   "w": [
    "",
    "Town hall attendees can watch and use Q&A, but can't turn on mics or cameras, so they can't practice with you.",
    "Live events retired on June 30, 2026; Microsoft moved them to town halls.",
    "Zoom webinar attendees join view-only, in listen-only mode, so they can't share their screens."
   ],
   "s": "https://support.microsoft.com/en-US/teams/meetings/switch-from-microsoft-teams-live-events-to-town-halls",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-04"
   ]
  },
  {
   "id": "gdb-training-05",
   "t": "training",
   "topics": [
    "training"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A competitor tells buyers \"we're 30% cheaper.\" Which battle card entry follows the fact, impact, act advice?",
   "o": [
    "\"Their product is outdated and their support is slow. Say this early in every single call.\"",
    "\"Offer 20% off as soon as price comes up, so that we don't lose the deal to them.\"",
    "\"Their price leaves out setup and training. Ask buyers to compare year-1 total cost.\"",
    "\"Don't discuss price at all. Move the call to our product roadmap instead.\""
   ],
   "a": [
    2
   ],
   "e": "It states a fact the buyer can check, says why it matters to them (the total cost), and tells the seller what to do. Klue, a vendor of battle card software, recommends that structure; it is vendor guidance, not a standard.",
   "w": [
    "That is fear, uncertainty and doubt (FUD) with no proof, and buyers can tell.",
    "A discount answers before you know what the buyer compares, and it teaches buyers to ask for one.",
    "",
    "Dodging the price looks evasive, and the buyer will compare prices anyway."
   ],
   "s": "https://klue.com/blog/competitive-battlecards-101",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-05"
   ]
  },
  {
   "id": "gdb-renewals-01",
   "t": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "You take over a book of 30 accounts. Four of them are in the exhibit. Which two do you meet in your first week?",
   "x": "Account | ARR | Renewal | Health\nAlder | $400,000 | in 9 months | yellow, asked about a new team\nBrook | $90,000 | in 70 days | red, champion left\nCrest | $40,000 | in 30 days | green, paperwork already sent\nDune | $250,000 | in 11 months | green",
   "o": [
    "Alder and Dune, the two largest accounts in the book",
    "Brook and Alder: the riskiest one near renewal, and the largest",
    "Brook and Crest, the two accounts with the nearest renewals",
    "Crest and Dune, the two green accounts, to start with easy wins"
   ],
   "a": [
    1
   ],
   "e": "Sort on renewal date, revenue and health together. Brook is red, lost its champion and renews in 70 days, so it can't wait. Alder is the largest account and yellow, with a question about a new team. Crest is small, green and already in paperwork, so an email covers it.",
   "w": [
    "Dune is green and renews in 11 months; size alone doesn't make it urgent, and this leaves Brook at risk.",
    "",
    "Crest's renewal is already moving and it is green, so a check-in email is enough this week.",
    "Green accounts are the least urgent; this skips both the risk and the largest account."
   ],
   "s": "https://jobs.dayforcehcm.com/en-US/pennfostercarrus/PENNFOSTERGROUPCAREERSITE/jobs/4688",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-01"
   ]
  },
  {
   "id": "gdb-renewals-02",
   "t": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Renewal is in 120 days. Your champion meets you every week and the daily users are active, but you have never spoken to the vice president who signs. What do you do now?",
   "o": [
    "Nothing yet; the renewals manager will reach procurement 60 days out",
    "Email the vice president the renewal quote now, so that there are no surprises",
    "Ask the champion to set up a short results review with the vice president",
    "Ask the daily users to write to the vice president about the product"
   ],
   "a": [
    2
   ],
   "e": "The person who signs needs to see the value before the renewal talk, and the champion is the right person to open that door. A results review in the vice president's terms also gives you a second senior contact, so the account doesn't rest on one person.",
   "w": [
    "At 60 days the vice president would hear about the product for the first time, in a price talk.",
    "A quote is not a relationship, and sending it over the champion's head can hurt trust.",
    "",
    "Users can be proof, but asking them to lobby an executive is awkward and doesn't build your contact."
   ],
   "s": "https://www.usergems.com/solutions/customer-success",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-02"
   ]
  },
  {
   "id": "gdb-renewals-03",
   "t": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Your whitespace table shows $715,000 a year in programs your clients don't buy yet. Your manager asks what to put in the forecast. What do you say?",
   "o": [
    "All $715,000, because every client could in theory buy every program",
    "Only the gaps that passed a fit check and have a person, a need and a date",
    "Nothing at all, because whitespace rarely turns into revenue within a year",
    "Half of it, as a fair guess at how much of the upsell will close"
   ],
   "a": [
    1
   ],
   "e": "Whitespace is potential at list price, not pipeline. A gap belongs in the forecast only after you check fit and qualify it: a person with a need, a budget and a time frame. The rest stays in the table as a target list for you, sales and marketing.",
   "w": [
    "List price for every gap assumes every client wants and can pay for everything, so the forecast would be far too high.",
    "",
    "Whitespace is where upsell comes from; once a gap is qualified, it belongs in the forecast.",
    "A flat share is a guess, not a forecast; nothing says half of it will close."
   ],
   "s": "https://support.gainsight.com/gainsight_nxt/Customer_Success_Qualified_Leads_(CSQL)/About/Overview_of_CSQL",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-03"
   ]
  },
  {
   "id": "gdb-renewals-04",
   "t": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "On a check-in call, a client's benefits lead says they are adding 1,200 employees in two new states next year, and asks whether your parenting program could cover them. Sales owns new programs. What do you do?",
   "o": [
    "Quote a price for the parenting program while you are still on the call",
    "Tell them to bring it up at next year's renewal, when all the terms are open",
    "Send them the program brochure today and leave the next step up to them",
    "Ask about timing, who decides and budget, then loop in the account executive"
   ],
   "a": [
    3
   ],
   "e": "This is a customer success qualified lead: a need the client raised. Qualify it lightly (timing, decision maker, budget), then hand it to the owner of new sales with your notes, and stay in for the adoption side. In Gainsight's setup, such a lead gets a sales counterpart as its owner.",
   "w": [
    "Price is the account executive's job, and a number said on the call becomes the client's anchor.",
    "Waiting a year risks the client finding another vendor for the new employees.",
    "A brochure with no follow-up loses the lead and what you learned on the call.",
    ""
   ],
   "s": "https://support.gainsight.com/gainsight_nxt/Customer_Success_Qualified_Leads_(CSQL)/About/Overview_of_CSQL",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-04"
   ]
  },
  {
   "id": "gdb-renewals-05",
   "t": "renewals",
   "topics": [
    "renewals"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A REALTOR association's contract with you ends June 30. Its budget year starts July 1, the board sets the budget at its March meeting, and staff can't sign without board approval. When should your renewal case reach the staff?",
   "o": [
    "Before the March board meeting, in time for staff to add it to the budget",
    "In May, 60 days before the contract ends, the same as for your other customers",
    "In late June, after the board's last meeting before the end date",
    "Only once the board has put the contract out in a request for proposals"
   ],
   "a": [
    0
   ],
   "e": "Plan back from the decision, not from the contract end date. If the budget is set in March, a case that arrives in May is too late to change it, and the board may not meet again before June 30. Lone Wolf's posting asks for exactly this: risks surfaced early, with governance processes, budget cycles and formal reviews in mind.",
   "w": [
    "",
    "By May the budget is set, so a price change or a risk can't be fixed in time.",
    "After that meeting, nothing can be approved until the next one, which comes after the contract ends.",
    "Waiting for a request for proposals means you have already lost the chance to renew without a contest."
   ],
   "s": "https://jobs.lever.co/lwolf/fea7dc03-ad94-4b84-91f7-8e2f93b50ace",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-05"
   ]
  },
  {
   "id": "gdb-legacy-01",
   "t": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "During discovery for one client, the contract says recovery reports go out monthly. The legacy platform's send log shows a report every Monday for the past 2 years. What do you put in the requirements?",
   "o": [
    "Monthly, because the signed contract overrides whatever the old platform happened to do.",
    "Weekly, because the send log shows what the client really receives and relies on.",
    "Both facts with their sources, and a question to the client with an owner and a date.",
    "Nothing yet, and leave reports out of the requirements until the client raises them again."
   ],
   "a": [
    2
   ],
   "e": "Discovery records what each source says and where it came from. The log shows the practice and the contract shows the promise, and only the client can say which one the new platform should follow. A logged question with an owner and a date keeps the decision from being lost.",
   "w": [
    "The client may have asked for weekly reports and now depend on them. Choosing for them risks a surprise after go-live.",
    "The log shows what happens, not what was agreed. Weekly reports may cost more or differ from a contract term, so the client must confirm.",
    "",
    "A known disagreement that nobody tracks becomes a missing report after go-live. Discovery exists to catch exactly this."
   ],
   "s": "https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-01"
   ]
  },
  {
   "id": "gdb-legacy-02",
   "t": "legacymove",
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
   "q": "After a test load, the row counts per client match the legacy system for every client. What does that prove?",
   "o": [
    "That no rows were lost or duplicated, so the load can be signed off.",
    "Little on its own: a missing row and a duplicated row cancel out in a count.",
    "That the amounts are right too, because each row carries its own amount.",
    "That the field map is complete, because every source row found a target."
   ],
   "a": [
    1
   ],
   "e": "A count is the weakest check. One row missing and another loaded twice leave the count unchanged. Compare sums of the money columns by the same groups, look for keys on only one side or more than once, and have a person check a sample; tools such as AWS DMS validation compare row by row for the same reason.",
   "w": [
    "A count cannot see a missing row that a duplicate offsets, or rows filed under the wrong client.",
    "",
    "A row can arrive with a wrong amount, such as a misread packed decimal, while the count stays the same.",
    "A row can arrive with fields left empty or wrongly defaulted. Counts say nothing about the fields."
   ],
   "s": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-02"
   ]
  },
  {
   "id": "gdb-legacy-03",
   "t": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "A clinic's export holds two rows for Maria Lopez, born 1984-03-09, with different addresses, phones and old chart numbers. The target EHR skips rows with the same first name, last name and date of birth as duplicates by default, and its imports cannot be removed. What should your load do?",
   "o": [
    "Nothing special: the import skips one of the rows, which is what the vendor intends.",
    "Merge them into one patient before the import, since the name and date of birth agree.",
    "Put the pair on a review list for the clinic before the load, and report every row the import skips.",
    "Change one row's date of birth by a day, so that the import accepts both rows."
   ],
   "a": [
    2
   ],
   "e": "Only the clinic can say whether these are one person or two. Review the pair before the load, and return the list of skipped rows to the clinic, because nothing can be fixed by removing the import afterward.",
   "w": [
    "The skipped row may be a different patient, whose chart would then be missing without anyone knowing.",
    "Different addresses, phones and chart numbers suggest two people. Merging them risks a patient overlay.",
    "",
    "Changing a patient's identity data to get past a check corrupts the record and breaks later matching."
   ],
   "s": "https://support.drchrono.com/help/360024272832",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-03"
   ]
  },
  {
   "id": "gdb-legacy-04",
   "t": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "Your matcher links pairs automatically at a score of 11 or more and sends 6 to 10 to a person. To shorten the review list, a teammate proposes linking automatically at 8 or more. Which error becomes more common?",
   "o": [
    "False positives: more pairs of different people are linked, and one patient's data lands in another's record.",
    "False negatives: more records of the same person stay apart as duplicates in the new system.",
    "Neither, because the scores of the pairs stay the same and only the person who checks them changes.",
    "Blocking errors: fewer candidate pairs are found, so some true matches are never compared at all."
   ],
   "a": [
    0
   ],
   "e": "Pairs scoring 8 to 10 were uncertain, which is why a person reviewed them. Linking them automatically turns some of them into false positives, and each one writes a patient's data into another's record, which the Sequoia Project calls an overlay. Duplicates go down, overlays go up.",
   "w": [
    "",
    "Lowering the link threshold links more pairs, not fewer, so duplicates fall.",
    "The scores stay the same, but pairs scoring 8 to 10 now merge with nobody checking them, and some are two people.",
    "Blocking decides which pairs get compared at all. The threshold acts after the comparison."
   ],
   "s": "https://sequoiaproject.org/wp-content/uploads/2018/06/The-Sequoia-Project-Framework-for-Patient-Identity-Management-v31.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-04"
   ]
  },
  {
   "id": "gdb-legacy-05",
   "t": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A mainframe claims file was sent by FTP in text mode, which converted EBCDIC to ASCII. Claim numbers and names read correctly, but every paid amount fails to decode. What happened?",
   "o": [
    "The file uses code page 1047, not 037, so the numbers map to the wrong characters.",
    "The amounts are packed decimal: their bytes hold digits, and the text conversion changed them.",
    "The copybook's V puts an implied decimal point in each amount, so all are off by 100.",
    "The file has variable-length records, so every amount starts 4 bytes later than expected."
   ],
   "a": [
    1
   ],
   "e": "A text-mode transfer maps every byte through an EBCDIC to ASCII table. That is right for text fields and wrong for packed decimal bytes, which hold two digits each. Send the file in binary and decode each field by its type from the copybook.",
   "w": [
    "A wrong code page changes a few punctuation characters in text. It would not break every number while leaving names intact.",
    "",
    "An implied decimal shifts the value by a power of 10. The bytes would still decode, just to a number 100 times too big.",
    "A 4-byte shift would garble the names and claim numbers too, not only the amounts."
   ],
   "s": "https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari09.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-05"
   ]
  },
  {
   "id": "gdb-legacy-06",
   "t": "legacymove",
   "topics": [
    "legacymove"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A copybook says `05 ADJ-AMT PIC S9(5)V99 COMP-3.` The field's 4 bytes are `00 12 34 5D`. What value does it hold?",
   "o": [
    "+123.45",
    "-12345",
    "-1234.5",
    "-123.45"
   ],
   "a": [
    3
   ],
   "e": "Split the bytes into half bytes: 0 0 1 2 3 4 5 D. The last one is the sign, and D means minus, so the digits are 0012345. V99 puts the last 2 digits after an implied decimal point: -00123.45, which is -123.45.",
   "w": [
    "The last half byte, D, is the sign, and D means minus.",
    "The V99 in the PIC clause puts 2 implied decimal places in the field.",
    "The digits are 0012345, and 2 of them go after the point: 00123.45, not 1234.5.",
    ""
   ],
   "s": "https://www.ibm.com/docs/en/SS6SG3_6.4.0/pg/concepts/cpari20e.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-06"
   ]
  },
  {
   "id": "gdb-events-01",
   "t": "events",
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
   "q": "A Monday web release sends Account Created from the browser after the form, while the server still sends it when the account row is saved. What happens to daily sign-ups, and how do you spot it?",
   "o": [
    "Web sign-ups about double; look for 2 Account Created events per user under a second apart",
    "Sign-ups fall, because the analytics tool drops the server copy",
    "Nothing changes, because the tool merges events that share a name",
    "Sign-ups double on every platform, the apps included"
   ],
   "a": [
    0
   ],
   "e": "Two places now send the same event for one action, so every web sign-up is counted twice. The copies share a user and a name and arrive moments apart, which a check for repeats finds. Send the event from one place, the server, and give each event an id so the pipeline can drop copies.",
   "w": [
    "",
    "Nothing drops the server copy; both copies arrive.",
    "Analytics tools keep every event they receive; a shared name does not merge two events into one.",
    "Only the web release changed, so the apps still send one event."
   ],
   "s": "https://segment.com/docs/protocols/tracking-plan/best-practices/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-01"
   ]
  },
  {
   "id": "gdb-events-02",
   "t": "events",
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
   "q": "After an app update, GA4 shows two events, plan_selected and Plan_Selected, where there used to be one. What happened, and what is the effect?",
   "o": [
    "GA4 merges names that differ only in case, so the total is still right",
    "Names are case sensitive, so one action is split across two events and each report undercounts",
    "GA4 rejects names with capital letters, so the Plan_Selected events are lost",
    "Plan_Selected is a reserved name, so GA4 renamed the new events"
   ],
   "a": [
    1
   ],
   "e": "GA4 event names are case sensitive: `plan_selected` and `Plan_Selected` are two different events. Any report or key event built on one name now misses the other part. Fix the name in the app, and add the two together for the days in between.",
   "w": [
    "GA4 keeps names exactly as sent; it does not merge different cases.",
    "",
    "Capital letters are allowed: a name must start with a letter and use letters, numbers and underscores.",
    "Reserved names are ones like page_view and session_start, not this one."
   ],
   "s": "https://support.google.com/analytics/answer/13316687",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-02"
   ]
  },
  {
   "id": "gdb-events-03",
   "t": "events",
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
   "q": "In live data, 3% of Account Created events lack the required plan property. All of them come from an older iOS release that many users still run. Which check finds this soonest?",
   "o": [
    "A build check that compares the tracking calls in the code with the plan",
    "A DebugView session on the newest build of the app",
    "A check of live events against the plan, such as Protocols violations or Observe",
    "A monthly review of the sign-up dashboard with product"
   ],
   "a": [
    2
   ],
   "e": "The fault is in a release that is already on phones, so only a check on the incoming data sees it. Segment Protocols raises a violation for each event that breaks the plan, and Amplitude's Observe shows the event as Invalid or Out of Date. Then you can size it by app version and plan the fix.",
   "w": [
    "The current code may be right; the old release that sends the bad events is no longer in the build.",
    "The newest build is not the one sending the bad events.",
    "",
    "A monthly review finds it weeks late, after reports have used the bad data."
   ],
   "s": "https://amplitude.com/docs/data/validate-events",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-03"
   ]
  },
  {
   "id": "gdb-events-04",
   "t": "events",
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
   "q": "Which tracking plan entry for picking a plan on the pricing page is best?",
   "o": [
    "Clicked Pro Plan Button, with no properties",
    "plan_selected_pro, plan_selected_team, and one more event for each plan",
    "Button Click, with button_text (string, optional)",
    "Plan Selected, with plan (string: free, pro or team, required) and source_page (string)"
   ],
   "a": [
    3
   ],
   "e": "An object-action name describes what the user did, and the changing value, the plan, goes in a required property with a fixed list of values. One event then covers every plan, and a new plan adds a value, not a new event. Segment's guidance is to keep changing values out of event names and property keys.",
   "w": [
    "The plan name in the event name makes a new event for every plan and ties the name to one button.",
    "One event per plan breaks every count across plans and grows with each new plan.",
    "A generic click with free text breaks when the button copy changes and says nothing about the plan.",
    ""
   ],
   "s": "https://segment.com/docs/protocols/tracking-plan/best-practices/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-04"
   ]
  },
  {
   "id": "gdb-events-05",
   "t": "events",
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
   "q": "Account Created events in the warehouse are 55% of the same weekday last week. The load finished on time, and new rows in the users table look normal. What is the most likely cause, and the first check?",
   "o": [
    "Fewer people signed up, so tell marketing about the drop",
    "A tracking break: split the count by platform and app version, then check the latest release",
    "The warehouse is late, so wait a day before you look",
    "Duplicates were removed, so the lower count is the correct one"
   ],
   "a": [
    1
   ],
   "e": "The users table is the second source: if accounts are normal, the people are there and the events are not. Splitting by platform and app version shows where the drop sits, and the latest release often explains it, with a renamed event, a consent change or a tag change. A daily volume check against the same weekday is what raises this alert.",
   "w": [
    "The users table shows sign-ups are normal, so the drop is in the tracking.",
    "",
    "The load finished on time, so freshness is not the cause.",
    "Removing duplicates would not cut a normal week by 45%, and the users table would still disagree."
   ],
   "s": "https://amplitude.com/docs/data/validate-events",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-05"
   ]
  },
  {
   "id": "gdb-attrib-01",
   "t": "attribution",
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
   "q": "A $40,000 opportunity had 5 touches: a paid search click, a webinar, an email, a sales call and a direct visit. A U-shaped rule gives 40% to the first touch, 40% to the last, and splits the rest evenly. How much does the webinar get?",
   "o": [
    "$8,000",
    "$16,000",
    "$2,666.67",
    "$4,000"
   ],
   "a": [
    2
   ],
   "e": "The middle touches share the remaining 20%, which is $8,000. There are 3 middle touches (webinar, email, sales call), so each gets $8,000 / 3 = $2,666.67. The first and last touches get $16,000 each, and the 5 shares add up to $40,000.",
   "w": [
    "$8,000 is the whole 20% middle share; three touches split it.",
    "$16,000 is the 40% share of the first or the last touch.",
    "",
    "$4,000 is 10%, as if the 20% were split between 2 touches instead of 3."
   ],
   "s": "https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-01"
   ]
  },
  {
   "id": "gdb-attrib-02",
   "t": "attribution",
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
   "q": "Marketing reports $3.1 million of influenced pipeline, the SDR team $2.4 million and partners $0.9 million. The CRM holds $4.0 million of open pipeline in all. What should you do?",
   "o": [
    "Call it an error: the teams overstated $2.4 million of pipeline",
    "Scale each team down by 4.0 / 6.4 so the three match the CRM total",
    "Report $6.4 million, since the CRM must be missing deals",
    "Explain the overlap, and add a sourced view that adds up to $4.0 million"
   ],
   "a": [
    3
   ],
   "e": "Influenced pipeline counts every deal a team touched, so a deal touched by two or three teams appears in two or three lines, and the sum passes the real total. That is expected, not an error. Show it labeled as overlapping, and next to it a sourced view with one owner per deal, which must add up to the CRM's $4.0 million.",
   "w": [
    "Overlap is how influenced pipeline works; nothing is overstated if each team really touched those deals.",
    "Scaling down invents a split no one agreed on and hides which deals overlap.",
    "The CRM total is the real pipeline; the extra $2.4 million is the same deals counted more than once.",
    ""
   ],
   "s": "https://help.usergems.com/article/usergems-attribution",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-02"
   ]
  },
  {
   "id": "gdb-attrib-03",
   "t": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "q": "In December 2026 a manager asks for a linear attribution view of last quarter's web conversions in GA4. What do you do?",
   "o": [
    "Switch the GA4 reporting model to linear in the property's attribution settings",
    "Build it from the BigQuery export, giving each touch an equal share, and label it as your own model",
    "Use the linear model in Google Ads, which kept the rule-based models",
    "Use last click, which gives the same answer as linear on most paths"
   ],
   "a": [
    1
   ],
   "e": "Google removed the first click, linear, time decay and position-based models from GA4 in November 2023, and from Google Ads in 2023 too, so neither tool has a linear model now. The raw events in the BigQuery export let you build any rule yourself. Label it clearly, since its numbers will differ from the data-driven or last click reports in GA4.",
   "w": [
    "GA4 has offered only data-driven and last click models since November 2023.",
    "",
    "Google Ads dropped the same 4 models in 2023: no new choices from June, and a switch to data-driven from September.",
    "Last click equals linear only on paths with a single touch."
   ],
   "s": "https://support.google.com/analytics/answer/10597962",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-03"
   ]
  },
  {
   "id": "gdb-attrib-04",
   "t": "attribution",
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
   "q": "Retargeting ads show a return on ad spend of 8 in the ad platform. A geographic test turns them off in half of the regions for 4 weeks. The regions with ads sell $30,000 more than the regions without them predict, and the ads cost $60,000. What is the incremental return?",
   "o": [
    "0.5: most sales the platform credits would have happened anyway",
    "8: the platform already counts only the sales its ads caused",
    "2.0: the cost divided by the extra sales",
    "4: the platform's 8 halved, since half the regions had no ads"
   ],
   "a": [
    0
   ],
   "e": "Incremental ROAS is the incremental conversion value divided by the cost: $30,000 / $60,000 = 0.5. The platform's 8 counts every sale after a click or a view, including buyers who would have bought anyway. Under 1, each ad dollar brings back less than a dollar of new sales.",
   "w": [
    "",
    "Platform ROAS credits every sale after an ad touch, including sales that would have happened without the ad.",
    "That turns the ratio upside down: iROAS divides the incremental value by the cost.",
    "Halving the platform figure has no basis; only the lift and the cost from the test give the answer."
   ],
   "s": "https://support.google.com/google-ads/answer/14102986",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-04"
   ]
  },
  {
   "id": "gdb-attrib-05",
   "t": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A customer's VP says your product's sourced pipeline is too low, because their marketing automation tool claims many of the same deals. What is the best reply?",
   "o": [
    "Agree to count any deal your contacts touched as sourced, so the numbers match",
    "Say the other tool's attribution is wrong and should be turned off",
    "Show both rules: sourced means your contact started the deal, while their tool credits any touch",
    "Drop sourced pipeline from the review and show only meetings booked"
   ],
   "a": [
    2
   ],
   "e": "Two tools can both be right because they answer different questions: who started the deal, and who touched it. Put the rules side by side, show sourced and influenced separately, and tie both to cost, as a pipeline-to-spend ratio. UserGems's own help pages call attribution directional and say models will always disagree.",
   "w": [
    "Redefining sourced to match inflates it and breaks the comparison with earlier reviews.",
    "Attacking the customer's tool loses trust and does not settle which question each report answers.",
    "",
    "Hiding the pipeline number dodges the ROI question the customer is asking."
   ],
   "s": "https://help.usergems.com/article/usergems-attribution",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-05"
   ]
  },
  {
   "id": "gdb-attrib-06",
   "t": "attribution",
   "topics": [
    "attribution"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "q": "Google Ads shows 18% fewer conversions this month. The only change: on the 1st, someone cut the click-through conversion window from 30 days to 7. What explains it?",
   "o": [
    "The change rewrote last month's conversions too, so both months fell",
    "Conversions 8 to 30 days after a click no longer count, so the months are not comparable",
    "A shorter click window moves those conversions into the view-through count",
    "Changing the window turned off data-driven attribution for the account"
   ],
   "a": [
    1
   ],
   "e": "The conversion window sets how long after a click a conversion can still be credited. Google Ads applies a change only to conversions recorded from that day on, so last month keeps its 30-day numbers while this month counts only 7 days. Compare months only with the same window, or say that the window changed.",
   "w": [
    "Google Ads applies a new window only going forward; last month is unchanged.",
    "",
    "Click-through and view-through windows are separate settings; one does not feed the other.",
    "The window and the attribution model are separate settings."
   ],
   "s": "https://support.google.com/google-ads/answer/3123169",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-06"
   ]
  },
  {
   "id": "gdb-snowflake-01",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "A dbt model runs AI_CLASSIFY over all 40 million rows of a tickets table every night, and the AI bill has jumped. Which change cuts the cost most?",
   "o": [
    "Classify only the tickets that are new or changed since the last run, and keep the earlier labels.",
    "Move the model to a 4X-Large warehouse, so that the nightly run finishes much sooner.",
    "Switch back to CLASSIFY_TEXT, the older function, because it has no token charge.",
    "Set CORTEX_ENABLED_CROSS_REGION to ANY_REGION, so that a cheaper region does the work."
   ],
   "a": [
    0
   ],
   "e": "Token charges grow with the number of rows sent to the model, so the biggest saving is to stop sending the same 40 million tickets every night. An incremental model classifies only new or changed rows and keeps the labels it already has.",
   "w": [
    "",
    "The model's work bills as tokens, not warehouse time, and Snowflake advises a warehouse no larger than MEDIUM for these queries, so a bigger one only adds cost.",
    "The older functions bill tokens too, and Snowflake says CLASSIFY_TEXT will be deprecated by the end of 2026.",
    "Cross-region inference changes where a request runs, not its price: credits are charged in the requesting region."
   ],
   "s": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql-cost",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-01"
   ]
  },
  {
   "id": "gdb-snowflake-02",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "An analyst whose role cannot SELECT from the HR salary table still sees salary passages in the results of a Cortex Search service built over HR documents. Why?",
   "o": [
    "The analyst's role holds a future grant on the HR schema that nobody noticed.",
    "The service searches with its owner's rights, so it returns whatever it indexed.",
    "The index keeps cached results from an earlier user who did have access.",
    "USAGE on the service also grants SELECT on every table the service reads."
   ],
   "a": [
    1
   ],
   "e": "A Cortex Search service answers with the rights of the role that owns it, so any role with USAGE on the service sees what it indexed. Index only what every querying role may see, filter on an attribute column, or build separate services for separate audiences.",
   "w": [
    "The analyst still cannot SELECT from the table, so a hidden grant is not what lets the passages through.",
    "",
    "Each query reads the index; the problem is what was indexed and with whose rights, not a cache.",
    "The analyst still cannot query the table directly. The service, not a new grant, reads it with its owner's rights."
   ],
   "s": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/query-cortex-search-service",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-02"
   ]
  },
  {
   "id": "gdb-snowflake-03",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "You replace a team's own vector store with Cortex Search. How do you show that retrieval did not get worse?",
   "o": [
    "Ask the team to try some questions in the app for a week and report how it feels.",
    "Check that every search returns 10 results, the default limit, without any errors.",
    "Run one golden set of questions, each with its known right chunks, through both, and compare recall at 5.",
    "Compare the sizes of the two indexes, since the larger index holds more of the content."
   ],
   "a": [
    2
   ],
   "e": "Retrieval quality is measured, not felt: a fixed golden set of real questions with the chunks that answer them, run before and after the change, gives a number such as recall at 5. Read the misses too, because they show whether chunking, filters or missing content caused them.",
   "w": [
    "Impressions from a few questions miss regressions and cannot be repeated after the next change.",
    "Returning results says nothing about whether the right passages are among them.",
    "",
    "Index size says nothing about whether the right chunk comes back for a given question."
   ],
   "s": "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-03"
   ]
  },
  {
   "id": "gdb-snowflake-04",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A provider's Snowflake account is in AWS US East. A new customer's account is in Azure West Europe and wants the provider's tables as a share. What works?",
   "o": [
    "A direct share: the customer runs CREATE DATABASE ... FROM SHARE in its own account.",
    "A listing with Cross-Cloud Auto-Fulfillment, which copies the data to the customer's region.",
    "A reader account for the customer, which lets it query the data with no copy at all.",
    "Giving the customer's users a role in the provider's account, so they query in place."
   ],
   "a": [
    1
   ],
   "e": "A direct share works only between accounts in the same region. A listing with Cross-Cloud Auto-Fulfillment replicates the data product to the consumer's region on a refresh schedule, and the provider pays for the copies. Replicating the database to the provider's own account in that region also works.",
   "w": [
    "Snowflake's docs say a direct share works only with accounts in the same region.",
    "",
    "A reader account is for a consumer with no Snowflake account; this customer has one and wants the data there.",
    "That hands out logins to your own account and its compute; it is not data sharing, and it widens who can sign in."
   ],
   "s": "https://docs.snowflake.com/en/user-guide/data-sharing-intro",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-04"
   ]
  },
  {
   "id": "gdb-snowflake-05",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A provider shares a secure view that keeps rows where `a.snowflake_account = CURRENT_ACCOUNT()`, using a mapping table of customers. A new consumer sees the view but gets 0 rows. The mapping table lists that consumer as `ACME_BANK_PROD`, its account name. What is the most likely cause?",
   "o": [
    "The share needs a few hours to copy the rows into the consumer's account first.",
    "CURRENT_ACCOUNT() returns the account locator, not the account name, so no row matches.",
    "The consumer's warehouse is suspended, so the view returns an empty result set.",
    "A secure view hides all of its rows from a consumer until the provider refreshes it."
   ],
   "a": [
    1
   ],
   "e": "CURRENT_ACCOUNT() returns the account locator, such as XY12345, and CURRENT_ACCOUNT_NAME() returns the name. Store the value the filter compares against, then preview the result with SIMULATED_DATA_SHARING_CONSUMER before telling the customer it is ready.",
   "w": [
    "Within a region nothing is copied: the consumer queries the provider's data directly.",
    "",
    "A suspended warehouse resumes or raises an error; it does not return an empty result.",
    "A secure view shows its rows at once; it hides the view's definition, not the data."
   ],
   "s": "https://docs.snowflake.com/en/sql-reference/functions/current_account",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-05"
   ]
  },
  {
   "id": "gdb-snowflake-06",
   "t": "snowflake",
   "topics": [
    "snowflake"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A customer compares daily row counts of a shared trades table with yours. Each day differs by a few thousand rows, some days up and some down, but the 7-day totals match exactly. What is the likely cause?",
   "o": [
    "The share drops rows at random under heavy load, so the daily counts drift.",
    "Late rows that the provider loaded after the customer had counted those days.",
    "The customer groups by its local date, while your counts group by the UTC date.",
    "A secure view filter that hides some of the customer's rows on each day."
   ],
   "a": [
    2
   ],
   "e": "When the totals match but the daily split moves in both directions, rows are moving between days, not missing. Converting timestamps to a local time zone moves the rows near midnight into the neighboring day. Compare by UTC date, or agree on one time zone, before looking further.",
   "w": [
    "A share does not drop rows: the consumer reads the provider's data directly.",
    "Late rows would make the customer's recent days lower, never higher, and the totals would differ.",
    "",
    "A filter removes rows, so the customer's totals would be lower, not equal."
   ],
   "s": "https://docs.snowflake.com/en/user-guide/data-sharing-intro",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-06"
   ]
  },
  {
   "id": "gdb-signals-01",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A former power user of your product just became head of operations at a company that fits your ideal customer profile and has no owner in the CRM. What is the best first step?",
   "o": [
    "Add the company to a 10-step generic email sequence",
    "Wait until the company visits your pricing page",
    "Have a seller send a personal note naming the past work",
    "Send the contact a survey about why they left their old job"
   ],
   "a": [
    2
   ],
   "e": "A past champion at a company that fits is one of the strongest signals: a known person who already trusts the product. The first step is personal outreach that names the shared history. A generic sequence wastes that trust, and waiting for a website visit gives up the head start.",
   "w": [
    "A generic sequence treats a known fan like a stranger.",
    "Waiting for a weaker signal gives up the head start.",
    "",
    "A survey about the old job does nothing for the new opportunity."
   ],
   "s": "https://www.usergems.com/product/signals",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-01"
   ]
  },
  {
   "id": "gdb-signals-02",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "The main user at one of your customers moves to a company you have never sold to. Which response handles the signal fully?",
   "o": [
    "Flag churn risk at the old customer, open a lead at the new one",
    "Update the contact's company field in the CRM and take no other step",
    "Open a lead at the new company only",
    "Remove the contact from the CRM"
   ],
   "a": [
    0
   ],
   "e": "UserGems describes a departure from a customer as a churn-risk alert. The same move is also a warm lead where the person lands. Handling only one side loses either revenue or a sale.",
   "w": [
    "",
    "Updating the record loses both the risk and the lead.",
    "This misses the churn risk at the customer.",
    "Deleting the contact loses the history that makes the lead warm."
   ],
   "s": "https://www.usergems.com/product/signals",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-02"
   ]
  },
  {
   "id": "gdb-signals-03",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "HubSpot shows 40 website visits from Delta Freight this week, found by reverse IP lookup. What can you safely conclude?",
   "o": [
    "Delta Freight's buying committee is evaluating you",
    "Someone on a network linked to Delta Freight visited",
    "One specific Delta Freight employee is now ready to buy from you",
    "Delta Freight has decided to buy this quarter"
   ],
   "a": [
    1
   ],
   "e": "HubSpot says its buyer intent tools identify the company, not the person, and that the match is probabilistic: shared office networks, VPNs and internet providers can surface an unrelated company. Check which pages were viewed, over how many days, and whether the company fits before acting.",
   "w": [
    "Visits do not show who visited or whether a committee exists.",
    "",
    "Reverse IP names a company, not a person.",
    "Visits say nothing about a decision or its timing."
   ],
   "s": "https://knowledge.hubspot.com/data-management/buyer-intent-intent-signals-and-custom-signals-frequently-asked-questions",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-03"
   ]
  },
  {
   "id": "gdb-signals-04",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Which of these is first-party intent data?",
   "o": [
    "A rise in research on your topic across thousands of other websites",
    "A news report that the company raised money",
    "A job posting on another site for the role your product helps",
    "A known contact viewing your pricing page after an email click"
   ],
   "a": [
    3
   ],
   "e": "First-party data comes from your own channels: your website, your emails and your product. Research across other websites is third-party intent. News and job postings are outside events, which the topic Enrichment, signals, scoring and routing covers.",
   "w": [
    "That is third-party intent from other websites.",
    "Funding news is an outside event, not data from your channels.",
    "A job posting elsewhere is an outside event.",
    ""
   ],
   "s": "https://knowledge.hubspot.com/reports/use-research-intent",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-04"
   ]
  },
  {
   "id": "gdb-signals-05",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "You have 3 strategic accounts worth millions each, 40 accounts in two industries that share the same problems, and 600 more that fit your profile. Which ABM mix fits?",
   "o": [
    "One-to-many for all 643 accounts",
    "One-to-one for the 3, one-to-few for the 40 in clusters, one-to-many for the 600",
    "One-to-one for all 643 accounts",
    "One-to-few for the 3, one-to-one for the 40, one-to-many for the 600"
   ],
   "a": [
    1
   ],
   "e": "One-to-one programs give single big accounts their own plan, one-to-few programs serve clusters of 5 to 15 accounts with similar problems, and one-to-many programs cover hundreds of named accounts with lighter touches. Matching effort to value is the point of tiers. The tier names come from a 2021 MarTech article written with ITSMA, a third-party source.",
   "w": [
    "The 3 strategic accounts deserve more than scaled touches.",
    "",
    "No team can run 643 separate account plans.",
    "This reverses the tiers: single big accounts get one-to-one."
   ],
   "s": "https://martech.org/next-wave-abm-blended-approach-part-1/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-05"
   ]
  },
  {
   "id": "gdb-signals-06",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Six months into an ABM program, which report best shows whether it works?",
   "o": [
    "The number of marketing qualified leads (MQLs) from target accounts",
    "Ad impressions served to target accounts",
    "Pipeline and win rate in target accounts against similar ones",
    "The number of accounts on the target list"
   ],
   "a": [
    2
   ],
   "e": "ABM aims at accounts, so it is judged by what happens in them: engagement, meetings, pipeline, win rate and deal size, compared with similar accounts not on the list. Lead counts reward volume, impressions measure spending, and the size of the list measures nothing.",
   "w": [
    "Lead counts reward volume, which ABM deliberately gives up.",
    "Impressions show money spent, not results.",
    "",
    "The size of the list says nothing about results."
   ],
   "s": "https://knowledge.hubspot.com/branding/get-started-with-account-based-marketing-in-hubspot",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-06"
   ]
  },
  {
   "id": "gdb-signals-07",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Which pattern on a usage-based API platform is the strongest buying signal?",
   "o": [
    "A new sign-up with a free email address",
    "50 docs page views in one afternoon from one office network",
    "Calls that grew for 4 weeks in a row across 3 new API keys",
    "One day with 20,000 calls, then nothing"
   ],
   "a": [
    2
   ],
   "e": "Growth that lasts and spreads to more keys shows a team building something real, and with usage-based pricing it is also growing revenue. A one-day burst may be a load test or a bug, docs views may be one engineer reading, and many sign-ups never make a call.",
   "w": [
    "Many sign-ups never make a call, and a free email address hides the company.",
    "Docs views alone may be one person reading.",
    "",
    "A single burst may be a load test or a bug."
   ],
   "s": "https://developers.telnyx.com/llms.txt",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-07"
   ]
  },
  {
   "id": "gdb-signals-08",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "You want to test a PQL rule on last year's accounts. Which pair of numbers tells you most?",
   "o": [
    "How many accounts it flagged, and how many sellers liked",
    "Share of flagged accounts that paid, and share of payers it flagged",
    "The total usage of flagged accounts, and their size",
    "How many deals it touched, and their total value"
   ],
   "a": [
    1
   ],
   "e": "The first number says how often a flag is right, and the second how many buyers the rule finds. A rule can flag only sure things and miss most buyers, or flag everyone and rarely be right. Machine learning calls them precision and recall; compare both with the rate for all accounts.",
   "w": [
    "Counts and opinions do not show whether flags predict paying.",
    "",
    "Usage and size describe the accounts, not whether the rule predicts buying.",
    "Deals that would have happened anyway also touch the rule."
   ],
   "s": "https://scikit-learn.org/stable/modules/model_evaluation.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-08"
   ]
  },
  {
   "id": "gdb-signals-09",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Accounts with a job-change signal booked 15 meetings per 100, other accounts 5.2. Two thirds of the signal accounts are enterprise, which book more meetings anyway. What should you do before reporting a 3x lift?",
   "o": [
    "Compare within each segment, then combine using the signal accounts' mix",
    "Report 3x, because a sample of 300 accounts is easily large enough to trust",
    "Drop the enterprise accounts and report only mid-market",
    "Add the meetings that sellers booked without any signal"
   ],
   "a": [
    0
   ],
   "e": "When signal accounts differ in mix from the rest, the overall gap mixes the signal's effect with the segment's. Comparing within segments and weighting by the signal accounts' own mix gives a fair estimate. In the example in 'Buying signals: job changes, website visits and account-based marketing', that turns about 29 extra meetings into 21.",
   "w": [
    "",
    "Sample size does not fix a difference in mix.",
    "Dropping a segment throws away half the answer.",
    "Adding unrelated meetings muddles the comparison."
   ],
   "s": "https://plato.stanford.edu/entries/paradox-simpson/",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-09"
   ]
  },
  {
   "id": "gdb-signals-10",
   "t": "salesops",
   "topics": [
    "salesops"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A sales leader wants to identify, by name, every person from the EU who visits the website. What is the right first answer?",
   "o": [
    "Turn it on; the visitors came to our site, so tracking is fine",
    "Only identify people who have not opted out of cookies",
    "It is impossible, so the question does not arise",
    "Ask legal first: the GDPR treats IP addresses and cookie IDs as identifiers"
   ],
   "a": [
    3
   ],
   "e": "Recital 30 of the GDPR says IP addresses and cookie identifiers can be used to profile and identify people, so naming EU visitors needs a lawful basis. Legal should decide before the tool is switched on. Some vendors do sell person-level website visits, so it is not impossible.",
   "w": [
    "A visit does not give a lawful basis to identify and profile a person.",
    "Respecting opt-outs is needed but does not settle whether there is a lawful basis.",
    "Vendors do sell person-level visit data, so the question is real.",
    ""
   ],
   "s": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-10"
   ]
  },
  {
   "id": "gdb-bitools-01",
   "t": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Finance wants every Domo card to show cloud cost with a shared cluster split across teams by CPU hours. Where should the split be done?",
   "o": [
    "In a Beast Mode saved to the cost DataSet for every card",
    "In a filter on each card, with one card for each team",
    "In a Magic ETL DataFlow with a certified output DataSet",
    "In a spreadsheet that someone uploads to Domo each month"
   ],
   "a": [
    2
   ],
   "e": "Do shared logic once, in a DataFlow that writes a stored DataSet, and certify that output so every card reads the same split. Domo advises moving heavy calculations out of Beast Mode into a DataFlow, and a Beast Mode cannot be certified.",
   "w": [
    "A Beast Mode runs separately in each card at load time and cannot be certified, so cards can drift apart.",
    "A filter chooses rows; it cannot split one shared cost across teams.",
    "",
    "A monthly manual upload has no rule anyone can audit and breaks when someone forgets it."
   ],
   "s": "https://www.domo.com/docs/s/article/360043429913",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-bitools-01"
   ]
  },
  {
   "id": "gdb-bitools-02",
   "t": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Your company's Domo credit use is running over plan. Which change lowers it?",
   "o": [
    "Remove 40 people who log in only a few times a month",
    "Run the hourly cost DataFlow once a day instead",
    "Replace the cards' Beast Modes with FIXED functions",
    "Spread the cards from one page across three pages"
   ],
   "a": [
    1
   ],
   "e": "Under Domo's terms of 2026-10-07, each completed Magic ETL run uses a credit for each output table, with 10 to 24 runs a day billed as 10. A daily run bills 1, so the change saves about 9 credits a day for each output table.",
   "w": [
    "Domo's pricing has no per-seat fees, so fewer users saves no credits.",
    "",
    "Beast Modes run inside card loads, which count against the contract's card-load allowance, not credits.",
    "Page layout changes nothing; each card load still counts against the same allowance."
   ],
   "s": "https://www.domo.com/consumption-terms",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-bitools-02"
   ]
  },
  {
   "id": "gdb-bitools-03",
   "t": "bitools",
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
   "q": "A sales leader's Hex Threads answer gives Q3 revenue as $4.1 million, but the team's published Hex app shows $3.8 million. What do you do first?",
   "o": [
    "Open the answer's steps to see the tables and filters used",
    "Ask Threads the same question again until the two numbers match",
    "Copy the Threads answer into the app, since it is the newer one",
    "Unpublish the app and send the leader to Threads from now on"
   ],
   "a": [
    0
   ],
   "e": "Threads shows the tool calls behind each answer, and editors can open its logic as a notebook. Compare those tables and filters with the app's SQL, then point Threads at endorsed data or the semantic model so both use one definition of revenue.",
   "w": [
    "",
    "Asking again may change the answer, but it does not tell you which definition is right.",
    "Newer is not more correct; neither number has been checked yet.",
    "Hiding the app hides the disagreement instead of fixing the definition."
   ],
   "s": "https://learn.hex.tech/docs/explore-data/threads",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-bitools-03"
   ]
  },
  {
   "id": "gdb-bitools-04",
   "t": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "less"
   },
   "q": "Each team lead should see only their own team's rows in the allocated cost DataSet that a Magic ETL DataFlow writes. Where does the PDP (Personalized Data Permissions) policy go?",
   "o": [
    "On the DataFlow's input DataSets, before the split",
    "In a Beast Mode that blanks out the other teams' rows",
    "On each card, as a filter set to the lead's own team",
    "On the output DataSet that the DataFlow writes"
   ],
   "a": [
    3
   ],
   "e": "Domo's Magic ETL guide says inputs to a DataFlow cannot be restricted by PDP, because every row must pass through, so policies go on the output DataSets. A filter or a calculation only changes what one card shows; a PDP policy decides which rows a person may see at all.",
   "w": [
    "Inputs to a DataFlow cannot be restricted by PDP; every row has to pass through the DataFlow.",
    "A calculation changes what a card shows; it does not stop anyone from seeing the rows.",
    "Anyone who can edit or copy the card can remove a filter, so it is not a permission.",
    ""
   ],
   "s": "https://www.domo.com/docs/s/article/360055259234",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-bitools-04"
   ]
  },
  {
   "id": "gdb-bitools-05",
   "t": "bitools",
   "topics": [
    "bitools"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "less"
   },
   "q": "A manager types 'revenue by region last quarter' into ThoughtSpot's Spotter. What lets you check where its number came from?",
   "o": [
    "It always returns the same number as last quarter's Liveboard",
    "Its search tokens come from the semantic model and become SQL",
    "It needs no semantic model, so any column name will work",
    "It answers only from documents that people have uploaded"
   ],
   "a": [
    1
   ],
   "e": "ThoughtSpot's documentation says Spotter turns a question into search tokens checked against the semantic model, then into SQL. So the meaning of revenue and region comes from the model, and you can read the tokens and the query behind the number.",
   "w": [
    "A Liveboard is a dashboard built earlier; it is not what Spotter answers from, and the numbers can differ.",
    "",
    "Spotter checks the words against the semantic model, so the model matters a great deal.",
    "Spotter answers from your data; Spotter 3 can also read documents, but not only those."
   ],
   "s": "https://docs.thoughtspot.com/cloud/26.12.0.cl/spotter",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-bitools-05"
   ]
  },
  {
   "id": "gdb-hrdata-01",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "A requisition was opened on 2026-09-01 and first posted on 2026-09-10. The offer was accepted on 2026-10-06, and the requisition was filled on 2026-10-13. Using Oracle's definition, what is its time to fill?",
   "o": [
    "33 days",
    "35 days",
    "42 days",
    "26 days"
   ],
   "a": [
    2
   ],
   "e": "Oracle's time to fill counts the days between the requisition opening and its being filled: 2026-09-01 to 2026-10-13 is 42 days. The posting date and the acceptance date are milestones inside that clock, not its ends.",
   "w": [
    "33 days starts at the posting date, 9 days after the requisition opened.",
    "35 days stops at the offer acceptance, before the requisition was filled.",
    "",
    "26 days runs from the posting to the acceptance, so both ends are wrong."
   ],
   "s": "https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-01"
   ]
  },
  {
   "id": "gdb-hrdata-02",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "This quarter a team extended 25 offers: 18 were accepted, 4 declined and 3 are still pending. Using offers accepted as a share of offers extended, what do you report?",
   "o": [
    "72%, naming the 3 pending offers",
    "81.8%, the share of offers already decided",
    "18 of the team's applicants, as a count",
    "84%, assuming the 3 pending offers accept"
   ],
   "a": [
    0
   ],
   "e": "Oracle's offer acceptance rate is offers accepted as a percentage of offers extended: 18 of 25 is 72%. Pending offers stay in the denominator, so name them, because the rate rises if they accept. If your team prefers decided offers only (18 of 22, 81.8%), write that definition down and use it every time.",
   "w": [
    "",
    "That is a different definition, fine only if it is written down and used every time.",
    "Applicants are not the denominator of offer acceptance, and a count is not a rate.",
    "You cannot count offers as accepted before they are."
   ],
   "s": "https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-02"
   ]
  },
  {
   "id": "gdb-hrdata-03",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "On 2026-12-01: R1 has been open since 2026-09-21. R2 opened on 2026-11-09 and was cancelled. R3 has been open since 2026-10-19. R4 opened on 2026-11-02 and was filled on 2026-11-30. What is the average age of the open requisitions?",
   "o": [
    "45.3 days",
    "41.3 days",
    "57 days",
    "47.7 days"
   ],
   "a": [
    2
   ],
   "e": "Aging counts requisitions still open: not filled, cancelled or deleted. Only R1 (71 days) and R3 (43 days) qualify, so the average is 57 days. A cancelled requisition no longer waits for anyone, and a filled one is done.",
   "w": [
    "45.3 days includes the cancelled R2.",
    "41.3 days includes both the cancelled R2 and the filled R4.",
    "",
    "47.7 days includes the filled R4."
   ],
   "s": "https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-03"
   ]
  },
  {
   "id": "gdb-hrdata-04",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "A monthly turnover dashboard shows each team. The Legal team has 4 people, and one left in November. What do you do?",
   "o": [
    "Show 25% with a note that the team is small",
    "Merge Legal into a larger group, then check totals",
    "Show the count of 1 instead of the rate",
    "Round the rate to the nearest 10% before showing it"
   ],
   "a": [
    1
   ],
   "e": "With 4 people, one exit names the person. Set a minimum group size, often 5, and merge or hide any team smaller than that; then check that the department total minus the visible teams does not give the hidden number back.",
   "w": [
    "A note does not protect the person; everyone on the team knows who left.",
    "",
    "The count names the person just as clearly as the rate.",
    "25% rounds to 30%, which still points at one person."
   ],
   "s": "https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-04"
   ]
  },
  {
   "id": "gdb-hrdata-05",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "The plan for December 31 is 120 people, and 112 are on the payroll. 5 people have accepted offers starting January 5, 2 requisitions have no offer yet, and 1 person who left has no requisition. What is the best summary?",
   "o": [
    "3 under plan, because the 5 accepted offers already count as filled",
    "8 under plan, all of it caused by hiring that is behind schedule",
    "13 under plan once the open requisitions are added to the gap",
    "8 under: 5 start January 5, 2 roles open, 1 exit not yet replaced"
   ],
   "a": [
    3
   ],
   "e": "Variance is actual minus plan: 112 - 120 = -8. Splitting it shows that 5 are timing, 2 are hiring behind plan and 1 exit has no requisition yet, which is the line to act on.",
   "w": [
    "Accepted offers are not on the payroll yet; actual counts people employed on the day.",
    "The 5 accepted offers are timing, not slow hiring.",
    "The open requisitions are part of the same 8, not extra.",
    ""
   ],
   "s": "https://www.bls.gov/news.release/jolts.tn.htm",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-05"
   ]
  },
  {
   "id": "gdb-hrdata-06",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "An employer's last eligibility file lists 1,500 people, and 300 are enrolled. Since that file, 60 eligible people were hired and 40 left; none of the 40 had enrolled. What is the enrollment rate on today's eligible population?",
   "o": [
    "20.0%",
    "20.5%",
    "19.7%",
    "18.8%"
   ],
   "a": [
    2
   ],
   "e": "Today's eligible population is 1,500 + 60 - 40 = 1,520, and 300 / 1,520 = 19.7%. The old file gives 20.0%. Ask for a weekly full file so that the denominator stays current.",
   "w": [
    "20.0% uses the old file, which misses 60 hires and still lists 40 leavers.",
    "20.5% removes the leavers but forgets the 60 new hires.",
    "",
    "18.8% adds the 40 leavers instead of removing them."
   ],
   "s": "https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-06"
   ]
  },
  {
   "id": "gdb-hrdata-07",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "Why does a benefits vendor such as Maven work closely with benefits brokers and consultants?",
   "o": [
    "They process the employer's medical claims for the plan",
    "Federal law requires every employer to buy through one",
    "They send the weekly eligibility files to each vendor",
    "They advise employers on buying and renewing benefits"
   ],
   "a": [
    3
   ],
   "e": "Brokers and consultants advise employers when they choose or renew benefits, and they are paid by the employer, by commissions, or both. That is why Maven keeps a page for consultants. Since 2021 they must disclose their pay to ERISA group health plans when they expect $1,000 or more.",
   "w": [
    "Claims are processed by a health plan or a claims administrator, not by the adviser.",
    "No law requires an adviser; the law requires advisers to disclose their pay.",
    "The employer or its HR system sends eligibility files, often over SFTP.",
    ""
   ],
   "s": "https://www.dol.gov/agencies/ebsa/employers-and-advisers/guidance/field-assistance-bulletins/2021-03",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-07"
   ]
  },
  {
   "id": "gdb-hrdata-08",
   "t": "hrdata",
   "topics": [
    "hrdata"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A client added a new hire to its eligibility file 3 days ago, and the new hire can't register with Maven. What do you check first?",
   "o": [
    "Whether that file is processed and the details match",
    "Whether the new hire picked the benefit during open enrollment",
    "Whether the new hire's manager has approved the benefits request",
    "Whether the health plan has sent Maven an 834 transaction"
   ],
   "a": [
    0
   ],
   "e": "Registration matches name, work email and date of birth against the latest processed file, and Maven's FAQ says new additions can take up to a week to appear. So check the file's processing date and the new hire's row before anything else.",
   "w": [
    "",
    "Maven's eligibility comes from the employer's file, not from an open enrollment choice.",
    "Eligibility is set by the employer's rules in the file, not by a manager's approval.",
    "When the benefit comes through the employer, eligibility comes from the employer's file, not a health plan's 834."
   ],
   "s": "https://info.mavenclinic.com/hubfs/Client%20Success/Digital%20CS-%20Employer%20Resource%20Hub/Employer%20Hub%202.0%20FAQs_AccessEligibility.pdf",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-08"
   ]
  },
  {
   "id": "gdb-tte-01",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Return data is complete through 2026-06-30. You report the share of people who returned to prison within 1 year of release. Which people belong in the denominator?",
   "o": [
    "Everyone released from 2025-01-01 to 2026-06-30",
    "Everyone released on or before 2025-06-30, within the period you report",
    "Only the people who have returned so far",
    "Everyone released, with recent releases counted as half a person"
   ],
   "a": [
    1
   ],
   "e": "Only people released at least one full year before the data date can show whether they returned within a year. Anyone released later has had less than a year, so counting them as 'did not return' pulls the rate down. Say how many recent releases the rule leaves out.",
   "w": [
    "People released after 2025-06-30 have had less than a year, so the rate comes out too low.",
    "",
    "Without the people who did not return, the rate is always 100%.",
    "No method weights people by half; a survival curve is the way to use partial follow-up."
   ],
   "s": "https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-01"
   ]
  },
  {
   "id": "gdb-tte-02",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "In a Kaplan-Meier curve of time to return, how does a person released 120 days before the data date, with no return yet, count?",
   "o": [
    "As someone who did not return within the year",
    "Not at all: you drop the person",
    "As at risk for 120 days, then out of the count, never as a return",
    "As a return on day 120, to be safe"
   ],
   "a": [
    2
   ],
   "e": "A censored person is at risk, and so in the denominator, at every step up to their last watched day, then leaves the count. They are never counted as an event. That is how the curve uses everyone without guessing what happened later.",
   "w": [
    "You do not know that yet; they have been watched for only 120 days.",
    "Dropping them throws away 120 days of real follow-up and biases the curve.",
    "",
    "There is no return in the data; counting one makes the rate too high."
   ],
   "s": "https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-02"
   ]
  },
  {
   "id": "gdb-tte-03",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "10 people are followed after release. In month 3, 2 of them return. In month 4, the data for 2 others ends with no return. In month 6, 1 of the people still watched returns. By Kaplan-Meier, what share is still out after month 6?",
   "o": [
    "70%",
    "62.5%",
    "50%",
    "About 66.7%"
   ],
   "a": [
    3
   ],
   "e": "Month 3: 10 at risk and 2 return, so 8 of 10 stay out (0.8). Month 4 removes the 2 censored people, leaving 6 at risk. Month 6: 1 of 6 returns, so 5 of 6 stay out. 0.8 x 5/6 = 0.667.",
   "w": [
    "70% counts the 2 censored people as still out for all six months (3 returns of 10).",
    "62.5% drops the 2 censored people entirely (3 returns of 8).",
    "50% does not follow from the steps; recount the people at risk at each step.",
    ""
   ],
   "s": "https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-03"
   ]
  },
  {
   "id": "gdb-tte-04",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "Deals created in Q1 2026: 40, with 16 won, 24 lost and 0 open. Deals created in Q3 2026: 40, with 12 won, 8 lost and 20 still open. What is the best reading?",
   "o": [
    "Q3 can't be compared yet: half its deals are open, and the closed ones closed fast",
    "Q3's win rate of 60% beats Q1's 40%, so the team has improved",
    "Q3's win rate is 30%, because open deals count as lost",
    "Average the two quarters to 50% and report that"
   ],
   "a": [
    0
   ],
   "e": "Won divided by won plus lost is 60% for Q3, but only half of its deals have closed, and those are the fast ones. Compare both quarters at the same age, such as the share won within 90 days of creation, and show the 20 open deals as still open.",
   "w": [
    "",
    "That compares a finished quarter with one still in progress.",
    "Open deals have not lost yet; counting them as lost understates Q3.",
    "Averaging mixes a finished quarter with a young one and hides the problem."
   ],
   "s": "https://knowledge.hubspot.com/properties/hubspots-default-deal-properties",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-04"
   ]
  },
  {
   "id": "gdb-tte-05",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "A tool went live in state A in 2023, state B in 2024 and state C in 2025. Data runs through 2025. Which comparison estimates B's effect in its first year?",
   "o": [
    "B's change from 2023 to 2024 against A's change over the same years",
    "B's 2024 level against A's 2023 level",
    "B's change from 2023 to 2024 against C's change over the same years",
    "One regression on all three states and years, read as one number"
   ],
   "a": [
    2
   ],
   "e": "C had not launched yet in 2024, so its change shows what B's trend would have been without the tool, if their trends matched before. A had already launched in 2023, so its change includes its own effect.",
   "w": [
    "A launched in 2023, so its change from 2023 to 2024 includes its own effect.",
    "Comparing different states in different years mixes the effect with state and year differences.",
    "",
    "With staggered launches, one pooled regression can use already-launched states as the comparison and hide the effect."
   ],
   "s": "https://bcallaway11.github.io/did/articles/did-basics.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-05"
   ]
  },
  {
   "id": "gdb-tte-06",
   "t": "timetoevent",
   "topics": [
    "timetoevent"
   ],
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "q": "For matches made in October, the Kaplan-Meier share still unplaced is 62% at week 8, the last week of data. What is the median time to placement?",
   "o": [
    "8 weeks, the last week of data",
    "Not reached yet: the curve has not fallen to 50%",
    "About 4 weeks, half of the 8 weeks watched",
    "38% of 8 weeks, about 3 weeks"
   ],
   "a": [
    1
   ],
   "e": "The median is the first time the curve reaches 50% or less. At week 8 it is still 62%, so fewer than half have been placed and the median is not reached. Report 'more than 8 weeks' and the share placed by week 8, 38%.",
   "w": [
    "At week 8 only 38% are placed, so half have not been placed by then.",
    "",
    "Halving the follow-up time has nothing to do with when half are placed.",
    "Multiplying a share by a time does not give a median."
   ],
   "s": "https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-06"
   ]
  },
  {
   "id": "gdb-trees-01",
   "t": "dsml",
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
   "q": "A teammate says a random forest and XGBoost both build hundreds of trees, so they solve the same problem in the same way. What is the main difference?",
   "o": [
    "Both grow their trees independently, but XGBoost picks from a random subset of inputs at each split, which a forest never does",
    "A forest averages independent deep trees to cut variance; boosting adds shallow trees one by one, each fitted to the errors so far, to cut bias",
    "A forest grows each new tree on the rows that earlier trees got wrong, while boosting grows its trees on bootstrap samples and lets them vote",
    "A forest handles only yes or no targets while boosting handles only numbers, so the kind of target decides which one you use"
   ],
   "a": [
    1
   ],
   "e": "Bagging, and the random forest built on it, trains deep trees side by side on resampled rows and averages them, so their separate errors partly cancel. Boosting is sequential: each small tree is fitted to what the model so far still gets wrong (the negative gradient of the loss). That is why boosting can overfit if it runs too long, while adding trees does not make a forest overfit.",
   "w": [
    "It is the other way around: a random subset of inputs at each split is the forest's own rule (max_features).",
    "",
    "This swaps the 2 methods: fitting each new tree to the errors is boosting, and bootstrap samples are bagging.",
    "Both do classification and regression; scikit-learn has a classifier and a regressor for each."
   ],
   "s": "https://scikit-learn.org/stable/modules/ensemble.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-01"
   ]
  },
  {
   "id": "gdb-trees-02",
   "t": "dsml",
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
   "q": "In an XGBoost credit model, `months_since_last_late_payment` is NaN for applicants who were never late. What does XGBoost do with those rows at each split?",
   "o": [
    "It drops every row that has a NaN before training, so applicants who were never late are left out of the model",
    "It fills each NaN with the column's mean before training, the same way scikit-learn's SimpleImputer would",
    "It sends rows with a NaN to one side of each split, a default direction that it learned during training",
    "It treats each NaN as 0, so those applicants look as if their last late payment was this month"
   ],
   "a": [
    2
   ],
   "e": "XGBoost's FAQ says it supports missing values by default: in tree models, the branch direction for missing values is learned during training. So the gap itself can carry meaning, here \"never late\". NaN is the default value of the `missing` setting; a code such as -999 is a real number to XGBoost unless you pass missing=-999.",
   "w": [
    "XGBoost keeps those rows; dropping them would lose data and usually add bias.",
    "XGBoost does not fill gaps. A mean would also hide that the gap itself means \"never late\".",
    "",
    "Only the linear booster (gblinear) treats missing values as zeros; the tree booster learns a direction."
   ],
   "s": "https://xgboost.readthedocs.io/en/stable/faq.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-02"
   ]
  },
  {
   "id": "gdb-trees-03",
   "t": "dsml",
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
   "q": "An XGBoost fraud model has a training AUC of 0.99 and a validation AUC of 0.81. It used eta 0.3, max_depth 10 and 1,000 rounds, with no early stopping. Which change is the most direct fix?",
   "o": [
    "Lower eta to 0.05, add early stopping on the validation set, and cut max_depth or raise min_child_weight",
    "Raise max_depth to 15 and the rounds to 3,000, so the model can learn the patterns it still misses",
    "Set scale_pos_weight to the ratio of negative to positive rows, which closes the gap between the 2 scores",
    "Drop the validation set and train on all the rows, since more training data always closes the gap"
   ],
   "a": [
    0
   ],
   "e": "A big gap between the training and validation scores is overfitting. XGBoost's tuning notes give the levers: limit complexity (max_depth, min_child_weight, gamma), add randomness (subsample, colsample_bytree), and use a smaller eta with more rounds. Early stopping on the validation set then picks the number of trees.",
   "w": [
    "",
    "Deeper trees and more rounds fit the training rows even more closely, which widens the gap.",
    "scale_pos_weight changes how much the rare class counts; it does not limit how closely the model fits the training rows.",
    "Without a validation set you can no longer see or stop the overfitting, and early stopping needs one."
   ],
   "s": "https://xgboost.readthedocs.io/en/stable/tutorials/param_tuning.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-03"
   ]
  },
  {
   "id": "gdb-trees-04",
   "t": "dsml",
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
   "q": "To test a fraud model, you add a column of pure random numbers. The random forest's built-in `feature_importances_` ranks it third of 20 inputs. What does this tell you, and what do you check instead?",
   "o": [
    "The random column must carry real signal about fraud, so keep it in the model and look for the pattern it picks up",
    "The forest is broken, so switch to a single decision tree, whose built-in importance cannot be fooled in this way",
    "Nothing is wrong with the importance itself; the forest only needs more trees, and then the random column drops to the bottom",
    "Built-in importance comes from training splits and favors columns with many distinct values; check permutation importance on held-out rows"
   ],
   "a": [
    3
   ],
   "e": "scikit-learn warns that impurity-based importance is computed from training statistics and favors inputs with many distinct values. In its own Titanic example, a column of random numbers ranks among the most important inputs. Permutation importance on held-out rows shuffles one input and measures the drop in score, and there the random columns score close to 0.",
   "w": [
    "Random numbers have no link to fraud by construction; the forest used them to memorize training rows.",
    "One tree's built-in importance is measured the same way, so it has the same bias.",
    "The bias is in how the measure works, not in the number of trees: scikit-learn's example shows it with a full forest.",
    ""
   ],
   "s": "https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-04"
   ]
  },
  {
   "id": "gdb-trees-05",
   "t": "dsml",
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
   "q": "A card fraud training set has 990,000 good payments and 10,000 fraud. You train XGBoost with `scale_pos_weight` set to the value its documentation suggests. Which statement is right?",
   "o": [
    "The value is 0.01, the share of fraud, and the model's outputs are still true chances of fraud",
    "The value is 99, and the outputs rank payments well but run high, so they are no longer true chances of fraud",
    "The value is 99, and the outputs become better calibrated chances of fraud than they were without the weight",
    "The value is 100, all rows over fraud rows, and it should also be set on a regression of fraud losses"
   ],
   "a": [
    1
   ],
   "e": "XGBoost suggests sum(negative instances) / sum(positive instances): 990,000 / 10,000 = 99. Its tuning notes say to rebalance this way if you care about the ranking (AUC); if you need the right probability, do not rebalance, and set max_delta_step instead. So before the score feeds expected loss, recalibrate it, or train without the weight.",
   "w": [
    "The suggested value is negatives over positives, 99, and any weight on the rare class changes the outputs.",
    "",
    "Counting each fraud row 99 times pushes the predicted chances up, which makes calibration worse, not better.",
    "The ratio is negatives over positives, not all rows over positives; and since 3.5.0 the setting applies only to logistic objectives."
   ],
   "s": "https://xgboost.readthedocs.io/en/stable/tutorials/param_tuning.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-05"
   ]
  },
  {
   "id": "gdb-trees-06",
   "t": "dsml",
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
   "q": "A missed fraudulent payment costs $300 on average. Blocking a good payment costs $25 in lost sales and support. The model's probabilities are well calibrated. From which predicted chance of fraud should you block?",
   "x": "Outcome | Cost\nFraud let through (a miss) | $300\nGood payment blocked (a false alarm) | $25\nFraud blocked, or good payment let through | $0",
   "o": [
    "50%, the default threshold, because the model was trained to separate the 2 classes at an even chance",
    "8.3%, which is 25 divided by 300, the ratio of the 2 costs",
    "7.7%, the point where 25 / (25 + 300) makes the 2 expected costs equal",
    "92.3%, because a false alarm is the error that customers see and complain about"
   ],
   "a": [
    2
   ],
   "e": "Block when the expected cost of letting the payment through, p x $300, is more than the expected cost of blocking it, (1 - p) x $25. They are equal at p = 25 / (25 + 300) = 0.077. At p = 0.10, letting it through costs $30 and blocking costs $22.50, so you block. Elkan's paper on cost-sensitive learning recommends deciding this way from the probabilities.",
   "w": [
    "0.5 ignores the costs: it treats a missed fraud and a false alarm as equally bad.",
    "Close, but the cost ratio is not the threshold: solving p x 300 = (1 - p) x 25 gives 25 / 325.",
    "",
    "This flips the costs: a high threshold lets most fraud through, and each miss costs 12 times a false alarm."
   ],
   "s": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-06"
   ]
  }
 ]);
