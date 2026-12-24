// Quiz questions, primary topics Scope, schedule and critical path, Budget, earned value and KPIs, Agile, Scrum and hybrid delivery, and Hiring process. Original practice questions written from the source in s. None is an employer's test question.
// Fields: as in the other question files.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "prog-01",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "The brief is one line: \"Modernize patient check-in at our 12 clinics.\" You draft four goals for the sponsor. Which one gives the program the best start?",
    "o": [
      "New kiosks live in all 12 clinics by the end of next June, inside the approved budget",
      "90 percent of patients checked in within 5 minutes by next June, inside the budget",
      "The best check-in experience of any clinic group in the region within two years",
      "A steering group, a program office and a weekly status report, all in place by the end of March"
    ],
    "a": [1],
    "e": "It names a result for patients, a number and a date, so anybody can see whether the program worked. Washington State's charter guide asks for the same: measurable business outcomes and customer value, not technology alone.",
    "w": [
      "Kiosks can be live while patients still wait, so this dates the equipment and not the result.",
      "",
      "Nobody can measure \"best\", so nobody can say when the program is done.",
      "This sets up the work, but it says nothing about what changes for patients."
    ],
    "s": "https://watech.wa.gov/s1-project-charter",
    "from": ["quiz-2026-12-24:prog-01"]
  },
  {
    "id": "prog-02",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "A program wants patients checked in within 5 minutes. It watches four numbers, and wants all four to be low. Which one is the guardrail, the number that must not get worse while you chase the goal?",
    "o": [
      "The share of patients who wait more than 5 minutes",
      "The share of patients who still check in at the front desk",
      "The number of clinics that are late with the new check-in",
      "The share of check-ins with wrong or missing details"
    ],
    "a": [3],
    "e": "A fast check-in is no win if the records get worse, and only this number would show that harm. A guardrail does not prove that the program works; it shows that you are not paying for speed somewhere else.",
    "w": [
      "This is the goal itself, seen from the other side.",
      "This is a leading number: when it falls, the outcome should follow, so it shows progress and not harm.",
      "This shows progress against the plan, not harm done on the way.",
      ""
    ],
    "s": "https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf",
    "from": ["quiz-2026-12-24:prog-02"]
  },
  {
    "id": "prog-03",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "A phone bot costs $300,000 to build and $10,000 a month to run. It saves $5 per call. At 8,000 calls a month it pays back in 10 months. The interviewer says: \"Make it 5,000 calls.\" What is the new payback?",
    "o": [
      "20 months, because $15,000 a month is left",
      "16 months, because the calls fell by three eighths",
      "12 months, because it saves $25,000 a month",
      "10 months, because the build cost is the same"
    ],
    "a": [0],
    "e": "5,000 calls save $25,000 a month, and after the $10,000 to run the bot, $15,000 is left: $300,000 divided by $15,000 is 20 months. Calls fell by 37.5 percent, yet the payback doubled, because the running cost stays.",
    "w": [
      "",
      "This stretches the 10 months in step with the calls, as if the running cost shrank too.",
      "This divides by the whole saving and forgets the $10,000 a month to run it.",
      "The build cost is the same, but less money comes back each month to repay it."
    ],
    "s": "https://openstax.org/books/principles-finance/pages/16-1-payback-period-method",
    "from": ["quiz-2026-12-24:prog-03"]
  },
  {
    "id": "prog-04",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "You built a roadmap of twelve items to win new customers. Halfway through the year, leadership changes the goal: keep the customers we have. What do you do with the roadmap?",
    "o": [
      "Finish all twelve items first, because stopping halfway wastes the money already spent",
      "Keep the agreed order, and put items for the new goal at the end of the list",
      "Score every item again for the new goal, and show the sponsor what drops",
      "Cancel all twelve items today, and start again next week with an empty page"
    ],
    "a": [2],
    "e": "Each item earned its place by what it did for the old goal, so a new goal needs new scores. Show what moves up, what drops and what stopping costs, let the sponsor decide, and protect the dates that you promised to customers.",
    "w": [
      "Money already spent does not come back, and some items no longer help the goal.",
      "The new goal would wait behind work that no longer serves it.",
      "",
      "Some of the twelve may also help to keep customers, and some may be promised already."
    ],
    "s": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
    "from": ["quiz-2026-12-24:prog-04"]
  },
  {
    "id": "prog-05",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "A new device is in its production validation build (PVT), which tests the factory line. An engineer wants to change the molded case to stop a rattle. What does that mean for the plan?",
    "o": [
      "Nothing: this build is the place for the last design changes",
      "Little, as long as the line keeps its planned speed and its planned daily output",
      "Only a new quote from the mold maker, because testing is done",
      "New design tests, and probably a later date: the design should be final by now"
    ],
    "a": [3],
    "e": "At this stage neither the product nor its molds should change, because the build has to prove the line, not the design. A new case needs a changed mold and fresh design tests, which belong to the stage before, design validation (DVT).",
    "w": [
      "The last engineering changes belong in design validation, the stage before this one.",
      "Speed is not the point: a changed mold makes parts that nobody has tested.",
      "The old case passed its tests; the new one has not been tested at all.",
      ""
    ],
    "s": "https://formlabs.com/global/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/",
    "from": ["quiz-2026-12-24:prog-05"]
  },
  {
    "id": "prog-06",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm", "solutions"],
    "imp": { "pm": "less", "solutions": "less" },
    "q": "Business users start acceptance testing in three days. The agreed entry rule: no open blocker (a defect that stops the work) in a process under test. 40 defects are open. Two are blockers, both in returns. What do you propose to the sponsor?",
    "o": [
      "Move all testing by a week, because 40 open defects are too many to start user testing",
      "Start everything on time, and tell the testers about the two blockers in returns",
      "Start the other processes on time, and returns once its two blockers are fixed",
      "Rate the two blockers one level lower, so that every process can start on time"
    ],
    "a": [2],
    "e": "Sorted by severity and by process, only returns fails the entry rule, so only returns has to wait. Tell the sponsor which date is now at risk, and find out why two blockers got this far.",
    "w": [
      "The total says little: 38 of the 40 are not blockers, and the other processes are ready.",
      "This drops the entry rule on the first day it matters, and the returns testers would be stuck.",
      "",
      "A new label does not remove the block; it hides it from the people who sign."
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy",
    "from": ["quiz-2026-12-24:prog-06"]
  },
  {
    "id": "prog-07",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm", "solutions"],
    "imp": { "pm": "less", "solutions": "less" },
    "q": "Your go-live has to fit into a 48-hour weekend. The rehearsal, called a mock cutover, took 60 hours, and two steps had no owner. Go-live is three weeks away. What comes next?",
    "o": [
      "Fix the plan, name the owners, and rehearse again until it fits",
      "Name the two owners, and ask the business for a window of 60 hours",
      "Fix the plan, name the owners, and watch closely on the real weekend",
      "Name the two owners, and leave the longest steps until after go-live"
    ],
    "a": [0],
    "e": "A rehearsal is there to find this, and Microsoft's guide says to practice several times, until you are confident that everything goes smoothly. Give each task an owner and a backup, do some work in the weeks before, such as copying old records, and time it all again.",
    "w": [
      "",
      "The window is fixed, and a plan that just fits 60 hours has no time for a surprise.",
      "A changed plan is untested, and the real weekend is the worst time to find the next gap.",
      "If the longest step is the data load, users can't start without it: move work earlier, not later."
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy",
    "from": ["quiz-2026-12-24:prog-07"]
  },
  {
    "id": "prog-08",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm", "solutions"],
    "imp": { "pm": "less", "solutions": "less" },
    "q": "A new order system goes live on Monday. A manager says: \"If something goes wrong, we can still roll back later in the week.\" What do you answer?",
    "o": [
      "Easily until the first real orders come in; after that, it costs work",
      "Yes, because every step of the rollback worked in the rehearsal last weekend",
      "Yes, as long as the old system stays switched on for the whole week",
      "No, because the decision is final once the sponsor has said go on Sunday"
    ],
    "a": [0],
    "e": "Once people enter real orders, going back means losing them or typing them in again: that is the point of no return. AWS's cutover guide draws the same line: before new data, a rollback can be simple; after it, data may have to be moved back. Name that point in the plan, and decide before it. Only a sync back to the old system moves that point, and it has to be built before the switch.",
    "w": [
      "",
      "The rehearsal had no new orders in it, so it does not show what happens to them.",
      "The old system may run, but it does not know the orders that were entered in the new one.",
      "Before real work starts, going back is still possible; that is what the rollback plan is for."
    ],
    "s": "https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html",
    "from": ["quiz-2026-12-24:prog-08", "solutions-design:q38"]
  },
  {
    "id": "prog-09",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm", "solutions"],
    "imp": { "pm": "less", "solutions": "less" },
    "q": "Two weeks after go-live, the number of tickets has halved. The project team wants to end hypercare, the period of extra support, on Friday. What do you check first?",
    "o": [
      "Whether the number of tickets keeps falling for one more week",
      "Whether Friday is the end date that the plan set for hypercare",
      "Whether most users say in a survey that they like the new system",
      "Whether the exit criteria agreed before go-live are met"
    ],
    "a": [3],
    "e": "Hypercare ends on criteria agreed in advance, such as no critical issues, key processes running well, or a support team that solves most issues without extra help. Falling tickets are a good sign, but the project team may still be the one solving them.",
    "w": [
      "Fewer tickets do not show who solves them, or how serious the open ones are.",
      "A date alone proves nothing: if the criteria are not met by then, the problems only move to the support team.",
      "Liking the system is not the same as running the business on it without extra help.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations",
    "from": ["quiz-2026-12-24:prog-09"]
  },
  {
    "id": "prog-10",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm", "solutions"],
    "imp": { "pm": "less", "solutions": "less" },
    "q": "A month after go-live, 95 percent of users sign in every day. But half of the orders still come from the old spreadsheet. What do you do first?",
    "o": [
      "Show the sponsor the 95 percent, and aim for 100 percent next month",
      "Ask a few of those users why, and fix what gets in their way",
      "Set an end date for the spreadsheet today, and have the sponsor announce it",
      "Book one more training on how to enter orders in the new system"
    ],
    "a": [1],
    "e": "Sign-ins show that people open the system, not that they work in it, so count transactions as well. Then find the reason, such as an extra step, a missing field or a habit, fix it, and set a date to retire the spreadsheet.",
    "w": [
      "A sign-in is not an order: half of the work still happens somewhere else.",
      "",
      "The end date comes later: first learn why, because the new system may not take some of these orders yet.",
      "Training helps only when people do not know how, and you have not asked them yet."
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/change-management-transition-handover",
    "from": ["quiz-2026-12-24:prog-10"]
  },
  {
    "id": "prog-11",
    "t": "cost",
    "topics": ["cost"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "The contractor's monthly bill shows the $200,000 drywall line at 60 percent. On your site walk, 40 percent is up. Another $20,000 of board is stored on site, and the contract pays for stored material. What should the line show?",
    "o": [
      "$120,000, the amount that was billed",
      "$80,000, the work in place alone",
      "$100,000, the work in place plus the stored board",
      "$140,000, what was billed plus the stored board on site"
    ],
    "a": [2],
    "e": "40 percent of $200,000 is $80,000 of work in place, and the stored board adds $20,000, so the line should show $100,000, or 50 percent. The architects' standard payment form (AIA) counts it the same way, so ask for a corrected line before the architect certifies the payment.",
    "w": [
      "The bill is a claim; your site walk shows less work than that.",
      "This leaves out the stored board, which this contract pays for.",
      "",
      "This adds the board to a number that is already too high."
    ],
    "s": "https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet",
    "from": ["quiz-2026-12-24:prog-11"]
  },
  {
    "id": "prog-12",
    "t": "cost",
    "topics": ["cost"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "A hospital wants the corridor next to its burn unit sanded and repainted. The contractor can start on Monday. What has to come first?",
    "o": [
      "A notice to patients and visitors, with the dates and the noisy hours",
      "An infection control risk assessment for this work near these patients",
      "A certificate of occupancy for the corridor from the local officials",
      "A night schedule, so that all the dust has settled before the morning rounds"
    ],
    "a": [1],
    "e": "Sanding makes dust, and burn patients are at high risk. So a team rates the work against the patients nearby and sets precautions, such as negative air pressure and HEPA filters. Put those into the contract, so that the price includes them.",
    "w": [
      "Worth doing, but a notice keeps no dust away from patients.",
      "",
      "That paper lets people use a finished space; it sets no rules for dust during the work.",
      "Night work alone does not keep dust out of the air that patients breathe."
    ],
    "s": "https://www.ashe.org/sites/default/files/ashe/QuickGuideInfectionPreventionRiskAssessments.pdf",
    "from": ["quiz-2026-12-24:prog-12"]
  },
  {
    "id": "prog-13",
    "t": "cost",
    "topics": ["cost"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "You are planning a building that will be handed over in July. Its boilers cannot be tested at full load in summer. What do you do?",
    "o": [
      "Accept the boilers in July, on the strength of the maker's factory test",
      "Hold back the handover of the whole building until the first cold week",
      "Write a winter test into the contract, and hold some money for it",
      "Have the building's own staff test the boilers when winter comes"
    ],
    "a": [2],
    "e": "Some systems can only be tested in the right season. GSA, which runs federal buildings, says to define such tests clearly in the construction documents, because some of the contractor's people must come back. Money may have to be withheld for them, and the test stays in the issues log until it passes.",
    "w": [
      "A factory test does not show that the boilers work in this building, with its pipes and controls.",
      "One seasonal test is no reason to keep a finished building empty for months.",
      "",
      "The contractor owes you a working system, so your staff should watch the test, not take it over."
    ],
    "s": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
    "from": ["quiz-2026-12-24:prog-13"]
  },
  {
    "id": "prog-14",
    "t": "cost",
    "topics": ["cost"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "A building reaches substantial completion, the point at which the owner can use it, on June 1. The contractor plans to train the building staff and hand over the test records in July. What do you answer?",
    "o": [
      "Good: people learn best when the building is already in use",
      "Good, if the sessions are recorded and the files are sent to us",
      "Too early: wait until the first year's warranty has run out",
      "Too late: most of it belongs before substantial completion"
    ],
    "a": [3],
    "e": "From that day on, the staff must run the building. So the guide of GSA, which runs federal buildings, puts most training and the commissioning records before it, with some training afterward. A closeout log, started months earlier, gives each item an owner and a date.",
    "w": [
      "Follow-up training helps, but somebody has to run the building on the first day.",
      "Recording the sessions is good practice, but it does not cure the late date.",
      "By then the staff have run the building for a year without training or records.",
      ""
    ],
    "s": "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
    "from": ["quiz-2026-12-24:prog-14"]
  },
  {
    "id": "prog-15",
    "t": "cost",
    "topics": ["cost"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "A federal building is substantially complete, so the owner can use it. A colleague wants to keep all the retainage, money held back from earlier payments, until the last warranty paper arrives. What does the federal payment clause allow?",
    "o": [
      "Keep only what protects the government, and release the rest",
      "Keep all of it until every single document has been handed over",
      "Keep nothing, because the building can already be used",
      "Keep all of it, but pay the contractor interest each month"
    ],
    "a": [0],
    "e": "At substantial completion, the contracting officer may keep an amount that is adequate to protect the government, and releases the other money withheld. The final payment comes after all work is accepted, with a voucher and a release of claims; private contracts set their own terms.",
    "w": [
      "",
      "The clause limits what is kept to what protection needs, and one paper does not need all of it.",
      "Open items still need some cover, and the clause allows a reasonable amount.",
      "The clause says how much may be kept; interest does not make it right to hold the rest."
    ],
    "s": "https://www.acquisition.gov/far/52.232-5",
    "from": ["quiz-2026-12-24:prog-15"]
  },
  {
    "id": "prog-16",
    "t": "delivery",
    "topics": ["delivery"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "An AC load has 6 ohms of resistance in series with 8 ohms of reactance, the opposition from coils and capacitors. The supply is 120 volts. What current flows?",
    "o": [
      "About 8.6 amps, because 6 and 8 make 14 ohms",
      "12 amps, because together they make 10 ohms",
      "15 amps, because only reactance counts in AC",
      "20 amps, because only resistance limits current"
    ],
    "a": [1],
    "e": "Resistance and reactance are 90 degrees apart, so they add like the short sides of a right triangle. Here, 6 squared plus 8 squared is 100, and its square root is 10 ohms, the impedance (Z). Ohm's law then works as usual: 120 divided by 10 is 12 amps.",
    "w": [
      "Plain addition ignores that the two are 90 degrees out of step.",
      "",
      "The resistance is still in the circuit and limits the current too.",
      "That holds for a pure resistor, where impedance and resistance are the same."
    ],
    "s": "https://hyperphysics.gsu.edu/hbase/electric/imped.html",
    "from": ["quiz-2026-12-24:prog-16"]
  },
  {
    "id": "prog-17",
    "t": "delivery",
    "topics": ["delivery"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "The same customer is \"Acme Inc\" in sales, \"ACME\" in billing and \"Acme, Inc.\" in support. A director wants one customer list that stays right. What do you propose?",
    "o": [
      "Match the copies, merge them into one trusted record, and feed it back to each system",
      "Export all three lists every month, and remove the duplicates by hand in a spreadsheet",
      "Make the billing system's spelling the standard, and ask the other two teams to use it",
      "Add a search that ignores capitals and commas, so that each team finds the customer"
    ],
    "a": [0],
    "e": "This is master data management. The trusted version is called the golden record, rules say which system wins for each field, and sending it back keeps the systems in step. The program manager settles who owns customer data and who reviews matches that are unsure.",
    "w": [
      "",
      "The list is clean on one day, and then the three systems drift apart again.",
      "A spelling rule does not merge the records that exist or stop new copies.",
      "People find the customer faster, but three versions of the record are still there."
    ],
    "s": "https://learn.microsoft.com/en-us/purview/data-governance-master-data-management",
    "from": ["quiz-2026-12-24:prog-17"]
  },
  {
    "id": "prog-18",
    "t": "delivery",
    "topics": ["delivery"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "An engineer needs code inside PostgreSQL that archives old orders in batches. Each batch must be final as soon as it is done, even if the server stops during the next one. Should it be a function or a stored procedure, and why?",
    "o": [
      "A function, because it can run inside any query",
      "A function, because it can return a row count",
      "A procedure, because it can commit while it runs",
      "A procedure, because it runs faster than a function"
    ],
    "a": [2],
    "e": "In PostgreSQL, a procedure runs on its own with CALL, and it may commit (make the changes final) as it goes. The CALL itself must not be inside a larger transaction block. A function runs as part of a query and cannot commit.",
    "w": [
      "Being part of a query is exactly why a function cannot commit on the way.",
      "Functions do return values, but this job needs commits, and a procedure can hand back a number too, through an output parameter.",
      "",
      "Speed is not the difference; control over the transaction is."
    ],
    "s": "https://www.postgresql.org/docs/current/xproc.html",
    "from": ["quiz-2026-12-24:prog-18"]
  },
  {
    "id": "prog-19",
    "t": "delivery",
    "topics": ["delivery"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "An interviewer asks: \"Your team writes its own app, but nobody on it can look after servers. Would you pick IaaS, PaaS or SaaS?\" What do you say?",
    "o": [
      "PaaS: we bring our code, and the provider runs the servers and operating system",
      "IaaS: we rent virtual machines, and the provider patches and restarts them for us",
      "SaaS: we use the provider's finished app, so nobody has to write or run anything",
      "PaaS or IaaS, whichever costs less: the provider does the same work in both of them"
    ],
    "a": [0],
    "e": "PaaS is platform as a service: you control your app and some settings, and the provider runs the servers and the operating system. That is how NIST, the US standards institute, defines it. Pick IaaS (infrastructure) when you need control of the operating system, and SaaS (software) for a standard business process.",
    "w": [
      "",
      "On rented machines the operating system is yours, so somebody on your team would have to patch it.",
      "That is somebody else's app, and this team needs to run its own.",
      "The split is not the same: with IaaS, the operating system stays with your team."
    ],
    "s": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf",
    "from": ["quiz-2026-12-24:prog-19"]
  },
  {
    "id": "prog-20",
    "t": "delivery",
    "topics": ["delivery"],
    "roles": ["pm"],
    "imp": { "pm": "less" },
    "q": "A new customer API goes to design review next week. Security asks your team for a threat model. What do you bring?",
    "o": [
      "A list of last year's security incidents, with the cost of each one",
      "The penetration test report that an outside firm wrote on the old API",
      "A signed form which says that the team has followed the security policy",
      "A drawing of the data flows, with what can go wrong and your response"
    ],
    "a": [3],
    "e": "A threat model asks four questions about a drawing of the system: what are we building, what can go wrong, what will we do about it, and did we do well enough? Start where data crosses a trust boundary, such as from the internet to the API.",
    "w": [
      "This looks back at other systems; a threat model looks at the design in front of you.",
      "A test of the old API says little about a new design that is not built yet.",
      "A signature shows that somebody read the rules, not where this design can be attacked.",
      ""
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
    "from": ["quiz-2026-12-24:prog-20"]
  },
  {
    "id": "prog-21",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "A fitness app gives a badge for 300,000 steps in March. A walker had no signal on March 31, so the phone sent that day's steps on April 2. What should the design do with them?",
    "o": [
      "Count them in April, the month in which the server received them",
      "Add them to March in a later correction, and say when a total is final",
      "Drop them, because the March total was already closed and shown to users",
      "Hold the whole March total back until every phone in the app has reported"
    ],
    "a": [1],
    "e": "Count by event time, the moment something happened, not by arrival time, because phones go offline and send late. The design needs a place for late events, such as a nightly recount from the stored raw events, and a clear word on which number is final.",
    "w": [
      "Arrival time depends on the network, so the same steps could land in either month.",
      "",
      "A total can be corrected, and dropping the steps punishes walkers for having no signal.",
      "Some phones will never report, so the total would never be ready."
    ],
    "s": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/",
    "from": ["quiz-2026-12-24:prog-21"]
  },
  {
    "id": "prog-22",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "A family picks the last campsite and starts to pay. An engineer wants to keep the site's database row locked until the payment is done, in one transaction. Nobody should pay for a site that is gone. What do you suggest?",
    "o": [
      "Keep the lock, but end the transaction if nobody has paid after 15 minutes",
      "Take no hold, and give the site to the first family whose payment goes through",
      "Mark the site held for 15 minutes, end the transaction, then take the payment",
      "Mark the site sold before the payment, so that nobody else can choose it"
    ],
    "a": [2],
    "e": "A hold is a status and an end time, set in one short transaction (steps that count as one), only if the site is still free. The next family gets an answer at once, and a hold that runs out frees the site. PostgreSQL's manual calls it a bad idea to keep transactions open while waiting for a user.",
    "w": [
      "Everybody else who wants that site waits on the lock, for up to 15 minutes, without an answer.",
      "Two families can pay for one site, and one of them then needs a refund.",
      "",
      "If the family closes the page, the site stays sold and empty."
    ],
    "s": "https://www.postgresql.org/docs/current/explicit-locking.html",
    "from": ["quiz-2026-12-24:prog-22"]
  },
  {
    "id": "prog-23",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "Your new hardware monitoring pages the on-call engineer 60 times a night about disk and memory readings. Users notice nothing. What do you change?",
    "o": [
      "Page for what users feel, and send the rest to a ticket queue",
      "Put a second engineer on the night shift to share the pages",
      "Raise every limit by half, so that fewer readings cause a page",
      "Turn the pages off at night, and read the alerts in the morning"
    ],
    "a": [0],
    "e": "Google's advice is to page a person for urgent problems that users feel or soon will, because too many pages teach people to ignore the real one. A failing disk still needs work, so it becomes a ticket with the part and the slot.",
    "w": [
      "",
      "Now two people learn to ignore the same noise.",
      "A blunt change can hide real faults, and it still pages people about things that users do not feel.",
      "A real outage at 2 a.m. would wait until the morning."
    ],
    "s": "https://sre.google/sre-book/monitoring-distributed-systems/",
    "from": ["quiz-2026-12-24:prog-23"]
  },
  {
    "id": "prog-24",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "In a live quiz, answers close for everybody 10 seconds after the host asks the question. The draft design uses standard live video (HLS), cut into 6-second segments. What do you say in the review?",
    "o": [
      "It works: one segment is 6 seconds, so viewers are only about 6 seconds behind",
      "It works, once the segments are cached on servers close to the viewers",
      "It fails: players start about three segments back, so 18 seconds or more",
      "It fails: a server needs about a minute to encode each 6-second segment"
    ],
    "a": [2],
    "e": "The HLS standard says that a player should not start less than three segment lengths from the end of a live playlist. That is 3 times 6, or 18 seconds, before any time for encoding and delivery. A concert can live with that, but this quiz cannot, so ask for a low-latency option and its cost.",
    "w": [
      "The player keeps about three segments between itself and the live edge, not one.",
      "A cache speeds up delivery, but the player still starts three segments back.",
      "",
      "Live encoding has to keep up with the stream, so it adds seconds and not a minute."
    ],
    "s": "https://www.rfc-editor.org/info/rfc8216/",
    "from": ["quiz-2026-12-24:prog-24"]
  },
  {
    "id": "prog-25",
    "t": "planning",
    "topics": ["planning"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "In a design round, your diagram is done and ten minutes are left. The interviewer asks: \"How would you launch this?\" What do you say?",
    "o": [
      "To everybody on a quiet Sunday night, with the whole team on call and a way back",
      "To our own staff for a month, and then to everybody, if they report no faults",
      "To 1 percent of users for a day, and then to everybody, if nobody complains",
      "To 1 percent of users, compared with the rest on a few numbers, then to more"
    ],
    "a": [3],
    "e": "The launch is the program manager's part of the answer. A small share of real users gets the new version first, and you compare them with the rest on a few numbers that show harm, such as errors and response time. If they look bad, you switch back; if not, you widen it step by step.",
    "w": [
      "If the new version has a fault, every user meets it in the same minute.",
      "Your own staff are few and use the product differently, and the last step is still everybody at once.",
      "Many users leave without a word, so silence proves little, and the last step is still everybody at once.",
      ""
    ],
    "s": "https://sre.google/workbook/canarying-releases/",
    "from": ["quiz-2026-12-24:prog-25"]
  },
  {
    "id": "prog-26",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "You take over a running project. The schedule says that it finishes on time. But nobody has updated it for ten weeks, and last month's tasks have no actual start or finish dates. What do you tell the sponsor this week?",
    "o": [
      "The project is on time, because the approved schedule still shows the same finish date",
      "I can't confirm the finish date until the real progress is in the schedule",
      "The project is about ten weeks late, because nothing has been recorded since then",
      "I'm throwing this schedule away, and will build a new one in the next two months"
    ],
    "a": [1],
    "e": "A schedule without current progress cannot tell done work from work that is left, so its finish date means little. The schedule guide of the GAO, the federal audit office, says the same. Ask each lead what has started, what is finished and what is left, check the critical path, and say when you will have a date.",
    "w": [
      "The date was worked out ten weeks ago, and nobody has checked it against the facts since.",
      "",
      "No record does not mean no work; nobody knows yet how far the teams are.",
      "The plan may be sound once it is updated, and the sponsor would wait two months for a date."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": ["quiz-2026-12-24:prog-26"]
  },
  {
    "id": "prog-27",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["pm", "support"],
    "imp": { "pm": "more", "support": "more" },
    "q": "An interviewer asks: \"Imagine that your main supplier closes in the middle of the project. What would you do?\" It has never happened to you. What is the best way to answer?",
    "o": [
      "Say honestly that it has not happened to you, and offer a story about another risk",
      "Name the textbook responses to a risk, and explain what each one of them means",
      "Give the one right fix straight away, so that you sound sure of yourself",
      "Ask one or two questions, state your assumptions, then walk through your steps"
    ],
    "a": [3],
    "e": "A \"what would you do\" question tests how you think through something new. Google's hiring guide notes that interviewers may not look for one correct answer, but judge how you reach a solution. End with a decision and your first step.",
    "w": [
      "That answers a \"tell me about a time\" question, which is not what was asked.",
      "Definitions show that you have read about risk, not how you would act here.",
      "A fix without questions or assumptions hides the thinking that they want to judge.",
      ""
    ],
    "s": "https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices",
    "from": ["quiz-2026-12-24:prog-27", "sup-bank-2026-12-23:sp-23"]
  },
  {
    "id": "prog-28",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["pm"],
    "imp": { "pm": "more" },
    "q": "Amazon's 60-minute phone interview for a program manager job is in a week. So far, you have practiced only stories for its Leadership Principles. What do you change?",
    "o": [
      "Nothing: this call is only about the principles, and the job comes in later interviews",
      "Give half of your practice to the job itself: how you plan, and how you handle risk",
      "Drop the stories for now, because the principles are judged only in the last round",
      "Practice a system design, because every phone interview at Amazon starts with one"
    ],
    "a": [1],
    "e": "Amazon's page for this job (read in December 2026) says that half of the call is about the Leadership Principles. The other half is functional: questions about your program and project management experience. Practice both, and put your own decisions and numbers into each answer.",
    "w": [
      "The other half of this call is about your program and project work, so you would meet it unprepared.",
      "",
      "The principles fill half of this call, and they come back in the later interviews.",
      "Amazon's page for this job names no design question; the one for technical program managers does, for the later interviews."
    ],
    "s": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager",
    "from": ["quiz-2026-12-24:prog-28"]
  }
]);
