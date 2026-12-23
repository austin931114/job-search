// Quiz questions, primary topic Requirements, delivery, and balance sheet risk. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ba-02",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What is the maximum length of a Sprint in the Scrum Guide?",
    "o": [
      "One month",
      "Two weeks",
      "One quarter",
      "There is no maximum"
    ],
    "a": [
      0
    ],
    "e": "The Scrum Guide says Sprints are fixed-length events of one month or less. Many teams choose two weeks, but that is a team choice, not the rule.",
    "w": [
      "",
      "Two weeks is common practice, not the limit.",
      "A quarter is longer than the one-month limit.",
      "The guide sets one month or less."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-prep:ba-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ba-04",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "NCUA's interest rate risk rule requires a written policy and an effective interest rate risk program from which federally insured credit unions?",
    "o": [
      "All of them",
      "Only those with over $10 billion in assets",
      "Those with assets greater than $50 million",
      "Only state-chartered ones"
    ],
    "a": [
      2
    ],
    "e": "The rule, 12 CFR 741.3, requires every federally insured credit union with assets greater than $50 million to keep a written interest rate risk policy and an effective program as part of asset liability management (rule text checked 2026-12-23). NCUA's guidance letter on the interest rate risk framework says the same. Navy Federal's System Analyst posting 34692 (closed in December 2026) named the QRM vendor system.",
    "w": [
      "The rule has a $50 million threshold.",
      "$10 billion is a threshold in other rules, such as Regulation II for debit interchange.",
      "",
      "The rule covers federally insured credit unions, federal or state chartered."
    ],
    "s": "https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3",
    "from": [
      "analyst-prep:ba-04"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "ba-05",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Under NCUA's revised NEV Supervisory Test, a credit union has a post-shock NEV ratio of 5% and NEV sensitivity of 50%. What is its risk classification?",
    "o": [
      "Low",
      "Extreme",
      "High",
      "Moderate"
    ],
    "a": [
      3
    ],
    "e": "After NCUA Supervisory Letter 22-01 (September 2022), each measure gets its own class and the worse one applies. Low: post-shock NEV above 7% and sensitivity below 40%. Moderate: post-shock NEV from 4% to 7%, or sensitivity from 40% to 65%. High: post-shock NEV below 4%, or sensitivity above 65%. NCUA removed the extreme class. Here both measures say Moderate (thresholds checked 2026-12-23).",
    "w": [
      "Low needs post-shock NEV above 7% and sensitivity below 40%.",
      "NCUA removed the extreme classification in 2022.",
      "High needs NEV below 4% or sensitivity above 65%.",
      ""
    ],
    "s": "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0",
    "from": [
      "analyst-prep:ba-05"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "ba-06",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "NCUA added an \"S\" to its CAMELS rating system in 2022. What does it stand for?",
    "o": [
      "Sensitivity to market risk",
      "Strategy",
      "Security",
      "Solvency"
    ],
    "a": [
      0
    ],
    "e": "The S component, Sensitivity to Market Risk, took effect for exams and contacts starting on or after April 1, 2022 (NCUA, checked 2026-12-23). For a credit union, market risk is mostly interest rate risk, which is what asset liability models such as QRM measure.",
    "w": [
      "",
      "Strategy is not a CAMELS component.",
      "Security is not a CAMELS component.",
      "Capital adequacy, the C, covers solvency."
    ],
    "s": "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0",
    "from": [
      "analyst-prep:ba-06"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "ana-ba-01",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A user story reads: \"As a loan officer, I want to see which documents an application is missing, so that I can ask for all of them in one call.\" Which acceptance criterion can be tested with a clear pass or fail?",
    "o": [
      "The missing documents list should be user friendly",
      "Given an application without a pay stub and without a photo ID, when the officer opens it, then both items appear in a list named Missing documents",
      "The page should load fast",
      "Developers will build a missing documents feature"
    ],
    "a": [
      1
    ],
    "e": "Gherkin, the format behind many acceptance tests, splits a criterion into three parts. Given describes the starting situation, When is the action or event, and Then is the result you expect. Each part can be checked, so the criterion passes or fails. Salesforce's business analyst training says every user story needs at least one acceptance criterion with a clear pass or fail result.",
    "w": [
      "\"User friendly\" has no pass or fail test. Say what the user sees or can do.",
      "",
      "Fast by what measure? Give a number, such as \"within 2 seconds for 95% of page loads\".",
      "This restates the work. It says nothing about the result that proves the story is done."
    ],
    "s": "https://cucumber.io/docs/gherkin/reference/",
    "from": [
      "analyst-interview:ana-ba-01"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ba-02",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Which user story best passes the INVEST checks?",
    "o": [
      "As a user, I want a new reporting system, so that reporting is better",
      "As a developer, I want to add an index to the loans table",
      "As a branch manager, I want a weekly list of loans pending more than 10 days, so that I can follow up before they expire",
      "As a manager, I want the report built with the same chart library our vendor uses"
    ],
    "a": [
      2
    ],
    "e": "INVEST comes from Bill Wake (2003): a good story is Independent, Negotiable, Valuable, Estimable, Small and Testable. The branch manager story names a user, a need small enough for one Sprint, the value, and a condition you can test: pending more than 10 days.",
    "w": [
      "Too large to estimate or to finish in one Sprint, and \"better\" cannot be tested.",
      "This is a technical task with no stated value to a user. It belongs inside the work of a story.",
      "",
      "It fixes the design in advance, so it is not negotiable, and it does not say what the manager needs."
    ],
    "s": "https://xp123.com/invest-in-good-stories-and-smart-tasks/",
    "from": [
      "analyst-interview:ana-ba-02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ba-03",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a BPMN process map of loan intake drawn in swimlanes, what do the lanes show, and what does a diamond-shaped gateway mean?",
    "o": [
      "Lanes show who does each step, such as a role, team or system. A gateway is a point where the flow splits on a decision, such as \"documents complete?\"",
      "Lanes show the order in time. A gateway is a task that someone performs.",
      "Lanes show priority. A gateway marks the start or the end of the process.",
      "Lanes show databases. A gateway is always a manager's approval."
    ],
    "a": [
      0
    ],
    "e": "BPMN (Business Process Model and Notation) is a standard way to draw processes, kept by the Object Management Group. A pool holds one participant's process, and lanes inside it split the work by role, team or system, which is why such maps are called swimlane diagrams. Tasks are rounded rectangles, events such as start and end are circles, and gateways are diamonds where the flow splits or joins. Camunda's BPMN reference puts it plainly: a gateway is not a task.",
    "w": [
      "",
      "The arrows (sequence flows) show the order. A gateway is a decision point, not a task.",
      "Start and end are events, drawn as circles.",
      "A lane can stand for a system, but a gateway is any decision point, not only an approval."
    ],
    "s": "https://camunda.com/bpmn/reference/",
    "from": [
      "analyst-interview:ana-ba-03"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ba-04",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Before you design a new project intake process, why map the as-is (current) process first?",
    "o": [
      "Because the as-is map becomes the new design, unchanged",
      "To show where the current process loses time or makes errors, so the to-be (future) design fixes real problems and you have a baseline to measure against",
      "To find out which team is to blame for the delays",
      "It is only needed for audits, not for design"
    ],
    "a": [
      1
    ],
    "e": "An as-is map shows how work happens today, including handoffs, waiting and rework. The to-be map shows the target process. The gap between the two is the list of changes, and as-is numbers, such as days from request to start, become the baseline you report against later. OfferZen's hiring guide for business analysts lists explaining an AS-IS versus TO-BE analysis as a technical interview topic.",
    "w": [
      "If nothing changes, there is no project. The to-be map is the design.",
      "",
      "The map is about steps, not people. If people fear blame, they stop telling you how the work really happens.",
      "Design needs it most: without it you cannot show what got better."
    ],
    "s": "https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts",
    "from": [
      "analyst-interview:ana-ba-04"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ba-05",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Who should run user acceptance testing (UAT) for a new loan intake screen, and against what?",
    "o": [
      "Developers, against the unit tests in the code",
      "Business users who will use the screen, against the acceptance criteria and real business scenarios, ending in a sign-off before go-live",
      "Anyone, after go-live, by reading customer complaints",
      "The vendor, using its own demo script"
    ],
    "a": [
      1
    ],
    "e": "Microsoft's implementation guide for Dynamics 365 describes user acceptance testing as testing the solution from the user's perspective. The final test cycle should involve business stakeholders and users, who sign off. Signing off does not mean the system has no bugs. It means the system is good enough to run the business safely.",
    "w": [
      "That is unit testing. It checks parts of the code, not whether the business can work with the screen.",
      "",
      "That is too late. UAT happens before go-live, so problems are fixed before customers meet them.",
      "A demo script shows what already works. UAT checks your own processes and your own data."
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy",
    "from": [
      "analyst-interview:ana-ba-05"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-ba-06",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Two days before go-live, a manager asks, \"Is every requirement tested?\" What lets you answer quickly and show the gaps?",
    "o": [
      "The project plan",
      "The number of open defects",
      "A traceability matrix that links each requirement to its test cases and their latest results",
      "A live demo for the manager"
    ],
    "a": [
      2
    ],
    "e": "A requirements traceability matrix is a table with one row per requirement and columns for its test cases, their latest result and any open defects. A requirement with no test shows up as an empty cell. Microsoft's testing guidance makes the same point: connect each test case to the business process it checks, so you can track, report and sign off on readiness.",
    "w": [
      "A plan lists tasks and dates, not which tests cover which requirement.",
      "Few open defects can also mean few tests. The count does not show coverage.",
      "",
      "A demo shows a few paths, not whether every requirement was tested."
    ],
    "s": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy",
    "from": [
      "analyst-interview:ana-ba-06"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-ba-07",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You use MoSCoW to prioritize a release with a fixed date. According to the Agile Business Consortium, Must Haves should typically take no more than what share of the effort?",
    "o": [
      "About 20%",
      "About 60%",
      "About 90%",
      "100%, since everything planned is a Must Have"
    ],
    "a": [
      1
    ],
    "e": "MoSCoW sorts requirements into Must Have (the minimum usable set the project guarantees), Should Have (important but not vital), Could Have (wanted but less important) and Won't Have this time (agreed out of scope for now). The Agile Business Consortium suggests typically no more than 60% Must Have effort, with around 20% Could Have effort held as contingency. Then a late surprise drops a Could Have instead of the date.",
    "w": [
      "About 20% is the typical pool of Could Haves, the contingency.",
      "",
      "With 90% Must Haves, almost any slip breaks the date.",
      "Then nothing can give when work runs late. The Could Haves are the buffer."
    ],
    "s": "https://www.agilebusiness.org/resource/what-is-moscow-prioritization/",
    "from": [
      "analyst-interview:ana-ba-07"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-ba-08",
    "t": "ba",
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "An AI feature will flag projects that are likely to miss their deadline, for a weekly executive report. Which requirement is written best?",
    "o": [
      "The AI should be accurate",
      "The AI flags every project, so that no late project is missed",
      "On last year's projects, each labeled late or on time, the flag finds at least 80% of the late projects, at least 60% of its flags are right, and a project manager reviews each flag before it reaches the report",
      "The feature uses the newest large language model"
    ],
    "a": [
      2
    ],
    "e": "Write an AI requirement as a result you can measure on stated data, plus who checks the output. The NIST AI Risk Management Framework asks that AI system performance criteria be measured, qualitatively or quantitatively, and that processes for human oversight be defined, assessed and documented. \"Finds 80% of the late projects\" is recall. \"60% of its flags are right\" is precision, the share of flags that are true.",
    "w": [
      "Accurate by what measure, on what data? It cannot be tested.",
      "Flagging everything catches every late project, but then the flags tell the executives nothing. You need both measures.",
      "",
      "That fixes a design choice. It does not say what result the users need."
    ],
    "s": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
    "from": [
      "analyst-interview:ana-ba-08"
    ],
    "imp": {
      "analyst": "less"
    }
  }
]);
