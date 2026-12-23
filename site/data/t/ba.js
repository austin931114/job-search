// Term cards, primary topic Requirements, delivery, and balance sheet risk. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "user-story",
    "term": "user story",
    "topic": "ba",
    "match": [
      "user story",
      "user stories"
    ],
    "short": "A short description of a need from a user's view, with acceptance criteria.",
    "ex": "As a member, I want to see my pending fee before I confirm a transfer, so I am not surprised.",
    "vs": "A requirement document lists system behavior; a story is a unit of work for the team.",
    "test": "Every story needs testable acceptance criteria.",
    "see": [
      "acceptance-criteria",
      "product-backlog"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:user-story"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "product-backlog",
    "term": "Product Backlog",
    "topic": "ba",
    "match": [
      "Product Backlog"
    ],
    "short": "The ordered list of what is needed to improve the product, managed by the Product Owner.",
    "ex": "A late fee rule request becomes a backlog item for the Product Owner to order.",
    "vs": "The Sprint Backlog is what the team chose for the current Sprint.",
    "test": "The Product Owner is accountable for backlog order.",
    "see": [
      "user-story"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:product-backlog"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "nev",
    "term": "NEV",
    "full": "Net economic value",
    "topic": "ba",
    "match": [
      "NEV",
      "net economic value"
    ],
    "short": "The present value of assets minus the present value of liabilities, used by NCUA to measure interest rate risk.",
    "ex": "A +300 basis point shock (rates up 3 percentage points) that leaves a post-shock NEV ratio of 6.6% (Moderate: 4% to 7%) and a 42% decline (Moderate: 40% to 65%) is Moderate risk. Each measure gets its own class and the worse one applies (NCUA Supervisory Letter 22-01, checked 2026-12-23).",
    "vs": "Earnings at risk looks at income over a horizon; NEV looks at value.",
    "test": "NCUA's supervisory test reads the +300 bp shock.",
    "see": [
      "alm"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:nev"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "alm",
    "term": "ALM",
    "full": "Asset liability management",
    "topic": "ba",
    "match": [
      "ALM",
      "asset liability"
    ],
    "short": "Managing the balance sheet so interest rate and liquidity risk stay within limits.",
    "ex": "Long fixed-rate mortgages funded with short deposits lose value when rates rise.",
    "vs": "Credit risk is about borrowers not paying.",
    "test": "Know the direction: rising rates hurt a lender holding long fixed-rate assets.",
    "see": [
      "nev"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:alm"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "given-when-then",
    "term": "Given, When, Then",
    "full": "The Gherkin form of an acceptance criterion",
    "topic": "ba",
    "match": [
      "Given, When, Then",
      "Given-When-Then",
      "Gherkin"
    ],
    "short": "A way to write an acceptance criterion in three checkable parts: the starting situation (Given), the action (When) and the expected result (Then).",
    "ex": "Given an application without a pay stub, when the officer opens it, then Pay stub appears under Missing documents.",
    "vs": "\"The page should be user friendly\" has no pass or fail test. A Given, When, Then criterion does.",
    "test": "Give every user story at least one criterion that clearly passes or fails.",
    "see": [
      "user-story",
      "acceptance-criteria"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:given-when-then"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "invest",
    "term": "INVEST",
    "full": "Independent, Negotiable, Valuable, Estimable, Small, Testable",
    "topic": "ba",
    "match": [
      "INVEST"
    ],
    "short": "Six checks for a good user story, from Bill Wake (2003): Independent, Negotiable, Valuable, Estimable, Small and Testable.",
    "ex": "\"As a branch manager, I want a weekly list of loans pending more than 10 days, so that I can follow up\" passes. \"I want a new reporting system\" is too big to estimate and cannot be tested.",
    "vs": "A technical task, such as adding an index, has no stated value to a user, so it is part of a story, not a story.",
    "test": "Name the check a weak story fails, then rewrite it.",
    "see": [
      "user-story",
      "given-when-then"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:invest"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "bpmn",
    "term": "BPMN",
    "full": "Business Process Model and Notation",
    "topic": "ba",
    "match": [
      "BPMN",
      "swimlane",
      "swimlanes",
      "swimlane diagram"
    ],
    "short": "A standard way to draw a process. Lanes show who does each step, rounded boxes are tasks, circles are events such as start and end, and diamonds are gateways where the flow splits on a decision.",
    "ex": "Loan intake in three lanes: applicant, loan officer and underwriting system, with a gateway \"documents complete?\"",
    "vs": "A gateway is a decision point, not a task.",
    "test": "Draw the as-is process first, then the to-be process, in the same lanes.",
    "see": [
      "as-is-to-be"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:bpmn"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "as-is-to-be",
    "term": "As-is and to-be",
    "full": "Current process and future process",
    "topic": "ba",
    "match": [
      "as-is and to-be",
      "AS-IS versus TO-BE",
      "as-is process",
      "to-be process"
    ],
    "short": "The as-is map shows how work happens today; the to-be map shows the target. The gap between them is the list of changes.",
    "ex": "As-is: intake by email, 9 days from request to start. To-be: one form with required fields, target 3 days.",
    "vs": "A to-be map without an as-is map gives no baseline, so you cannot show what got better.",
    "test": "Measure one as-is number, such as days from request to start, to report against later.",
    "see": [
      "bpmn"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:as-is-to-be"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "traceability-matrix",
    "term": "Traceability matrix",
    "full": "Requirements traceability matrix",
    "topic": "ba",
    "match": [
      "traceability matrix",
      "requirements traceability matrix"
    ],
    "short": "A table with one row per requirement and columns for its test cases, their latest results and any open defects.",
    "ex": "Requirement 14, \"export to CSV\", has no test case: an empty cell, found before go-live.",
    "vs": "A count of open defects says nothing about requirements that were never tested.",
    "test": "Use it to answer \"is every requirement tested?\" in one look.",
    "see": [
      "acceptance-criteria"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:traceability-matrix"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "moscow",
    "term": "MoSCoW",
    "full": "Must Have, Should Have, Could Have, Won't Have this time",
    "topic": "ba",
    "match": [
      "MoSCoW"
    ],
    "short": "A way to sort requirements into Must Have, Should Have, Could Have and Won't Have this time.",
    "ex": "With a fixed date, keep Must Have effort to about 60% and hold about 20% as Could Haves that can be dropped.",
    "vs": "If everything is a Must Have, nothing can give when work runs late.",
    "test": "The Agile Business Consortium suggests typically no more than 60% Must Have effort.",
    "see": [
      "product-backlog"
    ],
    "topics": [
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:moscow"
    ],
    "imp": {
      "analyst": "less"
    }
  }
]);
