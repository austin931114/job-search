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
      "bunny suit"
    ],
    "short": "A room with very low airborne particles, classified by particles of a given size per volume of air.",
    "more": "Class 100 means fewer than 100 particles of 0.5 micrometers or larger per cubic foot. Air is HEPA filtered, the room is kept at positive pressure, and staff wear full gowns.",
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
  }
]);
