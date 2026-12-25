// Study guide sections first written for datacenter-ops-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role. Links to the dcc- sections name role dc-capacity,
// because subject pages show these sections to readers of other roles too.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "dcc-power",
    "title": "Power chain and redundancy",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "power",
      "datacenter"
    ],
    "order": 1,
    "from": "datacenter-ops-prep/cheatsheet.html#power",
    "sub": "How power reaches a server, how much a circuit carries, and what N+1, 2N and the tiers mean.",
    "when": "About 50 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": [
      {
        "title": "Uptime Institute Journal: Explaining the Tier classification system",
        "url": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/"
      },
      {
        "title": "US Department of Energy handbook 1016, volume 1: electrical single lines (1993)",
        "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1016-93_VOL1.pdf"
      },
      {
        "title": "Wikipedia: Single-line diagram",
        "url": "https://en.wikipedia.org/wiki/Single-line_diagram"
      },
      {
        "title": "US Department of Energy handbook 1011, volume 3: three-phase circuits, delta and wye (1992)",
        "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf"
      }
    ],
    "check": [
      {
        "q": "Why is a 2N hall with 2,000 kW installed sold as 1,000 kW?",
        "a": "Each side must be able to carry the whole load if the other fails, so only one side's capacity is usable."
      },
      {
        "q": "What is the one-line difference between Tier III and Tier IV?",
        "a": "Tier III survives planned maintenance of any component; Tier IV also survives an unplanned failure of any one component or path."
      },
      {
        "q": "A vendor says its site is \"TIA-942 Rated-3\". Is that Tier III?",
        "a": "No. It is a rating under a different standard, from the Telecommunications Industry Association. Ask which standard and who certified it."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Walk me through how power gets from the utility to a server.",
        "p": "Power usually arrives at medium voltage, passes through switchgear, and a transformer steps it down to 480 volts in North America. If the utility fails, the UPS (uninterruptible power supply) carries the load until the generators take over. In the data hall, a PDU (power distribution unit) steps it down to 208 or 415 volts. Branch circuits then feed an A side and a B side in each cabinet, and each server plugs into both.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The path runs from the utility through medium-voltage switchgear, the transformer, low-voltage switchgear, the UPS and the PDU to the rack.",
          "The UPS runs from batteries or flywheels for the seconds to minutes before the generators are ready.",
          "An automatic transfer switch or paralleling gear moves the load to the generators once they are at speed and stable.",
          "Each server draws from separate A and B feeds, so one path can fail or be shut down for work.",
          "Every step has a rating, and the smallest rating on the path sets the capacity limit."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What if a generator does not start?** With one spare, the others carry the load. If too few start, that path drops when its UPS batteries run out. In a 2N design, the other side still runs.",
          "**How do you take a UPS out for maintenance with the load on?** I move the load to the other path or a maintenance bypass first. A concurrently maintainable design allows that. A shared path with only N+1 does not.",
          "**How do you plan the load of a cabinet with A and B feeds?** I plan it against one feed, not both. If one side fails, the other feed must carry the whole cabinet alone.",
          "**What is the difference between N+1 and 2N?** N+1 adds one spare module, but the shared bus is still a single point of failure. 2N is two complete systems, and each can carry the whole load.",
          "**Why do N+1 and 2N matter to a program manager?** They set the scope. If the load needs 4 UPS modules, N+1 means 5 to buy, install and commission, and 2N means 8. They also decide which maintenance is safe with the load on, and how much capacity can be used: on 2N, only half of what is installed.",
          "**How do you read a single-line diagram?** One line stands for all three phases, so the drawing shows how the power flows and not every wire. I start at the utility and follow it down: switchgear, transformer, UPS, PDU, rack. Then I look for the generators, the transfer switches, and the places where side A and side B meet. At each breaker I ask two things: what feeds it, and what goes dark if I open it?",
          "**What is the difference between delta and wye?** They are two ways to connect three phases. In a wye, the three windings meet at one point, the neutral. So there are two voltages: 480 volts between two lines, and 277 between a line and the neutral. The first is always 1.73 times the second, as with 208 and 120. In a delta, the windings form a closed triangle without a common point, and the voltage between two lines is the voltage of one winding."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Tier III means 99.982% uptime, and Tier IV means 99.995%.\" An Uptime Tier describes the design, not a percentage. The standard dropped downtime figures in 2009, and the uptime promise is in the contract's service level agreement.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"A 30 amp circuit carries 30 amps of servers.\" IT load runs 3 hours or more, so it counts as continuous. A standard 30 A breaker may carry only 24 A, which is 80%.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Counting on N+1 for two events at once. If the load needs 4 modules and 5 are installed, one in maintenance and one failed leaves 3, so the load is at risk.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We are Tier 3.5\" or \"Tier III+\". Uptime Institute does not recognize Tiers in between, and calls them misleading.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Rules behind the Tiers",
        "p": "A site gets the lowest rating of its subsystems: a Tier IV UPS with a Tier II chilled water plant makes a Tier II site. Tier III has one active and one alternate power path. Tier IV has two that are active at the same time, and after any single failure it still has N, the capacity that the load needs. It also needs compartmentalization, which keeps the two sides physically apart, and continuous cooling. Every Tier needs 12 hours of generator fuel on site.",
        "tier": "more"
      },
      {
        "h": "Why the generators count as the primary source",
        "p": "Uptime Institute treats the generators on site as the primary source of power, and the utility as an economic alternative. A utility outage is an expected event, so the generators must start by themselves and take the load. The utility usually delivers medium voltage, around 12 kV or more.",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Power path: utility, medium-voltage switchgear, transformer, low-voltage switchgear with the generator transfer, UPS, PDU, RPP or busway, rack PDU, server.</li>\n            <li>kW = kVA × power factor. Three-phase kVA = volts × amps × 1.732 ÷ 1,000.</li>\n            <li>A load that runs 3 hours or more may use 80% of a standard breaker: 24 A on a 30 A circuit.</li>\n            <li>N+1 has one spare module on a shared bus. 2N has two complete systems, so only half of what is installed can be sold.</li>\n            <li>An Uptime Tier describes the design, not an uptime percentage.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">Everyone in a data center job needs the power path and what N+1 and 2N survive. A buyer of power equipment needs only the names in the power path. The 80% rule matters most to capacity analysts.</p>\n\n        <h3>From the utility to the server <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><b>Utility feed</b> at medium or high voltage, often two feeds from different substations.</li>\n          <li><b>Medium-voltage switchgear</b> routes and protects the incoming power.</li>\n          <li><b>Transformer</b> steps it down, usually to 480 V in North America.</li>\n          <li><b>Low-voltage switchgear</b> distributes the 480 V. An <b>ATS</b> (automatic transfer switch) or paralleling gear moves the load to the <b>generators</b> within seconds when the utility fails.</li>\n          <li><b>UPS</b> carries the critical load from batteries or flywheels for the seconds to minutes before the generators are ready, and cleans up the power.</li>\n          <li><b>PDU</b> in the hall steps 480 V down to 208/120 V or 415/240 V and feeds <b>RPPs</b> (remote power panels) or overhead <b>busway</b>.</li>\n          <li><b>Branch circuits</b> feed the <b>rack PDUs</b>, one on the A side and one on the B side, and each server plugs into both.</li>\n        </ol>\n        <div data-diagram=\"power-chain\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through how power gets from the utility to a server.</b></p>\n          <p>Power usually arrives from the utility at medium voltage, often on two feeds from different substations. Medium-voltage switchgear routes and protects it, and a transformer steps it down, to 480 volts in North America. Low-voltage switchgear spreads that power out. If the utility fails, a transfer switch or paralleling gear moves the load to the generators within seconds. The UPS covers those seconds from batteries or flywheels and cleans up the power. In the data hall, a PDU steps 480 volts down to 208 or 415 volts and feeds remote power panels or overhead busway. Branch circuits then feed two rack PDUs in each cabinet, one from the A side and one from the B side, and each server plugs into both. For capacity, every step has a rating, and the smallest rating on the path sets the limit.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Switchgear</b>: cabinets of breakers and switches that route and protect power. <b>Transformer</b>: steps the voltage down, for example from medium voltage to 480 V. <b>ATS</b>: automatic transfer switch; moves the load from the utility to the generator and back. <b>UPS</b>: uninterruptible power supply; carries the load from batteries or flywheels until the generators take over. <b>PDU</b>: power distribution unit; in the hall it steps 480 V down and feeds the branch circuits. <b>RPP</b>: remote power panel, a cabinet of branch circuit breakers near the racks. <b>A and B feeds</b>: two separate power paths to each rack, so that one can fail or be shut down for work.</p>\n\n        <p>More on two of these parts: <a href=\"guide.html#dco-ups\">How does a UPS work, and what does it mean when it is on bypass?</a> and <a href=\"guide.html#dco-gen\">How does a diesel generator make electricity, and how do you know that it will start?</a></p>\n\n        <h3>What each part does when the utility fails <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">More important for construction, facilities and operations interviews in data centers, which ask you to walk the electrical chain and then what happens when a part of it fails. A capacity analyst needs the order of events and why each part is there.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Utility fails</td><td>The UPS keeps the critical load running. In a double-conversion UPS the inverter is always on, so the load sees no transfer at all (0 ms); the batteries or flywheel simply take over feeding the inverter</td></tr>\n          <tr><td>Generators start</td><td>The controls sense the loss and start the generators. When they are at speed and stable, the ATS or the paralleling gear connects them</td></tr>\n          <tr><td>ATS transfers</td><td>Open transition breaks before it makes, so the load fed by the switch sees a short break; the UPS rides through it. After an outage the transfer is always a break, because the utility is already gone. Closed transition makes before it breaks, briefly connecting both sources, and the whole sequence takes under 100 ms; it needs both sources live, so it is used on the return to utility and in generator tests</td></tr>\n          <tr><td>On generator</td><td>The UPS now runs from the generators and recharges its batteries. Cooling that is not on UPS stops until the generators pick it up, so know how long the room can ride through</td></tr>\n          <tr><td>STS</td><td>A static transfer switch has two inputs, often two UPS systems, and one output. If its primary feed fails, it moves the load to the other in about 4 to 8 ms</td></tr>\n          <tr><td>PDU</td><td>Does not switch. It steps the voltage down and feeds the branch circuits, so if it fails, what it feeds goes dark. That is why a dual-corded server takes its A and B feeds from different PDUs</td></tr>\n          <tr><td>Utility returns</td><td>Once the utility has been stable for a set time, the ATS moves the load back, and the generators cool down and stop</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>The utility fails. What happens in the next minute?</b></p>\n          <p>The critical load does not notice, because the UPS carries it. In a double-conversion UPS the inverter is always running, so when the input fails the batteries or flywheel feed it with no transfer. At the same moment the controls start the generators. When they are up to speed and stable, the automatic transfer switch or the paralleling gear moves the load to them. The utility is already gone, so there is a short break at the switch, which the UPS rides through. Then the UPS runs from the generators and recharges its batteries, and cooling that is not on UPS restarts. Further down, a static transfer switch can move a load between two UPS feeds in a few milliseconds, and dual-corded servers draw from A and B so one path can fail. When the utility is stable again, the ATS transfers back, with no break if it is a closed-transition switch, which overlaps the two live sources for a fraction of a second, and the generators cool down.</p>\n        </div>\n        <h3>Follow-up chain: the electrical chain under failure <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Walk me through the electrical chain. <strong>You say:</strong> Utility at medium voltage, switchgear, transformer to 480 V, low-voltage switchgear with the generator transfer, UPS, PDU, remote power panels or busway, and A and B rack PDUs into each server.</li>\n          <li><strong>Then:</strong> What happens when the utility fails? <strong>You say:</strong> The UPS carries the load with no break, the generators start, and the ATS moves the load to them once they are stable. The UPS then recharges, and cooling restarts on generator power.</li>\n          <li><strong>Then:</strong> And if a generator does not start? <strong>You say:</strong> With N+1 generators, the others still carry the load. If too few start, the UPS runs until its batteries are spent and that path drops; in a 2N design the other side keeps the dual-corded servers running.</li>\n          <li><strong>Then:</strong> How do you take a UPS out for maintenance with the load on? <strong>You say:</strong> In a concurrently maintainable design, Tier III, every component can be taken out without stopping IT: the load moves to the other path or a maintenance bypass first. A design that is only N+1 on a shared path cannot do this for that path. Commissioning proves this before handover by failing the utility on purpose; see <a href=\"subject.html?id=dc-build\">Data center construction and commissioning</a>.</li>\n        </ol>\n        <p class=\"small muted\">Sources for the failure sequence: <a href=\"https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf\" target=\"_blank\" rel=\"noopener\">Schneider Electric WP1, the types of UPS</a>, <a href=\"https://download.se.com/files?p_Doc_Ref=SPD_SADE-5TPL8X_EN\" target=\"_blank\" rel=\"noopener\">Schneider Electric WP75, UPS system designs and the STS</a>, <a href=\"https://se.com/us/en/faqs/FAQ000219583\" target=\"_blank\" rel=\"noopener\">ASCO, ATS transition modes</a>.</p>\n\n        <h3>Units and the 80% rule <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>kW</td><td>Real power: what does work. Capacity is sold in kW; energy is billed in kWh</td></tr>\n          <tr><td>kVA</td><td>Apparent power, volts × amps ÷ 1,000. Transformers and UPS frames are rated in kVA</td></tr>\n          <tr><td>Power factor</td><td>kW ÷ kVA. A 500 kVA UPS at power factor 0.9 delivers 450 kW</td></tr>\n          <tr><td>Three-phase</td><td>kVA = V × A × 1.732 ÷ 1,000 (1.732 is the square root of 3). 208 V × 24 A × 1.732 ÷ 1,000 = 8.6 kVA</td></tr>\n          <tr><td>80% rule</td><td>The NEC treats a load that runs 3 hours or more as continuous (Article 100). A standard breaker is sized at 125% of it (210.20(A); conductors 210.19(A); feeders 215.2 and 215.3), which means a 30 A breaker carries 24 A. An assembly listed for 100% operation is the exception. The 2026 NEC dropped the 125% from load calculations (120.5(E)) but not from breaker sizing. Name the code edition when you quote it</td></tr>\n          <tr><td>kWh</td><td>Energy: kW × hours. 8 kW for a year = 8 × 8,760 = 70,080 kWh</td></tr>\n        </table></div>\n        <div data-diagram=\"power-triangle\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How much load can a 208 V three-phase 30 A circuit carry?</b></p>\n          <p>First the 80% rule. The National Electrical Code treats a load that runs three hours or more as continuous, and IT load runs all day, so a standard 30 amp breaker may carry 24 amps. A breaker listed for 100% operation is the exception. Next the power. For three phase, kVA is volts times amps times 1.732, divided by 1,000. So 208 times 24 times 1.732 is about 8,600 volt-amperes, or 8.6 kVA. To get kW, multiply by the power factor. At a power factor of 0.95, that is about 8.2 kW. If each server draws 800 watts, the circuit holds about ten servers. In a cabinet with A and B feeds, each feed must be able to carry the whole cabinet alone, so I plan the cabinet's load against one feed, not both.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>kW</b>: real power, what does work; colocation capacity is sold in kW. <b>kVA</b>: apparent power, volts × amps ÷ 1,000; transformers and UPS frames are rated in it. <b>Power factor</b>: kW ÷ kVA. <b>Three-phase</b>: three alternating currents offset in time; its formula uses 1.732, the square root of 3. <b>Continuous load</b>: a load that runs 3 hours or more; it may use only 80% of a standard breaker. <b>kWh</b>: energy, kW × hours; what the power bill counts.</p>\n\n        <h3>Redundancy <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Design</th><th>What it is</th><th>Usable share of installed</th></tr>\n          <tr><td>N</td><td>Exactly enough for the load</td><td>100%, no redundancy</td></tr>\n          <tr><td>N+1</td><td>One spare module on a shared output bus</td><td>N ÷ (N+1), for example 3 of 4 modules</td></tr>\n          <tr><td>Distributed redundant</td><td>Three or more blocks, each with its own output; the others pick up a failed block's load</td><td>About 67% with three blocks</td></tr>\n          <tr><td>2N</td><td>Two complete systems, A and B, each able to carry everything</td><td>50%</td></tr>\n          <tr><td>2N+1</td><td>2N with a spare module on each side, also written 2(N+1). Some sources use 2N+1 for one spare in total, so say which you mean</td><td>Under 50%: 3 of 8 modules when N is 3</td></tr>\n        </table></div>\n        <div data-diagram=\"power-redundancy\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is the difference between N+1 and 2N, and why does it matter for capacity?</b></p>\n          <p>N is the number of modules the load needs. N+1 adds one spare module on a shared output bus. If the load needs three 500 kW modules, you install four, and you can still carry 1,500 kW when one fails. That protects against a module failure, but the shared bus and the path after it remain single points of failure. 2N builds two complete systems, A and B, and each can carry the whole load. Every rack gets a feed from each side, so a whole system can fail or be shut down for maintenance. The cost is that only half of what is installed can be used. That is why a 2N hall with 2,000 kW installed is sold as 1,000 kW. When someone says 2N+1, I ask whether they mean a spare on each side or one spare in total.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>N</b>: exactly enough capacity for the load, with no spare. <b>N+1</b>: one spare module on a shared bus; the usable share is N ÷ (N+1). <b>2N</b>: two complete systems, each able to carry the whole load; the usable share is 50%. <b>2(N+1)</b>: 2N with a spare module in each system, often written 2N+1. <b>Distributed redundant</b>: three or more blocks with their own outputs; when one fails, the others pick up its load. <b>Usable capacity</b>: what can be carried with the redundancy still intact.</p>\n\n        <h3>Uptime Institute tiers <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Tier I</td><td>Basic capacity: dedicated space, a UPS, dedicated cooling, and on-site power production, usually an engine generator</td></tr>\n          <tr><td>Tier II</td><td>Redundant capacity components (N+1), one path</td></tr>\n          <tr><td>Tier III</td><td>Concurrently maintainable: any component or path can be shut down for planned work without stopping IT</td></tr>\n          <tr><td>Tier IV</td><td>Fault tolerant: an unplanned failure of any one component or path does not affect IT</td></tr>\n        </table></div>\n        <div data-diagram=\"power-tiers\"></div>\n        <p>TIA-942 is a separate standard from the Telecommunications Industry Association. Its current revision, ANSI/TIA-942-C, published in 2024, rates sites Rated-1 to Rated-4: basic, redundant component, concurrently maintainable and fault tolerant. It also covers telecom cabling, architecture, security and fire protection, and TIA runs its own certification program. A TIA rating is not an Uptime Tier.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"Tier IV means 99.995% uptime.\" The Tier Standard defines the design, not an availability percentage; downtime figures were removed from it in 2009. The availability promise is in the contract's SLA.</p>\n        </div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What do the Uptime Institute tiers mean?</b></p>\n          <p>The Uptime Institute Tier Standard rates a data center's design from Tier I to Tier IV. Tier I is basic capacity: dedicated space, a UPS, dedicated cooling and on-site power production, usually an engine generator. Tier II adds redundant components, such as N+1 modules, but still has one path. Tier III is concurrently maintainable: any component or path can be shut down for planned work without stopping the IT load. Tier IV is fault tolerant: an unplanned failure of any one component or path does not affect the IT load. Two things people get wrong. A Tier is not an uptime percentage; the standard dropped those figures in 2009, and the uptime promise is in the contract's SLA. And TIA-942 is a different standard, with its own ratings from Rated-1 to Rated-4.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Tier I to Tier IV</b>: Uptime Institute's design ratings, from basic capacity to fault tolerant. <b>Concurrently maintainable</b>: every component and path can be taken out for planned work while IT keeps running (Tier III). <b>Fault tolerant</b>: one unplanned failure of any component or path does not affect IT (Tier IV). <b>On-site power production</b>: power made at the site, usually by an engine generator; required even at Tier I. <b>TIA-942 ratings</b>: Rated-1 to Rated-4 from a separate standard; not Uptime Tiers. <b>SLA</b>: service level agreement; the contract's uptime promise and its credits.</p>\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf\" target=\"_blank\" rel=\"noopener\">Uptime Institute Tier Standard: Topology</a>, <a href=\"https://tiaonline.org/products/tia-942/\" target=\"_blank\" rel=\"noopener\">TIA-942</a>, <a href=\"https://cablinginstall.com/standards/article/55038592/tia-942-c-data-center-standard-published\" target=\"_blank\" rel=\"noopener\">TIA-942-C published</a>, <a href=\"https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations\" target=\"_blank\" rel=\"noopener\">EC&amp;M on 2026 NEC load calculations</a>, <a href=\"https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1\" target=\"_blank\" rel=\"noopener\">CoreSite on N+1 and 2N+1</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>How much continuous load can a 208 V three-phase 30 A circuit carry?</summary><p class=\"ans\">80% of 30 A is 24 A. 208 × 24 × 1.732 ÷ 1,000 = about 8.6 kVA, or about 8.2 kW at power factor 0.95.</p></details>\n        <details><summary>Why is a 2N hall with 2,000 kW installed sold as 1,000 kW?</summary><p class=\"ans\">Each side must be able to carry the whole load if the other fails, so only one side's capacity is usable.</p></details>\n        <details><summary>What is the one-line difference between Tier III and Tier IV?</summary><p class=\"ans\">Tier III survives planned maintenance of any component; Tier IV also survives an unplanned failure of any one component or path.</p></details>\n        <details><summary>A vendor says its site is \"TIA-942 Rated-3\". Is that Tier III?</summary><p class=\"ans\">No. It is a rating under a different standard, from the Telecommunications Industry Association. Ask which standard and who certified it.</p></details>\n        <details><summary>The utility fails. What carries the critical load while the generators start?</summary><p class=\"ans\">The UPS, from its batteries or flywheel; a double-conversion UPS has no transfer at all.</p></details>\n        <details><summary>What is the difference between open and closed transition on an ATS?</summary><p class=\"ans\">Open breaks before it makes, so its load sees a short break; closed makes before it breaks, overlapping two live sources for under 100 ms, so it applies on the return to utility, not after an outage.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"power\" href=\"quiz.html?topics=power&amp;count=all&amp;start=1\">Quiz me on power <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-power\"></div>\n"
  },
  {
    "id": "dcc-cooling",
    "title": "Cooling and efficiency",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "order": 2,
    "from": "datacenter-ops-prep/cheatsheet.html#cooling",
    "sub": "How heat leaves the hall, what temperatures are allowed, and what PUE measures. Capacity analysts need PUE; the rest is background.",
    "when": "About 35 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": [
      {
        "title": "ASHRAE TC 9.9: Thermal guidelines reference card",
        "url": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf"
      },
      {
        "title": "The Green Grid WP49: PUE, a comprehensive examination of the metric",
        "url": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf"
      }
    ],
    "check": [
      {
        "q": "What is the difference between a CRAH and a CRAC?",
        "a": "A CRAH uses chilled water from a central plant; a CRAC has its own compressor and refrigerant (DX)."
      },
      {
        "q": "Why does a warmer supply temperature save energy?",
        "a": "Chillers work less at warmer water temperatures, and the economizer can run more hours."
      },
      {
        "q": "A site reports PUE 1.12 from one January night. What do you ask?",
        "a": "Over what period, and where the meters are. PUE should be an energy ratio over a full year."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is PUE, and what is a good number?",
        "p": "PUE, power usage effectiveness, is the total energy a facility uses divided by the energy its IT equipment uses, over a full year. At a PUE of 1.5, every kilowatt-hour of IT load needs another half kilowatt-hour for cooling, power losses and lighting. Uptime Institute's 2026 survey put the industry average at 1.52. New sites often reach 1.3 or better where the climate allows free cooling.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "PUE is total facility energy divided by IT energy.",
          "It is measured over a full year, because one cold night makes it look better than it is.",
          "The energy that is not IT goes to cooling, power losses and lighting.",
          "The industry average was 1.52 in Uptime Institute's 2026 survey, nearly flat for seven years.",
          "Nearly all the power that IT equipment draws becomes heat, so cooling must grow with power."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Can PUE rise when nothing got worse?** Yes. If the IT load drops, cooling and power losses do not fall as fast, so the ratio goes up. This happens, for example, when many servers become virtual machines on a few hosts, although the site then uses less energy in total.",
          "**A site used 13,140 MWh in a year and IT used 8,760. What is the PUE?** 13,140 divided by 8,760 is 1.5.",
          "**What air temperature should servers get?** ASHRAE recommends 18 to 27 °C at the server inlet. The wider allowable range is what equipment is tested to work in, not a design target. It is for short times: running there for long can cost reliability, fan power and noise.",
          "**How would you cool a hall with dense AI racks?** Chilled water with economizers, which give free cooling, for the room. Liquid cooling for the dense racks, because it takes the heat away close to the source."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Buying more cooling units to fix hot spots when the units are not full. Hot spots are usually an airflow problem, so contain the aisles and close the gaps with blanking panels first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting a PUE from one night or one good month. That flatters the number. Ask what period it covers and where the meters are.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "DCiE, and what PUE does not say",
        "p": "DCiE is PUE turned over: IT energy divided by total energy, so a PUE of 1.5 is a DCiE of 67%. The Green Grid says PUE is best for following one site over time, and for the effect of a change there. It says nothing about how useful the work of the servers is.",
        "tier": "more"
      },
      {
        "h": "Close every gap between the aisles",
        "p": "Seal the cable openings too, not only the empty rack slots, because hot air flows back to the server inlets through any gap. Containment can be curtains, doors at the end of an aisle, or a roof over it. When the two airstreams stay apart, the fans can run slower.",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Nearly all the power IT equipment draws becomes heat in the room, so cooling must grow with power.</li>\n            <li>ASHRAE recommends 18 to 27 °C at the server inlet. Warmer set points mean more hours of free cooling.</li>\n            <li>PUE = total facility energy ÷ IT energy, measured over a full year. The 2026 industry average was 1.52.</li>\n            <li>Hot spots are usually an airflow problem: contain the aisles before buying more cooling.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">Capacity analysts need PUE and the idea that cooling grows with power. The rest of this section is background for every role in this family.</p>\n\n        <h3>How heat leaves the hall <span class=\"tier tier-less\">Less important</span></h3>\n        <ol>\n          <li>Servers draw cool air from the <b>cold aisle</b> and blow hot air into the <b>hot aisle</b>.</li>\n          <li><b>CRAH</b> units (computer room air handlers) pass the hot air over a chilled water coil. <b>CRAC</b> units (computer room air conditioners) do the same with their own refrigeration, called DX (direct expansion).</li>\n          <li>The warm water goes back to the <b>chillers</b>, which reject the heat to <b>cooling towers</b> or dry coolers.</li>\n          <li>When the weather allows, an <b>economizer</b> cools with outside air or water, and the chillers run less or not at all.</li>\n          <li>For dense AI racks, <b>liquid cooling</b> (rear-door coils, direct-to-chip, immersion) carries the heat away in water or another fluid. Direct-to-chip is often hybrid: the liquid takes most of the heat and room air takes the rest.</li>\n        </ol>\n        <div data-diagram=\"cooling-loop\"></div>\n\n        <p>How a chiller works step by step, and what each cooling design is good for: <a href=\"guide.html#dco-chill\">Explain the refrigeration cycle, and how it cools a data center</a>.</p>\n\n        <h3>ASHRAE class table (inlet air) <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p class=\"small\">Know one number: 18 to 27 °C recommended for classes A1 to A4. The allowable ranges below are background.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Class</th><th>Recommended</th><th>Allowable</th></tr>\n          <tr><td>A1</td><td>18 to 27 °C</td><td>15 to 32 °C</td></tr>\n          <tr><td>A2</td><td>18 to 27 °C</td><td>10 to 35 °C</td></tr>\n          <tr><td>A3</td><td>18 to 27 °C</td><td>5 to 40 °C</td></tr>\n          <tr><td>A4</td><td>18 to 27 °C</td><td>5 to 45 °C</td></tr>\n          <tr><td>H1 (high density)</td><td>18 to 22 °C</td><td>15 to 25 °C</td></tr>\n        </table></div>\n        <p class=\"small muted\">Design to the recommended range. The allowable range is what equipment is tested to work in, not a design target. Liquid cooling classes W17 to W+ name the facility water temperature in °C.</p>\n        <div data-diagram=\"cooling-aisle\"></div>\n\n        <h3>PUE <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>PUE</td><td>Total facility energy ÷ IT energy. 13,140 MWh ÷ 8,760 MWh = 1.50. Measure over a full year; a single cold night flatters it. Uptime Institute's 2026 survey put the industry average at 1.52 (1.54 in 2025), nearly flat for seven years; new builds often reach 1.3 or better where fresh air or evaporative cooling suits the climate</td></tr>\n          <tr><td>Standard</td><td>Defined by The Green Grid. ISO/IEC 30134-2 standardizes it; its second edition came out in January 2026</td></tr>\n          <tr><td>Lower IT load</td><td>Can raise PUE even when nothing got worse, because cooling and power losses do not fall as fast as the IT load</td></tr>\n        </table></div>\n        <div data-diagram=\"cooling-pue\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is PUE, and what is a good number?</b></p>\n          <p>PUE, power usage effectiveness, is the total energy the facility uses divided by the energy the IT equipment uses. If a site used 13,140 megawatt-hours in a year and IT used 8,760, the PUE is 1.5. So for every kilowatt-hour of IT load, another half kilowatt-hour went to cooling, power losses and lighting. It should be measured over a full year, because a cold night or one good month makes it look better than it is. Uptime Institute's 2026 survey put the industry average at 1.52, almost flat for seven years. New sites often reach 1.3 or better where the climate allows free cooling. One trap: if the IT load drops, PUE can rise even when nothing got worse, because the cooling and the losses do not fall as fast as the IT load.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>PUE</b>: power usage effectiveness, total facility energy ÷ IT energy over a year; 1.0 would mean no overhead. <b>IT energy</b>: the energy used by servers, storage and network equipment. <b>Overhead</b>: cooling, power losses and lighting; everything that is not IT. <b>Economizer</b>: free cooling with outside air or water when the weather allows. <b>Annual PUE</b>: the reference period; one night or one month flatters the number.</p>\n\n        <h3>WUE and CUE <span class=\"tier tier-skip\">Can skip</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>WUE</td><td>Site water use ÷ IT energy, in liters per kWh</td></tr>\n          <tr><td>CUE</td><td>Carbon emissions from the energy ÷ IT energy, in kg CO2e per kWh</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Buying more cooling units to fix hot spots when the units are not full. If hot exhaust mixes with the supply air, contain the aisles and close the gaps with blanking panels first.</p>\n        </div>\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026\" target=\"_blank\" rel=\"noopener\">Uptime Institute Global Data Center Survey 2026</a>, <a href=\"https://webstore.iec.ch/en/publication/111538\" target=\"_blank\" rel=\"noopener\">ISO/IEC 30134-2:2026</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>What is the difference between a CRAH and a CRAC?</summary><p class=\"ans\">A CRAH uses chilled water from a central plant; a CRAC has its own compressor and refrigerant (DX).</p></details>\n        <details><summary>A site reports PUE 1.12 from one January night. What do you ask?</summary><p class=\"ans\">Over what period, and where the meters are. PUE should be an energy ratio over a full year.</p></details>\n        <details><summary>Why does a warmer supply temperature save energy?</summary><p class=\"ans\">Chillers work less at warmer water temperatures, and the economizer can run more hours.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"cooling\" href=\"quiz.html?topics=cooling&amp;count=all&amp;start=1\">Quiz me on cooling <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-cooling\"></div>\n"
  },
  {
    "id": "dcc-capacity",
    "title": "Capacity planning and colocation terms",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "capacity",
      "datacenter"
    ],
    "order": 3,
    "from": "datacenter-ops-prep/cheatsheet.html#capacity",
    "sub": "What can be sold, what blocks it, when it runs out, and how colocation is priced.",
    "when": "About 50 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": [
      {
        "title": "Data Center Knowledge: A forgotten data center cost, lost capacity",
        "url": "https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity"
      },
      {
        "title": "TechTarget: What is a U (rack unit)",
        "url": "https://www.techtarget.com/news/U-measurement/861935/"
      },
      {
        "title": "Uptime Institute: Global Data Center Survey 2026",
        "url": "https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026"
      },
      {
        "title": "Equinix: Cross connect documentation",
        "url": "https://docs.equinix.com/cross-connect/"
      },
      {
        "title": "CoreSite: Cage colocation",
        "url": "https://coresite.com/colocation/cage-colocation"
      }
    ],
    "check": [
      {
        "q": "A hall has free power and space, but cooling is 94% loaded. What is the free power called?",
        "a": "Stranded capacity: blocked by the cooling limit."
      },
      {
        "q": "What is the difference between flat-rate and metered power?",
        "a": "Flat-rate bills the committed kW every month; metered bills the kWh used."
      },
      {
        "q": "A hall has 1,200 kW and 400 cabinets. At 4 kW a cabinet, what runs out first?",
        "a": "Power, at 300 cabinets; 100 cabinets are stranded."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you forecast when a site runs out of capacity?",
        "p": "I divide the sellable capacity by the monthly growth, for space, power and cooling, and the first limit to run out sets the date. Before that, I check that the inventory matches the floor plans and the contracts. Growth comes from signed contracts, ramp schedules and the weighted sales pipeline, in a low, base and high case. Then I subtract the lead time for new capacity to get the decision date.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The inventory is checked first, so every cabinet and circuit is counted once and tied to its power source.",
          "Sellable power is usable capacity minus a safety margin minus contracted power.",
          "The near-term forecast uses signed contracts, ramp schedules and the pipeline weighted by how likely each deal is to close.",
          "The forecast shows a low, a base and a high case, not one number.",
          "The decision date is the run-out date minus the lead time for new capacity."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A 2N hall has 2,000 kW installed and 700 kW contracted. What can you sell?** In 2N, 1,000 kW is usable. A 15% safety margin leaves 850 kW. Minus 700 kW contracted, 150 kW is sellable.",
          "**You have 240 kW sellable, growth of 30 kW a month, and a 6-month lead time. When do you decide?** The capacity lasts 8 months. New capacity takes 6 months, so I decide by month 2.",
          "**Bookings beat the plan by 50% this quarter. What changes?** I rerun the cases with the new rate. The dates move earlier, so I check which long-lead orders must go out now and tell sales and finance.",
          "**What would you show leaders in the yearly review?** Sellable capacity by site, run-out and decision dates for each case, lead times for new power and equipment, and the decisions due this year.",
          "**You have 100 rack positions, 600 kW of power and 500 kW of cooling, at 8 kW per cabinet. How many cabinets fit?** 62. Space allows 100, power allows 75, and cooling allows 62.5, so I round down. Cooling is the limit. 38 positions and 104 kW of power are stranded."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating drawn power as free capacity. Customers can draw up to their contract at any time, so the gap between drawn and contracted power is a ramp risk, not inventory.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Selling against installed capacity. Installed includes the redundant units, so start from what the hall can carry with its redundancy intact. In a 2N hall, that is one side.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "How many servers fit in a cabinet",
        "p": "A rack unit (1U) is 1.75 inches high. 42U minus 3U for the network leaves 39U, so 19 servers of 2U fit by space. With 8 kW for the cabinet and 0.65 kW per server, 12 fit by power. The smaller number counts: 12, limited by power. Round down, and name the limit and what is left over.",
        "tier": "more"
      },
      {
        "h": "Power per rack",
        "p": "In Uptime Institute's 2026 survey, the average of each site's most common power per rack passed 11 kW for the first time (9 kW in 2025). A few new sites with more than 30 kW per rack pull it up: without them it is 7.8 kW. The most common band is still 4 to 5 kW.",
        "tier": "more"
      },
      {
        "h": "Colocation words",
        "p": "A cabinet is one lockable rack, usually sold with a power commitment. A cage is a closed area for several cabinets, often with mesh walls. A suite is a private room, usually larger than a cage. Carriers and tenants connect in the meet-me room. A cross connect has two ends, the A-side and the Z-side, each with a demarcation point for tests. A letter of authorization (LOA) is the permission of the company at the far end to connect a cable to its panel. A cross connect to another company's building needs one. Remote hands is work by the provider's technicians, such as racking a server or reseating a cable.",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Sellable power = usable capacity (redundancy intact) − safety margin − contracted power. Never sell installed capacity.</li>\n            <li>A hall has five limits: space, power, power distribution, cooling, cooling distribution. The first to run out strands the rest.</li>\n            <li>Decision date = run-out date − lead time for new capacity. Show a low, base and high case.</li>\n            <li>Flat-rate power bills the committed kW; metered power bills the kWh used. MRC is monthly, NRC is one time.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">Capacity analysts need all of it. A logistics planner can use the run-out date and the decision date. The question about 100 rack positions is for program managers too.</p>\n\n        <h3>The capacity stack <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Installed</td><td>Everything in place, including redundant units</td></tr>\n          <tr><td>Usable</td><td>What can be carried with redundancy intact: one side of 2N</td></tr>\n          <tr><td>Safety margin</td><td>Kept unused on purpose. Schneider Electric calls 10% to 20% typical, 30% or more with weak change control</td></tr>\n          <tr><td>Contracted</td><td>Reserved by customers and drawable at any time</td></tr>\n          <tr><td>Drawn</td><td>What the meters show; usually below contracted</td></tr>\n          <tr><td>Sellable</td><td>Usable − margin − contracted</td></tr>\n        </table></div>\n        <div data-diagram=\"capacity-stack\"></div>\n        <p><b>Worked example.</b> A 2N hall has 2,000 kW installed, so 1,000 kW usable. With a 15% margin, 850 kW can be committed. Customers have contracted 700 kW, so 150 kW is sellable, even if the meters show only 450 kW drawn.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How much capacity can you still sell in this hall?</b></p>\n          <p>I start from installed capacity and walk down. Installed is everything in place, including the redundant units. Usable is what the hall can carry with its redundancy intact, so in a 2N hall it is one side. Then I hold back a safety margin, often 10 to 20 percent, and more if change control is weak. Then I subtract what customers have contracted, because they can draw up to their contract at any time. What is left is sellable. For example, 2,000 kW installed in a 2N hall gives 1,000 kW usable. A 15 percent margin leaves 850 kW. With 700 kW contracted, 150 kW is sellable, even if the meters show only 450 kW drawn. I never sell against the meters, because the gap between drawn and contracted is a ramp risk, not free inventory.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Installed capacity</b>: everything in place, including redundant units. <b>Usable capacity</b>: what can be carried with redundancy intact; one side of 2N. <b>Safety margin</b>: capacity kept free on purpose, often 10% to 20%. <b>Contracted capacity</b>: what customers reserved and may draw at any time. <b>Drawn power</b>: what the meters show; usually below contracted. <b>Sellable capacity</b>: usable minus margin minus contracted.</p>\n\n        <h3>Four kinds of excess capacity <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Spare</td><td>Can be used now for new equipment</td></tr>\n          <tr><td>Idle</td><td>Held for the maximum draw that installed equipment could reach</td></tr>\n          <tr><td>Safety margin</td><td>Kept free on purpose</td></tr>\n          <tr><td>Stranded</td><td>Cannot be used because another limit ran out, such as cooling</td></tr>\n        </table></div>\n        <div data-diagram=\"capacity-limits\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is stranded capacity, and what do you do about it?</b></p>\n          <p>Stranded capacity is capacity you cannot use because another limit ran out first. A hall has five limits: space, power, power distribution, cooling and cooling distribution. If cooling is 94 percent loaded, the free power and the free floor space in that hall are stranded, because more load would overheat it. Stranded is one of four kinds of excess capacity. Spare capacity can be used now. Idle capacity is held for the maximum draw that installed equipment could reach. The safety margin is kept free on purpose. To free stranded capacity, I find the limit that binds first and ask what it costs to lift it, for example more cooling units, aisle containment, a new power panel, or moving dense racks to another room. Then I compare that cost with the revenue the stranded capacity could earn.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Spare capacity</b>: can be used now for new equipment. <b>Idle capacity</b>: held for the maximum draw that installed equipment could reach. <b>Safety margin</b>: kept free on purpose. <b>Stranded capacity</b>: cannot be used because another limit, such as cooling, ran out first. <b>Binding limit</b>: the first of the five limits to run out; it sets how much more the hall can take.</p>\n\n        <h3>Forecasting a run-out date <span class=\"tier tier-more\">More important</span></h3>\n        <p>A forecast is only as good as the inventory under it, so start there.</p>\n        <ol>\n          <li><b>Fix the inventory.</b> Compare the floor plans and the single-line diagram with the capacity records and the customer contracts. Every cabinet and circuit should be counted once and tied to its power source.</li>\n          <li><b>Near term, about 6 months:</b> signed contracts, each customer's ramp schedule, and the sales pipeline weighted by how likely each deal is to close.</li>\n          <li><b>Longer term, 18 months to 3 years:</b> the trend and the seasonality of past bookings. Show a low, a base and a high case, not one number.</li>\n          <li><b>Run-out date for each limit:</b> months left = sellable kW ÷ monthly growth, worked out for space, power and cooling. The first limit to run out sets the date.</li>\n          <li><b>Decision date:</b> run-out date − lead time for new capacity.</li>\n        </ol>\n        <p><b>Worked example.</b> 240 kW sellable at 30 kW a month gives 8 months. If new capacity takes 6 months, decide by month 2. At 20 kW a month it is 12 months; at 40 kW a month it is 6 months, so the decision is due now.</p>\n        <p>A capacity dashboard shows sellable capacity by hall, the run-out and decision dates for each case, and the date of the data.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you forecast when a site runs out of capacity?</b></p>\n          <p>First I make sure the inventory is right. I compare the floor plans and the single-line diagram with the capacity records and the customer contracts, so every cabinet and circuit is counted once and tied to its power source. Then I forecast at two horizons. For the next six months, I use signed contracts, each customer's ramp schedule and the sales pipeline weighted by stage. For eighteen months to three years, I use the trend and seasonality of past bookings, and I show a low, base and high case instead of one number. For each case I find the run-out date for space, power and cooling, because the first limit reached strands the rest. The decision date is the run-out date minus the lead time for new capacity. My dashboard shows sellable capacity by hall, both dates, and the date of the data.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Single-line diagram</b>: a simple drawing of the power system; one line stands for several conductors, and symbols show breakers, transformers and switchgear. <b>Space and power inventory</b>: the record of every cabinet, cage and circuit and what is committed on it. <b>Ramp schedule</b>: when a customer plans to grow from its first draw to its full contract. <b>Weighted pipeline</b>: each possible deal's size times the chance that it closes. <b>Run-out date</b>: when the first limit runs out at the forecast growth. <b>Decision date</b>: the run-out date minus the lead time for new capacity.</p>\n\n        <h3>Which runs out first: power or space? <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Break-even density</td><td>Sellable power ÷ cabinets. A hall with 1,200 kW and 400 cabinets breaks even at 3 kW per cabinet</td></tr>\n          <tr><td>Denser customers</td><td>At 4 kW a cabinet, power runs out at 1,200 ÷ 4 = 300 cabinets, and 100 cabinets are stranded</td></tr>\n          <tr><td>Lighter customers</td><td>At 2.5 kW a cabinet, space runs out first: 400 × 2.5 = 1,000 kW, and 200 kW are stranded</td></tr>\n          <tr><td>With growth</td><td>600 kW and 200 cabinets left, bookings of 10 cabinets a month at 4 kW (40 kW). Power lasts 600 ÷ 40 = 15 months, space 200 ÷ 10 = 20 months, so power sets the date at 15 months</td></tr>\n          <tr><td>Cooling</td><td>Check it the same way, in kW per hall and per row. A row that cannot cool its racks strands both its space and its power</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Which runs out first in a hall, power or space?</b></p>\n          <p>It depends on the density of what customers install, so I compare it with the hall's break-even density, which is sellable power divided by cabinets. A hall with 1,200 kilowatts and 400 cabinets breaks even at 3 kilowatts a cabinet. If customers average 4, power runs out at 300 cabinets and the last 100 are stranded. If they average 2.5, space runs out at 400 cabinets with 200 kilowatts unused. With growth I do it per limit: with 600 kilowatts and 200 cabinets left, and bookings of 10 cabinets a month at 4 kilowatts each, power lasts 15 months and space 20, so power sets the date. I check cooling the same way, by hall and by row. The limit that runs out first strands the others, so the plan is to sell into whichever one is left over, for example lighter customers in a hall that is short of power.</p>\n        </div>\n\n        <h3>Follow-up chain: power or space <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Which runs out first in a hall, power or space? <strong>You say:</strong> It depends on the density customers install. I compare it with the break-even density, sellable power divided by cabinets: 1,200 kW over 400 cabinets is 3 kW a cabinet.</li>\n          <li><strong>Then:</strong> Customers average 4 kW. What happens to the rest of the hall? <strong>You say:</strong> Power runs out at 300 cabinets, so 100 cabinets would be stranded. To avoid that, I would sell part of the remaining power to lighter loads, such as network or storage cabinets, price power and space separately so that dense customers pay for the power they take, and ask engineering whether more power can be added to that hall, at what cost and how soon.</li>\n          <li><strong>Then:</strong> How do you know the 4 kW is real? <strong>You say:</strong> I compare contracted power with what the meters show for each customer over several months. Most customers draw below their contract, so I check whether the hall is sold out on contracts or truly full on load. I don't sell the gap, because customers can draw up to their contract at any time, but it shows how urgent new capacity is.</li>\n        </ol>\n\n        <h3>Capacity reviews across horizons <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Horizon</th><th>What is reviewed</th><th>Inputs</th></tr>\n          <tr><td>Weekly or monthly, 0 to 6 months</td><td>Installs due, circuits near their limit, hot spots, orders for parts</td><td>Signed contracts, ramp schedules, metered load</td></tr>\n          <tr><td>Quarterly, 6 to 18 months</td><td>Which halls run out and when, fit-outs to start, equipment to order</td><td>Bookings trend, the pipeline weighted by stage, lead times</td></tr>\n          <tr><td>Yearly, 18 months to 3 years or more</td><td>New halls or buildings, land, utility power requests</td><td>Low, base and high cases; utility and equipment lead times</td></tr>\n        </table></div>\n        <h3>Follow-up chain: capacity reviews <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How would you run capacity reviews across different time horizons? <strong>You say:</strong> Three rhythms: a monthly operational review of installs and circuits near their limit, a quarterly review of run-out and decision dates by hall, and a yearly review of new buildings and utility power, each with its own inputs.</li>\n          <li><strong>Then:</strong> What would you show leaders in the yearly review? <strong>You say:</strong> Sellable capacity by site, the run-out and decision dates for the low, base and high cases, the lead times for new power and equipment, and the decisions due this year.</li>\n          <li><strong>Then:</strong> Bookings come in 50% above plan this quarter. What changes? <strong>You say:</strong> I rerun the cases with the new rate. The run-out and decision dates move earlier, so I check which long-lead orders must go out now and tell sales and finance the new dates.</li>\n        </ol>\n\n        <h3>Colocation pricing <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Four parts</td><td>Space, power, connectivity and services. Power is often the largest part</td></tr>\n          <tr><td>Flat-rate power</td><td>Billed on committed kW, whatever is drawn</td></tr>\n          <tr><td>Metered power</td><td>Billed on kWh used</td></tr>\n          <tr><td>MRC and NRC</td><td>Monthly recurring and one-time charges. 2 MW at $150 per kW per month = $300,000 MRC</td></tr>\n          <tr><td>Cross connect</td><td>A cable inside the building that links a customer to a carrier, a cloud or another customer. Usually a one-time installation fee and a monthly fee. At Equinix, interconnection was 19% of recurring revenue in 2025</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How is colocation priced?</b></p>\n          <p>Colocation is priced as space, power, connectivity and services, and power is often the largest part. Power is billed in one of two ways. With flat-rate power, the customer pays every month for the kilowatts it committed, whatever it draws. With metered power, the customer pays for the kilowatt-hours it actually used. Charges are split into monthly recurring charges, called MRC, and one-time non-recurring charges, called NRC, such as installation. For example, 2 megawatts at 150 dollars per kW per month is 300,000 dollars of MRC. Cross connects, the cables that link a customer to a carrier or another customer in the building, usually carry an installation fee and a monthly fee. They are a real revenue line: at Equinix, interconnection was 19 percent of recurring revenue in 2025.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Flat-rate power</b>: billed on the committed kW every month, whatever is drawn. <b>Metered power</b>: billed on the kWh used. <b>MRC</b>: monthly recurring charge. <b>NRC</b>: non-recurring charge, paid once, such as installation. <b>Cross connect</b>: a cable inside the building that links a customer to a carrier, a cloud or another customer. <b>Committed kW</b>: the power in the contract; the customer may draw up to it at any time.</p>\n\n        <h3>Lease types and deal sizes <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Retail</td><td>Cabinets and cages, short terms, higher price per kW</td></tr>\n          <tr><td>Wholesale</td><td>About 5 to 40 MW blocks, longer leases, lower price per kW</td></tr>\n          <tr><td>Hyperscale</td><td>About 40 to 100+ MW for one tech tenant, often a powered shell or built to suit</td></tr>\n          <tr><td>NNN</td><td>Triple net: the tenant pays rent plus taxes, insurance, maintenance, and utilities</td></tr>\n        </table></div>\n\n        <h3>Market figures <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p class=\"small\">CBRE reported Northern Virginia vacancy at 0.24% in H1 2026, with power delivery timelines constraining supply. Figures like this change every half year, so quote one only with its date.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Treating drawn power as free capacity. Customers can draw up to their contract at any time; the gap between drawn and contracted is a ramp risk, not inventory.</p>\n        </div>\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://investor.equinix.com/sec-filings/all-sec-filings/content/0001101239-26-000030/february112026pressrelease-.htm\" target=\"_blank\" rel=\"noopener\">Equinix results for 2025</a>, <a href=\"https://www.vertiv.com/en-us/about/news-and-insights/articles/educational-articles/what-is-a-single-line-diagram/\" target=\"_blank\" rel=\"noopener\">Vertiv, what is a single-line diagram</a>, <a href=\"https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI\" target=\"_blank\" rel=\"noopener\">CoreSite capacity analyst posting</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A hall has free power and space, but cooling is 94% loaded. What is the free power called?</summary><p class=\"ans\">Stranded capacity: blocked by the cooling limit.</p></details>\n        <details><summary>What is the difference between flat-rate and metered power?</summary><p class=\"ans\">Flat-rate bills the committed kW every month; metered bills the kWh used.</p></details>\n        <details><summary>How do you turn a run-out date into a decision date?</summary><p class=\"ans\">Subtract the lead time to deliver new capacity.</p></details>\n        <details><summary>What do you check before you trust a capacity forecast?</summary><p class=\"ans\">The inventory: floor plans and the single-line diagram must agree with the capacity records and the contracts.</p></details>\n        <details><summary>A hall has 1,200 kW and 400 cabinets. At 4 kW a cabinet, what runs out first?</summary><p class=\"ans\">Power, at 300 cabinets; 100 cabinets are stranded.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"capacity\" href=\"quiz.html?topics=capacity&amp;count=all&amp;start=1\">Quiz me on capacity <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-capacity\"></div>\n"
  },
  {
    "id": "dcc-proc",
    "title": "Procurement and sourcing",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement",
      "vendors"
    ],
    "order": 4,
    "from": "datacenter-ops-prep/cheatsheet.html#proc",
    "sub": "From the requirement to the paid invoice: choosing RFI, RFQ or RFP, comparing bids, contract terms, and paying.",
    "when": "About 55 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "check": [
      {
        "q": "Why do owners buy generators themselves under OFCI?",
        "a": "To order long-lead equipment early, standardize across sites, and use volume. The owner then carries the delivery risk."
      },
      {
        "q": "Are liquidated damages a penalty?",
        "a": "No. They are a pre-agreed estimate of the damage from delay, used when the real damage is hard to prove."
      },
      {
        "q": "A quote is $12.40 per box of 10. The draft PO says 500 cables at $12.40 each. What is wrong?",
        "a": "The unit of measure: 500 cables are 50 boxes, $620, not $6,200."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Walk me through how you would source a new item.",
        "p": "I start with the requirement, written with engineering: the specification, the quantity, the need date and the site. I set the evaluation criteria and weights before any bids arrive. If the specification is fixed, I send a request for quotation; if the solution is open, I send a request for proposal. Then I level the bids to the same scope, compare total cost of ownership, negotiate, award, and track the date the supplier confirmed.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The requirement comes first, written with engineering: the specification, quantity, need date and site.",
          "A request for information (RFI) finds capable suppliers when the market is not known.",
          "The criteria and their weights are set before bids arrive, so the choice cannot be bent to fit a favorite.",
          "Bids are leveled to the same scope and compared on total cost of ownership, not on price alone.",
          "After award, the purchase order goes out, the confirmed date is tracked, and the supplier is scored."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Three bids came in. How do you pick one?** I level them to the same scope, compare total cost of ownership, and score them against the weights set earlier. Then I write a recommendation with numbers and risks.",
          "**An invoice is on hold. What do you do?** I compare the purchase order, the receipt and the invoice, and find the record that is wrong. Then I correct that record and note why.",
          "**How do you keep track of hundreds of open purchase orders?** One open-order report sorted by confirmed date against need date. I chase missing acknowledgments, check what is due soon each week, and escalate late lines by impact.",
          "**Your manager asks you to skip the quotes for a supplier they like. What do you do?** I invite that supplier into the quote round. If there is a real reason for one source, I write a single-source justification and get it approved.",
          "**What changes when you buy for a government contract?** I have to show in the file that each price is fair and reasonable. Price analysis looks at the whole price, for example against other bids or an earlier price. Cost analysis looks at its parts: labor, material, overhead and profit. When the government itself buys goods, it needs no second quote up to $15,000 if the price looks reasonable, and a simplified process is enough up to $350,000. By law, in a Defense contract made after June 30, 2026, a supplier above $10 million also certifies its cost data if the main contractor had to, unless there was competition or it sells a commercial product."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Ranking raw bid totals. A bid can be cheapest only because it left out freight or startup, or because its equipment uses more power for ten years.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Changing the purchase order just to make an invoice pass. The error may be in the invoice or the receipt. Fix the record that is wrong and note why, so the audit trail stays clear.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Calling a supplier a sole source because you chose only one. Sole source means only one supplier can meet the need. Choosing one when others exist is single sourcing.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>RFI to learn the market. RFQ to price a fixed specification. RFP to compare proposals on more than price.</li>\n            <li>Set the evaluation weights before bids arrive. Level the bids to the same scope, then compare total cost of ownership.</li>\n            <li>On equipment and construction buys, know OFCI, change orders, back charges and liquidated damages.</li>\n            <li>Pay only on a three-way match: the PO, the receipt and the invoice agree.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for every buying role: buyers, procurement agents, supply chain specialists and site procurement managers.</p>\n\n        <h3>The sourcing cycle <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li>Define the requirement with engineering: specification, quantity, need date, site.</li>\n          <li>Research the market. Send an RFI to find capable suppliers.</li>\n          <li>Set the evaluation criteria and their weights before any bids arrive.</li>\n          <li>Send an RFQ if the specification is fixed, or an RFP if the solution is open.</li>\n          <li>Level the bids and evaluate them on TCO and the criteria.</li>\n          <li>Negotiate, award and sign: price, dates, warranty, liquidated damages.</li>\n          <li>Issue the PO, track the date the supplier confirmed, manage change orders, and score the supplier.</li>\n        </ol>\n        <div data-diagram=\"proc-cycle\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through how you would source a new item.</b></p>\n          <p>I start with the requirement, written with engineering: the specification, the quantity, the need date and the site. If I do not know the market, I send a request for information to find capable suppliers. Before any bids arrive, I set the evaluation criteria and their weights, so the choice cannot be bent to fit a favorite. If the specification is fixed, I send a request for quotation and compare price and terms. If the solution is open, I send a request for proposal and judge the proposals on more than price. When the bids come back, I level them to the same scope and compare total cost of ownership. Then I negotiate, award and sign, with the price, dates, warranty and any liquidated damages written down. After award, I issue the purchase order, track the date the supplier confirmed, and score the supplier.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>RFI</b>: request for information; learns who can supply and roughly at what price, with no award intended. <b>RFQ</b>: request for quotation; asks for prices on a fixed specification. <b>RFP</b>: request for proposal; asks for proposals that are judged on more than price. <b>Evaluation criteria</b>: the factors and weights set before bids arrive. <b>Purchase order (PO)</b>: the buyer's order to the supplier; a contract forms when the supplier accepts it. <b>Acknowledged date</b>: the delivery date the supplier confirmed on the PO.</p>\n\n        <h3>Comparing bids: leveling, total cost and scorecards <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Bid leveling</td><td>Adjusting bids to the same scope: freight, startup, spares, warranty, exceptions</td></tr>\n          <tr><td>TCO</td><td>Price + freight + installation + energy + maintenance + end of life. For a 1,000 kW UPS load, 97% instead of 95% efficiency is worth about $15,000 a year at $0.08 per kWh. Compare efficiency at the load you expect, because UPS efficiency falls at light load</td></tr>\n          <tr><td>Landed cost</td><td>For suppliers in different places: price + freight + duty + fees per unit, plus the stock a longer lead time ties up. A worked comparison of three suppliers is in <a href=\"guide.html?role=dc-capacity#dcc-freight\">Freight cost analysis</a></td></tr>\n          <tr><td>Weighted scorecard</td><td>Criteria with weights set before the bids arrive. Each bid's score is the sum of weight × rating</td></tr>\n          <tr><td>Supplier scorecard</td><td>After award: on-time in-full, quality, cost, responsiveness, safety, measured against the dates the supplier confirmed</td></tr>\n          <tr><td>Sole source</td><td>Only one supplier can meet the need; document why. Choosing one supplier when others exist is single sourcing</td></tr>\n        </table></div>\n        <div data-diagram=\"proc-tco\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Three bids came in. How do you pick one?</b></p>\n          <p>First I level the bids, so that they cover the same scope. One bid may include freight and startup while another leaves them out, or quotes a different model. I add the missing items at an estimate or ask the supplier to clarify, and I list every exception to the specification. Then I compare total cost of ownership, not the price alone: purchase price, freight, installation, energy, maintenance and end of life. On a UPS, two points of efficiency can be worth more over ten years than the price gap, and I compare efficiency at the load we expect. Then I score each bid against the weights we set before the bids arrived, such as cost, lead time, quality and past delivery. I write the recommendation with the numbers, and I name any risk, such as a single source.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Bid leveling</b>: adjusting bids to the same scope before comparing them. <b>TCO</b>: total cost of ownership; price plus freight, installation, energy, maintenance and end of life. <b>Weighted scorecard</b>: criteria with weights set before bids arrive; a bid's score is the sum of weight × rating. <b>Supplier scorecard</b>: measures a supplier after award, against the dates it confirmed. <b>Sole source</b>: only one supplier can meet the need. <b>Single sourcing</b>: choosing one supplier on purpose when others exist.</p>\n\n        <h3>Contract terms on equipment and construction buys <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>OFCI</td><td>Owner furnished, contractor installed: the owner buys, the contractor installs. Used for long-lead switchgear, generators, transformers, UPSs and cooling, so the owner can order early and standardize</td></tr>\n          <tr><td>Change order</td><td>A written change to the contract's scope, price or schedule</td></tr>\n          <tr><td>Back charge</td><td>A cost charged back to a supplier for work the buyer did or fixed because of them</td></tr>\n          <tr><td>Liquidated damages</td><td>A pre-agreed amount per day of delay, used when the damage from delay is real but hard to prove. Not a penalty</td></tr>\n        </table></div>\n        <p class=\"small\">The bid cycle on construction projects, with bid packages, addenda, tabulations and retainage, is in <a href=\"guide.html?role=dc-capacity#dcc-bids\">Construction bids and subcontracts</a>.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Why would a data center owner buy the switchgear itself, and how do you protect the schedule?</b></p>\n          <p>Under OFCI, owner furnished and contractor installed, the owner buys the long-lead equipment, such as switchgear, generators, transformers, UPS systems and chillers, and the contractor installs it. The owner does this to order early, sometimes before a contractor is even chosen, to use one standard design across sites, and to buy in volume. The trade-off is that the owner now carries the delivery risk, so the contract must protect the date. I write the delivery date into the order and track the confirmed ship date every week. I add liquidated damages: a fixed amount per day of delay, agreed in advance, because the real damage of a late generator is hard to prove. They are not a penalty. Any change to scope, price or date goes through a written change order before the work starts, and extra work a supplier causes comes back as a back charge.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>OFCI</b>: owner furnished, contractor installed; the owner buys, the contractor installs. <b>CFCI</b>: contractor furnished, contractor installed. <b>Liquidated damages</b>: an amount per day of delay agreed in advance, used when the real damage is hard to prove; not a penalty. <b>Change order</b>: a written change to the contract's scope, price or schedule. <b>Back charge</b>: a cost charged back to a supplier for work the buyer did or fixed because of them.</p>\n\n        <h3>Purchase to pay <span class=\"tier tier-more\">More important</span></h3>\n        <p>Requisition, approval, PO, supplier acknowledgment, receipt, invoice, three-way match, payment. A requisition is an internal request to buy; the PO is the order sent to the supplier. A mismatch is held and resolved by correcting whichever record is wrong.</p>\n        <div data-diagram=\"proc-match\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>An invoice is on hold. What do you do?</b></p>\n          <p>A three-way match compares the purchase order, the receiving record and the invoice. If all three agree on the item, the quantity and the price, the invoice is paid. If not, it is held. First I find which record is wrong. If the supplier billed 10 units but we received 8, I check with receiving whether two more arrived. If they did not, I ask the supplier for a credit or a corrected invoice for 8. If the invoice price is higher than the PO price, I check whether a change order raised it. If no change order did, I ask the supplier to correct the invoice. I never change the PO just to make the invoice pass. I fix the record that is wrong and note why, so the audit trail is clear and the supplier is paid on time.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Purchase requisition</b>: an internal request to buy, approved inside the company. <b>Purchase order</b>: the order sent to the supplier; a commitment once accepted. <b>Receiving record</b>: what the dock logged as arrived. <b>Three-way match</b>: pay only when the PO, the receipt and the invoice agree. <b>Invoice hold</b>: payment stopped until a mismatch is fixed. <b>Procure to pay</b>: the steps from requisition through approval, PO, receipt, invoice and match to payment.</p>\n\n        <p><b>Tracking open orders.</b> With many POs open at once, keep one open-order report and work it on a fixed rhythm:</p>\n        <ul>\n          <li>Sort the open lines by confirmed date, with the need date beside it, so any line that will arrive after it is needed stands out.</li>\n          <li>Chase every PO the supplier has not acknowledged within a few days. An unconfirmed date is a guess.</li>\n          <li>Each week, check the lines due in the next few weeks with the supplier, and record each changed date on the PO.</li>\n          <li>Escalate a past-due line by its impact: first the ones that would stop a line or a site, with the options, as in <a href=\"guide.html?role=dc-capacity#dcc-mrp\">MRP, shortages and expediting</a>.</li>\n        </ul>\n        <p><b>Checking a PO before it goes out.</b> Compare it with the requisition and the quote or contract: supplier and address, part number and revision, quantity and unit of measure, unit price, delivery date and ship-to address, Incoterm or freight terms, payment terms, tax, and the approvals its value needs. A price for a box of 10 entered as a price per unit is a classic error.</p>\n        <h3>Follow-up chain: purchase to pay <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> An invoice is on hold. What do you do? <strong>You say:</strong> I compare the PO, the receipt and the invoice, find the record that is wrong, and fix that one: a credit or corrected invoice from the supplier, or a corrected receipt, never a PO changed just to pass the match.</li>\n          <li><strong>Then:</strong> How do you keep track of hundreds of open POs? <strong>You say:</strong> One open-order report sorted by confirmed date against need date, a chase on missing acknowledgments, a weekly check of what is due soon, and escalation by impact.</li>\n          <li><strong>Then:</strong> How do you catch errors before a PO goes out? <strong>You say:</strong> I check it against the requisition and the quote: supplier, part and revision, quantity and unit of measure, price, date, ship-to, terms and approvals. Unit of measure and a price per pack entered as a price per unit are common errors.</li>\n        </ol>\n        <h3>Ethics: quotes, gifts and conflicts of interest <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small\">Less important: no dated candidate report asks about it, but one vendor question list for buyers and one undated report do: a manager who wants to skip the quotes for a supplier they like, a gift or a dinner from a supplier, and a vendor who wants to meet away from the office. Show three things: you know the rule, you follow your employer's written policy, and you can say no without damaging the relationship. Read the employer's purchasing policy and code of conduct before the interview; the limits are theirs, not general ones.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Skipping quotes</td><td>A typical purchasing policy requires competing quotes or bids above a set dollar amount, and allows one supplier without them only with a written reason that an approver signs, such as the only qualified source or a part that must match what is installed. A manager liking a supplier is not such a reason. In federal buying the rule is law: a contracting officer may not start sole-source talks without full and open competition unless the justification is written, certified and approved (FAR 6.303-1, or 6.104 in the FAR overhaul text that agencies are adopting)</td></tr>\n          <tr><td>Gifts and meals</td><td>ISM's guidelines: never accept money, loans, credits or preferential discounts; weigh any gift or entertainment carefully even if its value is small, and how often they come; a meal needs a specific business purpose, with its frequency and cost kept low. Employers set their own limits. Federal employees generally may not ask for or accept gifts, meals or entertainment from anyone doing or seeking business with their agency, except as agency rules allow (FAR 3.101-2)</td></tr>\n          <tr><td>Conflicts of interest</td><td>A relative or friend at a bidder, shares in a supplier, a side job: disclose it to your manager in writing, before the decision, and step out of that decision. ISM asks you to avoid even the appearance of a conflict</td></tr>\n          <tr><td>Meeting off site</td><td>A meeting at the vendor's office or over a business meal can be fine if it has a business purpose, your manager knows, and it stays within the gift and meal policy. Never share other bidders' prices or terms: they are confidential</td></tr>\n          <tr><td>Asked to bend a rule</td><td>Say what the policy requires and offer the route that complies. If pressed, take it to the next level of management or the ethics channel, in writing. ISM asks buyers to tell the employer about known or suspected unethical activity</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Your manager asks you to skip the quotes and give the order to a supplier they like. What do you do?</b></p>\n          <p>First I would ask why, because sometimes there is a real reason, such as the only qualified source or a part that must match what is already installed. If there is, I write it down as a single-source justification and get it approved the way our policy requires. If the only reason is that they like the supplier, I would invite that supplier into the quote round, so it can win on price, lead time and quality, and explain that skipping quotes above the limit breaks the policy and would show up in an audit. I would say it calmly and offer to run the quotes quickly. If they still insisted, I would raise it with the next level of management or the ethics line, in writing. A supplier's gift works the same way: I thank them, decline anything above the policy limit, and tell my manager.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Competitive quotes</b>: prices asked from several suppliers for the same need, so the choice can be compared and defended. <b>Single-source justification</b>: the written reason for buying from one supplier without competing quotes, signed by an approver. <b>Conflict of interest</b>: a personal interest, such as family or money, that could sway, or seem to sway, a buying decision. <b>Recuse</b>: to step out of a decision because of a conflict. <b>Gratuity</b>: a gift, favor, meal or entertainment from someone who does business with you.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.ismworld.org/globalassets/pub/docs/210-ethics-book.pdf\" target=\"_blank\" rel=\"noopener\">ISM, Principles and Standards of Ethical Supply Chain Conduct with Guidelines (2026)</a>, <a href=\"https://www.acquisition.gov/far/3.101-1\" target=\"_blank\" rel=\"noopener\">FAR 3.101-1, standards of conduct</a>, <a href=\"https://www.acquisition.gov/far/3.101-2\" target=\"_blank\" rel=\"noopener\">FAR 3.101-2, gratuities</a>, <a href=\"https://www.acquisition.gov/far/6.303-1\" target=\"_blank\" rel=\"noopener\">FAR 6.303-1, justifications for other than full and open competition</a> (6.104 in <a href=\"https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-6\" target=\"_blank\" rel=\"noopener\">the FAR overhaul text, part 6</a>).</p>\n\n        <h3>Certifications and export controls on buyer postings <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small\">Some buying postings prefer a certification, and none of the postings read requires one. CPSM comes from ISM, the Institute for Supply Management, and covers procurement. CSCP and CPIM come from ASCM and cover supply chain and planning. No candidate report found on 2026-12-23 mentions a question about one. If asked, say honestly whether you hold one and what you know of the material.</p>\n        <p class=\"small\">One electronics buyer posting asks the buyer to comply with the ITAR, the US rules on defense articles and their technical data.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Ranking raw bid totals. A bid can be cheapest only because it left out freight or startup, or because its equipment uses more power for ten years.</p>\n        </div>\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://www.acquisition.gov/far/13.004\" target=\"_blank\" rel=\"noopener\">FAR 13.004, quotations and orders</a> (12.201-1(b) in <a href=\"https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-12\" target=\"_blank\" rel=\"noopener\">the FAR overhaul text, part 12</a>), <a href=\"https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies\" target=\"_blank\" rel=\"noopener\">DOE FEMP on efficient UPS systems</a>, <a href=\"https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process\" target=\"_blank\" rel=\"noopener\">CIPS, the procure to pay process</a>, <a href=\"https://www.ismworld.org/certification-and-training/certification/cpsm/\" target=\"_blank\" rel=\"noopener\">ISM, CPSM</a>, <a href=\"https://www.ecfr.gov/current/title-48/section-15.404-3\" target=\"_blank\" rel=\"noopener\">FAR 15.404-3, prices of subcontracts</a>, <a href=\"https://www.ecfr.gov/current/title-48/section-15.404-1\" target=\"_blank\" rel=\"noopener\">FAR 15.404-1, price and cost analysis</a>, <a href=\"https://www.ecfr.gov/current/title-48/section-2.101\" target=\"_blank\" rel=\"noopener\">FAR 2.101, the limits (December 2026)</a>, <a href=\"https://www.ecfr.gov/current/title-48/section-13.203\" target=\"_blank\" rel=\"noopener\">FAR 13.203, micro-purchases</a>, <a href=\"https://www.law.cornell.edu/uscode/text/10/3702\" target=\"_blank\" rel=\"noopener\">10 U.S.C. 3702, certified cost data</a>, <a href=\"https://www.law.cornell.edu/uscode/text/10/3703\" target=\"_blank\" rel=\"noopener\">10 U.S.C. 3703, its exceptions</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>When do you send an RFI rather than an RFP?</summary><p class=\"ans\">When you want market, capability, and price information for planning and do not yet intend to award.</p></details>\n        <details><summary>What three documents does a three-way match compare?</summary><p class=\"ans\">The purchase order, the receiving record, and the invoice.</p></details>\n        <details><summary>Why do owners buy generators themselves under OFCI?</summary><p class=\"ans\">To order long-lead equipment early, standardize across sites, and use volume. The owner then carries the delivery risk.</p></details>\n        <details><summary>Are liquidated damages a penalty?</summary><p class=\"ans\">No. They are a pre-agreed estimate of the damage from delay, used when the real damage is hard to prove.</p></details>\n        <details><summary>A quote is $12.40 per box of 10. The draft PO says 500 cables at $12.40 each. What is wrong?</summary><p class=\"ans\">The unit of measure: 500 cables are 50 boxes, $620, not $6,200.</p></details>\n        <details><summary>A manager wants to skip the quotes for a supplier they like. What is the compliant route?</summary><p class=\"ans\">Invite that supplier into the quote round, or write a single-source justification if a real reason exists, and get it approved.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"procurement\" href=\"quiz.html?topics=procurement&amp;count=all&amp;start=1\">Quiz me on procurement <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-proc\"></div>\n"
  },
  {
    "id": "dcc-supply",
    "title": "Lead times, inventory, and logistics",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply"
    ],
    "order": 5,
    "from": "datacenter-ops-prep/cheatsheet.html#supply",
    "sub": "Lead times, stock levels, and who carries the risk in transit. For buyers, logistics roles and construction procurement.",
    "when": "About 60 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 11,
    "check": [
      {
        "q": "What does an Incoterm not decide?",
        "a": "Title, price, and payment terms."
      },
      {
        "q": "What is the difference between cycle service level and fill rate?",
        "a": "Cycle service level is the chance of no stockout in a cycle; fill rate is the share of demand met from stock."
      },
      {
        "q": "Cost of goods sold $12 million, average inventory $2 million. Turns and days of supply?",
        "a": "6 turns; 365 ÷ 6 = about 61 days."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "When do you order a part, and how much safety stock do you keep?",
        "p": "It depends on the part. For one big item, such as a transformer, I work back from the day it must run: minus commissioning, installation, lead time and a buffer. For parts that I buy again and again, I use a reorder point: what we use during the lead time, plus safety stock. At 6 a day, 10 days and 20 spare, I reorder at 80. I keep more safety stock when demand or delivery varies a lot, or when running out is expensive."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Big item: need date minus commissioning, installation, lead time and a buffer.",
          "Regular part: reorder at the demand during the lead time plus safety stock.",
          "Safety stock = service factor × spread of daily demand × √ lead time in days.",
          "The factor is 1.65 for 95% and 2.33 for 99%. The last percent cost the most.",
          "Confirm the lead time with the factory, and check the ship date every week."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**How do you calculate safety stock?** A factor for the service level, times the standard deviation of daily demand, times the square root of the lead time in days. For 40 a day with a spread of 12, 9 days and 95%, that is 1.65 × 12 × 3, about 60. So I reorder at 40 × 9 + 60 = 420.",
          "**A transformer takes 80 weeks. How do you make sure it arrives in time?** I work back from the date. If the hall must be energized in week 116, with 6 weeks of commissioning and 10 of installation, the order goes out by week 20, or earlier for a buffer. I confirm the lead time with the factory, because published ranges move with the market. Then I check the confirmed ship date every week and raise a slip early, while there is still time to change the plan.",
          "**What does FOB mean, and which Incoterms do you know?** In a US contract, FOB says who carries the risk on the way. With FOB shipping point, it is the buyer, once the carrier has the goods. With FOB destination, it is the seller, until delivery. Incoterms are the international rules: EXW asks the least of the seller, and DDP the most. For a container or a truck I'd use FCA, because FOB under Incoterms is only for ships.",
          "**What if the supplier's lead time varies too?** I add the lead-time spread to the safety stock calculation. It often matters more than demand, so making the supplier reliable can be cheaper than holding stock."
        ]
      },
      {
        "h": "Trap",
        "trap": "Using the standard safety stock formula for spare parts with lumpy demand. It assumes steady demand. For a critical spare, decide from the cost of being without it, often a minimum of one or two on hand.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting a published lead time as a fact. Ranges move with the market, so give the date of the figure and confirm it with the factory.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Mixing the two FOB rules. FOB in a US contract comes from the Uniform Commercial Code. FOB under Incoterms is a sea-only rule, so for a container or a truck, FCA (free carrier) is usually right.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Back-schedule from the need date: order date = need date − commissioning − installation − lead time.</li>\n            <li>Reorder point = demand during lead time + safety stock. If only demand varies, safety stock = z × σd × √L.</li>\n            <li>Incoterms set where risk and cost pass from seller to buyer. They do not set when ownership passes or how the buyer pays.</li>\n            <li>FOB in a US contract (the UCC) and FOB in Incoterms are different rules.</li>\n            <li>Quote lead times with their date, because they change with the market.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">For buyers, logistics roles and construction procurement. Each part below says how much it matters.</p>\n\n        <h3>Long-lead equipment and back-scheduling <span class=\"tier tier-more\">More important</span></h3>\n        <p>Back-schedule from the date the equipment must be working: order date = need date − commissioning − installation − lead time. A hall that must be energized in week 96, with 6 weeks of commissioning, 10 of installation and a 60-week lead time, needs the order by week 96 − 6 − 10 − 60 = week 20.</p>\n        <p>A 2026 CRE Finance Council primer lists transformers at 70 to 100 weeks, switchgear at 52 to 70, generators at 40 to 52, and advanced cooling at 35 to 40. The primer gives no source for these ranges, and lead times move with the market, so treat them as dated examples. A guide by Cushman & Wakefield, reported in August 2026, already has other numbers: pad-mounted transformers 68 to 113 weeks, generators 60 to 100, and medium-voltage switchgear 38 to 63.</p>\n        <div data-diagram=\"supply-leadtime\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A transformer takes 80 weeks. How do you make sure it arrives in time?</b></p>\n          <p>I back-schedule from the date the equipment must be working. I start from the energization date, then subtract commissioning, then installation, then the lead time from order to delivery. The result is the latest date to place the order. For example, if a hall must be energized in week 116, commissioning takes 6 weeks, installation 10, and the transformer 80, the order must go out by week 20. I add a buffer for approvals and shipping, and I confirm the lead time with the factory, because published ranges move with the market. A 2026 industry primer listed transformers at 70 to 100 weeks. After the order goes out, I check the confirmed ship date every week and raise a slip early, while there is still time to change the plan.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Lead time</b>: here, the time from placing the order to delivery; APICS defines it more broadly, from recognizing the need to receiving the goods. <b>Long-lead equipment</b>: items that take most of a year or more to arrive, such as transformers, switchgear and generators. <b>Back-scheduling</b>: working backward from the need date to the latest order date. <b>Need date</b>: when the item must be on site or working. <b>Commissioning</b>: testing that installed equipment works as designed before it carries load.</p>\n\n        <h3>Inventory: reorder point, safety stock and counts <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Reorder point</td><td>6 a day × 10 days + 20 safety stock = 80</td></tr>\n          <tr><td>Safety stock</td><td>Extra stock against variation in demand or lead time</td></tr>\n          <tr><td>EOQ</td><td>Rarely asked; know what it balances. √(2 × 250,000 × 150 ÷ 12) = 2,500 units, 100 orders a year</td></tr>\n          <tr><td>ABC</td><td>A items: 10% to 20% of items, 50% to 70% of spend. Control them most</td></tr>\n          <tr><td>Cycle counting</td><td>Count part of the stock on a rolling schedule; A items most often</td></tr>\n        </table></div>\n        <div data-diagram=\"supply-reorder\"></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you decide when to reorder a spare part?</b></p>\n          <p>I use a reorder point. It is the demand expected during the supplier's lead time, plus safety stock. If we use 6 rack PDUs a day and the lead time is 10 days, demand during the lead time is 60. With 20 units of safety stock, I reorder when stock falls to 80. Safety stock covers variation: a busy week, or a supplier who ships late. The more the demand or the lead time varies, and the less we can accept running out, the more safety stock we hold. How much to order each time is a separate question. The economic order quantity balances the cost of placing orders against the cost of holding stock. I also sort parts by value with ABC analysis and count the A items most often, so the records stay right.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Reorder point</b>: demand during lead time plus safety stock; order when stock falls to it. <b>Safety stock</b>: extra stock beyond average demand during the lead time, to cover variation. <b>EOQ</b>: economic order quantity, √(2DS ÷ H); balances ordering cost against holding cost. <b>ABC analysis</b>: sorting items by value; A items are about 10% to 20% of items but 50% to 70% of value. <b>Cycle counting</b>: counting part of the stock on a rolling schedule instead of all of it at once.</p>\n\n        <h3>Safety stock from a service level <span class=\"tier tier-more\">More important</span></h3>\n        <p>Safety stock grows with how much demand varies, how much the lead time varies, and how rarely you accept running out. Use the same time unit for demand and lead time, such as days.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Demand varies, lead time fixed</td><td>Safety stock = z × σd × √L. σd is the standard deviation of daily demand, L the lead time in days</td></tr>\n          <tr><td>Example</td><td>Average 40 a day, σd 12, L 9 days, 95% (z 1.65): 1.65 × 12 × 3 = 59.4, so 60. Reorder point = 40 × 9 + 60 = 420</td></tr>\n          <tr><td>Both vary</td><td>σ over the lead time = √(L × σd² + d² × σL²), where d is average daily demand and σL the standard deviation of the lead time. Safety stock = z × that σ</td></tr>\n          <tr><td>Example</td><td>Same item, σL 2 days: √(9 × 144 + 1,600 × 4) = √7,696 = 87.7. Safety stock = 1.65 × 87.7 = 145; reorder point = 360 + 145 = 505</td></tr>\n          <tr><td>What it shows</td><td>Here the lead time spread adds far more than the demand spread. A supplier who ships within a day either way (σL 1) cuts safety stock to 1.65 × √2,896 = 89</td></tr>\n          <tr><td>z values</td><td>Cycle service level 90%: 1.28; 95%: 1.65; 99%: 2.33. From 95% to 99% raises safety stock by about 41% (2.33 ÷ 1.65)</td></tr>\n          <tr><td>Average inventory</td><td>About order quantity ÷ 2 + safety stock, so every unit of safety stock is carried, and paid for, all year</td></tr>\n          <tr><td>With a forecast</td><td>Strictly, σ is the error of the forecast over the lead time, not of demand. Most companies use the demand σ because they do not track forecast error at that level of detail</td></tr>\n        </table></div>\n        <p><b>Choosing the service level.</b> Two measures are easy to mix up. Cycle service level is the chance of not running out in a replenishment cycle. Fill rate is the share of demand met from stock on hand. The same stock gives a different number on each, so say which one you mean. Set the level by item: high for items whose stockout stops a line or a customer, such as critical spares or A items with no substitute; lower for cheap items you can get fast. Some companies set it from cost instead, weighing the cost of a stockout against the cost of holding. Each step up costs more than the last.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you set the service level and the safety stock?</b></p>\n          <p>First I agree what service level the item needs, and which measure: the chance of not running out in a cycle, or the share of demand filled from stock. Critical items, such as a spare that stops a line, get a high level; cheap, easy-to-buy items get a lower one. The service level gives me z, for example 1.65 for 95 percent. If only demand varies, safety stock is z times the standard deviation of daily demand times the square root of the lead time in days. If the lead time also varies, I use the combined spread: the square root of lead time times the demand variance, plus average demand squared times the lead-time variance. That often shows the supplier's reliability matters more than demand, so fixing the lead time can be cheaper than holding stock. Then I check the cost: average inventory is about half the order quantity plus the safety stock, and the last few percent of service cost the most.</p>\n        </div>\n        <h3>Follow-up chain: safety stock <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How do you calculate safety stock? <strong>You say:</strong> z times the standard deviation of demand times the square root of the lead time. For 40 a day, a spread of 12 and a 9-day lead time at 95 percent, that is 1.65 times 12 times 3, about 60.</li>\n          <li><strong>Then:</strong> And if the supplier's lead time varies too? <strong>You say:</strong> I add the lead-time spread: the square root of 9 times 144 plus 40 squared times 4, about 88, so safety stock is about 145. The lead time spread is the bigger driver here, so I would work on the supplier's reliability.</li>\n          <li><strong>Then:</strong> How do you choose 95 percent and not 99? <strong>You say:</strong> From what a stockout costs against what the stock costs. Going from 95 to 99 raises safety stock by about 41 percent, so I keep 99 for items whose stockout stops a line or a customer.</li>\n          <li><strong>Then:</strong> Where would regression come in? <strong>You say:</strong> In the forecast. If demand follows a driver, such as active customers, a regression forecast leaves a smaller error, and safety stock should be set from that forecast error, not from the raw demand spread.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Cycle service level</b>: the probability of not running out during a replenishment cycle. <b>Fill rate</b>: the share of demand met from stock on hand. <b>z</b>: the safety factor for a service level, from the normal distribution. <b>σd</b>: standard deviation of demand per period. <b>σL</b>: standard deviation of the lead time. <b>Cycle stock</b>: the stock that comes in with each order and is used up before the next; on average half the order quantity.</p>\n\n        <h3>Turns, days of supply and lumpy demand <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Inventory turns</td><td>Cost of goods sold ÷ average inventory, both at cost. $12 million ÷ $2 million = 6 turns a year</td></tr>\n          <tr><td>Days of supply</td><td>365 ÷ turns = about 61 days. Or average inventory ÷ average daily cost of goods sold</td></tr>\n          <tr><td>Asked to predict turns</td><td>Ask first: which period, inventory at cost or at selling price, an average over the year or the year-end figure, and whether stock in transit or on consignment counts</td></tr>\n          <tr><td>Lumpy demand</td><td>Many periods with no demand and uneven sizes when it comes, as with many spare parts. The z × σ formula assumes steady demand and misleads here</td></tr>\n          <tr><td>What to do instead</td><td>Forecast the size and the gap between demands separately (Croston's method), and for a critical spare decide from the cost of being without it, often a minimum of one or two on hand</td></tr>\n          <tr><td>Pooling</td><td>One shared stock for several sites needs less safety stock than one at each. For n sites with the same, independent demand, the total is divided by √n: 4 sites need half as much</td></tr>\n        </table></div>\n        <p class=\"small muted\">Sources for safety stock and inventory measures: <a href=\"https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial\" target=\"_blank\" rel=\"noopener\">NC State SCRC, safety stock and z values</a>, <a href=\"https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf\" target=\"_blank\" rel=\"noopener\">MIT CTL.SC1x key concepts, cycle service level, fill rate and forecast error</a>, <a href=\"https://ocw.mit.edu/courses/esd-260j-logistics-systems-fall-2006/8b53c45fd26ffff706d815131e8d177e_lect11.pdf\" target=\"_blank\" rel=\"noopener\">MIT ESD.260, holding cost of Q ÷ 2 plus safety stock</a>, <a href=\"https://web.stanford.edu/class/msande262/coursework/LectureNotes_14April2004.pdf\" target=\"_blank\" rel=\"noopener\">Stanford MS&amp;E 262, random lead times and pooling</a>, <a href=\"https://openstax.org/books/principles-financial-accounting/pages/10-5-examine-the-efficiency-of-inventory-management-using-financial-ratios\" target=\"_blank\" rel=\"noopener\">OpenStax, inventory turnover and days in inventory</a>, <a href=\"https://otexts.com/fpp3/practical.html#sec-counts\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, Croston's method</a>.</p>\n\n        <h3>Incoterms and FOB: who carries the risk <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Incoterms 2020</td><td>Any mode: EXW, FCA, CPT, CIP, DAP, DPU, DDP. Sea and inland waterway: FAS, FOB, CFR, CIF. EXW puts the least on the seller; DDP the most. Incoterms 2020 is still the current edition. In 2026 the ICC began the revision that will lead to Incoterms 2030, so always name the edition in a contract</td></tr>\n          <tr><td>Not decided</td><td>When title (ownership) passes, the price, and how and when the buyer pays. The sales contract must cover those</td></tr>\n          <tr><td>UCC FOB</td><td>US domestic. FOB shipping point: risk passes to the buyer at the carrier. FOB destination: the seller carries the risk to delivery</td></tr>\n        </table></div>\n        <div data-diagram=\"supply-incoterms\"></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Mixing UCC FOB and Incoterms FOB. Under Incoterms, FOB is a sea-only rule; for a container or a truck, FCA is usually the right choice.</p>\n        </div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is the difference between FOB shipping point and FOB destination?</b></p>\n          <p>In a US domestic contract, FOB comes from the Uniform Commercial Code. With FOB shipping point, the seller's risk and cost end when the goods are handed to the carrier, so the buyer carries the risk in transit. With FOB destination, the seller carries the risk until the goods arrive. International sales use Incoterms from the International Chamber of Commerce, and there FOB is a different rule: it is for sea transport only, and risk passes when the goods are on board the ship. For a container or a truck, FCA is usually the better rule. EXW puts the least on the seller, and DDP the most, including import duties. Incoterms set where risk and cost pass. They do not decide when ownership passes or how the buyer pays, so the sales contract must cover those.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Incoterms</b>: ICC rules that set where risk and cost pass between seller and buyer; 2020 is the current edition. <b>FCA</b>: free carrier; the seller hands the goods to the buyer's carrier; fits containers and trucks. <b>DDP</b>: delivered duty paid; the seller delivers cleared for import, with duties paid. <b>EXW</b>: ex works; the buyer collects at the seller's site and handles nearly everything. <b>UCC FOB</b>: the US domestic rule; FOB shipping point puts transit risk on the buyer, FOB destination keeps it with the seller. <b>Title</b>: ownership of the goods; Incoterms do not decide when it passes.</p>\n\n        <p class=\"small\">Trucking, freight class and accessorial charges are in <a href=\"guide.html?role=dc-capacity#dcc-freight\">Freight cost analysis</a>.</p>\n\n        <h3>Ocean and customs <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Demurrage, detention</td><td>Demurrage: a container left on the terminal past its free time. Detention: keeping the container or other equipment too long. FMC rules treat the two together as charges for the use of marine terminal space or shipping containers, not including freight. The bill has to come within 30 days of the last charge, otherwise you do not have to pay it. Then you have at least 30 days to ask for a reduction, a refund or a waiver</td></tr>\n          <tr><td>HTS</td><td>The 10-digit US import code; the first 6 digits are the international Harmonized System. It sets the normal duty, and the importer is responsible for it. The extra duties of 2025 and 2026 also depend on the country of origin</td></tr>\n          <tr><td>Bill of lading</td><td>The carrier's receipt for the freight. Note any damage on it before signing</td></tr>\n        </table></div>\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://iccwbo.org/wp-content/uploads/sites/3/2026/01/2026_ICC_Global-Policy-Commissions_Workplan.pdf\" target=\"_blank\" rel=\"noopener\">ICC 2026 workplan</a>, <a href=\"https://www.law.cornell.edu/cfr/text/46/545.5\" target=\"_blank\" rel=\"noopener\">46 CFR 545.5</a>, <a href=\"https://www.law.cornell.edu/ucc/2/2-319\" target=\"_blank\" rel=\"noopener\">UCC 2-319</a>, <a href=\"https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf\" target=\"_blank\" rel=\"noopener\">CRE Finance Council primer</a>, <a href=\"https://www.credaily.com/briefs/data-center-construction-costs-jump-21-since-2024/\" target=\"_blank\" rel=\"noopener\">CRE Daily on the Cushman &amp; Wakefield guide, August 2026</a>, <a href=\"https://www.ecfr.gov/current/title-46/part-541\" target=\"_blank\" rel=\"noopener\">46 CFR part 541, bills for demurrage and detention</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A hall must be energized in week 96. Lead time 60 weeks, installation 10, commissioning 6. Latest order week?</summary><p class=\"ans\">96 − 6 − 10 − 60 = week 20.</p></details>\n        <details><summary>What does an Incoterm not decide?</summary><p class=\"ans\">Title, price, and payment terms.</p></details>\n        \n        <details><summary>Average 40 a day, σd 12, a fixed 9-day lead time, z 1.65. Safety stock?</summary><p class=\"ans\">1.65 × 12 × 3 = 59.4, so about 60.</p></details>\n        <details><summary>What is the difference between cycle service level and fill rate?</summary><p class=\"ans\">Cycle service level is the chance of no stockout in a cycle; fill rate is the share of demand met from stock.</p></details>\n        <details><summary>Cost of goods sold $12 million, average inventory $2 million. Turns and days of supply?</summary><p class=\"ans\">6 turns; 365 ÷ 6 = about 61 days.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"supply\" href=\"quiz.html?topics=supply&amp;count=all&amp;start=1\">Quiz me on supply <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-supply\"></div>\n"
  },
  {
    "id": "dcc-analysis",
    "title": "Excel and SQL analysis",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "analysis",
      "sql",
      "excel"
    ],
    "order": 6,
    "from": "datacenter-ops-prep/cheatsheet.html#analysis",
    "sub": "The Excel functions and SQL a screen is likely to touch, how to work a timed Excel test, and how to talk through a case.",
    "when": "About 55 minutes with the quiz and the timed drill",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 13,
    "check": [
      {
        "q": "Why can a VLOOKUP return the wrong row?",
        "a": "Without FALSE it does an approximate match, which needs sorted data."
      },
      {
        "q": "Where does a condition on SUM(kw) go?",
        "a": "In HAVING, because WHERE runs before grouping."
      },
      {
        "q": "What do you do in the first two minutes of a timed Excel test?",
        "a": "Look at the data: count the rows, read the headers, and find blanks, duplicates and numbers or dates stored as text."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which Excel functions do you use most, and why?",
        "p": "I use XLOOKUP, SUMIFS, COUNTIFS and PivotTables most, after I clean the data. XLOOKUP finds a key in one column and returns a value from another, and it matches exactly by default. SUMIFS and COUNTIFS total or count the rows that meet my conditions. A PivotTable gives totals for many groups at once.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I use XLOOKUP for lookups, because it matches exactly by default and can show a value when a key is missing.",
          "If a company still uses VLOOKUP, I add FALSE to get an exact match.",
          "I use SUMIFS for totals with conditions and COUNTIFS for counts with conditions.",
          "I use a PivotTable for totals by many groups, and I refresh it after the data changes.",
          "I first clean extra spaces, numbers stored as text, and duplicates."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What does IFS return when no condition is true, and how do you avoid it?** `#N/A`. End with TRUE and a default value.",
          "**A cell formatted as `0.0,,\"M\"` holds 12,200,000. What does it show, and what does SUM use?** It shows 12.2M; SUM still uses 12,200,000.",
          "**How do you handle a date stored as text?** ISNUMBER tells me whether it is a real date. DATEVALUE turns a text date into a serial number, so sorting and date math work.",
          "**How do you finish a timed Excel test?** With two or three sentences of findings: what the numbers say and what I would do next. I also label every column and note each assumption.",
          "**How do you work a case out loud?** I ask one clarifying question and state my assumptions. I compute, give two or three options with cost, date and risk, and recommend one.",
          "**Have you used VBA?** Say exactly what you did, such as recording a macro that cleans a weekly export. If you have not, say so, and name what you would automate first, starting with the macro recorder.",
          "**What is a PivotTable for, and how do you build one?** It totals a long list by two fields at once, such as spend by supplier and month. Put the supplier in the rows, the month in the columns and the spend in the values, and add a filter for the site. Refresh it after the data changes, and check the grand total against the raw data.",
          "**How do you format numbers for a report?** Thousands separators, the same number of decimals everywhere, and large amounts in millions with one decimal. A format changes only what you see. If the rounded value counts, round in the formula.",
          "**Rate your Excel from 1 to 10.** Give a number with a proof, such as a report that you built with lookups and pivot tables. Then name one thing that you have not used. Avoid 10, because the next question will test it.",
          "**What about Tableau and SAP?** Say what you did with each, or that you have not used it, and tie it to something that you know."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Rounding with a number format and then adding up the shown values by hand. The cells still hold the full values, so Excel's total will not match. Use ROUND when the rounded value counts.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Trusting a total that someone hands you. It can be wrong. Recompute it, and check the row count after every join.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>XLOOKUP for exact lookups with a not-found value; SUMIFS for totals with conditions; a PivotTable for many groups.</li>\n            <li>The test reported most often in this family is a short hands-on Excel task on a data set.</li>\n            <li>In a timed test: look at the data first, build one step at a time, check each total, and end with two or three sentences of findings.</li>\n            <li>SQL: LEFT JOIN keeps every row on the left; WHERE filters rows before grouping, HAVING filters groups after.</li>\n            <li>In a case: clarify, state assumptions, compute, give options with cost and date, recommend.</li>\n          </ul>\n        </div>\n\n        <h3>Excel functions that come up <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>XLOOKUP</td><td><code>=XLOOKUP(key, keys, values, \"not found\")</code>. Exact match by default</td></tr>\n          <tr><td>VLOOKUP</td><td>Defaults to approximate match; add FALSE for exact</td></tr>\n          <tr><td>SUMIFS</td><td><code>=SUMIFS(sum_range, range1, crit1, range2, crit2)</code>. Sum range first</td></tr>\n          <tr><td>COUNTIFS</td><td>Counts the rows that meet every condition, such as late deliveries for one carrier</td></tr>\n          <tr><td>PivotTable</td><td>Totals by group, drill-down, refresh after the source changes</td></tr>\n          <tr><td>TRIM</td><td>Removes extra spaces, a common reason why matching text fails</td></tr>\n          <tr><td>IFERROR</td><td>Traps every error type, so test the known case with IF when you can</td></tr>\n          <tr><td>FORECAST.ETS</td><td>Rarely asked by name. Exponential smoothing with seasonality; FORECAST.LINEAR for a straight line</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Which Excel functions do you use most, and why?</b></p>\n          <p>For lookups I use XLOOKUP. It searches one column and returns another, it matches exactly by default, and I can give it a value to show when a key is missing, so a missing supplier ID shows up instead of breaking the sheet. If a company still uses VLOOKUP, I add FALSE as the last argument, because by default it does an approximate match, which needs sorted data and can return the wrong row. For totals with conditions I use SUMIFS, for example the spend with one supplier in one month; its first argument is the range to add up. For counts I use COUNTIFS, for example late deliveries per carrier. When I need totals for many groups, I use a PivotTable, and I refresh it after the data changes. Before any of that, I clean the data: extra spaces, numbers stored as text, and duplicates.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>XLOOKUP</b>: finds a key in one range and returns the matching value from another; exact match by default. <b>VLOOKUP</b>: the older lookup; approximate match unless the last argument is FALSE. <b>SUMIFS</b>: adds the cells that meet one or more conditions; the sum range comes first. <b>COUNTIFS</b>: counts the rows that meet one or more conditions. <b>PivotTable</b>: summarizes a table by groups; refresh it after the source changes. <b>TRIM</b>: removes the extra spaces that make matching text fail.</p>\n\n        <h3>Logic, number formats and dates <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">In candidate reports for analyst roles, one asks which functions you use, then about VBA and pivot tables, and another asks about number formatting before asking you to rate your Excel. An Excel logic test is reported too.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>IF</td><td>=IF(E2=\"\", \"Open\", IF(E2&gt;D2, \"Late\", \"On time\")) marks a line late when the received date is after the promised date. The first test is for a line that has not arrived: without it, an empty date counts as on time</td></tr>\n          <tr><td>AND, OR</td><td>=IF(AND(E2&gt;D2, F2=\"A\"), \"Escalate\", \"\") flags late A items. AND is TRUE only when every condition is; OR when any one is. Each takes up to 255 conditions</td></tr>\n          <tr><td>Nested IF</td><td>=IF(G2&gt;7, \"Over a week late\", IF(G2&gt;0, \"Late\", \"On time\")), where G2 is days late. Excel allows 64 levels, but Microsoft advises against deep nesting because it is hard to build and check. The first test that is true wins, so put the strictest first</td></tr>\n          <tr><td>IFS</td><td>=IFS(G2&gt;7, \"Over a week late\", G2&gt;0, \"Late\", TRUE, \"On time\"). Up to 127 conditions, in Excel 2019 and later. It returns #N/A when no condition is true, so end with TRUE for the default</td></tr>\n          <tr><td>Bands in a table</td><td>For more than three or four bands, such as discount tiers, put the thresholds in a small sorted table and use an approximate-match lookup. A change is then one cell, not a formula</td></tr>\n          <tr><td>Custom number format</td><td>Up to four sections, positive;negative;zero;text. #,##0 adds thousands separators. A comma after the last digit placeholder divides the display by 1,000, so 0.0,,\"M\" shows 12,200,000 as 12.2M. A format changes only what you see, never the value Excel calculates with</td></tr>\n          <tr><td>Dates stored as text</td><td>Excel stores a real date as a serial number, 1 for 1 January 1900 by default. A date stored as text sorts as text and breaks date math. ISNUMBER tells you which it is; DATEVALUE turns a text date into a serial number</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Rounding with a format and then adding up the shown values by hand. The cells still hold the full values, so the total in Excel will not match. Use ROUND in the formula when the rounded value is what counts.</p>\n        </div>\n        \n\n        <h3>Solver and VBA <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Solver</td><td>An Excel add-in for what-if problems. You set one objective cell to maximize, minimize or reach a value, the decision cells it may change (up to 200), and the constraints. Methods: Simplex LP for linear problems, GRG Nonlinear for smooth nonlinear ones, Evolutionary for the rest. Not in Excel for the web</td></tr>\n          <tr><td>A Solver example</td><td>How many units to ship from each of 3 plants to 4 centers at the least freight cost, with each plant's capacity and each center's demand as constraints. Cost is linear in the units, so Simplex LP fits</td></tr>\n          <tr><td>VBA</td><td>Visual Basic for Applications, the language that automates Office. One of its most common uses is a repetitive task, such as cleaning the same export every week. The macro recorder on the Developer tab writes VBA from your clicks</td></tr>\n          <tr><td>Macro files</td><td>Macros are saved in a macro-enabled file type, not a standard one, and by default Office disables macros and warns you. Do not run a macro from a file you do not trust</td></tr>\n          <tr><td>If you have not used them</td><td>Say so plainly. Then say what problem each one solves and how you would start, which is what the interviewer is checking</td></tr>\n        </table></div>\n\n        <h3>A timed Excel test <span class=\"tier tier-more\">More important</span></h3>\n        <p>About 11 candidate reports, most of them at other employers, describe a short hands-on Excel task for purchasing, logistics and supply chain analyst roles. Most give a data set and ask for lookups, a pivot table, some cleaning and a chart. The length is rarely stated: one was a 30-minute case on two spreadsheets, another about five questions on a laptop. No employer in this family publishes an Excel test, so ask the recruiter what to expect.</p>\n        <ol>\n          <li><b>Look before you build.</b> Count the rows, read the headers, and look for blanks, duplicates, numbers stored as text, and dates stored as text.</li>\n          <li><b>Keep the raw data.</b> Work on a copy or in new columns, so that you can show what you changed.</li>\n          <li><b>One step at a time.</b> Lookups, then totals, then the pivot table, then the chart. Check each result against a total you can see.</li>\n          <li><b>Label everything.</b> Clear column headers, and a short note for every assumption.</li>\n          <li><b>End with findings.</b> Two or three sentences: what the numbers say and what you would do next.</li>\n        </ol>\n        <p><b>A practice drill you can build yourself.</b> Make a table of 200 purchase order lines with supplier, part, order date, promised date, received date, quantity and unit price. Then check each price against a price list with XLOOKUP, total the spend by supplier with SUMIFS, build a pivot table of spend by supplier and month, mark each line late or on time in a new column with IF, work out each supplier's on-time rate from that column with COUNTIFS, draw one chart, and write three sentences of findings. Give yourself 30 minutes.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You have 30 minutes and a spreadsheet of shipments. How do you start?</b></p>\n          <p>First I spend two or three minutes looking at the data. I count the rows, read the headers and look for problems: blanks, duplicates, numbers stored as text, and dates in different formats. I keep the raw data untouched and do my work in new columns or on a copy. Then I build one step at a time: the lookups first, then the totals with SUMIFS, then a pivot table by the two fields the question asks about, and a chart if it helps. After each step I check the result against a total I can see, such as the grand total of the raw data. I label every column and write down each assumption. In the last few minutes I write two or three sentences on what the numbers show and what I would do next, because the reviewer wants to see my reasoning, not only my formulas.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Data cleaning</b>: fixing blanks, duplicates, extra spaces and wrong data types before the analysis. <b>Number stored as text</b>: a value that looks like a number but is text, so SUM and lookups skip it. <b>Helper column</b>: a new column that holds one step of the work, such as a cleaned key. <b>Grand total check</b>: comparing a result with the total of the raw data, to catch lost or double-counted rows. <b>On-time rate</b>: deliveries received by the promised date ÷ all deliveries.</p>\n\n        \n\n        <h3>Working a scenario out loud <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li>Ask one clarifying question: the need date, the budget, or the hard limit.</li>\n          <li>State your assumptions and units.</li>\n          <li>Compute, showing the formula.</li>\n          <li>Give two or three options, each with a cost, a date, and a risk.</li>\n          <li>Recommend one and say what would change your mind.</li>\n        </ol>\n        <p class=\"small\">For supply chain cases, with a checklist of what panels say candidates miss and three timed practice cases with model answers, see <a href=\"guide.html?role=dc-capacity#dcc-case\">Supply chain cases out loud</a>.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through how you would answer a case.</b></p>\n          <p>I work a case in five steps. First I ask one clarifying question about what matters most, such as the need date, the budget or the hard limit. Second I state my assumptions and units out loud, so the interviewer can correct me early. Third I compute and show the formula, for example months left equals sellable kilowatts divided by monthly growth. Fourth I give two or three options, each with a cost, a date and a risk. For a late delivery, that might be paying for faster freight, splitting the shipment, or moving the date. Fifth I recommend one option and say what would change my mind. I also check the numbers I am handed. A total from someone else can be wrong, so I recompute it, and after any join I check the row count.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Assumption</b>: a value you choose and say out loud when the case does not give it. <b>Option</b>: one way to solve the problem, with its cost, date and risk. <b>Sensitivity</b>: how the answer changes when an assumption changes, such as a range of growth rates. <b>Row count check</b>: counting rows before and after a join, to catch duplicates or losses.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Trusting a total someone hands you. Recompute scorecards and check row counts after every join.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://support.microsoft.com/en-us/excel/functions/xlookup-function\" target=\"_blank\" rel=\"noopener\">XLOOKUP</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/sumifs-function\" target=\"_blank\" rel=\"noopener\">SUMIFS</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/trim-function\" target=\"_blank\" rel=\"noopener\">TRIM</a>, <a href=\"https://support.microsoft.com/en-us/excel/convert-numbers-stored-as-text-to-numbers-in-excel\" target=\"_blank\" rel=\"noopener\">numbers stored as text</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/ifs-function\" target=\"_blank\" rel=\"noopener\">IFS</a>, <a href=\"https://support.microsoft.com/en-us/excel/if-function-nested-formulas-and-avoiding-pitfalls\" target=\"_blank\" rel=\"noopener\">nested IF and its pitfalls</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/and-function\" target=\"_blank\" rel=\"noopener\">AND</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/or-function\" target=\"_blank\" rel=\"noopener\">OR</a>, <a href=\"https://support.microsoft.com/en-us/excel/review-guidelines-for-customizing-a-number-format\" target=\"_blank\" rel=\"noopener\">custom number formats</a>, <a href=\"https://support.microsoft.com/en-us/excel/get-started/available-number-formats-in-excel\" target=\"_blank\" rel=\"noopener\">available number formats</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/datevalue-function\" target=\"_blank\" rel=\"noopener\">DATEVALUE</a>, <a href=\"https://support.microsoft.com/en-us/excel/define-and-solve-a-problem-by-using-solver\" target=\"_blank\" rel=\"noopener\">Solver</a>, <a href=\"https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office\" target=\"_blank\" rel=\"noopener\">getting started with VBA</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Why can a VLOOKUP return the wrong row?</summary><p class=\"ans\">Without FALSE it does an approximate match, which needs sorted data.</p></details>\n        <details><summary>Where does a condition on SUM(kw) go?</summary><p class=\"ans\">In HAVING, because WHERE runs before grouping.</p></details>\n        <details><summary>What do you do in the first two minutes of a timed Excel test?</summary><p class=\"ans\">Look at the data: count the rows, read the headers, and find blanks, duplicates and numbers or dates stored as text.</p></details>\n        <details><summary>What does IFS return when no condition is true, and how do you avoid it?</summary><p class=\"ans\">#N/A. End with TRUE and a default value.</p></details>\n        <details><summary>A cell formatted as 0.0,,\"M\" holds 12,200,000. What does it show, and what does SUM use?</summary><p class=\"ans\">It shows 12.2M; SUM still uses 12,200,000.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" data-qbtn=\"analysis\" href=\"quiz.html?topics=analysis&amp;count=all&amp;start=1\">Quiz me on Excel and SQL <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-analysis\"></div>\n"
  },
  {
    "id": "dcc-interview",
    "title": "The interview",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "hiring",
      "behavioral"
    ],
    "order": 7,
    "from": "datacenter-ops-prep/cheatsheet.html#interview",
    "sub": "What the employers publish about how they hire, and how to answer behavioral questions.",
    "when": "About 85 minutes with the drill",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "check": [
      {
        "q": "What does the extra R in Microsoft's STAR(R) stand for?",
        "a": "Reflection: what you learned."
      },
      {
        "q": "Who is the Bar Raiser in an Amazon loop?",
        "a": "A trained interviewer from outside the hiring team who keeps the hiring standard the same across teams."
      },
      {
        "q": "A price rises 20%, then falls 20%. Where does it end?",
        "a": "At 96% of the start: 1.2 × 0.8 = 0.96, a 4% fall."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Tell me about a time a supplier let you down.",
        "p": "At [company], I was buying [the item] when, [how many] weeks before we needed it, the supplier told us [what went wrong]. My task was to [protect the date], so I [your first step], asked the supplier for [a partial shipment], and told the site the real date early. As a result, [what happened, with a number], and afterward I [what changed]. Looking back, I would [what you would do differently], because [what you learned].",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Every bracket in the template is replaced with your own true fact.",
          "The story is one real event, not a habit, and takes about 2 minutes.",
          "Most of the time goes to what you did yourself, with \"I\" and the steps in order.",
          "The result has a number, and the answer says what changed afterward.",
          "For Microsoft, the answer ends with what you learned or would do differently."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What exactly did you do, and how did you measure it?** Give your own steps in order, with \"I\" and not \"we\". Then give the number before and after.",
          "**About how many purchase orders did you place a week?** Give the number and what drove it, for example: about [number] a week, most of them repeat buys of [category], with a few large project orders a month.",
          "**Which vendors did you buy from?** Name the ones you may name. Describe the rest by type and size, such as \"a regional electrical distributor\", and say that the list is confidential.",
          "**How comfortable are you with SAP?** Say what you did in it and for how long. If you used another system, name it and map its orders, receipts, invoice matching and reports to SAP.",
          "**Why do you want to work in this Amazon org?** Say what the org does, in the words of its posting. Add the part of your work that matches, with one number, and what you want to do there."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Answering with a trait, such as \"I am very detail-oriented\", instead of an example. Interviewers who score against a rubric, a written scale, need evidence.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Rating yourself on a system, such as \"I am good at SAP\". A rating is not evidence. Say what you did in it: purchase orders created, receipts posted, invoices matched, and a report you ran every week.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Of the employers on this page, Microsoft, Google and Amazon publish the most about how they interview for roles like these; Agilent and Legrand publish their steps in brief. Microsoft and Google say they use structured interviews; Amazon judges every interview against its Leadership Principles.</li>\n            <li>Google says every candidate for a role gets the same questions and rubrics. Microsoft says it uses a consistent framework to judge skills against the role's needs.</li>\n            <li>Microsoft recommends STAR(R): Situation, Task, Action, Result, Reflection.</li>\n            <li>The other employers publish values. Match one story to each value before the interview.</li>\n          </ul>\n        </div>\n\n        <h3>What is published <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small\">Read the row for the employer you are interviewing with. For a site procurement role at Microsoft, its row is more important.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Employer</th><th>Published about hiring</th></tr>\n          <tr><td>Microsoft</td><td>Most often 2 to 4 conversations of up to an hour; structured interviews and a consistent framework; may ask how you would approach a task; STAR(R)</td></tr>\n          <tr><td>Google</td><td>Structured interviews scored against the same rubrics for everyone; behavioral and hypothetical questions; its re:Work guide suggests role-related knowledge, problem solving and leadership</td></tr>\n          <tr><td>Amazon</td><td>One or two phone screens, then a loop of four to six interviews of 45 to 60 minutes (its guide of April 2025; its page on the loop now says two to seven people), with a Bar Raiser from outside the hiring team; every interview is judged against the Leadership Principles; STAR answers about your own part, with numbers; non-technical roles usually include one case study or exercise. See Amazon supply chain and procurement loops</td></tr>\n          <tr><td>Agilent</td><td>Usually a recruiter phone call, then at least one interview, in person or by video. Behavioral questions: the situation, your tasks, your actions and the business results</td></tr>\n          <tr><td>Micron</td><td>For students and new graduates: behavioral questions and, depending on the role, technical assessments; interviews are often virtual</td></tr>\n          <tr><td>CoreSite</td><td>Six values; background check and drug test after offer. No stages published</td></tr>\n          <tr><td>Vantage</td><td>Trust, accountability, respect, agility. No stages published</td></tr>\n          <tr><td>Aligned</td><td>Seven values (\"The Aligned DNA\"). No stages published</td></tr>\n          <tr><td>Legrand</td><td>Five values. Its interview page lists a shortlist by HR, an HR interview on motivation and values, and a manager interview on technical skills; each business unit and country runs its own hiring</td></tr>\n          <tr><td>Bechtel, M.C. Dean, TTM</td><td>Values or culture lines only. No stages published</td></tr>\n          <tr><td>Nebius</td><td>Interview steps published for backend, frontend and SRE engineers only: a reply within three business days, a recruiter call, interviews of one hour each, a final meeting. None for logistics roles</td></tr>\n          <tr><td>Hines, Oracle</td><td>Hiring pages could not be read</td></tr>\n        </table></div>\n        <div data-diagram=\"star\"></div>\n\n        <h3>Amazon supply chain and procurement loops <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">More important if you interview at Amazon; others can skip this block. Amazon's Leadership Principles, with a story planner for each, are in <a href=\"behavioral.html?employer=amazon\">the behavioral drill, employer Amazon</a>. They are not repeated here.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>What Amazon publishes</td><td>One or two phone screens, sometimes a role assessment, then a loop of interviews: four to six of 45 to 60 minutes in its interview guide. All the Leadership Principles apply to every role, and the posting usually shows which ones the team stresses. Answers in STAR order, about what you did yourself, with numbers</td></tr>\n          <tr><td>The Bar Raiser</td><td>Amazon describes a specially trained interviewer from outside the hiring team who keeps the hiring standard the same across teams. It does not say the questions differ, so prepare the same stories</td></tr>\n          <tr><td>What candidates report</td><td>2025 procurement manager loops: four to six rounds including the Bar Raiser, two to four questions a round, each with follow-ups, so a round felt like a discussion. Questions named: disagreeing with your manager, work outside the scope of your job, why this Amazon org, a fast decision without enough data, a conflict with a stakeholder, changing someone's mind. Supply chain intern reports from 2025 and 2026: why Amazon, a shared goal where your opinions differed, using data to make a decision</td></tr>\n          <tr><td>Follow-ups</td><td>Plan each story two levels down: what exactly you did, the number that shows the result, what you would do differently, and what you would have done if one fact had been different</td></tr>\n        </table></div>\n        <h3>Follow-up chain: why this Amazon org <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Why do you want to work in this Amazon org? <strong>You say:</strong> Three sentences: what the org does, in the words of its posting; the part of your work that matches it, with one number; and what you want to do there. Name the org and its work, not only Amazon.</li>\n          <li><strong>Then:</strong> Which Leadership Principle fits you best? <strong>You say:</strong> One that the posting stresses, shown by a short story with a result, not by describing yourself.</li>\n          <li><strong>Then:</strong> What exactly did you do, and how did you measure it? <strong>You say:</strong> Your own steps in order, \"I\" and not \"we\", and the number before and after. If the result was poor, say what you learned and what you changed.</li>\n        </ol>\n        <p class=\"small muted\">The first question is reported; steps 2 and 3 are likely follow-ups, not reported ones.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.aboutamazon.com/news/workplace/amazon-interview-guide\" target=\"_blank\" rel=\"noopener\">Amazon, your complete guide to the Amazon interview process (2025)</a>, <a href=\"https://www.aboutamazon.com/news/workplace/amazon-interview-process-phone-screens-loops\" target=\"_blank\" rel=\"noopener\">Amazon, 6 things every candidate should know about interviewing at Amazon (2025)</a>.</p>\n\n        <h3>A strong behavioral answer <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li>One real event, not a habit. About 2 minutes.</li>\n          <li>Most of the time on what you did: \"I\", with the steps in order.</li>\n          <li>A result with a number, and what changed afterwards.</li>\n          <li>For Microsoft, end with the reflection: what you learned or would do differently.</li>\n        </ul>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Tell me about a time a supplier let you down.</b> A template in STAR(R) order: say it with your own true facts in place of each bracket.</p>\n          <p>At [company], I was [your role], buying [the item] for [the project or line]. In [month and year], the supplier told us that [what went wrong], [how many] weeks before we needed it. My task was to [protect the date, or the cost, or both]. First I [the first thing you did, such as checking stock and open orders]. Then I [called the supplier, and what you asked for, such as a partial shipment]. I also [told planning or the site the real date early, with the options and their cost]. As a result, [what happened, with a number: days saved, dollars, units]. Afterward I [what changed, such as a weekly check of confirmed dates or a second source]. Looking back, I would [what you would do differently], because [what you learned].</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>STAR(R)</b>: Situation, Task, Action, Result, and Reflection, Microsoft's added step. <b>Structured interview</b>: questions tied to the job, with answers scored the same way for every candidate. <b>Rubric</b>: the written scale an interviewer scores an answer against. <b>Behavioral question</b>: asks what you did in a real past event. <b>Hypothetical question</b>: asks what you would do in a situation.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Answering with traits (\"I am very detail-oriented\") instead of an example. Rubric-based scoring needs evidence.</p>\n        </div>\n        <h3>Your buying in numbers <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">More important for buyers. The only dated technical chain from a buyer interview asks how many purchase orders you placed a week, then the average dollar value, then which vendors you bought from. Work your numbers out before the interview, rounded, and know how you got them.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Volume</td><td>Purchase orders a week or a month, and lines per PO if they were long</td></tr>\n          <tr><td>Spend</td><td>Yearly spend you managed, and the typical PO value with the range, such as $2,000 to $80,000</td></tr>\n          <tr><td>What you bought</td><td>The categories, such as electrical gear, MRO supplies or IT hardware, and the share of each</td></tr>\n          <tr><td>Suppliers</td><td>How many active suppliers, and how many you set up or replaced</td></tr>\n          <tr><td>Systems</td><td>The ERP or purchasing system and what you did in it</td></tr>\n          <tr><td>Results</td><td>Savings, lead time cut, on-time rate, with the period</td></tr>\n        </table></div>\n        <p>If a supplier list or prices are confidential, do not name them. Describe each vendor instead: \"a top-three maker of switchgear\" or \"a regional electrical distributor\". Say that the names are confidential.</p>\n        <h3>Follow-up chain: your buying in numbers <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> About how many POs did you place a week? <strong>You say:</strong> Give the number and what drove it, for example: about [number] a week, most of them repeat buys of [category], with a few large project orders a month.</li>\n          <li><strong>Then:</strong> What was the average dollar value? <strong>You say:</strong> Give the typical value and the range, for example: most were [amount], the range was [low] to [high], and my yearly spend was about [total].</li>\n          <li><strong>Then:</strong> Which vendors did you buy from? <strong>You say:</strong> Name the ones you may name. For the rest, describe them by type and size, say the list is confidential, and offer what you did with them instead, such as a scorecard or a renegotiated term.</li>\n        </ol>\n\n        <h3>Talking about the systems you used <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">Buyer and planner postings name ERP systems such as SAP and Oracle, and candidate reports ask how comfortable you are with SAP and which planning systems you have used. Answer with the work you did in the system, not a rating.</p>\n        <ul>\n          <li><b>Name the system and the part you used</b>: purchasing, inventory, MRP, or a planning tool.</li>\n          <li><b>Say what you did in it</b>: created and changed purchase orders, posted goods receipts, matched invoices, ran the open-order, shortage or MRP exception reports, kept master data.</li>\n          <li><b>Give one example</b>: a report you ran every Monday and what you did with it.</li>\n          <li><b>If you have not used the system they name</b>, say so, then map what you did in yours onto it: every ERP has purchase orders, receipts, invoices and an open-order report.</li>\n        </ul>\n        <h3>Follow-up chain: SAP and the systems you used <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How comfortable are you with SAP? <strong>You say:</strong> Say what you did in it and for how long. If you used another system, say which one and that the steps are the same: purchase order, receipt, invoice match, reports.</li>\n          <li><strong>Then:</strong> Which screens or reports did you use most? <strong>You say:</strong> The ones you used every week, such as creating purchase orders, the open-order report sorted by confirmed date, and the shortage or exception list, and what you did with each.</li>\n          <li><strong>Then:</strong> How would you learn our system in your first month? <strong>You say:</strong> Shadow a planner or buyer for the daily routine, run the reports I will own each week, keep a short list of the steps and screens, and ask the system owner about the settings behind them.</li>\n        </ol>\n\n        <h3>Online and aptitude tests <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">More important when the invitation names an online test, as candidate reports describe for supply chain analyst roles and for industrial engineers; Micron says it uses technical assessments for some roles. Less important otherwise. The kinds of test and how to practice for each are in <a href=\"subject.html?id=tests\">Online tests</a>.</p>\n        <ul>\n          <li><b>What is in them</b>: number questions (percentages, ratios, reading a table or chart), logic questions, and sometimes supply chain basics and Excel.</li>\n          <li><b>Method</b>: read the question twice, estimate before you calculate, keep the units, and move on from a question that takes too long.</li>\n          <li><b>Percentage traps</b>: a 20% rise then a 20% fall leaves 1.2 × 0.8 = 0.96, a 4% fall, not zero. A 25% markup on cost is a 20% margin on price (0.25 ÷ 1.25).</li>\n          <li><b>A puzzle asked out loud</b>: say each step, then check the answer another way, such as with round numbers. If the interviewer asks you to reconsider, check your working first instead of changing the answer at once.</li>\n        </ul>\n\n        <h3>Follow-up chain: a puzzle out loud <span class=\"tier tier-less\">Less important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> A price rises 20%, then falls 20%. Where does it end? <strong>You say:</strong> At 96% of the start, a 4% fall: 1.2 × 0.8 = 0.96. On a price of 100, it goes to 120, and 20% of 120 is 24, so it ends at 96.</li>\n          <li><strong>Then:</strong> Are you sure? <strong>You say:</strong> I check it another way before I answer: the fall is taken from the higher price, so it is bigger than the rise. Yes, 96.</li>\n          <li><strong>Then:</strong> A supplier adds a 25% markup to its cost. What is its margin on the price? <strong>You say:</strong> 20%. On a cost of 100 the price is 125, and the 25 of profit is 25 ÷ 125 = 20% of the price.</li>\n        </ol>\n\n        <h3>Recorded video interviews <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Some employers send a recorded interview: a question appears, you get time to think, and the system records your answer, with no one on the call. Read the instructions for the time limits and whether you can retry. Practice with a timer, keep each STAR answer to the time allowed, look at the camera, and check the light and sound before you start. Treat it as a real interview: the recording is reviewed later, and some tools score its transcript with AI. The tools and what they score are in <a href=\"subject.html?id=oa-video\">Recorded video and AI interviewers</a>.</p>\n\n        <p class=\"small muted\">Sources for the 2026 updates: <a href=\"https://careers.microsoft.com/v2/global/en/hiring-tips\" target=\"_blank\" rel=\"noopener\">Microsoft, how we hire</a>, <a href=\"https://nebius.com/careers/interviews/backend\" target=\"_blank\" rel=\"noopener\">Nebius backend interviews</a>, <a href=\"https://careers.agilent.com/faqs/\" target=\"_blank\" rel=\"noopener\">Agilent careers FAQ</a>, <a href=\"https://www.micron.com/about/careers/university-recruiting\" target=\"_blank\" rel=\"noopener\">Micron university recruiting</a>, <a href=\"https://www.bechtel.com/people/vision-values-commitments/\" target=\"_blank\" rel=\"noopener\">Bechtel values</a>, <a href=\"https://www.mcdean.com/trust/\" target=\"_blank\" rel=\"noopener\">M.C. Dean, trust</a>, <a href=\"https://www.ttm.com/en/about-ttm/who-we-are/life-at-ttm\" target=\"_blank\" rel=\"noopener\">Life at TTM</a>, <a href=\"https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips\" target=\"_blank\" rel=\"noopener\">Microsoft, interview tips</a>, <a href=\"https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices\" target=\"_blank\" rel=\"noopener\">Google re:Work, structured interviewing</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>What does the extra R in Microsoft's STAR(R) stand for?</summary><p class=\"ans\">Reflection: what you learned.</p></details>\n        <details><summary>What three attributes does Google's structured interviewing guide name?</summary><p class=\"ans\">Role-related knowledge, problem solving, and leadership.</p></details>\n        <details><summary>Does Microsoft say every candidate gets the same questions?</summary><p class=\"ans\">No. It says it uses structured interviews and a consistent framework to judge skills against the role's needs. Google is the one that says every candidate for a role gets the same questions and rubrics.</p></details>\n        <details><summary>Name four numbers a buyer should have ready.</summary><p class=\"ans\">For example: POs a week, typical PO value and range, yearly spend, and number of active suppliers.</p></details>\n        <details><summary>A price rises 20%, then falls 20%. Where does it end?</summary><p class=\"ans\">At 96% of the start: 1.2 × 0.8 = 0.96, a 4% fall.</p></details>\n        <details><summary>Who is the Bar Raiser in an Amazon loop?</summary><p class=\"ans\">A trained interviewer from outside the hiring team who keeps the hiring standard the same across teams.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"behavioral.html\">Open the behavioral drill <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"dcc-interview\"></div>\n"
  },
  {
    "id": "dcc-negotiate",
    "title": "Negotiating with suppliers",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement",
      "vendors"
    ],
    "order": 8,
    "sub": "How to prepare for a supplier negotiation and run it: the alternative, the walk-away point, and trading.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 3,
    "check": [
      {
        "q": "What is a BATNA, and what does it set?",
        "a": "Your best alternative if there is no deal. It sets your walk-away point, so you never accept a deal worse than the alternative."
      },
      {
        "q": "Why confirm the agreement in writing the same day?",
        "a": "So both sides record the same terms while they are fresh, and nothing is lost before the PO or contract is changed."
      },
      {
        "q": "In a role play the supplier says the price is final. What do you do next?",
        "a": "Ask what drives the price, then trade on another term: lead time, payment, a partial shipment or a price hold."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you prepare for a negotiation with a supplier?",
        "p": "Before the call, I write down my target, my walk-away point, and my best alternative if we do not agree, such as a second qualified supplier. Then I gather the facts: the other bids, past prices, the market price of the main material, and a rough cost breakdown. In the meeting I ask questions first, then trade, giving something only when I get something back. I confirm every agreed point in writing the same day.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The target, the walk-away point and the best alternative are written down before the call.",
          "The facts include the other bids, past prices, the market price of the main material and a rough cost breakdown.",
          "I list what the supplier may value besides price, such as a longer agreement, a reliable forecast or faster payment.",
          "I ask questions first, and I give something only when I get something back.",
          "I compare offers on total cost, not on unit price alone."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A supplier asks for a price increase in the middle of a contract. What do you do?** I check whether the contract fixes or indexes the price. I ask for the cost data. If part is real, I offer a smaller increase for a longer term.",
          "**Only one supplier can make the part. How do you gain leverage?** I improve my alternative over time: qualify a second source, change the design so other parts fit, or hold more stock of that part.",
          "**What do you do when talks stall?** I go back to why each side wants its number. Then I add another term, take a short break, or set a date to decide.",
          "**Can you tell me about a negotiation that got difficult?** Use one real event: what each side wanted, when it stalled, what you changed, the result in a number, and what you would do differently.",
          "**You buy from another country. How do you lower the exchange rate risk?** Say we owe 100,000 euros in 90 days. If the euro rises from $1.10 to $1.15, we pay $5,000 more. We can agree a price in dollars: then the supplier carries the risk, and may ask more for it. We can share it: the price changes only when the rate moves by more than, say, 4%. Or finance fixes the rate today with a forward contract from the bank."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Negotiating the unit price alone. Lead time, payment terms and total cost matter too, and a supplier who cannot move on price may move on those.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Giving a concession and getting nothing back for it. Trade with \"if... then\" instead, such as the full year's volume in return for a lead time of 8 weeks.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Threatening something you will not do. When talks turn tense, slow down, name the shared goal, and talk about the problem, not the person.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Before the call, write down your target, your walk-away point and your BATNA, your best alternative if there is no deal.</li>\n            <li>Bring facts: the other bids, past prices, the market price of the main material, a rough cost breakdown.</li>\n            <li>Ask questions first, then trade: give something only when you get something back.</li>\n            <li>Negotiate total cost, lead time and terms, not the unit price alone.</li>\n            <li>Confirm every agreed point in writing the same day.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for every buying role. One large report site lists a difficult negotiation as the most common question for buyers, and buying postings at two construction firms and at Microsoft name negotiation.</p>\n\n        <h3>Preparing and running the negotiation <span class=\"tier tier-more\">More important</span></h3>\n        <p>Settle three things before any talk with a supplier.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>BATNA</td><td>Your best alternative to a negotiated agreement, such as a second qualified supplier or a design change. It is the measure you judge every offer against</td></tr>\n          <tr><td>Walk-away point</td><td>The worst deal you will still accept. For a buyer it is the highest price you would pay, and it comes from your BATNA. Negotiation texts call it the reservation price</td></tr>\n          <tr><td>Target</td><td>The deal you aim for, backed by facts</td></tr>\n          <tr><td>ZOPA</td><td>The zone of possible agreement: the deals both sides prefer to no deal. It can include terms other than price</td></tr>\n        </table></div>\n        <p>Then gather the facts: the other bids, what you paid before, the market price of the main material, and a rough breakdown of what the item should cost. List what the supplier may value besides price: a longer agreement, a reliable forecast, faster payment, fewer changes. In the meeting, ask questions first. Then trade: give something only when you get something back, for example a two-year volume commitment for a lower price and a fixed lead time. Compare offers on total cost of ownership, as in <a href=\"guide.html?role=dc-capacity#dcc-proc\">Procurement and sourcing</a>, and write down what was agreed the same day.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you prepare for a negotiation with a supplier?</b></p>\n          <p>I prepare before the call. First I write down three things: my target price, my walk-away point, and my best alternative if we do not agree, such as a second qualified supplier. Then I gather the facts: the other bids, what we paid before, the market price of the main material, and a rough breakdown of what the part should cost. I also list what the supplier may value besides price, such as a longer agreement, a reliable forecast, faster payment or fewer changes. In the meeting I ask questions first, then I trade: I give something only when I get something back, for example a two-year volume commitment for a lower price and a fixed lead time. I compare offers on total cost, not on unit price alone, and I confirm every agreed point in writing the same day.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>BATNA</b>: your best alternative to a negotiated agreement; the measure you judge every offer against. <b>Walk-away point</b>: the worst deal you will still accept; for a buyer, the highest price you would pay. Also called the reservation price. <b>ZOPA</b>: the zone of possible agreement, the outcomes both sides prefer to no deal; it can include terms other than price. <b>Total cost of ownership</b>: price plus freight, installation, energy, maintenance and end of life. <b>Single source</b>: only one supplier or facility can deliver, so there is no quick alternative and your BATNA is weak.</p>\n\n        <h3>When you have little leverage <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>A supplier asks for a price increase in the middle of a contract.</b> Read the contract first: is the price fixed, or tied to an index? Ask for the cost data behind the request. If part of it is real, offer something in return, such as a smaller increase for a longer term, or a cap on future increases.</li>\n          <li><b>Only one supplier can make the part.</b> Your BATNA is weak, so improve it over time: qualify a second source, change the design so that other parts fit, or hold more stock of that part. GAO's 2017 report on single sources of supply makes the same point: with one source, there is no quick alternative when it fails.</li>\n        </ul>\n        <h3>Running a role play <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">One candidate report for a buyer describes a supplier negotiation role play. It tests the same preparation as a real negotiation.</p>\n        <ol>\n          <li><b>Ask for two minutes to prepare</b>, and write down your target, your walk-away point, your BATNA and three things you could trade, such as volume, contract length or payment terms.</li>\n          <li><b>Open</b> by saying what you want to reach today and asking what matters most to them this year. Listen for what they value besides price.</li>\n          <li><b>Trade with \"if... then\".</b> \"If you can bring the lead time to 8 weeks, we can commit to the full year's volume.\" Never give something without getting something.</li>\n          <li><b>When they say no</b>, ask why, and split the issue: is it the price, the lead time, or the risk to them?</li>\n          <li><b>Close</b> by reading back every point agreed, what is still open, and who does what by when. Offer to send it in writing today.</li>\n        </ol>\n        <h3>Follow-up chain: the role play <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask</strong> (as the supplier): This is our final price. <strong>You say:</strong> Understood. Help me see what drives it, so we can look for room elsewhere. If the price is fixed, I need the lead time to come down from 12 weeks to 8, or payment at 60 days.</li>\n          <li><strong>Then:</strong> We cannot move on lead time either. <strong>You say:</strong> Then let us look at what you can do: the first 30% of the order in 6 weeks as a partial shipment, a credit if delivery is late, or holding this price for a second year. I do have a second qualified source, but I would rather make this work with you.</li>\n          <li><strong>Then</strong> (out of role): What would you write down afterwards? <strong>You say:</strong> Each agreed term, the concessions on both sides, the open points with an owner and a date, and the next step. I would send it to the supplier the same day and update the PO or contract only once they confirm.</li>\n        </ol>\n        <p class=\"small muted\">The role play itself is reported, but not what came next, so these follow-ups are likely ones, not reported ones.</p>\n\n        <h3>When talks stall or turn tense <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Talks stall</td><td>Go back to interests: why does each side want its number? Then widen the package with another term, take a short break, or set a date to decide. Bring in someone with authority on either side only if the issue is above both of you</td></tr>\n          <tr><td>Talks turn tense</td><td>Slow down and name the shared goal. Talk about the problem, not the person. Say back their point before you answer it. Never threaten something you will not do</td></tr>\n          <tr><td>The plan did not work</td><td>Fall back to your BATNA: the second source, a different mode or date, or splitting the order. Then take the trade-off to whoever owns the budget, with the options and their cost</td></tr>\n        </table></div>\n        <h3>Follow-up chain: a difficult negotiation <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How do you handle vendor negotiations? <strong>You say:</strong> I prepare a target, a walk-away point and my alternative, gather the facts, ask questions first and trade, and confirm in writing the same day.</li>\n          <li><strong>Then:</strong> Tell me about one that got difficult. <strong>You say:</strong> Use one real event in STAR order: what each side wanted, the moment it stalled, what you changed (another term, a break, a person with authority), the result in a number, and what you would do differently.</li>\n          <li><strong>Then:</strong> You had to move product from A to B on a tight budget, and your plan did not work. Now what? <strong>You say:</strong> I would look at the options I had not used: another carrier or mode, a later date that allows a cheaper service, combining it with another load, or splitting it. If none fits the budget, I take the choice to the budget owner early, with the cost and the date of each option.</li>\n        </ol>\n\n        <p class=\"small muted\">Sources: <a href=\"https://www.pon.harvard.edu/tag/batna\" target=\"_blank\" rel=\"noopener\">Harvard Program on Negotiation, BATNA</a>, <a href=\"https://www.pon.harvard.edu/tag/reservation-price/\" target=\"_blank\" rel=\"noopener\">reservation price</a>, <a href=\"https://www.gao.gov/products/gao-17-768\" target=\"_blank\" rel=\"noopener\">GAO-17-768, single sources of supply</a>, <a href=\"https://www.trade.gov/foreign-exchange-risk\" target=\"_blank\" rel=\"noopener\">US Commerce Department on exchange rate risk</a>, <a href=\"https://www.traverssmith.com/knowledge/knowledge-container/pricing-and-payment-clauses-who-bears-the-risk-of-currency-fluctuation\" target=\"_blank\" rel=\"noopener\">Travers Smith: who bears the risk in a contract</a>, <a href=\"https://www.tacto.ai/en/procurement-glossary/exchange-rate-clause\" target=\"_blank\" rel=\"noopener\">Tacto: exchange rate clause</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>What is a BATNA, and what does it set?</summary><p class=\"ans\">Your best alternative if there is no deal. It sets your walk-away point, so you never accept a deal worse than the alternative.</p></details>\n        <details><summary>A supplier will not move on price. What else can you negotiate?</summary><p class=\"ans\">Lead time, payment terms, warranty, the length of the agreement, stock held for you, and how changes are priced.</p></details>\n        <details><summary>Why confirm the agreement in writing the same day?</summary><p class=\"ans\">So both sides record the same terms while they are fresh, and nothing is lost before the PO or contract is changed.</p></details>\n        <details><summary>In a role play the supplier says the price is final. What do you do next?</summary><p class=\"ans\">Ask what drives the price, then trade on another term: lead time, payment, a partial shipment or a price hold.</p></details>\n        <details><summary>What do you write down after a negotiation?</summary><p class=\"ans\">Each agreed term, the concessions on both sides, the open points with an owner and a date, and the next step; send it the same day.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=pr-14,pr-15,pr-23,pr-24&amp;start=1\">Quiz me on negotiating <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-bids",
    "title": "Construction bids and subcontracts",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement",
      "vendors"
    ],
    "order": 9,
    "sub": "The bid cycle on a construction project, from requisition to award, and what follows the award.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 4,
    "check": [
      {
        "q": "Why does every bidder get the answer to one bidder's question?",
        "a": "So that all bids price the same scope. A written addendum keeps the competition fair."
      },
      {
        "q": "What goes into a bid tabulation?",
        "a": "Each bid leveled to the same scope, the exclusions and exceptions, the missing costs added, and the total cost and schedule side by side."
      },
      {
        "q": "Bid A is $1.20 million without crane and permits; bid B is $1.32 million with both. Crane $60,000, permits $25,000. Which is lower?",
        "a": "A: $1,285,000 against $1,320,000, lower by $35,000, not by the raw $120,000."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Walk me through how you would buy a package for a construction project.",
        "p": "I start from engineering's requisition and work back from the on-site date to the latest order date. Next I prequalify the bidders and send them all the same bid package. When bids come back, I level them to the same scope and compare total cost and schedule in a bid tabulation. Then I write an award recommendation, issue the purchase order or subcontract, and track submittals, deliveries and written change orders.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The requisition gives the specification, drawings, quantities and on-site date, and the latest order date is worked back from it.",
          "Bidders are prequalified before they are invited.",
          "Every bidder gets the same package, with the scope, drawings, commercial terms and a due date.",
          "The bids are leveled to the same scope and compared on total cost and schedule.",
          "The award recommendation is a short written case: who, why, the price and the risks."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you prequalify a bidder?** I check its capacity, safety record, financial health and past work before I invite it.",
          "**When do you issue a subcontract instead of a purchase order?** A purchase order is for material. A subcontract is for work done on site by another company.",
          "**The scope changes after award. What do you do?** I agree a written change order for the scope, price or schedule before the work is done.",
          "**What is retainage?** Part of a progress payment held back to protect the buyer. Private contracts set their own terms for it.",
          "**What do performance and payment bonds cover?** The performance bond guarantees the work. The payment bond guarantees that subcontractors and suppliers get paid."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Letting changed work start on a verbal yes. A change to scope, price or schedule needs a written change order, agreed before the work is done.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"They approved my submittal, so the deviation is accepted.\" Submittals are shop drawings and product data. On federal work, approval does not excuse a deviation the contractor did not describe in writing.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Back-schedule from the on-site date to the latest order date.</li>\n            <li>Prequalify the bidders, send one bid package, and answer questions to all bidders by addendum.</li>\n            <li>Level the bids to the same scope, list exclusions, and compare total cost and schedule in a bid tabulation.</li>\n            <li>Recommend the award in writing, then issue the PO or the subcontract.</li>\n            <li>After award: submittals, delivery tracking, written change orders, and money held back until the work is right.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for procurement agents, supply chain specialists and site procurement managers on construction projects. Their postings name this cycle step by step; few candidate reports describe it.</p>\n\n        <h3>The bid cycle, from requisition to award <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><b>Requisition.</b> Engineering sends the specification, drawings, quantities and the date the material must be on site. Back-schedule from that date, as in <a href=\"guide.html?role=dc-capacity#dcc-supply\">Lead times, inventory, and logistics</a>.</li>\n          <li><b>Bidders' list.</b> Choose the companies to invite and prequalify them: capacity, safety record, financial health and past work.</li>\n          <li><b>Bid package.</b> Scope, drawings, commercial terms and a due date, the same for everyone.</li>\n          <li><b>Questions and addenda.</b> Every question and its answer goes to all bidders as a written addendum, so everyone prices the same scope.</li>\n          <li><b>Bid tabulation.</b> Level each bid to the same scope, list exclusions and exceptions, add missing costs such as freight, and compare total cost and schedule side by side.</li>\n          <li><b>Award recommendation.</b> A short written case for approval: who, why, the price and the risks.</li>\n          <li><b>Award.</b> Issue the purchase order for material, or the subcontract for work done on site.</li>\n        </ol>\n        <p>One engineering and construction firm's supply chain posting names this whole cycle: bidders' lists, prequalification, bid packages with questions and addenda, commercial bid tabulations, award recommendations, and change orders and amendments. An electrical contractor's posting adds scope leveling and a procurement plan after award.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through how you would buy a package for a construction project.</b></p>\n          <p>It starts with the requisition from engineering: the specification, the drawings, the quantities and the date the material must be on site. I back-schedule from that date to find the latest order date. Next I build a bidders' list and prequalify each company on capacity, safety record, financial health and past work. The bid package goes out with the scope, the commercial terms and a due date, and every question and answer goes to all bidders as an addendum, so everyone prices the same thing. When bids come back, I build a commercial bid tabulation: I level each bid to the same scope, list exclusions and exceptions, add missing costs such as freight, and compare total cost and schedule. Then I write a short award recommendation for approval. After award, I issue the purchase order or subcontract, track submittals and deliveries, and accept changes only through written change orders.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Bidders' list</b>: the companies invited to bid. <b>Prequalification</b>: checking a bidder's capacity, safety record, finances and past work before inviting it. <b>Bid package</b>: the scope, drawings, terms and due date sent to every bidder. <b>Addendum</b>: a written change or answer sent to all bidders before bids are due. <b>Bid tabulation</b>: a side-by-side table of the bids, leveled to the same scope. <b>Subcontract</b>: a contract with another company to do part of the work on site.</p>\n\n        <h3>After award: submittals, changes, retainage and bonds <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Submittal</td><td>Shop drawings and product data that show how the contractor will meet the specification. On federal work, approval does not excuse a deviation the contractor did not describe in writing (FAR 52.236-21)</td></tr>\n          <tr><td>Change order</td><td>A written change to scope, price or schedule. Agree it before the work is done</td></tr>\n          <tr><td>Retainage</td><td>Part of a progress payment held back to protect the buyer. Under the federal clause, payment is made in full while progress is satisfactory, and up to 10% may be held while it is not (FAR 52.232-5). Private contracts set their own terms</td></tr>\n          <tr><td>Performance and payment bonds</td><td>Surety bonds: one guarantees the work, the other that subcontractors and suppliers get paid. Required on federal construction contracts above $150,000, before work starts (FAR 28.102-1)</td></tr>\n        </table></div>\n        <p class=\"small\">FAR amounts and thresholds change with updates, so check the current text before you quote one. Submittals, change orders and acceptance are covered in more depth under <a href=\"guide.html?role=pm#pm-vendors\">Vendors, contracts and procurement</a>.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://freehire.me/jobs/supply-chain-specialist-bechtel-yrcgs7cr\" target=\"_blank\" rel=\"noopener\">Bechtel Supply Chain Specialist posting (closed December 2026, copy on freehire)</a>, <a href=\"https://www.acquisition.gov/far/52.232-5\" target=\"_blank\" rel=\"noopener\">FAR 52.232-5</a>, <a href=\"https://www.acquisition.gov/far/28.102-1\" target=\"_blank\" rel=\"noopener\">FAR 28.102-1</a>, <a href=\"https://www.acquisition.gov/far/52.236-21\" target=\"_blank\" rel=\"noopener\">FAR 52.236-21</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Why does every bidder get the answer to one bidder's question?</summary><p class=\"ans\">So that all bids price the same scope. A written addendum keeps the competition fair.</p></details>\n        <details><summary>What goes into a bid tabulation?</summary><p class=\"ans\">Each bid leveled to the same scope, the exclusions and exceptions, the missing costs added, and the total cost and schedule side by side.</p></details>\n        <details><summary>Bid A is $1.20 million without crane and permits; bid B is $1.32 million with both. Crane $60,000, permits $25,000. Which is lower?</summary><p class=\"ans\">A: $1,285,000 against $1,320,000, lower by $35,000, not by the raw $120,000.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=pr-16,pr-17,pr-04,pr-06&amp;start=1\">Quiz me on bids <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-category",
    "title": "Category strategy",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "order": 9,
    "from": "research/66-check-datacenter-supply.md#G8",
    "sub": "One plan for everything you buy from the same market: how much money is in it, how hard it is to get, and how you buy it because of that.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which two questions decide how you buy a category?",
        "a": "How much money is in it, and how hard it is to get."
      },
      {
        "q": "A cheap spare part has only one maker. What do you do?",
        "a": "Keep some in stock, and look for a second source. The part is cheap, but waiting for it is not."
      },
      {
        "q": "What turns an analysis into a strategy?",
        "a": "A decision, with steps, owners, dates and the numbers that will show if it works."
      }
    ],
    "sources": [
      {
        "title": "CIPS: Kraljic matrix",
        "url": "https://www.cips.org/intelligence-hub/supplier-relationship-management/kraljic-matrix",
        "why": "The two questions, the four kinds of purchases, and how to buy each (read 2026-12-24)."
      },
      {
        "title": "CIPS: Category management",
        "url": "https://www.cips.org/intelligence-hub/category-management",
        "why": "What a category is, and the steps: spend and market, the people who use it, a strategy with goals, and a regular review (read 2026-12-24)."
      },
      {
        "why": "How to buy each kind, such as long agreements or a safety stock, what the plan covers, how often to check it, and the usual mistakes (read 2026-12-24).",
        "title": "Amazon Business: How to build a category strategy",
        "url": "https://business.amazon.com/en/blog/category-strategy"
      },
      {
        "title": "pv magazine: U.S. transformer market faces severe supply constraints (2026)",
        "url": "https://www.pv-magazine.com/2026/05/12/u-s-transformer-market-faces-severe-supply-constraints/",
        "why": "Data center operators and power companies compete for production slots, and some buy them before the site is chosen (read 2026-12-24)."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you build a category strategy?",
        "p": "A category is everything we buy from the same market, such as switchgear. First I find out three things: what we spend and with whom, what the engineers really need, and who can make it. Then I ask two questions: how much money is in it, and how hard is it to get? If many suppliers can deliver, I let them compete. If only a few can, as with transformers, I work closely with two or three, sign longer agreements and reserve capacity early. The result is a plan for one to three years, with owners, dates and numbers. I check the important ones once a year.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Spend, need and market come first: what we buy and from whom, what the engineers really need, and who can make it.",
          "Two questions decide the way to buy: how much money is in it (the financial impact), and how hard it is to get (the supply risk). This tool is called the Kraljic matrix.",
          "Easy to get: suppliers compete for the price. Hard to get: a safe supply comes first, and then the price.",
          "Engineering, operations and finance work on it from the start, because they have to live with the choice.",
          "The result is a decision with steps, owners, dates and numbers, for one to three years."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**You have 20 minutes to present a new strategy for one category. What do you show?** First the decision that I need. Then what we buy today, from whom, and what goes wrong. Then the market: who can make it, and where prices and lead times are going. Then two or three options with their costs and risks, and the one I recommend. I end with the first steps, their dates, and the numbers that will show if it works.",
          "**Can you tell me about a sourcing strategy of yours, and its results?** Use one real purchase or project: what was bought before and what was wrong with it, what you found out about the need and the market, what you chose and why, and the result as a number. Say also what you would do differently today.",
          "**Do you want one supplier or two?** One supplier gets the whole volume, so the price is better and there is less work. But if it fails, we stop. A second one takes time to approve and splits the volume. For things that are hard to get I want two, if the design allows it.",
          "**The engineers accept only one brand. What do you do?** I ask what this brand does that others don't: size, power, approvals, spare parts. We write that down as a requirement, without the name, and check together who else meets it. If nobody does, I treat the item as hard to get, and we try to open the next design to a second maker.",
          "**When do you change the strategy?** I look at the important categories once a year, and at once when the market moves: lead times grow, a supplier is sold, a new tariff comes, or our own demand doubles. Something that was easy to get can become hard to get.",
          "**How is this different from sourcing one item?** Sourcing one item ends with a contract. A category strategy decides for a few years how all such items are bought: from how many suppliers, with which kind of agreement, and what we make standard. Each single purchase then follows it."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Pressing for the lowest price everywhere.** That works where many can deliver. Where only a few can, a low price is worth nothing if the part comes too late and the site can't open.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Stopping at the analysis.** Fifty pages about a market decide nothing. Without an owner and a date for each step, nobody acts on them.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Four kinds of purchases, four ways to buy",
        "tier": "more",
        "table": {
          "head": [
            "Kind",
            "Example in a data center",
            "How to buy it"
          ],
          "rows": [
            [
              "Strategic: much money, hard to get",
              "Transformers, switchgear, generators",
              "A few suppliers, long agreements, capacity reserved early"
            ],
            [
              "Leverage: much money, easy to get",
              "Racks and cable in large numbers",
              "Let suppliers compete, and buy for all sites together"
            ],
            [
              "Bottleneck: little money, hard to get",
              "A control board for an old UPS",
              "Keep some in stock, and look for a second source"
            ],
            [
              "Routine: little money, easy to get",
              "Gloves, labels, screws",
              "Order from a catalog, with as little work as possible"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "What is in the written plan",
        "tier": "more",
        "ul": [
          "Today: what we buy, from whom, under which agreements, and what goes wrong.",
          "The need: what the engineers must have, and what could become standard.",
          "The market: who can make it, how long it takes, and where the prices are going.",
          "The choice: two or three options with their costs and risks, and the one you recommend.",
          "The steps: who does what by when, and the numbers that show if it works."
        ]
      }
    ]
  },
  {
    "id": "dcc-savings",
    "title": "Savings and cost avoidance",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "order": 9,
    "from": "research/66-check-datacenter-supply.md#G9",
    "sub": "What is a saving, what is cost avoidance, which price you compare with, and when finance believes the number.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "The supplier asks for 8% more, and you agree on 3%. Is that a saving?",
        "a": "No, it is cost avoidance. If the price was $100, we now pay $103 and not $108, but that is still more than before."
      },
      {
        "q": "What is the baseline?",
        "a": "The price that you compare with. Finance agrees to it before the negotiation."
      },
      {
        "q": "Last year 1,000 units at $100, this year 1,200 at $92. How much did the lower price save?",
        "a": "$8 on each of 1,200 units: $9,600. The spending still rose, because you bought more."
      }
    ],
    "sources": [
      {
        "title": "GEP: Procurement cost savings vs. cost avoidance (2026)",
        "url": "https://www.gep.com/blog/strategy/procurement-cost-savings-vs-cost-avoidance",
        "why": "The two definitions, the formulas, a baseline agreed before the negotiation, and why the two numbers stay apart (read 2026-12-24)."
      },
      {
        "title": "Arizona State University: Cost savings and cost avoidance calculations (2021, PDF)",
        "url": "https://www.asu.edu/purchasing/forms/Cost-Savings-Cost-Avoidance.pdf",
        "why": "The rules of one large buyer: which price to compare with, and what it is then called (read 2026-12-24)."
      },
      {
        "title": "NLPA: 3 different cost savings definitions",
        "url": "https://www.certitrek.com/nlpa/?p=10711",
        "why": "The lower price times the units bought, and three ways to count it: the whole contract, twelve months, or from year to year (read 2026-12-24)."
      },
      {
        "title": "US Department of Energy, Inspector General: Implementation of Strategic Sourcing (2014, PDF)",
        "url": "https://www.energy.gov/sites/default/files/2014/12/f19/OAS-L-15-05.pdf",
        "why": "The audit that found reported savings overstated by about 22 percent at six sites (read 2026-12-24)."
      },
      {
        "why": "Ways to save besides the negotiation, and the numbers to follow (read 2026-12-24).",
        "title": "Amazon Business: How to build a category strategy",
        "url": "https://business.amazon.com/en/blog/category-strategy"
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do you measure savings?",
        "p": "I keep two numbers apart. A saving is money that we no longer spend: the same item cost $100 last year and costs $92 now. Cost avoidance is a cost that did not happen: the supplier asked for 8% more, and we agreed on 3%. Both are worth something, but I never add them together, because finance can find only the saving in the accounts. Before I negotiate, I agree with finance on the baseline, the price that I compare with. And a saving counts only when it shows in the invoices: the difference in price, times the quantity that we really bought.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Saving: the same thing costs less than before. The accounts show it.",
          "Cost avoidance: a cost that did not happen, such as the part of a price increase that you talked down. It protects the budget, but no account shows it.",
          "The baseline is the price that you compare with. Finance agrees to it before the negotiation, not after.",
          "Both numbers stand side by side in a report, and never as one total.",
          "A saving counts when the new price is paid: the difference in price, times the quantity really bought."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Where do your savings come from, only from negotiation?** No. Some come from what we buy: a standard version instead of a special one, or fewer types. Some come from how we buy: one order for all sites, or more suppliers who compete. A price that stays fixed, or fewer rush orders, is usually cost avoidance, so I report it there. For each number I can say where it comes from.",
          "**What was the biggest saving you made for a company?** Use one real purchase: the price before, what you did, the price after, how many were bought, and who confirmed the number. Say whether it was a saving or cost avoidance, and be ready to show the calculation.",
          "**How do you save money and keep the quality?** I start with what the user doesn't notice: the same part in larger orders, from fewer suppliers, or under a longer agreement. If I change the part itself, engineering tests it first and agrees in writing. And I compare the total cost: a cheaper part that fails more often saves nothing.",
          "**Which numbers show how well buying saves money?** Savings and cost avoidance against the goal, each on its own. The share of the spending that uses our agreements, because a good price helps only if people use it. The total cost, with freight, energy and repairs. And how often suppliers deliver on time, so that a low price doesn't hide late parts.",
          "**The price went down, but we spend more than last year. Did you save?** Yes, if we bought more. An example: 1,000 units at $100 were $100,000 last year. This year 1,200 units at $92 are $110,400. At the old price they would have been $120,000, so we saved $9,600. I show price and quantity apart, so that finance can follow it.",
          "**You buy something for the first time. What do you compare with?** There is no old price. I compare with the budget that was approved before the bids came in, or with the average of the other bids, for the same scope. Some companies call that a saving, others call it cost avoidance. So I follow the company's rule, and I say which one it is."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Counting the gap between the first offer and the final price.** A first offer can be high on purpose, so this gap proves nothing. Compare with a price that was paid, an approved budget, or other bids. It is different when a supplier announces a higher price for something that you already buy. Keep the letter, and check it against a market index.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Reporting a number that finance has not confirmed.** In 2014, auditors looked at the savings that six sites of the US Department of Energy had reported. About 22% of the amount was wrong: errors in the calculation, and savings of a kind that the rules did not count.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Which price you compare with",
        "tier": "more",
        "table": {
          "head": [
            "What happened",
            "Compare with",
            "What it is called"
          ],
          "rows": [
            [
              "You buy the same item again, for less",
              "The price that you paid last time",
              "Saving"
            ],
            [
              "The supplier wants more, and you agree on less",
              "The increase that the supplier announced",
              "Cost avoidance"
            ],
            [
              "The last purchase was years ago",
              "The old price plus inflation",
              "Cost avoidance"
            ],
            [
              "Several bids came in, and there is no recent price",
              "The average of the other bids",
              "Cost avoidance"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "The rules differ",
        "tier": "more",
        "p": "The lines of this table come from Arizona State University and from GEP, a purchasing consultancy. Other companies draw the line in another place. They also count the same lower price over different times: the whole agreement, twelve months, or this year only. So in an interview, say which rule you use, and in a new job ask finance for theirs."
      }
    ]
  },
  {
    "id": "dcc-spend",
    "title": "Spend analysis",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "order": 9,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "From a messy list of payments to a short list of places where the company can save money.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which data do you need at the least?",
        "a": "What was paid to whom: the paid invoices from accounts payable."
      },
      {
        "q": "Why do you clean the supplier names first?",
        "a": "One supplier under three names looks small. Together it may be your largest."
      },
      {
        "q": "You buy 10,000 cables at $12 and 5,000 of the same cable at $9. What does one price of $9 save in a year?",
        "a": "$3 on each of 10,000 cables: $30,000."
      }
    ],
    "sources": [
      {
        "title": "NIGP and CIPS: the standard for spend analysis (PDF)",
        "url": "https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true"
      },
      {
        "title": "Suplari: Spend analysis explained",
        "url": "https://suplari.com/spend-analysis-explained/"
      },
      {
        "title": "Jaggaer: A spend analysis in seven steps",
        "url": "https://www.jaggaer.com/mena/how-to-conduct-a-spend-analysis-in-seven-steps"
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "You get a year of messy purchase data. How do you find out where the company can save money?",
        "p": "First I ask where the data comes from and what is missing. The least I need is the list of paid invoices. Then I clean it: no duplicates, one currency, and one name for each supplier, because the same supplier can be in there under three names. I sort every line into a category, such as cables or freight. Then I look for four things: the largest categories, many suppliers for one thing, one item at different prices, and money without a contract. From that I pick two or three ideas, each with a number, a risk and a first step. And I check that my total matches the books.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Start with the paid invoices. Then add company cards, orders and contracts, because each source knows something that the others don't.",
          "Clean before you count: duplicates out, credits in, one currency, one name for each supplier.",
          "Sort each line into a category that fits how the company buys. If a lot ends up under \"Other\", the sorting isn't finished.",
          "Look for four signs: a lot of money, many suppliers for one thing, different prices for one item, and purchases without a contract.",
          "End with a short list: what to do, what it brings in a year, and what could go wrong."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**The data is a mess: free text, empty fields, five systems. What do you do first?** I don't clean everything. I sort the suppliers by money and start at the top, because a few suppliers usually make up most of the spend. Those I clean and sort by hand. Simple rules do a part of the rest, for example: every invoice from this carrier is freight. What is still open gets a line of its own, with its amount, so that everybody can see how sure the picture is.",
          "**Which numbers do you show the head of finance?** The total, and that it matches the books. The five largest categories with their share. How much of the money is under contract. And how many suppliers there are for each category. Then the ideas: what each one saves in a full year, how much of that comes this year, and how sure I am.",
          "**You find the same cable at two prices. What do you do next?** First I check that it really is the same: part number, length, quantity and delivery terms. A higher price can include a rush delivery. If it is the same, I ask why one site pays more. Often it doesn't know about the contract of the other one. An example: we buy 10,000 cables at $12 and 5,000 at $9. With one price of $9, we save $30,000 a year.",
          "**How much spend did you manage in past roles?** Say a true number with its unit: [so many dollars a year, for which things, with how many suppliers]. Then say what you could decide alone, and what you only prepared. If you never had a budget of your own, say so, and name the nearest thing: [an order, a project or a tool that you chose, and what it cost]. A small true number is better than a large one that falls apart at the next question.",
          "**Where would you not save?** Where a failure costs more than the purchase. For a critical part from a single supplier, for safety, and for spare parts of a system that has to run, a safe supply comes first. I also leave alone what is too small. Half a day of my work on an invoice of $200 costs more than it can bring."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Showing savings before the data is right.** If finance finds one supplier twice in your list, they stop believing the rest. Compare your total with the books first.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Cutting suppliers only because there are many.** Nine cable suppliers can be too many. Or there is a reason, such as nine sites in nine regions. Ask the people who order before you promise a saving.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "What you see, and what it can mean",
        "tier": "more",
        "table": {
          "head": [
            "What you see",
            "What it can mean",
            "What to check next"
          ],
          "rows": [
            [
              "Many suppliers for one thing",
              "Every site buys for itself",
              "Is it the same item, and who orders it?"
            ],
            [
              "One item at different prices",
              "Not everybody uses the contract",
              "Quantity, delivery terms and date"
            ],
            [
              "A lot of money without a contract",
              "Nobody agreed on a price",
              "Will we buy it again, or was it once?"
            ],
            [
              "Many small invoices",
              "The work costs more than the goods",
              "One catalog, or one invoice a month"
            ],
            [
              "One supplier for a whole category",
              "Perhaps a good price, but also a risk",
              "What happens if this supplier fails?"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dcc-should",
    "title": "Should-cost: what a product should cost",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "order": 9,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "Add up what it costs to make a product, so that you can talk with the supplier about facts.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which six parts does a price have?",
        "a": "Material, work and machine, tools, packing and freight, overhead, and profit."
      },
      {
        "q": "Steel is 20% of the cost of a part, and it gets 10% more expensive. By how much may the cost go up?",
        "a": "By 2%: 10% of 20%."
      },
      {
        "q": "A mold costs $50,000. What does it add to each piece if you make 1 million, and if you make 100,000?",
        "a": "5 cents, and 50 cents."
      }
    ],
    "sources": [
      {
        "title": "Art of Procurement: Should-cost analysis, a guide",
        "url": "https://artofprocurement.com/blog/should-cost-analysis-my-guide-for-procurement"
      },
      {
        "title": "US federal buying rules: FAR 15.407-4, should-cost review",
        "url": "https://www.ecfr.gov/current/title-48/section-15.407-4"
      },
      {
        "title": "Wikipedia: Bic Cristal (what a simple pen is made of)",
        "url": "https://en.wikipedia.org/wiki/Bic_Cristal"
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "Take this pen. What should it cost, and what is its cost made of?",
        "p": "I build the cost from the bottom up. First the material: plastic for the barrel and the cap, the metal tip with its ball, the ink and its tube, and what is wasted. Then the work: the machines that form the plastic and put the pen together, and the people who run them. Next the tools, such as the molds, shared out over all pens they make. Then packing and freight, the overhead of the factory, and a fair profit. I say each number as a guess, with its unit. At the end I know roughly what it should cost, which part decides the price, and what to ask.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "Six parts: material, work and machine, tools, packing and freight, overhead, and profit.",
          "Material is more than what you hold in your hand. Add what is cut away or thrown away.",
          "Tools such as molds are paid for once and shared out over all pieces. So the quantity changes the cost of each piece.",
          "Say every guess aloud, with its unit, and say which one you trust least.",
          "The result opens a talk and doesn't end it: \"I get to about $26. Where is your cost higher than I think?\""
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Put numbers on it.** Yes, and all of them are guesses. About 5 grams of plastic at $2 a kilogram are 1 cent. The tip, the ball and the ink are 3 cents, and the machines and people 2 cents. Molds for $200,000 that make 100 million pens add 0.2 cents. Packing and freight are 1 cent. Together 7.2 cents. With 15% for overhead and 10% for profit, I get to about 9 cents. So if somebody asks for 15 cents, I want to know why.",
          "**Where do you get the numbers?** I weigh the part, and the drawing says which material it is. For metals and plastics there are public price lists, called indexes. For wages there are public statistics. How long the machine needs, I ask our engineers. For overhead and profit I take what is usual in this industry. And I ask the supplier, who often corrects a wrong guess at once.",
          "**The supplier asks for 30% more than your result. What do you do?** First I doubt my own number. Then I go through the parts with the supplier: material, time, waste, freight. Often one part explains most of the gap, such as a small batch or a special coating. If the cost is real, we look for a way to lower it together, for example a larger order or a simpler part. If nobody can explain the gap, I get a second quote.",
          "**How is this different from comparing bids, and from total cost?** Comparing bids shows what others would charge. A should-cost shows what it costs to make the product, so it also helps when there is only one supplier. The total cost of ownership looks at our side: what we pay after the purchase too, such as energy, repairs and disposal. For a large purchase I use all three.",
          "**When is it worth the work?** When there is a lot of money in one item, when only one supplier can make it, or when a supplier wants a higher price because of the material. Then I can check the reason. If steel is 20% of the cost and gets 10% more expensive, the cost goes up by 2%, and not by 10%. For small purchases, two quotes are faster.",
          "**You get a case about a cost model. How do you present it?** The result first, in one sentence. Then the parts in a small table, from the largest to the smallest, with my guesses marked. Then I change the two numbers that I trust least, and show how far the result moves: for example from $24 to $31. I end with what I would ask the supplier, and what I would do if the answer is no.",
          "**Which cost models have you built?** Use one real case: [what you had to find out, which parts you added up, where each number came from, and what was decided because of it]. Name the number that was wrong at first, and how you found out. If you never built one for a product, take the nearest thing: [what a project, a move or a tool would cost, part by part]. The method is the same, and you can say so."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Forgetting the profit, or setting it to zero.** A supplier who earns nothing leaves, or saves on quality. Name a fair profit, for example 10%.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Acting as if your number were the truth.** It is built from guesses. Show a range, and name the part that makes the difference.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "The six parts, in a simple pen",
        "tier": "more",
        "table": {
          "head": [
            "Part",
            "In a pen",
            "How to estimate it"
          ],
          "rows": [
            [
              "Material",
              "Plastic for barrel and cap, metal tip and ball, ink and its tube",
              "Weight times the price for a kilogram, plus waste"
            ],
            [
              "Work and machine",
              "Forming the plastic, putting the pen together",
              "Seconds for each pen, times the cost of the machine and its worker"
            ],
            [
              "Tools",
              "The molds for barrel and cap",
              "Price of the mold, divided by the pens that it makes"
            ],
            [
              "Packing and freight",
              "Box, pallet, truck or ship",
              "Freight for a pallet, divided by the pens on it"
            ],
            [
              "Overhead",
              "Building, energy, planning, sales",
              "A share on top, as is usual in this industry"
            ],
            [
              "Profit",
              "What the supplier earns",
              "A share of all costs, for example 10%"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dcc-qmsr",
    "title": "Supplier controls in regulated buying (FDA QMSR)",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "procurement",
      "vendors"
    ],
    "order": 10,
    "sub": "Why buying for a regulated product is a quality decision, not only a price decision.",
    "when": "About 15 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 4,
    "check": [
      {
        "q": "Since when has the QMSR applied?",
        "a": "February 2, 2026."
      },
      {
        "q": "Does FDA issue ISO 13485 certificates?",
        "a": "No. It neither requires nor issues them, and a certificate does not exempt a maker from inspection."
      },
      {
        "q": "What does dual sourcing mean?",
        "a": "Keeping two qualified suppliers for one material."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How is buying different in a regulated manufacturing company?",
        "p": "A supplier or a material cannot change on price alone, because the material is part of a controlled product. For medical devices in the US, FDA's Quality Management System Regulation, or QMSR, applies, and it builds in the ISO 13485 standard. In practice, buyers use only suppliers that quality has approved, and the purchase order names the exact specification. Incoming material is then checked against it.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A change of supplier or material is a quality decision, not only a price decision.",
          "Buyers use only suppliers that quality has evaluated and approved.",
          "The purchase order names the exact specification, and incoming material is checked against it.",
          "Quality and engineering decide whether a supplier's planned change needs testing before it is accepted.",
          "A second source for critical materials is qualified early."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A supplier wants to move production to another site. What do you do?** I treat it as a quality question. Quality and engineering decide whether the change needs testing before we accept it.",
          "**Why start on a second source early?** A new source must pass the same evaluation before it can be used. With one source, there is no quick alternative if it fails.",
          "**What can FDA inspectors look at in purchasing?** FDA now intends to review supplier audit records during inspections, which it did not do before. Outsourcing and purchasing is one of its six requirement areas."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Switching to a cheaper supplier and telling quality afterward. Quality must evaluate and approve the supplier first, because the material is part of a controlled product.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Assuming the medical device rules cover everything you buy. It depends on the product, so ask the employer's quality team which rules apply.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>In regulated manufacturing, a change of supplier or material is a quality decision, not only a price decision.</li>\n            <li>US medical device makers have followed FDA's QMSR since February 2, 2026. It builds in ISO 13485.</li>\n            <li>Buy from evaluated and approved suppliers, name the exact specification, and check material on receipt.</li>\n            <li>FDA can now review supplier audit records during inspections.</li>\n            <li>Qualify a second source for critical materials early.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for buyers at medical device and life sciences makers, whose postings ask for regulated manufacturing experience, supplier risk work and dual sourcing. No candidate report for these roles was found. Other roles in this family can skip this section.</p>\n\n        <h3>Supplier controls under the QMSR <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>QMSR.</b> FDA's Quality Management System Regulation for medical devices has applied since February 2, 2026. It incorporates the international standard ISO 13485:2016 by reference.</li>\n          <li><b>Outsourcing and Purchasing</b> is one of the six areas FDA uses to group the QMSR's requirements.</li>\n          <li><b>Supplier audit records.</b> FDA intends to review them during inspections, which it did not do before.</li>\n          <li><b>Certificates.</b> FDA neither requires nor issues ISO 13485 certificates, and a certificate does not exempt a maker from inspection.</li>\n        </ul>\n        <p>In practice, buyers at these makers usually work as below. ISO 13485's purchasing clause is a paid standard and was not read for this page, so check the details with the employer's quality team.</p>\n        <ol>\n          <li>Buy only from suppliers that quality has evaluated and approved.</li>\n          <li>Name the exact specification on the purchase order.</li>\n          <li>Check incoming material against that specification.</li>\n          <li>Treat a supplier's planned change of material, site or process as a quality question: quality and engineering decide whether it needs testing before it is accepted.</li>\n        </ol>\n        <p>Whether the materials you would buy fall under the device rules depends on the product, so ask which rules apply.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How is buying different in a regulated manufacturing company?</b></p>\n          <p>The difference is that a supplier or a material cannot change on price alone, because the material is part of a controlled product. In the US, if the product is a medical device, the FDA's Quality Management System Regulation applies. It took effect on February 2, 2026, and it builds in ISO 13485, which has purchasing requirements. In practice, buyers work only with suppliers that quality has evaluated and approved, the purchase order names the exact specification, and incoming material is checked against it. If a supplier plans to change a material, a site or a process, quality and engineering decide whether it needs testing before it is accepted. FDA inspectors can now review supplier audit records. For supply risk, I would look early for a second qualified source for critical materials, because a new source must pass the same evaluation before it can be used.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>QMSR</b>: FDA's Quality Management System Regulation for medical devices, in effect since February 2, 2026. <b>ISO 13485</b>: the international quality management standard for medical devices; the QMSR incorporates its 2016 edition by reference. <b>Supplier audit records</b>: the records of a maker's audits of its suppliers; FDA now intends to review them during inspections. <b>Dual sourcing</b>: keeping two qualified suppliers for one material. <b>Single source of supply</b>: one supplier or facility, with no quick alternative if it fails.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr\" target=\"_blank\" rel=\"noopener\">FDA, Quality Management System Regulation</a>, <a href=\"https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions\" target=\"_blank\" rel=\"noopener\">FDA, QMSR frequently asked questions</a>, <a href=\"https://www.gao.gov/products/gao-17-768\" target=\"_blank\" rel=\"noopener\">GAO-17-768, single sources of supply</a>, <a href=\"https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Santa-Clara/Procurement-Buyer---Genomics-Materials_4041210\" target=\"_blank\" rel=\"noopener\">Agilent Procurement Buyer posting</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Since when has the QMSR applied?</summary><p class=\"ans\">February 2, 2026.</p></details>\n        <details><summary>Does FDA issue ISO 13485 certificates?</summary><p class=\"ans\">No. It neither requires nor issues them, and a certificate does not exempt a maker from inspection.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=pr-18,pr-19&amp;start=1\">Quiz me on regulated buying <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-mrp",
    "title": "MRP, shortages and expediting",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply",
      "procurement"
    ],
    "order": 11,
    "sub": "How a manufacturing buyer turns a build plan into purchase orders, and what to do when a part runs short.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 5,
    "check": [
      {
        "q": "Gross need 300, on hand 60, scheduled receipt 40. What is the net requirement?",
        "a": "300 − 60 − 40 = 200."
      },
      {
        "q": "Who decides whether to change the build schedule when a part is late?",
        "a": "Planning, using the real date and the options, with their cost, that the buyer brings."
      },
      {
        "q": "What does a planning time fence do?",
        "a": "It stops the plan changing automatically inside the near weeks, so suppliers are not chasing changes inside their lead time."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does MRP work?",
        "p": "MRP, material requirements planning, turns the build plan into orders for parts: what to order, how many and when. It multiplies the plan through the bill of materials to get the gross need for each part. It subtracts stock on hand and orders already placed and due, which leaves the net need. Then it plans the order one lead time before the need date.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The build plan times the quantity per unit in the bill of materials gives the gross requirement.",
          "The net requirement is the gross requirement minus projected stock on hand minus scheduled receipts, which are orders already placed and due.",
          "The order is released one lead time before the need date, so a part needed in week 6 with a 2-week lead time is ordered in week 4.",
          "The buyer turns planned orders into purchase orders, checks price and quantity, and gets the supplier to confirm a date.",
          "If the confirmed date is later than the need date, there is a shortage, and I work it before it stops the line."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A part will run out before the supplier's next delivery. What do you do?** I check the real stock and get the supplier's date in writing. I look for a partial shipment, faster freight or an approved alternate, then give planning the options early.",
          "**Which KPIs would you watch as a planner?** Service: fill rate (demand met from stock) and shortages that stopped work. Supply: on-time delivery and past-due orders. Money: inventory turns, excess stock and premium freight. Also forecast bias.",
          "**What does a planner do from end to end?** Daily, shortages and confirmations. Weekly, an MRP run, its exception messages (orders to release, move or cancel) and purchase orders. Monthly, supply gaps and options for sales and operations planning.",
          "**How would you improve our planning process?** I fix the master data first, because wrong lead times make every plan wrong. Then I set safety stock by item class, firm the near weeks and cut false exceptions.",
          "**What is the difference between the master schedule and MRP?** The master schedule says which products we finish, how many and when. It comes from the forecast and the customer orders, minus what we have. MRP takes it down to the parts: it uses the bill of materials and the stock, and says what to order and when. So a change in the master schedule can change the orders for every part below it.",
          "**A delivery fails the incoming check. What do you do?** I keep the parts apart, so that nobody uses them, and check what we have already built with the same lot. With the quality team I decide: send it back, rework it, or use it as it is. A rejection goes out in writing, at once and with the reason, because waiting too long can count as accepting it. The supplier repairs or replaces the parts at its own cost. Then I ask for the cause and a lasting fix, with dates, often as an 8D report, and we check the next deliveries more closely."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The report shows a shortage, so I expedite at once.\" Check the report against the real stock first. A wrong count makes everything else wrong.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I will tell planning when the supplier has fixed it.\" That is too late. Planning needs the real date early, with options and costs, to change the build schedule before the line stops.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I use the lead time from the supplier's quote.\" Set lead times from actual receipts. Wrong lead times make every plan wrong.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>MRP turns the build plan into part needs through the bill of materials.</li>\n            <li>Net requirement = gross need − stock on hand − orders already placed and due.</li>\n            <li>Order date = need date − lead time.</li>\n            <li>Work the shortage and past-due reports every day, starting with the part that would stop a line first.</li>\n            <li>Tell planning the real date early, with options: a partial shipment, faster freight or an approved alternate part.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for buyers at manufacturers. A few candidate reports for buyers at manufacturers ask how MRP and the shortage report work in the ERP system. Other roles in this family can treat this as background.</p>\n\n        <h3>How MRP works out what to order <span class=\"tier tier-more\">More important</span></h3>\n        <p>MRP, material requirements planning, starts from the build plan: how many units of each product to make in each week. It breaks each product down through its bill of materials, then nets and offsets:</p>\n        <ol>\n          <li><b>Gross requirement:</b> units to build × quantity per unit from the bill of materials.</li>\n          <li><b>Net requirement:</b> gross requirement − projected stock on hand − scheduled receipts, which are orders already placed and due.</li>\n          <li><b>Planned order release:</b> the net requirement, ordered one lead time before it is needed.</li>\n        </ol>\n        <p><b>Worked example.</b> A board needs 2 connectors. The plan builds 150 boards in week 6, so the gross requirement is 300 connectors. 60 connectors are in stock and not needed before then, and an order of 40 is due in week 5. The net requirement is 300 − 60 − 40 = 200. With a 2-week lead time, the planned order of 200 is released in week 4.</p>\n        <p>The buyer turns planned orders into purchase orders and gets each supplier to confirm a date. Real systems also round orders to lot sizes and add safety stock, so the numbers are rarely this clean.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How does MRP work?</b></p>\n          <p>MRP starts from the build plan: how many units of each product we will make in each week. It multiplies that plan through the bill of materials to get the gross requirement for every part. Then it nets: it subtracts the stock on hand and the scheduled receipts, which are the orders already placed and due. What is left is the net requirement. Then it offsets by the lead time. So if we need 200 connectors in week 6 and the supplier takes two weeks, the system plans an order release in week 4. As the buyer, I turn those planned orders into purchase orders, check the price and the quantity, and get the supplier to confirm a date. If the confirmed date is later than the need date, the plan has a shortage, and I work it before it reaches the line.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>MRP</b>: material requirements planning; works out what to order and when, from the build plan, the bill of materials, stock and lead times. <b>Bill of materials (BOM)</b>: the list of parts and quantities in one unit of a product. <b>Gross requirement</b>: units to build × quantity per unit. <b>Net requirement</b>: gross requirement minus projected stock on hand minus scheduled receipts. <b>Scheduled receipt</b>: an order already placed and expected to arrive. <b>Planned order release</b>: when to place the order: the need date minus the lead time.</p>\n\n        <h3>Working the shortage report <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Shortage report:</b> the list, from the ERP system, of parts whose supply does not cover demand. ERP is the company's main business system, such as SAP or Oracle.</li>\n          <li><b>Open order and past-due reports:</b> purchase orders not yet received, and those already late.</li>\n        </ul>\n        <p>Work them in order of impact: the part that would stop a line first comes first. For that part:</p>\n        <ol>\n          <li>Get the real date from the supplier, in writing.</li>\n          <li>Ask for a partial shipment of what is ready, or for faster freight.</li>\n          <li>Check approved alternate parts and stock at other sites.</li>\n          <li>Tell planning the real date early, with the options and their cost, so they can change the build schedule before the line stops.</li>\n          <li>Record the cause, so repeat problems show up on the supplier's scorecard.</li>\n        </ol>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A part will run out before the supplier's next delivery. What do you do?</b></p>\n          <p>First I find out how big the problem is: when we run out, which build stops, and how many units are at risk. I check the shortage report against the real stock, because a wrong count makes everything else wrong. Then I call the supplier and get a confirmed date in writing. I ask what they can ship now, even a partial quantity, and whether faster freight would pull the date in. At the same time I look for other supply: an approved alternate part, stock at another site, or another qualified supplier. Then I tell planning the real date and the options early, with the cost of each, such as air freight against a one-week slip. They decide the build schedule with the facts in hand. Afterward I record the cause, so repeat problems show up in the supplier's scorecard.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Shortage report</b>: the ERP list of parts whose supply does not cover demand. <b>Past-due order</b>: a purchase order not received by its confirmed date. <b>Expediting</b>: pushing an order to arrive sooner, for example by faster freight or a partial shipment. <b>Partial shipment</b>: shipping the part of an order that is ready now. <b>Approved alternate</b>: another part that engineering has approved to use in place of the usual one. <b>ERP</b>: the company's main business system, such as SAP or Oracle, where MRP runs.</p>\n        <h3>Planner KPIs <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">Candidate reports for planners at manufacturers ask which KPIs a planner watches, then what a planner does from end to end and how to improve the planning process. Targets differ by company, so say how you would set one: from what the business needs, last year's level and the cost of each point.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Measure</td><td>What it measures</td><td>What moves it</td></tr>\n          <tr><td>Supplier on-time delivery</td><td>Lines received by the confirmed date ÷ all lines due. Agree whether the confirmed or the requested date counts</td><td>Late confirmations, supplier capacity, lead times set too short</td></tr>\n          <tr><td>Fill rate or service level</td><td>Share of demand met from stock, against the level set for each item class</td><td>Safety stock, forecast bias, supplier delivery</td></tr>\n          <tr><td>Past-due orders</td><td>Open lines past their confirmed date, by count and value, and how old they are</td><td>How often you follow up, supplier problems</td></tr>\n          <tr><td>Shortages that stopped work</td><td>Line stops or late builds caused by a missing part. The one leaders care about most; aim for none</td><td>All the other measures in this table, and how early shortages are seen</td></tr>\n          <tr><td>Inventory turns or days of supply</td><td>Cost of goods sold ÷ average inventory; 365 ÷ turns. Set with finance for each item class</td><td>Lot sizes, safety stock, orders placed too early</td></tr>\n          <tr><td>Excess and obsolete stock</td><td>Value of stock above the demand in the planning horizon, or with no demand at all</td><td>Forecast bias, last-time buys, design changes</td></tr>\n          <tr><td>Forecast accuracy and bias</td><td>Weighted MAPE and bias by product family. Bias should stay near zero</td><td>The demand review, new products, promotions</td></tr>\n          <tr><td>Premium freight</td><td>Money spent to expedite</td><td>Late orders, changes inside the lead time</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Which KPIs would you watch as a planner?</b></p>\n          <p>I would watch a few that cover service, supply and money. For service, the fill rate against the target for each item class, and above all any shortage that stopped a line, because that is what the business feels. For supply, supplier on-time delivery against the confirmed date, and the past-due orders by age, because they show the shortages coming. For money, inventory turns or days of supply, excess and obsolete stock, and premium freight, because a planner can buy service with inventory and expediting. And forecast bias by product family, because a bias that nobody measures drives both shortages and excess. I would look at the trend each week, not one number, and agree the targets with operations and finance.</p>\n        </div>\n\n        <h3>The planning cycle and how to improve it <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Every day</td><td>Work the shortage and past-due reports; confirm dates; expedite what would stop a line</td></tr>\n          <tr><td>Every week</td><td>Refresh demand, run MRP, work its exception messages (orders to release, pull in, push out or cancel), turn planned orders into purchase orders, check supplier confirmations against need dates</td></tr>\n          <tr><td>Every month</td><td>Bring the supply gaps and options to the S&amp;OP supply review; review the KPIs and the planning settings of the items that missed most</td></tr>\n        </table></div>\n        <p><b>How to improve it</b>, in the order that usually pays most:</p>\n        <ol>\n          <li><b>Fix the master data.</b> Set lead times from actual receipts, not from the quote, and correct lot sizes and units of measure.</li>\n          <li><b>Set safety stock by item class</b>, from a service level, not one number for every item.</li>\n          <li><b>Firm the near weeks.</b> A planning time fence stops MRP changing the plan by itself inside the supplier's lead time, so the supplier is not chasing changes.</li>\n          <li><b>Cut exception noise.</b> Fix the settings that cause the most exception messages, so the real ones stand out.</li>\n          <li><b>Share the forecast</b> with key suppliers so they can plan their capacity.</li>\n          <li><b>Measure the result</b> with the planner KPIs, before and after each change.</li>\n        </ol>\n        <h3>Follow-up chain: from MRP to a better plan <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How does MRP work? <strong>You say:</strong> It takes the build plan through the bill of materials to gross needs, subtracts stock and open orders to get net needs, and offsets each by its lead time to say when to order.</li>\n          <li><strong>Then:</strong> Which KPIs would you watch? <strong>You say:</strong> Shortages that stopped work and fill rate for service; supplier on-time delivery and past-due orders for supply; turns, excess stock and premium freight for money; and forecast bias.</li>\n          <li><strong>Then:</strong> Walk me through what a planner does from end to end. <strong>You say:</strong> Daily shortages and confirmations, a weekly MRP run with its exception messages and new purchase orders, and the monthly S&amp;OP supply review with the gaps and options.</li>\n          <li><strong>Then:</strong> How would you improve our planning process? <strong>You say:</strong> First I would check the master data, because wrong lead times make every plan wrong. Then safety stock by item class, a time fence on the near weeks, and fewer false exception messages, measured with the same KPIs before and after.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Exception message</b>: an MRP note telling the planner to release, pull in, push out or cancel an order. <b>Planning time fence</b>: the period near today inside which the plan is not changed automatically. <b>Excess and obsolete stock</b>: stock beyond foreseeable demand, or with none at all. <b>Premium freight</b>: extra freight cost paid to speed up a shipment. <b>Master data</b>: the lead times, lot sizes, units and suppliers that the plan uses.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf\" target=\"_blank\" rel=\"noopener\">MIT OpenCourseWare, material requirements planning</a>, <a href=\"https://www.bauer.uh.edu/egardner/3301H%20Operations%20Management/OM%20Text/4MRP-1.pdf\" target=\"_blank\" rel=\"noopener\">University of Houston MRP notes</a>, <a href=\"https://en.wikiversity.org/wiki/Materials_Requirements_Planning\" target=\"_blank\" rel=\"noopener\">Wikiversity, materials requirements planning</a>, <a href=\"https://www.mty.ascm.org/s/CPIM-8-ECM.pdf\" target=\"_blank\" rel=\"noopener\">ASCM CPIM 8.0 exam content manual, planning measures and time fences</a>, <a href=\"https://docs.oracle.com/cd/E18727_01/doc.121/e15188/T478564T479135.htm\" target=\"_blank\" rel=\"noopener\">Oracle, time fence control</a>, <a href=\"https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/master-production-scheduling-and-material-requirements-planning.html\" target=\"_blank\" rel=\"noopener\">Oracle, master schedule and MRP</a>, <a href=\"https://www.law.cornell.edu/ucc/2/2-602\" target=\"_blank\" rel=\"noopener\">UCC 2-602, rejecting goods</a>, <a href=\"https://www.law.cornell.edu/ucc/2/2-606\" target=\"_blank\" rel=\"noopener\">UCC 2-606, when goods count as accepted</a>, <a href=\"https://www.ecfr.gov/current/title-48/section-46.407\" target=\"_blank\" rel=\"noopener\">FAR 46.407, goods that fail</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Gross need 300, on hand 60, scheduled receipt 40. What is the net requirement?</summary><p class=\"ans\">300 − 60 − 40 = 200.</p></details>\n        <details><summary>A part is needed in week 6 and takes 2 weeks to arrive. When is the order released?</summary><p class=\"ans\">Week 4.</p></details>\n        <details><summary>Who decides whether to change the build schedule when a part is late?</summary><p class=\"ans\">Planning, using the real date and the options, with their cost, that the buyer brings.</p></details>\n        <details><summary>Name one planner KPI each for service, supply and money.</summary><p class=\"ans\">For example: shortages that stopped work, supplier on-time delivery, and inventory turns.</p></details>\n        <details><summary>What does a planning time fence do?</summary><p class=\"ans\">It stops the plan changing automatically inside the near weeks, so suppliers are not chasing changes inside their lead time.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=su-14,su-15,su-31,su-32&amp;start=1\">Quiz me on MRP <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-excess",
    "title": "Old and excess stock",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "order": 10,
    "from": "research/72-plan-review-datacenter-program.md",
    "sub": "Sell now or wait, who can still use it, and how to keep it from happening again.",
    "when": "About 10 minutes",
    "check": [
      {
        "q": "Which number doesn't count when you decide about old stock?",
        "a": "What you paid for it. That money is gone, whatever you do."
      },
      {
        "q": "You get $60 for a part today, or perhaps $65 in six months. Keeping it costs $2 a month. What do you do?",
        "a": "Sell today: $65 less $12 is $53."
      },
      {
        "q": "1,200 pieces are on the shelf, and you use 100 a month. How long does the stock last?",
        "a": "12 months."
      }
    ],
    "sources": [
      {
        "title": "QuickBooks: What are carrying costs?",
        "url": "https://quickbooks.intuit.com/r/growing-complex-businesses/carrying-costs/"
      },
      {
        "title": "Journal of Accountancy: Stock is measured at the lower of cost and net realizable value",
        "url": "https://www.journalofaccountancy.com/news/2015/jul/fasb-inventory-measurement-guidance-201512693/"
      },
      {
        "title": "Shopify: Obsolete inventory, how to find it and what to do with it",
        "url": "https://www.shopify.com/retail/obsolete-inventory"
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "Old stock sits on the shelf. Do you sell it now, or wait for a better price?",
        "p": "I look forward, not back. What we paid is gone, so it doesn't decide. First I ask if somebody can still use it: another site, another product, or the supplier, who may take it back. If not, I compare two numbers: what I get today, and what I expect to get later, less the cost of keeping it until then. That cost is the money that is tied up, the space, the insurance, and the risk that the part loses its value. Electronics usually get cheaper with time, so I sell now, unless I have a real buyer with a date. Then I find out why we had too much.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "ul": [
          "What you paid is gone, whatever you do. It doesn't count in the decision.",
          "Keeping stock costs money, often 15% to 30% of its value in a year: money that is tied up, space, insurance, and parts that get lost or too old.",
          "Look for the best use first: use it elsewhere, give it back, sell it, take it apart for spare parts, recycle it.",
          "Waiting needs a reason: a buyer, a date and a price. Hope isn't one.",
          "Talk to finance early. In the books, old stock may have to be written down to what it can still bring."
        ],
        "tier": "more"
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "ul": [
          "**Can you show me the calculation?** We have 500 parts that cost $100 each. Today a dealer pays $60. In six months we might get $65. Keeping a part costs about 2% of its price a month, so $2, and $12 in six months. $65 less $12 is $53, and that is less than $60. So I sell today and get $30,000. To make waiting worth it, somebody would have to pay more than $72.",
          "**How do you know that something is too much?** I compare the stock with what we use. An example: 1,200 pieces are on the shelf, and we use 100 a month, so they last a year. If a delivery takes two months, four months of stock are enough, and about 800 pieces are too many. I also look for parts that nobody has touched for a year. But before I call them dead, I ask the engineers. A spare part for an old machine can lie still for years and still be needed.",
          "**What is the difference between excess and obsolete stock?** Excess stock is still good, but it is more than we need: enough for a year, when four months would do. Obsolete stock has no use any more, for example because the product changed. Excess gets smaller by itself if we stop ordering. Obsolete stock doesn't, so somebody has to decide what happens to it.",
          "**Finance doesn't want to sell below the value in the books. What do you say?** The loss is there already. Selling only shows it. Under US accounting rules, stock that will bring less than it cost has to be written down anyway. I show both ways side by side: the money today, and the smaller amount later, after the cost of keeping it. Finance decides on the date, because the loss shows in the result of that quarter.",
          "**How do you keep it from happening again?** I look for the cause of each large case. Often it is one of four: the forecast was too high, the smallest order was larger than the need, a product changed and nobody told the buyer, or somebody ordered more to be safe. Then we change that: smaller orders more often, a date for the last order when a product ends, and a list every month of the parts that no longer move.",
          "**What do you do with old servers and drives?** The data comes first. No drive leaves before it was erased or destroyed, with a record of its serial number. Then it is the same question again: can another site use the machines, does the maker take them back, or does a dealer buy them? The rest goes to a recycler with a certificate, and I keep the proof."
        ],
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**\"We paid $100 for it, so we can't sell it for $60.\"** The $100 are gone either way. Only what comes next counts.",
        "tier": "more"
      },
      {
        "part": "trap",
        "h": "Trap",
        "trap": "**Throwing everything out to have empty shelves.** First check for spare parts that a running system needs, for drives with data, and for parts that the law calls hazardous waste, such as some batteries.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Five ways out, in this order",
        "tier": "more",
        "table": {
          "head": [
            "Way",
            "When it fits",
            "What to watch"
          ],
          "rows": [
            [
              "Use it somewhere else",
              "Another site or product needs it",
              "The freight, and whether the version still fits"
            ],
            [
              "Give it back to the supplier",
              "It is new, and the contract allows it",
              "A fee for the return, and the last date for it"
            ],
            [
              "Sell it",
              "Somebody still buys it",
              "The price after freight and work, and no data on it"
            ],
            [
              "Take it apart for spare parts",
              "You still run the same machines",
              "Keep only what you will use"
            ],
            [
              "Recycle it",
              "Nobody pays for it any more",
              "Proof of what happened to drives and batteries"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "dcc-freight",
    "title": "Freight cost analysis",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply"
    ],
    "order": 12,
    "sub": "Freight modes and rates, a spend analysis on a small table, comparing carrier quotes, late deliveries, where freight data comes from (ERP, TMS and freight audit), invoice matching, routing guides, landed cost, expediting, 3PLs and customs holds.",
    "when": "About 80 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": [
      {
        "title": "NMFTA on the July 2025 NMFC changes",
        "url": "https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/"
      }
    ],
    "check": [
      {
        "q": "A pallet is 48 × 40 × 50 inches and 600 pounds. What is its density?",
        "a": "96,000 ÷ 1,728 = 55.6 cubic feet; 600 ÷ 55.6 = 10.8 pounds per cubic foot, class 92.5."
      },
      {
        "q": "Carrier A: $1,000 at 95% acceptance. Spot: $1,400. Expected cost per load with spot as the backup?",
        "a": "0.95 × 1,000 + 0.05 × 1,400 = $1,020."
      },
      {
        "q": "Which EDI message tells you whether a carrier took a load?",
        "a": "The 990, the carrier's reply to a 204 load tender. The share of tenders accepted is the tender acceptance rate."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you find savings in our freight spend?",
        "p": "I would build one clean table of a year of shipments and check it against the carrier invoices first, because duplicate and wrong charges are the quickest savings. Then I break the spend down by lane, carrier and mode, per pound or per pallet. I look for small shipments to combine, extra fees that repeat, and lanes that cost much more than similar ones. Each saving gets a dollar figure and a service risk.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I audit the invoices against the agreed rates before I analyze anything.",
          "I compare similar lanes by cost per pound or per pallet, not by total spend.",
          "I look for many small LTL (less than truckload) shipments on one lane that could go together as one truckload.",
          "I look for accessorials, which are fees for extra service such as liftgate or redelivery, that repeat at the same customers.",
          "I give each saving a dollar estimate and a service risk, and I score carriers on on-time pickup and delivery, claims and how often they accept our loads."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you choose a shipping mode?** By size, distance and urgency. A few boxes go parcel, one to six pallets LTL, a nearly full trailer truckload. Long lanes can use rail; urgent freight flies.",
          "**How do you compare carrier quotes that are structured differently?** I re-rate a sample of our own shipments with each quote. I include minimums, fuel and the accessorials we really use, then I compare the totals.",
          "**You cut transport cost 8%. How do you know it is real?** I compare cost per hundred pounds on the same lanes before and after, with fuel shown apart. Total spend also moves with volume and fuel prices.",
          "**How do you join shipments to invoices when the keys do not match?** I clean the keys, then match on the carrier's PRO (tracking) number, then the bill of lading, then date, lane and weight. I count unmatched rows on both sides.",
          "**Deliveries are late. Is it the carrier or the warehouse?** I split each late order into warehouse time, pickup delay and transit time. I compare each part with its own standard."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The carrier with the lowest rate is the cheapest.\" Not if it turns down your loads. Compare the expected cost per load, because rejected loads can go to the more expensive spot market.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"A 75% discount beats a 65% discount.\" Each discount comes off that carrier's own base rates. Only the net cost on your own shipments tells you which is cheaper.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The overseas supplier has the lowest price, so it wins.\" Compare landed cost: price, freight, insurance, duty and fees. Then add the cost of extra stock for the longer lead time.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Build one clean table of shipments and check it against the invoices first.</li>\n            <li>Break the spend down by lane, carrier and mode, and per pound or per pallet.</li>\n            <li>Look for consolidation, repeated accessorials, and lanes priced far above similar lanes.</li>\n            <li>Score carriers on on-time pickup and delivery, claims and tender acceptance.</li>\n            <li>Give each saving a dollar figure and a service risk.</li>\n            <li>Pick the mode by size, distance and urgency: parcel, LTL (less than truckload), truckload, intermodal, air or ocean.</li>\n            <li>Compare carrier quotes by re-rating your own shipments, and suppliers by landed cost.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for logistics analysts: a logistics analyst posting names freight spend, accessorials, carrier performance, transportation bids, scorecards and freight audit, and several candidate reports for this role describe an Excel task or a data set to analyze. The worked questions here come from two vendor question lists from late 2026, not from candidate reports, so for planners and the other roles in this family this topic is Less important. Planners should still read Late deliveries: carrier or warehouse? and Modes: which one wins when, because a logistics planner posting asks for the root causes of late arrivals and for lead times by lane and mode. Buyers who compare suppliers in different countries should still read Landed cost: comparing suppliers in different places.</p>\n\n        <h3>Finding savings in a year of freight bills <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><b>One table.</b> A year of shipments: lane (origin and destination), mode, carrier, weight, pallets, linehaul, fuel and each accessorial charge.</li>\n          <li><b>Audit first.</b> Check the table against the invoices and the agreed rates. Duplicate and wrong charges are the quickest savings.</li>\n          <li><b>Break it down.</b> Spend by lane, carrier and mode, and cost per pound or per pallet, so that similar lanes can be compared.</li>\n          <li><b>Look for three patterns.</b> Many small LTL shipments on one lane that could ride together as a truckload. Accessorials such as liftgate or redelivery that repeat at the same customers. Lanes that cost much more than similar lanes.</li>\n          <li><b>Price each idea.</b> A dollar saving and a service risk, so that a cheaper rate does not buy late deliveries.</li>\n        </ol>\n        <p><b>Worked example.</b> Three LTL shipments a week on one lane cost $450 each, $1,350 in all. One truckload at $1,000 could carry all three if the first two wait a day or two. The saving is $350 a week, about $18,000 a year, and the cost is a slower first delivery.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you find savings in our freight spend?</b></p>\n          <p>I would start with one clean table of a year of shipments: lane, mode, carrier, weight, pallets, linehaul, fuel and each accessorial charge. I would check it against the freight invoices first, because duplicate or wrong charges are the quickest savings. Then I break the spend down by lane, carrier and mode, and per pound or per pallet, so similar lanes can be compared. I look for three patterns: many small LTL shipments on one lane that could ride together as a truckload, accessorials such as liftgate or redelivery that repeat at the same customers, and lanes that cost much more than similar lanes. I also check service on a carrier scorecard: on-time pickup and delivery, claims, and how often the primary carrier accepts our loads. Each saving gets a dollar estimate and a service risk, so a cheaper rate does not buy late deliveries.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Lane</b>: an origin and destination pair, such as one plant to one warehouse. <b>Linehaul</b>: the base charge for moving the freight, before fuel and extras. <b>Accessorial charge</b>: a fee beyond linehaul for extra service, such as liftgate, inside delivery, an appointment or delivery to a place with limited access. <b>Consolidation</b>: combining small shipments on one lane into fewer, larger loads. <b>Freight audit</b>: checking carrier invoices against the agreed rates before payment. <b>Cost per pound</b>: total cost ÷ weight; lets you compare lanes of different size.</p>\n\n        <h3>A spend analysis on a small table <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">A year of shipments from one plant, already checked against the invoices. Cwt means a hundredweight, 100 pounds. The first three lanes are of similar length.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Lane</th><th>Shipments</th><th>Pounds</th><th>Linehaul and fuel</th><th>Accessorials</th><th>Total</th><th>Per cwt</th></tr>\n          <tr><td>1. Plant to DC East</td><td>156</td><td>312,000</td><td>$70,200</td><td>$1,800</td><td>$72,000</td><td>$23.08</td></tr>\n          <tr><td>2. Plant to DC Central</td><td>52</td><td>260,000</td><td>$52,000</td><td>$500</td><td>$52,500</td><td>$20.19</td></tr>\n          <tr><td>3. Plant to DC South</td><td>104</td><td>208,000</td><td>$62,400</td><td>$1,600</td><td>$64,000</td><td>$30.77</td></tr>\n          <tr><td>4. DC East to stores</td><td>300</td><td>150,000</td><td>$45,000</td><td>$15,000</td><td>$60,000</td><td>$40.00</td></tr>\n          <tr><td>Total</td><td>612</td><td>930,000</td><td>$229,600</td><td>$18,900</td><td>$248,500</td><td>$26.72</td></tr>\n        </table></div>\n        <ol>\n          <li><b>Lane 1, consolidation.</b> Three LTL shipments a week of about 2,000 pounds, about $462 each. If a truckload on the lane costs about $1,000, one load a week costs $52,000 a year against $72,000: about $20,000 saved, and the first orders of each week wait a day or two.</li>\n          <li><b>Lane 3, an outlier.</b> The same 2,000-pound average as lane 1 over a similar distance, yet $30.77 against $23.08 per cwt. At lane 1's rate it would cost 2,080 cwt × $23.08 = $48,000, so up to $16,000 is at stake. First ask why: the freight class billed, the carrier's discount, or reweigh charges.</li>\n          <li><b>Lane 4, accessorials.</b> $15,000 of $60,000, a quarter of the lane. Find which stores they come from. Liftgates, missed appointments and redeliveries that repeat at the same stores can often be fixed with the right details on the bill of lading. If half are avoidable, that is $7,500.</li>\n          <li><b>Lane 2</b> is the cheapest per cwt because its shipments are larger, about 5,000 pounds each. Leave it alone.</li>\n        </ol>\n        <p>In all, about $43,500, or 17.5% of the spend, each with its service cost: slower first deliveries on lane 1, a carrier change on lane 3, and store visits on lane 4. Present them in that order, largest and surest first.</p>\n        <h3>Follow-up chain: freight savings <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Describe a freight saving you found and what it traded away. <strong>You say:</strong> One real example in STAR order: the lane, what the data showed, what you changed, the saving in dollars and the service cost you accepted, such as a day more in transit. If you have none, walk through a lane like lane 1 and say so.</li>\n          <li><strong>Then:</strong> You cut transport cost 8%. What got worse? <strong>You say:</strong> I would check on-time delivery, transit days and damage claims on the lanes I changed, tender acceptance by the new carrier, and inventory: larger, less frequent shipments raise the average stock at the receiving end.</li>\n          <li><strong>Then:</strong> How do you know the 8% is real? <strong>You say:</strong> I compare cost per cwt on the same lanes before and after, with the fuel surcharge shown apart, because total spend moves with volume and fuel prices. A saving that only follows lower volume is not a saving. If shipment sizes changed too, I re-rate this year's shipments at last year's rates.</li>\n        </ol>\n\n        <h3>Modes: which one wins when <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Mode</th><th>What moves</th><th>When it wins</th><th>What it costs you</th></tr>\n          <tr><td>Parcel</td><td>Single boxes</td><td>Small, light shipments to many addresses</td><td>Light, bulky boxes are billed by size as well as weight</td></tr>\n          <tr><td>LTL</td><td>Usually 1 to 6 pallets, under about 12 feet of trailer</td><td>Shipments too big for parcel and too small to fill a trailer; you pay for your share</td><td>Several stops and more handling, so slower and more damage risk</td></tr>\n          <tr><td>Volume LTL</td><td>More than about 6 pallets, less than a trailer</td><td>Large partial loads</td><td>Ask for a volume quote and compare it with a truckload</td></tr>\n          <tr><td>Truckload (FTL)</td><td>One shipper's 53-foot trailer</td><td>Enough freight to fill or nearly fill a trailer; goes straight to its destination</td><td>You pay for the whole trailer, full or not</td></tr>\n          <tr><td>Intermodal</td><td>A container or trailer by rail for the long haul, with a truck at each end (drayage)</td><td>Long, dense lanes, such as Los Angeles to Chicago; generally not competitive under about 500 miles</td><td>About a day slower than a truck</td></tr>\n          <tr><td>Air</td><td>Urgent or high-value freight</td><td>When the cost of waiting is higher than the freight</td><td>The most expensive; billed on the higher of actual and volumetric weight</td></tr>\n          <tr><td>Ocean</td><td>Full containers, or shared space for smaller loads</td><td>International freight that can wait weeks</td><td>Slow, with port and customs time; demurrage and detention if containers sit</td></tr>\n        </table></div>\n        <p class=\"small\">Air freight bills the higher of the actual weight and the volumetric weight, length × width × height in centimeters ÷ 6,000, a divisor set by the International Air Transport Association (IATA). A 100 × 60 × 30 cm box of 20 kg is billed at 30 kg. Parcel carriers use the same idea with their own divisor.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you choose a shipping mode?</b></p>\n          <p>I start with three facts: how big the shipment is, how far it goes, and how soon it must arrive. A few boxes go parcel. One to six pallets go LTL, where I pay for my share of a trailer but accept more stops and handling. When the freight fills most of a trailer, a truckload is cheaper per unit and faster, because it goes straight there. On long, dense lanes, usually over about 500 miles, intermodal rail can save money if the freight can take about a day more. Air is for when waiting costs more than the freight, and ocean is for international freight that can wait weeks. Then I check the total: a slower mode can mean more stock in transit and more safety stock at the other end.</p>\n        </div>\n        <h3>Follow-up chain: choosing a mode <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> You ship 8 pallets a week on one lane. LTL or truckload? <strong>You say:</strong> Price both. Eight pallets is past the usual LTL range, so I would ask for a volume LTL quote and a truckload quote, and check whether the week's freight could wait to ship together.</li>\n          <li><strong>Then:</strong> The truckload is cheaper, but the customer wants two deliveries a week. <strong>You say:</strong> Then I compare a truckload a week plus the customer's extra stock against two LTL shipments, or a truckload with two stops. I would ask the customer what the second delivery is worth to them.</li>\n          <li><strong>Then:</strong> When would you move a lane to intermodal? <strong>You say:</strong> When it is long, over about 500 miles, the freight can take about a day more, and the lane has steady volume. I would run a few loads as a trial and compare cost and transit days with the truck.</li>\n        </ol>\n\n        <h3>What drives a freight rate <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Distance and lane</td><td>Longer lanes cost more in total. A lane where trucks find little freight for the return trip usually costs more, because the carrier has to bring the truck back</td></tr>\n          <tr><td>Weight and minimums</td><td>LTL is priced per hundredweight; a small shipment pays at least the minimum charge</td></tr>\n          <tr><td>Density and freight class</td><td>LTL freight class runs from 50 for dense freight up to 500 for light, bulky freight; the higher the class, the higher the rate. Since July 2025 many items are classed on a 13-step density scale; updates in December 2025, May 2026 and December 2026 moved more items</td></tr>\n          <tr><td>Discount off the base rate</td><td>LTL contracts are often a discount off the carrier's base rates, so compare the net price, not the discount percentage</td></tr>\n          <tr><td>Fuel surcharge</td><td>A percentage that moves each week with a diesel price that the US Energy Information Administration (EIA) publishes on Tuesdays: usually the national average, sometimes a regional one. Each carrier sets its own table, and the EIA does not calculate surcharges. One carrier's tariff applies it to the net linehaul after your discount; check what yours applies it to</td></tr>\n          <tr><td>Accessorials</td><td>Liftgate, residential delivery, a time-specific delivery, inside delivery, detention, redelivery, and charges for reweighed or oversized freight. Many can be avoided by weighing and measuring before you fill in the bill of lading, and by asking for services when you book</td></tr>\n          <tr><td>Market</td><td>When trucks are scarce, carriers turn down contract loads and spot prices rise; when trucks are plentiful, the reverse</td></tr>\n        </table></div>\n        <p><b>Density decides the class.</b> Density = pounds ÷ cubic feet, and cubic feet = length × width × height in inches ÷ 1,728. A pallet 48 × 40 × 50 inches and 600 pounds is 55.6 cubic feet, so 10.8 pounds per cubic foot: class 92.5 on the density scale. Built to 40 inches high with the same weight, it is 44.4 cubic feet and 13.5 pounds per cubic foot: class 85, a lower rate. Tighter packing lowers the class.</p>\n        <p class=\"small\">Density scale since July 2025, each range up to but not including its top number: under 1 pound per cubic foot is class 400; 1 to 2 is 300; 2 to 4 is 250; 4 to 6 is 175; 6 to 8 is 125; 8 to 10 is 100; 10 to 12 is 92.5; 12 to 15 is 85; 15 to 22.5 is 70; 22.5 to 30 is 65; 30 to 35 is 60; 35 to 50 is 55; 50 and over is 50. Some items still have a class set by handling, stowability or liability, so check the item.</p>\n        <h3>Follow-up chain: what drives your freight rate <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> What goes into an LTL rate? <strong>You say:</strong> Distance, weight with a minimum charge, freight class from density, the discount off the carrier's base rate, a weekly fuel surcharge, and accessorials.</li>\n          <li><strong>Then:</strong> Our cost per pound went up 6% with no change in rates. Why? <strong>You say:</strong> I would split it: the fuel surcharge, because diesel moved; more accessorials or reweighs; a change in mix toward smaller or lighter shipments that pay minimums or higher classes; or more freight on expensive lanes.</li>\n          <li><strong>Then:</strong> How would you cut the class on a product? <strong>You say:</strong> If its item is classed by density, raise its density: pack tighter, use a shorter or stackable pallet, or remove empty space, and measure it before shipping so the bill of lading is right and no reweigh follows.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Hundredweight (cwt)</b>: 100 pounds, the unit LTL rates use. <b>Freight class</b>: the NMFC (National Motor Freight Classification) rating that sets the LTL rate level; higher class, higher rate. <b>Density</b>: pounds per cubic foot. <b>Minimum charge</b>: the least a carrier bills for any shipment. <b>Fuel surcharge</b>: a weekly percentage added for fuel, tied to the diesel price. <b>Reweigh</b>: the carrier weighs or measures the freight again and bills the difference.</p>\n\n        <h3>Comparing carrier quotes built differently <span class=\"tier tier-more\">More important</span></h3>\n        <p>Carriers quote in different shapes: per pound with a minimum, per pallet, a discount off base rates, with or without fuel. Do not compare the headline numbers. Re-rate a sample of your own shipments with each quote and compare the totals.</p>\n        <p class=\"small\"><b>Worked example.</b> Quote A: $0.15 a pound, minimum $150, fuel surcharge 30% of linehaul, liftgate $75. Quote B: $180 a pallet with fuel included, liftgate $50. A typical week on the lane:</p>\n        <div class=\"tw\"><table>\n          <tr><th>Shipment</th><th>Quote A</th><th>Quote B</th></tr>\n          <tr><td>1 pallet, 500 lb</td><td>$75 is under the minimum, so $150 + 30% fuel = $195</td><td>$180</td></tr>\n          <tr><td>2 pallets, 1,600 lb, liftgate</td><td>$240 + 30% = $312, + $75 = $387</td><td>$360 + $50 = $410</td></tr>\n          <tr><td>3 pallets, 2,700 lb</td><td>$405 + 30% = $526.50</td><td>$540</td></tr>\n          <tr><td>1 pallet, 900 lb, liftgate</td><td>$135 is under the minimum: $195 + $75 = $270</td><td>$180 + $50 = $230</td></tr>\n          <tr><td>Week</td><td>$1,378.50</td><td>$1,360.00</td></tr>\n        </table></div>\n        <p>B wins on this mix by $18.50 a week, but only just. A is cheaper for shipments of two or more pallets that average under about 923 pounds, because 0.15 × 1.3 = $0.195 a pound reaches $180 a pallet there. With a liftgate, which costs $25 more with A, two pallets must average under about 859 pounds for A to stay cheaper. B is cheaper for single pallets, where A's minimum with fuel is $195, and for heavier pallets. So the answer depends on your mix: re-rate a full quarter of shipments, and ask what happens if the mix changes.</p>\n        <h3>Follow-up chain: comparing carrier quotes <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How do you compare carrier quotes that are structured differently? <strong>You say:</strong> I turn each into a cost for my own freight: I re-rate a sample of last year's shipments on the lane with each quote, including minimums, fuel and the accessorials we really use, and compare the totals.</li>\n          <li><strong>Then:</strong> One carrier offers a 75% discount and another 65%. Is the first cheaper? <strong>You say:</strong> Not necessarily. The discounts come off each carrier's own base rates, and the fuel surcharge may apply to different amounts. Only the net cost on my shipments tells.</li>\n          <li><strong>Then:</strong> The cheaper quote comes from a carrier you have not used. What else do you check? <strong>You say:</strong> Its on-time and claims record on similar lanes, whether it serves both ends directly, its tender acceptance, and its federal registration and insurance. I would start it on part of the lane.</li>\n        </ol>\n\n        <h3>Late deliveries: carrier or warehouse? <span class=\"tier tier-more\">More important</span></h3>\n        <p>Split the time from order to delivery into its parts, using the timestamps you already have: order received, ready to ship, picked up (from the carrier's status messages, EDI 214), and delivered. Compare each part with its own standard: your ship cut-off, the pickup appointment, and the carrier's transit days for the lane.</p>\n        <p class=\"small\"><b>Worked example.</b> Orders on day 0 promise delivery on day 3: one day to ship, two days in transit.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Order</th><th>Ready</th><th>Picked up</th><th>Delivered</th><th>Where the time went</th></tr>\n          <tr><td>1</td><td>Day 2</td><td>Day 2</td><td>Day 4</td><td>Warehouse: ready a day late, transit normal</td></tr>\n          <tr><td>2</td><td>Day 1</td><td>Day 2</td><td>Day 4</td><td>Carrier pickup: a day late at the dock</td></tr>\n          <tr><td>3</td><td>Day 1</td><td>Day 1</td><td>Day 5</td><td>Carrier transit: 4 days on a 2-day lane</td></tr>\n          <tr><td>4</td><td>Day 1</td><td>Day 1</td><td>Day 4</td><td>Check the notes: the customer's first appointment was day 4</td></tr>\n          <tr><td>5</td><td>Day 3</td><td>Day 3</td><td>Day 5</td><td>Warehouse: ready two days late</td></tr>\n        </table></div>\n        <p>Two of five late orders started in the warehouse, two with the carrier, and one at the customer. Fix each where it starts: labor or cut-off times in the warehouse, the pickup and transit record in the carrier scorecard, and appointment rules with the customer. Over a month, show the split as a share of late orders.</p>\n        <h3>Follow-up chain: late deliveries <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How do you tell a carrier problem from a warehouse problem when deliveries are late? <strong>You say:</strong> I split each late order into warehouse time, pickup delay and transit time with the timestamps, and compare each with its standard: our cut-off, the pickup appointment, and the lane's transit days.</li>\n          <li><strong>Then:</strong> The carrier says it picked up on time, but your dock says it was late. Who is right? <strong>You say:</strong> I would compare the carrier's pickup status message with our dock record and the signed bill of lading, which has the pickup date. If they disagree often, I would ask the carrier for its scan data and agree one source.</li>\n          <li><strong>Then:</strong> Most late orders turn out to be the warehouse. What do you do? <strong>You say:</strong> Find which step: orders released late, picking backlog at peak hours, or loading after the cut-off. Then adjust labor by hour or move the cut-off, and keep measuring the split.</li>\n        </ol>\n\n        <h3>Where freight data comes from: ERP, TMS and freight audit <span class=\"tier tier-more\">More important</span></h3>\n        <p>Logistics analyst postings ask for experience with a TMS, an ERP and freight audit or payment systems. The products differ, but the records in them are much the same: know which system holds which record and how they connect.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>ERP (enterprise resource planning)</td><td>The company's main system for orders, purchasing and accounting. Freight costs reach it from the TMS or the audit provider: first as accruals (costs booked when the freight moves, before the invoice is processed), then as bills to pay.</td></tr>\n          <tr><td>TMS (transportation management system)</td><td>Plans each shipment, prices it from the contract rates (rating), picks the carrier, sends the tender and records the carrier's status updates. Many also work out the expected freight charge and settle it with the carrier.</td></tr>\n          <tr><td>Freight audit and payment</td><td>A provider, or a part of the TMS, that checks each carrier invoice before it is paid: the rate against the contract and the routing guide, the accessorials, duplicates, and whether the shipment happened as billed. Invoices that fail go to an exception queue to research and dispute; the rest are paid and coded to general ledger accounts.</td></tr>\n          <tr><td>EDI messages with carriers</td><td>Standard electronic messages (X12). 204: the load tender, which offers the shipment to the carrier. 990: the carrier's reply, accept or decline. 214: shipment status, such as picked up or delivered. 210: the carrier's freight invoice. LTL carriers set their own rules: Old Dominion takes a 204 as a pickup request and the bill of lading details in a 211.</td></tr>\n        </table>\n</div>\n        <p><b>What to pull from where.</b> Tender acceptance comes from the 990 replies, and pickup and delivery times from the 214s. Spend comes from the audited invoices, not from the charge the TMS expected: the invoice can add accessorials or a reweigh, or carry errors, and the audit is what finds the difference.</p>\n        <p class=\"small\">If you have not used a TMS, say so plainly, then show that you know these records and the checks on them.</p>\n\n        <h3>Matching shipments to carrier invoices <span class=\"tier tier-more\">More important</span></h3>\n        <p>Shipment records and carrier invoices rarely share a clean key. Clean the keys first, match in rounds from the strongest key to the weakest, and account for every row on both sides.</p>\n        <ol>\n          <li><b>Clean the keys.</b> Store PRO and bill of lading numbers as text, remove spaces and dashes, and treat leading zeros the same way on both sides. \"123-456-789\" and \"123456789\" are one PRO; \"0045123\" and \"45123 \" are one bill of lading.</li>\n          <li><b>Round 1: the PRO number,</b> the carrier's tracking number for the shipment.</li>\n          <li><b>Round 2: the bill of lading number</b> for rows still unmatched.</li>\n          <li><b>Round 3: date, lane and weight</b> for the rest: ship date within a day or two, the same origin and destination ZIP codes, and weight within a small tolerance. Check these by hand.</li>\n          <li><b>Account for everything.</b> Matched plus unmatched must equal the totals on both sides. Invoices with no shipment may be separate charges, such as a reweigh or a redelivery; dispute the rest with the carrier, and the same PRO billed twice. Shipments with no invoice yet are costs still to come.</li>\n          <li><b>Then audit the matched pairs.</b> Billed weight and class against shipped, the rate against the contract, and accessorials no one asked for.</li>\n        </ol>\n        <h3>Follow-up chain: matching invoices <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How would you join shipment records to carrier invoices when the keys do not match? <strong>You say:</strong> Clean the keys to one format, match on the PRO number, then the bill of lading, then date, lane and weight, and count matched and unmatched rows on both sides.</li>\n          <li><strong>Then:</strong> After matching, 5% of invoices have no shipment. What are they? <strong>You say:</strong> Often duplicates, a shipment under another key, or a charge billed separately, such as a reweigh or a redelivery. I would sort them by type and dispute what does not belong to us.</li>\n          <li><strong>Then:</strong> How do you stop this next quarter? <strong>You say:</strong> Ask the carrier to put our bill of lading or order number on every invoice, store keys in one format at entry, and run the match every week instead of at quarter end.</li>\n        </ol>\n\n        <h3>Carrier bids, routing guides and scorecards <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Freight RFQ or RFP</td><td>A bid for lanes: carriers quote rates, and the shipper awards each lane</td></tr>\n          <tr><td>Routing guide</td><td>The shipper's ordered list of carriers for each lane, primary carrier first, built from the bid</td></tr>\n          <tr><td>Tender</td><td>A load offered to a carrier. The primary acceptance rate is the share of tenders the lane's primary carrier accepts; one large broker calls 90% the industry standard</td></tr>\n          <tr><td>Spot market</td><td>Buying one load at the day's market price when the routing guide runs out of carriers</td></tr>\n          <tr><td>Carrier scorecard</td><td>On-time pickup and delivery, claims and tender acceptance, lane by lane</td></tr>\n        </table></div>\n        \n\n        <h3>Rebalancing a routing guide <span class=\"tier tier-more\">More important</span></h3>\n        <p>The cheapest rate is not the cheapest carrier if it turns down your loads. Compare the expected cost per load, counting what happens when the primary carrier rejects a tender.</p>\n        <p class=\"small\"><b>Worked example.</b> On one lane, carrier A charges $1,000 and accepts 95% of tenders; carrier B charges $950 and accepts 70%. A rejected load goes to the spot market at about $1,400.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>B primary, then spot</td><td>0.70 × $950 + 0.30 × $1,400 = $665 + $420 = $1,085 a load</td></tr>\n          <tr><td>A primary, then spot</td><td>0.95 × $1,000 + 0.05 × $1,400 = $950 + $70 = $1,020 a load</td></tr>\n          <tr><td>B primary, A as backup, then spot</td><td>$665 + 0.30 × $1,020 = $665 + $306 = $971 a load, but only if A keeps accepting the loads it gets as backup</td></tr>\n        </table></div>\n        <ul>\n          <li>Rank carriers on each lane by expected cost per load and by service: on-time pickup and delivery, and claims.</li>\n          <li>Keep at least one backup on every lane, and give the backup enough loads to keep it interested.</li>\n          <li>Move volume in steps and watch acceptance and on-time each week; move back if service drops.</li>\n          <li>Re-bid lanes where acceptance stays low instead of living on the spot market.</li>\n        </ul>\n        <h3>Follow-up chain: the routing guide <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How would you rebalance a routing guide to cut cost without hurting service? <strong>You say:</strong> I would rank carriers on each lane by expected cost per load, counting rejections at spot prices, and by on-time and claims. Then I move volume in steps toward the best, keep a backup on every lane, and watch acceptance weekly.</li>\n          <li><strong>Then:</strong> Your cheapest carrier accepts only 70% of loads. Do you keep it as primary? <strong>You say:</strong> Only if the backup takes the rest reliably. On these numbers B as primary costs $1,085 a load with spot as the backup, more than A's $1,020. With A as a dependable backup, B first is $971.</li>\n          <li><strong>Then:</strong> Spot prices fall well under your contract rates. What do you do? <strong>You say:</strong> Hold most lanes to contract for steady service, but use spot for some loads where it is safe, and plan a re-bid if the gap lasts, so the contract rates follow the market.</li>\n        </ol>\n\n        <h3>Landed cost: comparing suppliers in different places <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Landed cost is what a product costs once it reaches you: price, freight, insurance, duties and taxes, and fees. Call it estimated, because tariffs change and brokers or carriers may add charges. Then add what the lead time costs you in stock.</p>\n        <p class=\"small\"><b>Worked example.</b> You buy 12,000 units a year. Inventory costs 20% of its value a year to hold, and you own the goods from the day they ship. Duty is a percentage of the product price.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Per unit</th><th>Supplier 1, domestic</th><th>Supplier 2, nearby</th><th>Supplier 3, overseas</th></tr>\n          <tr><td>Price</td><td>$50.00</td><td>$46.00</td><td>$40.00</td></tr>\n          <tr><td>Freight to you</td><td>$1.50</td><td>$2.40</td><td>$4.00</td></tr>\n          <tr><td>Duty</td><td>None</td><td>None (trade agreement)</td><td>5% of $40 = $2.00</td></tr>\n          <tr><td>Customs broker and fees</td><td>None</td><td>$0.10</td><td>$0.40</td></tr>\n          <tr><td>Landed cost</td><td>$51.50</td><td>$48.50</td><td>$46.40</td></tr>\n          <tr><td>Lead time</td><td>2 weeks</td><td>4 weeks</td><td>10 weeks</td></tr>\n          <tr><td>Extra stock in transit, per unit</td><td>None</td><td>$0.37</td><td>$1.43</td></tr>\n          <tr><td>Total</td><td>$51.50</td><td>$48.87</td><td>$47.83</td></tr>\n        </table></div>\n        <p class=\"small\">The extra stock: 12,000 ÷ 52 = 231 units a week. Supplier 3 takes 8 weeks longer than supplier 1, so about 1,846 more units are always on the way; at $46.40 and 20% a year that costs about $17,100, or $1.43 a unit. Supplier 2 takes 2 weeks longer: $0.37 a unit.</p>\n        <p>Supplier 3 is still cheapest, by $1.04 a unit, about $12,500 a year. Before choosing it, check what the numbers leave out: more safety stock, because a long lead time usually varies more; port and customs delays; minimum order sizes; quality and samples; tariff changes; and the Incoterm, which says who pays which of these costs. A buyer could split the volume, with supplier 2 as the backup.</p>\n        <p class=\"small\">What value duty is charged on depends on the country. The US charges it on the price paid, without the international freight and insurance; many countries charge it on the CIF value, which includes them. Supplier 3's $0.40 covers its broker and two US fees: the merchandise processing fee, 0.3464% of the value of each formal entry, at least $34.58 and at most $670.86 since October 1, 2026, and the harbor maintenance fee, 0.125% of the value of goods that arrive by sea. Low-value imports pay duty too: the $800 de minimis exemption has been suspended for all countries since August 29, 2025, and a 2025 law ends it on July 1, 2027.</p>\n        <h3>Follow-up chain: landed cost <span class=\"tier tier-less\">Less important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Compare three quotes by landed cost and lead time, and pick one. <strong>You say:</strong> I bring each to a cost per unit at our door: price, freight, duty and fees. Then I add the cost of the extra stock a longer lead time needs. Here the overseas supplier is cheapest at $47.83, about $1 a unit under the nearby one.</li>\n          <li><strong>Then:</strong> What else would you check before you award? <strong>You say:</strong> Safety stock for the longer, less certain lead time, minimum order sizes, quality and samples, the Incoterm, tariff risk, and the supplier's capacity. I would probably keep the nearby supplier as a backup.</li>\n          <li><strong>Then:</strong> The tariff on the overseas part doubles to 10%. Now what? <strong>You say:</strong> Duty rises from $2.00 to $4.00 a unit. Its landed cost becomes $48.40, plus about $1.49 of stock in transit, so about $49.89, and the nearby supplier at $48.87 wins. That is why I call landed costs estimates and recheck them when tariffs move.</li>\n        </ol>\n\n        <h3>When to pay for faster shipping <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Pay for speed when the premium is less than what being late would cost, such as a stopped line, lost sales or a penalty. First look for a cheaper way: ship only the quantity that covers the gap fast, and the rest the normal way.</p>\n        <p class=\"small\"><b>Worked example.</b> A part arrives by ocean on day 20, but the line runs out on day 12. A stopped line costs $25,000 a day. Air for the whole order costs $8,000 more. The gap is 8 days, $200,000, so speed is worth paying for. Cheaper still, fly only 8 days of use for $3,000 and leave the rest on the ship.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>When is paying for faster shipping the right call?</b></p>\n          <p>When the premium is clearly less than the cost of being late. I work out the gap in days between when we run out and when the normal shipment arrives, and what each day costs: a stopped line, lost sales or a contract penalty. If the gap costs more than the premium, I expedite, but only what covers the gap, with the rest on the normal shipment. If safety stock covers the gap, or the customer can take a later date, I do not pay. And afterwards I find out why we needed it, so it does not become a habit.</p>\n        </div>\n\n        <h3>Choosing or renewing a 3PL <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small\">A third-party logistics provider (3PL) stores, handles or ships your goods under a contract. Before you sign or renew, check:</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Rate card</td><td>Storage per pallet a month, receiving and shipping per pallet or carton, picking per order and line, and extra services. Re-price last year's real activity with the new card to see the true change</td></tr>\n          <tr><td>Minimums</td><td>Monthly minimum charges and volume commitments, and what happens if volume falls</td></tr>\n          <tr><td>Service levels</td><td>Order accuracy, on-time shipping, inventory accuracy and dock to stock time, each with how it is measured and the credit when it is missed</td></tr>\n          <tr><td>Billing audit</td><td>Sample invoices against the activity records; look for charges billed twice or at the wrong rate</td></tr>\n          <tr><td>Liability</td><td>A warehouse can cap its liability for lost or damaged goods in the storage agreement, so compare the cap with the value you store. A truck carrier is liable for the actual loss unless a lower value is agreed in writing, and must allow at least 9 months to file a claim</td></tr>\n          <tr><td>Systems and growth</td><td>Its warehouse system, EDI links, reports, and room for your growth and peaks</td></tr>\n          <tr><td>Exit</td><td>Notice period, how your stock and data come back, and help during a move</td></tr>\n          <tr><td>Brokers</td><td>A freight broker must be registered with the Federal Motor Carrier Safety Administration (FMCSA) and hold a $75,000 bond or trust fund</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What would you review before renewing a 3PL contract?</b></p>\n          <p>I would start with a year of data: re-price last year's real activity with the new rate card, so we see the true change, not the headline rates. Then I would check the service record against the KPIs in the contract, such as order accuracy, on-time shipping and inventory accuracy, and whether credits were paid when they missed. I would audit a sample of invoices, and read the minimums, the liability cap against the value of what they hold, and the exit terms. If the numbers or service are weak, I would get one or two competing quotes before renewing, even if we stay.</p>\n        </div>\n\n        <h3>A critical import held by customs, or damaged <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small\">US Customs and Border Protection (CBP) may examine any import, and other agencies, such as the Food and Drug Administration (FDA) for food, drugs and medical devices, can hold goods under their own rules.</p>\n        <ol>\n          <li><b>Find out which hold it is.</b> Ask your customs broker which agency holds it and what it wants: documents, an X-ray scan or a physical exam.</li>\n          <li><b>Send what is asked, fast:</b> the commercial invoice, the packing list and any agency forms. For ocean freight, a late or missing Importer Security Filing can lead to a hold and an exam.</li>\n          <li><b>Expect costs.</b> CBP does not charge for the exam, but the goods usually go to a privately run exam station that bills you for unloading and reloading them, and you pay to move and store them. A full unload can cost several hundred dollars.</li>\n          <li><b>Know the clock.</b> CBP must release or detain the goods within 5 days, not counting weekends and holidays, after they are presented for exam. A notice of detention gives the reason and what information would speed things up. With no decision in 30 days, the goods count as excluded, and you can protest. These limits do not apply when another agency decides.</li>\n          <li><b>Protect the need date.</b> Tell the planner or the customer the new date, and price the options: safety stock, another source, or flying part of the order, as in When to pay for faster shipping.</li>\n          <li><b>If the truck delivers it damaged,</b> note the damage on the delivery receipt, then file a written claim with the carrier for a stated amount: the note alone is not a claim. The carrier must acknowledge it within 30 days, and pay, decline or offer a settlement within 120 days, or say in writing why not.</li>\n          <li><b>Afterwards, fix the cause</b> with the supplier and the broker, so the next shipment clears.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Detention</b> here means CBP keeps the goods while it decides; it is not a carrier's or a port's detention charge. <b>Exam station</b>: a Centralized Examination Station, a private site where CBP officers examine cargo. <b>Importer Security Filing</b>: data about an ocean shipment that the importer must send CBP before the goods are loaded abroad.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://rxo.com/resources/shipper/freight-routing-guide/\" target=\"_blank\" rel=\"noopener\">RXO, freight routing guides</a>, <a href=\"https://arxiv.org/pdf/2108.07348v1\" target=\"_blank\" rel=\"noopener\">arXiv 2108.07348, routing guides and the spot market</a>, <a href=\"https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/\" target=\"_blank\" rel=\"noopener\">NMFTA, LTL and full truckload</a>, <a href=\"https://odfl.com/us/en/resources/freight-knowledge/odfl-blog/what-your-accessorial-charges-mean.html\" target=\"_blank\" rel=\"noopener\">Old Dominion, accessorial charges</a>, <a href=\"https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/1695\" target=\"_blank\" rel=\"noopener\">Legrand Logistics Analyst posting</a>, <a href=\"https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html\" target=\"_blank\" rel=\"noopener\">Old Dominion, the 2025 NMFC density scale</a>, <a href=\"https://www.eia.gov/ask/faq.php?id=2&amp;t=9\" target=\"_blank\" rel=\"noopener\">EIA, diesel fuel surcharges</a>, <a href=\"https://www.estes-express.com/resources/fees-and-surcharges/fuel-surcharge\" target=\"_blank\" rel=\"noopener\">Estes, fuel surcharge</a>, <a href=\"https://www.oakh.com/page/fuelsurchargesched\" target=\"_blank\" rel=\"noopener\">Oak Harbor, fuel surcharge schedule</a>, <a href=\"https://www.aar.org/issue/freight-rail-intermodal/\" target=\"_blank\" rel=\"noopener\">AAR, intermodal</a>, <a href=\"https://freightwaves.com/news/what-is-rail-intermodal\" target=\"_blank\" rel=\"noopener\">FreightWaves, what is rail intermodal</a>, <a href=\"https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight\" target=\"_blank\" rel=\"noopener\">Maersk, air cargo chargeable weight</a>, <a href=\"https://www.trade.gov/determine-total-export-price\" target=\"_blank\" rel=\"noopener\">trade.gov, landed cost</a>, <a href=\"https://www.law.cornell.edu/uscode/text/19/1401a\" target=\"_blank\" rel=\"noopener\">19 U.S.C. 1401a, transaction value</a>, <a href=\"https://help.sap.com/doc/sap-business-network-x12-qm214-4010-inbound/cloud/en-US/SAP%20Business%20Network%20X12%20QM214%204010%20Inbound.pdf\" target=\"_blank\" rel=\"noopener\">SAP, X12 214 shipment status message</a>, <a href=\"https://www.law.cornell.edu/ucc/7/7-204\" target=\"_blank\" rel=\"noopener\">UCC 7-204, warehouse liability</a>, <a href=\"https://www.law.cornell.edu/uscode/text/49/14706\" target=\"_blank\" rel=\"noopener\">49 U.S.C. 14706, carrier liability and claims</a>, <a href=\"https://www.law.cornell.edu/cfr/text/49/387.307\" target=\"_blank\" rel=\"noopener\">49 CFR 387.307, broker bond</a>, <a href=\"https://www.cbp.gov/trade/basic-import-export/importer-exporter-tips\" target=\"_blank\" rel=\"noopener\">CBP, tips for new importers (cargo exams)</a>, <a href=\"https://www.cbp.gov/sites/default/files/assets/documents/2023-May/ISF%20FAQ%202.0%20(508).pdf\" target=\"_blank\" rel=\"noopener\">CBP, Importer Security Filing FAQ</a>, <a href=\"https://www.cbp.gov/sites/default/files/documents/Importing%20into%20the%20U.S.pdf\" target=\"_blank\" rel=\"noopener\">CBP, Importing into the United States (other agencies, FDA)</a>,<a href=\"https://www.law.cornell.edu/uscode/text/19/1499\" target=\"_blank\" rel=\"noopener\">19 U.S.C. 1499, detention</a>, <a href=\"https://www.ecfr.gov/current/title-49/part-370\" target=\"_blank\" rel=\"noopener\">49 CFR 370, loss and damage claims</a>, <a href=\"https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm\" target=\"_blank\" rel=\"noopener\">CBP, de minimis suspension, June 2026</a>, <a href=\"https://www.govinfo.gov/content/pkg/FR-2026-07-31/html/2026-15530.htm\" target=\"_blank\" rel=\"noopener\">CBP, user fees for fiscal year 2027</a>, <a href=\"https://www.ecfr.gov/current/title-19/section-24.24\" target=\"_blank\" rel=\"noopener\">19 CFR 24.24, harbor maintenance fee</a>, <a href=\"https://www.stedi.com/edi/x12-004010/204\" target=\"_blank\" rel=\"noopener\">X12 204, motor carrier load tender</a>, <a href=\"https://www.stedi.com/edi/x12-004010/990\" target=\"_blank\" rel=\"noopener\">X12 990, response to a load tender</a>, <a href=\"https://www.stedi.com/edi/x12-004010/214\" target=\"_blank\" rel=\"noopener\">X12 214, shipment status</a>, <a href=\"https://www.stedi.com/edi/x12-004010/210\" target=\"_blank\" rel=\"noopener\">X12 210, freight details and invoice</a>, <a href=\"https://www.odfl.com/us/en/about/technology/electronic-data-interchange.html\" target=\"_blank\" rel=\"noopener\">Old Dominion, EDI messages</a>, <a href=\"https://help.sap.com/saphelp_tm90/helpdata/en/2f/90ba3c7a8540e59f5ca0959d82e994/content.htm\" target=\"_blank\" rel=\"noopener\">SAP TM 9.0, freight settlement document</a>, <a href=\"https://learning.sap.com/courses/business-processes-in-sap-s-4hana-transportation-management/settling-freight-charges_b7224029-6904-4611-a191-6e3d125abda0\" target=\"_blank\" rel=\"noopener\">SAP Learning, settling freight charges in S/4HANA</a>, <a href=\"https://www.cassinfo.com/freight/5-top-dangers-in-freight-invoice-audit-and-payment\" target=\"_blank\" rel=\"noopener\">Cass, freight invoice payment</a>, <a href=\"https://www.princetontmx.com/our-solution/freight-audit\" target=\"_blank\" rel=\"noopener\">Princeton TMX, freight audit</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Why audit the invoices before you analyze the spend?</summary><p class=\"ans\">Duplicate and wrong charges are the quickest savings, and they distort every total after them.</p></details>\n        <details><summary>What is a routing guide?</summary><p class=\"ans\">The shipper's ordered list of carriers for each lane, primary first, built from the freight bid.</p></details>\n        <details><summary>When does a shipper buy on the spot market?</summary><p class=\"ans\">When the routing guide runs out of carriers for a load: it buys that one load at the day's market price.</p></details>\n        <details><summary>A pallet is 48 × 40 × 50 inches and 600 pounds. What is its density?</summary><p class=\"ans\">96,000 ÷ 1,728 = 55.6 cubic feet; 600 ÷ 55.6 = 10.8 pounds per cubic foot, class 92.5.</p></details>\n        <details><summary>How do you compare a per-pound quote with a per-pallet quote?</summary><p class=\"ans\">Re-rate a sample of your own shipments with each, including minimums, fuel and accessorials, and compare the totals.</p></details>\n        <details><summary>Carrier A: $1,000 at 95% acceptance. Spot: $1,400. Expected cost per load with spot as the backup?</summary><p class=\"ans\">0.95 × 1,000 + 0.05 × 1,400 = $1,020.</p></details>\n        <details><summary>Which timestamps split a late delivery into warehouse and carrier time?</summary><p class=\"ans\">Order received, ready to ship, picked up and delivered, each compared with its own standard.</p></details>\n        <details><summary>Which EDI message tells you whether a carrier took a load?</summary><p class=\"ans\">The 990, the carrier's reply to a 204 load tender. The share of tenders accepted is the tender acceptance rate.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=su-16,su-17,su-09,su-10,su-35,su-36,su-37,su-38,su-39,su-40,su-41,su-42,su-43,su-44,su-45,su-46&amp;start=1\">Quiz me on freight <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-forecast",
    "title": "Delivery and capacity forecasts",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply",
      "capacity"
    ],
    "order": 13,
    "sub": "How a logistics planner matches demand with supply in a rolling forecast, and how to check any forecast.",
    "when": "About 20 minutes with the quiz",
    "tag": "<span class=\"tag src-emp\">Employer page</span>",
    "sources": 2,
    "check": [
      {
        "q": "What are the four kinds of supply gap?",
        "a": "No supply, a late ETA, a quantity mismatch, and a missing confirmation."
      },
      {
        "q": "Why compare last week's forecast with what arrived?",
        "a": "To find the causes of the misses and fix the ones that repeat, not only to score the forecast."
      },
      {
        "q": "Name three causes of a missed delivery forecast.",
        "a": "For example: a customs hold, a late vendor ship date, or a wrong quantity."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you keep track of hardware deliveries to many data centers?",
        "p": "I would keep one plan that joins demand, by site, item and need date, with supply, by shipment and expected arrival date. Every week I publish a rolling forecast by site for the next two to eight weeks. I compare the last forecast with what arrived and record the cause of each miss. Then I bring options for each gap to the weekly review, each with an owner and a date.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "On the demand side, I collect needs by site, item and need date, check that they are complete, and log every change with its impact.",
          "On the supply side, I track each shipment from pickup to receipt, with an ETA (estimated time of arrival) from the forwarder or the vendor.",
          "I publish a rolling 2 to 8 week forecast by site and week, every week.",
          "I sort each gap into no supply, late ETA, quantity mismatch or missing confirmation.",
          "Each gap goes to the weekly review with options, an owner and a date, and I track it until it closes."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**The vendor arranges the shipment itself. How do you track it?** I ask the vendor for ship dates and confirmations, and I chase the overdue ones.",
          "**How do you measure forecast accuracy?** The common measure is MAPE, the mean absolute percentage error. It is undefined at zero and extreme near zero, so small items can swamp it.",
          "**How far ahead do you plan?** At more than one horizon. Near-term plans rest on firm orders and confirmed dates. Longer ones rest on trends, such as 6 months, 18 months and 3 years for capacity.",
          "**What can make the whole forecast wrong?** Wrong master data: the lead times, sites and item families that the plan depends on."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The delivery forecast is one number per site.\" One number hides the uncertainty. Show a low, a base and a high case.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I report the gaps at the weekly review.\" A list of gaps is not enough. Bring options for each gap, with an owner and a date, and track them until they close.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>One plan joins demand (site, item, need date) and supply (shipment, ETA).</li>\n            <li>Publish a rolling forecast, such as 2 to 8 weeks ahead by site and week, every week.</li>\n            <li>Compare each forecast with what arrived, and record the cause of each miss.</li>\n            <li>Sort gaps into no supply, late ETA, quantity mismatch and missing confirmation.</li>\n            <li>Show a range, not one number, and bring options with owners and dates to the weekly review.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for logistics planning roles. The steps come from one AI cloud provider's posting for a logistics planning specialist; no candidate report for the role was found. For the capacity run-out date, see <a href=\"guide.html?role=dc-capacity#dcc-capacity\">Capacity planning and colocation terms</a>.</p>\n\n        <h3>A rolling delivery forecast <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><b>Demand.</b> Collect what each project needs, by site, item and need date. Check that it is complete, and log every change with its impact.</li>\n          <li><b>Supply.</b> Track each shipment from pickup to receipt at the warehouse or data center, with an ETA from the forwarder or the vendor. For shipments the vendor arranges, ask for ship dates and confirmations, and chase the overdue ones.</li>\n          <li><b>Forecast.</b> Publish a rolling 2 to 8 week delivery forecast by site and week, every week.</li>\n          <li><b>Gaps.</b> Sort each gap: no supply, late ETA, quantity mismatch, or missing confirmation.</li>\n          <li><b>Review.</b> Bring options for each gap to the weekly supply and demand review, each with an owner and a date, and track them until they close.</li>\n        </ol>\n        <p>The plan rests on master data: the lead times, sites and item families. Wrong master data makes every forecast wrong.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you keep track of hardware deliveries to many data centers?</b></p>\n          <p>I would keep one plan that joins demand and supply. On the demand side, I collect what each project needs by site, item and need date, check that it is complete, and log every change with its impact. On the supply side, I track each shipment from pickup to receipt with an ETA from the forwarder or the vendor, and I chase missing confirmations. Each week I publish a rolling forecast by site and week for the next two to eight weeks. Then I compare last week's forecast with what arrived and record the cause of each miss, such as a customs hold, a late vendor ship date or a wrong quantity. I sort the gaps into no supply, late ETA, quantity mismatch and missing confirmation. For the weekly review I bring options for each gap, each with a date and an owner, and I track them until they close.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Rolling forecast</b>: a forecast republished on a fixed cycle that always looks the same distance ahead. <b>ETA</b>: estimated time of arrival, from the carrier, the forwarder or a tracking tool. <b>Supply gap</b>: demand that supply does not cover. <b>Vendor-managed shipment</b>: a shipment the equipment maker arranges; the planner asks for its dates and confirmations. <b>Planning master data</b>: the lead times, sites and item families the plan depends on. <b>Forwarder</b>: a company that arranges freight, often international, for the shipper.</p>\n\n        <h3>Checking a forecast: misses, accuracy and ranges <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Forecast against actual.</b> Each week, compare last week's forecast with what arrived, and record why each line missed. Causes that repeat point to the fix, such as earlier customs papers or an earlier vendor confirmation.</li>\n          <li><b>Accuracy.</b> MAPE, the mean absolute percentage error, is the common measure. It is undefined at zero and extreme near zero, so small items can swamp it; <a href=\"subject.html?id=pm-budget\">Budget, earned value and cost forecasts</a> shows the problem with an example.</li>\n          <li><b>Demand forecasts.</b> Moving averages, exponential smoothing, bias, MAD, the tracking signal and the S&amp;OP cycle are in <a href=\"guide.html?role=dc-capacity#dcc-demand\">Demand forecasting and S&amp;OP</a>.</li>\n          <li><b>Horizons.</b> Plan at more than one horizon. Near-term plans rest on firm orders and confirmed dates; longer ones on trends, such as 6 months, 18 months and 3 years for capacity.</li>\n          <li><b>Ranges.</b> Show a low, a base and a high case. The same method sets the run-out date in <a href=\"guide.html?role=dc-capacity#dcc-capacity\">Capacity planning and colocation terms</a>.</li>\n        </ul>\n        <p class=\"small muted\">Sources: <a href=\"https://careers.nebius.com/job?gh_jid=5032878101\" target=\"_blank\" rel=\"noopener\">Nebius Logistics Planning Specialist posting</a>, <a href=\"https://otexts.com/fpp3/toolbox.html#sec-accuracy\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, forecast accuracy</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>What are the four kinds of supply gap?</summary><p class=\"ans\">No supply, a late ETA, a quantity mismatch, and a missing confirmation.</p></details>\n        <details><summary>Why compare last week's forecast with what arrived?</summary><p class=\"ans\">To find the causes of the misses and fix the ones that repeat, not only to score the forecast.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?ids=su-18,su-19&amp;start=1\">Quiz me on forecasts <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-ie",
    "title": "Industrial engineering: bottlenecks, dispatching, lean and SPC",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "fab"
    ],
    "order": 14,
    "sub": "Tool capacity and the bottleneck, line balancing, which lot runs next, lean tools and the quality methods an industrial engineer is asked about.",
    "when": "About 75 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 26,
    "check": [
      {
        "q": "A line finishes 100 lots a day with 1,500 lots in process. What is the average cycle time?",
        "a": "1,500 ÷ 100 = 15 days, by Little's Law."
      },
      {
        "q": "What is the difference between control limits and specification limits?",
        "a": "Control limits come from the process and show whether it is stable. Specification limits come from the customer and show whether the product works."
      },
      {
        "q": "4 stations, a 90-second cycle and 280 seconds of work. What is the balance efficiency?",
        "a": "280 ÷ (4 × 90) = 77.8%; 80 seconds a cycle are idle."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you work out how many tools a tool group needs?",
        "p": "Tools needed equals the hours of work each week divided by the hours one tool can really give, rounded up. The work is wafer starts times visits to the group times process time per visit. A tool gives 168 hours a week minus maintenance, downtime and setups, times a planned utilization under 100%. I count a tool only for the recipes it is qualified to run.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Work needed is wafer starts per week times visits per wafer route times process time per visit, added up over the products.",
          "Available time per tool is 168 hours a week minus planned maintenance, unplanned downtime and setups.",
          "I plan for less than 100% utilization, because queue time rises steeply as a tool gets close to fully busy.",
          "The tool group with the highest planned utilization is the bottleneck, and it limits the output of the whole line.",
          "A recipe with only one qualified tool has no backup, so its lots have nowhere to go when that tool is down."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How did you know it was the bottleneck and not just a slow step?** Work piled up in front of it, the step after it waited, and it had the highest utilization. Speeding up other steps would not have raised output.",
          "**How does a fab decide which lot runs next?** Often with layered rules: priority lots, then lots near a queue-time limit, then critical ratio. That is time left to the due date divided by time still needed.",
          "**How would you balance an assembly line?** I find takt time, which is available time divided by demand. I assign tasks in order so no station goes over takt. Then I check the balance efficiency.",
          "**How would you improve a process and keep the gain?** I use DMAIC: Define, Measure, Analyze, Improve, Control. A control chart, standard work and a reaction plan keep the gain.",
          "**What is OEE?** Overall equipment effectiveness: availability times performance times quality. I find the largest of the three losses first."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Work is slow, so start more lots.\" More work in process at the same output only adds waiting. By Little's Law, average cycle time is work in process divided by throughput.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The first fix for a bottleneck is another tool.\" First stop it losing time, because an hour lost there is lost for the whole line. Then raise its capacity, and only then consider more equipment or people.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The group has six tools, so every recipe can use six.\" A tool counts for a recipe only if it is qualified to run it.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Tools needed = hours of work needed ÷ (available hours per tool × planned utilization), rounded up.</li>\n            <li>The tool group with the highest planned utilization is the bottleneck. Count only qualified tools.</li>\n            <li>Little's Law: average WIP = throughput × average cycle time.</li>\n            <li>Dispatching picks the next lot at a tool. Critical ratio = time left to the due date ÷ time the lot still needs.</li>\n            <li>DMAIC improves a process; a control chart keeps the gain.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for industrial engineering roles, especially in a semiconductor fab. A fab scheduling team's posting names throughput, cycle time, equipment utilization, dispatching and queue time; candidate reports for industrial engineers name capacity planning, bottlenecks, lean and statistical process control. For industrial engineers outside a fab, line balancing and the lean tools matter most. Other roles in this family can skip this section.</p>\n\n        <h3>Tool capacity and the bottleneck <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><b>Work needed.</b> For each product: wafer starts per week × visits to this tool group per wafer route × process time per visit, from the recipe. Add up the products.</li>\n          <li><b>Time available per tool.</b> 168 hours a week minus planned maintenance, unplanned downtime and setups, from the equipment state records (SEMI E10).</li>\n          <li><b>Tools needed.</b> Work needed ÷ (time available per tool × planned utilization), rounded up. Plan below 100%, because queue time rises steeply as a tool gets close to fully busy.</li>\n          <li><b>Bottleneck.</b> The tool group with the highest planned utilization limits the output of the whole line.</li>\n          <li><b>Qualification.</b> A tool counts for a recipe only if it is qualified to run it. A recipe with one qualified tool is single-path: when that tool is down, its lots have nowhere to go.</li>\n        </ol>\n        <p><b>Worked example.</b> A tool group must do 600 hours of work a week. Each tool is available 168 − 20 (planned maintenance) − 13 (unplanned downtime and setups) = 135 hours. At a planned utilization of 80%, each tool gives 108 hours. 600 ÷ 108 = 5.6, so 6 tools.</p>\n        <p><b>Little's Law</b> ties the line together: average WIP = throughput × average cycle time, for long-run averages of a stable line. A line that finishes 100 lots a day with 1,500 lots in process has an average cycle time of 15 days. More WIP at the same output only adds waiting.</p>\n        <p class=\"small\">X-factor and the SEMI E10 states are explained in more depth under <a href=\"guide.html?role=pm#pm-fab\">Semiconductor fab basics</a>, and how waiting grows with utilization under <a href=\"subject.html?id=pm-budget\">Budget, earned value and cost forecasts</a>.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you work out how many tools a tool group needs?</b></p>\n          <p>I would start with demand: wafer starts per week for each product, and how many times each product visits this tool group. Each visit has a process time from the recipe. Demand times process time gives the hours of work needed each week. Then I work out the hours each tool can really give: 168 hours, minus planned maintenance, unplanned downtime and setups, from the equipment state records. Tools needed equals hours needed divided by available hours per tool, rounded up. I would not plan to 100 percent, because cycle time rises steeply at high utilization, so I set a target below that and check it with the x-factor. The tool group with the highest planned utilization is the bottleneck. Last, I check qualification: a tool counts for a recipe only if it is qualified to run it.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Utilization</b>: the share of available time a tool is busy. <b>X-factor</b>: actual cycle time ÷ theoretical cycle time; 10 means a lot spends ten times its processing time at the step. <b>Little's Law</b>: average WIP = throughput × average cycle time, for long-run averages. <b>WIP</b>: work in process, the lots started but not finished. <b>Bottleneck</b>: the resource with the highest utilization, which limits the line's output. <b>Single-path operation</b>: a recipe with only one qualified tool, so it has no backup.</p>\n\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Tell me about a bottleneck you found and fixed.</b> A template: say it with your own true facts in place of each bracket.</p>\n          <p>At [company], [the line or process] was missing its output target by [number] a [day or week]. I looked at where work piled up, at each step's utilization and at the station times, and found that [the step] was the bottleneck: [its cycle time or utilization] against [the takt time or the other steps]. I confirmed it by [a time study, or by seeing that the step after it waited]. First I made sure it never lost time: [for example, covering breaks, a small buffer in front of it, or checking parts before it so it did not work on bad ones]. Then I raised its capacity by [moving work off it, a fixture, a shorter changeover]. Its time fell from [x] to [y], and output rose from [a] to [b]. To keep the gain I [wrote standard work, added a check to the shift board]. The next limit became [step], and I [what you did next].</p>\n        </div>\n        <h3>Follow-up chain: the bottleneck you found <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Tell me about a bottleneck you found. <strong>You say:</strong> Name the process, the output gap with a number, and the step that limited it, in two sentences. Then tell the story in the order of the bottleneck template.</li>\n          <li><strong>Then:</strong> How did you know it was the bottleneck and not just a slow step? <strong>You say:</strong> Work piled up in front of it, the step after it waited, and it had the highest utilization. Speeding up other steps would not have raised output; raising its rate did.</li>\n          <li><strong>Then:</strong> How did you address it? <strong>You say:</strong> First I stopped it losing time, because an hour lost at the bottleneck is an hour lost for the whole line. Then I raised its capacity, and only then did I look at adding equipment or people.</li>\n          <li><strong>Then:</strong> What happened next? <strong>You say:</strong> The limit moved to [the next step]. I checked its utilization the same way, so the gain did not just move the queue.</li>\n        </ol>\n\n        <h3>Dispatching and queue-time limits <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Dispatching rule</td><td>The logic that orders the lots waiting at a tool. Only lots the tool is qualified to run are candidates</td></tr>\n          <tr><td>Priority-FIFO</td><td>First in, first out within each priority class</td></tr>\n          <tr><td>Critical ratio</td><td>Time left until the due date ÷ the time the lot is still expected to need. Below 1 means it will be late at its current pace</td></tr>\n          <tr><td>Queue-time limit</td><td>The longest a lot may wait before its next process step</td></tr>\n          <tr><td>Layered rules</td><td>Fabs often combine rules: priority lots first, then lots close to a queue-time limit, then critical ratio. Batch tools also weigh how full a batch is</td></tr>\n        </table></div>\n        <p>Before changing a rule, test it on past data or in a simulation. A change in one area must keep the queues after it inside their limits. After the change, watch cycle time, on-time delivery, queue-time misses and output at the bottleneck.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How does a fab decide which lot runs next on a tool?</b></p>\n          <p>Dispatching decides which lot a tool runs next when several lots are waiting. A simple rule is first in, first out within priority classes. Critical ratio divides the time left until a lot's due date by the time it still needs, so a lot with a ratio below 1 is behind schedule and goes first. Fabs often combine rules in layers, for example priority lots first, then lots close to a queue-time limit, then critical ratio, and batch tools also weigh how full the batch is. A queue-time limit is the longest a lot may wait before its next step, so a change in one area must keep the queues after it inside their limits. Before changing a rule, I would test it on past data or in a simulation. After the change, I would watch cycle time, on-time delivery, queue-time misses and output at the bottleneck.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Dispatching rule</b>: the logic that orders the qualified lots waiting at a tool. <b>Priority-FIFO</b>: first in, first out within each priority class. <b>Critical ratio</b>: time remaining until the due date ÷ expected time to finish; below 1 means late at the current pace. <b>Queue-time limit</b>: the longest wait allowed before a lot's next process step. <b>Batch tool</b>: a tool that runs several lots together, so it may wait to fill a batch. <b>Reentrant flow</b>: a lot returns to the same tool groups many times, because chips are built layer by layer.</p>\n\n        <h3>Moves, turns and cycle time in a fab <span class=\"tier tier-more\">More important</span></h3>\n        <p>A fab measures its pace in moves and turns. The process steps behind them are in <a href=\"guide.html?role=pm#pm-fab\">Semiconductor fab basics</a>.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Move</td><td>A lot finishing a step on a tool, logged in the MES (manufacturing execution system, the software that tracks every lot). Total moves per shift is the most common measure of a fab's health</td></tr>\n          <tr><td>Turns</td><td>Moves ÷ average WIP (lots in process): the steps the average lot finishes per day</td></tr>\n          <tr><td>Cycle time from turns</td><td>Steps in the route ÷ turns per day. A 400-step route at 8 turns a day takes about 50 days</td></tr>\n        </table></div>\n        <p class=\"small\">Fabs count moves differently, for example per step or per group of steps, so check the definition before you compare two fabs.</p>\n\n        <h3>Line balancing, step by step <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small\">More important for industrial engineers outside a fab, where candidate reports ask what metric balances a line of stations and how many workers each station needs. In a fab, utilization and the tool count in Tool capacity and the bottleneck matter more.</p>\n        <ol>\n          <li><b>Takt time</b> = available time ÷ demand. 450 minutes a day ÷ 300 units = 1.5 minutes, or 90 seconds.</li>\n          <li><b>Work content.</b> List the tasks, their times from a time study, and which must come first (the precedence). The total here is 280 seconds.</li>\n          <li><b>Minimum stations</b> = total work content ÷ takt, rounded up: 280 ÷ 90 = 3.1, so 4.</li>\n          <li><b>Assign tasks</b> in precedence order. At each station, add the longest task that is ready and still fits under takt.</li>\n          <li><b>Balance efficiency</b> = total work content ÷ (stations × cycle time) = 280 ÷ (4 × 90) = 77.8%. The other 80 seconds of each cycle are idle time. Balance delay = 100% − efficiency.</li>\n        </ol>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Tasks (seconds, must follow)</td><td>A 40 (first), B 30 (A), C 50 (A), D 25 (B), E 45 (C), F 35 (D and E), G 55 (F)</td></tr>\n          <tr><td>Station 1</td><td>A + C = 90, exactly takt</td></tr>\n          <tr><td>Station 2</td><td>E + B = 75; D would make 100</td></tr>\n          <tr><td>Station 3</td><td>D + F = 60; G would make 115</td></tr>\n          <tr><td>Station 4</td><td>G = 55</td></tr>\n          <tr><td>Cycle time</td><td>The slowest station, 90 seconds, so the line meets takt</td></tr>\n        </table></div>\n        <p><b>When a station is over takt</b>, for example a 120-second task with a 60-second takt:</p>\n        <ul>\n          <li>Move work elements to a station with slack, if the precedence allows.</li>\n          <li>Split the task, if it can be divided.</li>\n          <li>Add a worker or a machine in parallel. Workers at a station = station time ÷ takt, rounded up: 120 ÷ 60 = 2, each taking every second unit.</li>\n          <li>Cut the work content: walking, searching and waiting inside the task.</li>\n          <li>As a short fix, add available time with overtime or a shift. That raises takt, but costs money every day it runs.</li>\n        </ul>\n        <p><b>Demand rises by a fifth</b>, from 300 to 360 a day. Takt falls to 450 × 60 ÷ 360 = 75 seconds. Station 1 at 90 seconds fails, and station 2 at 75 has no room left. The minimum is still 4 stations (280 ÷ 75 = 3.7), but 4 will not work: G needs a station of its own, which leaves 20 of the 300 seconds idle, so the other three stations would each have to hold exactly 75 seconds. Only A + F, B + E and C + D add up to that, and the precedence rules them out: E must follow C and D must follow B, so neither B + E nor C + D can come first. Rebalanced: A + B = 70, C + D = 75, E = 45, F = 35, G = 55, five stations at 74.7% efficiency. The other choices are a second worker at station 1, or 90 minutes of overtime a day at the old balance (360 × 90 seconds = 540 minutes).</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you balance an assembly line?</b></p>\n          <p>I start with takt time: the available time divided by demand, so 450 minutes for 300 units is 90 seconds. Then I list every task with its time from a time study and which tasks must come first. The minimum number of stations is the total work divided by takt, rounded up: 280 seconds over 90 gives 4. I assign tasks in order, putting the longest task that is ready and still fits at each station, so no station goes over takt. Then I check the balance efficiency, total work divided by stations times cycle time: 280 over 360, about 78 percent, so 80 seconds a cycle are idle. If a station is over takt, I move work to a station with slack, split the task, or add a parallel worker, with workers equal to the station time over takt, rounded up. Last, I watch the slowest station, because it sets the output of the line.</p>\n        </div>\n        <h3>Follow-up chain: balancing a line <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> What metric would you use to balance a 10-station line? <strong>You say:</strong> Each station's time against takt, because the slowest station sets the output. Across the line I use balance efficiency, the total work divided by stations times cycle time, which shows how much paid time is idle.</li>\n          <li><strong>Then:</strong> How many workers would each station need? <strong>You say:</strong> Station work time divided by takt, rounded up. A station with 120 seconds of work at a 60-second takt needs 2 people working in parallel, unless I can move or cut some of that work.</li>\n          <li><strong>Then:</strong> Demand rises by a fifth. What breaks? <strong>You say:</strong> Takt falls by a sixth, here from 90 to 75 seconds, so every station above 75 seconds fails. I would rebalance first, then add a parallel worker at the station that still cannot fit, and use overtime only as a bridge.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Takt time</b>: available time ÷ customer demand; the pace the line must keep. <b>Cycle time</b>: the time between units leaving the line, set by the slowest station. <b>Work content</b>: the total of all task times for one unit. <b>Precedence</b>: which tasks must be done before others. <b>Balance efficiency</b>: work content ÷ (stations × cycle time). <b>Balance delay</b>: the idle share, 100% minus balance efficiency. <b>Time study</b>: timing a task over several cycles to set its standard time.</p>\n\n        <h3>Lean, Six Sigma and control charts <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>DMAIC</td><td>Define, Measure, Analyze, Improve, Control: the Six Sigma method for improving an existing process</td></tr>\n          <tr><td>Control chart</td><td>A plot of a measure over time, with control limits usually 3 standard deviations (3 sigma) from the mean</td></tr>\n          <tr><td>Control limits</td><td>Come from the process itself and show whether it is stable</td></tr>\n          <tr><td>Specification limits</td><td>Come from the customer's requirement and show whether the product will work</td></tr>\n          <tr><td>Special cause</td><td>A point beyond the 3-sigma limits: investigate it. With this rule alone, a stable process gives a false alarm about once in 370 points</td></tr>\n          <tr><td>Reaction plan</td><td>The written steps for what to do when the chart signals; part of the Control phase</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How would you improve a process, and how would you keep the gain?</b></p>\n          <p>I would use DMAIC. Define: agree on the problem, the customer and a goal that can be measured, such as a shorter cycle time at one step. Measure: take a baseline from the data, after checking that the data is right. Analyze: find the main causes, for example by counting the reasons for delays and looking at where lots wait. Improve: test a change on a small scale and compare it with the baseline. Control: keep the gain with a control chart, standard work and a reaction plan. On a control chart, a point beyond the three-sigma limits signals a special cause to investigate; with that rule alone, a false alarm comes about once in 370 points. Control limits come from the process, and specification limits come from the customer's requirement. For one machine, I might also track OEE, which multiplies availability, performance and quality.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>DMAIC</b>: Define, Measure, Analyze, Improve, Control; suited to step-by-step improvement of an existing process. <b>Control limits</b>: show whether the process is stable; they come from the process. <b>Specification limits</b>: show whether the product will work; they come from the customer. <b>Special cause</b>: a signal, such as a point beyond 3 sigma, that something in the process changed. <b>Reaction plan</b>: the written steps to follow when the control chart signals.</p>\n\n        <h3>Lean tools, by what each one fixes <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Waste (muda)</td><td>Any activity that uses resources without creating value for the customer. The seven wastes: overproduction, waiting, conveyance (moving parts), processing (extra or wrong steps), inventory, motion (walking, reaching, searching) and correction (inspection, rework, scrap)</td></tr>\n          <tr><td>5S</td><td>Sort, Straighten (set in order), Shine, Standardize, Sustain. Keep only what is needed, give everything a place, clean, make it the standard, and keep it up, so problems show at a glance</td></tr>\n          <tr><td>Value-stream map</td><td>Draws every step of the material and information flow from order to delivery. Draw the current state first, then a future state, and the gap is the plan</td></tr>\n          <tr><td>Standardized work</td><td>Three elements: takt time, the exact work sequence within takt, and the standard inventory needed to keep the process running</td></tr>\n          <tr><td>Kanban</td><td>A signal in a pull system that authorizes making (production kanban) or moving (withdrawal kanban) a set quantity, so nothing is made before it is needed</td></tr>\n          <tr><td>Operator balance chart</td><td>One bar per operator, stacked from the work elements, against a line at takt time. Aim for each bar just under takt; the chart shows where to move work</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Tell me about a lean or Six Sigma project and its results.</b> A template: say it with your own true facts in place of each bracket.</p>\n          <p>At [company], [the process] had a problem we could measure: [the measure] was [the baseline], against a goal of [target]. I [mapped the process, timed the steps, counted the defects by cause] and found that [the main cause] drove most of it. We [the change, for example 5S at the station, standard work, a kanban for one part, or moving work to balance the line], tested it on [one shift or one line] and compared it with the baseline. [The measure] went from [before] to [after], which saved [hours, units or dollars] a [month or year]. To keep the gain we [standard work, a control chart, a check on the shift board]. My part was [what you did yourself]. I used [Excel, a time study, a simulation or a control chart] for the analysis.</p>\n        </div>\n        <h3>Follow-up chain: why industrial engineering, and your project <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Why industrial engineering? <strong>You say:</strong> One true reason tied to a moment, such as the first time you timed a process and found the waste, and one tie to this job, such as a line or a measure the posting names.</li>\n          <li><strong>Then:</strong> Tell me about a Six Sigma or lean project and what it delivered. <strong>You say:</strong> Use the project template: the measure before, the cause you found, the change, the measure after, and what you did to keep it.</li>\n          <li><strong>Then:</strong> Which tools did you use: Excel, VBA, simulation? <strong>You say:</strong> Name what you used and for what, such as pivot tables of downtime by cause, or a simulation to test a new layout before moving anything. If you have not used one, say so and say how you would use it; <a href=\"guide.html?role=dc-capacity#dcc-analysis\">Excel and SQL analysis</a> covers Solver and VBA.</li>\n        </ol>\n\n        <h3>Design of experiments, FMEA and control chart errors <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Design of experiments (DOE)</td><td>Planning a set of tests so the data can be analyzed to give valid, objective conclusions, for example which settings of time and temperature move a result. It aims to get the most information for the number of runs</td></tr>\n          <tr><td>FMEA</td><td>Failure modes and effects analysis: list each way a step or part can fail, what each failure would cause, and act on the worst first. ASCM's planning certification names it as a risk management tool</td></tr>\n          <tr><td>Type 1 error</td><td>A false alarm: a point outside the limits although nothing in the process changed. With the 3-sigma rule alone, about once in 370 points on a stable process</td></tr>\n          <tr><td>Type 2 error</td><td>A miss: the process did change, but no point crossed a limit. Extra run rules catch shifts sooner but give more false alarms, about once in 92 points with the Western Electric rules</td></tr>\n          <tr><td>Which is worse</td><td>Depends on the cost. Stopping a good line for a false alarm costs output; missing a real shift ships bad parts. Say which cost is higher for the product before you choose the rules</td></tr>\n        </table></div>\n\n        <h3>OEE and takt time <span class=\"tier tier-less\">Less important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>OEE</td><td>Overall equipment effectiveness = availability × performance × quality. 100% means only good parts, at full speed, with no stops. Example: 90% × 95% × 98% = 83.8%</td></tr>\n          <tr><td>Takt time</td><td>Available production time ÷ customer demand. 480 minutes ÷ 240 units = 2 minutes per unit</td></tr>\n          <tr><td>Cycle time</td><td>The time one unit actually takes. If it is longer than the takt time, the line cannot keep up with demand; Line balancing, step by step says what to do</td></tr>\n          <tr><td>Raising OEE</td><td>Find the largest of the three losses first. Availability: breakdowns and changeovers, so preventive maintenance and shorter changeovers. Performance: small stops and slow cycles, so fix jams and run at the rated speed. Quality: scrap and rework, so find the root cause and check the first parts after a change</td></tr>\n        </table></div>\n        <p class=\"small\">In a fab, utilization, x-factor and the SEMI E10 states matter more than takt time. Outside a fab, takt time and line balancing come up more often, so read Line balancing, step by step as More important there.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Tell me about your OEE work.</b> A template: say it with your own true facts in place of each bracket.</p>\n          <p>At [plant], I tracked OEE on [the machine or line]. It was [x] percent: availability [a], performance [p] and quality [q]. The biggest loss was [which one], mostly from [the cause, such as long changeovers or one recurring jam]. I [the action], and over [weeks or months] OEE rose to [y] percent, which meant [units or hours] more a [week]. If you have not tracked OEE by name, say what you did measure, such as uptime, scrap or output per hour, and how each one maps onto availability, performance and quality.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time\" target=\"_blank\" rel=\"noopener\">INFICON, the drivers of fab cycle time</a>, <a href=\"https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time\" target=\"_blank\" rel=\"noopener\">INFICON, tool qualification</a>, <a href=\"https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability\" target=\"_blank\" rel=\"noopener\">INFICON, tool availability</a>, <a href=\"https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf\" target=\"_blank\" rel=\"noopener\">Little's Law 50 years later</a>, <a href=\"https://www.inficon.com/en/products/intelligent-manufacturing-systems/fabtime-dispatch\" target=\"_blank\" rel=\"noopener\">FabTime dispatch</a>, <a href=\"https://arxiv.org/pdf/2505.11135\" target=\"_blank\" rel=\"noopener\">arXiv 2505.11135, dispatching rules</a>, <a href=\"https://www.semi.org/en/blogs/where-fab-cycle-time-really-goes-scheduling-around-the-bottleneck-tools-in-high-mix-wafer-fabs\" target=\"_blank\" rel=\"noopener\">SEMI, scheduling around bottleneck tools</a>, <a href=\"https://asq.org/quality-resources/dmaic\" target=\"_blank\" rel=\"noopener\">ASQ, DMAIC</a>, <a href=\"https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm\" target=\"_blank\" rel=\"noopener\">NIST, control chart rules</a>, <a href=\"https://www.ibm.com/think/topics/oee\" target=\"_blank\" rel=\"noopener\">IBM, OEE</a>, <a href=\"https://www.lean.org/lexicon-terms/takt-time/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, takt time</a>, <a href=\"https://careers.micron.com/careers/job/45684583\" target=\"_blank\" rel=\"noopener\">Micron industrial engineer posting</a>, <a href=\"https://faculty.ksu.edu.sa/sites/default/files/line_balancing.pdf\" target=\"_blank\" rel=\"noopener\">King Saud University IE 314, assembly line balancing</a>, <a href=\"https://peer.asee.org/47876.pdf\" target=\"_blank\" rel=\"noopener\">ASEE 2024, line balancing formulas</a>, <a href=\"https://www.lean.org/lexicon-terms/operator-balance-chart/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, operator balance chart</a>, <a href=\"https://www.lean.org/lexicon-terms/standardized-work/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, standardized work</a>, <a href=\"https://www.lean.org/lexicon-terms/muda/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, muda</a>, <a href=\"https://www.lean.org/lexicon-terms/seven-wastes/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, seven wastes</a>, <a href=\"https://www.lean.org/lexicon-terms/five-s/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, 5S</a>, <a href=\"https://www.lean.org/lexicon-terms/value-stream-mapping/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, value-stream mapping</a>, <a href=\"https://www.lean.org/lexicon-terms/kanban/\" target=\"_blank\" rel=\"noopener\">Lean Enterprise Institute, kanban</a>, <a href=\"https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm\" target=\"_blank\" rel=\"noopener\">NIST, what is experimental design</a>, <a href=\"https://www.mty.ascm.org/s/CPIM-8-ECM.pdf\" target=\"_blank\" rel=\"noopener\">ASCM CPIM 8.0 exam content manual, FMEA</a>, <a href=\"https://www.inficon.com/en/news/ten-metrics-for-fab-health\" target=\"_blank\" rel=\"noopener\">INFICON, ten metrics for fab health</a>, <a href=\"https://www.inficon.com/en/news/forward-looking-cycle-time-metrics\" target=\"_blank\" rel=\"noopener\">INFICON, turns and predicted cycle time</a>, <a href=\"https://www.inficon.com/en/news/is-a-standard-definition-for-moves-possible\" target=\"_blank\" rel=\"noopener\">INFICON, how fabs define a move</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A line finishes 100 lots a day with 1,500 lots in process. What is the average cycle time?</summary><p class=\"ans\">1,500 ÷ 100 = 15 days, by Little's Law.</p></details>\n        <details><summary>Why plan a tool group below 100% utilization?</summary><p class=\"ans\">Queue time rises steeply as a tool gets close to fully busy, so a plan at 100% means long waits and no room for downtime.</p></details>\n        <details><summary>What is the difference between control limits and specification limits?</summary><p class=\"ans\">Control limits come from the process and show whether it is stable. Specification limits come from the customer and show whether the product works.</p></details>\n        <details><summary>Takt is 90 seconds and the work adds up to 280 seconds. What is the minimum number of stations?</summary><p class=\"ans\">280 ÷ 90 = 3.1, rounded up to 4.</p></details>\n        <details><summary>4 stations, a 90-second cycle and 280 seconds of work. What is the balance efficiency?</summary><p class=\"ans\">280 ÷ (4 × 90) = 77.8%; 80 seconds a cycle are idle.</p></details>\n        <details><summary>A task takes 120 seconds and takt is 60. How many workers at that station?</summary><p class=\"ans\">120 ÷ 60 = 2, working in parallel, unless work can move to a station with slack.</p></details>\n        <details><summary>What is a type 1 error on a control chart?</summary><p class=\"ans\">A false alarm: a point outside the limits when nothing changed.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?subjects=ie&amp;count=all&amp;start=1\">Quiz me on industrial engineering <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-case",
    "title": "Supply chain cases out loud",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply",
      "procurement"
    ],
    "order": 15,
    "sub": "A method for a spoken supply chain case, what panels say candidates miss, and three timed practice cases with model answers.",
    "when": "About 40 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 2,
    "check": [
      {
        "q": "A site ships 8,000 orders a day and gets 9,000 for 60 peak days. How big is the yearly gap?",
        "a": "1,000 × 60 = 60,000 orders a year."
      },
      {
        "q": "Why ask whether peak demand is orders received or orders shipped?",
        "a": "Orders shipped are capped by capacity, so they hide part of the real gap."
      },
      {
        "q": "3,000 order lines a day at 60 lines per picker hour on one 8-hour shift. How many pickers?",
        "a": "50 hours ÷ 8 = 6.25, so 7, before breaks and absence."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you approach a supply chain case?",
        "p": "I start by restating the problem in one sentence and asking about the goal and the hard limit, such as a budget or a date. I name the parts I will cover, state each assumption with its unit, and work one formula at a time out loud. Then I compare two or three options, recommend one, and name the fact that would change my mind.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I restate the problem and ask one or two questions about the goal, the hard limit and the time frame.",
          "I name the three or four parts I will cover, such as demand, capacity, cost and risk, so the interviewer can steer me.",
          "I say each assumption and its unit out loud, and I check that each result makes sense.",
          "I give two or three options, each with its cost, its effect on service, its main risk and how long it takes.",
          "I recommend one option, then say the next step, who needs to know and what would change my answer."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**You did not mention what happens to service. Why not?** I say it was a gap and add it: what each option does to ship time, and why that supports my choice. The question is a prompt to go deeper.",
          "**The data you need is not in the case. What do you do?** I look for another source, such as carrier tracking data or a sample of records. If there is none, I state an assumption and test a range.",
          "**One site is over capacity at peak. A third shift or a second site?** Third shift this peak, about $90,000 a year in the practice case. Three shifts run out in year 3 and a new site takes 18 months, so study it now.",
          "**How would you set up a new warehouse?** I start from what it serves, the order profile and the peak. Then I size storage, lay out one-way flow, set staffing and agree the measures before go-live.",
          "**Packages arrive damaged. Where do you start?** I size the damage by product, packing station, carrier and route. Then I follow the handoffs from packing to last mile to find the step that causes it."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Spending the whole time on the math and never giving a recommendation. A rough number with a clear choice beats an exact number with none.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Using a number without saying that you assumed it. A stated assumption can be corrected, but a hidden one is just wrong.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"They came back to a point I skipped, so I failed.\" Interviewers do this as part of the test. Take it as a prompt to go deeper.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Start with one clarifying question and the goal you can measure, then say your assumptions and units out loud.</li>\n            <li>Before you finish, cover six things: cost, service, risk, the limits of the data, who to tell, and the next step.</li>\n            <li>Show one calculation at a time with its formula, then check that the result makes sense.</li>\n            <li>Give two or three options, each with a cost, a date and a risk. Recommend one and say what would change your mind.</li>\n            <li>Expect the interviewer to come back to what you skipped. That is part of the test, not a sign you failed.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for supply chain analyst, planner, logistics and buyer interviews that include a case. Seven dated candidate reports describe one: a case handed out with 30 or 40 minutes to prepare and then presented to a panel, a data analysis and optimization case, a case on damaged packages, and case rounds where the interviewer returns to points already covered. No employer in this family publishes its case, so the three practice cases here are original. The short five-step version for any scenario is in <a href=\"guide.html?role=dc-capacity#dcc-analysis\">Excel and SQL analysis</a>, under Working a scenario out loud.</p>\n\n        <h3>A method for a spoken case <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>1. Restate and clarify</td><td>Say the problem back in one sentence. Ask one or two questions: the goal (cost, service or both), the hard limit (budget, date, space), and the time frame. About a minute</td></tr>\n          <tr><td>2. Lay out the parts</td><td>Name the 3 or 4 parts you will cover before you start, for example demand, capacity, cost and risk. The panel can then follow you and tell you which part matters most</td></tr>\n          <tr><td>3. Assumptions</td><td>Say each number you choose and its unit, and round it. \"I will assume 60 peak days a year.\" A stated assumption can be corrected; a hidden one is just wrong</td></tr>\n          <tr><td>4. Calculate</td><td>One formula at a time, out loud. After each result, check it: is it bigger than the whole? Does it move the right way if demand rises?</td></tr>\n          <tr><td>5. Options</td><td>Two or three ways to solve it. For each: what it costs, what it does to service, the main risk, and how long it takes to put in place</td></tr>\n          <tr><td>6. Recommend</td><td>Pick one. Say the next step and who you would tell, and name the one fact that would change your answer</td></tr>\n        </table></div>\n        <p>When you get a case on paper with time to prepare, spend the first third reading and writing the questions you would ask, the middle third on the numbers, and the last third on one page: the answer first, then the options, then the risks. Lead with the recommendation when you present, and keep the working ready for questions.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you approach a supply chain case?</b></p>\n          <p>First I say the problem back in one sentence and ask one or two questions: what the goal is, cost or service or both, and what the hard limit is, such as a budget or a date. Then I name the parts I will cover, usually demand, capacity, cost and risk, so the interviewer can steer me. I state each assumption with its unit, for example sixty peak days a year, and I work one formula at a time out loud, checking that each result makes sense. Then I give two or three options, each with its cost, its effect on service, its main risk and how long it takes. I recommend one, say the next step and who needs to know, and name the fact that would change my mind. If the interviewer comes back to something I skipped, I take it as a prompt to go deeper, not as a mistake.</p>\n        </div>\n        <h3>Follow-up chain: a case presented to a panel <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> You had 30 minutes with this case. Walk us through your answer. <strong>You say:</strong> My recommendation is the third shift for this peak, with a decision on a second site within 18 months. I got there from the size of the gap, the cost of three options and the lead time of the slowest one, and I can show each step.</li>\n          <li><strong>Then:</strong> You did not mention what happens to service. Why not? <strong>You say:</strong> That was a gap; let me add it. The outside warehouse adds a day of transit, so it would miss next-day orders, which is why I would keep it only as a backup. The third shift keeps today's ship times if we can hire for it.</li>\n          <li><strong>Then:</strong> What data would you want that the case did not give you? <strong>You say:</strong> Whether the peak demand is real demand or what we managed to ship, because a capped number hides the true gap. I would ask for orders received by hour, not orders shipped, and for the order profile: lines and units per order.</li>\n          <li><strong>Then:</strong> Tell us about a time you bought materials for a project. <strong>You say:</strong> Answer with one real project in STAR order: what you bought, the date it had to meet, what went wrong or nearly did, what you did, and the result in a number. The template in <a href=\"guide.html?role=dc-capacity#dcc-interview\">The interview</a>, under A strong behavioral answer, fits this question.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Case interview</b>: a business problem you solve out loud, often with numbers given on paper or a screen. <b>Assumption</b>: a value you choose and say out loud when the case does not give it. <b>Sense check</b>: a quick test that a result is the right size and moves the right way. <b>Sensitivity</b>: how the answer changes when an assumption changes. <b>Trigger</b>: a measured level that starts a decision you have agreed in advance, such as a forecast above a set number.</p>\n\n        <h3>What panels say candidates miss <span class=\"tier tier-more\">More important</span></h3>\n        <p>Candidate reports describe panels that name what was left out after the answer, and interviewers who come back to points already covered. Run down this list before you finish.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Cost</td><td>Total cost, not the unit price: freight, holding stock, labor, overtime, setup. Give a yearly figure when you can</td></tr>\n          <tr><td>Service</td><td>What the customer feels: ship time, fill rate, on-time delivery, damage. Every option changes one of them</td></tr>\n          <tr><td>Risk</td><td>What if demand is higher than planned, the supplier is late, or the hire falls through? Name the main risk of each option</td></tr>\n          <tr><td>Limits of the data</td><td>Say what you do not know and how you would get it: a report to pull, a person to ask, a sample to take. Asked as \"find data that is not readily available\"</td></tr>\n          <tr><td>Who to tell</td><td>Finance for the money, operations or the site for the work, customer service for promises, the supplier or carrier for the plan. Say when</td></tr>\n          <tr><td>Next step</td><td>What you would do on Monday: a pilot, a report, a call, and the date you would check the result</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Spending the whole time on the math and never giving a recommendation. A rough number with a clear choice beats an exact number with none.</p>\n        </div>\n        <h3>Follow-up chain: data that is not there <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Here is a year of orders by region. Where would you put stock to cut delivery time? <strong>You say:</strong> I would find where the demand is, how fast each region needs it, and which items make up most of the volume, then compare the delivery time and cost of a few stocking points against shipping everything from one site.</li>\n          <li><strong>Then:</strong> The data has no delivery times. What do you do? <strong>You say:</strong> I would get them another way: carrier tracking data, a sample of proof of delivery records, or the carriers' published transit times by zone. I would say which one I used and how far I trust it.</li>\n          <li><strong>Then:</strong> And if you cannot get them before the decision? <strong>You say:</strong> I would make a stated assumption, show how the answer changes over a range, and recommend a step that can be undone, such as a 90-day trial at one site, with a date to check the real numbers.</li>\n        </ol>\n\n        <h3>Practice case 1: one site over capacity, or a second one? <span class=\"tier tier-more\">More important</span></h3>\n        <p><b>The case (10 minutes).</b> A distribution center can ship 8,000 orders a day on two shifts of 4,000 each. In the 60 peak days of the year it gets 9,000 orders a day, and demand grows 10% a year. Three options: a third shift that adds 3,000 orders a day at $1.50 more per order than the day shifts; sending the overflow to a third-party warehouse at $4.00 more per order, with one extra day of transit; or a second center that costs $2.5 million a year to run, saves $0.9 million a year in outbound freight, and takes 18 months to open.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Gap now</td><td>9,000 − 8,000 = 1,000 orders a day × 60 peak days = 60,000 orders a year</td></tr>\n          <tr><td>Third shift</td><td>60,000 × $1.50 = $90,000 a year, plus hiring and a supervisor. Keeps today's ship times</td></tr>\n          <tr><td>Outside warehouse</td><td>60,000 × $4.00 = $240,000 a year, and one more day in transit for those orders</td></tr>\n          <tr><td>Second center</td><td>$2.5 million − $0.9 million = $1.6 million a year net, 18 months away</td></tr>\n          <tr><td>Growth</td><td>Peak 9,900 next year, 10,890 the year after, 11,979 in year 3. Three shifts give 11,000, so the third shift runs out in year 3</td></tr>\n          <tr><td>Decision date</td><td>Year 3 minus 18 months to open: decide on the second center within about 18 months, so start the study now</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Model answer: what do you recommend?</b></p>\n          <p>The gap today is 1,000 orders a day for 60 days, so 60,000 orders a year. The third shift covers that for about $90,000 a year and keeps ship times, so I would run it this peak, with the outside warehouse as a backup if hiring falls short, at $240,000 and a day slower. A second center costs $1.6 million a year net, so it does not pay for today's gap. But at 10% growth the peak reaches 11,979 in year 3, above the 11,000 that three shifts can ship, and the new site takes 18 months. So I would start a site study now that compares the second center with a third shift plus outside overflow, year by year, and set a trigger: if next year's peak forecast tops about 10,000, three shifts run out a year early, so we decide then. Before I trust any of this, I would check that the 9,000 is orders received, not orders shipped. I would tell finance, human resources for hiring, transport for night pickups and customer service for cut-off times.</p>\n        </div>\n        <p class=\"small\">A variation reported in older lists: three warehouses, one over capacity. Add one step before the options: can the other two take the overflow, and at what freight cost and transit time? Moving demand to a site with room is often cheaper than adding capacity.</p>\n\n        <h3>Follow-up chain: one site or two <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> What do you recommend? <strong>You say:</strong> A third shift this peak, about $90,000 a year, with the outside warehouse as the backup. A study of the second center starts now, because three shifts run out in year 3 and a new site takes 18 months.</li>\n          <li><strong>Then:</strong> Hiring for the third shift falls through. Now what? <strong>You say:</strong> The outside warehouse takes the overflow, about $240,000 a year and a day slower. I would send it the orders that can best take the extra day, and tell customer service which ones, so that no customer hears about it only when the order is late.</li>\n          <li><strong>Then:</strong> Finance says the second center never pays for itself. Are they right? <strong>You say:</strong> On cost alone, not for some years. In year 3 the overflow above 11,000 a day is 979 × 60 = 58,740 orders, about $235,000 at $4.00, plus about $270,000 for a full third shift: roughly $505,000 against $1.6 million net. The case for the new site is ship times, and the risk that the outside warehouse has no room at peak, when everyone wants space. So the study compares the two paths year by year, and the trigger tells us when to decide.</li>\n        </ol>\n\n        <h3>Practice case 2: set up a new warehouse <span class=\"tier tier-more\">More important</span></h3>\n        <p><b>The case (10 minutes).</b> You are asked to organize the supply chain of a new warehouse. It will receive about 250 pallets a day and ship about 3,000 order lines a day. Plan to hold 30 days of supply.</p>\n        <ol>\n          <li><b>Purpose and demand.</b> What it serves, which customers, how many items, the order profile (lines and units per order), the peak and the growth.</li>\n          <li><b>Size.</b> 30 days × 250 pallets a day = 7,500 pallets on average. Allow for a peak of 1.3 times and plan racks no more than 85% full so putaway has room: 7,500 × 1.3 ÷ 0.85 = about 11,500 pallet positions. Both factors are assumptions to say out loud.</li>\n          <li><b>Flow.</b> Receive, put away, store, pick, pack, ship, in one direction. Put the fastest movers (A items) closest to packing, which is called slotting.</li>\n          <li><b>People.</b> At an assumed 60 lines per picker per hour, 3,000 lines need 50 picker hours a day: 50 ÷ 8 = 6.25, so 7 pickers on one shift, before breaks and absence.</li>\n          <li><b>Systems.</b> A warehouse management system with scanning, so stock is right from day one; advance ship notices from suppliers so receiving knows what is coming.</li>\n          <li><b>Measures.</b> Dock to stock time, inventory accuracy, pick accuracy, on-time shipment and cost per order.</li>\n          <li><b>Launch.</b> Move stock in waves, run a pilot with a few customers, count everything before go-live, and keep the old site able to ship until the new one is stable.</li>\n        </ol>\n        <h3>Follow-up chain: the new warehouse <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How would you organize the supply chain of a new warehouse? <strong>You say:</strong> I would start from what it must serve, the order profile and the peak, then size the storage, lay out one-way flow from receiving to shipping, set the staffing from lines per hour, and agree the measures before go-live.</li>\n          <li><strong>Then:</strong> How many pickers? <strong>You say:</strong> At 3,000 lines a day and about 60 lines per picker hour, that is 50 hours, so 7 pickers on one shift before breaks and absence. I would confirm the 60 with a time study once the layout exists.</li>\n          <li><strong>Then:</strong> What would you measure in the first month? <strong>You say:</strong> Dock to stock time, so receipts do not pile up; inventory accuracy from daily cycle counts; pick accuracy; and on-time shipment. Errors in the first weeks usually come from slotting and master data, so I would look there first.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>Order profile</b>: what a typical order looks like, in lines and units per order. <b>Order line</b>: one item on an order, whatever the quantity. <b>Slotting</b>: deciding where each item is stored, fast movers closest to packing. <b>Dock to stock</b>: the time from a truck's arrival to the goods being available to pick. <b>WMS</b>: warehouse management system, the software that directs receiving, putaway, picking and counts. <b>ASN</b>: advance ship notice, the supplier's message saying what is on the way. <b>3PL</b>: third-party logistics provider, a company that runs warehousing or transport for you.</p>\n\n        <h3>Practice case 3: damaged packages <span class=\"tier tier-less\">Less important</span></h3>\n        <p>One dated report from an online retailer asks where a package was damaged, how to fix the process, and then about inventory, warehouse work and delivery delays.</p>\n        <ol>\n          <li><b>Size it.</b> Damage rate by week, product, package type, packing station, carrier and route. A sudden jump points to a change; a steady rate points to the design.</li>\n          <li><b>Find where.</b> Follow the handoffs: packing, loading, line haul, sorting, last mile. Scan times, photos at packing and at delivery, and the claims tell you which step. A Pareto chart shows the few causes behind most of the damage.</li>\n          <li><b>Fix the process.</b> A better package or filler for the products that break, a drop test, a loading rule, training at the station that causes most of it, or a carrier scorecard with damage on it.</li>\n          <li><b>Check it held.</b> Track the damage rate after the change against the rate before, and the cost of the fix against the cost of claims and reshipments.</li>\n        </ol>\n        <p class=\"small\">For a late delivery, ask first whether it left the warehouse late or the carrier delivered late: compare the ship scan with the promised ship time, then the carrier's delivery scan with its promised transit. <a href=\"guide.html?role=dc-capacity#dcc-freight\">Freight cost analysis</a> covers carrier scorecards.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf\" target=\"_blank\" rel=\"noopener\">MIT CTL.SC1x key concepts, trade-offs between cost and level of service</a>, <a href=\"https://www.mty.ascm.org/s/CPIM-8-ECM.pdf\" target=\"_blank\" rel=\"noopener\">ASCM CPIM 8.0 exam content manual, storage, advance ship notices and inventory accuracy</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Name the six things to check before you finish a case.</summary><p class=\"ans\">Cost, service, risk, the limits of the data, who to tell, and the next step.</p></details>\n        <details><summary>A site ships 8,000 orders a day and gets 9,000 for 60 peak days. How big is the yearly gap?</summary><p class=\"ans\">1,000 × 60 = 60,000 orders a year.</p></details>\n        <details><summary>Why ask whether peak demand is orders received or orders shipped?</summary><p class=\"ans\">Orders shipped are capped by capacity, so they hide part of the real gap.</p></details>\n        <details><summary>3,000 order lines a day at 60 lines per picker hour on one 8-hour shift. How many pickers?</summary><p class=\"ans\">50 hours ÷ 8 = 6.25, so 7, before breaks and absence.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?subjects=sc-case&amp;count=all&amp;start=1\">Quiz me on supply chain cases <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  },
  {
    "id": "dcc-demand",
    "title": "Demand forecasting and S&OP",
    "roles": [
      "dc-capacity"
    ],
    "topics": [
      "supply"
    ],
    "order": 16,
    "sub": "Moving averages, exponential smoothing, how to measure forecast error, regression for demand, and the S&OP cycle.",
    "when": "About 45 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 13,
    "check": [
      {
        "q": "Last forecast 130, actual 150, α = 0.3. What is the next forecast?",
        "a": "0.3 × 150 + 0.7 × 130 = 45 + 91 = 136."
      },
      {
        "q": "Errors over four weeks: 5, 8, −3, 6. What are the bias and the MAD?",
        "a": "Bias 16 ÷ 4 = 4 units too low. MAD 22 ÷ 4 = 5.5."
      },
      {
        "q": "What comes out of the executive S&OP meeting?",
        "a": "Decisions on the options for each gap, and one approved set of demand and supply plans."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "You have eight weeks of demand history. How do you forecast next week?",
        "p": "I start with simple methods as benchmarks: last week's number, a three-week moving average, and exponential smoothing, which gives recent weeks more weight. Eight weeks is too short to show seasonality, so I ask what drives the demand, such as a new customer or a promotion. If the history is rising, these methods run low, so I check the errors and consider a trend term. I give a range, not one number.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The naive forecast, next week equals last week, is the benchmark that any better method must beat.",
          "In exponential smoothing, the next forecast is alpha times the last actual plus one minus alpha times the last forecast.",
          "I choose alpha, a weight between 0 and 1, by the smallest error on past weeks.",
          "Moving averages and simple smoothing lag a rising trend, so Holt's method adds a trend term.",
          "I give a range and measure the error every week as new data comes in."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you measure forecast accuracy?** Direction with bias, the average signed error, and size with the mean absolute deviation or weighted percentage error. I measure at the level where the decision is made.",
          "**The tracking signal reaches 5. What do you do?** The signal is the sum of errors divided by their average size. Outside about −4 to 4, the forecast is biased. Positive means it runs low. I fix the cause.",
          "**Your MAPE is 40%. Is that bad?** MAPE is the mean absolute percentage error. It depends on the items and the level, so I check weighted MAPE and compare it with a naive forecast.",
          "**Walk me through the S&OP process.** S&OP, sales and operations planning, usually repeats monthly: data, demand review, supply review, financial review, then an executive meeting that approves one plan.",
          "**Explain linear regression.** It fits a straight line between demand and a driver, such as active customers. The slope is the average change in demand for one more unit of the driver."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"MAPE works for every item.\" It is undefined when actual demand is zero and extreme near zero. Across many items, use weighted MAPE: total absolute error divided by total actual demand.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The regression fits well, so the driver causes the demand.\" A good fit shows only that the two move together. The forecast is also only as good as your estimate of the driver.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Our item-level error is higher than their family-level error, so our forecast is worse.\" The levels are not comparable. Errors partly cancel in a product family, so family forecasts are usually more accurate.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Start simple: the naive forecast and the average of the history are the benchmarks any better method must beat.</li>\n            <li>Exponential smoothing: next forecast = α × last actual + (1 − α) × last forecast.</li>\n            <li>Error = actual − forecast. Bias shows the direction, MAD and MAPE the size, weighted MAPE the size across many items.</li>\n            <li>Tracking signal = sum of errors ÷ MAD. Outside about −4 to 4, the forecast is biased.</li>\n            <li>S&amp;OP is a repeating cycle of demand review, supply review, financial review and an executive decision on one plan.</li>\n          </ul>\n        </div>\n        <p class=\"small muted\">More important for supply planners, demand planners and inventory analysts. A dated vendor list asks for a forecast from eight weeks of history and how to measure its accuracy; candidate reports ask how to explain linear regression and about S&amp;OP background and planning systems. Buyers can treat this as background. For delivery forecasts of hardware to sites, see <a href=\"guide.html?role=dc-capacity#dcc-forecast\">Delivery and capacity forecasts</a>.</p>\n\n        <h3>Moving average and exponential smoothing <span class=\"tier tier-more\">More important</span></h3>\n        <p><b>Worked example.</b> Eight weeks of demand: 120, 135, 128, 142, 150, 138, 155, 160.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Naive</td><td>Next week = last week: 160. A benchmark; a method that cannot beat it is not worth using</td></tr>\n          <tr><td>Average of all 8</td><td>1,128 ÷ 8 = 141. Ignores that demand is rising</td></tr>\n          <tr><td>3-week moving average</td><td>(138 + 155 + 160) ÷ 3 = 151. Fewer weeks react faster but jump around more</td></tr>\n          <tr><td>Exponential smoothing, α = 0.3</td><td>Start with the first actual, 120, as the forecast for week 2. Each week: new forecast = 0.3 × actual + 0.7 × old forecast. Week 3: 0.3 × 135 + 0.7 × 120 = 124.5. Carried through week 8, the forecast for week 9 is about 147.6</td></tr>\n          <tr><td>Choosing α</td><td>Between 0 and 1. Near 1 follows the latest weeks closely; near 0 smooths more. Pick the one with the smallest error on past weeks</td></tr>\n          <tr><td>Trend</td><td>Both the moving average and simple smoothing lag a rising trend, as here. Holt's method adds a trend term</td></tr>\n        </table></div>\n        <p><b>With only 8 weeks</b>, say what you cannot see: no seasonality, no year-ago comparison, and a short base for any error measure. Use the simple methods as benchmarks, ask what drives demand (orders, promotions, new customers), and give a range instead of one number.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You have eight weeks of demand history. How do you forecast next week?</b></p>\n          <p>With eight weeks I cannot see seasonality, so I start with simple methods and treat them as benchmarks. The naive forecast says next week equals last week. A three-week moving average smooths the noise. Exponential smoothing weights the recent weeks more: each forecast is alpha times the last actual plus one minus alpha times the last forecast, and I pick alpha by testing it on the weeks I have. Here the history is rising, and all of these lag a trend, so I would check the errors: if they are mostly positive, the forecast is running low, and a method with a trend term fits better. I would also ask what drives the demand, such as a new customer or a promotion, because eight weeks is a short base. I would give a range, not one number, and measure the error every week as new data comes in.</p>\n        </div>\n        <h3>Follow-up chain: eight weeks of history <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> Forecast next week from these eight weeks. <strong>You say:</strong> A three-week moving average gives 151 and exponential smoothing at 0.3 gives about 148. Both lag the rise, so I would lean toward the top of that range and check the errors.</li>\n          <li><strong>Then:</strong> How would you measure whether the forecast is any good? <strong>You say:</strong> I would compare forecasts with actuals each week: the mean error for bias, MAD or MAPE for size, and a tracking signal to see if the bias is real. For the moving average here, the errors over weeks 4 to 8 sum to about 51 and the MAD is about 11, so the tracking signal is about 4.6: it runs low.</li>\n          <li><strong>Then:</strong> At what level would you measure it? <strong>You say:</strong> At the level where the decision is made. For replenishment that is the item at each location each week; for capacity and S&amp;OP it is the product family by month. Item-level error is usually higher than family-level error, so I would report both and say which one drives the stock.</li>\n        </ol>\n\n        <h3>Measuring forecast error <span class=\"tier tier-more\">More important</span></h3>\n        <p>Error = actual − forecast. With this sign, a positive error means the forecast was too low.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Bias (mean error)</td><td>Average of the errors with their signs. Near 0 is good; positive means under-forecasting, negative means over-forecasting</td></tr>\n          <tr><td>MAD</td><td>Mean absolute deviation: the average size of the errors, in units</td></tr>\n          <tr><td>MAPE</td><td>Mean of |error| ÷ actual, as a percentage. Undefined when an actual is 0 and extreme near 0, so small or slow items swamp it</td></tr>\n          <tr><td>Weighted MAPE</td><td>Sum of |error| ÷ sum of actuals. Big items count more, and a zero week does not break it. Also called the MAD/mean ratio</td></tr>\n          <tr><td>Tracking signal</td><td>Sum of errors ÷ MAD. A common rule: between −4 and 4, assume the model works; outside, look for bias</td></tr>\n        </table></div>\n        <p><b>Worked example</b>, the 3-week moving average from Moving average and exponential smoothing, for weeks 4 to 8. Forecasts 127.7, 135, 140, 143.3, 147.7 against actuals 142, 150, 138, 155, 160. Errors 14.3, 15, −2, 11.7, 12.3.</p>\n        <ul>\n          <li>Bias: 51.3 ÷ 5 = 10.3 units a week too low.</li>\n          <li>MAD: 55.3 ÷ 5 = 11.1 units.</li>\n          <li>MAPE: the five percentages 10.1, 10.0, 1.4, 7.5 and 7.7 average 7.4%.</li>\n          <li>Weighted MAPE: 55.3 ÷ 745 = 7.4%.</li>\n          <li>Tracking signal: 51.3 ÷ 11.1 = 4.6, outside 4, so the method is biased low for this rising series.</li>\n        </ul>\n        <p><b>Level of detail.</b> Forecasts of a product family, a region or a month are more accurate than forecasts of one item at one site in one week, because errors partly cancel. Measure at the level of the decision, and do not compare an item-level MAPE with a family-level one.</p>\n        <p><b>Lumpy demand</b>, with many zero weeks, breaks MAPE and the usual methods. Croston's method smooths the size of the non-zero demands and the gap between them separately. Safety stock for such items is in <a href=\"guide.html?role=dc-capacity#dcc-supply\">Lead times, inventory, and logistics</a>.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you measure forecast accuracy?</b></p>\n          <p>I take the error as actual minus forecast and look at two things: direction and size. For direction I use the bias, the average error with its sign, and a tracking signal, which is the running sum of errors divided by the mean absolute deviation; outside about minus four to four, the forecast is consistently high or low and needs fixing. For size I use MAD in units, or a percentage. Plain MAPE breaks on items with zero or tiny demand, so across many items I prefer weighted MAPE: total absolute error divided by total actual demand, which lets the big items count most. I measure at the level where the decision is made, item by location by week for replenishment, family by month for capacity, because error is usually higher at the finer level. And I look at the trend of the error, not one week.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Naive forecast</b>: next period equals the last one; the benchmark. <b>Moving average</b>: the average of the last N periods. <b>Exponential smoothing</b>: a forecast that weights recent periods more, set by α between 0 and 1. <b>Bias</b>: the average error with its sign; a lasting tendency to forecast too high or too low. <b>MAD</b>: mean absolute deviation, the average size of the errors. <b>MAPE</b>: mean absolute percentage error. <b>Weighted MAPE</b>: total absolute error ÷ total actual. <b>Tracking signal</b>: sum of errors ÷ MAD; flags bias. <b>Intermittent or lumpy demand</b>: many periods with no demand and irregular sizes when it comes.</p>\n\n        <h3>Follow-up chain: forecast accuracy <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> How do you measure forecast accuracy? <strong>You say:</strong> Two things: direction, with the bias and the tracking signal, and size, with MAD or weighted MAPE. I measure at the level where the decision is made.</li>\n          <li><strong>Then:</strong> Your MAPE is 40%. Is that bad? <strong>You say:</strong> It depends on the items and the level. Slow movers have a high MAPE even with a good method, so I would look at weighted MAPE, and compare it with a naive forecast for the same items. If the naive forecast does as well, the method adds nothing.</li>\n          <li><strong>Then:</strong> The tracking signal reaches 5. What do you do? <strong>You say:</strong> The forecast is biased; with error as actual minus forecast, a positive signal means it runs low. I would look for the cause, such as a new customer, a promotion or a trend the method follows too slowly, and fix the model or its input. I would also warn the planners whose safety stock rests on that forecast, instead of only adding stock.</li>\n        </ol>\n\n        <h3>Regression for demand <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Linear regression fits a straight line between demand y and a driver x: y = b0 + b1 × x. The slope b1 is the average change in demand for one more unit of the driver; b0 is the predicted demand when the driver is 0. Drivers in supply chain work: number of active stores or customers, price, promotions, a leading indicator such as quotes issued. In Excel, FORECAST.LINEAR or a chart trendline gives the line. Say what regression cannot do: it shows association, not cause, and it is only as good as your forecast of the driver.</p>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Explain linear regression.</b></p>\n          <p>Linear regression draws the straight line that best fits the relationship between something I want to forecast, such as weekly orders, and a driver, such as the number of active customers. The line is demand equals an intercept plus a slope times the driver. The slope tells me how much demand rises, on average, for each extra customer. To forecast, I plug in the planned number of customers. Before I trust it I look at how well the line fits and at the errors over time, and I remember two limits: a good fit shows that the two move together, not that one causes the other, and the forecast is only as good as my estimate of the driver. In an interview case I would also say what I would add, such as price or a season flag.</p>\n        </div>\n\n        <h3>The S&amp;OP cycle <span class=\"tier tier-more\">More important</span></h3>\n        <p>Sales and operations planning joins one demand plan, one supply plan and the financial plan, at the level of product families, so leaders can decide on a single plan. It repeats on a fixed cycle, usually monthly, and each cycle is compared with the last.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>1. Data</td><td>Last period's actuals, forecast error, inventory and open orders</td></tr>\n          <tr><td>2. Demand review</td><td>Sales, marketing and sometimes customers agree a consensus demand forecast from the baseline forecast, sales and marketing plans and new products</td></tr>\n          <tr><td>3. Supply review</td><td>Checks whether the business can meet that demand: production, inventory, rough-cut capacity and supplier capacity. Out comes a supply plan and its gaps</td></tr>\n          <tr><td>4. Financial review</td><td>Often called the pre-S&amp;OP meeting. Reconciles the demand and supply plans with the financial targets and prepares options for the gaps</td></tr>\n          <tr><td>5. Executive meeting</td><td>Senior managers decide on the options and approve one set of demand and supply plans, which become the operating plans</td></tr>\n        </table></div>\n        <div class=\"callout tip\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through the S&amp;OP process.</b></p>\n          <p>S&amp;OP is how a company agrees one plan for demand, supply and money, usually every month, at the level of product families. It starts with the data: last month's actuals, the forecast error and the inventory. In the demand review, sales and marketing agree a consensus forecast, adding promotions and new products to the statistical baseline. In the supply review, operations and purchasing check whether we can meet it, against production capacity, inventory and supplier capacity, and list the gaps. The financial review, often called the pre-meeting, puts money on the plans and prepares options for each gap, such as overtime, a build-ahead or telling a customer early. In the executive meeting, leaders choose among the options and approve one plan. My part as a planner would be the numbers behind each step and the options with their cost.</p>\n        </div>\n        <h3>Follow-up chain: S&amp;OP background <span class=\"tier tier-more\">More important</span></h3>\n        <ol>\n          <li><strong>They ask:</strong> What is your S&amp;OP background? <strong>You say:</strong> Name the step you took part in and what you brought to it, for example the supply review, where you showed the gaps for your parts and the options. If you have not been in one, say so, and describe the cycle and where your work fed into it.</li>\n          <li><strong>Then:</strong> Which planning systems did you use? <strong>You say:</strong> Name the system and the work you did in it: the reports you ran, the plans you changed, the exceptions you worked. <a href=\"guide.html?role=dc-capacity#dcc-interview\">The interview</a> has a block on talking about the systems you used.</li>\n          <li><strong>Then:</strong> What makes S&amp;OP fail? <strong>You say:</strong> Two plans instead of one, such as sales keeping its own number; meetings that review data but decide nothing; and a demand plan with a bias nobody measures. I would track forecast bias and whether the decisions from each meeting were carried out.</li>\n        </ol>\n        <p class=\"small\"><b>Key terms:</b> <b>S&amp;OP</b>: sales and operations planning, the repeating cycle that agrees one plan for demand, supply and finance. <b>Consensus forecast</b>: the demand plan agreed by sales, marketing and planning. <b>Rough-cut capacity</b>: a quick check of the plan against the main resources. <b>Product family</b>: a group of items planned together. <b>Planning horizon</b>: how far ahead the plan looks.</p>\n        <p class=\"small muted\">Sources: <a href=\"https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc421.htm\" target=\"_blank\" rel=\"noopener\">NIST, single moving average</a>, <a href=\"https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc431.htm\" target=\"_blank\" rel=\"noopener\">NIST, single exponential smoothing</a>, <a href=\"https://otexts.com/fpp3/toolbox.html#sec-simple-methods\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, simple methods as benchmarks</a>, <a href=\"https://otexts.com/fpp3/toolbox.html#sec-accuracy\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, accuracy and MAPE</a>, <a href=\"https://otexts.com/fpp3/practical.html#sec-counts\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, Croston's method</a>, <a href=\"https://otexts.com/fpp3/regression.html#sec-regression-intro\" target=\"_blank\" rel=\"noopener\">Forecasting: Principles and Practice, the linear model</a>, <a href=\"https://scm.ncsu.edu/scm-articles/article/measuring-forecast-accuracy-approaches-to-forecasting-a-tutorial\" target=\"_blank\" rel=\"noopener\">NC State SCRC, MAD, bias and the tracking signal</a>, <a href=\"https://en.wikipedia.org/wiki/Tracking_signal\" target=\"_blank\" rel=\"noopener\">Tracking signal formula</a>, <a href=\"https://help.sap.com/doc/f34f13519204438c95bf0631a85ac4da/1908/en-US/89eed15489e16374e10000000a44538d.html\" target=\"_blank\" rel=\"noopener\">SAP Help, weighted MAPE</a>, <a href=\"https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf\" target=\"_blank\" rel=\"noopener\">MIT CTL.SC1x key concepts, aggregated forecasts and Holt's method</a>, <a href=\"https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506365.htm\" target=\"_blank\" rel=\"noopener\">Oracle Demantra S&amp;OP guide, the review steps</a>, <a href=\"https://www.mty.ascm.org/s/CPIM-8-ECM.pdf\" target=\"_blank\" rel=\"noopener\">ASCM CPIM 8.0 exam content manual, forecasting and S&amp;OP</a>, <a href=\"https://learning.sap.com/courses/exploring-planning-processes-in-sap-ibp/sap-best-practices-and-model-entities-for-sap-ibp_cc2c7d2f-139d-4e74-a0c4-e88f06ad63ff\" target=\"_blank\" rel=\"noopener\">SAP Learning, monthly S&amp;OP reviews</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Last forecast 130, actual 150, α = 0.3. What is the next forecast?</summary><p class=\"ans\">0.3 × 150 + 0.7 × 130 = 45 + 91 = 136.</p></details>\n        <details><summary>Errors over four weeks: 5, 8, −3, 6. What are the bias and the MAD?</summary><p class=\"ans\">Bias 16 ÷ 4 = 4 units too low. MAD 22 ÷ 4 = 5.5.</p></details>\n        <details><summary>Why use weighted MAPE across many items?</summary><p class=\"ans\">Plain MAPE breaks on zero or tiny actuals and lets small items dominate. Weighted MAPE, total absolute error ÷ total actual, lets big items count most.</p></details>\n        <details><summary>What comes out of the executive S&amp;OP meeting?</summary><p class=\"ans\">Decisions on the options for each gap, and one approved set of demand and supply plans.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?subjects=demand&amp;count=all&amp;start=1\">Quiz me on demand forecasting <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n"
  }
]);
