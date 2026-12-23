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
    "72%, with the 3 pending offers named next to it",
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
    "Merge Legal into a larger group and check the totals",
    "Show the count of 1 instead of the rate",
    "Round the rate to the nearest 10% before showing it"
   ],
   "a": [
    1
   ],
   "e": "With 4 people, one exit names the person. Set a minimum group size, often 5, and merge or hide any team below it; then check that the department total minus the visible teams does not give the hidden number back.",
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
    "3 under plan, because the 5 accepted offers count as filled",
    "8 under plan, all of it hiring behind schedule",
    "13 under plan once the open requisitions are added",
    "8 under plan: 5 start in January, 2 roles are open, 1 exit has no requisition"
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
    "They advise employers on which benefits to buy and renew"
   ],
   "a": [
    3
   ],
   "e": "Brokers and consultants advise employers when they choose or renew benefits, and they are paid by the employer, by commissions, or both. That is why Maven keeps a page for consultants. Since 2021 they must disclose their pay to ERISA group health plans when it reaches $1,000.",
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
   "q": "A client added a new hire to its eligibility file 3 days ago, and she can't register with Maven. What do you check first?",
   "o": [
    "Whether the file with her row is processed and her details match it",
    "Whether she enrolled in the benefit during open enrollment",
    "Whether her manager has approved her benefits request",
    "Whether her health plan has sent Maven an 834 transaction"
   ],
   "a": [
    0
   ],
   "e": "Registration matches name, work email and date of birth against the latest processed file, and Maven's FAQ says new additions can take up to a week to appear. So check the file's processing date and her row before anything else.",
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
