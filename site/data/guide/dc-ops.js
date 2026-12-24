// Questions for data center operations and critical facilities jobs: UPS, generator, chilled water plant and fire systems.
// Written 2026-12-24 from the checked points G2, G3, G4 and G6 of research/66-check-datacenter-supply.md; the research note
// research/74-data-center-operations-plan.md says what was added, and which reports name each question. The refrigeration cycle, the
// heat exchangers, the cooling designs and Bernoulli stood in dcc-cooling before (data/guide/dc-capacity.js).
// Every section is data blocks, named by each block's part: short, points, followups, trap, then deep.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "dco-ups",
    "title": "UPS: how it works, bypass and batteries",
    "roles": ["dc-tech", "dc-capacity"],
    "topics": ["power", "datacenter"],
    "imp": { "dc-tech": "more", "dc-capacity": "less" },
    "order": 80,
    "from": "research/66-check-datacenter-supply.md#G2",
    "sub": "Which part turns AC into DC, what the servers run on in each mode, and why a UPS on bypass is urgent.",
    "when": "About 12 minutes",
    "check": [
      { "q": "What feeds the inverter in the first second after the utility fails?", "a": "The batteries. They are on the DC side all the time, so nothing has to switch." },
      { "q": "The inverter failed, and the panel says \"load on bypass\". What protects the servers now?", "a": "Nothing in this UPS. They run on plain utility power." },
      { "q": "Why can a UPS that is switched off still be deadly?", "a": "The batteries stay live, the capacitors hold energy, and the bypass and the output stay live until their own breakers are open." }
    ],
    "sources": [
      { "title": "Vertiv: Liebert NXL, operation and maintenance manual, sections 1.1 and 1.2", "url": "https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf", "why": "The parts, the modes, and the dangers after shutdown." },
      { "title": "Schneider Electric, White Paper 1: The different types of UPS systems", "url": "https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf", "why": "Standby, line-interactive and double conversion." },
      { "title": "FM: UPS battery safety, April 2026", "url": "https://www.fm.com/-/media/project/publicwebsites/fm/files/resources/research-technical-reports/ups-battery-safety_fire-and-explosion-hazard-assessment-and-mitigation.pdf", "why": "Lithium-ion batteries in data centers and thermal runaway." },
      { "title": "Mark Dixon at Battcon 2010: When thermal runaway strikes", "url": "https://www.vertiv.com/48dfba/globalassets/documents/battcon-static-assets/2010/when-thermal-runaway-strikes-what-should-you-do.pdf", "why": "Sealed lead-acid batteries of a data center that heated themselves up." },
      { "title": "29 CFR 1910.305, storage batteries", "url": "https://www.ecfr.gov/current/title-29/section-1910.305", "why": "Ventilation, because the gas can explode." },
      { "title": "29 CFR 1910.151, first aid", "url": "https://www.ecfr.gov/current/title-29/section-1910.151", "why": "A place to wash eyes and skin where people handle acid." },
      { "title": "29 CFR 1910.333, work practices on electrical parts", "url": "https://www.ecfr.gov/current/title-29/section-1910.333", "why": "Every source is switched off and locked, and capacitors are discharged, before anyone works inside." }
    ],
    "blocks": [
      {
        "part": "short", "h": "Short answer", "tier": "more",
        "ask": "How does a UPS work, and what does it mean when it is on bypass?",
        "p": "A rectifier turns the utility's AC into DC. The DC charges the batteries and feeds the inverter, which makes clean AC for the servers. When the utility fails, the batteries feed the inverter, so the servers see no break. If the inverter fails or is overloaded, a static switch moves the load to bypass. The servers then run on plain utility power with no battery behind them, so I treat \"on bypass\" as urgent."
      },
      {
        "part": "points", "h": "Key points", "tier": "more",
        "ul": [
          "In a double-conversion UPS the power always takes this path: utility, rectifier (AC to DC), inverter (DC to AC), servers.",
          "The batteries are on the DC side. When the utility fails, nothing has to switch, so there is no break.",
          "Static bypass is an electronic switch. It moves the load to the utility when the inverter fails or is overloaded.",
          "Maintenance bypass is a path around the whole UPS. A trained person switches to it by a written procedure, so that the UPS can be serviced.",
          "On bypass after a fault, or for service, no battery stands behind the load: the next power failure takes that side down. In eco mode the inverter stays ready to take over."
        ]
      },
      {
        "part": "followups", "h": "Follow-up questions", "tier": "more",
        "ul": [
          "**Which part turns AC into DC?** The rectifier. The inverter does the opposite: it makes AC from the DC of the rectifier or of the batteries.",
          "**A part of the hall has no power. Troubleshoot it, starting at the UPS.** I read its panel first: is it on inverter, on battery or on bypass, and which alarm came first? If its output is good, I follow the path down: output breaker, PDU, rack. If its output is gone, I look up the path: input breaker, transfer switch, generator, utility. I tell my lead at once, and I switch nothing without the procedure.",
          "**How do the UPS, the transfer switch and the generator work together?** The UPS carries the load at once. The transfer switch sees that the utility is gone and starts the generator. When the generator is ready, the switch moves the building to it, and the UPS charges its batteries again.",
          "**Which batteries does a UPS have, and what can go wrong?** Lead-acid, and more and more often lithium-ion. Lead-acid can give off hydrogen, which can explode, so the room needs ventilation. Both kinds can go into thermal runaway: a cell makes heat faster than it can lose it. A lithium-ion cell then gives off gas that burns, and can set off the next one. With smoke, heat, swelling or a strange smell, I leave, warn others and start the emergency procedure.",
          "**Can a UPS be on bypass on purpose?** Yes, in two cases. For service it is on maintenance bypass. In eco mode it runs the load on bypass to save energy, and the inverter is ready to take over.",
          "**Which other types of UPS are there?** Standby, for a single desktop computer: the load runs on the utility and switches to the battery. Line-interactive, for a few servers: it also corrects the voltage. Double conversion is the usual type for large loads."
        ]
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**\"It is on bypass, but the servers still run, so it can wait.\"** This side runs on plain utility power, and the next failure takes it down. Report it at once, and find the alarm that made the UPS leave its inverter."
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**Opening the cabinet to have a look.** Switched off is not safe. The batteries stay live, the capacitors hold energy, and the bypass and the output stay live until their own breakers are open. Only trained people open it, by a procedure, and never alone."
      },
      {
        "part": "deep", "h": "The four modes on the panel", "tier": "more",
        "table": {
          "head": ["Mode", "What feeds the servers", "What you do"],
          "rows": [
            ["Normal", "The utility, through the rectifier and the inverter", "On your round, read the load, the state of the batteries and the alarms"],
            ["On battery", "The batteries, through the inverter", "Check that the generators start. Tell the lead. Watch how many minutes are left"],
            ["On static bypass", "The utility, directly", "Report it at once. Find the alarm that caused it. Stop other work on this power path"],
            ["On maintenance bypass", "The utility, around the UPS", "Planned work only, by the written procedure"]
          ]
        }
      },
      {
        "part": "deep", "h": "What each part does, and what happens without it", "tier": "more",
        "table": {
          "head": ["Part", "What it does", "When it stops"],
          "rows": [
            ["Rectifier", "Turns AC into DC, feeds the inverter, charges the batteries", "The batteries take over, for minutes"],
            ["Batteries", "Keep the inverter running when the utility is gone", "You see nothing until the utility fails. That is why a battery alarm matters"],
            ["Inverter", "Makes clean AC from DC, all the time", "The static switch moves the load to bypass"],
            ["Static switch", "Moves the load from the inverter to bypass. On one Vertiv model there is no break when both are in step, and less than 10 milliseconds when they are not", "On the same model the load still moves to bypass, but with a break of 40 to 120 milliseconds"]
          ]
        }
      },
      {
        "part": "deep", "h": "Safety around a UPS", "tier": "more",
        "ul": [
          "Don't change its mode without training and the procedure. One wrong step drops the load.",
          "Before anyone works inside, every source is switched off and locked: input, bypass, output and batteries. The capacitors have to be discharged. A qualified person checks for AC and for DC with a meter. The battery cells themselves always stay live.",
          "Nobody works on it alone. A second person stands by to call for help.",
          "Where people handle battery acid, there has to be a place to wash eyes and skin at once."
        ]
      }
    ]
  },
  {
    "id": "dco-gen",
    "title": "Standby generator: how it makes power, how it is tested, why it does not start",
    "roles": ["dc-tech", "dc-capacity"],
    "topics": ["power", "datacenter"],
    "imp": { "dc-tech": "more", "dc-capacity": "less" },
    "order": 81,
    "from": "research/66-check-datacenter-supply.md#G3",
    "sub": "From the turning field to 60 hertz, the monthly test, the first checks when it does not start, and two generators that share a load.",
    "when": "About 14 minutes",
    "check": [
      { "q": "A generator has 6 poles and turns 1,200 times a minute. Which frequency does it make?", "a": "1,200 × 6 ÷ 120 = 60 hertz." },
      { "q": "Why does the monthly test need at least 30% load?", "a": "So that the engine gets hot enough to burn its fuel. With too little load, unburned fuel collects in the exhaust." },
      { "q": "What carries the servers while the generator starts?", "a": "The UPS, from its batteries." }
    ],
    "sources": [
      { "title": "US Department of Energy, handbook 1011, volume 3, module 10: AC generators", "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf", "why": "Rotor, stator, the formula for the frequency, and what must match before two generators are connected." },
      { "title": "NFPA 110, committee text on the monthly test (2019)", "url": "https://docinfofiles.nfpa.org/files/AboutTheCodes/110/110_A2021_EPS_AAA_FD_FRStatements.pdf", "why": "30 minutes each month, 30% of the rating, and wet stacking." },
      { "title": "EC&M: Top nine reasons generators fail to start", "url": "https://www.ecmweb.com/maintenance-repair-operations/article/20888304/top-nine-reasons-generators-fail-to-start", "why": "The causes, and the warning about moving a transfer switch by hand." },
      { "title": "Cummins: Paralleling dissimilar generators, part 3, load sharing", "url": "https://weh.maritime.edu/EN-3111/references/Cummins_load_sharing-0056549.pdf", "why": "Fuel shares the kW, excitation shares the kVAR." },
      { "title": "Schneider Electric: Generator synchronization (2021), page 7", "url": "https://download.schneider-electric.com/doc/ASC-WEBINAR-9-2-2021/ASC-WEBINAR-9-2-2021.pdf", "why": "What must match before two sources are connected, also the direction of rotation." },
      { "title": "40 CFR 60.4211, emergency engines", "url": "https://www.ecfr.gov/current/title-40/section-60.4211", "why": "100 hours a year for tests and maintenance." },
      { "title": "29 CFR 1910.147, lockout/tagout", "url": "https://www.ecfr.gov/current/title-29/section-1910.147", "why": "Machines that can start by themselves are locked out first." },
      { "title": "Virginia Department of Environmental Quality: data centers, August 19, 2026", "url": "https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No4_DEQ_Data%20Center%20Presentation.pdf", "why": "500 hours a year, and no tests by day in the ozone season." }
    ],
    "blocks": [
      {
        "part": "short", "h": "Short answer", "tier": "more",
        "ask": "How does a diesel generator make electricity, and how do you know that it will start?",
        "p": "The diesel engine turns the rotor, which carries a magnetic field. The field moves past the coils of the stator, the part that stands still, and makes a voltage in them. Speed and number of poles set the frequency: 4 poles at 1,800 turns a minute give 60 hertz. I know that it will start because we test it every month with enough load, and check the starting battery, the fuel, and that it stands on automatic."
      },
      {
        "part": "points", "h": "Key points", "tier": "more",
        "ul": [
          "The rotor turns with its magnetic field, and the stator stands still. The moving field makes the voltage in the coils of the stator.",
          "Frequency = turns per minute × poles ÷ 120. So 1,800 × 4 ÷ 120 = 60 hertz.",
          "When the utility fails, the transfer switch, which chooses between utility and generator, calls for a start. The UPS carries the load until the generator is ready, and then the switch moves the building to it.",
          "NFPA 110, the US standard for emergency generators, asks for a test at least once a month: 30 minutes, at 30% of the rated load or with the exhaust as hot as the maker recommends.",
          "A bad starting battery is the most frequent reason why a generator does not start."
        ]
      },
      {
        "part": "followups", "h": "Follow-up questions", "tier": "more",
        "ul": [
          "**The generator does not start. What do you check?** I tell the lead at once, because the UPS lasts only minutes. Then I check the starting battery and its charger. Next the panel: is it on automatic, is an emergency stop pressed, is a breaker open, is an old alarm not reset? Then the fuel: enough in the tank, and no air in the line. I reset an alarm only when its cause is known.",
          "**The utility fails, and the transfer switch does not switch. What do you do?** I tell the lead at once, because the UPS lasts only minutes. I check that the generator runs with the right voltage. Then I read the switch: its position, and which sources it sees. I don't move it by hand, because a mistake there can kill. A qualified person does that by the site's procedure, or we move the load to the other side.",
          "**Two generators run in parallel, and one carries more load. What do you check first?** Their size, because they share the load in percent of their rating. If one has the higher percentage, I ask which kind of load it is. More kW means that its engine gets more fuel, so I compare the speed controls, called governors, and their load sharing. More kVAR means that its field is stronger, so I compare the voltage regulators. I report the readings, and a generator technician changes the settings.",
          "**What must match before you connect two generators?** The voltage, the frequency, the phase, and the phase rotation, which is the order in which the three phases follow each other. If one of them is off, high currents flow between the machines and can damage them.",
          "**What is wet stacking?** With too little load, a diesel stays too cool, and unburned fuel and carbon collect in the exhaust. You see black smoke. A few hours with enough load clean it, often with a load bank, a machine that does nothing but use power."
        ]
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**Working on a generator that stands on automatic.** It can start at any moment, with nobody near the switch. It has to be locked out first."
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**\"We start it every month, so it is fine.\"** A start without load shows only that the engine turns. The load shows if it can carry the site, and it keeps the exhaust clean."
      },
      {
        "part": "deep", "h": "Why it does not start: the usual causes", "tier": "more",
        "table": {
          "head": ["What you find", "Why", "What helps"],
          "rows": [
            ["The starting battery is weak", "The most frequent cause: old plates, loose or dirty connections, or a charger that stayed off after service", "Read the charger on every round. Replace batteries on a schedule"],
            ["It is not on automatic", "Somebody left the switch on off after service, or an emergency stop is pressed", "Check the panel after every service, also when somebody else did it"],
            ["A breaker or an alarm is not reset", "Some generators open their breaker when they shut down in a fault", "Find the cause first, then reset"],
            ["No fuel, or air in the line", "Gauges can stick, and new engines are sensitive to air", "Run it regularly. Don't trust the gauge alone"],
            ["The coolant is low, or the engine is cold", "A leak, often at the hoses of the block heater, which keeps the engine warm", "Look for puddles, and check that the engine is warm"]
          ]
        }
      },
      {
        "part": "deep", "h": "What holds the frequency and the voltage", "tier": "more",
        "p": "Two controls work all the time. The governor holds the speed through the fuel, and so the frequency. The voltage regulator holds the voltage through the current in the rotor's field, called excitation. When two generators feed the same bus, their voltage and frequency are forced to be the same, so you can't see the problem there. You see it in the load: uneven kW comes from the fuel side, and uneven kVAR from the voltage side. kW is the power that does work, and kVAR is the part that motors and transformers need for their magnetic fields."
      },
      {
        "part": "deep", "h": "When you may test: Virginia as an example", "tier": "less",
        "p": "Tests burn diesel, so air rules limit them. The national rule allows an emergency generator 100 hours a year for tests and maintenance, and sets no limit for a real emergency. Virginia also counts all hours together, at most 500 a year. It allows no scheduled test between 7 a.m. and 5 p.m. from May 1 to September 30, the ozone season. So in summer the tests run in the evening or at night. Other states have other rules."
      },
      {
        "part": "deep", "h": "The whole chain in a power failure", "tier": "less",
        "p": "What the UPS, the transfer switch, the generator and the cooling do in the first minute stands in the answer to <a href=\"guide.html#dcc-power\">Walk me through how power gets from the utility to a server</a>."
      }
    ]
  },
  {
    "id": "dco-chill",
    "title": "The refrigeration cycle and the chilled water plant",
    "roles": ["dc-tech", "dc-capacity"],
    "topics": ["cooling", "datacenter"],
    "imp": { "dc-tech": "more", "dc-capacity": "less" },
    "order": 82,
    "from": "research/66-check-datacenter-supply.md#G4",
    "sub": "The four steps of the cycle, the three loops from the hall to the cooling tower, wet bulb, hot spots and a chiller that stops.",
    "when": "About 16 minutes",
    "check": [
      { "q": "Name the four steps of the refrigeration cycle.", "a": "Compressor, condenser, expansion valve, evaporator." },
      { "q": "The wet bulb outside is 75 °F. Can a cooling tower make water of 70 °F?", "a": "No. Evaporation can't get below 75 °F, and a real tower stays some degrees above it." },
      { "q": "What does the heat exchanger in a water-side economizer do?", "a": "It passes heat from the chilled water loop to the cooling tower loop and keeps the two loops apart." }
    ],
    "sources": [
      { "title": "US Department of Energy: Cooling water efficiency opportunities for federal data centers", "url": "https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers", "why": "The three loops of a data center, evaporation and blowdown." },
      { "title": "EPA WaterSense at Work, section 6.4: Chilled water systems", "url": "https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.4_Chilled_Water_Systems.pdf", "why": "The plant step by step, with typical temperatures." },
      { "title": "Penn State EGEE 102: How air conditioners work", "url": "https://courses.ems.psu.edu/egee102/node/2426", "why": "The refrigeration cycle." },
      { "title": "US Department of Energy: Cooling tower management", "url": "https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management", "why": "Blowdown, scale, corrosion and water treatment." },
      { "title": "US Department of Energy, Better Buildings: tip sheet on cooling towers", "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/resources_BP/Tipsheet%201%20-%20Replace%20Once%20Through%20Cooling.pdf", "why": "Wet bulb as the limit of a tower." },
      { "title": "National Weather Service: Dry bulb, wet bulb and dew point", "url": "https://www.weather.gov/source/zhu/ZHU_Training_Page/definitions/dry_wet_bulb_definition/dry_wet_bulb.html", "why": "The definitions and the psychrometric chart." },
      { "title": "ACHR News: The cause of higher-than-normal discharge pressure", "url": "https://www.achrnews.com/articles/142802-determining-the-cause-of-higher-than-normal-discharge-pressure", "why": "What makes the pressure in a condenser too high." },
      { "title": "US Department of Energy: Best practices guide for energy-efficient data center design (2024)", "url": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf", "why": "The cooling designs side by side." },
      { "title": "Trane: CenTraVac chillers (2020)", "url": "https://elibrary.tranetechnologies.com/public/trane-history-b/Literature/Sales/CTV-SLB022-EN_05152020.pdf", "why": "A chiller that runs in a vacuum, so that air leaks in." },
      { "title": "MedlinePlus: Legionnaires' disease", "url": "https://medlineplus.gov/legionnairesdisease.html", "why": "The health risk of Legionella in water mist." },
      { "title": "40 CFR 82.152, who counts as a technician", "url": "https://www.ecfr.gov/current/title-40/section-82.152", "why": "Attaching a gauge already counts as work on the circuit." },
      { "title": "40 CFR 82.161, technician certification", "url": "https://www.ecfr.gov/current/title-40/section-82.161", "why": "Who may work on a refrigerant circuit." },
      { "title": "NASA Glenn: Bernoulli's equation", "url": "https://www.grc.nasa.gov/www/k-12/airplane/bern.html", "why": "Fast air has low static pressure." }
    ],
    "blocks": [
      {
        "part": "short", "h": "Short answer", "tier": "more",
        "ask": "Explain the refrigeration cycle, and how it cools a data center.",
        "p": "A compressor squeezes the refrigerant gas, so it gets hot. In the condenser it gives off its heat and turns into a liquid. An expansion valve drops the pressure, so it gets cold. In the evaporator it takes up heat and boils back into a gas. A water-cooled chiller does this between two water loops: chilled water brings the heat from the data hall, and condenser water carries it to the cooling tower, where evaporation takes it out. An air-cooled chiller blows the heat straight into the outside air."
      },
      {
        "part": "points", "h": "Key points", "tier": "more",
        "ul": [
          "Four steps: compressor, condenser, expansion valve, evaporator. The heat goes in at the evaporator and out at the condenser.",
          "A water-cooled plant has three loops: chilled water, refrigerant, condenser water. Each hands the heat to the next, and they never mix. With an air-cooled chiller, fans take the place of condenser water and tower.",
          "Wet bulb is the lowest temperature that evaporation alone can reach in that air. It is the limit of a cooling tower.",
          "A CRAH, an air handler, uses chilled water from the plant. A CRAC has its own compressor and refrigerant.",
          "Evaporation leaves the minerals behind. So some water is drained and replaced, called blowdown, against scale and corrosion."
        ]
      },
      {
        "part": "followups", "h": "Follow-up questions", "tier": "more",
        "ul": [
          "**What is the difference between dry bulb and wet bulb?** Dry bulb is what a normal thermometer shows. Wet bulb is what it shows with a wet cloth around it, because evaporation cools it. In dry air the two are far apart. At 100% humidity they are the same.",
          "**What is a psychrometric chart for?** It shows the state of the air on one page: dry bulb, wet bulb, humidity and dew point. When you know two of them, you can read the others. So you see how cold a tower can get its water today, and at which temperature water starts to condense.",
          "**The BMS shows a hot spot. What do you do?** The BMS is the building management system. I check the hot spot at the rack with a second sensor, because a sensor can be wrong. Then the airflow: missing blanking panels, a closed floor tile, an open containment door. Then the air handler: its fan, its filter, its valve and the water temperature. If the temperature keeps rising, I call the lead and follow the emergency procedure.",
          "**The chiller stops on high pressure. What can it be?** The condenser can't give off its heat. I check its water first: is there enough flow, and is it too warm? That means the pump, the valves and the cooling tower. Then dirty tubes. On an air-cooled chiller it is a dirty coil or a fan that stands still. Too much refrigerant, or air in the circuit, is rarer and mostly comes after service. Some chillers run in a vacuum, and there a leak lets air in.",
          "**How does evaporative cooling work, and why do we use it?** Water that evaporates takes heat with it. That needs fans and pumps, but no compressor, so it saves electricity. It works best in dry air, and it uses a lot of water."
        ]
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**\"The tower can make the water as cold as we want.\"** It can't get below the wet bulb of the outside air. On a hot and humid day the whole plant has less room."
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**Adding refrigerant yourself because the pressure looks wrong.** Reading the pressures on the chiller's own display is fine. Connecting a gauge already counts as work on the refrigerant circuit, and that needs a technician with the EPA certification."
      },
      {
        "part": "deep", "h": "The cycle, step by step", "tier": "more",
        "ol": [
          "**Compressor.** It squeezes the low-pressure refrigerant gas, so its pressure and temperature rise. Here the energy goes in.",
          "**Condenser.** The hot gas gives its heat to outdoor air or to water and turns into a high-pressure liquid.",
          "**Expansion valve.** The liquid passes through a small opening. Its pressure drops sharply, and it gets cold.",
          "**Evaporator.** The cold liquid takes heat from the room air or from the chilled water, boils back into a gas, and returns to the compressor."
        ]
      },
      {
        "part": "deep", "h": "The three loops of a chilled water plant", "tier": "more",
        "ol": [
          "**Chilled water.** Pumps send cold water to the air handlers (CRAHs). There it takes up the heat of the room air, and goes back to the chiller. In the EPA's example for buildings it leaves at 38 to 45 °F and comes back 10 to 20 °F warmer. Warmer chilled water saves energy at the chiller.",
          "**Refrigerant.** In the chiller, the evaporator takes the heat out of the chilled water, and the condenser hands it to the condenser water.",
          "**Condenser water.** It carries the heat to the cooling tower. There a part of the water evaporates and takes the heat into the air. The rest, now cooler, goes back to the chiller.",
          "**The shortcut.** When it is cold enough outside, a water-side economizer cools the chilled water with the tower alone, through a heat exchanger. The chiller then rests or runs less."
        ]
      },
      {
        "part": "deep", "h": "Water care at the cooling tower", "tier": "more",
        "p": "When water evaporates, its minerals stay behind and get stronger with each round. Too strong, they form scale on the tubes and cause corrosion. So a part of the water is drained (blowdown), and fresh water comes in (make-up). The cycles of concentration say how many times stronger the minerals are than in the fresh water. More cycles save water: from three to six saves 20% of the make-up water. Treatment also keeps growth down, above all Legionella. People who breathe in water mist with these bacteria can get a serious kind of pneumonia."
      },
      {
        "part": "deep", "h": "Cooling designs side by side", "tier": "more",
        "table": {
          "head": ["Design", "What it means"],
          "rows": [
            ["CRAC with its own refrigeration (DX)", "Self-contained, no central plant, so it suits smaller rooms. Each unit has its own compressor to run and maintain"],
            ["CRAH with a chilled water plant", "Central chillers serve many air handlers and pair well with economizers. Needs the plant, the pumps and the piping"],
            ["Air-side economizer", "Brings in outside air when it is cool enough. Hard to add to an existing building because of the large ducts"],
            ["Water-side economizer", "Cooling towers make the chilled water in mild weather. Suits climates with a wet bulb below 55 °F for 3,000 or more hours a year"],
            ["Aisle containment", "Keeps hot exhaust out of the supply air. The warmer return air also allows more economizer hours"],
            ["Liquid cooling", "Rear-door heat exchangers, cold plates on the chips, or immersion in a fluid that does not conduct. Takes heat away close to the source, for dense racks"]
          ]
        }
      },
      {
        "part": "deep", "h": "Heat exchangers", "tier": "less",
        "p": "A heat exchanger moves heat from one fluid to another without mixing them. The one in a water-side economizer passes heat from the chilled water loop to the cooling tower loop. A rear-door heat exchanger is a water coil on the back of a rack. A coolant distribution unit (CDU) sits between the water loop of the building and the liquid that reaches the servers, and supplies that liquid at the right temperature, pressure and flow."
      },
      {
        "part": "deep", "h": "Air under a raised floor: Bernoulli", "tier": "less",
        "p": "Where air moves fast, its static pressure is low. That is Bernoulli's equation: in a steady flow without friction, static pressure plus dynamic pressure stays the same. Under a raised floor, the fast air near a CRAH can leave low or even negative pressure. So the tiles closest to the unit get too little air, or pull room air back down. Deeper floors and careful placing of the units even out the pressure. One undated report from Amazon names heat exchangers and Bernoulli's equation."
      }
    ]
  },
  {
    "id": "dco-fire",
    "title": "Fire systems in a data hall: detectors, pre-action, gas and alarms",
    "roles": ["dc-tech", "dc-capacity"],
    "topics": ["safety", "datacenter"],
    "imp": { "dc-tech": "more", "dc-capacity": "less" },
    "order": 83,
    "from": "research/66-check-datacenter-supply.md#G6",
    "sub": "Why the sprinkler pipes stay dry, what single and double interlock mean, and what alarm, supervisory and trouble tell you.",
    "when": "About 10 minutes",
    "check": [
      { "q": "Double interlock: a sprinkler head breaks, but no detector has tripped. Does water enter the pipe?", "a": "No. It needs both. The lost air only raises a supervisory signal." },
      { "q": "The panel shows \"trouble\". Is there a fire?", "a": "The signal does not say. A part of the alarm system itself has a fault, so it may not notice a fire there." },
      { "q": "The alarm for a gas release sounds. What do you do first?", "a": "Leave. It sounds before the gas comes, so that people get out in time." }
    ],
    "sources": [
      { "title": "Viking: Pre-action system manual, with the definitions of NFPA 13", "url": "https://www.vikinggroupinc.com/sites/default/files/documents/Preaction%20System%20Manual.pdf", "why": "Single, double and non-interlocked systems." },
      { "title": "Consulting-Specifying Engineer: Data center fire suppression (2008)", "url": "https://www.csemag.com/data-center-fire-suppression/", "why": "Early detection, wet pipe against pre-action, and gas." },
      { "title": "NFPA: A guide to fire alarm basics (2022)", "url": "https://www.villageofpennyan.gov/uploads/1/2/3/8/123892065/nfpa-fire-alarm-basics-fact-sheet.pdf", "why": "Alarm, supervisory and trouble." },
      { "title": "Florida's mechanical code, section 606", "url": "https://floridabuilding.org/fbc/commission/fbc_0815/Fire_TAC/FMC_SECTION_606.htm", "why": "A smoke detector in an air duct gives a supervisory signal." },
      { "title": "29 CFR 1910.162, fixed extinguishing systems with gas", "url": "https://www.ecfr.gov/current/title-29/section-1910.162", "why": "The alarm before the release, and time to leave." }
    ],
    "blocks": [
      {
        "part": "short", "h": "Short answer", "tier": "more",
        "ask": "Which fire systems does a data hall have, and what do their alarms mean?",
        "p": "First, detectors that notice smoke early; some draw in air all the time. Second, sprinklers, usually pre-action with an interlock: the pipes stay dry until a detector trips, so a broken head alone does not flood the hall. Some rooms use a gas that leaves nothing on the equipment. The panel knows three signals. Alarm means danger now. Supervisory usually means that a fire system is not ready. Trouble means a fault in the alarm system itself."
      },
      {
        "part": "points", "h": "Key points", "tier": "more",
        "ul": [
          "Single interlock: a detector alone lets water into the pipe, and a sprinkler head must still open.",
          "Double interlock: water enters the pipe only when a detector has tripped and a head has opened.",
          "Clean agent gas puts a fire out without water and leaves nothing on the equipment. The room has to be tight for it.",
          "Supervisory is not a false alarm. An example is a closed sprinkler valve: in a fire, no water would come.",
          "People come first. When the release alarm sounds, everybody leaves."
        ]
      },
      {
        "part": "followups", "h": "Follow-up questions", "tier": "more",
        "ul": [
          "**Why not normal sprinklers?** In a wet system the pipes are always full, so one broken head or leaking joint puts water on the servers. A pre-action pipe holds air, and when the air escapes, the panel only shows a supervisory signal.",
          "**What is the difference between single and double interlock?** With single, detection alone fills the pipe, so the water is there when a head opens. With double, it takes detection and an open head. That protects better against a false alarm. There is also a type without an interlock, where a detector or a broken head alone lets water in. So I ask which type a hall has.",
          "**The panel shows a supervisory signal. What do you do?** I read which device it is, and tell the lead. If it is a closed valve or a pipe without air, I find out if somebody works on it with a permit. If it is a smoke detector in an air duct, the place is checked at once, because there may be smoke. I don't just silence it: in a fire this system may not work.",
          "**You are in the hall, and the alarm for the gas sounds. What do you do?** I leave at once and make sure that others leave too. The alarm gives people time to get out before the release. I go back in only when the person in charge says that it is safe.",
          "**Why do two detectors have to agree before the gas comes?** One detector can be wrong. With two detectors on separate circuits, a false alarm of one does not empty the tanks. People don't wait for the second one: they leave with the first alarm."
        ]
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**Staying in the room to save equipment after the release alarm.** The alarm exists so that people get out first. Leave, and take the others with you."
      },
      {
        "part": "trap", "h": "Trap", "tier": "more",
        "trap": "**Closing a valve or silencing the panel because it disturbs the work.** A fire system goes out of service only with the site's permit. The same permit says who puts it back on."
      },
      {
        "part": "deep", "h": "The three signals on the panel", "tier": "more",
        "table": {
          "head": ["Signal", "What it means", "Example", "What you do"],
          "rows": [
            ["Alarm", "Danger to people or to the building now", "A detector sees smoke", "Leave, and follow the emergency plan"],
            ["Supervisory", "Something that the panel watches is not as it should be", "A sprinkler valve is closed, or a dry pipe lost its air. Often also: a detector in an air duct sees smoke", "Tell the lead, and have the place checked"],
            ["Trouble", "A fault in the fire alarm system itself", "A broken wire to a detector", "Report it: this part may not notice a fire"]
          ]
        }
      },
      {
        "part": "deep", "h": "The systems side by side", "tier": "more",
        "table": {
          "head": ["System", "How it works", "Good to know"],
          "rows": [
            ["Early smoke detection", "A fan draws air through pipes to a sensitive detector, all the time", "It can find a fire that smolders, long before there are flames"],
            ["Wet pipe sprinkler", "The pipes are always full. Heat opens a head", "Simple, but a broken head puts water on the servers"],
            ["Pre-action, single interlock", "A detector lets water into the pipe. Heat opens a head", "A broken head alone brings no water"],
            ["Pre-action, double interlock", "A detector and an open head are both needed before water enters", "The best protection against water by mistake"],
            ["Clean agent gas", "Detectors on two circuits agree, an alarm sounds, and then gas floods the room", "Nothing to clean up. The tanks have to be filled again afterwards"]
          ]
        }
      }
    ]
  }
]);
