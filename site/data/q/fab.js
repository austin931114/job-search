// Quiz questions, primary topic Semiconductor fab basics. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "fab-01",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "q": "An engineer explains how one patterned layer is built on a wafer. Which order of front-end steps is right?",
    "o": [
      "Etch, deposit a film, coat photoresist, expose in lithography",
      "Deposit a thin film, coat photoresist, expose the pattern in lithography, etch away the unprotected material",
      "Coat photoresist, etch, expose in lithography, deposit a film",
      "Expose in lithography, deposit a film, implant ions, coat photoresist"
    ],
    "a": [
      1
    ],
    "e": "A film is deposited first. Photoresist is coated on top, light projected through a reticle prints the pattern into the resist, and etch then removes material the resist no longer protects. This cycle repeats for dozens of layers, with steps such as ion implantation added where needed.",
    "w": [
      "Etching before any pattern exists has nothing to define what to remove.",
      "",
      "Lithography must come before etch, because the exposed and developed resist is what tells etch where to cut.",
      "Exposure needs photoresist already on the wafer. Coating resist last leaves nothing to pattern."
    ],
    "s": "https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps",
    "from": [
      "pm-prep:fab-01"
    ]
  },
  {
    "id": "fab-02",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "q": "A new product adds more metal wiring layers. Lithography reports that images print sharply on high areas of the wafer but blur on low areas. Which process step addresses the root cause?",
    "o": [
      "Ion implantation, to change the conductivity of the low areas",
      "Chemical mechanical planarization (CMP), to polish the surface flat before the next lithography step",
      "A longer etch, to deepen the low areas further",
      "More metrology sampling, to measure the blur on every wafer"
    ],
    "a": [
      1
    ],
    "e": "High resolution lithography has a small depth of focus, so the surface must be nearly flat for the image to print on high and low areas at once. CMP polishes the deposited film back until step heights are gone, giving a flat surface for the next level. It made many wiring levels possible.",
    "w": [
      "Implant changes electrical properties of silicon. It does not change surface height.",
      "",
      "Deeper low areas make the height difference larger, which makes the focus problem worse.",
      "Metrology measures the problem. It does not remove the step height that causes it."
    ],
    "s": "https://www.cnfusers.cornell.edu/sites/default/files/Equipment-Resources/CMP%20Primer.pdf",
    "from": [
      "pm-prep:fab-02"
    ]
  },
  {
    "id": "fab-03",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "q": "A new etch recipe for your product is qualified on only one tool in a group of four identical etchers. That tool will start a 36-hour preventive maintenance tomorrow. What is the main risk for your product?",
    "o": [
      "None, because three identical tools remain available",
      "Higher scrap, because the other three tools will run the recipe without qualification",
      "It is single-path: with its only qualified tool down, your lots wait with no path",
      "Lower yield on other products, because they lose a tool"
    ],
    "a": [
      2
    ],
    "e": "A single-path operation is a recipe that can run on only one specific tool, often because of qualification. Identical hardware does not help if the other tools are not qualified for the recipe. A long PM on the only qualified tool leaves the operation with no path.",
    "w": [
      "The other three tools are not qualified for this recipe, so they cannot run it.",
      "Running an unqualified recipe is not allowed. The real effect is waiting, not scrap.",
      "",
      "Other products may queue more, but the direct risk named here is your own lots having no qualified tool."
    ],
    "s": "https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time",
    "from": [
      "pm-prep:fab-03"
    ]
  },
  {
    "id": "fab-04",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "q": "At one lithography operation, the theoretical cycle time per lot (load, process and unload, no waiting) is 2 hours. Lots actually spend 20 hours at that operation from arrival to completion. What is the x-factor, and what does it mean?",
    "o": [
      "0.1, which means the tool is 10 times faster than planned",
      "18, which is the number of hours of waiting",
      "10, which means lots spend 10 times the theoretical time, mostly waiting in queue",
      "22, which is the total of waiting and processing"
    ],
    "a": [
      2
    ],
    "e": "X-factor is actual cycle time divided by theoretical cycle time: 20 / 2 = 10. An x-factor of 10 means 18 of every 20 hours are spent waiting. High utilization, variability and few qualified tools all push it up.",
    "w": [
      "This divides theoretical by actual, which is the inverse of the definition.",
      "18 hours is the queue time, not the x-factor. X-factor is a ratio.",
      "",
      "Adding the hours does not give a ratio. Actual time is 20 hours, theoretical is 2."
    ],
    "s": "https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time",
    "from": [
      "pm-prep:fab-04"
    ]
  },
  {
    "id": "fab-05",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "q": "A single-path operation runs at 90% utilization and has a theoretical time of 2 hours per lot. A queueing model gives these x-factors at 90% utilization. If you qualify a second tool and load stays at 90% per tool, about how long will a lot spend at this operation?",
    "x": "Qualified tools   X-factor at 90% utilization\n1                 10.00\n2                  5.29\n3                  3.75",
    "o": [
      "About 10.6 hours, down from 20 hours",
      "About 7.5 hours, down from 20 hours",
      "About 5.3 hours, down from 10 hours",
      "Still 20 hours, because utilization did not change"
    ],
    "a": [
      0
    ],
    "e": "Cycle time = x-factor x theoretical time. One tool: 10.00 x 2 = 20 hours. Two tools: 5.29 x 2 = 10.58 hours, a cut of 47%. This is why getting key operations to at least dual-path is a common fab goal.",
    "w": [
      "",
      "7.5 hours is the three-tool case, 3.75 x 2.",
      "This forgets to multiply the x-factor by the 2-hour theoretical time.",
      "More qualified tools lower queue time even at the same utilization per tool. That is the point of the table."
    ],
    "s": "https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time",
    "from": [
      "pm-prep:fab-05"
    ]
  },
  {
    "id": "fab-06",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "q": "One week (168 hours) of SEMI E10 state data for a deposition tool is below. Using total uptime = (productive + standby + engineering) / total time, what is the tool's uptime?",
    "x": "State                 Hours\nProductive            110\nStandby                20\nEngineering             8\nScheduled downtime     18\nUnscheduled downtime   12\nTotal                 168",
    "o": [
      "65.5%",
      "77.4%",
      "89.3%",
      "82.1%"
    ],
    "a": [
      3
    ],
    "e": "(110 + 20 + 8) / 168 = 138 / 168 = 82.1%. Engineering time counts as up time in this measure because the tool could do its job. A manufacturing view that leaves engineering out gives (110 + 20) / 168 = 77.4%, so always state which formula a KPI uses.",
    "w": [
      "65.5% is productive time alone, 110 / 168. That is closer to utilization than to uptime.",
      "77.4% leaves engineering out of the numerator, which is the manufacturing measure, not total uptime.",
      "89.3% is (168 - 18) / 168, which counts only scheduled downtime as down. Unscheduled downtime is also down time.",
      ""
    ],
    "s": "https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability",
    "from": [
      "pm-prep:fab-06"
    ]
  },
  {
    "id": "fab-07",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "q": "A wafer has 500 die. At electrical test, 430 die pass the functional test. Of those, 410 also meet the speed specification. Which figure is the parametric die yield?",
    "o": [
      "86%",
      "95.3%",
      "82%",
      "410 die"
    ],
    "a": [
      2
    ],
    "e": "Functional die yield is the share of chips that pass a yes or no functional test: 430 / 500 = 86%. Parametric yield is the share of chips that meet performance specifications such as speed: 410 / 500 = 82%.",
    "w": [
      "86% is functional die yield, 430 / 500. It ignores the speed specification.",
      "95.3% is 410 / 430, a share of the functional die, not of all die on the wafer.",
      "",
      "Yield is a percentage of all die, not a count."
    ],
    "s": "https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/4aff1e21de13870355ef44dbe71f45c6_lecture10.pdf",
    "from": [
      "pm-prep:fab-07"
    ]
  },
  {
    "id": "fab-08",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "pm"
    ],
    "q": "You are the program manager for a new memory product. You need one weekly KPI that shows whether the tool set is ready to run the new recipes at volume without cycle time blowing up. Which is the best choice?",
    "o": [
      "Count of tools installed in the fab",
      "Average utilization across all tools in the fab",
      "Number of process engineers assigned to the product",
      "Share of the product's operations that have at least two qualified tools, with a list of the single-path ones"
    ],
    "a": [
      3
    ],
    "e": "A new recipe is often qualified on one tool first, which creates single-path operations, and single-path operations can roughly double cycle time on a loaded tool. Tracking the share of operations at dual-path or better, and listing the single-path ones, points the team at the qualifications that matter.",
    "w": [
      "Installed tools say nothing about whether they are qualified to run the new recipes.",
      "A fab-wide average hides the specific loaded, single-path operations that drive cycle time for this product.",
      "Headcount is an input, not a measure of whether tools are ready.",
      ""
    ],
    "s": "https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time",
    "from": [
      "pm-prep:fab-08"
    ]
  },
  {
    "id": "fab-09",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A tool group must do 600 hours of processing a week. Each tool is available 168 hours minus 20 hours of planned maintenance and 13 hours of unplanned downtime and setups. You plan for 80% utilization. How many tools do you need?",
    "o": [
      "4 tools",
      "5 tools",
      "6 tools",
      "8 tools"
    ],
    "a": [
      2
    ],
    "e": "Available time per tool: 168 − 20 − 13 = 135 hours. At 80% utilization, each tool gives 135 × 0.8 = 108 hours. 600 ÷ 108 = 5.6, rounded up to 6 tools. Planning below 100% leaves room for the queue time that grows as a tool gets close to fully busy.",
    "w": [
      "4 tools give only 540 available hours, less than the 600 hours of work.",
      "5 tools is the count at 100% utilization (600 ÷ 135 = 4.4, rounded up). They would be about 89% busy, above the 80% plan.",
      "",
      "8 comes from dividing 600 by 80 hours. Each tool is available 135 hours, and 80% of that is 108."
    ],
    "s": "https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time",
    "from": [
      "supply-2026-12-23:fab-09"
    ]
  },
  {
    "id": "fab-10",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Two lots wait at a tool. Lot A is due in 20 hours and still needs about 25 hours to finish. Lot B is due in 30 hours and still needs about 15 hours. Using critical ratio, which lot runs first?",
    "o": [
      "Lot A, because its ratio of 0.8 is below 1",
      "Lot B, because its ratio of 2.0 is higher",
      "Lot B, because it needs less time to finish",
      "Either one, since both lots are due within 30 hours"
    ],
    "a": [
      0
    ],
    "e": "Critical ratio = time left until the due date ÷ time still needed. Lot A: 20 ÷ 25 = 0.8, so it will be late at its current pace. Lot B: 30 ÷ 15 = 2.0, so it has slack. The lowest ratio runs first, so Lot A goes next.",
    "w": [
      "",
      "A higher ratio means more slack. Critical ratio runs the lowest ratio first.",
      "That is a shortest processing time rule, not critical ratio.",
      "Critical ratio separates them: A is at 0.8, behind schedule, and B at 2.0, ahead of it."
    ],
    "s": "https://arxiv.org/pdf/2505.11135",
    "from": [
      "supply-2026-12-23:fab-10"
    ]
  },
  {
    "id": "fab-11",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "On a control chart for film thickness, one point falls beyond the upper 3-sigma control limit, but the part is still inside its specification limits. What should the engineer do?",
    "o": [
      "Nothing, since the part is still inside the specification",
      "Look for a special cause, even though the part is in spec",
      "Widen the control limits so that the point falls inside them",
      "Scrap the part, because it failed the control chart"
    ],
    "a": [
      1
    ],
    "e": "Control limits come from the process and show whether it is stable; specification limits come from the customer. A point beyond 3 sigma signals a possible special cause, so follow the reaction plan and look for what changed. With that rule alone, a stable process gives a false alarm about once in 370 points.",
    "w": [
      "Specification limits say whether the part works. Control limits say whether the process changed, and this point says it may have.",
      "",
      "Control limits come from the process data. Moving them to hide a signal defeats the chart.",
      "The part meets its specification. The chart signals a possible process change, not a bad part."
    ],
    "s": "https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm",
    "from": [
      "supply-2026-12-23:fab-11"
    ]
  },
  {
    "id": "fab-12",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "The tasks for one unit add up to 300 seconds of work, and takt time is 70 seconds. What is the minimum number of stations?",
    "o": [
      "4",
      "5",
      "70",
      "3"
    ],
    "a": [
      1
    ],
    "e": "Minimum stations = total work content ÷ takt, rounded up: 300 ÷ 70 = 4.3, so 5. Precedence can push the real number higher.",
    "w": [
      "4 stations give 280 seconds of capacity per cycle, less than the 300 seconds of work.",
      "",
      "70 is the takt time in seconds, not a number of stations.",
      "3 stations hold only 210 seconds of work at a 70-second takt."
    ],
    "s": "https://faculty.ksu.edu.sa/sites/default/files/line_balancing.pdf",
    "from": [
      "supply-gaps-2026-12-23:fab-12"
    ]
  },
  {
    "id": "fab-13",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A line has 4 stations and a cycle time of 60 seconds. The work content is 210 seconds. What is the balance efficiency?",
    "o": [
      "87.5%",
      "70.0%",
      "114%",
      "28.6%"
    ],
    "a": [
      0
    ],
    "e": "Balance efficiency = work content ÷ (stations × cycle time) = 210 ÷ (4 × 60) = 210 ÷ 240 = 87.5%. The other 30 seconds of each cycle are idle.",
    "w": [
      "",
      "That divides by 5 stations: 210 ÷ 300 = 70%.",
      "That divides the other way, 240 ÷ 210; efficiency cannot pass 100%.",
      "That divides one cycle time by the work content, 60 ÷ 210. Use work ÷ (stations × cycle time)."
    ],
    "s": "https://peer.asee.org/47876.pdf",
    "from": [
      "supply-gaps-2026-12-23:fab-13"
    ]
  },
  {
    "id": "fab-14",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "One task takes 120 seconds and cannot be split. Takt time is 60 seconds. How many workers should that station have?",
    "o": [
      "1",
      "2",
      "3",
      "60"
    ],
    "a": [
      1
    ],
    "e": "Workers at a station = station time ÷ takt, rounded up: 120 ÷ 60 = 2, working in parallel and each taking every second unit. First check whether some of the work can move to a station with slack.",
    "w": [
      "One worker finishes a unit every 120 seconds, half the pace the line needs.",
      "",
      "Three would leave a third of the station idle; two meet takt exactly.",
      "60 is the takt in seconds."
    ],
    "s": "https://www.lean.org/lexicon-terms/operator-balance-chart/",
    "from": [
      "supply-gaps-2026-12-23:fab-14"
    ]
  },
  {
    "id": "fab-15",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A line has 450 minutes a day. Demand rises from 300 to 360 units a day. What is the new takt time?",
    "o": [
      "90 seconds",
      "75 seconds",
      "1.25 seconds",
      "108 seconds"
    ],
    "a": [
      1
    ],
    "e": "Takt = available time ÷ demand = 450 × 60 ÷ 360 = 27,000 ÷ 360 = 75 seconds. Any station with more than 75 seconds of work now fails.",
    "w": [
      "90 seconds is the old takt, at 300 units.",
      "",
      "1.25 is the takt in minutes, not seconds.",
      "That multiplies 90 by 1.2; when demand rises, takt falls."
    ],
    "s": "https://www.lean.org/lexicon-terms/takt-time/",
    "from": [
      "supply-gaps-2026-12-23:fab-15"
    ]
  },
  {
    "id": "fab-16",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Operators walk to a shared cabinet several times an hour to look for tools. Which of the seven wastes is that?",
    "o": [
      "Conveyance",
      "Motion",
      "Overproduction",
      "Inventory"
    ],
    "a": [
      1
    ],
    "e": "Motion is movement by people that adds no value, such as walking, reaching or searching for parts, tools or documents. 5S fixes it by giving each tool a place at the station.",
    "w": [
      "Conveyance is moving parts and products, not people searching.",
      "",
      "Overproduction is making more, or sooner, than the next step needs.",
      "Inventory is holding more stock than the process needs."
    ],
    "s": "https://www.lean.org/lexicon-terms/seven-wastes/",
    "from": [
      "supply-gaps-2026-12-23:fab-16"
    ]
  },
  {
    "id": "fab-17",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Which three elements make up standardized work?",
    "o": [
      "Takt time, the work sequence and the standard inventory",
      "Sort, straighten, shine, standardize and sustain the work area",
      "Define, measure and analyze",
      "Availability, performance and quality"
    ],
    "a": [
      0
    ],
    "e": "Standardized work sets takt time, the exact sequence in which an operator does the tasks within takt, and the standard inventory needed to keep the process running.",
    "w": [
      "",
      "Those are the five steps of 5S, a way to organize the workplace.",
      "Those are the first three phases of DMAIC.",
      "Those are the three factors of OEE."
    ],
    "s": "https://www.lean.org/lexicon-terms/standardized-work/",
    "from": [
      "supply-gaps-2026-12-23:fab-17"
    ]
  },
  {
    "id": "fab-18",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "On a 3-sigma control chart, a point falls outside the limits although nothing in the process changed. What is that?",
    "o": [
      "A type 2 error",
      "A type 1 error, a false alarm",
      "A failure to meet the specification",
      "A special cause"
    ],
    "a": [
      1
    ],
    "e": "A type 1 error is a false alarm: a signal when the process is stable. With the 3-sigma rule alone, it happens about once in 370 points. A type 2 error is the opposite: a real shift that no point reveals.",
    "w": [
      "A type 2 error is a missed shift, no signal when something did change.",
      "",
      "Specification limits come from the customer; control limits come from the process.",
      "A special cause is a real change; here nothing changed."
    ],
    "s": "https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm",
    "from": [
      "supply-gaps-2026-12-23:fab-18"
    ]
  },
  {
    "id": "fab-19",
    "t": "fab",
    "topics": [
      "fab"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A machine runs at 80% availability, 95% performance and 95% quality. OEE is about 72%. Where do you look first to raise it?",
    "o": [
      "Quality: scrap and rework",
      "Performance: slow cycles",
      "Availability: stops and changeovers",
      "All three factors equally, at the same time"
    ],
    "a": [
      2
    ],
    "e": "OEE = 0.80 × 0.95 × 0.95 = 72%. Availability is the largest loss, 20 points against 5 for each of the others, so breakdowns and changeovers come first: preventive maintenance and shorter changeovers.",
    "w": [
      "Quality loses 5 points, a quarter of what availability loses.",
      "Performance loses 5 points, the same as quality.",
      "",
      "Start with the largest loss; spreading effort evenly wastes most of it."
    ],
    "s": "https://www.ibm.com/think/topics/oee",
    "from": [
      "supply-gaps-2026-12-23:fab-19"
    ]
  }
]);
