// Term cards, primary topic Scope, schedule and critical path. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "project-charter",
    "term": "Project charter",
    "topic": "planning",
    "match": [
      "project charter",
      "project charters",
      "charter"
    ],
    "short": "The document that formally authorizes a project and sets its goals, high-level scope and governance.",
    "more": "It names who decides escalations and carries high-level budget and milestone targets. The sponsor and the governance body approve it.",
    "ex": "A cage build charter: deliver 40 racks of capacity by Q3, budget $2.1M, sponsor is the VP of infrastructure, scope disputes go to the steering group.",
    "vs": "A project plan is the detailed how. The charter is the short, approved what and why that the plan builds on.",
    "test": "What do you do first on a project with a verbal go-ahead? Get a charter approved so scope and decision rights are written down.",
    "see": [
      "scope-statement",
      "raci"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:project-charter"
    ]
  },
  {
    "id": "scope-statement",
    "term": "Scope statement",
    "topic": "planning",
    "match": [
      "scope statement",
      "scope statements"
    ],
    "short": "A written description of what the project will deliver and what is out of scope.",
    "more": "It turns the high-level scope in the charter into concrete deliverables and boundaries. Listing out-of-scope items is what makes it useful in later disputes.",
    "ex": "In scope: install and test 40 racks. Out of scope: migrating customer workloads onto them.",
    "vs": "The charter authorizes the project at a high level. The scope statement and the WBS describe the deliverables in detail.",
    "test": "How do you stop scope creep? Point to the written out-of-scope list and route new asks through change control.",
    "see": [
      "project-charter",
      "wbs",
      "scope-creep"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:scope-statement"
    ]
  },
  {
    "id": "wbs",
    "term": "Work breakdown structure",
    "full": "Work breakdown structure (WBS)",
    "topic": "planning",
    "match": [
      "work breakdown structure",
      "WBS"
    ],
    "short": "A product-oriented hierarchy that breaks the total project work into deliverables and smaller elements.",
    "more": "It covers all the work, including contractor work. Work that is not in the WBS is not part of the project. A WBS dictionary describes each element.",
    "ex": "Data hall WBS level 2: Power and cooling, Network fabric, Racks installed, Commissioning, Project management.",
    "vs": "An organization chart groups people. A WBS groups deliverables, and the schedule adds order and dates.",
    "test": "Interviewers show a WBS organized by department. Say it should be organized by deliverable.",
    "see": [
      "work-package",
      "rolling-wave"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:wbs"
    ]
  },
  {
    "id": "work-package",
    "term": "Work package",
    "topic": "planning",
    "match": [
      "work package",
      "work packages"
    ],
    "short": "The lowest level of the WBS, where work is planned and progress is measured.",
    "more": "A work package has a defined output, resources, a time window and a way to measure earned value.",
    "ex": "Install and label cabling for rows 1 to 4: 10 days, 2 technicians, $18,000, earned by racks completed.",
    "vs": "A planning package holds far-term work at summary level until it is broken into work packages.",
    "test": "How small should a work package be? Small enough to estimate, assign and measure within a few reporting periods.",
    "see": [
      "wbs",
      "rolling-wave",
      "earned-value"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:work-package"
    ]
  },
  {
    "id": "scope-creep",
    "term": "Scope creep",
    "topic": "planning",
    "match": [
      "scope creep"
    ],
    "short": "Work added to a project without going through change control.",
    "more": "An approved change has its cost, schedule and risk impact assessed and is added to the baseline. Scope creep skips that, so the plan stops matching the work.",
    "ex": "An engineer builds an extra dashboard after a hallway request. Nobody sizes it, and two tasks finish late.",
    "vs": "An approved scope change goes through change control and updates the baseline. Scope creep does neither.",
    "test": "A stakeholder asks for one small extra. Say you will size it and take it through change control, not refuse or silently absorb it.",
    "see": [
      "scope-statement",
      "baseline",
      "success-criteria",
      "time-box",
      "evaluation-plan"
    ],
    "topics": [
      "planning",
      "demo"
    ],
    "roles": [
      "pm",
      "solutions"
    ],
    "from": [
      "pm-prep:scope-creep",
      "solutions-prep:scope-creep"
    ],
    "also": [
      {
        "from": "solutions-prep:scope-creep",
        "term": "Scope creep",
        "short": "Work added to an evaluation after its scope was agreed, which delays or blurs the decision.",
        "more": "It often arrives as \"while we are at it, can we also test\". Record each request, check it against the agreed criteria, and change scope or dates only with documented agreement. Some requests belong in a later phase or in paid services.",
        "ex": "Day 15 of 30: the champion asks to add 4 new use cases. You log them and agree with the sponsor to keep the original 3 for the readout.",
        "test": "Say you handle it with a written change, not a silent yes or a flat no."
      }
    ]
  },
  {
    "id": "logic-link",
    "term": "Logic links (FS, SS, FF, SF)",
    "topic": "planning",
    "match": [
      "finish-to-start",
      "start-to-start",
      "finish-to-finish",
      "start-to-finish",
      "logic link",
      "logic links"
    ],
    "short": "The four ways one activity can constrain another in a schedule network.",
    "more": "Finish-to-start: the successor cannot start until the predecessor finishes. Start-to-start and finish-to-finish model overlap. Start-to-finish is rare and discouraged.",
    "ex": "Testing cabling has an FF link from installing cabling (last test after last cable) plus an SS link so its start is driven too.",
    "vs": "A dependency can be internal (within your schedule) or external (from another team or vendor schedule).",
    "test": "Most links in a detailed schedule should be finish-to-start. Too many SS and FF links make the critical path hard to trace and often leave dangling logic, so a slip may not push later work.",
    "see": [
      "lag",
      "critical-path"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:logic-link"
    ]
  },
  {
    "id": "lag",
    "term": "Lag and lead",
    "topic": "planning",
    "local": true,
    "match": [
      "lag",
      "lags"
    ],
    "short": "A lag is waiting time added to a link between two activities; a lead is a negative lag.",
    "more": "A lag has no effort or resources and cannot be statused. GAO advises against using lags for vendor or other external work.",
    "ex": "A 2-day lag after pouring concrete before loading it. A 6-week vendor delivery should be its own activity, not a lag.",
    "vs": "An activity carries work and can be updated with progress. A lag only shifts the successor.",
    "test": "How do you model a long vendor lead time? As an activity linked to your work, so you can track it.",
    "see": [
      "logic-link"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:lag"
    ]
  },
  {
    "id": "critical-path",
    "term": "Critical path",
    "topic": "planning",
    "match": [
      "critical path",
      "critical paths"
    ],
    "short": "The longest path through the schedule network, which sets the earliest possible finish date.",
    "more": "The forward pass adds durations to get early dates; the backward pass subtracts from the finish to get late dates. In a schedule with no date constraints, critical path activities have zero total float. Scheduling software marks any activity with zero or negative total float as critical. With an imposed finish date that can be many activities, so GAO prefers the longest path, the chain that drives the finish.",
    "ex": "Paths of 15, 14 and 13 days: the 15-day path is critical, and any delay on it moves the finish day for day.",
    "vs": "The path with the most activities or the biggest single task is not necessarily critical. Add up each path.",
    "test": "Expect a small network to solve by hand. Show the forward and backward pass and name the path with zero float.",
    "see": [
      "total-float",
      "crashing",
      "fast-tracking"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:critical-path"
    ]
  },
  {
    "id": "total-float",
    "term": "Total float",
    "topic": "planning",
    "match": [
      "total float",
      "free float"
    ],
    "short": "How long an activity can slip before it delays the project finish.",
    "more": "Total float = late start - early start. Free float is the part of it that can be used before the activity delays its immediate successor.",
    "ex": "An activity with ES day 3 and LS day 5 has 2 days of float. A 4-day delay moves the finish by 2 days.",
    "vs": "Free float protects the next activity; total float protects the project finish.",
    "test": "A non-critical task slips. Subtract its float from the delay to get the effect on the finish.",
    "see": [
      "critical-path",
      "resource-leveling"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:total-float"
    ]
  },
  {
    "id": "crashing",
    "term": "Crashing",
    "topic": "planning",
    "match": [
      "crashing"
    ],
    "short": "Shortening an activity by adding resources, at extra cost.",
    "more": "It only shortens the project when applied to the critical path, and only until another path becomes the longest.",
    "ex": "A second install crew cuts power install from 6 to 4 days, but a 14-day path now limits the gain to 1 day.",
    "vs": "Fast-tracking overlaps activities instead of adding people. It costs less but adds risk.",
    "test": "Asked to cut 2 days: pick critical activities, check the next-longest path, and compare the cost per day saved.",
    "see": [
      "fast-tracking",
      "critical-path"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:crashing"
    ]
  },
  {
    "id": "fast-tracking",
    "term": "Fast-tracking",
    "topic": "planning",
    "match": [
      "fast-tracking",
      "fast tracking"
    ],
    "short": "Shortening the schedule by doing in parallel work that was planned in sequence.",
    "more": "GAO describes it as reducing finish-to-start logic to partial overlap. Resources can become overloaded and rework risk rises.",
    "ex": "Start procurement for long-lead parts before the design review closes, accepting the risk of a changed design.",
    "vs": "Crashing adds resources to finish faster. Fast-tracking changes the sequence.",
    "test": "Name the risk you are accepting, such as rework if the earlier step changes.",
    "see": [
      "crashing",
      "logic-link"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:fast-tracking"
    ]
  },
  {
    "id": "resource-leveling",
    "term": "Resource leveling",
    "topic": "planning",
    "local": true,
    "match": [
      "resource leveling",
      "leveling"
    ],
    "short": "Moving activity dates or assignments so resource demand fits what is available.",
    "more": "It removes peaks in demand for a person or crew. If a moved activity runs out of float, the finish date moves.",
    "ex": "One crew cannot do two tasks at once, so the task with 1 day of float waits 1 day and the finish holds.",
    "vs": "PMI calls moves that stay within float resource smoothing: the finish date and the critical path do not change. Leveling may move the finish date and change the critical path. Crashing adds resources instead.",
    "test": "Which task do you delay? The one with enough float to absorb the shift.",
    "see": [
      "total-float"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:resource-leveling"
    ]
  },
  {
    "id": "milestone",
    "term": "Milestone",
    "topic": "planning",
    "match": [
      "milestone",
      "milestones"
    ],
    "short": "A point in time with zero duration that marks a key event, such as a review passed or a delivery made.",
    "more": "Milestones use no resources. Progress toward them is measured by the activities that lead to them.",
    "ex": "Power energized, network handed over, customer go-live.",
    "vs": "A task has a duration and consumes effort. A milestone has neither.",
    "test": "Do not model a vendor delivery as a milestone with a fixed date only; model the production time as an activity.",
    "see": [
      "baseline",
      "lag"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:milestone"
    ]
  },
  {
    "id": "baseline",
    "term": "Schedule baseline",
    "topic": "planning",
    "match": [
      "schedule baseline",
      "baseline schedule",
      "rebaseline",
      "rebaselining"
    ],
    "short": "The approved version of the schedule that progress is measured against.",
    "more": "It changes only through change control, for new or reduced scope or formal replanning. Rebaselining should be rare.",
    "ex": "The baseline says go-live on 15 June; the current forecast says 22 June, a 1-week variance to report.",
    "vs": "The current schedule is the live forecast. The baseline stays fixed so variance is visible.",
    "test": "What if the team keeps moving baseline dates to match reality? Variance disappears and performance is hidden.",
    "see": [
      "scope-creep",
      "pmb"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:baseline"
    ]
  },
  {
    "id": "rolling-wave",
    "term": "Rolling wave planning",
    "topic": "planning",
    "match": [
      "rolling wave",
      "rolling-wave",
      "planning package",
      "planning packages"
    ],
    "short": "Planning near-term work in detail and far-term work in summary, then adding detail as it gets closer.",
    "more": "Far-term work sits in planning packages that are still estimated and linked in the network. They become work packages as they are defined.",
    "ex": "Months 1 to 6 in detailed tasks; months 7 to 14 as four planning packages broken down after vendor selection.",
    "vs": "Leaving future work out of the schedule is not rolling wave. The planning packages must still be there.",
    "test": "How do you plan work that depends on an open decision? Use planning packages and plan the next wave up to that milestone.",
    "see": [
      "work-package",
      "wbs"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:rolling-wave"
    ]
  },
  {
    "id": "pert",
    "term": "Three-point estimate (PERT)",
    "full": "Program Evaluation and Review Technique",
    "topic": "planning",
    "match": [
      "PERT",
      "three-point estimate",
      "three-point estimating",
      "three-point"
    ],
    "short": "An estimate built from optimistic, most likely and pessimistic values.",
    "more": "The PERT expected value is `(O + 4M + P) / 6`, and its standard deviation is about `(P - O) / 6`. A long pessimistic tail pulls the expected value above the most likely one.",
    "ex": "O = 4, M = 6, P = 14 days gives (4 + 24 + 14) / 6 = 7 days, with a standard deviation of (14 - 4) / 6, about 1.7 days.",
    "vs": "The simple average (O + M + P) / 3 gives all three values equal weight.",
    "test": "Expect to compute it by hand and to explain why it differs from the most likely value.",
    "see": [
      "analogous-estimating",
      "parametric-estimating"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:pert"
    ]
  },
  {
    "id": "analogous-estimating",
    "term": "Analogous estimating",
    "topic": "planning",
    "match": [
      "analogous estimating",
      "analogous estimate",
      "analogy estimate"
    ],
    "short": "Estimating from the actual cost or duration of a similar past item, adjusted for differences.",
    "more": "It needs little data and is quick, but its accuracy depends on how similar the items really are.",
    "ex": "The last 2 MW hall took 9 months; this one has a new cooling design, so you estimate 10.",
    "vs": "Parametric estimating uses a statistical relationship across many data points instead of one or two analogies.",
    "test": "When would you use it? Early, with few data, for a rough estimate or a cross-check.",
    "see": [
      "parametric-estimating",
      "pert"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:analogous-estimating"
    ]
  },
  {
    "id": "parametric-estimating",
    "term": "Parametric estimating",
    "topic": "planning",
    "match": [
      "parametric estimating",
      "parametric estimate",
      "parametric"
    ],
    "short": "Estimating with a statistical relationship between cost or time and one or more drivers.",
    "more": "It is objective and shows the cost drivers, but you need data and you must understand how the model behaves.",
    "ex": "A regression on 40 past deployments gives cost = $9,000 per rack + $60,000 fixed, so 50 racks cost about $510,000.",
    "vs": "Analogous estimating relies on one or two similar items and expert adjustment.",
    "test": "Show you know the model needs comparable history and a check that the new job is within its range.",
    "see": [
      "analogous-estimating"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:parametric-estimating"
    ]
  },
  {
    "id": "raci",
    "term": "RACI chart",
    "full": "Responsible, Accountable, Consulted, Informed",
    "topic": "planning",
    "match": [
      "RACI",
      "RACI chart",
      "responsibility assignment matrix"
    ],
    "short": "A table that shows who is Responsible, Accountable, Consulted and Informed for each task, deliverable or decision.",
    "more": "Each row has exactly one A, the owner of the result. Several people can be R, though too many blurs ownership.",
    "ex": "Go/no-go for cutover: A = network lead, R = cutover manager, C = facilities lead, I = account team.",
    "vs": "Responsible does the work. Accountable owns the outcome and makes the final call. DACI is a decision variant: Driver, Approver, Contributors, Informed.",
    "test": "Two A on a row is the classic flaw. Fix it by naming one A.",
    "see": [
      "project-charter",
      "daci",
      "dri"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:raci"
    ]
  },
  {
    "id": "data-date",
    "term": "Data date",
    "topic": "planning",
    "match": [
      "data date"
    ],
    "short": "The cut-off date of a schedule update: work before it is actual, work after it is forecast.",
    "more": "PMI defines it as the point in time when project status is recorded. In P6 you move the data date at each update and then schedule, so the remaining work starts on or after it.",
    "ex": "An update with a data date of March 31: activities finished by then get actual dates, and the rest is scheduled from March 31 on.",
    "vs": "The baseline is the approved plan you compare against. The data date is the date this update describes.",
    "test": "An actual date after the data date is an invalid date. Expect to explain the data date in any P6 interview.",
    "see": [
      "baseline",
      "retained-logic"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-controls-2026-12-23:data-date"
    ]
  },
  {
    "id": "retained-logic",
    "term": "Retained logic and progress override",
    "topic": "planning",
    "match": [
      "retained logic",
      "progress override",
      "out-of-sequence progress"
    ],
    "short": "Two P6 settings for an activity that started before its logic allows: keep the logic, or ignore it.",
    "more": "With retained logic, the remaining work of a started activity waits until its predecessors finish. With progress override, P6 ignores the open logic and lets the remaining work go on. A third setting, actual dates, schedules with the actual dates entered.",
    "ex": "Cable pulling started while the tray was 60% done. Retained logic holds the rest of the pulling until the tray is finished; progress override lets it go on.",
    "vs": "Fixing the logic changes the links for good. These settings only decide how P6 treats out-of-sequence work each time it schedules.",
    "test": "Know both settings by name, say which one your project used, and why you record it.",
    "see": [
      "data-date",
      "logic-link"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-controls-2026-12-23:retained-logic"
    ]
  },
  {
    "id": "time-impact-analysis",
    "term": "Time impact analysis",
    "full": "Time impact analysis (TIA)",
    "topic": "planning",
    "match": [
      "time impact analysis",
      "fragnet"
    ],
    "short": "A forward-looking method that adds a modeled delay to the latest schedule and measures how far the finish moves.",
    "more": "The delay is modeled as a fragnet, a small set of new or changed activities and links, inserted into a copy of the latest update. AACE International describes the method in its Recommended Practice 52R-06, which calls itself a guideline.",
    "ex": "A 6-week switchgear delay is modeled as a fragnet. In the copy the finish moves 4 weeks, because the path had 2 weeks of float.",
    "vs": "A recovery schedule plans how to win the time back. A time impact analysis only measures the impact.",
    "test": "Say that you model the delay in a copy, never in the live schedule, and give the impact in working days.",
    "see": [
      "critical-path",
      "total-float"
    ],
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-controls-2026-12-23:time-impact-analysis"
    ]
  }
]);
