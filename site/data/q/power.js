// Quiz questions, primary topic Power chain and redundancy. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pw-01",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Put the usual power path of a large data center in order, from the utility to the server.",
    "o": [
      "Utility, medium-voltage switchgear, transformer, low-voltage switchgear, UPS, room PDU, remote power panel, rack PDU",
      "Utility, UPS, transformer, medium-voltage switchgear, room PDU, rack PDU, remote power panel",
      "Utility, transformer, room PDU, UPS, medium-voltage switchgear, rack PDU",
      "Utility, low-voltage switchgear, medium-voltage switchgear, UPS, rack PDU, room PDU"
    ],
    "a": [
      0
    ],
    "e": "Power arrives at medium voltage and is switched there, a transformer steps it down to low voltage (typically 480 V or lower in North America), and low-voltage switchgear feeds the UPS. After the UPS, room PDUs feed remote power panels, which feed branch circuits to the rack PDU in each cabinet. Voltage only goes down along the path.",
    "w": [
      "",
      "The UPS works at low voltage, so it sits after the transformer, not before it. The rack PDU is the last step, after the remote power panel.",
      "The UPS protects everything downstream of it, so the room PDU comes after the UPS. Medium-voltage switchgear comes first, at the utility voltage.",
      "Medium-voltage switchgear handles the utility voltage, so it comes before the low-voltage gear. The room PDU feeds the rack PDU, not the other way around."
    ],
    "s": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
    "from": [
      "datacenter-ops-prep:pw-01"
    ]
  },
  {
    "id": "pw-03",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A rack is fed by a 208 V three-phase circuit on a 30 A breaker. Under the 80% rule for continuous loads, about how much power can the rack draw all day?",
    "o": [
      "10.8 kVA",
      "8.6 kVA",
      "6.2 kVA",
      "5.0 kVA"
    ],
    "a": [
      1
    ],
    "e": "Three-phase kVA = volts × amps × 1.732 ÷ 1,000. The continuous limit is 80% of 30 A, which is 24 A. 208 × 24 × 1.732 ÷ 1,000 = 8.6 kVA. A capacity analyst checks every rack circuit against this kind of number, not against the full breaker rating.",
    "w": [
      "This is the full 30 A rating: 208 × 30 × 1.732 ÷ 1,000. A continuous load may use only 80% of it.",
      "",
      "This is the single-phase figure for the full 30 A (208 × 30 ÷ 1,000). The circuit is three-phase, so it carries 1.732 times more.",
      "This is the single-phase figure at 80%. The 1.732 factor for three-phase power is missing."
    ],
    "s": "https://www.se.com/ca/en/faqs/FA156194/",
    "from": [
      "datacenter-ops-prep:pw-03"
    ]
  },
  {
    "id": "pw-04",
    "t": "power",
    "topics": [
      "power",
      "rack"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "more",
      "dc-tech": "less"
    },
    "q": "Why does a capacity plan count a 30 A rack circuit as 24 A of usable load?",
    "o": [
      "The rack PDU loses 20% of its power as heat",
      "A breaker that carries a continuous load is limited to 80% of its rating unless it is listed for 100%",
      "Utilities bill only 80% of the demand",
      "Power factor is usually 0.8"
    ],
    "a": [
      1
    ],
    "e": "The NEC treats a load that runs 3 hours or more as continuous, and a standard breaker must be rated for 125% of the continuous load (NFPA 70 section 210.20(A)), which is the same as loading it to 80%. Data center IT load runs around the clock, so planners count 80% of every branch circuit. The 2026 NEC dropped the 125% from load calculations but not from breaker sizing, so name the edition.",
    "w": [
      "A rack PDU distributes power and loses very little. The 80% figure is a code limit on the breaker, not a loss.",
      "",
      "Utility billing has nothing to do with the rating of a branch circuit inside the building.",
      "Power factor converts kVA to kW. Many modern server power supplies run near 0.95 or higher, and the rule exists whatever the power factor."
    ],
    "s": "https://iaeimagazine.org/2016/may2016/100-vs-80-choosing-the-right-ocpd-solution/",
    "from": [
      "datacenter-ops-prep:pw-04",
      "technician-prep:rk-07"
    ]
  },
  {
    "id": "pw-05",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A critical load of 1,500 kW is fed by four 500 kW UPS modules on one shared output bus. Which design is this?",
    "o": [
      "N",
      "N+1",
      "2N",
      "2(N+1)"
    ],
    "a": [
      1
    ],
    "e": "N is the capacity the load needs: three 500 kW modules. The fourth module is spare, so the system is N+1 parallel redundant. One module can fail or be serviced and the other three still carry the load.",
    "w": [
      "N would be exactly three modules, with nothing spare.",
      "",
      "2N needs two complete, separate systems that can each carry the whole load: six modules on two buses, not four on one.",
      "2(N+1), often written 2N+1, needs two separate systems that each have a spare: eight modules on two buses here, not four on one."
    ],
    "s": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
    "from": [
      "datacenter-ops-prep:pw-05"
    ]
  },
  {
    "id": "pw-06",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "In a 2N design with an A side and a B side, why is each side kept at or below 50% of its capacity in normal operation?",
    "o": [
      "To extend the life of the batteries",
      "So that either side can carry the whole load if the other side fails",
      "Because the utility limits each feed to 50%",
      "Because servers draw from both cords at once and so double their load"
    ],
    "a": [
      1
    ],
    "e": "Dual-corded servers split their load across both sides. If side B fails, side A suddenly carries everything. That only works if A was at 50% or less before the failure. Load above 50% per side breaks the redundancy, even though nothing has failed yet.",
    "w": [
      "Battery life depends on temperature and cycling. It is not the reason for the 50% limit.",
      "",
      "The limit comes from the design, not from the utility.",
      "A dual-corded server splits its load between the cords. It does not double it."
    ],
    "s": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
    "from": [
      "datacenter-ops-prep:pw-06"
    ]
  },
  {
    "id": "pw-07",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A 240 kW load is fed by three 120 kW UPS modules in a parallel redundant (N+1) system. How loaded is each module in normal operation?",
    "o": [
      "33%",
      "50%",
      "About 67%",
      "100%"
    ],
    "a": [
      2
    ],
    "e": "Three modules share 240 kW, so each carries 80 kW of its 120 kW: about 67%. If one module fails, the other two each carry 120 kW, which is 100% of their rating. Spreading N+1 over more, smaller modules raises normal loading: four 80 kW modules would each run at 75%.",
    "w": [
      "33% is one module's share of the modules, not its load.",
      "50% is the loading of each module in a 2 × 240 kW design.",
      "",
      "100% is what each of the two remaining modules carries after one fails."
    ],
    "s": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
    "from": [
      "datacenter-ops-prep:pw-07"
    ]
  },
  {
    "id": "pw-08",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "What does Uptime Institute require of a Tier III data center that Tier II does not?",
    "o": [
      "A generator",
      "Redundant capacity components such as an extra UPS module",
      "A redundant distribution path, so that any component can be taken out for maintenance without shutting down IT",
      "Automatic response to any single failure with no effect on IT"
    ],
    "a": [
      2
    ],
    "e": "Tier III is \"Concurrently Maintainable\": it adds a second delivery path for power and cooling to Tier II's redundant components, so every component and path can be shut down for planned work while IT keeps running.",
    "w": [
      "Tier I already requires on-site power production, usually an engine generator.",
      "Redundant capacity components are the Tier II requirement.",
      "",
      "Surviving any single unplanned failure without IT impact is Fault Tolerance, the Tier IV requirement."
    ],
    "s": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/",
    "from": [
      "datacenter-ops-prep:pw-08"
    ]
  },
  {
    "id": "pw-09",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A salesperson says a site is \"Tier IV, so it guarantees 99.995% uptime.\" What is wrong with that statement?",
    "o": [
      "Nothing. Each tier is defined by an uptime percentage",
      "Uptime Institute defines tiers by the topology of the infrastructure, and removed expected downtime figures from the Tier Standard in 2009",
      "Tier IV is the lowest tier",
      "Only Tier III sites are certified"
    ],
    "a": [
      1
    ],
    "e": "The Tier Standard is outcome-based: it says what the infrastructure must survive (planned maintenance for Tier III, a single fault for Tier IV), not an availability figure. Percentages such as 99.995% still circulate in secondary sources, but they are not in the standard and are not a guarantee. An SLA in the contract is what sets a commitment.",
    "w": [
      "This is the common mistake the question is testing. The percentages come from secondary sources, not from the current standard.",
      "",
      "Tier IV is the highest tier, Fault Tolerance.",
      "Uptime Institute certifies all four tiers, for design documents, the constructed facility, and operational sustainability."
    ],
    "s": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/",
    "from": [
      "datacenter-ops-prep:pw-09"
    ]
  },
  {
    "id": "pw-11",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Which equipment usually stays in service longest, so that a capacity plan must assume it outlives several generations of servers?",
    "o": [
      "Servers",
      "Rack PDUs",
      "Generators, switchgear, and transformers",
      "Computer room PDUs"
    ],
    "a": [
      2
    ],
    "e": "ASHRAE TC 9.9 gives typical lifetimes of 20 years or more for generators, switchgear, transformers, and panelboards; 15 to 20 years for a large central UPS; 8 to 20 years for room PDUs and RPPs; 8 to 12 years for rack PDUs; and 3 to 8 years for servers. A power system bought today will feed hardware that does not exist yet, often at a higher density.",
    "w": [
      "Servers are the shortest-lived item, at about 3 to 8 years.",
      "Rack PDUs last about 8 to 12 years.",
      "",
      "Room PDUs last about 8 to 20 years, less than the switchgear upstream."
    ],
    "s": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
    "from": [
      "datacenter-ops-prep:pw-11"
    ]
  },
  {
    "id": "pw-12",
    "t": "power",
    "topics": [
      "power",
      "rack"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "more",
      "dc-tech": "more"
    },
    "q": "A 2N site can only deliver its redundancy if what is true of the IT equipment?",
    "o": [
      "It runs at 50% CPU utilization",
      "It is dual-corded, with one cord on the A side and one on the B side",
      "It uses DC power",
      "It has a power factor of 1.0"
    ],
    "a": [
      1
    ],
    "e": "Two full power systems help only if the server can draw from both. A dual-corded server with one cord on each side keeps running when either side fails. A single-corded device needs a transfer switch to get similar protection. Uptime Institute asks for a point-of-use switch at the rack, and warns that a static transfer switch feeding single-corded loads will likely fail its Tier III and Tier IV criteria.",
    "w": [
      "CPU utilization changes how much power a server draws, not whether it is protected by both sides.",
      "",
      "AC or DC does not decide redundancy; the number of independent feeds does.",
      "Power factor affects the kVA a load needs, not whether it survives the loss of a side."
    ],
    "s": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
    "from": [
      "datacenter-ops-prep:pw-12",
      "technician-prep:rk-16"
    ]
  },
  {
    "id": "pw-13",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Which design uses three or more UPS modules, each with its own input and output feeders, and connects the load through several PDUs so that the load is spread across modules instead of duplicated?",
    "o": [
      "Capacity (N)",
      "Isolated redundant",
      "Distributed redundant",
      "System plus system (2N)"
    ],
    "a": [
      2
    ],
    "e": "Distributed redundant, also called tri-redundant, gives each module its own output bus and spreads the load so that the loss of any one module is picked up by the others. It reaches concurrent maintainability with less equipment than 2N, but its load balancing must be managed carefully.",
    "w": [
      "A capacity (N) system has no redundant module at all.",
      "An isolated redundant design has a main module and a separate reserve module that catches the load when the main one fails, not three or more modules sharing load.",
      "",
      "2N duplicates the whole system, with two complete sides."
    ],
    "s": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
    "from": [
      "datacenter-ops-prep:pw-13"
    ]
  },
  {
    "id": "pw-14",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity",
      "dc-tech"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "The utility fails at a site with double-conversion UPS. What carries the critical load in the first seconds?",
    "o": [
      "The UPS inverter, fed by its batteries",
      "The generators, which start up at the same time",
      "The ATS, which holds the load briefly",
      "The PDU, which stores some energy"
    ],
    "a": [
      0
    ],
    "e": "In a double-conversion UPS the inverter is always on, so when the input fails the batteries or flywheel feed it with no transfer. The generators take several seconds to start and stabilize before the ATS moves the load to them. Batteries usually last minutes, not hours. A longer outage depends on the generator and its fuel.",
    "w": [
      "",
      "Generators need time to start and reach a stable speed; the UPS covers that gap.",
      "An ATS switches between sources; it stores no energy.",
      "A PDU steps voltage down and distributes it; it stores no energy."
    ],
    "s": "https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf",
    "from": [
      "supply-gaps-2026-12-23:pw-14",
      "datacenter-ops-prep:pw-10"
    ]
  },
  {
    "id": "pw-15",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "An ATS set for open transition moves the load from the utility to the generator. What happens at the switch?",
    "o": [
      "It overlaps both sources for under 100 ms",
      "It breaks before it makes: a short break",
      "It never disconnects the utility at all",
      "It moves the load in about 4 to 8 ms"
    ],
    "a": [
      1
    ],
    "e": "Open transition is break-before-make, so the load fed by the switch loses power briefly; the UPS rides through it. Closed transition is make-before-break, with the whole sequence under 100 ms.",
    "w": [
      "That is closed transition, make-before-break.",
      "",
      "Every transfer disconnects one source; the modes differ in whether the two overlap.",
      "About 4 to 8 ms is the transfer time of a static transfer switch between two UPS feeds."
    ],
    "s": "https://se.com/us/en/faqs/FAQ000219583",
    "from": [
      "supply-gaps-2026-12-23:pw-15"
    ]
  },
  {
    "id": "pw-16",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "What does a static transfer switch do when its primary UPS feed fails?",
    "o": [
      "It starts the generators",
      "It moves the load to its second feed in 4 to 8 ms",
      "It shuts the load down safely",
      "It splits the load evenly across both of its feeds"
    ],
    "a": [
      1
    ],
    "e": "An STS has two inputs and one output. When its primary feed fails, it transfers the load to the secondary feed in about 4 to 8 ms, keeping it on protected power. It is common in distributed redundant designs.",
    "w": [
      "Generator start comes from the generator controls, not the STS.",
      "",
      "Its purpose is to keep the load running, not to shut it down.",
      "It feeds the load from one input at a time."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_SADE-5TPL8X_EN",
    "from": [
      "supply-gaps-2026-12-23:pw-16"
    ]
  },
  {
    "id": "pw-17",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "A UPS moved its load to bypass because of an overload. What stands behind these servers now?",
    "o": [
      "Nothing in this UPS. They run on plain utility power",
      "The batteries, for some minutes",
      "The generator, which is running already",
      "The inverter, at half of its capacity"
    ],
    "a": [
      0
    ],
    "e": "On static bypass an electronic switch feeds the load straight from the utility. The servers still run, but the next power failure takes this side down. So report it at once, and find the alarm that caused it. Eco mode is another case: there the UPS is on bypass on purpose, and the inverter stays ready to take over.",
    "w": [
      "",
      "The batteries feed the inverter, and on bypass the inverter is out of the path.",
      "The generator starts when the utility fails. A UPS on bypass does not start it.",
      "The load left the inverter: it failed or is overloaded."
    ],
    "s": "https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf",
    "from": [
      "dc-ops-2026-12-24:pw-17"
    ]
  },
  {
    "id": "pw-18",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "Which part of a UPS turns the AC of the utility into DC?",
    "o": [
      "The rectifier",
      "The inverter",
      "The static switch",
      "The battery"
    ],
    "a": [
      0
    ],
    "e": "The rectifier makes DC. The DC charges the batteries and feeds the inverter, which makes clean AC for the servers.",
    "w": [
      "",
      "The inverter does the opposite: it makes AC from DC.",
      "It moves the load between the inverter and bypass. It converts nothing.",
      "A battery stores DC. It converts nothing."
    ],
    "s": "https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf",
    "from": [
      "dc-ops-2026-12-24:pw-18"
    ]
  },
  {
    "id": "pw-19",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "less",
      "dc-capacity": "less"
    },
    "q": "A standby generator has 4 poles. How fast must it turn to make 60 hertz?",
    "o": [
      "1,800 turns a minute",
      "3,600 turns a minute",
      "1,500 turns a minute",
      "900 turns a minute"
    ],
    "a": [
      0
    ],
    "e": "Frequency = turns per minute × poles ÷ 120. So the speed is 60 × 120 ÷ 4 = 1,800 turns a minute.",
    "w": [
      "",
      "That fits a generator with 2 poles.",
      "With 4 poles this makes 50 hertz.",
      "That fits a generator with 8 poles."
    ],
    "s": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf",
    "from": [
      "dc-ops-2026-12-24:pw-19"
    ]
  },
  {
    "id": "pw-20",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "A standby generator does not start in its monthly test. What is the most frequent cause?",
    "o": [
      "The starting battery",
      "An empty fuel tank",
      "Too little coolant",
      "A fault in the voltage regulator"
    ],
    "a": [
      0
    ],
    "e": "Most often it is the starting battery: old plates, loose or dirty connections, or a charger that stayed off after service. That is why the charger is read on every round.",
    "w": [
      "",
      "It happens, also because gauges can stick, but the battery is the most frequent cause.",
      "Low coolant can stop a start, but the battery is the most frequent cause.",
      "The regulator holds the voltage once the generator turns. It does not start the engine."
    ],
    "s": "https://www.ecmweb.com/maintenance-repair-operations/article/20888304/top-nine-reasons-generators-fail-to-start",
    "from": [
      "dc-ops-2026-12-24:pw-20"
    ]
  },
  {
    "id": "pw-21",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "A diesel generator is started every month, but always without load. Later it blows black smoke. What is the reason?",
    "o": [
      "Unburned fuel and carbon have collected in the exhaust",
      "The fuel tank is almost empty",
      "The voltage regulator is set too high",
      "The starting battery is overcharged"
    ],
    "a": [
      0
    ],
    "e": "Without load, the engine stays too cool to burn all of its fuel. This is called wet stacking. A few hours with enough load clean the exhaust, often with a load bank.",
    "w": [
      "",
      "An empty tank stops the engine. It does not make the smoke black.",
      "The regulator holds the voltage. It has nothing to do with the smoke.",
      "The battery only turns the engine at the start."
    ],
    "s": "https://www.ecmweb.com/maintenance-repair-operations/article/20888304/top-nine-reasons-generators-fail-to-start",
    "from": [
      "dc-ops-2026-12-24:pw-21"
    ]
  },
  {
    "id": "pw-22",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "less",
      "dc-capacity": "less"
    },
    "q": "Two generators of the same size feed the same bus. One of them carries more kW than the other. Which controls do you compare first?",
    "o": [
      "The governors, which set the fuel",
      "The voltage regulators",
      "The transfer switches",
      "The battery chargers"
    ],
    "a": [
      0
    ],
    "e": "More kW means that the engine gets more fuel, and the governor sets the fuel. Uneven kVAR comes from the voltage regulators, which set the current in the field of the rotor.",
    "w": [
      "",
      "They decide how the kVAR is shared, not the kW.",
      "They choose between utility and generator. They do not share the load.",
      "They keep the starting batteries full. They have no part in the load."
    ],
    "s": "https://weh.maritime.edu/EN-3111/references/Cummins_load_sharing-0056549.pdf",
    "from": [
      "dc-ops-2026-12-24:pw-22"
    ]
  },
  {
    "id": "pw-23",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "The cable to a panel, called a feeder, carries a little more current than its breaker is set for. After some minutes the breaker opens. Which setting opened it?",
    "o": [
      "Long time (L)",
      "Short time (S)",
      "Instantaneous (I)",
      "Ground fault (G)"
    ],
    "a": [
      0
    ],
    "e": "Long time is for an overload. The closer the current is to the setting, the longer the breaker waits, so it opens after minutes and not at once.",
    "w": [
      "",
      "It is for a short circuit, and it waits only a moment.",
      "It opens at once, and only at a very large current.",
      "It reacts to current that flows to ground, not to a load that is too large."
    ],
    "s": "https://www.productinfo.schneider-electric.com/0613ct0001mp/0613ct0001-masterpact-nt-and-nw-catalog/English/0613CT0001%20MasterPact%20NT-NW%20Universal%20Power%20Circuit%20Breaker%20Catalog%20%28boolkmap%29_0000457284.xml/$/MicroLogicTripUnitFunctions-F30411F1",
    "from": [
      "dc-ops-2026-12-24:pw-23"
    ]
  },
  {
    "id": "pw-24",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "There is a short circuit in a small panel. Why does the main breaker not open at once?",
    "o": [
      "So that the breaker closest to the fault can open first",
      "So that the generator has enough time to start and take over",
      "So that the UPS can charge its batteries",
      "So that somebody can acknowledge the alarm"
    ],
    "a": [
      0
    ],
    "e": "Then only the small panel loses its power, and the rest of the building keeps running. This is called selective coordination.",
    "w": [
      "",
      "A generator starts when the utility fails. A fault in one panel does not start it.",
      "The delay is a part of a second, far too short to charge anything.",
      "The delay is a part of a second. Nobody could react in that time."
    ],
    "s": "https://ewh.ieee.org/r6/san_francisco/ias/archive/pdf/archived_presentations/Standards_and_Ratings_for_MCCBs__ICCBs__and_PCBs.pdf",
    "from": [
      "dc-ops-2026-12-24:pw-24"
    ]
  },
  {
    "id": "pw-25",
    "t": "power",
    "topics": [
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "A breaker opened because of a short circuit. What has to happen before anybody switches it on again?",
    "o": [
      "The circuit and its equipment are found to be safe",
      "The breaker has to cool down for ten minutes",
      "The setting has to go up a little",
      "Somebody has to acknowledge the alarm"
    ],
    "a": [
      0
    ],
    "e": "The safety rules of the United States forbid switching it on before that. After a short circuit, a qualified person tests both first.",
    "w": [
      "",
      "Time alone repairs nothing. The fault is still there.",
      "A higher setting takes protection away. Only an engineer changes it.",
      "That only tells the others that somebody has the alarm. It changes nothing in the circuit."
    ],
    "s": "https://www.ecfr.gov/current/title-29/section-1910.334",
    "from": [
      "dc-ops-2026-12-24:pw-25"
    ]
  }
]);
