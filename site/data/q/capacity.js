// Quiz questions, primary topic Capacity planning and colocation terms. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cp-01",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A data hall has 280 kW of free UPS power and 80 empty cabinet positions, but its cooling is 94% loaded. What is the free power and space called?",
    "o": [
      "Spare capacity",
      "Idle capacity",
      "Stranded capacity",
      "Safety margin"
    ],
    "a": [
      2
    ],
    "e": "Stranded capacity is capacity that IT loads cannot use because of the design or configuration of the system. It shows a shortage in at least one of five capacities: floor and rack space, power, power distribution, cooling, and cooling distribution. Here the cooling shortage strands the power and the space.",
    "w": [
      "Spare capacity can be used right now for new equipment. This power cannot, because there is no cooling for it.",
      "Idle capacity is held for the maximum possible draw of equipment already installed. It is not blocked by another resource.",
      "",
      "A safety margin is capacity kept unused on purpose. This capacity is unused because something else ran out."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:cp-01"
    ]
  },
  {
    "id": "cp-02",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Customers have installed servers with a nameplate total of 400 kW in a room, but the meters show a peak draw of 260 kW. Why can the other 140 kW not simply be sold to a new customer?",
    "o": [
      "It can. Only the metered draw counts",
      "Part of it is idle capacity: held for the maximum draw the existing equipment could reach as configured",
      "Meters always read 35% low",
      "Nameplate power is a marketing number with no meaning"
    ],
    "a": [
      1
    ],
    "e": "Equipment can ramp up toward its configured maximum, for example under a heavy workload. The capacity held for that is idle capacity, and it cannot be given to new deployments without risk. Planning on the metered peak alone oversells the room; planning on nameplate alone strands capacity. Analysts look for a defensible figure between the two, such as measured peaks plus a margin.",
    "w": [
      "Selling against metered draw alone ignores what installed equipment can draw, so a busy day could overload the room.",
      "",
      "Nothing suggests the meters are wrong. The gap is normal: servers rarely run at their maximum.",
      "Nameplate overstates typical draw, but it does bound the maximum, so it matters for risk."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:cp-02"
    ]
  },
  {
    "id": "cp-03",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A capacity plan keeps 15% of a room's power unused at all times. According to Schneider Electric's white paper on capacity management, how is that usually described?",
    "o": [
      "A typical safety margin. 10% to 20% is common, and 30% or more appears where change control is weak",
      "Stranded capacity caused by bad design",
      "Spare capacity that sales may use",
      "A breach of the 80% rule"
    ],
    "a": [
      0
    ],
    "e": "A safety margin covers measurement error and unexpected growth. The paper calls 10% to 20% typical and notes that sites with weak change control hold 30% or more. Either way, that capacity is not available for new IT deployments, so the plan must count it as used.",
    "w": [
      "",
      "A margin is kept on purpose. Stranded capacity is unusable because another resource ran out.",
      "Spare capacity is available now; a margin is not available for sale.",
      "The 80% rule applies to branch circuits and breakers, not to a room-level planning margin."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:cp-03"
    ]
  },
  {
    "id": "cp-04",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "At what level does Schneider Electric's capacity management paper say power and cooling capacity should be measured and budgeted?",
    "o": [
      "At the level of the whole site",
      "At the level of the room",
      "At the level of the rack",
      "At the level of each server's power supply"
    ],
    "a": [
      2
    ],
    "e": "The paper argues for rack-level budgeting: each rack gets a power and cooling budget, and new equipment is placed where both have room. It estimates that a typical site could hold up to 30% more IT equipment on the same power and cooling if capacity were managed this way.",
    "w": [
      "Site totals hide racks and rows that are already full.",
      "Room totals hide hot spots: a room can have free power on average while one row has none.",
      "",
      "Device-level data is useful input, but the planning unit the paper recommends is the rack."
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:cp-04"
    ]
  },
  {
    "id": "cp-05",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "CoreSite describes colocation pricing as built from four main elements. Which list is it?",
    "o": [
      "Space, power, connectivity, and services",
      "Land, building, permits, and taxes",
      "Servers, storage, network, and software",
      "Electricity, water, gas, and fuel"
    ],
    "a": [
      0
    ],
    "e": "Space is sold by the cabinet, cage, or suite; power by committed kW or by metered kWh; connectivity as cross connects and bandwidth; and services such as remote hands. CoreSite says power is often the largest part of a colocation bill.",
    "w": [
      "",
      "Those are a developer's costs, not the elements of a customer's colocation price.",
      "In colocation, the customer brings its own servers, storage, and software.",
      "These are utilities. Power is one element, but the price also covers space, connectivity, and services."
    ],
    "s": "https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters",
    "from": [
      "datacenter-ops-prep:cp-05"
    ]
  },
  {
    "id": "cp-06",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A customer has a flat-rate power plan for 50 kW committed. What happens to its bill if it draws only 30 kW this month, and if it draws 55 kW next month?",
    "o": [
      "It pays for 30 kW, then for 55 kW",
      "It pays for 50 kW both months, and may pay an overage fee for the month above 50 kW",
      "It pays nothing extra, because flat rate means unlimited",
      "It pays for the kWh it used each month"
    ],
    "a": [
      1
    ],
    "e": "A flat-rate plan bills on committed kW, so the bill stays the same when usage is lower. Usage above the commitment may bring overage fees. A metered plan bills on kWh actually used and so changes month to month.",
    "w": [
      "Paying for what is drawn is the metered model, not flat rate.",
      "",
      "Flat rate fixes the price for the committed amount, not for unlimited use.",
      "kWh billing is the metered model."
    ],
    "s": "https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters",
    "from": [
      "datacenter-ops-prep:cp-06"
    ]
  },
  {
    "id": "cp-07",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "What is a cross connect in a colocation data center?",
    "o": [
      "A cable between two of the customer's own servers in one rack",
      "A physical or virtual link from a customer's equipment to another party in the building, such as a carrier, a cloud on-ramp, or a partner",
      "The busway that feeds a row of racks",
      "A transfer switch between the A and B power sides"
    ],
    "a": [
      1
    ],
    "e": "A cross connect links a customer to another network or company inside the facility. Operators usually charge a one-time installation fee and a monthly fee for each. At Equinix, interconnection was 19% of recurring revenue in 2025.",
    "w": [
      "Cabling inside the customer's own rack is the customer's business; it is not a cross connect.",
      "",
      "Busway carries power, not network connections.",
      "That is a static or automatic transfer switch, which is power equipment."
    ],
    "s": "https://investor.equinix.com/sec-filings/all-sec-filings/content/0001101239-26-000030/february112026pressrelease-.htm",
    "from": [
      "datacenter-ops-prep:cp-07"
    ]
  },
  {
    "id": "cp-08",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A customer takes 2 MW of wholesale colocation at $150 per kW per month. What is the monthly recurring charge for the power capacity?",
    "o": [
      "$30,000",
      "$150,000",
      "$300,000",
      "$3,600,000"
    ],
    "a": [
      2
    ],
    "e": "2 MW = 2,000 kW. 2,000 × $150 = $300,000 a month. Wholesale and hyperscale leases are often priced this way, per kW of committed capacity per month, rather than per square foot.",
    "w": [
      "This uses 200 kW instead of 2,000 kW.",
      "This uses 1,000 kW, which is 1 MW.",
      "",
      "$3,600,000 is the yearly total (12 × $300,000), not the monthly charge."
    ],
    "s": "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf",
    "from": [
      "datacenter-ops-prep:cp-08"
    ]
  },
  {
    "id": "cp-09",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Compared with retail colocation, wholesale colocation usually has which features?",
    "o": [
      "Smaller deployments, shorter leases, and a higher price per kW",
      "Larger deployments (several MW), longer leases (about 5 to 10 years), and a lower price per kW",
      "The same size and terms, but no power included",
      "Only one tenant per building"
    ],
    "a": [
      1
    ],
    "e": "A 2026 industry primer from the CRE Finance Council, citing KBRA and CBRE, gives wholesale colocation as about 5 to 40 MW with 5 to 10 year leases at $150 to $250 per kW per month, and retail colocation as about 1 to 10 MW with 1 to 3 year leases at $200 to $400. The figures are market ranges, not fixed rules, and they move.",
    "w": [
      "That describes retail colocation.",
      "",
      "Both models sell power; they differ in size, term, and how power is billed.",
      "A single tech-company tenant per building describes hyperscale leasing."
    ],
    "s": "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf",
    "from": [
      "datacenter-ops-prep:cp-09"
    ]
  },
  {
    "id": "cp-10",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "In a triple net (NNN) data center lease, who pays the property taxes, insurance, maintenance, and utilities?",
    "o": [
      "The landlord, out of the base rent",
      "The tenant, on top of the base rent",
      "The utility company",
      "They are split 50/50 by law"
    ],
    "a": [
      1
    ],
    "e": "In a triple net lease the tenant pays base rent plus the three \"nets\" (taxes, insurance, maintenance) and its utilities; the landlord covers the shell and core. The CRE Finance Council primer calls this typical for hyperscale tenants. A full-service or gross lease bundles everything, including power, into one rate.",
    "w": [
      "That describes a full-service or gross lease.",
      "",
      "The utility sells power; it does not pay the tenant's costs.",
      "No law fixes the split. The lease type does."
    ],
    "s": "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf",
    "from": [
      "datacenter-ops-prep:cp-10"
    ]
  },
  {
    "id": "cp-11",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A 2N hall has 2,000 kW of installed UPS capacity. Customers have contracted 850 kW and the meters show 600 kW at peak. How much more power can be sold without breaking the redundancy?",
    "o": [
      "1,400 kW",
      "1,150 kW",
      "400 kW",
      "150 kW"
    ],
    "a": [
      3
    ],
    "e": "In 2N, usable capacity is one side: 1,000 kW. Capacity is sold against contracts, because customers can draw up to what they reserved. 1,000 − 850 = 150 kW. (The safety margin your company keeps, if any, comes off this too.)",
    "w": [
      "This sells all installed capacity minus the metered draw, which spends the redundant side and ignores the contracts.",
      "This uses installed capacity minus contracts. Half the installed capacity is the redundant side.",
      "This is usable capacity minus the metered draw. Customers may still ramp up to their contracted 850 kW.",
      ""
    ],
    "s": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:cp-11"
    ]
  },
  {
    "id": "cp-12",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "q": "CBRE reported that colocation vacancy in Northern Virginia fell to 0.24% in H1 2026, and that all capacity delivering in 2026 was already committed. For a capacity analyst, what is the main planning effect?",
    "o": [
      "Customers can be served from spare space in any building next month",
      "New demand has to be met from capacity still being built, so the dates of future power and construction drive what can be sold",
      "Prices fall when vacancy is low",
      "Capacity planning matters less when the market is full"
    ],
    "a": [
      1
    ],
    "e": "With almost no vacant capacity, sales depend on capacity not yet delivered, and CBRE also names utility power delivery timelines as a constraint on new projects. Forecasts then center on delivery dates, preleasing, and which limit (power, cooling, or space) binds first. These market figures are from H1 2026 and change; check the current report before quoting them.",
    "w": [
      "At 0.24% vacancy there is almost no spare space to offer.",
      "",
      "CBRE reported rising asking rates for large requirements, not falling prices.",
      "A full market makes the capacity plan more important, because every kW is committed."
    ],
    "s": "https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026/northern-virginia-data-center-market",
    "from": [
      "datacenter-ops-prep:cp-12"
    ]
  },
  {
    "id": "cp-13",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Which description of the CoreSite Data Center Capacity Analyst job matches CoreSite's posting?",
    "o": [
      "Designing electrical systems and stamping drawings as a licensed engineer",
      "Keeping the space and power inventory, maintaining floor plans and electrical and mechanical drawings in AutoCAD and Revit, and building capacity dashboards for product, sales engineering, and management",
      "Operating the chillers and generators on a 24/7 shift",
      "Negotiating construction contracts with general contractors"
    ],
    "a": [
      1
    ],
    "e": "The posting centers on inventory records, drawings, dashboards, trends in customer metrics and capacity utilization, and identifying highly used electrical equipment. It asks for a finance or business operations background and treats engineering coursework and data center familiarity as a plus. Prepare to talk about records, drawings, and analysis, not engineering design.",
    "w": [
      "The posting does not ask for a licensed engineer or for design work.",
      "",
      "Running the plant is a facility operations role, not this analyst role.",
      "Construction contracting belongs to procurement or development roles."
    ],
    "s": "https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI",
    "from": [
      "datacenter-ops-prep:cp-13"
    ]
  },
  {
    "id": "cp-14",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A hall has 2,000 kW sellable and 500 cabinets. Customers average 5 kW a cabinet. Which runs out first?",
    "o": [
      "Power, at 400 cabinets",
      "Space, at 500 cabinets",
      "Both at the same time",
      "Neither, with 500 kW to spare"
    ],
    "a": [
      0
    ],
    "e": "Break-even density is 2,000 ÷ 500 = 4 kW a cabinet. At 5 kW, power runs out at 2,000 ÷ 5 = 400 cabinets, leaving 100 cabinets stranded.",
    "w": [
      "",
      "Space would run out first only below 4 kW a cabinet.",
      "Only at exactly 4 kW a cabinet would both end together.",
      "500 cabinets at 5 kW need 2,500 kW, 500 more than the hall has."
    ],
    "s": "https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI",
    "from": [
      "supply-gaps-2026-12-23:cp-14"
    ]
  },
  {
    "id": "cp-15",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A hall has 450 kW and 120 cabinets left. Bookings run at 6 cabinets a month at 5 kW each. When does it run out, and on what?",
    "o": [
      "In 15 months, on power",
      "In 20 months, on space",
      "In 90 months, on power",
      "In 24 months, on space"
    ],
    "a": [
      0
    ],
    "e": "Power: 6 × 5 = 30 kW a month, so 450 ÷ 30 = 15 months. Space: 120 ÷ 6 = 20 months. The first limit sets the date: 15 months, on power.",
    "w": [
      "",
      "Space lasts 20 months, but power runs out 5 months sooner.",
      "That divides 450 by 5 kW, as if one cabinet a month were booked.",
      "That divides 120 by 5, mixing kW with cabinets."
    ],
    "s": "https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI",
    "from": [
      "supply-gaps-2026-12-23:cp-15"
    ]
  },
  {
    "id": "cp-16",
    "t": "capacity",
    "topics": [
      "capacity"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "Which input belongs in the capacity review that looks 18 months to 3 years ahead?",
    "o": [
      "Next week's install schedule",
      "Low, base and high growth cases",
      "The breaker loads read this morning",
      "Today's open work orders"
    ],
    "a": [
      1
    ],
    "e": "The long review decides on new halls, land and utility power, so it rests on trends shown as a range of cases, plus the lead times for power and equipment. Near-term reviews use signed contracts, ramps and metered load.",
    "w": [
      "Install schedules belong in the weekly or monthly review.",
      "",
      "Breaker readings are operational, for the near term.",
      "Work orders are day-to-day operations."
    ],
    "s": "https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI",
    "from": [
      "supply-gaps-2026-12-23:cp-16"
    ]
  }
]);
