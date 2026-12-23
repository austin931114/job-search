// Quiz questions, primary topic Scope, schedule and critical path. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "plan-01",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "It is week 1 of a colocation cage build. The sponsor gave a verbal go-ahead. The network, facilities and finance leads disagree on what the project includes and on who decides when they disagree. Nothing is written down yet. What should you produce first?",
    "o": [
      "A detailed schedule with a baseline, so each team can see its dates",
      "A RACI chart for every task, so each lead knows their role",
      "A sponsor-approved project charter with objectives, scope and decision rights",
      "A full work breakdown structure down to work packages for all three teams"
    ],
    "a": [
      2
    ],
    "e": "A charter formally authorizes the project and sets its foundation: goals, scope, governance roles and who makes escalated decisions. The sponsor approves it. The WBS, the schedule and the RACI all build on that agreed scope.",
    "w": [
      "A schedule baseline needs agreed scope and activities first. Dates built on a disputed scope will have to be rebuilt.",
      "A RACI assigns roles to agreed tasks. It does not authorize the project or settle what is in scope.",
      "",
      "A WBS breaks down scope that is already agreed. Decomposing a disputed scope locks the disagreement into the plan."
    ],
    "s": "https://watech.wa.gov/node/2925",
    "from": [
      "pm-prep:plan-01"
    ]
  },
  {
    "id": "plan-02",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "You review a draft WBS for a new data hall. Level 2 reads: Facilities team, Network team, Procurement team, Finance team. What is the main problem?",
    "o": [
      "It is organized by department instead of by deliverable, such as power, network and racks",
      "It has too few levels; a WBS must reach exactly seven levels before anyone can use it",
      "It should list the activities in time order so that it can also serve as the schedule",
      "It should leave out the work done by vendors, because a WBS covers only in-house work"
    ],
    "a": [
      0
    ],
    "e": "A WBS is a product-oriented family tree of the deliverables needed to meet the project objective. It is not an organizational structure. Elements built around deliverables can be verified as complete and carry their own cost and schedule.",
    "w": [
      "",
      "A branch only needs to go as deep as management needs. NASA mentions seven levels as the most its finance system can capture, not as a required depth.",
      "A WBS is a hierarchy of deliverables, not a sequence. Order and logic belong in the schedule network.",
      "The WBS covers the total project work, including work by contractors and other performing entities. Leaving vendor work out hides scope."
    ],
    "s": "https://www.nasa.gov/wp-content/uploads/2023/08/nasa-work-breakdown-structure-handbook.pdf",
    "from": [
      "pm-prep:plan-02"
    ]
  },
  {
    "id": "plan-03",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "A 14-month network refresh has a vendor selection in month 6. The work after month 8 depends on which vendor wins. The sponsor wants a complete schedule now. How should you plan the later work?",
    "o": [
      "Plan months 9 to 14 in daily detail now for the most likely vendor, and revise it later if needed",
      "Leave months 9 to 14 out of the schedule until the vendor has been chosen",
      "Detail near-term work, and keep later work as linked planning packages to break down later",
      "Represent months 9 to 14 as one long lag after the vendor selection milestone"
    ],
    "a": [
      2
    ],
    "e": "This is rolling wave planning. Near-term work is planned in detail. Far-term work stays in planning packages that are still estimated, traceable to the WBS and linked in the network. They become detailed work packages as the work becomes better defined, ideally planned up to a major milestone.",
    "w": [
      "Detailing ill-defined far-term work too early forces constant revision. GAO notes that more detail does not mean more accuracy.",
      "Planning packages must still be in the schedule and linked, so that the whole program and its critical path stay visible.",
      "",
      "A lag carries no work and no resources and cannot be statused. Months of real work hidden in a lag distort float and the critical path."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-03"
    ]
  },
  {
    "id": "plan-04",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Midway through a migration, you find that engineers built a new reporting feature that a stakeholder asked for in a hallway chat. To keep the status green, they also moved the baseline finish dates of their tasks to match their current forecast. What is the main problem?",
    "o": [
      "Nothing, as long as the overall go-live date has not moved yet",
      "Scope and the baseline changed outside change control, hiding the variance against plan",
      "The engineers should have added the feature as a lag on the existing tasks instead",
      "The baseline should be reset every reporting period so that it always matches the forecast"
    ],
    "a": [
      1
    ],
    "e": "Baseline changes should come only from new or reduced scope or from formal replanning, through a documented change control process. Revising the baseline to match performance hides true performance and makes variance reports wrong. Unapproved added work is scope creep.",
    "w": [
      "The added work uses effort and can still push the finish later. Its impact was never assessed or approved.",
      "",
      "A lag carries no work and no resources, so it cannot represent a feature that needs effort. It would also still skip approval.",
      "A baseline that always matches the forecast shows zero variance by design, which is exactly what GAO warns against."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-04"
    ]
  },
  {
    "id": "plan-05",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "In a rack deployment, cable testing runs alongside cable installation, rack by rack. Testing cannot begin until installation has begun, and the final test cannot be completed until the last cable is installed. How should you link \"Install cabling\" (predecessor) to \"Test cabling\" (successor)?",
    "o": [
      "Finish-to-start, so testing begins after all cabling is installed",
      "Start-to-finish, so testing cannot finish until cabling starts",
      "Finish-to-finish, plus a start-to-start link so the start of testing is also driven",
      "Start-to-start only, so both activities can begin together"
    ],
    "a": [
      2
    ],
    "e": "A finish-to-finish link says the successor cannot finish until the predecessor finishes. On its own it leaves the start of testing undriven, which GAO calls dangling logic, so add a start-to-start (or finish-to-start) predecessor as well. Together the two links model the overlap.",
    "w": [
      "Finish-to-start forces all testing to wait for the last cable. It removes the overlap the team planned and makes the schedule longer than needed.",
      "Start-to-finish reverses the normal flow of logic. GAO calls it counterintuitive and its use is widely discouraged.",
      "",
      "Start-to-start alone would let testing finish before cabling finishes, which breaks the rule that the last test needs the last cable."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-05"
    ]
  },
  {
    "id": "plan-06",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Switches arrive 6 weeks after the purchase order is issued. The scheduler links \"Issue purchase order\" to \"Install switches\" with a 30-working-day lag. What is the better way to model the wait?",
    "o": [
      "Keep the lag, and add a note to the task so readers know it is a vendor wait",
      "Add a vendor fabrication and delivery activity that can be statused and tracked",
      "Remove the link and put a start-no-earlier-than date constraint on \"Install switches\"",
      "Shorten the lag to 20 working days to put some pressure on the vendor"
    ],
    "a": [
      1
    ],
    "e": "Lags carry no effort, cannot be updated with progress and should not represent procurement or other work done by parties outside the schedule. Modeling the vendor production and delivery as an activity lets you track its progress and apply risk to it.",
    "w": [
      "A note does not change the logic. The lag still cannot be statused, so a late shipment stays invisible in the forecast.",
      "",
      "A date constraint stops the task from responding to network logic and can distort float. GAO notes that constrained milestones for supplier deliveries may understate procurement risk.",
      "An unrealistic duration only makes the forecast wrong. The vendor lead time does not change because the schedule says so."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-06"
    ]
  },
  {
    "id": "plan-07",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Use the network in the exhibit. What is the critical path, and what is the project duration?",
    "x": "Act  Name              Days  Predecessors\nA    Site survey         3   none\nB    Power design        4   A\nC    Cage build          5   A\nD    Cooling design      2   B\nE    Power install       6   B\nF    Rack install        3   C, D\nG    Commissioning       2   E, F\nAll links are finish-to-start. No lags.",
    "o": [
      "A-B-D-F-G, 14 days",
      "A-C-F-G, 13 days",
      "A-B-E-G, 15 days",
      "A-B-D-F-G, 15 days"
    ],
    "a": [
      2
    ],
    "e": "The critical path is the longest path through the network. A-B-E-G = 3 + 4 + 6 + 2 = 15 days. A-B-D-F-G = 3 + 4 + 2 + 3 + 2 = 14 days. A-C-F-G = 3 + 5 + 3 + 2 = 13 days. The forward pass gives E an early finish of day 13 and F day 12, so G starts at day 13 and ends at day 15.",
    "w": [
      "This path has the most activities, but it sums to 14 days. The critical path is the longest in duration, not in task count.",
      "This path sums to only 13 days, so it has 2 days of total float.",
      "",
      "The duration is right, but this path sums to 14 days. It has 1 day of total float, so it is not critical."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-07"
    ]
  },
  {
    "id": "plan-08",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Same network. The cage build (C) will take 4 days longer than planned because of a permit issue. Nothing else changes. On which day does the project now finish?",
    "x": "Act  Name              Days  Predecessors\nA    Site survey         3   none\nB    Power design        4   A\nC    Cage build          5   A\nD    Cooling design      2   B\nE    Power install       6   B\nF    Rack install        3   C, D\nG    Commissioning       2   E, F\nAll links are finish-to-start. No lags. Planned finish: day 15.",
    "o": [
      "Day 15, because C is not on the critical path",
      "Day 19, because a 4-day delay always moves the finish by 4 days",
      "Day 16, because C has 3 days of total float",
      "Day 17, because C has 2 days of total float"
    ],
    "a": [
      3
    ],
    "e": "Backward pass: F has a late start of day 10, so C has a late finish of day 10 and a late start of day 5. Its early start is day 3, so total float is 5 - 3 = 2 days. The first 2 days of delay are absorbed and the other 2 move the finish to day 17. With C at 9 days, A-C-F-G = 3 + 9 + 3 + 2 = 17 days becomes the critical path.",
    "w": [
      "C is not critical, but its float is only 2 days. A 4-day delay uses all of it plus 2 more days.",
      "Only activities with zero total float pass a delay through day for day. C has 2 days of float.",
      "C has 2 days of float, not 3: late start day 5 minus early start day 3.",
      ""
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-08"
    ]
  },
  {
    "id": "plan-09",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Same network, planned finish day 15. The sponsor needs the project done by day 13. Each option adds a second crew to one activity and cuts it by 2 days. Which one alone gets the project to day 13?",
    "x": "Act  Name              Days  Predecessors\nA    Site survey         3   none\nB    Power design        4   A\nC    Cage build          5   A\nD    Cooling design      2   B\nE    Power install       6   B\nF    Rack install        3   C, D\nG    Commissioning       2   E, F\nAll links are finish-to-start. No lags.",
    "o": [
      "Cut C (cage build) from 5 to 3 days",
      "Cut E (power install) from 6 to 4 days",
      "Cut F (rack install) from 3 to 1 day",
      "Cut B (power design) from 4 to 2 days"
    ],
    "a": [
      3
    ],
    "e": "Adding resources to finish an activity faster is crashing. It shortens the project only if it shortens every path that would otherwise be longest. B is on both A-B-E-G and A-B-D-F-G: they drop to 13 and 12 days, and A-C-F-G stays at 13, so the project ends at day 13. Crashing adds cost, so compare the price of each option too.",
    "w": [
      "C has 2 days of total float and is not critical. A-B-E-G stays at 15 days.",
      "E is critical, but cutting it by 2 makes A-B-D-F-G (14 days) the longest path, so you gain only 1 day.",
      "F has 1 day of float and is not critical. A-B-E-G stays at 15 days.",
      ""
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-09"
    ]
  },
  {
    "id": "plan-10",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "Same network. One specialist crew must do both the cage build (C) and the cooling design (D) and cannot work on both at once. In the early-start schedule, C runs from day 3 to day 8 and D from day 7 to day 9. Which leveling choice keeps the finish at day 15?",
    "x": "Act  Name              Days  Predecessors   ES  EF  Total float\nA    Site survey         3   none            0   3   0\nB    Power design        4   A               3   7   0\nC    Cage build          5   A               3   8   2\nD    Cooling design      2   B               7   9   1\nE    Power install       6   B               7  13   0\nF    Rack install        3   C, D            9  12   1\nG    Commissioning       2   E, F           13  15   0",
    "o": [
      "Start D when C finishes, at day 8; D ends at day 10 and the finish stays at day 15",
      "Start C when D finishes, at day 9; C ends at day 14 and the finish stays at day 15",
      "Accept day 16, because resource leveling always extends the project",
      "Delete the link from C to F so the crew can work on both at once"
    ],
    "a": [
      0
    ],
    "e": "Resource leveling moves activities to match resource availability. Moving D by 1 day uses its 1 day of total float: F then runs from day 10 to 13 and G from 13 to 15. Moving C instead is a 6-day shift against 2 days of float, which pushes F to end at day 17 and G at day 19.",
    "w": [
      "",
      "C has only 2 days of float. Starting it at day 9 is a 6-day shift: F ends at day 17 and G at day 19.",
      "Leveling extends the finish only when a moved activity runs out of float. D has enough float here.",
      "Deleting a real dependency hides the conflict instead of solving it. The crew still cannot be in two places at once."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-prep:plan-10"
    ]
  },
  {
    "id": "plan-11",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "A team estimates a firmware rollout across 400 switches at 4 days if nothing goes wrong, 6 days most likely, and 14 days if the vendor patch fails again. Using the PERT weighted estimate, what expected duration do you plan with?",
    "o": [
      "6 days",
      "7 days",
      "8 days",
      "9 days"
    ],
    "a": [
      1
    ],
    "e": "PERT weights the most likely value four times: `(O + 4M + P) / 6` = (4 + 24 + 14) / 6 = 42 / 6 = 7 days. The long pessimistic tail pulls the expected value above the most likely value.",
    "w": [
      "6 days is the most likely value alone. It ignores the risk that the patch fails.",
      "",
      "8 days is the simple average (4 + 6 + 14) / 3, which gives the extreme values the same weight as the most likely one.",
      "9 days is the midpoint of the optimistic and pessimistic values, (4 + 14) / 2, which ignores the most likely value."
    ],
    "s": "https://ocw.mit.edu/courses/esd-36-system-project-management-fall-2012/e1b8131f4ee9e0a7d98d8616a26bdcbb_MITESD_36F12_Lec09.pdf",
    "from": [
      "pm-prep:plan-11"
    ]
  },
  {
    "id": "plan-12",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "A cutover RACI lists both the network lead and the facilities lead as \"A\" for the go/no-go decision. On cutover night they disagree, and the decision stalls for two hours. Which change to the RACI fixes the cause?",
    "o": [
      "Make both leads \"R\" and leave the decision to the whole team",
      "Remove the go/no-go row, because decisions do not belong in a RACI",
      "Add more people as \"I\" so that everyone sees the decision sooner",
      "Name exactly one person as \"A\" for the decision and make the other lead \"C\""
    ],
    "a": [
      3
    ],
    "e": "Each row should have exactly one Accountable person, who owns the end result. That keeps decision authority clear. The other lead can be Consulted, meaning their opinion is sought before the decision.",
    "w": [
      "Making both \"R\" still leaves nobody owning the result, so the deadlock remains.",
      "A RACI can cover decisions as well as tasks and deliverables. The problem is two owners, not the row.",
      "Informed people only receive updates. Adding more of them does not make a decision.",
      ""
    ],
    "s": "https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions",
    "from": [
      "pm-prep:plan-12"
    ]
  },
  {
    "id": "plan-13",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "In the March update, the activity \"Pull cable, Hall 2\" has an actual start, but its finish-to-start predecessor \"Install cable tray\" is only 60% done. The scheduler wants the rest of the cable work to wait until the tray is finished. Which P6 scheduling setting does that?",
    "o": [
      "Retained logic",
      "Progress override",
      "Actual dates",
      "A start-no-earlier-than constraint on the cable activity"
    ],
    "a": [
      0
    ],
    "e": "Retained logic keeps the network logic for out-of-sequence work: the remaining duration of the started activity is not scheduled until its predecessors finish. Progress override ignores the open logic and lets the remaining work go on. Whichever one the project uses, record it, so every update is computed the same way.",
    "w": [
      "",
      "Progress override does the opposite: it ignores the unfinished predecessor and lets the rest of the cable work go on.",
      "The actual dates setting schedules with the actual dates entered. It does not hold the remaining work for the predecessor.",
      "A date typed onto the activity hides the logic problem and fixes a date by hand. The logic should drive the date."
    ],
    "s": "https://docs.oracle.com/cd/F51303_01/client_help/en_US/general_tab_-_schedule_options_dialog_box.htm",
    "from": [
      "pm-controls-2026-12-23:plan-13"
    ]
  },
  {
    "id": "plan-14",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "q": "A contractor's schedule passes most checks, but 30% of its unfinished activities show more than 44 working days of total float. What should you look for first?",
    "o": [
      "A project far ahead of plan, so the float is real and nothing needs fixing",
      "Missing successor links",
      "Too many finish-to-start links between the activities in the network",
      "A data date that was set two weeks into the future by mistake"
    ],
    "a": [
      1
    ],
    "e": "High float, over 44 working days in the DCMA checks, usually means an activity has no real successor, so a slip on it would not push anything. Look for open ends and missing links first. A failed check is a reason to look, not proof that the schedule is wrong.",
    "w": [
      "Float that large on a third of the work is far more often a logic gap than a real cushion. Check the links before you trust it.",
      "",
      "Finish-to-start is the preferred link type. The DCMA checks want at least 90% of links to be finish to start.",
      "A wrong data date shows up as invalid dates, such as actual dates after the data date. It is not the usual cause of high float."
    ],
    "s": "https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html",
    "from": [
      "pm-controls-2026-12-23:plan-14"
    ]
  },
  {
    "id": "plan-15",
    "t": "planning",
    "topics": [
      "planning",
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "The switchgear supplier says delivery will be 6 weeks late. The project manager asks how much the finish will move. What do you do first?",
    "o": [
      "Push the switchgear activity out 6 weeks in the live schedule and send the new finish",
      "Model it as a fragnet in a copy of the latest update and compare the finish",
      "Add 6 weeks to the forecast finish, because any delay moves the finish by the same amount",
      "Wait for the next monthly update and report the impact then"
    ],
    "a": [
      1
    ],
    "e": "A time impact analysis adds the modeled delay, a fragnet, to a copy of the latest updated schedule, then compares the finish date and the critical path before and after. The live schedule keeps only facts. The finish may move by less than 6 weeks if the switchgear path has float.",
    "w": [
      "Changing the live schedule mixes a forecast into the status, and nobody can tell which dates are facts.",
      "",
      "The finish moves by the full 6 weeks only if the switchgear is on the critical path with no float. The analysis tells you.",
      "Waiting loses weeks you could use for recovery, and may miss the contract's notice period."
    ],
    "s": "https://www.mpug.com/articles/time-impact-analysis-extra-work-effect-finish-date/",
    "from": [
      "pm-controls-2026-12-23:plan-15"
    ]
  },
  {
    "id": "plan-16",
    "t": "planning",
    "topics": [
      "planning",
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "In a copy of the schedule, you model the switchgear arriving 6 weeks late. The project finish moves 4 weeks. What is the most likely reason?",
    "o": [
      "The switchgear path had about 2 weeks of total float",
      "The copy was scheduled with the wrong calendar for every activity",
      "A delay always moves the finish by its full length, so the copy must be wrong",
      "The fragnet should have been removed before scheduling the copy"
    ],
    "a": [
      0
    ],
    "e": "Total float is how long an activity can slip before the project finish moves. A 6-week delay on a path with about 2 weeks of float moves the finish about 4 weeks. Read the new critical path: the delayed chain may now drive the finish.",
    "w": [
      "",
      "A wrong calendar would distort many dates, not explain a clean 2-week gap. Float is the simpler cause.",
      "Only a delay on an activity with no float moves the finish by its full length.",
      "The fragnet is the delay. Without it, the copy would show no impact at all."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-controls-2026-12-23:plan-16"
    ]
  },
  {
    "id": "plan-17",
    "t": "planning",
    "topics": [
      "planning",
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "On a data center build, which commissioning level runs the whole facility together and simulates failures such as a utility outage?",
    "o": [
      "Level 1, the factory witness test",
      "Level 3, startup and pre-functional checks",
      "Level 5, the integrated systems test",
      "Level 4, the functional performance test of each system"
    ],
    "a": [
      2
    ],
    "e": "Level 5, the integrated systems test (IST), runs all the systems together and simulates failures. Level 4 tests each system on its own. Level names vary by client and are not Uptime Tiers, so read the job's commissioning plan.",
    "w": [
      "Level 1 happens at the factory, before the equipment ships, and tests one piece of equipment.",
      "Level 3 starts up each system and runs pre-functional checks. It does not test the site as a whole.",
      "",
      "Level 4 tests each system on its own against its design. Level 5 tests them together."
    ],
    "s": "https://peterjwicks.substack.com/p/data-center-commissioning",
    "from": [
      "pm-controls-2026-12-23:plan-17"
    ]
  },
  {
    "id": "plan-18",
    "t": "planning",
    "topics": [
      "planning",
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "q": "The switchgear for Hall 1 was set in place on Friday, and the schedule shows its Level 4 functional test starting on Monday. What is the main gap in this plan?",
    "o": [
      "Nothing, because equipment that is installed and energized is ready to test",
      "The functional test should come before the equipment is set in place",
      "Startup checks, test gear and test staff are not scheduled",
      "The Level 4 test can be skipped because the factory witness test passed"
    ],
    "a": [
      2
    ],
    "e": "Installed does not mean ready to test. Installation checks, energization, startup and pre-functional checks, test equipment such as load banks, and the people who run and witness the test are all work. Each needs its place in the schedule before Level 4 can start.",
    "w": [
      "Nothing in the plan energizes or starts up the switchgear, and the test needs equipment and people too.",
      "A functional test checks the installed system, so it comes after setting and startup, not before.",
      "",
      "The factory test covers the equipment before it ships. Site tests are still needed after installation."
    ],
    "s": "https://peterjwicks.substack.com/p/data-center-commissioning",
    "from": [
      "pm-controls-2026-12-23:plan-18"
    ]
  },
  {
    "id": "plan-19",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A supplier failure has put the program 6 weeks behind. The scope has not changed, and the sponsor wants to keep measuring against the original plan. What do you do with the baseline?",
    "o": [
      "Re-baseline to the new dates, so the variance goes away",
      "Keep the baseline and report a new forecast finish against it",
      "Delete the baseline and track only the current schedule",
      "Change the baseline durations of the late activities to match the actual durations reported"
    ],
    "a": [
      1
    ],
    "e": "A slip with no change of scope is a forecast change, not a baseline change. Keep the baseline, show the new forecast finish and the variance, and explain the recovery plan. GAO calls re-baselining rare: it removes the history of variances, so it is kept for approved changes that make the baseline meaningless.",
    "w": [
      "Re-baselining here hides a real slip. GAO says it removes the history of variances, and it needs an approved change.",
      "",
      "Without a baseline there is nothing to measure the slip against, which is what the sponsor asked for.",
      "Editing the baseline to match actuals hides the variance. A baseline changes only through formal change control."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-19"
    ]
  },
  {
    "id": "plan-20",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "You collect progress from the field for this month's schedule update. Which question gives you the most reliable picture of the work left on a long activity?",
    "o": [
      "What percent complete is the activity, in your judgment?",
      "When did it start, and how many working days are left?",
      "Is the activity on track, yes or no?",
      "How much of the activity's budget has been spent so far, according to the latest cost report?"
    ],
    "a": [
      1
    ],
    "e": "GAO's schedule guide warns that percent complete is subjective and worse on long activities. Ask for the actual start and the remaining duration, so the schedule calculates the forecast from facts.",
    "w": [
      "Percent complete is a subjective guess, and the longer the activity, the vaguer it is.",
      "",
      "A yes or no hides how much work is left and when it will finish.",
      "Money spent is not work done. An activity can spend its budget and still be half finished."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-20"
    ]
  },
  {
    "id": "plan-21",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "In the first two monthly updates, total float on a near-critical path drops from 20 days to 4, but the project finish date has not moved. What does this most likely mean?",
    "o": [
      "Nothing yet, because the finish date has not moved",
      "More serious delays and overruns may follow",
      "The logic is too tight and lags should be added to restore the float",
      "The baseline is wrong and should be reset to give the path its float back"
    ],
    "a": [
      1
    ],
    "e": "GAO's schedule guide says a quick drawdown of total float early in a program may indicate that more serious delays and cost overruns will occur. Report the trend each update and find why the path is losing time.",
    "w": [
      "Float is the warning before the finish moves. Waiting for the finish to move loses the time to act.",
      "",
      "Lags added to create float hide the problem; they do not fix it.",
      "Resetting the baseline hides the trend instead of explaining it."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-21"
    ]
  },
  {
    "id": "plan-22",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "Last week's work plan had 20 assignments, and the trades finished 15 of them as planned. What is the percent plan complete (PPC), and what is it for?",
    "o": [
      "75 percent; it shows how much of the project is finished",
      "75 percent; it shows how reliable the weekly plan is",
      "25 percent; it counts the assignments that were missed",
      "75 percent; it is the share of the budget earned this week, and it can replace earned value"
    ],
    "a": [
      1
    ],
    "e": "PPC is the assignments completed as planned divided by the assignments planned: 15 / 20 = 75 percent. The Lean Construction Institute uses it to measure how reliable the weekly plan is, and the reasons for each miss show what to fix. It says nothing about overall progress or cost.",
    "w": [
      "PPC covers one week's promises, not the progress of the whole project.",
      "",
      "25 percent is the share missed. PPC is the share completed as planned.",
      "PPC counts assignments kept, not money. It does not measure cost or earned value."
    ],
    "s": "https://leanconstruction.org/wp-content/uploads/2023/10/2023_LCI_LeanConstructionPlannerStandard-Work.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-22"
    ]
  },
  {
    "id": "plan-23",
    "t": "planning",
    "topics": [
      "planning",
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "In P6's earned value settings, the estimate to complete uses the formula ETC = PF x (BAC - EV) with PF = 1 / CPI. BAC is $500,000, EV is $180,000 and AC is $225,000. What is the estimate at completion?",
    "o": [
      "$545,000",
      "$625,000",
      "$500,000",
      "$400,000"
    ],
    "a": [
      1
    ],
    "e": "CPI = 180,000 / 225,000 = 0.80. ETC = (500,000 - 180,000) / 0.80 = 400,000. EAC = AC + ETC = 225,000 + 400,000 = 625,000, the same as BAC / CPI.",
    "w": [
      "That is AC + (BAC - EV), which uses PF = 1: the rest at budget rates.",
      "",
      "That assumes the budget holds, but the work so far costs more than planned.",
      "That is the ETC alone, without the $225,000 already spent."
    ],
    "s": "https://docs.oracle.com/cd/F37128_01/client_help/en_US/earned_value_tab_-_admin_preferences_dialog_box.htm",
    "from": [
      "pm-applied-2026-12-23:plan-23"
    ]
  },
  {
    "id": "plan-24",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A team gives you a 3-week estimate for work your company has never done. How do you check it before you put it in the plan?",
    "o": [
      "Accept it, because the team doing the work knows best",
      "Cross-check it with another method, such as an analogy or an independent estimate",
      "Add 50 percent to it",
      "Ask the team to cut it to 2 weeks, because estimates are usually padded and a tight date creates urgency"
    ],
    "a": [
      1
    ],
    "e": "GAO's cost guide calls an estimate credible when it is cross-checked with other methods, its assumptions are tested for sensitivity and an independent estimate compares well. Ask how it was built, check it another way, and record it as a range with its assumptions.",
    "w": [
      "The team's view is the starting point, but an unchecked number with no basis is not yet credible.",
      "",
      "A flat markup has no basis and hides which part is uncertain.",
      "Cutting an estimate by decree makes it less accurate, not more."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-24"
    ]
  },
  {
    "id": "plan-25",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "The owner's late design approval and the contractor's late steel delivery both delayed the critical path in the same weeks. Under the SCL Delay and Disruption Protocol, what does the contractor get?",
    "o": [
      "Nothing, because its own delay cancels out the owner's",
      "An extension of time, and extra cost only where it can separate the costs",
      "Full time and full cost, because the owner's delay came first",
      "Only cost, since time extensions need a single cause and cannot be shared between the parties under any contract"
    ],
    "a": [
      1
    ],
    "e": "The SCL Protocol calls this concurrent delay: two delays at the same time, one each party's risk, both on the critical path. The contractor's delay should not reduce the extension of time due, but it recovers extra cost only if it can separate the costs the owner's delay caused. The contract decides, and the Protocol is UK guidance.",
    "w": [
      "Under the Protocol the contractor's concurrent delay does not reduce the extension of time due.",
      "",
      "With both delays on the critical path in the same weeks, cost still needs the costs of each delay separated.",
      "It is the other way round: time is usually given, and cost needs separated costs."
    ],
    "s": "https://www.scl.org.uk/sites/default/files/documents/SCL_Delay_Protocol_2nd_Edition_Final.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-25"
    ]
  },
  {
    "id": "plan-26",
    "t": "planning",
    "topics": [
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A delay happened 10 months ago, and the project has reliable monthly updates. Which delay analysis fits best now?",
    "o": [
      "An impacted as-planned analysis on the baseline",
      "A windows analysis across the monthly updates",
      "A time impact analysis on today's update, as if the event had just happened",
      "A collapsed as-built analysis, because it is the one method that never needs a detailed as-built schedule"
    ],
    "a": [
      1
    ],
    "e": "With reliable updates, a time slice windows analysis measures the critical delay in each window from what really happened. The SCL Protocol says that long after the event, a forward-looking analysis may no longer be appropriate.",
    "w": [
      "It ignores actual progress, so it is weak long after the event.",
      "",
      "A forward-looking analysis long after the event ignores what actually happened.",
      "A collapsed as-built needs a detailed, logic-linked as-built schedule."
    ],
    "s": "https://www.scl.org.uk/sites/default/files/documents/SCL_Delay_Protocol_2nd_Edition_Final.pdf",
    "from": [
      "pm-applied-2026-12-23:plan-26"
    ]
  },
  {
    "id": "plan-27",
    "t": "planning",
    "topics": [
      "planning",
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A clash run on the BIM model shows a busway and a chilled water pipe in the same space over a data hall aisle. Install starts in three weeks. What should happen?",
    "o": [
      "Leave it to the two foremen to sort out in the field during install",
      "Track it as an issue with an assignee and a due date, settled in coordination before install",
      "Let the trade that installs first take the space",
      "Send it straight to the owner as a change order, because any clash in the model is a design error that the owner pays for"
    ],
    "a": [
      1
    ],
    "e": "Clashes are settled in coordination before install, each tracked with an assignee, due date, location and trade. Procore, for example, creates coordination issues from Navisworks clashes. A fix that changes the design goes to the designer as an RFI.",
    "w": [
      "Fixing it in the field costs rework and days, and the fix may break clearances.",
      "",
      "First come first served leaves the second trade with no path and a rework bill.",
      "Not every clash is a design error or a change; most are settled in coordination first."
    ],
    "s": "https://support.procore.com/products/online/user-guide/project-level/create_coordination_issues",
    "from": [
      "pm-applied-2026-12-23:plan-27"
    ]
  }
]);
