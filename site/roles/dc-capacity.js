// Role profile: Data center capacity, procurement, supply chain and industrial engineering. Carried over from datacenter-ops-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "dc-capacity",
  "order": 6,
  "blurb": "Procurement, logistics, industrial engineering and data center capacity roles at operators, builders and manufacturers.",
  "name": "Data center capacity, procurement, supply chain and industrial engineering",
  "short": "DC capacity",
  "testWord": "interview",
  "title": "Procurement, supply chain and data center capacity practice",
  "lead": "Practice for interviews for procurement and buying, logistics and supply planning, industrial engineering, and data center capacity roles in Northern Virginia and remote. Every question and scenario here is original and written from cited standards and references. None comes from an employer's interview or assessment.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 5 hours 20 minutes, for every role in this family",
    "less": "About 3 hours 55 minutes. Capacity analysts treat capacity, power and cooling as More important, and industrial engineers the industrial engineering step"
  },
  "quizTitle": "Knowledge quiz",
  "quizLead": "Practice for the knowledge that hiring managers and panels probe in procurement, supply chain, industrial engineering and data center capacity interviews. These are original practice questions written from standards and official references. None comes from an employer's interview or test.",
  "quizPresets": [
    [
      "Procurement and buying",
      [
        "procurement",
        "supply",
        "analysis"
      ]
    ],
    [
      "Logistics and supply planning",
      [
        "supply",
        "procurement",
        "analysis"
      ]
    ],
    [
      "Industrial engineering",
      [
        "fab",
        "analysis"
      ]
    ],
    [
      "Data center capacity",
      [
        "capacity",
        "power",
        "cooling",
        "analysis"
      ]
    ]
  ],
  "topics": [
    {
      "id": "procurement",
      "name": "Procurement and sourcing",
      "tier": "more",
      "minutes": 60,
      "why": "Every buying posting in this family names the sourcing cycle, bids and contracts, and one large report site lists a difficult negotiation as the most common question for buyers.",
      "guide": "dcc-proc",
      "guides": [
        "dcc-negotiate",
        "dcc-bids",
        "dcc-qmsr"
      ]
    },
    {
      "id": "supply",
      "name": "Lead times, inventory, and logistics",
      "tier": "more",
      "minutes": 80,
      "why": "The core of the logistics and planning postings, and part of every construction buying job: long-lead gear, stock levels, freight and delivery forecasts.",
      "guide": "dcc-supply",
      "guides": [
        "dcc-mrp",
        "dcc-freight",
        "dcc-forecast",
        "dcc-demand",
        "dcc-case"
      ]
    },
    {
      "id": "analysis",
      "name": "Excel and SQL analysis",
      "tier": "more",
      "minutes": 50,
      "why": "An Excel test or hands-on Excel task is the most reported technical item for these roles, in about 11 candidate reports, most of them at other employers.",
      "guide": "dcc-analysis",
      "guides": [
        "dcc-ch-excel"
      ]
    },
    {
      "id": "capacity",
      "name": "Capacity planning and colocation terms",
      "tier": "less",
      "minutes": 45,
      "who": "Capacity analysts: More important",
      "why": "The core of the capacity analyst posting: what can be sold, what blocks it, and when it runs out. Other roles in this family can skip it.",
      "guide": "dcc-capacity"
    },
    {
      "id": "power",
      "name": "Power chain and redundancy",
      "tier": "less",
      "minutes": 45,
      "who": "Capacity analysts: More important",
      "why": "Capacity analysts size circuits and read electrical drawings. Buyers of power equipment need only the names of the gear.",
      "guide": "dcc-power"
    },
    {
      "id": "cooling",
      "name": "Cooling and efficiency",
      "tier": "less",
      "minutes": 30,
      "who": "Capacity analysts: More important",
      "why": "Capacity analysts need PUE and how heat leaves the hall. The ASHRAE class tables, WUE and CUE can be skipped.",
      "guide": "dcc-cooling"
    },
    {
      "id": "fab",
      "name": "Industrial engineering and fab basics",
      "tier": "less",
      "minutes": 55,
      "who": "Industrial engineers: More important",
      "why": "For industrial engineers, especially at a semiconductor fab: tool capacity, bottlenecks, dispatching and control charts. Other roles can skip it.",
      "guide": "dcc-ie"
    }
  ],
  "related": [
    "datacenter",
    "vendors",
    "cost",
    "excel",
    "rack",
    "safety",
    "hardware"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list in order and stop when you run out of time. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide only for what you missed. Times assume about a minute per question and 5 minutes per calculation.",
  "plan": [
    {
      "key": "proc",
      "tier": "more",
      "minutes": 60,
      "name": "Procurement, bids and negotiation",
      "why": "For every buying role: RFI, RFQ and RFP, bid leveling and total cost, contract terms, purchase to pay and the three-way match, then negotiating with suppliers. Construction buyers add the bid cycle; buyers for medical device and life sciences makers add supplier controls.",
      "links": [
        [
          "Terms",
          "terms.html?topic=procurement&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=procurement&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-proc"
        ],
        [
          "Negotiation",
          "guide.html#dcc-negotiate"
        ],
        [
          "Bids",
          "guide.html#dcc-bids"
        ]
      ],
      "topics": [
        "procurement"
      ]
    },
    {
      "key": "supply",
      "tier": "more",
      "minutes": 80,
      "name": "Lead times, stock, freight and forecasts",
      "why": "Back-scheduling long-lead gear, reorder points, Incoterms and FOB. Then MRP and shortages for buyers at manufacturers, freight cost analysis for logistics analysts, and rolling delivery forecasts for logistics planners.",
      "links": [
        [
          "Terms",
          "terms.html?topic=supply&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=supply&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-supply"
        ],
        [
          "MRP",
          "guide.html#dcc-mrp"
        ],
        [
          "Freight",
          "guide.html#dcc-freight"
        ],
        [
          "Forecasts",
          "guide.html#dcc-forecast"
        ],
        [
          "Demand",
          "guide.html#dcc-demand"
        ],
        [
          "Cases",
          "guide.html#dcc-case"
        ]
      ],
      "topics": [
        "supply"
      ]
    },
    {
      "key": "an",
      "tier": "more",
      "minutes": 50,
      "name": "Excel, and a timed Excel test",
      "why": "About 11 candidate reports, most of them at other employers, describe an Excel test or a hands-on Excel task, the most reported technical item for these roles. Do the timed drill once. SQL matters most for industrial engineers.",
      "links": [
        [
          "Terms",
          "terms.html?topic=analysis&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=analysis&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-analysis"
        ]
      ],
      "topics": [
        "analysis"
      ]
    },
    {
      "key": "calc",
      "tier": "more",
      "minutes": 60,
      "name": "Calculations and exhibits",
      "why": "Reorder points, a ten-year cost comparison, freight density and back-scheduling an order for buying and logistics roles; rack circuits, sellable power, run-out dates and PUE in dollars for capacity analysts. Then read the exhibits. Microsoft says interviews may ask how you would approach a role-related task.",
      "links": [
        [
          "Scenarios",
          "scenarios.html?types=calc,mc"
        ],
        [
          "Method",
          "guide.html#dcc-analysis"
        ]
      ],
      "types": [
        "calc",
        "mc"
      ]
    },
    {
      "key": "beh",
      "tier": "more",
      "minutes": 70,
      "name": "Behavioral stories for your target employer",
      "why": "Choose the employer, read its stated values, do part 1 (about 10 minutes), then write 6 stories in part 2 that cover its themes. Microsoft recommends the STAR(R) format, and Agilent asks for the situation, your tasks, your actions and the business results.",
      "links": [
        [
          "Behavioral drill",
          "behavioral.html"
        ],
        [
          "Guide",
          "guide.html#dcc-interview"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "cap",
      "tier": "less",
      "minutes": 45,
      "name": "Capacity planning and colocation terms",
      "why": "More important for capacity analysts: installed, usable, contracted and drawn capacity, stranded capacity, the run-out date, and colocation pricing. The core of the CoreSite posting. Other roles can skip it.",
      "links": [
        [
          "Terms",
          "terms.html?topic=capacity&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=capacity&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-capacity"
        ]
      ],
      "topics": [
        "capacity"
      ]
    },
    {
      "key": "power",
      "tier": "less",
      "minutes": 45,
      "name": "Power chain and redundancy",
      "why": "More important for capacity analysts: the path from utility to rack, kW and kVA, the 80% rule, N+1 and 2N, and the Uptime tiers. Buyers of power equipment need only the names of the gear.",
      "links": [
        [
          "Terms",
          "terms.html?topic=power&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=power&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-power"
        ]
      ],
      "topics": [
        "power"
      ]
    },
    {
      "key": "cool",
      "tier": "less",
      "minutes": 30,
      "name": "Cooling and efficiency",
      "why": "For capacity analysts, PUE is More important and how heat leaves the hall is background. The ASHRAE class tables, WUE and CUE can be skipped.",
      "links": [
        [
          "Terms",
          "terms.html?topic=cooling&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=cooling&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-cooling"
        ]
      ],
      "topics": [
        "cooling"
      ]
    },
    {
      "key": "ie",
      "tier": "less",
      "minutes": 55,
      "name": "Industrial engineering: bottlenecks, dispatching, lean and SPC",
      "why": "More important for industrial engineers: tool capacity and the bottleneck, Little's Law, dispatching and queue-time limits, DMAIC and control charts. A fab scheduling posting names throughput, cycle time, utilization, dispatching and queue time.",
      "links": [
        [
          "Terms",
          "terms.html?topic=fab&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=fab&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dcc-ie"
        ]
      ],
      "topics": [
        "fab"
      ]
    },
    {
      "key": "judge",
      "tier": "less",
      "minutes": 40,
      "name": "Judgment, ordering, and written messages",
      "why": "Most and least effective responses, putting steps in order, and three written messages with a model: a late-shipment email to a supplier, a capacity request to a general manager, and a supplier recommendation.",
      "links": [
        [
          "Scenarios",
          "scenarios.html?types=judge,rank,write"
        ]
      ],
      "types": [
        "judge",
        "rank",
        "write"
      ]
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 20,
      "name": "Before the interview: redo your misses",
      "why": "The evening before: redo missed questions, reread the posting and the employer's values page, and say two of your stories out loud. Then sleep.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=procurement,supply,analysis,capacity,power,cooling,fab&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "procurement",
        "supply",
        "analysis",
        "capacity",
        "power",
        "cooling",
        "fab"
      ],
      "missed": true
    }
  ],
  "skip": [
    "<b>Capacity, power and cooling</b> unless the interview is for a capacity analyst role. Buyers of power and cooling equipment keep only the names of the gear.",
    "<b>The industrial engineering step</b> unless the role is an industrial engineer.",
    "<b>The reading links</b> in the study guide. Open one when a quiz answer surprises you, or when you want a standard's exact wording.",
    "<b>AutoCAD and Revit.</b> CoreSite names both. If you have never used them, say so and describe how you would learn them; this track does not teach drawing software.",
    "<b>The background</b> at the bottom of this page: which posting asks for what, and where the facts come from."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reread the posting and circle the 5 duties you will be asked about.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Open the employer's own values page. Match one of your stories to each value.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Have a calculator, paper, and a pen ready for numbers asked aloud.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For any calculation: say the units, the formula, and your assumptions before the number.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a scenario: ask one clarifying question, state your assumptions, then give options with a cost and a date for each.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Behavioral answers: about 2 minutes each, \"I\" for your own actions, a number in the result.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>If a term is new to you, say so and reason from what you know. Microsoft says it does not expect candidates to know everything.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Prepare two questions for them: how capacity or procurement data is kept today, and what the first 90 days look like.</span></label>\n  </div>",
  "background": "<p class=\"muted\">Which posting asks for what, and where the facts come from. Full detail with sources: <code>research/14-datacenter-capacity-procurement-hiring.md</code>.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">The target postings, as read on 2026-12-16 and 2026-12-23</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Employer and role</th><th>What the work centers on</th><th>Tools named</th><th>Study steps</th></tr>\n      <tr><td>CoreSite, Data Center Capacity Analyst, Reston. $96,000 to $113,200</td><td>Space and power inventory records, floor plans and electrical and mechanical drawings, capacity dashboards, highly used electrical equipment. Finance or business background preferred</td><td>AutoCAD, Revit, Tableau or Power BI</td><td>3 to 8</td></tr>\n      <tr><td>Hines, Infrastructure Analyst II, Ashburn</td><td>Install requests, power-down events, root cause reports on power issues, rack-level capacity monitoring, 24/7 phone on-call</td><td>Microsoft Office</td><td>4 to 8</td></tr>\n      <tr><td>Microsoft, Site Procurement Manager, Dulles</td><td>Material management for data center construction, RFI and RFP, negotiation, purchase and change orders, supplier audits and scorecards</td><td>None named</td><td>1, 2, 4, 5, 7, 10</td></tr>\n      <tr><td>Vantage, Senior Procurement Analyst, Ashburn</td><td>The owner-furnished equipment package: switchgear, transformers, skids, CRAHs, chillers, generators, UPSs. Quotes, change orders, back charges</td><td>None named</td><td>1, 2, 4, 5, 7, 8</td></tr>\n      <tr><td>Aligned, Associate Procurement Manager</td><td>Critical power and cooling equipment: category management, RFPs, bid leveling, cost models, lead times, demand planning</td><td>Excel</td><td>1 to 5, 7, 8</td></tr>\n      <tr><td>Legrand, Logistics Analyst, remote</td><td>Freight spend, accessorials, carrier performance, transportation RFQs and RFPs, KPI scorecards</td><td>Advanced Excel required; Power BI, Tableau, SQL, Access preferred</td><td>2 to 5, 10</td></tr>\n      <tr><td>Nebius, Project Manager Logistics and Warehousing, remote. $84,000 to $100,000</td><td>Logistics systems and process projects: PO to receipt, customs and export licensing, RMA, forwarder tendering</td><td>NetSuite, WMS, TMS, Jira</td><td>2, 5, 10</td></tr>\n      <tr><td>Oracle 343635, Senior Supply Demand Planner; 353598, TPM AI Infrastructure; 350696, DC Business Operations Analyst</td><td>Demand planning and BOMs; capacity delivery tracking; supplier invoicing and budgets</td><td>Varies</td><td>1 to 3, then 6 to 8</td></tr>\n      <tr><td>TTM Technologies, Procurement Buyer, Sterling</td><td>Confirming purchase orders, chasing open orders, matching shipments to POs, invoice and price mismatches, vendor records. Access to ITAR product and data is limited to US citizens and permanent residents</td><td>Intermediate Excel; an ERP or MRP system preferred</td><td>1 to 5</td></tr>\n      <tr><td>Agilent, Procurement Buyer, Genomics Materials</td><td>Reagents, packaging and lab consumables; supplier consolidation, dual sourcing and long-term agreements; supplier risk; spend and supplier data. Regulated manufacturing experience preferred</td><td>SAP; CPSM or CSCP preferred</td><td>1 to 5</td></tr>\n      <tr><td>M.C. Dean, Procurement Agent 2, Tysons</td><td>Procurement planning during bids, specifications, bills of material and drawings, prequalifying vendors, RFPs, scope leveling, negotiation, the procurement plan after award. Read from a saved copy; the job board was offline on 2026-12-23</td><td>Excel, SharePoint</td><td>1 to 5</td></tr>\n      <tr><td>Bechtel, Supply Chain Specialist</td><td>Purchase orders and construction subcontracts: bidders' lists, prequalification, bid packages and addenda, commercial bid tabulations, award recommendations, change orders</td><td>Microsoft 365, ERP</td><td>1 to 5</td></tr>\n      <tr><td>Nebius, Logistics Planning Specialist, US. $30 to $40 an hour</td><td>Hardware demand from project teams, shipment tracking, a rolling 2 to 8 week delivery forecast by site, supply gaps, a weekly supply and demand review</td><td>Excel (pivot tables, XLOOKUP), ERP, TMS, Jira</td><td>2 to 5</td></tr>\n      <tr><td>Micron, Industrial Engineer (new college graduate), scheduling team</td><td>Scheduling and dispatching systems; throughput, cycle time, equipment utilization and queue time</td><td>SQL and one programming language; Power BI or Tableau preferred</td><td>3, 5, 9</td></tr>\n    </table></div>\n    <p class=\"small muted\">Oracle 351461 (Senior Data Engineer) and 343266 (Program Manager 3) belong to other tracks. Vantage requisitions R24371 and R25496 could not be opened; the Vantage row comes from a Built In copy of a Senior Procurement Analyst posting.</p>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What the employers say about interviews</h3>\n    <ul>\n      <li><b>Microsoft</b> publishes the most about its method: most interviews are 2 to 4 conversations of up to an hour, structured, with examples from past work. It recommends the STAR(R) format and says you may be asked how you would approach a role-related task or scenario. <a href=\"https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips\" target=\"_blank\" rel=\"noopener\">Microsoft interview tips</a></li>\n      <li><b>Google</b> describes structured interviews scored against rubrics, with behavioral and hypothetical questions, on role-related knowledge, problem solving, and leadership. <a href=\"https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices\" target=\"_blank\" rel=\"noopener\">Google re:Work</a></li>\n      <li><b>Agilent</b> says the process usually starts with a recruiter phone call, then at least one interview in person or by video, with behavioral questions. <a href=\"https://careers.agilent.com/faqs/\" target=\"_blank\" rel=\"noopener\">Agilent careers FAQ</a></li>\n      <li><b>Micron</b> publishes advice for students and new graduates only: behavioral questions and, depending on the role, technical assessments, often in virtual interviews. <a href=\"https://www.micron.com/about/careers/university-recruiting\" target=\"_blank\" rel=\"noopener\">Micron university recruiting</a></li>\n      <li><b>Nebius</b> publishes interview steps for its engineering roles only, none for logistics roles. <a href=\"https://nebius.com/careers/interviews/backend\" target=\"_blank\" rel=\"noopener\">Nebius backend interviews</a></li>\n      <li><b>CoreSite, Vantage, Aligned, Legrand, Bechtel, M.C. Dean and TTM</b> publish values or culture lines but no interview stages. Hines' and Oracle's hiring pages could not be read. No employer here documents an Excel test or a case round, but candidate reports at other employers describe an Excel test about 11 times, so do the timed drill.</li>\n      <li>No employer's interview questions were used. Candidate reports are used only to count which kinds of topic and test come up, never for their questions.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How reliable the content is</h3>\n    <ul>\n      <li><b>Checked by three independent reads:</b> the CoreSite posting, Microsoft's interview pages, the Nebius posting, the Uptime Institute tier definitions, and the ASHRAE thermal ranges. No claim checked this way was refuted.</li>\n      <li><b>Read once from the source:</b> the Schneider Electric white papers, CoreSite's pricing article, the CRE Finance Council primer, CBRE's H1 2026 market report, ICC Incoterms through the US International Trade Administration, NMFTA, RICS, and the procurement and Excel references. Open the source link when a number matters.</li>\n      <li><b>Checked again on 2026-12-23:</b> a fact check of the procurement, supply and data center sections corrected the claims it found wrong or outdated, and added the 2025 and 2026 changes it could confirm: the start of the Incoterms 2030 revision, NMFC density classes, the FAR overhaul, the NEC 2026, ISO/IEC 30134-2:2026, Uptime Institute's 2026 survey and TIA-942-C.</li>\n      <li><b>Time-sensitive:</b> market vacancy, rates per kW, and equipment lead times move each quarter. The quiz uses them only with a date.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written on 2026-12-16 and updated on 2026-12-23. It is not affiliated with any employer or standards body named here and contains no employer's interview or assessment content. Progress is saved only in this browser. Nothing is sent anywhere.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Original scenarios for capacity analyst, procurement and logistics roles at data center operators, builders and suppliers. None comes from an employer. They copy the kinds of task the postings describe: a capacity calculation, a supplier comparison, a late delivery, and a written message to a vendor or a stakeholder.",
  "scenarioTypes": {
    "calc": "Capacity and cost calculations",
    "mc": "Read the exhibit and decide",
    "judge": "Most and least effective response",
    "rank": "Put in order",
    "write": "Written message"
  },
  "scenarioTiers": {
    "calc": "more",
    "mc": "more",
    "judge": "less",
    "rank": "less",
    "write": "less"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioHow": "<p>Calculations show the worked answer after you submit. Each choice shows a reason. The reasons follow six working rules. They are the author's synthesis of the references linked on each item and of common practice in capacity planning and procurement, not an employer's scoring guide:</p>\n<ol>\n<li>State the units and the basis. kW is not kVA, design capacity is not usable capacity, and contracted power is not drawn power.</li>\n<li>Plan against the limit that binds first. A room can run out of power, cooling, or space, and the smallest of the three sets the capacity.</li>\n<li>Keep redundancy whole. Capacity that only exists when the reserve unit is in use is not capacity you can sell.</li>\n<li>Compare suppliers on total cost and risk, not on unit price alone. Write down the weights before you read the bids.</li>\n<li>When a delivery slips, find the effect on the critical path first, then give options with a cost and a date for each.</li>\n<li>Write messages that state the fact, the effect, the request, and the date. Do not blame and do not promise what you do not control.</li>\n</ol>\n<p class=\"muted small\">No employer in this family publishes how it scores an interview exercise. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "old": {
    "dir": "datacenter-ops-prep",
    "key": "dcOpsPrep.v1",
    "prefix": "dcc"
  }
});
