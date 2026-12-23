// Role profile: Data center capacity, procurement and supply chain. Carried over from datacenter-ops-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "dc-capacity",
  "order": 6,
  "blurb": "Data center capacity, procurement and supply chain roles at operators and their suppliers.",
  "name": "Data center capacity, procurement and supply chain",
  "short": "DC capacity",
  "testWord": "interview",
  "title": "Data center capacity and procurement practice",
  "lead": "Practice for interviews for data center capacity analyst, procurement analyst or manager, and logistics analyst roles in Northern Virginia and remote. Every question and scenario here is original and written from cited standards and references. None comes from an employer's interview or assessment.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 3 hours 25 minutes, for every role in this family",
    "less": "About 2 hours 25 minutes. Do the steps your posting names"
  },
  "quizTitle": "Knowledge quiz",
  "quizLead": "Practice for the knowledge that hiring managers and panels probe in data center capacity, procurement, and supply chain interviews. These are original practice questions written from standards and official references. None comes from an employer's interview or test.",
  "quizPresets": [
    [
      "Capacity analyst roles",
      [
        "power",
        "cooling",
        "capacity",
        "analysis"
      ]
    ],
    [
      "Procurement and logistics",
      [
        "power",
        "procurement",
        "supply",
        "analysis"
      ]
    ]
  ],
  "topics": [
    {
      "id": "power",
      "name": "Power chain and redundancy",
      "tier": "more",
      "minutes": 35,
      "guide": "dcc-power"
    },
    {
      "id": "cooling",
      "name": "Cooling and efficiency",
      "tier": "more",
      "minutes": 25,
      "guide": "dcc-cooling"
    },
    {
      "id": "capacity",
      "name": "Capacity planning and colocation terms",
      "tier": "more",
      "minutes": 30,
      "guide": "dcc-capacity"
    },
    {
      "id": "procurement",
      "name": "Procurement and sourcing",
      "tier": "less",
      "minutes": 30,
      "guide": "dcc-proc"
    },
    {
      "id": "supply",
      "name": "Lead times, inventory, and logistics",
      "tier": "less",
      "minutes": 30,
      "guide": "dcc-supply"
    },
    {
      "id": "analysis",
      "name": "Excel and SQL analysis",
      "tier": "less",
      "minutes": 25,
      "guide": "dcc-analysis"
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
      "key": "power",
      "tier": "more",
      "minutes": 35,
      "name": "Power chain and redundancy",
      "why": "The vocabulary every data center interview assumes: the path from utility to rack, kW and kVA, the 80% rule, N+1 and 2N, and the Uptime tiers. Vantage and Aligned buy this equipment; CoreSite and Hines track its load.",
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
      "tier": "more",
      "minutes": 25,
      "name": "Cooling and efficiency",
      "why": "CRAH and CRAC, chilled water, economizers, containment, liquid cooling, the ASHRAE ranges, and PUE. Cooling is often the limit that binds first.",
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
      "key": "cap",
      "tier": "more",
      "minutes": 30,
      "name": "Capacity planning and colocation terms",
      "why": "Installed, usable, contracted, and drawn capacity; stranded capacity; kW pricing, metered and flat-rate power, cross connects, and lease types. The core of the CoreSite posting.",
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
      "key": "calc",
      "tier": "more",
      "minutes": 45,
      "name": "Calculations and exhibits",
      "why": "Rack circuits, sellable power, run-out dates, PUE in dollars, reorder points, a ten-year cost comparison, freight density, and back-scheduling an order. Then read the exhibits. Microsoft says interviews may ask how you would approach a role-related task, and every posting asks for analysis.",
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
      "why": "Choose the employer, read its stated values, do part 1 (about 10 minutes), then write 6 stories in part 2 that cover its themes. Microsoft publishes that it recommends the STAR(R) format; the others publish values but no format.",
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
      "key": "proc",
      "tier": "less",
      "minutes": 30,
      "name": "Procurement and sourcing",
      "why": "For Microsoft, Vantage, and Aligned: RFI, RFQ, and RFP; bid leveling and total cost of ownership; contracts, change orders, and liquidated damages; purchase to pay and the three-way match; supplier scorecards.",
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
        ]
      ],
      "topics": [
        "procurement"
      ]
    },
    {
      "key": "supply",
      "tier": "less",
      "minutes": 30,
      "name": "Lead times, inventory, and logistics",
      "why": "For Vantage, Aligned, Legrand, Nebius, and Oracle supply roles: long-lead gear and owner-furnished equipment, reorder point and EOQ, Incoterms 2020, LTL and freight class, accessorials, detention and demurrage.",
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
        ]
      ],
      "topics": [
        "supply"
      ]
    },
    {
      "key": "an",
      "tier": "less",
      "minutes": 25,
      "name": "Excel and SQL analysis",
      "why": "Legrand requires advanced Excel and Aligned asks for strong Excel; CoreSite names Power BI and Tableau. XLOOKUP, SUMIFS, pivot tables, forecasting, joins, and GROUP BY. You know most of this already, so use it as a check.",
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
          "quiz.html?topics=power,cooling,capacity,procurement,supply,analysis&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "power",
        "cooling",
        "capacity",
        "procurement",
        "supply",
        "analysis"
      ],
      "missed": true
    }
  ],
  "skip": [
    "<b>The reading links</b> in the study guide. Open one when a quiz answer surprises you, or when you want a standard's exact wording.",
    "<b>AutoCAD and Revit.</b> CoreSite names both. If you have never used them, say so and describe how you would learn them; this track does not teach drawing software.",
    "<b>The background</b> at the bottom of this page: which posting asks for what, and where the facts come from."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reread the posting and circle the 5 duties you will be asked about.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Open the employer's own values page. Match one of your stories to each value.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Have a calculator, paper, and a pen ready for numbers asked aloud.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For any calculation: say the units, the formula, and your assumptions before the number.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a scenario: ask one clarifying question, state your assumptions, then give options with a cost and a date for each.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Behavioral answers: about 2 minutes each, \"I\" for your own actions, a number in the result.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>If a term is new to you, say so and reason from what you know. Microsoft says it does not expect candidates to know everything.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Prepare two questions for them: how capacity or procurement data is kept today, and what the first 90 days look like.</span></label>\n  </div>",
  "background": "<p class=\"muted\">Which posting asks for what, and where the facts come from. Full detail with sources: <code>research/14-datacenter-capacity-procurement-hiring.md</code>.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">The target postings, as read on 2026-12-16</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Employer and role</th><th>What the work centers on</th><th>Tools named</th><th>Study steps</th></tr>\n      <tr><td>CoreSite, Data Center Capacity Analyst, Reston. $96,000 to $113,200</td><td>Space and power inventory records, floor plans and electrical and mechanical drawings, capacity dashboards, highly used electrical equipment. Finance or business background preferred</td><td>AutoCAD, Revit, Tableau or Power BI</td><td>1 to 5, then 8</td></tr>\n      <tr><td>Hines, Infrastructure Analyst II, Ashburn</td><td>Install requests, power-down events, root cause reports on power issues, rack-level capacity monitoring, 24/7 phone on-call</td><td>Microsoft Office</td><td>1 to 5</td></tr>\n      <tr><td>Microsoft, Site Procurement Manager, Dulles</td><td>Material management for data center construction, RFI and RFP, negotiation, purchase and change orders, supplier audits and scorecards</td><td>None named</td><td>1, 4, 5, 6, 7, 9</td></tr>\n      <tr><td>Vantage, Senior Procurement Analyst, Ashburn</td><td>The owner-furnished equipment package: switchgear, transformers, skids, CRAHs, chillers, generators, UPSs. Quotes, change orders, back charges</td><td>None named</td><td>1, 2, 4, 5, 6, 7</td></tr>\n      <tr><td>Aligned, Associate Procurement Manager</td><td>Critical power and cooling equipment: category management, RFPs, bid leveling, cost models, lead times, demand planning</td><td>Excel</td><td>1, 2, 4, 5, 6, 7, 8</td></tr>\n      <tr><td>Legrand, Logistics Analyst, remote</td><td>Freight spend, accessorials, carrier performance, transportation RFQs and RFPs, KPI scorecards</td><td>Advanced Excel required; Power BI, Tableau, SQL, Access preferred</td><td>4, 5, 7, 8, 9</td></tr>\n      <tr><td>Nebius, Project Manager Logistics and Warehousing, remote. $84,000 to $100,000</td><td>Logistics systems and process projects: PO to receipt, customs and export licensing, RMA, forwarder tendering</td><td>NetSuite, WMS, TMS, Jira</td><td>5, 7, 9</td></tr>\n      <tr><td>Oracle 343635, Senior Supply Demand Planner; 353598, TPM AI Infrastructure; 350696, DC Business Operations Analyst</td><td>Demand planning and BOMs; capacity delivery tracking; supplier invoicing and budgets</td><td>Varies</td><td>1 to 3, then 6 to 8</td></tr>\n    </table></div>\n    <p class=\"small muted\">Oracle 351461 (Senior Data Engineer) and 343266 (Program Manager 3) belong to other tracks. Vantage requisitions R24371 and R25496 could not be opened; the Vantage row comes from a Built In copy of a Senior Procurement Analyst posting.</p>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What the employers say about interviews</h3>\n    <ul>\n      <li><b>Microsoft</b> is the only one that publishes its method: most interviews are 2 to 4 conversations of up to an hour, structured, with examples from past work. It recommends the STAR(R) format and says you may be asked how you would approach a role-related task or scenario. <a href=\"https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips\" target=\"_blank\" rel=\"noopener\">Microsoft interview tips</a></li>\n      <li><b>Google</b> describes structured interviews scored against rubrics, with behavioral and hypothetical questions, on role-related knowledge, problem solving, and leadership. <a href=\"https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices\" target=\"_blank\" rel=\"noopener\">Google re:Work</a></li>\n      <li><b>CoreSite, Hines, Vantage, Aligned, Legrand, and Nebius</b> publish values but no interview stages. Oracle's hiring pages refused automated reads. No Excel test or case round is documented by any of them; prepare for one anyway, because every posting asks for analysis.</li>\n      <li>No employer's interview questions were searched for or used. Candidate reports were not used for any fact on this page.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How reliable the content is</h3>\n    <ul>\n      <li><b>Checked by three independent reads:</b> the CoreSite posting, Microsoft's interview pages, the Nebius posting, the Uptime Institute tier definitions, and the ASHRAE thermal ranges. No claim checked this way was refuted.</li>\n      <li><b>Read once from the source:</b> the Schneider Electric white papers, CoreSite's pricing article, the CRE Finance Council primer, CBRE's H1 2026 market report, ICC Incoterms through the US International Trade Administration, NMFTA, RICS, and the procurement and Excel references. Open the source link when a number matters.</li>\n      <li><b>Time-sensitive:</b> market vacancy, rates per kW, and equipment lead times move each quarter. The quiz uses them only with a date.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written on 2026-12-16. It is not affiliated with any employer or standards body named here and contains no employer's interview or assessment content. Progress is saved only in this browser. Nothing is sent anywhere.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Original scenarios for capacity analyst, procurement, and logistics roles at data center operators and their suppliers. None comes from an employer. They copy the kinds of task the postings describe: a capacity calculation, a supplier comparison, a late delivery, and a written message to a vendor or a stakeholder.",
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
