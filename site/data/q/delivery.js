// Quiz questions, primary topic Agile, Scrum and hybrid delivery. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "deliv-01",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "Which of these projects fits a predictive (waterfall) approach best?",
    "o": [
      "Building an internal ML platform where users cannot yet say which features they need.",
      "Prototyping an AI assistant for field technicians, with weekly feedback from users.",
      "Launching a partner portal whose requirements will change after the first customer pilots.",
      "Repeating a proven electrical fit-out at a fourth site, with the same design, a stable scope and a known vendor."
    ],
    "a": [
      3
    ],
    "e": "A predictive approach works best when requirements are well understood and can be fixed early, expectations are stable, the technology is well known and uncertainty is low. When scope cannot be defined and uncertainty is high, an adaptive approach fits better.",
    "w": [
      "Unknown requirements mean high uncertainty, which favors an adaptive approach that clarifies needs step by step.",
      "Weekly user feedback that reshapes the product is an adaptive pattern, not a fixed plan.",
      "Requirements that will change after pilots are the case for adaptive delivery with frequent feedback.",
      ""
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/12-1-introduction-to-agile/",
    "from": [
      "pm-prep:deliv-01"
    ]
  },
  {
    "id": "deliv-02",
    "t": "delivery",
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "pm",
      "analyst"
    ],
    "q": "A sales director asks the Scrum Master to move her feature to the top of the Product Backlog. What should happen?",
    "o": [
      "The director takes the request to the Product Owner, who is accountable for ordering the Product Backlog.",
      "The Developers add it to the current Sprint, since they own the Sprint Backlog.",
      "The Scrum Master reorders the backlog, since the Scrum Master runs the Scrum process.",
      "The team votes on the order at the next Daily Scrum."
    ],
    "a": [
      0
    ],
    "e": "The Product Owner is accountable for Product Backlog management, including ordering its items. The Product Owner is one person, not a committee, and people who want to change the Product Backlog do so by convincing the Product Owner.",
    "w": [
      "",
      "The Developers own the Sprint Backlog, but adding work mid-Sprint does not reorder the Product Backlog and may put the Sprint Goal at risk.",
      "The Scrum Master is accountable for the Scrum Team's effectiveness, not for ordering the Product Backlog.",
      "The Daily Scrum is a 15-minute event for the Developers to inspect progress toward the Sprint Goal, not to order the Product Backlog."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:deliv-02",
      "analyst-prep:ba-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "deliv-03",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "A team runs two-week Sprints. Its Sprint Planning is booked for 10 hours and its Sprint Retrospective for 4 hours. What does the Scrum Guide say?",
    "o": [
      "Both fit, since a two-week Sprint needs more planning than a one-month Sprint.",
      "Both are too long: for a one-month Sprint the maximums are 8 hours for Sprint Planning and 3 hours for the Retrospective, and shorter Sprints usually need less.",
      "Only the Retrospective is too long, because Sprint Planning has no timebox.",
      "Only Sprint Planning is too long, because the Retrospective may run as long as the team needs."
    ],
    "a": [
      1
    ],
    "e": "For a one-month Sprint, Sprint Planning is timeboxed to 8 hours, the Sprint Review to 4 hours and the Sprint Retrospective to 3 hours. For shorter Sprints these events are usually shorter.",
    "w": [
      "The timeboxes are maximums for a one-month Sprint. A shorter Sprint usually needs shorter events, not longer ones.",
      "",
      "Sprint Planning has a timebox: at most 8 hours for a one-month Sprint.",
      "The Retrospective also has a timebox: at most 3 hours for a one-month Sprint."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:deliv-03"
    ]
  },
  {
    "id": "deliv-04",
    "t": "delivery",
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "pm",
      "analyst"
    ],
    "q": "On the last day of the Sprint, a feature works in staging but has not passed the security review that the Definition of Done requires. The Product Owner wants to show it at the Sprint Review. What should happen?",
    "o": [
      "Show it and label it 90% done, so stakeholders see progress.",
      "Show it as part of the Increment, then finish the security review next Sprint.",
      "Do not present it as part of the Increment; it returns to the Product Backlog for future consideration.",
      "Drop the security review from the Definition of Done for this Sprint only."
    ],
    "a": [
      2
    ],
    "e": "The Definition of Done is the commitment for the Increment. Work cannot be part of an Increment unless it meets the Definition of Done, and an item that does not meet it cannot be released or even presented at the Sprint Review; it returns to the Product Backlog.",
    "w": [
      "A percent-done label hides undone work. An item either meets the Definition of Done or it is not part of the Increment.",
      "The Increment contains only work that meets the Definition of Done, so the item cannot be shown as part of it.",
      "",
      "Weakening the Definition of Done to meet a date lowers quality and makes the Increment less transparent."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:deliv-04",
      "analyst-prep:ba-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "deliv-05",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "Midway through a Sprint whose goal is \"migrate billing jobs to the new cluster\", the Developers find that two planned stories are much larger than expected. What does Scrum allow?",
    "o": [
      "The Scrum Master extends the Sprint by a week so all planned items fit.",
      "Nothing can change until the next Sprint Planning.",
      "The Developers rewrite the Sprint Goal to match what they can finish.",
      "The Developers and the Product Owner renegotiate the Sprint Backlog scope, as long as the Sprint Goal is not put at risk."
    ],
    "a": [
      3
    ],
    "e": "During the Sprint no changes are made that would endanger the Sprint Goal, but scope may be clarified and renegotiated with the Product Owner as more is learned. A Sprint may be cancelled if its Sprint Goal becomes obsolete, and only the Product Owner has the authority to cancel it.",
    "w": [
      "Sprints are fixed-length events of one month or less. Extending one breaks the cadence.",
      "Scope can be clarified and renegotiated during the Sprint as the Developers learn more.",
      "The Sprint Goal is the commitment for the Sprint Backlog. Scope flexes around the goal, not the other way around.",
      ""
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:deliv-05"
    ]
  },
  {
    "id": "deliv-06",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your team uses the Kanban board in the exhibit. A developer has just become free. What should she do next?",
    "x": "Column        Items  WIP limit\nTo do         12     none\nIn progress   4      4\nCode review   3      3\nDone          41     none",
    "o": [
      "Help finish work already on the board, for example by reviewing code in Code review, before starting anything new.",
      "Pull the top item from To do, since she has capacity.",
      "Raise the In progress limit to 5 so she can start a new item.",
      "Start a new item but leave its card in To do so the limit is not broken."
    ],
    "a": [
      0
    ],
    "e": "A WIP limit sets the maximum amount of work in each status. When a column is at its limit, the team finishes work before starting more, which exposes bottlenecks. Here both active columns are full, so she should help clear Code review.",
    "w": [
      "",
      "In progress is already at its limit of 4. Pulling new work breaks the limit and lengthens the queue.",
      "Raising a limit whenever someone is free removes the signal the limit is there to give.",
      "Hiding real work behind a To do card makes the board false and still splits her attention."
    ],
    "s": "https://www.atlassian.com/agile/kanban/wip-limits",
    "from": [
      "pm-prep:deliv-06"
    ]
  },
  {
    "id": "deliv-07",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "What are the lead time and the cycle time of the ticket in the exhibit?",
    "x": "Ticket NET-214\nAdded to board:        March 1\nMoved to In progress:  March 10\nMoved to Done:         March 14",
    "o": [
      "Lead time 4 days, cycle time 13 days",
      "Lead time 9 days, cycle time 4 days",
      "Lead time 13 days, cycle time 4 days",
      "Lead time 13 days, cycle time 9 days"
    ],
    "a": [
      2
    ],
    "e": "Lead time runs from when the item is added to the board until it is complete: March 1 to March 14 is 13 days. Cycle time starts only when work starts: March 10 to March 14 is 4 days.",
    "w": [
      "The two are swapped. Lead time is the longer one because it includes the wait before work starts.",
      "9 days is the wait from creation to start. Lead time runs all the way to completion.",
      "",
      "9 days is the wait before work started, not the time spent in active work."
    ],
    "s": "https://www.atlassian.com/agile/project-management/kanban-metrics",
    "from": [
      "pm-prep:deliv-07"
    ]
  },
  {
    "id": "deliv-08",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "A director sees the exhibit and asks you to put Team South on an improvement plan. What is the best response?",
    "x": "Average velocity, last 4 Sprints\nTeam North   62 points\nTeam South   31 points",
    "o": [
      "Agree, since Team South delivers half as much as Team North.",
      "Explain that velocity is team-specific: each team sizes points its own way, so the numbers do not compare performance. Use each team's own trend for planning.",
      "Ask Team South to re-estimate its stories on Team North's point scale, then compare.",
      "Agree, but wait one more Sprint to confirm the gap."
    ],
    "a": [
      1
    ],
    "e": "Velocity is a team-specific planning measure, not a way to compare teams. Teams estimate differently, so a lower velocity does not mean a team is less successful. Use it to forecast that team's own work.",
    "w": [
      "Points are relative to each team's own estimates, so 31 versus 62 says nothing about value delivered.",
      "",
      "Re-estimating to line up numbers still leaves velocity blind to quality and business value.",
      "More Sprints of data do not fix a comparison between two different units."
    ],
    "s": "https://www.atlassian.com/agile/project-management/velocity-scrum",
    "from": [
      "pm-prep:deliv-08"
    ]
  },
  {
    "id": "deliv-09",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "Three Scrum Teams build one storage product. Each team has its own Product Owner, its own backlog and its own Definition of Done. At each release, integration fails because one team's work is not tested to the same standard. What change does the Scrum Guide point to?",
    "o": [
      "Have the teams share one Product Goal, one Product Backlog, one Product Owner and one Definition of Done.",
      "Add a hardening Sprint before each release to fix integration problems.",
      "Keep separate backlogs, but give the strictest team's Product Owner a veto.",
      "Have each Scrum Master approve the other teams' work before release."
    ],
    "a": [
      0
    ],
    "e": "When several Scrum Teams work on the same product, they should share the same Product Goal, Product Backlog and Product Owner, and they must mutually define and comply with the same Definition of Done.",
    "w": [
      "",
      "A hardening Sprint treats the symptom. Every Sprint should produce an Increment that meets the Definition of Done.",
      "A veto keeps three backlogs and three Product Owners for one product, which the Scrum Guide does not support.",
      "Cross-approval adds a check but does not create a shared standard of done."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-prep:deliv-09"
    ]
  },
  {
    "id": "deliv-10",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your hybrid program builds a new data hall on a fixed construction schedule while two software teams run two-week Sprints for the provisioning tools. A \"ready for equipment install\" milestone review is next week. What should the review decision rest on?",
    "o": [
      "The software teams' velocity trend over the last three Sprints.",
      "The demo at the latest Sprint Review, since stakeholders saw working software.",
      "Evidence against the entry and success criteria agreed for that review, with open action items assigned and tracked.",
      "The percent of construction tasks marked complete in the schedule."
    ],
    "a": [
      2
    ],
    "e": "A milestone review works when its purpose and its entry and success criteria are set in advance. The review checks the evidence against those criteria, and the action items it raises are tracked until resolved.",
    "w": [
      "Velocity is a team planning measure. It says nothing about whether the hall meets the conditions for install.",
      "The Scrum Guide says a Sprint Review should never be considered a gate, and a software demo does not show the hall is ready.",
      "",
      "Percent complete counts tasks, not whether the conditions for install are met."
    ],
    "s": "https://www.nasa.gov/reference/6-7-technical-assessment/",
    "from": [
      "pm-prep:deliv-10"
    ]
  },
  {
    "id": "ana-dl-01",
    "t": "delivery",
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You are the business analyst on a Scrum team. A stakeholder asks when the \"refinement meeting\" is, so that they can bring new requests. What does the Scrum Guide say about refinement?",
    "o": [
      "It is one of the Scrum events, and it lasts at most two hours",
      "It is an ongoing activity: breaking Product Backlog items into smaller, more precise items and adding detail such as a description, order and size",
      "Only the Scrum Master may refine items",
      "It happens only during Sprint Planning"
    ],
    "a": [
      1
    ],
    "e": "The Scrum Guide (the November 2020 edition, still current in December 2026) calls refinement an ongoing activity, not an event. The five events are the Sprint, Sprint Planning, the Daily Scrum, the Sprint Review and the Sprint Retrospective. The Developers who will do the work size the items, and the Product Owner orders the Product Backlog. A business analyst often helps by writing stories and acceptance criteria before and during refinement, so tell the stakeholder to bring requests to the Product Owner at any time.",
    "w": [
      "Refinement is not one of the five Scrum events, and the guide sets no time limit for it.",
      "",
      "The Developers who will do the work size the items. The Scrum Master does not own refinement.",
      "Work is refined before and during Sprint Planning, not only in it."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-interview:ana-dl-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-dl-02",
    "t": "delivery",
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In the 2020 Scrum Guide, each artifact has a commitment that gives it a goal or standard. Which pairing is right?",
    "o": [
      "Product Backlog: Product Goal. Sprint Backlog: Sprint Goal. Increment: Definition of Done.",
      "Product Backlog: Definition of Done. Sprint Backlog: Product Goal. Increment: Sprint Goal.",
      "Product Backlog: Sprint Goal. Sprint Backlog: Definition of Done. Increment: Product Goal.",
      "Only the Increment has a commitment, the Definition of Done."
    ],
    "a": [
      0
    ],
    "e": "The Product Goal is the long-term aim the Product Backlog works toward. The Sprint Goal is the single aim of one Sprint. The Definition of Done is the quality standard every Increment must meet. For an analyst, the difference matters: acceptance criteria are written for one item, while the Definition of Done applies to every item.",
    "w": [
      "",
      "Each commitment sits with a different artifact. The Definition of Done belongs to the Increment.",
      "The Sprint Goal belongs to the Sprint Backlog, and the Product Goal to the Product Backlog.",
      "The 2020 edition gives all three artifacts a commitment."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-interview:ana-dl-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-dl-03",
    "t": "delivery",
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "analyst"
    ],
    "q": "At the Sprint Review, a stakeholder says the new branch report needs a filter by region. What should happen?",
    "o": [
      "The team presents slides, and stakeholders sign off on the Sprint as a gate before release",
      "The team and stakeholders discuss it in the working session, and the Product Backlog may be adjusted to add the filter",
      "Save the comment for the Sprint Retrospective",
      "The Developers add the filter to the current Sprint at once, without the Product Owner"
    ],
    "a": [
      1
    ],
    "e": "The Scrum Guide calls the Sprint Review a working session, and says the team should avoid limiting it to a presentation. The team and stakeholders review what was done and what has changed, then decide together what to do next, and the Product Backlog may be adjusted. The Sprint Retrospective is different: it is about how the team works, not about the product.",
    "w": [
      "The guide says to avoid limiting the review to a presentation, and the Sprint Review is not a gate.",
      "",
      "The Retrospective looks at how the team works. Feedback on the product belongs in the review and the Product Backlog.",
      "The Product Owner orders the Product Backlog. New work goes there first."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "analyst-interview:ana-dl-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "deliv-11",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A cooling unit passes every test in its specification, but the operators find they cannot service it in the space it was given. Which check did it fail?",
    "o": [
      "Verification, because a test was missed",
      "Validation: it meets the specification but not the users' needs",
      "Neither, because it passed all its tests",
      "Quality assurance, because nobody from the owner's team witnessed the factory test"
    ],
    "a": [
      1
    ],
    "e": "Verification asks whether a result meets its requirement or specification; validation asks whether it meets the needs of the customer and users. PMI's Lexicon defines both. The fix is to add the service clearance to the requirements and the design review.",
    "w": [
      "It passed every test it was given, so verification against the specification was met.",
      "",
      "Passing the tests shows only that the specification was met, not that the users can work with it.",
      "Who witnessed the factory test does not change the gap: the need was never in the specification."
    ],
    "s": "https://www.pmi.org/pmbok-guide-standards/lexicon",
    "from": [
      "pm-applied-2026-12-23:deliv-11"
    ]
  },
  {
    "id": "deliv-12",
    "t": "delivery",
    "topics": [
      "delivery",
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "On a federal construction contract, who is responsible for controlling the quality of the work?",
    "o": [
      "The government's inspectors, who check each item",
      "The contractor; the government's quality assurance checks that the contract is met",
      "The designer of record, who approves the shop drawings",
      "Nobody until final acceptance, when the government inspects everything at once and lists the defects"
    ],
    "a": [
      1
    ],
    "e": "FAR Part 46 makes the contractor responsible for controlling quality and tendering only work that conforms. Government quality assurance, including inspection, checks whether the contractor met the contract. FAR 52.246-12 adds that government inspection does not relieve the contractor of its own quality control.",
    "w": [
      "Government inspection is for the government's benefit and does not replace the contractor's control.",
      "",
      "The designer reviews submittals, but the builder controls the quality of the work.",
      "Quality is controlled as the work goes on, not only at the end."
    ],
    "s": "https://www.acquisition.gov/far/part-46",
    "from": [
      "pm-applied-2026-12-23:deliv-12"
    ]
  },
  {
    "id": "deliv-13",
    "t": "delivery",
    "topics": [
      "delivery",
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "Under FAR 52.246-12, once the government has accepted construction work, when can it still reject it?",
    "o": [
      "Any time within one year, for any defect",
      "For latent defects, fraud, gross mistakes amounting to fraud, or under warranty rights",
      "Never, because acceptance is final in every case",
      "Whenever a new inspector finds a defect that an earlier inspection missed, even an obvious one in plain view"
    ],
    "a": [
      1
    ],
    "e": "FAR 52.246-12 makes acceptance final and conclusive except for latent (hidden) defects, fraud, gross mistakes amounting to fraud, and the government's rights under a warranty. That is why inspection and records matter before acceptance.",
    "w": [
      "The clause sets no one-year window; acceptance is final except in the listed cases.",
      "",
      "The clause lists exceptions: hidden defects, fraud and warranty rights.",
      "An obvious defect missed at inspection is not a latent defect, so acceptance stands."
    ],
    "s": "https://www.acquisition.gov/far/52.246-12",
    "from": [
      "pm-applied-2026-12-23:deliv-13"
    ]
  },
  {
    "id": "deliv-14",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "Which three topics does the 2020 Scrum Guide set for Sprint Planning?",
    "o": [
      "What was done yesterday, what is next, and what is in the way",
      "Why the Sprint is valuable, what can be Done, and how it will get done",
      "Who is assigned, how many hours each task takes, and the deadline",
      "The release date, the budget, and the change requests the steering group approved this month"
    ],
    "a": [
      1
    ],
    "e": "Sprint Planning answers why this Sprint is valuable (the Sprint Goal), what can be Done this Sprint, and how the chosen work will get done. The result is the Sprint Goal and the Sprint Backlog.",
    "w": [
      "Those are the old Daily Scrum questions, which the 2020 guide no longer prescribes.",
      "",
      "Scrum leaves task assignment and how to do the work to the Developers.",
      "Release dates and budgets belong to the program, not to the Scrum event."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-applied-2026-12-23:deliv-14"
    ]
  },
  {
    "id": "deliv-15",
    "t": "delivery",
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "NIST's glossary, quoting CNSSI 4009, lists the phases of the system development life cycle. Which list matches it?",
    "o": [
      "Plan, do, check, act",
      "Initiation, development and acquisition, implementation, operation and maintenance, disposal",
      "Initiating, planning, executing, monitoring and controlling, closing",
      "Requirements, design, build, test, and then nothing after go-live, because operations has a separate life cycle run by another team"
    ],
    "a": [
      1
    ],
    "e": "The five phases run from initiation to disposal. Teams often split development into requirements, design, build and test, and gates such as test exit criteria and a go or no-go decision sit between them. NIST's Risk Management Framework builds security into every phase.",
    "w": [
      "That is the plan, do, check, act improvement cycle, not a system life cycle.",
      "",
      "Those are project management process groups, not the life of a system.",
      "The system life cycle goes on through operation, maintenance and disposal."
    ],
    "s": "https://csrc.nist.gov/glossary/term/system_development_life_cycle",
    "from": [
      "pm-applied-2026-12-23:deliv-15"
    ]
  }
]);
