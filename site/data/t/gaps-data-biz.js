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
    "linked record",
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
   "short": "A task whose dates MS Project never moves. New tasks start this way by default.",
   "more": "Links and longer durations do not push a manually scheduled task. Set Task Mode to Auto Schedule on the Task tab, and the links, durations and calendars drive the dates.",
   "ex": "You lengthen Build the API from 10 to 13 days and Connect the screens does not move: it is still manually scheduled.",
   "vs": "An auto scheduled task is placed by its links, its duration, the calendar and any constraint.",
   "test": "If the dates do not move after you link tasks, check Task Mode first.",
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
   "ex": "Renewal on June 30: usage review May 2 (CSM and champion), security review May 16 (customer IT), quote May 23 (account executive), signature June 20 (CFO).",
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
   "vs": "Time to hire often starts at the application, or stops at a different step; it measures the candidate's wait, not the requisition's.",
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
   "more": "Oracle's analytics count from the requisition opening to the latest move into the HR step, and offer an applicant version from the application to the HR step. OPM's federal standard is 80 calendar days from a validated hiring need to the first day at work.",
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
   "more": "Groups below it are merged or hidden so that no one can be picked out. Microsoft's Viva Insights requires at least 5.",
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
   "more": "Maven asks for a weekly CSV file over SFTP that holds the full eligible population, one row per employee, and removes leavers on their last day. Registration matches name, work email and date of birth against it.",
   "ex": "A new hire can't register until the file with her row has been processed.",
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
   "more": "Outside it, a change needs a qualifying life event: for a group health plan, special enrollment must allow at least 30 days to ask after a marriage, a birth, an adoption or the loss of other coverage.",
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
