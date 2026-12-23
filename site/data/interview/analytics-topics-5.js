// Statistics, tests, metrics and cases, part 7: business analyst questions on user stories, Jira, Scrum, SAFe and UAT.
// Most of the evidence for these comes from one prep vendor (MeetAssist), which says how many interviews reported each
// question; each topic's why says so. The basics (INVEST, swimlanes, MoSCoW) are in the study guide section
// "Requirements, delivery, and balance sheet risk".
(function () {
  var G = window.INTERVIEW.analytics;

  G.topics = (G.topics || []).concat([
    { id: "ba-story", group: "ba", imp: "more", title: "A user story with acceptance criteria you can test",
      why: "User stories are the most asked business analyst topic in the bank: 9 rows covering about 16 reported interviews by our count (BI-114 to BI-117, BI-153, BI-155 to BI-157 and BI-160). Almost all of it comes from one prep vendor, MeetAssist, which counts the interviews that reported each question; we found few other reports, so treat the numbers as one source's. Business analyst postings at banks, such as Navy Federal's, ask for user stories and acceptance criteria. [[meet-ba meet-agile]]",
      what: "A user story says who wants what and why, in one sentence. Acceptance criteria turn it into checks a tester can mark pass or fail. Write them as Given, When, Then, and include the case the rule blocks and the boundary. [[aa-story]]",
      more: [
        "**Card, Conversation, Confirmation.** The story is a short card, the details come from a conversation, and the acceptance tests confirm it. [[aa-story]]",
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
      basis: "sample",
      next: [
        { q: "What makes a criterion testable?", a: "One observable result with exact values, such as an amount or a message. Words like fast or easy need a number." },
        { q: "Which balance does the rule use, and who decides?", a: "The product owner or the business owner of the rule decides. I bring the question with an example, and write the answer into the criteria." },
        { q: "When is a story ready to start?", a: "When it meets the team's Definition of Ready, such as clear criteria, a size and no open questions. Done is about the finished work; ready is about starting it. [[aa-dor]]" },
        { q: "Now write one for checking a patient's insurance before a visit.", a: "As a front desk agent, I want to check a patient's coverage before the visit, so that the patient knows the copay. Criteria: an active plan shows the copay; an inactive plan shows a message and the self-pay price; if the insurer does not answer, the agent can retry or mark it for a manual check." }
      ],
      terms: ["user-story", "given-when-then", "invest", "definition-of-done"],
      s: "aa-story aa-dor scrum meet-ba meet-agile" },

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
      why: "Rows BI-121 (what a business analyst does in SAFe, 2 interviews), BI-123 (the Scrum events and the analyst's part in each) and BI-154 (a change request in the middle of a sprint, 4 interviews). Our count: 3 rows, all from MeetAssist. Agile against waterfall (BI-151) is in Agile, Scrum and requirements on this site. [[meet-ba meet-agile]]",
      what: "Scrum names three accountabilities, the Product Owner, the Scrum Master and the Developers, and no business analyst. An analyst usually works with the Product Owner on the backlog. SAFe runs many teams as one Agile Release Train that plans together at PI Planning. [[scrum safe-pi]]",
      more: [
        { title: "The events, and the analyst's part [[scrum]]", head: ["Event", "What it is for", "The analyst's part"], rows: [
          ["Refinement (ongoing)", "Breaking down and defining backlog items", "Write stories and criteria; answer questions"],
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
      basis: "know",
      next: [
        { q: "And in SAFe?", a: "Many teams form one Agile Release Train that plans together at PI Planning, a 2-day event every 8 to 12 weeks. The analyst helps prepare features with criteria and dependencies before it, and splits them into stories with the teams. [[safe-pi]]" },
        { q: "A change request arrives in the middle of a sprint.", a: "Take it to the Product Owner with what it would cost: what would have to come out, and whether it endangers the Sprint Goal. If it can wait, it goes into the backlog for the next sprint. [[scrum]]" },
        { q: "What is the difference between the Product Owner and the analyst?", a: "The Product Owner decides what is built and in what order, and is accountable for value. The analyst helps by finding and writing the details that make each item clear and testable." },
        { q: "How does the team decide how much work fits in the sprint?", a: "From velocity and capacity: velocity is the points the team finished in recent sprints, and capacity is how much of the team is there this sprint. If velocity averages 30 points and holidays leave 40 of 50 person-days, plan about 30 x 0.8 = 24 points. The Scrum Guide says knowing past performance and upcoming capacity makes the forecast more confident. [[scrum]]" }
      ],
      terms: ["product-owner", "sprint-goal", "sprint-review", "velocity"],
      s: "scrum safe-pi meet-ba meet-agile" },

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
      basis: "know",
      next: [
        { q: "A tester reports something that is really a new request.", a: "Thank them, log it as a change request, and take it to the product owner. It does not block sign-off unless the product owner says it must be in this release." },
        { q: "Two days before go-live, a high-priority defect is open.", a: "The exit criteria say it must be resolved. Give the options: fix and retest, delay, or go live with a workaround that the sponsor approves in writing. The sponsor decides. [[uark-uat]]" },
        { q: "How do you handle requirements that are not clear?", a: "Ask for a real example, write back what you understood as a criterion with numbers, and get the business owner to confirm it in writing before the team builds it." }
      ],
      terms: ["user-acceptance-test", "definition-of-done"],
      s: "uark-uat meet-ba" }
  ]);
})();
