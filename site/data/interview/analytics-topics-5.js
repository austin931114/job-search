// Statistics, tests, metrics and cases, part 7: business analyst questions on user stories, Jira, Scrum, SAFe and UAT,
// and the stakeholder topics added on 2026-12-23: pushing back, data or sign-off that is not ready, leaders, and process time.
// Most of the evidence for these comes from one prep vendor (MeetAssist), which says how many interviews reported each
// question; each topic's why says so. The basics (INVEST, swimlanes, MoSCoW) are in the study guide section
// "Requirements, delivery, and balance sheet risk".
(function () {
  var G = window.INTERVIEW.analytics;

  G.topics = (G.topics || []).concat([
    { id: "ba-story", group: "ba", imp: "more", title: "A user story with acceptance criteria you can test",
      why: "User stories are the most asked business analyst topic in the bank: 9 rows covering about 16 reported interviews by our count (BI-114 to BI-117, BI-153, BI-155 to BI-157 and BI-160). Almost all of it comes from one prep vendor, MeetAssist, which counts the interviews that reported each question; we found few other reports, so treat the numbers as one source's. Business analyst postings at banks, such as Navy Federal's, ask for requirements and acceptance criteria for agile delivery teams. [[meet-ba meet-agile]]",
      what: "A user story says who wants what and why, in one sentence. Acceptance criteria turn it into checks a tester can mark pass or fail. Write them as Given, When, Then, and include the case the rule blocks and the boundary. [[aa-story]]",
      more: [
        "**Card, Conversation, Confirmation.** The story is a short card, the details come from a conversation, and the acceptance tests confirm it. [[aa-3c]]",
        { title: "A transfer that a balance rule can block (made up)", items: [
          "**Story:** As a checking customer, I want to move money to my savings account, so that I can set money aside.",
          "**1. Happy path.** Given an available balance of $500, when I transfer $200 to savings, then both balances update and I see a confirmation number.",
          "**2. Blocked.** Given an available balance of $150, when I try to transfer $200, then the transfer is not made and I see \"Not enough available balance\" with my available balance.",
          "**3. Boundary.** Given an available balance of exactly $200, when I transfer $200, then it succeeds and checking shows $0 available.",
          "**4. Pending debit.** Given a balance of $250 and a pending debit of $100, when I transfer $200, then it is blocked, because $150 is available."
        ] },
        "Criterion 4 came from a question to the business: which balance does the rule use, the ledger balance or the available one? Write the answer into the story.",
        "**Ready and done.** A Definition of Ready lists what a story must meet before the team accepts it into an iteration, often based on INVEST. [[aa-dor]] The Definition of Done is the quality bar every finished increment meets. [[scrum]]"
      ],
      breaks: [
        "**Criteria that cannot fail.** \"The transfer is fast\" needs a number.",
        "**Only the happy path.** Testers find the blocked case and the boundary anyway.",
        "**A story that names a screen, not a need.** \"Add a button\" is a solution.",
        "**Guessing a business rule.** Ask, then write the answer down."
      ],
      checks: [
        "Write a story with four criteria for two rules you know from banking or health care.",
        "For each criterion, ask: could a tester mark this pass or fail without asking me?",
        "Know Definition of Ready against Definition of Done in one sentence each."
      ],
      q: "Write a user story and acceptance criteria for a funds transfer that a balance rule can block.",
      a: "The story: as a checking customer, I want to move money to my savings account, so that I can set money aside. Then I would write the criteria as Given, When, Then. First the normal case: given an available balance of $500, when I transfer $200, then both balances update and I get a confirmation. Second, the block: given $150 available, when I try to transfer $200, then nothing moves and I see a message that names my available balance. Third, the boundary: with exactly $200 available, the transfer of $200 goes through and leaves zero. Before I finish, I would ask the business one question: does the rule use the ledger balance or the available balance, after pending debits? If it is the available one, I would add a fourth criterion: with $250 and a $100 pending debit, a $200 transfer is blocked. Each of these can be marked pass or fail by a tester without asking me.",
      short: "As a checking customer, I want to move money to my savings account, so that I can set money aside. Given $500 available, when I transfer $200, then both balances update and I get a confirmation. Given $150, it is blocked with a message showing my available balance, and with exactly $200 it goes through and leaves zero. I would ask whether the rule uses the ledger or the available balance.",
      points: ["**The story.** Who, what and why: a checking customer moves money to savings to set it aside.", "**Given, When, Then.** Write each criterion so a tester can mark it pass or fail.", "**Blocked case.** $150 available and a $200 transfer: nothing moves, and the message names the available balance.", "**Boundary.** Exactly $200 available: the transfer goes through and leaves zero.", "**Ask the rule.** Ledger or available balance? If available, add the case with a $100 pending debit."],
      basis: "sample",
      next: [
        { q: "What makes a criterion testable?", a: "One observable result with exact values, such as an amount or a message. Words like fast or easy need a number." },
        { q: "Which balance does the rule use, and who decides?", a: "The product owner or the business owner of the rule decides. I bring the question with an example, and write the answer into the criteria." },
        { q: "When is a story ready to start?", a: "When it meets the team's Definition of Ready, such as clear criteria, a size and no open questions. Done is about the finished work; ready is about starting it. [[aa-dor]]" },
        { q: "Now write one for checking a patient's insurance before a visit.", a: "As a front desk agent, I want to check a patient's coverage before the visit, so that the patient knows the copay. Criteria: an active plan shows the copay; an inactive plan shows a message and the self-pay price; if the insurer does not answer, the agent can retry or mark it for a manual check." }
      ],
      terms: ["user-story", "given-when-then", "invest", "definition-of-done"],
      s: "aa-story aa-3c aa-dor scrum meet-ba meet-agile" },

    { id: "ba-epic", group: "ba", imp: "less", title: "Splitting an epic, and a user story against a use case",
      why: "Rows BI-117 (split a place-an-order epic into stories that each deliver value), BI-160 (user story against use case, 2 interviews) and BI-114 (turn a stakeholder request into a story developers can build, 3 interviews). Our count: 3 rows, all from MeetAssist, so tagged Less important. [[meet-ba meet-agile]]",
      what: "Split an epic into thin slices that each work end to end for a user, not into layers such as database, service and screen. A use case describes a whole interaction with its main and other paths; a user story is a short promise of a conversation, and the two do not map one to one. [[aa-story]]",
      more: [
        { title: "\"Customers can place an order\", in slices that each work alone", items: [
          "Order one item for pickup and pay by card. This is the thinnest slice that works.",
          "Add several items and change the amounts.",
          "Deliver to an address.",
          "Apply a promo code.",
          "Save a card for next time.",
          "Order again from past orders."
        ] },
        "A split by layer (\"build the order table\", \"build the payment service\", \"build the checkout screen\") gives three stories, none of which a customer can use alone.",
        { head: ["", "User story", "Use case"], rows: [
          ["Size", "One sentence plus criteria", "Pages: actors, main path, other paths"],
          ["Written", "Just before the work, in refinement", "Often up front"],
          ["Good for", "Planning and delivering in small pieces", "A complex flow with many exception paths"]
        ] }
      ],
      breaks: [
        "**Splitting by layer.**",
        "**Slices too thin to deliver value.** \"Add the button\" alone is not a story.",
        "**Treating a use case as one big story.**",
        "**Writing the story before you know who it is for.**"
      ],
      checks: [
        "Split two epics you know into five slices each, the thinnest first.",
        "Say in one sentence when you would write a use case.",
        "Practice turning a vague request into a story: who, what decision, what happens today, an example."
      ],
      q: "Split the epic \"customers can place an order in our app\" into stories.",
      a: "I would split it into slices that each work end to end for a customer, so each one can be built, tested and shown on its own. The first and thinnest: order one item for pickup and pay by card. That touches every layer, the screen, the order service and payment, but only for the simplest path, and it is already useful. Then I would add slices on top of it: several items and changing amounts, delivery to an address, promo codes, saving a card, and ordering again from past orders. Each has its own acceptance criteria, and the product owner can order them by value. What I would avoid is splitting by layer, such as one story for the order table and one for the checkout screen, because none of those can be used by a customer alone, and nothing is testable until all of them are done.",
      short: "I would split it into thin slices that each work end to end for a customer. The thinnest first: order one item for pickup and pay by card, which touches every layer but only the simplest path. Then several items, delivery, promo codes, saving a card and ordering again, each with its own criteria. I would not split by layer, because no layer is usable by a customer alone.",
      points: ["**Thin slices.** Each slice works end to end, so it can be built, tested and shown on its own.", "**Thinnest first.** Order one item for pickup and pay by card.", "**Then add.** Several items, delivery to an address, promo codes, saving a card, and ordering again.", "**Criteria and order.** Each slice gets its own acceptance criteria; the product owner orders them by value.", "**Not by layer.** An order table or a checkout screen alone is not usable, and nothing is testable until all are done."],
      basis: "know",
      next: [
        { q: "Why not split by layer?", a: "No layer is useful alone, so nothing can be shown or tested by users until all are finished. Thin slices let you learn after the first one." },
        { q: "User story or use case for a loan approval flow?", a: "Both. A use case or a process map shows the whole flow with every exception path, and the stories come from its paths, one slice at a time." },
        { q: "A stakeholder's request is vague. How do you turn it into a story?", a: "Ask who needs it, what decision or task it supports, what happens today, and for one real example. Write the story and criteria back to them and ask them to confirm." }
      ],
      terms: ["user-story", "product-backlog"],
      s: "aa-story meet-ba meet-agile" },

    { id: "ba-jira", group: "ba", imp: "less", title: "Jira's levels, and what a BRD holds",
      why: "Rows BI-158 (organize requirements in Jira as epics, stories and other work types), BI-159 (set up Jira for a team: boards, work types, workflows, priorities) and BI-119 (how you gather a business requirements document, common mistakes, and the handover). Our count: 3 rows, all from MeetAssist, so tagged Less important. BI-119 also asks how you gather the requirements, and BI-159 how you choose sprint work from capacity and velocity. [[meet-agile meet-ba]]",
      what: "Jira's default levels are epic, then story, task and bug, then subtask. Premium and Enterprise plans can add levels above epic. A business requirements document (BRD) records what the business needs and why, before the stories are written. [[jira-levels]]",
      more: [
        { title: "The default levels [[jira-levels jira-types]]", head: ["Level", "Work types", "Holds"], rows: [
          ["1", "Epic", "A large piece of work, split into stories"],
          ["0", "Story, task, bug", "One requirement from the user's view, a piece of work, or a problem"],
          ["-1", "Subtask", "A step inside one item"]
        ] },
        "On Premium and Enterprise plans, a new level is added at the top, above epic. Atlassian now calls these work types; its page addresses still say issue types. [[jira-levels]]",
        { title: "What a BRD usually holds", items: [
          "The goal and the business reason, and how success will be measured.",
          "Scope: what is in, and what is out.",
          "Stakeholders, and who signs off.",
          "The process today (as-is) and the process wanted (to-be).",
          "Numbered business requirements and business rules, each testable.",
          "Data needed, assumptions and constraints."
        ] },
        "**Common mistakes.** Writing solutions instead of needs, no out-of-scope list, requirements that cannot be tested, no sign-off, and no link from each requirement to its stories and tests (a traceability matrix).",
        { title: "How you gather what goes into the BRD [[wiki-elicit]]", head: ["Way", "Best for", "Watch out for"], rows: [
          ["Interviews, one person at a time", "Each stakeholder's goals, pains and rules", "People describe the process as it should be, not as it is"],
          ["Workshops, a group in one room", "Agreeing scope and priorities, and settling conflicts", "The loudest person wins; send an agenda and decide who signs off"],
          ["Watching the work (observation)", "Steps and workarounds no one thinks to mention", "People work differently while watched; watch more than once"],
          ["Reading what exists (documents, reports, old tickets)", "Rules, volumes and past problems", "Documents can be out of date; confirm with the owner"]
        ] },
        "Start with documents and interviews, watch the work to check what you heard, then use a workshop to agree scope and priorities. Write each requirement back to the person who gave it, and ask them to confirm it.",
        { title: "Setting up a workflow in Jira [[jira-wf]]", items: [
          "A Jira workflow is a set of **statuses** (the steps, such as To do, In progress, In review, Done) and **transitions** (the moves between them).",
          "Transitions go one way. To let an item move back, such as from In review to In progress, you add a second transition.",
          "Keep the statuses few, and match them to how work really moves. Add a rule to a transition only where it prevents a real mistake, such as requiring a reviewer before Done."
        ] }
      ],
      breaks: [
        "**Everything as a story.** Big themes become epics.",
        "**A BRD that describes screens.** It should say what the business needs.",
        "**No out-of-scope list.** That is where most arguments start later.",
        "**Handing over the document by email only.** Walk the team through it."
      ],
      checks: [
        "Draw the Jira levels from memory.",
        "Say six parts of a BRD.",
        "Know what a traceability matrix links."
      ],
      q: "How would you organize a new project's requirements in Jira?",
      a: "I would start from the business requirements, which I would have agreed and signed off in a short BRD: the goal, the scope in and out, the process today and the one we want, and numbered requirements. Then in Jira, each big capability becomes an epic, such as \"customers can transfer money\". Under each epic, I would write stories, each one a slice a user can use, with acceptance criteria. Technical work that is not a user need, such as setting up a data feed, goes in as a task, and problems found in testing as bugs. Steps inside one story can be subtasks. If the company has several projects under one goal, a level above epic can hold them, on the plans that allow it. I would link each story back to the requirement it serves, so that at the end we can show every requirement was built and tested, which is what a traceability matrix gives you.",
      short: "I would start from a short, signed-off business requirements document: the goal, the scope in and out, the process today and the one we want, and numbered requirements. In Jira, each big capability becomes an epic, with user stories and their acceptance criteria under it. Technical work goes in as tasks, testing problems as bugs, and steps inside a story as subtasks. I would link each story back to its requirement.",
      points: ["**BRD first.** The goal, scope in and out, the process today and wanted, and numbered requirements, signed off.", "**Epics.** Each big capability, such as customers can transfer money, becomes an epic.", "**Stories.** Slices a user can use, each with acceptance criteria.", "**Tasks, bugs, subtasks.** Technical work as tasks, testing problems as bugs, steps inside a story as subtasks.", "**Traceability.** Link each story to its requirement, to show every requirement was built and tested."],
      basis: "know",
      next: [
        { q: "What goes in a BRD?", a: "The goal and how success is measured, scope in and out, stakeholders and sign-off, the as-is and to-be process, numbered requirements and rules, data needs, assumptions and constraints." },
        { q: "What is the most common BRD mistake?", a: "Writing solutions, such as screens, instead of needs, and leaving out what is out of scope. Both cause arguments later." },
        { q: "How would you set up a board for the team?", a: "Columns that match how work really moves, such as To do, In progress, In review and Done, one work type for each kind of item, and one agreed rule for priority, kept by the product owner. Behind the board, a workflow of statuses and one-way transitions, with a second transition wherever work can move back. [[jira-wf]]" },
        { q: "How do you gather the requirements in the first place?", a: "Read what exists, then interview each stakeholder, then watch the work to see the steps and workarounds people forget to mention. A workshop at the end agrees the scope and the priorities, and each requirement goes back to its owner to confirm. [[wiki-elicit]]" }
      ],
      terms: ["traceability-matrix", "as-is-to-be"],
      s: "jira-levels jira-types jira-wf wiki-elicit meet-agile meet-ba" },

    { id: "ba-scrum", group: "ba", imp: "less", title: "The business analyst in Scrum and SAFe",
      why: "Rows BI-121 (what a business analyst does in SAFe, 2 interviews), BI-123 (the Scrum events and the analyst's part in each) and BI-154 (a change request in the middle of a sprint, 4 interviews). Our count: 3 rows, all from MeetAssist. Agile against waterfall (BI-151) is in Agile basics and writing a user story on this site. [[meet-ba meet-agile]]",
      what: "Scrum names three accountabilities, the Product Owner, the Scrum Master and the Developers, and no business analyst. An analyst usually works with the Product Owner on the backlog. SAFe runs many teams as one Agile Release Train that plans together at PI Planning. A PI, a Planning Interval, is the 8 to 12 weeks being planned; older material calls it a Program Increment. [[scrum safe-pi safe-int]]",
      more: [
        { title: "The events, refinement, and the analyst's part [[scrum]]", head: ["Event or activity", "What it is for", "The analyst's part"], rows: [
          ["Refinement (an ongoing activity, not an event)", "Breaking down and defining backlog items", "Write stories and criteria; answer questions"],
          ["Sprint Planning", "Choosing work for the Sprint", "Bring stories that are ready"],
          ["Daily Scrum", "Inspecting progress toward the Sprint Goal", "Listen; clear up questions about requirements"],
          ["Sprint Review", "Inspecting the outcome and deciding what to adapt", "Show the work against the criteria; collect feedback"],
          ["Retrospective", "Improving how the team works", "Improve how requirements are handed over"]
        ] },
        "Sprints are one month or less. The Product Owner is one person, not a committee, and orders the Product Backlog. During the Sprint, no changes are made that would endanger the Sprint Goal. [[scrum]]",
        "**SAFe.** PI Planning is typically a 2-day event for the whole Agile Release Train, held every 8 to 12 weeks. [[safe-pi]] Before it, the analyst helps prepare the features: what each is for, its acceptance criteria, and the dependencies between teams."
      ],
      breaks: [
        "**Saying the analyst owns the backlog.** The Product Owner orders it.",
        "**Taking a change into the sprint because a stakeholder asked.** The Product Owner decides, with the Sprint Goal in mind.",
        "**Describing SAFe as Scrum with more meetings.** Say what the train is and why it plans together."
      ],
      checks: [
        "Say the events and the analyst's part in each.",
        "Have one sentence on SAFe and PI Planning.",
        "Prepare the mid-sprint change answer: the Sprint Goal, the Product Owner, the trade-off."
      ],
      q: "What does a business analyst do in a Scrum team?",
      a: "Scrum itself has no business analyst role. It names the Product Owner, the Scrum Master and the Developers. In practice the analyst works closely with the Product Owner, who orders the backlog and makes the final calls. Most of my work would be in refinement: breaking big items into stories, writing acceptance criteria, and getting answers from the business before the team needs them, so that stories are ready for Sprint Planning. In Planning I would answer questions about the stories. In the Daily Scrum I would listen for questions about requirements and clear them up the same day. In the Sprint Review I would help show the work against the criteria and collect what stakeholders say, which often becomes new backlog items. And in the Retrospective I would ask how the requirements worked for the team, for example whether criteria were clear enough. The analyst makes sure the team builds the right thing.",
      short: "Scrum has no business analyst role; it names the Product Owner, the Scrum Master and the Developers. The analyst works closely with the Product Owner, who orders the backlog. Most of my work is refinement: splitting items into stories, writing acceptance criteria and getting answers before the team needs them. In the events I answer questions and show the work against the criteria, so the team builds the right thing.",
      points: ["**No analyst role.** Scrum names only the Product Owner, the Scrum Master and the Developers.", "**With the Product Owner.** The Product Owner orders the backlog and makes the final calls.", "**Refinement.** Split items into stories, write acceptance criteria, and get answers before the team needs them.", "**In the events.** Answer questions in Planning, clear up questions from the Daily Scrum the same day, show work at the Review.", "**Retrospective.** Ask whether the criteria were clear enough for the team."],
      basis: "know",
      next: [
        { q: "And in SAFe?", a: "Many teams form one Agile Release Train that plans together at PI Planning, a 2-day event every 8 to 12 weeks. The analyst helps prepare features with criteria and dependencies before it, and splits them into stories with the teams. [[safe-pi]]" },
        { q: "A change request arrives in the middle of a sprint.", a: "Take it to the Product Owner with what it would cost: what would have to come out, and whether it endangers the Sprint Goal. If it can wait, it goes into the backlog for the next sprint. [[scrum]]" },
        { q: "What is the difference between the Product Owner and the analyst?", a: "The Product Owner decides what is built and in what order, and is accountable for value. The analyst helps by finding and writing the details that make each item clear and testable." },
        { q: "How does the team decide how much work fits in the sprint?", a: "From velocity and capacity: velocity is the points the team finished in recent sprints, and capacity is how much of the team is there this sprint. If velocity averages 30 points and holidays leave 40 of 50 person-days, plan about 30 x 0.8 = 24 points. The Scrum Guide says knowing past performance and upcoming capacity makes the forecast more confident. [[scrum]]" }
      ],
      terms: ["product-owner", "sprint-goal", "sprint-review", "velocity"],
      s: "scrum safe-pi safe-int meet-ba meet-agile" },

    { id: "ba-uat", group: "ba", imp: "less", title: "Running user acceptance testing",
      why: "Rows BI-132 (how you run UAT with business users) and BI-118 (how you handle requirements that are not clear). Our count: 2 rows, both from MeetAssist, so tagged Less important. [[meet-ba]]",
      what: "User acceptance testing (UAT) is when business users check that the system does what they need before it goes live. Plan when it can start, test scripts built from the acceptance criteria, a way to log and sort defects, and the criteria for sign-off.",
      more: [
        { title: "Exit criteria, as one university IT office writes them [[uark-uat]]", items: [
          "All user stories or use cases are tested and meet their acceptance criteria.",
          "All critical and high-priority defects found in UAT are resolved.",
          "The UAT manager or testing lead signs off.",
          "Key stakeholders, including business users and project sponsors, give formal approval."
        ] },
        { title: "The rest of the plan", items: [
          "**Before it starts:** system testing passed, test data ready, users know what to test, the test system is stable.",
          "**Scripts:** one per acceptance criterion. From the transfer story: log in as a customer with $150 available, try to transfer $200, expect the message with the available balance.",
          "**Defects:** each one gets a severity (how bad) and a priority (how soon). A request for something new is a change request, not a defect, and goes to the product owner."
        ] }
      ],
      breaks: [
        "**Asking users to \"try it out\" without scripts.**",
        "**Treating every finding as a defect.** Some are new requests.",
        "**Going live with an open critical defect and no written decision.**",
        "**Testing with data that does not look like real data.**"
      ],
      checks: [
        "Write three test scripts from one story's criteria.",
        "Know entry and exit criteria.",
        "Prepare the late-defect answer: fix and retest, delay, or go live with a workaround the sponsor approves in writing."
      ],
      q: "How would you run UAT for a new funds transfer feature with business users?",
      a: "I would plan it before it starts. Entry criteria first: system testing has passed, the test system is stable, and there is test data that looks like real accounts, including edge cases such as a pending debit. Then scripts. I would write one for each acceptance criterion, so a script for the transfer that should be blocked says exactly which account to use, what to enter and what message to expect. I would choose testers from the people who will use it, give them a short walkthrough, and agree how to log a problem. During testing I would meet the team daily to sort what was found: real defects get a severity and a priority, and new ideas go to the product owner as change requests. At the end, the exit criteria decide: every story tested against its criteria, no open critical or high defects, and a sign-off from the business owner and the sponsor.",
      short: "Entry criteria come first: system testing passed, a stable test system, and test data like real accounts, including a pending debit. I write one script per acceptance criterion, and meet the team daily to sort findings: defects get a severity and a priority, new ideas go to the product owner. Sign-off needs every story tested against its criteria, no open critical or high defects, and approval from the business owner and the sponsor.",
      points: ["**Entry criteria.** System testing passed, a stable test system, and test data that looks like real accounts.", "**Scripts.** One per acceptance criterion: which account, what to enter, what message to expect.", "**Testers.** People who will use it, with a short walkthrough and an agreed way to log a problem.", "**Sort findings daily.** Defects get a severity and a priority; new ideas go to the product owner as change requests.", "**Exit criteria.** Every story passes, no open critical or high defects, and the business owner and sponsor sign off."],
      basis: "know",
      next: [
        { q: "A tester reports something that is really a new request.", a: "Thank them, log it as a change request, and take it to the product owner. It does not block sign-off unless the product owner says it must be in this release." },
        { q: "Two days before go-live, a high-priority defect is open.", a: "The exit criteria say it must be resolved. Give the options: fix and retest, delay, or go live with a workaround that the sponsor approves in writing. The sponsor decides. [[uark-uat]]" },
        { q: "How do you handle requirements that are not clear?", a: "Ask for a real example, write back what you understood as a criterion with numbers, and get the business owner to confirm it in writing before the team builds it." }
      ],
      terms: ["user-acceptance-test", "definition-of-done"],
      s: "uark-uat meet-ba" },

    { id: "ba-push", group: "ba", imp: "more", title: "Pushing back: urgent requests, conflicting dashboards, and Excel habits",
      why: "Rows BI-120 (every stakeholder says their item is urgent, 2 interviews), BI-144 (two stakeholders want conflicting things from one dashboard) and BI-091 (persuade a business to move a report from Excel to Power BI). Our count: 3 rows and 4 recorded interviews, all from MeetAssist. Tagged More important since the review of 2026-12-23, because the postings name it: 3 of the 13 analyst postings the owner saved ask to manage multiple priorities, one of them Affirm's, where row BI-033 reports \"how do you juggle priorities and keep stakeholders informed\", and Navy Federal's business analyst posting asks to prioritize with stakeholders (our count). A KPI the data cannot support and a late sign-off are in When the data or the sign-off is not ready. [[meet-ba meet-da meet-pbi]]",
      what: "Pushing back well means asking what decision or deadline sits behind a request, putting every request on one list, and letting the person who owns the priorities choose, with the trade-off written down. Cost of delay is the value lost for each week a piece of work waits. [[wiki-cod]]",
      more: [
        { title: "Three urgent requests, ranked by cost of delay (made up, tested in python3)", head: ["Request", "Cost of delay a week", "Weeks of work", "Cost of delay / weeks"], rows: [
          ["Stock-out alert for operations", "$4,000", "1", "4,000"],
          ["Fix to the month-end report for finance", "$6,000", "2", "3,000"],
          ["New territory dashboard for sales", "$10,000", "5", "2,000"]
        ] },
        "Cost of delay divided by how long the work takes is sometimes called CD3, and it is how Weighted Shortest Job First (WSJF) orders work. [[wiki-cod]] Here it puts the small alert first. Adding up each request's cost of delay until it is done, this order costs $102,000; doing them biggest first costs $124,000 (tested in python3). The estimates are rough, so use them to start the conversation, not to end it.",
        { title: "Two stakeholders want conflicting things from one dashboard (BI-144)", head: ["Level", "They ask", "A short answer"], rows: [
          ["Opening", "Sales wants bookings as the headline, finance wants recognized revenue. Same page. What do you do?", "Ask what decision each makes with it. Both numbers are valid, so give each its own clear name and definition, and never show two numbers under one name."],
          ["Then", "Both want theirs as the headline.", "The dashboard has one main audience, and its owner picks the headline. The other team gets its own page or a saved view, with the same definitions."],
          ["Then", "Your manager says just pick one and ship.", "Pick, write the choice and the reason into the definition, and tell both teams before release, so nobody finds out from the page."]
        ] },
        { title: "Moving a report from Excel to Power BI (BI-091)", head: ["Level", "They ask", "A short answer"], rows: [
          ["Opening", "Finance rebuilds a weekly report in Excel by hand. How do you persuade them to move it?", "Start from their cost: the hours each week and the last time a number was wrong. Rebuild that one report, match it to their Excel to the cent, and let it refresh from the source on a schedule, up to 8 times a day on a Pro license. [[ms-refresh]]"],
          ["Then", "They say Excel works fine.", "Agree that it works. Offer to run both side by side for a month, and let the numbers and the saved hours make the case."],
          ["Then", "What do they lose?", "Changing a cell by hand, some quick one-off analysis, and money for licenses and training. Keep an export to Excel, and name one owner for the new report."]
        ] },
        "The steps in Power BI itself are in Power BI service, Power Query and Excel, in the BI guide."
      ],
      breaks: [
        "**Saying yes to the loudest person.** Loud is not the same as urgent.",
        "**Deciding the priorities yourself.** Lay out the trade-off; the owner of the priorities decides.",
        "**Two numbers under one name on one page.**",
        "**Selling the tool instead of the saved hours.**"
      ],
      checks: [
        "Say what cost of delay is in one sentence, and rank three requests by it.",
        "Have one sentence for when two teams want different headline numbers.",
        "Prepare the Excel answer around the hours and the errors, not the features."
      ],
      q: "Three managers each tell you their request is the most urgent. How do you decide what to do first?",
      a: "First I would put all three on one list, so everyone sees the same picture. Then I would ask each manager the same question: what happens if this waits two weeks? That tells me the cost of delay, such as overtime at month end, or missed sales. I would also estimate how long each takes. A small request with a high cost of delay usually goes first, because it stops the loss quickly. Then I would take the list, with my suggested order and the reasons, to the person who owns our priorities, usually my manager or the sponsor, and let them decide. Once they have, I would tell all three managers the order and the dates, in writing, so nobody is surprised. If one of them still disagrees, I invite them to make the case to the same decision maker, with the numbers.",
      short: "I put all three on one list and ask each manager what happens if theirs waits two weeks, which gives the cost of delay. I also estimate how long each takes, because a small request with a high cost of delay usually goes first. I take my suggested order to the person who owns our priorities and let them decide. Then I tell all three managers the order and the dates in writing.",
      points: ["**One list.** Put all three requests on one list, so everyone sees the same picture.", "**Cost of delay.** Ask each manager what happens if theirs waits two weeks.", "**Size matters.** A small request with a high cost of delay usually goes first.", "**Owner decides.** Take the order and the reasons to whoever owns the priorities, such as your manager or the sponsor.", "**In writing.** Tell all three the order and dates; anyone who disagrees makes the case to the same decision maker."],
      basis: "know",
      next: [
        { q: "What are cost of delay and WSJF?", a: "Cost of delay is what it costs to get something a week or a month later. Weighted Shortest Job First divides it by the size of the job, so small urgent work goes first. [[wiki-cod]]" },
        { q: "A manager insists theirs is urgent, but nothing is lost if it waits.", a: "Ask for the date or the decision behind it. If there is none, say when it is planned and why, and offer the smallest piece that helps now." },
        { q: "Two directors both claim the top spot, and your manager will not choose.", a: "Write down both requests, their cost of delay and the order you suggest, and ask your manager to confirm it by a set day. Say that without an answer you will start with the one that loses more each week." }
      ],
      terms: ["escalation", "kpi"],
      see: "bi#t-semantic bi#t-service",
      s: "wiki-cod ms-refresh meet-ba meet-da meet-pbi" },

    { id: "ba-notready", group: "ba", imp: "less", title: "When the data or the sign-off is not ready",
      why: "Rows BI-130 (the source data cannot support the revenue KPI a stakeholder asked for), BI-122 (client sign-off is late but the deadline has not moved) and BI-137 (a time business knowledge caught an error that validation rules missed, 4 interviews). Our count: 3 rows and 6 recorded interviews, all from MeetAssist, so tagged Less important. [[meet-ba meet-da]]",
      what: "When the data cannot give the number someone asked for, or the client has not approved the plan, say so early, with evidence and dated options, and let the person who owns the decision choose. A KPI (key performance indicator) is one of the few numbers chosen to steer decisions.",
      more: [
        { title: "Late sign-off, and the date has not moved (BI-122)", head: ["Level", "They ask", "A short answer"], rows: [
          ["Opening", "The client has not signed off the requirements, and go-live has not moved. How do you proceed?", "Lay out dated options: start at risk on the parts least likely to change, with the assumptions in writing; cut scope; or move the date. Ask the sponsor to choose by a set day, and log it as a risk."],
          ["Then", "The sponsor will not choose.", "Write that without a decision by that day, the date slips by the days lost, and send it to the sponsor and your manager."],
          ["Then", "You started at risk, and now the client changes a requirement.", "Treat it as a change request: size it, show what it costs in days, and let the sponsor decide. The written assumptions show what was agreed."]
        ] },
        { title: "A story where business knowledge caught what the checks missed (BI-137)", items: [
          "Use your own true story. The order: the rule you knew from the business, the number that passed every automated check but broke that rule, how you showed it to the owner, and the check you added so it cannot happen again.",
          "**An example of the kind of rule:** billing starts on the service date, not the signing date. A row with a service date before the signing date passes the not-null and unique tests, but it is wrong.",
          "**If they ask why the rules missed it:** automated tests check shape (empty, duplicate, wrong type). Business rules check meaning, and someone has to know the rule first.",
          "**If you have no such story:** say so, and describe how you would look for one: compare a total with a number the business already trusts, such as the bank statement."
        ] }
      ],
      breaks: [
        "**Building a number you know is wrong, and hoping nobody asks.**",
        "**Saying no without an alternative.** Lead with what you can give this week.",
        "**Waiting quietly for a late sign-off.** Silence makes the date your problem.",
        "**Telling a made-up data story.** Interviewers ask follow-ups until a made-up story breaks."
      ],
      checks: [
        "Have the three parts of the KPI answer: the evidence, the nearest measure you can support, and what the exact one would take.",
        "Say the three options for a late sign-off.",
        "Write down one true story where you caught a wrong number, in the order above."
      ],
      q: "A director wants monthly revenue by product line as a KPI, but the billing system records revenue only per invoice, not per product. What do you do?",
      a: "I would tell the director early, before building anything, and show the evidence: a few real invoices with one amount and several products on them. Then I would offer what I can support now. The order system records each product and its price, so I can report ordered revenue by product line. I would explain how that differs from billed revenue, such as cancellations and discounts applied at billing, and compare the two totals for a recent month to show how close they are. Then I would say what the exact KPI would take: adding the product to each invoice line in billing, with the billing team's estimate of the time and cost. I would let the director choose between the two, and write the choice and its limits into the metric definition. That way the dashboard never shows a number that looks more exact than it is.",
      short: "I tell the director early, before building anything, with a few real invoices that show one amount for several products. Then I offer what I can support now: ordered revenue by product line from the order system, compared with billed revenue for a recent month. I say what the exact KPI would take, adding the product to each invoice line in billing, and let the director choose, writing the limits into the definition.",
      points: ["**Tell early.** Before building, show real invoices with one amount and several products.", "**What you can give.** Ordered revenue by product line, from the order system.", "**Explain the gap.** Cancellations and discounts at billing differ; compare both totals for a recent month.", "**Exact option.** Add the product to each invoice line in billing, with the billing team's estimate.", "**Director decides.** Write the choice and its limits into the metric definition."],
      basis: "know",
      next: [
        { q: "They say: just estimate it.", a: "Split each invoice by a stated rule, such as each product's share of the order, and label the number as an estimate on the page. Check it once against a month you can verify, and show the size of the error." },
        { q: "How do you tell them without sounding like you are blocking?", a: "Lead with what you can give this week, then what the exact number would take. The director then chooses between two options instead of hearing a no." },
        { q: "Tell me about a time business knowledge caught an error that validation rules missed.", a: "Answer with your own story in four parts: the business rule you knew, the number that passed every check but broke it, how you showed it to the owner, and the check you added. The frame is under A story where business knowledge caught what the checks missed." }
      ],
      terms: ["kpi", "change-request", "metric-definition"],
      see: "bi#t-quality",
      s: "meet-ba meet-da" },

    { id: "ba-leaders", group: "ba", imp: "more", title: "Explaining to leaders: one slide, a dashboard, a CEO's decision",
      why: "Rows BI-124 (put your recommendation on one slide for a board, 2 interviews), BI-125 (help a CEO, not only a CIO, make the decision, 2 interviews), BI-090 (present a dashboard to senior leaders) and BI-149 (turn messy data into a story for leadership). Our count: 4 rows, all from MeetAssist. Tagged More important since the review of 2026-12-23, because the postings name it: 8 of the 13 analyst postings the owner saved ask for presenting or explaining findings to leaders, stakeholders, business partners or non-technical people, and Navy Federal's business analyst posting asks for executive summaries for senior stakeholders (our count). [[meet-ba meet-pbi]]",
      what: "Leaders want the decision first, then the one number behind it, the main risk and the cost. Bottom line first means the answer comes in the first sentence, and the detail waits for their questions.",
      more: [
        { title: "One slide for a board (our layout)", head: ["Part of the slide", "Example (made up)"], rows: [
          ["Title: the decision you ask for", "Approve $1.2M to replace the claims system this year"],
          ["One number, against its target", "Claims take 18 days to pay; the target is 10"],
          ["The main risk, and what you will do", "Staff training could slow the first quarter; we run both systems for 6 weeks"],
          ["The cost and the ask", "$1.2M over two years; a yes today keeps the June start"]
        ] },
        "Everything else, the method, the other options and the data, goes in an appendix. Give one main risk, because a list of ten tells the board nothing about which one matters.",
        { title: "The CEO decides, not the CIO (BI-125)", head: ["Level", "They ask", "A short answer"], rows: [
          ["Opening", "The CIO likes your analysis, but the CEO makes the call. What changes?", "Drop the system detail. Speak in revenue, cost, risk and time, give two or three options with your recommendation, and say what you need from them."],
          ["Then", "The CEO asks: so what?", "Tie the finding to a goal they already track, such as cost per claim or customers lost, with the size of the change."],
          ["Then", "You get two minutes.", "The recommendation, one reason, the main risk and the ask. Offer the detail if they want it."]
        ] },
        { title: "Present a dashboard to senior leaders (BI-090)", head: ["Level", "They ask", "A short answer"], rows: [
          ["Opening", "Present this dashboard to the leadership team.", "Start with the one message it shows this month, then how to read the main number: its definition and when it was updated. Then what changed and why, and the decision or the ask. Do not tour every chart."],
          ["Then", "A leader asks for a number that is not on it.", "Say whether it exists and when you can send it, and note it as a request. Do not build it live in the meeting."],
          ["Then", "Nobody opens the dashboard after the meeting.", "Ask what decision they make and when, and fit the page to that. A short weekly note with the one message and a link often works better than the page alone."]
        ] },
        "How to critique and improve the dashboard itself is in Critiquing and improving a dashboard, in the BI guide."
      ],
      breaks: [
        "**Starting with the method.** Leaders want the answer first.",
        "**A slide with ten numbers.** Pick the one that supports the decision.",
        "**No ask.** End with what you need from them, and by when.",
        "**Guessing when a number is challenged.** Give the definition and the source, or say when you will know."
      ],
      checks: [
        "Write one board slide for a past project: a title that is a decision, one number, one risk, the cost.",
        "Say one of your projects in money, risk and time, in under a minute.",
        "Practice opening a dashboard review with its one message for this month."
      ],
      q: "Put your recommendation on one slide for the board.",
      a: "The title of the slide is the decision I am asking for, written as a sentence, such as: approve $1.2 million to replace the claims system this year. Under it I put three things. First, the one number that supports it, against its target: claims take 18 days to pay, and the target is 10. Second, the main risk and what we will do about it: training could slow the first quarter, so we run both systems for six weeks. Third, the cost and the ask: $1.2 million over two years, and a yes today keeps the June start. Everything else, the method, the other options and the data, goes in an appendix, ready for questions. I would choose one main risk on purpose, because the board needs to know which risk matters most, not every risk there is.",
      short: "The title is the decision, as a sentence: approve $1.2 million to replace the claims system this year. Under it goes the one number against its target: claims take 18 days to pay, and the target is 10. Then come the main risk, that training could slow the first quarter, with our answer of running both systems for six weeks, and the cost and the ask. Everything else goes in an appendix.",
      points: ["**Title is the decision.** Approve $1.2 million to replace the claims system this year.", "**One number.** Claims take 18 days to pay; the target is 10.", "**One main risk.** Training could slow the first quarter, so we run both systems for six weeks.", "**Cost and ask.** $1.2 million over two years; a yes today keeps the June start.", "**Appendix.** The method, other options and data go behind the slide, ready for questions."],
      basis: "know",
      next: [
        { q: "A board member challenges your number.", a: "Give its definition and its source in one sentence. If that does not settle it, say when you will have the answer, and follow up in writing; do not guess in the room." },
        { q: "What goes in the appendix?", a: "The method, the options you did not recommend and why, the data and its limits, and the detailed costs, so you can answer questions without crowding the slide." },
        { q: "How would you turn messy data into a story for leaders?", a: "One message per slide, written as a sentence in the title, in the order situation, finding, so what, ask. Say once, plainly, what the data cannot tell." }
      ],
      terms: ["bottom-line-first"],
      see: "bi#t-dashboard",
      s: "meet-ba meet-pbi" },

    { id: "ba-process", group: "ba", imp: "less", title: "Finding where a process loses time",
      why: "Row BI-128 (how do you find inefficiencies in a process; the follow-up is to test a change and compare the results). Our count: 1 row, from MeetAssist, so tagged Less important. [[meet-ba]]",
      what: "Map the steps as they happen today, time the work in each step and the wait between steps, and count the handoffs and rework. Most of the time is usually waiting. Change one thing at the biggest wait, and measure before and after. Value stream mapping is a Lean method that draws the current state of a process and designs a future one. [[wiki-vsm]]",
      more: [
        { title: "Paying a supplier invoice (made up, tested in python3)", head: ["Step", "Work", "Wait before the next step"], rows: [
          ["Log the invoice", "10 minutes", "1 day"],
          ["Match it to the purchase order", "15 minutes", "2 days"],
          ["Manager approval", "5 minutes", "4 days"],
          ["Weekly payment run", "10 minutes", "3 days"]
        ] },
        "The work adds up to 40 minutes, but the invoice takes about 10 working days from start to end, so the work is under 1% of the time (40 of 4,800 working minutes). The biggest wait is approval. Lean thinking counts waiting as waste that adds no value. [[wiki-vsm]]",
        "**Test one change.** For example, approve invoices under $1,000 automatically, in one region first. If the median days to pay fall from 10 to 6 there, and from 10 to 9.5 in a region without the change, the change is worth about 3.5 days (worked out). That comparison is explained in Difference in differences, when you cannot run a test.",
        "**Where to get the times.** Timestamps in the system (logged, matched, approved, paid) are better than estimates. Watch the work once to find the steps that leave no timestamp, such as emails to chase an approval."
      ],
      breaks: [
        "**Mapping the process as the manual says it works.** Map what people do.",
        "**Timing only the work.** The waits are usually the larger part.",
        "**Changing three things at once.** Then you cannot tell which one helped.",
        "**Measuring after the change only.** Without the before, there is no result."
      ],
      checks: [
        "Map a process you know: steps, work time, wait time.",
        "Work out the share of the total time that is work.",
        "Say how you would test one change against a part that did not change."
      ],
      q: "How would you find where a process is losing time?",
      a: "I would start by mapping the process as it really runs today, not as the manual says. I would sit with the people who do it, follow a few real cases from start to end, and write down each step, who does it, and the handoffs. Then I would time it, ideally from system timestamps: how long the work in each step takes, and how long the case waits before the next step. In most processes the waits are far longer than the work. For an invoice, the work might be 40 minutes and the whole trip ten working days. I would also count rework, such as invoices sent back for a missing purchase order. The biggest wait is the place to start. I would change one thing there, try it on part of the work, and compare the time before and after, against a part that did not change.",
      short: "I map the process as it really runs, not as the manual says, and time each step's work and the wait before the next, ideally from system timestamps. The waits are usually far longer: an invoice might take 40 minutes of work and ten working days. I start at the biggest wait, change one thing on part of the work, and compare before and after against a part that did not change.",
      points: ["**Map reality.** Follow real cases as the process runs today, not as the manual says.", "**Time work and waits.** For each step, the work and the wait before the next, ideally from system timestamps.", "**Waits dominate.** An invoice might need 40 minutes of work but ten working days in all.", "**Count rework.** Such as invoices sent back for a missing purchase order.", "**Change one thing.** At the biggest wait, on part of the work, compared with a part that did not change."],
      basis: "know",
      next: [
        { q: "How do you know the change worked?", a: "Compare the same measure, such as the median days to pay, before and after in the pilot group, and against a group without the change over the same weeks. That removes changes that hit everyone, such as a holiday month." },
        { q: "The team says the process is fine.", a: "Show them their own timestamps: the share of time a case spends waiting. Ask which wait bothers them most, and start there." },
        { q: "The biggest wait is in another team.", a: "Bring that team the numbers and ask what slows them, because the wait often has a reason, such as a missing field. Agree on one change with their manager, and measure it together." }
      ],
      terms: ["lead-time", "bottleneck", "as-is-to-be"],
      see: "analytics#t-ab-did",
      s: "wiki-vsm meet-ba" }
  ]);
})();
