// Term cards, primary topic Power chain and redundancy. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "utility-feed",
    "term": "Utility feed",
    "full": "",
    "topic": "power",
    "local": true,
    "match": [
      "utility feed",
      "utility power",
      "utility"
    ],
    "short": "The electricity supply from the power company, usually delivered to a large data center at medium or high voltage.",
    "more": "Large campuses often take two feeds from different substations so that the loss of one does not take down the site. Getting a new or larger feed can take years in a constrained market.",
    "ex": "A Northern Virginia campus asks the utility for 300 MW; the utility gives a date several years out, which then sets when the halls can be sold.",
    "vs": "The utility feed is not backed up by itself. The generators are the backup.",
    "test": "In a capacity discussion, utility power is often the first limit for a new site, and CBRE named power delivery timelines as a constraint in Northern Virginia in H1 2026.",
    "see": [
      "mv-switchgear",
      "generator",
      "capacity-forecast"
    ],
    "topics": [
      "power",
      "datacenter",
      "capacity",
      "rack",
      "cost",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:utility-feed"
    ]
  },
  {
    "id": "mv-switchgear",
    "term": "Medium-voltage switchgear",
    "full": "MV switchgear",
    "topic": "power",
    "match": [
      "medium-voltage switchgear",
      "MV switchgear",
      "medium voltage switchgear"
    ],
    "short": "The switches, breakers, and protection that receive power at medium voltage and route it to transformers.",
    "more": "It isolates faults and lets parts of the system be switched off for maintenance. It is one of the longest-lead items in a data center build.",
    "ex": "A 34.5 kV line-up feeds four transformers; opening one breaker takes one transformer out for service.",
    "vs": "Low-voltage switchgear works after the transformer, at 480 V or less.",
    "test": "Name it as a long-lead item that procurement buys early, often owner-furnished.",
    "see": [
      "transformer",
      "lv-switchgear",
      "long-lead"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:mv-switchgear"
    ]
  },
  {
    "id": "transformer",
    "term": "Transformer",
    "full": "",
    "topic": "power",
    "local": true,
    "match": [
      "transformer"
    ],
    "short": "Equipment that changes voltage, here stepping medium voltage down to low voltage, typically 480 V or less in North America.",
    "more": "Large power transformers and medium-voltage units have had some of the longest lead times of any data center equipment.",
    "ex": "A 3,000 kVA transformer steps 34.5 kV down to 480 V for one electrical room.",
    "vs": "A PDU also contains a small transformer (480 V to 208/120 V or 415/240 V), but the main transformer sits upstream of the UPS.",
    "test": "Transformers are rated in kVA, not kW.",
    "see": [
      "mv-switchgear",
      "kva",
      "long-lead"
    ],
    "topics": [
      "power",
      "datacenter",
      "capacity",
      "cost",
      "planning",
      "procurement",
      "supply",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:transformer"
    ]
  },
  {
    "id": "lv-switchgear",
    "term": "Low-voltage switchgear",
    "full": "LV switchgear",
    "topic": "power",
    "match": [
      "low-voltage switchgear",
      "LV switchgear",
      "low voltage switchgear"
    ],
    "short": "The switches and breakers after the transformer that distribute 480 V power and usually hold the transfer between utility and generator.",
    "more": "It feeds the UPS systems and the mechanical loads such as chillers and pumps.",
    "ex": "One LV switchgear line-up feeds two UPS modules and the CRAH units of a hall.",
    "vs": "It is not the UPS. It sits upstream and is not battery-backed.",
    "test": "Vantage lists both low- and medium-voltage switchgear among the equipment its analyst sources.",
    "see": [
      "mv-switchgear",
      "ats",
      "ups"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:lv-switchgear"
    ]
  },
  {
    "id": "generator",
    "term": "Generator",
    "full": "engine generator",
    "topic": "power",
    "local": true,
    "match": [
      "generator",
      "genset",
      "engine generator"
    ],
    "short": "An engine, usually diesel, that drives an alternator to supply power when the utility fails.",
    "more": "It needs seconds to start and come up to speed, so the UPS carries the load in between. Its runtime is limited by the fuel on site.",
    "ex": "A site has six 3 MW generators in N+1 with 48 hours of fuel.",
    "vs": "A UPS bridges seconds to minutes. A generator runs for hours or days.",
    "test": "Uptime Institute requires on-site power production, usually an engine generator, even at Tier I, with 12 hours of fuel on site. Generators are long-lead equipment.",
    "see": [
      "ups",
      "ats",
      "long-lead"
    ],
    "topics": [
      "power",
      "datacenter",
      "capacity",
      "cost",
      "planning",
      "procurement",
      "risk",
      "supply",
      "hiring",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:generator"
    ]
  },
  {
    "id": "ats",
    "term": "ATS",
    "full": "automatic transfer switch",
    "topic": "power",
    "match": [
      "ATS",
      "automatic transfer switch",
      "transfer switch",
      "automatic transfer switches"
    ],
    "short": "A switch that moves the load from the utility to the generator when the utility fails, and back when it returns.",
    "more": "It watches the utility, signals the generator to start, and transfers when the generator is ready.",
    "ex": "Utility voltage drops; the ATS starts the generator and transfers about 10 seconds later while the UPS carries the IT load.",
    "vs": "An STS (static transfer switch) switches between two sources in milliseconds, downstream of the UPS, to protect single-corded equipment.",
    "test": "Say what each device covers: ATS between utility and generator, UPS for the gap, STS for single-corded loads.",
    "see": [
      "generator",
      "ups",
      "sts"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:ats",
      "pm-prep:automatic-transfer-switch"
    ],
    "also": [
      {
        "from": "pm-prep:automatic-transfer-switch",
        "term": "Automatic transfer switch",
        "short": "A switch that moves the load from utility power to generator power when the utility fails, and back when it returns.",
        "more": "In the common open-transition type, the two sources never feed the load at the same time, so there is a short gap during transfer, which the UPS covers for critical load. A closed-transition type overlaps them for less than 100 milliseconds when both are live, as on the return to utility.",
        "ex": "Utility drops; generators start; the ATS shifts the hall to generator power; when utility is stable again it transfers back.",
        "test": "Walk the power chain in order and say what each device does during a utility outage."
      }
    ]
  },
  {
    "id": "sts",
    "term": "STS",
    "full": "static transfer switch",
    "topic": "power",
    "local": true,
    "match": [
      "STS",
      "static transfer switch"
    ],
    "short": "A fast electronic switch that moves a load between two power sources in a few milliseconds, so that single-corded equipment survives the loss of one side.",
    "more": "It usually sits after the UPS, between the A and B paths.",
    "ex": "A single-corded network appliance is fed from an STS that picks the A or B side.",
    "vs": "An ATS works upstream between utility and generator and is much slower.",
    "test": "Use it in an answer about single-corded loads in a 2N site, and add that Uptime Institute expects a point-of-use transfer switch at the rack for Tier III and Tier IV.",
    "see": [
      "ats",
      "dual-corded",
      "two-n"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:sts"
    ]
  },
  {
    "id": "ups",
    "term": "UPS",
    "full": "uninterruptible power supply",
    "topic": "power",
    "match": [
      "UPS",
      "uninterruptible power supply",
      "uninterruptible power supplies"
    ],
    "short": "Equipment that conditions power and carries the critical load from batteries or a flywheel during the gap before the generator takes over.",
    "more": "Battery runtime is usually minutes. UPS capacity is often the number a hall is sold against, rated in kVA and kW.",
    "ex": "A 1,200 kW UPS with 5 minutes of battery carries the hall through a 10 second generator start with room to spare.",
    "vs": "A UPS does not replace the generator: it bridges, it does not run for hours.",
    "test": "Redundancy designs (N+1, 2N, distributed redundant) are usually described in terms of UPS modules.",
    "see": [
      "generator",
      "n-plus-1",
      "two-n",
      "pdu",
      "ats",
      "power-factor"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:ups",
      "pm-prep:ups"
    ],
    "also": [
      {
        "from": "pm-prep:ups",
        "term": "Uninterruptible power supply",
        "short": "Equipment that keeps critical load powered through utility disturbances and the gap until generators take over.",
        "more": "Most data center UPS systems are double conversion, often battery based. The UPS output feeds the critical power distribution that reaches IT.",
        "ex": "Utility fails; the UPS carries 800 kW of IT load on battery for the seconds the generators need to start and take load.",
        "vs": "A generator supplies long-duration power. The UPS bridges short gaps and conditions power.",
        "test": "Explain its place in the chain and that its rating has both kVA and kW."
      }
    ]
  },
  {
    "id": "pdu",
    "term": "PDU",
    "full": "power distribution unit",
    "topic": "power",
    "match": [
      "PDU",
      "power distribution unit",
      "room PDU",
      "power distribution units",
      "PDUs",
      "rack PDUs"
    ],
    "short": "A unit in or near the data hall that takes power from the UPS, usually steps it down with a transformer, and feeds circuits through breakers.",
    "more": "Room PDUs feed remote power panels or busway, which feed the racks.",
    "ex": "A 300 kVA PDU feeds four RPPs, each with 42 branch circuits.",
    "vs": "A rack PDU is the power strip inside a cabinet; a room PDU is a floor-standing unit that feeds many racks.",
    "test": "Know which one an interviewer means; ask if it is unclear.",
    "see": [
      "rpp",
      "rack-pdu",
      "ups",
      "dual-corded",
      "pue"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:pdu",
      "pm-prep:pdu"
    ],
    "also": [
      {
        "from": "pm-prep:pdu",
        "term": "Power distribution unit",
        "short": "Equipment that distributes conditioned power from the UPS to many IT loads; a rack PDU is the power strip inside a cabinet.",
        "more": "Floor PDUs often contain a step-down transformer. PUE guidance often measures IT energy at the PDU outputs.",
        "ex": "A floor PDU feeds 24 branch circuits; each cabinet has an A-side and a B-side rack PDU.",
        "test": "Name where IT energy is metered for PUE and how A and B rack PDUs support dual-corded servers."
      }
    ]
  },
  {
    "id": "rpp",
    "term": "RPP",
    "full": "remote power panel",
    "topic": "power",
    "match": [
      "RPP",
      "remote power panel"
    ],
    "short": "A panel of breakers fed by a room PDU, placed near the racks, from which branch circuits run to each rack.",
    "more": "It moves the breakers close to the load so that circuits are short and easy to change.",
    "ex": "RPP 2A feeds row C: circuits 1 to 24 go to cabinets C01 to C12, two per cabinet.",
    "vs": "Busway does a similar job as an overhead bar with plug-in units instead of a panel.",
    "test": "Branch circuits on an RPP are where the 80% rule is applied rack by rack.",
    "see": [
      "pdu",
      "busway",
      "branch-circuit"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:rpp"
    ]
  },
  {
    "id": "busway",
    "term": "Busway",
    "full": "",
    "topic": "power",
    "match": [
      "busway",
      "overhead busway",
      "bus duct"
    ],
    "short": "An overhead metal bar system that carries power along a row; plug-in units tap off circuits to each rack.",
    "more": "It lets operators add or move rack circuits without running new cable from a panel.",
    "ex": "A 400 A busway runs over row D; a new cabinet gets a 30 A plug-in tap in minutes.",
    "vs": "Not a network bus. It carries power only.",
    "test": "Mention it as a flexible alternative to RPPs for changing rack loads.",
    "see": [
      "rpp",
      "rack-pdu"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:busway"
    ]
  },
  {
    "id": "rack-pdu",
    "term": "Rack PDU",
    "full": "rack power distribution unit",
    "topic": "power",
    "match": [
      "rack PDU",
      "rack PDUs",
      "power strip",
      "PDUs"
    ],
    "short": "The power strip mounted in a cabinet that the servers plug into.",
    "more": "Metered and switched models report the load per outlet or per phase, which is the data a capacity analyst uses. Rack PDUs sit in the hot aisle and must be rated for warm air.",
    "ex": "Each cabinet has two 30 A three-phase rack PDUs, one on the A side and one on the B side.",
    "vs": "A room PDU is the large floor unit upstream.",
    "test": "Rack PDU readings feed DCIM tools and capacity dashboards.",
    "see": [
      "pdu",
      "dcim",
      "dual-corded",
      "ab-feed",
      "psu"
    ],
    "topics": [
      "power",
      "rack"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "from": [
      "datacenter-ops-prep:rack-pdu",
      "technician-prep:pdu"
    ],
    "also": [
      {
        "from": "technician-prep:pdu",
        "term": "PDU",
        "short": "The power strip in the rack that feeds the servers.",
        "more": "Tiers: basic, metered (shows current), monitored (network alerts), switched (per-outlet control). Each rack usually has an A and a B PDU.",
        "ex": "A 30 A PDU should carry no more than 24 A continuously.",
        "vs": "The UPS keeps power on during an outage; the PDU distributes it.",
        "test": "Opening a PDU is electrical work for qualified staff."
      }
    ]
  },
  {
    "id": "branch-circuit",
    "term": "Branch circuit",
    "full": "",
    "topic": "power",
    "match": [
      "branch circuit",
      "rack circuit"
    ],
    "short": "The final circuit from a breaker in a panel or busway to the rack, protected by one breaker.",
    "more": "Its breaker size and voltage set how much load the rack can draw.",
    "ex": "A 208 V three-phase 30 A branch circuit gives about 8.6 kVA of continuous load.",
    "vs": "Not the same as a feeder, which supplies a panel rather than a single load.",
    "test": "Do the 80% math on the branch circuit, not on the room.",
    "see": [
      "eighty-percent",
      "three-phase",
      "rpp"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:branch-circuit"
    ]
  },
  {
    "id": "kw",
    "term": "kW",
    "full": "kilowatt",
    "topic": "power",
    "match": [
      "kW",
      "kilowatt",
      "kilowatts"
    ],
    "short": "Real power: the part of electrical power that does work. IT load, billing, and capacity are usually stated in kW.",
    "more": "kW = kVA × power factor. 1,000 kW = 1 MW. Energy is kW times hours: kWh.",
    "ex": "A rack draws 8 kW; over a year that is 8 × 8,760 = 70,080 kWh.",
    "vs": "kWh is energy over time, which is what a metered plan bills. kW is the rate at a moment.",
    "test": "Always say whether a number is kW or kVA, and whether it is design, contracted, or drawn.",
    "see": [
      "kva",
      "power-factor"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:kw"
    ]
  },
  {
    "id": "kva",
    "term": "kVA",
    "full": "kilovolt-ampere",
    "topic": "power",
    "match": [
      "kVA",
      "kilovolt-ampere",
      "kilovolt-amperes"
    ],
    "short": "Apparent power: volts × amps ÷ 1,000. It is what wires, transformers, and UPSs must be sized to carry.",
    "more": "kVA is always at least the kW it delivers; the ratio is the power factor.",
    "ex": "A 500 kVA UPS rated at power factor 0.9 delivers 450 kW.",
    "vs": "kW is the part that does work; kVA includes the reactive part.",
    "test": "Ratings of transformers and UPS frames are often in kVA; load is in kW. Convert before you compare.",
    "see": [
      "kw",
      "power-factor",
      "three-phase"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:kva"
    ]
  },
  {
    "id": "power-factor",
    "term": "Power factor",
    "full": "PF",
    "topic": "power",
    "match": [
      "power factor",
      "kilovolt-ampere",
      "real power",
      "apparent power"
    ],
    "short": "The ratio of real power to apparent power, kW ÷ kVA, between 0 and 1.",
    "more": "Modern server power supplies run near 0.95 or higher at normal load. A lower power factor needs more kVA of capacity for the same kW.",
    "ex": "At power factor 0.9, an 8.65 kVA circuit delivers about 7.8 kW.",
    "vs": "It is not an efficiency. A UPS can have high efficiency and a rated output power factor of 0.9.",
    "test": "Use it to convert between kVA and kW in any calculation.",
    "see": [
      "kw",
      "kva",
      "kwh",
      "ups"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:power-factor",
      "pm-prep:power-factor"
    ],
    "also": [
      {
        "from": "pm-prep:power-factor",
        "term": "Power factor (kW versus kVA)",
        "short": "The ratio of real power in kW to apparent power in kVA.",
        "more": "kW does useful work; kVA is what the wiring and equipment must carry. Real power = kVA x power factor.",
        "ex": "A 100 kVA UPS rated at 0.8 output power factor can carry at most 80 kW.",
        "vs": "kW versus kWh is a different distinction: power versus energy over time.",
        "test": "Compare IT load in kW with equipment ratings in kW, not kVA."
      }
    ]
  },
  {
    "id": "three-phase",
    "term": "Three-phase power",
    "full": "",
    "topic": "power",
    "match": [
      "three-phase",
      "3-phase",
      "three phase"
    ],
    "short": "Power delivered on three conductors whose currents peak at different times, used for nearly all data center distribution.",
    "more": "kVA = volts (line to line) × amps × 1.732 ÷ 1,000. Single-phase is volts × amps ÷ 1,000.",
    "ex": "208 V three-phase at 24 A: 208 × 24 × 1.732 ÷ 1,000 = 8.6 kVA.",
    "vs": "Single-phase power has no 1.732 factor. Forgetting it understates three-phase capacity by 42%.",
    "test": "Balance load across the three phases; an unbalanced rack PDU trips one phase first.",
    "see": [
      "kva",
      "branch-circuit",
      "eighty-percent"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:three-phase"
    ]
  },
  {
    "id": "eighty-percent",
    "term": "80% rule",
    "full": "continuous load rule",
    "topic": "power",
    "match": [
      "80% rule",
      "80 percent rule",
      "continuous load"
    ],
    "short": "A breaker that carries a continuous load, one that runs 3 hours or more, may carry only 80% of its rating unless it is listed for 100%.",
    "more": "It comes from the National Electrical Code (NFPA 70): Article 100 defines a continuous load, 210.20(A) sets the 125% rule for branch-circuit breakers, 210.19(A) for their conductors, and 215.2 and 215.3 for feeders. The 2026 NEC dropped the 125% from load calculations (120.5(E)) but not from breaker sizing. Data center IT load runs all the time, so planners treat 80% of every branch circuit as usable.",
    "ex": "A 30 A breaker carries 24 A of continuous load.",
    "vs": "It is not a safety margin chosen by the company and not a power factor.",
    "test": "Apply it before the three-phase formula in rack circuit questions.",
    "see": [
      "branch-circuit",
      "three-phase"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:eighty-percent"
    ]
  },
  {
    "id": "n",
    "term": "N",
    "full": "need",
    "topic": "power",
    "match": [
      "N capacity"
    ],
    "short": "The capacity the critical load needs, with nothing spare.",
    "more": "A 1,500 kW load served by three 500 kW modules is N. Any failure drops load.",
    "ex": "Three 500 kW modules for a 1,500 kW load.",
    "vs": "N is the base unit of every redundancy label: N+1, 2N, 2N+1.",
    "test": "State N first, then the redundancy on top of it.",
    "see": [
      "n-plus-1",
      "two-n"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:n"
    ]
  },
  {
    "id": "two-n",
    "term": "2N",
    "full": "system plus system",
    "topic": "power",
    "match": [
      "2N",
      "2N+1",
      "system plus system"
    ],
    "short": "Two complete, independent systems, each able to carry the whole load.",
    "more": "Each side runs at 50% or less so either can take everything. 2(N+1), often written 2N+1, adds a spare to each side. It is the most reliable and most expensive design. Some use 2N+1 for one spare in total.",
    "ex": "Side A and side B, each with three 500 kW modules, for a 1,500 kW load.",
    "vs": "Not the same as N+2: two spare modules on one bus is still one system.",
    "test": "In 2N, usable capacity is one side, not the installed total.",
    "see": [
      "n-plus-1",
      "dual-corded",
      "usable-capacity",
      "fault-tolerant"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:two-n",
      "pm-prep:two-n"
    ],
    "also": [
      {
        "from": "pm-prep:two-n",
        "term": "2N redundancy",
        "short": "A full mirror of the required capacity, so two complete systems each able to carry the load.",
        "more": "An entire set can be taken down for maintenance or fail while the other carries the load. 2(N+1), often written 2N+1, adds a spare module to each set. Some use 2N+1 for one spare in total.",
        "ex": "Full load needs 4 UPS modules; 2N installs 8, in two sets of 4.",
        "vs": "N+1 adds a single spare unit, not a second system.",
        "test": "Count units for N, N+1 and 2N from a given N, and say what each survives."
      }
    ]
  },
  {
    "id": "distributed-redundant",
    "term": "Distributed redundant",
    "full": "tri-redundant",
    "topic": "power",
    "match": [
      "distributed redundant",
      "tri-redundant",
      "block redundant",
      "catcher"
    ],
    "short": "A design with three or more UPS modules, each with its own output, where the load is spread so that the others pick up a failed module's share.",
    "more": "It reaches concurrent maintainability with less equipment than 2N. A variant uses a reserve \"catcher\" block. Loads must be balanced carefully. Block redundant usually means the catcher variant.",
    "ex": "Three 1,000 kW blocks each carry 667 kW; if one fails, the other two carry 1,000 kW each.",
    "vs": "2N duplicates everything; distributed redundant shares a smaller reserve.",
    "test": "Common in large colocation and hyperscale builds.",
    "see": [
      "two-n",
      "n-plus-1"
    ],
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:distributed-redundant"
    ]
  },
  {
    "id": "dual-corded",
    "term": "Dual-corded",
    "full": "",
    "topic": "power",
    "match": [
      "dual-corded",
      "dual corded",
      "A/B",
      "dual-powered",
      "A-side and B-side"
    ],
    "short": "Equipment with two power supplies, one plugged into each of the A and B power paths.",
    "more": "If one side fails, the other carries the device. Single-corded devices need a transfer switch to get the same protection.",
    "ex": "A server with two 800 W supplies, one cord to each rack PDU.",
    "vs": "Two cords on the same side give no redundancy.",
    "test": "A 2N or Tier IV design works only for dual-corded loads.",
    "see": [
      "two-n",
      "sts",
      "pdu",
      "concurrently-maintainable"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "from": [
      "datacenter-ops-prep:dual-corded",
      "pm-prep:dual-corded"
    ],
    "also": [
      {
        "from": "pm-prep:dual-corded",
        "term": "Dual-corded equipment",
        "short": "IT equipment with two power supplies, each meant to plug into a different power path, A and B.",
        "more": "Tier III and IV require IT equipment to be dual powered; single-corded gear needs a point-of-use transfer switch. Both cords on the same path defeat the redundancy.",
        "ex": "Server PSU 1 plugs into the A rack PDU and PSU 2 into the B rack PDU, so maintenance on either path does not stop it.",
        "test": "Explain what happens during maintenance on one path when cords are miswired onto the same side."
      }
    ]
  },
  {
    "id": "tier",
    "term": "Tier",
    "full": "Uptime Institute Tier Classification",
    "topic": "power",
    "match": [
      "Tier I",
      "Tier II",
      "Tier III",
      "Tier IV",
      "Uptime tier",
      "Tier Standard",
      "Tier rating"
    ],
    "short": "Uptime Institute's four levels of data center infrastructure topology: I Basic Capacity, II Redundant Capacity, III Concurrently Maintainable, IV Fault Tolerance.",
    "more": "Each tier includes the one below. The standard defines what the site can lose, not an uptime percentage; downtime figures were removed in 2009.",
    "ex": "A Tier III site can take any UPS module out for maintenance with no IT shutdown.",
    "vs": "Not an availability guarantee; SLAs in contracts set commitments. Not the same as the TIA-942 ratings, Rated-1 to Rated-4, which come from a different standard.",
    "test": "Know the four names and the one-line difference between III and IV.",
    "see": [
      "concurrently-maintainable",
      "fault-tolerant",
      "n-plus-1"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:tier",
      "pm-prep:uptime-tier"
    ],
    "also": [
      {
        "from": "pm-prep:uptime-tier",
        "term": "Uptime Institute Tier",
        "short": "Uptime Institute's four-level rating of data center site infrastructure topology, from Tier I basic to Tier IV fault tolerant.",
        "more": "Tier I has N capacity on one path; Tier II adds N+1 components; Tier III is concurrently maintainable; Tier IV is fault tolerant. The site rating is the lowest subsystem, there are no fractional Tiers, and no availability percentage has been attached since 2009.",
        "ex": "A Tier IV UPS with a Tier II chilled water plant makes a Tier II site.",
        "test": "Correct the myths: Tier III is not fault tolerant, Tier 3.5 does not exist, and Tiers carry no uptime percentage."
      }
    ]
  },
  {
    "id": "rectifier",
    "term": "Rectifier",
    "full": "",
    "topic": "power",
    "match": [
      "rectifier",
      "rectifiers"
    ],
    "short": "The part of a UPS that turns AC from the utility into DC.",
    "more": "The DC feeds the inverter and charges the batteries. When the utility fails, the batteries take over its job.",
    "ex": "In a double-conversion UPS the power always goes through the rectifier first, and then through the inverter.",
    "vs": "An inverter does the opposite: it makes AC from DC.",
    "test": "AC is alternating current, as from the utility. DC is direct current, as from a battery.",
    "see": [
      "ups",
      "inverter",
      "static-bypass"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:rectifier"
    ]
  },
  {
    "id": "inverter",
    "term": "Inverter",
    "full": "",
    "topic": "power",
    "match": [
      "inverter",
      "inverters"
    ],
    "short": "The part of a UPS that makes clean AC for the servers from DC.",
    "more": "In a double-conversion UPS it runs all the time, so the servers see no break when the utility fails. When it fails or is overloaded, the static switch moves the load to bypass.",
    "ex": "The panel of the UPS says \"load on inverter\": this is the normal state.",
    "vs": "A rectifier turns AC into DC.",
    "test": "Its DC comes from the rectifier, or from the batteries when the utility is gone.",
    "see": [
      "ups",
      "rectifier",
      "static-bypass"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:inverter"
    ]
  },
  {
    "id": "static-bypass",
    "term": "Static bypass",
    "full": "",
    "topic": "power",
    "match": [
      "static bypass",
      "on bypass"
    ],
    "short": "A path through a UPS that feeds the load straight from the utility when the inverter can't.",
    "more": "An electronic switch moves the load there when the inverter fails or is overloaded. Then no battery stands behind the load.",
    "ex": "After an overload the panel says \"load on bypass\". The next utility failure would take this side down.",
    "vs": "A maintenance bypass goes around the whole UPS. People switch to it by a written procedure, so that the UPS can be serviced.",
    "test": "In eco mode a UPS runs on bypass on purpose, to save energy, and the inverter stays ready to take over.",
    "see": [
      "ups",
      "inverter",
      "sts"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:static-bypass"
    ]
  },
  {
    "id": "wet-stacking",
    "term": "Wet stacking",
    "full": "",
    "topic": "power",
    "match": [
      "wet stacking",
      "wet-stacking"
    ],
    "short": "Unburned fuel and carbon in the exhaust of a diesel generator that runs with too little load.",
    "more": "The engine stays too cool to burn all of its fuel. Enough load during the monthly test prevents it, and some hours of load clean the exhaust.",
    "ex": "A generator is tested every month without load. After a year it blows black smoke.",
    "vs": "It is not a lack of fuel: the fuel is there, but it does not burn.",
    "test": "A start without load shows only that the engine turns, not that it can carry the site.",
    "see": [
      "generator",
      "load-bank"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:wet-stacking"
    ]
  },
  {
    "id": "load-bank",
    "term": "Load bank",
    "full": "",
    "topic": "power",
    "match": [
      "load bank",
      "load banks"
    ],
    "short": "A machine that draws power on purpose, to test a generator or a UPS under load.",
    "more": "It turns the power into heat. With it, a generator reaches the load of its test also when the site uses little power.",
    "ex": "A test needs 30% of 2,000 kW, which is 600 kW. The hall uses 200 kW, so the load bank adds 400 kW.",
    "vs": "It is no server load: nothing useful runs on it.",
    "test": "It gives off a lot of heat, so it stands outside or where the cooling can carry that heat away.",
    "see": [
      "generator",
      "wet-stacking"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:load-bank"
    ]
  },
  {
    "id": "breaker",
    "term": "Breaker",
    "full": "Circuit breaker",
    "topic": "power",
    "local": true,
    "match": [
      "circuit breaker",
      "circuit breakers",
      "breaker",
      "breakers"
    ],
    "short": "A switch that opens by itself, and so cuts the power, when too much current flows. It can be switched on again.",
    "more": "The settings of a large breaker say at which current it opens and how long it waits: long time, short time, instantaneous and ground fault. After a trip, the cause comes first, and switching it on again comes last.",
    "ex": "A rack circuit feeds too many servers. Its breaker opens, and the servers with one cord are down.",
    "vs": "A fuse melts, and has to be replaced.",
    "test": "The breaker closest to the fault should open first, not the main breaker.",
    "see": [
      "trip-unit",
      "selective-coordination",
      "ground-fault"
    ],
    "topics": [
      "power",
      "datacenter",
      "rack"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:breaker"
    ]
  },
  {
    "id": "trip-unit",
    "term": "Trip unit",
    "full": "",
    "topic": "power",
    "match": [
      "trip unit",
      "trip units"
    ],
    "short": "The part of a breaker that measures the current and decides when the breaker opens.",
    "more": "In a large breaker it holds up to four settings, called LSIG: long time, short time, instantaneous and ground fault. Breakers at medium voltage have none, so a separate relay tells them to open.",
    "ex": "Its long time setting is 1,600 A. At 2,000 A the breaker opens after a while, and at a short circuit much sooner.",
    "vs": "A protective relay does the same work, but it is a separate device.",
    "test": "An engineer chooses the settings. Nobody raises one because the breaker keeps opening.",
    "see": [
      "breaker",
      "selective-coordination"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:trip-unit"
    ]
  },
  {
    "id": "selective-coordination",
    "term": "Selective coordination",
    "full": "",
    "topic": "power",
    "match": [
      "selective coordination",
      "coordination study",
      "coordination studies"
    ],
    "short": "Breakers and settings chosen so that only the breaker closest to a fault opens, and everything else keeps its power.",
    "more": "An engineer compares how fast each breaker opens at each current. This is the coordination study. The main breaker gets a short delay, so that a smaller one can open first.",
    "ex": "A short circuit in one panel opens the breaker of that panel. The rest of the hall keeps running.",
    "vs": "Without it, the main breaker may open first, and the whole board loses its power.",
    "test": "Say why the main breaker waits a moment.",
    "see": [
      "breaker",
      "trip-unit"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:selective-coordination"
    ]
  },
  {
    "id": "ground-fault",
    "term": "Ground fault",
    "full": "",
    "topic": "power",
    "match": [
      "ground fault",
      "ground faults",
      "ground-fault"
    ],
    "short": "Current that flows to ground, because a live part touches metal or earth where it should not.",
    "more": "The ground-fault setting of a breaker is there for the equipment. People are protected by a GFCI, a ground-fault circuit interrupter, which opens at a much smaller current.",
    "ex": "A cable with damaged insulation touches the metal frame of a cabinet.",
    "vs": "In an overload, too much current flows, but on its normal path.",
    "test": "Say which of the two protects people: the GFCI.",
    "see": [
      "breaker",
      "arc-flash"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:ground-fault"
    ]
  }
]);
