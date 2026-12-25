// Term cards, primary topic Agile, Scrum and hybrid delivery. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "predictive-approach",
    "term": "Predictive approach",
    "full": "Also called waterfall",
    "topic": "delivery",
    "match": [
      "predictive approach",
      "waterfall approach",
      "waterfall methodology"
    ],
    "short": "A delivery approach that plans the whole scope up front and runs phases in sequence, each finished before the next begins.",
    "more": "It fits when requirements are well understood and fixed early, expectations are stable, the technology is well known and uncertainty is low.",
    "ex": "Repeating a proven electrical fit-out at a fourth site with the same design and vendor.",
    "vs": "An adaptive approach plans in short cycles and expects requirements to change.",
    "test": "Asked \"agile or waterfall?\", answer with the conditions: certainty of requirements, stability, technology and risk.",
    "see": [
      "adaptive-approach",
      "hybrid-approach"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:predictive-approach"
    ]
  },
  {
    "id": "adaptive-approach",
    "term": "Adaptive approach",
    "full": "Also called agile",
    "topic": "delivery",
    "match": [
      "adaptive approach",
      "agile approach"
    ],
    "short": "A delivery approach that works in short timeboxes on a small set of requirements and changes course from frequent feedback.",
    "more": "It fits when scope cannot be defined up front and uncertainty is high. Stakeholders review working increments often, so problems surface early.",
    "ex": "An internal ML platform where users can only say what they need after trying early versions.",
    "vs": "A predictive approach fixes scope first and delivers at the end of phases.",
    "test": "Show that you choose the approach from the work, not from habit.",
    "see": [
      "predictive-approach",
      "hybrid-approach"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:adaptive-approach"
    ]
  },
  {
    "id": "hybrid-approach",
    "term": "Hybrid approach",
    "topic": "delivery",
    "match": [
      "hybrid approach",
      "hybrid delivery",
      "hybrid program"
    ],
    "short": "A blend of predictive planning with agile practices such as short iterations and frequent client feedback.",
    "more": "Common in infrastructure programs: construction or hardware follows a fixed plan with milestone reviews, while software teams run Sprints and feed evidence into those reviews.",
    "ex": "A data hall build runs to a fixed schedule with a \"ready for equipment install\" gate; two software teams build provisioning tools in two-week Sprints.",
    "vs": "A hybrid is not \"agile with a Gantt chart\". Each part uses the approach that fits its uncertainty.",
    "test": "Explain where the gates are and how Sprint output feeds them.",
    "see": [
      "milestone-gate",
      "predictive-approach"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:hybrid-approach"
    ]
  },
  {
    "id": "milestone-gate",
    "term": "Milestone gate",
    "full": "Also called a milestone review or stage gate",
    "topic": "delivery",
    "match": [
      "milestone gate",
      "milestone review",
      "stage gate"
    ],
    "short": "A planned review where a decision maker checks evidence against agreed criteria before work moves to the next phase.",
    "more": "Each review has a stated purpose and entry and success criteria set in advance. Action items from the review are assigned and tracked to closure.",
    "ex": "Ready for equipment install: power energized and tested, cooling commissioned, fire sign-off received. Two items open, each with an owner and a date.",
    "vs": "A Sprint Review is a working session to inspect the Increment. The Scrum Guide says it should never be considered a gate.",
    "test": "Asked how you run a gate, name the criteria and the evidence, not the percent complete.",
    "see": [
      "hybrid-approach",
      "sprint-review"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:milestone-gate"
    ]
  },
  {
    "id": "product-owner",
    "term": "Product Owner",
    "topic": "delivery",
    "match": [
      "Product Owner",
      "Product Owners"
    ],
    "short": "The one person in Scrum accountable for maximizing product value and for managing the Product Backlog, including its order.",
    "more": "The Product Owner is one person, not a committee. Anyone who wants to change the Product Backlog does so by convincing the Product Owner. Only the Product Owner can cancel a Sprint.",
    "ex": "A sales director who wants a feature moved up brings the case to the Product Owner, not the Scrum Master.",
    "vs": "The Scrum Master is accountable for the Scrum Team's effectiveness. The Developers own the Sprint plan.",
    "test": "Know the three accountabilities and who decides backlog order.",
    "see": [
      "sprint-goal",
      "definition-of-done"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:product-owner"
    ]
  },
  {
    "id": "sprint-goal",
    "term": "Sprint Goal",
    "topic": "delivery",
    "match": [
      "Sprint Goal",
      "Sprint Goals"
    ],
    "short": "The single objective for a Sprint and the commitment for the Sprint Backlog.",
    "more": "It is set in Sprint Planning. During the Sprint no changes are made that would endanger it, but scope can be renegotiated with the Product Owner. If it becomes obsolete, the Product Owner may cancel the Sprint.",
    "ex": "Migrate all billing batch jobs to the new cluster with no missed runs.",
    "vs": "The Product Goal is the long-term objective for the Product Backlog. The Sprint Goal is one step toward it.",
    "test": "Asked how you handle mid-Sprint changes, say that scope flexes and the goal holds.",
    "see": [
      "product-owner",
      "definition-of-done"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:sprint-goal"
    ]
  },
  {
    "id": "definition-of-done",
    "term": "Definition of Done",
    "full": "DoD",
    "topic": "delivery",
    "match": [
      "Definition of Done"
    ],
    "short": "The formal quality standard an item must meet to be part of the Increment; it is the commitment for the Increment.",
    "more": "Work that does not meet it cannot be released or presented at the Sprint Review and returns to the Product Backlog. Several Scrum Teams on one product share one Definition of Done.",
    "ex": "Code reviewed, automated tests pass, security review passed, runbook updated, deployed to staging.",
    "vs": "Acceptance criteria are specific to one item. The Definition of Done applies to every item.",
    "test": "A favorite scenario: a feature is almost done at Sprint end. It is not part of the Increment.",
    "see": [
      "sprint-goal",
      "sprint-review",
      "acceptance-criteria"
    ],
    "topics": [
      "delivery",
      "ba"
    ],
    "roles": [
      "pm",
      "analyst"
    ],
    "from": [
      "pm-prep:definition-of-done",
      "analyst-prep:definition-of-done"
    ],
    "also": [
      {
        "from": "analyst-prep:definition-of-done",
        "term": "Definition of Done",
        "short": "The Scrum Team's formal description of the quality an Increment must meet.",
        "ex": "Code reviewed, tests pass, documentation updated.",
        "vs": "Acceptance criteria are per story.",
        "test": "Work that does not meet it is not released."
      }
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "sprint-review",
    "term": "Sprint Review",
    "topic": "delivery",
    "match": [
      "Sprint Review",
      "Sprint Reviews"
    ],
    "short": "The Scrum event where the team and stakeholders inspect the Increment and decide what to do next.",
    "more": "It is timeboxed to 4 hours for a one-month Sprint and is usually shorter for shorter Sprints. It is a working session, and the Scrum Guide says it should never be considered a gate to releasing value.",
    "ex": "The team demos the new provisioning API to site ops, who ask for bulk import; the Product Owner adds it to the Product Backlog.",
    "vs": "The Sprint Retrospective inspects how the team worked. The Sprint Review inspects what it built.",
    "test": "Know the Sprint and the four events inside it, their timeboxes, and the difference between Review and Retrospective.",
    "see": [
      "definition-of-done",
      "milestone-gate"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:sprint-review"
    ]
  },
  {
    "id": "wip-limit",
    "term": "WIP limit",
    "full": "Work in progress limit",
    "topic": "delivery",
    "match": [
      "WIP limit",
      "WIP limits",
      "work in progress limit"
    ],
    "short": "The maximum number of items allowed in a workflow status at one time.",
    "more": "Limiting WIP makes bottlenecks visible and pushes the team to finish work before starting more. When a column is full, free people help clear it, for example with code reviews or pairing.",
    "ex": "In progress limit 4, Code review limit 3. Both are full, so a free developer reviews code instead of starting a new ticket.",
    "vs": "A Sprint limits work by time. A WIP limit limits work by count, at every moment.",
    "test": "Asked what to do when a column is full, say: stop starting, start finishing.",
    "see": [
      "cycle-time",
      "lead-time"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:wip-limit"
    ]
  },
  {
    "id": "cycle-time",
    "term": "Cycle time",
    "topic": "delivery",
    "match": [
      "cycle time",
      "cycle times"
    ],
    "short": "The elapsed time from when work on an item starts to when it finishes.",
    "more": "It is one of the four flow measures in the Kanban Guide, with WIP, throughput and work item age. When WIP limits work, cycle time tends to drop.",
    "ex": "Started March 10, done March 14: cycle time 4 days.",
    "vs": "Lead time starts earlier, when the item is added to the board.",
    "test": "Expect a timestamp question. Check which clock starts at creation and which at start of work.",
    "see": [
      "lead-time",
      "wip-limit"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cycle-time"
    ]
  },
  {
    "id": "lead-time",
    "term": "Lead time",
    "topic": "delivery",
    "local": true,
    "match": [
      "lead time",
      "lead times"
    ],
    "short": "The elapsed time from when an item is added to the board until it is complete.",
    "more": "It includes the wait before work starts, so it shows what a requester actually experiences.",
    "ex": "Added March 1, done March 14: lead time 13 days.",
    "vs": "Cycle time covers only the active part, from start to finish.",
    "test": "Use lead time when talking to customers about how long a request takes.",
    "see": [
      "cycle-time"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:lead-time"
    ]
  },
  {
    "id": "velocity",
    "term": "Velocity",
    "topic": "delivery",
    "local": true,
    "match": [
      "velocity",
      "sprint velocity"
    ],
    "short": "The amount of work, often in story points, a Scrum team completes per Sprint, averaged over several Sprints.",
    "more": "It helps a team plan and forecast its own work. It is team-specific and does not measure quality or business value, so it should not be used to compare teams.",
    "ex": "Backlog of 200 points, average velocity 50 points per Sprint: about 4 more Sprints.",
    "vs": "Throughput counts finished items per unit of time and does not depend on point estimates.",
    "test": "A common trap question: \"Team A has twice the velocity of Team B.\" Explain why that comparison is meaningless.",
    "see": [
      "cycle-time",
      "scrum-of-scrums"
    ],
    "topics": [
      "delivery",
      "stats"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:velocity"
    ]
  },
  {
    "id": "scrum-of-scrums",
    "term": "Scrum of Scrums",
    "topic": "delivery",
    "match": [
      "Scrum of Scrums"
    ],
    "short": "A scaling technique where representatives of several Scrum Teams meet regularly to handle dependencies, risks and integration.",
    "more": "It works best when teams share a common goal. The Scrum Guide adds that teams on one product share one Product Goal, Product Backlog, Product Owner and Definition of Done.",
    "ex": "Three teams building one storage product send one person each to a twice-weekly sync on cross-team blockers and the release plan.",
    "vs": "A Daily Scrum is for one team's Developers. A Scrum of Scrums is across teams.",
    "test": "Asked how you would run a release across several teams, mention a shared backlog, a shared Definition of Done and a cross-team sync.",
    "see": [
      "definition-of-done",
      "product-owner"
    ],
    "topics": [
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:scrum-of-scrums"
    ]
  },
  {
    "id": "technical-debt",
    "term": "Technical debt",
    "topic": "delivery",
    "match": [
      "technical debt",
      "tech debt"
    ],
    "short": "A choice in the design or the code that is quick now, but can make later changes slower and more expensive.",
    "more": "Later changes then take extra work, which is called the interest. The principal is the cost of building the better solution now. Teams should list such items in the backlog (the ordered list of work), and compare the cost of fixing each one with the cost of leaving it. No team can repay everything, so it should sort the items by the rework that they cause and by the features that they slow down.",
    "ex": "To meet a date, a team copied the price rules into three services, and each price change now takes 3 days instead of 1. The interest is 2 days for each change. One shared place would cost 8 days (the principal), and pay for itself after 4 changes.",
    "vs": "A bug is wrong behavior that users can see, while technical debt sits in the design or the code, where they don't see it. A feature that isn't built yet isn't technical debt either. Ward Cunningham, who made the comparison in 1992, later said that he never meant badly written code.",
    "test": "Taking on debt on purpose can be right, for example to deliver an important feature sooner, as long as the team actively manages it.",
    "see": [
      "product-backlog",
      "definition-of-done",
      "toil"
    ],
    "topics": [
      "delivery",
      "livecoding"
    ],
    "roles": [
      "pm",
      "data-ai",
      "solutions",
      "support",
      "devops"
    ],
    "from": [
      "missing-concepts-2026-12-24:technical-debt"
    ],
    "imp": {
      "pm": "more",
      "data-ai": "more",
      "solutions": "less",
      "support": "less",
      "devops": "more"
    }
  }
]);
