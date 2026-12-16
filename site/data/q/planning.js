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
  }
]);
