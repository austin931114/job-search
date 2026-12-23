// Term cards, primary topic Semiconductor fab basics. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "wafer-fab",
    "term": "Wafer fab",
    "topic": "fab",
    "match": [
      "wafer fab",
      "wafer fabs",
      "semiconductor fab",
      "front-end manufacturing"
    ],
    "short": "A factory that builds integrated circuits on silicon wafers by repeating deposition, lithography, etch and other steps hundreds of times.",
    "more": "Front-end steps pattern the wafer; back-end steps dice, package and test individual chips.",
    "ex": "A memory fab runs each wafer through hundreds of steps across many tool groups.",
    "test": "Describe the loop of deposition, coat, expose, etch at outline level.",
    "see": [
      "lithography",
      "cmp",
      "cleanroom"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:wafer-fab"
    ]
  },
  {
    "id": "lithography",
    "term": "Lithography",
    "topic": "fab",
    "match": [
      "lithography",
      "photolithography",
      "photoresist"
    ],
    "short": "The step that prints a circuit pattern by projecting light through a reticle onto a light-sensitive photoresist on the wafer.",
    "more": "It largely sets how small features can be. Etch then removes material the developed resist no longer protects.",
    "ex": "A DUV or EUV scanner exposes one layer's pattern; the wafer then goes to etch.",
    "test": "Place it in order: deposit, coat resist, expose, etch.",
    "see": [
      "wafer-fab",
      "cmp"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:lithography"
    ]
  },
  {
    "id": "cmp",
    "term": "Chemical mechanical planarization",
    "full": "CMP",
    "topic": "fab",
    "match": [
      "chemical mechanical planarization",
      "chemical mechanical polishing",
      "CMP",
      "planarization"
    ],
    "short": "Polishing a wafer with a pad and chemical slurry to make the surface flat.",
    "more": "High resolution lithography has a small depth of focus, so a flat surface is needed to print the next layer. CMP made many wiring levels possible.",
    "ex": "Oxide is deposited thicker than needed, then polished back until step heights are gone.",
    "test": "Explain why lithography needs CMP.",
    "see": [
      "lithography",
      "wafer-fab"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cmp"
    ]
  },
  {
    "id": "tool-qualification",
    "term": "Tool qualification and single-path operations",
    "topic": "fab",
    "match": [
      "tool qualification",
      "qualified tool",
      "qualified tools",
      "single-path",
      "single path",
      "dual-path"
    ],
    "short": "Approving a specific tool to run a specific recipe; an operation with only one qualified tool is single-path.",
    "more": "A new recipe is often qualified on one tool first. A second qualified tool roughly halves cycle time on a heavily loaded operation.",
    "ex": "At 90% utilization the x-factor falls from 10.00 with one qualified tool to 5.29 with two.",
    "test": "Explain why \"four identical tools\" can still mean one path, and what you would track.",
    "see": [
      "x-factor",
      "semi-e10"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:tool-qualification"
    ]
  },
  {
    "id": "x-factor",
    "term": "Cycle time x-factor",
    "topic": "fab",
    "match": [
      "x-factor",
      "X-factor",
      "xfactor"
    ],
    "short": "Actual cycle time divided by theoretical cycle time.",
    "more": "It shows how much of cycle time is waiting. Utilization, variability and the number of qualified tools drive it.",
    "ex": "20 hours actual at a step with 2 hours theoretical gives an x-factor of 10.",
    "test": "Compute it and say what lowers it: more qualified tools, less variability, lower utilization.",
    "see": [
      "tool-qualification",
      "semi-e10"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:x-factor"
    ]
  },
  {
    "id": "semi-e10",
    "term": "SEMI E10 equipment states",
    "topic": "fab",
    "match": [
      "SEMI E10",
      "E10",
      "productive state",
      "engineering time",
      "unscheduled downtime",
      "scheduled downtime"
    ],
    "short": "The SEMI standard for measuring equipment reliability, availability, maintainability and utilization by time in states.",
    "more": "States include productive, standby, engineering, scheduled downtime, unscheduled downtime and non-scheduled. Total uptime is (productive + standby + engineering) / total time.",
    "ex": "(110 + 20 + 8) / 168 hours = 82.1% total uptime.",
    "test": "Say which states count as up and state the formula behind any availability KPI.",
    "see": [
      "x-factor",
      "tool-qualification"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:semi-e10"
    ]
  },
  {
    "id": "die-yield",
    "term": "Die yield",
    "topic": "fab",
    "match": [
      "die yield",
      "functional yield",
      "parametric yield",
      "wafer yield"
    ],
    "short": "The percentage of chips on a wafer that pass a test step.",
    "more": "Functional die yield counts chips that pass a yes or no functional test; parametric yield counts chips that also meet performance specifications such as speed.",
    "ex": "500 die, 430 functional, 410 in speed spec: functional 86%, parametric 82%.",
    "test": "Use the right denominator: all die on the wafer.",
    "see": [
      "wafer-fab"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:die-yield"
    ]
  },
  {
    "id": "cleanroom",
    "term": "Cleanroom",
    "topic": "fab",
    "match": [
      "cleanroom",
      "clean room",
      "cleanrooms",
      "Class 100",
      "bunny suit",
      "ISO Class 5"
    ],
    "short": "A room with very low airborne particles, classified by particles of a given size per volume of air.",
    "more": "ISO 14644-1 Class 5 allows at most 3,520 particles of 0.5 micrometers or larger per cubic meter, close to the old US Class 100 (100 per cubic foot). Air is HEPA filtered, the room is kept at positive pressure, and staff wear full gowns.",
    "ex": "Lithography bays use amber light so stray light does not expose photoresist.",
    "test": "Explain why positive pressure and gowning matter: they keep outside particles off the wafers.",
    "see": [
      "wafer-fab",
      "lithography"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cleanroom"
    ]
  },
  {
    "id": "littles-law",
    "term": "Little's Law",
    "full": "",
    "topic": "fab",
    "match": [
      "Little's Law",
      "Littles Law"
    ],
    "short": "Average work in process = throughput × average cycle time, for long-run averages of a stable line.",
    "more": "Any two give the third. More WIP at the same output only adds waiting.",
    "ex": "100 lots a day finish and 1,500 lots are in process, so the average cycle time is 15 days.",
    "test": "Use it to check a cycle time claim against WIP and output.",
    "see": [
      "x-factor",
      "utilization"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:littles-law"
    ]
  },
  {
    "id": "critical-ratio",
    "term": "Critical ratio",
    "full": "",
    "topic": "fab",
    "match": [
      "critical ratio"
    ],
    "short": "Time left until a lot's due date ÷ the time it still needs. Below 1 means it will be late at its current pace.",
    "more": "As a dispatching rule, the lowest ratio runs first. Fabs often layer it under priority and queue-time rules.",
    "ex": "Due in 20 hours and needs 25: a ratio of 0.8, behind schedule.",
    "test": "Work out the ratio for each waiting lot before you choose.",
    "see": [
      "dispatching-rule",
      "queue-time-limit"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:critical-ratio"
    ]
  },
  {
    "id": "dispatching-rule",
    "term": "Dispatching rule",
    "full": "",
    "topic": "fab",
    "match": [
      "dispatching rule",
      "dispatching rules"
    ],
    "short": "The logic that orders the lots waiting at a tool.",
    "more": "Only lots the tool is qualified to run are candidates. Common rules are first in, first out within priority classes and critical ratio, and fabs often combine them in layers. Test a change on past data or in a simulation first.",
    "ex": "Priority lots first, then lots close to a queue-time limit, then the lowest critical ratio.",
    "test": "Say what you would watch after a change: cycle time, on-time delivery, queue-time misses and output at the bottleneck.",
    "see": [
      "critical-ratio",
      "queue-time-limit"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:dispatching-rule"
    ]
  },
  {
    "id": "queue-time-limit",
    "term": "Queue-time limit",
    "full": "Q-time limit",
    "topic": "fab",
    "match": [
      "queue-time limit",
      "queue-time limits",
      "queue time limit",
      "Q-time limit"
    ],
    "short": "The longest a lot may wait before its next process step.",
    "more": "A change in one area must keep the queues after it inside their limits, so dispatching rules often move lots that are close to a limit ahead of others.",
    "ex": "After one step, a lot must start the next step within a set number of hours.",
    "test": "Check the limits after an area before you speed that area up.",
    "see": [
      "dispatching-rule"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:queue-time-limit"
    ]
  },
  {
    "id": "dmaic",
    "term": "DMAIC",
    "full": "Define, Measure, Analyze, Improve, Control",
    "topic": "fab",
    "match": [
      "DMAIC"
    ],
    "short": "The Six Sigma method for improving an existing process step by step.",
    "more": "Define the problem and the goal, measure a baseline, analyze the causes, improve with a tested change, and control the gain with a control chart, standard work and a reaction plan.",
    "ex": "Cutting the wait at one step: a baseline from data, find where lots wait, test a change, then chart the result.",
    "test": "End with how you keep the gain, not only with the fix.",
    "see": [
      "control-limits"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:dmaic"
    ]
  },
  {
    "id": "control-limits",
    "term": "Control limits",
    "full": "",
    "topic": "fab",
    "match": [
      "control limit",
      "control limits",
      "control chart",
      "control charts"
    ],
    "short": "Lines on a control chart, usually 3 standard deviations from the mean, that show whether a process is stable.",
    "more": "They come from the process data. A point beyond 3 sigma signals a possible special cause; with that rule alone, a stable process gives a false alarm about once in 371 points.",
    "ex": "Film thickness is inside its specification but beyond the upper control limit: look for what changed.",
    "vs": "Specification limits come from the customer and say whether the product works; control limits say whether the process changed.",
    "test": "Never widen the control limits to hide a point.",
    "see": [
      "dmaic"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:control-limits"
    ]
  },
  {
    "id": "oee",
    "term": "OEE",
    "full": "overall equipment effectiveness",
    "topic": "fab",
    "match": [
      "OEE",
      "overall equipment effectiveness"
    ],
    "short": "Availability × performance × quality for one machine. 100% means only good parts, at full speed, with no stops.",
    "more": "In a fab, utilization, x-factor and the SEMI E10 states matter more.",
    "ex": "90% × 95% × 98% = 83.8%.",
    "test": "Say which of the three factors is lowest, because that is where to look first.",
    "see": [
      "takt-time",
      "utilization"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:oee"
    ]
  },
  {
    "id": "takt-time",
    "term": "Takt time",
    "full": "",
    "topic": "fab",
    "match": [
      "takt time"
    ],
    "short": "Available production time ÷ customer demand: the pace a line must keep.",
    "more": "General lists of industrial engineer questions ask about it with line balancing. In a fab, utilization and x-factor matter more.",
    "ex": "480 minutes ÷ 240 units = 2 minutes per unit.",
    "vs": "Cycle time is how long one unit actually takes. If it is longer than the takt time, the line cannot keep up.",
    "test": "Compare each step's cycle time with the takt time.",
    "see": [
      "oee"
    ],
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:takt-time"
    ]
  }
]);
